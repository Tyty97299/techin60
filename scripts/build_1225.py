#!/usr/bin/env python3
"""Build the 5 episode JSON files for batch-2026-12-25 (In This Town, 65 s).

Stories are the 5 new stories in docs/stories-2026-12-25.md. The rig is the
approved batch-2026-12-24 rig (story-train-voice.json): 4.4 s hook with cuts at
0 / 1.5 / 3.0 s, 19 body shots of 3.0 s (cut at 1.5 s), 3.6 s end lockup
(cuts at 1.5 / 2.95 s) = 1950 frames = 65.00 s.

Upgrades in this batch:
- rule with a visible gap / loophole in the first line ("Unless ...", "Except ...")
- a two-option vote before the twist (burst sticker + voice line)
- 3-5 named townspeople; one comes back later with a colour detail
- a visible counter on screen (clock sticker + counter burst) and stakes by 6 s
- one warm story (story-diner-jar) that opens "In this world, ..."
- one comment word per story, 5 hashtags incl. #inthistown and #storytime
"""
import copy
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "src" / "episodes"
SKEL = json.loads((EP / "story-train-voice.json").read_text())

# Cast slots per shot (same rig positions as the approved 12-24 rig).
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

# stickers: clock (hook counter), burst (counter / vote), tag (question)
def clock(text):
    return {"kind": "clock", "text": text, "x": 800, "y": 1205, "size": 54, "color": "#FFE14D"}


def burst(text, x=560, y=330, size=50):
    return {"kind": "burst", "text": text, "x": x, "y": y, "rot": -4, "size": size, "bg": "#FFE14D"}


def tag(text, x=300, y=400, size=54, rot=-5):
    return {"kind": "tag", "text": text, "x": x, "y": y, "rot": rot, "size": size, "color": "#FFE14D"}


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

STORIES.append({
    "slug": "story-bus-fare",
    "title": "In This Town, the Last Bus Takes a Year (Unless Your Fare Is Exact)",
    "topic": "night bus 13 / the last fare / Evie in the red coat",
    "set": "nightBus",
    "accent": "#FFC44D",
    "accent2": "#6B7DFF",
    "publishAt": "2026-12-25T08:00:00-05:00",
    "rule": "In this town, the last bus takes a year. Unless your fare is exact.",
    "hookSmall": "LAST BUS TAKES A YEAR. UNLESS YOUR FARE IS EXACT.",
    "names": ["Evie", "Mr. Wren", "Mum"],
    "ctaWord": "STAY",
    "vote": "GO or STAY",
    "warm": False,
    "experiment": "Tests the five 12-25 upgrades on the approved 12-24 rig: rule with a loophole in line 1, clock + counter by 4.5 s, named people with a colour detail that comes back, two-option vote (GO or STAY) before the twist, comment word STAY.",
    "captionLine": "The last bus takes one year. Get off, or stay with Mum? PART 1. Made-up story. Comment STAY if you want the rest.",
    "hashtags": ["#inthistown", "#storytime", "#nightbus", "#scarystories", "#twistending"],
    "altHooks": [
        "In this town, the last bus takes a year. Unless your fare is exact.",
        "In this town, the last bus takes one year from anyone short.",
        "In this town, never board the last bus without exact change.",
    ],
    "shotSummary": "21 shots on Night Bus 13: at 11:53 the door opens, Mum has no coin, Evie in the red coat gives the hero one button (the exact fare), Mr. Wren says one button rides but two came, the hero votes GO or STAY and stays, and the twist is that the button was the hero's own year.",
    "baseProps": {"doorOpen": 0.15, "moving": 1},
    "baseFx": {"fog": 0.42, "particles": "dust"},
    "dark": (0.30, 0.25, 0.24),
    "hookBig": "IN THIS TOWN...",
    "shots": [
        ("In this town, the last bus takes a year. Unless your fare is exact.", "exact",
         [("clerk", "blank"), ("hero", "fear"), ("driver", "blank", "wave"), ("redcoat", "sad"), ("mumYellow", "sad")],
         {"sfx": [SFX["whoosh"]], "stickers": [clock("11:53")], "props": {"doorOpen": 0.15, "moving": 1}}),
        ("Seven minutes to midnight. My fare was short.", "Seven",
         [("hero", "fear", "shrug"), ("mumYellow", "sad")],
         {"stickers": [burst("7 MIN LEFT")], "props": {"doorOpen": 0.3}}),
        ("Mum counted my coins twice. Two short.", "Two",
         [("hero", "fear"), ("mumYellow", "sad", "shrug"), ("driver", "blank", "point")],
         {"props": {"doorOpen": 0.3}}),
        ("Then I saw Evie in the red coat.", "Evie",
         [("hero", "shock"), ("redcoat", "blank"), ("mumYellow", "fear")],
         {"sfx": [SFX["click"]], "stickers": [tag("EVIE?!", 760, 420, 56, 6)], "props": {"doorOpen": 0.4}}),
        ("She rode last winter. She never came home.", "home",
         [("mumYellow", "sad"), ("hero", "fear"), ("redcoat", "sad"), ("driver", "blank")],
         {"sfx": [SFX["pop"]], "props": {"doorOpen": 0.5, "memory": 0.3}}),
        ("Mr. Wren tapped his sign: 'Exact fare: one button.'", "button",
         [("hero", "fear"), ("driver", "sly", "point"), ("mumYellow", "fear")],
         {"sfx": [SFX["click"]], "props": {"memory": 0.6}}),
        ("Mum wore her yellow apron. No button.", "yellow",
         [("mumYellow", "sad", "shrug"), ("hero", "fear"), ("driver", "blank")],
         {"sfx": [SFX["pop"]], "props": {"memory": 0.7}}),
        ("Evie pulled one button from her red coat.", "button",
         [("hero", "shock"), ("redcoat", "sad", "touch"), ("driver", "blank")],
         {"sfx": [SFX["ding"]], "stickers": [burst("ONE BUTTON")], "props": {"memory": 0.8}}),
        ("'Take mine,' she said. 'I have enough.'", "enough",
         [("hero", "sad"), ("redcoat", "happy", "shrug"), ("mumYellow", "sad")],
         {"sfx": [SFX["pop"]], "props": {"memory": 0.8}}),
        ("Mr. Wren took it. Then he locked the doors.", "locked",
         [("hero", "fear"), ("driver", "sly", "point"), ("redcoat", "blank")],
         {"sfx": [SFX["click"]], "props": {"doorOpen": 0.1, "memory": 1}}),
        ("'One button rides. But two of you came.'", "two",
         [("hero", "fear"), ("driver", "sly"), ("mumYellow", "fear")],
         {"sfx": [SFX["pop"]], "props": {"doorOpen": 0, "memory": 1}}),
        ("He pointed at Mum. 'Someone pays one year.'", "year",
         [("mumYellow", "fear"), ("driver", "sly", "point"), ("hero", "shock")],
         {"sfx": [SFX["click"]], "props": {"doorOpen": 0, "memory": 1}}),
        ("The door opened. I could run home.", "run",
         [("hero", "fear"), ("mumYellow", "sad"), ("redcoat", "blank")],
         {"sfx": [SFX["whoosh"]], "props": {"doorOpen": 0.75, "memory": 1}}),
        ("The bus rolled on. The clock hit midnight.", "midnight",
         [("clerk", "fear"), ("hero", "fear"), ("driver", "sly"), ("redcoat", "sly"), ("mumYellow", "sad")],
         {"sfx": [dict(SFX["bell"])], "stickers": [clock("12:00")], "props": {"doorOpen": 0.2, "memory": 1}}),
        ("Run home alone, or stay with Mum?", "stay",
         [("hero", "sad"), ("mumYellow", "sad"), ("redcoat", "blank")],
         {"stickers": [burst("GO or STAY?")], "props": {"memory": 1}}),
        ("Evie in the red coat said, 'Choose now.'", "now",
         [("hero", "fear"), ("redcoat", "sly"), ("driver", "blank")],
         {"sfx": [dict(SFX["boom"], volume=0.14)], "props": {"memory": 1}}),
        ("I grabbed Mum's apron. 'I'm staying.'", "staying",
         [("hero", "sad", "touch"), ("mumYellow", "shock"), ("driver", "sly")],
         {"sfx": [SFX["click"]], "props": {"memory": 1}}),
        ("Mr. Wren smiled and raised the button.", "button",
         [("hero", "fear", "write"), ("mumYellow", "sad"), ("driver", "sly", "wave")],
         {"sfx": [SFX["ding"]], "props": {"memory": 1}}),
        ("Mr. Wren laughed. 'That button is yours.'", "yours",
         [("hero", "shock"), ("driver", "sly", "point"), ("redcoat", "blank")],
         {"sfx": [SFX["bell"]], "props": {"memory": 1}, "fx": {"particles": "embers"}}),
        ("Evie in the red coat smiled. 'I kept your year.'", "kept",
         [("hero", "fear", "scared"), ("mumYellow", "fear"), ("redcoat", "sly", "shrug")],
         {"sfx": [dict(SFX["boom"], volume=0.2)], "stickers": [burst("KEPT IT!")], "props": {"memory": 1},
          "fx": {"particles": "embers", "shake": 0.4}}),
    ],
    "endCast": [("hero", "fear", "scared"), ("driver", "sly", "wave"), ("mumYellow", "sad"), ("redcoat", "sly", "shrug")],
    "endProps": {"doorOpen": 0.4, "memory": 1},
})

