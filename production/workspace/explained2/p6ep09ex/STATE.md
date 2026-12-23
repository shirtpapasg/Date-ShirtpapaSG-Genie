# P6 EP9 "Energy Conversion: Chains, Chemical, Electrical | What Happens to the Energy in a Torch? | P6 EP9": the NEW TheOneApp, Explained episode for P6 EP9. STATE (23 Dec 2026)
Built from the committed Socratic script (`script.py`, notes `SCRIPT_v2_socratic.md`, scenes to draw `NEW_SCENES.md`) on the template `../p6ep08ex/`
(its kit files copied and adapted; p6ep08ex itself never edited). A NEW episode: there is **no older P6 EP9 film**; nothing else on YouTube changes.
Approved by the teacher in chat ("Build EP9 now").

Shared files used, not changed: `../transitions.js`, `../subscribe_end.js`, `../qa/*`, `../kit/*`, `../thumb_v2.js`.
Shared file changed (append only): `../thumb_p4ex.js` (a new `p6ep09ex` entry after `p6ep08ex`: Basil surprised on an AMBER burst, TORCH ENERGY?,
one battery torch switched on (`torch808`) on a cream panel and a big ?; `thumb_buddy.jpg` made, looked at, git-excluded; copied to the render
store as `p6ep09_thumb.jpg`). Outside the repo tree: `.git/info/exclude` has the p6ep09ex lines (out, voice, audio, bg, spr, thumb_buddy.jpg, `_art*`,
`_shot.js`, `__pycache__`, qa).

## The art (`p6e09art.js`, every global name ends in 909)
The class whiteboard with Basil's one-step chain, the battery torch cut-away, the hand-crank torch outside (`crank909`) and inside (`crankIn909`:
gears, generator, wires, bulb, the ELECTRICAL ENERGY bar; `noHead` hides its heading in the zoom shots), the chain strips and chips (`strip909`),
the four chains (two torches, the radio plugged in at the wall, the desk fan with its cover on), Pip's MY NOTES easel, the slingshot (soft pom-pom,
paper target, nobody in the way), the count sign (`bigNum909`) and the arms-crossed badge (`armsX`).

## The build (all from this folder)
1. `/home/user/heart-tts/venv/bin/python make_voice.py`: every line aligned.
2. `python3 build_tl.py 1`: END 587.671 s = 9:47.7 (under 11 minutes; no trim).
3. `node dump_cues.js 1` (208 sound events), `node song.js 1` (mix -16.0 LUFS), `node ../kit/bubble_layout.js . 1`, `python3 fixbub.py`
   (scene spots kept: m1s#0 m2s#0 a102c#0 a102c#1).
4. `node ../kit/shot_check.js . out/shot_census.json .1` + `python3 ../qa/shot_rules.py . out/shot_census.json --basil-set basil_`:
   **ALL RULES PASS** (140 shots, 0 cuts inside lines, 0 crops, longest shot 9.17 s, 2 moves). face_cover_scan: no face covered.
   facing_scan (moving and STATIC=1): no backwards movers.
5. Pre-render stills gate (House-Rules): 13 contact sheets (`/home/user/render_store/p6ep09ex_fix/prerender_sheet_*.jpg`), checked by the main
   session: no body faults. Four layout faults fixed and re-stilled (#56 inset off the ELECTRICAL ENERGY bar, #58/#67 heading hidden in the zooms,
   #119 THE ANSWER stamp above card 3, #122 stray bubble dash removed via fixbub KEEP_SCENE_SPOT).
6. `./run_render.sh` (60 fps) -> `/home/user/render_store/p6ep09ex_fix/p6ep09_ex.mp4` + `p6ep09_ex.srt`; then `rebuild_and_upload.sh` (holds,
   camera motion, shot rules on the video, loudness, then the upload).

## Fixes after the full render
Shot rules on the video failed one cut: shot 54 (228.18 s, the CAN YOU FIND A BATTERY? insert) changed only 7 % of the picture from the medium
before it. Fixed: the insert is now a closer framing of the parts with no trio (TF(-290,-100,1.17), heading hidden, chip at 760,170). Chunks
c_013500 and c_013800 deleted and re-rendered, finish.sh re-run. Then all checks passed. The first upload try was refused (invalid description:
YouTube does not allow `>`); the description now says "battery to light".

## Result (23 Dec 2026)
- Video: `/home/user/render_store/p6ep09ex_fix/p6ep09_ex.mp4`, 1920x1080, 60 fps, 35261 frames, 587.68 s (9:48); decode errors 0; -16.1 LUFS,
  true peak -3.7 dBTP; holds over 10 s: 0; camera motion PASS; shot rules on the video ALL RULES PASS. Captions `p6ep09_ex.srt` (247 cues),
  thumbnail `p6ep09_thumb.jpg` (same folder).
- YouTube: **Vs-WOSmMH2I**, private, publishAt 2027-01-04T00:00:00Z, madeForKids true, embeddable, public stats, licence youtube (read back).
  P6 playlist PLLx5_NpB1UMI position 20 (right after P6 EP8 GCjr7s_kF3c at 19); Explained playlist PLPfEuT7l4KjI position 152 (right after
  P6 EP8 GCjr7s_kF3c at 151).
