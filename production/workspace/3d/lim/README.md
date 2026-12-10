# Uncle Lim in 3D (TheOneApp 3D session)

Teacher, 10 Dec 2026: "i need you to render uncle lim now"; "make sure uncle lim can cycle, stand, raise hand, turn head
and do basic movements and even run pose."; "do one without the helmet"; "the helmet and other accessories can be added
later to the model".

Her paintings (read-only, the Explained session's folder): `../../explained2/characters/teacher_uncle_lim_2026-11-27/`.
Outfit: long green trousers (explained2/p4ep01v2/STATE.md).

## T-pose pictures v1 (3 credits, approved; each job submitted once)

- Front `tpose/Lim_tpose_front_v1.png`: Higgsfield job `7aa3eeca-09bb-4b6e-84c8-6671b1177581`, from
  `lim_standing_trousers.jpg` (media `2707b54b-...`) and `lim_ride_back.jpg` (media `41777f58-...`).
- Back `tpose/Lim_tpose_back_v1.png`: job `6fbc9e2d-af05-4873-a4b9-9c99579a4fc2`, drawn FROM the front job.
- Measured: both figures fill x 100..924, y 85..952 (arm span 824 px, height 867 px): same size and place.
- No helmet, no glasses, no drink. The hair on top of his head is NEW (never painted by the teacher: his helmet always
  covered it); the brown matches the hair under his helmet. He reads younger without glasses and helmet.
- Waiting for the teacher's OK on the pictures, then: model with skeleton, 35 credits (ask first), front + back only.

## Plan after the model (all here, no credits)

Stand, raise hand, turn head, run pose by posing the skeleton; bicycle built in Blender with turning wheels and
pedals; cycling animated here (the action library has no cycling). Helmet, glasses and cup added as separate parts.
Blink over his eyes in every moving clip (standing rule).

## 3D model job (35 credits, approved "yes." 10 Dec 2026, submitted ONCE)

Higgsfield job `fc3db80a-806a-4bc4-8ba9-9ff3e6d37d8d`, model meshy_multi_image_to_3d, t-pose, rigging on, textured, 30000 polygons, from the two v1 pictures. Do not resubmit; check with jobs_wait.

## Rule stated after the model was submitted (10 Dec 2026)

Teacher: "remember all characters need to have 3 credits spent on a drawing on all sides, front back and side views". Lim has front and back only; side view not made (would be 1.5 credits more; asked). See HANDOVER.md.

## Side view v1 (1.5 credits, approved "yes." 10 Dec 2026, submitted once)

`tpose/Lim_side_v1.png`, job `f2cd8ae2-7fea-4d2b-8bc9-8fd38f1bcc1f`, drawn from the front and back jobs, arms left out. Height 867 px, the same as front (867) and back (866). Fault: it shows a shirt pocket that the front view does not have. Used only as a profile reference (nose, belly, back of head), not given to the model maker. Sheet `tpose/Lim_front_side_back_v1.jpg`.

Also asked (same message): "Make sure uncle lim can also fold his arm." Movement list now: stand, raise hand, fold arms, turn head, run pose, cycle, basic movements.

## Model v1 arrived and measured (10 Dec 2026)

`Lim_game_v1_raw.glb` (as delivered) and `Lim_game_v1.blend` (imported by `lim_import.py`). One piece, 30,000
triangles, 19,363 points, 0 open edges, 0 faulty edges, 1.70 units tall, arm span 1.60, 24 standard bones (the same
names as the buddies), one skin picture 2048 x 2048. Front is -y. An `Icosphere` object is only a bone display shape.

Pose test `lim_pose_test.py -- IN.blend OUTDIR [poses]` (bones aimed along world directions). Share of skin edges
stretched over 1.5 times: stand 0.1%, raise hand 0.2%, fold arms 0.1%, turn head 0.4%, run pose 1.1%, riding seat
pose 0.5%. Sheets: `Lim_model_v1_front_side_back.jpg`, `Lim_model_v1_poses.jpg`. Shown to the teacher; awaiting her
verdict. Not done yet: bicycle, cycling, helmet, glasses, cup, blink, walk/run actions, game file.
