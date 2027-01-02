# P5 EP24 "Circuit Diagrams: Circuit Symbols, Open Switch | Can You Build a Circuit From a Map? | P5 EP24": the NEW TheOneApp, Explained episode for P5 EP24. STATE (10 Dec 2026)
Built line for line from the vault script `Plans/videos/P5-new/p5_ep24_explained_script.md` (v6) on the template `../p5ep21ex/` (copied;
never edited any other ep folder). Built with the 1 Dec rules (the 10 % countdown music, the card readers, three MY NOTES statements), the
3 Dec rules (a buddy never speaks without a moving mouth; every speech bubble starts with a capital letter; every insert on its own ground),
the 30 Nov app slot rule and the README's EP22-EP28 rules (the SAFE HANDS badge, the electricity wording, the 'Electrical Systems' shelf).
**Status: built, checkpoint before the render; not rendered, not uploaded.** Everything up to `./run_render.sh` is done and checked on stills
and the shot census; the render, the checks on the video, the upload and the app are the next steps (see "Next" at the end).
There is NO old P5 video on this topic (no old no. 24): nothing old is touched, no `replaces` / `retire_old` in `upload_ex.json`; the app
gets a new `no: 24` entry (no `was`) right after no. 23 on the 'Electrical Systems' shelf (`app_moments.json`, not yet in the app).
Shared files used, not changed: `../transitions.js` (style **"zap"** = Spark Zap, no tint), `../subscribe_end.js`, `../qa/*`, `../kit/*`,
`../thumb_v2.js`.
Shared file changed (append only, backward compatible): `../thumb_p4ex.js` (a new `p5ep24ex` entry only, just before the closing `};`).
The places and props: new code art in `p5e24art.js` (every name ends in 524), loaded after `p5e20art.js` in place of `p5e21art.js` (EP21's
art removed from this folder): the real parts (`battery524`, `batPair524`, `bulb524` in its holder, the lever `switch524`, crocodile-clip
wires `wire524` / `clip524`), the real bench circuit (`realCircuit524`, options `open`, `lit`, `hl`, `parts`, `wires`), the standard
circuit symbols (`batSym524`, `symBat524`, `symBat2524` with + / − marks `pm2524`, `bulbSym524`, `swSym524`, `symBulb524`, `symWire524`,
`symSwitch524`), the neat diagram (`diagram524`: two batteries, a bulb, a switch, one loop, ruler-straight lines, square corners; flow
dashes only when closed), the train-style line map that morphs into the diagram (`trainMap524`), the Help Desk wall screen
(`screen524`), Momo's worksheet (`worksheet524`), the slow shaded pencil drawing (`shaded524`), the tray of parts (`tray524`), the curly
wire that straightens (`curlyWire524`), the card pictures (`cardPic524`), Basil's easel (`easelB524`, three statements, line 2 wrong),
the SAFE HANDS badge (`safe524` with `warn524`, `socket524`) and the dripping tap (`tap524`). EP14's Help Desk (`desk514` on the void deck
`vdv2`) is the cold open and payoff set. No logos anywhere.
**The circuit symbols (Q17, the teacher, 30 Nov):** a battery = a long thin line (+, the positive terminal) and a short thick line (−) with
a small gap; two batteries = two battery symbols joined long line to short line; a bulb = a circle with a cross inside; a wire = a straight
line with square corners; a switch = a hinged line, lifted with a visible gap (open), lying across (closed). The word "cell" is never said
or shown. P5 words only: no electrons, voltage, resistance or current direction; "electricity flows" first (the ride), then "electric
current" (r105, a102).

## THE COLD OPEN AND THE PAYOFF
- **Momo's action:** frame 0: the void deck Help Desk; Momo by her circuit board (two batteries, a bulb, wires and the switch left OPEN, just
  as drawn on her worksheet), a train-style line map on the wall screen; CAN YOU BUILD A CIRCUIT / FROM A MAP? in frame 0. Momo "Built from
  the drawing! The batteries are right there, so it'll light any second!"; Basil "Momo, what are you doing?"; Pip "Um... maybe just a little
  light gets past?" (his close-up with a dim bulb panel); Basil "Any second now... Hmm."; Heart (14.2 s) "Hello, I'm Heart! Hmm... can you
  build a circuit from a map? Let's investigate!".
