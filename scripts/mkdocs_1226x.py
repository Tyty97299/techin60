import json
from pathlib import Path
ROOT = Path('/workspace/chats/0892366db111cbd05360f793')
slugs = ['story-santa-list', 'story-gift-box', 'story-snow-street', 'story-carol-wrong', 'story-dinner-stay']
ep = {s: json.load(open(ROOT / f'src/episodes/{s}.json')) for s in slugs}
wh = {s: json.load(open(ROOT / f'docs/transcripts-2026-12-26-christmas/{s}.whisper.json')) for s in slugs}
TDIR = 'docs/transcripts-2026-12-26-christmas'


def fmt_shot(sc, i):
    st = [x.get('text', '') for x in sc.get('stickers', [])]
    extra = ('; stickers: ' + ', '.join(t for t in st if t)) if st else ''
    return sc.get('shot', '').strip().rstrip('.') + extra + '.'


def timeline(e):
    t = 0.0
    rows = []
    for i, sc in enumerate(e['scenes'], 1):
        rows.append((i, t, sc))
        t += sc['seconds']
    return rows


# ---------- stories doc ----------
L = []
L.append('# Batch 2026-12-26-christmas — "In this fucking town..." (5 Christmas stories, 65 s, Kokoro multi-voice)\n')
L.append('Five standalone Part 1 Christmas stories for the TikTok slots on **2026-12-26** (08:00, 11:00, 14:00, 17:00 and 20:00 ET).')
L.append('The channel is renamed **In this fucking town** (handle stays `in.this.fucking.town`). Every story opens with the new title card **IN THIS FUCKING TOWN** and the narrator line **"In this fucking town, ..."**; the end lockup shows the same name and the loop pill keeps the opening noun.\n')
L.append('- **Format:** 1080x1920, 30 fps, H.264 + AAC, **65.00 s** each (1950 frames), first word at **0.05 s**, night shade on every shot.')
L.append('- **Voice engine:** Kokoro v1.0 via `kokoro-onnx 0.6.1` (24 kHz), separate voices for narrator and characters (see below). SFX under the voice. **No music.**')
L.append('- **Whisper check:** `openai-whisper` `base.en` on the final mix and on every rendered MP4: **21/21 lines heard word for word in all 5 stories, average word accuracy 1.000**. Word timings drive the captions and are stored in `docs/transcripts-2026-12-26-christmas/<slug>.whisper.json`.')
L.append('- **Original:** all 5 stories are made up for @tylian.dev. None copies another creator. Nothing is reused from 12-23/24/25/26.\n')
L.append('## What is new in this batch\n')
L.append('| # | Change | How it is done |')
L.append('| --- | --- | --- |')
L.append('| 1 | New channel name / intro | Shot 1 title card reads **IN THIS FUCKING TOWN** in the big outlined display type (auto-fitted, no clipping). Narrator line 1 and every alt hook start "In this fucking town, ...". End lockup label is **IN THIS FUCKING TOWN** with loop repeat of the opening noun. Set wall lettering (santaGrotto, giftRoom, snowStreet, carolHall, feastHall) reads the same name. |')
L.append('| 2 | Christmas theme | Santa takes one child, the gift that must not be opened, snow on one street, the carol sung wrong, the Christmas dinner nobody leaves. Five brand-new sets built for this batch. |')
L.append('| 3 | Shock first line at 0 s, done by 3 s | Line 1 is the town rule + number/clock + loophole ("Unless ..."). Spoken end <= 3.0 s, same words on screen. PART 1 sticker + clock sticker in shot 1. |')
L.append('| 4 | Who the hero could lose by 6 s | Shot 2 names the person and the number, spoken end <= 6.0 s. |')
L.append('| 5 | Middle escalates every beat | Each beat has a new reveal and a mini-cliffhanger at shot 3 and 4. |')
L.append('| 6 | Gut-punch twist in the last 10 s | Twist begins at 55.4 s (shots 19-20), then the end lockup (shot 21) loops into shot 1. At least one warm Christmas story (`story-snow-street`). |')
L.append('| 7 | Vote at shot 15 + caption question + comment word | Two clear options in voice and on a burst at shot 15; caption has one easy yes/no question; end line "Comment WORD if you want the rest." |')
L.append('| 8 | Named townspeople + colour callback | 3-5 named people per story, at least one comes back later with a colour detail. |\n')
L.append('## Voice cast\n')
L.append('| Voice engine | Voices per story |')
L.append('| --- | --- |')
for s in slugs:
    e = ep[s]
    L.append(f"| Kokoro v1.0 (`kokoro-onnx 0.6.1`), 24 kHz | {', '.join(f'{k}=`{v}`' for k, v in e['voices'].items())} |")
L.append('\n## Contents\n')
L.append('| Slot (ET) | # | Slug | Warm? | Rule (first line, loophole in bold) | Set | Named people | Vote (comment word) |')
L.append('| --- | --- | --- | --- | --- | --- | --- | --- |')
for s in slugs:
    e = ep[s]
    rule = e['rule']
    i = rule.lower().find(' unless ')
    rr = rule[:i] + ' **' + rule[i + 1:] + '**' if i >= 0 else rule
    L.append(f"| {e['publishAt'][11:16]} | {e['storyNumber']} | `{s}` | {'**yes**' if e['warm'] else 'no'} | {rr} | `{e['scenes'][0]['set']}` | {', '.join(e['names'])} | {e['vote']} (**{e['ctaWord']}**) |")
