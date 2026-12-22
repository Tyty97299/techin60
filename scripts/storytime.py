#!/usr/bin/env python3
"""
In This Town voice layer ("storytime" performance mode).

Turns a scene's written line into a short, uneven, human-sounding clip:
  * one short spoken chunk per phrase (no long audiobook sentences),
  * rate and pitch change per chunk (fast on lists and jokes, slower on the
    twist and the last line, ALL-CAPS words hit harder),
  * real silence at beats, commas and ellipses,
  * quiet non-word sounds ([breath], [huh], [laugh]) mixed under the voice.

Written cues (inside the scene "voice" string, never shown in captions):
    [pause 0.35]   silence (seconds)
    [breath]       soft exhale, quiet
    [huh]          soft "huh?", quiet
    [laugh]        soft small laugh, quiet

Everything else is spoken text. A spoken chunk is made for each sentence or
clause so the voice can change pace mid-shot.

Public API:
    plan_line(text, base_rate, scene, episode) -> list[Chunk]
    synth_line(text, voice, base_rate, scene, episode, out_path) -> words
"""
from __future__ import annotations

import asyncio
import hashlib
import re
from dataclasses import dataclass, field
from pathlib import Path

try:
    import edge_tts
except ImportError:  # pragma: no cover
    edge_tts = None

# --- Voice setting -----------------------------------------------------------
# Young, casual, close-mic female voice for TikTok storytime. Not a news voice.
STORYTIME_VOICE = "en-US-AvaMultilingualNeural"
STORYTIME_RATE = "+24%"        # base speaking rate (fast, casual)
STORYTIME_PITCH = "+3Hz"      # slightly brighter than neutral
TWIST_RATE_DELTA = -6        # percent: slow down on the twist and the last line
FAST_LIST_DELTA = +7          # percent: lists and jokes speed up
CAPS_RATE_DELTA = -5          # percent: ALL-CAPS words land harder
CAPS_PITCH_DELTA = 14         # Hz
CAPS_VOLUME = "+12%"

# Quiet non-word sounds ([breath], [huh], [laugh]): never as loud as the voice.
CUES = {
    "breath": {"say": "huh", "rate": "+14%", "pitch": "+0Hz", "volume": "-55%", "gap_after": 0.08},
    "huh": {"say": "Huh?", "rate": "+6%", "pitch": "+4Hz", "volume": "-32%", "gap_after": 0.08},
    "laugh": {"say": "ha ha", "rate": "+16%", "pitch": "+6Hz", "volume": "-38%", "gap_after": 0.06},
    "sigh": {"say": "huh", "rate": "-8%", "pitch": "-4Hz", "volume": "-52%", "gap_after": 0.10},
}

# Gaps (seconds) between chunks.
GAP_SENTENCE = 0.11
GAP_COMMA = 0.07
GAP_CAPS = 0.035
GAP_CLIFF = 0.20      # after a cliffhanger / before the twist line

CUE_RE = re.compile(r"\[(pause(?:\s+[0-9.]+)?|breath|huh|laugh|sigh)\]", re.IGNORECASE)
CAPS_RE = re.compile(r"\b[A-Z]{2,}(?:'[A-Z]+)?\b")
SENT_SPLIT = re.compile(r"(?<=[.!?])\s+")


@dataclass
class Chunk:
    kind: str                      # 'speak' | 'pause' | 'cue'
    text: str = ""                 # spoken text (for 'speak' and 'cue')
    rate: str = "+0%"
    pitch: str = "+0Hz"
    volume: str = "+0%"
    gap_after: float = 0.0
    caption: bool = True           # False for non-word cues (not in captions)
    words: list = field(default_factory=list)


def _pct(base: str) -> int:
    m = re.match(r"([+-]?\d+)%", base or "+0%")
    return int(m.group(1)) if m else 0


def _hz(base: str) -> int:
    m = re.match(r"([+-]?\d+)Hz", base or "+0Hz")
    return int(m.group(1)) if m else 0


def _fmt_pct(v: int) -> str:
    return f"{v:+d}%"


def _fmt_hz(v: int) -> str:
    return f"{v:+d}Hz"


