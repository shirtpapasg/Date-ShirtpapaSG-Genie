# TheOneApp, ADVENTURE S1 EP5 "The Fuzz That Ate the Island": THE FULL EPISODE IN 2D, v2 after QA round 1. STATE (18 Dec 2026)
The teacher, 17 Dec 2026: "no 3D video for now. Too expensive to make." then "Make them in 2D". EP5's script (vault
`Plans/videos/Adventure/s1_ep05_fuzz_script.md`, v2 approved 17 Dec; written for 3D) is built here with the 2D Adventure pipeline, line
for line. **Built (v2): the whole episode, body 10:30.7 (630.68 s), 1920x1080 at 60 fps; with the 18 s intro placeholder in front 10:48.7
(648.70 s; the body starts at 18.021 s).** (v1, commit f659236b, was 10:23.5 / 10:41.5.) P3 Chapter 2, fungi and bacteria (P3-definitions rows 2.26-2.32), Season 1 (P3).
**A PREVIEW BUILD: NOT uploaded; nothing on YouTube, in TheOneApp, on the website or in the vault changed.** Built on S1 EP3's code
(`adv_s1ep03/`, untouched; the shared `../kit/` untouched: the one kit file that needed a change was copied here as `bubble_layout5.js`).

## v2: QA ROUND 1 FIXES (17 Dec 2026, late; the list is `qa/QA_round1.md`)
An independent QA pass on the first build said PASS WITH FIXES. This build answers it. **No spoken word changed**; one line was ADDED
(m05, the subscribe line). The timeline before 10:13 is unchanged to the frame; the episode is 7.2 s longer at the end. The whole
episode was rendered again (the fixes and the new bubble places touch every part). QA's times are FULL-file times; below they are too.

**Must-fix**
1. **The cheese insert (7:47.7-7:54.2)** is drawn again: Uncle Lim stands behind the block and HIS HAND holds the knife; a dashed line
   shows the cut; **ONE cut** goes right through the block **2.5 cm from the edge of the green spot** (the red 2.5 cm bracket runs from
   the cut to the spot's edge and stays on the end piece); **the whole end piece** (the spot, the 2.5 cm margin and all the cheese under
   it) lifts off and drops **into a BIN** (THUNK!); the kept block is all clean yellow with a pale cut face (CLEAN CHEESE). Chip: ONE
   CUT, AT LEAST 2.5 CM FROM THE SPOT. The two-line small print is on for the whole insert (6.4 s) and comes back for the first shot
   of the cooking montage, where Uncle Lim cubes the clean cheese (8:09.0-8:12.0, 3 s more): 9.4 s in all (it was 6.5 s).
2. **HOORAY!** sits on the empty wall up right, clear of Adi's face and raised hand. **`face_cover_scan5.js`** (a copy of
   `../qa/face_cover_scan.js`) now also measures every stand-in face: `e5art.js` marks each person's head, the Supplier's hood and Adi
   lying down with a `data-face5` box. Whole episode: **no face covered**.
3. **The pronunciation test clip**: `test_clip_names.mp4` (44.2 s, `make_test_clip.sh`), the episode's own takes under plain cards:
   Heart "Pulau Ubin"; Adi's voice "Ah Ma..."; Momo "Ah Ma's yoghurt"; Pip "Adi"; Ah Ma's voice "Adi is hot..."; Adi's voice; the
   nurse's voice; Heart "Fungi and bacteria...".
4. **Like and subscribe**: a new beat before the end card (10:34.6-10:41.8): Heart, "Grown-ups, if this helped, like and subscribe for
   the next adventure!" over `../subscribe_end.js` (Pip boops LIKE, Momo rings the bell, Basil pushes SUBSCRIBE), as EP3.
5. **Pip's plan board**: DRY, COOL and OPEN AIR pop in on "Warm", "damp" and "helps" of the line before (marks pl1-pl3), so all three
   are up from 2:54.7 and readable for 3.4 s before the cut at 2:58.1.
6. **Ride 2** goes in by the **Sparkle Warp**, as ride 1 and the script (it was the Bubble Pop); the Sparkle Warp back is kept.
7. **`swap_intro.sh`** encodes the intro with the body's colour tags (tv range, bt470bg; the pixels are converted to that matrix), takes
   the body's `.srt` as a 4th argument and writes the shifted `.srt` by the MEASURED length of the encoded intro, then prints the length,
   the colour tags, the decode-error count, loudness and true peak. `finish.sh` shifts the full `.srt` by the slate's measured length
   (18.021 s; it was 18.000) and tags the slate the same way.

**Nice-to-have (all done unless it says not)**
- **Bubbles off the prop being talked about**: the slice (1:22), the spore case (1:54), the fan's head (2:10), the two cross-sections
  (7:38; Pip stands below them now), the cheese (7:42-7:47), Ah Ma's cup (9:26), the blue cheese (7:55): each prop is an obstacle for
  the layout (`obst()` in `e5art.js`). **No narrow columns**: a bubble's narrower forms stop at 280 px and 3 lines (they went to
  190 px and 5 lines). "Ah Ma" never breaks across two lines (a no-break space inside the name when a bubble wraps).
- **Floating props**: the clipboard (0:34) and the loudhailer (4:28) are held by Uncle Lim's arm; the cheese wedge is gone (the end
  piece goes in the bin); the montage knife (8:10) is in Uncle Lim's hand; the bottle (8:28) stands on a crate; the rolls (9:10, 9:30)
  sit on plates on a table.
- **Scale**: the ISLAND SPRING bottles of the drinking montage (4:22) are hand-sized and each is held and tipped by a neighbour; the
  cheese block at 7:24 is about 0.6 of what it was (wider than Uncle Lim, lower than his chest).
- **Text**: the spray's and the zapper's labels and FLOUR on its sack are fitted to their width; the sack stands under the list, not on
  it; FERRY: BACK TODAY fits its sign; the GERM-ZAPPER can lands inside the frame (6:38); the notebook is inside the frame
  (8:38-8:42); the COMMUNITY HALL sign is whole or out of frame in every hall shot (9:10, 9:19-9:32).
- **Small print and the tag**: while a small-print pill is on, the stand-in tag sits under the logo (top left), not beside the pill.
- **Acting**: Momo's paw on GLITCH's arm in the BUT WAIT! shot (6:20-6:25; GLITCH is in the shot, her arm reaches across); Ah Ma
  stands behind her two trays with her arms out over them (6:15-6:19) and slices the blue cheese with a knife (7:57); Basil's arm
  reaches over and pats GLITCH's head (9:54.5); the Adi lookalike of the cooking montage is now a neighbour in green with a bun.
  **Pip at 4:16-4:18: only partly.** There is no angry painting of Pip (his poses are sit, cheer, oops, thinking, surprised, arms
  crossed, waving, pointing, run, back, and a squeamish one that wears a helmet). He has his arms crossed and two red anger marks by his ears; his painted
  mouth still smiles between words. Needs a painted "angry" pose.
