# In This Town — storytime video engine (@tylian.dev)

> **Voice setting (new, 2026-12-22):** overnight In This Town builds use the storytime voice layer (`scripts/storytime.py`, `scripts/tts.py` default for this niche): young casual voice `en-US-AvaMultilingualNeural` at +24%, short uneven chunks, real beats, quiet breaths, SFX pulled down under the voice. Details: [docs/VOICE-STYLE.md](docs/VOICE-STYLE.md). Samples and voice batches: releases `voice-sample-2026-12-22`, `batch-2026-12-22-v4-voice` and `batch-2026-12-23-voice`.


Remotion (React + TypeScript) engine for Tylian's daily TikTok series **"In this town..."**:
65 s viral storytime shorts with Roblox-style blocky 3D characters.

> **Channel focus (from 2026-12-22):** this channel is now **"In this town..." Part 1 stories only**.
> The old **Tech in 60** tech-fact format is retired; old episodes, docs and releases
> (for example `batch-2026-12-22`) stay untouched as an archive. Every new video is one
> standalone, made-up **Part 1** story built on a new absurd town rule.

## Next batch — `batch-2026-12-29` template (question hook + one-word comment gate, 65 s)

Two format changes for the next batch, taken from the @speedy_explainer reel (1.1K likes, 814 comments in one day) — notes in [`docs/inspiration/2026-12-28-speedy-explainer.md`](docs/inspiration/2026-12-28-speedy-explainer.md). Earlier batches are untouched.

1. **Question hook in the first second.** The first frame and the first spoken line are the story's central question (for example "Whose name was written inside the last book?"), then the story answers it. The rule moves to shot 2 (person at risk by 6 s). Keep 65.0 s, Kokoro voices, the 3D glow look and the twist at 45 s.
2. **One-word comment gate.** Every story ends with ONE word in capitals — the twist character's name (for example `MAEVE`) — spoken in the last 2.1 s (`Comment MAEVE.`), shown big on screen at the end (`COMMENT MAEVE`), and written in the caption as `COMMENT MAEVE`. At most 5 hashtags, inline.

- **Template:** [`scripts/stories_1229.py`](scripts/stories_1229.py) (`apply_template`), voice fit [`scripts/fit_1229.py`](scripts/fit_1229.py), gate [`scripts/check-1229.mjs`](scripts/check-1229.mjs).
- **Sample (not scheduled or posted):** [`out/sample-library-promise.mp4`](out/sample-library-promise.mp4), a re-cut of `story-library-promise`; script, timings and caption in [`docs/stories-2026-12-29-template.md`](docs/stories-2026-12-29-template.md).
- **Rules:** [`docs/STYLE-SHEET.md`](docs/STYLE-SHEET.md) sections 2, 7 and 12; [`docs/in-this-town-format.md`](docs/in-this-town-format.md) section 11; [`docs/hooks.md`](docs/hooks.md) formula 27.

## Current pass — `batch-2026-12-22-v4` (experiment remake of today's 5 stories, 65 s)

Remake of today's 5 stories for the swapped TikTok slots (16:00Z, 19:00Z, 22:00Z, 2026-12-23 01:00Z) plus the live 13:00Z story as a backup. Release: **`batch-2026-12-22-v4`**. Each story tests one clear idea: rule-first hook, a labelled **THE TRICK** beat at shot 11 (about 31 s), and one capitalised comment word at the end of the caption.

- **Inspiration:** [`docs/inspiration/2026-12-22-pedrambuilds-reels-studio.md`](docs/inspiration/2026-12-22-pedrambuilds-reels-studio.md) — the @pedrambuilds "Reels Studio" reel: numbered recipe, labelled "the trick", named system, style sheet, one comment keyword.
- **Style sheet:** [`docs/STYLE-SHEET.md`](docs/STYLE-SHEET.md) — the living "In This Town" rules (hook timing, shot length, camera motion, caption rhythm, sound, CTA word, colour). Every episode carries a one-line style-sheet check in the batch notes.
- **Docs:** [`docs/stories-2026-12-22-v4.md`](docs/stories-2026-12-22-v4.md), [`docs/release-notes-batch-2026-12-22-v4.md`](docs/release-notes-batch-2026-12-22-v4.md).
- **Comment words:** `story-mirror-midnight` PART 2, `story-last-train` TOWN, `story-wish-costs` RULE, `story-last-call` TOMORROW, `story-pick-your-shadow` SHADOW.
- **Gate:** `node scripts/check-v4.mjs`; timing with `node scripts/alloc_v4.py` + `node scripts/finalize_v4.mjs`; sanity with `node scripts/sanity.mjs <slugs>`.
- **Build rule from 2026-12-22:** future Tech in 60 / In This Town batches are built only overnight, one per night for the next day. This remake is only for today.

