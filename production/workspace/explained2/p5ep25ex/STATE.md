# P5 EP25 "Batteries in Series: Terminals, Brightness | Why Does the Fan Need Two Batteries? | P5 EP25": the NEW TheOneApp, Explained episode for P5 EP25. STATE (10 Dec 2026)
Built line for line from the vault script `Plans/videos/P5-new/p5_ep25_explained_script.md` (v4) on the template `../p5ep24ex/` (copied;
never edited any other ep folder). Built with the 1 Dec rules (the 10 % countdown music, the card readers, three MY NOTES statements), the
3 Dec rules (a buddy never speaks without a moving mouth; every speech bubble starts with a capital letter; every insert on its own ground),
the 30 Nov app slot rule and the README's EP22-EP28 rules (the SAFE HANDS badge with EP25's "never a wire straight across a battery", the
electricity wording, the new 'Series and Parallel Circuits' shelf).
**Status: built, checkpoint before the render; not rendered, not uploaded.** Everything up to `./run_render.sh` is done and checked on stills,
the shot census and a hold simulation; the render, the checks on the video, the upload and the app are the next steps ("Next" at the end).
There is NO old P5 video on this topic (P3 no. 23B, 4UjU6MonuH8, stays as it is): nothing old is touched, no `replaces` / `retire_old` in
`upload_ex.json`; the app gets a new `no: 25` entry (no `was`), the first on a new 'Series and Parallel Circuits' shelf right after no. 24
(`app_moments.json`, not yet in the app).
Shared files used, not changed: `../transitions.js` (style **"zap"** = Spark Zap, no tint), `../subscribe_end.js`, `../qa/*`, `../kit/*`,
`../thumb_v2.js`.
Shared file changed (append only, backward compatible): `../thumb_p4ex.js` (a new `p5ep25ex` entry only, just before the closing `};`).
The places and props: new code art in `p5e25art.js` (every name ends in 525), loaded after `p5e20art.js` in place of `p5e24art.js` (EP24's
art removed from this folder): a battery with its bump (+, the positive terminal) and flat end (−) (`battery525`), the battery holder /
train (`batRow525`: n batteries end to end, one turned round, one slot a short wire, one lifted out), a short wire (`wireBit525`), a bulb in
its holder lit to the brightness (`bulb525`, `LIT525`: 1 / 2 / 3 batteries), the bench circuit (`bench525`: the batteries in series, the
bulb, two wires; flow dashes only when closed, closer together and faster with more batteries), Momo's torch cut away (`torch525`: two
batteries end to end, the spring, the metal strip back, the bulb; one battery lifted out / taken away, a wire in its place, lit, a beam),
the pasar malam toy fan (`fan525`, a prop only), the TV remote's battery bay (`remote525`: side by side, joined by a metal strip bump to
flat), the graph 2 / 5 / 8 (`graph525`), the results table with three runs and the AVERAGE row (`table525`), the standard circuit symbols
(`batSym525`, `bulbSym525`, `diag525`), the card pictures (`cardPic525`), Pip's MY NOTES easel (`easelP525`, three statements, line 2 wrong),
the SAFE HANDS badge (`safe525` with `warn525`, `socket525`, `glass525`) and the wire across a battery's ends, crossed out (`shortWire525`).
EP14's Help Desk (`desk514` on the void deck `vdv2`) is the cold open and payoff set. No logos anywhere.
**The circuit symbols** (the answer's diagram): the primary-school standard: a battery = a long thin line (+) and a short thick line (−); a
bulb = a circle with a cross; wires = straight lines with square corners. The word "cell" is never said or shown. P5 words only: no
electrons, voltage, resistance or energy, never "used up"; "electricity flows" first (r103), then "electric current" (r104, a102).

## THE COLD OPEN AND THE PAYOFF
- **Momo's action:** frame 0: the void deck Help Desk; Momo big at the left, beaming, by her torch on the desk (OFF): the back battery lifts
  out, a short red wire drops into its place (CLICK! CLICK!); the toy fan lying beside it; WHY DOES THE FAN NEED / TWO BATTERIES? in frame 0.
  Momo "One battery out, a wire in. A lighter torch is a brighter torch!"; Pip "Momo, what are you doing?"; Basil (close-up, the torch
  beside him) "Same light, Momo. A battery is a battery. Obviously."; Pip (close-up, a torch and a ? in a round panel) "Um... are you sure?";
  Heart (15.3 s) "Hello, I'm Heart! Hmm... why does the fan need two batteries? Let's investigate!". The torch stays OFF in the cold open,
  so nothing of the answer is shown.
- **The payoff:** an INSERT of Momo's torch at the Help Desk (4:25: the wire lifts out, the battery drops back in: CLICK!, the torch shines:
  GLOW!), then the MEDIUM: Momo beside her bright torch: "So THAT's how! Both batteries back in. Two in series, bright!" (TWO IN SERIES:
  BRIGHT!).
