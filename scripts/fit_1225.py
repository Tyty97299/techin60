#!/usr/bin/env python3
"""TTS fit loop for batch-2026-12-25.

Runs the storytime TTS batch, reads the OVER lines, raises voiceRate for the
lines that do not fit their shot, writes scripts/rates_1225.json, rebuilds the
episode JSONs and repeats until there are no overflows.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SLUGS = ["story-bus-fare", "story-bell-five", "story-diner-jar", "story-library-aloud", "story-door-four"]
RATES = ROOT / "scripts" / "rates_1225.json"


def run(cmd):
    return subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)


def main():
    if not RATES.exists():
        RATES.write_text("{}\n")
    for attempt in range(1, 9):
        b = run([sys.executable, "scripts/build_1225.py"])
        if b.returncode != 0:
            print(b.stdout, b.stderr)
            sys.exit(1)
        t = run([sys.executable, "scripts/tts_storytime_batch.py"] + SLUGS)
        print(f"--- fit attempt {attempt} (tts exit {t.returncode})")
        print(t.stdout)
        if t.returncode == 0:
            print("all lines fit")
            return
        # parse: "   OVER ('s1-03', 3.51, 3.0, 0.51, 'line')" -- slug printed above
        rates = json.loads(RATES.read_text())
        cur_slug = None
        changed = 0
        for line in t.stdout.splitlines():
            m = re.match(r"^(story-[a-z0-9-]+): lines=", line)
            if m:
                cur_slug = m.group(1)
            m = re.match(r"^\s+OVER \('([^']+)', ([\d.]+), ([\d.]+), ([\d.]+), ", line)
            if m and cur_slug:
                sid, need, secs = m.group(1), float(m.group(2)), float(m.group(3))
                ep = json.loads((ROOT / "src" / "episodes" / f"{cur_slug}.json").read_text())
                scene = next(s for s in ep["scenes"] if s["id"] == sid)
                cur = scene.get("voiceRate", ep.get("rate", "+24%"))
                pct = int(cur.strip("%")) if "%" in cur else int(cur)
                # audio duration now = need - 0.13 (lead 0.05 + tail 0.08)
                audio = max(0.2, need - 0.13)
                target = secs - 0.13 - 0.05
                factor = audio / target
                newpct = int(((1 + pct / 100.0) * factor - 1) * 100 + 0.999) + 2
                newpct = max(newpct, pct + 3)
                rates.setdefault(cur_slug, {})[sid] = f"+{newpct}%"
                changed += 1
        if not changed:
            print("no OVER lines parsed; stopping")
            sys.exit(1)
        RATES.write_text(json.dumps(rates, indent=1) + "\n")
        print(f"updated {changed} rates")
    print("too many attempts")
    sys.exit(1)


if __name__ == "__main__":
    main()
