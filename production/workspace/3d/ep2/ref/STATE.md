# TheOneApp, ADVENTURE S1 EP2 "The Nature Trail Mix-Up": THE FULL EPISODE. STATE (2 Dec 2026)
The teacher, 2 Dec 2026: build EP2 and EP3 in full as previews; the full script v1 (vault `Plans/videos/Adventure/s1_ep02_script.md`),
line for line, with the review note (every wrong sign in the opening reveal carries an orange ? from its first frame) and the new
counter-example rule (every wrong idea answered within about 5 s by a buddy's everyday counter-example, then another buddy's new idea;
the wrong rule gets its big orange ? at once). **Built: the whole episode, 13:00.1 (780.1 s), 1920x1080 at 60 fps**, P3 Chapter 2 (classification:
plants, animals, fungi, bacteria), Season 1 (P3). **NOT uploaded; nothing on YouTube, in TheOneApp, on the website or in the vault changed.**
Built on S1 EP1's code (`adv_s1ep01/`, untouched): the GLITCH v0.3 stand-in, picks, score bar, P3 LOG cards, clock cards, the Adventure
card, the decided ending, the Sparkle Warp rides.


## v2 (3 Dec 2026): the teacher's fixes after the previews ("fix them and make EP1, and EP 2 live"). CURRENT BUILD
- **Ambience made in code** (`../kit/synth_sfx.py` -> `/dev/shm/advsfx`; `SFX_DIR=/dev/shm/advsfx node song.js 1`): the sau sfx library is
  not on this machine, so the files song.js asks for are synthesized with numpy under the same names: soft wind (pink noise under 650 Hz,
  slow gusts), sparse light bird chirps (short FM sweeps, panned), a distant playground murmur (babble-like band-passed noise, a far shout
  now and then), the lift chime, a short sparkle (high bells), a soft chuckle (heh-heh-heh through two formants) and a pant, plus simple
  stand-ins for the rest. They play at the library's gains (3-7 %), under the dialogue. No silent ambience any more (MISSING_SFX: none).
- **Walking buddies bigger**: every walk / run shot is now seen closer (`walkCam`, advbase.js: the set zoomed 1.7x about the ground line),
  the walkers 460-480 px tall, as tall as the standing buddies in the shots round them; same planted cycle (travel = the cycle's own
  speed at that size), phases still apart. walk1, the mont2 log carry (the log carried at waist height between Pip and Basil), run1, Pip
  with the maps (the families beside him).
- **The crumble, clearly**: cracks run across the soft-wood floor, slabs of its edge break off and tumble out of the frame with dust puffs,
  the sound-word CRUMBLE! (was CRRRUMBLE!).
- **The earthworm tunnel**: a taller tunnel with a floor; the riders stand on it with contact shadows; the earthworm slides past behind them
  (no floating). RUMBLE RUMBLE moved up off their heads.
- **Mux**: the limiter's attack 0.1 ms and ceiling 0.56 (finish.sh) keep the AAC true peak under -2 dBTP with the new ambience.
- Re-rendered only the changed 5-s chunks (65-75, 310-315, 335-350, 460-470, 705-710 s) and spliced them in at their keyframes (frame
  counts checked: 46809); the whole audio re-mixed.
- **Checks (v2)**: ffprobe 1920x1080, 60/1, 46809 frames, 780.15 s; **-16.2 LUFS, true peak -3.2 dBTP, 0 decode errors**; cues all valid,
  mix without NaN or a silent 5-s window; `shot_rules` census and video: **ALL RULES PASS** (0 cuts in lines, 0 crops, longest shot 9.33 s,
  2 moves, every cut > 35 %); `hold_check` longest 9.50 s, 0 over 10 s; `camera_motion_check` PASS (largest travel in a still shot 42 px);
  `face_cover_scan` no face covered; counter-example check PASS (4 wrong ideas, each answered 0.42 s after the wrong line). Stills every
  1 s on the changed spans looked at. Output `adventure_s1ep02_v2.mp4` + `adventure_s1ep02_v2_preview720.mp4`, thumbnail
  `adventure_s1ep02_thumb.jpg` (`../kit/adv_thumb.js 2`), all in the session scratchpad. Not uploaded.

## STAND-INS (say so to the teacher)
- **GLITCH v0.3 is a CODE STAND-IN** (as EP1: `glitch3.js`, `art/glitch_v3<pose>.png`), and **every frame he is in carries the corner tag
  "GLITCH v0.3: stand-in until the paintings arrive"**.
- **The walking buddies are the cut-out PUPPET RIG, version B** (`../characters/adventure_puppet/puppet_rig.py`: pipB / momoB / basilB),
  pre-rendered as 54-frame walk cycles (0.9 s at 60 fps) by `make_walk_cycles.py` into `/dev/shm/advwalk` (`walk/walk.js`,
  `window.WALKMAN`). The page draws them with `walker()` (`advbase.js`): the body moves at the cycle's own speed (about 286 px/s at full
  size; x 1.6 for the run), so the planted foot never slides; each buddy's cycle starts at its own phase, so their steps are out of step.
  **Walk shots are shots of their own** (walk1 on the trail, the mont2 carry, run1, Pip with the maps in mont4): the painted sitting
  buddies are never seen walking, and the style changes only on a cut. The walk PNGs (`characters/adventure_walk/`) are not committed.
- **Uncle Lim** is the teacher's painted Lim and **still wears his bike helmet** (no plain-head painting exists; flag, as EP1).
- Every set prop (the trail, signs, the torn map, crates, Basil's pot, the log and soil ride worlds, bacteria, microscope, the moss wall,
  printer, the blooper maps) is code art (`e2art.js`).
- (v1 only, fixed in v2) **Ambience samples were missing on this machine** (`../../sau/sfx` is absent: birds, kids, wind, sparkle.wav, the laugh): song.js leaves
  those silent and says so (`MISSING_SFX`). The music beds, synth effects and voices are all there. The same is true of EP1's mix here.

