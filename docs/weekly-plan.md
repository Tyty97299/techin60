# Weekly content plan

Generated: 2026-12-19
Source of metrics: TikTok @tylian.dev via Zernio, synced 2026-12-19 10:49 UTC (11 videos).
Plan week starting: 2026-12-21

Data source: analytics/metrics.json (11 reels) + analytics/hook-scores.jsonl.

## What the ranked data says

| Rank | Reel | Hook type | Virality vs account avg |
|---|---|---|---|
| 1 | exag-lightning-phone | absurd-pairing | 2.74x |
| 2 | exag-nuclear-earbuds | absurd-pairing | 1.78x |
| 3 | exag-cheap-charger | pov | 1.77x |
| 4 | exag-liquid-nitrogen-soda | absurd-pairing | 1.75x |
| 5 | exag-hurricane-hands | absurd-pairing | 1.59x |

Prioritise these hook types: absurd-pairing, pov.

| Lane | Reels | Avg views |
|---|---|---|
| exaggerated | 6 | 83 |
| whatIf | 3 | 0 |
| explainer | 2 | 0 |

Retention: average watch time is **3.5 to 9 s per view** out of 65 s. The first 3 to 5 seconds and retention are the weak point, not the topic list. Every episode this week must show the payoff or the absurd image in the first 2 seconds, keep the hook under 12 words, and change something on screen every beat. Push this hardest in the exaggerated lane.

Lane gap: exaggerated is the only lane getting views right now. Keep the 8/4/3 mix, but put the strongest topics, the sharpest hooks and the new retention fixes in the exaggerated slots.


## Rules for every video

- 65.0 s, 1080x1920, 30 fps, H.264 + AAC, no background music, voice + SFX only, narrator +40%, ~205 words/min.
- Flat-vector cartoon, thick outlines, one accent, recurring bot mascot in 3+ beats, new composition every ~1.7 s.
- Score 5 hook candidates with `npm run hooks` before recording; open on the highest-scoring hook. Span at least 5 hook types across the 15 episodes.
- 15 videos/day = 8 exaggerated, 4 What-if, 3 explainers. Experiments: 2-3 exaggerated, 1-2 What-if, 1 explainer.
- Comment prompts on at least 3 episodes across different lanes (easy keyword, e.g. "Comment A or B").
- Every fact sourced; no invented numbers. Automated overlap + safe-zone sanity check must pass 15/15.

## Daily slot plan

### Monday 2026-12-21

| ET slot | Lane | Topic | Hook formula | Experiment |
|---|---|---|---|---|
| 08:00 | exaggerated | Charging Your Phone With Hoover Dam (`exag-charger-hydrodam`) | number-shock | End on a comment prompt instead of the facts recap |
| 09:04 | exaggerated | Cooling One Laptop With a Jet Engine (`exag-laptop-jetengine`) | absurd-pairing | - |
| 10:08 | exaggerated | Downloading One Movie on a 1998 Dial-Up Modem (`exag-movie-dialup`) | comparison | Comment prompt A/B |
| 11:12 | exaggerated | Switching Off One LED With the Whole US Power Grid (`exag-led-powergrid`) | absurd-pairing | - |
| 12:16 | exaggerated | Slicing a Pizza With a 6 kW Laser Cutter (`exag-pizza-laser`) | bold-claim | Zero-word visual cold open: 2 seconds of image and SFX only, then the voice starts |
| 13:20 | exaggerated | Boiling an Egg in an Electric Arc Furnace (`exag-egg-arcfurnace`) | warning | - |
| 14:24 | exaggerated | Backing Up Your Phone on Punch Cards (`exag-backup-punchcards`) | number-shock | - |
| 15:28 | exaggerated | Sending One Selfie to Voyager 1 (`exag-selfie-voyager`) | bold-claim | - |
| 16:32 | whatIf | What If Computers Ran on Light Instead of Electricity? (`whatif-computers-light`) | what-if | - |
| 17:36 | whatIf | What If the Internet Stopped for One Year? (`whatif-internet-down-year`) | what-if | - |
| 18:40 | whatIf | What If You Could Taste Food Through Your Phone? (`whatif-taste-screen`) | direct-address | Comment prompt: Comment TASTE if you would try a virtual dinner |
| 19:44 | whatIf | What If the Internet Shut Off Every Night? (`whatif-internet-curfew`) | what-if | - |
| 20:48 | explainer | Why Can't I Hear My Neighbor's Lawnmower? (`explainer-noise-cancel`) | question | First-person question hook in the first 2 seconds |
| 21:52 | explainer | Why an E-Reader Holds a Page With Zero Power (`explainer-eink`) | secret | - |
| 22:56 | explainer | Why a QR Code Still Scans When It Is Damaged (`explainer-qr-code`) | myth-bust | - |

