# P4 EP11 "How to Measure Volume: Measuring Cylinder, Eye Level, Displacement | P4 Science": the ninth new-style TheOneApp, Explained episode. STATE (30 Nov 2026)
Built line for line from the build-ready script v2 (vault `Plans/videos/P4-new/p4_ep11_explained_script.md`, with Momo's spot-the-mistake);
the teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put them live" (later EP15; no review round).
**LIVE: https://youtu.be/Nl6slGCZGO4** (30 Nov 2026 UTC; both P4 playlists after JulvuEmao6s, position 11; TheOneApp PR #301, entry 11B +
its spelling comb + Heart's DISPLACES clips: merged, not deployed). Copied from `../p4ep10ex/` (the live 10B: the key-word shelf, the P3 Mark Sentence cards, the spot-the-mistake
easel / ring / strike, the buddy thumbnail) and changed only here; the one shared file changed is `../thumb_p4ex.js` (an entry added for
p4ep11ex). New here: `ep11art.js` (all the episode's code art).

## The episode
4:21 (END 261.0 s, 1920x1080, 30 fps). File in RAM: `/dev/shm/p4ep11ex/p4ep11_ex.mp4` (rebuilt by `rebuild_and_upload.sh` if missing).
64 staged shots, 2 camera moves (the ZOOM IN! dive onto the rock, the SHRINK! onto the rock). No GLITCH, no costumes, no guest: Pip in his
goggles (items_options C), Basil and Momo bare; no run poses (nobody runs).
Scenes: hook (a child's hand lowers a bumpy rock on a thin string into a 100 mℓ measuring cylinder of water, SPLOOSH!, the water climbs
from 50; HOW MUCH SPACE DOES THIS ROCK TAKE UP?, Heart at 0.3 s) + the trio beat (Basil holds a ruler against the rock: "I'll measure it
with my ruler!"; Pip turns the rock round: "Um... which side?") · welcome · pick (the cylinder at 50 mℓ, the rock lowered in, 80 mℓ; cards
1 80 mℓ, 2 50 mℓ, 3 30 mℓ, each with the rock and a small cylinder at that mark) + lock-in · picks (Basil 1, Pip 2, Momo 3) · ZOOM IN!
(VOLUME: the rock alone, its outline red-traced; the MEASURING CYLINDER, a trace up its side, mℓ tagged (millilitres); 1 mℓ = 1 cm³: a
1 cm cube of wood with its edges marked 1 cm and the same cube of water; the scale big: the marks from 50 to 60 traced one by one, each
small step 2 mℓ, TICK-TICK!; Pip at the curved surface; CURVED SURFACE (the water climbs the glass), the bottom of the curve traced on the
50 mark; EYE LEVEL: an eye level with the water, a dotted line to the bottom of the curve; Momo: but WHY?; the eye moves above, then below,
✗ from above, ✗ from below, WOBBLE!) · the ride (inside the cylinder: the glass walls, the big scale on the right wall (numbers on the glass,
never mirrored); the trio on top of the rock, Pip by the string; down into the water, SPLOOSH!; Basil and Momo watch it swirl aside; the
water streams up the gaps between the rock and the glass (arrows up); the level climbs past the trio, GLUG!; the rock fully under, the level
stops at 80, DING!; back outside: the rock in the cylinder at 80, a red bracket 50 to 80, 30 mℓ of water pushed up, DISPLACES pops, POP!)
· side by side (three eyes beside one cylinder; their lines of sight red-traced: ✗ FROM ABOVE, ✓ EYE LEVEL, ✗ FROM BELOW; BEFORE 50 mℓ vs
AFTER 80 mℓ, red traces along both curved surfaces; 80 mℓ − 50 mℓ = 30 mℓ = 30 cm³ (Momo the host); a BIG ROCK and a SMALL ROCK lowered
into two cylinders of 50 mℓ (SPLOOSH! SPLOSH!): 80 and 60; 30 mℓ and 10 mℓ displaced: MORE WATER DISPLACED, BIGGER VOLUME) · SPOT THE
MISTAKE (Momo's MY NOTES easel, line 1 "Volume is measured in millilitres." (a small cylinder marked mℓ), line 2 "Read at eye level, at the
top of the curved surface." (an eye beside a cylinder); SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring, 5 s, both lines big
beside it, Momo small and worried; "top" struck through in red, "bottom" written above it in green, the cylinder's curve traced, Pip says
why; Momo shy (oops) through the whole fix, Pip and Basil arms crossed; the cream MARK SENTENCE strip read by Basil; YOU +1 (arms crossed),
the buddies nothing) · the answer (card 3 THE ANSWER; cards 1 and 2: the water AND the rock / the water alone; YOU +1, Momo +1; Basil oops;
Pip "After, take away before!") · the four Mark Sentence cards (all read by Momo, her coral disc, one "Say it with me!"; card 1 flies in
over the set first; 2.5 s hold after each) · tell someone at home · the read-along (the shelf in the middle; three shots) · "Now you know!" + 4 s.
- **The key-word shelf: VOLUME, MEASURING CYLINDER, MILLILITRE, CUBIC CENTIMETRE, EYE LEVEL, DISPLACES = EXACTLY the 11B spelling comb**
  (TheOneApp spell-words.js 11B), six of the script's seven spelling words (CURVED SURFACE is a plain label: a 7-pill shelf is too tall).
  The Heart clip kit (vault `tools/kits/heart-spell-clips/`, on the vault's main from 30 Nov) gave EYE LEVEL's pair ("When you read a
  measuring cylinder, look at eye level and read at the bottom of the curved surface."); DISPLACES' clips were made with its
  `add_spell_clips.py` (listen check: "the recipe reproduces Heart's spelling voice") in the same TheOneApp PR; the other four are no. 11's
  pairs. The script's "millilitres" is shown and read as MILLILITRE (the list's word, as EP10's GRAM). Every spoken line is the script's.
  Pops: VOLUME (z102), MEASURING CYLINDER and MILLILITRE (z103), CUBIC CENTIMETRE (z104), EYE LEVEL (z108), DISPLACES (r108, the ride's last
  shot, back outside). **New here:** the ride slides the shelf aside shot by shot (`away: 1` on every ride shot but the last) instead of
  `SHELF_HIDE.ride`, so a word first said at the end of the ride can still pop. The read-along has three shots (six words: 1-2, 3-4, 5-6 +
  Well done!), `window.KWRC = { y0: 170, gap: 88, max: 1.5 }`. Note the shelf now reaches y 420: keep labels out of x > 1400, y < 430.
- **The art is code** (`ep11art.js`): `cylE11` (a 100 mℓ measuring cylinder: a mark every 2 mℓ, a number every 10, mℓ; the water's curved
  surface drawn true (it climbs the glass; the level is the BOTTOM of the curve); o.rock hangs a rock inside; o.trace {side, marks, men,
  lvl}; `cylY(v)`), `cylLevel` (the level while a rock goes in: it rises by the part under the surface, solved), `rockE11` / `rockShape` /
  `rockTopAt` (a bumpy rock, its outline for traces, its top for the riders' feet), `standE11` + `rigE11` (a lab stand holds the rock over
  the cylinder at the desk), `handE11`, `eyeE11` (blinks), `cubeE11` (o.dims, o.water), `rulerE11`, `rideWorld` / `rideRock` / `rideLevel`
  (the ride set: the same level rule, 10 px a mℓ), `cardPic11`, `easelE11` (Momo's notes: o.lit, o.strike on "top", o.fix "bottom" above it).
- Files: `script.py`, `make_voice.py` (EP10's, unchanged), `s1.js`, `s2.js`, `s3.js`, `ep11art.js`, `sound_cues.js`, `fixbub.py` (Momo's
  "Say it with me!", her line 2 over the easel, Basil's mark sentence and Pip's n104 kept at the scene's spot), `upload_ex.json`,
  `rebuild_and_upload.sh`, `thumb_buddy.jpg` (made by `../thumb_p4ex.js p4ep11ex`: Pip surprised, a blue burst (EP10 teal), HOW MUCH
  SPACE?, the rock on its string over the cylinder at 50 mℓ), `qa/`, `voice_json/`.

## Checks (qa/)
Before the render: `shot_rules` ALL RULES PASS on the census (0 cuts inside a line, 0 crops, longest shot 9.89 s (the pick insert: the
cylinder, then the cards), 2 moves; Basil only from his painted sprites; Pip's goggles whole); `face_cover_scan`: no face covered.
On the video (the second render): `shot_rules` ALL RULES PASS (the near-duplicate test included); `hold_check` longest hold 9.0 s (the
three eyes -> the lines of sight), 0 over 10 s; `camera_motion_check` PASS; `finish.txt` 261.0 s, -16.1 LUFS, true peak -3.7 dBTP, 0
decode errors, 7830 frames. The first render failed one check and was fixed: an 11.8 s hold (VOLUME on cream -> the MEASURING CYLINDER on a
pale blue: now on a dark teal backdrop); its cut sheets also showed Momo's head over the "R" of line 2 on the easel close (moved apart).
Visual review of the renders: the 2 s contact sheets and the four cut sheets (64 shots).
Visual review before the render: stills every 2 s (contact sheets), three rounds. Fixed: the ride set's top edge (dark band) and the scale
numbers cut at the frame edge or under the score bar (cameras moved); the pick insert's rock under the question (cylinder moved right,
lower start); "top of" run together on the easel (the space after "top"); Momo's line 2 bubble cut at the top; the fix shot's easel too
small and Pip's bubble squeezed onto the cylinder (bigger easel, bubble pinned); Basil's mark-sentence bubble under the shelf (Basil moved
to the left); the answer card 2 and Pip's "After, take away before!" bubble under the shelf; BEFORE / AFTER chips over the cylinders (moved
under); the cubes too small; SPLOOSH! / SPLOSH! / TICK-TICK! / WOBBLE! / DING! at the frame edge or over a cylinder; Momo's face under Pip in
the rise shot (spread); the EYE LEVEL pop flying across Momo's close-up (the cut later); Well done! over a face (the trio to the right);
Momo missing from her own line in the sum shot (she hosts it now).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
-> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh`.

## Result
Uploaded 30 Nov 2026 as Nl6slGCZGO4 (public, Made for Kids, the buddy thumbnail set, both P4 playlists at position 11 after EP10 Explained).
The old no. 11 KkbiCJj0h68 stays live. `apply_chapters.py --only Nl6slGCZGO4`: nothing to change (the chapters are in the description).
TheOneApp PR #301 (11B + the comb: volume, measuring cylinder, millilitre, cubic centimetre, eye level, displaces; 2 new Heart clips for
displaces) merged; npm test 643 pass, 3 fail (208, 634, 637, as main). No SHORT exception: the comb has 6 words.
- **For EP12+:** the Heart clip kit is on the vault's main (`tools/kits/heart-spell-clips/`): copy pairs from `new_pairs.json`, and make a
  missing word's clips with `add_spell_clips.py --check 6` in the same app PR. With six pills the shelf reaches y 420: keep labels out of
  x > 1400, y < 430. A word first said in the ride: use `away: 1` per ride shot instead of `SHELF_HIDE.ride`.
