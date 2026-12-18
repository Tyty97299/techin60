# Tech in 60 — video engine (@tylian.dev)

Remotion (React + TypeScript) engine for Tylian's daily TikTok series **Tech in 60**.
It turns a small JSON episode script into a full 1080×1920, 30 fps, 60 s vertical video with:

- **Visual storytelling** — full-screen shots with slow Ken Burns moves, push-in zooms toward a focus point (e.g. dive into a monitor screen and come out inside the pixel grid), code-drawn animated diagrams, bold kinetic headlines, callouts and number counters.
- **Voice-over** — one consistent narrator (`en-US-AndrewMultilingualNeural`, rate `+8%`) generated with the free `edge-tts` package, one clip per scene, placed at the scene start.
- **Captions** — clean lower-third captions synced word by word to the voice (edge-tts word boundaries), spoken word in the topic accent colour.
- **Sound** — a subtle synthesized music bed (ducked under the voice), whooshes on zoom transitions, soft clicks/pops on text and diagram beats.
- **Branding** — dark modern look, per-topic accent colours, `TECH IN 60` tag, progress line, end card with `TECH IN 60`, `@tylian.dev` and a pulsing follow button.

Demo episode: **"How pixels make a screen"** → [`pixels-demo.mp4`](pixels-demo.mp4) (60.0 s, 1080×1920, 30 fps, H.264 + AAC).

---

## Quick start

Requirements: Node 20+ (tested on Node 24), Python 3 with `edge-tts`, and a Chrome/Chromium that Remotion can launch (Remotion downloads `chrome-headless-shell` on first render).

```bash
npm install

# 0. demo images + brand fonts (skips files that already exist)
node scripts/fetch-demo-assets.mjs

# 1. voice-over (edge-tts) -> public/audio/<slug>/*.mp3 + src/episodes/generated/<slug>.audio.json
pip install --break-system-packages --user edge-tts
python3 scripts/tts.py how-pixels-make-a-screen

# 2. music bed + sound effects -> public/music/techin60-bed.wav, public/sfx/*.wav
node scripts/generate-sfx.mjs 61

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
    how-pixels-make-a-screen.json          <- the episode script (edit this)
    generated/how-pixels-make-a-screen.audio.json   <- written by scripts/tts.py
    index.ts               episode registry (add new episodes here)
  engine/
    types.ts               episode script format (TypeScript types)
    theme.ts               colours, fonts, safe area, audio levels
    timing.ts              scene timing, caption chunking, word timings
    fonts.ts               loads public/fonts (Anton, Inter, JetBrains Mono)
    SceneRouter.tsx        maps scene.type -> component, adds captions
    components/            CameraImage, Captions, KineticHeadline, Callouts, Overlays, Sfx
    scenes/
      KenBurnsScene.tsx        (a) full-screen image, slow zoom/pan
      PushInScene.tsx          (b) push-in zoom to a focus point (+ cross-fade into the next shot)
      RgbMixDiagram.tsx        (c) additive RGB mixing diagram
      ColorCounterDiagram.tsx  (c) animated bar / number counter (256^3 = 16,777,216)
      KineticTextScene.tsx     (d) bold kinetic text lines
      EndCardScene.tsx         (e) end card: TECH IN 60, @tylian.dev, follow button
scripts/
  fetch-demo-assets.mjs    downloads the demo images + fonts (skips existing files)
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
  "scenes": [ /* ... */ ]
}
```

Every scene has `id`, `type`, `seconds`, `voice` (the narration line), optional `voiceStart`, `voiceTail` (free time after the voice, default 0.30 s) and optional `sfx` cues (`{ "at": seconds, "name": "whoosh" | "click" | "pop" | "ding", "volume": 0..1 }`).

### Scene types

