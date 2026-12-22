#!/usr/bin/env python3
"""Parallel storytime TTS for a list of In This Town slugs.

Usage: python3 scripts/tts_storytime_batch.py <slug> [<slug> ...]

Writes public/audio/<slug>/<sceneId>.mp3 and
src/episodes/generated/<slug>.audio.json in the same manifest format as
scripts/tts.py, using the storytime voice layer (scripts/storytime.py).
"""
import asyncio
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import storytime as st  # noqa: E402
import tts  # noqa: E402

EP = ROOT / "src" / "episodes"
SEM = asyncio.Semaphore(8)
FAIL = []


async def one(slug, voice, rate, scene, ep, out_dir, man):
    sid = scene["id"]
    line = scene["voice"].strip()
    mp3_path = out_dir / f"{sid}.mp3"
    try:
        async with SEM:
            words, plan = await st.synth_line(line, voice, scene.get("voiceRate", rate), scene, ep, mp3_path, align_words=tts.align_words)
        duration = tts.mp3_duration(mp3_path)
        lead = float(scene.get("voiceStart", ep.get("voiceStart", 0.05)))
        man["scenes"][sid] = {
            "audio": f"audio/{slug}/{sid}.mp3",
            "voice": line,
            "duration": duration,
            "voiceStart": lead,
            "words": words,
            "perf": plan,
        }
    except Exception as exc:  # noqa: BLE001
        FAIL.append((slug, sid, str(exc)))
        print(f"FAIL {slug}/{sid}: {exc}", flush=True)


async def run_all(slugs):
    tasks = []
    mans = {}
    for slug in slugs:
        ep = json.loads((EP / f"{slug}.json").read_text())
        # In This Town stories always use the storytime setting now.
        ep["voice"] = st.STORYTIME_VOICE
        ep["rate"] = ep.get("rate") if ep.get("voiceStyle") == "storytime" else st.STORYTIME_RATE
        ep["voiceStyle"] = "storytime"
        (EP / f"{slug}.json").write_text(json.dumps(ep, indent=2, ensure_ascii=False) + "\n")
        voice, rate = ep["voice"], ep["rate"]
        out_dir = ROOT / "public" / "audio" / slug
        out_dir.mkdir(parents=True, exist_ok=True)
        man = {"slug": slug, "voice": voice, "rate": rate, "voiceStyle": "storytime", "scenes": {}}
        mans[slug] = (ep, man)
        for sc in ep["scenes"]:
            tasks.append(one(slug, voice, rate, sc, ep, out_dir, man))
    await asyncio.gather(*tasks)
    bad = 0
    for slug, (ep, man) in mans.items():
        tts.GENERATED_DIR.mkdir(parents=True, exist_ok=True)
        (tts.GENERATED_DIR / f"{slug}.audio.json").write_text(json.dumps(man, indent=2) + "\n", encoding="utf-8")
        over = []
        total = 0.0
        for sc in ep["scenes"]:
            m = man["scenes"].get(sc["id"])
            if not m:
                continue
            total += m["duration"]
            lead = float(sc.get("voiceStart", ep.get("voiceStart", 0.05)))
            tail = float(sc.get("voiceTail", ep.get("voiceTail", 0.08)))
            need = lead + m["duration"] + tail
            if need > float(sc["seconds"]) + 0.005:
                over.append((sc["id"], round(need, 2), sc["seconds"], round(need - float(sc["seconds"]), 2), sc["voice"]))
        words = sum(len(s["words"]) for s in man["scenes"].values())
        print(f"{slug}: lines={len(man['scenes'])}/{len(ep['scenes'])} speech={total:.1f}s words={words} overflow={len(over)}")
        for o in over:
            print("   OVER", o)
        bad += len(over)
    return bad


if __name__ == "__main__":
    bad = asyncio.run(run_all(sys.argv[1:]))
    if FAIL:
        print("FAILED lines:", len(FAIL))
    sys.exit(1 if (bad or FAIL) else 0)
