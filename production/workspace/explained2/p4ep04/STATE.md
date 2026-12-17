# P4 EP4 build state: THE SAMPLE only (for a resume after a restart)
P4 EP4 **"The Prickly Patient"**. The teacher (28 Nov 2026) asked to "animate a small segment" first, to see the new camera style and
EP4's look before the full build. Built: the **cold open + the title** of the approved script `../p4/p4_ep04_script.md` v2.1 (approved
with all 25 recommendations), lines c101-c110 and t150, word for word: **44.3 s** (1330 frames). **NOT uploaded.** The full episode is
NOT built yet.

## What the sample is for
- **The NEW camera rule** (vault `Reference/House-Rules.md`, 28 Nov 2026, "CUT, don't pan"): every shot a still framing, an instant hard
  cut to whoever speaks as they start, two-shots for exchanges, one wide establishing shot, NO pans / drifts / push-ins. **15 shots, 0
  camera moves, longest shot 7.3 s.** The framings are fixed in `s1.js` (`SHOTS`: start, label, camera `camOn(point, zoom)`, who is drawn,
  insert); `kit/director.js` (being changed to cut mode by another helper on 28 Nov) is NOT used: `page.html` loads no director_p1.js.
  `world(t, c, only)` draws only the shot's own characters in singles and two-shots (no slivers of neighbours at the frame edge).
- **Spike = voice A** (the teacher's choice): `make_voice.py` `vm.CHARACTERS["spike"]` = bm_daniel 1.0 · speed .95 · formant 1.0 · median
  150 Hz · range .75, then 12% slower (measured: 150-152 Hz median). Every line through `../sg_pron.py` (c110's approved strong "I AM").
- **Spike is a CODE STAND-IN** (`ep4art.js` `spikeV4`: round ribbed barrel cactus, areoles with spine clusters, a pale stretched top, a
  soft brown base, leaning; a glossy blue pot with no hole, wet soil; HIS FACE ON THE POT with a mouth on his voice, blinks, moods fed /
  surprised / dry / indignant + hop; three taped plastic leaves) with a corner tag "Spike: stand-in until the paintings arrive". Replace with
  the teacher's six paintings (script 6b) when they arrive.
- **Doctor costumes**: `lib.js` swaps every painting to `<who>_doc_<pose>` from `window.COSTUME_T0` (= -1: on from the first frame), as P4
  EP2 v3; sprites from `../p4ep02/spr` (`spr` symlink; costume_bake.py). No bike helmets. The score bar's chips wear the doctor sit painting
  (`s4chip` override in s1.js). Name tags hidden (`o.notag`, a new lib.js option: the feet are out of the close framings).

## Files (engine copied from `../p4ep03/` at Genie HEAD, not its uncommitted cut-mode edits)
`script.py` (the sample's lines), `make_voice.py` (+ Spike), `build_tl.py`, `s1.js` (the set, the shot list, bubbles placed by hand per
shot, the cold open, the title), `ep4art.js` (Spike, the PLANT CLINIC banner, the c104 insets, GLITCH's USING LOG · ENTRY 2 panel, the
lift-lobby flashback, the clipboard chart), `sound_cues.js` (the help-desk Scoop Parade from the first word; deskbell, softpops, KOO,
BEEP-BOOP, scanner beeps, SKRITCH, rimshot, hop; the title "dingdong", new in `song.js`), `lib.js` (OUTCOMES / KW emptied; the costume
swap; `o.notag`), `main.js` (+ XDEFSE4), `page.html` (s1.js only + ep4art.js), `run_render.sh` / `finish.sh` (RAM output).
QA helpers: `probe.js` (stills), `shotlist.js` (the SHOTLIST), `motion_check.py` (no whole-frame shift inside any shot).
`bg` -> `../p4ep03/bg`; `spr` -> `../p4ep02/spr`; `voice` and `out` are symlinks to `/dev/shm/p4ep04/` (RAM; not committed).

## Rebuild
`/home/user/heart-tts/venv/bin/python make_voice.py` (re-records only what is missing) -> `python3 build_tl.py 1` -> `node dump_cues.js 1`
-> `node song.js 1` -> `./run_render.sh` (flock /tmp/explained_render.lock; 3 workers, about 110 s) -> `/dev/shm/p4ep04/p4ep04_sample.mp4`.

## Result (28 Nov 2026)
1920x1080, 30 fps, 1330 frames = 44.33 s; decode 0 errors; **-16.0 LUFS, true peak -3.5 dBTP**; `../qa/hold_check.py`: 14 picture
changes, longest hold 7.25 s, 0 over 10 s; `../qa/face_cover_scan.js p4ep04 1 0-44.3`: no face covered; `motion_check.py`: 0 px shift in
all 15 shots. Review (not committed): scratchpad `p4ep04_sample_review/` (index.html, the 720p mp4, cut_sheet.jpg).
Sample-only choices: the four-face score bar is on screen from the start (all 0) so the teacher can see it (the script brings it in at the
picks); the Momo + GLITCH two-shot is a split frame (they stand 1,400 px apart on the set); the desk is turned round so the bell is by Spike.
