# P5 EP27 "One Bulb Out: Series, Parallel, Household Circuits | Why Didn't the Whole Flat Go Dark? | P5 EP27": the NEW TheOneApp, Explained episode for P5 EP27. STATE (10 Dec 2026)
Built line for line from the vault script `Plans/videos/P5-new/p5_ep27_explained_script.md` (v4) on the template `../p5ep24ex/` (copied;
never edited any other ep folder). Built with the 1 Dec rules (the 10 % countdown music, the card readers, three MY NOTES statements), the
3 Dec rules (a buddy never speaks without a moving mouth; every speech bubble starts with a capital letter; every insert on its own ground),
the 30 Nov app slot rule and the README's EP22-EP28 rules (the SAFE HANDS badge, the electricity wording, the 'Series and Parallel
Circuits' shelf).
**Status: built, checkpoint before the render; not rendered, not uploaded.** Everything up to `./run_render.sh` is done and checked on stills
and the shot census; the render, the checks on the video, the upload and the app are the next steps (see "Next" at the end).
There is NO old P5 video on this topic (no old no. 27): nothing old is touched, no `replaces` / `retire_old` in `upload_ex.json`; the app
gets a new `no: 27` entry (no `was`) right after no. 26 on the 'Series and Parallel Circuits' shelf (`app_moments.json`, not yet in the app).
Shared files used, not changed: `../transitions.js` (style **"zap"** = Spark Zap, no tint), `../subscribe_end.js`, `../qa/*`, `../kit/*`,
`../thumb_v2.js`.
Shared file changed (append only, backward compatible): `../thumb_p4ex.js` (a new `p5ep27ex` entry only, after the `p5ep26ex` entry, just
before the closing `};`).
The places and props: new code art in `p5e27art.js` (every name ends in 527), loaded after `p5e20art.js` in place of `p5e24art.js` (EP24's
art removed from this folder; `bat527` and `switch527` are copies of EP24's `battery524` / `switch524` under new names): the bulb in its
holder (`bulb527`: lit, unscrewed and lifted out (`out`), fused (`fused`: the thin filament broken in two, drooping; no smoke or sparks),
empty holder), the series board (`series527`: one loop, a battery, two bulbs; flow dashes only while closed), the parallel ladder
(`parallel527`: two branches, a bulb on each; dashes only on a closed branch), Momo's cardboard toy robot (`robot527` / `robotHead527` /
`eye527`: two bulb eyes; `back` for the cold open; `loop` draws the series loop from the battery in its chest through both eyes; `sw` a
switch in series on the loop; `newEye` the payoff's new bulb twisting in), the SUPER EYE SHOW card (`showCard527`), the HDB flat cut-away
at night (`flat527`: kitchen, living room, bedroom, a fridge; `wire` "series" / "parallel" draws PLAIN DIAGRAM LINES over it, never real
cables), the Help Desk wall screen (`screen527`), the card pictures (`cardPic527`), Basil's easel (`easelB527`, three statements, line 3
wrong), the SAFE HANDS badge (`safe527` with `warn527`, `socket527`, `fitting527`) and the dripping wet towel (`towel527`). EP14's Help
Desk (`desk514` on the void deck `vdv2`) is the cold open and payoff set. No logos anywhere.
**P5 words only:** "electricity flows" first (z102), then "electric current" (z105, n106, a102); "fuses" is the bulb's word (a broken
filament: no plug fuses, no circuit breakers); no electrons, voltage, resistance or energy anywhere; "cell" never used. Standard
primary-school pictures: a battery (+ / − marked), bulbs in holders, a lever switch.

## THE COLD OPEN AND THE PAYOFF
- **Momo's action:** frame 0: the void deck Help Desk; Momo big by her cardboard toy robot, its face turned AWAY from us (its eyes give
  nothing away), the SUPER EYE SHOW card propped in front of it, the HDB flat on the wall screen (kitchen dark, the rest lit); WHY DIDN'T THE
  WHOLE / FLAT GO DARK? and PING! in frame 0. Momo "One eye bulb fused! The other gets its share now. Super bright eye show!"; Basil "Momo,
  what are you doing?"; Pip "Um... its own bulb is fine. It just stays the same?" (his close-up with the right eye lit in a round panel);
  Heart (0:14.3) "Hello, I'm Heart! Hmm... what happens when one bulb goes out? Let's investigate!".
