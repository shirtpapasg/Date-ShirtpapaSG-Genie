# P4 EP4 "Why Do Plant Parts Look So Different? | Cactus, Stems, Climbers, Roots | P4 Science": the second new-style TheOneApp, Explained episode. STATE (29 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep04_explained_script.md`, re-timed from 0:00.3); the
teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put them live" (no review round). **LIVE: https://youtu.be/ewzdbEf_wiM** (29 Nov 2026; both P4 playlists after 4DpzX-8Jmxk; TheOneApp PR #292, entry 4B). Copied from
`../p4ep03ex/` (the live 3B, the template) and changed only here; no shared kit file was changed.

## The episode
4:55.7 (8871 frames, 1920x1080, 30 fps). File in RAM: `/dev/shm/p4ep04ex/p4ep04_ex.mp4` (rebuilt by `rebuild_and_upload.sh` if missing).
76 staged shots, 75 cuts, 2 camera moves (the ZOOM IN! dive onto the cactus, the shrink into the drop). Scenes: hook (the taped-up
cactus being watered, IS A CACTUS EVEN A PLANT?, Heart's voice at 0.3 s) + the one GLITCH tape gag (4 lines, PLANT CARE screen, readouts
on the bottom row only) · welcome · pick (1 SPINES, 2 GREEN STEM, 3 ROOTS; the four-face score bar) + lock-in · picks (Momo 1, Pip 2,
Basil 3) · ZOOM IN! (the plastic leaves peel off, SKRITCH! x3; spines lit; SPINE-LIKE LEAVES red-traced; flat leaf vs spine: loses more /
very little water; the goat, BOING!; GREEN STEM traced and lit; makes the food; the cut-away of a DIFFERENT cactus; STORES WATER) · the
ride (soil, root, the thick green stem, stored with the other drops, BLOOP!; a spine lets very little out, BOINK!; the full tank; WATER
ONLY WHEN THE SOIL IS DRY; POP!) · side by side (the void deck garden: rain tree WOODY STEM, mint NON-WOODY STEM, the butterfly pea
CLIMBER coiling round a bamboo pole, the sweet potato CREEPER, the planter box opens SHHHK!, STORAGE ROOT, sweet potato + carrot, the big
idea row) · the answer (card 2; cards 1 and 3 with their real jobs; a cactus IS a plant; YOU +1, Pip +1) · the words (Basil reads, 4
sentences) · tell someone at home · the key-word read-along · "Now you know!" + 4 s end-screen time.
- **No costumes** (the teacher's decision for this episode): Pip in his goggles (items_options C, the ears drawn before the lenses), Momo
  and Basil bare (`ITEM_OPT.basil = "none"`: no code badge; `window.CAP = () => null`: no code hat); no `basil_det` paintings; no helmets.
- **The cactus is code art** (`ep4art.js`: `cactusE4` round barrel cactus, 8 ribs, spine clusters; `cactusCol` + `cactusSlice` the second
  cactus and its cut face; `calendarE4`, `goatE4`, the garden: `rainTrunk`, `mintPot`, `peaPole`, `creeperPlant`, `planterBox`,
  `sweetPotato`, `carrotE4`; the ride sets `rootTunnel`, `stemCells`, `spineBase`; `waterLoss`). No face, no voice.
- Files: `script.py` (lines; KEYWORDS), `make_voice.py` (the series recipes; + 4 aligner words), `s1.js` (hook, gag, welcome, pick, lock,
  picks), `s2.js` (ZOOM IN!, the ride), `s3.js` (side by side, answer, words, close; the shot list; `window.THUMB`), `ep4art.js`,
  `sound_cues.js`, `thumb.js` (-> `thumb_ex.jpg`, media: not committed), `upload_ex.json`, `rebuild_and_upload.sh`, `qa/`, `voice_json/`.
## Checks (qa/)
`shot_rules.txt` ALL RULES PASS on the census and the video: 0 cuts inside a line (all 75 cuts in gaps); 0 faces / hats / bubbles /
sound-words cropped; the speaker in every shot; no near-duplicate cuts (the two found on the first render, Momo's spine close-up and her
answer close-up, were restaged: a blurred close view and the sunburst); longest shot 9.51 s; 2 moves; GLITCH >= 60 px; no frozen pose,
no still raised arm; GLITCH's eyes clear; Basil only from his painted sprites (no basil_det, no code hat); Pip's goggles whole in every
sample. `hold_check.txt`: longest hold 7.25 s, 0 over 10 s (the first render had one 11.5 s hold in the stem cells: the TWO-shot is now a
close, darker view and the stored-drops shot a teal tint). `camera_motion_check.txt`: PASS. `face_cover_scan.txt`: no face covered.
`finish.txt`: 295.7 s, -16.0 LUFS, true peak -2.0 dBTP, 0 decode errors, 8871 frames.
Visual review: contact sheets every 2 s (stills before the render, the video after) and the four cut sheets
(`../qa/stage_cut_sheet.py`): faces, ears, Pip's goggles and tails whole; text spelled right and readable; labels point at their parts;
nothing mirrored. Fixed on the way: the can poured from a spout pointing up (now tilted down, mirrored), GLITCH's readout too small (two
lines), the words card overflowed (wrapped with the reading font), Basil's head cut at the frame edge in the words shots, two sound-words
at the edge, the garden's world edge showing, the rain tree without its crown, the read-along ids (spine-like -> spine_like).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
-> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh`.

## 60 fps re-render + the "Now you know!" mouth fix (4 Dec 2026)
The teacher, 3 Dec: "all should be render at 60fps"; and the 3 Dec rule "a buddy never speaks without a moving mouth" ("redo EP7. Basil mouth
not moving as he speaks", "please ensure such issues are not made"): today's qa/shot_rules.py failed the census on the chant u1305 (the trio
in their cheer paintings, 290.6-291.6 s). The coordinator's decision (4 Dec): apply the fix in the same re-render.
- **The one change besides the frame rate** (s3.js, the NOW YOU KNOW! card, as P5 EP7): the trio SAY "Now you know!" in their talking paintings
  (lip-sync; a hop on "Now": jump at h1305 -.02 / +.06 / +.14, 26 px) and the cheer bursts start when the chant ends (`nykEnd()` =
  u1305.end, the same .25 / .5 offsets). Timeline, words, voices, music and length unchanged. render.js `FPS = 60`.
- **Live now: 0gKd_-KV6AE** (public, Made for Kids, 2026-12-04), replaced **ewzdbEf_wiM** (NEW VERSION first line, out of both P4 playlists,
  Unlisted with set_unlisted.py, never deleted). PLK9BW3T6kXx4 and PLPfEuT7l4KjI: index 6 in both (the old one's exact slot, after
  W4oLvrD99XM). Title, description (chapters), tags, category 27 from the live copy (`upload_ex_60.json`); the upload came back without its
  tags, so they were sent again (videos.update, the whole snippet; read back identical). Buddy thumbnail `thumb_buddy.jpg`.
  set_buddy_thumbs.py MAP -> 0gKd_-KV6AE; apply_chapters.py --only 0gKd_-KV6AE: 0 of 0.
- Checks: ffprobe 1920,1080,60/1, 17741 frames; 295.683 s vs 295.700 s at 30 fps; -16.0 LUFS, true peak -1.8 dBTP; 0 decode errors; mix
  0 NaN; voice clips re-made (largest length change 14 ms; the committed timeline kept); shot_rules ALL PASS on the census and the video;
  hold_check longest 7.2 s (as at 30 fps); camera_motion_check PASS; no face covered. Compare sheet (9 times): the same pictures (1.1-6.2/255).
  The first video check failed one cut (shot 1 -> 2 "0 %"): a checker off-by-one at 60 fps (t0 3.1500000000000004 lands a hair after frame
  189 = 3.15 s, so the cut is frame 190), fixed in qa/shot_rules.py (the cut frame found with the renderer's own float test); 81 % after.
- Known, NOT changed (outside this fix): Momo wears her scarf and medal and Pip his goggles in this older episode (the 30 Nov "no items" rule
  came after it), as in the live 30 fps copy.
