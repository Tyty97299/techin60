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
| Thumbnail file | `refs/laultimaluzz_thumb.jpg` — **PLACEHOLDER ONLY: this file does not exist in the repo or workspace** (see note below; do not look for it) |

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


---

## 8. Batch 2026-12-23 (v4 shots, 5 new rules, 5 new sets)

Release: **`batch-2026-12-23`** on `Tyty97299/techin60` — 5 MP4s + 5 contact sheets,
one per slot on 2026-12-23 ET, each with a new rule (none of the 9 rules from v2 +
v3), its own new set and its own colour accent.

| Slot (ET) | # | slug | Rule | New set | Accent |
| --- | --- | --- | --- | --- | --- |
| 08:00 | 1 | `story-photo-face` | Cameras keep the last face they see. | `photoStudio` | `#FF5A5F` / `#FFD166` |
| 11:00 | 2 | `story-night-bus` | The night bus only stops at your happiest day. | `nightBus` | `#B8F03A` / `#A26BFF` |
| 14:00 | 3 | `story-candle-diner` | Blowing out a candle steals one year from your family. | `candleDiner` | `#FF5FA2` / `#2EE6C9` |
| 17:00 | 4 | `story-clock-library` | Library books show your future on the last page. | `clockLibrary` | `#F4C95D` / `#3FD08A` |
| 20:00 | 5 | `story-letter-next` | Letters arrive one week before you write them. | `postOffice` | `#FF4D4D` / `#FFD23F` |

### 8.1 Shot plan rules (enforced by `scripts/check-story-shots.mjs`)

Every shot carries a `framing` tag: `wide` (whole set), `two` (medium two-shot),
`ots` (over-the-shoulder), `low` (low angle), `high` (high angle), `insert`
(object / hand touch) or `tight` (tight face snap).

- **No two neighbouring shots** use the same framing.
- **At most one `tight` face snap in any 4 consecutive shots**, and no more than
  about one tight shot per 4 shots over the whole story.
- Every story has at least one **walking shot** (`walk: true`, character moves
  from `from` to `x/z`), one **hand-touches-object shot** (`touch: true`, pose
  `touch` / `write` / `press` with a hold prop) and one **wide shot of the whole
  set** (`wideSet: true` or framing `wide`).
- **Every shot has a real camera move**: `push`, `pull`, `orbit`, `snap` (quick
  ease-out zoom with a small FOV change) or `whip` (fast sideways swing with a
  streak overlay).
- **A new angle every 2.0 s or faster**: `cam2.at` is 1.4-1.5 s in every shot, the
  remaining part of the shot is <= 2.0 s, and the end lockup adds `cam3`.
- **Twist in the last 10 s**: `scripts/finalize_story_batch.mjs` (run after
  `alloc_story.py`) marks every non-END shot that starts at 55.0 s or later with
  `twist: true`; the gate fails if no twist shot lands in the last 10 s.
- **Runtime 65.00 s**: `scripts/alloc_story.py` caps each body shot at 2.95 s
  (hard cap 3.04 s), keeps the end lockup at >= 4.2 s and hits exactly 1950 frames.

### 8.2 v4 engine additions

- `CamMove = 'push' | 'pull' | 'orbit' | 'snap' | 'whip'` in `model.ts` / `types.ts`;
  `camAt()` interpolates push/pull, orbit arc, snap (ease-out over the first 38 %
  plus FOV) and whip (ease-out over the first 28 %).
- `Story3DScene.tsx` plays a camera chain (`cam` -> `cam2` -> `cam3`) and draws a
  whip streak overlay for the first frames after a whip cut.
- New cast looks: `photographer`, `driver`, `waitress`, `librarian`; new poses:
  `touch`, `write`; new holds: `letter`, `book`, `camera`.
- Five new set builders in `sets.ts`: `buildPhotoStudio`, `buildNightBus`,
  `buildCandleDiner`, `buildClockLibrary`, `buildPostOffice` — each with its own
  walls, floor, props, lamps, glow, fog, particles and `Foreground` silhouette.
- Hook scorer vocabulary extended for the new rules (`steal`, `visit`, `know`,
  `arrive`, `write`, `camera`, `candle`, `bus`, `book`, `library`, `letter`,
  `years`, `future`, `memories`, ...).
- New gate `scripts/check-story-shots.mjs` runs in the `sanity` job before
  `scripts/sanity.mjs` on every CI run.

