# P4 EP22 "Expansion and Contraction: Expand, Contract, Melt | How Does Hot Water Open a Stuck Lid? | P4 EP22": the twentieth new-style TheOneApp, Explained episode and the sixth with the cold open. STATE (30 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep22_explained_script.md`, v6: the cold open with Basil's
ice bath for the stuck kaya lid and its payoff (his own jam jar lid-down in hot tap water, opened with a cloth); the four Mark Sentence
cards each alone (card 1 after the ride, card 2 in the side by side straight after "Heat can also change the state of matter.", card 3
after the ice / water / steam steps, card 4 after the answer), read by Basil; the spot the mistake on Pip's notes (road gaps); the like and
subscribe end beat; no GLITCH). The teacher (30 Nov): "once ready, you may continue for all videos on Primary 4 following the same
concepts" (no review round). The script's mentions of Pip's goggles are out of date: the buddies wear NO items (House-Rules).
**LIVE: https://youtu.be/ip_N1okTrUE** (30 Nov 2026 UTC; public, Made for Kids; both P4 playlists at position 22 after EP21
1Zhj_FDjRaA; the old no. 22 1GYRMP3mNKs stays live). TheOneApp PR #314 (no. 22 edited in place, `was: '1GYRMP3mNKs'`, comb 22 = the key
words): OPEN (this helper's merge was refused by the permission check; the main session has the teacher's standing OK to merge it).
Copied from `../p4ep21ex/` (the key-word shelf, the P3 Mark Sentence cards, the spot-the-mistake easel / ring / strike, the cold open
recipe, the subscribe beat, `noitems.js`, the 60 fps `render.js`, lib.js with buddy0 `o.held`). Shared files used, not changed:
`../transitions.js` + `../transitions_sfx.js` (style **"heat", Heat Wave**: the theme map, Heat = P4 EP18-22), `../subscribe_end.js`,
`../qa/shot_rules.py`, `../qa/hold_check.py`, `../qa/camera_motion_check.py`, `../qa/face_cover_scan.js`, `../kit/*`. Shared files changed
(backward compatible): `../thumb_p4ex.js` (a new `p4ep22ex` entry only); `../qa/stage_cut_sheet.py` (reads the video's own frame rate with
ffprobe instead of a fixed 30: at 60 fps it picked every cut's frames at half the time; a 30 fps video gives the same sheet as before).
The Help Desk by day is P4 EP11's set (bg `vd3` + `deskV3`); every prop and science picture is `ep22art.js` (see its header), on top of
EP19's heat lines (`heatLine19` / `HL21`), EP20's `iceCube20` / `drops20` / the flame gradient and EP10's electronic balance `ebalE10`.
Name clashes: artp4.js already has `JW`, so the jar's sizes are `JW22 / JH22 / NW22 / LW22 / LH22`.

## THE COLD OPEN AND THE PAYOFF (how EP22 builds them)
- **Nobody holds the jar: it stands upside down in the bowl by itself** (the script: "the jar stands in the bowl by itself"). Basil's
  action is the ice bath: he holds ONE MORE ICE CUBE between his paws, ready to add it. His plain SITTING (talking) painting has both paws
  meeting in front of his tummy (sprite pixel (484, 476) of `spr/basil_sit_closed.png`, EP20's finding), so the cube is drawn there inside
  the painting's own transform (lib.js buddy0 `o.held`; `ep22art.js heldIceE22`, drops falling from it); a Basil holding a prop keeps
  his sitting painting (`s1.js basilHold`: keepPose + noreact), which still lip-syncs.
- **script.py:** scene `hook` = `("wait", .8)` first, o001 Basil ("Ice bath for the lid! Heat makes things shrink, so cold makes them
  bigger. Obviously."), o002 Momo "Basil, what are you doing? My toast is waiting!", o003 Pip doubts ("Um... ice? Really?"); scene
  `welcome` = Heart's h004 ("Hello, I'm Heart! Hmm... how can hot water open a stuck lid? Let's investigate!"). No key word is said in the
  cold open. The payoff is its own scene `payoff` after card 4: `("mark", "ysoak")` (the jam jar lid-down in hot tap water, heat lines into
  the lid, "HOT TAP WATER"), then y101 "So THAT's how! Lid in hot water, it gains heat and expands. My jam jar opens!".
- **Frame 0 (shot 1, INS):** the Help Desk (blurred), Basil big at the left with the ice cube in his paws, the kaya jar upside down in the
  clear glass bowl of ice water (its metal lid under the water, ice cubes floating), Momo's plate of kaya toast; HOW CAN HOT WATER / OPEN IT?
  slammed in by frame 0 and CLUNK! in the air from frame 0.
- **The others arrive by a cut** (shot 2 WIDE: Momo and Pip already in front of the desk, Basil at the left with the cube), Pip close-up
  (shot 3), then Heart's wide (shot 4).
- **The payoff:** shot 61 WIDE (the Help Desk, the jam jar lid-down in the bowl of hot tap water, nobody touching it), then shot 62 Basil
  close (the first frame's framing): the jam jar open on the desk, its metal lid in a checked cloth between his paws (`heldLidE22`), POP!,
  "the lid EXPANDS: it opens!". The close then cuts to a different set (the day stage), so no wide runs into another wide.
- **The spot the mistake is a different misconception** (Pip writes "Roads have gaps so they can contract on hot days." -> "expand"; the
  doodle's two slabs pull apart until the green rewrite, then push towards the gap); Pip picked right (card 2), Basil (the cold-open buddy)
  picked his wrong idea (card 1), Momo picked 3 (melting).

## The episode
Scenes: the cold open · welcome · pick (the jar upside down in a bowl of hot water, METAL LID / HOT WATER / UPSIDE DOWN; 1 IT GRIPS TIGHTER ·
2 IT GETS LOOSER · 3 IT MELTS A LITTLE, card 3 big on its own shot) + lock-in · picks (Basil 1, Pip 2, Momo 3) · ZOOM IN! (move 1: the dive
onto the ball and ring on its stand; cold, the ball passes through (CLINK!), the ball and the hole red-traced; a clamp holds the ball by its
chain over a lab burner, heat lines into it (FWOOM!); the hot ball rests on the ring (CLUNK!), traced: EXPAND pops; the cold outline (dashed)
inside the hot outline (traced), VOLUME INCREASES: EXPANSION pops; Momo: heavier?; the balance COLD BALL 120 g | HOT BALL 120 g (readings
traced), the SAME MASS, only the VOLUME changes; the ball dunked in cold water (FSSSS!), then slipping through the ring (CLINK!); the ball
back to its cold size, traced, VOLUME DECREASES: CONTRACT and CONTRACTION pop) · the ride (move 2: Heat Wave shrink into the flask on its
tray of hot water; the air glowing warm; the warm air rising up the neck, the balloon filling (SWOOSH!), "the AIR EXPANDS / it takes up MORE
SPACE"; Basil and Momo carried up inside the balloon; the flask off the hot water: "the air LOSES HEAT / the AIR CONTRACTS", the balloon
going limp; the skin sagging round the trio (FLOP!); goodbye; Heat Wave POP! back) · card 1 · side by side (BEFORE | IN HOT WATER test tubes,
the levels traced; COOL DAY | HOT DAY road joints, the gaps traced; NO GAP: CRACKS (Basil); CHANGE IN THE STATE OF MATTER over ICE · WATER ·
STEAM) · card 2 · ICE -> WATER -> STEAM, HEAT GAINED (the ice cube melting on its plate: MELT pops) · STEAM -> WATER -> ICE, HEAT LOST (Momo) ·
card 3 · spot the mistake (Pip's notes; YOU +1) · the answer (card 2; the lid in the hot water grows a little, traced, a small gap at the
glass; YOU +1, Pip +1; Momo's jar open, the lid in a cloth (TWIST!); Basil "I'll allow it") · card 4 · THE PAYOFF · tell someone at home ·
the read-along (five) · "Now you know!" (2.0 s) · the like and subscribe beat.
- **Mark Sentence cards:** four, read by Basil (his teal disc), each with his own "Say it with me!", EACH ALONE: card 1 after the ride
  (2:11), card 2 straight after "Heat can also change the state of matter." (2:31), card 3 after the HEAT LOST steps (2:50), card 4 after
  the answer (3:52); each intro drawn LIVE over its own set, never the shot just before it (card 1 the cooling flask, card 2 the road
  joints, card 3 the test tubes, card 4 the lid in the hot water). Footer "Primary 4 Science · Energy · Heat: effects of heat gain and heat
  loss" (the script's); highlights LOSES HEAT · CONTRACTS; CHANGE IN THE STATE OF MATTER; GAINS HEAT · MELTS; GAINS HEAT · EXPANDS.
- **The key-word shelf = EXACTLY P4 comb 22 (TheOneApp):** EXPAND (z104), EXPANSION (z105), CONTRACT and CONTRACTION (z109), MELT (s105);
  the five pairs verbatim from the old no. 22 comb: `add_spell_clips.py --dry-run`: 5 pairs, 10 lines, 10 already have Heart's clip, 0 to
  record. `window.KWLAND`: every pop holds 2.0 s and lands before its cut (lands 75.15 / 80.96 / 96.51 / 99.12 / 163.49 s, cuts 76.17 /
  81.24 / 99.72 / 99.72 / 165.34 s).
- **No items:** `noitems.js`; Pip without goggles, Momo plain (her orange v2 paintings), Basil plain; nothing code-drawn on anyone (the ice
  cube and the lid in its cloth are props between Basil's painted paws, not items worn).
- **Fixes from the visual review before the render** (stills every 2 s, 142 frames, then each fixed shot again, then a second pass offset
  1 s, 141 frames): a name clash (`JW` in artp4.js stopped the page); the kaya toast read as samosas (now two kaya-toast halves from the side:
  toast, kaya, butter, toast); the pick's MED had the jar too small (1.55x) and the HOT WATER chip on the bowl; the card pictures too small
  (0.8x); the picks' close-ups had the bubbles over the cards; CLUNK! under the score pill; the swelling flask ran off the top of the frame
  and its heat lines tangled with tiny riders (smaller flask, heat lines from the tray into its base, one rising arrow, the riders kept for
  the next shot); the cooling flask cut at the top and its chips on the balloon; the balloon popped between its limp and round shapes (now
  a cross-fade); the balloon's fold lines read as brackets while it was still full (only when it sags); the test-tube level overflowed the
  thin tube (a lower rise); the HOT DAY Sun and the panel titles under the shelf (moved left / down; the roads bigger); the cracked road ended
  inside the frame and its Sun sat under the shelf; the state boxes opened on an empty frame (they show dim from the cut); STEAM -> WATER ->
  ICE used the same left-to-right order as the HEAT GAINED shot (now STEAM at the left, blue arrows pointing right); the fix easel ran off the
  frame (0.78x); the answer's lid (the point of the shot) was off the frame bottom (reframed, chips moved off the shelf); Basil's close-up
  had the toast on a plant pot (another part of the set); the payoff's lid-in-cloth read as a striped ball (now the lid's metal top face on
  a draped cloth, bigger); shot_rules: FWOOM! and FLOP! cropped at the frame edge (moved in); face_cover_scan: Momo under Basil during the
  shrink (the ride wide's trio spread out).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
(60 fps) -> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh` (it also stops unless ffprobe reads
1920,1080,60/1). Every line aligned (pocketsphinx; "Two: looser." written with a colon, as EP21 found).

## THE PRE-UPLOAD CHECKLIST (vault `Reference/Explained-Checklist.md`, copied and filled before the upload)
Evidence: the stills (scratchpad `ep22x/`: `sh/` every 2 s before the render (142 frames) and `sh2/` offset 1 s (141 frames), `fx/` and
`fx2/` every fixed shot, `v1/vsheet_*` every 2 s from the render (141 frames), `cut/cutsheet_*` two frames per cut (69 cuts)), `qa/` (every
check's output), the ffprobe line.
1. **Cold open: PASS.** 0:00 Basil at the Help Desk with an ice cube between his paws beside Momo's stuck kaya jar standing upside down,
   its metal lid in a bowl of ice water (shot 1; HOW CAN HOT WATER / OPEN IT? and CLUNK! in frame 0, so the question is on screen inside
   5 s); his line (o001, 1.0 s: heat makes things shrink, so cold makes them bigger); Momo "Basil, what are you doing? My toast is
   waiting!" (7.2 s); Pip doubts; Heart: "Hello, I'm Heart! Hmm... how can hot water open a stuck lid? Let's investigate!" (h004, 14.9 s);
   his mistake leads to the pick (Basil picks 1, "Heat makes things shrink"). Safe: ice water, nobody holds a hot thing.
2. **The pick: PASS.** Three numbered cards (1 IT GRIPS TIGHTER · 2 IT GETS LOOSER · 3 IT MELTS A LITTLE, each the jar in hot water), the
   ring (6 s + bell, 7.2 s scene), LOCKED IN!, the four-face score bar from the pick to the answer; the buddies reveal after the viewer with
   one line each (Basil 1, Pip 2, Momo 3); the cold-open buddy picks his wrong idea; the wrong idea rotates (EP20 Basil, EP21 Pip, EP22
   Basil's cold-open idea with Momo's melting idea as the other wrong card).
3. **ZOOM IN! (move 1): PASS.** The dive onto the ball and ring (shot 15); one idea at a time, lit / traced / labelled: METAL BALL, METAL
   RING, the ball and hole traced (COLD: it passes through); the flame (CLAMP, the ball GAINS HEAT); the hot ball on the ring traced (HOT:
   too big to pass); the two outlines (hot outline traced, VOLUME INCREASES); the balance readings traced (the SAME MASS); the ball back to
   its cold size traced (VOLUME DECREASES).
4. **The ride (move 2): PASS.** Heat Wave shrink in and POP! back (`TRS = "heat"`, the theme map: Heat); `shot_rules`: moves 2;
   `camera_motion_check` RESULT: PASS (64 still shots, largest travel 40 px: animation).
5. **Side by side: PASS.** BEFORE | IN HOT WATER (the levels red-traced, "the LIQUID EXPANDS: the level rises"); COOL DAY | HOT DAY (the
   gaps red-traced, "a wider gap" | "the road EXPANDS: a narrower gap"); NO GAP with its crack traced (CRACKS); in the answer the lid's new
   outline traced.
6. **Spot the mistake: PASS.** Pip's MY NOTES easel, one real mistake ("Roads have gaps so they can contract on hot days.": a different
   misconception from the cold open's "heat makes things shrink"); "Spot the mistake? Cross your arms!" and the ring (5 s count + bell); red
   strike through "contract", then the green "expand"; Pip worried (thinking) in the ring and shy (oops) through the fix, the strip and the
   score; YOU +1, the buddies nothing (SCORE4 [1, 0, 0, 0] at the coin).
7. **The answer and the score: PASS.** Card 2 (THE ANSWER stamp), the lid in the hot water gaining heat, growing a little (traced), a small
   gap at the glass; YOU +1, Pip +1 (2 : 1 : 0 : 0).
8. **Say it with me: PASS.** Four P3 Mark Sentence cards, one sentence each, "1 of 4" ... "4 of 4", read by Basil (never Heart), each with
   his own "Say it with me!"; each alone right after the line or beat that shows its idea (2:11, 2:31, 2:50, 3:52); never two back to back
   (cut sheet: each card's neighbours are other beats).
9. **The key-word shelf: PASS.** Top right under the score pill; the pills are exactly comb 22 (EXPAND, EXPANSION, CONTRACT, CONTRACTION,
   MELT), each pops with the "term" chime, holds 2.0 s and lands before the next cut (KWLAND above); tall props and labels kept out from
   under it (the Sun and panel titles moved).
10. **The close: PASS.** The payoff (3:59: the Help Desk wide, the jam jar lid-down in hot tap water, then Basil close holding the lid in a
   cloth, the jar open, POP!, "So THAT's how!"); "Tell someone at home!"; the read-along (five); "Now you know!" held 2.0 s (272.2 -> 274.2)
   before the like and subscribe beat for grown-ups (`../subscribe_end.js`).
11. **Thumbnail: PASS.** Basil (his plain painting, no items) big at the left, surprised; a saturated hot magenta burst; STUCK LID? (no
   answer); the kaya jar with its metal lid close up and a ? (no water, no heat lines, no arrows); the buddy and the colour differ from EP21
   (Momo, lime). `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; the stills and sheets: Pip without goggles, Momo plain, Basil plain, only the teacher's paintings
   (shot_rules: every Basil draw `basil_*`, no code hat); the props in Basil's paws are held, not worn; no broken or cut-off parts seen on
   any buddy shot.
13. **Shots and timing: PASS.** `shot_rules` ALL RULES PASS on the census and on the video (0 cuts inside lines, 0 cropped faces / bubbles
   / sound-words, longest shot 8.71 s, no near-duplicate cut, no frozen pose or still raised arm); every line under 8 s (longest 6.38 s,
   h004); `hold_check` longest hold 8.75 s, 0 over 10 s; `face_cover_scan`: no face covered; sound-words inside the frame, off faces.
14. **The file: PASS.** ffprobe `1920,1080,60/1,16892` (281.53 s); -16.1 LUFS, true peak -3.7 dBTP, 0 decode errors; music under the
   whole episode (theme / lite / wonder / calm beds over every scene, a soft calm bed under both countdown rings, the BLAST under "Now you
   know!" as EP20-21; no NaN; the quietest second of the mix -32.5 dB, a card's gap with the lite bed under it).
15. **Science: PASS.** Objects expand when they gain heat and contract when they lose heat; the volume changes, the mass stays the same (the
   only numbers drawn are the balance's 120 g, said as "the same"); the hot ball drawn only a little bigger (92 vs 76) and too big for the
   ring's hole (85); the clamp holds the ball over the flame, nobody near the burner; the air in the flask expands and takes up more space
   (no particles); the liquid level rises in hot water; roads expand on hot days, so the gap is narrower on a hot day and a road with no gap
   cracks; ice gains heat and melts, water gains heat and turns into steam, and back when heat is lost; STEAM is a labelled box, never a
   drawn cloud (FLAG 2); the metal lid in hot water gains heat and expands, so it gets looser; hot tap water in a shallow bowl, the jar
   opened with a cloth.
16. **Spelling list: PASS.** Five words, all real key words, the old no. 22 comb's pairs verbatim, in the order first said; `add_spell_clips.py
   --dry-run`: 5 pairs, 10 lines, 10 already have Heart's clip, 0 to record; no sentence holds another form of its word (spell-complete test
   passes: expand/expansion and contract/contraction each in their own sentence only).
17. **Title: PASS.** "Expansion and Contraction: Expand, Contract, Melt | How Does Hot Water Open a Stuck Lid? | P4 EP22" (98 characters).
18. **Upload: PASS.** A new upload (no replaces / retire_old), public, Made for Kids (set by explained_upload.py); `--check` then the upload:
   both P4 playlists at position 22 right after the live EP21 1Zhj_FDjRaA; chapters in the description (8, every one at least 10 s), the
   grown-ups line after the first paragraph.
19. **App: PASS.** TheOneApp no. 22 edited in place (`was: '1GYRMP3mNKs'`, eight moments, the old keys moved: O.effects, M-06, M-43,
   mix:heat:7, mix:heat:4, mix:water:9, lab:p4-7-3), comb 22 = the five key words; npm test 645 pass, 3 fail (208, 636, 639: as main); the
   website never deployed; PR #314 opened (the merge was refused by the permission check: left open for the main session, which has the
   teacher's standing OK).

## Result
4:41 (281.53 s, 1920x1080, **60 fps**, 16892 frames), 70 staged shots, 2 camera moves. Uploaded 30 Nov 2026 as **ip_N1okTrUE**
(public, Made for Kids, the buddy thumbnail: Basil, hot magenta burst, STUCK LID?), both P4 playlists at position 22 right after EP21
1Zhj_FDjRaA. Chapters in the description (0:00, 0:22, 0:59, 1:39, 2:17, 2:57, 3:31, 3:59); `apply_chapters.py --only ip_N1okTrUE`: 0 of 0.
The description says NGSS 5-PS1-2 (the weight is conserved when heating or cooling) where the script had 5-PS1-4 (mixing substances).
Checks on the final video: shot_rules ALL PASS; hold_check longest 8.75 s, 0 over 10 s; camera_motion_check PASS; face_cover_scan no face
covered (census); -16.1 LUFS, true peak -3.7 dBTP, 0 decode errors; ffprobe 1920,1080,60/1. The first render passed every check and is
the one uploaded.

## 60 fps + chant fix, 4 Dec 2026 (`bash rerender60.sh 22`)
- Re-rendered at 60 fps (render.js already `FPS = +(process.env.FPS || 60)`), the committed `tl_p1.json` and cues kept byte-identical;
  voice clips re-made (largest length change 21 ms). Built twice: the first final (04:46 UTC) was lost when the container restarted
  (/dev/shm wiped) while it waited for the 08:00 UTC quota reset; the rebuild gave the same frames, duration and checks.
- **The one change besides the frame rate** (s3.js, the NOW YOU KNOW! card, as P4 EP4-6, EP17-21): the trio SAY "Now you know!" in
  their talking paintings (a hop on "Now") and the cheer bursts start when the chant ends (`nykEnd()` = u1305.end). Before the fix the
  census failed the mouth rule at u1305; after it ALL RULES PASS. Words, art, timeline, voices, music and length unchanged.
- **Live now: RelFqrJyt4k** (public, Made for Kids, 2026-12-04), replaced **ip_N1okTrUE** (NEW VERSION first line, out of both P4
  playlists, Unlisted, never deleted). PLK9BW3T6kXx4 and PLPfEuT7l4KjI: index 24 in both (the old one's slot, after 8efHsNifk5Q).
  Title, description, tags (14), category 27 from the live copy (`upload_ex_60.json`); buddy thumbnail `thumb_buddy.jpg` (matches the
  live one, 0.13/255). set_buddy_thumbs.py: not in MAP; apply_chapters.py --only RelFqrJyt4k: 0 of 0.
- Checks: ffprobe 1920,1080,60/1, 16892 frames; 281.533 s vs 281.533 s at 30 fps; -16.1 LUFS, true peak -3.6 dBTP; 0 decode errors;
  mix 0 NaN; shot_rules ALL PASS (census and video); hold_check longest 8.75 s; camera_motion_check PASS; no face covered. Compare
  sheet: the same pictures (0.9-2.8/255); the live copy's YouTube frames hq1-3 are the same shots (8.0, 1.6, 14.0; hq1 and hq3 looked
  at: the same art, the camera a moment apart).
