#!/usr/bin/env python3
"""Build the 5 episode JSON files for batch-2026-12-23-v2 (In This Town, 65 s).

Stories and lines come from docs/stories-2026-12-23.md. The camera rig is the
universal 21-shot rig (copied from story-last-call.json): 1 hook shot with
three camera set-ups (0 / 1.5 / 3.0 s), 19 body shots of 3.0 s with a hard cut
at 1.5 s, and one 3.6 s end lockup. Total = 132 + 19*90 + 108 = 1950 frames.
"""
import copy
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "src" / "episodes"
SKEL = json.loads((EP / "story-last-call.json").read_text())

# Wide-shot camera overrides for the sets used in this batch (from the sets' own episodes).
WIDE = {
    "candleDiner": {
        0: {"move": "orbit", "from": [-4.76, 2.94, 7.86], "to": [-1.66, 2.73, 8.3], "lookFrom": [0, 1.95, -0.9], "lookTo": [0, 1.95, -0.9], "fov": 58},
        4: {"move": "orbit", "from": [-4.13, 2.89, 8.07], "to": [1.33, 2.68, 8.25], "lookFrom": [0, 1.9, -0.9], "lookTo": [0, 1.9, -0.9], "fov": 58},
        14: {"move": "orbit", "from": [4.04, 3.0, 7.88], "to": [0.65, 2.67, 8.12], "lookFrom": [0, 1.95, -0.9], "lookTo": [0, 1.95, -0.9], "fov": 58},
        20: {"move": "orbit", "from": [2.45, 2.95, 8.64], "to": [-1.98, 2.73, 8.14], "lookFrom": [0, 1.95, -0.9], "lookTo": [0, 1.95, -0.9], "fov": 58},
    },
    "photoStudio": {
        0: {"move": "orbit", "from": [-6.29, 3.35, 13.29], "to": [-2.35, 3.03, 13.74], "lookFrom": [0, 1.85, 0.4], "lookTo": [0, 1.85, 0.4], "fov": 60},
        4: {"move": "orbit", "from": [5.3, 3.35, 13.51], "to": [0.93, 3.03, 13.71], "lookFrom": [0, 1.85, 0.4], "lookTo": [0, 1.85, 0.4], "fov": 60},
        14: {"move": "orbit", "from": [-4.4, 3.3, 13.2], "to": [0.2, 3.02, 13.6], "lookFrom": [0, 1.85, 0.4], "lookTo": [0, 1.85, 0.4], "fov": 60},
        20: {"move": "orbit", "from": [3.52, 3.35, 14.51], "to": [-2.86, 3.03, 13.85], "lookFrom": [0, 1.85, 0.4], "lookTo": [0, 1.85, 0.4], "fov": 60},
    },
}
HOOK_CAM3 = {"move": "orbit", "from": [-1.9, 1.75, 5.3], "to": [-1.3, 1.62, 4.6], "lookFrom": [0, 1.65, 0.4], "lookTo": [0, 1.65, 0.4], "fov": 48, "at": 3.0}
BEATS = ["rule", "people", "people", "people", "beat1", "beat1", "beat1", "beat2", "beat2", "beat2",
         "beat3", "beat3", "beat3", "beat4", "beat4", "beat4", "choice", "choice", "twist", "twist", "end"]
CLIFF = {3, 6, 9, 12, 15, 17, 19}

BATCH = {
    "release": "batch-2026-12-23-v2",
    "date": "2026-12-23",
    "format": "In This Town - 5 fresh stories from docs/stories-2026-12-23.md (65 s, storytime voice)",
    "ctaWords": {
        "story-lost-voice": "VOICE",
        "story-wrong-mum": "MUM",
        "story-old-room": "HOME",
        "story-black-phone": "RING",
        "story-last-photo": "DAD",
    },
    "episodes": [],
}

# Each shot: (voice, keyWord, cast, opts)
# cast entry = (look, face) | (look, face, pose) | (look, face, pose, hold)
# positions come from the rig slots for that shot (same coordinates as story-last-call).
STORIES = []

