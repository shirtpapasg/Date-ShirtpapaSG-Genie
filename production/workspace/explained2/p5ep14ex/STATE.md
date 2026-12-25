# P5 EP14 "Plant Transport: Water-Carrying Tubes, Roots | How Does Water Climb a Celery Stalk? | P5 EP14": the NEW TheOneApp, Explained episode for P5 EP14. STATE (3 Dec 2026)
Built line for line from the vault script `Plans/videos/P5-new/p5_ep14_explained_script.md` (v5) on the template `../p5ep13ex/` (copied; never
edited p4ep* or other p5ep*). The teacher (30 Nov): "i need a full replacement of all the primary 5 and 6 videos"; (1 Dec) "all the primary 5
videos will be put scheduled. One day upload 1 video from episode 3 onwards". Built with the three 1 Dec rules (the 10 % countdown music, the
card readers, three MY NOTES statements) and the 3 Dec rule (a buddy never speaks without a moving mouth). **Status: see "Result" at the end.**
There is NO old P5 video on this topic: a new upload, a new app slot 14 on a new 'Plant Transport System' shelf (no `was`, nothing to fold); no
old video is touched.
Shared files used, not changed: `../transitions.js` (style **"bubble"**, Bubble Pop, as the brief asks), `../subscribe_end.js`, `../qa/*`,
`../kit/*`. Shared file changed (backward compatible): `../thumb_p4ex.js` (a new `p5ep14ex` entry only).
The places and props: new code art in `p5e14art.js` (every name ends in 514): the white rose with its split stem in a blue and a red cup
(`rose514`, `roseCups514`: the bloom stays WHITE unless a tint is asked for, so the cold open and the cards never give the answer away), the
rose in one cup of purple water (`roseOneCup514`), the celery stalk and its glass (`celery514`, `celeryGlass514`, the split stalk in two beakers),
the cut piece and its ring of red dots (`celeryCut514`, `cutRingD514`), one tube end (`tubeEnd514`), the long cut (`celeryLong514`), the knife
on its board (ASK AN ADULT), the magnifying glass (`lens514`), the juice box with its straw (`juiceBox514`, no brand), the flowering plant with
its roots (`flowerPlant514`, `FPROOTS514`), the ride's soil, root, tube, vein and petal grounds, the fair-test jars (`jarShoot514`, 100 ML), the
run table (`runTable514`), Momo's easel (`easelM514`, three statements, line 1 wrong), the card pictures (`cardPic514`). No logos anywhere.

## THE COLD OPEN AND THE PAYOFF
- **Pip's action:** frame 0 (shot 1, INS): the Help Desk top close, the white rose in its blue and red cups, yesterday's celery in red water, Pip
  big on the desk (his talking painting): "Blue water, red water. Blue and red make purple. Purple petals, here we come!", HOW DOES WATER CLIMB /
  A CELERY STALK? in frame 0 (PLOP!).
- Momo and Basil come in (the WIDE): Momo "Pip, what are you doing?"; Basil close-up "Flowers don't drink, Pip. It'll stay white. Obviously.";
  Heart's welcome on the wide: "Hello, I'm Heart! Hmm... how does water climb up a stem? Let's investigate!".
- **The payoff:** a short WIDE (NEXT MORNING at the Help Desk, a second white rose in one cup of purple water, its petals purple, TA-DA!), then
  the MEDIUM: Pip close on the desk beside the purple rose: "So THAT's how! Mix the colours first. The tubes carry purple water up!" (MIX THE
  COLOURS FIRST, PURPLE WATER, UP THE TUBES).
