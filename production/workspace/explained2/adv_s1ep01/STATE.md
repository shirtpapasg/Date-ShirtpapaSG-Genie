# TheOneApp, ADVENTURE S1 EP1 "The Great Void Deck Sort": THE FULL EPISODE. STATE (v4, 3 Dec 2026; v3 2 Dec; v2 1 Dec)
The teacher, 1 Dec 2026: "do 1 episode in full"; the script v2 OK'd ("ok"; vault `Plans/videos/Adventure/s1_ep01_void_deck_sort_script.md`,
craft notes `reference_episodes_notes.md`). **Built: the whole episode, 11:53.4 (713.4 s), 1920x1080 at 60 fps**, P3 Chapter 1 (living and
non-living things), Season 1 (P3). **NOT uploaded; nothing on YouTube, in TheOneApp or on the website changed.** A first build of the v1
script was stopped part-way (commit 82207be); this build continues its code, updated line for line to v2.


## v4 (3 Dec 2026): the ambience made in code (CURRENT BUILD; the picture is v3's, unchanged)
- The teacher heard the silent ambiences (the sau sfx library is not on this machine). `../kit/synth_sfx.py` makes the library's files in
  code (soft wind, sparse bird chirps, a distant playground murmur, the lift chime, a sparkle, a chuckle, a pant, stand-ins for the rest;
  see adv_s1ep02/STATE.md v2), and `SFX_DIR=/dev/shm/advsfx node song.js 1` re-mixed the episode (voices re-made with make_voice.py:
  all 153 lines aligned). The video stream was copied from v3 (stream md5 identical: a0065eaec6b54d728178c4dc3a9ab00c), so every picture
  check of v3 stands (shot_rules ALL PASS, holds, camera, faces).
- Mux: the limiter's attack 0.1 ms (finish.sh; at 1 ms one tape-rip click overshot to +3.2 dBTP after AAC).
- Checks: 1920x1080, 60/1, 45995 frames, 766.58 s; **-16.0 LUFS, true peak -2.9 dBTP, 0 decode errors**; the mix has no NaN and no silent
  5-s window. Output `adventure_s1ep01_v4.mp4` + `adventure_s1ep01_v4_preview720.mp4`, thumbnail `adventure_s1ep01_thumb.jpg`
  (`../kit/adv_thumb.js 1`: IS IT ALIVE? with the robot dog), session scratchpad. Not uploaded.

## v3 (2 Dec 2026): the counter-examples (CURRENT BUILD: 12:46.6, 766.6 s)
The teacher watched v2 (live as MhVV40bkWEI) and asked: "When Glitch mentioned a misconception, make sure a pet buddy immediately question
him back with a counter example... Then another pet buddy can come up with another hypothesis. make this interaction obvious so students who
pause and stop watching the front part of the show does not walk away with a misconception." The vault script is v3 (rows marked v3). Built:
- **10 new lines** (script.py, ids c09a, c09b, a103b, a104b, b03, b04, d01b, d01c, d03, a317b) and **2 changed lines**: c10 is now "And my
  sunflowers ARE living. They can't go in the truck!" (was "Are my sunflowers even alive? They never move!"); a106 is Momo's new idea
  "Moving isn't the clue. Let's compare things: what's the same, what's different?" (was "Hmm. That doesn't sound right.").
- **The orange ? (`adv1v3.js`):** each wrong rule gets a big orange ? 1.0 s into the buddy's counter-example line. The ? stays on the rule
  until the rule is beaten, in three places: his header signs, a floating badge above his head in every shot he is in, and a rule tag at the
  top of the counter-example and new-idea shots. When the rule is beaten, the tag shows a red ✗ at its start and the right idea in a green
  pill under it:
  - rules 1 and 2: at "Card three!" of pick 1 (✓ SORT BY SAME AND DIFFERENT);
  - rule 3: at "No biscuits. Plants do not eat." (✓ PLANTS DO NOT EAT);
  - rule 4: at "It opened again!" (✓ IT RESPONDS TO CHANGES);
  - rule 5: at "A stone would never do that!" (✓ A SEED IS A LIVING THING);
  - the robot dog: at "The robot dog is non-living." (✓ THE ROBOT DOG IS NON-LIVING).
- **Obvious on screen:** each counter-example carries an orange BUT WAIT! pill; each new idea carries a NEW IDEA: ... pill with a light bulb
  (WATER? FOOD? / SAME? DIFFERENT? / WATER? LIGHT? / SOMETHING TOUCHED IT?).
- **New code art:** Grandpa Chinchilla asleep in his armchair (an older grey chinchilla, little glasses, a cardigan, breathing, ZZZ; no
  painting), a steaming cup with a paw that jumps back (YIPE!), a pebble pot beside a bean seedling, a toy car (VROOM...). The fan clicks
  off and slows to a stop (CLICK!).
- **Every wrong idea answered at once (gaps measured on the timeline; the counter-example always starts 0.49 s after GLITCH stops):**

| Wrong idea (GLITCH) | ends | Counter-example | starts | gap | New idea |
|---|---|---|---|---|---|
| c09: Plants never move. So they are non-living! | 0:39.8 | c09a Pip: grandpa asleep | 0:40.3 | 0.49 s | c09b Momo: water and food? |
| a102+a103: Rule one: if it moves, it is living. / The fan moves. The ball rolls. Living! | 1:19.5 | a103b Basil: the fan switched off | 1:20.0 | 0.49 s | a106 Momo: compare same / different |
| a104: Rule two: if it stays still, it is non-living. | 1:28.2 | a104b Pip: mushrooms never walk | 1:28.7 | 0.49 s | a106 Momo: compare same / different |
| b02: Living things eat. So I gave them biscuits. | 4:16.3 | b03 Momo: plants have no mouths | 4:16.8 | 0.49 s | b04 Pip: water? light? |
| d01: It folded up! It is broken! To the truck! | 7:25.4 | d01b Pip: paw jumps back from a hot cup | 7:25.9 | 0.49 s | d01c Momo: something touched it? |
| d02: (RULE 5 · A SEED IS A SMALL STONE, on Basil's seed tray) | 7:38.7 | d03 Momo: a stone never grows | 7:39.2 | 0.49 s | —  |
| a317: Is the robot dog living? It sits when I clap! | 9:05.1 | a317b Basil: a toy car moves when pushed | 9:05.6 | 0.49 s | a318 Pip: more clues first |

longest line 6.30 s; END 766.57 s

  Not counted: the pick cards' "One: ..." options GLITCH reads out (the viewer's choices, answered at each pick's reveal; by then their rule
  is already marked with the ?) and the blooper's questions (answered at once).
