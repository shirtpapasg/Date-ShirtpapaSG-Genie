# Uncle Lim in 3D

**Approved by the teacher (5 Dec 2026, "this is fine", head size kept): `UncleLim_3D_v6.blend`** (`lim_build.py`; v5 = the approved v4 look plus knees (bones `shin.L/R`) and four fingers on each hand), built fresh from clean shapes after the
teacher's paintings in `ep2/ref/lim/`: helmet, chin strap, round glasses, checked shirt, olive trousers, brown shoes, iced kopi.
63 separate pieces ride on a skeleton `RIG` (hips, spine, head, arm.L/R, forearm.L/R, leg.L/R, shin.L/R); `Mouth` has an `Open` key.
1 unit tall, faces -Y. Use this model for Uncle Lim in 3D scenes.

Not used (kept for reference): `UncleLim_base.*` (the teacher's realistic base model; its skin is split into patches, so
sculpting tears it), `UncleLim_style_v1/v2` (`lim_style.py`), `UncleLim_teacher_edit1.blend` (the teacher's sculpt of v2),
`UncleLim_style_v3` (that sculpt rebuilt as one closed skin, `lim_repair.py`).

His bicycle: `props/LimBike_v1.blend` (`props/bike_build.py`). `props/lim_ride_test.py` has `ride_pose(phase)`, which seats him, puts his hands on the grips and his feet on the pedals for any crank position.

Eyes (v6): `lim_face.py`, nine states after the teacher's eye sheet (`ref/lim_eye_sheet.jpg`): open, half, closed, happy, surprised, sad, determined, left, right, plus blink. In a scene: `import lim_face; lim_face.set_eyes("sad", blink=0)` each frame. The sheet's white eyes with pupils replace the earlier dot eyes.
