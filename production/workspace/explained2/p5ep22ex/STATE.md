# P5 EP22 "Closed Circuits: Battery, Bulb, Switch, Electric Current | Why Won't the Torch Light? | P5 EP22": the NEW TheOneApp, Explained episode for P5 EP22. STATE (10 Dec 2026)

## v2 SOCRATIC REWRITE (20 Dec 2026): read this first

The teacher's rule: every scientific concept is worked out by the buddies in a 2-3 way exchange (a guess, the guess tested against something
they see, then a buddy says the idea); Heart only asks, points and names the textbook word afterwards. Same method as P5 EP20 v2 and EP21 v2.
The script is `SCRIPT_v2_socratic.md`; the lines live in `script.py` (v1 kept as `script_v1.py`; scene names and key-word marks unchanged;
kept lines keep their v1 ids; o001 "Glug, glug!" removed). Everything below this section describes v1 (10 Dec) and still holds for the format.

- Length 9:38.6 (578.57 s, 34,714 frames at 60 fps; v1 was 5:08). The optional cuts z113e / z116d were NOT needed (kept; their shots are
  conditional on the lines, so cutting them from `script.py` still builds). Loudness -16.1 LUFS, true peak -3.6 dBTP, full decode 0 errors;
  srt 252 cues, 0 overlaps (`out/finish.log`).
- Output folder: `/home/user/render_store/p5ep22ex_fix` (`/dev/shm/p5ep22ex_fix` links to it): `p5ep22_ex.mp4`, `p5ep22_ex.srt`,
  `p5ep22_thumb.jpg` (= `thumb_buddy.jpg`, Basil on electric blue, TORCH DARK?); `out/` and `voice/` here are symlinks into it (excluded in
  `.git/info/exclude`). Voices: EP21's v2 `make_voice.py` plus the aligner words glug, bulb's, filament's, battery's.
- Upload entry: `production/youtube/fixed_uploads/p5ep22ex.json`, publishAt 2026-12-25T00:00:00Z, both playlists after the EP21 v2 upload
  FikNXJ-WriY. Chapters from the `tl_p1.json` scene starts (rounded up): 0:00, 0:22, 1:03, 3:49, 5:12, 7:12, 7:56, 8:50.
- Shots: `s1.js` carries EP21's v2 helpers (`act`, `chipS`, `host`, `cuWith`, `roundPanel`, `picBg`, `fullPic`, `objPic`) plus `withHost`;
  `s2.js` (zoom, ride) and `s3.js` (side, spot, answer, safe) rewritten for the v2 ids: a close-up with a round picture for every buddy
  turn, hosts beside the inserts, Heart over inserts. New pictures: bulbPic, batPic, noBatPic, loopPic, switchPic, bulbCutPic, filPic,
  joinPic; new inserts shotCircuitBig, shotBulbWhere, the in/out count on the ride (`shotInOut`). `sound_cues.js`: GUESS "hmm" and AHA
  "bellting" lists, a tagpop per chip. v1 copies of s2/s3/sound_cues are in git history.
- Faults found and fixed before the render: Basil cropped at the right on the loop ride (shot_rules iii/iv: moved in); GLOW! partly out of
  frame in the answer push; two shots over 10 s (split at z113d and z116c with new inserts: the contacts again, the TERMINALS insert);
  Momo's face under Basil in the shrink (Basil moved apart in the ride WIDE); THE SWITCH TOO!, SAME BATTERY. IT'S THE GAP., A LOOSE WIRE!
  and WHERE MUST THE WIRES TOUCH? running into the key-word shelf; ELECTRIC CURRENT pop over the score bar (now in the loop); the switch
  CLICK! over the shelf. After the render: the z113d split looked too alike (hold 11.5 s, shot_rules ii): now on a teal ground; two chunks
  re-rendered.
- Checks: shot_rules ALL RULES PASS on the census (112 shots, 0 cuts inside lines, 0 cropped runs, longest shot 9.93 s, 2 moves) and on
  the video; face_cover_scan "no face covered"; hold_check longest 9.75 s, 0 over 10 s; camera_motion_check PASS. Stills of every shot
  viewed before the render (4x4 sheets).
