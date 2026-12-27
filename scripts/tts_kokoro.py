#!/usr/bin/env python3
"""Kokoro multi-voice TTS for batch-2026-12-26.

Engine: kokoro-onnx 0.6.1 (Kokoro v1.0, 24 kHz). Each scene is spoken by a
cast voice; text inside single quotes is spoken by the scene's quote speaker
(role in episode["voices"]), so dialogue sounds like different people.

Natural delivery: every sentence is synthesized as its own chunk, with a small
deterministic speed jitter, real silence between sentences (0.09 s), and a
0.07 s beat around quoted dialogue. Audio is trimmed, joined and encoded to
MP3 96 kbps mono for the Remotion engine.

Usage: python3 scripts/tts_kokoro.py <slug> [<slug> ...]
"""
from __future__ import annotations

import concurrent.futures as cf
import hashlib
import json
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "src" / "episodes"
AUDIO = ROOT / "public" / "audio"
MODEL = os.environ.get("KOKORO_MODEL", "/tmp/kokoro/kokoro-v1.0.onnx")
VOICES = os.environ.get("KOKORO_VOICES", "/tmp/kokoro/voices-v1.0.bin")
CACHE = Path("/tmp/kokoro/cache")
TMP = Path("/tmp/kokoro/out")
FFMPEG = "/opt/freebuff/ffmpeg/bin/ffmpeg"
SR = 24000
DEFAULT_SPEED = 1.14
GAP_SENT = 0.09
GAP_QUOTE = 0.07
LEAD = 0.03
TAIL = 0.05

sys.path.insert(0, str(Path(__file__).resolve().parent))
import numpy as np  # noqa: E402
import soundfile as sf  # noqa: E402

_kokoro = None


def _init():
    global _kokoro
    from kokoro_onnx import Kokoro

    _kokoro = Kokoro(MODEL, VOICES)


def _jitter(text: str) -> float:
    h = int(hashlib.md5(text.encode("utf-8")).hexdigest()[:6], 16)
    return 0.975 + (h % 51) / 1000.0  # 0.975 .. 1.025


def _trim(x: np.ndarray) -> np.ndarray:
    idx = np.where(np.abs(x) > 0.008)[0]
    if len(idx) == 0:
        return x
    a = max(0, idx[0] - int(LEAD * SR))
    b = min(len(x), idx[-1] + int(TAIL * SR))
    return x[a:b]


def _synth_chunk(text: str, voice: str, speed: float) -> np.ndarray:
    CACHE.mkdir(parents=True, exist_ok=True)
    key = hashlib.md5(f"{text}|{voice}|{speed:.3f}".encode("utf-8")).hexdigest()
    path = CACHE / f"{key}.npy"
    if path.exists():
        return np.load(path)
    samples, sr = _kokoro.create(text, voice=voice, speed=round(speed, 3), lang="en-us")
    assert sr == SR, sr
    x = _trim(np.asarray(samples, dtype=np.float32))
    np.save(path, x)
    return x


def _segments(text: str, speaker: str, qsp: str):
    """Split one line into (text, role, is_quote) segments."""
    out = []
    pos = 0
    for m in re.finditer(r"'([^']*)'", text):
        before = text[pos:m.start()].strip()
        if before:
            out.append((before, speaker, False))
        out.append((m.group(1).strip(), qsp, True))
        pos = m.end()
    after = text[pos:].strip()
    if after:
        out.append((after, speaker, False))
    return out


def _sentences(seg: str):
    return [s.strip() for s in re.split(r"(?<=[.!?])\s+", seg) if s.strip()]


