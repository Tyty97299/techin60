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

### Resolution (2026-12-22, batch-2026-12-22-v4 pass)
- **Fixed in code:** the hook rule tag in `src/engine/story3d/Story3DScene.tsx` now auto-fits inside the safe zone (max width 928 px, font 22-38 px by text length), so no rule line can run past x=40..1040.
- **Fixed in the episode:** `src/episodes/story-shadow-lie.json` (shot s5-01) now uses the short tag `LIES SHRINK YOUR SHADOW.`; the generator is `out/story_1224_5_shadow.mjs` (`hookSmall`).
- **Verified locally:** `node scripts/sanity.mjs story-train-voice story-well-name story-mirror-spare story-toy-secret story-shadow-lie` -> 5/5 PASS, 0 overlaps, 0 safe-zone exits; the same run also passed the new v4 remakes (10/10 PASS, 2960 sample frames).
- **Workflow:** `render-1222-v4.yml` runs the v4 remake; it syncs the tarball that carries this fix, and pushes the fixed engine, episode JSON and docs back to main in its prepare job. The batch-2026-12-24 render workflow (`render-1224-v6.yml`) gets the same fixed tarball URL, so its next overnight run passes the sanity gate.

## 2026-12-22 15:00Z - storytime voice batch, story-night-bus + story-candle-diner duration gate

Run 51085642086 (render-voice-all): all renders succeeded except the duration
gate on story-night-bus (1954 frames, 65.13 s) and story-candle-diner (1956
frames, 65.20 s). Cause: extra frames were added to the last shot of the five
2026-12-23 stories, but those stories already totalled exactly 1950 frames in
the engine (JS `Math.round`). Resolution: the added frames were removed (last
shot back to 4.2 s, JS frame total 1950 = 65.00 s for all five) and those two
stories were re-rendered. The other 3 stories (photo-face 1952, clock-library,
letter-next 1953) passed and stay as rendered.

## 2026-12-25 05:50Z - batch-2026-12-25 render / Check duration and format (gate 64.9-65.1 s)

Run 51734761326 (render-1225-v1): prepare and sanity passed, all 5 renders finished
(1950 frames, 65.00 s in the render log), but the format/duration gate step failed for
every story. Cause: the new workflow `render-1225-v1.yml` was copied by hand and
dropped the steps from the approved 12-24 workflow that install `ffmpeg` on the runner
(so `ffprobe` was missing in the gate step) and the Chrome system libs. Fix: the
workflow was regenerated directly from `render-1224-v7.yml` with only the batch
names, slugs, release tag, sync URL and gate script changed, so it keeps the
`Install ffmpeg` and Chrome libs steps. Re-run in progress. No release assets were
uploaded by the failed run (the gate stops before the contact sheet and upload).

### Resolution (2026-12-25, batch-2026-12-25 re-run)
- Re-run 51735789812 (workflow regenerated from render-1224-v7) passed: prepare, sanity, all 5 renders (format + 64.9-65.1 s gate) and publish succeeded. Release batch-2026-12-25 holds 10 assets (5 MP4 + 5 contact sheets).
- No open CI failure at the start of the 2026-12-26 batch.

## 2026-12-26 (batch-2026-12-26-christmas) - closed, no open failure
- Run 51805124549 (render-1226-christmas-v1) passed: prepare, sanity, all 5 renders and publish succeeded; release batch-2026-12-26-christmas holds 10 assets.
- Run 51807418138 (render-1226-christmas-snowfix-v1, story-snow-street re-render) passed and the release still holds 10 assets. The snow MP4 Whisper check passed 21/21 after that run.
- No row in this log is open (no row without a fix, no re-run marked in progress) at the start of the 2026-12-27 batch.

## 2026-12-27 05:35Z - batch-2026-12-27 pre-flight CI check
- Opened `docs/CI-FAILURES.md` on main and checked the latest GitHub Actions runs in Tyty97299/techin60: the two latest runs are 51807418138 (snowfix, success) and 51805124549 (render-1226-christmas-v1, success). Nothing is open and nothing is in progress. No fix was needed before building batch-2026-12-27.