## Next batch — `batch-2026-12-24` (5 stories, plain rule + personal choice, 65 s)

Built on the clear winner from 2026-12-21 (`story-elevator-remembers`, 1,285 views / 60 likes / 2 saves): every story is a **plain spoken town rule** (8 words or fewer, first word at 0.05 s, readable with the sound off) plus **one personal choice inside one place**. Release: **`batch-2026-12-24`** on `Tyty97299/techin60`, one video per TikTok slot on 2026-12-24 ET.

| Slot (ET) | # | Slug | Rule | Set |
| --- | --- | --- | --- | --- |
| 08:00 | 1 | `story-train-voice` | In this town, the 9:15 takes your voice. | `trainPlatform` |
| 11:00 | 2 | `story-well-name` | In this town, the well keeps one name. | `wellSquare` |
| 14:00 | 3 | `story-mirror-spare` | In this town, mirrors swap faces at nine. | `mirrorHall` |
| 17:00 | 4 | `story-toy-secret` | In this town, old toys keep one secret. | `attic` |
| 20:00 | 5 | `story-shadow-lie` | In this town, every lie shrinks your shadow. | `shadowHall` |

- **Review fixes in this batch:** zero tight face close-ups (push-ins and orbits instead), 2+ people visible in every body shot, real shoulder + elbow arms with idle motion in every shot, a new composition every 1.5–1.7 s (hard cut at 1.53 s inside every 3.07 s shot), cover-ready first frame, 65.00 s each.
- **Docs:** [`docs/stories-2026-12-24.md`](docs/stories-2026-12-24.md), [`docs/release-notes-batch-2026-12-24.md`](docs/release-notes-batch-2026-12-24.md), format notes in section 10 of [`docs/in-this-town-format.md`](docs/in-this-town-format.md).
- **Gate:** `node scripts/check-v6.mjs`; hooks with `node scripts/score-story-hooks.mjs src/episodes/batch-2026-12-24.json`; timing with `node scripts/alloc_v6.py` + `node scripts/finalize_v6.mjs`.
- **Metrics:** `analytics/metrics.json` and `metrics/metrics.json` carry the real 2026-12-21 numbers and the winner pattern.

## Earlier pass — `batch-2026-12-21-v4` (two remade stories, 86 s, 7 beats)

URGENT remake of the two 2026-12-21 stories that had not posted yet: `story-forbidden-red` (17:00 ET slot, posts 17:36 ET) and `story-bell-chooses` (20:15 ET slot, posts 20:48 ET). `story-door-future` was live and is not touched. Release: **`batch-2026-12-21-v4`** on `Tyty97299/techin60`.

- **7 beats** (rule, roll call gags, but me, trigger, plan, whole town watches, flip), 86.00 s each, 34 shots, shots 1.4-2.6 s with a real camera move and a second angle every ~1.4 s.
- **Hero:** red hoodie + gold star emblem + yellow cap in both stories. **World text** on signs, banners and calendars; **comic stickers**; **viral word-by-word captions** with the stressed word in yellow.
- **Docs:** [`docs/stories-2026-12-21-v4.md`](docs/stories-2026-12-21-v4.md), [`docs/release-notes-batch-2026-12-21-v4.md`](docs/release-notes-batch-2026-12-21-v4.md), format notes in section 9 of [`docs/in-this-town-format.md`](docs/in-this-town-format.md).
- **Gate:** `node scripts/check-v5.mjs` (7 beats, 72-88 s, shot length, cut cadence, framing variety, tight-shot limit, 25-60 % multi-person shots, twist in the last 10 s).

