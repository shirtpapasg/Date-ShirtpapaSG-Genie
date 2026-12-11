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