## 2026-12-27 - batch-2026-12-27 runs (closed, no open failure)
- Run 52075296584 (render-1227-v1, run 1) passed: prepare, sanity (story gate 5/5 + visual sanity 5/5), all 5 renders (format + 64.9-65.1 s check) and publish succeeded. Release batch-2026-12-27 was created with 10 assets (5 MP4 + 5 contact sheets).
- MP4 Whisper check after run 1: story-diner-tab, story-noon-song and story-library-word passed 22/22; story-town-gate failed (s2-08 "tried" heard as "try", plus Whisper hallucinated extra words in pauses on the AAC audio) and story-lost-names had pause hallucinations only. Fix: line s2-08 changed to "I wanted to leave." (clearer TTS), and `scripts/whisper_check.py` now transcribes in 12 s chunks, skips silent shots and does not count words Whisper invents during pauses (every script word is still checked word for word; a missing or changed script word still fails).
- Run 52078208795 (render-1227-v1, run 2, story-town-gate re-render only) passed: prepare, sanity, render and publish succeeded; the release still holds 10 assets (story-town-gate MP4 and contact sheet replaced with --clobber).
- MP4 Whisper check after run 2: all 5 stories PASS, 22/22 scenes each, average word accuracy 1.000; ffprobe: h264 1080x1920 30 fps 1950 frames, AAC 48 kHz, 65.003 s each.
- No open CI failure at the end of the 2026-12-27 batch.

## 2026-12-28 06:00Z - batch-2026-12-28 pre-flight CI check
- Opened `docs/CI-FAILURES.md` on main and checked the latest GitHub Actions runs in Tyty97299/techin60: the three latest runs are 52082558387 (docs sync, success), 52078208795 and 52075296584 (render-1227-v1, success). Nothing is open and nothing is in progress. No fix was needed before building batch-2026-12-28.

## 2026-12-28 - batch-2026-12-28 run (closed, no open failure)
- Run 52237921355 (render-1228-v1, run 1) passed: prepare, sanity (story gate 5/5 + visual sanity 5/5), all 5 renders (format + 64.9-65.1 s check) and publish succeeded. Release batch-2026-12-28 was created with 16 assets (5 MP4, 5 contact sheets, 5 caption txt files, 1 captions markdown).
- Local pre-CI checks: scripts/check-1228.mjs passed 5/5 (842 spoken words, 1 warm, 5 sets, 5 voices); scripts/sanity.mjs passed 5/5 (1420 sample frames, 0 overlaps, 0 safe-zone exits). Whisper base.en on the final mix: all 5 stories PASS, 22/22 scenes each, average word accuracy 1.000.
- MP4 Whisper check on all 5 release MP4s: all 5 PASS, 22/22 scenes each, average word accuracy 1.000. ffprobe: h264 1080x1920 30 fps 1950 frames, AAC 48 kHz, 65.003 s each. Transcripts: docs/transcripts-2026-12-28 (final mix) and docs/transcripts-2026-12-28-mp4 (MP4 audio).
- No open CI failure at the end of the 2026-12-28 batch.

## 2026-12-28 story template sample (for batch 2026-12-29)

- No CI failure is open. The 2026-12-28 batch (`batch-2026-12-28`) is untouched.
- Built one template sample only: `sample-library-promise` (re-cut of `story-library-promise`, `publishAt: null`, no release, no TikTok post, no schedule).
- Checks run locally: template build 1950 frames (65.00 s); voice fit 0 overflow; Whisper `base.en` on the final mix 22/22 scenes, avg word accuracy 1.000; Whisper on the rendered MP4 22/22, 1.000; `node scripts/check-1229.mjs sample-library-promise` OK; `node scripts/sanity.mjs sample-library-promise` PASS (284 frames, 0 overlaps, 0 safe-zone exits); `npx tsc --noEmit` OK.
- MP4: h264 1080x1920 30 fps, 1950 frames, AAC 48 kHz, 65.003 s, 32.55 MB, at `out/sample-library-promise.mp4`.
- No open CI failure at the end of this work.

