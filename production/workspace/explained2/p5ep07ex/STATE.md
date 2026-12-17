# P5 EP6 "Germination: Water, Air, Warmth, Seed Leaves, Fair Test | Can a Seed Grow in the Dark? | P5 EP6": the NEW TheOneApp, Explained episode for P5 EP6. STATE (1 Dec 2026)
Built line for line from the vault script `Plans/videos/P5-new/p5_ep06_explained_script.md` (v3-v6) on the template `../p5ep05ex/` (copied;
never edited p4ep* or other p5ep*). The teacher (30 Nov): "i need a full replacement of all the primary 5 and 6 videos"; (1 Dec) "all the
primary 5 videos will be put scheduled. One day upload 1 video from episode 3 onwards", then "continue till episode 6 is completed and
scheduled on Youtube". Paused 1 Dec ~06:20 UTC on the coordinator's STOP (section "Paused" below), resumed the same day with three new binding
rules (the 10 % countdown music, the card readers, three MY NOTES statements). **Status: see "Result" at the end.**
Shared files used, not changed: `../transitions.js` (style **"warp"**, Sparkle Warp: the script names none, the theme map's style for
reproduction, P5 EP1-8), `../subscribe_end.js`, `../qa/*`, `../kit/*`. Shared file changed (backward compatible): `../thumb_p4ex.js` (a new
`p5ep06ex` entry only).
The places and props (all code art in `p5e06art.js`, see its header): the classroom by day (`BG.class56`: the window with the sunny sill and
the low cabinet, the whiteboard, the clock, the tall classroom cupboard), `cupboard56` (opens; dark inside), `plate56` (cotton wool damp or
dry, five green beans, germination: root first, then the shoot; dark-grown pale and longer), `bottle56`, `bean56` (one bean big: swells, the
coat splits, root, then shoot), the inside of the bean (`cush56` seed leaves as cushions, `axis56`, `specks56` food flowing into the root and
the shoot), `needIcon56` (WATER, AIR / OXYGEN, WARMTH as a thermometer: never the Sun), `table56`, `cardPic56`, Basil's easel `easelB56`
(three statements), `taugeh56`.

## THE COLD OPEN AND THE PAYOFF (how P5 EP6 builds them)
- **Momo's action:** her plain POINTING painting beside the sunniest windowsill, her paw at the plate she has set there (DRY cotton wool, five
  green beans), her water bottle capped beside it; no held prop. CAN A SEED / GROW IN / THE DARK? and GLEAM! from frame 0 (shot 1, INS).
- Basil and Pip arrive by a cut (shot 2 WIDE, already standing there), Pip close-up, Basil close-up, Heart's welcome wide (the trio wave).
- **The payoff:** a short WIDE (DAYS LATER: Momo opens the classroom cupboard, SPROING!, the plate is no longer on the sill), then the MEDIUM:
  Momo at the open cupboard, her plate on DAMP cotton wool in the dark, the beans germinated (pale shoots); "So THAT's how!".
- **The spot the mistake is a different misconception** (cold open: seeds need the Sun to germinate; Basil's notes: a fair test that changes two
  things). Momo (the cold-open buddy) picks her wrong idea (card 1, only plate Y); Pip picks 3; Basil 2 (right).