## What the format is

- **Story engine:** the first spoken line is inside the first **1.5 s** (`voiceStart` 0.05), **8 words or fewer**,
  starts with *"In this town, ..."* and gives a clear unfair rule plus a personal stake. Then escalating beats that
  raise the stakes and end on a small question (every voice line 12 words or fewer), a twist in the **last 10 s**,
  and a cliffhanger labelled **PART 1** (made-up story) with **"Comment PART 2 if you want the rest"**.
- **Hooks:** 3 alternate hooks per story are scored 1–10 (curiosity, stake, clarity, contrast, tension) by
  `scripts/score-story-hooks.mjs`; the render always uses the best-scored hook. All 3 and their scores go in the docs.
- **3D look:** code-drawn 3D-projected scenes (`src/engine/story3d/`) with blocky Roblox-style avatars
  (red hoodie + blue jeans hero), bobble heads, cartoon expression rig (happy, shock, fear, sly, sad, angry, blank),
  blinking, eye glance and talking mouths, arms with shoulder + elbow joints, blocky hands with thumbs and an
  arm-swing walk cycle, cinematic lighting (coloured glow, rim light, flicker, fog, soft shadows, particles),
  foreground silhouettes, floor reflections and story props (phone, suitcase, brass key, rope, ticket, coin).
- **Sets (v4):** `photoStudio`, `nightBus`, `candleDiner`, `clockLibrary`, `postOffice` (new in batch 2026-12-23, one per
  story, each with its own colour accent), plus v3 `mirrorHall`, `trainPlatform`, `wellSquare` and v2 `elevatorHall`,
  `bedroom`, `doorHall`, `paintTown`, `shadowHall`, `attic`, `bellTower`.
- **Camera (v4):** a real move on every shot — `push`, `pull`, `orbit`, `snap` zoom or `whip` cut — and a second camera
  cut (`cam2`) at ~1.4–1.5 s so a new angle arrives every 2.0 s or faster; the end lockup adds `cam3`.
- **Shot variety (v4):** every shot has a framing tag (`wide`, `two`, `ots`, `low`, `high`, `insert`, `tight`); no two
  neighbouring shots share a framing, at most one tight face snap per 4 shots, and every story has a walking shot, a
  hand-touches-object shot and a wide shot of the whole set. Enforced by `scripts/check-story-shots.mjs`.
- **Output:** 1080x1920, 30 fps, H.264 + AAC, 65.00 s, voice (`en-US-AndrewMultilingualNeural`, rate `+38%`)
  plus synthesized SFX; **no music**.
- **Captions:** whole clauses stay on screen (split only on comma / sentence punctuation), key word in the episode
  accent colour, current word in the ink pill, font 48–54 px, always inside the safe zone.
- **Original stories:** every story is made up for @tylian.dev and is not copied from another creator.

## Previous batch — `batch-2026-12-23` (5 standalone Part 1 stories, v4 shots, 2026-12-23)

| Slot (ET) | # | Slug | Absurd rule | New set | Accent | Release assets |
| --- | --- | --- | --- | --- | --- | --- |
| 08:00 | 1 | `story-photo-face` | Cameras keep the last face they see. | `photoStudio` | `#FF5A5F` / `#FFD166` | `story-photo-face.mp4`, `story-photo-face-contact-sheet.jpg` |
| 11:00 | 2 | `story-night-bus` | The night bus only stops at your happiest day. | `nightBus` | `#B8F03A` / `#A26BFF` | `story-night-bus.mp4`, `story-night-bus-contact-sheet.jpg` |
| 14:00 | 3 | `story-candle-diner` | Blowing out a candle steals one year from your family. | `candleDiner` | `#FF5FA2` / `#2EE6C9` | `story-candle-diner.mp4`, `story-candle-diner-contact-sheet.jpg` |
| 17:00 | 4 | `story-clock-library` | Library books show your future on the last page. | `clockLibrary` | `#F4C95D` / `#3FD08A` | `story-clock-library.mp4`, `story-clock-library-contact-sheet.jpg` |
| 20:00 | 5 | `story-letter-next` | Letters arrive one week before you write them. | `postOffice` | `#FF4D4D` / `#FFD23F` | `story-letter-next.mp4`, `story-letter-next-contact-sheet.jpg` |