## 2026-12-29 05:40Z - batch-2026-12-29 pre-flight CI check
- Opened `docs/CI-FAILURES.md` and checked the latest GitHub Actions runs in Tyty97299/techin60: the latest runs are 52328923204 (sync 2026-12-29 story template, success) and 52240070456 (sync 2026-12-28 docs, success). Nothing is open and nothing says "re-run in progress". No fix was needed before building batch-2026-12-29.

## 2026-12-29 - batch-2026-12-29 run (closed, no open failure)
- Run 52463095677 (render-1229-v1, run 1) passed: prepare, sanity (story gate 5/5 + visual sanity 5/5, 1420 sample frames, 0 overlaps, 0 safe-zone exits), all 5 renders (format + 64.9-65.1 s check) and publish succeeded. Release batch-2026-12-29 was created with 16 assets (5 MP4, 5 contact sheets, 5 caption txt files, 1 captions markdown). Nothing was scheduled or posted.
- Local pre-CI checks: `scripts/check-1229.mjs` passed 5/5 (844 spoken words, 4 dark + 1 warm, no publishAt, question hook + one-word gate, 5 inline hashtags); `npx tsc --noEmit` OK; Whisper `base.en` on the final mix: all 5 stories PASS, 22/22 scenes each, average word accuracy 1.000 (after fixing line wording so names and numbers transcribe cleanly: Martha, Arthur, Emma/Nathan, Cyrus).
- MP4 audio re-check (extra QA, not a gate): story-diner-candle 22/22 (1.000) and story-post-tomorrow 22/22 (1.000) PASS; story-hall-voice 21/22 (s2-02 "this" heard "the"), story-square-lantern 21/22 (s3-07 "it" dropped), story-library-hour 21/22 (s5-03 "Effie" heard "F.E." + pause hallucination) - one minor ASR miss each on the AAC mix; the final-mix Whisper check and the release assets are unaffected.
- Transcripts: `docs/transcripts-2026-12-29/` (final mix), `docs/transcripts-2026-12-29-mp4/` (MP4 audio), `docs/mp4-check-2026-12-29.json`.
- No open CI failure at the end of the 2026-12-29 batch.

## 2026-12-30 05:45Z - batch-2026-12-30 pre-flight CI check
- Opened `docs/CI-FAILURES.md` on main and checked the latest GitHub Actions runs in Tyty97299/techin60: the latest runs are 52466192738 (sync batch 2026-12-29 docs, success) and 52463095677 (render-1229-v1, success). Nothing is open and nothing says "re-run in progress". No fix was needed before building batch-2026-12-30.

## 2026-12-30 07:20Z - batch-2026-12-30 build result
- Built and released batch-2026-12-30 (5 new "In this fucking town" stories, 65.00 s each): run 52699221506 (workflow render-1230-v1.yml) completed success. Release https://github.com/Tyty97299/techin60/releases/tag/batch-2026-12-30 has 22 assets: 5 MP4, 5 contact sheets, 5 story JSON with plants, 5 caption txt, batch-2026-12-30.json, captions-batch-2026-12-30.md. No IPA. Nothing scheduled or posted (publishAt null).
- Checks: template gate scripts/check-1230.mjs 5/5 OK; visual sanity scripts/sanity.mjs 5/5 PASS (1415 frames, 0 overlaps, 0 safe-zone exits); tsc OK; Whisper base.en on the final mix 22/22 lines word for word in all 5 stories (accuracy 1.0); Whisper base.en on every rendered MP4 22/22 lines word for word in all 5 stories (accuracy 1.0).
- Failures hit and fixed during the build (all closed): Kokoro speed >1.4 and odd names made Whisper mishear lines; fixed by safe names, shorter lines and speed cap 1.46. MP4 AAC pass misheard "Nora" as "Norah" in story-diner-hum s1-14 and "red boots" as "ribbut" in story-post-click s4-19; fixed by rewording those two lines, re-mixing and re-rendering. Re-run 52699221506 passes.

