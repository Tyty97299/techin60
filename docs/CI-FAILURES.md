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
- How to fix: open the sanity log, note the episode and beat it names, move the colliding badge or label into its own grid cell with at least 24 px gap, keep text inside the 9:16 safe zone, then rerun the sanity check before rendering. Fixed in the next run.

### Run 50303699931 - Render daily batch (batch-2026-12-18-v2) - 13:19 UTC - main - commit 9232b2b
- Failed job/step: publish / Verify format (65.0 s, 1080x1920, 30 fps, h264 + aac).
- What failed: prepare, sanity and all 10 cartoon renders succeeded, but at least one rendered MP4 did not match the required format (65.0 s, 1080x1920, 30 fps, h264 + aac), so publishing the release stopped.
- How to fix: read the publish log to find which episode and which value was off, correct that episode's timing, resolution, frame rate or audio in the Remotion render settings, re-render that episode and publish again. In progress.
