# P5 EP21 "Systems Working Together: Heart Rate, Breathing Rate | Why Does Your Heart Race at PE? | P5 EP21": the NEW TheOneApp, Explained episode for P5 EP21. STATE (3-4 Dec 2026)

## v2 SOCRATIC REWRITE (20 Dec 2026): read this first

The teacher's rule: every scientific concept is worked out by the buddies in a 2-3 way exchange (a guess, the guess tested against something
they see, then a buddy says the idea); Heart only asks, points and names the textbook word afterwards. Same method as P5 EP20 v2.
The script is `SCRIPT_v2_socratic.md`; the lines live in `script.py` (v1 kept as `script_v1.py`; scene names and key-word marks unchanged;
kept lines keep their v1 ids). Everything below this section describes v1 (3-4 Dec) and still holds for the format.

- Length 10:30.0 (630.0 s, 37,800 frames at 60 fps; v1 was about 5 min). Loudness -16.1 LUFS, true peak -3.7 dBTP, full decode 0 errors; srt 265 cues, 0 overlaps (`out/finish.log`).
- Output folder: `/home/user/render_store/p5ep21ex_fix` (`/dev/shm/p5ep21ex_fix` links to it): `p5ep21_ex.mp4`, `p5ep21_ex.srt`,
  `p5ep21_thumb.jpg` (= `thumb_buddy.jpg`, Momo on green, AFTER PE?); `out/` and `voice/` in this folder are symlinks into it (excluded in
  `.git/info/exclude`, never committed). All voices made with EP20's v2 `make_voice.py` plus the EP21 aligner words (pe, seventy-five,
  forty-five, uphill, muscle's).
- Upload entry: `production/youtube/fixed_uploads/p5ep21ex.json`, publishAt 2026-12-24T00:00:00Z, both playlists after the EP20 v2 upload
  CMjck44ekgY. Chapters from the `tl_p1.json` scene starts (rounded up): 0:00, 0:24, 1:03, 3:38, 5:37, 8:06, 8:52, 9:43.
- Shots: `s1.js` carries EP20's v2 helpers (`act`, `chipS`, `host`, `cuWith`, `roundPanel` with a `data-obst` rect, `fullPic`, `objPic`);
  `s2.js` / `s3.js` add close-ups with a round picture for every buddy turn and hosts beside the inserts (`withHost`, `withHost3`).
  The chart inserts take `{ host: 1 }` (charts moved aside so the host never covers them); the "WHAT DO THE LINES DO?" insert shows the
  charts with no trend arrows yet (`noTrend`). `sound_cues.js`: removed v1 ids remapped, GUESS "hmm" and AHA "bellting" lists added.
- Faults found and fixed before the render: the Pip screen picture too zoomed; the chart hosts covering the charts; the trend arrows shown
  before the question; the Basil chart picture cropped; the fast-heart picture showing a vessel (now the heart); the drop picture an unclear
  red ball (now the drop with OXYGEN / DIGESTED FOOD tags); the plain-stripe muscle picture (now labelled LEG MUSCLE); Pip floating over the
  lungs; the circulatory picture too small; Basil cropped at the left in his charts close-up (shot_rules (iii), (iv)); three shots over 10 s
  (split at z114g, s112h, s114c with new inserts); the zoomed-out inserts showed a dark border (ground added).
- Checks: shot_rules ALL RULES PASS on the census (129 shots, 0 cuts inside lines, 0 cropped runs, longest shot 9.44 s, 2 moves) and on
  the video; face_cover_scan "no face covered"; hold_check longest 9.50 s, 0 over 10 s; camera_motion_check PASS. After the first
  render: three holds over 10 s (the split inserts looked too alike: now on a light ground) and two extra moving close-ups (pose swaps:
  now the talking painting throughout); after the second: Basil covering the corrected-sentence card in the spot fix (n105: Basil and the
  card moved apart; that one chunk re-rendered). Key-word pops, cards m101-m104 and the answer card a112 checked on stills.
- Old v1 copy: syivgYPHQvc (private, no publishAt, 1 view, in both playlists) LEFT in place: it has a view, so the delete rule does not apply;
  the teacher decides.
