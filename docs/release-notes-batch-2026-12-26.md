# In This Town - batch 2026-12-26 (5 stories, 65 s)

Five new "In this town" Part 1 stories for 2026-12-26, each 65.00 s, 1080x1920, 30 fps, H.264 + AAC, with the viral story upgrade (shock first line at 0 s, loss named by 6 s with counter, beat-by-beat escalation, gut-punch twist in the last 10 s, loop end lockup, vote at shot 15, caption question, colour callback) and a new **Kokoro multi-voice** storyteller cast.

| Slot (ET) | # | Story | Slug | Rule | Vote / Comment word |
| --- | --- | --- | --- | --- | --- |
| 08:00 ET | 1 | Parcel | `story-parcel-ten` | In this town, one parcel costs ten years. Unless you carry it. | MAIL or CARRY / **POST** |
| 11:00 ET | 2 | Bedtime | `story-bed-name` | In this town, the dark takes ten years. Unless you say its name. | TRUST or RUN / **WAKE** |
| 14:00 ET | 3 | One Minute | `story-one-minute` | In this world, a photo buys one minute back. Unless you share it. | BRAM or GUS / **SMILE** |
| 17:00 ET | 4 | Red Door | `story-red-door` | In this town, one red door costs a year. Unless you paint it. | RED or WHITE / **PAINT** |
| 20:00 ET | 5 | Lift | `story-lift-seven` | In this town, the lift costs ten years. Unless you bring someone. | HOME or PAPA / **RIDE** |

## Caption lines

- `story-parcel-ten`: One parcel costs ten years. Would you let Milo pay it? PART 1. Made-up story. Comment POST if you want the rest.  (#inthistown #storytime #postofficestory #sisterstory #twistending)
- `story-bed-name`: The dark under my bed takes ten years. Would you say its name? PART 1. Made-up story. Comment WAKE if you want the rest.  (#inthistown #storytime #bedtimestory #scarystories #twistending)
- `story-one-minute`: One photo buys one minute with the lost. Would you share yours? PART 1. Made-up story. Comment SMILE if you want the rest.  (#inthistown #storytime #warmstory #familytwist #kindness)
- `story-red-door`: One red door costs a year. Would you paint it white? PART 1. Made-up story. Comment PAINT if you want the rest.  (#inthistown #storytime #painttown #scarystories #twistending)
- `story-lift-seven`: One lift ride costs ten years. Would you take your little brother? PART 1. Made-up story. Comment RIDE if you want the rest.  (#inthistown #storytime #lifestory #scarystories #twistending)

## Voice and sound

- Engine: **Kokoro v1.0** (`kokoro-onnx 0.6.1`, 24 kHz), separate voices for narrator and characters; SFX sit under the voice; no music.
- `story-parcel-ten`: narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, oldman=`am_onyx`, woman=`bf_emma`
- `story-bed-name`: narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, woman=`bf_emma`, oldman=`am_onyx`
- `story-one-minute`: narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, woman=`bf_emma`, man=`bm_george`
- `story-red-door`: narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, oldman=`bm_george`
- `story-lift-seven`: narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, oldman=`am_onyx`, man=`bm_george`

## Whisper check

`openai-whisper` `base.en` run locally on the final mix of every story. Every one of the 21 spoken lines per story was heard word for word and lands inside its shot:

| Story | Lines heard word for word | Avg word accuracy | Transcript |
| --- | --- | --- | --- |
| `story-parcel-ten` | 21/21 | 1.0 | `docs/transcripts-2026-12-26/story-parcel-ten.whisper.json` |
| `story-bed-name` | 21/21 | 1.0 | `docs/transcripts-2026-12-26/story-bed-name.whisper.json` |
| `story-one-minute` | 21/21 | 1.0 | `docs/transcripts-2026-12-26/story-one-minute.whisper.json` |
| `story-red-door` | 21/21 | 1.0 | `docs/transcripts-2026-12-26/story-red-door.whisper.json` |
| `story-lift-seven` | 21/21 | 1.0 | `docs/transcripts-2026-12-26/story-lift-seven.whisper.json` |

Whisper word timings are used for caption timing (stored in `src/episodes/generated/<slug>.audio.json`).

## Files in the release

- `story-parcel-ten.mp4`, `story-parcel-ten-contact-sheet.jpg`
- `story-bed-name.mp4`, `story-bed-name-contact-sheet.jpg`
- `story-one-minute.mp4`, `story-one-minute-contact-sheet.jpg`
- `story-red-door.mp4`, `story-red-door-contact-sheet.jpg`
- `story-lift-seven.mp4`, `story-lift-seven-contact-sheet.jpg`

No TikTok post was created or scheduled for this batch.
