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

## 3. Score

Each episode gets a 0-100 score:

- 45% views (normalised to the best episode in the set)
- 25% engagement rate: `(likes + comments + shares) / views`
- 20% watch-through: average watch percentage
- 10% comments (normalised)

The script prints the ranked table tagged with the hook type (`hookType`, from `docs/hooks.md`) and hook score each episode used, plus average score by hook type, by hook style, and by category, and a short guidance block for the next batch. When you rewrite a winning hook for the next batch, score the candidates first with `scripts/score-hooks.mjs` (see `docs/hooks.md`).

## 4. Use it for the next batch

1. After today's videos have run for a day, export views/likes/comments/watch time into `analytics/metrics.json`.
2. Run `npm run rank`.
3. Take the top hook type and top category. Write the next batch's cold opens with that hook type, and vary the others across the 26 formulas in `docs/hooks.md`.
4. Keep one or two experiments in each batch so the ranking keeps learning. Record the experiment in the episode JSON (`experiment` field) and in `src/episodes/batch.json`. For the 2026-12-20 batch, the comment prompt flag (`commentPrompt` on the endcard scene) is planned for 2-3 episodes.
5. Re-run the ranking after the new batch and compare.

For the 2026-12-19 batch, the planned experiments are: bold claim cold open (`exag-email-print-factory`), no captions (`exag-screen-carwash`), question hook (`whatif-morse-internet`), and a different mascot role (`explainer-cloud-where`). Once 2026-12-18 numbers exist, compare these against the baseline hooks before locking the 2026-12-20 hooks.
