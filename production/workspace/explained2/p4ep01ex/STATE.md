# P4 EP1 "Systems: Parts, Function, Work Together, Interact | Does Every Part of a Bike Matter? | P4 EP1": the NEW TheOneApp, Explained episode for P4 EP1 (the systems opener). STATE (30 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep01_explained_script.md`, written to the v6 rules: the cold open
with Momo polishing the bell of her upside-down bike while its chain is off ("the pedals turn the wheel anyway") and its payoff (she hooks
the chain back on, turns a pedal, the back wheel spins; "Fixing a chain? Ask an adult to help."); the four Mark Sentence cards each alone (card 1
after the bell line, card 2 after "We say they interact.", card 3 straight after the human-body line, card 4 after the answer), read by Basil;
the spot the mistake on Pip's notes ("the whole system always stops" -> "is likely to be affected"); the like and subscribe end beat; no GLITCH).
The teacher (30 Nov): "once ready, you may continue for all videos on Primary 4 following the same concepts" and "EP1 and EP2 only exist as the
older story versions. Shall I make new Explained episodes for them too? (yes)" (no review round). The script's FLAGS are built as the script
stands: FRONT GEAR / BACK GEAR labels (FLAG 1), "likely" in the spot-the-mistake strip (FLAG 2), the body card kept (FLAG 4), the thumbnail Momo on
cyan (FLAG 5). The buddies wear NO items (Pip has no goggles; House-Rules overrides any script line about goggles).
**LIVE: https://youtu.be/-xmVg8DZO7s** (30 Nov 2026 UTC; public, Made for Kids; both P4 playlists at position 3, right before 3B 4DpzX-8Jmxk
(after the old story EP3 hFAqFuGjwsk); the old story EP1 SRCSU1cqStI stays live where it is). TheOneApp PR #315 (no. 1 edited in place,
`was: 'SRCSU1cqStI'`, comb 1 = the key words, interact's Heart clips): OPEN (this helper's merge was refused by the permission check; the main
session has the teacher's standing OK to merge it). The id starts with a dash: pass it as `--only -xmVg8DZO7s` (not `--only=`).
Copied from `../p4ep22ex/` (the key-word shelf, the P3 Mark Sentence cards, the spot-the-mistake easel / ring / strike, the cold open recipe,
the subscribe beat, `noitems.js`, the 60 fps `render.js`, lib.js with buddy0 `o.held`). Shared files used, not changed: `../transitions.js` +
`../transitions_sfx.js` (style **"warp", Sparkle Warp**: the script's choice for the systems opener, a ride on a metal chain: the theme map gives
Flow Rush to plant and human systems, whose water / blood tint would show a liquid that is not there), `../subscribe_end.js`, `../qa/*`,
`../kit/*`. Shared file changed (backward compatible): `../thumb_p4ex.js` (a new `p4ep01ex` entry only).
The places: the old P4 EP1's void deck with its bicycle bay (bg `vdp4`, baked); the bike is artp4.js's true bike (`bikeP4`: the front gear on the
cranks, the chain to the back gear on the back wheel's hub, rim brakes with levers, the bell on the bar), recoloured blue, and the ride is
artp4.js's chain world (`jWorld`: the back gear left, the front gear right, one loop of huge links). New code art in `ep01art.js` (see its
header): the bike UPSIDE DOWN (`bikeUD01`: a rotation by 180 degrees, never mirrored, resting on its saddle and grips on a rubber mat), the chain
hanging loose in a loop over the chain stay (clear of the front gear's teeth), the bell drawn x1.5 so it reads, Momo's polishing cloth, the
card pictures, the two bikes with no rider, Pip's easel. Name clash found: ep12art.js already has `RB`, so the ride's bike is `RB01`.

## THE COLD OPEN AND THE PAYOFF (how EP1 builds them)
- **Momo's action is polishing the bell** with a yellow cloth. Her plain POINTING painting's raised paw (sprite pixel (490, 255) of
  `spr/momo_pointing.png`) holds the cloth, drawn inside the painting's own transform (lib.js buddy0 `o.held`; `ep01art.js heldClothE01`), so it
  moves with her and rubs in a small circle (polishing); sparkles round the bell. On an upside-down bike the bell is near the mat, so Momo stands
  in front of the mat with her paw on the bell (`s1.js momoPolish`, placed from the bell's own point, `udPt(BELL01)`). Her sitting painting has
  crossed paws, so the pointing painting is the one that can hold a cloth at the bell (as EP19 found).
- **script.py:** scene `hook` = `("wait", .8)` first, o001 Momo ("Chain slipped off? No problem! The pedals turn the wheel anyway. Shiny bell
  first!", 6.6 s), o002 Pip "Momo, what are you doing?", o003 Basil ("Fewer bits to clean. Smart!": a short fist pump, his cheer painting, then
  down), o004 Pip doubts ("Hmm. Can a bike go without its chain?"); scene `welcome` = Heart's h005 ("Hello, I'm Heart! Hmm... does every part of a
  bike matter? Let's investigate!"). No key word is said in the cold open, the pick or the payoff (Basil says "bits").
- **Frame 0 (shot 1, INS):** the bicycle bay (blurred), Momo's blue bike upside down on its mat with the chain hanging off the gears, Momo at its
  bell with the cloth; DOES EVERY PART / OF A BIKE MATTER? slammed in by frame 0 and SQUEAK-SQUEAK! in the air from frame 0.
- **The others arrive by a cut** (shot 2 WIDE: Pip and Basil already standing at the bay, Momo still polishing), Basil close-up (shot 3), Pip
  close-up (shot 4), then Heart's wide (shot 5).
- **The payoff:** shot 61 WIDE (the bay: Momo, flipped, at the back wheel, her pointing paw at the back gear with a chain end in it while the chain
  goes back on from the back gear along the top run to the front gear; Pip and Basil watching), then shot 62 the close: the chain on, Momo has
  turned a pedal and the back wheel spins (a spinning blur), WHIRRR!, "CHAIN ON: the back wheel SPINS", the small print "Fixing a chain? Ask an
  adult to help.". The close then cuts to a different set (the day stage).
- **The spot the mistake is a different misconception** (the cold open: one part can do without another; Pip's notes: when one part stops working,
  the whole system always stops -> is likely to be affected; the doodle's STOP sign cross-fades to the same bell-less bike rolling on with a small
  warning sign); Pip picked right (card 3), Momo (the cold-open buddy) picked her wrong idea (card 1), Basil picked 2 (the pedals get stuck).

## The episode
Scenes: the cold open · welcome · pick (Momo's bike upside down, chain off, Momo's paw on a pedal (UPSIDE DOWN, CHAIN OFF); the pedal and the back
wheel with a ?; 1 BACK WHEEL SPINS · 2 PEDALS GET STUCK · 3 PEDALS SPIN, WHEEL STILL, card 3 big on its own shot) + lock-in · picks (Pip 3, Basil 2,
Momo 1) · ZOOM IN! (move 1: the dive onto the bike at the bay; the whole bike the right way up on a plain backdrop, a red trace along its outline
(SYSTEM pops), its parts glowing one at a time (PARTS pops); the pedals and the front gear close, red-traced, FRONT GEAR · PEDALS, a pedal turns the
front gear (FUNCTION pops, FUNCTION = ITS OWN JOB); the chain red-traced from the front gear round to the back gear, CHAIN · BACK GEAR, on the BACK
WHEEL; the brakes at both rims and the lever red-traced, BRAKES; Momo: the bell?; the bell lit and traced, BELL, TING-TING!) · card 1 · the ride
(move 2: Sparkle Warp shrink onto a link at the front gear; the trio on big oily links; the front gear's teeth pull the top run (CLUNK! CLUNK!);
Basil and Momo on the bottom run coming round the back gear (WHIRR!); the back gear and the huge back wheel turning; Momo: as a team; goodbye;
Sparkle Warp POP! back to the whole bike turning: WORK TOGETHER and INTERACT pop) · card 2 · side by side (BICYCLE · HUMAN BODY · PLANT, each panel
red-traced; the human body big: the heart, lungs, bones, muscles and food tube lighting one by one, no system names) · card 3 · the plant (the rain
tree: ROOTS · STEM (TRUNK) · LEAVES traced) · WITHOUT A BELL | WITHOUT BRAKES (two bikes with no rider) · Momo (STILL MOVES · LESS SAFE) · Pip
(NO BRAKES, CANNOT STOP SAFELY, "No brakes? Push it, don't ride it.") · spot the mistake (Pip's notes; YOU +1) · the answer (card 3; the upside-down
bike: the pedals spin (WHIRR!), the back wheel STAYS STILL, the chain's empty path red-traced, "the CHAIN joins them"; YOU +1, Pip +1; Basil: spun
freely; Momo: her bell can't do the chain's job) · card 4 · THE PAYOFF · tell someone at home · the read-along (five) · "Now you know!" (about 2 s) ·
the like and subscribe beat.
- **Mark Sentence cards:** four, read by Basil (his teal disc), each with his own "Say it with me!", EACH ALONE: card 1 after the bell line
  (1:32), card 2 after "We say they interact." (2:19), card 3 straight after the human-body line (2:39), card 4 after the answer (3:59); each intro
  drawn LIVE over its own set, never the shot just before it (card 1 the whole bike, card 2 the front gear in the chain world, card 3 the three
  panels, card 4 the answer's bike). Footer "Primary 4 Science · Systems · What is a system?" (the script's); highlights SYSTEM · DIFFERENT PARTS ·
  FUNCTION; INTERACT · PERFORM A FUNCTION; MANY SYSTEMS · WORK TOGETHER; WITHOUT THE CHAIN · CANNOT TURN THE BACK WHEEL.
- **The key-word shelf = EXACTLY P4 comb 1 (TheOneApp):** SYSTEM and PARTS (z102), FUNCTION (z103), WORK TOGETHER and INTERACT (r108), in the order
  first said. `window.KWLAND`: every pop holds 2.0 s and lands before its cut (lands 71.29 / 74.41 / 78.73 / 136.32 / 139.31 s, cuts 74.85 / 74.85 /
  80.24 / 139.81 / 139.81 s).
- **No items:** `noitems.js`; Pip without goggles, Momo plain (her orange paintings), Basil plain; nothing code-drawn on anyone (the cloth is a prop
  held in Momo's painted paw, not worn).
- **Fixes from the visual review before the render** (stills every 2 s, 145 frames, then each fixed shot again, then a second pass offset 1 s,
  144 frames): the bike's bell too small to read and Momo's cloth covering it (the bell x1.5, the cloth smaller, Momo placed from the bell's
  point); SQUEAK-SQUEAK! too big over the wheel; Basil cut at the right edge of the bay wides; the pick's MEDIUM had Momo too big, hiding the bike;
  the card pictures too small (now close on the gears and the back wheel); the ZOOM IN! chips under the PARTS pop; the pedals close-up framed with
  the front gear and the pedal off the frame bottom; the BRAKES tag under the shelf and the bell missing in that shot; the ride's link shots drew
  nothing (a camera point passed as an object: NaN), then the riders crowded on neighbouring links (now two links apart); the FRONT GEAR chip on
  the back gear; the trio crowded and Basil over the back wheel in the ride wide and the back-to-size wide; the INTERACT pop over the WORK
  TOGETHER chip; the card 2 intro over blurred chips (a bare set); the three panels, the plant's crown, the two bikes' panel titles and the answer's
  back wheel under the shelf (all moved down / left); the leaves trace floating above the crown; the payoff's wide had Momo's paw nowhere near the
  gears (she now stands at the back wheel, her paw at the back gear, a chain end in it) and the payoff close-up's back wheel under the shelf and
  under WHIRRR!; shot_rules: SQUEAK-SQUEAK!, TING-TING! and a CLUNK! touching the frame edge (moved in); face_cover_scan: Momo under Pip on the back
  gear in the wheel shot (the riders now on the top run, two links apart).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
(60 fps) -> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh` (it also stops unless ffprobe reads
1920,1080,60/1). Every line aligned (pocketsphinx; Momo's r106 partial: the last two words spread over the last span, as EP20).

## THE PRE-UPLOAD CHECKLIST (vault `Reference/Explained-Checklist.md`, copied and filled BEFORE the upload)
Evidence: the stills (scratchpad `ep01/`, in RAM `/dev/shm/p4ep01ex/`: `sh/` every 2 s before the render (145 frames) and `sh2/` offset 1 s
(144 frames), `fx/` every fixed shot, `v1/vsheet_*` every 2 s from the render (145 frames), `cut/cutsheet_*` two frames per cut (69 cuts)),
`qa/` (every check's output), the ffprobe line. All 19 items PASS; filled in BEFORE the upload.
1. **Cold open: PASS.** 0:00 Momo at the void deck bicycle bay polishing the bell of her bike, which stands upside down on its saddle and grips
   on a mat, its chain hanging loose off the gears (shot 1; DOES EVERY PART / OF A BIKE MATTER? and SQUEAK-SQUEAK! in frame 0, so the question is
   on screen inside 5 s); her line (o001, 0.96 s: "The pedals turn the wheel anyway. Shiny bell first!"); Pip "Momo, what are you doing?"
   (8.2 s); Basil agrees ("Fewer bits to clean. Smart!"), Pip doubts; Heart: "Hello, I'm Heart! Hmm... does every part of a bike matter? Let's
   investigate!" (h005, 16.7 s); her mistake leads to the pick (Momo picks 1, "the pedals turn the wheel"). Safe: the bike upside down on a mat,
   nobody rides.
2. **The pick: PASS.** Three numbered cards (1 BACK WHEEL SPINS · 2 PEDALS GET STUCK · 3 PEDALS SPIN, WHEEL STILL, each Momo's bike, chain off),
   the ring (6 s + bell, 7.2 s scene), LOCKED IN!, the four-face score bar from the pick to the answer; the buddies reveal after the viewer with
   one line each (Pip 3, Basil 2, Momo 1); the cold-open buddy picks her wrong idea; the wrong idea rotates (EP22 Basil's; here Momo's, with
   Basil's "everything jams" as the other wrong card).
3. **ZOOM IN! (move 1): PASS.** The dive onto Momo's bike (shot 17); one idea at a time, lit / traced / labelled: the whole bike's outline
   traced (SYSTEM), its parts glowing one at a time (PARTS); the front gear and the pedal traced, FRONT GEAR · PEDALS (FUNCTION = ITS OWN JOB);
   the chain traced from the front gear to the back gear, CHAIN · BACK GEAR, on the BACK WHEEL; both calipers and the lever traced, BRAKES; the
   bell lit and traced, BELL ("it WARNS people you are coming").
4. **The ride (move 2): PASS.** Sparkle Warp shrink in and POP! back (`TRS = "warp"`: the script's choice for the systems opener); `shot_rules`:
   moves 2; `camera_motion_check` RESULT: PASS (67 still shots, largest travel 48 px: animation).
5. **Side by side: PASS.** BICYCLE · HUMAN BODY · PLANT, each panel red-traced and labelled; the body's organs lit one by one; the rain tree's
   roots, trunk and crown red-traced, ROOTS · STEM (TRUNK) · LEAVES; WITHOUT A BELL | WITHOUT BRAKES side by side; in the answer the chain's empty
   path traced between the gears.
6. **Spot the mistake: PASS.** Pip's MY NOTES easel, one real mistake ("When one part stops working, the whole system always stops.": a
   different misconception from the cold open's "one part can do the job without another"); "Spot the mistake? Cross your arms!" and the ring
   (5 s count + bell); red strike through "always stops.", then the green "is likely to be affected."; the doodle's STOP sign cross-fades to the
   bell-less bike rolling on with a warning sign; Pip worried (thinking) in the ring and shy (oops) through the fix, the strip and the score;
   YOU +1, the buddies nothing (SCORE4 [1, 0, 0, 0] at the coin).
7. **The answer and the score: PASS.** Card 3 (THE ANSWER stamp); the upside-down bike, chain off: the pedals spin (WHIRR!), the back wheel STAYS
   STILL, "the CHAIN joins them"; YOU +1, Pip +1 (2 : 1 : 0 : 0).
8. **Say it with me: PASS.** Four P3 Mark Sentence cards, one sentence each, "1 of 4" ... "4 of 4", read by Basil (never Heart), each with his own
   "Say it with me!"; each alone right after the line that shows its idea (1:32, 2:19, 2:39, 3:59); never two back to back (cut sheet: each
   card's neighbours are other beats).
9. **The key-word shelf: PASS.** Top right under the score pill; the pills are exactly comb 1 (SYSTEM, PARTS, FUNCTION, WORK TOGETHER, INTERACT),
   each pops with the "term" chime, holds 2.0 s and lands before the next cut (KWLAND above); panels, the crown, wheels and tags kept out from
   under it.
10. **The close: PASS.** The payoff (4:07: the bay wide, Momo at the back wheel putting the chain back on from her paw; then the close, the back
   wheel spinning, WHIRRR!, "So THAT's how!", "Fixing a chain? Ask an adult to help."); "Tell someone at home!"; the read-along (five); "Now you
   know!" held 2.2 s on its card (279.92 -> 282.08) before the like and subscribe beat for grown-ups
   (`../subscribe_end.js`).
11. **Thumbnail: PASS.** Momo (`momo_v2_surprised`, her plain orange painting, no scarf) big at the left, surprised; a saturated cyan burst;
   EVERY PART? (no answer); the upside-down bike with its chain off close up and a ?. Differs from the next episode in the playlists, 3B (Basil,
   orange) and the episode built before (EP22, Basil, magenta). `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; the stills and sheets: Pip without goggles, Momo plain, Basil plain, only the teacher's paintings
   (shot_rules: all Basil draws `basil_*`, no code hat); the cloth in Momo's paw is held, not worn; no broken or cut-off parts seen on any buddy
   shot (Basil no longer cut at the bay wides' edge).
13. **Shots and timing: PASS.** `shot_rules` ALL RULES PASS on the census and on the video (0 cuts inside lines, 0 cropped faces / bubbles /
   sound-words, longest shot 8.00 s, no near-duplicate cut, no frozen pose or still raised arm); every line under 8 s (longest 6.63 s, o001);
   `hold_check` longest hold 8.75 s, 0 over 10 s; `face_cover_scan`: no face covered; sound-words inside the frame, off faces.
14. **The file: PASS.** ffprobe `1920,1080,60/1,17364` (289.40 s); -16.1 LUFS, true peak -3.6 dBTP, 0 decode errors; music under the whole episode
   (theme / lite / wonder / calm beds, a calm bed under both rings and through the count-in to "Now you know!"; no NaN; the quietest second of the
   mix -31.4 dB).
15. **Science: PASS.** A system is made up of different parts, each with its own function; the parts interact; the pedals turn the front gear, the
   chain joins the front gear to the back gear on the back wheel (never the front wheel), the top run pulled forward into the front gear; with the
   chain off the pedals spin freely and the back wheel stays still (the loose chain hangs clear of the front gear's teeth); without a bell the
   bike still moves but is less safe, without brakes it cannot stop safely, so a part stopping makes the system LIKELY to be affected; the body
   card says "many systems that work together" and names none; the rain tree's roots, stem (trunk), leaves; safe: the bike upside down on a mat,
   "Fixing a chain? Ask an adult to help.", "No brakes? Push it, don't ride it."; no force / friction / energy / chainring / sprocket.
16. **Spelling list: PASS.** Five words, all real key words, in the order first said; system, parts, function, work together are the old no. 1
   comb's pairs verbatim; interact's two lines recorded with `add_spell_clips.py` (2 clips appended, then `--check 6`: "VERDICT: the recipe
   reproduces Heart's spelling voice"); no sentence holds another form of its word (spell-complete test passes).
17. **Title: PASS.** "Systems: Parts, Function, Work Together, Interact | Does Every Part of a Bike Matter? | P4 EP1" (94 characters).
18. **Upload: PASS.** A new upload (no replaces / retire_old), public, Made for Kids (set by explained_upload.py); both P4 playlists RIGHT
   BEFORE 3B 4DpzX-8Jmxk ('after' hFAqFuGjwsk, the video just before it in both, listed read-only); chapters in the description (8, every one at
   least 10 s), the grown-ups line after the first paragraph. Old videos untouched (SRCSU1cqStI stays live).
19. **App: PASS.** TheOneApp no. 1 edited in place (`was: 'SRCSU1cqStI'`, nine moments, the old keys moved: 'lab:p4-2-3', 'lab:p4-2-1',
   O.respCirc, O.plant, 'lab:p4-1-1'), comb 1 = the five key words, interact's clips in spell.pack; npm test: only 208, 636, 639 fail (as main)
   (612 failed only while the url was a placeholder; with -xmVg8DZO7s it passes; 12 intermittent, passed on reruns); the website never
   deployed; PR #315 opened (the merge was refused by the permission check: left open for the main session).

## Result
4:49 (289.40 s, 1920x1080, **60 fps**, 17364 frames), 70 staged shots, 2 camera moves. Uploaded 30 Nov 2026 as **-xmVg8DZO7s** (public, Made
for Kids, the buddy thumbnail: Momo, cyan burst, EVERY PART?), both P4 playlists at position 3 right before 3B 4DpzX-8Jmxk (`--check` first:
"would insert at position 3 (after hFAqFuGjwsk before 4DpzX-8Jmxk)" in both; read back after: ... hFAqFuGjwsk, -xmVg8DZO7s, 4DpzX-8Jmxk ...;
no other video moved). Chapters in the description (0:00, 0:23, 1:04, 1:41, 2:28, 3:03, 3:39, 4:07); `apply_chapters.py --only -xmVg8DZO7s`:
0 of 0. Checks on the final video: shot_rules ALL PASS; hold_check longest 8.75 s, 0 over 10 s; camera_motion_check PASS; face_cover_scan no
face covered (census); -16.1 LUFS, true peak -3.6 dBTP, 0 decode errors; ffprobe 1920,1080,60/1. The first render passed every check and is
the one uploaded.
