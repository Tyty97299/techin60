# In This Fucking Town - batch 2026-12-26-christmas (5 Christmas stories, 65 s)

Five new Christmas Part 1 stories for 2026-12-26 under the renamed channel **In this fucking town** (handle `in.this.fucking.town`). Each is 65.00 s, 1080x1920, 30 fps, H.264 + AAC, with the new title card **IN THIS FUCKING TOWN**, the narrator opening "In this fucking town, ...", the same name on the end lockup and the loop pill keeping the opening noun. The earlier release `batch-2026-12-26` is unchanged.

| Slot (ET) | # | Story | Slug | Rule | Vote / Comment word |
| --- | --- | --- | --- | --- | --- |
| 08:00 ET | 1 | Naughty | `story-santa-list` | In this fucking town, Santa takes one child. Unless you rename him. | ME or KIT / **LIST** |
| 11:00 ET | 2 | The Box | `story-gift-box` | In this fucking town, one gift stays wrapped. Unless you give it away. | OPEN or GIVE / **TAG** |
| 14:00 ET | 3 | Snow Street | `story-snow-street` | In this fucking town, snow falls on one street. Unless you wait there. | BO or PIA / **SNOW** |
| 17:00 ET | 4 | Wrong Carol | `story-carol-wrong` | In this fucking town, one carol is always wrong. Unless you sing it. | RIGHT or WRONG / **SING** |
| 20:00 ET | 5 | Supper | `story-dinner-stay` | In this fucking town, nobody leaves before twelve. Unless they take your seat. | KEEP or SWAP / **PLATE** |

## Caption lines

- `story-santa-list`: The town Santa takes one child every Christmas. Would you rename him? PART 1. Made-up story. Comment LIST if you want the rest.  (#inthistown #storytime #christmasstory #santastory #twistending)
- `story-gift-box`: One gift under the tree is never opened. Would you give it away? PART 1. Made-up story. Comment TAG if you want the rest.  (#inthistown #storytime #christmasstory #giftstory #twistending)
- `story-snow-street`: Snow falls on one street only. Would you wait for your dad or wish for a neighbour? PART 1. Made-up story. Comment SNOW if you want the rest.  (#inthistown #storytime #christmasstory #warmstory #snowstory)
- `story-carol-wrong`: The town sings one carol wrong every Christmas. Would you sing the right words? PART 1. Made-up story. Comment SING if you want the rest.  (#inthistown #storytime #christmasstory #carolstory #twistending)
- `story-dinner-stay`: Nobody leaves the Christmas table before midnight. Would you take the empty seat? PART 1. Made-up story. Comment PLATE if you want the rest.  (#inthistown #storytime #christmasstory #dinnerstory #twistending)

## Voice and sound

- Engine: **Kokoro v1.0** (`kokoro-onnx 0.6.1`, 24 kHz), separate voices for narrator and characters; SFX sit under the voice; no music.
- `story-santa-list`: narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, oldman=`am_onyx`, woman=`bf_emma`
- `story-gift-box`: narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, woman=`bf_emma`, oldman=`am_onyx`
- `story-snow-street`: narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, woman=`bf_emma`, oldman=`am_onyx`, man=`bm_george`
- `story-carol-wrong`: narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, oldman=`am_onyx`, woman=`bf_emma`
- `story-dinner-stay`: narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, woman=`bf_emma`

## Whisper check

`openai-whisper` `base.en` run locally on the final mix of every story and again on every rendered MP4. Every one of the 21 spoken lines per story was heard word for word and lands inside its shot; word timings drive the captions:

| Story | Mix lines word for word | Avg word accuracy | Transcript |
| --- | --- | --- | --- |
| `story-santa-list` | 21/21 | 1.0 | `docs/transcripts-2026-12-26-christmas/story-santa-list.whisper.json` |
| `story-gift-box` | 21/21 | 1.0 | `docs/transcripts-2026-12-26-christmas/story-gift-box.whisper.json` |
| `story-snow-street` | 21/21 | 1.0 | `docs/transcripts-2026-12-26-christmas/story-snow-street.whisper.json` |
| `story-carol-wrong` | 21/21 | 1.0 | `docs/transcripts-2026-12-26-christmas/story-carol-wrong.whisper.json` |
| `story-dinner-stay` | 21/21 | 1.0 | `docs/transcripts-2026-12-26-christmas/story-dinner-stay.whisper.json` |

Whisper word timings are used for caption timing (stored in `src/episodes/generated/<slug>.audio.json`).

## Files in the release

- `story-santa-list.mp4`, `story-santa-list-contact-sheet.jpg`
- `story-gift-box.mp4`, `story-gift-box-contact-sheet.jpg`
- `story-snow-street.mp4`, `story-snow-street-contact-sheet.jpg`
- `story-carol-wrong.mp4`, `story-carol-wrong-contact-sheet.jpg`
- `story-dinner-stay.mp4`, `story-dinner-stay-contact-sheet.jpg`

No TikTok post was created or scheduled for this batch. Nothing is built for any day after 2026-12-26.
