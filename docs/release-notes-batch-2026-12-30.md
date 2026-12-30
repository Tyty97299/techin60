# In This Fucking Town - batch 2026-12-30 (5 new stories, 65 s)\n
Five new Part 1 stories for 2026-12-30 under **In this fucking town**. Each is 65.00 s, 1080x1920, 30 fps, H.264 + AAC, 22 shots, with the 2026-12-30 template: the rule on frame 1 and line 1 (finished by 3.2 s, with a number, a loophole and one ownable word), a rule card on screen to the last frame, a 1-2 word title and the first seven words on screen, hero big by 1.5 s, a hard cut to the exception at 9.0 s with a locked camera, camera moves only in the escalation block (shots 5-13), 3-5 plants said once before the trouble and paid off by the end, a twist at 45.0 s, one small payoff before 60 s, a closing line "Now ..." + the rule on frame one's angle, a silent sting and a one-word comment gate. Mix: 4 dark / shocking + 1 warm. Earlier releases are unchanged. Nothing is scheduled or posted (`publishAt: null`).\n
| # | Story | Slug | Set | Warm? | Own word | Rule | Closing line | Vote |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The Hum | `story-diner-hum` | `candleDiner` | no | **HUM** | In this town, candles hum one name, unless you hum back. | Now candles hum one name, unless you hum back. | HUM or BURN |
| 2 | One Knock | `story-hall-knock` | `doorHall` | no | **KNOCK** | In this town, one door knocks back, unless you knock twice. | Now doors knock back unless you knock twice. | KNOCK or WALK |
| 3 | The Tick | `story-library-tick` | `clockLibrary` | no | **TICK** | In this town, clocks tick one year, unless you stop them. | Now clocks tick one year, unless you stop them. | TURN or STOP |
| 4 | One Click | `story-post-click` | `postOffice` | no | **CLICK** | In this town, stamps click one year, unless you tear them. | Now stamps click one year, unless you tear them. | SEND or TEAR |
| 5 | Two Rings | `story-square-bells` | `wellSquare` | yes | **BELLS** | In this town, bells give one hour, unless you ring twice. | Now bells give one hour, unless you ring twice. | ONCE or TWICE |
\n## Captions (yes/no question + one-word gate + 5 hashtags inline)\n
- `story-diner-hum`: Diner candles hum one name unless you hum back. Can Della hear her daughter again? PART 1. Made-up story. Comment HUM if you want the rest. #inthistown #storytime #dinerstory #familytwist #twistending  \n  **Question:** Can Della hear her daughter again?  **Comment word:** HUM
- `story-hall-knock`: Hall doors knock back at night unless you knock twice. Can Simon find his son? PART 1. Made-up story. Comment KNOCK if you want the rest. #inthistown #storytime #hallway #fatherson #twistending  \n  **Question:** Can Simon find his son?  **Comment word:** KNOCK
- `story-library-tick`: Library clocks tick one year unless you stop them. Can Marnie save her daughter? PART 1. Made-up story. Comment TICK if you want the rest. #inthistown #storytime #clocklibrary #familytwist #twistending  \n  **Question:** Can Marnie save her daughter?  **Comment word:** TICK
- `story-post-click`: Post office stamps click one year unless you tear them. Can Owen save his sister? PART 1. Made-up story. Comment CLICK if you want the rest. #inthistown #storytime #postoffice #brotherstory #twistending  \n  **Question:** Can Owen save his sister?  **Comment word:** CLICK
- `story-square-bells`: Square bells give one hour unless you ring twice. Can Lottie see her nana again? PART 1. Made-up story. Comment BELLS if you want the rest. #inthistown #storytime #squarebells #warmstory #heartwarming  \n  **Question:** Can Lottie see her nana again?  **Comment word:** BELLS
\n## Plants and payoffs\n
- `story-diner-hum`: blue marble (4.88 s -> 55.52 s); red ribbons (6.16 s -> 51.58 s); green apron (7.02 s -> 54.36 s); gold tooth (7.66 s -> 45.74 s)
- `story-hall-knock`: tin whistle (4.88 s -> 24.12 s); yellow boots (6.24 s -> 52.06 s); brass key (7.10 s -> 54.10 s); lantern (7.54 s -> 33.50 s)
- `story-library-tick`: red coat (5.08 s -> 51.98 s); blue ribbon (6.20 s -> 54.10 s); silver glasses (7.18 s -> 48.38 s); gold watch (8.06 s -> 55.74 s)
- `story-post-click`: red boots (4.78 s -> 55.84 s); paper crown (6.50 s -> 52.18 s); brass scale (7.10 s -> 54.10 s); green hat (7.76 s -> 45.66 s)
- `story-square-bells`: red scarf (4.42 s -> 51.72 s); tin ring (5.02 s -> 54.12 s); blue coat (7.40 s -> 55.56 s); silver key (8.00 s -> 45.74 s)
\n## Voice and sound\n
- Engine: **Kokoro v1.0** (`kokoro-onnx 0.6.1`, 24 kHz), different voices for narrator and characters; SFX sit under the voice; no music bed.
- `story-diner-hum`: own word **HUM** + signature SFX `ding`; narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, oldman=`am_onyx`
- `story-hall-knock`: own word **KNOCK** + signature SFX `knock`; narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, oldman=`am_onyx`
- `story-library-tick`: own word **TICK** + signature SFX `click`; narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, oldman=`am_onyx`
- `story-post-click`: own word **CLICK** + signature SFX `click`; narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, oldman=`am_onyx`
- `story-square-bells`: own word **BELLS** + signature SFX `bell`; narrator=`af_heart`, hero=`af_bella`, oldman=`am_onyx`, woman=`bf_emma`
\n## Whisper check\n
`openai-whisper` `base.en` run locally on the final mix of every story and again on every rendered MP4:\n
| Story | Mix lines word for word | Avg accuracy (mix) | MP4 lines word for word | Avg accuracy (MP4) |
| --- | --- | --- | --- | --- |
| `story-diner-hum` | 22/22 | 1.0 | 22/22 | 1.0 |
| `story-hall-knock` | 22/22 | 1.0 | 22/22 | 1.0 |
| `story-library-tick` | 22/22 | 1.0 | 22/22 | 1.0 |
| `story-post-click` | 22/22 | 1.0 | 22/22 | 1.0 |
| `story-square-bells` | 22/22 | 1.0 | 22/22 | 1.0 |
\n## Checks\n
- Template gate: `node scripts/check-1230.mjs` - 5/5 OK (own word at rule + payoff, plants said once before 9.0 s and paid off by 54.2 s, 'Now ...' closing on frame-one angle, 1-2 word title + first seven words + rule card to the last frame, hard cut to the exception at 9.0 s with locked camera, camera moves only in shots 5-13, twist 45.0 s, spoken + big one-word comment gate at 62.9 s).
- Visual sanity: `node scripts/sanity.mjs <5 slugs>` - 5/5 PASS, 0 overlaps, 0 safe-zone exits, captions >= 48 px.
- Typecheck: `npx tsc --noEmit` - OK.
- Release `batch-2026-12-30`: 5 MP4 (65.0 s), 5 contact sheets, 5 story JSON files with plants, 5 caption txt files, 1 captions markdown. No IPA.
\n## Files\n
- `src/episodes/<slug>.json` (with `plants`) + `src/episodes/generated/<slug>.audio.json` + `public/audio/<slug>/`
- `docs/stories-2026-12-30.md`, `docs/captions-batch-2026-12-30.md`, `docs/captions-batch-2026-12-30/<slug>-caption.txt`
- `docs/transcripts-2026-12-30/` (final mix), `docs/transcripts-2026-12-30-mp4/` (MP4 audio)\n
