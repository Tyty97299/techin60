#!/usr/bin/env python3
"""Recompute exact plant timeIn / timePaidOff from Whisper word timings in the
generated audio manifests, and write them into each episode JSON and the batch JSON."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "src" / "episodes"
SLUGS = ["story-diner-burn", "story-hall-scream", "story-library-chime", "story-post-bite", "story-square-wish"]


def tokens_of(text):
    return re.findall(r"[A-Za-z0-9']+", text)


def locate(ep, man, name, lo, hi):
    """Return (shot_idx, time_abs) of the first word of `name` in a shot in [lo, hi]."""
    rx = re.compile(r"\b" + re.escape(name) + r"\b", re.I)
    t0 = 0.0
    for i, sc in enumerate(ep["scenes"]):
        if lo <= i <= hi and rx.search(sc["voice"] or ""):
            m = man["scenes"][sc["id"]]
            toks = tokens_of(sc["voice"])
            words = m.get("words") or []
            for k, w in enumerate(words):
                window = " ".join(toks[k : k + len(tokens_of(name))]).lower()
                if window == name.lower():
                    return i, round(t0 + 0.05 + float(w["start"]), 2)
            return i, round(t0 + 0.3, 2)
        t0 += sc["seconds"]
    raise SystemExit(f"plant not found: {name} in {ep['slug']}")


out = {}
for slug in SLUGS:
    ep = json.loads((EP / f"{slug}.json").read_text())
    man = json.loads((EP / "generated" / f"{slug}.audio.json").read_text())
    for p in ep["plants"]:
        setup_i, tin = locate(ep, man, p["name"], 1, 2)
        pay_i, tpay = locate(ep, man, p["name"], 4, 19)
        p["timeIn"] = tin
        p["saidIn"] = f"shot {setup_i + 1}"
        p["timePaidOff"] = tpay
        p["paidOffIn"] = f"shot {pay_i + 1}"
    (EP / f"{slug}.json").write_text(json.dumps(ep, indent=2, ensure_ascii=False) + "\n")
    out[slug] = ep["plants"]
    print(slug, [(p["name"], p["saidIn"], p["timeIn"], p["paidOffIn"], p["timePaidOff"]) for p in ep["plants"]])

bpath = EP / "batch-2026-12-31.json"
if bpath.exists():
    b = json.loads(bpath.read_text())
    if isinstance(b, dict) and "stories" in b:
        for st in b["stories"]:
            if st.get("slug") in out:
                st["plants"] = out[st["slug"]]
    elif isinstance(b, dict):
        for k, v in b.items():
            if k in out and isinstance(v, dict):
                v["plants"] = out[k]
    bpath.write_text(json.dumps(b, indent=2, ensure_ascii=False) + "\n")
print("updated plants")
