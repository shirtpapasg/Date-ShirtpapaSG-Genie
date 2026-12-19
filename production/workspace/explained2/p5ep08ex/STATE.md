# P5 EP8 "A New Plant Moves In: Competition, Resources, Graph Trends | Where Did the Other Plants Go? | P5 EP8": the NEW TheOneApp, Explained episode for P5 EP8. STATE (3 Dec 2026)
Built line for line from the vault script `Plans/videos/P5-new/p5_ep08_explained_script.md` (v3-v6) on the template `../p5ep07ex/` (copied;
never edited p4ep* or other p5ep*). The teacher (30 Nov): "i need a full replacement of all the primary 5 and 6 videos"; (1 Dec) "all the
primary 5 videos will be put scheduled. One day upload 1 video from episode 3 onwards". Built with the three 1 Dec rules (the 10 % countdown
music, the card readers, three MY NOTES statements) and the 3 Dec rule (a buddy never speaks without a moving mouth). **Status: see "Result" at the end.**
Shared files used, not changed: `../transitions.js` (style **"warp"**, Sparkle Warp: the script names none, the theme map's style for
reproduction, P5 EP1-8), `../subscribe_end.js`, `../qa/*` (incl. the new mouth rule in `qa/shot_rules.py`), `../kit/*`. Shared file changed
(backward compatible): `../thumb_p4ex.js` (a new `p5ep08ex` entry only).
The places and props: the HDB corridor `BG.cor02` (ep02art.js, P4 EP2's) and new code art in `p5e08art.js` (see its header; every name ends in
58): `crowdPot58` (a small pot crammed with twelve seedlings), `heldSeedling58` / `heldCan58` (drawn inside Pip's TALKING painting's paws, so
his mouth still moves), `potRow58` (the payoff's row of pots), `leafC58` / `plantC58` (plant C, modelled on Koster's curse: big oval leaves
with three curved veins, small white flowers, small dark-purple berries), `nativeShrub58` (three kinds; `fade` shrinks and fades, nothing dies),
`berryCluster58` / `berryCut58` (many tiny seeds), `seedC58`, `BG.plot58` + `fence58` + `plotPlants58` (the nature-park plot), `plotTop58`
(the plot from above, seedlings at random), `graph58` (bench 1.7 numbers, axes with units, a key, no numbered markers, no arrows on lines),
`person58` (volunteers, plain green shirts, no logos, never speak), `sapling58`, the ride sets (`rainCloud58`, `rideLeaves58`, `rideSoil58`,
`rootPair58`), `cardPic58`, Momo's easel `easelM58` (three statements).

## THE COLD OPEN AND THE PAYOFF (how P5 EP8 builds them)
- **Pip's action:** his plain TALKING painting right behind the crammed pot (by door 1 of the corridor), the one more seedling held in his
  two paws (lib.js buddy0 `o.held`, drawn inside the painting), its root ball at the soil between the others, little dips with SQUISH!. WHERE
  DID THE / OTHER PLANTS GO? and SQUISH! from frame 0 (shot 1, INS). His line plays with his mouth moving (no keepPose).
- Momo and Basil arrive by a cut (shot 2 WIDE, already standing there), Basil close-up (arms crossed after his line), Momo close-up
  (thinking), Heart's welcome wide (the trio wave).