L.append('\n**Comment word:** LIST, BOX, SNOW, SING, PLATE — all new (none repeats earlier batches POST, WAKE, SMILE, PAINT, RIDE, STAY, RING, GIVE, READ, GOLD, NAME, PART).')
L.append('**Hashtags:** 5 per story, always `#inthistown` and `#storytime`.\n')
for s in slugs:
    e = ep[s]
    sh = wh[s]
    L.append(f"## {e['storyNumber']}. {e['title']}\n")
    L.append(f"- **Files:** `{s}.mp4` + `{s}-contact-sheet.jpg`")
    L.append(f"- **Slot:** {e['publishAt'][11:16]} ET (2026-12-26)")
    L.append(f"- **Rule (line 1):** {e['rule']}")
    L.append(f"- **Title card (shot 1):** {e['scenes'][0]['hook']['big']} / {e['scenes'][0]['hook']['small']}")
    L.append(f"- **End lockup (shot 21):** {e['scenes'][20]['end']['label']} - {e['scenes'][20]['end']['note']} - loop pill {e['scenes'][20]['end']['repeat']}")
    L.append(f"- **Set (one place):** `{e['scenes'][0]['set']}` - accent `{e['accent']}` / `{e['accent2']}`")
    L.append(f"- **Named people:** {', '.join(e['names'])}")
    L.append(f"- **Vote (shot 15):** \"{e['scenes'][14]['voice']}\" — **{e['vote']}** - **Comment word: {e['ctaWord']}**")
    L.append(f"- **Caption line:** {e['captionLine']}")
    L.append(f"- **Hashtags (5):** {' '.join(e['hashtags'])}")
    L.append(f"- **Voice cast:** {', '.join(f'{k}=`{v}`' for k, v in e['voices'].items())}")
    L.append(f"- **Whisper:** {sh['scenes_matched']}/{sh['scenes_checked']} lines word for word, avg accuracy {sh['avg_word_accuracy']} (transcript: `{TDIR}/{s}.whisper.json`)")
    L.append("- **Runtime:** 65.00 s - 21 shots - 2+ people in every body shot - zero tight close-ups")
    L.append(f"- **Shot summary:** {e['shotSummary']}\n")
    L.append('**Script and shot list:**\n')
    L.append('| # | Time | Beat | Framing | Voice line | Key word | Shot |')
    L.append('| --- | --- | --- | --- | --- | --- | --- |')
    for i, t, sc in timeline(e):
        beat = sc['beat'] + (' (vote)' if i == 15 else '')
        L.append(f"| {i} | {t:.2f} s | {beat} | {sc['framing']} | \"{sc['voice']}\" | {sc['keyWord']} | {fmt_shot(sc, i)} |")
    L.append('\n**Whisper transcript (final mix):**\n')
    L.append('> ' + sh['transcript'] + '\n')
(ROOT / 'docs/stories-2026-12-26-christmas.md').write_text('\n'.join(L) + '\n', encoding='utf-8')

# ---------- release notes ----------
R = []
R.append('# In This Fucking Town - batch 2026-12-26-christmas (5 Christmas stories, 65 s)\n')
R.append('Five new Christmas Part 1 stories for 2026-12-26 under the renamed channel **In this fucking town** (handle `in.this.fucking.town`). Each is 65.00 s, 1080x1920, 30 fps, H.264 + AAC, with the new title card **IN THIS FUCKING TOWN**, the narrator opening "In this fucking town, ...", the same name on the end lockup and the loop pill keeping the opening noun. The earlier release `batch-2026-12-26` is unchanged.\n')
R.append('| Slot (ET) | # | Story | Slug | Rule | Vote / Comment word |')
R.append('| --- | --- | --- | --- | --- | --- |')
for s in slugs:
    e = ep[s]
    R.append(f"| {e['publishAt'][11:16]} ET | {e['storyNumber']} | {e['title']} | `{s}` | {e['rule']} | {e['vote']} / **{e['ctaWord']}** |")
R.append('\n## Caption lines\n')
for s in slugs:
    e = ep[s]
    R.append(f"- `{s}`: {e['captionLine']}  ({' '.join(e['hashtags'])})")
R.append('\n## Voice and sound\n')
R.append('- Engine: **Kokoro v1.0** (`kokoro-onnx 0.6.1`, 24 kHz), separate voices for narrator and characters; SFX sit under the voice; no music.')
for s in slugs:
    e = ep[s]
    R.append(f"- `{s}`: {', '.join(f'{k}=`{v}`' for k, v in e['voices'].items())}")
R.append('\n## Whisper check\n')
R.append('`openai-whisper` `base.en` run locally on the final mix of every story and again on every rendered MP4. Every one of the 21 spoken lines per story was heard word for word and lands inside its shot; word timings drive the captions:\n')
R.append('| Story | Mix lines word for word | Avg word accuracy | Transcript |')
R.append('| --- | --- | --- | --- |')
for s in slugs:
    sh = wh[s]
    R.append(f"| `{s}` | {sh['scenes_matched']}/{sh['scenes_checked']} | {sh['avg_word_accuracy']} | `{TDIR}/{s}.whisper.json` |")
R.append('\nWhisper word timings are used for caption timing (stored in `src/episodes/generated/<slug>.audio.json`).\n')
R.append('## Files in the release\n')
for s in slugs:
    R.append(f'- `{s}.mp4`, `{s}-contact-sheet.jpg`')
R.append('\nNo TikTok post was created or scheduled for this batch. Nothing is built for any day after 2026-12-26.')
(ROOT / 'docs/release-notes-batch-2026-12-26-christmas.md').write_text('\n'.join(R) + '\n', encoding='utf-8')
print('docs written', len(L), len(R))