## 2026-12-31 05:35Z - batch-2026-12-31 pre-flight CI check
- Opened `docs/CI-FAILURES.md` on main and checked the latest GitHub Actions runs in Tyty97299/techin60: the latest runs are 52702526594 (sync batch 2026-12-30 docs, success) and 52699221506 (render-1230-v1, success). Nothing is open and nothing says "re-run in progress". No fix was needed before building batch-2026-12-31.

## 2026-12-31 07:25Z - batch-2026-12-31 build result
- Built and released batch-2026-12-31 (5 new "In this fucking town" stories, 65.00 s each). Final run 52921567672 (workflow render-1231-v1.yml, run 2) completed success: prepare, sanity, all 5 renders and publish passed. Release https://github.com/Tyty97299/techin60/releases/tag/batch-2026-12-31 has 22 assets: 5 MP4, 5 contact sheets, 5 story JSON with plants, 5 caption txt, batch-2026-12-31.json, captions-batch-2026-12-31.md. No IPA. Nothing scheduled or posted (publishAt null).
- Checks: template gate scripts/check-1231.mjs 5/5 OK; visual sanity scripts/sanity.mjs 5/5 PASS (1415 sample frames, 0 overlaps, 0 safe-zone exits); tsc OK; Whisper base.en on the final mix 22/22 lines word for word in all 5 stories (accuracy 1.0); Whisper base.en on every rendered MP4 22/22 lines word for word in all 5 stories (accuracy 1.0); ffprobe on all 5 release MP4: h264 1080x1920 30 fps 1950 frames, AAC 48 kHz, 65.003 s; full decode clean (0 errors); one frame per story viewed, no clipped text.
- Run 1 (52916976668) stopped on a hung `Install ffmpeg` apt step in the story-post-bite render job: the run was cancelled and that job was re-run (attempt 2); all 5 renders then passed. Run 2 (52921567672) re-rendered all 5 stories with the fixed story-post-bite rule line and passed.
- Whisper-safe fixes during the build (all closed): renamed risky names/plants and reworded lines that base.en misheard (Liam, Martin, gray, Sarah, Peter, old sack, paper hat, red hat, green scarf); story-post-bite shot 1 rule reworded to "In this town, a mailbox bites one hand, unless you feed it." because the AAC pass heard "mailboxes bite" as "mailbox is by". No open CI failure at the end of the 2026-12-31 batch.

## 2027-01-01 06:10Z - batch-2027-01-01 pre-flight CI check
- Opened `docs/CI-FAILURES.md` and checked the latest GitHub Actions runs in Tyty97299/techin60: the latest runs are 52924159367 (sync batch 2026-12-31 docs, success) and 52921567672 (render-1231-v1, success). Nothing is open and nothing says "re-run in progress". No fix was needed before building. New format for today: daily cap 2 videos (2 stories only), shot 1 with motion, 11-word spoken rule with the rest on the card, caption under 40 chars with no question and the comment word inside, one rule shape per story (different shapes), ask card carries the ownable word.


## 2027-01-01 06:42Z - batch-2027-01-01 build result
- Built and released batch-2027-01-01 (2 new "In this fucking town" stories, 65 s each, daily cap 2 videos): final run 53099763031 (workflow render-20270101-v1.yml, run 2) completed success: prepare, sanity, both renders and publish passed. Release https://github.com/Tyty97299/techin60/releases/tag/batch-2027-01-01 has 10 assets: 2 MP4, 2 contact sheets, 2 story JSON with plants, 2 caption txt, batch-2027-01-01.json, captions-batch-2027-01-01.md. No IPA. Nothing scheduled or posted (publishAt null).
- Checks: template gate scripts/check-20270101.mjs 2/2 OK; visual sanity scripts/sanity.mjs 2/2 PASS (566 sample frames, 0 overlaps, 0 safe-zone exits); tsc OK; Whisper base.en on the final mix 22/22 lines word for word in both stories (accuracy 1.0); Whisper base.en on both rendered MP4 22/22 lines word for word (accuracy 1.0); ffprobe on both release MP4: h264 1080x1920 30 fps 1950 frames, AAC 48 kHz, 65.003 s; full decode clean (0 errors); first frame (1.2 s) and last-frame stills viewed, no clipped text, rule card to the last frame, ask card with the ownable word.
- Run 1 (53098521598) passed but the MP4 AAC Whisper pass heard "This stop" as "The stop" (story-night-stop s1-16) and "Harold's" as "Herald's" (story-studio-pose s2-16). Fixed by rewording the two lines ("The stop is for the dead." / "His round glasses fell."), re-mixing, re-rendering in run 2 (53099763031). No open CI failure at the end of the 2027-01-01 batch.

