# P4 EP6 "Digestion Part 1: Mouth, Gullet and Stomach | Where Does Digestion Begin? | P4 Science": the fourth new-style TheOneApp, Explained episode. STATE (29 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep06_explained_script.md`, re-timed from 0:00.3); the
teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put them live" (later EP15; no review round).
**LIVE: (filled in at upload)**. Copied from `../p4ep05ex/` (the live 5B, the template) and changed only here; no shared kit file was
changed (the score bar's smaller bump stays a local copy in `s1.js`).

## The episode
4:09.6 (1920x1080, 30 fps). File in RAM: `/dev/shm/p4ep06ex/p4ep06_ex.mp4` (rebuilt by `rebuild_and_upload.sh` if missing).
65 staged shots, 64 cuts, 2 camera moves (the ZOOM IN! dive into the model's mouth, the shrink onto a bite of chicken rice). Scenes: hook (a
spoonful of chicken rice flying at the see-through side view of a child, a glowing ? over the food path, WHERE DOES DIGESTION BEGIN?,
Heart's voice at 0.3 s) + the quick trio beat (no GLITCH: Momo hugs her plate of chicken rice, "Can I eat while we learn?"; Pip "only if
you chew well!", CHOMP!) · welcome · pick (1 STOMACH, 2 GULLET, 3 MOUTH; the card pictures are the side view itself; the four-face score bar)
+ lock-in · picks (Momo 1, Pip 2, Basil 3) · ZOOM IN! (DIGESTION and a grain of rice; a big piece breaks down (CRUNCH!) into simpler
substances that slip through the blood vessel's wall; a whole piece bounces off (BONK!); TEETH (red trace; the piece cut and ground into
smaller pieces, CHOMP!); SALIVA (a digestive juice; the pieces soften and shine); DIGESTION BEGINS IN THE MOUTH; TONGUE (mixes the food
with saliva, rolls it into a ball)) · the ride on a bite (inside the mouth: the tongue rolls the bite back, GULP!; the GULLET tunnel, a
squeezing ring just behind the bite, SQUEEZE!; no digestion there; the STOMACH: SPLOOSH!, CHURN!, clear digestive juices, the bite breaks
into smaller bits; STOMACH red trace; POP! back) · side by side (the neck: two tubes; GULLET vs WINDPIPE with red traces and labels, food
down one, air down the other; a crumb heading for the windpipe, UH-OH!, "✗ food in the windpipe"; one big cube (24 outside squares) vs 8
small cubes (48), CHOP!; the juices coat every small cube) · the answer (card 3; card 1 DIGESTION CONTINUES, card 2 NO DIGESTION; YOU +1,
Basil +1; Momo chews, MUNCH!) · the words (Pip reads, 5 sentences) · tell someone at home · the key-word read-along (2 shots) ·
"Now you know!" + 4 s.
- **No costumes, no GLITCH, no guest:** Pip in his goggles (items_options C), Momo and Basil bare (`ITEM_OPT.basil = "none"`,
  `window.CAP = () => null`). Nobody runs (no run paintings used).
- **The see-through side view is code art** (`ep6art.js` `sideE6`: an outline diagram facing right, one plain eye, never a buddy; the
  mouth with the teeth, the tongue and clear saliva; the throat; then TWO SEPARATE TUBES side by side, never overlapped: the windpipe in
  front (pale blue-grey with rings, named only as "the tube for air", forking out of frame) and the gullet behind it (salmon) running down
  to the J-shaped stomach; a faded stub below the stomach (next time). Organs pink / red / salmon; saliva and juices clear with a faint
  blue edge, never green; never purple). Also `spoonE6`, `plateE6` (rice, sliced chicken, cucumber, chilli dip), `bolusE6`, `biteE6`
  (a bite of rice with the trio sitting in it), `mouthRoom`, `gulletTube`, `stomachRoom`, `bloodWall`, `cubeE6` / `cubes8`, `partPic`.
- Files: `script.py` (Heart's "That's next time's ride! POP!" laid as two lines r112 / r113, the same words, so POP! is its own shot after
  a gap), `make_voice.py` (the series recipes; + aligner words forty-eight, windpipe), `s1.js`, `s2.js`, `s3.js` (the shot list;
  `window.THUMB`), `ep6art.js`, `sound_cues.js`, `thumb.js` (-> `thumb_ex.jpg`), `upload_ex.json`, `rebuild_and_upload.sh`, `qa/`,
  `voice_json/`.

## Checks (qa/)
(filled in after the render)

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
-> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh`.
