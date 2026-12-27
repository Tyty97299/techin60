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
RELEASE = "batch-2026-12-27"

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

# 1. 08:00 - the diner that charges nine dollars unless you clean (candleDiner) - "The Tab"
STORIES.append({
    "slug": "story-diner-tab",
    "captionQuestion": "Whose name did Gail wipe clean?",
    "title": "The Tab",
    "set": "candleDiner",
    "accent": "#FFC44D",
    "accent2": "#FF4B3E",
    "publishAt": "2026-12-27T08:00:00-05:00",
    "rule": "In this fucking town, you pay nine dollars unless you clean.",
    "hookSmall": "PAY $9 OR WASH ALL THE PLATES",
    "shock": "$9",
    "keyNoun": "nine dollars",
    "endRepeat": "NINE DOLLARS",
    "names": ["Gail", "Hattie", "Doris", "Mr. Carter"],
    "ctaWord": "HATTIE",
    "vote": "PAY or WASH",
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "woman": "bf_emma", "oldman": "am_onyx"},
    "experiment": "New opener (2.6 s, no cut, 7-word text hook + $9 shock number, first word at 0.05 s) then 22 shots. Flat-claim rule with loophole; Hattie (nine) and the counter by 6 s; three escalations (nine dollars, eighteen dollars, fifty plates); vote PAY or WASH at shot 15; twist at 45 s (the plate says HATTIE, one wipe and Gail forgets her); story resolves (Hattie walks out free); colour callback (Doris in her blue apron); callback line loops to line 1; silent sting; two-word ask card COMMENT HATTIE on the cut at 63.1 s.",
    "captionLine": "A diner charges nine dollars unless you clean one plate. Whose name did Gail wipe clean? PART 1. Made-up story. Comment HATTIE if you want the rest.",
    "hashtags": ["#inthistown", "#storytime", "#dinertown", "#familytwist", "#twistending"],
    "altHooks": [
        "In this fucking town, you pay nine dollars unless you clean.",
        "In this fucking town, the diner charges nine dollars or one clean plate.",
        "In this fucking town, never wipe a name off a diner plate.",
    ],
    "shotSummary": "22 shots in the all-night diner: Gail (hero) and her little sister Hattie (nine) eat at Doris's diner, where the bill is nine dollars or one shift washing plates; Mr. Carter forgot his own name at the sink last week; Hattie runs up eighteen dollars; Gail takes the shift; fifty plates wait, each with a name; Gail votes PAY or WASH, washes the plate that says HATTIE, forgets her sister, and Hattie walks out free while Doris in her blue apron asks 'Who, dear?'.",
    "baseProps": {"hum": 0.25, "burst": 0.0, "signText": "PAY $9 OR CLEAN"},
    "baseFx": {"fog": 0.38, "particles": "dust"},
    "dark": (0.30, 0.25, 0.24),
    "shots": [
        ("In this fucking town, you pay nine dollars unless you clean.", "nine",
         "waitress:blank,hero:fear,kid:sad,elder:blank",
         {"sfx": [{"at": 0.0, "name": "whoosh", "volume": 0.03}, {"at": 2.05, "name": "pop", "volume": 0.12}],
          "stickers": [shock_burst("$9"), part_tag()], "props": {"hum": 0.25, "burst": 0.1}}),
        ("I am Gail. My sister Hattie is nine.", "nine",
         "hero:fear,kid:sad",
         {"sfx": [{"at": 0.2, "name": "pop", "volume": 0.16}, {"at": 0.3, "name": "ding", "volume": 0.18}],
          "stickers": [burst("HATTIE, 9")], "props": {"hum": 0.35}}),
        ("Doris runs the diner on Mill Street.", "Doris",
         "waitress:blank,hero:fear,kid:sad,elder:blank", {"props": {"hum": 0.4}}),
        ("She wears a blue apron and never writes bills.", "blue",
         "waitress:sly,hero:fear,kid:sad",
         {"props": {"hum": 0.45}, "cliffhanger": True}),
        ("Nine bucks buys one plate of eggs.", "Nine",
         "waitress:blank,hero:fear,kid:sad",
         {"props": {"hum": 0.5, "burst": 0.2}}),
        ("If you cannot pay, you wash the plates.", "wash",
         "waitress:sly,hero:fear,kid:sad,elder:fear",
         {"props": {"hum": 0.55, "burst": 0.2}}),
        ("Last week Mr. Carter forgot his name at the sink.", "sink",
         "elder:fear,waitress:sly,hero:fear,kid:sad",
         {"stickers": [burst("FORGOT!")], "props": {"hum": 0.6, "burst": 0.3}, "cliffhanger": True}),
        ("Tonight my sister ate two plates. That is eighteen bucks.", "eighteen",
         "hero:fear,kid:happy,waitress:blank",
         {"props": {"hum": 0.65, "burst": 0.25}}),
        ("I had three dollars in my pocket.", "three",
         "hero:fear,kid:sad,waitress:sly",
         {"props": {"hum": 0.65}}),
        ("Doris smiled. 'Then the little one cleans.'", "cleans",
         "waitress:sly,hero:shock,kid:fear",
         {"qsp": "woman", "stickers": [burst("HATTIE CLEANS?!")], "props": {"hum": 0.7, "burst": 0.35}, "cliffhanger": True}),
        ("I stood up. I will clean. My sister goes home.", "sister",
         "hero:fear,waitress:sly,kid:fear",
         {"sp": "hero", "props": {"hum": 0.75, "burst": 0.3}}),
        ("Doris put one warm plate into my hands.", "plate",
         "hero:fear:touch,waitress:sly,kid:fear",
         {"props": {"hum": 0.8, "burst": 0.25}}),
        ("Doris pointed at the sink. Fifty plates waited.", "Fifty",
         "waitress:sly:point,hero:fear,kid:fear,elder:fear",
         {"stickers": [burst("50 PLATES")], "props": {"hum": 0.8, "burst": 0.35}, "cliffhanger": True}),
        ("On every plate was a name I knew.", "name",
         "hero:fear,waitress:sly,kid:sad,elder:sad",
         {"props": {"hum": 0.85}, "cliffhanger": True}),
        ("Pay nine bucks, or wash them all?", "wash",
         "hero:fear,kid:fear,waitress:sly",
         {"sp": "hero", "stickers": [burst("PAY or WASH?")], "props": {"hum": 0.85}, "vote": True}),
        ("Hattie's name was on the plate.", "Hattie",
         "hero:shock,kid:fear,waitress:sly",
         {"sfx": [{"at": 0.2, "name": "click", "volume": 0.18}], "stickers": [tag("HATTIE?!", 300, 400, 50)],
          "props": {"hum": 0.95, "burst": 0.5}, "twist": True}),
        ("One wipe. I forgot who Hattie was.", "forgot",
         "hero:shock,kid:fear,waitress:sly,elder:fear",
         {"sfx": [{"at": 0.1, "name": "boom", "volume": 0.16}], "stickers": [burst("ONE WIPE")],
          "props": {"hum": 1.0, "burst": 0.6}, "fx": {"particles": "embers", "shake": 0.35},
          "twist": True, "cliffhanger": True}),
        ("Hattie walked out. Her bill was gone.", "gone",
         "hero:blank,kid:happy:wave,waitress:sly,elder:sad",
         {"props": {"hum": 0.9}, "resolve": True, "wideSet": True}),
        ("Doris wore her blue apron and frowned. 'Who, dear?'", "blue",
         "waitress:sly,hero:blank,kid:blank,elder:blank",
         {"qsp": "woman", "stickers": [burst("WHO?")], "props": {"hum": 0.95, "burst": 0.5},
          "fx": {"particles": "embers"}, "consequence": True, "cliffhanger": True}),
        ("You pay nine dollars unless you clean.", "clean",
         "hero:blank,waitress:sly:wave,kid:blank,elder:blank",
         {"props": {"hum": 1.0, "burst": 0.5}, "fx": {"particles": "embers"}, "callback": True}),
    ],
    "endCast": "hero:blank,waitress:sly:wave,kid:blank,elder:blank",
    "endProps": {"hum": 0.8, "burst": 0.4, "signText": "PAY $9 OR CLEAN"},
    "stingStickers": [burst("WHO WAS SHE?", 540, 1180, 58)],
    "stingSfx": "cold",
    "askSfx": [{"at": 0.02, "name": "pop", "volume": 0.18}],
})

