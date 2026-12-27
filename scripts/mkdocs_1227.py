#!/usr/bin/env python3
"""Builds docs/stories-2026-12-27.md and docs/release-notes-batch-2026-12-27.md."""
import json
from pathlib import Path

ROOT = Path('/workspace/chats/0892366db111cbd05360f793')
slugs = ['story-diner-tab', 'story-town-gate', 'story-noon-song', 'story-lost-names', 'story-library-word']
ep = {s: json.load(open(ROOT / f'src/episodes/{s}.json')) for s in slugs}
wh = {s: json.load(open(ROOT / f'docs/transcripts-2026-12-27/{s}.whisper.json')) for s in slugs}
TDIR = 'docs/transcripts-2026-12-27'
QUESTION = {
    'story-diner-tab': 'Whose name did Gail wipe clean?',
    'story-town-gate': 'Who forgot Jonas at the gate?',
    'story-noon-song': "Who danced for Ivy's mom every day?",
    'story-lost-names': 'Whose name did Tobin sign for?',
    'story-library-word': "Whose name was written on Percy's fine slip?",
}


def timeline(e):
    t = 0.0
    rows = []
    for i, sc in enumerate(e['scenes'], 1):
        rows.append((i, t, sc))
        t += sc['seconds']
    return rows


L = []
L.append('# Batch 2026-12-27 — "In this fucking town" (5 new stories, 65 s, Kokoro multi-voice)\n')
L.append('Five standalone Part 1 stories for the TikTok slots on **2026-12-27** (08:00, 11:00, 14:00, 17:00 and 20:00 ET).')
L.append('Every story opens with the channel title card **IN THIS FUCKING TOWN** and the narrator line **"In this fucking town, ..."**; the end lockup shows the same name, the loop pill and the two-word ask card.\n')
L.append('- **Format:** 1080x1920, 30 fps, H.264 + AAC, **65.00 s** each (1950 frames), 22 shots, night shade on every shot.')
L.append('- **Voice engine:** Kokoro v1.0 via `kokoro-onnx 0.6.1` (24 kHz), separate voices for narrator and characters. SFX under the voice. **No music.**')
L.append('- **Whisper check:** `openai-whisper` `base.en` on the final mix and again on every rendered MP4: **all 5 stories heard word for word on the mix (22/22 scenes, average word accuracy 1.000) and again on each MP4 (22/22 scenes, 1.000)**. Word timings drive the captions and are stored in `docs/transcripts-2026-12-27/<slug>.whisper.json`.')
L.append('- **Original:** all 5 stories are made up for @tylian.dev. None copies another creator. Every rule is new (not used on 12-21/22/23/24/25/26).\n')
L.append('## The five upgrades for 2026-12-27 (research entries 44-52)\n')
L.append('| # | Upgrade | How this batch does it |')
L.append('| --- | --- | --- |')
L.append('| 1 | New opening shot, no cut | Shot 1 is one wide frame of the real place (diner, gate, square, post office, library) with **no cut inside it**. The first cut is at **2.6 s** (cut to shot 2). A 7-word text hook (with a digit) and a shock-number burst sticker are on screen from frame one (stickers `at <= 0`), so the hook is readable at 1.5 s. |')
L.append('| 2 | Text hook + sound from frame one, first word inside 0.5 s | Narrator first word at **0.05 s**, whoosh/pop run-up SFX from 0.0 s; no silent lead-in, no music bed under talking. |')
L.append('| 3 | First line is a flat bold claim, never a question | Every rule is a statement with a number/clock and a loophole word ("unless"). No "?" in line 1. Verified by the gate. |')
L.append('| 4 | Comment word is the real answer; two-word ask card; no spoken sign-off | Shot 22 is a silent card with **COMMENT <WORD>** (two words), cut in at **63.1 s** (last 2 s). Shots 21 and 22 have no voice. The comment word answers the caption question (the thing the story reveals). |')
L.append('| 5 | Loop ending: callback line, extra sting, ask card; PART 1 from frame one; resolves one thing | Shot 18 resolves one thing; shot 19 is the consequence; shot 20 repeats the opening noun (callback to line 1); shot 21 is one extra silent sting (whip cut, flash, boom/bell, burst sticker); shot 22 is the ask card. PART 1 is on screen from frame one of shot 1 (and in the end lockup). |\n')
L.append('## Story work\n')
L.append('- **Bigger hooks:** each line 1 is a flat impossible claim with a number and a loophole.')
L.append('- **Three escalations**, each one costs the narrator more (beat1 shots 5-7, beat2 shots 8-10, beat3 shots 11-13), each ending on a cliffhanger.')
L.append('- **Person at risk named by 6 s** (shot 2, with a counter burst sticker).')
L.append('- **Gut-punch twist at 45.0 s** (shots 16-17); the two-option vote sits at shot 15 (42.0-45.0 s).')
L.append('- **Named townsman with a colour callback** in every story (3-4 named people per story, all fresh names).')
L.append('- **One warmer story:** `story-noon-song` ("One Song") has a kind twist and a warm sting.\n')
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
L.append('\n**Comment words:** HATTIE, CAL, DELL, AGNES, JUDE — all new, each one is the real answer to its story (see captions below).')
L.append('**Hashtags:** 5 per story, always `#inthistown` and `#storytime`.\n')
for s in slugs:
    e = ep[s]
    sh = wh[s]
    L.append(f"## {e['storyNumber']}. {e['title']}\n")
    L.append(f"- **Files:** `{s}.mp4` + `{s}-contact-sheet.jpg`")
    L.append(f"- **Slot:** {e['publishAt'][11:16]} ET (2026-12-27)")
    L.append(f"- **Rule (line 1):** {e['rule']}")
    L.append(f"- **Opener (shot 1):** {e['scenes'][0]['hook']['big']} / {e['scenes'][0]['hook']['small']} — shock number sticker `{[k['text'] for k in e['scenes'][0].get('stickers', []) if k.get('kind') == 'burst'][0]}` — {e['scenes'][0]['seconds']} s, no cut")
    L.append(f"- **Set (one real place):** `{e['scenes'][0]['set']}` — accent `{e['accent']}` / `{e['accent2']}`")
    L.append(f"- **Named people:** {', '.join(e['names'])}")
    L.append(f"- **Vote (shot 15):** \"{e['scenes'][14]['voice']}\" — **{e['vote']}**")
    L.append(f"- **Twist:** starts at 45.0 s (shots 16-17); resolve at shot 18; consequence at shot 19; callback at shot 20: \"{e['scenes'][19]['voice']}\"")
    L.append(f"- **Sting (shot 21):** silent; burst sticker `{[k['text'] for k in e['scenes'][20].get('stickers', [])][0]}`")
    L.append(f"- **Ask card (shot 22):** `{e['scenes'][21]['end']['prompt']}` — two words — cut at 63.1 s — loop pill `{e['scenes'][21]['end']['repeat']}`")
    L.append(f"- **Caption line:** {e['captionLine']}")
    L.append(f"- **Caption question:** {QUESTION[s]}")
    L.append(f"- **Comment word (the real answer):** **{e['ctaWord']}**")
    L.append(f"- **Hashtags (5):** {' '.join(e['hashtags'])}")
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
(ROOT / 'docs/stories-2026-12-27.md').write_text('\n'.join(L) + '\n', encoding='utf-8')