### Tuesday 2026-12-22

| ET slot | Lane | Topic | Hook formula | Experiment |
|---|---|---|---|---|
| 08:00 | exaggerated | Switching off one LED with the US grid (`exag-led-powergrid-d2`) | comparison | Zero-word visual cold open (2 s image + SFX only) |
| 09:04 | exaggerated | Slicing a pizza with a 6 kW laser (`exag-pizza-laser-d2`) | what-if | End on a comment prompt instead of the facts recap |
| 10:08 | exaggerated | Boiling an egg in an arc furnace (`exag-egg-arcfurnace-d2`) | direct-address | Comment prompt A/B |
| 11:12 | exaggerated | Backing up a phone on punch cards (`exag-backup-punchcards-d2`) | pov | - |
| 12:16 | exaggerated | Sending one selfie to Voyager 1 (`exag-selfie-voyager-d2`) | question | - |
| 13:20 | exaggerated | Testing one umbrella in a wind tunnel (`exag-umbrella-windtunnel-d2`) | warning | - |
| 14:24 | exaggerated | Brewing one coffee with a geothermal plant (`exag-coffee-geothermal-d2`) | secret | - |
| 15:28 | exaggerated | Locking one door with a castle gate (`exag-smartlock-castle-d2`) | absurd-pairing | - |
| 16:32 | whatIf | What if you could see your data? (`whatif-data-visible-d2`) | number-shock | - |
| 17:36 | whatIf | What if passwords disappeared? (`whatif-passwords-gone-d2`) | contradiction | - |
| 18:40 | whatIf | What if every click was instant? (`whatif-zero-latency-d2`) | challenge | - |
| 19:44 | whatIf | What if computers ran on light? (`whatif-computers-light-d2`) | insider | - |
| 20:48 | explainer | What the padlock in your browser means (`explainer-https-lock-d2`) | bold-claim | - |
| 21:52 | explainer | How face unlock maps your face (`explainer-face-id-d2`) | comparison | - |
| 22:56 | explainer | How fast charging works (`explainer-fast-charge-d2`) | what-if | - |

### Wednesday 2026-12-23

| ET slot | Lane | Topic | Hook formula | Experiment |
|---|---|---|---|---|
| 08:00 | exaggerated | Backing up a phone on punch cards (`exag-backup-punchcards-d3`) | secret | Zero-word visual cold open (2 s image + SFX only) |
| 09:04 | exaggerated | Sending one selfie to Voyager 1 (`exag-selfie-voyager-d3`) | absurd-pairing | End on a comment prompt instead of the facts recap |
| 10:08 | exaggerated | Testing one umbrella in a wind tunnel (`exag-umbrella-windtunnel-d3`) | number-shock | Comment prompt A/B |
| 11:12 | exaggerated | Brewing one coffee with a geothermal plant (`exag-coffee-geothermal-d3`) | contradiction | - |
| 12:16 | exaggerated | Locking one door with a castle gate (`exag-smartlock-castle-d3`) | challenge | - |
| 13:20 | exaggerated | Testing headphones in a particle lab (`exag-headphones-particle-d3`) | insider | - |
| 14:24 | exaggerated | Charging a phone with Hoover Dam (`exag-charger-hydrodam-d3`) | bold-claim | - |
| 15:28 | exaggerated | Cooling one laptop with a jet engine (`exag-laptop-jetengine-d3`) | comparison | - |
| 16:32 | whatIf | What if computers ran on light? (`whatif-computers-light-d3`) | what-if | - |
| 17:36 | whatIf | What if the internet stopped for a year? (`whatif-internet-down-year-d3`) | direct-address | - |
| 18:40 | whatIf | What if you could taste through your phone? (`whatif-taste-screen-d3`) | pov | - |
| 19:44 | whatIf | What if the internet shut off at night? (`whatif-internet-curfew-d3`) | question | - |
| 20:48 | explainer | How your phone knows where you are (`explainer-gps-d3`) | warning | - |
| 21:52 | explainer | Why noise-cancelling headphones work (`explainer-noise-cancel-d3`) | secret | - |
| 22:56 | explainer | Why an e-reader holds a page with zero power (`explainer-eink-d3`) | absurd-pairing | - |

