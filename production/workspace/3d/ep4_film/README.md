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