STORIES.append({
    "slug": "story-lost-voice",
    "title": "In This Town, I Lost My Voice the Night My Family Stopped Missing Me",
    "topic": "family dinner / the girl nobody hears / the tape recorder in her coat",
    "set": "candleDiner",
    "accent": "#FFB703",
    "accent2": "#FF5FA2",
    "publishAt": "2026-12-23T08:00:00-05:00",
    "rule": "In this town, I lost my voice the night my family stopped missing me.",
    "names": ["Mum", "Dad", "Eva"],
    "ctaWord": "VOICE",
    "captionLine": "RULE: I lost my voice the night my family stopped missing me. PART 1. Made-up story. Comment VOICE",
    "hashtags": ["#inthistown", "#storytime", "#familytwist", "#scarystories", "#twistending"],
    "altHooks": [
        "In this town, I lost my voice the night my family stopped missing me.",
        "In this town, I woke up silent and my family forgot me.",
        "In this town, my voice fades when my family stops missing me.",
    ],
    "hookSmall": "I LOST MY VOICE. MY FAMILY STOPPED MISSING ME.",
    "experiment": "Copies the 1,297-view elevator story: family forgets the hero, dark dinner image, tape recorder twist, comment word VOICE.",
    "shotSummary": "21 shots in the Candle Diner: Eva wakes on her 16th birthday with no voice, Mum sets four plates, Dad calls her the quiet one, the trick is that the family forgets one piece of her a day, and the twist is a tape recorder that has played her begging voice 1,297 times.",
    "fx": {"fog": 0.32, "particles": "dust", "dark": 0.30},
    "baseProps": {"lit": 16},
    "shots": [
        ("In this town, I lost my voice the night my family stopped missing me.", "voice",
         [("waitress", "blank", "shrug"), ("hero", "fear", "shrug"), ("mum", "happy", "shrug"), ("dad", "blank", "shrug")],
         {"rate": "+62%", "stickers": [{"kind": "clock", "text": "19:30", "x": 800, "y": 1205, "size": 54, "color": "#FFE14D"}]}),
        ("I woke up on my 16th birthday. Silent.", "16th",
         [("hero", "fear", "point"), ("mum", "happy", "shrug"), ("dad", "blank", "shrug")],
         {"rate": "+40%"}),
        ("My photo, my key, my name on the fridge.", "name",
         [("hero", "sad", "shrug"), ("mum", "happy", "shrug"), ("dad", "blank", "shrug")], {}),
        ("Mum set four plates. Not five.", "four",
         [("waitress", "blank", "shrug"), ("hero", "fear", "shrug"), ("dad", "blank", "shrug"), ("mum", "sad", "touch")],
         {"props": {"lit": 8}, "sfx": [{"at": 0.3, "name": "click", "volume": 0.18}]}),
        ("I sat down and waved. Nobody looked up.", "waved",
         [("hero", "fear", "walk"), ("mum", "happy", "shrug"), ("dad", "blank", "shrug")],
         {"props": {"lit": 8}}),
        ("Mum passed Dad the salt. Right through me.", "through",
         [("hero", "fear", "shrug"), ("dad", "blank", "touch"), ("mum", "happy", "shrug")], {}),
        ("Dad called me 'the quiet one' and laughed.", "quiet",
         [("hero", "shock", "touch"), ("mum", "sad", "shrug"), ("dad", "sly", "point")], {}),
        ("I SCREAMED at the table. No sound.", "SCREAMED",
         [("hero", "fear", "shrug"), ("mum", "fear", "point"), ("dad", "fear", "shrug")],
         {"rate": "+60%", "fx": {"fog": 0.36, "particles": "dust", "shake": 0.4}, "sfx": [{"at": 0.35, "name": "boom", "volume": 0.16}]}),
        ("Mum wiped my plate clean. Like I was never there.", "wiped",
         [("hero", "fear", "shrug"), ("mum", "sad", "point"), ("dad", "blank", "shrug")], {}),
        ("My chair disappeared before dessert.", "chair",
         [("hero", "fear", "scared"), ("mum", "sad", "shrug"), ("dad", "shock", "shrug")],
         {"props": {"lit": 4}, "sfx": [{"at": 0.4, "name": "boom", "volume": 0.16}]}),
        ("Here is the trick: they forget me piece by piece.", "trick",
         [("hero", "shock", "touch"), ("mum", "sly", "shrug"), ("dad", "fear", "shrug")],
         {"props": {"lit": 4}, "sfx": [{"at": 0.3, "name": "ding", "volume": 0.2}]}),
        ("First my voice. Then my chair. Then my name.", "name",
         [("hero", "fear", "shrug"), ("mum", "sly", "scared"), ("dad", "fear", "shrug")], {"rate": "+42%"}),
        ("Then I found a tape recorder in my coat.", "recorder",
         [("hero", "fear", "scared"), ("mum", "sly", "shrug"), ("dad", "fear", "shrug")],
         {"sfx": [{"at": 0.35, "name": "click", "volume": 0.18}]}),
        ("I pressed play. [pause 0.12] It was my voice.", "voice",
         [("hero", "shock", "shrug"), ("mum", "sly", "shrug"), ("dad", "fear", "shrug")],
         {"rate": "+30%"}),
        ("Mum, please don't forget me. Please.", "forget",
         [("waitress", "blank", "shrug"), ("mum", "sly", "shrug"), ("hero", "shock", "scared"), ("dad", "fear", "shrug")], {}),
        ("The counter said 1,297 plays. Every night.", "1,297",
         [("hero", "shock", "touch"), ("mum", "fear", "shrug"), ("dad", "sad", "shrug")],
         {"rate": "+94%", "sfx": [{"at": 0.35, "name": "ding", "volume": 0.22}], "fx": {"fog": 0.36, "particles": "sparks"}}),
        ("I ran to Mum. I played it loud.", "played",
         [("hero", "fear", "shrug"), ("mum", "sad", "shrug"), ("dad", "fear", "shrug")], {}),
        ("She smiled at Eva. Then a fourth plate.", "fourth",
         [("hero", "fear", "scared"), ("mum", "sly", "touch"), ("dad", "blank", "shrug")],
         {"props": {"lit": 2}, "sfx": [{"at": 0.4, "name": "pop", "volume": 0.16}]}),
        ("It played 1,297 times. Every night.", "1,297",
         [("mum", "sly", "shrug"), ("hero", "fear", "walk"), ("dad", "fear", "shrug")],
         {"rate": "+88%", "props": {"lit": 2}, "sfx": [{"at": 0.3, "name": "whoosh", "volume": 0.18}]}),
        ("Mum still didn't miss me.", "miss",
         [("mum", "sly", "shrug"), ("hero", "fear", "touch"), ("dad", "blank", "shrug")],
         {"props": {"lit": 2}, "fx": {"fog": 0.42, "particles": "embers", "shake": 0.3},
          "stickers": [{"kind": "burst", "text": "1,297 PLAYS", "x": 520, "y": 330, "rot": -4, "size": 48, "bg": "#FFE14D"}],
          "sfx": [{"at": 0.35, "name": "boom", "volume": 0.18}]}),
    ],
    "endCast": [("waitress", "blank", "shrug"), ("hero", "fear", "scared"), ("mum", "sly", "shrug"), ("dad", "blank", "shrug")],
})

