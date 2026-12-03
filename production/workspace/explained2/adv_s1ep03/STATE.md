# TheOneApp, ADVENTURE S1 EP3 "The Garden Show Shuffle": THE FULL EPISODE. STATE (2 Dec 2026)
The teacher, 2 Dec 2026: build EP2 and EP3 in full as previews; the full script v1 (vault `Plans/videos/Adventure/s1_ep03_script.md`),
line for line, with the review note (every wrong sign carries an orange ? from its first frame) and the new counter-example rule (every
wrong idea answered within about 5 s by a buddy's everyday counter-example, then another buddy's new idea; the wrong rule gets its big
orange ? at once). **Built: the whole episode, 12:57.0 (777.0 s), 1920x1080 at 60 fps**, P3 Chapter 2, the plants part (flowering and
non-flowering plants, seeds in fruits, spores in spore bags, plant parts and "usually"; book pp. 21-22), Season 1 (P3).
**NOT uploaded; nothing on YouTube, in TheOneApp, on the website or in the vault changed.** Built on S1 EP2's code (`adv_s1ep02/`), which
is built on EP1's (`adv_s1ep01/`, untouched).


## v2 (3 Dec 2026): the teacher's fixes after the previews. CURRENT BUILD
- **Ambience made in code** (`../kit/synth_sfx.py`, `SFX_DIR=/dev/shm/advsfx node song.js 1`; see adv_s1ep02/STATE.md v2): wind, sparse
  bird chirps, a distant playground murmur, the chime, sparkle, chuckle and pant, at the library's gains under the dialogue.
- **Walking buddies bigger** (`walkCam`): mont1 (the carry out of the dark shed), run1, mont4 (the carry to the FLOWERING bed): walkers
  460-480 px tall, the carried plants scaled with them; planted feet, phases apart.
- **The judges** (`judgesP`, e3art.js): friendly faces (eyes, rosy cheeks, a smile), each blinks now and then and gives a small nod;
  plain residents in sun hats with clipboards, no logos or uniforms.
- **Inserts on a soft blurred garden** (`insP` / `gardenBack`, advbase.js): every insert sits on the garden set, blurred, seen through its
  own tint; each tint picks its own framing (place and zoom) of the garden, so the cuts between inserts still change the picture (every
  cut measured > 35 % before and after the render). The NON-FLOWERING PLANTS word card stays plain (`plain: 1`); the blooper's FLOP and
  ride 1's close-ups keep their own backdrops.
- Basil moved in from the edge in the chilli-parts insert (his bubble was cut by the frame for one sample).
- The whole episode re-rendered (most inserts changed); mux limiter attack 0.1 ms.
- **Checks (v2)**: ffprobe 1920x1080, 60/1, 46621 frames, 777.02 s; **-16.0 LUFS, true peak -3.8 dBTP, 0 decode errors**; 306 cues all
  valid, mix without NaN or a silent 5-s window; `shot_rules` census and video **ALL RULES PASS** (0 cuts in lines, 0 crops, longest shot
  9.68 s, 2 moves); `hold_check` longest 9.75 s, 0 over 10 s; `camera_motion_check` PASS; `face_cover_scan` no face covered;
  counter-example check PASS (6 wrong ideas, each answered 0.42-0.47 s after the wrong line). Stills every 1 s of the whole video looked
  at. Output `adventure_s1ep03_v2.mp4` + `adventure_s1ep03_v2_preview720.mp4` (session scratchpad). Not uploaded.

## STAND-INS (say so to the teacher)
- **GLITCH v0.3 is a CODE STAND-IN** (as EP1 and EP2), and **every frame he is in carries the corner tag "GLITCH v0.3: stand-in until
  the paintings arrive"**.
