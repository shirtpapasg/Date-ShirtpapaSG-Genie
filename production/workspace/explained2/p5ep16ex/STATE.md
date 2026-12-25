# P5 EP16 "Respiratory System: Nose, Windpipe, Lungs, Nitrogen | What Is Most of the Air You Breathe? | P5 EP16": the NEW TheOneApp, Explained episode for P5 EP16. STATE (3 Dec 2026)

## v2 SOCRATIC REWRITE (17 Dec 2026): read this first

The teacher's rule (17 Dec): every scientific concept is worked out by the buddies in a 2-3 way exchange (a guess, the guess tested against
something they see, then a buddy says the idea); Heart only asks, points and names the textbook word afterwards. The script, with a table of
how each concept is reached and by which buddy, is `SCRIPT_v2_socratic.md` (written from the built timeline); the lines live in `script.py`.
Everything below this section describes v1 (3 Dec) and still holds for the format, the cold open, the payoff, the cards and the rules,
except where this section says otherwise.

- Length 7:30.1 (450.067 s, 27,004 frames at 60 fps; v1 was 5:08.3). Loudness -16.1 LUFS, true peak -3.4 dBTP, 0 decode errors (`qa/finish.txt`).
- Output folder: `/home/user/render_store/p5ep16ex_fix` (`/dev/shm/p5ep16ex_fix` links to it) (`p5ep16_ex.mp4`, `p5ep16_ex.srt`, `p5ep16_thumb.jpg`).
  `voice/` and `out/` in this folder are symlinks into it (never committed). All voices were made again with `make_voice.py` (the old
  audio was lost). `run_render.sh` and `finish.sh` now point at the `_fix` folder.
- Upload entry: `production/youtube/fixed_uploads/p5ep16ex.json` (publishAt 2026-12-20T00:00:00Z). The build uploads nothing. The OLD
  video Xsq8cdiGUzs is still never touched.
- Key-word order (shelf, read-along, description): oxygen, carbon dioxide, nitrogen, nose, windpipe, lungs, respiratory system, water vapour.
- Art (`p5e16art.js`): the body picture has natural skin tones, arms joined at the shoulders and a body that carries on below the chest
  (it was a pale blue bust); the jar is drawn empty (no gas dots: air is never drawn); mucus (pale glossy patches with dust stuck in it)
  on the nose walls; the head blinks; the clouds drift.
- New pictures: the air from the jar as 100 squares (78 blue nitrogen, 21 green oxygen, 1 pink "other gases"), counted by Basil and Pip;
  two thermometers (outside the nose, past the nose); the nose cut away catching dust; the textbook sentence strip for gas exchange.
- Shots: `s2.js` (zoom and ride) was written again; the side, spot and answer parts of `s3.js` were replaced. Shared helpers in `s1.js`:
  `act`, `chipS` (a chip kept 40 px inside the frame), `host`, `cuWith` (a close-up with a round picture panel).
- Sound: `sound_cues.js` re-cued for the new beats (the bell-ting marks each "aha"). Some old effect files are missing from
  `workspace/sau/sfx` (for example `ep06_squish.wav`); `song.js` now skips a missing effect file instead of stopping, and the cues here
  use only effects that exist.
- Checks run on the v2 render: ffmpeg full decode 0 errors; frames = duration x 60; shot rules (census and video) all pass; face-cover
  scan clean; hold check (no hold over 10 s) and camera-motion check pass; captions hold the same words as the voiced lines and every
  cue starts inside its line; contact sheets of the final video looked at.
