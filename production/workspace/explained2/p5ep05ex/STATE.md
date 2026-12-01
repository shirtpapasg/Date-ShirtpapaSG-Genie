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