- **The spot the mistake is a different misconception** (cold open: blue and red make purple petals; Momo's notes: roots absorb food from the
  soil). Pip (the cold-open buddy) picks his wrong idea (card 1, all purple); Basil 2 (still white: flowers don't drink); Momo 3 (right: "Each
  half drinks its own colour!"). Score YOU +1 and Momo +1 for card 3.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged): in the lock-in ring (37.40 -> bell 43.40 s) and the arms-crossed ring
  (195.26 -> bell 200.26 s) the beds go to x0.1, the ticks and the bell stay at full level, the music returns after the bell. Measured
  (`qa/ring_music.txt`): ring 1 music bus -43.3 dB (x0.10, -20 dB), ticks + bell -22.0 dB; ring 2 music -43.8 dB (x0.10), ticks + bell
  -21.4 dB. Every sound cue that takes a value has one (165 events, 0 without).
- **Card readers = the buddy who learnt it:** card 1 (3.1, "Substances such as food and water are transported to different parts of a plant
  through a transport system.") **Pip** (he asks in the ZOOM IN!: "Um... like tiny drinking straws?"); card 2 (3.3, "There are water-carrying
  tubes, which transport water and mineral salts in plants.") **Momo** (her notes said roots absorb food; "Oops. Not food. For once!"); card 3
  (3.4, "Water is transported by water-carrying tubes from the roots to all parts of a plant.") **Basil** (he said flowers don't drink; "Flowers
  do drink. Through tubes. Noted."). Each card has its reader's own "Say it with me!". Never Heart.
- **MY NOTES with three statements**, one wrong, on **line 1** (EP10 line 1, EP11 line 2, EP12 line 3, EP13 line 2): 1 "Roots absorb food from
  the soil." (the mistake: "food" struck in red, the green rewrite "Roots absorb water and mineral salts from the soil."; Heart: "A plant makes
  its own food in its leaves! Roots absorb water and mineral salts."), 2 "Water-carrying tubes run through the roots, stem and leaves."
  (correct), 3 "A plant has a transport system." (correct). Momo reads all three (her notes; each line lights as she reads it) and is shy through
  the ring and the fix (keepPose only while silent). Basil reads the cream MARK SENTENCE strip.
- **A buddy never speaks without a moving mouth (teacher, 3 Dec):** no keepPose on any speaking buddy; `qa/shot_rules.py` "(+) a buddy never
  speaks without a moving mouth": ok on the census and on the video.

## Other build decisions
- P5 science vocabulary: never particles or molecules, never xylem or phloem; food-carrying tubes are not named in the video; roots absorb
  water AND mineral salts; the split stem: each set of tubes carries its own coloured water up its own side (no purple).
- The ZOOM IN! (move 1, into the celery glass): the wilting clue (LEFT WITHOUT WATER droops | WATERED), watered: the roots absorb the water (the
  roots red-traced in the soil; ABSORB pops), A FEW HOURS LATER it stands up; the stalk cut across (an adult's knife, ASK AN ADULT), the lens:
  LITTLE RED DOTS, IN A RING; one dot close: WATER-CARRYING TUBE, PART OF THE TRANSPORT SYSTEM (both pop); the tube along its length: WATER and
  MINERAL SALTS moving UP (MINERAL SALTS pops); Pip and the juice box straw; the long cut: UP THE STALK, INTO THE LEAVES; card 1 (Pip).
- The ride (Bubble Pop, move 2): SHRINK! into the damp soil (SQUELCH!), the root takes in water and mineral salts (SLURP!), into a
  water-carrying tube (WHOOSH!), UP THE STEM, the branch into LEAVES and PETALS, Basil "Water-carrying tubes go everywhere!", the whole plant
  glowing FROM THE ROOTS TO ALL PARTS, POP! back at the Help Desk.
- The side by side: the celery split in two, RED HALF | BLUE HALF; the leaves close: RED TUBES | BLUE TUBES, NO PURPLE; Basil "No mixing.";
  the fair test (CHANGED: THE NUMBER OF LEAVES, MEASURED: THE WATER TAKEN IN, KEPT THE SAME: 100 ML, PLACE, TIME), 18 ML | 42 ML in one day,
  three runs and the AVERAGE row: A MORE RELIABLE RESULT (AVERAGE, RELIABLE pop).
- The shelf is EXACTLY the P5 comb 14 (ABSORB, WATER-CARRYING TUBES, TRANSPORT SYSTEM, MINERAL SALTS, AVERAGE, RELIABLE) in the order first said;
  the read-along reads the same order.
- No line over 8 s (longest 6.13 s, s106).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `../kit/shot_check.js
. out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `node qa/face_cover_scan.js p5ep14ex 1 0-305` (from
explained2) -> `./run_render.sh` (60 fps) -> the checks; all of it then the upload: `bash rebuild_and_upload.sh`. `voice/` and `out/` are links into
/dev/shm/p5ep14ex/ (git-excluded).

## The visual review (before the render, and on the render)
Stills every 2 s before the render (`/dev/shm/p5ep14ex/st/`, 153 stills, 13 contact sheets, viewed three rounds), then frames from the final
video and the cut sheets (`../qa/stage_cut_sheet.py`). Found and fixed before the render: the rose bloom tinted by default (would give the
answer away in the cold open and the cards: white unless asked); the split-stem trace off the halves; shot_rules framing (rule iii): a bubble at
the left edge (Momo moved in), Basil's close-up off the left edge (twice; moved right), WHOOSH! off the top (moved down); (+) Pip's raised arm
held 3.5 s in the tube ride (surprised instead); the cold open's blurred second rose and celery behind the sharp ones; a blue strip under the
roots panel's soil; the ABSORB pop's sublabel cut at the bottom; the lens missing for the shot's first second; the juice box under Pip's bubble
and then its straw reaching the shelf (smaller, moved); the long cut's leaves off the top; the PETALS chip under the score pill; the split
stalk's chip over the leaves; the leaves close cut at the top; the fair-test shoot and the jars' leaves in the shelf corner; Momo cut at the
right in the easel close; the payoff's rose and its chips under the shelf pills, and Basil's answer close-up rose in the shelf corner (moved left).
**The first render (v1) failed one check:** hold_check 10.75 s (160.50-171.25: the fair-test jars and the jars-after-one-day shot looked
alike on two pale grounds, so the picture did not change enough at the cut; also 10.0 s at 59.8, the pots then the watered roots). Fixed: the
jars shot on a deep navy ground, the watered-roots shot on a mid blue ground; re-rendered once (v2, the final). **On the final render:** frames
every 2 s from the video (`/dev/shm/p5ep14ex/v1/`, 152 frames, sheets `vs_01..13`) and the six cut sheets (`cut_1..6`) match the reviewed
stills; every buddy line with a moving mouth; no new fault.

## THE PRE-UPLOAD CHECKLIST
Evidence: RAM `/dev/shm/p5ep14ex/` (`st/` stills every 2 s before the render, sheets; `v1/` every 2 s from the final video; `cut_*` two frames
per cut), `qa/` (every check's output), the ffprobe line. Copied from the vault's `Reference/Explained-Checklist.md` (19 items) and filled
before the upload. All 19 PASS.

1. **Cold open: PASS.** 0:00 the Help Desk top: Pip on the desk beside the white rose in its blue and red cups (and yesterday's celery in red
   water): "Blue water, red water. Blue and red make purple. Purple petals, here we come!"; HOW DOES WATER CLIMB / A CELERY STALK? in frame 0;
   Momo "Pip, what are you doing?"; Basil "Flowers don't drink, Pip. It'll stay white. Obviously."; Heart (13.97 s) "Hello, I'm Heart! Hmm...
   how does water climb up a stem? Let's investigate!"; his mistake leads to the pick (he picks 1, all purple).
2. **The pick: PASS.** The rose's stem split in two (ASK AN ADULT), BLUE WATER | RED WATER, "What colour do the petals turn?"; three numbered
   cards with pictures (1 ALL PURPLE, 2 STILL WHITE, 3 PART BLUE, PART RED; the card pictures show the result only on the cards), the ring (6 s +
   bell, music at 10 %), LOCKED IN!, the four-face score bar; the buddies reveal after the viewer with a reason each (Pip 1 "blue and red make
   purple?", Basil 2 "Flowers don't drink. Obviously.", Momo 3 "Each half drinks its own colour!"); the wrong idea rotates (EP13 Basil's, here
   Pip's from his own cold open).
3. **ZOOM IN! (move 1): PASS.** From the Help Desk wide into the celery stalk; one part at a time, each lit, red-traced and labelled: the
   wilting clue (roots red-traced, ABSORB), the cut across (LITTLE RED DOTS, IN A RING, ring red-traced), one dot (WATER-CARRYING TUBE, PART OF
   THE TRANSPORT SYSTEM), the tube along its length (WATER, MINERAL SALTS, UP), the long cut (UP THE STALK, INTO THE LEAVES, red-traced).
4. **The ride (move 2): PASS.** Bubble Pop SHRINK! into the soil and POP! back (`TRS = "bubble"`, as the brief); soil, root (SLURP!), tube
   (WHOOSH!), leaves and petals, the whole plant glowing from the roots to all parts. shot_rules moves 2; camera_motion_check RESULT: PASS (0
   moving shots on the picture, 65 still shots, the largest travel in a still shot 37 px: single frames).
5. **Side by side: PASS.** The split celery: RED HALF | BLUE HALF; the leaves close, each side red-traced: RED TUBES | BLUE TUBES, NO PURPLE;
   the fair test FEW LEAVES | MANY LEAVES (18 ML | 42 ML), three runs and the AVERAGE (A MORE RELIABLE RESULT). Each shot on its own ground.
6. **Spot the mistake: PASS.** Momo's MY NOTES easel with THREE statements, line 1 wrong ("Roots absorb food from the soil."; a different
   misconception from the cold open's); "One of these is wrong. Spot the mistake? Cross your arms!" and the ring (5 s + bell, music at 10 %); the
   red strike through "food" and the green "Roots absorb water and mineral salts from the soil."; Momo shy through the ring and the fix (her
   talking painting on her own line "Oops. Not food. For once!"); Basil reads the strip; YOU +1 only, the buddies nothing (SCORE4 [1, 0, 0, 0]).
7. **The answer and the score: PASS.** Card 3 THE ANSWER ("Number three: part blue, part red!"); the rose: BLUE WATER, BLUE SIDE | RED WATER,
   RED SIDE, both sides red-traced, EACH SET OF TUBES: ITS OWN COLOUR; YOU +1, Momo +1 (2 : 0 : 1 : 0); Basil "Flowers do drink. Through tubes.
   Noted."
8. **Say it with me: PASS.** Three P3 Mark Sentence cards, one sentence each (3.1, 3.3, 3.4, word for word), "1 of 3", "2 of 3", "3 of 3",
   footer "Primary 5 Science · Systems · Plant Transport: water-carrying tubes", each with its reader's own "Say it with me!": card 1 **Pip**
   (1:39, after the ZOOM IN!, he asked about the straws), card 2 **Momo** (3:40, after the notes fix), card 3 **Basil** (4:08, after the answer);
   never Heart, never two back to back.
9. **The key-word shelf: PASS.** Top right under the score pill; exactly the new comb 14 (ABSORB, WATER-CARRYING TUBES, TRANSPORT SYSTEM,
   MINERAL SALTS, AVERAGE, RELIABLE), popping in the order first said, each with the chime, landing before the next cut; no pop over a face
   (face_cover_scan); chips, props and labels kept out of the shelf corner (top right to y 505).
10. **The close: PASS.** The payoff opens on a short WIDE (4:18, NEXT MORNING, the purple rose, TA-DA!), then the medium "So THAT's how! Mix the
   colours first. The tubes carry purple water up!"; "Tell someone at home!" (4:26); the read-along (six, each pill lit as it is read); "Now you
   know!" (4:55) held about 2 s before the like and subscribe beat for grown-ups.
11. **Thumbnail: PASS.** Pip (his plain surprised painting, no goggles) big at the left; a saturated LIME-GREEN burst; HOW DOES / IT CLIMB? (a
   question, never the answer); a celery stalk standing in a glass of blue water and a big ?; chip P5; right way up. The video before it in both
   playlists (p0Rzhp6wjjY, P5 EP13) is Basil on turquoise: buddy and colour differ. `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; stills and sheets: Momo plain, Pip without goggles, Basil plain, only the teacher's paintings (shot_rules:
   all 1438 Basil draws from basil_*); nothing in a speaker's paws; no broken or cut-off parts on any buddy shot (shot_rules 0 crops). **A buddy
   never speaks without a moving mouth (3 Dec): PASS** (shot_rules on the census and on the video: 1023 speaking samples).
13. **Shots and timing: PASS.** shot_rules ALL RULES PASS on the census (67 shots, 0 cuts inside lines, 0 cropped faces / bubbles /
   sound-words, longest shot 8.89 s, 2 moves) and on the video (`qa/shot_rules_video.txt`: ALL RULES PASS); every line under 8 s (longest
   6.13 s, s106); hold_check longest 8.75 s (22.25-31.00), 0 over 10 s; face_cover_scan "no face covered"; sound-words inside the frame;
   speech bubbles never over labels; consecutive shots differ.
14. **The file: PASS.** ffprobe `1920,1080,60/1,18248` (304.13 s); -16.1 LUFS, true peak -3.9 dBTP (ebur128 peak=true), 0 decode errors
   (`qa/finish.txt`). The mix (`qa/mix_check.txt`): **0 NaN samples** (0 inf), quietest second -29.5 dB, none below -40 dB, peak 0.66; 165 sound
   events, 0 value-taking cues without a value. **Countdown music at 10 %:** ring 1 (37.40-43.40 s) music bus -43.3 dB (x0.10, -20 dB), ticks +
   bell -22.0 dB; ring 2 (195.26-200.26 s) -43.8 dB (x0.10), ticks + bell -21.4 dB (`qa/ring_music.txt`); music under the whole episode.
15. **Science: PASS.** A plant has a transport system; roots absorb water and mineral salts from the soil; water-carrying tubes run through the
   roots, stem and leaves (and up into the petals), carrying water and mineral salts up; a split stem: each set of tubes carries its own
   coloured water up its own side (part blue, part red, no purple); a plant makes its own food in its leaves (not from the soil); the fair test:
   one variable changed, repeated and averaged for a reliable result. P5 vocabulary: no particles, no molecules, no xylem or phloem; food-carrying
   tubes never named; 3.1, 3.3 and 3.4 word for word on the cards.
16. **Spelling list: PASS.** Six words, all the real key words (absorb, water-carrying tubes, transport system, mineral salts, average,
   reliable; pairs copied verbatim from P4 no. 2, P3 no. 24B and new_pairs.json P5 EP14); `add_spell_clips.py --dry-run`: "6 pairs, 12 lines:
   12 already have Heart's clip, 0 to record"; no sentence holds another form of its word (tests/spell-complete passes).
17. **Title: PASS.** "Plant Transport: Water-Carrying Tubes, Roots | How Does Water Climb a Celery Stalk? | P5 EP14" (93 characters).
18. **Upload: PASS (as configured).** A new upload (no old video on this topic: no replaces / retire_old), Made for Kids; SCHEDULED: `publishAt`
   2026-12-12T01:30:00Z, private until then; no EP14 copy on the channel (read-only: the newest 50 uploads and both playlists,
   `qa/playlists_read.txt`); the playlists read 3 Dec: PLNNQRWTNOoB8 (21 items, p0Rzhp6wjjY last at 20) and PLPfEuT7l4KjI (132 items,
   p0Rzhp6wjjY last at 131); 'after' p0Rzhp6wjjY in both; `--check` (`qa/upload_check.txt`): "private until 2026-12-12T01:30:00Z", "would
   insert at position 21 (after p0Rzhp6wjjY before the end)" in PLNNQRWTNOoB8 and "at position 132" in PLPfEuT7l4KjI; chapters in the
   description (8, each at least 10 s), the grown-ups line after the first paragraph; no xylem in the description.
19. **App: PASS (the entry is written after the upload, with the new id).** TheOneApp branch `p5-14-water-tubes-explained`, STACKED on EP13's
   `p5-13-water-conservation-explained` (PR #329): spelling list 14 = the six key words on a new Plant Transport System topic after Water
   (commit 386ee7b); after the upload, a NEW `no: 14` entry between no. 13 and no. 16 on a new 'Plant Transport System' shelf (no `was`);
   npm test before the entry: 654, 650 pass, 208 / 642 / 645 fail as before, and 618 only for the NEW_ID placeholder (filled after the upload);
   the PR is opened after the upload, never merged here (merged after #329, on 12 Dec); the website never deployed.

## Result
5:04 (304.13 s, 1920x1080, **60 fps**, 18248 frames), 67 staged shots, 2 camera moves. Uploaded as **dsPk_46l_Po** (https://youtu.be/dsPk_46l_Po),
**SCHEDULED**: read back after the upload (`qa/readback.txt`): privacyStatus private, publishAt **2026-12-12T01:30:00Z** (public then; EP13 goes
public 2026-12-11T01:30Z), madeForKids true; the buddy thumbnail set (Pip, lime green, HOW DOES IT CLIMB?, chip P5). Playlists (`--check` first,
then read back): PLNNQRWTNOoB8 "TheOneApp, Explained · Primary 5" at position **21** and PLPfEuT7l4KjI "TheOneApp, Explained" at position
**132** (0-based), both right after the new P5 EP13 p0Rzhp6wjjY (20 / 131), at the end, once each; no other video moved. Chapters in the
description (0:00, 0:21, 1:00, 1:50, 2:26, 3:00, 3:50, 4:18); `apply_chapters.py --only dsPk_46l_Po`: 0 of 0 would change (as EP4-EP13).
TheOneApp **PR #330** (https://github.com/shirtpapasg/TheOneApp/pull/330), branch `p5-14-water-tubes-explained` STACKED on #329
(`p5-13-water-conservation-explained`, its history untouched): spelling list 14 (386ee7b) and the new no. 14 entry on a new Plant Transport
System shelf between no. 13 and no. 16 (3209dfe); npm test 654: 651 pass, 208 / 642 / 645 fail (as on #323-#329): OPEN, not merged here (merge
after #329, on 12 Dec). The shared checkout left clean, detached at 1dc5ebe as found. The final mp4 stays in RAM: `/dev/shm/p5ep14ex/p5ep14_ex.mp4`.
