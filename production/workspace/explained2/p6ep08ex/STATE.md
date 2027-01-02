# P6 EP8 "Forms of Energy: Light, Sound, Heat, Electrical | Where Is the Electrical Energy? | P6 EP8": the NEW TheOneApp, Explained episode for P6 EP8. STATE (23 Dec 2026)
Built from the committed Socratic script (`script.py`, notes `SCRIPT_v2_socratic.md`, scenes to draw `NEW_SCENES.md`) on the template `../p6ep07ex/`
(its kit files copied and adapted; p6ep07ex itself never edited). A NEW episode: there is **no older P6 EP8 film**; nothing else on YouTube changes.
Approved by the teacher in chat ("Build EP8 now").

Shared files used, not changed: `../transitions.js` (Spark Zap into the torch wire), `../subscribe_end.js`, `../qa/*`, `../kit/*`, `../thumb_v2.js`.
Shared file changed (append only): `../thumb_p4ex.js` (a new `p6ep08ex` entry after `p6ep07ex`: Momo surprised on an ELECTRIC BLUE burst,
WHERE IS THE ENERGY?, the three things on the table (torch off, torch on, battery on its own) on a cream panel and a big ?; `thumb_buddy.jpg`
made, looked at, git-excluded; copied to the render store as `p6ep08_thumb.jpg`).
Outside the repo tree: `.git/info/exclude` has the p6ep08ex lines (out, voice, audio, bg, spr, thumb_buddy.jpg, `_art*`, `_shot.js`, `__pycache__`, qa).

## The art (`p6e08art.js`, every global name ends in 808; `p6e06art.js` / `p6e07art.js` stay loaded for the void deck and shared props)
Momo's toy robot (`robot808`), the battery torch with its cut-away circuit (`torch808`), the circuit loop (`loop808`), the inside of the battery
(`inBatt808`), the devices that need electrical energy (`devices808`), the room lit / dark (`room808`), the table of three (`table808`), the
fireworks over the bay seen from far across the water (`bay808`, modes 1 light / 2 sound rings / 3 one burst with heat arrows), the thermometer
picture (`therm808`), Basil's MY NOTES easel (`easelB808`), the eye-and-lamp picture (`eyeRoom808`), card pictures (`cardPic808`), the key
(`key808`), the battery's chemicals (`chemBatt808`), heat arrows (`heatArrows808`) and Pip's paw (`paw808`). No logos.
Science on screen: YELLOW GLOW = ELECTRICAL ENERGY, GREEN CHIPS = CHEMICALS; yellow is drawn only in a closed circuit (`loop808` shows it only
when the switch is fully closed), never in a battery on its own; battery torches and battery toys only, no mains socket; Pip's paw is near the
bulb, never touching; the fireworks are far off over the bay (the crowd on the near shore), the thermometer a picture on the panel.

## The build (all from this folder)
1. `/home/user/heart-tts/venv/bin/python make_voice.py` (all lines new): every line aligned (173 wavs).
2. `python3 build_tl.py 1`: END 620.85 s = 10:20.8 (under 11 minutes; no trim).
3. `node dump_cues.js 1` (164 sound events), `node song.js 1` (mix -16.0 LUFS), `node ../kit/bubble_layout.js . 1` (143 pages), `python3 fixbub.py`
   (scene spots kept: m1s#0 m2s#0 m3s#0 n102#0 n102b#0).
4. `node ../kit/shot_check.js . out/shot_census.json .1` + `python3 ../qa/shot_rules.py . out/shot_census.json --basil-set basil_`:
   **ALL RULES PASS** (142 shots, 0 cuts inside lines, 0 cropped faces/bubbles/sound words, longest shot 9.87 s, 2 moves).
   `(cd .. && node qa/face_cover_scan.js p6ep08ex 1 0-END)`: **no face covered**. All five key words drawn and landing on the shelf.
5. `./run_render.sh` (60 fps) -> `/home/user/render_store/p6ep08ex_fix/p6ep08_ex.mp4` + `p6ep08_ex.srt`; then hold / camera-motion / shot
   rules on the video / loudness checks and the upload, all in `rebuild_and_upload.sh` (which repeats this whole chain if the video is lost).
6. Upload: `cd ../../../youtube && python3 explained_upload.py fixed_uploads/p6ep08ex.json` (private, publishAt 2027-01-03T00:00:00Z,
   made for kids; both playlists right after P6 EP7 s7ob8DCoAww).

## Fixes made on the stills before the render
Basil out of frame in the table wide (Momo and Basil moved left) and in the r105f close-up (sides swapped); the CLICK! word off the bottom
(moved to 960,900); the switch closes faster and the r104d close-up starts later, so the glow is seen before the cut; the payoff Pip moved left
off Basil; a103h close-up moved to the left side so its bubble does not cover the chips; the r104 insert made static ("THE SWITCH WILL CLOSE").
After the first render the shot rules on the video failed three cuts (picture change under 35 %): triptych -> panel 1 big (322.00 s) and
panel 2 big / the thermometer -> the card 2 / card 3 intros (358.76 s, 412.69 s). Fixed: the triptych now sits on a lighter purple ground
(`shotTriptych`), and the card 2 and 3 intros tint the blurred bay in the card's own colour (`msIntro`); the fireworks chunks
(frames 18900-26100) were deleted and re-rendered with render.js + finish.sh (the other chunks kept).

## Result (23 Dec 2026)
- Video: `/home/user/render_store/p6ep08ex_fix/p6ep08_ex.mp4`, 1920x1080, 60 fps, 37251 frames, 620.85 s (10:21); decode errors 0; -16.1 LUFS,
  true peak -3.6 dBTP; holds over 10 s: 0; camera motion PASS; shot rules on the video ALL RULES PASS. Captions `p6ep08_ex.srt` (265 cues),
  thumbnail `p6ep08_thumb.jpg` (same folder).
- YouTube: **GCjr7s_kF3c**, private, publishAt 2027-01-03T00:00:00Z, madeForKids true, embeddable, public stats, licence youtube (read back).
  P6 playlist PLLx5_NpB1UMI position 19 (right after P6 EP7 s7ob8DCoAww at 18); Explained playlist PLPfEuT7l4KjI position 151 (right after
  P6 EP7 s7ob8DCoAww at 150).
