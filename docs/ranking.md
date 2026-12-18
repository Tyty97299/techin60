# Ranking episodes by real numbers

The next batch should copy what worked, not what we guessed worked. `scripts/rank-episodes.mjs` is the repeatable step.

## 1. Add the numbers

Create `analytics/metrics.json` (not committed with private data if you prefer; `analytics/metrics.example.json` shows the shape). One row per published episode:

```json
{
  "episodes": [
    {
      "slug": "exag-nuclear-earbuds",
      "date": "2026-12-18",
      "views": 12000,
      "likes": 900,
      "comments": 40,
      "shares": 25,
      "watchTimeSec": 28,
      "durationSec": 65,
      "avgWatchPct": 0.43
    }
  ]
}
```

Only `slug` and `views` are required. `avgWatchPct` is optional; if it is missing, the script uses `watchTimeSec / durationSec`. Hook type, hook score, hook style, and category are read from `src/episodes/<slug>.json` when available, or from the row itself.

## 2. Run the ranking

```bash
npm run rank
# or a different file
npm run rank -- analytics/metrics.json
# machine-readable
npm run rank -- analytics/metrics.json --json
```

If no file exists yet, the script prints the expected path and schema and exits 0. It is safe to run before today's numbers are in.

## 3. Score: multiples of the account average

Each reel is compared with the account average across all rows in the file:

- `viewsMultiple = views / account average views`
- `engagementMultiple = engagement rate / account average engagement rate`
- `viralityMultiple = 0.7 * viewsMultiple + 0.3 * engagementMultiple`

A reel above 1.00x beat the account average. The script prints the ranked table tagged with the hook type (`hookType`, from `docs/hooks.md`) and hook score each episode used, plus average multiple by hook type, lane, posting time, captions and experiment, and a short guidance block for the next batch. Use `--json` for the full machine-readable list.

## 4. Use it for the next batch

1. After the videos have run for a day, export views/likes/comments/watch time into `analytics/metrics.json`.
2. Run `npm run rank`.
3. Run `npm run plan` to generate `docs/weekly-plan.md` (topics + hook formulas for the next 7 days).
4. Run `npm run review` to generate `docs/profile-review.md` (what worked by hook type, lane, topic, posting time and captions; what to change next week).
5. Keep one or two experiments in each batch so the ranking keeps learning. Record the experiment in the episode JSON (`experiment` field) and in `src/episodes/batch.json`.
6. Re-run `rank`, `plan` and `review` after the new batch and compare.

If `analytics/metrics.json` has no usable rows yet, all three scripts still run: `rank` prints the expected schema, and `plan` / `review` write markdown that says no metrics are available and fall back to `analytics/hook-scores.jsonl`, the hook rubric and the batch metadata.

## 5. 2026-12-20 batch experiments

- Caption-style test: `exag-page-3dprinter` has `captionStyle: "none"` (headline, kicker and badges carry the text).
- Visual test: `exag-phone-sun` uses multi-prop scene compositions (hero + supporting props) instead of a single hero prop.
- Hook variation: 15 episodes span 9 hook types (`number-shock`, `absurd-pairing`, `comparison`, `warning`, `bold-claim`, `what-if`, `direct-address`, `question`, `secret`).
- Comment prompts inside the outro: `exag-phone-sun` (SUN), `whatif-see-wifi` (WIFI), `explainer-gps` (GPS).
