# Batch 2026-12-25 — "In this town..." (5 stories, five viral upgrades, 65 s)

Release **`batch-2026-12-25`** on `Tyty97299/techin60`: 5 MP4s + 5 contact sheets, one per TikTok slot on **2026-12-25** (08:00, 11:00, 14:00, 17:00, 20:00 ET). Old releases are not touched. Nothing is posted or scheduled automatically.

## Settings (same engine and settings as the approved batch-2026-12-24)

- Storytime voice (`en-US-AvaMultilingualNeural`, base `+24%`), SFX under the voice, no music bed.
- 21-shot fast rig: 4.4 s hook (camera cuts at 0 / 1.5 / 3.0 s), 19 body shots of 3.0 s (cut at 1.5 s), 3.6 s end lockup (cuts at 1.5 / 2.95 s) = 1950 frames = 65.00 s.
- Night-shaded opening and dark set shade (`fx.dark`) on every shot; new sets for this batch: `nightBus`, `bellTower`, `candleDiner`, `clockLibrary`, `doorHall`.
- 5 hashtags per story, always #inthistown and #storytime. One comment word per story, never "type your name".
- Build: `scripts/build_1225.py`, TTS fit loop `scripts/fit_1225.py` + `scripts/rates_1225.json`, gate `scripts/check-1225.mjs`.

## The five upgrades

1. **Rule with a visible gap in the first line:** every rule ends in "Unless ..." or "Except door number 4." (on screen from 0.05 s, and spoken).
2. **Two-option vote before the twist:** shot 15 (42.9–46.0 s) has the voice line and a yellow burst sticker: GO or STAY? / RING or RUN? / GIVE or KEEP? / READ or PAY? / GOLD or BLACK?
3. **Named townspeople with a colour detail that comes back:** Evie in the red coat (shots 4, 8, 16, 20); Mayor Cole in his gold sash (shots 9, 20); Mayor Cole's gold sash (shots 12, 19); Toby in the green hoodie (shots 13, 14, 19); Leo in the orange hoodie (shots 4, 20).
4. **Stakes by second 6 + visible counter:** clock sticker on shot 1 (11:53 / 11:58 / 19:55 / 11:59 / 11:57); counter burst on shot 2 at 4.4 s (7 MIN LEFT / 2 MIN LEFT / 6 COINS / 1 MIN LEFT / 3 MIN LEFT) plus a spoken countdown; the warm story counts the coin jar 6 -> 5 -> 3 -> 2 -> 1 -> 0.
5. **One warm story:** `story-diner-jar` (14:00 ET) opens "In this world, ..." and has a kind twist (the stranger is Mayor Cole, the first plate the jar paid for).

## Publishing slots (ET)

| Slot (ET) | Story | Slug | Rule | Vote / Comment word | Hashtags |
| --- | --- | --- | --- | --- | --- |
| 08:00 ET | In This Town, the Last Bus Takes a Year (Unless Your Fare Is Exact) | `story-bus-fare` | In this town, the last bus takes a year. Unless your fare is exact. | GO or STAY / **STAY** | #inthistown #storytime #nightbus #scarystories #twistending |
| 11:00 ET | In This Town, the Bell Rings Four Times (Unless Someone Came Back) | `story-bell-five` | In this town, the bell rings four times. Unless someone came back. | RING or RUN / **RING** | #inthistown #storytime #belltower #scarystories #twistending |
| 14:00 ET | In This World, Nobody Eats Alone (Unless the Jar Runs Empty) — WARM | `story-diner-jar` | In this world, nobody eats alone. Unless the jar runs empty. | GIVE or KEEP / **GIVE** | #inthistown #storytime #warmstory #christmasstory #kindness |
| 17:00 ET | In This Town, a Late Book Costs One Day (Unless You Read It Aloud) | `story-library-aloud` | In this town, a late book costs one day. Unless you read it aloud. | READ or PAY / **READ** | #inthistown #storytime #librarystory #scarystories #twistending |
| 20:00 ET | In This Town, Every Door Locks at Midnight (Except Number 4) | `story-door-four` | In this town, every door locks at midnight. Except door number 4. | GOLD or BLACK / **GOLD** | #inthistown #storytime #doorstory #scarystories #twistending |

## Caption lines

- `story-bus-fare`: The last bus takes one year. Get off, or stay with Mum? PART 1. Made-up story. Comment STAY if you want the rest.
- `story-bell-five`: The winter bell rings four times for the dead. Would you ring it five? PART 1. Made-up story. Comment RING if you want the rest.
- `story-diner-jar`: Nora in her yellow apron feeds everyone who knocks. Would you give your last coin? PART 1. Made-up story. Comment GIVE if you want the rest.
- `story-library-aloud`: A late library book costs one day of your life. Would you read it out loud? PART 1. Made-up story. Comment READ if you want the rest.
- `story-door-four`: Every door locks at midnight, except door number 4. Gold or black? PART 1. Made-up story. Comment GOLD if you want the rest.

## Files in the release

| Order | File | Asset | Notes |
| --- | --- | --- | --- |
| 1 | `story-bus-fare.mp4` | 08:00 ET | 65.00 s, 1080x1920, 30 fps, H.264 + AAC |
| 2 | `story-bus-fare-contact-sheet.jpg` | 08:00 ET | 6 frames from the finished render |
| 3 | `story-bell-five.mp4` | 11:00 ET | 65.00 s, 1080x1920, 30 fps, H.264 + AAC |
| 4 | `story-bell-five-contact-sheet.jpg` | 11:00 ET | 6 frames from the finished render |
| 5 | `story-diner-jar.mp4` | 14:00 ET | 65.00 s, 1080x1920, 30 fps, H.264 + AAC |
| 6 | `story-diner-jar-contact-sheet.jpg` | 14:00 ET | 6 frames from the finished render |
| 7 | `story-library-aloud.mp4` | 17:00 ET | 65.00 s, 1080x1920, 30 fps, H.264 + AAC |
| 8 | `story-library-aloud-contact-sheet.jpg` | 17:00 ET | 6 frames from the finished render |
| 9 | `story-door-four.mp4` | 20:00 ET | 65.00 s, 1080x1920, 30 fps, H.264 + AAC |
| 10 | `story-door-four-contact-sheet.jpg` | 20:00 ET | 6 frames from the finished render |

## Twists (last 10 s, shots 19–20)

- `story-bus-fare`: "Mr. Wren laughed. 'That button is yours.'" / "Evie in the red coat smiled. 'I kept your year.'"
- `story-bell-five`: "Nora sat up. 'Mum,' she said. 'I'm here.'" / "Mayor Cole climbed the stairs. He wore his gold sash."
- `story-diner-jar` (kind twist): "The man stood up. He wore Mayor Cole's gold sash." / "Mayor Cole smiled. 'Your bus coin is safe. My treat.'"
- `story-library-aloud`: "The last page said: 'Borrower: Toby in the green hoodie.'" / "Toby smiled. 'I've been paying since 1984.'"
- `story-door-four`: "A boy stepped out of the gold door. Leo." / "Leo in the orange hoodie looked at him. 'My turn.'"
