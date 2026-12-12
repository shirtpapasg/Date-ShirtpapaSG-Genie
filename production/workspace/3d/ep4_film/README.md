# Adventure S1 EP4 "The Monster in the Flood": FIRST CUT (overnight build, 12 Dec 2026)

Teacher: "do not need to ask for approval for this episode anymore. go ahead and built, then render. I want to see it
ready in the morning 8am". Told to her: by 8 a.m. this is a first cut, not the finished 1920x1080 at 60.

- `ep4_script_rows.py` + `ep4_script_head.md`: the approved script v3 as data (116 rows, 9:46).
- `ep4_film.py OUTDIR [first last]` (env FPS=6, SAMPLES=12, TEST=1 for one picture per shot): builds one night world
  with six places (FARM, REEDS, SKY, MOUND with its BANK, ROOTS, CUT), loads the 19 cast members at their approved
  sizes and the props from `../ep4_props/`, and renders every script row as one shot. Limited animation: breathing,
  blinks, speaker bounce, stored actions at true speed, slow camera push, new rain every picture. Resumable.
- Not in this cut: voices, talking mouths, 60 pictures a second, full 1920x1080 sharpness, hand-set acting.
- Needs the planted-walk buddy files in /home/user/render_scratch/move (made by `game_planted_walk.py` then
  `game_resize.py ... 0.5`); env MOVE points elsewhere.

## First cut delivered (12 Dec 2026, 4:57 a.m. SGT)

Rendered in three bounded runs (shots 0 to 54, 55 to 87, 88 to 115) because of the 2-hour limit on a background run.
3,474 rendered pictures plus 42 card pictures = 3,516, none missing. Measured: 1920x1080, 60 fps, 35,160 frames,
586.0 s (9:46), no frozen stretch of 1.5 s or longer. Silent. The mp4 (424 MB) is not committed.
Below standard, and said so to the teacher: 6 pictures a second, 960x540 enlarged, no voices, no talking mouths.

## Second cut: talking mouths and gestures (12 Dec 2026)

Teacher on the first cut: "what's missing in the videos are mouth movement during conversations and GESTURES!";
"the characters are standing still and head bouncing instead of mouth moving while talking, and hands not moving";
mouths should move "like how you animate mouth movement in the 2D TheOneApp explained videos".
- `make_talk_faces.py` writes `faces/NAME_EYE_MOUTH.png` (3 eye states x 3 mouth states) for Pip, Momo, GLITCH,
  Uncle Lim and the three people. Basil talks with his jaw bone. The Salesman's face is in shadow (gestures only).
- `ep4_film.py`: the speaker's mouth cycles with the letters of the line; the speaker gestures (talk, both hands,
  point, arms up, shrug; chosen from the line, or `g=` on a shot); head nods; listeners turn their heads to the
  speaker. The old speaking bounce is removed. Close-ups are a little wider so hands are in frame.
- Rendered into `/home/user/render_scratch/film/frames2` in six bounded ranges, two at a time.
