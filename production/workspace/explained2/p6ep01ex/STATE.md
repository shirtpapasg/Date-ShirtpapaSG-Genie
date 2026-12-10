# P6 EP1 "Energy for Life: Life Processes, Sugar, Calories | Why Does a Mould Need Food? | P6 EP1": the FIRST TheOneApp, Explained episode for Primary 6. STATE (10 Dec 2026)
Built line for line from the vault script `Plans/videos/P6-new/p6_ep01_explained_script.md` (v6, 30 Nov) on the template `../p5ep21ex/`
(copied; never edited p4ep* or p5ep*). The first P6 episode in this format. Built with the 1 Dec rules (the 10 % countdown music, the card
readers, three MY NOTES statements), the 3 Dec rules (a buddy never speaks without a moving mouth; every speech bubble starts with a capital
letter; every insert on its own ground) and the 30 Nov app slot rule.
**Status: built, checkpoint before the render; not rendered, not uploaded.**
**It replaces the old P6 no. 1 film `wPL3zDC7OF8` ("Does Mould Need Food? Why Every Living Thing Eats", 4:37) IN THE APP ONLY** (the entry
in `app_moments.json`: an in-place edit of the old no. 1, `was: 'wPL3zDC7OF8'`). On YouTube the old film is NEVER deleted or hidden (the
teacher: "do not delete the old videos as they have views on YouTube"): `upload_ex.json` has no `replaces` and no `retire_old`, so the uploader
never touches it (no edit, no "▶ NEW VERSION" line, no visibility change, no playlist move). The script and the P6-new README suggest the old
film leave the playlists and get a "▶ NEW VERSION" first line "with the teacher's OK": NOT done, and not configured; it needs her own OK first.
Shared files used, not changed: `../transitions.js` (style **"flow"** = Flow Rush, tint **"water"**), `../subscribe_end.js`, `../qa/*`, `../kit/*`.
Shared file changed (backward compatible): `../thumb_p4ex.js` (a new `p6ep01ex` entry appended before `};`, nothing else touched). No P6
badge was needed in shared code: `thumb_v2.js` already takes any string `chip` ('P6' is used by the p6ep02ex / p6ep03ex entries too).
The places and props: new code art in `p6e01art.js` (every name ends in 601), loaded after `p5e20art.js` (`p5e21art.js`, EP21's own art,
removed from the folder and from `page.html` / `_art.html`): the science corner (`BG.corner601`: the class56 room, a bookshelf over the
fridge, a SCIENCE CORNER banner, `bookshelf601`), the class hamster (`hamster601`: run / eat / sit), its wheel and cage (`wheel601`,
`cage601`, the pellet bowl red-traced), the mould dishes side on and from the top (`dish601`, `dishTop601`: 1 g bread 170 wide, 4 g bread 340
wide, the patch `patch601` / `patchPath601` with fuzzy threads, a new spot, red trace, lid), the bread (`breadTop601`, `breadCube601`), Pip's
tongs held only in his sitting (talking) painting (`heldTongs601`, `tongs601`, tip `TIP601`), the life-process chips (`lifeChip601`: MOVING,
GROWING, REPRODUCING), the four-day clock (`dayClock601`), inside the leaf (`leafIn601`: cells, the water stream, light rays, carbon dioxide,
the sugar pieces `sugar601`, `STREAM601`), the bud and flower panel (`budPanel601`), the canteen nasi lemak (`nasi601`), the plain snack
labels (`label601`, the energy row trace `LABROW601`), Momo's easel (`easelM601`, three statements, line 2 wrong), the card pictures
(`cardPic601`) and the thumbnail's dish (`thumbDish601`). No logos; the labels say "calories" (the book's word), no brand.