- **Format bible + style reference + shot plan + set list:** [`docs/in-this-town-format.md`](docs/in-this-town-format.md)
- **All 5 scripts, shot tables, 3 scored hooks, hashtags and caption lines:** [`docs/stories-2026-12-23.md`](docs/stories-2026-12-23.md)
- **Release notes (hashtags + chosen caption line per story):** [`docs/release-notes-batch-2026-12-23.md`](docs/release-notes-batch-2026-12-23.md)
- **Previous batch:** `batch-2026-12-22-v3` (4 stories, `docs/stories-2026-12-22-v3.md`), release untouched.
- **Earlier batch:** `batch-2026-12-22-v2` (5 stories, `docs/stories-2026-12-22-v2.md`), release untouched.
- **Daily plan for the niche:** [`docs/weekly-plan.md`](docs/weekly-plan.md) (generated by `node scripts/weekly-plan.mjs`)
- **Style reference:** Instagram reel `DhDT_0HMyEp` by `@laultimaluzz` (La Ultima Luz) — recorded in
  `docs/in-this-town-format.md`. `refs/laultimaluzz_thumb.jpg` is a **placeholder only** and is not in this workspace,
  so the look was built from Tylian's written description.

### Story pipeline

```bash
node out/build_stories_v4.mjs            # local generator: writes the 5 story JSONs + src/episodes/batch.json
node scripts/score-story-hooks.mjs      # scores all 3 hooks per story, checks scene 1 = best hook
python3 scripts/tts.py <slug>           # voice-over + word timings (edge-tts)
python3 scripts/alloc_story.py          # fits each story to 65.00 s, 2.95 s shot cap, 4.2 s end lockup
node scripts/finalize_story_batch.mjs   # marks the twist shots (start >= 55.0 s)
node scripts/check-story-shots.mjs      # v4 shot gate: framing, moves, cut cadence, walk/touch/wide, twist, new sets/rules
node scripts/sanity.mjs <slugs>         # caption + safe-zone visual sanity check
node scripts/render.mjs <slug> out/<slug>.mp4
```

Story episodes live in `src/episodes/story-*.json` with `"niche": "in-this-town"`. Their scenes use the
`"story3d"` scene type (`src/engine/story3d/Story3DScene.tsx`), which draws the whole frame in code.

---

## Quick start

Requirements: Node 20+ (tested on Node 24), Python 3 with `edge-tts`, and a Chrome/Chromium that Remotion can launch (Remotion downloads `chrome-headless-shell` on first render).

```bash
npm install

# 0. all scene images + brand fonts from src/episodes/assets.manifest.json (skips files that already exist)
node scripts/fetch-assets.mjs

# 1. voice-over (edge-tts) -> public/audio/<slug>/*.mp3 + src/episodes/generated/<slug>.audio.json
pip install --break-system-packages --user edge-tts
python3 scripts/tts.py how-pixels-make-a-screen

# 2. music bed + sound effects -> public/music/techin60-bed.wav, public/sfx/*.wav (66 s = 65 s + tail)
node scripts/generate-sfx.mjs 66

# 3. preview in Remotion Studio
npm run studio

# 4. render the episode (H.264 MP4 with AAC audio)
node scripts/render.mjs how-pixels-make-a-screen pixels-demo.mp4
#    or: npx remotion render src/index.ts how-pixels-make-a-screen out/episode.mp4
```

Check frames before a full render:

```bash
node scripts/stills.mjs how-pixels-make-a-screen 75 300 450 680 1065 1233 1581 1730
# -> out/stills/how-pixels-make-a-screen_f0075.jpg ...
```

> Linux note: if Chrome fails to start with `libnspr4.so: cannot open shared object file`, install the browser libraries (`libnss3`, `libnspr4`, …) or point `LD_LIBRARY_PATH` at them. On macOS/Windows nothing extra is needed.

---

## Project layout

