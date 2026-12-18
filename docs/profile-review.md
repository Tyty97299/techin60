# Profile review

Generated: 2026-12-18T16:49:32.634Z

## Status: no usable metrics yet

`analytics/metrics.json` has no rows with real view counts yet, so there is nothing to rank for this week. The first metrics pull is expected after 07:15 ET on 2026-12-19. Run `npm run review` again after `analytics/metrics.json` is populated.

## What is already known from hook scoring and the batch

- Planned for this batch: 15 episodes (8 exaggerated, 4 What-if, 3 explainers).
- Hook types used: number-shock (3), absurd-pairing (2), comparison (3), warning (1), bold-claim (2), what-if (1), direct-address (1), question (1), secret (1).
- Logged hook scores: 26 records in analytics/hook-scores.jsonl.
- Comment prompts planned: exag-phone-sun, whatif-see-wifi, explainer-gps.

## What to check when the numbers arrive

- Which hook type has the highest average multiple of the account average (views and engagement), with at least 2 reels per type before trusting a winner.
- Whether the exaggerated lane still beats What-if and explainers; if one lane trails, keep the lane but change its hook types first.
- Whether comment-prompt reels get more comments per view, and whether the prompt keyword shows up in the comments.
- Whether the caption-style experiment (no captions on `exag-page-3dprinter`) changes watch-through or comments.
- Whether the visual experiment (multi-prop compositions on `exag-phone-sun`) changes watch-through vs the single-prop reels.
- Which posting times beat the account average; keep the best slots and move weak topics to stronger slots.

## What to change next week (default plan until data says otherwise)

- Keep 15/day: 8 exaggerated, 4 What-if, 3 explainers.
- Test at least 5 hook types again, but give extra slots to the types that scored highest in `analytics/hook-scores.jsonl` and in the first day of metrics.
- Keep comment prompts on 3-4 episodes across lanes; use easy two-choice or "comment X for part 2" wording.
- Run one caption-style test and one visual test in the exaggerated lane, one test in What-if, one in explainers.
- Do not change style: stay flat-vector cartoon, voice + SFX only, +40% narrator, ~205 words/min.