| `type` | What it draws | Main fields |
| --- | --- | --- |
| `kenBurnsImage` | (a) Full-screen image with a slow zoom / pan | `asset`, `fromZoom`, `toZoom`, `fromFocus`, `toFocus`, `headline`, `callouts`, `stat`, `assetSize` |
| `pushIn` | (b) Push-in zoom toward a focus point; optional cross-fade + zoom-out into `exitTo` for an "infinite zoom" cut | `asset`, `focus {x,y}`, `fromZoom`, `toZoom`, `zoomEndsAt`, `exitTo`, `exitBlend`, `reticleLabel` |
| `diagram` | (c) Code-drawn diagram: `"rgbMix"` or `"colorCounter"` | `diagram`, `config` (see below) |
| `kineticText` | (d) Bold kinetic text lines over an image or the brand backdrop | `asset` (optional), `lines: [{text, highlight}]`, `footer` |
| `endCard` | (e) End card: preview strip, `TECH IN 60`, `@tylian.dev`, follow button | `headline`, `cta`, `handle`, `strip` |

Focus points and callout positions are `0..1` frame/image coordinates (`{x: 0.5, y: 0.5}` = centre).

**Overlays on image scenes**

- `headline`: `{ "text": "YOUR SCREEN IS LYING TO YOU", "highlight": "LYING", "position": "top", "startAt": 0.12, "size": 150 }` — words slam in one by one, the highlighted word takes the accent colour.
- `callouts`: `[{ "label": "RED", "x": 0.335, "y": 0.345, "pointerTo": {"x": 0.345, "y": 0.485}, "startAt": 0.9, "color": "#FF3B4E" }]` — label pill + dotted pointer + dot; add `"radius": 78` to draw a highlight ring instead (see `pixelgrid`).
- `stat`: `{ "kicker": "ONE 4K SCREEN", "value": 8294400, "label": "PIXELS", "note": "3840 × 2160", "startAt": 0.55, "countSeconds": 1.7 }` — animated number counter.

**Diagram configs**

- `rgbMix`: `kicker`, `title`, and beats in seconds after the scene starts: `redOn`, `greenOn`, `blueOn`, `yellow`, `cyan`, `magenta`, `white`, `strengthDemo`. Set the beats to the moment the narrator says the word (word timings are in `src/episodes/generated/<slug>.audio.json`). The diagram plays its own clicks/pops/ding.
- `colorCounter`: `kicker`, `title`, `level` (256), `total` (16777216), `totalShort` ("16.7 MILLION"), `totalLabel` ("COLORS"), `note` ("256 × 256 × 256"), and optional beats `barsStart`, `multiplyAt`, `totalStart`, `totalEnd`, `labelAt`.

---

## Add a new episode

1. **Copy the demo script** to `src/episodes/<slug>.json` and edit `slug`, `title`, `topic`, `accent`/`accent2`, scenes and voice lines. Keep the same `voice` and `rate` for every episode so the narrator stays consistent.
2. **Add images** to `public/assets/` (9:16, e.g. 752×1392 or 1080×1920). Reference them as `"assets/<file>"`. If the size is not 752×1392, add `"assetSize": [width, height]` to the scene.
3. **Write the voice lines** and pick scene lengths. A good rhythm for 60 s: hook (≈5 s) → 5–6 story scenes (6–13 s) → end card (≈6 s). Total `seconds` must be 60 for a 60 s video (the composition length is the sum of scene `seconds`).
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

`.github/workflows/render-demo.yml` builds the demo episode on a clean GitHub runner on every push to `main` that touches code, scripts or the episode JSON (and on manual *Run workflow*):

1. `node scripts/fetch-demo-assets.mjs` — demo images + fonts
2. `python3 scripts/tts.py how-pixels-make-a-screen` — voice-over (3 attempts, edge-tts can be flaky)
3. `node scripts/generate-sfx.mjs 61` — music bed + sfx
4. commits the generated assets back to `main` (`[skip ci]`, so it does not loop)
5. `node scripts/render.mjs how-pixels-make-a-screen pixels-demo.mp4`
6. uploads `pixels-demo.mp4` as a workflow artifact and attaches it to the **pixels-demo** GitHub release

## Notes

- The four scene images in `public/assets/` are AI-generated 9:16 images (752×1392) and are upscaled to 1080×1920 by the camera component. Replace them with your own renders any time — keep the file names or update the `asset` fields.
- `edge-tts` uses Microsoft's free online read-aloud service. It is free and needs no key, but it can drop a connection now and then; `scripts/tts.py` retries automatically. If a re-run gives slightly different clip lengths, re-check the fit table.
- Remotion is free for individuals and small teams; companies need a Remotion company licence (see remotion.dev/license).