- **The payoff:** a short WIDE (ONE POT EACH: the seedlings in a row of small pots in the sun by the parapet, Pip waters them from a small can
  in his talking painting's paws, SPLISH!; the old pot empty by the door), then the MEDIUM: Pip by three of the pots, the four needs pop over
  them; "So THAT's how! One pot each: water, light, mineral salts and space for all!".
- **The spot the mistake is a different misconception** (cold open: more plants help each other; Momo's notes: plants compete for food).
  Pip (the cold-open buddy) picks his wrong idea (card 1); Basil picks 3; Momo 2 (right).

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged from EP6/EP7): in the lock-in ring (ring0 40.63 -> bell 46.63 s) and the
  arms-crossed ring (ring0s 205.94 -> bells 210.94 s) the beds, the calm bed, the journey pad and the ambience go to x0.1 (a 0.2 s fade ending
  as the ring starts), the ticks and the bell / LOCKED IN! stay at full level, the music fades back (0.3 s) after the bell. Measured
  (`qa/ring_music.txt`): ring 1 music bus -43.4 dB (-23.4 dB at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB (21.4 dB above the music);
  ring 2 music -43.7 dB (-23.7 dB at full: x0.10), ticks + bell -21.4 dB. Music present throughout (0 NaN samples; quietest second of the mix
  -32.6 dB, none below -40).
- **Card readers = the buddy who learnt it:** card 1 (1.26's first sentence: "Plant C can grow faster than the plants around it, and grow well
  in sunny and shaded areas.") **Basil** (he picked "the same: there's room for everyone", then discovered it in the beat just before: "Fast,
  tough, and everywhere. Wow."; the script had Pip); card 2 (1.27: "As the number of plant C increases, the number of the other plants
  around it decreases.") **Pip** (he had it wrong, "more plants, more friends", and says just before: "Um... so more plants don't always help
  each other."). Each says their own "Say it with me!" in their disc. Never Heart.
- **MY NOTES with three statements**, one wrong, this time on **line 3** (EP6 line 2, EP7 line 1): 1 "Plant C's seeds are dispersed by
  animals." (correct, the script's line 1), 2 "Plant C grows well in sunny and shaded areas." (correct, 1.26 wording; the new third line,
  voiced as n102 and aligned), 3 "The plants compete for food, water and space." (the mistake: "food," struck in red, "water, sunlight,
  mineral salts and space." written under it in green); Momo reads all three; the ring card shows all three; each line lights as she reads it;
  doodles per line (a bulbul with a berry; plant C in sun and shade; four little chips water · FOOD · space · sun, cross-fading after the fix to
  water · sunlight · mineral salts · space).
- **A buddy never speaks without a moving mouth (teacher, 3 Dec):** no keepPose on any speaking buddy; held props only inside the talking
  painting (Pip's seedling and can); "Now you know!" (a chant) is said in the talking paintings and the cheer bursts start after it;
  `qa/shot_rules.py` "(+) a buddy never speaks without a moving mouth": ok, every buddy line shows the talking painting (1089 speaking samples checked, census and video).

## Other build decisions
- **The `after` video:** the brief named NEHUZBuYyBc (EP7), but on 3 Dec that copy was retired (private, out of both playlists) and replaced by
  EP7 v2 **Wiam5-ox6OY** (same schedule, 2026-12-05T01:30Z): EP8 goes right after Wiam5-ox6OY.
- The script's s107 (Heart, "People can help! In forest restoration, NParks teams remove plant C, and replant the plants that grew there first.")
  is voiced as two lines (s107, s107b, 0.6 s apart) so it can cut between the volunteers pulling plant C and the replanting / SOME MONTHS LATER.
  "NParks" is said "En-Parks" (a line respelling; aligner words `en-parks`, `fast-growing` added to make_voice.py).
- Momo's "magnifier up" (shot 19) is out: no items. The volunteers are code art in plain shirts and hats, no logos; they never speak.
- The graph is drawn true to bench 1.7: plot A flat at 10 (dotted), plot B's other plants 10, 9, 7, 4, 2, plant C 0, 3, 8, 15, 22 at weeks
  0, 3, 6, 9, 12; axes NUMBER OF PLANTS and TIME (WEEKS); a key; each graph shot on its own ground (teal, navy zoomed on the falling line,
  green zoomed on the rising line, plum for both) so they never read as one hold.
- The shelf is EXACTLY the new P5 comb 8, in the order first said: MINERAL SALTS (p103, Momo's pick), RESOURCES (r107) and COMPETITION (r108)
  in the ride (those two ride shots keep the shelf in), INCREASES and DECREASES (s106) and RESTORATION (s107) in the side by side; the
  read-along in the script's order (competition, resources, mineral salts, increases, decreases, restoration).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `../kit/shot_check.js
. out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh` (60 fps) -> the checks; all of it
then the upload: `bash rebuild_and_upload.sh`. `voice/` and `out/` are links into /dev/shm/p5ep08ex/ (git-excluded).

## The visual review (before the render)
Stills every 2 s at offsets 0 and 1 s (two full passes, `/dev/shm/p5ep08ex/sh1`, `sh2`, contact sheets `v0..7`, `w0..7`) plus spot checks.
Found and fixed: the crammed pot's seedlings covering Pip's face in the first frame (Pip raised, seedlings shorter, the held seedling shown
at the soil); the pick's question text running into the logo (shortened); plant C cut at the frame edge in the pick insert (re-framed); the
berry bunch running off the frame top; the trio cut at the frame edge in the "show me" medium; the MINERAL SALTS pop flying across Momo's face
(Momo moved left, the pop at the bottom right); the COMPETITION pop over Basil's face in the ride (face_cover_scan; moved off him) and its
KEY WORD tag at the frame bottom; SPLOOSH! and SQUISH! cut at the frame top (shot_rules); a cut between Heart's two restoration lines only
0.35 s apart (now 0.6 s); the side-by-side plots too small (zoomed in); the graph zooms cutting TIME (WEEKS) at the frame bottom; the
volunteers' hands nowhere near plant C (now both gripping its stems, the plant lifting); the replanting volunteer on the lawn with a stick arm
(now crouching at a soil patch, a bent arm, the sapling at the hand); "the replant" chip under the shelf; week 12 drawn with 20 plant C (now 22
plant C and the 2 other plants in front, labelled); Pip's answer close-up bubble over the score bar (Pip moved right); the bulbul flying into
the score bar; the resource chips overlapping as they slide.

## THE PRE-UPLOAD CHECKLIST
Evidence: RAM `/dev/shm/p5ep08ex/` (`sh1/`, `sh2/` stills every 2 s before the render, offsets 0 and 1 s, sheets `v0..7`, `w0..7`; `v1/` +
`vsheet_1..4` every 2 s from the final video (154 frames); `cut/cutsheet_1..6` two frames per cut), `qa/` (every check's output), the ffprobe line. All 19 PASS.
1. **Cold open: PASS.** 0:00 an HDB corridor by day: Pip (his talking painting) right behind a small pot crammed with twelve seedlings,
   leaves overlapping, the one more seedling in his paws pushed in (SQUISH!); WHERE DID THE / OTHER PLANTS GO? in frame 0 (shot 1); "One more!
   More plants, more friends. They help each other grow!"; Momo "Pip, what are you doing?"; Basil "Don't worry. There's room for everyone.
   Obviously."; Momo "Hmm. That pot looks very crowded."; Heart (16.3 s) "Hello, I'm Heart! Hmm... what happens when plants live close
   together? Let's investigate!"; his mistake leads to the pick (he picks 1, more: they help each other).
2. **The pick: PASS.** Three numbered cards with pictures (1 MORE: THEY HELP EACH OTHER, 2 FEWER, 3 THE SAME), the ring (6 s + bell, 7.2 s
   scene), LOCKED IN!, the four-face score bar; the buddies reveal after the viewer with a reason each (Pip 1 "more plants, more friends? They
   help each other", Basil 3 "There's room for everyone", Momo 2 "The new plant grabs the water and the mineral salts"); the wrong idea rotates
   (EP7 Basil's, here Pip's).
3. **ZOOM IN! (move 1): PASS.** The dive from the plot onto the new shrub; plant C one feature at a time, each on its own ground, lit / red-traced
   / labelled: GROWS FAST (a red trace up its tall shoot beside a short native shrub), in the SUN · in the SHADE, JUICY FRUITS · MANY TINY SEEDS
   (a berry cut open, the seeds red-traced), the bulbul and the seedlings, DISPERSED BY ANIMALS (seedlings at random, from above).
4. **The ride (move 2): PASS.** Sparkle Warp shrink onto a falling raindrop and POP! back (`TRS = "warp"`: reproduction, P5 EP1-8; the script
   names none); shot_rules moves 2; camera_motion_check RESULT: PASS (68 still shots, largest travel 61 px).
5. **Side by side: PASS.** PLOT A (no plant C) | PLOT B (plant C) at week 0; the graph (axes NUMBER OF PLANTS, TIME (WEEKS)): plot A flat at 10
   red-traced, the other plants 10, 9, 7, 4, 2 red-traced, plant C 0, 3, 8, 15, 22 red-traced, a key; INCREASES / DECREASES labels on the whole
   graph; forest restoration: volunteers pull out plant C, replant, SOME MONTHS LATER the plants that grew there first are back.
6. **Spot the mistake: PASS.** Momo's MY NOTES easel with THREE statements, one wrong, on line 3 this time (EP6 line 2, EP7 line 1): "The plants
   compete for food, water and space." (a different misconception from the cold open's); "Spot the mistake? Cross your arms!" and the ring (5 s +
   bell, music at 10 %); red strike through "food,", the green "water, sunlight, mineral salts and space."; the line-3 doodle cross-fades from
   water · FOOD · space · sun to water · sunlight · mineral salts · space; Momo worried in the ring and shy (oops) through the fix (her talking
   painting only while she says "Oops. Not food. Sunlight and mineral salts!": the 3 Dec mouth rule), her close-up, the strip and the score;
   Basil reads the mark sentence strip; YOU +1, the buddies nothing (SCORE4 [1, 0, 0, 0]).
7. **The answer and the score: PASS.** Card 2 THE ANSWER; plot B at week 12 (22 plant C, the 2 other plants, the four needs); YOU +1, Momo +1
   (2 : 0 : 1 : 0); Pip: more plants don't always help each other; Basil: not enough room for everyone. Noted.
8. **Say it with me: PASS.** Two P3 Mark Sentence cards, one sentence each (1.26's first sentence and 1.27, word for word), "1 of 2", "2 of 2",
   each with its reader's own "Say it with me!", read by the buddy who learnt it (Basil: he discovered "fast, tough, and everywhere" after
   picking "the same"; Pip: he had it wrong, "more plants, more friends"; never Heart); each alone right after its beat (1:38 after the ZOOM IN!,
   4:13 after the answer); never two back to back (cut sheets).
9. **The key-word shelf: PASS.** Top right under the score pill; exactly the new comb 8 (COMPETITION, RESOURCES, MINERAL SALTS, INCREASES,
   DECREASES, RESTORATION), popping in the order first said (MINERAL SALTS p103, RESOURCES r107, COMPETITION r108, INCREASES and DECREASES s106,
   RESTORATION s107), each with the "term" chime, each holds 2.0 s and lands before the next cut (KWLAND all 2.0); the two ride shots with pops
   keep the shelf in; chips and the bulbul kept out of the pills' corner.
10. **The close: PASS.** The payoff (4:23: ONE POT EACH, SPLISH!, then the medium: "So THAT's how! One pot each: water, light, mineral salts and
   space for all!"); "Tell someone at home!"; the read-along (six, lit in Heart's order); "Now you know!" held 2.0 s (299.5-301.6 s; the trio
   say it in their talking paintings, then cheer) before the like and subscribe beat for grown-ups (`../subscribe_end.js`).
11. **Thumbnail: PASS.** Pip (his plain painting, no goggles) big at the left, surprised; a saturated CORAL-RED burst; WHERE DID THEY GO? (a
   question, no answer); the crowded pot and a leafy plant C with dark berries, a ?; chip P5; right way up. The video before it in both
   playlists (Wiam5-ox6OY, P5 EP7 v2) is Basil on violet: buddy and colour differ. `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; stills and sheets: Momo plain (no magnifier), Pip without goggles, Basil plain, only the teacher's paintings
   (shot_rules: no code-drawn hat; all Basil draws from basil_*); no broken or cut-off parts on any buddy shot (shot_rules 0 crops). **A buddy
   never speaks without a moving mouth (3 Dec): PASS**, shot_rules "every buddy line shows the talking painting (1089 speaking samples)" on the
   census and on the video; stills of every buddy line that was in a pose looked at (Pip's cold open with the seedling in his talking
   painting's paws, Basil's and Momo's pick close-ups, Momo's "Oops", Basil's "Noted", Pip's payoff with the can, "Now you know!").
13. **Shots and timing: PASS.** shot_rules ALL RULES PASS on the census and on the video (0 cuts inside lines, 0 cropped faces / bubbles /
   sound-words, longest shot 9.01 s, no near-duplicate cut, nothing frozen); every line under 8 s (longest 6.57 s, h005); hold_check longest
   9.25 s, 0 over 10 s; face_cover_scan no face covered; sound-words in the air, off faces, inside the frame.
14. **The file: PASS.** ffprobe `1920,1080,60/1,18532` (308.87 s); -16.1 LUFS, true peak -2.7 dBTP, 0 decode errors; music under the whole
   episode (0 NaN, quietest second -32.6 dB). **Countdown music at 10 % (teacher, 1 Dec):** ring 1 (40.63-46.63 s) music bus -43.4 dB vs -23.4 dB
   at full level (x0.10), ticks + bell -22.0 dB; ring 2 (205.94-210.94 s) music -43.7 dB vs -23.7 dB (x0.10), ticks + bell -21.4 dB; fades 0.2 s
   down / 0.3 s up after the bell; never silent.
15. **Science: PASS.** Plant C grows faster than the plants around it and grows well in sunny and shaded areas (1.26); many small juicy fruits,
   many tiny seeds, eaten by birds and dropped all over (seed dispersal by animals, seedlings at random); plants compete for water, sunlight,
   mineral salts and space (never food: "plants make their own food"); its wide leaves shade the small plants, its many roots take in more water
   and mineral salts; the graph true to bench 1.7 (other plants' line goes down, plant C's up, plot A flat), the trend sentence 1.27; restoration
   removes plant C and replants the plants that grew there first; the natives shrink and fade, never shown dead; P5 vocabulary: no "invasive",
   "native" not said, no food webs, no particles, no energy.
16. **Spelling list: PASS.** Six words, all real key words (competition, resources, restoration: new_pairs.json; mineral salts: old no. 5's
   pair; increases, decreases: new plant C sentences); `add_spell_clips.py --dry-run` after recording: "6 pairs, 12 lines: 12 already have
   Heart's clip, 0 to record" (the two sentences recorded, appended to spell.pack on the app branch); no sentence holds another form of its
   word (the tool's lint; tests/spell-complete "every word has a sentence, and Heart reads..." passes).
17. **Title: PASS.** "A New Plant Moves In: Competition, Resources, Graph Trends | Where Did the Other Plants Go? | P5 EP8" (100 characters).
18. **Upload: PASS (as configured).** A new upload (no replaces / retire_old), Made for Kids; SCHEDULED (teacher, 1 Dec): `publishAt`
   2026-12-06T01:30:00Z, private until then; no EP8 copy on the channel (read-only: the newest 50 uploads and both playlists,
   `qa/playlists_read.txt`); the playlists read 3 Dec: PLNNQRWTNOoB8 (15 items, Wiam5-ox6OY last at 14; NEHUZBuYyBc no longer in it) and
   PLPfEuT7l4KjI (126 items, Wiam5-ox6OY last at 125); 'after' Wiam5-ox6OY in both (the brief's NEHUZBuYyBc was retired and replaced by
   Wiam5-ox6OY); `--check` (`qa/upload_check.txt`): "private until 2026-12-06T01:30:00Z", "would insert at position 15 (after Wiam5-ox6OY before
   the end)" and "at position 126"; chapters in the description (8, each at least 10 s), the grown-ups line after the first paragraph.
19. **App: PASS (the PR is opened after the upload, with the new id).** TheOneApp branch `p5-8-competition-explained`, STACKED on EP7's
   `p5-7-flower-story-explained` (PR #323): comb 8 = the six key words with Heart's two new sentence clips (commit 3783bdd); after the upload,
   the new P5 no. 8 entry between no. 7 and no. 9 (no `was`: it replaces nothing; eight moments re-timed from tl_p1.json); npm test must show
   only the three main failures; the website never deployed; the PR is not merged here (merged after #323, on 6 Dec).

## Result
5:09 (308.87 s, 1920x1080, **60 fps**, 18532 frames), 69 staged shots, 2 camera moves. Uploaded as **UtFHjl2RB_k** (https://youtu.be/UtFHjl2RB_k),
**SCHEDULED**: read back after the upload (`qa/readback.txt`): privacyStatus private, publishAt **2026-12-06T01:30:00Z** (public then; EP7 v2
goes public 2026-12-05T01:30Z), madeForKids true; the buddy thumbnail (Pip, coral red, WHERE DID THEY GO?, chip P5). Playlists (`--check` first,
then read back): PLNNQRWTNOoB8 "TheOneApp, Explained · Primary 5" at position **15** and PLPfEuT7l4KjI "TheOneApp, Explained" at position **126**
(0-based), both right after the new P5 EP7 v2 Wiam5-ox6OY (14 / 125), at the end; no other video moved. Chapters in the description (0:00, 0:24,
1:07, 1:49, 2:31, 3:09, 3:53, 4:23); `apply_chapters.py --only UtFHjl2RB_k`: 0 of 0 (as EP4-EP7). TheOneApp **PR #324**
(https://github.com/shirtpapasg/TheOneApp/pull/324), branch `p5-8-competition-explained` STACKED on #323 (`p5-7-flower-story-explained`): comb 8
+ two new Heart sentence clips (3783bdd), the new no. 8 between 7 and 9 (1dc5ebe); npm test 654: 651 pass, 208 / 642 / 645 fail (as on #323):
OPEN, not merged here (merged after #323, on 6 Dec). The final mp4 stays in RAM: `/dev/shm/p5ep08ex/p5ep08_ex.mp4`.