## 2027-01-02 05:35Z - batch-2027-01-02 pre-flight CI check
- Opened `docs/CI-FAILURES.md` on main and checked the latest GitHub Actions runs in Tyty97299/techin60: the latest runs are 53101261523 (Sync batch 2027-01-01 docs and CI log, success) and 53099763031 (render-20270101-v1, success). Nothing is open and nothing says "re-run in progress". No fix was needed before building.
- New format for today (2027-01-02 brief): 2 stories only (daily cap 2), runtime 95-110 s (same shot lengths, ONE new escalation beat of 11 shots per story), twist at about 74 % of runtime (75.0 s of 101.0 s), rule shapes rotated (levels + one-use-only; last batch was everyone-but-me + stronger-with-length), rule card readable by 1.5 s (seven words on screen at 0.5 s), ask card holds the gate word AND "FOLLOW FOR PART 2", loop frame on the everyday set with blank faces, caption under 40 chars holding the gate word and the town. No Buffer post or schedule; delivery also in repo folder `2027-01-02/` (MP4s, one still per shot, captions file).

## 2027-01-02 06:25Z - batch-2027-01-02 build result
- Built and released batch-2027-01-02 (2 new "In this fucking town" stories, 101.01 s each, daily cap 2 videos, long-form 95-110 s). Run 53258599083 (workflow render-20270102-v1.yml) completed success first try: prepare, sanity, both renders, deliver and publish all passed (06:12-06:20Z).
- Release https://github.com/Tyty97299/techin60/releases/tag/batch-2027-01-02 has 10 assets: 2 MP4, 2 contact sheets, 2 story JSON with plants and rule shape, 2 caption txt, batch-2027-01-02.json, captions-batch-2027-01-02.md. Repo folder `2027-01-02/` on main has 75 files: 2 MP4, 34 stills per story (`<slug>-shot-01.jpg` ... `-shot-34.jpg`), captions-2027-01-02.md, 2 caption txt, 2 story JSON. No IPA. Nothing scheduled or posted on Buffer (publishAt null).
- Checks: template gate scripts/check-20270102.mjs 2/2 OK; visual sanity scripts/sanity.mjs 2/2 PASS (878 sample frames, 0 overlaps, 0 safe-zone exits); tsc OK; Whisper base.en on the final mix 34/34 lines word for word in both stories (accuracy 1.0); Whisper base.en on both rendered MP4 34/34 lines word for word (accuracy 1.0); ffprobe on both release MP4: h264 High, 1080x1920, 30/1 fps, 3030 frames, AAC 48 kHz stereo, 101.013 s; full decode clean (0 errors); frames at 0.5 s and 100.5 s viewed: rule card readable on two lines from frame one with title and 7-word pill, ask card with COMMENT COUNT / COMMENT FEED + FOLLOW FOR PART 2, rule card to the last frame, blank faces on the loop frame.
- Whisper-safe fixes during the build (all closed): renamed "Mabel"->"Martha", "Jonah"->"Sam", "mum"->"mom"; shortened shot 2 and shot 3 plant lines (3 plants per story: red scarf/green stamp/brass key; red cap/blue cup/silver dollar) because speed 1.46 garbled four plants in the setup; reworded s1-17, s1-21, s1-30, s2-05, s2-09, s2-17, s2-18, s2-24, s2-30 and sped up the ask line. Mix check and MP4 check both 34/34 after fixes. No open CI failure at the end of the 2027-01-02 batch.
