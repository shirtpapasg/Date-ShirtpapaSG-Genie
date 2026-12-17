# Game-ready buddies

Goal (teacher, 9 Dec 2026): Pip, Momo and Basil as playable characters in a 3D RPG game, with the same models used for the
videos. Source pictures are in `../tpose/`.

## Basil, version 1

- File: `Basil_game_v1.glb` (as delivered by Higgsfield, job `17d2ebc5-d32d-4221-b422-b3e503452ed1`, Meshy 7 image to 3D,
  textured, T-pose, automatic skeleton, 44 credits).
- Measured here: one piece, 30,000 triangles, 0 true holes and 0 faulty edges after welding the texture seams, one
  2048 x 2048 skin picture, 1.7 units tall, arm span 1.5.
- Skeleton: 24 bones with standard names (Hips, Spine, Spine01, Spine02, neck, Head, Left/Right Shoulder, Arm, ForeArm,
  Hand, UpLeg, Leg, Foot, ToeBase). No tail bones, no jaw. The file also holds a helper sphere (`Icosphere`) to delete,
  and an empty one-frame action to clear before posing (`rig.animation_data_clear()`), or pose changes do not show.
- Pose test (`Basil_game_v1_check.jpg`): arms down, arms up, elbow bend, stride and head turn all deform cleanly.
- Differs from the teacher's sheet: the head is round with no snout (the blank-face front picture gave no snout), there
  are no spikes down the back, and the tail is thicker.
- Still to add here: tail bones, face stickers (eyes, eyebrows, mouth), optional jaw.

Scripts: `game_inspect_glb.py GLB OUTDIR TAG` (import, report, turnaround), `game_pose_test.py IMPORT.blend OUTDIR TAG`.

## Teacher's verdict on Basil v1 (9 Dec 2026): rejected

"No! The spike at the back is missing. Please. This isn't the first time!" The teacher then sent
`Basil_look_the_teacher_wants_2026-12-09.png`: the earlier approved Basil, with a snout, big rounded teal spikes from the
crest down the whole back, scale texture on the skin and a slender striped tail. **Any new Basil must keep all of these.**

Cause: the model was made from ONE front-view, blank-face picture, so the maker had to guess the side and back. Never do
that again for any character: give the model maker front, side and back views.

`game_add_back_spikes.py` adds spikes by measurement (`Basil_game_v1_spikes_check.jpg`), but they are small and thin and
do not match the approved look, and the snout, scales and tail are still wrong. Not a fix.

Quotes (not spent): Meshy multi-image to 3D with skeleton, T-pose, textured: 35 credits. Hunyuan3D v3 from 4 views: 15.

## Basil v2 (made here, no credits): spikes and snout added to v1, tail kept

Teacher, 9 Dec 2026: "Redo with spike and snout on Fable before I see needs a remodel on higgsfield. This mistake must
not be made with pip and momo. Keep the tail. Is fine."

- `game_snout_spikes.py IMPORT.blend OUT.blend OUT.glb` (replaces the first spike script). Settings used:
  `SNOUT=0.105 SN_UP=0.060 SN_DN=0.075 SN_ZOFF=0.030 SN_W=0.095`, 9 spikes, each 5.6 to 7.0% of body height.
