#!/usr/bin/env python3
"""Story data for batch-2026-12-31 ("In this fucking town", 5 new stories, 65 s).

Format for 2026-12-31 (five mandatory upgrades from the 05:00 research pass):
  1. OWN SOUND / WORD: every story has one ownable spoken word (the comment
     word) plus one signature SFX. The word is spoken inside the first 5 s in
     the rule (shot 1, 0.05-3.2 s), again at the twist payoff (shots 16-17)
     and in the closing line, and it is the one-word comment gate.
  2. PLANTS: 3-5 small details are said once in the setup (shots 2-3, before
     the trouble at 9.0 s) and each one is paid off by the end. They are listed
     in the episode JSON under "plants" with name, time in and time paid off.
  3. CLOSING LINE: shot 20 (57.0-60.0 s) is "Now ..." plus the rule in about
     eight words, framed on frame one's exact camera, so the last frame and
     frame one agree.
  4. FIRST FRAME: hero big and readable by 1.5 s, rule card visible on every
     shot to the last frame, title 1-2 words only, narrator's first seven words
     written word for word on screen (hook.small).
  5. EXCEPTION + LOCKED HORROR BEAT: hard cut to the exception at 9.0 s
     (shot 4, single locked composition). Camera moves only in the escalation
     block (shots 5-13). All other shots use locked cameras (hard cuts between
     locked compositions at 1.4-1.5 s keep the 1.4-2.0 s shot rhythm).

Timing: shot 1 3.2 s (rule finished by 3.2 s), shot 2 2.8 s (person at risk
named by 6.0 s), shots 3-20 3.0 s each, shot 21 2.9 s (silent sting), shot 22
2.1 s (one-word comment gate). Twist starts at 45.0 s (inside 43-45 s).
22 shots, 1950 frames = 65.00 s.
Writes the 5 episode JSONs and src/episodes/batch-2026-12-31.json.
Nothing is scheduled or posted (publishAt is null).
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "src" / "episodes"
SKEL = json.loads((EP / "story-train-voice.json").read_text())["scenes"]

NAME = "IN THIS FUCKING TOWN"
RELEASE = "batch-2026-12-31"
TEMPLATE = "in-this-town-2026-12-31"

SLOTS = {
    1: [(-1.05, 0.78, 12), (0, 0.95, 0), (1.05, 0.78, -12)],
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
    22: [(-1.05, 0.78, 12), (0, 0.95, 0), (1.05, 0.78, -12)],
}

WALK_FROM = [2.96, 1.68]
BEATS = ["open", "stake", "people", "exception", "beat1", "beat1", "beat1", "beat2", "beat2", "beat2",
         "beat3", "beat3", "beat3", "turn", "vote", "twist", "twist", "resolve", "consequence",
         "closing", "sting", "ask"]
ESCALATION = {4, 5, 6, 7, 8, 9, 10, 11, 12}  # zero-based shot indexes 5-13

# Frame one's locked hero-wide camera (used by shots 1, 20 and 22).
FRAME1_CAM = {
    "move": "still",
    "from": [0.0, 1.62, 6.1],
    "to": [0.0, 1.62, 6.1],
    "lookFrom": [0, 1.42, 0.55],
    "lookTo": [0, 1.42, 0.55],
    "fov": 50,
}


def locked(cam):
    c = json.loads(json.dumps(cam))
    c["move"] = "still"
    c["to"] = list(c["from"])
    c["lookTo"] = list(c["lookFrom"])
    c.pop("fovFrom", None)
    c.pop("fovTo", None)
    return c


def burst(text, x=560, y=330, size=50):
    return {"kind": "burst", "text": text, "x": x, "y": y, "rot": -4, "size": size, "bg": "#FFE14D"}


def tag(text, x=280, y=420, size=46, rot=-5, color="#FFE14D"):
    return {"kind": "tag", "text": text, "x": x, "y": y, "rot": rot, "size": size, "color": color}


def part_tag():
    t = tag("PART 1", 190, 540, 42, -3)
    t["at"] = -0.2
    return t


def cast(spec):
    out = []
    for item in spec.split(","):
        bits = item.strip().split(":")
        c = {"look": bits[0], "face": bits[1] if len(bits) > 1 else "blank"}
        if len(bits) > 2:
            c["pose"] = bits[2]
        out.append(c)
    return out


STORIES = []

# 1. dark - candleDiner - own word BURN - "The Secret"
STORIES.append({
    "slug": "story-diner-burn",
    "title": "The Secret",
    "set": "candleDiner",
    "accent": "#FFC44D",
    "accent2": "#FF4B3E",
    "rule": "In this town, candles burn one secret, unless you share it.",
    "closing": "Now candles burn one secret, unless you share it.",
    "word": "BURN",
    "sigSfx": "boom",
    "vote": "BURN or SHARE",
    "voteLine": "Burn the secret, or share it?",
    "voteSticker": "BURN or SHARE?",
    "endRepeat": "ONE SECRET",
    "askVoice": "Comment. Burn.",
    "captionLine": "Diner candles burn one secret unless you share it. Can June tell her son the truth? PART 1. Made-up story. Comment BURN if you want the rest. #inthistown #storytime #dinerstory #familytwist #twistending",
    "hashtags": ["#inthistown", "#storytime", "#dinerstory", "#familytwist", "#twistending"],
    "names": ["June", "Liam", "Martin"],
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx"},
    "plantList": [("blue cup", 2, 19), ("red jacket", 3, 18), ("brass coin", 3, 17), ("paper hat", 3, 19)],
    "shotSummary": "22 shots in the all-night diner on Pine Street: June (hero) and her son Liam (eight) sit in Martin's diner, where every candle burns one secret, unless you share it; the exception is shown at 9.0 s (a man hid a secret and the candle burned him); Liam confesses a lie and his candle goes out, then June's own candle burns her name; June tells her nine-year secret and the flame turns on Martin, who says a shared secret cannot burn you; the closing line repeats the rule on frame one's angle and the gate is Comment BURN.",
    "experiment": "Own word BURN spoken at the rule (0.6 s), at the twist (45.0 s) and in the closing line, with a signature boom; 4 plants (blue cup, red jacket, brass coin, paper hat) said once by 9 s and all paid off by 54 s; closing line 'Now candles burn one secret, unless you share it.' on frame one's angle; first frame shows hero big, rule card, 2-word title THE SECRET and the first seven words; hard cut to the exception at 9.0 s with a locked camera, camera moves only in the escalation block (shots 5-13); twist at 45.0 s; small payoff at 51 s; caption question 'Can June tell her son the truth?'.",
    "signText": "CANDLES BURN SECRETS",
    "dark": (0.30, 0.25, 0.24),
    "shots": [
        ("In this town, candles burn one secret, unless you share it.", "burn", "child:sad,hero:fear,elder:blank",
         {"stickers": [part_tag()]}),
        ("I am June. Liam is eight. Blue cup.", "Liam", "hero:fear,child:sad",
         {"stickers": [burst("LIAM, 8", 560, 330, 50)]}),
        ("Martin: red jacket, brass coin, paper hat.", "Martin", "elder:blank,hero:fear,child:sad",
         {}),
        ("Last spring a man kept a secret. The candle burned him.", "burned", "hero:shock,elder:sly,child:sad",
         {"stickers": [burst("IT BURNED HIM")], "cliffhanger": True}),
        ("Tonight one candle burned my Liam's name.", "Liam", "hero:fear,child:sad,elder:sly",
         {"stickers": [burst("LIAM'S NAME")], "cliffhanger": True}),
        ("Liam said, 'Mom, I lied at school today.'", "lie", "child:sad,hero:fear,elder:sly",
         {"qsp": "child"}),
        ("Martin said, 'Every secret feeds the flame.'", "flame", "elder:sly,hero:fear,child:fear",
         {"qsp": "oldman", "stickers": [burst("EVERY SECRET")], "cliffhanger": True}),
        ("I said, 'Tell me, Liam. I will not be angry.'", "tell", "hero:sad,child:fear,elder:sly",
         {"qsp": "hero"}),
        ("He whispered it. The candle went out.", "out", "child:sad,hero:sad,elder:sly",
         {"qsp": "child"}),
        ("Then my own candle flared. It burned my name.", "June", "hero:shock,child:fear,elder:sly",
         {"stickers": [burst("IT BURNED JUNE")], "cliffhanger": True}),
        ("Martin stepped back. 'This one is yours.'", "yours", "elder:sly,hero:fear,child:fear",
         {"qsp": "oldman", "cliffhanger": True}),
        ("I have kept one secret for nine years.", "nine", "hero:sad,child:sad,elder:sly",
         {"stickers": [burst("NINE YEARS")]}),
        ("Liam pulled my sleeve. 'Mom, please tell me.'", "please", "child:sad,hero:sad,elder:sly",
         {"qsp": "child", "cliffhanger": True}),
        ("I held his hand. The flame grew tall.", "flame", "hero:sad:touch,child:sad,elder:sly",
         {}),
        ("Burn the secret, or share it?", "Burn", "hero:fear,child:fear,elder:sly",
         {"stickers": [burst("BURN or SHARE?")], "vote": True}),
        ("I spoke my secret. The candle began to burn.", "burn", "hero:sad,elder:sly,child:blank",
         {"stickers": [tag("I TOLD THEM", 280, 420, 46)], "twist": True}),
        ("Martin held up a brass coin. 'Sharing cannot burn you.'", "burn", "elder:sly,hero:shock,child:blank",
         {"qsp": "oldman", "stickers": [burst("IT CANNOT BURN YOU")], "twist": True, "cliffhanger": True}),
        ("Liam put on his red jacket and hugged me.", "Liam", "child:happy,hero:sad:touch,elder:sly",
         {"resolve": True}),
        ("My blue cup turned to ash. My paper hat floated.", "ash", "hero:blank,child:blank,elder:sly:wave",
         {"consequence": True, "stickers": [burst("THE BLUE CUP")]}),
        ("Now candles burn one secret, unless you share it.", "burn", "child:blank,hero:blank,elder:sly",
         {"callback": True}),
    ],
    "endCast": "child:blank,hero:blank,elder:sly",
    "stingStickers": [burst("THE SECRET BURNED", 540, 1200, 54)],
    "stingSfx": "cold",
})

# 2. dark - doorHall - own word SCREAM - "One Scream"
STORIES.append({
    "slug": "story-hall-scream",
    "title": "One Scream",
    "set": "doorHall",
    "accent": "#FFB84D",
    "accent2": "#3FA7FF",
    "rule": "In this town, doors always scream back one name, unless you laugh.",
    "closing": "Now doors always scream back, unless you laugh.",
    "word": "SCREAM",
    "sigSfx": "knock",
    "vote": "SCREAM or LAUGH",
    "voteLine": "Scream for Sam, or laugh for him?",
    "voteSticker": "SCREAM or LAUGH?",
    "endRepeat": "ONE SCREAM",
    "askVoice": "Comment SCREAM.",
    "captionLine": "Hall doors always scream back at night unless you laugh. Can Vera pull her son out of the hall? PART 1. Made-up story. Comment SCREAM if you want the rest. #inthistown #storytime #hallway #motherandson #twistending",
    "hashtags": ["#inthistown", "#storytime", "#hallway", "#motherandson", "#twistending"],
    "names": ["Vera", "Sam", "Frank"],
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx"},
    "plantList": [("yellow ball", 2, 9), ("red hat", 3, 11), ("tin badge", 3, 18), ("brass horn", 3, 19)],
    "shotSummary": "22 shots in the dark hall on Ash Street: Vera (hero) looks for her son Sam (eight); Frank in his red hat keeps the hall, where doors scream back, unless you laugh; the exception is shown at 9.0 s (a woman laughed at a door and it opened); Sam screams in the hall and every door screams back his name; Vera laughs at the door, Sam runs out, and Frank says the door will scream her name now; the closing line repeats the rule on frame one's angle and the gate is Comment SCREAM.",
    "experiment": "Own word SCREAM spoken at the rule (0.6 s), at the twist (45-48 s) and in the closing line, with a signature knock; 4 plants (yellow ball, red hat, tin badge, brass horn) said once by 9 s and all paid off by 54 s; closing line 'Now doors scream back, unless you laugh.' on frame one's angle; first frame shows hero big, rule card, 2-word title ONE SCREAM and the first seven words; hard cut to the exception at 9.0 s with a locked camera, camera moves only in the escalation block (shots 5-13); twist at 45.0 s; small payoff at 51 s; caption question 'Can Vera pull her son out of the hall?'.",
    "signText": "DOORS SCREAM BACK",
    "dark": (0.30, 0.25, 0.25),
    "shots": [
        ("In this town, doors always scream back one name, unless you laugh.", "scream", "child:sad,hero:fear,elder:blank",
         {"stickers": [part_tag()]}),
        ("I am Vera. Sam is eight. Yellow ball.", "Sam", "hero:fear,child:sad",
         {"stickers": [burst("SAM, 8", 560, 330, 50)]}),
        ("Frank: red hat, tin badge, brass horn.", "Frank", "elder:sly,hero:fear,child:sad",
         {}),
        ("Last winter a woman laughed at a door. It opened.", "laughed", "hero:shock,elder:sly,child:sad",
         {"stickers": [burst("IT OPENED")], "cliffhanger": True}),
        ("Tonight Sam ran into the hall and screamed.", "screamed", "hero:fear,child:sad,elder:sly",
         {"stickers": [burst("SAM SCREAMED")], "cliffhanger": True}),
        ("Every door screamed back. The walls shook.", "screamed", "hero:shock,child:fear,elder:sly",
         {"stickers": [burst("EVERY DOOR")], "cliffhanger": True}),
        ("Frank grabbed my arm. 'Do not scream for him.'", "scream", "elder:sly,hero:fear,child:fear",
         {"qsp": "oldman", "cliffhanger": True}),
        ("One door at the end screamed Sam's name.", "Sam", "hero:shock,child:fear,elder:sly",
         {"stickers": [burst("SAM'S NAME")], "cliffhanger": True}),
        ("I ran to the door. I dropped his yellow ball.", "ball", "hero:sad,child:sad,elder:sly",
         {"sp": "hero"}),
        ("The door screamed louder. It knew my name.", "louder", "hero:fear,child:fear,elder:sly",
         {"stickers": [burst("IT KNEW MY NAME")], "cliffhanger": True}),
        ("Frank put on his red hat. 'Doors never forget.'", "forget", "elder:sly,hero:fear,child:fear",
         {"qsp": "oldman", "cliffhanger": True}),
        ("I took a breath. I wanted to scream.", "scream", "hero:fear,child:sad,elder:sly",
         {"sp": "hero", "cliffhanger": True}),
        ("Then I remembered the rule. I tried to laugh.", "laugh", "hero:sad,child:sad,elder:sly",
         {"sp": "hero"}),
        ("I put my hand on the door. I laughed.", "laughed", "hero:sad:touch,child:fear,elder:sly",
         {"stickers": [burst("I LAUGHED")]}),
        ("Scream for Sam, or laugh for him?", "laugh", "hero:fear,child:fear,elder:sly",
         {"stickers": [burst("SCREAM or LAUGH?")], "vote": True}),
        ("I laughed. The door opened. Sam ran out.", "laughed", "hero:shock,child:sad,elder:sly",
         {"stickers": [tag("SAM RAN OUT", 280, 420, 46)], "twist": True}),
        ("Frank said, 'Now it will scream your name.'", "scream", "elder:sly,hero:shock,child:blank",
         {"qsp": "oldman", "stickers": [burst("YOUR NAME NOW")], "twist": True, "cliffhanger": True}),
        ("Sam hugged me. His tin badge was cold.", "badge", "child:happy,hero:sad:touch,elder:sly",
         {"resolve": True}),
        ("Frank's brass horn fell. The door screamed my name.", "screamed", "hero:blank,child:blank,elder:sly:wave",
         {"consequence": True, "stickers": [burst("THE BRASS HORN")]}),
        ("Now doors always scream back, unless you laugh.", "scream", "child:blank,hero:blank,elder:sly",
         {"callback": True}),
    ],
    "endCast": "child:blank,hero:blank,elder:sly",
    "stingStickers": [burst("IT SCREAMS FOR YOU", 540, 1200, 54)],
    "stingSfx": "cold",
})

# 3. dark - clockLibrary - own word CHIME - "Sixty Chimes"
STORIES.append({
    "slug": "story-library-chime",
    "title": "Sixty Chimes",
    "set": "clockLibrary",
    "accent": "#FFC44D",
    "accent2": "#9C7BFF",
    "rule": "In this town, clocks chime one minute early, unless you answer.",
    "closing": "Now clocks chime one minute early, unless you answer.",
    "word": "CHIME",
    "sigSfx": "bell",
    "vote": "ANSWER or WAIT",
    "voteLine": "Answer the last chime, or let him go?",
    "voteSticker": "ANSWER or WAIT?",
    "endRepeat": "ONE MINUTE",
    "askVoice": "Comment CHIME.",
    "captionLine": "Library clocks chime one minute before a death unless you answer. Can Clara save her little brother? PART 1. Made-up story. Comment CHIME if you want the rest. #inthistown #storytime #clocklibrary #familytwist #twistending",
    "hashtags": ["#inthistown", "#storytime", "#clocklibrary", "#familytwist", "#twistending"],
    "names": ["Clara", "Ben", "Edgar"],
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx"},
    "plantList": [("blue cap", 2, 18), ("yellow scarf", 3, 19), ("gray glove", 3, 17), ("pocket watch", 3, 12)],
    "shotSummary": "22 shots in the clock library on Reed Street: Clara (hero) watches her sick little brother Ben (seven); Edgar in his gray glove keeps the library, where clocks chime one minute early before a death, unless you answer; the exception is shown at 9.0 s (a man answered ten chimes and dropped dead); Clara answers Ben's clock again and again, one minute of her life each time; Edgar says she has reached sixty chimes and her hour is spent; she answers the last chime, Ben wakes, and Edgar shows his pocket watch: Clara's hour is gone; the closing line repeats the rule on frame one's angle and the gate is Comment CHIME.",
    "experiment": "Own word CHIME spoken at the rule (0.7 s), at the twist (45.0 s) and in the closing line, with a signature bell; 4 plants (blue cap, yellow scarf, gray glove, pocket watch) said once by 9 s and all paid off by 51 s; closing line 'Now clocks chime one minute early, unless you answer.' on frame one's angle; first frame shows hero big, rule card, 2-word title SIXTY CHIMES and the first seven words; hard cut to the exception at 9.0 s with a locked camera, camera moves only in the escalation block (shots 5-13); twist at 45.0 s; small payoff at 54 s; caption question 'Can Clara save her little brother?'.",
    "signText": "CHIMES COUNT MINUTES",
    "dark": (0.30, 0.25, 0.26),
    "shots": [
        ("In this town, clocks chime one minute early, unless you answer.", "chime", "child:sad,hero:fear,elder:blank",
         {"stickers": [part_tag()]}),
        ("I am Clara. Ben is seven. Blue cap.", "Ben", "hero:fear,child:sad",
         {"stickers": [burst("BEN, 7", 560, 330, 50)]}),
        ("Edgar: yellow scarf, gray glove, pocket watch.", "Edgar", "elder:sly,hero:fear,child:sad",
         {}),
        ("Last month a man answered ten chimes. He died right there.", "answered", "hero:shock,elder:sly,child:sad",
         {"stickers": [burst("TEN CHIMES")], "cliffhanger": True}),
        ("Tonight Ben's clock began to chime.", "Ben", "hero:fear,child:sad,elder:sly",
         {"stickers": [burst("BEN'S CLOCK")], "cliffhanger": True}),
        ("I touched it and said, 'I answer.'", "answer", "hero:sad:touch,child:sad,elder:sly",
         {"qsp": "hero"}),
        ("One minute passed. Ben stopped shaking.", "minute", "hero:sad,child:sad,elder:sly",
         {"stickers": [burst("ONE MINUTE")]}),
        ("Edgar said, 'Each answer costs one minute of yours.'", "minute", "elder:sly,hero:fear,child:fear",
         {"qsp": "oldman", "stickers": [burst("YOUR MINUTES")], "cliffhanger": True}),
        ("I did not stop. I answered again and again.", "answered", "hero:sad,child:sad,elder:sly",
         {"sp": "hero", "cliffhanger": True}),
        ("My hands went cold. My hair turned gray.", "gray", "hero:shock,child:sad,elder:sly",
         {"stickers": [burst("MY HAIR TURNED GRAY")]}),
        ("Ben opened his eyes. 'Sis, you look so tired.'", "tired", "child:sad,hero:sad,elder:sly",
         {"qsp": "child"}),
        ("Edgar showed his pocket watch. 'Sixty chimes, Clara.'", "Sixty", "elder:sly,hero:fear,child:sad",
         {"qsp": "oldman", "stickers": [burst("SIXTY CHIMES")], "cliffhanger": True}),
        ("Edgar said, 'Stop now, or your hour is gone.'", "gone", "elder:sly,hero:fear,child:fear",
         {"qsp": "oldman", "stickers": [burst("STOP NOW")], "cliffhanger": True}),
        ("I put my hand on Ben's small clock.", "hand", "hero:sad:touch,child:sad,elder:sly",
         {}),
        ("Answer the last chime, or let him go?", "Answer", "hero:fear,child:fear,elder:sly",
         {"stickers": [burst("ANSWER or WAIT?")], "vote": True}),
        ("I answered the last chime. Ben sat up.", "chime", "hero:sad,elder:sly,child:blank",
         {"stickers": [tag("THE LAST CHIME", 280, 420, 46)], "twist": True}),
        ("Edgar lifted his gray glove. 'Your hour is spent.'", "spent", "elder:sly,hero:shock,child:blank",
         {"qsp": "oldman", "stickers": [burst("YOUR HOUR IS SPENT")], "twist": True, "cliffhanger": True}),
        ("Ben hugged me in his blue cap.", "Ben", "child:happy,hero:sad:touch,elder:sly",
         {"resolve": True}),
        ("My yellow scarf fell. My heart stopped at sixty.", "stopped", "hero:blank,child:happy,elder:sly:wave",
         {"consequence": True, "stickers": [burst("AT SIXTY")]}),
        ("Now clocks chime one minute early, unless you answer.", "chime", "child:blank,hero:blank,elder:sly",
         {"callback": True}),
    ],
    "endCast": "child:blank,hero:blank,elder:sly",
    "stingStickers": [burst("HER HOUR WAS SPENT", 540, 1200, 54)],
    "stingSfx": "cold",
})

# 4. dark - postOffice - own word BITE - "One Bite"
STORIES.append({
    "slug": "story-post-bite",
    "title": "One Bite",
    "set": "postOffice",
    "accent": "#FFC44D",
    "accent2": "#FF5A4E",
    "rule": "In this town, mailboxes bite one hand, unless you feed them.",
    "closing": "Now mailboxes bite one hand, unless you feed them.",
    "word": "BITE",
    "sigSfx": "click",
    "vote": "FEED or KEEP",
    "voteLine": "Feed the last letter, or keep your hand?",
    "voteSticker": "FEED or KEEP?",
    "endRepeat": "ONE HAND",
    "askVoice": "Comment. Bite.",
    "captionLine": "Post office mailboxes bite one hand unless you feed them a letter. Can Rosa keep her little sister safe? PART 1. Made-up story. Comment BITE if you want the rest. #inthistown #storytime #postoffice #sisterstory #twistending",
    "hashtags": ["#inthistown", "#storytime", "#postoffice", "#sisterstory", "#twistending"],
    "names": ["Rosa", "Sarah", "Peter"],
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx"},
    "plantList": [("red mitten", 2, 19), ("silver locket", 3, 13), ("brass button", 3, 19), ("old sack", 3, 12)],
    "shotSummary": "22 shots in the post office on Bay Street: Rosa (hero) raises her little sister Sarah (six) and writes letters to their dead mom; Peter in his brown coat runs the post office, where mailboxes bite one hand, unless you feed them a letter; the exception is shown at 9.0 s (a man fed a box a ring and it bit his arm); Sarah feeds a letter to the red box and is bitten, Rosa feeds it her own hand, and a reply comes back in Rosa's own handwriting; the letter asks for Sarah, and Peter shows the box is hungry; Rosa pulls Sarah away, but Sarah's mitten and button fall out; the closing line repeats the rule on frame one's angle and the gate is Comment BITE.",
    "experiment": "Own word BITE spoken at the rule (0.7 s), at the twist (45-48 s) and in the closing line, with a signature click; 4 plants (red mitten, silver locket, brass button, old sack) said once by 9 s and all paid off by 57 s; closing line 'Now mailboxes bite one hand, unless you feed them.' on frame one's angle; first frame shows hero big, rule card, 2-word title ONE BITE and the first seven words; hard cut to the exception at 9.0 s with a locked camera, camera moves only in the escalation block (shots 5-13); twist at 45.0 s; small payoff at 51 s; caption question 'Can Rosa keep her little sister safe?'.",
    "signText": "MAILBOXES BITE HANDS",
    "dark": (0.30, 0.24, 0.25),
    "shots": [
        ("In this town, mailboxes bite one hand, unless you feed them.", "bite", "child:sad,hero:fear,elder:blank",
         {"stickers": [part_tag()]}),
        ("I am Rosa. Sarah is six. Red mitten.", "Sarah", "hero:fear,child:sad",
         {"stickers": [burst("SARAH, 6", 560, 330, 50)]}),
        ("Peter: old sack, silver locket, brass button.", "Peter", "elder:sly,hero:fear,child:sad",
         {}),
        ("Last spring a man fed a box ten rings. It bit him.", "bit", "hero:shock,elder:sly,child:sad",
         {"stickers": [burst("IT BIT HIS ARM")], "cliffhanger": True}),
        ("Tonight Sarah wrote a letter to our mom.", "Sarah", "hero:sad,child:sad,elder:sly",
         {"stickers": [burst("TO MOM")], "cliffhanger": True}),
        ("The red mailbox bit her hand. She screamed.", "bit", "hero:shock,child:fear,elder:sly",
         {"stickers": [burst("IT BIT SARAH")], "cliffhanger": True}),
        ("Peter said, 'Each hand buys one letter.'", "bitten", "elder:sly,hero:fear,child:fear",
         {"qsp": "oldman", "stickers": [burst("ONE LETTER")], "cliffhanger": True}),
        ("I fed the red box a letter of my own.", "fed", "hero:sad:touch,child:sad,elder:sly",
         {"sp": "hero", "stickers": [burst("I FED IT")]}),
        ("The box bit through my hand. It bit off two fingers.", "bit", "hero:shock,child:fear,elder:sly",
         {"stickers": [burst("TWO FINGERS")], "cliffhanger": True}),
        ("Sarah held up a letter. 'Mom wrote back.'", "wrote", "child:sad,hero:shock,elder:sly",
         {"qsp": "child", "stickers": [burst("MOM WROTE BACK")], "cliffhanger": True}),
        ("The letter was in my handwriting, not Mom's.", "handwriting", "hero:shock,child:sad,elder:sly",
         {"stickers": [burst("MY HANDWRITING")], "cliffhanger": True}),
        ("Peter opened his old sack. 'Now the box is fed.'", "fed", "elder:sly,hero:fear,child:sad",
         {"qsp": "oldman", "stickers": [burst("THE BOX IS FED")]}),
        ("Inside the sack: a silver locket with Mom's face.", "locket", "hero:sad,child:sad,elder:sly",
         {"stickers": [burst("MOM'S LOCKET")], "cliffhanger": True}),
        ("I held Sarah's face in my hands.", "hands", "hero:sad:touch,child:sad,elder:sly",
         {"sp": "hero"}),
        ("Feed the last letter, or keep your hand?", "Feed", "hero:fear,child:sad,elder:sly",
         {"stickers": [burst("FEED or KEEP?")], "vote": True}),
        ("The letter said, 'Feed me Sarah. I will bite her gently.'", "bite", "hero:shock,elder:sly,child:blank",
         {"stickers": [tag("FEED ME SARAH", 280, 420, 46)], "twist": True}),
        ("Peter opened the lid. 'The box wants to bite.'", "bite", "elder:sly,hero:shock,child:blank",
         {"qsp": "oldman", "stickers": [burst("IT IS HUNGRY")], "twist": True, "cliffhanger": True}),
        ("I grabbed Sarah's hand and pulled her back.", "Sarah", "child:sad,hero:sad:touch,elder:sly",
         {"resolve": True}),
        ("Her red mitten slipped off. Her brass button rolled out.", "button", "hero:blank,child:blank,elder:sly:wave",
         {"consequence": True, "stickers": [burst("THE BRASS BUTTON")]}),
        ("Now mailboxes bite one hand, unless you feed them.", "bite", "child:blank,hero:blank,elder:sly",
         {"callback": True}),
    ],
    "endCast": "child:blank,hero:blank,elder:sly",
    "stingStickers": [burst("SARAH FIT THE BOX", 540, 1200, 54)],
    "stingSfx": "cold",
})

# 5. warm - wellSquare - own word WISH - "One Wish"
STORIES.append({
    "slug": "story-square-wish",
    "title": "Given Away",
    "set": "wellSquare",
    "accent": "#FFD75A",
    "accent2": "#7FC8FF",
    "rule": "In this town, one wish comes from wells, unless you give it away.",
    "closing": "Now one wish comes from wells, unless you share it.",
    "word": "WISH",
    "sigSfx": "ding",
    "vote": "GOLD or GIVE",
    "voteLine": "Wish for gold, or give it away?",
    "voteSticker": "GOLD or GIVE?",
    "endRepeat": "ONE WISH",
    "askVoice": "Comment WISH.",
    "captionLine": "One wish comes from the town well unless you give it away. Can Mia save her family's flower shop? PART 1. Made-up story. Comment WISH if you want the rest. #inthistown #storytime #wishingwell #warmstory #heartwarming",
    "hashtags": ["#inthistown", "#storytime", "#wishingwell", "#warmstory", "#heartwarming"],
    "names": ["Mia", "Finn", "Oscar"],
    "warm": True,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx"},
    "plantList": [("red kite", 2, 12), ("green scarf", 3, 16), ("brass bucket", 3, 9), ("paper star", 3, 7)],
    "shotSummary": "22 shots in the town square: Mia (hero) and her little brother Finn (seven) must save their flower shop; Oscar keeps the square, where one wish comes from the wells, unless you give it away; the exception is shown at 9.0 s (Oscar gave his wish to a stranger and the well saved his shop); Mia writes her wish for money on a paper star, then hears Finn wish for their mom; she gives her wish to Finn, and the well gives both wishes back; the closing line repeats the rule on frame one's angle and the gate is Comment WISH.",
    "experiment": "The warm story. Own word WISH spoken at the rule (0.7 s), at the twist (45.0 s) and in the closing line, with a signature ding; 4 plants (red kite, green scarf, brass bucket, paper star) said once by 9 s and all paid off by 51 s; closing line 'Now one wish comes from wells, unless you share it.' on frame one's angle; first frame shows hero big, rule card, 2-word title GIVEN AWAY and the first seven words; hard cut to the exception at 9.0 s with a locked camera, camera moves only in the escalation block (shots 5-13); twist at 45.0 s; small payoff at 51 s; caption question 'Can Mia save her family's flower shop?'.",
    "signText": "WELLS GRANT WISHES",
    "dark": (0.30, 0.25, 0.27),
    "shots": [
        ("In this town, one wish comes from wells, unless you give it away.", "wish", "child:sad,hero:sad,elder:blank",
         {"stickers": [part_tag()]}),
        ("I am Mia. Finn is seven. Red kite.", "Finn", "hero:sad,child:sad",
         {"stickers": [burst("FINN, 7", 560, 330, 50)]}),
        ("Oscar: green scarf, brass bucket, paper star.", "Oscar", "elder:blank,hero:sad,child:sad",
         {}),
        ("Last summer Oscar gave his wish away. The shop stayed open.", "gave", "elder:happy,hero:shock,child:happy",
         {"stickers": [burst("HE GAVE IT AWAY")], "cliffhanger": True}),
        ("Our flower shop is closing. I wish for money.", "money", "hero:sad,elder:sad,child:sad",
         {"stickers": [burst("ONE WISH")], "cliffhanger": True}),
        ("Oscar said, 'The well takes one wish each moon.'", "moon", "elder:sad,hero:sad,child:sad",
         {"qsp": "oldman"}),
        ("I wrote my wish on a paper star.", "star", "hero:sad:touch,elder:sad,child:sad",
         {"sp": "hero", "stickers": [burst("MY WISH")]}),
        ("Finn whispered, 'I wish Mom did not work so hard.'", "wish", "child:sad,hero:sad,elder:sad",
         {"qsp": "child", "stickers": [burst("FINN'S WISH")], "cliffhanger": True}),
        ("I held my star over the brass bucket.", "bucket", "hero:sad,child:sad,elder:sad",
         {"sp": "hero"}),
        ("My hands shook. I could not drop it.", "shook", "hero:sad,child:sad,elder:sad",
         {"cliffhanger": True}),
        ("Oscar said, 'One wish only buys one thing.'", "buys", "elder:sad,hero:sad,child:sad",
         {"qsp": "oldman", "cliffhanger": True}),
        ("I looked at Finn and his torn red kite.", "kite", "hero:sad,child:sad,elder:sad",
         {}),
        ("I dropped my star and wished for Finn instead.", "wished", "hero:sad,child:sad,elder:sad",
         {"sp": "hero", "stickers": [burst("I WISHED FOR FINN")], "cliffhanger": True}),
        ("The well went still. Then two lights rose.", "lights", "hero:sad,elder:sad,child:happy",
         {"stickers": [burst("TWO LIGHTS")]}),
        ("Wish for gold, or give it away?", "give", "hero:sad,child:sad,elder:sad",
         {"stickers": [burst("GOLD or GIVE?")], "vote": True}),
        ("His green scarf glowed. My wish came back.", "wish", "hero:shock,elder:happy,child:blank",
         {"stickers": [tag("IT GAVE IT BACK", 280, 420, 44)], "twist": True}),
        ("Oscar laughed. 'A wish given away counts double.'", "wish", "elder:happy,hero:shock,child:blank",
         {"qsp": "oldman", "stickers": [burst("COUNTS DOUBLE")], "twist": True, "cliffhanger": True}),
        ("Our flower shop stayed open. Finn laughed.", "open", "child:happy,hero:happy:touch,elder:happy",
         {"resolve": True}),
        ("Mom came home early. The shop bell rang all day.", "home", "child:happy,hero:happy,elder:happy:wave",
         {"consequence": True, "stickers": [burst("MOM CAME HOME")]}),
        ("Now one wish comes from wells, unless you share it.", "wish", "child:happy,hero:happy,elder:happy",
         {"callback": True}),
    ],
    "endCast": "child:happy,hero:happy,elder:happy",
    "stingStickers": [burst("GIVE IT AWAY", 540, 1200, 54)],
    "stingSfx": "warm",
})

def make_episode(story, number):
    slug = story["slug"]
    word = story["word"]
    rule = story["rule"]
    title_words = story["title"].upper()
    first7 = " ".join(rule.split()[:7]).upper()
    ep = {
        "slug": slug,
        "title": story["title"],
        "topic": rule,
        "niche": "in-this-town",
        "release": RELEASE,
        "channelName": "In this fucking town",
        "template": TEMPLATE,
        "experiment": story["experiment"],
        "trickShot": "",
        "styleCheck": "Style check 2026-12-31: rule line on frame 1 and line 1 (finished by 3.2 s, number + loophole + own word), rule card on screen to the last frame, 2-word title + first 7 words on screen, hero big by 1.5 s, hard cut to the exception at 9.0 s with a locked camera, camera moves only in the escalation block (shots 5-13), plants paid off, twist at 45.0 s, closing line 'Now ...' on frame one's angle, silent sting, one-word comment gate COMMENT " + word + ".",
        "hookType": "rule-own-word",
        "hookScore": 8.8,
        "altHooks": [rule, story["closing"], story["voteLine"]],
        "chosenHookIndex": 0,
        "ctaWord": word,
        "commentWord": word,
        "ownWord": word,
        "sigSfx": story["sigSfx"],
        "ruleCard": rule.upper(),
        "closingLine": story["closing"],
        "titleWords": story["title"].split(),
        "captionQuestion": story["captionLine"].split("?")[0].split(". ")[-1] + "?",
        "vote": story["vote"],
        "warm": story["warm"],
        "storyNumber": number,
        "rule": rule,
        "keyNoun": word.lower(),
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
        "publishAt": None,
        "captionLine": story["captionLine"],
        "hashtags": story["hashtags"],
        "shotSummary": story["shotSummary"],
        "plants": [],
        "scenes": [],
    }
    prefix = f"s{number}"
    dark_hook, dark_body, dark_end = story["dark"]
    end_cast = cast(story["endCast"])
    starts = []
    frame = 0
    for i in range(22):
        starts.append(frame / 30.0)
        if i == 0:
            frame += 96   # 3.2 s
        elif i == 1:
            frame += 84   # 2.8 s
        elif i <= 19:
            frame += 90   # 3.0 s
        elif i == 20:
            frame += 87   # 2.9 s
        else:
            frame += 63   # 2.1 s
    for i in range(22):
        sid = f"{prefix}-{i + 1:02d}"
        s = {"id": sid, "voice": "", "keyWord": "", "type": "story3d", "set": story["set"], "beat": BEATS[i]}
        wide_set = False
        sk = SKEL[min(i, 20)]
        if i == 0:
            s["seconds"] = 3.2
            s["framing"] = "wide"
            s["move"] = "still"
            s["cam"] = json.loads(json.dumps(FRAME1_CAM))
            wide_set = True
        elif i == 1:
            s["seconds"] = 2.8
            s["framing"] = sk["framing"]
            s["move"] = "still"
            s["cam"] = locked(sk["cam"])
            c2 = locked(sk["cam2"])
            c2["at"] = 1.4
            s["cam2"] = c2
        elif i == 3:
            # hard cut to the exception, one locked composition on the horror beat
            s["seconds"] = 3.0
            s["framing"] = sk["framing"]
            s["move"] = "still"
            s["cam"] = locked(sk["cam"])
        elif i <= 19:
            s["seconds"] = 3.0
            s["framing"] = sk["framing"]
            if i == 19:
                s["move"] = "still"
                s["framing"] = "wide"
                s["cam"] = json.loads(json.dumps(FRAME1_CAM))
                wide_set = True
            elif i in ESCALATION:
                s["move"] = sk["move"]
                s["cam"] = json.loads(json.dumps(sk["cam"]))
                c2 = json.loads(json.dumps(sk["cam2"]))
                c2["at"] = 1.5
                s["cam2"] = c2
            else:
                s["move"] = "still"
                s["cam"] = locked(sk["cam"])
                c2 = locked(sk["cam2"])
                c2["at"] = 1.5
                s["cam2"] = c2
        elif i == 20:
            sk5 = SKEL[5]
            s["seconds"] = 2.9
            s["framing"] = "low"
            s["move"] = "still"
            s["cam"] = locked(sk5["cam"])
            c2 = locked(sk5["cam2"])
            c2["at"] = 1.5
            s["cam2"] = c2
            wide_set = True
        else:
            s["seconds"] = 2.1
            s["framing"] = "wide"
            s["move"] = "still"
            s["cam"] = json.loads(json.dumps(FRAME1_CAM))
            wide_set = True

        props = {"hum": 0.25, "burst": 0.0, "signText": story["signText"]}
        fx = {"fog": 0.38, "particles": "dust"}
        fx["dark"] = dark_hook if i == 0 else (dark_end if i >= 20 else dark_body)
        stickers = []
        if i == 0:
            voice, key, cast_src, opts = story["shots"][0]
            stickers = list(opts.get("stickers", []))
            sfx = [{"at": 0.0, "name": "whoosh", "volume": 0.03},
                   {"at": 0.12, "name": story["sigSfx"], "volume": 0.14},
                   {"at": 2.25, "name": "pop", "volume": 0.12}]
            shot_desc = "First frame: the rule line, rule card, 2-word title, first seven words, PART 1; hero big and readable; locked camera, no cut."
            sp, qsp = "narrator", None
        elif i <= 19:
            voice, key, cast_src, opts = story["shots"][i]
            stickers = list(opts.get("stickers", []))
            sfx = opts.get("sfx", [{"at": 0.25, "name": "pop", "volume": 0.16}])
            if i == 15:
                sfx = [{"at": 0.15, "name": "boom", "volume": 0.16},
                       {"at": 0.08, "name": story["sigSfx"], "volume": 0.15}]
            elif i == 16:
                sfx = [{"at": 0.15, "name": "boom", "volume": 0.16},
                       {"at": 0.06, "name": "bell", "volume": 0.20},
                       {"at": 0.10, "name": story["sigSfx"], "volume": 0.18}]
            elif i == 19:
                sfx = [{"at": 0.12, "name": story["sigSfx"], "volume": 0.13},
                       {"at": 0.3, "name": "pop", "volume": 0.12}]
            shot_desc = opts.get("shot") or f"{s['framing']} shot at {story['set']}."
            sp, qsp = opts.get("sp", "narrator"), opts.get("qsp")
        elif i == 20:
            voice, key, sp, qsp = "", "", "narrator", None
            props.update({"hum": 0.85, "burst": 0.45, "signText": story["signText"]})
            fx = {"fog": 0.44, "particles": "sparks" if story["warm"] else "embers", "dark": dark_end, "flashAt": 0.0, "shake": 0.28}
            stickers = list(story["stingStickers"])
            sfx = [{"at": 0.0, "name": "bell" if story["warm"] else "boom", "volume": 0.24},
                   {"at": 0.06, "name": "ding" if story["warm"] else "bell", "volume": 0.2}]
            shot_desc = "Extra sting: silent, locked low cut, flash, boom/bell and a burst sticker; own word again on screen."
            cast_src = end_cast
        else:
            voice, key, sp, qsp = story["askVoice"], word, "narrator", None
            props.update({"hum": 0.85, "burst": 0.45, "signText": story["signText"]})
            fx = {"fog": 0.44, "particles": "sparks" if story["warm"] else "embers", "dark": dark_end}
            sfx = [{"at": 0.02, "name": "pop", "volume": 0.18},
                   {"at": 0.12, "name": story["sigSfx"], "volume": 0.12}]
            shot_desc = "One-word comment gate on frame one's angle: IN THIS FUCKING TOWN, loop pill (" + story["endRepeat"] + "), PART 1, MADE-UP STORY and COMMENT " + word + " big on screen; spoken \"Comment " + word + ".\" in the last 2.1 s; rule card stays to the last frame."
            cast_src = end_cast
            s["end"] = {"label": "IN THIS FUCKING TOWN", "note": "PART 1 \u2022 MADE-UP STORY", "prompt": f"COMMENT {word}", "word": word, "repeat": story["endRepeat"]}

        s["voice"] = voice
        s["keyWord"] = key
        s["speaker"] = sp
        if qsp:
            s["quoteSpeaker"] = qsp
        if i <= 19:
            for flag in ("cliffhanger", "twist", "vote", "resolve", "consequence", "callback"):
                if opts and opts.get(flag):
                    s[flag] = True
         # explicit fixed flags by position
        if i == 14:
            s["vote"] = True
        if i in (15, 16):
            s["twist"] = True
        if i == 17:
            s["resolve"] = True
        if i == 18:
            s["consequence"] = True
        if i == 19:
            s["callback"] = True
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
            scale = 0.85
            if i in (0, 21) and len(cast_src) == 3 and item["look"] == "hero":
                x, z, rot, scale = 0, 0.95, 0, 0.98
            c = {"look": item["look"], "x": x, "z": z, "rot": rot, "scale": scale, "face": item["face"]}
            if n == 1 and i == 1 and len(cast_src) == 2:
                c["from"] = WALK_FROM
                c["pose"] = "walk"
            elif item.get("pose"):
                c["pose"] = item["pose"]
            people.append(c)
        s["cast"] = people
        if i == 1:
            s["walk"] = True
        if any((c.get("pose") in ("touch", "write", "press")) or any(it.get("pose") == "touch" and it["look"] == c["look"] for it in cast_src) for c in people):
            s["touch"] = True
        if i == 0:
            s["voiceStart"] = 0.05
            s["voiceSpeed"] = 1.30
            s["hook"] = {"style": "rule", "big": title_words, "small": first7}
            s["wideSet"] = True
        if i == 1:
            s["voiceSpeed"] = 1.26
        if i == 2:
            s["voiceSpeed"] = 1.26
        if i == 21:
            s["voiceSpeed"] = 1.17
        if wide_set:
            s["wideSet"] = True
        s["ruleCard"] = ep["ruleCard"]
        s["captionNames"] = story["names"]
        s["props"] = props
        s["fx"] = fx
        s["sfx"] = sfx
        if stickers:
            s["stickers"] = stickers
        s["shot"] = shot_desc
        ep["scenes"].append(s)

    # plants: exact times are refined from the Whisper word timings after the TTS/Whisper run
    for (name, said_shot, paid_shot) in story["plantList"]:
        ep["plants"].append({
            "name": name,
            "timeIn": round(starts[said_shot - 1] + 0.4, 2),
            "saidIn": f"shot {said_shot}",
            "timePaidOff": round(starts[paid_shot - 1] + 0.4, 2),
            "paidOffIn": f"shot {paid_shot}",
        })

    speeds_path = ROOT / "scripts" / "speeds_batch_1230.json"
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
        "date": "2026-12-31",
        "format": "In This Town - 5 stories (65 s, Kokoro multi-voice, own word + plants + locked exception + Now-closing, 2026-12-31)",
        "ctaWords": {s["slug"]: s["word"] for s in STORIES},
        "mix": "4 dark + 1 warm",
        "episodes": [],
    }
    for n, story in enumerate(STORIES, start=1):
        ep = make_episode(story, n)
        (EP / f"{story['slug']}.json").write_text(json.dumps(ep, indent=2, ensure_ascii=False) + "\n")
        batch["episodes"].append({
            "slug": story["slug"],
            "slot": None,
            "rule": story["rule"],
            "closing": story["closing"],
            "title": story["title"],
            "ownWord": story["word"],
            "commentWord": story["word"],
            "vote": story["vote"],
            "warm": story["warm"],
            "plants": [p["name"] for p in ep["plants"]],
        })
        frames = sum(int(round(sc["seconds"] * 30)) for sc in ep["scenes"])
        print(f"{story['slug']}: {len(ep['scenes'])} shots, {frames} frames = {frames / 30:.2f} s, word {story['word']}, plants {[p['name'] for p in ep['plants']]}")
    (EP / f"{RELEASE}.json").write_text(json.dumps(batch, indent=2, ensure_ascii=False) + "\n")
    print(f"wrote {RELEASE}.json")


if __name__ == "__main__":
    build()
