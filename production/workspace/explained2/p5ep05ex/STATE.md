# P5 EP5 "Seed Dispersal: Wind, Water, Animals, Splitting | How Do Seeds Travel Without Legs? | P5 EP5": the NEW TheOneApp, Explained episode for P5 EP5. STATE (1 Dec 2026)
Built line for line from the build-ready script (vault `Plans/videos/P5-new/p5_ep05_explained_script.md`, v6: cold open, cards never back to
back, like-and-subscribe end): the cold open in the park by the void deck (Pip sits right under a tree with small red berries, peering at the
ground, an empty pot marked MY TREE beside him, a bulbul eating a berry above: "Baby trees grow right under their parent. My little tree must
be here somewhere!") and its payoff (across the park, far from the berry tree: a young berry tree by the bench where a bulbul perches: "So
THAT's how! A young berry tree, far away, right by the birds' favourite bench!"); the four Mark Sentence cards each alone (card 1 in the ZOOM IN!
straight after "Its fibrous husk traps air, so it floats.", card 2 after Basil's "Four ways.", card 3 after the ride, card 4 after the side by
side), read by Pip; the spot the mistake on Momo's notes ("Seeds are dispersed so that they can germinate." -> "Seeds are dispersed to reduce
competition."); Basil reads the mark sentence; the like and subscribe end beat; no GLITCH; no guest (the trees, fruits and the bulbul are code
art). The teacher (30 Nov): "continue working on the primary 5 TheOneApp Explained episodes to replace the old ones", then "i need a full
replacement of all the primary 5 and 6 videos"; (1 Dec) "all the primary 5 videos will be put scheduled. One day upload 1 video from episode 3
onwards". The buddies wear NO items (the script's "goggles whole" lines are out of date: Pip plain).
**Status: see "Result" at the end.**
Copied from `../p5ep04ex/` (the key-word shelf, the P3 Mark Sentence cards, the spot-the-mistake easel / ring / strike, the cold open recipe,
the subscribe beat, `noitems.js`, the 60 fps `render.js`); `p5e03art.js` and `p5e04art.js` kept (leaf54, ell53 / smooth53 reused) and the new
`p5e05art.js` added after them. Never edited: p4ep* and the other p5ep* folders. Shared files used, not changed: `../transitions.js` +
`../transitions_sfx.js` (style **"warp", Sparkle Warp**: the script names no transition, so the theme map's style for reproduction, P5 EP1-8,
as P5 EP1, EP3 and EP4), `../subscribe_end.js`, `../qa/*`, `../kit/*`. Shared file changed (backward compatible): `../thumb_p4ex.js` (a new
`p5ep05ex` entry only).
The places (all code art in `p5e05art.js`, see its header): the park by the void deck (`BG.park55`: HDB blocks, the void deck of the near block,
the lawn, a paved path), the berry tree (`berryTree55`) and the red-whiskered bulbul (`bulbul55`, eating a berry / flying), the MY TREE pot
(`pot55`), the bench (`bench55`), young plants (`seedling55`); the four fruits: the angsana's winged fruit (`angsanaFruit55`: a round flat pod
with a papery wing all round, `AFR55` its outline for the trace), the angsana tree by a road (`angsanaTree55`: P4 EP22's `tree22` +
`ANGSANA_B` with bunches of winged fruits), a coconut and a coconut cut in half (`coconutHalf55`: the skin, the thick FIBROUS HUSK with its
fibres and air spaces, the hard shell, the flesh; `CH55`), a burr caught in a dog's fur (`burrFur55`, hooked tips), juicy berries
(`berries55`), a dry balsam pod (`balsamPod55`: closed; split along its seams, the five strips coiling, the seeds flung out); the field from
above (`fieldTop55`: under / ring / scattered young plants, dotted bird paths), the card pictures (`cardPic55`), the side by side
(`crowd55` / `spread55`), the four needs (`needIcon55`: LIGHT, MINERAL SALTS, WATER, SPACE), Momo's easel (`easelM55`).

