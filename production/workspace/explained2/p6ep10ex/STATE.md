# P6 EP10 (Explained, Socratic): How High Can the Skateboarder Go?

Status (2027-01-02): DONE. Rendered, checked, uploaded PRIVATE (scheduled 2027-01-05T00:00:00Z), committed.

- Script: `script.py` (spoken lines unchanged). Notes `SCRIPT_v2_socratic.md`, scenes `NEW_SCENES.md`.
- Template: `p6ep09ex/` (not edited). New art `p6e10art.js` (globals end in 910); shots in `s1.js`, `s2.js`, `s3.js`; sound `sound_cues.js`.
- Length: 643.96 s (10:44.0). 18 scenes, 148 shots, 154 lines, 205 marks.
- Voice: 330 files, none unaligned. Mix `out/mix_p1.wav` 644.16 s, -16.0 LUFS, 282 sound events.
- Checks: shot_rules ALL RULES PASS (0 cuts inside lines, 0 cropped faces/bubbles/sound-words, longest shot 8.89 s, 1 move = shared Spark Zap shrink). face_cover_scan: 1 one-sample run at 367.6 s (Momo under Basil during the POP! tumble). facing_scan: 0 annotated movers (skater facing checked by eye).
- Pre-render sheets: `/home/user/render_store/p6ep10ex_fix/prerender_sheet_01.jpg` to `_13.jpg` (built by `prerender_sheets.js` + `prerender_sheets.py`).
- `fixbub.py` keeps the scene's own bubble spot for the two cards and 8 close-ups where the layout put the bubble over the round picture.

## Stage B (done 2027-01-02)
- Video id `DCJNIJ1WP5U`. Read back: privacyStatus private, publishAt 2027-01-05T00:00:00Z, madeForKids true, selfDeclaredMadeForKids true, embeddable true, license youtube, duration PT10M44S, custom thumbnail present (maxres).
- Playlists: `PLLx5_NpB1UMI` position 21 and `PLPfEuT7l4KjI` position 153, each right after P6 EP9 (`Vs-WOSmMH2I`), once each.
- Files (not in git): `/home/user/render_store/p6ep10ex_fix/p6ep10_ex.mp4` (643.97 s, 1920x1080, 60 fps, 38638 frames, 208 MB), `p6ep10_ex.srt` (273 cues), `p6ep10_thumb.jpg`. `p6ep10_ex_v1_before_hold_fix.mp4` is the first render, which failed the checks below; kept, never uploaded.
- Upload data: `production/youtube/fixed_uploads/p6ep10ex.json`, sent with `explained_upload.py` directly.
- Thumbnail: entry `p6ep10ex` appended to the shared `../thumb_p4ex.js` (toy ramp with the marble, Pip, "HOW HIGH?"); make with `node thumb_p4ex.js p6ep10ex`. `thumb.js` in this folder is still the EP9 copy and is not used.
- Checks on the final film: finish.sh (-16.1 LUFS, peak -3.6 dBFS, 0 decode errors), hold_check 0 holds over 10 s (longest 9.25 s), camera_motion_check PASS, shot_rules with --video ALL RULES PASS (every cut changes the picture 35 % or more), shot_check 0 page errors, face_cover_scan no face covered, facing_scan no backwards movers.

## Framing changes after the Stage A sheets
Asked for by the coordinator: hook title moved clear of the 214 sign (`hookBig` x 700); energy bars lifted 110 px in shots 52, 56, 128 (`bdy` in `RU`, `ramp910`); shot 95 chip split in two lines.
Made after the first render failed hold_check (5 holds over 10 s) and shot_rules --video (6 cuts under 35 %). No spoken line and no camera move changed; all fixed framings:
- `OB(..., { left: 1 })` puts the panel on the right and the buddy on the left: shots 48, 54, 81, 109.
- Inserts 63 (kinetic energy bar) and 71 (sound energy) use the closer wheel view `VW(..., WV, WZ)` with the chips on the floor.
- Hook shot 1: classroom background drawn 1.05 bigger (`toySet` option `bgz`).
- POP! BACK shot (367 s): the trio stand wider apart (`rampWide` option `xs`) and the skater is 150 px further left (`backS`), so no face is under a neighbour.