# 2. 11:00 - the town gate that costs one name unless you swap (doorHall) - "The Gate"
STORIES.append({
    "slug": "story-town-gate",
    "captionQuestion": "Who forgot Jonas at the gate?",
    "title": "The Gate",
    "set": "doorHall",
    "accent": "#FFB84D",
    "accent2": "#3FA7FF",
    "publishAt": "2026-12-27T11:00:00-05:00",
    "rule": "In this fucking town, the gate costs one name. Unless you swap.",
    "hookSmall": "THE GATE TAKES 1 NAME AT 9",
    "shock": "1 NAME",
    "keyNoun": "name",
    "endRepeat": "ONE NAME",
    "names": ["Jonas", "Cal", "Marcel", "Dale"],
    "ctaWord": "CAL",
    "vote": "CAL or SWAP",
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx"},
    "experiment": "New opener (2.6 s, no cut, 7-word text hook + 1 NAME shock number, first word at 0.05 s) then 22 shots. Flat-claim rule with loophole; Cal (seven) named by 6 s; three escalations (nine dollars... no: Dale is refused, the boy waits, write the name); vote CAL or SWAP at shot 15; twist at 45 s (Jonas writes CAL, the gate opens, and Cal calls him 'mister'); resolve (Jonas walks out); colour callback (Marcel in his green coat); callback line loops to line 1; silent sting; two-word ask card COMMENT CAL at 63.1 s.",
    "captionLine": "The town gate opens at nine for the price of one name. Who forgot Jonas at the gate? PART 1. Made-up story. Comment CAL if you want the rest.",
    "hashtags": ["#inthistown", "#storytime", "#towngate", "#brotherstory", "#twistending"],
    "altHooks": [
        "In this fucking town, the gate costs one name. Unless you swap.",
        "In this fucking town, the gate opens at nine for one name only.",
        "In this fucking town, never write your brother's name on the gate.",
    ],
    "shotSummary": "22 shots at the town gate: Marcel keeps the gate, green coat and all; at nine it opens for one person who pays with the name of someone who waits for them, and that person forgets them by sunrise; Jonas (hero) tries to leave, offers Dale and is refused, Marcel says the boy waits, Cal (seven) has followed him, Jonas votes CAL or SWAP, writes CAL, Marcel smiles, Cal calls him 'mister' at the gate, Jonas walks out and Cal asks 'Who was that man?'.",
    "baseProps": {"hum": 0.25, "burst": 0.0, "signText": "ONE NAME TO LEAVE"},
    "baseFx": {"fog": 0.40, "particles": "dust"},
    "dark": (0.30, 0.25, 0.25),
    "shots": [
        ("In this fucking town, the gate costs one name. Unless you swap.", "name",
         "mover:blank,hero:fear,kid:sad,friend:blank",
         {"sfx": [{"at": 0.0, "name": "whoosh", "volume": 0.03}, {"at": 2.05, "name": "pop", "volume": 0.12}],
          "stickers": [shock_burst("1 NAME"), part_tag()], "props": {"hum": 0.25, "burst": 0.1}}),
        ("My brother Cal is seven.", "seven",
         "hero:fear,kid:sad",
         {"sfx": [{"at": 0.2, "name": "pop", "volume": 0.16}, {"at": 0.3, "name": "ding", "volume": 0.18}],
          "stickers": [burst("CAL, 7")], "props": {"hum": 0.35}}),
        ("Marcel keeps the town gate after dark.", "Marcel",
         "mover:blank,hero:fear,kid:sad,friend:blank", {"props": {"hum": 0.4}}),
        ("He wears a green coat and counts to nine.", "green",
         "mover:sly,hero:fear,kid:sad", {"props": {"hum": 0.45}, "cliffhanger": True}),
        ("At nine, the gate opens for one person.", "nine",
         "mover:blank,hero:fear,kid:sad,friend:sad",
         {"props": {"hum": 0.5, "burst": 0.2}}),
        ("You pay with one name. Someone who waits for you.", "waits",
         "mover:sly,hero:fear,kid:sad",
         {"props": {"hum": 0.55, "burst": 0.2}}),
        ("That person forgets you by sunrise.", "forgets",
         "mover:sly,hero:shock,kid:fear,friend:fear",
         {"stickers": [burst("FORGETS YOU")], "props": {"hum": 0.6, "burst": 0.3}, "cliffhanger": True}),
        ("I wanted to leave. Marcel asked my name.", "asked",
         "hero:fear,mover:sly,kid:sad",
         {"props": {"hum": 0.65, "burst": 0.25}}),
        ("I said Dale. Marcel laughed. 'Dale never waits.'", "Dale",
         "friend:fear,mover:sly,hero:fear,kid:sad",
         {"qsp": "oldman", "props": {"hum": 0.65}}),
        ("He looked past me. 'But the boy waits.'", "boy",
         "mover:sly,hero:shock,kid:fear",
         {"qsp": "oldman", "stickers": [burst("THE BOY?!")], "props": {"hum": 0.7, "burst": 0.35}, "cliffhanger": True}),
        ("I am Jonas. Cal held my sleeve.", "sleeve",
         "hero:fear,kid:fear:touch,mover:sly",
         {"props": {"hum": 0.75, "burst": 0.3}}),
        ("Marcel smiled. 'Then the boy pays.'", "pays",
         "mover:sly,hero:fear,kid:fear",
         {"qsp": "oldman", "props": {"hum": 0.8, "burst": 0.3}}),
        ("I grabbed the chalk. My hand shook.", "chalk",
         "hero:fear:write,mover:sly,kid:fear",
         {"stickers": [burst("THE CHALK")], "props": {"hum": 0.8, "burst": 0.35}, "cliffhanger": True}),
        ("Marcel held out the chalk. 'Pick one name.'", "Pick",
         "mover:sly,hero:fear,kid:fear",
         {"qsp": "oldman", "props": {"hum": 0.85}, "cliffhanger": True}),
        ("Pick Cal, or swap with him?", "swap",
         "hero:fear,kid:fear,mover:sly",
         {"sp": "hero", "stickers": [burst("CAL or SWAP?")], "props": {"hum": 0.85}, "vote": True}),
        ("I wrote CAL. Marcel smiled in his green coat.", "green",
         "hero:fear:write,mover:sly,kid:fear",
         {"stickers": [tag("CAL", 300, 400, 56)], "props": {"hum": 0.95, "burst": 0.5},
          "fx": {"shake": 0.15}, "twist": True}),
        ("Cal stood at the gate. 'Goodbye, mister.'", "mister",
         "kid:blank,hero:shock,mover:sly",
         {"qsp": "child", "sfx": [{"at": 0.15, "name": "boom", "volume": 0.16}], "stickers": [burst("MISTER?!")],
          "props": {"hum": 1.0, "burst": 0.6}, "fx": {"particles": "embers", "shake": 0.3},
          "twist": True, "cliffhanger": True}),
        ("I walked out. The town let me go.", "go",
         "hero:blank,kid:blank,mover:sly:wave",
         {"props": {"hum": 0.9}, "resolve": True, "wideSet": True}),
        ("Behind me, Cal asked, 'Who was that man?'", "Who",
         "kid:blank,hero:blank,mover:blank,friend:blank",
         {"qsp": "child", "stickers": [burst("WHO?")], "props": {"hum": 0.95, "burst": 0.5},
          "fx": {"particles": "embers"}, "consequence": True, "cliffhanger": True}),
        ("The gate costs one name unless you swap.", "name",
         "hero:blank,mover:sly:wave,kid:blank,friend:blank",
         {"props": {"hum": 1.0, "burst": 0.5}, "fx": {"particles": "embers"}, "callback": True}),
    ],
    "endCast": "hero:blank,mover:sly:wave,kid:blank,friend:blank",
    "endProps": {"hum": 0.8, "burst": 0.4, "signText": "ONE NAME TO LEAVE"},
    "stingStickers": [burst("HE FORGOT ME", 540, 1180, 58)],
    "stingSfx": "cold",
    "askSfx": [{"at": 0.02, "name": "pop", "volume": 0.18}],
})

