# Weekly content plan

Generated: 2026-12-18
Plan week starting: 2026-12-21

Data source: analytics/metrics.json has **no usable rows yet**, so this plan is built from the hook rubric (docs/hooks.md), analytics/hook-scores.jsonl and the 2026-12-20 batch mix. Re-run `npm run plan` after metrics are pulled to bias the hook mix toward the best-performing types.

Hook formulas available: 12. Best-scoring logged hooks so far: number-shock (8.3), absurd-pairing (8.3), absurd-pairing (8.3), comparison (8.3), warning (8.3).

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
| 08:00 | exaggerated | Charging Your Phone With the Entire Sun (`exag-phone-sun`) | bold-claim | Hook formula variation |
| 09:04 | exaggerated | Keeping One Can Cold With a Data Center (`exag-fridge-datacenter`) | question | Caption-style test (no captions) |
| 10:08 | exaggerated | Sending One Text Message by Freight Train (`exag-text-train`) | warning | Comment prompt A/B |
| 11:12 | exaggerated | Printing One Page of Text With a 3D Printer (`exag-page-3dprinter`) | secret | - |
| 12:16 | exaggerated | Making Toast With a Volcano (`exag-toast-volcano`) | bold-claim | - |
| 13:20 | exaggerated | Pumping a Bike Tire With a Rocket Engine (`exag-bike-rocket`) | question | - |
| 14:24 | exaggerated | Running Your Phone Flashlight on a Fusion Reactor (`exag-flashlight-fusion`) | warning | - |
| 15:28 | exaggerated | Protecting Your Phone With a Car Airbag (`exag-airbag-phone`) | secret | - |
| 16:32 | whatIf | What If Batteries Never Ran Out? (`whatif-infinite-battery`) | bold-claim | - |
| 17:36 | whatIf | What If You Could See Wi-Fi Signals? (`whatif-see-wifi`) | question | - |
| 18:40 | whatIf | What If Screens Floated in the Air? (`whatif-hologram-screens`) | warning | - |
| 19:44 | whatIf | What If Computers Got Tired Like People? (`whatif-tired-computers`) | secret | - |
| 20:48 | explainer | How Your Phone Knows Where You Are (`explainer-gps`) | bold-claim | - |
| 21:52 | explainer | How Tap-to-Pay Works (`explainer-nfc-tap`) | question | - |
| 22:56 | explainer | Why an SSD Feels Instant (`explainer-ssd-fast`) | warning | - |

### Tuesday 2026-12-22

| ET slot | Lane | Topic | Hook formula | Experiment |
|---|---|---|---|---|
| 08:00 | exaggerated | Printing one page with a 3D printer (`exag-page-3dprinter-d2`) | contradiction | Hook formula variation |
| 09:04 | exaggerated | Making toast with a volcano (`exag-toast-volcano-d2`) | challenge | Caption-style test (no captions) |
| 10:08 | exaggerated | Pumping a bike tire with a rocket engine (`exag-bike-rocket-d2`) | insider | Comment prompt A/B |
| 11:12 | exaggerated | Running a flashlight on a fusion reactor (`exag-flashlight-fusion-d2`) | absurd-pairing | - |
| 12:16 | exaggerated | Protecting a phone with a car airbag (`exag-airbag-phone-d2`) | contradiction | - |
| 13:20 | exaggerated | Taking an elevator to space on a cable (`exag-elevator-orbit-d2`) | challenge | - |
| 14:24 | exaggerated | Cooling a laptop with an avalanche (`exag-fan-avalanche-d2`) | insider | - |
| 15:28 | exaggerated | Sending an email by carrier pigeon (`exag-email-carrier-pigeon-d2`) | absurd-pairing | - |
| 16:32 | whatIf | What if your phone had unlimited storage? (`whatif-memory-unlimited-d2`) | contradiction | - |
| 17:36 | whatIf | What if every click was instant? (`whatif-zero-latency-d2`) | challenge | - |
| 18:40 | whatIf | What if passwords disappeared? (`whatif-passwords-gone-d2`) | insider | - |
| 19:44 | whatIf | What if batteries never ran out? (`whatif-infinite-battery-d2`) | absurd-pairing | - |
| 20:48 | explainer | How a touchscreen feels your finger (`explainer-screen-touch-d2`) | contradiction | - |
| 21:52 | explainer | How fast charging works (`explainer-battery-charge-d2`) | challenge | - |
| 22:56 | explainer | What the padlock in your browser means (`explainer-https-lock-d2`) | insider | - |

### Wednesday 2026-12-23