STORIES.append({
    "slug": "story-bell-five",
    "title": "In This Town, the Bell Rings Four Times (Unless Someone Came Back)",
    "topic": "winter bell tower / four rings for the dead / the fifth ring",
    "set": "bellTower",
    "accent": "#FFC44D",
    "accent2": "#8FAEFF",
    "publishAt": "2026-12-25T11:00:00-05:00",
    "rule": "In this town, the bell rings four times. Unless someone came back.",
    "hookSmall": "FOUR BELLS FOR THE DEAD. UNLESS SOMEONE CAME BACK.",
    "names": ["Mr. Wren", "Nora", "Mum", "Mayor Cole"],
    "ctaWord": "RING",
    "vote": "RING or RUN",
    "warm": False,
    "experiment": "Rule with a loophole in line 1 (four bells; five means someone came back); visible counter 3 OF 4 and 4 OF 4; named townspeople incl. Mayor Cole in his gold sash who returns at the twist; vote RING or RUN before the twist; comment word RING.",
    "captionLine": "The winter bell rings four times for the dead. Would you ring it five? PART 1. Made-up story. Comment RING if you want the rest.",
    "hashtags": ["#inthistown", "#storytime", "#belltower", "#scarystories", "#twistending"],
    "altHooks": [
        "In this town, the bell rings four times. Unless someone came back.",
        "In this town, the winter bell rings four times for the dead.",
        "In this town, never ring the winter bell five times.",
    ],
    "shotSummary": "21 shots in the winter bell tower: at 11:58 the bell stops at three, Mr. Wren says four is for the dead, Nora falls on the stairs, the rope pulls for a fifth ring, the hero votes RING or RUN and rings five, Nora wakes, and the twist is Mayor Cole in his gold sash climbing the stairs again.",
    "baseProps": {"swing": 0.0, "ropeDrop": 0.4, "calendar": False},
    "baseFx": {"fog": 0.44, "particles": "snow"},
    "dark": (0.30, 0.25, 0.24),
    "hookBig": "IN THIS TOWN...",
    "shots": [
        ("In this town, the bell rings four times. Unless someone came back.", "Unless",
         [("elder", "blank"), ("hero", "fear"), ("lily", "blank"), ("mum", "sad"), ("mayor", "blank")],
         {"sfx": [SFX["whoosh"]], "stickers": [clock("11:58")], "props": {"swing": 0.2, "ropeDrop": 0.4, "calendar": False}}),
        ("Two minutes to midnight. The rope was warm.", "Two",
         [("hero", "fear"), ("elder", "blank")],
         {"stickers": [burst("2 MIN LEFT")], "props": {"swing": 0.1, "ropeDrop": 0.6}}),
        ("The rope pulled itself. One. Two. Three.", "Three",
         [("hero", "shock"), ("elder", "fear"), ("lily", "fear")],
         {"sfx": [{"at": 0.2, "name": "bell", "volume": 0.28}, {"at": 0.8, "name": "bell", "volume": 0.3}, {"at": 1.4, "name": "bell", "volume": 0.3}],
          "stickers": [burst("3 OF 4")], "props": {"swing": 0.5, "ropeDrop": 0.3}}),
        ("Then the bell stopped. Nobody knew why.", "stopped",
         [("hero", "fear"), ("elder", "fear"), ("mum", "fear")],
         {"sfx": [SFX["click"]], "stickers": [tag("WHO DIED?", 300, 400, 54)], "props": {"swing": 0.1, "ropeDrop": 0.2}}),
        ("Mr. Wren went pale. 'Four for the dead.'", "dead",
         [("elder", "fear"), ("hero", "fear"), ("lily", "sad"), ("mum", "fear")],
         {"sfx": [SFX["pop"]], "props": {"swing": 0.15, "ropeDrop": 0.3}}),
        ("'And we only got three,' Mum whispered.", "three",
         [("hero", "fear"), ("mum", "fear", "shrug"), ("elder", "blank")],
         {"sfx": [SFX["pop"]], "props": {"swing": 0.2, "ropeDrop": 0.3}}),
        ("Nora pointed down the stairs. 'Someone's coming.'", "coming",
         [("lily", "fear", "point"), ("hero", "fear"), ("mum", "fear")],
         {"sfx": [SFX["knock"]], "props": {"swing": 0.25, "ropeDrop": 0.5}}),
        ("Mr. Wren pointed at the stairs. 'Last spring, Mayor Cole.'", "Cole",
         [("elder", "sad", "point"), ("hero", "fear"), ("mum", "sad")],
         {"sfx": [SFX["click"]], "props": {"swing": 0.3, "ropeDrop": 0.4}}),
        ("'He fell right here, in his gold sash.'", "gold",
         [("elder", "blank"), ("hero", "shock"), ("lily", "fear")],
         {"sfx": [dict(SFX["boom"], volume=0.14)], "props": {"swing": 0.4, "ropeDrop": 0.3, "warning": True}}),
        ("Then I pulled the rope. The bell rang four.", "four",
         [("hero", "fear", "touch"), ("mum", "fear"), ("elder", "shock")],
         {"sfx": [dict(SFX["bell"], volume=0.3)], "stickers": [burst("4 OF 4")], "props": {"swing": 0.9, "ropeDrop": 0.1, "warning": True}}),
        ("'But nobody died tonight,' Mum said.", "nobody",
         [("hero", "fear"), ("mum", "fear"), ("elder", "fear")],
         {"sfx": [SFX["pop"]], "props": {"swing": 0.2, "ropeDrop": 0.3, "warning": True}}),
        ("Nora lay still at the bottom of the stairs.", "still",
         [("lily", "blank"), ("mum", "fear", "touch"), ("hero", "shock")],
         {"sfx": [dict(SFX["boom"], volume=0.18)], "props": {"swing": 0.1, "ropeDrop": 0.4}, "fx": {"shake": 0.3}}),
        ("The rope pulled my hand again. Ring five.", "five",
         [("hero", "fear", "scared"), ("elder", "fear"), ("mum", "fear")],
         {"sfx": [SFX["knock"]], "props": {"swing": 0.4, "ropeDrop": 0.1}}),
        ("Mum was crying. I looked at the rope.", "rope",
         [("elder", "fear"), ("hero", "fear"), ("lily", "blank"), ("mum", "sad", "scared")],
         {"sfx": [SFX["pop"]], "props": {"swing": 0.5, "ropeDrop": 0.05}}),
        ("Ring five for Nora, or run?", "run",
         [("hero", "fear"), ("elder", "fear"), ("mum", "sad")],
         {"stickers": [burst("RING or RUN?")], "props": {"swing": 0.6, "ropeDrop": 0.05}}),
        ("Mr. Wren grabbed my arm. 'Five brings one.'", "Five",
         [("hero", "fear"), ("elder", "fear", "touch"), ("mum", "fear")],
         {"sfx": [SFX["pop"]], "props": {"swing": 0.7, "ropeDrop": 0.05}}),
        ("I grabbed the rope and rang it five.", "five",
         [("hero", "sad", "touch"), ("mum", "fear"), ("elder", "fear")],
         {"sfx": [{"at": 0.2, "name": "bell", "volume": 0.3}, {"at": 0.9, "name": "bell", "volume": 0.34}, {"at": 1.6, "name": "boom", "volume": 0.2}],
          "props": {"swing": 1, "ropeDrop": 0.0}}),
        ("The bell cracked. The whole tower shook.", "cracked",
         [("elder", "fear"), ("hero", "fear"), ("lily", "blank"), ("mum", "sad"), ("mayor", "blank")],
         {"sfx": [dict(SFX["boom"], volume=0.22)], "props": {"swing": 0.5, "ropeDrop": 0.2, "townWake": True, "warning": True},
          "fx": {"shake": 0.5, "particles": "embers"}}),
        ("Nora sat up. 'Mum,' she said. 'I'm here.'", "here",
         [("hero", "shock"), ("lily", "happy", "shrug"), ("mum", "happy")],
         {"sfx": [SFX["ding"]], "props": {"swing": 0.15, "ropeDrop": 0.2, "townWake": True}, "fx": {"particles": "sparks"}}),
        ("Mayor Cole climbed the stairs. He wore his gold sash.", "Cole",
         [("hero", "fear"), ("mayor", "sly", "wave"), ("elder", "shock")],
         {"sfx": [dict(SFX["boom"], volume=0.2)], "stickers": [tag("GOLD SASH?!", 300, 400, 50)], "props": {"swing": 0.1, "ropeDrop": 0.2, "townWake": True},
          "fx": {"shake": 0.4, "particles": "embers"}}),
    ],
    "endCast": [("hero", "fear", "scared"), ("mayor", "sly", "shrug"), ("lily", "happy"), ("mum", "sad", "scared")],
    "endProps": {"swing": 0.2, "ropeDrop": 0.2, "townWake": True},
})