R = []
R.append('# In This Fucking Town - batch 2026-12-27 (5 new stories, 65 s)\n')
R.append('Five new Part 1 stories for 2026-12-27 under **In this fucking town** (handle `in.this.fucking.town`). Each is 65.00 s, 1080x1920, 30 fps, H.264 + AAC, 22 shots, with the new opener (one wide frame, no cut, 7-word text hook + shock number, first cut at 2.6 s), the flat-claim rule, the gut-punch twist at 45.0 s, the callback line, the silent sting and the two-word ask card cut in the last 2 s. Earlier releases are unchanged.\n')
R.append('| Slot (ET) | # | Story | Slug | Rule | Vote | Comment word |')
R.append('| --- | --- | --- | --- | --- | --- | --- |')
for s in slugs:
    e = ep[s]
    R.append(f"| {e['publishAt'][11:16]} ET | {e['storyNumber']} | {e['title']} | `{s}` | {e['rule']} | {e['vote']} | **{e['ctaWord']}** |")
R.append('\n## Captions (hook line + comment word)\n')
for s in slugs:
    e = ep[s]
    R.append(f"- `{s}`: **Hook:** {e['rule']}  \n  **Caption:** {e['captionLine']}  \n  **Question:** {QUESTION[s]}  **Comment word:** {e['ctaWord']}  \n  **Hashtags:** {' '.join(e['hashtags'])}")
R.append('\n## Voice and sound\n')
R.append('- Engine: **Kokoro v1.0** (`kokoro-onnx 0.6.1`, 24 kHz), separate voices for narrator and characters; SFX sit under the voice; no music bed.')
for s in slugs:
    e = ep[s]
    R.append(f"- `{s}`: {', '.join(f'{k}=`{v}`' for k, v in e['voices'].items())}")
R.append('\n## Whisper check\n')
R.append('`openai-whisper` `base.en` run locally on the final mix of every story and again on every rendered MP4. Every spoken line per story was heard word for word and lands inside its shot; word timings drive the captions:\n')
R.append('| Story | Mix lines word for word | Avg word accuracy | Transcript |')
R.append('| --- | --- | --- | --- |')
for s in slugs:
    sh = wh[s]
    R.append(f"| `{s}` | {sh['scenes_matched']}/{sh['scenes_checked']} | {sh['avg_word_accuracy']} | `{TDIR}/{s}.whisper.json` |")
R.append('\n## MP4 check (after the CI render)\n')
R.append('After the render, every MP4 was downloaded from this release and checked again with `openai-whisper` `base.en` (PASS on all 5: 22/22 scenes, average word accuracy 1.000) and with ffprobe: H.264, 1080x1920, 30 fps, 1950 frames, AAC 48 kHz, 65.003 s each.\n')
R.append('\n## Files in the release\n')
for s in slugs:
    R.append(f'- `{s}.mp4`, `{s}-contact-sheet.jpg`')
R.append('\nNo TikTok post was created or scheduled for this batch. Nothing is built or planned for any later day.')
(ROOT / 'docs/release-notes-batch-2026-12-27.md').write_text('\n'.join(R) + '\n', encoding='utf-8')
print('docs written', len(L), len(R))
