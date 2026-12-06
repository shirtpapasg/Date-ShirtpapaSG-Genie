# Momo's face stickers (6 Dec 2026)

The model has a blank face (`buddies/blank/Momo_blank_remade.blend`). The face is a flat picture laid on the skin by the
skin coordinates `FaceUV`; nothing is modelled. Any eye state can be combined with any eyebrow state and any mouth state.

- Eyes: 9 states cut from the teacher's eye sheet (`buddies/ref_eyes/momo_eye_sheet_bigger.jpg`).
- Eyebrows (4) and mouths (6): drawn by script in the style of the teacher's reference sheet, from measurements of it.

Placement, in units of D (distance between the eye centres on the reference), agreed with the teacher:
- eye centre 0.572 D from the centre line (from the teacher's blue circles); each eye 0.67 D across (scale 1.0635 of the sheet)
- open-type eyes moved up 0.110 D so that no eye touches a pink cheek: centre 0.158 D above the eye line
- closed and happy eyes moved straight down so their lowest point is 0.035 D above the top of the cheek
- open, half and surprised eyes: placed on the teacher's second set of blue circles: centre 0.545 D from the centre line, 0.067 D above the eye line (read off the teacher's picture, which did not arrive as a file; about +-0.01 D)
- sad, determined, left and right eyes: approved by the teacher where they are (6 Dec 2026), not to be moved
- mouth: stem from 0.44 D, bowls to 0.65 D below the eye line, 0.67 D wide, line 0.047 D thick (the reference's own mouth)
- eyebrows: 0.29 D long, 0.11 D thick, in the model's stripe colour, centred over each eye

Rebuild:
`OPEN_U=0.545 OPEN_V=-0.067 EYE_U=0.572 EYE_V=-0.048 EYE_SCALE=1.0635 python3 -I buddy_face_stick.py Momo buddies/blank/Momo_blank_remade.blend buddies/blank/Momo_blank_remade_face.json buddies/ref_eyes/momo_eye_sheet_bigger.jpg OUTDIR`

Status: the teacher called this version "amazing, so much better" (6 Dec 2026). Not yet used in any scene.

# Pip's face stickers (6 Dec 2026, first version, not yet seen by the teacher)

Blank model: `buddies/blank/Pip_blank_remade.blend` = the teacher's own smoothed Pip with the stored shading cleared.
Frame: centre line midway between the old eye places, D = 215 mm between them. Eyes from `buddies/ref_eyes/pip_eye_sheet.jpg`
at +-0.5 D either side of the nose line, on the eye line, at 0.7 of the sheet size (teacher: 30% smaller). The centre line goes through the pink nose, found by its colour (the old eye marks sat 7 mm to one side). Mouths as Momo's, 0.62 of the size, 0.03 D lower. Eyebrows in dark slate.
Rebuild: `CHEEK=0 BROW_RGB=0.20,0.19,0.27 LINE_RGB=46,42,58 MOUTH_SCALE=0.62 MOUTH_DV=0.03 EYE_U=0.5 EYE_V=0 EYE_SCALE=0.7 python3 -I buddy_face_stick.py Pip buddies/blank/Pip_blank_remade.blend buddies/blank/Pip_blank_remade_face.json buddies/ref_eyes/pip_eye_sheet.jpg OUTDIR`

Pip, teacher's rulings of 6 Dec 2026:
- open-type eyes on the teacher's blue circles: centre 0.436 D either side of the nose line, 0.073 D below the eye line, 0.283 D across (0.51 of the sheet size)
- closed and happy eyes: kept as the teacher approved them ("this is ok"): 0.7 of the sheet size, 0.5 D either side, on the eye line
- eyebrows 50% thinner (BROW_THICK=0.5)
Rebuild: `BROW_THICK=0.5 KEEP_CLOSED=0.7,0.5,0.0 CHEEK=0 BROW_RGB=0.20,0.19,0.27 LINE_RGB=46,42,58 MOUTH_SCALE=0.62 MOUTH_DV=0.03 EYE_U=0.436 EYE_V=0.073 EYE_DIAM=0.283 python3 -I buddy_face_stick.py Pip buddies/blank/Pip_blank_remade.blend buddies/blank/Pip_blank_remade_face.json buddies/ref_eyes/pip_eye_sheet.jpg OUTDIR`

Pip, 6 Dec 2026 (later): the blank model is now the teacher's own reworked file (clean white muzzle, repainted nose, smoothed surface), with the face frame re-measured on it (nose 0.348 D below the eye line).
- eyebrows shortened to the width of the open eye (0.273 D end to end) and centred straight above it (BROW_FIT=1), teacher 6 Dec 2026
Rebuild: `BROW_FIT=1 BROW_THICK=0.5 KEEP_CLOSED=0.7,0.5,0.0 CHEEK=0 BROW_RGB=0.20,0.19,0.27 LINE_RGB=46,42,58 MOUTH_SCALE=0.62 MOUTH_DV=0.03 EYE_U=0.436 EYE_V=0.073 EYE_DIAM=0.283 python3 -I buddy_face_stick.py Pip buddies/blank/Pip_blank_remade.blend buddies/blank/Pip_blank_remade_face.json buddies/ref_eyes/pip_eye_sheet.jpg OUTDIR`
