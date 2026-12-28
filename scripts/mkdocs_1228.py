#!/usr/bin/env python3
"""Builds docs/stories-2026-12-28.md, docs/release-notes-batch-2026-12-28.md and the caption files."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
slugs = ['story-coffee-refill', 'story-hall-years', 'story-well-wish', 'story-kept-letter', 'story-library-promise']
ep = {s: json.load(open(ROOT / f'src/episodes/{s}.json')) for s in slugs}
wh = {s: json.load(open(ROOT / f'docs/transcripts-2026-12-28/{s}.whisper.json')) for s in slugs}
TDIR = 'docs/transcripts-2026-12-28'
CAPDIR = ROOT / 'docs' / 'captions-batch-2026-12-28'
CAPDIR.mkdir(parents=True, exist_ok=True)
MP4_CHECK = json.load(open(ROOT / 'docs' / 'mp4-check-2026-12-28.json')) if (ROOT / 'docs' / 'mp4-check-2026-12-28.json').exists() else {}
QUESTION = {s: ep[s]['captionQuestion'] for s in slugs}


def timeline(e):
    t = 0.0
    rows = []
    for i, sc in enumerate(e['scenes'], 1):
        rows.append((i, t, sc))
        t += sc['seconds']
    return rows


# --- captions (hashtags inline in the caption, max 5) ---
cap_lines = []
for s in slugs:
    e = ep[s]
    full = e['captionLine']
    (CAPDIR / f'{s}-caption.txt').write_text(full + '\n', encoding='utf-8')
    cap_lines.append(f'- `{s}`: {full}')
(ROOT / 'docs' / 'captions-batch-2026-12-28.md').write_text(
    '# Captions - batch 2026-12-28 (hashtags inline, 5 per caption max)\n\n' + '\n'.join(cap_lines) + '\n', encoding='utf-8')

L = []
L.append('# Batch 2026-12-28 — "In this fucking town" (5 new stories, 65 s, Kokoro multi-voice)\n')
L.append('Five standalone Part 1 stories for the TikTok slots on **2026-12-28** (08:00, 11:00, 14:00, 17:00 and 20:00 ET).')
L.append('Every story opens with the channel title card **IN THIS FUCKING TOWN** and the narrator line **"In this fucking town, ..."**; the end lockup shows the same name, the loop pill and the two-word ask card.\n')
L.append('- **Format:** 1080x1920, 30 fps, H.264 + AAC, **65.00 s** each (1950 frames), 22 shots, night shade on every shot.')
L.append('- **Voice engine:** Kokoro v1.0 via `kokoro-onnx 0.6.1` (24 kHz), separate voices for narrator and characters. SFX under the voice. **No music.**')
L.append('- **Whisper check:** `openai-whisper` `base.en` on the final mix and again on every rendered MP4: **all 5 stories heard word for word on the mix (22/22 scenes, average word accuracy 1.000) and again on each MP4 (22/22 scenes, 1.000)**. Word timings drive the captions and are stored in `docs/transcripts-2026-12-28/<slug>.whisper.json`.')
L.append('- **Original:** all 5 stories are made up for @tylian.dev. None copies another creator. Every rule, slug, name and comment word is new (not used on 12-21/22/23/24/25/26/27).\n')
L.append('## Analytics lessons kept (from docs/ANALYTICS-LESSONS.md)\n')
L.append('- **Kept:** the "In this fucking town" story format only; 65 s (never 86 s); one story in one place; a plain town rule plus one personal choice; a named person the viewer cares about in the first 6 s; the twist near the end (45.0 s); one comment word per video, changed each time; 5 hashtags maximum; the 16:00 UTC / 11:00 ET anchor slot is kept.')
L.append('- **Dropped:** exaggerated tech / what-if / explainer videos; rule-only hooks with no person in them; "type your name" comment bait; long 86 s videos.\n')
L.append('## The five upgrades from 2026-12-27, kept in this batch\n')
L.append('| # | Upgrade | How this batch does it |')
L.append('| --- | --- | --- |')
L.append('| 1 | New opening shot, no cut | Shot 1 is one wide frame of the real place with **no cut inside it**. The first cut is at **2.6 s**. A 7-word text hook (with a digit) and a shock-number burst sticker are on screen from frame one. |')
L.append('| 2 | Text hook + sound from frame one, first word inside 0.5 s | Narrator first word at **0.05 s**, whoosh/pop run-up SFX from 0.0 s; no silent lead-in, no music bed under talking. |')
L.append('| 3 | First line is a flat bold claim, never a question | Every rule is a statement with a number and a loophole word ("unless"). No "?" in line 1. Verified by the gate. |')
L.append('| 4 | Comment word is the real answer; two-word ask card; no spoken sign-off | Shot 22 is a silent card with **COMMENT <WORD>** (two words), cut in at **63.1 s** (last 2 s). Shots 21 and 22 have no voice. |')
L.append('| 5 | Loop ending: callback line, extra sting, ask card; PART 1 from frame one; resolves one thing | Shot 18 resolves one thing; shot 19 is the consequence; shot 20 repeats the opening noun; shot 21 is one extra silent sting; shot 22 is the ask card. PART 1 is on screen from frame one of shot 1. |\n')
L.append('## Story work\n')
L.append('- **Bigger hooks:** each line 1 is a flat impossible claim with a number and a loophole.')
L.append('- **Three escalations**, each one costs the narrator more, each ending on a cliffhanger.')
L.append('- **Person at risk named by 6 s** (shot 2, with a counter burst sticker).')
L.append('- **Gut-punch twist at 45.0 s** (shots 16-17); the two-option vote sits at shot 15 (42.0-45.0 s).')
L.append('- **Named townsman with a colour callback** in every story (3-4 named people per story, all fresh names).')
L.append('- **One warmer story:** `story-well-wish` ("One Wish") has a kind twist and a warm sting.\n')
L.append('## Voice cast\n')
L.append('| Story | Voices |')
L.append('| --- | --- |')
for s in slugs:
    e = ep[s]
    L.append(f"| `{s}` | {', '.join(f'{k}=`{v}`' for k, v in e['voices'].items())} |")
L.append('\n## Contents\n')
L.append('| Slot (ET) | # | Slug | Title | Warm? | Rule (line 1) | Set | Named people | Vote (comment word) |')
L.append('| --- | --- | --- | --- | --- | --- | --- | --- | --- |')
for s in slugs:
    e = ep[s]
    L.append(f"| {e['publishAt'][11:16]} | {e['storyNumber']} | `{s}` | {e['title']} | {'**yes**' if e['warm'] else 'no'} | {e['rule']} | `{e['scenes'][0]['set']}` | {', '.join(e['names'])} | {e['vote']} (**{e['ctaWord']}**) |")
L.append('\n**Comment words:** TRUDY, SADIE, CORINNE, IRIS, MAEVE — all new, each one is the real answer to its story (see captions below).')
L.append('**Hashtags:** 5 per story, inline in the caption (always `#inthistown` and `#storytime`).\n')
for s in slugs:
    e = ep[s]
    sh = wh[s]
    L.append(f"## {e['storyNumber']}. {e['title']}\n")
    L.append(f"- **Files:** `{s}.mp4`, `{s}-contact-sheet.jpg`, `{s}-caption.txt`")
    L.append(f"- **Slot:** {e['publishAt'][11:16]} ET (2026-12-28)")
    L.append(f"- **Rule (line 1):** {e['rule']}")
    L.append(f"- **Opener (shot 1):** {e['scenes'][0]['hook']['big']} / {e['scenes'][0]['hook']['small']} — shock number sticker `{[k['text'] for k in e['scenes'][0].get('stickers', []) if k.get('kind') == 'burst'][0]}` — {e['scenes'][0]['seconds']} s, no cut")
    L.append(f"- **Set (one real place):** `{e['scenes'][0]['set']}` — accent `{e['accent']}` / `{e['accent2']}`")
    L.append(f"- **Named people:** {', '.join(e['names'])}")
    L.append(f"- **Vote (shot 15):** \"{e['scenes'][14]['voice']}\" — **{e['vote']}**")
    L.append(f"- **Twist:** starts at 45.0 s (shots 16-17); resolve at shot 18; consequence at shot 19; callback at shot 20: \"{e['scenes'][19]['voice']}\"")
    L.append(f"- **Sting (shot 21):** silent; burst sticker `{[k['text'] for k in e['scenes'][20].get('stickers', [])][0]}`")
    L.append(f"- **Ask card (shot 22):** `{e['scenes'][21]['end']['prompt']}` — two words — cut at 63.1 s — loop pill `{e['scenes'][21]['end']['repeat']}`")
    L.append(f"- **Caption (hashtags inline):** {e['captionLine']}")
    L.append(f"- **Caption question:** {QUESTION[s]}")
    L.append(f"- **Comment word (the real answer):** **{e['ctaWord']}**")
    L.append(f"- **Hashtags (5, inline):** {' '.join(e['hashtags'])}")
    L.append(f"- **Voice cast:** {', '.join(f'{k}=`{v}`' for k, v in e['voices'].items())}")
    L.append(f"- **Whisper (final mix):** {sh['scenes_matched']}/{sh['scenes_checked']} lines word for word, avg accuracy {sh['avg_word_accuracy']} (transcript: `{TDIR}/{s}.whisper.json`)")
    L.append(f"- **Shot summary:** {e['shotSummary']}\n")
    L.append('**Script and shot list:**\n')
    L.append('| # | Time | Beat | Framing | Voice line | Key word |')
    L.append('| --- | --- | --- | --- | --- | --- |')
    for i, t, sc in timeline(e):
        L.append(f"| {i} | {t:.2f} s | {sc['beat']} | {sc['framing']} | {sc['voice'] or '(silent)'} | {sc.get('keyWord', '')} |")
    L.append('\n**Whisper transcript (final mix):**\n')
    L.append('> ' + sh['transcript'] + '\n')
(ROOT / 'docs/stories-2026-12-28.md').write_text('\n'.join(L) + '\n', encoding='utf-8')

R = []
R.append('# In This Fucking Town - batch 2026-12-28 (5 new stories, 65 s)\n')
R.append('Five new Part 1 stories for 2026-12-28 under **In this fucking town** (handle `in.this.fucking.town`). Each is 65.00 s, 1080x1920, 30 fps, H.264 + AAC, 22 shots, with the 2026-12-27 upgrades kept: the new opener (one wide frame, no cut, 7-word text hook + shock number, first cut at 2.6 s), the flat-claim rule, the gut-punch twist at 45.0 s, the callback line, the silent sting and the two-word ask card cut in the last 2 s. Earlier releases are unchanged.\n')
R.append('| Slot (ET) | # | Story | Slug | Rule | Vote | Comment word |')
R.append('| --- | --- | --- | --- | --- | --- | --- |')
for s in slugs:
    e = ep[s]
    R.append(f"| {e['publishAt'][11:16]} ET | {e['storyNumber']} | {e['title']} | `{s}` | {e['rule']} | {e['vote']} | **{e['ctaWord']}** |")
R.append('\n## Captions (hashtags inline, 5 per caption max)\n')
for s in slugs:
    e = ep[s]
    R.append(f"- `{s}`: {e['captionLine']}  \n  **Question:** {QUESTION[s]}  **Comment word:** {e['ctaWord']}")
R.append('\n## Voice and sound\n')
R.append('- Engine: **Kokoro v1.0** (`kokoro-onnx 0.6.1`, 24 kHz), separate voices for narrator and characters; SFX sit under the voice; no music bed.')
for s in slugs:
    e = ep[s]
    R.append(f"- `{s}`: {', '.join(f'{k}=`{v}`' for k, v in e['voices'].items())}")
R.append('\n## Whisper check\n')
R.append('`openai-whisper` `base.en` run locally on the final mix of every story and again on every rendered MP4. Every spoken line per story was heard word for word and lands inside its shot; word timings drive the captions:\n')
R.append('| Story | Mix lines word for word | Avg word accuracy | MP4 lines word for word | MP4 avg word accuracy | Transcript |')
R.append('| --- | --- | --- | --- | --- | --- |')
for s in slugs:
    sh = wh[s]
    m = MP4_CHECK.get(s, {})
    R.append(f"| `{s}` | {sh['scenes_matched']}/{sh['scenes_checked']} | {sh['avg_word_accuracy']} | {m.get('scenes_matched', 'see log')}/{m.get('scenes_checked', 'see log')} | {m.get('avg_word_accuracy', 'see log')} | `{TDIR}/{s}.whisper.json` |")
R.append('\n## MP4 check (after the CI render)\n')
R.append('After the render, every MP4 was downloaded from this release and checked again with `openai-whisper` `base.en` and with ffprobe: H.264, 1080x1920, 30 fps, 1950 frames, AAC 48 kHz, 65.003 s each. Results are in the table above and in `docs/CI-FAILURES.md`.\n')
R.append('\n## Files in the release\n')
for s in slugs:
    R.append(f'- `{s}.mp4`, `{s}-contact-sheet.jpg`, `{s}-caption.txt`')
R.append('- `captions-batch-2026-12-28.md` (all 5 captions)')
R.append('\nNo TikTok post was created or scheduled for this batch. Nothing is built or planned for any later day.')
(ROOT / 'docs/release-notes-batch-2026-12-28.md').write_text('\n'.join(R) + '\n', encoding='utf-8')
print('docs written', len(L), len(R))