- Result: `Basil_game_v2.glb`, check picture `Basil_game_v2_check.jpg` (teacher's reference in the first tile).
- Own reading: the SPIKES match the reference well (big, rounded, teal, crest to tail root, they follow the bones).
  The SNOUT does not: it reads as a beak, because the delivered head has the cream ruff where the lower jaw should be,
  so there is no chin or mouth under the muzzle. Scale texture is also still missing.
- **Rule for Pip and Momo (and every character): never make a model from one front view. Give front, side and back
  views, checked against the approved model for every feature (ears, tail, tufts, stripes on the back) before paying.**

## Teacher's rulings, 9 Dec 2026 (later)

- "Leave the scale out. A clean body is fine": no scale texture on the new models.
- Use front AND back (and side) views for every 3D model, and use the approved model's own look as the picture reference:
  `Basil_approved_model_front_side_back.png` (made with `game_ref_views.py`).
- Do not end replies with the review links any more.

## Basil v2 accepted; sticker face, first version (9 Dec 2026)

Teacher: "Current snout is fine. No need to render again." So `Basil_game_v2.glb` is Basil's game model: no Higgsfield
remodel, no front and side T-pose views. Then: "Show me the sticker version" (of the mouth).

- `game_face_prep.py IN.blend OUT.blend OUT.json` names the skin `Body`, adds `CAM` and `SUN`, and measures the face frame.
- `buddy_face_stick.py` now has a lizard mouth (`MOUTH_STYLE=lizard MOUTH_V MOUTH_HW NOSTRILS=u,v`) and `SHOT_DIST`,
  `SHOT_UP`, `FRONT_DEPTH`.
- Rebuild: `MOUTH_STYLE=lizard MOUTH_V=0.43 MOUTH_HW=0.70 NOSTRILS=0.13,0.22 CHEEK=0 EYE_U=0.56 EYE_V=-0.10 EYE_DIAM=0.56
  BROW_FIT=1 BROW_THICK=0.6 BROW_RGB=0.06,0.25,0.27 LINE_RGB=22,52,60 SHOT_DIST=3.1 SHOT_UP=0.20 python3 -I
  buddy_face_stick.py Basil PREP.blend Basil_game_v2_face.json buddies/ref_eyes/basil_eye_sheet_bigger.jpg OUTDIR 32`
  (D = 0.346 = 40% of head width; eye line at 82.8% of his height.)
- Result: `Basil_game_v2_faced.blend`, `Basil_sticker_face_v1.jpg`, `Basil_sticker_face_body.jpg`, three sticker atlases.
- Own reading: mouth shapes read well from the front and three-quarter view. The eyebrows do not show (to check). The
  eyes sit partly over his head spots. Waiting for the teacher's verdict and any blue-circle corrections.

## Basil v3: real jaw, and eyes placed by measurement (9 Dec 2026)

Teacher: "No. Jaw needs to move as the sticker makes Basil a whole new character. When speaking, the Basil needs to move
his jaw, showing the tongue. No teeth needed. Please arrange the eyes and do measurement about the size of the pupil and
position accurately." (The sticker mouth is rejected. Reference: `refs/basil_turnaround_sheet.png`, front view.)

- **Jaw**: `game_jaw.py IN.blend OUT.blend OUT.glb`. Mouth line = where the teal snout meets the cream ruff (found from
  the skin colours, plane fitted, 1.3 degrees). Skin cut along it back to a hinge 0.340 behind the snout tip; `Jaw` bone
  (child of `Head`); 2,326 skin points follow it with a fade towards the hinge and down the ruff; object `Mouth` holds
  the dark roof, floor and a pink tongue. No teeth. Open it by turning `Jaw` about the world X axis at its head:
  10 degrees = talking small, 24 = talking wide, 28 = laughing. Test: `Basil_jaw_test.jpg`.
- **Eyes measured on the sheet** (`measure_eyes.py`, numbers in `Basil_reference_eye_measurements.json`, check picture
  `Basil_reference_eye_overlay.jpg`): eye separation 0.610 of the face width at eye level; eye diameter 0.411 of the
  separation; eye line 0.367 of the way up from the mouth line to the skin top; iris 0.718 and pupil 0.514 of the eye;
  pupil centre 0.196 of the eye width towards the nose; nostrils 0.141 of the separation either side and 0.205 below.
- **Mapped to the model** (`game_face_prep.py` with `REF_JSON=`): skin top z 1.615, mouth line z 1.207, face 0.694 wide,
  so eye line z 1.357, separation 0.423, eye 0.174 across.
- **Stickers**: `MOUTH_STYLE=lizard MOUTH_STYLE_ONLY=nostrils NOSTRILS=0.141,0.205 CHEEK=0 EYE_U=0.5 EYE_V=0.0
  EYE_DIAM=0.411 PUPIL_TARGET=0.514 IRIS_TARGET=0.718 DEFAULT_BROW= SHOW= python3 -I buddy_face_stick.py Basil PREP.blend
  Basil_game_v3_face.json buddies/ref_eyes/basil_eye_sheet_bigger.jpg OUTDIR 32`. The script now enlarges the iris and
  pupil of the teacher's eye sheet to the measured sizes. Achieved: pupil/eye 0.510 (target 0.514); iris/eye 0.803
  (target 0.718, too big); pupil inward 0.233 (target 0.196).
- Pictures: `game_look_face_jaw.py FACED.blend STICKER_DIR OUTDIR TAG` -> `Basil_jaw_and_eyes_v1.jpg`.
- Files: `Basil_game_v3.glb` (jaw, no stickers), `Basil_game_v3_jaw_faced.blend` (jaw + eye stickers).
- Still open: iris too big; rough white edges on the surprised and sleepy eyes after enlarging; no pink cheeks (they are
  on the sheet); tail bones; the teacher's verdict.

## Basil v4: upper lip coloured green; jaw accepted (9 Dec 2026)

Teacher: "Good mouth but need to colour the same green for this yellow segment" (the cream strip left on the skin just
above the mouth line, at the sides).

- `game_lip_colour.py IN.blend OUT.blend OUT.glb` (run after `game_jaw.py`): 12,267 cream texels on the 528 skin
  triangles above the mouth line were repainted with the face colour (0.459, 0.596, 0.580).
- Eyes rebuilt on it with `IRIS_TARGET=0.64` (other settings as for v3): achieved iris/eye 0.738 (reference 0.718),
  pupil/eye 0.513 (reference 0.514), pupil inward 0.233 (reference 0.196).
- Order of the whole build: `game_snout_spikes.py` -> `game_jaw.py` -> `game_lip_colour.py` -> `game_face_prep.py` ->
  `buddy_face_stick.py` -> `game_look_face_jaw.py` / `game_look_jaw.py`.
- Files: `Basil_game_v4.glb`, `Basil_game_v4_jaw_faced.blend`, `Basil_game_v4_face.json`, `Basil_jaw_and_eyes_v2.jpg`.
  The v3 files were replaced by these.

## Basil v5: no trace of cream above the mouth line (9 Dec 2026)

Teacher, on v4: "Do a proper job! There must be no trace of white." (White was left at the mouth corner, behind the
hinge up to the crest, and as a ragged fringe along the upper lip.)

Cause: the first pass repainted whole triangles in front of the hinge only. `game_lip_colour.py` now works texel by
texel: every point of the skin picture gets its place on the model, and every pale point above the mouth plane is
repainted, from the snout tip back to the crest, plus a rim 6.8 mm below the line so the picture's own blur cannot bring
cream back onto the upper lip. Measured: pale texels above the line 25,486 before, **0 after** (39,809 repainted).
Check: `Basil_no_white_check.jpg` (close-ups from `game_look_lip.py`). Lesson: verify a colour fix by counting, and
look at both mouth corners close up, before showing it.

Files: `Basil_game_v5.glb`, `Basil_game_v5_jaw_faced.blend`, `Basil_game_v5_face.json` (v4 files replaced).

## Teacher's decision, 9 Dec 2026: stop, keep Basil v5

"Save tokens. Stop and revert back to this" (the v5 picture, `Basil_no_white_check.jpg`). **Basil's model is v5**:
`Basil_game_v5.glb`, `Basil_game_v5_jaw_faced.blend`. `game_jaw.py` is back to the version that built v5.
A later attempt (v6: painting only the exact region the teacher marked in yellow, `yellow_register.py` +
`game_paint_marked.py`) was stopped unfinished and is not used; the two scripts are kept only as tools.
Open, not started: the teacher noted a trace of green on the lower lip ("it should be white"), and asked whether the
side view of Basil can be fixed to look like the turnaround sheet.

## Pip (started 9 Dec 2026)

Reference from the approved model (`buddies/faced/Pip_faced.blend`): `Pip_approved_model_front_side_back.png`.
Plan, as the rule says: three T-pose blank-face views (front, side, back) checked against it, shown to the teacher, then one multi-view model with skeleton. Quote: 4.5 + 35 credits. Waiting for the explicit OK to spend.

## Pip v1: FAILED model (9 Dec 2026), 35 credits

Job `1d6d359a-3e03-49c5-92ac-542dd60471bc`, Meshy multi-image to 3D from the three views (front v6, side v4, back v4),
T-pose, skeleton. Result (`Pip_game_v1_FAILED_check.jpg`): a long trunk hangs from his face with a second pink nose on
its end, and the tail is a short two-tone stub. Measured: one piece, 31,351 triangles, 6 open edges, 3 faulty edges,
24 standard bones; arms and legs bend cleanly. Not usable; the file was not kept.
**Cause:** the side view. In a T-pose seen from the side, the near arm is drawn end-on as a round shape with a pink paw
in the middle of the body. The model maker read that as a second snout and nose. **Rule: never give a T-pose SIDE view
with an end-on arm. For the side view, leave the arms out of the picture (or use front + back only).**

## Pip v2 (9 Dec 2026), 35 credits: no trunk, but NO TAIL

Job `5b8d013f-218c-4aab-b1ea-d8f52b335da2`, Meshy multi-image to 3D from front v6, side v5 (no arm), back v4.
File `Pip_game_v2.glb`, check `Pip_game_v2_check.jpg`. Measured: one piece, 30,000 triangles, 0 open edges, 0 faulty
edges, 24 standard bones; arms down, arms up, elbow, stride and head turn all bend cleanly.
Good: the trunk is gone, one small pink nose, big ears with pink insides and white tufts, white chest, fluffy fur.
Bad: **the tail is missing completely** (the side and back views showed it, the model ignored it); the muzzle is
flatter than on the sheet; the nose is small and pale.
Pip so far: views 16.5 + failed model 35 + this model 35 = 86.5 credits.

## Pip v3 (made here, no credits): tail, muzzle and nose added to v2

Teacher: "Yes, build Pip's tail, muzzle and nose here".
- `measure_pip.py` -> `Pip_reference_measurements.json`: on the teacher's sheet the nose tip is 0.036 of his height in
  front of the face at eye level, 0.052 below the eye, 0.060 in front of the hollow under the muzzle; the nose is 0.054
  wide and 0.035 tall. (Its automatic TAIL trace failed and is not used.)
- `game_pip_parts.py IMPORT.blend REF.json OUT.blend OUT.glb`, run with
  `MUZZLE_PUSH=0.024 M_SD=0.030 M_SU=0.028 M_SX=0.050` (tail defaults `TAIL_SIZE=0.78 TAIL_DIST=0.72 TUFT=0.26`).
- Muzzle: the delivered model already stuck out 0.090 at eye level (sheet 0.060) but had no hollow under the muzzle
  (0.008 against 0.102). Pushed the nose area 0.041: hollow now 0.045, eye level 0.123. A compromise, not a match.
- Nose: one pink rounded triangle 0.092 x 0.059 (sheet ratios), 837 stray pink texels returned to fur colour.
- Tail: object `Tail`, root at 10% of his height, top at 70%, reaches 26% of his height behind his back, 0.318 across,
  fur tufts, paler towards the tip, bones `Tail1`..`Tail4` under `Hips`. **Its curve was read off the T-pose side view
  by eye, not measured.**
- Files: `Pip_game_v3.glb`, `Pip_game_v3.blend`, check `Pip_game_v3_check.jpg` (teacher's sheet in the first tile).
- Still to do: flat eye spots at the teacher's marks (`../tpose/Pip_eye_marks_from_teacher.json`), eye stickers, mouth.

## Pip v4: tail only (9 Dec 2026)

Teacher: "No need muzzle or nose. I will paint his white mouth area myself." Rebuilt with `TAIL_ONLY=1 MUZZLE_PUSH=0`: the face is exactly as Higgsfield delivered it (no muzzle push, no nose repaint); only the tail and its four bones are added. Files `Pip_game_v4.blend`, `Pip_game_v4.glb`, check `Pip_game_v4_check.jpg` (v3 files removed). The teacher will paint the white mouth area and send the file back.

## Pip tail approved (9 Dec 2026)

Teacher: "The tail you did is amazing." Keep the v4 tail as it is. The teacher also traced the tail centre line in red on my trace picture (`Pip_tail_skeleton_traced_by_teacher.jpg`): up from the root, bowing towards his back, then curling over at the top away from him, the same course the tail and its four bones already follow. Use that picture if the tail or its bones are ever rebuilt.

Pip v4 blend tidied (9 Dec): skeleton shown as thin sticks and not drawn in front (the big bone shapes hid the body in the teacher's view); objects renamed `Pip_Skeleton`, `Pip_Body`, `Pip_Tail`; empty import collection removed.

## Pip v5: the teacher's painted file (9 Dec 2026)

Upload `045f605d-Pip_game_v4.blend`, opened with scripts off. The teacher painted the skin picture: white muzzle and mouth area, white feet, white tuft on the head, and small closed-eye lines. Body and tail unchanged (20,182 and 2,862 points). Stored as `Pip_game_v5.blend` / `.glb`, picture `Pip_game_v5_teacher_paint.jpg`. One fix here: the tail's colour layer `Col` was not set as the active and render colour, so the tail could look plain in the Blender view; now set. The tail IS coloured: fur grey at the root to pale at the tip.

## Pip v6: flat eye spots and eye stickers (9 Dec 2026)

Teacher: keep the painted closed-eye lines as the resting face; flatten the eye spots at the marks; add the eye stickers.
- `game_pip_eyes.py IN.blend MARKS.json OUT.blend OUT.json`: from the teacher's marks the eyes are 0.179 of his height
  apart (0.304) and 0.049 above the nose (eye line z 1.299); from the teacher's sheet an eye is 0.361 of the distance
  between the eyes (0.110). Each spot was flattened to an upright disc 0.137 across (bumpiness 25.9 -> 0.08 mm and
  30.4 -> 1.23 mm); the discs face about 38 degrees out from straight ahead, following his round head.
- Stickers: `MOUTH_STYLE=lizard MOUTH_STYLE_ONLY=nostrils NOSTRILS=5,5 CHEEK=0 EYE_U=0.5 EYE_V=0.0 EYE_DIAM=0.361
  DEFAULT_BROW= SHOW= python3 -I buddy_face_stick.py Pip PREP.blend Pip_game_v6_face.json buddies/ref_eyes/pip_eye_sheet.jpg OUT 32`
  (no mouth or eyebrow stickers). Pictures: `game_look_eyes.py Pip FACED.blend STICKER_DIR OUT` -> `Pip_game_v6_eyes.jpg`.
- Files: `Pip_game_v6_faced.blend`, `Pip_eye_stickers.png`, `Pip_game_v6_face.json`. Mouth still to decide.

## Momo v1 (9 Dec 2026), 35 credits: good, tail included; tail follows the arm (to fix here)

Job `62151ad5-6178-44ed-84ff-d0c3a4fe164a`, Meshy multi-image to 3D from the front and back views only (no side view).
File `Momo_game_v1.glb`, check `Momo_game_v1_check.jpg`. Measured: one piece, 30,000 triangles, 0 open edges, 0 faulty
edges, 24 standard bones. Good: striped tail with cream tip present and on the right side of her body, blank face with
pink nose, cream muzzle, pink cheeks and forehead stripes, stripes over her back, cream paws with pads, pink ears.
Fault: **the tail is tied to the arm bone on that side**, so it drops when the arm goes down and lifts when the arm goes
up. Fix here (no credits): add tail bones under `Hips` and move the tail's skin weights onto them.
Momo so far: views 3 + model 35 = 38 credits. The front + back recipe worked first time: use it for other characters.

## Momo v3: tail bones, plain paws, eye stickers (9 Dec 2026)

Model `Momo_game_v1.glb` (front + back views, 35 credits) came with its tail skin tied to the arm on that side.
- `game_tail_bones.py IMPORT.blend OUT.blend OUT.glb` with `LOW=0.40`: the tail is found as low skin wrongly tied to arm
  bones (1,308 points, region 1,401), root at 16% of her height, tip z 0.565; bones Tail1..Tail4 under Hips; 1,705 points
  moved; 0 low points still tied to an arm. Default `LOW=0.53` also took body skin under the arms (wrong). Pose test with
  arms down: the tail stays in place.
- Teacher: "the hands are also wrongly spotted" (reference `Momo_arm_reference_from_teacher.png`: plain cream paw).
  `game_paw_plain.py IN.blend OUT.blend OUT.glb`: every skin-picture point on hand-bone skin that is not fur orange is set
  to the paw's own cream (1.00, 0.92, 0.76); skin that is fully paw (hand weight 0.8 or more) is all set plain. 62,489 pad
  or spot points found, 0 left. Lesson: the pad marks were a tan (0.81, 0.51, 0.31) that a loose orange test
  (b < 0.32, r - g > 0.30) kept; the test is now b < 0.28 and r - g > 0.36. Checked by rays from both sides and by close-ups
  (`Momo_game_v3_paws.jpg`).
- `game_momo_face.py IN.blend OUT.blend OUT.json`: cheeks and nose found by colour. Cheek centres 0.397 apart
  (0.234 of her height), 2.4 mm height difference, so D = 0.2513 and the eye line is z 1.2492 (from the cheeks; the nose
  gives 1.2286, 0.082 D lower, because the nose on this model sits level with the cheeks). Cheeks used, per the teacher's rule.
- Stickers, with the settings approved on 6 Dec: `MOUTH_STYLE=lizard MOUTH_STYLE_ONLY=nostrils NOSTRILS=5,5 CHEEK=0
  OPEN_U=0.545 OPEN_V=-0.067 EYE_U=0.572 EYE_V=-0.048 EYE_SCALE=1.0635 DEFAULT_BROW= SHOW= python3 -I buddy_face_stick.py
  Momo PREP.blend Momo_game_v3_face.json buddies/ref_eyes/momo_eye_sheet_bigger.jpg OUT 32`; no eye touches a cheek.
  Pictures: `game_look_eyes.py Momo OUT/Momo_face_stick.blend OUT OUTDIR` -> `Momo_game_v3_eyes.jpg`.
- Files: `Momo_game_v3.glb` (no stickers), `Momo_game_v3_faced.blend`, `Momo_eye_stickers.png`, `Momo_game_v3_face.json`.
  Mouth still to decide (stickers or jaw). Teacher's verdict on v3 pending.

## Momo v5: tail centred, cream lower face, sticker mouths tried (10 Dec 2026)

Teacher on v3: "tail still not centered", "the eyes are also wrong" (with her turnaround sheet), "mouth white too".
- `game_tail_centre.py IN.blend OUT.blend OUT.glb` (env `CUT`, default 0.02): the tail skin is cut off as object `Tail`
  (2,711 faces), the hole closed in fur colour, the stump on her hip moved onto the shape of her other side (721 points,
  largest move 229 mm; 741 faces set to plain fur colour), and the tail and bones Tail1..4 turned 104 degrees about the
  tail root. Sideways offset from her centre line: root 350 mm -> 0.0 mm, tail middle 631 mm -> 0.0 mm, tip 44 mm.
  Lesson: centring the ROOT alone is not enough; the tail's middle must also lie on the centre line.
- `game_momo_cream.py IN.blend FACE.json OUT.blend OUT.glb`: lower face cream. Top edge 0.285 D under the eye line with
  the five-spike tuft (teacher's blue guide, 6 Dec); outer shape measured on `refs/momo_turnaround_sheet.png`: cream
  half-width 0.84 D at 0.3 D under the eye line, 1.02 at 0.4, 1.07 at 0.5, 1.20 at 0.6, 1.28 at 0.8. 86,063 points painted.
  The first try (straight sides at 1.08 D) looked boxy and was replaced.
- Sticker mouths tried ("just try"): the six approved mouth shapes with `MOUTH_DV=0.10`, because the nose on this model
  sits 0.082 D lower than on the old one and the mouths touched it at 0. Picture `Momo_game_v5_mouths.jpg`.
- Eyes: same settings as v3. The teacher says they are wrong; what exactly is not yet known (asked 10 Dec).
- Files: `Momo_game_v5.glb` (no stickers), `Momo_game_v5_faced.blend`, `Momo_game_v5_face.json`, `Momo_mouth_stickers.png`.
  v3 model files removed (superseded); v3 pictures kept.

## Momo v6: eyes on the teacher's blue dots (10 Dec 2026)

Teacher: "eyes are too near to each other", then two blue dots on a front picture of the model.
- By measurement the old spacing already matched the sheet (eye spacing / head width: sheet 0.329, model 0.337), so the
  complaint was about how it looked: the eyes were too big, leaving a small gap between them.
- The blue-dot picture reached this session on screen only, not as a file, so it was READ BY EYE (about +-3 px = 0.04 D):
  dots 94 px apart and 40 px across, cheeks 130 px apart, dots 33 px above the cheek centres. In face units: eye centre
  0.571 D from the centre line, 0.04 D below the eye line, eye 0.49 D across (was 0.674 D).
- Settings: `MOUTH_DV=0.10 OPEN_U=0.571 OPEN_V=0.04 EYE_U=0.571 EYE_V=0.04 EYE_SCALE=0.773`. The script then lifted the
  open eyes 0.065 D so they clear the pink cheeks (teacher's earlier rule). Pictures `Momo_game_v6_eyes.jpg`.
- Nose shown enlarged (`Momo_game_v6_nose.jpg`): pink triangle with a ragged brown outline and a faint dotted line
  above it, both from the Higgsfield skin. Not yet cleaned.
- Files: `Momo_game_v6_faced.blend` (body = v5), `Momo_eye_stickers.png`.

## Momo v7: mouth to the sheet's measured size; pupil position measured but NOT yet fixed (10 Dec 2026)

Teacher: "mouth too long and wide. check accurately! this is frustrating. eyes pupil positioning is also wrong."
- `measure_mouth.py PICTURE [box]`: mouth, nose and cheeks in units of the distance between the pink cheek centres (the one
  unit the sheet and the model share). Pink is found by hue so a cheek in shade still counts; cheeks are told from ear
  insides by being wider than tall.
  | | sheet | model before | model now |
  |---|---|---|---|
  | mouth width | 0.410 | 0.476 | 0.410 |
  | mouth height (stem top to bottom) | 0.125 | 0.166 | 0.124 |
  | line thickness | 0.033 | 0.033 | 0.024 |
  | gap from nose bottom to stem top | 0.022 | 0.021 | 0.025 |
  Settings added: `MOUTH_SX=0.861 MOUTH_SY=0.753` (with `MOUTH_DV=0.10`). The line is now thinner than the sheet's.
  The nose on this model sits 0.045 lower than on the sheet (centre at the cheek line; sheet 0.048 above it), so the
  mouth sits lower too, kept the sheet's distance under the nose.
- `measure_disc_eyes.py`: where the coloured disc (iris with pupil) sits inside each eye.
  Sheet: 0.104 of the eye's width towards the nose, 0.089 of its height UP, disc 0.834 of the eye's width.
  Open sticker (from `momo_eye_sheet_bigger.jpg`): 0.024 towards the nose, 0.049 up, 0.862.
- `DISC_TARGET=in,down,size` in `buddy_face_stick.py` tries to move the disc inside the sticker. TWO attempts FAILED
  (white streaks, damaged outline): the eye sheet is only about 109 px per eye, too small for cutting and moving parts.
  Not used. The stickers in v7 are the undamaged ones. Proposed instead: redraw the eyes cleanly at high resolution from
  the sheet's measurements (needs the teacher's OK, it is a redraw of her eye art).
- Files: `Momo_game_v7_faced.blend`, `Momo_mouth_stickers.png`, `Momo_game_v7_mouth.jpg`, `Momo_sheet_eye_disc.json`.

## Momo v9: eyes, cheeks and mouth on the teacher's blue, yellow and green circles; nose repainted (10 Dec 2026)

Teacher's picture `Momo_marks_from_teacher_blue_green.webp` (arrived as a file, measured pixel by pixel): "relocate the eyes
to the blue circle. the mouth curl follow circumference of the green circles", "yellow will be the pink cheeks", "ignore
the yellow line". Unit below: the OLD cheek spacing (238.8 px in her picture; 1.58 D on the model). The face frame stays
`Momo_game_v5_face.json` and must NOT be re-measured (it was derived from the old cheeks).
| mark | measured in her picture | on the model (D) |
|---|---|---|
| blue (eyes) | 154.4 px apart, 75 px across, 52.2 px above the old cheek line | 0.511 out, 0.099 below the eye line, 0.496 across |
| yellow (cheeks) | 246.1 px apart, 51 px round, 2.9 px below the old cheek line | 0.814 out, 0.463 below the eye line, 0.337 round |
| green (mouth) | two circles 46 px across, centres 52 px apart, 15.4 px below the old cheek line | radius 0.152, centres 0.172 out, 0.546 below |
- `game_momo_cheeks.py` (`CHEEKS=0.814,0.463,0.337`), `game_momo_nose.py` (`NOSE=0.387,0.273,0.152 NOSE_RGB=0.945,0.443,0.533`:
  the sheet's nose size and height above the cheek line, and the sheet's pink). The snout tip (most forward point of her
  head) is 0.419 D below the eye line; the new nose centre is 0.387 D below it, 8 mm above the tip and 3 mm higher than before.
- Stickers: `EYE_CLEAR=0 MOUTH_CIRCLES=0.146,0.165,0.519,0.498 MOUTH_DV=0.07 MOUTH_SX=0.83 MOUTH_SY=0.753 OPEN_U=0.511
  OPEN_V=0.099 EYE_U=0.511 EYE_V=0.099 EYE_SCALE=0.782`. `MOUTH_CIRCLES` draws each curl as the lower half of a circle.
  The first values (0.152, 0.172, 0.546) rendered 0.019 too wide and 0.021 too low because the snout bulges towards the
  camera; they were corrected by the measured difference.
- Check in the render (`Momo_game_v9_face_check.jpg`, her circles drawn over): cheeks 1.031 apart (hers 1.031), 0.198 by
  0.212 (hers 0.214); right eye centre 0.007 across and 0.002 down from her circle; mouth outer width 0.444 (0.443), bottom
  0.165 (0.165), line 0.036 (sheet 0.033).
- Still open: pupil position inside the eyes (sheet 0.104 towards the nose and 0.089 up; stickers 0.024 and 0.049) needs
  the eyes redrawn at high resolution, awaiting the teacher's OK. Tiny hairlines on the mouth line at high zoom.
- Files: `Momo_game_v9.glb` (no stickers), `Momo_game_v9_faced.blend`, sticker pictures.

## Files sent to the teacher must be tidied first (10 Dec 2026)

Teacher: "do not provide me a blender file of the skeleton only. I need the entire model". The raw files open with the
bones drawn as big shapes in front of the body, so only a skeleton is seen (same fault as Pip on 9 Dec). ALWAYS run
`game_tidy_for_teacher.py NAME IN.blend OUT.blend` before sending a .blend: everything visible, skeleton as thin sticks
behind the body, parts named NAME_Body / NAME_Tail / NAME_Skeleton, pictures packed, camera and lamp removed. Then render
the tidied file once as proof that the whole model is in it. The repo keeps the untidied working file (scripts need the
object name `Body`).

## Momo v11: the teacher's own file, with the back patch rebuilt and the right paw fixed (10 Dec 2026)

The teacher smoothed and coloured the white mouth area herself in `Momo_v9_whole_model.blend` and sent it back
("help me smoothen the back area", then "fix the right paw"). **`Momo_game_v11_from_teacher.blend` is now the current
Momo**; it contains her edits. Objects are `Momo_Body`, `Momo_Tail`, `Momo_Skeleton` (the sticker script expects `Body`:
rename a working copy before running it, and keep `Momo_game_v5_face.json` as the frame).
- Back: the crumple was the tail stump left by `game_tail_centre.py`. `game_rebuild_patch.py IN OUT` (`RADIUS=0.17`,
  `EDGE=0.03`): 287 faces within 170 mm of the patch centre removed, the hole (a simple ring of 41 edges) filled with a
  fan, divided to 667 faces / 314 points, relaxed and laid onto the shape of her other side. In the area: 95% of folds
  under 46 -> 23 degrees, needle-thin faces 53 -> 7. The new skin has one flat fur colour (no stripes there).
  `RADIUS=0.23` was tried and left more dents; not used. The tail was pushed 20 mm further into her back to hide its rim.
  A small rough spot remains where the tail meets the body.
  Lessons: BMVert objects cannot be trusted as dictionary keys across bmesh operators (identify points by position);
  `bmesh.ops.triangle_fill` did not fill this ring, a hand-built fan did; mesh edge lengths are in centimetres here
  (object scale 0.01); `game_smooth_stump.py` (relaxing without rebuilding) did NOT work and is kept only as a record.
- Right paw: it had a row of small extra lumps under the toes (38 folds over 60 degrees; left paw 16).
  `game_mirror_paw.py IN OUT Right`: 1,002 points moved onto the mirrored left paw (centres lined up; largest move 34 mm),
  then folds sharper than 55 degrees ironed. Folds over 60 degrees: 38 -> 0; sharpest 99 -> 55. Picture
  `Momo_right_paw_before_after.jpg`.
- Still open on Momo: pupil position (needs the eyes redrawn, awaiting OK); stripes on the rebuilt back patch.

## Momo v12: back stripes from the teacher's simple drawing (10 Dec 2026)

Teacher sent a new, simpler Momo sheet (`refs/momo_simple_sheet_from_teacher.jpg`): "make the strips at the back of the
model nicer. Make them same as the drawing." She checked the measured stripe mask ("the orange strips are good"; the small
spots to be REMOVED). **`Momo_game_v12.blend` is now the current Momo** (built on v11, objects `Momo_Body`, `Momo_Tail`,
`Momo_Skeleton`).
- Mask and frame: `Momo_back_stripe_mask.npy`, `Momo_back_stripe_frame.json` (back view of the drawing: centre x 1046,
  neck row 410, bottom row 682, body half-width on each row). 6 stripe pieces kept, 12 spots under 200 px dropped.
  Stripes, bottom to top (height as a share of body height; across as a share of the half-width): 0.205 (left side only,
  -0.97 to -0.28), 0.374 (wavy, full width), 0.579, 0.735, 0.898, plus a small wedge at the right edge at 0.614.
- `game_back_stripes.py IN MASK FRAME OUT.blend OUT.glb`: the 667 rebuilt-patch faces (which had no room on the skin
  picture) were given a free 212 px block; then every skin-picture point on the back half of her trunk, shoulders and neck
  (judged point by point: behind the middle of the trunk at that height) was repainted, stripe where the drawing has one,
  plain fur elsewhere. Frame on the model: trunk bottom z 0.267 to neck z 0.935, centre line x 0.0488.
  463,236 points repainted, 85,826 of them stripe (0.71, 0.18, 0.06) on fur (1.00, 0.43, 0.17).
- Two faults fixed on the way: a pale blotch on the patch (its new block was not filled with fur colour first) and odd
  colours above the top stripe (old stripes on shoulder and neck skin, outside the first repaint).
- The sides and front of her trunk keep the model's old stripes; thin old streaks can show where they meet the new ones.
