# P4 EP12 "Hypothesis and Fair Test: Does Squashing Plasticine Change Its Mass? | P4 Science": the tenth new-style TheOneApp, Explained episode. STATE (30 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep12_explained_script.md`, v2 with Basil's spot-the-mistake,
**v3: the Mark Sentence cards spread out**); the teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put
them live" (later EP15; no review round). **LIVE: https://youtu.be/qGGT8SioHv0** (30 Nov 2026 UTC; both P4 playlists after Nl6slGCZGO4,
position 12; TheOneApp PR #302, entry 12B + its comb + Heart's RESULT clips: open, the merge was refused by the session's permission check). Copied from `../p4ep11ex/` (the live 11B: the key-word shelf, the
P3 Mark Sentence cards, the spot-the-mistake easel / ring / strike, the buddy thumbnail) and changed only here; the one shared file changed is
`../thumb_p4ex.js` (an entry added for p4ep12ex). New here: `ep12art.js` (all the episode's code art).

## The episode
4:35.5 (END 275.5 s, 1920x1080, 30 fps). File in RAM: `/dev/shm/p4ep12ex/p4ep12_ex.mp4` (rebuilt by `rebuild_and_upload.sh` if missing).
70 staged shots, 2 camera moves (the ZOOM IN! dive through the balance onto the plan board, the SHRINK! onto the ball). No GLITCH, no
costumes, no guest: Pip in his goggles (items_options C), Basil and Momo bare; no run poses (nobody runs; the riders slide standing).
Scenes: hook (a ball of green plasticine on an electronic balance, 50 g, beside the same plasticine squashed flat on a second balance, its
display under a yellow ? note; DOES SQUASHING / CHANGE ITS MASS?, SQUISH!; Heart at 0.2 s) + the trio beat (Momo presses the ball flat,
SPLAT!; "Oops. Was I meant to do that?") · welcome · pick (the ball on the balance, 50 g, MASS pops; squashed: the ? note; cards 1 THE SAME
(=), 2 MORE (up arrow), 3 LESS (down arrow), each the pancake on a balance reading ? g; the cards show dim until named) + lock-in · picks
(Basil 1, Momo 2, Pip 3) · ZOOM IN! (the plan board PLAN A FAIR TEST, three empty boxes, ✗ just a guess / ✓ plan a test; box 1 HYPOTHESIS
(a thought cloud: the ball and ?); Basil's hypothesis (MY HYPOTHESIS: ball = pancake); **card 1**; box 2 FAIR TEST (FAIR TEST and VARIABLE
pop); CHANGED: THE SHAPE (the ball and the pancake, each outline red-traced); KEPT THE SAME (the same plasticine, the same balance);
**card 2**; MEASURED: THE MASS (RESULT pops; the display ? g red-traced); Momo: but WHY?; the board whole, CHANGED -> MEASURED joined by a
plain red line with a dot running along it (no arrowheads), one change caused the result; **card 3**) · the ride (on the ball: the trio on
its flanks, a rolling pin (seen end-on at an angle, its handle towards us) hovering; it comes down on the middle, SQUASH!; Momo and Basil
slide outwards, WHEEE!; the whole pancake, its outline red-traced, ✓ nothing falls off, ✓ nothing is added; Basil: every bit is still
here!; it lands on a huge balance pan, BEEP!, the display 50 g (red-traced); the trio read it, POP!) · side by side (BALL 50 g vs PANCAKE
50 g, the digits traced; SAME MASS: 50 g, DIFFERENT SHAPE (outlines traced); Momo's balance 45 g; her pancake with a bite-sized piece
missing, the gap red-traced, the piece beside it (Pip says it); TWO THINGS CHANGED: 1 the shape, 2 a piece taken off, ✗ not a fair test;
PLASTICINE CUBE vs WOODEN CUBE, the same size (red outlines, 3 cm on two edges, plain lines); about 45 g vs about 15 g, BOING!, What it's
made of matters!; Basil: ...hypothesis changed (oops)) · SPOT THE MISTAKE (Basil's MY NOTES easel, line 1 "A hypothesis is a wild guess."
(a big ?), line 2 "In a fair test, change only one variable." (ball -> pancake); SPOT THE MISTAKE? CROSS YOUR ARMS!; the ring, 5 s, both
lines beside it, Basil small and worried; "a wild guess" struck through in red, "what you think will happen, / based on what you already
know." written under it in green (Heart says why); Basil shy (oops) through the whole fix, Momo and Pip arms crossed; the cream MARK
SENTENCE strip read by Momo; YOU +1, the buddies nothing) · the answer (card 1 THE ANSWER; the ball and the pancake 50 g each, nothing
added · nothing taken away, only the shape changed; YOU +1, Basil +1; Momo: so I change it!; the trio round the two balances, EVIDENCE
pops; **card 4**) · tell someone at home · the read-along (six words, three shots) · "Now you know!" + 4 s.
- **The Mark Sentence cards SPREAD OUT (v3, the teacher 30 Nov; for EP13 to copy):** each card sits straight after the beat that shows its
  idea; no end block, no "words that earn marks" chapter, Heart's "Now, here are the words that earn marks." cut. Each placement is two CARD
  shots made by `msCard(i, prev)` in s3.js, spread into the shot lists (`...msCard(0, "z104")` in SH_ZOOM etc.): `msIntro` (the card flies
  in over the scene's own set, blurred, not yet lit; the reader pops into the disc and says "Say it with me!": a new line per card,
  m1s..m4s) then `msShot` (the card alone on its colour, read, about 2.5 s still: post 3.0). `MSC` holds each card's sid, id, reader,
  disc, keys / keyAt, background, `set` (the scene it sits in: the intro's blurred backdrop) and `others` (the two small buddies);
  `MSC_PREV` the line before each card (the intro's cut). In script.py each card is `("mark", "cardN"), ("wait", .2), ("say", "mNs", P,
  "Say it with me!"), ("wait", .6), ("say", "m10x", P, ..., post 3.0)`. Placement here: card 1 HYPOTHESIS after Basil's hypothesis (z104),
  card 2 FAIR TEST after KEPT THE SAME (z107), card 3 MEASURE THE RESULT at the end of ZOOM IN! (z110), card 4 SHAPE AND MASS after the
  answer (a105: the later of its two beats, the House Rules). All four read by Pip (the script's reader; one purple disc). The shelf
  slides aside for every CARD shot (SHELF_AWAY). The vault's v3.1 rules (no card between a lead-in and its beat; no card straight after the
  strip that says the same sentence) hold: card 1 is in ZOOM IN!, not after Momo's strip (n106 says the same sentence).
- **The key-word shelf: MASS, HYPOTHESIS, FAIR TEST, VARIABLE, RESULT, EVIDENCE = EXACTLY the 12B spelling comb** (TheOneApp spell-words.js
  12B), in the order first said: the script's comb of six (its v2 shelf line named four; the brief: one list of at least five). Five pairs
  are no. 12's (Heart's clips exist); RESULT's word + sentence clips were made with the vault's Heart clip kit (`add_spell_clips.py --check
  6`: "the recipe reproduces Heart's spelling voice") in the same TheOneApp PR. Pops (all o.at, no dimming): MASS (l102, the pick's ball
  on the balance: "mass" is first said in the hook's "Does its mass change?", but the shelf is hidden in the hook, as EP10 popped MASS at
  its definition), HYPOTHESIS (z103), FAIR TEST and VARIABLE (z105; post 2.8 and the cut at .97 so VARIABLE flies home inside its shot),
  RESULT (z108), EVIDENCE (a105, post 2.8). The read-along has three shots (1-2, 3-4, 5-6 + Well done!), `window.KWRC = { y0: 170, gap: 88,
  max: 1.5 }`. The shelf reaches y 420 with six pills: keep labels out of x > 1400, y < 430.
- **The art is code** (`ep12art.js`): `ballP` (green plasticine, finger dents), `pancakeP` (the SAME plasticine: R = 2.26 r, thickness .26 r,
  so pi R^2 h = 4/3 pi r^3; o.bite: a bite-sized piece masked out of the rim (the background shows through), o.biteTrace, o.trace),
  `pieceP` (the pinched-off piece), `squashP(t, f)` (ball -> pancake keeping the volume, W^2 H / 2 = r^3), `pinP` / `pinEnd` / `pinPersp`
  (the rolling pin; the ride uses pinPersp), `cubeP` (3 cm cubes, plasticine or wood, the SAME size; o.trace, o.dims), `planBoard` (PLAN A
  FAIR TEST, boxes 1 HYPOTHESIS, 2 FAIR TEST, 3 RESULT; o.show, o.lit, o.only), `cardPic12`, `easelE12` (Basil's notes: o.lit, o.strike on
  "a wild guess", o.fix the two green lines under it), `rideWorld12` / `rideBlob` / `rideTopY` / `rideW` / `rideH` (the ride: one blob on
  the desk top flattening at constant volume; riders keep their fraction of the half-width). EP10's `ebalE10` is the balance everywhere.
- Files: `script.py`, `make_voice.py` (EP11's, unchanged), `s1.js`, `s2.js`, `s3.js`, `ep12art.js`, `sound_cues.js`, `fixbub.py` (the four
  "Say it with me!" bubbles above Pip's disc, Basil's line 2 above the easel, Momo's mark sentence inside the frame kept at the scene's
  spot), `upload_ex.json`, `rebuild_and_upload.sh`, `thumb_buddy.jpg` (`../thumb_p4ex.js p4ep12ex`: Momo surprised, a magenta burst (EP11
  blue), SAME MASS?, the ball on a balance at 50 g beside the pancake on a balance reading ? g), `qa/`, `voice_json/`.

## Checks (qa/)
Before the render: `shot_rules` ALL RULES PASS on the census (0 cuts inside a line, 0 crops, longest shot 8.63 s, 2 moves; every Basil
draw a painted `basil_*`, no code hat, Pip's goggles whole); `face_cover_scan`: no face covered.
On the video (the fourth render): `shot_rules` ALL RULES PASS (the near-duplicate test included); `hold_check` longest hold 7.75 s, 0 over
10 s; `camera_motion_check` PASS (2 moving: the SHRINK! landing with the pin coming down, Momo's close-up on the turning sunburst);
`finish.txt` 275.6 s, -16.1 LUFS, true peak -3.2 dBTP, 0 decode errors, 8267 frames.
Renders 1-3 failed checks and were fixed: render 1 (cards then still in the old placement) stopped for the v3 change; render 2 a 16.8 s
hold (FAIR TEST / CHANGED / KEPT, three pale inserts: CHANGED now dark navy) and a 9.8 s run (the piece / TWO THINGS CHANGED: now dark plum);
render 3 two near-duplicate cuts (the ball -> the cards: the cards on the dark stage; the squash -> the slide: the slide on its own
backdrop) and a third "moving" shot (the cards scaled as they lit: now only brighten; the on-ball shot on its own backdrop so the cut reads).
Visual review of the renders: the 2 s contact sheets and the six cut sheets (69 cuts).
Visual review before the render: stills every 2 s (contact sheets), four rounds. Fixed: the plan boxes showed their neighbours and the
title ran into the number (o.only, the number above the title); the pick's cards insert opened empty for a second (the cards now show dim
until named); VARIABLE's pop flew across the next shot (longer post, a later cut); the RESULT display flickered made-up numbers (now ? g);
shot 22's chips under the shelf (smaller board, CHANGED / MEASURED inside the boxes, the line below); the ride's rolling pin read as a log
end (now seen at an angle with its handle); Pip off the frame in the trio-reads-50 g shot and the POP! behind Basil; the pancake's bite
showed a grey shadow patch (the shadow masked too); Pip missing from his own line in the missing-piece shot (added at the right); the cubes'
corner under the shelf; Basil's face cut at the frame edge in three close-ups and the easel set; the SQUASH! / SQUISH! / BOING! words at
the frame edge or over a face (the face scan found SQUASH! on Basil and on Pip, the iris of the ZOOM IN! dive over Basil: the dive now goes
through the balance); the WHEEE! word over Momo's bubble; the evidence wide's Pip behind Basil; Basil's line 2 bubble on the paper.

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
-> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh`.

## Result
Uploaded 30 Nov 2026 as qGGT8SioHv0 (public, Made for Kids, the buddy thumbnail set, both P4 playlists at position 12 after EP11
Explained Nl6slGCZGO4). The old no. 12 TlI_2TqstAs stays live. `apply_chapters.py --only qGGT8SioHv0`: nothing to change (the chapters
are in the description: 0:00, 0:14, 0:50, 1:59, 2:27, 2:59, 3:31, 4:04; no "words that earn marks" chapter).
TheOneApp PR #302 (12B + the comb: mass, hypothesis, fair test, variable, result, evidence; 2 new Heart clips for result): npm test 643
pass, 3 fail (208, 634, 637, as main). The merge was refused by this session's permission check: PR #302 is OPEN (merge it, never deploy).
- **For EP13+:** copy the v3 card placement above (msCard / MSC / MSC_PREV, a mark + "Say it with me!" per card in script.py). Two pale
  plain-backdrop inserts in a row fail hold_check: alternate a dark backdrop. A cards insert that opens on the same set as the shot before
  fails the near-duplicate test: change the backdrop. Do not scale whole cards as they light (camera_motion_check reads it as a zoom).