- Checker fixes (18 Dec): Heart no longer tells any idea. Momo says what the hairs and the mucus do; Pip works out the lung is not
  empty too; Pip reads the gas-exchange sentence; Pip says "the nose filters, warms and moistens the air"; water vapour is found by
  breathing on the cold jar (Basil sees drops, Pip reasons the water was in the air as a gas; Heart only names it). Captions come from
  `make_srt.py` (one cue per sentence; a long sentence is cut at a comma, never inside "carbon dioxide"; "Um..." joins its sentence; no
  cue under 0.6 s; no doubled cue; a capital only where a sentence starts). "moistens" keeps its own sound (MOY-suhnz): the respelling
  "moist-ens" made the voice say MOIST-ENZ, which speech recognition heard as "most hands" and "moist ends". Pip's two lines now say
  the list with a comma pause, 6 % slower (script opts `bspeed`), and a forced-choice check (pocketsphinx with a grammar of sound-alike
  words) hears "moistens" in both. Basil's mouth line was reworded ("mouth" is recognised). The lock-in card and the thumbnail words sit
  40 px or more inside the frame (`thumb16.js` makes the thumbnail). The stamp on "nitrogen!" is now a soft pop after the word and
  the "Now you know!" hit is `blastsoft`. The two quiet gaps in the cold open and the pick are shorter and carry sounds; the pick
  cards bob.