def _jitter(text: str) -> tuple[int, int]:
    """Small deterministic unevenness: -3..+3 % rate and -2..+2 Hz pitch."""
    h = int(hashlib.md5(text.encode("utf-8")).hexdigest()[:8], 16)
    return (h % 7) - 3, ((h // 7) % 5) - 2


def _split_text_chunks(text: str) -> list[str]:
    """Split one text block into short spoken chunks (one sentence or less).

    * ALL-CAPS words get their own chunk so they can be hit harder.
    * A long sentence with a comma is split at the comma (breath there).
    """
    out: list[str] = []
    for sent in SENT_SPLIT.split(text.strip()):
        sent = sent.strip()
        if not sent:
            continue
        # Split around ALL-CAPS words, keeping them separate.
        pos = 0
        pieces: list[str] = []
        for m in CAPS_RE.finditer(sent):
            if m.start() > pos:
                pieces.append(sent[pos:m.start()].strip())
            pieces.append(m.group(0))
            pos = m.end()
        if pos < len(sent):
            pieces.append(sent[pos:].strip())
        # Further split a piece with a comma when it is long (breath at comma).
        merged: list[str] = []
        for p in pieces:
            if not p:
                continue
            if merged and re.fullmatch(r"[\W_]+", p):
                merged[-1] = merged[-1] + p
            else:
                merged.append(p)
        for p in merged:
            if p and not CAPS_RE.fullmatch(p) and len(p.split()) >= 8 and "," in p:
                a, b = p.split(",", 1)
                out.append(a.strip() + ",")
                out.append(b.strip())
            elif p:
                out.append(p)
    return [c for c in out if c]


def plan_line(text: str, base_rate: str, scene: dict, episode: dict) -> list[Chunk]:
    """Build the performance plan for one scene line."""
    base = _pct(base_rate)
    is_twist = bool(scene.get("twist")) or bool(scene.get("end")) or scene.get("type") == "endCard"
    is_rule = scene.get("beat") == "rule" or scene["id"].endswith("-01")
    line = text.strip()
    n_commas = line.count(",")
    listy = n_commas >= 2 or len(re.findall(r"\band\b", line)) >= 2
    chunks: list[Chunk] = []

    # Ring-buffer of pending text, flushed at each written cue.
    tokens = CUE_RE.split(line)
    # tokens: [text, cue, text, cue, ...]
    for i in range(0, len(tokens), 2):
        block = tokens[i]
        cue = tokens[i + 1] if i + 1 < len(tokens) else None
        if block and block.strip():
            sents = _split_text_chunks(block)
            for k, ctext in enumerate(sents):
                caps = bool(CAPS_RE.fullmatch(ctext))
                jr, jp = _jitter(ctext)
                r = base
                p = _hz(STORYTIME_PITCH)
                vol = "+0%"
                if caps:
                    r += CAPS_RATE_DELTA
                    p += CAPS_PITCH_DELTA
                    vol = CAPS_VOLUME
                else:
                    if is_twist:
                        r += TWIST_RATE_DELTA
                        p -= 3
                    elif listy and not is_rule:
                        r += FAST_LIST_DELTA
                    r += jr
                    p += jp
                # Short punch lines land slower with a small hold after.
                words = ctext.split()
                punch = (not caps) and len(words) <= 4 and not is_twist and k > 0
                if punch:
                    r -= 4
                gap = GAP_CAPS if caps else (GAP_COMMA if ctext.endswith((",", "—", "-")) else GAP_SENTENCE)
                if punch:
                    gap = 0.16
                chunks.append(
                    Chunk("speak", text=ctext, rate=_fmt_pct(r), pitch=_fmt_hz(p), volume=vol, gap_after=gap)
                )
        if cue:
            low = cue.lower()
            if low.startswith("pause"):
                parts = low.split()
                sec = float(parts[1]) if len(parts) > 1 else 0.25
                chunks.append(Chunk("pause", gap_after=sec, caption=False))
            else:
                chunks.append(_cue(low))

    # No trailing silence on the last chunk: the engine adds voiceTail.
    if chunks and chunks[-1].kind in ("speak", "cue", "pause"):
        chunks[-1].gap_after = 0.0
    # Hesitation: an ellipsis at the end of a sentence gets a small extra beat.
    for c in chunks:
        if c.kind == "speak" and c.text.endswith("..."):
            c.rate = _fmt_pct(_pct(c.rate) - 6)
            if c.gap_after:
                c.gap_after += 0.10
    return chunks


def _cue(name: str, gap_before: float = 0.0) -> Chunk:
    spec = CUES[name]
    if gap_before:
        # Caller handles lead pauses as their own chunks; keep signature simple.
        pass
    return Chunk(
        "cue",
        text=spec["say"],
        rate=spec["rate"],
        pitch=spec["pitch"],
        volume=spec["volume"],
        gap_after=spec["gap_after"],
        caption=False,
    )


# --- MP3 helpers -------------------------------------------------------------
# edge-tts streams MPEG-2 Layer III, 24 kHz, 48 kbps, mono (frame = 144 bytes,
# 576 samples = 24 ms). We measure the format from the first real frame so the
# silence frames always match.
_BR_V2_L3 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0]
_SR = {3: [44100, 48000, 32000], 2: [22050, 24000, 16000], 0: [11025, 12000, 8000]}


def _strip_id3(data: bytes) -> bytes:
    if data[:3] == b"ID3" and len(data) > 10:
        size = ((data[6] & 0x7F) << 21) | ((data[7] & 0x7F) << 14) | ((data[8] & 0x7F) << 7) | (data[9] & 0x7F)
        return data[10 + size:]
    return data


def _first_frame(data: bytes) -> tuple[bytes, int]:
    """Return (header bytes, frame length) of the first MPEG frame."""
    n = len(data)
    for i in range(0, min(n, 4096)):
        if data[i] != 0xFF or (data[i + 1] & 0xE0) != 0xE0:
            continue
        ver = (data[i + 1] >> 3) & 3
        layer = (data[i + 1] >> 1) & 3
        br_idx = data[i + 2] >> 4
        sr_idx = (data[i + 2] >> 2) & 3
        pad = (data[i + 2] >> 1) & 1
        if ver == 1 or layer != 1 or br_idx in (0, 15) or sr_idx == 3:
            continue
        bitrate = (_BR_V2_L3 if ver != 3 else _BR_V2_L3)[br_idx] * 1000
        sample_rate = _SR[ver][sr_idx]
        samples = 1152 if ver == 3 else 576
        frame_len = (144 if ver == 3 else 72) * bitrate // sample_rate + pad
        return data[i:i + 4], frame_len
    raise RuntimeError("no MPEG audio frame found in TTS output")


def make_silence(seconds: float, template: bytes, frame_len: int) -> bytes:
    """Build exact-duration silence frames that match the TTS stream format."""
    if seconds <= 0 or frame_len <= 4:
        return b""
    # samples/frame from the header
    b1, b2 = template[1], template[2]
    ver = (b1 >> 3) & 3
    sr_idx = (b2 >> 2) & 3
    sample_rate = _SR[ver][sr_idx]
    spf = 1152 if ver == 3 else 576
    frames = max(1, round(seconds * sample_rate / spf))
    header = bytearray(template)
    header[2] &= 0xFD  # no padding, so every frame is frame_len bytes
    frame = bytes(header) + bytes(frame_len - 4)
    return frame * frames


async def _tts_raw(text: str, voice: str, rate: str, pitch: str, volume: str) -> tuple[bytes, list[dict]]:
    """One edge-tts call with retries; returns raw mp3 bytes and word boundaries."""
    last: Exception | None = None
    for attempt in range(5):
        try:
            comm = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch, volume=volume, boundary="WordBoundary")
            audio = bytearray()
            words: list[dict] = []
            async for ch in comm.stream():
                if ch["type"] == "audio":
                    audio.extend(ch["data"])
                elif ch["type"] == "WordBoundary":
                    words.append(
                        {
                            "text": ch["text"],
                            "start": round(ch["offset"] / 1e7, 3),
                            "end": round((ch["offset"] + ch["duration"]) / 1e7, 3),
                        }
                    )
            if not audio:
                raise RuntimeError("no audio returned")
            return bytes(audio), words
        except Exception as exc:  # noqa: BLE001 - endpoint is flaky
            last = exc
            await asyncio.sleep(1.5 * (attempt + 1))
    raise RuntimeError(f"edge-tts failed after 5 attempts: {last}")


