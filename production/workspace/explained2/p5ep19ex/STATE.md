# P5 EP19 "The Circulatory System: Heart, Blood Vessels, Blood | What Is Your Heart Pumping? | P5 EP19": the NEW TheOneApp, Explained episode for P5 EP19. STATE (3 Dec 2026)

## v2 SOCRATIC REWRITE (19 Dec 2026): read this first

The teacher's rule: every scientific concept is worked out by the buddies in a 2-3 way exchange (a guess, the guess tested against something
they see, then a buddy says the idea); Heart only asks, points and names the textbook word afterwards. Same method as P5 EP16 v2 and EP18 v2.
The script is `SCRIPT_v2_socratic.md`; the 140 lines live in `script.py` (v1 kept as `script_v1.py`; the scene names are unchanged).
Everything below this section describes v1 (3 Dec) and still holds for the format, the cold open, the payoff, the cards and the close.

- Length 9:33.2 (573.217 s, 34,393 frames at 60 fps; v1 was about 4:50). Much longer than EP18 v2 (6:09): the zoom is 2:27 and the ride
  2:48. Loudness -16.1 LUFS, true peak -3.8 dBTP, 0 decode errors (`out/finish.log`).
- Output folder: `/home/user/render_store/p5ep19ex_fix` (`/dev/shm/p5ep19ex_fix` links to it): `p5ep19_ex.mp4`, `p5ep19_ex.srt` (258 cues),
  `p5ep19_thumb.jpg` (= `thumb_buddy.jpg`, `../thumb_p4ex.js` entry `p5ep19ex`, unchanged). `voice/` and `out/` here are symlinks into it
  (never committed). All voices made again with `make_voice.py` (EP18's version: bspeed, hesitation snapping; heart-tts venv).
- Upload entry: `production/youtube/fixed_uploads/p5ep19ex.json`, `publishAt: null` (the teacher picks the date). v1 was never uploaded.
  The playlist `after` is still EP18's paused v1 copy YOfStnn1MbY: point it at the EP18 v2 upload once that exists. The build uploads nothing.
- Shots: `s2.js` zoom and ride and the side, spot and answer parts of `s3.js` rewritten with the EP16/EP18 helpers now in `s1.js` (`act`,
  `chipS`, `host`, `cuWith`; `cuWith` takes an optional `cx`). Every buddy line shows that buddy talking with a round picture of what they
  notice, or as a talking host beside an insert. Key words: CIRCULATORY SYSTEM and BLOOD VESSELS pop at z101f, PUMPS at z103i (Heart names
  them after the buddies work them out). 109 shots, 2 moves, longest 9.62 s. `shotDeliver` takes `{off, away, host}` (ride and answer).
- Sound: `sound_cues.js` re-cued: a "hmm" after each of 12 guesses, a bell-ting near the end of each of 31 aha lines, a tagpop per chip.
- Checks on the final render: full decode 0 errors; frames = duration x 60; shot rules (census and video) ALL PASS; face-cover scan clean;
  hold check longest 9.75 s, none over 10 s; contact sheets every 2 s, all scenes, looked at. Fixed after the first render and re-rendered
  only the 16 chunks touched (5 s each; the rest stream-copied from the first render): the three-parts insert (the vessel sat over the heart),
  the cut-away vessel cropped in Basil's z106c panel, OXYGEN IN / CARBON DIOXIDE OUT chips under the bubbles and over faces at the lungs,
  the leg-muscle chips under Momo's bubble, riders that had hopped off still showing behind the buddies (now they fade into the muscle),
  Basil's a101c close-up (bubble squeezed at the frame edge; now on the left), and then Momo's a101b close-up moved to the right side
  (two same-layout close-ups in a row read as one 11.25 s hold; 2 more chunks re-rendered).
  Teacher's list: things animate (heart squeezes, drops flow, arrows grow, hosts talk); vessels are joined loops with no gaps; no text cut
  at the edges; the body outline's arms are joined; flows go the right way (lungs -> heart -> body -> heart -> lungs); no one walks.
  camera_motion_check prints FAIL with 3 "moving" shots (153 s the heart pushing blood, 228 s and 244 s close-ups with the breathing lung
  panel) that are NOT camera moves: no camera code there, only animation inside the shot (the same checker issue as EP18 v2).
- Rebuild: `make_voice.py` (heart-tts venv), `build_tl.py 1`, `node dump_cues.js 1`, `node song.js 1`, `node ../kit/bubble_layout.js . 1`
  + `python3 fixbub.py`, `shot_check.js` + `shot_rules.py`, `../qa/face_cover_scan.js`, then `./run_render.sh`.

Built line for line from the vault script `Plans/videos/P5-new/p5_ep19_explained_script.md` (v6) on the template `../p5ep18ex/` (copied; never
edited p4ep* or other p5ep*). The teacher (1 Dec): "all the primary 5 videos will be put scheduled. One day upload 1 video from episode 3
onwards". Built with the 1 Dec rules (the 10 % countdown music, the card readers, three MY NOTES statements), the 3 Dec rules (a buddy never
speaks without a moving mouth; every speech bubble starts with a capital letter; every insert on its own ground) and the 30 Nov app slot rule.
**Status: see "Result" at the end.**
There is NO old P5 video on this topic (no old no. 19): nothing old is touched, no `replaces` / `retire_old` in `upload_ex.json`; the app gets a
new `no: 19` entry (no `was`) right after no. 18 on the 'Respiratory System' shelf.
Shared files used, not changed: `../transitions.js` (style **"flow"** = Flow Rush, tint **"blood"**), `../subscribe_end.js`, `../qa/*`, `../kit/*`.
Shared file changed (backward compatible): `../thumb_p4ex.js` (a new `p5ep19ex` entry only).
The places and props: new code art in `p5e19art.js` (every name ends in 519), loaded after `p5e18art.js`: the school field before PE with a
bench (`BG.field519`, `FIELD519`), Basil's water bottle and sandwich (`bottle519`, `sandwich519`; held in his sitting painting:
`heldBottle519`, `heldSandwich519`), the heart as an ORGAN (`heart519`: maroon, rounded, two short blood vessels at the top, it beats; never a
love-heart symbol, never chambers or valves), the circulatory system in a neutral body outline (`body519`: the heart, the red blood vessels to
the head, the fingers and the toes, the faint lungs, flow chevrons), a drop of blood with word riders (`drop519`, `riders519`, `tag519`), one
blood vessel cut away (`vesselCut519`), the blood's loop (`loop519`), the ride sets (`rideTube519`, `rideLung519`, `rideHeart519`,
`rideMuscle519`), the card pictures (`cardPic519`) and Pip's easel (`easelP519`, three statements, line 1 wrong). No logos anywhere. P5 words
only: "blood vessels", never the secondary-school names of the three kinds; no chambers; no gas drawn as visible (the gases are words on chips,
arrows and word riders on the drop, never dots).

