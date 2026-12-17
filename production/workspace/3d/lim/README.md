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

## Bicycle and cycling v1 (10 Dec 2026, teacher: "go"; no credits)

`lim_cycle.py IN.blend OUT.blend` builds the bicycle from tubes (objects Bike_Frame, Bike_WheelFront, Bike_WheelRear,
Bike_Crank, Bike_PedalLeft, Bike_PedalRight), seats him and animates the action `Lim_Cycling`. Result
`Lim_cycling_v1.blend`. Renderer `lim_render.py IN.blend OUTDIR` (env STILL=frame for four stills).

- His measurements: thigh 404 mm, shin 296 mm, upper arm 207 mm, forearm 213 mm (short limbs for a 1.70 tall model).
- A full-size bicycle put the saddle (602 mm) below the wheel tops (660 mm), and a 0.62 scale looked like a child's
  bicycle; `BIKE_SCALE=0.8` is the default: wheels 528 mm across, wheelbase 720 mm, saddle top 575 mm, grips 1017 mm
  above the ground and 480 mm apart, crank 128 mm.
- Fit rules: saddle height solved so the leg is 95% straight at the bottom of the stroke; grips 93% of an arm's
  length from the shoulders; body leans 14 degrees; hips 50 mm behind the saddle centre (`SEAT_BACK`).
- Measured over the cycle: one pedal turn 32 frames (1.33 s), leg 59% to 95% straight, knee bends 35 to 110 degrees,
  ball of foot within 33 mm of the pedal, wrist within 7 mm of its place above the grip.
- Known faults: his fingers do not wrap the grips (the skeleton has no finger bones); crotch found by a ray straight
  up between the legs (392 mm below the hip bone, baggy trousers).

Cycling check clip: 64 frames (two pedal turns) played three times = 8.0 s, 960x540 at 24, no frozen stretches; no blink yet (his face is painted on, not a sticker). Sent with `Lim_cycling_frames.jpg`. Awaiting her verdict. Next: helmet, glasses, cup as separate parts; blink; stand/raise hand/fold arms/turn head/run as saved poses or actions; game file.

## Changing face v1 (10 Dec 2026; teacher asked "does his expression changes?", then "good" to stickers)

`lim_face_scan.py IN.blend PREFIX` scans the front of his head straight on (one ray every 1.5 mm).
`lim_face.py IN.blend SCAN_PREFIX OUTDIR` paints the old features out of the skin and adds the sticker layer
(UV layer `FaceUV`, picture node `FaceSticker`, mix node `FaceStickerMix`, picture `LimFace` 1440 px = 240 mm square).
Result `Lim_game_v2_faced.blend` (shows open eyes, neutral eyebrows, smile); layers and blink faces in `faces/`.

Measured on the model (mm): eyes 62.2 either side of the centre, 1453.5 above the ground, 19.5 wide, 36.0 tall;
eyebrows 39.0 to 87.0 out, 1494.8 to 1510.5 high; mouth 47.5 either side, middle at 1351.8, corners at 1362.7;
ink colour (87, 58, 42) taken from his painted eyes; skin (253, 201, 154).
Painted out: 11,773 skin-picture points; dark points left in the face area 1,024 -> 16 (re-scan).
Shapes: eyes open, half, closed, happy, surprised, left, right; eyebrows neutral, raised, sad, cross; mouths smile,
flat, open_small, open_wide, oh, sad. Sheet `Lim_face_expressions_v1.jpg`. Awaiting the teacher's verdict.
Lessons: this model's mesh object is scaled 0.01, so polygon normals must be used unscaled (p.normal), and the skin
picture's pixel values are already display colours (no gamma step).
The cycling file `Lim_cycling_v1.blend` still has the OLD painted face; rebuild it from v2 with a blink.

## Helmet and glasses v1 (10 Dec 2026, no credits)

`lim_accessories.py IN.blend OUT.blend OUTDIR` adds `Lim_Helmet` and `Lim_Glasses`, both parented to the Head bone;
either can be hidden. Result `Lim_game_v3_accessories.blend`, sheet `Lim_helmet_glasses_v1.jpg`.
- His head above the rim (1546 mm): 344 mm wide, 358 mm front to back, top 1700 mm. Helmet 384 x 402 mm, 187 mm tall,
  white with green stripes and rim, dark chin strap laid on his skin.
- Glasses: rims 62 mm across, centred on his eyes (62.2 mm either side, 1456.5 mm high), 14 mm in front of his face.
- Faults: the green stripes have stepped edges (they follow the helmet's faces); no lenses. Awaiting her verdict.
- Not done yet: cup; cycling rebuilt from v3 with the new face and a blink.

## Cycling v2 with face, helmet, glasses, cup and blink (10 Dec 2026)

`Lim_cycling_v2.blend` = `lim_cycle.py` run on `Lim_game_v3_accessories.blend` (v1 removed). New in `lim_cycle.py`:
his iced coffee `Lim_Cup` stands in the basket (env `CUP=0` leaves it out). New in `lim_render.py`:
`BLINK=folder/Name BLINK_EVERY=64 BLINK_AT=20` swaps the `FaceSticker` picture (half, closed, closed, half).
Fit numbers unchanged from v1. Check clip rendering; not yet shown to the teacher.

Cycling v2 check clip: 64 frames played three times = 8.0 s, 960x540 at 24, no frozen stretches; blink on frames 20 to 23. Sent. Fault: from the clip camera (55 degrees to the side) his small eyes are nearly edge-on, so the blink is hard to see; a more frontal camera is needed for shots where the blink matters.
