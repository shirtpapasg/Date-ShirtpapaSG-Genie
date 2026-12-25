# P4 EP3 v4: phase 1 (the new-format pilot's TEST CLIP), 29 Nov 2026. For a resume after a restart.
The teacher (29 Nov): "study these new videos and replan, redo the entire episode 3"; the crop director's cuts "doesnt seems to function
well"; "Do not change the scenes midway when the character is still speaking." Then "Let's try" to the NEW P4 FORMAT, piloted on EP3:
**THE CASE (story) / THE LAB (P3 explainer) / CASE CLOSED (story)**. Phase 1 = a one-page outline (vault
`Plans/videos/P4-new/p4_ep03_outline_v4.md`), the staged-shot method + checks, and this test clip. **No full script, no full build, nothing
uploaded.** The approved v2 script stays in `../p4/p4_ep03_script.md` until the teacher OKs the outline. (A full v3 script draft was written
first, then stopped by the coordinator; it is not kept in the repo. `script_v3_beats.py` / `script_v3_tables.py` are its beat data and the
series timing model, kept only as working notes.)

## The test clip (51.9 s, 1558 frames)
- **PART 1 · THE CASE** (0:00-22.9): c101 Basil (WIDE, the hat plops: FLUMP!) → GLITCH rolls in (TWO-SHOT with Pip, cut on the action:
  SKRRRITCH!) → c103 GLITCH (CLOSE-UP, his screen fills in) → c104 Momo (CLOSE-UP, the reverse shot) → INSERT the taped mango leaf on the
  pandan (label) → c105 GLITCH (MEDIUM by the hedge, SKRITCH! in the pause after "Correct.") → REACTION Pip + Momo, silent (GASP!).
- **PART 2 · THE LAB** (part card, then 25.0-51.9): WIDE the trio at the desk, z701 Basil "ZOOM IN!" → MOVE 1 (the iris dive, ZOOM!) →
  INSERT + Basil: LEAF BLADE lit green (z702) → INSERT + Pip: LEAF STALK red trace (z703; an "on the plant" inset at "stem") → INSERT (pale
  green backdrop): STEM vs LEAF STALK on a twig, red traces, ✗ "leaf stem" ✓ leaf stalk chip (z704, Heart) → INSERT + Momo: MAIN VEIN red
  trace, "starts at the leaf stalk" (z706) → INSERT + Basil: EDGE red trace all round (z708). The score bar only in THE LAB.
- Voices: `make_voice.py` (P4 EP3's recipes; GLITCH's c103 with a 0.20 s sentence gap so it stays under 8 s: 7.48 s); JSONs in
  `voice_json/` (WAVs in RAM). Music: the noir Case File voicing (THE CASE), lite (THE LAB), `song.js`.

## Files
`s1.js` (the shot list: `stageShots([...])`, 15 shots), `script.py`, `sound_cues.js`, `page.html` (+ `../kit/stage.js`), `bubplace_p1.js`
(`../kit/bubble_layout.js`), `ep3art.js` (+ `data-hat` on Basil's deerstalker, for the checks), `finish.sh` (+ a limiter before the AAC
encode: true peak -1.7 dBTP), `qa/` (the check outputs). Engine copied from `../p4ep04/` (P4 EP3's engine); `bg` -> `../p4ep03/bg`, `spr`
-> `../p4ep02/spr`, `audio` -> `../p4ep03/audio`, `voice` and `out` -> `/dev/shm/p4ep03v4/` (RAM).

## Rebuild
`/home/user/heart-tts/venv/bin/python make_voice.py` -> `python3 build_tl.py 1` -> `node dump_cues.js 1` -> `node song.js 1` ->
`node ../kit/bubble_layout.js . 1` -> `node ../kit/shot_check.js . out/shot_census.json .1` -> `python3 ../qa/shot_rules.py . out/shot_census.json`
-> `./run_render.sh` (flock, RAM; 2 min) -> `/dev/shm/p4ep03v4/p4ep03_v4_test.mp4` -> `python3 ../qa/shot_rules.py ... --video`,
`../qa/hold_check.py`, `../qa/camera_motion_check.py`, `node ../qa/face_cover_scan.js p4ep03v4 1 0-51.9` (from explained2/),
`python3 ../qa/stage_cut_sheet.py <mp4> . out/shot_census.json <prefix>`.

## Result (29 Nov 2026)
1920x1080, 30 fps, 1558 frames = 51.93 s, decode 0 errors, -16.1 LUFS, true peak -1.7 dBTP. `qa/shot_rules.txt`: ALL RULES PASS: 14 cuts,
**0 inside a voiced line** (every cut in a gap; the tightest 0.53 s), **0 faces / hats / bubbles / sound-words cut by the frame**, the speaker
in the shot for every line, no near-duplicate framings (picture change at each cut 31-99 % grey, 51-99 % colour; the move lands on its
insert by design), **longest shot 7.99 s** (GLITCH's c103 close-up), **1 camera move**, scenes open on a wide / card, GLITCH >= 60 px.
Close-up headroom 10.2 % (GLITCH), 5-22 % (Momo, by pose). `hold_check`: longest 8.0 s, 0 over 10 s. `camera_motion_check`: 0 moving shots
measured (the 0.75 s iris dive is a cut-like transition at 4 fps). `face_cover_scan`: no face covered (after the move shot marked z701 said,
so autoSay no longer redrew its bubble over the dive). Review (not committed): scratchpad `p4ep03_v4_review/` (index.html, the 720p clip
4.6 MB, cut_sheet_1/2.jpg, shot_rules.txt). Waiting for the teacher's "OK".
