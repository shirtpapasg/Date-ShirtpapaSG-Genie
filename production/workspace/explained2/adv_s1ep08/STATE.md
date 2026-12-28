# TheOneApp, ADVENTURE S1 EP8 "Three Rivers Rising" (the Season 1 finale): THE 2D BUILD. STATE

Built line for line from the approved script (vault `Plans/videos/Adventure/s1_ep08_three_rivers_script.md`, approved 28 Dec 2026) on the
EP7 2D code (`../adv_s1ep07/`, untouched). Rules: vault `Reference/Adventure-Rules.md`, `Reference/Adventure-Drawing-Library.md`.
**STOPPED BEFORE THE FULL RENDER, as asked: there is no video yet. Nothing uploaded, scheduled, merged or deployed.**
111 spoken lines, word for word, in order, same speakers (`check_script.py`: 0 mismatches). Story body 10:50.7 (650.7 s); the 18 s
slate goes in front at the render. 150 shots, 2 camera moves (the two shrinks).

## What there is to look at (session scratchpad `adv_ep08/`; not committed)
`model_sheet_ep08.jpg` (every new person side-on and front-on, the Stranger with and without the coat hem, poses, sizes),
`sets_sheet_ep08.jpg` (the 14 sets), `stills_ep08_01.jpg` ... `_07.jpg` (one still per shot, 24 to a sheet, each numbered with
shot number, shot id = the line or the [mark] it starts on, shot size, body time).

## Stand-ins
- Every person is a code figure on the v2 rig (`e8art.js` PPL, `e8art2.js` person2 / cast2): Arun, Ms Lakshmi, eight pupils, three
  fishermen / boat crew, Kuya Jun, Lola Nena, Bea, Paolo, Ms Okafor, Mrs Diaz, Leo, and the Stranger (the EP7 figure: poncho, wide
  hat, face never drawn; the white lab-coat hem shows for one frame in the [steps] shot). Every set and prop is code art
  (`e8sets.js` -> `bg8/`, `e8props.js`). Pip, Momo and Basil are the teacher's paintings; GLITCH is the code stand-in.
- Voices. Pip, Momo, Basil, Heart, GLITCH: as before. The guests are in `recipes_ep08.py`, every one a **stand-in, waiting for the
  teacher's OK**: Arun, Ms Lakshmi, Kuya Jun, Lola Nena, Bea, Ms Okafor, Mrs Diaz, Leo (Paolo does not speak). Change an entry and
  only that speaker's lines are recorded again.
- The Stranger (Dr Shortcut) is NOT synthesised (`make_voice.py` refuses the speaker). His three lines are the teacher's recordings
  in `voice_ext/z06.wav`, `z07.wav`, `e06.wav` (git-ignored); the shots are timed to them (4.68 s, 5.58 s, 4.33 s of speech).
- **Nobody has listened to this build at all**: no voice, no mix. Words are machine-aligned; one line (s04 or s05) had a partial
  alignment (its last two words share one span).

