# P4 EP20 "Heat Flow: Higher to Lower Temperature, Source of Heat | Does Cold Flow? | P4 EP20": the eighteenth new-style TheOneApp, Explained episode and the fourth with the cold open. STATE (30 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep20_explained_script.md`, v6: the cold open with Basil's
ice cube and its payoff; the four Mark Sentence cards each alone (card 1 after the ride, card 2 in the side by side after Momo's
"difference in temperature", card 3 after the side by side, card 4 after the answer); the spot the mistake on Momo's notes; the like and
subscribe end beat). The teacher (30 Nov): "once ready, you may continue for all videos on Primary 4 following the same concepts" (no
review round). The script's mentions of Pip's goggles are out of date: the buddies wear NO items (House-Rules).
**LIVE: @@LIVE@@**
Copied from `../p4ep19ex/` (the key-word shelf, the P3 Mark Sentence cards, the spot-the-mistake easel / ring / strike, the cold open
recipe, the subscribe beat, `noitems.js`, the 60 fps `render.js`, the buddy thumbnail entry). Shared files used, not changed:
`../transitions.js` + `../transitions_sfx.js` (style **"heat", Heat Wave**: the theme map, Heat = P4 EP18-22), `../subscribe_end.js`,
`../qa/*`, `../kit/*`. Shared file changed: `../thumb_p4ex.js` (a new `p4ep20ex` entry only). Episode-local change: `lib.js` buddy0 takes
`o.held(name, t)` (a prop drawn inside the painting's own transform; nothing else changed).
The Help Desk by day is P4 EP11's set (bg `vd3` + `deskV3`); the science pictures are `ep20art.js` (see its header) on top of EP19's heat
lines (`heatLine19` / `heatOut19`), `vessel19`, `potE19` and EP17's `sunE17`.

## THE COLD OPEN AND THE PAYOFF (how EP20 builds them)
- **The ice cube in Basil's paws, with the plain painting only.** None of Basil's plain paintings has an open paw that holds something
  (pointing, waving, surprised and cheer raise a paw; thinking and oops touch his chin or head; arms_crossed folds them), but his SITTING
  (talking) painting has both paws meeting in front of his tummy, at sprite pixel (484, 476) on `spr/basil_sit_closed.png`. So the ice cube
  is drawn there, IN the painting's own transform: `lib.js` buddy0 now takes `o.held(name, t)` (drawn after the `<use>`, inside the same
  `<g>`), so the cube moves with his breathing, his pose pops, his hops and the shiver, and reads as held between the two paws.
  `ep20art.js heldIce20()` draws it only on `basil_sit_*` (a Basil holding the ice never changes pose: he hops, rocks and shivers instead),
  with drops falling from it, and for the payoff `o.lines` (heat lines from each paw into the cube) and `o.trace` (the red trace along the
  left line, in the painting's pixels). Because a speaking buddy always shows the sitting painting, he holds the cube while he talks too.
- **script.py:** scene `hook` = `("wait", .8)` first (the first frame plays before anyone speaks), o001 Basil ("BRRR! Feel that? The cold is
  flowing into my paw. Cold flows. Obviously."), o002 Momo "Basil, what are you doing?", o003 Pip (his own idea: heat coming out of the
  ice), o004 Momo wonders; scene `welcome` = Heart's h004 ("Hello, I'm Heart! Hmm... does cold flow? Which way does heat flow? Let's
  investigate!"). No key word pops in the cold open ("heat flow" is said there only as a verb; HEAT FLOW pops on the noun in the ride, as
  the script says). The payoff is its own scene `payoff` after card 4: `("mark", "ylines")` (heat lines grow from his paws into the cube,
  1.0 s, then the red trace), `("mark", "ydrip")` (DRIP!), then y101 "So THAT's how! My warm paw loses heat to the ice. Heat flows, not
  cold!".
- **Frame 0 (shot 1, INS):** Basil big at the left, the cube between his paws, a drop falling, a shiver (a fast 2 px rock); the bowl of ice
  cubes on the counter; DOES COLD / FLOW? slammed in by frame 0 and BRRR! in the air from frame 0 (the question words on screen inside 5 s).
- **The others arrive by a cut** (shot 2 WIDE: Momo and Pip already in front of the desk, Basil at the left with the cube, the bowl on the
  desk), one close-up each (shots 3-4), then Heart's wide (shot 5).
- **The payoff (shot 61, a WIDE: the scene opens on its wide):** the same Help Desk and the same bowl; Basil (sitting painting) holds a new
  cube; two orange heat lines grow from his paws into the cube, the left one red-traced; DRIP!; "heat flows: PAW to ICE" chip.
- **The spot the mistake is a different misconception** (Momo writes "The heat keeps flowing after both reach the same temperature." ->
  "stops flowing when"); Momo picked right (card 3), Basil (the cold-open buddy) picked his wrong idea (card 1), Pip picked 2.

