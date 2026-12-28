#!/usr/bin/env python3
"""Story template for batch-2026-12-29 ("In this fucking town...", 65 s, Kokoro).

Two format changes from 2026-12-28, and nothing else:

  1. QUESTION HOOK IN THE FIRST SECOND
     Shot 1 speaks the story's central question (ends with "?"), from 0.05 s.
     The first frame shows that question big on screen (hook.style =
     "question", hook.big = the question in capitals, hook.small =
     "IN THIS FUCKING TOWN"). The rule moves to shot 2, so the viewer still
     hears the town rule and the person at risk by 6.0 s. The story then
     answers the question and keeps the 65 s length, the Kokoro voices, the 3D
     glow look and the twist ending (shots 16-17, 45.0 s).

  2. ONE-WORD COMMENT GATE
     Shot 22 (the last 1.9 s) speaks "Comment <WORD>." and shows COMMENT
     <WORD> big on screen (end.word = <WORD>, end.prompt = "COMMENT <WORD>").
     <WORD> is the twist character's name in capitals (for example MAEVE).
     The caption ends with "COMMENT <WORD>" (capitals) and has at most 5
     hashtags, inline.

To write a new 2026-12-29 story:
  * start from a 22-shot base episode (same rig: 20 body shots of 3.0 s,
    3.1 s silent sting, 1.9 s ask card, 1950 frames = 65.00 s);
  * copy the SAMPLE spec below and replace question, ruleLine, commentWord,
    captionLine, hashtags, names, stickers and voices;
  * run scripts/fit_1229.py, then scripts/check-1229.mjs <slug>, then
    scripts/whisper_check.py mix, then scripts/sanity.mjs <slug>.

For now this script builds ONE sample only (a re-cut of story-library-promise):
  src/episodes/sample-library-promise.json
It does not write a batch file, does not schedule or post anything.
"""
import copy
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "src" / "episodes"
SPEEDS = ROOT / "scripts" / "speeds_1229.json"

TEMPLATE = "in-this-town-2026-12-29"

SAMPLE = {
    "slug": "sample-library-promise",
    "base": "story-library-promise",
    "title": "The Promise",
    "release": "sample-2026-12-28",
    # ---- 1. question hook (shot 1) --------------------------------------
    "question": "Whose name was written inside the last book?",
    "questionScreen": "WHOSE NAME WAS WRITTEN INSIDE THE LAST BOOK?",
    "questionKey": "name",
    "hookTag": "IN THIS FUCKING TOWN",
    # ---- rule + person at risk (shot 2), number (shot 3) -----------------
    "ruleLine": "In this town, books cost one promise, unless you return them. I am Ella.",
    "ruleKey": "promise",
    "ruleSticker": "1 PROMISE",
    "stakeLine": "Mrs. Turner runs the library. My brother Oscar is seven.",
    "stakeKey": "Oscar",
    "stakeSticker": "OSCAR, 7",
    # ---- 2. one-word comment gate (shot 22) ------------------------------
    "commentWord": "MAEVE",
    "askVoice": "Her name was Maeve. Comment MAEVE.",
    "endRepeat": "ONE PROMISE",
    # ---- caption: "COMMENT <WORD>" + at most 5 inline hashtags ------------
    "captionLine": "Library books cost one promise unless you return them. Whose name was written inside the last book? PART 1. Made-up story. COMMENT MAEVE #inthistown #storytime #librarypromise #familytwist #twistending",
    "hashtags": ["#inthistown", "#storytime", "#librarypromise", "#familytwist", "#twistending"],
    "names": ["Ella", "Oscar", "Mrs. Turner", "Maeve"],
    "experiment": "2026-12-29 template sample: question hook as frame 1 and line 1 (Whose name was written inside the last book?), rule + person by 6 s, twist at 45 s (Maeve), one-word comment gate spoken and big on screen at the end (Comment MAEVE). Re-cut of story-library-promise; not scheduled or posted.",
    "styleCheck": "Style check 2026-12-29 template: question hook on frame 1 and first spoken line (0.05 s, no cut, 2.6 s), rule + person by 6 s, 22 shots, twist 45.0 s, one-word comment gate COMMENT MAEVE spoken in the last 1.9 s and big on screen, caption has COMMENT MAEVE and 5 inline hashtags, 65.00 s.",
    "shotSummary": "22 shots in the town library: Ella (hero) and her little brother Oscar (seven) find a rule where every book costs one promise, unless you return it; Mrs. Turner in her green shawl keeps the promise slips; Ella borrows two books and loses both promises; the last book holds her mother Maeve's name; Maeve walks back in; the story answers the opening question and ends with the one-word gate COMMENT MAEVE.",
}


