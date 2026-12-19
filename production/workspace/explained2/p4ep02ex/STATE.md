# P4 EP2 "Plant System: Leaves, Stem, Roots, Absorb, Transport | Where Does a Plant Get Its Food? | P4 EP2": the NEW TheOneApp, Explained episode for P4 EP2 (the plant system). STATE (30 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep02_explained_script.md`, NOT the old story script
`p4_ep02_script.md`; written to the v6 rules): the cold open in an HDB corridor by day (Basil presses a biscuit into the soil of his potted sweet
basil plant: "Lunch for my basil plant! It eats from the soil, so... one biscuit!") and its payoff (the soil biscuit into the bin, the pot in the sun
by the railing ON THE FLOOR, the soil watered, a clean biscuit from the packet for Basil himself); the four Mark Sentence cards each alone (card 1
after Momo's gases line, card 2 after the roots, card 3 straight after the ride, card 4 after the answer), read by Pip; the spot the mistake on
Momo's notes ("The stem only holds the plant upright." -> "holds the plant upright and transports water, mineral salts and food."); the like and
subscribe end beat; no GLITCH; no guest (the plant has no face and is not Chilli). The teacher (30 Nov): "once ready, you may continue for all
videos on Primary 4 following the same concepts" and new Explained episodes for EP1 and EP2 ("yes"); no review round. The script's FLAGS are
built as the script stands: six key words (FLAG 1), the 'transport' spelling sentence verbatim (FLAG 2), "a plant makes its own food in its
leaves" (FLAG 3), Basil and his basil plant (FLAG 4); the thumbnail uses FLAG 5's alternative, Pip on purple (EP1 before is Momo on cyan, 3B
after is Basil on orange). The buddies wear NO items (Pip has no goggles; the script's one goggles mention is out of date).
**LIVE: https://youtu.be/n81LoS00DXE** (30 Nov 2026 UTC; public, Made for Kids; both P4 playlists at position 4, right after the new EP1
-xmVg8DZO7s and right before 3B 4DpzX-8Jmxk; the old story EP2 GxL7QnGjaMc stays live where it is). TheOneApp PR #316 (no. 2 edited in place,
`was: 'GxL7QnGjaMc'`, comb 2 = the six key words): OPEN (not merged here; the main session merges it under the teacher's standing OK).
Copied from `../p4ep01ex/` (the key-word shelf, the P3 Mark Sentence cards, the spot-the-mistake easel / ring / strike, the cold open recipe with
a held prop, the subscribe beat, `noitems.js`, the 60 fps `render.js`, lib.js buddy0 `o.held`); `ep01art.js` swapped for the new `ep02art.js`.
Shared files used, not changed: `../transitions.js` + `../transitions_sfx.js` (style **"flow", Flow Rush, tint "water"**: the theme map's style
for plant systems; a ride in a drop of water from the soil, into a root, up the stem, into a leaf), `../subscribe_end.js`, `../qa/*`, `../kit/*`.
Shared file changed (backward compatible): `../thumb_p4ex.js` (a new `p4ep02ex` entry only).
New code art in `ep02art.js` (see its header): the HDB corridor `BG.cor02` (one-point perspective: the unit wall with a door and its metal gate,
a window grille and a far door at the left; the open side at the right with the parapet, its rail, the sky and the far blocks; the floor tiles;
THE SUN on the floor by the parapet, the wall side in shade; not baked: drawn live), the potted sweet basil plant `potPlant02` (a soft green stem,
oval leaves in pairs, no flowers, NO face), the cut-away plant `plantX02` (white healthy roots in a soil cross-section, the pot's outline dashed;
`o.see`: the see-through stem, blue water drops UP from the root tips to the leaves, golden food specks from the leaves to every part, down to
the roots and up to the new shoot), the biscuit, its open packet (no words), the bin, a plate, the leaf underside circle (tiny openings, puffs
in and out, no gas names), the root-tip circle (water drops and mineral-salt specks moving INTO the tip, no root hairs), the ride sets (soil
grains like boulders, the root taking the drop in, inside the green stem rushing up, inside a leaf with light streaming in and golden specks),
the clear water drop round the riders, the card pictures and Momo's easel. Name clashes found and renamed: `leafTip` (trail.js) -> `lfTip02`,
`RW` (ep11art.js) -> `RW02`.

## THE COLD OPEN AND THE PAYOFF (how EP2 builds them)
- **Basil's action is pressing a biscuit into the soil.** His plain POINTING painting: the curled fingers under the pointing finger (sprite
  px 575-600, 262-300 of `spr/basil_pointing.png`) hold the biscuit (r 64 sprite px), drawn inside the painting's own transform (lib.js buddy0
  `o.held`, `ep02art.js heldBiscuit02`), so it moves with him. He LEANS IN: the painting tilted 16 degrees and rocking 3 degrees (a press), placed
  from the biscuit's own point (`s1.js basilPress`: the feet are solved from the target point on the soil), and a soil lump plus the pot's front
  rim are drawn again in front of the biscuit (`potFront02`, `potLip02`), so it reads as pushed in. `keepPose` while he speaks (as EP1's Momo).
- **script.py:** scene `hook` = `("wait", .8)`, o001 Basil (4.8 s), o002 Pip "Basil, what are you doing?", o003 Momo doubts ("A biscuit? Do
  plants even eat biscuits?"), o004 Pip ("Hmm... maybe it's thirsty, not hungry?"); scene `welcome` = Heart's h005. No key word is said in the
  cold open, the pick or the payoff (LEAVES is first said at 1:05, z103).
- **Frame 0 (shot 1, INS):** the corridor by door 1 (blurred), the pot big, Basil leaning in with the biscuit at the soil, the open packet;
  WHERE DOES A PLANT / GET ITS FOOD? slammed in by frame 0 and SQUISH! in the air from frame 0.
- **The others arrive by a cut** (shot 2 WIDE: Pip and Momo already standing in the corridor, Basil still pressing), Momo close-up (shot 3), Pip
  close-up (shot 4), then Heart's wide (shot 5).
- **The payoff:** shot 61 WIDE (the corridor: Basil, flipped, holds the soil-covered biscuit over the bin by the door, PLOP!; the pot already
  in the sun by the railing on the floor (IN THE SUN), a dark dent where the biscuit was; Pip and Momo watching), then shot 62 MED: Basil beside
  the pot in the sun, the watering can in his pointing paw (`heldCan02`), the stream landing on the soil (SPLOSH!, the soil darkens), then his
  laughing painting with a clean biscuit from the packet at his mouth, a bite gone (`heldBite02`, CRUNCH!, crumbs): "So THAT's how! Light for the
  leaves, water for the roots. The biscuits are mine!". The plant is never shown eating anything; the soil biscuit goes in the bin.
- **The spot the mistake is a different misconception** (the cold open: food comes from the soil, M-20; Momo's notes: the stem's only job is
  support, plants:39); Momo picked right (card 1), Basil (the cold-open buddy) picked his wrong idea (card 2), Pip picked 3 (the water).

## The episode
Scenes: the cold open · welcome · pick (the plant with the biscuit in its soil, a ?; 1 IT MAKES ITS OWN · 2 FROM THE SOIL · 3 THE WATER WE GIVE
IT, card 3 big on its own shot) + lock-in · picks (Momo 1, Basil 2, Pip 3) · ZOOM IN! (move 1: the dive onto the plant in the corridor; the
cut-away plant on a plain backdrop, a red trace round its outline (A PLANT IS A SYSTEM), the leaves, stem and roots glow once each; the LEAVES
traced and lit, light streaming in; the leaf underside (tiny OPENINGS, GASES IN, GASES OUT; Momo at the side) · card 1 · the STEM traced (HOLDS
THE PLANT UPRIGHT, so its leaves get LIGHT); the see-through stem (TRANSPORT; a key: a drop = WATER goes UP, a speck = FOOD: ALL PARTS); Basil:
but WHAT happens down in the soil?; the ROOTS traced (HOLD THE PLANT FIRMLY in the ground); the root tip (ABSORB · WATER · MINERAL SALTS) · card 2
· the ride (move 2: Flow Rush, water tint: into a drop beside a root tip (a ROOT TIP); the drop taken into the root (SLURP!, the root ABSORBS the
water, + MINERAL SALTS in it); Basil and Pip rushing up the stem (WHOOSH!); the drop carried up the stem into a leaf (the stem TRANSPORTS, water +
mineral salts UP, a blue up arrow); inside the leaf (LIGHT in, FOOD is made, TWINKLE!); golden food from the leaves down to the roots and up to the
new shoot (two gold arrows, FOOD from the LEAVES to ALL PARTS, down AND up); goodbye; Flow Rush POP! back to the trio beside the plant) · card 3 ·
side by side (ROOTS · STEM · LEAVES, each picture red-traced, two jobs each; Basil glancing at his packet; FROM THE SOIL: WATER · MINERAL SALTS |
MADE IN THE LEAVES: FOOD, red traces round the root tips and the leaves; Momo: a plant is a system) · spot the mistake (Momo's notes; YOU +1) · the
answer (card 1 THE ANSWER; a sunlit leaf, FOOD: made in its LEAVES, using LIGHT, the biscuit on a plate: BUDDY SNACK; YOU +1, Momo +1; Pip: water is
not food; Basil laughing, RIMSHOT) · card 4 · THE PAYOFF · tell someone at home · the read-along (six) · "Now you know!" (about 2 s) · the like
and subscribe beat.
- **Mark Sentence cards:** four, read by Pip (his purple disc), each with his own "Say it with me!", EACH ALONE: card 1 after Momo's gases line,
  card 2 after the root tip, card 3 straight after the ride, card 4 after Basil's "Show-off!"; each intro drawn LIVE over its own set, never the
  shot just before it (card 1 the leaf underside, card 2 the root tip, card 3 the see-through stem, card 4 the sunlit leaf and the plate). Footer
  "Primary 4 Science · Systems · Plant system" (the script's); highlights TAKE IN AND GIVE OUT GASES · TINY OPENINGS; HOLD THE PLANT FIRMLY · ABSORB
  WATER AND MINERAL SALTS; HOLDS THE PLANT UPRIGHT · TRANSPORTS WATER, MINERAL SALTS AND FOOD; MAKES ITS OWN FOOD · LEAVES · LIGHT.
- **The key-word shelf = EXACTLY P4 comb 2 (TheOneApp):** LEAVES (z103), STEM (z105), TRANSPORT (z106), ROOTS (z108), ABSORB and MINERAL SALTS
  (z109), in the order first said, all in INS shots. `window.KWLAND`: every pop holds 2.0 s and lands before its cut (lands 67.56 / 84.48 / 91.52 /
  97.98 / 102.88 / 104.22 s, cuts 69.34 / 87.17 / 92.41 / 99.37 / 105.89 / 105.89 s).
- **No items:** `noitems.js`; Pip without goggles, Momo plain (her orange paintings), Basil plain; nothing code-drawn on anyone (the biscuit, the
  can and the clean biscuit are props held in Basil's painted paw, not worn).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
(60 fps) -> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh` (it also stops unless ffprobe reads
1920,1080,60/1). Every line aligned (pocketsphinx; one aligner word added: show-off). `voice_json/` keeps the word timings of this build.

- **Fixes from the visual review before the render** (stills every 2 s, 144 frames, then each fixed shot again, then a second pass offset 1 s with
  the bubbles laid out, 144 frames): the pot's rim hid the soil (now an elliptical rim with the soil showing, the biscuit bigger, r 64);
  SQUISH! far from the biscuit; Momo's pick bubble pointing at Basil; the ROOTS pop on its label; the root tip's drops and salt specks too small;
  the riders too small in the soil drop and the drop's highlight on Pip's body (now high on the drop, off every buddy); FOOD is made under the
  bubble in the leaf; the three panels, the leaves picture and the soil/leaves panels under the six-pill shelf (all moved below y 470);
  Basil's and Pip's bubbles over the shelf; Momo's ear under the shelf in her shy close-up; the payoff's pot and IN THE SUN chip under the shelf;
  the watering can's spout below the rim, its water falling in front of the pot (now a stream from the spout onto the soil, the rim drawn in
  front of it); SPLOSH! on the shelf and then on a chip; CRUNCH! touching Basil's bubble; Basil's head cut off in the read-along MED; Momo on the
  MINERAL SALTS pill in the last read-along wide; the root-tip chips shown only for a moment (z109 held 0.8 s longer, chips after the pops);
  the easel's words too small (54 px); Pip's fix bubble kept at its scene spot (fixbub). shot_rules on the census: SLURP!, TWINKLE! and CRUNCH!
  at the frame edge, Basil cut at the read-along wide's right edge (all moved in). After the render: the 2 s contact sheets
  (`/dev/shm/p4ep02ex/v1/vsheet_*`, 6 sheets) and the cut sheets (`/dev/shm/p4ep02ex/cut/cutsheet_1..3`, 69 cuts): nothing new found.

## THE PRE-UPLOAD CHECKLIST (vault `Reference/Explained-Checklist.md`, copied and filled BEFORE the upload)
Evidence: the stills (RAM `/dev/shm/p4ep02ex/`: `sh/` every 2 s before the render (144 frames), `sh2/` offset 1 s (144), `pr/` every fixed shot,
`v1/vsheet_*` every 2 s from the render, `cut/cutsheet_*` two frames per cut (69 cuts)), `qa/` (every check's output), the ffprobe line. All 19
items PASS; filled in BEFORE the upload.
1. **Cold open: PASS.** 0:00 Basil in the HDB corridor by his door, leaning in, pressing a biscuit into the soil of his potted basil plant, the
   open packet beside it (shot 1; WHERE DOES A PLANT / GET ITS FOOD? and SQUISH! in frame 0, so the question is on screen inside 5 s); his line
   (o001, 0.96 s: "Lunch for my basil plant! It eats from the soil, so... one biscuit!"); Pip "Basil, what are you doing?" (6.3 s); Momo
   doubts, Pip puzzled (thirsty?); Heart: "Hello, I'm Heart! Hmm... where does a plant get its food? Let's investigate!" (h005, 15.6 s); his
   mistake leads to the pick (Basil picks 2, "from the soil"). Safe: no tools, the pot on the floor.
2. **The pick: PASS.** Three numbered cards (1 IT MAKES ITS OWN, a sunlit leaf · 2 FROM THE SOIL, a heap of soil · 3 THE WATER WE GIVE IT, a
   watering can), the ring (6 s + bell, 7.2 s scene), LOCKED IN!, the four-face score bar from the pick to the answer; the buddies reveal after
   the viewer with one line each (Momo 1, Basil 2, Pip 3); the cold-open buddy picks his wrong idea; the wrong idea rotates (EP1 Momo's, here
   Basil's; Pip's "water is their food" the other wrong card).
3. **ZOOM IN! (move 1): PASS.** The dive onto the basil plant in the corridor (shot 16); one idea at a time, lit / traced / labelled: the whole
   cut-away plant's outline traced (A PLANT IS A SYSTEM), the leaves, stem and roots glowing once each; the LEAVES lit and traced, light streaming
   in; the leaf underside (tiny OPENINGS, GASES IN, GASES OUT); the STEM traced (HOLDS THE PLANT UPRIGHT); the see-through stem (TRANSPORT); the
   ROOTS traced (HOLD THE PLANT FIRMLY); the root tip (ABSORB · WATER · MINERAL SALTS).
4. **The ride (move 2): PASS.** Flow Rush shrink in and POP! back, water tint (`TRS = "flow"`, `TRT = "water"`: the theme map's style for plant
   systems); `shot_rules`: moves 2; `camera_motion_check` RESULT: PASS (0 moving shots counted on the video, 69 still shots, largest travel 43 px:
   animation).
5. **Side by side: PASS.** ROOTS · STEM · LEAVES, each picture red-traced and labelled, two jobs each; FROM THE SOIL: WATER · MINERAL SALTS |
   MADE IN THE LEAVES: FOOD, red traces round the root tips and round the leaves.
6. **Spot the mistake: PASS.** Momo's MY NOTES easel, one real mistake ("The stem only holds the plant upright.": a different misconception from
   the cold open's "food comes from the soil"); "Spot the mistake? Cross your arms!" and the ring (5 s count + bell); red strike through "only
   holds the plant upright.", then the green "holds the plant upright and transports water, mineral salts and food."; the doodle's plain stem
   cross-fades to the stem with water drops going up and food specks; Momo worried (thinking) in the ring and shy (oops) through the fix, the
   strip and the score; YOU +1, the buddies nothing (SCORE4 [1, 0, 0, 0] at the coin).
7. **The answer and the score: PASS.** Card 1 (THE ANSWER stamp); a sunlit leaf, FOOD: made in its LEAVES, using LIGHT, the biscuit on a plate
   (BUDDY SNACK); YOU +1, Momo +1 (2 : 0 : 1 : 0).
8. **Say it with me: PASS.** Four P3 Mark Sentence cards, one sentence each, "1 of 4" ... "4 of 4", read by Pip (never Heart), each with his own
   "Say it with me!"; each alone right after the line that shows its idea (1:13, 1:45, 2:30, 3:56); never two back to back (cut sheet: each
   card's neighbours are other beats).
9. **The key-word shelf: PASS.** Top right under the score pill; the pills are exactly comb 2 (LEAVES, STEM, TRANSPORT, ROOTS, ABSORB, MINERAL
   SALTS), each pops with the "term" chime, holds 2.0 s and lands before the next cut (KWLAND above); panels, chips, the payoff's plant and the
   bubbles kept out from under the six pills.
10. **The close: PASS.** The payoff (4:04: the corridor wide, the soil biscuit into the bin, PLOP!, the pot IN THE SUN on the floor by the
   railing; then the medium: Basil waters the soil (SPLOSH!) and eats a clean biscuit from the packet (CRUNCH!), "So THAT's how!");
   "Tell someone at home!"; the read-along (six); "Now you know!" held 2.2 s on its card (279.07 -> 281.23, the trio cheering) before the like and
   subscribe beat for grown-ups (`../subscribe_end.js`).
11. **Thumbnail: PASS.** Pip (his plain painting from the episode's page, no goggles) big at the left, surprised; a saturated purple burst;
   WHERE'S ITS FOOD? (no answer); the potted basil plant with the biscuit in its soil and a ?. Differs from the episode before in the playlists
   (EP1, Momo on cyan) and the one after (3B, Basil on orange). `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; the stills and sheets: Pip without goggles, Momo plain, Basil plain, only the teacher's paintings
   (shot_rules: all Basil draws `basil_*`, no code hat); the biscuit, the can and the clean biscuit are held in Basil's painted paw, not worn; no
   broken or cut-off parts seen on any buddy shot.
13. **Shots and timing: PASS.** `shot_rules` ALL RULES PASS on the census and on the video (0 cuts inside lines, 0 cropped faces / bubbles /
   sound-words, longest shot 7.99 s, no near-duplicate cut, no frozen pose or still raised arm); every line under 8 s (longest 5.84 s, s103);
   `hold_check` longest hold 7.25 s, 0 over 10 s; `face_cover_scan`: no face covered; sound-words inside the frame, off faces and bubbles.
14. **The file: PASS.** ffprobe `1920,1080,60/1,17313` (288.55 s); -16.1 LUFS, true peak -3.7 dBTP, 0 decode errors; music under the whole
   episode (theme / lite / wonder / calm beds, a calm bed under both rings and through the count-in to "Now you know!"; no NaN; the quietest
   second of the mix -31.7 dB, none below -40 dB).
15. **Science: PASS.** A plant is a system; the leaves make food for the plant using light and take in and give out gases through tiny openings
   (puffs, no gas names); the stem holds the plant upright (so the leaves get light) and transports water, mineral salts and food; the roots hold
   the plant firmly in the ground and absorb water and mineral salts (never food); water and mineral salts go UP (blue drops, a blue up arrow),
   food goes from the leaves to all parts, down and up (gold specks, two gold arrows); water is not food; healthy white roots; no face on the
   plant; the biscuit only sits in the soil, then goes in the bin; the pot on the floor, never on the ledge; no xylem, phloem, stomata, tubes,
   oxygen, carbon dioxide, photosynthesis or nutrients on screen or said; no veins drawn (3B).
16. **Spelling list: PASS.** Six words, all real key words, in the order first said; all six are P4 no. 2's pairs verbatim;
   `add_spell_clips.py --dry-run` on the six pairs: "6 pairs, 12 lines: 12 already have Heart's clip, 0 to record"; no sentence holds another
   form of its word (spell-complete test passes).
17. **Title: PASS.** "Plant System: Leaves, Stem, Roots, Absorb, Transport | Where Does a Plant Get Its Food? | P4 EP2" (96 characters).
18. **Upload: PASS (as configured).** A new upload (no replaces / retire_old), public, Made for Kids (set by explained_upload.py); both P4
   playlists RIGHT AFTER the new EP1 -xmVg8DZO7s (listed read-only: position 3 in both PLK9BW3T6kXx4 and PLPfEuT7l4KjI), so EP2 lands at
   position 4, right before 3B 4DpzX-8Jmxk; chapters in the description (8, every one at least 10 s), the grown-ups line after the first
   paragraph. Old videos untouched (GxL7QnGjaMc stays live).
19. **App: PASS.** TheOneApp no. 2 edited in place (`was: 'GxL7QnGjaMc'`, nine moments, the old keys moved: O.plant, O.transport, M-20, M-21,
   mix:plants:38/39/40, lab:p4-1-1/2/4, lab:p4-2-3), comb 2 = the six key words; tests that pinned the old no. 2's times re-pointed to the new
   moments (moments.test.mjs: M-20 -> 1:03, lab p4-1-2 -> 1:03, the stem question -> 1:20, the button label; moments-tags.test.mjs: 'P4 2 1:03',
   "Roots absorb food" -> the roots moment 1:33); npm test with a real-format id: only 208, 636, 639 fail (as main); the website never deployed.

## Result
4:49 on YouTube (288.55 s, 1920x1080, **60 fps**, 17313 frames), 70 staged shots, 2 camera moves. Uploaded 30 Nov 2026 as **n81LoS00DXE** (public,
Made for Kids, the buddy thumbnail: Pip, purple burst, WHERE'S ITS FOOD?), both P4 playlists at position 4 right after -xmVg8DZO7s (`--check`
first: "would insert at position 4 (after -xmVg8DZO7s before 4DpzX-8Jmxk)" in both; read back after: ... hFAqFuGjwsk, -xmVg8DZO7s, n81LoS00DXE,
4DpzX-8Jmxk ...; no other video moved). Chapters in the description (0:00, 0:22, 0:56, 1:55, 2:39, 2:59, 3:33, 4:04); `apply_chapters.py --only
n81LoS00DXE`: 0 of 0. Checks on the final video: shot_rules ALL PASS; hold_check longest 7.25 s, 0 over 10 s; camera_motion_check PASS;
face_cover_scan no face covered (census); -16.1 LUFS, true peak -3.7 dBTP, 0 decode errors; ffprobe 1920,1080,60/1. The first render passed
every check and is the one uploaded.
