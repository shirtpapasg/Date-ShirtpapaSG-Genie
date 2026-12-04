# P4 EP5 "Human Body Systems: Respiratory, Circulatory, Skeletal, Muscular, Digestive | P4 Science": the third new-style TheOneApp, Explained episode. STATE (29 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep05_explained_script.md`, re-timed from 0:00.3); the
teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put them live" (no review round). **LIVE (v2, 30 Nov 2026): https://youtu.be/_rMXW-HS1as** (replaced 5mfLjtlkhx4, now Unlisted; both P4 playlists at position 5, after ewzdbEf_wiM; TheOneApp PR #297, entry 5B). v1 was live 29 Nov as 5mfLjtlkhx4 (PR #293). See v2 below. Copied from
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

## v2: THE WASTE FIX + THE MARK SENTENCE CARDS (30 Nov 2026), LIVE https://youtu.be/_rMXW-HS1as
The teacher: "during 2:18, you did not include bringing the waste away from the body" and "i also do not like the latest 'Say it with me'
layout ... now is just a white sheets". The replacement of the live 5mfLjtlkhx4 was approved ("ok").
- **The waste beat (the ride):** after "Every part of the body needs food and oxygen." two new lines: r108b Momo "What do we carry back?"
  (CU: Momo in the drop at the muscle, grey puffs beyond) and r108c Heart "Waste, like carbon dioxide! We take it away, and the lungs
  breathe it out." (WIDE `shotWaste`: the leg muscle at the left, the lungs at the right beyond the stream's wall; the grey carbon dioxide
  puffs of the ZOOM IN's CARBON DIOXIDE: OUT (`co2Bubble` in ep5art.js, `dropE5` cargo `co2`) hop on at the muscle, ride across, WHOOSH!
  out into the lungs; signs LEG MUSCLE "carbon dioxide hops on" / LUNGS "carbon dioxide out"; chips WASTE, CARBON DIOXIDE, CARBON DIOXIDE:
  OUT). r110 (Heart's summary) and m104 (Mark Sentence 2) now end "..., and carries waste away." (the path shot's fourth chip "and carries
  waste away").
- **The words = the P3 Mark Sentence cards** (frames/e_mark_sentence.png; SERIES_FORMAT 7): one sentence a card (lib.js `markCard`: "n of
  5", the sun MARK SENTENCE tab, the key words highlighted as read, the dotted rule, the footer "Primary 4 Science · Systems · Human system:
  body systems"), "Write it this way in your exam." under it, the reader big in a coloured disc at the left with "Say it with me!". Each
  card is two shots: (A) the reader close in the disc SAYS "Say it with me!" (then a wave), cut in the 0.8 s pause, (B) the card while the
  same buddy reads it, about 1.9 s held after the last word. Readers rotate: Pip (ws1, m103), Momo (m102, m104), Basil (ws3, m105), Pip (ws4,
  m106), Basil (ws5, m107). `s3.js` MSC / msSay / msCard; the old one-sheet `wordsCard` is gone.
- **Voices:** only the changed lines were recorded (make_voice.py, the series recipes): r108b, r108c, r110, m104, ws1/ws3/ws4/ws5, and
  m103/m105/m106/m107 for their new readers. NOTE: make_voice.py's cache checks the text, not the speaker: when a line changes speaker,
  delete its voice/<id>.json first.
- **Result:** /dev/shm/p4ep05ex/p4ep05_ex.mp4, 5:03.6 (9108 frames), -15.9 LUFS, true peak -3.9 dBTP, 0 decode errors. 78 staged shots,
  77 cuts, 2 moves. qa/: shot_rules ALL PASS on the census and the video (0 cuts inside lines, nothing cropped, longest shot 9.23 s (card
  2), Basil painted only, Pip's goggles whole); hold_check longest 9.0 s (card 2), 0 over 10 s; camera_motion_check PASS; face_cover_scan
  no face covered. Visual review: stills of every new shot before the render, then a contact sheet of the ride (136-166 s) and the words
  (220-270 s) and the cut sheets of the video. Fixed on the way: the muscle backdrop's hard edge in the waste shot (now a soft fade), WHOOSH!
  over the LUNGS sign (moved left), a name clash (`MS` was already sets22.js's; now `MSC`).
- **Upload:** upload_ex_v2.json (key explained-p4-ep05-human-body-systems-v2, chapters re-timed 0:00 · 0:16 · 0:52 · 1:52 · 2:46 · 3:18 ·
  3:41 · 4:29, the circulatory sentence updated, thumb_buddy.jpg, replaces 5mfLjtlkhx4, retire_old) -> _rMXW-HS1as; the old one got the NEW
  VERSION line, left both playlists and was set Unlisted (set_unlisted.py). `rebuild_and_upload_v2.sh` rebuilds from the repo if the RAM
  file is gone, checks, uploads and unlists. youtube/set_buddy_thumbs.py MAP p4ep05ex -> _rMXW-HS1as.

## 60 fps re-render + the "Now you know!" mouth fix (4 Dec 2026)
The teacher, 3 Dec: "all should be render at 60fps"; today's qa/shot_rules.py (the 3 Dec rule "a buddy never speaks without a moving mouth")
failed the census on the chant u1305 (the trio in their cheer paintings, 298.6-299.5 s); the coordinator's decision (4 Dec): fix it in the
same re-render.
- **The one change besides the frame rate** (s3.js, the NOW YOU KNOW! card, as P5 EP7): the trio SAY "Now you know!" in their talking
  paintings (a hop on "Now") and the cheer bursts start when the chant ends (`nykEnd()` = u1305.end). Timeline, words, voices, music and
  length unchanged. render.js `FPS = 60`.
- **Live now: Lt_Xg7oMZ4c** (public, Made for Kids, 2026-12-04), replaced **_rMXW-HS1as** (NEW VERSION first line, out of both P4 playlists,
  Unlisted, never deleted). PLK9BW3T6kXx4 and PLPfEuT7l4KjI: index 7 in both (the old one's slot, after 0gKd_-KV6AE). Title, description
  (chapters), tags, category from the live copy (`upload_ex_60.json`, read back identical); buddy thumbnail `thumb_buddy.jpg`.
  set_buddy_thumbs.py MAP -> Lt_Xg7oMZ4c; apply_chapters.py --only Lt_Xg7oMZ4c: 0 of 0.
- Checks: ffprobe 1920,1080,60/1, 18215 frames; 303.583 s vs 303.600 s at 30 fps; -15.9 LUFS, true peak -3.5 dBTP; 0 decode errors; mix
  0 NaN; voice clips re-made (largest length change 29 ms, a "Say it with me!" shorter; the committed timeline kept); shot_rules ALL PASS
  (census and video); hold_check longest 9.0 s (as at 30 fps); camera_motion_check PASS; no face covered. Compare sheet: the same pictures
  (1.1-1.9/255; 19.4 at 219.27 s, where Basil's pose change lands on the 60 fps frame 219.283 s, between two 30 fps frames).
- Known, NOT changed: Momo's scarf and medal, Pip's goggles (the 30 Nov "no items" rule came after this episode), as in the live copy.