## Files
`script.py`, `check_script.py`, `make_voice.py`, `recipes_ep08.py`, `build_tl.py`, `e8art.js` (people), `e8props.js` (props, paws,
weather; the EP8 props are at the end), `e8sets.js` + `bake8.js` (-> `bg8/`), `make_world.js` -> `e8world.js` (the map on GLITCH's
screen), `e8art2.js` (shot helpers, the v2 rig, the rules' signs), `e8s1.js` (staging helpers, cold open, title, Act 1 Kerala),
`e8s2.js` (Manila, ride 1 inside the jug, Houston, act break 1), `e8s3.js` (Act 2 the cut, ride 2 inside the towel and on the glove,
Manila on the roof, act break 2, Act 3), `e8s4.js` (the three crossings, the close, the void deck and the Stranger, the ending),
`e8fin.js` (like-and-subscribe, the end card with the script's small print, the shot list), `page.html`, `sound_cues.js`, `song.js`,
`nudge_bubbles.py`, `run_render.sh`, `finish.sh`, `make_full.sh`, `make_slate.js`, the check tools, `msheet8.txt` (the model sheet),
`stills8.js` + `stills8.py` (the numbered stills sheets), `dupcheck.js` (names declared twice across the page's scripts),
`qa/checks_ep08.txt` and `qa/shot_rules_ep08.txt` (the last check run). Engine files copied unchanged from EP7.

## Rebuild
(`/dev/shm` is lost on a container restart: `voice` and `out` are links into `/dev/shm/adv_s1ep08/`; re-run from the start; the
voices come out with slightly different timing. Put the Stranger's three recordings back in `voice_ext/` first.)
`python3 make_voice.py` -> `python3 build_tl.py 1` -> `node bake8.js` -> `node dump_cues.js` -> `python3 cue_check.py` ->
`SFX_DIR=/dev/shm/advsfx node song.js 1` -> `python3 counter_check.py` -> `node ../kit/bubble_layout.js . 1` -> `python3
nudge_bubbles.py` -> `node ../kit/shot_check.js . out/shot_census.json .1` -> `python3 ../qa/shot_rules.py . out/shot_census.json
--basil-set basil_` -> (from explained2/) `node qa/face_cover_scan.js adv_s1ep08 1 0-651` -> `node cutcheck.js <dir>; python3
cutcheck.py <dir>` -> `node textbox_check.js` -> `node limbcheck.js` -> `node b2scan.js shots` / `selftest` -> `node rulescan.js` ->
`node dupcheck.js` -> stills: `node stills8.js <dir>; python3 stills8.py <dir> <out>` -> model sheet: `node figtest.js out.png
@msheet8.txt` -> NOT YET RUN: `./run_render.sh` -> `./make_full.sh`.
Node commands need `NODE_PATH=$(npm root -g)`. `make_world.js` needs the npm packages world-atlas and topojson-client.

## Checks (last run: `qa/checks_ep08.txt`)
- check_script 0 mismatches. cue_check PASS (156 cues). counter_check PASS: the five wrong ideas (a04, m04, b03, n02, x06) are each
  answered within 0.6 s of the wrong line's end. Mix written once (`out/mix_p1.wav`, -15.8 LUFS), unheard.
- shot_rules: no cut inside a line, nothing cropped, longest shot 10.0 s, 2 moves. Still flagged: e06 (the Stranger speaks over
  the notebook, only his gloved hand in shot, as scripted); GLITCH held still in four shots (the hand on his shoulder, the chip
  going in, the red screen: as scripted); the buddies' cheer pose held 1.6 to 2.8 s in five shots; rides 1 and 2 open on their move.
- limbcheck 0 (10 insert shots; SEAT CHECK 0). rulescan 0. textbox_check PASS. dupcheck 0. b2scan selftest 13 of 13 caught.
- b2scan shots: ARM 0, PELVIS 0, SEAT 0, SHOULDER 0, SUPPORT 0, HOLD 0, FACING 0, SLIDE 0; LIMBS 1: Arun "drawn twice" inside the
  ride 2 shrink (the transition draws its first picture in two layers; one Arun is seen).
- cutcheck: 1 cut under 35 %: shot 8 (c05, the three panels shrinking into the three call windows: meant to be continuous).
- face_cover_scan: GLITCH's face under his own red screen (z09 to e05, as scripted); the Stranger's undrawn face under the edge of
  his own bubbles in z06 / z07 (17 to 22 %). Nothing else.
- facing_scan: no backwards movers; 6 for eye review (the rafts and boats).

## S1 EP8 changes to the engine
- `P2` now pulls an asked hand point in to what the arm can reach (the cap B2ARM is unchanged: an arm never stretches) and `HN(who)` /
  `HF(who)` give the hand centres as drawn; whatever is held is drawn at the hand, not at the asked point.
- `HUDCLOCK` off; the clock is the three-panel card (`clock3`) at the four marks. Captions exactly as scripted.
- The two POP! marks come 0.25 s after their lines (r03, s05), so that no cut falls inside a line (the word POP! is still spoken).

## Open faults and substitutions (honest list)
1. No voice and no mix has been heard by anyone; eight guest recipes are unapproved stand-ins.
2. Staging the rig cannot do, replaced as follows. Pip "takes Arun's wrist": Arun holds his own hand out, Pip beside him. Momo "puts
   a paw on his arm": she stands close. Momo's tub test, Pip rinsing and gloving the hand, Momo jamming the spare jug, Basil's torch
   in the jug: paws-only inserts with the buddy's head in a round portrait. In the tub test the paw lets each piece go about a
   third of the way above the water and it drops in (the short-forearm rule). Basil shutting the cooler lid is not shown. Basil's
   safety rope is a drawn band round his middle with Ms Okafor holding the other end. Bea's cup only tips towards the water (a
   kneeling arm cannot reach below the roof edge). Leo and Mrs Diaz cross the ladder on their knees, upright, hands just above the
   rails, not on all fours. Ms Okafor pushes the walkway by a rope loop on its end.
3. k04: Momo's two paws come in from the right as one thick block; it passes the limb check but reads poorly.
4. [chipin]: the chip is small and half hidden by the gloved hand at the port. z04: the bubble is squeezed beside the small GLITCH.
5. The pupils: eight drawn (four designs, varied hair); "twenty" is carried by the 20 / 20 tag, not by twenty figures.
6. The jug lantern (a torch in a clear jug of water) is drawn as glowing; it has not been tried in real life.
7. The guests' faces are the plain stand-in faces; local dress is only colour (no sari, no uniform details).
8. `e8props.js` still holds EP7's unused props; `earthP` there points at EP7's globe data, which is not loaded (never called).
9. Scene name is empty for the e04 chant shot in the census (no effect on the picture).
