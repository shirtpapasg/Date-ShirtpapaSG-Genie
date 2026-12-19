# P5 EP20 "Transport in Plants and Humans: Separate Tubes, a Pump | Does a Tree Need a Heart? | P5 EP20": the NEW TheOneApp, Explained episode for P5 EP20. STATE (3 Dec 2026)

## v2 SOCRATIC REWRITE (19 Dec 2026): read this first

The teacher's rule: every scientific concept is worked out by the buddies in a 2-3 way exchange (a guess, the guess tested against something
they see, then a buddy says the idea); Heart only asks, points and names the textbook word afterwards. Same method as P5 EP19 v2.
The script is `SCRIPT_v2_socratic.md`; the lines live in `script.py` (v1 kept as `script_v1.py`; the scene names are unchanged; no line or
key-word mark removed, 59 lines added). Everything below this section describes v1 (3 Dec) and still holds for the format.

- Length 8:40.6 (520.55 s, 31,233 frames at 60 fps; v1 was about 4:30). Under 9:30, so none of the optional cuts was used. Loudness -16.1 LUFS, true peak
  -3.5 dBTP, full decode 0 errors; srt 229 cues, 0 overlaps (`out/finish.log`).
- Output folder: `/home/user/render_store/p5ep20ex_fix` (`/dev/shm/p5ep20ex_fix` links to it): `p5ep20_ex.mp4`, `p5ep20_ex.srt`,
  `p5ep20_thumb.jpg` (= `thumb_buddy.jpg`, made again with `../thumb_p4ex.js p5ep20ex`, unchanged entry). `voice/` and `out/` here are
  symlinks into it (never committed). All voices made again with `make_voice.py` (EP19's v2 version plus the EP20 aligner words).
- Upload entry: `production/youtube/fixed_uploads/p5ep20ex.json`, publishAt 2026-12-23T00:00:00Z, both playlists after the EP19 v2 upload
  iPRVHF438gw. **v1 WAS uploaded once**: sCYKA1nptTE (scheduled 2026-12-21, in `youtube/paused_2026-12-12.json`, not in
  `explained_uploaded.json`). The new entry does not touch it; the teacher decides what happens to it. The build uploads nothing.
- Shots: `s1.js` carries EP19's v2 helpers (`act`, `chipS`, `host`, `cuWith`, `roundPanel` with a `data-obst` rect) and the picture helpers
  (`treePic`, `bodyPic`, `twigPic`, `heartPic`, `vesPic`); the pick, `s2.js` zoom and ride, and the side, spot and answer parts of `s3.js`
  rewritten so every buddy line shows that buddy talking with a round picture of what they notice, or as a talking host beside an insert.
  110 shots, 2 moves, longest 9.18 s (shot_rules ALL PASS; face-cover scan: no face covered).
- Sound: `sound_cues.js` re-cued: a "hmm" after each of 9 guesses, a bell-ting near the end of each of 32 aha lines, a tagpop per new chip;
  the branching whoosh moved to the new branching cut (after r105b).
- Fixed from the pre-render contact sheets and checks: Basil out of frame at the end of his z102c close-up (cx) and as the map host (x);
  the two ride two-shots in a row (now Pip's r104 is a close-up on the drop, the rider tag moved off his arm); Pip's n104 bubble over the
  easel's MY NOTES (easel moved right and smaller, a `data-obst` rect so the bubble sits above Pip).
- Fixed after the first render (hold_check found 3 holds over 10 s: 48-60 s, 101-117 s, 338-352 s, each a run of inserts with the same
  layout): Basil's l102g, Pip's z101d and Pip's s105d are now close-ups with a round `bothPic` (the tembusu and the body side by side).
  Only the 5 chunks touched were re-rendered (c_002700, c_003000, c_006300, c_020400, c_020700). Then hold_check longest 9.25 s, 0 over
  10 s (`out/hold_check.txt`); contact sheets every 2 s from the final video (`/dev/shm/p5ep20ex_fix/v1/grp_*`), all scenes looked at.
- Rebuild: `make_voice.py` (heart-tts venv), `build_tl.py 1`, `node dump_cues.js 1`, `node song.js 1`, `node ../kit/bubble_layout.js . 1`
  + `python3 fixbub.py`, `../kit/shot_check.js . out/shot_census.json .1` + `../qa/shot_rules.py . out/shot_census.json --basil-set basil_`,
  `node qa/face_cover_scan.js p5ep20ex 1 0-520.6` (from explained2/), then `./run_render.sh` (keeps the 5 s chunks after the join now, so
  single chunks can be re-rendered: delete them and run `render.js 1` again, then `finish.sh 1`).

Built line for line from the vault script `Plans/videos/P5-new/p5_ep20_explained_script.md` (v6) on the template `../p5ep19ex/` (copied; never
edited p4ep* or other p5ep*). The teacher (1 Dec): "all the primary 5 videos will be put scheduled. One day upload 1 video from episode 3
onwards". Built with the 1 Dec rules (the 10 % countdown music, the card readers, three MY NOTES statements), the 3 Dec rules (a buddy never
speaks without a moving mouth; every speech bubble starts with a capital letter; every insert on its own ground) and the 30 Nov app slot rule.
**Status: see "Result" at the end.**
There is NO old P5 video on this topic (no old no. 20): nothing old is touched, no `replaces` / `retire_old` in `upload_ex.json`; the app gets a
new `no: 20` entry (no `was`) right after no. 19 on the 'Respiratory System' shelf.
Shared files used, not changed: `../transitions.js` (style **"flow"** = Flow Rush, tint **"blood"**), `../subscribe_end.js`, `../qa/*`, `../kit/*`.
Shared file changed (backward compatible): `../thumb_p4ex.js` (a new `p5ep20ex` entry only).
The places and props: new code art in `p5e20art.js` (every name ends in 520), loaded after `p5e19art.js`: the park connector with a tall
tembusu (`BG.park520`, `TREE520`, `tembusu520`; the background joggers drawn only in the cold-open wide, `window.JOGON520`), Pip's toy
stethoscope (`steth520`, held in his sitting painting: `heldSteth520`; alone on the thumbnail: `stethAlone520`), the potted sapling and the twig
cut across with blue water-carrying and orange food-carrying tubes (`sapling520`, `twigCut520`), the wrist with one blood vessel lit then cut
away (`wrist520`, `bvCross520`), the branching blood vessels and the small YOU ARE HERE map for the ride (`branch520`, `miniMap520`), the card
pictures (`cardPic520`: a tree and a person with PUMP / NO PUMP tags) and Momo's easel (`easelM520`, three statements, line 2 wrong). EP19's
body outline, heart, drop of blood and labelled riders (`body519`, `heart519`, `drop519`, `riders519`, `tag519`) are reused. No logos anywhere.
P5 words only: water-carrying tubes and food-carrying tubes, blood vessels; never the secondary-school names; the substances are words on chips
and riders, never dots; how water rises up a tall tree is never shown or named (the script's "it is learnt in later years" only).

## THE COLD OPEN AND THE PAYOFF
- **Pip's action:** frame 0: a park connector by day; Pip (his sitting painting, noreact) big at the trunk of a tall tembusu, pressing a toy
  stethoscope to the bark; DOES A TREE / NEED A HEART? and SHHH! in frame 0. Pip: "Shh! Water has to get up this tall tree somehow. I'm listening
  for its pump!" (PUMP pops, the first time the key word is said); Momo: "Pip, what are you doing?"; Basil: "Trees don't need a pump. Neither do
  we. Blood just flows by itself. Obviously."; Momo: "Hmm. Hear anything yet?" (her CU with a round panel of the stethoscope on the bark); Heart
  (20.6 s): "Hello, I'm Heart! Hmm... does a tree need a heart, like you? Let's investigate!".
- **The payoff:** a short WIDE at the tembusu (4:02: THUMP-THUMP!, Momo and Basil watching), then the MEDIUM: Pip close with the stethoscope
  on his own chest, then moved to the trunk: "So THAT's how! Thump-thump: my heart is a pump. The tree is quiet. No pump!" (NO PUMP! chip).
- **The spot the mistake is a different misconception** (cold open: a tall tree must have a pump / blood flows by itself; Momo's notes: a
  plant's tubes are blood vessels). Pip (the cold-open buddy) picks his wrong idea (card 1, both); Basil 2 (neither); Momo 3 (right). Score YOU
  +1 and Momo +1 for card 3.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged): in the lock-in ring and the arms-crossed ring the beds go to x0.1, the
  ticks and the bell stay at full level, the music returns after the bell. Measured (`qa/ring_music.txt`): ring 1 (42.86-48.86 s) music bus
  -43.3 dB (would be -23.3 dB at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB; ring 2 (182.66-187.66 s) music bus -43.6 dB (would be
  -23.6 dB: x0.10), ticks + bell -21.4 dB.
- **Card readers = the buddy who learnt it** (never Heart, never two cards back to back, each with the reader's own "Say it with me!"):
  - card 1 ("The transport systems in both plants and humans involve the transport of substances such as food and water.") **Basil** (2:32):
    he named the two kinds of tubes in the side by side ("Two kinds of tubes, or one kind. Noted.");
  - card 2 ("The tubes in humans that help to transport substances are the blood vessels.") **Momo** (3:29): she learnt from her own mistake
    that the blood vessels are ours, not a plant's ("Oops! A tree with blood. Silly me."). (The script's draft had Pip read both.)
- **MY NOTES with three statements**, one wrong, on **line 2** (EP18 line 2, EP19 line 1): 1 "Plants and humans both transport food and
  water." (correct), 2 "A plant's tubes are blood vessels, like ours." (the mistake: "blood vessels, like ours." struck in red, the green
  rewrite "A plant's tubes are water-carrying tubes and food-carrying tubes."; Heart: "Plants have no blood! Their tubes are water-carrying
  tubes and food-carrying tubes."), 3 "Blood carries digested food, water, oxygen and carbon dioxide." (correct). Momo reads all three (her
  notes) and is shy through the ring and the fix (keepPose only while silent; her talking painting on "Oops! A tree with blood. Silly me.").
  Basil reads the cream MARK SENTENCE strip.
- **A buddy never speaks without a moving mouth:** no keepPose on any speaking buddy; Pip holding the stethoscope stays in his sitting
  (talking) painting with noreact; `qa/shot_rules.py` "(+) a buddy never speaks without a moving mouth": ok on the census and on the video.
- **Every speech bubble starts with a capital letter** (`lib.js` `say()`, as EP19; checked on the stills).

## Other build decisions
- The ZOOM IN! (move 1, onto the twig): the body outline and the tembusu side by side (BOTH, FOOD AND WATER, TO ALL PARTS; SUBSTANCES pops),
  the trio by the potted sapling ("So every part gets what it needs. ZOOM IN!"), the zoom onto the twig's cut end (ZOOM!), the twig cut across
  (SEPARATE TUBES pops; WATER-CARRYING TUBES and FOOD-CARRYING TUBES red-traced and labelled), Momo's close-up with the section in a round panel,
  the wrist with one blood vessel lit (BLOOD VESSELS pops; BLOOD; MANY SUBSTANCES TOGETHER), the blood vessel cut away with the four riders
  (DIGESTED FOOD, WATER, OXYGEN, CARBON DIOXIDE; ALL IN THE BLOOD). Each insert on its own ground.
- The ride (Flow Rush, tint blood, move 2): SHRINK! into a blood vessel at the wrist, the trio on a red drop crowded by the riders (SPLOOSH!;
  EVERYTHING RIDES TOGETHER), a WIDE of the vessel as the heart pumps (THUMP!, THE HEART PUMPS, the small YOU ARE HERE map), Pip and Momo jolted
  on each beat (A PUSH WITH EVERY BEAT), the blood vessels branching on (WHOOSH!, TO EVERY PART), the trio wave goodbye, POP! back to the stage.
- The side by side: the twig section and a blood vessel in two round panels (SIDE BY SIDE, A PLANT'S TUBES), the two tube strips (SEPARATE
  TUBES, WATER AND MINERAL SALTS | food), one blood vessel (ONE KIND OF TUBE, EVERYTHING TOGETHER), Basil's close-up with the PLANT 2 KINDS |
  HUMAN 1 KIND panel, the tree and the body outline glowing (SUBSTANCES TO EVERY PART: the same job).
- The answer: card 3 THE ANSWER; the heart (THE HEART: PUMP) and a plant (THE PLANT: NO PUMP) in two round panels; the tembusu with blue water
  dots rising in its water-carrying tubes (UP TO THE TOP LEAVES, NO HEART AT ALL; never how); YOU +1, Momo +1 (YOU 2 : Momo 1); Pip's close-up
  "Um... no pump at all? Trees are amazing.".
- The shelf is EXACTLY the new P5 spelling list 20 (PUMP, TRANSPORT, SUBSTANCES, SEPARATE TUBES, BLOOD VESSELS) in the order first said (the
  script's outline had TRANSPORT first; PUMP is said first, in Pip's cold-open line, so it pops first and leads the list); pops never over a
  face and never in the shelf corner, each holding 2.0 s and landing before the next cut; the read-along reads the same order in three shots.
- No line over 8 s (longest 6.82 s, y101).
- The upload description: the script's draft with the level-above name for how water rises in a tree removed (banned word), "grade 4" tag
  corrected to "grade 5"; NGSS 4-LS1-1 cited. Chapters re-timed from the built timeline (each scene start, rounded up to the second).
- Global names: `BW` clashes with the ep9/16/17/21 art (loaded on the same page), so this episode's is `BWR20`.
- Cuts that fell within 2 ms of a frame boundary moved 0.01 s later (4 shots), so each cut lands on its own frame.

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `../kit/shot_check.js
. out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `node qa/face_cover_scan.js p5ep20ex 1 0-286.673`
(from explained2) -> `./run_render.sh` (60 fps) -> the checks; all of it then the upload: `bash rebuild_and_upload.sh`. `voice/` and `out/` are
links into /dev/shm/p5ep20ex/ (git-excluded), and so are the `audio`, `bg`, `spr` links.

## The visual review (before the render, and on the render)
Stills before the render (`probe.js` under the render lock; cleared from RAM after the review), viewed in rounds. Found and fixed before the
render: the joggers running behind the buddies' heads (only in the cold-open wide now); Pip cut off at the edge of the welcome wide (re-framed);
the card pictures' tags clipped and unreadable (the card picture redrawn: tree and person larger, PUMP / NO PUMP tags at the foot); the tree
crown crowding several inserts (smaller, re-placed); the trios overlapping in the ride and payoff wides (re-spaced); the red drop leaving the
frame in the branch shot (its path ended earlier: also cleared the score bar for the face scan); the fixed card too small (enlarged); the easel
overlapping Momo in the score wide (moved); the side-by-side panel trees showing only their crowns (whole trees); SHHH! and THUMP-THUMP! partly
outside the frame (moved, smaller).
Then frames every 2 s from each render (`/dev/shm/p5ep20ex/v1/`, 143 frames, sheets `grp_01..09`) and the cut sheets
(`/dev/shm/p5ep20ex/cuts/`, two frames per cut), all looked at.
**Two renders.** Render 1 (22:29): every check passed except shot_rules on the video, (ii) at 112.54 s: the cut from the crowded MEDIUM on the
drop to the THUMP! WIDE changed only 33 % of the picture (the same red vessel filling both). Render 2 (the final): the WIDE now shows the
whole blood vessel as a band with its walls and the dark tissue around it, the drop and the trio smaller (`s2.js` shotSurge; the picture
change at that cut measured 72 % on the stills before the render). No other change between the renders; every check re-run on render 2.

## THE PRE-UPLOAD CHECKLIST
Evidence: RAM `/dev/shm/p5ep20ex/` (`v1/` every 2 s from the final video, sheets `grp_*`; `cuts/` two frames per cut), `qa/` (every check's
output), the ffprobe line. Copied from the vault's `Reference/Explained-Checklist.md` (19 items) and filled before the upload. All 19 PASS.

1. **Cold open: PASS.** 0:00 the park connector: Pip at the tembusu with a toy stethoscope pressed to the trunk; DOES A TREE NEED A HEART? and
   SHHH! in frame 0; Pip "Shh! Water has to get up this tall tree somehow. I'm listening for its pump!"; Momo "Pip, what are you doing?"; Basil
   "Trees don't need a pump. Neither do we. Blood just flows by itself. Obviously."; Momo "Hmm. Hear anything yet?"; Heart (20.6 s) "... Let's
   investigate!"; his idea leads to the pick (card 1).
2. **The pick: PASS.** THE BIG QUESTION; a tree and a body outline (PLANTS | HUMANS, TRANSPORT pops); "Which of them has a pump to move things
   along?" with PUMP? chips; three numbered cards with pictures (1 BOTH, 2 NEITHER, 3 ONLY THE HUMAN), the ring (6 s + bell, music at 10 %),
   LOCKED IN!, the four-face score bar; the buddies reveal after the viewer with a reason each (Pip 1 "Water has to get up the tree somehow.",
   Basil 2 "Blood just flows by itself. Obviously.", Momo 3 "The heart is our pump!"); the wrong idea rotates (EP19 Basil's lunch; here Pip's
   tree).
3. **ZOOM IN! (move 1): PASS.** From the potted sapling onto its twig (ZOOM!); one part at a time, lit, red-traced, labelled: the twig cut across
   (SEPARATE TUBES; WATER-CARRYING TUBES, FOOD-CARRYING TUBES), Momo's "One kind for water, one for food!", the wrist with one blood vessel lit
   (BLOOD VESSELS, BLOOD), the blood vessel cut away (DIGESTED FOOD, WATER, OXYGEN, CARBON DIOXIDE: ALL IN THE BLOOD).
4. **The ride (move 2): PASS.** Flow Rush SHRINK! and POP! back (`TRS = "flow"`, `TRT = "blood"`, the theme map's "plant and human systems"):
   into a blood vessel at the wrist (SPLOOSH!, EVERYTHING RIDES TOGETHER), THUMP! the heart pumps and the blood surges (THE HEART PUMPS, YOU ARE
   HERE), A PUSH WITH EVERY BEAT, the blood vessels branching (WHOOSH!, TO EVERY PART), POP! back to the stage. shot_rules moves 2;
   camera_motion_check RESULT: PASS (0 moving shots; 53 still shots, the largest travel in a still shot 35 px: single frames).
5. **Side by side: PASS.** SIDE BY SIDE: a plant's tubes | a blood vessel; SEPARATE TUBES (WATER AND MINERAL SALTS | food) vs ONE KIND OF TUBE
   (EVERYTHING TOGETHER); Basil's close-up (PLANT 2 KINDS | HUMAN 1 KIND); SUBSTANCES TO EVERY PART (the same job). Each shot on its own ground
   (cream, mint, navy, plum, forest).
6. **Spot the mistake: PASS.** Momo's MY NOTES easel with THREE statements, line 2 wrong (a different misconception from the cold open's);
   "One of these is wrong. Spot the mistake? Cross your arms!" and the ring (5 s + bell, music at 10 %); the red strike through "blood vessels,
   like ours." and the green "A plant's tubes are water-carrying tubes and food-carrying tubes."; Momo shy through the ring and the fix (her
   talking painting on "Oops! A tree with blood. Silly me."); Basil reads the strip; YOU +1 only, the buddies nothing.
7. **The answer and the score: PASS.** Card 3 THE ANSWER ("Number three: only the human!"); THE HEART: PUMP | THE PLANT: NO PUMP; the tembusu's
   water-carrying tubes with water rising UP TO THE TOP LEAVES, NO HEART AT ALL; YOU +1, Momo +1 (YOU 2 : Momo 1 on the bar); Pip "Um... no
   pump at all? Trees are amazing."
8. **Say it with me: PASS.** Two P3 Mark Sentence cards, one sentence each (word for word as the script), "1 of 2" and "2 of 2", footer "Primary 5
   Science · Systems · Respiratory and Circulatory Systems: transport in plants and humans", each with its reader's own "Say it with me!": card 1
   **Basil** (2:32), card 2 **Momo** (3:29); never Heart, never back to back; each intro over an earlier set (the twig section; the branching
   blood vessels), never the shot just before.
9. **The key-word shelf: PASS.** Top right under the score pill; exactly the new spelling list 20 (PUMP, TRANSPORT, SUBSTANCES, SEPARATE TUBES,
   BLOOD VESSELS), popping in the order first said, each with the chime, landing on the shelf before the next cut; no pop over a face
   (face_cover_scan "no face covered"), none in the shelf corner; the read-along reads the same order as the pops.
10. **The close: PASS.** The payoff opens on a short WIDE (4:02, THUMP-THUMP!), then the MEDIUM "So THAT's how! Thump-thump: my heart is a pump.
   The tree is quiet. No pump!" (Pip, the cold-open buddy, gets it right); "Tell someone at home!" (4:12); the read-along (five, each pill lit as
   it is read, in three shots); "Now you know!" held about 2 s before the like and subscribe beat for grown-ups.
11. **Thumbnail: PASS.** Pip (his plain surprised painting, no items) big; a saturated HOT MAGENTA PINK burst; A TREE / HEART? (question words,
   never the answer); a tembusu with a toy stethoscope pressed to its trunk and a big ?; chip P5. The video before it in both playlists
   (WFH85F1K9sA, P5 EP19) is Basil on tangerine orange: buddy and colour differ. `thumb_buddy.jpg` (THUMBNAIL_V2 style, `../thumb_p4ex.js`
   entry `p5ep20ex`).
12. **No items: PASS.** Stills and sheets: Momo plain, Pip without goggles, Basil plain, only the teacher's paintings (shot_rules: every Basil
   draw from basil_*); the stethoscope is a prop held only in Pip's sitting (talking) painting; no broken or cut-off parts on any buddy shot
   (shot_rules 0 crops). **A buddy never speaks without a moving mouth: PASS** (shot_rules on the census and on the video).
13. **Shots and timing: PASS.** shot_rules ALL RULES PASS on the census (`qa/shot_rules_census.txt`: 62 shots, 0 cuts inside lines, 0 cropped
   faces / bubbles / sound-words, longest shot 9.43 s, 2 moves) and on the video (`qa/shot_rules_video.txt`: ALL RULES PASS; the mouth rule ok, 1047 speaking samples checked); every line under 8 s
   (longest 6.82 s, y101); hold_check longest 9.25 s (0.00-9.25, the cold-open insert), 0 over 10 s (`qa/hold_check.txt`); face_cover_scan "no face covered" (`qa/face_cover_scan.txt`); sound-words
   inside the frame; consecutive shots differ; no empty shot.
14. **The file: PASS.** ffprobe `1920,1080,60/1,17201` (286.68 s); -16.1 LUFS, true peak -3.8 dBTP (ebur128 peak=true), 0 decode errors
   (`qa/finish.txt`). The mix (`qa/mix_check.txt`): **0 NaN samples** (0 inf), quietest second -30.2 dB, none below -40 dB (music under the whole
   episode), peak 0.66; 146 sound events, 0 value-taking cues without a value. **Countdown music at 10 %:** ring 1 (42.86-48.86 s) music bus
   -43.3 dB (x0.10), ticks + bell -22.0 dB; ring 2 (182.66-187.66 s) -43.6 dB (x0.10), ticks + bell -21.4 dB (`qa/ring_music.txt`).
15. **Science: PASS.** The transport systems in both plants and humans transport substances such as food and water to all parts, so every
   part gets what it needs; a plant has separate tubes, water-carrying tubes (water and mineral salts) and food-carrying tubes, and no pump; in
   humans the blood vessels carry the blood, which carries digested food, water, oxygen and carbon dioxide together, and the heart pumps it
   (a push with every beat) to every part of the body and back to the heart; plants have no blood; water still travels up a tall tree's
   water-carrying tubes to its top leaves with no heart (how is never shown or said). P5 vocabulary: none of xylem, phloem, stomata, artery,
   vein, capillary, particles, molecules, photosynthesis, energy or transpiration on screen, in the speech, the description or the tags; the
   two card sentences word for word.
16. **Spelling list: PASS.** Five words, all the real key words (pump, transport, substances, separate tubes, blood vessels); transport (P4
   no. 2's pair) and blood vessels (EP19's pair) are existing pairs; `add_spell_clips.py` linted the five pairs clean (10 lines: 4 already had
   Heart's clip), recorded the 6 others with `--check 6` (VERDICT: the recipe reproduces Heart's spelling voice; spell.pack 19,211,267 ->
   19,281,255 bytes, 1153 clips); each sentence holds its word once and no other form of it.
17. **Title: PASS.** "Transport in Plants and Humans: Separate Tubes, a Pump | Does a Tree Need a Heart? | P5 EP20" (92 characters).
18. **Upload: PASS (as configured).** A NEW upload, Made for Kids; SCHEDULED: `publishAt` 2026-12-18T01:30:00Z, `--check` prints "private until
   2026-12-18T01:30:00Z"; no EP20 copy on the channel (read-only just before the upload: the newest 50 uploads, both playlists and
   explained_uploaded.json, `qa/playlists_read.txt`; exactly one EP18, YOfStnn1MbY); the playlists read 3 Dec: PLNNQRWTNOoB8 (27 items,
   WFH85F1K9sA last at 26) and PLPfEuT7l4KjI (138 items, WFH85F1K9sA last at 137); 'after' WFH85F1K9sA in both (`--check`: positions 27 and 138,
   `qa/upload_check.txt`); chapters in the description (8, each at least 10 s, timed from the built timeline: 0:00, 0:28, 1:07, 1:44, 2:11,
   2:44, 3:39, 4:03), the grown-ups line after the first paragraph; no banned word in the description or tags; NGSS 4-LS1-1 cited.
19. **App: PASS (the entry's url is set after the upload, with the new id).** TheOneApp branch `p5-20-transport-plants-humans-explained`,
   STACKED on EP19's `p5-19-circulatory-heart-explained` (PR #335): a NEW `no: 20` entry right after no. 19 on the 'Respiratory System' shelf
   (no `was`, never an 'NB' entry), nine moments (each 64 characters or fewer, none with "not", "no", "never" or "mistake"), and spelling list
   20 = the five key words right after list 19, with Heart's clips for the three new pairs; npm test: only 208 / 642 / 645 fail; PR #336 is
   OPEN and NOT merged here (the brief: it merges after #335, on 18 Dec); the website never deployed.

## Result
4:47 (286.68 s, 1920x1080, **60 fps**, 17201 frames), 62 staged shots, 2 camera moves, two renders (the second is the upload). Uploaded as
**sCYKA1nptTE** (https://youtu.be/sCYKA1nptTE), **SCHEDULED**: read back after the upload (`qa/readback.txt`): privacyStatus private, publishAt
**2026-12-18T01:30:00Z** (public then; EP19 goes public 2026-12-17T01:30Z), madeForKids true, duration PT4M47S; the buddy thumbnail set (Pip,
hot magenta pink, A TREE HEART?, a tembusu with a toy stethoscope, chip P5); title 92 characters. Playlists (`--check` first, then read back):
PLNNQRWTNOoB8 "TheOneApp, Explained · Primary 5" at position **27** (28 items) and PLPfEuT7l4KjI "TheOneApp, Explained" at position **138** (139
items) (0-based), both right after the new P5 EP19 WFH85F1K9sA (26 / 137), at the end, once each; no other video moved. Chapters in the
description (0:00, 0:28, 1:07, 1:44, 2:11, 2:44, 3:39, 4:03); `apply_chapters.py --only sCYKA1nptTE`: 0 of 0 would change, so no `--apply`
(`qa/apply_chapters.txt`).
TheOneApp **PR #336** (https://github.com/shirtpapasg/TheOneApp/pull/336), branch `p5-20-transport-plants-humans-explained` STACKED on #335
(`p5-19-circulatory-heart-explained`, its history untouched): a0260ff (a new no. 20 entry right after no. 19 on the Respiratory System shelf,
the shelf reads 16, 17, 18, 19, 20; nine moments; spelling list 20, five pairs, 6 new Heart clips appended to spell.pack, 19,211,267 ->
19,281,255 bytes, 1153 clips) and a second commit with the link to sCYKA1nptTE. npm test 654: 651 pass; only 208 / 642 / 645 fail. OPEN, not
merged here (merge after #335, on 18 Dec). The shared checkout left clean, detached at 1dc5ebe as found; the lock released only after. The
website never deployed.
The final mp4 stays in RAM: `/dev/shm/p5ep20ex/p5ep20_ex.mp4`.