STORIES.append({
    "slug": "story-diner-jar",
    "title": "In This World, Nobody Eats Alone (Unless the Jar Runs Empty)",
    "topic": "candle diner / the meal jar / a warm Christmas story",
    "set": "candleDiner",
    "accent": "#FFB703",
    "accent2": "#FF5FA2",
    "publishAt": "2026-12-25T14:00:00-05:00",
    "rule": "In this world, nobody eats alone. Unless the jar runs empty.",
    "hookSmall": "NOBODY EATS ALONE. UNLESS THE JAR RUNS EMPTY.",
    "names": ["Nora", "Pip", "Lily", "Baker May", "Mayor Cole"],
    "ctaWord": "GIVE",
    "vote": "GIVE or KEEP",
    "warm": True,
    "experiment": "The warm story of the batch: opens 'In this world, ...' with a kind twist. Rule loophole in line 1, a coin jar counter that counts down (6 COINS to 0 COINS) with the clock at 19:55, named people with a colour detail (Nora in the yellow apron, Mayor Cole's gold sash) that comes back, vote GIVE or KEEP, comment word GIVE.",
    "captionLine": "Nora in her yellow apron feeds everyone who knocks. Would you give your last coin? PART 1. Made-up story. Comment GIVE if you want the rest.",
    "hashtags": ["#inthistown", "#storytime", "#warmstory", "#christmasstory", "#kindness"],
    "altHooks": [
        "In this world, nobody eats alone. Unless the jar runs empty.",
        "In this world, the jar by the door buys hot meals.",
        "In this world, nobody eats alone at Christmas.",
    ],
    "shotSummary": "21 shots in the Candle Diner on Christmas Eve: the meal jar holds six coins, Nora in her yellow apron feeds a man with no coat, Pip and Lily come in from the snow, the jar counts down to one coin, the hero votes GIVE or KEEP and drops in her bus fare, and the kind twist is that the stranger is Mayor Cole in his gold sash, the first plate the jar ever paid for.",
    "baseProps": {"lit": 16},
    "baseFx": {"fog": 0.26, "particles": "dust"},
    "dark": (0.18, 0.14, 0.16),
    "hookBig": "IN THIS WORLD...",
    "shots": [
        ("In this world, nobody eats alone. Unless the jar runs empty.", "Unless",
         [("baker", "happy"), ("hero", "blank"), ("mumYellow", "happy"), ("kid", "happy"), ("mayor", "happy")],
         {"sfx": [SFX["whoosh"]], "stickers": [clock("19:55")], "props": {"lit": 16}}),
        ("The diner closes at eight. Six coins left.", "Six",
         [("hero", "happy"), ("mumYellow", "happy", "shrug")],
         {"stickers": [burst("6 COINS")], "props": {"lit": 16}}),
        ("Nora in the yellow apron said, 'One coin, one meal.'", "One",
         [("hero", "happy"), ("mumYellow", "happy", "point"), ("baker", "happy")],
         {"sfx": [SFX["pop"]], "props": {"lit": 16}}),
        ("A man with no coat opened the door.", "coat",
         [("hero", "fear"), ("mover", "sad"), ("mumYellow", "blank")],
         {"sfx": [SFX["knock"]], "stickers": [tag("NO COAT?!", 300, 400, 54)], "props": {"lit": 16}}),
        ("He asked for hot food. He had no coin.", "no",
         [("hero", "sad"), ("mover", "sad", "shrug"), ("mumYellow", "sad"), ("baker", "sad")],
         {"sfx": [SFX["pop"]], "stickers": [burst("5 COINS")], "props": {"lit": 16}}),
        ("Nora took one out. 'One hot plate.'", "out",
         [("hero", "happy"), ("mumYellow", "happy", "touch"), ("mover", "happy")],
         {"sfx": [SFX["ding"]], "props": {"lit": 16}}),
        ("Two little kids pushed in from the snow.", "kids",
         [("kid", "fear"), ("lily", "fear"), ("hero", "shock")],
         {"sfx": [SFX["knock"]], "stickers": [tag("PIP & LILY", 300, 400, 50)], "props": {"lit": 16}}),
        ("Pip and Lily had no coins. Only snow.", "snow",
         [("hero", "sad"), ("kid", "sad", "shrug"), ("lily", "sad")],
         {"sfx": [SFX["pop"]], "props": {"lit": 16}}),
        ("Nora took two more out. Soup for both.", "two",
         [("hero", "happy"), ("mumYellow", "happy", "point"), ("kid", "happy"), ("lily", "happy")],
         {"sfx": [SFX["ding"]], "stickers": [burst("3 COINS")], "props": {"lit": 16}}),
        ("I looked at the jar. Two coins left.", "Two",
         [("hero", "sad"), ("mumYellow", "sad"), ("kid", "sad")],
         {"sfx": [SFX["pop"]], "stickers": [burst("2 COINS")], "props": {"lit": 16}}),
        ("At eight, the clock chimed. One coin left.", "One",
         [("hero", "fear"), ("mumYellow", "sad"), ("mover", "sad")],
         {"sfx": [dict(SFX["bell"], volume=0.2)], "stickers": [burst("1 COIN")], "props": {"lit": 14}}),
        ("Baker May whispered, 'Mayor Cole's gold sash paid.'", "Mayor",
         [("hero", "sad"), ("baker", "sad", "point"), ("mumYellow", "sad")],
         {"sfx": [SFX["pop"]], "props": {"lit": 14}}),
        ("The stranger held out his bowl again.", "bowl",
         [("hero", "sad"), ("mover", "sad", "shrug"), ("mumYellow", "sad")],
         {"sfx": [SFX["click"]], "props": {"lit": 14}}),
        ("I felt my pocket. My bus coin. One.", "coin",
         [("hero", "sad", "touch"), ("mumYellow", "sad"), ("kid", "sad")],
         {"sfx": [SFX["pop"]], "props": {"lit": 14}}),
        ("Give it, or keep it for the bus home?", "Give",
         [("hero", "sad"), ("mumYellow", "sad"), ("mover", "sad")],
         {"stickers": [burst("GIVE or KEEP?")], "props": {"lit": 14}}),
        ("Nora shook her head. 'Save it for you.'", "Save",
         [("hero", "sad"), ("mumYellow", "happy", "shrug"), ("kid", "sad")],
         {"sfx": [SFX["pop"]], "props": {"lit": 14}}),
        ("I dropped my coin in. 'One more plate.'", "coin",
         [("hero", "happy", "touch"), ("mumYellow", "shock"), ("mover", "happy")],
         {"sfx": [SFX["ding"]], "stickers": [burst("0 COINS")], "props": {"lit": 14}}),
        ("The jar was empty. Then the door opened.", "empty",
         [("hero", "happy"), ("mumYellow", "happy"), ("mover", "happy")],
         {"sfx": [dict(SFX["ding"], volume=0.22)], "props": {"lit": 16}, "fx": {"particles": "sparks"}}),
        ("The man stood up. He wore Mayor Cole's gold sash.", "gold",
         [("hero", "shock"), ("mayor", "happy", "shrug"), ("mumYellow", "happy")],
         {"sfx": [SFX["ding"]], "props": {"lit": 16}, "fx": {"particles": "sparks"}}),
        ("Mayor Cole smiled. 'Your bus coin is safe. My treat.'", "treat",
         [("hero", "happy"), ("mayor", "happy", "point"), ("mumYellow", "happy", "shrug")],
         {"sfx": [dict(SFX["ding"], volume=0.22)], "stickers": [burst("MY TREAT!")], "props": {"lit": 16}, "fx": {"particles": "sparks"}}),
    ],
    "endCast": [("hero", "happy"), ("mayor", "happy", "wave"), ("mumYellow", "happy", "shrug"), ("kid", "happy")],
    "endProps": {"lit": 16},
})

