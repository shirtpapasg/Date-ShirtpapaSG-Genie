# P4 EP5 "Human Body Systems: Respiratory, Circulatory, Skeletal, Muscular, Digestive | P4 Science": the third new-style TheOneApp, Explained episode. STATE (29 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep05_explained_script.md`, re-timed from 0:00.3); the
teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put them live" (no review round). **LIVE: https://youtu.be/5mfLjtlkhx4** (29 Nov 2026; both P4 playlists after ewzdbEf_wiM, position 5; TheOneApp PR #293, entry 5B). Copied from
`../p4ep04ex/` (the live 4B, the template) and changed only here; no shared kit file was changed (the score bar's smaller bump is a local
copy in `s1.js`).

## The episode
4:38.3 (8350 frames, 1920x1080, 30 fps). File in RAM: `/dev/shm/p4ep05ex/p4ep05_ex.mp4` (rebuilt by `rebuild_and_upload.sh` if missing).
72 staged shots, 71 cuts, 2 camera moves (the ZOOM IN! dive into the body, the shrink into a drop of blood). Scenes: hook (the see-through
child sitting on a void deck bench, five systems glowing, HOW MANY SYSTEMS ARE WORKING IN YOU?, Heart's voice at 0.3 s) + the quick trio
beat (no GLITCH: Basil "resting" with his eyes shut, Momo's tummy GRRRUMBLE!) · welcome · pick (1 ALL FIVE, 2 JUST TWO, 3 NONE; the
four-face score bar) + lock-in · picks (Momo 1, Pip 2, Basil 3) · ZOOM IN! (a system = parts working together; RESPIRATORY: the lungs lit,
red trace, OXYGEN IN / CARBON DIOXIDE OUT (WHOOSH!); CIRCULATORY: the heart lit, blood out to the hands and feet (THUMP-THUMP!); THE HEART
pumps blood vs THE LUNGS help you breathe; SKELETAL: the skeleton traced, the ribs over the heart and lungs (PROTECTS THE ORGANS);
MUSCULAR: the muscles lit, the arm bends; hold you up, blink, turn your head (BLINK!); DIGESTIVE: the food tube traced mouth to end) · the
ride in a drop of blood (the heart squeezes, THUMP!; WHEEE!; past the lungs: OXYGEN hops on; past the digestive system: DIGESTED FOOD hops
on; a leg muscle: both hop off, DING!; the whole body with the drop's glowing path; the five systems on one loop; POP!) · side by side
(an arm: BONES / MUSCLES, red traces, the muscle pulls and the arm bends; BASIL SITTING: the BREATHING and HEARTBEAT meters slow; his lap
of the void deck (ZOOM!), puffing; SITTING vs AFTER A LAP, both faster) · the answer (card 1; the five light up one by one; YOU +1, Momo
+1) · the words (Momo reads, 5 sentences) · tell someone at home · the key-word read-along (4 shots) · "Now you know!" + 4 s.
- **No costumes, no GLITCH, no guest:** Pip in his goggles (items_options C), Momo and Basil bare (`ITEM_OPT.basil = "none"`,
  `window.CAP = () => null`). **Basil's lap:** his painted run poses wear a bike helmet and a P4 LAB badge, so the lap is a cartoon speed
  blur (his surprised pose through `mblurE5`, dust puffs, ZOOM!) instead; no helmet anywhere.
- **The see-through child is code art** (`ep5art.js` `bodyE5`: an outline diagram, plain eyes and a small mouth, never a buddy; lungs,
  heart + unnamed blood paths, skeleton (no bone names), muscles (no names), the food tube one connected path; organs pink / red / dark
  red, bones off-white, never purple; the heart a little to the body's left between the two lungs, the stomach under the ribs on the
  body's left). `armE5` (side view, one muscle on the front, bends), `meterE5`, `dropE5` (a red drop with cargo), `flowSet` (lungs / gut /
  muscle views), `heartRoom`, `loopE5`, `benchE5`. Lungs and heart are named only as pictures (their parts are P5).
- Files: `script.py`, `make_voice.py` (the series recipes; no new aligner words), `s1.js` (hook, trio beat, welcome, pick, lock, picks;
  the score bar with a 1.12x bump), `s2.js` (ZOOM IN!, the ride), `s3.js` (side by side, answer, words, close; the shot list;
  `window.THUMB`), `ep5art.js`, `sound_cues.js` (+ `song.js` cue `tummy` for GRRRUMBLE!), `thumb.js` (-> `thumb_ex.jpg`), `upload_ex.json`,
  `rebuild_and_upload.sh`, `qa/`, `voice_json/`.
## Checks (qa/)
`shot_rules.txt` ALL RULES PASS on the census and the video: 0 cuts inside a line (all 71 cuts in gaps); 0 faces / bubbles / sound-words
cropped; no near-duplicate cuts (the first render had three: heart-vs-lungs -> skeleton, bones -> muscles, the two light-up inserts;
restaged: a blue-grey field for the skeleton, a close deep-red view for the muscles, a closer warm view for the last two systems);
longest shot 9.13 s; 2 moves; no frozen pose, no still raised arm; Basil only from his painted sprites; Pip's goggles whole in every
sample. `hold_check.txt`: longest hold 8.25 s, 0 over 10 s (the first render had an 11.8 s hold in the words: sentence 2's medium is now
on the day stage). `camera_motion_check.txt`: PASS. `face_cover_scan.txt`: no face covered (the kit's 1.35x score-badge bump covered
Momo's face chip for a moment; a local 1.12x bump in `s1.js`). `finish.txt`: 278.3 s, -15.9 LUFS, true peak -3.8 dBTP, 0 decode errors,
8350 frames. `apply_chapters.py --only 5mfLjtlkhx4`: nothing to change (the chapters are in the description).
Visual review: stills every 2 s before each render, then a contact sheet every 2 s of the video and the four cut sheets
(`../qa/stage_cut_sheet.py`). Fixed on the way: Basil's run paintings wear a bike helmet + badge (replaced by a speed blur), the oversized
cargo bubbles that hid the riders, the question line running into the score bar, card 2's icons spilling out, the skull's eye sockets
(a second face), the loop's icons and labels, the arm board's title, the drop's path (now a smooth glowing loop), the digestive close-up
cut off at the bottom, two sound-words at the frame edge, a 10.2 s read-along shot (now four shots).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
-> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh`.
