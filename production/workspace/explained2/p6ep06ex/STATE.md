# P6 EP6 "Kinetic Energy: Speed, Mass | Same Speed, More Passengers: Which Has More Energy? | P6 EP6": the NEW TheOneApp, Explained episode for P6 EP6. STATE (10 Dec 2026)
Built line for line from the vault script `Plans/videos/P6-new/p6_ep06_explained_script.md` (v6 format, 30 Nov) on the template `../p6ep03ex/`
(copied; never edited, nor any other p4ep* / p5ep* / p6ep* folder). The series rules come from `Plans/videos/P6-new/README.md` (titles end
"| P6 EPn"; the Ch 2 transition; the old->new P6 film table; the subscribe line; the buddy rotation). Built with the 1 Dec rules (countdown music
at 10 %, the card readers, three MY NOTES statements), the 3 Dec rules (a buddy never speaks without a moving mouth; every speech bubble starts
with a capital letter; every insert on its own ground), the 30 Nov app slot rule and the like-and-subscribe end (`../subscribe_end.js`).
**Status: built, checkpoint before the render; not rendered, not uploaded.**

Built today alongside P5 EP25, EP26, EP27 and P6 EP4, EP5 (sibling agents). There is **no old P6 film on this topic** (the README: EP6 is a new
entry, no. 6 in TheOneApp): `upload_ex.json` and `app_moments.js` carry no `was`; no `replaces`, no `retire_old`, nothing on YouTube changes.
Shared files used, not changed: `../transitions.js` (style **"zap"** = Spark Zap), `../subscribe_end.js`, `../qa/*`, `../kit/*`, `../thumb_v2.js`.
Shared file changed (append only): `../thumb_p4ex.js` (a new `p6ep06ex` entry, one Edit after the `p5ep25ex` entry, 9 lines).
Outside the repo tree: `.git/info/exclude` got the p6ep06ex ignore lines (out, voice, `_art*`, `_shot.js`, audio, bg, spr, thumb_buddy.jpg,
`__pycache__`), as every episode folder has.
The places and props: new code art in `p6e06art.js` (every global name ends in 606; it is loaded in place of `p6e03art.js`, which is removed
from this folder, so none of EP3's garden, sapling, soil bag or leaf art is left): the void deck with an MRT train passing on the viaduct
behind it (`BG.deck606`, `deckTrain606`; on the viaduct from frame 0), Basil's book-stack plank ramp with two lanes (`rampSet606`,
`plank606`, `books606`, `gate606` the ruler gate), the two identical toy trucks, one loaded with marbles (`truck606`, `trucksRun606`: both
roll down at the same speed; the full truck pushes its paper cup 200 px, the empty one 40 px), the paper cups (`cup606`), the MRT platform
(`BG.platform606`), the white MRT train with a blue stripe and passengers (`train606`, no logo), its wheels (`wheel606`), the speed chip, the
KINETIC ENERGY bars (`keBar606`), the speed meter and the cab (`meter606`, `cab606`), the fan, bird and pupil chips (`fanSpin606`,
`bird606`, `pupil606`, `thingCard606`), the bowling ball, football and pins (`bowlBall606`, `football606`, `pin606`, `bowl606`), the braking
pair (`brake606`), the card pictures (`cardPic606`) and Momo's easel (`easelM606`). P6 words only: kinetic energy (never "moving energy"),
mass (never weight), speed, energy, moving object; no Newtons, no air resistance. No logos anywhere.

## THE COLD OPEN AND THE PAYOFF
- **Basil's action:** frame 0: the void deck, the MRT train rolling along the viaduct (RUMBLE!), Basil at his plank ramp, the two trucks at
  the top behind the ruler, a paper cup at the foot of each lane; SAME SPEED: / WHICH HAS MORE ENERGY? in frame 0. Basil: "Same ramp, same
  speed, same push on the cups." / "Mass does not matter. Obviously." (two breaths, so SPEED and MASS pop one after the other); Momo: "Basil,
  what are you doing?"; Pip: "Um... the empty one is lighter. Maybe it pushes harder?" (his close-up); Momo: "Ooh, the full one looks so heavy!"
  (her close-up); Heart (welcome, 17.4 s): "Hello, I'm Heart! Hmm... same speed, but which has more energy? Let's investigate!".
