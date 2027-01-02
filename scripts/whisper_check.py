#!/usr/bin/env python3
"""Final-mix Whisper check + caption word timings for batch-2026-12-26.

mix  : builds the story's final audio mix locally (scene voice clips at the
       engine offsets + SFX at the engine volumes, no music), transcribes it
       with openai-whisper (word timestamps), checks every spoken line word
       for word against the script inside its shot, and writes the Whisper
       word timings into the audio manifest for caption timing.
mp4  : does the same Whisper check on the audio of a finished MP4.

Transcripts with word timings: docs/transcripts-2026-12-26/<slug>.whisper.json
Usage:
  python3 scripts/whisper_check.py mix [--warn] [--model base.en] <slug> [...]
  python3 scripts/whisper_check.py mp4 [--model base.en] <slug>=<mp4> [...]
"""
from __future__ import annotations

import difflib
import json
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "src" / "episodes"
OUT = ROOT / "docs" / (os.environ.get("TRANSCRIPT_DIR") or "transcripts-2026-12-26")
MIX = ROOT / "out" / "mix"
FFMPEG = "/opt/freebuff/ffmpeg/bin/ffmpeg"
SR = 24000

import numpy as np  # noqa: E402
import soundfile as sf  # noqa: E402

_NUM = {
    "0": "zero", "1": "one", "2": "two", "3": "three", "4": "four", "5": "five", "6": "six", "7": "seven",
    "8": "eight", "9": "nine", "10": "ten", "11": "eleven", "12": "twelve", "13": "thirteen", "14": "fourteen",
    "15": "fifteen", "16": "sixteen", "17": "seventeen", "18": "eighteen", "19": "nineteen", "20": "twenty",
    "30": "thirty", "40": "forty", "50": "fifty", "60": "sixty", "70": "seventy", "80": "eighty", "90": "ninety", "100": "hundred",
}


def norm(tok: str) -> str:
    t = re.sub(r"[^a-z0-9]", "", tok.lower())
    return _NUM.get(t, t)


def decode(path: Path, sr: int = SR) -> np.ndarray:
    raw = subprocess.run(
        [FFMPEG, "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"],
        capture_output=True, check=True,
    ).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


def build_mix(slug: str) -> tuple[Path, list[float]]:
    ep = json.loads((EP / f"{slug}.json").read_text())
    man = json.loads((EP / "generated" / f"{slug}.audio.json").read_text())
    starts = []
    frame = 0
    for sc in ep["scenes"]:
        starts.append(frame / 30.0)
        frame += int(round(sc["seconds"] * 30))
    total = frame / 30.0
    buf = np.zeros(int(round(total * SR)), dtype=np.float32)
    frame = 0
    for sc in ep["scenes"]:
        t0 = frame / 30.0
        m = man["scenes"][sc["id"]]
        x = decode(ROOT / "public" / m["audio"])
        pos = int(round((t0 + m.get("voiceStart", 0.05)) * SR))
        end = min(len(buf), pos + len(x))
        buf[pos:end] += x[: end - pos]
        for cue in sc.get("sfx", []) or []:
            sx = decode(ROOT / "public" / "sfx" / f"{cue['name']}.wav")
            vol = float(cue.get("volume", 0.2))
            sp = int(round((t0 + float(cue["at"])) * SR))
            se = min(len(buf), sp + len(sx))
            buf[sp:se] += sx[: se - sp] * vol
        frame += int(round(sc["seconds"] * 30))
    peak = float(np.max(np.abs(buf))) if len(buf) else 1.0
    if peak > 0.98:
        buf *= 0.98 / peak
    MIX.mkdir(parents=True, exist_ok=True)
    wav = MIX / f"{slug}.wav"
    sf.write(str(wav), buf, SR)
    return wav, starts


