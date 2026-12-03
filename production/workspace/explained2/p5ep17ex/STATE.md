# P5 EP17 "Inhaled and Exhaled Air: Limewater, Carbon Dioxide | What's in the Air You Breathe Out? | P5 EP17": the NEW TheOneApp, Explained episode for P5 EP17. STATE (3 Dec 2026)
Built line for line from the vault script `Plans/videos/P5-new/p5_ep17_explained_script.md` (v6) on the template `../p5ep16ex/` (copied; never
edited p4ep* or other p5ep*). The teacher (30 Nov): "i need a full replacement of all the primary 5 and 6 videos"; (1 Dec) "all the primary 5
videos will be put scheduled. One day upload 1 video from episode 3 onwards". Built with the 1 Dec rules (the 10 % countdown music, the card
readers, three MY NOTES statements), the 3 Dec rules (a buddy never speaks without a moving mouth; every speech bubble starts with a capital
letter; every insert on its own ground) and the 30 Nov app slot rule. **Status: see "Result" at the end.**
There is NO old P5 video on this topic (no old no. 17): nothing old is touched, no `replaces` / `retire_old` in `upload_ex.json`; the app gets a
new `no: 17` entry (no `was`) right after no. 16 on the 'Respiratory System' shelf.
Shared files used, not changed: `../transitions.js` (style **"flow"** = Flow Rush, tint **"water"**), `../subscribe_end.js`, `../qa/*`, `../kit/*`.
Shared file changed (backward compatible): `../thumb_p4ex.js` (a new `p5ep17ex` entry only). In this folder only: `lib.js` `say()` capitalises
the first letter of each bubble page (the 3 Dec bubble rule; the episode's own copy).
The places and props: new code art in `p5e17art.js` (every name ends in 517), loaded after `p5e16art.js` (it reuses EP16's head in profile
`head516`): the void-deck birthday party (`party517`: bunting, HAPPY BIRTHDAY!, the cake table, the letterboxes, bicycles), party balloons
(`balloon517`, a bunch tied to a weight, a half-blown one; Basil holds one in his sitting painting, `heldBalloon517`), the cool window pane on a
stand with its breath fog (`fogPatch517`: tiny droplets only; water vapour never drawn), test tubes of limewater in a rack (clear until the
test; milky white = cloudy after it), a pupil's hand with a straw (BLOW OUT ONLY), a squeeze pump for room air, two hand mirrors (one fogged), an
MRT window with fog, the 100-square and 6-square gas grids, the card pictures (`cardPic517`) and Momo's easel (`easelM517`, three statements,
line 3 wrong). No logos anywhere.

## THE COLD OPEN AND THE PAYOFF
- **Basil's action:** frame 0: the party; Basil big with a red balloon he has just blown up, the bunch behind him, WHAT'S IN THE AIR YOU BREATHE
  OUT? and WHOOOSH! in frame 0. Basil: "Balloons full of extra oxygen. The lungs make extra. Obviously."; Momo: "Basil, what are you doing?";
  Pip: "Um... I thought we used up all the oxygen. None left?"; Momo: "Hmm. Two very different ideas."; Heart (17.5 s): "Hello, I'm Heart!
  Hmm... what's in the air you breathe out? Let's investigate!". No key word is said in the cold open.
- **The payoff:** a short WIDE at the party (4:00; Basil ties the balloon to the bunch and presses on a tag, STICK!: EXHALED AIR · LESS OXYGEN ·
  MORE CARBON DIOXIDE), then the MEDIUM by the tagged bunch: Basil "So THAT's how! My balloons hold exhaled air: less oxygen, more carbon dioxide!".
