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

1. **Rule hook in the first 1.5 s** — `voiceStart` is 0.05 s and the very first
   words are `"In this town, [one absurd rule]..."` with **8 words or fewer**, a clear
   unfair rule and a personal stake ("In this town, your reflection walks at
   midnight.", "In this town, last trains keep your soul."), over one
   high-contrast visual. A big `IN THIS TOWN...` lockup + a short rule tag sit at the
   top of the frame for the whole first shot.
2. **Escalating beats that end on a question** — every beat raises the stakes and
   closes on a small question ("Why was she smiling?", "She didn't remember her
   own sister.", "So who was standing outside my door?"). People obey the rule in
   wilder and wilder ways.
3. **Every voice line is short** — 12 words maximum; fast delivery (rate **+38%**),
   one line = one shot, cuts on the voice, no dead air. Plain, concrete, first-person
   narration (deadpan, present tense, no fluff).
4. **Twist in the last 10 s** — one line (or a 2–3 line beat) in the final ~10 s
   flips the rule or the narrator's past ("You have been the reflection all along,
   sweetheart.", "Mum wished for a second daughter. That was you.",
   "They were mine. Muddy, from tomorrow's rain.").
5. **Cliffhanger + PART 1 lockup** — the last story shot ends on a question or an
   open door. The final shot shows:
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
- Captions: word-timed from edge-tts word boundaries. **Whole clauses stay on
  screen** — `buildCaptionChunks` splits only on `, ; : . ? !` (or when a clause
  would run over 3.1 s / 84 characters), so a word is never cut mid-clause. Each
  scene names one `keyWord`, shown in the episode **accent colour**; the current
  spoken word gets an ink pill. Lower-third white panel, 6 px dark outline,
  **48–54 px** by clause length (never below 48), inside the TikTok safe zone
  (`x 40..1040`, `y 150..1580`; captions sit above the bottom 380 px UI zone).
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
- `sets.ts` — the blocky cast builder (`addCharacter`) and 10 sets:
  `elevatorHall`, `bedroom` (with `wallTrain` door-in-the-wall prop), `doorHall`,
  `paintTown`, `shadowHall`, `attic`, `bellTower`, and the v3 sets `mirrorHall`,
  `trainPlatform`, `wellSquare`. `ctx.reflect()` draws soft floor reflections under
  emissive props in every set.
- `Story3DScene.tsx` — pure `Story3DView` (backdrop gradient, background layer,
  soft shadows, depth-sorted geometry + faces + labels, coloured light blooms,
  fog, dust/ember/snow/spark particles, **foreground silhouette layer**
  (`Foreground`: near-camera pillars, canopy, lantern, bushes with slow parallax),
  vignette, flash, red-alert wash) plus the hook lockup and PART 1 /
  comment-prompt lockup. `Story3DScene` is the Remotion wrapper.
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


---

## 6. Animation fixes (v3 pass, 2026-12-21)

These fixes answer Tylian's review of the v2 contact sheets.

### 6.1 Arms, hands, elbows, walk

- Each arm is now a chain built from a **shoulder joint** pivot: upper arm block →
  **elbow joint** → forearm block → cuff → **blocky hand with a thumb**. Poses use
  `{rx, rz, bend}` so the elbow bends (point, press, wave, scared, carry, sit).
- **Walk and run cycles** swing arms opposite to legs (rx + bend), with body bob.
- New holds: `rope`, `ticket`, `coin` (plus the existing `phone`, `key`, `suitcase`,
  `candle`, `brush`, `book`, `lantern`, `hammer`). Suitcase and key follow the hand.
- New looks: `leo`, `mia`, `conductor`; new pose `sit`; cast supports `y` so a
  character can sit on the bed.

### 6.2 Expression rig (eyes, brows, mouth)

`FaceDecal` now draws per-expression eyes/brows/mouth:

| Expression | Eyes | Brows | Mouth |
| --- | --- | --- | --- |
| `happy` | tall rounded dark eyes with glint | soft arcs | big smile, opens with speech |
| `shock` | huge white discs + small pupils | raised flat | wide open oval + tongue |
| `fear` (`scared`) | wide white discs, trembling pupils | inner ends up | open wavy mouth, teeth, sweat drop |
| `sly` | half-lidded slits looking sideways | one raised | crooked smirk |
| `sad` | droopy lids, low pupils | inner ends up | frown + tear |
| `angry` | narrowed eyes | slanted down hard | frown with teeth, nostril lines |
| `blank` | flat dark bars with tiny glint | none | flat line |

Every face is alive on every frame: **blink** every ~3 s (seed-offset per
character), **eye glance** drift, **brow micro-motion**, and a **talking jaw** on
camera-facing lines. The scripts call for a close-up (`cam2`) on the line that
matters — the twist lines in particular — so the expression reads.

### 6.3 Life in every shot

- Blinking, glancing, breathing (idle bob + arm sway), head turn / tilt from the
  character's speaking state, walk-ins (`from` → `x/z`) and walk-outs.
- Every set has **light flicker** (candle / lamp / neon glow pulsing on `t`),
  **dust / ember / snow / spark particles**, fog and at least one **reflection**
  on the floor.
- Depth layers in every set: background glow/skyline, mid-ground props + cast,
  **foreground silhouette** in front of the action.

### 6.4 Hook scoring (all 3 hooks per story)

Every story lists **3 candidate hooks** (all ≤ 8 words, all starting
"In this town, ..."). `scripts/score-story-hooks.mjs` scores each 1–10 on five
axes and writes `altHookScores`, `chosenHookIndex` and `hookScore` into the
episode JSON; **scene 1 always speaks the best-scored hook** (the script fails if
it does not).

| Axis | What it measures |
| --- | --- |
| **curiosity** | open gap: an odd rule/verb that makes you need the answer, short length, rule form |
| **stake** | personal cost: "your", "you", "soul", "memory", "family", "reflection", "phone", "friend" |
| **clarity** | one short rule (5–8 words), one comma, stated as a fact of the town (not a command) |
| **contrast** | everyday object + impossible behaviour (mirror, train, wish, phone + leave/keep/cost/come/erase) |
| **tension** | threat words: midnight, never, last, tomorrow, next, turn, erase, soul |

`node scripts/score-story-hooks.mjs` prints the table and exits non-zero if a
rendered hook is not the best-scored one. Scores for batch v3 are in
`docs/stories-2026-12-22-v3.md` and in the release notes.

---

## 7. Batch 2026-12-22-v3 (second story batch, 4 new rules)

Release: **`batch-2026-12-22-v3`** on `Tyty97299/techin60` — 4 MP4s + 4 contact
sheets, each at its own slot on 2026-12-22 ET, each with a new rule (none of the
five v2 rules):

| Slot (ET) | # | slug | Rule |
| --- | --- | --- | --- |
| 11:00 | 1 | `story-mirror-midnight` | Your reflection walks out of the glass at midnight. |
| 14:00 | 2 | `story-last-train` | The last train keeps one passenger every night. |
| 17:00 | 3 | `story-wish-costs` | Every wish costs one memory. |
| 20:00 | 4 | `story-last-call` | The last phone call of the night comes from tomorrow. |

Full scripts, shot lists, 3 scored hooks, hashtags and caption lines:
[`docs/stories-2026-12-22-v3.md`](stories-2026-12-22-v3.md) and
[`docs/release-notes-batch-2026-12-22-v3.md`](release-notes-batch-2026-12-22-v3.md).
