# P5 EP28 "Electrical Safety: Electric Shock, Frayed Wires, Overloading | Can You Spot 4 Hazards? | P5 EP28": STATE (22 Dec 2026)
The NEW TheOneApp, Explained episode for P5 EP28, the LAST P5 episode. Socratic v2: built from `script.py` (notes in
`SCRIPT_v2_socratic.md`, the new scenes in `NEW_SCENES.md`) on the EP27 v2 folder (copied; no other episode folder edited).
There is NO old P5 EP28 video: nothing old is touched.

Shared files used, not changed: `../transitions.js` (style **"zap"**), `../subscribe_end.js`, `../qa/*`, `../kit/*`, `../thumb_v2.js`.
Shared file changed (append only): `../thumb_p4ex.js` (a new `p5ep28ex` entry after `p5ep27ex`: Basil surprised, a sunset-orange burst,
SPOT 4 / HAZARDS?, the calm living room, a big ?).

## Art and scenes
- `p5e28art.js` (every name ends in 528), loaded after `p5e27art.js` in `page.html`: the living room with its four hazards (`room528`, the
  `safe` version for the payoff), wet hands and the plug (`wetSet528`: the hand never reaches the plug), the frayed lamp cord
  (`cordSet528`: nobody touches it), the overloaded socket (`loadSet528` / `stack528`: at most a small warm-orange glow), the fish tank by
  the socket (`tankSet528`), the dusk ride and the meter (`dusk528`, `meter528`, `flatCut528`, `elec528`), the TV on standby (`tv528`),
  the towel, the hazard icons (`hazIcon528`), the card pictures and Pip's easel. No sparks, smoke, flames or injury anywhere.
- `s1.js` (open, pick, lock, picks, zoom; the HAZARDS FOUND counter), `s2.js` (wet hands, frayed wires, overloading, fish tank, the
  meter ride; transition "zap"), `s3.js` (four fixes, spot the mistake, the answer, SAFE HANDS, payoff, key words, Now you know,
  subscribe_end, goodbye "THAT'S ALL OF PRIMARY 5! / SEE YOU SOON!"). Mark Sentence cards: m101, m102, m103, read by Basil.
- `sound_cues.js`: calm sounds only, no zaps on hazards.
- `make_voice.py`: "hdb" added to EXTRA.

## Checks (22 Dec)
- Stills of every scene looked at (contact sheets); fixed: the RK clash (renamed RK28), the overload stack under the counter, chips clear
  of the key-word shelf, the SAFE HANDS card under the shelf, the payoff bubble, the TV meter position.
- `shot_rules.py`: **ALL RULES PASS** (152 shots, 0 cuts inside lines, longest 9.95 s, 2 moves). `face_cover_scan`: no face covered.
- Mix: -16.0 LUFS, 659.22 s.

## Rebuild
`/home/user/heart-tts/venv/bin/python make_voice.py` -> `python3 build_tl.py 1` -> `node dump_cues.js 1` -> `node song.js 1` ->
`node ../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `node ../kit/shot_check.js . out/shot_census.json .1` ->
`python3 ../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> (from explained2/) `node qa/face_cover_scan.js p5ep28ex 1 0-659.015`
-> `./run_render.sh` -> `/home/user/render_store/p5ep28ex_fix/p5ep28_ex.mp4` + `p5ep28_ex.srt`. Or `bash rebuild_and_upload.sh`.

## Upload
`production/youtube/fixed_uploads/p5ep28ex.json`: private, publishAt 2027-01-01T00:00:00Z, made for kids, both playlists
(PLNNQRWTNOoB8, PLPfEuT7l4KjI) right after P5 EP27 v2 (YxtppB4y3ng). Result: see the end of this file.
- 22 Dec: also zoomed three inserts (shots 21, 46, 117) so each cut changes enough of the picture; video checks then: holds PASS
  (longest 9.5 s), camera motion PASS, `shot_rules --video` ALL RULES PASS; 659.02 s, 1920x1080 60 fps, -16.1 LUFS, true peak -1.2 dBTP,
  0 decode errors; SRT 295 cues.
- **Uploaded 22 Dec: `sCCBrZ_fCUM`**: read back private, publishAt 2027-01-01T00:00:00Z, madeForKids true, thumbnail set; P5 playlist
  PLNNQRWTNOoB8 position 38 (after YxtppB4y3ng at 37), Explained PLPfEuT7l4KjI position 149 (after YxtppB4y3ng at 148). No older
  P5 EP28 video found; nothing deleted.