```
src/
  index.ts                 registerRoot
  Root.tsx                 one <Composition> per episode (id = episode slug)
  TechIn60.tsx             the episode composition: scenes, voice, music ducking, sfx, brand tag
  episodes/
    <slug>.json            <- one episode script per video (edit this)
    generated/<slug>.audio.json   <- written by scripts/tts.py
    batch.json             batch list: slug, title, category, experiment, publish slot
    assets.manifest.json   image + font URLs downloaded by scripts/fetch-assets.mjs
    index.ts               episode registry (add new episodes here)
  engine/
    types.ts               episode script format (TypeScript types)
    theme.ts               colours, fonts, safe area, audio levels
    timing.ts              scene timing, caption chunking, word timings
    fonts.ts               loads public/fonts (Anton, Inter, JetBrains Mono)
    SceneRouter.tsx        maps scene.type -> component, adds captions
    components/            CameraImage, Captions, KineticHeadline, Callouts, Overlays, Sfx
    scenes/
      KenBurnsScene.tsx        (a) full-screen image, slow zoom/pan, optional 3D tilt
      PushInScene.tsx          (b) push-in zoom to a focus point (+ cross-fade into the next shot)
      RgbMixDiagram.tsx        (c) additive RGB mixing diagram
      ColorCounterDiagram.tsx  (c) animated bar / number counter (256^3 = 16,777,216)
      WaveBitsDiagram.tsx      (c) carrier wave carrying bits (0 = same phase, 1 = flipped 180°)
      KineticTextScene.tsx     (d) bold kinetic text lines
      EndCardScene.tsx         (e) end card: TECH IN 60, @tylian.dev, follow button
      PixelArtScene.tsx        (f) 8-bit pixel-art animation drawn in code on a 36x64 grid
                               variants: reactor, earbuds, explosion, touchGrid, wifi, phoneBattery, typewriter
      Cartoon3DScene.tsx       (g) 2D SVG cartoon character in a CSS 3D room, moving 3D camera
scripts/
  fetch-assets.mjs         downloads all images + fonts from the manifest (skips existing files)
  tts.py                   edge-tts voice-over + word timings + fit check
  generate-sfx.mjs         synthesizes the music bed and sfx WAVs (no samples, no deps)
  render.mjs               bundle + render to MP4
  stills.mjs               render QA still frames
.github/workflows/
  render-demo.yml          CI: fetch assets, generate voice + music, commit them back, render and publish the release
public/
  assets/                  scene images (9:16, 752x1392, upscaled to 1080x1920 at render time)
  audio/<slug>/            narration clips (generated)
  music/techin60-bed.wav   music bed (generated)
  sfx/                     whoosh / click / pop / ding (generated)
  fonts/                   Anton, Inter, JetBrains Mono (SIL Open Font License)
```

---

## Episode script format

An episode is `src/episodes/<slug>.json`:

```jsonc
{
  "slug": "how-pixels-make-a-screen",
  "title": "How pixels make a screen",
  "topic": "Displays / RGB pixels",
  "episodeNumber": 1,
  "accent": "#FFC53D",          // topic accent colour
  "accent2": "#38E1FF",         // secondary accent
  "voice": "en-US-AndrewMultilingualNeural",
  "rate": "+8%",
  "voiceStart": 0.25,           // default: voice starts 0.25 s after each scene starts
  "category": "exaggerated",    // "exaggerated" | "whatIf" | "explainer" (metadata)
  "hookStyle": "shock claim",   // free label, e.g. "POV" | "question" | "shock claim"
  "experiment": "...",          // what this video tests, if it is an experiment
  "captionStyle": "lowerThird", // "lowerThird" (default) | "pop" (big word-by-word) | "none"
  "publishAt": "08:00",         // planned slot, metadata only
  "scenes": [ /* ... */ ]
}
```

Every scene has `id`, `type`, `seconds`, `voice` (the narration line), optional `voiceStart`, `voiceTail` (free time after the voice, default 0.30 s) and optional `sfx` cues (`{ "at": seconds, "name": "whoosh" | "click" | "pop" | "ding", "volume": 0..1 }`).

### Scene types