### Thursday 2026-12-24

| ET slot | Lane | Topic | Hook formula | Experiment |
|---|---|---|---|---|
| 08:00 | exaggerated | Brewing one coffee with a geothermal plant (`exag-coffee-geothermal-d4`) | bold-claim | Zero-word visual cold open (2 s image + SFX only) |
| 09:04 | exaggerated | Locking one door with a castle gate (`exag-smartlock-castle-d4`) | comparison | End on a comment prompt instead of the facts recap |
| 10:08 | exaggerated | Testing headphones in a particle lab (`exag-headphones-particle-d4`) | what-if | Comment prompt A/B |
| 11:12 | exaggerated | Charging a phone with Hoover Dam (`exag-charger-hydrodam-d4`) | direct-address | - |
| 12:16 | exaggerated | Cooling one laptop with a jet engine (`exag-laptop-jetengine-d4`) | pov | - |
| 13:20 | exaggerated | Downloading one movie on a 1998 modem (`exag-movie-dialup-d4`) | question | - |
| 14:24 | exaggerated | Switching off one LED with the US grid (`exag-led-powergrid-d4`) | warning | - |
| 15:28 | exaggerated | Slicing a pizza with a 6 kW laser (`exag-pizza-laser-d4`) | secret | - |
| 16:32 | whatIf | What if the internet shut off at night? (`whatif-internet-curfew-d4`) | absurd-pairing | - |
| 17:36 | whatIf | What if every battery shared one grid? (`whatif-batteries-shared-d4`) | number-shock | - |
| 18:40 | whatIf | What if you could see your data? (`whatif-data-visible-d4`) | contradiction | - |
| 19:44 | whatIf | What if passwords disappeared? (`whatif-passwords-gone-d4`) | challenge | - |
| 20:48 | explainer | Why a QR code still scans when damaged (`explainer-qr-code-d4`) | insider | - |
| 21:52 | explainer | How Bluetooth pairing works (`explainer-bluetooth-pair-d4`) | bold-claim | - |
| 22:56 | explainer | What the padlock in your browser means (`explainer-https-lock-d4`) | comparison | - |

### Friday 2026-12-25

| ET slot | Lane | Topic | Hook formula | Experiment |
|---|---|---|---|---|
| 08:00 | exaggerated | Charging a phone with Hoover Dam (`exag-charger-hydrodam-d5`) | warning | Zero-word visual cold open (2 s image + SFX only) |
| 09:04 | exaggerated | Cooling one laptop with a jet engine (`exag-laptop-jetengine-d5`) | secret | End on a comment prompt instead of the facts recap |
| 10:08 | exaggerated | Downloading one movie on a 1998 modem (`exag-movie-dialup-d5`) | absurd-pairing | Comment prompt A/B |
| 11:12 | exaggerated | Switching off one LED with the US grid (`exag-led-powergrid-d5`) | number-shock | - |
| 12:16 | exaggerated | Slicing a pizza with a 6 kW laser (`exag-pizza-laser-d5`) | contradiction | - |
| 13:20 | exaggerated | Boiling an egg in an arc furnace (`exag-egg-arcfurnace-d5`) | challenge | - |
| 14:24 | exaggerated | Backing up a phone on punch cards (`exag-backup-punchcards-d5`) | insider | - |
| 15:28 | exaggerated | Sending one selfie to Voyager 1 (`exag-selfie-voyager-d5`) | bold-claim | - |
| 16:32 | whatIf | What if passwords disappeared? (`whatif-passwords-gone-d5`) | comparison | - |
| 17:36 | whatIf | What if every click was instant? (`whatif-zero-latency-d5`) | what-if | - |
| 18:40 | whatIf | What if computers ran on light? (`whatif-computers-light-d5`) | direct-address | - |
| 19:44 | whatIf | What if the internet stopped for a year? (`whatif-internet-down-year-d5`) | pov | - |
| 20:48 | explainer | How face unlock maps your face (`explainer-face-id-d5`) | question | - |
| 21:52 | explainer | How fast charging works (`explainer-fast-charge-d5`) | warning | - |
| 22:56 | explainer | How your phone knows where you are (`explainer-gps-d5`) | secret | - |

### Saturday 2026-12-26