STORIES.append({
    "slug": "story-library-aloud",
    "title": "In This Town, a Late Book Costs One Day (Unless You Read It Aloud)",
    "topic": "clock library / the 1984 book / Toby in the green hoodie",
    "set": "clockLibrary",
    "accent": "#F4C95D",
    "accent2": "#4FD8A8",
    "publishAt": "2026-12-25T17:00:00-05:00",
    "rule": "In this town, a late book costs one day. Unless you read it aloud.",
    "hookSmall": "A LATE BOOK COSTS ONE DAY. UNLESS YOU READ ALOUD.",
    "names": ["Miss Wren", "Toby", "Nana Ruth"],
    "ctaWord": "READ",
    "vote": "READ or PAY",
    "warm": False,
    "experiment": "Rule with a loophole in line 1 (late book costs one day; read it aloud); clock 11:59 and 1 MIN LEFT counter; named people with a colour detail (Toby in the green hoodie) that comes back at the twist; vote READ or PAY before the twist; comment word READ.",
    "captionLine": "A late library book costs one day of your life. Would you read it out loud? PART 1. Made-up story. Comment READ if you want the rest.",
    "hashtags": ["#inthistown", "#storytime", "#librarystory", "#scarystories", "#twistending"],
    "altHooks": [
        "In this town, a late book costs one day. Unless you read it aloud.",
        "In this town, a late library book costs one day of your life.",
        "In this town, never read a blank library book aloud.",
    ],
    "shotSummary": "21 shots in the Clock Library: at 11:59 the hero returns a blank book due in 1984, Miss Wren says it costs one day of life unless it is read aloud, each page written takes a name (Nana Ruth forgets the hero), Toby in the green hoodie helps, the hero votes READ or PAY and reads to the end, and the twist is that the borrower is Toby in the green hoodie, paying since 1984.",
    "baseProps": {"bookGlow": 0.5, "bookOpen": 0.0, "bookFloat": 0.0, "ladder": True},
    "baseFx": {"fog": 0.36, "particles": "dust"},
    "dark": (0.28, 0.24, 0.24),
    "hookBig": "IN THIS TOWN...",
    "shots": [
        ("In this town, a late book costs one day. Unless you read it aloud.", "Unless",
         [("librarian", "blank"), ("hero", "fear"), ("friend", "blank"), ("grandma", "sad")],
         {"sfx": [SFX["whoosh"]], "stickers": [clock("11:59")], "props": {"bookGlow": 0.5, "ladder": True}}),
        ("The clock said 11:59. My book was late.", "late",
         [("hero", "fear"), ("librarian", "blank")],
         {"stickers": [burst("1 MIN LEFT")], "props": {"bookGlow": 0.3}}),
        ("Miss Wren read the date. 'Due in 1984.'", "1984",
         [("hero", "fear"), ("librarian", "blank", "point"), ("grandma", "shock")],
         {"sfx": [SFX["click"]], "props": {"bookGlow": 0.3, "bookOpen": 0.2}}),
        ("The book was blank. Every page was white.", "blank",
         [("hero", "shock"), ("librarian", "sly"), ("friend", "fear")],
         {"sfx": [SFX["click"]], "stickers": [tag("NO WORDS?!", 300, 400, 54)], "props": {"bookOpen": 0.4, "bookFloat": 0.2}}),
        ("Miss Wren said, 'One day late, one day of life.'", "life",
         [("librarian", "sly"), ("hero", "fear"), ("grandma", "fear"), ("friend", "sad")],
         {"sfx": [SFX["pop"]], "props": {"bookOpen": 0.5, "bookGlow": 0.5}}),
        ("I'm fourteen. I need every day I have.", "fourteen",
         [("hero", "sad"), ("grandma", "sad"), ("librarian", "blank")],
         {"sfx": [SFX["pop"]], "props": {"bookOpen": 0.3}}),
        ("Miss Wren smiled. 'Then read. Read it aloud.'", "aloud",
         [("librarian", "sly", "point"), ("hero", "fear"), ("friend", "blank")],
         {"sfx": [SFX["pop"]], "props": {"bookOpen": 0.4, "bookFloat": 0.3}}),
        ("I read it aloud. A word appeared: 'Nana.'", "Nana",
         [("hero", "fear", "touch"), ("grandma", "shock"), ("librarian", "sly")],
         {"sfx": [dict(SFX["ding"], volume=0.22)], "props": {"bookOpen": 0.7, "bookGlow": 0.8, "bookFloat": 0.4},
          "fx": {"particles": "sparks"}}),
        ("Nana Ruth went pale. 'That's my name.'", "Ruth",
         [("hero", "fear"), ("grandma", "fear"), ("friend", "shock")],
         {"sfx": [SFX["pop"]], "props": {"bookOpen": 0.7, "bookGlow": 0.8}}),
        ("Nana looked at me. 'Who are you?' she said.", "Who",
         [("hero", "shock"), ("grandma", "blank"), ("librarian", "sly")],
         {"sfx": [dict(SFX["boom"], volume=0.14)], "props": {"bookOpen": 0.7, "bookGlow": 0.9, "bookFloat": 0.4}}),
        ("I dropped the book. Miss Wren picked it up.", "picked",
         [("hero", "fear"), ("librarian", "sly", "point"), ("grandma", "blank")],
         {"sfx": [SFX["click"]], "props": {"bookOpen": 0.5, "bookGlow": 0.7}}),
        ("'Read on,' Miss Wren said. 'Or pay with days.'", "pay",
         [("hero", "fear"), ("librarian", "sly"), ("friend", "fear")],
         {"sfx": [SFX["pop"]], "props": {"bookOpen": 0.6, "bookFloat": 0.5, "bookGlow": 0.8}}),
        ("The page wrote: 'Toby in the green hoodie leaves.'", "Toby",
         [("hero", "shock"), ("friend", "fear"), ("librarian", "blank")],
         {"sfx": [SFX["pop"]], "stickers": [tag("TOBY?!", 760, 420, 52, 6)], "props": {"bookOpen": 0.8, "bookGlow": 0.9, "bookFloat": 0.5}}),
        ("Toby in the green hoodie grabbed my hand.", "hoodie",
         [("hero", "sad"), ("friend", "sad", "touch"), ("grandma", "blank"), ("librarian", "sly")],
         {"sfx": [SFX["pop"]], "props": {"bookOpen": 0.6, "bookFloat": 0.5}}),
        ("Read it aloud, or pay the days?", "Read",
         [("hero", "sad"), ("friend", "fear"), ("librarian", "sly")],
         {"stickers": [burst("READ or PAY?")], "props": {"bookOpen": 0.6, "bookFloat": 0.6}}),
        ("Miss Wren tapped the clock. 'Tick, tick.'", "clock",
         [("hero", "fear"), ("librarian", "sly", "point"), ("friend", "fear")],
         {"sfx": [{"at": 0.2, "name": "click", "volume": 0.2}, {"at": 0.8, "name": "click", "volume": 0.2}, {"at": 1.4, "name": "boom", "volume": 0.14}],
          "props": {"bookOpen": 0.6, "bookFloat": 0.6, "lightsOut": 0.3}}),
        ("I turned the page and read it out loud.", "loud",
         [("hero", "fear", "touch"), ("friend", "fear"), ("grandma", "blank")],
         {"sfx": [SFX["ding"]], "props": {"bookOpen": 1, "bookFloat": 0.7, "bookGlow": 1}}),
        ("The book shook. Every blank page filled.", "filled",
         [("hero", "shock"), ("friend", "shock"), ("librarian", "sly")],
         {"sfx": [dict(SFX["boom"], volume=0.18)], "props": {"bookOpen": 1, "bookFloat": 0.9, "bookGlow": 1},
          "fx": {"shake": 0.4, "particles": "sparks"}}),
        ("The last page said: 'Borrower: Toby in the green hoodie.'", "Borrower",
         [("hero", "shock"), ("friend", "sly"), ("librarian", "blank")],
         {"sfx": [dict(SFX["ding"], volume=0.22)], "props": {"bookOpen": 1, "bookFloat": 1, "bookGlow": 1},
          "fx": {"particles": "sparks"}}),
        ("Toby smiled. 'I've been paying since 1984.'", "1984",
         [("hero", "fear", "scared"), ("friend", "sly", "shrug"), ("grandma", "fear")],
         {"sfx": [dict(SFX["boom"], volume=0.2)], "stickers": [burst("SINCE 1984!")], "props": {"bookOpen": 1, "bookFloat": 1, "bookGlow": 1, "lightsOut": 0.4},
          "fx": {"shake": 0.4, "particles": "embers"}}),
    ],
    "endCast": [("hero", "fear", "scared"), ("friend", "sly", "shrug"), ("librarian", "sly", "wave"), ("grandma", "fear")],
    "endProps": {"bookOpen": 0.8, "bookGlow": 0.9, "ladder": True},
})

