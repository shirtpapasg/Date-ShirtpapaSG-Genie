# P4 EP7 "Digestion Part 2: Small and Large Intestines | Where Does Food Go Next? | P4 Science": the fifth new-style TheOneApp, Explained episode. STATE (29 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep07_explained_script.md`, re-timed from 0:00.3); the
teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put them live" (later EP15; no review round).
**LIVE: https://youtu.be/LQUOXWfJK9E** (29 Nov 2026; both P4 playlists after pml6jyfGV2M, position 7; TheOneApp PR #295, entry 7B + its spelling comb: merged, not deployed).
Copied from `../p4ep06ex/` (the live 6B, the template) and changed only here; no shared kit file was changed (the score bar's smaller
bump stays a local copy in `s1.js`).

## The episode
4:01.4 (7241 frames, 1920x1080, 30 fps). File in RAM: `/dev/shm/p4ep07ex/p4ep07_ex.mp4` (rebuilt by `rebuild_and_upload.sh` if missing).
62 staged shots, 61 cuts, 2 camera moves (the ZOOM IN! dive into the model's belly, the shrink onto a bit of food at the model's stomach
exit). Scenes: hook (the food tube after the stomach stretched along the void deck past three pillars (in front of the first and third,
behind the second), a glowing bit of food at its start, WHERE DOES YOUR FOOD GO NEXT?, Heart's voice at 0.3 s) + the quick trio beat (no
GLITCH: Momo "Is my chicken rice still in there?", Pip "Um... some of it is!", GURGLE!) · welcome · pick (1 STOMACH, 2 SMALL INTESTINE,
3 LARGE INTESTINE; the card pictures are the front view itself; the four-face score bar) + lock-in · picks (Basil 1, Pip 2, Momo 3) ·
ZOOM IN! (SMALL INTESTINE lit, red trace along the coils; the coils unwind a little; the tube stretched beside a child's outline with the
child's height laid along it four times (WHOOSH!, no number); more digestive juices, DIGESTION IS COMPLETED (FIZZ!); the tiny digested bits
through the wall into the blood (red trace along the wall); Momo's question; LARGE INTESTINE lit, red trace; ABSORBS WATER (drops leave
through the walls, the undigested piece dries); the end of the tube: "leaves the body as WASTE", a plain chip, nothing shown) · the ride
(the bit at the stomach's exit; the narrow winding SMALL INTESTINE tunnel, SWOOSH!; Basil and Momo, WHEEE!; the juices fizz the bit away
(FIZZ!) and the trio are left on a piece of vegetable skin; the tiny bits through the wall into the blood; Momo waves them off (2 swings);
UNDIGESTED FOOD; the tube opens into the wide LARGE INTESTINE; DRIP! DRIP!, the skin dries; Pip: time to un-shrink!; POP! back at the
Help Desk in the gap after his line) · side by side (the board; SMALL vs LARGE: narrow and long vs wide and shorter, a red line across each
width; DIGESTED FOOD into the blood; DIGESTED vs UNDIGESTED side by side; the whole tube lit part by part as a food dot travels it; the five
parts red-traced in order with a label each on Momo's words, Momo at the side) · the answer (card 2; card 1 BREAKS FOOD DOWN, card 3
ABSORBS WATER; YOU +1, Pip +1; Momo's "large doesn't mean the biggest job!" with the sad trombone; Basil arms crossed) · the words (Basil
reads, 4 sentences) · tell someone at home · the key-word read-along (2 shots) · "Now you know!" + 4 s.
- **No costumes, no GLITCH, no guest:** Pip in his goggles (items_options C), Momo and Basil bare (`ITEM_OPT.basil = "none"`,
  `window.CAP = () => null`). Nobody runs (no run paintings used).
