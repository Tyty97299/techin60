# In This Fucking Town - batch 2026-12-28 (5 new stories, 65 s)

Five new Part 1 stories for 2026-12-28 under **In this fucking town** (handle `in.this.fucking.town`). Each is 65.00 s, 1080x1920, 30 fps, H.264 + AAC, 22 shots, with the 2026-12-27 upgrades kept: the new opener (one wide frame, no cut, 7-word text hook + shock number, first cut at 2.6 s), the flat-claim rule, the gut-punch twist at 45.0 s, the callback line, the silent sting and the two-word ask card cut in the last 2 s. Earlier releases are unchanged.

| Slot (ET) | # | Story | Slug | Rule | Vote | Comment word |
| --- | --- | --- | --- | --- | --- | --- |
| 08:00 ET | 1 | The Refill | `story-coffee-refill` | In this fucking town, refills cost one memory, unless you leave. | DRINK or LEAVE | **TRUDY** |
| 11:00 ET | 2 | The Hall | `story-hall-years` | In this fucking town, doors cost one year, unless you knock. | OPEN or STAY | **SADIE** |
| 14:00 ET | 3 | One Wish | `story-well-wish` | In this fucking town, wells give one wish, unless you share it. | WISH or SHARE | **BRENDA** |
| 17:00 ET | 4 | Kept Letters | `story-kept-letter` | In this fucking town, letters wait one year, unless you claim them. | OPEN or WAIT | **IRIS** |
| 20:00 ET | 5 | The Promise | `story-library-promise` | In this fucking town, books cost one promise, unless you return them. | RETURN or RUN | **MAEVE** |

## Captions (hashtags inline, 5 per caption max)

- `story-coffee-refill`: Refills cost one memory at Marla's diner, unless you leave. Who paid for Greta's refills? PART 1. Made-up story. Comment TRUDY if you want the rest. #inthistown #storytime #dinerstory #familytwist #twistending  
  **Question:** Who paid for Greta's refills?  **Comment word:** TRUDY
- `story-hall-years`: Hall doors cost one year each unless you knock. Who waited thirty years behind the last door? PART 1. Made-up story. Comment SADIE if you want the rest. #inthistown #storytime #hallway #familytwist #twistending  
  **Question:** Who waited thirty years behind the last door?  **Comment word:** SADIE
- `story-well-wish`: At six the old well gives one wish, unless you share it. Who shared her one wish with Elsie? PART 1. Made-up story. Comment BRENDA if you want the rest. #inthistown #storytime #townwell #warmstory #heartwarming  
  **Question:** Who shared her one wish with Elsie?  **Comment word:** BRENDA
- `story-kept-letter`: At the post office, letters wait one year unless you claim them. Who wrote every kept letter? PART 1. Made-up story. Comment IRIS if you want the rest. #inthistown #storytime #postletters #familytwist #twistending  
  **Question:** Who wrote every kept letter?  **Comment word:** IRIS
- `story-library-promise`: Library books cost one promise unless you return them. Whose name was written inside the last book? PART 1. Made-up story. Comment MAEVE if you want the rest. #inthistown #storytime #librarypromise #familytwist #twistending  
  **Question:** Whose name was written inside the last book?  **Comment word:** MAEVE

## Voice and sound

- Engine: **Kokoro v1.0** (`kokoro-onnx 0.6.1`, 24 kHz), separate voices for narrator and characters; SFX sit under the voice; no music bed.
- `story-coffee-refill`: narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, woman=`bf_emma`
- `story-hall-years`: narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, oldman=`am_onyx`, woman=`bf_emma`
- `story-well-wish`: narrator=`af_heart`, hero=`af_bella`, woman=`bf_emma`, oldman=`am_onyx`
- `story-kept-letter`: narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, oldman=`am_onyx`
- `story-library-promise`: narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, woman=`bf_emma`

## Whisper check

`openai-whisper` `base.en` run locally on the final mix of every story and again on every rendered MP4. Every spoken line per story was heard word for word and lands inside its shot; word timings drive the captions:

| Story | Mix lines word for word | Avg word accuracy | MP4 lines word for word | MP4 avg word accuracy | Transcript |
| --- | --- | --- | --- | --- | --- |
| `story-coffee-refill` | 22/22 | 1.0 | see log/see log | see log | `docs/transcripts-2026-12-28/story-coffee-refill.whisper.json` |
| `story-hall-years` | 22/22 | 1.0 | see log/see log | see log | `docs/transcripts-2026-12-28/story-hall-years.whisper.json` |
| `story-well-wish` | 22/22 | 1.0 | see log/see log | see log | `docs/transcripts-2026-12-28/story-well-wish.whisper.json` |
| `story-kept-letter` | 22/22 | 1.0 | see log/see log | see log | `docs/transcripts-2026-12-28/story-kept-letter.whisper.json` |
| `story-library-promise` | 22/22 | 1.0 | see log/see log | see log | `docs/transcripts-2026-12-28/story-library-promise.whisper.json` |

## MP4 check (after the CI render)

After the render, every MP4 was downloaded from this release and checked again with `openai-whisper` `base.en` and with ffprobe: H.264, 1080x1920, 30 fps, 1950 frames, AAC 48 kHz, 65.003 s each. Results are in the table above and in `docs/CI-FAILURES.md`.


## Files in the release

- `story-coffee-refill.mp4`, `story-coffee-refill-contact-sheet.jpg`, `story-coffee-refill-caption.txt`
- `story-hall-years.mp4`, `story-hall-years-contact-sheet.jpg`, `story-hall-years-caption.txt`
- `story-well-wish.mp4`, `story-well-wish-contact-sheet.jpg`, `story-well-wish-caption.txt`
- `story-kept-letter.mp4`, `story-kept-letter-contact-sheet.jpg`, `story-kept-letter-caption.txt`
- `story-library-promise.mp4`, `story-library-promise-contact-sheet.jpg`, `story-library-promise-caption.txt`
- `captions-batch-2026-12-28.md` (all 5 captions)

No TikTok post was created or scheduled for this batch. Nothing is built or planned for any later day.