- **The payoff:** the WIDE (4:19.9): Basil lifts the ruler, both trucks roll down side by side (ROLL!), the full truck knocks its cup much
  further (CRASH!) than the empty one; Pip and Momo watch. The MEDIUM: Basil by the ramp, the full truck and its cup far along: "So THAT's how!
  Same speed, more mass, more kinetic energy. The full truck wins!" (SAME SPEED, MORE MASS, MORE KINETIC ENERGY chips at the right, clear of
  his bubble).
- **The spot the mistake is a different misconception** (cold open: at the same speed mass does not matter; Momo's notes: only big things have
  kinetic energy). Basil (the cold-open buddy) picks his wrong idea (card 2, the same); Pip 3 (the empty train); Momo 1 (right). Score: YOU +1
  at the spot (arms crossed; the buddies score nothing on a buddy's mistake), then YOU +1 and Momo +1 for card 1: YOU 2 : Momo 1.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged): ring 1 (44.41-50.41 s) music bus -43.6 dB (would be -23.6 dB at full
  level: -20.0 dB = x0.10), ticks + bell -22.0 dB; ring 2 (212.07-217.07 s) music bus -43.6 dB (x0.10), ticks + bell -21.4 dB. The mix:
  303.81 s, -16.0 LUFS.
- **Card readers = the buddy who learnt it** (the script's draft and the README rotation give Pip all four; the 1 Dec rule decides). Never
  Heart, never two cards back to back (each card sits alone, straight after the beat that shows its idea), each with the reader's own "Say it
  with me!" (fixbub keeps each "Say it with me!" above the reader in the disc):
  - card 1 ("Energy is required for things to work.") **Pip** (1:16.5), in the ZOOM IN! after Heart's "energy is needed for things to
    work". No buddy speaks between the pick and card 1, so the episode's reader keeps it (Pip's pick, the empty train, is where his learning
    starts). A choice, see the FLAGS.
  - card 2 ("Kinetic energy is a form of energy that a moving object has.") **Pip** (1:42.7): he asked it ("Um... and a train standing at the
    station?").
  - card 3 ("The kinetic energy of an object increases when its speed increases.") **Momo** (2:27.6), after the ride: she found it ("Ooh! Speed
    up, more energy. Slow down, less!").
  - card 4 ("The kinetic energy of an object increases when its mass increases.") **Pip** (3:04.5), after the side by side: his pick, the empty
    train, and he asked it ("Um... so the empty train has less, at the same speed?").
- **MY NOTES with three statements**, one wrong, on **line 2** (Momo's easel; Momo hosts and reads all three): 1 "A moving object has kinetic
  energy." (correct, the script's), 2 "Only big things like trains have kinetic energy, not a little rolling marble." (the mistake: struck in
  red, the green rewrite "All moving objects have kinetic energy, even a marble."; Heart: "Big or small, if it is moving, it has kinetic energy.
  Even a marble!"), 3 "A faster train has more kinetic energy." (**written at build time** from the ride: correct, and it gives nothing of the
  mass answer away). Momo is shy through the ring and the fix (keepPose only while she is not speaking) and speaks in her talking painting
  ("Ooh... even a marble. Got it."). Basil reads the cream MARK SENTENCE strip ("The kinetic energy of an object depends on its speed and mass.",
  the script's); Pip arms crossed.
- **A buddy never speaks without a moving mouth:** no keepPose on any speaking buddy; the buddies hold no items; `qa/shot_rules.py` "(+) a buddy
  never speaks without a moving mouth": ok (1076 speaking samples).
- **Every speech bubble starts with a capital letter** (`lib.js` `say()`; checked on the stills).
- **Every insert on its own ground** (void deck, platform, the dark cab, the KINETIC ENERGY bar panels on their own tints, the bowling lane,
  the easel on the blurred void deck); back-to-back inserts never share a ground.
- **No items, no running:** Momo and Pip are already standing there in the cold open (a cut, no walk); Basil lifts the ruler only in the payoff
  (drawn on the ramp, not held).

## Other build decisions
- The pick: two MRT trains at the same speed side by side (the same speed chip on each roof), one packed with passengers, one empty; "Which
  train has more kinetic energy?"; cards 1 THE PACKED TRAIN, 2 THE SAME (=), 3 THE EMPTY TRAIN.
- The ZOOM IN! (move 1, the dive towards the moving train's wheels): four chips light in turn (A TRAIN, A PUPIL, A BIRD, A FAN: energy is
  needed for things to work), card 1, the fan spinning and the bird flapping (WHAT ENERGY DOES), the turning wheels red-traced (MOVING OBJECT
  pops), Pip by the platform edge, the train stopped and its wheels still, card 2.
- The ride (Spark Zap, the README's P6 Ch 2 style, move 2): the trio ZAP-shrink into the cab through its front window; the track streaking by
  (WHOOSH!); the speed meter and the KINETIC ENERGY bar rising (faster), falling (slowing for the next station, BRAKE squeak), empty when stopped
  at the platform; Momo by the bar; the wave; the Spark Zap POP! back to size on the platform; card 3.
- The side by side: the packed and the empty train at the same speed (MORE MASS), two KINETIC ENERGY bars (the packed one taller); Pip's
  close-up; Momo's bowling ball and football; the bowling ball rolls and knocks down more pins (CRASH!); card 4.
- The answer: card 1 THE ANSWER; the two bars again; the braking pair (PACKED needs more braking to stop than EMPTY, a103: FLAG 1); "Remember:
  kinetic energy depends on speed and mass"; the score (YOU +1, Momo +1); Basil's close-up beside the full truck ("Hmm. Mass matters too.
  Noted.").
- The shelf is EXACTLY the P6 spelling comb no. 6 (ENERGY, KINETIC ENERGY, SPEED, MASS, MOVING OBJECT). Each pops where it is first said:
  SPEED and MASS in Basil's cold-open lines (o001, o001b), ENERGY in Heart's welcome (h005), KINETIC ENERGY in the pick (l103), MOVING OBJECT
  in the ZOOM IN! (z104); pops never over a face, each holding 2.0 s; the read-along reads the script's order.
- No line over 8 s (longest 6.53 s, s106; then h005 6.52 s, l102 6.42 s). 560 words: Heart 40 lines, Pip 11, Basil 7, Momo 11.
- The trucks' contact with the cups and the cup slide are worked out in `trucksRun606` (acceleration 720 px/s^2 along the plank), so both
  trucks reach the foot together and only the push differs. The two lanes are drawn front and back (the back lane 120 px higher on its own
  books and ruler) so the trucks never overlap.
- `FACES: right` notes on `train606`, `deckTrain606` and `trainOnTrack` (the nose is on the +x side; the trains always run to +x):
  `qa/facing_scan.js`: no backwards movers, nothing left for eye review.
- Global names carry 606 (no clash with other art on the page).

## EP3 (P6 template) -> EP6 changes (every episode-level place in the copied files)
- Titles and names: `script.py`, `make_voice.py`, `page.html`, `sound_cues.js`, `finish.sh`, `run_render.sh`, `rebuild_and_upload.sh` headers
  say P6 EP6; the output is `/dev/shm/p6ep06ex/p6ep06_ex.mp4` and `out/p6ep06_ex.srt`; `page.html` loads `p6e06art.js` (was `p6e03art.js`,
  removed). `s1.js`, `s2.js`, `sound_cues.js`, `script.py`, `upload_ex.json`, `app_moments.js` rewritten; `s3.js` = the new side / spot /
  answer / payoff / cards over EP3's shared tail (home, read-along, NOW YOU KNOW, the subscribe end).
- The level on screen (P6 kept): the local **"P6 EP6" chip** under the logo (`LEVELCHIP` in `s3.js`, at 170,168) on the NOW YOU KNOW card and
  the like-and-subscribe end (the shared `subscribe_end.js` has no level badge; checked on a still). Swap for a shared P6 badge if one is added.
- The Mark Sentence footer: `MSFOOT = "Primary 6 Science · Energy · Energy Conversion: kinetic energy"` (was "Photosynthesis: photosynthesis").
- The transition: `TRS = "zap"` (Spark Zap; EP3 used `flow`, tint water), both the SHRINK into the cab and the POP! back.
- `fixbub.py`: `KEEP_SCENE_SPOT` for this episode's four cards and Momo's notes (m1s, m2s, m3s, m4s, n102, n102b).
- `upload_ex.json`: a NEW entry: key `explained-p6-ep06-kinetic-energy`, title "Kinetic Energy: Speed, Mass | Same Speed, More Passengers:
  Which Has More Energy? | P6 EP6" (90 characters), the script's description and tags, chapters re-timed from this build; `publishAt:
  "SET_BY_PARENT"`; playlists `PLLx5_NpB1UMI` (P6) and `PLPfEuT7l4KjI` (TheOneApp, Explained), each `after: "SET_BY_PARENT"`; no `was`, no
  `retire_old`; the "app" block (level P6, no 6, moments in `app_moments.js`), not read by `explained_upload.py`.
- `rebuild_and_upload.sh`: the playlists line names `PLLx5_NpB1UMI` and `PLPfEuT7l4KjI`; the upload step still runs only with `--upload`.
- Thumbnail: `../thumb_p4ex.js` entry `p6ep06ex`, chip **P6**: Basil big and surprised (basil_v2_surprised), a saturated GRAPE PURPLE burst
  (P6 EP5 before it is Momo on orange), WHICH HAS / MORE?, the book-stack ramp with the full and the empty truck rolling down towards their
  cups (neither cup knocked), and a big ? (`thumb_buddy.jpg` made and looked at; git-excluded).

## Chapters (in `upload_ex.json`; scene starts from `tl_p1.json`, rounded up)
0:00 What is Basil doing? · 0:26 The big question: pick 1, 2 or 3 · 1:08 ZOOM IN! What energy and kinetic energy are · 1:52 Ride the train:
speed up, slow down · 2:37 The same speed, a different mass · 3:14 Spot the mistake: Momo's notes · 3:56 The answer: the packed train · 4:20
Basil's truck race, key words and Now you know! (every chapter at least 10 s).

## TheOneApp (data only, `app_moments.js`; nothing in /home/user/theoneapp touched)
videos.js P6: a NEW entry no. 6 (art 🚆, topic Energy Conversion, 'Kinetic Energy: Same Speed, Which Has More Energy?', len '5:03', url
NEW_ID), eight moments about 1.5 s before each line (0:24 pick, 1:09 energy for work, 1:25 moving object, 1:50 ride, 2:35 same speed more
mass, 3:12 fix the notes, 3:54 the answer, 4:21 Basil's truck race), the script's keys. spell-words.js P6 comb no. 6: the five key words
verbatim from the script ('speed' and 'moving object' NEED Heart spell clips).

## FLAGS for the teacher (the script's, at the P6 textbook level, plus the build's)
1. **"That is why a packed train needs more braking to stop."** (Heart, a103, the PACKED / EMPTY braking pair) is a plain everyday line (more
   kinetic energy to take away); braking forces are not taught at P6. Drop the line and the pair (about 5 s) if preferred.
2. **The cold open's trucks reach "the same speed"** from the same ramp; the script never says why (beyond P6), and the animation simply rolls
   them together.
3. **Standard only:** Energy Conversion is not in the Foundation syllabus (no Foundation version).
4. **The transition** `zap` (Spark Zap) is a proposal: `../TRANSITIONS.md` has no P6 theme yet (README: Ch 1 `flow`, Ch 2 `zap`, Ch 3 `ray`,
   Ch 4-5 `warp`).
5. **Card 1 is read by Pip** by the rotation (no buddy speaks between the pick and card 1, so nobody "learnt" it on screen); cards 2 and 4 are
   Pip's by the 1 Dec rule, card 3 Momo's.
6. **MY NOTES line 3** ("A faster train has more kinetic energy.") was written at build time (the script gives only two statements).
7. Pip says "the empty one is lighter" and Momo "the full one looks so heavy" in the cold open (the script's everyday words, as kids would say
   it); Heart and every card use **mass**.
8. Length: **5:03.6** against the script's 4:38 (the voiced lines with the 1 Dec pauses, four cards with their holds, two 5 s rings).
9. Not science, but needed before the upload: `publishAt` and each playlist's `after` are SET_BY_PARENT; 'speed' and 'moving object' need Heart
   spell clips for the app (`add_spell_clips.py`); the local LEVELCHIP stands in until a shared P6 badge exists.

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `NODE_PATH=$(npm root -g) node dump_cues.js 1` -> `node song.js 1` -> `node ../kit/bubble_layout.js . 1` ->
`python3 fixbub.py` -> `node ../kit/shot_check.js . out/shot_census.json .1` -> `python3 ../qa/shot_rules.py . out/shot_census.json --basil-set
basil_` -> `node qa/face_cover_scan.js p6ep06ex 1 0-END` (from explained2) -> `./run_render.sh` (60 fps) -> the checks. `voice/` and `out/` are
links into /dev/shm/p6ep06ex/ (git-excluded), and so are the `audio`, `bg`, `spr` links. If /dev/shm is wiped, rebuild from `make_voice.py`.
`song.js` needs about 4.6 GB of free memory: run it when no other song.js is running.

## The checks at this checkpoint (no full render)
- `make_voice.py`: every line voiced and aligned ("not aligned: []"), 560 words. `build_tl.py 1`: END 303.607 s = **5:03.6**; 69 shots.
- `dump_cues.js`: 152 sound events, none NaN, no page errors. `song.js`: mix 303.81 s, -16.0 LUFS; both rings at x0.10.
- `bubble_layout.js`: 38 bubble pages, all placed next to the speaker; `fixbub.py` OK.
- `shot_check.js`: 3172 samples, **69 shots**, 0 page errors. `shot_rules.py`: **ALL RULES PASS**: 0 cuts inside voiced lines, 0 cropped
  faces/hats/bubbles/sound-words, longest shot 8.96 s, 2 camera moves (ZOOM IN!, the Spark Zap SHRINK), every buddy line in its talking
  painting, every scene opening on its WIDE/INS/CARD.
- `face_cover_scan.js` 0-END: **no face covered**. `buddy_ghost_scan.js`: no buddy ghosting. `facing_scan.js`: no backwards movers (17
  annotated movers face the right way). `buddy_flicker_scan.js`: 35 listed, all at cuts between shots, the Spark Zap shrink and pop, the
  cards and the shared close (the template p6ep03ex lists 41 of the same kinds).
- Still frames looked at (deleted after): frame 0 (the train on the viaduct, RUMBLE!, the big words, Basil and the ramp), every cold-open shot,
  the pick, the lock-in, the picks, the zoom move, the chips, the fan, the wheels, the stopped train, the four cards ("Say it with me!" and
  lit), the ride (shrink, cab, meter and bar, slowing, stopped, the wave, pop, back to size), the side by side, the bars, the bowling lane, the
  spot the mistake (easel, prompt, ring, strike and green fix, Momo's close-up, the strip, the score), the answer, the braking pair, Basil's
  close-up, the payoff WIDE (ROLL!, CRASH!) and MEDIUM, home, the read-along, NOW YOU KNOW and the like-and-subscribe end with the P6 EP6 chip.
- Not run (they need the rendered video): `qa/hold_check.py`, `qa/camera_motion_check.py`, the decode / loudness / true-peak checks in
  `finish.sh`, and the review of the render.

## The render (not run)
```
cd /home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2/p6ep06ex && ./run_render.sh
```
It queues on `flock /tmp/explained_render.lock`, renders with `RENDER_OUT=/dev/shm/p6ep06ex/render FINAL=/dev/shm/p6ep06ex` (`node render.js 1 3`,
60 fps, up to 3 tries), then `finish.sh 1` muxes with `out/mix_p1.wav` into `/dev/shm/p6ep06ex/p6ep06_ex.mp4` (+ `out/p6ep06_ex.srt`), deleting
the chunks. After it: `python3 ../qa/hold_check.py /dev/shm/p6ep06ex/p6ep06_ex.mp4`, look at the render, then the teacher's OK, then the upload
(`bash rebuild_and_upload.sh --upload`, once `publishAt` and the playlists' `after` are filled in).

## Result
**Status: built, checkpoint before the render; not rendered, not uploaded.** Planned length 5:03.6 (60 fps). Nothing on YouTube or in
TheOneApp changed. Not committed (the parent commits).

## Rendered and uploaded (10 Dec 2026)
- Render: 60/1 fps, 18217 frames, 5:04; 0 decode errors; -16.1 LUFS, peak -3.8 dBFS; hold_check 0 holds over 10 s (longest 9.5 s at 117.0); end card P6 EP6 with like-and-subscribe.
- YouTube: C2w7Iuw5Zqc, private until 2026-12-16T10:00Z (6 pm SGT); P6 playlist pos 17 and main Explained pos 148, after P6 EP5 r0ivBhoD5qA.
- App PR: #355, draft (branch explained-p6-ep06-kinetic-energy; merge only after the video is public, 2026-12-16 10:00 UTC).

## v2 (Socratic rewrite), 22 Dec 2026
- Script `script.py` (v1 kept as `script_v1.py`), notes `SCRIPT_v2_socratic.md`. Every line voiced (`make_voice.py`, P6 EP5 v2's unchanged;
  not aligned: none). Kit ported from P6 EP5 v2 (lib.js, render.js, song.js, finish.sh, run_render.sh, make_srt.py, rebuild_and_upload.sh;
  s1 helpers act, chipS, cuWith, picBg/fullPic/objPic, CU/chipOver/askChip, GREY, plus chipOver2 (two chips on one close-up), batteryArt,
  boltArt, sparkleArt, railArt). Shot lists rewritten for the v2 ids: zoom (z102-z106d), ride (r102b-r105d as rideCUs; rideV now rolls
  slowly until "Faster and faster!", rises to the end of r103b, falls from r104c), side (s101b-s106e), spot (Pip spots line 2 on the easel,
  Basil fixes it, n105b-n105g look back: ON THE RIDE / THE TWO TRAINS, DEPENDS ON), answer (a101b-a104c). Every buddy line in a close-up
  with a round picture, Heart's questions on inserts with blue ask chips, wrong guesses in grey chips; every new v2 key-word mark is drawn
  (the undrawn marks are all v1's). The answers no longer pop before the buddies say them (shotSide o.ans, shotBars trace on ske, shotStill
  stays still, shotBrake on a103c). sound_cues: whirr on the fan insert (z103b), no rumble on zonly, brake squeak on a103c.
- Fixes before render: z104b Basil CU out of frame (cx 1250); s103d+s104 Pip CU 10.05 s (split: s104 back on shotPipLess); ask chips off
  the key-word shelf (zdoing, zcould, atwo); the side-scene round picture reframed; the packed-train chips below the picture. First render
  failed shot_rules on the video (ii): r102 cab MED -> r102b cab insert, 21 % change. Fixed: the r102b insert has its own dark ground (meter
  and bar big); the two chunks (frames 12900-13499) re-rendered, finish.sh re-run.
- Length **9:50.95 (590.95 s)**, far over v1's 5:04; NOT trimmed (no lines cut without the teacher's OK). 140 shots, 2 camera moves.
- Checks (final video): bubble_layout 146 placed + fixbub; shot_check 0 page errors; shot_rules ALL PASS (pre and on the video);
  face_cover_scan no face covered; hold_check 0 holds over 10 s (longest 8.8 s); camera_motion_check PASS; 1920x1080 60 fps, 35457 frames;
  -16.1 LUFS, peak -3.4 dBFS; decode errors 0; SRT 255 cues.
- Files: `/home/user/render_store/p6ep06ex_fix/p6ep06_ex.mp4`, `p6ep06_ex.srt`, `p6ep06_thumb.jpg` (= `thumb_buddy.jpg`, WHICH HAS MORE?).
- Uploaded **fbZhMyNVwgg** (`youtube/fixed_uploads/p6ep06ex.json`): read back private, publishAt 2026-12-31T00:00:00Z, madeForKids true,
  embeddable and publicStatsViewable true, 9:51; PLLx5_NpB1UMI at 17 and PLPfEuT7l4KjI at 168, each right after P6 EP5 v2 Skgt28swWnw.
- Old v1 copy **C2w7Iuw5Zqc**: read back private, no publishAt, 0 views (still in both playlists, at 19 and 170). The parent session said
  delete nothing, so it was LEFT in place and reported.