| `type` | What it draws | Main fields |
| --- | --- | --- |
| `kenBurnsImage` | (a) Full-screen image with a slow zoom / pan | `asset`, `fromZoom`, `toZoom`, `fromFocus`, `toFocus`, `headline`, `callouts`, `stat`, `assetSize` |
| `pushIn` | (b) Push-in zoom toward a focus point; optional cross-fade + zoom-out into `exitTo` for an "infinite zoom" cut | `asset`, `focus {x,y}`, `fromZoom`, `toZoom`, `zoomEndsAt`, `exitTo`, `exitBlend`, `reticleLabel` |
| `diagram` | (c) Code-drawn diagram: `"rgbMix"`, `"colorCounter"` or `"waveBits"` | `diagram`, `config` (see below) |
| `kineticText` | (d) Bold kinetic text lines over an image or the brand backdrop | `asset` (optional), `lines: [{text, highlight}]`, `footer` |
| `endCard` | (e) End card: preview strip, `TECH IN 60`, `@tylian.dev`, follow button | `headline`, `cta`, `handle`, `strip` |
| `pixelArt` | (f) 8-bit pixel art animated in code: `"reactor"`, `"earbuds"`, `"explosion"`, `"touchGrid"`, `"wifi"`, `"phoneBattery"`, `"typewriter"` | `variant`, `headline`, `color` |
| `cartoon3d` | (g) 2D cartoon character in a 3D room; camera yaw/pitch/dolly move over the scene | `prop` (`"phone"` or `"charger"`), `fromYaw`, `toYaw`, `fromPitch`, `toPitch`, `fromDolly`, `toDolly`, `headline` |

`kenBurnsImage` also accepts `tilt3d: {fromRotateY, toRotateY, fromRotateX, toRotateX, fromZ, toZ}` for a 3D camera move on the photo.

Focus points and callout positions are `0..1` frame/image coordinates (`{x: 0.5, y: 0.5}` = centre).

**Overlays on image scenes**

- `headline`: `{ "text": "YOUR SCREEN IS LYING TO YOU", "highlight": "LYING", "position": "top", "startAt": 0.12, "size": 150 }` — words slam in one by one, the highlighted word takes the accent colour.
- `callouts`: `[{ "label": "RED", "x": 0.335, "y": 0.345, "pointerTo": {"x": 0.345, "y": 0.485}, "startAt": 0.9, "color": "#FF3B4E" }]` — label pill + dotted pointer + dot; add `"radius": 78` to draw a highlight ring instead (see `pixelgrid`).
- `stat`: `{ "kicker": "ONE 4K SCREEN", "value": 8294400, "label": "PIXELS", "note": "3840 × 2160", "startAt": 0.55, "countSeconds": 1.7 }` — animated number counter.

**Diagram configs**

- `rgbMix`: `kicker`, `title`, and beats in seconds after the scene starts: `redOn`, `greenOn`, `blueOn`, `yellow`, `cyan`, `magenta`, `white`, `strengthDemo`. Set the beats to the moment the narrator says the word (word timings are in `src/episodes/generated/<slug>.audio.json`). The diagram plays its own clicks/pops/ding.
- `colorCounter`: `kicker`, `title`, `level` (256), `total` (16777216), `totalShort` ("16.7 MILLION"), `totalLabel` ("COLORS"), `note` ("256 × 256 × 256"), and optional beats `barsStart`, `multiplyAt`, `totalStart`, `totalEnd`, `labelAt`.
- `waveBits`: `kicker`, `title`, `bits` (e.g. `"101100101"`), `cycles` (carrier cycles across the screen, default 7), `bitSeconds` (default 0.55). The wave flips 180° for every 1 and stays in phase for every 0.

---

## Add a new episode

1. **Copy the demo script** to `src/episodes/<slug>.json` and edit `slug`, `title`, `topic`, `accent`/`accent2`, scenes and voice lines. Keep the same `voice` and `rate` for every episode so the narrator stays consistent.
2. **Add images** to `public/assets/` (9:16, e.g. 752×1392 or 1080×1920). Reference them as `"assets/<file>"`. If the size is not 752×1392, add `"assetSize": [width, height]` to the scene.
3. **Write the voice lines** and pick scene lengths. A good rhythm for 65 s: hook (≈6 s) → 6–7 story scenes → end card (6.5 s). For an exaggerated episode: claim + escalation (≈25–30 s) → real facts + advice (≈25 s) → end card. The hook must land in the first 3 seconds. Total `seconds` must be 65 for a 65 s video (the composition length is the sum of scene `seconds`).
4. **Generate the voice-over** and check the fit table:
   ```bash
   python3 scripts/tts.py <slug>
   ```
   It prints `scene / scene s / voice end / needed / fit`. `needed = voiceStart + voice length + voiceTail`. If a line is `TOO LONG`, shorten the line or give the scene more seconds, then run it again. The script exits with code 1 while any line overflows.
