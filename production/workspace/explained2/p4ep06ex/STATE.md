# P4 EP6 "Digestion Part 1: Mouth, Gullet and Stomach | Where Does Digestion Begin? | P4 Science": the fourth new-style TheOneApp, Explained episode. STATE (29 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep06_explained_script.md`, re-timed from 0:00.3); the
teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put them live" (later EP15; no review round).
**LIVE: https://youtu.be/pml6jyfGV2M** (29 Nov 2026; both P4 playlists after 5mfLjtlkhx4, position 6; TheOneApp PR #294, entry 6B: opened, its merge was refused by the session's permission check, so it waits for the teacher or a later session to merge). Copied from `../p4ep05ex/` (the live 5B, the template) and changed only here; no shared kit file was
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
`shot_rules.txt` ALL RULES PASS on the census and the video: 0 cuts inside a line (all 64 cuts in gaps); 0 faces / bubbles / sound-words
cropped; no near-duplicate cuts (the first render had seven: the MED on the bite vs the mouth room, four stomach shots in a row, the big
cube vs the cut, the score wide vs Momo's close-up; restaged: a dark wash on the on-the-bite mediums, the CHURN! shot as a top-down
whirlpool, the breaking bite at eye level with the juices high, the cube cut on a purple field, Momo's close-up on the day stage);
longest shot 8.59 s; 2 moves; no frozen pose, no still raised arm; Basil only from his painted sprites; Pip's goggles whole in every
sample. `hold_check.txt`: longest hold 7.25 s, 0 over 10 s (the first render had a 17 s hold in the stomach, fixed by the restaging
above). `camera_motion_check.txt`: PASS. `face_cover_scan.txt`: no face covered (the riders on the bite were spread out after the first
scan found faces overlapping; SHRINK! moved off Basil). `finish.txt`: 249.6 s, -16.0 LUFS, true peak -3.8 dBTP, 0 decode errors, 7489
frames. `apply_chapters.py --only pml6jyfGV2M`: nothing to change (the chapters are in the description).
Visual review: stills every 2 s before each render, then a contact sheet every 2 s of the video and the six cut sheets
(`../qa/stage_cut_sheet.py`). Fixed on the way: the mouth (the teeth hung outside the cavity, a boxy throat, a saliva film floating over
the tongue), the plate and then the spoon on the desk in front of Pip's / Basil's face, the empty first seconds of the cube shot, an 8-cube
stack where one cube hid behind another (now a clean exploded stack and a flat 4 x 2 row), pale rice bits, a small "digestion begins"
shot, the crumb into the windpipe too small, UH-OH! / SQUEEZE! / SPLOOSH! at the frame edge, Basil's cheer held 1.6 s, Pip's close-up
ears at the top edge, a 0.39 s gap cut before POP! (r112's pause lengthened).
- **App comb note:** the 6B comb reuses no. 6's pairs (clips exist); no. 6's saliva sentence says "contains digestive juices" (saliva IS a
  digestive juice): worth rewording when Heart's clips can be made.

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
-> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh`.

## 60 fps re-render + the "Now you know!" mouth fix (4 Dec 2026)
The teacher, 3 Dec: "all should be render at 60fps"; today's qa/shot_rules.py (the 3 Dec rule "a buddy never speaks without a moving mouth")
failed the census on the chant u1305 (the trio in their cheer paintings, 244.6-245.5 s); the coordinator's decision (4 Dec): fix it in the
same re-render.
- **The one change besides the frame rate** (s3.js, the NOW YOU KNOW! card, as P5 EP7): the trio SAY "Now you know!" in their talking
  paintings (a hop on "Now") and the cheer bursts start when the chant ends (`nykEnd()` = u1305.end). Timeline, words, voices, music and
  length unchanged. render.js `FPS = 60`.
- **Live now: PJnYXTPaoiM** (public, Made for Kids, 2026-12-04), replaced **pml6jyfGV2M** (NEW VERSION first line, out of both P4 playlists,
  Unlisted, never deleted). PLK9BW3T6kXx4 and PLPfEuT7l4KjI: index 8 in both (the old one's slot, after Lt_Xg7oMZ4c). Title, description
  (chapters), tags, category from the live copy (`upload_ex_60.json`; the upload came back without its tags, sent again); buddy thumbnail
  `thumb_buddy.jpg`. set_buddy_thumbs.py MAP -> PJnYXTPaoiM; apply_chapters.py --only PJnYXTPaoiM: 0 of 0.
- Checks: ffprobe 1920,1080,60/1, 14977 frames; 249.617 s vs 249.633 s at 30 fps; -16.0 LUFS, true peak -3.7 dBTP; 0 decode errors; mix
  0 NaN; voice clips re-made (largest length change 15 ms; the committed timeline kept); shot_rules ALL PASS (census and video); hold_check
  longest 7.2 s (as at 30 fps); camera_motion_check PASS; no face covered. Compare sheet: the same pictures (1.2-3.1/255).
- Known, NOT changed: Momo's scarf and medal, Pip's goggles (the 30 Nov "no items" rule came after this episode), as in the live copy.
