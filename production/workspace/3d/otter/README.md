# Otter pup: TEST built here, no credits (11 Dec 2026)

For Adventure S1 EP4 "The Kranji Flood Rescue". The teacher asked whether characters can be generated here instead
of on Higgsfield ("wht about from fable? are you able to generate from here?") and said "ok!" to a free test pup.

`otter_pup_build.py OUT.blend OUTDIR [PIP.blend]`: ellipsoids joined by a voxel remesh (11 mm) and smoothed; fur
colour painted per point by position (colour attribute `Fur`); eyes, nose, mouth, whiskers and brow dots are
separate parts. Result `OtterPup_test_v1.blend`: 7,951 points, 12,814 faces, 998 mm tall (Pip is 1.76 m).
NO skeleton yet, NOT approved, not a character of the show until the teacher approves the design.
Known weak points: smooth "plush" surface with no fur tufts (Pip has painted fur), ribbed tail, arms stuck to the sides.
Pictures: `Otter_pup_test_built_here.jpg`, `Otter_pup_test_beside_Pip.jpg`.

## v2: approved design, smooth tail, free arms, skeleton (11 Dec 2026, no credits)

Teacher on the test pup: "(ok, just keep and add skeleton)", and for the otters' route: "(free)". So the otters are
built here, not on Higgsfield. `OtterPup_v2_skeleton.blend`: 8,303 points, 13,337 faces, 998 mm tall; arms held out
and down (A-pose); tail made of 31 close shapes (no ribs); 27 bones with the standard names plus Tail1 to Tail5;
every body point follows a bone (automatic weights); the face parts are one object `OtterPup_Face` on the Head bone.
`otter_pose_test.py IN.blend OUTDIR`, skin edges stretched over 1.5 times: rest 0.0%, wave 0.8%, reach up 1.6%,
head turn 0.2%, tail wag 0.0%, step 0.3%, hug and curl 0.6%. Sheet `Otter_pup_pose_tests.jpg`.
Still to do: the mother (larger, longer body), a changing face and blink (the eyes are solid parts now), actions.

## v3 pup and v1 mother: faceless bodies with sticker faces (11 Dec 2026, no credits)

Teacher: pup faults "(no issues, just add in eye brow to showcase emotions)"; plan "(yes, this time faceless for the
mother. Then use stickers to represent emotions)". Both otters now use the same system so they match and can blink.
- `otter_pup_build.py OUT.blend OUTDIR [PIP.blend]`, env `FACELESS` (default 1: only nose and whiskers are solid),
  `NAME`, `STRETCH`, `SIZE`, `LASHES`. Mother = `NAME=OtterMum STRETCH=1.4 SIZE=1.35 LASHES=1`: the torso between
  0.20 and 0.60 m is 1.4 times longer, everything 1.35 times larger: 1,563 mm tall (pup 998 mm, Pip 1,760 mm).
  Same 27 bones, moved by the same mapping.
- `otter_face.py IN.blend OUTDIR`: UV layer `FaceUV` over 1,514 front faces of the head, nodes `FaceSticker` /
  `FaceStickerMix`, picture 1320 x 1080. Drawn in the pup's own metres at the places of the approved solid face
  (eyes 0.118 either side at 0.835, 0.080 x 0.092; "w" mouth 0.745 to 0.700; eyebrows at 0.905). Eyes: open, half,
  closed, happy, surprised, left, right, teary. Eyebrows: neutral, raised, sad, cross. Mouths: smile, big_smile,
  flat, open_small, open_wide, oh, sad. The mother has two eyelashes at each eye in every eye picture.
  Blink sets `faces/OtterPup_face_open/half/closed.png` and `faces/OtterMum_face_*.png`.
- Files: `OtterPup_v3_faced.blend`, `OtterMum_v1_faced.blend`; sheets `Otter_pup_face_expressions.jpg`,
  `Otter_mother_face_expressions.jpg`, `Otter_mother_and_pup.jpg`. The mother's design waits for the teacher's OK.
- Lesson: the build script reads its arguments after its own name; a missing third argument once made Blender
  create folders named like the output files.

Teacher on the mother and the sticker faces (11 Dec 2026): "yes, proceed with their actions for EP4". The mother design (`OtterMum_v1_faced.blend`) is approved.

Calling pose (11 Dec 2026): first try put the mother's arms over her head (teacher: "no need to bend the arms of otter mum so close to face, leading to overlapping the head"). The version with hands cupped beside her mouth, below her eyes, is approved ("yes the latest bend are good"). A third try (arms reaching forward) was dropped.

## EP4 actions check clip (11 Dec 2026, no credits)

`otter_ep4_actions.py PUP_faced.blend MUM_faced.blend FACES_DIR OUTDIR`: 180 of 180 frames, 7.5 s, 960x540 at 24 (movement check only). A (0 to 59) pup clinging to the floating log, shivering, blink at 40; B (60 to 119) mother calling with hands cupped beside her mouth, blink at 90; C (120 to 179) reunion: the pup hops to her and they hug, both turned part-way to the camera so the sticker faces show. Freeze check (0.5 s): no frozen stretch. Sheet `Otters_EP4_actions_frames.jpg`. Not yet approved as actions.

## EP4 actions at the approved sizes (11 Dec 2026; teacher: "walks approved, move on to the otters and heron")

`otter_ep4_actions.py` now reads each otter's size from its root object's scale (pup 0.500, mother 0.667) and scales
every distance: the log scene to the pup, the calling scene to the mother. Run it with the SIZED files:
`python3 -I otter_ep4_actions.py OtterPup_v4_half_size.blend OtterMum_v2_two_thirds_size.blend faces OUTDIR`.
The reunion was reworked because the pup is now much smaller beside her (498 mm against 1,040; before 998 against
1,563): the mother bends down (`HUG_LOW`, default 1.0 when the sizes differ), the pup reaches and looks up, and they
stand a little further apart (`HUG_GAP`, default 0.80).
The hug is MEASURED (rays forward, sideways and up: odd all three ways = inside): first try 59 of the mother's arm
points inside the pup (31 mm deep) and 161 of the pup's inside her (33 mm); final 0 and 0 at frames 150, 158, 165, 175.
Check clip: 180 of 180 frames, 7.5 s, 960x540 at 24, no frozen stretch, a blink in every part. Sheet
`Otters_EP4_actions_at_size_frames.jpg`. Sent to the teacher; waiting for her verdict.

Teacher (11 Dec 2026): "otters and heron approved, move on to the newer animals". The otters' EP4 actions at size are APPROVED.