- Old v1 copy: 6dOsLt0GiT4 (private, no publishAt, 0 views) DELETED 20 Dec per the rule (private + no publishAt + 0 views).
- Result: uploaded 20 Dec 2026 as pwYS5Klf2FU (key explained-p5-ep22-closed-circuits-socratic1220): private, publishAt
  2026-12-25T00:00:00Z, madeForKids true, embeddable true, PT9M39S; P5 playlist position 33 and Explained position 144, each right after
  FikNXJ-WriY. Captions not uploaded (as EP20/EP21 v2); the srt is in the output folder.

Built line for line from the vault script `Plans/videos/P5-new/p5_ep22_explained_script.md` (v5) on the template `../p5ep21ex/` (copied; never
edited p4ep* or other p5ep*). Built with the 1 Dec rules (the 10 % countdown music, the card readers, three MY NOTES statements), the 3 Dec
rules (a buddy never speaks without a moving mouth; every speech bubble starts with a capital letter; every insert on its own ground), the
30 Nov app slot rule and the README's EP22-EP28 electricity rules (the SAFE HANDS badge, "electricity flows" before "electric current",
"energy" only in "energy source", flow dashes only in a closed circuit and stopping everywhere at once, batteries marked + and −, nobody
touches a socket, no sparks or injury). The 6 Dec "no new videos" note was superseded by the 10 Dec request to build EP22.
**Status: built, checkpoint before the render; not rendered, not uploaded.**
There is NO old P5 video on this topic (the README: no old no. 22): nothing old is touched, no `replaces` / `retire_old` in `upload_ex.json`;
the app gets a new `no: 22` entry (no `was`), the first on a new 'Electrical Systems' shelf (`app_entry.js`, data only: TheOneApp untouched).
Shared files used, not changed: `../transitions.js` (style **"zap"** = Spark Zap: shrink 1.6 s, pop 1.5 s), `../subscribe_end.js`, `../qa/*`,
`../kit/*`. Shared file changed (backward compatible): `../thumb_p4ex.js` (one append-only edit: a new `p5ep22ex` entry).
Outside the repo tree: 8 lines appended to `.git/info/exclude` (p5ep22ex out, voice, `_art*`, `_shot.js`, audio, bg, spr, thumb_buddy.jpg).
The places and props: new code art in `p5e22art.js` (every name ends in 522), loaded after `p5e20art.js` (EP21's `p5e21art.js` is not copied
and not loaded): an evening HDB living room (`BG.flat522`: dusk window, picture, clock, floor lamp, cabinet, coffee table with the EMERGENCY
KIT and two spare bulbs; no socket in the room), the torch (`torch522`, `heldTorch522`: held only on Momo's sitting (talking) painting, a
cream paw on it; the cap gap / twist / light are parameters), spare bulbs (`spareBulb522`), the cut-away bulb (`bulbCut522`, `BULBP522`: the
metal tip, the metal casing, the filament between the two contacts), the battery (`battery522`, + at the bump, − at the flat end), crocodile
clips and coils (`croc522`), the lever switch (`switch522`), the bench circuit on a board (`benchCircuit522`, `circPath522`: closed, lit,
moving dashes; or one clip lifted, dark, no dashes), the battery desk lamp and its bulb holder with the loose wire (`deskLamp522`,
`lampHolder522`), the ride inside the copper (`rideWire522`, `rideFil522`, `dash522`), the card pictures (`cardPic522`), Pip's easel
(`easelP522`, three statements, line 1 wrong), the mini loops for the notes (`miniLoop522`), and the safety art (`safeBadge522`,
`socket522` drawn plainly with a cross, `tick522`, `cross522`, `glass522`). No logos anywhere. P5 words only: no electrons, voltage or
resistance (said nowhere, drawn nowhere).

## THE COLD OPEN AND THE PAYOFF
- **Momo's action:** frame 0: the living room in the evening by the emergency kit; Momo holding a dark torch, two spare bulbs on the table;
  WHY WON'T THE / TORCH LIGHT? in frame 0 (INS, TWIST!). Momo: "New bulb number three! The old ones drank all the electricity. Glug, glug!";
  Pip: "Momo, what are you doing?"; Basil: "Or the wires are too long. Obviously." (his close-up); Pip: "Um... three new bulbs, still dark?"
  (his close-up with a torch-and-three-bulbs panel); Heart (16.0 s): "Hello, I'm Heart! Hmm... why won't the torch light? Let's investigate!".
