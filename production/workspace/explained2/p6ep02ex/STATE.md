# P6 EP2 "The Sun: Primary Source, Directly, Indirectly | Does Your Breakfast Run on Sunshine? | P6 EP2": the NEW TheOneApp, Explained episode for P6 EP2. STATE (10 Dec 2026)
Built line for line from the vault script `Plans/videos/P6-new/p6_ep02_explained_script.md` (v6, 30 Nov) on the template `../p5ep21ex/` (P5
EP21, copied; never edited p4ep*, p5ep* or the other p6ep* folders). One of the first Primary 6 episodes in this format (P6 EP1 and EP3 were
built beside it the same day). Built with the 1 Dec rules (the 10 % countdown music, the card readers, three MY NOTES statements), the 3 Dec
rules (a buddy never speaks without a moving mouth; every speech bubble starts with a capital letter; every insert on its own ground) and the
30 Nov app slot rule.
**Status: built, checkpoint before the render; not rendered, not uploaded.** (See "Result" at the end.)
In TheOneApp this episode takes over the old P6 no. 3 film "Every Bite Starts With The Sun" (`OkNtVW2CH1A`) IN PLACE as the new no. 2
(`was: 'OkNtVW2CH1A'`, recorded in `upload_ex.json` under `app` and in `app_moments.js`, for the app only). The old film stays live on
YouTube, untouched: no `replaces`, no `retire_old`, no edit, no visibility change, no playlist move (the vault script's "NEW VERSION" line and
playlist move wait for the teacher's OK and are not in this config).
Shared files used, not changed: `../transitions.js` (style **"flow"** = Flow Rush, tint **"water"**), `../subscribe_end.js`, `../qa/*`, `../kit/*`,
`../thumb_v2.js`. Shared file changed (backward compatible, append only): `../thumb_p4ex.js` (a new `p6ep02ex` entry only).
The places and props: new code art in `p6e02art.js` (every name ends in 602), loaded in place of `p5e21art.js` (removed: EP21-only art): the
breakfast kitchen with blinds, a dim and an open state and a sun beam (`BG.kitchen602`, `table602`, `WIN602`, `TABLE602`), the kaya toast, the
soft-boiled egg in its cup, the kaya jar, the mug and the plate (`toast602`, `egg602`, `kayaJar602`, `mug602`, `plate602`), Momo's toast held
only on her sitting (talking) painting (`heldToast602`; in the payoff it is raised to the side, towards the window, never over her mouth), the
wheat field with the Sun only a soft glow at the top-left corner (`BG.field602`, `sunGlow602`, `fieldStalk602`), the big wheat plant with leaves
and an ear (`wheat602`, `wheatLeaf602`, `ear602`), the lizard basking on a rock (`lizardRock602`), the hen pecking (`hen602`, `henPeckAt602`),
the fox (`fox602`), the link cards and arrows (`linkCard602`, `linkArrow602`: sun, wheat, grains, hen, egg, toast), the FOOD chips
(`foodChip602`), the card pictures (`cardPic602`), Basil's easel (`easelB602`, three statements, line 2 wrong) and the thumbnail's plate
(`thumbPlate602`). No logos anywhere. **P6 words only** (TB pp. 6-7): light, heat, directly, indirectly, primary source of energy; food is a
word chip, never dots; never particles, molecules or atoms; no stomata ("tiny openings" is EP3). The Sun is never looked at straight on:
nobody looks at it, it is only a soft glow at the top of the frame, and the ZOOM IN! dives into the field, never into the Sun.

## THE P5 -> P6 CHANGES (every series-level place in the copied scripts)
- **Title** ends "| P6 EP2" (93 characters): `upload_ex.json`, the headers of `script.py`, `s1.js`, `s3.js`, `sound_cues.js`, `page.html`, `make_voice.py`.
- **The Mark Sentence card footer** (`s3.js` MSFOOT): "Primary 6 Science · Energy · Photosynthesis: the Sun, our primary source of energy" (was "Primary 5
  Science · Systems · ...").
- **The end card:** a small "P6 EP2" tag beside the logo on the like-and-subscribe shot (`s3.js` `levelEnd602`, in this folder; the shared
  `../subscribe_end.js` has no level and is unchanged).
- **The thumbnail chip** 'P6' (`../thumb_p4ex.js` entry `p6ep02ex`; made: `thumb_buddy.jpg`, git-excluded like EP21's).
- **The upload** (`upload_ex.json`): key `explained-p6-ep02-sun-primary-source`, file `/dev/shm/p6ep02ex/p6ep02_ex.mp4`, the description's
  "Primary 6 Science (Singapore Primary Science Syllabus 2023), Energy", tags "primary 6 science photosynthesis", "P6 science energy",
  "PSLE science". **Playlists:** EP21's 'TheOneApp, Explained · Primary 5' (PLNNQRWTNOoB8) is dropped; there is NO Primary 6 Explained
  playlist yet, so the config keeps only 'TheOneApp, Explained' (PLPfEuT7l4KjI) with `after: FILL_IN_P6_EP1_KEY_OR_VIDEO_ID` (a placeholder:
  `explained_upload.py --check` reports it, a real run STOPS at the playlist step, and `rebuild_and_upload.sh` stops BEFORE the upload while it
  is there). **No publishAt** (EP21 was scheduled for 19 Dec): add one if the P6 run is scheduled.
- **The app level:** `app_moments.js` is the P6 list entry (no. 2, topic Photosynthesis, `was: 'OkNtVW2CH1A'`, len 4:48) and the P6 comb no. 2.
- **Paths:** `run_render.sh`, `finish.sh`, `rebuild_and_upload.sh` use `p6ep02ex` / `p6ep02_ex.mp4` (RENDER_OUT `/dev/shm/p6ep02ex/render`).
- `page.html` and `_art.html` load `p6e02art.js` instead of `p5e21art.js`; `fixbub.py` KEEP_SCENE_SPOT is this episode's (m1s, m2s, n102, n102b).
- Left as they were (history, not the level): comments in the shared-art copies (`p5e*art.js`, `ep*art.js`, `lib.js`, `song.js`) that name the
  P5 episode a helper came from.

## THE COLD OPEN AND THE PAYOFF
- **Momo's action:** frame 0: the breakfast table at home, the blinds pulled shut, the room dim; Momo with her kaya toast in her paws, a
  soft-boiled egg in its cup; DOES BREAKFAST / RUN ON SUNSHINE? and SNAP! in frame 0. Momo: "Breakfast time! Toast from wheat, an egg from a
  hen. No sunshine needed!"; Basil: "Momo, what are you doing?"; Pip: "Um... maybe the egg has sunshine in it? Hens sit in the sun." (his
  close-up with a panel of hens pecking in the sunshine); Basil: "Wheat is a plant. Plants and the Sun... hmm." (his close-up with a wheat
  panel); Heart (19.0 s): "Hello, I'm Heart! Hmm... does your breakfast run on sunshine? Let's investigate!".
- **The payoff (4:06):** the WIDE: the blinds snap open on their own (SNAP!, Momo stays seated: the buddies never run), sunshine pours in;
  then the MEDIUM: Momo, her toast raised to the side towards the window: "So THAT's how! The toast and the egg both go back to the Sun. Good
  morning, Sun!" (BACK TO THE SUN chip over the window).
- **The spot the mistake is a different misconception** (cold open: the egg comes from a hen, so it has nothing to do with the Sun; Basil's
  notes: the Sun gives the Earth light only). Momo (the cold-open buddy) picks her wrong idea (card 1, only the toast); Pip 2 (only the egg);
  Basil 3 (both, right). Score: YOU +1 for crossed arms at Basil's notes (3:37), YOU +1 and Basil +1 for card 3 (3:59): YOU 2 : Basil 1; the
  buddies score nothing on a buddy's mistake.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged): measured on the mix (`qa/ring_music.txt`): ring 1 (42.01-48.01 s) music
  bus -43.5 dB (would be -23.5 dB at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB; ring 2 (195.33-200.33 s) music bus -43.8 dB (x0.10),
  ticks + bell -21.4 dB. The music returns after the bell.
- **Card readers = the buddy who learnt it** (never Heart, never two cards back to back, each with the reader's own "Say it with me!"):
  - card 1 ("The Sun provides the Earth with heat and light.") **Momo** (1:14, in the ZOOM IN! straight after Heart's "The Sun gives the Earth
    two things: light and heat."): her cold-open idea was "No sunshine needed!";
  - card 2 ("The Sun is the primary source of energy as living things get energy directly or indirectly from it.") **Pip** (2:48, after the
    side by side; read in two breaths m102 + m102b on the one card, P5 EP12's pattern): he asked "and a fox that eats the hen gets it
    indirectly too?". **Changed from the script**, which had Momo read both.
- **MY NOTES with three statements**, one wrong, on **line 2** (EP21 line 3): 1 "Plants get energy directly from the Sun." (correct), 2 "The
  Sun gives the Earth light only." (the mistake: "light only" struck in red, the green rewrite "The Sun provides the Earth with heat and
  light."; Heart: "The Sun gives us heat too! It keeps living things warm enough to survive."), 3 "The Sun is the primary source of energy for
  living things." (correct; **added at build time**: the script had two statements). Basil reads all three (his notes) and says "Hmm. Heat and
  light. Noted." in his talking painting. Pip reads the cream MARK SENTENCE strip ("All living things depend directly or indirectly on the Sun
  for energy.", book 1.8).
- **A buddy never speaks without a moving mouth:** no keepPose on any speaking buddy; Momo's toast is drawn only on her sitting (talking)
  painting and never over her mouth; `qa/shot_rules.py` "(+) a buddy never speaks without a moving mouth": ok (967 speaking samples).
- **Every speech bubble starts with a capital letter** (`lib.js` `say()`, unchanged; checked on the stills).
- **Every insert on its own ground** (the leaf, the lizard, the side-by-side panels, the hen trace, the link chain, the plate trace).

## Other build decisions
- The pick: Momo's plate (WHEAT → BREAD, HEN → EGG chips with leads), ENERGY? and a big ?; "Which one got its energy from the Sun?"; cards
  1 ONLY THE TOAST, 2 ONLY THE EGG, 3 BOTH (the card pictures: toast, egg, both).
- The ZOOM IN! (move 1, through the window into a wheat field): LIGHT and HEAT pop; the lizard basking on a rock (HEAT, KEEPS LIVING THINGS
  WARM); the leaf red-traced in the light (LIGHT, MAKES FOOD); Pip's close-up with a wheat panel; SUN → WHEAT (DIRECTLY pops); the hen in the
  field (CANNOT MAKE FOOD, PECK!; INDIRECTLY pops).
- The ride (Flow Rush, tint water, move 2): SHRINK! into a wheat leaf; the trio on a plank of sunlight (WHOOSH!; Momo: "Ooh! We're riding
  sunshine into a leaf!"); FOOD chips stream up the stalk into the grains (STORED IN THE GRAINS); the hen pecks the grains (WHEAT → HEN); HEN →
  EGG → MOMO (LAYS AN EGG; Momo's kitchen in a round panel); Basil counts SUN, WHEAT, HEN, EGG, MOMO on a glowing arrow ("Noted."); the trio
  wave ("Um... phew! Time to go!"); POP! back to size.
- The side by side: the wheat and the hen in two round panels joined to DIRECTLY and INDIRECTLY; the wheat red-traced from the Sun's glow
  (DIRECTLY, USES ITS LIGHT TO MAKE FOOD); the hen traced Sun → wheat → hen (INDIRECTLY, EATS PLANTS, OR ANIMALS THAT ATE PLANTS); Momo's
  close-up with the egg ("Ooh! So my egg ran on sunshine too!"); Pip's close-up with the fox; PRIMARY SOURCE pops (PRIMARY SOURCE OF ENERGY,
  FOR LIVING THINGS).
- The answer: card 3 THE ANSWER; the two paths (DIRECTLY to the toast, INDIRECTLY via the hen to the egg), red-traced; the plate with dashed
  lines back to the Sun's glow (BACK TO THE SUN); the chain SUN, WHEAT, GRAINS, EGG, BREAKFAST dims link by link and lights again (NO SUN, NO
  BREAKFAST); YOU +1, Basil +1; Momo's close-up ("Ooh! Breakfast runs on sunshine. Got it.").
- The shelf is EXACTLY the script's P6 comb no. 2 (LIGHT, HEAT, DIRECTLY, INDIRECTLY, PRIMARY SOURCE) in the order first said; no key word in
  the cold open; the read-along reads the same order.
- No line over 8 s (longest 6.13 s, h005); longest shot 7.70 s; 2 camera moves; 0 cuts inside lines.
- Global names carry 602; three copied names clashed with other art on the page and were renamed (BWH → WB602, shimmer → shimmer602, CH →
  CHAIN602).
- Cuts that fell within 2 ms of a frame boundary move 0.01 s later (`s3.js`, as EP21).
- The upload description: the script's draft, chapters re-timed from the built timeline (each scene start, rounded up to the second): 0:00
  What is Momo doing? · 0:27 pick · 1:05 ZOOM IN! · 1:47 ride · 2:19 directly vs indirectly · 3:00 spot the mistake · 3:39 the answer · 4:07
  Momo's sunny breakfast; NGSS 5-PS3-1 and 5-LS2-1 cited; the tags as the script.
- The app (`app_moments.js`, data only, TheOneApp untouched): moments 1.5 s before each line (0:24, 1:07, 1:32, 1:44, 2:17, 2:58, 3:36, 4:04),
  the script's keys; NEW_ID to fill after the upload.

## FLAGS (for the teacher; the script's, at the P6 textbook level, plus the build's)
1. **The egg's energy** is traced through the hen's food (the grains), never "made" by the hen. The kaya on the toast (coconut, egg, sugar) is
   not traced, to keep one path per food.
2. **Card 2 uses the book's 1.7** ("...as living things get energy directly or indirectly from it"), not the bench hedge "for almost all
   living things" (open question Q10).
3. **The key word "primary source"** is spoken as "primary source of energy"; the shelf pill reads PRIMARY SOURCE (the comb's word).
4. **The transition** `flow` (tint water) is a proposal: `../TRANSITIONS.md` has no P6 row yet (README: Ch 1 `flow`, Ch 2 `zap`, Ch 3 `ray`,
   Ch 4-5 `warp`).
5. (build) **Card 2's reader is Pip, not Momo** (the 1 Dec reader rule); **MY NOTES line 3 was added** (three statements, 1 Dec).
6. (build) **The payoff:** the blinds snap open on their own while Momo stays seated (the script has Momo opening them; buddies never run).
7. (build) **No P6 playlist exists:** set the playlist and `after` in `upload_ex.json` (and a publishAt if scheduled) before the upload.
8. (app) **NEEDS CLIP:** 'light', 'indirectly', 'primary source' need Heart's spelling clips before the app comb goes in (`app_moments.js`).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `node
qa/face_cover_scan.js p6ep02ex 1 0-288.204` (from explained2) -> `./run_render.sh` (60 fps) -> the checks; all of it, then the upload (which
stops while the playlist placeholder is there): `bash rebuild_and_upload.sh`. `voice/` and `out/` are links into /dev/shm/p6ep02ex/; `audio`,
`bg`, `spr` link to ../p4ep03 and ../p4ep02 as EP21's. **For the parent:** add to `.git/info/exclude` (as EP21's lines 149-156):
`production/workspace/explained2/p6ep02ex/{out,voice,_art*,_shot.js,audio,bg,spr,thumb_buddy.jpg}`.
**Render command:** `cd /home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2/p6ep02ex && ./run_render.sh` (queues on `flock
/tmp/explained_render.lock`; chunks in `/dev/shm/p6ep02ex/render`; `finish.sh` muxes `out/mix_p1.wav` -> `/dev/shm/p6ep02ex/p6ep02_ex.mp4`, 60 fps).

## The checks before the render (10 Dec)
- Voice: every line aligned (`not aligned: []`). Timeline END **288.204 s = 4:48** (14 scenes).
- `dump_cues.js 1`: 159 sound events, none without a value. `song.js 1`: both rings at x0.10; the mix -16.0 LUFS (in RAM).
- `bubble_layout`: 40 pages, all placed next to the speaker; `fixbub.py` keeps the 4 scene spots.
- `shot_check`: 3014 samples, 67 shots, 0 page errors. `shot_rules` (`qa/shot_rules_census.txt`): **ALL RULES PASS** (every scene opens on its
  WIDE / INS / CARD; mouths move on every buddy line; 0 cuts inside lines; 0 cropped faces / bubbles / sound-words; longest shot 7.70 s; 2
  moves). Fixed on the way: Basil out of frame in four shots, SNAP! / PECK! / WHOOSH! outside the frame.
- `face_cover_scan` (`qa/face_cover_scan.txt`): **no face covered** (fixed: WHOOSH! over Basil at 112 s; the end re-scanned after the last
  changes, 240-288 s: no face covered).
- Stills checked (in RAM, deleted after): frame 0, the hook and the welcome, the pick and the lock-in, each card (1 of 2 Momo, 2 of 2 Pip, the
  P6 footer), the ZOOM IN!, the ride, the side by side, the spot the mistake (prompt, ring, strike, fix, strip), the answer, the payoff, the
  read-along and the end card (P6 EP2 tag). Fixed after the stills: the leaf shape, the easel height and its doodle arrows, the fox's legs,
  the kaya colour (was mouldy green), the table width, the link chain over the cast (cards up, cast smaller), INDIRECTLY and BACK TO THE SUN
  chips over the shelf, Momo's raised toast over her mouth in the payoff.
- Not run (they need the video): hold_check, camera_motion_check, shot_rules --video, loudness / true peak / decode (`finish.sh`).

## Result
**Status: built, checkpoint before the render; not rendered, not uploaded.** Nothing on YouTube or in TheOneApp was touched; nothing deployed;
no git commit (the parent commits).

## Hold fix and re-render (10 Dec)
- **The failure:** the first render (288.2 s, 60 fps) failed `../qa/hold_check.py --max 10` with one hold of **10.5 s at 142.25-152.75** (the side by
  side): the cut from the wheat insert (DIRECTLY, pale sky over sand) to the hen insert (INDIRECTLY, the same pale sky over a thin green
  strip) changed only **25 %** of the checker's pixels (it needs 30 %), so it did not count.
- **The fix (one change, `s3.js` `shotSideHen` only; as P5 EP26's "clearly different grounds"):** the hen's meadow now rises to the middle of
  the frame (a far green `#86C152` from y 600, a near green `#69A63E` from y 860) under the same sky and Sun glow; the hen and the small wheat
  stand on it. No cut, no camera move, no timing, wording or voice changed; the cut stays at 147.15 s, in the gap between s102 and s103.
- **Checks before the render:** the hold simulation (the checker's method on 4 fps page stills, 130-186 s): the hen cut now changes **51-53 %**
  (anchor 142.25 s); holds there 5.0 s (142.25) and 5.5 s (147.25), the longest in the window 7.5 s. `shot_check`: 3014 samples, 67 shots, 0
  page errors; `shot_rules` (`qa/shot_rules_census.txt`): **ALL RULES PASS** (0 cuts inside lines, 0 crops, longest shot 7.70 s, 2 moves);
  `face_cover_scan` 0-288.204 (`qa/face_cover_scan.txt`): **no face covered**. Stills of the new hen shot (147.3, 150.5, 152.5 s) looked at:
  the red trace, the chips and the wheat leaves read clearly on the green.
- **The re-render:** the old video and chunks deleted; `./run_render.sh` (on the shared lock, chunks in RAM, then `finish.sh 1`):
  `/dev/shm/p6ep02ex/p6ep02_ex.mp4`, **288.217 s, 17293 frames, 1920x1080, 60/1 fps**; -16.1 LUFS, true peak -3.6 dBFS, **decode errors 0**;
  0 page errors, 0 retries in the render log.
- **On the video:** `hold_check.py --max 10` (`out/hold.txt`): **holds over 10 s: 0**; 108 picture changes; the longest hold 7.50 s (18.5 s, and
  7.5 s at 28.0 and 160.8). Not run here: `camera_motion_check`, `shot_rules --video` (they run in `rebuild_and_upload.sh`).
- **Status:** rendered, the 10-second rule passes; not uploaded, nothing committed (the parent commits; the upload still stops at the P6
  playlist placeholder).

## Uploaded (10 Dec 2026, parent)
- Re-checked the re-rendered video: 60/1 fps, 17293 frames, 4:48.2; hold_check --max 10: holds over 10 s 0 (longest 7.5 s); contact sheet and the last frame (like-and-subscribe end, "P6 EP2" chip) looked at.
- Uploaded **EH0eR7rRxb4**, private, scheduled **2026-12-12T10:00:00Z** (6 pm SGT, the teacher's two-a-day plan of 10 Dec), Made for Kids, buddy thumbnail set.
- Playlists: 'TheOneApp, Explained · Primary 6' PLLx5_NpB1UMI at 12 (right after the last old film XCH2yc8W2cQ; the 12 old films untouched); 'TheOneApp, Explained' PLPfEuT7l4KjI at 142 (after P5 EP23 GGdxpg2kZfg).
- The old film OkNtVW2CH1A is untouched (app-only `was`). TheOneApp app PR: not yet.
- App PR: #351, draft (branch explained-p6-ep02-sun-primary-source; merge only after the video is public, 2026-12-12 10:00 UTC).