Full scripts, shot tables, 3 scored hooks, hashtags and caption lines:
[`docs/stories-2026-12-23.md`](stories-2026-12-23.md) and
[`docs/release-notes-batch-2026-12-23.md`](release-notes-batch-2026-12-23.md).

---

## 9. URGENT remake — `batch-2026-12-21-v4` (7 beats, 72-88 s, viral patterns)

Release: **`batch-2026-12-21-v4`** on `Tyty97299/techin60`. This pass remakes only
the two 2026-12-21 stories that had not posted yet. `story-door-future` (14:24 ET,
already live) and all older releases are not touched.

| Order | Post (ET) | slug | Rule | Set | Runtime |
| --- | --- | --- | --- | --- | --- |
| 1 | 17:36 (17:00 slot) | `story-forbidden-red` | Red gets your house taken. | `paintTown` | 86.00 s |
| 2 | 20:48 (20:15 slot) | `story-bell-chooses` | One bell chooses your family. | `bellTower` | 86.00 s |

### 9.1 What the 50K+ posts do (research notes)

Sources: github `laSenu/roblox-in-this-town` `references/viral_patterns.md`,
fableclip.com 7-beats guide, townrule.com guide. Measured hits: @laultimaluzz
elevator Part 1 = 73.2K IG likes, 98K FB likes, 6.4M views; Part 2 = 55K likes,
2.2M views; @neyroblox23 huss story = 132.2K TikTok likes, 2.9M views;
@larpniverse = 36M views.

- **Seven beats:** (1) rule = first words "In this town," + absurd visual rule,
  nothing before it; (2) roll call = 3-5 stock townspeople, each shows the rule in
  one gag, own shot, escalating; (3) "but me" = the hero is the exception /
  underdog; (4) trigger = routine breaks; (5) plan = one, two, three: no plan;
  (6) whole town watches = public crowd moment; (7) flip = last line turns the
  rule around and begs for Part 2.
- **Named people, exact numbers, real dialogue, a planted detail** that comes back
  in the flip, and a **running chant** viewers can quote in comments.
- **Comment bait** that fits the rule + the exact caption ending
  "PART 1. Made-up story. Comment PART 2 if you want the rest."
- **Hook:** hero big and sharp by 1.5 s, best at frame 0; medium, head ~10-15 %
  of frame height; the rule is visible on the character with sound off (red hoodie
  and red splash; giant gold bell above the hero). No title card before the rule.
- **Places and camera:** one place per story, revisited from new angles; camera
  travels on every shot (push, pull, orbit, snap, whip); shots 1.4-2.6 s.
- **World:** warm practical windows and lanterns, world text on signs, doors,
  banners, clocks and calendars; one mood/colour per place.
- **Characters:** one recurring hero in the same red hoodie + gold star emblem +
  yellow cap in every episode; side roles read from one piece (chef hat, mail
  cap + satchel, glasses + bun, top hat + gold sash, Warden cap + gold trim).
- **Graphics:** comic stickers (speed lines, ZZZ, ???, clock, 1 HOUR LATER,
  SPLAT!, GASP!, WINNER!, PULL!), plus word-by-word captions (1-3 words, heavy
  ink outline, stressed word yellow).
- **Sound:** voice + SFX on every visible event, no music.

### 9.2 Engine additions for this pass

- `StoryCastDef` looks `baker`, `mailman`, `grandma`, `mayor`, `teacher`; the
  `hero` look now carries his signature yellow cap and gold chest emblem (used by
  every new story). Extra one-piece role markers: chef hat, apron, top hat, sash,
  satchel.
- Holds `trophy`, `bell`, `bucket`, `cake`, `strawberry`, `coat`.
- `story3d` scenes accept `stickers` (screen-space comic tags with `kind`
  `tag` / `burst` / `zzz` / `question` / `clock` / `lines` / `hour`) and a
  `beat` label (`rule`, `rollcall`, `me`, `trigger`, `plan`, `town`, `flip`).
- `paintTown` now has shop signs (BAKERY / TOWN HALL / POST OFFICE), a big NO RED
  sign, lit windows with a neighbour in each house, paper lanterns and a contest
  stage (banner, bunting, podium, golden key) under prop `contest`.
- `bellTower` now has the WINTER BELL sign, RING ONCE • WIN EVERYTHING line,
  ONE KID ONLY plaque, a DEC calendar and a lit skyline under prop `townWake`.
- `captionsStyle: "viral"` selects `ViralCaptions.tsx`: 1-3 word chunks, heavy
  ink outline, no card, key word in yellow, current word pops in sync.
- `scripts/score-story-hooks.mjs` accepts a batch file argument; vocabulary now
  covers the red / bell rules.
