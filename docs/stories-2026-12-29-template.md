# 2026-12-29 story template — question hook + one-word comment gate (sample)

Template for the next batch, **2026-12-29**. Only two things change from 2026-12-28:

1. **Question hook in the first second.** Frame 1 and the first spoken line are the story's central question, then the story answers it.
2. **One-word comment gate.** Every story ends with ONE word in capitals (the twist character's name), spoken in the last seconds, shown big on screen at the end, and written in the caption as `COMMENT <WORD>`. At most 5 hashtags.

Everything else stays: 65.0 s (1950 frames), 22 shots, Kokoro voices, the 3D glow look, the twist at 45.0 s.

## Sample story (not scheduled, not posted)

- **Slug:** `sample-library-promise` — a re-cut of `story-library-promise` with the new hook and comment gate
- **Title:** The Promise
- **MP4:** `out/sample-library-promise.mp4` (local only; no release, no TikTok post, no schedule)
- **Release field:** `sample-2026-12-28` · **publishAt:** `null` (null = never scheduled)
- **Set:** `clockLibrary` · accent `#F4C95D` / `#3FD08A`

### Exact caption

```text
Library books cost one promise unless you return them. Whose name was written inside the last book? PART 1. Made-up story. COMMENT MAEVE #inthistown #storytime #librarypromise #familytwist #twistending
```

- Comment word (twist character's name): **MAEVE**
- Hashtags: 5 (`#inthistown #storytime #librarypromise #familytwist #twistending`)

### The two changes on screen

- **Shot 1 (0.00–2.60 s):** first frame shows `IN THIS FUCKING TOWN` + **WHOSE NAME WAS WRITTEN INSIDE THE LAST BOOK?**; voice at 0.05 s: "Whose name was written inside the last book?" (no cut inside the shot).
- **Shot 2 (2.60–6.00 s):** the town rule and the narrator: "In this town, books cost one promise, unless you return them. I am Ella."
- **Shot 22 (62.90–65.00 s):** spoken gate: "Her name was Maeve. Comment MAEVE."; on screen big: `COMMENT MAEVE` (with `ONE PROMISE` loop pill, `IN THIS FUCKING TOWN`, `PART 1 • MADE-UP STORY`).

## Script and shot list

| # | Time | Beat | Framing | Voice line | Key word |
| --- | --- | --- | --- | --- | --- |
| 1 | 0.00 s | open | wide | Whose name was written inside the last book? | name |
| 2 | 2.60 s | stake | two | In this town, books cost one promise, unless you return them. I am Ella. | promise |
| 3 | 6.00 s | people | ots | Mrs. Turner runs the library. My brother Oscar is seven. | Oscar |
| 4 | 9.00 s | people | insert | She wears a green shawl and guards the front desk. | green |
| 5 | 12.00 s | beat1 | wide | Every book costs one promise. She writes it inside. | promise |
| 6 | 15.00 s | beat1 | low | Return the book on time. You get it back. | Return |
| 7 | 18.00 s | beat1 | two | I borrowed one for Oscar. I promised to stay. | stay |
| 8 | 21.00 s | beat2 | ots | Oscar asked where Mom went. I looked away. | Mom |
| 9 | 24.00 s | beat2 | two | I borrowed a second book for his birthday. | birthday |
| 10 | 27.00 s | beat2 | high | Mrs. Turner wore her green shawl. 'Friday, Ella.' | green |
| 11 | 30.00 s | beat3 | low | I promised, 'I will keep him safe.' | safe |
| 12 | 33.00 s | beat3 | two | On Friday, Oscar fell down the stairs. | fell |
| 13 | 36.00 s | beat3 | insert | The books were late. The library took both promises. | promises |
| 14 | 39.00 s | turn | wide | I could not stay. I could not keep him safe. | stay |
| 15 | 42.00 s | vote | ots | Return the books, or run away? | run |
| 16 | 45.00 s | twist | high | She held out one more book. It was old. | book |
| 17 | 48.00 s | twist | two | Inside, Mom's name: Maeve. She never came back. | Maeve |
| 18 | 51.00 s | resolve | insert | I put every book on Mrs. Turner's desk. | desk |
| 19 | 54.00 s | consequence | low | The door opened. Mom walked in, calling, 'Ella?' | Ella |
| 20 | 57.00 s | callback | two | Books cost one promise unless you return them. | promise |
| 21 | 60.00 s | sting | low | (silent) |  |
| 22 | 62.90 s | ask | wide | Her name was Maeve. Comment MAEVE. | MAEVE |

## Checks

- **Whisper `base.en` (final mix):** 22/22 lines word for word, avg word accuracy 1.0 — transcript in `docs/transcripts-sample-1229/sample-library-promise.whisper.json`
- **Whisper `base.en` (rendered MP4):** None/None lines word for word, avg word accuracy None
- **Template gate:** `node scripts/check-1229.mjs sample-library-promise` — OK (question hook on frame 1 and line 1, rule + person by 6 s, twist at 45 s, spoken + big `COMMENT MAEVE` in the last 2.1 s, 5 inline hashtags, 1950 frames).
- **Visual sanity:** `node scripts/sanity.mjs sample-library-promise` — PASS (284 sample frames, 270 boxes, 0 overlaps, 0 safe-zone exits, captions >= 48 px).
- **Typecheck:** `npx tsc --noEmit` — OK.

**Whisper transcript (final mix):**

> whose name was written inside the last book. In this town, books cost one promise unless you return them. I am Ella. Mrs. Turner runs the library. My brother Oscar is seven. She wears a green shawl and guards the front desk. Every book costs one promise. She writes it inside. Return the book on time. You get it back. I borrowed one for Oscar. I promised to stay. Oscar asked where mom went. I looked away. I borrowed a second book for his birthday. Mrs. Turner wore her green shawl. Friday Ella. I promised I will keep him safe. On Friday, Oscar fell down the stairs. The books were late, the library took both promises. I could not stay, I could not keep him safe. Return the books or run away. She held out one more book, it was old. Inside Mom's name, Maeve, she never came back. I put every book on Mrs. Turner's desk. The door opened, Mom walked in calling. Ella. Books cost one promise unless you return them. Her name was Maeve. Comment Maeve.

## How to use the template for 2026-12-29

1. In `scripts/stories_1229.py`, copy the `SAMPLE` dict: set `slug`, `base` (a 22-shot base episode), `question` + `questionScreen`, `ruleLine`, `commentWord` (the twist character's name, fresh), `askVoice` (`... Comment <WORD>.`), `captionLine` (ends `COMMENT <WORD>` + at most 5 inline hashtags) and `hashtags`.
2. Set `publishAt` only when the 2026-12-29 slots are chosen; the sample keeps `publishAt: null`.
3. `python3 scripts/stories_1229.py` → `python3 scripts/fit_1229.py` → `TRANSCRIPT_DIR=transcripts-2026-12-29 python3 scripts/whisper_check.py mix --model base.en <slug>` → `node scripts/check-1229.mjs <slug>` → `node scripts/sanity.mjs <slug>` → `node scripts/render.mjs <slug> out/<slug>.mp4`.
4. The 2026-12-28 batch, its release and its schedule are not touched.

