# P5 EP26 "Bulbs in Series and Parallel: Dimmer, Separate Paths | Why Are These Bulbs Dim? | P5 EP26": the NEW TheOneApp, Explained episode for P5 EP26. STATE (10 Dec 2026)
Built line for line from the vault script `Plans/videos/P5-new/p5_ep26_explained_script.md` (v5) on the template `../p5ep24ex/` (copied;
never edited any other ep folder). Built with the 1 Dec rules (the 10 % countdown music, the card readers, three MY NOTES statements), the
3 Dec rules (a buddy never speaks without a moving mouth; every speech bubble starts with a capital letter; every insert on its own ground),
the 30 Nov app slot rule and the README's EP22-EP28 rules (the SAFE HANDS badge, the electricity wording, the 'Series and Parallel
Circuits' shelf for EP25-EP28, the moment keys).
**Status: built, checkpoint before the render; not rendered, not uploaded.** Everything up to `./run_render.sh` is done and checked on stills
and the shot census; the render, the checks on the video, the upload and the app are the next steps (see "Next" at the end).
There is NO old P5 video on this topic (no old no. 26): nothing old is touched, no `replaces` / `retire_old` in `upload_ex.json`; the app
gets a new `no: 26` entry (no `was`) right after the new no. 25 on the 'Series and Parallel Circuits' shelf (`app_moments.json`, not yet in
the app).
Shared files used, not changed: `../transitions.js` (style **"zap"** = Spark Zap, no tint), `../subscribe_end.js`, `../qa/*`, `../kit/*`,
`../thumb_v2.js`.
Shared file changed (append only, backward compatible): `../thumb_p4ex.js` (a new `p5ep26ex` entry only, just before the closing `};`).
The places and props: new code art in `p5e26art.js` (every name ends in 526), loaded after `p5e20art.js` in place of `p5e24art.js` (EP24's
art removed from this folder; its real parts and symbols copied in under 526 names): the real parts (`battery526`, `batteryV526`, `bulb526`
in its holder, its glass, filament and glow following the brightness, `clip526`, `wireP526`), the bench circuits on a wooden board
(`seriesBoard526`: n bulbs in a row on ONE loop, brightness `SERLIT526` = 1, .36, .13 for 1, 2, 3 bulbs; `parallelBoard526`: a ladder, each
bulb on its own rung, all equally bright), the standard circuit symbols (`batSym526`, `batSymV526`, `bulbSym526` with a glow), the neat
diagrams (`seriesDiag526`; the parallel ladder `ladderDiag526` with per-branch highlight, flow and trace; `LAD526` the branch paths), the
brightness graphs (`graph526`, series 9, 4, 2 falling; parallel 9, 9, 9 flat; axes "Brightness score" and "Number of bulbs in series /
parallel"), Pip's cardboard model house (`house526`: bedroom, living room and kitchen floors, the battery in the attic, wired as a ladder:
each lamp on its own rung from the one battery; a dark room when its lamp is out; the wiring overlay and per-branch red traces;
`lampHang526`, the loose third lamp `lampLoose526`), the card pictures (`cardPic526`), Momo's easel (`easelM526`, three statements, line 2
wrong, with doodles; the series doodle redrawn equally dim on the fix), the SAFE HANDS badge (`safe526` with `warn526`, `socket526`) and a
watering can (`wateringCan526`). EP14's Help Desk (`desk514` on the void deck `vdv2`) is the cold open and payoff set. No logos anywhere.
**The circuit symbols (Q17, the teacher, 30 Nov; as EP24):** a battery = a long thin line (+) and a short thick line (−); a bulb = a circle
with a cross; wires = straight lines with square corners. P5 words only: no electrons, voltage, resistance or energy; brightness only (no
current numbers; the graph's "brightness score" 9, 4, 2 is the script's). "Electricity flows" first (z102), then "electric current" (r104).

