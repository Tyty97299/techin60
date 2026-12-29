# In This Fucking Town - batch 2026-12-29 (5 new stories, 65 s)

Five new Part 1 stories for 2026-12-29 under **In this fucking town**. Each is 65.00 s, 1080x1920, 30 fps, H.264 + AAC, 22 shots, with the 2026-12-29 template: a yes/no question hook on frame 1 and line 1, the town rule and named person by 6.0 s, one place, three escalations, a two-option vote, a gut-punch twist at 45.0 s, a looping callback line, a silent sting and a one-word comment gate spoken and shown big in the last 2.1 s. Mix: 4 dark / shocking stories + 1 warm story. Earlier releases are unchanged. Nothing is scheduled or posted (`publishAt: null`).

| # | Story | Slug | Set | Warm? | Question hook | Rule | Vote | Comment word |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | The Candle | `story-diner-candle` | `candleDiner` | no | Will Sam remember his daughter's face? | In this town, one candle takes one memory, unless you blow it out. | BLOW or PAY | **RUBY** |
| 2 | The Voice | `story-hall-voice` | `doorHall` | no | Will Elias ever hear his brother speak again? | In this town, hall doors cost one voice, unless you whisper. | OPEN or KEEP | **NOAH** |
| 3 | Two Lanterns | `story-square-lantern` | `wellSquare` | yes | Can Maggie hear her grandmother's voice again? | In this town, lanterns hold one goodbye, unless you light two. | ONE or TWO | **FAYE** |
| 4 | The Postcard | `story-post-tomorrow` | `postOffice` | no | Can Emma stop tomorrow from taking her brother? | In this town, postcards cost one tomorrow, unless you burn them. | BURN or READ | **NATHAN** |
| 5 | The Hour | `story-library-hour` | `clockLibrary` | no | Can Dorian finish the story before midnight? | In this town, stories cost one hour, unless you read aloud. | FINISH or WAKE | **EFFIE** |

## Captions (one line hook with a yes/no question, comment gate, 5 hashtags inline)

- `story-diner-candle`: Candles at the diner cost one memory unless you blow them out. Will Sam remember his daughter's face? PART 1. Made-up story. Comment RUBY if you want the rest. #inthistown #storytime #dinercandles #familytwist #twistending  
  **Question:** Will Sam remember his daughter's face?  **Comment word:** RUBY
- `story-hall-voice`: Hall doors cost one voice unless you whisper. Will Elias ever hear his brother speak again? PART 1. Made-up story. Comment NOAH if you want the rest. #inthistown #storytime #hallway #brotherstory #twistending  
  **Question:** Will Elias ever hear his brother speak again?  **Comment word:** NOAH
- `story-square-lantern`: Square lanterns hold one goodbye unless you light two. Can Maggie hear her grandmother's voice again? PART 1. Made-up story. Comment FAYE if you want the rest. #inthistown #storytime #lanternstory #warmstory #heartwarming  
  **Question:** Can Maggie hear her grandmother's voice again?  **Comment word:** FAYE
- `story-post-tomorrow`: Postcards cost one tomorrow unless you burn them. Can Emma stop tomorrow from taking her brother? PART 1. Made-up story. Comment NATHAN if you want the rest. #inthistown #storytime #postoffice #brotherstory #twistending  
  **Question:** Can Emma stop tomorrow from taking her brother?  **Comment word:** NATHAN
- `story-library-hour`: Library stories cost one hour unless you read aloud. Can Dorian finish the story before midnight? PART 1. Made-up story. Comment EFFIE if you want the rest. #inthistown #storytime #clocklibrary #familytwist #twistending  
  **Question:** Can Dorian finish the story before midnight?  **Comment word:** EFFIE

## Voice and sound

- Engine: **Kokoro v1.0** (`kokoro-onnx 0.6.1`, 24 kHz), different voices for narrator and characters; SFX sit under the voice; no music bed.
- `story-diner-candle`: narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, woman=`bf_emma`
- `story-hall-voice`: narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, oldman=`am_onyx`
- `story-square-lantern`: narrator=`af_heart`, hero=`af_bella`, woman=`bf_emma`, oldman=`am_onyx`, child=`af_sky`
- `story-post-tomorrow`: narrator=`af_heart`, hero=`af_bella`, oldman=`am_onyx`, child=`af_sky`
- `story-library-hour`: narrator=`af_heart`, hero=`af_bella`, woman=`bf_emma`, child=`af_sky`

## Whisper check

`openai-whisper` `base.en` run locally on the final mix of every story and again on every rendered MP4:

| Story | Mix lines word for word | Avg accuracy (mix) | MP4 lines word for word | Avg accuracy (MP4) |
| --- | --- | --- | --- | --- |
| `story-diner-candle` | 22/22 | 1.0 | ?/? | ? |
| `story-hall-voice` | 22/22 | 1.0 | ?/? | ? |
| `story-square-lantern` | 22/22 | 1.0 | ?/? | ? |
| `story-post-tomorrow` | 22/22 | 1.0 | ?/? | ? |
| `story-library-hour` | 22/22 | 1.0 | ?/? | ? |

## Checks

- Template gate: `node scripts/check-1229.mjs` - 5/5 OK (question hook 0.05 s, rule + person by 6 s, twist 45.0 s, spoken + big one-word comment gate at 62.9 s, caption `PART 1. Made-up story. Comment <WORD> if you want the rest.` + 5 inline hashtags).
- Visual sanity: `node scripts/sanity.mjs <5 slugs>` - 5/5 PASS, 0 overlaps, 0 safe-zone exits, captions >= 48 px.
- Typecheck: `npx tsc --noEmit` - OK.
- Release `batch-2026-12-29`: 16 assets (5 MP4, 5 contact sheets, 5 caption txt files, 1 captions markdown).

## Files

- `src/episodes/<slug>.json` + `src/episodes/generated/<slug>.audio.json` + `public/audio/<slug>/`
- `docs/stories-2026-12-29.md`, `docs/captions-batch-2026-12-29.md`, `docs/captions-batch-2026-12-29/<slug>-caption.txt`
- `docs/transcripts-2026-12-29/` (final mix), `docs/transcripts-2026-12-29-mp4/` (MP4 audio)