- **The see-through FRONT view is code art** (`ep7art.js` `frontE7`, on P4 EP5's child outline `bdSilhouette`: two plain eyes and a small
  mouth, never a buddy). The whole digestive system as ONE connected tube: mouth, gullet down the neck and chest, the J-shaped stomach under
  the ribs on the body's left (the viewer's right), the small intestine (narrow, six coiled rows in the middle of the belly, joined to the
  stomach's lower end and passing BEHIND the large intestine's top), the large intestine (wide, with pouches, framing the coils: up the
  body's right, across under the stomach, down the body's left) and a short unnamed end tube to the bottom of the body. Organs pink / red /
  salmon, never purple; juices clear with a faint blue edge; water light blue. Also `coilE7` (the coils unwinding: the end peels off first),
  `smallTunnel`, `largeTunnel` (pouches; drops leave through the walls, each pointing the way it goes), `junctionE7`, `skinE7` (the
  leafy-green vegetable-skin rider; `dry` 0..1 dulls and crinkles it), `bitAround` / `bitsOut` (the bit of food fizzing away BEHIND the
  riders, a front rim clipped below the skin so no face is covered), `tinyBit`, `waterDrop`, `hookE7`, `partPic7`.
- Files: `script.py`, `make_voice.py` (the series recipes; + the aligner word undigested), `s1.js`, `s2.js`, `s3.js` (the shot list;
  `window.THUMB`), `ep7art.js`, `sound_cues.js`, `thumb.js` (-> `thumb_ex.jpg`), `upload_ex.json`, `rebuild_and_upload.sh`, `qa/`,
  `voice_json/`. The identical close lines (c901, h860, h864, u1300, h1304a/o/t, h1305, u1305) were copied from EP6's voice folder.

## Checks (qa/)
`shot_rules.txt` ALL RULES PASS on the census and the video: 0 cuts inside a line (all 61 cuts in gaps); 0 faces / bubbles / sound-words
cropped; no near-duplicate cuts; longest shot 9.92 s (the read-along card); 2 moves; no frozen pose, no still raised arm; Basil only from
his painted sprites; Pip's goggles whole in every sample. `hold_check.txt`: longest hold 7.2 s, 0 over 10 s (the first render's longest was
8.0 s). `camera_motion_check.txt`: PASS. `face_cover_scan.txt`: no face covered. `finish.txt`: 241.4 s, -16.1 LUFS, true peak -3.6 dBTP,
0 decode errors, 7241 frames. `apply_chapters.py --only LQUOXWfJK9E`: nothing to change (the chapters are in the description).
Visual review: stills every 2 s before the render (121 frames), then a contact sheet every 2 s of the video and the cut sheets
(`../qa/stage_cut_sheet.py`). Fixed on the way: the hook (the tube thin and low, the glowing bit in the corner: a lower, bigger tube that
weaves round the pillars), the pick insert (the model covered the question: drawn under it, smaller), the card pictures (too close), the
coils (too small to read), the stretched tube (the child tiny and its label off the frame), the food pieces and the digested bits (too small
to see), the bit of food fizzing away drawn OVER the riders' faces (now behind them), the riders too small in the tunnel wides, Pip and Basil
overlapping at the board, the DIGESTED / UNDIGESTED panels half empty, the five-part view cutting the head; then from the shot rules: a
near-duplicate MED -> MED at POP! (now the Help Desk wide), Pip's ears at the top edge in two close-ups, FIZZ! / SWOOSH! at the bottom edge,
Basil at the frame edge (the board wide, the words card and both sentence inserts), and Momo off screen while naming the five parts (now at
the side as the host). The first render then failed the near-duplicate test on the video twice (the tunnel widening -> the DRIP! shot, 28 %; the words card -> sentence 1, 32 %): the DRIP! shot is now a closer, low view on the pouched wall with a water-blue wash, and sentence 1 sits on a deep-purple field. Three chips that touched the logo (more digestive juices, the juices finish the job, the tiny bits pass through) were moved. Second render: every check passes.
- **App comb note:** the 7B comb reuses no. 7's, no. 6's and no. 5's pairs (clips exist); the episode's own key words "absorbed" and
  "undigested food" have no Heart clip yet, so the comb uses "absorbs water" and the nearest existing pairs: worth adding when Heart's
  clips can be made.

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
-> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh`.