- **Captions**: `make_srt.py`: one- and two-word pieces join their neighbour in the same line (177 cues, none of 1-2 words alone; the
  old #7, #32, #35, #113, #116 are gone); a long sentence splits in the middle, never with a one-word tail; a cue starts at the first
  audible 20 ms of its words in the line's own wav.
- **Voices: no cleaner take found, the three takes are unchanged.** "All germs are bad" (d05) and "The yeast did it!" (x03) transcribe
  correctly from their own wavs (Whisper small.en): the takes are clean and it is the mix around them that blurs the first word.
  "Error. Error." (b23) is GLITCH's vocoder effect on a short word; four respellings ("Err-or", "Error! Error!", "Air-er", "An
  error") were tried and all read worse or broke the word alignment, so the first take is back. A fix needs a different effect setting
  or a ducked bed for those three lines, and an ear to judge it.
- **Small**: the bolt under the peeling sticker is bigger and yellow on navy, and a red ring draws round it (no orange "?" there); the
  third item of Pip's list is a grey "… BREAD" pill (no orange "?").

**Left for the teacher, as QA asked** (not changed): the counter gap at 6:14-6:21; "Rods, balls, spirals"; "OPEN AIR"; how "fungi" is
said; the stand-ins' looks and voices; the rest of the script's ending.

## QA ROUND 2 FIXES (18 Dec 2026; picture only, the sound track of v2 is reused with `AUDIO_FROM=<old body mp4> ./finish.sh`)
No spoken line, cue, timing or shot length changed (`finish.sh` copies the old body's AAC track with `-c copy`). Times are FULL-file times (body + 18.021 s).
**Must-fix**
1. **Third arm** (a code-drawn `armTo` tube arm on top of a painting that still shows its own arms) is gone everywhere. Uncle Lim (0:33-0:38 clipboard,
   4:27-4:32 loudhailer, 8:09-8:12 cheese chop) now uses the rig's own raised arm (`lim_wave`: `limAt(..., { wave: 1 })`, flipped for the loudhailer and the
   chop) with the prop in front of the painted hand and a drawn fist over the grip; the montage knife swings about the grip, its tip lands on the board.
   Momo 6:20.5-6:25.5: the tube is removed (her painted paws only; the speaking sprite is the same as before). Basil 9:54.5: his painted waving arm
   (`keepPose`) pats over GLITCH's head, Basil and GLITCH moved so the hand is over the head. `armTo` is no longer used by any shot.
2. **Cheese insert 7:48-7:50.4**: a `knife-hand` obstacle in the knife's column so the bubble moves to Lim's left (`bubble_layout5.js` re-run: only the
   bubbles of the changed shots moved); the blade's travel stops at the board (tip at the block's base); the hand starts below the chip.
**Nice-to-have (all done)**: Pip 4:16-4:20 shows his thinking (worried) painting, `co: { keepPose, nofx }` (no pose-swap pop); pose-swap sparkle rings
removed at 2:15 (Momo "No!"), 6:20 (BUT WAIT) and 10:18.7 (`co: { nofx: 1 }`; NOTE: `cuB` forwards only `co` to the buddy); small print 40 px (was 28);
cheese block K 1.45 (was 1.7), the bin moved right so the wider pill does not hide its label; the blue-cheese slab (7:54) stands on a board with two legs and
the small slab no longer tilts; the hall sign is whole in the hand-washing insert (9:17-9:20: `hallBack(960, 560, 1.5)`).
**Teacher, 18 Dec ("The body looks disjointed")**: `person()` in `e5art.js` redrawn: neck overlaps head and collar (a shirt-coloured collar), arms start at the shoulder
corners (sleeve = shirt colour, hand on the sleeve end), legs start higher so they come out from under the hem, rounded shoulders (Bezier). The 46 five-second chunks that
draw a `person()` were re-rendered (probe: wrap `person`, render every 6th frame); the other chunks are from the first v3 pass (same code otherwise). The Supplier's cape is unchanged.
Checks (v3): full 648.704 s (old 648.704 s), body 630.683 s, 0 decode errors, -16.0 LUFS, -3.6 dBTP, audio stream md5 identical to v2, captions = the v2 files.
**v4 (18 Dec)**: the cheese insert (body 450-455.8) no longer has a tube arm: Uncle Lim is flipped, in the `lim_wave` pose, his raised hand on the knife grip (drawn fist); he sinks 0.8 x the knife's travel
behind the block. Pose-swap sparkle rings (`nofx`) are off in the cheese talk (d21-d25: Pip `nofx`, Momo d22 `co:{nofx}`, Momo d24). A probe (wrap `buddy0`, look for the ring's `#DDD3FF` puffs) lists ~79 more swap rings in the
episode, all at pose changes at ordinary beats; left as the series' pose-swap effect. Only body 235-245 (b13 bubble layout re-run for Pip's pose) and 435-470 were re-rendered (`render.js 1 3 t0 t1`, chunk aligned) and spliced
into v3's video with `-c copy` (`-frames:v` exact cuts, 37841 frames); `finish.sh` with `AUDIO_FROM` then made body, full (slate) and preview. `_v4` files.
Outputs: scratchpad `adv_ep05/` `*_v3` files. `stills.js <outdir> <body t...>` (copied from adv_s1ep06) looks at any frame of the page before a render.

## v5: no magic motion (18 Dec 2026; the teacher's rule: nothing moves by itself; "Hold EP5 and fix")
Picture only: `AUDIO_FROM` = the v4 body's AAC track (copied), body length unchanged (630.683 s, 37841 frames). Only the chunks that hold these shots were re-rendered
(`render.js 1 3 t0 t1`, 5 s aligned, 100 s in all) and spliced into v4's video with `-c copy` (`-ss` + `-frames:v` exact cuts); `swap_intro.sh` with `intro_v5_60fps.mp4` made the final (648.709 s, 0 decode errors, -16.0 LUFS).
New helpers in `e5art.js`: `fistHand` (a real fist: palm, finger bumps, thumb) and `gripArm` (two-bone arm, elbow bends down, hand ON the grip point); `tubK` takes `nolid`.
Body times, what changed:
- **mont1+2.1** (124.6-126.7): the loaf and bananas no longer fly: the bag is shown already full (FLUMP! stays as the sound word).
- **squeak** (140.7-143.5): the Supplier's gloved hand (teal sleeve, `gripArm`) holds the lid's end and the lid lifts WITH the hand (`squeakTub` in `e5s1.js`).
- **a123** (171.1-178.0): the underline under GLITCH: EASY TO UPGRADE is already drawn (nobody draws it with no pen).
- **bottles on the table** (188.7-191.1): the lying bottle no longer rocks by itself (static).
- **chase1+7.6** (280.0-283.2): the fallen tree is shown already cleared to the side, Basil cheers from the start; the word is CLEAR! (was HEAVE!).
- **phew2** (382.3-384.7): Ah Ma's hand (purple sleeve) grips the cloth's shoulder and lifts it with it (`phewHand` in `e5s3.js`; it stops at 0.8 lift so the hand never holds nothing).
- **d23** (449.7-456.1): Uncle Lim's raised hand stays on the knife; the cut end piece is no longer thrown in an arc: after the cut it is shown already in the bin.
- **mont3 dough** (474.0-477.0): the dough no longer pulses by itself (static).
- **crash** (483.0-485.8): the crates are shown already toppled and the loaves spilt.
- **crunch** (562.7-565.3): Adi's hand holds the bucket (a fist on its base), the bucket is tipped over the heap and the scraps fall (gravity after the pour).
- **splash** (604.4-607.2): the notebook is shown already open, the white-sleeve hand resting on its edge.
- **d15** (yeast): checked, no spoon is drawn and nothing is stirred (only the foam grows): left as is. Other time-driven props in `e5s1/2/3.js` (flashlight beam, swimming bacteria, the dropped can, held bottles and knife) are fine.
Not done (time): the code-drawn people's hands are still the round-hand `person()` of round 2 (joined two-bone arms, a disc hand); EP6's finger hands were not ported.
Outputs (scratchpad `adv_ep05/`): `adventure_s1ep05_2d_body_v5.mp4`, `adventure_s1ep05_final_v5.mp4`, `adventure_s1ep05_final_v5.srt` (= the v4 file), `adventure_s1ep05_final_preview720_v5.mp4`, `fixes_contact_sheet_v5.jpg`.

## THE INTRO IS A PLACEHOLDER (swap it before any release)
`TheOneApp_Adventure_intro_v5.mp4` is not on this machine. The full file opens with an **18 s slate "INTRO v5 GOES HERE"** (a count on it,
a soft tick each second; `make_slate.js`). The episode **body is its own file** (`adv_s1ep05_body.mp4`), and the full file is slate + body
joined by ffmpeg's concat demuxer without re-encoding. To put the real intro in: `./swap_intro.sh <intro_v5.mp4> <body.mp4> <out.mp4> [body.srt]`
(re-encodes the intro once to 1920x1080, 60 fps, tv range / bt470bg like the body, AAC 48 kHz stereo, time base 1/15360, then concat,
body untouched; with the body's .srt it writes the shifted .srt; it prints where the body starts, the colour tags, decode errors,
loudness and true peak. Tested with a 4 s 24 fps dummy: body starts at 4.038 s, 634.72 s, tv,bt470bg, 0 decode errors, -16.0 LUFS,
-3.6 dBTP, first caption at 0:07.693 = 3.655 + 4.038). Every time in the sections below the v2 list is a BODY time; add 18.021 s for
the full file.

