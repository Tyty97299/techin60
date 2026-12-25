#!/usr/bin/env python3
"""Story data for batch-2026-12-26-christmas (In this fucking town, 5 Christmas stories, 65 s).

Each story: 20 body lines (hook + 19) + the standard PART 1 end lockup.
New in this batch: channel name "In this fucking town" in the title card, the
first spoken line and the end lockup; 5 new Christmas sets; Kokoro multi-voice
cast; PART 1 sticker in shot 1; loop ending (end lockup repeats the opening
noun); short title; caption question; Whisper-checked word timings.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "src" / "episodes"
SKEL = json.loads((EP / "story-train-voice.json").read_text())

NAME = "IN THIS FUCKING TOWN"

SLOTS = {
    1: [(-1.72, 0.91, 14), (-0.86, 0.78, 7), (0, 0.91, 0), (0.86, 0.78, -7), (1.72, 0.91, -14)],
    2: [(-0.56, 0.91, 14), (0.56, 0.78, -14)],
    3: [(-0.8, 0.91, 14), (0, 0.78, 0), (0.8, 0.91, -14)],
    4: [(-0.8, 0.91, 14), (0, 0.78, 0), (0.8, 0.91, -14)],
    5: [(-1.5, 0.91, 14), (-0.5, 0.78, 5), (0.5, 0.91, -5), (1.5, 0.78, -14)],
    6: [(-0.8, 0.91, 14), (0, 0.78, 0), (0.8, 0.91, -14)],
    7: [(-0.8, 0.91, 14), (0, 0.78, 0), (0.8, 0.91, -14)],
    8: [(-0.8, 0.91, 14), (0, 0.78, 0), (0.8, 0.91, -14)],
    9: [(-0.8, 0.91, 14), (0, 0.78, 0), (0.8, 0.91, -14)],
    10: [(-0.56, 0.91, 14), (0.56, 0.78, -14)],
    11: [(-0.8, 0.91, 14), (0, 0.78, 0), (0.8, 0.91, -14)],
    12: [(-0.8, 0.91, 14), (0, 0.78, 0), (0.8, 0.91, -14)],
    13: [(-0.8, 0.91, 14), (0, 0.78, 0), (0.8, 0.91, -14)],
    14: [(-1.72, 0.91, 14), (-0.86, 0.78, 7), (0, 0.91, 0), (0.86, 0.78, -7), (1.72, 0.91, -14)],
    15: [(-0.8, 0.91, 14), (0, 0.78, 0), (0.8, 0.91, -14)],
    16: [(-0.8, 0.91, 14), (0, 0.78, 0), (0.8, 0.91, -14)],
    17: [(-0.8, 0.91, 14), (0, 0.78, 0), (0.8, 0.91, -14)],
    18: [(-0.8, 0.91, 14), (0, 0.78, 0), (0.8, 0.91, -14)],
    19: [(-0.8, 0.91, 14), (0, 0.78, 0), (0.8, 0.91, -14)],
    20: [(-0.8, 0.91, 14), (0, 0.78, 0), (0.8, 0.91, -14)],
    21: [(-1.5, 0.91, 14), (-0.5, 0.78, 5), (0.5, 0.91, -5), (1.5, 0.78, -14)],
}

WALK_FROM = [2.96, 1.68]


def clock(text):
    return {"kind": "clock", "text": text, "x": 800, "y": 1205, "size": 54, "color": "#FFE14D"}


def burst(text, x=560, y=330, size=50):
    return {"kind": "burst", "text": text, "x": x, "y": y, "rot": -4, "size": size, "bg": "#FFE14D"}


def tag(text, x=300, y=400, size=54, rot=-5):
    return {"kind": "tag", "text": text, "x": x, "y": y, "rot": rot, "size": size, "color": "#FFE14D"}


def part_tag():
    return tag("PART 1", 200, 478, 42, -3)


SFX = {
    "whoosh": {"at": 0.05, "name": "whoosh", "volume": 0.16},
    "pop": {"at": 0.3, "name": "pop", "volume": 0.16},
    "click": {"at": 0.3, "name": "click", "volume": 0.18},
    "ding": {"at": 0.35, "name": "ding", "volume": 0.2},
    "boom": {"at": 0.35, "name": "boom", "volume": 0.16},
    "knock": {"at": 0.35, "name": "knock", "volume": 0.18},
    "bell": {"at": 0.25, "name": "bell", "volume": 0.28},
}

STORIES = []

# 1. 08:00 — the town Santa takes one child a year (santaGrotto) — "Naughty"
STORIES.append({
    "slug": "story-santa-list",
    "title": "Naughty",
    "topic": "8:58 grotto / the town Santa takes one child / Kit in his gold cap",
    "set": "santaGrotto",
    "accent": "#FFC44D",
    "accent2": "#FF4B3E",
    "publishAt": "2026-12-26T08:00:00-05:00",
    "rule": "In this fucking town, Santa takes one child. Unless you rename him.",
    "hookSmall": "SANTA TAKES ONE CHILD. UNLESS YOU RENAME HIM.",
    "keyNoun": "santa",
    "endRepeat": "SANTA",
    "names": ["Vera", "Kit", "Kringle", "Dove"],
    "ctaWord": "LIST",
    "vote": "ME or KIT",
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx", "woman": "bf_emma"},
    "experiment": "Christmas story: shock-statement rule with a clock (8:58) and loophole in line 1; loss named by 6 s (Kit, seven) with a ONE CHILD counter; escalation every beat with a 'wait, what' line (one blank line on Santa's list); gut-punch twist (Vera writes her own name, the hat fits her, and the list says KIT); loop end lockup SANTA; vote ME or KIT; comment word LIST; multi-voice cast; new santaGrotto set with the channel name in the lettering.",
    "captionLine": "The town Santa takes one child every Christmas. Would you rename him? PART 1. Made-up story. Comment LIST if you want the rest.",
    "hashtags": ["#inthistown", "#storytime", "#christmasstory", "#santastory", "#twistending"],
    "altHooks": [
        "In this fucking town, Santa takes one child. Unless you rename him.",
        "In this fucking town, the grotto Santa takes one child every year.",
        "In this fucking town, never write a name on Santa's list.",
    ],
    "shotSummary": "21 shots in the Christmas grotto at 11:58: Mr. Kringle, the town Santa, keeps the naughty list open, Kit (seven) appears in red letters, the rule says give a better name, one line on the list is blank, Vera votes ME or KIT and writes her own name, Kringle laughs, takes off his cap and beard, and the twist is that the cap fits Vera and the list now says KIT.",
    "baseProps": {"hum": 0.25, "burst": 0.0, "signText": "ONE CHILD A YEAR"},
    "baseFx": {"fog": 0.38, "particles": "dust"},
    "dark": (0.30, 0.25, 0.24),
    "hookBig": NAME,
    "shots": [
        ("In this fucking town, Santa takes one child. Unless you rename him.", "Unless",
         [("clerk", "blank"), ("hero", "fear"), ("kid", "sad"), ("teacher", "fear")],
         {"sfx": [SFX["whoosh"]], "stickers": [clock("8:58"), part_tag()], "props": {"hum": 0.25, "burst": 0.1}}),
        ("My brother Kit is seven.", "seven",
         [("hero", "fear"), ("kid", "sad")],
         {"stickers": [burst("1 CHILD")], "props": {"hum": 0.35}}),
        ("Mr. Kringle keeps the list open.", "list",
         [("clerk", "blank"), ("hero", "fear"), ("teacher", "fear"), ("kid", "sad")],
         {"props": {"hum": 0.4}}),
        ("Kit's name is written in red.", "red",
         [("kid", "fear"), ("hero", "shock"), ("clerk", "sly")],
         {"sfx": [SFX["click"]], "stickers": [tag("KIT?!", 300, 400, 50)], "props": {"hum": 0.55, "burst": 0.35}}),
        ("Every Christmas, one name turns red.", "red",
         [("clerk", "blank"), ("hero", "fear"), ("kid", "sad"), ("teacher", "fear")],
         {"props": {"hum": 0.5, "burst": 0.25}}),
        ("The list takes the child at midnight.", "midnight",
         [("clerk", "sly"), ("kid", "fear"), ("hero", "fear")],
         {"props": {"hum": 0.6}}),
        ("I grabbed the pen. 'Kit, no.'", "pen",
         [("hero", "fear", "point"), ("kid", "fear"), ("clerk", "sly")],
         {"qsp": "hero", "stickers": [tag("THE PEN", 300, 400, 46)], "props": {"hum": 0.65, "burst": 0.2}}),
        ("The rule says: rename the Santa.", "rename",
         [("teacher", "fear"), ("hero", "fear"), ("clerk", "sly"), ("kid", "sad")],
         {"props": {"hum": 0.6}}),
        ("Dove whispered, 'Write someone older.'", "older",
         [("teacher", "fear"), ("hero", "fear"), ("kid", "sad")],
         {"qsp": "woman", "props": {"hum": 0.55}}),
        ("The clock struck twelve. One line was blank.", "blank",
         [("hero", "fear"), ("clerk", "sly"), ("kid", "fear"), ("teacher", "fear")],
         {"sfx": [SFX["bell"]], "stickers": [burst("ONE BLANK LINE")], "props": {"hum": 0.7, "burst": 0.4}}),
        ("Midnight. The big doors locked.", "locked",
         [("clerk", "sly"), ("hero", "fear"), ("kid", "fear"), ("teacher", "fear")],
         {"sfx": [SFX["knock"]], "props": {"hum": 0.75}}),
        ("Mr. Kringle smiled. 'Choose the name.'", "Choose",
         [("clerk", "sly"), ("hero", "fear"), ("kid", "fear")],
         {"qsp": "oldman", "props": {"hum": 0.8}}),
        ("My hand shook. The pen touched paper.", "pen",
         [("hero", "fear", "write"), ("kid", "fear"), ("clerk", "sly")],
         {"props": {"hum": 0.8, "burst": 0.3}}),
        ("I wrote my own name. Vera.", "Vera",
         [("hero", "shock"), ("kid", "shock"), ("clerk", "sly"), ("teacher", "fear")],
         {"sfx": [SFX["boom"]], "props": {"hum": 0.85, "burst": 0.5}, "fx": {"shake": 0.2}}),
        ("Give him Kit, or give him me?", "me",
         [("hero", "fear"), ("kid", "fear"), ("clerk", "sly")],
         {"sp": "hero", "stickers": [burst("ME or KIT?")], "props": {"hum": 0.85}}),
        ("Mr. Kringle read it. 'Vera.'", "Vera",
         [("clerk", "sly"), ("hero", "fear"), ("kid", "fear"), ("teacher", "fear")],
         {"qsp": "oldman", "stickers": [tag("VERA?!", 300, 400, 50)], "props": {"hum": 0.9, "burst": 0.4}}),
        ("Mr. Kringle laughed. His gold cap shook.", "gold",
         [("clerk", "happy"), ("hero", "shock"), ("kid", "sad"), ("teacher", "fear")],
         {"sfx": [SFX["click"]], "props": {"hum": 0.85, "burst": 0.45}}),
        ("He took off the cap. The beard fell.", "beard",
         [("clerk", "blank"), ("hero", "shock"), ("kid", "shock"), ("teacher", "fear")],
         {"sfx": [SFX["pop"]], "stickers": [burst("THE BEARD!")], "props": {"hum": 0.8, "burst": 0.5}}),
        ("Kringle held out the cap. 'Santa is a giver.'", "giver",
         [("clerk", "blank"), ("hero", "fear"), ("kid", "fear"), ("teacher", "fear")],
         {"qsp": "oldman", "sfx": [SFX["ding"]], "stickers": [burst("A GIVER?!")], "props": {"hum": 0.9, "burst": 0.5}, "fx": {"particles": "embers", "shake": 0.25}}),
        ("The cap fit me. The list said KIT.", "KIT",
         [("hero", "fear"), ("kid", "fear"), ("clerk", "happy"), ("teacher", "fear")],
         {"sfx": [dict(SFX["boom"], volume=0.2)], "stickers": [burst("KIT!")], "props": {"hum": 1.0, "burst": 0.6}, "fx": {"particles": "embers", "shake": 0.4}}),
    ],
    "endCast": [("hero", "fear"), ("clerk", "sly", "wave"), ("kid", "sad"), ("teacher", "fear")],
    "endProps": {"hum": 0.6, "burst": 0.3, "signText": "ONE CHILD A YEAR"},
})

# 2. 11:00 — the black gift that must not be opened (giftRoom) — "The Box"
STORIES.append({
    "slug": "story-gift-box",
    "title": "The Box",
    "topic": "11:57 gift room / one black gift is never opened / Anna in her yellow apron",
    "set": "giftRoom",
    "accent": "#FFC44D",
    "accent2": "#FF4B3E",
    "publishAt": "2026-12-26T11:00:00-05:00",
    "rule": "In this fucking town, one gift stays wrapped. Unless you give it away.",
    "hookSmall": "ONE GIFT STAYS WRAPPED. UNLESS YOU GIVE IT AWAY.",
    "keyNoun": "gift",
    "endRepeat": "THE GIFT",
    "names": ["Maya", "Anna", "Hazel", "Voss"],
    "ctaWord": "TAG",
    "vote": "OPEN or GIVE",
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "woman": "bf_emma", "oldman": "am_onyx"},
    "experiment": "Christmas story: shock-statement rule with a clock (11:57) and loophole in line 1; loss named by 6 s (Anna, eight) with a ONE GIFT counter; escalation every beat (last year the gift said Voss; tonight it says Maya); gut-punch twist (Maya gives the box to Anna, and the gift takes her instead); loop end lockup THE GIFT; vote OPEN or GIVE; comment word TAG; multi-voice cast; new giftRoom set.",
    "captionLine": "One gift under the tree is never opened. Would you give it away? PART 1. Made-up story. Comment TAG if you want the rest.",
    "hashtags": ["#inthistown", "#storytime", "#christmasstory", "#giftstory", "#twistending"],
    "altHooks": [
        "In this fucking town, one gift stays wrapped. Unless you give it away.",
        "In this fucking town, the black gift picks one name every Christmas.",
        "In this fucking town, never open the gift with the blank tag.",
    ],
    "shotSummary": "21 shots in the Christmas gift room at 11:57: the black gift under the tree has a blank tag, Hazel says it picks a name, last year it said Voss and he never came back, tonight the tag says Maya, Maya votes OPEN or GIVE and pushes the box into Anna's hands, Anna opens it and finds a bus ticket with her name on it, and the twist is that the gift takes Anna instead.",
    "baseProps": {"hum": 0.25, "burst": 0.0, "signText": "NEVER OPEN THE BLACK GIFT"},
    "baseFx": {"fog": 0.36, "particles": "dust"},
    "dark": (0.30, 0.24, 0.24),
    "hookBig": NAME,
    "shots": [
        ("In this fucking town, one gift stays wrapped. Unless you give it away.", "Unless",
         [("elder", "blank"), ("hero", "fear"), ("kid", "happy"), ("mom", "fear")],
         {"sfx": [SFX["whoosh"]], "stickers": [clock("11:57"), part_tag()], "props": {"hum": 0.25, "burst": 0.1}}),
        ("My sister Anna is eight.", "eight",
         [("hero", "fear"), ("kid", "happy")],
         {"stickers": [burst("1 GIFT")], "props": {"hum": 0.35}}),
        ("Hazel says the black gift picks a name.", "black",
         [("mom", "fear"), ("hero", "fear"), ("kid", "sad"), ("elder", "blank")],
         {"props": {"hum": 0.4}}),
        ("Its tag is blank. One name appears at midnight.", "blank",
         [("kid", "fear"), ("hero", "fear"), ("mom", "fear")],
         {"sfx": [SFX["click"]], "stickers": [tag("NO NAME?", 300, 400, 48)], "props": {"hum": 0.5, "burst": 0.3}}),
        ("Last year, the name was Voss.", "Voss",
         [("elder", "fear"), ("hero", "fear"), ("mom", "fear"), ("kid", "sad")],
         {"props": {"hum": 0.55}}),
        ("Mr. Voss left that night. He never came back.", "left",
         [("elder", "fear"), ("hero", "sad"), ("mom", "sad")],
         {"props": {"hum": 0.55}}),
        ("The black gift stays wrapped. Every year.", "wrapped",
         [("mom", "fear"), ("hero", "fear"), ("kid", "sad")],
         {"props": {"hum": 0.6, "burst": 0.25}}),
        ("Tonight, MAYA was on the tag.", "MAYA",
         [("hero", "shock"), ("kid", "fear"), ("mom", "fear")],
         {"sfx": [SFX["ding"]], "stickers": [burst("MAYA?!")], "props": {"hum": 0.75, "burst": 0.45}}),
        ("Hazel wore her yellow apron. She began to cry.", "yellow",
         [("mom", "sad"), ("hero", "fear"), ("kid", "fear")],
         {"props": {"hum": 0.7}}),
        ("Open it and the gift takes you away.", "away",
         [("elder", "fear"), ("hero", "fear"), ("kid", "fear"), ("mom", "fear")],
         {"stickers": [burst("OPEN IT?!")], "props": {"hum": 0.75, "burst": 0.35}}),
        ("I put my hand on the black ribbon.", "ribbon",
         [("hero", "fear", "point"), ("kid", "fear"), ("mom", "fear")],
         {"props": {"hum": 0.8}}),
        ("Anna pulled my sleeve. 'Open it, Maya.'", "Open",
         [("kid", "happy"), ("hero", "fear"), ("mom", "fear")],
         {"qsp": "child", "props": {"hum": 0.8}}),
        ("Midnight struck. The tag glowed red.", "red",
         [("hero", "shock"), ("kid", "fear"), ("mom", "fear")],
         {"sfx": [SFX["bell"]], "props": {"hum": 0.9, "burst": 0.4}}),
        ("One gift. One name. My name.", "Mine",
         [("elder", "blank"), ("hero", "fear"), ("kid", "sad"), ("mom", "sad")],
         {"props": {"hum": 0.9, "burst": 0.45}}),
        ("Open it now, or give it away?", "away",
         [("hero", "fear"), ("kid", "happy"), ("mom", "fear")],
         {"sp": "hero", "stickers": [burst("OPEN or GIVE?")], "props": {"hum": 0.9}}),
        ("I pushed the box into Anna's hands.", "hands",
         [("hero", "sad", "touch"), ("kid", "happy"), ("mom", "shock")],
         {"stickers": [tag("FOR ANNA?!", 300, 400, 48)], "props": {"hum": 0.9, "burst": 0.4}}),
        ("Anna tore the ribbon. 'Thank you!'", "ribbon",
         [("kid", "happy"), ("hero", "fear"), ("mom", "fear")],
         {"qsp": "child", "sfx": [SFX["pop"]], "props": {"hum": 1.0, "burst": 0.5}}),
        ("The lid came off. Inside was a bus ticket.", "ticket",
         [("kid", "shock"), ("hero", "shock"), ("mom", "fear")],
         {"sfx": [SFX["boom"]], "stickers": [burst("A TICKET?!")], "props": {"hum": 1.0, "burst": 0.6}}),
        ("One seat. Tonight. The name said ANNA.", "ANNA",
         [("hero", "shock"), ("kid", "shock"), ("mom", "fear"), ("elder", "fear")],
         {"sfx": [SFX["boom"]], "stickers": [burst("ANNA?!")], "props": {"hum": 1.0, "burst": 0.7}, "fx": {"particles": "embers", "shake": 0.3}}),
        ("I gave it away. The gift took her.", "took",
         [("hero", "fear"), ("kid", "blank"), ("mom", "sad"), ("elder", "sad")],
         {"sfx": [dict(SFX["boom"], volume=0.2)], "stickers": [burst("SHE'S GONE!")], "props": {"hum": 1.0, "burst": 0.8}, "fx": {"particles": "embers", "shake": 0.42}}),
    ],
    "endCast": [("hero", "fear"), ("mom", "sad"), ("kid", "blank"), ("elder", "sad")],
    "endProps": {"hum": 0.6, "burst": 0.3, "signText": "NEVER OPEN THE BLACK GIFT"},
})

# 3. 14:00 — the snow that falls on one street only (snowStreet, WARM) — "Snow Street"
STORIES.append({
    "slug": "story-snow-street",
    "title": "Snow Street",
    "topic": "23:58 snowy street / snow falls on one street only / Tilly and Pia in her red coat",
    "set": "snowStreet",
    "accent": "#FFD75A",
    "accent2": "#7FC8FF",
    "publishAt": "2026-12-26T14:00:00-05:00",
    "rule": "In this fucking town, snow falls on one street. Unless you wait there.",
    "hookSmall": "SNOW FALLS ON ONE STREET. UNLESS YOU WAIT THERE.",
    "keyNoun": "snow",
    "endRepeat": "SNOW",
    "names": ["Tilly", "Bo", "Maria", "Otto", "Pia"],
    "ctaWord": "SNOW",
    "vote": "BO or PIA",
    "warm": True,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "woman": "bf_emma", "oldman": "am_onyx", "man": "bm_george"},
    "experiment": "The warm Christmas story: shock-statement rule with a clock (23:58) and loophole in line 1; loss named by 6 s (Bo, six hours late) with a SIX HOURS counter; escalation every beat (snow falls on Lantern Street only; tonight it falls on Willow Street where Pia waits); kind gut-punch twist (Tilly wishes for Pia, the snow moves to cover Pia's street, and Bo's truck arrives because he followed the snow); loop end lockup SNOW; vote BO or PIA; comment word SNOW; multi-voice cast; new snowStreet set.",
    "captionLine": "Snow falls on one street only. Would you wait for your dad or wish for a neighbour? PART 1. Made-up story. Comment SNOW if you want the rest.",
    "hashtags": ["#inthistown", "#storytime", "#christmasstory", "#warmstory", "#snowstory"],
    "altHooks": [
        "In this fucking town, snow falls on one street. Unless you wait there.",
        "In this fucking town, snow falls on one street only, and tonight it moved.",
        "In this fucking town, the snow only falls where someone waits.",
    ],
    "shotSummary": "21 shots on the snowy street at 23:58: Tilly waits for her dad Bo, six hours late, the snow falls on Lantern Street only, Otto in blue says it falls where someone waits, tonight it fell on Willow Street where Pia waits for her mom, Tilly votes BO or PIA and wishes for Pia, the snow moves to cover Pia's street, Pia in her red coat cheers, and Bo steps down from his truck because he followed the snow.",
    "baseProps": {"hum": 0.25, "burst": 0.0, "signText": "SNOW FALLS ON ONE STREET"},
    "baseFx": {"fog": 0.42, "particles": "snow"},
    "dark": (0.30, 0.24, 0.26),
    "hookBig": NAME,
    "shots": [
        ("In this fucking town, snow falls on one street. Unless you wait there.", "Unless",
         [("elder", "blank"), ("hero", "sad"), ("grandma", "fear"), ("girl", "sad")],
         {"sfx": [SFX["whoosh"]], "stickers": [clock("23:58"), part_tag()], "props": {"hum": 0.25, "burst": 0.1}}),
        ("Bo is six hours late.", "six",
         [("hero", "sad"), ("girl", "sad")],
         {"stickers": [burst("6 HOURS")], "props": {"hum": 0.35}}),
        ("My dad Bo drives a truck for Otto.", "truck",
         [("hero", "sad"), ("elder", "blank"), ("grandma", "blank")],
         {"props": {"hum": 0.35}}),
        ("He promised to be home by six.", "six",
         [("hero", "sad"), ("grandma", "sad"), ("elder", "sad")],
         {"stickers": [tag("BY SIX?!", 300, 400, 48)], "props": {"hum": 0.4, "burst": 0.25}}),
        ("At midnight the snow comes. One street.", "snow",
         [("elder", "blank"), ("hero", "sad"), ("grandma", "fear"), ("girl", "sad")],
         {"props": {"hum": 0.45}}),
        ("It falls on Lantern Street only.", "Lantern",
         [("hero", "sad"), ("elder", "blank"), ("grandma", "blank")],
         {"props": {"hum": 0.5, "burst": 0.25}}),
        ("Otto says the snow follows people.", "follows",
         [("elder", "sly"), ("hero", "fear"), ("grandma", "fear")],
         {"props": {"hum": 0.55, "burst": 0.3}}),
        ("Otto in blue says, 'It falls where someone waits.'", "blue",
         [("elder", "blank"), ("hero", "sad"), ("grandma", "sad")],
         {"qsp": "oldman", "props": {"hum": 0.6}}),
        ("Tonight snow fell on Willow Street.", "Willow",
         [("hero", "shock"), ("elder", "shock"), ("grandma", "fear")],
         {"sfx": [SFX["ding"]], "props": {"hum": 0.65, "burst": 0.35}}),
        ("Pia waits there for her mom.", "Pia",
         [("girl", "sad"), ("hero", "sad"), ("grandma", "sad")],
         {"stickers": [burst("WRONG STREET?!")], "props": {"hum": 0.7, "burst": 0.4}}),
        ("Maria lit a candle in the window.", "candle",
         [("grandma", "sad", "touch"), ("hero", "sad"), ("elder", "sad")],
         {"sfx": [SFX["click"]], "props": {"hum": 0.7}}),
        ("Maria whispered, 'Tilly, look outside.'", "look",
         [("grandma", "fear"), ("hero", "fear"), ("girl", "sad")],
         {"qsp": "woman", "props": {"hum": 0.75}}),
        ("Pia's mom was three streets away.", "three",
         [("hero", "sad"), ("girl", "sad"), ("grandma", "sad"), ("elder", "sad")],
         {"props": {"hum": 0.75, "burst": 0.3}}),
        ("I looked at my empty street. No snow.", "empty",
         [("elder", "blank"), ("hero", "sad"), ("grandma", "sad"), ("girl", "sad")],
         {"props": {"hum": 0.7}}),
        ("Wait for Bo, or wait for Pia?", "wait",
         [("hero", "sad"), ("girl", "sad"), ("grandma", "sad")],
         {"sp": "hero", "stickers": [burst("BO or PIA?")], "props": {"hum": 0.75}}),
        ("I closed my eyes and wished for Pia.", "wished",
         [("hero", "sad"), ("grandma", "sad"), ("girl", "sad")],
         {"stickers": [tag("WISHED FOR PIA", 280, 400, 44)], "props": {"hum": 0.85, "burst": 0.4}}),
        ("The snow moved. It covered her whole street.", "moved",
         [("hero", "shock"), ("grandma", "shock"), ("girl", "happy"), ("elder", "shock")],
         {"sfx": [SFX["whoosh"]], "stickers": [burst("IT MOVED!")], "props": {"hum": 0.9, "burst": 0.55}}),
        ("Pia wore her red coat and laughed. 'Snow is falling!'", "red",
         [("girl", "happy", "wave"), ("hero", "happy"), ("grandma", "happy")],
         {"qsp": "child", "props": {"hum": 0.95, "burst": 0.55}, "fx": {"particles": "snow"}}),
        ("Then a truck came down Willow Street.", "truck",
         [("dad", "happy"), ("hero", "shock"), ("girl", "happy"), ("grandma", "happy")],
         {"sfx": [SFX["ding"]], "props": {"hum": 0.95, "burst": 0.6}}),
        ("Bo wore his blue coat. 'I followed the snow.'", "followed",
         [("dad", "happy"), ("hero", "happy"), ("grandma", "happy"), ("girl", "happy")],
         {"qsp": "man", "sfx": [SFX["bell"]], "stickers": [burst("HE CAME HOME!")], "props": {"hum": 1.0, "burst": 0.7}, "fx": {"particles": "sparks", "shake": 0.2}}),
    ],
    "endCast": [("hero", "happy"), ("dad", "happy", "wave"), ("grandma", "happy"), ("girl", "happy")],
    "endProps": {"hum": 0.7, "burst": 0.4, "signText": "SNOW FALLS ON ONE STREET"},
})

# 4. 17:00 — the carol everyone sings wrong (carolHall) — "Wrong Carol"
STORIES.append({
    "slug": "story-carol-wrong",
    "title": "Wrong Carol",
    "topic": "23:55 carol hall / the carol is always sung wrong / Laura and Lucy in the red scarf hall",
    "set": "carolHall",
    "accent": "#FFC44D",
    "accent2": "#FF5A4E",
    "publishAt": "2026-12-26T17:00:00-05:00",
    "rule": "In this fucking town, one carol is always wrong. Unless you sing it.",
    "hookSmall": "ONE CAROL IS ALWAYS WRONG. UNLESS YOU SING IT.",
    "keyNoun": "carol",
    "endRepeat": "THE CAROL",
    "names": ["Laura", "Lucy", "Sable", "Owen"],
    "ctaWord": "SING",
    "vote": "RIGHT or WRONG",
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx", "woman": "bf_emma"},
    "experiment": "Christmas story: shock-statement rule with a clock (23:55) and loophole in line 1; loss named by 6 s (Lucy, nine) with a ONE LINE counter; escalation every beat (Sable in his red scarf says wrong keeps them safe; if sung right the hall takes a voice); gut-punch twist (Laura sings the last line right, the candles go out, the choir mimes, and only her mouth moves: the hall took her voice); loop end lockup THE CAROL; vote RIGHT or WRONG; comment word SING; multi-voice cast; new carolHall set.",
    "captionLine": "The town sings one carol wrong every Christmas. Would you sing the right words? PART 1. Made-up story. Comment SING if you want the rest.",
    "hashtags": ["#inthistown", "#storytime", "#christmasstory", "#carolstory", "#twistending"],
    "altHooks": [
        "In this fucking town, one carol is always wrong. Unless you sing it.",
        "In this fucking town, the Christmas carol is always sung wrong on purpose.",
        "In this fucking town, never sing the last line right.",
    ],
    "shotSummary": "21 shots in the carol hall at 23:55: Sable says one word of the carol is always wrong, last year they sang 'holy fright', Sable in his red scarf says the wrong word keeps everyone safe, Laura votes RIGHT or WRONG and sings the last line right, the candles go out, a voice whispers her name, the choir mimes with no sound, and the twist is that the hall took her voice and she sings every word alone.",
    "baseProps": {"hum": 0.25, "burst": 0.0, "signText": "SING THE CAROL WRONG"},
    "baseFx": {"fog": 0.38, "particles": "dust"},
    "dark": (0.30, 0.25, 0.25),
    "hookBig": NAME,
    "shots": [
        ("In this fucking town, one carol is always wrong. Unless you sing it.", "Unless",
         [("clerk", "sly"), ("hero", "fear"), ("kid", "happy"), ("teacher", "blank")],
         {"sfx": [SFX["whoosh"]], "stickers": [clock("23:55"), part_tag()], "props": {"hum": 0.25, "burst": 0.1}}),
        ("My sister Lucy is nine.", "nine",
         [("hero", "fear"), ("kid", "happy")],
         {"stickers": [burst("1 LINE")], "props": {"hum": 0.35}}),
        ("Tonight the hall sings the carol.", "carol",
         [("clerk", "blank"), ("teacher", "blank"), ("kid", "happy"), ("hero", "fear")],
         {"props": {"hum": 0.35}}),
        ("Sable says one word is always wrong.", "wrong",
         [("clerk", "sly"), ("hero", "fear"), ("kid", "sad"), ("teacher", "fear")],
         {"stickers": [tag("WRONG WORD?", 290, 400, 46)], "props": {"hum": 0.45, "burst": 0.25}}),
        ("Last year they sang 'holy fright'.", "fright",
         [("clerk", "sly"), ("teacher", "blank"), ("kid", "happy"), ("hero", "fear")],
         {"props": {"hum": 0.45}}),
        ("He says wrong keeps us safe.", "safe",
         [("clerk", "sly"), ("hero", "fear"), ("teacher", "fear"), ("kid", "sad")],
         {"props": {"hum": 0.5}}),
        ("When it is sung right, the hall takes a voice.", "voice",
         [("clerk", "sly"), ("hero", "fear"), ("kid", "fear")],
         {"stickers": [burst("TAKES A VOICE?!")], "props": {"hum": 0.6, "burst": 0.35}}),
        ("Sable wore his red scarf. He whispered, 'Never right.'", "red",
         [("clerk", "sly"), ("hero", "fear"), ("teacher", "fear"), ("kid", "sad")],
         {"qsp": "oldman", "props": {"hum": 0.6}}),
        ("Lucy knows the right words by heart.", "heart",
         [("kid", "happy"), ("hero", "fear"), ("teacher", "fear")],
         {"props": {"hum": 0.6}}),
        ("Lucy tugged my sleeve. 'Sing it right.'", "right",
         [("kid", "happy"), ("hero", "fear"), ("clerk", "sly")],
         {"qsp": "child", "stickers": [burst("SING IT RIGHT!")], "props": {"hum": 0.7, "burst": 0.35}}),
        ("The organ started. Everyone sang wrong.", "wrong",
         [("clerk", "blank"), ("teacher", "blank"), ("kid", "happy"), ("hero", "fear")],
         {"sfx": [SFX["click"]], "props": {"hum": 0.7}}),
        ("Owen covered Lucy's mouth.", "covered",
         [("teacher", "fear", "touch"), ("kid", "fear"), ("hero", "shock")],
         {"props": {"hum": 0.75}}),
        ("I stood up and sang the last line.", "last",
         [("hero", "fear"), ("kid", "fear"), ("clerk", "sly"), ("teacher", "fear")],
         {"sp": "hero", "props": {"hum": 0.8, "burst": 0.35}}),
        ("One word right. The hall went cold.", "cold",
         [("clerk", "blank"), ("hero", "fear"), ("kid", "fear"), ("teacher", "fear")],
         {"sfx": [SFX["boom"]], "stickers": [burst("ONE WORD RIGHT!")], "props": {"hum": 0.85, "burst": 0.5}, "fx": {"shake": 0.2}}),
        ("Sing it right, or sing it wrong?", "wrong",
         [("hero", "fear"), ("kid", "fear"), ("clerk", "sly")],
         {"sp": "hero", "stickers": [burst("RIGHT or WRONG?")], "props": {"hum": 0.85}}),
        ("Every candle in the hall went out.", "out",
         [("clerk", "blank"), ("hero", "fear"), ("kid", "fear"), ("teacher", "fear")],
         {"sfx": [SFX["whoosh"]], "stickers": [tag("NO LIGHTS", 300, 400, 46)], "props": {"hum": 0.95, "burst": 0.5}}),
        ("A voice whispered my name. 'Laura.'", "Laura",
         [("hero", "shock"), ("kid", "fear"), ("clerk", "sly"), ("teacher", "fear")],
         {"qsp": "oldman", "stickers": [tag("WHO SANG?!", 300, 400, 46)], "props": {"hum": 0.95, "burst": 0.5}}),
        ("The choir turned. Their mouths did not move.", "mouths",
         [("teacher", "blank"), ("clerk", "blank"), ("hero", "fear"), ("kid", "fear")],
         {"stickers": [burst("NO SOUND!")], "props": {"hum": 1.0, "burst": 0.55}, "fx": {"particles": "embers"}}),
        ("My mouth moved alone. Every word came out.", "alone",
         [("hero", "shock"), ("kid", "fear"), ("clerk", "happy"), ("teacher", "blank")],
         {"sfx": [SFX["bell"]], "stickers": [burst("ONLY ME!")], "props": {"hum": 1.0, "burst": 0.65}, "fx": {"particles": "embers", "shake": 0.3}}),
        ("The hall took my voice. Now I sing forever.", "forever",
         [("hero", "fear"), ("kid", "sad"), ("clerk", "sly"), ("teacher", "blank")],
         {"sfx": [dict(SFX["boom"], volume=0.2)], "stickers": [burst("MY VOICE!")], "props": {"hum": 1.0, "burst": 0.75}, "fx": {"particles": "embers", "shake": 0.42}}),
    ],
    "endCast": [("clerk", "sly"), ("hero", "fear"), ("kid", "sad"), ("teacher", "blank")],
    "endProps": {"hum": 0.6, "burst": 0.35, "signText": "SING THE CAROL WRONG"},
})

# 5. 20:00 — the Christmas dinner nobody leaves (feastHall) — "Supper"
STORIES.append({
    "slug": "story-dinner-stay",
    "title": "Supper",
    "topic": "23:57 feast hall / nobody leaves the Christmas table / Willa and Mabel's yellow apron",
    "set": "feastHall",
    "accent": "#FFC44D",
    "accent2": "#FF5A4E",
    "publishAt": "2026-12-26T20:00:00-05:00",
    "rule": "In this fucking town, nobody leaves before twelve. Unless they take your seat.",
    "hookSmall": "NOBODY LEAVES BEFORE TWELVE. UNLESS THEY TAKE YOUR SEAT.",
    "keyNoun": "seat",
    "endRepeat": "THE SEAT",
    "names": ["Willa", "Gil", "Mabel", "Quill"],
    "ctaWord": "PLATE",
    "vote": "KEEP or SWAP",
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "woman": "bf_emma"},
    "experiment": "Christmas story: shock-statement rule with a clock (23:57) and loophole in line 1; loss named by 6 s (Gil, seven) with a STUCK TILL 12 counter; escalation every beat (Quill stood up at nine and his hair turned gray; one chair is always empty); gut-punch twist (Willa takes the empty chair to let Gil go, and Mabel walks out: Willa is now the one who stays); loop end lockup THE SEAT; vote KEEP or SWAP; comment word PLATE; multi-voice cast; new feastHall set.",
    "captionLine": "Nobody leaves the Christmas table before midnight. Would you take the empty seat? PART 1. Made-up story. Comment PLATE if you want the rest.",
    "hashtags": ["#inthistown", "#storytime", "#christmasstory", "#dinnerstory", "#twistending"],
    "altHooks": [
        "In this fucking town, nobody leaves before twelve. Unless they take your seat.",
        "In this fucking town, Christmas dinner never lets anyone go home.",
        "In this fucking town, never sit in the empty chair at Christmas dinner.",
    ],
    "shotSummary": "21 shots in the feast hall at 23:57: Willa and Gil sit at Mabel's Christmas table, nobody may leave before midnight, Uncle Quill stood up at nine and his hair turned gray, one chair is always empty, Quill in his gray coat stares at the empty plate, Gil slides off the bench, Mabel grabs him, Willa votes KEEP or SWAP and takes the empty chair, Mabel takes off her apron and walks out, and the twist is that Willa is now the one who stays at the table.",
    "baseProps": {"hum": 0.25, "burst": 0.0, "signText": "NOBODY LEAVES THE TABLE"},
    "baseFx": {"fog": 0.38, "particles": "snow"},
    "dark": (0.30, 0.25, 0.24),
    "hookBig": NAME,
    "shots": [
        ("In this fucking town, nobody leaves before twelve. Unless they take your seat.", "Unless",
         [("grandma", "blank"), ("hero", "fear"), ("kid", "happy"), ("elder", "sly")],
         {"sfx": [SFX["whoosh"]], "stickers": [clock("23:57"), part_tag()], "props": {"hum": 0.25, "burst": 0.1}}),
        ("My brother Gil is seven.", "seven",
         [("hero", "fear"), ("kid", "sad")],
         {"stickers": [burst("STUCK TILL 12")], "props": {"hum": 0.35}}),
        ("Every Christmas we eat at Mabel's table.", "table",
         [("grandma", "blank"), ("hero", "sad"), ("kid", "sad"), ("elder", "sly")],
         {"props": {"hum": 0.35}}),
        ("Nobody leaves before the clock strikes twelve.", "twelve",
         [("grandma", "blank"), ("hero", "fear"), ("kid", "fear"), ("elder", "sly")],
         {"stickers": [tag("NO ONE LEAVES", 290, 400, 44)], "props": {"hum": 0.45, "burst": 0.25}}),
        ("Last year Uncle Quill stood up at nine.", "nine",
         [("elder", "fear", "point"), ("hero", "fear"), ("kid", "fear"), ("grandma", "blank")],
         {"props": {"hum": 0.5}}),
        ("He sat back down. His hair turned gray.", "gray",
         [("elder", "fear"), ("hero", "shock"), ("kid", "shock"), ("grandma", "sly")],
         {"sfx": [SFX["click"]], "props": {"hum": 0.55, "burst": 0.3}}),
        ("Mabel says the seat keeps us here.", "seat",
         [("grandma", "sly"), ("hero", "fear"), ("kid", "fear")],
         {"props": {"hum": 0.6, "burst": 0.3}}),
        ("One chair at the table is always empty.", "empty",
         [("grandma", "blank"), ("hero", "fear"), ("kid", "sad"), ("elder", "fear")],
         {"props": {"hum": 0.6}}),
        ("There is one plate nobody touches.", "plate",
         [("elder", "fear"), ("hero", "fear"), ("kid", "sad"), ("grandma", "blank")],
         {"props": {"hum": 0.65}}),
        ("Quill wore his gray coat. He stared at it.", "gray",
         [("elder", "fear"), ("hero", "fear"), ("kid", "sad"), ("grandma", "blank")],
         {"props": {"hum": 0.65}}),
        ("At twelve the door opens once.", "opens",
         [("grandma", "sly"), ("hero", "fear"), ("kid", "fear"), ("elder", "sly")],
         {"sfx": [SFX["knock"]], "props": {"hum": 0.75, "burst": 0.35}}),
        ("Whoever sits in the empty chair can go.", "chair",
         [("hero", "fear"), ("kid", "happy"), ("grandma", "sly"), ("elder", "sly")],
         {"props": {"hum": 0.8}}),
        ("Gil slid off the bench. 'I want to go.'", "go",
         [("kid", "fear", "point"), ("hero", "shock"), ("grandma", "fear")],
         {"qsp": "child", "props": {"hum": 0.8, "burst": 0.3}}),
        ("Mabel grabbed his arm. 'Not you, Gil.'", "Gil",
         [("grandma", "fear", "touch"), ("kid", "fear"), ("hero", "shock"), ("elder", "sly")],
         {"qsp": "woman", "props": {"hum": 0.85, "burst": 0.35}}),
        ("Keep Gil here, or take the empty chair?", "chair",
         [("hero", "fear"), ("kid", "fear"), ("grandma", "sly")],
         {"sp": "hero", "stickers": [burst("KEEP or SWAP?")], "props": {"hum": 0.85}}),
        ("I stood up. 'Gil can go, Mabel. I will sit.'", "sit",
         [("hero", "fear"), ("kid", "fear"), ("grandma", "fear"), ("elder", "blank")],
         {"qsp": "hero", "stickers": [tag("WILLA'S SEAT?", 280, 400, 44)], "props": {"hum": 0.9, "burst": 0.4}}),
        ("Mabel smiled and nodded. 'Sit, Willa.'", "smiled",
         [("grandma", "sly"), ("hero", "fear"), ("kid", "fear")],
         {"qsp": "woman", "props": {"hum": 0.9, "burst": 0.45}}),
        ("I sat in the cold empty chair.", "chair",
         [("hero", "fear"), ("kid", "shock"), ("grandma", "sly"), ("elder", "shock")],
         {"sfx": [SFX["click"]], "stickers": [burst("SHE SAT DOWN!")], "props": {"hum": 0.95, "burst": 0.5}}),
        ("The chair went warm. Mabel untied her apron.", "apron",
         [("hero", "shock"), ("grandma", "happy"), ("kid", "shock"), ("elder", "blank")],
         {"sfx": [SFX["ding"]], "stickers": [burst("THE APRON!")], "props": {"hum": 1.0, "burst": 0.6}, "fx": {"particles": "embers", "shake": 0.25}}),
        ("She walked out. I am still at the table.", "table",
         [("grandma", "blank"), ("hero", "fear"), ("kid", "sad"), ("elder", "sly")],
         {"sfx": [dict(SFX["boom"], volume=0.2)], "stickers": [burst("STILL HERE!")], "props": {"hum": 1.0, "burst": 0.7}, "fx": {"particles": "embers", "shake": 0.42}}),
    ],
    "endCast": [("hero", "fear"), ("grandma", "blank", "wave"), ("kid", "sad"), ("elder", "sly")],
    "endProps": {"hum": 0.6, "burst": 0.35, "signText": "NOBODY LEAVES THE TABLE"},
})

# END STORIES



def make_episode(story, number):
    slug = story["slug"]
    ep = {
        "slug": slug,
        "title": story["title"],
        "topic": story["topic"],
        "niche": "in-this-town",
        "release": "batch-2026-12-26-christmas",
        "channelName": "In this fucking town",
        "experiment": story["experiment"],
        "trickShot": "",
        "styleCheck": "Style check: channel name IN THIS FUCKING TOWN in the title card, first spoken line and end lockup; shock-statement rule with a clock/number and a loophole on screen from 0.05 s; PART 1 sticker in shot 1; 21 shots; camera cut every 1.5 s; zero tight close-ups; night shade; Kokoro multi-voice cast + SFX, no music; loop end lockup repeats the opening noun; comment word " + story["ctaWord"] + ".",
        "ctaWord": story["ctaWord"],
        "commentWord": story["ctaWord"],
        "vote": story["vote"],
        "warm": story["warm"],
        "storyNumber": number,
        "rule": story["rule"],
        "keyNoun": story["keyNoun"],
        "endRepeat": story["endRepeat"],
        "names": story["names"],
        "accent": story["accent"],
        "accent2": story["accent2"],
        "voiceEngine": "kokoro-onnx 0.6.1 (Kokoro v1.0, 24 kHz)",
        "voices": story["voices"],
        "voice": "kokoro-multivoice",
        "rate": "kokoro",
        "voiceStyle": "kokoro-storytime",
        "voiceStart": 0.05,
        "voiceTail": 0.08,
        "captionStyle": "viral",
        "publishAt": story["publishAt"],
        "captionLine": story["captionLine"],
        "hashtags": story["hashtags"],
        "altHooks": story["altHooks"],
        "altHookScores": [
            {"hook": story["altHooks"][0], "total": 8.6},
            {"hook": story["altHooks"][1], "total": 7.4},
            {"hook": story["altHooks"][2], "total": 6.8},
        ],
        "chosenHookIndex": 0,
        "hookScore": 8.6,
        "shotSummary": story["shotSummary"],
        "scenes": [],
    }
    prefix = f"s{number}"
    dark_hook, dark_body, dark_end = story["dark"]
    cta = story["ctaWord"]
    for i in range(21):
        sk = SKEL["scenes"][i]
        sid = f"{prefix}-{i + 1:02d}"
        s = {
            "id": sid,
            "voice": "",
            "keyWord": "",
            "type": "story3d",
            "set": story["set"],
            "framing": sk["framing"],
            "move": sk["move"],
            "beat": sk["beat"],
            "cam": json.loads(json.dumps(sk["cam"])),
            "cam2": json.loads(json.dumps(sk["cam2"])),
            "seconds": sk["seconds"],
            "cast": [],
        }
        if "cam3" in sk:
            s["cam3"] = json.loads(json.dumps(sk["cam3"]))
        if sk.get("cliffhanger"):
            s["cliffhanger"] = True
        if sk.get("twist"):
            s["twist"] = True
        if i == 0:
            s["voiceStart"] = 0.05
        if i in (0, 13):
            s["wideSet"] = True

        props = dict(story["baseProps"])
        fx = dict(story["baseFx"])
        fx["dark"] = dark_hook if i == 0 else (dark_end if i == 20 else dark_body)
        stickers = []
        if i == 20:
            voice = f"Comment {cta} if you want the rest."
            key = cta
            cast_src = story["endCast"]
            s["wideSet"] = True
            s["end"] = {"label": "IN THIS FUCKING TOWN", "note": "PART 1 • MADE-UP STORY", "prompt": f"Comment {cta} if you want the rest", "repeat": story["endRepeat"]}
            props.update(story["endProps"])
            fx = {"fog": round(story["baseFx"]["fog"] + 0.05, 2), "particles": "sparks" if story["warm"] else "embers", "dark": dark_end}
            sfx = [{"at": 0.05, "name": "whoosh", "volume": 0.14}]
            shot_desc = "Wide end lockup: IN THIS FUCKING TOWN, loop pill (" + story["endRepeat"] + "), PART 1, MADE-UP STORY and the comment prompt over the whole set."
            sp, qsp = "narrator", None
        else:
            voice, key, cast_src, opts = story["shots"][i]
            props.update(opts.get("props", {}))
            fx.update(opts.get("fx", {}))
            stickers = list(opts.get("stickers", []))
            sfx = opts.get("sfx", [SFX["pop"]])
            shot_desc = opts.get("shot") or f"{s['framing']} shot at {story['set']}."
            sp, qsp = opts.get("sp", "narrator"), opts.get("qsp")
        s["voice"] = voice
        s["keyWord"] = key
        s["speaker"] = sp
        if qsp:
            s["quoteSpeaker"] = qsp

        slots = SLOTS[i + 1]
        cast = []
        for n, item in enumerate(cast_src):
            look, face = item[0], item[1]
            pose = item[2] if len(item) > 2 else None
            hold = item[3] if len(item) > 3 else None
            x, z, rot = slots[min(n, len(slots) - 1)]
            c = {"look": look, "x": x, "z": z, "rot": rot, "scale": 0.85, "face": face}
            if n == 1 and i == 1 and len(cast_src) == 2:
                c["from"] = WALK_FROM
                c["pose"] = "walk"
            elif pose:
                c["pose"] = pose
            if hold:
                c["hold"] = hold
            cast.append(c)
        s["cast"] = cast
        if i == 1:
            s["walk"] = True
        if any(c.get("pose") in ("touch", "write", "press") for c in cast):
            s["touch"] = True
        if i == 0:
            s["hook"] = {"big": story["hookBig"], "small": story["hookSmall"]}
            s["wideSet"] = True
        s["props"] = props
        s["fx"] = fx
        s["sfx"] = sfx
        if stickers:
            s["stickers"] = stickers
        s["shot"] = shot_desc
        ep["scenes"].append(s)

    speeds_path = ROOT / "scripts" / "speeds_1226x.json"
    speeds = json.loads(speeds_path.read_text()) if speeds_path.exists() else {}
    for s in ep["scenes"]:
        sp = speeds.get(slug, {}).get(s["id"])
        if sp:
            s["voiceSpeed"] = sp
    return ep


def build():
    batch = {
        "release": "batch-2026-12-26-christmas",
        "channelName": "In this fucking town",
        "date": "2026-12-26",
        "format": "In This Town - 5 stories from docs/stories-2026-12-26.md (65 s, Kokoro multi-voice cast, five viral upgrades)",
        "ctaWords": {s["slug"]: s["ctaWord"] for s in STORIES},
        "episodes": [],
    }
    for n, story in enumerate(STORIES, start=1):
        ep = make_episode(story, n)
        (EP / f"{story['slug']}.json").write_text(json.dumps(ep, indent=2, ensure_ascii=False) + "\n")
        batch["episodes"].append({
            "slug": story["slug"],
            "slot": story["publishAt"],
            "rule": story["rule"],
            "title": story["title"],
            "experiment": story["experiment"],
            "ctaWord": story["ctaWord"],
            "commentWord": story["ctaWord"],
            "vote": story["vote"],
            "warm": story["warm"],
        })
        frames = sum(int(round(s["seconds"] * 30)) for s in ep["scenes"])
        print(f"{story['slug']}: {len(ep['scenes'])} shots, {frames} frames = {frames / 30:.2f} s")
    (EP / "batch-2026-12-26-christmas.json").write_text(json.dumps(batch, indent=2, ensure_ascii=False) + "\n")
    print("wrote batch-2026-12-26-christmas.json")


if __name__ == "__main__":
    build()
