# P5 EP23 "Electrical Conductors and Insulators: Metal, Rubber | Which Spoon Lights the Bulb? | P5 EP23": the NEW TheOneApp, Explained episode for P5 EP23. STATE (10 Dec 2026)
Built line for line from the vault script `Plans/videos/P5-new/p5_ep23_explained_script.md` (v6) on the template `../p5ep21ex/` (copied; never
edited p4ep* or any other p5ep* / p6ep* folder: P5 EP22, P5 EP24 and P6 EP1-3 were built at the same time in their own folders). Built with
the 1 Dec rules (the 10 % countdown music, the card readers, three MY NOTES statements), the 3 Dec rules (a buddy never speaks without a
moving mouth; every speech bubble starts with a capital letter; every insert on its own ground), the README's EP22-EP28 rules (the ⚠ SAFE
HANDS badge, the electricity wording, the "Electrical Systems" shelf and footer) and the 30 Nov app slot rule.
**Status: built, checkpoint before the render; not rendered, not uploaded.**
There is NO old P5 video on this topic (no old no. 23): nothing old is touched, no `replaces` / `retire_old` in `upload_ex.json`; the app gets a
new `no: 23` entry (no `was`) right after the new no. 22 on the 'Electrical Systems' shelf (data below; TheOneApp NOT touched in this build).
Shared files used, not changed: `../transitions.js` (style **"zap"** = Spark Zap, the theme map's style for electricity), `../subscribe_end.js`,
`../qa/*`, `../kit/*`.
Shared file changed (append only): `../thumb_p4ex.js` (a new `p5ep23ex` entry only, after `p5ep22ex`).
Local only (not in the repo): 8 lines appended to `.git/info/exclude` (p5ep23ex out, voice, audio, bg, spr links, thumb_buddy.jpg, `_art*`,
`_shot.js`), as the template does.
The places and props: new code art in `p5e23art.js` (every name ends in 523), loaded after `p5e20art.js` (EP21's `p5e21art.js` not loaded):
the test objects (`OBJ523`: steel spoon, plastic spoon, aluminium foil, rubber eraser, wooden ice-cream stick, copper wire, iron nail, paper
clip, rubber band, cloth strip, glass marble; each true to its material, no pencil lead anywhere), the circuit tester (`tester523`: EP22's
`battery22d` battery holder, wires, a bulb in its holder (`bulb523`), two crocodile clips (`croc523`) and the test gap; `o.loose` pulls the
black clip off the object (the cold open), `o.hi` lights a part, `o.still` freezes the dashes grey), the trays (`tray523`, the canteen's
`spoonTray523`), the cut wire end (`wireEnd523`, `WIRE523` trace paths), the unplugged charger (`charger523`, `CHG523`), the wall socket
(`socket523`), the big tick and cross, the SAFE HANDS badge (`safeBadge523`), the cup of water (`cup523`), the card pictures (`cardPic523`),
Momo's easel (`easelM523`, three statements, line 2 wrong) and the ride (`micro523`, `dash523`, `spoonBridge523`). EP22's electricity kit
was being built at the same time, so only its battery holder (`ep22dare.js`, already in the template) is reused. No logos anywhere.
P5 words only: electrical conductor / electrical insulator in full every time, electric current, closed circuit, metal, plastic, rubber;
never electrons, voltage or resistance. Flow dashes only in a closed circuit (a metal in the gap) and they stop everywhere at once when the
plastic goes in; no sparks or flames in the art (the Spark Zap transition is the shared kit's); nobody touches a socket.

## THE COLD OPEN AND THE PAYOFF
- **Pip's action:** frame 0: the void deck Help Desk close: the test gap big (the bulb out of frame), Pip beaming on the desk top, the wooden
  ice-cream stick in the red clip and the black clip wobbling near its far end (never closed: the bulb's answer is not given away), the
  canteen tray with a steel spoon and a plastic spoon at the left; WHICH SPOON / LIGHTS THE BULB? and CLIP! in the first frame. Pip: "This
  stick is thin, like a wire. So it'll carry the electricity. Easy!"; Momo and Basil have come in (a cut, no walk poses): Momo: "Pip, what are
  you doing?"; Basil (close-up, an eraser beside him): "Try my eraser. Tyres carry cars, so it'll carry electricity."; Momo (close-up, the stick
  and the eraser in a round panel): "Hmm. A stick and an eraser?"; Heart (17.1 s): "Hello, I'm Heart! Hmm... which spoon will light the bulb?
  Let's investigate!" (the trio wave).
- **The payoff:** a short WIDE back at the Help Desk (4:34): Pip clips the canteen's steel spoon into the gap (CLINK!), the bulb glows (GLOW!),
  the plastic spoon on the tray; then the MEDIUM: Pip by the lit tester: "So THAT's how! The steel spoon is metal, so the bulb lights!"
- **The spot the mistake is a different misconception** (cold open: thin like a wire; Momo's notes: shiny means conductor). Pip (the cold-open
  buddy) picks his wrong idea (card 3, the stick); Basil 2 (the eraser: tyres carry cars); Momo 1 (right). Score YOU +1 (crossed arms), then
  YOU +1 and Momo +1 for card 1: YOU 2 : Momo 1.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged): `qa/ring_music.txt`: ring 1 (41.79-47.79 s) music bus -43.3 dB (would
  be -23.3 dB at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB; ring 2 (207.65-212.65 s) music bus -43.5 dB (-23.5 dB: x0.10), ticks +
  bell -21.4 dB. The mix: 319.31 s, -16.0 LUFS, no NaN.
- **Card readers = the buddy who learnt it** (never Heart, never two cards back to back, each with the reader's own "Say it with me!"):
  - card 1 ("Materials can be electrical conductors or insulators.") **Basil** (2:26, after the ride): his rubber pick met an insulator
    ("No way through. Noted.");
  - card 2 ("Materials that do not allow current to flow through them are called electrical insulators.") **Momo** (2:58, after the side by
    side): "Metal inside, plastic outside!";
  - card 3 ("Electrical conductors allow current to flow through them in a closed circuit.") **Pip** (4:14, after the answer): the answer puts
    his stick pick right. (FLAG 6.)
- **MY NOTES with three statements**, one wrong, on **line 2** (EP21 line 3): 1 "Materials such as metal are electrical conductors." (correct),
  2 "A shiny object is always an electrical conductor." (the mistake: "A shiny object is always" struck in red, the green rewrite "A metal
  object is an electrical conductor."; the marble doodle's bulb goes dark; Heart: "Shine is no test! This shiny glass marble is glass, and the
  bulb stays dark."), 3 "The plastic coating of a wire is an electrical insulator." (correct). Momo reads all three (her notes) and is shy
  through the ring and the fix (her talking painting on "Ooh. Test it, then sort it. Noted."). Basil reads the cream MARK SENTENCE strip
  ("Materials such as metal allow the bulb to light up.", 5.8's first sentence) as the README rotation says; Pip arms crossed.
- **A buddy never speaks without a moving mouth:** no keepPose on any speaking buddy; `qa/shot_rules.py` "(+) a buddy never speaks without a
  moving mouth": ok on the census (1029 speaking samples).
- **Every speech bubble starts with a capital letter** (`lib.js` `say()`; checked on the stills, e.g. "Only the metal ones light it!").
- **Every insert on its own ground:** the inserts alternate deep and light grounds (cream / deep blue / stage / pale blue / navy / pale grey /
  green / sand in the ZOOM IN!; stage / micro navy / night / pale blue / micro / orange / micro in the ride; cream table / deep brown / pale
  blue / plum / peach in the side by side; navy / pale in the answer; navy / aqua in SAFE HANDS).

## Other build decisions
- The pick: a battery circuit with a gap between two clips and three objects on a tray (ONE GAP, THREE OBJECTS), the gap close with the dark
  bulb (WHICH ONE LIGHTS IT?); cards 1 ALUMINIUM FOIL, 2 RUBBER ERASER, 3 WOODEN ICE-CREAM STICK; the ring holds the dark bulb and a "?".
- The ZOOM IN! (move 1, the dive into the big tester's gap): the tester big, each part lit as it is said (BATTERY, BULB, WIRES, GAP; CIRCUIT
  TESTER pops); an iron nail clipped in (CLIP!): the bulb lights, the dashes run round; the trio by the big tester and the canteen tray; the
  steel spoon (GLOW!); three small testers: copper wire, iron nail, paper clip each lights; the plastic spoon dark, then a rubber band, a wooden
  stick, a cloth strip, a glass marble (ALL DARK; PLASTIC pops); Pip's close-up with the four metals and lit bulbs (METAL pops); the metals
  together under a lit bulb (ELECTRICAL CONDUCTOR pops; ELECTRIC CURRENT FLOWS THROUGH).
- The ride (Spark Zap, move 2): SHRINK! into the steel spoon in the gap; the trio on a gold flow dash along the silver bridge (WHOOSH!; Momo:
  "Ooh! The spoon is like a bridge!"); the whole loop lit (THROUGH THE STEEL, ACROSS THE GAP, CLOSED CIRCUIT); the steel spoon out, the plastic
  spoon in (CLUNK!): every dash stops at once, grey (THE FLOW STOPS, EVERYWHERE AT ONCE); inside the plastic: the dash stuck and grey, the
  specks still (PLASTIC; ELECTRICAL INSULATOR pops; CURRENT CANNOT FLOW); Basil and Pip before the orange plastic wall ("No way through.
  Noted."); the trio wave; POP! back to the stage (the plastic spoon in the gap, dark).
- The side by side: a cut wire end on a table, unplugged (INSIDE: COPPER STRANDS, OUTSIDE: PLASTIC COATING); the copper lit and red-traced
  (COPPER: A METAL, ELECTRICAL CONDUCTOR, THE CURRENT FLOWS THROUGH); the coating lit and red-traced (PLASTIC COATING, ELECTRICAL INSULATOR, THE
  CURRENT STAYS INSIDE); an unplugged charger, the plug and the cable red-traced (PLUGS AND CABLES (UNPLUGGED), PLASTIC, RUBBER); Momo's
  close-up with the wire end in a round panel.
- The answer: card 1 THE ANSWER; the foil in the gap, red-traced, the bulb glowing (ALUMINIUM: A METAL, THE CURRENT FLOWS, CLOSED CIRCUIT); the
  eraser and the stick side by side, dark, each red-traced (RUBBER, WOOD, ELECTRICAL INSULATORS, THE BULB STAYS DARK); the score; Basil's
  close-up ("Hmm. Tyres carry cars, not electricity. Got it.") with the eraser and a dark bulb.
- **SAFE HANDS** (README EP22-EP28), after card 3 as the script: the yellow ⚠ SAFE HANDS badge; the battery tester with a green tick (A BATTERY
  TESTER ONLY); a wall socket with a red cross (NEVER TOUCH A SOCKET); Pip, serious, as a cup of water slides away from the bench and its
  tester ("Um... and water and electricity don't mix!"; WATER + ELECTRICITY: NEVER).
- The shelf is EXACTLY the spelling list 23 (CIRCUIT TESTER, ELECTRICAL CONDUCTOR, ELECTRICAL INSULATOR, METAL, PLASTIC, RUBBER). The pops come
  in the order first said (RUBBER 0:34 on the cards, CIRCUIT TESTER 1:07, PLASTIC 1:30, METAL 1:38 by Pip, ELECTRICAL CONDUCTOR 1:44,
  ELECTRICAL INSULATOR 2:11); the read-along keeps the script's order (lib.js ranks the read-along pills by read time), in three shots. Every
  pop holds its full 2.0 s and lands before the next cut; never over a face; the chips moved clear of the six-pill shelf corner.
- The cold open's tester never closes (the black clip wobbles near the stick's end), so the wide never shows the stick's dark bulb before the
  pick.
- No line over 8 s (longest 6.00 s, z108). No shot over 10 s (longest 9.27 s, the read-along MEDIUM). Two camera moves.
- The upload description: the script's draft, the grown-ups line after the first paragraph, chapters re-timed from the built timeline (each
  scene start, rounded up): 0:00 What is Pip doing? · 0:24 The big question · 1:06 ZOOM IN! The circuit tester · 1:50 Ride the electricity
  through a spoon · 2:35 Inside and outside a real wire · 3:09 Spot the mistake: Momo's notes · 3:51 The answer: the aluminium foil · 4:34
  Pip's steel spoon, key words and Now you know! NGSS 4-PS3-2 cited; tag "grade 5 science"; title 92 characters.
- Scheduled `publishAt` 2026-12-21T01:30:00Z (one a day: EP21 19 Dec, EP22 presumably 20 Dec). Playlists PLNNQRWTNOoB8 and PLPfEuT7l4KjI right
  after P5 EP22, whose id does not exist yet: `after` is the placeholder `SET_P5EP22_VIDEO_ID`, and `rebuild_and_upload.sh` stops on it.
- The thumbnail (`../thumb_p4ex.js` entry `p5ep23ex`, made as `thumb_buddy.jpg`, git-excluded): Pip big and surprised, a saturated BRIGHT
  ORANGE burst (EP22 before it is Basil on electric blue), WHICH / SPOON?, a steel spoon and a plastic spoon by a dark bulb on a table, a big ?
  (the question only).
- Global names carry 523; s1's desk tester is `TKD` (ep8art.js already has a global `TK`).
- Cuts that fell within 2 ms of a frame boundary move 0.01 s later (s3.js end code, as EP21).

## TheOneApp data (NOT applied: TheOneApp untouched in this build)
`videos.js`, P5 list, 'Electrical Systems' shelf, right after the new no. 22 (fill NEW_ID after the upload); moments re-timed from the built
timeline (1.5 s before each line), each 64 characters or fewer, none with "not", "no", "never" or "mistake":
```js
      { no: 23, art: '🥄', topic: 'Electrical Systems', title: 'Conductors and Insulators: Which Spoon Lights the Bulb?', len: '5:19', url: 'https://www.youtube.com/watch?v=NEW_ID', moments: [
        { at: '0:22', what: 'Pick: foil, an eraser or a wooden stick: which lights the bulb?', keys: ['Electrical Systems', 'M-37', 'lab:p5-5-3'] },
        { at: '1:03', what: 'The circuit tester: an object in the gap', keys: ['Electrical Systems', 'lab:p5-5-3'] },
        { at: '1:21', what: 'Steel, copper and iron light it; plastic and rubber stay dark', keys: ['Electrical Systems', 'M-37', 'lab:p5-5-3'] },
        { at: '1:40', what: 'Materials such as metal are electrical conductors', keys: ['Electrical Systems', 'M-37', 'lab:p5-5-3'] },
        { at: '1:48', what: 'Ride the electricity through a steel spoon', keys: ['Electrical Systems', 'lab:p5-5-3'] },
        { at: '2:33', what: 'Copper inside, a plastic coating outside: why wires are coated', keys: ['Electrical Systems', 'mix:electrical:21', 'lab:p5-5-3'] },
        { at: '3:07', what: 'Fix the notes: shine is a poor test; metal is the test', keys: ['Electrical Systems', 'lab:p5-5-3'] },
        { at: '3:49', what: 'Aluminium foil is a metal, so it lights the bulb', keys: ['Electrical Systems', 'M-37', 'lab:p5-5-3'] },
        { at: '4:34', what: 'Pip\'s steel spoon lights the bulb', keys: ['Electrical Systems', 'M-37', 'lab:p5-5-3'] }
      ] },
```
`spell-words.js`: list no. 23 exactly as the script (circuit tester, electrical conductor, electrical insulator NEED Heart clips; metal,
plastic, rubber reuse P3 no. 9A's clips): `needs_clips_ep22-28.json`.

## FLAGS for the teacher
1. (script) **A glass marble replaces the brief's sweet wrapper** in the spot-the-mistake fix (a shiny object that is not metal).
2. (script) **The wooden ice-cream stick replaces the brief's wooden pencil** in the pick, so no pencil lead (graphite conducts: beyond P5)
   can light the bulb; graphite is in the description only.
3. (script) **"Electrical conductor" in full every time** (P4 no. 21 teaches conductors of heat; never a bare "conductor").
4. (script) **Three key words NEED CLIPS** (circuit tester, electrical conductor, electrical insulator; `needs_clips_ep22-28.json`); metal,
   plastic and rubber reuse P3 no. 9A's clips.
5. (script) **5.8's full list** is said in parts (the ZOOM IN!, the answer), not as a fourth card. The build runs long (5:19), so no fourth
   card was added.
6. (build) **Card readers changed by the 1 Dec rule:** the script has Pip read all three cards (its v6 table); built as Basil (card 1), Momo
   (card 2), Pip (card 3), each the buddy who learnt it. The README rotation's "card reader Pip" and "strip reader Basil" are kept for card 3
   and the strip.
7. (build) **MY NOTES has three lines** (the 1 Dec rule); the script had two. Line 3 added: "The plastic coating of a wire is an electrical
   insulator." (from the side by side, correct).
8. (build) **Length 5:19** (319.1 s) against the script's 4:46: the key-word pops, the card holds, the two rings and the like-and-subscribe end
   add the time; every line under 8 s, every shot under 10 s.
9. (build) **EP22's video id and date are unknown** (built at the same time): `upload_ex.json` playlists `after` = `SET_P5EP22_VIDEO_ID`
   (the upload stops until it is set); publishAt 2026-12-21T01:30:00Z assumes EP22 on 20 Dec.
10. (build) **Own tester art:** EP22's electricity kit was not ready, so the clips, bulb, wires and flow dashes are this episode's own
    (`p5e23art.js`); only EP22's battery holder is shared. If EP22's look differs, the two episodes will not match exactly.
11. (build) Voice: two lines aligned PARTIAL (o001, z107: the last two words' times spread); every line aligned, the word times only
    approximate there (bubble paging only).
12. (build) The thumbnail's steel spoon floats a little above the table (left as is: one append-only edit to the shared file).

## Rebuild (the template's steps; /dev/shm is wiped on a container restart)
`/home/user/heart-tts/venv/bin/python make_voice.py` -> `python3 build_tl.py 1` -> `node dump_cues.js 1` -> `node song.js 1` ->
`node ../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `node ../kit/shot_check.js . out/shot_census.json .1` ->
`python3 ../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `node qa/face_cover_scan.js p5ep23ex 1 0-319.111` (from explained2)
-> `./run_render.sh` (60 fps) -> the checks; all of it then the upload: `bash rebuild_and_upload.sh`. NODE_PATH=$(npm root -g). `voice/` and
`out/` are links into /dev/shm/p5ep23ex/ (git-excluded), and so are the `audio`, `bg`, `spr` links. 580 words; Heart 43 lines, Pip 8,
Momo 11, Basil 7.

## Checks done (no render)
- Voice: 77 lines, "not aligned: []" (two PARTIAL, FLAG 11). Timeline END 319.111 s = 5:19.1 (19147 frames at 60 fps); 15 scenes.
- Cues 171 events; the mix built (`out/mix_p1.wav`, -16.0 LUFS, the rings at x0.10).
- Bubbles: 40 pages, all next to the speaker; `fixbub.py` keeps the three "Say it with me!" and Momo's easel-close bubbles at the scene's spot.
- `qa/shot_rules_census.txt`: **ALL RULES PASS** (69 shots, 0 cuts inside lines, 0 cropped faces / bubbles / sound-words, longest shot 9.27 s,
  2 moves, every buddy line on its talking painting, every scene opens on its WIDE / INS / CARD, no frozen pose). The close-up headroom notes
  (12-38 %) are notes, as in EP21.
- `qa/face_cover_scan.txt`: no face covered.
- Still frames shot (probe.js, under the render lock; deleted after): frame 0, the cold open, each pick shot, the lock-in, the picks, every
  ZOOM IN! insert and the MOVE, the ride (wide, shrink, bridge, loop, swap, stuck, Basil, wave, POP!, back), each card intro and card, the side
  by side, the easel shots, the ring, the fix, the strip, both scores, the answer inserts, SAFE HANDS, Pip's cup, the payoff wide and medium,
  the close, the read-along, 2!, NOW YOU KNOW! and the like-and-subscribe end. Fixed on them: the object hidden under the flow dashes (dashes
  now drawn behind the object and clips), the red trace round the gap object (was drawn round the clip), chips under the six-pill shelf
  (moved), the dark testers' bulb under the shelf (moved), small objects (enlarged), Pip cropped in the payoff (moved), the payoff sound-words
  (smaller), the recap's first shot (10.2 s -> split earlier).
- Not run (they need the rendered video): hold_check, camera_motion_check, shot_rules --video, loudness / true peak / decode.

## Render (next step, not done)
```
cd /home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2/p5ep23ex && ./run_render.sh
```
(`run_render.sh` queues on `flock /tmp/explained_render.lock`, renders `node render.js 1 3` with RENDER_OUT=/dev/shm/p5ep23ex/render, then
`finish.sh 1` -> `/dev/shm/p5ep23ex/p5ep23_ex.mp4`; logs in out/render.log, out/finish.log.) If /dev/shm was wiped, run the Rebuild steps first.

## Result
Built, checkpoint before the render; not rendered, not uploaded. TheOneApp not touched; nothing deployed; nothing on YouTube changed.

## Rendered and uploaded (10 Dec 2026, parent)
- Rendered at 60 fps in RAM: `/dev/shm/p5ep23ex/p5ep23_ex.mp4`, 1920x1080, r_frame_rate 60/1, 19147 frames, 5:19.1, 95 MB. finish.sh decode errors 0, peak -3.2 dBFS.
- QA: `qa/hold_check.py --max 10`: longest hold 8.75 s (101.0-109.75), holds over 10 s: 0. ebur128 integrated -16.1 LUFS. 40-frame contact sheet looked through: every beat present (cold open, pick, cards, circuit tester, ride through the spoon, wire side by side, MY NOTES fix, SAFE HANDS, payoff, key words, like-and-subscribe end).
- Release plan (teacher 10 Dec, two a day): P5 EP21 2026-12-22T00:00Z, P5 EP22 2026-12-22T10:00Z, so **EP23 publishAt 2026-12-23T00:00:00Z** (8 am SGT). Playlists `after` = EP21 syivgYPHQvc (EP22 will also go after EP21, landing just before EP23).
- Uploaded **GGdxpg2kZfg** (private, scheduled 2026-12-23T00:00:00Z, madeForKids true), buddy thumbnail set; PLNNQRWTNOoB8 at 29, PLPfEuT7l4KjI at 140.
- TheOneApp app PR: not yet (goes after the P5 EP22 app entry; needs the Heart clips listed above).
- App PR: #357, draft (branch explained-p5-ep23-conductors-insulators; merge only after the video is public, 2026-12-23 00:00 UTC).

## v2 (Socratic rewrite), 22 Dec 2026
- Script `script.py` (v1 kept as `script_v1.py`), notes `SCRIPT_v2_socratic.md`. Every new line voiced (`make_voice.py`, EP24 v2's version;
  not aligned: none). Kit ported from P5 EP24 v2 (s1 helpers, render.js, song.js, finish.sh, run_render.sh, make_srt.py with the EP23 key
  words); s2/s3 shot lists rewritten (CU / INSERT alternation, buddies as hosts, round pictures of the tester and objects), sound_cues.js on
  the v2 ids (clip, steel spoon, Momo's fix, the GLOW at the answer). fixbub keeps s103d at the top (the layout's spot ran off the right edge).
- Length **9:35.5 (575.54 s)**, so z132-z135 / s130-s133 were NOT trimmed (those ids are not in this script). 115 shots, 2 camera moves.
- Checks: shot_check 0 page errors; shot_rules ALL PASS (pre and on the video); face_cover_scan no face covered; hold_check 0 holds over 10 s
  (longest 8.75 s); camera_motion_check PASS; 1920x1080 60 fps, 34533 frames; -16.1 LUFS, peak -3.1 dB; decode errors 0; SRT 248 cues.
  First render had one 12.2 s hold (478-490 s: the foil insert and the "remember the gap" recall were both pale): the recall got a deep blue
  ground and Pip's loose-foil insert a pale blue one; only the affected chunks were re-rendered.
- Files: `/home/user/render_store/p5ep23ex_fix/p5ep23_ex.mp4`, `p5ep23_ex.srt`, `p5ep23_thumb.jpg` (= `thumb_buddy.jpg`, WHICH SPOON?).
- Uploaded **D0rqB25sFtc** (`youtube/fixed_uploads/p5ep23ex.json`): private, publishAt 2026-12-26T00:00:00Z, madeForKids true, embeddable
  and publicStatsViewable true; PLNNQRWTNOoB8 at 34 and PLPfEuT7l4KjI at 145, each between EP22 v2 pwYS5Klf2FU and EP24 v2 boJZCg6khww.
- Old v1 copy **GGdxpg2kZfg**: read back private, no publishAt, 0 views (meets the delete rule), but the delete was refused by this
  session's permission guard, so it is LEFT IN PLACE for the owner to delete by hand.
