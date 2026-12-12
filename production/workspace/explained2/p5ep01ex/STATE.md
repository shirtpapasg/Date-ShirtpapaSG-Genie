# P5 EP1 "Reproduction: Cells, Continuity, Characteristics | Why Do Living Things Reproduce? | P5 EP1": the NEW TheOneApp, Explained episode for P5 EP1. STATE (30 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P5-new/p5_ep01_explained_script.md`, v6: cold open, cards never back to
back, like-and-subscribe end): the cold open at the void deck Help Desk by day (Basil tips a big scoop of fish food over the class guppy tank:
"Extra food for the guppies! More food, more guppies. Obviously.") and its payoff (back at the tank: one small pinch of food; tiny newborn
guppies beside their parents: "So THAT's how! A pinch of food is plenty. New guppies come from their parents!"); the four Mark Sentence cards each
alone (card 1 in the ride right after Heart's "Cells! All living things are made up of cells.", card 2 after the ride, card 3 in the side by side
right after Basil's "Continuity!", card 4 after the side by side), read by Basil; the spot the mistake on Pip's notes ("A young one gets all its
characteristics from its mother." -> "A young one gets its characteristics from both its parents."); the like and subscribe end beat; no GLITCH;
no guest (the pandas, the deer and the family are code art). The teacher (30 Nov): "continue working on the primary 5 TheOneApp Explained
episodes to replace the old ones", then "i need a full replacement of all the primary 5 and 6 videos". The buddies wear NO items (Pip has no
goggles; the script's goggles mentions are out of date; Momo's "magnifier up" in shot 17 is out too: her plain thinking painting).
**LIVE: https://youtu.be/uPq6vPW_V_k** (1 Dec 2026 SGT / 30 Nov UTC; public, Made for Kids; PLNNQRWTNOoB8 "TheOneApp, Explained · Primary 5" at
position 8 and PLPfEuT7l4KjI "TheOneApp, Explained" at position 119, both right after the last old P5 video Lfl_1J8Wgjo; the old P5 EP1
6nN7Gq9nC_w stays live and public where it is). TheOneApp PR #317 (no. 1 edited in place, `was: '6nN7Gq9nC_w'`, comb 1 = the seven key words):
OPEN (not merged here; the main session merges it under the teacher's standing OK).
Copied from `../p4ep02ex/` (the key-word shelf, the P3 Mark Sentence cards, the spot-the-mistake easel / ring / strike, the cold open recipe
with a held prop, the subscribe beat, `noitems.js`, the 60 fps `render.js`, lib.js buddy0 `o.held`); `p5e01art.js` added after `ep02art.js`.
Shared files used, not changed: `../transitions.js` + `../transitions_sfx.js` (style **"warp", Sparkle Warp**: the theme map's style for life
cycles / reproduction, P5 EP1-8; the script names none), `../subscribe_end.js`, `../qa/*`, `../kit/*`. Shared file changed (backward
compatible): `../thumb_p4ex.js` (a new `p5ep01ex` entry, and an entry may now carry `chip` (default 'P4'), so the P5 thumbnail says P5).
The place: P4 EP10's void deck Help Desk (bg `vd3`, baked, + `deskV3`). New code art in `p5e01art.js` (see its header): the guppy tank
(`tank51`: water, gravel, a water plant, adult guppies (males with big colourful fan tails, larger grey-gold females) that always face the way
they swim; `flakes` the big scoop's cloud, `pinch` a few, `fry` the newborns), the big scoop held in Basil's pointing painting (`heldScoop51`,
its cup turned mouth-down, shaking, flakes pouring), the pinch at his fingertip (`heldPinch51`), the Help Desk tablet with a panda photo
(`tablet51`, the ZOOM IN! dives into it), the giant pandas (`panda51`: white body, black legs and shoulder band, round black ears, black eye
patches; the cub with the same features; `PANDA51` + `pandaPt51` for the traces), bamboo, the deer (`deer51`: one side-view silhouette, a pale
belly and rump, spotted fawns, grazing pose; `op` fades them gently), the reserve with its fence and the 10-YEAR clock, the leaf's box-like cells
(`cells51`: rounded boxes in rows, no cell parts), a school microscope (`micro51`, P3 ep07's), the family (`person51`: Mum with dimples and free
earlobes, Dad with attached earlobes, their daughter with both; `earClose51` an ear close up), the three card pictures, Pip's easel
(`easelP51`). Name clash avoided: ep07's `MSC` (the microscope's point table) was not copied (s3.js has its own `MSC`).

## THE COLD OPEN AND THE PAYOFF (how P5 EP1 builds them)
- **Basil's action is tipping a big scoop of fish food over the guppy tank.** His plain POINTING painting: the curled fingers under the pointing
  finger (sprite px 578, 278 of `spr/basil_pointing.png`) hold the scoop's handle, drawn inside the painting's own transform (lib.js buddy0
  `o.held`, `p5e01art.js heldScoop51`); the cup is turned mouth-down at the handle's end and shakes (SHAKA-SHAKA!), flakes pour from its mouth
  onto the water, the cloud on the water thickening. He STANDS ON THE DESK TOP beside the tank (a lizard on the Help Desk): `s1.js basilScoop`
  solves his size and place from the scoop's mouth (just above the tank's rim) and the desk line, never by eye. `keepPose` while he speaks.
