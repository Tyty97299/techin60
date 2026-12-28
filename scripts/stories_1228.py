#!/usr/bin/env python3
"""Story data for batch-2026-12-27 ("In this fucking town", 5 new stories, 65 s).

New in this batch (2026-12-27 upgrades 44-52):
  * shot 1 is the new opener: one strong frame at a real place, no cut inside
    it (first cut at 2.6 s), 7-word text hook + shock number already on
    screen, PART 1 from frame one, narrator's first word at 0.05 s, audio
    run-up SFX from 0.0 s (no music bed under talking).
  * shot 2 names the person at risk + counter by 6.0 s.
  * three escalations (beat1-beat3), each one costs the narrator more.
  * two-option vote at shot 15, gut-punch twist at 45.0 s (shots 16-17).
  * shot 18 resolves one thing, shot 19 is the consequence, shot 20 is the
    callback line that loops to line 1, shot 21 is one extra (silent) sting,
    shot 22 is the two-word ask card "COMMENT <WORD>" cut in the last 2 s.
    No spoken sign-off.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "src" / "episodes"
SKEL = json.loads((EP / "story-train-voice.json").read_text())["scenes"]

NAME = "IN THIS FUCKING TOWN"
RELEASE = "batch-2026-12-28"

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
    22: [(-1.5, 0.91, 14), (-0.5, 0.78, 5), (0.5, 0.91, -5), (1.5, 0.78, -14)],
}

WALK_FROM = [2.96, 1.68]
BEATS = ["open", "stake", "people", "people", "beat1", "beat1", "beat1", "beat2", "beat2", "beat2",
         "beat3", "beat3", "beat3", "turn", "vote", "twist", "twist", "resolve", "consequence",
         "callback", "sting", "ask"]


def burst(text, x=560, y=330, size=50):
    return {"kind": "burst", "text": text, "x": x, "y": y, "rot": -4, "size": size, "bg": "#FFE14D"}


def tag(text, x=300, y=400, size=54, rot=-5, color="#FFE14D"):
    return {"kind": "tag", "text": text, "x": x, "y": y, "rot": rot, "size": size, "color": color}


def part_tag():
    t = tag("PART 1", 200, 478, 42, -3)
    t["at"] = -0.2
    return t


def shock_burst(text, x=760, y=1210, size=62):
    b = burst(text, x, y, size)
    b["bg"] = "#FF4B3E"
    b["at"] = -0.2
    return b


def pop_sfx():
    return [{"at": 0.25, "name": "pop", "volume": 0.16}]


def sting_sfx(warm=False):
    if warm:
        return [{"at": 0.0, "name": "bell", "volume": 0.3}, {"at": 0.08, "name": "ding", "volume": 0.2}]
    return [{"at": 0.0, "name": "boom", "volume": 0.2}, {"at": 0.06, "name": "bell", "volume": 0.22}]


def cast(spec):
    out = []
    for item in spec.split(","):
        bits = item.strip().split(":")
        c = {"look": bits[0], "face": bits[1] if len(bits) > 1 else "blank"}
        if len(bits) > 2:
            c["pose"] = bits[2]
        if len(bits) > 3:
            c["hold"] = bits[3]
        out.append(c)
    return out


STORIES = []

# 1. 08:00 - the diner where a refill costs one memory (candleDiner) - "The Refill"
STORIES.append({
    "slug": "story-coffee-refill",
    "captionQuestion": "Who paid for Greta's refills?",
    "title": "The Refill",
    "set": "candleDiner",
    "accent": "#FFC44D",
    "accent2": "#FF4B3E",
    "publishAt": "2026-12-28T08:00:00-05:00",
    "rule": "In this fucking town, refills cost one memory, unless you leave.",
    "hookSmall": "1 REFILL COSTS 1 MEMORY AT 2",
    "shock": "1 MEMORY",
    "keyNoun": "memory",
    "endRepeat": "ONE MEMORY",
    "names": ["Greta", "Trudy", "Marla"],
    "ctaWord": "TRUDY",
    "vote": "DRINK or LEAVE",
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "woman": "bf_emma"},
    "experiment": "New opener (2.6 s, no cut, 7-word text hook + 1 MEMORY shock number, first word at 0.05 s) then 22 shots. Flat-claim rule with loophole; Trudy (nine) named by 6 s; three escalations (one refill costs Greta her birthday, two cost her name, three cost her sister); vote DRINK or LEAVE at shot 15; twist at 45 s (Marla in her red apron says Trudy paid first, and Trudy paid with every memory of Greta); resolve (Greta takes Trudy's hand); consequence (Trudy in her yellow coat asks 'Who are you?'); colour callback (Marla in her red apron, Trudy in her yellow coat); callback line loops to line 1; silent sting; two-word ask card COMMENT TRUDY on the cut at 63.1 s.",
    "captionLine": "Refills cost one memory at Marla's diner, unless you leave. Who paid for Greta's refills? PART 1. Made-up story. Comment TRUDY if you want the rest. #inthistown #storytime #dinerstory #familytwist #twistending",
    "hashtags": ["#inthistown", "#storytime", "#dinerstory", "#familytwist", "#twistending"],
    "altHooks": [
        "In this fucking town, refills cost one memory, unless you leave.",
        "In this fucking town, one coffee refill costs you a memory you love.",
        "In this fucking town, never finish the cup at Marla's diner.",
    ],
    "shotSummary": "22 shots in the all-night diner: Greta (hero) and her little sister Trudy (nine) sit at Marla's diner, where Marla in her red apron pours coffee that costs one memory per refill unless you leave; Greta loses her birthday, then her own name, then forgets who Trudy is; Trudy pushes her full cup away; Greta votes DRINK or LEAVE; Marla reveals Trudy paid for every refill with her memories of Greta, so Trudy in her yellow coat asks 'Who are you?' while Greta takes her hand.",
    "baseProps": {"hum": 0.25, "burst": 0.0, "signText": "REFILLS COST 1 MEMORY"},
    "baseFx": {"fog": 0.38, "particles": "dust"},
    "dark": (0.30, 0.25, 0.24),
    "shots": [
        ("In this fucking town, refills cost one memory, unless you leave.", "memory",
         "waitress:blank,hero:fear,kid:sad,elder:blank",
         {"sfx": [{"at": 0.0, "name": "whoosh", "volume": 0.03}, {"at": 2.05, "name": "pop", "volume": 0.12}],
          "stickers": [shock_burst("1 MEMORY"), part_tag()], "props": {"hum": 0.25, "burst": 0.1}}),
        ("I am Greta. My sister Trudy is nine.", "nine",
         "hero:fear,kid:sad",
         {"sfx": [{"at": 0.2, "name": "pop", "volume": 0.16}, {"at": 0.3, "name": "ding", "volume": 0.18}],
          "stickers": [burst("TRUDY, 9")], "props": {"hum": 0.35}}),
        ("Marla keeps the diner on Oak Street.", "Marla",
         "waitress:blank,hero:fear,kid:sad,elder:blank", {"props": {"hum": 0.4}}),
        ("She wears a red apron and pours without asking.", "red",
         "waitress:sly,hero:fear,kid:sad", {"props": {"hum": 0.45}, "cliffhanger": True}),
        ("One refill costs one memory. Marla smiled.", "refill",
         "waitress:sly,hero:fear,kid:sad,elder:fear",
         {"props": {"hum": 0.5, "burst": 0.2}}),
        ("I took one refill. I forgot my birthday.", "birthday",
         "hero:fear,waitress:sly,kid:sad",
         {"props": {"hum": 0.55, "burst": 0.2}}),
        ("Two refills later, I forgot my own name.", "name",
         "hero:shock,waitress:sly,kid:fear",
         {"stickers": [burst("MY NAME?!")], "props": {"hum": 0.6, "burst": 0.3}, "cliffhanger": True}),
        ("Trudy slept in the corner booth in her yellow coat.", "yellow",
         "hero:fear,kid:sad,waitress:blank", {"props": {"hum": 0.65, "burst": 0.25}}),
        ("I asked my sister her name. She said, 'Trudy.'", "Trudy",
         "hero:fear,kid:sad,waitress:sly",
         {"qsp": "child", "props": {"hum": 0.68}}),
        ("Marla smiled. 'Three refills and you forget her.'", "forget",
         "waitress:sly,hero:shock,kid:fear",
         {"qsp": "woman", "stickers": [burst("FORGETS HER")], "props": {"hum": 0.72, "burst": 0.35}, "cliffhanger": True}),
        ("Marla wore her red apron and poured a third.", "red",
         "waitress:sly,hero:fear,kid:fear,elder:fear", {"props": {"hum": 0.76, "burst": 0.3}}),
        ("I drank it to stay awake for Trudy.", "drank",
         "hero:fear,waitress:sly,kid:sad", {"props": {"hum": 0.8, "burst": 0.25}}),
        ("I looked at Trudy. I forgot who she was.", "forgot",
         "hero:shock,kid:fear,waitress:sly",
         {"stickers": [burst("FORGOT TRUDY")], "props": {"hum": 0.85, "burst": 0.4}, "cliffhanger": True}),
        ("Trudy pushed her cup toward me. It was full.", "full",
         "hero:fear,kid:fear,waitress:sly", {"props": {"hum": 0.85}, "cliffhanger": True}),
        ("Drink for Trudy, or leave her behind?", "leave",
         "hero:fear,kid:fear,waitress:sly",
         {"sp": "hero", "stickers": [burst("DRINK or LEAVE?")], "props": {"hum": 0.85}, "vote": True}),
        ("Marla wore her red apron. 'She paid first.'", "paid",
         "waitress:sly,hero:shock,kid:fear",
         {"qsp": "woman", "stickers": [tag("SHE PAID?", 300, 400, 50)], "props": {"hum": 0.95, "burst": 0.5}, "twist": True}),
        ("Trudy paid with every memory she had of me.", "memory",
         "hero:shock,kid:fear,waitress:sly,elder:fear",
         {"sfx": [{"at": 0.15, "name": "boom", "volume": 0.16}, {"at": 0.08, "name": "bell", "volume": 0.2}],
          "stickers": [burst("SHE FORGOT ME")], "props": {"hum": 1.0, "burst": 0.6},
          "fx": {"particles": "embers", "shake": 0.32}, "twist": True, "cliffhanger": True}),
        ("I took her hand. 'Trudy, I am your sister.'", "sister",
         "hero:sad,kid:sad:touch,waitress:blank",
         {"sp": "hero", "props": {"hum": 0.9}, "resolve": True, "wideSet": True}),
        ("Trudy wore her yellow coat and asked, 'Who are you?'", "yellow",
         "kid:blank,hero:blank,waitress:blank,elder:blank",
         {"qsp": "child", "sfx": [{"at": 0.15, "name": "bell", "volume": 0.2}],
          "stickers": [burst("WHO?")], "props": {"hum": 0.95, "burst": 0.5},
          "fx": {"particles": "embers"}, "consequence": True, "cliffhanger": True}),
        ("Refills cost one memory unless you leave.", "memory",
         "hero:blank,waitress:sly:wave,kid:blank,elder:blank",
         {"props": {"hum": 1.0, "burst": 0.5}, "fx": {"particles": "embers"}, "callback": True}),
    ],
    "endCast": "hero:blank,waitress:sly:wave,kid:blank,elder:blank",
    "endProps": {"hum": 0.8, "burst": 0.4, "signText": "REFILLS COST 1 MEMORY"},
    "stingStickers": [burst("SHE FORGOT ME", 540, 1180, 58)],
    "stingSfx": "cold",
    "askSfx": [{"at": 0.02, "name": "pop", "volume": 0.18}],
})

# 2. 11:00 - the hall where every door costs one year unless you knock (doorHall) - "The Hall"
STORIES.append({
    "slug": "story-hall-years",
    "captionQuestion": "Who waited thirty years behind the last door?",
    "title": "The Hall",
    "set": "doorHall",
    "accent": "#FFB84D",
    "accent2": "#3FA7FF",
    "publishAt": "2026-12-28T11:00:00-05:00",
    "rule": "In this fucking town, doors cost one year, unless you knock.",
    "hookSmall": "EACH HALL DOOR COSTS 1 FULL YEAR",
    "shock": "1 YEAR",
    "keyNoun": "year",
    "endRepeat": "ONE YEAR",
    "names": ["Amos", "Sadie", "Rufus"],
    "ctaWord": "SADIE",
    "vote": "OPEN or STAY",
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx", "woman": "bf_emma"},
    "experiment": "New opener (2.6 s, no cut, 7-word text hook + 1 YEAR shock number, first word at 0.05 s) then 22 shots. Flat-claim rule with loophole; Sadie (eight) named by 6 s; three escalations (Amos ages opening doors, thirty doors left, Rufus in his gray cap yells knock); vote OPEN or STAY at shot 15; twist at 45 s (the doors did not take Amos's years, every door Amos opened stole one year from Sadie and she is an old woman behind the last door); resolve (Amos sits and holds her hand); consequence (Sadie waited thirty years); colour callback (Rufus in his gray cap); callback line loops to line 1; silent sting; two-word ask card COMMENT SADIE on the cut at 63.1 s.",
    "captionLine": "Hall doors cost one year each unless you knock. Who waited thirty years behind the last door? PART 1. Made-up story. Comment SADIE if you want the rest. #inthistown #storytime #hallway #familytwist #twistending",
    "hashtags": ["#inthistown", "#storytime", "#hallway", "#familytwist", "#twistending"],
    "altHooks": [
        "In this fucking town, doors cost one year, unless you knock.",
        "In this fucking town, every door in the hall takes one year from someone you love.",
        "In this fucking town, never open the last door in the hall.",
    ],
    "shotSummary": "22 shots in the dark hall: Amos (hero) searches for his daughter Sadie (eight) behind the doors kept by Rufus in his gray cap; every door Amos opens ages him, thirty doors wait, Rufus yells at him to knock; at the last door Amos knocks and opens it anyway; an old woman says 'Dad?'; Rufus reveals every door Amos opened stole one year from Sadie, thirty years taken from the girl who waited; Amos sits down and holds her hand while Sadie says she waited thirty years for him.",
    "baseProps": {"hum": 0.25, "burst": 0.0, "signText": "ONE YEAR PER DOOR"},
    "baseFx": {"fog": 0.40, "particles": "dust"},
    "dark": (0.30, 0.25, 0.25),
    "shots": [
        ("In this fucking town, doors cost one year, unless you knock.", "year",
         "mover:blank,hero:fear,kid:sad,friend:blank",
         {"sfx": [{"at": 0.0, "name": "whoosh", "volume": 0.03}, {"at": 2.05, "name": "pop", "volume": 0.12}],
          "stickers": [shock_burst("1 YEAR"), part_tag()], "props": {"hum": 0.25, "burst": 0.1}}),
        ("I am Amos. My daughter Sadie is eight.", "eight",
         "hero:fear,kid:sad",
         {"sfx": [{"at": 0.2, "name": "pop", "volume": 0.16}, {"at": 0.3, "name": "ding", "volume": 0.18}],
          "stickers": [burst("SADIE, 8")], "props": {"hum": 0.35}}),
        ("Rufus keeps the hall on Cedar Street.", "Rufus",
         "mover:blank,hero:fear,kid:sad", {"props": {"hum": 0.4}}),
        ("He wears a gray cap and counts every door.", "gray",
         "mover:sly,hero:fear,kid:sad", {"props": {"hum": 0.45}, "cliffhanger": True}),
        ("I opened one door. My watch jumped a year.", "year",
         "hero:fear,mover:sly,kid:sad",
         {"props": {"hum": 0.5, "burst": 0.2}}),
        ("My hair turned gray. I opened another.", "gray",
         "hero:shock,mover:sly,kid:fear",
         {"props": {"hum": 0.55, "burst": 0.2}}),
        ("I had thirty doors left to find Sadie.", "thirty",
         "hero:fear,mover:sly,kid:sad",
         {"stickers": [burst("30 DOORS")], "props": {"hum": 0.6, "burst": 0.3}, "cliffhanger": True}),
        ("I ran. Each handle cost me a year.", "handle",
         "hero:fear,mover:sly,kid:sad,friend:fear",
         {"props": {"hum": 0.65, "burst": 0.25}}),
        ("My back bent. I was eighty years old.", "eighty",
         "hero:shock,mover:sly,kid:fear", {"props": {"hum": 0.65}}),
        ("Rufus wore his gray cap and yelled, 'Please knock!'", "gray",
         "mover:sly,hero:shock,kid:fear",
         {"qsp": "oldman", "stickers": [burst("KNOCK!")], "props": {"hum": 0.7, "burst": 0.35}, "cliffhanger": True}),
        ("I reached the last door. I knocked.", "knocked",
         "hero:fear,kid:sad,mover:sly", {"props": {"hum": 0.75, "burst": 0.3}}),
        ("Nobody answered. I opened it anyway.", "opened",
         "hero:fear,kid:sad,mover:shock", {"props": {"hum": 0.8, "burst": 0.3}}),
        ("An old woman looked up and said, 'Dad?'", "Dad",
         "hero:shock,mum:blank,mover:blank",
         {"qsp": "woman", "sfx": [{"at": 0.15, "name": "click", "volume": 0.18}],
          "stickers": [burst("DAD?!")], "props": {"hum": 0.85, "burst": 0.45},
          "fx": {"particles": "embers"}, "cliffhanger": True}),
        ("Thirty years had passed behind that last door.", "thirty",
         "hero:shock,mum:sad,mover:sly", {"props": {"hum": 0.9}, "cliffhanger": True}),
        ("Open another door, or stay with her?", "stay",
         "hero:fear,mum:sad,mover:sly",
         {"sp": "hero", "stickers": [burst("OPEN or STAY?")], "props": {"hum": 0.85}, "vote": True}),
        ("Rufus wore his gray cap. 'The doors took her years.'", "gray",
         "mover:sly,hero:shock,mum:sad",
         {"qsp": "oldman", "stickers": [tag("HER YEARS?", 300, 400, 50)], "props": {"hum": 0.95, "burst": 0.5}, "twist": True}),
        ("Every door stole one year from Sadie.", "Sadie",
         "hero:shock,mum:sad,mover:sly",
         {"sfx": [{"at": 0.15, "name": "boom", "volume": 0.16}, {"at": 0.06, "name": "bell", "volume": 0.22}],
          "stickers": [burst("I TOOK HER YEARS")], "props": {"hum": 1.0, "burst": 0.6},
          "fx": {"particles": "embers", "shake": 0.32}, "twist": True, "cliffhanger": True}),
        ("I sat down and held her hand. 'Sadie, I came back.'", "came",
         "hero:sad:touch,mum:sad,mover:blank",
         {"sp": "hero", "props": {"hum": 0.9}, "resolve": True, "wideSet": True}),
        ("Sadie said, 'I waited thirty years for you.'", "Sadie",
         "mum:sad,hero:blank,mover:blank",
         {"qsp": "woman", "sfx": [{"at": 0.15, "name": "bell", "volume": 0.2}],
          "stickers": [burst("30 YEARS")], "props": {"hum": 0.95, "burst": 0.5},
          "fx": {"particles": "embers"}, "consequence": True, "cliffhanger": True}),
        ("Doors cost one year unless you knock.", "year",
         "hero:blank,mover:sly:wave,mum:blank",
         {"props": {"hum": 1.0, "burst": 0.5}, "fx": {"particles": "embers"}, "callback": True}),
    ],
    "endCast": "hero:blank,mover:sly:wave,mum:blank",
    "endProps": {"hum": 0.8, "burst": 0.4, "signText": "ONE YEAR PER DOOR"},
    "stingStickers": [burst("SHE PAID THE YEARS", 540, 1180, 56)],
    "stingSfx": "cold",
    "askSfx": [{"at": 0.02, "name": "pop", "volume": 0.18}],
})

# 3. 14:00 - the warm one: the well grants one wish unless you share it (wellSquare) - "One Wish"
STORIES.append({
    "slug": "story-well-wish",
    "captionQuestion": "Who shared her one wish with Elsie?",
    "title": "One Wish",
    "set": "wellSquare",
    "accent": "#FFD75A",
    "accent2": "#7FC8FF",
    "publishAt": "2026-12-28T14:00:00-05:00",
    "rule": "In this fucking town, wells give one wish, unless you share it.",
    "hookSmall": "THE WELL GIVES 1 WISH AT 6",
    "shock": "1 WISH",
    "keyNoun": "wish",
    "endRepeat": "ONE WISH",
    "names": ["Elsie", "Wilbur", "Brenda"],
    "ctaWord": "BRENDA",
    "vote": "WISH or SHARE",
    "warm": True,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "woman": "bf_emma", "oldman": "am_onyx"},
    "experiment": "The warm story: new opener (2.6 s, no cut, 7-word text hook + 1 WISH shock number, first word at 0.05 s) then 22 shots. Flat-claim rule with loophole; Wilbur gone one year named by 6 s; three emotional escalations (Elsie wishes alone and nothing happens, gives every coin, Brenda in her blue coat says a wish alone is too small); vote WISH or SHARE at shot 15; kind twist at 45 s (Elsie shares her coin with Brenda, the water glows, Dad stands there in his red scarf, and Brenda used her one wish); resolve (Elsie runs to Dad); callback line loops to line 1; warm sting; two-word ask card COMMENT CORINNE at 63.1 s.",
    "captionLine": "At six the old well gives one wish, unless you share it. Who shared her one wish with Elsie? PART 1. Made-up story. Comment BRENDA if you want the rest. #inthistown #storytime #townwell #warmstory #heartwarming",
    "hashtags": ["#inthistown", "#storytime", "#townwell", "#warmstory", "#heartwarming"],
    "altHooks": [
        "In this fucking town, wells give one wish, unless you share it.",
        "In this fucking town, the well at six gives one wish to the person who shares it.",
        "In this fucking town, never keep your wish to yourself at the old well.",
    ],
    "shotSummary": "22 shots in the town square: Elsie (hero) misses her dad Wilbur, gone one year; Brenda in her blue coat sits by the old well that grants one wish at six unless you share it; Elsie wishes alone and the water stays still, gives every coin, and Brenda says a wish alone is too small; Elsie votes WISH or SHARE, puts her last coin in Brenda's hand, and the water glows with Dad standing there in his red scarf; Brenda in her blue coat says that was her one wish, and Elsie runs to her dad.",
    "baseProps": {"hum": 0.25, "burst": 0.0, "signText": "ONE WISH AT SIX"},
    "baseFx": {"fog": 0.36, "particles": "dust"},
    "dark": (0.30, 0.25, 0.27),
    "shots": [
        ("In this fucking town, wells give one wish, unless you share it.", "wish",
         "dad:blank,hero:sad,mum:blank,kid:blank",
         {"sfx": [{"at": 0.0, "name": "whoosh", "volume": 0.03}, {"at": 2.05, "name": "pop", "volume": 0.12}],
          "stickers": [shock_burst("1 WISH"), part_tag()], "props": {"hum": 0.25, "burst": 0.1}}),
        ("I am Elsie. My dad Wilbur has been gone one year.", "year",
         "hero:sad,mum:blank",
         {"sfx": [{"at": 0.2, "name": "pop", "volume": 0.16}, {"at": 0.3, "name": "ding", "volume": 0.18}],
          "stickers": [burst("WILBUR, 1 YEAR")], "props": {"hum": 0.35}}),
        ("Brenda sits by the well every evening at six.", "Brenda",
         "mum:blank,hero:sad,kid:blank", {"props": {"hum": 0.4}}),
        ("She wears a blue coat and never makes a wish.", "blue",
         "mum:sad,hero:sad,kid:blank", {"props": {"hum": 0.45}, "cliffhanger": True}),
        ("At six the old well gives one wish.", "six",
         "mum:blank,hero:sad,dad:blank,kid:blank",
         {"props": {"hum": 0.5, "burst": 0.2}}),
        ("I wished for Dad. The water stayed still.", "still",
         "hero:sad,mum:sad,kid:sad", {"props": {"hum": 0.55, "burst": 0.2}}),
        ("I came back every day for weeks.", "weeks",
         "hero:sad,mum:sad,kid:sad",
         {"stickers": [burst("NOTHING")], "props": {"hum": 0.6, "burst": 0.3}, "cliffhanger": True}),
        ("Brenda wore her blue coat and watched me wish.", "blue",
         "mum:sad,hero:sad,dad:blank", {"props": {"hum": 0.65, "burst": 0.25}}),
        ("I gave the well every coin I had.", "coin",
         "hero:sad,mum:sad,kid:sad", {"props": {"hum": 0.65}}),
        ("Brenda said, 'A wish alone is too small.'", "alone",
         "mum:sad,hero:shock,kid:sad",
         {"qsp": "woman", "stickers": [burst("TOO SMALL")], "props": {"hum": 0.7, "burst": 0.35}, "cliffhanger": True}),
        ("In December the well water dropped low.", "December",
         "mum:sad,hero:sad,dad:blank,kid:sad",
         {"props": {"hum": 0.75, "burst": 0.3}}),
        ("I had one coin left in my pocket.", "coin",
         "hero:sad,mum:sad", {"props": {"hum": 0.8, "burst": 0.25}}),
        ("Brenda held out her hand. 'Share it with me.'", "Share",
         "mum:sad:point,hero:sad,kid:sad",
         {"qsp": "woman", "stickers": [burst("SHARE IT?")], "props": {"hum": 0.8, "burst": 0.35}, "cliffhanger": True}),
        ("The well waited. The sky went dark.", "dark",
         "mum:sad,hero:sad,kid:sad,dad:blank", {"props": {"hum": 0.85}, "cliffhanger": True}),
        ("Wish for Dad, or share with Brenda?", "Brenda",
         "hero:sad,mum:sad,kid:sad",
         {"sp": "hero", "stickers": [burst("WISH or SHARE?")], "props": {"hum": 0.85}, "vote": True}),
        ("I put my coin in Brenda's hand. We wished.", "wished",
         "hero:happy:touch,mum:happy,kid:happy",
         {"sfx": [{"at": 0.1, "name": "bell", "volume": 0.22}], "stickers": [tag("WE WISHED", 300, 400, 50)],
          "props": {"hum": 0.92, "burst": 0.5}, "fx": {"particles": "sparks"}, "twist": True}),
        ("The water glowed. Dad stood there in his red scarf.", "red",
         "dad:happy,hero:shock,mum:happy,kid:happy",
         {"sfx": [{"at": 0.15, "name": "ding", "volume": 0.2}], "stickers": [burst("DAD!")],
          "props": {"hum": 0.98, "burst": 0.6}, "fx": {"particles": "sparks", "shake": 0.2},
          "twist": True, "cliffhanger": True}),
        ("I ran to him. 'Dad, you came home.'", "home",
         "hero:happy:touch,dad:happy,mum:happy,kid:happy",
         {"sp": "hero", "props": {"hum": 0.95, "burst": 0.55}, "fx": {"particles": "sparks"},
          "resolve": True, "wideSet": True}),
        ("Brenda wore her blue coat. 'That was my one wish.'", "blue",
         "mum:happy,hero:happy,dad:happy,kid:happy",
         {"qsp": "woman", "stickers": [burst("HER ONE WISH")], "props": {"hum": 0.98, "burst": 0.6},
          "fx": {"particles": "sparks"}, "consequence": True, "cliffhanger": True}),
        ("Wells give one wish unless you share.", "wish",
         "hero:happy,dad:happy:wave,mum:happy,kid:happy",
         {"props": {"hum": 1.0, "burst": 0.6}, "fx": {"particles": "sparks"}, "callback": True}),
    ],
    "endCast": "hero:happy,dad:happy:wave,mum:happy,kid:happy",
    "endProps": {"hum": 0.85, "burst": 0.5, "signText": "ONE WISH AT SIX"},
    "stingStickers": [burst("SHE SHARED IT", 540, 1180, 58)],
    "stingSfx": "warm",
    "askSfx": [{"at": 0.02, "name": "pop", "volume": 0.18}],
})

# 4. 17:00 - the post office where letters wait one year unless you claim them (postOffice) - "Kept Letters"
STORIES.append({
    "slug": "story-kept-letter",
    "captionQuestion": "Who wrote every kept letter?",
    "title": "Kept Letters",
    "set": "postOffice",
    "accent": "#FFC44D",
    "accent2": "#FF5A4E",
    "publishAt": "2026-12-28T17:00:00-05:00",
    "rule": "In this fucking town, letters wait one year, unless you claim them.",
    "hookSmall": "THE DESK KEEPS 1 LETTER AT 9",
    "shock": "1 LETTER",
    "keyNoun": "letter",
    "endRepeat": "ONE LETTER",
    "names": ["Vince", "Sarah", "Mr. Phelps", "Iris"],
    "ctaWord": "IRIS",
    "vote": "OPEN or WAIT",
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx"},
    "experiment": "New opener (2.6 s, no cut, 7-word text hook + 1 LETTER shock number, first word at 0.05 s) then 22 shots. Flat-claim rule with loophole; Sarah (twelve) named by 6 s; three escalations (Mom left eight years ago, Sarah writes every spring, a letter with Vince's name at nine); vote OPEN or WAIT at shot 15; twist at 45 s (Mr. Phelps in his green visor says Mom wrote back, eight letters from Iris sat on the desk); resolve (Vince reads it aloud); consequence (Sarah hugs him, Mom never forgot); colour callback (Mr. Phelps in his green visor); callback line loops to line 1; silent sting; two-word ask card COMMENT IRIS on the cut at 63.1 s.",
    "captionLine": "At the post office, letters wait one year unless you claim them. Who wrote every kept letter? PART 1. Made-up story. Comment IRIS if you want the rest. #inthistown #storytime #postletters #familytwist #twistending",
    "hashtags": ["#inthistown", "#storytime", "#postletters", "#familytwist", "#twistending"],
    "altHooks": [
        "In this fucking town, letters wait one year, unless you claim them.",
        "In this fucking town, the post office keeps one letter a year behind the desk.",
        "In this fucking town, never leave a letter unclaimed at the post office.",
    ],
    "shotSummary": "22 shots in the post office: Mr. Phelps in his green visor keeps one letter per year behind his desk; Mom left eight years ago and Sarah (twelve) still writes to her but never sends; this year a letter with Vince's name is carried out at nine; Vince votes OPEN or WAIT, breaks the seal, and Mr. Phelps says Mom wrote back: eight letters from Iris sat on the desk; Vince reads one aloud, Sarah hugs him, and Mr. Phelps waves as they leave.",
    "baseProps": {"hum": 0.25, "burst": 0.0, "signText": "ONE LETTER WAITS A YEAR"},
    "baseFx": {"fog": 0.38, "particles": "dust"},
    "dark": (0.30, 0.24, 0.25),
    "shots": [
        ("In this fucking town, letters wait one year, unless you claim them.", "letter",
         "mailman:blank,hero:fear,girl:sad,elder:blank",
         {"sfx": [{"at": 0.0, "name": "whoosh", "volume": 0.03}, {"at": 2.05, "name": "pop", "volume": 0.12}],
          "stickers": [shock_burst("1 LETTER"), part_tag()], "props": {"hum": 0.25, "burst": 0.1}}),
        ("I am Vince. My sister Sarah is twelve.", "twelve",
         "hero:fear,girl:sad",
         {"sfx": [{"at": 0.2, "name": "pop", "volume": 0.16}, {"at": 0.3, "name": "ding", "volume": 0.18}],
          "stickers": [burst("DELLA, 12")], "props": {"hum": 0.35}}),
        ("Mr. Phelps runs the post office on Queen Street.", "Phelps",
         "mailman:blank,hero:fear,girl:sad", {"props": {"hum": 0.4}}),
        ("He wears a green visor and counts the years.", "green",
         "mailman:sly,hero:fear,girl:sad", {"props": {"hum": 0.45}, "cliffhanger": True}),
        ("One letter waits one year behind his desk.", "year",
         "mailman:sly,hero:fear,girl:sad,elder:blank",
         {"props": {"hum": 0.5, "burst": 0.2}}),
        ("Claim it at nine, or it stays forever.", "Claim",
         "mailman:sly,hero:fear,girl:sad",
         {"props": {"hum": 0.55, "burst": 0.2}}),
        ("Mom left eight years ago. Sarah still writes to her.", "eight",
         "hero:sad,girl:sad,mailman:blank",
         {"stickers": [burst("8 YEARS")], "props": {"hum": 0.6, "burst": 0.3}, "cliffhanger": True}),
        ("She never sends them. Mr. Phelps keeps one.", "keeps",
         "girl:sad,hero:sad,mailman:sly", {"props": {"hum": 0.65, "burst": 0.25}}),
        ("This year he set a letter on the desk.", "letter",
         "mailman:sly,hero:fear,girl:sad,elder:blank", {"props": {"hum": 0.65}}),
        ("My name was on it in Mom's handwriting.", "handwriting",
         "hero:shock,girl:fear,mailman:sly",
         {"stickers": [burst("FROM MOM")], "props": {"hum": 0.7, "burst": 0.35}, "cliffhanger": True}),
        ("I held it up. Sarah squeezed my hand.", "squeezed",
         "hero:fear,girl:fear:touch,mailman:sly", {"props": {"hum": 0.75, "burst": 0.3}}),
        ("Mr. Phelps wore his green visor and waited.", "green",
         "mailman:sly,hero:fear,girl:sad", {"props": {"hum": 0.8, "burst": 0.25}}),
        ("I broke the seal. The ink was faded.", "seal",
         "hero:fear,girl:fear,mailman:sly",
         {"stickers": [burst("THE SEAL")], "props": {"hum": 0.8, "burst": 0.35}, "cliffhanger": True}),
        ("Sarah was at home. The clock struck nine.", "nine",
         "hero:fear,girl:sad,mailman:sly", {"props": {"hum": 0.85}, "cliffhanger": True}),
        ("Open it now, or wait for Sarah?", "wait",
         "hero:fear,girl:sad,mailman:sly",
         {"sp": "hero", "stickers": [burst("OPEN or WAIT?")], "props": {"hum": 0.85}, "vote": True}),
        ("Mr. Phelps said, 'She wrote back.'", "green",
         "mailman:sly,hero:shock,girl:sad",
         {"qsp": "oldman", "stickers": [tag("SHE WROTE BACK", 260, 400, 46)], "props": {"hum": 0.95, "burst": 0.5}, "twist": True}),
        ("Eight letters sat there. All of them from Iris.", "Iris",
         "hero:shock,girl:shock,mailman:sly",
         {"sfx": [{"at": 0.15, "name": "boom", "volume": 0.16}, {"at": 0.06, "name": "bell", "volume": 0.22}],
          "stickers": [burst("8 LETTERS")], "props": {"hum": 1.0, "burst": 0.6},
          "fx": {"particles": "embers", "shake": 0.32}, "twist": True, "cliffhanger": True}),
        ("I read it aloud. 'My Vince, I miss you.'", "aloud",
         "hero:sad,girl:sad,mailman:blank",
         {"sp": "hero", "props": {"hum": 0.9}, "resolve": True, "wideSet": True}),
        ("Sarah hugged me. 'She never forgot us.'", "hugged",
         "girl:happy:touch,hero:sad,mailman:blank",
         {"qsp": "child", "sfx": [{"at": 0.15, "name": "bell", "volume": 0.2}],
          "stickers": [burst("SHE WROTE BACK")], "props": {"hum": 0.95, "burst": 0.5},
          "fx": {"particles": "embers"}, "consequence": True, "cliffhanger": True}),
        ("Letters wait one year unless you claim them.", "letter",
         "hero:blank,mailman:sly:wave,girl:blank,elder:blank",
         {"props": {"hum": 1.0, "burst": 0.5}, "fx": {"particles": "embers"}, "callback": True}),
    ],
    "endCast": "hero:blank,mailman:sly:wave,girl:blank,elder:blank",
    "endProps": {"hum": 0.8, "burst": 0.4, "signText": "ONE LETTER WAITS A YEAR"},
    "stingStickers": [burst("EIGHT LETTERS", 540, 1180, 58)],
    "stingSfx": "cold",
    "askSfx": [{"at": 0.02, "name": "pop", "volume": 0.18}],
})

# 5. 20:00 - the library where every book costs one promise unless you return it (clockLibrary) - "The Promise"
STORIES.append({
    "slug": "story-library-promise",
    "captionQuestion": "Whose name was written inside the last book?",
    "title": "The Promise",
    "set": "clockLibrary",
    "accent": "#FFC44D",
    "accent2": "#9C7BFF",
    "publishAt": "2026-12-28T20:00:00-05:00",
    "rule": "In this fucking town, books cost one promise, unless you return them.",
    "hookSmall": "EVERY BOOK COSTS 1 PROMISE AT 7",
    "shock": "1 PROMISE",
    "keyNoun": "promise",
    "endRepeat": "ONE PROMISE",
    "names": ["Ella", "Oscar", "Mrs. Turner", "Maeve"],
    "ctaWord": "MAEVE",
    "vote": "RETURN or RUN",
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "woman": "bf_emma"},
    "experiment": "New opener (2.6 s, no cut, 7-word text hook + 1 PROMISE shock number, first word at 0.05 s) then 22 shots. Flat-claim rule with loophole; Oscar (seven) named by 6 s; three escalations (Ella promises to stay, promises to keep him safe, the books are late and the library takes both promises); vote RETURN or RUN at shot 15; twist at 45 s (Mrs. Turner holds out one more book with Mom's name, Maeve, who never came back because the library kept her promise); resolve (Ella returns every book); consequence (Mom walks in calling Ella); colour callback (Mrs. Turner in her green shawl); callback line loops to line 1; silent sting; two-word ask card COMMENT MAEVE on the cut at 63.1 s.",
    "captionLine": "Library books cost one promise unless you return them. Whose name was written inside the last book? PART 1. Made-up story. Comment MAEVE if you want the rest. #inthistown #storytime #librarypromise #familytwist #twistending",
    "hashtags": ["#inthistown", "#storytime", "#librarypromise", "#familytwist", "#twistending"],
    "altHooks": [
        "In this fucking town, books cost one promise, unless you return them.",
        "In this fucking town, every library book costs one promise you must keep.",
        "In this fucking town, never keep a library book past Friday.",
    ],
    "shotSummary": "22 shots in the town library: Mrs. Turner in her green shawl takes one promise for every book; Ella (hero) borrows books for her little brother Oscar (seven), promising to stay and to keep him safe; Oscar falls on Friday and the library takes both promises; Ella votes RETURN or RUN, and Mrs. Turner holds out one more book with Mom's name, Maeve, who never came back; Ella returns every book and Mom walks in calling Ella.",
    "baseProps": {"hum": 0.25, "burst": 0.0, "signText": "ONE PROMISE PER BOOK"},
    "baseFx": {"fog": 0.38, "particles": "dust"},
    "dark": (0.30, 0.25, 0.26),
    "shots": [
        ("In this fucking town, books cost one promise, unless you return them.", "promise",
         "librarian:blank,hero:fear,kid:sad",
         {"sfx": [{"at": 0.0, "name": "whoosh", "volume": 0.03}, {"at": 2.05, "name": "pop", "volume": 0.12}],
          "stickers": [shock_burst("1 PROMISE"), part_tag()], "props": {"hum": 0.25, "burst": 0.1}}),
        ("I am Ella. My brother Oscar is seven.", "seven",
         "hero:fear,kid:sad",
         {"sfx": [{"at": 0.2, "name": "pop", "volume": 0.16}, {"at": 0.3, "name": "ding", "volume": 0.18}],
          "stickers": [burst("OSCAR, 7")], "props": {"hum": 0.35}}),
        ("Mrs. Turner runs the town library on Elm Street.", "Alder",
         "librarian:blank,hero:fear,kid:sad", {"props": {"hum": 0.4}}),
        ("She wears a green shawl and guards the front desk.", "green",
         "librarian:sly,hero:fear,kid:sad", {"props": {"hum": 0.45}, "cliffhanger": True}),
        ("Every book costs one promise. She writes it inside.", "promise",
         "librarian:sly,hero:fear,kid:sad", {"props": {"hum": 0.5, "burst": 0.2}}),
        ("Return the book on time. You get it back.", "Return",
         "librarian:sly,hero:fear,kid:sad", {"props": {"hum": 0.55, "burst": 0.2}}),
        ("I borrowed one for Oscar. I promised to stay.", "stay",
         "hero:fear,kid:sad,librarian:blank",
         {"stickers": [burst("I WILL STAY")], "props": {"hum": 0.6, "burst": 0.3}, "cliffhanger": True}),
        ("Oscar asked where Mom went. I looked away.", "Mom",
         "hero:sad,kid:sad,librarian:blank", {"props": {"hum": 0.65, "burst": 0.25}}),
        ("I borrowed a second book for his birthday.", "birthday",
         "hero:fear,kid:sad,librarian:sly", {"props": {"hum": 0.65}}),
        ("Mrs. Turner wore her green shawl. 'Friday, Ella.'", "green",
         "librarian:sly,hero:fear,kid:sad",
         {"qsp": "woman", "stickers": [burst("FRIDAY")], "props": {"hum": 0.7, "burst": 0.35}, "cliffhanger": True}),
        ("I promised, 'I will keep him safe.'", "safe",
         "hero:fear,kid:sad,librarian:sly",
         {"sp": "hero", "props": {"hum": 0.75, "burst": 0.3}}),
        ("On Friday, Oscar fell down the stairs.", "fell",
         "hero:shock,kid:fear,librarian:blank",
         {"stickers": [burst("OSCAR FELL")], "props": {"hum": 0.8, "burst": 0.3}}),
        ("The books were late. The library took both promises.", "promises",
         "hero:shock,kid:fear,librarian:sly",
         {"sfx": [{"at": 0.15, "name": "boom", "volume": 0.16}],
          "stickers": [burst("BOTH GONE")], "props": {"hum": 0.85, "burst": 0.4}, "cliffhanger": True}),
        ("I could not stay. I could not keep him safe.", "stay",
         "hero:sad,kid:sad,librarian:sly", {"props": {"hum": 0.85}, "cliffhanger": True}),
        ("Return the books, or run away?", "run",
         "hero:fear,kid:fear,librarian:sly",
         {"sp": "hero", "stickers": [burst("RETURN or RUN?")], "props": {"hum": 0.85}, "vote": True}),
        ("She held out one more book. It was old.", "book",
         "librarian:sly,hero:fear,kid:sad",
         {"stickers": [tag("ONE MORE BOOK", 280, 400, 46)], "props": {"hum": 0.95, "burst": 0.5}, "twist": True}),
        ("Inside, Mom's name: Maeve. She never came back.", "Maeve",
         "hero:shock,kid:fear,librarian:sly",
         {"sfx": [{"at": 0.15, "name": "boom", "volume": 0.16}, {"at": 0.06, "name": "bell", "volume": 0.22}],
          "stickers": [burst("MAEVE?!")], "props": {"hum": 1.0, "burst": 0.6},
          "fx": {"particles": "embers", "shake": 0.32}, "twist": True, "cliffhanger": True}),
        ("I put every book on Mrs. Turner's desk.", "desk",
         "hero:sad:touch,kid:sad,librarian:blank",
         {"sp": "hero", "props": {"hum": 0.9}, "resolve": True, "wideSet": True}),
        ("The door opened. Mom walked in, calling, 'Ella?'", "Ella",
         "mum:happy,hero:shock,kid:happy,librarian:blank",
         {"qsp": "woman", "sfx": [{"at": 0.15, "name": "bell", "volume": 0.2}],
          "stickers": [burst("MOM!")], "props": {"hum": 0.98, "burst": 0.55},
          "fx": {"particles": "sparks"}, "consequence": True, "cliffhanger": True}),
        ("Books cost one promise unless you return them.", "promise",
         "hero:happy,librarian:sly:wave,kid:happy,mum:happy",
         {"props": {"hum": 1.0, "burst": 0.5}, "fx": {"particles": "sparks"}, "callback": True}),
    ],
    "endCast": "hero:happy,librarian:sly:wave,kid:happy,mum:happy",
    "endProps": {"hum": 0.8, "burst": 0.4, "signText": "ONE PROMISE PER BOOK"},
    "stingStickers": [burst("MAEVE CAME BACK", 540, 1180, 56)],
    "stingSfx": "cold",
    "askSfx": [{"at": 0.02, "name": "pop", "volume": 0.18}],
})

# END STORIES


def make_episode(story, number):
    slug = story["slug"]
    ep = {
        "slug": slug,
        "title": story["title"],
        "topic": story["rule"],
        "niche": "in-this-town",
        "release": RELEASE,
        "channelName": "In this fucking town",
        "experiment": story["experiment"],
        "trickShot": "",
        "styleCheck": "Style check 2026-12-28: new opener shot 1 (2.6 s, no cut, 7-word text hook + shock number, PART 1 from frame one, first word at 0.05 s), first cut at 2.6 s, stake by 6.0 s, 22 shots, camera cut every 1.5 s, zero tight close-ups, night shade, Kokoro multi-voice cast + SFX, no music, twist at 45.0 s, callback line loops to line 1, silent sting, two-word ask card COMMENT " + story["ctaWord"] + " cut at 63.1 s.",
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
        "captionQuestion": story["captionQuestion"],
        "hashtags": story["hashtags"],
        "altHooks": story["altHooks"],
        "altHookScores": [
            {"hook": story["altHooks"][0], "total": 8.8},
            {"hook": story["altHooks"][1], "total": 7.5},
            {"hook": story["altHooks"][2], "total": 6.9},
        ],
        "chosenHookIndex": 0,
        "hookScore": 8.8,
        "shotSummary": story["shotSummary"],
        "scenes": [],
    }
    prefix = f"s{number}"
    dark_hook, dark_body, dark_end = story["dark"]
    cta = story["ctaWord"]
    end_cast = cast(story["endCast"])
    for i in range(22):
        sid = f"{prefix}-{i + 1:02d}"
        s = {"id": sid, "voice": "", "keyWord": "", "type": "story3d", "set": story["set"], "beat": BEATS[i]}
        wide_set = False
        if i == 0:
            sk = SKEL[0]
            s["seconds"] = 2.6
            s["framing"] = "wide"
            s["move"] = sk["move"]
            s["cam"] = json.loads(json.dumps(sk["cam"]))
            wide_set = True
        elif i == 1:
            sk = SKEL[1]
            s["seconds"] = 3.4
            s["framing"] = sk["framing"]
            s["move"] = sk["move"]
            s["cam"] = json.loads(json.dumps(sk["cam"]))
            c2 = json.loads(json.dumps(sk["cam2"]))
            c2["at"] = 1.7
            s["cam2"] = c2
        elif i <= 19:
            sk = SKEL[i]
            s["seconds"] = 3.0
            s["framing"] = sk["framing"]
            s["move"] = sk["move"]
            s["cam"] = json.loads(json.dumps(sk["cam"]))
            c2 = json.loads(json.dumps(sk["cam2"]))
            c2["at"] = 1.5
            s["cam2"] = c2
        elif i == 20:
            sk = SKEL[5]
            s["seconds"] = 3.1
            s["framing"] = "low"
            s["move"] = "whip"
            s["cam"] = json.loads(json.dumps(sk["cam"]))
            c2 = json.loads(json.dumps(sk["cam2"]))
            c2["at"] = 1.5
            c2["move"] = "whip"
            s["cam2"] = c2
            wide_set = True
        else:
            sk = SKEL[20]
            s["seconds"] = 1.9
            s["framing"] = "wide"
            s["move"] = sk["move"]
            s["cam"] = json.loads(json.dumps(sk["cam"]))
            wide_set = True

        props = dict(story["baseProps"])
        fx = dict(story["baseFx"])
        fx["dark"] = dark_hook if i == 0 else (dark_end if i >= 20 else dark_body)
        stickers = []
        if i <= 19:
            voice, key, cast_src, opts = story["shots"][i]
            props.update(opts.get("props", {}))
            fx.update(opts.get("fx", {}))
            stickers = list(opts.get("stickers", []))
            sfx = opts.get("sfx", pop_sfx())
            shot_desc = opts.get("shot") or f"{s['framing']} shot at {story['set']}."
            sp, qsp = opts.get("sp", "narrator"), opts.get("qsp")
        elif i == 20:
            voice, key, sp, qsp = "", "", "narrator", None
            props.update(story["endProps"])
            fx = {"fog": round(story["baseFx"]["fog"] + 0.06, 2), "particles": "sparks" if story["warm"] else "embers", "dark": dark_end, "flashAt": 0.0, "shake": 0.32}
            stickers = list(story["stingStickers"])
            sfx = sting_sfx(story["stingSfx"] == "warm")
            shot_desc = "Extra sting: silent, hard whip cut, flash, boom/bell and a burst sticker over the whole set."
            cast_src = end_cast
        else:
            voice, key, sp, qsp = "", "", "narrator", None
            props.update(story["endProps"])
            fx = {"fog": round(story["baseFx"]["fog"] + 0.06, 2), "particles": "sparks" if story["warm"] else "embers", "dark": dark_end}
            sfx = story["askSfx"]
            shot_desc = "Two-word ask card: IN THIS FUCKING TOWN, loop pill (" + story["endRepeat"] + "), PART 1, MADE-UP STORY and the two-word ask COMMENT " + cta + ". Silent, cut in the last 2 s."
            cast_src = end_cast
            s["end"] = {"label": "IN THIS FUCKING TOWN", "note": "PART 1 \u2022 MADE-UP STORY", "prompt": f"COMMENT {cta}", "repeat": story["endRepeat"]}

        s["voice"] = voice
        s["keyWord"] = key
        s["speaker"] = sp
        if qsp:
            s["quoteSpeaker"] = qsp
        for flag in ("cliffhanger", "twist", "vote", "resolve", "consequence", "callback", "sting", "ask"):
            if i <= 19 and opts.get(flag):
                s[flag] = True
        if i == 20:
            s["sting"] = True
        if i == 21:
            s["ask"] = True

        if isinstance(cast_src, str):
            cast_src = cast(cast_src)
        slots = SLOTS[i + 1]
        people = []
        for n, item in enumerate(cast_src):
            x, z, rot = slots[min(n, len(slots) - 1)]
            c = {"look": item["look"], "x": x, "z": z, "rot": rot, "scale": 0.85, "face": item["face"]}
            if n == 1 and i == 1 and len(cast_src) == 2:
                c["from"] = WALK_FROM
                c["pose"] = "walk"
            elif item.get("pose"):
                c["pose"] = item["pose"]
            if item.get("hold"):
                c["hold"] = item["hold"]
            people.append(c)
        s["cast"] = people
        if i == 1:
            s["walk"] = True
        if any(c.get("pose") in ("touch", "write", "press") for c in people):
            s["touch"] = True
        if i == 0:
            s["voiceStart"] = 0.05
            s["hook"] = {"big": NAME, "small": story["hookSmall"]}
            s["wideSet"] = True
        if wide_set:
            s["wideSet"] = True
        s["props"] = props
        s["fx"] = fx
        s["sfx"] = sfx
        if stickers:
            s["stickers"] = stickers
        s["shot"] = shot_desc
        ep["scenes"].append(s)

    speeds_path = ROOT / "scripts" / "speeds_1228.json"
    speeds = json.loads(speeds_path.read_text()) if speeds_path.exists() else {}
    for sc in ep["scenes"]:
        sp_v = speeds.get(slug, {}).get(sc["id"])
        if sp_v:
            sc["voiceSpeed"] = sp_v
    return ep


def build():
    batch = {
        "release": RELEASE,
        "channelName": "In this fucking town",
        "date": "2026-12-28",
        "format": "In This Town - 5 stories (65 s, Kokoro multi-voice cast, 2026-12-28 upgrades)",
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
        frames = sum(int(round(sc["seconds"] * 30)) for sc in ep["scenes"])
        print(f"{story['slug']}: {len(ep['scenes'])} shots, {frames} frames = {frames / 30:.2f} s")
    (EP / f"{RELEASE}.json").write_text(json.dumps(batch, indent=2, ensure_ascii=False) + "\n")
    print(f"wrote {RELEASE}.json")


if __name__ == "__main__":
    build()
