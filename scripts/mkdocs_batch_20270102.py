#!/usr/bin/env python3
"""Builds docs for batch-2027-01-02:
docs/stories-2027-01-02.md, docs/release-notes-batch-2027-01-02.md,
docs/captions-batch-2027-01-02.md, docs/captions-batch-2027-01-02/<slug>-caption.txt.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SLUGS = ["story-fifth-floor", "story-one-song"]
EP = {s: json.load(open(ROOT / f"src/episodes/{s}.json")) for s in SLUGS}
TDIR = "docs/transcripts-2027-01-02"
WH = {}
for s in SLUGS:
    p = ROOT / TDIR / f"{s}.whisper.json"
    if p.exists():
        WH[s] = json.load(open(p))
MP4 = {}
p = ROOT / "docs" / "mp4-check-2027-01-02.json"
if p.exists():
    MP4 = json.load(open(p))
CAPDIR = ROOT / "docs" / "captions-batch-2027-01-02"
CAPDIR.mkdir(parents=True, exist_ok=True)


def timeline(e):
    t = 0.0
    rows = []
    for i, sc in enumerate(e["scenes"], 1):
        rows.append((i, t, sc))
        t += sc["seconds"]
    return rows


def cam_note(sc):
    if sc.get("move") == "still" and not sc.get("cam2"):
        return "locked (single frame)"
    if sc.get("move") == "still":
        return f"locked, 2 locked angles (cut {sc['cam2']['at']:.1f} s)"
    return f"{sc.get('move')} + {sc.get('cam2', {}).get('move', '-')} (cut {sc.get('cam2', {}).get('at', '-')} s)"


cap_lines = []
for s in SLUGS:
    e = EP[s]
    (CAPDIR / f"{s}-caption.txt").write_text(e["captionLine"] + "\n", encoding="utf-8")
    cap_lines.append(f"- `{s}`: {e['captionLine']}  \n  Hook line ({len(e['captionHook'])} chars, no question mark): `{e['captionHook']}`  \n  Gate word: **{e['commentWord']}** = **{e['ruleShape']}**")
(ROOT / "docs" / "captions-batch-2027-01-02.md").write_text(
    "# Captions - batch 2027-01-02 (under 40 characters, no question, gate word + town inside; 5 hashtags max inline)\n\n" + "\n".join(cap_lines) + "\n",
    encoding="utf-8",
)

L = []
L.append('# Batch 2027-01-02 - "In this fucking town" (2 new stories, 101 s long-form, Kokoro multi-voice)\n')
L.append("Two standalone Part 1 stories for **2027-01-02** (daily cap: 2 videos a day). Nothing is scheduled or posted (`publishAt: null` on both episodes).")
L.append("This batch is **95-110 s long-form**: each story keeps every shot length of the 65 s template (shot 1 3.2 s, shot 2 2.8 s, shots 3-32 3.0 s, sting 2.9 s, ask 2.1 s) and adds ONE new escalation beat of 11 shots (shots 14-24, 39-72 s) with a second witness and a smaller rule. The twist moves to shot 26 (75.0 s = 74.3 % of the runtime). Rule shapes are `levels` and `one-use-only` (different from each other and from batch-2027-01-01).\n")
L.append("- **Format:** 1080x1920, 30 fps, H.264 high profile + AAC, **101.00 s** each (3030 frames), 34 shots.")
L.append("- **Voice:** Kokoro v1.0 via `kokoro-onnx 0.6.1` (24 kHz), different voice per character, SFX and ambience under the voice. **No music.**")
L.append("- **Whisper check:** `openai-whisper` `base.en` on the final mix and again on every rendered MP4. Word timings drive the captions.")
L.append("- **Release assets:** 2 MP4, 2 contact sheets, 2 story JSON files with plants and rule shape, 2 caption txt files, captions markdown, batch JSON. No IPA.")
L.append("- **Repo delivery:** `2027-01-02/` on main holds `story-<name>.mp4`, one still per shot (`<slug>-shot-01.jpg` ... `-shot-34.jpg`) and `captions-2027-01-02.md`.\n")
L.append("## What changed this batch (2027-01-02 brief)\n")
L.append("| Change | How it shows |")
L.append("| --- | --- |")
L.append("| Runtime 95-110 s, same shot lengths, ONE new escalation beat | Both: 34 shots, 101.00 s. Shots 1-13 keep the 65 s template; shots 14-24 (39-72 s) are the new beat (11 shots, single moving camera each). |")
L.append("| Twist at about 74 % of runtime | Both: twist shots 26-27 start at 75.0 s = 74.3 % of 101.0 s. |")
L.append("| Rule shape per week, different from last batch | **Fifth Floor**: `levels` (floors, each step up costs one memory). **One Song**: `one-use-only` (the jukebox sings once). Last batch used everyone-but-me and stronger-with-length. |")
L.append("| Rule card readable by 1.5 s, 7 words on screen at 0.5 s | Both: rule card (2 lines, 25 px) + title + the first 7 spoken words in a pill from frame 1; the 11 spoken rule words finish inside 3.0 s. |")
L.append("| No cut before 3 s | Both: shot 1 is one 3.2 s moving push-in. |")
L.append("| Open on the real town in motion, never an object close-up | Both: shot 1 is the wide set (clock library / candle diner) with a moving camera and the hero mid-action. |")
L.append("| Hard cut to exception at 9-14 s | Both: shot 4 at 9.0 s, locked single composition. |")
L.append("| Ownable gate word rides its own sound, at rule and payoff | Both: COUNT + `ding`, FEED + `boing`, at the rule, the twist payoff (shot 27), the closing line and the ask card. |")
L.append("| One small payoff before the old 60 s mark | **Fifth Floor**: red scarf at 24.4 s, green stamp at 45.1 s. **One Song**: red cap at 24.4 s, blue cup at 45.1 s. |")
L.append("| End is a recap (\"Now ...\" + rule in ~8 words) | **Fifth Floor**: \"Now libraries have four floors, unless you count.\" (8 words). **One Song**: \"Now the jukebox sings once, unless you feed it.\" (9 words). |")
L.append("| Ask card holds the gate word AND a follow line | Both: `COMMENT COUNT` / `COMMENT FEED` plus `FOLLOW FOR PART 2` on the last cut, no ask in the first 3 s. |")
L.append("| Loop frame closes on the everyday moment, no face needed | Both: ask shot uses frame one's exact camera, wide set, blank faces, hero not centred big. |")
L.append("| Captions | **Fifth Floor**: \"Count five floors in this town\" (30 chars, COUNT + town). **One Song**: \"Never feed this town's jukebox\" (30 chars, FEED + town). No question mark, 5 hashtags inline.\n")
L.append("## Contents\n")
L.append("| # | Slug | Title | Rule shape | Set | Gate word | Rule (card) | Spoken rule (11 words) | Closing line (shot 32) | Vote |")
L.append("| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |")
for s in SLUGS:
    e = EP[s]
    L.append(f"| {e['storyNumber']} | `{s}` | {e['title']} | **{e['ruleShape']}** | `{e['scenes'][0]['set']}` | **{e['commentWord']}** | {e['rule']} | {e['ruleVoice']} | {e['closingLine']} | {e['vote']} |")
L.append("")
for s in SLUGS:
    e = EP[s]
    sh = WH.get(s)
    mp = (MP4.get(s) if isinstance(MP4, dict) else None) or {}
    L.append(f"## {e['storyNumber']}. {e['title']} (`{e['slug']}`)\n")
    L.append(f"- **Files:** `2027-01-02/{s}.mp4`, `2027-01-02/{s}-shot-01.jpg` ... `-shot-34.jpg`, `2027-01-02/captions-2027-01-02.md`; release also carries `{s}-contact-sheet.jpg`, `{s}-caption.txt` and `{s}.json`")
    L.append(f"- **Rule shape:** **{e['ruleShape']}**")
    L.append(f"- **Gate word:** **{e['commentWord']}** (spoken at the rule, at the twist payoff and in the closing line; signature SFX `{e['sigSfx']}` at rule, payoff, closing and ask)")
    L.append(f"- **Rule on card (frame 1 to last frame):** \"{e['rule']}\"")
    L.append(f"- **Spoken rule line (shot 1, 11 words, finished inside 3.0 s):** \"{e['ruleVoice']}\"")
    L.append(f"- **First frame (shot 1, 0-3.2 s):** title **{e['scenes'][0]['hook']['big']}**, first seven spoken words `{e['scenes'][0]['hook']['small']}`, hero action pose `{e['scenes'][0].get('heroAction')}`, push-in camera, PART 1 from frame one")
    L.append(f"- **Exception (shot 4, 9.0-12.0 s, locked single frame):** \"{e['scenes'][3]['voice']}\"")
    L.append(f"- **Escalation block (shots 5-13, 12.0-39.0 s, real camera moves + cam2 cuts):** \"{e['scenes'][4]['voice']}\" ...")
    L.append(f"- **NEW escalation beat (shots 14-24, 39.0-72.0 s, 11 single-camera moving shots):** second witness and smaller rule; opens \"{e['scenes'][13]['voice']}\", closes \"{e['scenes'][23]['voice']}\"")
    L.append(f"- **Vote (shot 25, 72.0-75.0 s):** \"{e['scenes'][24]['voice']}\"")
    L.append(f"- **Twist (shots 26-27, 75.0-81.0 s):** \"{e['scenes'][25]['voice']}\" / \"{e['scenes'][26]['voice']}\"")
    L.append(f"- **Resolve / consequence / aftermath (shots 28-31, 81.0-93.0 s):** \"{e['scenes'][27]['voice']}\" / \"{e['scenes'][28]['voice']}\" / \"{e['scenes'][29]['voice']}\" / \"{e['scenes'][30]['voice']}\"")
    L.append(f"- **Closing line (shot 32, 93.0-96.0 s, frame-one angle):** \"{e['closingLine']}\"")
    L.append(f"- **Sting (shot 33, 96.0-98.9 s, silent):** burst sticker `{[k['text'] for k in e['scenes'][32].get('stickers', [])][0]}`")
    L.append(f"- **Ask card (shot 34, 98.90-101.00 s, frame-one angle, loop frame):** spoken \"{e['scenes'][33]['voice']}\"; `COMMENT {e['commentWord']}` + `FOLLOW FOR PART 2`; loop pill `{e['endRepeat']}`; blank faces")
    L.append(f"- **Caption:** {e['captionLine']}")
    L.append(f"- **Voice cast:** {', '.join(f'{k}=`{v}`' for k, v in e['voices'].items())}")
    if sh:
        L.append(f"- **Whisper (final mix):** {sh['scenes_matched']}/{sh['scenes_checked']} lines word for word, avg accuracy {sh['avg_word_accuracy']} (transcript: `{TDIR}/{s}.whisper.json`)")
    if mp:
        L.append(f"- **Whisper (MP4):** {mp.get('scenes_matched', '?')}/{mp.get('scenes_checked', '?')} lines word for word, avg accuracy {mp.get('avg_word_accuracy', '?')}")
    L.append(f"- **Shot summary:** {e['shotSummary']}")
    L.append("**Plants (name, time in, time paid off):**\n")
    L.append("| Plant | Said in | Time in (s) | Paid off in | Time paid off (s) |")
    L.append("| --- | --- | --- | --- | --- |")
    for p in e["plants"]:
        L.append(f"| {p['name']} | {p['saidIn']} | {p['timeIn']:.2f} | {p['paidOffIn']} | {p['timePaidOff']:.2f} |")
    L.append("")
    L.append("**Script and shot list:**\n")
    L.append("| # | Time | Beat | Framing | Camera | Voice line | Key word |")
    L.append("| --- | --- | --- | --- | --- | --- | --- |")
    for i, t, sc in timeline(e):
        L.append(f"| {i} | {t:.2f} s | {sc['beat']} | {sc['framing']} | {cam_note(sc)} | {sc['voice'] or '(silent)'} | {sc.get('keyWord', '')} |")
    L.append("")
    if sh:
        L.append("**Whisper transcript (final mix):**\n")
        L.append("> " + sh["transcript"] + "\n")
(ROOT / "docs" / "stories-2027-01-02.md").write_text("\n".join(L) + "\n", encoding="utf-8")

R = []
R.append("# In This Fucking Town - batch 2027-01-02 (2 new stories, 101 s long-form)\n")
R.append("Two new Part 1 stories for 2027-01-02 under **In this fucking town** (daily cap: 2 videos a day). Each is 101.00 s, 1080x1920, 30 fps, H.264 high profile + AAC, 34 shots. Shot lengths match the 65 s template; each story adds ONE new escalation beat of 11 shots (39-72 s) with a second witness and a smaller rule. Twist at 75.0 s (74.3 % of runtime). Rule shapes: `levels` and `one-use-only` (different from each other and from batch-2027-01-01). Rule card on screen from frame 1 to the last frame; 7 spoken words on screen at 0.5 s. Ask card holds the gate word AND `FOLLOW FOR PART 2`; loop frame has blank faces on frame one's angle. Earlier releases are unchanged. Nothing is scheduled or posted (`publishAt: null`).\n")
R.append("| # | Story | Slug | Rule shape | Set | Gate word | Rule (card) | Spoken rule (11 words) | Closing line | Vote |")
R.append("| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |")
for s in SLUGS:
    e = EP[s]
    R.append(f"| {e['storyNumber']} | {e['title']} | `{s}` | **{e['ruleShape']}** | `{e['scenes'][0]['set']}` | **{e['commentWord']}** | {e['rule']} | {e['ruleVoice']} | {e['closingLine']} | {e['vote']} |")
R.append("\n## Captions (under 40 characters, no question, gate word + town inside, 5 hashtags inline)\n")
for s in SLUGS:
    e = EP[s]
    R.append(f"- `{s}` ({len(e['captionHook'])}-char hook, no question mark): {e['captionLine']}  \n  **Gate word:** {e['commentWord']}  **Rule shape:** {e['ruleShape']}")
R.append("\n## Plants and payoffs\n")
for s in SLUGS:
    e = EP[s]
    R.append(f"- `{s}`: " + "; ".join(f"{p['name']} ({p['timeIn']:.2f} s -> {p['timePaidOff']:.2f} s)" for p in e["plants"]))
R.append("\n## Voice and sound\n")
R.append("- Engine: **Kokoro v1.0** (`kokoro-onnx 0.6.1`, 24 kHz), different voices for narrator and characters; SFX and ambience sit under the voice; no music bed.")
for s in SLUGS:
    e = EP[s]
    R.append(f"- `{s}`: gate word **{e['commentWord']}** + signature SFX `{e['sigSfx']}`; {', '.join(f'{k}=`{v}`' for k, v in e['voices'].items())}")
R.append("\n## Whisper check\n")
R.append("`openai-whisper` `base.en` run locally on the final mix of every story and again on every rendered MP4:\n")
R.append("| Story | Mix lines word for word | Avg accuracy (mix) | MP4 lines word for word | Avg accuracy (MP4) |")
R.append("| --- | --- | --- | --- | --- |")
for s in SLUGS:
    a = WH.get(s, {})
    b = (MP4.get(s, {}) if isinstance(MP4, dict) else {})
    R.append(f"| `{s}` | {a.get('scenes_matched', '?')}/{a.get('scenes_checked', '?')} | {a.get('avg_word_accuracy', '?')} | {b.get('scenes_matched', '?')}/{b.get('scenes_checked', '?')} | {b.get('avg_word_accuracy', '?')} |")
R.append("\n## Checks\n")
R.append("- Template gate: `node scripts/check-20270102.mjs` - 2/2 OK (34 shots, 101.00 s, new 11-shot escalation beat, twist 75.0 s at 74.3 %, shapes levels + one-use-only, 11-word spoken rule + full rule on card (>64 chars, 2 lines), 7 words on screen from frame 1, shot-1 motion and hero action pose, plants said once before 9.0 s, small payoff before 60 s, 'Now ...' closing on frame-one angle, ask card with gate word + FOLLOW FOR PART 2, blank-faced loop frame, caption < 40 chars with gate word + town, <= 5 inline hashtags, 18 cam2 cuts).")
R.append("- Visual sanity: `node scripts/sanity.mjs story-fifth-floor story-one-song` - 2/2 PASS, 0 overlaps, 0 safe-zone exits, captions >= 48 px.")
R.append("- Typecheck: `npx tsc --noEmit` - OK.")
R.append("- Release `batch-2027-01-02`: 2 MP4 (101.0 s), 2 contact sheets, 2 story JSON files with plants and rule shape, 2 caption txt files, captions markdown, batch JSON. Repo folder `2027-01-02/`: 2 MP4, 34 stills per story, captions file.\n")
R.append("## Files\n")
R.append("- Repo `2027-01-02/`: `story-fifth-floor.mp4`, `story-one-song.mp4`, `story-fifth-floor-shot-01.jpg` ... `-shot-34.jpg`, `story-one-song-shot-01.jpg` ... `-shot-34.jpg`, `captions-2027-01-02.md`")
R.append("- `src/episodes/<slug>.json` (with `plants`, `ruleShape`, `ruleVoice`, `end.follow`) + `src/episodes/generated/<slug>.audio.json` + `public/audio/<slug>/`")
R.append("- `docs/stories-2027-01-02.md`, `docs/captions-batch-2027-01-02.md`, `docs/captions-batch-2027-01-02/<slug>-caption.txt`")
R.append("- `docs/transcripts-2027-01-02/` (final mix), `docs/transcripts-2027-01-02-mp4/` (MP4 audio)\n")
(ROOT / "docs" / "release-notes-batch-2027-01-02.md").write_text("\n".join(R) + "\n", encoding="utf-8")
print("wrote docs for batch-2027-01-02; whisper mix docs:", len(WH), "mp4:", bool(MP4))
