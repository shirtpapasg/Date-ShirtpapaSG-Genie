# First movements for the newer EP4 animals (11 Dec 2026, no credits)

Teacher: "otters and heron approved, move on to the newer animals". `animal_actions.py NAME IN.blend OUT.blend
[PROOF_DIR]` stores named looping actions on each animal's skeleton (facts in `rig["actions"]`). Walkers have PLANTED
FEET: each foot's place moves straight back at the travelling speed while it is on the ground; a two-bone leg is bent
to it, a one-piece leg (the hen's) is slid along its length. The stride starts at 0.5 to 0.8 of the measured reach and
is shortened by the tool until every planted foot is within 1 mm of its place. Insects walk on alternating sets of
three legs, the spider on alternating sets of four. Swimmers, fliers and the snake use travelling waves.

Files: `sized/NAME_sized_actions.blend`, each at its approved size (root scale in the table). Proof sheet
`Newer_animals_first_actions.jpg` (two moments of each action). A scene blinks by swapping the eye picture.

| Animal | Action | Frames | Seconds | Longest still run | Planted feet off (mm) | Speed at approved size (m/s) | Travel per cycle at approved size (mm) | Size factor | In the file |
|---|---|---|---|---|---|---|---|---|---|
| Ant | Ant_Walk | 12 | 0.5 | 0 | 0.0 | 0.276 | 138 | 0.22220000624656677 | True |
| Bat | Bat_Flap | 14 | 0.58 | 0 |  |  |  | 0.5 | True |
| Bee | Bee_Fly | 4 | 0.17 | 0 |  |  |  | 0.22220000624656677 | True |
| Beetle | Beetle_Walk | 16 | 0.67 | 0 | 0.0 | 0.085 | 56 | 0.33329999446868896 | True |
| Butterfly | Butterfly_Flutter | 12 | 0.5 | 0 |  |  |  | 0.33329999446868896 | True |
| Crocodile | Crocodile_Walk | 32 | 1.33 | 0 | 0.0 | 0.091 | 122 | 0.9277999997138977 | True |
| Dragonfly | Dragonfly_Hover | 4 | 0.17 | 0 |  |  |  | 0.33329999446868896 | True |
| Fish | Fish_Swim | 20 | 0.83 | 0 |  |  |  | 0.5 | True |
| Frog | Frog_Hop | 30 | 1.25 | 3 |  |  |  | 0.75 | True |
| Goat | Goat_Walk | 24 | 1.0 | 0 | 0.0 | 0.544 | 544 | 1.0 | True |
| Hen | Hen_Walk | 16 | 0.67 | 0 | 0.0 | 0.251 | 167 | 0.75 | True |
| Hen | Hen_Peck | 36 | 1.5 | 0 |  |  |  | 0.75 | True |
| Lizard | Lizard_Walk | 28 | 1.17 | 0 | 0.0 | 0.21 | 245 | 0.666700005531311 | True |
| Mudskipper | Mudskipper_Skip | 24 | 1.0 | 0 |  |  |  | 0.5 | True |
| Pangolin | Pangolin_Walk | 28 | 1.17 | 0 | 0.0 | 0.047 | 55 | 0.666700005531311 | True |
| Pangolin | Pangolin_Curl | 72 | 3.0 | 0 |  |  |  | 0.666700005531311 | True |
| SeaStar | SeaStar_Crawl | 60 | 2.5 | 0 |  |  |  | 0.5 | True |
| Snake | Snake_Slither | 36 | 1.5 | 0 |  |  |  | 0.6575000286102295 | True |
| Spider | Spider_Walk | 16 | 0.67 | 0 | 0.0 | 0.088 | 59 | 0.33329999446868896 | True |
| Terrapin | Terrapin_Walk | 40 | 1.67 | 0 | 0.0 | 0.011 | 20 | 0.5 | True |
Faults fixed: six walks were 3 to 25 mm off their places at first (body sway used up the reach); the hen's peck first
bent her head BACKWARDS over her back (sign), now down to the ground. Faults left: the terrapin, pangolin and crocodile
take very short steps (27, 54 and 85 mm at full size); the bee's legs hang in flight; the bat's wing folds are rough;
one or two actions each only; no travel is baked in (move the root by the speed in the table).
Waiting for the teacher's verdict.

Teacher (11 Dec 2026): "first actions approved, make the moving clips". The 20 actions in `sized/` are APPROVED.

## Moving check clips (11 Dec 2026)

Four clips made with `../buddies/game/game_move_clip.py` in `SINGLE_FILE=1` mode from the sized files (the tool now
reads each action's speed from `rig["actions"]`, takes a depth per character as a 7th spec field, and has
`CAM_MARGIN`, `CAM_Z`, `TGT_Z`, `TILES`). Each: 96 of 96 frames, 4.0 s, 960x540 at 24, no frozen stretch, every animal
blinks (frames 30 to 33 and 78 to 81). Sheet `Animals_moving_frames.jpg`.
- Farm: goat walk (0.54 m/s), hen walk (0.25 m/s), second hen pecking on the spot.
- Tank: frog hop, fish swim, mudskipper skip (all on the spot), terrapin walk (0.01 m/s).
- Six legs against eight: ant (0.28 m/s), beetle (0.08), spider (0.09) walking.
- Fliers: bee, butterfly, dragonfly hovering.
First staging was poor (the goat walked on to the hens, the frog's legs left the frame, the ant covered the beetle);
re-staged with the faster animal in front and wider views. A second copy of a file is needed to load the same animal
twice (the hen): the tool finds an action only on its first load.
Sent to the teacher; waiting for her verdict.

Teacher (11 Dec 2026): "clips approved, make the fifth clip". The four moving clips are APPROVED.

Fifth clip, made as two (11 Dec 2026): `reptiles` (crocodile walk 0.09 m/s, monitor lizard walk 0.21 m/s, snake
slither at a NOMINAL 0.12 m/s: 0.49 m per 36-frame loop, an estimate, since a snake has no feet to measure from; each
in its own depth lane) and `others` (pangolin walk 0.05 m/s, a second pangolin curling, sea star crawl, fruit bat flap
0.5 m up). Each 96 of 96 frames, 4.0 s, no frozen stretch, all blink (the lizard's blink pictures
`../lizard/faces/Lizard_face_*.png` are its own eye pictures). Sheet `Animals_moving_frames_2.jpg`.
Faults: the walking pangolin's tail is cut by the left edge of the frame; the bat's pitch was tested both ways
(`BAT_PITCH` +60 head forward, legs trailing = right; -60 sits back = wrong), so +60 stays.