# 3. 14:00 - the warm one: the square plays one song at noon unless you dance (wellSquare) - "One Song"
STORIES.append({
    "slug": "story-noon-song",
    "captionQuestion": "Who danced for Ivy's mom every day?",
    "title": "One Song",
    "set": "wellSquare",
    "accent": "#FFD75A",
    "accent2": "#7FC8FF",
    "publishAt": "2026-12-27T14:00:00-05:00",
    "rule": "In this fucking town, one song plays at noon unless you dance.",
    "hookSmall": "AT 12 THE SQUARE PLAYS ONE SONG",
    "shock": "1 SONG",
    "keyNoun": "song",
    "endRepeat": "ONE SONG",
    "names": ["Ivy", "Wendy", "Walter", "Cora"],
    "ctaWord": "WALTER",
    "vote": "DANCE or STOP",
    "warm": True,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "woman": "bf_emma", "oldman": "am_onyx"},
    "experiment": "The warm story: new opener (2.6 s, no cut, 7-word text hook + 1 SONG shock number, first word at 0.05 s) then 22 shots. Flat-claim rule with loophole; Wendy gone one year named by 6 s; three emotional escalations (Ivy stops dancing, the song plays alone, the speaker goes quiet); vote DANCE or STOP at shot 15; kind twist at 45 s (Ivy dances with Walter and Mom is standing by the well); resolve (Walter in his blue coat says 'I danced for you'); callback line loops to line 1; warm sting; two-word ask card COMMENT WALTER at 63.1 s.",
    "captionLine": "Every noon the square plays one song for the person you miss. Who danced for Ivy's mom every day? PART 1. Made-up story. Comment WALTER if you want the rest.",
    "hashtags": ["#inthistown", "#storytime", "#warmstory", "#townsquare", "#heartwarming"],
    "altHooks": [
        "In this fucking town, one song plays at noon unless you dance.",
        "In this fucking town, the noon song reaches whoever you miss.",
        "In this fucking town, never stop dancing at noon.",
    ],
    "shotSummary": "22 shots in the town square: Ivy (hero) misses her mom Wendy, who left a year ago; Walter sits by the well in his blue coat and says the noon song finds the person you miss; Ivy stopped dancing in spring and Mom's calls stopped too; the song plays alone, the speaker goes quiet; Cora asks her to dance; Ivy votes DANCE or STOP, takes Walter's hand, and the song stops with Mom standing by the well; Walter in his blue coat says 'I danced for you' and he danced alone every noon so Wendy would hear.",
    "baseProps": {"hum": 0.25, "burst": 0.0, "signText": "ONE SONG AT NOON"},
    "baseFx": {"fog": 0.36, "particles": "dust"},
    "dark": (0.30, 0.25, 0.27),
    "shots": [
        ("In this fucking town, one song plays at noon unless you dance.", "song",
         "dad:blank,hero:sad,kid:sad,mum:sad",
         {"sfx": [{"at": 0.0, "name": "whoosh", "volume": 0.03}, {"at": 2.05, "name": "pop", "volume": 0.12}],
          "stickers": [shock_burst("1 SONG"), part_tag()], "props": {"hum": 0.25, "burst": 0.1}}),
        ("My mom Wendy left one year ago.", "year",
         "hero:sad,mum:sad",
         {"sfx": [{"at": 0.2, "name": "pop", "volume": 0.16}, {"at": 0.3, "name": "ding", "volume": 0.18}],
          "stickers": [burst("1 YEAR")], "props": {"hum": 0.35}}),
        ("Walter sits by the well. He wears a blue coat.", "blue",
         "dad:blank,hero:sad,kid:sad", {"props": {"hum": 0.4}}),
        ("He says the song calls the person you miss.", "miss",
         "dad:sad,hero:sad,kid:sad", {"props": {"hum": 0.45}, "cliffhanger": True}),
        ("At noon the square speaker played a waltz.", "waltz",
         "dad:blank,hero:sad,kid:blank,mum:blank", {"props": {"hum": 0.5, "burst": 0.2}}),
        ("I used to dance here with Mom.", "dance",
         "hero:sad,kid:blank,dad:blank", {"props": {"hum": 0.55, "burst": 0.2}}),
        ("In spring I gave up dancing. Mom stopped calling me.", "stopped",
         "hero:sad,dad:sad,kid:sad",
         {"stickers": [burst("NO MORE DANCING")], "props": {"hum": 0.6, "burst": 0.3}, "cliffhanger": True}),
        ("Today at noon the song played again.", "played",
         "dad:blank,hero:sad,kid:blank,mum:blank", {"props": {"hum": 0.65, "burst": 0.25}}),
        ("I stood by the well. I did not move.", "move",
         "hero:sad,dad:sad,kid:sad", {"props": {"hum": 0.65}}),
        ("Walter said, 'She is forgetting the way home.'", "forgetting",
         "dad:sad,hero:shock,kid:sad",
         {"qsp": "oldman", "stickers": [burst("FORGETTING?!")], "props": {"hum": 0.7, "burst": 0.35}, "cliffhanger": True}),
        ("Cora grabbed my hand. 'Dance with me, Ivy.'", "Dance",
         "kid:happy:touch,hero:sad,dad:blank",
         {"qsp": "child", "props": {"hum": 0.75, "burst": 0.3}}),
        ("I pulled away. 'She is not coming back.'", "back",
         "hero:sad,dad:sad,kid:sad",
         {"qsp": "hero", "props": {"hum": 0.8, "burst": 0.25}}),
        ("The old speaker crackled and went quiet.", "quiet",
         "dad:sad,hero:sad,kid:sad,mum:sad",
         {"stickers": [burst("SILENCE")], "props": {"hum": 0.8, "burst": 0.35}, "cliffhanger": True}),
        ("Walter wore his blue coat and held out his hand.", "blue",
         "dad:sad:point,hero:sad,kid:sad",
         {"props": {"hum": 0.85}, "cliffhanger": True}),
        ("Dance for Wendy, or let it end?", "Dance",
         "hero:sad,dad:sad,kid:sad",
         {"sp": "hero", "stickers": [burst("DANCE or STOP?")], "props": {"hum": 0.85}, "vote": True}),
        ("I took Walter's hand. We danced at noon.", "danced",
         "hero:happy:touch,dad:happy,kid:happy",
         {"sfx": [{"at": 0.1, "name": "bell", "volume": 0.22}], "stickers": [tag("WE DANCED", 300, 400, 50)],
          "props": {"hum": 0.92, "burst": 0.5}, "fx": {"particles": "sparks"}, "twist": True}),
        ("The song stopped. Mom stood by the well.", "Mom",
         "mum:happy,hero:shock,dad:happy,kid:happy",
         {"sfx": [{"at": 0.15, "name": "ding", "volume": 0.2}], "stickers": [burst("MOM!")],
          "props": {"hum": 0.98, "burst": 0.6}, "fx": {"particles": "sparks", "shake": 0.2},
          "twist": True, "cliffhanger": True}),
        ("Walter wore his blue coat. 'I dance for you.'", "blue",
         "dad:happy,hero:happy,mum:happy,kid:happy",
         {"qsp": "oldman", "props": {"hum": 0.95, "burst": 0.55}, "fx": {"particles": "sparks"},
          "resolve": True, "wideSet": True}),
        ("He danced alone every noon so she would hear.", "alone",
         "dad:happy,hero:happy,mum:happy,kid:happy",
         {"stickers": [burst("FOR WENDY")], "props": {"hum": 0.98, "burst": 0.6},
          "fx": {"particles": "sparks"}, "consequence": True, "cliffhanger": True}),
        ("The town plays one song at noon unless you dance.", "song",
         "hero:happy,dad:happy:wave,mum:happy,kid:happy",
         {"props": {"hum": 1.0, "burst": 0.6}, "fx": {"particles": "sparks"}, "callback": True}),
    ],
    "endCast": "hero:happy,dad:happy:wave,mum:happy,kid:happy",
    "endProps": {"hum": 0.85, "burst": 0.5, "signText": "ONE SONG AT NOON"},
    "stingStickers": [burst("SHE CAME HOME", 540, 1180, 58)],
    "stingSfx": "warm",
    "askSfx": [{"at": 0.02, "name": "pop", "volume": 0.18}],
})