- **The payoff:** an INSERT of the robot close at the Help Desk (4:25, a new bulb twists into its dark eye: TWIST!, both eyes light:
  GLOW!), then the MEDIUM: Momo beside her robot: "So THAT's how! A new bulb closes the gap. Both eyes shine again!" (BOTH EYES SHINE).
- **The spot the mistake is a different misconception** (cold open: the other bulb gets its share, so it is brighter; Basil's notes:
  removing one bulb always switches off all the others). Momo (the cold-open buddy) picks her wrong idea (card 3, it gets brighter); Pip 2
  (it stays lit); Basil 1 (right). Score YOU +1 and Basil +1 for card 1; YOU +1 for crossed arms; best YOU 2 : Buddies 1.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged): measured (`qa/ring_music.txt`): ring 1 (42.41-48.41 s) music bus
  -43.5 dB (x0.10); ring 2 (186.57-191.57 s) music bus -43.7 dB (x0.10), ticks + bell about -22.0 / -21.4 dB, full level.
- **Card readers = the buddy who learnt it** (never Heart, never two cards back to back, each with the reader's own "Say it with me!"):
  - card 1 ("Electrical appliances in household circuits are usually connected in parallel.") **Momo** (2:42.9): she learnt it in the
    side by side ("Lights stay on, and the fridge stays cold!");
  - card 2 ("When one bulb in parallel arrangement fuses or is removed, the other bulbs remain lit as the circuit still forms a closed
    circuit.") **Basil** (3:32.3): his notes said the opposite ("Hmm. Not always. Only in series. Noted.");
  - card 3 ("When one bulb in series arrangement fuses or is removed, the other bulbs will not remain lit as the circuit forms an open
    circuit.") **Pip** (4:05.2): he learnt it from his own wrong pick ("Um... one path, one gap, all dark. Got it.").
  Cards 2 and 3 are one sentence read in **two breaths** (the script): two voice lines (m102 + m102b, m103 + m103b, 0.9 s apart), the card
  held whole (the card's text is both halves: `joinLine` in `s3.js`), a cut between the halves to a second framing (the card at the left,
  the reader's disc at the right), so no shot is over 10 s and no line over 8 s. The script has Momo read all three; the 1 Dec rule was
  applied instead (build FLAG A).
- **MY NOTES with three statements**, one wrong, on **line 3** (EP22 line 1, EP23 line 2, EP24 line 2): 1 "A bulb that fuses has a broken
  filament." (correct), 2 "Bulbs in series are joined on one path." (correct; ADDED at build: the script has two lines, build FLAG B), 3
  "Removing one bulb always switches off all the others." (the mistake, moved from the script's line 2 to line 3 for the rotation: "always
  / switches off all the others." struck in red, the green rewrite "Removing one bulb in parallel leaves the others lit." (FLAG 1); the
  ladder doodle's other bulb lights; Heart "Only in series! In parallel, the other bulbs stay lit."). Basil reads all three and is shy
  through the ring and the fix (his talking painting on "Hmm. Not always. Only in series. Noted."). Pip reads the cream MARK SENTENCE strip
  (6.6's second sentence: "A gap in one path does not stop the flow of the current through the other paths.").
- **A buddy never speaks without a moving mouth:** no keepPose on any speaking buddy (a speaker's pose goes to "sit", the talking painting,
  from 0.15 s before the line to 0.1 s after); shot_rules "(+) a buddy never speaks without a moving mouth": ok on the census.
- **Every speech bubble starts with a capital letter** (`lib.js` `say()`; checked on the stills; "two!" in "One! Two!" is the NYK card's
  word, not a bubble).
- **Every insert on its own ground:** inserts that follow each other alternate light and deep grounds (zoom: cream, deep teal; cream,
  deep navy; ride: lilac, deep navy; side: cream, deep navy, mint, deep plum); the hold simulation (below) found no hold over 8 s.

## Other build decisions
- The pick: "Here's the big question." Momo's robot big, two lit bulb eyes, the series loop drawn over it from the battery in its chest
  through both eyes (TWO EYE BULBS, ONE LOOP; SERIES pops); the robot's head close: one eye's thin filament snaps, that eye dark, the break
  ringed (THIN FILAMENT; FUSES pops), a ? over the other eye (THE OTHER EYE?); "What happens to the other eye?"; cards 1 IT GOES OUT, 2 IT
  STAYS LIT, 3 IT GETS BRIGHTER; the ring (6 s + bell, music at 10 %); picks Pip 2, Momo 3, Basil 1, each with a reason.
- The ZOOM IN! (move 1, onto a bulb holder): two bulbs in series on a board, both lit (TWO BULBS, BOTH LIT, IN SERIES); the one path traced
  in red (ELECTRICITY FLOWS, ONE PATH, THROUGH BOTH BULBS); the trio by the board on its stand ("Now unscrew one bulb. ZOOM IN!"); the bulb
  unscrews and lifts out (TWIST!), the empty holder ringed (BULB REMOVED, A GAP; OPEN CIRCUIT pops); the whole board dark, no dashes
  (NO ELECTRIC CURRENT, BULBS LEFT LIT: 0); Pip's close-up ("one out, all out!"); a fused bulb back in the holder, the broken filament
  ringed (WHEN A BULB FUSES, BROKEN FILAMENT, A GAP).
- The ride (Spark Zap, `TRS = "zap"`, move 2): the parallel board on a stand (PARALLEL pops); SHRINK! onto its battery; the trio on a
  glowing flow dash, the line forking ahead (WHOOSH!, TWO PATHS; Momo "Ooh! Two paths again!"); the ladder big, dashes along each separate
  path, through each bulb (GLOW!, PATH 1, PATH 2; the riders on our path); the other bulb lifts out, its path's dashes stop, the gap ringed
  (TAKEN OUT, A GAP); our path traced, still lit, dashes still running (OUR PATH, OUR BULB: LIT; CLOSED CIRCUIT pops); Basil and Pip at a
  corner, our bulb glowing ("Our path, still closed. Noted."); the trio wave; POP! back to size by the board (the other holder empty).
- The side by side: two flats side by side, plain diagram lines over each (IN SERIES: one loop; IN PARALLEL: a branch to each room and the
  fridge); the series flat: the kitchen bulb fuses and every light goes dark, the fridge too (ONE BULB OUT, EVERY LIGHT: DARK); the
  parallel flat: the kitchen bulb fuses, only its branch stops (ITS OWN PATH, THE OTHERS STAY ON); a block of flats at night, every flat lit
  (USUALLY IN PARALLEL; HOUSEHOLD CIRCUITS pops); Momo's close-up with the fridge and the lit room; the toy robot's loop with a switch on it:
  open (CLICK!), both eyes dark; closed (CLICK!), both lit (IN A TOY, SWITCH IN SERIES, ONE SWITCH CONTROLS BOTH: build FLAG C); card 1.
- The answer: card 1 THE ANSWER; the robot's series loop, the left eye fused, both eyes dark, no dashes, the broken filament ringed (THE
  FUSED BULB, A GAP, OPEN CIRCUIT, NO CURRENT FLOWS); YOU +1, Basil +1; Pip's close-up; card 3.
- **SAFE HANDS** (README EP22-EP28, script 3:58.8): the yellow ⚠ SAFE HANDS badge after card 3: a wall socket and a ceiling light fitting,
  each with a red cross (A SOCKET, A LIGHT FITTING; chip ASK AN ADULT) (Heart "Safe hands! Never open a socket or a light fitting. Leave it
  to an electrician."); Momo's close-up beside a dripping wet towel ("And water and electricity don't mix!"; chip WATER AND ELECTRICITY
  DON'T MIX). It sits inside the answer chapter (build FLAG F).
- The shelf is EXACTLY the P5 spelling list 27 (SERIES, PARALLEL, FUSES, OPEN CIRCUIT, CLOSED CIRCUIT, HOUSEHOLD CIRCUITS). The pops follow
  where each word is first said: SERIES (26.8 s), FUSES (30.4), OPEN CIRCUIT (81.8), PARALLEL (99.4), CLOSED CIRCUIT (117.9), HOUSEHOLD
  CIRCUITS (147.7); the read-along reads the script's order (series, parallel, fuses, open circuit, closed circuit, household circuits) in
  three shots (build FLAG D: the shelf's order is the pop order, the read-along the script's).
- No line over 8 s (longest 6.28 s, h005; every buddy line under 6 s). Aligner words added to `make_voice.py` EXTRA: "uh-oh", "unscrew",
  "eye's", "fused".
- Global names carry 527; s2 names that clashed with older art were renamed (`RB27`).
- The upload description: the script's draft, chapters re-timed from the built timeline (each scene start, rounded up), the grown-ups line
  after the first paragraph; NGSS 4-PS3-2, 3-5-ETS1-1 cited (the US holiday lights and the Thematic activity are in the description only,
  never on screen: FLAG 3); tag "grade 5 science". `publishAt` and both playlists' `after` = the placeholder `SET_BY_PARENT` (build FLAG E).
- Thumbnail: `../thumb_p4ex.js` entry `p5ep27ex`: Momo (momo_v2_surprised) big, a saturated ELECTRIC BLUE burst (EP26 before it is Pip on
  crimson), WHOLE FLAT / DARK? (the question, never the answer: no wiring shown), the HDB flat cut-away at night, its kitchen bulb out and
  the other rooms lit, and a big ?; chip P5. Made and looked at: `thumb_buddy.jpg` (1280x720; git-exclude it like EP24's).
- Length: **5:10.7 (310.68 s)**, about 22 s longer than the script's estimate (4:49): the added MY NOTES line, the two-breath cards and the
  pacing of the 3 Dec rules (pre/post gaps, the 2.4 s key-word holds).

## Rebuild
`/home/user/heart-tts/venv/bin/python make_voice.py` -> `python3 build_tl.py 1` -> `node dump_cues.js 1` -> `node song.js 1` ->
`node ../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `node ../kit/shot_check.js . out/shot_census.json .1` ->
`python3 ../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `node qa/face_cover_scan.js p5ep27ex 1 0-310.68` (from
explained2) -> `./run_render.sh` (60 fps) -> the checks on the video; then the upload: `bash rebuild_and_upload.sh` (NOT run). All with
`NODE_PATH=$(npm root -g)`. `voice/` and `out/` are links into /dev/shm/p5ep27ex/, and so are the `audio`, `bg`, `spr` links (to
`../p4ep03/audio`, `../p4ep03/bg`, `../p4ep02/spr`). Git-exclude (as EP24): `p5ep27ex/out`, `voice`, `_art*`, `_shot.js`, `audio`, `bg`,
`spr`, `thumb_buddy.jpg`, `__pycache__`. If /dev/shm is wiped, run every step from `make_voice.py` again.

**The render (NOT run by the build):**
`cd production/workspace/explained2/p5ep27ex && ./run_render.sh`, which runs
`flock /tmp/explained_render.lock` around `node render.js 1 3` (3 tries) then `./finish.sh 1`, with `RENDER_OUT=/dev/shm/p5ep27ex/render`
and `FINAL=/dev/shm/p5ep27ex`; the final file is `/dev/shm/p5ep27ex/p5ep27_ex.mp4` (logs `out/render.log`, `out/finish.log`). Then:
`python3 ../qa/hold_check.py` and `shot_rules.py` on the video, the finish / loudness checks, frames every 2 s and the cut sheets.

## The checks before the render (10 Dec)
- `build_tl.py`: END **310.68 s = 5:10.7**; scenes: hook 0:00, welcome 0:13.9, pick 0:21.5, lock 0:42.1, picks 0:49.3, zoom 1:05.8, ride
  1:36.8, side 2:12.1, spot 2:50.1, answer 3:43.0, safe 4:16.2, payoff 4:25.1, home 4:33.2, kwrecap 4:35.0, nyk 4:55.9. Every line
  aligned ("not aligned: []"); 601 words.
- `dump_cues.js`: 172 sound events, 0 page errors. `song.js`: `out/mix_p1.wav` 310.88 s, -16.0 LUFS; `qa/mix_check.txt`: 0 NaN, peak 0.66.
- `bubble_layout.js`: 35 bubble pages, all placed next to the speaker; `fixbub.py` kept the scene spots of the three "Say it with me!" and
  Basil's n102 / n102b.
- `shot_check.js`: 3243 samples, **69 shots**, 0 page errors.
- `shot_rules.py` (`qa/shot_rules_census.txt`): **SUMMARY: ALL RULES PASS**; 0 cuts inside lines, 0 cropped faces / hats / bubbles /
  sound-words, longest shot 8.08 s (the read-along's first card), **2 moves**. (Close-up headroom notes are information only, as EP24.)
  The first page load failed on a name clash (`RB` already declared by older art): renamed `RB27`.
- `face_cover_scan.js` (`qa/face_cover_scan.txt`): "no face covered".
- **A hold simulation** (the `qa/hold_check.py` method on 2 fps stills from the page, 96x54 grey, blur, 30 % of pixels by more than 14
  levels): longest hold **8.0 s** (14.0-22.0, the welcome wide; and 162.5-170.5, card 1), then 7.0 s; none over 10 s. The real
  hold_check runs on the video after the render.
- **The visual review:** a still at 65 % of every shot (69, eight sheets), then the key moments (frame 0, the cold open, the FUSES insert,
  each MARK SENTENCE card and both second breaths, SPOT THE MISTAKE, the ring, the fix, the answer's robot, SAFE HANDS with ASK AN ADULT,
  the payoff insert and medium, the like-and-subscribe end, the flats). Found and fixed: the robot's head still glowing while its loop was
  open (the head's eyes now follow the loop); the shelf over the flats, the answer's chips and the towel (those shots send the shelf away,
  the towel moved left); the corner bulb in the score-bar corner (moved down the line). Stills were in RAM and deleted after the review.

## THE PRE-UPLOAD CHECKLIST (state at the checkpoint before the render)
Copied from the vault's `Reference/Explained-Checklist.md` (19 items). PASS where it can be checked before the render; PENDING where it
needs the video, the upload or the app.

1. **Cold open: PASS (stills, census).** As above; her idea leads to the pick (card 3); the robot faces away, so nothing is given away.
2. **The pick: PASS.** "Here's the big question."; the robot and its series loop, the fused eye close, the question, three numbered cards
   with pictures, the ring (6 s + bell, music at 10 %), LOCKED IN!, the four-face score bar; picks with a reason each; the wrong ideas
   rotate (Pip 2 stays lit, Momo 3 brighter).
3. **ZOOM IN! (move 1): PASS.** The series board, the one path, the bulb out, the gap ringed, all dark; the fused bulb's broken filament;
   each insert on its own ground.
4. **The ride (move 2): PASS (census).** Spark Zap SHRINK! and POP! back; flow dashes only on closed paths; the other path's gap stops only
   its own dashes. camera_motion_check PENDING (needs the video).
5. **Side by side: PASS.** A flat in series and a flat in parallel (diagram lines only), one bulb out in each; the block of flats; the toy
   switch.
6. **Spot the mistake: PASS.** Three statements, line 3 wrong, a different misconception; ring 5 s + bell at 10 % music; YOU +1 only.
7. **The answer and the score: PASS.** Card 1; the robot's loop open at the fused filament, no dashes, both eyes dark; YOU +1, Basil +1.
8. **Say it with me: PASS.** Three Mark Sentence cards word for word, "1 of 3" to "3 of 3", footer "Primary 5 Science · Systems · Series
   and Parallel Circuits: when one bulb goes out", readers Momo / Basil / Pip (cards 2 and 3 in two breaths); never Heart; never back to back.
9. **The key-word shelf: PASS (census).** Exactly spelling list 27 (six); no pop over a face; none in the shelf corner.
10. **The close: PASS.** The payoff (both eyes shine again), SAFE HANDS before it, "Tell someone at home!", the read-along (six), "Now you
   know!", the like-and-subscribe beat for grown-ups (`subscribe_end.js`).
11. **Thumbnail: PASS (made, `thumb_buddy.jpg`).** Momo, electric blue, WHOLE FLAT DARK?, chip P5; EP26 before it is Pip on crimson.
12. **No items: PASS (stills).** The teacher's paintings only; a buddy never speaks without a moving mouth: ok on the census; on the video
   PENDING.
13. **Shots and timing: PASS on the census** (69 shots, 0 cuts inside lines, 0 crops, longest 8.08 s, 2 moves, every line under 8 s);
   hold_check and shot_rules on the video PENDING (simulated holds all 8.0 s or under).
14. **The file: PENDING** (60 fps render, ffprobe, loudness, decode). The mix: 0 NaN, -16.0 LUFS, ring music x0.10 (PASS).
15. **Science: PASS.** Series: one path; a removed or fused bulb leaves a gap, the circuit is open, no current flows, the other bulb goes
   out. Parallel: separate paths; a gap in one path stops only that path; the other stays a closed circuit, its bulb lit (no brighter).
   Household circuits usually in parallel; a toy switch in series with what it controls; no electrons, voltage, resistance or energy;
   "cell" never used; the three card sentences and the strip word for word.
16. **Spelling list: PENDING (the app).** Six words; fuses and household circuits NEED CLIPS, plus the shared pairs (FLAG 4).
17. **Title: PASS.** 97 characters.
18. **Upload: PENDING.** `upload_ex.json` written (NEW upload, Made for Kids, publishAt and playlist places `SET_BY_PARENT`); `--check`
   not run.
19. **App: PENDING.** `app_moments.json` holds the `no: 27` entry (len 5:11) and nine moments (each 64 characters or fewer, none with
   "not", "no", "never" or "mistake"), re-timed from the built timeline; TheOneApp not touched by this build.

## FLAGS for the teacher
From the script:
1. **"Removing one bulb in parallel leaves the others lit"** (the green rewrite) is the script's short form of 6.5's first sentence, which
   the cards then give word for word.
2. **Homes are shown only as diagram overlays** (plain lines over the flat, never real cables): real household wiring has switches,
   fuses and circuit breakers beyond P5, so the video says "usually connected in parallel" (TLG) and nothing more.
3. **The toy switch** (bench 6.6) is one line in the side by side; the US bridge (old holiday lights in series) and the Thematic activity
   "Working together!" are in the description only.
4. **Two key words NEED CLIPS** (fuses, household circuits), plus the general pairs proposed earlier: 'series' (EP25), 'parallel' (EP26),
   'open circuit' and 'closed circuit' (EP22), one clip each. 'fuse' has an older pair about reproductive cells (P5 EP4), the other
   meaning, and a different word form.
From the build:
- A. **Card readers Momo / Basil / Pip** (the 1 Dec rule: the buddy who learnt it), not the script's "Momo reads all three"; cards 2 and 3
  read in two breaths with a cut between the halves.
- B. **MY NOTES line 2 added** ("Bulbs in series are joined on one path.", correct) to make three statements (1 Dec rule); the wrong one
  moved to line 3 for the rotation (EP23 and EP24 had it on line 2).
- C. **The toy switch is drawn on the robot's own series loop**, so one switch controls BOTH eye bulbs (the robot's eyes are in series);
  Heart says "put a switch in series with the bulb it should control". If the teacher wants one bulb and one switch, the insert can be a
  single-bulb toy instead.
- D. **The shelf pops in the order first said** (SERIES, FUSES, OPEN CIRCUIT, PARALLEL, CLOSED CIRCUIT, HOUSEHOLD CIRCUITS), so its order
  differs from the read-along order (the script's).
- E. **publishAt and both playlists' 'after' are `SET_BY_PARENT`** in `upload_ex.json`: set the schedule and the previous episode's video
  id before the upload.
- F. **SAFE HANDS sits inside the answer chapter** (no chapter of its own; the eight chapters are the script's, re-timed).
- G. **The payoff opens on an added INSERT** of the robot close (the new bulb twists in: TWIST!, both eyes light: GLOW!) before the script's
  MEDIUM, so the bulb going in is seen (as EP24's FLAG E).
- H. **Length 5:10.7**, about 22 s over the script's 4:49 estimate (see Other build decisions).

## Next (not done here)
The render (`./run_render.sh` above), the checks on the video (hold_check, shot_rules on the video, camera_motion_check, ffprobe 60 fps,
loudness, frames every 2 s and the cut sheets), the teacher's OK, the publishAt and the previous episode's video id into `upload_ex.json`,
the upload (`rebuild_and_upload.sh`), TheOneApp (the `no: 27` entry from `app_moments.json`, spelling list 27, the Heart clips) and the
vault.

## Result
**Built, checkpoint before the render; not rendered, not uploaded.** Planned length **5:10.7 (310.68 s)**, 1920x1080 at **60 fps** when
rendered, 69 staged shots, 2 camera moves.

## Rendered and uploaded (10 Dec 2026)
- Render: 60/1 fps, 18641 frames; 0 decode errors; -16.1 LUFS, peak -1.7 dBFS; hold_check 0 holds over 10 s (longest 7.5 s); like-and-subscribe end.
- YouTube: rEVlk_AuaHs, private until 2026-12-25T00:00Z (8 am SGT); P5 playlist pos 34 and main Explained pos 145, after P5 EP26 Jpw_uX2DzsM.
- App PR: #361, draft (branch explained-p5-ep27-one-bulb-out; merge only after the video is public, 2026-12-25 00:00 UTC).

## v2 (Socratic rewrite), 22 Dec 2026
- Script `script.py` (v1 kept as `script_v1.py`), notes `SCRIPT_v2_socratic.md`: 139 lines (70 new, 21 changed). Every line voiced
  (`make_voice.py`, P5 EP26 v2's plus EP27's extra words; not aligned: none). Kit ported from P5 EP26 v2 (s1 helpers: roundPanel data-obst,
  act, chipS, host, cuWith, picBg/fullPic/objPic, withHost, CU/chipOver/askChip; render.js, song.js, finish.sh, run_render.sh, make_srt.py,
  lib.js, rebuild_and_upload.sh). Shot lists rewritten for the v2 ids in s1 (pick), s2 (zoom, ride) and s3 (side, spot, answer, safe):
  every buddy line in a close-up with a round picture (robPic, headPic, eyePic, serPic, serTracePic, parPic, bulbPic, flatPic, sockPic,
  fitPic, warnPic), Heart's questions on inserts with blue ask chips, wrong guesses in grey chips, chips always above the picture. New
  inserts: shotEyeOut, shotEyeIn (pick), shotParBig (ride), shotToy ask/open/shut (side), shotWarn (safe); Momo hosts the green fix (n104).
- The brief's optional trims (z132-z135, s130-s133) do not apply: those ids are not in the EP27 script.
- First render failed the video checks (a hold 224-235 s at the shrink; a cut r102->r103 changing 33 %; five shots read as camera moves:
  the eye push-in, Momo's fridge CU, the toy switch opening in shot, the answer score WIDE, the SAFE HANDS spring). Fixed: r100f on its own
  insert (IN PARALLEL), r103 on shotParBig (WHICH WAY?), the eye held still, the fridge as a cuWith CU, the toy shown already open, Momo arms
  crossed in the score WIDE, the badge without the spring. Second render: all passed but the r102->r103 cut (32 %: the rush and the
  circuit both on squared paper); r103's circuit moved to a navy ground with its wooden board (96 % at the cut on stills). Third render.
- Length **9:39.0 (579.04 s)**; 138 shots, 2 camera moves (the zoom, the Spark Zap shrink).
- Checks (third render): bubble_layout 134 placed + fixbub; shot_check 0 page errors; shot_rules ALL PASS (pre and on the video);
  face_cover_scan no face covered; hold_check 0 holds over 10 s (longest 8.5 s); camera_motion_check PASS (2 moves); 1920x1080 60 fps,
  34743 frames; -16.1 LUFS, peak -3.7 dBFS; decode errors 0; SRT 253 cues.
- Files: `/home/user/render_store/p5ep27ex_fix/p5ep27_ex.mp4`, `p5ep27_ex.srt`, `p5ep27_thumb.jpg` (= `thumb_buddy.jpg`, WHOLE FLAT DARK?).
- Uploaded **YxtppB4y3ng** (`youtube/fixed_uploads/p5ep27ex.json`): read back private, publishAt 2026-12-29T00:00:00Z, madeForKids true,
  embeddable and publicStatsViewable true, 9:40; PLNNQRWTNOoB8 at 37 and PLPfEuT7l4KjI at 148, each right after P5 EP26 v2 nWPDDOuFjtY.
- Old v1 copy **rEVlk_AuaHs**: read back private, no publishAt, 0 views. The parent session said delete nothing, so it was LEFT in place
  and reported.
