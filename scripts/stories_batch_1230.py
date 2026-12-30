#!/usr/bin/env python3
"""Story data for batch-2026-12-30 ("In this fucking town", 5 new stories, 65 s).

Format for 2026-12-30 (five mandatory upgrades from the 05:00 research pass):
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
Writes the 5 episode JSONs and src/episodes/batch-2026-12-30.json.
Nothing is scheduled or posted (publishAt is null).
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "src" / "episodes"
SKEL = json.loads((EP / "story-train-voice.json").read_text())["scenes"]

NAME = "IN THIS FUCKING TOWN"
RELEASE = "batch-2026-12-30"
TEMPLATE = "in-this-town-2026-12-30"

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

# 1. dark - candleDiner - own word HUM - "The Hum"
STORIES.append({
    "slug": "story-diner-hum",
    "title": "The Hum",
    "set": "candleDiner",
    "accent": "#FFC44D",
    "accent2": "#FF4B3E",
    "rule": "In this town, candles hum one name, unless you hum back.",
    "closing": "Now candles hum one name, unless you hum back.",
    "word": "HUM",
    "sigSfx": "ding",
    "vote": "HUM or BURN",
    "voteLine": "Hum back, or let it burn?",
    "voteSticker": "HUM or BURN?",
    "endRepeat": "ONE NAME",
    "askVoice": "Comment HUM.",
    "captionLine": "Diner candles hum one name unless you hum back. Can Della hear her daughter again? PART 1. Made-up story. Comment HUM if you want the rest. #inthistown #storytime #dinerstory #familytwist #twistending",
    "hashtags": ["#inthistown", "#storytime", "#dinerstory", "#familytwist", "#twistending"],
    "names": ["Della", "Nora", "Victor"],
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx"},
    "plantList": [("blue marble", 2, 19), ("red ribbons", 3, 18), ("green apron", 3, 19), ("gold tooth", 3, 16)],
    "shotSummary": "22 shots in the all-night diner on Pine Street: Della (hero) and her daughter Nora (seven) sit at Victor's diner, where every candle hums one name, unless you hum back; the exception is shown at 9.0 s (a man hummed back and the candle took him); the candle hums Nora's name and Della hums back, but Nora hums Della's name back too, so the last hum wins and Nora takes Della's place; the closing line repeats the rule on frame one's angle and the gate is Comment HUM.",
    "experiment": "Own word HUM spoken at the rule (0.6 s), at the twist (45-48 s) and in the closing line, with a signature ding; 4 plants (blue marble, red ribbons, green apron, gold tooth) said once by 9 s and all paid off by 54 s; closing line 'Now candles hum one name, unless you hum back.' on frame one's angle; first frame shows hero big, rule card, 2-word title THE HUM and the first seven words; hard cut to the exception at 9.0 s with a locked camera, camera moves only in the escalation block (shots 5-13); twist at 45.0 s; small payoff at 51 s; caption question 'Can Della hear her daughter again?'.",
    "signText": "CANDLES HUM NAMES",
    "dark": (0.30, 0.25, 0.24),
    "shots": [
        ("In this town, candles hum one name, unless you hum back.", "hum", "child:sad,hero:fear,elder:blank",
         {"stickers": [part_tag()]}),
        ("I am Della. Nora, seven. Blue marble.", "Nora", "hero:fear,child:sad",
         {"stickers": [burst("NORA, 7", 560, 330, 50)]}),
        ("Victor: red ribbons, green apron, gold tooth.", "Victor", "elder:blank,hero:fear,child:sad",
         {}),
        ("Last week a man hummed back. The candle took him.", "hummed", "hero:shock,elder:sly,child:sad",
         {"stickers": [burst("IT TOOK HIM")], "cliffhanger": True}),
        ("Tonight one candle hummed Nora's name.", "Nora", "hero:fear,child:sad,elder:sly",
         {"stickers": [burst("NORA'S NAME")], "cliffhanger": True}),
        ("I begged Victor, 'Take my money.' He shook his head.", "money", "hero:sad,child:sad,elder:sly",
         {"qsp": "hero"}),
        ("Victor said, 'Only a name hummed back works.'", "works", "elder:sly,hero:fear,child:fear",
         {"qsp": "oldman", "stickers": [burst("ONLY A NAME")], "cliffhanger": True}),
        ("I hummed back, 'Nora.' The candle went quiet.", "Nora", "hero:fear,child:sad,elder:sly",
         {"qsp": "hero", "stickers": [burst("I HUMMED BACK")], "cliffhanger": True}),
        ("Nora smiled. 'Mom, I feel warm.'", "warm", "child:happy,hero:sad,elder:sly",
         {"qsp": "child"}),
        ("Then the candle hummed again. It hummed my name.", "Della", "hero:shock,child:fear,elder:sly",
         {"qsp": "oldman", "stickers": [burst("IT HUMMED DELLA")], "cliffhanger": True}),
        ("The candle hummed louder. Victor backed away.", "louder", "hero:fear,elder:sly,child:fear",
         {}),
        ("Nora sat up. 'Mom, why is it humming your name?'", "humming", "child:fear,hero:fear,elder:sly",
         {"qsp": "child", "cliffhanger": True}),
        ("I covered her ears. She pulled my hands down.", "ears", "hero:sad,child:fear,elder:sly",
         {"cliffhanger": True}),
        ("Nora whispered, 'I know how to stop it.'", "stop", "child:sad,hero:sad,elder:sly",
         {"qsp": "child"}),
        ("Hum, or let it burn?", "Hum", "hero:fear,child:fear,elder:sly",
         {"stickers": [burst("HUM or BURN?")], "vote": True}),
        ("Victor showed his gold tooth. 'Last hum wins.'", "hum", "elder:sly,hero:fear,child:fear",
         {"qsp": "oldman", "stickers": [tag("THE LAST HUM", 280, 420, 46)], "twist": True}),
        ("Nora gave one last hum. She took my place.", "hum", "child:blank,hero:shock,elder:sly",
         {"stickers": [burst("ONE LAST HUM")], "twist": True, "cliffhanger": True}),
        ("I grabbed her red ribbons. They were freezing cold.", "ribbons", "hero:sad:touch,child:blank,elder:blank",
         {"resolve": True}),
        ("Victor's green apron blurred. Her blue marble rolled away.", "marble", "hero:blank,elder:sly:wave,child:blank",
         {"consequence": True, "stickers": [burst("THE BLUE MARBLE")]}),
        ("Now candles hum one name, unless you hum back.", "hum", "child:blank,hero:blank,elder:sly",
         {"callback": True}),
    ],
    "endCast": "child:blank,hero:blank,elder:sly",
    "stingStickers": [burst("NORA TOOK HER PLACE", 540, 1200, 54)],
    "stingSfx": "cold",
})

# 2. dark - doorHall - own word KNOCK - "One Knock"
STORIES.append({
    "slug": "story-hall-knock",
    "title": "One Knock",
    "set": "doorHall",
    "accent": "#FFB84D",
    "accent2": "#3FA7FF",
    "rule": "In this town, one door knocks back, unless you knock twice.",
    "closing": "Now doors knock back unless you knock twice.",
    "word": "KNOCK",
    "sigSfx": "knock",
    "vote": "KNOCK or WALK",
    "voteLine": "Two knocks, or walk away?",
    "voteSticker": "KNOCK or WALK?",
    "endRepeat": "ONE KNOCK",
    "askVoice": "Comment. Knock.",
    "captionLine": "Hall doors knock back at night unless you knock twice. Can Simon find his son? PART 1. Made-up story. Comment KNOCK if you want the rest. #inthistown #storytime #hallway #fatherson #twistending",
    "hashtags": ["#inthistown", "#storytime", "#hallway", "#fatherson", "#twistending"],
    "names": ["Simon", "Tommy", "Gerald"],
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx"},
    "plantList": [("tin whistle", 2, 9), ("yellow boots", 3, 18), ("brass key", 3, 19), ("lantern", 3, 12)],
    "shotSummary": "22 shots in the dark hall on Ash Street: Simon (hero) looks for his son Tommy (eight); Gerald in his long coat keeps the hall, where one door knocks back, unless you knock twice; the exception is shown at 9.0 s (a woman knocked twice and her door opened); Tommy vanishes into the hall and one door knocks back three times; Simon knocks twice and the door opens, and Gerald reveals that knocking twice lets it out; the closing line repeats the rule on frame one's angle and the gate is Comment KNOCK.",
    "experiment": "Own word KNOCK spoken at the rule (0.7 s), at the twist (45-48 s) and in the closing line, with a signature triple knock; 4 plants (tin whistle, yellow boots, brass key, lantern) said once by 9 s and all paid off by 54 s; closing line 'Now doors knock back unless you knock twice.' on frame one's angle; first frame shows hero big, rule card, 2-word title ONE KNOCK and the first seven words; hard cut to the exception at 9.0 s with a locked camera, camera moves only in the escalation block (shots 5-13); twist at 45.0 s; small payoff at 51 s; caption question 'Can Simon find his son?'.",
    "signText": "ONE DOOR KNOCKS BACK",
    "dark": (0.30, 0.25, 0.25),
    "shots": [
        ("In this town, one door knocks back, unless you knock twice.", "knock", "child:sad,hero:fear,elder:blank",
         {"stickers": [part_tag()]}),
        ("I am Simon. Tommy, eight. Tin whistle.", "Tommy", "hero:fear,child:sad",
         {"stickers": [burst("TOMMY, 8", 560, 330, 50)]}),
        ("Gerald: yellow boots, brass key, lantern.", "Gerald", "elder:sly,hero:fear,child:sad",
         {}),
        ("Last month one woman knocked twice. Her door opened.", "opened", "hero:shock,elder:sly,child:sad",
         {"stickers": [burst("IT OPENED")], "cliffhanger": True}),
        ("Tonight Tommy ran into the hall alone.", "alone", "hero:fear,child:sad,elder:sly",
         {"stickers": [burst("TOBY IS GONE")], "cliffhanger": True}),
        ("I knocked twice on every door. Every room was empty.", "empty", "hero:fear,elder:sly,child:fear",
         {}),
        ("Then one door knocked back. Three slow knocks.", "knocked", "elder:sly,hero:fear,child:fear",
         {"stickers": [burst("THREE KNOCKS")], "cliffhanger": True}),
        ("Gerald pulled my arm. 'Leave that door alone.'", "alone", "hero:fear,elder:sly,child:fear",
         {"qsp": "oldman", "cliffhanger": True}),
        ("A tin whistle played behind it.", "whistle", "hero:shock,elder:sly,child:blank",
         {"stickers": [burst("HIS WHISTLE")]}),
        ("I touched the handle. It was warm as breath.", "warm", "hero:sad,elder:sly,child:blank",
         {}),
        ("The knocking grew louder. The door shook.", "louder", "hero:fear,elder:sly,child:fear",
         {}),
        ("Gerald's lantern went out.", "lantern", "elder:shock,hero:fear,child:fear",
         {"stickers": [burst("THE LANTERN DIED")], "cliffhanger": True}),
        ("In the dark, the door knocked my name.", "knocked", "hero:fear,child:fear,elder:sly",
         {"stickers": [burst("IT KNOCKED MY NAME")], "cliffhanger": True}),
        ("I lifted my fist. I counted two.", "two", "hero:fear,child:sad,elder:sly",
         {"sp": "hero"}),
        ("Two knocks, or walk away?", "Knock", "hero:fear,elder:sly,child:fear",
         {"stickers": [burst("KNOCK or WALK?")], "vote": True}),
        ("I knocked twice. The door opened.", "knocked", "hero:shock,elder:sly,child:blank",
         {"stickers": [tag("KNOCK TWICE", 280, 420, 46)], "twist": True}),
        ("Gerald said, 'The second knock lets it out.'", "Knock", "elder:sly,hero:shock,child:blank",
         {"qsp": "oldman", "stickers": [burst("IT COMES OUT")], "twist": True, "cliffhanger": True}),
        ("Tommy stepped out in his yellow boots. I grabbed him.", "Tommy", "child:sad,hero:sad:touch,elder:sly",
         {"resolve": True}),
        ("The brass key lay at Tommy's feet. The door knocked again.", "key", "hero:blank,child:blank,elder:sly:wave",
         {"consequence": True, "stickers": [burst("THE BRASS KEY")]}),
        ("Now doors knock back unless you knock twice.", "knock", "child:blank,hero:blank,elder:sly",
         {"callback": True}),
    ],
    "endCast": "child:blank,hero:blank,elder:sly",
    "stingStickers": [burst("TWICE LETS IT OUT", 540, 1200, 54)],
    "stingSfx": "cold",
})

# 3. dark - clockLibrary - own word TICK - "The Tick"
STORIES.append({
    "slug": "story-library-tick",
    "title": "The Tick",
    "set": "clockLibrary",
    "accent": "#FFC44D",
    "accent2": "#9C7BFF",
    "rule": "In this town, clocks tick one year, unless you stop them.",
    "closing": "Now clocks tick one year, unless you stop them.",
    "word": "TICK",
    "sigSfx": "click",
    "vote": "TURN or STOP",
    "voteLine": "Turn the last year, or stop the clock?",
    "voteSticker": "TURN or STOP?",
    "endRepeat": "ONE YEAR",
    "askVoice": "Comment TICK.",
    "captionLine": "Library clocks tick one year unless you stop them. Can Marnie save her daughter? PART 1. Made-up story. Comment TICK if you want the rest. #inthistown #storytime #clocklibrary #familytwist #twistending",
    "hashtags": ["#inthistown", "#storytime", "#clocklibrary", "#familytwist", "#twistending"],
    "names": ["Marnie", "Josie", "Miles"],
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx"},
    "plantList": [("red coat", 2, 18), ("blue ribbon", 3, 19), ("silver glasses", 3, 17), ("gold watch", 3, 19)],
    "shotSummary": "22 shots in the clock library on Reed Street: Marnie (hero) winds the great clock to buy years for her sick daughter Josie (seven); Miles in his grey suit keeps the library, where clocks tick one year, unless you stop them; the exception is shown at 9.0 s (a father stopped the clock and his son died at once); Marnie pays year after year until she is eighty; she stops the clock and Josie wakes well, and Miles reveals that Marnie died last winter; the closing line repeats the rule on frame one's angle and the gate is Comment TICK.",
    "experiment": "Own word TICK spoken at the rule (0.7 s), at the twist (45.0 s) and in the closing line, with a signature clock click; 4 plants (red coat, blue ribbon, silver glasses, gold watch) said once by 9 s and all paid off by 54 s; closing line 'Now clocks tick one year, unless you stop them.' on frame one's angle; first frame shows hero big, rule card, 2-word title THE TICK and the first seven words; hard cut to the exception at 9.0 s with a locked camera, camera moves only in the escalation block (shots 5-13); twist at 45.0 s; small payoff at 51 s; caption question 'Can Marnie save her daughter?'.",
    "signText": "CLOCKS TICK YEARS",
    "dark": (0.30, 0.25, 0.26),
    "shots": [
        ("In this town, clocks tick one year, unless you stop them.", "tick", "child:sad,hero:fear,elder:blank",
         {"stickers": [part_tag()]}),
        ("I am Marnie. Josie is seven. Red coat.", "Josie", "hero:fear,child:sad",
         {"stickers": [burst("JOSIE, 7", 560, 330, 50)]}),
        ("Miles: blue ribbon, silver glasses, gold watch.", "Miles", "elder:sly,hero:fear,child:sad",
         {}),
        ("Last winter Miles froze the clock. His son died at once.", "stopped", "hero:shock,elder:sly,child:sad",
         {"stickers": [burst("HIS SON DIED")], "cliffhanger": True}),
        ("Josie has the fever. Miles points at the great clock.", "fever", "hero:sad,child:sad,elder:sly",
         {"stickers": [burst("THE FEVER")]}),
        ("Each tick gives her one year. I pay it.", "tick", "hero:fear,child:sad,elder:sly",
         {}),
        ("I wind. My hair turns white.", "white", "hero:shock,child:sad,elder:sly",
         {"stickers": [burst("MY HAIR TURNS WHITE")], "cliffhanger": True}),
        ("I wind harder. My hands turn to paper.", "hands", "hero:shock,child:sad,elder:sly",
         {}),
        ("I wind every night. I forget my own name.", "forget", "hero:sad,child:sad,elder:sly",
         {}),
        ("Miles said, 'One more night will finish you.'", "finish", "elder:sly,hero:fear,child:fear",
         {"qsp": "oldman", "stickers": [burst("ONE MORE NIGHT")], "cliffhanger": True}),
        ("Josie opened her eyes. 'Mom, you are so old.'", "old", "child:sad,hero:sad,elder:sly",
         {"qsp": "child"}),
        ("I looked in the clock glass. I was eighty.", "eighty", "hero:shock,child:fear,elder:sly",
         {"stickers": [burst("EIGHTY")]}),
        ("'Stop the clock, she dies. Turn, or die.'", "dies", "elder:sly,hero:fear,child:fear",
         {"qsp": "oldman", "stickers": [burst("STOP OR TURN")], "cliffhanger": True}),
        ("I put my hand on the great clock's weight.", "hand", "hero:sad,child:sad,elder:sly",
         {}),
        ("Turn the last year, or stop the clock?", "stop", "hero:fear,child:fear,elder:sly",
         {"stickers": [burst("TURN or STOP?")], "vote": True}),
        ("I stop the clock. One tick. Josie woke.", "tick", "hero:sad,elder:sly,child:blank",
         {"stickers": [tag("ONE LAST TICK", 280, 420, 46)], "twist": True}),
        ("Miles removed silver glasses. 'You died last winter.'", "died", "elder:sly,hero:shock,child:blank",
         {"qsp": "oldman", "stickers": [burst("YOU DIED?")], "twist": True, "cliffhanger": True}),
        ("Josie sat up in her red coat and hugged me.", "Josie", "child:happy:sit,hero:sad:touch,elder:sly",
         {"resolve": True}),
        ("Her blue ribbon fell through my hand. The gold watch stopped.", "ribbon", "hero:blank,child:happy,elder:sly:wave",
         {"consequence": True, "stickers": [burst("THROUGH MY HAND")]}),
        ("Now clocks tick one year, unless you stop them.", "tick", "child:blank,hero:blank,elder:sly",
         {"callback": True}),
    ],
    "endCast": "child:blank,hero:blank,elder:sly",
    "stingStickers": [burst("SHE DIED LAST WINTER", 540, 1200, 54)],
    "stingSfx": "cold",
})

# 4. dark - postOffice - own word CLICK - "One Click"
STORIES.append({
    "slug": "story-post-click",
    "title": "One Click",
    "set": "postOffice",
    "accent": "#FFC44D",
    "accent2": "#FF5A4E",
    "rule": "In this town, stamps click one year, unless you tear them.",
    "closing": "Now stamps click one year, unless you tear them.",
    "word": "CLICK",
    "sigSfx": "click",
    "vote": "SEND or TEAR",
    "voteLine": "Send the last letter, or tear the stamp?",
    "voteSticker": "SEND or TEAR?",
    "endRepeat": "ONE YEAR",
    "askVoice": "Comment CLICK.",
    "captionLine": "Post office stamps click one year unless you tear them. Can Owen save his sister? PART 1. Made-up story. Comment CLICK if you want the rest. #inthistown #storytime #postoffice #brotherstory #twistending",
    "hashtags": ["#inthistown", "#storytime", "#postoffice", "#brotherstory", "#twistending"],
    "names": ["Owen", "Pearl", "Roy"],
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx"},
    "plantList": [("red boots", 2, 19), ("paper crown", 3, 18), ("brass scale", 3, 19), ("green hat", 3, 16)],
    "shotSummary": "22 shots in the post office on Bay Street: Owen (hero) is sick and mails letters for help while raising his little sister Pearl (six); Roy in his green hat runs the post office, where every stamp clicks one year off the sender's life, unless you tear it; the exception is shown at 9.0 s (a man tore a stamp and it clicked anyway); Owen wakes up strong while Pearl sleeps, and Roy shows him the letters: every click took a year from Pearl, who saved him; the closing line repeats the rule on frame one's angle and the gate is Comment CLICK.",
    "experiment": "Own word CLICK spoken at the rule (0.8 s), at the twist payoff (48.0 s) and in the closing line, with a signature stamp click; 4 plants (red boots, paper crown, brass scale, green hat) said once by 9 s and all paid off by 54 s; closing line 'Now stamps click one year, unless you tear them.' on frame one's angle; first frame shows hero big, rule card, 2-word title ONE CLICK and the first seven words; hard cut to the exception at 9.0 s with a locked camera, camera moves only in the escalation block (shots 5-13); twist at 45.0 s; small payoff at 51 s; caption question 'Can Owen save his sister?'.",
    "signText": "STAMPS CLICK YEARS",
    "dark": (0.30, 0.24, 0.25),
    "shots": [
        ("In this town, stamps click one year, unless you tear them.", "click", "child:sad,hero:fear,elder:blank",
         {"stickers": [part_tag()]}),
        ("I am Owen. Pearl, six. Red boots.", "Pearl", "hero:fear,child:sad",
         {"stickers": [burst("PEARL, 6", 560, 330, 50)]}),
        ("Roy: paper crown, brass scale, green hat.", "Roy", "elder:sly,hero:fear,child:sad",
         {}),
        ("Last month a man tore his stamp. It clicked anyway.", "tore", "hero:shock,elder:sly,child:sad",
         {"stickers": [burst("IT CLICKED ANYWAY")], "cliffhanger": True}),
        ("I am sick. I mail letters for help every night.", "sick", "hero:sad,child:sad,elder:sly",
         {"stickers": [burst("I AM SICK")]}),
        ("Each stamp clicks one year off my life.", "clicks", "hero:fear,child:sad,elder:sly",
         {}),
        ("I press the stamp. It clicks.", "clicks", "hero:fear,child:sad,elder:sly",
         {"sp": "hero", "stickers": [burst("ONE YEAR GONE")], "cliffhanger": True}),
        ("Ten letters later, my hair turns white.", "white", "hero:shock,child:sad,elder:sly",
         {"stickers": [burst("TEN LETTERS")]}),
        ("Pearl begs me to stop. I tell her I am fine.", "stop", "child:sad,hero:sad,elder:sly",
         {"qsp": "child"}),
        ("Roy said, 'Every click is one year gone.'", "click", "elder:sly,hero:fear,child:fear",
         {"qsp": "oldman", "stickers": [burst("ONE YEAR GONE")], "cliffhanger": True}),
        ("One night I wake up strong. My cough is gone.", "strong", "hero:shock,child:sad,elder:sly",
         {"stickers": [burst("I FEEL STRONG")]}),
        ("My hair turns black. Pearl sleeps all day.", "black", "hero:fear,child:sad,elder:sly",
         {}),
        ("Roy grabbed my arm. 'Your sister has been busy.'", "sister", "elder:sly,hero:fear,child:blank",
         {"qsp": "oldman", "stickers": [burst("YOUR SISTER?")], "cliffhanger": True}),
        ("I watched Pearl sleep. She held an envelope.", "envelope", "hero:sad,child:sad,elder:sly",
         {}),
        ("Send the last letter, or tear the stamp?", "tear", "hero:fear,child:sad,elder:sly",
         {"stickers": [burst("SEND or TEAR?")], "vote": True}),
        ("Roy raised his green hat. 'Read the address.'", "address", "elder:sly,hero:fear,child:blank",
         {"qsp": "oldman", "stickers": [tag("READ THE ADDRESS", 280, 420, 42)], "twist": True}),
        ("Every click took a year from Pearl. She saved me.", "click", "elder:sly,hero:shock,child:blank",
         {"stickers": [burst("PEARL SAVED ME")], "twist": True, "cliffhanger": True}),
        ("I picked Pearl up. Her paper crown dropped.", "crown", "hero:sad:touch,child:sad,elder:sly",
         {"resolve": True}),
        ("The brass scale showed eighty years. Her red boots still fit.", "eighty", "hero:blank,child:blank,elder:sly:wave",
         {"consequence": True, "stickers": [burst("EIGHTY YEARS")]}),
        ("Now stamps click one year, unless you tear them.", "click", "child:blank,hero:blank,elder:sly",
         {"callback": True}),
    ],
    "endCast": "child:blank,hero:blank,elder:sly",
    "stingStickers": [burst("PEARL PAID FOR HIM", 540, 1200, 54)],
    "stingSfx": "cold",
})

# 5. warm - wellSquare - own word BELLS - "Two Rings"
STORIES.append({
    "slug": "story-square-bells",
    "title": "Two Rings",
    "set": "wellSquare",
    "accent": "#FFD75A",
    "accent2": "#7FC8FF",
    "rule": "In this town, bells give one hour, unless you ring twice.",
    "closing": "Now bells give one hour, unless you ring twice.",
    "word": "BELLS",
    "sigSfx": "bell",
    "vote": "ONCE or TWICE",
    "voteLine": "Ring once for me, or twice for everyone?",
    "voteSticker": "ONCE or TWICE?",
    "endRepeat": "ONE HOUR",
    "askVoice": "Comment BELLS.",
    "captionLine": "Square bells give one hour unless you ring twice. Can Lottie see her nana again? PART 1. Made-up story. Comment BELLS if you want the rest. #inthistown #storytime #squarebells #warmstory #heartwarming",
    "hashtags": ["#inthistown", "#storytime", "#squarebells", "#warmstory", "#heartwarming"],
    "names": ["Lottie", "Nana", "Gwen", "Leo"],
    "warm": True,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "oldman": "am_onyx", "woman": "bf_emma"},
    "plantList": [("red scarf", 2, 18), ("tin ring", 2, 19), ("blue coat", 3, 19), ("silver key", 3, 16)],
    "shotSummary": "22 shots in the town square: Lottie (eight) misses her Nana Gwen; Leo keeps the square, where the bells give one hour with someone you lost, unless you ring twice; the exception is shown at 9.0 s (Leo rang twice and everyone saw someone); Lottie rings once each night and only hears wind, then sees a small girl crying by the well; she turns Leo's silver key and rings the bells twice, and Nana Gwen steps out by the well to say she was always there; the closing line repeats the rule on frame one's angle and the gate is Comment BELLS.",
    "experiment": "The warm story. Own word BELLS spoken at the rule (0.8 s), at the twist (45.0 s) and in the closing line, with the signature bell; 4 plants (red scarf, tin ring, blue coat, silver key) said once by 9 s and all paid off by 54 s; closing line 'Now bells give one hour, unless you ring twice.' on frame one's angle; first frame shows hero big, rule card, 2-word title TWO RINGS and the first seven words; hard cut to the exception at 9.0 s with a locked camera, camera moves only in the escalation block (shots 5-13); twist at 45.0 s; small payoff at 51 s; caption question 'Can Lottie see her nana again?'.",
    "signText": "BELLS GIVE HOURS",
    "dark": (0.30, 0.25, 0.27),
    "shots": [
        ("In this town, bells give one hour, unless you ring twice.", "bells", "child:sad,hero:sad,elder:blank",
         {"stickers": [part_tag()]}),
        ("I am Lottie, eight. Red scarf, tin ring.", "Lottie", "hero:sad,child:sad",
         {"stickers": [burst("LOTTIE, 8", 560, 330, 50)]}),
        ("Leo keeps the square. He has a blue coat and silver key.", "Leo", "elder:blank,hero:sad,child:sad",
         {}),
        ("Last winter Leo rang twice. Everyone saw someone.", "twice", "elder:happy,hero:shock,child:happy",
         {"stickers": [burst("EVERYONE SAW SOMEONE")], "cliffhanger": True}),
        ("Nana Gwen went in May. I ring once each night.", "Nana", "hero:sad,grandma:sad,child:sad",
         {"stickers": [burst("NANA GWEN")]}),
        ("Nana gets one hour. I only hear wind.", "wind", "hero:sad,grandma:blank,elder:sad",
         {}),
        ("I want to see her. Leo shakes his head.", "see", "hero:sad,elder:sad,grandma:blank",
         {"cliffhanger": True}),
        ("Leo said, 'Ring twice. The whole square shares.'", "twice", "elder:sly,hero:sad,child:sad",
         {"qsp": "oldman", "stickers": [burst("THE SQUARE SHARES")]}),
        ("The whole square? I do not want to share Nana.", "share", "hero:sad,elder:sad,child:sad",
         {"qsp": "hero"}),
        ("Leo said, 'Nana loves this town.'", "loves", "elder:sly,hero:sad,child:sad",
         {"qsp": "oldman", "cliffhanger": True}),
        ("I saw a small girl crying by the well.", "crying", "child:sad,hero:sad,elder:sad",
         {"stickers": [burst("SHE IS CRYING")]}),
        ("She held an old photo. Her mom was gone too.", "photo", "child:sad,hero:sad,elder:sad",
         {"qsp": "child"}),
        ("I took a deep breath. I made up my mind.", "mind", "hero:sad,child:sad,elder:sad",
         {"cliffhanger": True}),
        ("Leo stepped back. The bells hung still.", "still", "elder:sad,hero:sad,child:sad",
         {}),
        ("Ring once for me, or twice for everyone?", "twice", "hero:sad,child:sad,elder:sad",
         {"stickers": [burst("ONCE or TWICE?")], "vote": True}),
        ("I turned Leo's silver key. The bells rang twice.", "bells", "hero:happy,elder:happy,child:happy",
         {"stickers": [tag("TWICE", 280, 420, 54)], "twist": True}),
        ("Nana stepped out by the well. 'I was always here.'", "always", "grandma:happy,hero:shock,elder:happy,child:happy",
         {"qsp": "woman", "stickers": [burst("I WAS ALWAYS HERE")], "twist": True, "cliffhanger": True}),
        ("Nana tied my red scarf. She felt warm.", "warm", "hero:happy:touch,grandma:happy,elder:happy",
         {"resolve": True}),
        ("My tin ring warmed. Leo's blue coat trembled.", "warmed", "hero:happy,grandma:happy:wave,elder:happy,child:happy",
         {"consequence": True, "stickers": [burst("NED CRIED")]}),
        ("Now bells give one hour, unless you ring twice.", "bells", "child:blank,hero:happy,elder:blank",
         {"callback": True}),
    ],
    "endCast": "child:happy,hero:happy,elder:happy",
    "stingStickers": [burst("EVERYONE SAW SOMEONE", 540, 1200, 54)],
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
        "styleCheck": "Style check 2026-12-30: rule line on frame 1 and line 1 (finished by 3.2 s, number + loophole + own word), rule card on screen to the last frame, 2-word title + first 7 words on screen, hero big by 1.5 s, hard cut to the exception at 9.0 s with a locked camera, camera moves only in the escalation block (shots 5-13), plants paid off, twist at 45.0 s, closing line 'Now ...' on frame one's angle, silent sting, one-word comment gate COMMENT " + word + ".",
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
        "date": "2026-12-30",
        "format": "In This Town - 5 stories (65 s, Kokoro multi-voice, own word + plants + locked exception + Now-closing, 2026-12-30)",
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
