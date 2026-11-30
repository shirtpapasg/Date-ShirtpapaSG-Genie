# P4 EP17 "Shape of Shadows: Triangular, Circular, Sundial | Can a Cone Make a Circle? | P4 Science": the fifteenth new-style TheOneApp, Explained episode. STATE (30 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep17_explained_script.md`, v3: the Mark Sentence cards spread
out; spot the mistake with Momo's notes). The teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put them
live" (later EP15 and on; no review round). **LIVE: RESULT_PENDING**
Copied from `../p4ep16ex/` (the key-word shelf, the P3 Mark Sentence cards, the spot-the-mistake easel / ring / strike, the buddy thumbnail)
and changed only here; the one shared file changed is `../thumb_p4ex.js` (an entry added for p4ep17ex). New here: `ep17art.js` (loaded after
`ep16art.js`; reuses litWall / SHC / e15Spot from ep15art.js, torchP / e13Warm from ep13art.js, rayP / beamP from ep14art.js, torchStand
from ep16art.js, polyD from ep8art.js).

## The episode
4:32 (END 272.08 s, 1920x1080, 30 fps). File in RAM: `/dev/shm/p4ep17ex/p4ep17_ex.mp4` (rebuilt by `rebuild_and_upload.sh`).
65 staged shots, 2 camera moves (the ZOOM IN! dive onto the hat, the SHRINK! onto the light rays at the bulb). No GLITCH, no costumes, no
guest: Pip in his goggles (items_options C), Basil and Momo bare; no run poses. Scenes: hook (the void deck wall at night, the party hat
side-on in the torch light, a clean TRIANGLE shadow, CAN A CONE MAKE A CIRCLE? from the first frame, Heart at 0.3 s; Basil: a triangle is a
triangle; Pip: unless we turn it?) · welcome (SHAPE pops) · pick (Momo turns the hat, tip to the torch, the wall hidden by a "?" panel;
cards 1 A TRIANGLE, 2 A CIRCLE, 3 A TINY DOT) + lock-in · picks (Basil 1, Momo 2, Pip 3) · ZOOM IN! (the side view: rays land on the hat's
side, it glows: THE PART THAT LIGHT SHINES ONTO; the hat as the torch sees it: a triangle, traced; its shadow: TRIANGULAR pops, traced; Momo:
but WHAT if...; the hat BOTTOM to the torch (the rim traced) | its CIRCULAR shadow (CIRCULAR pops, traced); Basil: one hat, two shapes?; the
hat turns on its stand, its shadow goes from a triangle through a teardrop to a circle) · **card 1** · the ride (the side view, the hat TIP
ON; SHRINK!; the trio on three rays; Basil's and Pip's rays land on the sloping sides, BONK!; rays all round the tip stop there (sparks);
Momo lands on the wall just outside the round shadow, DING!; only rays past the round edge reach the wall, the round shadow traced; POP! back
by the round shadow) · side by side (one hat, three ways: SIDE ON: TRIANGULAR · TIP TO THE LIGHT: CIRCULAR · BOTTOM TO THE LIGHT: CIRCULAR,
each a mini side view over its traced shadow; a beach ball three ways, three round shadows (Momo); the void deck lawn by day, the Sun the
source of light, the trio's shadows on the grass; MORNING | LATE AFTERNOON (EAST / WEST on the horizon, the Sun low, long shadows traced);
AROUND NOON (Pip, the Sun high, the shortest shadow); the Sun moves across the sky and Momo's shadow swings round to the OPPOSITE side
(OPPOSITE pops); a sundial whose rod's shadow moves round the marked dial (Basil; SUNDIAL pops)) · **cards 2, 3, 4** · SPOT THE MISTAKE
(Momo's MY NOTES easel: 1 "A cone can make a triangular / or a circular shadow." + a cone, a triangle and a circle; 2 "Around noon, my shadow
/ is the longest." + a stick figure under a high Sun with a long shadow; the ring 5 s; "the longest." struck in red, "the shortest." in green
while Basil says why, the little shadow shrinks; Momo shy (oops) throughout; Pip reads the cream MARK SENTENCE strip; YOU +1, the buddies
nothing) · the answer (card 2 THE ANSWER; the side view: the tip faces the light, the round bottom still blocks it, the round shadow traced;
YOU +1, Momo +1; Pip: the sides block the light too; Basil: I'll allow it, by the round shadow) · tell someone at home · the read-along (five
words, three shots) · "Now you know!" + 4 s.
- **Mark Sentence cards (v3, spread out):** all four read by Momo (coral disc), each with his own "Say it with me!" (m1s..m4s, EP11's Momo
  clip); card 1 after the ZOOM IN!, cards 2, 3 and 4 after the side by side (each intro over its own set: the zoom rig, the sundial, the
  morning lawn, the noon lawn). `MSC_PREV` = z108, s107, m102, m103. Footer "Primary 4 Science · Energy · Light: the shape of a shadow".
- **The key-word shelf = EXACTLY the 17B comb:** SHAPE (welcome, h004), TRIANGULAR (z104), CIRCULAR (z106), OPPOSITE (s106), SUNDIAL (s107).
  All five pairs are no. 17's verbatim (10 of 10 lines already have Heart's clips: the clip kit's `--dry-run`). `window.KWLAND`: every pop
  holds the full 2.0 s and lands before its cut.
- **The science pictures** (`ep17art.js`): the party hat is a REAL CONE in 3D (apex, round bottom, axis; FLAG 2: drawn closed); the camera
  sees it straight on; EVERY shadow is its projection from the bulb (the convex hull of the projected apex and rim), so side-on it is a
  triangle (the bulb level with the round bottom: a clean triangle), tip on or bottom on a circle, in between a teardrop. Side views (`rig17`)
  project on to a screen turned towards us; the edge rays end at the shadow's top and bottom; fan rays stop where they meet the hat's
  outline (`hitCone`). Outdoors: every shadow points AWAY from the Sun, length h / tan(the Sun's height) (`figShadow`), the Sun drawn on the
  straight line from the shadow's tip past the top of the head (`sunFor`); the Sun low in the east (left) in the morning, high around noon,
  low in the west (right) in the late afternoon; no clock times anywhere (FLAG 1). The sundial's rod shadow points away from the Sun and
  moves as it moves (`sundialP`). The ball: round from every side, its shadows a little bigger and up-left of it (the torch low in front).
- Files: `script.py`, `make_voice.py` (EP16's), `s1.js`, `s2.js`, `s3.js`, `ep17art.js`, `sound_cues.js`, `fixbub.py` (the four "Say it with
  me!" bubbles kept above Momo in the disc), `upload_ex.json`, `rebuild_and_upload.sh`, `thumb_buddy.jpg` (`../thumb_p4ex.js p4ep17ex`: Pip
  surprised, goggles whole, a sky-blue burst (EP16 coral), WHICH SHAPE?, the party hat in the torch beam, tip to the torch, a ? where its
  shadow would be: nothing of the answer), `qa/`, `voice_json/`.

## Checks (qa/)
Before the render: `shot_rules` ALL RULES PASS on the census (0 cuts inside a line, 0 crops, longest shot 8.30 s, 2 moves, every Basil draw
`basil_*`, no code hat, Pip's goggles whole); `face_cover_scan`: no face covered; the mix: no NaN, music under every second but the last.
Visual review before the render: a still at every shot's middle (65) and every 2 s (137), contact sheets. Fixed: the hat bottom view (only a
cream disc: now seen a little from the side so the pink cone shows behind its round bottom), the ball shadows (behind the balls: now up-left
of each, apart), the grass shadows (too thin to see: thicker), the morning / afternoon figures (bigger), the sundial's shadow (thin: wider,
the trace thinner), Momo's easel drawing (the long shadow pointed towards the Sun: the Sun now high on the other side), the riders on the
rays (Momo standing on Basil: spaced), the ring of stopped rays (a bigger hat, bigger sparks), the side-view screens (the dark wedge drawn
over the board cut the round shadow: the wedge now behind the board), the moving Sun (into the score bar's corner: Momo moved left, the arc
stops past noon), bubbles off cards and easels, BONK! inside the frame, the three panels popping in from the cut (a blank frame), the still
side-on hat (now a gentle sway).
RESULT_CHECKS_PENDING

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
-> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh`.

## Result
RESULT_UPLOAD_PENDING
