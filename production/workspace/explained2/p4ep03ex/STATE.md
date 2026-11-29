# P4 EP3 "Parts of a Leaf": the first new-style TheOneApp, Explained episode (about 5:00). STATE (29 Nov 2026)
The teacher approved the one-page outline (vault `Plans/videos/P4-new/p4_ep03_explained_outline.md`, all six choices "yes"). Per the new
process, a test clip of 0:00-0:26 first. **This folder holds only the HOOK TEST CLIP; the full episode is NOT built; nothing uploaded.**

## The hook test clip (23.5 s, 706 frames)
- `script.py` (8 lines: Heart h001-h004, GLITCH g001/g004, Pip g002, Basil g003; recorded with the P4 EP3 recipes), `s1.js` (9 staged shots:
  INSERT the backlit leaf + WHOSE LEAF? → WIDE the void deck, the three plants labelled → TWO GLITCH rolls in from the left (SKRRRITCH!) +
  Momo → CU GLITCH (his screen: green, big, MANGO TREE) → INSERT the leaf taped onto the mango trunk (SKRITCH!) → CU Pip → CU Basil
  (deerstalker) → MED GLITCH peels it off (SKRITCH!) and rolls away → WIDE the welcome), `sound_cues.js` (the Scoop Parade help-desk
  voicing from the first frame, the void-deck ambience, GLITCH's fanfare, the tape sounds, a rimshot; all comic sounds in gaps).
- Result: 1920x1080, 30 fps, decode 0 errors, -16.2 LUFS, true peak -2.6 dBTP. `qa/shot_rules.txt` ALL RULES PASS (8 cuts, 0 inside a line;
  0 faces / hats / bubbles / sound-words cropped; the speaker in every shot; picture change 72-99 % at every cut; longest shot 5.67 s;
  0 moves); close-up headroom 7.2-12.8 %; `qa/hold_check.txt` longest 5.5 s; `qa/camera_motion_check.txt` PASS; `qa/face_cover_scan.txt` no face
  covered. Heart's first word at 0.28 s; the question complete at 3.69 s.
- Checker fixes made for this clip (kit/shot_check.js, qa/shot_rules.py): Basil's hat is measured by its visible outline only (the tweed
  stripes in its clip paths inflated the box); an "entrance" must travel sideways (a pose swap's stretch no longer hides a cropped hat).
- Files in RAM: `/dev/shm/p4ep03ex/` (voice WAVs, mix, the 1080p `p4ep03_ex_test.mp4`). Review (not committed): scratchpad
  `p4ep03_ex_test_review/` (index.html, the 720p clip 2.2 MB, cut_sheet_1.jpg, shot_rules.txt).
- Rebuild: `make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `../kit/shot_check.js .
  out/shot_census.json .1` -> `../qa/shot_rules.py` -> `./run_render.sh`.
## Next (after the teacher's OK): the full episode = this opening + THE LAB (`../p4ep03lab/`, 41 lines, all re-recorded and aligned after
the 29 Nov container restart wiped /dev/shm) + the hibiscus match, the words that earn marks and the P3 close (outline).
