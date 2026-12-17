# The three pet buddies, ready to use (10 Dec 2026)

Teacher, 10 Dec 2026: "can start using the pet buddies already". These are the current models. Use these and nothing older.

| Buddy | Working file (Blender, face as stickers) | Game file (GLB, face baked into the skin picture) |
|---|---|---|
| Pip | `../Pip_game_v8_faced.blend` | `Pip_game_ready.glb` |
| Momo | `../Momo_game_v12.blend` | `Momo_game_ready.glb` |
| Basil | `../Basil_game_v6_tail_faced.blend` | `Basil_game_ready.glb` |

- Each GLB was re-opened after export and rendered (`Pet_buddies_game_files_proof.jpg`); all three in one scene from the
  working files: `Pet_buddies_together.jpg` (`../game_lineup.py`).
- Game files are made with `../game_bake_glb.py IN.blend OUT.glb`: parts coloured by a picture are baked (skin plus the
  eye and mouth stickers showing in the file); plain parts (tail tube, spikes, mouth inside) are exported as they are.
  One face is baked in (open eyes; Momo also her smile). Changing expression in a game needs either more baked pictures
  or the sticker pictures swapped by the game; not built yet.
- Skeletons: 24 standard bones each, plus Tail1..Tail4 on Pip and Momo and Jaw on Basil. Basil's tail has no bones yet.
  All three are 1.70 to 1.76 units tall; their sizes relative to each other have not been set by the teacher.
- Known open points: Pip has no mouth yet and his colours look paler than the other two; Momo's pupil position (needs her
  eyes redrawn, awaiting OK); Basil: green trace on the lower lip, pupil 0.233 against 0.196 inward, no pink cheeks.