- **The spot the mistake is a different misconception** (cold open: the lungs make extra oxygen; Momo's notes: exhaled air has less nitrogen).
  Basil (the cold-open buddy) picks his wrong idea (card 3, more than we breathe in); Pip 1 (none at all); Momo 2 (right). Score YOU +1 and Momo
  +1 for card 2.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged): in the lock-in ring (43.45 -> bell 49.45 s) and the arms-crossed ring
  (178.31 -> bell 183.31 s) the beds go to x0.1, the ticks and the bell stay at full level, the music returns after the bell. Measured
  (`qa/ring_music.txt`): ring 1 music bus -43.2 dB (would be -23.2 dB at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB; ring 2 music bus
  -43.6 dB (would be -23.6 dB: x0.10), ticks + bell -21.4 dB. Every sound cue that takes a value has one (184 events, 0 without).
- **Card readers = the buddy who learnt it:** card 1 ("Limewater turns cloudy.") **Basil** (2:34, right after his "So exhaled air has more carbon
  dioxide. Noted." at the side by side); card 2 ("Exhaled air contains nitrogen, oxygen, carbon dioxide and water vapour.") **Pip** (3:50, right
  after "Um... so I do breathe out some oxygen. Phew.": he thought none was left). Each with the reader's own "Say it with me!". Never Heart, never
  two cards back to back.
- **MY NOTES with three statements**, one wrong, on **line 3** (EP15 line 3, EP16 line 2): 1 "Exhaled air has more water vapour than inhaled
  air." (correct), 2 "Limewater turns cloudy with carbon dioxide." (correct), 3 "Exhaled air has less nitrogen than inhaled air." (the mistake:
  "less nitrogen than" struck in red, the green rewrite "The amount of nitrogen stays the same."; Heart: "The nitrogen stays the same! It is the
  other gases that change."). Momo reads all three (her notes; each line lights as she reads it) and is shy through the ring and the fix
  (keepPose only while silent; her talking painting on "Oops! The nitrogen stays put."). Basil reads the cream MARK SENTENCE strip ("Besides
  nitrogen, there are different amounts of gases in inhaled and exhaled air.").
- **A buddy never speaks without a moving mouth:** no keepPose on any speaking buddy; Basil holding the balloon stays in his sitting (talking)
  painting with noreact; `qa/shot_rules.py` "(+) a buddy never speaks without a moving mouth": ok on the census and on the video.
- **Every speech bubble starts with a capital letter** (`lib.js` `say()`: each page's first letter upper-cased; checked on the stills).

## Other build decisions
- P5 science vocabulary: never particles or molecules; water vapour is never drawn (the breath is a dotted path with a chip WATER VAPOUR: CANNOT
  BE SEEN; only the condensed tiny droplets are drawn); limewater stays clear until the test and turns milky white ("cloudy", the script's and the
  spelling list's word; the brief's "chalky (milky)" is the same look); blood always red; nose, windpipe and lungs only. Nothing gives the answer
  away before the reveal: the oxygen amounts (21 / 16 in 100) appear only in the answer. The upload description and tags hold none of the banned
  words; the only standard cited is NGSS MS-LS1-3.
- The ZOOM IN! (move 1, from the party wide onto the fogged pane): the fog close (TINY WATER DROPLETS, LOSES HEAT, COOLER GLASS, CONDENSED; WATER
  VAPOUR pops), Pip's close-up "Um... so my breath has water vapour in it?", the limewater tube (A CLEAR LIQUID, FOR TESTING ONLY; LIMEWATER,
  CLOUDY, CARBON DIOXIDE pop), the straw (BLOW GENTLY, BLOW OUT ONLY, BLUB-BLUB!), the tube turned cloudy (CLOUDY, CARBON DIOXIDE, IN EXHALED AIR).
  Each insert on its own ground (cream | violet | pale | orange | navy).
- The ride (Flow Rush, tint water, move 2): SHRINK! into the model head's nostril, in through the nose and down the windpipe (Momo), the lungs
  with one tiny red blood vessel (SOME OF THE OXYGEN INTO THE BLOOD; CARBON DIOXIDE OUT OF THE BLOOD, INTO THE AIR: streams with arrows, never
  dots), Basil and Pip in the spongy lung ("Busy in here. Very busy."), up and out (FWOOSH!: MORE CARBON DIOXIDE, MORE WATER VAPOUR), outside the
  nose (Pip "Um... bye, breath! Time to go!"), POP! back.
- The side by side: two tubes for the same time, BREATH (straw) | ROOM AIR (pump, PSSHH!): CLOUDY | ALMOST CLEAR; Basil's close-up "So exhaled
  air has more carbon dioxide. Noted."; two cool mirrors NO BREATH | BREATH (FOGS UP); the fogged mirror close (TINY WATER DROPLETS, MORE WATER
  VAPOUR THAN THE AIR AROUND IT).
- The answer: card 2 THE ANSWER; the two 100-square grids (OXYGEN: ABOUT 21 IN 100 | ABOUT 16 IN 100; NITROGEN: 78 | 78); the carbon dioxide
  close (ABOUT 0.04 IN 100 | ABOUT 4.4 IN 100, GOES UP); the MRT window fog (THE FOG: TINY WATER DROPLETS, WATER VAPOUR IN YOUR BREATH); YOU +1,
  Momo +1; Pip's close-up; card 2.
- The shelf is EXACTLY the new P5 spelling list 17 (INHALED AIR, EXHALED AIR, WATER VAPOUR, LIMEWATER, CLOUDY, CARBON DIOXIDE) in the order
  first said; pops never over a face and never in the shelf corner; the read-along reads the same order in three shots (each under 10 s).
- No line over 8 s (longest 6.35 s, z102).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `../kit/shot_check.js
. out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `node qa/face_cover_scan.js p5ep17ex 1 0-286.744`
(from explained2) -> `./run_render.sh` (60 fps) -> the checks; all of it then the upload: `bash rebuild_and_upload.sh`. `voice/` and `out/` are
links into /dev/shm/p5ep17ex/ (git-excluded), and so are the `audio`, `bg`, `spr` links.

## The visual review (before the render, and on the render)
Stills every 2 s before the render (`probe.js` under the render lock; cleared from RAM after the review), viewed in rounds, then frames every
2 s from the final video (`/dev/shm/p5ep17ex/v1/`, 143 frames, sheets `grp_01..09`) and the six cut sheets (`/dev/shm/p5ep17ex/cut_1..6`, 63
cuts). Found and fixed before the render: BLUB-BLUB! at the frame edge (shot_rules iii; moved in); the IN chip under the INHALED AIR pop; the
fogged pane over the banner and in the shelf corner; the balloon bunch over the shelf; a leader line over the vessel chip; bubbles starting
lower-case ("um...": `say()` now capitalises); the fog invisible on the mirrors and the MRT window (a darker mirror, a stronger fog); the card
footer overflowing (the cards widened); the grids dimming the nitrogen; the payoff MEDIUM's bunch in the shelf corner (redrawn: the bunch at the
left, no chips); the Pip close-up panel and the magnifier in the shelf corner; the WATER VAPOUR: CANNOT BE SEEN chip over the heat lines. **One
render** (18:45): the frames and the cut sheets match the reviewed stills; every buddy line with a moving mouth; no new fault.

## THE PRE-UPLOAD CHECKLIST
Evidence: RAM `/dev/shm/p5ep17ex/` (`v1/` every 2 s from the final video, sheets `grp_*`; `cut_*` two frames per cut), `qa/` (every check's
output), the ffprobe line. Copied from the vault's `Reference/Explained-Checklist.md` (19 items) and filled before the upload. All 19 PASS.

1. **Cold open: PASS.** 0:00 the void-deck party: Basil with the balloon he just blew up, WHOOOSH!; WHAT'S IN THE AIR YOU BREATHE OUT? in frame 0;
   "Balloons full of extra oxygen. The lungs make extra. Obviously."; Momo "Basil, what are you doing?"; Pip "Um... I thought we used up all the
   oxygen. None left?"; Momo "Hmm. Two very different ideas."; Heart (17.5 s) "... Let's investigate!"; his mistake leads to the pick (card 3).
2. **The pick: PASS.** THE BIG QUESTION: the head in profile, IN (INHALED AIR pops) and OUT (EXHALED AIR pops), "Is there any oxygen in exhaled
   air?"; three numbered cards with pictures (1 NONE AT ALL, 2 YES, BUT LESS, 3 YES, AND MORE), the ring (6 s + bell, music at 10 %), LOCK IT IN!,
   the four-face score bar; the buddies reveal after the viewer with a reason each (Pip 1 "We use it all up?", Basil 3 "The lungs make extra.
   Obviously.", Momo 2 "The body keeps some of it!"); the wrong idea rotates (EP16 Basil's jar; here Basil's own cold open, Pip's too).
3. **ZOOM IN! (move 1): PASS.** From the party wide onto the fogged pane; one part at a time, lit, red-traced, labelled: the droplets, the heat
   lost to the cooler glass, condensed; then the limewater, the straw, the cloudy tube.
4. **The ride (move 2): PASS.** Flow Rush SHRINK! and POP! back (`TRS = "flow"`, `TRT = "water"`): nose, windpipe, the lungs and one red blood
   vessel (oxygen in, carbon dioxide out: streams and arrows, never dots), the spongy lung, FWOOSH! out, outside the nose. shot_rules moves 2;
   camera_motion_check RESULT: PASS (0 moving shots; 90 still shots, the largest travel in a still shot 46 px: single frames).
5. **Side by side: PASS.** BREATH | ROOM AIR in limewater for the same time (CLOUDY | ALMOST CLEAR, red-traced); NO BREATH | BREATH mirrors (FOGS
   UP); the fogged mirror close. Each shot on its own ground (pale, navy, plum, teal, cream).
6. **Spot the mistake: PASS.** Momo's MY NOTES easel with THREE statements, line 3 wrong (a different misconception from the cold open's);
   "One of these is wrong. Spot the mistake? Cross your arms!" and the ring (5 s + bell, music at 10 %); the red strike through "less nitrogen
   than" and the green "The amount of nitrogen stays the same."; Momo shy through the ring and the fix (her talking painting on "Oops! The
   nitrogen stays put."); Basil reads the strip; YOU +1 only, the buddies nothing.
7. **The answer and the score: PASS.** Card 2 THE ANSWER ("Number two: yes, but less than we breathe in!"); the grids 21 | 16 IN 100 oxygen,
   nitrogen 78 | 78; carbon dioxide ABOUT 0.04 | 4.4 IN 100, GOES UP; the fog = water vapour in your breath; YOU +1, Momo +1; Pip "Um... so I do
   breathe out some oxygen. Phew."
8. **Say it with me: PASS.** Two P3 Mark Sentence cards, one sentence each (word for word as the script), "1 of 2" and "2 of 2", footer "Primary 5
   Science · Systems · Respiratory and Circulatory Systems: inhaled and exhaled air", each with its reader's own "Say it with me!": card 1
   **Basil** (2:34), card 2 **Pip** (3:50); never Heart, never back to back; each intro over an earlier set (the tubes rack; the grids), never the
   shot just before.
9. **The key-word shelf: PASS.** Top right under the score pill; exactly the new spelling list 17 (INHALED AIR, EXHALED AIR, WATER VAPOUR,
   LIMEWATER, CLOUDY, CARBON DIOXIDE), popping in the order first said, each with the chime, held 2.0 s and landing before the next cut; no pop
   over a face (face_cover_scan "no face covered"), none in the shelf corner; labels never under their own pop.
10. **The close: PASS.** The payoff opens on a short WIDE (4:00, STICK!), then the medium "So THAT's how! My balloons hold exhaled air: less
   oxygen, more carbon dioxide!"; "Tell someone at home!" (4:09); the read-along (six, each pill lit as it is read, in three shots); "Now you
   know!" held about 2 s before the like and subscribe beat for grown-ups.
11. **Thumbnail: PASS.** Pip (his plain surprised painting, no goggles) big at the left; a saturated VIOLET burst; WHAT'S / IN IT? (a question,
   never the answer); a half-blown red balloon under party bunting and a big ?; chip P5. The video before it in both playlists (ArU3N4RM46E, P5
   EP16) is Basil on coral red: buddy and colour differ. `thumb_buddy.jpg` (THUMBNAIL_V2 style, `../thumb_p4ex.js`).
12. **No items: PASS.** `noitems.js`; stills and sheets: Momo plain, Pip without goggles, Basil plain, only the teacher's paintings (shot_rules:
   every Basil draw from basil_*); the balloon is held only in Basil's sitting (talking) painting; no broken or cut-off parts on any buddy shot
   (shot_rules 0 crops). **A buddy never speaks without a moving mouth: PASS** (shot_rules on the census and on the video).
13. **Shots and timing: PASS.** shot_rules ALL RULES PASS on the census (`qa/shot_rules_census.txt`: 64 shots, 0 cuts inside lines, 0 cropped
   faces / bubbles / sound-words, longest shot 9.03 s, 2 moves) and on the video (`qa/shot_rules_video.txt`: ALL RULES PASS); every line under 8 s
   (longest 6.35 s); hold_check longest 8.00 s (71.25-79.25, the fog close), 0 over 10 s (`qa/hold_check.txt`); face_cover_scan "no face
   covered" (`qa/face_cover_scan.txt`); sound-words inside the frame; speech bubbles never over labels; consecutive shots differ; no empty shot.
14. **The file: PASS.** ffprobe `1920,1080,60/1,17205` (286.75 s); -16.1 LUFS, true peak -3.8 dBTP (ebur128 peak=true), 0 decode errors
   (`qa/finish.txt`). The mix (`qa/mix_check.txt`): **0 NaN samples** (0 inf), quietest second -30.1 dB, none below -40 dB (music under the whole
   episode), peak 0.66; 184 sound events, 0 value-taking cues without a value. **Countdown music at 10 %:** ring 1 (43.45-49.45 s) music bus
   -43.2 dB (x0.10), ticks + bell -22.0 dB; ring 2 (178.31-183.31 s) -43.6 dB (x0.10), ticks + bell -21.4 dB (`qa/ring_music.txt`).
15. **Science: PASS.** Inhaled and exhaled air are both mixtures of gases; exhaled air has less oxygen (about 16 in 100, still some) than inhaled
   air (about 21 in 100), more carbon dioxide (about 4 in 100) and more water vapour; the nitrogen stays about the same (78 | 78); carbon dioxide
   turns clear limewater cloudy (milky), and breath turns it cloudy while pumped room air leaves it almost clear; breath on a cool mirror forms
   tiny water droplets. P5 vocabulary: no particles, no molecules; water vapour never drawn; blood red; the two card sentences word for word.
16. **Spelling list: PASS.** Six words, all the real key words (inhaled air, exhaled air, water vapour, limewater, cloudy, carbon dioxide); water
   vapour and carbon dioxide are the old no. 16 pairs (clips exist); the four NEEDS CLIP pairs (inhaled air, exhaled air, limewater, cloudy) linted
   clean with `add_spell_clips.py --dry-run` (8 lines to record) and recorded with `--check 6` (VERDICT: the recipe reproduces Heart's spelling
   voice); each sentence holds its word once and no other form of it.
17. **Title: PASS.** "Inhaled and Exhaled Air: Limewater, Carbon Dioxide | What's in the Air You Breathe Out? | P5 EP17" (97 characters).
18. **Upload: PASS (as configured).** A NEW upload, Made for Kids; SCHEDULED: `publishAt` 2026-12-15T01:30:00Z, private until then; no EP17 copy on
   the channel (read-only: the newest 50 uploads, both playlists and explained_uploaded.json, `qa/playlists_read.txt`); the playlists read 3 Dec:
   PLNNQRWTNOoB8 (24 items, ArU3N4RM46E last at 23) and PLPfEuT7l4KjI (135 items, ArU3N4RM46E last at 134); 'after' ArU3N4RM46E in both;
   `--check` (`qa/upload_check.txt`); chapters in the description (8, each at least 10 s, re-timed from the built timeline), the grown-ups line
   after the first paragraph; no banned word in the description or tags; only MS-LS1-3 cited.
19. **App: PASS (the entry is written after the upload, with the new id).** TheOneApp branch `p5-17-respiratory-exhaled-explained`, STACKED on
   EP16's `p5-16-respiratory-air-explained` (PR #332): a NEW `no: 17` entry right after no. 16 on the 'Respiratory System' shelf (no `was`, never
   an 'NB' entry), and spelling list 17 = the six key words right after list 16, with Heart's clips for the four new pairs; npm test: only 208 /
   642 / 645 may fail; the PR is opened after the upload, never merged here (merged after #332, on 15 Dec); the website never deployed.

## Result
4:47 (286.75 s, 1920x1080, **60 fps**, 17205 frames), 64 staged shots, 2 camera moves, one render. Uploaded as **1q5LMMAw6Ug**
(https://youtu.be/1q5LMMAw6Ug), **SCHEDULED**: read back after the upload (`qa/readback.txt`): privacyStatus private, publishAt
**2026-12-15T01:30:00Z** (public then; EP16 goes public 2026-12-14T01:30Z), madeForKids true; the buddy thumbnail set (Pip, violet, WHAT'S IN
IT?, chip P5). Playlists (`--check` first, then read back): PLNNQRWTNOoB8 "TheOneApp, Explained · Primary 5" at position **24** (25 items)
and PLPfEuT7l4KjI "TheOneApp, Explained" at position **135** (136 items) (0-based), both right after the new P5 EP16 ArU3N4RM46E (23 / 134), at
the end, once each; no other video moved. Chapters in the description (0:00, 0:24, 1:06, 1:42, 2:12, 2:41, 3:21, 4:01);
`apply_chapters.py --only 1q5LMMAw6Ug`: 0 of 0 would change, so no `--apply`.
TheOneApp **PR #333** (https://github.com/shirtpapasg/TheOneApp/pull/333), branch `p5-17-respiratory-exhaled-explained` STACKED on #332
(`p5-16-respiratory-air-explained`, its history untouched): one commit 10a3211, a new no. 17 entry right after no. 16 on the Respiratory System
shelf (the P5 shelves read Reproduction 1-8 | Water 9-13 | Plant Transport System 14, 15 | Respiratory System 16, 17; ten moments, keys
O.respCirc, CH.respCirc, M-26, M-27, mix:respcirc:56/58/59, lab:p5-4-1, lab:p5-4-2b) and spelling list 17 (six pairs; 8 new Heart clips appended
to spell.pack, 18,938,588 -> 19,029,804 bytes, 1133 clips). npm test 654: 651 pass; only 208 / 642 / 645 fail (616 passes). OPEN, not merged
here (merge after #332, on 15 Dec). The shared checkout left clean, detached at 1dc5ebe as found; the lock released only after. The final mp4
stays in RAM: `/dev/shm/p5ep17ex/p5ep17_ex.mp4`.