| ET slot | Lane | Topic | Hook formula | Experiment |
|---|---|---|---|---|
| 08:00 | exaggerated | Running a flashlight on a fusion reactor (`exag-flashlight-fusion-d3`) | direct-address | Hook formula variation |
| 09:04 | exaggerated | Protecting a phone with a car airbag (`exag-airbag-phone-d3`) | number-shock | Caption-style test (no captions) |
| 10:08 | exaggerated | Taking an elevator to space on a cable (`exag-elevator-orbit-d3`) | comparison | Comment prompt A/B |
| 11:12 | exaggerated | Cooling a laptop with an avalanche (`exag-fan-avalanche-d3`) | what-if | - |
| 12:16 | exaggerated | Sending an email by carrier pigeon (`exag-email-carrier-pigeon-d3`) | direct-address | - |
| 13:20 | exaggerated | Printing one document on a paper mill (`exag-printer-forest-d3`) | number-shock | - |
| 14:24 | exaggerated | Charging a phone with the entire Sun (`exag-phone-sun-d3`) | comparison | - |
| 15:28 | exaggerated | Keeping one can cold with a data center (`exag-fridge-datacenter-d3`) | what-if | - |
| 16:32 | whatIf | What if batteries never ran out? (`whatif-infinite-battery-d3`) | direct-address | - |
| 17:36 | whatIf | What if you could see Wi-Fi? (`whatif-see-wifi-d3`) | number-shock | - |
| 18:40 | whatIf | What if screens floated in the air? (`whatif-hologram-screens-d3`) | comparison | - |
| 19:44 | whatIf | What if computers got tired? (`whatif-tired-computers-d3`) | what-if | - |
| 20:48 | explainer | How face unlock maps your face (`explainer-face-id-d3`) | direct-address | - |
| 21:52 | explainer | How your phone knows where you are (`explainer-gps-d3`) | number-shock | - |
| 22:56 | explainer | How tap-to-pay works (`explainer-nfc-tap-d3`) | comparison | - |

### Thursday 2026-12-24

| ET slot | Lane | Topic | Hook formula | Experiment |
|---|---|---|---|---|
| 08:00 | exaggerated | Cooling a laptop with an avalanche (`exag-fan-avalanche-d4`) | question | Hook formula variation |
| 09:04 | exaggerated | Sending an email by carrier pigeon (`exag-email-carrier-pigeon-d4`) | warning | Caption-style test (no captions) |
| 10:08 | exaggerated | Printing one document on a paper mill (`exag-printer-forest-d4`) | secret | Comment prompt A/B |
| 11:12 | exaggerated | Charging a phone with the entire Sun (`exag-phone-sun-d4`) | bold-claim | - |
| 12:16 | exaggerated | Keeping one can cold with a data center (`exag-fridge-datacenter-d4`) | question | - |
| 13:20 | exaggerated | Sending one text by freight train (`exag-text-train-d4`) | warning | - |
| 14:24 | exaggerated | Printing one page with a 3D printer (`exag-page-3dprinter-d4`) | secret | - |
| 15:28 | exaggerated | Making toast with a volcano (`exag-toast-volcano-d4`) | bold-claim | - |
| 16:32 | whatIf | What if computers got tired? (`whatif-tired-computers-d4`) | question | - |
| 17:36 | whatIf | What if the internet never slept? (`whatif-no-sleep-d4`) | warning | - |
| 18:40 | whatIf | What if your phone had unlimited storage? (`whatif-memory-unlimited-d4`) | secret | - |
| 19:44 | whatIf | What if every click was instant? (`whatif-zero-latency-d4`) | bold-claim | - |
| 20:48 | explainer | Why an SSD feels instant (`explainer-ssd-fast-d4`) | question | - |
| 21:52 | explainer | How Bluetooth pairing works (`explainer-bluetooth-pair-d4`) | warning | - |
| 22:56 | explainer | How a touchscreen feels your finger (`explainer-screen-touch-d4`) | secret | - |

### Friday 2026-12-25

| ET slot | Lane | Topic | Hook formula | Experiment |
|---|---|---|---|---|
| 08:00 | exaggerated | Charging a phone with the entire Sun (`exag-phone-sun-d5`) | challenge | Hook formula variation |
| 09:04 | exaggerated | Keeping one can cold with a data center (`exag-fridge-datacenter-d5`) | insider | Caption-style test (no captions) |
| 10:08 | exaggerated | Sending one text by freight train (`exag-text-train-d5`) | absurd-pairing | Comment prompt A/B |
| 11:12 | exaggerated | Printing one page with a 3D printer (`exag-page-3dprinter-d5`) | contradiction | - |
| 12:16 | exaggerated | Making toast with a volcano (`exag-toast-volcano-d5`) | challenge | - |
| 13:20 | exaggerated | Pumping a bike tire with a rocket engine (`exag-bike-rocket-d5`) | insider | - |
| 14:24 | exaggerated | Running a flashlight on a fusion reactor (`exag-flashlight-fusion-d5`) | absurd-pairing | - |
| 15:28 | exaggerated | Protecting a phone with a car airbag (`exag-airbag-phone-d5`) | contradiction | - |
| 16:32 | whatIf | What if every click was instant? (`whatif-zero-latency-d5`) | challenge | - |
| 17:36 | whatIf | What if passwords disappeared? (`whatif-passwords-gone-d5`) | insider | - |
| 18:40 | whatIf | What if batteries never ran out? (`whatif-infinite-battery-d5`) | absurd-pairing | - |
| 19:44 | whatIf | What if you could see Wi-Fi? (`whatif-see-wifi-d5`) | contradiction | - |
| 20:48 | explainer | How fast charging works (`explainer-battery-charge-d5`) | challenge | - |
| 21:52 | explainer | What the padlock in your browser means (`explainer-https-lock-d5`) | insider | - |
| 22:56 | explainer | How face unlock maps your face (`explainer-face-id-d5`) | absurd-pairing | - |