## The look
- **Plain buddies**, the series voices (`make_voice.py` = EP1's recipe; extra aligner words for this script). 142 lines, all aligned but a120,
  l01, a212 and a308 (spread by word length).
- **Corner logo "TheOneApp, Adventure"**; the title slams THE NATURE TRAIL MIX-UP! then the Adventure card (EP2, SEASON 1).
- **The two shrink rides are the only camera moves** (Sparkle Warp): MOVE 1 at 5:20.5 (down the mushroom's stalk into the log), MOVE 2 at
  8:32.8 (into a scoop of soil, to the bacteria). The two POP! backs are not moves.
- **Comic sound-words in the air** (`SFX`): SPLOOSH!, CREAK!, BLIP!, BOING!, WHOOSH!, CRUNCH!, PLOP!, TICK!, GLUG!, DING!, TAP!, HUP!,
  SPRITZ!, FLAP FLAP!, THUNK!, CLUNK!, RIIIP!, WHIRR!, SIZZLE, CRRRUMBLE!, WHUMP!, RUMBLE RUMBLE, MUNCH!, SNIFF!, ZOOM!, DRIP...,
  WHOOSH-SPLASH!, CHIRP..., BZZT!, PLONK!, CLINK!, SLAP!, SHING!, CHUNK-CHUNK-CHUNK, BA-DUM TSS!, and the rides' POP!s.
- **GLITCH's BZZT! flicker: 2.5 flashes a second** (EP1's `g3Flick`), under 3 a second.
- **The counter-example rule** (`advbase.js`: `EP_RULES`, `ruleTag`, `g3Sign`, `butWait`, `ideaTag`, `qBadge`, `wrongQ`): each GLITCH
  rule shows a small orange ? from its first frame and the big ? from the counter line's start + 1 s; when it is beaten it gets a red X
  and the right idea in green. Wrong signs in the world (the opening reveal's GREEN = PLANT signs, the crate labels) carry their ? from
  frame 0. RULE 1 GREEN = PLANT (c09 -> counter c10), RULE 2 ONE THING THE SAME = SAME GROUP (a101 -> a102), RULE 3 IT GROWS FROM THE
  GROUND = PLANT (b02 -> b03), RULE 4 IF I CANNOT SEE IT, IT IS NOT THERE (d01 -> d02).
- **The decided Adventure ending** (EP1's): MISSION COMPLETE! (WE WON WITH: ...), the recap, "Science wins again!", the exam card
  (TheOneApp, Explained · P3 EP4 (Part 1)), the teaser, the like-and-subscribe beat, the blooper, GLITCH's sting.

## Script v1: what the build changed
- **No wording changed**: every one of the 142 spoken lines matches the script table word for word (checked by script: 0 differences).
  GLITCH's 7:24 line is spoken as two lines (a230 "Plants, animals, fungi. Three full crates!" / a230b "I'll finish the map myself.
  Helping: one hundred percent!") so he can zip off between them; the words are the same.
- **Timing:** the real times are the voices' (13:00.1 (780.1 s) against the script's ~12:30). Every line under 8 s (longest c09 7.80 s); the
  lock-in rings 6.5 s; walk / run beats added: walk1 2.6 s at the start of Act 1, run1 1.6 s after a231.
- Staging for the rules: scenes open on a WIDE / INS / CARD; question lines show the question on the board.

## Files
`script.py`, `make_voice.py`, `build_tl.py`, `make_walk_cycles.py`, `dump_cues.js`, `cue_check.py` (every cue finite, every valued sound
has its value), `counter_check.py` (the new rule: each wrong line's counter-example within ~5 s), `song.js` (EP1's, patched for memory:
lazy buses, one-copy ambience loop, empty beds skipped), `sound_cues.js`, `advv3lib.js` (EP1's adv1v3 helpers minus its rules),
`advbase.js` (the shared Adventure helpers: score bar, clock pill, picks, lock card, mission sheet, the ? system, the walkers, the frame
wrapper), `e2art.js` (EP2 props), `e2s1.js` (sets, cold open, title, Act 1), `e2s2.js` (Act break 1, Act 2, ride 1), `e2s3.js` (Act break
2, Act 3, ride 2, the climax, the close), `e2fin.js` (the shot list + `advFinish`), `page.html`, `run_render.sh` / `finish.sh`.
`bg` -> `../p4ep03/bg`, `spr` -> `../p4ep02/spr`, `audio` -> `../p4ep03/audio`; `voice`, `out` -> `/dev/shm/adv_s1ep02/`; `walk` ->
`/dev/shm/advwalk`.

## Rebuild
`python3 make_walk_cycles.py` (once; `/dev/shm/advwalk`) -> `mkdir -p /dev/shm/adv_s1ep02/{voice,out}` ->
`/home/user/heart-tts/venv/bin/python make_voice.py` -> `python3 build_tl.py 1` -> `node dump_cues.js` -> `python3 cue_check.py` ->
`node song.js 1` (peak about 8 GB) -> `python3 counter_check.py` -> `node ../kit/bubble_layout.js . 1` -> `node ../kit/shot_check.js .
out/shot_census.json .1` -> `python3 ../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> (from explained2/)
`node qa/face_cover_scan.js adv_s1ep02 1 0-780.1` -> `./run_render.sh` (flock /tmp/explained_render.lock; 3 workers) ->
`/dev/shm/adv_s1ep02/adv_s1ep02.mp4`. All node commands with `NODE_PATH=$(npm root -g)`.

## Checks (2 Dec 2026)
Output: `/dev/shm/adv_s1ep02/adv_s1ep02.mp4` (RAM), copied to the session scratchpad as `adventure_s1ep02.mp4` (about 209 MB) and a 720p
preview `adventure_s1ep02_preview720.mp4` (CRF 27, `-tune animation`, capped at 320 kbit/s so it stays under 45 MB). Not committed.
- ffprobe `h264 1920,1080,60/1, 46809 frames` (780.15 s = 13:00.2); **-16.0 LUFS integrated, true peak -2.2 dBTP, 0 decode errors**.
- `cue_check`: every cue finite, every valued sound has its value; the mix has no NaN and no silent 5-s window (`song.js`, -15.9 LUFS
  before the master limiter).
- `shot_rules` on the census (`qa/shot_rules_census.txt`) and on the video (`qa/shot_rules_video.txt`): **ALL RULES PASS**: 0 cuts inside
  lines, 0 cropped faces / bubbles / sound-words, longest declared shot 9.33 s, 2 moves, every cut changes > 35 % of the picture, GLITCH
  >= 60 px from every buddy, no frozen pose, Basil painted only, every scene opens on a WIDE / INS / CARD.
- `hold_check` (`qa/hold_check.txt`): longest hold 9.50 s, **0 over 10 s**. `camera_motion_check` (`qa/camera_motion_check.txt`):
  **PASS**, 0 moving shots measured (the shrinks read as cuts), largest travel in a still shot 45 px (single frames).
- `face_cover_scan` (0-780.1 s, `qa/face_cover_scan_page.txt`): **no face covered**. Every line under 8 s (longest c09 7.80 s).
- **The counter-example check** (`counter_check.py`, `qa/counter_check.txt`): **PASS**, 4 wrong ideas, each answered 0.42 s after the
  wrong line ends (start to start: c09 -> c10 8.22 s, because c09 is itself a 7.8 s line whose wrong claim is its last sentence; a101 ->
  a102 7.12 s; b02 -> b03 5.76 s; d01 -> d02 5.52 s).
- **Looked at:** stills every 1 s before the render (two passes) and every 1 s of the rendered video (`/dev/shm/adv_s1ep02/vs/`).
- **Fixed after the first render's checks** (the changed 5-s chunks re-rendered alone and spliced in at their keyframes; every other frame
  identical): one 11.8 s hold in the climax (the mushroom-vs-fuzz insert now has its own blue backdrop) and five cuts that changed under
  35 % of the picture (the landing under the log is dimmer than the earthworm shot; the mushroom-log photo, the printer's maps and the bucket
  lift have their own backdrops / sunlight; a spray haze as they splash into the soil pool).
- Not done here (the main session's job): the Explained-Checklist, a thumbnail, the review page, the upload (none: preview only).

## Shots (186 staged shots; cuts only in the gaps between lines; 2 camera moves)
| # | Start | Kind | Scene | What |
|---|---|---|---|---|
| 1 | 0:00.0 | INS | cold | INSERT (0:00, the hook): Basil sits in a flower pot, a sign PLANT · WATER DAILY on his chest (its orange ? from frame 0); a watering can sprinkles ... |
| 2 | 0:01.5 | TWO | cold | TWO-SHOT: Momo and Pip stare: Why is Basil sitting in a flower pot? |
| 3 | 0:04.1 | CU | cold | CLOSE-UP: Basil, dripping (DRIP.): Leave it to the expert! ...Actually, I have no idea. |
| 4 | 0:07.9 | WIDE | cold | WIDE: the garden round the block on Nature Trail Day: the NATURE TRAIL DAY banner, arrow signs along the path (Heart: Good morning!) |
| 5 | 0:12.2 | MED | cold | MEDIUM: Pip hugs his fat Nature Notebook; drawings poke out of it: And I'm the trail guide! I've drawn every living thing on the trail. |
| 6 | 0:17.4 | INS | cold | INSERT: a notebook page: Pip's sketch of Grandpa Chinchilla with a big ? (My grandpa's coming. And he asks a LOT of questions.) |
| 7 | 0:22.3 | CU | cold | CLOSE-UP: Pip, thinking; his drawings swirl round him (FLUTTER!): There are millions of living things. How do scientists sort them all? |
| 8 | 0:27.1 | MED | cold | MEDIUM: GLITCH v0.3 pops up from behind a signpost (BLIP!): Good question. And GLITCH made the trail signs last night. |
| 9 | 0:31.4 | CU | cold | CLOSE-UP: GLITCH, happy screen, a tiny hop: Every living thing has a sign now. Helping: one hundred percent! |
| 10 | 0:36.9 | WIDE | cold | WIDE (the reveal, WHOOSH): signs everywhere, each wrong one with its orange ?: the grasshopper on a leaf: PLANT · the mushroom log: PLANT · the red... |
| 11 | 0:38.8 | MED | cold | MEDIUM: GLITCH beams; his header row lights: RULE 1 · GREEN = PLANT (a small ? on it from its first frame): Easy! Green things are plants. Basil is... |
| 12 | 0:47.1 | TWO | cold | TWO-SHOT (COUNTER-EXAMPLE): Momo turns to GLITCH at once; an inset: Basil running off with her biscuit (CRUNCH! HUH?!): Wait! Basil is green, but h... |
| 13 | 0:53.9 | CU | cold | CLOSE-UP (NEW IDEA): Pip, pointing; GLITCH's RULE 1 gets the big orange ?: So colour isn't the clue. Let's compare: what's the same, and what's dif... |
| 14 | 0:59.3 | CU | cold | CLOSE-UP: Basil climbs out of the pot (PLOP!): And get me out of this pot! We have until four o'clock! |
| 15 | 1:03.6 | CARD | title | CARD: THE NATURE TRAIL MIX-UP! stamped on a trail sign; the TheOneApp, Adventure card (EP2, SEASON 1) |
| 16 | 1:07.2 | CARD | clk1 | CARD: the clock card 9:00 A.M. · TRAIL WALK AT 4:00 P.M. (TICK!) |
| 17 | 1:09.4 | WIDE | a1 | WIDE (WALK): the trio walk onto the nature trail at 9:00 (the cut-out puppet walk; feet planted, steps out of phase) |
| 18 | 1:12.1 | MED | a1 | MEDIUM: GLITCH points; header RULE 2 · ONE THING THE SAME = SAME GROUP (small print: Look. Do not pick.): But I did compare! The grasshopper and th... |
| 19 | 1:19.4 | INS | a1 | INSERT (COUNTER-EXAMPLE): Basil drinks from his bottle under the rain tree (GLUG!); the orange ? on RULE 2: I need water, and so does the rain tree... |
| 20 | 1:23.7 | INS | a1 | INSERT (NEW IDEA): the grasshopper on its leaf, red trace on the legs: So look for what's different too. The grasshopper has legs. The leaf doesn't! |
| 21 | 1:29.7 | INS | a1 | INSERT: the red-leaf plant; its NOT A PLANT sign gets the big orange ? (RULE 1 again): And this plant has red leaves. It's still a plant! |
| 22 | 1:33.8 | WIDE | pick1 | WIDE: the pick board slides in (DING!): Let's help GLITCH. Pick one! How do scientists sort living things? (the question on screen from 'How') |
| 23 | 1:39.4 | MED | pick1 | MEDIUM: card 1, GLITCH's icon (the orange ? already on it): One: by colour! |
| 24 | 1:41.5 | MED | pick1 | MEDIUM: card 2, Basil's icon; Basil poses: Two: by how cool they look! |
| 25 | 1:43.5 | MED | pick1 | MEDIUM: card 3, Pip's icon: Three: compare them. Find what is the same and what is different. |
| 26 | 1:48.4 | WIDE | pick1 | WIDE: the three cards; Show me one, two or three fingers! (the YOU hand counts) |
| 27 | 1:50.9 | CARD | lock1 | CARD: the lock-in (6.5 s ring, ticking; music down to 10%; LOCKED IN!) |
| 28 | 1:58.4 | CARD | pp1 | CARD: PAUSE & PREDICT: Let's check! Think about this first. |
| 29 | 2:02.0 | INS | pp1 | INSERT: the 4-s Think! (the question stays on screen): a green grasshopper sits on a green plant. Same group, or different groups? |
| 30 | 2:11.3 | INS | pp1 | INSERT: the two-column board SAME / DIFFERENT; SAME fills (TAP!) (Pip: Same: they are both green, and they are both living things.) |
| 31 | 2:15.2 | INS | pp1 | INSERT: DIFFERENT fills; the grasshopper hops to the next leaf (BOING!) (Momo: Different: the grasshopper has a head, a body and legs. Off it hops!) |
| 32 | 2:20.2 | INS | pp1 | INSERT: DIFFERENT fills; red trace on the leaves, stem and roots (a cut-away of the pot) (Basil: And the plant has leaves, a stem and roots. It sta... |
| 33 | 2:24.7 | INS | pp1 | INSERT: card 3 glows; score bar: YOU and Pip +1 (DING!); RULES 1 and 2 crossed out, the right idea in green: Card three! Same colour, but very diff... |
| 34 | 2:30.6 | CU | pp1 | CLOSE-UP: GLITCH, oops pose, screen ?: Oh! So one thing the same is not enough? |
| 35 | 2:35.1 | INS | pp1 | INSERT: the word card COMPARING, Pip beside it: Looking for what is the same and what is different is called comparing. |
| 36 | 2:39.5 | CARD | pp1 | CARD: the word card CLASSIFICATION (SHING!) (Heart: The grouping of living things based on their similarities and differences is called classificat... |
| 37 | 2:46.2 | CU | pp1 | CLOSE-UP: GLITCH, head tilted: But why group them at all? |
| 38 | 2:48.7 | INS | pp1 | INSERT: Pip flips his notebook; pages flap everywhere (FLAP FLAP!): Let me check my list! Three hundred drawings, and I can't find a single one. |
| 39 | 2:54.2 | MED | pp1 | MEDIUM: Momo stacks Pip's drawings into neat piles: Scientists have millions. Grouping them lets them study one group at a time. |
| 40 | 2:59.6 | WIDE | pp1 | WIDE: four big crates slide in, one by one, each with a ?: PLANTS · ANIMALS · FUNGI · BACTERIA (THUNK! x4) (Heart: Living things can be classified ... |
| 41 | 3:06.4 | CU | pp1 | CLOSE-UP: Basil, chest out, then a blank face; rimshot (BA-DUM TSS!): Fungi? Bacteria? Leave it to the expert. ...What are those? |
| 42 | 3:12.6 | INS | pp1 | INSERT: the PLANTS and ANIMALS crates open (Heart: We'll meet them today. First, plants and animals.) |
| 43 | 3:16.4 | WIDE | pp1 | WIDE (MUSIC ONLY): Pip and Momo drop picture cards into the crates: hibiscus, rain tree, grass -> PLANTS; cat, grasshopper, bird -> ANIMALS; GLITCH... |
| 44 | 3:19.3 | INS | pp1 | INSERT (MUSIC ONLY): Basil peels off his PLANT sign (RIIIP!) and swaps it for ANIMAL |
| 45 | 3:21.8 | INS | pp1 | INSERT (MUSIC ONLY): Basil holds up the mushroom card, frowns, and sets it aside; GLITCH copies him, a beat behind |
| 46 | 3:24.3 | TWO | pp1 | TWO-SHOT: Momo and Pip at the crates: So plants and animals. What's the same? |
| 47 | 3:28.0 | INS | pp1 | INSERT: the SAME column: EP1's checklist icons (Pip: Both are living. Both need water, food and air. Both grow, respond and reproduce.) |
| 48 | 3:35.3 | CU | pp1 | CLOSE-UP: Basil wiggles all four legs (WIGGLE!): Different! Animals usually have a head, a body and limbs. Like me. |
| 49 | 3:41.1 | INS | pp1 | INSERT: the hibiscus, red trace on leaves, stem and roots (Momo: And plants usually have leaves, stems and roots. Like the hibiscus.) |
| 50 | 3:46.3 | INS | pp1 | INSERT: sunlight on the hibiscus leaves; a small food-star icon (TWINKLE!) (Heart: And plants are able to make their own food when there is light.) |
| 51 | 3:50.2 | MED | pp1 | MEDIUM: GLITCH, curious: Show me how you know. |
| 52 | 3:52.4 | TWO | pp1 | TWO-SHOT: Pip shows the SAME / DIFFERENT board: We compared. Same AND different. Not just the colour. |
| 53 | 3:57.4 | CU | pp1 | CLOSE-UP: GLITCH's screen flickers (BZZT!, 2.5 flashes a second): Updating! Lesson stored! |
| 54 | 4:01.6 | CARD | pp1 | CARD (full frame): P3 LOG · ENTRY 4 · LESSON: COMPARE WHAT IS THE SAME AND WHAT IS DIFFERENT, NOT JUST THE COLOUR · BEATEN BY: COMPARE SAME AND DIF... |
| 55 | 4:07.9 | WIDE | pp1 | WIDE (B-PLOT cutaway): Uncle Lim at the stone table; four kopi cups in a row, all the same: Eh, which one is my kopi? |
| 56 | 4:10.9 | INS | pp1 | INSERT (B-PLOT): Uncle Lim sniffs each cup (SNIFF SNIFF): Same cup, same colour, same smell. Aiyoh. |
| 57 | 4:15.2 | TWO | pp1 | TWO-SHOT: Momo and Pip look round: Wait. Where's the mushroom log? It was by the pond. |
| 58 | 4:20.2 | MED | pp1 | MEDIUM: GLITCH, proud, points off: I took it somewhere sunny! |
| 59 | 4:22.7 | CU | pp1 | CLOSE-UP: Basil, worried (GULP!): Sunny? Uh oh. |
| 60 | 4:25.6 | CARD | clk2 | CARD: the clock card 12:00 NOON · TRAIL WALK AT 4:00 P.M. (TICK! TICK!) |
| 61 | 4:27.8 | INS | brk1 | INSERT: the mushroom log on the hot path in full sun, the mushrooms drooping and dry; its sign PLANT · NEEDS SUN, with its orange ? (SIZZLE) |
| 62 | 4:29.6 | CU | brk1 | CLOSE-UP: Momo, worried: The mushrooms are drying up! |
| 63 | 4:31.9 | MED | brk1 | MEDIUM: GLITCH; header RULE 3 · IT GROWS FROM THE GROUND = PLANT (a small ? from its first frame): They grow out of the ground, so they're plants. ... |
| 64 | 4:37.8 | INS | brk1 | INSERT (COUNTER-EXAMPLE): an earthworm peeks out of the soil (WIGGLE!); the big orange ? on RULE 3: Earthworms live in the ground too. They're not ... |
| 65 | 4:41.2 | CU | brk1 | CLOSE-UP (NEW IDEA): Pip, thinking (leads into pick 2): Maybe the clue is food. Does the mushroom make its own food, like a plant? |
| 66 | 4:46.7 | WIDE | pick2 | WIDE: pick board (DING!): Pick two! Is the mushroom a plant? (the question on screen) |
| 67 | 4:50.2 | MED | pick2 | MEDIUM: card 1 (the orange ? already on it): One: yes, it grows from the ground! |
| 68 | 4:53.7 | MED | pick2 | MEDIUM: card 2; a tiny ant waves from under a mushroom cap: Two: no, it's an umbrella for ants! |
| 69 | 4:56.1 | MED | pick2 | MEDIUM: card 3: Three: check how it gets its food. Then decide. |
| 70 | 5:00.2 | WIDE | pick2 | WIDE: the three cards: One, two or three fingers! |
| 71 | 5:02.3 | CARD | lock2 | CARD: the lock-in (6.5 s ring, ticking; LOCKED IN!) |
| 72 | 5:10.0 | WIDE | a2 | WIDE (MUSIC ONLY, WALK): Pip and Basil carry the log back into the cool shade under the rain tree, the log between them; Momo walks behind with the... |
| 73 | 5:13.2 | INS | a2 | INSERT (MUSIC ONLY): in the shade, Momo sprinkles the log (SPRITZ!); the mushrooms lift a little; GLITCH holds a leaf over them like an umbrella |
| 74 | 5:16.3 | WIDE | a2 | WIDE: a sparkle rings the trio and GLITCH by the log (TWINKLE!): Want to see where a mushroom gets its food? Hold on tight! |
| 75 | 5:20.5 | MOVE | a2 | MOVE 1 (camera move 1 of 2): THE SHRINK: the camera dives with the trio and GLITCH down the mushroom's stalk into the log below (Sparkle Warp, warm... |
| 76 | 5:22.1 | WIDE | ride1 | WIDE (the ride): a world of soft brown wood; white threads run through it everywhere: We're inside the log, under the mushroom! |
| 77 | 5:25.0 | INS | ride1 | INSERT: the threads, spreading through the wood like string; Momo beside them: What are all these white threads? |
| 78 | 5:27.3 | INS | ride1 | INSERT: a red trace from the threads up to the mushroom overhead (Heart: They are part of the mushroom. It grows on the log, and gets its food from... |
| 79 | 5:32.4 | CU | ride1 | CLOSE-UP: Basil, pointing up into the dark: No leaves. No light down here. So it doesn't make its own food! |
| 80 | 5:37.4 | WIDE | ride1 | WIDE: the floor of soft wood gives way under them (CRRRUMBLE!) |
| 81 | 5:38.8 | CU | ride1 | CLOSE-UP: Momo, surprised: The floor is crumbling! |
| 82 | 5:40.9 | INS | ride1 | INSERT: crumbs of wood fall away round the threads: The mushroom is breaking the log down. That's why the wood is so crumbly! |
| 83 | 5:46.0 | WIDE | ride1 | WIDE: they drop through into the soil under the log, onto a soft pile of dead leaves (WHUMP!) |
| 84 | 5:47.3 | WIDE | ride1 | WIDE: a giant earthworm slides past like a train; they flatten against the soil wall (RUMBLE RUMBLE) |
| 85 | 5:49.2 | CU | ride1 | CLOSE-UP: Basil, nose to nose with the earthworm: Basil's earthworm! Now it's a giant! |
| 86 | 5:52.3 | INS | ride1 | INSERT: the earthworm munches through a dead leaf (MUNCH.) (Pip: It eats the dead leaves in the soil. It can't make its own food.) |
| 87 | 5:57.2 | CARD | ride1 | CARD: the word card ANIMALS: DEPEND ON OTHER LIVING THINGS FOR FOOD; Basil beside it: Like me! Animals are unable to make their own food. We depend... |
| 88 | 6:03.7 | INS | ride1 | POP! back (Sparkle Warp; not a camera move): the riders pop back out, full size, beside the log |
| 89 | 6:05.4 | CARD | pp2 | CARD: PAUSE & PREDICT: Let's check! Think about this first. |
| 90 | 6:08.9 | INS | pp2 | INSERT: a bean plant and a mushroom log go into a dark cupboard (Heart: A bean plant and a mushroom log, one week in a dark cupboard. Which one kee... |
| 91 | 6:14.6 | CARD | pp2 | CARD: the 4-s Think!: the cupboard door closes (the question stays on screen) |
| 92 | 6:18.9 | MED | pp2 | MEDIUM: Pip holds up the clipboard: Let me check my list! Our class tried it. Photos from a week later. |
| 93 | 6:25.0 | INS | pp2 | INSERT: the pale, thin bean seedling (EP1's): The bean plant is pale and weak. It had no light to make food. |
| 94 | 6:29.6 | INS | pp2 | INSERT: the log, new little mushrooms on it (POP! POP!) (Basil: The mushrooms are fine. More of them, even!) |
| 95 | 6:33.0 | INS | pp2 | INSERT: card 3 glows; score: YOU and Pip +1 (DING!): Card three! Plants make their own food when there is light. Mushrooms do not. |
| 96 | 6:39.0 | INS | pp2 | INSERT: a mushroom cap on white paper; a caption NEXT MORNING; a ring of fine brown dust (Momo: And mushrooms make spores. Look! Brown dust, from u... |
| 97 | 6:44.5 | INS | pp2 | INSERT: the FUNGI crate's ? flips to a mushroom icon (SHING!) (Heart: They reproduce by spores and do not make their own food. So scientists made a... |
| 98 | 6:51.4 | CU | pp2 | CLOSE-UP: Basil, finger guns: Fungi. Sounds like "fun guy". Leave it to the expert! |
| 99 | 6:56.1 | CU | pp2 | CLOSE-UP: Basil, side-eye (Heart: Basil has waited all week to say that.); rimshot (BA-DUM TSS!) |
| 100 | 6:59.7 | MED | pp2 | MEDIUM: GLITCH moves the mushroom card into the FUNGI crate (PLONK!); RULE 3 crossed out: So the mushroom is not a plant. It's a fungus! |
| 101 | 7:04.4 | MED | pp2 | MEDIUM (B-PLOT): Uncle Lim sips from each kopi cup in turn (SLURP!): This one also sweet. That one also sweet. |
| 102 | 7:09.3 | CU | pp2 | MEDIUM (B-PLOT): Uncle Lim scratches his head: All got sugar! How to know? |
| 103 | 7:13.0 | CU | pp2 | CLOSE-UP: GLITCH: Show me the data. |
| 104 | 7:14.9 | INS | pp2 | INSERT: the two photos side by side: Bean in the dark: pale and weak. Mushroom in the dark: still growing. |
| 105 | 7:19.7 | CU | pp2 | CLOSE-UP: GLITCH's screen (BZZT!): Updating! Lesson stored! |
| 106 | 7:23.9 | CARD | pp2 | CARD (full frame): P3 LOG · ENTRY 5 · LESSON: PLANTS MAKE THEIR OWN FOOD WHEN THERE IS LIGHT · ANIMALS AND FUNGI DO NOT · BEATEN BY: ASK HOW IT GET... |
| 107 | 7:30.7 | MED | pp2 | MEDIUM: GLITCH beside three full crates: Plants, animals, fungi. Three full crates! |
| 108 | 7:35.4 | MED | pp2 | WIDE: GLITCH zips off with the map after his line (ZOOM!): I'll finish the map myself. Helping: one hundred percent! |
| 109 | 7:40.7 | TWO | pp2 | TWO-SHOT: Pip and Momo reach after him: GLITCH, wait! There's a fourth crate! |
| 110 | 7:44.1 | WIDE | pp2 | WIDE (RUN): Pip and Momo run after GLITCH along the trail (the cut-out puppet walk at 1.6x: cycle and travel sped up together, feet planted) |
| 111 | 7:45.7 | CARD | clk3 | CARD: the clock card 2:30 P.M. · TRAIL WALK AT 4:00 P.M. (TICK! TICK! TICK!) |
| 112 | 7:48.0 | INS | brk2 | INSERT: GLITCH tears the BACTERIA box off the trail map (RIIIP!); a sign on the soil bed: NOTHING LIVING HERE (its orange ? from its first frame) |
| 113 | 7:49.8 | CU | brk2 | CLOSE-UP: GLITCH; header RULE 4 · IF I CANNOT SEE IT, IT IS NOT THERE (a small ? from its first frame): Nobody can see a bacterium. If I can't see ... |
| 114 | 7:55.4 | TWO | brk2 | TWO-SHOT (COUNTER-EXAMPLE): Pip and GLITCH; an inset: Pip washing his paws at the sink, bubbles (SCRUB SCRUB!); the big orange ? on RULE 4: I can't... |
| 115 | 8:00.4 | CU | brk2 | CLOSE-UP (NEW IDEA): Momo (leads into pick 3): Maybe some living things are too tiny to see. We need to look closer! |
| 116 | 8:05.5 | WIDE | pick3 | WIDE: pick board; an inset of a scoop of brown soil (DING!): Pick three! Is anything living in this scoop of soil? |
| 117 | 8:09.7 | MED | pick3 | MEDIUM: card 1 (the orange ? already on it): One: no, it's just dirt! |
| 118 | 8:12.4 | MED | pick3 | MEDIUM: card 2; Basil on the scoop, waving: Two: only me. I'm standing on it. |
| 119 | 8:15.6 | MED | pick3 | MEDIUM: card 3: Three: yes. Maybe living things too tiny to see. |
| 120 | 8:19.7 | WIDE | pick3 | WIDE: the three cards: One, two or three fingers! |
| 121 | 8:21.8 | CARD | lock3 | CARD: the lock-in (6.5 s ring, ticking; LOCKED IN!) |
| 122 | 8:29.3 | WIDE | a3 | WIDE (MEDIUM in the script; opens the scene): Basil grins at Heart's sparkle round the scoop: Leave it to the expert. Let's look up close! |
| 123 | 8:32.8 | MOVE | a3 | MOVE 2 (camera move 2 of 2): THE SHRINK into the scoop of soil, smaller and smaller (Sparkle Warp; WHOOSH!) |
| 124 | 8:34.4 | WIDE | ride2 | WIDE (the ride): soil grains like boulders; scale tags AS SMALL AS AN ANT -> AS SMALL AS A GRAIN OF SAND -> SMALLER STILL |
| 125 | 8:36.1 | INS | ride2 | INSERT: a pale root threads down between soil grains like a rope: A root! That's a plant. |
| 126 | 8:39.3 | INS | ride2 | INSERT: white threads wind between the grains: And the mushroom's white threads. Fungi! |
| 127 | 8:42.7 | WIDE | ride2 | WIDE: water from Momo's sprinkling trickles down between the grains towards them (DRIP... GLUG GLUG) |
| 128 | 8:44.2 | CU | ride2 | CLOSE-UP: Basil grabs Pip's paw: Water's coming! Hold on! |
| 129 | 8:46.8 | WIDE | ride2 | WIDE: the trickle sweeps them down into a tiny pool between the grains (WHOOSH-SPLASH!) |
| 130 | 8:48.1 | WIDE | ride2 | WIDE: rods, little spheres and spirals all round them; no faces, no legs: Look! The water is full of tiny things! |
| 131 | 8:51.8 | INS | ride2 | INSERT: red trace on a rod, a sphere and a spiral; labels ROD · SPHERE · SPIRAL (Heart: Bacteria are tiny living things, and they come in different... |
| 132 | 8:57.0 | CU | ride2 | CLOSE-UP: Basil, delighted: Rods, balls and spirals. Like pasta! |
| 133 | 9:00.6 | CU | ride2 | CLOSE-UP: Momo eyes the spirals, then shakes her head: Snack break? ...No. Not these. |
| 134 | 9:04.9 | MED | ride2 | MEDIUM: GLITCH, surprised, spinning round: They were here all the time. I just couldn't see them! |
| 135 | 9:09.5 | WIDE | ride2 | WIDE: a cut-away of the scoop: the root, the earthworm's tunnel, the white threads, the bacteria, each with its crate's tag: Plants, animals, fungi... |
| 136 | 9:15.1 | INS | ride2 | POP! back (Sparkle Warp; not a camera move): they pop back, full size, beside the soil bed |
| 137 | 9:16.8 | CARD | pp3 | CARD: PAUSE & PREDICT: Let's check! Think about this first. |
| 138 | 9:20.4 | INS | pp3 | INSERT: the 4-s Think!: the scoop of soil beside a magnifier, a ruler and a microscope (the question stays on screen) |
| 139 | 9:29.1 | MED | pp3 | MEDIUM: Pip at the kindergarten's microscope; an adult's hands set the slide (small print: Microscopes and soil: with an adult. Wash your hands aft... |
| 140 | 9:34.1 | INS | pp3 | INSERT: the microscope view: tiny rods and spirals: There they are! The same rods and spirals! |
| 141 | 9:37.9 | CARD | pp3 | CARD: the word card MICROSCOPE; Pip beside it: A microscope allows us to see very small things. |
| 142 | 9:41.6 | INS | pp3 | INSERT: the BACTERIA crate's ? flips to a rod-sphere-spiral icon (SHING!); score: YOU and Momo +1 (Momo: As microscopes got more powerful, scientis... |
| 143 | 9:48.5 | TWO | pp3 | TWO-SHOT: Pip and Momo at the four crates: So we sort by what we can observe. With our eyes, or with a microscope. |
| 144 | 9:53.9 | CARD | pp3 | CARD: the word card OBSERVABLE CHARACTERISTICS (Heart: Living things can be classified based on common observable characteristics.) |
| 145 | 9:59.2 | CU | pp3 | CLOSE-UP: GLITCH, his screen-eyes zoom like a camera (ZZZIP!): Observable! I can observe. Helping: one hundred percent! |
| 146 | 10:05.1 | WIDE | pp3 | WIDE (MUSIC ONLY): the four crates fill: hibiscus, grass -> PLANTS; grasshopper, earthworm, cat -> ANIMALS; mushroom -> FUNGI; the microscope photo... |
| 147 | 10:08.2 | INS | pp3 | INSERT (MUSIC ONLY): GLITCH tapes the BACTERIA box back on the map (TAP!) and tears down NOTHING LIVING HERE (RIIIP!) |
| 148 | 10:12.0 | CU | pp3 | CLOSE-UP: GLITCH's screen (BZZT!): Updating! Lesson stored! |
| 149 | 10:16.3 | CARD | pp3 | CARD (full frame): P3 LOG · ENTRY 6 · LESSON: SOME LIVING THINGS ARE TOO TINY TO SEE · FOUR MAIN GROUPS: PLANTS, ANIMALS, FUNGI, BACTERIA · BEATEN ... |
| 150 | 10:22.6 | INS | pp3 | INSERT (B-PLOT): Uncle Lim peers at the four cups through his reading glasses, nose almost touching: Look closer, Lim. Look closer. |
| 151 | 10:26.5 | CARD | clk4 | CARD: the clock card 3:50 P.M. · TRAIL WALK AT 4:00 P.M. (TICK!) |
| 152 | 10:28.6 | WIDE | clk4 | WIDE: families gather at the trail start; Grandpa Chinchilla waves from the crowd (CHATTER CHATTER) |
| 153 | 10:30.4 | MED | clk4 | MEDIUM: GLITCH holds a blank sign by a damp wall; a soft green patch on it: One sign left! The green fuzz on the wet wall. What is it? |
| 154 | 10:37.1 | INS | clk4 | INSERT: Uncle Lim's mop bucket upside down on part of the patch: Hold on. Uncle Lim's bucket was here all week. |
| 155 | 10:41.6 | WIDE | pick4 | WIDE: the trio turn to camera: You pick! (DING!): Pick four! This time, you decide. Which group does the green fuzz belong to? |
| 156 | 10:47.8 | WIDE | pick4 | WIDE: cards 1-3, each with an icon: One: fungi. Two: animals. Three: plants. |
| 157 | 10:52.6 | MED | pick4 | MEDIUM: the trio to the viewer; the YOU hand counts: One, two or three fingers! |
| 158 | 10:54.7 | CARD | lock4 | CARD: the lock-in (6.5 s ring, ticking; LOCKED IN!) |
| 159 | 11:02.2 | INS | clim | INSERT (MEDIUM in the script; opens the scene): Pip with the big checklist: COMPARE · HOW IT GETS ITS FOOD · LOOK CLOSER: Let me check my list! Com... |
| 160 | 11:08.9 | INS | clim | INSERT: the mushroom beside the fuzz; a ✗ for FUNGI (Momo: Compare. Like the mushroom? No cap, no white threads.) |
| 161 | 11:13.9 | INS | clim | INSERT: Basil waves beside the fuzz; the fuzz does nothing; a ✗ for ANIMALS (CRICKET CHIRP) (Basil: Like an animal? No head, no body, no legs.) |
| 162 | 11:18.4 | TWO | clim | TWO-SHOT: Basil and Momo lift the bucket (CLUNK!): Now the food clue. Lift the bucket! |
| 163 | 11:21.6 | INS | clim | INSERT: a pale yellow square on the green patch (Momo: Under the bucket it's pale. Out in the light it's green!) |
| 164 | 11:25.7 | CU | clim | CLOSE-UP: Pip, pointing; a ✓: No light, no food. It makes its own food when there is light! |
| 165 | 11:30.5 | INS | clim | INSERT: the microscope view: tiny leaves on thin stems; a ✓ (Momo: And up close, a microscope shows tiny green leaves, packed together.) |
| 166 | 11:35.0 | CARD | clim | CARD: the word card MOSS · PLANT; score: YOU +1 (DING!): Card three! It is moss. Moss is a plant. |
| 167 | 11:39.4 | MED | clim | MEDIUM: GLITCH counts the three methods, ✓ ✓ ✓: Compare. Ask how it gets its food. Look closer! |
| 168 | 11:44.6 | INS | clim | INSERT (MUSIC ONLY): GLITCH hangs the last sign, MOSS · PLANT; the map prints with four boxes (WHIRR!) |
| 169 | 11:47.3 | WIDE | clim | WIDE (MUSIC ONLY, WALK): Pip walks along the families handing out maps (the cut-out puppet walk; feet planted) |
| 170 | 11:49.7 | INS | clim | INSERT (MUSIC ONLY): Grandpa Chinchilla taps the FUNGI box on the map and gives a thumbs-up |
| 171 | 11:51.7 | MED | clim | MEDIUM (B-PLOT): Uncle Lim holds up his cup, a tiny chip on the rim; a happy sip (SLURP! AHH!): Ah! Mine got a chip here. Same same, but different! |
| 172 | 11:58.4 | CU | clim | CLOSE-UP: Pip hugs his notebook, now in four tabs: Millions of living things. Four main groups. Now I can sort them all! |
| 173 | 12:04.5 | TWO | clim | TWO-SHOT: Momo sticks an ANIMAL sign on Basil (SLAP!): And Basil is an animal. Not a plant! |
| 174 | 12:08.2 | CU | clim | CLOSE-UP: Basil, chest out (SHING!): Finally. Leave it to the expert! |
| 175 | 12:11.1 | INS | mission | INSERT: the stamp on the trail map: MISSION COMPLETE! WE WON WITH: COMPARE SAME AND DIFFERENT · ASK HOW IT GETS ITS FOOD · LOOK CLOSER (THUNK!) |
| 176 | 12:15.8 | MED | mission | MEDIUM: Pip, cheer: Living things can be classified into four main groups: plants, animals, fungi and bacteria! |
| 177 | 12:22.4 | WIDE | mission | WIDE: the trio cheer; GLITCH hops: Science wins again! |
| 178 | 12:24.4 | WIDE | mission | WIDE: Adventure complete! (the trail in the sun, the families with their maps; the trio wave) |
| 179 | 12:26.3 | CARD | mission | CARD: Learn it for your exam: TheOneApp, Explained · P3 EP4 (Part 1) |
| 180 | 12:29.7 | INS | mission | INSERT (teaser): GLITCH carries a bird's nest fern into the dark mushroom shed; an orange ? pops on its FUNGI sign at once (Next time: a fern with ... |
| 181 | 12:36.5 | WIDE | sub | WIDE: like and subscribe: Pip boops LIKE, Momo rings the bell, Basil pushes SUBSCRIBE (confetti) |
| 182 | 12:43.7 | INS | blooper | INSERT (blooper): GLITCH presses PRINT (WHIRR!): Printing the maps! Three hundred copies! |
| 183 | 12:48.1 | INS | blooper | INSERT: map after map comes out: every one is Basil's face (CHUNK-CHUNK-CHUNK) |
| 184 | 12:50.2 | CU | blooper | CLOSE-UP: Basil, proud: Best map ever. (rimshot) |
| 185 | 12:52.7 | WIDE | sting | WIDE: GLITCH alone at his little charging dock at dusk; log cards 4, 5 and 6 glow in turn |
| 186 | 12:55.1 | CU | sting | CLOSE-UP: GLITCH, happy, at dusk: New knowledge acquired. (cut to black) |
