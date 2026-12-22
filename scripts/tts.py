#!/usr/bin/env python3
"""
Tech in 60 - voice-over generator.

Reads an episode script (src/episodes/<slug>.json), makes one narration clip per
scene with edge-tts, stores word timings for the captions, and writes a manifest
that the Remotion engine imports:

    public/audio/<slug>/<sceneId>.mp3
    src/episodes/generated/<slug>.audio.json

It also checks that every voice line fits inside its scene length.

Usage:
    python3 scripts/tts.py how-pixels-make-a-screen
    python3 scripts/tts.py how-pixels-make-a-screen --voice en-US-AndrewMultilingualNeural --rate +8%
"""
from __future__ import annotations

import argparse
import asyncio
import json
import re
import sys
from pathlib import Path

try:
    import edge_tts
except ImportError:
    print("edge-tts is missing. Run: pip install --break-system-packages --user edge-tts")
    sys.exit(1)

ROOT = Path(__file__).resolve().parent.parent
EPISODES_DIR = ROOT / "src" / "episodes"
GENERATED_DIR = EPISODES_DIR / "generated"
PUBLIC_AUDIO = ROOT / "public" / "audio"
sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    import storytime as _storytime
except Exception:  # pragma: no cover
    _storytime = None

DEFAULT_VOICE = "en-US-AndrewMultilingualNeural"
DEFAULT_RATE = "+8%"
DEFAULT_VOICE_START = 0.25  # seconds after the scene starts
DEFAULT_TAIL = 0.30         # seconds kept free after the last spoken word


def mp3_duration(path: Path) -> float:
    """Return the exact duration of an MP3 file in seconds (walks MPEG frames)."""
    data = path.read_bytes()
    i = 0
    if data[:3] == b"ID3" and len(data) > 10:
        size = ((data[6] & 0x7F) << 21) | ((data[7] & 0x7F) << 14) | ((data[8] & 0x7F) << 7) | (data[9] & 0x7F)
        i = 10 + size
    bitrates_v1 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0]
    bitrates_v2 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0]
    sample_rates = {3: [44100, 48000, 32000], 2: [22050, 24000, 16000], 0: [11025, 12000, 8000]}
    total = 0.0
    n = len(data)
    while i + 4 <= n:
        if data[i] != 0xFF or (data[i + 1] & 0xE0) != 0xE0:
            i += 1
            continue
        ver = (data[i + 1] >> 3) & 3
        layer = (data[i + 1] >> 1) & 3
        br_idx = data[i + 2] >> 4
        sr_idx = (data[i + 2] >> 2) & 3
        pad = (data[i + 2] >> 1) & 1
        if ver == 1 or layer != 1 or br_idx in (0, 15) or sr_idx == 3:
            i += 1
            continue
        bitrate = (bitrates_v1 if ver == 3 else bitrates_v2)[br_idx] * 1000
        sample_rate = sample_rates[ver][sr_idx]
        samples = 1152 if ver == 3 else 576
        frame_len = (144 if ver == 3 else 72) * bitrate // sample_rate + pad
        if frame_len <= 0:
            i += 1
            continue
        total += samples / sample_rate
        i += frame_len
    return round(total, 3)


def _norm(token: str) -> str:
    return re.sub(r"[^a-z0-9']", "", token.lower())


def align_words(text: str, boundaries: list[dict]) -> list[dict]:
    """Put punctuation back on the edge-tts word boundaries using the script text."""
    tokens = text.split()
    out: list[dict] = []
    cursor = 0
    for b in boundaries:
        target = _norm(b["text"])
        match = None
        for j in range(cursor, len(tokens)):
            if _norm(tokens[j]) == target:
                match = j
                break
        if match is None:
            out.append({"text": b["text"], "start": b["start"], "end": b["end"]})
            continue
        out.append({"text": tokens[match], "start": b["start"], "end": b["end"]})
        cursor = match + 1
    return out


