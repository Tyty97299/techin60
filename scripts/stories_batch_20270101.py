#!/usr/bin/env python3
"""Story data for batch-2027-01-01 ("In this fucking town", 2 new stories, 65 s).

Format 2027-01-01 (five mandatory upgrades from today's research brief):
  1. SHOT 1 HAS MOTION: the hero is caught mid-action in frame 1 (action pose,
     big and centred) and the first camera is a real push-in, not a still.
     The rule card sits over the hero from frame 1 to the last frame.
  2. RULE LINE CUT TO 11 SPOKEN WORDS: shot 1 speaks an 11-word rule line
     (inside the first 3 s); the rest of the full rule sits on the on-screen
     rule card only, not in the voice.
  3. CAPTION UNDER 40 CHARACTERS, NO QUESTION: one hook line under 40 chars
     before the hashtags, no question mark, with the comment word inside it.
  4. RULE SHAPE ROTATION: each story is tagged with one rule shape in the
     story JSON (one-use-only / everyone-but-me / levels / stronger-with-length).
     This batch uses everyone-but-me (night bus) and stronger-with-length
     (photo studio). The two stories use different shapes.
  5. ASK CARD CARRIES THE WORD: the comment word is on the ask card and in
     the first 40 caption characters.

Kept from 2026-12-31: own word heard at the rule, at the twist payoff and in
the closing line; signature SFX; 3-5 plants said once before the trouble and
paid off by the end; hard cut to the exception at 9.0 s with a locked camera;
twist at 45.0 s; one small payoff before 60 s; closing line "Now ..." plus the
rule in about eight words over frame one's angle; silent sting; an ask card on
the last cut; <= 5 inline hashtags; whisper-safe names and lines.

Timing: shot 1 3.2 s, shot 2 2.8 s, shots 3-20 3.0 s each, shot 21 2.9 s
(silent sting), shot 22 2.1 s (comment gate). 22 shots, 1950 frames = 65.00 s.
Writes the 2 episode JSONs and src/episodes/batch-2027-01-01.json.
Nothing is scheduled or posted (publishAt is null).
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "src" / "episodes"
SKEL = json.loads((EP / "story-train-voice.json").read_text())["scenes"]

NAME = "IN THIS FUCKING TOWN"
RELEASE = "batch-2027-01-01"
TEMPLATE = "in-this-town-2027-01-01"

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

# Frame one's moving hero-wide camera: a real push-in on the hero. Shots 1, 20
# and 22 share the exact same camera, so the closing line and the ask card sit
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

# 1. dark - nightBus - own word STOP - shape everyone-but-me - "Night Bus"
STORIES.append({
    "slug": "story-night-stop",
    "title": "Night Bus",
    "set": "nightBus",
    "accent": "#B8F03A",
    "accent2": "#A26BFF",
    "rule": "In this town, one night bus stops for everyone except me, unless you clap twice.",
    "ruleVoice": "In this town, one night bus stops for everyone except me.",
    "closing": "Now night buses stop for all but me.",
    "word": "STOP",
    "shape": "everyone-but-me",
    "sigSfx": "bell",
    "vote": "CLAP or HOLD",
    "voteLine": "Clap twice, or hold Eddie back?",
    "voteSticker": "CLAP or HOLD?",
    "endRepeat": "ONE STOP",
    "askVoice": "Comment. Stop.",
    "captionHook": "One night bus will stop for all but me",
    "hashtags": ["#inthistown", "#storytime", "#nightbus", "#twistending", "#horrorstory"],
    "names": ["Mona", "Eddie", "Dennis"],
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx"},
    "plantList": [("paper pass", 2, 16), ("gold watch", 3, 19), ("silver whistle", 3, 19), ("black umbrella", 3, 18)],
    "shotSummary": "22 shots at the night bus stop on Elm Street: Mona (hero) waits every night with her little brother Eddie (eight), where one night bus stops for everyone except her, unless you clap twice; Dennis the driver (gold watch, silver whistle, black umbrella) looks right through her; the exception is shown at 9.0 s (a man clapped twice, got on and never left); Eddie claps twice to reach their mom and the bus stops for him; Dennis shows Mona her paper pass: this stop is for the dead, and that is why it stops for Eddie; Eddie drops his black umbrella and hugs her, the bus leaves, and Dennis's gold watch and silver whistle stay behind; rule shape: everyone-but-me; closing line on frame one's angle; gate Comment STOP.",
    "experiment": "Rule shape everyone-but-me: the night bus stops for everyone except Mona. Own word STOP spoken at the rule (0.6 s), at the twist ('This stop is for the dead', 45.0 s) and in the closing line ('Now night buses stop for all but me.'), with a signature bell; 4 plants (paper pass, gold watch, silver whistle, black umbrella) said once by 9 s and all paid off by 57 s; spoken rule cut to 11 words, the rest (unless you clap twice) sits on the rule card only; shot 1 is a moving push-in on Mona waving at the bus; twist at 45.0 s; caption hook 38 chars, no question, with STOP inside the first 40 chars.",
    "signText": "NIGHT BUS",
    "dark": (0.30, 0.25, 0.30),
    "shots": [
        ("In this town, one night bus stops for everyone except me.", "stop", "child:sad,hero:fear:wave,elder:blank",
         {"stickers": [part_tag()]}),
        ("I am Mona. Eddie is six. Paper pass.", "Eddie", "hero:fear,child:sad",
         {"stickers": [burst("EDDIE, 6", 560, 330, 50)]}),
        ("Dennis: a gold watch. Silver whistle. Black umbrella.", "Dennis", "elder:blank,hero:fear,child:sad",
         {}),
        ("Last year a man clapped twice. He got on. He never left.", "clapped", "hero:shock,elder:sly,child:sad",
         {"stickers": [burst("HE NEVER LEFT")], "cliffhanger": True}),
        ("Tonight Eddie held my hand at the stop.", "Eddie", "hero:sad:touch,child:sad,elder:sly",
         {}),
        ("The bus came. It slowed for everyone else.", "bus", "hero:fear,child:sad,elder:sly",
         {"stickers": [burst("EVERYONE ELSE")], "cliffhanger": True}),
        ("I waved. Dennis looked right through me.", "waved", "hero:sad:wave,child:sad,elder:sly",
         {"cliffhanger": True}),
        ("Eddie said, 'Mom got on here last year.'", "Mom", "child:sad,hero:sad,elder:sly",
         {"qsp": "child", "cliffhanger": True}),
        ("I said, 'She clapped twice. She never came back.'", "clapped", "hero:sad,child:sad,elder:sly",
         {"qsp": "hero"}),
        ("Eddie raised his hands. He wanted to clap.", "clap", "child:sad,hero:shock,elder:sly",
         {"cliffhanger": True}),
        ("I grabbed his hands. 'Eddie, please do not clap.'", "clap", "hero:sad:touch,child:sad,elder:sly",
         {"qsp": "hero"}),
        ("He pulled away. He clapped twice. The bus stopped.", "clapped", "child:sad,hero:shock,elder:sly",
         {"stickers": [burst("TWO CLAPS")], "cliffhanger": True}),
        ("The bus door opened. Dennis waved at Eddie.", "door", "hero:shock,elder:sly:wave,child:sad",
         {"cliffhanger": True}),
        ("I said, 'Take me with you.' He shook his head.", "head", "hero:sad,elder:sly,child:sad",
         {"qsp": "hero"}),
        ("Clap twice, or hold Eddie back?", "Clap", "hero:fear,child:sad,elder:sly",
         {"stickers": [burst("CLAP or HOLD?")], "vote": True}),
        ("Dennis held my paper pass. 'This stop is for the dead.'", "stop", "elder:sly,hero:shock,child:blank",
         {"qsp": "oldman", "stickers": [burst("ONLY FOR THE DEAD")], "twist": True}),
        ("He looked at Eddie. 'That is why it stops for him.'", "stops", "elder:sly,child:blank,hero:shock",
         {"qsp": "oldman", "stickers": [burst("IT STOPS FOR HIM")], "twist": True, "cliffhanger": True}),
        ("Eddie dropped his black umbrella and hugged me.", "Eddie", "child:happy:touch,hero:sad:touch,elder:sly",
         {"resolve": True}),
        ("The bus left. His gold watch and silver whistle stayed.", "coat", "hero:blank,child:blank,elder:blank",
         {"consequence": True, "stickers": [burst("THEY STAYED")]}),
        ("Now night buses stop for all but me.", "stop", "child:blank,hero:blank,elder:sly",
         {"callback": True}),
    ],
    "endCast": "child:blank,hero:blank,elder:sly",
    "stingStickers": [burst("IT STOPS FOR THE DEAD", 540, 1200, 54)],
    "stingSfx": "cold",
})

# 2. dark - photoStudio - own word POSE - shape stronger-with-length - "Hold Still"
STORIES.append({
    "slug": "story-studio-pose",
    "title": "Hold Still",
    "set": "photoStudio",
    "accent": "#FFC44D",
    "accent2": "#FF5A4F",
    "rule": "In this town, the longer you pose, the more it takes, unless you blink.",
    "ruleVoice": "In this town, the longer you pose, the more it takes.",
    "closing": "Now the longer you pose, the more it takes.",
    "word": "POSE",
    "shape": "stronger-with-length",
    "sigSfx": "click",
    "vote": "POSE or BLINK",
    "voteLine": "Hold the pose, or blink for Archie?",
    "voteSticker": "POSE or BLINK?",
    "endRepeat": "ONE POSE",
    "askVoice": "Comment. Pose.",
    "captionHook": "Never hold a pose too long",
    "hashtags": ["#inthistown", "#storytime", "#photostudio", "#twistending", "#horrorstory"],
    "names": ["Rita", "Archie", "Harold"],
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx"},
    "plantList": [("red bow", 2, 9), ("yellow apron", 3, 19), ("round glasses", 3, 16), ("white gloves", 3, 19)],
    "shotSummary": "22 shots in Harold's photo studio on King Street: Rita (hero) brings her little brother Archie (seven) for a portrait, where the longer you pose, the more the old camera takes, unless you blink; the exception is shown at 9.0 s (a man posed too long and the camera kept his face); Rita poses under the light and loses her red bow, then her fingers and knees go numb; Harold warns her not to blink; she blinks, the pose breaks, and Harold's round glasses fall as he admits he posed for years; Archie pulls Rita away, and Harold's yellow apron and white gloves fall empty; rule shape: stronger-with-length; closing line on frame one's angle; gate Comment POSE.",
    "experiment": "Rule shape stronger-with-length: the longer the pose lasts, the more the camera takes. Own word POSE spoken at the rule (0.6 s), at the twist ('The pose broke', 45.0 s) and in the closing line ('Now the longer you pose, the more it takes.'), with a signature click; 4 plants (red bow, yellow apron, round glasses, white gloves) said once by 9 s and all paid off by 57 s; spoken rule cut to 11 words, the rest (unless you blink) sits on the rule card only; shot 1 is a moving push-in on Rita pressing the studio shutter; twist at 45.0 s; caption hook 26 chars, no question, with POSE inside the first 40 chars.",
    "signText": "HOLD STILL",
    "dark": (0.30, 0.25, 0.25),
    "shots": [
        ("In this town, the longer you pose, the more it takes.", "pose", "child:sad,hero:fear:press,elder:blank",
         {"stickers": [part_tag()]}),
        ("I am Rita. Archie is seven. Red bow.", "Archie", "hero:fear,child:sad",
         {"stickers": [burst("ARCHIE, 7", 560, 330, 50)]}),
        ("Harold wore a yellow apron, round glasses, white gloves.", "Harold", "elder:blank,hero:fear,child:sad",
         {}),
        ("Last month one man froze too long. The camera kept his face.", "posed", "hero:shock,elder:sly,child:sad",
         {"stickers": [burst("IT KEPT HIS FACE")], "cliffhanger": True}),
        ("Tonight Harold asked me to sit for a portrait.", "portrait", "hero:fear,elder:sly,child:sad",
         {"cliffhanger": True}),
        ("I stood under the light. He started the timer.", "timer", "hero:fear,elder:sly,child:sad",
         {"stickers": [burst("THE TIMER")], "cliffhanger": True}),
        ("Harold said, 'Do not blink. Keep the pose.'", "pose", "elder:sly,hero:fear,child:sad",
         {"qsp": "oldman", "cliffhanger": True}),
        ("The camera clicked. My fingers went numb.", "numb", "hero:shock,elder:sly,child:sad",
         {"stickers": [burst("MY FINGERS")]}),
        ("My red bow slipped off. My feet would not move.", "bow", "hero:shock,elder:sly,child:sad",
         {"cliffhanger": True}),
        ("Harold said, 'Two minutes. Your smile is next.'", "smile", "elder:sly,hero:fear,child:sad",
         {"qsp": "oldman", "stickers": [burst("TWO MINUTES")], "cliffhanger": True}),
        ("My knees went stiff. I tried to blink.", "stiff", "hero:fear,elder:sly,child:sad",
         {"cliffhanger": True}),
        ("Harold grabbed my chin. 'No blinking, Rita.'", "blinking", "elder:sly,hero:fear,child:sad",
         {"qsp": "oldman", "stickers": [burst("NO BLINKING")]}),
        ("Archie ran to me. He yelled, 'Please blink!'", "blink", "child:sad,hero:fear,elder:sly",
         {"qsp": "child", "cliffhanger": True}),
        ("I tried to hold the pose. My eyes closed.", "pose", "hero:sad,elder:sly,child:sad",
         {"cliffhanger": True}),
        ("Hold the pose, or blink for Archie?", "pose", "hero:fear,child:sad,elder:sly",
         {"stickers": [burst("POSE or BLINK?")], "vote": True}),
        ("I blinked. The pose broke. Harold's round glasses fell.", "pose", "hero:shock,elder:sly,child:sad",
         {"stickers": [burst("THE POSE BROKE")], "twist": True}),
        ("He said, 'The longer I posed, the more it took.'", "posed", "elder:sly,hero:shock,child:sad",
         {"qsp": "oldman", "stickers": [burst("HE POSED FOR YEARS")], "twist": True, "cliffhanger": True}),
        ("Archie grabbed my hand and pulled me away.", "Archie", "child:happy:touch,hero:sad:touch,elder:sly",
         {"resolve": True}),
        ("Harold's yellow apron fell. His white gloves waved.", "fell", "hero:blank,child:blank,elder:sly:wave",
         {"consequence": True, "stickers": [burst("NOTHING INSIDE")]}),
        ("Now the longer you pose, the more it takes.", "pose", "child:blank,hero:blank,elder:sly",
         {"callback": True}),
    ],
    "endCast": "child:blank,hero:blank,elder:sly",
    "stingStickers": [burst("HE POSED TOO LONG", 540, 1200, 54)],
    "stingSfx": "cold",
})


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
        "styleCheck": "Style check 2027-01-01: shot 1 has motion (push-in on the hero caught mid-action, hero big and centred, rule card on them), spoken rule line cut to 11 words (rest of the rule on the rule card only), rule card on screen to the last frame, 2-word title + first 7 spoken words on screen, hard cut to the exception at 9.0 s with a locked camera, camera moves in the escalation block (shots 5-13), plants paid off, twist at 45.0 s, closing line 'Now ...' on frame one's angle, silent sting, comment gate COMMENT " + word + " on the ask card and inside the first 40 caption characters, caption hook under 40 characters with no question mark, rule shape " + story["shape"] + ".",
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
            # moving push-in on the hero, film-wide; same camera as shots 20 and 22
            s["seconds"] = 3.2
            s["framing"] = "wide"
            s["move"] = FRAME1_CAM["move"]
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
                s["move"] = FRAME1_CAM["move"]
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
            s["move"] = FRAME1_CAM["move"]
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
            shot_desc = "First frame with motion: push-in on the hero caught mid-action, big and centred, with the rule card over them, the 11-word rule line, 2-word title, first seven spoken words and PART 1; no cut."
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
                   {"at": 0.12, "name": story["sigSfx"], "volume": 0.13}]
            shot_desc = "Ask card on frame one's angle: IN THIS FUCKING TOWN, loop pill (" + story["endRepeat"] + "), PART 1, MADE-UP STORY and COMMENT " + word + " big on screen; spoken \"Comment " + word + ".\" in the last 2.1 s; rule card stays to the last frame."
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
            c = {"look": item["look"], "x": x, "z": z, "rot": rot, "scale": scale, "face": item["face"]}
            if item.get("pose"):
                c["pose"] = item["pose"]
            if item.get("hold"):
                c["hold"] = item["hold"]
            if i in (0, 21) and item["look"] == "hero":
                # hero big and centred on frame one, on the closing angle and on the ask card
                x, z, rot, scale = 0, 0.98, 0, 0.98
                c.update({"x": x, "z": z, "rot": rot, "scale": scale})
            if n == 1 and i == 1 and len(cast_src) == 2 and item["look"] != "hero":
                c["from"] = WALK_FROM
                c["pose"] = "walk"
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
            s["heroAction"] = people[[it["look"] for it in cast_src].index("hero")].get("pose")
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

    speeds_path = ROOT / "scripts" / "speeds_batch_20270101.json"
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
        "date": "2027-01-01",
        "format": "In This Town - 2 stories (65 s, Kokoro multi-voice, shot-1 motion + 11-word spoken rule + shape rotation + caption under 40 chars + word on ask card, 2027-01-01)",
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
