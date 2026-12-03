# P5 EP13 "Water for Life: Conserve Water, Water Pollution | Does a Running Tap Really Matter? | P5 EP13": the NEW TheOneApp, Explained episode for P5 EP13. STATE (3 Dec 2026)
Built line for line from the vault script `Plans/videos/P5-new/p5_ep13_explained_script.md` (v5) on the template `../p5ep12ex/` (copied; never
edited p4ep* or other p5ep*). The teacher (30 Nov): "i need a full replacement of all the primary 5 and 6 videos"; (1 Dec) "all the primary 5
videos will be put scheduled. One day upload 1 video from episode 3 onwards". Built with the three 1 Dec rules (the 10 % countdown music, the
card readers, three MY NOTES statements) and the 3 Dec rule (a buddy never speaks without a moving mouth). **Status: see "Result" at the end.**
There is NO old P5 video on this topic: a new upload, a new app slot 13 (no `was`, nothing to fold); no old video is touched.
Shared files used, not changed: `../transitions.js` (style **"bubble"**, Bubble Pop: the theme map's style for water, P5 EP9-14),
`../subscribe_end.js`, `../qa/*`, `../kit/*`. Shared file changed (backward compatible): `../thumb_p4ex.js` (a new `p5ep13ex` entry only).
The places and props: new code art in `p5e13art.js` (see its header; every name ends in 513): the school washroom (`BG.wash513`: tiles, three
mirrors, three basins on a counter, a floor), the basin and tap (`sink513`, `tapBody513`, `tapRun513`: clear running water, a swirl), Basil's
toothbrush and cup (`heldBrush513`, through the talking painting's `o.held`, so his mouth still moves), the measuring jug (`jug513`, litres 1-8),
the water meter (`meter513`), the round panels' pupil / cat / fish pictograms (code art, never characters), potted plants (`potPlant513`: watered
upright, no water drooping but still green), the reservoir, the waterworks and the pipes to an HDB block (`reservoir513`, `works513`), the giant
tap and the drain (`tapGiant513`, `drainIn513`), the ponds (`pond513`: clear water, the littered pond slightly murky with bottles and bags only,
no harmed animals), the roadside drain with the **KEEP LITTER OUT** stencil (`drain513`), the three habits (`habit513`), the card pictures
(`cardPic513`: two jugs, a running and a turned-off tap), Pip's easel (`easelP513`, three statements, line 2 wrong). No logos anywhere.

## THE COLD OPEN AND THE PAYOFF (how P5 EP13 builds them)
- **The buddies are pet-sized** in the school washroom: Pip and Basil on the counter, Momo on the floor.
- **Basil's action:** frame 0 (shot 1, INS): the middle basin big, the tap running full (GUSH!), Basil (his talking painting, a toothbrush with
  foam in his paw) brushing with the tap on: "Tap stays on! Turning it on and off wastes more water. Obviously.", DOES A RUNNING TAP / REALLY
  MATTER? in frame 0.
- Pip and Momo have come in by a cut (shot 2 WIDE, already there): Pip "Basil, what are you doing?"; Momo close-up with the running tap and the
  meter ("It's only two minutes. A tiny bit more water, at most."); Pip close-up at the plughole ("Um... it's all going down the drain.", DOWN
  THE DRAIN); Heart's welcome on the washroom wide.
- **The payoff:** a short WIDE (back in the washroom: Basil turns the tap off, CLICK!, the stream stops, a cup of water by him), then the MEDIUM:
  Basil close at the basin, the tap off, brushing, the cup in his other paw: "So THAT's how! Tap off while I brush, one cup to rinse. Water
  saved!" (TAP OFF WHILE BRUSHING, ONE CUP TO RINSE, WATER SAVED!).
