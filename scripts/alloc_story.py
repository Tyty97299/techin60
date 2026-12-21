#!/usr/bin/env python3
"""
Allocate the 65.0 s runtime of the "In this town..." story batch.

Reads batch.json (release batch-2026-12-22-v2) plus each episode's voice
manifest, keeps the END scene at >= 4.2 s so the PART 1 / comment prompt can
breathe, then gives every other scene its needed voice time + a proportional
share of the remaining slack (so cuts stay fast, about 2.4-3.1 s per shot).

Usage: python3 scripts/alloc_story.py
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "src" / "episodes"
TARGET = 65.0
END_MIN = 4.2

batch = json.loads((EP / "batch.json").read_text())
slugs = [e["slug"] for e in batch["episodes"]]
bad = 0
for slug in slugs:
    ep_p = EP / f"{slug}.json"
    mn_p = EP / "generated" / f"{slug}.audio.json"
    if not mn_p.exists():
        print(f"{slug}: missing audio manifest")
        bad += 1
        continue
    ep = json.loads(ep_p.read_text())
    mn = json.loads(mn_p.read_text())
    need = {}
    for sc in ep["scenes"]:
        m = mn["scenes"][sc["id"]]
        lead = float(sc.get("voiceStart", ep.get("voiceStart", 0.07)))
        tail = float(sc.get("voiceTail", ep.get("voiceTail", 0.1)))
        need[sc["id"]] = lead + float(m["duration"]) + tail
    end = next((s for s in ep["scenes"] if s.get("end") or s["type"] == "endCard"), None)
    if end is None:
        end = ep["scenes"][-1]
    body = [s for s in ep["scenes"] if s is not end]
    end_sec = max(END_MIN, round(need[end["id"]] + 0.05, 2))
    rem = TARGET - end_sec
    s_need = sum(need[s["id"]] for s in body)
    extra = rem - s_need
    if extra < -0.01:
        print(f"{slug}: VOICE TOO LONG by {-extra:.2f}s (speech {s_need:.2f}s + end {end_sec:.2f}s) -> raise rate or trim lines")
        bad += 1
        continue
    secs = []
    for s in body:
        sec = need[s["id"]] + extra * (need[s["id"]] / s_need)
        # keep every story shot between 1.9 s and 3.2 s; anything longer gets a hard cut in the script
        sec = max(need[s["id"]] + 0.02, min(3.2, round(sec, 2)))
        secs.append(sec)
    total = sum(secs) + end_sec
    # push the rounding remainder onto the longest / last body scene
    secs[-1] = round(secs[-1] + (TARGET - total), 2)
    end["seconds"] = end_sec
    for s, sec in zip(body, secs):
        s["seconds"] = sec
    total = sum(s["seconds"] for s in ep["scenes"])
    ep_p.write_text(json.dumps(ep, indent=2) + "\n")
    mins = min(s["seconds"] - need[s["id"]] for s in body)
    lens = [s["seconds"] for s in ep["scenes"]]
    print(f"{slug}: sum={total:.2f}s end={end_sec}s slack_min={mins:+.2f}s shots={len(body)} speech={s_need:.2f}s lengths={lens}")
sys.exit(1 if bad else 0)