## THE COLD OPEN AND THE PAYOFF
- **Pip's action:** frame 0: the void deck Help Desk; Pip big by his cardboard model house (two lamps glowing, the kitchen dark), pushing a
  third little lamp away (NOPE!); behind, propped on the desk, the class's two-bulb series circuit (both dim) and a two-bulb parallel circuit
  (both bright) (the script's FLAG 1: the only side-by-side of the two in the first frame); WHY ARE THESE / BULBS DIM? in frame 0. Pip "No
  third lamp! Then they'd all have to share, and everything goes dim."; Momo "Pip, what are you doing?"; Basil (close-up, three dark lamps in
  a panel) "Wise. Too many lamps, and the battery gives up. Obviously."; Momo (pointing at the dark kitchen) "Hmm. But the house needs a
  kitchen light."; Heart (16.8 s) "Hello, I'm Heart! Hmm... why are some bulbs dim? Let's investigate!".
- **The payoff:** an INSERT of the model house at the Help Desk (4:10, the third lamp drops onto the kitchen's own branch: CLICK!; it glows
  and the first two stay just as bright: GLOW!, JUST AS BRIGHT), then the MEDIUM: Pip beside his lit house: "So THAT's how! Its own path, and
  all three lamps are just as bright!" (ITS OWN PATH).
- **The spot the mistake is a different misconception** (cold open: more lamps must share, so all go dim; Momo's notes: in series the first
  bulb uses up the current). Pip (the cold-open buddy) picks his wrong idea (card 1, dimmer: they share); Momo 2 (right: each has its own
  road); Basil 3 (they go out). Score YOU +1 for crossed arms; YOU +1 and Momo +1 for card 2; best YOU 2 : Buddies 1.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged): measured (`qa/ring_music.txt`): ring 1 (43.29-49.29 s) music bus
  -43.4 dB (x0.10); ring 2 (187.03-192.03 s) music bus -43.4 dB (x0.10), ticks + bell about -22 / -21.4 dB, full level.
