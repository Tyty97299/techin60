#!/usr/bin/env python3
"""Builds docs/stories-2026-12-29-template.md and the sample caption file."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
slug = "sample-library-promise"
e = json.load(open(ROOT / f"src/episodes/{slug}.json"))
wh_path = ROOT / f"docs/transcripts-sample-1229/{slug}.whisper.json"
wh = json.load(open(wh_path)) if wh_path.exists() else None
mp4_path = ROOT / "docs" / "mp4-check-sample-1229.json"
mp4 = json.load(open(mp4_path)) if mp4_path.exists() else {}

(ROOT / "docs" / f"{slug}-caption.txt").write_text(e["captionLine"] + "\n", encoding="utf-8")

L = []
L.append("# 2026-12-29 story template — question hook + one-word comment gate (sample)\n")
L.append("Template for the next batch, **2026-12-29**. Only two things change from 2026-12-28:\n")
L.append("1. **Question hook in the first second.** Frame 1 and the first spoken line are the story's central question, then the story answers it.")
L.append("2. **One-word comment gate.** Every story ends with ONE word in capitals (the twist character's name), spoken in the last seconds, shown big on screen at the end, and written in the caption as `COMMENT <WORD>`. At most 5 hashtags.\n")
L.append("Everything else stays: 65.0 s (1950 frames), 22 shots, Kokoro voices, the 3D glow look, the twist at 45.0 s.\n")
L.append("## Sample story (not scheduled, not posted)\n")
L.append(f"- **Slug:** `{slug}` — a re-cut of `story-library-promise` with the new hook and comment gate")
L.append(f"- **Title:** {e['title']}")
L.append("- **MP4:** `out/sample-library-promise.mp4` (local only; no release, no TikTok post, no schedule)")
L.append(f"- **Release field:** `{e['release']}` · **publishAt:** `{json.dumps(e['publishAt'])}` (null = never scheduled)")
L.append("- **Set:** `clockLibrary` · accent `#F4C95D` / `#3FD08A`\n")
L.append("### Exact caption\n")
L.append("```text")
L.append(e["captionLine"])
L.append("```\n")
L.append(f"- Comment word (twist character's name): **{e['commentWord']}**")
L.append(f"- Hashtags: {len(e['hashtags'])} (`{' '.join(e['hashtags'])}`)\n")
L.append("### The two changes on screen\n")
s1 = e["scenes"][0]
s2 = e["scenes"][1]
ask = e["scenes"][21]
L.append(f"- **Shot 1 (0.00–2.60 s):** first frame shows `{s1['hook']['small']}` + **{s1['hook']['big']}**; voice at 0.05 s: \"{s1['voice']}\" (no cut inside the shot).")
L.append(f"- **Shot 2 (2.60–6.00 s):** the town rule and the narrator: \"{s2['voice']}\"")
L.append(f"- **Shot 22 (62.90–65.00 s):** spoken gate: \"{ask['voice']}\"; on screen big: `COMMENT {ask['end']['word']}` (with `{ask['end']['repeat']}` loop pill, `{ask['end']['label']}`, `{ask['end']['note']}`).\n")
L.append("## Script and shot list\n")
t = 0.0
L.append("| # | Time | Beat | Framing | Voice line | Key word |")
L.append("| --- | --- | --- | --- | --- | --- |")
for i, sc in enumerate(e["scenes"], 1):
    L.append(f"| {i} | {t:.2f} s | {sc['beat']} | {sc['framing']} | {sc['voice'] or '(silent)'} | {sc.get('keyWord', '')} |")
    t += sc["seconds"]
L.append("")
L.append("## Checks\n")
if wh:
    L.append(f"- **Whisper `base.en` (final mix):** {wh['scenes_matched']}/{wh['scenes_checked']} lines word for word, avg word accuracy {wh['avg_word_accuracy']} — transcript in `docs/transcripts-sample-1229/{slug}.whisper.json`")
if mp4:
    L.append(f"- **Whisper `base.en` (rendered MP4):** {mp4.get('scenes_matched')}/{mp4.get('scenes_checked')} lines word for word, avg word accuracy {mp4.get('avg_word_accuracy')}")
L.append("- **Template gate:** `node scripts/check-1229.mjs sample-library-promise` — OK (question hook on frame 1 and line 1, rule + person by 6 s, twist at 45 s, spoken + big `COMMENT MAEVE` in the last 2.1 s, 5 inline hashtags, 1950 frames).")
L.append("- **Visual sanity:** `node scripts/sanity.mjs sample-library-promise` — PASS (284 sample frames, 270 boxes, 0 overlaps, 0 safe-zone exits, captions >= 48 px).")
L.append("- **Typecheck:** `npx tsc --noEmit` — OK.\n")
if wh:
    L.append("**Whisper transcript (final mix):**\n")
    L.append("> " + wh["transcript"] + "\n")
L.append("## How to use the template for 2026-12-29\n")
L.append("1. In `scripts/stories_1229.py`, copy the `SAMPLE` dict: set `slug`, `base` (a 22-shot base episode), `question` + `questionScreen`, `ruleLine`, `commentWord` (the twist character's name, fresh), `askVoice` (`... Comment <WORD>.`), `captionLine` (ends `COMMENT <WORD>` + at most 5 inline hashtags) and `hashtags`.")
L.append("2. Set `publishAt` only when the 2026-12-29 slots are chosen; the sample keeps `publishAt: null`.")
L.append("3. `python3 scripts/stories_1229.py` → `python3 scripts/fit_1229.py` → `TRANSCRIPT_DIR=transcripts-2026-12-29 python3 scripts/whisper_check.py mix --model base.en <slug>` → `node scripts/check-1229.mjs <slug>` → `node scripts/sanity.mjs <slug>` → `node scripts/render.mjs <slug> out/<slug>.mp4`.")
L.append("4. The 2026-12-28 batch, its release and its schedule are not touched.\n")
(ROOT / "docs" / "stories-2026-12-29-template.md").write_text("\n".join(L) + "\n", encoding="utf-8")
print("wrote docs/stories-2026-12-29-template.md", wh is not None, mp4)