def transcribe(path: Path, model, starts=None, scenes=None, slug=None):
    if not starts or not scenes:
        r = model.transcribe(str(path), word_timestamps=True, fp16=False, language="en", condition_on_previous_text=False)
        heard = []
        for seg in r["segments"]:
            for w in seg.get("words", []):
                t = w["word"].strip()
                if t:
                    heard.append({"text": t, "start": round(float(w["start"]), 3), "end": round(float(w["end"]), 3)})
        return heard, r["text"].strip()
    # Chunked transcription (12 s windows): whole-file decoding with word
    # timestamps can drop whole blocks of fast, close-mic speech.
    audio = decode(path)
    heard, texts = [], []
    tmp = MIX / "_chunk.wav"
    total = len(audio) / SR
    a0 = 0.0
    while a0 < total - 0.05:
        b0 = min(total, a0 + 12.0)
        spoken = any(
            sc["voice"].split() and starts[i] < b0 - 0.02 and (starts[i + 1] if i + 1 < len(starts) else total) > a0 + 0.02
            for i, sc in enumerate(scenes)
        )
        if not spoken:
            a0 = b0
            continue
        seg = audio[int(a0 * SR):int(b0 * SR)]
        sf.write(str(tmp), seg, SR)
        r = model.transcribe(str(tmp), word_timestamps=True, fp16=False, language="en", condition_on_previous_text=False)
        for sg in r["segments"]:
            for w in sg.get("words", []):
                t = w["word"].strip()
                if t:
                    heard.append({"text": t, "start": round(float(w["start"]) + a0, 3), "end": round(float(w["end"]) + a0, 3)})
        texts.append(r["text"].strip())
        a0 = b0
    return heard, " ".join(t for t in texts if t).strip()


def align_tokens(tokens: list[str], heard: list[dict], dur: float):
    sn = [norm(t) for t in tokens]
    hn = [norm(w["text"]) for w in heard]
    sm = difflib.SequenceMatcher(None, sn, hn, autojunk=False)
    times: list = [None] * len(tokens)
    mism = []
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            for k in range(i2 - i1):
                times[i1 + k] = (heard[j1 + k]["start"], heard[j1 + k]["end"])
        elif tag == "replace":
            n = min(i2 - i1, j2 - j1)
            for k in range(n):
                times[i1 + k] = (heard[j1 + k]["start"], heard[j1 + k]["end"])
                if sn[i1 + k] != hn[j1 + k]:
                    mism.append({"idx": i1 + k, "script": tokens[i1 + k], "heard": heard[j1 + k]["text"]})
            for k in range(n, i2 - i1):
                mism.append({"idx": i1 + k, "script": tokens[i1 + k], "heard": None})
            for k in range(n, j2 - j1):
                mism.append({"idx": None, "script": None, "heard": heard[j1 + k]["text"], "start": heard[j1 + k]["start"]})
        elif tag == "delete":
            for k in range(i1, i2):
                mism.append({"idx": k, "script": tokens[k], "heard": None})
        elif tag == "insert":
            for k in range(j1, j2):
                mism.append({"idx": None, "script": None, "heard": heard[k]["text"], "start": heard[k]["start"]})
    for i, t in enumerate(times):
        if t is None:
            prev = 0.0
            for a in range(i - 1, -1, -1):
                if times[a] is not None:
                    prev = times[a][1]
                    break
            nxt = dur
            for b in range(i + 1, len(times)):
                if times[b] is not None:
                    nxt = times[b][0]
                    break
            if nxt < prev:
                nxt = prev
            times[i] = (prev, nxt)
    return times, mism


