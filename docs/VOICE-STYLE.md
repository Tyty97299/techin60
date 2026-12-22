# In This Town voice style ("storytime" layer)

Goal: sound like a real person talking to the camera in a TikTok storytime, not a
narrator reading a script. Implemented in `scripts/storytime.py` and used by
`scripts/tts.py` automatically for every `in-this-town` episode (pass
`--style flat` to get the old narrator read).

## 1. Voice and tone

| Setting | Value |
|---|---|
| Voice | `en-US-AvaMultilingualNeural` (young, casual, close-mic) |
| Base rate | `+24%` (fast, chatty; the old narrator read was Andrew at `+38%`) |
| Base pitch | `+3Hz` (slightly brighter, not neutral news pitch) |
| Energy | uneven on purpose: every chunk gets a small deterministic rate jitter (-3..+3 %) and pitch jitter (-2..+2 Hz) |

No announcer voice, no constant even cadence. The old flat read was one long
clip per shot at one fixed rate; the new layer makes one short clip per phrase
and changes pace inside the shot.

## 2. Per-line timing rules

Each scene line is split into spoken chunks (one sentence or less, ~1-4 words
for punch lines, short clause after a comma when a sentence is long). For
every chunk:

| Situation | Rate | Pitch | Gap after |
|---|---|---|---|
| Normal chat | base `+24%` ± jitter | `+3Hz` ± jitter | sentence 0.11 s |
| Clause ending in comma / dash | base | base | 0.07 s |
| List or joke (line has 2+ commas, or 2+ "and") | base `+7%` | base | sentence gap |
| ALL-CAPS word (e.g. `PART 2`, `CLEAR GLASS`) | base `-5%` | `+14Hz` | 0.04 s, volume `+12%` |
| Short punch line (<=4 words, not first, not twist) | base `-4%` | base | 0.16 s hold |
| Ellipsis "..." at chunk end | extra `-6%` | base | +0.10 s hesitation beat |
| Twist shot (`twist: true`) and end lockup (`end: true`) | base `-6%`, pitch `-3Hz` | slower, lower | sentence gap |