- Result: uploaded 20 Dec 2026 as FikNXJ-WriY (key explained-p5-ep21-systems-together-socratic1220): private, publishAt
  2026-12-24T00:00:00Z, madeForKids true, embeddable true, PT10M31S; P5 playlist position 32 and Explained position 143, each right after
  CMjck44ekgY. Captions not uploaded (as EP20 v2); the srt is in the output folder.
Built line for line from the vault script `Plans/videos/P5-new/p5_ep21_explained_script.md` (v6) on the template `../p5ep20ex/` (copied; never
edited p4ep* or other p5ep*). The teacher (1 Dec): "all the primary 5 videos will be put scheduled. One day upload 1 video from episode 3
onwards". Built with the 1 Dec rules (the 10 % countdown music, the card readers, three MY NOTES statements), the 3 Dec rules (a buddy never
speaks without a moving mouth; every speech bubble starts with a capital letter; every insert on its own ground) and the 30 Nov app slot rule.
**Status: see "Result" at the end.**
There is NO old P5 video on this topic (no old no. 21): nothing old is touched, no `replaces` / `retire_old` in `upload_ex.json`; the app gets a
new `no: 21` entry (no `was`) right after no. 20 on the 'Respiratory System' shelf.
Shared files used, not changed: `../transitions.js` (style **"flow"** = Flow Rush, tint **"blood"**), `../subscribe_end.js`, `../qa/*`, `../kit/*`.
Shared file changed (backward compatible): `../thumb_p4ex.js` (a new `p5ep21ex` entry only).
The places and props: new code art in `p5e21art.js` (every name ends in 521), loaded after `p5e20art.js`: the steep park hill path with a bench
at its foot and one at the top (`BG.hill521`, `HILL521`, `BENCH521`), Momo's pulse held only in her sitting (talking) painting
(`heldPulse521`, slow 62 bpm in the cold open, fast 140 bpm in the payoff), the pupil in PE attire (side `pupil521`, front `pupilF521`), the
wrist with two fingers and a stopwatch (`wristCount521`, `stopwatch521`), the chest and breath counter (`chest521`, `breathCount521`), the
screen of three pupils sitting, marching and jumping (`screen521`), the two bar charts with labelled axes (`chart521`: 75 / 105 / 140 beats
and 20 / 30 / 45 breaths a minute), the flat path and steep hill (`slope521`), the see-through hill pupil (`climbSee521`), the three-system
team (`team521`), the card pictures (`cardPic521`), Basil's easel (`easelB521`, three statements, line 3 wrong) and the thumbnail's running
shoe and track (`shoe521`, `track521`). EP19's body outline, heart, drop of blood and riders are reused for the ride. No logos anywhere.
P5 words only: heart rate, breathing rate, vigorous, digestive / respiratory / circulatory system; the substances are words on chips and
riders, never dots; never the secondary-school names.

## THE COLD OPEN AND THE PAYOFF
- **Momo's action:** frame 0: the foot of a steep park hill path by day; Momo on a bench, paws on her wrist (a slow red pulse), smiling up at
  the hill; WHY DOES YOUR HEART / RACE AT PE? and THUMP... in frame 0. Momo: "The hill path, please! Tired legs rest, so my heart slows right
  down. So relaxing!"; Pip: "Momo, what are you doing?"; Basil: "Relaxing? Up THAT hill?"; Pip: "Um... same heart, same speed, surely?" (his
  close-up with a heartbeat panel); Heart (16.2 s): "Hello, I'm Heart! Hmm... why does your heart race at PE? Let's investigate!".
- **The payoff:** a short WIDE at the top of the hill path (4:27, THUMP-THUMP-THUMP!, Pip and Basil on the path), then the MEDIUM: Momo on the
  top bench, her pulse racing: "So THAT's how! Up the hill, my heart rate went higher, not lower. Phew!" (HEART RATE: HIGHER chip).
