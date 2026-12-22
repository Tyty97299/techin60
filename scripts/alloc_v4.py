#!/usr/bin/env python3
"""
Allocate the exact 65.0 s runtime (1950 frames) for batch-2026-12-22-v4.

Every story has 20 body shots (92 frames = 3.0667 s each, with a hard camera cut
inside every shot at 1.5333 s so the composition changes every 1.5-1.7 s) and one
end lockup of 110 frames (3.6667 s, cam2 at 1.50 s and cam3 at 3.00 s).
It also checks that each voice line fits inside its shot.

Usage: python3 scripts/alloc_v6.py
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "src" / "episodes"
BODY_SHOTS = 20
BODY_FRAMES = 92
END_FRAMES = 110

batch = json.loads((EP / "batch-2026-12-22-v4.json").read_text())
bad = 0
for b in batch["episodes"]:
    slug = b["slug"]
    ep_p = EP / f"{slug}.json"
    mn_p = EP / "generated" / f"{slug}.audio.json"
    if not mn_p.exists():
        print(f"{slug}: missing audio manifest")
        bad += 1
        continue
    ep = json.loads(ep_p.read_text())
    mn = json.loads(mn_p.read_text())
    scenes = ep["scenes"]
    if len(scenes) != BODY_SHOTS + 1:
        print(f"{slug}: expected {BODY_SHOTS + 1} scenes, found {len(scenes)}")
        bad += 1
        continue
    overflow = 0
    for i, sc in enumerate(scenes):
        frames = END_FRAMES if i == BODY_SHOTS else BODY_FRAMES
        sec = round(frames / 30.0, 4)
        m = mn["scenes"].get(sc["id"])
        if not m:
            print(f"{slug}/{sc['id']}: missing in audio manifest")
            bad += 1
            continue
        lead = float(sc.get("voiceStart", ep.get("voiceStart", 0.05)))
        tail = float(sc.get("voiceTail", ep.get("voiceTail", 0.08)))
        need = lead + float(m["duration"]) + tail
        if need > sec + 0.005:
            print(f"{slug}/{sc['id']}: VOICE TOO LONG need={need:.2f}s shot={sec:.2f}s -> {sc['voice']}")
            overflow += 1
        sc["seconds"] = sec
    ep_p.write_text(json.dumps(ep, indent=2) + "\n")
    frames = sum(int(round(s["seconds"] * 30)) for s in scenes)
    print(f"{slug}: {len(scenes)} scenes, {frames} frames = {frames / 30:.2f} s, overflows={overflow}")
    bad += overflow
sys.exit(1 if bad else 0)
