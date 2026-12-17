# P4 EP9 "Solid, Liquid or Gas? Definite Shape, Definite Volume, Compressed | P4 Science": the seventh new-style TheOneApp, Explained episode. STATE (29 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep09_explained_script.md`, re-timed from 0:00.3); the
teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put them live" (later EP15; no review round).
**LIVE: https://youtu.be/m05nOtJkFTA** (30 Nov 2026 UTC; both P4 playlists after pT04zqL8ZQw, position 9; TheOneApp PR #298, entry 9B + its spelling comb: merged, not deployed). Copied from `../p4ep08ex/` (the live 8B, the template) and changed only here; the one shared file changed
is `../thumb_p4ex.js` (an entry added for p4ep09ex). `lib.js` here (the episode's own copy) gained `window.KWRC` (the read-along pill spots).

## TWO NEW STANDING PIECES (the teacher, 29 Nov 2026, for EP9 on): EP10+ COPY THEM FROM HERE
1. **The key-word shelf, top right, under the score pill** ("remember to also placed the keywords on the top right corner. these are the
   spelling words found in the video and spelling bee"; SERIES_FORMAT.md 7, EXPLAINED_PLAYBOOK.md). It is lib.js `shelf()` (already in every
   episode's lib.js, unused in P4 EP3-EP8 because `KW` was empty). In `s3.js` ("THE KEY-WORD SHELF"): `KW.push(...)` one entry per key word
   `{ w, t: MK(mark), big: 1, from: o.at, i, o: { at: [x, y], size }, tl: t + KWHOLD + .5 }` (the word pops LARGE where the shot keeps a free
   spot, holds 2.0 s, then flies to the shelf), `KWLINE.push("hk_...")` (the read-along lines, in the order they pop), `SHELF_HIDE.hook = 1`
   (the cold open; lock, picks and words already hide it), `window.SHELF_AWAY(t)` (it slides aside in every MOVE and full-frame CARD shot
   and in any shot with `away: 1`, e.g. the answer cards), `window.KWRC = { y0, gap, max }` (at the end the shelf itself becomes the
   read-along in the middle; the kwrecap shots no longer draw their own pills). Sound: the "term" chime on each pop (sound_cues.js).
   Script: a `kw` mark on the FIRST word of each key word where it is first said, and `post=2.0` on that line so the pop can land before
   the cut (the cut after it at `gapCut(a, b, .9)`). Keep every chip, label and sound-word out of the top-right corner (x > 1400, y < 330)
   in any shot where the shelf shows. **The pills are EXACTLY the episode's spelling list** (TheOneApp spell-words.js, its B comb), spelt the
   same and in the same order; a key word with no spelling entry gets NO pill (the coordinator, 29 Nov). The read-along (script.py KEYWORDS)
   is the same list. Here: SOLID, LIQUID, GAS (z102, popping under their pictures in THREE STATES OF MATTER), DEFINITE SHAPE, DEFINITE VOLUME
   (z104). COMPRESSED and NO DEFINITE SHAPE stay plain labels: they have no Heart spelling clip yet (the comb takes only words with clips).
2. **The P3 MARK SENTENCE cards are back** ("i also do not like the latest 'Say it with me' layout. it looks so amazing and well presented
   while now is just a white sheets"; the picture `../frames/e_mark_sentence.png`; SERIES_FORMAT.md 7). `s3.js` `MSC` + `msShot()`: ONE
   sentence a card (lib.js `markCard`: cream card, the yellow "✔ MARK SENTENCE" tab, "n of 4" top right, the spelling words highlighted as they
   are read, the dotted rule, the footer "Primary 4 Science · <syllabus theme> · <topic>", here "Primary 4 Science · Cycles · Matter: states of
   matter" (Matter sits under the Cycles theme)), "Write it this way in your exam." under
   it, the reading buddy big in a coloured disc at the left with the "Say it with me!" bubble (pinned in `fixbub.py`), the score pill top
   right (the shelf steps aside: scene `words` is in SHELF_HIDE). READ BY THE BUDDY, never Heart; the reader rotates (Pip, Momo, Basil, Pip);
   each card is its own CARD shot with its own background colour (the near-duplicate test on the video). Script: one `m102*` "Say it with
   me!" + one sentence line per card (the "Say it with me!" clips reused from EP3 (Pip), EP8 (Momo), EP7 (Basil)).
   Note: the house rule "No coloured circles/discs behind buddies" vs the teacher's reference picture (a disc): the disc follows the picture.

## The episode
3:52.6 (6977 frames, 1920x1080, 30 fps). File in RAM: `/dev/shm/p4ep09ex/p4ep09_ex.mp4` (rebuilt by `rebuild_and_upload.sh` if missing).
57 staged shots, 2 camera moves (the ZOOM IN! dive onto the desk, the SHRINK! through the cap into the syringe of air). No GLITCH, no
costumes, no guest: Pip in his goggles (items_options C; his "squeamish" painting wears a bike helmet: NOT used), Basil and Momo bare.
Scenes: hook (two capped plastic syringes, no needles, one of air and one of water, a child's hand on each plunger, WHICH ONE CAN YOU
SQUASH?, Heart at 0.3 s) + the quick trio beat (Pip "is it safe?" (surprised, the syringe at arm's length); NO NEEDLES · CAPS ON · PLASTIC,
SAFE!) · welcome · pick (1 AIR, 2 WATER, 3 BOTH; the cards picture the syringes) + lock-in · picks (Basil 1, Momo 2, Pip 3) · ZOOM IN!
(THREE STATES OF MATTER; SOLID: the block in a cup, then in a box, its outline red-traced in both; A SOLID HAS: DEFINITE SHAPE (traced) and
DEFINITE VOLUME (the space it takes up, dashed); DEFINITE = FIXED (the block moves from the cup to the box, CLONK!, the same outline);
LIQUID: 200 mℓ poured from a tall glass into a wide bowl (GLUG-GLUG!); still 200 mℓ, NO DEFINITE SHAPE (the water red-traced); GAS: a
small balloon lets its air into a big clear box (FWOOSH!; "the glow shows the air (air is invisible)"), the glow fills the whole box (the
box red-traced): NO DEFINITE SHAPE, NO DEFINITE VOLUME, it spreads out to fill its container) · the ride (inside the barrel: the trio on the
glass floor, the air softly lit, the capped tip at the right; the plunger's rubber wall slides in (CREAK!), the same air in a smaller space,
COMPRESSED (the plunger's new place red-traced); "Let go! Let go!"; it springs back (BOING!); next door the water syringe, the trio tiny
on the desk outside it; the hand pushes, it will not move (CLUNK!); NOT COMPRESSED (the seal traced), POP!) · side by side (the tall glass
and the wide bowl, each 200 mℓ, red traces: SAME VOLUME, DIFFERENT SHAPE; the two syringes after the push: the air seal in (COMPRESSED),
the water seal where it was (NOT COMPRESSED), traces on both; a bicycle wheel and a floor pump, HISS-HISS!, the tyre traced: COMPRESSED AIR,
more air goes in) · the answer (card 1 THE ANSWER; cards 2 and 3: WATER: NOT COMPRESSED, only the air goes in; YOU +1, Basil +1 (he
cheers); Momo "Water's not squishy after all!" (oops); Pip taps the wooden block, TOK!) · the four Mark Sentence cards · tell someone at
home · the read-along (the shelf in the middle) · "Now you know!" + 4 s.
- **The art is code** (`ep9art.js`): `syrE9` (a plastic syringe on its side: barrel, scale marks, finger flange, rod, thumb rest, rubber
  seal, the tip and an orange cap; air pale or water blue; o.push; o.sealTrace / o.airTrace), `handE9`, `syrHand`, `barrelE9` (the ride
  set), `boxBack9` / `boxFront9` (a cardboard box), `blockOutline` (the block's trace), `tallGlassE9` (the 200 mℓ line), `bowlE9`, `pourE9`
  (the pour: the water's area kept as it leaves the glass and fills the bowl, `levelFor` bisection), `clearBoxE9`, `balloonE9`, `wheelE9`,
  `pumpE9`, `syrCard9`. Reused from EP8: `cupE8`, `blockE8`, `glassE8`. No particles anywhere (P4).
- Files: `script.py`, `make_voice.py` (+ the aligner word plungers), `s1.js`, `s2.js`, `s3.js`, `ep9art.js`, `sound_cues.js`, `fixbub.py`
  (8 bubble pages kept at the scene's spot), `upload_ex.json`, `rebuild_and_upload.sh`, `thumb_buddy.jpg` (made by `../thumb_p4ex.js
  p4ep09ex`: Basil surprised, a red burst (EP8 orange), WHICH ONE SQUASHES?, the two syringes), `qa/`, `voice_json/`.

## Checks (qa/)
Before the render: `shot_rules` ALL RULES PASS on the census (0 cuts inside a line, 0 crops, longest shot 9.52 s (the read-along card),
2 moves; Basil only from his painted sprites; Pip's goggles whole in 3084 samples); `face_cover_scan`: no face covered.
On the video: `shot_rules` ALL RULES PASS (the near-duplicate test included); `hold_check` longest hold 8.75 s (the first Mark Sentence card),
0 over 10 s; `camera_motion_check` PASS; `finish.txt` 232.6 s, -16.1 LUFS, true peak -3.5 dBTP, 0 decode errors, 6977 frames. Two earlier
renders failed and were fixed: a 10.25 s hold (the balloon -> the full box: both pale) and a 10.0 s one (the block -> the pour -> the bowl),
and a near-duplicate cut (THREE STATES -> the solid: both cream): the solid, the pour and the full box now on dark backdrops.
Visual review: stills every 2 s before the render (115 frames, contact sheets), then the contact sheet and the cut sheets of the render.
Fixed on the way: Pip's "squeamish" pose (a bike helmet: now surprised); the balloon in THREE STATES (neck up: now neck down); the pour
(cut off mid-way: now starts on "two hundred" and ends inside its shot); the ride's medium and spring shots (the edge of the set showed:
re-framed); the stuck plunger (the hand was off screen: now in frame, Pip at the right); labels and sound-words moved out of the shelf's
corner (SAME VOLUME, COMPRESSED, the tyre chip, GLUG-GLUG!, FWOOSH!, POP!, CLUNK!); the side-by-side wide (Pip behind Basil: spread); Pip's
block close-up (his bubble under the shelf: mirrored, bubble at the left); the read-along trio (heads below the frame, Well done! on Pip's
face: raised, Well done! above them); the Mark Sentence "Say it with me!" bubbles (the layout slid one onto the card: pinned).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
-> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh`.

## Result
Uploaded 30 Nov 2026 as m05nOtJkFTA (public, Made for Kids, the buddy thumbnail set, both P4 playlists at position 9 after EP8 Explained).
The old no. 9 h1hh1VGfmFk stays live. `apply_chapters.py --only m05nOtJkFTA`: nothing to change (the chapters are in the description).
TheOneApp PR #298 (9B + the comb: solid, liquid, gas, definite shape, definite volume) merged; npm test 643 pass, 3 fail (208, 634, 637, as main).
- **To add later:** Heart's spelling clips for "compressed" and "no definite shape" (then they can join the comb and a later shelf).
