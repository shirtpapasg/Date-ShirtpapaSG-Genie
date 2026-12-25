# P6 EP5 "Respiration: Energy From Food, Oxygen, Carbon Dioxide | Do Plants Rest at Night? | P6 EP5": the NEW TheOneApp, Explained episode for P6 EP5. STATE (10 Dec 2026)
Built line for line from the vault script `Plans/videos/P6-new/p6_ep05_explained_script.md` (v6 format, 30 Nov) on the template `../p6ep03ex/`
(copied; never edited, nor any other p4ep* / p5ep* / p6ep* folder). The series rules come from `Plans/videos/P6-new/README.md` (titles end
"| P6 EPn"; the Ch 1 transition; the subscribe line; the buddy rotation). Built with the 1 Dec rules (countdown music at 10 %, the card
readers, three MY NOTES statements), the 3 Dec rules (a buddy never speaks without a moving mouth; every speech bubble starts with a capital
letter; every insert on its own ground), the 30 Nov app slot rule and the like-and-subscribe end (`../subscribe_end.js`).
**Status: built, checkpoint before the render; not rendered, not uploaded.**

Built in the same batch as P5 EP25, EP26, EP27, P6 EP4 and P6 EP6 (sibling folders). **A NEW episode:** P6 EP5 maps to no old P6 film, so
there is no `was`, no `replaces`, no `retire_old`; nothing on YouTube changes (`upload_ex.json` "app" block and `app_moments.js`: a NEW
entry, P6 no. 5).
Shared files used, not changed: `../transitions.js` (style **"flow"** = Flow Rush, tint **"water"**), `../subscribe_end.js`, `../qa/*`, `../kit/*`,
`../thumb_v2.js`. Shared file changed (append only): `../thumb_p4ex.js` (a new `p6ep05ex` entry, one Edit after the `p6ep01ex` entry).
Outside the repo tree: `.git/info/exclude` got the p6ep05ex ignore lines (out, voice, `_art*`, `_shot.js`, audio, bg, spr, thumb_buddy.jpg,
`__pycache__`), as every episode folder has.
The places and props: new code art in `p6e05art.js` (every global name ends in 605; it is loaded in place of `p6e03art.js`): the living room
at home by day and at night (`BG.room605`, drawn live from `window._K605.day`: the big window, the night sky and Moon, the sunny sill), the
plant's stool and the window sill (`STOOL605`, `SILL605`), the potted plant (`potPlant605`: dimmed with a brightness filter, the little
blanket, the GOODNIGHT, PLANT note), the cupboard (`cupboard605`, open or shut, with the plant inside), Momo's blanket (`heldBlanket605`: drawn
only on her `momo_sit_*` talking painting), the day clock (`dayClock605`), the leaf with starch grains (`starchLeaf605`, `GRAINS605`), the card
pictures (`cardPic605`), the plant and the cat under the night sky (`nightPair605`), the FOOD chip with ENERGY sparks (`foodChip605`), the
respiration card (`respIO605`), the inside of the dim leaf on the ride (`rideNight605`), the PHOTOSYNTHESIS / RESPIRATION panels
(`panels605`), the iodine dropper (`iodine605`) and the Sun and Moon icons. P6 words only: life processes, respiration, energy, food, oxygen,
carbon dioxide, water, starch, tiny openings; gases shown as words and arrows (no particles); "uses up" said only of the starch. No logos.

## THE COLD OPEN AND THE PAYOFF
- **Momo's action:** frame 0: the living room in the evening, the window dark; Momo tucks a little blanket round her potted plant on its
  stool, the GOODNIGHT, PLANT note in the pot; DO PLANTS / REST AT NIGHT? in frame 0. Momo: "Goodnight, plant! No sun, no work. You can rest till
  morning!" (a small yawn); Pip: "Momo, what are you doing?"; Basil: "At night, plants save up energy. Obviously."; Pip: "Um... do plants ever
  really stop?" (his close-up); Heart: "Hello, I'm Heart! ..." (welcome 0:15).
- **The payoff:** the WIDE (4:33): the next morning, the room in sunlight, the blanket folded away, the plant on the sunny sill (SHINE!), Pip
  and Basil watching; the MEDIUM: Momo: "So THAT's how! You respire all night long. Here's your sunshine for the day!".
