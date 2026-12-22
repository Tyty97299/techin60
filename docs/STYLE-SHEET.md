# In This Town — Style Sheet (living)

The rules every "In this town..." episode must follow before render. Built from our
reference reels (BlockFrame Academy, the @tylian comments, the 50k+ reels studied in
`research-2026-12-21.md`) and the inspiration file
[`inspiration/2026-12-22-pedrambuilds-reels-studio.md`](inspiration/2026-12-22-pedrambuilds-reels-studio.md).
Every new inspiration link lands in `docs/inspiration/` and its lessons merge here.

A video that breaks a rule needs the reason written down in the batch notes.

## 1. The system: "The Town Studio"

Three folders, one name:

- `references/` — inspiration files (`docs/inspiration/`) and this style sheet (`docs/STYLE-SHEET.md`)
- `stories/` — episode JSON (`src/episodes/`), audio (`public/audio/`), docs (`docs/stories-*.md`)
- `export/` — rendered MP4 + contact sheet (GitHub release `batch-YYYY-MM-DD`)

Pipeline: story JSON -> voice (`scripts/tts.py`) -> timing (`alloc_*.py`) -> gate (`check-*.mjs`) -> sanity (`scripts/sanity.mjs`) -> CI render (`render-*.yml`) -> release.

## 2. Hook (first 1.5 s)

- First spoken words at **0.05 s**: `In this town, ...` and **8 words or fewer**.
- The **rule** is on screen from frame 0 as a hook lockup (`IN THIS TOWN...` + the rule tag) and readable with the sound off.
- The first frame is the **cover photo**: wide, lit, 3-5 people, the rule lockup, no empty dark frame.
- One number in the first 3 s (a clock, a count, an age).
- 3 alternate hooks scored 1-10 (`scripts/score-story-hooks.mjs`); the best one renders.

## 3. Shot length and camera motion

- **65.00 s** = 1950 frames, 21 shots: 20 body shots of 92 frames (3.0667 s) + 1 end lockup of 110 frames (3.6667 s).
- Every body shot has a hard camera cut at **1.5333 s** (`cam2`), so a new composition arrives every **1.5-1.7 s**. The end lockup adds `cam3` at 3.00 s.
- Every camera set-up has a **real move**: `push`, `pull`, `orbit`, `snap` or `whip`. No static or flat shots.
- Framing tags: `wide`, `two`, `ots`, `low`, `high`, `insert`. **Zero tight face close-ups** (max 1 per story, never two in a row).
- 2+ people in most shots (100% in the v6 batches), 2-5 people per shot.
- Mix of framings: no repeated neighbouring framing; at least one wide of the whole set, one walk shot, one hand-touch shot.

## 4. Caption rhythm and text

- Caption style `viral`: 1-3 word beats, the stressed word in the accent colour, big outlined text inside the safe zone (x 40..1040, y 150..1580), never inside the bottom caption zone.
- Font 48-54 px; hook tag and end lockup auto-fit inside 928 px.
- Comic stickers (`RING!`, `KNOCK!`, `GASP!`, `THE TRICK`, `???`) pop in for one idea at a time and never cover a caption.
- End lockup: `PART 1` + `MADE-UP STORY` + one comment prompt with the **comment word**.

## 5. Sound

- Voice: `en-US-AndrewMultilingualNeural`, rate **+38%**, one clip per shot, first word at 0.05 s.
- Synthesized SFX on every shot (whoosh, ding, knock, boom, coin, whistle...).
- **No music bed** in the story niche (the CI prepare job greps for it).
- Voice line <= 10 words; every shot must fit its clip with 0.08 s tail.

## 6. Colour and world

- Blocky Roblox-style 3D cast (shoulder + elbow joints, blocky hands, idle breathing, blink, glance, talking mouth).
- One place per story. Night sets, gold accent against dark, fog, glow, rim light, particles, a world-text sign naming the rule.
- Accent pair per story; the accent colour drives the hook, the key word and the end card.

## 7. CTA and comment word

- One ask per caption, never "follow for follow".
- Caption template: `RULE: <rule in capitals>. <one question or bridge>. PART 1. Made-up story. Comment <WORD>`
- The last token of the caption is **one capitalised comment word**, varied across the batch and logged in the batch file:
  `PART 2`, `TOWN`, `RULE`, `TOMORROW`, `SHADOW` (batch-2026-12-22-v4).
- The spoken end line and the end lockup use the same word: `Comment <WORD> if you want the rest.`
- Reply to every comment word fast with a small extra clue, and pin the best one.

## 8. The labelled trick (mid-video payoff)

- Plant **one labelled payoff** around the middle (shot 11 of 20, about 31 s): a `THE TRICK` badge on screen and a spoken line that starts `Here is the trick: ...` (10 words or fewer).
- The trick must name the hidden mechanic of the rule, and the twist in the last 10 s must pay it off.
- Log which stories use it so retention can be compared.

## 9. Beats

1. `rule` (shot 1) — the town rule.
2. `people` (shots 2-4) — named people show what the rule does; ends on a cliffhanger.
3. `beat1` (5-7), `beat2` (8-10), `beat3` (11-13, starts with THE TRICK), `beat4` (14-16/17) — each raises the stakes and ends on a small cliffhanger.
4. `choice` (17/18) — the hero makes one personal choice.
5. `twist` (19-20) — starts inside the last 10 s (55.2 s), ends on the final image.
6. `end` (21) — PART 1 lockup + comment word.

## 10. Gate before render

- `node scripts/check-v4.mjs` — slots, hook, names, number, one set, beats, trick, twist, CTA word, runtime 1950 frames.
- `npx tsc --noEmit`
- `node scripts/sanity.mjs <slugs>` — 0 overlaps, 0 safe-zone exits, captions >= 48 px for all 5.
- CI duration gate 64.9-65.1 s; release must hold 10 assets (5 MP4 + 5 contact sheets).
- One-line style-sheet check per episode in the batch notes.

## 11. Log of keywords by batch

| Batch | Slugs | Comment words |
| --- | --- | --- |
| batch-2026-12-22-v4 | story-mirror-midnight, story-last-train, story-wish-costs, story-last-call, story-pick-your-shadow | PART 2, TOWN, RULE, TOMORROW, SHADOW |
| batch-2026-12-24 | story-train-voice, story-well-name, story-mirror-spare, story-toy-secret, story-shadow-lie | PART 2 (all five) |

## Voice

Storytime voice layer: see [VOICE-STYLE.md](VOICE-STYLE.md). Young casual voice (`en-US-AvaMultilingualNeural`, +24% base), short uneven chunks, slow twist, real beats, quiet `[breath]`/`[huh]`/`[laugh]` cues, SFX about 2 dB under the voice, no music bed.
