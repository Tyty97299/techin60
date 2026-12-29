#!/usr/bin/env python3
"""Voice fit loop for the 2026-12-29 batch (question hook + one-word gate).

Every spoken line must end 0.10 s before its cut; shot 1 (the question hook)
must end before the first cut at 2.6 s and shot 2 (rule) by 6.0 s.
Raises voiceSpeed for over-long lines, rebuilds the 5 episodes and repeats.
"""
import json
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SLUGS = ["story-diner-candle", "story-hall-voice", "story-square-lantern", "story-post-tomorrow", "story-library-hour"]
SPEEDS = ROOT / "scripts" / "speeds_batch_1229.json"
DEFAULT = 1.14
MAX_SPEED = 1.78


def run(cmd, env=None):
    return subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, env=env)


def main():
    if not SPEEDS.exists():
        SPEEDS.write_text("{}\n")
    attempts = int(sys.argv[1]) if len(sys.argv) > 1 else 8
    for attempt in range(1, attempts + 1):
        b = run([sys.executable, "scripts/stories_batch.py"])
        if b.returncode != 0:
            print(b.stdout, b.stderr)
            sys.exit(1)
        t = run([sys.executable, "scripts/tts_kokoro.py"] + SLUGS, env={**os.environ, "SPEEDS_FILE": "speeds_batch_1229.json"})
        print(f"--- fit attempt {attempt} (tts exit {t.returncode})")
        print(t.stdout[-3000:])
        if t.returncode == 0:
            print("all lines fit")
            return
        speeds = json.loads(SPEEDS.read_text())
        cur_slug = None
        changed = 0
        for line in t.stdout.splitlines():
            m = re.match(r"^(story-[a-z0-9-]+|sample-[a-z0-9-]+): lines=", line)
            if m:
                cur_slug = m.group(1)
            m = re.match(r"^\s+OVER \('([^']+)', ([\d.]+), ([\d.]+), ([\d.]+), ", line)
            if m and cur_slug:
                sid, need, lim = m.group(1), float(m.group(2)), float(m.group(3))
                ep = json.loads((ROOT / "src" / "episodes" / f"{cur_slug}.json").read_text())
                scene = next(s for s in ep["scenes"] if s["id"] == sid)
                cur = float(speeds.get(cur_slug, {}).get(sid, scene.get("voiceSpeed", DEFAULT)))
                lead = float(ep.get("voiceStart", 0.05))
                audio = max(0.2, need - lead)
                target = max(0.3, lim - lead - 0.03)
                new = min(MAX_SPEED, round(cur * (audio / target) * 1.015 + 0.004, 3))
                if new <= cur:
                    new = min(MAX_SPEED, round(cur + 0.03, 3))
                speeds.setdefault(cur_slug, {})[sid] = new
                changed += 1
        if not changed:
            print("no OVER lines parsed; stopping")
            sys.exit(1)
        SPEEDS.write_text(json.dumps(speeds, indent=1) + "\n")
        print(f"updated {changed} speeds")
    print("too many attempts")
    sys.exit(1)


if __name__ == "__main__":
    main()