- **The spot the mistake is a different misconception** (cold open: plants rest at night; Pip's notes: respiration is just breathing). Momo
  (the cold-open buddy) picks her wrong idea (card 1, STAYS THE SAME: "The plant is resting!"); Basil 3 (INCREASES: "Plants save up in the
  dark. Obviously."); Pip 2 (DECREASES, right). The pick: a potted plant kept IN THE DARK in a cupboard for two days (the day clock), its
  starch STORED IN THE LEAF; "What happens to the starch in its leaves?". Score: YOU +1 at the spot (arms crossed; the buddies score nothing on
  a buddy's mistake), then YOU +1 and Pip +1 for card 2: YOU 2 : Pip 1.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged): measured (`out/ring_music.txt`): ring 1 (38.30-44.30 s) music bus
  -43.4 dB (would be -23.4 dB at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB; ring 2 (220.09-225.09 s) music bus -43.5 dB (x0.10),
  ticks + bell -21.4 dB. The mix: 317.05 s, -16.0 LUFS.
- **Card readers = the buddy who learnt it** (the 1 Dec rule). Never Heart, never the same buddy twice in a row, each with the reader's own
  "Say it with me!" (fixbub keeps each "Say it with me!" above the reader in the disc):
  - card 1 ("The energy needed by plants and animals for their life processes is released from food during a process called respiration.",
    two breaths) **Pip** (1:20), straight after "Plants too?" in the ZOOM IN!;
  - card 2 ("This process requires oxygen and releases energy together with carbon dioxide and water.", two breaths) **Basil** (2:33), after
    the ride, where he saw the gases at the tiny opening;
  - card 3 ("Plants respire all the time, just like us.") **Momo** (2:58), in the side by side, after "So in the day, a plant does both?".
  Two-breath cards light word by word across both lines.
- **MY NOTES with three statements**, one wrong, on **line 2** (Pip's easel; Pip hosts and reads all three): 1 "Plants respire all the time,
  day and night." (correct), 2 "Respiration is just breathing in and out." (the mistake: struck in red, the green rewrite "Respiration
  releases energy from food."; Heart: "Breathing moves air in and out. Respiration releases energy from food, in every living thing."), 3
  "Photosynthesis happens only in light." (correct; ADDED: the script has two lines, the 1 Dec rule wants three, so the third is taken from the
  side by side; Pip voices it as n102b). Pip is shy through the ring (keepPose only while he is not speaking) and speaks in his talking
  painting ("Um... energy from food. Got it."). Basil reads the cream MARK SENTENCE strip ("Plants and animals obtain energy from food through
  respiration."); Momo arms crossed.
- **A buddy never speaks without a moving mouth:** no keepPose on any speaking buddy; the blanket is drawn only on Momo's sitting (talking)
  painting; `qa/shot_rules.py` "(+) a buddy never speaks without a moving mouth": ok (census).
- **Every speech bubble starts with a capital letter** (`lib.js` `say()`; checked on the stills).
- **Every insert on its own ground** (the room by day or night, the night sky, leaf green, the dim leaf, the panels, the easel on a blurred room).

## Other build decisions
- The ZOOM IN! (move 1, onto a leaf of the plant in the dark cupboard): the plant and a grey cat under the night sky with ENERGY sparks round
  both (LIFE PROCESSES pops; DAY AND NIGHT), a FOOD chip in a leaf cell glowing and giving off ENERGY sparks (RESPIRATION pops), card 1 (Pip),
  Pip: plants too?; PLANTS, ANIMALS, BOTH RESPIRE; the trio with small sparks (RIGHT NOW!); FOOD and OXYGEN in, ENERGY, CARBON DIOXIDE and
  WATER out (OXYGEN and CARBON DIOXIDE pop); Basil's FOOD + OXYGEN = ENERGY.
- **The ride (Flow Rush, tint water, move 2) goes into a leaf of Momo's tucked-in plant on its stool, not the cupboard plant** (a FLAG, below):
  the trio in a row LEFT of the plant (Momo, Pip, Basil), facing it. With the cupboard plant at the far left of the room and the trio to its
  right, the kit's tube (it always starts beside the rightmost buddy) looped right and back, the riders bunched at its mouth and
  `face_cover_scan` failed (5 runs); with the target right of all three it reports "no face covered". Then: on a water drop in the dim leaf
  (WHOOSH!; Basil: "Whoa. Dark in here. Still busy, though."), NO LIGHT (a crossed-out Sun), NO PHOTOSYNTHESIS, NO NEW FOOD MADE; the starch
  grains shrinking, ENERGY sparks rising (STORED STARCH, ENERGY); one tiny opening close: OXYGEN in, CARBON DIOXIDE and WATER out (PUFF!); ALL
  NIGHT LONG (the clock NIGHT TO DAWN, the Moon); Momo: "Ooh. The plant is working all night!"; the wave; POP! back (the burst point set inside
  the trio, so the riders fan out and never cross a face).
- The side by side: the PHOTOSYNTHESIS and RESPIRATION panels (who, when: LIGHT ONLY / DAY AND NIGHT, the gases in and out as words and
  arrows), card 3 (Momo), Basil on the gases, Momo: "So in the day, a plant does both?", Heart on day and night.
- The answer: card 2 stamped THE ANSWER; FEWER grains; the iodine drop on the leaf (IODINE SOLUTION; it stays brown); BACK IN THE LIGHT; the
  score; Momo's close-up.
- The shelf is EXACTLY the P6 spelling comb no. 5 (STARCH, LIFE PROCESSES, RESPIRATION, OXYGEN, CARBON DIOXIDE) in the order first said; pops
  never over a face and never in the shelf corner; the read-along reads the same order.
- No line over 8 s (longest 6.29 s, s107; then z107 6.25 s, n104 6.04 s, p103 5.93 s).
- Global names carry 605 (no clash with other art on the page). Cuts within 2 ms of a frame boundary move 0.01 s later.

## P5 -> P6 changes (every series-level place in the copied files)
- Titles and names: `script.py`, `make_voice.py`, `page.html`, `sound_cues.js`, `fixbub.py`, `finish.sh`, `run_render.sh`,
  `rebuild_and_upload.sh` headers say P6 EP5; the output is `/dev/shm/p6ep05ex/p6ep05_ex.mp4` and `out/p6ep05_ex.srt`; `page.html` loads
  `p6e05art.js` (was `p6e03art.js`, removed from this folder). `make_voice.py` EXTRA words: respire, respires, respiring, photosynthesises.
- The Mark Sentence footer: `MSFOOT = "Primary 6 Science · Energy · Photosynthesis: respiration"`.
- The level on screen: the local **"P6 EP5" chip** under the logo (`LEVELCHIP` in `s3.js`) on the NOW YOU KNOW card and the like-and-subscribe
  end (checked on a still). If a shared P6 badge is added, swap this local chip for it.
- `fixbub.py`: `KEEP_SCENE_SPOT` for this episode's three cards and Pip's notes (m1s, m2s, m3s, n102, n102b).
- `upload_ex.json` (made by the build from `tl_p1.json`): title "... | P6 EP5" (89 characters), the script's description and tags (P6 / PSLE
  / "primary 6 science photosynthesis"; "grade 5 science" as the script, NGSS 5-LS1-1), chapters re-timed from this build; both playlists,
  `PLLx5_NpB1UMI` ("TheOneApp, Explained · Primary 6") and `PLPfEuT7l4KjI` ("TheOneApp, Explained"), each with **`after: "SET_BY_PARENT"`**;
  **`publishAt: "SET_BY_PARENT"`**; the "app" block (level P6, no 5, NO `was`, moments in `app_moments.js`), not read by `explained_upload.py`.
- `rebuild_and_upload.sh`: the upload step runs only with `--upload` (as the template).
- Thumbnail: `../thumb_p4ex.js` entry `p6ep05ex`, chip **P6**: Momo big and surprised (momo_v2_surprised), an orange burst, PLANTS / SLEEP?, the
  night panel (stars, the Moon) with the blanketed plant and its GOODNIGHT, PLANT note, and a big ? (`thumb_buddy.jpg` made and looked at;
  git-excluded).

## Chapters (in `upload_ex.json`; scene starts from `tl_p1.json`, rounded up)
0:00 What is Momo doing? · 0:23 The big question: pick 1, 2 or 3 · 1:03 ZOOM IN! Respiration releases energy · 1:55 Ride into a leaf at night
· 2:44 Photosynthesis vs respiration · 3:24 Spot the mistake: Pip's notes · 4:05 The answer: the starch decreases · 4:33 Momo's plant in the
morning, key words and Now you know! (every chapter at least 10 s).

## TheOneApp (data only, `app_moments.js`; nothing in /home/user/theoneapp touched)
videos.js P6: a NEW entry, no. 5, on the Photosynthesis shelf, len '5:16', `url: ...NEW_ID`, no `was`; eight moments 1.5 s before each line
(0:20 pick, 1:11 respiration, 1:41 oxygen in / CO2 and water out, 1:53 ride, 2:42 side by side, 3:22 fix the notes, 4:03 the answer, 4:33
Momo's plant), the script's keys. spell-words.js P6 comb no. 5: the five key words, verbatim from the script ('respiration' NEEDS a Heart
spell clip, `add_spell_clips.py`).

## FLAGS for the teacher
1. **Standard only** (the script's flag 1): respiration is not in the Foundation syllabus, so no Foundation version.
2. **"Respiration uses up the stored starch for energy"** (Heart, a102; the script's flag 2): "uses up" is said only of the starch (a food),
   never of energy. The bench says "uses its stored starch for its life processes".
3. **The pick's numbers** (the script's flag 3): none are spoken; the grains go from many to few, and the iodine test "stays brown".
4. **The transition** `flow` (Flow Rush, tint water) is a proposal (the script's flag 4): `../TRANSITIONS.md` has no P6 theme yet.
5. **The ride goes into Momo's tucked-in plant, not the cupboard plant** (script shot 25 says the plant in the dark cupboard). Both are in the
   dark at night and the science is the same; the change was needed to pass `face_cover_scan` with the shared transition kit (above). If the
   cupboard plant is wanted, the cupboard must move to the right of the room (or the kit's tube start must change: shared code).
6. **Longer than planned:** 5:16.8 against the script's 4:41 (every line voiced as written; the pick, the cards and the side by side run long).
7. **MY NOTES third line added** ("Photosynthesis happens only in light.", from the side by side), for the 1 Dec three-statement rule.
8. Before the upload: `publishAt` and both playlists' `after` are `SET_BY_PARENT` placeholders in `upload_ex.json` (explained_upload.py does
   not look for them; YouTube refuses a publishAt that is not a date); 'respiration' needs a Heart spell clip for the app.

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `NODE_PATH=$(npm root -g) node dump_cues.js 1` -> `node song.js 1` -> `node ../kit/bubble_layout.js . 1` ->
`python3 fixbub.py` -> `node ../kit/shot_check.js . out/shot_census.json .1` -> `python3 ../qa/shot_rules.py . out/shot_census.json --basil-set
basil_` -> `node qa/face_cover_scan.js p6ep05ex 1 0-316.84` (from explained2) -> `./run_render.sh` (60 fps) -> the checks. `voice/` and `out/` are
links into /dev/shm/p6ep05ex/ (git-excluded), and so are the `audio`, `bg`, `spr` links. If /dev/shm is wiped, rebuild from `make_voice.py`.
`upload_ex.json` and `app_moments.js` were written from `tl_p1.json` after the timeline was final; re-time them if the timeline changes.

## The checks at this checkpoint (no full render)
- `make_voice.py`: every line voiced and aligned ("not aligned: []"), 79 lines, 573 words. `build_tl.py 1`: END 316.846 s = **5:16.8**.
- `dump_cues.js`: 167 sound events. `song.js`: mix 317.05 s, -16.0 LUFS; both rings at x0.10.
- `bubble_layout.js`: 42 bubble pages, all placed next to the speaker; `fixbub.py` OK.
- `shot_check.js`: 3309 samples, **71 shots**, 0 page errors. `shot_rules.py`: **ALL RULES PASS**: 0 cuts inside voiced lines, 0 cropped
  faces/hats/bubbles/sound-words, longest shot 9.71 s (the key-word recap card), 2 camera moves, every buddy line in its talking painting,
  every scene opening on its WIDE/INS/CARD (headroom warnings only).
- `face_cover_scan.js` 0-316.84: **no face covered** (`out/fcs.txt`; the ride WIDE, its target and the POP! burst point were moved to get there).
- Still frames looked at (deleted after): frame 0, the cold open, the cupboard and starch shots, the three cards, the lock-in, the picks, the
  zoom move and its inserts, card 1, the ride (WIDE, shrink, drop, no light, starch burning, the tiny opening, all night, Momo, wave, pop, back
  to size), card 2, the panels, card 3, the spot the mistake (easel, ring, strike and fix, the strip), the answer (fewer grains, iodine, back
  in the light), the payoff WIDE and MEDIUM, the read-along, NOW YOU KNOW and the like-and-subscribe end with the P6 EP5 chip.
- Not run (they need the rendered video): `qa/hold_check.py` (the 10-second rule on the picture), the decode / loudness / true-peak checks in
  `finish.sh`, and the review of the render.

## The render (not run)
```
cd /home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2/p6ep05ex && ./run_render.sh
```
It queues on `flock /tmp/explained_render.lock`, renders with `RENDER_OUT=/dev/shm/p6ep05ex/render FINAL=/dev/shm/p6ep05ex` (`node render.js 1 3`,
60 fps, up to 3 tries), then `finish.sh 1` muxes with `out/mix_p1.wav` into `/dev/shm/p6ep05ex/p6ep05_ex.mp4` (+ `out/p6ep05_ex.srt`), deleting
the chunks. After it: `python3 ../qa/hold_check.py /dev/shm/p6ep05ex/p6ep05_ex.mp4`, look at the render, then the teacher's OK, then fill the
SET_BY_PARENT placeholders and upload (`bash rebuild_and_upload.sh --upload`).

## Result
**Status: built, checkpoint before the render; not rendered, not uploaded.** Planned length 5:17 (5:16.8, 60 fps). Nothing on YouTube or in
TheOneApp changed. Not committed (the parent commits).

## Rendered and uploaded (10 Dec 2026)
- Render: 60/1 fps, 19011 frames, 5:17; 0 decode errors; peak -3.8 dBFS; hold_check 0 holds over 10 s (longest 9.5 s at 167.75); end card P6 EP5 with like-and-subscribe.
- YouTube: r0ivBhoD5qA, private until 2026-12-15T10:00Z (6 pm SGT); P6 playlist pos 16 and main Explained pos 147, after P6 EP4 GJVrXZWW0nc.
- App PR: #354, draft (branch explained-p6-ep05-respiration; merge only after the video is public, 2026-12-15 10:00 UTC).

## v2 (Socratic rewrite), 22 Dec 2026
- Script `script.py` (v1 kept as `script_v1.py`), notes `SCRIPT_v2_socratic.md`. Every new or changed line voiced (`make_voice.py`, P5 EP27
  v2's plus extra words stay-alive, respire(s), respiring, photosynthesises; not aligned: none). Kit ported from P5 EP27 v2 (s1 helpers act,
  chipS, cuWith, picBg/fullPic/objPic, CU/chipOver/askChip, plus nightPic, leafPic, blueLeaf, plantPic, catPic, heartBeat; render.js,
  song.js, finish.sh, run_render.sh, make_srt.py, lib.js, rebuild_and_upload.sh). Shot lists rewritten for the v2 ids: pick (sunny leaf,
  iodine test), zoom (z102-z108), ride (r103-r106c as rideCUs), side (s102-s107d), spot (Momo hosts the fix n104; Basil hosts n104c on the
  easel), answer (a101b-a104d). Every buddy line in a close-up with a round picture, Heart's questions on inserts with blue ask chips, wrong
  guesses in grey chips.
- Fixes before render: r105e Basil CU out of frame (cx 1250); r106b DAWN clock label clipped; day/night CU pictures too zoomed (z .75);
  n104c bubble over the easel text (easel moved right and smaller). First render failed shot_rules on the video (ii): r102->r103 29 % and
  r107->r108 32 % change at the cut (same leaf backdrop). Fixed: shotNoLight's backdrop dimmed and soft; shotWave closer and dimmer
  (96 % on stills). Second render.
- Length **10:07.5 (607.53 s)**, far over v1's 5:17; NOT trimmed (no lines cut without the teacher's OK). 140 shots, 2 camera moves.
- Checks (second render): bubble_layout 154 placed + fixbub; shot_check 0 page errors; shot_rules ALL PASS (pre and on the video);
  face_cover_scan no face covered; hold_check 0 holds over 10 s (longest 9.25 s); camera_motion_check PASS; 1920x1080 60 fps, 36452 frames;
  -15.9 LUFS, peak -3.8 dBFS; decode errors 0; SRT 273 cues.
- Files: `/home/user/render_store/p6ep05ex_fix/p6ep05_ex.mp4`, `p6ep05_ex.srt`, `p6ep05_thumb.jpg` (= `thumb_buddy.jpg`, PLANTS SLEEP?).
- Uploaded **Skgt28swWnw** (`youtube/fixed_uploads/p6ep05ex.json`): read back private, publishAt 2026-12-30T00:00:00Z, madeForKids true,
  embeddable and publicStatsViewable true, 10:08; PLLx5_NpB1UMI at 16 and PLPfEuT7l4KjI at 167, each right after P6 EP4 HEB3ZYGhp1E.
- Old v1 copy **r0ivBhoD5qA**: read back private, no publishAt, 0 views (still in both playlists, right after the v2). The parent session
  said delete nothing, so it was LEFT in place and reported.
