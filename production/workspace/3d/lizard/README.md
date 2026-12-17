# Malayan water monitor lizard: built here, no credits (11 Dec 2026)

For Adventure S1 EP4 (the reptile that is cold and still, sent to the "sick bay" by mistake).
Teacher: "fruit bat approved, move on to the monitor lizard". Built faceless with stickers and a skeleton from the start.
- `lizard_build.py OUT.blend OUTDIR [PIP.blend]` (env `SIZE` 0.75): body 14,785 points, 2,627 mm from snout to tail
  tip, 813 mm wide, 396 mm high. Dark olive skin painted per point (attribute `Skin`): rows of small yellow spots on
  the back, yellow bands on the tail, speckled legs, pale belly, small scales as a bump. Solid parts: 20 claws and a
  forked tongue (bone `Tongue`). 24 bones: Hips, Spine1, Spine2, Neck, Head, Tongue, Tail1-6, front legs Arm /
  ForeArm / Hand, hind legs UpLeg / Leg / Foot. Every body point follows a bone.
  Lessons: first build was 2.0 m and looked small; a scaling slip then shrank the body twice while the bones were
  right. Now the skeleton is scaled and the scale applied to skeleton, body and parts together.
- `lizard_face.py IN.blend OUTDIR` (env `EYE_SCALE` 1.5): two flat projections, one per side of the head, turned 55
  degrees outwards; picture 3520 x 1080 over 1,463 faces. Eyes: open, half, closed, happy, surprised, sleepy_cold
  (heavy lid), forward, back. Eyebrows: neutral, raised, sad, cross. Mouth line along the jaw: smile, flat, sad,
  open. Eyes and eyebrows are drawn 1.5 times larger than life so feelings can be read.
  Blink set `faces/Lizard_face_open/half/closed.png`.
- Files: `Lizard_v2_faced.blend`; pictures `Monitor_lizard_built_here.jpg`, `Monitor_lizard_face_expressions.jpg`.
  NOT approved yet. Still to do: pose test (walk step, basking flat, tongue flick, tail swish).

Eyebrow fix: the eyebrows fall on the top of the head beside the eye, which the first projection left out (faces whose normal was under 0.15 along the projection). The projection now tilts further upwards (0.55) and takes faces down to -0.10.

Eyebrows, final: the real cause was that the eyebrow sat ABOVE the head (the eye is near the top), so there was no skin under it. The sticker's "up" direction now leans in over the top of the head (projection tilt env `TILT` 0.40; 0.80 squashed the eyes and bent the mouth line). 1,554 faces. Eyebrows, round eyes and a clean mouth line all show.

## v3: eye stickers only (11 Dec 2026)

Teacher, on the mouth line: "the mouth is not drawn properly. I think is ok. Dont need sticker for others. Just put the
eyes will do". So the lizard carries EYE stickers only (`PARTS=eyes`, the default; `PARTS=eyes,brows,mouth` brings
the others back). `Lizard_v3_eyes_only.blend`, sheet `Monitor_lizard_eyes_only.jpg`. The eyebrow and mouth pictures
stay in `faces/` but are not used. RULE going forward: the remaining EP4 animals (frogs, fish, mudskipper,
terrapin, hens, goats, insects and so on) get eye stickers only. The otters, the bat and the heron keep the fuller
sets the teacher already approved.

## v4: tongue on its bone, pose test (11 Dec 2026)

Teacher: "(yes bone pls)". The tongue now RESTS drawn back inside the head. The `Tongue` bone slides it out: pose
location Y = `body["tongue_out"]` (0.225 m at size 0.75), any fraction in between for a flick.
`Lizard_v4_eyes_tongue_bone.blend` (eye stickers only) replaces v3.
`lizard_pose_test.py IN_faced.blend OUTDIR`: rest (tongue in), tongue flick, head up, tail swish, walk step
(diagonal legs together, body bending from side to side), flat and cold. Body skin stretched over 1.5 times: 0.0% in
all six. Sheet `Monitor_lizard_pose_tests.jpg`. To fix: in "flat and cold" the feet sink 70 mm into the ground
(the body was lowered without bending the legs).

Teacher (11 Dec 2026): "monitor lizard approved, move on to the tank animals". `Lizard_v4_eyes_tongue_bone.blend` is the approved monitor lizard.
