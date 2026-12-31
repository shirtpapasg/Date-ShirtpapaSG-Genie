# TheOneApp, ADVENTURE S1 EP8 "Three Rivers Rising" (the Season 1 finale): THE 2D BUILD. STATE

Built line for line from the approved script (vault `Plans/videos/Adventure/s1_ep08_three_rivers_script.md`, approved 28 Dec 2026) on the
EP7 2D code (`../adv_s1ep07/`, untouched). Rules: vault `Reference/Adventure-Rules.md`, `Reference/Adventure-Drawing-Library.md`.
**STOPPED BEFORE THE FULL RENDER, as asked: there is no video yet. Nothing uploaded, scheduled, merged or deployed.**
111 spoken lines, word for word, in order, same speakers (`check_script.py`: 0 mismatches). Story body 10:50.7 (650.7 s); the 18 s
slate goes in front at the render. 150 shots, 2 camera moves (the two shrinks).

## 31 Dec 2026, tenth pass: basil_thumbsup shallower, on the teacher's second green line

- basil_thumbsup half and open only: the bottom edge (lower jaw) is now the green curve the teacher drew over the ninth-pass frames, measured off their picture and stored as `bot=(half points, open points)` in the MOUTHS entry (picture coordinates; `lens_mouth` joins it to the two corners, tongue re-fitted). Top edge and corners (116, 440) unchanged. Lowest point about y 279 (half) and y 303 (open).
- Nothing else changed. bud8check PASS, rulescan PASS. Not rendered.

## 31 Dec 2026, ninth pass: Basil's lens runs the whole smile line (thumbsup failed: "two mouths")

- basil_thumbsup's opening started partway along his very wide smile, leaving the old line sticking out. Span is now (116, 440), the whole line; only the short upturned curl at the viewer's left stays, as a cheek dimple. `d=(72, 108)` (a little under the smile ratio so the jaw stays on the beard).
- Same fault, smaller, fixed on worried (452, 702) and explain (426, 680). smile and wave unchanged. Rule for any new Basil pose: the span is the whole closed smile line, ends inset only where the line turns up into a curl.
- bud8check PASS, rulescan PASS. Not rendered.

## 31 Dec 2026, eighth pass: Basil's mouths follow the teacher's green line

- Basil only (explain, smile, thumbsup, wave, worried; half and open). `lens_mouth` rewritten: top edge = his own closed smile line as painted, bottom edge = one smooth U hung from the left corner to the right corner, meeting the smile line in a point at each corner (a lens, "a slice of melon"). `d` is now the depth under the straight line between the corners: smile (75, 110), measured off the teacher's drawing; the other poses scaled by mouth width. `u0`/`q` are gone.
- Pip, Momo, guests and all closed frames untouched. bud8check PASS, rulescan PASS. Not rendered.

## 31 Dec 2026, seventh pass: Basil and Pip mouths again (teacher: "2 mouths fail", "Pip too small")

- Basil (explain, smile, thumbsup, wave, worried; half AND open): `lens` now uses a symmetric deep U (`u0=.5`, superellipse `q`), so both corners open and the jaw drops along the whole line, no taper on the viewer's right. Open depth 80-90 px = the painted mouth of `basil_laugh`; half is about 58% of it. Spans end just inside the face.
- Pip: `w` mouths `d=(34, 62)` with `bulge=1.0` (sides swell out under the arcs); worried `d=(20, 38)`. On screen his open mouth is now at least Momo's size (width/body height .06-.07, height .07 against Momo's .05-.06 and .06).
- Momo and the guests untouched. Only `make_mouths8.py` and the basil/pip `_m1/_m2` frames changed. bud8check PASS, rulescan PASS. Not rendered.

## 31 Dec 2026, sixth pass: the talking mouths redone (read this first for anything about mouths)

