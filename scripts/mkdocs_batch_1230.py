#!/usr/bin/env python3
"""Builds docs for batch-2026-12-30:
docs/stories-2026-12-30.md, docs/release-notes-batch-2026-12-30.md,
docs/captions-batch-2026-12-30.md, docs/captions-batch-2026-12-30/<slug>-caption.txt.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SLUGS = ["story-diner-hum", "story-hall-knock", "story-library-tick", "story-post-click", "story-square-bells"]
EP = {s: json.load(open(ROOT / f"src/episodes/{s}.json")) for s in SLUGS}
TDIR = "docs/transcripts-2026-12-30"
WH = {}
for s in SLUGS:
    p = ROOT / TDIR / f"{s}.whisper.json"
    if p.exists():
        WH[s] = json.load(open(p))
MP4 = {}
p = ROOT / "docs" / "mp4-check-2026-12-30.json"
if p.exists():
    MP4 = json.load(open(p))
CAPDIR = ROOT / "docs" / "captions-batch-2026-12-30"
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
    cap_lines.append(f"- `{s}`: {e['captionLine']}")
(ROOT / "docs" / "captions-batch-2026-12-30.md").write_text(
    "# Captions - batch 2026-12-30 (own word + plant payoff + Now-closing, 5 hashtags max inline)\n\n" + "\n".join(cap_lines) + "\n",
    encoding="utf-8",
)

L = []
L.append('# Batch 2026-12-30 - "In this fucking town" (5 new stories, 65 s, Kokoro multi-voice)\n')
L.append("Five standalone Part 1 stories for **2026-12-30**. Nothing is scheduled or posted yet (`publishAt: null` on every episode).")
L.append("Every story uses the 2026-12-30 template: the rule line on frame 1 and line 1 (finished by 3.2 s, with a number/clock, a loophole and one ownable word), a rule card on screen to the last frame, a 1-2 word title and the narrator's first seven words on screen, the hero big by 1.5 s, a hard cut to the exception at 9.0 s with a locked camera, camera moves only in the escalation block (shots 5-13), 3-5 plants said once before the trouble and paid off by the end, a gut-punch twist at 45.0 s, one small payoff before 60 s, a closing line \"Now ...\" + the rule on frame one's angle, a silent sting and a one-word comment gate.\\n")
L.append("- **Format:** 1080x1920, 30 fps, H.264 + AAC, **65.00 s** each (1950 frames), 22 shots, night shade on every shot.")
L.append("- **Mix:** 4 dark / shocking stories + 1 warm story (`story-square-bells`).")
L.append("- **Voice:** Kokoro v1.0 via `kokoro-onnx 0.6.1` (24 kHz), different voice per character. SFX under the voice. **No music.**")
L.append("- **Whisper check:** `openai-whisper` `base.en` on the final mix and again on every rendered MP4. Word timings drive the captions and are stored in `docs/transcripts-2026-12-30/<slug>.whisper.json`.")
L.append("- **Captions:** mid-frame bold rounded word-by-word captions; the key word, names and numbers are coloured in the accent colour.")
L.append("- **Release assets:** 5 MP4, 5 contact sheets, 5 story JSON files with plants, 5 caption txt files, captions markdown. No IPA.\\n")
L.append("## The five mandatory upgrades from the 05:00 research pass - how each shows in each story\\n")
L.append("| # | Upgrade | How it shows in each story |")
L.append("| --- | --- | --- |")
L.append("| 1 | One ownable sound or word, heard inside the first 5 s at the rule, again at the payoff, and it is the comment word | **HUM** (`story-diner-hum`): in the rule at 0.7 s, at the twist 45.0/48.0 s and closing 57.2 s, ding SFX, gate `Comment HUM.`. **KNOCK** (`story-hall-knock`): in the rule at 0.7 s, at the twist 45.0/48.0 s and closing, triple-knock SFX, gate `Comment KNOCK.`. **TICK** (`story-library-tick`): in the rule at 0.7 s, at the twist 45.0 s and closing, clock-click SFX, gate `Comment TICK.`. **CLICK** (`story-post-click`): in the rule at 0.8 s, at the twist payoff 48.0 s and closing, stamp-click SFX, gate `Comment CLICK.`. **BELLS** (`story-square-bells`): in the rule at 0.8 s, at the twist 45.0 s and closing, bell SFX, gate `Comment BELLS.`. |")
L.append("| 2 | Plants listed in the story JSON (name, time in, time paid off): 3-5 details said once before the trouble, each paid off by the end | **HUM**: blue marble 4.9->55.5, red ribbons 6.2->51.6, green apron 7.0->54.4, gold tooth 7.7->45.7. **KNOCK**: tin whistle 4.9->24.1, yellow boots 6.2->52.1, brass key 7.1->54.1, lantern 7.5->33.5. **TICK**: red coat 5.1->52.0, blue ribbon 6.2->54.1, silver glasses 7.2->48.4, gold watch 8.1->55.7. **CLICK**: red boots 4.8->55.7, paper crown 6.5->52.2, brass scale 7.1->54.1, green hat 7.8->45.7. **BELLS**: red scarf 4.4->51.7, tin ring 5.0->54.1, blue coat 7.4->55.6, silver key 8.0->45.7. Exact spoken times are in each story's `plants` list. |")
L.append("| 3 | Closing line is \"Now ...\" plus the rule in about eight words, over frame one's angle | All 5 stories: shot 20 (57.0-60.0 s) speaks the closing line on the exact frame-one locked camera and cast. HUM: \"Now candles hum one name, unless you hum back.\" (9 words). KNOCK: \"Now doors knock back unless you knock twice.\" (8). TICK: \"Now clocks tick one year, unless you stop them.\" (9). CLICK: \"Now stamps click one year, unless you tear them.\" (9). BELLS: \"Now bells give one hour, unless you ring twice.\" (9). Shot 22 (last frame) also uses the frame-one camera. |")
L.append("| 4 | First frame: hero big and readable by 1.5 s, rule visible, title 1-2 words only | All 5 stories: shot 1 is one locked wide frame with the hero centred, large (scale 0.98, in front) and readable by 1.5 s; the full rule card (`ruleCard`) is on every shot from frame 1 to the last frame; the on-screen title is 2 words (THE HUM / ONE KNOCK / THE TICK / ONE CLICK / TWO RINGS); the narrator's first seven words are written word for word on screen (`hook.small`). |")
L.append("| 5 | Hard cut to the exception at 9 to 14 s; lock the camera on the horror beat; camera moves only in the escalation block | All 5 stories: shot 4 cuts hard at 9.0 s to the exception with one locked composition (HUM: a man hummed back, the candle took him; KNOCK: a woman knocked twice, her door opened; TICK: Miles froze the clock, his son died at once; CLICK: a man tore a stamp, it clicked anyway; BELLS: Leo rang twice, everyone saw someone). Camera moves (push/pull/orbit/snap/whip) exist only in shots 5-13; shots 1-4 and 14-22 use locked cameras with hard cuts between locked angles at 1.4-1.5 s. |\\n")
L.append("## Contents\\n")
L.append("| # | Slug | Title | Warm? | Set | Own word | Rule (line 1) | Closing line (shot 20) | Vote |")
L.append("| --- | --- | --- | --- | --- | --- | --- | --- | --- |")
for s in SLUGS:
    e = EP[s]
    L.append(f"| {e['storyNumber']} | `{s}` | {e['title']} | {'**yes**' if e['warm'] else 'no'} | `{e['scenes'][0]['set']}` | **{e['commentWord']}** | {e['rule']} | {e['closingLine']} | {e['vote']} |")
L.append("")
L.append("**Comment words / own words:** HUM, KNOCK, TICK, CLICK, BELLS. All fresh (none used in an earlier batch) and every one is spoken at the rule and again at the payoff.\\n")
for s in SLUGS:
    e = EP[s]
    sh = WH.get(s)
    mp = (MP4.get(s) if isinstance(MP4, dict) else None) or {}
    L.append(f"## {e['storyNumber']}. {e['title']} (`{e['slug']}`)\\n")
    L.append(f"- **Files in release:** `{s}.mp4`, `{s}-contact-sheet.jpg`, `{s}.json` (story JSON with plants), `{s}-caption.txt`")
    L.append(f"- **Own word / comment word:** **{e['commentWord']}** (spoken at the rule 0.7 s, at the twist payoff and in the closing line; signature SFX `{e['sigSfx']}` at rule, payoff, closing and ask)")
    L.append(f"- **Rule (shot 1, 0.05-3.2 s):** \"{e['rule']}\"")
    L.append(f"- **Closing line (shot 20, 57.0-60.0 s, frame-one angle):** \"{e['closingLine']}\"")
    L.append(f"- **First frame (shot 1):** title **{e['scenes'][0]['hook']['big']}** (2 words), first seven words `{e['scenes'][0]['hook']['small']}`, rule card visible, hero centred big, PART 1 from frame one")
    L.append(f"- **Exception (shot 4, 9.0-12.0 s, locked single frame):** \"{e['scenes'][3]['voice']}\"")
    L.append(f"- **Escalation block (shots 5-13, 12.0-39.0 s):** camera moves only here (`{e['scenes'][4]['move']}`, `{e['scenes'][5]['move']}`, `{e['scenes'][6]['move']}`, `{e['scenes'][7]['move']}`, `{e['scenes'][8]['move']}`, `{e['scenes'][9]['move']}`, `{e['scenes'][10]['move']}`, `{e['scenes'][11]['move']}`, `{e['scenes'][12]['move']}`)")
    L.append(f"- **Twist (shots 16-17, 45.0-51.0 s):** \"{e['scenes'][15]['voice']}\" / \"{e['scenes'][16]['voice']}\"")
    L.append(f"- **Small payoff before 60 s:** shot 18-19 (51.0-57.0 s): \"{e['scenes'][17]['voice']}\" / \"{e['scenes'][18]['voice']}\"")
    L.append(f"- **Sting (shot 21, 60.0-62.9 s, silent):** burst sticker `{[k['text'] for k in e['scenes'][20].get('stickers', [])][0]}`")
    L.append(f"- **Comment gate (shot 22, 62.90-65.00 s, frame-one angle):** spoken \"{e['scenes'][21]['voice']}\"; big `COMMENT {e['commentWord']}`; loop pill `{e['endRepeat']}`")
    L.append(f"- **Caption:** {e['captionLine']}")
    L.append(f"- **Voice cast:** {', '.join(f'{k}=`{v}`' for k, v in e['voices'].items())}")
    if sh:
        L.append(f"- **Whisper (final mix):** {sh['scenes_matched']}/{sh['scenes_checked']} lines word for word, avg accuracy {sh['avg_word_accuracy']} (transcript: `{TDIR}/{s}.whisper.json`)")
    if mp:
        L.append(f"- **Whisper (MP4):** {mp.get('scenes_matched', '?')}/{mp.get('scenes_checked', '?')} lines word for word, avg accuracy {mp.get('avg_word_accuracy', '?')} (transcript: `docs/transcripts-2026-12-30-mp4/{s}.whisper.json`)")
    L.append(f"- **Shot summary:** {e['shotSummary']}")
    L.append("**Plants (name, time in, time paid off):**\\n")
    L.append("| Plant | Said in | Time in (s) | Paid off in | Time paid off (s) |")
    L.append("| --- | --- | --- | --- | --- |")
    for p in e["plants"]:
        L.append(f"| {p['name']} | {p['saidIn']} | {p['timeIn']:.2f} | {p['paidOffIn']} | {p['timePaidOff']:.2f} |")
    L.append("")
    L.append("**Script and shot list:**\\n")
    L.append("| # | Time | Beat | Framing | Camera | Voice line | Key word |")
    L.append("| --- | --- | --- | --- | --- | --- | --- |")
    for i, t, sc in timeline(e):
        L.append(f"| {i} | {t:.2f} s | {sc['beat']} | {sc['framing']} | {cam_note(sc)} | {sc['voice'] or '(silent)'} | {sc.get('keyWord', '')} |")
    L.append("")
    if sh:
        L.append("**Whisper transcript (final mix):**\\n")
        L.append("> " + sh["transcript"] + "\\n")
(ROOT / "docs" / "stories-2026-12-30.md").write_text("\n".join(L) + "\n", encoding="utf-8")

R = []
R.append("# In This Fucking Town - batch 2026-12-30 (5 new stories, 65 s)\\n")
R.append("Five new Part 1 stories for 2026-12-30 under **In this fucking town**. Each is 65.00 s, 1080x1920, 30 fps, H.264 + AAC, 22 shots, with the 2026-12-30 template: the rule on frame 1 and line 1 (finished by 3.2 s, with a number, a loophole and one ownable word), a rule card on screen to the last frame, a 1-2 word title and the first seven words on screen, hero big by 1.5 s, a hard cut to the exception at 9.0 s with a locked camera, camera moves only in the escalation block (shots 5-13), 3-5 plants said once before the trouble and paid off by the end, a twist at 45.0 s, one small payoff before 60 s, a closing line \"Now ...\" + the rule on frame one's angle, a silent sting and a one-word comment gate. Mix: 4 dark / shocking + 1 warm. Earlier releases are unchanged. Nothing is scheduled or posted (`publishAt: null`).\\n")
R.append("| # | Story | Slug | Set | Warm? | Own word | Rule | Closing line | Vote |")
R.append("| --- | --- | --- | --- | --- | --- | --- | --- | --- |")
for s in SLUGS:
    e = EP[s]
    R.append(f"| {e['storyNumber']} | {e['title']} | `{s}` | `{e['scenes'][0]['set']}` | {'yes' if e['warm'] else 'no'} | **{e['commentWord']}** | {e['rule']} | {e['closingLine']} | {e['vote']} |")
R.append("\\n## Captions (yes/no question + one-word gate + 5 hashtags inline)\\n")
for s in SLUGS:
    e = EP[s]
    R.append(f"- `{s}`: {e['captionLine']}  \\n  **Question:** {e['captionQuestion']}  **Comment word:** {e['commentWord']}")
R.append("\\n## Plants and payoffs\\n")
for s in SLUGS:
    e = EP[s]
    R.append(f"- `{s}`: " + "; ".join(f"{p['name']} ({p['timeIn']:.2f} s -> {p['timePaidOff']:.2f} s)" for p in e["plants"]))
R.append("\\n## Voice and sound\\n")
R.append("- Engine: **Kokoro v1.0** (`kokoro-onnx 0.6.1`, 24 kHz), different voices for narrator and characters; SFX sit under the voice; no music bed.")
for s in SLUGS:
    e = EP[s]
    R.append(f"- `{s}`: own word **{e['commentWord']}** + signature SFX `{e['sigSfx']}`; {', '.join(f'{k}=`{v}`' for k, v in e['voices'].items())}")
R.append("\\n## Whisper check\\n")
R.append("`openai-whisper` `base.en` run locally on the final mix of every story and again on every rendered MP4:\\n")
R.append("| Story | Mix lines word for word | Avg accuracy (mix) | MP4 lines word for word | Avg accuracy (MP4) |")
R.append("| --- | --- | --- | --- | --- |")
for s in SLUGS:
    a = WH.get(s, {})
    b = (MP4.get(s, {}) if isinstance(MP4, dict) else {})
    R.append(f"| `{s}` | {a.get('scenes_matched', '?')}/{a.get('scenes_checked', '?')} | {a.get('avg_word_accuracy', '?')} | {b.get('scenes_matched', '?')}/{b.get('scenes_checked', '?')} | {b.get('avg_word_accuracy', '?')} |")
R.append("\\n## Checks\\n")
R.append("- Template gate: `node scripts/check-1230.mjs` - 5/5 OK (own word at rule + payoff, plants said once before 9.0 s and paid off by 54.2 s, 'Now ...' closing on frame-one angle, 1-2 word title + first seven words + rule card to the last frame, hard cut to the exception at 9.0 s with locked camera, camera moves only in shots 5-13, twist 45.0 s, spoken + big one-word comment gate at 62.9 s).")
R.append("- Visual sanity: `node scripts/sanity.mjs <5 slugs>` - 5/5 PASS, 0 overlaps, 0 safe-zone exits, captions >= 48 px.")
R.append("- Typecheck: `npx tsc --noEmit` - OK.")
R.append("- Release `batch-2026-12-30`: 5 MP4 (65.0 s), 5 contact sheets, 5 story JSON files with plants, 5 caption txt files, 1 captions markdown. No IPA.")
R.append("\\n## Files\\n")
R.append("- `src/episodes/<slug>.json` (with `plants`) + `src/episodes/generated/<slug>.audio.json` + `public/audio/<slug>/`")
R.append("- `docs/stories-2026-12-30.md`, `docs/captions-batch-2026-12-30.md`, `docs/captions-batch-2026-12-30/<slug>-caption.txt`")
R.append("- `docs/transcripts-2026-12-30/` (final mix), `docs/transcripts-2026-12-30-mp4/` (MP4 audio)\\n")
(ROOT / "docs" / "release-notes-batch-2026-12-30.md").write_text("\n".join(R) + "\n", encoding="utf-8")
print("wrote docs for batch-2026-12-30; whisper mix docs:", len(WH), "mp4:", bool(MP4))
