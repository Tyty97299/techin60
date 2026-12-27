# In This Fucking Town - batch 2026-12-27 (5 new stories, 65 s)

Five new Part 1 stories for 2026-12-27 under **In this fucking town** (handle `in.this.fucking.town`). Each is 65.00 s, 1080x1920, 30 fps, H.264 + AAC, 22 shots, with the new opener (one wide frame, no cut, 7-word text hook + shock number, first cut at 2.6 s), the flat-claim rule, the gut-punch twist at 45.0 s, the callback line, the silent sting and the two-word ask card cut in the last 2 s. Earlier releases are unchanged.

| Slot (ET) | # | Story | Slug | Rule | Vote | Comment word |
| --- | --- | --- | --- | --- | --- | --- |
| 08:00 ET | 1 | The Tab | `story-diner-tab` | In this fucking town, you pay nine dollars unless you clean. | PAY or WASH | **HATTIE** |
| 11:00 ET | 2 | The Gate | `story-town-gate` | In this fucking town, the gate costs one name. Unless you swap. | CAL or SWAP | **CAL** |
| 14:00 ET | 3 | One Song | `story-noon-song` | In this fucking town, one song plays at noon unless you dance. | DANCE or STOP | **WALTER** |
| 17:00 ET | 4 | Lost Names | `story-lost-names` | In this fucking town, letters take one name. Unless you sign. | AGNES or TOBIN | **AGNES** |
| 20:00 ET | 5 | One Word | `story-library-word` | In this fucking town, libraries take one word. But say it. | JUDE or PERCY | **JUDE** |

## Captions (hook line + comment word)

- `story-diner-tab`: **Hook:** In this fucking town, you pay nine dollars unless you clean.  
  **Caption:** A diner charges nine dollars unless you clean one plate. Whose name did Gail wipe clean? PART 1. Made-up story. Comment HATTIE if you want the rest.  
  **Question:** Whose name did Gail wipe clean?  **Comment word:** HATTIE  
  **Hashtags:** #inthistown #storytime #dinertown #familytwist #twistending
- `story-town-gate`: **Hook:** In this fucking town, the gate costs one name. Unless you swap.  
  **Caption:** The town gate opens at nine for the price of one name. Who forgot Jonas at the gate? PART 1. Made-up story. Comment CAL if you want the rest.  
  **Question:** Who forgot Jonas at the gate?  **Comment word:** CAL  
  **Hashtags:** #inthistown #storytime #towngate #brotherstory #twistending
- `story-noon-song`: **Hook:** In this fucking town, one song plays at noon unless you dance.  
  **Caption:** Every noon the square plays one song for the person you miss. Who danced for Ivy's mom every day? PART 1. Made-up story. Comment WALTER if you want the rest.  
  **Question:** Who danced for Ivy's mom every day?  **Comment word:** WALTER  
  **Hashtags:** #inthistown #storytime #warmstory #townsquare #heartwarming
- `story-lost-names`: **Hook:** In this fucking town, letters take one name. Unless you sign.  
  **Caption:** Letters at the post office cost one name. Whose name did Tobin sign for? PART 1. Made-up story. Comment AGNES if you want the rest.  
  **Question:** Whose name did Tobin sign for?  **Comment word:** AGNES  
  **Hashtags:** #inthistown #storytime #postoffice #familytwist #twistending
- `story-library-word`: **Hook:** In this fucking town, libraries take one word. But say it.  
  **Caption:** The library fines every book one word you must say aloud. Whose name was written on Percy's fine slip? PART 1. Made-up story. Comment JUDE if you want the rest.  
  **Question:** Whose name was written on Percy's fine slip?  **Comment word:** JUDE  
  **Hashtags:** #inthistown #storytime #librarytown #brotherstory #twistending

## Voice and sound

- Engine: **Kokoro v1.0** (`kokoro-onnx 0.6.1`, 24 kHz), separate voices for narrator and characters; SFX sit under the voice; no music bed.
- `story-diner-tab`: narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, woman=`bf_emma`, oldman=`am_onyx`
- `story-town-gate`: narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, oldman=`am_onyx`
- `story-noon-song`: narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, woman=`bf_emma`, oldman=`am_onyx`
- `story-lost-names`: narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, oldman=`am_onyx`
- `story-library-word`: narrator=`af_heart`, hero=`af_bella`, child=`af_sky`, woman=`bf_emma`

## Whisper check

`openai-whisper` `base.en` run locally on the final mix of every story and again on every rendered MP4. Every spoken line per story was heard word for word and lands inside its shot; word timings drive the captions:

| Story | Mix lines word for word | Avg word accuracy | Transcript |
| --- | --- | --- | --- |
| `story-diner-tab` | 22/22 | 1.0 | `docs/transcripts-2026-12-27/story-diner-tab.whisper.json` |
| `story-town-gate` | 22/22 | 1.0 | `docs/transcripts-2026-12-27/story-town-gate.whisper.json` |
| `story-noon-song` | 22/22 | 1.0 | `docs/transcripts-2026-12-27/story-noon-song.whisper.json` |
| `story-lost-names` | 22/22 | 1.0 | `docs/transcripts-2026-12-27/story-lost-names.whisper.json` |
| `story-library-word` | 22/22 | 1.0 | `docs/transcripts-2026-12-27/story-library-word.whisper.json` |

## MP4 check (after the CI render)

After the render, every MP4 was downloaded from this release and checked again with `openai-whisper` `base.en` (PASS on all 5: 22/22 scenes, average word accuracy 1.000) and with ffprobe: H.264, 1080x1920, 30 fps, 1950 frames, AAC 48 kHz, 65.003 s each.


## Files in the release

- `story-diner-tab.mp4`, `story-diner-tab-contact-sheet.jpg`
- `story-town-gate.mp4`, `story-town-gate-contact-sheet.jpg`
- `story-noon-song.mp4`, `story-noon-song-contact-sheet.jpg`
- `story-lost-names.mp4`, `story-lost-names-contact-sheet.jpg`
- `story-library-word.mp4`, `story-library-word-contact-sheet.jpg`

No TikTok post was created or scheduled for this batch. Nothing is built or planned for any later day.
