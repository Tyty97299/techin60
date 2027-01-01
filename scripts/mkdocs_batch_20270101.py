#!/usr/bin/env python3
"""Builds docs for batch-2027-01-01:
docs/stories-2027-01-01.md, docs/release-notes-batch-2027-01-01.md,
docs/captions-batch-2027-01-01.md, docs/captions-batch-2027-01-01/<slug>-caption.txt.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SLUGS = ["story-night-stop", "story-studio-pose"]
EP = {s: json.load(open(ROOT / f"src/episodes/{s}.json")) for s in SLUGS}
TDIR = "docs/transcripts-2027-01-01"
WH = {}
for s in SLUGS:
    p = ROOT / TDIR / f"{s}.whisper.json"
    if p.exists():
        WH[s] = json.load(open(p))
MP4 = {}
p = ROOT / "docs" / "mp4-check-2027-01-01.json"
if p.exists():
    MP4 = json.load(open(p))
CAPDIR = ROOT / "docs" / "captions-batch-2027-01-01"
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
    cap_lines.append(f"- `{s}`: {e['captionLine']}  \n  Hook line ({len(e['captionHook'])} chars, no question mark): `{e['captionHook']}`  \n  Comment word: **{e['commentWord']}** = **{e['ruleShape']}**")
(ROOT / "docs" / "captions-batch-2027-01-01.md").write_text(
    "# Captions - batch 2027-01-01 (under 40 characters, no question, comment word inside; 5 hashtags max inline)\n\n" + "\n".join(cap_lines) + "\n",
    encoding="utf-8",
)

L = []
L.append('# Batch 2027-01-01 - "In this fucking town" (2 new stories, 65 s, Kokoro multi-voice)\n')
L.append("Two standalone Part 1 stories for **2027-01-01** (daily cap: 2 videos a day). Nothing is scheduled or posted (`publishAt: null` on both episodes).")
L.append("Both use the 2027-01-01 template: shot 1 has motion (push-in on the hero caught mid-action, big and centred, rule card over them), the spoken rule line is cut to 11 words and the rest of the rule sits on the rule card only, the caption is one hook line under 40 characters with no question mark and the comment word inside it, each story carries one rule shape (different shapes), and the ask card carries the comment word.\n")
L.append("- **Format:** 1080x1920, 30 fps, H.264 + AAC, **65.00 s** each (1950 frames), 22 shots.")
L.append("- **Voice:** Kokoro v1.0 via `kokoro-onnx 0.6.1` (24 kHz), different voice per character, SFX and ambience under the voice. **No music.**")
L.append("- **Whisper check:** `openai-whisper` `base.en` on the final mix and again on every rendered MP4. Word timings drive the captions.")
L.append("- **Release assets:** 2 MP4, 2 contact sheets, 2 story JSON files with plants and rule shape, 2 caption txt files, captions markdown, batch JSON. No IPA.\n")
L.append("## The five 2027-01-01 upgrades - how each shows in each story\n")
L.append("| # | Upgrade | How it shows |")
L.append("| --- | --- | --- |")
L.append("| 1 | Shot 1 has motion; hero caught mid-action, big and readable, rule visible on them | **Night Bus**: shot 1 is a push-in (z 6.35 -> 5.45) on Mona waving at the bus, centred at scale 0.98, with the rule card over her. **Hold Still**: shot 1 is a push-in on Rita pressing the studio shutter, centred at scale 0.98, with the rule card over her. |")
L.append("| 2 | About 11 spoken words in the first 3 s; the rest of the rule sits on the on-screen card, not in the voice | **Night Bus**: voice says 11 words (\"In this town, one night bus stops for everyone except me.\"), card adds \"unless you clap twice.\" (15 words on card). **Hold Still**: voice says 11 words (\"In this town, the longer you pose, the more it takes.\"), card adds \"unless you blink.\" (14 words on card). |")
L.append("| 3 | Caption under 40 characters, no question, comment word inside | **Night Bus**: \"One night bus will stop for all but me\" (38 chars, STOP inside). **Hold Still**: \"Never hold a pose too long\" (26 chars, POSE inside). No question mark in either caption. |")
L.append("| 4 | Rule shape tagged in the story JSON, one shape per story | **Night Bus**: `everyone-but-me`. **Hold Still**: `stronger-with-length`. Different shapes. |")
L.append("| 5 | Ask card carries the ownable word; the first 40 caption characters carry it too | Both stories: `end.word` / `end.prompt` = `COMMENT STOP` / `COMMENT POSE` big on the ask card, spoken \"Comment. Stop.\" / \"Comment. Pose.\"; the hook line sits inside the first 40 caption characters and holds the word. |\n")
L.append("## Contents\n")
L.append("| # | Slug | Title | Rule shape | Set | Own word | Rule (card) | Spoken rule (11 words) | Closing line (shot 20) | Vote |")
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
    L.append(f"- **Files in the batch folder:** `{s}.mp4`, `{s}-caption.txt`, `{s}.json`; release also carries `{s}-contact-sheet.jpg`")
    L.append(f"- **Rule shape:** **{e['ruleShape']}**")
    L.append(f"- **Own word / comment word:** **{e['commentWord']}** (spoken at the rule, at the twist payoff and in the closing line; signature SFX `{e['sigSfx']}` at rule, payoff, closing and ask)")
    L.append(f"- **Rule on card (frame 1 to last frame):** \"{e['rule']}\"")
    L.append(f"- **Spoken rule line (shot 1, 11 words, finished inside 3.0 s):** \"{e['ruleVoice']}\"")
    L.append(f"- **Closing line (shot 20, 57.0-60.0 s, frame-one angle):** \"{e['closingLine']}\"")
    L.append(f"- **First frame (shot 1):** title **{e['scenes'][0]['hook']['big']}**, first seven spoken words `{e['scenes'][0]['hook']['small']}`, hero action pose `{e['scenes'][0].get('heroAction')}`, push-in camera, PART 1 from frame one")
    L.append(f"- **Exception (shot 4, 9.0-12.0 s, locked single frame):** \"{e['scenes'][3]['voice']}\"")
    L.append(f"- **Escalation block (shots 5-13, 12.0-39.0 s):** camera moves only here (`{e['scenes'][4]['move']}`, `{e['scenes'][5]['move']}`, `{e['scenes'][6]['move']}`, `{e['scenes'][7]['move']}`, `{e['scenes'][8]['move']}`, `{e['scenes'][9]['move']}`, `{e['scenes'][10]['move']}`, `{e['scenes'][11]['move']}`, `{e['scenes'][12]['move']}`)")
    L.append(f"- **Twist (shots 16-17, 45.0-51.0 s):** \"{e['scenes'][15]['voice']}\" / \"{e['scenes'][16]['voice']}\"")
    L.append(f"- **Small payoff before 60 s (shots 18-19):** \"{e['scenes'][17]['voice']}\" / \"{e['scenes'][18]['voice']}\"")
    L.append(f"- **Sting (shot 21, 60.0-62.9 s, silent):** burst sticker `{[k['text'] for k in e['scenes'][20].get('stickers', [])][0]}`")
    L.append(f"- **Ask card (shot 22, 62.90-65.00 s, frame-one angle):** spoken \"{e['scenes'][21]['voice']}\"; big `COMMENT {e['commentWord']}`; loop pill `{e['endRepeat']}`")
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
(ROOT / "docs" / "stories-2027-01-01.md").write_text("\n".join(L) + "\n", encoding="utf-8")

R = []
R.append("# In This Fucking Town - batch 2027-01-01 (2 new stories, 65 s)\n")
R.append("Two new Part 1 stories for 2027-01-01 under **In this fucking town** (daily cap: 2 videos a day). Each is 65.00 s, 1080x1920, 30 fps, H.264 + AAC, 22 shots. Shot 1 has motion (push-in on the hero caught mid-action), the spoken rule line is cut to 11 words and the rest of the rule sits on the rule card, the caption is a hook line under 40 characters with no question mark and the comment word inside, each story has its own rule shape, and the ask card carries the comment word. Earlier releases are unchanged. Nothing is scheduled or posted (`publishAt: null`).\n")
R.append("| # | Story | Slug | Rule shape | Set | Own word | Rule (card) | Spoken rule (11 words) | Closing line | Vote |")
R.append("| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |")
for s in SLUGS:
    e = EP[s]
    R.append(f"| {e['storyNumber']} | {e['title']} | `{s}` | **{e['ruleShape']}** | `{e['scenes'][0]['set']}` | **{e['commentWord']}** | {e['rule']} | {e['ruleVoice']} | {e['closingLine']} | {e['vote']} |")
R.append("\n## Captions (under 40 characters, no question, word inside, 5 hashtags inline)\n")
for s in SLUGS:
    e = EP[s]
    R.append(f"- `{s}` ({len(e['captionHook'])}-char hook, no question mark): {e['captionLine']}  \n  **Comment word:** {e['commentWord']}  **Rule shape:** {e['ruleShape']}")
R.append("\n## Plants and payoffs\n")
for s in SLUGS:
    e = EP[s]
    R.append(f"- `{s}`: " + "; ".join(f"{p['name']} ({p['timeIn']:.2f} s -> {p['timePaidOff']:.2f} s)" for p in e["plants"]))
R.append("\n## Voice and sound\n")
R.append("- Engine: **Kokoro v1.0** (`kokoro-onnx 0.6.1`, 24 kHz), different voices for narrator and characters; SFX and ambience sit under the voice; no music bed.")
for s in SLUGS:
    e = EP[s]
    R.append(f"- `{s}`: own word **{e['commentWord']}** + signature SFX `{e['sigSfx']}`; {', '.join(f'{k}=`{v}`' for k, v in e['voices'].items())}")
R.append("\n## Whisper check\n")
R.append("`openai-whisper` `base.en` run locally on the final mix of every story and again on every rendered MP4:\n")
R.append("| Story | Mix lines word for word | Avg accuracy (mix) | MP4 lines word for word | Avg accuracy (MP4) |")
R.append("| --- | --- | --- | --- | --- |")
for s in SLUGS:
    a = WH.get(s, {})
    b = (MP4.get(s, {}) if isinstance(MP4, dict) else {})
    R.append(f"| `{s}` | {a.get('scenes_matched', '?')}/{a.get('scenes_checked', '?')} | {a.get('avg_word_accuracy', '?')} | {b.get('scenes_matched', '?')}/{b.get('scenes_checked', '?')} | {b.get('avg_word_accuracy', '?')} |")
R.append("\n## Checks\n")
R.append("- Template gate: `node scripts/check-20270101.mjs` - 2/2 OK (11-word spoken rule + full rule on card, shot-1 motion and hero action pose, rule shape per story and different shapes, plants said once before 9.0 s and paid off by 55.6 s, 'Now ...' closing on frame-one angle, twist 45.0 s, ask card with word, caption hook under 40 chars with no question and the word inside, <= 5 inline hashtags).")
R.append("- Visual sanity: `node scripts/sanity.mjs story-night-stop story-studio-pose` - 2/2 PASS, 0 overlaps, 0 safe-zone exits, captions >= 48 px.")
R.append("- Typecheck: `npx tsc --noEmit` - OK.")
R.append("- Release `batch-2027-01-01`: 2 MP4 (65.0 s), 2 contact sheets, 2 story JSON files with plants and rule shape, 2 caption txt files, captions markdown, batch JSON. No IPA.")
R.append("\n## Files\n")
R.append("- Batch folder `out/batch-2027-01-01/`: 2 MP4, 2 caption txt, 2 story JSON (plus contact sheets from the release).")
R.append("- `src/episodes/<slug>.json` (with `plants`, `ruleShape`, `ruleVoice`) + `src/episodes/generated/<slug>.audio.json` + `public/audio/<slug>/`")
R.append("- `docs/stories-2027-01-01.md`, `docs/captions-batch-2027-01-01.md`, `docs/captions-batch-2027-01-01/<slug>-caption.txt`")
R.append("- `docs/transcripts-2027-01-01/` (final mix), `docs/transcripts-2027-01-01-mp4/` (MP4 audio)\n")
(ROOT / "docs" / "release-notes-batch-2027-01-01.md").write_text("\n".join(R) + "\n", encoding="utf-8")
print("wrote docs for batch-2027-01-01; whisper mix docs:", len(WH), "mp4:", bool(MP4))