The teacher watched the full render and failed the mouths: "the pet buddies open way too small. at 6:09, wrong figure reference from the previous
mouth movement for the pet buddies. Basil's mouth is the worst. The lady is the worst." Only `make_mouths8.py` and the frames it writes changed
(no engine, script, voice or timing change). **No render was started.**
- **Buddies.** The open frames are modelled on the old series' open mouths (`spr/<who>_sit_half / _wide`): dark inside, a tongue, the picture's own
  line colour. Pip and Momo (`k="w"`): a round mouth hangs from the join of the two arcs, 34 to 38 px deep (was 13 to 17). Basil (`k="lens"`): his
  whole mouth line, corner to corner (`span`), is the upper lip and the lower jaw drops 54 px under it, deepest under the snout (`u0`) (was a 27 px
  sliver on part of the line). The two gasps (`k="squeeze"`): the painted mouth is the open frame; `_m1` / `_m0` are the same mouth made 62 % / 30 % as
  tall inside a hand-drawn outline (`poly`), the fur under it drawn up (the old `_m0` left a smudge and loose teeth). `basil_laugh` has no talking
  frames now (a hand is in front of the mouth; he never speaks in that picture): it shows as painted.
- **6:09 (body 351 s, s06, Pip's round portrait).** Checked on the page for every 0.1 s of the episode: a buddy is only ever drawn from the 18 official
  pictures, and inside one spoken line the picture never changes; the portrait at 351 s is `bud8/pip_smile.png` and its talking frames are
  `pip_smile_m1 / _m2`, the same picture. What looked wrong there was the old open frame (a small red wedge to one side of the mouth). Not changed
  and worth knowing: Arun in that shot is still the code figure (s06 is one of the two CODE shots in `qa/guest_pictures_ep08.txt`).
- **Guests** (`k="smile"`): the old mouth line is inpainted out of the skin (no skin-coloured patch, nothing left of the old line), the open mouth is
  drawn in the picture's own line colour, thinner (2.8 px), a little larger; in a side view nothing is painted on the face's outline. All 18
  speaking guest pictures redone (Ms Okafor's three, Arun's five, Kuya Jun's three, Ms Lakshmi's two, Mrs Diaz, Bea, Lola Nena, Leo).
- Sheets and stills (scratchpad `mouths/`, not committed): `sheet_pip_1/2.jpg`, `sheet_momo_1/2.jpg`, `sheet_basil_1/2.jpg`, `sheet_guests_1..5.jpg`
  (closed / half / open), `still_<body time>_*.jpg` (19 stills, among them 262.0 and 351.0).
- Checks after the change: bud8check 0 (3967 draws); gst8check 74 picture shots, 2 code; rulescan 0; limbcheck 0; face cover 44 runs (GLITCH's red
  screen, CRACK! on the pupils, one sample on Momo at the m07 cut: as before). Not run: the render, cutcheck.
- Still open: no blink; Pip's mouth is small in the pictures themselves, so in a wide shot it is a few pixels even fully open; the guests' side-view
  mouths are small for the same reason.

## 31 Dec 2026, fifth pass: the guests' pose pictures

- The teacher's 28 pose pictures (`ref/higgsfield_2026-12-31_poses/NN_<guest>_<pose>`) are cut by `make_gst8.py` (the `POSES`
  table: `_cutout.png` / transparent `.png` used as they are, else the grey `.webp` is keyed; all stored facing right) into
  `gst8/<guest>_<pose>.png`, with `pose:1`, the hand points `hN` / `hF` and an `fh` that gives the same scale as the guest's
  standing picture. Run order, every time: `python3 make_gst8.py` then `python3 make_mouths8.py`.
- `gst8()` in `e8art2.js` draws them: `G8POSE` (shot -> guest -> picture, with `snap` = put the picture's hand where the scene's
  hand was, `mir`, `dx`, `nohold`, `glove`), `G8SIT` (the car-roof pair sit further back), the default rule (pose "sit" with
  empty hands -> `<guest>_sit`), and `G8IS(t, who)` for scene code that must know a picture is in use. Held props are drawn at
  the picture's hand; `HN()` / `HF()` return the picture's hand, so ropes, frames and the lantern follow it.
- Arun's glove: `arun_arm_forward_g`, `arun_push_g` are the same pictures with the blue glove painted on (`GLOVED`); `gloveOn`
  draws nothing when one is in use. `arun_arm_forward` had no mouth in the picture: `mouthline` paints a small closed one.
