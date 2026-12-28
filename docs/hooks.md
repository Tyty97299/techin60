# Hook formulas and scoring

A reel lives or dies in the first second. Write **3 to 6 candidate hooks** for every episode, score each one, and record the **highest-scoring** hook. Do not record the first one you wrote.

This doc covers:

1. 26 named hook formulas for the three Tech in 60 lanes: exaggerated, what-if, explainer.
2. The 1-10 hook scoring rubric.
3. The scorer script (`scripts/score-hooks.mjs`) and how it logs the chosen score.
4. The `hookType` / `hookScore` fields in episode JSON and `batch.json`.
5. The comment prompt experiment flag.

## 1. The 26 hook formulas

Use the formula id as the `hookType` value in episode JSON and `batch.json`. Each example is a real cold open for a Tech in 60 topic. Keep the hook to the first 1-2 sentences of the voice line and the on-screen headline.

### Exaggerated lane

| # | id | Name | Pattern | Filled Tech in 60 example |
|---|----|------|---------|---------------------------|
| 1 | `absurd-pairing` | Absurd pairing | Tiny everyday thing + huge machine | "Charging your earbuds with a nuclear power plant. One reactor. Two tiny earbuds." |
| 2 | `bold-claim` | Bold claim | State the crazy action as a plain fact | "One email. One giant newspaper press. Seventy thousand copies an hour." |
| 3 | `pov` | POV | Put the viewer inside the scene | "POV: you bought a two dollar charger, and tonight it burns down your whole street." |
| 4 | `number-shock` | Number shock | Lead with one huge or tiny number | "Seventy thousand newspapers an hour. All for one email." |
| 5 | `what-if` | What-if | Ask what happens if the rule breaks | "What if your phone had no battery? Not a dead battery. None at all." |
| 6 | `myth-bust` | Myth bust | Kill a belief people hold | "Your phone is not waterproof. That car wash would kill it." |
| 7 | `they-dont-tell-you` | They don't tell you | Hint at a hidden downside | "They don't tell you what happens when you wash your phone in a car wash." |
| 8 | `countdown` | Countdown | Promise a ranked list | "Three reasons your Wi-Fi is slow. Number one is not your router." |
| 9 | `nobody-knows` | Nobody knows | Point at common ignorance | "Nobody knows where the cloud really is. It is not in the sky." |
| 10 | `warning` | Warning | Start with a danger or a "stop" | "Warning: this charging trick can ruin your phone battery." |
| 11 | `challenge` | Challenge | Dare the viewer or the machine | "Your password is eight lowercase letters. Could a supercomputer crack it?" |
| 12 | `comparison` | Comparison | Put two scales side by side | "A wind farm charges one smartwatch. A wall socket does it in an hour." |
| 13 | `contradiction` | Contradiction | The fix sounds wrong | "Your phone feels hot. The fix? Lay it on an Antarctic ice shelf." |
| 14 | `secret` | Secret | Promise a hidden mechanism | "Your Wi-Fi is invisible radio. Here is the secret behind every bar." |
| 15 | `timeline` | Timeline | Move fast through time | "In 60 seconds, your email crosses the ocean and lands in Tokyo." |
| 16 | `imagine` | Imagine | Ask the viewer to picture it | "Imagine pressing one key and printing seventy thousand newspapers." |
| 17 | `direct-address` | Direct address | Say what "you" do every day | "You touch your phone two thousand times a day. It knows every one." |
| 18 | `experiment` | Experiment | Frame it as a test with a result | "We charged a smartwatch with a wind farm. One turbine was enough." |
| 19 | `before-after` | Before / after | Show the change | "Before fiber: letters took days. After fiber: seconds." |
| 20 | `stakes` | Stakes | Name the loss at risk | "One wrong password. A billion guesses every second." |
| 21 | `insider` | Insider | "Here is what really happens" | "Here is what a data center does when you press send." |
| 22 | `myth-or-fact` | Myth or fact | Ask the viewer to judge | "Myth or fact: airplane mode charges your phone faster." |
| 23 | `cliffhanger` | Cliffhanger | Stop mid-story | "They put the phone in the car wash. Then the screen lit up." |
| 24 | `command` | Command | Tell the viewer to stop or do | "Stop charging your phone like this. Do it at night instead." |
| 25 | `forbidden` | Forbidden | Forbid the weird action | "Never cool a hot phone in an ice shelf. Here is why." |
| 26 | `question` | Question | Ask one clean question | "Where is the cloud? It is not in the sky." |

### "In this town" story lane (from batch 2026-12-29)

| # | id | Name | Pattern | Filled example |
|---|----|------|---------|----------------|
| 27 | `question-hook` | Central question hook | Frame 1 and the first spoken line (0.05 s) are the exact question the story answers; the twist character's name is the one-word comment gate | "Whose name was written inside the last book?" then the library story answers it; end: `COMMENT MAEVE` |

Use the story's central question as both the first on-screen text and the first spoken line. Keep it 13 words or fewer, end with `?`, and do not put the town rule in line 1 (the rule moves to shot 2, with the person at risk by 6.0 s). The first frame shows the question big (`hook.style = "question"`, `hook.big` in capitals, `hook.small` = `IN THIS FUCKING TOWN`).