- Second pass (18 Dec, the checker's list verified on the 00:50 render, then one more render): the mid-line "Um..." in p103 ("One.
  Um... nitrogen?") was aligned 0.8 s early, so its caption showed before Pip said it; `make_voice.py` now moves a mid-line hesitation
  onto its own stretch of speech (`snap_hesitations`). Measured on the mix stems: the two former quiet gaps carry music and effects
  (-18 and -21 dB RMS); the soft pop after "nitrogen!" peaks 13 dB under Heart's line, `blastsoft` 15 dB under the shouted "Now you
  know!". Speech-bubble outlines sit at the kit's 16 px from an edge, their words 58 px or more inside. Speech bubbles keep off the
  round picture panels: `roundPanel` (`s2.js`) now carries an invisible `data-obst` mark that `kit/bubble_layout.js` avoids (Momo's
  windpipe line hid 44 % of the windpipe picture, Basil's mouth line 22 % of his; 8 bubble pages moved, each now covers 1 % or less).
  `run_render.sh` uses two workers (WORKERS=n), deletes old chunks first (render.js would reuse them) and makes the
  `/dev/shm/p5ep16ex_fix` link again after a container restart. The files in `qa/` are refreshed for v2 (`qa/mix_check.txt`: 0 NaN,
  276 sound events).
- Left as is: the cold open, pick and payoff lines are v1 (Basil's and Momo's wrong ideas there are the guesses the answer scene tests).
Built line for line from the vault script `Plans/videos/P5-new/p5_ep16_explained_script.md` (v6) on the template `../p5ep15ex/` (copied; never
edited p4ep* or other p5ep*). The teacher (30 Nov): "i need a full replacement of all the primary 5 and 6 videos"; (1 Dec) "all the primary 5
videos will be put scheduled. One day upload 1 video from episode 3 onwards". Built with the three 1 Dec rules (the 10 % countdown music, the
card readers, three MY NOTES statements) and the 3 Dec rule (a buddy never speaks without a moving mouth). **Status: see "Result" at the end.**
There IS an OLD P5 video on this topic: **Xsq8cdiGUzs** "Air Is Only About 21% Oxygen. What's The Rest?" (the old P5 no. 16). It is never
touched: no edit, no visibility change, no playlist move, no `replaces` / `retire_old` in `upload_ex.json`; its app entry (no. 16) stays as it is,
and the new episode gets its own entry `no: '16B'` right after it on the 'Respiratory System' shelf.
Shared files used, not changed: `../transitions.js` (style **"flow"**, tint **"water"**: the pale blue reads as air), `../subscribe_end.js`,
`../qa/*`, `../kit/*`. Shared file changed (backward compatible): `../thumb_p4ex.js` (a new `p5ep16ex` entry only).
The places and props: new code art in `p5e16art.js` (every name ends in 516), loaded after `p5e15art.js` (it reuses EP18's thermometer): the park
hilltop lookout with a picnic table (`BG.hill516`), the clear glass jar of air with its screw lid (`jar516`; nothing drawn inside: air is never
drawn; the label only in the payoff) and Basil holding it in his sitting painting (`heldJar516`), the respiratory system in a neutral body outline
(`resp516`: nose, windpipe, two lungs; no mouth, no heart), the head in profile (`head516`), the ride grounds (inside a nostril, down the ringed
windpipe, the spongy lung, one tiny red blood vessel beside the air with an OXYGEN stream in and a CARBON DIOXIDE stream out, the sky outside the
nose), the nose cut away in a face in profile (`noseCut516`, hairs with dust caught), dust specks, the 100-square grid (`grid516`), the card
pictures (`cardPic516`) and Pip's easel (`easelP516`, three statements, line 2 wrong). No logos anywhere.

## THE COLD OPEN AND THE PAYOFF
- **Basil's action:** frame 0: the hilltop lookout; Basil big, screwing the lid onto a clear glass jar (TWIST!), WHAT IS MOST OF THE AIR YOU
  BREATHE? in frame 0. Basil: "Fresh hilltop air, in a jar. Pure oxygen. That's what breathing is for. Obviously." (OXYGEN pops). Pip: "Basil,
  what are you doing?"; Momo: "Ooh! I thought air was mostly carbon dioxide." (CARBON DIOXIDE pops); Pip: "Um... is air really just one gas?";
  Heart (19.9 s): "Hello, I'm Heart! Hmm... what is most of the air you breathe? Let's investigate!".
- **The payoff:** a WIDE on the hilltop (Basil presses a new label onto his jar, STICK!: AIR · MOSTLY NITROGEN · ABOUT 21 IN 100 OXYGEN), then
  the MEDIUM: Basil "So THAT's how! Mostly nitrogen, about a fifth oxygen. My jar, labelled right!".
- **The spot the mistake is a different misconception** (cold open: air is pure oxygen; Pip's notes: the mouth is part of the respiratory
  system). Basil (the cold-open buddy) picks his wrong idea (card 2, oxygen); Momo 3 (carbon dioxide); Pip 1 (right: nitrogen). Score YOU +1 and
  Pip +1 for card 1.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged): in the lock-in ring (42.65 -> bell 48.65 s) and the arms-crossed ring
  (187.59 -> bell 192.59 s) the beds go to x0.1, the ticks and the bell stay at full level, the music returns after the bell. Measured
  (`qa/ring_music.txt`): ring 1 music bus -43.4 dB (x0.10, -20 dB), ticks + bell -22.0 dB; ring 2 music -43.2 dB (x0.10), ticks + bell
  -21.4 dB. Every sound cue that takes a value has one (167 events, 0 without).
- **Card readers = the buddy who learnt it:** card 1 ("Air enters the body through the nose.") **Basil** (he sees the nose hairs catching dust
  on the ride: "Nose hairs. Catching dust. Very tidy."); card 2 ("The air then passes through the windpipe and into the lungs.") **Pip** ("Um...
  it's so spongy in here!"); card 3 ("We breathe in air, which is made up of different gases.") **Momo** (she thought air was mostly carbon
  dioxide: one gas; she learns it is a mixture); card 4 ("Some of these gases are nitrogen, oxygen, carbon dioxide and water vapour.") **Basil**
  ("Mostly nitrogen. All this time. Noted."). Each card has its reader's own "Say it with me!". Never Heart.
- **MY NOTES with three statements**, one wrong, on **line 2** (EP13 line 2, EP14 line 1, EP15 line 3): 1 "The nose filters, warms and moistens
  the air." (correct), 2 "The mouth is part of the respiratory system." (the mistake: "respiratory" struck in red, the green rewrite "The mouth is
  part of the digestive system."; Heart: "The mouth belongs to the digestive system! In the respiratory system, air enters through the nose."),
  3 "The windpipe lets air move between the nose and the lungs." (correct). Pip reads all three (his notes; each line lights as he reads it) and
  is shy through the ring and the fix (keepPose only while silent; his talking painting on "Um... oops. The mouth is for food."). Momo reads the
  cream MARK SENTENCE strip ("The human respiratory system is made up of nose, windpipe and lungs.").
- **A buddy never speaks without a moving mouth (teacher, 3 Dec):** no keepPose on any speaking buddy; Basil holding the jar stays in his sitting
  (talking) painting with noreact, never keepPose; `qa/shot_rules.py` "(+) a buddy never speaks without a moving mouth": ok on the census and on
  the video.

## Other build decisions
- P5 science vocabulary: never particles or molecules (the ride's gas exchange is drawn as two streams with arrows, never dots); water vapour is
  never drawn; blood always red; nose, windpipe and lungs only (never alveoli, bronchi, trachea, capillary, artery or vein); the mouth belongs to
  the digestive system and is never drawn in the respiratory outline. The upload description and tags hold none of the banned words.
- The ZOOM IN! (move 1, from the hilltop wide onto the nose): the whole system (EVERY BREATH, RESPIRATORY SYSTEM pops), the nose lit and
  red-traced (NOSE pops: AIR IN, FILTERS, WARMS, MOISTENS), Momo's close-up "Ooh! Like a tiny air cleaner?", the windpipe (WINDPIPE pops: BETWEEN
  THE NOSE AND THE LUNGS), the two lungs (LUNGS pops: ONE ON EACH SIDE OF THE CHEST).
- The ride (Flow, tint water, move 2): SHRINK! into the nostril of a big model head on the picnic table (SNIFF!: hairs catching dust), swept along
  (WHOOSH!), card 1 (Basil), down the windpipe (WHOOOSH!), the spongy lung (SQUISH!), card 2 (Pip), one tiny red blood vessel: OXYGEN INTO THE
  BLOOD, CARBON DIOXIDE REMOVED (streams and arrows), the way out (up the windpipe, out through the nose), "Wheee! Time to go!", POP! back.
- The side by side: OUTSIDE YOUR NOSE (dust drifting) | PAST YOUR NOSE (no dust); the nose cut away (DUST, CAUGHT ON THE HAIRS, THE NOSE FILTERS
  THE AIR); two thermometers (OUTSIDE: COOL · DRY | PAST THE NOSE: WARMER · MOISTER); Basil's close-up "A filter and a heater. In my face. Noted."
- The answer: card 1 THE ANSWER; the jar and the 100-square grid (78 IN 100: NITROGEN, 21 IN 100: OXYGEN); the last square: THE REST: OTHER
  GASES, CARBON DIOXIDE, WATER VAPOUR (WATER VAPOUR pops); card 3 (Momo); YOU +1, Pip +1; Basil "Mostly nitrogen. All this time. Noted."; card 4.
- The shelf is EXACTLY the new P5 spelling list 16B (OXYGEN, CARBON DIOXIDE, NITROGEN, RESPIRATORY SYSTEM, NOSE, WINDPIPE, LUNGS, WATER VAPOUR)
  in the order first said; the read-along reads the same order in three shots (each under 10 s).
- No line over 8 s (longest 6.23 s, p103).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `../kit/shot_check.js
. out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `node qa/face_cover_scan.js p5ep16ex 1 0-308.27`
(from explained2) -> `./run_render.sh` (60 fps) -> the checks; all of it then the upload: `bash rebuild_and_upload.sh`. `voice/` and `out/` are
links into /dev/shm/p5ep16ex/ (git-excluded).

## The visual review (before the render, and on the render)
Stills every 2 s before the render (`probe.js` under the render lock; the stills cleared from RAM after the review, the contact sheets kept in
RAM), viewed in rounds, then frames from the final video and the cut sheets (`../qa/stage_cut_sheet.py`). Found and fixed before the render:
the ride's gas exchange first drawn as dots (read as particles: redrawn as streams with arrows); shot_rules framing (rule iii): SNIFF! and Pip's
notes bubble at the frame edge (moved in); face_cover_scan: the OXYGEN pop crossing Basil's face (its start moved); the lid over Basil's chin
(the lid starts higher); chips and props out of the shelf corner (top right to y 560 with 8 pills): AIR IN and the nose chips, the model head,
the Basil close-up panel, the last-square chips, the grid card, STICK!; the BETWEEN chip off the lung; the jar out from behind Basil's head; the
nose cut-away redrawn as a face in profile (it read as a blob); icons added to the plain thermometer shot; the Pip close-up card no longer cut
off; the payoff label mirrored on the flipped Basil (unflip); the mark-card footer shortened (it overflowed); SQUISH! off Basil; the
sadtrombone cue given its value. **Two renders.** v1 (17:24): hold_check found one 11.8 s hold (153.75-165.50: the nose cut-away and the thermometers, both pale, read as one picture) and shot_rules on the video failed (ii) twice (shot 23 -> 24 inside the nostril, 24 % change; shot 50 -> card 3's intro over the same navy grid, 32 %). Fixed: the thermometers on a saturated orange ground with stronger panels; shot 24 swept deeper in (a darker passage with white air streaks); card 1's intro over the sky outside the nose and card 3's over the hilltop with Basil's jar (never the shot just before). v2 (17:49) is the final: frames every 2 s from the video (`/dev/shm/p5ep16ex/v2/`, 154 frames, sheets `grp_00..12`) and the six cut sheets (`/dev/shm/p5ep16ex/cut_1..6`, 65 cuts) match the reviewed stills; every buddy line with a moving mouth; no new fault.

## THE PRE-UPLOAD CHECKLIST
Evidence: RAM `/dev/shm/p5ep16ex/` (`v2/` every 2 s from the final video, sheets `grp_*`; `cut_*` two frames per cut), `qa/` (every
check's output), the ffprobe line. Copied from the vault's `Reference/Explained-Checklist.md` (19 items) and filled before the upload. All 19 PASS.

1. **Cold open: PASS.** 0:00 the hilltop lookout: Basil screws the lid onto a clear jar, TWIST!; WHAT IS MOST OF THE AIR YOU BREATHE? in frame 0;
   "Fresh hilltop air, in a jar. Pure oxygen. That's what breathing is for. Obviously."; Pip "Basil, what are you doing?"; Momo "Ooh! I thought
   air was mostly carbon dioxide."; Pip "Um... is air really just one gas?"; Heart (19.9 s) "Hello, I'm Heart! Hmm... what is most of the air you
   breathe? Let's investigate!"; his mistake leads to the pick (he picks 2, oxygen).
2. **The pick: PASS.** THE BIG QUESTION: Basil's jar on the picnic table (BASIL'S JAR OF AIR, A MIXTURE OF GASES), "Which gas makes up most of it?";
   three numbered cards with pictures (1 NITROGEN, 2 OXYGEN, 3 CARBON DIOXIDE), the ring (6 s + bell, music at 10 %), LOCK IT IN!, the four-face
   score bar; the buddies reveal after the viewer with a reason each (Basil 2 "That's what breathing is for. Obviously.", Momo 3 "It's
   everywhere!", Pip 1 "I think oxygen is only part of it."); the wrong idea rotates (EP15 Momo's, here Basil's from his own cold open).
3. **ZOOM IN! (move 1): PASS.** From the hilltop wide onto the nose of the respiratory outline; one part at a time, each lit, red-traced and
   labelled: the whole system (EVERY BREATH), the nose (AIR IN, FILTERS, WARMS, MOISTENS), the windpipe (BETWEEN THE NOSE AND THE LUNGS), the two
   lungs (TWO LUNGS, ONE ON EACH SIDE OF THE CHEST).
4. **The ride (move 2): PASS.** Flow SHRINK! into the nostril and POP! back (`TRS = "flow"`, `TRT = "water"`, as the brief): the nose hairs
   catching dust (SNIFF!), swept along (WHOOSH!), down the windpipe (WHOOOSH!), the spongy lung (SQUISH!), one tiny red blood vessel (OXYGEN INTO
   THE BLOOD, CARBON DIOXIDE REMOVED: streams and arrows, never dots), the way out, outside the nose. shot_rules moves 2;
   camera_motion_check RESULT: PASS (0 moving shots on the picture: both moves are transitions the check reads as cuts; 83 still shots, the
   largest travel in a still shot 31 px: single frames).
5. **Side by side: PASS.** OUTSIDE YOUR NOSE (dust drifting) | PAST YOUR NOSE (no dust); the nose cut away, red-traced: DUST, CAUGHT ON THE
   HAIRS, THE NOSE FILTERS THE AIR; two thermometers OUTSIDE: COOL · DRY | PAST THE NOSE: WARMER · MOISTER (the red line rises; water vapour never
   drawn); Basil "A filter and a heater. In my face. Noted.". Each shot on its own ground.
6. **Spot the mistake: PASS.** Pip's MY NOTES easel with THREE statements, line 2 wrong ("The mouth is part of the respiratory system."; a
   different misconception from the cold open's); "One of these is wrong. Spot the mistake? Cross your arms!" and the ring (5 s + bell, music
   at 10 %); the red strike through "respiratory" and the green "The mouth is part of the digestive system."; Pip shy through the ring and the
   fix (his talking painting on "Um... oops. The mouth is for food."); Momo reads the strip; YOU +1 only, the buddies nothing.
7. **The answer and the score: PASS.** Card 1 THE ANSWER ("Number one: nitrogen!"); the jar and the 100-square grid: 78 IN 100 NITROGEN, 21 IN
   100 OXYGEN, the last square THE REST: OTHER GASES, CARBON DIOXIDE, WATER VAPOUR; YOU +1, Pip +1; Basil "Mostly nitrogen. All this time. Noted."
8. **Say it with me: PASS.** Four P3 Mark Sentence cards, one sentence each (word for word as the script), "1 of 4" to "4 of 4", footer "Primary
   5 Science · Systems · The respiratory system", each with its reader's own "Say it with me!": card 1 **Basil** (1:51, after Heart's "Air enters
   the body through the nose."), card 2 **Pip** (2:04, after "Um... it's so spongy in here!"), card 3 **Momo** (3:51, after "The rest are other
   gases..."), card 4 **Basil** (4:07, after "Mostly nitrogen. All this time. Noted."); never Heart, never two back to back.
9. **The key-word shelf: PASS.** Top right under the score pill; exactly the new spelling list 16B (OXYGEN, CARBON DIOXIDE, NITROGEN, RESPIRATORY
   SYSTEM, NOSE, WINDPIPE, LUNGS, WATER VAPOUR), popping in the order first said, each with the chime, each held 2.0 s and landing before the next
   cut; no pop over a face (face_cover_scan "no face covered"); chips, props and labels kept out of the shelf corner (top right to y 560).
10. **The close: PASS.** The payoff opens on a short WIDE (4:17, the hilltop, Basil presses the label on, STICK!), then the medium "So THAT's how!
   Mostly nitrogen, about a fifth oxygen. My jar, labelled right!"; "Tell someone at home!" (4:26); the read-along (eight, each pill lit as it is
   read, in three shots); "Now you know!" held about 2 s before the like and subscribe beat for grown-ups.
11. **Thumbnail: PASS.** Basil (his plain surprised painting, no items) big at the left; a saturated CORAL-RED burst; WHAT'S / INSIDE? (a
   question, never the answer); a clear glass jar with its lid on a table edge, nothing drawn inside, no label, and a big ?; chip P5; right way up.
   The video before it in both playlists (7yF3D6EaH-0, P5 EP15) is Momo on golden yellow: buddy and colour differ. `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; stills and sheets: Momo plain, Pip without goggles, Basil plain, only the teacher's paintings (shot_rules:
   every Basil draw from basil_*); the jar is held only in Basil's sitting (talking) painting; no broken or cut-off parts on any buddy shot
   (shot_rules 0 crops). **A buddy never speaks without a moving mouth (3 Dec): PASS** (shot_rules on the census and on the video).