- **The spot the mistake is a different misconception** (cold open: tired legs rest, so the heart slows down; Basil's notes: the heart pumps
  more air to the muscles). Momo (the cold-open buddy) picks her wrong idea (card 3, lower); Pip 1 (the same); Basil 2 (right). Score YOU +1
  and Basil +1 for card 2.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged): in the lock-in ring and the arms-crossed ring the beds go to x0.1, the
  ticks and the bell stay at full level, the music returns after the bell. Measured (`qa/ring_music.txt`): ring 1 (39.81-45.81 s) music bus
  -43.5 dB (would be -23.5 dB at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB; ring 2 (212.62-217.62 s) music bus -43.6 dB (would be
  -23.6 dB: x0.10), ticks + bell -21.4 dB.
- **Card readers = the buddy who learnt it** (never Heart, never two cards back to back, each with the reader's own "Say it with me!"):
  - card 1 ("Vigorous activities can cause our heart rate and breathing rate to increase.") **Pip** (1:39): he saw the bars climb ("Um... the
    bars keep climbing!");
  - card 2 ("This is because the body needs more oxygen and digested food.") **Basil** (2:24): he learnt it on the ride ("Faster heart. Faster
    deliveries. Noted.");
  - card 3 ("The human systems need to work together for the human body to work well.") **Momo** (3:04): "Three systems, one team!";
  - card 4 ("The more vigorous an activity, the higher the heart rate.") **Momo** (4:19): she learnt it from her own mistake ("Ooh. Tired legs
    need more, not less. Got it.").
- **MY NOTES with three statements**, one wrong, on **line 3** (EP19 line 1, EP20 line 2): 1 "The more vigorous an activity, the higher the
  breathing rate." (correct), 2 "The respiratory system takes in oxygen and gives out carbon dioxide." (correct), 3 "The heart beats faster to
  pump more air to the muscles." (the mistake: "air" struck in red, the green rewrite "The heart beats faster to pump more blood to the
  muscles."; Heart: "The heart pumps blood! The blood carries oxygen and digested food to the muscles."). Basil reads all three (his notes) and
  is shy through the ring and the fix (his talking painting on "Hmm. Blood, not air. Noted."). Pip reads the cream MARK SENTENCE strip ("The
  heart pumps blood to different parts of the body.").
- **A buddy never speaks without a moving mouth:** no keepPose on any speaking buddy; Momo's held pulse is drawn only on her sitting (talking)
  painting; `qa/shot_rules.py` "(+) a buddy never speaks without a moving mouth": ok on the census and on the video.
- **Every speech bubble starts with a capital letter** (`lib.js` `say()`, as EP19; checked on the stills).

## Other build decisions
- The pick: a pupil in PE attire walks on FLAT GROUND, then up a STEEP HILL; the pupil climbing with a heartbeat icon (HEART RATE? ; HEART RATE
  pops); "On the hill, what happens to the heart rate?"; cards 1 THE SAME, 2 HIGHER, 3 LOWER (a heart with =, an up arrow, a down arrow).
- The ZOOM IN! (move 1, onto the screen): the wrist with two fingers and a stopwatch (HEART RATE, BEATS A MINUTE), the chest and a breath
  counter (BREATHING RATE pops; BREATHS A MINUTE), the trio by the screen of three pupils, ZOOM IN! onto the readings; SITTING STILL /
  MARCHING / JUMPING: the bars rise one activity at a time, red-traced (75 and 20, 105 and 30, 140 and 45, every number said with "about");
  Pip's close-up with both charts; the trend traced over both charts (VIGOROUS pops; MORE VIGOROUS: HIGHER).
- The ride (Flow Rush, tint blood, move 2): SHRINK! into a blood vessel in the thigh of the big body outline; the trio on a red drop (Momo:
  "Ooh! Everything is going so fast!"); the working muscle (NEEDS MORE: OXYGEN, DIGESTED FOOD); the lungs filling and emptying fast
  (PUFF-PUFF!; OXYGEN IN, CARBON DIOXIDE OUT, BREATHE FASTER); the heart beating fast (THUMP-THUMP!, ZOOM!; PUMPS FASTER); Basil and Pip by
  the muscle as OXYGEN and DIGESTED FOOD hop off and CARBON DIOXIDE hops on; the trio wave; POP! back to size.
- The side by side: three panels round the jumping pupil (DIGESTIVE, RESPIRATORY, CIRCULATORY; SIDE BY SIDE, WORKING AS A TEAM), each system big
  and red-traced as its key word pops (DIGESTED FOOD → INTO THE BLOOD; OXYGEN IN, CARBON DIOXIDE OUT; TO AND FROM EVERY PART), Momo's close-up
  with the team in a round panel, SKELETAL and MUSCULAR join the team (HELP YOU MOVE). Each shot on its own ground.
- The answer: card 2 THE ANSWER; FLAT GROUND | STEEP HILL side by side, the heartbeat faster on the hill, red-traced (MORE VIGOROUS, NEEDS MORE
  OXYGEN AND DIGESTED FOOD); the see-through hill pupil, the heart glowing faster and red drops speeding to the legs (PUMPS FASTER, BLOOD
  DELIVERS MORE QUICKLY); YOU +1, Basil +1 (YOU 2 : Basil 1); Momo's close-up with a fast heartbeat panel.
- The shelf is EXACTLY the new P5 spelling list 21 (HEART RATE, BREATHING RATE, VIGOROUS, DIGESTIVE SYSTEM, RESPIRATORY SYSTEM, CIRCULATORY
  SYSTEM) in the order first said; pops never over a face and never in the shelf corner, each holding 2.0 s and landing before the next cut;
  the read-along reads the same order in three shots.
- No line over 8 s (longest 6.22 s, o001).
- The upload description: the script's draft, chapters re-timed from the built timeline (each scene start, rounded up to the second), the
  grown-ups line after the first paragraph; NGSS MS-LS1-3 cited; tag "grade 5 science".
- Global names carry 521 (no clash with the other art on the page); the ride's body is `BW21`.
- Cuts that fell within 2 ms of a frame boundary moved 0.01 s later, so each cut lands on its own frame.

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `../kit/shot_check.js
. out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `node qa/face_cover_scan.js p5ep21ex 1 0-314.892`
(from explained2) -> `./run_render.sh` (60 fps) -> the checks; all of it then the upload: `bash rebuild_and_upload.sh`. `voice/` and `out/` are
links into /dev/shm/p5ep21ex/ (git-excluded), and so are the `audio`, `bg`, `spr` links.
**The container restarted at about 00:10 UTC 4 Dec** (after the first render, before the upload): /dev/shm was wiped, so the voice, timeline,
cues, mix, bubbles, census and render were all rebuilt from the repo with the steps above. The timeline moved by at most 0.02 s (END 314.901 ->
314.892); every check was re-run on the rebuild, and the chapters and the app's moments are unchanged.

## The visual review (before the render, and on the render)
Stills before the render (`probe.js` under the render lock; cleared from RAM after the review), viewed in rounds, then a second full pass every
2 s (158 frames, 4x4 sheets). Found and fixed before the render: Momo too far left in the first frame (moved right); the pick question running
into the score bar (smaller, moved); the trio overlapping by the screen (re-spaced); the charts too small with small type (bigger charts, axis
and label fonts 34-38); a second WHOOSH! word on the ride (the kit draws its own: removed); the lungs first tiny, then too low (placed at y 600,
x2.2); the team panels, the digestive icon and the join shot too small (enlarged); the easel's leg without a foot (a foot added); the fixed
card too small (enlarged); the flat / steep pupils too big and the heartbeat icons too small (resized); the see-through hill pupil's head cut
off at the top (the slope moved down); the payoff WIDE with Momo misplaced (the camera clamp handled in the world-to-screen helper) and Basil
behind the sound-word (moved); five sound-words or buddies partly out of frame on the first census (moved inside).
Then frames every 2 s from the final render and the cut sheets (two frames per cut), all looked at: see item 13.

## THE PRE-UPLOAD CHECKLIST
Evidence: RAM `/dev/shm/p5ep21ex/` (`v1/` every 2 s from the final video, sheets `grp_0..9`; `cuts/` two frames per cut, `cut_1..6`), `qa/`
(every check's output), the ffprobe line. Copied from the vault's `Reference/Explained-Checklist.md` (19 items) and filled before the upload.
All 19 PASS.

1. **Cold open: PASS.** 0:00 the foot of the steep hill path: Momo on a bench, paws on her wrist (a slow red pulse); WHY DOES YOUR HEART RACE
   AT PE? and THUMP... in frame 0; Momo "The hill path, please! Tired legs rest, so my heart slows right down. So relaxing!"; Pip "Momo, what
   are you doing?"; Basil "Relaxing? Up THAT hill?"; Pip "Um... same heart, same speed, surely?"; Heart (16.2 s) "... Let's investigate!"; her
   idea leads to the pick (card 3).
2. **The pick: PASS.** "Here's the big question."; a pupil walks on FLAT GROUND, then up a STEEP HILL; the pupil climbing with a heartbeat icon
   (HEART RATE?, HEART RATE pops); "On the hill, what happens to the heart rate?"; three numbered cards with pictures (1 THE SAME, 2 HIGHER,
   3 LOWER), the ring (6 s + bell, music at 10 %), LOCKED IN!, the four-face score bar; the buddies reveal after the viewer with a reason each
   (Pip 1 "It's the same heart.", Momo 3 "The legs get tired and rest!", Basil 2 "Uphill is harder work. Obviously."); the wrong idea rotates
   (EP20 Pip's tree; here Momo's tired legs).
3. **ZOOM IN! (move 1): PASS.** The wrist and stopwatch (HEART RATE, BEATS A MINUTE), the chest and breath counter (BREATHING RATE), the trio by
   the screen, ZOOM IN! onto the readings; one activity at a time, lit, red-traced, labelled: SITTING STILL 75 / 20, MARCHING 105 / 30, JUMPING
   140 / 45; the trend traced over both charts (VIGOROUS; MORE VIGOROUS: HIGHER).
4. **The ride (move 2): PASS.** Flow Rush SHRINK! and POP! back (`TRS = "flow"`, `TRT = "blood"`, the theme map's "plant and human systems"):
   into a blood vessel in the thigh; the drop rushing (Momo "Ooh! Everything is going so fast!"); NEEDS MORE: OXYGEN, DIGESTED FOOD; the lungs
   (PUFF-PUFF!, BREATHE FASTER); the heart (THUMP-THUMP!, ZOOM!, PUMPS FASTER, MORE QUICKLY); the deliveries at the muscle; POP! back to size.
   shot_rules moves 2; camera_motion_check RESULT: PASS (0 moving shots; 56 still shots, the largest travel in a still shot 30 px: single frames).
5. **Side by side: PASS.** SIDE BY SIDE: DIGESTIVE, RESPIRATORY, CIRCULATORY round the jumping pupil (WORKING AS A TEAM); each system big,
   red-traced and labelled as its key word pops (DIGESTED FOOD → INTO THE BLOOD; OXYGEN IN, CARBON DIOXIDE OUT; TO AND FROM EVERY PART);
   Momo's close-up; SKELETAL and MUSCULAR join (HELP YOU MOVE). Each shot on its own ground (cream, deep green, deep blue, plum, teal, gold).
6. **Spot the mistake: PASS.** Basil's MY NOTES easel with THREE statements, line 3 wrong (a different misconception from the cold open's);
   "One of these is wrong. Spot the mistake? Cross your arms!" and the ring (5 s + bell, music at 10 %); the red strike through "air" and the
   green "The heart beats faster to pump more blood to the muscles."; Basil shy through the ring and the fix (his talking painting on "Hmm.
   Blood, not air. Noted."); Pip reads the strip; YOU +1 only, the buddies nothing.
7. **The answer and the score: PASS.** Card 2 THE ANSWER ("Number two: it goes higher!"); FLAT GROUND | STEEP HILL, the heartbeat faster on the
   hill, red-traced (MORE VIGOROUS, NEEDS MORE OXYGEN AND DIGESTED FOOD); the see-through hill pupil (PUMPS FASTER, BLOOD DELIVERS MORE
   QUICKLY); YOU +1, Basil +1 (YOU 2 : Basil 1 on the bar); Momo "Ooh. Tired legs need more, not less. Got it."
8. **Say it with me: PASS.** Four P3 Mark Sentence cards, one sentence each (word for word as the script), "1 of 4" to "4 of 4", footer "Primary
   5 Science · Systems · Respiratory and Circulatory Systems: systems working together", each with its reader's own "Say it with me!": card 1
   **Pip** (1:39), card 2 **Basil** (2:24), card 3 **Momo** (3:04), card 4 **Momo** (4:19); never Heart; never back to back (each after its own
   scene: zoom, ride, side, answer); each intro over an earlier set.
9. **The key-word shelf: PASS.** Top right under the score pill; exactly the new spelling list 21 (HEART RATE, BREATHING RATE, VIGOROUS,
   DIGESTIVE SYSTEM, RESPIRATORY SYSTEM, CIRCULATORY SYSTEM), popping in the order first said, each with the chime, landing on the shelf before
   the next cut; no pop over a face (face_cover_scan "no face covered"), none in the shelf corner; the read-along reads the same order.
10. **The close: PASS.** The payoff opens on a short WIDE at the top of the hill (4:27, THUMP-THUMP-THUMP!), then the MEDIUM "So THAT's how! Up
   the hill, my heart rate went higher, not lower. Phew!" (Momo, the cold-open buddy, gets it right; HEART RATE: HIGHER); "Tell someone at
   home!" (4:35); the read-along (six, each pill lit as it is read, in three shots); "Now you know!" held about 2 s before the like and
   subscribe beat for grown-ups.
11. **Thumbnail: PASS.** Momo (momo_v2_surprised: her plain surprised painting, no items) big; a saturated BRIGHT EMERALD GREEN burst;
   AFTER / PE? (question words, never the answer: no FAST, HIGHER or RACE); a running shoe on a school running track and a big ?; chip P5.
   The video before it in both playlists (sCYKA1nptTE, P5 EP20) is Pip on hot magenta pink: buddy and colour differ. `thumb_buddy.jpg`
   (1280x720, THUMBNAIL_V2 style, `../thumb_p4ex.js` entry `p5ep21ex`); first render had AFTER clipped at the top edge, words re-placed and
   re-rendered, checked.
12. **No items: PASS.** Stills and sheets: Momo plain, Pip without goggles, Basil plain, only the teacher's paintings (shot_rules: every Basil
   draw from basil_*); Momo's pulse is drawn only on her sitting (talking) painting; no broken or cut-off parts on any buddy shot (shot_rules
   0 crops). **A buddy never speaks without a moving mouth: PASS** (shot_rules on the census and on the video, 1076 speaking samples).
13. **Shots and timing: PASS.** shot_rules ALL RULES PASS on the census (`qa/shot_rules_census.txt`: 70 shots, 0 cuts inside lines, 0 cropped
   faces / bubbles / sound-words, longest shot 9.43 s, 2 moves) and on the video (`qa/shot_rules_video.txt`: ALL RULES PASS); every line under
   8 s (longest 6.22 s, o001); hold_check longest 9.50 s (198.25-207.75, the easel close), 0 over 10 s (`qa/hold_check.txt`); face_cover_scan
   "no face covered" (`qa/face_cover_scan.txt`); sound-words inside the frame; consecutive shots differ; no empty shot. **Render 1 failed
   hold_check** (152.50-170.75, 18.2 s: the side-by-side team, digestive and respiratory shots were all pale grounds, so the cuts changed too
   little of the picture); the digestive and respiratory shots got deep green and deep blue grounds (`s3.js`), a test clip of 150-174 s passed
   (longest 7.0 s), and render 2 (the final) passes every check.
14. **The file: PASS.** ffprobe `1920,1080,60/1,18894` (314.90 s); -16.1 LUFS, true peak -3.7 dBTP (ebur128 peak=true), 0 decode errors
   (`qa/finish.txt`, `qa/loudness.txt`). The mix (`qa/mix_check.txt`): **0 NaN samples** (0 inf), quietest second -29.7 dB, none below -40 dB
   (music under the whole episode), peak 0.66; 166 sound events, 0 value-taking cues without a value. **Countdown music at 10 %:** ring 1
   (39.81-45.81 s) music bus -43.5 dB (x0.10), ticks + bell -22.0 dB; ring 2 (212.62-217.62 s) -43.6 dB (x0.10), ticks + bell -21.4 dB
   (`qa/ring_music.txt`).
15. **Science: PASS.** Heart rate is how many times the heart beats in a minute, breathing rate how many breaths in a minute; the more vigorous
   an activity, the higher both (about 75 / 105 / 140 beats and 20 / 30 / 45 breaths a minute for sitting, marching, jumping); the working
   muscles need more oxygen and digested food, so we breathe faster (more oxygen in, more carbon dioxide out) and the heart pumps faster, so
   the blood delivers them more quickly; the digestive, respiratory and circulatory systems work together (skeletal and muscular help us
   move); the heart pumps blood, not air. P5 vocabulary: none of particles, molecules, atoms, xylem, phloem, stomata, artery, vein, capillary,
   alveoli, photosynthesis or energy on screen, in the speech, the description or the tags; the four card sentences word for word.
16. **Spelling list: PASS.** Six words, all the real key words; digestive system (P4's pair), respiratory system (the old P5 no. 16's) and
   circulatory system (EP19's pair) reuse existing pairs and clips; `add_spell_clips.py` linted the pairs clean and recorded the 6 missing lines
   of heart rate, breathing rate and vigorous with `--check 6` (VERDICT: the recipe reproduces Heart's spelling voice; spell.pack 19,281,255 ->
   19,345,972 bytes, 1159 clips); each sentence holds its word once and no other form of it.
17. **Title: PASS.** "Systems Working Together: Heart Rate, Breathing Rate | Why Does Your Heart Race at PE? | P5 EP21" (96 characters).
18. **Upload: PASS (as configured).** A NEW upload, Made for Kids; SCHEDULED: `publishAt` 2026-12-19T01:30:00Z, `--check` prints "private until 2026-12-19T01:30:00Z" and positions 28 and 139; no EP21
   copy on the channel (read-only before the upload: the newest 50 uploads, both playlists and explained_uploaded.json, `qa/playlists_read.txt`;
   exactly one EP18, YOfStnn1MbY); the playlists read: PLNNQRWTNOoB8 (28 items, sCYKA1nptTE last at 27) and PLPfEuT7l4KjI (139 items,
   sCYKA1nptTE last at 138); 'after' sCYKA1nptTE in both (`qa/upload_check.txt`); chapters in the description (8, each at least 10 s, timed
   from the built timeline: 0:00, 0:24, 1:03, 1:48, 2:33, 3:14, 3:55, 4:28), the grown-ups line after the first paragraph; no banned word in
   the description or tags; NGSS MS-LS1-3 cited; tag "grade 5 science".
19. **App: PASS (the entry's url is set after the upload, with the new id).** TheOneApp branch `p5-21-systems-together-explained`, STACKED on
   EP20's `p5-20-transport-plants-humans-explained` (PR #336): a NEW `no: 21` entry right after no. 20 on the 'Respiratory System' shelf (no
   `was`, never an 'NB' entry), nine moments (each 64 characters or fewer, none with "not", "no", "never" or "mistake"), and spelling list 21
   = the six key words right after list 20, with Heart's clips for the three new pairs; npm test: only 208 / 642 / 645 fail; **PR #337** OPEN
   and NOT merged here (the brief: it merges after #336, on 19 Dec); the website never deployed.

## Result
5:15 (314.90 s, 1920x1080, **60 fps**, 18894 frames), 70 staged shots, 2 camera moves, two renders after the restart (the second is the
upload). Uploaded 4 Dec as **syivgYPHQvc** (https://youtu.be/syivgYPHQvc), **SCHEDULED**: read back after the upload (`qa/readback.txt`):
privacyStatus private, publishAt **2026-12-19T01:30:00Z** (public then; EP20 goes public 2026-12-18T01:30Z), madeForKids true, category 27;
the buddy thumbnail set (Momo, bright emerald green, AFTER PE?, a running shoe on a school running track, chip P5); title 96 characters.
Playlists (`--check` first, then read back): PLNNQRWTNOoB8 "TheOneApp, Explained · Primary 5" at position **28** (29 items) and
PLPfEuT7l4KjI "TheOneApp, Explained" at position **139** (140 items) (0-based), both right after the new P5 EP20 sCYKA1nptTE (27 / 138), at the
end, once each; no other video moved. Chapters in the description (0:00, 0:24, 1:03, 1:48, 2:33, 3:14, 3:55, 4:28);
`apply_chapters.py --only syivgYPHQvc`: 0 of 0 would change, so no `--apply` (`qa/apply_chapters.txt`).
TheOneApp **PR #337** (https://github.com/shirtpapasg/TheOneApp/pull/337), branch `p5-21-systems-together-explained` STACKED on #336
(`p5-20-transport-plants-humans-explained`, its history untouched): 9d1a618 (a new no. 21 entry right after no. 20 on the Respiratory System
shelf; nine moments; spelling list 21, six pairs, 6 new Heart clips appended to spell.pack, 19,281,255 -> 19,345,972 bytes, 1159 clips) and a
second commit with the link to syivgYPHQvc. npm test 654: 651 pass; only 208 / 642 / 645 fail. OPEN, not merged here (merge after #336, on
19 Dec). The shared checkout left clean, detached at 1dc5ebe as found; the lock released only after. The website never deployed.
The final mp4 stays in RAM: `/dev/shm/p5ep21ex/p5ep21_ex.mp4`.