- Pipeline: `out/build_stories_v5.mjs` -> `score-story-hooks.mjs <batch>` ->
  `out/tts_fill.py` -> `scripts/alloc_v5.py` (86.0 s, shots 1.4-2.5 s, 2580
  frames) -> `scripts/finalize_v5.mjs` (twist from 70.0 s) ->
  `scripts/check-v5.mjs` -> `scripts/sanity.mjs`.
- Gate `scripts/check-v5.mjs` enforces: 7 beats present, runtime 72-88 s, every
  shot 1.4-2.6 s, real move on cam/cam2/cam3, second angle inside 1.6 s, no
  repeated neighbouring framing, max 1 tight close-up in any 6 shots and never
  in a row, two-or-more-people shots 25-60 %, hook <= 8 words and best-scored,
  lines <= 12 words, twist in the last 10 s, PART 1 lockup, exact caption ending
  and exact 2026-12-21 slots.

Full scripts, 7-beat map, shot tables, 3 scored hooks, hashtags and caption lines:
[`docs/stories-2026-12-21-v4.md`](stories-2026-12-21-v4.md) and
[`docs/release-notes-batch-2026-12-21-v4.md`](release-notes-batch-2026-12-21-v4.md).

---

## 10. Batch 2026-12-24 (v6: plain rule + personal choice, 65 s)

Release: **`batch-2026-12-24`** on `Tyty97299/techin60` — 5 MP4s + 5 contact sheets,
one per TikTok slot on 2026-12-24 ET. Built on the 2026-12-21 winner
`story-elevator-remembers` (1,285 views / 60 likes / 2 saves): a **plain spoken
rule** plus **one personal choice inside one place**.

| Slot (ET) | # | slug | Rule | Set |
| --- | --- | --- | --- | --- |
| 08:00 | 1 | `story-train-voice` | In this town, the 9:15 takes your voice. | `trainPlatform` |
| 11:00 | 2 | `story-well-name` | In this town, the well keeps one name. | `wellSquare` |
| 14:00 | 3 | `story-mirror-spare` | In this town, mirrors swap faces at nine. | `mirrorHall` |
| 17:00 | 4 | `story-toy-secret` | In this town, old toys keep one secret. | `attic` |
| 20:00 | 5 | `story-shadow-lie` | In this town, every lie shrinks your shadow. | `shadowHall` |

### 10.1 Story rules for this pass

- First line is the rule, **8 words or fewer**, starting "In this town, ...", spoken from **0.05 s**, with the rule lockup on screen from frame 0 (readable with the sound off).
- **One location per story**; 20 body shots + one PART 1 lockup. 3–5 named people; a number in the first 3 s; one personal choice that drives the ending.
- Beats: rule (1) → people (2–4) → beat 1 (5–7) → beat 2 (8–10) → beat 3 (11–13) → beat 4 (14–17) → personal choice (17–18) → **twist in the last 10 s** (19–20) → PART 1 lockup with "Comment PART 2 if you want the rest." Every beat ends on a small cliffhanger.
- Caption line ends with the exact "PART 1. Made-up story. Comment PART 2 if you want the rest."

### 10.2 Review fixes carried in this pass

- **No tight face close-ups** (0 per story). Push-ins, pulls, orbits, snap zooms and whip cuts instead.
- **2+ people visible in every body shot** (20/20 in all five stories); 2–5 cast per shot.
- **Real arms and idle life:** shoulder + elbow arm chains with blocky hands and thumbs; every character has breathing, arm sway, blinking, eye glance, head turn and talking mouth in every shot.
- **Composition change every 1.5–1.7 s:** every body shot is 92 frames (3.067 s) with a hard cut to `cam2` at **1.533 s** (46 frames); every set-up has a real camera move. The end lockup is 110 frames (3.667 s) with `cam2` at 1.50 s and `cam3` at 3.00 s.
- **Cover-ready first frame:** shot 1 is always a lit wide multi-person shot with the hero and the rule lockup.
- **World-text sign on each set:** `trainPlatform` `signText` ("9:15 • ONE VOICE"), and a `signBoard` prop on `wellSquare`, `mirrorHall`, `attic` and `shadowHall`; new `teddy` look (old teddy Captain).

### 10.3 Pipeline and gate