- **The walking buddies are the cut-out PUPPET RIG, version B** (`../characters/adventure_puppet/puppet_rig.py`, the same cycles as EP2 in
  `/dev/shm/advwalk`): planted feet (the body moves at the cycle's own speed), each buddy at its own phase. **Walk shots are shots of their
  own**: mont1 (Momo and Basil carry Fernando out of the fungi shed), run1 (Basil and Momo run after GLITCH), mont4 (the carry to the
  judges' table, walking left). The style changes only on a cut.
- **Uncle Lim** is the teacher's painted Lim and **still wears his bike helmet** (no plain-head painting; flag, as EP1).
- **Fernando the fern, the chilli plant, the papaya, the cactus, the grass tray, the water clover and hyacinth, the judges, the show beds,
  the rosettes, the fungi shed, the spore-bag and chilli-flower ride worlds** are code art (`e3art.js`); the judges are plain code figures
  in sun hats (no faces). Momo's "giant green hat" is Fernando's fronds drawn over her head (never her face), without the pot.
- **Ambience samples are missing on this machine** (`../../sau/sfx` is absent): song.js leaves birds, kids, wind, chime, sparkle.wav,
  the laugh and the pant silent and says so. The sound cues avoid those samples (HAH-HAH! uses a synth boing, SQUEEZE a synth gloop).

## The look
- **Plain buddies**, the series voices (`make_voice.py` = EP1's recipe; eight aligner words added: non-flowering, Fernando, Fernando's,
  chillies, hyacinth, papaya, needle-like, grass-cutter). 142 lines, all aligned but a108 and b02 (spread by word length).
- **Corner logo "TheOneApp, Adventure"**; the mock-epic title card, then the Adventure card (EP3, SEASON 1).
- **The two shrink rides are the only camera moves** (Sparkle Warp): MOVE 1 at 4:28.3 (under Fernando's leaf, into a spore bag),
  MOVE 2 at 7:49.0 (into the tiny white chilli flower; the flower becomes a chilli round them, the seeds form). The two POP! backs are not
  moves (POP! 1 bursts out from Fernando, clear of every face).
- **Comic sound-words in the air**: CREAK!, SQUEEZE!, BLIP!, BOING!, WHOOSH!, HUH?!, GULP!, TICK!, DING!, HUP!, SQUEAK!, TWINKLE!, MWAH!,
  SHING!, STOMP STOMP, SPARKLE!, BZZT!, FLAP FLAP., DUN DUN DUNNN, FLIP!, BOOP., CRACK... POP! POP! POP!, WHEEEE!, FLUMP!, SNIFF!, LA LA LA,
  ZOOM!, DASH!, SCRAPE!, HAH-HAH!, PUCKER!, FLOMP!, CREEEAK!, PHEW!, ACHOO!, CHOP!, NOM!, THUNK!, SWISH!, POKE! OUCH!, FWOOMP!, BEEP-BEEP!,
  TAP TAP!, CLAP CLAP, YOU PICK!, WHIRRR!, TA-DA!, CLINK!, PAT PAT, FLOP, BA-DUM TSS!, and the rides' POP!s.
- **GLITCH's BZZT! flicker: 2.5 flashes a second** (EP1's `g3Flick`), under 3 a second.
- **The counter-example rule** (`advbase.js`, as EP2): each GLITCH rule shows a small orange ? from its first frame, the big ? from the
  counter line's start + 1 s, then a red X and the right idea in green when it is beaten. The wrong signs in the world (the opening
  reveal's NON-FLOWERING signs, the ROCKS AND DECORATIONS sign on the cactus, the wrong pick cards) carry their ? from frame 0. RULE 1 SPORES = FUNGUS (c07 -> counter c08), Basil's worry NOT A REAL PLANT? (c10 -> c11),
  RULE 2 NO FLOWERS = NO NEW PLANTS (b01 -> b02), RULE 3 NO FLOWERS TODAY = NON-FLOWERING (d01 -> d02), RULE 4 FRUITS ARE SWEET
  (a306 -> a307), RULE 5 NO LEAVES = NOT A PLANT (a325 -> a326).
- **Science checked against `P3-definitions` Ch 2 (rows 2.5-2.8, 2.25)**: flowering plants bear flowers and reproduce from seeds in their
  fruits; non-flowering plants do not bear flowers and reproduce from spores, often in spore bags (fern, moss, water clover); a fungus is
  not a plant; a fruit grows from a flower (the chilli, lemon, mango, papaya); plants USUALLY have leaves, stems and roots (the cactus has
  needle-like leaves and a green stem that makes food); grass is a flowering plant whose flowers are usually cut before we see them; a rice
  grain is a fruit with a seed inside. Safety small print on the chilli and cactus shots.
- **The decided Adventure ending**: MISSION COMPLETE! (WE WON WITH: CHECK MORE THAN ONE CLUE · LOOK UNDER THE LEAVES · ASK "CAN IT
  FLOWER?"), Basil's recap, "Science wins again!", the exam card (TheOneApp, Explained · P3 EP4 (Part 2)), the teaser (the penguin),
  the like-and-subscribe beat, the blooper, GLITCH's sting.

## Script v1: what the build changed
- **No wording changed**: every one of the 142 spoken lines matches the script table word for word (checked by script: 0 differences; the
  only script rows not spoken are the sound-effect rows, which are drawn as sound-words).
- **Timing:** the real times are the voices' (12:57.0 (777.0 s) against the script's ~12:30). Every line under 8 s (longest c07 7.21 s); the lock-in
  rings 6.5 s. Cold open 0:00, title 1:07.9, Act 1 1:11.5, Act break 1 3:33.3, Act 2 3:54.7, ride 1 4:30.2, Act break 2 6:42.7, Act 3
  7:02.1, ride 2 7:50.9, climax 10:23.4, MISSION COMPLETE 12:10.6, blooper 12:41.3, black 12:56.1.
- Staging for the rules: the scenes after the chilli ride (a3, a3b) open on a WIDE beside the chilli plant (the script says MED / CU);
  the climax checklist is an INS; Pip's "pick" line shows the question on the board.

## Files
`script.py`, `make_voice.py`, `build_tl.py`, `dump_cues.js`, `cue_check.py`, `counter_check.py`, `song.js` (EP2's memory-safe mix),
`sound_cues.js` (every sound on the picture's marks; synth sounds only), `advv3lib.js`, `advbase.js` (as EP2, plus: the rule tag keeps
clear of the score bar), `e2art.js` (EP2's props, reused: the moss patch, logs, signs), `e3art.js` (EP3's props and ride worlds),
`e3s1.js` (sets, cold open, title, Act 1), `e3s2.js` (Act break 1, Act 2, ride 1, PAUSE & PREDICT 2), `e3s3.js` (Act break 2, Act 3,
ride 2, PAUSE & PREDICT 3, the climax, the close), `e3fin.js` (the shot list + `advFinish`), `page.html`, `run_render.sh` / `finish.sh`.
`bg` -> `../p4ep03/bg`, `spr` -> `../p4ep02/spr`, `audio` -> `../p4ep03/audio`; `voice`, `out` -> `/dev/shm/adv_s1ep03/`; `walk` ->
`/dev/shm/advwalk` (made by `../adv_s1ep02/make_walk_cycles.py`).

## Rebuild
`mkdir -p /dev/shm/adv_s1ep03/{voice,out}` -> `/home/user/heart-tts/venv/bin/python make_voice.py` -> `python3 build_tl.py 1` ->
`node dump_cues.js` -> `python3 cue_check.py` -> `node song.js 1` -> `python3 counter_check.py` -> `node ../kit/bubble_layout.js . 1` ->
`node ../kit/shot_check.js . out/shot_census.json .1` -> `python3 ../qa/shot_rules.py . out/shot_census.json --basil-set basil_` ->
(from explained2/) `node qa/face_cover_scan.js adv_s1ep03 1 0-777.1` -> `./run_render.sh` (flock /tmp/explained_render.lock) ->
`/dev/shm/adv_s1ep03/adv_s1ep03.mp4`. All node commands with `NODE_PATH=$(npm root -g)`.

## Checks (2 Dec 2026)
Output: `/dev/shm/adv_s1ep03/adv_s1ep03.mp4` (RAM), copied to the session scratchpad as `adventure_s1ep03.mp4` (about 218 MB) and a 720p
preview `adventure_s1ep03_preview720.mp4` (CRF 27, `-tune animation`, capped at 320 kbit/s so it stays under 45 MB). Not committed.
- ffprobe `h264 1920,1080,60/1, 46621 frames` (777.02 s = 12:57.0); **-16.0 LUFS integrated, true peak -2.9 dBTP, 0 decode errors**.
- `cue_check`: 306 cues, 63 bed spans, every cue finite, every valued sound has its value; the mix has no NaN and no silent 5-s window.
- `shot_rules` on the census and on the video: **ALL RULES PASS**: 0 cuts inside lines, 0 cropped faces / bubbles / sound-words, longest
  declared shot 9.68 s, 2 moves, every cut changes > 35 % of the picture, GLITCH >= 60 px from every buddy, no frozen pose, Basil painted
  only, every scene opens on a WIDE / INS / CARD.
- `hold_check`: longest hold 9.75 s, **0 over 10 s**. `camera_motion_check`: **PASS** (1 measured "move" of 34 px at 3:06.8-3:11: GLITCH's
  BZZT! screen flicker close-up, not a camera move; 2 allowed), largest travel in a still shot 38 px.
- `face_cover_scan` (0-777.1 s): **no face covered**. Every line under 8 s (longest c07 7.21 s).
- **The counter-example check**: **PASS**, 6 wrong ideas, each answered 0.42-0.47 s after the wrong line ends (start to start: c07 -> c08
  7.63 s, c07 being a 7.2 s line whose wrong claim is its last sentence; c10 -> c11 3.98 s; b01 -> b02 5.32 s; d01 -> d02 4.25 s;
  a306 -> a307 4.20 s; a325 -> a326 5.01 s).
- **Looked at:** stills every 3 s and every 1 s before the render, and every 1 s of the rendered video (`/dev/shm/adv_s1ep03/vs/`).
  Fixed after looking: Momo's fern hat drawn with its pot (now the fronds only); the c11 chip over the moss sign and BUT WAIT!; the
  pink-tree inset over Momo's face; the empty CHILLI polaroid; the papaya too big for the Think! card; the lemon held invisibly (now a lemon
  slice and a LEMON label); the FLOWER -> FRUIT -> SEEDS card too small; the cactus flower cut by the frame; the judge cut by the frame;
  the MISSION COMPLETE box too short for its lines; the rule tag under the score bar; Basil, Pip and Momo too near the frame edge in six
  inserts; GLITCH too near Basil / Pip in the rides.
- **Fixed after the first render's checks**: two holds over 10 s (the SAME / DIFFERENT board now fills the frame for the DIFFERENT half;
  the grass-roots insert has its own blue backdrop) were re-rendered in full; then four weak cuts in ride 1 (GLITCH's dusted close-up on a
  pale spore haze, the SOME WEEKS LATER time-lapse at dusk, Basil's happy close-up on a light green backdrop with the baby fern) and one in
  the blooper (the FLOP on a yellow backdrop) were re-rendered as 5-s chunks and spliced in at their keyframes.
- Not done here (the main session's job): the Explained-Checklist, a thumbnail, the review page, the upload (none: preview only).

## Shots (181 staged shots; cuts only in the gaps between lines; 2 camera moves)
| # | Start | Kind | Scene | What |
|---|---|---|---|---|
| 1 | 0:00.0 | INS | cold | INSERT (0:00, the hook): the dark shed (CREAK!); Basil's bird's nest fern sits beside EP2's mushroom log; a sign on its pot FUNGI with its orange ?... |
| 2 | 0:01.5 | CU | cold | CLOSE-UP: Basil in the doorway, shocked: Fernando? What are you doing in the mushroom shed? |
| 3 | 0:04.9 | TWO | cold | TWO-SHOT: Momo and Pip behind him: Who's Fernando? |
| 4 | 0:06.7 | MED | cold | MEDIUM: Basil hugs the pot (SQUEEZE!; the hug pose is not painted: his painting beside the pot, leaning in): My bird's nest fern! He's in the Garde... |
| 5 | 0:12.3 | WIDE | cold | WIDE: the lawn by the void deck; two show beds, FLOWERING PLANTS and NON-FLOWERING PLANTS; a judges' table, rosettes (Heart: Good morning! The esta... |
| 6 | 0:18.7 | MED | cold | MEDIUM: GLITCH v0.3 pops up from behind a planter (BLIP!): And GLITCH set up the whole show. By himself. |
| 7 | 0:22.4 | CU | cold | CLOSE-UP: GLITCH, happy screen, a tiny hop: Every plant in the estate, sorted! Helping: one hundred percent! |
| 8 | 0:27.9 | WIDE | cold | WIDE (the reveal, WHOOSH): the chilli plant (red chillies) and the grass tray in the NON-FLOWERING bed; a NON-FLOWERING sign round the rain tree; t... |
| 9 | 0:29.8 | MED | cold | MEDIUM: GLITCH beams; his header row lights: RULE 1 · SPORES = FUNGUS (a small ? on it from its first frame): My log says fungi reproduce by spores... |
| 10 | 0:37.5 | TWO | cold | TWO-SHOT (COUNTER-EXAMPLE): Pip turns to GLITCH at once; an inset: Basil beside a fish picture, red trace on both sets of scales (HUH?!); the big o... |
| 11 | 0:42.7 | CU | cold | CLOSE-UP (NEW IDEA): Momo, pointing; GLITCH's RULE 1 gets the big orange ?: So check another clue. Does Fernando make his own food, like plants do? |
| 12 | 0:48.0 | CU | cold | CLOSE-UP: Basil, worried, hugging the pot (his painting beside it): But he never has flowers. What if he's not even a real plant? (his worry tag ca... |
| 13 | 0:52.1 | INS | cold | INSERT (COUNTER-EXAMPLE): EP2's moss patch, its MOSS · PLANT sign; the orange ? on Basil's worry: The moss on the wall had no flowers. And it's a p... |
| 14 | 0:56.7 | CU | cold | CLOSE-UP: Basil, his question (leads into the title): Then how does Fernando make new ferns? No flowers. No seeds. |
| 15 | 1:02.2 | CU | cold | CLOSE-UP: Pip, clipboard, gulp (GULP!): Let me check my list! Judging at five. We have eight hours. |
| 16 | 1:07.9 | CARD | title | CARD: THE GARDEN SHOW SHUFFLE! stamped on a show rosette; the TheOneApp, Adventure card (EP3, SEASON 1) |
| 17 | 1:11.5 | CARD | clk1 | CARD: the clock card 9:00 A.M. · JUDGING AT 5:00 P.M. (TICK!) |
| 18 | 1:13.7 | WIDE | pick1 | WIDE: the pick board slides in (DING!): Let's help GLITCH. Pick one! Is Fernando a plant or a fungus? |
| 19 | 1:19.4 | MED | pick1 | MEDIUM: card 1, GLITCH's icon (the orange ? already on it): One: a fungus. He has spores! |
| 20 | 1:23.3 | MED | pick1 | MEDIUM: card 2; Momo wears the fern like a hat for one beat (a fern drawn over her head, never over her face): Two: a giant green hat! |
| 21 | 1:25.6 | MED | pick1 | MEDIUM: card 3, Pip's icon: Three: a plant. Check more than one clue! |
| 22 | 1:29.5 | WIDE | pick1 | WIDE: the three cards; Show me one, two or three fingers! (the YOU hand counts) |
| 23 | 1:32.0 | CARD | lock1 | CARD: the lock-in (6.5 s ring, ticking; music down to 10%; LOCKED IN!) |
| 24 | 1:39.5 | WIDE | a1 | WIDE (MUSIC ONLY, WALK): the trio carry Fernando and the water clover pot out of the dark shed into the sun, the pots between their paws (the cut-o... |
| 25 | 1:43.1 | INS | a1 | INSERT (MUSIC ONLY): in the sun, Basil polishes Fernando's leaves with his elbow (SQUEAK!); GLITCH follows with a tiny watering can |
| 26 | 1:46.5 | CARD | pp1 | CARD: PAUSE & PREDICT: Let's check! Think about this first. |
| 27 | 1:50.0 | INS | pp1 | INSERT: the 4-s Think! (the fern and the mushroom side by side, the question on screen) |
| 28 | 1:59.1 | MED | pp1 | MEDIUM: Pip with the clipboard: Let me check my list! Clue one: leaves, stems and roots. |
| 29 | 2:04.0 | INS | pp1 | INSERT: the fern tipped gently from its pot (roots), red trace on leaves, stem, roots; beside it the mushroom, cap and stalk (Momo) |
| 30 | 2:09.9 | INS | pp1 | INSERT: sunlight on the fronds; a small food-star icon (TWINKLE!) (Basil: Clue two: food. Fernando makes his own food when there is light.) |
| 31 | 2:14.5 | INS | pp1 | INSERT: EP2's log and its white threads (Pip: The mushroom can't. It gets its food from the log.) |
| 32 | 2:18.7 | INS | pp1 | INSERT: card 3 glows; score bar: YOU and Pip +1 (DING!): Card three! Fernando is a plant. Spores alone don't make a fungus. |
| 33 | 2:24.5 | CU | pp1 | CLOSE-UP: GLITCH, oops pose, screen ?: Oh! So one clue is not enough? |
| 34 | 2:28.6 | CU | pp1 | CLOSE-UP: Basil kisses the pot (MWAH!): Fernando, you're a plant! A real one! |
| 35 | 2:31.8 | WIDE | pp1 | WIDE: the two show beds glow in turn (SHING! SHING!) (Heart: Plants can be classified into two groups: flowering plants and non-flowering plants.) |
| 36 | 2:37.6 | INS | pp1 | INSERT: the red hibiscus, red trace on the flower (Pip: Flowering plants bear flowers. Like the hibiscus.) |
| 37 | 2:42.0 | INS | pp1 | INSERT: EP1's sunflowers, tall in their pots (Momo: And my sunflowers from last week. Flowering!) |
| 38 | 2:45.9 | MED | pp1 | MEDIUM: Basil marches Fernando to the NON-FLOWERING bed (STOMP STOMP.): Fernando never has flowers. So he goes in the non-flowering bed! |
| 39 | 2:50.5 | WIDE | pp1 | WIDE: the two beds side by side (Heart: And he's still a plant. There are different types of plants.) |
| 40 | 2:54.4 | CU | pp1 | CLOSE-UP: Momo, cheer (EP1's word; SPARKLE!): Some with flowers, some without. Diversity! |
| 41 | 2:58.2 | MED | pp1 | MEDIUM: GLITCH, curious: Show me how you know. |
| 42 | 3:00.4 | TWO | pp1 | TWO-SHOT: Pip shows the clipboard, two ✓: We checked more than one clue. Leaves, stems and roots. And he makes his own food. |
| 43 | 3:06.7 | CU | pp1 | CLOSE-UP: GLITCH's screen flickers (BZZT!, 2.5 flashes a second): Updating! Lesson stored! |
| 44 | 3:10.9 | CARD | pp1 | CARD (full frame): P3 LOG · ENTRY 7 · LESSON: SPORES ALONE DO NOT MAKE A FUNGUS · A FERN MAKES ITS OWN FOOD, SO IT IS A PLANT · PLANTS ARE FLOWERIN... |
| 45 | 3:17.3 | WIDE | pp1 | WIDE (B-PLOT cutaway): Uncle Lim at his corridor papaya plant, one big green papaya; he fans it with a newspaper (FLAP FLAP.): Papaya, ripen faster... |
| 46 | 3:23.0 | MED | pp1 | MEDIUM (B-PLOT): Uncle Lim pats the papaya: Tasting table needs one ripe papaya. Please lah. |
| 47 | 3:28.3 | CU | pp1 | CLOSE-UP: Basil, worried, beside his fern: But Fernando has no flowers and no seeds. How does he make new ferns? |
| 48 | 3:33.3 | CARD | clk2 | CARD: the clock card 12:00 NOON · JUDGING AT 5:00 P.M. (TICK! TICK!) |
| 49 | 3:35.5 | CARD | brk1 | CARD (MOCK-EPIC, the one per episode): black bars slide in; a solemn spotlight on Fernando's pot; slow captions ONE FERN. NO FLOWERS. NO SEEDS. (DU... |
| 50 | 3:38.9 | MED | brk1 | MEDIUM: the bars snap away; GLITCH, sad for him; header RULE 2 · NO FLOWERS = NO NEW PLANTS (a small ? from its first frame): Then he can't make ne... |
| 51 | 3:44.3 | TWO | brk1 | TWO-SHOT (COUNTER-EXAMPLE): Momo, at once; an inset: EP2's spore print, the ring of brown dust; the big orange ? on RULE 2: The mushrooms had no fl... |
| 52 | 3:48.9 | CU | brk1 | CLOSE-UP (NEW IDEA): Pip (leads into pick 2): Maybe Fernando makes new ferns from spores too. Let's look under his leaves! |
| 53 | 3:54.7 | WIDE | pick2 | WIDE: pick board (DING!): Pick two! How does Fernando make new ferns? |
| 54 | 3:58.8 | MED | pick2 | MEDIUM: card 1 (the orange ? already on it): One: he can't. He's the last fern! |
| 55 | 4:02.9 | MED | pick2 | MEDIUM: card 2; a tiny shop with a FERNS sign: Two: from the fern shop! |
| 56 | 4:04.9 | MED | pick2 | MEDIUM: card 3: Three: from spores, in spore bags under his leaves. |
| 57 | 4:08.6 | WIDE | pick2 | WIDE: the three cards: One, two or three fingers! |
| 58 | 4:10.7 | CARD | lock2 | CARD: the lock-in (6.5 s ring, ticking; LOCKED IN!) |
| 59 | 4:18.2 | INS | a2 | INSERT: Basil turns one frond over with one claw (FLIP!): Leave it to the expert. Gently... |
| 60 | 4:21.4 | INS | a2 | INSERT: the underside of the frond: lines of brown bumps; red trace (Momo: Brown dots! Rows and rows of them!) |
| 61 | 4:25.0 | WIDE | a2 | WIDE: a sparkle rings the trio and GLITCH by Fernando (TWINKLE!): Want to see them up close? Hold on tight! |
| 62 | 4:28.3 | MOVE | a2 | MOVE 1 (camera move 1 of 2): THE SHRINK: the camera dives with them under Fernando's leaf; the brown bumps grow into big brown sacks (Sparkle Warp,... |
| 63 | 4:29.9 | WIDE | ride1 | WIDE (the ride): the trio stand among the brown sacks; one is see-through, packed with dots: Each brown bump is a bag. And it's full of tiny spores! |
| 64 | 4:34.7 | CU | ride1 | CLOSE-UP: Basil, arms out, guarding: Don't touch anything. These are Fernando's! |
| 65 | 4:38.1 | CU | ride1 | CLOSE-UP: GLITCH taps a sack (BOOP.): What, this? |
| 66 | 4:39.7 | CARD | ride1 | CARD: the word card NON-FLOWERING PLANTS · SPORE BAGS (Heart: Non-flowering plants do not bear flowers. They reproduce from spores that may be foun... |
| 67 | 4:46.3 | WIDE | ride1 | WIDE: the dry sacks split open, one after another (CRACK... POP! POP! POP!) |
| 68 | 4:47.8 | CU | ride1 | CLOSE-UP: Momo; brown spores pour round her like sand: Spore storm! |
| 69 | 4:49.2 | WIDE | ride1 | WIDE: the spores pile up; the trio and GLITCH slide off the leaf's edge on the stream of spores (WHEEEE!) |
| 70 | 4:50.8 | WIDE | ride1 | WIDE: they land on soft, damp soil; spores settle round them (FLUMP!) |
| 71 | 4:52.0 | CU | ride1 | CLOSE-UP: GLITCH, dusted brown: Where did the spores go? |
| 72 | 4:54.1 | INS | ride1 | INSERT: caption SOME WEEKS LATER (speeded up); time-lapse: on the damp soil, a tiny green fern unrolls its first leaf |
| 73 | 4:56.7 | INS | ride1 | INSERT: the tiny fern, red trace back to one spore (Heart: On damp ground, a spore can grow into a new fern.) |
| 74 | 5:00.4 | CU | ride1 | CLOSE-UP: Basil, happy tears (SNIFF!); RULE 2 is beaten: Fernando's babies! He's NOT the last fern! |
| 75 | 5:04.0 | WIDE | ride1 | WIDE: Momo gestures at the brown carpet of spores: And Fernando has thousands of spores. That's a lot of babies! |
| 76 | 5:08.5 | INS | ride1 | POP! back (Sparkle Warp; not a camera move): they pop back, full size, beside Fernando |
| 77 | 5:10.3 | CARD | pp2 | CARD: PAUSE & PREDICT: Let's check! Think about this first. |
| 78 | 5:13.8 | INS | pp2 | INSERT: the 4-s Think!: the water clover floating in the pond (the question stays on screen) |
| 79 | 5:23.3 | INS | pp2 | INSERT: the water clover's stalks; small brown cases near the base; red trace (Momo: Spores! It keeps them in little hard cases near the bottom of ... |
| 80 | 5:28.7 | INS | pp2 | INSERT: card 3 glows; score: YOU and Pip +1 (DING!): Card three! Non-flowering plants reproduce from spores. |
| 81 | 5:33.3 | INS | pp2 | INSERT: the water hyacinth beside the water clover (Pip: And the water hyacinth lives in the pond too. But look: purple flowers!) |
| 82 | 5:38.5 | INS | pp2 | INSERT: the SAME / DIFFERENT board (EP2's); SAME fills (Basil: Same: both are plants, both live in water, both make their own food.) |
| 83 | 5:43.1 | INS | pp2 | INSERT: DIFFERENT fills (Momo: Different: the hyacinth bears flowers. The water clover has none. It makes spores.) |
| 84 | 5:49.4 | MED | pp2 | MEDIUM: GLITCH between the two pots, pointing both ways: Two pond plants. One with flowers, one with spores. Different types! |
| 85 | 5:56.3 | MED | pp2 | MEDIUM: GLITCH points at the moss on the wall: And the moss from last week? No flowers. Spores? |
| 86 | 6:02.2 | INS | pp2 | INSERT: the moss, tiny brown spore cases on thin stalks (Pip: Yes! Moss is a non-flowering plant too.) |
| 87 | 6:06.3 | WIDE | pp2 | WIDE (B-PLOT cutaway): Uncle Lim plays his old radio to the papaya, swaying (LA LA LA ♪): Uncle sing for you, OK? Ripen, ripen, little papaya... |
| 88 | 6:12.1 | CU | pp2 | MEDIUM (B-PLOT): Uncle Lim sighs at the still-green papaya: Still green. Aiyoh. |
| 89 | 6:15.2 | CU | pp2 | CLOSE-UP: GLITCH: Show me the data. |
| 90 | 6:17.1 | INS | pp2 | INSERT: the spore bags beside the tiny fern (Pip: Spore bags under the leaves. A spore grew into a new fern.) |
| 91 | 6:21.5 | CU | pp2 | CLOSE-UP: GLITCH's screen (BZZT!): Updating! Lesson stored! |
| 92 | 6:25.7 | CARD | pp2 | CARD (full frame): P3 LOG · ENTRY 8 · LESSON: NON-FLOWERING PLANTS DO NOT BEAR FLOWERS · THEY REPRODUCE FROM SPORES, OFTEN IN SPORE BAGS · BEATEN B... |
| 93 | 6:32.5 | MED | pp2 | MEDIUM: GLITCH zips off at the end of his line (ZOOM!): Ferns: done! I'll fix the flowering bed myself. Helping: one hundred percent! |
| 94 | 6:39.8 | TWO | pp2 | TWO-SHOT: Basil and Momo reach after him: GLITCH, wait! |
| 95 | 6:41.1 | WIDE | pp2 | WIDE (RUN): Basil and Momo run after GLITCH across the lawn (the cut-out puppet walk at 1.6x: cycle and travel sped up together, feet planted) |
| 96 | 6:42.7 | CARD | clk3 | CARD: the clock card 3:00 P.M. · JUDGING AT 5:00 P.M. (TICK! TICK! TICK!) |
| 97 | 6:45.0 | INS | brk2 | INSERT: GLITCH drags the chilli plant deeper into the NON-FLOWERING bed (SCRAPE!); he pulls the NON-FLOWERING sign tight on the rain tree (its oran... |
| 98 | 6:46.8 | CU | brk2 | CLOSE-UP: GLITCH; header RULE 3 · NO FLOWERS TODAY = NON-FLOWERING (a small ? from its first frame): No flowers today. So they are non-flowering! |
| 99 | 6:51.2 | TWO | brk2 | TWO-SHOT (COUNTER-EXAMPLE): Momo, at once; an inset: the same tree in pink fluffy flowers, a calendar page flips back; the big orange ? on RULE 3: ... |
| 100 | 6:57.1 | CU | brk2 | CLOSE-UP (NEW IDEA): Pip (leads into pick 3): So ask: CAN it flower? Look for clues, like fruits and seeds! |
| 101 | 7:02.1 | WIDE | pick3 | WIDE: pick board; an inset of the chilli plant, red chillies (DING!): Pick three! The chilli plant has no flowers today. Flowering or non-flowering? |
| 102 | 7:08.5 | MED | pick3 | MEDIUM: card 1 (the orange ? already on it): One: non-flowering. No flowers today! |
| 103 | 7:13.0 | MED | pick3 | MEDIUM: card 2; Basil fans his tongue (HAH-HAH!): Two: too spicy to sort! |
| 104 | 7:15.1 | MED | pick3 | MEDIUM: card 3: Three: flowering. Its chillies must have come from flowers. |
| 105 | 7:19.6 | WIDE | pick3 | WIDE: the three cards: One, two or three fingers! |
| 106 | 7:21.7 | CARD | lock3 | CARD: the lock-in (6.5 s ring, ticking; LOCKED IN!) |
| 107 | 7:29.2 | WIDE | a3 | WIDE (opens the scene beside the chilli plant): GLITCH points; header RULE 4 · FRUITS ARE SWEET (a small ? from its first frame): But chillies are ... |
| 108 | 7:33.8 | INS | a3 | INSERT (COUNTER-EXAMPLE): Basil licks a lemon slice; his face scrunches (PUCKER!); the big orange ? on RULE 4: A lemon is sour, and it's still a fr... |
| 109 | 7:36.3 | CU | a3 | CLOSE-UP (NEW IDEA): Momo: Maybe a fruit is what grows from a flower. Let's watch one! |
| 110 | 7:41.0 | INS | a3 | INSERT: a small white chilli flower among the leaves (Pip: Look! One tiny white flower, right at the top!) |
| 111 | 7:45.5 | WIDE | a3 | WIDE: a sparkle rings them by the chilli plant (TWINKLE!): Then let's go inside it. Hold on tight! |
| 112 | 7:49.0 | MOVE | a3 | MOVE 2 (camera move 2 of 2): THE SHRINK into the tiny white chilli flower; white petals rise round them like walls (Sparkle Warp; WHOOSH!) |
| 113 | 7:50.6 | WIDE | ride2 | WIDE (the ride): the trio and GLITCH on the flower's green base, white petals like walls: We're inside a chilli flower! |
| 114 | 7:52.6 | INS | ride2 | INSERT: caption SOME DAYS LATER (speeded up) over the flower's base |
| 115 | 7:54.4 | WIDE | ride2 | WIDE: the petals drop away, one by one, like falling curtains (FLOMP! FLOMP!) |
| 116 | 7:56.1 | CU | ride2 | CLOSE-UP: Pip; green walls curve up and round them: The floor is swelling! The walls are closing in! |
| 117 | 7:59.9 | WIDE | ride2 | WIDE: the green base grows into a long green chilli round them; they are inside it; pale seeds form round their feet (CREEEAK!) |
| 118 | 8:01.4 | CU | ride2 | CLOSE-UP: Basil, fanning himself (PHEW!): We're inside a chilli. Is it getting hot in here? |
| 119 | 8:05.0 | CU | ride2 | CLOSE-UP: Momo sniffs, eyes watering (ACHOO!): Snack break? ...No. Way too spicy. |
| 120 | 8:09.7 | INS | ride2 | INSERT: red trace from the old flower to the chilli (Momo: I knew it! Flowering plants bear flowers. They reproduce from seeds.) |
| 121 | 8:15.5 | CARD | ride2 | CARD: the word card FLOWER → FRUIT → SEEDS INSIDE (Heart: The flowers in flowering plants develop into fruits. The seeds are found in the fruits.) |
| 122 | 8:21.0 | INS | ride2 | POP! back (Sparkle Warp; not a camera move): they pop back out, full size, beside the chilli plant (small print: Chillies sting eyes. Wash your han... |
| 123 | 8:22.7 | WIDE | a3b | WIDE: back beside the chilli plant; Pip holds up a chilli: So a chilli IS a fruit. A spicy one! |
| 124 | 8:26.9 | MED | a3b | MEDIUM: GLITCH, with a lemon, a mango and a chilli: Fruits can be sweet, sour, or spicy! |
| 125 | 8:30.6 | INS | a3b | INSERT: the three fruits cut open, seeds traced in red (Pip: A mango, a lemon, a chilli. All grew from flowers. All hold seeds.) |
| 126 | 8:36.8 | CARD | pp3 | CARD: PAUSE & PREDICT: Let's check! Think about this first. |
| 127 | 8:40.3 | INS | pp3 | INSERT: the 4-s Think!: the papaya plant on the corridor, no flowers in sight (the question stays on screen) |
| 128 | 8:50.0 | MED | pp3 | MEDIUM (B-PLOT): Uncle Lim lifts down a yellow papaya and cuts it in half (an adult with a knife; CHOP!): Wah! Ripe already! Just in time! |
| 129 | 8:55.3 | INS | pp3 | INSERT: the papaya halves, full of shiny black seeds; red trace (Momo: Black seeds, inside the fruit!) |
| 130 | 8:57.6 | MED | pp3 | MEDIUM (B-PLOT): Uncle Lim, a proud grin at his papaya (an inset: its small white flowers, last time): Last time got small white flowers. You all n... |
| 131 | 9:03.6 | INS | pp3 | INSERT: score: YOU and Momo +1 (DING!): Card three! A fruit with seeds means flowers. Flowering plant. |
| 132 | 9:08.9 | CU | pp3 | CLOSE-UP: Momo with a papaya slice (NOM!): Snack break! Best. Fruit. Ever. |
| 133 | 9:13.7 | INS | pp3 | INSERT: the cactus on the ROCKS AND DECORATIONS pile (its sign with its orange ?) (THUNK) |
| 134 | 9:14.5 | MED | pp3 | MEDIUM: GLITCH; header RULE 5 · NO LEAVES = NOT A PLANT (a small ? from its first frame): The cactus has no leaves. So it is not a plant! |
| 135 | 9:19.7 | CU | pp3 | CLOSE-UP (COUNTER-EXAMPLE): Momo, at once, waving her own tail (SWISH!); the big orange ? on RULE 5: Some cats are born with no tail. They're still... |
| 136 | 9:23.9 | CU | pp3 | CLOSE-UP (NEW IDEA): Pip: Plants USUALLY have leaves, stems and roots. Maybe its leaves just look different! |
| 137 | 9:29.9 | INS | pp3 | INSERT: Basil's claw touches a spine (POKE! OUCH!) (small print: Cactus spines are sharp. Look, don't touch.): Leave it to the expert. Let me check... |
| 138 | 9:34.6 | INS | pp3 | INSERT: red trace on the spines, then on the green stem; sunlight on it (Heart: The cactus has needle-like leaves. Its thick green stem makes food ... |
| 139 | 9:40.3 | CARD | pp3 | CARD: the word card USUALLY = MOST, NOT ALL; Pip beside it: Usually means most plants do. Some are a bit different. |
| 140 | 9:44.8 | INS | pp3 | INSERT: a bud on the cactus; a caption A FEW DAYS LATER; a bright pink cactus flower opens (FWOOMP!) (Momo: And look! A bud on top. The cactus can ... |
| 141 | 9:49.7 | CU | pp3 | CLOSE-UP: GLITCH, his screen scrolling fast (BEEP-BEEP!): A flowering plant with needle-like leaves! My log needs more room. |
| 142 | 9:55.9 | INS | pp3 | INSERT: the chilli plant; plain label lines appear one by one on each part as he says it (TAP TAP!): Leave it to the expert this time: flower, leaf... |
| 143 | 10:00.2 | CARD | pp3 | CARD: the word card PLANTS: USUALLY LEAVES, STEMS AND ROOTS (Heart: Plants are living things that usually have leaves, stems and roots.) |
| 144 | 10:04.7 | CU | pp3 | CLOSE-UP: GLITCH: Show me the data. |
| 145 | 10:06.7 | INS | pp3 | INSERT: three photos side by side (Momo: Chilli flower to chilli fruit. Seeds in the papaya. A flower on the cactus.) |
| 146 | 10:12.5 | CU | pp3 | CLOSE-UP: GLITCH's screen (BZZT!): Updating! Lesson stored! |
| 147 | 10:16.7 | CARD | pp3 | CARD (full frame): P3 LOG · ENTRY 9 · LESSON: FLOWERS DEVELOP INTO FRUITS · SEEDS ARE IN THE FRUITS · PLANTS USUALLY HAVE LEAVES, STEMS AND ROOTS ·... |
| 148 | 10:23.4 | CARD | clk4 | CARD: the clock card 4:50 P.M. · JUDGING AT 5:00 P.M. (TICK!) |
| 149 | 10:25.4 | WIDE | clk4 | WIDE: the judges (residents in sun hats, non-speaking) walk onto the lawn with their clipboards (CLAP CLAP) |
| 150 | 10:27.5 | MED | clk4 | MEDIUM: GLITCH holds up a tray of cut grass, worried: One plant left! The grass tray. I have never seen grass flower. |
| 151 | 10:34.5 | WIDE | pick4 | WIDE: the trio turn to camera: You pick! (DING!): Pick four! This time, you decide. Is grass a flowering or a non-flowering plant? |
| 152 | 10:41.4 | WIDE | pick4 | WIDE: cards 1-3, each with an icon: One: non-flowering. Two: a fungus. Three: flowering. |
| 153 | 10:46.6 | MED | pick4 | MEDIUM: the trio to the viewer; the YOU hand counts: One, two or three fingers! |
| 154 | 10:48.7 | CARD | lock4 | CARD: the lock-in (6.5 s ring, ticking; LOCKED IN!) |
| 155 | 10:56.2 | INS | clim | INSERT (MEDIUM in the script; opens the scene): Pip with the big checklist: MORE THAN ONE CLUE · UNDER THE LEAVES · CAN IT FLOWER?: Let me check my... |
| 156 | 11:03.8 | INS | clim | INSERT: a grass clump lifted with its roots; sunlight; ✓ PLANT (card 2 fades) (Momo: Green leaves, stems and roots. It makes its own food when ther... |
| 157 | 11:10.1 | INS | clim | INSERT: Basil turns a grass blade over: plain green; ✓ (Basil: Under the leaves: no spore bags. Not one brown dot.) |
| 158 | 11:14.2 | INS | clim | INSERT: tall uncut grass by the fence, with tiny feathery flower heads; ✓ (Pip: Can it flower? The grass-cutter keeps it short. But look behind the... |
| 159 | 11:20.4 | INS | clim | INSERT: a rice plant with its grains; Momo's rice bowl (Snack break? No.) (Momo: And rice is a grass too! Each grain is a tiny fruit with a seed in... |
| 160 | 11:25.8 | CARD | clim | CARD: the word card GRASS · FLOWERING PLANT; score: YOU +1 (DING!): Card three! Grass is a flowering plant. Its flowers are usually cut off before ... |
| 161 | 11:32.7 | INS | clim | INSERT: the town council's grass-cutter rolls past, the flower heads tumble (WHIRRR!) (Momo: The grass-cutter just gets there first!) |
| 162 | 11:35.4 | MED | clim | MEDIUM: GLITCH counts the three methods, ✓ ✓ ✓: More than one clue. Under the leaves. Can it flower? |
| 163 | 11:40.7 | WIDE | clim | WIDE (MUSIC ONLY, WALK): the trio carry the chilli plant and the grass tray to the FLOWERING bed (the cut-out puppet walk; feet planted); the rain ... |
| 164 | 11:43.7 | INS | clim | INSERT (MUSIC ONLY): Uncle Lim (an adult) lifts the cactus, with its flower, into the FLOWERING bed with a folded newspaper |
| 165 | 11:45.9 | INS | clim | INSERT (MUSIC ONLY): Fernando and the water clover in the shady NON-FLOWERING bed; a judge pins a rosette on Fernando: BEST FERN |
| 166 | 11:48.5 | MED | clim | MEDIUM (B-PLOT): Uncle Lim sets a plate of papaya on the judges' table (CLINK!): Papaya for the judges! Got seeds inside. Means got flowers last time! |
| 167 | 11:56.1 | CU | clim | CLOSE-UP: Basil hugs Fernando, rosette and all (his painting beside the pot): Fernando won! No flowers. No seeds. Spores! |
| 168 | 12:01.6 | CU | clim | CLOSE-UP: GLITCH, drooping: Sorry, Basil. Sorry, Fernando. I'm still learning. |
| 169 | 12:07.4 | TWO | clim | TWO-SHOT: Basil pats GLITCH's head (PAT PAT); a frond pats him too: He forgives you. He's a very kind fern. |
| 170 | 12:10.6 | INS | mission | INSERT: the stamp on the show programme: MISSION COMPLETE! WE WON WITH: CHECK MORE THAN ONE CLUE · LOOK UNDER THE LEAVES · ASK "CAN IT FLOWER?" (TH... |
| 171 | 12:15.3 | MED | mission | MEDIUM: Basil, cheer: Flowering plants bear flowers, with seeds in their fruits. Non-flowering plants reproduce from spores! |
| 172 | 12:21.9 | WIDE | mission | WIDE: the trio cheer; GLITCH hops: Science wins again! |
| 173 | 12:23.9 | WIDE | mission | WIDE: Adventure complete! (the show lawn in the sun, every plant in its right bed; the trio wave) |
| 174 | 12:25.8 | CARD | mission | CARD: Learn it for your exam: TheOneApp, Explained · P3 EP4 (Part 2) |
| 175 | 12:29.3 | INS | mission | INSERT (teaser): GLITCH holds a penguin picture card at a FISH box; an orange ? pops on the card at once (Next time: feathers, scales or fur? GLITC... |
| 176 | 12:34.1 | WIDE | sub | WIDE: like and subscribe: Pip boops LIKE, Momo rings the bell, Basil pushes SUBSCRIBE (confetti) |
| 177 | 12:41.3 | INS | blooper | INSERT (blooper): Basil practises his speech to the pot, rosette held high: I'd like to thank the judges. And my fern, Fernando. |
| 178 | 12:45.2 | INS | blooper | INSERT: a frond droops over Basil's chin and chest (never over his eyes) (FLOP) |
| 179 | 12:46.9 | CU | blooper | CLOSE-UP: Pip, deadpan: He's speechless. (rimshot) |
| 180 | 12:49.6 | WIDE | sting | WIDE: GLITCH alone at his little charging dock at dusk; log cards 7, 8 and 9 glow in turn |
| 181 | 12:52.0 | CU | sting | CLOSE-UP: GLITCH, happy, at dusk: New knowledge acquired. (cut to black) |