| ET slot | Lane | Topic | Hook formula | Experiment |
|---|---|---|---|---|
| 08:00 | exaggerated | Switching off one LED with the US grid (`exag-led-powergrid-d6`) | insider | Zero-word visual cold open (2 s image + SFX only) |
| 09:04 | exaggerated | Slicing a pizza with a 6 kW laser (`exag-pizza-laser-d6`) | bold-claim | End on a comment prompt instead of the facts recap |
| 10:08 | exaggerated | Boiling an egg in an arc furnace (`exag-egg-arcfurnace-d6`) | comparison | Comment prompt A/B |
| 11:12 | exaggerated | Backing up a phone on punch cards (`exag-backup-punchcards-d6`) | what-if | - |
| 12:16 | exaggerated | Sending one selfie to Voyager 1 (`exag-selfie-voyager-d6`) | direct-address | - |
| 13:20 | exaggerated | Testing one umbrella in a wind tunnel (`exag-umbrella-windtunnel-d6`) | pov | - |
| 14:24 | exaggerated | Brewing one coffee with a geothermal plant (`exag-coffee-geothermal-d6`) | question | - |
| 15:28 | exaggerated | Locking one door with a castle gate (`exag-smartlock-castle-d6`) | warning | - |
| 16:32 | whatIf | What if the internet stopped for a year? (`whatif-internet-down-year-d6`) | secret | - |
| 17:36 | whatIf | What if you could taste through your phone? (`whatif-taste-screen-d6`) | absurd-pairing | - |
| 18:40 | whatIf | What if the internet shut off at night? (`whatif-internet-curfew-d6`) | number-shock | - |
| 19:44 | whatIf | What if every battery shared one grid? (`whatif-batteries-shared-d6`) | contradiction | - |
| 20:48 | explainer | Why noise-cancelling headphones work (`explainer-noise-cancel-d6`) | challenge | - |
| 21:52 | explainer | Why an e-reader holds a page with zero power (`explainer-eink-d6`) | insider | - |
| 22:56 | explainer | Why a QR code still scans when damaged (`explainer-qr-code-d6`) | bold-claim | - |

### Sunday 2026-12-27

| ET slot | Lane | Topic | Hook formula | Experiment |
|---|---|---|---|---|
| 08:00 | exaggerated | Backing up a phone on punch cards (`exag-backup-punchcards-d7`) | question | Zero-word visual cold open (2 s image + SFX only) |
| 09:04 | exaggerated | Sending one selfie to Voyager 1 (`exag-selfie-voyager-d7`) | warning | End on a comment prompt instead of the facts recap |
| 10:08 | exaggerated | Testing one umbrella in a wind tunnel (`exag-umbrella-windtunnel-d7`) | secret | Comment prompt A/B |
| 11:12 | exaggerated | Brewing one coffee with a geothermal plant (`exag-coffee-geothermal-d7`) | absurd-pairing | - |
| 12:16 | exaggerated | Locking one door with a castle gate (`exag-smartlock-castle-d7`) | number-shock | - |
| 13:20 | exaggerated | Testing headphones in a particle lab (`exag-headphones-particle-d7`) | contradiction | - |
| 14:24 | exaggerated | Charging a phone with Hoover Dam (`exag-charger-hydrodam-d7`) | challenge | - |
| 15:28 | exaggerated | Cooling one laptop with a jet engine (`exag-laptop-jetengine-d7`) | insider | - |
| 16:32 | whatIf | What if every battery shared one grid? (`whatif-batteries-shared-d7`) | bold-claim | - |
| 17:36 | whatIf | What if you could see your data? (`whatif-data-visible-d7`) | comparison | - |
| 18:40 | whatIf | What if passwords disappeared? (`whatif-passwords-gone-d7`) | what-if | - |
| 19:44 | whatIf | What if every click was instant? (`whatif-zero-latency-d7`) | direct-address | - |
| 20:48 | explainer | How Bluetooth pairing works (`explainer-bluetooth-pair-d7`) | pov | - |
| 21:52 | explainer | What the padlock in your browser means (`explainer-https-lock-d7`) | question | - |
| 22:56 | explainer | How face unlock maps your face (`explainer-face-id-d7`) | warning | - |

## How to use this plan

1. Pick the 15 topics for the day from the table and write 8 content beats + endcard for each.
2. Write 5 hook candidates per episode; score with `npm run hooks`; keep the winner.
3. Build, TTS, allocate to 65.0 s, run `node scripts/sanity.mjs`, render, publish.
4. After metrics arrive, run `npm run rank` and `npm run review`; re-run `npm run plan` so the next week reflects what worked.