# 4. 17:00 - the post office that keeps lost names unless you sign (postOffice) - "Lost Names"
STORIES.append({
    "slug": "story-lost-names",
    "captionQuestion": "Whose name did Tobin sign for?",
    "title": "Lost Names",
    "set": "postOffice",
    "accent": "#FFC44D",
    "accent2": "#FF5A4E",
    "publishAt": "2026-12-27T17:00:00-05:00",
    "rule": "In this fucking town, letters take one name. Unless you sign.",
    "hookSmall": "SIGN FOR 1 LETTER, LOSE A NAME",
    "shock": "1 LETTER",
    "keyNoun": "letter",
    "endRepeat": "ONE LETTER",
    "names": ["Tobin", "Edith", "Agnes", "Mr. Finch"],
    "ctaWord": "AGNES",
    "vote": "AGNES or TOBIN",
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx"},
    "experiment": "New opener (2.6 s, no cut, 7-word text hook + 1 LETTER shock number, first word at 0.05 s) then 22 shots. Flat-claim rule with loophole; Edith (twelve) named by 6 s; three escalations (one signature costs the name you carry, your sister will not know you, sign the form); vote AGNES or TOBIN at shot 15; twist at 45 s (Tobin signs, his name becomes AGNES, his hands are old); resolve (he walks home); colour callback (Mr. Finch in his brown cap); callback line loops to line 1; silent sting; two-word ask card COMMENT AGNES at 63.1 s.",
    "captionLine": "Letters at the post office cost one name. Whose name did Tobin sign for? PART 1. Made-up story. Comment AGNES if you want the rest.",
    "hashtags": ["#inthistown", "#storytime", "#postoffice", "#familytwist", "#twistending"],
    "altHooks": [
        "In this fucking town, letters take one name. Unless you sign.",
        "In this fucking town, the post office keeps every name we stop saying.",
        "In this fucking town, never sign for a lost letter.",
    ],
    "shotSummary": "22 shots in the post office: Mr. Finch in his brown cap keeps the lost names, the letters of people nobody says anymore; since Mom died nobody says Agnes; Tobin (hero) asks for her name and is told one signature costs the name you carry and his sister Edith (twelve) will not know him; he votes AGNES or TOBIN, signs, and his name becomes AGNES, his hands are old and his voice is hers; Mr. Finch in his brown cap watches him walk home, and Edith hugs him: 'Mom, you came back.'",
    "baseProps": {"hum": 0.25, "burst": 0.0, "signText": "LOST NAMES, ONE SIGNATURE"},
    "baseFx": {"fog": 0.38, "particles": "dust"},
    "dark": (0.30, 0.24, 0.25),
    "shots": [
        ("In this fucking town, letters take one name. Unless you sign.", "name",
         "mailman:blank,hero:fear,girl:sad,elder:blank",
         {"sfx": [{"at": 0.0, "name": "whoosh", "volume": 0.03}, {"at": 2.05, "name": "pop", "volume": 0.12}],
          "stickers": [shock_burst("1 LETTER"), part_tag()], "props": {"hum": 0.25, "burst": 0.1}}),
        ("My sister Edith is twelve.", "twelve",
         "hero:fear,girl:sad",
         {"sfx": [{"at": 0.2, "name": "pop", "volume": 0.16}, {"at": 0.3, "name": "ding", "volume": 0.18}],
          "stickers": [burst("EDITH, 12")], "props": {"hum": 0.35}}),
        ("Mr. Finch runs the post office on King Street.", "Finch",
         "mailman:blank,hero:fear,girl:sad", {"props": {"hum": 0.4}}),
        ("He wears a brown cap and never smiles.", "brown",
         "mailman:sly,hero:fear,girl:sad", {"props": {"hum": 0.45}, "cliffhanger": True}),
        ("Since Mom died, nobody says her name.", "name",
         "hero:sad,girl:sad,mailman:blank", {"props": {"hum": 0.5, "burst": 0.2}}),
        ("Mr. Finch keeps lost names in a back room.", "lost",
         "mailman:sly,hero:fear,girl:sad", {"props": {"hum": 0.55, "burst": 0.2}}),
        ("I asked for Agnes. He pushed me a form.", "Agnes",
         "hero:fear,mailman:sly,girl:sad",
         {"stickers": [burst("AGNES?")], "props": {"hum": 0.6, "burst": 0.3}, "cliffhanger": True}),
        ("One signature costs the name you carry.", "signature",
         "mailman:sly,hero:fear,girl:fear", {"props": {"hum": 0.65, "burst": 0.25}}),
        ("I said, 'Take mine. I want hers.'", "mine",
         "hero:fear,mailman:sly,girl:fear",
         {"qsp": "hero", "props": {"hum": 0.68}}),
        ("He smiled. 'Your sister will not know you.'", "know",
         "mailman:sly,hero:shock,girl:fear",
         {"qsp": "oldman", "stickers": [burst("NOT KNOW YOU")], "props": {"hum": 0.72, "burst": 0.35}, "cliffhanger": True}),
        ("Edith still sets three plates for dinner.", "three",
         "girl:sad,hero:sad,mailman:blank", {"props": {"hum": 0.75, "burst": 0.25}}),
        ("Mr. Finch wore his brown cap and held out the pen.", "brown",
         "mailman:sly,hero:fear,girl:sad",
         {"props": {"hum": 0.8, "burst": 0.25}}),
        ("I asked, 'Will she know me?' He smiled.", "smiled",
         "hero:fear,mailman:sly,girl:fear",
         {"qsp": "hero", "props": {"hum": 0.8, "burst": 0.3}, "cliffhanger": True}),
        ("Mom's name was Agnes. Mine was Tobin.", "Tobin",
         "hero:fear,girl:sad,mailman:sly", {"props": {"hum": 0.85}, "cliffhanger": True}),
        ("Sign for Agnes, or keep Tobin?", "Tobin",
         "hero:fear,girl:fear,mailman:sly",
         {"sp": "hero", "stickers": [burst("AGNES or TOBIN?")], "props": {"hum": 0.85}, "vote": True}),
        ("I signed. My name became AGNES.", "AGNES",
         "hero:shock,mailman:sly,girl:fear",
         {"sfx": [{"at": 0.1, "name": "click", "volume": 0.18}], "stickers": [tag("AGNES?!", 300, 400, 50)],
          "props": {"hum": 0.95, "burst": 0.5}, "fx": {"shake": 0.15}, "twist": True}),
        ("My hands were old. My voice was hers.", "old",
         "hero:shock,mailman:sly,girl:fear",
         {"sfx": [{"at": 0.15, "name": "boom", "volume": 0.16}], "stickers": [burst("HER HANDS")],
          "props": {"hum": 1.0, "burst": 0.6}, "fx": {"particles": "embers", "shake": 0.32},
          "twist": True, "cliffhanger": True}),
        ("I walked home. Edith opened the door.", "door",
         "girl:happy,hero:blank,mailman:blank",
         {"props": {"hum": 0.92, "burst": 0.3}, "resolve": True, "wideSet": True}),
        ("Edith hugged me. 'Mom, you came back.'", "Mom",
         "girl:happy:touch,hero:blank,mailman:blank",
         {"qsp": "child", "sfx": [{"at": 0.15, "name": "bell", "volume": 0.2}], "stickers": [burst("MOM?")],
          "props": {"hum": 1.0, "burst": 0.55}, "fx": {"particles": "embers"},
          "consequence": True, "cliffhanger": True}),
        ("Lost letters take one name. Unless you sign.", "letter",
         "hero:blank,mailman:sly:wave,girl:blank",
         {"props": {"hum": 1.0, "burst": 0.5}, "fx": {"particles": "embers"}, "callback": True}),
    ],
    "endCast": "hero:blank,mailman:sly:wave,girl:blank",
    "endProps": {"hum": 0.8, "burst": 0.4, "signText": "LOST NAMES, ONE SIGNATURE"},
    "stingStickers": [burst("SHE GOT MOM BACK", 540, 1180, 56)],
    "stingSfx": "cold",
    "askSfx": [{"at": 0.02, "name": "pop", "volume": 0.18}],
})