- Kuya Jun's and the fisherman's pole are in their pictures: the code pole is left out in [splash2], k03, k05 and z01 (the third,
  far fisherman has no picture and keeps the code figure and pole).
- Mouth frames for the pose pictures that speak (`make_mouths8.py`); `kuya_jun_hands_head` is an open mouth made less tall
  (`k="shrink"`). Bea's k12 has none: the bottle is at her mouth.
- Still code (`qa/guest_pictures_ep08.txt`: 74 picture shots, 2 code): 81 s06 (Arun pours a bottle over his hand: no picture
  shows that) and 137 [chipin] (the Stranger's gloved hand goes to GLITCH's port near the ground; picture 26's hand is at
  shoulder height).
- Compromises to know: Leo's lantern sits on one raised hand (k10, [boat]); [smash] Arun kneels still, the frame does not sink;
  the picture poles end at the deck; z06 the Stranger's hand lands on the top of GLITCH's head; x08 the torch is already in the jug.
- Bubbles re-laid (`bubble_layout.js`, `nudge_bubbles.py`) for the new figures; the BEEP and thunk words moved off Mrs Diaz.
- Checks (`qa/checks_ep08.txt`, fifth pass): check_script 0; census 6759 samples, 0 page errors; shot_rules (+) 6 only (GLITCH
  frozen 4, ride1 / ride2 open on MOVE); textbox PASS; limbcheck 0; rulescan 0; bud8check 0; b2scan all 0, selftest 13 of 13;
  dupcheck 0; face cover 45 runs (GLITCH's red screen 42, CRACK! 2, one sample on Momo at the m07 cut; Kuya Jun's pole 0).
  Not run: cue_check, counter_check, cutcheck (voices / render). No render.
- New container: besides `/home/user/ep8work` and the `/dev/shm/adv_s1ep08` link, the page needs `walk/` (`python3
  ../adv_s1ep02/make_walk_cycles.py /home/user/ep8work/advwalk`, link `/dev/shm/advwalk` to it and `walk` to that) and
  `npm install` in `../fonts`; `pip install opencv-python-headless numpy pillow` for the cutters.