## THE COLD OPEN AND THE PAYOFF (how P5 EP5 builds them)
- **Pip's action is looking for his "baby tree" right under the parent tree.** His plain THINKING painting (paw at the chin, eyes down) sitting
  on the lawn right under the berry tree's crown, the empty pot marked MY TREE beside him; no held prop (nothing to hold: the action reads from
  the place, the empty pot and the big words). The bulbul pecks a berry on the branch above (the answer is in the first frame without saying it).
- **script.py:** scene `hook` = `("wait", .8)`, o001 Pip, o002 Momo "Pip, what are you doing?", o003 Basil (a neat ring), o004 Momo ("Hmm. Any
  luck so far?"); scene `welcome` = Heart's h005. The shelf is hidden in the hook; no key word is said in the cold open, the pick or the payoff.
- **Frame 0 (shot 1, INS):** the park (soft behind), the berry tree big at the right with the bulbul, Pip under it, the MY TREE pot; HOW DO SEEDS
  / TRAVEL WITHOUT / LEGS? slammed in by frame 0 and RUSTLE! in the air from frame 0.
- **The others arrive by a cut** (shot 2 WIDE: Momo and Basil already standing there), Basil close-up (shot 3), Momo close-up (shot 4), then
  Heart's wide (shot 5, the trio wave).
- **The payoff:** a short WIDE across the park (the berry tree small far off at the left, the bench with a bulbul on it, TWEET!, a young berry
  tree by it, Pip pointing, the MY TREE pot beside him), then the MEDIUM (the script's shot 57): Pip beside the young tree by the bench, the
  bulbul on the bench back, the parent tree tiny far behind; "FAR from the parent tree" and "the birds' bench" chips; he speaks the line.
- **The spot the mistake is a different misconception** (the cold open: young plants grow right under their parent (card 1); Momo's notes:
  dispersal is so that seeds can germinate (M-32)); Pip (the cold-open buddy) picked his wrong idea (card 1), Basil card 2, Momo right (card 3).

## The episode
Scenes: the cold open · welcome · pick (the berry tree with a bulbul; a berry cut open: tiny seeds inside; the tree from above with ?; the three
map cards 1 RIGHT UNDER THE PARENT · 2 IN A NEAT RING · 3 SCATTERED, SOME FAR AWAY, each lighting as read) + lock-in (the tree from above inside
the ring) · picks (Pip 1, Basil 2, Momo 3) · ZOOM IN! (move 1: the dive onto the four fruits on a picnic mat in the park; SEED DISPERSAL
carries seeds away from the parent plant, FOUR WAYS; WIND: the angsana fruit, its wing traced, WING-LIKE; WATER: the coconut cut in half, the
husk traced, FIBROUS HUSK; Pip on a beach: how does it float?; the husk close: the air spaces traced, TRAPS AIR, a coconut floating, it FLOATS;
card 1; ANIMALS: a burr's HOOKS in a dog's fur (hooks circled), JUICY FRUITS eaten by a bulbul; SPLITTING: a dry balsam pod splits, SNAP!, it
flings its seeds out, EXPLOSIVE ACTION; Basil counts the four ways; card 2) · the ride (move 2: Sparkle Warp onto a winged fruit on the
angsana tree by the road; the trio on the spinning fruit, WHIRR!; it drifts away from the parent tree (the tree shrinks behind); Pip and Basil
look back at the parent's shade; it lands on open grass in the sun, THUD!, SUNLIGHT, PLENTY OF SPACE; Basil: nice spot; goodbye; Sparkle Warp
POP! back to the roadside) · card 3 · side by side (UNDER THE PARENT | SPREAD OUT; the crowd traced in the shade, COMPETITION for LIGHT,
MINERAL SALTS, WATER, SPACE; Momo: more of everything!; the field from above: bulbuls fly off along dotted paths, the young plants pop up far
apart, PLOP!; Basil: scattered, not a ring) · card 4 · spot the mistake (Momo's notes; YOU +1) · the answer (card 3 THE ANSWER; the field
from above: young plants scattered; YOU +1, Momo +1; Pip: they hitch a ride; Basil: noted) · THE PAYOFF · tell someone at home · the
read-along (seven) · "Now you know!" (about 2 s) · the like and subscribe beat.
- **Mark Sentence cards:** four, read by Pip (his purple disc), each with his own "Say it with me!", EACH ALONE (cards 1 and 2 in the ZOOM IN!,
  card 3 after the ride, card 4 after the side by side); each intro drawn LIVE over its own set, blurred (card 1 the coconut half, card 2 the four
  fruits, card 3 the open field with the landed fruit, card 4 the two side-by-side panels). Footer "Primary 5 Science · Cycles · Reproduction:
  seed dispersal" (the script's); highlights FIBROUS HUSK · TRAPS AIR; ANIMALS · WATER · WIND · EXPLOSIVE ACTION · SPLITTING; WING-LIKE · WIND;
  REDUCE COMPETITION · LIGHT · MINERAL SALTS · WATER · SPACE. Cards 2 and 4 have the other two small at the right edge.
- **The key-word shelf = EXACTLY P5 comb 5 (TheOneApp):** seven pills, popping where the script's shelf note puts them: SEED DISPERSAL (z102),
  WING-LIKE (z103), FIBROUS HUSK (z104), HOOKS (z107), SPLITTING and EXPLOSIVE ACTION (z108), COMPETITION (s102); the read-along in the script's
  order (seed dispersal, competition, wing-like, fibrous husk, hooks, explosive action, splitting; `KWLINE` lists the read lines in the pop
  order, lib.js stands the pills in the read order). Every pop holds 2.0 s and lands before its cut (`window.KWLAND`; z104 and z108 got longer
  holds, the Pip close-up after z104 cuts later). Chips, labels and panels kept out of the seven pills' corner (x > 1260, y < 505).
- **No items:** `noitems.js`; Pip without goggles, Momo plain, Basil plain.

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
(60 fps) -> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh`. Every line aligned (pocketsphinx; two aligner
words added: angsana, wing-like). `voice/` and `out/` are links into /dev/shm/p5ep05ex/ (git-excluded).
- **Fixes from the visual review before the render** (stills every 2 s, then offset 1 s, then each fixed shot): a page-load clash of names
  (windLines, NEEDS, MAT already declared by older art files: renamed); the read-along lit the wrong pill (KWLINE must follow the pop order);
  the MY TREE tag hidden behind Pip's tail (pot moved); the balsam pod's split strips a tangle (redrawn as five coils from the stalk end); the
  card-3 and card-1 pictures (scattered plants outside the window; plants hidden under the crown); the burr dark on dark fur (cream fur, a dark
  burr); the number chips, the bulbul and the berries, the side-by-side SPREAD OUT chip and a "?" under the seven-pill shelf (all moved); the
  side-by-side panels with a navy strip and tiny seedlings (taller sets, bigger seedlings); the crowd shot cut off at the bottom (smaller tree);
  the four need icons overlapping (a 2 x 2 grid); the bird-path and answer fields not filling the frame; the far parent tree reading as the
  young tree's crown in the payoff (moved off to the right, the bench and the young tree re-placed); Basil's mark-sentence bubble over the
  easel's fix and Pip in front of its doodle (easel smaller, the trio spread); FIBROUS HUSK's pop held only 1.64 s (the next cut later); two
  crops (Basil's close-up and the zoom wide at the frame edge). Then shot_rules ALL RULES PASS, face_cover_scan no face covered.
- **After the first render:** hold_check's longest hold was exactly 10.0 s at 149.75 (the landing wide, Basil's close-up over the blurred open
  field and the goodbye on the same field) and shot_rules on the video found a near-duplicate cut (34 -> 35: only 35 % of the picture changed):
  Basil's ride close-up now has its own warm sun-ray ground. The second render passes everything.

## THE PRE-UPLOAD CHECKLIST (vault `Reference/Explained-Checklist.md`, copied and filled BEFORE the upload)
Evidence: RAM `/dev/shm/p5ep05ex/` (`sh1/`, `sh2/` stills every 2 s before the render (159 + 158 frames, offsets 0 and 1 s), `v1/` + `vsheet_1..4`
every 2 s from the final render (158 frames), `cut/cutsheet_1..6` two frames per cut (70 cuts)), `qa/` (every check's output), the ffprobe line.
All 19 items PASS; filled in BEFORE the upload.
1. **Cold open: PASS.** 0:00 Pip in the park by the void deck sitting right under the berry tree, peering at the ground, the empty pot marked
   MY TREE beside him, a bulbul eating a berry above (shot 1; HOW DO SEEDS / TRAVEL WITHOUT / LEGS? and RUSTLE! in frame 0, so the question is
   on screen inside 5 s); his line (o001 from 0.96 s); Momo "Pip, what are you doing?"; Basil "Check in a neat ring round the trunk. Trees are
   tidy."; Momo "Hmm. Any luck so far?"; Heart: "Hello, I'm Heart! Hmm... how do seeds travel without legs? Let's investigate!" (15.1 s); his
   mistake leads to the pick (Pip picks 1, right under the parent). Safe: a park; nothing is dug up.
2. **The pick: PASS.** Three numbered cards with pictures (the field from above: 1 RIGHT UNDER THE PARENT, 2 IN A NEAT RING, 3 SCATTERED,
   SOME FAR AWAY), the ring (6 s + bell, 7.2 s scene), LOCKED IN!, the four-face score bar from the pick to the answer; the buddies reveal after
   the viewer with a reason each (Pip 1, Basil 2, Momo 3); the cold-open buddy picks his wrong idea; the wrong idea rotates (EP4 Basil's, here
   Pip's).
3. **ZOOM IN! (move 1): PASS.** The dive onto the four fruits on the picnic mat (shot 16); one fruit at a time, lit / red-traced / labelled:
   SEED DISPERSAL; WIND: the angsana fruit's wing traced, WING-LIKE; WATER: the coconut's husk traced, FIBROUS HUSK; the air spaces traced,
   TRAPS AIR; ANIMALS: the burr's hooks circled, HOOKS, JUICY FRUITS; SPLITTING: the pod splits, EXPLOSIVE ACTION.
4. **The ride (move 2): PASS.** Sparkle Warp shrink in onto a winged fruit on the angsana tree and POP! back (`TRS = "warp"`: the theme map's
   style for reproduction; the script names none); `shot_rules` moves 2; `camera_motion_check` RESULT: PASS (64 still shots, largest travel
   58 px: single-frame shakes and animation).
5. **Side by side: PASS.** UNDER THE PARENT | SPREAD OUT, then the crowd of seedlings red-traced in the shade with the four needs (LIGHT,
   MINERAL SALTS, WATER, SPACE: COMPETITION), the bird paths with the young plants far apart.
6. **Spot the mistake: PASS.** Momo's MY NOTES easel, one real mistake ("Seeds are dispersed so that they can germinate.": M-32, a different
   misconception from the cold open's "young plants grow right under their parent"); "Spot the mistake? Cross your arms!" and the ring (5 s count
   + bell); red strike through "so that they can germinate.", the green "to reduce competition."; the doodle cross-fades from one sprouting seed
   to young plants with room to grow; Momo worried in the ring and shy (oops) through the fix, her close-up, the strip and the score; Basil reads
   the mark sentence (definition 1.17); YOU +1, the buddies nothing (SCORE4 [1, 0, 0, 0]).
7. **The answer and the score: PASS.** Card 3 (THE ANSWER stamp); the field from above, young plants scattered, some far away (birds CARRY the
   seeds, many different places); YOU +1, Momo +1 (2 : 0 : 1 : 0); Pip: they hitch a ride!; Basil: trees are not tidy. Noted.
8. **Say it with me: PASS.** Four P3 Mark Sentence cards, one sentence each (1.19 rewritten as the script has it, 1.18 with "or", 1.19, 1.17
   word for word as the script), "1 of 4" ... "4 of 4", read by Pip (never Heart), each with his own "Say it with me!"; each alone right after
   the beat that shows its idea (1:33 after "Its fibrous husk traps air, so it floats.", 2:02 after Basil's "Four ways.", 2:42 after the ride,
   3:18 after the side by side); never two back to back (cut sheets: each card's neighbours are other beats).
9. **The key-word shelf: PASS.** Top right under the score pill; the pills are exactly comb 5 (SEED DISPERSAL, COMPETITION, WING-LIKE, FIBROUS
   HUSK, HOOKS, EXPLOSIVE ACTION, SPLITTING); each pops with the "term" chime, holds 2.0 s and lands before the next cut (KWLAND: all seven 2.0);
   nothing kept under the pills (x > 1260, y < 505 kept clear).
10. **The close: PASS.** The payoff (4:29: the park wide, the bench with a bulbul, TWEET!, the young tree, then the medium: "So THAT's how!",
   FAR from the parent tree); "Tell someone at home!"; the read-along (seven, lit in Heart's order); "Now you know!" held about 2 s on its card
   (the trio cheering) before the like and subscribe beat for grown-ups (`../subscribe_end.js`).
11. **Thumbnail: PASS.** Pip (his plain painting, no goggles) big at the left, surprised; a saturated sky-blue burst; WHO PLANTED IT? (a
   question, no answer); a young plant on the lawn, a bunch of red berries, a winged angsana fruit and a ?; chip P5. The video before it in both
   playlists (ZBXZveXny1k, P5 EP4) is Basil on magenta: buddy and colour differ. `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; the stills and sheets: Pip without goggles, Momo plain, Basil plain, only the teacher's paintings
   (shot_rules: all 1449 Basil draws `basil_*`, no code hat); no broken or cut-off parts seen on any buddy shot.
13. **Shots and timing: PASS.** `shot_rules` ALL RULES PASS on the census and on the video (0 cuts inside lines, 0 cropped faces / bubbles /
   sound-words, longest shot 9.49 s (card 4), no near-duplicate cut, no frozen pose or still raised arm); every line under 8 s (longest 7.01 s,
   n106); `hold_check` longest hold 9.5 s, 0 over 10 s; `face_cover_scan`: no face covered; sound-words inside the frame, off faces and bubbles.
14. **The file: PASS.** ffprobe `1920,1080,60/1,18997` (316.62 s); -16.1 LUFS, true peak -3.7 dBTP, 0 decode errors; music under the whole
   episode (theme / lite / wonder / calm beds, a calm bed under both rings and the end; 0 NaN samples in the mix; the quietest second -30.2 dB,
   none below -40 dB; no cue without a sound).
15. **Science: PASS.** Seeds are dispersed by wind (the angsana's round flat pod with a papery wing), water (the coconut's fibrous husk traps
   air, so it floats: never "because it is light"), animals (hooks that catch on fur; juicy berries eaten, the seeds passed out far away) and
   splitting (a dry balsam pod splits along its seams and flings its seeds out: explosive action, never "explosion"); the seed or fruit is
   dispersed, never the plant; seeds always drawn inside or with their fruits; dispersal reduces competition between parent and young plants for
   light, mineral salts, water and space (never food, air or oxygen); seeds can germinate under the parent too. P5 vocabulary rules: no
   particles, no energy, no xylem / phloem / stomata; no germination details (EP6).
16. **Spelling list: PASS.** Seven words, all real key words; four pairs are the old no. 5's and three (seed dispersal, competition, explosive
   action) the new_pairs.json pairs; `add_spell_clips.py --dry-run`: "7 pairs, 14 lines: 14 already have Heart's clip, 0 to record"; no sentence
   holds another form of its word (the tool's lint).
17. **Title: PASS.** "Seed Dispersal: Wind, Water, Animals, Splitting | How Do Seeds Travel Without Legs? | P5 EP5" (92 characters).
18. **Upload: PASS (as configured).** A new upload (no replaces / retire_old), Made for Kids; SCHEDULED (the teacher, 1 Dec: P5 from EP3 on, one
   a day): `publishAt` 2026-12-03T01:30:00Z, private until then; no EP5 copy on the channel (read-only listing of the recent uploads); the
   playlists listed read-only on 1 Dec ~05:50 UTC: PLNNQRWTNOoB8 (12 items, ZBXZveXny1k last at 11) and PLPfEuT7l4KjI (123 items, ZBXZveXny1k
   last at 122; the new P5 EP2 AXKGsV1Oj3U had just been added after uPq6vPW_V_k); 'after' ZBXZveXny1k in both; `--check`: "private until
   2026-12-03T01:30:00Z", "would insert at position 12 (after ZBXZveXny1k before the end)" and "at position 123 (after ZBXZveXny1k before the
   end)"; chapters in the description (8, each at least 10 s), the grown-ups line after the first paragraph. Old Xxf4oH0qFQg untouched (at 3
   and 37, live and public).
19. **App: PASS (the PR is opened after the upload, with the new id; npm test: only 208, 636, 639 fail).** TheOneApp P5 no. 5 edited in place
   (`was: 'Xxf4oH0qFQg'`, nine moments, every old key kept: O.plantRepro, CH.reproduction, 'M-32', 'mix:reproduction:48', 'mix:reproduction:49',
   'mix:reproduction:51', 'lab:p5-1-5b'); comb 5 = the seven key words (same number, new title, replaced in place, no 'NB'); no test pinned to
   the old no. 5; the website never deployed; the PR is not merged here (the main session merges it on the day the video goes public).

## Result
5:17 (316.62 s, 1920x1080, **60 fps**, 18997 frames), 71 staged shots, 2 camera moves. Uploaded as **C16xqUl30dQ** (https://youtu.be/C16xqUl30dQ),
**SCHEDULED**: read back after the upload: privacyStatus private, publishAt **2026-12-03T01:30:00Z** (public then, the teacher's one-a-day P5
release; EP4 goes public 2026-12-02T01:30Z), madeForKids true; the buddy thumbnail (Pip, sky blue, WHO PLANTED IT?, chip P5). Playlists (`--check`
first, then read back): PLNNQRWTNOoB8 "TheOneApp, Explained · Primary 5" at position **12** and PLPfEuT7l4KjI "TheOneApp, Explained" at position
**123** (0-based), both right after the new P5 EP4 ZBXZveXny1k (11 / 122), at the end; no other video moved (Xxf4oH0qFQg still at 3 and 37, live
and public). Chapters in the description (0:00, 0:22, 1:02, 2:13, 2:52, 3:30, 4:10, 4:29); `apply_chapters.py --only C16xqUl30dQ`: 0 of 0 (as
EP4). Checks on the final video: shot_rules ALL PASS (census and video); hold_check longest 9.5 s, 0 over 10 s; camera_motion_check PASS;
face_cover_scan no face covered; -16.1 LUFS, true peak -3.7 dBTP, 0 decode errors; ffprobe 1920,1080,60/1. TheOneApp PR #321 (P5 no. 5 in place,
`was: 'Xxf4oH0qFQg'`, comb 5 = the seven key words; npm test: only 208, 636, 639 fail): OPEN (not merged here; the main session merges it on the
day the video goes public, 3 Dec). The final mp4 stays in RAM: `/dev/shm/p5ep05ex/p5ep05_ex.mp4`.
