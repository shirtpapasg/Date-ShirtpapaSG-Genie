# P4 EP20 "Heat Flow: Higher to Lower Temperature, Source of Heat | Does Cold Flow? | P4 EP20": the eighteenth new-style TheOneApp, Explained episode and the fourth with the cold open. STATE (30 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep20_explained_script.md`, v6: the cold open with Basil's
ice cube and its payoff; the four Mark Sentence cards each alone (card 1 after the ride, card 2 in the side by side after Momo's
"difference in temperature", card 3 after the side by side, card 4 after the answer); the spot the mistake on Momo's notes; the like and
subscribe end beat). The teacher (30 Nov): "once ready, you may continue for all videos on Primary 4 following the same concepts" (no
review round). The script's mentions of Pip's goggles are out of date: the buddies wear NO items (House-Rules).
**LIVE: https://youtu.be/g6_sm2Puky8** (30 Nov 2026 UTC; public, Made for Kids; both P4 playlists at position 20 after EP19
dWJTNBBCf08; the old no. 20 pOOtYopTKfo stays live). TheOneApp PR #312 (no. 20 edited in place, `was: 'pOOtYopTKfo'`, comb 20 = the key
words): MERGED.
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
Evidence: the stills (scratchpad `ep20x/`: `sh/` every 2 s before the render (147 frames), `fx/` every fixed shot, `v1/vsheet_*` every 2 s
from the first render, `cut/cutsheet_*` two frames per cut (68 cuts) from the final render), `qa/` (every check's output), the ffprobe line.
1. **Cold open: PASS.** 0:00 Basil holds an ice cube between his paws (his plain sitting painting, the cube in its own pixels), a drop
   falling, a shiver; DOES COLD / FLOW? and BRRR! in frame 0 (shot 1, the question on screen inside 5 s); his line (o001, 1.0 s: the cold is
   flowing into his paw); Momo "Basil, what are you doing?" (8.3 s); Pip (heat out of the ice?), Momo wonders; Heart: "Hello, I'm Heart!
   Hmm... does cold flow? Which way does heat flow? Let's investigate!" (h004, 16.8 s); his mistake leads to the pick (Basil picks 1).
2. **The pick: PASS.** Three numbered cards (1 COLD: ICE TO PAW · 2 HEAT: ICE TO PAW · 3 HEAT: PAW TO ICE), the ring (6 s + bell, 7.2 s
   scene), LOCKED IN!, the four-face score bar from the pick to the answer; the buddies reveal after the viewer with one line each (Basil 1,
   Pip 2, Momo 3); the cold-open buddy picks his wrong idea; the wrong idea rotates (EP18 Pip, EP19 Momo, EP20 Basil).
3. **ZOOM IN! (move 1): PASS.** The dive onto the cube in Basil's paws (shot 16); one idea at a time, lit / traced / labelled: HIGHER
   TEMPERATURE (the paw) · LOWER TEMPERATURE (the ice) part tags with plain lines; heat lines into the ice, one red-traced; LOSES HEAT ·
   GAINS HEAT tags, DRIP!; ✗ COLD FLOWS · ✓ ONLY HEAT FLOWS; the metal cup / box / sensors / data logger set-up labelled.
4. **The ride (move 2): PASS.** Heat Wave shrink in and POP! back (`TRS = "heat"`, the theme map: Heat); `shot_rules`: moves 2;
   `camera_motion_check` RESULT: PASS (moving shots 0 of 2 allowed outside the kit's two).
5. **Side by side: PASS.** The data logger's line graph (both lines red-traced, HOT WATER 60 °C, COLD WATER 20 °C) and the graph close on
   the meeting point (38 °C circled, the level part traced, SAME TEMPERATURE · NO MORE HEAT FLOW); THE FLAME | HOT TEA side by side (labels,
   "heat flows UP into the pot" | "heat flows OUT all round").
6. **Spot the mistake: PASS.** Momo's MY NOTES easel, one real mistake ("The heat keeps flowing after both reach the same temperature.": a
   different misconception from the cold open's "cold flows"); "Spot the mistake? Cross your arms!" and the ring (5 s count + bell); red
   strike through "keeps flowing after", then the green "stops flowing when"; Momo surprised in the ring and shy (oops) in every later shot of
   the beat; YOU +1, the buddies nothing (SCORE4 [1, 0, 0, 0] at the coin).
7. **The answer and the score: PASS.** Card 3 (THE ANSWER stamp), the paw and the ice with heat lines from the paw into the ice ("the paw
   LOSES HEAT to the ice"); YOU +1, Momo +1 (2 : 0 : 1 : 0).
8. **Say it with me: PASS.** Four P3 Mark Sentence cards, one sentence each, "1 of 4" ... "4 of 4", read by Momo (never Heart), each with
   her own "Say it with me!"; each alone right after the line or beat that shows its idea: card 1 after the ride (2:11), card 2 after Momo's
   "difference in temperature" (2:34), card 3 after the Sun (2:56), card 4 after the answer (4:01); never two back to back (cut sheet: each
   card's neighbours are other beats).
9. **The key-word shelf: PASS.** Top right under the score pill; the pills are exactly comb 20 (HIGHER TEMPERATURE, LOWER TEMPERATURE, SAME
   TEMPERATURE, HEAT FLOW, SOURCE OF HEAT), each pops with the "term" chime, holds 2.0 s and lands before the next cut (KWLAND: lands 70.72 /
   73.37 / 97.68 / 127.73 / 169.33 s, cuts 73.88 / 73.88 / 99.30 / 128.51 / 169.55 s).
10. **The close: PASS.** The payoff (4:09, Basil: heat lines from his paws into a new cube, the left one red-traced, DRIP!, "So THAT's how!");
   "Tell someone at home!"; the read-along (five); "Now you know!" held 2.1 s (284.0 -> 286.1) before the like and subscribe beat for
   grown-ups (`../subscribe_end.js`).
11. **Thumbnail: PASS.** Pip (his plain painting, no goggles) big at the left, surprised; a saturated icy teal burst; DOES COLD FLOW? (no
   answer); a big ice cube on a paw, drops and a ? (no heat lines, no arrows); the buddy and the colour differ from EP19 (Basil, violet).
   `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; the stills and sheets: Pip without goggles, Momo plain, Basil plain, only the teacher's paintings
   (shot_rules: all Basil draws `basil_*`, no code-drawn hat); the ice cube is a held prop, not worn; while he holds it Basil keeps his
   sitting painting (keepPose + noreact; census: 0 samples of a holding shot with another Basil pose), so it never vanishes; no broken or
   cut-off parts seen on any buddy shot.
13. **Shots and timing: PASS.** `shot_rules` ALL RULES PASS on the census and on the video (0 cuts inside lines, 0 cropped faces / bubbles /
   sound-words, longest shot 8.29 s, no near-duplicate cut, no frozen pose or still raised arm); every line under 8 s (longest 7.06 s, h004);
   `hold_check` longest hold 8.25 s, 0 over 10 s; `face_cover_scan`: no face covered; sound-words inside the frame, off faces.
14. **The file: PASS.** ffprobe `1920,1080,60/1,17603` (293.38 s); -16.1 LUFS, true peak -3.6 dBTP, 0 decode errors; music under the
   whole episode (the beds cover every scene, a soft calm bed under both countdown rings; no NaN, quietest second of the mix -29.6 dB).
15. **Science: PASS.** Heat flows from an object with a higher temperature to one with a lower temperature until both have the same
   temperature, then stops; cold does not flow (nothing is ever drawn flowing out of the ice or the cold water: every heat line goes from
   the paw into the ice, from the hot water through the metal cup into the cold water, from the flame up into the pot, out of the tea in all
   directions, from the Sun down); the paw loses heat (feels cold), the ice gains heat and starts to melt; the book's data logger set-up (a
   metal cup of hot water in a box of cold water, a sensor in each); the graph: the hot line falls from 60, the cold rises from 20, they meet
   at 38 °C and stay level; sources of heat: the flame, the hot tea, the Sun; no particles; every reading drawn = said (60, 20, 25, 30, 50,
   45, 38: steps, no flicker).
16. **Spelling list: PASS.** Five words, all real key words, the old no. 20 comb's pairs verbatim; `add_spell_clips.py --dry-run`: 5 pairs, 10
   lines, 10 already have Heart's clip, 0 to record; no sentence holds another form of its word (spell-complete test passes).
17. **Title: PASS.** "Heat Flow: Higher to Lower Temperature, Source of Heat | Does Cold Flow? | P4 EP20" (82 characters).
18. **Upload: PASS.** A new upload (no replaces / retire_old), public, Made for Kids (set by explained_upload.py); `--check`: both P4
   playlists at position 20 right after the live EP19 dWJTNBBCf08; chapters in the description (8, every one at least 10 s), the grown-ups
   line after the first paragraph.
19. **App: PASS.** TheOneApp no. 20 edited in place (`was: 'pOOtYopTKfo'`, eight moments, the old keys moved: O.heatFlow, M-01, M-04,
   mix:heat:5, lab:p4-7-1), comb 20 = the five key words; npm test 645 pass, 3 fail (208, 636, 639: as main); the website never deployed;
   PR #312 merged.

## Result
4:53 (293.38 s, 1920x1080, **60 fps**, 17603 frames), 69 staged shots, 2 camera moves. Uploaded 30 Nov 2026 as **g6_sm2Puky8**
(public, Made for Kids, the buddy thumbnail: Pip, icy teal burst, DOES COLD FLOW?), both P4 playlists at position 20 right after EP19
dWJTNBBCf08. Chapters in the description (0:00, 0:25, 1:02, 1:39, 2:21, 3:04, 3:40, 4:09); `apply_chapters.py --only g6_sm2Puky8`: 0 of 0.
Checks on the final video: shot_rules ALL PASS; hold_check longest 8.25 s, 0 over 10 s; camera_motion_check PASS; face_cover_scan no face
covered (census); -16.1 LUFS, true peak -3.6 dBTP, 0 decode errors; ffprobe 1920,1080,60/1. The first render failed one check on the video
only and was not uploaded: a near-duplicate cut at 124.78 s (the 38 °C cross-section -> the trio waving on the same two-colour
cross-section); the waving shot is now the cold water alone. Before the second render the holding Basil was also pinned to his sitting
painting (`keepPose` + `noreact`: a reaction or outcome pose would have made the cube vanish). TheOneApp PR #312 merged (npm test as
main: 208, 636, 639; a flaky algebra test 12 once, passes on re-run).

## 60 fps + chant fix, 4 Dec 2026 (`bash rerender60.sh 20`)
- Re-rendered at 60 fps (render.js already `FPS = +(process.env.FPS || 60)`), the committed `tl_p1.json` and cues kept byte-identical;
  voice clips re-made (largest length change 17 ms).
- **The one change besides the frame rate** (s3.js, the NOW YOU KNOW! card, as P4 EP4-6, EP17-19): the trio SAY "Now you know!" in
  their talking paintings (a hop on "Now") and the cheer bursts start when the chant ends (`nykEnd()` = u1305.end). Before the fix the
  census failed the mouth rule at u1305; after it ALL RULES PASS. Words, art, timeline, voices, music and length unchanged.
- **Live now: OdkGFrAAH_g** (public, Made for Kids, 2026-12-04), replaced **g6_sm2Puky8** (NEW VERSION first line, out of both P4
  playlists, Unlisted, never deleted). PLK9BW3T6kXx4 and PLPfEuT7l4KjI: index 22 in both (the old one's slot, after w_N_l9-rhi0).
  Title, description, tags, category 27 from the live copy (`upload_ex_60.json`); buddy thumbnail `thumb_buddy.jpg` (matches the live
  one, 0.12/255). set_buddy_thumbs.py: not in MAP; apply_chapters.py --only OdkGFrAAH_g: 0 of 0.
- Checks: ffprobe 1920,1080,60/1, 17603 frames; 293.383 s vs 293.383 s at 30 fps; -16.1 LUFS, true peak -3.7 dBTP; 0 decode errors;
  mix 0 NaN; shot_rules ALL PASS (census and video); hold_check longest 8.25 s; camera_motion_check PASS; no face covered. Compare
  sheet: the same pictures (1.2-3.1/255); the live copy's YouTube frames hq1-3 are the same shots (1.6, 8.7, 1.9; hq2 looked at: the
  same art, the camera a moment apart).