- **The spot the mistake is a different misconception** (cold open: a lighter torch is brighter; Pip's notes: batteries work however they
  are turned). Momo (the cold-open buddy) picks her wrong idea (card 1, brighter); Basil 2 (the same); Pip 3 (dimmer: right). Score YOU +1
  for crossed arms; YOU +1 and Pip +1 for card 3; best YOU 2 : Buddies 1.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged): measured (`qa/ring_music.txt`): ring 1 (39.38-45.38 s) music bus
  -43.3 dB (x0.10); ring 2 (196.04-201.04 s) music bus -43.2 dB (x0.10); ticks + bell -22.0 / -21.4 dB, full level.
- **Card readers = the buddy who learnt it** (never Heart, never two cards back to back, each with the reader's own "Say it with me!"):
  - card 1 ("The greater the number of batteries connected in an electric circuit, the brighter the bulb.") **Pip** (1:49.6): he said it
    in the zoom ("Um... more batteries, brighter bulb!");
  - card 2 ("Repeating and finding the average makes the result more reliable.") **Basil** (2:52.1): he notes results ("More batteries.
    More current. Noted.");
  - card 3 ("When the number of batteries arranged in series in a circuit increases, the brightness of the bulb increases.") **Basil**
    (4:06.0): he learnt it from his own wrong pick ("Hmm. One battery is less than two. Got it.").
  The script has Basil read all three; the 1 Dec rule was applied to card 1 (build FLAG A).
- **MY NOTES with three statements**, one wrong, on **line 2** (as the script): 1 "The greater the number of batteries in series, the brighter
  the bulb." (correct), 2 "Batteries work however they are turned." (the mistake: "work however they are turned." struck in red, the green
  rewrite "Batteries must be joined positive to negative."; the doodle's bright bulb goes dim; a panel: three batteries with the middle one
  turned round, AS DIM AS ONE BATTERY; Heart "Turn one battery round, and the bulb gets much dimmer! Join them bump to flat."), 3 "The flat
  end of a battery is its negative terminal." (correct; ADDED at build: the script has two lines, build FLAG B). Pip reads all three and is
  shy through the ring and the fix (his talking painting on "Um... bump to flat, every time. Noted."). Momo reads the cream MARK SENTENCE
  strip ("Batteries in series must be joined positive terminal to negative terminal.": FLAG 1).
- **A buddy never speaks without a moving mouth:** no keepPose on any speaking buddy (a speaker's pose goes to "sit", the talking painting,
  from 0.15 s before the line to 0.1 s after); shot_rules "(+) a buddy never speaks without a moving mouth": ok on the census.
- **Every speech bubble starts with a capital letter** (`lib.js` `say()`; checked on the stills).
- **Every insert on its own ground:** a hold simulation (below) found the pick's two torch inserts too alike (11.5 s); the wire insert got a
  deep plum ground, then the longest hold was 9.0 s.

## Other build decisions
- The pick: "Here's the big question." The torch opened (TWO BATTERIES, JOINED IN A LINE; the back one lifts out: ONE TAKEN OUT), then a wire
  in its place, the loop traced with the bulb still in it (A WIRE IN ITS PLACE, THE BULB?); "What happens to the bulb?"; cards 1 BRIGHTER,
  2 THE SAME, 3 DIMMER (pictures: a bright bulb and an up arrow, two equal bulbs, a dim bulb and a down arrow); the ring (6 s + bell, music at
  10 %); picks Pip 3, Momo 1, Basil 2, each with a reason. No key word pops in the cold open or the pick.
- The ZOOM IN! (move 1, the dive onto a battery's bump): three batteries end to end, red-traced (JOINED IN A LINE; SERIES pops); the trio by
  the bench circuit; a battery standing up, the bump ringed (THE BUMP, + POSITIVE TERMINAL; POSITIVE TERMINAL pops); the flat end close (THE
  FLAT END, − NEGATIVE TERMINAL; NEGATIVE TERMINAL pops); the battery train on little wheels (FLAT END TO BUMP; CHOO-CHOO!); the fair test,
  three bench circuits (FAIR TEST, CHANGE: NUMBER OF BATTERIES, KEEP THE SAME: THE BULB); the graph 2, 5, 8 (BRIGHTNESS pops; GLOW!); Pip's
  close-up; the rising line traced (MORE BATTERIES: BRIGHTER); card 1.
- The ride (Spark Zap, `TRS = "zap"`, move 2): SHRINK! into the wire at the bench's battery row; the trio on a glowing flow dash past giant
  batteries (WHOOSH!; Momo "Ooh! Choo-choo!"); round the bench loop and through the bulb (ELECTRICITY FLOWS, GLOW!, ALL THE WAY ROUND); one
  battery, then a second and a third click in, the dashes crowd closer and run faster, the bulb glows brighter (MORE ELECTRIC CURRENT,
  GLOW!); Basil and Pip by a big bright bulb; the trio wave; POP! back to size.
- The side by side: a torch and a TV remote (TORCH, TV REMOTE); the torch cut away, the join ringed (END TO END, BUMP TO FLAT); the remote's
  bay, the metal strip lit (SIDE BY SIDE, METAL STRIP, BUMP TO FLAT); Momo's close-up (STILL IN SERIES); the results table, three runs, the
  AVERAGE row 2 / 5 / 8 (REPEAT THE TEST; AVERAGE and RELIABLE pop); card 2.
- The answer: card 3 THE ANSWER; two torches: TWO BATTERIES (bright, dashes close) and ONE BATTERY AND A WIRE (dimmer, dashes further apart),
  the dim bulb ringed (FEWER BATTERIES, LESS ELECTRIC CURRENT); the circuit diagram in standard symbols, one battery and a plain wire (marked
  red) in the other's place, dashes still running round (CLOSED, IT STILL LIGHTS, LESS BRIGHTLY); YOU +1, Pip +1; Basil's close-up; card 3.
- **SAFE HANDS** (README EP22-EP28): the yellow ⚠ SAFE HANDS badge after card 3: a battery circuit with a tick (BATTERIES ONLY), a wall
  socket with a cross (NEVER THE SOCKETS), a glass of water with a cross (DON'T MIX) (Heart "Safe hands! Batteries only, never the sockets
  at home. Water and electricity don't mix!"); Momo's close-up beside a battery with a wire straight across its ends, crossed out ("And
  never join a wire straight across a battery's two ends!"; NEVER ACROSS THE ENDS).
- The shelf is EXACTLY the spelling list (SERIES, POSITIVE TERMINAL, NEGATIVE TERMINAL, BRIGHTNESS, RELIABLE, AVERAGE). The pops follow where
  each word is first said: SERIES (65.8 s), POSITIVE TERMINAL (73.7), NEGATIVE TERMINAL (78.4), BRIGHTNESS (93.9), AVERAGE (164.4), RELIABLE
  (167.1); the read-along reads the script's order (... reliable, average) in three shots (build FLAG C).
- No line over 8 s (longest 6.4 s, f101). Aligner words added to `make_voice.py` EXTRA: "choo-choo", "tv", "battery's".
- Global names carry 525 (no clash with the other art on the page); one s3 name that clashed with `sets22.js` was renamed (`TBL`).
- The upload description: the script's draft, chapters from the built scene starts, the grown-ups line after the first paragraph; NGSS
  4-PS3-2 (the US remote is in the description). `publishAt` and both playlists' `after` are `SET_BY_PARENT` placeholders (build FLAG D);
  `rebuild_and_upload.sh` stops before the upload while any `SET_BY_PARENT` is left.
- Thumbnail: `../thumb_p4ex.js` entry `p5ep25ex`: Basil (basil_v2_surprised) big, a saturated ELECTRIC PURPLE burst (EP24 before it is Momo
  on teal, EP26 after it Pip on crimson, EP27 Momo on blue), WHY TWO / BATTERIES? (the question, never the answer), the toy fan and the torch
  (off) on a cream panel and a big ?; chip P5. Made and looked at: `thumb_buddy.jpg` (1280x720, git-excluded like EP24's).

## Rebuild
`/home/user/heart-tts/venv/bin/python make_voice.py` -> `python3 build_tl.py 1` -> `node dump_cues.js 1` -> `node song.js 1` ->
`node ../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `node ../kit/shot_check.js . out/shot_census.json .1` ->
`python3 ../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `node qa/face_cover_scan.js p5ep25ex 1 0-309.889` (from
explained2) -> `./run_render.sh` (60 fps) -> the checks on the video; then the upload: `bash rebuild_and_upload.sh` (NOT run). All with
`NODE_PATH=$(npm root -g)`. `voice/` and `out/` are links into /dev/shm/p5ep25ex/ (git-excluded in `.git/info/exclude`), and so are the
`audio`, `bg`, `spr` links. If /dev/shm is wiped, run every step from `make_voice.py` again. (song.js needs about 4 GB of free memory.)

**The render (NOT run by the build):**
`cd production/workspace/explained2/p5ep25ex && ./run_render.sh`, which runs
`flock /tmp/explained_render.lock` around `node render.js 1 3` (3 tries) then `./finish.sh 1`, with `RENDER_OUT=/dev/shm/p5ep25ex/render`
and `FINAL=/dev/shm/p5ep25ex`; the final file is `/dev/shm/p5ep25ex/p5ep25_ex.mp4` (logs `out/render.log`, `out/finish.log`). Then:
`python3 ../qa/hold_check.py` and `shot_rules.py` on the video, the finish / loudness checks, frames every 2 s and the cut sheets.

## The checks before the render (10 Dec)
- `build_tl.py`: END **309.889 s = 5:09.9** (the script planned about 4:48); scenes: hook 0:00, welcome 0:14.8, pick 0:22.3, lock 0:39.1,
  picks 0:46.3, zoom 1:02.0, ride 1:56.5, side 2:25.6, spot 2:58.0, answer 3:40.7, safe 4:14.2, payoff 4:25.1, home 4:32.8, kwrecap 4:34.5,
  nyk 4:55.1. Every line aligned (`not aligned: []`).
- `dump_cues.js`: 171 sound events, 0 page errors. `song.js`: `out/mix_p1.wav` 310.09 s, -16.0 LUFS; 0 NaN, peak 0.66 (`qa/mix_check.txt`).
- `bubble_layout.js`: 37 bubble pages, all placed next to the speaker; `fixbub.py` kept the scene spots of the three "Say it with me!" and
  Pip's n102 / n102b.
- A render of every 0.1 s of the page: 0 errors. `shot_check.js`: 3235 samples, **69 shots**, 0 page errors.
- `shot_rules.py` (`qa/shot_rules_census.txt`): **SUMMARY: ALL RULES PASS**; 0 cuts inside lines, 0 cropped faces / hats / bubbles /
  sound-words, longest shot 9.06 s, **2 moves**. The first run failed (GLOW! twice and SCRIBBLE! partly out of frame): moved inside.
- `face_cover_scan.js` (`qa/face_cover_scan.txt`): "no face covered".
- **A hold simulation** (the `qa/hold_check.py` method on 2 fps stills of the page, 96x54 grey, blur, 30 % of pixels by more than 14
  levels): found **11.5 s at 24.5-36.0** (the pick's two torch inserts and the cards on pale grounds); the wire insert got a deep plum
  ground, re-simulated: longest **9.0 s** (245.5, card 3). The real hold_check runs on the video after the render.
- **The visual review:** a still at 65 % of every shot (69, eight sheets), then the key moments (frame 0, the cards, MARK SENTENCE 1-3, the
  arms-crossed ring, the fix, SAFE HANDS, the payoff, the like-and-subscribe end). Found and fixed: the standing battery's − mark turned
  sideways (now upright marks); the TV remote and the SIDE BY SIDE chip under the key-word shelf (moved); the fix panel over the easel
  (easel moved left, AS DIM AS ONE BATTERY above the panel); the CLOSED chip under the shelf (moved down); the payoff chip squeezing Momo's
  bubble (moved down); the riders on the loop too small (bigger); the easel doodle (three batteries, the middle one turned) too small
  (bigger). Stills were in RAM and deleted after the review.

## THE PRE-UPLOAD CHECKLIST (state at the checkpoint before the render)
Copied from the vault's `Reference/Explained-Checklist.md` (19 items). PASS where it can be checked before the render; PENDING where it
needs the video, the upload or the app.

1. **Cold open: PASS (stills, census).** As above; her idea leads to the pick (card 1).
2. **The pick: PASS.** "Here's the big question."; the torch, the question, three numbered cards with pictures, the ring (6 s + bell, music
   at 10 %), LOCKED IN!, the four-face score bar; picks with a reason each; Pip has the right one (README rotation: EP25 right card 3).
3. **ZOOM IN! (move 1): PASS.** Series, the bump and the flat end, the battery train, the fair test and the graph; each insert labelled and on
   its own ground.
4. **The ride (move 2): PASS (census).** Spark Zap SHRINK! and POP! back; flow dashes only in a closed circuit. camera_motion_check PENDING.
5. **Side by side: PASS.** A torch and a TV remote, both in series; repeat and average.
6. **Spot the mistake: PASS.** Three statements, line 2 wrong, a different misconception; ring 5 s + bell at 10 % music; YOU +1 only.
7. **The answer and the score: PASS.** Card 3; two torches, the dim bulb ringed; the one-battery circuit still closed, dimmer; YOU +1, Pip +1.
8. **Say it with me: PASS.** Three P3 Mark Sentence cards word for word, "1 of 3" to "3 of 3", footer "Primary 5 Science · Systems · Series
   and Parallel Circuits: batteries in series", readers Pip / Basil / Basil; never Heart; never back to back.
9. **The key-word shelf: PASS (census).** Exactly the six key words; no pop over a face; none in the shelf corner.
10. **The close: PASS.** SAFE HANDS, the payoff (Momo gets it right), "Tell someone at home!", the read-along (six), "Now you know!", the
   like-and-subscribe beat for grown-ups (`subscribe_end.js`).
11. **Thumbnail: PASS (made, `thumb_buddy.jpg`).** Basil, electric purple, WHY TWO BATTERIES?, chip P5.
12. **No items: PASS (stills).** The teacher's paintings only; a buddy never speaks without a moving mouth: ok on the census; on the video
   PENDING.
13. **Shots and timing: PASS on the census** (69 shots, 0 cuts inside lines, 0 crops, longest 9.06 s, 2 moves, every line under 8 s);
   hold_check and shot_rules on the video PENDING (simulated holds all under 10 s, longest 9.0 s).
14. **The file: PENDING** (60 fps render, ffprobe, loudness, decode). The mix: 0 NaN, -16.0 LUFS, ring music x0.10 (PASS).
15. **Science: PASS.** In series = joined in a line, bump (positive terminal) to flat end (negative terminal); more batteries in series,
   brighter bulb (2 / 5 / 8); fewer batteries, less electric current, dimmer, the circuit still closed; one battery turned round shown with
   three batteries (FLAG 2); no electrons, voltage, resistance or energy; never "used up"; "cell" never used; the three card sentences word
   for word.
16. **Spelling list: PENDING (the app).** Six words; four NEED CLIPS (FLAG 4).
17. **Title: PASS.** 91 characters.
18. **Upload: PENDING.** `upload_ex.json` written (a NEW upload; publishAt and playlists 'after' `SET_BY_PARENT`); `--check` not run.
19. **App: PENDING.** `app_moments.json` holds the `no: 25` entry and nine moments (each 64 characters or fewer, none of the banned words),
   re-timed from the built timeline, and the spell-words block; TheOneApp not touched by this build.

## FLAGS for the teacher
From the script:
1. **The strip is not an AB-C sentence:** "Batteries in series must be joined positive terminal to negative terminal." is the plan's goal and
   the brief's exam tip; if the textbook has a wording about turning a battery round, the strip takes it.
2. **One battery turned round is shown with THREE batteries** (the middle one reversed: as dim as one battery). With two batteries, one turned
   round, the bulb would not light, so two are never shown.
3. **"More / less electric current flows"** (the ride, the answer) follows SYL p. 58; the cards keep the AB-C brightness wording.
4. **Four key words NEED CLIPS** (series, positive terminal, negative terminal, brightness); 'average' and 'reliable' reuse existing clips;
   'series' is one general pair for EP25-EP27.
5. **The toy fan is only a prop** (cold open, question, thumbnail); the TV remote is in the side by side; the US remote bridge is in the
   description.
From the build:
- A. **Card readers Pip / Basil / Basil** (the 1 Dec rule: the buddy who learnt it), not the script's "Basil reads all three".
- B. **MY NOTES line 3 added** ("The flat end of a battery is its negative terminal.", correct) to make three statements (1 Dec rule); the
  wrong one stays line 2.
- C. **The shelf pops AVERAGE before RELIABLE** (the order they are said in s105), while the read-along reads reliable, average (the comb's
  order).
- D. **`publishAt` and both playlists' `after` are `SET_BY_PARENT`** (the parent sets them; the EP24 video id is not known at build time).
- E. **The payoff opens on an added INSERT** of Momo's torch (the wire out, the battery back in: CLICK!, GLOW!) before the script's MEDIUM.
- F. **SAFE HANDS sits inside the answer chapter** (no chapter of its own; the eight chapters are the script's, re-timed).
- G. **The built length is 5:09.9**, about 22 s over the script's 4:48 (the voice lines run longer than planned; every shot and hold is
  within the rules). The chapters and the app moments are re-timed to it.

## Next (not done here)
The render (`./run_render.sh` above), the checks on the video (hold_check, shot_rules on the video, camera_motion_check, ffprobe 60 fps,
loudness, frames every 2 s and the cut sheets), the teacher's OK, `publishAt` and the playlists' `after` into `upload_ex.json`, the upload
(`rebuild_and_upload.sh`), TheOneApp (the `no: 25` entry from `app_moments.json`, the spelling list, the four Heart clips) and the vault.

## Result
**Built, checkpoint before the render; not rendered, not uploaded.** Planned length **5:09.9 (309.89 s)**, 1920x1080 at **60 fps** when
rendered, 69 staged shots, 2 camera moves.

## Hold fix and re-render (10 Dec)
- **The failure:** the first render failed `../qa/hold_check.py --max 10` with one hold of **15.0 s** (71.75-86.75): the bump (pale pink),
  the flat end (pale lilac-blue) and the battery train (pale green) were all pale pastel grounds with a white card, so the cuts did not count.
- **The fix (`s2.js` `shotFlat` only; no new cut, voice, timing, wording and science unchanged):** the flat-end insert is on its own **deep
  night-blue ground** (`softGround("#1E2A5E","#34479A")`) with faint white grid lines (`nightGrid`) in place of the white grid card, a soft
  blue light pool under the battery, and a white lead line to THE FLAT END chip; the battery, the red ring and the chips as before. Both
  cuts (pink bump -> night blue, night blue -> green train) are now real picture changes.
- **Re-render:** full (the chunks were already cleared), `node render.js 1 3` + `./finish.sh 1` under `/tmp/explained_render.lock`.
  `/dev/shm/p5ep25ex/p5ep25_ex.mp4`: 309.9 s, 1920x1080, **60/1 fps**, 18594 frames, -16.1 LUFS, 0 decode errors. hold_check: **0 holds
  over 10 s**, longest **8.75 s** (245.50-254.25, card 3). Contact sheet 65-95 s checked.

## Uploaded (10 Dec 2026)
- Hold-fixed render (night-blue flat-end shot): 60/1 fps, 18594 frames; 0 holds over 10 s (longest 8.75 s); 0 decode errors; -16.1 LUFS.
- YouTube: ZW4MNC2Xu6A, private until 2026-12-24T00:00Z (8 am SGT); P5 playlist pos 32 and main Explained pos 143, after P5 EP24 UB1NuVuhOGs, before P5 EP26 Jpw_uX2DzsM.
- App PR: #359, draft (branch explained-p5-ep25-batteries-in-series; merge only after the video is public, 2026-12-24 00:00 UTC).