13. **Shots and timing: PASS.** shot_rules ALL RULES PASS on the census (66 shots, 0 cuts inside lines, 0 cropped faces / bubbles / sound-words,
   longest shot 9.56 s, 2 moves) and on the video (`qa/shot_rules_video.txt`: ALL RULES PASS, the mouth rule and consecutive framings included);
   every line under 8 s (longest 6.23 s, p103); hold_check longest 7.75 s (0.00-7.75, the cold open), 0 over 10 s; face_cover_scan "no face
   covered"; sound-words inside the frame; speech bubbles never over labels; consecutive shots differ.
14. **The file: PASS.** ffprobe `1920,1080,60/1,18497` (308.28 s); -16.1 LUFS, true peak -3.8 dBTP (ebur128 peak=true), 0 decode errors
   (`qa/finish.txt`). The mix (`qa/mix_check.txt`): **0 NaN samples** (0 inf), no second below -40 dB, peak 0.66; 167 sound events, 0 value-taking
   cues without a value. **Countdown music at 10 %:** ring 1 (42.65-48.65 s) music bus -43.4 dB (x0.10, -20 dB), ticks + bell -22.0 dB; ring 2
   (187.59-192.59 s) -43.2 dB (x0.10), ticks + bell -21.4 dB (`qa/ring_music.txt`); music under the whole episode.
