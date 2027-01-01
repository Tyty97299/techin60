# In This Fucking Town - batch 2027-01-01 (2 new stories, 65 s)

Two new Part 1 stories for 2027-01-01 under **In this fucking town** (daily cap: 2 videos a day). Each is 65.00 s, 1080x1920, 30 fps, H.264 + AAC, 22 shots. Shot 1 has motion (push-in on the hero caught mid-action), the spoken rule line is cut to 11 words and the rest of the rule sits on the rule card, the caption is a hook line under 40 characters with no question mark and the comment word inside, each story has its own rule shape, and the ask card carries the comment word. Earlier releases are unchanged. Nothing is scheduled or posted (`publishAt: null`).

| # | Story | Slug | Rule shape | Set | Own word | Rule (card) | Spoken rule (11 words) | Closing line | Vote |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Night Bus | `story-night-stop` | **everyone-but-me** | `nightBus` | **STOP** | In this town, one night bus stops for everyone except me, unless you clap twice. | In this town, one night bus stops for everyone except me. | Now night buses stop for all but me. | CLAP or HOLD |
| 2 | Hold Still | `story-studio-pose` | **stronger-with-length** | `photoStudio` | **POSE** | In this town, the longer you pose, the more it takes, unless you blink. | In this town, the longer you pose, the more it takes. | Now the longer you pose, the more it takes. | POSE or BLINK |

## Captions (under 40 characters, no question, word inside, 5 hashtags inline)

- `story-night-stop` (38-char hook, no question mark): One night bus will stop for all but me #inthistown #storytime #nightbus #twistending #horrorstory  
  **Comment word:** STOP  **Rule shape:** everyone-but-me
- `story-studio-pose` (26-char hook, no question mark): Never hold a pose too long #inthistown #storytime #photostudio #twistending #horrorstory  
  **Comment word:** POSE  **Rule shape:** stronger-with-length

## Plants and payoffs

- `story-night-stop`: paper pass (4.90 s -> 45.62 s); gold watch (6.48 s -> 54.92 s); silver whistle (7.28 s -> 55.62 s); black umbrella (8.20 s -> 51.72 s)
- `story-studio-pose`: red bow (5.04 s -> 24.16 s); yellow apron (6.40 s -> 54.40 s); round glasses (7.18 s -> 46.46 s); white gloves (7.80 s -> 55.54 s)

## Voice and sound

- Engine: **Kokoro v1.0** (`kokoro-onnx 0.6.1`, 24 kHz), different voices for narrator and characters; SFX and ambience sit under the voice; no music bed.
- `story-night-stop`: own word **STOP** + signature SFX `bell`; narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, oldman=`am_onyx`
- `story-studio-pose`: own word **POSE** + signature SFX `click`; narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, oldman=`am_onyx`

## Whisper check

`openai-whisper` `base.en` run locally on the final mix of every story and again on every rendered MP4:

| Story | Mix lines word for word | Avg accuracy (mix) | MP4 lines word for word | Avg accuracy (MP4) |
| --- | --- | --- | --- | --- |
| `story-night-stop` | 22/22 | 1.0 | 22/22 | 1.0 |
| `story-studio-pose` | 22/22 | 1.0 | 22/22 | 1.0 |

## Checks

- Template gate: `node scripts/check-20270101.mjs` - 2/2 OK (11-word spoken rule + full rule on card, shot-1 motion and hero action pose, rule shape per story and different shapes, plants said once before 9.0 s and paid off by 55.6 s, 'Now ...' closing on frame-one angle, twist 45.0 s, ask card with word, caption hook under 40 chars with no question and the word inside, <= 5 inline hashtags).
- Visual sanity: `node scripts/sanity.mjs story-night-stop story-studio-pose` - 2/2 PASS, 0 overlaps, 0 safe-zone exits, captions >= 48 px.
- Typecheck: `npx tsc --noEmit` - OK.
- Release `batch-2027-01-01`: 2 MP4 (65.0 s), 2 contact sheets, 2 story JSON files with plants and rule shape, 2 caption txt files, captions markdown, batch JSON. No IPA.

## Files

- Batch folder `out/batch-2027-01-01/`: 2 MP4, 2 caption txt, 2 story JSON (plus contact sheets from the release).
- `src/episodes/<slug>.json` (with `plants`, `ruleShape`, `ruleVoice`) + `src/episodes/generated/<slug>.audio.json` + `public/audio/<slug>/`
- `docs/stories-2027-01-01.md`, `docs/captions-batch-2027-01-01.md`, `docs/captions-batch-2027-01-01/<slug>-caption.txt`
- `docs/transcripts-2027-01-01/` (final mix), `docs/transcripts-2027-01-01-mp4/` (MP4 audio)