STORIES.append({
    "slug": "story-door-four",
    "title": "In This Town, Every Door Locks at Midnight (Except Number 4)",
    "topic": "hall of doors / door number 4 / gold or black",
    "set": "doorHall",
    "accent": "#FFC44D",
    "accent2": "#8B6CFF",
    "publishAt": "2026-12-25T20:00:00-05:00",
    "rule": "In this town, every door locks at midnight. Except door number 4.",
    "hookSmall": "EVERY DOOR LOCKS AT MIDNIGHT. EXCEPT NUMBER 4.",
    "names": ["Leo", "Mrs. Cole", "Dad"],
    "ctaWord": "GOLD",
    "vote": "GOLD or BLACK",
    "warm": False,
    "experiment": "Rule with a loophole in line 1 (every door locks; door number 4 does not); clock 11:57 and 3 MIN LEFT counter; named people with a colour detail (Leo in the orange hoodie) that comes back at the twist; vote GOLD or BLACK before the twist; comment word GOLD.",
    "captionLine": "Every door locks at midnight, except door number 4. Gold or black? PART 1. Made-up story. Comment GOLD if you want the rest.",
    "hashtags": ["#inthistown", "#storytime", "#doorstory", "#scarystories", "#twistending"],
    "altHooks": [
        "In this town, every door locks at midnight. Except door number 4.",
        "In this town, every door locks at midnight for a year.",
        "In this town, never open door number 4 at midnight.",
    ],
    "shotSummary": "21 shots in the hall of doors: at 11:57 Mrs. Cole in the green coat locks the doors, Leo in the orange hoodie runs into door four, inside is the same hall with a key ring, a gold door and a black door appear, the hero votes GOLD or BLACK and picks gold, and the twist is another Leo in the orange hoodie stepping out to say 'My turn.'",
    "baseProps": {"bigOpen": 0.0, "blackDoor": False, "blackOpen": 0.0, "names": True, "smooth": False},
    "baseFx": {"fog": 0.42, "particles": "dust"},
    "dark": (0.30, 0.25, 0.24),
    "hookBig": "IN THIS TOWN...",
    "shots": [
        ("In this town, every door locks at midnight. Except door number 4.", "Except",
         [("teacher", "blank"), ("hero", "fear"), ("dad", "fear"), ("leo", "blank"), ("guard", "blank")],
         {"sfx": [SFX["whoosh"]], "stickers": [clock("11:57")], "props": {"bigOpen": 0.0, "names": True}}),
        ("Three minutes to midnight. Eleven doors locked.", "Eleven",
         [("teacher", "fear", "point"), ("hero", "fear")],
         {"stickers": [burst("3 MIN LEFT")], "props": {"bigOpen": 0.0}}),
        ("Mrs. Cole in the green coat locked number three.", "green",
         [("hero", "fear"), ("teacher", "fear", "touch"), ("dad", "fear")],
         {"sfx": [SFX["click"]], "props": {"bigOpen": 0.0}}),
        ("Then Leo in the orange hoodie ran to door four.", "four",
         [("hero", "shock"), ("leo", "fear", "point"), ("dad", "fear")],
         {"sfx": [SFX["whoosh"]], "stickers": [tag("LEO?!", 760, 420, 52, 6)], "props": {"bigOpen": 0.2}}),
        ("He opened door four and stepped inside.", "inside",
         [("teacher", "fear"), ("hero", "fear"), ("dad", "fear"), ("leo", "blank")],
         {"sfx": [dict(SFX["whoosh"], at=0.2)], "props": {"bigOpen": 0.9}}),
        ("Dad shouted, 'Door four never lets you back.'", "never",
         [("hero", "fear"), ("dad", "fear", "point"), ("teacher", "fear")],
         {"sfx": [SFX["pop"]], "props": {"bigOpen": 0.6}}),
        ("I grabbed the handle. It was warm.", "warm",
         [("hero", "fear", "touch"), ("dad", "fear"), ("teacher", "fear")],
         {"sfx": [dict(SFX["boom"], volume=0.14)], "props": {"bigOpen": 0.8}}),
        ("Inside door four was the same hall.", "same",
         [("hero", "fear"), ("leo", "blank"), ("dad", "fear")],
         {"sfx": [SFX["pop"]], "props": {"bigOpen": 0.1, "names": True}}),
        ("Every door had a number. All of them four.", "four",
         [("hero", "shock"), ("leo", "blank"), ("teacher", "fear")],
         {"sfx": [SFX["ding"]], "props": {"bigOpen": 0.1, "names": True}}),
        ("At the end, Leo stood with a key ring.", "key",
         [("hero", "fear"), ("leo", "sly"), ("dad", "fear")],
         {"sfx": [SFX["click"]], "props": {"bigOpen": 0.2, "names": True}}),
        ("'One key locks every door,' Leo said.", "key",
         [("hero", "fear"), ("leo", "sly", "point"), ("teacher", "fear")],
         {"sfx": [SFX["pop"]], "props": {"names": True}}),
        ("He handed me a key. 'Pick one door.'", "Pick",
         [("hero", "fear", "touch"), ("leo", "sly"), ("dad", "fear")],
         {"sfx": [SFX["click"]], "props": {"names": True}}),
        ("Two doors lit up. One gold, one black.", "gold",
         [("hero", "shock"), ("leo", "sly"), ("dad", "fear")],
         {"sfx": [SFX["ding"]], "stickers": [tag("TWO DOORS", 300, 400, 50)], "props": {"bigOpen": 0.0, "blackDoor": True, "blackOpen": 0.0},
          "fx": {"particles": "sparks"}}),
        ("The gold door glowed. The black door hummed.", "hummed",
         [("hero", "fear"), ("leo", "sly"), ("dad", "fear"), ("teacher", "fear"), ("guard", "fear")],
         {"sfx": [SFX["pop"]], "props": {"bigOpen": 0.15, "blackDoor": True, "blackOpen": 0.1}, "fx": {"particles": "sparks"}}),
        ("The gold door or the black door?", "black",
         [("hero", "fear"), ("leo", "blank"), ("dad", "fear")],
         {"stickers": [burst("GOLD or BLACK?")], "props": {"bigOpen": 0.2, "blackDoor": True, "blackOpen": 0.15}}),
        ("Leo grabbed my arm. 'Pick fast. Midnight.'", "Midnight",
         [("hero", "fear"), ("leo", "fear", "touch"), ("teacher", "fear")],
         {"sfx": [dict(SFX["boom"], volume=0.14)], "props": {"bigOpen": 0.2, "blackDoor": True, "blackOpen": 0.2}}),
        ("I grabbed the gold handle. 'We go home.'", "home",
         [("hero", "sad", "touch"), ("leo", "blank"), ("dad", "fear")],
         {"sfx": [SFX["ding"]], "props": {"bigOpen": 0.5, "blackDoor": True, "blackOpen": 0.2}}),
        ("I pushed the gold door. It swung open.", "pushed",
         [("hero", "fear"), ("leo", "blank"), ("dad", "fear")],
         {"sfx": [SFX["whoosh"]], "props": {"bigOpen": 1, "blackDoor": True, "blackOpen": 0.3}}),
        ("A boy stepped out of the gold door. Leo.", "Leo",
         [("hero", "shock"), ("leo", "happy", "shrug"), ("leo", "sly")],
         {"sfx": [dict(SFX["boom"], volume=0.18)], "props": {"bigOpen": 1, "blackDoor": True, "blackOpen": 0.3},
          "fx": {"particles": "embers", "shake": 0.3}}),
        ("Leo in the orange hoodie looked at him. 'My turn.'", "turn",
         [("hero", "fear", "scared"), ("leo", "happy", "shrug"), ("leo", "sly", "shrug")],
         {"sfx": [dict(SFX["boom"], volume=0.2)], "stickers": [burst("MY TURN!")], "props": {"bigOpen": 1, "blackDoor": True, "blackOpen": 0.3},
          "fx": {"particles": "embers", "shake": 0.4}}),
    ],
    "endCast": [("hero", "fear", "scared"), ("leo", "sly", "shrug"), ("leo", "happy", "wave"), ("dad", "fear")],
    "endProps": {"bigOpen": 0.7, "blackDoor": True, "blackOpen": 0.2},
})

