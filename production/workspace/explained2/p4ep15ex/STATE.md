# P4 EP15 "How Are Shadows Formed? Light Travels in Straight Lines | P4 Science": the thirteenth new-style TheOneApp, Explained episode. STATE (30 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep15_explained_script.md`, v2 with Basil's spot-the-mistake,
**v3: the Mark Sentence cards spread out**). The teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put
them live" (later EP15; no review round). **LIVE: https://youtu.be/4iyIphTDlp0** (30 Nov 2026 UTC; both P4 playlists after atDwlSZn5II,
position 15; the old no. 15 sBZGcC9Bl2M stays live). TheOneApp PR #305 (entry 15B + its comb): OPEN, the merge was refused by the session's
permission check; it is branched from PR #304's head `p4-14b-how-we-see`, so it carries 13B and 14B too (merge #303, #304, then #305).
Copied from `../p4ep14ex/` (the key-word shelf, the P3 Mark Sentence cards, the spot-the-mistake easel / ring / strike, the buddy thumbnail)
and changed only here; the one shared file changed is `../thumb_p4ex.js` (an entry added for p4ep15ex). New here: `ep15art.js` (loaded after
`ep14art.js`; reuses torchP / mirrorP / e13Warm from ep13art.js and rayP / beamP from ep14art.js).

## The episode
4:29 (END 269.44 s, 8084 frames, 1920x1080, 30 fps). File in RAM: `/dev/shm/p4ep15ex/p4ep15_ex.mp4` (rebuilt by `rebuild_and_upload.sh`).
67 staged shots, 2 camera moves (the ZOOM IN! dive into the head of Pip's torch, the SHRINK! onto one ray). No GLITCH, no costumes, no guest:
Pip in his goggles (items_options C), Basil and Momo bare; no run poses. Scenes: hook (the void deck wall at night lit by a torch, a shadow
bird flapping across it (two wrists below: made by paws), WHY DOES A SHADOW FORM? from the first frame, Heart at 0.3 s; Momo's shadow bunny,
BOING!; Basil's "fearsome dragon" is a lizard, ROAR! (a comic kazoo); Pip: that's a lizard) · welcome (the trio at the lit wall, Pip's torch
on a stool) · pick (cards 1 WOODEN BOARD, 2 TRACING PAPER, 3 CLEAR GLASS, each lit as named; SHADOW pops) + lock-in · picks (Basil 1, Momo 2,
Pip 3) · ZOOM IN! (the torch's rays as straight red lines: STRAIGHT LINES pops; Momo's paw in the rays, the rays that hit it stop, red trace,
"the paw BLOCKS the light"; the side view torch / paw / screen: the paw-shaped shadow behind it, traced; Momo: why doesn't it bend round?;
rays straight past the paw's edge vs ✗ a dashed curve; COMPLETELY (board) | PARTIALLY (tracing paper) blocked: BLOCKED pops; Basil: is a
shadow my reflection?; REFLECTION (a mirror, the ray bouncing back) | SHADOW) · **card 1** · the ride (the torch big, its rays as glowing
beams; SHRINK!; no steering, ZOOM!; the rays beside them hit Momo's huge paw and stop, BONK!; their ray just misses the paw, on to the wall;
DING! on the lit wall beside the paw-shaped shadow; the patch traced, no rays reach it; POP! back to size) · side by side (the row on a bench;
then each in the side view: WOODEN BOARD dark shadow (opaque), TRACING PAPER faint (translucent), CLEAR GLASS very faint (transparent), each
term popping as its bracketed label appears; Pip: even glass; STRAIGHT TUBE vs BENT TUBE, CLICK!; light out of the straight one only, red
traces along both; inside the bend: the ray stops at the tube's wall) · **cards 2 and 3** · SPOT THE MISTAKE (Basil's MY NOTES easel: 1
"Light travels in straight lines." + a torch with straight rays, 2 "A shadow forms / on the same side as the torch." + torch, shadow, paw;
the ring 5 s; the second row struck in red, "behind the object, away from the torch." written under it in green while Momo says why, the
little shadow slides to the far side of the paw; Basil shy (oops) throughout; Pip reads the cream MARK SENTENCE strip; YOU +1, the buddies
nothing) · the answer (card 1 THE ANSWER; the three shadows in a row, the dark one traced; YOU +1, Basil +1; Momo oops; Basil's dragon
again, ROAR!; **card 4**) · tell someone at home · the read-along (six words, three shots) · "Now you know!" + 4 s.
- **Mark Sentence cards (v3, spread out; as EP14):** all four read by Pip (purple disc), each with his own "Say it with me!" (m1s..m4s);
  card 1 after the ZOOM IN! (A shadow is formed when light is completely or partially blocked by an object.), 2 and 3 after the side by side
  (Light travels in straight lines. / An object that lets some light through makes a faint shadow.), 4 after the answer (An object that
  blocks all the light makes a dark shadow.). `MSC_PREV` = z109, s108, m102, a105. Footer "Primary 4 Science · Energy · Light: shadows".
- **The key-word shelf = EXACTLY the 15B comb:** SHADOW, STRAIGHT LINES, BLOCKED, OPAQUE, TRANSLUCENT, TRANSPARENT, in the order first said or
  shown (SHADOW at the pick's "darkest shadow": the shelf is hidden in the hook, as EP12 popped MASS; OPAQUE / TRANSLUCENT / TRANSPARENT as
  their bracketed labels appear, s102-s104). The script's read-along named STRAIGHT LINES, BLOCKED, DARK SHADOW, FAINT SHADOW (not in the
  list): the shelf, the read-along and the comb are one list of six. All six pairs are no. 15's verbatim (12 of 12 lines already have
  Heart's clips: the kit's `--dry-run`). Heart's read-along "Opaque." is respelt "Oh-pake." (P3 EP11: Kokoro's own came out "oh-pack").
  `window.KWLAND`: every pop holds the full 2.0 s and lands 0.3-1.8 s before its cut.
