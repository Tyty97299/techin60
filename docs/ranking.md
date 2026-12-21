# Ranking episodes by real numbers

> **Archive note (2026-12-22):** the Tech in 60 tech-fact format is retired. The daily pipeline now makes
> **"In this town..."** storytime shorts (see `docs/in-this-town-format.md`, `docs/weekly-plan.md` and
> `docs/stories-2026-12-22-v2.md`). This ranking page is kept as a history of the old format; the numbers
> below are from the 2026-12-19 pull and do not describe the new niche.

Data: TikTok @tylian.dev via Zernio, synced 2026-12-19 10:49 UTC. All 11 videos published so far (6 from 2026-12-18, 5 from 2026-12-19). The 2026-12-19 v2 batch starts publishing 2026-12-19 08:00 ET, so it has no numbers yet. Raw rows: `analytics/metrics.json`.

## 1. How the numbers are entered

`analytics/metrics.json` holds one row per published episode (`slug`, `date`, `publishAt`, `views`, `likes`, `comments`, `shares`, `saves`, `follows`, `durationSec`). Hook type, hook score and lane are read from `src/episodes/<slug>.json`. Watch time is optional per row (`avgWatchPct` or `watchTimeSec`); when it is missing the ranking prints `n/a` instead of `0%`. This pull had no per-video watch time, only the account range of 3.5 to 9 s per view, so `retention` is stored at the top level of the file.

## 2. Run the ranking

```bash
npm run rank
npm run rank -- analytics/metrics.json --json
```

Score: `viralityMultiple = 0.7 * viewsMultiple + 0.3 * engagementMultiple`, where each multiple is against the account average. Above 1.00x = beat the account average.

## 3. Real ranking (2026-12-19 pull)

Account average: **46 views**, **0.8% engagement**, 11 videos.

| Rank | Reel | Lane | Hook type | Virality | Views x | Eng x | Views | Eng% | Likes | Comments |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `exag-lightning-phone` | exaggerated | absurd-pairing | 2.74x | 2.52x | 3.24x | 115 | 2.6% | 3 | 0 |
| 2 | `exag-nuclear-earbuds` | exaggerated | absurd-pairing | 1.78x | 1.93x | 1.41x | 88 | 1.1% | 1 | 0 |
| 3 | `exag-cheap-charger` | exaggerated | pov | 1.77x | 1.91x | 1.43x | 87 | 1.1% | 1 | 0 |
| 4 | `exag-liquid-nitrogen-soda` | exaggerated | absurd-pairing | 1.75x | 1.87x | 1.46x | 85 | 1.2% | 1 | 0 |
| 5 | `exag-hurricane-hands` | exaggerated | absurd-pairing | 1.59x | 0.79x | 3.45x | 36 | 2.8% | 1 | 0 |
| 6 | `exag-combine-lawn` | exaggerated | absurd-pairing | 1.37x | 1.95x | 0.00x | 89 | 0.0% | 0 | 0 |
| 7 | `whatif-computers-never-existed` | whatIf | what-if | 0.02x | 0.02x | 0.00x | 1 | 0.0% | 0 | 0 |
| 8 | `whatif-internet-day` | whatIf | what-if | 0.00x | 0.00x | 0.00x | 0 | 0.0% | 0 | 0 |
| 9 | `whatif-no-battery-phone` | whatIf | what-if | 0.00x | 0.00x | 0.00x | 0 | 0.0% | 0 | 0 |
| 10 | `explainer-wifi-radio` | explainer | secret | 0.00x | 0.00x | 0.00x | 0 | 0.0% | 0 | 0 |
| 11 | `explainer-touchscreen` | explainer | insider | 0.00x | 0.00x | 0.00x | 0 | 0.0% | 0 | 0 |

- Comments, shares and saves are 0 on every video. One follow was gained (`exag-nuclear-earbuds`). Followers: 0.
- **Top reel:** `exag-lightning-phone` (115 views, 3 likes, 2.74x account average, absurd-pairing hook).
- **By hook type:** absurd-pairing 1.85x (5 reels, 83 avg views); pov 1.77x (1 reel); what-if 0.01x (3 reels); secret and insider 0x (1 reel each).
- **By lane:** exaggerated 1.83x and 83 avg views (6 reels); whatIf 0.01x and 0 avg views (3 reels); explainer 0x and 0 avg views (2 reels).
- **By posting time:** 11:00 ET is #1 (115 views), then 09:30 (88), 08:00 (87), 14:00 (85), 15:30 (36), 12:30 (89, 0 likes); all what-if and explainer slots (17:00, 18:30, 20:00, 21:30, 23:00) got 0-1 views. The posting time is confounded with lane in this pull.
- **Retention:** account average watch time is 3.5 to 9 s per view out of 65 s. The first 3 to 5 seconds are the weak point, not the topic list.

## 4. What the ranking tells the next batch

1. Model the cold open on `exag-lightning-phone`: absurd pairing, payoff image in the first 2 s, hook under 12 words.
2. Put the strongest topics in the exaggerated lane. `absurd-pairing` is the strongest hook type so far, but the sample is small (5 reels), so keep testing other hook types.
3. What-if and explainers got no views. Keep the 8/4/3 mix, but give those lanes the same retention fix (payoff in the first 2 s, question hooks) before judging the topics.
4. Zero comments, shares and saves means no sharing loop yet. The 2026-12-21 batch adds comment prompts on 3 episodes across lanes and logs the experiments in `docs/experiments.md`.
5. Re-run `npm run rank`, `npm run plan` and `npm run review` after the next metrics pull. If per-video watch time arrives, add it to `analytics/metrics.json` so `watch%` is no longer `n/a`.

## 5. Files

- `analytics/metrics.json` — the numbers (this pull).
- `scripts/rank-episodes.mjs` — the ranking (`npm run rank`).
- `scripts/weekly-plan.mjs` — generates `docs/weekly-plan.md` (`npm run plan`).
- `scripts/profile-review.mjs` — generates `docs/profile-review.md` (`npm run review`).
- `docs/experiments.md` — experiment log for 2026-12-21 (and earlier).
