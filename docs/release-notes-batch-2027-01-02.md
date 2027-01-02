# In This Fucking Town - batch 2027-01-02 (2 new stories, 101 s long-form)

Two new Part 1 stories for 2027-01-02 under **In this fucking town** (daily cap: 2 videos a day). Each is 101.00 s, 1080x1920, 30 fps, H.264 high profile + AAC, 34 shots. Shot lengths match the 65 s template; each story adds ONE new escalation beat of 11 shots (39-72 s) with a second witness and a smaller rule. Twist at 75.0 s (74.3 % of runtime). Rule shapes: `levels` and `one-use-only` (different from each other and from batch-2027-01-01). Rule card on screen from frame 1 to the last frame; 7 spoken words on screen at 0.5 s. Ask card holds the gate word AND `FOLLOW FOR PART 2`; loop frame has blank faces on frame one's angle. Earlier releases are unchanged. Nothing is scheduled or posted (`publishAt: null`).

| # | Story | Slug | Rule shape | Set | Gate word | Rule (card) | Spoken rule (11 words) | Closing line | Vote |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Fifth Floor | `story-fifth-floor` | **levels** | `clockLibrary` | **COUNT** | In this town, the library has four floors, unless you count the fifth. | In this town, the library has four floors, unless you count. | Now libraries have four floors, unless you count. | CLIMB or TURN |
| 2 | One Song | `story-one-song` | **one-use-only** | `candleDiner` | **FEED** | In this town, the jukebox sings once, unless you feed it a silver coin. | In this town, the jukebox sings once, unless you feed it. | Now the jukebox sings once, unless you feed it. | FEED or RUN |

## Captions (under 40 characters, no question, gate word + town inside, 5 hashtags inline)

- `story-fifth-floor` (30-char hook, no question mark): Count five floors in this town #inthistown #storytime #clocklibrary #twistending #horrorstory  
  **Gate word:** COUNT  **Rule shape:** levels
- `story-one-song` (30-char hook, no question mark): Never feed this town's jukebox #inthistown #storytime #jukebox #twistending #horrorstory  
  **Gate word:** FEED  **Rule shape:** one-use-only

## Plants and payoffs

- `story-fifth-floor`: red scarf (5.00 s -> 24.44 s); green stamp (7.46 s -> 45.10 s); brass key (6.14 s -> 63.10 s)
- `story-one-song`: red cap (5.00 s -> 24.36 s); blue cup (7.08 s -> 45.12 s); silver dollar (6.12 s -> 63.58 s)

## Voice and sound

- Engine: **Kokoro v1.0** (`kokoro-onnx 0.6.1`, 24 kHz), different voices for narrator and characters; SFX and ambience sit under the voice; no music bed.
- `story-fifth-floor`: gate word **COUNT** + signature SFX `ding`; narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, oldman=`am_onyx`
- `story-one-song`: gate word **FEED** + signature SFX `boing`; narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, oldman=`am_onyx`, other=`af_nicole`

## Whisper check

`openai-whisper` `base.en` run locally on the final mix of every story and again on every rendered MP4:

| Story | Mix lines word for word | Avg accuracy (mix) | MP4 lines word for word | Avg accuracy (MP4) |
| --- | --- | --- | --- | --- |
| `story-fifth-floor` | 34/34 | 1.0 | 34/34 | 1.0 |
| `story-one-song` | 34/34 | 1.0 | 34/34 | 1.0 |

## Checks

- Template gate: `node scripts/check-20270102.mjs` - 2/2 OK (34 shots, 101.00 s, new 11-shot escalation beat, twist 75.0 s at 74.3 %, shapes levels + one-use-only, 11-word spoken rule + full rule on card (>64 chars, 2 lines), 7 words on screen from frame 1, shot-1 motion and hero action pose, plants said once before 9.0 s, small payoff before 60 s, 'Now ...' closing on frame-one angle, ask card with gate word + FOLLOW FOR PART 2, blank-faced loop frame, caption < 40 chars with gate word + town, <= 5 inline hashtags, 18 cam2 cuts).
- Visual sanity: `node scripts/sanity.mjs story-fifth-floor story-one-song` - 2/2 PASS, 0 overlaps, 0 safe-zone exits, captions >= 48 px.
- Typecheck: `npx tsc --noEmit` - OK.
- Release `batch-2027-01-02`: 2 MP4 (101.0 s), 2 contact sheets, 2 story JSON files with plants and rule shape, 2 caption txt files, captions markdown, batch JSON. Repo folder `2027-01-02/`: 2 MP4, 34 stills per story, captions file.

## Files

- Repo `2027-01-02/`: `story-fifth-floor.mp4`, `story-one-song.mp4`, `story-fifth-floor-shot-01.jpg` ... `-shot-34.jpg`, `story-one-song-shot-01.jpg` ... `-shot-34.jpg`, `captions-2027-01-02.md`
- `src/episodes/<slug>.json` (with `plants`, `ruleShape`, `ruleVoice`, `end.follow`) + `src/episodes/generated/<slug>.audio.json` + `public/audio/<slug>/`
- `docs/stories-2027-01-02.md`, `docs/captions-batch-2027-01-02.md`, `docs/captions-batch-2027-01-02/<slug>-caption.txt`
- `docs/transcripts-2027-01-02/` (final mix), `docs/transcripts-2027-01-02-mp4/` (MP4 audio)

