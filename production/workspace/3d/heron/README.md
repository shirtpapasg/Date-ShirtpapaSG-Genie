# Grey heron: TEST built here, no credits (11 Dec 2026)

For Adventure S1 EP4 (the ride on a heron's wing). Teacher: "yes, build the free test heron".
`heron_build.py OUT.blend OUTDIR [PIP.blend]`, env `WINGS=1` for open wings (each a panel pair and a fan of 10
separate flight feathers, the outer 5 black). Body 8,337 points, 1,848 mm tall (Pip 1,760 mm), 28 separate parts
(52 with open wings). Plumage painted per point (colour attribute `Plumage`): grey body, white head and neck,
darker folded wings, black eye stripe and wing tips. Beak in two halves so it can open later. Solid eyes for now.
NO skeleton, NOT approved. First try was too pale with a small head; values were darkened (painted colours show
lighter than the numbers suggest) and the head and eyes enlarged.
Known weak points: plain smooth surface with no feather texture on the body; thin when seen from the front; legs
are straight tubes; the open wings are flat.
Pictures: `Heron_test_built_here.jpg`, `Heron_test_wings_open.jpg`, `Heron_test_beside_Pip.jpg`.

## v2: approved, faceless with sticker eyes and eyebrows, skeleton (11 Dec 2026, no credits)

Teacher: "the heron looks amazing! use the free one. Remember to be faceless and use stickers to show expressions".
- `heron_build.py OUT.blend OUTDIR [PIP.blend]` (env `FACELESS` 1, `WINGS` 1, `SHOW_WINGS` 0): 20 bones (Hips, Chest,
  Tail, Neck1-5, Head, Jaw, UpLeg / Leg / Foot and Wing1 / Wing2 each side). Body skin: automatic weights on Hips,
  Chest, Tail, Neck1-5, Head (0 points without a bone). `Heron_Parts` (beak halves, crest, legs, toes) and
  `Heron_Wings` (open wings; hidden when folded) are rigid parts, each on one bone. Lower beak on `Jaw`
  (turn about world X, positive opens).
- `heron_face.py IN.blend OUTDIR`: a heron's eyes are on the sides of its head, so each side has its own flat
  projection turned 40 degrees outwards and uses one half of the 1920 x 1200 sticker picture (507 faces). Eyes: open,
  half, closed, happy, surprised, frightened, forward, back. Eyebrows: neutral, raised, sad, cross. No mouth
  stickers: the beak opens instead. Blink set `faces/Heron_face_open/half/closed.png`.
- Files: `Heron_v2_faced.blend`; sheet `Heron_face_expressions.jpg`.
- Still to do: pose and wing tests with the skeleton, the wing-ride actions for EP4, a large wing section with
  feathers for the close-up ride.

Teacher (11 Dec 2026) on the faceless heron with sticker eyes: "heron approved". `Heron_v2_faced.blend` is the approved heron.

Teacher on the heron's plain style (11 Dec 2026): "(no issues. this is fine)".
Pose test `heron_pose_test.py IN_faced.blend OUTDIR`: stand, look down, neck tall calling (beak open), head turn, step, wings up, wings down, glide: body skin stretched over 1.5 times 0.0% in all eight. Sheet `Heron_pose_tests.jpg`. To improve: "look down" tips the head too far (beak points straight down); in "step" the lifted leg hides behind the other from this angle.

## EP4 wing ride (11 Dec 2026, no credits). Teacher: "yes, carry on with the heron's wing ride"

- `heron_storm_flight.py IN_faced.blend FACES_DIR OUTDIR` (env `ONLY`): 96 frames at 24. One wing beat per second
  (inner wing +/-34 degrees, outer wing following 0.9 radians later), body level (Hips pitched 52 degrees, wings
  turned back level), neck drawn back, legs trailing; 170 rain streaks, drifting clouds, a lightning flash at
  frames 60 to 63, blink at 40 to 43.
- `heron_wing_closeup.py OUT.blend OUTDIR PIP.blend MOMO.blend BASIL.blend`: the wing at the size the shrunk buddies
  see it. 8 flight feathers 3.4 m long with a pale shaft and fine vane lines, 10 coverts 1.5 m, 11 small coverts
  1.0 m, 34 down tufts (16 soft strands each) on the wing skin. The buddies' models are placed on the coverts,
  unposed, only to show the scale. Stills only: `Heron_wing_closeup_set.jpg`. The .blend is not committed (it links
  nothing and can be rebuilt by the script).
- To improve: pose the buddies (they stand in their T-pose), thicker and more numerous down tufts, closed shaft ends.

Storm flight check (11 Dec 2026): 96 of 96 frames, 4.0 s, 960x540 at 24 (movement check only), no frozen stretch (0.5 s test). Sheet `Heron_storm_flight_frames.jpg`. To improve: in flight the neck is tucked so far that the bird reads more like a gull than a long-necked heron; the clouds are flat grey pebbles; the yellow legs show under the body instead of trailing straight behind. Not yet approved.

Storm flight v2 (11 Dec 2026, teacher: "yes, fix the flight"): neck folded in a clear S with the head held forward (herons do fly with the neck folded, unlike storks and cranes), legs trailing straight behind (UpLeg 34, Leg 4, Foot 62 degrees), clouds built as heaps of 7 puffs. 96 of 96 frames, 4.0 s, no frozen stretch. Sheet `Heron_storm_flight_frames_v2.jpg`.

## Named actions at the approved size (11 Dec 2026; teacher: "walks approved, move on to the otters and heron")

`heron_actions.py IN_faced.blend OUT.blend` stores three looping actions on the skeleton (same pose rules as the
approved storm flight), so a scene or a game can play them at any size:

| Action | Frames | Wing tip travel (full size) | Longest still run |
|---|---|---|---|
| Heron_Flap | 24 (1.0 s) | 1,229 mm | 0 frames |
| Heron_Glide | 48 (2.0 s) | 268 mm | 0 frames |
| Heron_Stand | 48 (2.0 s) | 12 mm (wings folded) | 0 frames |

Show the `Heron_Wings` object for Flap and Glide, hide it for Stand (facts in `rig["actions"]`).
Files: `Heron_v3_actions.blend` (full size), `Heron_v4_two_thirds_size_actions.blend` (root scale 0.667: 1,229 mm
tall, wingspan 2,211 mm; all three actions present). `Heron_v3_two_thirds_size.blend` has no actions and is superseded.
A solo sky shot does not change with size, so the approved storm-flight clip stands; not re-rendered.
Not yet shown to the teacher as pictures: glide and stand.

Proof pictures of the three actions played from the sized file: `heron_actions_proof.py IN.blend OUTDIR`, sheet `Heron_actions_at_size.jpg`. Sent to the teacher; waiting for her verdict.

Teacher (11 Dec 2026): "otters and heron approved". Heron_Flap, Heron_Glide and Heron_Stand are APPROVED.
