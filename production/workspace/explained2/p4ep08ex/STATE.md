# P4 EP8 "What Is Matter? Has Mass, Occupies Space | Is Air Matter? | P4 Science": the sixth new-style TheOneApp, Explained episode. STATE (29 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep08_explained_script.md`, re-timed from 0:00.3); the
teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put them live" (later EP15; no review round).
**LIVE: https://youtu.be/pT04zqL8ZQw** (29 Nov 2026; both P4 playlists after LQUOXWfJK9E, position 8; TheOneApp PR #296, entry 8B + its spelling comb: merged, not deployed). Copied from `../p4ep07ex/` (the live 7B, the template; GLITCH's roll-in / roll-off and screen kit from
`../p4ep04ex/`) and changed only here; no shared kit file was changed.

## The episode
3:37.5 (6526 frames, 1920x1080, 30 fps). File in RAM: `/dev/shm/p4ep08ex/p4ep08_ex.mp4` (rebuilt by `rebuild_and_upload.sh` if missing).
61 staged shots, 60 cuts, 2 camera moves (the ZOOM IN! dive into the cup in the tank on the desk, the SHRINK! into the air in the cup).
Scenes: hook (a clear tank of water, a glass cup held upside down and pushed right under by a hand, a dry tissue in its top, the water
stopping just inside the rim, IS THIS CUP EMPTY?, Heart's voice at 0.3 s) + the ONE GLITCH scan gag (he rolls in from the left facing his
way, scans the dry cup on the desk with a green beam, BEEP-BOOP!; readouts on the header and bottom rows only: SCAN COMPLETE, CUP: EMPTY,
CONTENTS: NOTHING; Pip: "it's full of air!"; AIR: NOT DETECTED, RESCANNING..., then he turns and rolls off right, WHIRR!; he never returns)
· welcome · pick (the cup pushed in; 1 GETS WET, 2 FLOATS OUT, 3 STAYS DRY, the card pictures the tissue soaked / floating / dry; the
four-face score bar) + lock-in · picks (Pip 1, Basil 2, Momo 3) · ZOOM IN! (MATTER; HAS MASS + OCCUPIES SPACE; two blocks cannot share one
space, BONK!; WOODEN BLOCK and WATER both MATTER; the cup under water, lit; the water stops near the rim (red trace along the inner
surface); AIR red-traced and lit, AIR OCCUPIES SPACE, the water can't get in) · the ride (inside the air in the cup: the trio stand in a
fold of the dry tissue hanging from the cup's base, the water a wobbly floor far below, the outside all water; AIR takes up this space; the
cup tilts, CREAK!; a bubble of air escapes under the RAISED rim into the water outside, BLOOP!; the water rushes up to take its space,
SPLOOSH!, the tissue gets wet; "Abandon tissue!" (the trio hop); POP! back at the Help Desk) · side by side (a two-pan balance and two
balls; FLAT BALL vs PUMPED BALL; the pumped ball's pan goes down, CLUNK!, a red trace on the tilted beam, Momo at the side; AIR HAS MASS,
AIR IS MATTER; a torch, a book on a little box and its shadow on the wall (torch, book and shadow in one line, the shadow larger);
BOOK: MATTER vs SHADOW / LIGHT: NOT MATTER (red traces); Basil and his own shadow; light on one pan and a book's shadow on the other: the
beam stays level, NO MASS, they take up no space) · the answer (card 3; the cup again, the air red-traced; YOU +1, Momo +1; Pip "So air
isn't nothing. It's matter!"; Basil "I knew something was in there." (oops)) · the words (Momo reads, 4 sentences) · tell someone at
home · the key-word read-along (2 shots) · "Now you know!" + 4 s.
- **No costumes, no guest:** Pip in his goggles (items_options C), Momo and Basil bare (`ITEM_OPT.basil = "none"`, `window.CAP = () => null`).
  Nobody runs (no run paintings used). Basil's shadow in his close-up is his own painting, darkened and blurred under .3 opacity.
- **The art is code** (`ep8art.js`): `cupE8` (a clear tumbler), `tissueWad` (dry / wet), `tankE8` (the tank; the cup upside down with the
  inner water surface just inside the rim, the air polygon above it (lit, red-traced), the tilt, the bubble leaving under the raised rim, a
  hand or a rod across the tank holding it down), `airPocket` (the inside of the cup for the ride: the tissue wad and its hanging fold, the
  glass walls, the water inside clipped to the cup, all water outside; o.view, o.ang, o.rise, o.wet, o.rimY, o.bub), `blockE8`, `glassE8`,
  `balanceE8` (a two-pan school balance, pointer, red trace on the beam), `ballE8` (pumped / flat), `torchE8`, `bookE8`, `tissueCard8`.
- Files: `script.py`, `make_voice.py` (the series recipes; GLITCH's EP4 recipe; + two aligner words: rescanning, tissue's), `s1.js`, `s2.js`,
  `s3.js` (the shot list; `window.THUMB`), `ep8art.js`, `sound_cues.js`, `thumb.js` (-> `thumb_ex.jpg`), `upload_ex.json`,
  `rebuild_and_upload.sh`, `qa/`, `voice_json/`. The identical close lines (c901, h860, h864, u1300, h1304a/o/t, h1305, u1305) were copied
  from EP7's voice folder.

## Checks (qa/)
`shot_rules.txt` ALL RULES PASS on the census and the video: 0 cuts inside a line (all 60 cuts in gaps); 0 faces / bubbles / sound-words
cropped; no near-duplicate cuts (the lowest picture changes are the cuts into and out of the two moves, by design); longest shot 7.83 s
(the read-along card); 2 moves; GLITCH >= 60 px from every buddy and his screen eyes clear in all 111 samples; no frozen pose, no still
raised arm; Basil only from his painted sprites; Pip's goggles whole in every sample. `hold_check.txt`: longest hold 7.0 s, 0 over 10 s
(the first render's longest was 9.25 s). `camera_motion_check.txt`: PASS. `face_cover_scan.txt`: no face covered. `finish.txt`: 217.5 s,
-16.1 LUFS, true peak -3.8 dBTP, 0 decode errors, 6526 frames. `apply_chapters.py --only pT04zqL8ZQw`: nothing to change (the chapters are
in the description). The first render failed the near-duplicate test on the video four times (MATTER -> the definition, 20 %; the water
level -> AIR, 7 %; the air fill -> the tilt, 33 %; the torch -> BOOK/SHADOW, 3 %): the definition now on a pale green board, AIR closer
and lower with a warm light, the tilt closer with a cooler light, BOOK/SHADOW closer (x1.3) with a cool light. Second render: every check passes.
Visual review: stills every 2 s before the render (109 frames), then a contact sheet every 2 s of the video and the cut sheets
(`../qa/stage_cut_sheet.py`). Fixed on the way: the hook (the cup small under a big hand: now close and big, the title at the left); the
bump (the second block now takes the space and pushes the first aside); the air pocket (white tissue on white air: the air now pale blue
with shimmer lines, the tissue outlined; the water inside clipped to the cup, the outside all water); the escaping bubble (it came out
under the LOWER rim and floated in air: now under the raised rim, into the water outside, with the inner water level at that rim); the
flat ball (read as bread: now a dented, low dome with the same seams); the torch scene (the shadow not in line with the torch and the
book: now torch, book and shadow in one line, the shadow larger); the "no mass" pans (a shadow with no light: now the torch lights both
pans and a book on a clamp stand shades the left one); the balance wide (Basil missing, then Pip and Basil overlapping); then from the
shot rules: GLITCH's first sample half in frame (he now starts fully off screen), CREAK! and CLUNK! at the frame edge, Basil at the frame
edge, Pip's ears near the top in two close-ups; from the face-cover scan: CREAK! over Basil's face (moved to the water).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
-> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh`.

## Result
Uploaded 29 Nov 2026 as pT04zqL8ZQw (public, Made for Kids, thumbnail set, both P4 playlists at position 8 after EP7 Explained). The old
no. 8 P-pFh1Ywo6o stays live. TheOneApp PR #296 (8B + the comb: matter, mass, volume, balance, gas, shadow, pairs with Heart clips
already; the moment at 2:17 is worded "A book, its shadow and the light: which is matter?" for the positive-words test) merged; npm test
643 pass, 3 fail (208, 634, 637, as main).
- **App comb note:** the episode's own key words "occupies space" and "air" (in a matter sentence) have no Heart clip yet, so the comb uses
  the nearest existing pairs: worth adding when Heart's clips can be made.
