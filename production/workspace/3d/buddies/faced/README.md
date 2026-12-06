# Momo's face stickers (6 Dec 2026)

The model has a blank face (`buddies/blank/Momo_blank_remade.blend`). The face is a flat picture laid on the skin by the
skin coordinates `FaceUV`; nothing is modelled. Any eye state can be combined with any eyebrow state and any mouth state.

- Eyes: 9 states cut from the teacher's eye sheet (`buddies/ref_eyes/momo_eye_sheet_bigger.jpg`).
- Eyebrows (4) and mouths (6): drawn by script in the style of the teacher's reference sheet, from measurements of it.

Placement, in units of D (distance between the eye centres on the reference), agreed with the teacher:
- eye centre 0.572 D from the centre line (from the teacher's blue circles); each eye 0.67 D across (scale 1.0635 of the sheet)
- open-type eyes moved up 0.110 D so that no eye touches a pink cheek: centre 0.158 D above the eye line
- closed and happy eyes moved straight down so their lowest point is 0.035 D above the top of the cheek
- open, half and surprised eyes each lowered straight down (0.129, 0.133 and 0.105 D) until they sit just above the cheeks (gap 0.02 D)
- sad, determined, left and right eyes: approved by the teacher where they are (6 Dec 2026), not to be moved
- mouth: stem from 0.44 D, bowls to 0.65 D below the eye line, 0.67 D wide, line 0.047 D thick (the reference's own mouth)
- eyebrows: 0.29 D long, 0.11 D thick, in the model's stripe colour, centred over each eye

Rebuild:
`EYE_U=0.572 EYE_V=-0.048 EYE_SCALE=1.0635 python3 -I buddy_face_stick.py Momo buddies/blank/Momo_blank_remade.blend buddies/blank/Momo_blank_remade_face.json buddies/ref_eyes/momo_eye_sheet_bigger.jpg OUTDIR`

Status: the teacher called this version "amazing, so much better" (6 Dec 2026). Not yet used in any scene.
