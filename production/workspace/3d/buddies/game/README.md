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
