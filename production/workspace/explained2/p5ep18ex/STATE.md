# P5 EP18 "Plants, Fish and Humans: Tiny Openings, Gills, Lungs | How Does a Fish Breathe Underwater? | P5 EP18": the NEW TheOneApp, Explained episode for P5 EP18. STATE (3 Dec 2026)

## v2 SOCRATIC REWRITE (19 Dec 2026): read this first

The teacher's rule: every scientific concept is worked out by the buddies in a 2-3 way exchange (a guess, the guess tested against something
they see, then a buddy says the idea); Heart only asks, points and names the textbook word afterwards. Same method as P5 EP16 v2. The script,
with a table of how each concept is reached and by which buddy, is `SCRIPT_v2_socratic.md` (written from the built timeline); the lines live
in `script.py`. Everything below this section describes v1 (3 Dec) and still holds for the format, the cold open, the payoff, the cards and
the rules, except where this section says otherwise.

- Length 6:09.3 (369.283 s, 22,157 frames at 60 fps; v1 was 4:39.4). Loudness -16.1 LUFS, true peak -3.7 dBTP, 0 decode errors (`out/finish.log`).
- Output folder: `/home/user/render_store/p5ep18ex_fix` (`/dev/shm/p5ep18ex_fix` links to it): `p5ep18_ex.mp4`, `p5ep18_ex.srt` (156 cues),
  `p5ep18_thumb.jpg`. `voice/` and `out/` in this folder are symlinks into it (never committed). All voices were made again with
  `make_voice.py` (EP16's version: `bspeed`, `snap_hesitations`; the old audio was lost). `run_render.sh` and `finish.sh` point at the
  `_fix` folder; render at nice 19, 2 workers, x264 and the AAC mux at 2 threads.
- The asset links `audio`, `bg` (-> ../p4ep03) and `spr` (-> ../p4ep02) had been lost and were made again (dump_cues needs them).
- Upload entry: `production/youtube/fixed_uploads/p5ep18ex.json`, `publishAt: null` (the teacher picks the date). The v1 copy YOfStnn1MbY
  is paused (paused_2026-12-12.json). The build uploads nothing.
- New beats: zoom (bubbles on a leaf in warm water; Basil "the leaf is broken", Pip "lots of them, all the same", Momo "gases go in and
  out", Heart: TINY OPENINGS; Basil "only carbon dioxide goes in", Pip reads the green arrow OXYGEN, Momo sums up; Basil "it gulps air",
  the gill cover lifted, Momo "red, feathery things", Heart: GILLS); ride (Momo: over the gills; Basil "no air, only water", Pip "the
  oxygen was hiding in the water", Heart: DISSOLVED OXYGEN; Momo: carbon dioxide out into the water; Basil drops his guess); side (Momo,
  Pip, Basil name the three parts; Pip: all three take in oxygen; Momo water, Basil air); spot (Momo fixes line two from what they saw);
  answer (Momo: the line goes down; Pip: more fish take in more, it decreases; then the answer card).
- Shots: `s2.js` zoom and ride and the side, spot and answer parts of `s3.js` rewritten with the EP16 helpers now in `s1.js` (`act`,
  `chipS`, `host`, `cuWith`); `roundPanel` carries a `data-obst` rect so bubbles keep off the picture. 73 shots, 2 moves, longest 9.91 s.
- Sound: `sound_cues.js` re-cued (a "hmm" after each guess, a bell-ting on each aha); `song.js` from EP16 (skips a missing effect file).
- Checks on the v2 render: full decode 0 errors; frames = duration x 60; shot rules (census and video) ALL PASS; face-cover scan clean;
  hold check: longest 10.00 s, none over 10 s; contact sheets per scene and of the last 2 s looked at (`out/sheets/`): nothing cut at
  the edges, hosts move, no wires in this episode, the body outline is a bust (no arms).
  camera_motion_check prints FAIL with 3 "moving" shots (242.3 water/air, 258.8 the easel, 318.0 the score) that are NOT camera moves:
  no camera code in those shots, and at the flagged frames 6-7 of the 9 tiles sit at (0,0); one or two tiles with an animation (the
  green arrow and Momo's pop, line 1 lighting beside Basil, Basil's +1 jump) tip the checker's one-pass fit to a 1.5 % zoom (~30 px).
  A checker robustness issue (its fit should drop outlier tiles before refitting), left as is; the two real moves (77.6 s, 153.1 s) are
  the only camera moves.
- Rebuild: `make_voice.py` (heart-tts venv), `build_tl.py 1`, `node dump_cues.js 1`, `node song.js 1`, `node ../kit/bubble_layout.js . 1`
  + `python3 fixbub.py`, `shot_check.js` + `shot_rules.py`, `../qa/face_cover_scan.js`, then `./run_render.sh`.
Built line for line from the vault script `Plans/videos/P5-new/p5_ep18_explained_script.md` (v6) on the template `../p5ep17ex/` (copied; never
edited p4ep* or other p5ep*). The teacher (1 Dec): "all the primary 5 videos will be put scheduled. One day upload 1 video from episode 3
onwards". Built with the 1 Dec rules (the 10 % countdown music, the card readers, three MY NOTES statements), the 3 Dec rules (a buddy never
speaks without a moving mouth; every speech bubble starts with a capital letter; every insert on its own ground) and the 30 Nov app slot rule.
**Status: see "Result" at the end.**
There is NO old P5 video on this topic (no old no. 18): nothing old is touched, no `replaces` / `retire_old` in `upload_ex.json`; the app gets a
new `no: 18` entry (no `was`) right after no. 17 on the 'Respiratory System' shelf.
Shared files used, not changed: `../transitions.js` (style **"flow"** = Flow Rush, tint **"water"**), `../subscribe_end.js`, `../qa/*`, `../kit/*`.
Shared file changed (backward compatible): `../thumb_p4ex.js` (a new `p5ep18ex` entry only).
The places and props: new code art in `p5e18art.js` (every name ends in 518), loaded after `p5e17art.js`: the home kitchen counter
(`kitchen518`), Momo's crowded goldfish bowl (`bowl518`), the bag of goldfish she holds in her sitting painting (`heldBag518`), the goldfish
(`goldfish518`, side view, the gill cover lifted in a cut-away over red, feathery gills), the tank with 2, 4 and 8 goldfish and a NO BUBBLER chip
(`tank518`), the beaker of warm water with the leaf dropped in (`beaker518`, the leaf only from the drop on), the leaf surface magnified with its
tiny openings (`leafSurf518`, `opening518`), the ride sets (`rideMouth518`, `rideSwap518`, `rideTank518`, `streaks518`), the falling oxygen line
(`graph518`), the card pictures (`cardPic518`), Basil's easel (`easelB518`, three statements, line 2 wrong), the big tank with a bubbler and
Momo's net for the payoff (`heldNet518`). No logos anywhere. P5 words only: "tiny openings", never the secondary-school word; no gas is ever
drawn as visible (the leaf's bubbles are air bubbles, never labelled OXYGEN; the gases are words on chips and arrows).

## THE COLD OPEN AND THE PAYOFF
- **Momo's action:** frame 0: the kitchen counter; Momo (her sitting painting, noreact) tips a bag of goldfish into her crowded bowl (no
  bubbler), HOW DOES A FISH BREATHE UNDERWATER? and SPLOOSH! in frame 0. Momo: "More friends for Goldie! Water is water, so there's plenty for
  everyone."; Basil: "Momo, what are you doing?"; Pip: "Um... more fish, more bubbles. That helps, right?"; Basil: "Hmm. That bowl is getting
  crowded."; Heart (16.7 s): "Hello, I'm Heart! Hmm... how does a fish breathe underwater? Let's investigate!". No key word is said in the cold open.