- **The science pictures** (`ep15art.js`): rays are straight red lines with arrowheads (from the torch onwards); a shadow forms behind the
  object, on the side away from the torch, where the rays cannot reach (side view: the region behind the object darkened, the outline on the
  screen); the shadow's outline is the object's (no sizes compared); wood dark (.86), tracing paper faint (.4: thin faint rays through it),
  clear glass very faint (.12); light out of the straight tube only. No umbra / penumbra, refraction or absorption.
- **The art is code** (`ep15art.js`, see its header): `litWall`, `shBird` / `shBunny` / `shLizard` / `shPaw`, `pawP` + `PAW_D`, `boardP`
  (wood / paper / glass, `BOARD_D`), `sideRig`, `frontShadow`, `tubeP` + `TUBE_C`, `easelE15`, `cardPic15`.
- Files: `script.py`, `make_voice.py` (EP14's), `s1.js`, `s2.js`, `s3.js`, `ep15art.js`, `sound_cues.js` (note: `flap` needs a value),
  `fixbub.py` (the four "Say it with me!" bubbles), `upload_ex.json`, `rebuild_and_upload.sh`, `thumb_buddy.jpg` (`../thumb_p4ex.js
  p4ep15ex`: Momo surprised, a lime burst (EP14 purple), WHICH SHADOW?, the torch and the three objects on a lit wall, no shadows drawn so
  nothing of the answer), `qa/`, `voice_json/`.

## Checks (qa/)
Before the render: `shot_rules` ALL RULES PASS on the census (0 cuts inside a line, 0 crops, longest shot 8.55 s, 2 moves, every Basil draw
`basil_*`, no code hat, Pip's goggles whole); `face_cover_scan`: no face covered.
Visual review before the render: stills every 2 s (135, contact sheets) plus spot checks. Fixed: the bird shadow (redrawn as the two-paw
flying bird), chips and bubbles under the shelf (moved), the paw in the reflection panel off frame, the ray past the paw's edge crossing the
toes (lowered paw), the tubes too long for half a frame (stacked), the torches cut at the left edge (moved in), the bent tube's card
floating high (lowered), the easel's little drawing order (torch, shadow, paw), the BONK! under Basil's bubble, Basil cropped at the right
in four close-ups and the row (shot_rules), Momo missing from her own tube line (added), `flap` cue with no value (silent NaN mix).
On the video (render 1): `shot_rules` ALL RULES PASS; `hold_check` longest hold 9.25 s (the tracing-paper and clear-glass side views read as
one picture), 0 over 10 s; `camera_motion_check` PASS; `finish.txt` 269.47 s, -16.1 LUFS, true peak -3.2 dBTP, 0 decode errors, 8084
frames. Visual review of the render: a contact sheet every 2 s and the six cut sheets (66 cuts): nothing to fix.

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
-> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh`.

## Result
Uploaded 30 Nov 2026 as 4iyIphTDlp0 (public, Made for Kids, the buddy thumbnail set, both P4 playlists at position 15 after EP14 Explained
atDwlSZn5II). `apply_chapters.py --only 4iyIphTDlp0`: nothing to change (chapters in the description: 0:00, 0:17, 0:51, 1:38, 2:07, 2:55,
3:29, 3:57). TheOneApp PR #305 (15B + the comb), npm test 643 pass, 3 fail (208, 634, 637, as main); merge refused: OPEN.
- **For EP16+ (shadow size and shape):** `sideRig` (torch / object / screen, the shadow from the edge rays: move `ox` to change its size),
  `frontShadow`, `litWall`, `pawP`, `boardP` are ready to reuse.