STORIES.append({
    "slug": "story-wrong-mum",
    "title": "In This Town, I Lost My Mum the Day I Forgot Her Birthday",
    "topic": "breakfast table / the woman in the yellow apron / the candle that never blinks",
    "set": "candleDiner",
    "accent": "#FFD23F",
    "accent2": "#7C5CFF",
    "publishAt": "2026-12-23T11:00:00-05:00",
    "rule": "In this town, I lost my mum the day I forgot her birthday.",
    "names": ["Mum", "Dad", "Tess"],
    "ctaWord": "MUM",
    "captionLine": "RULE: I lost my mum the day I forgot her birthday. PART 1. Made-up story. Comment MUM",
    "hashtags": ["#inthistown", "#storytime", "#momstory", "#scarystories", "#twistending"],
    "altHooks": [
        "In this town, I lost my mum the day I forgot her birthday.",
        "In this town, forget a birthday and your mum is replaced.",
        "In this town, a new mum cooks breakfast when you forget her day.",
    ],
    "hookSmall": "I FORGOT HER BIRTHDAY. NOW A STRANGER WEARS HER APRON.",
    "experiment": "Copies the 1,297-view elevator story: a family member taken on the hook, dark figure in an ordinary room, proven 16:00Z slot, comment word MUM.",
    "shotSummary": "21 shots in the Candle Diner: Tess forgot her mum's birthday on the 21st, a woman in Mum's yellow apron cooks breakfast and never blinks, Dad does not notice, the trick is that the new mum only knows what Dad remembers, and the twist is that Tess's own hands never blink.",
    "fx": {"fog": 0.28, "particles": "dust", "dark": 0.22},
    "baseProps": {"lit": 16},
    "shots": [
        ("In this town, I lost my mum the day I forgot her birthday.", "mum",
         [("mum", "blank", "shrug"), ("hero", "fear", "shrug"), ("mumYellow", "happy", "shrug"), ("dad", "blank", "shrug")],
         {"rate": "+58%", "stickers": [{"kind": "clock", "text": "07:00", "x": 800, "y": 1205, "size": 54, "color": "#FFE14D"}]}),
        ("I forgot her birthday yesterday. The 21st.", "forgot",
         [("hero", "sad", "point"), ("mum", "sad", "shrug"), ("dad", "blank", "shrug")],
         {"rate": "+44%"}),
        ("This morning, Mum was gone from the kitchen.", "gone",
         [("hero", "fear", "shrug"), ("mumYellow", "happy", "shrug"), ("dad", "blank", "shrug")], {}),
        ("A woman in Mum's yellow apron turned around.", "apron",
         [("hero", "fear", "shrug"), ("mumYellow", "happy", "touch"), ("dad", "blank", "shrug"), ("mum", "blank", "shrug")],
         {"sfx": [{"at": 0.3, "name": "click", "volume": 0.18}]}),
        ("She smiled. 'Good morning, Tess. Eggs?'", "smiled",
         [("hero", "fear", "walk"), ("mumYellow", "happy", "shrug"), ("dad", "blank", "shrug")], {}),
        ("She knew my name. She knew my eggs.", "name",
         [("hero", "fear", "shrug"), ("dad", "blank", "shrug"), ("mumYellow", "happy", "touch")], {}),
        ("But she didn't blink. Not once.", "blink",
         [("hero", "shock", "touch"), ("mumYellow", "blank", "point"), ("dad", "blank", "shrug")],
         {"fx": {"fog": 0.32, "particles": "dust", "shake": 0.3}}),
        ("I ran to Dad. 'Dad, that's not Mum.'", "not",
         [("hero", "fear", "shrug"), ("dad", "happy", "point"), ("mumYellow", "happy", "shrug")], {}),
        ("Dad laughed. 'Tess, don't be silly.'", "silly",
         [("hero", "fear", "shrug"), ("dad", "happy", "shrug"), ("mumYellow", "happy", "shrug")], {}),
        ("He kissed her cheek. He didn't notice.", "notice",
         [("hero", "sad", "scared"), ("mumYellow", "happy", "shrug"), ("dad", "blank", "shrug")],
         {"sfx": [{"at": 0.4, "name": "boom", "volume": 0.16}]}),
        ("Here is the trick: she only knows what Dad remembers.", "trick",
         [("hero", "shock", "touch"), ("mumYellow", "sly", "shrug"), ("dad", "blank", "shrug")],
         {"sfx": [{"at": 0.3, "name": "ding", "volume": 0.2}]}),
        ("She knew my name, my eggs, my fear.", "knew",
         [("hero", "fear", "shrug"), ("mumYellow", "happy", "scared"), ("dad", "blank", "shrug")], {}),
        ("Then she hummed the song Mum sang to me.", "hummed",
         [("hero", "shock", "scared"), ("mumYellow", "sly", "shrug"), ("dad", "blank", "shrug")], {"rate": "+30%"}),
        ("Mum's birthday cake sat on the counter.", "cake",
         [("hero", "fear", "shrug"), ("mumYellow", "happy", "shrug"), ("dad", "blank", "shrug")],
         {"props": {"lit": 8, "secondCake": True}}),
        ("One candle. She lit it with a smile.", "lit",
         [("hero", "fear", "shrug"), ("mumYellow", "happy", "touch"), ("dad", "blank", "shrug"), ("mum", "blank", "shrug")],
         {"props": {"lit": 1, "secondCake": True}}),
        ("She asked me to make a wish.", "wish",
         [("hero", "fear", "touch"), ("mumYellow", "blank", "shrug"), ("dad", "blank", "shrug")],
         {"props": {"lit": 1, "secondCake": True}, "fx": {"fog": 0.32, "particles": "sparks"},
          "sfx": [{"at": 0.35, "name": "ding", "volume": 0.22}]}),
        ("I closed my eyes. I wished for Mum.", "wished",
         [("hero", "sad", "shrug"), ("mumYellow", "happy", "shrug"), ("dad", "blank", "shrug")],
         {"props": {"lit": 1, "secondCake": True}}),
        ("I opened them. She was cutting the cake.", "cutting",
         [("hero", "fear", "scared"), ("mumYellow", "happy", "touch"), ("dad", "blank", "shrug"), ("mum", "blank", "shrug")],
         {"props": {"lit": 1, "secondCake": True}, "sfx": [{"at": 0.4, "name": "pop", "volume": 0.16}]}),
        ("She cut the cake. 'Make a wish, Tess.'", "wish",
         [("mumYellow", "happy", "shrug"), ("hero", "fear", "walk"), ("dad", "blank", "shrug")],
         {"props": {"lit": 1, "secondCake": True}, "sfx": [{"at": 0.3, "name": "whoosh", "volume": 0.18}]}),
        ("I looked down. My hands never blinked.", "hands",
         [("mumYellow", "sly", "shrug"), ("hero", "shock", "touch"), ("dad", "blank", "shrug")],
         {"props": {"lit": 1, "secondCake": True}, "fx": {"fog": 0.4, "particles": "embers", "shake": 0.4},
          "stickers": [{"kind": "burst", "text": "NO BLINK", "x": 520, "y": 330, "rot": -4, "size": 54, "bg": "#FFE14D"}],
          "sfx": [{"at": 0.35, "name": "boom", "volume": 0.2}]}),
    ],
    "endCast": [("mum", "blank", "shrug"), ("hero", "fear", "scared"), ("mumYellow", "sly", "shrug"), ("dad", "blank", "shrug")],
})

