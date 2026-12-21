# "In this town..." — the new daily format (@tylian.dev)

From **2026-12-22** the daily TikTok pipeline for **@tylian.dev** is no longer Tech in 60
tech-fact videos. The new niche is **"In this town..." viral storytime shorts**: 3D
Roblox-style stories with an absurd town rule, made-up suspense, and a **PART 1**
cliffhanger that asks for **PART 2** in the comments.

The old Tech in 60 releases stay untouched. Everything new lives in the
`in-this-town` pipeline described here.

---

## 1. Style reference (recorded 2026-12-21)

| Field | Value |
| --- | --- |
| Creator | **@laultimaluzz** (La Ultima Luz) |
| Platform / reel | Instagram reel **`DhDT_0HMyEp`** |
| Likes at reference time | **73.2K** |
| Caption | "In this town, when you turn eighteen, you pick an elevator. Gold goes up. Black goes down. My best friend pressed black. That same night, I heard a knock under my floor. Part 1. Made-up story." |
| Thumbnail file | `refs/laultimaluzz_thumb.jpg` (see note below) |

**What the reference look is:** a Roblox-style blocky 3D character (red hoodie, blue
jeans) standing in a polished cinematic 3D hall, between a glowing dark-blue **DOWN**
elevator and a golden glowing **UP** elevator. Soft shadows, coloured glow, rim light,
fog, depth, mysterious mood.

> **Note on the thumbnail:** `refs/laultimaluzz_thumb.jpg` was **not present** in the
> build workspace (no `refs/` folder), so the engine look was built from the written
> description above and from the reference caption. Add the image to
> `refs/laultimaluzz_thumb.jpg` in the repo so it sits next to this record.

**Originality rule:** every story is original and made up for @tylian.dev. We take
the *format* (rule → escalation → twist → PART 1) and the *visual language*, never
another creator's plot, lines, characters or art.

---

## 2. Story engine (the format that goes viral)

Every episode is a **standalone Part 1** built from these beats:

1. **Rule hook in the first 2 s** — the very first words are
   `"In this town, [one absurd rule or rank system]..."` (≤ 11 words), over one
   high-contrast visual. A big `IN THIS TOWN...` lockup + a short rule tag sit at the
   top of the frame for the whole first shot.
2. **3–5 escalating beats** — people obey the rule in wilder and wilder ways
   (Mr. Park forgotten → his piano carried down 40 floors; cousin's door grows teeth;
   red paintbrush draws a portal; a picked shadow walks to the attic).
3. **Every voice line is short** — under 12 words (max 11). One line = one shot.
   Plain, concrete, first-person narration (deadpan, present tense, no fluff).
4. **Twist** — one line flips the rule or the narrator's past ("The girl smiled.
   'That is what it wants you to think.'", "You did. The town took her.").
5. **Cliffhanger + PART 1 lockup** — the last story shot ends on a question or an
   open door (floor numbers climbing past 42, a pale figure inside the black door,
   the front door opening, "Behind me, the attic door locked", the rope falling into
   his hands). The final shot shows:
   - **PART 1** (huge),
   - **MADE-UP STORY** pill,
   - **Comment PART 2 if you want the rest** (accent bar),
   - voice line: "Comment PART 2 if you want the rest."

### Visual & audio spec

- 1080×1920, 30 fps, H.264 + AAC, **65.0 s**, voice + SFX, **no music**.
- Narrator: `en-US-AndrewMultilingualNeural`, rate **+32%** (calm, clear storytime).
- SFX: `whoosh`, `click`, `pop`, `ding`, `boing`, `boom`, **`knock`** (hollow
  under-floor triple knock) and **`bell`** (deep tower bell), all synthesized in
  `scripts/generate-sfx.mjs`.
- Captions: word-timed from edge-tts word boundaries, lower-third white panel with
  6 px dark outline per word and an ink "current word" pill, **48–54 px** (never
  below 48), inside the TikTok safe zone (`x 40..1040`, `y 150..1580`; captions sit
  above the bottom 380 px UI zone).
- Camera cuts every **1.5–2.5 s**: most shots carry a `cam2` hard cut at ~1.2–1.4 s,
  so each scene has two set-ups.

### Camera grammar

