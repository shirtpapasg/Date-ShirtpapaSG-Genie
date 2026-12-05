# Final pet buddy models (2026-12-04)

The models used in the scenes. Copies of `V2/Pip_V2.blend`, `V2/Momo_V2.blend` and `Basil_3D_rig.blend`.

- `Pip.blend`, `Momo.blend`: the teacher-smoothed bodies with two-joint arms (bones `arm.L/R` = shoulder, `hand.L/R` = elbow), tail from the centre back, moving mouth and eyebrows. Legs are part of the body, so they hop.
- `Basil.blend`: one-piece model with a skeleton (arms, hands, legs, tail), moving jaw, tail from the centre back. He walks.
- `*_views.png`: front, three-quarter, side and back of each.

## Eyes (5 Dec 2026)
Each buddy has an `Eyes` piece on the head, made by `buddy_eyes.py` from the teacher's eye sheets (`buddies/ref_eyes/`).
Nine states: open (the painted eyes), half, closed, happy, surprised, sad, determined, left, right. The pictures are in
`<Name>_eyes_atlas.png`; in a scene call `buddy_face.set_eyes('Pip', 'happy')` or `set_eyes('Pip', 'open', blink=1)` each frame.
