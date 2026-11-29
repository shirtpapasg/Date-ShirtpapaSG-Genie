# P4 EP3 "Parts of a Leaf: Blade, Stalk, Veins, Edge": the first new-style TheOneApp, Explained episode. STATE (29 Nov 2026)
Built from the approved outline (vault `Plans/videos/P4-new/p4_ep03_explained_outline.md`, all six choices "yes") and the approved hook
test (the teacher: "everything is more natural and better, just the last 3 seconds where the pet buddies are raising their hands for so long
without moving"). Built script record: vault `Plans/videos/P4-new/p4_ep03_explained_script.md`. **NOT uploaded**: the teacher's OK first.

## The episode
4:10.5 (7514 frames, 1920x1080, 30 fps), -16.0 LUFS, true peak -2.6 dBTP, decode 0 errors. File in RAM: `/dev/shm/p4ep03ex/p4ep03_ex.mp4`
(74 MB; move to disk only when there is room: the disk is at about 3.0 GB free). 66 staged shots, 65 cuts, 2 camera moves (the ZOOM IN! dive,
the shrink into the drop). Scenes: hook (the backlit leaf, WHOSE LEAF?, Heart's question asked by 3.7 s) + the one GLITCH tape gag ·
welcome · pick + lock-in (the four-face score bar from here to the answer) · picks · ZOOM IN! (blade, stalk, stem vs stalk + the ✗ "leaf
stem" chip, main vein (backlit), smaller veins, edge; reaction close-ups back in the room) · the ride (shrink into a drop: stalk tunnel, main
vein, smaller veins, the split and join, the net; POP!) · side by side (parallel vs net; straight vs jagged; zoom + red trace + label) · the
answer (the hibiscus match with three ticks; card 3; weak clues; YOU +1, Basil +1) · the words that earn marks (Pip, one sentence a line) ·
tell someone at home · the key-word read-along · "Now you know!" + 4 s end-screen time.
- Files: `script.py`, `s1.js` (hook, welcome, pick, lock, picks; `waveOnce`, `detSwing`), `s2.js` (ZOOM IN!, the ride), `s3.js` (side by side,
  answer, words, close; the shot list assembled; `window.THUMB`), `sound_cues.js`, `fixbub.py` (two bubbles kept at the scene's spot after
  kit/bubble_layout.js), `det_poses.py`, `upload_ex.json` (a NEW upload: no replaces / retire_old; both P4 playlists after hFAqFuGjwsk;
  chapters), `thumb_ex.jpg` (not committed: media), `qa/` (every check's output), `voice_json/`.
- **Fixes in this build:** waves MOVE (`waveOnce`: the waving pose's rock for ~1.35 s, then sit; Basil `detSwing`: det_wave <-> det_happy, 3
  swings of 0.42 s, then sit; cheers in bursts); GLITCH hovers (a 3 px bob); his scan readout on the BOTTOM panel row only ("fix the eyes":
  `ep2art.js` marks his eyes `data-geyes` and the readout `data-gscr`); the reaction close-ups in the blurred room and per-insert backdrop
  tints (the 10-second rule and the near-duplicate test on the video); the red traces scale by hand (a non-scaling stroke with pathLength
  drew only the ends in Chromium); the riders spaced in the drop (no face behind another).
- **Basil's detective paintings** (the teacher, 29 Nov, `../teacher_detective_2026-11-29/`): cut out as the `basil_det` set by
  `../characters/sprites/poses.py` (WHO=basil_det; seal 6; scale matched by the cream belly width to his plain poses: ADJ think 1.10, happy
  1.078, wave 1.067, cheer 1.055, shocked 1.05; two paper holes in cheer), copied x.75 into `../p4ep02/spr/basil_det_*.png` + manifest by
  `det_poses.py`. The full-size cut-outs in `characters/sprites/poses/` are NOT kept (disk; regenerate with poses.py). No badge on these
  paintings. Used: det_think (Which plant?, the pick, the ride start), det_shocked (a quick reaction cut on the tape; POP!), det_wave <->
  det_happy (welcome), det_cheer <-> det_happy (his point; "Now you know!"), det_happy (after his last line).
## Checks (qa/)
`shot_rules.txt` ALL RULES PASS on the census and the video: 0 cuts inside a line; 0 faces / hats / bubbles / sound-words cropped; the speaker
in every shot; no near-duplicates (the 4 lowest picture changes are the cuts into and out of the two moves, by design); longest shot 8.84 s;
2 moves; GLITCH >= 60 px; no frozen pose (> 1.0 s) and no still raised arm (> 1.5 s); GLITCH's eyes clear in all 84 samples.
`hold_check.txt`: longest hold 7.2 s, 0 over 10 s. `camera_motion_check.txt`: PASS. `face_cover_scan.txt`: one run, 195.8 s, the score
bar's own "1" badge bumping over Basil's face chip (the series' score bar). `finish.txt`: loudness, true peak, decode, frames.
Review (not committed): scratchpad `p4ep03_ex_full_review/` (index.html, the 720p in 2 parts 4.9 + 8.1 MB, thumbnail, 6 cut sheets, Basil's
cut-out sheet, shot_rules.txt). Known: m103 (Pip's long card sentence) is word-timed by length (the aligner failed); its highlight follows it.
## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json` -> `./run_render.sh` -> the checks on the video.