- **The payoff:** an INSERT of Momo's board at the Help Desk (4:15, the switch closes: CLICK!, the bulb glows: GLOW!), then the MEDIUM: Momo
  beside her lit circuit: "So THAT's how! Close the switch, close the gap. It lights!".
- **The spot the mistake is a different misconception** (cold open: the batteries are there, so it lights; Basil's notes: a circuit diagram
  must look like a picture of the real parts). Momo (the cold-open buddy) picks her wrong idea (card 1, yes: the batteries are there); Pip 3
  (yes, but dimly); Basil 2 (right). Score YOU +1 and Basil +1 for card 2; YOU +1 for crossed arms; best YOU 2 : Buddies 1.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged): measured (`qa/ring_music.txt`): ring 1 (40.82-46.82 s) music bus
  -43.4 dB (x0.10); ring 2 (194.72-199.72 s) music bus -43.6 dB (x0.10), ticks + bell about -22 / -21.4 dB, full level.
- **Card readers = the buddy who learnt it** (never Heart, never two cards back to back, each with the reader's own "Say it with me!"):
  - card 1 ("The different parts of an electric circuit can be represented by different circuit symbols.") **Pip** (2:27): he learnt the
    symbols in the zoom ("Um... that's much faster to draw!");
  - card 2 ("A circuit diagram makes use of circuit symbols to represent an electric circuit.") **Momo** (2:47): "A map for wires!";
  - card 3 ("An open circuit has a gap in the circuit.") **Pip** (4:00): he learnt it from his own wrong pick ("Um... a gap means no light at
    all. Got it.").
  The script has Momo read all three; the 1 Dec rule (the buddy who learnt it) was applied instead (build FLAG A).
- **MY NOTES with three statements**, one wrong, on **line 2** (EP19 line 1, EP20 line 2, EP21 line 3): 1 "Each part of a circuit has its own
  symbol." (correct), 2 "A circuit diagram must look like a picture of the real parts." (the mistake: struck in red, the green rewrite "A
  circuit diagram uses circuit symbols, not pictures."; the shaded drawing turns into neat symbols; Heart "It uses symbols, not pictures, so
  everyone reads it the same way!"), 3 "The long line of a battery symbol is its positive terminal." (correct; ADDED at build: the script
  has two lines, build FLAG B). Basil reads all three and is shy through the ring and the fix (his talking painting on "Hmm. Symbols, not
  drawings. Noted."). Pip reads the cream MARK SENTENCE strip (5.9's second sentence, the same as card 2: FLAG 3).
- **A buddy never speaks without a moving mouth:** no keepPose on any speaking buddy (a speaker's pose goes to "sit", the talking painting,
  from 0.15 s before the line to 0.1 s after); shot_rules "(+) a buddy never speaks without a moving mouth": ok on the census.
- **Every speech bubble starts with a capital letter** (`lib.js` `say()`; checked on the stills; "two!" in "One! Two!" is the NYK card's
  word, not a bubble).
- **Every insert on its own ground:** the three ZOOM IN! inserts that follow each other got clearly different grounds (cream, deep green,
  lilac) after a hold simulation (below).

## Other build decisions
- The pick: "Here's the big question." Momo's worksheet diagram big (TWO BATTERIES, A BULB, A SWITCH, DRAWN OPEN), the bulb symbol close
  (WILL IT LIGHT?), "Will the bulb light?"; cards 1 YES: BATTERIES ARE THERE, 2 NO: THE OPEN SWITCH, 3 YES, BUT ONLY DIMLY (OPEN SWITCH
  pops on card 2's reading); the ring (6 s + bell, music at 10 %); picks Momo 1, Basil 2, Pip 3, each with a reason.
- The ZOOM IN! (move 1, onto the tray): the slow shaded pencil drawing vs the quick symbols (SLOW TO DRAW, QUICK TO DRAW; CIRCUIT SYMBOL pops);
  the trio by the tray of real parts; then each real part beside its symbol, red-traced: the battery (LONG LINE, + / −; BATTERY pops), two
  batteries end to end beside two symbols joined long line to short line (deep green ground), the bulb and a wire (lilac), Pip's close-up,
  the lever switch closed then open with a gap (CLICK!; A GAP).
- The ride (Spark Zap, `TRS = "zap"`, move 2): SHRINK! onto the diagram's battery symbol on the big board; the trio on a glowing flow dash
  (WHOOSH!; Momo "Ooh! It's like riding the train map!"); ELECTRICITY FLOWS out of the battery, along the lines, through the bulb (GLOW!);
  the square corners (ZIP! ZIP!), through the closed switch, back to the battery (ALL THE WAY ROUND); the whole diagram lit (NO GAPS;
  CLOSED CIRCUIT pops); Basil and Pip at a corner ("Every line, one loop. Noted."); the trio wave; POP! back to size.
- The side by side: a real bench circuit and its neat diagram joined by plain lines (REAL CIRCUIT, CIRCUIT DIAGRAM; CIRCUIT DIAGRAM pops),
  each part lighting with its symbol (JOINED IN THE SAME ORDER), card 1, the curly wire straightening (STRAIGHT LINES, NEAT CORNERS), the
  build from the diagram (parts slide from the tray onto a board, CLICK!), Momo's close-up with the map turning into the diagram, card 2.
- The answer: card 2 THE ANSWER; the pick's diagram with the open switch ringed in red, no dashes, the bulb dark (OPEN SWITCH, A GAP, NO
  ELECTRIC CURRENT); the switch closes (CLICK!), dashes run, the bulb glows (GLOW!; CLOSED, IT LIGHTS!); YOU +1, Basil +1; Pip's close-up;
  card 3.
- **SAFE HANDS** (README EP22-EP28, script 3:51.7): the yellow ⚠ SAFE HANDS badge after card 3: a battery circuit with a tick (BATTERIES
  ONLY), then a wall socket with a cross (NEVER TOUCH) (Heart "Safe hands! Build circuits with batteries only, never the sockets at home.");
  Momo's close-up beside a dripping tap ("And water and electricity don't mix!"; chip WATER AND ELECTRICITY DON'T MIX).
- The shelf is EXACTLY the new P5 spelling list 24 (CIRCUIT SYMBOL, BATTERY, CLOSED CIRCUIT, CIRCUIT DIAGRAM, OPEN SWITCH). The pops follow
  where each word is first said: OPEN SWITCH (33.1 s, the pick's card 2) pops first, then CIRCUIT SYMBOL (69.1), BATTERY (76.2), CLOSED
  CIRCUIT (120.9), CIRCUIT DIAGRAM (140.2); the read-along reads the script's order (circuit symbol, battery, closed circuit, circuit
  diagram, open switch) in three shots (build FLAG C: the shelf's left-to-right order is the pop order, the read-along the script's).
- No line over 8 s (longest 6.56 s, l104; every other line under 6.5 s). Aligner words added to `make_voice.py` EXTRA: "diagram's", "it'll".
- Global names carry 524 (no clash with the other art on the page); s2/s3 names that clashed with older art were renamed (`RB24`, `BD24`).
- The upload description: the script's draft, chapters re-timed from the built timeline (each scene start, rounded up), the grown-ups line
  after the first paragraph; NGSS 3-5-ETS1-2 cited (the US treehouse blueprint is in the description only, never on screen: FLAG 5); tag
  "grade 5 science". Playlists 'after' = the placeholder `SET_P5EP23_VIDEO_ID` (EP23's id is not known yet; build FLAG D).
- Thumbnail: `../thumb_p4ex.js` entry `p5ep24ex`: Momo (momo_v2_surprised) big, a saturated BRIGHT TEAL burst (EP23 before it is Pip on
  bright orange), FROM A / MAP? (the question, never the answer: no switch or gap shown), the train-style line map beside a dark bulb in
  its holder and a big ?; chip P5. Made and looked at: `thumb_buddy.jpg` (1280x720, git-excluded like EP21's).

## Rebuild
`/home/user/heart-tts/venv/bin/python make_voice.py` -> `python3 build_tl.py 1` -> `node dump_cues.js 1` -> `node song.js 1` ->
`node ../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `node ../kit/shot_check.js . out/shot_census.json .1` ->
`python3 ../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `node qa/face_cover_scan.js p5ep24ex 1 0-297.839` (from
explained2) -> `./run_render.sh` (60 fps) -> the checks on the video; then the upload: `bash rebuild_and_upload.sh` (NOT run). All with
`NODE_PATH=$(npm root -g)`. `voice/` and `out/` are links into /dev/shm/p5ep24ex/ (git-excluded in `.git/info/exclude`), and so are the
`audio`, `bg`, `spr` links. If /dev/shm is wiped, run every step from `make_voice.py` again.

**The render (NOT run by the build):**
`cd production/workspace/explained2/p5ep24ex && ./run_render.sh`, which runs
`flock /tmp/explained_render.lock` around `node render.js 1 3` (3 tries) then `./finish.sh 1`, with `RENDER_OUT=/dev/shm/p5ep24ex/render`
and `FINAL=/dev/shm/p5ep24ex`; the final file is `/dev/shm/p5ep24ex/p5ep24_ex.mp4` (logs `out/render.log`, `out/finish.log`). Then:
`python3 ../qa/hold_check.py` and `shot_rules.py` on the video, the finish / loudness checks, frames every 2 s and the cut sheets.

## The checks before the render (10 Dec)
- `build_tl.py`: END **297.839 s = 4:57.8**; scenes: hook 0:00, welcome 0:13.8, pick 0:21.0, lock 0:40.5, picks 0:47.7, zoom 1:03.6, ride
  1:40.5, side 2:16.5, spot 2:56.5, answer 3:37.9, safe 4:06.8, payoff 4:15.2, home 4:22.4, kwrecap 4:24.2, nyk 4:43.0. Every line aligned.
- `dump_cues.js`: 174 sound events, 0 page errors. `song.js`: `out/mix_p1.wav` 298.04 s, -16.0 LUFS; `qa/mix_check.txt`: 0 NaN, peak 0.66.
- `bubble_layout.js`: 36 bubble pages, all placed next to the speaker; `fixbub.py` kept the scene spots of the three "Say it with me!" and
  Basil's n102 / n102b.
- `shot_check.js`: 3113 samples, **68 shots**, 0 page errors.
- `shot_rules.py` (`qa/shot_rules_census.txt`): **SUMMARY: ALL RULES PASS**; 0 cuts inside lines, 0 cropped faces / hats / bubbles /
  sound-words, longest shot 8.87 s, **2 moves**. The first run failed (Basil out of frame in shot 4; WHOOSH! and GLOW! partly out of frame):
  moved inside, then it passed.
- `face_cover_scan.js` (`qa/face_cover_scan.txt`): "no face covered".
- **A hold simulation** (the `qa/hold_check.py` method on 2 fps stills from the page, 96x54 grey, blur, 30 % of pixels by more than 14
  levels): found **15.5 s at 76.5-92.0** (the battery, two-battery and bulb-wire inserts all on pale grounds with grid paper, which would fail
  hold_check's 10 s); the two-battery insert got a deep green ground (`s2.js`), re-simulated: longest **8.0 s** (29.5-37.5, the cards)
  over 0-60 s, 6.5 s over 70-95 s, 8.5 s over 60-245 s and 5.0 s over 245-298 s. The real hold_check runs on the video after the render.
- **The visual review:** a still at 65 % of every shot (68, eight sheets), then the key moments (frame 0, the cards, MARK SENTENCE 1-3, the
  arms-crossed ring, the fix, SAFE HANDS, the payoff, the like-and-subscribe end, the two-battery insert). Found and fixed: the worksheet
  floating off the desk (now on it); the pick diagram's lead crossing the bulb; the ELECTRICITY FLOWS chip over the loop (moved inside);
  the answer chips looking like shelf pills (moved down); GLOW! by the shelf; the tap and its chip text; the build board by the shelf; the
  LONG LINE and A GAP chips; the + / − marks on the two-battery symbol (by the right lines); the shaded drawing's + at the bump end; the
  tray re-laid out (nothing overlapping). Stills were in RAM and deleted after the review.

## THE PRE-UPLOAD CHECKLIST (state at the checkpoint before the render)
Copied from the vault's `Reference/Explained-Checklist.md` (19 items). PASS where it can be checked before the render; PENDING where it
needs the video, the upload or the app.

1. **Cold open: PASS (stills, census).** As above; her idea leads to the pick (card 1).
2. **The pick: PASS.** "Here's the big question."; the diagram, the question, three numbered cards with pictures, the ring (6 s + bell,
   music at 10 %), LOCKED IN!, the four-face score bar; picks with a reason each; the wrong idea rotates (EP21 Momo, here Momo's batteries;
   Pip has the third, dimly).
3. **ZOOM IN! (move 1): PASS.** Each part beside its standard symbol, red-traced and labelled; each insert on its own ground.
4. **The ride (move 2): PASS (census).** Spark Zap SHRINK! and POP! back; flow dashes only in the closed circuit. camera_motion_check
   PENDING (needs the video).
5. **Side by side: PASS.** Real circuit and diagram, part by part; build from the diagram.
6. **Spot the mistake: PASS.** Three statements, line 2 wrong, a different misconception; ring 5 s + bell at 10 % music; YOU +1 only.
7. **The answer and the score: PASS.** Card 2; the open switch ringed, no dashes, dark bulb; CLICK! closed, it lights; YOU +1, Basil +1.
8. **Say it with me: PASS.** Three P3 Mark Sentence cards word for word, "1 of 3" to "3 of 3", footer "Primary 5 Science · Systems ·
   Electrical Systems: circuit diagrams", readers Pip / Momo / Pip; never Heart; never back to back.
9. **The key-word shelf: PASS (census).** Exactly spelling list 24; no pop over a face; none in the shelf corner.
10. **The close: PASS.** The payoff (Momo gets it right), SAFE HANDS before it, "Tell someone at home!", the read-along (five), "Now you
   know!", the like-and-subscribe beat for grown-ups (`subscribe_end.js`).
11. **Thumbnail: PASS (made, `thumb_buddy.jpg`).** Momo, bright teal, FROM A MAP?, chip P5; EP23 before it is Pip on orange.
12. **No items: PASS (stills).** The teacher's paintings only; a buddy never speaks without a moving mouth: ok on the census; on the video
   PENDING.
13. **Shots and timing: PASS on the census** (68 shots, 0 cuts inside lines, 0 crops, longest 8.87 s, 2 moves, every line under 8 s);
   hold_check and shot_rules on the video PENDING (simulated holds all under 10 s).
14. **The file: PENDING** (60 fps render, ffprobe, loudness, decode). The mix: 0 NaN, -16.0 LUFS, ring music x0.10 (PASS).
15. **Science: PASS.** The symbols as the textbook (Q17); "the long line is its positive terminal"; a circuit diagram uses symbols, not
   pictures; an open switch is a gap, so no electric current flows and the bulb does not light; no electrons, voltage or resistance
   anywhere; "cell" never used; the three card sentences word for word.
16. **Spelling list: PENDING (the app).** Five words; four NEED CLIPS (FLAG 4); battery reuses the P3 23A pair.
17. **Title: PASS.** 94 characters.
18. **Upload: PENDING.** `upload_ex.json` written (NEW upload, Made for Kids, publishAt 2026-12-22T01:30:00Z, playlists after EP23:
   placeholder id); `--check` not run.
19. **App: PENDING.** `app_moments.json` holds the `no: 24` entry and nine moments (each 64 characters or fewer, none with "not", "no",
   "never" or "mistake"), re-timed from the built timeline; TheOneApp not touched by this build.

## FLAGS for the teacher
From the script:
1. **The battery symbol** is the teacher's Q17 decision (30 Nov): a long thin line and a short thick line is a battery; two batteries are
   two symbols joined long line to short line; the word "cell" is never used (the brief's CELL key word is replaced by CLOSED CIRCUIT).
2. **"The long line is its positive terminal"** (z103 and Basil's correct line 3): standard and in the brief; it sets up EP25's terminals.
3. **The strip repeats card 2** (5.9's second sentence): the only MOE wording on circuit diagrams, so the fix and the card share it.
4. **Four comb words NEED CLIPS** (circuit symbol, closed circuit, circuit diagram, open switch); 'closed circuit' is EP22's pair word for
   word (one clip serves both); 'battery' reuses the P3 23A pair. The app entry, spelling list and clips are NOT done by this build.
5. **No US bridge or mind-map line on screen:** the treehouse blueprint (NGSS 3-5-ETS1-2) is in the description only.
From the build:
- A. **Card readers Pip / Momo / Pip** (the 1 Dec rule: the buddy who learnt it), not the script's "Momo reads all three".
- B. **MY NOTES line 3 added** ("The long line of a battery symbol is its positive terminal.", correct) to make three statements (1 Dec
  rule); the wrong one stays line 2.
- C. **The shelf pops OPEN SWITCH first** (it is first said at the pick's card 2), so the shelf order differs from the read-along order.
- D. **Playlists 'after' EP23:** EP23's video id is unknown at build time; `upload_ex.json` has `SET_P5EP23_VIDEO_ID` in both playlists.
- E. **The payoff opens on an added INSERT** of Momo's board (CLICK!, GLOW!) before the script's MEDIUM, so the close-up of the switch
  closing is seen.
- F. **SAFE HANDS sits inside the answer chapter** (no chapter of its own; the eight chapters are the script's, re-timed).

## Next (not done here)
The render (`./run_render.sh` above), the checks on the video (hold_check, shot_rules on the video, camera_motion_check, ffprobe 60 fps,
loudness, frames every 2 s and the cut sheets), the teacher's OK, EP23's video id into `upload_ex.json`, the upload
(`rebuild_and_upload.sh`), TheOneApp (the `no: 24` entry from `app_moments.json`, spelling list 24, the four Heart clips) and the vault.

## Result
**Built, checkpoint before the render; not rendered, not uploaded.** Planned length **4:57.8 (297.84 s)**, 1920x1080 at **60 fps** when
rendered, 68 staged shots, 2 camera moves.

## Rendered and uploaded (10 Dec 2026, parent)
- Rendered at 60 fps in RAM: `/dev/shm/p5ep24ex/p5ep24_ex.mp4`, 60/1, 17871 frames, 4:57.9, 90 MB; decode errors 0, peak -3.8 dBFS.
- QA: hold_check --max 10: holds over 10 s 0 (longest 9.0 s at 181.0). Contact sheet and last frame (like-and-subscribe end) looked at.
- Uploaded **UB1NuVuhOGs**, private, scheduled **2026-12-23T10:00:00Z** (6 pm SGT, two-a-day plan), Made for Kids, buddy thumbnail set; PLNNQRWTNOoB8 at 31 and PLPfEuT7l4KjI at 142, both right after P5 EP23 GGdxpg2kZfg.
- TheOneApp app PR: not yet.
- App PR: #358, draft (branch explained-p5-ep24-circuit-diagrams; merge only after the video is public, 2026-12-23 10:00 UTC).

## v2 (Socratic rewrite), 22 Dec 2026
- Script `script.py` (v1 kept as `script_v1.py`), notes `SCRIPT_v2_socratic.md`. Every new line voiced (`make_voice.py`, EP22's v2 version plus
  "diagram's" and "it'll"; not aligned: none). Kit ported from P5 EP22 v2 (s1 helpers, render.js, song.js, finish.sh, run_render.sh,
  make_srt.py); s2/s3 shot lists rewritten (CU / INSERT alternation, buddies as hosts), sound_cues.js on the v2 ids.
- Length **9:37.5 (577.52 s)**, about EP22 v2's 9:38.6, so z132-z135 / s130-s133 were NOT trimmed. 142 shots, 2 camera moves.
- Checks: bubble_layout 141 placed + fixbub; shot_check 0 page errors; shot_rules ALL PASS (pre and on the video); face_cover_scan no face
  covered; hold_check 0 holds over 10 s (longest 8.8 s); camera_motion_check PASS; 1920x1080 60 fps, 34651 frames; -16.1 LUFS, true peak
  -3.7 dBFS; decode errors 0; SRT 251 cues. First render failed shot_rules (ii) on the video at 5 cuts (too little picture change) and one
  11.5 s hold: fixed by new grounds on shots 8, 27, 43, 59 and 132 (dark lilac / navy / green, blue paper, warm tiles) and re-rendered.
- Files: `/home/user/render_store/p5ep24ex_fix/p5ep24_ex.mp4`, `p5ep24_ex.srt`, `p5ep24_thumb.jpg` (= `thumb_buddy.jpg`, FROM A MAP?).
- Uploaded **boJZCg6khww** (`youtube/fixed_uploads/p5ep24ex.json`): private, publishAt 2026-12-27T00:00:00Z, madeForKids true, embeddable
  and publicStatsViewable true; PLNNQRWTNOoB8 at 34 and PLPfEuT7l4KjI at 145, each right after EP22 v2 pwYS5Klf2FU (EP23 slots in later).
- Old v1 copy **UB1NuVuhOGs**: read back private, no publishAt (paused in `youtube/paused_2026-12-12.json`), 0 views, so DELETED 22 Dec per
  the rule. Its dead playlist entries remain (as EP22's 6dOsLt0GiT4 do).