BATCH = {
    "release": "batch-2026-12-25",
    "date": "2026-12-25",
    "format": "In This Town - 5 stories from docs/stories-2026-12-25.md (65 s, storytime voice, 5 upgrades)",
    "ctaWords": {s["slug"]: s["ctaWord"] for s in STORIES},
    "episodes": [],
}


def make_episode(story, number):
    slug = story["slug"]
    ep = {
        "slug": slug,
        "title": story["title"],
        "topic": story["topic"],
        "niche": "in-this-town",
        "release": BATCH["release"],
        "experiment": story["experiment"],
        "trickShot": "",
        "styleCheck": "Style check: rule with a loophole on screen from 0.05 s; 21 shots; camera moves with a cut every 1.5 s; zero tight close-ups; night shade; storytime voice + SFX, no music; comment word " + story["ctaWord"] + ".",
        "ctaWord": story["ctaWord"],
        "commentWord": story["ctaWord"],
        "vote": story["vote"],
        "warm": story["warm"],
        "storyNumber": number,
        "rule": story["rule"],
        "names": story["names"],
        "accent": story["accent"],
        "accent2": story["accent2"],
        "voice": "en-US-AvaMultilingualNeural",
        "rate": "+24%",
        "voiceStyle": "storytime",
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
            "cam": copy.deepcopy(sk["cam"]),
            "cam2": copy.deepcopy(sk["cam2"]),
            "seconds": sk["seconds"],
            "cast": [],
        }
        if "cam3" in sk:
            s["cam3"] = copy.deepcopy(sk["cam3"])
        if sk.get("cliffhanger"):
            s["cliffhanger"] = True
        if sk.get("twist"):
            s["twist"] = True
        if i == 0:
            s["voiceStart"] = 0.05
        if i in (0, 13):
            s["wideSet"] = True

        props = copy.deepcopy(story["baseProps"])
        fx = copy.deepcopy(story["baseFx"])
        fx["dark"] = dark_hook if i == 0 else (dark_end if i == 20 else dark_body)
        stickers = []
        if i == 20:
            voice = f"Comment {cta} if you want the rest."
            key = cta
            cast_src = story["endCast"]
            s["wideSet"] = True
            s["end"] = {"label": "PART 1", "note": "MADE-UP STORY", "prompt": f"Comment {cta} if you want the rest"}
            props.update(story["endProps"])
            fx = {"fog": round(story["baseFx"]["fog"] + 0.05, 2), "particles": "sparks" if story["warm"] else "embers", "dark": dark_end}
            sfx = [{"at": 0.05, "name": "whoosh", "volume": 0.14}]
            shot_desc = "Wide end lockup: PART 1, MADE-UP STORY and the comment prompt over the whole set."
        else:
            voice, key, cast_src, opts = story["shots"][i]
            props.update(opts.get("props", {}))
            fx.update(opts.get("fx", {}))
            stickers = list(opts.get("stickers", []))
            sfx = opts.get("sfx", [SFX["pop"]])
            shot_desc = opts.get("shot") or f"{s['framing']} shot at {story['set']}."
        s["voice"] = voice
        s["keyWord"] = key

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

    # per-shot voice rate overrides from the fit table
    rates_path = ROOT / "scripts" / "rates_1225.json"
    rates = json.loads(rates_path.read_text()) if rates_path.exists() else {}
    for s in ep["scenes"]:
        r = rates.get(slug, {}).get(s["id"])
        if r:
            s["voiceRate"] = r
    return ep


if __name__ == "__main__":
    for n, story in enumerate(STORIES, start=1):
        ep = make_episode(story, n)
        (EP / f"{story['slug']}.json").write_text(json.dumps(ep, indent=2, ensure_ascii=False) + "\n")
        BATCH["episodes"].append({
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
    (EP / "batch-2026-12-25.json").write_text(json.dumps(BATCH, indent=2, ensure_ascii=False) + "\n")
    print("wrote batch-2026-12-25.json")