## THE COLD OPEN AND THE PAYOFF
- **Pip's action:** frame 0: the science corner; the hamster runs on its wheel (WHIRR!); Pip, on the counter by the mould's covered dish, lifts
  the bread out with his tongs (the lid set down beside it); a pellet just dropped in the hamster's bowl (PLOP!); DOES A MOULD / NEED FOOD? big in frame 0. Pip: "Food for the
  hamster: it runs! None for the mould: it never moves!"; Momo: "Pip, what are you doing?"; Basil: "Bread out means more room to spread.
  Obviously."; Momo: "Ooh, but that mould keeps getting bigger!"; Heart (14.4 s): "Hello, I'm Heart! Hmm... does a mould need food? Let's
  investigate!".
- **The payoff:** a short WIDE of the science corner again (4:18, WHIRR!), then the MEDIUM: Pip puts the bread back in the mould's dish with
  his tongs: "So THAT's how! Moving or not, living things need energy. Bread for you, mould!"; the lid goes back on (CLICK!).
- **The spot the mistake is a different misconception** (cold open: a mould never moves, so it needs no food; Momo's notes: "When I am
  asleep, I need no energy at all."). Pip (the cold-open buddy) picks his wrong idea (card 1, both the same); Basil 3 (the 1 g dish: less
  bread, more room to spread); Momo 2 (right: "A bigger lunch, a bigger mould!"). Score: YOU +1 for the crossed arms; YOU +1 and Momo +1 for
  card 2. Best score YOU 2 : Momo 1.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged): measured (`qa/ring_music.txt`): ring 1 (38.87-44.87 s) music bus
  -43.4 dB (would be -23.4 dB at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB; ring 2 (200.02-205.02 s) music bus -43.2 dB (would be
  -23.2 dB: x0.10), ticks + bell -21.4 dB. The mix: 305.01 s, -16.0 LUFS.
- **Card readers = the buddy who learnt it** (never Heart, never two cards back to back, each with the reader's own "Say it with me!"). The
  script (30 Nov, before the 1 Dec rule) and the README rotation give Basil as the reader of every card; re-assigned as P5 EP21 did:
  - card 1 ("Living things need energy to carry out life processes such as moving, growing and reproducing.") **Pip** (1:35): he learnt it in
    the ZOOM IN! ("Um... so it grows, with no moving at all?");
  - card 2 ("The energy that plants need comes from the sugar produced during photosynthesis.") **Basil** (2:35): he learnt it on the ride
    ("A plant makes its own lunch. Noted.");
  - card 3 ("The energy that animals need comes from the food they eat.") **Basil** (2:49): he said it first of the hamster in the ZOOM IN!
    ("So the hamster needs energy to run. Easy."); cards 2 and 3 are split by s103, never back to back;
  - card 4 ("The amount of energy in food is measured in calories.") **Momo** (4:01): she picked the right card and learnt it in the answer.
- **MY NOTES with three statements**, one wrong, on **line 2**: 1 "Living things need energy for their life processes." (correct), 2 "When I
  am asleep, I need no energy at all." (the mistake: "no energy at all" struck in red, the green rewrite "Even when I am asleep, I need
  energy."; Heart: "Even asleep, your heart beats and you breathe. That needs energy!"), 3 "Plants make sugar by photosynthesis." (correct;
  the third line the script lacked, added by the 1 Dec rule, a correct preview of the ride). Doodles beside the lines (the hamster wheel, a
  sleeping cat, a leaf and the Sun). Momo reads all three (her notes) and is shy through the ring and the fix (keepPose only while she does
  not speak; her talking painting on "Ooh... even asleep. Got it."). Pip reads the cream MARK SENTENCE strip ("Living things need energy to
  carry out life processes."), the README's strip reader.
- **A buddy never speaks without a moving mouth:** no keepPose on any speaking buddy; Pip's tongs are drawn only on his sitting (talking)
  painting; `qa/shot_rules_census.txt` "(+) a buddy never speaks without a moving mouth": ok (1040 speaking samples).
- **Every speech bubble starts with a capital letter** (`lib.js` `say()`; checked on the stills; the long lines page as "Um..." / "The mould
  needs food too." / "Got it.").
- **Every insert on its own ground** (softGround / its own set; checked on the stills).

## Every P5 -> P6 change (the series level)
- Title ends "| P6 EP1" (87 characters); `upload_ex.json` key `explained-p6-ep01-energy-for-life`, file `/dev/shm/p6ep01ex/p6ep01_ex.mp4`,
  thumb `p6ep01ex/thumb_buddy.jpg`; description "Primary 6 Science (Singapore Primary Science Syllabus 2023), Energy"; tags "primary 6 science
  photosynthesis", "P6 science energy", "PSLE science" (and the script's "grade 5 science", as written: NGSS 5-PS3-1).
- The Mark Sentence card footer `MSFOOT` = "Primary 6 Science · Energy · Photosynthesis: energy for life processes" (the README's footer form).
- The thumbnail chip 'P6' (`../thumb_p4ex.js` entry `p6ep01ex`).
- The playlists: only 'TheOneApp, Explained' PLPfEuT7l4KjI is known; the P5 playlist PLNNQRWTNOoB8 is dropped; the 'TheOneApp, Explained ·
  Primary 6' playlist id is not known yet (FLAG).
- The app entry: the P6 list, Photosynthesis shelf, no. 1 (in place of the old no. 1), `was: 'wPL3zDC7OF8'`; the spelling comb is P6 no. 1.
- Scripts renamed: `run_render.sh`, `finish.sh`, `rebuild_and_upload.sh` use p6ep01ex / p6ep01_ex (RENDER_OUT `/dev/shm/p6ep01ex/render`,
  final `/dev/shm/p6ep01ex/p6ep01_ex.mp4`); `rebuild_and_upload.sh` now also refuses to upload while `upload_ex.json` has no `publishAt`.
- Every header comment says P6 EP1 (the P5 lines kept below as history). No level text is drawn inside the episode itself (as EP21: the
  close and the subscribe end show no level), so the end card shows P6 through the title, the thumbnail and the card footers.

## Other build decisions
- The pick: two covered dishes of the same mould, one with 1 g of bread, one with 4 g (the four-day clock); "After four days, which mould
  covers more area?"; cards 1 BOTH THE SAME, 2 THE 4 g DISH, 3 THE 1 g DISH (each with its picture, `cardPic601`).
- The ZOOM IN! (move 1, into the 4 g dish): the life-process chips MOVING, GROWING, REPRODUCING (LIFE PROCESSES and REPRODUCING pop), the
  ENERGY hub chip (ENERGY pops on "Every life process needs energy."), Basil's close-up with the hamster on its wheel, the mould's fuzzy
  threads spreading in a time-lapse (GROWING, red-traced), Pip's close-up with the dish, the patch spreading to a new spot (REPRODUCING), card
  1, then the trio by the potted plant on the sunny sill (SUGAR and PHOTOSYNTHESIS pop on "They make sugar, by photosynthesis.").
- The ride (Flow Rush, tint water, move 2): SHRINK! into a leaf; the trio in a clear water drop riding the stream (WHOOSH!; Momo: "Ooh! It's
  so green in here!"); LIGHT, WATER and CARBON DIOXIDE come in (labelled tags, the carbon dioxide tag under the stream, never over a face);
  the three meet and a glowing SUGAR forms; sugar pieces stream to a new bud and a flower (ENERGY, TO GROW, TO REPRODUCE); Basil: "A plant
  makes its own lunch. Noted."; Pip: "Um... phew! Time to go!"; POP! back to size. A preview of photosynthesis only (EP3 teaches it).
- The side by side: the plant panel (sugar made in its leaves) and the hamster panel (CRUNCH! as it eats), card 2, card 3, Momo with the
  dish ("And the mould gets its energy from the bread!"), all three with ENERGY.
- The answer: card 2 THE ANSWER; the two dishes after four days, red-traced ("1 g: about 1.1 cm²", "4 g: about 4.4 cm²", ABOUT 4 TIMES THE
  AREA; spoken "about four times the area"); a school canteen stall with a plate of nasi lemak and a plain snack label (CALORIES pops, the
  ENERGY row lit); card 4; two plain snack labels, 120 and 250 calories, the bigger red-traced (MORE CALORIES: MORE ENERGY); YOU +1, Momo +1;
  Pip's close-up ("Um... the mould needs food too. Got it.").
- The shelf is EXACTLY the P6 spelling comb no. 1 (ENERGY, LIFE PROCESSES, REPRODUCING, PHOTOSYNTHESIS, SUGAR, CALORIES) in COMB order (the
  slots follow the comb, not the time each pops: LIFE PROCESSES is said before ENERGY, SUGAR before PHOTOSYNTHESIS); the read-along reads the
  same order. Each pop holds 2.0 s and lands before the next cut (window.KWLAND: all six 2.0 s); never over a face, never in the shelf corner,
  never in the ride or on a card.
- No line over 8 s (longest 6.35 s, p101). 574 spoken words (Heart 327, Pip 90, Momo 81, Basil 62, all three 14); 42 Heart lines.
- Aligner words added to `make_voice.py` EXTRA: four-gram, one-gram (`not aligned: []`).
- The upload description: the script's draft, chapters re-timed from the built timeline (each scene start, rounded up to the second; each at
  least 10 s): 0:00, 0:21, 1:01, 1:51, 2:25, 3:04, 3:42, 4:19; the grown-ups line after the first paragraph; NGSS 5-PS3-1 cited.
- Global names carry 601 (no clash with the other art on the page); `BDROP` (not DROP) for the payoff's bread drop.
- Cuts that fell within 2 ms of a frame boundary move 0.01 s later (s3.js), so each cut lands on its own frame.
- 60 fps: `render.js` FPS defaults to 60; `finish.sh` keeps the video stream (1920x1080, 60 fps). (`tl_p1.json` FPS 30 is the mouth sampling
  rate, as in every episode.)

## The app moments (`app_moments.json`; TheOneApp NOT touched)
In-place edit of the old P6 no. 1 entry: `{ no: 1, art: '🍞', topic: 'Photosynthesis', title: 'Energy for Life: Why Does a Mould Need Food?',
len: '5:05', url: NEW_ID, was: 'wPL3zDC7OF8' }`, eight moments re-timed from the built timeline (1.5 s before each line; the payoff 1.5 s
before its scene): 0:21 pick (l102), 1:02 life processes (z102), 1:18 the mould grows and spreads (z105), 1:49 ride into a leaf (r101), 2:23
plant and animal (s101), 3:02 fix the notes (n101), 3:40 more food, calories (a101), 4:16 Pip's science corner (payoff). The what and keys
are the script's word for word (each 64 characters or fewer; none with not / no / never / mistake). Also the P6 spelling comb no. 1 (six
pairs, copied from the script): reproducing, sugar and calories NEED Heart CLIPS (`add_spell_clips.py`) before the app change.

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `../kit/shot_check.js
. out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `node qa/face_cover_scan.js p6ep01ex 1 0-304.81`
(from explained2) -> `./run_render.sh` (60 fps). `voice/` and `out/` are links into /dev/shm/p6ep01ex/ (git-excluded), and so are the
`audio`, `bg`, `spr` links (to p4ep03 / p4ep02). If RAM is wiped, run the steps above again (or `bash rebuild_and_upload.sh`, which rebuilds
everything but stops before the upload while there is no `publishAt`).

## The visual review (before the render)
Stills with `probe.js` (scratch in /dev/shm, deleted after the review): frame 0, the corner wide and close-ups, the pick and its inserts,
the lock-in, the picks, the zoom (move 1), the chips and the hub, the plant wide, the ride shots and the pop back, the side shots, cards 1-4,
the spot the mistake (each note line, the prompt, the ring, the strike and fix, the fixed card, the strip), the answer (both dishes, the
canteen, the labels, the score, Pip's close-up), the payoff (wide, the medium before and after the bread drop and the lid's CLICK!), the close
(home, key words, read-along, Well done!, Say it with us, 1-2, NOW YOU KNOW!, the like-and-subscribe end). Found and fixed: Pip outside the
frame in two corner shots and Basil a few px out in two (the cage and dish moved left, the cameras with them, Basil's close-ups moved right);
the ENERGY hub chip on screen only 0.15 s before the cut (now at its key word); the hook words under the SCIENCE CORNER banner (moved); PLOP!
over the hamster (moved); the logo over the whiteboard's "SCIENCE" in the ride's WIDE (the camera lowered); the red trace on the 250-calorie
row cutting through "calories" (widened to the row); the CARBON DIOXIDE tag over Pip's face in the water drop (the tag moved under the stream).

## QA (no full render)
- `qa/shot_rules_census.txt`: **ALL RULES PASS** (70 shots, 0 cuts inside lines, 0 cropped faces / bubbles / sound-words, longest shot 9.16 s,
  2 camera moves, every scene opens on its WIDE / INS / CARD, every buddy line in its talking painting, nothing frozen, Basil painted only).
- `qa/face_cover_scan.txt`: no face covered (0-304.81 s).
- `qa/bubble_layout.txt`: 39 bubble pages, 39 placed next to the speaker; fixbub kept the scene spots of the four "Say it with me!" and the
  notes lines.
- `qa/ring_music.txt`: both rings at x0.10; the mix -16.0 LUFS. `shot_check`: 3186 samples, 0 page errors. `dump_cues`: 158 sound events.
- Not run (they need the render or the upload): the video shot rules, hold check, camera motion check, loudness / true peak of the file,
  ffprobe, the playlist read and `--check`.

## FLAGS (for the teacher; P6 textbook level)
1. **The mould "reproduces"** is shown as the patch spreading to a new spot on the bread; spores are not named (not a P6 term). If preferred,
   Heart's line becomes "The mould grows and spreads. That needs energy."
2. **The mould is neither a plant nor an animal.** The cards keep the book's plant and animal sentences (1.3); Momo's line "the mould gets its
   energy from the bread" is the script's own plain line.
3. **Calories vs units:** the video says calories (the book, TB p. 4); bench 1.1B shows "units" (open question Q8). Real Singapore labels
   print kcal / kJ; the video's labels say "calories" and their numbers (120, 250) are made up, not the textbook's.
4. **Card 4 is 1.4's first sentence only;** Heart says the second ("Food with more calories gives us more energy.") and it is in the
   description.
5. **The transition** `flow` (tint `water`) is a proposal: Genie `TRANSITIONS.md` has no P6 theme yet (README: Ch 1 `flow`, Ch 2 `zap`, Ch 3
   `ray`, Ch 4-5 `warp`).
6. **The mould numbers** are the bench's, with "about": about 1.1 cm² (1 g) and about 4.4 cm² (4 g) after four days.
7. **Card readers** re-assigned by the 1 Dec rule (Pip, Basil, Basil, Momo) where the script and the README say Basil for all.
8. **Upload settings missing:** no `publishAt` (the 6 Dec rules: one public a day, and "no new ones for now"); the 'TheOneApp, Explained ·
   Primary 6' playlist id is unknown; the PLPfEuT7l4KjI `after` is a placeholder to fill in at upload time.
9. **The old film:** the README's "leave the playlists + ▶ NEW VERSION line" for wPL3zDC7OF8 is NOT configured (the teacher: never delete
   the old videos); any change to it needs her OK.
10. **The app:** the P6 renumbering fold (README FLAG) and the three NEEDS CLIP spelling pairs come before the app change.

## Render (for the parent session)
`cd /home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2/p6ep01ex && ./run_render.sh` (it waits on `flock /tmp/explained_render.lock`,
renders with RENDER_OUT=/dev/shm/p6ep01ex/render `node render.js 1 3`, then `finish.sh` -> `/dev/shm/p6ep01ex/p6ep01_ex.mp4`, 60 fps). Planned
length 5:05 (304.81 s; the script estimated 4:41 before the key-word pop holds and the build's pauses).

**Status: built, checkpoint before the render; not rendered, not uploaded.**

## Hold fix and re-render (10 Dec)
- **The failure:** the first render (304.8 s, 60 fps) failed `../qa/hold_check.py --max 10` with two holds of **10.25 s**: 65.75-76.00 (the
  zoom: the cut from the cream life-process chips to the ENERGY hub, on almost the same cream ground, did not count) and 115.50-125.75 (the
  ride: `shotRush` and `shotInputs` both inside the green leaf; only the drop and the tags changed).
- **The fix (`s2.js` only; the two existing cuts kept, no new cut, no camera move; voice, timing and wording unchanged):**
  - `shotHub` (cut at 71.66 s, in the gap between z102 and z103) on its own **deep night-blue ground** (`#1E2A5E` / `#34479A`) with white
    lines; the chips and the ENERGY pill as before.
  - `shotInputs` (cut at 119.22 s, between r102 and r103) redrawn as **a new angle: the whole leaf seen from outside on a pale sky ground**
    (`leafOut601`): the Sun's light pours onto it (LIGHT), water rises up the stem from the roots and along the midrib (WATER), carbon dioxide
    drifts in from the air to tiny openings under the leaf (CARBON DIOXIDE); the riders' drop small on the water vein. It fits Heart's r103
    ("Water flows up from the roots. Carbon dioxide comes in from the air."). The shot's label and the file header updated.
- **Checks before the render:** the hold simulation (the checker's method on 4 fps page stills, 55-145 s): the hub cut changes **99 %** of
  the pixels, the leaf cut **78-92 %**; holds there 7.75 s + 4.5 s and 3.5 s + 6.5 s; longest in the window 8.5 s (the card 1 reading).
  `shot_check`: 3186 samples, 70 shots, 0 page errors; `shot_rules` (`qa/shot_rules_census.txt`): **ALL RULES PASS** (0 cuts inside lines, 0
  crops, longest shot 9.16 s, 2 moves); `face_cover_scan` 0-304.81: **no face covered**. Stills of both new shots looked at (the tags, the
  drop, the chips and ENERGY read clearly).
- **The re-render:** the old video deleted (no old chunks were left); `./run_render.sh` (the shared lock, chunks in RAM, then `finish.sh 1`):
  `/dev/shm/p6ep01ex/p6ep01_ex.mp4`, **304.817 s, 18289 frames, 1920x1080, 60/1 fps**; -16.1 LUFS, true peak -3.8 dBFS, **decode errors 0**;
  0 page errors, 0 retries (render 1253 s).
- **On the video:** `hold_check.py --max 10` (`out/hold.txt`): **holds over 10 s: 0**; 109 picture changes; the zoom now 6.0 + 4.25 s (cut at
  71.75), the ride 3.75 + 6.5 s (cut at 119.25). Longest hold **9.75 s at 22.75-32.50** (the pick, not changed; close to the limit, it passes).
  Not run here: `camera_motion_check`, `shot_rules --video` (they run in `rebuild_and_upload.sh`).
- **Status:** rendered, the 10-second rule passes; not uploaded, nothing committed.

## Uploaded (10 Dec 2026, parent)
- Re-checked the re-rendered video: 60/1, 18289 frames, 5:04.8; hold_check --max 10: 0 over 10 s (longest 9.75 s at 22.75, the pick). Contact sheet and last frame (like-and-subscribe end) looked at. Note: the end card has no local "P6 EP1" chip (EP2+ added one in s3.js); not required.
- Uploaded **S2IGLHhA-sE**, private, scheduled **2026-12-11T10:00:00Z** (6 pm SGT, two-a-day plan), Made for Kids, buddy thumbnail set.
- Playlists: PLLx5_NpB1UMI at 12 (right after the last old film XCH2yc8W2cQ, before P6 EP2 EH0eR7rRxb4); PLPfEuT7l4KjI at 143 (after P5 EP24 UB1NuVuhOGs, before P6 EP2). The old film wPL3zDC7OF8 untouched (app-only `was`). No "NEW VERSION" line (needs the teacher's OK).
- TheOneApp app PR: not yet.
- App PR: #350, draft (branch explained-p6-ep01-energy-for-life; merge only after the video is public, 2026-12-11 10:00 UTC).