## STAND-INS (say so to the teacher)
The buddies are the teacher's plain paintings (no clothes, no items). **Code stand-ins, and every frame with one carries the corner tag
"Stand-ins until the paintings arrive: <names>"** (`e5s1.js siTag`; `e5art.js SI()` registers each one drawn):
- **GLITCH v0.3** (as EP1-EP3, `glitch3.js`).
- **The Relief Supplier** (Dr Shortcut undercover): a hooded rain cape; **his face is never drawn** (a dark hood opening); a pink smiley
  sticker over the lightning-bolt badge on his chest (it peels at one corner in the close: the edge of a bolt); on the ferry only a hand
  in a white sleeve.
- **Ah Ma** (grey bun, glasses, a flowered purple blouse), **Adi** (about 9: yellow T-shirt, a red swollen knee, later a bandage), **the
  nurse** (blue scrubs, a green-cross badge), **the ranger** (khaki, a brimmed hat), **the kampong families** (six plain figures, v1-v6).
- **Uncle Lim** is the teacher's Lim rig as EP1-EP3 and **still wears his bike helmet** (no plain-head painting; flag, as before).
- Every set and prop is code art (`e5art.js`): Pulau Ubin's jetty, kampong, store room, Ah Ma's kitchen, the flooded path, the clinic
  boat, the community hall and its charcoal oven; the two ride worlds (inside the mouldy bread; inside a drop of water: rods, spheres
  in chains, spirals, **no faces**); loaves, rice sacks, bananas, tins, the sealed tubs, ISLAND SPRING bottles, the ANTI-FUZZ spray, the
  GERM-ZAPPER, the notebook (GLITCH: EASY TO UPGRADE), the microscope (EP2's), tempeh, yoghurt, yeast, dough, rolls, hard cheese and
  blue cheese, the stretcher, the medicine packet, the 1928 dish card, the compost heap (the worm has no eyes).
- **New guest voices, not yet heard by the teacher** (`make_voice.py`): Ah Ma (bf_emma .55 + af_nicole .45, median 178 Hz), Adi (am_puck
  .5 + af_river .5, formant 1.13, median 262 Hz), the nurse (bf_isabella .6 + af_kore .4); the Supplier uses the 3D EP4 film's "salesman"
  recipe (am_onyx .6 + am_fenrir .4: the same man) and the ranger the 3D EP4 film's ranger recipe. "Pulau Ubin" is said "POO-lao
  OO-bin" and "Adi" "AH-dee" (script.py PRON; the captions keep the spelling). Send test clips before any release.
- **Ambience**: the sau library is missing here, so `../kit/synth_sfx.py` makes birds, wind and the far murmur, and `make_amb.py`
  (new) makes rain and sea loops; `song.js` has two new beds for them (R.rain, R.sea).

## The format (the 3D style, in 2D)
- **No viewer picks, no lock-in rings, no P3 LOG cards, no PAUSE & PREDICT, no MISSION COMPLETE / quiz ending, no score bar**: a pure
  adventure, as the script. It ends on an end card (the Adventure card, the title, the three safety lines), then black.
- Every line under 8 s (longest d12 7.46 s; 103 lines); every shot under 10 s (longest 8.17 s); cuts only in the gaps between lines; 2 camera
  moves (the two shrinks). 151 staged shots: 40 CU, 39 INS, 30 MED, 21 WIDE, 15 CARD, 4 TWO, 2 MOVE.
- **The counter-example rule**: GLITCH's four wrong ideas each show a small orange ? on his header sign from its first frame, the big ?
  from the counter-example line + 1 s, then a red X and the right idea in green when beaten: FUZZ IS DIRT: WIPE IT OFF (a101 -> Pip's
  weed, a102; beaten at "Bread mould is a fungus"), WARM AND SEALED KEEPS FOOD SAFE (a118 -> Momo's lunchbox, a119; beaten at "Keep food
  dry and cool"), CLEAR WATER IS CLEAN WATER (b03 -> Pip's paw prints, b04; beaten in the drop), ALL GERMS ARE BAD: ZAP THEM ALL (d05 ->
  Ah Ma's "Stop! That's my yoghurt!", d06, then Momo's BUT WAIT!, d07; beaten at "Upgrade... uninstalled"). Basil's "Mouldy means bin!"
  (d19) carries a ? and is answered by Ah Ma at once (d20, BUT WAIT!: the twist).
- **The cheese twist** as approved: Ah Ma's "Bread is soft and full of holes. This cheese is hard."; the split screen (threads all
  through the bread, stopped near the surface of the cheese); an ADULT (Uncle Lim) cuts a thick piece (the 2.5 cm mark on screen); blue
  cheese; small print in two lines: "Only HARD cheese, cut by an adult, at least 2.5 cm round the mould." / "Bread, soft cheese and
  cooked food: throw it away."
- **Safety small print on screen**: "Never eat mouldy food. Throw it away." (a115); "Drink only clean water from an adult." + "Wash your
  hands with soap before eating." (the 4:02 montage; the second again at the feast); "A cut that gets red and hot needs a doctor." (b15);
  the cheese lines (d23); the three lines on the end card. ("Never eat wild mushrooms." is not shown: no mushroom appears.)
- **The clock**: five clock cards, COMMUNITY DINNER 7:00 P.M. on each: 9:00 A.M., 12:00 NOON, 3:30 P.M., 6:15 P.M. (red), 7:00 P.M.
- **The two rides**: MOVE 1 at 1:09.4 (Sparkle Warp into the mouldy slice: the sponge cave, the threads, the spore stalks, the fan's
  wind), POP! back at 1:48.4; MOVE 2 at 3:36.1 (Bubble Pop into a drop of the bottled water on the microscope slide), POP! back at
  3:52.6 (Sparkle Warp: its landing keeps GLITCH 60 px clear of the buddies).
- **The walks** (the cut-out puppet rig, version B, feet planted; shots of their own): 2:02.5 Basil and Momo carry the mouldy food out;
  4:33.4 Pip and Momo along the flooded path; 8:38.8 Basil and Momo through the rain; 8:42.2 Pip beside GLITCH (he rolls).
- **GLITCH's lightning bolt**: "for one frame" at 5:15.3 is 3 frames at 60 fps (50 ms); "for two frames" at 10:14.9 is 5 frames (83 ms);
  one flash each, small, on his screen.

## Script: what the build changed (no spoken word changed)
- **All 102 spoken lines of the script match its table word for word** (checked by script in v1: 102 rows, 0 differences, 1,038 words;
  none was touched in v2). **One line added in v2**: m05, Heart, "Grown-ups, if this helped, like and subscribe for the next adventure!"
  (QA round 1, item 4; 103 lines, 1,049 words). The 3D shot
  directions became 2D staged shots (the table below).
- **Timing**: the real times are the voices'. Body 10:30.7 against the script's 10:34. Cold open 0:00, title 0:47.0, Act 1 0:50.6, ride 1
  1:11.0, back in the store 1:49.9, Act 2 2:58.0, ride 2 3:37.8, the mud on the label 3:54.1, Act 3 5:23.0, the climax 8:24.8, the close
  9:38.8, like and subscribe 10:16.6, the end card 10:23.8, black 10:29.8.
- **Sound-effect beats made shorter than the script's model** (so the wrong idea is answered sooner and no shot is empty): GLITCH's
  PSSSSHT! 1.5 s (script 3 s: Ah Ma's "Stop!" lands 1.74 s after his wrong line, Momo's counter-example 6.58 s after it; both are in the
  script's order); the other silent beats 2.6-3.4 s.
- **Music-only montages split into shots under 10 s**: 6 s -> 3 shots (2:02.5; 4:02.6), 10 s -> 3 shots (4:33.4; 8:38.8), 12 s -> 4
  shots (7:51.0), 8 s -> 3 shots (8:56.4).
- **Inserts where a character speaks keep the speaker at the side as a host** (the 2D rule: the speaker is in the shot): the notebook
  (the hooded Supplier beside it; in the last close-up only his white sleeve and hand), the medicine packet and the dish card (the nurse),
  the tummy cut-away, the split screen and the compost (Pip), the cheese cut (Uncle Lim), the blue cheese and the sticker (Momo), the
  yeast bowl (Ah Ma), the log screen (GLITCH).
- **Staging**: the scenes after each POP! open on a WIDE / INSERT (the 2D rule); "Pip pulls him back" is a tug on Basil (YOINK!), "Momo
  grabs his arm" is her BUT WAIT! close-up, "torch under his chin" a warm glow under Pip; the hug, flex, knead, carry and sniff poses
  are not painted (the paintings beside the props); the stretcher is carried through flood water that hides the walkers' feet; the
  cooking montage is in Ah Ma's kitchen (the hall's charcoal oven is the climax's idea).
- **Close-ups sit a little lower and smaller than EP3's** (the head's top about 45 % down), so the speech bubble sits over the head.

## Files
`script.py`, `make_voice.py` (EP3's + five guest voices + this episode's aligner words), `build_tl.py`, `dump_cues.js`, `cue_check.py`,
`counter_check.py`, `song.js` (EP3's + the rain and sea beds), `make_amb.py` (rain.wav, sea.wav), `sound_cues.js`, `advv3lib.js`,
`advbase.js` (EP3's, unchanged), `e2art.js` / `e3art.js` (EP2's and EP3's props, a few reused), **`e5art.js`** (the people stand-ins, the
sets, the ride worlds, every prop), **`e5s1.js`** (helpers, the frame wrapper and the stand-in tag, cold open, title, Act 1), **`e5s2.js`**
(Act 2), **`e5s3.js`** (Act 3, the climax, the close), `e5fin.js` (the shot list), `page.html`, `bubble_layout5.js` (the kit's bubble
layout + these changes: labels inside a softly blurred backdrop are not obstacles; narrower forms stop at 280 px and 3 lines; the pop-in
overshoot stays inside the frame), `face_cover_scan5.js` (the QA scan + the stand-in faces), `make_srt.py` (the captions),
`make_test_clip.sh` (the name and voice test clip), `make_shot_table.js` (the table at the end of this file), `make_slate.js`, `run_render.sh` / `finish.sh` (body,
slate, full; **AAC without perceptual noise substitution**, see Checks), `swap_intro.sh`, `postqa.sh`, `qa/` (the reports).
`bg` -> `../p4ep03/bg`, `spr` -> `../p4ep02/spr`, `audio` -> `../p4ep03/audio`; `voice`, `out`, `walk` -> `/dev/shm/adv_s1ep05/` (RAM;
not committed). No mp4, wav or m4a is committed.

## Rebuild
`mkdir -p /dev/shm/adv_s1ep05/{voice,out,walk,sfx,render}` -> `python3 make_walk_cycles.py /dev/shm/adv_s1ep05/walk` ->
`python3 ../kit/synth_sfx.py /dev/shm/adv_s1ep05/sfx && python3 make_amb.py` -> `/home/user/heart-tts/venv/bin/python make_voice.py` ->
`python3 build_tl.py 1` -> `node dump_cues.js 1` -> `python3 cue_check.py` -> `SFX_DIR=/dev/shm/adv_s1ep05/sfx node song.js 1` ->
`python3 counter_check.py` -> `node bubble_layout5.js . 1` -> `node ../kit/shot_check.js . out/shot_census.json .1` ->
`python3 ../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> (from explained2/) `node adv_s1ep05/face_cover_scan5.js adv_s1ep05 1
0-631` -> `./run_render.sh` (flock /tmp/explained_render.lock; 3 workers; 45-52 min) ->
`/dev/shm/adv_s1ep05/adv_s1ep05_body.mp4` + `adv_s1ep05_full.mp4` -> `./postqa.sh`. All node commands with `NODE_PATH=$(npm root -g)`.

## Checks (v2, 18 Dec 2026; reports in `qa/`)
Outputs (RAM, copied to the session scratchpad `.../scratchpad/adv_ep05/`; not committed): `adventure_s1ep05_2d_full.mp4` (slate + body,
648.70 s = 10:48.7, 167.6 MB), `adventure_s1ep05_2d_body.mp4` (630.68 s = 10:30.7, 166.9 MB), `adventure_s1ep05_2d_preview720.mp4`
(1280x720, 60 fps, 39.3 MB, CRF 27 capped at 380 kbit/s), the two `.srt` files (177 cues; the full one shifted 18.021 s), `swap_intro.sh` and
`test_clip_names.mp4` (44.2 s, -16.1 LUFS, -2.9 dBTP, 0 decode errors).
- **ffprobe**: body `h264 1920x1080 yuv420p 60/1, 37841 frames`, tv range / bt470bg, AAC 48 kHz stereo; full `38921 frames` (1080 slate
  + 37841), the slate tagged tv / bt470bg too.
- **Loudness and true peak**: body **-16.0 LUFS, -3.6 dBTP**; full **-16.0 LUFS, -3.6 dBTP**; preview (39.3 MB) -16.0 LUFS, -2.8 dBTP. **0 decode
  errors** on all three. No silence over 2 s (below -50 dB) and no black over 2 s in the body or the full file (the slate ticks once a
  second; the cut to black is the last 0.9 s).
- **A fault found and fixed in the mux**: the first mux read +1.8 dBTP although the mix and the limiter's output peak at -3.6 dBTP.
  ffmpeg's AAC encoder used perceptual noise substitution on the noisy clicks of some effects (snip, rim), and the decoder's random noise
  spiked a few samples to full scale, differently on every decode. `finish.sh` and `swap_intro.sh` now encode with **`-aac_pns 0`**
  (-3.4 dBTP, the same on every decode); the five knife chops of the cooking montage use "tok", not "snip".
- **cue_check**: 276 cues, 76 bed spans, every cue finite, every valued sound has its value. The mix: 630.88 s, -15.8 LUFS.
- **shot_rules** on the census and on the video (the body): **ALL RULES PASS**: 0 cuts inside lines, 0 cropped faces / bubbles /
  sound-words, the speaker in the shot for every line, longest declared shot 8.17 s, 2 moves, GLITCH >= 60 px from every buddy, his
  eyes never covered, no frozen pose, Basil painted only, every scene opens on a WIDE / INS / CARD; every cut changes > 35 % of the
  picture on the rendered video (weakest real cut 42 %: the dark kitchen wide -> Uncle Lim in the dark kitchen).
- **hold_check**: longest hold 8.25 s (2:08.5), **0 over 10 s**. (The 18 s slate of the full file is one hold by design.)
- **camera_motion_check**: **PASS**: 1 measured "move" of 28 px at 10:00.3-10:04.3 (the close-up of the Supplier's chest: the cape's
  slow sway at that size, not a camera move; 2 allowed); largest travel in a still shot 43 px.
- **face_cover_scan5** (the page, 0-631 s, 5 fps, covered = 12 % of a face): **no face covered**. It measures the buddies, GLITCH,
  Uncle Lim and, new in v2, every stand-in face (Ah Ma, Adi, the nurse, the ranger, the Supplier's hood, each villager). v1's scan did
  not measure the stand-ins and missed HOORAY! over Adi's face.
- **The counter-example check**: **PASS**, 5 wrong ideas, each answered within 5 s of the wrong line's end: a101 -> a102 0.43 s; a118 ->
  a119 0.42 s; b03 -> b04 0.42 s; d05 -> d06 (Ah Ma's "Stop! That's my yoghurt!") 1.74 s, and Momo's BUT WAIT! counter-example d07 6.58 s
  after d05 ends (the script's order: the spray, Ah Ma, then Momo); d19 -> d20 0.42 s.
- **Every line under 8 s** (longest d12 7.46 s, a116 7.36 s, d04 7.05 s); all 103 lines aligned word by word.
- **Looked at (v2)**: stills of every changed shot, then every 2 s of the page before the render (315 stills), and every 2 s of the
  rendered full file (325 stills). Fixed after looking in v2: the knife arm coming out of the cheese (Uncle Lim stands higher, his
  shoulder shows); the end piece showing beside the bin after the drop; the two cross-section labels under the logo; a bubble 3 px out
  of frame for one sample (the pop-in overshoot); the bubble on Ah Ma's cup and on the blue cheese; the small-print pill on the stand-in
  tag at the basin; HOORAY! on Adi's raised hand; the chip touching Momo's bubble at the cheese.
- **Looked at (v1)**: stills of every shot and every 2 s of the page before the render (two passes, at odd and even seconds), and stills
  every 2 s of the rendered full file (320 stills). Fixed after looking: the fan's LIVING sticker (EP1's prop); Adi sitting above his
  bench; the bottle and the can held over GLITCH's eyes; the notebook mirrored in the Supplier's hand; the threads running out of the
  bread cross-section; the red ring beside the mould spot, not on it; the bolt not showing under the peeled sticker; word cards empty
  for 2 s before their word (now from the line's start); the cooking montage in the hall before the hall is thought of; speech
  bubbles squeezed into the corners (the rule signs made smaller and moved to the inset's side, the blurred backdrops' labels no longer
  obstacles, the close-ups a little lower); Basil's head cut by the frame in the wind close-up; GLITCH flying through the buddies in the
  two POP! backs; the falling can crossing GLITCH's face; **the stand-in tag naming the wrong people on the first frame drawn in a
  scene** (the engine draws another frame from inside a frame; the tag's list is now saved and put back); Uncle Lim sliding with the
  stretcher (the flood water now hides the walkers' feet: 10 s re-rendered and spliced in at the 275 s and 285 s keyframes, 37411
  frames, 0 decode errors); the slate in a fall-back serif font.

## Known faults and what is still open
- **The intro is a placeholder** (see the top). **Stand-ins everywhere but the buddies** (see STAND-INS); the guest voices are new.
- **Bubbles**: 118 of the 176 bubble pages sit over the speaker's head; 58 sit beside it, 17 of them in a narrower form (3 lines at
  most, 280 px at least); none covers a face or the prop being talked about, and every one is inside the frame.
- **Pip is not angry at 4:16** (body 3:58): no angry painting; arms crossed and anger marks only (see the v2 list).
- **The three voice takes QA named are unchanged** (see the v2 list): "Error. Error.", "All germs are bad", "The yeast did it!".
- **The code arms** (Uncle Lim's with the clipboard, the loudhailer and the knives; Momo's on GLITCH's arm; Basil's patting GLITCH) are
  plain curved sleeves with a round hand, drawn over the paintings and the Lim rig: they read, they are not pretty.
- **WHOOSH! of ride 2** sits over the microscope's head for its 0.9 s (the transition picks the spot).
- **Poses not painted**: thinking / worried for Pip and Momo (their sitting paintings stand in), hugging, flexing, kneading, carrying,
  sniffing; GLITCH's can and bottle sit at his wheel (his "hold" pose's hands), not in a raised hand.
- **The stand-in people do not walk**: only the neighbour at the stretcher has a simple leg swing; the others stand, wave or point.
- **Sound**: no recorded ambience (all made in code); thunder is a synth blast and rumble; nobody has listened to the mix by ear here
  (levels and peaks are measured). Heart's lines have no on-screen caption (as EP1-EP3); the `.srt` files carry every line.
- **Not done here** (the main session's job): the teacher's look at the preview and the test clip, a thumbnail, title /
  description / chapters, the upload kit. Nothing is uploaded.

## Shots (152 staged shots; cuts only in the gaps between lines; 2 camera moves; body times)
| # | Start | Kind | Scene | What |
|---|---|---|---|---|
| 1 | 0:00.0 | INS | cold | INSERT (0:00, the hook): a torch beam in the dark store room: loaves, rice sacks and bananas furred in green, white and grey fuzz (CREAK...); PULAU UB... |
| 2 | 0:03.5 | WIDE | cold | WIDE: the grey sea, the empty jetty, the sign on its post: FERRY SUSPENDED (Heart: Three days after the storm, no boats can reach Pulau Ubin.) |
| 3 | 0:07.4 | MED | cold | MEDIUM: Ah Ma at the store door, a hand to her mouth: The emergency food! Yesterday it was fine! |
| 4 | 0:12.1 | INS | cold | INSERT: a fan by the door blows across the shelves; a faint dust drifts in the light (WHIRR...) |
| 5 | 0:14.8 | CU | cold | CLOSE-UP: Uncle Lim with his list; on screen COMMUNITY DINNER 7:00 P.M.: Forty families. Dinner at seven. And nothing to eat. |
| 6 | 0:20.9 | MED | cold | MEDIUM: Adi on the veranda, a scraped knee from the flood, red and puffy: Ah Ma... my leg hurts. It's hot. |
| 7 | 0:25.4 | TWO | cold | TWO-SHOT: Momo and Adi; she looks at the knee, worried: That cut is red and swollen. He needs a nurse. |
| 8 | 0:29.4 | MED | cold | MEDIUM: a hooded man by his boat, crates of bottles ISLAND SPRING; a sticker covers something on his chest: Anti-Fuzz Spray! Twenty dollars! Clean wat... |
| 9 | 0:36.8 | INS | cold | INSERT: his notebook, half hidden under a crate lid: GLITCH: EASY TO UPGRADE (a whisper) |
| 10 | 0:40.1 | TWO | cold | TWO-SHOT: Pip and Basil at the store door: We save the food, we get Adi to a nurse. Before seven. |
| 11 | 0:44.9 | CU | cold | CLOSE-UP: Basil sniffs the air towards the bread (SNIFF!); he is tugged back: And maybe a snack on the way? |
| 12 | 0:47.0 | CARD | title | CARD: THE FUZZ THAT ATE THE ISLAND grows across the screen like mould; the TheOneApp, Adventure card (EP5, SEASON 1) |
| 13 | 0:50.6 | CARD | a1 | CARD: the clock card 9:00 A.M. · COMMUNITY DINNER 7:00 P.M. (TICK!) |
| 14 | 0:52.9 | MED | a1 | MEDIUM: GLITCH wipes a loaf with his arm (WIPE! WIPE!); header FUZZ IS DIRT: WIPE IT OFF (a small orange ? from its first frame): Fuzz is just dirt! W... |
| 15 | 0:58.2 | CU | a1 | CLOSE-UP (COUNTER-EXAMPLE): Pip, at once; an inset: a weed growing back from roots in a crack; the big orange ? on the rule; BUT WAIT!: When Uncle Lim... |
| 16 | 1:03.2 | CU | a1 | CLOSE-UP (NEW IDEA): Momo holds a mouldy slice up to the torch: Maybe the fuzz has hidden parts too. Let's look inside the bread. |
| 17 | 1:07.9 | WIDE | a1 | WIDE: a sparkle rings the trio and GLITCH by the mouldy slice (TWINKLE!) (Heart: Hold on tight!) |
| 18 | 1:09.4 | MOVE | a1 | MOVE 1 (camera move 1 of 2): THE SHRINK: the camera dives with them into the mouldy slice of bread (Sparkle Warp; WHOOSH!) |
| 19 | 1:11.0 | WIDE | ride1 | WIDE (the ride): golden-brown bread walls full of holes; white threads run through everything: We're in the bread! It's like a sponge cave! |
| 20 | 1:14.2 | INS | ride1 | INSERT: thin white threads burrow into the bread walls; red trace along one (Pip): Threads everywhere. Deep inside, where wiping can't reach. |
| 21 | 1:18.8 | CARD | ride1 | CARD: the word card BREAD MOULD IS A FUNGUS (Heart: Bread mould is a fungus that grows on bread.); the wrong idea FUZZ IS DIRT is beaten |
| 22 | 1:22.1 | INS | ride1 | INSERT: a thread tip; the bread round it softens and crumbles, and the bits move into the thread (Heart: It breaks down the bread into simpler substan... |
| 23 | 1:27.1 | CU | ride1 | CLOSE-UP: Momo, eyes wide: So the fuzz is alive. And it's eating the island's food! |
| 24 | 1:31.4 | WIDE | ride1 | WIDE: tall stalks with round black heads, like lollipops, sway above them (POP... POP...) |
| 25 | 1:34.0 | INS | ride1 | INSERT: a head bursts; a cloud of tiny spores drifts away (Pip): Spores! Fungi can reproduce very quickly through spores. |
| 26 | 1:39.0 | WIDE | ride1 | WIDE: a huge wind sweeps the spore cloud across to the next loaf: the Supplier's fan (WHOOOOSH) |
| 27 | 1:41.6 | CU | ride1 | CLOSE-UP: Basil braced against the wind: The fan! It's blowing the spores onto everything! |
| 28 | 1:45.3 | CARD | ride1 | CARD: the word card WIND SPREADS SPORES (Heart: When the wind blows, the spores are dispersed.) |
| 29 | 1:48.4 | INS | ride1 | POP! back (Sparkle Warp; not a camera move): they pop back, full size, in the store room |
| 30 | 1:49.9 | WIDE | a1b | WIDE: Pip switches off the fan (CLICK!); the door wide open: Fan off! Doors open! Fuzzy food out! |
| 31 | 1:54.8 | CU | a1b | CLOSE-UP: Basil, holding a mouldy loaf, mouth open: Just one bite of the clean end? |
| 32 | 1:57.0 | CU | a1b | CLOSE-UP: Momo takes it away; small print: Never eat mouldy food. Throw it away.: No! Eating mouldy bread can make you sick. The threads go right thro... |
| 33 | 2:02.5 | WIDE | a1b | WIDE (MUSIC ONLY, WALK): Basil hauls a crate out into the light, Momo behind with a bin bag (the cut-out puppet walk; feet planted) |
| 34 | 2:04.6 | INS | a1b | INSERT (MUSIC ONLY): the mouldy bread and fruit go into a bin bag (FLUMP!) |
| 35 | 2:06.7 | INS | a1b | INSERT (MUSIC ONLY): the tins and the dry rice sacks are saved (a green tick) |
| 36 | 2:08.5 | MED | a1b | MEDIUM: Uncle Lim counts what is left: Tins and dry rice: saved. Bread and fruit: gone. Not enough for forty families. |
| 37 | 2:16.6 | TWO | a1b | TWO-SHOT: Momo and Pip by the empty shelf: Why did it spread so fast? It was fine yesterday. |
| 38 | 2:20.7 | INS | a1b | INSERT: one of the Supplier's sealed tubs opens (SQUEAK!): steam fogs out, and the rice inside is furred grey |
| 39 | 2:23.5 | MED | a1b | MEDIUM: GLITCH; header WARM AND SEALED KEEPS FOOD SAFE (a small orange ? from its first frame): But warm and sealed keeps food safe! The Supplier said... |
| 40 | 2:28.8 | CU | a1b | CLOSE-UP (COUNTER-EXAMPLE): Momo, at once; an inset: a damp sandwich in a lunchbox, fuzzy; the big orange ? on the rule; BUT WAIT!: My lunch sat in a ... |
| 41 | 2:33.2 | CU | a1b | CLOSE-UP (NEW IDEA): Pip sketches a plan: DRY · COOL · OPEN AIR: Fungi grow on another object. Warm and damp helps them grow. Keep food dry and cool! |
| 42 | 2:40.1 | MED | a1b | MEDIUM: the Supplier, waving a pink can: Nonsense! My tubs are perfect. Buy the spray! |
| 43 | 2:45.4 | INS | a1b | INSERT: Basil sniffs the spray (PSSSHT! SNIFF!): just perfume |
| 44 | 2:47.8 | CU | a1b | CLOSE-UP: Basil, unimpressed: It smells like flowers. It does nothing. |
| 45 | 2:51.1 | INS | a1b | INSERT: his notebook; he underlines GLITCH: EASY TO UPGRADE (the hooded Supplier at its side, his face never seen): The grey one plans. The cat sniffs... |
| 46 | 2:58.0 | CARD | a2 | CARD: the clock card 12:00 NOON · COMMUNITY DINNER 7:00 P.M. (TICK! TICK!) |
| 47 | 3:00.3 | MED | a2 | MEDIUM: Ah Ma by Adi's mat, a damp cloth on his head: Adi is hot all over now. And three more children have tummy aches. |
| 48 | 3:06.4 | CU | a2 | CLOSE-UP: Momo, looking round the kitchen for clues: What did they all eat or drink? |
| 49 | 3:08.6 | INS | a2 | INSERT: on the table, empty ISLAND SPRING bottles (CLINK!) |
| 50 | 3:11.1 | MED | a2 | MEDIUM: GLITCH holds a bottle to the light; header CLEAR WATER IS CLEAN WATER (a small orange ? from its first frame): That's clear water. Clear water... |
| 51 | 3:15.8 | CU | a2 | CLOSE-UP (COUNTER-EXAMPLE): Pip, at once; an inset: GLITCH's screen under a torch, smudged with paw prints; the big orange ? on the rule; BUT WAIT!: Y... |
| 52 | 3:20.2 | CU | a2 | CLOSE-UP (NEW IDEA): Momo points at Uncle Lim's old school microscope on the shelf: Some living things are too tiny to see. We need a microscope. |
| 53 | 3:24.9 | MED | a2 | MEDIUM: Uncle Lim blows the dust off it (PFFF!) and adjusts the mirror: My school microscope. Forty years old. Still works! |
| 54 | 3:31.1 | WIDE | a2 | WIDE: the kitchen; a drop of the bottled water on the microscope's slide; a sparkle rings the trio and GLITCH (TWINKLE!) (Heart: A microscope allows u... |
| 55 | 3:36.1 | MOVE | a2 | MOVE 2 (camera move 2 of 2): THE SHRINK into a drop of the bottled water on the slide (Sparkle Warp, as ride 1; WHOOSH!) |
| 56 | 3:37.7 | WIDE | ride2 | WIDE (the ride): a glowing water world full of tiny drifting shapes: It's crowded in here! |
| 57 | 3:39.6 | INS | ride2 | INSERT: rods, little spheres in chains, spirals; a red trace round one of each (no faces) (Heart: Bacteria are tiny living things. They come in differ... |
| 58 | 3:44.7 | CU | ride2 | CLOSE-UP: Basil dodges a spiral (WHOA!): Rods, balls, spirals. Hundreds of them in one drop! |
| 59 | 3:49.0 | CARD | ride2 | CARD: the word card SOME BACTERIA MAKE US SICK (Heart: Bacteria can be harmful when they cause you to fall sick.) |
| 60 | 3:52.6 | INS | ride2 | POP! back (Sparkle Warp; not a camera move): they pop back, full size, at the microscope |
| 61 | 3:54.1 | INS | a2b | INSERT: Momo scrapes a streak of grey mud off a bottle label and holds it beside the stream bank's mud: a match (Momo): This mud on the label. It's fr... |
| 62 | 3:58.0 | CU | a2b | CLOSE-UP: Pip, angry, ears flat: He filled the bottles from the flood. That's what's making them sick! |
| 63 | 4:02.6 | INS | a2b | INSERT (MUSIC ONLY): the kampong pours the bottles away (GLUG GLUG) |
| 64 | 4:04.7 | INS | a2b | INSERT (MUSIC ONLY): Uncle Lim (an adult) sets a big pot of water to boil (BUBBLE BUBBLE) |
| 65 | 4:06.8 | INS | a2b | INSERT (MUSIC ONLY): Momo shows the children how to wash hands with soap, counting on her paws (SCRUB SCRUB) |
| 66 | 4:08.6 | MED | a2b | MEDIUM: Uncle Lim with his loudhailer: Boiled water only. And soap before you eat. Everybody! |
| 67 | 4:15.1 | MED | a2b | MEDIUM: the three children with tummy aches sip boiled water, already brighter (PHEW!) |
| 68 | 4:17.7 | CU | a2b | CLOSE-UP: Ah Ma, holding Adi's hand; small print: A cut that gets red and hot needs a doctor.: But Adi is worse. His cut is red and hot. |
| 69 | 4:22.7 | MED | a2b | MEDIUM: Uncle Lim points across the island: The clinic boat is at the far jetty. But the path is flooded. |
| 70 | 4:28.7 | CU | a2b | CLOSE-UP: Basil, sun on his back, flexing: I'm warm now. I'm strong when I'm warm. I'll carry the stretcher! |
| 71 | 4:33.4 | WIDE | a2b | WIDE (MUSIC ONLY, WALK): along the flooded path, Pip leads with the torch, Momo close behind (the cut-out puppet walk; feet planted) (SPLASH SPLASH) |
| 72 | 4:36.7 | WIDE | a2b | WIDE (MUSIC ONLY): Uncle Lim and a neighbour carry Adi's stretcher through the flood water (it hides their feet); Basil pushes the cart behind |
| 73 | 4:40.0 | WIDE | a2b | WIDE (MUSIC ONLY): a fallen tree across the path; Basil heaves it aside (HEAVE!) |
| 74 | 4:43.2 | MED | a2b | MEDIUM: the nurse on the clinic boat looks at Adi's knee: You came just in time. This cut has harmful bacteria growing in it. |
| 75 | 4:49.0 | INS | a2b | INSERT: a small packet of medicine and a clean bandage (the nurse at its side): This medicine stops harmful bacteria from growing. It's called penicil... |
| 76 | 4:55.1 | CU | a2b | CLOSE-UP: Momo, surprised: Penicillin. Wasn't that first found in... a mould? |
| 77 | 5:00.0 | INS | a2b | INSERT: an old photo-style card: a round dish with a fuzzy spot and a clear ring round it (the nurse at its side): That's right. A fuzzy mould on a di... |
| 78 | 5:05.7 | CU | a2b | CLOSE-UP: Pip, thinking hard: So a fuzz made the food bad. And a fuzz helps make Adi better. |
| 79 | 5:10.8 | CU | a2b | CLOSE-UP: GLITCH's screen spins; for a flash of 3 frames (50 ms), a lightning bolt; nobody sees: Then which fuzz is good? Error. Error. |
| 80 | 5:15.8 | CARD | a2b | CARD: the word card SOME FUNGI HELP · SOME FUNGI HARM (Heart: There are some fungi that are useful, while others are harmful to us.) |
| 81 | 5:20.0 | MED | a2b | MEDIUM: Adi, bandaged, smiles weakly at Ah Ma (DING) |
| 82 | 5:23.0 | CARD | a3 | CARD: the clock card 3:30 P.M. · COMMUNITY DINNER 7:00 P.M. (TICK! TICK! TICK!) |
| 83 | 5:25.3 | MED | a3 | MEDIUM: Uncle Lim in the empty kitchen: Adi is safe. But dinner is in three and a half hours. Forty families! |
| 84 | 5:32.5 | MED | a3 | MEDIUM: Ah Ma by her cupboard: I have a bag of soya beans, one sack of flour, and milk from the goats. |
| 85 | 5:38.8 | CU | a3 | CLOSE-UP: Basil, sad: That's not enough for forty families. That's a snack for me. |
| 86 | 5:43.0 | MED | a3 | MEDIUM: the Supplier hands GLITCH a big can; GLITCH's screen glows: Little robot. I have an upgrade for you. Germ-Zapper! It kills ALL germs! |
| 87 | 5:50.7 | MED | a3 | MEDIUM: GLITCH with the can; header ALL GERMS ARE BAD: ZAP THEM ALL (a small orange ? from its first frame): Upgrade accepted! All germs are bad. Zap ... |
| 88 | 5:56.2 | WIDE | a3 | WIDE: GLITCH sprays the kitchen and Ah Ma's covered trays (PSSSSHT!) |
| 89 | 5:57.5 | CU | a3 | CLOSE-UP: Ah Ma behind her two cloth-covered trays, arms out over them; the big orange ? on the rule: Stop! That's my yoghurt! And my tempeh! |
| 90 | 6:02.5 | CU | a3 | CLOSE-UP (COUNTER-EXAMPLE): Momo grabs GLITCH's arm (her paw on it), at once; an inset: Ah Ma's yoghurt; BUT WAIT!: GLITCH, wait! Ah Ma's yoghurt is m... |
| 91 | 6:08.2 | CARD | a3 | CARD: the word card SOME BACTERIA ARE USEFUL (Heart: Not all bacteria are harmful. Some bacteria are useful to us.) |
| 92 | 6:12.9 | INS | a3 | INSERT: a simple tummy cut-away; useful rods at work on bits of food (no faces) (Pip): Useful bacteria in our body even help us break down food. |
| 93 | 6:17.2 | CU | a3 | CLOSE-UP: GLITCH drops the can (CLUNK!); his screen clears; the rule is beaten: Upgrade... uninstalled. Sorry, Ah Ma. |
| 94 | 6:22.3 | INS | a3 | INSERT: Ah Ma lifts the cloth: the tempeh tray is safe, a white fuzzy block (PHEW!) |
| 95 | 6:24.7 | CU | a3 | CLOSE-UP: Basil, disgusted and curious: That fuzzy brick is FOOD? |
| 96 | 6:26.8 | MED | a3 | MEDIUM: Ah Ma slices the tempeh: firm, nutty, white: Tempeh. Soya beans held together by a useful fungus. I started it before the storm. |
| 97 | 6:34.9 | CARD | a3 | CARD: the word card TEMPEH: MADE WITH A USEFUL FUNGUS (Heart: Tempeh is made with a useful fungus.) |
| 98 | 6:37.9 | CU | a3 | CLOSE-UP: Pip, eyes bright: The plan! Tempeh, yoghurt, and bread. But we need the flour to grow! |
| 99 | 6:44.0 | INS | a3 | INSERT: Ah Ma stirs yeast into warm water; it starts to foam (Ah Ma at its side): Yeast. A tiny fungus. It makes the dough rise. |
| 100 | 6:49.9 | CARD | a3 | CARD: the word card YEAST: A USEFUL FUNGUS (Heart: Yeast is a useful fungus. It is used in baking bread to make the dough rise.) |
| 101 | 6:55.9 | MED | a3 | MEDIUM: Uncle Lim counts plates: Bread, tempeh, yoghurt. Still not enough for forty families. |
| 102 | 7:01.7 | WIDE | a3 | WIDE: Uncle Lim drags the Supplier's dumped crate up from the jetty: big blocks of yellow cheese, green spots on the sides (THUD!) |
| 103 | 7:04.3 | INS | a3 | INSERT: a hard cheese block, a green mould spot on one corner (Uncle Lim at its side): His relief cheese. He dumped it. All mouldy. |
| 104 | 7:10.0 | CU | a3 | CLOSE-UP: Basil, proud of the rule, already lifting the crate to the bin: Mouldy means bin! Like the bread! Throw it all away! |
| 105 | 7:13.9 | CU | a3 | CLOSE-UP (THE TWIST): Ah Ma, a hand on the crate; BUT WAIT!: Wait. Bread is soft and full of holes. This cheese is hard. |
| 106 | 7:20.5 | INS | a3 | INSERT (split screen): left, the sponge-cave bread with threads everywhere; right, a solid cheese cross-section, the threads stopped near the surface ... |
| 107 | 7:24.0 | CU | a3 | CLOSE-UP: Momo, eyes wide: In hard cheese, the threads can't spread far. So an adult can cut the mould away! |
| 108 | 7:29.7 | INS | a3 | INSERT: Uncle Lim's (an adult's) hand makes ONE cut, at least 2.5 cm from the edge of the green spot, right through the block; the whole end piece (th... |
| 109 | 7:36.1 | INS | a3 | INSERT: Momo holds up a crumbly cheese with blue-green veins all through it: And this one is full of blue mould inside! |
| 110 | 7:39.2 | MED | a3 | MEDIUM: Ah Ma smiles, slicing it: Blue cheese. The mould is put in on purpose. A useful fungus! |
| 111 | 7:45.8 | MED | a3 | MEDIUM (cutaway): the Supplier at his boat, clutching his notebook: I threw away fifty blocks of cheese... that were perfectly good?! |
| 112 | 7:51.0 | INS | a3 | INSERT (MUSIC ONLY): Uncle Lim (an adult) cuts the hard cheese into cubes (CHOP CHOP) |
| 113 | 7:54.0 | INS | a3 | INSERT (MUSIC ONLY): Basil kneads a mountain of dough; Momo and the children shape rolls (SQUISH SQUISH) |
| 114 | 7:57.0 | INS | a3 | INSERT (MUSIC ONLY): the dough rises under cloths; the tempeh fries golden (ONE HOUR LATER; SIZZLE) |
| 115 | 8:00.0 | INS | a3 | INSERT (MUSIC ONLY): Ah Ma's yoghurt fills bowls; Pip runs the plan on a chalkboard |
| 116 | 8:03.0 | WIDE | a3 | WIDE: by the jetty, the Supplier's last crates of bread topple; his own fan, still running, blows spores all over them (CRASH!) |
| 117 | 8:05.8 | MED | a3 | MEDIUM: the Supplier, looking at his furry crates: My bread! My lovely fast bread! |
| 118 | 8:09.8 | CU | a3 | CLOSE-UP: Momo, holding up his mud-streaked ISLAND SPRING label: You packed damp food in hot tubs, and blew the spores everywhere. |
| 119 | 8:14.1 | MED | a3 | MEDIUM: the ranger, notebook out, in no hurry: Water from a flood, sold as spring water? Your boat stays here today, sir. |
| 120 | 8:19.5 | CU | a3 | CLOSE-UP: the Supplier, caught (his face never seen); in his hand, the notebook: Fungi! Bacteria! Tiny things ruin everything! |
| 121 | 8:24.8 | CARD | clim | CARD: the clock card 6:15 P.M. · COMMUNITY DINNER 7:00 P.M. (TICK!); dark clouds roll back in |
| 122 | 8:27.0 | WIDE | clim | WIDE: thunder (CRACK!); the power cuts; the kitchen goes dark; the oven stops |
| 123 | 8:29.6 | MED | clim | MEDIUM: Uncle Lim in the dark kitchen: No power! The bread can't bake! |
| 124 | 8:33.6 | CU | clim | CLOSE-UP: Pip, torch under his chin, planning: The old charcoal oven at the community hall! Basil, the trays! |
| 125 | 8:38.8 | WIDE | clim | WIDE (MUSIC ONLY, WALK): through the rain, Basil carries a tower of dough trays, Momo shields the yoghurt (the cut-out puppet walk; feet planted) |
| 126 | 8:42.2 | WIDE | clim | WIDE (MUSIC ONLY, WALK): GLITCH lights the way with his screen; Pip runs beside him |
| 127 | 8:45.6 | INS | clim | INSERT (MUSIC ONLY): the old charcoal oven of the community hall glows (FWOOSH!) |
| 128 | 8:48.8 | INS | clim | INSERT: golden rolls come out of the charcoal oven (DING!) |
| 129 | 8:51.4 | CU | clim | CLOSE-UP: Basil hugs a warm roll: They're puffy! The yeast did it! |
| 130 | 8:54.2 | CARD | clim | CARD: the clock card 7:00 P.M. · COMMUNITY DINNER 7:00 P.M. |
| 131 | 8:56.4 | WIDE | clim | WIDE (MUSIC ONLY): the families at long tables in the hall: bread rolls, fried tempeh, cheese, rice, bowls of yoghurt |
| 132 | 8:59.1 | INS | clim | INSERT (MUSIC ONLY): everyone washes hands at the basin first (small print: Wash your hands with soap before eating.) |
| 133 | 9:01.7 | MED | clim | MEDIUM (MUSIC ONLY): Adi, bandaged, arrives with Ah Ma to a cheer (HOORAY!) |
| 134 | 9:04.2 | MED | clim | MEDIUM: Ah Ma raises her cup: Bread from yeast. Tempeh and blue cheese from fungi. Yoghurt from bacteria. |
| 135 | 9:11.5 | MED | clim | MEDIUM: Uncle Lim, smiling, with a roll: The tiny things that ruined our food... |
| 136 | 9:14.9 | CU | clim | CLOSE-UP: Momo, cheeks full (NOM!): ...made our dinner too! |
| 137 | 9:16.7 | CARD | clim | CARD: the word card FUNGI AND BACTERIA ARE LIVING THINGS (Heart: Fungi and bacteria are also living things. Some harm us. Some help us.) |
| 138 | 9:22.7 | MED | clim | MEDIUM: the mouldy food scraps go into the compost heap; Pip and Adi tip the bucket (CRUNCH) |
| 139 | 9:25.3 | INS | clim | INSERT: the compost heap, steaming gently; a worm pokes out (Pip at its side): And here, they break down the scraps into food for the garden. |
| 140 | 9:29.1 | CU | clim | CLOSE-UP: Adi, bandaged, smiling: Thank you, Pip. Thank you, Momo. Thank you, Basil. |
| 141 | 9:34.1 | CU | clim | CLOSE-UP: GLITCH, hopeful: And thank you, GLITCH? |
| 142 | 9:36.4 | TWO | clim | TWO-SHOT: Basil pats GLITCH's head (his arm reaches over; PAT PAT): ...Next time, don't zap my dinner. |
| 143 | 9:38.8 | WIDE | close | WIDE: a sunny morning; a ferry arrives at the jetty (Heart: Two days later, the boats came back. Nobody went hungry.) |
| 144 | 9:43.6 | INS | close | INSERT: GLITCH's log screen: the old rule crossed out, the new one typed in (GLITCH at its side): Rule deleted: all germs are bad. New rule: find out ... |
| 145 | 9:50.6 | CU | close | CLOSE-UP: GLITCH, a small proud hop: Bad fuzz: one. Good fuzz: three. |
| 146 | 9:54.7 | WIDE | close | WIDE: the kampong at sunset, washing on the lines (Heart: Keep food dry and cool. Wash your hands. And know your tiny helpers.) |
| 147 | 10:00.3 | INS | close | INSERT: the sticker peeling at one corner: the edge of a lightning bolt (Momo at its side): That Supplier. Did you see his badge under the sticker? |
| 148 | 10:04.3 | INS | close | INSERT: on the departing ferry, a hand in a white sleeve opens the notebook (SPLASH) |
| 149 | 10:07.2 | CU | close | CLOSE-UP: the notebook page: GLITCH: EASY TO UPGRADE, with a tick; a hand in a white sleeve; we never see his face: The robot nearly took my upgrade. ... |
| 150 | 10:13.4 | CU | close | CLOSE-UP: GLITCH's screen flickers (BZZT.); for a flash of 5 frames (83 ms), a lightning bolt; nobody sees |
| 151 | 10:16.6 | WIDE | sub | WIDE: like and subscribe, for grown-ups: Pip boops LIKE, Momo rings the bell, Basil pushes SUBSCRIBE (confetti) (Heart: Grown-ups, if this helped, lik... |
| 152 | 10:23.8 | CARD | end | CARD: the end card: THE FUZZ THAT ATE THE ISLAND · TheOneApp, Adventure (EP5); small print: Never eat mouldy food. Drink only clean water. Wash your h... |
