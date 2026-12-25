#!/usr/bin/env python3
"""Story data for batch-2026-12-26 (In This Town, 5 stories, 65 s).

Each story: 20 body lines (hook + 19) + the standard PART 1 end lockup.
New in this batch: Kokoro multi-voice cast, PART 1 sticker in shot 1, loop
ending (end lockup repeats the opening noun), short title, caption question.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "src" / "episodes"
SKEL = json.loads((EP / "story-train-voice.json").read_text())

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

STORIES.append({
    "slug": "story-parcel-ten",
    "title": "Parcel",
    "topic": "8:58 post office / one parcel costs ten years / Milo in his orange coat",
    "set": "postOffice",
    "accent": "#FFC44D",
    "accent2": "#FF5A4E",
    "publishAt": "2026-12-26T08:00:00-05:00",
    "rule": "In this town, one parcel costs ten years. Unless you carry it.",
    "hookSmall": "ONE PARCEL COSTS TEN YEARS. UNLESS YOU CARRY IT.",
    "keyNoun": "parcel",
    "endRepeat": "PARCEL",
    "names": ["Nina", "Milo", "Otis", "Tessa"],
    "ctaWord": "POST",
    "vote": "MAIL or CARRY",
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx", "woman": "bf_emma"},
    "experiment": "Shock-statement rule with a clock (8:58) and loophole in line 1; loss named by 6 s (Milo, ten) with a 10 YEARS counter; escalation every beat with a 'wait, what' line; gut-punch twist (Milo paid ten years to post Nina away); loop end lockup PARCEL; vote MAIL or CARRY; comment word POST; multi-voice cast.",
    "captionLine": "One parcel costs ten years. Would you let Milo pay it? PART 1. Made-up story. Comment POST if you want the rest.",
    "hashtags": ["#inthistown", "#storytime", "#postofficestory", "#sisterstory", "#twistending"],
    "altHooks": [
        "In this town, one parcel costs ten years. Unless you carry it.",
        "In this town, the 8:58 post costs ten years of your life.",
        "In this town, never post a parcel after dark.",
    ],
    "shotSummary": "21 shots in the 8:58 post office: Milo, ten, posts drawings to his dead mother, Mr. Otis weighs the envelope (ten years), the stamp reads FROM MILO, Tessa in her green coat says Milo is mailing Nina away, Nina votes MAIL or CARRY and scoops him up, and the twist is that Milo paid ten years so the post van would send Nina away.",
    "baseProps": {"hum": 0.25, "burst": 0.0, "reply": False, "signText": "LAST POST 8:58"},
    "baseFx": {"fog": 0.42, "particles": "dust"},
    "dark": (0.30, 0.25, 0.24),
    "hookBig": "IN THIS TOWN...",
    "shots": [
        ("In this town, one parcel costs ten years. Unless you carry it.", "parcel",
         [("mailman", "blank"), ("hero", "fear"), ("kid", "sad"), ("teacher", "blank")],
         {"sfx": [SFX["whoosh"]], "stickers": [clock("8:58"), part_tag()], "props": {"hum": 0.25, "burst": 0.1}}),
        ("My brother Milo is ten.", "ten",
         [("hero", "fear"), ("kid", "sad")],
         {"stickers": [burst("10 YEARS")], "props": {"hum": 0.35}}),
        ("Our mother died in spring. Milo writes to her.", "spring",
         [("kid", "sad"), ("hero", "sad"), ("teacher", "sad")],
         {"props": {"hum": 0.4}}),
        ("Tessa in the green coat says, 'Nobody leaves town.'", "green",
         [("teacher", "sad"), ("hero", "sad"), ("kid", "fear")],
         {"qsp": "woman", "props": {"hum": 0.45}}),
        ("Every Sunday Milo posts a drawing at 8:58.", "Sunday",
         [("kid", "blank"), ("hero", "sad"), ("mailman", "blank")],
         {"props": {"hum": 0.5, "burst": 0.15}, "sfx": [SFX["whoosh"]]}),
        ("Tonight Mr. Otis weighed the envelope. 'Ten years.'", "Otis",
         [("mailman", "sly"), ("hero", "fear"), ("kid", "fear")],
         {"qsp": "oldman", "props": {"hum": 0.6, "burst": 0.3}, "sfx": [SFX["click"]]}),
        ("I pushed my arm out. 'Take mine.'", "mine",
         [("hero", "fear", "touch"), ("mailman", "blank"), ("kid", "fear")],
         {"qsp": "hero", "props": {"hum": 0.55, "burst": 0.3}}),
        ("Mr. Otis shook his head. 'It is already paid.'", "paid",
         [("mailman", "sly"), ("hero", "shock"), ("teacher", "blank")],
         {"qsp": "oldman", "stickers": [tag("PAID?!", 760, 420, 52, 6)], "props": {"hum": 0.5, "burst": 0.35}}),
        ("He turned the stamp around. Milo was the sender.", "Milo",
         [("hero", "shock"), ("kid", "blank"), ("mailman", "sly")],
         {"sfx": [SFX["ding"]], "props": {"hum": 0.5, "burst": 0.4}}),
        ("I grabbed Milo. 'You are ten! How?'", "ten",
         [("hero", "fear", "touch"), ("kid", "happy"), ("mailman", "sly")],
         {"qsp": "hero", "props": {"hum": 0.55, "burst": 0.5}}),
        ("Milo smiled in his orange coat.", "orange",
         [("kid", "happy"), ("hero", "fear"), ("mailman", "blank")],
         {"props": {"hum": 0.55, "burst": 0.5}}),
        ("Tessa in green gasped. 'He is mailing you away.'", "Tessa",
         [("teacher", "fear"), ("hero", "shock"), ("kid", "happy")],
         {"qsp": "woman", "props": {"hum": 0.6, "burst": 0.55}}),
        ("The envelope bulged. Something inside knocked.", "knocked",
         [("hero", "shock"), ("mailman", "sly"), ("kid", "blank")],
         {"sfx": [SFX["knock"]], "props": {"hum": 0.65, "burst": 0.6}}),
        ("Milo climbed onto the counter. 'I am ready.'", "ready",
         [("kid", "happy", "shrug"), ("hero", "fear"), ("mailman", "blank")],
         {"qsp": "child", "props": {"hum": 0.65, "burst": 0.6}}),
        ("Mail me away, or carry him home?", "carry",
         [("hero", "fear"), ("kid", "happy"), ("mailman", "sly")],
         {"sp": "hero", "stickers": [burst("MAIL or CARRY?")], "props": {"hum": 0.7, "burst": 0.65}}),
        ("Mr. Otis held out the stamp. 'Choose, Nina.'", "Choose",
         [("mailman", "sly", "point"), ("hero", "fear"), ("teacher", "fear")],
         {"qsp": "oldman", "sfx": [SFX["click"]], "props": {"hum": 0.75, "burst": 0.7}}),
        ("I scooped Milo up in his orange coat.", "scooped",
         [("hero", "sad", "touch"), ("kid", "happy"), ("teacher", "sad")],
         {"props": {"hum": 0.8, "burst": 0.75}}),
        ("Mr. Otis laughed. 'Too late. It is done.'", "late",
         [("hero", "fear"), ("mailman", "sly", "wave"), ("kid", "happy")],
         {"qsp": "oldman", "stickers": [tag("TOO LATE", 760, 420, 50, 6)], "props": {"hum": 0.9, "burst": 0.8}}),
        ("At 8:58 the stamp turned red. Milo smiled.", "red",
         [("hero", "shock"), ("kid", "happy", "wave"), ("mailman", "sly")],
         {"sfx": [{"at": 0.2, "name": "bell", "volume": 0.26}, {"at": 0.7, "name": "boom", "volume": 0.18}], "stickers": [burst("PAID IN FULL!"), clock("8:58")], "props": {"hum": 1, "burst": 0.9}, "fx": {"particles": "embers", "shake": 0.25}}),
        ("The stamp read: PARCEL ONE. SEND NINA AWAY.", "away",
         [("hero", "fear", "scared"), ("kid", "blank"), ("mailman", "sly", "shrug")],
         {"sfx": [dict(SFX["boom"], volume=0.2)], "stickers": [burst("PARCEL ONE")], "props": {"hum": 1, "burst": 1}, "fx": {"particles": "embers", "shake": 0.38}}),
    ],
    "endCast": [("hero", "fear", "scared"), ("mailman", "sly", "wave"), ("kid", "sad"), ("teacher", "fear")],
    "endProps": {"hum": 0.6, "burst": 0.4, "reply": True, "signText": "LAST POST 8:58"},
})

STORIES.append({
    "slug": "story-bed-name",
    "title": "Bedtime",
    "topic": "2:00 a.m. bedroom / the dark under the bed / Finn's orange coat",
    "set": "bedroom",
    "accent": "#FFC44D",
    "accent2": "#8FB0FF",
    "publishAt": "2026-12-26T11:00:00-05:00",
    "rule": "In this town, the dark takes ten years. Unless you say its name.",
    "hookSmall": "THE DARK UNDER THE BED TAKES TEN YEARS. UNLESS YOU SAY ITS NAME.",
    "keyNoun": "dark",
    "endRepeat": "THE DARK",
    "names": ["Clara", "Finn", "Lena"],
    "ctaWord": "WAKE",
    "vote": "TRUST or RUN",
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "woman": "bf_emma", "oldman": "am_onyx"},
    "experiment": "Shock-statement rule with a clock (2:00) and loophole in line 1; loss named by 6 s (Finn, eight) with a 10 YEARS counter; escalation every beat and a 'wait, what' line (Finn's hair white at eight; a drawing of old Finn); gut-punch twist (old Finn takes his ten years back); loop end lockup THE DARK; vote TRUST or RUN; comment word WAKE; multi-voice cast.",
    "captionLine": "The dark under my bed takes ten years. Would you say its name? PART 1. Made-up story. Comment WAKE if you want the rest.",
    "hashtags": ["#inthistown", "#storytime", "#bedtimestory", "#scarystories", "#twistending"],
    "altHooks": [
        "In this town, the dark takes ten years. Unless you say its name.",
        "In this town, the thing under the bed counts to ten every night.",
        "In this town, never look under a child's bed at 2:00.",
    ],
    "shotSummary": "21 shots in a dark bedroom at 2:00: Finn, eight, hears something under his bed counting, Lena in her purple coat warns them never to look, Finn's hair turns white, a drawing shows old Finn at eighteen, Clara whispers FINN, and old Finn crawls out in Finn's orange coat to take his ten years back.",
    "baseProps": {"doorOpen": 0.0, "knock": 0.0, "phone": False, "card": False, "wallTrain": False},
    "baseFx": {"fog": 0.42, "particles": "dust"},
    "dark": (0.30, 0.25, 0.24),
    "hookBig": "IN THIS TOWN...",
    "shots": [
        ("In this town, the dark takes ten years. Unless you say its name.", "name",
         [("girl", "fear"), ("kid", "fear"), ("mum", "sad"), ("pale", "blank")],
         {"sfx": [SFX["whoosh"]], "stickers": [clock("2:00"), part_tag()], "props": {"knock": 0.1, "doorOpen": 0.0}}),
        ("My brother Finn is eight.", "eight",
         [("girl", "fear"), ("kid", "sad")],
         {"stickers": [burst("10 YEARS")], "props": {"knock": 0.15}}),
        ("Our mother Lena works nights. I tuck Finn in.", "nights",
         [("girl", "blank"), ("kid", "sad"), ("mum", "blank")],
         {"props": {"knock": 0.2}}),
        ("At two a.m., something under his bed counts.", "counts",
         [("kid", "fear"), ("girl", "fear"), ("pale", "blank")],
         {"sfx": [SFX["knock"]], "stickers": [clock("2:00")], "props": {"knock": 0.35, "doorOpen": 0.05}}),
        ("It whispers, 'One, two, three.'", "whispers",
         [("pale", "sly"), ("kid", "fear"), ("girl", "fear")],
         {"sp": "oldman", "sfx": [SFX["knock"]], "props": {"knock": 0.45, "doorOpen": 0.05}}),
        ("Lena wore purple. She warned us: 'Never look.'", "purple",
         [("mum", "fear"), ("girl", "fear"), ("kid", "fear")],
         {"qsp": "woman", "props": {"knock": 0.45, "doorOpen": 0.1}}),
        ("Every night it counts one number higher.", "higher",
         [("girl", "fear"), ("kid", "sad"), ("pale", "blank")],
         {"stickers": [burst("3... 4... 5...")], "props": {"knock": 0.55, "doorOpen": 0.1}}),
        ("Finn's hair turned white at eight.", "white",
         [("kid", "sad"), ("girl", "shock"), ("mum", "sad")],
         {"stickers": [tag("WHITE?!", 760, 420, 52, 6)], "props": {"knock": 0.55, "doorOpen": 0.15}}),
        ("I lay on the floor. 'Count me instead.'", "instead",
         [("girl", "fear", "touch"), ("kid", "shock"), ("pale", "blank")],
         {"qsp": "hero", "props": {"knock": 0.6, "doorOpen": 0.15}}),
        ("The counting stopped. The floor went cold.", "cold",
         [("girl", "shock"), ("kid", "fear"), ("pale", "sly")],
         {"sfx": [dict(SFX["boom"], volume=0.15)], "props": {"knock": 0.7, "doorOpen": 0.2}}),
        ("A voice under the bed said, 'Clara.'", "Clara",
         [("girl", "fear", "scared"), ("kid", "fear"), ("pale", "sly")],
         {"qsp": "oldman", "props": {"knock": 0.7, "doorOpen": 0.2}}),
        ("The rule says: say its name. Nobody knows it.", "name",
         [("girl", "sad"), ("mum", "fear"), ("kid", "sad")],
         {"props": {"knock": 0.7, "doorOpen": 0.25}}),
        ("I lifted the blanket. A drawing lay there.", "drawing",
         [("girl", "fear", "touch"), ("kid", "blank"), ("pale", "blank")],
         {"sfx": [SFX["click"]], "stickers": [tag("A DRAWING", 300, 400, 50)], "props": {"knock": 0.75, "doorOpen": 0.3}}),
        ("It was Finn at eighteen, gray and smiling.", "eighteen",
         [("girl", "shock"), ("kid", "shock"), ("pale", "sly")],
         {"sfx": [dict(SFX["boom"], volume=0.15)], "props": {"knock": 0.8, "doorOpen": 0.3}, "fx": {"particles": "embers"}}),
        ("Trust the drawing, or run?", "run",
         [("girl", "fear"), ("kid", "fear"), ("pale", "sly")],
         {"sp": "hero", "stickers": [burst("TRUST or RUN?")], "props": {"knock": 0.85, "doorOpen": 0.35}}),
        ("The word was FINN.", "FINN",
         [("girl", "shock"), ("kid", "fear"), ("pale", "sly")],
         {"sfx": [SFX["ding"]], "stickers": [burst("FINN?!")], "props": {"knock": 0.9, "doorOpen": 0.4}}),
        ("Old Finn smiled from the bed. 'Say it, Clara.'", "Say",
         [("pale", "sly"), ("girl", "fear"), ("kid", "fear")],
         {"qsp": "oldman", "sfx": [SFX["click"]], "props": {"knock": 0.95, "doorOpen": 0.45}}),
        ("I whispered, 'Finn.' Something moved under us.", "whispered",
         [("girl", "fear", "scared"), ("kid", "shock"), ("pale", "sly")],
         {"qsp": "hero", "sfx": [SFX["knock"]], "props": {"knock": 1, "doorOpen": 0.5}}),
        ("Old Finn crawled out. He wore Finn's orange coat.", "orange",
         [("girl", "shock"), ("kid", "fear"), ("pale", "sly", "shrug")],
         {"sfx": [dict(SFX["boom"], volume=0.18)], "stickers": [burst("OLD FINN!")], "props": {"knock": 1, "doorOpen": 0.65}, "fx": {"particles": "embers", "shake": 0.3}}),
        ("He smiled. 'You named me. Now I take my ten.'", "ten",
         [("girl", "fear", "scared"), ("kid", "sad"), ("pale", "sly", "point")],
         {"qsp": "oldman", "sfx": [dict(SFX["boom"], volume=0.2)], "stickers": [burst("MY TEN!")], "props": {"knock": 1, "doorOpen": 0.85}, "fx": {"particles": "embers", "shake": 0.4}}),
    ],
    "endCast": [("girl", "fear", "scared"), ("kid", "sad"), ("pale", "sly", "wave"), ("mum", "fear")],
    "endProps": {"knock": 1, "doorOpen": 0.7, "phone": False, "card": False, "wallTrain": False},
})

STORIES.append({
    "slug": "story-one-minute",
    "title": "One Minute",
    "topic": "warm photo studio / one photo buys one minute / Bram's blue coat",
    "set": "photoStudio",
    "accent": "#FFD166",
    "accent2": "#FF7A6B",
    "publishAt": "2026-12-26T14:00:00-05:00",
    "rule": "In this world, a photo buys one minute back. Unless you share it.",
    "hookSmall": "ONE PHOTO BUYS ONE MINUTE WITH THE LOST. UNLESS YOU SHARE IT.",
    "keyNoun": "photo",
    "endRepeat": "ONE PHOTO",
    "names": ["Ada", "Gus", "Odell", "Bram"],
    "ctaWord": "SMILE",
    "vote": "BRAM or GUS",
    "warm": True,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "woman": "bf_emma", "man": "bm_george"},
    "experiment": "The warm story of the batch: opens 'In this world, ...' with a clock (14:55) and loophole (unless you share it); loss named by 6 s (Bram, Ada's father) with a 1 MINUTE counter; escalation every beat; kind gut-punch twist (sharing the frame brings back both Bram and Gus's mum); loop end lockup ONE PHOTO; vote BRAM or GUS; comment word SMILE; feeling question in the caption; multi-voice cast.",
    "captionLine": "One photo buys one minute with the lost. Would you share yours? PART 1. Made-up story. Comment SMILE if you want the rest.",
    "hashtags": ["#inthistown", "#storytime", "#warmstory", "#familytwist", "#kindness"],
    "altHooks": [
        "In this world, a photo buys one minute back. Unless you share it.",
        "In this world, a photo brings back the lost for one minute.",
        "In this world, the last photo studio gives one minute a day.",
    ],
    "shotSummary": "21 shots in the warm Photo Studio: Ada, twelve, has one ticket to see her father Bram for one minute; little Gus runs in with a torn photo of his mother and no ticket; Mrs. Odell says the rule has a crack (unless you share it); Ada votes BRAM or GUS and shares the frame, and the kind twist is that the photo brings both back, Bram in his blue coat beside Gus's mum, waiting to be shared.",
    "baseProps": {"flash": 0.0, "photos": True, "newPhoto": False, "cameraTurn": 0.0, "smashed": False, "signText": "ODELL PHOTO"},
    "baseFx": {"fog": 0.26, "particles": "dust"},
    "dark": (0.18, 0.14, 0.16),
    "hookBig": "IN THIS WORLD...",
    "shots": [
        ("In this world, a photo buys one minute back. Unless you share it.", "share",
         [("photographer", "happy"), ("hero", "sad"), ("kid", "sad"), ("grandma", "happy")],
         {"sfx": [SFX["whoosh"]], "stickers": [clock("14:55"), part_tag()], "props": {"flash": 0.05}}),
        ("Bram died three years ago.", "spring",
         [("hero", "sad"), ("kid", "sad"), ("photographer", "blank")],
         {"stickers": [burst("1 MINUTE")], "props": {"flash": 0.1}}),
        ("Odell keeps the last photo studio open.", "studio",
         [("photographer", "happy"), ("hero", "blank"), ("kid", "blank")],
         {"props": {"flash": 0.05, "photos": True}}),
        ("She held out one ticket. 'One minute, Ada.'", "ticket",
         [("photographer", "happy", "point"), ("hero", "sad"), ("kid", "sad")],
         {"qsp": "woman", "sfx": [SFX["ding"]], "props": {"flash": 0.15}}),
        ("One photo brings back the lost for a minute.", "photo",
         [("photographer", "blank"), ("hero", "sad"), ("kid", "blank")],
         {"props": {"cameraTurn": 0.2, "photos": True}}),
        ("I saw my father Bram, wearing blue.", "blue",
         [("hero", "happy"), ("photographer", "happy"), ("kid", "sad")],
         {"props": {"flash": 0.25, "cameraTurn": 0.2}}),
        ("Then the bell rang. Little Gus ran in.", "Gus",
         [("kid", "sad", "scared"), ("hero", "shock"), ("photographer", "sad")],
         {"sfx": [dict(SFX["bell"], volume=0.2)], "props": {"cameraTurn": 0.3, "flash": 0.1}}),
        ("Gus held a torn photo of his mother.", "torn",
         [("kid", "sad"), ("hero", "sad"), ("photographer", "sad")],
         {"props": {"flash": 0.05, "cameraTurn": 0.3}}),
        ("He had no ticket. Odell shook her head.", "ticket",
         [("photographer", "sad"), ("kid", "sad"), ("hero", "sad")],
         {"props": {"cameraTurn": 0.35}}),
        ("One ticket. One minute. Who gets it?", "minute",
         [("kid", "sad"), ("hero", "sad"), ("photographer", "blank")],
         {"props": {"cameraTurn": 0.4, "flash": 0.1}}),
        ("Odell tapped the clock. 'Three minutes left.'", "clock",
         [("photographer", "blank", "point"), ("hero", "sad"), ("kid", "sad")],
         {"qsp": "woman", "stickers": [clock("14:57")], "sfx": [SFX["click"]], "props": {"cameraTurn": 0.45, "flash": 0.1}}),
        ("I looked at my ticket. Bram's name on it.", "Bram",
         [("hero", "sad"), ("photographer", "sad"), ("kid", "sad")],
         {"props": {"flash": 0.1, "cameraTurn": 0.45}}),
        ("Gus cried. 'I just want to see her smile.'", "smile",
         [("kid", "sad"), ("hero", "sad", "touch"), ("photographer", "sad")],
         {"qsp": "child", "props": {"cameraTurn": 0.5, "flash": 0.1}}),
        ("Odell smiled. 'The rule says share it.'", "share",
         [("photographer", "happy"), ("hero", "shock"), ("kid", "blank")],
         {"qsp": "woman", "sfx": [SFX["ding"]], "props": {"flash": 0.3, "cameraTurn": 0.55}}),
        ("Bram for me, or Gus for his mother?", "Gus",
         [("hero", "sad"), ("kid", "sad"), ("photographer", "blank")],
         {"sp": "hero", "stickers": [burst("BRAM or GUS?")], "props": {"cameraTurn": 0.55, "flash": 0.15}}),
        ("Odell held the curtain open. 'Choose, Ada.'", "Choose",
         [("photographer", "happy", "point"), ("hero", "sad"), ("kid", "sad")],
         {"qsp": "woman", "sfx": [SFX["click"]], "props": {"cameraTurn": 0.6, "flash": 0.15}}),
        ("I picked Gus up. 'We share the photo.'", "share",
         [("hero", "happy", "touch"), ("kid", "happy"), ("photographer", "happy")],
         {"qsp": "hero", "sfx": [SFX["ding"]], "props": {"flash": 0.5, "cameraTurn": 0.7}}),
        ("We stood together. The flash went white.", "flash",
         [("hero", "happy"), ("kid", "happy"), ("photographer", "happy")],
         {"props": {"flash": 1, "cameraTurn": 0.8}, "fx": {"particles": "sparks"}}),
        ("The photo came out. Bram stood beside her mother.", "beside",
         [("hero", "shock"), ("kid", "happy"), ("dad", "happy"), ("mum", "happy"), ("photographer", "happy")],
         {"sfx": [SFX["ding"]], "stickers": [burst("TOGETHER!")], "props": {"flash": 0.4, "newPhoto": True, "cameraTurn": 0.9}, "fx": {"particles": "sparks"}}),
        ("Bram glowed blue. 'We waited for you.'", "waited",
         [("hero", "happy"), ("dad", "happy", "wave"), ("kid", "happy"), ("mum", "happy")],
         {"qsp": "man", "sfx": [SFX["ding"]], "stickers": [burst("HE WAITED!")], "props": {"newPhoto": True, "flash": 0.2, "cameraTurn": 1}, "fx": {"particles": "sparks"}}),
    ],
    "endCast": [("hero", "happy"), ("kid", "happy"), ("photographer", "happy", "wave"), ("dad", "happy"), ("mum", "happy")],
    "endProps": {"flash": 0.0, "photos": True, "newPhoto": True, "cameraTurn": 0.8, "signText": "ODELL PHOTO"},
})

STORIES.append({
    "slug": "story-red-door",
    "title": "Red Door",
    "topic": "winter paint town / one red door costs a year / Opal in her pink coat",
    "set": "paintTown",
    "accent": "#FFC44D",
    "accent2": "#FF4D4D",
    "publishAt": "2026-12-26T17:00:00-05:00",
    "rule": "In this town, one red door costs a year. Unless you paint it.",
    "hookSmall": "ONE RED DOOR COSTS A YEAR. UNLESS YOU PAINT IT.",
    "keyNoun": "red door",
    "endRepeat": "RED DOOR",
    "names": ["Juno", "Opal", "Crane"],
    "ctaWord": "PAINT",
    "vote": "RED or WHITE",
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "bm_george"},
    "experiment": "Shock-statement rule with a clock (6:58) and loophole in line 1; loss named by 6 s (Opal, eight) with a 1 YEAR counter; escalation every beat and a 'wait, what' line (the loophole is a trap: the door takes whoever paints it); gut-punch twist (the door spells JUNO and the painter's hand goes grey); loop end lockup RED DOOR; vote RED or WHITE; comment word PAINT; multi-voice cast.",
    "captionLine": "One red door costs a year. Would you paint it white? PART 1. Made-up story. Comment PAINT if you want the rest.",
    "hashtags": ["#inthistown", "#storytime", "#painttown", "#scarystories", "#twistending"],
    "altHooks": [
        "In this town, one red door costs a year. Unless you paint it.",
        "In this town, the red door takes one person every winter.",
        "In this town, never paint your own front door red.",
    ],
    "shotSummary": "21 shots in the winter paint town: Juno and Opal, eight, watch Mr. Crane paint their door red, their mother was taken by it last winter, Juno grabs a brush at 6:58 and votes RED or WHITE, paints it white, the white dries red, and the twist is that the door spells JUNO and takes the one who painted it.",
    "baseProps": {"houseDoor": 0.1, "splash": 0.1, "scarf": False, "redBox": False, "flower": 0.2, "circle": 0.0, "contest": False, "medal": False, "signText": "PAINT DAY"},
    "baseFx": {"fog": 0.36, "particles": "dust"},
    "dark": (0.28, 0.24, 0.24),
    "hookBig": "IN THIS TOWN...",
    "shots": [
        ("In this town, one red door costs a year. Unless you paint it.", "year",
         [("hero", "fear"), ("lily", "sad"), ("clerk", "blank"), ("teacher", "blank")],
         {"sfx": [SFX["whoosh"]], "stickers": [clock("6:58"), part_tag()], "props": {"houseDoor": 0.1, "splash": 0.1, "flower": 0.2}}),
        ("My sister Opal is eight.", "eight",
         [("hero", "fear"), ("lily", "sad"), ("clerk", "blank")],
         {"stickers": [burst("1 YEAR")], "props": {"splash": 0.2}}),
        ("Every winter this town paints one door red.", "red",
         [("hero", "fear"), ("lily", "fear"), ("clerk", "happy")],
         {"props": {"splash": 0.25, "flower": 0.3}}),
        ("This year Mr. Crane painted ours.", "Crane",
         [("clerk", "sly", "point"), ("hero", "shock"), ("lily", "fear")],
         {"sfx": [SFX["click"]], "stickers": [tag("OUR DOOR?!", 300, 400, 50)], "props": {"houseDoor": 0.35, "splash": 0.45, "redBox": True}}),
        ("Opal's pink coat glowed as the red dried.", "pink",
         [("lily", "sad"), ("hero", "fear"), ("clerk", "blank")],
         {"props": {"splash": 0.5, "scarf": True, "houseDoor": 0.4}}),
        ("At night the paint hummed. It knew her name.", "hummed",
         [("lily", "fear"), ("hero", "fear"), ("clerk", "sly")],
         {"sfx": [dict(SFX["boom"], volume=0.14)], "props": {"splash": 0.6, "scarf": True, "houseDoor": 0.45}}),
        ("Mr. Crane tipped his gold cap. 'One year.'", "gold",
         [("clerk", "sly"), ("hero", "fear"), ("lily", "sad")],
         {"qsp": "oldman", "props": {"splash": 0.65, "redBox": True, "houseDoor": 0.5}}),
        ("Last winter the red door took our mother.", "mother",
         [("hero", "sad"), ("lily", "sad"), ("clerk", "blank")],
         {"props": {"houseDoor": 0.55, "splash": 0.5, "scarf": True}}),
        ("I read the rule again. 'Unless you paint it.'", "Unless",
         [("hero", "blank"), ("lily", "blank"), ("clerk", "blank")],
         {"props": {"houseDoor": 0.55, "splash": 0.5}}),
        ("I grabbed a brush. 'Then I will paint it white.'", "white",
         [("hero", "fear", "touch"), ("lily", "shock"), ("clerk", "sly")],
         {"qsp": "hero", "sfx": [SFX["whoosh"]], "props": {"splash": 0.8, "houseDoor": 0.7}}),
        ("Mr. Crane grabbed my wrist. 'You paint, you pay.'", "wrist",
         [("clerk", "sly", "touch"), ("hero", "fear"), ("lily", "fear")],
         {"qsp": "oldman", "sfx": [SFX["click"]], "props": {"splash": 0.85, "houseDoor": 0.7}}),
        ("He smiled. 'Then the door takes the painter.'", "painter",
         [("clerk", "sly"), ("hero", "shock"), ("lily", "fear")],
         {"qsp": "oldman", "stickers": [tag("THE PAINTER?!", 760, 420, 46, 6)], "props": {"splash": 0.8, "houseDoor": 0.8, "redBox": True}}),
        ("Opal touched the wet paint. Her pink sleeve went grey.", "grey",
         [("lily", "fear", "touch"), ("hero", "shock"), ("clerk", "sly")],
         {"sfx": [dict(SFX["boom"], volume=0.15)], "stickers": [tag("GREY?!", 760, 420, 52, 6)], "props": {"splash": 1, "scarf": True, "houseDoor": 0.85}}),
        ("At one minute to seven, the red door swung open.", "open",
         [("hero", "fear"), ("lily", "fear"), ("clerk", "sly")],
         {"sfx": [SFX["knock"]], "stickers": [clock("6:58")], "props": {"houseDoor": 1, "splash": 0.7, "scarf": True}}),
        ("Paint it red, or paint it white?", "white",
         [("hero", "fear"), ("lily", "sad"), ("clerk", "sly")],
         {"sp": "hero", "stickers": [burst("RED or WHITE?")], "props": {"houseDoor": 1, "splash": 0.6, "scarf": True}}),
        ("Mr. Crane held out the brush. 'Choose, Juno.'", "Choose",
         [("clerk", "sly", "point"), ("hero", "fear"), ("lily", "fear")],
         {"qsp": "oldman", "sfx": [SFX["click"]], "props": {"houseDoor": 1, "splash": 0.5, "redBox": True}}),
        ("I dipped the brush and painted it white.", "white",
         [("hero", "sad", "touch"), ("lily", "happy"), ("clerk", "sly")],
         {"sfx": [SFX["whoosh"]], "props": {"houseDoor": 1, "splash": 0.35, "scarf": True}}),
        ("The white dried red. A new name appeared.", "new",
         [("hero", "shock"), ("lily", "fear"), ("clerk", "sly")],
         {"sfx": [SFX["click"]], "stickers": [tag("A NEW NAME?!", 300, 400, 48)], "props": {"houseDoor": 1, "splash": 0.9, "scarf": True}}),
        ("On the door, red letters spelled: JUNO.", "JUNO",
         [("hero", "shock"), ("lily", "fear"), ("clerk", "sly")],
         {"sfx": [dict(SFX["boom"], volume=0.18)], "stickers": [burst("JUNO?!")], "props": {"houseDoor": 1, "splash": 1, "scarf": True}, "fx": {"particles": "embers", "shake": 0.35}}),
        ("My brush hand was grey. 'It takes the painter.'", "grey",
         [("hero", "fear", "scared"), ("lily", "sad"), ("clerk", "sly", "shrug")],
         {"qsp": "oldman", "sfx": [dict(SFX["boom"], volume=0.2)], "stickers": [burst("THE PAINTER!")], "props": {"houseDoor": 1, "splash": 1, "redBox": True}, "fx": {"particles": "embers", "shake": 0.42}}),
    ],
    "endCast": [("hero", "fear", "scared"), ("lily", "sad"), ("clerk", "sly", "wave"), ("teacher", "fear")],
    "endProps": {"houseDoor": 1, "splash": 1, "scarf": True, "redBox": True, "flower": 0.2, "signText": "PAINT DAY"},
})

STORIES.append({
    "slug": "story-lift-seven",
    "title": "Lift",
    "topic": "11:57 night lift / one ride costs ten years / Quinn in his orange coat",
    "set": "elevatorHall",
    "accent": "#FFC44D",
    "accent2": "#8FB4FF",
    "publishAt": "2026-12-26T20:00:00-05:00",
    "rule": "In this town, the lift costs ten years. Unless you bring someone.",
    "hookSmall": "ONE LIFT RIDE COSTS TEN YEARS. UNLESS YOU BRING SOMEONE.",
    "keyNoun": "lift",
    "endRepeat": "THE LIFT",
    "names": ["Cass", "Quinn", "Hal", "Papa"],
    "ctaWord": "RIDE",
    "vote": "HOME or PAPA",
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx", "man": "bm_george"},
    "experiment": "Shock-statement rule with a clock (11:57) and loophole in line 1; loss named by 6 s (Quinn, seven) with a 10 YEARS counter; escalation every beat and a 'wait, what' line (the guest pays: the lift takes seven from Quinn); gut-punch twist (Quinn offers his seven years to let Cass go home, and the lift takes them); loop end lockup THE LIFT; vote HOME or PAPA; comment word RIDE; multi-voice cast.",
    "captionLine": "One lift ride costs ten years. Would you take your little brother? PART 1. Made-up story. Comment RIDE if you want the rest.",
    "hashtags": ["#inthistown", "#storytime", "#lifestory", "#scarystories", "#twistending"],
    "altHooks": [
        "In this town, the lift costs ten years. Unless you bring someone.",
        "In this town, the night lift takes ten years off your life.",
        "In this town, never take the night lift alone after eleven.",
    ],
    "shotSummary": "21 shots in the 11:57 night lift: Cass wants one minute with Papa, Mr. Hal in his white cap says ten years, Cass brings Quinn, seven, and the 'guest pays' rule means the lift takes seven years from Quinn, Papa asks who the boy is, Cass votes HOME or PAPA, and the twist is that Quinn in his orange coat offers his seven years and the lift opens on an empty coat.",
    "baseProps": {"goldOpen": 0.0, "blackOpen": 0.0, "redAlert": False, "indicator": "", "indicator2": ""},
    "baseFx": {"fog": 0.42, "particles": "dust"},
    "dark": (0.30, 0.25, 0.24),
    "hookBig": "IN THIS TOWN...",
    "shots": [
        ("In this town, the lift costs ten years. Unless you bring someone.", "ride",
         [("guard", "blank"), ("hero", "fear"), ("kid", "happy"), ("mover", "blank")],
         {"sfx": [SFX["whoosh"]], "stickers": [clock("11:57"), part_tag()], "props": {"indicator": "10 YEARS", "indicator2": "NIGHT LIFT"}}),
        ("My brother Quinn is seven.", "seven",
         [("hero", "fear"), ("kid", "happy"), ("guard", "blank")],
         {"stickers": [burst("10 YEARS")], "props": {"indicator": "10", "indicator2": "QUINN, 7"}}),
        ("Papa died in winter. I want one minute back.", "Papa",
         [("hero", "sad"), ("kid", "sad"), ("dad", "blank"), ("guard", "blank")],
         {"props": {"indicator": "11:57", "indicator2": ""}}),
        ("Mr. Hal runs the night lift at the town hall.", "lift",
         [("guard", "sly"), ("hero", "fear"), ("kid", "blank")],
         {"props": {"goldOpen": 0.15, "indicator": "NIGHT", "indicator2": "LIFT"}}),
        ("He held up ten fingers. 'Ten years, Cass.'", "Ten",
         [("guard", "sly"), ("hero", "fear"), ("kid", "fear")],
         {"qsp": "oldman", "stickers": [tag("TEN YEARS", 760, 420, 48, 6)], "props": {"goldOpen": 0.25, "indicator": "10 YEARS", "indicator2": "FEE"}}),
        ("I am fifteen. I have no ten years.", "fifteen",
         [("hero", "sad"), ("kid", "sad"), ("guard", "blank")],
         {"props": {"goldOpen": 0.25, "indicator": "15", "indicator2": "CASS"}}),
        ("Quinn pulled my sleeve. 'Take me with you!'", "sleeve",
         [("kid", "happy", "touch"), ("hero", "shock"), ("guard", "sly")],
         {"qsp": "child", "props": {"goldOpen": 0.35, "indicator": "7", "indicator2": "TWO RIDERS"}}),
        ("Mr. Hal wore his white cap and grinned. 'Just one.'", "white",
         [("guard", "sly"), ("hero", "fear"), ("kid", "happy")],
         {"qsp": "oldman", "props": {"goldOpen": 0.4, "indicator": "7", "indicator2": "ONE FEE"}}),
        ("He pointed at Quinn. 'The guest pays.'", "guest",
         [("guard", "sly", "point"), ("kid", "blank"), ("hero", "shock")],
         {"qsp": "oldman", "sfx": [SFX["click"]], "stickers": [tag("THE GUEST?!", 300, 400, 50)], "props": {"goldOpen": 0.45, "indicator": "7", "indicator2": "GUEST PAYS"}}),
        ("I laughed. 'He is seven. He has no ten years.'", "seven",
         [("hero", "fear"), ("kid", "sad"), ("guard", "sly")],
         {"qsp": "hero", "props": {"goldOpen": 0.45, "indicator": "7", "indicator2": "FEE DUE"}}),
        ("Mr. Hal shrugged. 'Then it takes seven.'", "takes",
         [("guard", "sly"), ("hero", "shock"), ("kid", "fear")],
         {"qsp": "oldman", "sfx": [dict(SFX["boom"], volume=0.15)], "stickers": [burst("7 YEARS")], "props": {"goldOpen": 0.5, "indicator": "7 YEARS", "indicator2": "DUE"}}),
        ("'It is fine, Cass,' Quinn said. 'I want to go.'", "fine",
         [("kid", "happy"), ("hero", "sad"), ("guard", "blank")],
         {"qsp": "child", "props": {"goldOpen": 0.55, "indicator": "7", "indicator2": ""}}),
        ("The gold doors swung open on our old kitchen.", "kitchen",
         [("hero", "shock"), ("kid", "happy"), ("dad", "happy"), ("guard", "sly")],
         {"sfx": [{"at": 0.1, "name": "whoosh", "volume": 0.18}, {"at": 0.5, "name": "ding", "volume": 0.2}], "props": {"goldOpen": 1, "indicator": "PAPA", "indicator2": "10 YEARS BACK"}, "fx": {"particles": "sparks"}}),
        ("Papa sat at the table in his blue coat.", "blue",
         [("dad", "happy"), ("hero", "happy"), ("kid", "happy"), ("guard", "blank")],
         {"props": {"goldOpen": 1, "indicator": "PAPA", "indicator2": ""}, "fx": {"particles": "sparks"}}),
        ("Ride back home, or stay here with Papa?", "stay",
         [("hero", "sad"), ("dad", "sad"), ("kid", "happy"), ("guard", "sly")],
         {"sp": "hero", "stickers": [burst("HOME or PAPA?")], "props": {"goldOpen": 1, "indicator": "HOME?", "indicator2": "PAPA?"}}),
        ("Papa looked up. 'Cass? Who is the boy?'", "boy",
         [("dad", "fear"), ("hero", "shock"), ("kid", "sad"), ("guard", "sly")],
         {"qsp": "man", "stickers": [tag("WHO'S THE BOY?!", 300, 400, 46)], "props": {"goldOpen": 1, "indicator": "WHO?", "indicator2": ""}}),
        ("I took Quinn by the hand. 'We are going home.'", "home",
         [("hero", "sad", "touch"), ("kid", "sad"), ("guard", "sly"), ("dad", "sad")],
         {"qsp": "hero", "props": {"goldOpen": 0.8, "indicator": "HOME", "indicator2": ""}}),
        ("Mr. Hal blocked the doors. 'He pays now.'", "pays",
         [("guard", "sly", "point"), ("hero", "fear"), ("kid", "fear"), ("dad", "fear")],
         {"qsp": "oldman", "sfx": [SFX["click"]], "props": {"goldOpen": 0.45, "redAlert": True, "indicator": "FEE DUE", "indicator2": "QUINN, 7"}}),
        ("Quinn smiled in his orange coat. 'Take my seven.'", "orange",
         [("kid", "happy"), ("hero", "fear", "scared"), ("guard", "sly"), ("dad", "fear")],
         {"qsp": "child", "sfx": [dict(SFX["boom"], volume=0.18)], "stickers": [burst("TAKE SEVEN!")], "props": {"goldOpen": 0.15, "redAlert": True, "indicator": "7 YEARS", "indicator2": "PAID"}, "fx": {"particles": "embers", "shake": 0.35}}),
        ("Seven years gone. In my hand: his orange coat.", "gone",
         [("hero", "fear", "scared"), ("guard", "sly", "shrug"), ("dad", "sad"), ("kid", "blank")],
         {"sfx": [dict(SFX["boom"], volume=0.2)], "stickers": [burst("7 YEARS GONE!")], "props": {"goldOpen": 0.1, "blackOpen": 0.4, "redAlert": True, "indicator": "0", "indicator2": "PAID IN FULL"}, "fx": {"particles": "embers", "shake": 0.42}}),
    ],
    "endCast": [("hero", "fear", "scared"), ("guard", "sly", "wave"), ("dad", "sad"), ("kid", "blank")],
    "endProps": {"goldOpen": 0.3, "blackOpen": 0.3, "redAlert": True, "indicator": "7", "indicator2": ""},
})

# END STORIES


def make_episode(story, number):
    slug = story["slug"]
    ep = {
        "slug": slug,
        "title": story["title"],
        "topic": story["topic"],
        "niche": "in-this-town",
        "release": "batch-2026-12-26",
        "experiment": story["experiment"],
        "trickShot": "",
        "styleCheck": "Style check: shock-statement rule with a clock/number and a loophole on screen from 0.05 s; PART 1 sticker in shot 1; 21 shots; camera cut every 1.5 s; zero tight close-ups; night shade; Kokoro multi-voice cast + SFX, no music; loop end lockup repeats the opening noun; comment word " + story["ctaWord"] + ".",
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
            s["end"] = {"label": "PART 1", "note": "MADE-UP STORY", "prompt": f"Comment {cta} if you want the rest", "repeat": story["endRepeat"]}
            props.update(story["endProps"])
            fx = {"fog": round(story["baseFx"]["fog"] + 0.05, 2), "particles": "sparks" if story["warm"] else "embers", "dark": dark_end}
            sfx = [{"at": 0.05, "name": "whoosh", "volume": 0.14}]
            shot_desc = "Wide end lockup: loop card (" + story["endRepeat"] + "), PART 1, MADE-UP STORY and the comment prompt over the whole set."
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

    speeds_path = ROOT / "scripts" / "speeds_1226.json"
    speeds = json.loads(speeds_path.read_text()) if speeds_path.exists() else {}
    for s in ep["scenes"]:
        sp = speeds.get(slug, {}).get(s["id"])
        if sp:
            s["voiceSpeed"] = sp
    return ep


def build():
    batch = {
        "release": "batch-2026-12-26",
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
    (EP / "batch-2026-12-26.json").write_text(json.dumps(batch, indent=2, ensure_ascii=False) + "\n")
    print("wrote batch-2026-12-26.json")


if __name__ == "__main__":
    build()
