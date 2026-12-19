# P4 EP10 "How to Measure Mass: Electronic Balance, Zero Error, Grams | Can You Weigh Air? | P4 Science": the eighth new-style TheOneApp, Explained episode. STATE (30 Nov 2026)
Built line for line from the build-ready script v2 (vault `Plans/videos/P4-new/p4_ep10_explained_script.md`, with the spot-the-mistake beat);
the teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put them live" (later EP15; no review round).
**LIVE: https://youtu.be/JulvuEmao6s** (30 Nov 2026 UTC; both P4 playlists after m05nOtJkFTA, position 10; TheOneApp PR #299, entry 10B +
its spelling comb: merged, not deployed). Copied from `../p4ep09ex/` (the live 9B: the key-word shelf, the P3 Mark Sentence cards) and changed only here; the one shared file changed
is `../thumb_p4ex.js` (an entry added for p4ep10ex). `lib.js` here (the episode's own copy) gained `markCard` `o.keyAt` (highlight words by
index: card 4 lights only AIR HAS MASS, not the repeats of "has", "mass", "air").

## The episode
4:21 (END 261.2 s, 1920x1080, 30 fps). File in RAM: `/dev/shm/p4ep10ex/p4ep10_ex.mp4` (rebuilt by `rebuild_and_upload.sh` if missing).
64 staged shots, 2 camera moves (the ZOOM IN! dive onto the balance, the SHRINK! into the pump). No GLITCH, no costumes, no guest: Pip in his
goggles (items_options C), Basil and Momo bare (no run poses used: Basil and Momo "shoot through the valve" standing, with a speed blur).
Scenes: hook (a soft basketball on an electronic balance, 600 g, a hand pump with its hose clipped on the valve, CAN YOU WEIGH AIR?, Heart at
0.3 s) + the trio beat (Basil "Air weighs nothing. Easy.", Pip "Um... we'll see.") · welcome · pick (1 LESS, 2 MORE, 3 THE SAME: the ball on a
balance reading "? g" and a down arrow / up arrow / "=") + lock-in · picks (Momo 1, Pip 2, Basil 3) · ZOOM IN! (MASS: the amount of matter in
an object; GRAMS (g) and KILOGRAMS (kg): an apple 150 g, a 1 kg bag of rice 1000 g, 1 kg = 1000 g; the ELECTRONIC BALANCE, the display
red-traced; rule 1: 0 g (traced); ZERO ERROR: the empty pan reads 5 g, a finger presses the one button TARE / ZERO, BEEP!, 0 g; rule 2: the
apple set down gently in the middle (the pan's middle traced); rule 3: the digits flicker, then 150 g, TICK-TICK... DING!; Pip counts the
three rules) · the ride (inside the pump's barrel; the piston comes down, PSHHH!; Momo and Basil through the valve's tube, WHOOSH!; inside the
ball with the air already there; another push, PSHHH!, crowded; the skin firms up: MORE AIR, MORE MASS; out before the next push, POP!) ·
side by side (SOFT BALL 600 g vs PUMPED BALL 604 g, the readings traced; 604 g − 600 g = 4 g, MASS BY SUBTRACTION; a beaker of water 350 g;
EMPTY 100 g vs WITH WATER 350 g: 350 g − 100 g = 250 g, THE WATER 250 g; the apple with a 5 g zero error reads 155 g; ZERO ERROR 155 g vs
ZEROED 150 g, Pip the host) · SPOT THE MISTAKE (v2: Pip's MY NOTES easel, two ruled lines with a small drawing each (an apple on a balance, a
beaker of water); line 2 "The water in the beaker has a mass of 250 mℓ."; SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed); the
arms-crossed ring, 5 s, both lines big beside it, Pip small and worried; "250 mℓ" struck through in red, "250 g" written under it in green;
Pip shy (oops) through the whole fix, Momo and Basil arms crossed; the cream MARK SENTENCE strip "Mass is measured in grams or kilograms."
read by Momo; YOU +1 (arms crossed), the buddies nothing) · the answer (card 2 THE ANSWER; the pumped ball 604 g, AIR HAS MASS; YOU +1, Pip +1;
Momo, Basil "I'll allow it") · the four Mark Sentence cards (all read by Basil, one "Say it with me!"; card 1 flies in over the set first, not
yet lit; 2.5 s hold after each sentence) · tell someone at home · the read-along (the shelf in the middle) · "Now you know!" + 4 s.
- **The key-word shelf:** MASS, GRAM, ELECTRONIC BALANCE, ZERO ERROR = EXACTLY the 10B spelling comb (TheOneApp spell-words.js 10B; the
  script's "GRAMS" is shown and read as GRAM, the list's word: the coordinator, 30 Nov). Pops: MASS (z102, the mass shot), GRAM (z103, between
  the apple and the rice), ELECTRONIC BALANCE (z104), ZERO ERROR (z107). The shelf is hidden in the hook, the lock-in, the picks, the ride
  (SHELF_HIDE.ride, new here) and the words; away in MOVEs, CARDs and the `away` shots (the spot prompt, the answer cards).