- **The payoff:** a short WIDE in the kitchen (3:55, 1.8 s: the bowl with 2 fish, the big tank with a bubbler, Momo with her net,
  BLUB-BLUB!), then the MEDIUM by the big tank: Momo "So THAT's how! A bigger tank, a bubbler and fewer fish each. Happy gills!".
- **The spot the mistake is a different misconception** (cold open: water is water, there is plenty of oxygen for every fish; Basil's notes:
  plants take in only carbon dioxide). Momo (the cold-open buddy) picks her wrong idea (card 2, stays the same); Pip 1 (increases); Basil 3
  (right). Score YOU +1 and Basil +1 for card 3.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged): in the lock-in ring and the arms-crossed ring the beds go to x0.1, the
  ticks and the bell stay at full level, the music returns after the bell. Measured (`qa/ring_music.txt`): ring 1 (40.67-46.67 s) music bus
  -43.4 dB (would be -23.4 dB at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB; ring 2 (192.08-197.08 s) music bus -43.4 dB (would be
  -23.4 dB: x0.10), ticks + bell -21.4 dB.
- **Card readers = the buddy who learnt it** (never Heart, never two cards back to back, each with the reader's own "Say it with me!"):
  - card 1 ("Plants, fish and humans take in oxygen and give out carbon dioxide differently.") **Pip** (2:28, straight after Heart's "All three
    take in oxygen and give out carbon dioxide."): Pip learnt it in the ride ("Um... the oxygen was hiding in the water!"), he who had picked
    "more fish, more bubbles";
  - card 2 ("Plants use tiny openings on their leaves, fish use gills, and humans use lungs.") **Basil** (2:47, after the water and air beat):
    Basil learnt it in the beat before ("Different parts. Same job. Noted.").
  (The script's draft had Momo read both; the 1 Dec reader rule, binding in the brief, gives each card to the buddy who learnt it.)
- **MY NOTES with three statements**, one wrong, on **line 2** (EP16 line 2, EP17 line 3): 1 "A fish takes in oxygen through its gills."
  (correct), 2 "Plants take in only carbon dioxide." (the mistake: "only carbon dioxide." struck in red, the green rewrite; Heart: "Plants take
  in oxygen and give out carbon dioxide too, through their tiny openings!"), 3 "We take in oxygen from the air through our lungs." (correct).
  Basil reads all three (his notes) and is shy through the ring and the fix (keepPose only while silent; his talking painting on "Hmm. Plants
  too. Noted."). Pip reads the cream MARK SENTENCE strip.
- **A buddy never speaks without a moving mouth:** no keepPose on any speaking buddy; Momo holding the bag or the net stays in her sitting
  (talking) painting with noreact; `qa/shot_rules.py` "(+) a buddy never speaks without a moving mouth": ok on the census and on the video.
- **Every speech bubble starts with a capital letter** (`lib.js` `say()`, as EP17; checked on the stills).

## Other build decisions
- The ZOOM IN! (move 1, from the beaker close into the leaf): the beaker WIDE in the kitchen (the leaf drops in, PLINK!, WARM WATER), the beaker
  close (TINY BUBBLES, WHERE FROM?), the zoom through onto the leaf surface (three tiny openings red-traced; GASES MOVE / IN AND OUT; TINY OPENINGS
  pops), one opening in a round panel (OXYGEN IN, CARBON DIOXIDE OUT, THROUGH A TINY OPENING; CARBON DIOXIDE pops), Momo's close-up "Ooh! Like tiny
  doors on a leaf?", the goldfish cut-away (A GOLDFISH, GILL COVER; GILLS pops). Each insert on its own ground (cream | navy | plum | mint).
- The ride (Flow Rush, tint water, move 2): SHRINK! into the goldfish's mouth in the tank, in through the mouth (GLUG!), over the red feathery
  gills (SWOOSH!; DISSOLVED OXYGEN pops; oxygen in, carbon dioxide out as arrows and words, never dots), Pip "Um... the oxygen was hiding in the
  water!", out under the gill cover (WHOOSH!), inside the tank (Momo waves), POP! back to the kitchen.
- The side by side: PLANT · FISH · HUMAN columns (LUNGS pops), the three parts in round panels, all three: oxygen in, carbon dioxide out; Basil's
  close-up "Different parts. Same job. Noted."; WATER | AIR (the arrow from the water into the fish's mouth; the air arrow to the nose; OXYGEN FROM
  THE AIR).
- The answer: card 3 THE ANSWER; the falling oxygen line beside the tank of 8 (MORE FISH TAKE IN MORE); YOU +1, Basil +1; Momo's close-up "Ooh.
  The water was sharing its oxygen."
- The shelf is EXACTLY the new P5 spelling list 18 (TINY OPENINGS, CARBON DIOXIDE, GILLS, DISSOLVED OXYGEN, LUNGS) in the order first said;
  pops never over a face and never in the shelf corner; the read-along reads the same order (= the pop order) in three shots (each under 10 s).
- No line over 8 s (longest 6.04 s, s102).
- The upload description: the script's draft with the sentence about the secondary-school name for the tiny openings removed; the only
  standard cited is NGSS 4-LS1-1; no banned word in the description or the tags. Chapters re-timed from the built timeline (each scene start,
  rounded up to the second).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `../kit/shot_check.js
. out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `node qa/face_cover_scan.js p5ep18ex 1 0-279.327`
(from explained2) -> `./run_render.sh` (60 fps) -> the checks; all of it then the upload: `bash rebuild_and_upload.sh`. `voice/` and `out/` are
links into /dev/shm/p5ep18ex/ (git-excluded), and so are the `audio`, `bg`, `spr` links.

## The visual review (before the render, and on the render)
Stills every 2 s before the render (`probe.js` under the render lock; cleared from RAM after the review), viewed in rounds, then frames every
2 s from each render (`/dev/shm/p5ep18ex/v1/`, 140 frames, sheets `grp_01..09`) and the cut sheets (`/dev/shm/p5ep18ex/cuts/cut_1..4`, two
frames per cut, 61 cuts). Found and fixed before the first render: the hook title over Momo's bubble (moved right); the card's OXYGEN label
clipped (moved); the leaf floating above the beaker before the drop (hidden until the drop); chips over the traced openings (moved); the ride
WIDE crowded (the tank resized, the buddies spaced); the WATER / AIR arrows aimed at the tail (re-aimed at the mouth and the nose); the payoff
pump at the frame edge (the tank shifted); Basil out of frame in three shots (shot_rules iii; moved in); the thumbnail fish on the gravel (re-placed).
**Three renders.** Render 1 (19:25): every check passed, but the frames showed the LUNGS pop flying off the frame edge to a shelf slid aside
(the whole side by side had the shelf away). Render 2 (19:45): the side by side's first three shots keep the shelf; the parts row moved left
and smaller so the panels stay out of the shelf corner, LUNGS lands on the shelf in its own shot; the frames then showed the ALL THREE shot's
purple arrow touching the LUNGS pill. Render 3 (the final): the ALL THREE shot slides the shelf aside again (the pop has already landed in the
shot before). Every buddy line with a moving mouth; no other change between the renders.

## THE PRE-UPLOAD CHECKLIST
Evidence: RAM `/dev/shm/p5ep18ex/` (`v1/` every 2 s from the final video, sheets `grp_*`; `cuts/cut_*` two frames per cut), `qa/` (every
check's output), the ffprobe line. Copied from the vault's `Reference/Explained-Checklist.md` (19 items) and filled before the upload. All 19 PASS.

1. **Cold open: PASS.** 0:00 the kitchen: Momo tipping a bag of goldfish into her crowded bowl (no bubbler), SPLOOSH!; HOW DOES A FISH BREATHE
   UNDERWATER? in frame 0; "More friends for Goldie! Water is water, so there's plenty for everyone."; Basil "Momo, what are you doing?"; Pip
   "Um... more fish, more bubbles. That helps, right?"; Basil "Hmm. That bowl is getting crowded."; Heart (16.7 s) "... Let's investigate!";
   her mistake leads to the pick (card 2).
2. **The pick: PASS.** THE BIG QUESTION; the tank with 2, 4, then 8 goldfish, NO BUBBLER; "What happens to the oxygen in the water?"; three
   numbered cards with pictures (1 INCREASES, 2 STAYS THE SAME, 3 DECREASES), the ring (6 s + bell, music at 10 %), LOCKED IN!, the four-face
   score bar; the buddies reveal after the viewer with a reason each (Pip 1 "more fish, more bubbles?", Momo 2 "Water is water. The fish just
   swim in it!", Basil 3 "Every fish takes some. Obviously."); the wrong idea rotates (EP17 Basil's balloons; here Momo's bowl).
3. **ZOOM IN! (move 1): PASS.** From the beaker close onto the leaf (ZOOM!); one part at a time, lit, red-traced, labelled: the tiny openings
   (three traced), one opening (OXYGEN IN / CARBON DIOXIDE OUT / THROUGH A TINY OPENING), the goldfish's gill cover lifted, the red gills.
4. **The ride (move 2): PASS.** Flow Rush SHRINK! and POP! back (`TRS = "flow"`, `TRT = "water"`): in through the mouth (GLUG!), over the red,
   feathery gills (oxygen from the water in, carbon dioxide into the water: arrows and words, never dots), out under the gill cover (WHOOSH!),
   inside the tank, POP! back. shot_rules moves 2; camera_motion_check RESULT: PASS (0 moving shots; 62 still shots, the largest travel in a
   still shot 42 px: single frames).
5. **Side by side: PASS.** PLANT | FISH | YOU columns; the three parts in round panels (TINY OPENINGS | GILLS | LUNGS); ALL THREE: TAKE IN
   OXYGEN, GIVE OUT CARBON DIOXIDE; Basil's close-up (SAME JOB); WATER | AIR (OXYGEN FROM THE WATER | OXYGEN FROM THE AIR). Each shot on its
   own ground (cream, navy, mint, plum, the blue and white split).
6. **Spot the mistake: PASS.** Basil's MY NOTES easel with THREE statements, line 2 wrong (a different misconception from the cold open's);
   "One of these is wrong. Spot the mistake? Cross your arms!" and the ring (5 s + bell, music at 10 %); the red strike through "only carbon
   dioxide." and the green "Plants also take in oxygen and give out carbon dioxide."; Basil shy through the ring and the fix (his talking
   painting on "Hmm. Plants too. Noted."); Pip reads the strip; YOU +1 only, the buddies nothing.
7. **The answer and the score: PASS.** Card 3 THE ANSWER ("Number three: it decreases!"); the falling oxygen line beside the tank of 8
   (EVERY GOLDFISH TAKES IN OXYGEN; MORE FISH TAKE IN MORE); YOU +1, Basil +1 (YOU 2 : Basil 1 on the bar); Momo "Ooh. The water was sharing
   its oxygen."
8. **Say it with me: PASS.** Two P3 Mark Sentence cards, one sentence each (word for word as the script), "1 of 2" and "2 of 2", footer "Primary 5
   Science · Systems · Respiratory and Circulatory Systems: plants, fish and humans", each with its reader's own "Say it with me!": card 1
   **Pip** (2:28), card 2 **Basil** (2:47); never Heart, never back to back (two lines between them); each intro over an earlier set (the parts
   row; the three parts board), never the shot just before.
9. **The key-word shelf: PASS.** Top right under the score pill; exactly the new spelling list 18 (TINY OPENINGS, CARBON DIOXIDE, GILLS,
   DISSOLVED OXYGEN, LUNGS), popping in the order first said, each with the chime, landing on the shelf before the next cut (KWLAND; on the
   final render LUNGS lands on the shelf in its own shot, `cuts/cut_2`); no pop over a face (face_cover_scan "no face covered"), none in the
   shelf corner; the read-along reads the same order as the pops.
10. **The close: PASS.** The payoff opens on a short WIDE (3:55, 1.8 s, BLUB-BLUB!), then the MEDIUM "So THAT's how! A bigger tank, a bubbler
   and fewer fish each. Happy gills!"; "Tell someone at home!" (4:04); the read-along (five, each pill lit as it is read, in three shots);
   "Now you know!" held about 2 s before the like and subscribe beat for grown-ups.
11. **Thumbnail: PASS.** Momo (her plain surprised painting, no items) big; a saturated DEEP OCEAN BLUE burst; BREATHE / UNDERWATER? (two
   question words, never the answer); a goldfish in a round bowl and a big ?; chip P5. The video before it in both playlists (1q5LMMAw6Ug, P5
   EP17) is Pip on violet: buddy and colour differ. `thumb_buddy.jpg` (THUMBNAIL_V2 style, `../thumb_p4ex.js` entry `p5ep18ex`).
12. **No items: PASS.** Stills and sheets: Momo plain, Pip without goggles, Basil plain, only the teacher's paintings (shot_rules: every Basil
   draw from basil_*); the bag and the net are held only in Momo's sitting (talking) painting; no broken or cut-off parts on any buddy shot
   (shot_rules 0 crops). **A buddy never speaks without a moving mouth: PASS** (shot_rules on the census and on the video).
13. **Shots and timing: PASS.** shot_rules ALL RULES PASS on the census (`qa/shot_rules_census.txt`: 62 shots, 0 cuts inside lines, 0 cropped
   faces / bubbles / sound-words, longest shot 8.66 s, 2 moves) and on the video (`qa/shot_rules_video.txt`: ALL RULES PASS); every line under
   8 s (longest 6.04 s); hold_check longest 8.75 s (110.75-119.50, the gills swap), 0 over 10 s (`qa/hold_check.txt`); face_cover_scan "no face
   covered" (`qa/face_cover_scan.txt`); sound-words inside the frame; consecutive shots differ; no empty shot.
14. **The file: PASS.** ffprobe `1920,1080,60/1,16760` (279.33 s); -16.1 LUFS, true peak -3.7 dBTP (ebur128 peak=true), 0 decode errors
   (`qa/finish.txt`). The mix (`qa/mix_check.txt`): **0 NaN samples** (0 inf), quietest second -33.9 dB, none below -40 dB (music under the whole
   episode), peak 0.66; 158 sound events, 0 value-taking cues without a value. **Countdown music at 10 %:** ring 1 (40.67-46.67 s) music bus
   -43.4 dB (x0.10), ticks + bell -22.0 dB; ring 2 (192.08-197.08 s) -43.4 dB (x0.10), ticks + bell -21.4 dB (`qa/ring_music.txt`).
15. **Science: PASS.** Plants, fish and humans all take in oxygen and give out carbon dioxide, through different parts: tiny openings on leaves,
   gills, lungs; a fish takes in the oxygen dissolved in the water as the water enters the mouth, passes over the gills and leaves under the
   gill cover (never backwards); more fish in the same water with no bubbler take in more oxygen, so it decreases (a smooth falling line); the
   leaf's bubbles are air bubbles, never labelled OXYGEN; no gas drawn as visible. P5 vocabulary: none of particles, molecules, atoms, stomata,
   xylem, phloem, photosynthesis on screen, in the description or in the tags; the two card sentences word for word.
16. **Spelling list: PASS.** Five words, all the real key words (tiny openings, carbon dioxide, gills, dissolved oxygen, lungs); carbon dioxide
   and lungs are existing pairs (their clips exist); the three new pairs linted clean with `add_spell_clips.py --dry-run` (6 lines to record)
   and recorded with `--check 6` (VERDICT: the recipe reproduces Heart's spelling voice); each sentence holds its word once and no other form of it.
17. **Title: PASS.** "Plants, Fish and Humans: Tiny Openings, Gills, Lungs | How Does a Fish Breathe Underwater? | P5 EP18" (100 characters).
18. **Upload: PASS (as configured).** A NEW upload, Made for Kids; SCHEDULED: `publishAt` 2026-12-16T01:30:00Z, `--check` prints "private until
   2026-12-16T01:30:00Z"; no EP18 copy on the channel (read-only just before the upload: the newest 50 uploads, both playlists and
   explained_uploaded.json, `qa/playlists_read.txt`); the playlists read 3 Dec: PLNNQRWTNOoB8 (25 items, 1q5LMMAw6Ug last at 24) and PLPfEuT7l4KjI
   (136 items, 1q5LMMAw6Ug last at 135); 'after' 1q5LMMAw6Ug in both (`--check`: positions 25 and 136, `qa/upload_check.txt`); chapters in the
   description (8, each at least 10 s, re-timed from the built timeline: 0:00, 0:24, 1:03, 1:39, 2:12, 2:57, 3:37, 3:56), the grown-ups line after
   the first paragraph; no banned word in the description or tags; the stomata sentence removed; only NGSS 4-LS1-1 cited.
19. **App: PASS (the entry is written after the upload, with the new id).** TheOneApp branch `p5-18-respiratory-fish-explained`, STACKED on
   EP17's `p5-17-respiratory-exhaled-explained` (PR #333): a NEW `no: 18` entry right after no. 17 on the 'Respiratory System' shelf (no `was`,
   never an 'NB' entry), and spelling list 18 = the five key words right after list 17, with Heart's clips for the three new pairs; npm test: only
   208 / 642 / 645 may fail; the PR is opened after the upload and is NOT merged here (the brief: it merges after #333, on 16 Dec; the
   checklist's "the PR is merged once npm test shows no new failures" is left to that merge); the website never deployed.

## Result
4:39 (279.33 s, 1920x1080, **60 fps**, 16760 frames), 62 staged shots, 2 camera moves, three renders (the last is the upload). Uploaded as
**YOfStnn1MbY** (https://youtu.be/YOfStnn1MbY), **SCHEDULED**: read back after the upload (`qa/readback.txt`): privacyStatus private, publishAt
**2026-12-16T01:30:00Z** (public then; EP17 goes public 2026-12-15T01:30Z), madeForKids true; the buddy thumbnail set (Momo, deep ocean blue,
BREATHE UNDERWATER?, chip P5); title 100 characters. Playlists (`--check` first, then read back): PLNNQRWTNOoB8 "TheOneApp, Explained · Primary
5" at position **25** (26 items) and PLPfEuT7l4KjI "TheOneApp, Explained" at position **136** (137 items) (0-based), both right after the new
P5 EP17 1q5LMMAw6Ug (24 / 135), at the end, once each; no other video moved. Chapters in the description (0:00, 0:24, 1:03, 1:39, 2:12, 2:57,
3:37, 3:56); `apply_chapters.py --only YOfStnn1MbY`: 0 of 0 would change, so no `--apply` (`qa/apply_chapters.txt`).
TheOneApp **PR #334** (https://github.com/shirtpapasg/TheOneApp/pull/334), branch `p5-18-respiratory-fish-explained` STACKED on #333
(`p5-17-respiratory-exhaled-explained`, its history untouched): one commit 63b741e, a new no. 18 entry right after no. 17 on the Respiratory
System shelf (the shelf reads 16, 17, 18; nine moments, keys O.respCirc, CH.respCirc, mix:respcirc:56, lab:p5-4-2a, lab:p5-4-3; M-26 and M-27 do
not fit this episode, so they are left out) and spelling list 18 (five pairs; 6 new Heart clips appended to spell.pack, 19,029,804 -> 19,102,233
bytes, 1139 clips). npm test 654: 651 pass; only 208 / 642 / 645 fail (616 passes). OPEN, not merged here (merge after #333, on 16 Dec). The
shared checkout left clean, detached at 1dc5ebe as found; the lock released only after. The final mp4 stays in RAM: `/dev/shm/p5ep18ex/p5ep18_ex.mp4`.
