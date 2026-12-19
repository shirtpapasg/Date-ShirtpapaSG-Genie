# P5 EP3 "Flower Parts and Pollination: Stamen, Pistil, Stigma | What Job Is This Bee Doing? | P5 EP3": the NEW TheOneApp, Explained episode for P5 EP3. STATE (1 Dec 2026)
Built line for line from the build-ready script (vault `Plans/videos/P5-new/p5_ep03_explained_script.md`, v6 + v2 maize: cold open, cards never
back to back, like-and-subscribe end): the cold open in the school garden by day (Momo sets a little dish of sugar water at the foot of a maize
plant, a hand-written BEES WELCOME! sign beside it, a pollen-dusted honeybee on a lily in the next bed: "A sweet snack for the bees! Bees visit
every flower, so they'll come here too.") and its payoff (a breeze sways the tassel, a puff of pollen drifts down to the silks, WHOOSH!; Momo
takes her dish away: "So THAT's how! The breeze carries the pollen grains to the silks. No snack needed!"); the four Mark Sentence cards each
alone (card 1 in the ZOOM IN! straight after the stamen line, card 2 after the ZOOM IN!, card 3 after the ride, card 4 after the spot the
mistake), read by Momo; the spot the mistake on Basil's notes ("Pollination is when pollen grains move from the stigma to the anther." ->
"... are transferred from the anther to the stigma."); the like and subscribe end beat; no GLITCH; no guest (the bee, the lilies, the maize, the
orchid, the sunbird and the grass are code art). The teacher (30 Nov): "continue working on the primary 5 TheOneApp Explained episodes to replace
the old ones", then "i need a full replacement of all the primary 5 and 6 videos". The buddies wear NO items (the script's "goggles whole" and
Momo's "magnifier up" are out of date: Pip plain, Momo her plain thinking painting).
**Status: see "Result" at the end.**
Copied from `../p5ep01ex/` (the key-word shelf, the P3 Mark Sentence cards, the spot-the-mistake easel / ring / strike, the cold open recipe with
a held prop, the subscribe beat, `noitems.js`, the 60 fps `render.js`, lib.js buddy0 `o.held`); `p5e01art.js` swapped for the new `p5e03art.js`.
Shared files used, not changed: `../transitions.js` + `../transitions_sfx.js` (style **"warp", Sparkle Warp**: the script names no transition, so
the theme map's style for reproduction, P5 EP1-8, as P5 EP1), `../subscribe_end.js`, `../qa/*`, `../kit/*`. Shared file changed (backward
compatible): `../thumb_p4ex.js` (a new `p5ep03ex` entry only).
The place: the school garden (bg `gardenv2`, baked) with code-art raised beds. New code art in `p5e03art.js` (see its header): the maize plant
(`maize53`: jointed stalk, strap leaves, the TASSEL of tiny dull flowers with yellow anthers dangling on thin stalks, a young cob in its green
husk with long silks; `o.puff` the payoff's pollen puff from the tassel to the silks), the tassel close (`tasselClose53`), the whole lily
(`lily53`: six petals, six stamens round the pistil, a sticky three-lobed stigma), the lily cut in half on a white tile with tweezers and a
magnifying glass (`cutLily53`, `tile53`; `CL53` + `cutPartD53` give each part's outline for the red traces: stamen, anther, filament, pistil,
stigma, style, ovary, ovules), one stamen big (`stamen53`), a pollen grain (`grain53`), the honeybee (`bee53`: side view, head with a compound
eye and antennae, a fuzzy thorax, a striped hairy abdomen, TWO PAIRS of wings drawn over the body, SIX legs, a yellow pollen load on the hind
leg), the orchid spray and an olive-backed sunbird (`orchid53`, `sunbird53`), flowering grass with dangling anthers and feathery stigmas
(`grass53`), the three card pictures (`cardPic53`: bee / wind / butterfly), the raised bed (`bed53`), the dish of sugar water (`dish53`,
`heldDish53`), the BEES WELCOME! sign (`sign53`), Basil's easel (`easelB53`). Name clashes found and renamed: `PIC` (s2) -> `PIC53`, `AM`
(ep8art.js) -> `AMZ53`.

## THE COLD OPEN AND THE PAYOFF (how P5 EP3 builds them)
- **Momo's action is setting a little dish of sugar water down at the foot of the maize.** Her plain POINTING painting: the curled paw under the
  pointing finger (sprite px 474, 296 of `spr/momo_pointing.png`) holds the dish level under it, drawn inside the painting's own transform
  (lib.js buddy0 `o.held`, `p5e03art.js heldDish53`), so it moves with her. She stands on the paving in front of the raised bed; `s1.js
  momoDish` solves her size and place from the dish's rim point (on the soil at the main maize's foot) and the paving line, never by eye.
  `keepPose` while she speaks.