```bash
node out/build_stories_1224.mjs                                         # writes 5 episodes + batch-2026-12-24.json
node scripts/score-story-hooks.mjs src/episodes/batch-2026-12-24.json    # scores 3 hooks, scene 1 = best
python3 out/tts_batch_1224.py                                          # parallel voice + word timings
python3 scripts/alloc_v6.py                                            # exact 1950 frames (65.00 s), voice fit check
node scripts/finalize_v6.mjs                                           # marks the twist shots (last 10 s)
node scripts/check-v6.mjs                                              # batch gate
node scripts/sanity.mjs <5 slugs>                                      # captions + lockups inside safe zones
node scripts/render.mjs <slug> out/<slug>.mp4
```

`scripts/check-v6.mjs` enforces: exact 2026-12-24 slots, rule ≤ 8 words spoken by
0.05 s with a sound-off hook tag, 3–5 named people who all speak, a number in the
first 3 s, exactly one location, 20 body shots + lockup, composition gap 1.4–1.76 s,
zero/one tight shots, multi-person ≥ 50 %, walk + touch + wide shots, a cliffhanger
on the last shot of every beat, twist in the last 10 s, PART 1 lockup, exact caption
ending, SFX in every shot, 65.0 s runtime (1950 frames).

Docs: [`docs/stories-2026-12-24.md`](stories-2026-12-24.md) and
[`docs/release-notes-batch-2026-12-24.md`](release-notes-batch-2026-12-24.md).

---

## 11. Next batch 2026-12-29: question hook + one-word comment gate

Source: [`docs/inspiration/2026-12-28-speedy-explainer.md`](inspiration/2026-12-28-speedy-explainer.md)
(@speedy_explainer reel `Dhc9ZJYBtUy`, 1.1K likes and 814 comments in one day).

Only these two changes apply to the 2026-12-29 batch. Everything else stays:
65.0 s, 22 shots / 1950 frames, Kokoro voices, the 3D glow look, the twist at
45.0 s, at most 5 hashtags.

### 11.1 Question hook in the first second

- **Shot 1** speaks the story's central question from **0.05 s** (13 words or
  fewer, ends with `?`, no `In this town` rule in line 1).
- **Frame 1** shows the question big on screen:
  `hook.style = "question"`, `hook.big` = the question in capitals,
  `hook.small = "IN THIS FUCKING TOWN"`. This is drawn by `Story3DScene.tsx`
  (wrapped, up to 3 lines, inside the safe zone).
- Shot 1 is one wide frame with **no cut inside it** (2.6 s). The story then
  answers the question and keeps the twist in the last 10 s (45.0 s).
- The **rule** moves to **shot 2**: `In this town, <rule>, unless ...` with a
  number, and the person at risk is named by **6.0 s** (shot 3 holds the
  counter).

### 11.2 One-word comment gate

- Every story ends with **ONE word to comment, in capitals**: the **twist
  character's name** (for example `MAEVE`). New story = fresh name.
- **Spoken** in the last seconds: shot 22 (last 2.1 s, cut in at 62.9 s) says
  `Her name was Maeve. Comment MAEVE.` — the gate words are `Comment <WORD>`.
  (Shots 21-22 trade 0.2 s: sting 2.9 s, ask 2.1 s; total stays 65.00 s.)
- **On screen big at the end**: `end.word = "<WORD>"` is drawn large inside the
  `COMMENT` box (`end.prompt = "COMMENT <WORD>"`), together with the loop pill,
  `IN THIS FUCKING TOWN`, and `PART 1 • MADE-UP STORY`.
- **Caption**: ends with `COMMENT <WORD>` in capitals, then **at most 5
  hashtags inline**:
  `<rule or bridge>. <central question> PART 1. Made-up story. COMMENT <WORD> #inthistown #storytime ...`
  The old `Comment <WORD> if you want the rest` line is retired.

### 11.3 Template, gate and sample

- `scripts/stories_1229.py` — template (`apply_template`) with both changes,
  built on the 22-shot rig. The sample is `sample-library-promise` (re-cut of
  `story-library-promise`; `publishAt` is null, never scheduled or posted).
- `scripts/fit_1229.py` + `scripts/speeds_1229.json` — voice fit loop.
- `scripts/check-1229.mjs [slug ...]` — gate: question hook on frame 1 and line
  1, rule + person by 6 s, twist at 45 s, spoken `Comment <WORD>.` and big
  `end.word` in the last 2.1 s, caption `COMMENT <WORD>`, <= 5 inline hashtags,
  1950 frames.
- Engine fields (`src/engine/types.ts`, `src/engine/story3d/Story3DScene.tsx`):
  `hook.style = "question"`, `end.word`.
- Sample docs: `docs/stories-2026-12-29-template.md`.