STORIES.append({
    "slug": "story-old-room",
    "title": "In This Town, a Stranger Slept in My Old Room",
    "topic": "old bedroom / the girl in my bed / the photo on the nightstand",
    "set": "bedroom",
    "accent": "#7C5CFF",
    "accent2": "#FF7A59",
    "publishAt": "2026-12-23T14:00:00-05:00",
    "rule": "In this town, I came home and a stranger was sleeping in my bed.",
    "names": ["Lily", "Mum", "Dad"],
    "ctaWord": "HOME",
    "captionLine": "RULE: I came home and a stranger was sleeping in my bed. PART 1. Made-up story. Comment HOME",
    "hashtags": ["#inthistown", "#storytime", "#home", "#familysecret", "#twistending"],
    "altHooks": [
        "In this town, I came home and a stranger was sleeping in my bed.",
        "In this town, my old room belongs to a girl with my face.",
        "In this town, my family replaced me with a girl named Lily.",
    ],
    "hookSmall": "I CAME HOME. A STRANGER WAS IN MY BED.",
    "experiment": "Copies the 1,297-view elevator story: being erased and replaced at home, dark bedroom image, childhood photo twist, comment word HOME.",
    "shotSummary": "21 shots in the Bedroom: Nora comes home at eighteen to find Lily asleep in her bed, wearing her jumper and calling Mum 'Mum', the trick is that the town makes each child from the last, and the twist is Lily's nightstand photo of Nora at six with Lily's face.",
    "fx": {"fog": 0.36, "particles": "dust", "dark": 0.22},
    "baseProps": {},
    "shots": [
        ("In this town, I came home and a stranger was sleeping in my bed.", "stranger",
         [("mum", "blank", "shrug"), ("hero", "fear", "shrug"), ("lily", "blank", "shrug"), ("dad", "blank", "shrug")],
         {"rate": "+62%", "stickers": [{"kind": "burst", "text": "AGE 18", "x": 640, "y": 1192, "rot": -3, "size": 50, "bg": "#FFE14D"}]}),
        ("I moved out at eighteen. One night back.", "eighteen",
         [("hero", "sad", "point"), ("mum", "happy", "shrug"), ("dad", "blank", "shrug")],
         {"rate": "+40%"}),
        ("Someone was under my old blanket.", "blanket",
         [("hero", "fear", "shrug"), ("lily", "blank", "shrug"), ("mum", "blank", "shrug")],
         {"props": {"doorOpen": 0.4}}),
        ("A girl woke up. She smiled at me.", "smiled",
         [("mum", "blank", "shrug"), ("hero", "shock", "shrug"), ("lily", "happy", "touch"), ("dad", "blank", "shrug")], {}),
        ("She wore my old jumper. 'Hi, Nora.'", "jumper",
         [("hero", "fear", "walk"), ("lily", "happy", "wave"), ("mum", "happy", "shrug")], {}),
        ("She called Mum 'Mum'. Mum hugged her.", "Mum",
         [("hero", "sad", "shrug"), ("mum", "happy", "touch"), ("lily", "happy", "shrug")], {}),
        ("On my door, her name hung on my sign.", "sign",
         [("hero", "shock", "touch"), ("lily", "sly", "point"), ("mum", "happy", "shrug")],
         {"props": {"card": True, "doorOpen": 0.5}, "sfx": [{"at": 0.35, "name": "knock", "volume": 0.18}]}),
        ("'Lily, who are you?' I asked.", "Lily",
         [("hero", "fear", "shrug"), ("lily", "happy", "point"), ("mum", "blank", "shrug")], {}),
        ("'I'm Lily. I'm eighteen.'", "eighteen",
         [("hero", "fear", "shrug"), ("lily", "sly", "shrug"), ("dad", "blank", "shrug")], {}),
        ("'I live here now.' She pointed at my bed.", "live",
         [("hero", "sad", "scared"), ("lily", "sly", "point"), ("mum", "happy", "shrug")],
         {"sfx": [{"at": 0.4, "name": "boom", "volume": 0.16}]}),
        ("Here is the trick: the town copies the last child.", "trick",
         [("hero", "shock", "touch"), ("lily", "sly", "shrug"), ("mum", "happy", "shrug")],
         {"sfx": [{"at": 0.3, "name": "ding", "volume": 0.2}], "rate": "+48%"}),
        ("Mum brushed Lily's hair. Like mine.", "brushed",
         [("hero", "sad", "shrug"), ("mum", "happy", "scared"), ("lily", "happy", "shrug")], {}),
        ("Dad called Lily 'Little Nora'.", "Lily",
         [("hero", "shock", "scared"), ("lily", "happy", "shrug"), ("dad", "happy", "shrug")], {}),
        ("I searched my old room for anything mine.", "mine",
         [("hero", "fear", "shrug"), ("lily", "blank", "shrug"), ("mum", "blank", "shrug")],
         {"props": {"doorOpen": 0.2}}),
        ("My posters were gone. A new nightstand stood there.", "nightstand",
         [("hero", "sad", "shrug"), ("lily", "happy", "shrug"), ("mum", "blank", "shrug"), ("dad", "blank", "shrug")],
         {"props": {"phone": True}}),
        ("Lily picked up a photo from it.", "photo",
         [("hero", "fear", "touch"), ("lily", "happy", "shrug"), ("mum", "blank", "shrug")],
         {"props": {"phone": True}, "fx": {"fog": 0.36, "particles": "sparks"}, "sfx": [{"at": 0.35, "name": "ding", "volume": 0.2}]}),
        ("'That's me,' I said. 'That's my childhood.'", "me",
         [("hero", "fear", "shrug"), ("lily", "sly", "shrug"), ("mum", "blank", "shrug")],
         {"props": {"phone": True}}),
        ("She turned the photo around. She smiled.", "turned",
         [("hero", "shock", "scared"), ("lily", "happy", "touch"), ("mum", "blank", "shrug"), ("dad", "blank", "shrug")],
         {"props": {"phone": True}, "sfx": [{"at": 0.4, "name": "pop", "volume": 0.16}]}),
        ("It was my childhood photo. On her nightstand.", "childhood",
         [("lily", "sly", "shrug"), ("hero", "fear", "walk"), ("mum", "blank", "shrug")],
         {"props": {"phone": True}, "sfx": [{"at": 0.3, "name": "whoosh", "volume": 0.18}]}),
        ("But Lily had my face. She was me.", "face",
         [("lily", "sly", "shrug"), ("hero", "shock", "touch"), ("mum", "blank", "shrug")],
         {"props": {"phone": True}, "fx": {"fog": 0.42, "particles": "embers", "shake": 0.4},
          "stickers": [{"kind": "burst", "text": "SAME FACE", "x": 520, "y": 330, "rot": -4, "size": 54, "bg": "#FFE14D"}],
          "sfx": [{"at": 0.35, "name": "boom", "volume": 0.2}]}),
    ],
    "endCast": [("lily", "sly", "shrug"), ("hero", "fear", "scared"), ("mum", "blank", "shrug"), ("dad", "blank", "shrug")],
})