- **script.py:** scene `hook` = `("wait", .8)`, o001 Momo, o002 Basil "Momo, what are you doing?", o003 Pip hopeful ("Ooh. Maybe butterflies will
  come too?"), o004 Basil doubts ("For these tiny dull flowers? Hmm."); scene `welcome` = Heart's h005 ("Hello, I'm Heart! Hmm... what job is that
  bee doing? Let's investigate!"). No key word is said in the cold open, the pick or the payoff (STAMEN is first said at 1:08, z102).
- **Frame 0 (shot 1, INS):** the garden closer (camera z 1.32): Momo setting the dish down, the maize tassels swaying above, the sign, the lily bed
  with the yellow-dusted bee at the right; WHAT JOB IS / THIS BEE DOING? slammed in by frame 0 and BZZ? by the bee from frame 0.
- **The others arrive by a cut** (shot 2 WIDE: Pip and Basil already standing on the paving, Momo still at the dish), Pip close-up (shot 3), Basil
  close-up (shot 4), then Heart's wide (shot 5).
- **The payoff:** a short WIDE in the garden (the breeze sways the tassels, the pollen puff drifts down to the silks, WHOOSH!; Momo lifts her dish
  away, Pip and Basil watching), then the MEDIUM (the script's shot 58): Momo with her dish beside the main maize, the puff reaching the silks,
  THE BREEZE and SILKS chips; she speaks the line.
- **The spot the mistake is a different misconception** (the cold open: bees visit every flower; Basil's notes: the pollen's direction
  backwards); Momo (the cold-open buddy) picked her wrong idea (card 1), Basil picked right (card 2), Pip 3.

## The episode
Scenes: the cold open · welcome · pick (the maize field: TINY DULL FLOWERS, NO SCENT, NO NECTAR, MAIZE (CORN); the tassel close: LITTLE YELLOW
TIPS, IN THE BREEZE; 1 BY BEES · 2 BY WIND · 3 BY BUTTERFLIES, each lighting as read) + lock-in (the maize inside the ring) · picks (Momo 1, Basil
2, Pip 3) · ZOOM IN! (move 1: the dive onto the cut lily on its white tile on the garden table; STAMEN traced and labelled blue · card 1 · the
stamen close: ANTHER, FILAMENT (blue) · the anther close: POLLEN GRAINS (blue), they contain the MALE REPRODUCTIVE CELLS · Momo: what's in the
middle? · the pistil lit and traced: STIGMA (sticky), STYLE, PISTIL (black) · the ovary through a big magnifying-glass lens on deep blue: OVARY,
OVULES (black) · Pip counts: MALE: anther, filament / FEMALE: stigma, style, ovary) · card 2 · the ride (move 2: Sparkle Warp onto an anther of a
big lily; the trio among big pollen grains, ACHOO!; the bee lands, grains and the trio cling to its hairs, BZZZ!; Momo and Pip on its fuzzy
thorax in flight, WHOOSH!; the second lily: grains rub off onto its sticky stigma, STICK!; the trio stuck on the stigma, laughing; the two lilies:
the bee's path red-traced FROM THE ANTHER TO THE STIGMA, POLLINATION; goodbye; Sparkle Warp POP! back to the garden) · card 3 · side by side
(ORCHID at the Singapore Botanic Gardens with a sunbird | GRASS FLOWERS on the school field; the orchid lit: COLOURFUL PETALS (traced), SCENT,
NECTAR, ANIMAL-POLLINATED; the grass on a deep green ground: DULL, NO SCENT, NO NECTAR, WIND-POLLINATED; the grass close with Momo hosting:
ANTHERS HANG OUT (traced); the feathery stigmas very close: FEATHERY STIGMA (traced), LIGHT POLLEN; Pip: like the maize flowers?) · spot the
mistake (Basil's notes; YOU +1) · card 4 · the answer (card 2 THE ANSWER; the maize again: DULL: no colour, NO SCENT, NO NECTAR, ANTHERS HANG OUT,
SILKS; YOU +1, Basil +1; Momo; Basil) · THE PAYOFF · tell someone at home · the read-along (six) · "Now you know!" (about 2 s) · the like and
subscribe beat.
- **Mark Sentence cards:** four, read by Momo (her coral disc), each with her own "Say it with me!", EACH ALONE: card 1 (1:14) after Heart's stamen
  line, card 2 (1:53) after Pip's count, card 3 (2:40) after the POP! back, card 4 (3:57) after the spot-the-mistake score; each intro drawn LIVE
  over its own set, blurred, never the shot just before it (card 1 the cut lily on its tile, card 2 the ovary close, card 3 the two lilies, card 4
  the easel on the stage). Footer "Primary 5 Science · Cycles · Reproduction: flower parts and pollination" (the script's); highlights STAMEN ·
  MALE PART; PISTIL · FEMALE PART; POLLINATION · TRANSFERRED · ANTHER · STIGMA; ANTHER · POLLEN GRAINS.
- **The key-word shelf = EXACTLY P5 comb 3 (TheOneApp):** six pills, filled in the order first said: STAMEN (z102), ANTHER (z103), POLLEN GRAINS
  (z104), PISTIL and STIGMA (z106), POLLINATION (r107); the read-along in the script's order (stamen, anther, pistil, stigma, pollen grains,
  pollination). `window.KWLAND`: every pop holds 2.0 s and lands before its cut (STAMEN 73.51 / cut 74.54, ANTHER 85.36 / 87.07, POLLEN GRAINS
  91.00 / 93.07, PISTIL 98.32 / 102.71, STIGMA 101.95 / 102.71, POLLINATION 150.53 / 154.05). The shelf slides aside for the ride (`away` on the
  ride shots) except the two-lilies shot where POLLINATION pops, and for the cards and the rings; chips, labels and panels kept out of the six
  pills' corner (x > 1540, y < 470).
- **No items:** `noitems.js`; Pip without goggles, Momo plain (her orange paintings), Basil plain; nothing code-drawn on anyone (the dish is a prop
  held in Momo's painted paw, not worn).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
(60 fps) -> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh` (it also stops unless ffprobe reads
1920,1080,60/1). Every line aligned (pocketsphinx; seven aligner words added: animal-pollinated, wind-pollinated, anther, anthers, colourful,
stamen, stigmas; o003 aligned partially, its last two words spread over the last span). `voice_json/` keeps the word timings of this build.

- **Fixes from the visual review before the render** (stills every 4 s, then every 2 s, 156 frames (`/dev/shm/p5ep03ex/sh/`), each fixed shot
  again (`pr/`), then a second pass offset 1 s with the bubbles laid out, 155 frames (`sh2/`)): the big question words under the logo (moved down);
  the dish off the maize's foot and the bee too small (moved, bee x1.35); Pip and Momo crowding in the welcome wide; the cut lily too small on its
  tile (bigger, a wide white tile); a dim bug that faded the whole pistil in the ovary close (`cutLily53` now dims by part group); the STAMEN, POLLEN
  GRAINS and PISTIL labels under their own key-word pops (moved / delayed until the pop has flown); the bee's wings hidden under its body (drawn on
  top, darker veins); the trio on the bee's back too small (bigger bee, bigger riders); the bee covering the second lily's stigma (moved aside, the
  stigma drawn in front, grains appearing on it); the feathery stigmas only a few strokes (real plumes); Pip's maize bubble near the shelf; the
  blurred tassel chips behind Pip; the maize cob too small and the SILKS lines pointing at the wrong place (`MAIZE53.silk`); the grass too small in
  its panels; Basil behind Momo in the spot MED; the POLLINATION tag and TO THE STIGMA chip shown too late (r107 held .9 s longer); the SILKS tag
  only at the answer's last word; the payoff's chips over the sign and WHOOSH! near the shelf. shot_rules on the census: ACHOO! at the frame
  edge, the trio off the top of the frame as the bee lands, Momo's cheer held still 4.6 s twice, POP! (the kit's spot) off the frame edge (the
  back-to-size wide re-staged and the burst point moved): all fixed, then ALL RULES PASS; face_cover_scan: no face covered.
- **After the render:** the 2 s contact sheets (`/dev/shm/p5ep03ex/v1/`, `vsheet_*`, 13 sheets, 155 frames) and the cut sheets
  (`/dev/shm/p5ep03ex/cut/cutsheet_1..6`, 70 cuts). hold_check found one hold over 10 s: 12.5 s at 95.5 (the pistil insert and the ovary close read
  as one picture). Fixed: the ovary close is now seen through a big magnifying-glass lens on a deep blue ground (`shotOvaryLens`); only frames
  6000-6600 (100-110 s, two render chunks) were re-rendered (`render.js 1 3 100 110`, under the lock) and spliced in by packet count (6000 + 600 +
  12041 = 18641 frames); the decoded frames either side of the span (5995-5999, 6600-6604, 18636-18640) are identical to the first render
  (framemd5). Then a check of the mix found **NaN samples from 32.34 s on** (two sound cues with no value: `softwhoo` needs a pan index, `whirr` a
  duration): both given values, `song.js` re-run (0 NaN, the quietest second -35.4 dB, none below -40 dB), the audio re-muxed onto the same video
  stream with finish.sh's filter chain; every check run again on the final file.

## THE PRE-UPLOAD CHECKLIST (vault `Reference/Explained-Checklist.md`, copied and filled BEFORE the upload)
Evidence: the stills (RAM `/dev/shm/p5ep03ex/`: `sh/` every 2 s before the render (156 frames), `sh2/` offset 1 s (155), `pr/` every fixed shot,
`v1/` + `vsheet_*` every 2 s from the render, `cut/cutsheet_*` two frames per cut (70 cuts)), `qa/` (every check's output), the ffprobe line. All 19
items PASS; filled in BEFORE the upload.
1. **Cold open: PASS.** 0:00 Momo in the school garden setting a little dish of sugar water at the foot of a maize plant, BEES WELCOME! sign, a
   pollen-dusted bee on a lily in the next bed (shot 1; WHAT JOB IS / THIS BEE DOING? and BZZ? in frame 0, so the question is on screen inside 5 s);
   her line (o001 from 1.0 s); Basil "Momo, what are you doing?" (6.27 s); Pip hopeful (butterflies?); Basil doubts (tiny dull flowers?); Heart:
   "Hello, I'm Heart! Hmm... what job is that bee doing? Let's investigate!" (h005, 15.2 s); her mistake leads to the pick (Momo picks 1, by bees).
   Safe: a dish of sugar water.
2. **The pick: PASS.** Three numbered cards (1 BY BEES · 2 BY WIND · 3 BY BUTTERFLIES, each with its picture), the ring (6 s + bell, 7.2 s scene),
   LOCKED IN!, the four-face score bar from the pick to the answer; the buddies reveal after the viewer with one line each (Momo 1, Basil 2, Pip
   3); the cold-open buddy picks her wrong idea; the wrong idea rotates (EP1 Basil's, here Momo's; Pip's butterflies the other wrong card).
3. **ZOOM IN! (move 1): PASS.** The dive onto the cut lily on its white tile on the garden table (shot 16); one part at a time, lit / red-traced /
   labelled (blue male, black female, as the Activity Book): STAMEN; ANTHER and FILAMENT; POLLEN GRAINS; PISTIL, STIGMA, STYLE; OVARY, OVULES.
4. **The ride (move 2): PASS.** Sparkle Warp shrink in onto an anther and POP! back (`TRS = "warp"`: the theme map's style for reproduction; the
   script names none); `shot_rules`: moves 2; `camera_motion_check` RESULT: PASS (0 moving shots counted on the video, 68 still shots, largest
   travel 32 px: animation).
5. **Side by side: PASS.** ORCHID | GRASS FLOWERS, then each lit: the orchid's petals red-traced (COLOURFUL PETALS, SCENT, NECTAR), the grass (DULL,
   NO SCENT, NO NECTAR), the dangling anthers red-traced (ANTHERS HANG OUT), the feathery stigmas red-traced (FEATHERY STIGMA, LIGHT POLLEN).
6. **Spot the mistake: PASS.** Basil's MY NOTES easel, one real mistake ("Pollination is when pollen grains move from the stigma to the anther.": a
   different misconception from the cold open's "bees visit every flower"); "Spot the mistake? Cross your arms!" and the ring (5 s count + bell);
   red strike through "move from the stigma to the anther.", then the green "Pollination is when pollen grains are transferred from the anther to
   the stigma."; the doodle's arrow cross-fades from stigma -> anther to anther -> stigma; Basil worried (thinking) in the ring and shy (oops)
   through the fix, the strip and the score; Pip reads the mark sentence (definition 1.12); YOU +1, the buddies nothing (SCORE4 [1, 0, 0, 0]).
7. **The answer and the score: PASS.** Card 2 (THE ANSWER stamp); the maize again: DULL: no colour, NO SCENT, NO NECTAR, ANTHERS HANG OUT, SILKS on
   the young cob; YOU +1, Basil +1 (2 : 0 : 0 : 1); Momo: not every flower is for bees; Basil: as I said.
8. **Say it with me: PASS.** Four P3 Mark Sentence cards, one sentence each (cards 1, 2 = definition 1.15; card 3 = 1.12; card 4 = 1.10, word for
   word), "1 of 4" ... "4 of 4", read by Momo (never Heart), each with her own "Say it with me!"; each alone right after the beat that shows its
   idea (1:14, 1:53, 2:40, 3:57); never two back to back (cut sheet: each card's neighbours are other beats).
9. **The key-word shelf: PASS.** Top right under the score pill; the pills are exactly comb 3 (STAMEN, ANTHER, PISTIL, STIGMA, POLLEN GRAINS,
   POLLINATION; filled in the order first said), each pops with the "term" chime, holds 2.0 s and lands before the next cut (KWLAND above);
   nothing kept under the six pills.
10. **The close: PASS.** The payoff (4:26: the garden wide, the breeze and the pollen puff to the silks, WHOOSH!; then the medium: Momo takes her
   dish away, THE BREEZE, SILKS, "So THAT's how!"); "Tell someone at home!"; the read-along (six); "Now you know!" held 2.0 s on its card
   (301.34 -> 303.36, the trio cheering) before the like and subscribe beat for grown-ups (`../subscribe_end.js`).
11. **Thumbnail: PASS.** Momo (`momo_v2_surprised`, her plain painting) big at the left, surprised; a saturated lime burst; WHAT JOB? (no answer);
   the pollen-dusted honeybee on a pink lily and a ?; chip P5. The video before it in both playlists (uPq6vPW_V_k, the new P5 EP1) is Basil on
   orange: buddy and colour differ. `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; the stills and sheets: Pip without goggles, Momo plain, Basil plain, only the teacher's paintings (shot_rules:
   all Basil draws `basil_*`, no code hat); the dish is held in Momo's painted paw, not worn; no broken or cut-off parts seen on any buddy shot.
13. **Shots and timing: PASS.** `shot_rules` ALL RULES PASS on the census and on the video (0 cuts inside lines, 0 cropped faces / bubbles /
   sound-words, longest shot 8.07 s, no near-duplicate cut, no frozen pose or still raised arm); every line under 8 s (longest 6.30 s, s101);
   `hold_check` longest hold 7.75 s, 0 over 10 s; `face_cover_scan`: no face covered; sound-words inside the frame, off faces and bubbles.
14. **The file: PASS.** ffprobe `1920,1080,60/1,18641` (310.68 s); -16.1 LUFS, true peak -2.6 dBTP, 0 decode errors; music under the whole episode
   (theme / lite / wonder / calm beds, a calm bed under both rings and through the count-in to "Now you know!"; 0 NaN samples after the fix; the
   quietest second of the mix -35.4 dB, none below -40 dB; spot checks at 20, 100, 200, 290 s: mean -19 to -20 dB).
15. **Science: PASS.** The stamen (anther and filament) is the male part; the anther contains pollen grains, which contain the male reproductive
   cells; the pistil (stigma, style, ovary) is the female part; the ovary contains ovules; pollination occurs when pollen grains are transferred
   from the anther to the stigma (the bee's path drawn from the first lily's anther TO the second lily's stigma); animal-pollinated flowers usually
   have colourful petals, a scent and nectar; wind-pollinated flowers are usually dull, with no scent and no nectar, anthers hanging out, feathery
   stigmas and light pollen ("usually" kept); maize (v2, not rice) is wind-pollinated: dull tassel flowers, dangling anthers, silks catch the
   pollen. The bee: 3 body parts, 6 legs, 2 pairs of wings, a hairy body, pollen on its hind legs; several stamens round one pistil, the stigma
   sticky. P5 vocabulary rules: no particles, no energy; no pollen tube, no self-/cross-pollination, no fertilisation (EP4), no "carpel".
16. **Spelling list: PASS.** Six words, all real key words; all six are the old P5 no. 3 comb's pairs verbatim; `add_spell_clips.py --dry-run` on
   the six pairs: "6 pairs, 12 lines: 12 already have Heart's clip, 0 to record"; no sentence holds another form of its word (the tool's lint
   passes).
17. **Title: PASS.** "Flower Parts and Pollination: Stamen, Pistil, Stigma | What Job Is This Bee Doing? | P5 EP3" (91 characters).
18. **Upload: PASS (as configured).** A new upload (no replaces / retire_old), public, Made for Kids (set by explained_upload.py); the playlists
   listed read-only on 1 Dec: PLNNQRWTNOoB8 (9 items: qaNS254YqrA at 2 ... Lfl_1J8Wgjo at 7, uPq6vPW_V_k last at 8) and PLPfEuT7l4KjI (120 items:
   qaNS254YqrA at 36, ... Lfl_1J8Wgjo at 118, uPq6vPW_V_k last at 119); 'after' uPq6vPW_V_k (the new P5 EP1) in both; `--check`: "would insert at position 9 (after uPq6vPW_V_k before the end)" in PLNNQRWTNOoB8 and "at position 120 (after
   uPq6vPW_V_k before the end)" in PLPfEuT7l4KjI; chapters in the description (8, every one at least 10 s), the grown-ups line after the first paragraph. Old videos untouched
   (qaNS254YqrA stays live and public).
19. **App: PASS (the PR is opened after the upload, with the new id; npm test: only 208, 636, 639 may fail).** TheOneApp P5 no. 3 edited in place
   (`was: 'qaNS254YqrA'`, eight moments, the old keys moved: O.plantRepro, CH.reproduction, 'lab:p5-1-5a', 'M-30', 'mix:reproduction:45',
   'mix:environment:70'); comb 3 = the six key words (same number, new title); the test pinned to the old no. 3's wind-pollinated moment ('1:41')
   updated to the new entry ('3:01'); the website never deployed; the PR is not merged here (the main session merges it).

## Result
5:11 on YouTube (310.68 s, 1920x1080, **60 fps**, 18641 frames), 71 staged shots, 2 camera moves. Uploaded as **lLCYHCcVHpc**
(https://youtu.be/lLCYHCcVHpc; public, Made for Kids, the buddy thumbnail: Momo, lime burst, WHAT JOB?, chip P5). Playlists (`--check` first,
then read back after): PLNNQRWTNOoB8 "TheOneApp, Explained · Primary 5" at position **9** and PLPfEuT7l4KjI "TheOneApp, Explained" at
position **120**, both right after the new P5 EP1 uPq6vPW_V_k (8 and 119), at the end; no other video moved (qaNS254YqrA still at 2 and 36,
Lfl_1J8Wgjo at 7 and 118); the old video qaNS254YqrA stays live and public. P5 EP2 (held for the teacher's diagram approval) will go after
uPq6vPW_V_k too, landing between EP1 and EP3. Chapters in the description (0:00, 0:21, 1:03, 2:01, 2:49, 3:18, 4:04, 4:26);
`apply_chapters.py --only lLCYHCcVHpc`: 0 of 0. Checks on the final video: shot_rules ALL PASS (census and video); hold_check longest 7.75 s, 0
over 10 s; camera_motion_check PASS; face_cover_scan no face covered; -16.1 LUFS, true peak -2.6 dBTP, 0 decode errors; ffprobe 1920,1080,60/1.
TheOneApp PR #318 (P5 no. 3 in place, `was: 'qaNS254YqrA'`, comb 3 = the six key words; npm test: only 208, 636, 639 fail): OPEN (not merged
here; the main session merges it). The final mp4 stays in RAM: `/dev/shm/p5ep03ex/p5ep03_ex.mp4`.
