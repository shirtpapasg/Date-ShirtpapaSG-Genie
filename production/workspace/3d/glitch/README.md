# GLITCH in 3D (little GLITCH v0.3, Adventure Season 1)

**Approved by the teacher (5 Dec 2026: "ok on the overall design", faces "approved"): `GLITCH_3D_v3.blend`** (`glitch_build.py`).
Sizes come from the published drawing code (`adv_s1ep02/glitch3.js`, the code stand-in used in the published episodes; images in
`ep2/ref/glitch/`): round white shell, dark screen with pale frame, green band dipping at the front, "v0.3" sticker, ear pods,
antenna with a glowing bulb, tube arms with ball hands, one ball wheel.

- Skeleton `RIG`: body, antenna, wheel, arm.L/R, forearm.L/R, hand.L/R. Scale a forearm bone along Y to stretch the tube arm
  (the hand keeps its size), as in the "up" pose.
- Screen face: `glitch_face.py`, the same nine faces as the published episode (happy, talk, oops, proud, curious, sad,
  surprised, think, sleepy), mouth m 0..2 for lip-sync, blink b, a readout above the eyes ('?', '!', '...'), and the update
  flicker. In a scene: `import glitch_face; glitch_face.set_face("curious", m=1, b=0, head="?")` each frame.
  "sleepy" had no drawing of its own in the show's code; its half-closed eyes were added here.
- The published show puts a corner tag on every frame with this GLITCH ("stand-in until the paintings arrive"); keep it.

Old: `glitch_glb.py`, `glitch_v1_turnaround.png` (first simple model), `GLITCH_3D_v2.*` (before the face and exact sizes).