STORIES.append({
    "slug": "story-black-phone",
    "title": "In This Town, the Black Phone Rings When the People You Love Forget You",
    "topic": "bedroom pillow / black phone at midnight / sister Rose on the line",
    "set": "bedroom",
    "accent": "#4FE3FF",
    "accent2": "#FF4D6D",
    "publishAt": "2026-12-23T17:00:00-05:00",
    "rule": "In this town, the black phone rings when the people you love forget you.",
    "names": ["Rose", "Sam", "Mum"],
    "ctaWord": "RING",
    "captionLine": "RULE: the black phone rings when the people you love forget you. PART 1. Made-up story. Comment RING",
    "hashtags": ["#inthistown", "#storytime", "#sister", "#midnightstory", "#twistending"],
    "altHooks": [
        "In this town, the black phone rings when the people you love forget you.",
        "In this town, my black phone rings when my sister forgets my name.",
        "In this town, every midnight call takes one memory of me.",
    ],
    "hookSmall": "THE BLACK PHONE RINGS WHEN THEY FORGET YOU.",
    "experiment": "Copies the 1,297-view elevator story: one dark object plus a rule about being forgotten (the black phone like the black elevator), comment word RING.",
    "shotSummary": "21 shots in the Bedroom: a black phone rings on Sam's pillow at midnight, it is his sister Rose asking 'Do I know you?', each call takes one memory of him, the trick is that every call takes one memory, and the twist is Rose reading Sam's name off her hand and coming home to wipe it off.",
    "fx": {"fog": 0.38, "particles": "dust", "dark": 0.25},
    "baseProps": {"phone": True},
    "shots": [
        ("In this town, the black phone rings when the people you love forget you.", "forget",
         [("mum", "blank", "shrug"), ("hero", "fear", "shrug"), ("rose", "blank", "shrug"), ("dad", "blank", "shrug")],
         {"rate": "+64%", "stickers": [{"kind": "clock", "text": "12:00", "x": 800, "y": 1205, "size": 56, "color": "#FFE14D"}]}),
        ("Every night at twelve, it rings.", "twelve",
         [("hero", "fear", "point"), ("rose", "blank", "shrug"), ("mum", "blank", "shrug")],
         {"rate": "+42%", "sfx": [{"at": 0.3, "name": "bell", "volume": 0.2}]}),
        ("It sits on my pillow. Black. Cold.", "pillow",
         [("hero", "fear", "shrug"), ("rose", "blank", "shrug"), ("mum", "sad", "shrug")], {}),
        ("Last summer, my sister Rose left home.", "Rose",
         [("mum", "sad", "shrug"), ("hero", "sad", "shrug"), ("rose", "sad", "shrug"), ("dad", "sad", "shrug")],
         {"props": {"phone": True, "doorOpen": 0.6}}),
        ("The first call came a week later.", "first",
         [("hero", "fear", "shrug"), ("rose", "blank", "shrug"), ("mum", "blank", "shrug")],
         {"sfx": [{"at": 0.25, "name": "bell", "volume": 0.22}]}),
        ("'Sam? Do I know you?' She sounded scared.", "know",
         [("hero", "fear", "shrug"), ("rose", "sad", "shrug"), ("mum", "sad", "shrug")], {"rate": "+34%"}),
        ("I said, 'Rose, I'm your brother, Sam.'", "brother",
         [("hero", "sad", "touch"), ("rose", "sad", "shrug"), ("mum", "sad", "shrug")],
         {"fx": {"fog": 0.38, "particles": "dust", "shake": 0.3}, "sfx": [{"at": 0.35, "name": "knock", "volume": 0.18}]}),
        ("Next night, she forgot my face.", "forgot",
         [("hero", "fear", "shrug"), ("rose", "blank", "point"), ("mum", "sad", "shrug")], {}),
        ("'Rose, we grew up together,' I said.", "together",
         [("hero", "sad", "shrug"), ("rose", "blank", "shrug"), ("dad", "sad", "shrug")], {}),
        ("She said, 'I don't have a brother.'", "brother",
         [("hero", "shock", "scared"), ("rose", "blank", "shrug"), ("mum", "sad", "shrug")],
         {"sfx": [{"at": 0.4, "name": "boom", "volume": 0.16}]}),
        ("Here is the trick: every call takes one memory.", "trick",
         [("hero", "shock", "touch"), ("rose", "blank", "shrug"), ("mum", "sad", "shrug")],
         {"sfx": [{"at": 0.3, "name": "ding", "volume": 0.2}]}),
        ("First my face. Then my voice. Then my name.", "name",
         [("hero", "fear", "shrug"), ("rose", "blank", "scared"), ("mum", "sad", "shrug")], {"rate": "+52%"}),
        ("Then she forgot Mum's phone number.", "Mum's",
         [("hero", "sad", "scared"), ("rose", "blank", "shrug"), ("mum", "sad", "shrug")], {}),
        ("I held the phone. 'Please, Rose. Remember me.'", "Remember",
         [("hero", "sad", "touch"), ("rose", "blank", "shrug"), ("dad", "sad", "shrug")], {"rate": "+34%"}),
        ("She stopped talking to me. But she kept calling.", "kept",
         [("hero", "sad", "shrug"), ("rose", "blank", "shrug"), ("mum", "sad", "shrug"), ("dad", "sad", "shrug")], {"rate": "+36%"}),
        ("Last night, she called again at twelve.", "twelve",
         [("hero", "fear", "touch"), ("rose", "blank", "shrug"), ("mum", "sad", "shrug")],
         {"fx": {"fog": 0.38, "particles": "sparks"}, "sfx": [{"at": 0.35, "name": "bell", "volume": 0.22}]}),
        ("She said, 'Someone wrote a name on my hand.'", "name",
         [("hero", "fear", "shrug"), ("rose", "sad", "shrug"), ("mum", "sad", "shrug")], {"rate": "+34%"}),
        ("'Sam,' she read. 'Who is Sam?'", "Sam",
         [("hero", "shock", "scared"), ("rose", "blank", "touch"), ("mum", "sad", "shrug"), ("dad", "sad", "shrug")],
         {"sfx": [{"at": 0.4, "name": "pop", "volume": 0.16}]}),
        ("'I'm your brother, Rose,' I whispered.", "brother",
         [("rose", "blank", "shrug"), ("hero", "sad", "walk"), ("mum", "sad", "shrug")],
         {"sfx": [{"at": 0.3, "name": "whoosh", "volume": 0.18}]}),
        ("'I'm coming home,' she said, 'to wipe it off.'", "wipe",
         [("rose", "sly", "shrug"), ("hero", "shock", "touch"), ("mum", "sad", "shrug")],
         {"fx": {"fog": 0.46, "particles": "embers", "shake": 0.4},
          "stickers": [{"kind": "burst", "text": "WIPE IT OFF", "x": 520, "y": 330, "rot": -4, "size": 54, "bg": "#FFE14D"}],
          "sfx": [{"at": 0.35, "name": "boom", "volume": 0.2}]}),
    ],
    "endCast": [("rose", "sly", "shrug"), ("hero", "fear", "scared"), ("mum", "sad", "shrug"), ("dad", "sad", "shrug")],
})