- **The voices:** the RAM voice folder had been cleared (a container restart), so every line was voiced again with the same recipe
  (the timeline was rebuilt from the new files, so every time after 0:39 shifted; a120 is again spread by word length).
- **song.js:** the empty 'action' and 'noir' music beds are no longer allocated. At 12:47 those 12 silent stereo busses, about 3.5 GB,
  pushed the mix past the session's memory limit (the mix was killed twice). The sound is unchanged.
- The robot-dog toy-car insert sits on a plain warm backdrop. The first render cut from the clapping garden insert to a near-identical
  framing, and `shot_rules --video` found only 27 % of the picture changing. The span 9:05-9:10 was re-rendered and spliced in.

## STAND-INS (say so to the teacher)
- **GLITCH v0.3 is a CODE STAND-IN** (`glitch3.js`, baked to `art/glitch_v3<pose>.png` by `bake_glitch3.js`): smaller, rounder and newer-looking
  than P4 GLITCH (a glossy egg shell, a mint trim, a "v0.3" sticker, a ball wheel), his SCREEN FACE in code (eyes, lip-sync, blinks; readouts
  only on his header row or a sign above him, never over his eyes). **Every frame he is in carries the corner tag "GLITCH v0.3: stand-in until
  the paintings arrive"** (`g3Tag`, added by the frame wrapper whenever `g3` drew him). Replace with the teacher's paintings when they arrive.
