#!/usr/bin/env python3
"""Upgrade the 5 batch-2026-12-24 stories to the settings that worked last batch.

Stories and lines stay exactly as in docs/stories-2026-12-24.md and the v6
episode JSONs. This script only applies the batch-2026-12-23-v2 settings:
- storytime voice (en-US-AvaMultilingualNeural, base +24%) + per-line voiceRate
- 21-shot fast rig: 4.4 s hook (cams at 0 / 1.5 / 3.0 s), 19 body shots of
  3.0 s (cut at 1.5 s), 3.6 s end lockup (cuts at 1.5 / 2.95 s) = 1950 frames
- night-shaded opening and dark set shade on every shot (fx.dark)
- the new look rose for the sister Rose in story-train-voice
- max 5 hashtags incl. #inthistown and #storytime
- PART 1 lockup with comment prompt "Comment PART 2 if you want the rest"
"""
import copy
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "src" / "episodes"

SLUGS = ["story-train-voice", "story-well-name", "story-mirror-spare", "story-toy-secret", "story-shadow-lie"]

# Per-story night shade values (opening / body / end).
DARK = {
    "story-train-voice": (0.28, 0.24, 0.24),
    "story-well-name": (0.26, 0.22, 0.24),
    "story-mirror-spare": (0.28, 0.24, 0.24),
    "story-toy-secret": (0.28, 0.24, 0.24),
    "story-shadow-lie": (0.30, 0.25, 0.24),
}

HASHTAGS = {
    "story-train-voice": ["#inthistown", "#storytime", "#voicestory", "#scarystories", "#twistending"],
    "story-well-name": ["#inthistown", "#storytime", "#wellstory", "#familytwist", "#twistending"],
    "story-mirror-spare": ["#inthistown", "#storytime", "#mirrorstory", "#scarystories", "#twistending"],
    "story-toy-secret": ["#inthistown", "#storytime", "#toystory", "#scarystories", "#twistending"],
    "story-shadow-lie": ["#inthistown", "#storytime", "#shadowstory", "#scarystories", "#twistending"],
}

# Per-shot voice rate overrides (shot index -> rate). Filled from TTS fit runs.
RATES = {}

HOOK_CAM3 = {"move": "orbit", "from": [-1.9, 1.75, 5.3], "to": [-1.3, 1.62, 4.6], "fov": 48, "at": 3.0}


def main():
    rates_path = ROOT / "scripts" / "rates_1224.json"
    rates = json.loads(rates_path.read_text()) if rates_path.exists() else RATES
    for slug in SLUGS:
        p = EP / f"{slug}.json"
        ep = json.loads(p.read_text())
        ep["release"] = "batch-2026-12-24"
        ep["voice"] = "en-US-AvaMultilingualNeural"
        ep["rate"] = "+24%"
        ep["voiceStyle"] = "storytime"
        ep["voiceStart"] = 0.05
        ep["voiceTail"] = 0.08
        ep["captionStyle"] = "viral"
        ep["ctaWord"] = "PART 2"
        ep["trickShot"] = ""
        ep["hashtags"] = HASHTAGS[slug]
        if not ep.get("styleCheck"):
            ep["styleCheck"] = ("Style check: rule on screen from 0.05 s; 21 shots; camera moves with a cut every 1.5 s; "
                                "zero tight face close-ups; storytime voice + SFX, no music; CTA PART 2.")
        dark_hook, dark_body, dark_end = DARK[slug]
        sc = ep["scenes"]
        for i, s in enumerate(sc):
            if i == 0:
                s["seconds"] = 4.4
                s["cam2"]["at"] = 1.5
                cam3 = copy.deepcopy(s["cam2"])
                cam3.update(copy.deepcopy(HOOK_CAM3))
                cam3["lookFrom"] = list(s["cam2"]["lookFrom"])
                cam3["lookTo"] = list(s["cam2"]["lookTo"])
                s["cam3"] = cam3
                s.setdefault("hook", {"big": "IN THIS TOWN...", "small": ep["rule"].upper()})
                s["wideSet"] = True
                s["voiceStart"] = 0.05
                if s.get("voiceRate"):
                    del s["voiceRate"]
            elif i == 20:
                s["seconds"] = 3.6
                s["cam2"]["at"] = 1.5
                if s.get("cam3"):
                    s["cam3"]["at"] = 2.95
                else:
                    cam3 = copy.deepcopy(s["cam2"])
                    cam3["move"] = "push"
                    cam3["from"] = [0.5, 1.7, 5.7]
                    cam3["to"] = [0.1, 1.58, 5.0]
                    cam3["fov"] = 48
                    cam3["at"] = 2.95
                    s["cam3"] = cam3
                s["wideSet"] = True
                s.pop("voiceRate", None)
            else:
                s["seconds"] = 3.0
                s["cam2"]["at"] = 1.5
                s.pop("cam3", None)
                s.pop("voiceRate", None)
            fx = s.setdefault("fx", {})
            fx["dark"] = dark_hook if i == 0 else (dark_end if i == 20 else dark_body)
            if s.get("twist") and i == 18:
                fx["dark"] = dark_body
            # per-shot voice rate from the fit table
            r = rates.get(slug, {}).get(s["id"])
            if r and 0 < i < 20:
                s["voiceRate"] = r
        if slug == "story-train-voice":
            for s in sc:
                for c in s.get("cast", []):
                    if c.get("look") == "girl":
                        c["look"] = "rose"
        ep["scenes"] = sc
        p.write_text(json.dumps(ep, indent=2, ensure_ascii=False) + "\n")
        frames = sum(int(round(s["seconds"] * 30)) for s in sc)
        print(f"{slug}: {len(sc)} shots, {frames} frames = {frames / 30:.2f} s")


if __name__ == "__main__":
    main()