def _mp3_seconds(data: bytes) -> float:
    """Duration of an MP3 byte string by walking its frames."""
    i = 0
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
        bitrate = _BR_V2_L3[br_idx] * 1000
        sample_rate = _SR[ver][sr_idx]
        samples = 1152 if ver == 3 else 576
        frame_len = (144 if ver == 3 else 72) * bitrate // sample_rate + pad
        if frame_len <= 0:
            i += 1
            continue
        total += samples / sample_rate
        i += frame_len
    return total


FRAME_SECONDS_CACHE = {}


def _trim_mp3(raw: bytes, words: list[dict], frame_len: int, sample_rate: int, spf: int, lead: float = 0.05, tail: float = 0.12) -> tuple[bytes, list[dict], float]:
    """Cut the long TTS silence at both ends of a chunk so beats are *our* gaps.

    Returns (trimmed audio, words shifted to the trimmed clip, clip duration).
    """
    frame_sec = spf / sample_rate
    if not words:
        return raw, words, _mp3_seconds(raw)
    t0 = max(0.0, words[0]["start"] - lead)
    t1 = words[-1]["end"] + tail
    f0 = int(t0 / frame_sec)
    f1 = int(t1 / frame_sec) + 1
    total_frames = len(raw) // frame_len
    f1 = min(f1, total_frames)
    cut = raw[f0 * frame_len:f1 * frame_len]
    shift = f0 * frame_sec
    shifted = [{"text": w["text"], "start": round(max(0.0, w["start"] - shift), 3), "end": round(max(0.0, w["end"] - shift), 3)} for w in words]
    return cut, shifted, len(cut) / frame_len * frame_sec