## THE COLD OPEN AND THE PAYOFF
- **Basil's action:** frame 0: the school field before PE; Basil (his sitting painting, noreact) big on the bench taking a huge deep breath
  (white breath lines rush in, HUFF!), his water bottle and sandwich pushed far along the bench; WHAT IS YOUR / HEART PUMPING? in frame 0.
  Basil: "Deep breaths only. Blood carries only oxygen, so no water needed. Obviously."; Pip: "Basil, what are you doing?"; Momo: "Ooh! I breathe
  in air, so my blood carries air!"; Pip: "Um... what about your lunch?"; Heart (17.0 s): "Hello, I'm Heart! Hmm... what is your heart pumping?
  Let's investigate!". (BLOOD pops on Basil's first line: the script's choice, the first time the key word is said.)
- **The payoff:** a short WIDE on the field (4:05: Basil on the bench drinks his water, GLUG!, Pip and Momo cheering), then the MEDIUM: Basil
  close with his sandwich: "So THAT's how! Oxygen, digested food and water, all carried by the blood!".
- **The spot the mistake is a different misconception** (cold open: blood carries only oxygen, or carries air; Pip's notes: the lungs pump
  blood). Basil (the cold-open buddy) picks his wrong idea (card 3, only oxygen); Momo 2 (air); Pip 1 (right). Score YOU +1 and Pip +1 for card 1.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged): in the lock-in ring and the arms-crossed ring the beds go to x0.1, the
  ticks and the bell stay at full level, the music returns after the bell. Measured (`qa/ring_music.txt`): ring 1 (39.58-45.58 s) music bus
  -43.3 dB (would be -23.3 dB at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB; ring 2 (201.39-206.39 s) music bus -43.6 dB (would be
  -23.6 dB: x0.10), ticks + bell -21.4 dB.
- **Card readers = the buddy who learnt it** (never Heart, never two cards back to back, each with the reader's own "Say it with me!"):
  - card 1 ("The human circulatory system is made up of heart, blood vessels and blood.") **Pip** (1:34): he asked about the heart in the
    beat before ("Um... is it about the size of my fist?");
  - card 2 ("Blood flows from the lungs to the heart.") **Basil** (2:01): he found the red river from the lungs ("Red walls. A red river.
    Obviously.");
  - card 3 ("Blood is then pumped by the heart to the rest of the body through the blood vessels.") **Momo** (2:14): she saw the blood
    pumped out to the body ("Ooh! We are at a leg muscle!");
  - card 4 ("From these body parts, the blood then flows back to the heart.") **Pip** (2:36): he got the way back ("Um... round and round!
    Time to go!"). Pip reads cards 1 and 4, never back to back (Basil and Momo between).
- **MY NOTES with three statements**, one wrong, on **line 1** (EP17 line 3, EP18 line 2): 1 "The lungs pump blood around the body." (the
  mistake: "lungs pump" struck in red, the green rewrite "The heart pumps blood around the body."; Heart: "The heart pumps blood! In the lungs,
  oxygen enters the blood."), 2 "The heart, blood vessels and blood make up the circulatory system." (correct), 3 "Blood flows from the lungs to
  the heart." (correct). Pip reads all three (his notes) and is shy through the ring and the fix (keepPose only while silent; his talking
  painting on "Um... oops. Heart, not lungs."). Momo reads the cream MARK SENTENCE strip.
- **A buddy never speaks without a moving mouth:** no keepPose on any speaking buddy; Basil holding the bottle or the sandwich stays in his
  sitting (talking) painting with noreact; `qa/shot_rules.py` "(+) a buddy never speaks without a moving mouth": ok on the census and on the video.
- **Every speech bubble starts with a capital letter** (`lib.js` `say()`, as EP18; checked on the stills).

## Other build decisions
- The ZOOM IN! (move 1, from the body outline onto the chest): the body outline (the heart, the blood vessels, the blood lit; CIRCULATORY SYSTEM
  and BLOOD VESSELS pop), the trio by the big outline on the stage ("Let's look closer. ZOOM IN!"), the zoom through onto the chest, the maroon
  heart red-traced (THUMP-THUMP!; HEART, IN THE CHEST, A STRONG MUSCLE; PUMPS pops), Pip's close-up with the heart in a round panel (FIST-SIZED?),
  the blood vessels branching to the fingers and the toes (TUBES, TO EVERY PART), one blood vessel cut away (BLOOD, FLOWS INSIDE). Each insert on
  its own ground.
- The ride (Flow Rush, tint blood, move 2): SHRINK! onto a drop of blood (SPLOOSH!), Basil "Red walls. A red river. Obviously.", at the lungs
  (OXYGEN IN, CARBON DIOXIDE OUT as arrows and word riders), into the heart (THUMP-THUMP!, LUNGS -> HEART), out to the body (WHOOSH!, HEART ->
  BODY), at a leg muscle (OXYGEN, DIGESTED FOOD and WATER hop off, CARBON DIOXIDE hops on), back darker (WHEEE!, BODY -> HEART -> LUNGS), Pip
  "Um... round and round! Time to go!", POP! back to the stage.
- The side by side: two blood vessels cut away (FROM THE LUNGS bright red | FROM THE BODY darker red), two round panels (MORE OXYGEN | MORE
  CARBON DIOXIDE), the two drops (BOTH GASES, DIFFERENT AMOUNTS, BOTH RED!), Basil's close-up "Same blood. A different load. Noted.".
- The answer: card 1 THE ANSWER; a drop at a muscle (OXYGEN, DIGESTED FOOD and WATER go in; CARBON DIOXIDE CARRIED AWAY); AIR, a mix of gases,
  only OXYGEN rides the drop (ONE GAS FROM THE AIR, NOT THE AIR ITSELF); YOU +1, Pip +1; Momo's close-up "Ooh. Oxygen, not air. Got it.".
- The shelf is EXACTLY the new P5 spelling list 19 (BLOOD, HEART, DIGESTED FOOD, CIRCULATORY SYSTEM, BLOOD VESSELS, PUMPS) in the order first
  said; pops never over a face and never in the shelf corner; the read-along reads the same order (= the pop order) in three shots (each under 10 s).
- No line over 8 s (longest 6.42 s, a101).
- The upload description: the script's draft with the sentence naming the three kinds of blood vessels removed (banned words); the standards
  cited are NGSS MS-LS1-3 (body systems interacting) and 4-LS1-1 (internal structures that support survival); no banned word in the description
  or the tags. Chapters re-timed from the built timeline (each scene start, rounded up to the second).
- Global names: `SY` and `BW` clash with `ep9art.js` (loaded on the same page), so this episode's are `SY19` and `BW19`.

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `../kit/shot_check.js
. out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `node qa/face_cover_scan.js p5ep19ex 1 0-289.914`
(from explained2) -> `./run_render.sh` (60 fps) -> the checks; all of it then the upload: `bash rebuild_and_upload.sh`. `voice/` and `out/` are
links into /dev/shm/p5ep19ex/ (git-excluded), and so are the `audio`, `bg`, `spr` links.

## The visual review (before the render, and on the render)
Stills every 2 s before the render (`probe.js` under the render lock; cleared from RAM after the review), viewed in rounds, plus a page-error
smoke pass every 0.25 s. Found and fixed before the render: the big question text over the logo and the score (fitted and moved); the body
outline under the shelf (moved left, smaller); Pip's fist panel under the shelf (moved); the lung chips on the logo and the score (moved down);
the side by side's right column under the shelf (columns moved left); the green rewrite clipped on the easel (the clip widened); Basil and Pip
overlapping in the spot MEDIUM (re-spaced); the riders at the muscle hopping before the shot and over the label (re-timed, the label moved);
Pip and Momo overlapping in the cold-open and payoff WIDEs (re-spaced); a stray straight red trace on the blood-vessel cut-away (a capsule trace).
Then frames every 2 s from each render (`/dev/shm/p5ep19ex/v1/`, 145 frames, sheets `grp_01..10`) and the cut sheets
(`/dev/shm/p5ep19ex/cuts/cut_1..5`, two frames per cut, 65 cuts), all looked at.
**Two renders.** Render 1 (21:14): every check passed, but the frames showed the lungs shot's purple CARBON DIOXIDE OUT arrow ending just
under the score bar and the green OXYGEN IN arrow starting just under the logo. Render 2 (the final): both arrows shortened to start / end at
y 215-225 (`p5e19art.js` rideLung519), clear of the logo, the score bar and the chips (still `lungfix_116.50` checked before the render, frame
116.5 s of the final checked after). No other change between the renders; every check re-run on render 2. The shelf slides aside during the
two camera moves and the card intros (a frame or two of it at the right edge on the cut sheets: the template's slide, as EP18).

## THE PRE-UPLOAD CHECKLIST
Evidence: RAM `/dev/shm/p5ep19ex/` (`v1/` every 2 s from the final video, sheets `grp_*`; `cuts/cut_*` two frames per cut), `qa/` (every
check's output), the ffprobe line. Copied from the vault's `Reference/Explained-Checklist.md` (19 items) and filled before the upload. All 19 PASS.

1. **Cold open: PASS.** 0:00 the school field before PE: Basil on the bench taking a huge deep breath (HUFF!), his water bottle and sandwich
   pushed away; WHAT IS YOUR HEART PUMPING? in frame 0; Basil "Deep breaths only. Blood carries only oxygen, so no water needed. Obviously.";
   Pip "Basil, what are you doing?"; Momo "Ooh! I breathe in air, so my blood carries air!"; Pip "Um... what about your lunch?"; Heart (17.0 s)
   "... Let's investigate!"; his mistake leads to the pick (card 3).
2. **The pick: PASS.** THE BIG QUESTION; the body outline with a drop of blood (A DROP OF BLOOD, CARRIES WHAT?); "What does blood carry to every
   part of your body?"; three numbered cards with pictures (1 OXYGEN, DIGESTED FOOD AND WATER, 2 AIR, 3 ONLY OXYGEN), the ring (6 s + bell, music
   at 10 %), LOCKED IN!, the four-face score bar; the buddies reveal after the viewer with a reason each (Momo 2 "We breathe it in, so the blood
   carries it!", Basil 3 "Blood is for breathing. Obviously.", Pip 1 "Our toes need to eat."); the wrong idea rotates (EP18 Momo's bowl; here
   Basil's lunch).
3. **ZOOM IN! (move 1): PASS.** From the body outline onto the chest (ZOOM!); one part at a time, lit, red-traced, labelled: the heart (HEART, IN
   THE CHEST, A STRONG MUSCLE, THUMP-THUMP!), Pip's fist-size question, the blood vessels to the fingers and toes (rings traced; TUBES, TO EVERY
   PART), one blood vessel cut away (BLOOD, FLOWS INSIDE, the trace round it).
4. **The ride (move 2): PASS.** Flow Rush SHRINK! and POP! back (`TRS = "flow"`, `TRT = "blood"`, the theme map's "plant and human systems"):
   onto a drop of blood (SPLOOSH!), at the lungs (OXYGEN IN, CARBON DIOXIDE OUT: arrows and words, never dots), into the heart (LUNGS -> HEART),
   out to a leg muscle (HEART -> BODY, TO THE REST OF THE BODY; oxygen, digested food and water hop off, carbon dioxide hops on), back darker
   (BODY -> HEART -> LUNGS), POP! back to the stage. shot_rules moves 2; camera_motion_check RESULT: PASS (0 moving shots; 61 still shots, the largest travel in a still shot 44 px: single frames).
5. **Side by side: PASS.** SIDE BY SIDE: two blood vessels cut away (FROM THE LUNGS bright red | FROM THE BODY darker red); two round panels
   (MORE OXYGEN | MORE CARBON DIOXIDE); BOTH GASES, DIFFERENT AMOUNTS, the two drops red-traced, BOTH RED!; Basil's close-up (SAME BLOOD, A
   DIFFERENT LOAD). Each shot on its own ground (cream, navy, mint, plum).
6. **Spot the mistake: PASS.** Pip's MY NOTES easel with THREE statements, line 1 wrong (a different misconception from the cold open's);
   "One of these is wrong. Spot the mistake? Cross your arms!" and the ring (5 s + bell, music at 10 %); the red strike through "lungs pump" and
   the green "The heart pumps blood around the body."; Pip shy through the ring and the fix (his talking painting on "Um... oops. Heart, not
   lungs."); Momo reads the strip; YOU +1 only, the buddies nothing.
7. **The answer and the score: PASS.** Card 1 THE ANSWER ("Number one: oxygen, digested food and water!"); a drop at a muscle (OXYGEN, DIGESTED
   FOOD and WATER go in, CARBON DIOXIDE CARRIED AWAY); AIR, a mix of gases (ONE GAS FROM THE AIR, NOT THE AIR ITSELF); YOU +1, Pip +1 (YOU 2 :
   Pip 1 on the bar); Momo "Ooh. Oxygen, not air. Got it."
8. **Say it with me: PASS.** Four P3 Mark Sentence cards, one sentence each (word for word as the script), "1 of 4" to "4 of 4", footer "Primary 5
   Science · Systems · Respiratory and Circulatory Systems: the circulatory system", each with its reader's own "Say it with me!": card 1
   **Pip** (1:34), card 2 **Basil** (2:01), card 3 **Momo** (2:14), card 4 **Pip** (2:36); never Heart, never back to back (lines between each
   pair); each intro over an earlier set (the body outline; the ride WIDE; the blood vessel; the loop), never the shot just before.
9. **The key-word shelf: PASS.** Top right under the score pill; exactly the new spelling list 19 (BLOOD, HEART, DIGESTED FOOD, CIRCULATORY
   SYSTEM, BLOOD VESSELS, PUMPS), popping in the order first said, each with the chime, landing on the shelf before the next cut; no pop over a
   face (face_cover_scan "no face covered"), none in the shelf corner; the read-along reads the same order as the pops.
10. **The close: PASS.** The payoff opens on a short WIDE (4:05, Basil drinks his water, GLUG!), then the MEDIUM "So THAT's how! Oxygen, digested
   food and water, all carried by the blood!" (Basil, the cold-open buddy, does it right); "Tell someone at home!" (4:13); the read-along (six,
   each pill lit as it is read, in three shots); "Now you know!" held about 2 s before the like and subscribe beat for grown-ups.
11. **Thumbnail: PASS.** Basil (his plain surprised painting, no items) big; a saturated TANGERINE ORANGE burst; WHAT'S IT / PUMPING? (question
   words, never the answer); a maroon ORGAN heart (never a love-heart symbol) and a big ? on a pale panel; chip P5. The video before it in both
   playlists (YOfStnn1MbY, P5 EP18) is Momo on deep ocean blue: buddy and colour differ. `thumb_buddy.jpg` (THUMBNAIL_V2 style, `../thumb_p4ex.js`
   entry `p5ep19ex`).
12. **No items: PASS.** Stills and sheets: Momo plain, Pip without goggles, Basil plain, only the teacher's paintings (shot_rules: every Basil
   draw from basil_*); the bottle and the sandwich are held only in Basil's sitting (talking) painting; no broken or cut-off parts on any buddy
   shot (shot_rules 0 crops). **A buddy never speaks without a moving mouth: PASS** (shot_rules on the census and on the video).
13. **Shots and timing: PASS.** shot_rules ALL RULES PASS on the census (`qa/shot_rules_census.txt`: 66 shots, 0 cuts inside lines, 0 cropped
   faces / bubbles / sound-words, longest shot 8.02 s, 2 moves) and on the video (`qa/shot_rules_video.txt`: ALL RULES PASS); every line under
   8 s (longest 6.42 s, a101); hold_check longest 8.00 s (16.50-24.50, Heart's welcome WIDE), 0 over 10 s (`qa/hold_check.txt`); face_cover_scan "no face covered"
   (`qa/face_cover_scan.txt`); sound-words inside the frame; consecutive shots differ; no empty shot.
14. **The file: PASS.** ffprobe `1920,1080,60/1,17395` (289.92 s); -16.1 LUFS, true peak -3.7 dBTP (ebur128 peak=true), 0 decode errors (`qa/finish.txt`).
   The mix (`qa/mix_check.txt`): **0 NaN samples** (0 inf), quietest second -32.6 dB, none below -40 dB (music under the whole episode), peak
   0.66; 152 sound events, 0 value-taking cues without a value. **Countdown music at 10 %:** ring 1 (39.58-45.58 s) music bus -43.3 dB (x0.10),
   ticks + bell -22.0 dB; ring 2 (201.39-206.39 s) -43.6 dB (x0.10), ticks + bell -21.4 dB (`qa/ring_music.txt`).
15. **Science: PASS.** The circulatory system is the heart, the blood vessels and the blood; the heart is a strong muscle in the chest that pumps
   blood; blood vessels are tubes that reach every part of the body; blood carries oxygen, digested food and water to all parts of the body and
   carries carbon dioxide away; at the lungs oxygen enters the blood and carbon dioxide is removed; blood flows lungs -> heart -> body -> heart
   -> lungs; blood from the lungs has more oxygen, from the body more carbon dioxide, both carry both gases in different amounts and both are
   red; blood carries oxygen, one gas from the air, not the air itself; the heart is drawn as an organ, never a love-heart, never chambers. P5
   vocabulary: none of particles, molecules, xylem, phloem, photosynthesis, artery, vein, capillary, chambers on screen, in the description or in
   the tags; the four card sentences word for word.
16. **Spelling list: PASS.** Six words, all the real key words (blood, heart, digested food, circulatory system, blood vessels, pumps);
   circulatory system is an existing pair; `add_spell_clips.py` linted the six pairs clean (12 lines: 4 already had Heart's clip, the
   circulatory system pair and the words "Heart." and "Blood vessels."), recorded the 8 others with `--check` (VERDICT: the recipe reproduces
   Heart's spelling voice; spell.pack 19,102,233 -> 19,211,267 bytes, 1147 clips); each sentence holds its word once and no other form of it.
17. **Title: PASS.** "The Circulatory System: Heart, Blood Vessels, Blood | What Is Your Heart Pumping? | P5 EP19" (91 characters).
18. **Upload: PASS (as configured).** A NEW upload, Made for Kids; SCHEDULED: `publishAt` 2026-12-17T01:30:00Z, `--check` prints "private until
   2026-12-17T01:30:00Z"; no EP19 copy on the channel (read-only just before the upload: the newest 50 uploads, both playlists and
   explained_uploaded.json, `qa/playlists_read.txt`); the playlists read 3 Dec: PLNNQRWTNOoB8 (26 items, YOfStnn1MbY last at 25) and PLPfEuT7l4KjI
   (137 items, YOfStnn1MbY last at 136); 'after' YOfStnn1MbY in both (`--check`: positions 26 and 137, `qa/upload_check.txt`); chapters in the
   description (8, each at least 10 s, timed from the built timeline: 0:00, 0:25, 1:04, 1:43, 2:44, 3:04, 3:43, 4:05), the grown-ups line after
   the first paragraph; no banned word in the description or tags; the sentence naming the three kinds of blood vessels removed; NGSS MS-LS1-3 and
   4-LS1-1 cited (both about body structures and systems).
19. **App: PASS (the entry's url is set after the upload, with the new id).** TheOneApp branch `p5-19-circulatory-heart-explained`, STACKED on
   EP18's `p5-18-respiratory-fish-explained` (PR #334): a NEW `no: 19` entry right after no. 18 on the 'Respiratory System' shelf (no `was`,
   never an 'NB' entry), and spelling list 19 = the six key words right after list 18, with Heart's clips for the five new pairs; npm test: only
   208 / 642 / 645 fail; the PR is opened after the upload and is NOT merged here (the brief: it merges after #334, on 17 Dec; the checklist's
   "the PR is merged once npm test shows no new failures" is left to that merge); the website never deployed.

## Result
4:50 (289.92 s, 1920x1080, **60 fps**, 17395 frames), 66 staged shots, 2 camera moves, two renders (the second is the upload). Uploaded as
**WFH85F1K9sA** (https://youtu.be/WFH85F1K9sA), **SCHEDULED**: read back after the upload (`qa/readback.txt`): privacyStatus private, publishAt
**2026-12-17T01:30:00Z** (public then; EP18 goes public 2026-12-16T01:30Z), madeForKids true, duration PT4M50S; the buddy thumbnail set (Basil,
tangerine orange, WHAT'S IT PUMPING?, a maroon organ heart, chip P5); title 91 characters. Playlists (`--check` first, then read back):
PLNNQRWTNOoB8 "TheOneApp, Explained · Primary 5" at position **26** (27 items) and PLPfEuT7l4KjI "TheOneApp, Explained" at position **137** (138
items) (0-based), both right after the new P5 EP18 YOfStnn1MbY (25 / 136), at the end, once each; no other video moved. Chapters in the
description (0:00, 0:25, 1:04, 1:43, 2:44, 3:04, 3:43, 4:05); `apply_chapters.py --only WFH85F1K9sA`: 0 of 0 would change, so no `--apply`
(`qa/apply_chapters.txt`).
TheOneApp **PR #335** (https://github.com/shirtpapasg/TheOneApp/pull/335), branch `p5-19-circulatory-heart-explained` STACKED on #334
(`p5-18-respiratory-fish-explained`, its history untouched): two commits, c9b641c (a new no. 19 entry right after no. 18 on the Respiratory
System shelf, the shelf reads 16, 17, 18, 19; ten moments, keys O.respCirc, CH.respCirc, M-26, mix:respcirc:58, mix:respcirc:59, lab:p5-4-4,
lab:p5-4-5, lab:p5-4-7; spelling list 19, six pairs, 8 new Heart clips appended to spell.pack, 19,102,233 -> 19,211,267 bytes, 1147 clips) and
98599a6 (the link to WFH85F1K9sA). npm test 654: 651 pass; only 208 / 642 / 645 fail (616 and 618 pass). OPEN, not merged here (merge after
#334, on 17 Dec). The shared checkout left clean, detached at 1dc5ebe as found; the lock released only after. The website never deployed.
Vault: journal 2026-12-03, `Reference/YouTube-Upload-Kit-P5.md`, `Reference/Projects-and-Status.md`, `Plans/videos/P5-new/README.md` (EP19
built), the five new pairs in `tools/kits/heart-spell-clips/new_pairs.json`, the name-clash lesson in `Reference/Video-Pipeline.md` (5b0a815).
The final mp4 stays in RAM: `/dev/shm/p5ep19ex/p5ep19_ex.mp4`.
