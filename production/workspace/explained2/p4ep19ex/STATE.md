# P4 EP19 "Heat and Temperature: Form of Energy, Gains Heat, Loses Heat | Which Cup Is Hotter? | P4 EP19": the seventeenth new-style TheOneApp, Explained episode and the third with the cold open. STATE (30 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep19_explained_script.md`, v6: the cold open with Momo's
big mug and its payoff; the four Mark Sentence cards each alone (card 1 inside the ZOOM IN!); the spot the mistake on Pip's notes; the like
and subscribe end beat). The teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put them live" (later
EP15 and on; no review round).
__RESULT_HEAD__
Copied from `../p4ep18ex/` (the key-word shelf, the P3 Mark Sentence cards, the spot-the-mistake easel / ring / strike, the cold open
recipe, the subscribe beat, `noitems.js`, the 60 fps `render.js`, the buddy thumbnail entry). Shared files used, not changed:
`../transitions.js` + `../transitions_sfx.js` (style **"heat", Heat Wave**: the theme map, Heat = P4 EP18-22), `../subscribe_end.js`,
`../qa/*`, `../kit/*`. Shared file changed: `../thumb_p4ex.js` (a new `p4ep19ex` entry only).
The Help Desk by day is P4 EP11's set (bg `vd3` + `deskV3`); the science pictures are `ep19art.js` (see its header) on top of EP18's
laboratory thermometer (`thermoE18`, `thClose`).

## THE COLD OPEN AND THE PAYOFF (how EP19 builds them; EP20 on can copy this)
- **script.py:** scene `hook` = `("wait", .8)` first (the first frame plays its action before anyone speaks), o001 Momo (her wrong idea,
  cheerful: "The big mug for me! The small cup has all the heat squeezed in. Too hot!"), o002 Pip "Momo, what are you doing?", o003 Basil
  (his own wrong idea: "Bigger is hotter."), o004 Pip doubts; scene `welcome` = Heart's one line h004 ("Hello, I'm Heart! Hmm... which cup
  is hotter? Let's investigate!"). No key word is said in the cold open, so the first pop (TEMPERATURE) is in the pick (l103), where the
  shelf shows. The payoff is its own scene `payoff` after the answer: `("mark", "ydip")` (a thermometer lowers into each drink, 1.6 s,
  SPLOSH!), `("mark", "yding")` (both red liquids stop at 60: DING! in the gap), then y101 "So THAT's how! Sixty and sixty: same pot, same
  temperature. Any cup will do!".