async def synth(text: str, voice: str, rate: str, out_path: Path) -> list[dict]:
    """Synthesize one line. edge-tts sometimes drops the connection, so retry a few times."""
    last_error: Exception | None = None
    for attempt in range(5):
        try:
            communicate = edge_tts.Communicate(text, voice, rate=rate, boundary="WordBoundary")
            audio = bytearray()
            words: list[dict] = []
            async for chunk in communicate.stream():
                if chunk["type"] == "audio":
                    audio.extend(chunk["data"])
                elif chunk["type"] == "WordBoundary":
                    words.append(
                        {
                            "text": chunk["text"],
                            "start": round(chunk["offset"] / 1e7, 3),
                            "end": round((chunk["offset"] + chunk["duration"]) / 1e7, 3),
                        }
                    )
            if not audio:
                raise RuntimeError("no audio returned")
            out_path.write_bytes(bytes(audio))
            return align_words(text, words)
        except Exception as exc:  # noqa: BLE001 - service is flaky, retry anything
            last_error = exc
            wait = 1.5 * (attempt + 1)
            print(f"  edge-tts attempt {attempt + 1} failed ({type(exc).__name__}); retrying in {wait:.1f}s")
            await asyncio.sleep(wait)
    raise RuntimeError(f"edge-tts failed after 5 attempts: {last_error}")


async def run(slug: str, voice_override: str | None, rate_override: str | None, style: str | None = None) -> int:
    episode_path = EPISODES_DIR / f"{slug}.json"
    if not episode_path.exists():
        print(f"Episode script not found: {episode_path}")
        return 1
    episode = json.loads(episode_path.read_text(encoding="utf-8"))
    # In This Town stories default to the storytime voice layer (scripts/storytime.py):
    # young casual voice, short uneven chunks, real beats, quiet breaths.
    if style is None:
        style = "storytime" if episode.get("niche") == "in-this-town" or episode.get("voiceStyle") == "storytime" else "flat"
    if style == "storytime" and _storytime is not None:
        voice = voice_override or _storytime.STORYTIME_VOICE
        rate = rate_override or _storytime.STORYTIME_RATE
    else:
        voice = voice_override or episode.get("voice", DEFAULT_VOICE)
        rate = rate_override or episode.get("rate", DEFAULT_RATE)

    out_dir = PUBLIC_AUDIO / slug
    out_dir.mkdir(parents=True, exist_ok=True)
    GENERATED_DIR.mkdir(parents=True, exist_ok=True)

    manifest = {
        "slug": slug,
        "voice": voice,
        "rate": rate,
        "voiceStyle": style,
        "scenes": {},
    }
    rows = []
    overflow = 0
    for scene in episode["scenes"]:
        sid = scene["id"]
        line = scene["voice"].strip()
        mp3_path = out_dir / f"{sid}.mp3"
        plan = None
        if style == "storytime" and _storytime is not None:
            words, plan = await _storytime.synth_line(line, voice, scene.get("voiceRate", rate), scene, episode, mp3_path, align_words=align_words)
            duration = mp3_duration(mp3_path)
        else:
            words = await synth(line, voice, rate, mp3_path)
            duration = mp3_duration(mp3_path)
        await asyncio.sleep(0.4)  # stay polite to the free TTS endpoint
        lead = float(scene.get("voiceStart", episode.get("voiceStart", DEFAULT_VOICE_START)))
        tail = float(scene.get("voiceTail", DEFAULT_TAIL))
        seconds = float(scene.get("seconds", 0))
        needed = round(lead + duration + tail, 2)
        fits = needed <= seconds + 1e-6
        if not fits:
            overflow += 1
        rows.append((sid, seconds, round(lead + duration, 2), needed, "OK" if fits else "TOO LONG"))
        manifest["scenes"][sid] = {
            "audio": f"audio/{slug}/{sid}.mp3",
            "voice": line,
            "duration": duration,
            "voiceStart": lead,
            "words": words,
        }
        if plan:
            manifest["scenes"][sid]["perf"] = plan

    manifest_path = GENERATED_DIR / f"{slug}.audio.json"
    manifest_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")

    print(f"\nVoice: {voice}  rate: {rate}")
    print(f"{'scene':<14}{'scene s':>9}{'voice end':>11}{'needed':>9}  fit")
    for sid, seconds, voice_end, needed, status in rows:
        print(f"{sid:<14}{seconds:>9.2f}{voice_end:>11.2f}{needed:>9.2f}  {status}")
    total = sum(float(s.get("seconds", 0)) for s in episode["scenes"])
    print(f"total scene time: {total:.2f}s   lines: {len(rows)}   overflow: {overflow}")
    print(f"audio: {out_dir}")
    print(f"manifest: {manifest_path}")
    return 1 if overflow else 0


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("slug")
    parser.add_argument("--voice", default=None)
    parser.add_argument("--rate", default=None)
    parser.add_argument("--style", default=None, choices=["storytime", "flat"], help="storytime = In This Town voice layer (default for that niche)")
    args = parser.parse_args()
    sys.exit(asyncio.run(run(args.slug, args.voice, args.rate, args.style)))


if __name__ == "__main__":
    main()