- **Card readers = the buddy who learnt it** (never Heart, never two cards back to back, each with the reader's own "Say it with me!"):
  - card 1 ("In a series circuit, there is only one path for the electric current to flow.") **Pip** (1:37): he saw the series bulbs all
    get dimmer ("Um... they're all getting dimmer!");
  - card 2 ("The greater the number of bulbs connected in series, the dimmer each bulb will be.") **Momo** (2:39): "Down for series, flat
    for parallel!";
  - card 3 ("When more bulbs are added in parallel, the brightness of each bulb remains the same.") **Pip** (3:51): he learnt it from his
    own wrong pick ("Um... no sharing in parallel. Got it.").
  This is the README's EP26 rotation (card reader Pip; strip reader Basil) with the 1 Dec rule for cards 2 and 3 (build FLAG A).
- **MY NOTES with three statements**, one wrong, on **line 2** (the script's): 1 "In parallel, each bulb has its own path." (correct), 2
  "In series, the first bulb uses up the current, so the next one is dimmer." (the mistake: "the first bulb uses up the current, so the next
  one is dimmer." struck in red, the green rewrite "In series, identical bulbs are equally dim."; the doodle's two bulbs redrawn equally dim;
  Heart "Nothing is used up! The current flows all the way round, so identical bulbs in series are equally dim."), 3 "In series, the bulbs
  are joined one after another." (correct; ADDED at build: the script has two lines, build FLAG B). Momo reads all three and is shy through
  the ring and the fix (her talking painting on "Ooh. Equally dim, not one by one. Noted."). Basil reads the cream MARK SENTENCE strip (6.6's
  first sentence, the same as card 1: the script's FLAG 4).
- **A buddy never speaks without a moving mouth:** no keepPose on any speaking buddy (a speaker's pose goes to "sit", the talking painting,
  from 0.15 s before the line to 0.1 s after); shot_rules "(+) a buddy never speaks without a moving mouth": ok on the census.
- **Every speech bubble starts with a capital letter** (`lib.js` `say()`; checked on the stills).
- **Every insert on its own ground:** the ZOOM IN! steps (cream, mint, lilac, then navy for the falling graph); the side-by-side graphs got
  clearly different grounds (warm cream, deep maroon, sunny yellow) after a hold simulation (below).

## Other build decisions
- The pick: "Here's the big question." Pip's model house big with a wiring overlay (ONE BATTERY; each branch red-traced: OWN PATH, OWN
  PATH); a third lamp drops onto a new branch in the kitchen (CLICK!; A NEW PATH), every lamp under a yellow "?" so nothing of the answer
  shows (THE FIRST TWO?); "What happens to the first two? Dimmer, just as bright, or do they go out?"; cards 1 DIMMER, 2 JUST AS BRIGHT, 3
  THEY GO OUT (DIMMER pops on card 1's reading); the ring (6 s + bell, music at 10 %; the house and a "?" inside); picks Pip 1, Momo 2,
  Basil 3, each with a reason.
- The ZOOM IN! (move 1, onto the bench): the class's bench circuit, two bulbs in series on one loop (ONE AFTER ANOTHER, A SINGLE PATH; SERIES
  pops); the same as a neat diagram with flow dashes round its one loop (ELECTRICITY FLOWS, ONLY ONE PATH); the trio by a low bench with a
  one-bulb circuit and a blank graph on a stand: ZOOM IN!; one bulb beside the graph's first point (GLOW!, SCORE 9); two bulbs (4 EACH);
  three bulbs, all equally dim (ABOUT 2 EACH); Pip's close-up; the falling line red-traced (MORE BULBS, EACH BULB DIMMER); card 1.
- The ride (Spark Zap, `TRS = "zap"`, move 2): SHRINK! onto the battery symbol of a parallel ladder diagram on a big board (PARALLEL pops on
  r101); the trio on a glowing flow dash riding to a junction where the line splits into three (WHOOSH!; Momo "Ooh! The path splits!"); each
  branch highlighted and red-traced in turn, out of the battery and back to it, the riders on the first branch (BACK TO THE BATTERY;
  SEPARATE PATH pops); dashes along every path at once (ZIP!; CURRENT FLOWS, EVERY PATH); one bulb on its own = three in parallel, all
  equally bright (SAME BRIGHTNESS); Basil and Pip on their own branch by its glowing bulb ("Own path. Own glow. Noted."); the trio wave; POP!
  back to size (the POP! origin is the board's upper left and Basil stands at the far side of the board, so the kit puts POP! top middle,
  inside the frame). Every bulb in a closed circuit is lit; flow dashes only in closed circuits.
- Side by side: the two graphs (SERIES, PARALLEL; BRIGHTNESS OF EACH BULB); the series line red-traced (GOES DOWN, MORE BULBS, EACH BULB
  DIMMER); the flat line red-traced (STAYS FLAT; REMAINS THE SAME pops); Momo's close-up with both graphs; card 2.
- The answer: card 2 THE ANSWER; the model house, all three lamps equally bright, each branch red-traced in turn (OWN PATH, SAME
  BRIGHTNESS), the kitchen's new branch ringed (A NEW PATH); YOU +1, Momo +1; Pip's close-up (three equally bright lamps); card 3.
- **SAFE HANDS** (README EP22-EP28, script 3:57): the yellow ⚠ SAFE HANDS badge after card 3: a battery circuit (two bulbs in parallel)
  with a tick (BATTERIES ONLY), then a wall socket with a cross (NEVER TOUCH) (Heart "Safe hands! Try circuits with batteries only, never the
  sockets at home."); Basil's close-up, serious, a watering can kept far from the bench circuit (KEEP APART; "And water and electricity don't
  mix. Ever."; chip WATER AND ELECTRICITY DON'T MIX).
- The shelf is EXACTLY the README's EP25-28 words for this episode (SERIES, DIMMER, PARALLEL, SEPARATE PATH, REMAINS THE SAME). The pops
  follow where each word is first said: DIMMER (36.0 s, the pick's card 1) pops first, then SERIES (69.2), PARALLEL (109.0), SEPARATE PATH
  (119.3), REMAINS THE SAME (153.6); the read-along reads the script's order (series, dimmer, parallel, separate path, remains the same) in
  three shots (build FLAG C).
- No line over 8 s (longest 6.78 s, n104; every other line under 5.6 s). `make_voice.py` needed no new aligner words ("not aligned: []").
- Global names carry 526 (no clash with the other art on the page); s2 names `RB26`, `BENCH`, `STEP`, `SPLIT`, `D27`, `D28`; s3 `A47`, `PY`.
- The upload description: the script's draft, chapters re-timed from the built timeline (each scene start, rounded up: 0:00, 0:24, 1:07,
  1:47, 2:22, 2:49, 3:33, 4:11), the grown-ups line after the first paragraph; NGSS 4-PS3-2 cited; tags as the script. `publishAt` and each
  playlist's 'after' = the placeholder `SET_BY_PARENT` (build FLAG D); `rebuild_and_upload.sh` stops while a placeholder is left.
- Thumbnail: `../thumb_p4ex.js` entry `p5ep26ex`: Pip (his plain painting) big and surprised, a saturated CRIMSON RED burst (P5 EP27 after it
  is Momo on electric blue), WHY SO / DIM? (the question, never the answer: no parallel circuit shown), the two-bulb series circuit with both
  bulbs dim, the loose third lamp and a big ?; chip P5. Made and looked at: `thumb_buddy.jpg` (1280x720; to be git-excluded like EP24's).

## Rebuild
`/home/user/heart-tts/venv/bin/python make_voice.py` -> `python3 build_tl.py 1` -> `node dump_cues.js 1` -> `node song.js 1` ->
`node ../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `node ../kit/shot_check.js . out/shot_census.json .1` ->
`python3 ../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `node qa/face_cover_scan.js p5ep26ex 1 0-291.248` (from
explained2) -> `./run_render.sh` (60 fps) -> the checks on the video; then the upload: `bash rebuild_and_upload.sh` (NOT run). All with
`NODE_PATH=$(npm root -g)`. `voice/` and `out/` are links into /dev/shm/p5ep26ex/, and `audio`, `bg`, `spr` are links into the older
folders (as EP24's); they need lines in `.git/info/exclude` like EP24's (not added by this build: a shared file). If /dev/shm is wiped, run
every step from `make_voice.py` again. `shot_check.js` crashed twice with "Target crashed" while other agents rendered (memory); a re-run
passed.

**The render (NOT run by the build):**
`cd production/workspace/explained2/p5ep26ex && ./run_render.sh`, which runs
`flock /tmp/explained_render.lock` around `node render.js 1 3` (3 tries) then `./finish.sh 1`, with `RENDER_OUT=/dev/shm/p5ep26ex/render`
and `FINAL=/dev/shm/p5ep26ex`; the final file is `/dev/shm/p5ep26ex/p5ep26_ex.mp4` (logs `out/render.log`, `out/finish.log`). Then:
`python3 ../qa/hold_check.py` and `shot_rules.py` on the video, the finish / loudness checks, frames every 2 s and the cut sheets.

## The checks before the render (10 Dec)
- `build_tl.py`: END **291.248 s = 4:51.2** (the script plans about 4:36); scenes: hook 0:00, welcome 0:16.4, pick 0:23.2, lock 0:43.0,
  picks 0:50.2, zoom 1:06.2, ride 1:46.0, side 2:21.5, spot 2:48.5, answer 3:32.9, safe 4:01.0, payoff 4:10.1, home 4:17.5, kwrecap 4:19.2,
  nyk 4:36.4. Every line aligned.
- `dump_cues.js`: 158 sound events, 0 page errors. `song.js`: `out/mix_p1.wav` 291.45 s, -16.0 LUFS; `qa/mix_check.txt`: 0 NaN, peak 0.66.
- `bubble_layout.js`: 36 bubble pages, all placed next to the speaker; `fixbub.py` kept the scene spots of the three "Say it with me!" and
  Momo's n102 / n102b.
- `shot_check.js`: 3045 samples, **67 shots**, 0 page errors.
- `shot_rules.py` (`qa/shot_rules_census.txt`): **SUMMARY: ALL RULES PASS**; 0 cuts inside lines, 0 cropped faces / hats / bubbles /
  sound-words, longest shot 8.99 s, **2 moves**. The first run failed (WHOOSH! and the kit's POP! partly out of frame; Basil cropped in the
  SAFE HANDS close-up, so f102 counted as off screen): moved inside, then it passed.
- `face_cover_scan.js` (`qa/face_cover_scan.txt`): "no face covered".
- **A hold simulation** (the `qa/hold_check.py` method on 2 fps stills from the page, 96x54 grey, blur, 30 % of pixels by more than 14
  levels): found **14.5 s at 142.0-156.5** (the three side-by-side graph shots all on pale grounds with white panels); the series graph got a
  deep maroon ground and the parallel graph a sunny yellow one (`s3.js`), re-simulated: 7.0 s there; longest over the whole episode **9.0 s**
  (173.5, the MY NOTES easel). The real hold_check runs on the video after the render.
- **The visual review:** stills about every 4-6 s over the whole episode (seven sheets), then the key moments (frame 0, the cards, MARK
  SENTENCE 1-3, the arms-crossed ring, the fix, SAFE HANDS, the payoff, the like-and-subscribe end). Found and fixed: the pick's third-lamp
  insert showed the rooms dark (a hint at THEY GO OUT; now every lamp sits under a "?" with the rooms as before); the series bulbs not dim
  enough for two and three bulbs (brightness .36 and .13); unlit bulbs in a closed parallel circuit (now always lit; the branches are
  highlighted instead); the "=" between the one-bulb and three-bulb diagrams; chips under the shelf (EACH BULB DIMMER, GOES DOWN, STAYS
  FLAT, OWN PATH and the SAFE HANDS chip moved down); SCRIBBLE! over a doodle. Stills were in RAM and deleted after the review.

## THE PRE-UPLOAD CHECKLIST (state at the checkpoint before the render)
Copied from the vault's `Reference/Explained-Checklist.md` (19 items). PASS where it can be checked before the render; PENDING where it
needs the video, the upload or the app.

1. **Cold open: PASS (stills, census).** As above; his idea leads to the pick (card 1).
2. **The pick: PASS.** "Here's the big question."; the house, the question, three numbered cards with pictures, the ring (6 s + bell, music
   at 10 %), LOCKED IN!, the four-face score bar; picks with a reason each; the wrong idea rotates (README: Pip 1, Basil 3).
3. **ZOOM IN! (move 1): PASS.** Bulbs added one at a time in series beside the graph; each step on its own ground.
4. **The ride (move 2): PASS (census).** Spark Zap SHRINK! and POP! back; flow dashes only in closed circuits. camera_motion_check PENDING
   (needs the video).
5. **Side by side: PASS.** The series graph and the parallel graph, labelled axes, the lines traced.
6. **Spot the mistake: PASS.** Three statements, line 2 wrong, a different misconception; ring 5 s + bell at 10 % music; YOU +1 only.
7. **The answer and the score: PASS.** Card 2; the house with three equally bright lamps, each branch traced; YOU +1, Momo +1.
8. **Say it with me: PASS.** Three P3 Mark Sentence cards word for word, "1 of 3" to "3 of 3", footer "Primary 5 Science · Systems ·
   Series and Parallel Circuits: bulbs in series and in parallel", readers Pip / Momo / Pip; never Heart; never back to back.
9. **The key-word shelf: PASS (census).** Exactly the README's five; no pop over a face; none in the shelf corner.
10. **The close: PASS.** The payoff (Pip gets it right), SAFE HANDS before it, "Tell someone at home!", the read-along (five), "Now you
   know!", the like-and-subscribe beat for grown-ups (`subscribe_end.js`).
11. **Thumbnail: PASS (made, `thumb_buddy.jpg`).** Pip, crimson red, WHY SO DIM?, chip P5.
12. **No items: PASS (stills).** The teacher's paintings only; a buddy never speaks without a moving mouth: ok on the census; on the video
   PENDING.
13. **Shots and timing: PASS on the census** (67 shots, 0 cuts inside lines, 0 crops, longest 8.99 s, 2 moves, every line under 8 s);
   hold_check and shot_rules on the video PENDING (simulated holds all under 10 s).
14. **The file: PENDING** (60 fps render, ffprobe, loudness, decode). The mix: 0 NaN, -16.0 LUFS, ring music x0.10 (PASS).
15. **Science: PASS.** Series: one path; identical bulbs in series equally dim, dimmer with more bulbs (9, 4, 2); parallel: a separate path
   for each bulb, the brightness of each remains the same (9, 9, 9); nothing is used up; no electrons, voltage, resistance or energy
   anywhere; the three card sentences word for word.
16. **Spelling list: PENDING (the app).** Five words; four NEED CLIPS plus 'series' (EP25's proposed pair) (FLAG 5).
17. **Title: PASS.** 89 characters.
18. **Upload: PENDING.** `upload_ex.json` written (NEW upload, Made for Kids, publishAt and playlists 'after' = `SET_BY_PARENT`); `--check`
   not run.
19. **App: PENDING.** `app_moments.json` holds the `no: 26` entry (len 4:51) and nine moments (each 64 characters or fewer, none of the
   README's banned words), re-timed from the built timeline; TheOneApp not touched by this build.

## FLAGS for the teacher
From the script:
1. **⚠ The Mind Lab poster says "Parallel: Bulbs are brighter" / "Series: Bulbs are dimmer"** (open question Q5). The video says "the
   brightness of each bulb remains the same" for parallel (AB-C 6.3) and only compares the two on the desk in the first frame (series pair
   dim, parallel pair bright). If the teacher updates the poster, the wording will match.
2. **"Remains the same" assumes an ideal battery** (the syllabus model): with a real battery, many bulbs in parallel make it run down faster
   and can dim the bulbs a little. Not said in the video; the description says real batteries run down faster with more bulbs in parallel.
3. **The model house replaces the brief's kitchen lamps** in the pick so that every circuit in the episode is a battery circuit (no mains
   wiring); the idea is the same.
4. **The strip repeats card 1** (6.6's first sentence): it fixes the "used up" idea and is the brief's series line.
5. **Four key words NEED CLIPS** (dimmer, parallel, separate path, remains the same), plus 'series', the general pair proposed in EP25 (one
   clip for EP25-EP27). The app entry, spelling list and clips are NOT done by this build.
From the build:
- A. **Card readers Pip / Momo / Pip** (the 1 Dec rule: the buddy who learnt it; the README's EP26 card reader is Pip), not one reader for
  all three.
- B. **MY NOTES line 3 added** ("In series, the bulbs are joined one after another.", correct) to make three statements (1 Dec rule); the
  wrong one stays line 2.
- C. **The shelf pops DIMMER first** (it is first said at the pick's card 1), so the shelf order differs from the read-along order.
- D. **`publishAt` and the playlists' 'after' are `SET_BY_PARENT`:** the parent sets the schedule and EP25's video id before the upload.
- E. **The payoff opens on an added INSERT** of the model house (the third lamp clips in: CLICK!, GLOW!) before the script's MEDIUM.
- F. **SAFE HANDS sits inside the answer chapter** (no chapter of its own; the eight chapters are the script's, re-timed).
- G. **The built length is 4:51**, 15 s over the script's planned 4:36 (Heart's pace; the app moments and chapters are re-timed to it).
- H. **The graph's brightness scores** (9, 4, 2 and 9, 9, 9) are the script's illustrative numbers, shown as a "Brightness score", not a
  measurement.

## Next (not done here)
The render (`./run_render.sh` above), the checks on the video (hold_check, shot_rules on the video, camera_motion_check, ffprobe 60 fps,
loudness, frames every 2 s and the cut sheets), the teacher's OK, `publishAt` and EP25's video id into `upload_ex.json`, the upload
(`rebuild_and_upload.sh`), TheOneApp (the `no: 26` entry from `app_moments.json`, the spelling list, the Heart clips) and the vault.

## Result
**Built, checkpoint before the render; not rendered, not uploaded.** Planned length **4:51.2 (291.25 s)**, 1920x1080 at **60 fps** when
rendered, 67 staged shots, 2 camera moves.

## Rendered and uploaded (10 Dec 2026)
- Render: 60/1 fps, 17475 frames; 0 decode errors; -16.1 LUFS, peak -3.8 dBFS; hold_check 0 holds over 10 s (longest 9.0 s at 173.25); like-and-subscribe end (no level chip on the end card, as P6 EP1).
- YouTube: Jpw_uX2DzsM, private until 2026-12-24T10:00Z (6 pm SGT); P5 playlist pos 32 and main Explained pos 143, after P5 EP24 UB1NuVuhOGs (EP25 to be inserted after EP24, before this).
- App PR: #360, draft (branch explained-p5-ep26-series-parallel; merge only after the video is public, 2026-12-24 10:00 UTC).

## v2 (Socratic rewrite), 22 Dec 2026
- Script `script.py` (v1 kept as `script_v1.py`), notes `SCRIPT_v2_socratic.md`. Every line voiced (`make_voice.py`, P5 EP24 v2's; /dev/shm
  had been wiped, so all 144 lines; not aligned: none). Kit ported from P5 EP24 v2 (s1 helpers incl. roundPanel data-obst, act, chipS, host,
  cuWith, picBg/fullPic/objPic, withHost; render.js, song.js, finish.sh, run_render.sh, make_srt.py, lib.js); s2/s3 shot lists rewritten
  for the v2 ids (CU / INSERT alternation with round pictures: serPic, sdPic, ladPic, grPic, gr2Pic, housePic; wrong guesses in grey
  chips; chips always above the picture; Pip hosts the green rewrite, Basil hosts SAFE HANDS). sound_cues.js unchanged (every mark kept).
- Length **9:00.7 (540.72 s)**; 127 shots, 2 camera moves.
- Checks: bubble_layout 121 placed + fixbub; shot_check 0 page errors; shot_rules ALL PASS (pre and on the video); face_cover_scan no face
  covered; hold_check 0 holds over 10 s (longest 9.25 s); camera_motion_check PASS; 1920x1080 60 fps, 32443 frames; -16.1 LUFS, true
  peak -3.6 dBFS; decode errors 0; SRT 245 cues.
- Files: `/home/user/render_store/p5ep26ex_fix/p5ep26_ex.mp4`, `p5ep26_ex.srt`, `p5ep26_thumb.jpg` (= `thumb_buddy.jpg`, WHY SO DIM?).
- Uploaded **nWPDDOuFjtY** (`youtube/fixed_uploads/p5ep26ex.json`): private, publishAt 2026-12-28T00:00:00Z, madeForKids true, embeddable
  and publicStatsViewable true; PLNNQRWTNOoB8 at 36 and PLPfEuT7l4KjI at 147, each right after P5 EP24 v2 boJZCg6khww.
- Old v1 copy **Jpw_uX2DzsM**: read back private, no publishAt (paused), 0 views. The brief treated EP26 as having no old copy, so it was
  LEFT in place (not deleted) and reported.