5. **Align diagram beats** (optional): open `src/episodes/generated/<slug>.audio.json`, find the `start` time of the words (e.g. `"yellow."`), add `voiceStart`, and use that as the beat in the scene `config`.
6. **Register the episode** in `src/episodes/index.ts`:
   ```ts
   import myAudio from './generated/<slug>.audio.json';
   import myScript from './<slug>.json';
   // ...
   '<slug>': {script: myScript as unknown as EpisodeScript, audio: myAudio as unknown as AudioManifest},
   ```
7. **Check stills**, then **render**:
   ```bash
   node scripts/stills.mjs <slug> 75 450 1065 1730
   node scripts/render.mjs <slug> out/<slug>.mp4
   ```
   If the episode is longer than the music bed, regenerate it: `node scripts/generate-sfx.mjs <seconds>`.

---

## Voice, music and sound levels

| Layer | File | Volume in Remotion |
| --- | --- | --- |
| Voice-over | `public/audio/<slug>/<scene>.mp3` (edge-tts, 24 kHz mono) | `1.0` |
| Music bed | `public/music/techin60-bed.wav` (synth, 104 BPM, Am7–Fmaj7–Cmaj7–G6) | `0.15` while the voice speaks, `0.34` in gaps, fades in/out |
| Whoosh | `public/sfx/whoosh.wav` | `0.30–0.50` |
| Click / pop / ding | `public/sfx/click.wav`, `pop.wav`, `ding.wav` | `0.28–0.42` |

The music is ducked automatically from the voice clip timings (`src/TechIn60.tsx`), so the voice is always clearly louder. Change the levels in `AUDIO` in `src/engine/theme.ts`.

---

## Brand and safe area

- Canvas 1080×1920 @ 30 fps. TikTok UI safe area: top 170 px, bottom 380 px, right 120 px (`SAFE` in `src/engine/theme.ts`).
- Fonts: **Anton** (headlines, numbers), **Inter** (captions, labels), **JetBrains Mono** (handles, hex codes, equations).
- Accent colours come from the episode (`accent`, `accent2`). The RGB diagram uses fixed red/green/blue so the additive mixing stays true.
- Captions sit in the lower third, max ~32 characters per chunk, spoken word in the accent colour.

## CI (GitHub Actions)

`.github/workflows/render-demo.yml` renders the whole current batch on clean GitHub runners on every push to `main` that touches code, scripts, `package.json` or the episode JSON (and on manual *Run workflow*):

1. **prepare** — `node scripts/fetch-assets.mjs`, `python3 scripts/tts.py <slug>` for every batch episode (3 attempts each, edge-tts can be flaky), `node scripts/generate-sfx.mjs 66`, commits the generated assets back to `main` (`[skip ci]`), uploads them as the `assets` artifact
2. **render** — one parallel job per episode (matrix): `node scripts/render.mjs <slug> out/<slug>.mp4`
3. **publish** — downloads all videos and attaches them to the **batch-2026-12-18** release

Change the episode list in the `BATCH_SLUGS` env, the `render` matrix and `src/episodes/batch.json` when the batch changes.

## Notes

- The four scene images in `public/assets/` are AI-generated 9:16 images (752×1392) and are upscaled to 1080×1920 by the camera component. Replace them with your own renders any time — keep the file names or update the `asset` fields.
- `edge-tts` uses Microsoft's free online read-aloud service. It is free and needs no key, but it can drop a connection now and then; `scripts/tts.py` retries automatically. If a re-run gives slightly different clip lengths, re-check the fit table.
- Remotion is free for individuals and small teams; companies need a Remotion company licence (see remotion.dev/license).
