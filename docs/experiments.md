# Experiments log

Compare the experiments across batches here. Every experiment in `src/episodes/batch.json` has one row, and `analytics/metrics.json` gives the numbers once the video has run.

## How to read a result

- **Views vs account average** = `views / account average views` (see `docs/ranking.md`).
- **Engagement vs account average** = engagement rate / account average engagement rate.
- For the retention experiments, also compare **average watch time** (or watch-through %) against the account average once per-video watch time is in the metrics pull.

## 2026-12-21 batch (`batch-2026-12-21`)

| Experiment | Episode(s) | What changes | Control / baseline | Metric to compare | Result so far | Notes |
|---|---|---|---|---|---|---|
| (a) Zero-word visual cold open | `exag-pizza-laser` | First 2.0 s have image + SFX only (`voiceStart` 2.0 on the hook scene). The voice starts at 2.0 s with a 10-word line. | Every other exaggerated episode: voice starts at 0.06 s. | Average watch time in the first 3 s, then views vs account average. | Pending | Tests whether the absurd image alone holds the scroll longer than an instant voice hook. |
| (b) Comment-prompt ending | `exag-charger-hydrodam` | The last cartoon beat (the "real answer" beat) is a comment prompt ("Comment DAM if you want the math on one full day of the dam") instead of the facts recap. The end card repeats the prompt. | Every other exaggerated episode ends on a facts recap ("So yes... Follow for more") and a plain follow end card. | Comments per view, then engagement vs account average. | Pending | Tests whether ending on an easy keyword prompt gets the first comments on the account. |
| (c) First-person question hook | `explainer-noise-cancel` | Opens with a personal question: "Why can't I hear my neighbor's lawnmower?" (`hookType` question, 7 words, first person "I"). | Other explainers: `explainer-eink` uses a secret hook; `explainer-qr-code` uses a myth-bust hook. | Views vs account average, and average watch time in the first 3 s. | Pending | Tests whether a first-person question lifts the explainer lane, which had 0 views on 2026-12-19. |
| Comment prompt (What-if lane) | `whatif-taste-screen` | Comment prompt "Comment TASTE if you would try a virtual dinner" in the last beat and the end card. | Other What-if episodes without a comment prompt. | Comments per view. | Pending | Third comment prompt of the batch; keeps prompts across all three lanes. |
| New art families (15) | All 15 episodes | New flat-vector prop families: dam, jet engine, modem, LED, pizza + laser, arc furnace, punch card, Voyager probe, photonic chip, torn cable, taste screen, moon, headphones, e-reader, QR code. | 2026-12-20 art families. | None (style stays the same; this is a production note, not an A/B test). | n/a | Still flat-vector cartoon, thick outlines, one accent per episode, bot mascot in every beat. |

### 2026-12-21 hook types

| Slug | Lane | Hook type | Hook | Words | Hook score |
|---|---|---|---|---|---|
| `exag-charger-hydrodam` | exaggerated | number-shock | Hoover Dam could run 104 million phone chargers. | 8 | 8.5 |
| `exag-laptop-jetengine` | exaggerated | absurd-pairing | A jet engine cools one laptop. | 6 | 8.5 |
| `exag-movie-dialup` | exaggerated | comparison | One movie. Three days on a 1998 modem. | 9 | 8.5 |
| `exag-led-powergrid` | exaggerated | absurd-pairing | The US grid could switch off one LED. | 8 | 8.5 |
| `exag-pizza-laser` | exaggerated | bold-claim | Six kilowatts of laser. One slice of pizza. | 9 | 8.5 |
| `exag-egg-arcfurnace` | exaggerated | warning | Never boil an egg in an arc furnace. | 8 | 8.5 |
| `exag-backup-punchcards` | exaggerated | number-shock | Backing up a phone takes 1.6 billion punch cards. | 9 | 8.5 |
| `exag-selfie-voyager` | exaggerated | bold-claim | One selfie to Voyager 1 takes 42 hours. | 8 | 8.5 |
| `whatif-computers-light` | whatIf | what-if | What if computers ran on light? | 6 | 8.5 |
| `whatif-internet-down-year` | whatIf | what-if | What if the internet stopped for one year? | 8 | 8.5 |
| `whatif-taste-screen` | whatIf | direct-address | You could taste pizza through your phone. | 7 | 8.5 |
| `whatif-internet-curfew` | whatIf | what-if | What if the internet turned off at 10 p.m.? | 9 | 8.5 |
| `explainer-noise-cancel` | explainer | question | Why can't I hear my neighbor's lawnmower? | 7 | 8.5 |
| `explainer-eink` | explainer | secret | The secret to an e-reader: zero power to hold. | 9 | 8.5 |
| `explainer-qr-code` | explainer | myth-bust | QR codes are not random black squares. | 7 | 8.5 |