## The episode
Scenes: the cold open · welcome · pick (Basil's paw and the cube big, a ?, "paw feels COLD"; 1 COLD: ICE TO PAW · 2 HEAT: ICE TO PAW ·
3 HEAT: PAW TO ICE (an ice cube, a palm-up paw and one plain arrow each; card 3 big on its own shot)) + lock-in · picks (Basil 1, Pip 2, Momo
3) · ZOOM IN! (move 1: the dive onto the cube in Basil's paws; the paw and the ice on a plain backdrop: HIGHER TEMPERATURE and LOWER
TEMPERATURE pop, part tags on the paw and the ice; heat lines from the paw INTO the ice, one red-traced, "the paw is WARMER"; LOSES HEAT
(so it feels cold) · GAINS HEAT (and starts to melt), drops and a puddle, DRIP!; Basil: nothing cold?; ✗ COLD FLOWS · ✓ ONLY HEAT FLOWS;
Momo: but WHEN?; the metal cup of hot water in the box of cold water, a sensor in each, the data logger (SAME TEMPERATURE pops)) · the
ride (move 2: Heat Wave shrink into the cup of hot water; the trio beside the hot sensor, its readout 60 °C; heat lines carry them through
the cup's metal wall into the cold water (WHOOSH!; HOTTER WATER · METAL CUP · COLDER WATER); Basil and Pip by the cold readout 20 -> 25 -> 30
°C (RISING); Momo points back at the hot readout 60 -> 50 -> 45 °C (FALLING); both readouts 38 °C, traced, DING!; "And the heat flow
stopped! POP!" (HEAT FLOW pops: the ride's one shot that keeps the shelf); Heat Wave POP! back) · card 1 · side by side (the data logger's
line graph: HOT WATER falls from 60 °C, COLD WATER rises from 20 °C, both traced; the graph close on the meeting point, the level part
traced: SAME TEMPERATURE, NO MORE HEAT FLOW; Momo: only when there's a DIFFERENCE in temperature) · card 2 · SOURCE OF HEAT (the hot tea,
heat lines out into the air and the table: SURROUNDINGS; SOURCE OF HEAT pops) · THE FLAME | HOT TEA · THE SUN over the void deck · card 3 ·
spot the mistake (Momo's notes; YOU +1) · the answer (card 3; the paw loses heat to the ice; YOU +1, Momo +1; Pip, then Basil) · card 4 ·
THE PAYOFF · tell someone at home · the read-along (five) · "Now you know!" (about 2 s) · the like and subscribe beat.
- **Mark Sentence cards:** four, read by Momo (her coral disc), each with her own "Say it with me!", EACH ALONE: card 1 after the ride
  (2:11), card 2 straight after Momo's "So heat flows only when there's a difference in temperature!" (2:34), card 3 after the Sun (2:56),
  card 4 after the answer (4:01); between cards 2 and 3 the source-of-heat beat (21 s); card 4 is followed by the payoff. Each intro is
  drawn LIVE over its own set (EP19: a frozen set froze a buddy), never the shot just before it. Footer "Primary 4 Science · Energy ·
  Heat: heat flow".
- **The key-word shelf = EXACTLY P4 comb 20 (TheOneApp):** HIGHER TEMPERATURE and LOWER TEMPERATURE (z102), SAME TEMPERATURE (z108), HEAT
  FLOW (r107), SOURCE OF HEAT (s104); the five pairs verbatim from the old no. 20 comb: `add_spell_clips.py --dry-run`: 5 pairs, 10 lines,
  10 already have Heart's clip, 0 to record. `window.KWLAND`: every pop holds 2.0 s and lands before its cut (lands 70.72 / 73.37 / 97.68 /
  127.73 / 169.33 s, cuts 73.88 / 73.88 / 99.30 / 128.51 / 169.55 s; the cuts after z102 and s104 sit late in their gaps for it).
- **No items:** `noitems.js`; Pip without goggles, Momo plain (her orange v2 paintings), Basil plain; nothing code-drawn on anyone (the ice
  cube is a prop held between his painted paws, not an item worn).
- **Fixes from the visual review before the render** (stills every 2 s, 147 frames, then each fixed shot again): the ZOOM IN!'s paw (a flat
  slab with two tiny fingers) redrawn as a real palm-up paw: a thumb and three clawed fingers curled round the cube, the fingers drawn again
  in front of the cube so it reads as gripped, the forearm running off the frame; the card pictures' paw (cut off by the picture box) moved
  in; the bowl of ice on the desk sat behind Momo's head in every Help Desk wide (it read as ice on her head): moved left, between Basil and
  Momo; the pick's MED cut Basil's paws and the cube off at the bottom: smaller, the ? moved off the chip; DOES COLD FLOW? moved right
  of Basil's bubble; the LOWER TEMPERATURE part tag appeared only after its shot had cut (now with the pop); "heat flows INTO the ice" and
  SAME TEMPERATURE / SOURCE OF HEAT pops moved off the shelf; the HOT WATER tag in the cup hidden by the sensor (moved down); the ride's wide
  had the trio standing in front of the data logger (now at the left on the desk) and the logger off the frame edge; the HEAT FLOW pop sat on
  Pip's bubble (moved up; the NO MORE HEAT FLOW chip there removed); the tea's heat lines were a duplicate pair (195° = -165°) and its lines
  into the table ran off the bottom edge; the flame | tea chip under the shelf; the Sun's lines now start at the shot (it held a still sky
  3.7 s) and reach the ground; Momo's fixed-line card touched her cheek; the payoff cut Basil's paws and the heat lines off at the bottom
  (smaller; the red trace drawn in his painting's pixels so it stays on the line through his hops); WHOOSH! and ZOOM! off Basil's face
  (face_cover_scan); Momo's raised cheer arm still 4.9 s on the ride's ribbon and Pip frozen 1.9 s under card 3's intro (shot_rules: the
  intros of cards 3 and 4 now draw their set live; Momo sits on the ribbon); Pip added as the small host of the flame | tea shot (rule iv:
  his line); the payoff scene opens on a WIDE; the read-along cuts moved (the first shot was 9.86 s).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
(60 fps) -> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh` (it also stops unless ffprobe reads
1920,1080,60/1).

## THE PRE-UPLOAD CHECKLIST (vault `Reference/Explained-Checklist.md`, copied and filled before the upload)
@@CHECKLIST@@

## Result
@@RESULT@@