What-if lane note: `what-if` is the default for the lane, but vary it. Mix `question`, `number-shock`, `nobody-knows`, `before-after`, and `stakes` so the batch does not repeat one shape.

Explainer lane note: `question`, `secret`, `insider`, and `myth-bust` fit best. A plain "How does X work?" scores low on curiosity, so add a surprise or a number.

## 2. Hook scoring rubric (1-10)

Score each candidate on five criteria, each from 1 to 10:

| Criterion | Weight | What gets a high score |
|-----------|--------|------------------------|
| Clarity in 1 second | 25% | A silent scroller gets it at a glance. Short words. One idea. Under 12 words is ideal. |
| Curiosity gap | 25% | The viewer needs the answer. A question, a contradiction, a hidden secret, an open loop. |
| Specificity / number | 20% | A real number, a named object, a unit. Concrete beats vague. |
| Tension with the payoff | 15% | The promise and the real answer pull against each other. A gap between setup and truth. |
| Comment bait | 15% | The hook invites an opinion, a guess, or a choice. Easy to answer in one word. |

Overall `hookScore` = weighted average, rounded to 1 decimal place, range 1.0-10.0:

```
hookScore = 0.25*clarity + 0.25*curiosity + 0.20*specificity + 0.15*tension + 0.15*commentBait
```

Pick the candidate with the highest overall score. Show the scores in the batch notes. Record the winner in the episode JSON.

### Score guide

- **9.0-10.0** — record this. Clear, specific, open loop, and easy to answer.
- **7.0-8.9** — strong. Good for a test hook in a batch.
- **5.0-6.9** — usable, but try to sharpen a number or add tension.
- **Below 5.0** — rewrite or drop. Too vague, too long, or no curiosity gap.

## 3. The scorer script

`scripts/score-hooks.mjs` gives a fast, repeatable first score and can be imported in build scripts.

Candidate file shape (see `analytics/hooks.example.json`):

```json
{
  "slug": "exag-email-print-factory",
  "candidates": [
    {"hookType": "bold-claim", "text": "One email. One giant newspaper press. Seventy thousand copies an hour."},
    {"hookType": "question", "text": "What if printing one email took a giant newspaper press?"}
  ]
}
```

Run it:

```bash
npm run hooks -- analytics/hooks.example.json
# or directly
node scripts/score-hooks.mjs path/to/candidates.json
```

The script prints every candidate with its five criteria and overall score, marks the **CHOSEN** one (the highest overall score), and appends the chosen result to `analytics/hook-scores.jsonl` (one JSON line per run; override with `--log path`, disable with `--no-log`). Use `--json` for machine-readable output.

Manual override: if you want to set a human score for a criterion, add a `scores` object to the candidate:

```json
{"hookType": "pov", "text": "...", "scores": {"clarity": 9, "curiosity": 8, "specificity": 7, "tension": 8, "commentBait": 6}}
```

Unset criteria fall back to the automatic heuristic.

Import in code:

```js
import {scoreHook, chooseBestHook} from './scripts/score-hooks.mjs';

const best = chooseBestHook(candidates); // {candidate, score, criteria, ranked}
```

## 4. Episode metadata fields

Every episode JSON now carries:

```json
"hookStyle": "bold claim",
"hookType": "bold-claim",
"hookScore": 8.4
```

- `hookType` is one of the 26 ids in this doc.
- `hookScore` is the 1-10 score of the chosen hook.
- `hookStyle` stays as the older free-text label. `hookType` is the canonical machine-readable value.

Each entry in `src/episodes/batch.json` also carries `hookType` and `hookScore`, so the batch file is a one-glance record of what each hook scored.

`scripts/rank-episodes.mjs` reads `hookType` (and falls back to `hookStyle`) and tags every ranked episode with the hook type it used. Use `npm run rank -- analytics/metrics.json` after publish to see which hook types beat their account average.

## 5. Comment prompt experiment flag

Comment prompts drive comments, and comments feed the algorithm. Do **not** put a comment prompt on every episode. Switch it on for **2-3 episodes per batch** as an experiment.

### How to switch it on

1. On the episode's `endcard` scene, add a `commentPrompt` object:

```json
{
  "id": "endcard",
  "type": "endCard",
  "variant": "cartoon",
  "seconds": 5.1,
  "headline": "NEW TECH IDEA EVERY DAY",
  "cta": "FOLLOW",
  "handle": "@tylian.dev",
  "commentPrompt": {"keyword": "AGENT", "text": "Comment AGENT if you want part 2"},
  "voice": "Follow Tech in 60. Comment AGENT if you want part 2.",
  "sfx": [{"at": 0.02, "name": "whoosh"}, {"at": 0.5, "name": "ding"}]
}
```

- `text` is shown inside the outro, in place of the small footer line.
- `keyword` (optional) is highlighted in the accent colour.
- Put the same ask in the endcard `voice` line so the audio matches the on-screen prompt.
- Keep the keyword short and easy to type. One word works best.

2. In `src/episodes/batch.json`, add the episode to `experimentList` and keep an `experiments` count:

```json
{"slug": "exag-password-supercomputer", "experiment": "comment prompt: Comment AGENT if you want part 2"}
```

3. Keep the episode's `experiment` field in the episode JSON in sync.

Without a `commentPrompt`, the end card renders exactly as before. Existing batches do not use it.