15. **Science: PASS.** Air is a mixture of gases: mostly nitrogen (about 78 in 100), then oxygen (about 21 in 100), the rest other gases such as
   carbon dioxide and water vapour; the respiratory system is the nose, the windpipe and the lungs; air enters through the nose, which filters,
   warms and moistens it, passes through the windpipe into the two lungs; in the lungs oxygen enters the blood and carbon dioxide is removed; the
   mouth belongs to the digestive system (never drawn in the outline). P5 vocabulary: no particles, no molecules, no alveoli, bronchi, trachea,
   capillary, artery or vein; water vapour never drawn; blood red; the four card sentences word for word.
16. **Spelling list: PASS.** Eight words, all the real key words (oxygen, carbon dioxide, nitrogen, respiratory system, nose, windpipe, lungs,
   water vapour), every word + sentence pair copied verbatim from the old P5 no. 16 list, whose Heart clips are in the app (checked against
   spell.json when the list is added); the old no. 16 list stays.
17. **Title: PASS.** "Respiratory System: Nose, Windpipe, Lungs, Nitrogen | What Is Most of the Air You Breathe? | P5 EP16" (100 characters, the
   limit).
18. **Upload: PASS (as configured).** A NEW upload next to the old Xsq8cdiGUzs (never touched: no replaces / retire_old), Made for Kids;
   SCHEDULED: `publishAt` 2026-12-14T01:30:00Z, private until then; no EP16 copy on the channel (read-only: the newest 50 uploads, both playlists
   and explained_uploaded.json, `qa/playlists_read.txt`); the playlists read 3 Dec: PLNNQRWTNOoB8 (23 items, 7yF3D6EaH-0 last at 22; the old
   Xsq8cdiGUzs at 5) and PLPfEuT7l4KjI (134 items, 7yF3D6EaH-0 last at 133; Xsq8cdiGUzs at 39); 'after' 7yF3D6EaH-0 in both; `--check`
   (`qa/upload_check.txt`): "private until 2026-12-14T01:30:00Z", "would insert at position 23 (after 7yF3D6EaH-0 before the end)" in
   PLNNQRWTNOoB8 and "at position 134" in PLPfEuT7l4KjI; chapters in the description (8, each at least 10 s), the grown-ups line after the first
   paragraph; no banned word in the description or tags.