- **Walk, run, carry, crouch and hug poses are not painted yet:** the buddies use their plain sitting / thinking paintings; boxes, the watering
  can, the bottle and Pip's clipboard are drawn in code between the paws (`s2.js carry / heldThing`, inside the painting's own group so they
  breathe with it). Momo "hugging" her sunflower box (0:41) is her painting beside the box. The carry montage (4:23) slides the sitting
  paintings sideways with their boxes. No run is shown (GLITCH's exits are his own zip).
- **Uncle Lim** is the teacher's painted Lim (`limv2.js`; stand / sip / wave). **Every Lim painting wears his bike helmet** (they were painted
  for P4 EP1's bike race); there is no plain-head Lim painting, so he wears it here too. Flag for the teacher (a plain painting would fix it).
- The ride worlds (inside the sunflower leaf, on the mimosa leaf), the corridor plant rack, the lift lobby, the dustbin, the kerb and the
  leaning window plant are code art (`adv1v2.js`), as every set prop in the series.

## The look
- **Plain buddies** (`noitems.js` after `items_options.js`: the teacher's plain paintings, no items, no costumes).
- **Voices: the series recipe** (`make_voice.py`, the test clip's = P4 EP2 Explained's, unchanged but for its header and four aligner words):
  Heart af_heart .90 with the x1.6 swing; Pip, Momo, Basil the Character Voice Kit voices 12 % slower; GLITCH the series GLITCH recipe
  (bm_lewis .6 + bm_george .4 · 138 Hz · range .55) + glitch_fx; Uncle Lim his recipe (bm_george .45 + am_michael .55 · 112 Hz) + the Singlish
  particles (`../sg_pron.py`). 153 lines, all aligned but a120 (spread by word length).
- **The corner logo reads "TheOneApp, Adventure"** (`window.SERIES_NAME`); the title slam stamps THE GREAT / VOID DECK SORT! on a box, then
  `../kit/adventure_card.js` (EP1, a SEASON 1 tag).
- **The two shrink rides are the episode's only camera moves** (`../transitions.js`, style "warp" Sparkle Warp, the plants / life theme):
  MOVE 1 at 4:50.1 (into Momo's sunflower leaf, WHOOSH!), MOVE 2 at 7:20.8 (down onto a mimosa leaf, WHOOSH!). The two POP! backs are not moves.
  GLITCH rides with them: `adv1v2.js` lets `buddy("glitch3", ...)` draw him, so the kit lifts him out with the painted buddies.
- **Comic sound-words in the air** (`SFX`, kept inside the frame): BOING!, BLIP!, WHOOSH!, GULP!, TICK!, WHIRR!, DING!, BOP!, TAP TAP!,
  SPARKLE!, BA-DUM TSS!, RIIIP!, TA-DA!, PEEL!, BZZT!, CREEEAK!, HUP!, SPLOOSH!, GLUG!, WAH-WAH..., TWINKLE!, WHOOO..., POP!, HMM?, CRUNCH!,
  ZOOM!, FWIP!, BOOP., TICK-TOCK, FWOOP!, SHING!, CLAP!, CRACK!, BEEP!, CHIRP... CHIRP..., CLANK!, CLUNK!, WAH!, PAT PAT, VROOM!, THUNK!,
  SLAP!, SNORE...
- **GLITCH's BZZT! flicker: 2.5 flashes a second** (`g3Flick`: 0.2 s on, 0.2 s off, 1.1 s), under the 3-a-second limit.
- **Nothing frozen:** buddies breathe and blink, GLITCH hover-bobs, Lim sways, the ride worlds drift; `shot_rules` finds no frozen pose.
- **The decided Adventure ending:** MISSION COMPLETE! stamp (WE WON WITH: SORT BY SAME AND DIFFERENT · TEST IT AND WATCH · CHECK EVERY CLUE),
  Momo's recap, "Science wins again!", "Adventure complete!", the "Learn it for your exam: TheOneApp, Explained · P3 EP1-EP3" card, the teaser,
  the like-and-subscribe beat (`../subscribe_end.js`), the blooper and GLITCH's sting. No "Now you know!", no Mark Sentence card.
- Score bar (`../kit/score4.js`): YOU +1 at each of the four answers; Pip +1 (picks 1 and 3), Momo +1 (pick 2); the +1 badge bump is gentler
  here (1.12x, `s1.js`; the kit's 1.35x covered a chip face for one frame).

## Script v2: what the build changed
- **No wording changed** (checked line by line against the v2 table: all 152 spoken lines verbatim; GLITCH's third "Updating! Lesson
  stored!", written in the v2 shot column at 9:50, is spoken as in Acts 1 and 2).
- **Timing:** the real times are the voices' (11:53.4 against the model's ~12:17). Every line under 8 s (longest 6.29 s, c05); the four
  MUSIC ONLY beats 8.4 s (re-sort), 7.4 s (carry and water), 6.2 s (waiting under the leaves) and 7.2 s (loading the truck); the shrinks
  1.85 s, the POP! backs 1.75 s. Cold open 0:00-0:49, title 0:49, Act 1 0:52, Act break 1 3:42, Act 2 3:53, Act break 2 6:41,
  Act 3 6:54, climax 9:51, MISSION COMPLETE 11:05.7, blooper 11:36, black 11:52.5.
- Staging changes for the rules: shots whose script note says MED or CU but open a scene are framed as a WIDE / INS (a2 "Is my sunflower
  sad?" INS in the storeroom; a3 Basil's "Let's look up close!" a WIDE by the mimosa; the climax's checklist an INS); the question lines
  that v2 merged into Heart's pick lines (Picks 2-4) show the question on the board half way through the line instead of a separate insert.
- Uncle Lim is on screen only for his own lines (three cutaways and the money-plant return).

## Files
`script.py` (the v2 lines), `make_voice.py`, `build_tl.py`, `dump_cues.js`, `song.js`, `sound_cues.js` (every sound on the picture's marks;
the transitions' sounds via `TRX.cue`), `s1.js` (sets, helpers, cold open, title, Act 1, the score-bar bump), `s2.js` (Act break 1, Act 2,
ride 1: `gardenSun`, `rideLeafWide`, `sparkRing`, `TRS`), `s3.js` (Act break 2, Act 3, ride 2: `voidMim`, `rideMimWide`; the climax, the
close, blooper, sting; the frame wrapper: bubbles, logo, score bar, GLITCH tag, the fade to black), `adv1art.js` (the v1 props and cards),
`adv1v2.js` (NEW: Lim's places, the two ride worlds, `leanPlant`, the `glitch3` buddy wrapper), `glitch3.js` + `art/` (the GLITCH v0.3
stand-in), `page.html` (+ `adv1v2.js`, `../transitions.js`), `lib.js`, `noitems.js`, `run_render.sh` / `finish.sh` / `render.js` (RAM output),
`sheet.js` + `sheet.py` (stills every 1 s, tiled), `probe.js`, `snap.js`. `bg` -> `../p4ep03/bg`, `spr` -> `../p4ep02/spr`, `audio` ->
`../p4ep03/audio`; `voice` and `out` -> `/dev/shm/adv_s1ep01/` (RAM).

## Rebuild
`mkdir -p /dev/shm/adv_s1ep01/{voice,out}` -> `/home/user/heart-tts/venv/bin/python make_voice.py` (about 4 min) -> `python3 build_tl.py 1` ->
`node dump_cues.js 1` -> `node song.js 1` (about 4 min; run it alone: it needs about 10 GB) -> `node ../kit/bubble_layout.js . 1` -> `node ../kit/shot_check.js . out/shot_census.json .1`
-> `python3 ../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> (from explained2/) `node qa/face_cover_scan.js adv_s1ep01 1 0-713.3`
-> `./run_render.sh` (flock /tmp/explained_render.lock; 3 workers) -> `/dev/shm/adv_s1ep01/adv_s1ep01.mp4`. All node commands with
`NODE_PATH=$(npm root -g)`.

## Checks (v3, 2 Dec 2026; the v2 checks of 1 Dec are in git history)
Output: `/dev/shm/adv_s1ep01/adv_s1ep01.mp4` (RAM). Copied to the session scratchpad as `adventure_s1ep01_v3.mp4` (207 MB) and
`adventure_s1ep01_v3_preview720.mp4` (1280x720 at 30 fps, CRF 27, 41.9 MB; 30 fps because 60 fps at CRF 27 came to 52 MB). Neither is committed.
- ffprobe: `h264 1920,1080,60/1, 45995 frames` (766.58 s = 12:46.6). **-16.0 LUFS integrated, true peak -2.7 dBTP, 0 decode errors**;
  the mix has no NaN or Inf samples.
- `shot_rules`: on the census (`qa/shot_rules_census.txt`, 202 shots, 8068 samples) and on the video (`qa/shot_rules_video.txt`)
  **ALL RULES PASS**:
  - 0 cuts inside lines; 0 cropped faces, bubbles or sound-words;
  - longest declared shot 8.26 s; 2 moves (the two shrinks);
  - every cut changes more than 35 % of the picture;
  - GLITCH stays at least 60 px from every buddy, his eyes are never covered, and no pose freezes;
  - every scene opens on a WIDE, INS or CARD.
- `hold_check`: longest hold 8.25 s, **0 over 10 s**.
- `camera_motion_check`: **PASS** (2 moving shots allowed, 2 measured). Both are false readings from character animation in shots that have
  no camera in their code and are unchanged from v2: Basil's pointing close-up at 5:12 (49 px) and GLITCH's BZZT! close-up at 6:47 (41 px).
  As in v2, the two real shrink dives read as cuts. So the measured count is not the episode's real count of camera moves, which is 2.
- `face_cover_scan` (0-766.5 s, `qa/face_cover_scan_page.txt`): **no face covered**.
- Every line is under 8 s (longest 6.30 s, c05). Every wrong idea of GLITCH's is answered 0.49 s after he stops (table in the v3
  section above).
- **Looked at:** stills every 1 s from the page before the render (767 frames; the new shots also at full size) and every 1 s of the
  rendered video. Fixed after looking:
  - the rule tags under the corner logo (now kept clear of it) and over the score bar (moved down);
  - the ✗ over the rule's first letters (now a red ✗ badge before the sign);
  - speech bubbles over the new tags and insets (the tags carry data-obst marks for kit/bubble_layout.js);
  - Grandpa too small in his inset;
  - the toy car running into the dog;
  - the DING! over the batteries caption;
  - two ? badges at once in GLITCH's sign shots (the floating badge is left out when his sign is shown).
- After the render: `shot_rules --video` found the cut into the toy-car insert changing only 27 % of the picture. I re-rendered 9:05-9:10 on
  a plain backdrop and spliced it in. Frame hashes elsewhere match the first render, the audio stream is unchanged, and all checks
  above are on the spliced video.
- The mux (finish.sh) waited for the shared render lock behind two other sessions' renders.
- Not done here (the main session's job): the Explained-Checklist, a thumbnail, the review page, the upload.

## Shots (v3: 202 staged shots; cuts only in the gaps between lines; 2 camera moves)
| # | Start | Kind | Scene | What |
|---|---|---|---|---|
| 1 | 0:00.0 | INS | cold | INSERT (0:00, the hook): the robot dog toy with a green LIVING sticker, a bowl of water in front of it; IS IT ALIVE? and BOING! in frame 0 |
| 2 | 0:00.8 | TWO | cold | TWO-SHOT: Momo and Pip lean in: Why is the toy dog having lunch? |
| 3 | 0:03.2 | INS | cold | INSERT: the standing fan with a LIVING sticker, and a water bowl too (Pip) |
| 4 | 0:06.0 | WIDE | cold | WIDE: the void deck on Clean-Up Day: banners, boxes, the two signs (Heart: Good morning!) |
| 5 | 0:10.0 | MED | cold | MEDIUM: GLITCH v0.3 pops up from behind a box (BLIP!) |
| 6 | 0:13.9 | CU | cold | CLOSE-UP: GLITCH: Hello! I am GLITCH, version zero point three. I love helping! (a tiny hop) |
| 7 | 0:21.0 | MED | cold | MEDIUM: GLITCH waves at the two signs: LIVING: CARE FOR IT / NON-LIVING: TO THE RECYCLING TRUCK |
| 8 | 0:26.4 | CU | cold | CLOSE-UP: Momo looks round, worried: Wait. Where are my sunflowers? For the kindergarten's show at five! |
| 9 | 0:32.0 | INS | cold | INSERT: a taped box marked NON-LIVING; sunflower heads poke out (Pip: Um... Momo?) |
| 10 | 0:34.1 | WIDE | cold | WIDE (the reveal, WHOOSH): every plant taped into boxes; the toys and the fan wear LIVING stickers; CLEAN-UP DAY · RECYCLING TRUCK 5:00 P.M. |
| 11 | 0:35.8 | MED | cold | MEDIUM: GLITCH beams beside the box tower; his header RULE 2 · IT IS STILL = NON-LIVING: Plants never move. So they are non-living! |
| 12 | 0:40.1 | TWO | cold | TWO-SHOT (v3 COUNTER-EXAMPLE): Pip turns to GLITCH at once (HUH?!); an inset: Grandpa Chinchilla snoozing in his armchair, ZZZ, a green tag LIVING:... |
| 13 | 0:46.1 | CU | cold | CLOSE-UP (v3 NEW IDEA): Momo, thinking, then pointing; GLITCH's RULE 2 tag gets the big orange ?: So not moving doesn't mean non-living. Maybe livi... |
| 14 | 0:52.6 | CU | cold | CLOSE-UP: Momo with the sunflower box (the hug pose is not painted yet: her painting beside the box): And my sunflowers ARE living. They can't go i... |
| 15 | 0:56.8 | CU | cold | CLOSE-UP: Basil, chest out (Leave it to the expert!), then a gulp (GULP!): We have until five o'clock. |
| 16 | 1:01.4 | CARD | title | CARD: THE GREAT VOID DECK SORT! stamped on a recycling box; the TheOneApp, Adventure card (EP1, SEASON 1) |
| 17 | 1:05.0 | CARD | clk1 | CARD: the clock card 9:00 A.M. · TRUCK AT 5:00 P.M. (TICK!) |
| 18 | 1:07.2 | WIDE | a1 | WIDE: the void deck at 9:00; Pip to GLITCH: GLITCH, how did you sort them? |
| 19 | 1:09.8 | MED | a1 | MEDIUM: GLITCH; his header row lights: RULE 1 · IT MOVES = LIVING |
| 20 | 1:14.8 | INS | a1 | INSERT: the fan turning, the ball rolling (WHIRR!) |
| 21 | 1:19.8 | INS | a1 | INSERT (v3 COUNTER-EXAMPLE): Basil clicks the fan off; it slows and stops (CLICK!); the orange ? on RULE 1: But the fan only moves when you switch ... |
| 22 | 1:24.3 | CU | a1 | CLOSE-UP: GLITCH; header RULE 2 · IT IS STILL = NON-LIVING |
| 23 | 1:28.5 | INS | a1 | INSERT (v3 COUNTER-EXAMPLE): the mushroom log; the orange ? on RULE 2: And mushrooms never walk around. They're living things too! |
| 24 | 1:33.2 | CU | a1 | CLOSE-UP (v3 NEW IDEA): Momo, pointing: Moving isn't the clue. Let's compare things: what's the same, what's different? |
| 25 | 1:38.4 | WIDE | pick1 | WIDE: the pick board slides in (DING!): Let's help GLITCH. Pick one! |
| 26 | 1:41.6 | INS | pick1 | INSERT: the question on screen: How do we know what is living? |
| 27 | 1:43.8 | MED | pick1 | MEDIUM: card 1 lights, GLITCH's icon: One: if it moves, it's alive! |
| 28 | 1:46.9 | MED | pick1 | MEDIUM: card 2, Basil's icon: Two: if it's big, it's alive! |
| 29 | 1:49.0 | MED | pick1 | MEDIUM: card 3, Pip's icon: Three: look at what things have in common, and how they are different. |
| 30 | 1:53.1 | WIDE | pick1 | WIDE: the three cards; Show me one, two or three fingers! (the YOU hand counts) |
| 31 | 1:55.6 | CARD | lock1 | CARD: the lock-in (6 s ring, ticking; LOCKED IN!) |
| 32 | 2:02.6 | CARD | pp1 | CARD: PAUSE & PREDICT: Let's check! Think about this first. |
| 33 | 2:06.1 | INS | pp1 | INSERT: the 4-s Think! (the question stays on screen, the ball): The ball rolls. Is the ball alive? |
| 34 | 2:13.5 | MED | pp1 | MEDIUM: Momo taps the ball; it rolls and stops (BOP!): The ball only rolls when I kick it! |
| 35 | 2:16.1 | INS | pp1 | INSERT: the mimosa in its box (Pip: And the mimosa doesn't walk around. But it's alive.) |
| 36 | 2:20.4 | CU | pp1 | CLOSE-UP: GLITCH, oops pose, screen ?: Oh! So "it moves" is not a good rule? |
| 37 | 2:24.9 | INS | pp1 | INSERT: card 3 glows; score bar: YOU and Pip +1 (DING!): Card three! What do they have in common? How are they different? |
| 38 | 2:29.8 | INS | pp1 | INSERT: the word card CLASSIFICATION, Pip beside it: Grouping things like that is called classification. |
| 39 | 2:33.6 | WIDE | pp1 | WIDE: Pip with a clipboard (Let me check my list! First, pictures.); the trio lay picture cards on the floor |
| 40 | 2:37.5 | INS | pp1 | INSERT: the picture row LIVING (cat, plant, mushroom): Momo: They all need water, food and air. |
| 41 | 2:42.0 | INS | pp1 | INSERT: the picture row NON-LIVING (fan, ball, toy dog): Basil: They don't. |
| 42 | 2:45.2 | INS | pp1 | INSERT: the table fills in, then the graphic organiser: THINGS AROUND US, LIVING / NON-LIVING (TAP TAP!) (Pip) |
| 43 | 2:49.9 | WIDE | pp1 | WIDE: all three side by side: Pictures, a table, or a graphic organiser. Three ways to show the same groups. |
| 44 | 2:55.8 | MED | pp1 | MEDIUM: GLITCH turns, looking around, amazed: So many different things at one void deck! |
| 45 | 2:59.6 | INS | pp1 | INSERT: the void deck's variety, then the word card DIVERSITY (SPARKLE!), Pip beside it: That great variety of living and non-living things is call... |
| 46 | 3:04.5 | CU | pp1 | CLOSE-UP: Basil, arms crossed: Diversity. Leave it to the expert. |
| 47 | 3:07.7 | CU | pp1 | CLOSE-UP: Basil, side-eye (Heart: Basil learnt that word four seconds ago.); rimshot |
| 48 | 3:11.5 | WIDE | pp1 | WIDE (MUSIC ONLY): the trio peel the tape off box after box (RIIIP!); GLITCH copies them a beat behind on his own box (RIIIP!) |
| 49 | 3:14.4 | INS | pp1 | INSERT (MUSIC ONLY): Momo lifts the mushroom log out of its box into the light |
| 50 | 3:17.0 | INS | pp1 | INSERT (MUSIC ONLY): Basil peels the LIVING sticker off the broken fan and drops it in the recycling box (PEEL!); GLITCH copies him on the toy dog,... |
| 51 | 3:19.8 | MED | pp1 | MEDIUM: GLITCH, screen face curious: Show me how you know. |
| 52 | 3:22.0 | TWO | pp1 | TWO-SHOT: Pip shows the table: We compared them. Same and different. Not "it moves". |
| 53 | 3:27.1 | CU | pp1 | CLOSE-UP: GLITCH's screen flickers (BZZT!, 2.5 flashes a second): Updating! Lesson stored! |
| 54 | 3:31.3 | CARD | pp1 | CARD (full frame): P3 LOG · ENTRY 1 · LESSON: SORT BY SAME AND DIFFERENT, NOT BY "IT MOVES" · BEATEN BY: SORT BY WHAT IS THE SAME AND WHAT IS DIFFE... |
| 55 | 3:37.5 | WIDE | pp1 | WIDE (B-PLOT cutaway): Uncle Lim at his corridor plant rack, an empty spot, kopi in hand; he looks under the rack: Eh, where my money plant? Just n... |
| 56 | 3:42.1 | MED | pp1 | MEDIUM (B-PLOT): Uncle Lim shuffles off, still looking: Aiyoh. Slowly find lah. |
| 57 | 3:45.2 | TWO | pp1 | TWO-SHOT: Momo and Pip look around: But my sunflowers aren't here. Where are the garden plants? |
| 58 | 3:49.4 | MED | pp1 | MEDIUM: GLITCH points off: Oh! I put them somewhere safe. In the storeroom. |
| 59 | 3:54.8 | CU | pp1 | CLOSE-UP: GLITCH, proud: And I fed them! |
| 60 | 3:56.8 | CU | pp1 | CLOSE-UP: Pip, worried: Fed them... what? |
| 61 | 3:59.3 | INS | pp1 | INSERT: a plate of biscuits on top of a plant box (GLITCH: Biscuits!) |
| 62 | 4:00.9 | CU | pp1 | CLOSE-UP: Momo eyes the biscuits, then shakes her head: Snack break? ...No. Not now, Momo. |
| 63 | 4:05.4 | CARD | clk2 | CARD: the clock card 12:00 NOON · TRUCK AT 5:00 P.M. (TICK! TICK!) |
| 64 | 4:07.8 | INS | brk1 | INSERT: the storeroom door opens (CREAK): dark; the boxed sunflowers and beans drooping, lids taped |
| 65 | 4:09.6 | CU | brk1 | CLOSE-UP: Momo, worried: My sunflowers are drooping! |
| 66 | 4:11.9 | MED | brk1 | MEDIUM: GLITCH; header RULE 3 · LIVING THINGS EAT: PLANTS NEED BISCUITS |
| 67 | 4:16.5 | TWO | brk1 | TWO-SHOT (v3 COUNTER-EXAMPLE): Momo holds a biscuit to the sunflower; nothing happens (CHIRP... CHIRP...); the orange ? on RULE 3: But plants don't... |
| 68 | 4:21.6 | CU | brk1 | CLOSE-UP (v3 NEW IDEA): Pip, thinking: Maybe plants get what they need another way. Water? Light? |
| 69 | 4:27.5 | WIDE | pick2 | WIDE: pick board (DING!): Pick two! What do these plants need? (the question on screen) |
| 70 | 4:31.1 | MED | pick2 | MEDIUM: card 1: One: more biscuits! (GLITCH) |
| 71 | 4:33.4 | MED | pick2 | MEDIUM: card 2: Two: nothing. They're just plants. (Basil) |
| 72 | 4:36.4 | MED | pick2 | MEDIUM: card 3: Three: water, air, and light, so they can make their own food. (Momo) |
| 73 | 4:40.2 | WIDE | pick2 | WIDE: the three cards: One, two or three fingers! |
| 74 | 4:42.4 | CARD | lock2 | CARD: the lock-in (6 s ring, ticking; LOCKED IN!) |
| 75 | 4:49.4 | INS | a2 | INSERT: Momo beside the drooping sunflower in the storeroom: Is my sunflower sad? |
| 76 | 4:51.8 | INS | a2 | INSERT: a red trace on the drooping stem; the word card WILTING (It's not sad. It is wilting. It does not have enough water.) |
| 77 | 4:57.1 | WIDE | a2 | WIDE (MUSIC ONLY): the trio carry the boxes out of the storeroom into the sun (the carry pose is not painted yet: the sitting paintings, code boxes... |
| 78 | 4:59.7 | INS | a2 | INSERT (MUSIC ONLY): Momo waters each pot (SPLOOSH! SPLOOSH!) |
| 79 | 5:02.1 | INS | a2 | INSERT (MUSIC ONLY): in the sun, watered, the sunflower lifts a little |
| 80 | 5:04.4 | INS | a2 | INSERT: Pip drinks from his bottle (GLUG!): All living things need water. We need water to digest food. |
| 81 | 5:09.4 | CU | a2 | CLOSE-UP: Momo with the watering can: And plants need water to make food. |
| 82 | 5:12.1 | CU | a2 | CLOSE-UP: Basil, pointing, triumphant: So the plants DO need biscuits! Leave it to the expert! |
| 83 | 5:16.1 | CU | a2 | CLOSE-UP: Basil deflates (Heart: No biscuits. Plants do not eat.); sad trombone (1 of 3) |
| 84 | 5:20.5 | WIDE | a2 | WIDE: a sparkle rings the trio and GLITCH by the sunflower (TWINKLE!): Want to see how a plant gets its food? Hold on tight! |
| 85 | 5:24.5 | MOVE | a2 | MOVE 1 (camera move 1 of 2): THE SHRINK: the camera dives with the trio and GLITCH into Momo's sunflower leaf (Sparkle Warp, leaf-green tunnel; WHO... |
| 86 | 5:26.1 | WIDE | ride1 | WIDE (the ride): a green world, light streaming down through the leaf: We're inside Momo's sunflower leaf! |
| 87 | 5:28.9 | CU | ride1 | CLOSE-UP: Momo, big, points up at the shafts of sunlight pouring in: Look! The light is pouring in! |
| 88 | 5:32.1 | INS | ride1 | INSERT: a soft glow builds where the light lands; a small food-star (TWINKLE!): Plants do not eat, but they can make their own food when there is l... |
| 89 | 5:36.6 | CARD | ride1 | CARD: the word card FOOD = ENERGY (All living things need food. Food provides living things with energy.) |
| 90 | 5:41.5 | CU | ride1 | CLOSE-UP: GLITCH, oops pose: In the dark storeroom, there was no light! |
| 91 | 5:44.6 | WIDE | ride1 | WIDE: a cloud passes over: the light dims, the glow fades; the riders look up |
| 92 | 5:45.9 | MED | ride1 | MEDIUM: Pip gasps for effect, then laughs (still dim): And the lids were taped shut. No air! |
| 93 | 5:49.5 | INS | ride1 | INSERT: tiny air bubbles drift through the leaf: All living things need air. They breathe in air that contains oxygen. |
| 94 | 5:54.7 | WIDE | ride1 | WIDE: the glow returns as the cloud passes: Without air, plants and animals cannot stay alive. |
| 95 | 5:58.4 | INS | ride1 | POP! back (Sparkle Warp; not a camera move): the riders burst out of the leaf, full size, beside the sunflower |
| 96 | 6:00.1 | CARD | pp2 | CARD: PAUSE & PREDICT: Let's check! Think about this first. |
| 97 | 6:03.7 | INS | pp2 | INSERT: the 4-s Think! (the question stays on screen): three pots DARK CUPBOARD · NO WATER · WATER AND LIGHT |
| 98 | 6:11.9 | MED | pp2 | MEDIUM: Pip holds up a clipboard: Our class did this test. Here are the photos from a week later! |
| 99 | 6:18.3 | INS | pp2 | INSERT: the pale, thin seedling: Momo: The one in the dark cupboard is pale and weak. |
| 100 | 6:21.3 | INS | pp2 | INSERT: the wilted seedling: Basil: The one with no water is dry and drooping. |
| 101 | 6:24.1 | INS | pp2 | INSERT: the healthy seedling (DING!): Pip: The one with water and light is green and strong! |
| 102 | 6:27.2 | INS | pp2 | INSERT: card 3 glows; score: YOU and Momo +1: Card three! Living things need water, food and air. |
| 103 | 6:31.6 | CU | pp2 | CLOSE-UP: Momo, cheer pose: We tested it, and we watched what happened. |
| 104 | 6:34.4 | WIDE | pp2 | WIDE (B-PLOT cutaway): Uncle Lim peers into the lift and the letterboxes: Money plant! Where are you? |
| 105 | 6:38.0 | MED | pp2 | MEDIUM (B-PLOT): Uncle Lim looks in a dustbin, scratches his head: Last time it never run away one. |
| 106 | 6:41.1 | CU | pp2 | CLOSE-UP: GLITCH: Show me the data. |
| 107 | 6:43.0 | INS | pp2 | INSERT: the three photos side by side: Dark, no water: weak. Water and light: strong. |
| 108 | 6:47.1 | CU | pp2 | CLOSE-UP: GLITCH's screen (BZZT!): Updating! Lesson stored! |
| 109 | 6:51.3 | CARD | pp2 | CARD (full frame): P3 LOG · ENTRY 2 · LESSON: LIVING THINGS NEED WATER, FOOD AND AIR · PLANTS MAKE THEIR OWN FOOD WHEN THERE IS LIGHT · BEATEN BY: ... |
| 110 | 6:58.4 | MED | pp2 | MEDIUM: GLITCH hands Momo the biscuit plate: No more biscuits. Biscuits are for Momo. |
| 111 | 7:02.9 | CU | pp2 | CLOSE-UP: Momo, cheer, crumbs (CRUNCH!): Snack break! Best. Lesson. Ever. |
| 112 | 7:08.0 | MED | pp2 | MEDIUM: GLITCH zips off after his line (ZOOM!): Now I will finish the sorting by myself! Helping: one hundred percent! |
| 113 | 7:14.6 | TWO | pp2 | TWO-SHOT: Pip and Basil reach after him: GLITCH, wait! |
| 114 | 7:16.3 | CARD | clk3 | CARD: the clock card 3:30 P.M. · TRUCK AT 5:00 P.M. (TICK! TICK! TICK!) |
| 115 | 7:18.3 | INS | brk2 | INSERT: GLITCH taps the mimosa; its leaves fold inwards and droop (FWIP!) |
| 116 | 7:20.6 | CU | brk2 | CLOSE-UP: GLITCH; header RULE 4 · IT FOLDS = BROKEN: It folded up! It is broken! To the truck! |
| 117 | 7:25.6 | TWO | brk2 | TWO-SHOT (v3 COUNTER-EXAMPLE): Pip and GLITCH; an inset: Pip's paw jumps back from a steaming cup (YIPE!); the orange ? on RULE 4: When I touch a h... |
| 118 | 7:31.1 | CU | brk2 | CLOSE-UP (v3 NEW IDEA): Momo: Maybe the mimosa folded because something touched it. Let's watch! |
| 119 | 7:36.0 | INS | brk2 | INSERT: a seed tray, label SMALL STONES; header RULE 5 · A SEED IS A SMALL STONE (Basil: And why are these seeds marked "small stones"?) |
| 120 | 7:38.9 | CU | brk2 | CLOSE-UP (v3 COUNTER-EXAMPLE): Momo; an inset: a pebble in a pot (nothing) beside a bean seedling; the orange ? on RULE 5: A stone never grows. Pla... |
| 121 | 7:43.7 | WIDE | pick3 | WIDE: pick board (DING!): Pick three! The mimosa folded its leaves. What does that tell us? (the question on screen) |
| 122 | 7:49.4 | MED | pick3 | MEDIUM: card 1: One: it is broken. (GLITCH) |
| 123 | 7:51.7 | MED | pick3 | MEDIUM: card 2: Two: it is shy. (Basil) |
| 124 | 7:53.4 | MED | pick3 | MEDIUM: card 3: Three: it responded to a change, like a living thing does. (Pip) |
| 125 | 7:57.4 | WIDE | pick3 | WIDE: the three cards: One, two or three fingers! |
| 126 | 7:59.5 | CARD | lock3 | CARD: the lock-in (6 s ring, ticking; LOCKED IN!) |
| 127 | 8:06.5 | WIDE | a3 | WIDE: by the mimosa, open again; Basil grins at Heart's sparkle (TWINKLE!): Leave it to the expert. Let's look up close! |
| 128 | 8:10.0 | MOVE | a3 | MOVE 2 (camera move 2 of 2): THE SHRINK: down onto a mimosa leaf; the leaflets tower round them like green walls (Sparkle Warp; WHOOSH!) |
| 129 | 8:11.6 | WIDE | ride2 | WIDE (the ride): the trio and GLITCH on the mimosa leaf, the leaflets like green walls: Don't touch anything. |
| 130 | 8:13.7 | CU | ride2 | CLOSE-UP: Basil pokes a leaflet (BOOP.): What, this? |
| 131 | 8:14.8 | WIDE | ride2 | WIDE: the leaflets fold inwards one by one and close over them like a green roof (FWIP! FWIP! FWIP!) |
| 132 | 8:16.6 | CU | ride2 | CLOSE-UP: Momo, surprised, under the green roof: We're trapped! |
| 133 | 8:18.2 | INS | ride2 | INSERT: a red trace on the folded leaflets: The mimosa folds its leaves to protect itself from harm. |
| 134 | 8:22.5 | CU | ride2 | CLOSE-UP: Pip, worried: So how do we get out? |
| 135 | 8:24.6 | CARD | ride2 | CARD: the word card RESPOND TO CHANGES (Living things respond to changes. And the leaves re-open after a few minutes.) |
| 136 | 8:30.0 | WIDE | ride2 | WIDE (MUSIC ONLY): they wait under the green roof: Momo taps her foot, Basil whistles, GLITCH counts 1...; A FEW MINUTES LATER (TICK-TOCK) |
| 137 | 8:33.3 | CU | ride2 | CLOSE-UP (MUSIC ONLY): GLITCH counts on his screen: 2... 3... |
| 138 | 8:36.2 | WIDE | ride2 | WIDE: the leaflets open; sunlight floods in (FWOOP!) |
| 139 | 8:37.6 | CU | ride2 | CLOSE-UP: Momo, cheer: It opened again! It's not broken! |
| 140 | 8:41.2 | INS | ride2 | INSERT: card 3; score: YOU and Pip +1 (DING!): Card three! |
| 141 | 8:42.5 | INS | ride2 | POP! back (Sparkle Warp; not a camera move): the riders burst out of the mimosa leaf, full size |
| 142 | 8:44.5 | INS | a3b | INSERT: the potted plant by the window bends towards the light (Pip: And the potted plant by the window leans towards the light.) |
| 143 | 8:48.3 | INS | a3b | INSERT: an arrow along the stem, to the sun: The plant grows towards sunlight. It is responding to light. |
| 144 | 8:52.4 | CU | a3 | CLOSE-UP: the sun comes out from a cloud (SHING!); Momo squeezes her eyes shut |
| 145 | 8:53.7 | CU | a3 | CLOSE-UP: Momo, eyes shut: Too bright! |
| 146 | 8:55.3 | MED | a3b | MEDIUM: Momo opens her eyes again (Heart: Shutting our eyes in bright light keeps too much light out, and keeps our eyes safe.) |
| 147 | 9:00.5 | INS | a3 | INSERT: GLITCH claps, the toy dog sits (CLAP! WHIRR!): Is the robot dog living? It sits when I clap! |
| 148 | 9:05.4 | INS | a3 | INSERT (v3 COUNTER-EXAMPLE): Basil pushes a toy car; it rolls and stops (VROOM...); the orange ? on the robot dog: A toy car moves when I push it. ... |
| 149 | 9:09.5 | TWO | a3b | TWO-SHOT: Pip and GLITCH: Let me check my list. There are more clues first. |
| 150 | 9:13.7 | WIDE | a3 | WIDE: the kindergarten's height chart on the wall (Heart: Living things also grow.) |
| 151 | 9:15.9 | INS | a3 | INSERT: two marks on the height chart: The kindergarten kids were this short in January. Now they're this tall! |
| 152 | 9:20.8 | INS | a3 | INSERT: a row of photos: seed, seedling, young plant with leaves, plant with flowers (bigger, and more complex) |
| 153 | 9:25.9 | CU | a3 | CLOSE-UP: Basil, proud: More complex. Like me. Every day. |
| 154 | 9:30.0 | CU | a3 | CLOSE-UP: Basil, side-eye (Heart: Basil is the same size as yesterday.); rimshot |
| 155 | 9:34.1 | MED | a3 | MEDIUM: Basil holds up the seed tray: Now, these "small stones". |
| 156 | 9:36.2 | TWO | a3 | TWO-SHOT: Momo and Basil plant seeds in a pot (sitting stand-in) (PAT PAT): Those are seeds! Let's plant them. |
| 157 | 9:39.2 | INS | a3 | INSERT: ONE WEEK LATER (speeded up): time-lapse, the shoots push up (POP! POP!) |
| 158 | 9:42.1 | CU | a3 | CLOSE-UP: Pip, pointing: A stone would never do that! |
| 159 | 9:44.4 | INS | a3b | INSERT: REPRODUCE; the seeds, then the underside of a fern leaf, tiny brown dots, red trace: Some plants reproduce by producing seeds. Other plants... |
| 160 | 9:51.2 | CU | a3 | CLOSE-UP: Momo: And animals? |
| 161 | 9:52.9 | INS | a3b | INSERT: a picture-book page: a cat with kittens; the page turns: a hen, eggs, a chick hatching (CRACK!): Some animals give birth to their young ali... |
| 162 | 9:58.6 | INS | a3 | INSERT: a museum sign with a dodo outline: EXTINCT (Living things that cannot survive become extinct. That means they all die out.) |
| 163 | 10:04.1 | CU | a3 | CLOSE-UP: Pip, thinking: That's why reproducing is so important. |
| 164 | 10:07.1 | MED | a3b | MEDIUM: GLITCH, surprised: So seeds are living things too! Not stones! |
| 165 | 10:11.8 | CARD | a3 | CARD: the three words with icons: GROW · RESPOND TO CHANGES · REPRODUCE |
| 166 | 10:15.5 | CU | a3 | CLOSE-UP: GLITCH's screen (BZZT!): Updating! Lesson stored! |
| 167 | 10:19.7 | CARD | a3 | CARD (full frame): P3 LOG · ENTRY 3 · LESSON: LIVING THINGS GROW, RESPOND TO CHANGES AND REPRODUCE · BEATEN BY: CHECK EVERY CLUE |
| 168 | 10:26.2 | WIDE | a3b | WIDE (B-PLOT cutaway): Uncle Lim at the kerb, waving at the street: Truck uncle, wait ah! My money plant still missing! |
| 169 | 10:31.1 | WIDE | a3 | WIDE: the recycling truck reverses into the void deck (BEEP! BEEP! BEEP!) |
| 170 | 10:33.7 | CARD | clk4 | CARD: the clock card 4:55 P.M. (TICK!) |
| 171 | 10:36.1 | CU | clk4 | CLOSE-UP: Basil, worried: The truck! It's early! |
| 172 | 10:38.7 | MED | clk4 | MEDIUM: GLITCH hugs the toy dog: Quick! The robot dog sits when I clap. Is it living? |
| 173 | 10:44.7 | WIDE | pick4 | WIDE: the trio turn to camera: You pick! (DING!): Pick four! This time, you decide. Is the robot dog living or non-living? |
| 174 | 10:51.1 | WIDE | pick4 | WIDE: cards 1-3: One: living, it moves. Two: living, it responds. Three: check every clue. |
| 175 | 10:57.2 | MED | pick4 | MEDIUM: the trio to the viewer; the YOU hand counts: One, two or three fingers! |
| 176 | 10:59.3 | CARD | lock4 | CARD: the lock-in (6 s ring, ticking; LOCKED IN!) |
| 177 | 11:06.3 | INS | clim | INSERT: Pip with the big checklist: NEEDS water · food · air / CAN grow · respond · reproduce: Card three! Let me check my list! |
| 178 | 11:10.3 | INS | clim | INSERT: the toy's water bowl, still full; a ✗ (Momo: Does it need water?) |
| 179 | 11:12.3 | INS | clim | INSERT: a battery icon ✗ (Basil: Does it need food? It needs batteries. That's not food.) |
| 180 | 11:17.1 | INS | clim | INSERT: the toy beside last year's photo: the same size ✗ (Pip: Does it grow?) |
| 181 | 11:18.8 | INS | clim | INSERT: one toy dog, no puppies; a ✗ (CRICKET CHIRP) (Momo: Can it reproduce?) |
| 182 | 11:21.7 | CARD | clim | CARD: the toy sits only when its batteries make it; the word card NON-LIVING; score: YOU +1 (DING!) (It moves only when its batteries make it move.... |
| 183 | 11:27.3 | MED | clim | MEDIUM: GLITCH counts the three methods on his screen ✓ ✓ ✓: Same and different. Test it and watch. Check every clue! |
| 184 | 11:33.4 | WIDE | clim | WIDE (MUSIC ONLY): the trio and GLITCH load ONLY the cans, bottles and the broken fan on the truck (CLANK! CLUNK!) |
| 185 | 11:36.4 | INS | clim | INSERT (MUSIC ONLY): GLITCH lifts the last taped box and peeks in (RIIIP!) |
| 186 | 11:38.5 | INS | clim | INSERT (MUSIC ONLY): GLITCH pulls out Uncle Lim's money plant in its bottle (TA-DA!) |
| 187 | 11:40.4 | MED | clim | MEDIUM: Uncle Lim hugs his money plant's bottle: Wah! My money plant! |
| 188 | 11:43.9 | CU | clim | CLOSE-UP: GLITCH, drooping: Sorry, Uncle Lim. I'm still learning. |
| 189 | 11:47.9 | MED | clim | MEDIUM: Uncle Lim pats GLITCH's head (PAT PAT) and waves the truck off (VROOM!): Never mind lah. Learning is good. Truck uncle, can go already! |
| 190 | 11:54.6 | WIDE | clim | WIDE: the void deck in the sun, every plant out, the sunflowers upright (SPARKLE!): And my sunflowers are standing tall! Just in time for the show! |
| 191 | 11:59.3 | INS | mission | INSERT: the stamp on the Clean-Up Day sheet: MISSION COMPLETE! WE WON WITH: SORT BY SAME AND DIFFERENT · TEST IT AND WATCH · CHECK EVERY CLUE (THUNK!) |
| 192 | 12:04.0 | MED | mission | MEDIUM: Momo, cheer: Living things need water, food and air. And they grow, respond, and reproduce! |
| 193 | 12:09.8 | WIDE | mission | WIDE: the trio cheer; GLITCH hops: Science wins again! |
| 194 | 12:11.8 | WIDE | mission | WIDE: Adventure complete! (the garden in the sun, the trio wave) |
| 195 | 12:13.7 | CARD | mission | CARD: Learn it for your exam: TheOneApp, Explained · P3 EP1-EP3 |
| 196 | 12:17.2 | INS | mission | INSERT (teaser): GLITCH holding a mushroom in the PLANTS box (Next time: millions of living things, only four groups! Can GLITCH sort them?) |
| 197 | 12:22.8 | WIDE | sub | WIDE: like and subscribe: Pip boops LIKE, Momo rings the bell, Basil pushes SUBSCRIBE (confetti) |
| 198 | 12:30.0 | INS | blooper | INSERT (blooper): GLITCH sticks a LIVING sticker on the lens: Is the camera living? |
| 199 | 12:32.7 | CU | blooper | CLOSE-UP: Pip, deadpan: No. |
| 200 | 12:34.0 | CU | blooper | CLOSE-UP: Basil asleep on a bench (SNORE.) (GLITCH: Is Basil living?) |
| 201 | 12:36.3 | CU | blooper | CLOSE-UP: Momo: ...Let me check my list. (rimshot) |
| 202 | 12:39.1 | WIDE | sting | WIDE: GLITCH alone at his little charging dock at dusk; three log cards glow in turn |
