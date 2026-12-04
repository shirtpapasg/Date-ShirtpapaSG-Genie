# P4 EP19 "Heat and Temperature: Form of Energy, Gains Heat, Loses Heat | Which Cup Is Hotter? | P4 EP19": the seventeenth new-style TheOneApp, Explained episode and the third with the cold open. STATE (30 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep19_explained_script.md`, v6: the cold open with Momo's
big mug and its payoff; the four Mark Sentence cards each alone (card 1 inside the ZOOM IN!); the spot the mistake on Pip's notes; the like
and subscribe end beat). The teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put them live" (later
EP15 and on; no review round).
**LIVE: https://youtu.be/dWJTNBBCf08** (30 Nov 2026 UTC; public, Made for Kids; both P4 playlists at position 19 after EP18
hx2xNbC-1EQ; the old no. 19 hWOS74hn6Bk stays live). TheOneApp PR #311 (no. 19 edited in place, `was: 'hWOS74hn6Bk'`, comb 19 = the key
words): MERGED.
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

## THE PRE-UPLOAD CHECKLIST (vault `Reference/Explained-Checklist.md`, copied and filled before the upload)
Evidence: the stills (scratchpad `ep19x/`: `sh/` every 2 s before the render (144 frames), `fx*` every fixed shot, `vsheet_*` every 2 s
from the render, `cutsheet_*` two frames per cut (67 cuts) from the final render), `qa/` (every check's output), the ffprobe line.
1. **Cold open: PASS.** 0:00 Momo's paw on the big mug's handle, the mug just slid to her, the small cup pushed away (shot 1; WHICH CUP IS
   / HOTTER? and SLIDE! in frame 0, so the question is on screen inside 5 s); her line (o001, 0.95 s); Pip "Momo, what are you doing?" (6.8
   s); Basil (bigger is hotter), Pip doubts; Heart: "Hello, I'm Heart! Hmm... which cup is hotter? Let's investigate!" (h004, 15.9 s);
   her mistake leads to the pick (Momo picks 3).
2. **The pick: PASS.** Three numbered cards (1 THE BIG MUG · 2 THE SAME · 3 THE SMALL CUP), the ring (6 s + bell, 7.2 s scene), LOCKED IN!,
   the four-face score bar from the pick to the answer; the buddies reveal after the viewer with one line each (Basil 1, Pip 2, Momo 3);
   the cold-open buddy picks her wrong idea; the wrong idea rotates (EP17 Basil, EP18 Pip, EP19 Momo).
3. **ZOOM IN! (move 1): PASS.** The dive onto the big mug's thermometer; one idea at a time, lit / traced / labelled (the 60 °C level
   traced on the upright thermometer; HEAT chip and the heat lines; the milk's and the water's readings traced on the close stems; LOSES
   HEAT · GAINS HEAT part tags with plain lines; TEMPERATURE | HEAT side by side).
4. **The ride (move 2): PASS.** Heat Wave shrink in and POP! back (`TRS = "heat"`, the theme map: Heat); `shot_rules`: moves 2;
   `camera_motion_check` RESULT: PASS.
5. **Side by side: PASS.** BIG MUG 60 °C · SMALL CUP 60 °C (each reading traced, the "?" tags flip); the cooling graph and the warming graph
   (each line red-traced, ROOM TEMPERATURE 30 °C dashed); both graphs side by side, LOSES HEAT: goes DOWN | GAINS HEAT: goes UP.
6. **Spot the mistake: PASS.** Pip's MY NOTES easel, one real mistake ("Temperature is a form of energy.": a different misconception from
   the cold open's "a small amount is hotter"); "Spot the mistake? Cross your arms!" and the ring (5 s count + bell); red strike through
   "Temperature", then the green "Heat"; Pip surprised in the ring and shy (oops) in every later shot of the beat; YOU +1, the buddies
   nothing (SCORE4 [1, 0, 0, 0] at the coin).
7. **The answer and the score: PASS.** Card 2 (THE ANSWER stamp), the two cups at 60 °C and 60 °C, the pot beside them; YOU +1, Pip +1
   (2 : 1 : 0 : 0).
8. **Say it with me: PASS.** Four P3 Mark Sentence cards, one sentence each, "1 of 4" ... "4 of 4", read by Basil (never Heart), each with
   his own "Say it with me!"; each alone right after the line or beat that shows its idea: card 1 after "Temperature is a measure of how
   hot or cold an object is." (1:05), card 2 after the ZOOM IN! (1:44), card 3 after the ride (2:32), card 4 after the side by side
   (3:02); never two back to back.
9. **The key-word shelf: PASS.** Top right under the score pill; the pills are exactly comb 19 (TEMPERATURE, FORM OF ENERGY, GAINS HEAT,
   LOSES HEAT, SURROUNDINGS), each pops with the "term" chime and lands before the next cut (KWLAND: lands 31.44 / 77.97 / 85.18 / 90.51 /
   125.90 s, cuts 33.90 / 78.05 / 86.29 / 91.69 / 125.98 s).
10. **The close: PASS.** The payoff (4:03, Momo: a thermometer in each cup, both 60 °C, "So THAT's how!"); "Tell someone at home!"; the
   read-along (five); "Now you know!" held 2.0 s (278.1 -> 280.1) before the like and subscribe beat for grown-ups (`../subscribe_end.js`).