- **script.py:** scene `hook` = `("wait", .8)`, o001 Basil, o002 Pip "Basil, what are you doing?", o003 Momo delighted ("Ooh! A guppy party! More
  snacks, more friends!"), o004 Pip doubts ("Um... can food turn into new guppies?"); scene `welcome` = Heart's h005 ("Hello, I'm Heart! Hmm...
  why do living things reproduce? Let's investigate!"): REPRODUCE pops there (the script's shelf note: its first saying, a wide shot, the shelf
  in view; the shelf is hidden only in `hook`).
- **Frame 0 (shot 1, INS):** the Help Desk (blurred), the desk top along the bottom, the tank big at the right, Basil on the desk at the left
  with the scoop over the water and the flakes falling; WHY DO LIVING THINGS / REPRODUCE? slammed in by frame 0 and SHAKA-SHAKA! in the air from
  frame 0.
- **The others arrive by a cut** (shot 2 WIDE: Momo and Pip already standing in front of the desk, Basil still scooping on it), Momo close-up
  (shot 3), Pip close-up (shot 4), then Heart's wide (shot 5).
- **The payoff:** a short WIDE at the Help Desk (the tank clean, Basil on the desk drops ONE small pinch from his pointing fingertip, PLINK!,
  Pip and Momo watching; `shot_rules` wants every scene to open on its WIDE), then the MEDIUM (the script's shot 60): Basil beside the tank,
  the few flakes on the water, tiny newborn guppies darting beside the adults (NEWBORN GUPPIES, a plain line), ONE PINCH is plenty; his cheer
  on "New guppies".
- **The spot the mistake is a different misconception** (the cold open: more food alone makes more animals; Pip's notes: characteristics come
  from the mother only); Pip picked right (card 3), Basil (the cold-open buddy) picked his wrong idea (card 2), Momo picked 1.

## The episode
Scenes: the cold open · welcome · pick (the reserve: eight deer on grass in a fence, 8 DEER, LOTS OF GRASS, the 10-YEAR clock running, NO
YOUNG BORN; 1 THE SAME · 2 MORE · 3 FEWER AND FEWER, each lighting as read) + lock-in (the reserve inside the ring) · picks (Momo 1, Basil 2,
Pip 3) · ZOOM IN! (move 1: the dive into the panda photo on the Help Desk tablet; the mother (bamboo held at her side) and her cub on a plain
backdrop: REPRODUCE, make YOUNG, of their OWN KIND; the cub lit, OFFSPRING with a plain line; Momo close: but WHY?; three panda families one
after another (PANDAS > THEIR YOUNG > THEIR YOUNG, THEIR KIND CARRIES ON); the bamboo-forest wide, the strip running on, YEAR AFTER YEAR; the cub
close: ROUND BLACK EARS, BLACK EYE PATCHES, BLACK LEGS red-traced one at a time; the mother and the cub side by side, the same three traced on
both (PARENT, ITS YOUNG, THE SAME 3 FEATURES); both parents and the cub, gold dotted lines from each parent: CHARACTERISTICS passed on FROM
PARENTS TO THEIR YOUNG; Basil: never baby lizards) · the ride (move 2: Sparkle Warp onto the bamboo leaf in the cub's paw; the trio tiny on the
leaf; the cells close (tiny BOX-LIKE UNITS, packed SIDE BY SIDE); Momo taps one (TAP! TAP!); one cell red-traced, CELL, ALL LIVING THINGS ARE
MADE UP OF CELLS) · card 1 · Basil: even ME? · the cells glow (WOW!), A CELL IS A BASIC UNIT OF LIFE · Pip: a microscope (its chip), goodbye ·
Sparkle Warp POP! back to the cub · card 2 · side by side (NO YOUNG BORN | YOUNG BORN, the year clocks, the counts 8 -> 2 | 8 -> 9; NO YOUNG BORN
big: the old deer fade gently out of view, never lying down, old deer grow old and STOP LIVING, the count red-traced; YOUNG BORN big: spotted
fawns, the reserve stays full, Momo hosting at the side; Basil: Continuity!) · card 3 · the family (MUM: DIMPLES; DAD: ATTACHED EARLOBES with an
ear close-up; THEIR DAUGHTER: both, FROM MUM, FROM DAD; Momo: from both parents!) · card 4 · spot the mistake (Pip's notes; YOU +1) · the answer
(card 3; the reserve with 2 DEER left, the clock full; YOU +1, Pip +1; Momo; Basil: noted) · THE PAYOFF · tell someone at home · the read-along
(seven) · "Now you know!" (about 2 s) · the like and subscribe beat.
- **Mark Sentence cards:** four, read by Basil (his teal disc), each with his own "Say it with me!", EACH ALONE: card 1 after Heart's "Cells!
  All living things are made up of cells." (2:11), card 2 after the POP! back (2:34), card 3 after Basil's "Continuity!" (2:57), card 4 after
  Momo's "From both parents!" (3:18); each intro drawn LIVE over a set that is not the shot just before it (card 1 the glowing cells, card 2 the
  leaf floor, card 3 the reserve, card 4 the family), blurred. Footer "Primary 5 Science · Cycles · Reproduction: why living things reproduce"
  (the script's); highlights CELLS; CELL · BASIC UNIT OF LIFE; REPRODUCE · CONTINUITY; CHARACTERISTICS · PARENTS · YOUNG.
- **The key-word shelf = EXACTLY P5 comb 1 (TheOneApp):** seven pills, filled in the order first said: REPRODUCE (h005), OFFSPRING (z103),
  CONTINUITY (z105), CHARACTERISTICS (z108), CELL (r105), BASIC UNIT OF LIFE (r107), MICROSCOPE (r108); the read-along in the script's order
  (cell, microscope, basic unit of life, reproduce, continuity, characteristics, offspring: lib.js stands the pills in the order Heart reads
  them). Three pops are in the ride (the script's shelf note), so the ride shots keep the shelf in view (only the two transitions and the cards
  slide it aside) and everything in the ride is laid out clear of it. `window.KWLAND`: REPRODUCE 2.0 s (lands 22.53, cut 24.07), OFFSPRING 2.0
  (76.91 / 77.20), CONTINUITY 2.0 (85.82 / 85.95), CHARACTERISTICS 1.66 (100.77 / 100.85), CELL 2.0 (129.58 / 131.31), BASIC UNIT OF LIFE 1.83
  (145.51 / 145.59), MICROSCOPE 2.0 (150.39 / 151.63): every pop lands before its cut. Seven pills reach y 505 at the top right: panels, chips,
  clocks, counts and bubbles are kept out of x > 1380, y < 540 once the pills are there.
- **No items:** `noitems.js`; Pip without goggles, Momo plain (her orange paintings), Basil plain; nothing code-drawn on anyone (the scoop and
  the pinch are props held in Basil's painted paw, not worn).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
(60 fps) -> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh` (it also stops unless ffprobe reads
1920,1080,60/1). Every line aligned (pocketsphinx; three aligner words added: earlobes, fawns, box-like). `voice_json/` keeps the word timings.

- **Fixes from the visual review before the render** (stills every 2 s, 155 frames (`/dev/shm/p5ep01ex/sh/`), each fixed shot again
  (`pr/b_*`, `pr/c_*`, `pr/d_*`), then a second pass offset 1 s with the bubbles laid out, 155 frames (`sh2/`)): Basil floating in mid-air at the
  desk (now standing on the desk top, his size solved from the scoop's mouth and the desk line); the scoop's cup open towards the handle (turned
  mouth-down); the mother panda's bamboo stalk across her face (held at her side); the deer drawn as a box with stick legs (redrawn as one
  side-view silhouette with tapered legs, a real neck and muzzle); the cells read as a brick wall (rounded boxes, light walls, uneven rows);
  black edges round the zoomed-out cells; the ride wide's leaf too small; the riders crossing in the shrink (Pip set further back: face_cover_scan
  flagged one frame); the generations too small and two near-identical generation shots (the second is now the bamboo-forest wide with a year
  ribbon); the cub close cut at the frame bottom and its labels under the shelf; the mother / cub side by side too small; CHARACTERISTICS chips
  over the parents' heads; the CHARACTERISTICS pop over the cub's face (moved to the free right side); the REPRODUCE pop crossing Basil's head in
  the welcome (face_cover_scan; moved right); the MICROSCOPE pop over Pip; TAP! TAP! over the buddies; the microscope chip on Momo's ear; the trio
  crowded in the back-to-size wide; every chip, count, clock and panel under the seven-pill shelf (the side-by-side panels lowered, the reserve
  chips moved left); the family too small, DAD and FROM DAD under the shelf, the ear close-up unreadable (redrawn: a side view, the ear darker
  than the cheek); Pip's corrected card behind Pip; the spot MED's Basil off the frame edge; the payoff tank and chips under the shelf, the fry
  too small, the NEWBORN GUPPIES chip at the frame edge; the read-along MED showing only the buddies' heads and the last WIDE crowding the trio.
  shot_rules on the census: SHAKA-SHAKA! touching the frame edge, Basil cut at the spot MED's edge, Momo's s103 line with her off screen (she
  now hosts the YOUNG BORN insert), the payoff opening on a MED (a short WIDE first): all fixed, then ALL RULES PASS.

- **After the render:** the 2 s contact sheets (`/dev/shm/p5ep01ex/v1/vsheet_*`, 8 sheets, 155 frames) and the cut sheets
  (`/dev/shm/p5ep01ex/cut/cutsheet_1..6`, 72 cuts). shot_rules on the video found one near-duplicate cut at 171.01 (the NO YOUNG BORN insert
  into the YOUNG BORN insert: two full-frame reserves, only 19 % of the picture changed). Fixed: YOUNG BORN is now the reserve in a big panel
  on a deep green with the clock, the count and the chips in a column at the right (a light card behind the clock so YEARS reads); only frames
  10200-10800 (170-180 s, two whole render chunks) were re-rendered (`render.js 1 3 170 180`) and spliced in by packet count (10200 + 600 +
  7775 = 18575 frames); the decoded frames either side of the span (10195-10199, 10800-10804, 18570-18574) are identical to the first render
  (framemd5); then the mux and every check again. Bubbles re-laid: no bubble moved. The first full render is kept as `p5ep01_ex_v1.mp4` in RAM.

## THE PRE-UPLOAD CHECKLIST (vault `Reference/Explained-Checklist.md`, copied and filled BEFORE the upload)
Evidence: the stills (RAM `/dev/shm/p5ep01ex/`: `sh/` every 2 s before the render (155 frames), `sh2/` offset 1 s (155), `pr/` every fixed shot,
`v1/vsheet_*` every 2 s from the render, `cut/cutsheet_*` two frames per cut (72 cuts)), `qa/` (every check's output), the ffprobe line. All 19
items PASS; filled in BEFORE the upload.
1. **Cold open: PASS.** 0:00 Basil on the void deck Help Desk tipping a big scoop of fish food over the class guppy tank, flakes pouring onto
   the water, adult guppies below (shot 1; WHY DO LIVING THINGS / REPRODUCE? and SHAKA-SHAKA! in frame 0, so the question is on screen inside 5 s);
   his line (o001, 0.96 s: "Extra food for the guppies! More food, more guppies. Obviously."); Pip "Basil, what are you doing?" (6.0 s); Momo
   delighted ("A guppy party!"), Pip doubts ("can food turn into new guppies?"); Heart: "Hello, I'm Heart! Hmm... why do living things
   reproduce? Let's investigate!" (h005, 16.4 s); his mistake leads to the pick (Basil picks 2, more). Safe: the class fish tank.
2. **The pick: PASS.** Three numbered cards (1 THE SAME · 2 MORE · 3 FEWER AND FEWER, each the reserve's deer), the ring (6 s + bell, 7.2 s scene),
   LOCKED IN!, the four-face score bar from the pick to the answer; the buddies reveal after the viewer with one line each (Momo 1, Basil 2, Pip 3);
   the cold-open buddy picks his wrong idea; the wrong idea rotates (P4 EP2 Basil's soil idea; here Basil's "more food, more animals" with Momo's
   "nobody takes any away" the other wrong card).
3. **ZOOM IN! (move 1): PASS.** The dive into the panda photo on the Help Desk tablet (shot 15); one idea at a time, lit / traced / labelled:
   REPRODUCE (make YOUNG of their OWN KIND); the cub lit, OFFSPRING with a plain line; CONTINUITY (the generations); the cub's eye patches, ears and
   legs red-traced and labelled one at a time; the same three traced on the mother and the cub side by side (CHARACTERISTICS); FROM PARENTS TO
   THEIR YOUNG.
4. **The ride (move 2): PASS.** Sparkle Warp shrink in onto the bamboo leaf and POP! back (`TRS = "warp"`: the theme map's style for life cycles /
   reproduction, P5 EP1-8); `shot_rules`: moves 2; `camera_motion_check` RESULT: PASS (0 moving shots counted on the video, 66 still shots,
   largest travel 42 px: animation).
5. **Side by side: PASS.** NO YOUNG BORN | YOUNG BORN with a year clock on each and the counts (8 -> 2 | 8 -> 9), then each big: the old deer
   fade gently (never lying down), the count red-traced; spotted fawns beside the adults; the family: Mum's DIMPLES and Dad's ATTACHED EARLOBES
   red-traced and labelled (an ear close-up), the daughter with both, FROM MUM, FROM DAD.
6. **Spot the mistake: PASS.** Pip's MY NOTES easel, one real mistake ("A young one gets all its characteristics from its mother.": a different
   misconception from the cold open's "more food, more animals"); "Spot the mistake? Cross your arms!" and the ring (5 s count + bell); red strike
   through "all its characteristics from its mother.", then the green "A young one gets its characteristics from both its parents."; the doodle's
   cub with its mother only cross-fades to the cub between both its parents; Pip worried (thinking) in the ring and shy (oops) through the fix, the
   strip and the score; Momo reads the mark sentence (definitions 1.5); YOU +1, the buddies nothing (SCORE4 [1, 0, 0, 0] at the coin).
7. **The answer and the score: PASS.** Card 3 (THE ANSWER stamp); the reserve with 2 DEER left, the 10-YEAR clock full, old deer stop living, NO
   YOUNG to take their place; YOU +1, Pip +1 (2 : 1 : 0 : 0); Momo: no young came; Basil: noted.
8. **Say it with me: PASS.** Four P3 Mark Sentence cards, one sentence each (definitions 1.1, 1.2, 1.3, 1.6 word for word), "1 of 4" ... "4 of 4",
   read by Basil (never Heart), each with his own "Say it with me!"; each alone right after the line that shows its idea (2:11, 2:34, 2:57, 3:18);
   never two back to back (cut sheet: each card's neighbours are other beats).
9. **The key-word shelf: PASS.** Top right under the score pill; the pills are exactly comb 1 (CELL, MICROSCOPE, BASIC UNIT OF LIFE, REPRODUCE,
   CONTINUITY, CHARACTERISTICS, OFFSPRING; filled in the order first said), each pops with the "term" chime and lands before the next cut
   (KWLAND above; CHARACTERISTICS 1.66 s and BASIC UNIT OF LIFE 1.83 s are shortened to land before their cut); nothing kept under the seven pills.
10. **The close: PASS.** The payoff (4:21: the Help Desk wide, Basil drops ONE pinch, PLINK!; then the medium: the few flakes on the water,
   tiny newborn guppies darting beside the adults, NEWBORN GUPPIES, "So THAT's how!"); "Tell someone at home!"; the read-along (seven); "Now you
   know!" held 2.2 s on its card (300.10 -> 302.27, the trio cheering) before the like and subscribe beat for grown-ups (`../subscribe_end.js`).
11. **Thumbnail: PASS.** Basil (`basil_v2_surprised`, his plain painting) big at the left, surprised; a saturated orange burst; MORE GUPPIES? (no
   answer); the guppy tank with the fish food thick on the water and a ?; chip P5. The video before it in both playlists (Lfl_1J8Wgjo, the old P5
   ice video) has no buddy and a grey-lavender picture: buddy and colour differ. `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; the stills and sheets: Pip without goggles, Momo plain, Basil plain, only the teacher's paintings
   (shot_rules: all Basil draws `basil_*`, no code hat); the scoop and the pinch are held in Basil's painted paw, not worn; no broken or cut-off
   parts seen on any buddy shot.
13. **Shots and timing: PASS.** `shot_rules` ALL RULES PASS on the census and on the video (0 cuts inside lines, 0 cropped faces / bubbles /
   sound-words, longest shot 8.65 s, no near-duplicate cut, no frozen pose or still raised arm); every line under 8 s (longest 7.56 s, p103);
   `hold_check` longest hold 8.25 s, 0 over 10 s; `face_cover_scan`: no face covered; sound-words inside the frame, off faces and bubbles.
14. **The file: PASS.** ffprobe `1920,1080,60/1,18575` (309.58 s); -16.1 LUFS, true peak -3.3 dBTP, 0 decode errors; music under the whole
   episode (theme / lite / wonder / calm beds, a calm bed under both rings and through the count-in to "Now you know!"; every sound cue carries a
   value where it needs one: `glow` 0/1).
15. **Science: PASS.** All living things are made up of cells; a cell is a basic unit of life (box-like units only, no cell parts); living things
   reproduce, making young of their own kind (offspring), to ensure the continuity of their kind; the cub's black eye patches, round black ears and
   black legs are its parents' too; characteristics are passed on from parents to their young, from both parents (dimples from Mum, attached
   earlobes from Dad); with no young the old deer "grow old and stop living", fading gently, never lying down or "dying"; food alone makes no new
   guppies, new guppies come from their parents (guppies give birth to live young: fry, no eggs); a pinch, not a scoop. P5 vocabulary rules: no
   particles, no "die" / "dead" in narration or on screen, no energy, no genes / DNA. (The spelling sentence for continuity, "so it does not die
   out", is the old comb's pair kept verbatim because its clip exists: the script's note for the teacher.)
16. **Spelling list: PASS.** Seven words, all real key words; six are the old P5 no. 1 comb's pairs verbatim and basic unit of life is the
   new_pairs.json pair (P5 EP1); `add_spell_clips.py --dry-run` on the seven pairs: "7 pairs, 14 lines: 14 already have Heart's clip, 0 to record";
   no sentence holds another form of its word (the tool's lint passes).
17. **Title: PASS.** "Reproduction: Cells, Continuity, Characteristics | Why Do Living Things Reproduce? | P5 EP1" (91 characters).
18. **Upload: PASS (as configured).** A new upload (no replaces / retire_old), public, Made for Kids (set by explained_upload.py); the playlists
   listed read-only: the old P5 videos are in PLNNQRWTNOoB8 (8: 6nN7Gq9nC_w first ... Lfl_1J8Wgjo last) and PLPfEuT7l4KjI (six at 34-39, then
   4eCBoyLL3OE and Lfl_1J8Wgjo at 117-118); 'after' Lfl_1J8Wgjo (the LAST old P5 video) in both; `--check`: "would insert at position 8 (after
   Lfl_1J8Wgjo before the end)" and "at position 119 (after Lfl_1J8Wgjo before the end)"; chapters in the description (8, every one at least 10 s),
   the grown-ups line after the first paragraph. Old videos untouched (6nN7Gq9nC_w stays live and public).
19. **App: PASS (PR #317 opened after the upload, with the new id; npm test: only 208, 636, 639 fail).** TheOneApp P5 no. 1 edited in place (`was: '6nN7Gq9nC_w'`, nine
   moments, the old keys moved: O.cell, CH.reproduction, lab:p5-1-1/2/3, mix:lifecycles:66); comb 1 = the seven key words (same number, new title);
   npm test: only 208, 636, 639 may fail (519 fails until the video title is changed with the comb: checked after the edit); the website never
   deployed; the PR is not merged here (the main session merges it).

## Result
5:10 on YouTube (309.58 s, 1920x1080, **60 fps**, 18575 frames), 73 staged shots, 2 camera moves. Uploaded as **uPq6vPW_V_k** (public, Made for
Kids, the buddy thumbnail: Basil, orange burst, MORE GUPPIES?, chip P5). Playlists (`--check` first: "would insert at position 8 (after
Lfl_1J8Wgjo before the end)" in PLNNQRWTNOoB8 and "at position 119" in PLPfEuT7l4KjI; read back after: ... 4eCBoyLL3OE, Lfl_1J8Wgjo,
uPq6vPW_V_k at the end of both; no other video moved; 6nN7Gq9nC_w still at 0 and 34). Why there: the brief puts the new P5 run right after the
LAST old P5 video in each playlist that holds them, and Lfl_1J8Wgjo is the last one in both. Chapters in the description (0:00, 0:24, 1:05,
1:48, 2:40, 3:26, 4:02, 4:21); `apply_chapters.py --only uPq6vPW_V_k`: 0 of 0. Checks on the final video: shot_rules ALL PASS (census and
video); hold_check longest 8.25 s, 0 over 10 s; camera_motion_check PASS; face_cover_scan no face covered; -16.1 LUFS, true peak -3.3 dBTP, 0
decode errors; ffprobe 1920,1080,60/1. The first render failed one video check (a near-duplicate cut at 171.01); fixed by re-rendering 170-180 s
and splicing (see above); the spliced file is the one uploaded.
