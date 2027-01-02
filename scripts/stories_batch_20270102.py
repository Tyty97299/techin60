#!/usr/bin/env python3
"""Story data for batch-2027-01-02 ("In this fucking town", 2 new stories, 101 s).

Format 2027-01-02 (long-form batch; 95-110 s, same pipeline as batch-2027-01-01):
  - Runtime 101.00 s (3030 frames), 34 shots: shot 1 3.2 s, shot 2 2.8 s,
    shots 3-32 3.0 s each, shot 33 (silent sting) 2.9 s, shot 34 (ask) 2.1 s.
  - ONE new escalation beat per story (shots 14-24, 39-72 s): a smaller rule
    and a second witness that tighten the trap. Shot lengths are unchanged
    from the 65 s template; the runtime grows only by the 11 new shots.
  - Twist at shot 26, 75.0 s = 74.3 % of the 101 s runtime.
  - Rule shapes: levels (story-fifth-floor) and one-use-only (story-one-song).
    Different from each other and from last batch (everyone-but-me,
    stronger-with-length).
  - Kept from 2027-01-01: shot 1 push-in on the hero caught mid-action, hero
    big and centred, rule card over them from frame 1 to the last frame, title
    (1-2 words) and the first seven spoken words on screen at 0.5 s, spoken
    rule line of 11 words (rest of the rule sits on the card), hard cut to the
    locked exception at 9.0 s, one small payoff before the old 60 s mark,
    "Now ..." closing line (~8 words) on frame one's angle, silent sting, own
    word + signature SFX at rule, twist payoff, closing and ask, caption hook
    under 40 chars with no question mark, gate word and "town" inside it, at
    most 5 inline hashtags.
  - NEW this batch: ask card carries the gate word AND a follow line
    ("FOLLOW FOR PART 2"); rule card readable by 1.5 s (seven words on screen
    at 0.5 s); the loop frame (ask shot, frame one's angle) shows the everyday
    set wide with blank faces, so no face is needed.
Writes the 2 episode JSONs and src/episodes/batch-2027-01-02.json.
Nothing is scheduled or posted (publishAt is null).
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "src" / "episodes"
SKEL = json.loads((EP / "story-train-voice.json").read_text())["scenes"]

NAME = "IN THIS FUCKING TOWN"
RELEASE = "batch-2027-01-02"
TEMPLATE = "in-this-town-2027-01-02"

SHOTS = 34
BEATS = (
    ["open", "stake", "people", "exception"]
    + ["beat1"] * 9             # shots 5-13   (old escalation block)
    + ["beat2"] * 11            # shots 14-24  (NEW escalation beat)
    + ["vote"]                  # 25
    + ["twist"] * 2             # 26-27
    + ["resolve"]               # 28
    + ["consequence"]           # 29
    + ["aftermath"] * 2         # 30-31
    + ["closing"]               # 32
    + ["sting"]                 # 33
    + ["ask"]                   # 34
)

# (framing, SKEL cam source index, mode)
#   frame1 : FRAME1_CAM push-in (shots 1, 32, 34), single moving frame
#   locked1: one locked composition, no cut (shot 4, exception)
#   esc    : real camera move + real cam2 cut at 1.5 s
#   move   : real single camera move, no cut (NEW beat only)
#   cut2   : locked camera + locked cam2 cut at 1.5 s (1.4 s on shot 2)
CAM_PLAN = [
    ("wide", None, "frame1"),    # 1 open
    ("two", 1, "cut2"),          # 2 stake
    ("ots", 2, "cut2"),          # 3 people
    ("insert", 3, "locked1"),    # 4 exception
    ("wide", 4, "esc"),          # 5 beat1
    ("low", 5, "esc"),           # 6
    ("two", 6, "esc"),           # 7
    ("ots", 7, "esc"),           # 8
    ("two", 8, "esc"),           # 9
    ("high", 9, "esc"),          # 10
    ("low", 10, "esc"),          # 11
    ("two", 11, "esc"),          # 12
    ("insert", 12, "esc"),       # 13
    ("two", 16, "move"),         # 14 beat2 (new escalation beat, single moving camera)
    ("ots", 14, "move"),         # 15
    ("low", 18, "move"),         # 16
    ("high", 15, "move"),        # 17
    ("wide", 13, "move"),        # 18
    ("two", 19, "move"),         # 19
    ("ots", 2, "move"),          # 20
    ("low", 5, "move"),          # 21
    ("high", 9, "move"),         # 22
    ("two", 6, "move"),          # 23
    ("insert", 17, "move"),      # 24
    ("ots", 14, "cut2"),         # 25 vote
    ("high", 15, "esc"),         # 26 twist 1
    ("two", 16, "esc"),          # 27 twist 2 (own word payoff)
    ("insert", 17, "cut2"),      # 28 resolve
    ("low", 18, "cut2"),         # 29 consequence
    ("two", 19, "cut2"),         # 30 aftermath 1
    ("ots", 7, "move"),          # 31 aftermath 2
    ("wide", None, "frame1"),    # 32 closing
    ("low", 5, "cut2"),          # 33 silent sting
    ("wide", None, "frame1"),    # 34 ask card
]

SLOTS_BY_N = {
    1: [(0, 0.85, 0)],
    2: [(-0.56, 0.91, 14), (0.56, 0.78, -14)],
    3: [(-0.8, 0.91, 14), (0, 0.78, 0), (0.8, 0.91, -14)],
    4: [(-1.5, 0.91, 14), (-0.5, 0.78, 5), (0.5, 0.91, -5), (1.5, 0.78, -14)],
    5: [(-1.72, 0.91, 14), (-0.86, 0.78, 7), (0, 0.91, 0), (0.86, 0.78, -7), (1.72, 0.91, -14)],
}

WALK_FROM = [2.96, 1.68]

# Frame one's moving hero-wide camera: a real push-in on the hero. Shots 1, 32
# and 34 share the exact same camera, so the closing line and the ask card sit
# on frame one's angle.
FRAME1_CAM = {
    "move": "push",
    "from": [0.0, 1.62, 6.35],
    "to": [0.0, 1.52, 5.45],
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
        if len(bits) > 2 and bits[2]:
            c["pose"] = bits[2]
        if len(bits) > 3 and bits[3]:
            c["hold"] = bits[3]
        out.append(c)
    return out


STORIES = []

# 1. dark - clockLibrary - own word COUNT - shape levels - "Fifth Floor"
STORIES.append({
    "slug": "story-fifth-floor",
    "title": "Fifth Floor",
    "set": "clockLibrary",
    "accent": "#F4C95D",
    "accent2": "#4FD8FF",
    "rule": "In this town, the library has four floors, unless you count the fifth.",
    "ruleVoice": "In this town, the library has four floors, unless you count.",
    "closing": "Now libraries have four floors, unless you count.",
    "word": "COUNT",
    "shape": "levels",
    "sigSfx": "ding",
    "vote": "CLIMB or TURN",
    "voteLine": "Climb through, or turn back?",
    "voteSticker": "CLIMB or TURN?",
    "endRepeat": "ONE COUNT",
    "askVoice": "Comment. Count.",
    "captionHook": "Count five floors in this town",
    "hashtags": ["#inthistown", "#storytime", "#clocklibrary", "#twistending", "#horrorstory"],
    "names": ["Lena", "Milo", "Edith", "Evan"],
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx"},
    "plantList": [("red scarf", 2, 9), ("green stamp", 3, 16), ("brass key", 3, 22)],
    "shotSummary": "34 shots in the clock library on King Street: Lena (hero) brings her little brother Milo (eight) to find their missing mom, where the library has four floors unless you count the fifth; the exception is shown at 9.0 s (a man counted five floors and never came down); Edith the librarian (green stamp, brass key) stamps books; the first escalation block tightens the climb (floors four has no windows, a book shows Lena's name); the NEW escalation beat at 39-72 s adds a second witness, Evan, an eight-year-old who climbed for his mom and lost one memory per step, and the smaller rule (each step up takes one memory); Lena forgets her address and Milo's birthday, the brass key turns cold, and a door opens on Mom reading at a table; Lena steps through and Mom says they count the reader too; Milo pulls her back and a book on the step says Run; rule shape: levels; closing line on frame one's angle; gate Comment COUNT.",
    "experiment": "Rule shape levels: the library has floors, and each floor above four costs one memory per step. Own word COUNT spoken at the rule (0.8 s), at the twist ('We count the reader too', 75.0 s) and in the closing line ('Now libraries have four floors, unless you count.'), with signature SFX ding; 3 plants (red scarf, green stamp, brass key) said once by 9 s and paid off by 72 s, two of them before 60 s; spoken rule cut to 11 words, the rest (the fifth) sits on the rule card only; shot 1 is a moving push-in on Lena pointing up at the clock; one new escalation beat (shots 14-24, 39-72 s) with second witness Evan and the smaller rule (each step takes one memory); twist at 75.0 s (74.3 % of 101 s); caption hook 30 chars, no question, with COUNT and town inside.",
    "signText": "CLOCK LIBRARY",
    "dark": (0.30, 0.25, 0.30),
    "shots": [
        ("In this town, the library has four floors, unless you count.", "count", "child:sad,hero:fear:point,elder:blank",
         {"stickers": [part_tag()]}),
        ("I am Lena. Milo is eight. Red scarf.", "Milo", "hero:fear,child:sad",
         {"stickers": [burst("MILO, 8", 560, 330, 50)]}),
        ("My brass key. Edith held a green stamp.", "Edith", "elder:blank,hero:fear,child:sad",
         {}),
        ("Last year one man counted five floors. He never came down.", "counted", "hero:shock,elder:sly,child:sad",
         {"stickers": [burst("HE NEVER CAME DOWN")], "cliffhanger": True}),
        ("Tonight I brought Milo to find our mom.", "Milo", "hero:sad:touch,child:sad,elder:sly",
         {}),
        ("She came here in spring. She read one book.", "book", "hero:sad,child:sad,elder:sly",
         {}),
        ("She called me. She said, 'The top floor is warm.'", "warm", "hero:sad,child:sad,elder:sly",
         {"qsp": "hero", "stickers": [burst("THE TOP FLOOR")], "cliffhanger": True}),
        ("Four floors. The sign says so. We climbed fast.", "climbed", "hero:fear,child:sad,elder:sly",
         {"cliffhanger": True}),
        ("Milo's red scarf caught on the rail. I pulled it free.", "scarf", "hero:shock,child:sad,elder:sly",
         {"stickers": [burst("MY RED SCARF")], "cliffhanger": True}),
        ("On floor three, the lights went out. Milo held my hand.", "lights", "hero:fear,child:sad,elder:sly",
         {"cliffhanger": True}),
        ("Floor four was warm. There were no windows.", "windows", "hero:fear,child:sad,elder:sly",
         {}),
        ("A book lay open on a desk. It had my name.", "name", "hero:shock,child:sad,elder:sly",
         {"cliffhanger": True}),
        ("At the back of the room, a boy sat facing the wall.", "boy", "hero:shock,child:sad,elder:sly",
         {"cliffhanger": True}),
        ("He turned around. He was eight, like Milo.", "eight", "hero:fear,kid:sad,child:sad",
         {}),
        ("He said, 'I came for my mom. My name is Evan.'", "Evan", "hero:fear,kid:sad,child:sad",
         {"qsp": "child"}),
        ("A green stamp glowed on the back of his hand.", "stamp", "hero:shock,kid:sad,child:sad",
         {"stickers": [burst("A GREEN STAMP")], "cliffhanger": True}),
        ("Evan said, 'Each step up takes one memory.'", "memory", "hero:fear,kid:sad,child:sad",
         {"qsp": "child", "stickers": [burst("ONE MEMORY PER STEP", 560, 330, 44)], "cliffhanger": True}),
        ("I took one step. The clock struck once.", "step", "hero:fear,child:sad,kid:sad",
         {}),
        ("I forgot our address. I forgot our door.", "address", "hero:sad,child:sad,kid:sad",
         {"stickers": [burst("I FORGOT OUR ADDRESS", 560, 330, 44)]}),
        ("I took the next step. I forgot Milo's birthday.", "birthday", "hero:sad,child:sad,kid:sad",
         {}),
        ("Milo said, 'Lena! The kitchen clock!'", "clock", "hero:sad,child:sad,kid:sad",
         {"qsp": "child"}),
        ("The brass key in my pocket turned ice cold.", "brass", "hero:shock,child:sad,kid:sad",
         {"stickers": [burst("ICE COLD")], "cliffhanger": True}),
        ("The stairs stopped. A door stood where the wall was.", "door", "hero:fear,child:sad,kid:sad",
         {"cliffhanger": True}),
        ("I opened it. Mom sat at a table, reading a book.", "Mom", "hero:fear,child:sad,mum:blank",
         {"stickers": [burst("MOM")], "cliffhanger": True}),
        ("Climb through, or turn back?", "Climb", "hero:fear,child:sad,elder:sly",
         {"stickers": [burst("CLIMB or TURN?")], "vote": True}),
        ("I stepped through. Mom looked up and smiled.", "smiled", "mum:happy,hero:shock,child:sad",
         {"twist": True}),
        ("She said, 'Lena, sit down. We count the reader too.'", "count", "mum:sly,hero:shock,child:sad",
         {"qsp": "hero", "stickers": [burst("SIT DOWN, LENA")], "twist": True, "cliffhanger": True}),
        ("Milo grabbed my arm and pulled me back.", "arm", "child:happy:touch,hero:sad:touch,mum:sly",
         {"resolve": True}),
        ("The door shut. The stairs went down and down.", "shut", "hero:blank,child:blank,elder:sly",
         {"consequence": True}),
        ("A book on the step said, 'Run.'", "book", "hero:shock,child:sad,elder:blank",
         {"qsp": "oldman", "stickers": [burst("RUN")]}),
        ("We ran. Behind us, the clock counted five.", "counted", "hero:fear:run,child:sad:run,elder:blank",
         {"cliffhanger": True}),
        ("Now libraries have four floors, unless you count.", "count", "child:blank,hero:blank,elder:sly",
         {"callback": True}),
    ],
    "endCast": "child:blank,hero:blank,elder:sly",
    "stingStickers": [burst("IT COUNTS THE READER", 540, 1200, 54)],
    "stingSfx": "cold",
})

# 2. dark - candleDiner - own word FEED - shape one-use-only - "One Song"
STORIES.append({
    "slug": "story-one-song",
    "title": "One Song",
    "set": "candleDiner",
    "accent": "#FF86B0",
    "accent2": "#FFE066",
    "rule": "In this town, the jukebox sings once, unless you feed it a silver coin.",
    "ruleVoice": "In this town, the jukebox sings once, unless you feed it.",
    "closing": "Now the jukebox sings once, unless you feed it.",
    "word": "FEED",
    "shape": "one-use-only",
    "sigSfx": "boing",
    "vote": "FEED or RUN",
    "voteLine": "Feed it, or grab Sam and run?",
    "voteSticker": "FEED or RUN?",
    "endRepeat": "ONE COIN",
    "askVoice": "Comment. Feed.",
    "captionHook": "Never feed this town's jukebox",
    "hashtags": ["#inthistown", "#storytime", "#jukebox", "#twistending", "#horrorstory"],
    "names": ["Tessa", "Sam", "Martha", "Ruth"],
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx", "other": "af_nicole"},
    "plantList": [("red cap", 2, 9), ("blue cup", 3, 16), ("silver dollar", 3, 22)],
    "shotSummary": "34 shots in the candle diner: Tessa (hero) and her little brother Sam (nine) come back to hear their missing mom's song, where the jukebox sings once unless you feed it; the exception is shown at 9.0 s (a man fed it, it sang, and he never got up); Martha the owner (blue cup, silver dollar) warns them; the first escalation block tightens the trap (one song left, the glass goes dark, Mom fed it a coin); the NEW escalation beat at 39-72 s adds a second witness, Ruth, who fed it once and has sat in the corner booth for ten years, and the smaller rule (once it sings, it starts to feed); Tessa pushes a coin in, Mom's voice plays, Sam's eyes go white, Tessa's silver dollar drops and the singing stops, then a new song starts in Tessa's own voice; Martha says it feeds on Tessa now; Tessa grabs Sam and runs; the jukebox had not come to sing, it had come to feed; Ruth stands up; a page on the counter lists every name it took, and Mom's name is crossed out with Tessa's next; rule shape: one-use-only; closing line on frame one's angle; gate Comment FEED.",
    "experiment": "Rule shape one-use-only: the jukebox sings only once for a coin, unless you feed it. Own word FEED spoken at the rule (0.8 s), at the twist ('It had come to feed', 75.0 s) and in the closing line ('Now the jukebox sings once, unless you feed it.'), with signature SFX boing; 3 plants (red cap, blue cup, silver dollar) said once by 9 s and paid off by 72 s, two of them before 60 s; spoken rule cut to 11 words, the rest (a silver coin) sits on the rule card only; shot 1 is a moving push-in on Tessa pressing the jukebox button; one new escalation beat (shots 14-24, 39-72 s) with second witness Ruth and Martha's smaller rule; twist at 75.0 s (74.3 % of 101 s); caption hook 30 chars, no question, with FEED and town inside.",
    "signText": "CANDLE DINER",
    "dark": (0.30, 0.25, 0.25),
    "shots": [
        ("In this town, the jukebox sings once, unless you feed it.", "feed", "child:sad,hero:fear:press,elder:blank",
         {"stickers": [part_tag()]}),
        ("I am Tessa. Sam is nine. Red cap.", "Sam", "hero:fear,child:sad",
         {"stickers": [burst("SAM, 9", 560, 330, 50)]}),
        ("My silver dollar. A blue cup sat on the counter.", "cup", "elder:blank,hero:fear,child:sad",
         {}),
        ("Last month a man fed it. It sang. He never got up.", "fed", "hero:shock,elder:sly,child:sad",
         {"stickers": [burst("HE NEVER GOT UP")], "cliffhanger": True}),
        ("Tonight Sam and I came to hear our mother's song.", "song", "hero:sad:touch,child:sad,elder:sly",
         {}),
        ("Martha said, 'Your mom played it every Friday night.'", "Friday", "hero:sad,child:sad,elder:sly",
         {"qsp": "oldman"}),
        ("The jukebox sat by the window. It had one song left.", "jukebox", "hero:fear,child:sad,elder:sly",
         {"stickers": [burst("ONE SONG LEFT")], "cliffhanger": True}),
        ("I held my coin tight. I did not feed it.", "coin", "hero:fear,child:sad,elder:sly",
         {}),
        ("Sam's red cap fell off. He did not pick it up.", "cap", "hero:shock,child:sad,elder:sly",
         {"stickers": [burst("MY RED CAP")], "cliffhanger": True}),
        ("He climbed on a stool. He pressed the big button.", "button", "hero:fear,child:sad,elder:sly",
         {}),
        ("Nothing played. The glass went dark.", "dark", "hero:fear,child:sad,elder:sly",
         {}),
        ("Martha grabbed my arm. 'Your mom fed it a coin.'", "arm", "hero:sad,child:sad,elder:sly",
         {"qsp": "oldman", "stickers": [burst("MOM FED IT")], "cliffhanger": True}),
        ("The corner booth lamp turned on by itself.", "lamp", "hero:shock,child:sad,elder:sly",
         {"cliffhanger": True}),
        ("The jukebox clicked. A woman sat in the corner booth.", "woman", "hero:shock,june:blank,child:sad",
         {}),
        ("She said, 'My name is Ruth. I fed it once.'", "Ruth", "hero:fear,june:sly,child:sad",
         {"qsp": "other"}),
        ("The blue cup was full of silver coins.", "cup", "hero:shock,elder:sly,child:sad",
         {"stickers": [burst("FULL OF COINS")], "cliffhanger": True}),
        ("Ruth said, 'One song kept me here ten years.'", "years", "hero:fear,june:sly,child:sad",
         {"qsp": "other"}),
        ("Sam said, 'Play the song again.'", "play", "hero:sad,child:sad,june:sly",
         {"qsp": "child"}),
        ("I pushed a coin in. The jukebox sang.", "pushed", "hero:fear,child:sad,june:sly",
         {}),
        ("It was Mom's voice. She sang our kitchen song.", "voice", "hero:shock,child:sad,june:sly",
         {}),
        ("Sam stepped closer. His eyes went white.", "white", "hero:fear,child:shock,june:sly",
         {"stickers": [burst("HIS EYES WENT WHITE", 560, 330, 44)], "cliffhanger": True}),
        ("I dropped my silver dollar. The singing stopped.", "dollar", "hero:fear,child:sad,june:sly",
         {"stickers": [burst("THE SINGING STOPPED", 560, 330, 44)]}),
        ("Then a new song started. It was my own voice.", "voice", "hero:shock,child:shock,june:sly",
         {"cliffhanger": True}),
        ("Martha said, 'It feeds on you, Tessa.'", "Tessa", "hero:fear,child:sad,elder:sly",
         {"qsp": "oldman", "stickers": [burst("IT FEEDS ON YOU")], "cliffhanger": True}),
        ("Feed it, or grab Sam and run?", "Feed", "hero:fear,child:sad,elder:sly",
         {"stickers": [burst("FEED or RUN?")], "vote": True}),
        ("I grabbed Sam. The song got louder.", "Sam", "child:sad,hero:fear:touch,elder:sly",
         {"twist": True}),
        ("The jukebox stopped singing. It had come to feed.", "feed", "hero:shock,elder:sly,child:sad",
         {"stickers": [burst("IT CAME TO FEED")], "twist": True, "cliffhanger": True}),
        ("I pulled the plug. The music died. Sam blinked.", "plug", "child:happy:touch,hero:sad:touch,elder:sly",
         {"resolve": True}),
        ("Ruth stood up. She had been sitting for ten years.", "years", "hero:blank,june:blank,elder:blank",
         {"consequence": True}),
        ("A page lay open on the counter. It listed every name.", "page", "hero:fear,elder:sly,child:sad",
         {"stickers": [burst("EVERY NAME")]}),
        ("Mom's name was crossed out. Mine was next.", "crossed", "hero:shock,child:sad,elder:sly",
         {"cliffhanger": True}),
        ("Now the jukebox sings once, unless you feed it.", "feed", "child:blank,hero:blank,elder:sly",
         {"callback": True}),
    ],
    "endCast": "child:blank,hero:blank,elder:sly",
    "stingStickers": [burst("IT WAS NEVER SINGING", 540, 1200, 54)],
    "stingSfx": "cold",
})


def shot_seconds(i):
    if i == 0:
        return 3.2
    if i == 1:
        return 2.8
    if i <= 31:
        return 3.0
    if i == 32:
        return 2.9
    return 2.1


def make_episode(story, number):
    slug = story["slug"]
    word = story["word"]
    rule = story["rule"]
    rule_voice = story["ruleVoice"]
    title_words = story["title"].upper()
    first7 = " ".join(rule_voice.split()[:7]).upper()
    caption_line = story["captionHook"] + " " + " ".join(story["hashtags"])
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
        "styleCheck": "Style check 2027-01-02 (long-form, 101 s, 34 shots): shot 1 has motion (push-in on the hero caught mid-action, hero big and centred, rule card on them), title + first 7 spoken words on screen from frame 1 (rule card readable by 1.5 s), spoken rule line 11 words (rest on the card), no cut before 3.2 s, hard cut to the locked exception at 9.0 s, camera moves in the escalation block (shots 5-13) and the new escalation beat (shots 14-24, single moving camera, second witness + smaller rule), one small payoff before 60 s, twist at 75.0 s (74.3 % of runtime), 'Now ...' closing line on frame one's angle, silent sting, comment gate COMMENT " + word + " on the ask card with FOLLOW FOR PART 2, loop frame on frame one's angle with blank faces, caption hook under 40 chars with no question mark and gate word + town inside, rule shape " + story["shape"] + ".",
        "hookType": "rule-own-word",
        "hookScore": 8.8,
        "altHooks": [rule_voice, story["closing"], story["voteLine"]],
        "chosenHookIndex": 0,
        "ctaWord": word,
        "commentWord": word,
        "ownWord": word,
        "ruleShape": story["shape"],
        "sigSfx": story["sigSfx"],
        "ruleCard": rule.upper(),
        "ruleVoice": rule_voice,
        "closingLine": story["closing"],
        "titleWords": story["title"].split(),
        "captionHook": story["captionHook"],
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
        "captionLine": caption_line,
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
    for i in range(SHOTS):
        starts.append(frame / 30.0)
        frame += int(round(shot_seconds(i) * 30))
    for i in range(SHOTS):
        sid = f"{prefix}-{i + 1:02d}"
        s = {"id": sid, "voice": "", "keyWord": "", "type": "story3d", "set": story["set"], "beat": BEATS[i]}
        framing, src, mode = CAM_PLAN[i]
        s["seconds"] = shot_seconds(i)
        s["framing"] = framing
        wide_set = False
        if mode == "frame1":
            s["move"] = FRAME1_CAM["move"]
            s["cam"] = json.loads(json.dumps(FRAME1_CAM))
            wide_set = True
        elif mode == "locked1":
            s["move"] = "still"
            s["cam"] = locked(SKEL[src]["cam"])
        elif mode == "esc":
            s["move"] = SKEL[src]["cam"]["move"]
            s["cam"] = json.loads(json.dumps(SKEL[src]["cam"]))
            c2 = json.loads(json.dumps(SKEL[src]["cam2"]))
            c2["at"] = 1.5
            s["cam2"] = c2
        elif mode == "move":
            s["move"] = SKEL[src]["cam"]["move"]
            s["cam"] = json.loads(json.dumps(SKEL[src]["cam"]))
        elif mode == "cut2":
            s["move"] = "still"
            s["cam"] = locked(SKEL[src]["cam"])
            c2 = locked(SKEL[src]["cam2"])
            c2["at"] = 1.4 if i == 1 else 1.5
            s["cam2"] = c2
        else:
            raise SystemExit(f"bad cam mode {mode}")

        props = {"hum": 0.25, "burst": 0.0, "signText": story["signText"]}
        fx = {"fog": 0.38, "particles": "dust"}
        fx["dark"] = dark_hook if i == 0 else (dark_end if i >= 31 else dark_body)
        stickers = []
        if i == 0:
            voice, key, cast_src, opts = story["shots"][0]
            stickers = list(opts.get("stickers", []))
            sfx = [{"at": 0.0, "name": "whoosh", "volume": 0.03},
                   {"at": 0.12, "name": story["sigSfx"], "volume": 0.14},
                   {"at": 2.25, "name": "pop", "volume": 0.12}]
            shot_desc = "First frame with motion: push-in on the hero caught mid-action, big and centred, with the rule card over them, the 11-word rule line, 2-word title, first seven spoken words and PART 1; no cut."
            sp, qsp = "narrator", None
        elif i <= 31:
            voice, key, cast_src, opts = story["shots"][i]
            stickers = list(opts.get("stickers", []))
            sfx = opts.get("sfx", [{"at": 0.25, "name": "pop", "volume": 0.16}])
            if i == 3:
                sfx = [{"at": 0.1, "name": "boom", "volume": 0.16},
                       {"at": 0.22, "name": "pop", "volume": 0.12}]
            elif i == 25:
                sfx = [{"at": 0.15, "name": "boom", "volume": 0.16},
                       {"at": 0.08, "name": story["sigSfx"], "volume": 0.15}]
            elif i == 26:
                sfx = [{"at": 0.15, "name": "boom", "volume": 0.16},
                       {"at": 0.06, "name": "bell", "volume": 0.20},
                       {"at": 0.10, "name": story["sigSfx"], "volume": 0.18}]
            elif i == 31:
                sfx = [{"at": 0.12, "name": story["sigSfx"], "volume": 0.13},
                       {"at": 0.3, "name": "pop", "volume": 0.12}]
            shot_desc = opts.get("shot") or f"{s['framing']} shot at {story['set']}."
            sp, qsp = opts.get("sp", "narrator"), opts.get("qsp")
        elif i == 32:
            voice, key, sp, qsp = "", "", "narrator", None
            props.update({"hum": 0.85, "burst": 0.45, "signText": story["signText"]})
            fx = {"fog": 0.44, "particles": "embers", "dark": dark_end, "flashAt": 0.0, "shake": 0.28}
            stickers = list(story["stingStickers"])
            sfx = [{"at": 0.0, "name": "boom", "volume": 0.24},
                   {"at": 0.06, "name": "bell", "volume": 0.2}]
            shot_desc = "Extra sting: silent, locked low cut, flash, boom/bell and a burst sticker; own word again on screen."
            cast_src = end_cast
        else:
            voice, key, sp, qsp = story["askVoice"], word, "narrator", None
            props.update({"hum": 0.85, "burst": 0.45, "signText": story["signText"]})
            fx = {"fog": 0.44, "particles": "embers", "dark": dark_end}
            sfx = [{"at": 0.02, "name": "pop", "volume": 0.18},
                   {"at": 0.12, "name": story["sigSfx"], "volume": 0.13}]
            shot_desc = "Ask card on frame one's angle (loop frame): wide everyday set, blank faces, IN THIS FUCKING TOWN, loop pill (" + story["endRepeat"] + "), PART 1, MADE-UP STORY, COMMENT " + word + " and FOLLOW FOR PART 2 big on screen; spoken \"Comment " + word + ".\"; rule card stays to the last frame."
            cast_src = end_cast
            s["end"] = {"label": "IN THIS FUCKING TOWN", "note": "PART 1 \u2022 MADE-UP STORY", "prompt": f"COMMENT {word}", "word": word, "repeat": story["endRepeat"], "follow": "FOLLOW FOR PART 2"}

        s["voice"] = voice
        s["keyWord"] = key
        s["speaker"] = sp
        if qsp:
            s["quoteSpeaker"] = qsp
        if i <= 31:
            for flag in ("cliffhanger", "twist", "vote", "resolve", "consequence", "callback"):
                if opts and opts.get(flag):
                    s[flag] = True
         # explicit fixed flags by position
        if i == 24:
            s["vote"] = True
        if i in (25, 26):
            s["twist"] = True
        if i == 27:
            s["resolve"] = True
        if i == 28:
            s["consequence"] = True
        if i == 31:
            s["callback"] = True
        if i == 32:
            s["sting"] = True
        if i == 33:
            s["ask"] = True

        if isinstance(cast_src, str):
            cast_src = cast(cast_src)
        slots = SLOTS_BY_N.get(len(cast_src)) or SLOTS_BY_N[3]
        people = []
        for n, item in enumerate(cast_src):
            x, z, rot = slots[min(n, len(slots) - 1)]
            scale = 0.85
            c = {"look": item["look"], "x": x, "z": z, "rot": rot, "scale": scale, "face": item["face"]}
            if item.get("pose"):
                c["pose"] = item["pose"]
            if item.get("hold"):
                c["hold"] = item["hold"]
            if i in (0, 31) and item["look"] == "hero":
                # hero big and centred on frame one and on the closing line (same angle as frame one);
                # the ask card (loop frame) keeps the wide everyday set with blank faces
                x, z, rot, scale = 0, 0.98, 0, 0.98
                c.update({"x": x, "z": z, "rot": rot, "scale": scale})
            if n == 1 and i == 1 and len(cast_src) == 2 and item["look"] != "hero":
                c["from"] = WALK_FROM
                c["pose"] = "walk"
            people.append(c)
        s["cast"] = people
        if i == 1:
            s["walk"] = True
        if any((c.get("pose") in ("touch", "write", "press")) for c in people):
            s["touch"] = True
        if i == 0:
            s["voiceStart"] = 0.05
            s["voiceSpeed"] = 1.30
            s["hook"] = {"style": "rule", "big": title_words, "small": first7}
            s["wideSet"] = True
            s["heroAction"] = people[[it["look"] for it in cast_src].index("hero")].get("pose")
        if i == 1:
            s["voiceSpeed"] = 1.26
        if i == 2:
            s["voiceSpeed"] = 1.26
        if i == 33:
            s["voiceSpeed"] = 1.25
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

    speeds_path = ROOT / "scripts" / "speeds_batch_20270102.json"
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
        "date": "2027-01-02",
        "format": "In This Town - 2 stories (101 s long-form, 34 shots, Kokoro multi-voice, one new escalation beat per story, twist at 74 %, rule shapes levels + one-use-only, ask card with gate word + follow line, 2027-01-02)",
        "ctaWords": {s["slug"]: s["word"] for s in STORIES},
        "mix": "2 dark (daily cap: 2 videos a day)",
        "ruleShapes": {s["slug"]: s["shape"] for s in STORIES},
        "episodes": [],
    }
    for n, story in enumerate(STORIES, start=1):
        ep = make_episode(story, n)
        (EP / f"{story['slug']}.json").write_text(json.dumps(ep, indent=2, ensure_ascii=False) + "\n")
        batch["episodes"].append({
            "slug": story["slug"],
            "slot": None,
            "rule": story["rule"],
            "ruleVoice": story["ruleVoice"],
            "closing": story["closing"],
            "title": story["title"],
            "ownWord": story["word"],
            "commentWord": story["word"],
            "ruleShape": story["shape"],
            "vote": story["vote"],
            "warm": story["warm"],
            "plants": [p["name"] for p in ep["plants"]],
        })
        frames = sum(int(round(sc["seconds"] * 30)) for sc in ep["scenes"])
        print(f"{story['slug']}: {len(ep['scenes'])} shots, {frames} frames = {frames / 30:.2f} s, word {story['word']}, shape {story['shape']}, plants {[p['name'] for p in ep['plants']]}")
    (EP / f"{RELEASE}.json").write_text(json.dumps(batch, indent=2, ensure_ascii=False) + "\n")
    print(f"wrote {RELEASE}.json")


if __name__ == "__main__":
    build()