def apply_template(base_ep: dict, spec: dict) -> dict:
    ep = copy.deepcopy(base_ep)
    word = spec["commentWord"]
    ep["slug"] = spec["slug"]
    ep["title"] = spec["title"]
    ep["release"] = spec["release"]
    ep["template"] = TEMPLATE
    ep["publishAt"] = None  # sample only: never scheduled or posted
    ep["sample"] = True
    ep["experiment"] = spec["experiment"]
    ep["styleCheck"] = spec["styleCheck"]
    ep["shotSummary"] = spec["shotSummary"]
    ep["names"] = spec["names"]
    ep["commentWord"] = word
    ep["ctaWord"] = word
    ep["captionQuestion"] = spec["question"]
    ep["captionLine"] = spec["captionLine"]
    ep["hashtags"] = spec["hashtags"]
    ep["rule"] = spec["ruleLine"]
    ep["keyNoun"] = spec["ruleKey"]
    ep["endRepeat"] = spec["endRepeat"]
    ep["hookType"] = "question"
    ep["altHooks"] = [spec["question"], spec["ruleLine"]]

    sc = ep["scenes"]

    # Shot 1: the question hook (no cut, wide frame, first word at 0.05 s)
    s1 = sc[0]
    s1["voice"] = spec["question"]
    s1["keyWord"] = spec["questionKey"]
    s1["hook"] = {"style": "question", "big": spec["questionScreen"], "small": spec["hookTag"]}
    s1["voiceStart"] = 0.05
    s1["voiceSpeed"] = 1.25
    s1["stickers"] = [
        {"kind": "tag", "text": "PART 1", "x": 200, "y": 560, "rot": -3, "size": 42, "color": "#FFE14D", "at": -0.2}
    ]

    # Shot 2: the town rule + the narrator (person at risk by 6.0 s)
    s2 = sc[1]
    s2["voice"] = spec["ruleLine"]
    s2["keyWord"] = spec["ruleKey"]
    s2["voiceSpeed"] = 1.5
    s2["stickers"] = [
        {"kind": "burst", "text": spec["ruleSticker"], "x": 560, "y": 330, "rot": -4, "size": 50, "bg": "#FFE14D"}
    ]

    # Shot 3: the named person + number
    s3 = sc[2]
    s3["voice"] = spec["stakeLine"]
    s3["keyWord"] = spec["stakeKey"]
    s3["voiceSpeed"] = 1.3
    s3["stickers"] = [
        {"kind": "burst", "text": spec["stakeSticker"], "x": 560, "y": 330, "rot": -4, "size": 50, "bg": "#FFE14D"}
    ]

    # Shots 21-22 trade 0.2 s: silent sting 3.1 -> 2.9 s, ask card 1.9 -> 2.1 s,
    # so the spoken one-word gate fits comfortably in the last 2.1 s (still 65.00 s).
    sc[20]["seconds"] = 2.9
    ask = sc[21]
    ask["seconds"] = 2.1
    ask["voice"] = spec["askVoice"]
    ask["keyWord"] = word
    ask["voiceSpeed"] = 1.17
    ask["end"] = {
        "label": "IN THIS FUCKING TOWN",
        "note": "PART 1 \u2022 MADE-UP STORY",
        "prompt": f"COMMENT {word}",
        "word": word,
        "repeat": spec["endRepeat"],
    }
    ask["shot"] = (
        "One-word comment gate: IN THIS FUCKING TOWN, loop pill (" + spec["endRepeat"] + "), "
        "PART 1, MADE-UP STORY and COMMENT " + word + " big on screen; spoken \"Comment " + word + ".\" in the last 2 s."
    )

    # speeds: only the re-cut lines get an entry; other lines keep their old setting
    speeds = json.loads(SPEEDS.read_text()) if SPEEDS.exists() else {}
    over = speeds.get(spec["slug"], {})
    for s in sc:
        if s["id"] in over:
            s["voiceSpeed"] = over[s["id"]]
    return ep


def build():
    spec = SAMPLE
    base = json.loads((EP / f"{spec['base']}.json").read_text())
    ep = apply_template(base, spec)
    (EP / f"{spec['slug']}.json").write_text(json.dumps(ep, indent=2, ensure_ascii=False) + "\n")
    frames = sum(int(round(s["seconds"] * 30)) for s in ep["scenes"])
    print(f"{spec['slug']}: {len(ep['scenes'])} shots, {frames} frames = {frames / 30:.2f} s")


if __name__ == "__main__":
    build()
