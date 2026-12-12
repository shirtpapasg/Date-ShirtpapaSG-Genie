# P5 EP4 "Fertilisation in Plants: Ovule to Seed, Ovary to Fruit | Where Do Seeds Come From? | P5 EP4": the NEW TheOneApp, Explained episode for P5 EP4. STATE (1 Dec 2026)
Built line for line from the build-ready script (vault `Plans/videos/P5-new/p5_ep04_explained_script.md`, v6: cold open, cards never back to
back, like-and-subscribe end): the cold open in an HDB corridor by day (Basil plucks a white chilli flower off his potted chilli plant, a
little paper bag marked SEEDS in his other paw: "Pollinated! The seeds come first, so I'll collect them now. Obviously.") and its payoff (weeks
later on the corridor: red chillies hang where the flowers were; Basil holds up half a chilli, cut open by an adult, the seeds inside, the other
half on a plate on a stool: "So THAT's how! I waited. Fertilised, then a chilli, with the seeds inside!"); the three Mark Sentence cards each
alone (card 1 after the ride, card 2 in the side by side straight after Momo's "So the chilli WAS the ovary!", card 3 after the side by side),
read by Basil; the spot the mistake on Pip's notes ("After fertilisation, the ovule develops into a fruit." -> "... develops into a seed.");
Momo reads the mark sentence; the like and subscribe end beat; no GLITCH; no guest (the chilli plant, its flowers and fruits are code art). The
teacher (30 Nov): "continue working on the primary 5 TheOneApp Explained episodes to replace the old ones", then "i need a full replacement of
all the primary 5 and 6 videos". The buddies wear NO items (the script's "goggles whole" and Momo's "magnifier up" are out of date: Pip plain,
Momo her plain thinking painting).
**Status: see "Result" at the end.**
Copied from `../p5ep03ex/` (the key-word shelf, the P3 Mark Sentence cards, the spot-the-mistake easel / ring / strike, the cold open recipe with
a held prop, the subscribe beat, `noitems.js`, the 60 fps `render.js`, lib.js buddy0 `o.held`); `p5e03art.js` kept (its pollen grain, tile,
tweezers, magnifier and path helpers are reused) and the new `p5e04art.js` added after it. Never edited: p4ep* and the other p5ep* folders.
Shared files used, not changed: `../transitions.js` + `../transitions_sfx.js` (style **"warp", Sparkle Warp**: the script names no transition,
so the theme map's style for reproduction, P5 EP1-8, as P5 EP1 and EP3), `../subscribe_end.js`, `../qa/*`, `../kit/*`. Shared file changed
(backward compatible): `../thumb_p4ex.js` (a new `p5ep04ex` entry only).
The place: P4 EP2's HDB corridor (`BG.cor02`, ep02art.js, drawn live) with the pot's gradients. New code art in `p5e04art.js` (see its header):
the potted chilli plant (`chilliPlant54`: a terracotta pot, a woody green stem forking into branches, pointed oval leaves, and at each of six
flower spots a white chilli flower nodding on its stalk, the bare stalk where one was picked ("s"), a young green chilli, a ripe red chilli or a
withering flower), the hanging flower side view (`flowerHang54`: five pointed white petals spread like a star, the purple-blue anther cone round
the style, the stigma just below it, a green calyx on top; `o.u` 0..1 the petals fall and the OVARY below the calyx swells into the chilli;
`o.wither`), the chilli flower cut in half on a white tile (`cutFlower54`: petals in section, stamens with purple anthers, the STIGMA with
pollen grains on it, the long STYLE, the OVARY cut open with the OVULES on its middle column; `o.glow` a soft glowing dot from a pollen grain
down the style to one ovule, NO pollen tube; `CF54` + `cfPartD54` give each part's outline for the red traces), the cells (`grainBig54` a
pollen grain with its blue MALE reproductive cell, `ovuleBig54` an ovule with its orange FEMALE reproductive cell; `o.male`, `o.fuse`: the
blue cell moves in and the two become one, a glow ring), the chilli cut open (`chilliCut54`: the red wall, the pale middle, the seeds on it),
the SEEDS bag (`seedsBag54`), the held props (`heldFlower54` in Basil's pointing and thinking paintings, `heldHalf54` the cut half in his
pointing painting), the three card pictures (`cardPic54`), the compare table (`table54` FLOWERING PLANTS | HUMANS) and Pip's easel (`easelP54`).

## THE COLD OPEN AND THE PAYOFF (how P5 EP4 builds them)
- **Basil's action is plucking a white flower off his potted chilli plant to collect its seeds.** His plain POINTING painting: the curled
  fingers under the pointing finger (sprite px 588, 258 of `spr/basil_pointing.png`) pinch the picked flower by its stalk; his lower paw (px
  370, 418) holds the little paper bag marked SEEDS; drawn inside the painting's own transform (lib.js buddy0 `o.held`, `p5e04art.js
  heldFlower54`), so they move with him. He stands on the corridor floor beside the pot; `s1.js basilPick` solves his size and place from the
  flower's spot on the plant (the stub left on the branch, FL54[2]) and the floor line, never by eye. In the wide (shot 2) his plain THINKING
  painting holds the flower at his chin, peering into it (px 452, 218), the bag in the lower paw. `keepPose` while he holds them.
- **script.py:** scene `hook` = `("wait", .8)`, o001 Basil, o002 Pip "Basil, what are you doing?", o003 Momo ("Ooh! And the pollen landed, so a
  chilli is coming too!"), o004 Pip ("Um... are you sure it's ready?"); scene `welcome` = Heart's h005 ("Hello, I'm Heart! Hmm... where do seeds
  and fruits come from? Let's investigate!"). The shelf is hidden in the hook; no pop in the cold open, the pick's wide or the payoff (the
  script's shelf note puts each pop: FERTILISATION in the pick (l102), OVARY and OVULE (z103) and the two cells (z104) in the ZOOM IN!, SEED in
  the ride (r106), FRUIT in the side by side (s102)). "seeds" (Basil) and "fruits" (Heart) are said in the cold open as the script has them.
- **Frame 0 (shot 1, INS):** the corridor by door 1 (blurred), the chilli plant big at the right, Basil plucking the flower, the stub on the
  branch, the SEEDS bag in his paw; WHERE DO SEEDS / COME FROM? slammed in by frame 0 and PLUCK! in the air from frame 0.
- **The others arrive by a cut** (shot 2 WIDE: Pip and Momo already standing in the corridor, Basil peering into the flower), Momo close-up
  (shot 3), Pip close-up (shot 4), then Heart's wide (shot 5: the picked flower and the bag on the floor by the pot).
- **The payoff:** a short WIDE in the corridor (red chillies on the plant, Basil holding up the cut half, Pip and Momo, TA-DA!), then the MEDIUM
  (the script's shot 55): Basil with the cut half (the seeds facing us), the other half on a plate on a stool, WEEKS LATER and "the SEEDS,
  inside!" chips; he speaks the line.
- **The spot the mistake is a different misconception** (the cold open: the seeds come first (card 3); Pip's notes: the ovule becomes the
  fruit); Basil (the cold-open buddy) picked his wrong idea (card 3), Momo card 2, Pip right (card 1).

## The episode
Scenes: the cold open · welcome · pick (a white chilli flower on the plant: POLLINATED: pollen on the stigma, but NO FERTILISATION; 1 NO
CHILLI: IT WITHERS · 2 A CHILLI WITH SEEDS · 3 SEEDS, BUT NO CHILLI, each lighting as read) + lock-in (the flower inside the ring) · picks (Pip
1, Momo 2, Basil 3; Momo says hers first) · ZOOM IN! (move 1: the dive onto the chilli flower cut in half on a white tile on a stool in the
corridor; the STIGMA lit and traced, POLLEN GRAINS, POLLINATION ...but not the end! · the ovary through a big magnifying-glass lens on deep
blue: OVARY, OVULES · a pollen grain and an ovule, each in a circle: MALE / FEMALE REPRODUCTIVE CELL · Momo: how do they meet? · the glowing
dot down the STYLE to an ovule (no tube) · the two cells fuse in the ovule on deep plum: FERTILISATION, ZING! · Basil: fuse) · the ride (move
2: Sparkle Warp onto a pollen grain on the stigma; the trio on the grain beside the glowing male cell; down the style (WHOOSH!); the ovary, rows
of ovules; the male cell enters one ovule, the two fuse (ZING!) on a deep plum look; more glowing cells reach the other ovules, one each, on a
deep green look (SEED); goodbye; Sparkle Warp POP! back to the corridor) · card 1 · side by side (FLOWER | A FEW WEEKS LATER; the time-lapse:
the petals fall, the OVARY (red trace) swells into the chilli, OVARY → FRUIT; the chilli cut open on a chopping board: OVULE → SEED (traces),
the seeds are INSIDE the fruit; Momo: the chilli WAS the ovary!) · card 2 · FLOWERING PLANTS | HUMANS: in both the two cells fuse:
FERTILISATION · the compare table (POLLINATION YES | NO, SEED DISPERSAL YES | NO, PARTS anther, ovary | testes, ovaries) · Pip: same
fertilisation, different parts · card 3 · spot the mistake (Pip's notes; YOU +1) · the answer (card 1 THE ANSWER; the flower withers and drops:
IT WITHERS, NO FERTILISATION: NO FRUIT, NO SEEDS; YOU +1, Pip +1; Momo; Basil) · THE PAYOFF · tell someone at home · the read-along (seven) ·
"Now you know!" (about 2 s) · the like and subscribe beat.
- **Mark Sentence cards:** three, read by Basil (his teal disc), each with his own "Say it with me!", EACH ALONE: card 1 (2:17) after the POP!
  back, card 2 (2:45) after Momo's "So the chilli WAS the ovary!", card 3 (3:10) after Pip's "different parts"; each intro drawn LIVE over its
  own set, blurred (card 1 the ovary room, card 2 the cut chilli, card 3 the table). Footer "Primary 5 Science · Cycles · Reproduction:
  fertilisation in plants" (the script's); highlights FERTILISATION · FUSE; OVULE · SEED · OVARY · FRUIT; FERTILISATION · BOTH HUMANS AND
  FLOWERING PLANTS.
- **The key-word shelf = EXACTLY P5 comb 4 (TheOneApp):** seven pills, popping where the script's shelf note puts them: FERTILISATION (l102),
  OVARY and OVULE (z103), MALE and FEMALE REPRODUCTIVE CELL (z104), SEED (r106), FRUIT (s102); the read-along in the script's order. Every pop
  holds 2.0 s and lands before its cut (`window.KWLAND`: all seven hold 2.0; z103, r106 and s102 got longer holds and later cuts for it). The
  shelf slides aside for the cards, the rings and the ride (except the ovules shot where SEED pops). Chips, labels and panels kept out of the
  seven pills' corner (the long pills reach x 1275 at y 300-390; nothing else above y 500 right of x 1260).
- **No items:** `noitems.js`; Pip without goggles, Momo plain, Basil plain; the flower, the bag and the cut chilli are props held in Basil's
  painted paws, not worn.

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
(60 fps) -> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh`. Every line aligned (pocketsphinx; two aligner
words added: fertilised, fertilisation). `voice/` and `out/` are links into /dev/shm/p5ep04ex/ (git-excluded).
- **The container restarted once mid-render (1 Dec):** /dev/shm wiped; nothing had been uploaded (checked read-only: both playlists and the
  channel's recent uploads); voices re-made (timeline 312.93 -> 312.91 s; chapters and app moments unchanged), every step re-run.
- **Fixes from the visual review before the render** (stills every 2 s, then offset 1 s, then each fixed shot): the chilli plant too sparse and
  its flowers tiny (bushier: 20 big leaves, flowers x1.5); the hanging flower redrawn (five star petals, the purple anther cone, the stigma below,
  not two blades); the pick's stigma ring in the wrong place; labels and chips under the seven-pill shelf (the cut flower, the cells, the fuse
  chips, the side-by-side panels, the both-panels, the table, the withering chips, the payoff's plant and chips all moved); the time-lapse trace
  and the OVARY line pointing at the wrong place (now the growing ovary itself, the fruit growing only after the petals fall); the cut chilli
  board under the shelf; ZING! over the FEMALE chip; the card-1 picture too small; Momo's raised arms held still (1.8 s, 1.7 s); a read-along
  shot 9.8 s (split in two); Basil cut off at the frame edge in it; "Well done!" over Pip's face (a gentle pop now); three key-word pops held
  under 2 s (longer holds); Pip's ear under the shelf; two sound-words at the frame edge (WHOOSH!, ZING!). Then shot_rules ALL RULES PASS,
  face_cover_scan no face covered.
- **After the first render:** hold_check found 21.8 s at 113.5 (the ride's four ovary shots on one pale-green look) and shot_rules on the video
  found near-duplicate cuts (Momo's close-up over the blurred cells, Pip's over the blurred table, the ovary shots): the fuse shot now on deep
  plum, the ovules shot on deep green, Momo's close-ups over the blurred ovary lens and side-by-side panels, Pip's over the blurred two panels
  (no labels in any blurred background, as EP3 found). The second render's one flag was a census rounding (card 2 started 165.455 s, the census
  said 165.45, so the check compared two frames of the close-up; the real cut changes 95 % of the picture): card 2 starts 10 ms later; the third
  render passes everything.

## THE PRE-UPLOAD CHECKLIST (vault `Reference/Explained-Checklist.md`, copied and filled BEFORE the upload)
Evidence: RAM `/dev/shm/p5ep04ex/` (`sh*/` stills before the render, `v1/` + `vsheet_*` every 2 s from the render (156 frames),
`cut/cutsheet_1..6` two frames per cut (68 cuts)), `qa/` (every check's output), the ffprobe line. All 19 items PASS; filled in BEFORE the upload.
1. **Cold open: PASS.** 0:00 Basil in the HDB corridor plucking a white flower off his potted chilli plant, the stub on the branch, a paper bag
   marked SEEDS in his paw (shot 1; WHERE DO SEEDS / COME FROM? and PLUCK! in frame 0, so the question is on screen inside 5 s); his line (o001
   from 1.0 s); Pip "Basil, what are you doing?"; Momo "a chilli is coming too!"; Pip "are you sure it's ready?"; Heart: "Hello, I'm Heart!
   Hmm... where do seeds and fruits come from? Let's investigate!" (15.8 s); his mistake leads to the pick (Basil picks 3, seeds first). Safe:
   a potted plant; the chilli is cut by an adult off screen.
2. **The pick: PASS.** Three numbered cards with pictures (1 NO CHILLI: IT WITHERS, 2 A CHILLI WITH SEEDS, 3 SEEDS, BUT NO CHILLI), the ring
   (6 s + bell, 7.2 s scene), LOCKED IN!, the four-face score bar from the pick to the answer; the buddies reveal after the viewer with a reason
   each (Momo 2, Basil 3, Pip 1); the cold-open buddy picks his wrong idea; the wrong idea rotates (EP3 Momo's, here Basil's).
3. **ZOOM IN! (move 1): PASS.** The dive onto the cut chilli flower on its tile (shot 15); one part at a time, lit / red-traced / labelled:
   STIGMA + POLLEN GRAINS; OVARY, OVULES; MALE / FEMALE REPRODUCTIVE CELL; STYLE; FERTILISATION.
4. **The ride (move 2): PASS.** Sparkle Warp shrink in onto a pollen grain and POP! back (`TRS = "warp"`: the theme map's style for
   reproduction; the script names none); `shot_rules` moves 2; `camera_motion_check` RESULT: PASS (65 still shots, largest travel 43 px:
   animation).
5. **Side by side: PASS.** FLOWER | A FEW WEEKS LATER, then the ovary red-traced as it swells into the fruit (OVARY → FRUIT), the seeds
   red-traced in the cut chilli (OVULE → SEED); FLOWERING PLANTS | HUMANS and the compare table.
6. **Spot the mistake: PASS.** Pip's MY NOTES easel, one real mistake ("After fertilisation, the ovule develops into a fruit.": a different
   misconception from the cold open's "the seeds come first"); "Spot the mistake? Cross your arms!" and the ring (5 s count + bell); red strike
   through "develops into a fruit.", the green "develops into a seed."; the doodle cross-fades from ovule -> chilli to ovule -> seed; Pip worried
   in the ring and shy (oops) through the fix, his close-up, the strip and the score; Momo reads the mark sentence (definition 1.14); YOU +1,
   the buddies nothing (SCORE4 [1, 0, 0, 0]).
7. **The answer and the score: PASS.** Card 1 (THE ANSWER stamp); the flower withers and drops (IT WITHERS, NO FERTILISATION: NO FRUIT, NO
   SEEDS); YOU +1, Pip +1 (2 : 1 : 0 : 0); Momo: pollination isn't enough; Basil: was wrong. Noted.
8. **Say it with me: PASS.** Three P3 Mark Sentence cards, one sentence each (definitions 1.13, 1.14, 1.25 word for word), "1 of 3" ... "3 of
   3", read by Basil (never Heart), each with his own "Say it with me!"; each alone right after the beat that shows its idea (2:17, 2:45,
   3:10); never two back to back (cut sheet: each card's neighbours are other beats).
9. **The key-word shelf: PASS.** Top right under the score pill; the pills are exactly comb 4 (FERTILISATION, OVULE, OVARY, MALE REPRODUCTIVE
   CELL, FEMALE REPRODUCTIVE CELL, SEED, FRUIT); each pops with the "term" chime, holds 2.0 s and lands before the next cut (KWLAND); nothing
   kept under the pills.
10. **The close: PASS.** The payoff (4:24: the corridor wide, red chillies, Basil holding up the cut half, TA-DA!; then the medium: the seeds
   inside, the other half on a plate, "So THAT's how!"); "Tell someone at home!"; the read-along (seven); "Now you know!" held about 2 s on its
   card (the trio cheering) before the like and subscribe beat for grown-ups (`../subscribe_end.js`).
11. **Thumbnail: PASS.** Basil (`basil_v2_surprised`, his plain painting) big at the left, surprised; a saturated magenta burst; SEEDS FIRST?
   (his wrong idea as a question, no answer); a white chilli flower on its branch, the SEEDS bag and a ?; chip P5. The video before it in both
   playlists (lLCYHCcVHpc, P5 EP3) is Momo on lime: buddy and colour differ. `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; the stills and sheets: Pip without goggles, Momo plain, Basil plain, only the teacher's paintings
   (shot_rules: all Basil draws `basil_*`, no code hat); no broken or cut-off parts seen on any buddy shot.
13. **Shots and timing: PASS.** `shot_rules` ALL RULES PASS on the census and on the video (0 cuts inside lines, 0 cropped faces / bubbles /
   sound-words, longest shot 8.73 s, no near-duplicate cut, no frozen pose or still raised arm); every line under 8 s (longest 6.53 s, z104);
   `hold_check` longest hold 8.8 s, 0 over 10 s; `face_cover_scan`: no face covered; sound-words inside the frame, off faces and bubbles.
14. **The file: PASS.** ffprobe `1920,1080,60/1,18775` (312.92 s); -16.1 LUFS, true peak -3.8 dBTP, 0 decode errors; music under the whole
   episode (theme / lite / wonder / calm beds, a calm bed under both rings and the end; 0 NaN samples in the mix; the quietest second -31.3 dB,
   none below -40 dB).
15. **Science: PASS.** Pollination (pollen grains on the stigma) is not fertilisation; the male reproductive cell from a pollen grain travels
   down the style to an ovule (a soft glow, NO pollen tube drawn or named) and fuses with the female reproductive cell inside it =
   fertilisation (1.13); every ovule needs its own fertilisation to become a seed; after fertilisation the petals fall, the ovary develops into
   the fruit (below the calyx, never from the petals) and each ovule into a seed, the seeds inside the fruit (1.14); a pollinated, unfertilised
   flower withers and drops, no fruit, no seeds; fertilisation in both flowering plants and humans (1.25), pollination and seed dispersal only
   in plants, different parts (anther, ovary | testes, ovaries). P5 vocabulary rules: no particles, no energy, no xylem / phloem; never "egg";
   no double fertilisation, no seedless fruit on screen.
16. **Spelling list: PASS.** Seven words, all real key words; all seven are the old P5 no. 4 comb's pairs verbatim; `add_spell_clips.py
   --dry-run`: "7 pairs, 14 lines: 14 already have Heart's clip, 0 to record"; no sentence holds another form of its word (the tool's lint).
17. **Title: PASS.** "Fertilisation in Plants: Ovule to Seed, Ovary to Fruit | Where Do Seeds Come From? | P5 EP4" (91 characters).
18. **Upload: PASS (as configured).** A new upload (no replaces / retire_old), Made for Kids; SCHEDULED (the teacher, 1 Dec: P5 from EP3 on, one
   a day): `publishAt` 2026-12-02T01:30:00Z, private until then; the playlists listed read-only on 1 Dec: PLNNQRWTNOoB8 (10 items, lLCYHCcVHpc
   last at 9) and PLPfEuT7l4KjI (121 items, lLCYHCcVHpc last at 120); 'after' lLCYHCcVHpc in both; `--check`: "private until
   2026-12-02T01:30:00Z", "would insert at position 10 (after lLCYHCcVHpc before the end)" and "at position 121 (after lLCYHCcVHpc before the
   end)"; chapters in the description (8, each at least 10 s), the grown-ups line after the first paragraph. Old 4eCBoyLL3OE untouched.
19. **App: PASS (the PR is opened after the upload, with the new id; npm test: only 208, 636, 639 fail).** TheOneApp P5 no. 4 edited in place
   (`was: '4eCBoyLL3OE'`, nine moments, the old keys moved: O.plantRepro, CH.reproduction, O.humanFert, 'M-30', 'M-31', 'mix:reproduction:45',
   'mix:reproduction:46', 'lab:p5-1-5d', 'lab:p5-1-6'); comb 4 = the seven key words (same number, new title); the test pinned to the old no.
   4's M-31 moment ('1:21') updated to the new entry ('2:30'); the website never deployed; the PR is not merged here (the main session merges it
   on the day the video goes public).

## Result
5:13 (312.92 s, 1920x1080, **60 fps**, 18775 frames), 69 staged shots, 2 camera moves. Uploaded as **ZBXZveXny1k** (https://youtu.be/ZBXZveXny1k),
**SCHEDULED**: read back after the upload: privacyStatus private, publishAt **2026-12-02T01:30:00Z** (public then, the teacher's one-a-day P5
release; EP3 went public 2026-12-01T01:30Z), madeForKids true; the buddy thumbnail (Basil, magenta, SEEDS FIRST?, chip P5). Playlists (`--check`
first, then read back): PLNNQRWTNOoB8 "TheOneApp, Explained · Primary 5" at position **10** and PLPfEuT7l4KjI "TheOneApp, Explained" at position
**121** (0-based), both right after the new P5 EP3 lLCYHCcVHpc, at the end; no other video moved (4eCBoyLL3OE still at 6 and 117, live and
public). Chapters in the description (0:00, 0:22, 1:02, 1:42, 2:26, 3:21, 4:01, 4:24); `apply_chapters.py --only ZBXZveXny1k`: 0 of 0.
Checks on the final video: shot_rules ALL PASS (census and video); hold_check longest 8.8 s, 0 over 10 s; camera_motion_check PASS;
face_cover_scan no face covered; -16.1 LUFS, true peak -3.8 dBTP, 0 decode errors; ffprobe 1920,1080,60/1. TheOneApp PR #319 (P5 no. 4 in
place, `was: '4eCBoyLL3OE'`, comb 4 = the seven key words; npm test: only 208, 636, 639 fail): OPEN (not merged here; the main session merges it
on the day the video goes public). The final mp4 stays in RAM: `/dev/shm/p5ep04ex/p5ep04_ex.mp4`.