19. **App: PASS (the entry is written after the upload, with the new id).** TheOneApp branch `p5-16-respiratory-air-explained`, STACKED on
   EP15's `p5-15-food-tubes-explained` (PR #331): a NEW `no: '16B'` entry right after the old no. 16 (Xsq8cdiGUzs, unchanged) on the
   'Respiratory System' shelf (no `was`), and spelling list 16B = the eight key words after the old no. 16 list; npm test: only 208 / 642 / 645
   may fail; the PR is opened after the upload, never merged here (merged after #331, on 14 Dec); the website never deployed. (After the upload:
   npm test also fails 616, 'P4 and P5: one entry per number', on the briefed '16B' entry: the brief wins over the checklist's "replaces the old
   one in its slot"; the PR asks for the decision before merging. See Result.)

## Result
5:08 (308.28 s, 1920x1080, **60 fps**, 18497 frames), 66 staged shots, 2 camera moves, two renders (v2 the final). Uploaded as **ArU3N4RM46E**
(https://youtu.be/ArU3N4RM46E), **SCHEDULED**: read back after the upload (`qa/readback.txt`): privacyStatus private, publishAt
**2026-12-14T01:30:00Z** (public then; EP15 goes public 2026-12-13T01:30Z), madeForKids true; the buddy thumbnail set (Basil, coral red, WHAT'S
INSIDE?, chip P5). Playlists (`--check` first, then read back): PLNNQRWTNOoB8 "TheOneApp, Explained · Primary 5" at position **23** (24 items)
and PLPfEuT7l4KjI "TheOneApp, Explained" at position **134** (135 items) (0-based), both right after the new P5 EP15 7yF3D6EaH-0 (22 / 133), at
the end, once each; no other video moved. The OLD Xsq8cdiGUzs read back untouched: public, its title and description as before, PLNNQRWTNOoB8 at 5
and PLPfEuT7l4KjI at 39. Chapters in the description (0:00, 0:27, 1:07, 1:39, 2:29, 2:50, 3:33, 4:17); `apply_chapters.py --only ArU3N4RM46E`:
0 of 0 would change, so no `--apply`.
TheOneApp **PR #332** (https://github.com/shirtpapasg/TheOneApp/pull/332), branch `p5-16-respiratory-air-explained` STACKED on #331
(`p5-15-food-tubes-explained`, its history untouched): one commit 1aff87d, the new no. '16B' entry right after the old no. 16 (unchanged) on the
Respiratory System shelf (the P5 shelves read Reproduction 1-8 | Water 9-13 | Plant Transport System 14, 15 | Respiratory System 16, 16B; ten
moments, keys O.respCirc, CH.respCirc, M-26, M-27, mix:respcirc:55/56/58/59, lab:p5-4-1, lab:p5-4-2a) and spelling list 16B (the eight pairs
verbatim from the old no. 16 list; `add_spell_clips.py --dry-run`: 16 lines, all with Heart's clip, 0 to record; spell.pack unchanged). npm test
654: 650 pass; 208 / 642 / 645 fail (as on #323-#331) and **616 fails on the '16B' entry** ("P4 and P5: one entry per number": the teacher's 30
Nov rule that a new episode takes over slot N with `was`); the brief asked for '16B' beside the unchanged old entry, so the PR names the conflict
and asks for the decision (keep '16B' and relax the test, or fold into no. 16 with `was: 'Xsq8cdiGUzs'`) before merging. OPEN, not merged here
(merge after #331, on 14 Dec). The shared checkout left clean, detached at 1dc5ebe as found; the lock released only after. The final mp4 stays
in RAM: `/dev/shm/p5ep16ex/p5ep16_ex.mp4`.