async def synth_line(
    text: str, voice: str, base_rate: str, scene: dict, episode: dict, out_path: Path, align_words=None
) -> tuple[list[dict], dict]:
    """Synthesize one scene line in storytime style.

    Returns (caption words shifted to the final clip timeline, plan summary).
    """
    chunks = plan_line(text, base_rate, scene, episode)
    audio_parts: list[bytes] = []
    words_out: list[dict] = []
    offsets: list[dict] = []
    template = None
    frame_len = 0
    clock = 0.0
    summary = []
    for ch in chunks:
        if ch.kind == "pause":
            if template is None:
                template, frame_len = b"\xff\xf3\x64\xc4", 144
            sil = make_silence(ch.gap_after, template, frame_len)
            audio_parts.append(sil)
            clock += _mp3_seconds(sil)
            summary.append(f"pause {ch.gap_after:.2f}s")
            continue
        raw, words = await _tts_raw(ch.text, voice, ch.rate, ch.pitch, ch.volume)
        raw = _strip_id3(raw)
        if template is None:
            template, frame_len = _first_frame(raw)
        b1, b2 = template[1], template[2]
        ver = (b1 >> 3) & 3
        sr_idx = (b2 >> 2) & 3
        sample_rate = _SR[ver][sr_idx]
        spf = 1152 if ver == 3 else 576
        raw, words, dur = _trim_mp3(raw, words, frame_len, sample_rate, spf)
        audio_parts.append(raw)
        if ch.caption and align_words is not None:
            aligned = align_words(ch.text, words)
            for w in aligned:
                words_out.append({"text": w["text"], "start": round(clock + w["start"], 3), "end": round(clock + w["end"], 3)})
        clock += dur
        if ch.gap_after > 0:
            sil = make_silence(ch.gap_after, template, frame_len)
            audio_parts.append(sil)
            clock += _mp3_seconds(sil)
        summary.append(f"{ch.kind}:{ch.text!r} rate={ch.rate} pitch={ch.pitch} vol={ch.volume} gap={ch.gap_after:.2f}")
    full = b"".join(audio_parts)
    out_path.write_bytes(full)
    plan = {"mode": "storytime", "chunks": len(summary), "duration": round(_mp3_seconds(full), 3), "summary": summary}
    return words_out, plan
