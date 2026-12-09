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