- **The art is code** (`ep10art.js`): `ebalE10` (the electronic balance: o.read, o.flick, o.press, o.trace {disp, digits, pan, btn}; ONE
  button labelled TARE / ZERO everywhere), `ballE10` (a basketball, o.soft), `pumpE10` (a hand pump, the hose clipped on the valve), `rigE10`
  (balance + ball + pump), `appleE10`, `beakerE10` (plain marks, no numbers: volume is EP11), `riceBag`, `fingerE10`, `pumpInside` /
  `valveTube` / `ballInside` (the ride sets), `cardPic10`, `easelE10` (Pip's MY NOTES: o.lit, o.strike, o.fix). No particles (P4).
- Files: `script.py`, `make_voice.py` (+ aligner words fifty-five, tare), `s1.js`, `s2.js`, `s3.js`, `ep10art.js`, `sound_cues.js`,
  `fixbub.py` (Basil's "Say it with me!" and Pip's line 2 bubble kept at the scene's spot), `upload_ex.json`, `rebuild_and_upload.sh`,
  `thumb_buddy.jpg` (made by `../thumb_p4ex.js p4ep10ex`: Momo surprised, a teal burst (EP9 red), CAN YOU WEIGH AIR?, the ball on the
  balance reading "? g" and the pump), `qa/`, `voice_json/`.

## Checks (qa/)
On the video (the second render): `shot_rules` ALL RULES PASS (the near-duplicate test included); `hold_check` longest hold 9.5 s (the zero
error -> rule 2), 0 over 10 s; `camera_motion_check` PASS; `finish.txt` 261.2 s, -16.1 LUFS, true peak -2.8 dBTP, 0 decode errors, 7837
frames. The first render failed two video checks and was fixed: a 13.5 s hold (Mark Sentence cards 3 -> 4: both dark backgrounds of the
same grey; now card 2 sky blue, card 4 green, "Write it this way" outlined) and three near-duplicate cuts inside the ball (all orange; now
the puff shot brighter, the firm-skin shot deeper, the goodbye warm and soft). Visual review of the render: the 2 s contact sheets and the
four cut sheets (64 shots), nothing else to fix.
Before the render: `shot_rules` ALL RULES PASS on the census (0 cuts inside a line, 0 crops, longest shot 7.85 s (the read-along card), 2
moves; Basil only from his painted sprites; Pip's goggles whole in 3680 samples); `face_cover_scan`: no face covered.
Visual review before the render: stills every 2 s (contact sheets), three rounds. Fixed: the hook's pump handle under the title (lowered,
handle half down); the ELECTRONIC BALANCE pop on the ball (the balance lower); rule 1 / rule 3 / the zero-error balances cut at the bottom
(raised); the finger on TARE / ZERO (redrawn as a hand from above); labels and sound-words out of the shelf's corner (TARE / ZERO, in the
middle, Momo's and Pip's bubbles); Basil faced backwards through the valve (flipped: he faces the way he goes); the inside-the-pump medium
too like the wide (closer camera); Pip's line-2 bubble over the notes (pinned above); the easel text too small (bigger); the ring's crossed
arms too pale (blue inside); card 4's highlight on every "has / mass / air" (only the first sentence); the read-along "Well done!" on the
last pill (pills raised); three sound-words at the frame edge (moved in); WHOOSH! on Basil's face and Pip's ear on Momo's face (moved, spread).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
-> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh`.

## Result
Uploaded 30 Nov 2026 as JulvuEmao6s (public, Made for Kids, the buddy thumbnail set, both P4 playlists at position 10 after EP9 Explained).
The old no. 10 TfMFAyP6vx0 stays live. `apply_chapters.py --only JulvuEmao6s`: nothing to change (the chapters are in the description).
TheOneApp PR #299 (10B + the comb: mass, gram, electronic balance, zero error) merged; npm test 643 pass, 3 fail (208, 634, 637, as main).
The comb has 4 words (= the shelf): `tests/spell-complete.test.mjs` SHORT gained `'P4:10B': 4` (the test wants 5 unless listed).
- **For EP11+:** the moments test rejects "mistake" and "not" in moment names ("Fix <buddy>'s notes: <topic>"); a comb under 5 words
  needs a SHORT entry, or pick 5 shelf words that have Heart clips.