- Not yet done with them: ready-made actions (Higgsfield, 8 credits each, needs the teacher's OK), a walk-around game
  test, the EP2 cold open re-render with these models.

## Actions

- `Casual_Walk_action.blend`: Higgsfield action library id 30 "Casual_Walk", made from Momo's own body with `3d_rigging`
  (8 credits, 10 Dec 2026, job `2a8fda8f-1b4e-44f6-8441-5002288f2916`). The file holds only the action. The service's
  skeleton has the same 24 bone names as the buddies' and rest directions within 4 degrees, so the action goes straight
  onto a buddy's own skeleton: `../game_apply_action.py BUDDY.blend Casual_Walk_action.blend OUT.blend [tail sway degrees]`.
  Measured on Momo: frames 1 to 101 at 24 per second (4.17 s), on the spot, about seven steps, hips bob 16 mm, lowest
  point within 15 mm of the ground, first and last pose differ by under 6 mm. Importing the service's GLB directly into
  a full buddy file crashed Blender (exit 139); import it in an empty file, keep the action, then append it.
  The teacher has not yet seen the walk.

## A walk of its own for each buddy (10 Dec 2026)

Teacher: "apply the walk to pip and basil. But i want them to have their own unique walking posture."
One shared action, reshaped per buddy at no credits by `../game_walk_posture.py BUDDY.blend Casual_Walk_action.blend
RECIPE.json OUT.blend` with the recipes in `walks/`:
| Buddy | Walk | Recipe in short | Measured |
|---|---|---|---|
| Momo | casual walk (approved) | unchanged, tail sway 7 degrees | 4.17 s; feet -15 to +13 mm against standing |
| Pip | scurry | 1.45 times faster; arm swing a quarter; forearms tucked up 70 degrees; chest tipped forward 12 degrees, head lifted 10; tail sway 4 | 2.88 s; hips lifted 51 mm; whole model never below standing |
| Basil | waddle | 0.82 speed; spine sway 1.8 to 2.6 times; arms held 16 degrees out, swing 1.4; chest back 6 degrees; tail sway 9 | 5.08 s; hips lifted 42 mm; feet -20 to +15 mm; tail tip dips 41 mm at worst |
- The tool also lifts or lowers the hips so the feet meet the ground on average (the action was made on Momo's body).
- **Basil v6:** his tail skin was tied to his LEFT LEG bones (found because the tail dipped 219 mm through the ground in
  the walk). `TAIL_RULE=leg python3 -I ../game_tail_bones.py IN OUT.blend OUT.glb` gave it Tail1..Tail4 under Hips
  (1,936 points moved, 0 left on the leg). Current Basil file: `../Basil_game_v6_tail_faced.blend`. His game GLB in this
  folder is still v5 and must be re-made from v6.
- Lesson: on every Higgsfield auto-rigged buddy, check which bones the tail follows before animating (Momo: an arm; Basil: a leg).
- The teacher has not yet seen Pip's and Basil's walks.

### Momo's walk changed to a cuter one (10 Dec 2026)

Teacher, after seeing the casual walk: "momo's walk seems too casual. i want him to be cuter when walking." (The teacher
calls Momo "him".) New recipe `walks/Momo_walk_recipe.json` "Momo_Cute_Walk": 1.25 times faster; bounce 1.9 times
(`bob`, new in the tool: scales the hips' own movement); hip wiggle 1.25, spine sway 1.6 to 1.9, head sway 2.2; arms held
14 degrees out with paws tucked up 40 degrees and half the swing; tail sway 9 degrees. Measured: 3.33 s, bob 30 mm, feet
-25 to +18 mm against standing, tail dips 45 mm at worst, loop differs by 10.6 mm in hip height (a tail sway of 13 degrees
dipped 79 mm, so it was reduced). Not yet seen by the teacher.

### Feet pointed sideways in the walk: fixed for all three (10 Dec 2026)

Teacher, on Pip's clip: "the feet should be moving forward instead of point sideway". Measured from above (0 = straight
ahead, + = outward), averaged over the walk: Pip 98 and 113 degrees outward, Momo 48 and 41, Basil 70 and 64; at rest
their feet point only 18 to 52 degrees out. The shared action turns these short, splayed legs outward.
New recipe value `"feet_out": 12` in `../game_walk_posture.py`: each whole leg (UpLeg) is turned about the upright axis at
the hip, in two passes, until the foot points 12 degrees outward on average. After: 12 and 12 on all three (Pip's range
-15 to 48). Lesson: after putting any action on a buddy, measure the foot direction; do not judge it from a small picture.
Not yet seen by the teacher with the fix.

### Four-legged walks for Momo and Pip (10 Dec 2026)

Teacher: "are you able to render their movement like a normal chinchilla and cat walking? Only basil will walk like a
normal human". So: Momo and Pip walk on four legs; Basil walks upright (his waddle, or plainer if she prefers).
- Pose test `../game_four_legs_pose.py BUDDY.blend OUT.blend PREFIX` (picture `walks/Four_legs_pose_test.jpg`): the hips
  are tipped forward until the lowest hand and foot points are level (Momo 81 degrees, Pip 85), thighs turned back, arms
  turned down as front legs, neck and head lifted. Both stand with hands and feet at 0 mm. Back slopes up to the shoulders
  by 12 degrees (Momo) and 9 (Pip). Skin edges stretched over 1.5 times: Momo 4.8%, Pip 6.3%.
- Walk `../game_four_legs_walk.py BUDDY.blend RECIPE.json OUT.blend`, recipes `walks/Momo_four_legs_recipe.json`
  (30 frames per cycle = 1.25 s, swing 20, lift 32, tail sway 9) and `walks/Pip_four_legs_recipe.json` (16 frames =
  0.67 s, swing 16, lift 28). Limb order: left hind, left front, right hind, right front, a quarter cycle apart.
  Measured: Momo front paws -4 to +9 mm, hind -13 to +3; Pip front 0 to +17, hind -7 to +8.
- No ready-made action exists for this (the Higgsfield library is human movement); the gait is built here, no credits.
- The upright walks of Momo and Pip (`walks/Momo_walk_recipe.json`, `walks/Pip_walk_recipe.json`) are kept but superseded
  if the teacher approves the four-legged ones. Not yet seen in motion by the teacher.

### Pip bounds instead of stepping (10 Dec 2026)

Teacher: "For chinchilla, both hands forward and both legs behind together." `walks/Pip_four_legs_recipe.json` is now
"Pip_Chinchilla_Bound": `"gait": "bound"` (both front paws swing together, both hind legs together, half a cycle apart),
14 frames per cycle (0.58 s), swing 24, lift 30, hop 0.06 (hips rise 60 mm), rock 7 degrees, tail sway 4. The tool now
also lifts the hips in any picture where a paw would go below the ground (the first try put the front paws 32 mm under).
Measured: front paws 0 to 125 mm above the ground, hind paws 8 to 59 mm. Not yet seen by the teacher.

### Pip: chin volume, and why the 4 Dec Pip looks nicer (10 Dec 2026, open)

- Teacher sent a four-legged chinchilla drawing (`refs/pip_four_legs_sheet_from_teacher.jpg`): "add volume under pip's
  chin" (she first wrote cheeks, then corrected it). On four legs "under the chin" is his UPPER CHEST.
  `../game_add_chin_fluff.py IN.blend OUT.blend` with `POUCH=none RUFF=-0.36,0.84,0.27,0.21,0.18 RUFF_BONES=Spine02:1.0`
  adds one white rounded piece `Pip_Chin` (540 x 420 x 360 mm, spans y -0.57 to -0.15, z 0.66 to 1.02) that follows the
  chest bone. Picture `walks/Pip_chin_volume_before_after.jpg`. It is a smooth shape with no fur tufts yet. NOT approved,
  not yet saved as a Pip version.
  Failures on the way: pushing the skin itself outward tore it (the skin is folded inside where head meets body);
  a piece tied to the Head sat inside the head fur and did not show; a piece parented to the skeleton without
  `matrix_parent_inverse` was shrunk to a hundredth (the skeleton object is scaled 0.01) and was an invisible speck.
- Teacher sent `set1_buddies_test_v2.mp4` (the 4 Dec models): "why this model looks so much nicer than the current pip".
  Measured (`walks/Pip_old_and_new.jpg`): head width 0.64 of his height then, 0.54 now; fur colour (0.73, 0.75, 0.83)
  then, (0.64, 0.65, 0.75) now. Then: sitting, arms tucked, big low wide-set eyes, eyebrows, whiskers, smiling mouth.
  Now: T-pose, smaller head, small high close-set eyes, no eyebrows, whiskers or mouth, rougher fur. Cause: the 4 Dec
  model was made from her own painting; the game model was made from a T-pose, blank-face REDRAW of it.
- Teacher: "the eyes positioning of pip is also weird"; she asked for views to mark. Sent `Pip_views_for_marking.jpg`
  (body and face, front, quarter, side, with and without eye stickers). Waiting for her marks.

### Pip's tail lay over his head on four legs: lifted (10 Dec 2026)

Teacher: "the tail is overlapping the head." Tipping the body forward 85 degrees tips the upright tail with it. New recipe
value `"tail_lift"` in `../game_four_legs_walk.py`: Tail1 is swung back up by that many degrees; the tail sway is now a
side-to-side turn applied on top of it (the old sway overwrote the lift). Measured gap between tail and head: lift 0 =
3 mm, lift 60 = 478 mm, lift 85 = 515 mm, lift 105 = 498 mm. Chosen: 60 (tail stands up behind him and curls, as in the
teacher's drawing; lowest point 299 mm above the ground). The tool now prints this gap for every four-legged walk.
Picture `walks/Pip_tail_lifted.jpg`. Momo's four-legged walk was not re-made with the new tail code yet.

### Pip v7: mouth added (10 Dec 2026)

Teacher, asking for Pip's file: "i want the mouth to be in too". Rebuilt from `../Pip_game_v5.blend` with
`../game_pip_eyes.py` (same eye marks as v6) and then `SHOW=mouths CHEEK=0 EYE_U=0.5 EYE_V=0.0 EYE_DIAM=0.361
DEFAULT_BROW= MOUTH_SCALE=0.62 MOUTH_DV=-0.11 LINE_RGB=46,42,58 python3 -I buddy_face_stick.py Pip PREP.blend FACE.json
buddies/ref_eyes/pip_eye_sheet.jpg OUT 32`. His nose is 0.27 D below the eye line, so the mouth's stem starts 0.33 D
below it (`MOUTH_DV=-0.11` against the default 0.44); the six mouth shapes are 0.62 of Momo's size. The saved file shows
open eyes and the smile, with no eyebrows (the thick black eyebrows in the mouth test tiles are only in those tiles).
Current Pip: `../Pip_game_v8_faced.blend`, `../Pip_game_v7_face.json`, `../Pip_mouth_stickers.png`; `Pip_game_ready.glb`
re-made from v7. Her marks for his eyes are still awaited; the chin volume is still unapproved and not in v7.

### Pip v8: eyes moved onto the teacher's grey spots (10 Dec 2026)

Teacher painted two darker grey spots on Pip's face in Blender and sent a SCREENSHOT (a perspective view, not the file):
"follow this position for the eyes. Is in the darker grey region." (`../Pip_eye_spots_from_teacher.webp`)
- Two simple rulers disagreed, because the view is in perspective: by nose width the spots are 279 mm apart, by head
  width about 334 mm. So the screenshot's camera was solved: `../game_spot_from_screenshot.py MODEL SCREENSHOT SPOTS.json
  OUT.json` fits camera position, aim, zoom and picture centre to five landmarks found in both (top of each ear, outer
  edge of one ear, top of the head tuft, centre of the pink nose). Fit: all within 5.0 px (camera 8.5 degrees to the
  side, 7.2 above, 1.78 away). A sixth landmark (the other ear's edge, in shade) was found wrongly and gave errors up to
  91 px until it was dropped: ALWAYS read the fit errors before trusting the result.
- A ray through the left spot's pixel centre (613.2, 588.4) hits the model 148 mm from the nose line at z 1.241. Mirrored
  about the nose (the right spot merges with shade in her picture): eyes 296 mm apart (were 304), 26 mm above the nose
  centre (were 83), spot 89 mm across (eyes were 110). `../Pip_eye_spots_on_model.json`.
- `../game_pip_eye_spots.py` also painted out the old closed-eye lines at the previous eye places (83 points).
- Built with `game_pip_eyes.py NOLINE.blend buddies/tpose/Pip_eye_marks_v8_from_spots.json PREP FACE.json` (that script
  finds `refs/` relative to the marks file, so the marks file must sit in `buddies/tpose/`), then `SHOW=mouths CHEEK=0
  EYE_U=0.5 EYE_V=0.0 EYE_DIAM=0.30 DEFAULT_BROW= MOUTH_SCALE=0.62 MOUTH_DV=-0.276 LINE_RGB=46,42,58` (mouth re-placed
  under the nose, because the eye line moved down 57 mm).
- Current Pip: `../Pip_game_v8_faced.blend`, `../Pip_game_v8_face.json`; `Pip_game_ready.glb` re-made. Picture
  `../Pip_v8_eyes_on_your_spots.jpg`. Awaiting her verdict. Chin volume still unapproved and not in v8.

### Pip v9: eyes on the teacher's cyan circles, then 15% smaller (10 Dec 2026)

Teacher drew two cyan circles on my own v8 front render (`../Pip_eye_circles_from_teacher.png`), then: "make the eyes
15% smaller". She also re-sent the earlier grey-spot screenshot (byte-identical to `../Pip_eye_spots_from_teacher.webp`);
the cyan circles are the later instruction and are what v9 follows.

- Circles lined up with my render by head height and ear span (scale 1.3474), traced through the render's known camera
  with `../game_cast_render_pixels.py` onto the model: eyes 265 mm apart (v8 296), 53 mm above the nose centre (v8 26),
  120 mm across. The circles' middle sat 7.9 mm off the nose line; I centred the pair on the nose.
- 15% smaller: `EYE_DIAM` 0.455 -> 0.387 (about 102 mm across). Measured in the same front render: eye 53 px -> 45 px
  wide; eye centre (422.0, 340.2) against her circle (422.2, 343.1).
- Commands: `game_pip_eyes.py pipeyes/Pip_noline.blend buddies/tpose/Pip_eye_marks_v9_from_circles.json PREP FACE.json`,
  then `SHOW=mouths CHEEK=0 EYE_U=0.5 EYE_V=0.0 EYE_DIAM=0.387 DEFAULT_BROW= MOUTH_SCALE=0.62 MOUTH_DV=-0.164
  LINE_RGB=46,42,58 buddy_face_stick.py Pip PREP FACE.json buddies/ref_eyes/pip_eye_sheet.jpg OUT 32`.
- Current Pip: `../Pip_game_v9_faced.blend`, `../Pip_game_v9_face.json`; `Pip_game_ready.glb` re-made from v9. Picture
  `../Pip_v9_eyes_on_your_circles.jpg`. Awaiting her verdict. Chin volume still unapproved, not in v9. The four-legged
  bound has not been re-made with the v9 face yet.

### Pip v10: eyes on the teacher's orange circles, "last change" (10 Dec 2026)

Teacher painted two orange discs over her cyan-circle picture (`../Pip_eye_orange_from_teacher.png`): "last change. move
to the orange position." Size stays at the 15% smaller size she asked for just before.

- Her picture is the cyan-circle picture rescaled by 0.9206 (ears, head top and nose agree within 0.2 px); orange discs
  in render pixels (287.0, 347.0) and (424.9, 346.2). Traced with `../game_cast_render_pixels.py`: eyes 280 mm apart
  (v9 265), 46 mm above the nose centre (v9 53), pair 10 mm off the nose line. This time the pair is NOT centred on the
  nose: it sits exactly where she drew it (marks file `buddies/tpose/Pip_eye_marks_v10_from_orange.json`).
- Eye 102 mm across as in v9: `EYE_DIAM=0.3667 MOUTH_DV=-0.1982`, other settings as v9.
- Check in the same front render: right eye centre (424.0, 345.5) against her disc (424.9, 346.2), 45 px wide. The
  left eye's automatic reading was partial (33 px wide); in the overlay it sits inside her disc.
- Current Pip: `../Pip_game_v10_faced.blend`, `../Pip_game_v10_face.json`; `Pip_game_ready.glb` re-made from v10.
  Picture `../Pip_v10_eyes_on_orange.jpg`. Still open: four-legged bound has the old face; chin volume; eyebrows, whiskers.

### Pip bound re-made with the v10 face (10 Dec 2026)

Teacher: "re-make pip's four-legged walk with the new face". Same recipe on `../Pip_game_v10_faced.blend`: one bound 0.58 s, front paws 0 to 125 mm, hind 8 to 59 mm, tail to head gap 478 mm. Check clip 84 frames, 7.0 s, 960x540 at 24, no frozen stretches. Frames: `walks/Pip_bound_v10_face_frames.jpg`. Awaiting her verdict.

### Four-legged feet forward, and blinking while moving (10 Dec 2026)

Teacher on Pip's bound: "the feets need to point more forward instead of the sides, outwards", then "remember to change
the face sticker and make the characters blink when moving" (a STANDING rule: every moving clip of a buddy blinks).

- Measured hind feet in the bound: 45 (left) and 62 (right) degrees outward on average. `game_four_legs_walk.py` now
  takes recipe key `feet_out` (each whole hind leg turned about the upright axis at the hip, found by iteration):
  `Pip_four_legs_recipe.json` has `"feet_out": 10` -> 10 and 10 degrees (legs turned 35 and 52). Paw/ground and tail
  numbers unchanged. Front paws point down in this pose, so they have no sideways direction to correct.
- Blink: `buddy_face_stick.py` env `FACE_SET=open,half,closed` writes whole-face pictures `OUT/faces/NAME_face_STATE.png`
  (same mouth and eyebrow). Pip's are in `faces/`. The render tool `../game_render_four_legs.py` (copy of the scratch
  `render_four.py`) takes `BLINK=folder/Name BLINK_EVERY=84 BLINK_AT=30`: it swaps the `FaceSticker` picture
  half, closed, closed, half (4 frames at 24 per second) once every BLINK_EVERY frames.
- A game blinks the same way by swapping the face picture; the baked `*_game_ready.glb` files hold open eyes only.
- Momo and Basil: face pictures for blinking not made yet; make them with FACE_SET before their next moving clip.

Clip checked: 84 of 84 frames, 7.0 s, no frozen stretches; blink on frames 30 to 33 (half, closed, closed, half). Seen in the frames: a small dark patch under his body near a hind foot at the moment the hind legs push; not yet investigated. Awaiting her verdict.

### "Dark patch" and "the tail is not connected" on Pip's bound (10 Dec 2026)

Teacher: "yes, fix the dark patch", then with a side picture: "take note the tail is not connected".
- Under the belly: no inside-facing surface and no hole (body closed after welding seams; leg skin not dark in the
  picture). It is shadow where the hind feet tuck under him. Left as it is.
- Tail root: 748 inside-facing tail pixels in the test view; cause = when Tail1 lifts 60 degrees the tail's thin root
  end swings out of the body. Measured join width (tail points outside the body within 30 mm of it): 0 to 226 mm
  against a 347 mm wide tail. Sharing the lift along the bones and re-weighting the root did not fix it.
- Fix: recipe key `tail_push` (metres; Tail1 moved along its own length into the body after the lift; Tail1 location
  is now keyframed). Pip `"tail_push": 0.18` -> join 330 to 379 mm wide, 0 inside-facing tail pixels, tail to head gap
  314 mm, tail lowest point 219 mm above the ground. Tool prints a `TAIL JOIN` line on every build.
- Rule for Momo and Basil: read the TAIL JOIN line before rendering any four-legged or lifted-tail clip.

Clip with the joined tail checked: 84 frames, 7.0 s, no frozen stretches; sent. Awaiting her verdict.

### Uncle Lim in 3D: asked for, priced, waiting for the OK (10 Dec 2026)

Teacher: "i need you to render uncle lim now", "make sure uncle lim can cycle, stand, raise hand, turn head and do basic
movements and even run pose." Her paintings: `../../../explained2/characters/teacher_uncle_lim_2026-11-27/` (read-only,
the Explained session's folder); outfit = long green trousers (explained2/p4ep01v2/STATE.md). Plan quoted to her:
front + back T-pose pictures from `lim_standing_trousers.jpg` and `lim_ride_back.jpg` (3 credits), multi-image model
with skeleton (35), then poses, bicycle and cycling made here (no ready-made cycling action in the library; only
"bicycle_crunch"). Helmet, glasses and painted face kept on the model; blink added over the eyes afterwards.
NOTHING SPENT: the question "Shall I spend 3 credits ..." is unanswered. Balance 830.5.

## Buddies a quarter of their size (11 Dec 2026)

Teacher: "pip, basil and momo are too big. Make Pip and the other buddies 4 times smaller."
`../game_resize.py IN.blend OUT.blend NAME FACTOR` places everything in the file under one empty `NAME_Root` and
scales that empty (0.25). Nothing is applied, so skin, skeleton, weights and face stickers are untouched and the
change is undone by setting the root's scale to 1.
| Buddy | Before | Now | File |
|---|---|---|---|
| Pip | 1,757 mm | 439 mm | `../Pip_game_v11_quarter_size.blend` |
| Momo | 1,700 mm | 425 mm | `../Momo_game_v13_quarter_size.blend` |
| Basil | 1,700 mm | 425 mm | `../Basil_game_v7_quarter_size.blend` |
Size line-up `Buddies_quarter_size_lineup.jpg` (`../game_size_lineup.py`).
NOT done yet: the three `*_game_ready.glb` game files are still full size; the walk tools use distances in metres
(hop heights and so on) and must be scaled by the same factor before the small buddies walk.
Open question put to the teacher: the animals built here and GLITCH were sized against the old buddies, so they now
look too big (the otter mother is as tall as Uncle Lim, the frog as big as Pip).

## Sizes set by the teacher (11 Dec 2026), replacing the quarter-size buddies

Teacher: "glitch half, otter mother same 1/3, otter pup 1/4, hen 1/2, pip momo and basil X2, frog 1/2"
(each measured from its size at that moment; the buddies were at a quarter, so x2 = half of their original size).
All made with `../game_resize.py` (one root empty per file, nothing applied).

| Character | Factor on the original | Height now | File |
|---|---|---|---|
| Pip | 0.5 | 879 mm | `../Pip_game_v11_half_size.blend` |
| Momo | 0.5 | 850 mm | `../Momo_game_v13_half_size.blend` |
| Basil | 0.5 | 850 mm | `../Basil_game_v7_half_size.blend` |
| GLITCH | 0.5 | 850 mm | `../../../glitch/Glitch_game_v9_half_size.blend` (with its five actions) |
| Otter mother | 1/3 | 520 mm | `../../../otter/OtterMum_v2_third_size.blend` |
| Otter pup | 1/4 | 249 mm | `../../../otter/OtterPup_v4_quarter_size.blend` |
| Hen | 0.5 | 465 mm | `../../../farm/Hen_v2_half_size.blend` |
| Frog | 0.5 | 221 mm | `../../../tank/Frog_v2_half_size.blend` |
Unchanged: goat 1,266 mm, Uncle Lim 1,700 mm, heron, fruit bat, monitor lizard, fish, mudskipper, terrapin, sea star.
Line-up `Sizes_lineup_v2.jpg`. The quarter-size buddy files were removed.
STILL TO DO: the game files (`*_game_ready.glb`) are at the old sizes; walk and action tools that use distances in
metres (hop heights, GLITCH's roll distance per wheel turn, the otters' EP4 actions, which place the pup and mother
by position) must be scaled by the same factors before these sizes are used in motion.

### Sizes, second adjustment (11 Dec 2026)

Teacher: "otter pup X2, Otter mum X2, frog X1.5" (from the sizes just above). These three rows REPLACE the ones above:
| Character | Factor on the original | Height now | File |
|---|---|---|---|
| Otter mother | 2/3 | 1,040 mm | `../../../otter/OtterMum_v2_two_thirds_size.blend` |
| Otter pup | 0.5 | 498 mm | `../../../otter/OtterPup_v4_half_size.blend` |
| Frog | 0.75 | 331 mm | `../../../tank/Frog_v2_three_quarter_size.blend` |
Line-up `Sizes_lineup_v3.jpg` replaces v2. The earlier third / quarter / half-size files of these three were removed.

### Sizes, third adjustment: every EP4 animal now sized (11 Dec 2026)

Teacher: "Seastar mudskipper fish terrapin fruit bat fish follow hen size." (read as the hen's factor, 0.5) and
"heron, monitor lizard follow otter mum size." (the otter mother's factor, 2/3).
| Character | Factor on the original | Size now | File |
|---|---|---|---|
| Sea star | 0.5 | 439 mm across | `../../../tank/SeaStar_v2_half_size.blend` |
| Mudskipper | 0.5 | 654 mm long | `../../../tank/Mudskipper_v2_half_size.blend` |
| Fish | 0.5 | 628 mm long | `../../../tank/Fish_v2_half_size.blend` |
| Terrapin | 0.5 | 621 mm long | `../../../tank/Terrapin_v2_half_size.blend` |
| Fruit bat | 0.5 | 719 mm tall, 1,393 mm wingspan | `../../../bat/Bat_v3_half_size.blend` |
| Heron | 2/3 | 1,232 mm tall | `../../../heron/Heron_v4_two_thirds_size_actions.blend` |
| Monitor lizard | 2/3 | 1,751 mm long | `../../../lizard/Lizard_v5_two_thirds_size.blend` |
Goat (1,266 mm) and Uncle Lim (1,700 mm) are unchanged. Line-up `Sizes_lineup_v4.jpg` replaces v3.
The full-size files (`*_v1_eyes`, `Bat_v2_faced`, `Heron_v2_faced`, `Lizard_v4_...`) stay as the source models;
the sized files are the ones to place in scenes. Scene scripts written for the old sizes (otter EP4 actions, heron
storm flight, close-up wing set, GLITCH roll) must be updated to load the sized files and scale their distances.

Teacher on the line-up of twelve at these sizes (11 Dec 2026): "great. This works". THE SIZES ABOVE ARE APPROVED.

## Movement at the approved sizes (11 Dec 2026; teacher: "start on the movement work")

Sizes are set by one root empty per character (`../game_resize.py`), so a stored action plays unchanged on the sized
model; only the distance travelled changes. Pipeline: make the walk on the full-size file, then resize the result.

`../game_move_clip.py OUTDIR FRAMES spec ...` loads several sized characters, MEASURES each walk's ground speed from the
skin (each paw's lowest point: how far it moves backwards per frame while in the lowest quarter of its lift), moves
each along a lane at that speed, and renders a check clip with blinks where blink pictures exist.

FAULT FOUND by this measurement: in both four-legged walks the HIND paws slid FORWARD while on the ground (Pip -53 mm
per bound, Momo -24 and -29 mm per step at half size) and back while lifted. The hind swing was reversed against the
front. Fixed with a new recipe value `"hind_swing": -1.0` in `../game_four_legs_walk.py` (also `hind_tuck`, default
0.35), set in `walks/Pip_four_legs_recipe.json` and `walks/Momo_four_legs_recipe.json`.

Measured at the approved (half) sizes after the fix, mm backwards per frame while on the ground:

| Character | Action, loop | Hind paws | Front paws | Ground speed used | Travel per loop |
|---|---|---|---|---|---|
| Pip | Pip_Chinchilla_Bound, 84 frames (6 bounds) | +0.8, +1.6 | +7.9, +8.1 | 0.19 m per second | 679 mm |
| Momo | Momo_Cat_Walk, 90 frames (3 cycles) | +0.9, +1.0 | +3.4, +3.7 | 0.09 m per second | 336 mm |
| Basil | Basil_Waddle, 122 frames | +3.6, +1.7 | (upright) | 0.09 m per second | 440 mm |
| GLITCH | Glitch_Roll, 24 frames (one wheel turn) | wheels | | 0.42 m per second | 421 mm (given: 2 x pi x 134 mm x 0.5) |

STILL WRONG, to tell the teacher: (1) the hind paws of Pip and Momo now go the right way but far too little (about a
tenth and a quarter of the front paws), so they still slide; (2) all three walks are close to on-the-spot: 0.09 to
0.19 m per second, against GLITCH's 0.42; they need longer strides to travel; (3) the limbs are swung by angle, not
planted, so some slip is built in. A proper cure is to plant the feet (inverse kinematics) and set the stride from the
wanted speed. Momo and Basil have no blink pictures yet.

Teacher (11 Dec 2026): "yes, rebuild the walks with planted feet"; then blink pictures for Momo and Basil; then the otters, the heron and the newer animals ("Yes").

### Blink pictures for Momo and Basil (11 Dec 2026)

`faces/Momo_face_open|half|closed.png`, `faces/Basil_face_open|half|closed.png` (1228 x 1228, same layout as the
`FaceSticker` picture in each model). Made without re-running the sticker script: the open face is the picture packed
in the model (`Momo_game_v12.blend`, `Basil_game_v6_tail_faced.blend`); the stored open-eye sticker
(`../Momo_eye_stickers.png`, `../Basil_eye_stickers.png`, cell 1 of 9) was checked against it (Momo 104,028 eye points,
Basil 69,159: 100.0% the same), the open eyes were removed, and the teacher's own half-closed and closed eyes (cells 2
and 3 of the same sheet, same places) were laid in. Eyebrows, mouth and nostrils are kept. Basil's closed-eye cell has
no eyebrows (they are drawn with his eyes on his sheet), so his eyebrows vanish for the two closed frames.
All four moving characters can now blink (half, closed, closed, half).

### Walks rebuilt with planted feet (11 Dec 2026)

Teacher: "yes, rebuild the walks with planted feet", and "impress me. Use the same style as magic school bus" (read as
the lively, bouncy FEEL of the movement; her own characters unchanged). Tool `../game_planted_walk.py BUDDY.blend
RECIPE.json OUT.blend`, recipes `walks/Pip_planted_recipe.json`, `walks/Momo_planted_recipe.json`,
`walks/Basil_planted_recipe.json`. Each paw has a place that moves back at exactly the travelling speed while it is on
the ground; each leg is bent (two-bone reach) to hold the paw there; the paw keeps its flat stance angle. Stride and
step rate come from the speed and the measured reach of the legs. The action's facts are stored on the skeleton
(`rig["walk"]`), and `../game_move_clip.py` reads the speed from there.

| Buddy | Action | Step cycle | On the ground | Stride there (full size) | Ankle or wrist off its place |
|---|---|---|---|---|---|
| Pip | Pip_Bound_Planted (bound, hop 0.05, rock 6, crouch 0.30) | 14 frames, 0.58 s | 42% | 196 mm | 0.0 mm |
| Momo | Momo_Cat_Walk_Planted (bounce 0.025, crouch 0.30) | 19 frames, 0.79 s | 62% | 393 mm | 0.0 mm |
| Basil | Basil_Waddle_Planted (upright, arm swing 28, bounce 0.03) | 19 frames, 0.79 s | 60% | 380 mm | 0.0 mm |

Speed 0.80 m per second at full size = 0.40 at the approved half size, the same as GLITCH's roll (0.42).
Skin check at half size: front paws move back 16.7 mm per frame against 16.7 wanted; slip under 1 mm per frame.
Faults fixed on the way: straight legs on four paws had 2 mm of reach (crouch added); Pip's first bound took 1.0 s.
Check clip (side view, single file, travelling camera, 0.5 m ground tiles, all four blink): 96 of 96 frames, 4.0 s,
960x540 at 24, no frozen stretch; sheet `walks/Buddies_planted_walks_frames.jpg`. `SINGLE_FILE=1` in the clip tool.
Seen in the frames: Momo and Pip run low and nose-down (the crouch); the old swung walks are superseded. Waiting for
the teacher's verdict. Sized walk files are made on demand (walk on the full-size file, then `../game_resize.py` 0.5).

### Heads lifted, more bounce, and Basil's arms out of his body (11 Dec 2026)

Teacher on the planted walks: "lift the heads and add more bounce"; then, on Basil: "his hands is in the body. make it
point outwards at a higher angle then swing the arms".
- `head_lift` (new recipe value in `../game_planted_walk.py`): Pip 26, Momo 28 degrees, shared by neck and head.
- Bounce raised: Pip hop 0.09, rock 10, nod 5, step height 0.13, crouch 0.44; Momo bounce 0.05, nod 7, sway 6, tail sway
  16, step height 0.10, crouch 0.36, 16 frames per cycle; Basil bounce 0.06, sway 12, arm swing 38, tail sway 18, 18 frames.
  All three still plant at 0.0 mm (Pip's first try with hop 0.09 was 14 mm off at worst until the crouch was deepened).
- Basil's arms: MEASURED fault, 2,787 forearm and hand points inside his body with the arms hanging straight down. The
  tool now raises an upright walker's arms outward in 5 degree steps until, through the whole swing (8 moments of the
  cycle), no forearm or hand point is inside the body (ray count forward and sideways) and the nearest is 12 mm clear.
  Basil: 60 degrees out from straight down, 0 points inside, 24 mm clear, swing 38 degrees. Recipe value `arm_out`
  fixes the angle by hand if wanted.
RULE (already recorded for folded arms): every pose or action with arms near the body is measured this way.

FAULT FOUND before sending the bouncier clip: Pip's trunk dipped 39 mm into the ground (full size) at the bottom of his
hop; Momo's belly came within 46 mm. New check `../game_belly_check.py FILE.blend` prints the lowest point of the trunk
and head over the walk. Re-tuned with BOTH figures measured:
- Pip: crouch 0.30, hop 0.05, rock 4, 12 frames per bound (0.50 s): planted 0.0 mm, trunk 18 to 76 mm above the ground.
  His body shape limits his bounce: hop 0.09 with rock 10 cannot both plant and clear the ground.
- Momo: crouch 0.26, 13 frames per cycle (0.54 s): planted 0.0 mm, trunk 82 to 136 mm above the ground.
RULE: every four-legged walk is checked for planting AND belly height before it is shown.

Check clip v2 (heads lifted, more bounce, Basil arms out; side view, single file): 96 of 96 frames, 4.0 s, 960x540 at 24, no frozen stretch, all four blink. Sheets `walks/Buddies_planted_walks_v2_frames.jpg`, `walks/Basil_arms_out_close_up.jpg`. Sent to the teacher; waiting for her verdict.

Teacher (11 Dec 2026): "walks approved, move on to the otters and heron". The three planted walks (recipes `walks/*_planted_recipe.json`) are APPROVED.