- **The payoff:** a short WIDE back by the emergency kit (4:19), then the MEDIUM: Momo twists the torch cap tight (CLICK!) and it shines
  (GLOW!, GAP CLOSED): "So THAT's how! The cap was loose. Twist it tight, close the gap. Light!".
- **The spot the mistake is a different misconception** (cold open: the bulb used up the electricity; Pip's notes: in an open circuit
  electricity flows up to the gap and turns back). Momo (the cold-open buddy) picks her wrong idea (card 1, USED UP THE ELECTRICITY); Basil 2
  (THE WIRES ARE TOO LONG); Pip 3 (A GAP SOMEWHERE, right). Score: YOU +1 for crossed arms at the spot the mistake; YOU +1 and Pip +1 for card 3
  (best YOU 2 : Pip 1).

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` unchanged): measured (`out/ring_music.txt`): ring 1 (43.06-49.06 s) music bus -43.3 dB (would be
  -23.3 dB at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB; ring 2 (197.34-202.34 s) music bus -43.6 dB (would be -23.6 dB: x0.10),
  ticks + bell -21.4 dB. Mix -16.0 LUFS.
- **Card readers = the buddy who learnt it** (never Heart, each with the reader's own "Say it with me!"). The script's draft had Basil read all
  three; the 1 Dec rule changes cards 2 and 3:
  - card 1 ("A closed circuit does not have any gaps in the circuit.") **Basil** (2:28): he rode the loop round ("Round and round.");
  - card 2 ("Electric current flows through the circuit and the bulb lights up.") **Momo** (2:50): she just worked the switch ("Click, on!
    Click, off!");
  - card 3 ("An open circuit has a gap in the circuit.") **Momo** (4:02): she learnt it from her own mistake ("Ooh. The bulb never used it up.
    Got it.").
- **MY NOTES with three statements**, one wrong, on **line 1** (EP19 line 1, EP20 line 2, EP21 line 3; the script's draft had two lines with the
  second wrong, so line 3 was written at build time): 1 "In an open circuit, electricity flows up to the gap and turns back." (the mistake:
  "flows up to the gap and turns back." struck in red, the green rewrite "In an open circuit, no electricity flows at all."; Heart: "In an
  open circuit, no electricity flows anywhere, not even up to the gap!"), 2 "A closed circuit has no gaps, so the bulb lights up." (correct),
  3 "A switch opens and closes a gap in a circuit." (correct, new). Pip reads all three (his notes) and is shy through the ring and the fix
  (his talking painting on "Um... none at all. Noted."). Momo reads the cream MARK SENTENCE strip ("There is no current flow in the circuit
  and the bulb does not light up.": definition 5.5's second sentence, word for word).
- **A buddy never speaks without a moving mouth:** no keepPose on any speaking buddy (Pip keeps his oops pose only while silent); the torch is
  held only on Momo's sitting (talking) painting; `qa/shot_rules.py` "(+) a buddy never speaks without a moving mouth": ok (996 speaking
  samples).
- **Every speech bubble starts with a capital letter** (`lib.js` `say()`, as EP19-EP21; checked on the stills).
- **Every insert on its own ground** (each INS has its own soft ground: wood, deep blue, cream, warm gold, navy, deep red, dusky blue ...).

## SAFE HANDS (the README, EP22-EP28)
A short beat after the answer (4:10, about 9 s, scene `safe`): INS the yellow **⚠ SAFE HANDS** badge: BATTERIES ONLY (a battery circuit,
lit, with a tick) and NEVER TOUCH (a wall socket drawn plainly, nobody near it, with a cross); Heart: "Safe hands! Test circuits with batteries
only, never the sockets at home."; then a CLOSE-UP of Basil, serious: "And water and electricity do not mix. Ever." (KEEP WATER AWAY: a glass
of water kept well away from a bench circuit, a dashed gap between). The key-word shelf slides away for the badge. No sparks, no injury.

## Other build decisions
- The pick: a battery desk lamp on a study table, switch ON, bulb dark (GOOD BATTERY, GOOD BULB, SWITCH: ON; BATTERY and SWITCH pop on the
  line that shows them); WHY?; "Why won't the desk lamp light?"; cards 1 USED UP THE ELECTRICITY (a bulb sipping through a straw, GLUG!), 2 THE
  WIRES ARE TOO LONG (a long looping wire), 3 A GAP SOMEWHERE (a loop with a gap, circled).
- The ZOOM IN! (move 1, into the bulb): the parts on a wooden bench (ELECTRIC CIRCUIT pops; PARTS, EACH WITH A JOB), the battery close (BATTERY,
  ENERGY SOURCE, MAKES ELECTRICITY FLOW; + and − marked), the parts joined in one loop (WIRE, BULB, SWITCH; the switch closes on "on" and
  opens on "off", CLICK!), the trio by the lit board on its stand, ZOOM IN! into the bulb; the cut-away bulb (METAL TIP, METAL CASING, TWO
  METAL CONTACTS), the filament (FILAMENT pops), Pip's close-up, a wire to the tip and one to the casing, the battery joined at + and −: GLOW!
- The ride (Spark Zap, move 2): SHRINK! into the copper of a wire; the trio on a glowing flow dash (WHOOSH!); OUT OF THE BATTERY, ALONG THE
  WIRE, THROUGH THE FILAMENT (GLOW!); round the loop and back into the battery (ZIP!, ALL THE WAY ROUND); the whole loop lit on navy
  (ELECTRIC CURRENT pops); Basil and Pip count IN and OUT at the filament (as many out as in: nothing is used up); the trio wave; POP! back.
- The side by side: two bench circuits, the same parts (CLOSED / OPEN); the closed circuit red-traced all the way round (CLOSED CIRCUIT pops;
  NO GAPS, CURRENT FLOWS, BULB LIGHTS UP); Mark Sentence card 1; the open circuit: one clip lifted, the gap circled (A GAP; OPEN CIRCUIT pops;
  every dash stops at once; BULB STAYS DARK, NO CURRENT); the lever switch (SWITCH; OPENS AND CLOSES THE GAP; CLICK!); Momo's close-up.
- The answer: card 3 THE ANSWER; the lamp's bulb holder close: the loose red wire end, circled (A LOOSE WIRE, OPEN, NO CURRENT); pushed home
  (CLICK!; the dashes run, the lamp glows, GLOW!; CLOSED, THE LAMP LIGHTS UP); the score WIDE; Momo's close-up with a lit bulb panel.
- The shelf is EXACTLY the P5 spelling list 22 (seven: ELECTRIC CIRCUIT, BATTERY, SWITCH, FILAMENT, CLOSED CIRCUIT, ELECTRIC CURRENT, OPEN
  CIRCUIT). Each pops on the line that SHOWS it (BATTERY, SWITCH, ELECTRIC CIRCUIT, FILAMENT, ELECTRIC CURRENT, CLOSED CIRCUIT, OPEN CIRCUIT),
  never over a face (face_cover_scan "no face covered"), never in the shelf corner, each holding 2.0 s. The read-along (`script.py` KEYWORDS)
  reads the script's order (electric circuit first) and the pills line up in the order Heart reads them; with seven words it is FOUR shots
  (1 | 2-3 | 4-5 | 6-7 + Well done!), so every shot stays under 10 s (EP21 had three shots for six words).
- With seven pills the shelf reaches y ~500: the busy inserts (side by side, the switch, Momo's switch close-up, the loose holder, the push,
  the SAFE HANDS badge) set `away: 1` (the shelf slides out, as EP21's), and the closed / open circuit inserts (where CLOSED CIRCUIT and OPEN
  CIRCUIT pop) were moved left so the board and chips clear the shelf.
- No line over 8 s (longest 5.83 s, y101); 583 words; lines: Heart 44, Pip 9, Basil 6, Momo 11.
- The upload description: the script's draft, chapters re-timed from the built timeline (each scene start, rounded up to the second), the
  grown-ups line after the first paragraph; NGSS 4-PS3-2 cited; tag "grade 5 science". Title 95 characters.
- Global names carry 522 (no clash with the other art on the page); s3's closed-circuit board is `CBX522` (`CB` clashed with ep9art.js).
- Cuts that fall within 2 ms of a frame boundary move 0.01 s later (as EP21's s3.js).
- `make_voice.py` EXTRA gained "glug" and "bulb's" (the only words missing from the dictionary); `fixbub.py` keeps the scene spots for the
  three "Say it with me!" lines and n102 / n102b.
- `sound_cues.js` re-cued for EP22: the answer theme to the end of the answer, a lite bed under SAFE HANDS, then the theme from the payoff;
  the torch-cap twist uses chainclick ratchets (song.js has no "twist" sound); 177 sound events, 0 NaN, every value-taking cue has a value.
- `run_render.sh`, `finish.sh`, `rebuild_and_upload.sh` point at p5ep22ex / p5ep22_ex (`rebuild_and_upload.sh` UPLOADS: run it only to upload).

## Chapters (in the description; each at least 10 s)
0:00 What is Momo doing? · 0:23 The big question: pick 1, 2 or 3 · 1:04 ZOOM IN! The parts of a circuit and the bulb · 1:42 Ride the
electricity round the circuit · 2:17 Closed circuit vs open circuit · 2:59 Spot the mistake: Pip's notes · 3:41 The answer: a gap somewhere ·
4:19 Momo's torch shines, key words and Now you know!

## Upload (`upload_ex.json`, NOT uploaded)
A NEW video, Made for Kids (set by explained_upload.py). Title "Closed Circuits: Battery, Bulb, Switch, Electric Current | Why Won't the
Torch Light? | P5 EP22". Playlists PLNNQRWTNOoB8 and PLPfEuT7l4KjI, `after` syivgYPHQvc (the new P5 EP21) in both. No `replaces`, no
`retire_old`. **publishAt 2026-12-23T00:00:00Z is a PLACEHOLDER** (8 am SGT, the 6 Dec one-a-day plan; EP21 is scheduled for
2026-12-19T01:30Z): CONFIRM the date with the teacher before uploading.

## App (`app_entry.js`, data only; TheOneApp NOT touched)
`videos.js`: `no: 22`, art 🔦, topic 'Electrical Systems', len '5:08', url NEW_ID, eight moments re-timed 1.5 s before their lines (0:23,
1:02, 1:21, 1:40, 2:15, 2:56, 3:39, 4:19; each 64 characters or fewer, none with "not", "no", "never" or "mistake"). `spell-words.js`:
list 22, the seven key words (pairs from the script).

## Checks run (no full render; outputs in `qa/`)
- `make_voice.py`: `not aligned: []`. `build_tl.py 1`: END 307.758 s = **5:08**. `dump_cues.js`, `song.js` (mix in `out/`, RAM),
  `kit/bubble_layout.js` (40 bubble pages, 40 placed), `fixbub.py`.
- `kit/shot_check.js`: 3216 samples, **70 shots**, 0 page errors. `qa/shot_rules.py`: **ALL RULES PASS** (cuts inside lines 0; cropped
  faces/hats/bubbles/sound-words 0; longest shot 7.92 s; moves 2; every scene opens on its WIDE or a full-frame INS / CARD). The first run
  failed three rules (Basil's safety close-up cropped at the left edge, so f102 was not "in the shot"; the read-along CARD 11.1 s): fixed.
- `qa/face_cover_scan.js`: no face covered. `qa/buddy_ghost_scan.js`: no buddy ghosting. `qa/facing_scan.js`: no backwards movers.
- `qa/buddy_flicker_scan.js` (10 samples a second): 34 events, every one at a staged cut (a buddy in one shot and not the next, or placed
  elsewhere in the next framing, the card fly-ins) or the "two!" / NOW YOU KNOW! cards: the staged-shot method, not a fault.
- Stills of every shot (cold open frame 0, each card, the spot the mistake, SAFE HANDS, the payoff, the read-along, the end) looked at; fixed
  from them: chips that sat under the shelf (ENERGY SOURCE, TWO METAL CONTACTS, NO GAPS / CURRENT FLOWS / BULB LIGHTS UP), the shelf over the
  side-by-side boards, the switch, the holder and the SAFE HANDS badge (`away: 1`), the OUT counter cut at the right edge, the CLOSED CIRCUIT
  pop's KEY WORD tag cut at the bottom, the SWITCH chip touching the logo.
- Not run (they need the rendered video): `qa/hold_check.py`, `qa/camera_motion_check.py`, `qa/stage_cut_sheet.py`, finish.sh's decode /
  loudness / true-peak checks.
- Thumbnail (`../thumb_p4ex.js p5ep22ex` -> `thumb_buddy.jpg`, not tracked): Basil big and surprised, electric blue burst, TORCH DARK?, a dark
  torch and three spare bulbs on a table, a big ?. The third bulb overlaps the torch's tail cap a little: optional fix in the entry (bulbs at
  `-260 + i * 140`, or the torch at x 380); not changed here (one append-only edit to the shared file).

## FLAGS (for the teacher, from the script; what the build does now)
1. **Card 2 "the wires are too long" is new** (in place of the brief's "the lamp only works when it's pointing down"). The video never says how
   wire length affects brightness (beyond P5).
2. **"The battery ... makes electricity flow"** is the script's plain gloss of "energy source (battery)" (z102 and the chip MAKES ELECTRICITY
   FLOW). If only the SYL words are wanted, the line becomes "The battery is the energy source." and the chip goes.
3. **Flow direction on screen:** the dashes run from + round to − (the brief). Direction is never spoken; they can pulse instead.
4. **Definition 5.1** ("An electric circuit consisting of an energy source (battery) and other circuit components (wire, bulb, switch) forms
   an electrical system.") is in the description only, not on a card (it would add about 10 s).
5. **Six key words NEED Heart spelling clips** (electric circuit, switch, filament (the bulb's, a new pair), closed circuit, electric current,
   open circuit); battery reuses the P3 no. 23A pair. The clips are made with the app work, after the upload.
6. **The SAFE HANDS beat is new to the format** (about 9 s as built): kept short and positive.
Build-time additions to confirm: the card readers Basil / Momo / Momo (1 Dec rule; the script had Basil for all three); MY NOTES line 3 "A
switch opens and closes a gap in a circuit." (written at build time; the wrong line is line 1); the score (YOU +1 at the spot the mistake;
YOU +1 and Pip +1 for card 3); the publishAt date (placeholder).

## To render (the parent; not done here)
`cd /home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2/p5ep22ex && ./run_render.sh` (queues on `flock
/tmp/explained_render.lock`; chunks and the joined video in `/dev/shm/p5ep22ex/render`; finish.sh muxes `out/mix_p1.wav` ->
`/dev/shm/p5ep22ex/p5ep22_ex.mp4`, 1920x1080, **60 fps** (render.js FPS defaults to 60); logs `out/render.log`, `out/finish.log`).
`out` and `voice` are symlinks into `/dev/shm/p5ep22ex/` (RAM): after a restart, rebuild first (from this folder):
`/home/user/heart-tts/venv/bin/python make_voice.py` (must print `not aligned: []`), `python3 build_tl.py 1`, `node dump_cues.js 1`,
`node song.js 1`, `node ../kit/bubble_layout.js . 1`, `python3 fixbub.py` (all with `NODE_PATH=$(npm root -g)`), then `./run_render.sh`.
Then `qa/hold_check.py` and `qa/camera_motion_check.py` on the video before any upload.

## Rendered and uploaded (10 Dec 2026, parent)
- Rendered at 60 fps in RAM: `/dev/shm/p5ep22ex/p5ep22_ex.mp4`, r_frame_rate 60/1, 18466 frames, 5:07.8, 97 MB; finish.sh decode errors 0, -16.1 LUFS, peak -3.7 dBFS. (Try 1 crashed, "Target crashed", while six build agents used the RAM; try 2 finished from the kept chunks.)
- QA: `qa/hold_check.py --max 10`: longest hold 8.5 s (84.0-92.5), holds over 10 s: 0. Contact sheet looked through (cold open, pick, parts, filament, ride, closed/open side by side, cards, MY NOTES fix, SAFE HANDS, payoff, key words, Now you know) and the last frame shows the like-and-subscribe end (LIKED!, bell, SUBSCRIBED).
- Release (teacher 10 Dec, two a day): **publishAt 2026-12-22T10:00:00Z** (6 pm SGT), after EP21 syivgYPHQvc (22 Dec 00:00Z), before EP23 GGdxpg2kZfg (23 Dec 00:00Z).
- Uploaded **6dOsLt0GiT4** (private, scheduled, madeForKids true), buddy thumbnail set; PLNNQRWTNOoB8 at 29 and PLPfEuT7l4KjI at 140 (between EP21 and EP23).
- TheOneApp app PR: not yet (data in `app_entry.js`; Heart clips needed as listed above).
- App PR: #356, draft (branch explained-p5-ep22-closed-circuits; merge only after the video is public, 2026-12-22 10:00 UTC).
