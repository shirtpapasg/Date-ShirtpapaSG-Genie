# P6 EP7 "Potential Energy: Gravitational, Elastic, Chemical | What Is Hiding in a Wound-Up Toy? | P6 EP7": the NEW TheOneApp, Explained episode for P6 EP7. STATE (22-23 Dec 2026)
Built from the committed Socratic script (`script.py`, notes `SCRIPT_v2_socratic.md`, scenes to draw `NEW_SCENES.md`) on the template `../p6ep06ex/`
(its kit files copied and adapted; p6ep06ex itself never edited). A NEW episode: there is **no older P6 EP7 film**; nothing else on YouTube changes.
Approved by the teacher in chat ("Build EP7 now").

Shared files used, not changed: `../transitions.js` (Spark Zap into the battery), `../subscribe_end.js`, `../qa/*`, `../kit/*`, `../thumb_v2.js`.
Shared file changed (append only): `../thumb_p4ex.js` (a new `p6ep07ex` entry after `p6ep06ex`: Pip on a TEAL burst, WHAT IS HIDING?, the
wound-up toy car on a cream panel and a big ?; `thumb_buddy.jpg` made, looked at, git-excluded; copied to the render store as `p6ep07_thumb.jpg`).
Outside the repo tree: `.git/info/exclude` has the p6ep07ex lines (out, voice, audio, bg, spr, thumb_buddy.jpg, `_art*`, `_shot.js`, `__pycache__`, qa).

## The art (`p6e07art.js`, every global name ends in 707; `p6e06art.js` stays loaded for `keBar606` and the void deck)
The wound-up toy car with a clear back showing its coiled spring (`toy707`, `spiral707`), the bench of three (wound spring, rubber band on a
stand, pressed spring with a ball, a paper ball: `bench707`), the battery, wires, switch and lamp (`battery707`, `circuit707`), the inside of
the battery with its chemicals (`inBattery707`), food and petrol pictures (`foodPic707`, `car707`, `stove707`), the durian (`durian707`), the
empty fenced orchard (`BG.orchard707`, `orchardProps707`: 8 m and 2 m height lines, CLOSED fence, sand trays, the drop), the sand dents
(`dents707`: the higher durian 4 cm, the lower 1 cm), the 1000 g / 2000 g pair at one level line with their bars (`massPair707`: 2000 g twice),
the let-go floor with ELASTIC POTENTIAL / KINETIC ENERGY bars (`floor707`), the falling durian inset with GRAV. POTENTIAL / KINETIC ENERGY bars
(`durFall707`), the card pictures (`cardPic707`) and Momo's easel (`easelM707`). No logos.
Science on screen: the higher durian has more gravitational potential energy (deeper dent); at the same height the 2000 g durian has more than
the 1000 g one; nobody stands under or near the durian tree (the trio always well behind the fence; the orchard empty in every drop shot).

## The build (all from this folder)
1. `/home/user/heart-tts/venv/bin/python make_voice.py` (all lines new; EXTRA pronunciations: wound-up, durian, durians): every line aligned.
2. `python3 build_tl.py 1`: END 637.93 s = 10:37.9 (no trim; the script's optional trims a103h/i and n106b/c were NOT taken).
3. `node dump_cues.js 1` (160 sound events), `node song.js 1` (mix -16.0 LUFS), `node ../kit/bubble_layout.js . 1`, `python3 fixbub.py`
   (scene spots kept: m1s#0 m2s#0 m3s#0 n102#0 n102b#0).
4. `node ../kit/shot_check.js . out/shot_census.json .1` + `python3 ../qa/shot_rules.py . out/shot_census.json --basil-set basil_`:
   **ALL RULES PASS** (142 shots, 0 cuts inside lines, 0 cropped faces/bubbles/sound words, longest shot 9.87 s, 2 moves).
   `(cd .. && node qa/face_cover_scan.js p6ep07ex 1 0-END)`: **no face covered**. All five key words land on the shelf (KWLAND holds 2 s).
5. `./run_render.sh` (60 fps) -> `/home/user/render_store/p6ep07ex_fix/p6ep07_ex.mp4` + `p6ep07_ex.srt`; then hold / camera-motion / shot
   rules on the video / loudness checks as in `rebuild_and_upload.sh` (which repeats this whole chain and the upload if the video is lost).
6. Upload: `cd ../../../youtube && python3 explained_upload.py fixed_uploads/p6ep07ex.json` (private, publishAt 2027-01-02T00:00:00Z,
   made for kids; P6 playlist after P6 EP6 fbZhMyNVwgg, Explained playlist after P5 EP28 sCCBrZ_fCUM).

## Fixes made on the stills before the render
Trio walked partly out of frame at the left in the bench, ride and orchard wides (moved right, smaller); chips inside TF transforms (fuel
chips) moved out; chips hidden under the key-word shelf on inserts (the shelf now slides away on every INS shot); LOCK IT IN! clipped (cards
moved); a right-hand close-up's chips are kept between the logo and the bubble (`chipOver`/`chipOver2` in s1.js, long chips set smaller,
two chips stacked above the picture); THUD! words moved down to the sand trays; the falling-durian bars spread so their labels do not touch.
After the first render, the shot rules on the video failed one cut (shot 62 -> 63 at 273.51 s, the chemicals -> the FOOD/PETROL insert: 26 %
picture change): the fuels insert now has its own teal ground (`shotFuels` in s2.js); re-rendered, ALL RULES PASS on the video.

## Result (23 Dec 2026)
- Video: `/home/user/render_store/p6ep07ex_fix/p6ep07_ex.mp4`, 1920x1080, 60 fps, 637.93 s (10:38); decode errors 0; -16.1 LUFS, true peak
  -3.6 dBTP; holds over 10 s: 0; camera motion PASS; shot rules on the video ALL RULES PASS. Captions `p6ep07_ex.srt` (263 cues), thumbnail
  `p6ep07_thumb.jpg` (same folder).
- YouTube: **s7ob8DCoAww**, private, publishAt 2027-01-02T00:00:00Z, madeForKids true (read back). P6 playlist PLLx5_NpB1UMI position 18
  (right after P6 EP6 fbZhMyNVwgg at 17); Explained playlist PLPfEuT7l4KjI position 150 (right after P5 EP28 sCCBrZ_fCUM at 149).
- Note: the container restarted twice during the renders; render.js keeps finished chunks, so the second render was resumed by running
  render.js + finish.sh directly (not run_render.sh, which deletes the chunks first).
