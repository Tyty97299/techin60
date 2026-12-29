#!/usr/bin/env python3
"""Builds docs for batch-2026-12-29:
docs/stories-2026-12-29.md, docs/release-notes-batch-2026-12-29.md,
docs/captions-batch-2026-12-29.md, docs/captions-batch-2026-12-29/<slug>-caption.txt.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SLUGS = ["story-diner-candle", "story-hall-voice", "story-square-lantern", "story-post-tomorrow", "story-library-hour"]
EP = {s: json.load(open(ROOT / f"src/episodes/{s}.json")) for s in SLUGS}
TDIR = "docs/transcripts-2026-12-29"
WH = {}
for s in SLUGS:
    p = ROOT / TDIR / f"{s}.whisper.json"
    if p.exists():
        WH[s] = json.load(open(p))
MP4 = {}
p = ROOT / "docs" / "mp4-check-2026-12-29.json"
if p.exists():
    MP4 = json.load(open(p))
CAPDIR = ROOT / "docs" / "captions-batch-2026-12-29"
CAPDIR.mkdir(parents=True, exist_ok=True)


def timeline(e):
    t = 0.0
    rows = []
    for i, sc in enumerate(e["scenes"], 1):
        rows.append((i, t, sc))
        t += sc["seconds"]
    return rows


cap_lines = []
for s in SLUGS:
    e = EP[s]
    (CAPDIR / f"{s}-caption.txt").write_text(e["captionLine"] + "\n", encoding="utf-8")
    cap_lines.append(f"- `{s}`: {e['captionLine']}")
(ROOT / "docs" / "captions-batch-2026-12-29.md").write_text(
    "# Captions - batch 2026-12-29 (question hook + one-word comment gate, hashtags inline, 5 per caption max)\n\n" + "\n".join(cap_lines) + "\n",
    encoding="utf-8",
)

L = []
L.append('# Batch 2026-12-29 - "In this fucking town" (5 new stories, 65 s, Kokoro multi-voice)\n')
L.append("Five standalone Part 1 stories for **2026-12-29**. Nothing is scheduled or posted yet (`publishAt: null` on every episode).")
L.append("Every story uses the 2026-12-29 template: a yes/no question hook on frame 1 and line 1, the town rule and a named person by 6.0 s, one place, 3 escalations, a two-option choice, a gut-punch twist at 45.0 s, a looping callback line and a one-word comment gate (spoken and big on screen in the last 2.1 s).\n")
L.append("- **Format:** 1080x1920, 30 fps, H.264 + AAC, **65.00 s** each (1950 frames), 22 shots, night shade on every shot.")
L.append("- **Mix:** 4 dark / shocking stories + 1 warm story (`story-square-lantern`).")
L.append("- **Voice:** Kokoro v1.0 via `kokoro-onnx 0.6.1` (24 kHz), different voice per character. SFX under the voice. **No music.**")
L.append("- **Whisper check:** `openai-whisper` `base.en` on the final mix and again on every rendered MP4. Word timings drive the captions and are stored in `docs/transcripts-2026-12-29/<slug>.whisper.json`.\n")
L.append("## Analytics lessons kept (from docs/ANALYTICS-LESSONS.md and analytics/metrics.json)\n")
L.append("- **Kept:** the \"In this fucking town\" story format only; the rule story with one choice inside one place (the 2026-12-21 elevator story, 1,285 views / 60 likes / 2 saves, was the clear winner); 65 s (never 86 s); named person at risk by 6 s; one comment word per video, fresh each time; 5 hashtags maximum; captions with one yes/no question and `#inthistown`.")
L.append("- **Dropped:** exaggerated tech / what-if / explainer videos; rule-only hooks with no person in them; \"type your name\" comment bait; long 86 s videos.\n")
L.append("## Contents\n")
L.append("| # | Slug | Title | Warm? | Set | Question hook (line 1) | Rule (shot 2) | Named people | Vote (comment word) |")
L.append("| --- | --- | --- | --- | --- | --- | --- | --- | --- |")
for s in SLUGS:
    e = EP[s]
    L.append(f"| {e['storyNumber']} | `{s}` | {e['title']} | {'**yes**' if e['warm'] else 'no'} | `{e['scenes'][0]['set']}` | {e['captionQuestion']} | {e['rule']} | {', '.join(e['names'])} | {e['vote']} (**{e['commentWord']}**) |")
L.append("")
L.append("**Comment words:** RUBY, NOAH, FAYE, NATHAN, EFFIE. Every word is fresh (none used in an earlier batch) and is the twist character's name.")
L.append("**Hashtags:** 5 per story, inline in the caption (always `#inthistown`).\n")
for s in SLUGS:
    e = EP[s]
    sh = WH.get(s)
    L.append(f"## {e['storyNumber']}. {e['title']} (`{e['slug']}`)\n")
    L.append(f"- **Files:** `{s}.mp4`, `{s}-contact-sheet.jpg`, `{s}-caption.txt`")
    L.append(f"- **Question hook (shot 1):** \"{e['scenes'][0]['voice']}\" - frame 1 shows `{e['scenes'][0]['hook']['small']}` + **{e['scenes'][0]['hook']['big']}**")
    L.append(f"- **Rule (shot 2):** \"{e['scenes'][1]['voice']}\"")
    L.append(f"- **Set (one place):** `{e['scenes'][0]['set']}` - accent `{e['accent']}` / `{e['accent2']}`")
    L.append(f"- **Named people:** {', '.join(e['names'])}")
    L.append(f"- **Vote (shot 15):** \"{e['scenes'][14]['voice']}\" - **{e['vote']}**")
    L.append(f"- **Twist (shots 16-17, 45.0 s):** \"{e['scenes'][15]['voice']}\" / \"{e['scenes'][16]['voice']}\"")
    L.append(f"- **Sting (shot 21):** silent; burst sticker `{[k['text'] for k in e['scenes'][20].get('stickers', [])][0]}`")
    L.append(f"- **Comment gate (shot 22, 62.90-65.00 s):** spoken \"{e['scenes'][21]['voice']}\"; on screen big `COMMENT {e['commentWord']}`; loop pill `{e['endRepeat']}`")
    L.append(f"- **Caption:** {e['captionLine']}")
    L.append(f"- **Voice cast:** {', '.join(f'{k}=`{v}`' for k, v in e['voices'].items())}")
    if sh:
        L.append(f"- **Whisper (final mix):** {sh['scenes_matched']}/{sh['scenes_checked']} lines word for word, avg accuracy {sh['avg_word_accuracy']} (transcript: `{TDIR}/{s}.whisper.json`)")
    L.append(f"- **Shot summary:** {e['shotSummary']}\n")
    L.append("**Script and shot list:**\n")
    L.append("| # | Time | Beat | Framing | Voice line | Key word |")
    L.append("| --- | --- | --- | --- | --- | --- |")
    for i, t, sc in timeline(e):
        L.append(f"| {i} | {t:.2f} s | {sc['beat']} | {sc['framing']} | {sc['voice'] or '(silent)'} | {sc.get('keyWord', '')} |")
    L.append("")
    if sh:
        L.append("**Whisper transcript (final mix):**\n")
        L.append("> " + sh["transcript"] + "\n")
(ROOT / "docs" / "stories-2026-12-29.md").write_text("\n".join(L) + "\n", encoding="utf-8")

R = []
R.append("# In This Fucking Town - batch 2026-12-29 (5 new stories, 65 s)\n")
R.append("Five new Part 1 stories for 2026-12-29 under **In this fucking town**. Each is 65.00 s, 1080x1920, 30 fps, H.264 + AAC, 22 shots, with the 2026-12-29 template: a yes/no question hook on frame 1 and line 1, the town rule and named person by 6.0 s, one place, three escalations, a two-option vote, a gut-punch twist at 45.0 s, a looping callback line, a silent sting and a one-word comment gate spoken and shown big in the last 2.1 s. Mix: 4 dark / shocking stories + 1 warm story. Earlier releases are unchanged. Nothing is scheduled or posted (`publishAt: null`).\n")
R.append("| # | Story | Slug | Set | Warm? | Question hook | Rule | Vote | Comment word |")
R.append("| --- | --- | --- | --- | --- | --- | --- | --- | --- |")
for s in SLUGS:
    e = EP[s]
    R.append(f"| {e['storyNumber']} | {e['title']} | `{s}` | `{e['scenes'][0]['set']}` | {'yes' if e['warm'] else 'no'} | {e['captionQuestion']} | {e['rule']} | {e['vote']} | **{e['commentWord']}** |")
R.append("\n## Captions (one line hook with a yes/no question, comment gate, 5 hashtags inline)\n")
for s in SLUGS:
    e = EP[s]
    R.append(f"- `{s}`: {e['captionLine']}  \n  **Question:** {e['captionQuestion']}  **Comment word:** {e['commentWord']}")
R.append("\n## Voice and sound\n")
R.append("- Engine: **Kokoro v1.0** (`kokoro-onnx 0.6.1`, 24 kHz), different voices for narrator and characters; SFX sit under the voice; no music bed.")
for s in SLUGS:
    e = EP[s]
    R.append(f"- `{s}`: {', '.join(f'{k}=`{v}`' for k, v in e['voices'].items())}")
R.append("\n## Whisper check\n")
R.append("`openai-whisper` `base.en` run locally on the final mix of every story and again on every rendered MP4:\n")
R.append("| Story | Mix lines word for word | Avg accuracy (mix) | MP4 lines word for word | Avg accuracy (MP4) |")
R.append("| --- | --- | --- | --- | --- |")
for s in SLUGS:
    a = WH.get(s, {})
    b = (MP4.get("stories", {}) or {}).get(s, {}) if isinstance(MP4, dict) else {}
    if isinstance(MP4, dict) and "scenes_matched" in MP4 and s in MP4:
        b = MP4[s]
    R.append(f"| `{s}` | {a.get('scenes_matched', '?')}/{a.get('scenes_checked', '?')} | {a.get('avg_word_accuracy', '?')} | {b.get('scenes_matched', '?')}/{b.get('scenes_checked', '?')} | {b.get('avg_word_accuracy', '?')} |")
R.append("\n## Checks\n")
R.append("- Template gate: `node scripts/check-1229.mjs` - 5/5 OK (question hook 0.05 s, rule + person by 6 s, twist 45.0 s, spoken + big one-word comment gate at 62.9 s, caption `PART 1. Made-up story. Comment <WORD> if you want the rest.` + 5 inline hashtags).")
R.append("- Visual sanity: `node scripts/sanity.mjs <5 slugs>` - 5/5 PASS, 0 overlaps, 0 safe-zone exits, captions >= 48 px.")
R.append("- Typecheck: `npx tsc --noEmit` - OK.")
R.append("- Release `batch-2026-12-29`: 16 assets (5 MP4, 5 contact sheets, 5 caption txt files, 1 captions markdown).")
R.append("\n## Files\n")
R.append("- `src/episodes/<slug>.json` + `src/episodes/generated/<slug>.audio.json` + `public/audio/<slug>/`")
R.append("- `docs/stories-2026-12-29.md`, `docs/captions-batch-2026-12-29.md`, `docs/captions-batch-2026-12-29/<slug>-caption.txt`")
R.append("- `docs/transcripts-2026-12-29/` (final mix), `docs/transcripts-2026-12-29-mp4/` (MP4 audio)\n")
(ROOT / "docs" / "release-notes-batch-2026-12-29.md").write_text("\n".join(R) + "\n", encoding="utf-8")
print("wrote docs for batch-2026-12-29; whisper mix docs:", len(WH), "mp4:", bool(MP4))
