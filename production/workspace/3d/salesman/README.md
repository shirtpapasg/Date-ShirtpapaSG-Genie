# The Salesman (Dr Shortcut undercover), Adventure S1 EP4 and on

Teacher (11 Dec 2026): "Can the salesman be the undercover for Dr Shortcut, trying to find out more about the pet
buddies"; then "yes" to 4.5 credits for three drawings of the hooded Salesman.

`views/Salesman_front.png` (T-pose), `Salesman_back.png` (T-pose), `Salesman_side.png` (arms down, faces right),
`Salesman_views_sheet.jpg`. Made on Higgsfield, nano_banana_2, 1.5 credits each, each submitted ONCE:
- reference: the approved `buddies/DrShortcut/DrShortcut_design_sheet.png` (media 8bfdef12-be80-4821-b3be-a5cab34f87cb)
- front job f413389c-fc7e-4507-acb4-5aab60ea6bfc; back 54ddf877-4b38-4669-8f1a-b2d1de020685; side
  b30f4a3a-0802-47ac-9efc-261a116e3856 (back and side used the front as reference)

Design: long dark olive raincoat to the knees, hood up, lightning-bolt badge on the left chest, grey trousers, brown
boots. STATUS: drawings shown to the teacher, awaiting her approval. No model made yet (35 credits: ask first).
Known: the face is clearer inside the hood than the script wants ("we never see his face"); to be hidden by shadow
and camera angle in scenes, or by a deeper hood on the model.

Teacher on the drawings (11 Dec 2026): "this is fine". Read as: model the hooded Salesman as drawn. MODEL JOB SUBMITTED ONCE, 35 credits: f39a3883-8061-46a4-9a9d-9280683e9c40 (meshy_multi_image_to_3d, front + back, textured, rigged, t-pose, 30000). DO NOT RESUBMIT.

MISREAD, told to the teacher (11 Dec 2026): after I had submitted the hooded model on "this is fine", she wrote
"It would need one more drawing of him with his arms out (1.5 credits). (ok can)", which picks the OTHER option: a
model of Dr Shortcut himself, dressed here in the raincoat. The 35 credits on the hooded model were already spent.
Dr Shortcut arms-out front drawing submitted ONCE, 1.5 credits: job 70fcac27-26cc-4245-acb4-49d138cb7e0f (reference:
his approved design sheet). A Dr Shortcut model (35 more credits) is NOT submitted: ask her first, since the total
is now higher than the 36.5 she was shown.

## Hooded Salesman model received (11 Dec 2026)

`models/Salesman_raw.glb`, `Salesman_v1.blend` (imported with `../lim/lim_import.py`): 1 piece, 30,000 triangles,
0 open edges, 0 faulty edges, 1,700 mm tall, 24 standard bones, one 2048 picture. Pose test
(`../lim/lim_pose_test.py`), share of skin edges stretched over 1.5 times: stand 0.1%, raise hand 0.1%, run 2.1%
(worst 6.7 times, at the coat hem between the legs), sit 1.0% (worst 3.8 times). Sheet `Salesman_model_pose_tests.jpg`.
Faults: the knee-length coat is one skin with the legs, so it stretches in run and sit; his face is readable inside
the hood (darken the hood interior or use lighting). No face stickers, no blink yet. Not yet approved by the teacher.

Teacher (11 Dec 2026), on my offer of bare Dr Shortcut drawings: "leave it. He will always be having the lab coat
under his undercover". So: NO bare Dr Shortcut. His lab coat is part of him; every disguise goes OVER it. Nothing more
spent. The hooded Salesman model is the EP4 character. If a Dr Shortcut model is wanted later: the arms-out front
drawing exists (`../buddies/DrShortcut/DrShortcut_front_arms_out_with_coat.png`); it needs a matching back drawing
(1.5 credits) and a model (35 credits), both only on her explicit OK. The bare-model rule stays for all other people.

## v2: face in shadow, blink, lab-coat hem (11 Dec 2026, free)

`salesman_face.py IN.blend OUT.blend FACES_DIR SHOTS_DIR` (env DARK=0.25) → `Salesman_v2_shadow_blink_hem.blend`.
Measured on the model: skin colour (245, 190, 160) from 48,823 hand points; eye centres x +49.7 and -48.7 mm, z 1,442.5
and 1,443.3 mm, radii 32.1 and 33.2 mm; coat hem at 386 mm, half-width 194 mm.
- Face shadow: every non-green point on the head inside the hood is darkened as a cast shadow, 25% brightness from the
  eyes up, rising to 55% at the chin (155,997 picture points). Eye whites kept brighter as a glint behind the glasses.
- Blink: `faces/Salesman_face_open|half|closed.png` are whole skin pictures; the skin picture node is named
  `FaceSticker`, so `game_move_clip.py` blinks him with faces prefix `salesman/faces/Salesman`.
- `LabCoatHem`: a white strip from 316 to 416 mm, on the Hips bone, HIDDEN by default. Unhide it for the script's
  lab-coat joke shot.
Known: a small strip of neck in the collar's V is still light. Sheet `Salesman_v2_shadow_blink_hem.jpg`.
