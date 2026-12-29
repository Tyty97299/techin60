#!/usr/bin/env python3
"""Story data for batch-2026-12-29 ("In this fucking town", 5 new stories, 65 s).

Format for 2026-12-29 (question hook + one-word comment gate):
  * shot 1 (2.6 s, one wide frame, no cut): the story's central yes/no question
    is frame 1 (hook.style = "question", hook.small = "IN THIS FUCKING TOWN",
    hook.big = the question in capitals) and the first spoken line (0.05 s).
    PART 1 is on screen from frame one.
  * shot 2: the town rule ("In this town, ...") with a number and a loophole
    word (unless), then the narrator.
  * shot 3: the named person at risk + a number, by 6.0 s.
  * shots 4-14: the place + three escalations, each one costs more.
  * shot 15: two-option vote.
  * shots 16-17: gut-punch twist at 45.0 s.
  * shot 18 resolves one thing, shot 19 is the consequence, shot 20 is the
    callback line that loops to shot 2.
  * shot 21: silent extra sting (2.9 s).
  * shot 22 (last 2.1 s): the one-word comment gate, spoken ("... Comment
    WORD.") and big on screen (end.word = WORD, end.prompt = "COMMENT WORD").

Mix: 4 dark / shocking stories + 1 warm story. One place per story.
Writes the 5 episode JSONs and src/episodes/batch-2026-12-29.json.
Nothing is scheduled or posted (publishAt is null).
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "src" / "episodes"
SKEL = json.loads((EP / "story-train-voice.json").read_text())["scenes"]

NAME = "IN THIS FUCKING TOWN"
RELEASE = "batch-2026-12-29"
TEMPLATE = "in-this-town-2026-12-29"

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
    t = tag("PART 1", 200, 560, 42, -3)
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

# 1. dark - the diner where a candle costs one memory, unless you blow it out (candleDiner) - "The Candle"
STORIES.append({
    "slug": "story-diner-candle",
    "title": "The Candle",
    "set": "candleDiner",
    "accent": "#FFC44D",
    "accent2": "#FF4B3E",
    "question": "Will Sam remember his daughter's face?",
    "questionKey": "remember",
    "rule": "In this town, one candle takes one memory, unless you blow it out.",
    "ruleKey": "candles",
    "ruleSticker": "1 MEMORY",
    "commentWord": "RUBY",
    "askVoice": "Her name was Ruby. Comment RUBY.",
    "endRepeat": "ONE MEMORY",
    "names": ["Sam", "Ruby", "Martha"],
    "vote": "BLOW or PAY",
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "woman": "bf_emma"},
    "experiment": "Question hook on frame 1 and line 1 ('Will Sam remember his daughter's face?'), rule + loophole in shot 2, Ruby (seven) by 6 s; three escalations (one candle costs one memory, blowing it out pays the bill, the name on the last candle is Ruby's); vote BLOW or PAY at shot 15; twist at 45 s (blowing out a candle takes the memory from the person named on it, and Sam blows out Ruby's candle); resolve (Ruby takes his hand); consequence (Ruby asks 'Who are you, mister?'); callback line; silent sting; one-word comment gate COMMENT RUBY spoken in the last 2.1 s.",
    "captionLine": "Candles at the diner cost one memory unless you blow them out. Will Sam remember his daughter's face? PART 1. Made-up story. Comment RUBY if you want the rest. #inthistown #storytime #dinercandles #familytwist #twistending",
    "hashtags": ["#inthistown", "#storytime", "#dinercandles", "#familytwist", "#twistending"],
    "shotSummary": "22 shots in the all-night diner on Pine Street: Sam (hero) and his daughter Ruby (seven) sit at Martha's diner, where every candle costs one memory unless you blow it out; Sam blows out two candles and loses the memory of his wife's funeral and his wedding day; Martha in her yellow apron sets out the last candle, small and blue, and Ruby begs him to stop; Sam votes BLOW or PAY, blows out the last candle, and Martha says the name on it was RUBY, so Ruby forgot him; Ruby takes his hand and then asks 'Who are you, mister?'",
    "baseProps": {"hum": 0.25, "burst": 0.0, "signText": "ONE MEMORY PER CANDLE"},
    "baseFx": {"fog": 0.38, "particles": "dust"},
    "dark": (0.30, 0.25, 0.24),
    "shots": [
        ("Will Sam remember his daughter's face?", "remember",
         "waitress:blank,hero:fear,child:sad,elder:blank",
         {"sfx": [{"at": 0.0, "name": "whoosh", "volume": 0.03}, {"at": 2.05, "name": "pop", "volume": 0.12}],
          "stickers": [part_tag()], "props": {"hum": 0.25, "burst": 0.1}}),
        ("In this town, one candle takes one memory, unless you blow it out.", "candles",
         "hero:fear,kid:sad",
         {"sfx": [{"at": 0.2, "name": "pop", "volume": 0.16}, {"at": 0.3, "name": "ding", "volume": 0.18}],
          "stickers": [burst("1 MEMORY")], "props": {"hum": 0.35}}),
        ("I am Sam. My daughter Ruby is seven.", "seven",
         "hero:fear,kid:sad",
         {"sfx": [{"at": 0.2, "name": "pop", "volume": 0.16}, {"at": 0.3, "name": "ding", "volume": 0.18}],
          "stickers": [burst("RUBY, 7")], "props": {"hum": 0.38}}),
        ("Martha runs the all night diner on Pine Street.", "Martha",
         "waitress:blank,hero:fear,kid:sad", {"props": {"hum": 0.4}}),
        ("She wears a yellow apron and lights the candles.", "yellow",
         "waitress:sly,hero:fear,kid:sad", {"props": {"hum": 0.45}, "cliffhanger": True}),
        ("Every candle costs one memory. Yours, or someone's.", "memory",
         "waitress:sly,hero:fear,kid:sad,elder:blank",
         {"props": {"hum": 0.5, "burst": 0.2}}),
        ("Blow it out, and the bill is paid.", "Blow",
         "waitress:sly,hero:fear,kid:sad",
         {"props": {"hum": 0.55, "burst": 0.2}}),
        ("Mom died in spring. Ruby keeps her photo close.", "photo",
         "hero:sad,kid:sad,waitress:blank",
         {"props": {"hum": 0.6, "burst": 0.25}, "cliffhanger": True}),
        ("I had no money. Martha lit my first candle.", "first",
         "waitress:sly,hero:fear,kid:sad",
         {"stickers": [burst("FIRST CANDLE")], "props": {"hum": 0.65, "burst": 0.3}, "cliffhanger": True}),
        ("I blew it out. I forgot Mom's funeral.", "funeral",
         "hero:shock,waitress:sly,kid:fear",
         {"stickers": [burst("FORGOT FUNERAL")], "props": {"hum": 0.7, "burst": 0.35}, "cliffhanger": True}),
        ("The second candle took our wedding day.", "wedding",
         "hero:shock,waitress:sly,kid:fear",
         {"props": {"hum": 0.75, "burst": 0.3}}),
        ("Martha smiled. 'One more, Sam. The big bill.'", "more",
         "waitress:sly,hero:fear,kid:fear",
         {"qsp": "woman", "stickers": [burst("THE BIG BILL")], "props": {"hum": 0.78, "burst": 0.35}, "cliffhanger": True}),
        ("I stared at the last candle. It was small and blue.", "blue",
         "hero:fear,waitress:sly,kid:sad",
         {"props": {"hum": 0.8, "burst": 0.25}}),
        ("Ruby pulled my sleeve. 'Dad, please stop.'", "stop",
         "kid:fear:touch,hero:sad,waitress:sly",
         {"qsp": "child", "props": {"hum": 0.82, "burst": 0.25}}),
        ("Blow it out, or pay the bill?", "Blow",
         "hero:fear,kid:fear,waitress:sly",
         {"sp": "hero", "stickers": [burst("BLOW or PAY?")], "props": {"hum": 0.85}, "vote": True}),
        ("Martha wore her yellow apron. 'Blow it out, Sam.'", "yellow",
         "waitress:sly,hero:fear,kid:fear",
         {"qsp": "woman", "stickers": [tag("BLOW IT OUT", 300, 400, 46)], "props": {"hum": 0.95, "burst": 0.5}, "twist": True}),
        ("The name on that candle was RUBY. I blew it out.", "RUBY",
         "hero:shock,kid:fear,waitress:sly",
         {"sfx": [{"at": 0.15, "name": "boom", "volume": 0.16}, {"at": 0.06, "name": "bell", "volume": 0.22}],
          "stickers": [burst("I BLEW IT OUT")], "props": {"hum": 1.0, "burst": 0.6},
          "fx": {"particles": "embers", "shake": 0.32}, "twist": True, "cliffhanger": True}),
        ("I put the match down. Ruby took my hand.", "hand",
         "hero:sad:touch,kid:sad,waitress:blank",
         {"sp": "hero", "props": {"hum": 0.9, "burst": 0.4}, "resolve": True, "wideSet": True}),
        ("Ruby looked at me. 'Who are you, mister?'", "Who",
         "kid:blank,hero:blank,waitress:blank",
         {"qsp": "child", "sfx": [{"at": 0.15, "name": "bell", "volume": 0.2}],
          "stickers": [burst("WHO?")], "props": {"hum": 0.95, "burst": 0.5},
          "fx": {"particles": "embers"}, "consequence": True, "cliffhanger": True}),
        ("Candles cost one memory unless you blow them out.", "candles",
         "hero:blank,waitress:sly:wave,kid:blank",
         {"props": {"hum": 1.0, "burst": 0.5}, "fx": {"particles": "embers"}, "callback": True}),
    ],
    "endCast": "hero:blank,waitress:sly:wave,kid:blank",
    "endProps": {"hum": 0.8, "burst": 0.4, "signText": "ONE MEMORY PER CANDLE"},
    "stingStickers": [burst("RUBY FORGOT HIM", 540, 1180, 58)],
    "stingSfx": "cold",
    "askSfx": [{"at": 0.02, "name": "pop", "volume": 0.18}],
})

# 2. dark - the hall where every door costs one voice, unless you whisper (doorHall) - "The Voice"
STORIES.append({
    "slug": "story-hall-voice",
    "title": "The Voice",
    "set": "doorHall",
    "accent": "#FFB84D",
    "accent2": "#3FA7FF",
    "question": "Will Elias ever hear his brother speak again?",
    "questionKey": "speak",
    "rule": "In this town, hall doors cost one voice, unless you whisper.",
    "ruleKey": "voice",
    "ruleSticker": "1 VOICE",
    "commentWord": "NOAH",
    "askVoice": "His name was Noah. Comment NOAH.",
    "endRepeat": "ONE VOICE",
    "names": ["Elias", "Noah", "Gideon"],
    "vote": "OPEN or KEEP",
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "child": "af_sky", "oldman": "am_onyx"},
    "experiment": "Question hook on frame 1 and line 1 ('Will Elias ever hear his brother speak again?'), rule + loophole in shot 2, Noah (eight) by 6 s; three escalations (speaking to a door gives it your voice forever, opening two doors costs Elias his laugh and how he says Noah's name, one word left); vote OPEN or KEEP at shot 15; twist at 45 s (the last door opens on Noah, who speaks with Elias's stolen voice); resolve (Elias hugs him); consequence (Noah calls him Elias and he has no voice to answer); callback line; silent sting; one-word comment gate COMMENT NOAH spoken in the last 2.1 s.",
    "captionLine": "Hall doors cost one voice unless you whisper. Will Elias ever hear his brother speak again? PART 1. Made-up story. Comment NOAH if you want the rest. #inthistown #storytime #hallway #brotherstory #twistending",
    "hashtags": ["#inthistown", "#storytime", "#hallway", "#brotherstory", "#twistending"],
    "shotSummary": "22 shots in the dark hall on Ash Street: Elias (hero) looks for his little brother Noah (eight), who has not spoken since their mom died; Gideon in his long coat keeps the doors, and every door takes one voice to open; Elias opens two doors and loses his laugh and the way he says Noah's name; Gideon gives him one last key and tells him to whisper; Elias votes OPEN or KEEP, whispers Noah's name, and the last door opens on Noah, who speaks with Elias's stolen voice; Elias hugs him and Noah calls him Elias, while Elias has no voice to answer.",
    "baseProps": {"hum": 0.25, "burst": 0.0, "signText": "ONE VOICE PER DOOR"},
    "baseFx": {"fog": 0.40, "particles": "dust"},
    "dark": (0.30, 0.25, 0.25),
    "shots": [
        ("Will Elias ever hear his brother speak again?", "speak",
         "conductor:blank,hero:fear,leo:sad,mum:blank",
         {"sfx": [{"at": 0.0, "name": "whoosh", "volume": 0.03}, {"at": 2.05, "name": "pop", "volume": 0.12}],
          "stickers": [part_tag()], "props": {"hum": 0.25, "burst": 0.1}}),
        ("In this town, hall doors cost one voice, unless you whisper.", "voice",
         "hero:fear,leo:sad",
         {"sfx": [{"at": 0.2, "name": "pop", "volume": 0.16}, {"at": 0.3, "name": "ding", "volume": 0.18}],
          "stickers": [burst("1 VOICE")], "props": {"hum": 0.35}}),
        ("I am Elias. My little brother Noah is eight.", "eight",
         "hero:fear,leo:sad",
         {"sfx": [{"at": 0.2, "name": "pop", "volume": 0.16}, {"at": 0.3, "name": "ding", "volume": 0.18}],
          "stickers": [burst("NOAH, 8")], "props": {"hum": 0.38}}),
        ("Gideon keeps the hall on Ash Street.", "Gideon",
         "conductor:blank,hero:fear,leo:sad", {"props": {"hum": 0.4}}),
        ("He wears a long coat and carries many keys.", "keys",
         "conductor:sly,hero:fear,leo:sad", {"props": {"hum": 0.45}, "cliffhanger": True}),
        ("Every door takes one voice to open.", "voice",
         "conductor:sly,hero:fear,leo:sad,elder:blank",
         {"props": {"hum": 0.5, "burst": 0.2}}),
        ("Speak to it. It keeps your voice forever.", "keeps",
         "conductor:sly,hero:fear,leo:sad",
         {"props": {"hum": 0.55, "burst": 0.2}}),
        ("Noah has not spoken since our mom died.", "spoken",
         "hero:sad,leo:sad,conductor:blank,mum:sad",
         {"props": {"hum": 0.6, "burst": 0.25}, "cliffhanger": True}),
        ("He ran inside. Gideon counted forty doors.", "forty",
         "conductor:sly,hero:fear,leo:sad",
         {"stickers": [burst("40 DOORS")], "props": {"hum": 0.65, "burst": 0.3}, "cliffhanger": True}),
        ("I opened one. 'Let me in.' My laugh was gone.", "laugh",
         "hero:shock,conductor:sly,leo:fear",
         {"qsp": "hero", "stickers": [burst("MY LAUGH IS GONE")], "props": {"hum": 0.7, "burst": 0.35}, "cliffhanger": True}),
        ("The second door took how I say Noah's name.", "name",
         "hero:shock,conductor:sly,leo:fear",
         {"props": {"hum": 0.75, "burst": 0.3}}),
        ("Gideon said, 'One more door. It is on the left.'", "left",
         "conductor:sly,hero:fear,leo:fear",
         {"qsp": "oldman", "stickers": [burst("ONE MORE")], "props": {"hum": 0.78, "burst": 0.35}, "cliffhanger": True}),
        ("I had one word left to say.", "word",
         "hero:fear,conductor:sly,leo:sad",
         {"props": {"hum": 0.8, "burst": 0.25}}),
        ("Gideon held out the key. 'Whisper, boy.'", "Whisper",
         "conductor:sly:point,hero:fear,leo:sad",
         {"qsp": "oldman", "props": {"hum": 0.82, "burst": 0.25}, "cliffhanger": True}),
        ("Open the last door, or keep your voice?", "keep",
         "hero:fear,leo:fear,conductor:sly",
         {"sp": "hero", "stickers": [burst("OPEN or KEEP?")], "props": {"hum": 0.85}, "vote": True}),
        ("The last door opened. Noah stood in the dark.", "Noah",
         "hero:fear,conductor:sly,leo:blank",
         {"sfx": [{"at": 0.15, "name": "boom", "volume": 0.16}],
          "stickers": [tag("NOAH?", 300, 400, 56)], "props": {"hum": 0.95, "burst": 0.5},
          "fx": {"shake": 0.15}, "twist": True}),
        ("He spoke with my voice. 'Elias, I am here.'", "voice",
         "hero:shock,leo:blank,conductor:sly",
         {"qsp": "child", "sfx": [{"at": 0.15, "name": "boom", "volume": 0.16}, {"at": 0.06, "name": "bell", "volume": 0.22}],
          "stickers": [burst("HE HAS MY VOICE")], "props": {"hum": 1.0, "burst": 0.6},
          "fx": {"particles": "embers", "shake": 0.32}, "twist": True, "cliffhanger": True}),
        ("I hugged him. He was safe and warm.", "warm",
         "hero:sad:touch,leo:sad,conductor:blank",
         {"sp": "hero", "props": {"hum": 0.9, "burst": 0.4}, "resolve": True, "wideSet": True}),
        ("Noah called me Elias. I had no voice to answer.", "called",
         "leo:happy,hero:blank,conductor:blank",
         {"qsp": "child", "sfx": [{"at": 0.15, "name": "bell", "volume": 0.2}],
          "stickers": [burst("NO VOICE LEFT")], "props": {"hum": 0.95, "burst": 0.5},
          "fx": {"particles": "embers"}, "consequence": True, "cliffhanger": True}),
        ("Hall doors cost one voice unless you whisper.", "voice",
         "hero:blank,conductor:sly:wave,leo:blank",
         {"props": {"hum": 1.0, "burst": 0.5}, "fx": {"particles": "embers"}, "callback": True}),
    ],
    "endCast": "hero:blank,conductor:sly:wave,leo:blank",
    "endProps": {"hum": 0.8, "burst": 0.4, "signText": "ONE VOICE PER DOOR"},
    "stingStickers": [burst("NOAH SPOKE", 540, 1180, 60)],
    "stingSfx": "cold",
    "askSfx": [{"at": 0.02, "name": "pop", "volume": 0.18}],
})

# 3. warm - the square lanterns hold one goodbye, unless you light two (wellSquare) - "Two Lanterns"
STORIES.append({
    "slug": "story-square-lantern",
    "title": "Two Lanterns",
    "set": "wellSquare",
    "accent": "#FFD75A",
    "accent2": "#7FC8FF",
    "question": "Can Maggie hear her grandmother's voice again?",
    "questionKey": "hear",
    "rule": "In this town, lanterns hold one goodbye, unless you light two.",
    "ruleKey": "lanterns",
    "ruleSticker": "1 GOODBYE",
    "commentWord": "FAYE",
    "askVoice": "Her name was Faye. Comment FAYE.",
    "endRepeat": "ONE GOODBYE",
    "names": ["Maggie", "Faye", "Arthur", "Daisy"],
    "vote": "ONE or TWO",
    "warm": True,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "woman": "bf_emma", "oldman": "am_onyx", "child": "af_sky"},
    "experiment": "The warm story: question hook on frame 1 and line 1 ('Can Maggie hear her grandmother's voice again?'), rule + loophole in shot 2, Faye (died in May) named by 6 s; three escalations (one lantern holds one goodbye, Maggie lights one every night and hears nothing, Arthur says a goodbye needs two lanterns); vote ONE or TWO at shot 15; kind twist at 45 s (Maggie lights the second lantern, Grandma Faye stands by the well); resolve (Faye says she heard every letter); consequence (Arthur in his blue cap wipes his eyes); callback line; warm sting; one-word comment gate COMMENT FAYE spoken in the last 2.1 s.",
    "captionLine": "Square lanterns hold one goodbye unless you light two. Can Maggie hear her grandmother's voice again? PART 1. Made-up story. Comment FAYE if you want the rest. #inthistown #storytime #lanternstory #warmstory #heartwarming",
    "hashtags": ["#inthistown", "#storytime", "#lanternstory", "#warmstory", "#heartwarming"],
    "shotSummary": "22 shots in the town square: Maggie (seven) misses her grandma Faye, who died in May; Arthur in his blue cap lights the square lanterns at dusk, and each lantern holds one goodbye; Maggie lights one every night and hears nothing back; her friend Daisy says one is not enough and Arthur says a goodbye needs two lanterns; Maggie votes ONE or TWO, lights the second lantern, and Grandma Faye stands by the well smiling; Faye whispers that she heard every letter, and Arthur wipes his eyes.",
    "baseProps": {"hum": 0.25, "burst": 0.0, "signText": "ONE GOODBYE OR TWO"},
    "baseFx": {"fog": 0.36, "particles": "dust"},
    "dark": (0.30, 0.25, 0.27),
    "shots": [
        ("Can Maggie hear her grandmother's voice again?", "hear",
         "elder:blank,hero:sad,grandma:sad,lily:sad",
         {"sfx": [{"at": 0.0, "name": "whoosh", "volume": 0.03}, {"at": 2.05, "name": "pop", "volume": 0.12}],
          "stickers": [part_tag()], "props": {"hum": 0.25, "burst": 0.1}}),
        ("In this town, lanterns hold one goodbye, unless you light two.", "lanterns",
         "hero:sad,lily:sad",
         {"sfx": [{"at": 0.2, "name": "pop", "volume": 0.16}, {"at": 0.3, "name": "ding", "volume": 0.18}],
          "stickers": [burst("1 GOODBYE")], "props": {"hum": 0.35}}),
        ("I am Maggie. I am seven. My grandma Faye is gone.", "seven",
         "hero:sad,grandma:sad",
         {"sfx": [{"at": 0.2, "name": "pop", "volume": 0.16}, {"at": 0.3, "name": "ding", "volume": 0.18}],
          "stickers": [burst("MAGGIE, 7")], "props": {"hum": 0.38}}),
        ("Arthur lights the square lanterns every night.", "Arthur",
         "elder:blank,hero:sad,grandma:blank", {"props": {"hum": 0.4}}),
        ("He wears a blue cap and carries many matches.", "blue",
         "elder:blank,hero:sad,lily:sad", {"props": {"hum": 0.45}, "cliffhanger": True}),
        ("Each lantern holds one goodbye for someone you lost.", "goodbye",
         "elder:sad,hero:sad,lily:sad", {"props": {"hum": 0.5, "burst": 0.2}}),
        ("Light it at dusk. Say goodbye. The lantern rises.", "rises",
         "elder:sad,hero:sad,lily:sad", {"props": {"hum": 0.55, "burst": 0.2}}),
        ("In May I made a lantern for Grandma.", "grandma",
         "hero:sad,lily:sad,elder:blank",
         {"props": {"hum": 0.6, "burst": 0.25}, "cliffhanger": True}),
        ("The lantern rose. I heard nothing back.", "nothing",
         "hero:sad,grandma:blank,elder:sad", {"props": {"hum": 0.65, "burst": 0.25}}),
        ("Every night I wrote her another letter.", "letter",
         "hero:sad,grandma:blank,elder:blank", {"props": {"hum": 0.68}}),
        ("Daisy said, 'One lantern is not enough.'", "Daisy",
         "lily:sad,hero:sad,elder:blank",
         {"qsp": "child", "stickers": [burst("NOT ENOUGH")], "props": {"hum": 0.72, "burst": 0.35}, "cliffhanger": True}),
        ("Arthur smiled. 'One goodbye needs two lanterns.'", "two",
         "elder:sly,hero:sad,lily:sad",
         {"qsp": "oldman", "stickers": [burst("NEEDS TWO")], "props": {"hum": 0.75, "burst": 0.35}, "cliffhanger": True}),
        ("He put a second lantern in my hand.", "second",
         "elder:sad:touch,hero:sad,lily:sad", {"props": {"hum": 0.78, "burst": 0.3}}),
        ("The match was shaking in my fingers.", "match",
         "hero:sad,elder:sad,lily:sad", {"props": {"hum": 0.8, "burst": 0.25}, "cliffhanger": True}),
        ("Light one lantern, or light two?", "two",
         "hero:sad,elder:sad,lily:sad",
         {"sp": "hero", "stickers": [burst("ONE or TWO?")], "props": {"hum": 0.85}, "vote": True}),
        ("I lit the second lantern beside the first.", "second",
         "hero:happy:touch,elder:happy,lily:happy",
         {"sfx": [{"at": 0.1, "name": "bell", "volume": 0.22}], "stickers": [tag("TWO LANTERNS", 260, 400, 46)],
          "props": {"hum": 0.92, "burst": 0.5}, "fx": {"particles": "sparks"}, "twist": True}),
        ("The light rose. Faye was smiling at me.", "smiled",
         "grandma:happy,hero:shock,elder:happy,lily:happy",
         {"sfx": [{"at": 0.15, "name": "ding", "volume": 0.2}], "stickers": [burst("NANA!")],
          "props": {"hum": 0.98, "burst": 0.6}, "fx": {"particles": "sparks", "shake": 0.2},
          "twist": True, "cliffhanger": True}),
        ("She whispered, 'Maggie, I heard every letter.'", "heard",
         "hero:happy:touch,grandma:happy,elder:happy",
         {"qsp": "woman", "props": {"hum": 0.95, "burst": 0.55}, "fx": {"particles": "sparks"},
          "resolve": True, "wideSet": True}),
        ("Arthur wore his blue cap and wiped his eyes.", "wiped",
         "elder:happy,grandma:happy,hero:happy",
         {"sfx": [{"at": 0.15, "name": "bell", "volume": 0.2}], "stickers": [burst("SHE ANSWERED")],
          "props": {"hum": 0.98, "burst": 0.6}, "fx": {"particles": "sparks"},
          "consequence": True, "cliffhanger": True}),
        ("Lanterns hold one goodbye unless you light two.", "lanterns",
         "hero:happy,grandma:happy:wave,elder:happy,lily:happy",
         {"props": {"hum": 1.0, "burst": 0.6}, "fx": {"particles": "sparks"}, "callback": True}),
    ],
    "endCast": "hero:happy,grandma:happy:wave,elder:happy,lily:happy",
    "endProps": {"hum": 0.85, "burst": 0.5, "signText": "ONE GOODBYE OR TWO"},
    "stingStickers": [burst("NANA ANSWERED", 540, 1180, 58)],
    "stingSfx": "warm",
    "askSfx": [{"at": 0.02, "name": "pop", "volume": 0.18}],
})

# 4. dark - the post office sells postcards that show one tomorrow, unless you burn them (postOffice) - "The Postcard"
STORIES.append({
    "slug": "story-post-tomorrow",
    "title": "The Postcard",
    "set": "postOffice",
    "accent": "#FFC44D",
    "accent2": "#FF5A4E",
    "question": "Can Emma stop tomorrow from taking her brother?",
    "questionKey": "tomorrow",
    "rule": "In this town, postcards cost one tomorrow, unless you burn them.",
    "ruleKey": "postcards",
    "ruleSticker": "1 TOMORROW",
    "commentWord": "NATHAN",
    "askVoice": "Remember Nathan. Comment NATHAN.",
    "endRepeat": "ONE TOMORROW",
    "names": ["Emma", "Nathan", "Cyrus"],
    "vote": "BURN or READ",
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "oldman": "am_onyx", "child": "af_sky"},
    "experiment": "Question hook on frame 1 and line 1 ('Can Emma stop tomorrow from taking her brother?'), rule + loophole in shot 2, Nathan (six) by 6 s; three escalations (a white coffin, the river and his red shoe, his name on a stone; each burn costs Emma one year); vote BURN or READ at shot 15; twist at 45 s (the last card shows Nathan at eighty, and Cyrus says burning it keeps him six forever); resolve (Emma puts the match down); consequence (the card was his whole life and she burned her own); callback line; silent sting; one-word comment gate COMMENT NATHAN spoken in the last 2.1 s.",
    "captionLine": "Postcards cost one tomorrow unless you burn them. Can Emma stop tomorrow from taking her brother? PART 1. Made-up story. Comment NATHAN if you want the rest. #inthistown #storytime #postoffice #brotherstory #twistending",
    "hashtags": ["#inthistown", "#storytime", "#postoffice", "#brotherstory", "#twistending"],
    "shotSummary": "22 shots in the post office on Bay Street: Emma (hero) raises her little brother Nathan (six); Cyrus in his blue cap sells one postcard a day that shows one tomorrow, and burning it stops that tomorrow from coming; Nathan is sick in March and the card shows a white coffin, in June it shows the river and his red shoe, in August it shows his name on a stone; Emma burns them all, and her hair turns gray because each burn costs her one year; Cyrus shows the last card, Nathan at eighty, and says burning it keeps him six forever; Emma puts the match down, Nathan grows up, and she has burned her own tomorrows.",
    "baseProps": {"hum": 0.25, "burst": 0.0, "signText": "ONE TOMORROW PER CARD"},
    "baseFx": {"fog": 0.38, "particles": "dust"},
    "dark": (0.30, 0.24, 0.25),
    "shots": [
        ("Can Emma stop tomorrow from taking her brother?", "tomorrow",
         "mailman:blank,hero:fear,kid:sad,elder:blank",
         {"sfx": [{"at": 0.0, "name": "whoosh", "volume": 0.03}, {"at": 2.05, "name": "pop", "volume": 0.12}],
          "stickers": [part_tag()], "props": {"hum": 0.25, "burst": 0.1}}),
        ("In this town, postcards cost one tomorrow, unless you burn them.", "postcards",
         "hero:fear,kid:sad",
         {"sfx": [{"at": 0.2, "name": "pop", "volume": 0.16}, {"at": 0.3, "name": "ding", "volume": 0.18}],
          "stickers": [burst("1 TOMORROW")], "props": {"hum": 0.35}}),
        ("I am Emma. My brother Nathan is six.", "six",
         "hero:fear,kid:sad",
         {"sfx": [{"at": 0.2, "name": "pop", "volume": 0.16}, {"at": 0.3, "name": "ding", "volume": 0.18}],
          "stickers": [burst("NATHAN, 6")], "props": {"hum": 0.38}}),
        ("Cyrus runs the post office on Bay Street.", "Cyrus",
         "mailman:blank,hero:fear,kid:sad", {"props": {"hum": 0.4}}),
        ("He wears a blue cap and sells one card each morning.", "blue",
         "mailman:sly,hero:fear,kid:sad", {"props": {"hum": 0.45}, "cliffhanger": True}),
        ("Each card shows one tomorrow before it happens.", "tomorrow",
         "mailman:sly,hero:fear,kid:sad", {"props": {"hum": 0.5, "burst": 0.2}}),
        ("Burn it, and that tomorrow never comes.", "Burn",
         "mailman:sly,hero:fear,kid:sad", {"props": {"hum": 0.55, "burst": 0.2}}),
        ("Nathan was sick in March. The doctor shook his head.", "sick",
         "hero:sad,kid:sad,mailman:blank",
         {"props": {"hum": 0.6, "burst": 0.25}, "cliffhanger": True}),
        ("My first card showed a small white coffin.", "coffin",
         "hero:shock,kid:fear,mailman:sly",
         {"stickers": [burst("A WHITE COFFIN")], "props": {"hum": 0.65, "burst": 0.3}, "cliffhanger": True}),
        ("I burned it. Nathan woke up the next morning.", "woke",
         "hero:fear,kid:sad,mailman:sly", {"props": {"hum": 0.7, "burst": 0.3}}),
        ("In June a card showed the river and his red shoe.", "river",
         "hero:shock,kid:fear,mailman:sly",
         {"stickers": [burst("THE RIVER")], "props": {"hum": 0.74, "burst": 0.35}, "cliffhanger": True}),
        ("I burned it. My hair turned gray that night.", "gray",
         "hero:shock,kid:fear,mailman:sly", {"props": {"hum": 0.78, "burst": 0.3}}),
        ("In August the card showed his name on a stone.", "stone",
         "hero:shock,kid:fear,mailman:sly",
         {"stickers": [burst("HIS NAME")], "props": {"hum": 0.8, "burst": 0.35}, "cliffhanger": True}),
        ("Cyrus smiled. 'Each burn costs one year.'", "year",
         "mailman:sly,hero:fear,kid:sad",
         {"qsp": "oldman", "props": {"hum": 0.82, "burst": 0.3}, "cliffhanger": True}),
        ("Burn the last card, or read it?", "read",
         "hero:fear,kid:fear,mailman:sly",
         {"sp": "hero", "stickers": [burst("BURN or READ?")], "props": {"hum": 0.85}, "vote": True}),
        ("The last card showed Nathan at eighty, smiling.", "eighty",
         "mailman:sly,hero:fear,kid:sad",
         {"stickers": [tag("NATHAN AT 80", 300, 400, 52)], "props": {"hum": 0.95, "burst": 0.5}, "twist": True}),
        ("Cyrus said, 'Burn it and he stays six.'", "stays",
         "mailman:sly,hero:shock,kid:fear",
         {"qsp": "oldman", "sfx": [{"at": 0.15, "name": "boom", "volume": 0.16}, {"at": 0.06, "name": "bell", "volume": 0.22}],
          "stickers": [burst("STAYS SIX")], "props": {"hum": 1.0, "burst": 0.6},
          "fx": {"particles": "embers", "shake": 0.32}, "twist": True, "cliffhanger": True}),
        ("I put the match down. Nathan grew up fast.", "grew",
         "hero:sad:touch,kid:sad,mailman:blank",
         {"sp": "hero", "props": {"hum": 0.9, "burst": 0.4}, "resolve": True, "wideSet": True}),
        ("The card was his whole life. I lost my own.", "lost",
         "hero:blank,kid:blank,mailman:blank",
         {"sfx": [{"at": 0.15, "name": "bell", "volume": 0.2}], "stickers": [burst("HIS WHOLE LIFE")],
          "props": {"hum": 0.95, "burst": 0.5}, "fx": {"particles": "embers"},
          "consequence": True, "cliffhanger": True}),
        ("Postcards show one tomorrow unless you burn them.", "postcards",
         "hero:blank,mailman:sly:wave,kid:blank",
         {"props": {"hum": 1.0, "burst": 0.5}, "fx": {"particles": "embers"}, "callback": True}),
    ],
    "endCast": "hero:blank,mailman:sly:wave,kid:blank",
    "endProps": {"hum": 0.8, "burst": 0.4, "signText": "ONE TOMORROW PER CARD"},
    "stingStickers": [burst("SHE BURNED HER YEARS", 540, 1180, 54)],
    "stingSfx": "cold",
    "askSfx": [{"at": 0.02, "name": "pop", "volume": 0.18}],
})

# 5. dark - the clock library where every story costs one hour, unless you read aloud (clockLibrary) - "The Hour"
STORIES.append({
    "slug": "story-library-hour",
    "title": "The Hour",
    "set": "clockLibrary",
    "accent": "#FFC44D",
    "accent2": "#9C7BFF",
    "question": "Can Dorian finish the story before midnight?",
    "questionKey": "midnight",
    "rule": "In this town, stories cost one hour, unless you read aloud.",
    "ruleKey": "stories",
    "ruleSticker": "1 HOUR",
    "commentWord": "EFFIE",
    "askVoice": "Her name was Effie. Comment EFFIE.",
    "endRepeat": "ONE HOUR",
    "names": ["Dorian", "Effie", "Mrs. Ashby"],
    "vote": "FINISH or WAKE",
    "warm": False,
    "voices": {"narrator": "af_heart", "hero": "af_bella", "woman": "bf_emma", "child": "af_sky"},
    "experiment": "Question hook on frame 1 and line 1 ('Can Dorian finish the story before midnight?'), rule + loophole in shot 2, Effie (six) by 6 s; three escalations (Effie sick all winter and not seeing spring, Dorian's hair turns white in March, Mrs. Ashby tells him to read faster and Effie's eyes close); vote FINISH or WAKE at shot 15; twist at 45 s (the clock strikes twelve and Mrs. Ashby says Effie has been gone since December); resolve (Dorian looks up at the empty chair); consequence (he paid one year a night for that hour); callback line; silent sting; one-word comment gate COMMENT EFFIE spoken in the last 2.1 s.",
    "captionLine": "Library stories cost one hour unless you read aloud. Can Dorian finish the story before midnight? PART 1. Made-up story. Comment EFFIE if you want the rest. #inthistown #storytime #clocklibrary #familytwist #twistending",
    "hashtags": ["#inthistown", "#storytime", "#clocklibrary", "#familytwist", "#twistending"],
    "shotSummary": "22 shots in the clock library on Reed Street: Dorian (hero) reads to his daughter Effie (six), who is sick all winter; Mrs. Ashby in her purple shawl winds the great clock, and every story costs the reader one hour; Dorian reads every night, his hair turns white, Mrs. Ashby tells him to read faster, and Effie's eyes close one minute before midnight; Dorian votes FINISH or WAKE, finishes the story as the clock strikes twelve, and Mrs. Ashby says Effie has been gone since December; Dorian paid one year of his own life a night to keep that hour with her.",
    "baseProps": {"hum": 0.25, "burst": 0.0, "signText": "ONE HOUR PER STORY"},
    "baseFx": {"fog": 0.38, "particles": "dust"},
    "dark": (0.30, 0.25, 0.26),
    "shots": [
        ("Can Dorian finish the story before midnight?", "midnight",
         "librarian:blank,hero:fear,girl:sad,elder:blank",
         {"sfx": [{"at": 0.0, "name": "whoosh", "volume": 0.03}, {"at": 2.05, "name": "pop", "volume": 0.12}],
          "stickers": [part_tag()], "props": {"hum": 0.25, "burst": 0.1}}),
        ("In this town, stories cost one hour, unless you read aloud.", "stories",
         "hero:fear,girl:sad",
         {"sfx": [{"at": 0.2, "name": "pop", "volume": 0.16}, {"at": 0.3, "name": "ding", "volume": 0.18}],
          "stickers": [burst("1 HOUR")], "props": {"hum": 0.35}}),
        ("I am Dorian. My daughter Effie is six.", "six",
         "hero:fear,girl:sad",
         {"sfx": [{"at": 0.2, "name": "pop", "volume": 0.16}, {"at": 0.3, "name": "ding", "volume": 0.18}],
          "stickers": [burst("EFFIE, 6")], "props": {"hum": 0.38}}),
        ("Mrs. Ashby keeps the clock library on Reed Street.", "Ashby",
         "librarian:blank,hero:fear,girl:sad", {"props": {"hum": 0.4}}),
        ("She wears a purple shawl and turns the great clock.", "purple",
         "librarian:sly,hero:fear,girl:sad", {"props": {"hum": 0.45}, "cliffhanger": True}),
        ("Every story costs one hour from the reader.", "hour",
         "librarian:sly,hero:fear,girl:sad", {"props": {"hum": 0.5, "burst": 0.2}}),
        ("Read it aloud, and the hour is free.", "aloud",
         "librarian:sly,hero:fear,girl:sad", {"props": {"hum": 0.55, "burst": 0.2}}),
        ("Effie was sick all winter. She asked for one story.", "sick",
         "hero:sad,girl:sad,librarian:blank",
         {"props": {"hum": 0.6, "burst": 0.25}, "cliffhanger": True}),
        ("The doctor said she might not see spring.", "spring",
         "hero:sad,girl:sad,librarian:blank",
         {"stickers": [burst("NOT SEE SPRING")], "props": {"hum": 0.65, "burst": 0.3}, "cliffhanger": True}),
        ("I read to her every night. The clock ticked.", "ticked",
         "hero:sad,girl:sad,librarian:sly", {"props": {"hum": 0.7, "burst": 0.25}}),
        ("In March my hair went white. I kept reading.", "white",
         "hero:shock,girl:fear,librarian:sly", {"props": {"hum": 0.74, "burst": 0.3}}),
        ("Mrs. Ashby said, 'Read faster, Dorian.'", "faster",
         "librarian:sly,hero:fear,girl:fear",
         {"qsp": "woman", "stickers": [burst("READ FASTER")], "props": {"hum": 0.78, "burst": 0.35}, "cliffhanger": True}),
        ("Effie's eyes closed. I kept reading aloud.", "eyes",
         "hero:sad,girl:sad,librarian:sly", {"props": {"hum": 0.8, "burst": 0.25}, "cliffhanger": True}),
        ("The great clock showed one minute to midnight.", "midnight",
         "hero:fear,girl:sad,librarian:sly", {"props": {"hum": 0.82, "burst": 0.3}}),
        ("Finish the story, or wake her?", "wake",
         "hero:fear,girl:sad,librarian:sly",
         {"sp": "hero", "stickers": [burst("FINISH or WAKE?")], "props": {"hum": 0.85}, "vote": True}),
        ("I finished the story. The great clock struck twelve.", "struck",
         "hero:sad,girl:blank,librarian:sly",
         {"sfx": [{"at": 0.15, "name": "bell", "volume": 0.2}], "stickers": [tag("MIDNIGHT", 300, 400, 56)],
          "props": {"hum": 0.95, "burst": 0.5}, "twist": True}),
        ("Mrs. Ashby said, 'She has been gone since December.'", "December",
         "librarian:sly,hero:shock,girl:blank",
         {"qsp": "woman", "sfx": [{"at": 0.15, "name": "boom", "volume": 0.16}, {"at": 0.06, "name": "bell", "volume": 0.22}],
          "stickers": [burst("SINCE DECEMBER?")], "props": {"hum": 1.0, "burst": 0.6},
          "fx": {"particles": "embers", "shake": 0.32}, "twist": True, "cliffhanger": True}),
        ("I looked up. Effie's chair was empty.", "empty",
         "hero:sad:touch,girl:blank,librarian:blank",
         {"sp": "hero", "props": {"hum": 0.9, "burst": 0.4}, "resolve": True, "wideSet": True}),
        ("I had paid one year a night for that hour.", "year",
         "hero:blank,girl:blank,librarian:blank",
         {"sfx": [{"at": 0.15, "name": "bell", "volume": 0.2}], "stickers": [burst("A YEAR A NIGHT")],
          "props": {"hum": 0.95, "burst": 0.5}, "fx": {"particles": "embers"},
          "consequence": True, "cliffhanger": True}),
        ("Stories cost one hour unless you read aloud.", "stories",
         "hero:blank,librarian:sly:wave,girl:blank",
         {"props": {"hum": 1.0, "burst": 0.5}, "fx": {"particles": "embers"}, "callback": True}),
    ],
    "endCast": "hero:blank,librarian:sly:wave,girl:blank",
    "endProps": {"hum": 0.8, "burst": 0.4, "signText": "ONE HOUR PER STORY"},
    "stingStickers": [burst("SHE WAS ALREADY GONE", 540, 1180, 52)],
    "stingSfx": "cold",
    "askSfx": [{"at": 0.02, "name": "pop", "volume": 0.18}],
})

# END STORIES


def make_episode(story, number):
    slug = story["slug"]
    word = story["commentWord"]
    q = story["question"]
    ep = {
        "slug": slug,
        "title": story["title"],
        "topic": story["rule"],
        "niche": "in-this-town",
        "release": RELEASE,
        "channelName": "In this fucking town",
        "template": TEMPLATE,
        "experiment": story["experiment"],
        "trickShot": "",
        "styleCheck": "Style check 2026-12-29: question hook on frame 1 and line 1 (2.6 s, no cut, 0.05 s, PART 1 from frame one), rule + person named by 6.0 s, 22 shots, camera cut every 1.5 s, zero tight close-ups, night shade, Kokoro multi-voice cast + SFX, no music, twist at 45.0 s, callback line, silent sting, one-word comment gate spoken + big on screen in the last 2.1 s COMMENT " + word + ".",
        "hookType": "question",
        "hookScore": 8.8,
        "altHooks": [q, story["rule"]],
        "chosenHookIndex": 0,
        "ctaWord": word,
        "commentWord": word,
        "captionQuestion": q,
        "vote": story["vote"],
        "warm": story["warm"],
        "storyNumber": number,
        "rule": story["rule"],
        "keyNoun": story["ruleKey"],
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
        "scenes": [],
    }
    prefix = f"s{number}"
    dark_hook, dark_body, dark_end = story["dark"]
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
            s["seconds"] = 2.9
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
            s["seconds"] = 2.1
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
            voice, key, sp, qsp = story["askVoice"], word, "narrator", None
            props.update(story["endProps"])
            fx = {"fog": round(story["baseFx"]["fog"] + 0.06, 2), "particles": "sparks" if story["warm"] else "embers", "dark": dark_end}
            sfx = story["askSfx"]
            shot_desc = "One-word comment gate: IN THIS FUCKING TOWN, loop pill (" + story["endRepeat"] + "), PART 1, MADE-UP STORY and COMMENT " + word + " big on screen; spoken \"Comment " + word + ".\" in the last 2.1 s."
            cast_src = end_cast
            s["end"] = {"label": "IN THIS FUCKING TOWN", "note": "PART 1 \u2022 MADE-UP STORY", "prompt": f"COMMENT {word}", "word": word, "repeat": story["endRepeat"]}

        s["voice"] = voice
        s["keyWord"] = key
        s["speaker"] = sp
        if qsp:
            s["quoteSpeaker"] = qsp
        if i <= 19:
            for flag in ("cliffhanger", "twist", "vote", "resolve", "consequence", "callback"):
                if opts.get(flag):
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
            s["voiceSpeed"] = 1.25
            s["hook"] = {"style": "question", "big": q.upper(), "small": NAME}
            s["wideSet"] = True
        if i == 1:
            s["voiceSpeed"] = 1.35
        if i == 2:
            s["voiceSpeed"] = 1.3
        if i == 21:
            s["voiceSpeed"] = 1.17
        if wide_set:
            s["wideSet"] = True
        s["props"] = props
        s["fx"] = fx
        s["sfx"] = sfx
        if stickers:
            s["stickers"] = stickers
        s["shot"] = shot_desc
        ep["scenes"].append(s)

    speeds_path = ROOT / "scripts" / "speeds_batch_1229.json"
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
        "date": "2026-12-29",
        "format": "In This Town - 5 stories (65 s, Kokoro multi-voice cast, question hook + one-word comment gate, 2026-12-29)",
        "ctaWords": {s["slug"]: s["commentWord"] for s in STORIES},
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
            "question": story["question"],
            "title": story["title"],
            "experiment": story["experiment"],
            "ctaWord": story["commentWord"],
            "commentWord": story["commentWord"],
            "vote": story["vote"],
            "warm": story["warm"],
        })
        frames = sum(int(round(sc["seconds"] * 30)) for sc in ep["scenes"])
        print(f"{story['slug']}: {len(ep['scenes'])} shots, {frames} frames = {frames / 30:.2f} s")
    (EP / f"{RELEASE}.json").write_text(json.dumps(batch, indent=2, ensure_ascii=False) + "\n")
    print(f"wrote {RELEASE}.json")


if __name__ == "__main__":
    build()
