# CI failure log (Tech in 60)

Every GitHub Actions failure notice is written here with what failed and how to fix it, then the email is deleted.

## 2026-12-18

### Run 50202589243 - Render daily batch - 01:36 UTC - main - commit 73b8f92
- Failed job/step: prepare / Sync source update (once, from SYNC_URL).
- What failed: the prepare job could not apply the source update, so the batch render never started.
- How to fix: make sure SYNC_URL points to a reachable archive, and that the sync step does not fail when a file already exists. A follow-up commit fixed it and the batch-2026-12-18 release was published.

### Run 50303071806 - Render daily batch (batch-2026-12-18-v2) - 13:16 UTC - main - commit a14c31a
- Failed job/step: sanity / Visual sanity check (all 10 episodes).
- What failed: the new automatic visual sanity check flagged overlapping text boxes or text outside the safe zone in at least one of the 10 remade cartoon episodes.
- How to fix: open the sanity log, note the episode and beat it names, move the colliding badge or label into its own grid cell with at least 24 px gap, keep text inside the 9:16 safe zone, then rerun the sanity check before rendering. In progress.