STORIES.append({
    "slug": "story-last-photo",
    "title": "In This Town, I Threw Away Dad's Last Photo",
    "topic": "photo studio / torn photo in my pocket / the face that fades",
    "set": "photoStudio",
    "accent": "#FF7A4A",
    "accent2": "#6FE3FF",
    "publishAt": "2026-12-23T20:00:00-05:00",
    "rule": "In this town, I threw away Dad's last photo. Now nobody remembers him.",
    "names": ["Dad", "Mum", "Jess"],
    "ctaWord": "DAD",
    "captionLine": "RULE: I threw away Dad's last photo. Now nobody remembers him. PART 1. Made-up story. Comment DAD",
    "hashtags": ["#inthistown", "#storytime", "#dad", "#familytwist", "#twistending"],
    "altHooks": [
        "In this town, I threw away Dad's last photo. Now nobody remembers him.",
        "In this town, tear up a photo and the town erases them.",
        "In this town, my dad vanished the night I tore his last photo.",
    ],
    "hookSmall": "I THREW AWAY DAD'S LAST PHOTO. NOW NOBODY KNOWS HIM.",
    "experiment": "Copies the 1,297-view elevator story: a parent erased in first person, dark opening image, fading-photo twist, comment word DAD.",
    "shotSummary": "21 shots in the Photo Studio: Jess fights with Dad at seventeen and tears his last photo, next morning every picture of him is gone and Mum asks 'Who is Dad?', the trick is that the town erases whoever still remembers, and the twist is the torn photo in Jess's pocket where her own face is fading.",
    "fx": {"fog": 0.26, "particles": "sparks", "dark": 0.16},
    "baseProps": {"photos": True},
    "shots": [
        ("In this town, I threw away Dad's last photo. Now nobody remembers him.", "Dad's",
         [("mum", "blank", "shrug"), ("hero", "angry", "shrug"), ("dad", "sad", "shrug"), ("photographer", "blank", "shrug")],
         {"rate": "+64%", "stickers": [{"kind": "clock", "text": "11:40", "x": 800, "y": 1205, "size": 54, "color": "#FFE14D"}]}),
        ("Dad and I fought. I was seventeen.", "fought",
         [("hero", "angry", "point"), ("dad", "sad", "shrug"), ("mum", "sad", "shrug")],
         {"rate": "+42%"}),
        ("I grabbed his last photo. One left.", "photo",
         [("hero", "angry", "shrug"), ("dad", "fear", "shrug"), ("mum", "fear", "shrug")], {}),
        ("I tore it in half. I threw it away.", "tore",
         [("mum", "shock", "shrug"), ("hero", "angry", "touch"), ("dad", "fear", "shrug"), ("photographer", "shock", "shrug")],
         {"fx": {"fog": 0.28, "particles": "sparks", "shake": 0.4}, "sfx": [{"at": 0.35, "name": "boom", "volume": 0.18}]}),
        ("Next morning, the photos on the wall were gone.", "gone",
         [("hero", "fear", "walk"), ("mum", "blank", "shrug"), ("dad", "blank", "shrug")],
         {"props": {"photos": False}}),
        ("Every frame. Every album. Every picture of Dad.", "frame",
         [("hero", "fear", "shrug"), ("mum", "blank", "shrug"), ("dad", "blank", "shrug")],
         {"rate": "+52%", "props": {"photos": False}}),
        ("I asked Mum, 'Where are Dad's photos?'", "Where",
         [("hero", "fear", "touch"), ("mum", "blank", "point"), ("dad", "blank", "shrug")],
         {"props": {"photos": False}}),
        ("Mum looked up. 'Jess, who is Dad?'", "Dad",
         [("hero", "shock", "shrug"), ("mum", "blank", "shrug"), ("dad", "blank", "shrug")],
         {"props": {"photos": False}, "sfx": [{"at": 0.3, "name": "boom", "volume": 0.16}]}),
        ("She wasn't joking. She didn't know his name.", "joking",
         [("hero", "fear", "shrug"), ("mum", "blank", "shrug"), ("dad", "blank", "shrug")],
         {"props": {"photos": False}}),
        ("Dad's chair at breakfast was set for nobody.", "chair",
         [("hero", "sad", "scared"), ("mum", "blank", "shrug"), ("dad", "blank", "shrug")],
         {"props": {"photos": False}, "sfx": [{"at": 0.4, "name": "pop", "volume": 0.16}]}),
        ("Here is the trick: the town erases whoever still remembers.", "trick",
         [("hero", "shock", "touch"), ("mum", "blank", "shrug"), ("dad", "blank", "shrug")],
         {"props": {"photos": False}, "sfx": [{"at": 0.3, "name": "ding", "volume": 0.2}], "rate": "+48%"}),
        ("I checked my phone. Dad's number was gone.", "number",
         [("hero", "fear", "shrug"), ("mum", "blank", "scared"), ("dad", "blank", "shrug")],
         {"props": {"photos": False}}),
        ("Even his name felt wrong in my mouth.", "wrong",
         [("hero", "sad", "scared"), ("mum", "blank", "shrug"), ("dad", "blank", "shrug")],
         {"props": {"photos": False}}),
        ("I ran back to my room. I checked my coat.", "coat",
         [("hero", "fear", "shrug"), ("mum", "blank", "shrug"), ("dad", "blank", "shrug"), ("photographer", "blank", "shrug")],
         {"props": {"photos": False}}),
        ("Dad's photo was in my pocket. Torn, but there.", "pocket",
         [("hero", "shock", "shrug"), ("mum", "blank", "shrug"), ("dad", "fear", "shrug"), ("photographer", "fear", "shrug")],
         {"props": {"photos": False}, "fx": {"fog": 0.26, "particles": "sparks", "dark": 0.16}, "sfx": [{"at": 0.3, "name": "ding", "volume": 0.2}]}),
        ("When I looked at it, Dad's face was there.", "face",
         [("hero", "shock", "touch"), ("mum", "blank", "shrug"), ("dad", "sad", "shrug")],
         {"props": {"photos": False}, "fx": {"fog": 0.3, "particles": "sparks"}, "sfx": [{"at": 0.35, "name": "ding", "volume": 0.22}]}),
        ("But the child beside Dad was fading.", "fading",
         [("hero", "fear", "shrug"), ("dad", "sad", "shrug"), ("mum", "blank", "shrug")],
         {"props": {"photos": False}, "rate": "+30%"}),
        ("The face going white was mine.", "mine",
         [("hero", "shock", "scared"), ("dad", "sad", "shrug"), ("mum", "blank", "shrug"), ("photographer", "fear", "shrug")],
         {"props": {"photos": False}, "sfx": [{"at": 0.4, "name": "pop", "volume": 0.16}]}),
        ("It wasn't Dad's face that was fading.", "fading",
         [("dad", "sad", "shrug"), ("hero", "fear", "walk"), ("mum", "blank", "shrug")],
         {"props": {"photos": False}, "sfx": [{"at": 0.3, "name": "whoosh", "volume": 0.18}]}),
        ("It was mine. The town erased me with him.", "erased",
         [("photographer", "fear", "shrug"), ("hero", "shock", "touch"), ("dad", "sad", "shrug")],
         {"props": {"photos": False}, "fx": {"fog": 0.36, "particles": "embers", "shake": 0.4},
          "stickers": [{"kind": "burst", "text": "MY FACE", "x": 520, "y": 330, "rot": -4, "size": 54, "bg": "#FFE14D"}],
          "sfx": [{"at": 0.35, "name": "boom", "volume": 0.2}]}),
    ],
    "endCast": [("dad", "sad", "shrug"), ("hero", "fear", "scared"), ("mum", "blank", "shrug"), ("photographer", "fear", "shrug")],
})