### Saturday 2026-12-26

| ET slot | Lane | Topic | Hook formula | Experiment |
|---|---|---|---|---|
| 08:00 | exaggerated | Printing one page with a 3D printer (`exag-page-3dprinter-d6`) | number-shock | Hook formula variation |
| 09:04 | exaggerated | Making toast with a volcano (`exag-toast-volcano-d6`) | comparison | Caption-style test (no captions) |
| 10:08 | exaggerated | Pumping a bike tire with a rocket engine (`exag-bike-rocket-d6`) | what-if | Comment prompt A/B |
| 11:12 | exaggerated | Running a flashlight on a fusion reactor (`exag-flashlight-fusion-d6`) | direct-address | - |
| 12:16 | exaggerated | Protecting a phone with a car airbag (`exag-airbag-phone-d6`) | number-shock | - |
| 13:20 | exaggerated | Taking an elevator to space on a cable (`exag-elevator-orbit-d6`) | comparison | - |
| 14:24 | exaggerated | Cooling a laptop with an avalanche (`exag-fan-avalanche-d6`) | what-if | - |
| 15:28 | exaggerated | Sending an email by carrier pigeon (`exag-email-carrier-pigeon-d6`) | direct-address | - |
| 16:32 | whatIf | What if you could see Wi-Fi? (`whatif-see-wifi-d6`) | number-shock | - |
| 17:36 | whatIf | What if screens floated in the air? (`whatif-hologram-screens-d6`) | comparison | - |
| 18:40 | whatIf | What if computers got tired? (`whatif-tired-computers-d6`) | what-if | - |
| 19:44 | whatIf | What if the internet never slept? (`whatif-no-sleep-d6`) | direct-address | - |
| 20:48 | explainer | How your phone knows where you are (`explainer-gps-d6`) | number-shock | - |
| 21:52 | explainer | How tap-to-pay works (`explainer-nfc-tap-d6`) | comparison | - |
| 22:56 | explainer | Why an SSD feels instant (`explainer-ssd-fast-d6`) | what-if | - |

### Sunday 2026-12-27

| ET slot | Lane | Topic | Hook formula | Experiment |
|---|---|---|---|---|
| 08:00 | exaggerated | Running a flashlight on a fusion reactor (`exag-flashlight-fusion-d7`) | warning | Hook formula variation |
| 09:04 | exaggerated | Protecting a phone with a car airbag (`exag-airbag-phone-d7`) | secret | Caption-style test (no captions) |
| 10:08 | exaggerated | Taking an elevator to space on a cable (`exag-elevator-orbit-d7`) | bold-claim | Comment prompt A/B |
| 11:12 | exaggerated | Cooling a laptop with an avalanche (`exag-fan-avalanche-d7`) | question | - |
| 12:16 | exaggerated | Sending an email by carrier pigeon (`exag-email-carrier-pigeon-d7`) | warning | - |
| 13:20 | exaggerated | Printing one document on a paper mill (`exag-printer-forest-d7`) | secret | - |
| 14:24 | exaggerated | Charging a phone with the entire Sun (`exag-phone-sun-d7`) | bold-claim | - |
| 15:28 | exaggerated | Keeping one can cold with a data center (`exag-fridge-datacenter-d7`) | question | - |
| 16:32 | whatIf | What if the internet never slept? (`whatif-no-sleep-d7`) | warning | - |
| 17:36 | whatIf | What if your phone had unlimited storage? (`whatif-memory-unlimited-d7`) | secret | - |
| 18:40 | whatIf | What if every click was instant? (`whatif-zero-latency-d7`) | bold-claim | - |
| 19:44 | whatIf | What if passwords disappeared? (`whatif-passwords-gone-d7`) | question | - |
| 20:48 | explainer | How Bluetooth pairing works (`explainer-bluetooth-pair-d7`) | warning | - |
| 21:52 | explainer | How a touchscreen feels your finger (`explainer-screen-touch-d7`) | secret | - |
| 22:56 | explainer | How fast charging works (`explainer-battery-charge-d7`) | bold-claim | - |

## How to use this plan

1. Pick the 15 topics for the day from the table and write 8 content beats + endcard for each.
2. Write 5 hook candidates per episode; score with `npm run hooks`; keep the winner.
3. Build, TTS, allocate to 65.0 s, run `node scripts/sanity.mjs`, render, publish.
4. After metrics arrive, run `npm run rank` and `npm run review`; re-run `npm run plan` so the next week reflects what worked.