Per-scene speed override: `"voiceRate": "+31%"` on a scene replaces the base rate
for that shot (only chunks' relative deltas still apply). Use it when a line
needs to fit the 3.07 s shot. Example: `s1-19` twist at `+31%` (twist delta still
makes it slower than the chat lines), `s1-03` at `+36%`.

Every TTS clip is trimmed at both ends (0.05 s lead / 0.12 s tail around the
recognised words), so all pauses in the track are our own gaps, not the silent
ends of the TTS service.

Line fits: `scripts/tts.py` and `scripts/alloc_v4.py` check
`voiceStart + clip duration + voiceTail <= shot seconds` for every shot.

## 3. Writing rules for lines (punctuation drives the read)

* Write like speech: contractions (`didn't`, `Here's` is not allowed in the trick
  line, keep "Here is the trick"), short sentences, cut paper-only filler.
* `,` = a short breath (the chunk gap), `...` = hesitation (slower chunk +
  longer beat), `?` = rising question chunk, ALL CAPS word = hit harder.
* Written cues, never shown in captions:
  * `[pause 0.30]` real silence of 0.30 s at a beat
  * `[breath]` quiet soft exhale
  * `[huh]` soft quiet "huh?"
  * `[laugh]` soft small laugh
  * `[sigh]` quiet breath out

Example (story-mirror-midnight):
`"Mum whispered... 'You were the reflection all along.'"`,
`"I stepped in. [pause 0.12] The glass sealed shut."`

## 4. Non-word sounds

Cues are synthesized with the same voice at a much lower volume and mixed under
the words inside the scene clip:

| Cue | Spoken | Rate | Pitch | Volume | Gap after |
|---|---|---|---|---|---|
| `[breath]` | "huh" | `+14%` | `+0Hz` | `-55%` | 0.08 s |
| `[huh]` | "Huh?" | `+6%` | `+4Hz` | `-32%` | 0.08 s |
| `[laugh]` | "ha ha" | `+16%` | `+6Hz` | `-38%` | 0.06 s |
| `[sigh]` | "huh" | `-8%` | `-4Hz` | `-52%` | 0.10 s |

Cues are excluded from caption word timings. Use them sparingly (1 per story,
where the story needs a beat).

## 5. Mix levels (close-mic, voice forward)

In `src/engine/theme.ts`:

| Layer | Level |
|---|---|
| Voice | `1.0` (full forward) |
| SFX | whoosh 0.18, click 0.13, pop 0.16, ding 0.19, boing 0.19, boom 0.21, knock 0.27, bell 0.19 (about 18 % / -1.7 dB lower than before) |
| Music bed | none in In This Town stories (no-music rule); other niches keep the existing ducked bed |

SFX still play under the voice; no music bed is added to story videos, so the
voice sits forward like a person close to the phone.

## 6. Sample (story-mirror-midnight)

Release `voice-sample-2026-12-22` holds:
* `story-mirror-midnight-storytime.mp4` - full 65 s, 1080x1920, 30 fps at the new setting
* `story-mirror-midnight-storytime-contact-sheet.jpg`
* `story-mirror-midnight-storytime-voice-only.mp3` - new voice layer only, all 21 lines in order
* `story-mirror-midnight-old-voice-only.mp3` - old flat narrator voice only, for side-by-side
* old full video: release `batch-2026-12-22-v4` (same slug)

Local copies: `out/voice-samples/` and `out/release/`.

## 7. Overnight builds

The overnight build (00:30 ET, one batch per night for the next day) uses this
setting for every new In This Town story: `scripts/tts.py` selects the storytime
layer by default for the `in-this-town` niche. Re-run one story with
`python3 scripts/tts.py <slug>` (add `--style flat` only for an A/B test).

## 8. Final settings (all 10 stories, 2026-12-22)

The storytime layer is now the voice for the whole run:

| Batch | Stories | Base rate | Voice |
|---|---|---|---|
| 2026-12-22 v4 voice | mirror-midnight, last-train, wish-costs, last-call, pick-your-shadow | `+24%` | `en-US-AvaMultilingualNeural` |
| 2026-12-23 voice | photo-face, night-bus, candle-diner, clock-library, letter-next | `+36%` | `en-US-AvaMultilingualNeural` |

* 12-23 shots are shorter (2.18-2.95 s, 25 shots), so that batch uses base
  `+36%`; the relative rules (fast lists +7, twist/end -6, ALL-CAPS -5 / +14Hz,
  ellipsis -6, short punch -4) are the same.
* Per-scene speed override `voiceRate` is used where a line needs to fit a short
  shot: v4 range `+30%..+48%`, 12-23 range `+40%..+70%`. Hooks, trick lines and
  end CTA lines keep their exact wording. Spoken lines use contractions
  (`didn't`, `wasn't`, `I'm`, `it's`...).
* Every line fits its shot: 0 overflows across all 10 stories. `scripts/tts.py`
  (single story) and `scripts/tts_storytime_batch.py <slugs...>` (parallel batch)
  write the mp3s + manifests with the `perf` plan for each line.
* Timing: `voiceStart` 0.05 s, `voiceTail` 0.08 s; 12-23 end shot extended by
  1-6 frames so every file is exactly 1950 frames = 65.00 s.
* Mix: voice 1.0; SFX whoosh 0.18, click 0.13, pop 0.16, ding 0.19, boing 0.19,
  boom 0.21, knock 0.27, bell 0.19; no music bed in these stories.
* Gates: `node scripts/check-v4.mjs` passes the 5 v4 stories (storytime voice +
  rate allowed); `node scripts/sanity.mjs <10 slugs>` passes 10/10 with 0
  safe-zone exits.

### Voice releases

* `batch-2026-12-22-v4-voice` - 5 MP4s + 5 contact sheets (mirror-midnight,
  last-train, wish-costs, last-call, pick-your-shadow), storytime voice.
* `batch-2026-12-23-voice` - 5 MP4s + 5 contact sheets (photo-face, night-bus,
  candle-diner, clock-library, letter-next), storytime voice.
* `voice-sample-2026-12-22` - first sample (mirror-midnight plus old/new
  voice-only clips).