11. **Thumbnail: PASS.** Basil (his plain painting, no items) big at the left, surprised; a saturated violet-purple burst; WHICH IS
   HOTTER? (no answer); the big mug and the small cup with heat lines and a ?; the buddy and the colour differ from EP18 (Momo,
   orange-red). `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; the stills and sheets: Pip without goggles, Momo plain, Basil plain, only the teacher's paintings
   (shot_rules: every Basil draw `basil_*`, no code-drawn hat); no broken or cut-off parts seen on any buddy shot.
13. **Shots and timing: PASS.** `shot_rules` ALL RULES PASS on the census and on the video (0 cuts inside lines, 0 cropped faces /
   bubbles / sound-words, longest shot 9.14 s, no near-duplicate cut, no frozen pose or still raised arm); every line under 8 s (longest
   6.14 s); `hold_check` longest hold 9.25 s, 0 over 10 s; `face_cover_scan`: no face covered; sound-words inside the frame, off faces.
14. **The file: PASS.** ffprobe `1920,1080,60/1,17246` (287.43 s); -15.9 LUFS, true peak -3.5 dBTP, 0 decode errors; music under the
   whole episode (the beds cover every scene, a soft calm bed under both countdown rings; no NaN, quietest second of the mix -32.6 dB).
15. **Science: PASS.** Heat is a form of energy; temperature is a measure of how hot or cold an object is, in °C on a laboratory
   thermometer (red liquid); drinks from the same pot read the same, 60 °C; the milk GAINS heat (8 -> 25 °C) from the hot water, which
   LOSES heat (60 -> 48 °C): heat lines from the water into the carton; the hot cocoa loses heat to its surroundings (wiggly lines with
   arrowheads outward in all directions, into the air and the table); the iced drink gains heat from the warmer air (lines inward, 5 -> 15
   °C); both graphs level at room temperature 30 °C; no steam, no particles, no "cold flows"; every reading drawn = said.
16. **Spelling list: PASS.** Five words, all real key words, every pair already has Heart's clips (`add_spell_clips.py --dry-run`: 10 of
   10 lines have a clip); no sentence holds another form of its word (spell-complete test passes).
17. **Title: PASS.** "Heat and Temperature: Form of Energy, Gains Heat, Loses Heat | Which Cup Is Hotter? | P4 EP19" (93 characters).
18. **Upload: PASS.** dWJTNBBCf08: A new upload, public, Made for Kids (set by explained_upload.py), both P4 playlists right after the live
   EP18 hx2xNbC-1EQ, chapters in the description (8, every one at least 10 s), the grown-ups line after the first paragraph.
19. **App: PASS.** TheOneApp PR #311 (merged): no. 19 edited in place (`was: 'hWOS74hn6Bk'`, eight moments, the old keys moved), comb 19 = the
   five key words; npm test 645 pass, 3 fail (208, 636, 639: as main); the website never deployed.

## Result
4:47 (287.43 s, 1920x1080, **60 fps**, 17246 frames), 68 staged shots, 2 camera moves. Uploaded 30 Nov 2026 as **dWJTNBBCf08**
(public, Made for Kids, the buddy thumbnail: Basil, violet-purple burst, WHICH IS HOTTER?), both P4 playlists at position 19 right after
EP18 hx2xNbC-1EQ. Chapters in the description (0:00, 0:22, 0:57, 1:51, 2:38, 3:09, 3:42, 4:03); `apply_chapters.py --only dWJTNBBCf08`:
0 of 0. Checks on the final video: shot_rules ALL PASS; hold_check longest 9.25 s, 0 over 10 s; camera_motion_check PASS; face_cover_scan
no face covered (census); -15.9 LUFS, true peak -3.5 dBTP, 0 decode errors; ffprobe 1920,1080,60/1. The first render failed two checks on
the video only and was not uploaded: a 10.0 s hold (the cooling graph -> the warming graph: two dark panels with a white graph in the same
place; the warming graph is now on a pale blue with the glass at the left) and a near-duplicate cut at 65.12 s (card 1's intro was drawn
over the blurred shot before it; now over the Help Desk); the MILK label was also raised above the basin's rim; re-rendered. TheOneApp
PR #311 merged (npm test as main).

## 60 fps + chant fix, 4 Dec 2026 (`bash rerender60.sh 19`)
- Re-rendered at 60 fps (render.js already `FPS = +(process.env.FPS || 60)`), the committed `tl_p1.json` and cues kept byte-identical;
  voice clips re-made (largest length change 10 ms).
- **The one change besides the frame rate** (s3.js, the NOW YOU KNOW! card, as P4 EP4-6, EP17-18): the trio SAY "Now you know!" in
  their talking paintings (a hop on "Now") and the cheer bursts start when the chant ends (`nykEnd()` = u1305.end). Before the fix the
  census failed the mouth rule at u1305; after it ALL RULES PASS. Words, art, timeline, voices, music and length unchanged.
- **Live now: w_N_l9-rhi0** (public, Made for Kids, 2026-12-04), replaced **dWJTNBBCf08** (NEW VERSION first line, out of both P4
  playlists, Unlisted, never deleted). PLK9BW3T6kXx4 and PLPfEuT7l4KjI: index 21 in both (the old one's slot, after gP7rXXpz4W0; the
  first read-back of the big playlist lagged, a full re-read shows it right). Title, description, tags (12), category 27 from the live
  copy (`upload_ex_60.json`); buddy thumbnail `thumb_buddy.jpg` (matches the live one, 0.13/255). set_buddy_thumbs.py: not in MAP;
  apply_chapters.py --only w_N_l9-rhi0: 0 of 0.
- Checks: ffprobe 1920,1080,60/1, 17246 frames; 287.433 s vs 287.433 s at 30 fps; -16.1 LUFS, true peak -3.9 dBTP; 0 decode errors;
  mix 0 NaN; shot_rules ALL PASS (census and video); hold_check longest 9.25 s; camera_motion_check PASS; no face covered. Compare
  sheet: the same pictures (1.1-3.9/255); the live copy's YouTube frames hq1-3 are the same shots (2.6-11.3; looked at: the same art,
  the camera and mouth a moment apart).
