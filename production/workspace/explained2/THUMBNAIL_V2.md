# Thumbnail style v2 (click-rate pilot, 21 Nov 2026)

Why: the channel's thumbnail click-through rate was 1.3% (typical is 2-10%). The old style (`epNN/thumb.js`) had 5-8 words that often
gave the answer away, a tiny buddy in a corner disc, a small object in a wide empty scene, pale backgrounds that all looked alike, and a
big red PART badge as the boldest thing. The pilot redraws three thumbnails; compare them in `qa/thumb_pilot.jpg` (old vs new, full size
and at 320 px). Nothing is uploaded by these tools: swapping a thumbnail on YouTube is a separate, deliberate step.

| Thumbnail | File | Words | Buddy | Background |
|---|---|---|---|---|
| EP10 Part 1 | `ep10/thumb_v2_part1.jpg` | HOW?! | Basil, surprised | orange-yellow burst over a deep blue sea |
| EP9 Part 2 | `ep09/thumb_v2_part2.jpg` | WHICH SNAPS? | Momo, surprised | green burst |
| EP11 Part 1 | `ep11/thumb_v2_part1.jpg` | WHY BLURRY? | Pip, surprised | violet burst |

## The rules
1. **0-3 words**, very large (110-165 px on the 1280x720 frame), white `#FFFFFF` or yellow `#FFD60A`, Nunito Black with a thick dark
   outline. The words open a question and never give the answer; the video title carries the full question.
2. **One buddy, big**: about a third of the frame (600 px tall), a strong expression (the `*_surprised` or `*_cheer` poses read best
   small), beside the object. Only the teacher's art from `characters/sprites/poses/` (or `characters/sprites/*_sit_*.png`): scaled or
   flipped, with a white sticker outline and a soft dark glow. Never redrawn in code.
3. **One subject, close up**, filling the rest of the frame, drawn by that episode's own drawing functions, with a white outline or a glow.
4. **A saturated background**, a radial burst, a different colour for each episode (do not reuse the colour of the episode before).
5. **Brand tag** "TheOneApp, Explained" small at the top left (the engine's own `logo()`); **no PART badge**, only a tiny number chip
   beside the tag (`chip: false` for none). Keep the bottom right corner free: YouTube puts the video length there.
6. **Readable at 320 px wide**: always look at the 320 px copy on the sheet before using a thumbnail.
7. **Kid-safe and honest**: only things that are in the video, no arrows or circles pointing at things that are not there, no scary faces.

## How to make one
1. Add an entry to `THUMBS` in `thumb_v2.js` (the fields are described above the table in that file): the episode folder and part, the
   burst colours, the `cuts` (JavaScript expressions that return SVG, run inside `epNN/page.html`, so every drawing function of that
   episode is available; find them in the episode's `STATE.md` and in its old `THUMB1` / `THUMB2` in `p1.js` / `p2.js`), the `layers`
   back to front, and the `words`.
2. `export NODE_PATH=$(npm root -g)` then `node thumb_v2.js ep13_1` (or `all`). It writes `epNN/thumb_v2_partN.jpg` (1280x720, JPG, far
   under 2 MB).
3. `node thumb_v2.js sheet` rebuilds `qa/thumb_pilot.jpg`. Look at the 320 px copies; move things until nothing covers the buddy's face,
   the words or the subject, then commit the JPG.

Layout that worked for all three: buddy at the left (x about -30, y 150, h 600), words along the top right, subject in the right two
thirds below the words.

Not in the pilot: the torch itself is not on EP11's thumbnail (the two panes with the sharp and the blurry robot filled the space; a
torch and beam made it crowded at 320 px).

## P4 Explained thumbnails (29 Nov 2026)
The first P4 "TheOneApp, Explained" thumbnails (`p4epNNex/thumb_ex.jpg`) had no buddy. `thumb_p4ex.js` redraws them in the v2 style above
as `p4epNNex/thumb_buddy.jpg` (thumb_ex.jpg is kept); compare them in `qa/thumb_p4ex_sheet.jpg` (old vs new at 640 px, all new at 320 px).
Nothing is uploaded: swapping a thumbnail on YouTube waits for the teacher's OK.

| Episode | Words | Buddy | Burst |
|---|---|---|---|
| p4ep03ex (leaf) | WHOSE LEAF? | Basil, `basil_det_shocked` (the painted detective set: EP3 only) | orange |
| p4ep04ex (cactus) | CACTUS LEAVES?! | Pip, surprised, with his P4 goggles | violet |
| p4ep05ex (see-through child) | HOW MANY SYSTEMS? | Momo, `momo_v2_surprised` | blue |
| p4ep06ex (mouth, spoon) | STARTS WHERE? | Basil, `basil_v2_surprised` | pink |
| p4ep07ex (stomach + intestines, in a round close-up) | WHERE NEXT? | Momo, `momo_v2_surprised` | green |
| p4ep08ex (cup in the tank) | IS AIR MATTER? | Pip, surprised, with his P4 goggles | orange |

- **Which buddy art:** the P4 episodes use the v2 paintings of Momo and Basil (`p4ep02/spr` holds x.75 copies of `*_v2_*`), Basil's
  painted detective poses (`basil_det_*`) only in EP3, and Pip's plain painting with his goggles (item option C), which the engine draws on
  the painting. So Pip is cut out of the episode's own page with `buddy0()` (painting + goggles; nothing redrawn); Basil and Momo come
  straight from `characters/sprites/poses/`. Check Pip's goggles (both lenses) and Basil's hat show whole on the sheet.
- **Adding EP9-EP15:** add an entry to `P4` in `thumb_p4ex.js`: `buddy` (a pose name or `'pip'`), `bg` (a burst colour different from the
  episode before), `cuts` (the subject from that episode's `window.THUMB()` in `s3.js`, without its gradient, title and chip; anything
  past the 1920x1080 frame is cut off, so scale it to fit or clip it, as EP7's round close-up does), `layers` (where the subject goes:
  right two thirds, below the words, the bottom right 200x80 px left free) and `words` (`W2('FIRST', 'SECOND?')`).
  Then `export NODE_PATH=$(npm root -g)`, `node thumb_p4ex.js p4ep09ex sheet` (or `all`), look at the 320 px row, and commit the JPGs.
- The tag is the engine's own `logo()` with a small "P4" pill beside it (`chip: 'P4'` in thumb_v2.js); no PART badge. Cut-outs are
  scratch files in `/dev/shm/thumb_v2/`. `thumb_v2.js` cut layers now also take `h` (a height) in place of `w`.
