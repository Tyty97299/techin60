#!/usr/bin/env python3
"""
Allocate the 65.0 s runtime of the "In this town..." story batch.

Reads batch.json plus each episode's voice manifest, keeps the END scene at
>= 4.2 s so the PART 1 / comment prompt can breathe, then gives every other
scene at least its needed voice time + a small hold, and spreads the remaining
slack over the body scenes in proportion to their voice time (water-filling,
capped at 2.60 s per shot; if every shot is capped the cap rises to 2.64 s).

Usage: python3 scripts/alloc_story.py
"""
import json
import math
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "src" / "episodes"
TARGET = 86.0
END_MIN = 4.2
MIN_SHOT = 1.40
CAP = 2.60
CAP_HARD = 2.64

batch = json.loads((EP / "batch-2026-12-21-v4.json").read_text())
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
    if rem - s_need < -0.01:
        print(f"{slug}: VOICE TOO LONG by {s_need - rem:.2f}s (speech {s_need:.2f}s + end {end_sec:.2f}s) -> raise rate or trim lines")
        bad += 1
        continue
    floors = []
    for s in body:
        n = need[s["id"]]
        f = max(n + 0.02, MIN_SHOT)
        if s is body[-1] or s is body[-2]:
            f = max(f, min(CAP, n + 0.25))
        floors.append(f)
    if sum(floors) > rem:
        floors = [need[s["id"]] + 0.02 for s in body]
    fixed = [None] * len(body)
    for cap in (CAP, CAP_HARD):
        fixed = [None] * len(body)
        budget = rem - sum(floors)
        active = list(range(len(body)))
        while active and budget > 1e-6:
            wsum = sum(need[body[i]["id"]] for i in active)
            if wsum <= 0:
                break
            hit = []
            for i in active:
                share = budget * (need[body[i]["id"]] / wsum)
                if floors[i] + share >= cap:
                    fixed[i] = cap
                    hit.append(i)
            if not hit:
                for i in active:
                    fixed[i] = floors[i] + budget * (need[body[i]["id"]] / wsum)
                budget = 0.0
                active = []
                break
            for i in hit:
                budget -= cap - floors[i]
                active.remove(i)
        if all(v is not None for v in fixed):
            break
    secs = [round(v, 2) if v is not None else round(floors[i], 2) for i, v in enumerate(fixed)]
    total = sum(secs) + end_sec
    # push the rounding remainder onto the last body scene that still has room below the cap
    diff = round(TARGET - total, 2)
    room = [i for i in range(len(secs)) if secs[i] + diff <= CAP_HARD + 0.02]
    target_i = room[-1] if room else len(secs) - 1
    secs[target_i] = round(secs[target_i] + diff, 2)
    # The engine converts every scene with round(seconds * 30). Nudge the last body
    # shot by a few frames so the composition is exactly 1950 frames = 65.00 s.
    fr = [int(math.floor(v * 30 + 0.5)) for v in secs] + [int(math.floor(end_sec * 30 + 0.5))]
    diff_frames = 2580 - sum(fr)
    if diff_frames:
        secs[-1] = round(secs[-1] + diff_frames / 30.0, 4)
    end["seconds"] = end_sec
    for s, sec in zip(body, secs):
        s["seconds"] = sec
    total = sum(s["seconds"] for s in ep["scenes"])
    frames = sum(int(math.floor(s["seconds"] * 30 + 0.5)) for s in ep["scenes"])
    ep_p.write_text(json.dumps(ep, indent=2) + "\n")
    mins = min(s["seconds"] - need[s["id"]] for s in body)
    lens = [s["seconds"] for s in ep["scenes"]]
    print(f"{slug}: sum={total:.3f}s frames={frames} ({frames/30:.2f}s) end={end_sec}s slack_min={mins:+.2f}s shots={len(body)} speech={s_need:.2f}s max={max(secs)}s")
    print(f"  lengths={lens}")
sys.exit(1 if bad else 0)
