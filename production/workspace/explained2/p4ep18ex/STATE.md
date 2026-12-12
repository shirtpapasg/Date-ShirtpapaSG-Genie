# P4 EP18 "Temperature: Degree Celsius, Sense of Touch | Can Your Paws Measure Temperature? | P4 EP18": the sixteenth new-style TheOneApp, Explained episode and the second with the cold open. STATE (30 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep18_explained_script.md`, v5 + the v6 build note: the
cold open with Pip's paw thermometer and its payoff; the Mark Sentence cards spread out, each alone; the spot the mistake on Basil's notes;
the like and subscribe end beat). The teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put them live"
(later EP15 and on; no review round).
**LIVE: https://youtu.be/hx2xNbC-1EQ** (30 Nov 2026 UTC; public, Made for Kids; both P4 playlists at position 18 after EP17 v2
QfiVqBOuTdk; the old no. 18 2rn6ux4RFdM stays live). TheOneApp PR #310 (no. 18 edited in place, `was: '2rn6ux4RFdM'`, comb 18 = the key
words): MERGED.
Copied from `../p4ep17ex/` (the key-word shelf, the P3 Mark Sentence cards, the spot-the-mistake easel / ring / strike, the cold open
recipe, the subscribe beat, the buddy thumbnail entry, and EP17 v2's `noitems.js` and 60 fps `render.js`). Shared files used, not changed:
`../transitions.js` + `../transitions_sfx.js` (style **"heat", Heat Wave**: the theme map, Heat = P4 EP18-22), `../subscribe_end.js`,
`../qa/*`, `../kit/*`. Shared file changed: `../thumb_p4ex.js` (a new `p4ep18ex` entry only).
The Help Desk by day is P4 EP11's set (bg `vd3` + `deskV3`); the science pictures are `ep18art.js` (see its header).

## THE COLD OPEN AND THE PAYOFF (as EP17's recipe; what EP18 adds)
- **script.py:** scene `hook` = o001 Pip (his wrong idea, cheerful: "Paw in the tap water. Twenty degrees! My paw is as good as a
  thermometer."), o002 Basil "Pip, what are you doing?", o003 Momo agrees, o004 Basil doubts; scene `welcome` = Heart's one line h004
  ("Hello, I'm Heart! Hmm... can your paws measure temperature? Let's investigate!"), which carries the first key word TEMPERATURE (the
  shelf is hidden in `hook`). Pip's "thermometer" in o001 is said while the shelf is hidden, so THERMOMETER pops at its next mention (z103).
  The payoff is its own scene `payoff` after card 4: `("mark", "ydip")` (the thermometer lowers into the tap water on its stand, 1.6 s,
  SPLOSH!), `("mark", "yding")` (the red liquid stops at 30: DING! in the gap), then y101 "So THAT's how! A thermometer, not a paw:
  thirty degrees Celsius, not twenty!".
- **A PAW IN THE WATER with the painted poses only:** the buddy stands behind the bowl in his plain SIT painting (the talking painting,
  so his mouth moves while he speaks; `noreact: true` keeps that painting) and the bowl is drawn in two layers round him
  (`bowlE18(...)` returns `{ back, front }`): the bowl's back, the buddy, the table's front (hides the lower body), then the water's front
  and the glass, so the paw below the surface is seen through the water. `sprPt(who, x, y, h, px, py)` puts a painting's pixel on the
  screen (the paws measured on the sit paintings: Pip's right paw (625, 425); Basil's (440, 512) and (535, 498)); the bowl's water surface
  is placed above the paw. Used for Pip (shot 1, shot 2: one paw in the tap water), Basil (shot 7: one paw in the iced bowl and one in the
  warm bowl, the two bowls touching between his paws; shots 8 and 36: both paws in the middle bowl).
- **The first frame (shot 1, INS):** the Help Desk close (blurred), Pip big behind the tap-water bowl with his paw in it, the warm and
  iced bowls further back, CAN YOUR PAWS / MEASURE TEMPERATURE? slammed in by frame 0, SPLOSH! already in the air at frame 0 (and again
  on "Paw"), ripples round the paw.
- **The others arrive by a CUT** (shot 2 WIDE: Basil and Momo already in front of the desk; Pip behind it, his paw still in the bowl),
  one close-up each (shots 3-4), then Heart's wide (shot 5).
- **The payoff (shot 61, a WIDE: the scene opens on its wide):** the same desk and the same tap-water bowl; the thermometer on its stand
  lowers in (bulb fully in, clear of the bowl), the red liquid creeps 28 -> 30 and stops, DING!, the reading red-traced, 30 °C; Pip
  stands on the desk with his eye EXACTLY level with the 30 mark (his sit painting's eye at sprite (612, 232) placed on the line of the
  reading) and a dashed sight line from his eye to the bottom of the curved surface.
- **The spot the mistake is a different misconception** (Basil reads too soon: "as soon as the bulb goes in" -> "when the red liquid stops
  rising or falling"); Basil picked right (card 1), Pip (the cold-open buddy) picked his wrong idea (card 2).

## The episode
Scenes: the cold open · welcome · pick (Basil, one paw in ICED and one in WARM: BRRR! AHHH!; both paws into the middle bowl: SPLOSH!, ?;
1 ONE WARM, ONE COOL · 2 BOTH THE SAME · 3 BOTH COLD) + lock-in · picks (Basil 1, Pip 2, Momo 3) · ZOOM IN! (move 1: the dive onto the
thermometer in the tap water; TEMPERATURE (COLD ... HOT); a thermometer, scale and °C traced (THERMOMETER and DEGREE CELSIUS pop); the
laboratory thermometer traced, BULB and RED LIQUID labelled, liquids and gases (LABORATORY THERMOMETER pops); DIGITAL 37.0 °C | INFRARED
at a pan's surface, not touching; Momo: but HOW?; STEP 1 bulb fully in, not touching the bowl; STEP 2 TICK-TICK... DING!; STEP 3 eye level,
the curved surface in a close circle) · card 1 · the ride (move 2: Heat Wave shrink into the glass tube; "a very narrow tube"; up in the
warm water 30 -> 40 (WHOOSH!), DING! at 40; down in the iced water 40 -> 5 (WHEEE!), BRRR!; "Time to get out! POP!"; Heat Wave POP! back
to the Help Desk) · card 2 · side by side (ICED 5 °C · TAP WATER 30 °C · WARM 40 °C; Basil's both paws in the middle bowl at 30 °C; WARM |
COOL; SENSE OF TOUCH: A ROUGH IDEA | THERMOMETER: THE EXACT TEMPERATURE (SENSE OF TOUCH pops); ✗ EYE ABOVE | ✓ EYE LEVEL) · card 3 · spot
the mistake (Basil's notes; YOU +1) · the answer (card 1; the iced paw feels WARM, the warm paw feels COOL, one thermometer 30 °C; YOU +1,
Basil +1; Pip, Momo) · card 4 · THE PAYOFF · tell someone at home · the read-along (five) · "Now you know!" (about 2 s) · the like and
subscribe beat.
- **Mark Sentence cards:** four, read by Pip (purple disc), each with his own "Say it with me!", EACH ALONE (a whole beat between any two).
  Footer "Primary 4 Science · Energy · Heat: temperature".
- **The key-word shelf = EXACTLY P4 comb 18 (TheOneApp):** TEMPERATURE (h004), THERMOMETER (z103), DEGREE CELSIUS (z103), LABORATORY
  THERMOMETER (z104), SENSE OF TOUCH (s104); five of the old no. 18's pairs verbatim (10 of 10 lines already have Heart's clips:
  add_spell_clips.py --dry-run). `window.KWLAND`: every pop lands before its cut (DEGREE CELSIUS holds 1.77 s, the rest 2.0 s).
- **No items:** `noitems.js` (EP17 v2's): Pip without goggles, Momo's plain paintings (no scarf, no medal), Basil plain; nothing code-drawn.
- **Fixes from the visual review before the render** (stills every 2 s, 144 frames, and every new shot): the desk draw order (Pip behind
  the desk with his paw over the back rim: bowl backs, Pip, desk, bowl fronts); Basil's two-bowl shot and the both-paws shots raised so the
  paws are under the water; the TAP WATER tags moved off the bulbs; TEMPERATURE, LABORATORY THERMOMETER pops and every chip kept out from
  under the shelf; the pick and answer close-ups' cards moved so the bubbles are not squeezed; the ride's scale numbers kept off the score
  bar; the riders reordered and the POP! burst origin set so no rider crosses a face (face_cover_scan found one at 138.2 s); Pip lands
  in FRONT of the desk after the POP! (he flew out in front, then snapped behind it); the subscribe beat starts 0.5 s before Heart's line
  so NOW YOU KNOW! holds about 2 s; sound-words off the frame edge (TICK-TICK..., DING!, WHEEE!, BRRR!, SPLOSH!); Basil's spot-the-mistake
  framings inside the frame; Momo added to the eye-level shot (the speaker in the shot).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
(60 fps) -> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh` (it also stops unless ffprobe reads
1920,1080,60/1).

## THE PRE-UPLOAD CHECKLIST (vault `Reference/Explained-Checklist.md`, copied and filled before the upload)
Evidence: the stills (scratchpad `ep18x/`: every 2 s before the render, contact sheets every 2 s and two cut frames per cut from the
render), `out/` check outputs (copied to `qa/`), the ffprobe line.
1. **Cold open: PASS.** 0:00 Pip already has his paw in the tap water (shot 1; CAN YOUR PAWS / MEASURE TEMPERATURE? and SPLOSH! in frame
   0, so the question is on screen inside 5 s); Basil "Pip, what are you doing?" (o002, 6.5 s), Momo agrees, Basil doubts; Heart: "Hello,
   I'm Heart! Hmm... can your paws measure temperature? Let's investigate!" (h004, 14.5 s); the mistake leads to the pick (Pip picks 2).
2. **The pick: PASS.** Three numbered cards (1 ONE WARM, ONE COOL · 2 BOTH THE SAME · 3 BOTH COLD), the ring (6 s + bell, 7.2 s scene),
   LOCKED IN!, the four-face score bar from the pick to the answer; the buddies reveal after the viewer with one line each (Basil 1, Pip 2,
   Momo 3); the cold-open buddy (Pip) picks his wrong idea; the wrong idea rotates (EP17 Basil, EP18 Pip).
3. **ZOOM IN! (move 1): PASS.** The dive onto the thermometer in the tap water; one part at a time, lit / red-traced / labelled
   (scale and °C traced; the lab thermometer traced, BULB and RED LIQUID labelled; the bulb traced; the bottom of the curved surface
   traced).
4. **The ride (move 2): PASS.** Heat Wave shrink in and POP! back (`TRS = "heat"`, the theme map: Heat); `shot_rules`: moves 2;
   `camera_motion_check` PASS (0 moving shots past the allowance).
5. **Side by side: PASS.** ICED 5 °C · TAP WATER 30 °C · WARM 40 °C (each reading traced); SENSE OF TOUCH | THERMOMETER; ✗ EYE ABOVE |
   ✓ EYE LEVEL (sight lines traced, labels).
6. **Spot the mistake: PASS.** Basil's MY NOTES easel, one real mistake ("Read the thermometer as soon as the bulb goes in.": a different
   misconception from the cold open's touch); "Spot the mistake? Cross your arms!" and the ring (5 s countdown + bell, as EP17); red
   strike through "as soon as the bulb goes in.", then the green "when the red liquid stops / rising or falling."; Basil worried in the
   ring and shy (oops) in every later shot of the beat; YOU +1, the buddies nothing (SCORE4: [1, 0, 0, 0] at the coin).
7. **The answer and the score: PASS.** Card 1 (THE ANSWER), the iced paw feels WARM and the warm paw feels COOL, one thermometer at
   30 °C; YOU +1, Basil +1 (2 : 0 : 0 : 1).
8. **Say it with me: PASS.** Four P3 Mark Sentence cards, one sentence each, "1 of 4" ... "4 of 4", read by Pip (never Heart), each with
   his own "Say it with me!"; each alone after its beat: card 1 after the ZOOM IN! (1:41), card 2 after the ride (2:20), card 3 after the
   side by side (2:51), card 4 after the answer (3:54); never two back to back.
9. **The key-word shelf: PASS.** Top right under the score pill; the pills are exactly comb 18 (TEMPERATURE, THERMOMETER, DEGREE CELSIUS,
   LABORATORY THERMOMETER, SENSE OF TOUCH), each pops with the "term" chime and lands before the next cut (KWLAND: holds 2.0 / 2.0 / 1.77 /
   2.0 / 2.0 s, every `lands` before its `cut`).
10. **The close: PASS.** The payoff (4:03, Pip reads the thermometer at eye level: 30 °C, "So THAT's how!"); "Tell someone at home!"; the
   read-along (five); "Now you know!" held 2.0 s (278.4 -> 280.4) before the like and subscribe beat for grown-ups (`../subscribe_end.js`).
11. **Thumbnail: PASS.** Momo (her plain painting, no items) big at the left, surprised; a saturated orange-red burst; HOW HOT? (no
   answer); an iced and a warm bowl and a thermometer; the buddy and colour differ from EP17 (Pip, sky blue). `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; the stills and contact sheets: Pip without goggles, Momo without scarf or medal, Basil plain, only
   the teacher's paintings (shot_rules: every Basil draw `basil_*`, no code hat); no broken or cut-off parts seen on any shot.
13. **Shots and timing: PASS.** `shot_rules` ALL RULES PASS on the census and on the video (0 cuts inside lines, 0 cropped faces / bubbles
   / sound-words, longest shot 8.55 s, no near-duplicate cut, no frozen pose or still raised arm); every line under 8 s (longest 5.92 s);
   `hold_check` longest hold 8.25 s, 0 over 10 s; `face_cover_scan`: no face covered; sound-words inside the frame.
14. **The file: PASS.** ffprobe `1920,1080,60/1,17264` (287.73 s); -16.1 LUFS, true peak -3.6 dBTP, 0 decode errors; music under the
   whole episode (the beds cover every scene; a soft calm bed added under the two countdown rings; no NaN, quietest second -30.5 dB).
15. **Science: PASS.** Temperature in °C on a laboratory thermometer (red liquid, never mercury), bulb fully in and clear of the bowl,
   read at eye level at the bottom of the curved surface once the liquid stops; scale -10 to 110, evenly spaced, every reading drawn = said
   (5, 30, 40 °C; 37.0 °C digital); the three-bowl test shows touch is only a rough idea; no heat flow (EP19-20).
16. **Spelling list: PASS.** Five words, all real key words, every pair already has Heart's clips (`add_spell_clips.py --dry-run`: 10 of
   10 lines have a clip); no sentence holds another form of its word (spell-complete test passes).
17. **Title: PASS.** "Temperature: Degree Celsius, Sense of Touch | Can Your Paws Measure Temperature? | P4 EP18" (90 characters).
18. **Upload: PASS (prepared).** A new upload, public, Made for Kids (set by explained_upload.py), both P4 playlists right after the
   live EP17 (its v2 QfiVqBOuTdk), chapters in the description (8, every one at least 10 s), the grown-ups line after the first paragraph.
19. **App: PASS.** TheOneApp PR #310: no. 18 edited in place (`was: '2rn6ux4RFdM'`, eight moments, the old keys moved), comb 18 = the
   five key words; npm test 645 pass, 3 fail (208, 636, 639: as main); merged; the website never deployed.

## Result
4:48 (287.73 s, 1920x1080, **60 fps**, 17264 frames), 69 staged shots, 2 camera moves. Uploaded 30 Nov 2026 as **hx2xNbC-1EQ**
(public, Made for Kids, the buddy thumbnail: Momo, orange-red burst, HOW HOT?), both P4 playlists at position 18 right after EP17 v2
QfiVqBOuTdk (the brief named ww4BkS7NwrU, but EP17 v2 replaced it 20 minutes earlier and took it out of the playlists, so the anchor is
v2's upload key). Chapters in the description (0:00, 0:21, 1:01, 1:49, 2:29, 3:00, 3:34, 4:03); `apply_chapters.py --only hx2xNbC-1EQ`:
0 of 0. Checks on the final video: shot_rules ALL PASS; hold_check longest 8.25 s, 0 over 10 s; camera_motion_check PASS; face_cover_scan
no face covered; -16.1 LUFS, true peak -3.6 dBTP, 0 decode errors; ffprobe 1920,1080,60/1. A first render failed shot_rules on the video
only at the cut 134.68 (the trio at 5 °C, two MEDs: 34 % change): the goodbye shot was restaged as a WIDE (44 %) and the "°C = degree
Celsius" chip (it came after its cut) made to appear in its shot; re-rendered. The calm bed under the two countdown rings was added
afterwards by a remux (video stream copied). TheOneApp PR #310 merged (npm test as main).

## 60 fps + chant fix, 4 Dec 2026 (`bash rerender60.sh 18`)
- Re-rendered at 60 fps (render.js already `FPS = +(process.env.FPS || 60)`), the committed `tl_p1.json` and cues kept byte-identical;
  voice clips re-made (largest length change 27 ms).
- **The one change besides the frame rate** (s3.js, the NOW YOU KNOW! card, as P4 EP4-6 and EP17): the trio SAY "Now you know!" in
  their talking paintings (a hop on "Now") and the cheer bursts start when the chant ends (`nykEnd()` = u1305.end). Before the fix the
  census failed the mouth rule at u1305; after it ALL RULES PASS. Words, art, timeline, voices, music and length unchanged.
- **Live now: gP7rXXpz4W0** (public, Made for Kids, 2026-12-04), replaced **hx2xNbC-1EQ** (NEW VERSION first line, out of both P4
  playlists, Unlisted, never deleted). PLK9BW3T6kXx4 and PLPfEuT7l4KjI: index 20 in both (the old one's slot, after -QLVEowokio).
  Title, description, tags (14), category 27 from the live copy (`upload_ex_60.json`); buddy thumbnail `thumb_buddy.jpg` (matches the
  live one, 0.12/255). set_buddy_thumbs.py: not in MAP; apply_chapters.py --only gP7rXXpz4W0: 0 of 0.
- Checks: ffprobe 1920,1080,60/1, 17264 frames; 287.733 s vs 287.733 s at 30 fps; -16.1 LUFS, true peak -3.8 dBTP; 0 decode errors;
  mix 0 NaN; shot_rules ALL PASS (census and video); hold_check longest 8.25 s; camera_motion_check PASS; no face covered. Compare
  sheet: the same pictures (1.1-3.9/255); the live copy's YouTube frames hq1-3 match (1.5, 3.5, 2.3).
