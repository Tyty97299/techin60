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

### Run 50311032494 - Render daily batch (batch-2026-12-19) - 14:04 UTC - main - commit d59d212
- Failed job/step: sanity / Visual sanity check (all 11 episodes).
- What failed: the automatic layout check (scripts/sanity.mjs) found text boxes that overlap in several of the new exaggerated episodes. For example: exag-email-print-factory 8/79 frames ("FEW", "KILOBYTES" overlap the label "ONE SHORT EMAIL"), exag-wifi-satellite 9/78 frames ("MINUTE", "ORBIT" overlap "LOW EARTH ORBIT"), exag-watch-windfarm 10/77 frames (number and words overlap "ONE 3 MW TURBINE AT FULL POWER"), exag-phone-arctic 9/78 frames ("TO", "500", "M" overlap "ROSS ICE SHELF"). In each case the small scene label collides with the big numbers or caption words around it. Because sanity failed, the render and publish jobs were skipped, so no videos or release were made for this run.
- How to fix: in the failing episodes, move each scene's sub-label into its own grid cell (or make the label a header above the numbers) so it keeps at least 24 px of gap from every word and number, stay inside the 40..1040 x 150..1580 safe zone, keep all text out of the caption zone, then run `node scripts/sanity.mjs` again until all 11 episodes pass before rendering. The engine chat is fixing it in the next run.

## 2026-12-19

### Run 50492116172 - Render v3 remakes (2026-12-19) - 13:17 UTC - main - commit a95b52e
- Failed job/step: publish / Verify all 10 episodes and contact sheets are on the release.
- What failed: prepare, sanity and all 10 renders succeeded (each render job uploaded its MP4 and contact sheet to the `batch-2026-12-19-v3` release as soon as it finished), but the publish job's check that all 10 episodes and contact sheets are on the release failed. The release does contain all 20 assets now, so the check likely ran before the last render uploads had landed, or did not account for the per-episode uploads finishing in parallel.
- How to fix: make the publish job wait for every render job (or poll the release assets with a short retry loop for up to ~2 minutes) before the verify step fails, then re-run only the publish job. The 10 remade episodes are on the release and do not need re-rendering.

## 2026-12-21

### Run 50833561323 - Render batch 2026-12-22-v3 (In This Town, 4 stories) - 15:29 UTC - main - commit cead55d
- Failed job/step: render (story-mirror-midnight) / Check duration and format.
- What failed: prepare, sanity and three of the four renders succeeded. The render step for `story-mirror-midnight` finished, but the format check that follows it failed. That check prints the video codec, size, frame rate and audio codec, then requires the duration to be inside 64.9 to 65.1 s (`awk` gate on `ffprobe` duration). The duration of this render landed outside that window, so the gate exited 1. The contact sheet, the per-story release upload and the artifact upload were skipped for this story. The `publish` job was skipped too, so the workflow ended as failed. The release `batch-2026-12-22-v3` holds only 6 of the 8 assets: story-last-train, story-wish-costs and story-last-call (MP4 + contact sheet each).
- How to fix: read the `duration=` line in this job's log to see how far off it was. Then fix the timeline of `story-mirror-midnight` in `src/episodes/story-mirror-midnight.json` so the total length is exactly 65.0 s at 30 fps (1,950 frames), and check that its last beat does not add or drop a frame at the end. Re-render only this story (`node scripts/render.mjs story-mirror-midnight out/story-mirror-midnight.mp4`), then run the same `ffprobe` duration gate and upload the MP4 and contact sheet to the release. The other three stories do not need re-rendering.

## 2026-12-22

### Run 51061998099 - Render batch 2026-12-24 (In This Town v6, 5 stories, 65 s) - 12:51 UTC - main - commit 3908dae
- Failed job/step: sanity / Visual sanity check (captions + safe zones, all 5 stories) (job 157660667509).
- What failed: prepare passed and the v6 story gate passed for all 5 stories (21 shots each, 65.00 s, 818 spoken words). The sanity check passed for 4 of 5 episodes. It failed for `story-shadow-lie`: 14 of 296 sample frames have layout problems. From 0.06 s to about 2.8 s of the story (shot s5-01) the hook line "IN THIS TOWN, EVERY LIE SHRINKS YOUR SHADOW." sits at x=0, y=340, w=1080, h=78, so it runs past the left and right edges of the 40..1040 x safe zone. The other four stories have 0 overlaps and 0 safe-zone exits. Because sanity failed, the `render` and `publish` jobs were skipped, so no MP4s were made and the `batch-2026-12-24` release holds no video assets.
- How to fix: in `src/episodes/story-shadow-lie.json` (shot s5-01) make the hook line fit the safe zone: cap its width so the box stays inside x=40..1040, for example with a narrower max width, a smaller hook font size for 46 characters, or a line break into two shorter lines. Then run `node scripts/sanity.mjs story-shadow-lie` until it reports 0 safe-zone exits, and run the other four slugs too. After that, re-run the failed `sanity` job (or the whole workflow) so `render` and `publish` can run and fill the `batch-2026-12-24` release.

### Run 51062642568 - Render batch 2026-12-24 (same workflow) - 12:55 UTC - main - commit 7398d3e
- Failed job/step: sanity / Visual sanity check (captions + safe zones, all 5 stories) (job 157662905825). Repeat of the failure above.
- What failed: the same `story-shadow-lie` hook line "IN THIS TOWN, EVERY LIE SHRINKS YOUR SHADOW." is at x=0, w=1080 in shot s5-01 (14 of 296 frames, 0.06 s to about 2.8 s). The other four stories pass with 0 overlaps and 0 safe-zone exits. The hook fix was not in this attempt, so `render` and `publish` were skipped again and the `batch-2026-12-24` release still has no video assets. This run also pushed its sanity log to `docs/_sanity-debug.txt` (commit 104bf6d).
- How to fix: same fix as the entry above. Change the hook layout in `src/episodes/story-shadow-lie.json` (shot s5-01) so the box sits inside x=40..1040, re-run `node scripts/sanity.mjs story-shadow-lie` until it reports 0 safe-zone exits, then run the workflow again. Tylian's rule now: build videos only overnight, so this batch is rebuilt in the overnight run when it is due, not in the daytime.

### Run 51067538321 - Render batch 2026-12-22-v4 (In This Town experiment remake, 5 stories, 65 s) - 13:19 UTC - main - commit e205040
- Failed job/step: prepare / Sync batch 2026-12-22-v4 tarball and push source to main (job 157679425239).
- What failed: the tarball was unpacked and committed fine (6e6645e, 138 files, including `docs/STYLE-SHEET.md`, `docs/inspiration/2026-12-22-pedrambuilds-reels-studio.md`, the new audio files and `src/episodes/batch-2026-12-22-v4.json`), but the push to main was rejected by GitHub: "refusing to allow a GitHub App to create or update workflow `.github/workflows/render-1222-v3.yml` without `workflows` permission". The sync tarball carried a changed workflow file, and the job's token only has `contents: write`, so the whole push failed. Because prepare failed, `sanity`, `render` and `publish` were skipped, so the v4 remake has no videos and `batch-2026-12-22-v4` has no assets.
- How to fix: keep workflow files out of the automation. In the prepare step, remove `.github` from the `git add -A src public/audio public/fonts scripts docs README.md analytics metrics .github` list (or add `.github` to `.gitignore` for the bot commit), and do not ship `.github/workflows/*` inside the sync tarball. Workflow changes then get committed by hand or by a tool with workflow permission, and the render workflow keeps running the version already on main. After that, re-run the workflow so render and publish can fill `batch-2026-12-22-v4`.