def make_episode(story):
    slug = story["slug"]
    ep = {
        "slug": slug,
        "title": story["title"],
        "topic": story["topic"],
        "niche": "in-this-town",
        "release": BATCH["release"],
        "experiment": story["experiment"],
        "trickShot": "s8-11",
        "styleCheck": "Style check: rule on screen from 0.05 s; 21 shots; camera moves with a cut every 1.5 s; zero tight face close-ups; captions 48-54 px; storytime voice + SFX, no music; CTA " + story["ctaWord"] + ".",
        "ctaWord": story["ctaWord"],
        "storyNumber": len(BATCH["episodes"]) + 1,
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
        "altHookScores": [{"hook": story["altHooks"][0], "score": 10}, {"hook": story["altHooks"][1], "score": 8}, {"hook": story["altHooks"][2], "score": 7}],
        "chosenHookIndex": 0,
        "shotSummary": story["shotSummary"],
        "scenes": [],
    }
    prefix = "s8"
    for i in range(21):
        sk = SKEL["scenes"][i]
        sid = f"{prefix}-{i + 1:02d}"
        s = {
            "id": sid,
            "keyWord": "",
            "type": "story3d",
            "set": story["set"],
            "framing": sk["framing"],
            "move": sk["cam"]["move"],
        }
        cam = copy.deepcopy(sk["cam"])
        cam2 = copy.deepcopy(sk["cam2"])
        if i in WIDE.get(story["set"], {}):
            cam = copy.deepcopy(WIDE[story["set"]][i])
            s["move"] = cam["move"]
        if i == 0:
            s["seconds"] = 4.4
            cam2["at"] = 1.5
            s["cam"] = cam
            s["cam2"] = cam2
            s["cam3"] = copy.deepcopy(HOOK_CAM3)
        elif i == 20:
            s["seconds"] = 3.6
            cam2["at"] = 1.5
            cam3 = copy.deepcopy(sk["cam3"])
            cam3["at"] = 2.95
            s["cam"] = cam
            s["cam2"] = cam2
            s["cam3"] = cam3
        else:
            s["seconds"] = 3.0
            cam2["at"] = 1.5
            s["cam"] = cam
            s["cam2"] = cam2
        s["beat"] = BEATS[i]
        s["cliffhanger"] = i in CLIFF
        s["voiceStart"] = 0.05
        if i in (18, 19):
            s["twist"] = True

        props = dict(story["baseProps"])
        fx = copy.deepcopy(story["fx"])
        stickers = []
        if i == 20:
            voice = f"Comment {story['ctaWord']} if you want the rest."
            key = story["ctaWord"]
            cast_src = story["endCast"]
            s["wideSet"] = True
            s["end"] = {"label": "PART 1", "note": "MADE-UP STORY", "prompt": f"Comment {story['ctaWord']} if you want the rest"}
            sfx = [{"at": 0.05, "name": "whoosh", "volume": 0.14}]
            fx = {"fog": 0.46, "particles": "embers", "dark": 0.24}
            shot_desc = "Wide end lockup: PART 1, MADE-UP STORY and the comment prompt over the whole set."
        else:
            voice, key, cast_src, opts = story["shots"][i]
            props.update(opts.get("props", {}))
            fx.update(opts.get("fx", {}))
            stickers = list(opts.get("stickers", []))
            if i == 10:
                s["trick"] = True
                stickers.append({"kind": "burst", "text": "THE TRICK", "x": 540, "y": 1192, "rot": -2, "size": 44, "bg": "#FFE14D", "at": 0.1})
            sfx = opts.get("sfx", [{"at": 0.3, "name": "pop", "volume": 0.16}])
            if "rate" in opts:
                s["voiceRate"] = opts["rate"]
            shot_desc = opts.get("shot", f"{s['framing']} shot at {story['set']}.")
        s["voice"] = voice
        s["keyWord"] = key

        # cast: rig slot coordinates from the skeleton cast, look/face/pose/hold from the story.
        rig = SKEL["scenes"][i].get("cast", [])
        cast = []
        for n, item in enumerate(cast_src):
            r = rig[min(n, len(rig) - 1)]
            look, face = item[0], item[1]
            pose = item[2] if len(item) > 2 else None
            hold = item[3] if len(item) > 3 else None
            c = {"look": look, "x": r["x"], "z": r["z"], "rot": r.get("rot", 0), "scale": r.get("scale", 0.85), "face": face}
            if r.get("from") is not None:
                c["from"] = r["from"]
                c["pose"] = "walk"
            elif pose:
                c["pose"] = pose
            if hold:
                c["hold"] = hold
            cast.append(c)
        s["cast"] = cast

        if i == 0:
            s["hook"] = {"big": "IN THIS TOWN...", "small": story["hookSmall"]}
            s["wideSet"] = True
        if i == 4:
            s["wideSet"] = True
        if i in (6, 14, 15, 18):
            s["touch"] = True if any((x[2] if len(x) > 2 else None) in ("touch", "press", "write") for x in cast_src) else s.get("touch", False)
        if any((x[2] if len(x) > 2 else None) == "walk" for x in cast_src) or i in (4, 18):
            s["walk"] = True
        if props:
            s["props"] = props
        s["fx"] = fx
        s["sfx"] = sfx
        if stickers:
            s["stickers"] = stickers
        s["shot"] = shot_desc
        ep["scenes"].append(s)

    # drop accidental false touch/walk flags
    for s in ep["scenes"]:
        if s.get("touch") is False:
            del s["touch"]
        if s.get("walk") is False:
            del s["walk"]
    return ep


for story in STORIES:
    ep = make_episode(story)
    (EP / f"{story['slug']}.json").write_text(json.dumps(ep, indent=2, ensure_ascii=False) + "\n")
    BATCH["episodes"].append({
        "slug": story["slug"],
        "slot": story["publishAt"],
        "rule": story["rule"],
        "title": story["title"],
        "experiment": story["experiment"],
        "ctaWord": story["ctaWord"],
    })
    frames = sum(int(round(s["seconds"] * 30)) for s in ep["scenes"])
    print(f"{story['slug']}: {len(ep['scenes'])} shots, {frames} frames = {frames/30:.2f} s")

(EP / "batch-2026-12-23-v2.json").write_text(json.dumps(BATCH, indent=2, ensure_ascii=False) + "\n")
print("wrote batch-2026-12-23-v2.json")