10 hook types across 15 episodes. All hooks are 10 words or fewer.

## 2026-12-20 batch (`batch-2026-12-20`)

| Experiment | Episode(s) | What changes | Result so far |
|---|---|---|---|
| Visual experiment: multi-prop scene composition | `exag-phone-sun` | Hero + 2 supporting props vs single hero prop. | Pending (publishes 2026-12-20). |
| Hook formula experiment: absurd-pairing cold open | `exag-fridge-datacenter` | Absurd-pairing cold open, best of 5 scored candidates. | Pending. |
| Caption style: none | `exag-page-3dprinter` | Headline, kicker and badges carry all text; no captions. | Pending. |
| Comment prompt: WIFI | `whatif-see-wifi` | "Comment WIFI if you want part 2" in the end card. | Pending. |
| Visual experiment: hologram art family | `whatif-hologram-screens` | New floating light-field screen art family. | Pending. |
| Comment prompt: GPS | `explainer-gps` | "Comment GPS if you want part 2" in the end card. | Pending. |

## 2026-12-19 batches (earlier experiments, real numbers)

| Experiment | Episode(s) | Views | Likes | Result vs account average |
|---|---|---|---|---|
| Visual style: 8-bit pixel-art animation | `exag-nuclear-earbuds` | 88 | 1 | 1.78x virality |
| Hook style: POV | `exag-cheap-charger` | 87 | 1 | 1.77x virality |
| Caption style: big word-by-word pop captions | `whatif-computers-never-existed` | 1 | 0 | 0.02x virality |
| Visual style: 2D cartoon character in a 3D room with 3D camera moves | `explainer-touchscreen` | 0 | 0 | 0x virality |

The two flat-vector cartoon experiments in the exaggerated lane beat the account average. The pop-caption What-if and the 3D-room explainer did not get views. The sample is very small (one video each), so treat this as a hint, not proof.

## batch-2026-12-22-v4 — labelled trick + comment word experiment (2026-12-22)

Remake of today's 5 stories. Every story plants a `THE TRICK` badge and "Here is the trick: ..." line at shot 11 (about 31 s), ends the caption with one capitalised comment word, and follows `docs/STYLE-SHEET.md`.

| Slug | Idea under test | Comment word | Logged metric (to fill after posting) |
| --- | --- | --- | --- |
| story-mirror-midnight | Cold-open rule + trick names the copy's weakness (she copies you), hero uses it | PART 2 | comments, avg watch % |
| story-last-train | Number-first hook + trick says the train only takes volunteers | TOWN | comments, avg watch % |
| story-wish-costs | Caption opens with the rule in caps + trick says the well takes memories, not coins | RULE | comments, avg watch % |
| story-last-call | Warning-question hook + trick reframes the caller (rehearsing you) | TOMORROW | comments, avg watch % |
| story-pick-your-shadow | SHADOW keyword + trick says the shadows choose the hooks | SHADOW | comments, avg watch % |