- **The spot the mistake is a different misconception** (cold open: turning the tap on and off wastes more; Pip's notes: the water cycle never
  stops, so we do not need to save water). Basil (the cold-open buddy) picks his wrong idea (card 2, about the same); Momo 3 (just a tiny bit
  more); Pip 1 (right: "The water runs the whole time."). Score YOU +1 and Pip +1 for card 1.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged from EP6-EP12): in the lock-in ring (41.15 -> bell 47.15 s) and the
  arms-crossed ring (199.38 -> bell 204.38 s) the beds go to x0.1, the ticks and the bell / LOCKED IN! stay at full level, the music fades back
  after the bell. Measured (`qa/ring_music.txt`): ring 1 music bus -43.4 dB (-23.4 dB at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB;
  ring 2 music -43.6 dB (-23.6 dB at full: x0.10), ticks + bell -21.4 dB. Every sound cue that takes a value has one (175 events, 0 without).
- **Card readers = the buddy who learnt it** (as the script): card 1 (2.18, "All living things need water to carry out life processes for
  survival.") **Momo** (in the ZOOM IN! she finds she needs water too: "And I need my water bottle at recess!"); card 2 (2.19, "Human
  activities such as littering can pollute our water bodies.") **Basil** (he learns it at the drain: "Bin it, never drop it. Noted."); card 3
  (2.18, "As water is important, we need to conserve water.") **Basil** (his wrong idea in the cold open, fixed in the answer: "Turning it off
  doesn't waste more. Noted."). Each card has its reader's own "Say it with me!" in her / his disc (m1s Momo, m2s Basil, m3s Basil). Never
  Heart.
- **MY NOTES with three statements**, one wrong, on **line 2** (EP10 line 1, EP11 line 2, EP12 line 3): 1 "All living things need water to
  carry out life processes." (correct), 2 "The water cycle never stops, so we do not need to save water." (the mistake: "so we do not need to
  save water." struck in red, the green rewrite "Clean water is limited, so we need to conserve water." under it; Heart: "The water cycle moves
  water round, but clean, fresh water is limited. We need to conserve it!"), 3 "Human activities such as littering can pollute our water
  bodies." (correct). Pip reads all three (his notes); each line lights as he reads it; the ring card shows all three. Momo reads the cream MARK
  SENTENCE strip (2.18 word for word: "As water is important, we need to conserve water.").
- **A buddy never speaks without a moving mouth (teacher, 3 Dec):** no keepPose on any speaking buddy (keepPose only on Pip's silent shy poses
  in the ring and the fix shots, where he does not speak); the props in a speaker's paws (Basil's toothbrush, cup and sweet wrapper) go through
  `o.held`, drawn inside the talking painting; `qa/shot_rules.py` "(+) a buddy never speaks without a moving mouth": ok on the census and on the
  video.

## Other build decisions
- The ZOOM IN! (move 1, into the running tap's stream onto one big clear drop) keeps one idea per shot, each on its own ground: ALL LIVING THINGS
  NEED WATER (a plant, a fish, a pupil drinking, a cat lapping round a big drop; LIFE PROCESSES pops), plants (the roots absorb water from the
  soil: GROW AND MAKE FOOD), seeds (GERMINATION), animals (STAY ALIVE; FISH LIVE IN WATER), Momo's water bottle at recess, the bench (WATERED 9
  OUT OF 10 | NO WATER 2 OUT OF 10, the dry plant drooping, still green). Positive language: "stay alive", never "die".
- The ride (Bubble Pop, move 2): SHRINK! into the reservoir onto a drop (SPLOSH!), rain fills the reservoir, the waterworks clean it and the
  pipes carry it to an HDB block (WHOOSH!), out of the giant tap (GLUG-GLUG!) and, with no one using it, down the drain (Basil: "All that way, for
  nothing!"), CLEAN, FRESH WATER IS LIMITED (LIMITED and CONSERVE pop), Pip "Save every drop! Time to go!", POP! back to size in the washroom,
  then card 1.
- The side by side: A POND WITH LITTER | CLEARED OF LITTER (bottles and bags floating; the littered water slightly murky, the cleared water
  clear with green water plants and a fish); THE LITTER BLOCKS THE SUNLIGHT / THE WATER PLANTS NEED IT TO MAKE FOOD; the bench (LITTERED POND 3
  OUT OF 10 | CLEARED POND 8 OUT OF 10); Momo "Clear the litter, and the plants grow well again!"; PLOP! (LITTERING and WATER POLLUTION pop);
  the roadside drain with KEEP LITTER OUT: LITTER NEAR DRAINS flows on to RESERVOIRS, RIVERS, THE SEA (WATER BODIES pops); Basil bins his sweet
  wrapper (BIN IT!); then card 2.
- The answer: card 1 THE ANSWER; two jugs side by side, TAP RUNNING fills to 8 LITRES | TAP OFF to 2 LITRES (about four times as much); the
  score (YOU +1, Pip +1); MORE WAYS TO SAVE: SHORTER SHOWERS (a 5:00 timer), A HALF-FLUSH, RAINWATER FOR PLANTS, WATER CONSERVATION; Basil "Turning
  it off doesn't waste more. Noted." (TAP OFF); then card 3; then the payoff.
- The shelf is EXACTLY the P5 comb 13 (LIFE PROCESSES, LIMITED, CONSERVE, LITTERING, WATER POLLUTION, WATER BODIES) and pops in the order first
  said; every pop holds 2.0 s (KWHOLD) and lands before the next cut (kwCut). The read-along is voiced in the same order; each pill lights as its
  word is read.
- No line over 8 s (longest 6.63 s, a104). Science vocabulary: no particles, no molecules, no "energy".

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `../kit/shot_check.js
. out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `node qa/face_cover_scan.js p5ep13ex 1 0-298.678` (from
explained2) -> `./run_render.sh` (60 fps) -> the checks; all of it then the upload: `bash rebuild_and_upload.sh`. `voice/` and `out/` are links into
/dev/shm/p5ep13ex/ (git-excluded).

## The visual review (before the render, and on the render)
Stills every 2 s before the render (`/dev/shm/p5ep13ex/st/`, 149 stills, contact sheets; re-checks in `st2/`, `st3/`), then every 2 s from the
final video (`v1/`) and the cut sheets (`../qa/stage_cut_sheet.py`). Found and fixed before the render: the probe's "no mark" errors (EP12's sound
cues; `sound_cues.js` rewritten for EP13, 175 events); a cut inside Heart's line r103b (the waterworks and the pipes merged into one shot);
shot_rules framing (rule iii): WHOOSH! off the bottom (moved up, smaller), the POP! word off the left (the pop-back restaged with the trio on the
floor), Basil's close-up head off the left (moved right); face_cover_scan: Pip under Momo in the shrink and under Basil in the pop-back (the
riders' draw order changed), the CONSERVE pop flying over the riders (the riders moved); soap boxes showing behind the buddies' heads (removed);
the cold open's first frame (Basil's speech bubble squeezed into the corner: Basil smaller and the headline moved left), the wide's headline
under Pip's bubble (moved to the bottom); the card pictures' running-tap icon hidden under the number badge (both tap icons moved right); the
ZOOM IN! panels (the pupil cropped and crowding the drop, the cat too small: re-framed and moved); the plant shot's sun in the shelf corner
(moved left); the bench chips crowding the title (moved down); BIN IT! touching the shelf pills (moved down over the bin); the payoff's Basil
crest touching the shelf (moved left, smaller); the habits shot empty for 2 s before the first card (MORE WAYS TO SAVE from the cut).
**On the render (one render, nothing further to fix):** frames every 2 s from the final video (`v1/vsheet_0..4`, 149 frames) and the six cut
sheets (`cut_1..6`) match the reviewed stills; every buddy line with a moving mouth; no new fault.

## THE PRE-UPLOAD CHECKLIST
Evidence: RAM `/dev/shm/p5ep13ex/` (`st/` stills every 2 s before the render, sheets; `v1/` every 2 s from the final video; `cut_*` two frames
per cut), `qa/` (every check's output), the ffprobe line. Copied from the vault's `Reference/Explained-Checklist.md` (19 items) and filled
before the upload. All 19 PASS.

1. **Cold open: PASS.** 0:00 the school washroom: Basil on the counter brushing his teeth with the tap running full (GUSH!), DOES A RUNNING TAP
   / REALLY MATTER? in frame 0 (shot 1); "Tap stays on! Turning it on and off wastes more water. Obviously."; Pip and Momo arrive by a cut: Pip
   "Basil, what are you doing?"; Momo "It's only two minutes. A tiny bit more water, at most."; Pip "Um... it's all going down the drain.";
   Heart (16.2 s) "Hello, I'm Heart! Hmm... does a running tap really matter? Let's investigate!"; no key word said; his mistake leads to the
   pick (he picks 2, about the same).
2. **The pick: PASS.** "Two minutes of brushing. Basil leaves the tap running. Pip turns it off between rinses." (two basins side by side, then
   the meter and a jug with a ?); the question "The running tap: how much more water?"; three numbered cards with pictures (1 ABOUT FOUR TIMES
   AS MUCH, 2 ABOUT THE SAME, 3 JUST A TINY BIT MORE: two jugs and a running and a turned-off tap on each), the ring (6 s + bell, music at
   10 %), LOCKED IN!, the four-face score bar; the buddies reveal after the viewer with a reason each (Momo 3 "It's only two minutes!", Basil 2
   "Turning it on and off wastes more. Obviously.", Pip 1 "The water runs the whole time."); the wrong idea rotates (EP12 Pip's, here Basil's
   from his own cold open).
3. **ZOOM IN! (move 1): PASS.** The dive from the washroom wide into the running tap's stream onto one big clear drop (ZOOM!); one idea at a
   time, each on its own ground, labelled: all living things need water to carry out life processes (LIFE PROCESSES pops); plants grow and make
   food, the roots absorb water from the soil (the roots lit); seeds need water for germination; animals stay alive, fish live in water; Momo's
   water bottle; the bench (9 out of 10 watered, 2 without).
4. **The ride (move 2): PASS.** Bubble Pop shrink into the reservoir onto a drop and POP! back (`TRS = "bubble"`, water's style); rain fills the
   reservoir; cleaned at the waterworks, piped to homes; out of the tap and down the drain; "Clean, fresh water is limited. So we need to
   conserve it." (LIMITED, CONSERVE pop); card 1 (Momo). shot_rules moves 2; camera_motion_check RESULT: PASS (0 moving shots on the picture, 65 still shots, the largest travel in a still shot 31 px:
   single frames; the ZOOM IN! and the SHRINK! are full-frame transitions, counted by shot_rules as the 2 moves).
5. **Side by side: PASS.** A POND WITH LITTER | CLEARED OF LITTER; the littered water slightly murky, the cleared water clear; the litter is
   bottles and bags only, no harmed animals, no logos; THE LITTER BLOCKS THE SUNLIGHT, THE WATER PLANTS NEED IT TO MAKE FOOD; the bench (3 vs 8
   out of 10); the drain with the KEEP LITTER OUT stencil to RESERVOIRS, RIVERS, THE SEA; Basil bins his wrapper; card 2 (Basil). Each shot on
   its own ground.
6. **Spot the mistake: PASS.** Pip's MY NOTES easel with THREE statements, line 2 wrong ("The water cycle never stops, so we do not need to save
   water."; a different misconception from the cold open's); "One of these is wrong. Spot the mistake? Cross your arms!" and the ring (5 s +
   bell, music at 10 %); the red strike through "so we do not need to save water." and the green "Clean water is limited, so we need to conserve
   water." (Heart says why); Pip shy through the ring and the fix (his talking painting on his own line "Oops. Every drop counts."); Momo reads
   the strip (2.18); YOU +1 only, the buddies nothing (SCORE4 [1, 0, 0, 0]).
7. **The answer and the score: PASS.** Card 1 THE ANSWER ("Number one: about four times as much!"); the jugs: 8 LITRES with the tap running, 2
   LITRES with it turned off; YOU +1, Pip +1 (2 : 1 : 0 : 0); more ways to save; Basil "Turning it off doesn't waste more. Noted."
8. **Say it with me: PASS.** Three P3 Mark Sentence cards, one sentence each (2.18 first sentence, 2.19, 2.18 second sentence, word for word),
   "1 of 3", "2 of 3", "3 of 3", footer "Primary 5 Science · Cycles · Water: water for life, conserving it and keeping it clean", each with its
   reader's own "Say it with me!": card 1 **Momo** (1:37, after the ZOOM IN!), card 2 **Basil** (2:52, after the side by side), card 3 **Basil**
   (4:07, after the answer); never Heart, never two back to back.
9. **The key-word shelf: PASS.** Top right under the score pill; exactly the new comb 13 (LIFE PROCESSES, LIMITED, CONSERVE, LITTERING, WATER
   POLLUTION, WATER BODIES), popping in the order first said, each with the "term" chime, each holds 2.0 s and lands before the next cut; no pop
   over a face (face_cover_scan); chips, panels and labels kept out of the pills' corner (top right to y 505, x > 1550).
10. **The close: PASS.** The payoff (4:14: the wide, Basil turns the tap off, CLICK!; then the medium "So THAT's how! Tap off while I brush, one
   cup to rinse. Water saved!"); "Tell someone at home!" (4:22); the read-along (six, each pill lit as it is read); "Now you know!" (4:49) held
   about 2 s before the like and subscribe beat for grown-ups.
11. **Thumbnail: PASS.** Basil (his plain surprised painting, no items) big at the left; a saturated TURQUOISE burst; DOES IT / MATTER? (a
   question, never the answer); a washroom basin with its tap running full and a big ?; chip P5; right way up. The video before it in both
   playlists (6d9aPMu2Kuc, P5 EP12) is Momo on sunset orange: buddy and colour differ. `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; stills and sheets: Momo plain, Pip without goggles, Basil plain, only the teacher's paintings (shot_rules:
   all Basil draws from basil_*); the only things in a paw are the scene's props (the toothbrush, the cup, the wrapper) drawn through `o.held`;
   no broken or cut-off parts on any buddy shot (shot_rules 0 crops). **A buddy never speaks without a moving mouth (3 Dec): PASS** (shot_rules
   on the census and on the video).
13. **Shots and timing: PASS.** shot_rules ALL RULES PASS on the census (69 shots, 0 cuts inside lines, 0 cropped faces / bubbles /
   sound-words, longest shot 9.21 s, 2 moves) and on the video (`qa/shot_rules_video.txt`: ALL RULES PASS, the mouth rule "every buddy line shows the talking painting (977
   speaking samples on screen checked)"); every line under 8 s (longest 6.63 s, a104); hold_check longest 9.25 s (185.25-194.50, Pip reading his notes), 0 over 10 s; face_cover_scan "no face
   covered"; sound-words inside the frame; speech bubbles never over labels; consecutive shots differ.
14. **The file: PASS.** ffprobe `1920,1080,60/1,17921` (298.68 s); -16.1 LUFS, true peak -3.8 dBTP (ebur128 peak=true), 0 decode errors
   (`qa/finish.txt`); the AAC audio even all through (mean -19.1 to -19.6 dB a minute, max -3.9 to -4.1 dB). The mix (`qa/mix_check.txt`): **0 NaN samples** (0 inf), quietest second -30.9 dB, none below -40 dB, peak
   0.66; 175 sound events, 0 value-taking cues without a value. **Countdown music at 10 %:** ring 1 (41.15-47.15 s) music bus -43.4 dB vs
   -23.4 dB at full level (x0.10), ticks + bell -22.0 dB; ring 2 (199.38-204.38 s) -43.6 dB vs -23.6 dB (x0.10), ticks + bell -21.4 dB
   (`qa/ring_music.txt`); never silent.
15. **Science: PASS.** All living things need water to carry out life processes (plants to grow and make food, their roots absorbing water from
   the soil; seeds to germinate; animals to stay alive; some live in water); the water cycle keeps water moving, but clean, fresh water is
   limited, so we conserve it; Singapore's reservoirs collect rain, the water is cleaned and piped to homes; a running tap while brushing uses
   about four times as much (8 vs 2 litres on the bench); human activities such as littering can pollute water bodies; floating litter blocks
   the sunlight water plants need to make food; litter near drains can end up in reservoirs; P5 vocabulary: no particles, no molecules, no
   "energy"; 2.18 and 2.19 word for word on the cards and the strip.
16. **Spelling list: PASS.** Six words, all real key words (life processes, limited, conserve, littering, water pollution, water bodies: the
   new_pairs.json pairs, P5 EP13, copied verbatim); `add_spell_clips.py --dry-run`: "6 pairs, 12 lines: 12 already have Heart's clip, 0 to
   record"; no sentence holds another form of its word (tests/spell-complete: see 19).
17. **Title: PASS.** "Water for Life: Conserve Water, Water Pollution | Does a Running Tap Really Matter? | P5 EP13" (93 characters).
18. **Upload: PASS (as configured).** A new upload (no old video on this topic: no replaces / retire_old), Made for Kids; SCHEDULED (teacher,
   1 Dec): `publishAt` 2026-12-11T01:30:00Z, private until then; no EP13 copy on the channel (read-only: the newest 50 uploads and both
   playlists, `qa/playlists_read.txt`); the playlists read 3 Dec: PLNNQRWTNOoB8 (20 items, 6d9aPMu2Kuc last at 19) and PLPfEuT7l4KjI (131 items,
   6d9aPMu2Kuc last at 130); 'after' 6d9aPMu2Kuc in both; `--check` (`qa/upload_check.txt`): "private until 2026-12-11T01:30:00Z", "would insert at position 20
   (after 6d9aPMu2Kuc before the end)" in PLNNQRWTNOoB8 and "at position 131" in PLPfEuT7l4KjI; chapters in the description (8, each at least 10 s), the grown-ups line
   after the first paragraph; the standard cited is only NGSS 5-ESS3-1 (communities protecting Earth's resources and environment), which this
   episode truly matches.
19. **App: PASS (the entry is written after the upload, with the new id).** TheOneApp branch `p5-13-water-conservation-explained`, STACKED on
   EP12's `p5-12-water-cycle-explained` (PR #328): spelling list 13 = the six key words (commit 9bbe3c2); after the upload, a NEW `no: 13` entry
   between no. 12 and no. 16 (no `was`, nothing to fold); npm test, the PR and its number are recorded under "Result" (the PR is opened after
   the upload, never merged here; merged after #328, on 11 Dec); the website never deployed.

## Result
4:59 (298.68 s, 1920x1080, **60 fps**, 17921 frames), 69 staged shots, 2 camera moves. Uploaded as **p0Rzhp6wjjY** (https://youtu.be/p0Rzhp6wjjY),
**SCHEDULED**: read back after the upload (`qa/readback.txt`): privacyStatus private, publishAt **2026-12-11T01:30:00Z** (public then; EP12 goes
public 2026-12-10T01:30Z), madeForKids true; the buddy thumbnail (Basil, turquoise, DOES IT MATTER?, chip P5). Playlists (`--check` first, then
read back): PLNNQRWTNOoB8 "TheOneApp, Explained · Primary 5" at position **20** and PLPfEuT7l4KjI "TheOneApp, Explained" at position **131**
(0-based), both right after the new P5 EP12 6d9aPMu2Kuc (19 / 130), at the end; no other video moved. Chapters in the description (0:00, 0:23,
1:06, 1:46, 2:20, 3:00, 3:42, 4:14); `apply_chapters.py --only p0Rzhp6wjjY`: 0 of 0 (as EP4-EP12). TheOneApp **PR #329**
(https://github.com/shirtpapasg/TheOneApp/pull/329), branch `p5-13-water-conservation-explained` STACKED on #328 (`p5-12-water-cycle-explained`, its
history untouched): spelling list 13 (9bbe3c2) and the new no. 13 entry between no. 12 and no. 16 (7f1e21e); npm test 654: 651 pass, 208 / 642 /
645 fail (as on #323-#328): OPEN, not merged here (merged after #328, on 11 Dec). The shared checkout left clean, detached at 1dc5ebe as found. The
final mp4 stays in RAM: `/dev/shm/p5ep13ex/p5ep13_ex.mp4`.