# 5. 20:00 - the library that fines one word unless you say it (clockLibrary) - "One Word"
STORIES.append({
    "slug": "story-library-word",
    "captionQuestion": "Whose name was written on Percy's fine slip?",
    "title": "One Word",
    "set": "clockLibrary",
    "accent": "#FFC44D",
    "accent2": "#9C7BFF",
    "publishAt": "2026-12-27T20:00:00-05:00",
    "rule": "In this fucking town, libraries take one word. But say it.",
    "hookSmall": "ONE WORD LEFT, SAY IT AT 8",
    "shock": "1 WORD",
    "keyNoun": "word",
    "endRepeat": "ONE WORD",
    "names": ["Jude", "Percy", "Edna"],
    "ctaWord": "JUDE",
    "vote": "JUDE or PERCY",
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "woman": "bf_emma"},
    "experiment": "New opener (2.6 s, no cut, 7-word text hook + 1 WORD shock number, first word at 0.05 s) then 22 shots. Flat-claim rule with loophole; Percy (seven) named by 6 s; three escalations (a boy paid sorry, Percy owes one word, the fine slip); vote JUDE or PERCY at shot 15; twist at 45 s (the slip already says JUDE, Percy called his name in May and Jude did not answer); resolve (Jude says 'Percy, I am here'); colour callback (Edna in her purple cardigan); callback line loops to line 1; silent sting; two-word ask card COMMENT JUDE at 63.1 s.",
    "captionLine": "The library fines every book one word you must say aloud. Whose name was written on Percy's fine slip? PART 1. Made-up story. Comment JUDE if you want the rest.",
    "hashtags": ["#inthistown", "#storytime", "#librarytown", "#brotherstory", "#twistending"],
    "altHooks": [
        "In this fucking town, libraries take one word. But say it.",
        "In this fucking town, every book costs one true word at the desk.",
        "In this fucking town, never leave a word unpaid at the library.",
    ],
    "shotSummary": "22 shots in the town library: Edna in her purple cardigan fines one word per book and keeps every word nobody says; Jude (hero) brings his little brother Percy (seven), who has not spoken since their mom left; a boy paid 'sorry' and cannot say it now; Percy owes one word and Edna in her purple cardigan pushes a slip; Jude votes JUDE or PERCY, reads the slip, and it already says JUDE: Percy called his name in May and Jude did not answer; Jude stands up and says 'Percy, I am here' and Percy speaks: 'Jude?'",
    "baseProps": {"hum": 0.25, "burst": 0.0, "signText": "ONE WORD PER BOOK"},
    "baseFx": {"fog": 0.38, "particles": "dust"},
    "dark": (0.30, 0.25, 0.26),
    "shots": [
        ("In this fucking town, libraries take one word. But say it.", "word",
         "librarian:blank,hero:fear,kid:sad",
         {"sfx": [{"at": 0.0, "name": "whoosh", "volume": 0.03}, {"at": 2.05, "name": "pop", "volume": 0.12}],
          "stickers": [shock_burst("1 WORD"), part_tag()], "props": {"hum": 0.25, "burst": 0.1}}),
        ("My brother Percy is seven.", "seven",
         "hero:fear,kid:sad",
         {"sfx": [{"at": 0.2, "name": "pop", "volume": 0.16}, {"at": 0.3, "name": "ding", "volume": 0.18}],
          "stickers": [burst("PERCY, 7")], "props": {"hum": 0.35}}),
        ("He has not spoken since our mom left.", "spoken",
         "hero:sad,kid:sad,librarian:blank", {"props": {"hum": 0.4}}),
        ("Edna runs the library in a purple cardigan.", "purple",
         "librarian:sly,hero:fear,kid:sad", {"props": {"hum": 0.45}, "cliffhanger": True}),
        ("Every book costs one word at the desk.", "word",
         "librarian:sly,hero:fear,kid:sad", {"props": {"hum": 0.5, "burst": 0.2}}),
        ("Say a true word, or the library keeps it.", "keeps",
         "librarian:sly,hero:fear,kid:sad", {"props": {"hum": 0.55, "burst": 0.2}}),
        ("Last month, one boy paid sorry. Now he cannot say it.", "sorry",
         "librarian:sly,hero:shock,kid:fear",
         {"stickers": [burst("KEPT 'SORRY'")], "props": {"hum": 0.6, "burst": 0.3}, "cliffhanger": True}),
        ("I brought Percy in for a library card.", "card",
         "hero:fear,kid:sad,librarian:blank", {"props": {"hum": 0.65, "burst": 0.25}}),
        ("Edna said, 'He owes one word.'", "owes",
         "librarian:sly,hero:fear,kid:fear",
         {"qsp": "woman", "props": {"hum": 0.68}}),
        ("She pointed at Percy. 'Ask him which.'", "which",
         "librarian:sly:point,hero:shock,kid:fear",
         {"qsp": "woman", "stickers": [burst("WHICH WORD?")], "props": {"hum": 0.72, "burst": 0.35}, "cliffhanger": True}),
        ("Percy pulled my sleeve. He shook his head.", "shook",
         "kid:fear:touch,hero:sad,librarian:sly", {"props": {"hum": 0.75, "burst": 0.25}}),
        ("Edna wore her purple cardigan and pushed a slip.", "purple",
         "librarian:sly,hero:fear,kid:sad", {"props": {"hum": 0.8, "burst": 0.25}}),
        ("The fine was one word, written small.", "fine",
         "librarian:sly,hero:fear,kid:fear",
         {"stickers": [burst("ONE WORD")], "props": {"hum": 0.8, "burst": 0.3}, "cliffhanger": True}),
        ("She held out the pen. 'Sign your name.'", "Sign",
         "librarian:sly,hero:fear,kid:fear",
         {"qsp": "woman", "props": {"hum": 0.85}}),
        ("Pay with JUDE, or PERCY?", "JUDE",
         "hero:fear,kid:fear,librarian:sly",
         {"sp": "hero", "stickers": [burst("JUDE or PERCY?")], "props": {"hum": 0.85}, "vote": True}),
        ("I looked at the slip. It already said JUDE.", "JUDE",
         "hero:shock,kid:fear,librarian:sly",
         {"sfx": [{"at": 0.1, "name": "click", "volume": 0.18}], "stickers": [tag("JUDE?!", 300, 400, 50)],
          "props": {"hum": 0.95, "burst": 0.5}, "fx": {"shake": 0.15}, "twist": True}),
        ("Percy called my name in May. I did not answer.", "answer",
         "hero:shock,kid:fear,librarian:sly",
         {"sfx": [{"at": 0.15, "name": "boom", "volume": 0.16}], "stickers": [burst("I DID NOT ANSWER")],
          "props": {"hum": 1.0, "burst": 0.6}, "fx": {"particles": "embers", "shake": 0.32},
          "twist": True, "cliffhanger": True}),
        ("I stood up and said, 'Percy, I am here.'", "here",
         "hero:sad,kid:sad,librarian:blank",
         {"sp": "hero", "stickers": [tag("I AM HERE", 300, 400, 48)], "props": {"hum": 0.9, "burst": 0.4},
          "resolve": True, "wideSet": True}),
        ("Percy looked at me and said, 'Jude?'", "Jude",
         "kid:happy,hero:happy,librarian:blank",
         {"qsp": "child", "sfx": [{"at": 0.15, "name": "bell", "volume": 0.22}], "stickers": [burst("HE SPOKE!")],
          "props": {"hum": 1.0, "burst": 0.55}, "fx": {"particles": "sparks"},
          "consequence": True, "cliffhanger": True}),
        ("Libraries take one word. But say it.", "word",
         "hero:happy,librarian:sly:wave,kid:happy",
         {"props": {"hum": 1.0, "burst": 0.5}, "fx": {"particles": "sparks"}, "callback": True}),
    ],
    "endCast": "hero:happy,librarian:sly:wave,kid:happy",
    "endProps": {"hum": 0.8, "burst": 0.4, "signText": "ONE WORD PER BOOK"},
    "stingStickers": [burst("HE SPOKE!", 540, 1180, 64)],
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
        "styleCheck": "Style check 2026-12-27: new opener shot 1 (2.6 s, no cut, 7-word text hook + shock number, PART 1 from frame one, first word at 0.05 s), first cut at 2.6 s, stake by 6.0 s, 22 shots, camera cut every 1.5 s, zero tight close-ups, night shade, Kokoro multi-voice cast + SFX, no music, twist at 45.0 s, callback line loops to line 1, silent sting, two-word ask card COMMENT " + story["ctaWord"] + " cut at 63.1 s.",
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

    speeds_path = ROOT / "scripts" / "speeds_1227.json"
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
        "date": "2026-12-27",
        "format": "In This Town - 5 stories (65 s, Kokoro multi-voice cast, 2026-12-27 upgrades 44-52)",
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