## The three rules added on the resume (teacher, 1 Dec)
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv): in the lock-in ring (ring0 43.85 -> bell 49.85 s) and the arms-crossed ring
  (ring0s 202.11 -> bells 207.11 s) the beds, the calm bed, the journey pad and the ambience go to x0.1 (a 0.2 s fade ending as the ring
  starts), the ticks and the bell / LOCKED IN! stay at full level, the music fades back (0.3 s) after the bell. Measured (`qa/ring_music.txt`):
  ring 1 music bus -43.2 dB (-23.2 dB at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB (21 dB above the music); ring 2 music -43.4 dB
  (-23.4 dB at full: x0.10), ticks + bell -21.4 dB. Music present throughout (0 NaN samples; quietest second of the mix -35.3 dB, none below -40).
- **Card readers = the buddy who learnt it:** card 1 (food stored in the seed leaves is used up) **Pip** (he discovered the seed leaves shrinking
  under him: "the seed leaves are shrinking!"; re-voiced m1s and m101 in Pip's voice, his purple disc); card 2 (light is not needed) **Momo**
  ("Even in the dark cupboard?!": she thought seeds need the Sun); card 3 (water, oxygen and warmth) **Momo** ("Sunshine isn't on the list.
  Water is!": she realised it). Never Heart.
- **MY NOTES with three statements**, one wrong (line 2, not last): 1 "Seeds germinate when water, air and warmth are present." (correct, 1.20 with
  "air"), 2 "My fair test changes the light and the water." (the mistake; struck in red, "only the light." in green), 3 "Light is not needed
  for the germination of seeds." (correct, 1.21 word for word); Basil reads all three (new line n102b, voiced and aligned); the ring card shows
  all three; each line lights as he reads it; doodles per line (a germinating bean; two plates -> cross-fade to two damp plates; a dark
  cupboard with sprouts).

## Paused (1 Dec ~06:20 UTC) and resumed the same day
The record of the pause, kept as history:
- DONE: `script.py` (all lines; Momo reads the 3 cards; Basil's notes; Pip's "taugeh" respelt "taogay" for the voice), `make_voice.py` (+ aligner
  words sunniest, windowsill, germinating, taogay), voices made and ALL aligned (in RAM `/dev/shm/p5ep06ex/voice`, wiped by a restart),
  `build_tl.py 1` -> `tl_p1.json` (END 297.77 s = 4:57.8; longest line 6.36 s), `p5e06art.js` (the classroom BG.class56, cupboard56, plate56,
  bean56, the inside of the bean, need icons, card pictures, Basil's easel easelB56, taugeh56), `s1.js` / `s2.js` / `s3.js` (69 staged shots,
  2 moves, transition "warp"), `sound_cues.js` (events re-cued), `page.html` (+ p5e06art.js), `fixbub.py`, `run_render.sh` / `finish.sh` (paths
  p5ep06).
- The visual review: stills every 2 s at offsets 0 and 1 s (two full passes) plus spot checks; fixed: plates too small in the pick inserts and
  the side by side, card-picture X/Y tags (read as a close button; hidden under the number badge), the clock under the hook words, buddies cut
  at the frame edge (zoom wide, back-to-size, Basil's oops close-up, read-along 3-4), Pip under Basil in the POP! back (face_cover), the
  answer's PLATE Y chip under the shelf (the X | Y shot redrawn as two full-bleed halves), the coin by the shelf, the plate still on the sill
  in the payoff, SQUISH! and CRACK! moved off faces / the bean, the WARMTH pop off the root, the oxygen shot opening empty, bigger food specks,
  the same bean framing in two inserts in a row. Every key-word pop holds 2.0 s and lands before its cut (`kwCut` in s1.js; window.KWLAND).
- Checks passed BEFORE the render: `shot_rules` on the census ALL RULES PASS (0 cuts inside lines, 0 crops, longest shot 8.61 s, 2 moves);
  `face_cover_scan` no face covered.
- IN PROGRESS when stopped: (1) the teacher's new countdown rule (1 Dec, via the coordinator: music to 10 % in every countdown ring, ticks and
  bell on top, music back only after zero): coded in `song.js` (RINGS10 / ringEnv: beds, calm, wonder and ambience x0.1 from ring0 -> bell and
  ring0s -> bells, 0.2 s fade down, 0.3 s fade up after the bell; levels written to `out/ring_music.txt`), but `node song.js 1` was STOPPED
  before it finished: `out/mix_p1.wav` in RAM is the OLD mix without the 10 % rule. (2) The full render had just started under the flock and was
  killed (lock released, chunks deleted).

## Left to do (resume on Thursday)
1. If /dev/shm was wiped: `mkdir -p /dev/shm/p5ep06ex/{voice,out}`, `/home/user/heart-tts/venv/bin/python make_voice.py` (must end
   "not aligned: []"), `python3 build_tl.py 1`.
2. `node dump_cues.js 1 && node song.js 1` (check it prints the two ring lines: music x0.10 in each ring; record them here and in checklist
   item 14), then check the mix for NaN and music throughout.
3. `node ../kit/bubble_layout.js . 1 && python3 fixbub.py`, `node ../kit/shot_check.js . out/shot_census.json .1`, `python3 ../qa/shot_rules.py
   . out/shot_census.json --basil-set basil_`, face_cover_scan (expect ALL PASS / no face covered as before).
4. `./run_render.sh` (takes the render flock; 60 fps) -> `/dev/shm/p5ep06ex/p5ep06_ex.mp4`; then hold_check, camera_motion_check, shot_rules
   --video, loudness / true peak / decode, cut sheets; look at them.
5. Thumbnail: a `p5ep06ex` entry in `../thumb_p4ex.js` (THUMBNAIL_V2: Momo big and surprised, no items, saturated GOLDEN-YELLOW burst, words like
   IN THE DARK?, the seeds on their plates; chip P5) -> `thumb_buddy.jpg`.
6. `upload_ex.json` (still EP5's: rewrite for EP6: title from the script, the description and chapters re-timed from tl_p1.json, tags,
   `publishAt` 2026-12-04T01:30:00Z, playlists PLNNQRWTNOoB8 and PLPfEuT7l4KjI with "after": "C16xqUl30dQ") and `rebuild_and_upload.sh` (still
   EP5's paths); read-only checks (no EP6 copy on the channel, both playlists hold C16xqUl30dQ), `--check` must say "private until
   2026-12-04T01:30:00Z".
7. Fill the 19-item checklist (vault `Reference/Explained-Checklist.md`) here, all PASS with evidence, BEFORE the upload; then upload,
   apply_chapters, read back the scheduled status and playlist positions.
8. TheOneApp inside `flock /tmp/theoneapp.lock`: P5 no. 6 edited in place (`was: 'uN2MKDO1gRU'`), comb 6 replaced in place (no 'NB'), spell.json
   check, npm test (only 208, 636, 639 may fail), PR via `gh api`, not merged.
9. Vault: journal, YouTube-Upload-Kit-P5, Projects-and-Status, P5-new README built line; commit and push.

## Notes for the resume
- The script's Pip line "the taugeh grew in the dark" refers to a taugeh beat the v4 cold open removed: shot 53 puts a bowl of taugeh beside Pip
  with the chip "TAUGEH: grown in the dark".
- SEED LEAVES pops in the ride: that one ride shot keeps the shelf in (not `away`) so the pill lands visibly.

## Card readers (teacher, 1 Dec; apply on resume)
Each "Say it with me" card is read by the buddy who LEARNT that fact in the beat just before it (had it wrong, asked, or discovered it); never Heart. Re-check the four card readers against this before the render (re-voice any card whose reader changes) and record the choice per card here.

## MY NOTES: three statements (teacher, 1 Dec; apply on resume)
"revert 'My notes' to 3 options so this reduces 50% guessing." The easel must show THREE numbered statements, exactly one wrong (the script's mistake), two correct in syllabus wording; the wrong one need not be last. Add the third line (and its voice if the buddy reads it) before the render.

## The episode (as built after the resume)
Scenes: cold open (0:00) · welcome (0:16) · pick (0:23: PLATE X in the dark cupboard, damp cotton wool, room temperature; PLATE Y on the sunny
windowsill, dry cotton wool; cards 1 ONLY PLATE Y · 2 ONLY PLATE X · 3 BOTH PLATES) · lock-in (0:44) · picks (Momo 1, Pip 3, Basil 2) · ZOOM IN!
(1:08, move 1: the dive onto one bean on plate X; GERMINATION on cream; it takes in water and SWELLS, it SPLITS (CRACK!, the split red-traced) on a
deep blue ground; ROOT first, then SHOOT on lime; Momo's question; WATER · AIR · WARMTH round the bean; air has OXYGEN and the exam line on navy;
Pip counts) · the ride (1:41, move 2: Sparkle Warp into the split bean; SQUISH! on a seed leaf; SEED LEAVES, FOOD STORE; Momo: a snack?; food
specks flow from the seed leaves into the root and the shoot; the leaf shrinks under Pip and Basil; the first green leaves open; goodbye; POP!
back) · card 1 (Pip) · side by side (2:24: TABLE (LIGHT) | CUPBOARD (DARK); CONSTANT VARIABLES kept the same: type of seed, amount of water,
temperature; CHANGED VARIABLE: light; MEASURED VARIABLE: the number of seeds that germinate; A FEW DAYS LATER both germinated (the dark ones pale
and longer), red traces; Momo: even in the dark?!; LIGHT NOT NEEDED) · card 2 (Momo) · spot the mistake (3:06: three statements) · the answer
(3:44: card 2 THE ANSWER; plate X germinated, WATER ✓ AIR ✓ WARMTH ✓ | plate Y unchanged, light but NO WATER; YOU +1, Basil +1; Momo; Pip with a
bowl of taugeh) · card 3 (Momo) · THE PAYOFF (4:15) · tell someone at home · read-along (six) · "Now you know!" (about 2 s) · like and subscribe.
- **The key-word shelf = EXACTLY P5 comb 6:** GERMINATION (z102), WARMTH (z106), SEED LEAVES (r103: that ride shot keeps the shelf in), CONSTANT
  VARIABLES (s102), CHANGED VARIABLE and MEASURED VARIABLE (s103); each holds 2.0 s and lands before its cut (window.KWLAND: all 2.0; `kwCut`);
  the read-along in the script's order (germination, warmth, changed variable, measured variable, constant variables, seed leaves).
- **Mark Sentence cards:** three, each alone (2:15 after the ride; 2:57 after the side by side; 4:06 after the answer), footer "Primary 5 Science
  · Cycles · Reproduction: germination", highlights FOOD · SEED LEAVES; LIGHT IS NOT NEEDED · GERMINATION; GERMINATE · WATER · OXYGEN · WARMTH;
  each intro drawn live over its own set (card 1 the seed leaves, card 2 both plates on the wooden table, card 3 the X | Y halves).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `../kit/shot_check.js
. out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh` (60 fps) -> the checks; all of it
then the upload: `bash rebuild_and_upload.sh`. `voice/` and `out/` are links into /dev/shm/p5ep06ex/ (git-excluded).
- **After the first full render:** hold_check found a 14.0 s hold at 70.25 (GERMINATION, SWELL and ROOT inserts on pale grounds read as one
  picture) and shot_rules on the video two near-duplicate cuts (177.51: card 2's intro over the blurred dark plate of the shot before; 212.00:
  Basil's oops close-up on the same window background as the fix insert). Fixed: the swell insert on a deep blue ground with the bean bigger at
  the right, the root insert on lime with the bean smaller at the upper left; card 2's intro over both plates on the wooden table; Basil's
  close-up with the cupboard side of the room behind him (and the corrected card moved clear of him). Then the taugeh chip moved under the
  bowl (Pip's bubble passed over it). Only those 5 s chunks were re-rendered (the final video split back into its 300-frame chunks with -c copy,
  8 chunks redone, joined, re-muxed); frames outside them checked identical (md5 at 50, 100, 200, 250, 280 s).

## THE PRE-UPLOAD CHECKLIST (vault `Reference/Explained-Checklist.md`, copied and filled BEFORE the upload)
Evidence: RAM `/dev/shm/p5ep06ex/` (`sh1/`, `sh2/` stills every 2 s before the render, offsets 0 and 1 s; `v1/` + `vsheet_1..4` every 2 s from the
final video (151 frames); `cut/cutsheet_1..6` two frames per cut), `qa/` (every check's output), the ffprobe line. All 19 PASS.
1. **Cold open: PASS.** 0:00 the classroom by day: Momo beside the sunniest windowsill pointing at her plate of green beans on DRY cotton wool, her
   water bottle capped beside it; CAN A SEED / GROW IN / THE DARK? and GLEAM! in frame 0 (shot 1); "Sunshine, sunshine! Seeds need the Sun to
   grow, so they get the sunniest spot!"; Basil "Momo, what are you doing?"; Pip "Um... seeds are seeds..."; Basil "Hmm. In the sunniest
   spot?"; Heart (16.2 s) "Hello, I'm Heart! Hmm... can a seed grow in the dark? Let's investigate!"; her mistake leads to the pick (she picks 1).
2. **The pick: PASS.** Three numbered cards with pictures (1 ONLY PLATE Y, 2 ONLY PLATE X, 3 BOTH PLATES), the ring (6 s + bell, 7.2 s scene),
   LOCKED IN!, the four-face score bar; the buddies reveal after the viewer with a reason each (Momo 1 "Plants need sunshine!", Pip 3 "seeds are
   seeds", Basil 2 "bone dry"); the wrong idea rotates (EP5 Pip's, here Momo's).
3. **ZOOM IN! (move 1): PASS.** The dive from the classroom table onto one bean on plate X; one step at a time, lit / red-traced / labelled:
   GERMINATION; takes in water, swells, splits (the split red-traced, CRACK!); ROOT then SHOOT (plain-line labels); WATER · AIR · WARMTH;
   air has OXYGEN.
4. **The ride (move 2): PASS.** Sparkle Warp shrink into the split bean and POP! back (`TRS = "warp"`: reproduction, P5 EP1-8; the script names
   none); shot_rules moves 2; camera_motion_check RESULT: PASS (68 still shots, largest travel 43 px).
5. **Side by side: PASS.** TABLE (LIGHT) | CUPBOARD (DARK), five beans on damp cotton wool each; the constant variables shown equal (=), the changed
   and measured variables; A FEW DAYS LATER both germinated with red traces round the sprouts; LIGHT NOT NEEDED (label).
6. **Spot the mistake: PASS.** Basil's MY NOTES easel with THREE statements, one wrong (line 2 "My fair test changes the light and the water.",
   a different misconception from the cold open's); "Spot the mistake? Cross your arms!" and the ring (5 s + bell, music at 10 %); red strike
   through "the light and the water.", the green "only the light."; the doodle cross-fades to two damp plates; Basil worried in the ring and shy
   (oops) through the fix, his close-up, the strip and the score; Pip reads the mark sentence "In a fair test, only one variable is changed.";
   YOU +1, the buddies nothing (SCORE4 [1, 0, 0, 0]).
7. **The answer and the score: PASS.** Card 2 THE ANSWER; plate X germinated (WATER ✓ AIR ✓ WARMTH ✓) | plate Y unchanged (light, but NO WATER);
   YOU +1, Basil +1 (2 : 0 : 0 : 1); Momo: sunshine isn't on the list; Pip: the taugeh grew in the dark (a bowl of taugeh beside him).
8. **Say it with me: PASS.** Three P3 Mark Sentence cards, one sentence each (1.22 as "Food stored ...", 1.21, 1.20 word for word), "1 of 3" ...
   "3 of 3", each with its reader's own "Say it with me!", read by the buddy who learnt it (Pip, Momo, Momo; never Heart); each alone right after
   its beat (2:15, 2:57, 4:06); never two back to back (cut sheets).
9. **The key-word shelf: PASS.** Top right under the score pill; exactly comb 6 (GERMINATION, WARMTH, CHANGED VARIABLE, MEASURED VARIABLE,
   CONSTANT VARIABLES, SEED LEAVES); each pops with the "term" chime, holds 2.0 s and lands before the next cut (KWLAND all 2.0); labels, chips,
   tags and the coin kept out of the pills' corner.
10. **The close: PASS.** The payoff (4:15: DAYS LATER, the cupboard opens, SPROING!, then the medium: "So THAT's how! Water, air and warmth.
   Sprouting, and no sunshine needed!"); "Tell someone at home!"; the read-along (six, lit in Heart's order); "Now you know!" held about 2 s
   (the trio cheering) before the like and subscribe beat for grown-ups (`../subscribe_end.js`).
11. **Thumbnail: PASS.** Momo (her plain painting, no items) big at the left, surprised; a saturated golden-yellow burst; IN THE DARK? (a
   question, no answer); two plates of beans (one damp in a dark cupboard, one dry in the sun, no sprouts) and a ?; chip P5. The video before
   it in both playlists (C16xqUl30dQ, P5 EP5) is Pip on sky blue: buddy and colour differ. `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; stills and sheets: Momo plain, Pip without goggles, Basil plain, only the teacher's paintings (shot_rules:
   all 1484 Basil draws `basil_*`, no code hat); no broken or cut-off parts on any buddy shot (shot_rules 0 crops).
13. **Shots and timing: PASS.** shot_rules ALL RULES PASS on the census and on the video (0 cuts inside lines, 0 cropped faces / bubbles /
   sound-words, longest shot 8.61 s, no near-duplicate cut, nothing frozen); every line under 8 s (longest 6.36 s, s102); hold_check longest
   8.0 s, 0 over 10 s; face_cover_scan no face covered; sound-words in the air, off faces, inside the frame.
14. **The file: PASS.** ffprobe `1920,1080,60/1,18079` (301.32 s); -16.1 LUFS, true peak -3.6 dBTP, 0 decode errors; music under the whole
   episode (0 NaN, quietest second -35.3 dB). **Countdown music at 10 % (teacher, 1 Dec):** ring 1 (43.85-49.85 s) music bus -43.2 dB vs -23.2 dB
   at full level (x0.10), ticks + bell -22.0 dB; ring 2 (202.11-207.11 s) music -43.4 dB vs -23.4 dB (x0.10), ticks + bell -21.4 dB; fades 0.2 s
   down / 0.3 s up after the bell; never silent.
15. **Science: PASS.** Seeds germinate when water, air (oxygen) and warmth are present; light is NOT needed (the dark damp plate germinates, the
   sunny dry plate does not); root first, then shoot; the seed leaves store food that the germinating seed uses up (they shrink) until the first
   green leaves open and the young plant makes its own food; dark-grown shoots pale and longer; a fair test changes only the light. Warmth drawn
   as a thermometer, never the Sun. P5 vocabulary: no energy, no photosynthesis or respiration, no particles; only root, shoot, seed leaves (the
   seed coat drawn, not named).
16. **Spelling list: PASS.** Six words, all real key words (germination, warmth and seed leaves are the old no. 6's pairs, the three variable names
   the new_pairs.json P5 EP6 pairs); `add_spell_clips.py --dry-run`: "6 pairs, 12 lines: 12 already have Heart's clip, 0 to record"; no sentence
   holds another form of its word (the tool's lint).
17. **Title: PASS.** "Germination: Water, Air, Warmth, Seed Leaves, Fair Test | Can a Seed Grow in the Dark? | P5 EP6" (95 characters).
18. **Upload: PASS (as configured).** A new upload (no replaces / retire_old), Made for Kids; SCHEDULED (teacher, 1 Dec): `publishAt`
   2026-12-04T01:30:00Z, private until then; no EP6 copy on the channel (read-only: the newest 50 uploads and both playlists); the playlists read
   1 Dec: PLNNQRWTNOoB8 (13 items, C16xqUl30dQ last at 12; old uN2MKDO1gRU at 4) and PLPfEuT7l4KjI (124 items, C16xqUl30dQ last at 123;
   uN2MKDO1gRU at 38); 'after' C16xqUl30dQ in both; `--check`: "private until 2026-12-04T01:30:00Z", "would insert at position 13 (after
   C16xqUl30dQ before the end)" and "at position 124"; chapters in the description (8, each at least 10 s), the grown-ups line after the first
   paragraph. Old uN2MKDO1gRU untouched (live and public).
19. **App: PASS (the PR is opened after the upload, with the new id).** TheOneApp P5 no. 6 edited in place (`was: 'uN2MKDO1gRU'`, eight moments,
   every old key kept: CH.reproduction, O.plantRepro, 'mix:reproduction:47', 'mix:reproduction:50', 'lab:p5-1-5c'); comb 6 = the six key words
   (same number, new title, replaced in place, no 'NB'); npm test must show only 208, 636, 639 failing; the website never deployed; the PR is not
   merged here (the main session merges it on the day the video goes public, 4 Dec).

## Result
5:01 (301.32 s, 1920x1080, **60 fps**, 18079 frames), 70 staged shots, 2 camera moves. Uploaded as **Fy8RV0Lh6n0** (https://youtu.be/Fy8RV0Lh6n0),
**SCHEDULED**: read back after the upload: privacyStatus private, publishAt **2026-12-04T01:30:00Z** (public then; EP5 goes public 2026-12-03T01:30Z),
madeForKids true; the buddy thumbnail (Momo, golden yellow, IN THE DARK?, chip P5). Playlists (`--check` first, then read back):
PLNNQRWTNOoB8 "TheOneApp, Explained · Primary 5" at position **13** and PLPfEuT7l4KjI "TheOneApp, Explained" at position **124** (0-based), both
right after the new P5 EP5 C16xqUl30dQ (12 / 123), at the end; no other video moved (uN2MKDO1gRU still at 4 and 38, live and public). Chapters in the
description (0:00, 0:23, 1:08, 1:41, 2:24, 3:06, 3:44, 4:15); `apply_chapters.py --only Fy8RV0Lh6n0`: 0 of 0 (as EP4 / EP5). Checks on the final
video: shot_rules ALL PASS (census and video); hold_check longest 8.0 s, 0 over 10 s; camera_motion_check PASS; face_cover_scan no face covered;
-16.1 LUFS, true peak -3.6 dBTP, 0 decode errors; ffprobe 1920,1080,60/1; music x0.10 under both countdown rings. TheOneApp **PR #322**
(https://github.com/shirtpapasg/TheOneApp/pull/322: P5 no. 6 in place, `was: 'uN2MKDO1gRU'`, comb 6 = the six key words; one test that pinned the
old no. 6 moment updated to the new pick, 'P5 6 0:23'; npm test: 644 pass, 208 / 636 / 639 fail as on main, plus once the unrelated, flaky
algebra test 12, which passes 3 of 3 alone): OPEN, not merged here (the main session merges it on 4 Dec). Vault: journal, YouTube-Upload-Kit-P5,
Projects-and-Status, P5-new README (commit 065a8b9). The final mp4 stays in RAM: `/dev/shm/p5ep06ex/p5ep06_ex.mp4`.