def synth_scene(slug: str, ep: dict, scene: dict, speeds: dict):
    sid = scene["id"]
    voices = ep["voices"]
    speaker = scene.get("speaker", "narrator")
    qsp = scene.get("quoteSpeaker", speaker)
    base = float(speeds.get(slug, {}).get(sid, scene.get("voiceSpeed", DEFAULT_SPEED)))
    parts: list[np.ndarray] = []
    used = []
    prev_quote = None
    for seg, role, is_quote in _segments(scene["voice"], speaker, qsp):
        vid = voices.get(role) or voices["narrator"]
        if role not in used:
            used.append(role)
        for k, sent in enumerate(_sentences(seg)):
            sp = base * _jitter(sent)
            if is_quote:
                sp *= 0.97  # dialogue lands a touch slower
            elif scene.get("twist"):
                sp *= 0.97
            x = _synth_chunk(sent, vid, sp)
            if parts:
                gap = GAP_QUOTE if (is_quote != prev_quote) else GAP_SENT
                parts.append(np.zeros(int(gap * SR), dtype=np.float32))
            parts.append(x)
            prev_quote = is_quote
    audio = np.concatenate(parts) if parts else np.zeros(SR // 10, dtype=np.float32)
    TMP.mkdir(parents=True, exist_ok=True)
    wav = TMP / f"{slug}-{sid}.wav"
    sf.write(str(wav), audio, SR)
    out_dir = AUDIO / slug
    out_dir.mkdir(parents=True, exist_ok=True)
    mp3 = out_dir / f"{sid}.mp3"
    tmp_mp3 = out_dir / f".{sid}.tmp.mp3"
    subprocess.run(
        [FFMPEG, "-y", "-loglevel", "error", "-i", str(wav), "-codec:a", "libmp3lame", "-b:a", "96k", "-ac", "1", "-ar", "24000", str(tmp_mp3)],
        check=True,
    )
    wav.unlink(missing_ok=True)
    if mp3.exists() and mp3.read_bytes() == tmp_mp3.read_bytes():
        tmp_mp3.unlink(missing_ok=True)  # unchanged: keep the old mtime for the Whisper cache
    else:
        tmp_mp3.replace(mp3)
    return sid, mp3, round(len(audio) / SR, 3), used


def _work(args):
    slug, ep, scene, speeds = args
    if _kokoro is None:
        _init()
    return synth_scene(slug, ep, scene, speeds)


def limit_for(scene: dict, start: float = 0.0) -> float:
    """Latest time (from shot start) the voice may end."""
    secs = float(scene["seconds"])
    lim = secs - 0.10
    sid = scene["id"]
    if sid.endswith("-01") and len(sid) >= 3:
        # shock rule fully spoken before the first cut (shot ends at secs; 1226 batch: 2.9 s)
        return secs - 0.10
    if sid.endswith("-02"):
        return min(lim, 6.00 - start)  # loss named by 6.0 s
    return lim


def main(slugs):
    speeds_path = ROOT / "scripts" / (os.environ.get("SPEEDS_FILE") or "speeds_1226.json")
    speeds = json.loads(speeds_path.read_text()) if speeds_path.exists() else {}
    tasks = []
    eps = {}
    for slug in slugs:
        ep = json.loads((EP / f"{slug}.json").read_text())
        eps[slug] = ep
        for sc in ep["scenes"]:
            tasks.append((slug, ep, sc, speeds))
    results = {}
    with cf.ProcessPoolExecutor(max_workers=2, initializer=_init) as ex:
        futs = {ex.submit(_work, t): (t[0], t[2]["id"]) for t in tasks}
        for fut in cf.as_completed(futs):
            sid, mp3, dur, used = fut.result()
            key = futs[fut]
            results[key] = (sid, mp3, dur, used)
    bad = 0
    for slug in slugs:
        ep = eps[slug]
        man = {
            "slug": slug,
            "voice": "kokoro-multivoice",
            "rate": "kokoro",
            "voiceStyle": "kokoro-storytime",
            "engine": "kokoro-onnx 0.6.1 / Kokoro v1.0 (24 kHz)",
            "voices": ep["voices"],
            "scenes": {},
        }
        _old_path = EP / "generated" / f"{slug}.audio.json"
        _old = {}
        if _old_path.exists():
            try:
                _old = json.loads(_old_path.read_text(encoding="utf-8")).get("scenes", {})
            except Exception:
                _old = {}
        lead = float(ep.get("voiceStart", 0.05))
        total = 0.0
        over = []
        start = 0.0
        for sc in ep["scenes"]:
            sid, mp3, dur, used = results[(slug, sc["id"])]
            dur = round(_mp3_seconds(mp3), 3)
            total += dur
            lim = limit_for(sc, start)
            need = round(lead + dur, 2)
            if need > lim + 1e-6:
                over.append((sc["id"], need, round(lim, 2), round(need - lim, 2), sc["voice"]))
            man["scenes"][sc["id"]] = {
                "audio": f"audio/{slug}/{sc['id']}.mp3",
                "voice": sc["voice"],
                "speaker": sc.get("speaker", "narrator"),
                "quoteSpeaker": sc.get("quoteSpeaker"),
                "voiceIds": used,
                "duration": dur,
                "voiceStart": lead,
                "words": [],
            }
            _o = _old.get(sc["id"], {})
            if _o.get("voice") == sc["voice"] and "heard" in _o:
                man["scenes"][sc["id"]]["words"] = _o.get("words", [])
                man["scenes"][sc["id"]]["heard"] = _o["heard"]
                man["scenes"][sc["id"]]["whisperMatch"] = _o.get("whisperMatch")
                man["scenes"][sc["id"]]["whisperAccuracy"] = _o.get("whisperAccuracy")
            start += float(sc["seconds"])
        out = EP / "generated" / f"{slug}.audio.json"
        out.write_text(json.dumps(man, indent=2) + "\n", encoding="utf-8")
        print(f"{slug}: lines={len(man['scenes'])}/{len(ep['scenes'])} speech={total:.1f}s overflow={len(over)}")
        for o in over:
            print("   OVER", o)
        bad += len(over)
    return 1 if bad else 0


def _mp3_seconds(path: Path) -> float:
    import tts as _tts

    return _tts.mp3_duration(path)


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
