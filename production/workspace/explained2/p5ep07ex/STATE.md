# P5 EP7 "Flowering Plants: Pollination to Germination, Seeds and Spores | What Comes First? | P5 EP7": the NEW TheOneApp, Explained episode for P5 EP7. STATE (3 Dec 2026)
Built line for line from the vault script `Plans/videos/P5-new/p5_ep07_explained_script.md` (v3-v6) on the template `../p5ep06ex/` (copied;
never edited p4ep* or other p5ep*). The teacher (30 Nov): "i need a full replacement of all the primary 5 and 6 videos"; (1 Dec) "all the
primary 5 videos will be put scheduled. One day upload 1 video from episode 3 onwards". Built with the three 1 Dec rules (the 10 % countdown
music, the card readers, three MY NOTES statements). **Status: see "Result" at the end.**
Shared files used, not changed: `../transitions.js` (style **"warp"**, Sparkle Warp: the script names none, the theme map's style for
reproduction, P5 EP1-8), `../subscribe_end.js`, `../qa/*`, `../kit/*`. Shared file changed (backward compatible): `../thumb_p4ex.js` (a new
`p5ep07ex` entry only).
The places and props (all code art in `p5e07art.js`, see its header; every name ends in 57): the school garden by day (`BG.garden57`: the sky,
the two-storey school block, the hedge, the lawn, the brick-edged bed, the big mango tree at the left), `mangoTree57` (flower clusters, young
mangoes on long stalks), `panicle57` (a cluster of tiny mango flowers), `mangoFlower57` (ONE flower: five petals, the disc, the ovary, style
and STIGMA, ONE stamen with its ANTHER), `ovaryCut57` (the ovary cut open: one ovule, the female reproductive cell, the male cell gliding in,
the fuse glow; no pollen tube), `mango57` / `mangoHalf57` (young / ripe; cut open: ONE large seed), `fruitBat57`, `seed57` (the mango stone:
root first, then shoot, bronze-red young leaves), `berrySeed57` (the bulbul's small berry seed), `pot57`, `plate57`, `loop57` (THE STORY LOOP:
four pictures round a circle, arrows one way, label lines, NEVER numbered; as a ride track; dimmed links; ✓ NOW NEXT), `cart57`, `rainTrunk57`,
`fern57` (bird's-nest fern, no flowers), `frond57` (the underside: rows of brown dots), `spores57`, `moss57`, `cardPic57`, Pip's easel
`easelP57` (three statements).

## THE COLD OPEN AND THE PAYOFF (how P5 EP7 builds them)
- **Basil's action:** his plain POINTING painting at his terracotta pot, the tiny mango-flower cluster stuck stalk-down in its soil right under
  his paw, little pats (hops) with PAT-PAT!; the plate with the ripe mango beside the pot; no held prop. FROM FLOWER TO MANGO: / WHAT COMES
  FIRST? and PAT-PAT! from frame 0 (shot 1, INS), the garden soft behind.
- Pip and Momo arrive by a cut (shot 2 WIDE, already standing there), Momo close-up (cheer on "sprout"), Pip close-up (thinking), Heart's
  welcome wide (the trio wave).
- **The payoff:** a short WIDE (A REAL MANGO SEED: Basil pats a mango seed into his pot, PAT-PAT!; the old flower lying on the plate; Pip and
  Momo watching), then the MEDIUM (the cold-open framing, done right): the seed in the pot, "the old flower: set aside", "a SEED, made after
  fertilisation"; "So THAT's how!".
- **The spot the mistake is a different misconception** (cold open: seeds are always there in flowers; Pip's notes: seed dispersal before
  fertilisation). Basil (the cold-open buddy) picks his wrong idea (card 3); Momo picks 2; Pip 1 (right).

## The three 1 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged from EP6): in the lock-in ring (ring0 41.00 -> bell 47.00 s) and the
  arms-crossed ring (ring0s 200.84 -> bells 205.84 s) the beds, the calm bed, the journey pad and the ambience go to x0.1 (a 0.2 s fade ending
  as the ring starts), the ticks and the bell / LOCKED IN! stay at full level, the music fades back (0.3 s) after the bell. Measured
  (`qa/ring_music.txt`): ring 1 music bus -43.5 dB (-23.5 dB at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB (21.5 dB above the music);
  ring 2 music -43.4 dB (-23.4 dB at full: x0.10), ticks + bell -21.4 dB. Music present throughout (0 NaN samples; quietest second of the mix
  -29.8 dB, none below -40).
- **Card readers = the buddy who learnt it:** card 1 (spores: "Some plants, such as ferns and mosses, reproduce from spores instead of seeds.")
  **Momo** (she asked "Then how does it make new ferns?" in the beat just before; the script had Basil); card 2 (1.23, the four processes)
  **Basil** (he had it wrong: "Seeds are always there", then "Seeds aren't always there. They're made. Noted."). Each reader says their own
  "Say it with me!" in their disc. Never Heart.
- **MY NOTES with three statements**, one wrong, this time on **line 1** (EP6 had it on line 2): 1 "Seed dispersal happens before
  fertilisation." (the mistake; "before" struck in red, "after fertilisation." written under it in green), 2 "Ferns and mosses reproduce from
  spores." (correct, 1.24 / the script's notes line), 3 "The ovule develops into a seed." (correct, 1.14); Pip reads all three (n101, n102, the
  new n102b, voiced and aligned); the ring card shows all three; each line lights as he reads it; doodles per line (1 an ovule and a fruit
  bat with an arrow, which cross-fades after the fix to point the right way: ovule first, then the bat; 2 a fern frond with brown dots; 3 an
  ovule -> a seed).

## Other build decisions
- **1.23 is one long sentence** (8.7-8.9 s in one buddy line, over the 8 s line limit): it is voiced as two lines each time (Momo's strip:
  n106 + n106b; Basil's card 2: m102 + m102b, 0.45 s apart so card 2 can cut between them). The strip and the card show the ONE sentence,
  lit word by word across both lines (merged timeline entries n106all / m102all, drawn only by s3.js). Card 2 is filmed in two shots (the
  card with Basil in his disc; then, at the gap, the card larger on a new ground with Basil small in his disc and Pip and Momo at the right
  edge, mouthing along) so no shot is over 10 s.
- **The pick's seed** is a small berry seed (`berrySeed57`), not the mango stone: the bulbul drops the seed of a small red berry (script FLAG 3).
- Momo's "magnifier up" (shot 33) is out: no items.
- The read-along is the script's order (pollination, fertilisation, seed dispersal, germination, spores, fern); the shelf pops in the order
  first said (FERN at s101 before SPORES at s104); lib.js stands the pills in Heart's order.

## The episode (as built)
Scenes: cold open (0:00) · welcome (0:16) · pick (0:23: a bulbul eats a juicy berry, drops its seed in a park far away; cards 1 POLLINATION
AND FERTILISATION · 2 GERMINATION ONLY · 3 NOTHING: SEEDS ARE ALWAYS THERE) · lock-in (0:41) · picks (Pip 1, Momo 2, Basil 3) · ZOOM IN! (1:07,
move 1: the dive onto a cluster of mango flowers; POLLINATION on cream: a bee, a red trace from the ANTHER to the STIGMA; FERTILISATION on
plum: the ovary cut open, the cells fuse in the ovule (ZING!); OVARY → FRUIT, OVULE → SEED on light green (the young mango on its long stalk
and cut open); Momo: the mango is the ovary!; SEED DISPERSAL at dusk: a fruit bat carries a ripe mango away, the seed far from the tree;
GERMINATION on lime: WATER · AIR · WARMTH, the seed splits, ROOT first, then the shoot, a young plant; Basil counts four) · the ride (1:47,
move 2: Sparkle Warp into the cart at the flower station; CLICK-CLACK!; the cart rolls past POLLINATION and FERTILISATION, each lighting
(WHOOSH!); Momo: what if there's no pollination?; the links dim one by one, the cart stops (CLUNK!), ✗ no fertilisation, ✗ no seed; Basil and
Pip in the stopped cart, the rails re-light; on past SEED DISPERSAL and GERMINATION, round to the flowers again (WHEEE!); goodbye; POP! back
under the mango tree) · side by side (2:26: MANGO TREE (flowers, seeds) | FERN on a rain tree trunk; the fern close, red-traced: NO FLOWERS,
NO SEEDS; Momo: then how?; the underside of a frond: rows of brown dots, one row red-traced: SPORES; a puff of spores on the wind, MOSS on a
damp wall; Basil: seeds or spores) · card 1 (Momo, 2:54) · spot the mistake (3:04: three statements, the mistake on line 1) · the answer
(3:49: card 1 THE ANSWER; the loop: POLLINATION ✓ FERTILISATION ✓, SEED DISPERSAL NOW (the bulbul), GERMINATION NEXT; YOU +1, Pip +1; Momo;
Basil) · card 2 (Basil, 4:12) · THE PAYOFF (4:25) · tell someone at home · read-along (six) · "Now you know!" (about 2 s) · like and subscribe.
- **The key-word shelf = EXACTLY the new P5 comb 7:** POLLINATION (z102), FERTILISATION (z103), SEED DISPERSAL (z106), GERMINATION (z107) in the
  ZOOM IN!, FERN (s101) and SPORES (s104) in the side by side; each holds 2.0 s and lands before its cut (window.KWLAND: all 2.0; `kwCut`).
- **Mark Sentence cards:** two, each alone (2:54 after the side by side; 4:12 after the answer), footer "Primary 5 Science · Cycles ·
  Reproduction: the four processes, seeds and spores", highlights FERNS · MOSSES · SPORES; POLLINATION · FERTILISATION · SEED DISPERSAL ·
  GERMINATION; each intro drawn live over its own set (card 1 the fern on the rain tree trunk, card 2 the story loop).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `../kit/shot_check.js
. out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh` (60 fps) -> the checks; all of it
then the upload: `bash rebuild_and_upload.sh`. `voice/` and `out/` are links into /dev/shm/p5ep07ex/ (git-excluded). The art test page
`_art.html` (+ `_art_test.js`, `_tl_art.js`) is local only (git-excluded).

## The visual review (before the render)
Stills every 2 s at offsets 0 and 1 s (two full passes, `/dev/shm/p5ep07ex/sh1`, `sh2`, contact sheets) plus spot checks. Found and fixed:
the pick's seed drawn as a mango stone (now a small berry seed); the POLLINATION and SPORES pops' "KEY WORD" tag cut at the frame bottom;
the FERTILISATION pop over the style and stigma; the WARMTH badge and the NO FLOWERS / NO SEEDS chips under the shelf (moved left / down); the
fruit bat flying into the shelf; CLUNK! and WHOOSH! over the cart (face_cover found Basil under WHOOSH!); the riders' faces under each
other in the cart (the cart widened, the riders spread); a buddy hidden in the POP! back; the frond's red trace off the frond and its dots too
small (the frond redrawn across the frame, a real row traced); the spores and moss too small; card 2 over 10 s (split into two shots) and
its second disc crowding the score bar; Momo's "what if?" close-up smiling (now surprised); a raised arm held 5.8 s in the cart (cheer bursts);
Basil cut at the frame edge in the lock-in; a cut between Basil's two card-2 lines with only 0.16 s between them (now 0.45 s); the payoff
chip touching Basil's head; the thumbnail's flower cluster hanging below its branch (now standing on it).
- Checks BEFORE the render: `shot_rules` on the census ALL RULES PASS (0 cuts inside lines, 0 crops, longest shot 9.27 s, 2 moves);
  `face_cover_scan` no face covered; every key-word pop holds 2.0 s and lands before its cut.

## THE PRE-UPLOAD CHECKLIST (vault `Reference/Explained-Checklist.md`, copied and filled BEFORE the upload)
Evidence: RAM `/dev/shm/p5ep07ex/` (`sh1/`, `sh2/` stills every 2 s before the render, offsets 0 and 1 s; `v1/` + `vsheet_1..4` every 2 s from the
final video (155 frames); `cut/cutsheet_1..6` two frames per cut), `qa/` (every check's output), the ffprobe line. All 19 PASS.
1. **Cold open: PASS.** 0:00 the school garden under the mango tree: Basil (plain pointing painting) at his pot, the tiny mango-flower cluster
   stuck stalk-down in the soil under his paw, PAT-PAT! and little pats, the ripe mango on a plate; FROM FLOWER TO MANGO: / WHAT COMES FIRST? in
   frame 0 (shot 1); "Mango flowers have seeds in them already. Plant one, get a tree. Obviously."; Pip "Basil, what are you doing?"; Momo "It'll
   sprout first"; Pip "can a flower grow like a seed?"; Heart (16.2 s) "Hello, I'm Heart! Hmm... from flower to mango, what comes first? Let's
   investigate!"; his mistake leads to the pick (he picks 3, seeds are always there).
2. **The pick: PASS.** Three numbered cards with pictures (1 POLLINATION AND FERTILISATION, 2 GERMINATION ONLY, 3 NOTHING: SEEDS ARE ALWAYS
   THERE), the ring (6 s + bell, 7.2 s scene), LOCKED IN!, the four-face score bar; the buddies reveal after the viewer with a reason each (Momo 2
   "Sprouting comes first", Basil 3 "Seeds are always there", Pip 1 "a seed comes from a fertilised ovule"); the wrong idea rotates (EP6 Momo's,
   here Basil's).
3. **ZOOM IN! (move 1): PASS.** The dive from the garden onto a cluster of mango flowers; one process at a time, each on its own ground, lit /
   red-traced / labelled: POLLINATION (anther -> stigma trace, ANTHER, STIGMA), FERTILISATION (the cells fuse in the OVULE, ZING!), OVARY -> FRUIT /
   OVULE -> SEED, SEED DISPERSAL (fruit bat), GERMINATION (WATER · AIR · WARMTH, ROOT first). The loop is never numbered.
4. **The ride (move 2): PASS.** Sparkle Warp shrink into the cart on the story-loop track and POP! back (`TRS = "warp"`: reproduction, P5 EP1-8;
   the script names none); shot_rules moves 2; camera_motion_check RESULT: PASS (66 still shots, largest travel 46 px).
5. **Side by side: PASS.** MANGO TREE (flowers, seeds) | FERN on a rain tree trunk; the fern close with a red trace, NO FLOWERS / NO SEEDS; the
   underside of a frond, a row of brown dots red-traced, SPORES; spores on the wind, MOSS (label).
6. **Spot the mistake: PASS.** Pip's MY NOTES easel with THREE statements, one wrong, on line 1 this time ("Seed dispersal happens before
   fertilisation.", a different misconception from the cold open's); "Spot the mistake? Cross your arms!" and the ring (5 s + bell, music at
   10 %); red strike through "before", the green "after fertilisation."; the line-1 doodle cross-fades to the right order; Pip worried in the
   ring and shy (oops) through the fix, his close-up, the strip and the score; Momo reads the mark sentence (1.23); YOU +1, the buddies nothing
   (SCORE4 [1, 0, 0, 0]).
7. **The answer and the score: PASS.** Card 1 THE ANSWER; the loop: POLLINATION ✓, FERTILISATION ✓, SEED DISPERSAL NOW (the bulbul), GERMINATION
   NEXT; YOU +1, Pip +1 (2 : 1 : 0 : 0); Momo: germination comes last; Basil: seeds aren't always there, they're made.
8. **Say it with me: PASS.** Two P3 Mark Sentence cards, one sentence each (1.24 as the script, 1.23 word for word), "1 of 2", "2 of 2", each
   with its reader's own "Say it with me!", read by the buddy who learnt it (Momo: she asked how ferns make new ferns; Basil: he had it wrong;
   never Heart); each alone right after its beat (2:54, 4:12); never two back to back (cut sheets).
9. **The key-word shelf: PASS.** Top right under the score pill; exactly the new comb 7 (POLLINATION, FERTILISATION, SEED DISPERSAL, GERMINATION,
   SPORES, FERN); each pops with the "term" chime, holds 2.0 s and lands before the next cut (KWLAND all 2.0); badges, chips and the bat kept out
   of the pills' corner.
10. **The close: PASS.** The payoff (4:25: A REAL MANGO SEED, PAT-PAT!, then the medium: "So THAT's how! Pollinated, fertilised, a mango, then a
   seed. Now I plant it!", the old flower set aside); "Tell someone at home!"; the read-along (six, lit in Heart's order); "Now you know!" held
   about 2 s (the trio cheering) before the like and subscribe beat for grown-ups (`../subscribe_end.js`).
11. **Thumbnail: PASS.** Basil (his plain painting, no items) big at the left, surprised; a saturated violet burst; WHAT COMES FIRST? (a question,
   no answer); a cluster of mango flowers on its branch, a ? and a ripe mango; chip P5. The video before it in both playlists (Fy8RV0Lh6n0, P5
   EP6) is Momo on golden yellow: buddy and colour differ. `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; stills and sheets: Momo plain (no magnifier), Pip without goggles, Basil plain, only the teacher's paintings
   (shot_rules: no code-drawn hat); no broken or cut-off parts on any buddy shot (shot_rules 0 crops).
13. **Shots and timing: PASS.** shot_rules ALL RULES PASS on the census and on the video (0 cuts inside lines, 0 cropped faces / bubbles /
   sound-words, longest shot 9.27 s, no near-duplicate cut, nothing frozen); every line under 8 s (longest 7.75 s, p103; 1.23 voiced as two lines);
   hold_check longest 9.25 s, 0 over 10 s; face_cover_scan no face covered; sound-words in the air, off faces, inside the frame.
14. **The file: PASS.** ffprobe `1920,1080,60/1,18636` (310.60 s); -16.1 LUFS, true peak -3.6 dBTP, 0 decode errors; music under the whole
   episode (0 NaN, quietest second -29.8 dB). **Countdown music at 10 % (teacher, 1 Dec):** ring 1 (41.00-47.00 s) music bus -43.5 dB vs -23.5 dB
   at full level (x0.10), ticks + bell -22.0 dB; ring 2 (200.84-205.84 s) music -43.4 dB vs -23.4 dB (x0.10), ticks + bell -21.4 dB; fades 0.2 s
   down / 0.3 s up after the bell; never silent.
15. **Science: PASS.** The four processes in order (pollination: pollen grains from an anther to a stigma; fertilisation: the male and female
   reproductive cells fuse in an ovule, the ovule develops into a seed and the ovary into a fruit; seed dispersal: carried away from the parent;
   germination: water, air and warmth, root first), each needing the one before; the loop never numbered; mango flowers small in clusters, the
   mango on a long stalk with ONE large seed; ferns and mosses have no flowers and no seeds, the spores in brown dots on the UNDERSIDE of the
   fronds only, carried by the wind; the pick's berry seed small. P5 vocabulary: no pollen tube, no self-/cross-pollination, no fern life cycle,
   no energy, no particles.
16. **Spelling list: PASS.** Six words, all real key words (pollination, fertilisation, spores, germination: old combs' pairs; seed dispersal,
   fern: new_pairs.json); `add_spell_clips.py --dry-run`: "6 pairs, 12 lines: 12 already have Heart's clip, 0 to record"; no sentence holds
   another form of its word (the tool's lint; tests/spell-complete passes).
17. **Title: PASS.** "Flowering Plants: Pollination to Germination, Seeds and Spores | What Comes First? | P5 EP7" (91 characters).
18. **Upload: PASS (as configured).** A new upload (no replaces / retire_old), Made for Kids; SCHEDULED (teacher, 1 Dec): `publishAt`
   2026-12-05T01:30:00Z, private until then; no EP7 copy on the channel (read-only: the newest 50 uploads and both playlists); the playlists read
   3 Dec: PLNNQRWTNOoB8 (14 items, Fy8RV0Lh6n0 last at 13; old Lfl_1J8Wgjo at 7) and PLPfEuT7l4KjI (125 items, Fy8RV0Lh6n0 last at 124;
   Lfl_1J8Wgjo at 118); 'after' Fy8RV0Lh6n0 in both; `--check` (`qa/upload_check.txt`): "private until 2026-12-05T01:30:00Z", "would insert at
   position 14 (after Fy8RV0Lh6n0 before the end)" and "at position 125"; chapters in the description (8, each at least 10 s), the grown-ups line
   after the first paragraph. Old Lfl_1J8Wgjo untouched (live and public).
19. **App: PASS (the PR is opened after the upload, with the new id).** TheOneApp branch `p5-7-flower-story-explained` (from origin/main): the
   new P5 no. 7 entry (no `was`: it replaces nothing; eight moments re-timed from tl_p1.json), the old no. 7 (ice, Lfl_1J8Wgjo) renumbered to 9
   (url, title, moments kept), comb 7 = the six key words, the old comb 7 moved to 9; saved progress under the old 7 (watched 'P5-7', honey
   'P5:7', slips 'spell:P5:7:') moves to 9 ONCE (videos.html, spell.html, mistakes.js, planner.js; marker sm-renumber-v1), tested in
   tests/p5-renumber.test.mjs; the one test pinned to the old no. 7 (M-11 'P5 7 1:39') now reads 'P5 9 1:39'; npm test must show only 208, 636,
   639 failing; the website never deployed; the PR is not merged here (the main session merges it on 5 Dec, when the video goes public).

## Result
5:11 (310.60 s, 1920x1080, **60 fps**, 18636 frames), 68 staged shots, 2 camera moves. Uploaded as **NEHUZBuYyBc** (https://youtu.be/NEHUZBuYyBc),
**SCHEDULED**: read back after the upload: privacyStatus private, publishAt **2026-12-05T01:30:00Z** (public then; EP6 goes public 2026-12-04T01:30Z),
madeForKids true; the buddy thumbnail (Basil, violet, WHAT COMES FIRST?, chip P5). Playlists (`--check` first, then read back): PLNNQRWTNOoB8
"TheOneApp, Explained · Primary 5" at position **14** and PLPfEuT7l4KjI "TheOneApp, Explained" at position **125** (0-based), both right after the
new P5 EP6 Fy8RV0Lh6n0 (13 / 124), at the end; no other video moved (Lfl_1J8Wgjo still at 7 and 118, live and public). Chapters in the description
(0:00, 0:24, 1:08, 1:47, 2:27, 3:04, 3:50, 4:26); `apply_chapters.py --only NEHUZBuYyBc`: 0 of 0 (as EP4-EP6). TheOneApp **PR #323**
(https://github.com/shirtpapasg/TheOneApp/pull/323): new no. 7, the ice entry and comb renumbered to 9, the one-time progress fold 7 -> 9 with
tests/p5-renumber.test.mjs; npm test 654: 651 pass, 208 / 642 / 645 fail (= 208 / 636 / 639 on main, renumbered by the six new tests): OPEN,
not merged here (the main session merges it on 5 Dec). The final mp4 stays in RAM: `/dev/shm/p5ep07ex/p5ep07_ex.mp4`.

## v2: THE REDO (3 Dec 2026): "redo EP7. Basil mouth not moving as he speaks."
The teacher's screenshot of the cold open at 0:07 on the scheduled copy NEHUZBuYyBc. **Cause:** `lib.js` buddy0(): a SPEAKING buddy swaps to its
talking painting (`<who>_sit_closed/half/wide`, lip-sync + blinks; the pose paintings have no lip-sync mouth), but `o.keepPose` skips that swap,
so a buddy held in a pose by keepPose spoke with a still mouth. The new shot rule found THREE such places in v1 (not only Basil's):
o001 Basil in his POINTING painting (0.96-6.25 s, shot 1), n105 Pip in OOPS ("Oops. Fertilisation first...", 212.40-216.37 s, shot 48) and the
"Now you know!" chant u1305 with the trio in their CHEER paintings (301.25-302.18 s, shot 67).
**The fix (a: the talking painting for every line; lib.js and the shared kit unchanged):**
- **Cold open (s1.js `openFirst`):** Basil pats the soil with his pointing paw until his line (frame 0 unchanged: pointing at the pot, the
  flower stuck stalk-down in the soil, PAT-PAT!), then pops into his TALKING painting at the line's start (0.92 s) and stays in it to the cut
  (6.55 s); the flower stays in the pot's soil (it was never held), the little pats (hops) go on. Shot 2 (the wide) still has him pointing.
- **Shot 48 (s3.js):** Pip SAYS "Oops..." in his talking painting (shy/oops in the shots either side, 47 and 49-50).
- **Shot 67 (s3.js `nykEnd`):** the trio SAY "Now you know!" in their talking paintings (a staggered hop on "Now"); the cheer bursts start the
  moment the chant ends (302.28 s; Momo, Pip +0.12, Basil +0.24), then sit / wave as before.
- Everything else as v1: script, voices, timeline (tl_p1.json unchanged), the mix (`out/mix_p1.wav` unchanged; the final audio streams of v1 and
  v2 decode to the same MD5), cards, the three 1 Dec rules, chapters, title, description, tags, thumbnail. Only the bubbles of shots 1 and 48
  moved a few px with the talking head (bubble_layout re-run; `bubplace_p1.js` o001, n105).
- **New QA rule (shared `../qa/shot_rules.py`, backward compatible):** "a buddy never speaks without a moving mouth": in every census sample
  inside a buddy's own line (first word to last word; a chant counts for each buddy in it), every painting of that buddy on screen must be a
  talking one; a back view is listed, not failed. v1's census: FAILS (5: o001 Basil, n105 Pip, u1305 x3). v2: ok, 1161 speaking samples.
- **Census-only scan of earlier episodes (no renders, nothing changed):** `qa/mouth_scan_others.txt` (P4 EP19-22, EP1-2, P5 EP1-6).

### THE PRE-UPLOAD CHECKLIST v2 (filled BEFORE the upload; items not touched by the fix re-checked on the new file)
Evidence: RAM `/dev/shm/p5ep07ex/` (`v2st/` page stills of the changed moments, `v2vid/vsheet1.jpg`, `vsheet2.jpg`: 28 stills from the final
video of every Basil line and every buddy line that was in keepPose), `qa/` (each check's output). All 19 PASS.
1. **Cold open: PASS** (v2): frame 0 as v1 (Basil pointing at the pot, PAT-PAT!, the big words); from 0.92 s his talking painting, the mouth
   moving through "Mango flowers have seeds in them already. Plant one, get a tree. Obviously." (stills 1.5, 3.0, 4.6, 6.2 s: half / wide / closed).
2. **The pick: PASS** (unchanged). 3. **ZOOM IN!: PASS** (unchanged). 4. **The ride: PASS**: camera_motion_check RESULT: PASS (66 still shots,
   largest travel 46 px); 2 moves. 5. **Side by side: PASS** (unchanged). 6. **Spot the mistake: PASS**: as v1; Pip says "Oops..." in his talking
   painting (CU 48), shy in 47 and 49-50. 7. **Answer and score: PASS** (unchanged). 8. **Say it with me: PASS** (unchanged; Momo, Basil in their
   discs, lip-sync). 9. **Key-word shelf: PASS** (unchanged). 10. **The close: PASS**: the payoff (Basil talking, mouth moving), the read-along,
   "Now you know!" said by the trio with moving mouths, then the cheer bursts (302.3-303.3 s), like and subscribe. 11. **Thumbnail: PASS**
   (unchanged, `thumb_buddy.jpg`). 12. **No items; a buddy never speaks without a moving mouth: PASS**: shot_rules' new rule ok on the census
   and on the video run (1161 speaking samples); stills of every Basil line (o001, p102, z108, r106, s106, a105, m2s, m102, m102b, y101) and the
   former keepPose lines (o001, n105, u1305) all show the talking painting with the mouth open / closed in turn; 0 crops.
13. **Shots and timing: PASS**: shot_rules ALL RULES PASS on the census and the video (0 cuts inside lines, 0 crops, longest shot 9.27 s, no
   near-duplicate cut, nothing frozen); hold_check longest 9.25 s, 0 over 10 s; face_cover_scan no face covered.
14. **The file: PASS**: ffprobe `1920,1080,60/1,18636` (310.60 s); -16.1 LUFS, true peak -3.6 dBTP, decode errors 0; the audio identical to v1
   (same MD5), so the countdown music at 10 % holds as measured (ring 1 -43.5 dB vs -23.5 dB, ring 2 -43.4 vs -23.4; ticks + bell on top; 0 NaN).
15. **Science: PASS** (unchanged). 16. **Spelling list: PASS** (unchanged). 17. **Title: PASS** (unchanged, 91 characters).
18. **Upload: PASS (as configured)**: `upload_ex_v2.json`: a NEW scheduled upload, same title / description / tags / thumbnail, publishAt
   2026-12-05T01:30:00Z, right after Fy8RV0Lh6n0 in PLNNQRWTNOoB8 and PLPfEuT7l4KjI; `--check` first (`qa/upload_check_v2.txt`); then the faulty
   NEHUZBuYyBc retired by `qa/retire_v1.py` (`--check` first): private, NO publishAt, out of both playlists; never deleted.
19. **App: PASS (after the upload)**: PR #323 gets one added commit with the new id (no force-push; moments unchanged: the timeline did not move).

### v2 Result (3 Dec 2026)
Uploaded as **Wiam5-ox6OY** (https://youtu.be/Wiam5-ox6OY), **SCHEDULED**: read back: private, publishAt **2026-12-05T01:30:00Z**, madeForKids
true; the same title, description (chapters), tags and buddy thumbnail as v1. Playlists (read back): PLNNQRWTNOoB8 at **14** (15 items) and
PLPfEuT7l4KjI at **125** (126 items), right after Fy8RV0Lh6n0 (13 / 124), at the end. **The faulty copy NEHUZBuYyBc is retired**
(`qa/retire_v1.py`, `qa/retire_v1.txt`): read back private, **no publishAt** (it will never go public; it was never public and has no views;
not deleted), out of both playlists. `apply_chapters.py --only Wiam5-ox6OY`: 0 of 0. TheOneApp PR #323: one added commit **afce8e7** (the EP7
url -> Wiam5-ox6OY; moments unchanged; npm test 654: 651 pass, 208 / 642 / 645 fail as before), pushed without rewriting history; still
OPEN (the main session merges it on 5 Dec). The final mp4 in RAM: `/dev/shm/p5ep07ex/p5ep07_ex.mp4` (v1 kept beside it as
`p5ep07_ex_v1_NEHUZBuYyBc.mp4`).
