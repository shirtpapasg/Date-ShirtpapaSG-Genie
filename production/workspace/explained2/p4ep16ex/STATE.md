# P4 EP16 "Size of Shadows: Distance, Source of Light, Screen | How Do You Make a Shadow Bigger? | P4 Science": the fourteenth new-style TheOneApp, Explained episode. STATE (30 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep16_explained_script.md`, v3: the Mark Sentence cards spread
out; spot the mistake with Pip's notes). The teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put them
live" (later EP15, then EP16; no review round). **LIVE: https://youtu.be/1VadnajkzCU** (30 Nov 2026 UTC; both P4 playlists after 4iyIphTDlp0,
position 16; the old no. 16 yp6sv1oSdjY stays live). TheOneApp PR #306 (entry 16B + its comb, branched from main after #303-#305 merged):
OPEN, the merge was refused by the session's permission check.**
Copied from `../p4ep15ex/` (the key-word shelf, the P3 Mark Sentence cards, the spot-the-mistake easel / ring / strike, the buddy thumbnail)
and changed only here; the one shared file changed is `../thumb_p4ex.js` (an entry added for p4ep16ex). New here: `ep16art.js` (loaded after
`ep15art.js`; reuses litWall / SHC from ep15art.js, torchP / e13Warm from ep13art.js, rayP / beamP from ep14art.js).