- **AN ACTION WITH A PAW, with the painted poses only.** A speaking buddy always shows the talking (sit) painting, and Momo's sit painting
  has her paws crossed, so she cannot hold anything while she talks. So the action is staged BEFORE her line: frame 0 shows her POINTING
  painting with the paw tip exactly on the big mug's handle (`sprPt(who, x, y, h, px, py, pose)` now takes a pose; Momo's pointing paw tip
  is sprite pixel (519, 247) on `spr/momo_pointing.png`), the mug easing the last 70 px towards her with speed lines, SLIDE! in the air
  from frame 0, the small cup pushed away (its own speed lines), WHICH CUP IS / HOTTER? slammed in by frame 0. At 0.95 s her line starts and
  the talking painting takes over (the series' usual pose pop). In the payoff she points at the small cup after her line (the same
  pointing painting), never touching or sipping a hot drink (the script's rule).
- **The others arrive by a CUT** (shot 2 WIDE: Pip and Basil already in front of the desk, Momo behind it with the big mug), one close-up
  each (shots 3-4), then Heart's wide (shot 5).
- **The payoff (shot 60, a WIDE: the scene opens on its wide):** the same Help Desk and the same two drinks; a thermometer on its clamp stand
  lowers into each (bulbs in the cocoa), both red liquids creep 54 -> 60 and stop, DING!, both readings red-traced and chipped 60 °C; the
  small cup is the one nearer Momo (she points at it: "Any cup will do!").
- **The spot the mistake is a different misconception** (Pip writes "Temperature is a form of energy." -> "Heat"); Pip picked right
  (card 2), Momo (the cold-open buddy) picked her wrong idea (card 3), Basil picked 1 (his own cold-open idea).

## The episode
Scenes: the cold open · welcome · pick (a grown-up's hand pours the same pot into the big mug, then the small cup: "a minute ago"; 1 THE
BIG MUG · 2 THE SAME · 3 THE SMALL CUP, TEMPERATURE pops above the cards) + lock-in · picks (Basil 1, Pip 2, Momo 3) · ZOOM IN! (move 1:
the dive onto the big mug's thermometer; TEMPERATURE: how hot or cold an object is (an upright thermometer at 60 °C, COLD ... HOT); card
1; HEAT: heat lines leaving the mug in all directions (FORM OF ENERGY pops); cold milk in a basin of hot water: the milk's thermometer
8 -> 25 °C (GAINS HEAT pops), the water's 60 -> 48 °C (LOSES HEAT pops); Momo: but WHERE?; heat lines from the hot water into the
carton, LOSES HEAT · GAINS HEAT; TEMPERATURE: WHAT WE MEASURE | HEAT: WHAT MAKES IT CHANGE) · card 2 · the ride (move 2: Heat Wave
shrink onto the cocoa; the trio ride a wiggly heat ribbon; heat lines out of the mug in all directions into the AIR and down into the
TABLE (SURROUNDINGS pops: the ride's one shot that keeps the shelf); Basil and Momo on the rim watch the thermometer fall 60, 50, 40
(TICK-TICK...); the mug from above, its lines thinning (LOSES HEAT); the iced milo, heat lines from the air INTO the glass (FWOOSH!), its
thermometer 5 -> 15 °C (GAINS HEAT); "Time to get out! POP!"; Heat Wave POP! back) · card 3 · side by side (the "?" tags flip: BIG MUG 60
°C · SMALL CUP 60 °C, traced; Pip: the same!; the cooling graph 60 -> ROOM TEMPERATURE 30 °C; the warming graph 5 -> 30 °C; both side by
side: LOSES HEAT: goes DOWN | GAINS HEAT: goes UP, both end at ROOM TEMPERATURE) · card 4 · spot the mistake (Pip's notes; YOU +1) · the
answer (card 2; the two cups at 60 °C, the pot beside them; YOU +1, Pip +1; Momo, Basil) · THE PAYOFF · tell someone at home · the
read-along (five) · "Now you know!" (about 2 s) · the like and subscribe beat.
- **Mark Sentence cards:** four, read by Basil (teal disc), each with his own "Say it with me!", EACH ALONE: card 1 inside the ZOOM IN!
  straight after Heart's "Temperature is a measure of how hot or cold an object is." (1:05), card 2 after the ZOOM IN! (1:44), card 3 after
  the ride (2:32), card 4 after the side by side (3:02); between cards 1 and 2 the whole heat beat (35 s), and so on. Footer "Primary 4
  Science · Energy · Heat: heat and temperature".
- **The key-word shelf = EXACTLY P4 comb 19 (TheOneApp):** TEMPERATURE (l103), FORM OF ENERGY (z103), GAINS HEAT (z104), LOSES HEAT
  (z105), SURROUNDINGS (r103); pairs verbatim from no. 18 (temperature), the old no. 19 (form of energy, gains heat, loses heat) and no. 20
  (surroundings): `add_spell_clips.py --dry-run`: 10 of 10 lines already have Heart's clip. `window.KWLAND`: every pop lands before its cut.
- **No items:** `noitems.js`; Pip without goggles, Momo plain (her orange v2 paintings), Basil plain; nothing code-drawn on anyone.
- **Fixes from the visual review before the render** (stills every 2 s, 144 frames, then each fixed shot again): the on-screen words broken
  by a code rename (MUG/CUP constants clashed with ep8art.js: renamed MUG19/CUP19, the strings restored); the TEMPERATURE thermometer
  turned upright (lying across, its numbers read sideways); the clamp stands' poles invisible (a gradient on a vertical line has a zero-width
  box: solid grey now); the milk carton too small and hidden in the basin (bigger; its thermometer goes in behind the carton's front; the
  MILK label above the water line); heat lines that started in the AIR round the carton (now they start IN the hot water); the milk's
  close-up stem out from under the shelf pills; the two cups' stands and thermometers moved left, clear of the shelf; the graphs' props
  moved down, clear of the shelf; the graphs' ROOM TEMPERATURE label on the side away from the line and the 5 °C label off the axis; the
  easel's missing space ("Temperatureis": SVG drops a leading space) and the green "Heat" cut off by its clip; the pour (the pan's lip right
  over each drink); Momo moved right in the zoom wide, the POP! destination and the home wide (she hid the small cup); TICK-TICK... and
  FWOOSH! off faces and bubbles; the payoff restaged (the small cup nearer Momo, both stands at the left of each drink, the right-hand
  thermometer and its chip out of the frame edge and the shelf; no cup slide: it would have hidden a stand); bubbles kept at the scene's
  spot (s105, n102); card 4's intro set drawn live (Momo frozen 1.8 s in a frozen picture); the tiny riders spread along one heat line
  (face_cover_scan: Momo under Pip, and SURROUNDINGS' flight over Basil).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
(60 fps) -> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh` (it also stops unless ffprobe reads
1920,1080,60/1).

__CHECKLIST__
