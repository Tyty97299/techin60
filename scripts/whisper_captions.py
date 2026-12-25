#!/usr/bin/env python3
"""Whisper check + caption word timings for batch-2026-12-26.

Runs openai-whisper (base.en, CPU) on every scene clip, compares the heard
words with the script word for word, writes the Whisper word timings into the
audio manifest (used by the on-screen captions) and stores the transcript with
word timings in docs/transcripts-2026-12-26/<slug>.whisper.json.

Usage: python3 scripts/whisper_captions.py [--warn] <slug> [<slug> ...]
"""
from __future__ import annotations

import concurrent.futures as cf
import difflib
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "src" / "episodes"
AUDIO = ROOT / "public" / "audio"
OUT = ROOT / "docs" / "transcripts-2026-12-26"

_model = None


def _init():
    global _model
    import whisper

    _model = whisper.load_model("base.en", download_root="/tmp/whisper")


_NUM = {
    "0": "zero", "1": "one", "2": "two", "3": "three", "4": "four", "5": "five", "6": "six", "7": "seven",
    "8": "eight", "9": "nine", "10": "ten", "11": "eleven", "12": "twelve", "13": "thirteen", "14": "fourteen",
    "15": "fifteen", "16": "sixteen", "17": "seventeen", "18": "eighteen", "19": "nineteen", "20": "twenty",
}


def norm(tok: str) -> str:
    t = re.sub(r"[^a-z0-9]", "", tok.lower())
    return _NUM.get(t, t)


CACHE = Path("/tmp/whisper_cache")


def _work(task):
    global _model
    slug, sid, audio_rel, script, lead = task
    CACHE.mkdir(parents=True, exist_ok=True)
    ap = ROOT / "public" / audio_rel
    cp = CACHE / f"{slug}__{sid}__{int(ap.stat().st_mtime)}.json"
    legacy = CACHE / f"{slug}__{sid}.json"
    if not cp.exists() and legacy.exists():
        try:
            d = json.loads(legacy.read_text())
            cp.write_text(json.dumps(d))
        except Exception:
            pass
    if cp.exists():
        try:
            d = json.loads(cp.read_text())
            return slug, sid, d["heard"], d["text"]
        except Exception:
            pass
    if _model is None:
        _init()
    path = ROOT / "public" / audio_rel
    r = _model.transcribe(str(path), word_timestamps=True, fp16=False, language="en", condition_on_previous_text=False)
    heard = []
    for seg in r["segments"]:
        for w in seg.get("words", []):
            t = w["word"].strip()
            if t:
                heard.append({"text": t, "start": round(float(w["start"]), 3), "end": round(float(w["end"]), 3)})
    text = r["text"].strip()
    cp.write_text(json.dumps({"heard": heard, "text": text}))
    print(f"  heard {slug}/{sid}: {text}", flush=True)
    return slug, sid, heard, text


def align(script: str, heard: list[dict], clip_dur: float):
    stoks = script.split()
    sn = [norm(t) for t in stoks]
    hn = [norm(w["text"]) for w in heard]
    sm = difflib.SequenceMatcher(None, sn, hn, autojunk=False)
    times: list[tuple[float, float] | None] = [None] * len(stoks)
    mismatches = []
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            for k in range(i2 - i1):
                times[i1 + k] = (heard[j1 + k]["start"], heard[j1 + k]["end"])
        elif tag == "replace":
            n = min(i2 - i1, j2 - j1)
            for k in range(n):
                times[i1 + k] = (heard[j1 + k]["start"], heard[j1 + k]["end"])
            for k in range(n, i2 - i1):
                mismatches.append({"script": stoks[i1 + k], "heard": None})
            for k in range(n, j2 - j1):
                mismatches.append({"script": None, "heard": heard[j1 + k]["text"]})
            if n:
                for k in range(n):
                    if sn[i1 + k] != hn[j1 + k]:
                        mismatches.append({"script": stoks[i1 + k], "heard": heard[j1 + k]["text"]})
        elif tag == "delete":
            for k in range(i1, i2):
                mismatches.append({"script": stoks[k], "heard": None})
        elif tag == "insert":
            for k in range(j1, j2):
                mismatches.append({"script": None, "heard": heard[k]["text"]})
    # Fill unmatched tokens by interpolation between known neighbours.
    for i, t in enumerate(times):
        if t is None:
            prev_end = 0.0
            for a in range(i - 1, -1, -1):
                if times[a] is not None:
                    prev_end = times[a][1]
                    break
            next_start = clip_dur
            for b in range(i + 1, len(times)):
                if times[b] is not None:
                    next_start = times[b][0]
                    break
            if next_start < prev_end:
                next_start = prev_end
            times[i] = (round(prev_end, 3), round(next_start, 3))
    words = []
    prev = 0.0
    for tok, (a, b) in zip(stoks, times):
        a = max(prev, a)
        b = max(b, a + 0.05)
        words.append({"text": tok, "start": round(a, 3), "end": round(b, 3)})
        prev = a
    edits = len(mismatches)
    acc = 1.0 - edits / max(1, len(stoks))
    return words, mismatches, round(acc, 3)


def main(argv):
    warn = "--warn" in argv
    slugs = [a for a in argv if not a.startswith("--")]
    tasks = []
    mans = {}
    eps = {}
    for slug in slugs:
        ep = json.loads((EP / f"{slug}.json").read_text())
        man = json.loads((EP / "generated" / f"{slug}.audio.json").read_text())
        eps[slug] = ep
        mans[slug] = man
        for sc in ep["scenes"]:
            m = man["scenes"][sc["id"]]
            tasks.append((slug, sc["id"], m["audio"], sc["voice"], m["voiceStart"]))
    heard_map = {}
    for task in tasks:
        slug, sid, heard, text = _work(task)
        heard_map[(slug, sid)] = (heard, text)
    OUT.mkdir(parents=True, exist_ok=True)
    bad_scenes = 0
    for slug in slugs:
        ep = eps[slug]
        man = mans[slug]
        rows = []
        ok = 0
        for sc in ep["scenes"]:
            sid = sc["id"]
            m = man["scenes"][sid]
            heard, text = heard_map[(slug, sid)]
            words, mism, acc = align(sc["voice"], heard, m["duration"])
            match = not mism
            ok += 1 if match else 0
            m["words"] = words
            m["heard"] = text
            m["whisperMatch"] = match
            m["whisperAccuracy"] = acc
            rows.append({"id": sid, "script": sc["voice"], "heard": text, "match": match, "accuracy": acc, "mismatches": mism, "words": heard})
        (EP / "generated" / f"{slug}.audio.json").write_text(json.dumps(man, indent=2) + "\n", encoding="utf-8")
        acc_all = round(sum(r["accuracy"] for r in rows) / len(rows), 3)
        (OUT / f"{slug}.whisper.json").write_text(json.dumps({
            "slug": slug,
            "model": "openai-whisper base.en (CPU, word_timestamps=True)",
            "scenes_checked": len(rows),
            "scenes_matched": ok,
            "avg_word_accuracy": acc_all,
            "scenes": rows,
        }, indent=2) + "\n", encoding="utf-8")
        print(f"{slug}: whisper matched {ok}/{len(rows)} scenes, avg word accuracy {acc_all}")
        for r in rows:
            if not r["match"]:
                bad_scenes += 1
                print(f"   MISMATCH {r['id']}: script={r['script']!r} heard={r['heard']!r} mism={r['mismatches']}")
    return 0 if (warn or bad_scenes == 0) else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