## The episode
4:30 (END 270.09 s, 1920x1080, 30 fps). File in RAM: `/dev/shm/p4ep16ex/p4ep16_ex.mp4` (rebuilt by `rebuild_and_upload.sh`).
66 staged shots, 2 camera moves (the ZOOM IN! dive onto the paws' shadow, the SHRINK! onto the light rays at the bulb). No GLITCH, no
costumes, no guest: Pip in his goggles (items_options C), Basil and Momo bare; no run poses. Scenes: hook (the void deck wall at night,
Basil's paw-shadow dragon TINY in the torch light, HOW DO YOU MAKE A SHADOW BIGGER? from the first frame, Heart at 0.3 s; Basil wants a
GIANT dragon; Momo: a baby dragon, TEE-HEE!) · welcome (SIZE pops) · pick (cards 1 TORCH FURTHER AWAY, 2 PAWS CLOSER TO THE WALL, 3 TORCH
CLOSER TO THE PAWS: a side picture each with a faded ghost and an arrow, no shadow drawn) + lock-in · picks (Basil 1, Momo 2, Pip 3) ·
ZOOM IN! (the side view: SOURCE OF LIGHT · OBJECT · SCREEN tags, SCREEN pops; the screen traced; TWO DISTANCES: two red bars with end
ticks; bar 1 close, OBJECT TO SOURCE OF LIGHT, DISTANCE pops; bar 2 close, OBJECT TO SCREEN) · **cards 1 and 2** · Momo: but WHY? · LIGHT
RAYS fanning as straight red lines (LIGHT RAYS pops) · the ride (the dark room from the side, the torch far back; SHRINK!; Pip on the
top-edge ray, Basil a middle ray, Momo the bottom-edge ray; Basil's ray hits the paws, BONK!; the edge rays spread apart to the wall,
ZOOM!; Pip and Momo land at the top and bottom of the shadow on the wall, DING!, its edge traced; the torch slides closer, WHOOSH!, the
edge rays tilt wider; the bigger shadow between them, traced; POP! back by the GIANT dragon) · side by side (TORCH FAR | TORCH NEAR panels
with the bars and traced shadows; TORCH NEAR close, INCREASES pops; Pip: far away, decreases; SCREEN NEAR | SCREEN FAR panels; Momo;
Basil: move my paws?; the paws slide towards the torch, CLOSER TO THE TORCH · FURTHER FROM THE SCREEN, the shadow grows) · **card 3** ·
SPOT THE MISTAKE (Pip's MY NOTES easel: 1 "The size of a shadow depends / on two distances." + a torch, ball and screen with two bars; 2
"To make the shadow bigger, / move the screen / closer to the object." + a screen right up against a ball; the ring 5 s; "closer to the
object." struck in red, "further away from the object." written in green while Momo says why, the little screen slides away; Pip shy
(oops) throughout; Basil reads the cream MARK SENTENCE strip; YOU +1, the buddies nothing) · the answer (card 3 THE ANSWER; the side view
with the torch close, the short bar glowing, the big shadow traced; YOU +1, Pip +1; Momo oops; Basil's GIANT dragon, ROAR!; **card 4**) ·
tell someone at home · the read-along (five words, three shots) · "Now you know!" + 4 s.
- **Mark Sentence cards (v3, spread out):** all four read by Basil (teal disc), each with his own "Say it with me!" (m1s..m4s); cards 1 and 2
  at the end of the ZOOM IN! (before Momo's "But WHY"), card 3 after the side by side, card 4 after the answer. `MSC_PREV` = z106, m101,
  s107, a105. Footer "Primary 4 Science · Energy · Light: the size of a shadow".
- **The key-word shelf = EXACTLY the 16B comb:** SIZE (welcome, h004), SCREEN (z102), DISTANCE (z105; z104's "distances" is another form),
  LIGHT RAYS (z108), INCREASES (s102). All five pairs are no. 16's verbatim (10 of 10 lines already have Heart's clips: the kit's
  `--dry-run`). `window.KWLAND`: every pop holds the full 2.0 s and lands 0.4-2.1 s before its cut.
- **The science pictures** (`ep16art.js`): EVERY shadow is drawn to the ray geometry (`rig16`, `sizeK`): its height on the screen = the
  paws' height x (bulb to screen) / (bulb to paws), measured along the floor; the two edge rays run from the bulb past the top and bottom
  of the paws and end at the shadow's top and bottom; the shadow keeps the paws' outline (`DRAGON_D`, the same outline for the object, the
  shadow and the red traces). Set-ups: zoom x 2.0; torch far x 1.73 / near x 2.6; screen near x 1.6 / far x 2.36; the paws slide x 1.24
  -> 2.44; the answer x 2.64; the ride (560 px = 1 m) and the hook / end wall shots: torch 2.4 m from the wall, paws 0.4 m (x 1.2, the
  tiny dragon) and torch 0.7 m (x 2.33, the giant one). Crisp edges (FLAG 1). No umbra / penumbra, no angles.
- **The art is code** (`ep16art.js`, see its header): `DRAGON_D` / `shDragon` / `pawsP` (Basil's paws as a dragon head: swept-back horns,
  jaws, an eye gap; on the wall the arms run down as one long neck), `sizeK`, `bar16`, `torchStand`, `rig16` (o.wall, o.trace, o.traceScr,
  o.bars, o.fan, o.outer), `rigHits`, `easel16` + `miniRig`, `cardPic16`.
- Files: `script.py`, `make_voice.py` (EP15's), `s1.js`, `s2.js`, `s3.js`, `ep16art.js`, `sound_cues.js`, `fixbub.py` (the four "Say it with
  me!" bubbles, Momo's r105 on the wall shot, Basil's n106 strip line kept at the scene's spot), `upload_ex.json`, `rebuild_and_upload.sh`,
  `thumb_buddy.jpg` (`../thumb_p4ex.js p4ep16ex`: Basil surprised, a coral burst (EP15 lime), GIANT SHADOW?, the torch and Basil's tiny
  paw-shadow dragon on the lit wall), `qa/`, `voice_json/`.

## Checks (qa/)
Before the render: `shot_rules` ALL RULES PASS on the census (0 cuts inside a line, 0 crops, longest shot 8.06 s, 2 moves, every Basil draw
`basil_*`, no code hat, Pip's goggles whole); `face_cover_scan`: no face covered; the mix: no NaN, music under every second but the last.
Visual review before the render: a still at every shot's middle (66) and every 2 s (136), contact sheets. Fixed: the dragon shadow redrawn
(swept-back horns, the arms as one neck running out of the light, the wrist gap filled), the side-view shadow centred on the board with the
edge rays ending on it (it was cut off at the board's edge), every screen moved out from under the shelf and the score bar (rigs left,
the side-by-side panels lower), the card pictures bigger, the ride's torch moved in from the left edge, the riders spaced on their rays,
Basil's ray now reaching the paws, Momo's wall bubble off the shadow, the easel close-up with Pip at the right, the hook words on screen
from frame 0, sound-words and Basil's close-up inside the frame (shot_rules), SHRINK! / BONK! / ZOOM! off faces (face scan).
On the video (render 1): `hold_check` longest hold 7.75 s, 0 over 10 s; `camera_motion_check` PASS; `shot_rules` FAILED one
near-duplicate cut (the paws-slide insert -> card 3's intro, both a purple side view: 32 %). Fixed: card 3's intro now flies in over the
blurred lit wall with the GIANT dragon; only frames 4800-5100 (160-170 s) re-rendered (`render.js 1 3 160 170`) and spliced in (the video
re-encoded once, crf 17), then `finish.sh` again. On the final video: `shot_rules` ALL RULES PASS; `hold_check` longest hold 7.75 s
(10.25-18.00, the welcome), 0 over 10 s; `camera_motion_check` PASS; `finish.txt` 270.10 s, -16.1 LUFS, true peak -3.5 dBTP, 0 decode
errors, 8103 frames. Visual review of the render: a contact sheet every 2 s (135 frames) and the six cut sheets (65 cuts, every cut in a
gap between lines): nothing else to fix.

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
-> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh`.

## Result
Uploaded 30 Nov 2026 as 1VadnajkzCU (public, Made for Kids, the buddy thumbnail set, both P4 playlists at position 16 after EP15 Explained
4iyIphTDlp0). Chapters are in the description (0:00, 0:17, 0:54, 1:44, 2:15, 2:54, 3:31, 4:00); `apply_chapters.py --only 1VadnajkzCU`: 0 of
0 (the id is not in chapters_p3.json, so nothing to change). TheOneApp PR #306 (16B + the comb), npm test 643 pass, 3 fail (208, 634, 637,
as main); merge refused by the permission check: OPEN.
- **For EP17 (shadow shape):** `rig16` (any bulb / object / screen distances; the shadow is drawn from the edge rays), `DRAGON_D` (swap in
  another outline: the object, its shadow and its trace share one path), `bar16`, `torchStand`, `easel16` are ready to reuse.