| Move | How it is written in the script |
| --- | --- |
| Push-in | `from` far → `to` near, `lookFrom`/`lookTo` fixed on the subject |
| Orbit | left/right `from`/`to` with a fixed look point (hall, bell, two-shots) |
| Snap / cut | second camera in `cam2` with `at` seconds |
| Low angle | camera `y` 0.7–1.2 looking up at the hero / bell |
| Knock-under-floor POV | `bedroom` set + `knock` 0–1 glowing cracks on the floor, camera at `y≈0.3` pushed toward the floorboards, `knock` SFX + shake |
| Whip / flash cut | `fx.flashAt`, `fx.shake`, `boom` SFX on the cut |

---

## 3. Renderer: code-drawn 3D (`src/engine/story3d/`)

No WebGL/three.js dependency: the 3D look is computed in TypeScript and drawn as SVG
polygons, which keeps CI installs small, renders deterministic, and lets the sanity
checker run frame-by-frame in headless Chrome.

- `model.ts` — vectors, camera projection (`fov`, push/orbit interpolation), lit box
  builder (back-face culling, per-face shading, coloured point lights, emissive
  faces), discs, 3D labels, screen glows, floor shadows, depth sort.
- `sets.ts` — the blocky cast builder (`addCharacter`: bobble head, hoodie/coat
  variants, hair, arms + legs with walk/run swing, 11 poses, candle/key/brush/etc.
  held props, 2D cartoon face decals with 7 expressions) and 7 sets:
  `elevatorHall`, `bedroom`, `doorHall`, `paintTown`, `shadowHall`, `attic`,
  `bellTower`.
- `Story3DScene.tsx` — pure `Story3DView` (backdrop gradient, background layer,
  soft shadows, depth-sorted geometry + faces + labels, coloured light blooms,
  fog, dust/ember/snow particles, vignette, flash, red-alert wash) plus the hook
  lockup and PART 1 / comment-prompt lockup. `Story3DScene` is the Remotion wrapper.
- `SceneRouter.tsx` routes `type: "story3d"`; story episodes set
  `"niche": "in-this-town"`, which also hides the old corner brand tag.

**Look rules:** deep navy/violet sets, two coloured key lights per set (episode
`accent` + `accent2`), warm/cold contrast on doors/elevators, dark ink outlines on
blocks, black-ish studio backdrops with a soft bottom fog, glow halos on emissive
props, high-contrast hero outfit (red hoodie + blue jeans) against the set.

---

## 4. Pipeline (per episode)

```bash
# 1. write / edit src/episodes/<slug>.json  (type "story3d", niche "in-this-town")
python3 scripts/tts.py <slug>              # voice + word timings
python3 scripts/alloc_story.py             # set 65.0 s runtime (end scene >= 4.2 s)
node scripts/generate-sfx.mjs 66           # synth SFX (no music in story episodes)
npx tsc --noEmit
node scripts/sanity.mjs <slug>             # headless Chrome overlay + caption check
node scripts/render.mjs <slug> out/<slug>.mp4
```

`sanity.mjs` samples every 0.25 s across every scene of a story episode and fails on:
overlapping boxes, anything outside the safe zone, anything above `y 1580`, or a
caption font below 48 px.

CI for the first story batch: `.github/workflows/render-1222-v2.yml` (tarball sync →
SFX → sanity → 5 parallel renders → per-episode upload → publish check). It never
touches older releases.

---

## 5. Batch 2026-12-22-v2 (first story batch)

Release: **`batch-2026-12-22-v2`** on `Tyty97299/techin60` — 5 MP4s + 5 contact
sheets, each story a different rule:

| # | slug | Rule |
| --- | --- | --- |
| 1 | `story-elevator-remembers` | The elevator only stops for people someone still remembers. |
| 2 | `story-door-future` | Your front door picks your future job on your sixteenth birthday. |
| 3 | `story-forbidden-red` | Red is forbidden. The Wardens take your house if you wear it. |
| 4 | `story-pick-your-shadow` | At thirteen you pick your shadow from the Shadow Hall behind the school. |
| 5 | `story-bell-chooses` | Every winter the great bell rings once; whoever holds the rope gets everything. |

Full scripts, shot lists and 3 alternate hooks per episode:
[`docs/stories-2026-12-22-v2.md`](stories-2026-12-22-v2.md).
