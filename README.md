# Tech in 60 — video engine (@tylian.dev)

Remotion (React + TypeScript) engine for Tylian's daily TikTok series **Tech in 60**.
It turns a small JSON episode script into a full 1080×1920, 30 fps, **65 s** vertical video with:

- **Visual storytelling** — full-screen shots with slow Ken Burns moves, 3D camera tilts on AI images, push-in zooms toward a focus point (e.g. dive into a monitor screen and come out inside the pixel grid), code-drawn animated diagrams, **8-bit pixel-art scenes drawn in code**, a **2D cartoon character in a 3D room with a moving 3D camera**, bold kinetic headlines, callouts and number counters.
- **Voice-over** — one consistent narrator (`en-US-AndrewMultilingualNeural`, rate `+8%`) generated with the free `edge-tts` package, one clip per scene, placed at the scene start.
- **Captions** — three styles per episode: clean lower-third captions (default), big word-by-word **pop captions**, or none. All synced word by word to the voice (edge-tts word boundaries).
- **Sound** — a subtle synthesized music bed (ducked under the voice), whooshes on zoom transitions, soft clicks/pops on text and diagram beats.
- **Branding** — dark modern look, per-topic accent colours, `TECH IN 60` tag, progress line, end card with `TECH IN 60`, `@tylian.dev` and a pulsing follow button.
- **Three content lanes** — `exaggerated` (absurd claim, deadpan escalation, then the real facts), `whatIf` (real consequences of a tech what-if), `explainer` (how a thing works).

Demo episode: **"How pixels make a screen"** → [`pixels-demo.mp4`](pixels-demo.mp4) (60.0 s, kept as the first demo). All episodes from 2026-12-18 are **65.0 s**.

Daily batch 2026-12-18 (11 episodes, 65 s): see [`src/episodes/batch.json`](src/episodes/batch.json) and the **batch-2026-12-18** GitHub release.

| # | slug | category | experiment |
| --- | --- | --- | --- |
| 1 | `exag-cheap-charger` | exaggerated | YES — POV hook |
| 2 | `exag-nuclear-earbuds` | exaggerated | YES — 8-bit pixel-art visual style |
| 3 | `exag-lightning-phone` | exaggerated | baseline |
| 4 | `exag-combine-lawn` | exaggerated | baseline |
| 5 | `exag-liquid-nitrogen-soda` | exaggerated | baseline |
| 6 | `exag-hurricane-hands` | exaggerated | baseline |
| 7 | `whatif-internet-day` | whatIf | baseline |
| 8 | `whatif-no-battery-phone` | whatIf | YES — big word-by-word pop captions |
| 9 | `whatif-computers-never-existed` | whatIf | baseline |
| 10 | `explainer-wifi-radio` | explainer | baseline |
| 11 | `explainer-touchscreen` | explainer | YES — 2D cartoon character in a 3D room |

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