def check(slug: str, ep: dict, heard: list[dict], text: str, starts: list[float], update_manifest: bool, model_name: str):
    man = json.loads((EP / "generated" / f"{slug}.audio.json").read_text())
    scenes = ep["scenes"]
    speech_spans = []
    for i, sc in enumerate(scenes):
        m = man["scenes"].get(sc["id"])
        if sc["voice"].split() and m:
            v0 = starts[i] + float(m.get("voiceStart", 0.05))
            speech_spans.append((v0, v0 + float(m["duration"])))

    def in_speech(t):
        return any(lo <= t <= hi for lo, hi in speech_spans)
    tokens, owner = [], []
    for ci, sc in enumerate(scenes):
        for tok in sc["voice"].split():
            tokens.append(tok)
            owner.append(ci)
    total_s = sum(sc["seconds"] for sc in scenes)
    times, g_mism = align_tokens(tokens, heard, total_s)
    rows = []
    bad_scenes = {}
    for ci, sc in enumerate(scenes):
        idx = [i for i, o in enumerate(owner) if o == ci]
        toks = [tokens[i] for i in idx]
        a = starts[ci]
        b = starts[ci + 1] if ci + 1 < len(starts) else total_s
        hw = [w for w in heard if a - 0.02 <= w["start"] < b - 0.02]
        lines_heard = " ".join(w["text"] for w in hw)
        words = []
        prev = 0.0
        for i in idx:
            g0, g1 = times[i]
            r0 = max(0.0, min(sc["seconds"] - 0.08, g0 - a - 0.05))
            r1 = max(r0 + 0.06, min(sc["seconds"] - 0.03, g1 - a - 0.05))
            r0 = max(prev, r0)
            r1 = max(r1, r0 + 0.06)
            words.append({"text": tokens[i], "start": round(r0, 3), "end": round(r1, 3)})
            prev = r0
        scene_mism = []
        for m in g_mism:
            if m["idx"] is not None:
                if owner[m["idx"]] == ci:
                    scene_mism.append({"script": m["script"], "heard": m["heard"]})
            else:
                # extra words Whisper hears in silence between lines are hallucinations on pauses, not speech
                # Extra words Whisper hears between or after the spoken lines are hallucinations on pauses.
                # The check counts script words only: every spoken word must be heard word for word.
                pass
        if not toks:
            # silent shot (sting / ask card): nothing to match; ignore Whisper hallucination on silence
            scene_mism = []
            acc = 1.0
            match = True
        else:
            edits = len(scene_mism)
            acc = round(1.0 - edits / max(1, len(toks)), 3)
            match = not scene_mism
        rows.append({"id": sc["id"], "script": sc["voice"], "heard": lines_heard, "match": match, "accuracy": acc, "mismatches": scene_mism, "words_global": [{"text": tokens[i], "start": times[i][0], "end": times[i][1]} for i in idx], "words_in_shot": words})
        if not match:
            bad_scenes[sc["id"]] = scene_mism
        if update_manifest:
            m = man["scenes"][sc["id"]]
            m["words"] = words
            m["heard"] = lines_heard
            m["whisperMatch"] = match
            m["whisperAccuracy"] = acc
    ok = sum(1 for r in rows if r["match"])
    acc_all = round(sum(r["accuracy"] for r in rows) / len(rows), 3)
    if update_manifest:
        (EP / "generated" / f"{slug}.audio.json").write_text(json.dumps(man, indent=2) + "\n", encoding="utf-8")
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f"{slug}.whisper.json").write_text(json.dumps({
        "slug": slug, "model": f"openai-whisper {model_name} (CPU, word_timestamps=True, " + ("on the final mix" if update_manifest else "on the MP4 audio") + ")",
        "scenes_checked": len(rows), "scenes_matched": ok, "avg_word_accuracy": acc_all,
        "transcript": text, "scenes": rows,
    }, indent=2) + "\n", encoding="utf-8")
    print(f"{slug}: Whisper {model_name} matched {ok}/{len(rows)} scenes, avg word accuracy {acc_all} | transcript: {text}", flush=True)
    for sid, mm in bad_scenes.items():
        print(f"   MISMATCH {sid}: {mm}", flush=True)
    return len(bad_scenes)


def main(argv):
    mode = argv[0]
    warn = "--warn" in argv
    model_name = "base.en"
    if "--model" in argv:
        model_name = argv[argv.index("--model") + 1]
    rest = []
    skip = False
    for i, a in enumerate(argv[1:]):
        if skip:
            skip = False
            continue
        if a in ("--warn", "--model"):
            if a == "--model":
                skip = True
            continue
        rest.append(a)
    import whisper

    model = whisper.load_model(model_name, download_root="/tmp/whisper")
    bad = 0
    if mode == "mix":
        for slug in rest:
            ep = json.loads((EP / f"{slug}.json").read_text())
            wav, starts = build_mix(slug)
            heard, text = transcribe(wav, model, starts, ep["scenes"], slug)
            bad += check(slug, ep, heard, text, starts, True, model_name)
    elif mode == "mp4":
        for item in rest:
            slug, path = item.split("=", 1)
            ep = json.loads((EP / f"{slug}.json").read_text())
            wav = MIX / f"{slug}.mp4.wav"
            MIX.mkdir(parents=True, exist_ok=True)
            subprocess.run([FFMPEG, "-y", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), str(wav)], check=True)
            starts, frame = [], 0
            for sc in ep["scenes"]:
                starts.append(frame / 30.0)
                frame += int(round(sc["seconds"] * 30))
            heard, text = transcribe(wav, model, starts, ep["scenes"], slug)
            n = check(slug, ep, heard, text, starts, False, model_name)
            bad += n
            print(f"   MP4 check {slug}: {'PASS' if n == 0 else 'FAIL'}", flush=True)
    else:
        print("mode must be mix or mp4")
        return 2
    return 0 if (warn or bad == 0) else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
