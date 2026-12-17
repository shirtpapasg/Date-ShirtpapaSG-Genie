# Tank animals: built here, no credits (11 Dec 2026)

For Adventure S1 EP4 (the water tanks and the sorting of fish, amphibians and reptiles).
Teacher: "monitor lizard approved, move on to the tank animals". Rule from the teacher: eye stickers only.
- `shapekit.py`: shared tools (join ellipsoids into one skin, paint per point, rigid parts, skeleton with automatic
  weights, eye stickers). Each eye is projected along the skin's own outward direction at its spot, so one method
  serves eyes on the front, the side or the top of a head. Eye states: open, half, closed, happy, surprised.
- `tank_animals.py OUTDIR [names]` builds all five; `tank_lineup.py DIR PIP.blend OUT.png` lines them up beside Pip.

| Animal | Size (mm) | Bones | Notes |
|---|---|---|---|
| Frog | 737 x 648 x 442 high | 15 | bulging eyes on top, long folded hind legs with webbed feet, dark spots, pale belly |
| Fish | 987 long, 397 high | 7 | silver with a dark back, the gill cover edge painted red-brown, tail / dorsal / pectoral fins as rigid parts |
| Mudskipper | 1,096 long | 10 | eyes close together on top of the head, strong front fins it walks on, sail fin, blue speckles |
| Terrapin | 1,241 long, 895 wide | 12 | shell plates painted, yellow stripes on skin, a red patch behind each eye, yellow underside |
| Sea star | 879 across | 11 | five arms with two bones each, orange with paler rings |

Every body point follows a bone in all five. Files `*_v1_eyes.blend`, blink pictures in `faces/`
(`NAME_face_open/half/closed.png`). Sheets `Tank_animals_built_here.jpg`, `Tank_animals_beside_Pip.jpg`.
NOT approved yet. Science notes for the teacher: a real sea star has no eyes like these (only a tiny eyespot at the
tip of each arm), the eyes here are a cartoon choice; the fish is a general farm fish, not one named kind.

Teacher (11 Dec 2026): "tank animals approved, move on to the hens and goats (they are amazing!)". All five `*_v1_eyes.blend` are approved; the sea star keeps its cartoon eyes.