## 29 Dec 2026, fourth pass: talking mouths and the guests' pictures (read this first)
The teacher failed the render: "I need Basil, Momo and Pip's mouth to move as they speak, like the previous series. Also, why are
the other characters not using the rendered images?" Both are answered here. **No render was started in this pass.**
- **Buddy mouths.** Each of the 18 official pictures has talking frames: the same picture with only the mouth repainted
  (`make_mouths8.py`, mouth positions read off each picture, table `MOUTHS`): `bud8/<pose>_m1.png` half open, `_m2.png` open; the
  three pictures that are already open-mouthed (pip_gasp, momo_gasp, basil_laugh) have `_m0.png` closed and `_m1.png` half, and are
  themselves the open frame. `mouth8()` in `e8art2.js` picks the frame from `mouthOf(who, t)` (the words' timing, as EP1 to EP7 did),
  only while that buddy speaks; the round portraits (`budHead`) too. The small squash stays. Nothing is drawn over a picture.
  `bud8/mouths.json` + the `m` / `open` fields of `bud8/manifest.js` list the frames. Run order: `make_bud8.py`, `bud8_anchors.py`,
  `make_bud8.py`, then `make_gst8.py`, then `make_mouths8.py` (it patches both manifests; run it last).
- **Guests from the teacher's pictures.** `make_gst8.py` cuts `ref/higgsfield_2026-12-29/*.webp` into `gst8/<name>_front.png` and
  `_side.png` (grey and ground shadow keyed out, outlines kept, every side view facing right) + `gst8/manifest.js` (`window.GST8`,
  loaded in `page.html`). `gst8()` in `e8art2.js` (called first thing in `cast2`) draws the picture instead of the code figure when
  the figure only stands or walks with nothing in its hands: side view for side-on / walking (mirrored by `flip`), front view for
  `standF`; same height on screen as the code figure (crown to sole), own proportions. A walk is the side picture with a small bob.
  Speaking guests have mouth frames (arun_side, kuya_jun_side and _front, okafor_side and _front, lakshmi_side and _front).
  A picture carries no stand-in tag (it has `data-picface`, which `qa/face_cover_scan.js` now also reads, not `data-qaface`).
  Tables in `e8art2.js`: `G8PIC` (who -> picture; pupil D and pupils E to H share pupils A, B, C's pictures; the Kerala
  fishermen -> fisherman), `G8HANDOK` (shots where the code figure only pointed or touched and the standing picture is used: a03,
  m03, h05, k02, [cheer1] Ms Lakshmi, z06), `G8HIDE` (k01: the three on the far bank were cut by the frame edge).
- **Still code figures (the pictures have no such pose):** every shot where a guest sits, kneels, holds, pulls, pushes or carries.
  `qa/guest_pictures_ep08.txt` (written by `gst8check.js`) lists every shot: PICTURE or CODE. 19 shots show only pictures, 57 still
  have a code figure (they keep the stand-in tag). When the teacher sends a new pose picture, add it to `ref/`, cut it with
  `make_gst8.py` and teach `gst8()` the pose. The Houston / Manila boat crews have no picture at all.
- **Known differences:** the Stranger's picture shows the white coat hem always (the script shows it for one frame); each picture
  has one expression (Arun's front is sad, his side smiles; Kuya Jun smiles while he says sorry in n08); s09 keeps code Arun
  because of the blue glove.
- `/dev/shm/adv_s1ep08` had gone after a restart: it is again a link to `/home/user/ep8work`.
- Checks (`qa/checks_ep08.txt`, fourth pass): check_script 0; census 6759 samples, 0 page errors; shot_rules (iii) 1 (the c08
  bubble's pop-in touches the left frame edge for one sample at 40.2 s: it did so before this pass too), (+) 6 (GLITCH frozen 4,
  ride1 / ride2 open on MOVE); textbox PASS; limbcheck 0; rulescan 0; bud8check 0 (3967 draws); b2scan shots 346 pictures all 0,
  selftest 13 of 13; dupcheck 0; face cover 111 runs (GLITCH's red screen, Kuya Jun's pole 65, Mrs Diaz 2, the far-off pupils and
  Ms Lakshmi behind CRACK! as before). cutcheck not run (needs the render).
- Sheets (scratchpad `adv_ep08/fix/`, not committed): `mouths_pip.jpg`, `mouths_momo.jpg`, `mouths_basil.jpg`, `mouths_guests.jpg`,
  `scene_mouths_*.jpg`, `guest_mouths_in_scene.jpg`, `guests_in_scene_1.jpg`, `_2.jpg`.

## 29 Dec 2026, third pass: buddy poses (read this first for anything about Pip, Momo and Basil)
- **Pip, Momo and Basil are now ONLY the teacher's 18 official flat pictures** (`ref/higgsfield_2026-12-29b/*.webp`), cut out to
  `bud8/<who>_<pose>.png` + `bud8/manifest.js` (`window.BUD8`, loaded in `page.html` after `spr/manifest.js`). The old paintings
  (`spr/`, `spr6/` serious faces, the blink and mouth frames, `arms_crossed`) are no longer drawn in any EP8 shot. No folded arms.
- **The cut** (`make_bud8.py`, then `bud8_anchors.py`, then `make_bud8.py` again): the flat grey the border can reach is removed; the
  3 px rim is un-mixed from the grey (alpha + the inside colour), so there is no halo on any background; Pip's light whiskers and
  Momo's dark ones are kept. `anchors.json` = the ground point under the body and the head disc for the round portraits;
  `oldk.json` = the old paintings' height, so every pose stands exactly as tall on screen as the old buddy did (same `h` in the shots).
- **The engine** (`e8art2.js`, "THE OFFICIAL BUDDY POSES"): `POSE8` gives one pose per buddy per shot, by shot id (the line or the
  [mark] the shot starts on); `bud()` draws that picture alone (`poses: [[0, "o_<pose>"]]`, `keepPose`, no reactions, no pop FX, no
  items); `SITSKIN` swaps any other painting name for an official picture, so an old painting cannot appear. Nothing is drawn over
  a picture. Speaking = a small squash-and-stretch from the feet in time with the words (`talk8`); a wave or reach rocks gently
  (2.4 degrees); feet stay on the ground (`lib.js`: no nod lift for `o_*` poses; no hops). `budHead` (the round portraits) reads
  the head disc from the manifest. To change a pose, edit `POSE8`; a shot not listed there shows the calm pose (smile / stand).
- **Which pose when**: calm or talking = smile / stand; greeting or "wait!" = wave2 (Momo), wave (Basil); explaining = present (Pip),
  wave (Momo, paw out), explain (Basil); good news = thumbs-up; surprise = gasp; danger = worried; the blooper = basil_laugh;
  spotting or directing = pip_reach. Basil has no gasp picture: worried stands in (c03, [carloss]). The full table per shot is
  `qa/buddy_poses_ep08.txt` (written by `bud8check.js`, which also fails any buddy draw that is not an official picture or has
  anything drawn in its group: 0).
- **Restaged for the new pictures**: the dry towels of e01 to e03 were drawn across the buddies' shoulders; they are now a folded
  pile on the floor beside Momo in e01 (nothing in e02 / e03). h03: Basil 55 px to the right (his tail was off the frame).
  [splash2]: Momo 42 units further from Kuya Jun's pole. [splash1]: Pip moved up so his feet are on the bank, in frame.
  Bubbles were laid out again (`bubplace_p1.js`). Guests, sets, props and GLITCH are untouched.
- **Not done / to ask the teacher** (the mouths are done, see the fourth pass): no blink; Basil has no gasp; Pip has no wave. x01: Basil's safety rope is still a drawn band across his middle.
- Sheets (scratchpad `adv_ep08/`, not committed): `stills_ep08_v3_01..07.jpg`.
- Checks (`qa/checks_ep08.txt`): check_script 0; cue_check 156 pass; census 6805 samples, 0 page errors; shot_rules (+) 6 (GLITCH
  frozen 4, ride1 / ride2 open on MOVE; the six buddy cheer holds are gone), nothing cropped; b2scan shots all 0, selftest 13 of
  13; limbcheck 0; rulescan all 0; textbox PASS; dupcheck 0; face cover 113 runs (Kuya Jun's pole 69, GLITCH's red screen 41, 3
  single guest ones; none on a buddy); bud8check 0. cutcheck not run (needs the render). Still no render.

## 29 Dec 2026: guest looks v2 and the restaged inserts (it replaces what the older sections say on these points)
- **Looks.** Every guest now wears the look of the teacher's reference pictures (`ref/higgsfield_2026-12-29/`) on our own v2 build
  (about 4.15 heads, head 15% smaller; the rig's build is unchanged). All of it is in the new file `e8look.js` (loaded after
  `e8art2.js`): hair styles `HAIR8` (front and side), moustache, feet `b2foot` (bare, sandal, flip-flop, sock, sneaker), outfits
  `OUTFIT8` (shirt, tee, pinafore, vest, cardigan, raincoat, hoodie, blouse, kameez with dupatta, fisherman's shirt and towel), Paolo's
  toy truck, and the identities set with `SET8`. `e8art.js` (head6, headSide) and `e8art2.js` (person2) only gained hooks: `h8`,
  `fit`, `slv` (short sleeve), `cut` (how far down the leg the garment goes), `skirt`/`shorts`/`pleat`/`check`, `shin`, `foot`,
  `stoop`, `tache`. Faces stay friendly; expressions follow the scene. Sizes in the shots were already right for the script's ages
  and were not changed. Pupil D (4th design), the boat crew and pupils E to H have no reference picture: they follow the others.
- **The Stranger**: wide brown hat, the face fully black, long dark-green poncho, grey gloves. The white lab-coat hem still shows
  only where the script says (the `hem` option, [steps]); the model sheet shows it. Setting `hem: 1` in `PPL.fog` would show it always.
- **No loose buddy paws any more.** The seven paws-only inserts were restaged with a whole person doing the handling and the buddy
  whole or in his round portrait: 30 [rip] Arun tears the foil, Pip sits by him; 35 a15 Arun presses the bamboo pole; 47 [plop]
  Kuya Jun nudges the four pieces off a plank into the tub with a cane; 61 h06 Ms Okafor leans on the ladder across two crates;
  81 s06 Arun rinses his own hand, then wears the taped glove; 103 x08 Ms Okafor lowers the torch into the jug; 113 k04 Kuya Jun
  kneels on the raft and pushes the spare jug under the corner. 108 [creak3] (two loose human hands) is now Arun whole, hauling
  the rope. Still hand-only, as the script asks: 137 [chipin] and 148 e06 (the Stranger's gloved hand).
- b01: Ms Lakshmi's bubble moved off her hair (`nudge_bubbles.py`).
- Sheets (scratchpad `adv_ep08/`, not committed): `model_sheet_ep08_v2.jpg`, `stills_ep08_v2_01..07.jpg`.
- Checks, 29 Dec (`qa/checks_ep08.txt`; no voices, no render in this run): check_script 0 mismatches; cue_check 156 cues pass;
  shot census 6805 samples, 0 page errors; shot_rules (iv) 1 and (+) 12, all the same as before (e06 Stranger not in shot; GLITCH
  and buddy cheer holds; ride1/ride2 open on MOVE); b2scan shots 442 pictures, LIMBS 1 (shot 73, Arun drawn twice in the shrink
  move, as before), all else 0; b2scan selftest 13 of 13; model sheet 42 figures, all 0; limbcheck 150 shots, 2 with an insert limb,
  0 break; rulescan 900 pictures, all 0; textbox PASS; dupcheck 0; face cover 122 runs (was 126: GLITCH's red screen, the Stranger,
  Kuya Jun's pole across his face in the raft shots). cutcheck was not run (it needs the render).

## 29 Dec 2026, second pass: the whole Stranger, and shot 73 (the teacher chose "Show whole Stranger")
- 137 [chipin] is now a TWO shot: the Stranger whole (hat, black face, poncho, gloved arms, feet on the void-deck floor) leans in beside
  GLITCH and slides the chip into the port with his own hand; the chip shows large in a close view at the top right. GLITCH's
  faces, port and red flicker are as before (he is only drawn smaller).
- 148 e06 is now a MED shot: the Stranger whole on a wet pavement in the rain, the open notebook in his own two hands; the page
  (GLITCH: UPGRADED, NEEDLES: 400 / 400, the bolt) is the close view beside him. He is in the shot for his line now.
- z06, z07: the Stranger is drawn a little smaller so his bubbles sit above the hat, off the hidden face.
- Shot 73: the warp asked for its source picture twice a frame, so Arun was counted twice (one was never shown). `once8` in
  `e8s3.js` draws it once a frame.
- No hand-only insert is left in the episode.
- Checks (`qa/checks_ep08.txt`): check_script 0; cue_check 156 pass; census 6805 samples, 0 page errors; shot_rules (iv) 0, (+) 12
  (GLITCH frozen 4, buddy cheer holds 6, ride1/ride2 open on MOVE: none touched, by instruction); b2scan shots 454 pictures, all 0;
  selftest 13 of 13; limbcheck 150 shots, 0 with an insert limb, 0 break; rulescan all 0; textbox PASS; dupcheck 0; face cover 114
  runs, none on the Stranger (GLITCH's red screen 40, Kuya Jun's pole 69, 5 single ones). cutcheck not run (needs the render).
- Seen side-on, the Stranger's far arm is behind the poncho in 137 (both hands show in 148).

## What there is to look at (session scratchpad `adv_ep08/`; not committed)
`model_sheet_ep08.jpg` (every new person side-on and front-on, the Stranger with and without the coat hem, poses, sizes),
`sets_sheet_ep08.jpg` (the 14 sets), `stills_ep08_01.jpg` ... `_07.jpg` (one still per shot, 24 to a sheet, each numbered with
shot number, shot id = the line or the [mark] it starts on, shot size, body time).

## Stand-ins
- Every person is a code figure on the v2 rig (`e8art.js` PPL, `e8art2.js` person2 / cast2): Arun, Ms Lakshmi, eight pupils, three
  fishermen / boat crew, Kuya Jun, Lola Nena, Bea, Paolo, Ms Okafor, Mrs Diaz, Leo, and the Stranger (the EP7 figure: poncho, wide
  hat, face never drawn; the white lab-coat hem shows for one frame in the [steps] shot). Every set and prop is code art
  (`e8sets.js` -> `bg8/`, `e8props.js`). Pip, Momo and Basil are the teacher's 18 official pose pictures (`bud8/`, see the third pass above); GLITCH is the code stand-in.
- Voices. Pip, Momo, Basil, Heart, GLITCH: as before. The guests are in `recipes_ep08.py`, every one a **stand-in, waiting for the
  teacher's OK**: Arun, Ms Lakshmi, Kuya Jun, Lola Nena, Bea, Ms Okafor, Mrs Diaz, Leo (Paolo does not speak). Change an entry and
  only that speaker's lines are recorded again.
- The Stranger (Dr Shortcut) is NOT synthesised (`make_voice.py` refuses the speaker). His three lines are the teacher's recordings
  in `voice_ext/z06.wav`, `z07.wav`, `e06.wav` (git-ignored); the shots are timed to them (4.68 s, 5.58 s, 4.33 s of speech).
- **Nobody has listened to this build at all**: no voice, no mix. Words are machine-aligned; one line (s04 or s05) had a partial
  alignment (its last two words share one span).

## Files
`script.py`, `check_script.py`, `make_voice.py`, `recipes_ep08.py`, `build_tl.py`, `e8art.js` (people), `e8props.js` (props, paws,
weather; the EP8 props are at the end), `e8sets.js` + `bake8.js` (-> `bg8/`), `make_world.js` -> `e8world.js` (the map on GLITCH's
screen), `e8art2.js` (shot helpers, the v2 rig, the rules' signs), `e8s1.js` (staging helpers, cold open, title, Act 1 Kerala),
`e8s2.js` (Manila, ride 1 inside the jug, Houston, act break 1), `e8s3.js` (Act 2 the cut, ride 2 inside the towel and on the glove,
Manila on the roof, act break 2, Act 3), `e8s4.js` (the three crossings, the close, the void deck and the Stranger, the ending),
`e8fin.js` (like-and-subscribe, the end card with the script's small print, the shot list), `page.html`, `sound_cues.js`, `song.js`,
`nudge_bubbles.py`, `run_render.sh`, `finish.sh`, `make_full.sh`, `make_slate.js`, the check tools, `msheet8.txt` (the model sheet),
`stills8.js` + `stills8.py` (the numbered stills sheets), `dupcheck.js` (names declared twice across the page's scripts),
`qa/checks_ep08.txt` and `qa/shot_rules_ep08.txt` (the last check run). Engine files copied unchanged from EP7.

## Rebuild
(`/dev/shm` is lost on a container restart: `voice` and `out` are links into `/dev/shm/adv_s1ep08/`; re-run from the start; the
voices come out with slightly different timing. Put the Stranger's three recordings back in `voice_ext/` first.)
`python3 make_voice.py` -> `python3 build_tl.py 1` -> `node bake8.js` -> `node dump_cues.js` -> `python3 cue_check.py` ->
`SFX_DIR=/dev/shm/advsfx node song.js 1` -> `python3 counter_check.py` -> `node ../kit/bubble_layout.js . 1` -> `python3
nudge_bubbles.py` -> `node ../kit/shot_check.js . out/shot_census.json .1` -> `python3 ../qa/shot_rules.py . out/shot_census.json
--basil-set basil_` -> (from explained2/) `node qa/face_cover_scan.js adv_s1ep08 1 0-651` -> `node cutcheck.js <dir>; python3
cutcheck.py <dir>` -> `node textbox_check.js` -> `node limbcheck.js` -> `node b2scan.js shots` / `selftest` -> `node rulescan.js` ->
`node dupcheck.js` -> stills: `node stills8.js <dir>; python3 stills8.py <dir> <out>` -> model sheet: `node figtest.js out.png
@msheet8.txt` -> NOT YET RUN: `./run_render.sh` -> `./make_full.sh`.
Node commands need `NODE_PATH=$(npm root -g)`. `make_world.js` needs the npm packages world-atlas and topojson-client.

## Checks (last run: `qa/checks_ep08.txt`)
- check_script 0 mismatches. cue_check PASS (156 cues). counter_check PASS: the five wrong ideas (a04, m04, b03, n02, x06) are each
  answered within 0.6 s of the wrong line's end. Mix written once (`out/mix_p1.wav`, -15.8 LUFS), unheard.
- shot_rules: no cut inside a line, nothing cropped, longest shot 10.0 s, 2 moves. Still flagged: e06 (the Stranger speaks over
  the notebook, only his gloved hand in shot, as scripted); GLITCH held still in four shots (the hand on his shoulder, the chip
  going in, the red screen: as scripted); the buddies' cheer pose held 1.6 to 2.8 s in five shots; rides 1 and 2 open on their move.
- limbcheck 0 (10 insert shots; SEAT CHECK 0). rulescan 0. textbox_check PASS. dupcheck 0. b2scan selftest 13 of 13 caught.
- b2scan shots: ARM 0, PELVIS 0, SEAT 0, SHOULDER 0, SUPPORT 0, HOLD 0, FACING 0, SLIDE 0; LIMBS 1: Arun "drawn twice" inside the
  ride 2 shrink (the transition draws its first picture in two layers; one Arun is seen).
- cutcheck: 1 cut under 35 %: shot 8 (c05, the three panels shrinking into the three call windows: meant to be continuous).
- face_cover_scan: GLITCH's face under his own red screen (z09 to e05, as scripted); the Stranger's undrawn face under the edge of
  his own bubbles in z06 / z07 (17 to 22 %). Nothing else.
- facing_scan: no backwards movers; 6 for eye review (the rafts and boats).

## S1 EP8 changes to the engine
- `P2` now pulls an asked hand point in to what the arm can reach (the cap B2ARM is unchanged: an arm never stretches) and `HN(who)` /
  `HF(who)` give the hand centres as drawn; whatever is held is drawn at the hand, not at the asked point.
- `HUDCLOCK` off; the clock is the three-panel card (`clock3`) at the four marks. Captions exactly as scripted.
- The two POP! marks come 0.25 s after their lines (r03, s05), so that no cut falls inside a line (the word POP! is still spoken).

## Open faults and substitutions (honest list)
1. No voice and no mix has been heard by anyone; eight guest recipes are unapproved stand-ins.
2. Staging the rig cannot do, replaced as follows. Pip "takes Arun's wrist": Arun holds his own hand out, Pip beside him. Momo "puts
   a paw on his arm": she stands close. Momo's tub test, Pip rinsing and gloving the hand, Momo jamming the spare jug, Basil's torch
   in the jug: paws-only inserts with the buddy's head in a round portrait. In the tub test the paw lets each piece go about a
   third of the way above the water and it drops in (the short-forearm rule). Basil shutting the cooler lid is not shown. Basil's
   safety rope is a drawn band round his middle with Ms Okafor holding the other end. Bea's cup only tips towards the water (a
   kneeling arm cannot reach below the roof edge). Leo and Mrs Diaz cross the ladder on their knees, upright, hands just above the
   rails, not on all fours. Ms Okafor pushes the walkway by a rope loop on its end.
3. (fixed 29 Dec: k04 restaged with Kuya Jun whole; see the 29 Dec section. In item 2, the "paws-only inserts" are gone too.)
4. [chipin]: the chip is small and half hidden by the gloved hand at the port. z04: the bubble is squeezed beside the small GLITCH.
5. The pupils: eight drawn (four designs, varied hair); "twenty" is carried by the 20 / 20 tag, not by twenty figures.
6. The jug lantern (a torch in a clear jug of water) is drawn as glowing; it has not been tried in real life.
7. (fixed 29 Dec: the guests wear the reference looks.) Still open: pupil D, the boat crew and pupils E to H have no picture.
8. `e8props.js` still holds EP7's unused props; `earthP` there points at EP7's globe data, which is not loaded (never called).
9. Scene name is empty for the e04 chant shot in the census (no effect on the picture).
10. (fixed 29 Dec, second pass: 137 and 148 show the whole Stranger.)
11. x08: after the torch is in the jug Ms Okafor's hand stays raised and empty. 113 k04: the spare jug goes behind the deck, not visibly under it.
