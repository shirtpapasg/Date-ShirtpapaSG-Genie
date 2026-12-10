# The three pet buddies, ready to use (10 Dec 2026)

Teacher, 10 Dec 2026: "can start using the pet buddies already". These are the current models. Use these and nothing older.

| Buddy | Working file (Blender, face as stickers) | Game file (GLB, face baked into the skin picture) |
|---|---|---|
| Pip | `../Pip_game_v6_faced.blend` | `Pip_game_ready.glb` |
| Momo | `../Momo_game_v12.blend` | `Momo_game_ready.glb` |
| Basil | `../Basil_game_v5_jaw_faced.blend` | `Basil_game_ready.glb` |

- Each GLB was re-opened after export and rendered (`Pet_buddies_game_files_proof.jpg`); all three in one scene from the
  working files: `Pet_buddies_together.jpg` (`../game_lineup.py`).
- Game files are made with `../game_bake_glb.py IN.blend OUT.glb`: parts coloured by a picture are baked (skin plus the
  eye and mouth stickers showing in the file); plain parts (tail tube, spikes, mouth inside) are exported as they are.
  One face is baked in (open eyes; Momo also her smile). Changing expression in a game needs either more baked pictures
  or the sticker pictures swapped by the game; not built yet.
- Skeletons: 24 standard bones each, plus Tail1..Tail4 on Pip and Momo and Jaw on Basil. Basil's tail has no bones yet.
  All three are 1.70 to 1.76 units tall; their sizes relative to each other have not been set by the teacher.
- Known open points: Pip has no mouth yet and his colours look paler than the other two; Momo's pupil position (needs her
  eyes redrawn, awaiting OK); Basil: green trace on the lower lip, pupil 0.233 against 0.196 inward, no pink cheeks.
- Not yet done with them: ready-made actions (Higgsfield, 8 credits each, needs the teacher's OK), a walk-around game
  test, the EP2 cold open re-render with these models.

## Actions

- `Casual_Walk_action.blend`: Higgsfield action library id 30 "Casual_Walk", made from Momo's own body with `3d_rigging`
  (8 credits, 10 Dec 2026, job `2a8fda8f-1b4e-44f6-8441-5002288f2916`). The file holds only the action. The service's
  skeleton has the same 24 bone names as the buddies' and rest directions within 4 degrees, so the action goes straight
  onto a buddy's own skeleton: `../game_apply_action.py BUDDY.blend Casual_Walk_action.blend OUT.blend [tail sway degrees]`.
  Measured on Momo: frames 1 to 101 at 24 per second (4.17 s), on the spot, about seven steps, hips bob 16 mm, lowest
  point within 15 mm of the ground, first and last pose differ by under 6 mm. Importing the service's GLB directly into
  a full buddy file crashed Blender (exit 139); import it in an empty file, keep the action, then append it.
  The teacher has not yet seen the walk.
