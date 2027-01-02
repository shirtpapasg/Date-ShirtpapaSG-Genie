# TheOneApp, ADVENTURE S1 EP6 "Seven Days to the Swarm" (script v2): THE 2D BUILD. STATE (18 Dec 2026, after QA rounds 1 and 2)
The teacher, 17 Dec 2026: "no 3D video for now. Too expensive to make." and then "Make them in 2D". The approved script v2 (vault
`Plans/videos/Adventure/s1_ep06_seven_days_script.md`, written for 3D) is built here line for line with the 2D Adventure pipeline, on S1 EP3's
code (`adv_s1ep03/`, untouched). The rules: vault `Reference/Adventure-Rules.md`, with the 17 Dec rule (the audience is now 16-year-olds;
homes lost, people injured, lives at risk; some blood and injury, never gory; serious and tense, not cute).
**Built: the whole episode, 11:14.3 with the 18 s intro placeholder (the story body alone 10:56.3), 1920x1080 at 60 fps.**
**QA round 1 (an independent QA, verdict PASS WITH FIXES) and QA round 2 (its code faults) are done: see the two sections below; the
lists are `qa/QA_round1.md` and `qa/QA_round2.md`.**
**A PREVIEW: NOT uploaded; nothing on YouTube, in TheOneApp, on the website or in the vault changed; no other session was messaged.**

## The three files (session scratchpad `adv_ep06/`; not committed)
| File | What | Length |
|---|---|---|
| `adventure_s1ep06_2d_full.mp4` | the intro placeholder slate (18 s, "INTRO v5 GOES HERE") + the story | 11:14.3 |
| `adventure_s1ep06_2d_body.mp4` | the story only (the render itself; times in the shot table below are BODY times) | 10:56.3 |
| `adventure_s1ep06_2d_full_preview720.mp4` | the full file at 1280x720, small enough to pass around | 11:14.3 |
Also `adventure_s1ep06_2d_body.srt` (captions for the body; add 18 s for the full file).

## The intro: a placeholder, made to be swapped
`TheOneApp_Adventure_intro_v5.mp4` is not in this container. The first 18 s are a slate that reads **INTRO v5 GOES HERE** (silent).
To put the real intro in: `./make_full.sh /path/TheOneApp_Adventure_intro_v5.mp4` conforms the intro (1920x1080, 60 fps, H.264, AAC
stereo 48 kHz; its own picture and loudness kept) and joins it in front of the body with ffmpeg's concat, stream copy; the body is not
re-encoded. If v5 is not 18 s long, every "full time" below moves by the difference.

## STAND-INS (say so to the teacher)
Every frame with a stand-in carries the corner tag **"Stand-in art until the paintings arrive: <names>"** (bottom left; `advbase.js siTag`
reads the names from what is drawn in that frame).
- **Pip, Momo and Basil are the teacher's paintings**, plain, no clothes (the same sprites as EP1-EP3). Their injuries are small code
  drawings laid over the paintings, never on a face: Momo's red paw (the cold open), the strip of cloth round her cut paw (from the Day 3
  montage to the end), the blood on Basil's shoulder and arm (the rescue), the strip of blanket (the last night), the sling (Day 7).
- **GLITCH v0.3**: the code stand-in of EP1-EP3 (`glitch3.js`), with this episode's screen things drawn on his screen: the small UP2 icon
  (UPGRADE 2: lit from Day 1, pulsing on Day 5, gone when he uninstalls it), UPGRADE 2: CANNOT CANCEL, the crack from Day 6 on, the
  lightning bolt (3 frames at 5:26.4 body time, inside his own shot; 8 frames at 10:40.1).
- **The Fog Man** (Dr Shortcut undercover): a code figure in a hood, goggles and a respirator, a hi-vis vest over his chest. **His face is
  never drawn at all** (there is none under the mask). His lightning-bolt badge shows only as an edge under the vest flapped open on the
  truck seat (z13), and in the last scene he is a hooded shadow on the desk beside the notebook.
- **Uncle Lim, Auntie Mei, the Medic, the Officer and the evacuees** (the man with the bandaged head, the boy with the cut leg, the
  feverish woman, the committee man, the father and daughter, the neighbours): plain code figures (`e6art.js person / head6 / campBed`).
  Uncle Lim is a code figure here too (no helmet), not the painted Lim of EP1-EP3: he is in bed, then on a phone screen.
- **Every set is code art** (`e6sets.js`, baked to `bg6/*.jpg`): the flooded estate at dawn, the hall of camp beds, the yard, Auntie Mei's
  garden, the park pond, the wrecked kitchen, inside the pot, under the pond, the roof and the outside wall at night, the covered court.
  The props, the mosquito's and the butterfly's stages, the guppies, the truck, the ambulance and the cards are code art (`e6art.js`,
  `e6art2.js`). No faces on the mosquitoes, the wrigglers or the fish; every life-cycle loop has arrows and no numbers.
- **Four guest voices are the builder's stand-in recipes, not yet heard or approved by the teacher** (`make_voice.py`): the Medic
  (af_sarah + bf_emma), Auntie Mei (bf_isabella + af_nicole), the Officer (am_onyx + am_adam), the Fog Man (am_puck + bm_fable). Uncle
  Lim, Heart, the buddies and GLITCH keep their series recipes. Nobody has LISTENED to this build: the words are aligned by machine
  (101 of 101 lines aligned), but how "dengue", "pupae", "paracetamol", "ibuprofen", "platelets" and "Mei" are said was not heard.
- **The series intro** is a slate (above). **The ambience and sound effects are made in code** (`../kit/synth_sfx.py`, as EP3 v2).

## The look and the form (the 3D form, in 2D)
- No viewer picks, no P3 LOG cards, no score bar, no quiz ending, no MISSION COMPLETE stamp (the script's form). The counter-example
  rule is kept: each of GLITCH's three wrong rules carries a small orange ? from its first frame, the big ? when a buddy's
  counter-example lands (BUT WAIT!, with an inset picture), then another buddy's NEW IDEA; a red X and the right idea when it is beaten.
  The Fog Man's three wrong sales lines (c07, a215, a217) carry a small orange ? on the corner of each speech bubble from its first frame.
- **The ending** (QA round 1): after GLITCH's last flicker, the shared like-and-subscribe beat (`../subscribe_end.js`, 7.6 s, music and
  its own sounds, NO spoken line and no "Grown-ups"), then the end card.
- **The clock:** the day cards (DAY 1 · 7 DAYS LEFT · 4 SICK; DAY 3 · 5 · 9; DAY 5 · 3 · 17; DAY 6 · 9:00 P.M. · 1 · 21; DAY 7 · SUNRISE),
  and, added by the build, the same clock as a small pill in the top right corner from the Medic's "about seven days" on, with the
  second small clock LAST PUPA: n DAYS under it from Auntie Mei's line to the butterfly.
- **The only camera moves are the two shrinks** (the kit's Sparkle Warp, the teacher's style for life cycles: into the pot at 2:14.1, into the pond at 5:42.7, body times; 1.6 s each, with a small dark WHOOSH! in place of the kit's big white word); the two
  POP! backs are not moves. Everything else is a still framing; cuts only in the gaps between lines.
- **Serious, not cute:** night, rain and one soft lightning wash at a time (never a strobe); the tense bed (the ticking clock) is the main
  music, the calm bed for the hall, the sick and the garden, the noir voicing for the Fog Man, the action voicing for the chase and the
  rescue, the journey pad for the rides; the bouncy theme and the party finale are not used. Comic sound-words only on the big hits:
  VRRRRMMM!, GLUG, GULP!, CLUNK., CRACK!, CRRRACK!, CRASH!, SNAP!, and the kit's WHOOSH! and POP!.
- **Blood and injury on screen** (small, never lingering, never on a buddy's face): blood through the gauze on the boy's leg; bandaged
  heads; Uncle Lim's nosebleed and gums; Momo's red paw; her cut paw bound in cloth; a thread of blood at Auntie Mei's mouth; Basil's
  shoulder and arm; the bound arm; the sling. Nobody dies.
- **The small print** (a box at the bottom right, on the script's shots): the dengue warning signs; fever after bites and paracetamol
  only; insecticide; flood debris; roofs and drains (twice); never release fish; and the four lines on the end card.

## Script v2: what the build changed (no spoken word changed)
- **No wording changed:** all 101 spoken lines match the script table word for word, in order, with the same speakers (checked by
  script: 0 differences). The lines "Before Day 7." and "Day 7. No swarm." are spoken "Day seven" (the caption keeps "Day 7").
- **Timing:** the real times are the voices'. The story runs 10:56.3 (with the 7.6 s like-and-subscribe beat) against the script's
  model of about 11:04; with the 18 s placeholder the episode is 11:14.3 (the script: about 11:22). Every line under 8 s (longest x04, 7.58 s). Body times: cold open 0:00,
  title 1:01.8, Act 1 1:05.6, ride 1 2:15.8, Act 2 3:14.8, Act 3 5:04.0, ride 2 5:44.4, the climax 7:23.4, Day 7 9:17.4, the close
  10:06.3, like and subscribe 10:41.6, the end card 10:49.2, black 10:55.2. Add 18 s for the full file.
- **Shots restaged for the 2D rules** (the speaker in the shot, no cut inside a line, no camera move but the shrinks):
  - the cold open's 6-s WIDE TRACK through the hall is two still shots (the hall; the boy and the Medic);
  - the music-only montages are cut into still shots: Day 3 (3), the pond chase (2), Day 5 (2), the last night (3), the rescue (2), the
    haul (2), Day 7's sunrise (2); the thunder shot is two (outside, then faces looking up inside);
  - an INSERT whose line a buddy speaks keeps that buddy in the frame as its host (a111, a114, a116, a117, a119, a210, a213, a310, x15, z13);
  - "CU: GLITCH's screen: UPGRADE 2: CANNOT CANCEL" is a close-up of GLITCH with the words ON his screen (so the face-cover scan lists
    it; it is the script's picture); his log screen (z11) is a panel beside him;
  - "CU: GLITCH, very small on the bank" is a WIDE; "WIDE: the map" is an INSERT;
  - "CU: his gloved hands, thrown up" is a MEDIUM of the masked, hooded Fog Man with both hands up (he speaks; he has no face to show);
  - the last notebook shot shows the page and the shadow of his hood; the hand in the white sleeve is the shot before it;
  - Pip does not land ON GLITCH's frame: he takes the rope right behind him (the series rule: GLITCH 60 px clear of a buddy);
  - the stretcher and the ambulance crew are not drawn (the ambulance, its siren and its blue light are); "three hundred faces" are three;
  - the Medic "walks the rows" standing still (a walk across the frame measured as a camera move).
- **Added on screen** (not in the script): the corner clock; short chips (80 HOMES GONE, INTENSIVE CARE, THE EGGS STICK TO THE RIM,
  PARACETAMOL ONLY, REMOVE THEIR BREEDING SPOTS, THE PARK POND, A NEW SWAMP, BESIDE THE HALL, GUPPIES EAT WRIGGLERS, THE SIZE OF A
  20-CENT COIN, NO SWARM, 312 PEOPLE STILL HOMELESS, SPEEDED UP, NEAR THE WATER SURFACE, BREATHING TUBE, THE MOSQUITO PUPA SWIMS, A PUPA
  DOES NOT EAT, THE STAGES ARE REPEATED); the pills BUT WAIT! and NEW IDEA; "DIFFERENT ANIMALS, DIFFERENT LIFE CYCLES" over the word card.
- **The bolt** (QA round 1): the script's "for one frame" is 3 frames at 60 fps (1/20 s), at the end of GLITCH's line and inside his own shot; "for three frames" is 8 frames.
- **The pupa** (QA round 1): the script has the caterpillar "hang in a J" and the pupa "hang"; a Lime Butterfly's pupa sits upright
  against the stem in a silk girdle, so it is drawn that way (a108, the loop, z06, the butterfly coming out).
- **a310** (QA round 1): no wriggler is snapped up in this shot (Basil has just said the fish ate all three); the guppy snaps at the water.

## Science and medical facts
The science wording is the script's (P3 Chapter 5 rows) and was not changed. A quick look at public pages on 17 Dec found the script's
points in line with them: the warning signs appear as the fever goes down (MOH); water the size of a 20-cent coin, 7 to 10 days from egg
to adult, and the five jobs as NEA's B-L-O-C-K steps (break up hardened soil, lift and empty flowerpot plates, overturn pails and wipe
their rims, change water in vases, keep roof gutters clear). **Not re-checked word by word by this build** (the script's own list of
"checks before building" stays open): the paracetamol / aspirin / ibuprofen line against MOH's wording, the platelets line, and whether
six days in intensive care is a fair course. One thing for the teacher: NEA notes that Aedes EGGS survive drying and hatch when water
returns, so "They can't live without water" (said of the wrigglers tipped out) is true of the wrigglers, and the rims still need wiping.

## Files (all in this folder; `adv_s1ep01`-`04` and `../kit/` were not edited)
`script.py` (the 101 lines and the marks), `make_voice.py` (EP3's + the four guest recipes and 13 aligner words), `build_tl.py`,
`e6art.js` (the people, the props, the stages, the cards), `e6sets.js` (the eleven sets) and `bake6.js` -> `bg6/*.jpg`, `e6art2.js`
(more props, the injuries, the shot helpers), `e6s1.js` (cold open, title, Act 1, ride 1), `e6s2.js` (Act 2, Act 3, ride 2), `e6s3.js`
(the climax, Day 7, the close), `e6fin.js` (the shot list), `advbase.js` (EP3's + the stand-in tag, the small-print box, the corner
clock), `sound_cues.js` (354 cues), `song.js` (EP3's + rain, the hall's murmur, thunder, siren, hiss, buzz, crackbig, collapse,
waterroar, gulp, dripp), `page.html`, `render.js`, `run_render.sh`, `finish.sh`, `redo.sh` (re-render named chunks only),
`make_slate.js` and `make_full.sh` (the intro placeholder and the join), the look-before-render tools `shotsheet.js`, `sheet.js`,
`sheet.py`, `cutcheck.js`, `cutcheck.py`, `proxy.js`, `shot_table.js`, `stills.js` (the page at given times), `chunkdiff.js` (which 5-s chunks changed
against an older copy), `fix_a311.py` (the vowel of "pull"), and the check outputs in `qa/`. The other `.js` files are EP3's
engine files, copied unchanged (the page loads them). `bg` -> `../p4ep03/bg`, `spr` -> `../p4ep02/spr`, `audio` -> `../p4ep03/audio`;
`voice`, `out` -> `/dev/shm/adv_s1ep06/`; `walk` -> `/dev/shm/advwalk` (`../adv_s1ep02/make_walk_cycles.py`).

## Rebuild
`mkdir -p /dev/shm/adv_s1ep06/{voice,out}` -> `python3 ../adv_s1ep02/make_walk_cycles.py /dev/shm/advwalk` -> `python3 ../kit/synth_sfx.py
/dev/shm/advsfx` -> `/home/user/heart-tts/venv/bin/python make_voice.py` -> `python3 build_tl.py 1` -> `node bake6.js` (only when a set
changed) -> `node dump_cues.js` -> `python3 cue_check.py` -> `SFX_DIR=/dev/shm/advsfx node song.js 1` (about 5.5 GB of memory) ->
`python3 counter_check.py` -> `node ../kit/bubble_layout.js . 1` -> `node ../kit/shot_check.js . out/shot_census.json .1` -> `python3
../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> (from explained2/) `node qa/face_cover_scan.js adv_s1ep06 1 0-656.2` ->
`node cutcheck.js <dir>; python3 cutcheck.py <dir>` -> `./run_render.sh` (flock /tmp/explained_render.lock; about 45 minutes, 3 workers;
the chunks stay in `/dev/shm/adv_s1ep06/render/chunks_p1`, so `./redo.sh <first frames>` re-renders single 5-s chunks) ->
`/dev/shm/adv_s1ep06/adv_s1ep06.mp4` (the body) -> `./make_full.sh [intro.mp4]` -> `adv_s1ep06_full.mp4`. All node commands with
`NODE_PATH=$(npm root -g)`.

## QA round 1 (17 Dec 2026): what was fixed
The list is `qa/QA_round1.md`. **No spoken word changed** (101 lines, still word for word). 99 of the 132 five-second chunks were
rendered again (`chunkdiff.js` compared every frame's SVG with the last commit and with the first fix render); the rest were kept.
**Must-fix:**
1. **Eggs** (a114): a band of eggs on the pot wall at and just above the waterline, none under the water.
2. **The Fog Man's wrong ideas**: a small orange ? on the corner of every bubble page of c07, a215 and a217, from the first frame
   (`advbase.js bubQ`, `window.WRONGBUB`). `counter_check.py` now counts him: c07 is answered by Basil (c08) 3.6 s after it ends, a215 by
   Momo (a216) 3.5 s after; a217 ("Still water is still water") is answered only in Act 3, as the script has it (Momo's fish tank, a304,
   26 s later), and is listed as "answered later".
3. **COST OF MY ERRORS** (z11): typed in at 1.3 s and 1.7 s into GLITCH's line, so it is on screen for over 5 s.
4. **"Pip's in the pull!"** (a311): the words are unchanged. Kokoro already says the short vowel of "pull" (measured F1 about 740 Hz,
   against about 500 Hz for the same recipe saying "pool"), but held it as long as a long vowel; `fix_a311.py` shortens the voiced part
   of the word to 68 % and lifts it 1.5 dB, and keeps the clip's length (first take kept as `voice/a311_take1.wav`). The beds and the
   pump roar drop 5 dB under the line (`sound_cues.js duck`, `song.js`). **Nobody has listened to it**: a machine recogniser could not
   tell "pull" from "pool" in Momo's high voice either way, so this needs a human ear.
5. **Card titles under the logo**: BUTTERFLY: / MOSQUITO: 4 STAGES moved down, clear of the logo; the z07 card was already clear.
6. **The hall banner**: lowered in the set onto the top of the stage curtain (clear of the corner clock in every hall shot); the yard's
   sign is now out of frame in a101, a214 and a322 (it was cut by the frame edge). Follow-ups: GLITCH's header in a202 sits above the
   banner, Pip's map in a205 was moved off it, the rescue's first shot was reframed so the sagging ceiling does not cut it.
7. **Both shrinks use Sparkle Warp** (and the two POP! backs with them), with a small dark sound-word.
8. **Grins and sparkles in grave moments**: the pose-swap sparkles and the automatic reaction poses are off in the grave stretches
   (the cold open, a103, a114, a201-a207, a218, a304, the pond from the guppy to the word card, the whole last night, the ward call, the
   close: `e6art2.js GRAVE6`). Poses when NOT speaking: Momo surprised (a201, a218, x06, x10), Pip worried (x05, x06, x15), Basil
   worried (x06, x09, x10, x16, the haul, the ladder) or surprised (a309). **Not fixable here:** a buddy who is SPEAKING shows the
   talking painting, which smiles (the teacher's rule: the mouth must move; a103, a114, x05, x06, x08, x09, x16), and Basil's run cycle
   in the rescue smiles. These need the serious-face paintings.
9. **The ending**: the like-and-subscribe beat added (no spoken line), over the Day 7 court under a dark wash.
10. **The bolts**: 3 frames inside GLITCH's a303 shot (5:26.4); 8 frames in the last shot.
**Also fixed:** the music and effects drop 3.5 dB under x06-x07 and x14-x15; the Officer's hard hat lies beside him in x14; Basil's cut
is on his shoulder (the rescue, x10, x16); Auntie Mei is carried at her real size; the neighbour offering the tablets is drawn whole
(a207) and the phone is in the Medic's hand (a201, z03); ONE-PUFF PEST GONE is whole and clear of the tag in a217; no wriggler in a310;
the pupa upright in its girdle; the bandaged man in the hall has a moustache and stubble; the two soft cuts (into the guppy shot; into the downpipe shot) now each change over 40 % of the picture.
**Not done:** Momo's paw on Auntie Mei's wrist in a218 (Momo speaks through the shot, so she shows the talking painting, paws at her
chest; putting her against the bench hid Auntie Mei). **Left for the teacher, unchanged:** the stand-in looks, the guest voices, the
serious-face paintings, LAST PUPA: 7 DAYS, "That's severe dengue", "can't live without water", the rest of the ending.
**The like-and-subscribe beat shows the plain, cheering buddies** (the shared kit): Basil without his sling, Momo without her cloth.

## QA round 2 (17-18 Dec 2026): what was fixed
The list is `qa/QA_round2.md`. **No spoken word, no voice take and no sound changed**: the timeline and all 354 cues are identical, so
the sound track of the round-1 body was copied as it is (`finish.sh` with `AUDIO_FROM`: no new mix, no new encode). The logo pill and
the corner clock changed, so the whole picture was rendered again (132 chunks).
**Must-fix:**
1. **The sparkles at a301** (Pip's pose swap, full 5:30.4): the grave range now runs from the Fog Man's a215 to a302 (`e6art2.js GRAVE6`).
2. **Smiles in grave lines** (interim, until the serious-face paintings come):
   - **Momo:** in the grave stretches her sitting / talking painting never shows the closed ":3" frame: the half-open frame stands in
     for it (`lib.js` hook `window.MOUTHMIN`, set in `e6art2.js`), and where she listens in those stretches she is in the sitting pose
     (so the rule applies) or surprised.
   - **Pip:** in his four listed grave lines he has his BACK to us (the painted back pose, which the engine keeps while he speaks): a103
     (facing the fog in the garden), a114 (looking at the eggs), a301 (at the map, with Momo facing us), x05 (looking up at the
     sagging ceiling). The speaker is still in each shot and no cut was added.
   - **Basil:** his run through the dark hall (both rescue shots) is a dark shape (`dim6`, 30 % brightness), so the run cycle's grin
     does not read; "Leave it to the expert." (x09) is now a WIDE at the foot of the ladder at night with Basil as a dark shape.
     **Not changed:** x16 ("We nearly died for a roof...", full 9:28) is still a close-up of his smiling talking painting, because the
     shot is about his bound arm; it needs the serious painting.
3. **Text past its box:** the cause was letter-spacing left out of the box widths (the canvas measure itself was right). Fixed in the
   corner clock and its SICK part, the LAST PUPA box, GLITCH's header sign and the rule tags (`glitch3.js`, `advbase.js`), the dark
   sound-word, and the NEW IDEA pill; the logo pill is now as wide as its measured text. **New check `textbox_check.js`**: every
   <text> drawn must lie inside its own box (the nearest filled rect drawn before it that holds its centre), 3 px clear of the left
   and right edges; on the round-1 page it listed 29 crossings (the clock, LAST PUPA, the headers), now **PASS, 0**
   (`qa/textbox_check.txt`: 803 sample times, 4929 text runs, 4714 with a box). It does not look at comic sound-words or at text under
   9 px tall (a bubble in the first frames of its pop-in), and it cannot see the logo's tspan pill separately from its text run.
**Nice-to-have, done:** the yard sign is whole in the Day 3 montage (full 4:52) and out of frame in z01 (full 9:44); the UP2 badge is
never mirrored (`G3NOFLIP` in `gIcon`, un-flipped in the `g3` wrapper); the collapse has a soft sheet of water and a soft dark doorway
in place of the two hard rectangles; NEW IDEA pills have letter-spacing; no sparkles at a104 and a111.
**Not done:** Basil's sling and Momo's cloth in the like-and-subscribe beat (the shared kit draws and hops the buddies itself; an
overlay would not follow the hops, and the kit must not be edited); x16 (above); Pip's other tense lines outside the QA's list still
show the smiling talking painting (c06, c09, a204, a205, a305, a317, a322, x06, x13).
**After a machine restart on 18 Dec** the memory disk was empty: the voice recordings (with `voice/a311_take1.wav`), the mix and the
chunks are gone. They can be made again (`make_voice.py`, then `fix_a311.py`, `song.js`), but a new recording is a new take, so this
build keeps the round-1 sound track by copying it from the round-1 body file.

## QA round 3 fixes (18 Dec 2026): Pip's smiling talking painting in grave lines
Picture only: no spoken word, cue, timing or shot length changed; the round-1 sound track was copied again (`AUDIO_FROM`, body_v2).
- **c06, c09, a204, a205, a305, a317, a322, x06, x13:** Pip has his BACK to us (the painted back pose, which the engine keeps while he
  speaks), as at a103 / a114 / a301 / x05. Why not `MOUTHMIN` as for Momo: Pip's sitting frames (closed, half, wide) all smile (the half
  and wide frames are open-mouthed grins), so a minimum mouth frame would still read as cheerful. The speaker stays in every shot, no cut
  was added; the pointing / thinking / oops / surprised poses these shots had are gone (the map and loop are still drawn beside him).
  Edits: `e6s1.js` (c06, c09), `e6s2.js` (a204, a205, a305, a317, a322), `e6s3.js` (x06, x13). Checked in stills before the render.
- **Cost:** with his back turned Pip's mouth is not seen to move in these lines (the speech bubble carries the line), as at a103.
- **A. The lying man (shot 3, body 8.0-11.1):** a shirt-coloured shoulder mound and a neck now join his head to the body under the blanket
  (`campBed` in `e6art.js`, so Auntie Mei's bed shots get it too); head turned face up, eyes open, looking up at the ceiling.
- **B. Uncle Lim (c02, shot 5):** new pose `bedsit` in `person()`: hips on the bed top, thighs along it, knees over the bed's end, hands
  pressing on the bed beside his hips; he now sits at the right end of the bed. The nosebleed is a visible dark-edged red line from his
  nostril to his lip (grows from the start of the line). Pip beside him is the worried `thinking` painting, `nofx` / `noreact`.
- **C. Mouths:** the talking mouth of every `person()` figure (`head6`) was a huge dark ellipse (up to 13 px tall at head size, x1.78 on Lim);
  it is now capped (rx 9-12, ry 2-7, softer red); between words Lim keeps his grin. The Fog Man has no face, so no change there.
- **D. One body ("the body looks disjointed", teacher):** `person()`: the neck is drawn under the shirt so the collar covers its end;
  the torso has rounded, tapered shoulders; round shoulder caps in shirt colour start the sleeves inside the shirt; a pelvis block of
  trousers under the hem joins every thigh (standing, sitting, kneeling).
- **E. The Officer's head:** the person() joins (D) cover his climbing and hanging poses (the neck goes under the collar; the whole
  figure, head included, still rotates as one group at the SNAP swing). In x14 (on his back on the roof, 9:00 full 9:18) the head was a
  separate disc on the torso: a neck and a collar now join it to the shoulder.
- **F. The pull (mont5, body 8:53.7-8:56.9):** GLITCH, Pip, Momo and Basil stand in a row, each leaning back 15 degrees away from the wall
  and bobbing in step, and drift 46 px backwards as the Officer rises; the rope runs straight (no sag) from the roof edge to GLITCH's
  hands and along the row at hand height; two fists per puller slide back along the rope hand over hand; the rope above the Officer
  shortens as he rises. Basil keeps his blood on the shoulder. Pip is the worried `oops` painting. The other rope shots are unchanged.
- **x14 redrawn (v4):** the Officer on his back seen from above: head and shoulders in one line, the face centred (head rotated only -4
  degrees as one unit), a straight neck into a shirt collar, rain streaks and drops on his face, eyes shut until he speaks, the hard hat
  beside him, one arm stretched up gripping the rope. Only chunk c_032400 (body 540.0-545.0) was re-rendered; files `_v4`.
- **x16 not done:** Basil's bound arm is the point of the shot and the bound-arm overlay is placed for the sitting / worried painting;
  his back pose would hide it, and his sitting frames smile. Still needs the serious painting.
- Files: `adventure_s1ep06_2d_body_v3.mp4`, `_full_v3.mp4`, `_preview720_v3.mp4` (scratchpad `adv_ep06/`; not committed).

## QA round 4 (18 Dec 2026): the teacher's three answers -> body_v5 and the final v5
Answers: (1) the flood opening is good, kept as it is (`ep06_flood_open_v1.mp4`, 7.000 s, unchanged); (2) Pip "yes show" in the grave lines;
(3) re-record "Pip's in the pull!" as "The pump's pulling Pip in!".
- **Pip's face back, not smiling.** The 13 shots where round 3 turned Pip's back (c06, c09, a103, a114, a204, a205, a301, a305, a317, a322, x05,
  x06, x13) show his sitting / talking painting again. No non-smiling TALKING painting exists (the other poses, thinking / oops / surprised, are
  single frames with no mouth movement, and thinking / oops still smile a little), so `make_pip_grave.py` repaints only the mouth of the six sit
  frames into `spr6/pip_grave_*` (the smile and the cheek dimples inpainted away from the smooth muzzle; flat mouth with the corners a little down
  when closed, a small round "o" when half open, a larger "o" when open; same 900x672 canvas and anchors). `lib.js` calls `window.SITSKIN`
  (`e6art2.js`) which swaps Pip's sit frames for the grave ones in those 13 lines and in every `grave6()` stretch, so he never smiles in a grave
  moment, speaking or listening. Looked at in stills at the sprite level and in the shots (contact sheet v5). Pip's pointing / thinking gestures of
  round 2 are not back (the speaker's mouth moves; the map and loop stay beside him).
- **a311 re-recorded (Momo):** "The pump's pulling Pip in!" (the old "The pump! Pip's in the pull!" was 2.072 s, the new take 1.475 s). Words
  needed `pump's` and `pulling` in the aligner (`make_voice.py` EXTRA; forced alignment ok). `pad_a311.py` pads the clip with silence to 2.072 s so
  no later line, cue or mark moves; `fix_a311.py` (the vowel of "pull") is retired. `tl_p1.json/js` keep the round-3 timeline with only a311's text,
  words, stress and mouth track replaced; `bubplace_p1.js` and `cues_p1.json` (the duck of the bed ends .5 s sooner, 371.59) rebuilt. Not
  listened to by anyone (no speech recogniser here that is good enough; checked by forced alignment and duration only).
- **Why the sound track is spliced:** after the machine restart the voices were gone; `make_voice.py` makes slightly different takes every run
  (line lengths differ by up to 0.09 s), so a full new mix would have changed all 101 takes. The new mix (`song.js`, old timeline) was used only for
  366.0-375.1 s (between a310 and a312, Momo and the bed only; the rest of the new mix matched body_v4 to -28 dB there), 0.1 s cross-fades;
  every other second is body_v4's sound, decoded and encoded again (AAC 192k).
- **Picture:** full 132-chunk render (the chunks were gone too), 2335 s; body_v5 656.25 s, 0 decode errors, -16.0 LUFS, peak -2.5 dBFS.
- **Final:** `adventure_s1ep06_final_v5.mp4` = intro_v5_60fps (18.005 s) + flood (7.000 s) + body_v5, stream-copy concat (all three h264 High
  1920x1080 60 fps, time base 1/15360, AAC 48 kHz stereo: no re-encode); 681.26 s; the body starts at 25.026 s on the player's timeline (video
  pts; the sound of the body at 25.005 s, a 21 ms skew like EP5's). SRT and chapters shifted by 25.026 s. Files in the scratchpad `adv_ep06/`:
  `adventure_s1ep06_final_v5.mp4/.srt`, `_final_v5_chapters.txt`, `_final_preview720_v5.mp4`, `contact_sheet_v5.jpg`, `_2d_body_v5.mp4/.srt`.
- Still open: Pip's other gestures; every buddy talking painting except Pip's is still the smiling one in grave moments; the four guest voices and
  the medical wording (above); nobody has listened to the final.

## QA round 5 (18 Dec 2026): no magic motion, serious Momo and Basil, lying people, joined arms -> body_v6 and the final v6
**THE RULE (teacher, 18 Dec: "the characters are just moving their hands and items begin to overturn themselves like magic. This is not
acceptable."): nothing moves by itself. Every object that moves, turns, tips, slides or is carried is held by a hand or paw that moves with it
(the hand's target IS the grip point and the prop is drawn from it, `L2W` / `W2L` in `e6art2.js`), and the person uses a pose that matches the
action. No idle arm-waving. Where a painted pose cannot hold the thing, the shot shows the object already moved.** The sound is unchanged
(`AUDIO_FROM=` the v5 body); only the picture changed.

**Arms and hands, everywhere (`e6art.js person()`):** every arm is two bones from the shoulder (upper arm 86, forearm 84), the elbow bends down and
out, an out-of-reach target is clamped to the reach (held things follow the real hand), and the hand has a palm, thumb and fingers
(`pointR` / `pointL`: index finger out). The Medic wears scrub-coloured sleeves. Kneeling legs are one joined path from the hip. These are
the "weird hands posture" fixes for the Medic (c02 boy shot, c04, a201, a206, a207, z02, z03, x02 ...) and the Fog Man (c07, a101, a215,
a217 pointing at the pond with an index finger, a302, a321; hood, goggles, respirator, vest kept, still no face, design otherwise untouched).
The boy on the bed in the hall1+3.1 shot is untouched; the Medic now kneels on one knee, leaning in, one gloved hand holding the bandage on
the wound, the other steadying his knee.

**Momo and Basil, serious faces (`make_momo_grave.py`, `make_basil_grave.py`, `grave_lib.py` -> `spr6/momo_grave_*`, `spr6/basil_grave_*`):**
the smile is gone: Momo's ":3" is painted out (closed / blink / pointing / thinking get a flat mouth, corners a little down; her half / wide sit
frames were already round "o" mouths); Basil's lip line is warped flat on every sit frame, an open mouth is a small round "o" (half) or a
larger one (wide), pointing and arms_crossed flattened (thinking, worried, surprised were already not smiles). `e6art2.js GRAVEMB` swaps them in
from the first frame to the like-and-subscribe beat (`SCN.sub`), the only clearly light moment (cheer / wave kept there), because every other
moment of this story is homes lost, people sick or hurt, blood, the rescue, the last night or Day 7 grief. `MOUTHMIN` (the half-open stand-in for
Momo) is retired. The injury overlays are drawn by the engine over the painting and are unchanged. Lines where Momo is now serious: a104 a111 a112
a115 a117 a120 a203 a210 a216 a218 a301 a304 a307 a309 a310 a311 a315 a319 c03 x01 x03 x08 x15 z02 z03 z04 z05 z13 and the montages mont2, mont4,
siren, both shrinks; Basil: a105 a111 a112 a113 a211 a307 a309 a312 a313 c08 x09 x10 x16 z06 z09, crick, mont2, both shrinks.

**Lying people (`e6art.js lyingFig`, used by `campBed`):** a true profile head (turned 80 degrees, face to the ceiling) on the pillow, one closed eye
with lashes (open in profile only while the person speaks), nose, lips, chin, the ear a soft oval, hair at the back of the head on the pillow, a
bandage that wraps round the profile head with a red spot, the neck running straight into the shirt shoulder, the blanket one smooth shape tucked
under the chin with a slow breath. Shots: the bandaged man in hall1 (cold) and thunder+1.6 (clim), Auntie Mei in x01, x08, the beam shot, the
rescue wide, x10, the sick evacuee in z02, and the Officer on his back on the roof (x14: now a side view, no longer "from above": profile head to the
sky, one smooth body, the arm straight up from the shoulder to the rope, hard hat beside him).

**Shots checked and what changed (e6s1.js, e6s2.js, e6s3.js, e6fin.js; the flood opening is the approved clip and is not touched):**
- Fixed (a hand or paw now holds the thing, or the object is shown already moved): **mont2** (three people at a long trestle: one TIPS a pail into a
  basin, hand on the handle, the water pours; one TURNS a pail, both hands on its sides, lifts it, turns it, sets it down upside down; one WIPES the
  rim of an upturned pail, the cloth hand travels along it; no sine arm-flapping); **mont2+3** (Basil: no painted pose of his can grip a rope, so the
  sofa and tyre are SHOWN ALREADY DRAGGED OUT: drag furrows, slack rope on the ground, Basil resting beside them); **a211** (the tower is shown
  already upside down, Basil points at it; the neighbour kneels at a crate and her cloth hand wipes an upturned pail's rim); **a205** (the map's ticks
  no longer vanish by themselves); **a210** (the father holds the tarpaulin by its two ends, heaves one end up, the water slides off the low end);
  **a212** (Auntie Mei's hand is on the vase's neck, it tips with her hand); **a213** (the teenager walks the planter with the fork, both hands on its
  handle); **a105** (the fog wand no longer swings by itself, only its light goes out); **a121** (Mei holds the pot by its handle, lifts and tips it, the
  water pours); **x08** (Mei's bed no longer slides: only the torch's light swings); **x11** (the Officer's hands are ON the plug); **x17** (the cap is
  held in his hand and tips with it); **z-Day 7 court** (two people each hold a folded blanket still: no arm-flapping); **click** (the sleeve's hand is on
  the notebook cover's edge and opens it); **z14** (the second tick is written by a hand with a pen); **z09** (GLITCH no longer hops by himself).
- Checked, left as they are (held, or a living thing's own motion, or gravity after a release): c02 / c03 / c04 (torch held), a101 / a107 (wand held or
  laid on the bench), a102 (GLITCH and his wand travel together), a207 (tablets held), a214 (ladder leans, tongs held), a215 (envelope, loudhailer held),
  a216 / a217 (tailgate shut), a218, a3xx hose and pump shots (the hose shudders because the pump pulls), a311 / a312 (the current carries Pip),
  mont3 (the walking buddies' paws reach to the pails they carry), slosh (the Officer's hand is on the cup), a315 (a fish flapping on mud), mont4
  (the Officer climbs, GLITCH pays rope), the rescue (Basil carries Mei), snapm, x12-x13, mont5 (hands on the rope), z02 (thermometer held),
  z03 (the Medic's hand on the phone), z08 (the butterfly), z12 (map already pinned), the ambulance (a vehicle driving away), the cards and insets.
- **Not properly fixable:** z09 "Basil taps GLITCH" (Basil speaks the line, so only his sitting painting shows; the two stand side by side); a105
  and a102 keep GLITCH's wand drawn beside him (his arm is code); words that pop in on a board (a120, a209) are labels, not an object moving.
- Contact sheet of the fixed shots: scratchpad `adv_ep06/contact_sheet_v6.jpg`.

**EP5 audit (read only, nothing changed in `adv_s1ep05`; times are body times):** shots with object motion that is not held:
`mont1+2.1` (124.6-127 s) the mouldy loaf and bananas fly into the bin bag by themselves; `squeak` (140.7 s) the sealed tub's lid opens by itself;
`phew2` (382.3 s) Ah Ma lifts the cloth: the cloth lifts with no hand on it; `d23` (450.0 s) Uncle Lim's cut piece of cheese flies into the bin in an arc
with no hand; `crash` (483.0 s) the Supplier's crates topple and tip by themselves; `crunch` (562.7 s) the bucket tips into the compost with Pip
pointing and Adi's hand away from it; `chase1+7.6` (281.0 s) the fallen tree is heaved aside while Basil sits / cheers at a distance; `splash`
(604.3 s) the notebook opens while the white-sleeve hand is not on it; `a123` (175.9 s) the underline is drawn with no pen to check; `d15` (404.4 s)
the yeast stirring (check the spoon). Held and fine: mont2's bottles (in the people's hands), d25's knife, d10's can until it is dropped.

## QA round 6 (18 Dec 2026): the Fog Man's lab-coat clue, no blink "^^", Auntie Mei's reach -> body_v7 and the final v7
**The teacher's clue ("show a clue, like the long end of the white lab coat sticking out of this disguise coat"):** the Fog Man is Dr Shortcut in
disguise. `person()` has `o.labcoat` (on for `PPL.fog`): the hem of a long WHITE LAB COAT hangs below the dark hoodie / disguise coat (the dark hem
ends at the hip, the white goes down to mid-shin: two white panels with dark outlines, a split down the middle, a button, a pocket, a slight sway
with the body), a white lab-coat collar peeks out of the vest at the neck, and a white cuff shows at each wrist. The face, hood, goggles, respirator
and vest are untouched, still no face and no bolt badge. Because the old framing cropped him at the hips, his six shots (c07, a101, a215, a217, a302,
a321) are re-framed (`y: 1150, h: 900` in `pMD`) so the hem shows. z13 (the vest on the truck seat): `labCoatSeat()` in `vestSeat` lays a white
coat under the vest, its tail hanging over the seat's front edge (the badge's edge stays as it was). z14 (the hooded shadow at the desk): the writing
hand's sleeve is now the dark coat sleeve with a WHITE lab-coat cuff at the wrist. Other Fog Man appearances (a216, z01, tdrip, slosh) show only the
truck, no person.
**Blink "^^" (a210 etc.):** the blink paintings of Momo, Basil and Pip are closed-eye arcs that read as a happy "^^". `NOBLINK` / `SITSKIN`
(`e6art2.js`) never show a blink frame before the like-and-subscribe beat (the open-eyed frame of the same mouth stands in). A scan of every sprite
name used before the beat (every 0.1 s) found no other happy frame for Momo or Basil; Pip's sitting frames are now the grave ones in every moment
(not only the 13 lines and the grave stretches), and his thinking / oops / pointing paintings (each a small smile) give way to the grave closed
sitting frame.
**a212:** Auntie Mei's reach is natural now: the vase and table are 140 px nearer her (`VX` 1260 -> 1120), so the arm bends (before, it was at full
stretch). **x14** (Officer on the roof): looked at in stills, head in profile and the raised arm read as one body, left as it is.
**Clamp scan:** `window.__clamp` (`ik()` in `e6art.js`) reports how far a hand target was beyond reach. Shots clamped by more than 6 px: a121, a201,
a207, a213, a215, a217, a302, a321, z03; looked at in stills, all are held / pointing gestures at the arm's own full length (natural at the shot's
scale); only a212 was visibly too long (fixed). a201 / a207 / z03 (the Medic holding a tablet / phone out) are the longest-looking.
**Picture only, sound unchanged** (`AUDIO_FROM` = body_v6). The 55 unchanged chunks were cut from body_v6 by stream copy (keyframes at every 5 s),
the 77 changed chunks (`chunkdiff.js ... 3`, `out/chunkdiff6.json`) rendered with `batch6.sh` (3 chunks at a time, the render lock released
between batches and EP5 let go first; `render.js` gained `ONLY=`). The walk cycles in /dev/shm had to be made again (`make_walk_cycles.py`).
Body_v7 656.25 s (same as v6), 0 decode errors, -16.0 LUFS, peak -2.5 dBFS. Final v7 = intro_v5_60fps + flood + body_v7, stream copy,
681.276 s, 0 decode errors; SRT and chapters copied from v6 (the body length is unchanged); preview 720p 26.6 MB. Scratchpad `adv_ep06/`:
`adventure_s1ep06_final_v7.mp4/.srt`, `_final_v7_chapters.txt`, `_final_preview720_v7.mp4`, `_2d_body_v7.mp4/.srt`, `contact_sheet_v7.jpg`.
Not fixed: the Medic's long-reaching arms (a201, a207, z03) are at full reach; Pip's thinking / oops gestures are gone in favour of the grave sit.

## Checks (17 Dec 2026, on the final files after QA round 1)
Outputs (session scratchpad `adv_ep06/`): `adventure_s1ep06_2d_full.mp4` (177.4 MB), `adventure_s1ep06_2d_body.mp4` (177.0 MB),
`adventure_s1ep06_2d_full_preview720.mp4` (40.8 MB; CRF 27, `-tune animation`, capped at 450 kbit/s; 0 decode errors). Not committed.
- **ffprobe** (`qa/ffprobe.txt`): both files h264 High 1920x1080 yuv420p 60/1, AAC LC stereo 48 kHz. The body 39375 frames, 656.25 s
  (10:56.3); the full file 40455 frames (1080 of the slate + 39375), 674.27 s (11:14.3).
- **Loudness and peak** (`qa/loudness_decode.txt`): the body and the full file **-16.0 LUFS integrated, true peak -2.2 dBTP** (limit
  -1), LRA 3.6-3.7 LU; **0 decode errors** on a full decode of each.
- **Cue check** (`qa/cue_check.txt`): 354 cues, 58 bed spans, every cue finite, every valued sound has its value.
- **Silence and black** (`qa/silence_black.txt`, the full file): no silence of 2 s or more (below -50 dB) and no black of 2 s or more
  anywhere in the story; the only silent stretch is the 18.0 s placeholder slate (0:00-0:18), which is silent on purpose.
- **Shot rules**, on the census (`qa/shot_rules_census.txt`) and on the video (`qa/shot_rules_video.txt`): **ALL RULES PASS**: 149
  shots, 0 cuts inside a line, 0 cropped faces / bubbles / sound-words, the speaker in the shot for every line, longest declared shot
  8.18 s (every shot under 10 s), 2 moves, GLITCH at least 60 px from every buddy, no frozen pose, every scene opens on a WIDE / INS /
  CARD. **Cut check on the page** (`qa/cutcheck_page.txt`): 0 cuts under 35 % (the shrink and pop joins are the kit's own, not cuts).
- **Hold check** (`qa/hold_check.txt`, the full file): in the story the longest hold is 7.8 s, **0 over 10 s**; the one hold over 10 s
  the tool lists is the 18 s placeholder slate.
- **Camera-motion check** (`qa/camera_motion_check.txt`, the full file): **PASS**, 157 still shots; 2 shots measured as "moving" (2
  allowed), neither a camera move: 1:44.2-1:49.0 full (Momo's NEW IDEA close-up: the fog drifting behind her, 34 px) and 5:54.2-5:59.5
  full (GLITCH's big close-up bobbing as he speaks, 44 px). The two real moves (the shrinks, 1.6 s each) are too short for the tool to list.
- **Face-cover scan** (`qa/face_cover_scan_page.txt`, 5 samples a second over the whole body): 4 runs, all one thing: GLITCH's close-up
  at 5:36.4-5:41.4, where UPGRADE 2: CANNOT CANCEL is on his screen (the script's picture). No bubble, card or prop covers a face.
- **Ghost scan** (`qa/buddy_ghost_scan.txt`): 13 scene changes, **no buddy ghosting**.
- **Facing scan** (`qa/facing_scan.txt`): **no backwards movers**; 8 movers listed for an eye review (the mosquito taking off, the
  walkers and the swept buddies, the butterfly), each looked at: all face the way they travel.
- **Flicker scan** (`qa/buddy_flicker_scan.txt`, every frame at 30 fps): 33 flags, none a real flicker: 26 are inside the four
  shrink / pop transitions (the kit flies the riders in and out) and 7 are ordinary cuts between staged shots (the tool was written for
  the older unstaged form, where a buddy leaving at a cut was a fault).
- **Overlap** (bubbles and labels): `../kit/bubble_layout.js` placed 203 of 203 bubble pages next to their speakers, and the shot
  rules' crop and cover tests (above) pass; the logo, clock and banner overlaps the QA listed were each looked at in stills.
- **The counter-example check** (`qa/counter_check.txt`): **PASS**: 5 wrong ideas answered at once (GLITCH's three, 0.38-0.39 s after
  the wrong line; the Fog Man's c07 and a215, 3.6 s and 3.5 s after), 1 answered later by the script (a217), 0 over 5 s.
- **The words:** 101 lines, 0 differences from the script table; 101 of 101 aligned (one partial, spread over its last span).
- **Looked at:** stills of every changed shot on the page before the render; every 2 s of the whole rendered body after it (328
  stills); and the six chunks rendered last, in the full file. Nobody has LISTENED to any of it.

## What is still open
- **The teacher has not seen or heard it.** The preview is the 720p file; nothing is uploaded.
- **The series intro v5** is a slate; swap it in with `make_full.sh` and re-check the length (every full time moves if v5 is not 18 s).
- **Paintings wanted** (all are code stand-ins now, tagged on screen): the Fog Man (hooded, masked, hi-vis vest), Uncle Lim without his
  helmet (in bed; on a phone), Auntie Mei (head bandage), the Medic, the Officer, the evacuees; GLITCH v0.3 with a cracked screen; and
  the buddies' injury poses (Momo's bound paw, Basil's cut shoulder and his sling), which are drawn over the plain paintings here.
- **The four guest voices** are the builder's recipes; the teacher should hear them (and the medical words) before anything is final.
- **Medical wording** not re-checked line by line against MOH and NEA (see above); the script lists this as a check before building.
- **The buddies' talking paintings smile**: every buddy line in a grave moment is still said with a friendly face (the mouth must
  move, and only the smiling talking paintings exist), and Basil's run cycle smiles. Serious talking paintings are wanted.
- **"Pip's in the pull!"** was reshaped by machine and not heard by anyone: listen to it (body 6:09.9; full 6:27.9).
- **QA round 1 has not been re-run by the independent QA** on these files.
- The estate is "Tampines" only in the opening words (the script's default; the teacher may change it).
- Not done here (the main session's job): the Explained-Checklist, the title check against the live channel, a thumbnail, the
  description and chapters, the upload JSON (from EP6 on: not Made for Kids), the vault notes and journal.

## Shots (149 staged shots; cuts only in the gaps between lines; 2 camera moves). Times: the body, and the full file (+18 s)
| # | Body time | Full time (+18 s) | Kind | Scene | What |
|---|---|---|---|---|---|
| 1 | 0:00.0 | 0:18.0 | INS | cold | INSERT (no line): a torch beam in the dark: a cooking pot lying in the rubble of a kitchen, still rainwater in it, tiny things wriggling (drip... drip...); the words TAMPINES · DAY 1 AFTER THE FLOODS |
| 2 | 0:03.9 | 0:21.9 | WIDE | cold | WIDE: a Tampines estate at dawn: the canal has burst its bank; ground-floor flats gutted, a mud line at door height; a slope has slid onto a row of terrace houses (Heart: The water took eighty homes in one night. Then it stopped moving.) |
| 3 | 0:08.0 | 0:26.0 | WIDE | cold | WIDE (no line): the community-club hall, wall to wall with camp beds; a man with a bandaged head stares at the ceiling; the sign EVACUATION CENTRE · 312 PEOPLE (the script's 6-s track is two still shots here: only the shrinks move the camera) |
| 4 | 0:11.1 | 0:29.1 | MED | cold | MEDIUM (no line): a boy grips the bed frame while the Medic dresses a long cut on his leg; blood shows through the gauze |
| 5 | 0:14.1 | 0:32.1 | MED | cold | MEDIUM: Uncle Lim, flushed on a camp bed with Pip beside him, pushes himself up and grins; a line of blood runs from his nose (Uncle Lim: Four days of fever, and it's finally going down. See? Tough old man.) |
| 6 | 0:21.1 | 0:39.1 | TWO | cold | TWO-SHOT: Momo reaches up and wipes his lip; her paw comes away red; blood on his gums; his hand shakes (Momo: Uncle. Your nose.) |
| 7 | 0:23.6 | 0:41.6 | MED | cold | MEDIUM: the Medic kneels, a torch on his gums; small print: the dengue warning signs (the Medic: Fever drops, then bleeding starts. That isn't recovery. That's severe dengue. Stretcher, now!) |
| 8 | 0:30.8 | 0:48.8 | WIDE | cold | WIDE (no line): the ambulance takes Uncle Lim away (siren); Momo stands in the mud with one red paw as it pulls away |
| 9 | 0:34.4 | 0:52.4 | TWO | cold | TWO-SHOT: the Medic and Pip at the hall door; outside: rubble, sagging tarpaulins, pails, tyres, every one holding water; the clock SWARM IN 7 DAYS (the Medic: Flood eggs become biting adults in about seven days. Then they find this hall.) |
| 10 | 0:39.9 | 0:57.9 | CU | cold | CLOSE-UP: Pip, looking down the rows of camp beds (Pip: And a mosquito that bites the sick can carry dengue to the next bed.) |
| 11 | 0:44.2 | 1:02.2 | MED | cold | MEDIUM: a hooded, masked man at the gate beside a small fogging truck, ONE-PUFF PEST GONE; a hi-vis vest covers his chest (the Fog Man: One puff, pests gone! Thirty dollars a bed. No chores, no checking!) |
| 12 | 0:50.1 | 1:08.1 | INS | cold | INSERT (no line): his notebook, half hidden on the truck seat: GLITCH: EASY TO UPGRADE ✓, and under it a new line, UPGRADE 2 |
| 13 | 0:53.0 | 1:11.0 | TWO | cold | TWO-SHOT: Basil and Pip, watching the truck (Basil: Seven days, three hundred people, and a man in a hood selling smoke.) |
| 14 | 0:57.4 | 1:15.4 | CU | cold | CLOSE-UP: Pip unrolls a map of the centre and the wrecked blocks round it (Pip: Then we stop it in the water. Before anything gets wings.) |
| 15 | 1:01.8 | 1:19.8 | CARD | title | CARD (no line): SEVEN DAYS TO THE SWARM: seven day-counters flip across the screen over the dark hall, then the TheOneApp, Adventure card (EP6, SEASON 1) |
| 16 | 1:05.6 | 1:23.6 | CARD | a1 | CARD (no line): the clock: DAY 1 · 7 DAYS LEFT · 4 SICK (TICK) |
| 17 | 1:07.7 | 1:25.7 | MED | a1 | MEDIUM: white fog hangs over the yard behind him; the Fog Man holds out a small fog wand to GLITCH, whose screen glows; small print (the Fog Man: Not one left flying. Little robot, take my Bug-Zapper upgrade. On the house.) |
| 18 | 1:14.2 | 1:32.2 | MED | a1 | MEDIUM: GLITCH rolls into Auntie Mei's garden beside the hall, the wand already hissing over the lime plants; his header: ALL BUGS ARE MOSQUITOES: FOG THEM ALL (a small ? from its first frame) (GLITCH: Upgrade accepted! All bugs are mosquitoes. Fogging all bugs!) |
| 19 | 1:20.4 | 1:38.4 | CU | a1 | CLOSE-UP: COUNTER-EXAMPLE: Pip, at once; an inset: a caterpillar chewing a lime leaf; BUT WAIT! (Pip: Stop! That caterpillar eats lime leaves. It has never bitten anyone!) |
| 20 | 1:26.1 | 1:44.1 | CU | a1 | CLOSE-UP: NEW IDEA: Momo, already scanning the rubble past the garden fence (Momo: Different animals have different life cycles. So where do young mosquitoes live?) |
| 21 | 1:31.0 | 1:49.0 | TWO | a1 | TWO-SHOT: Basil steps between GLITCH and the last lime plant, fog curling round him (Basil: Wand. Down. Now.) |
| 22 | 1:33.8 | 1:51.8 | INS | a1 | INSERT (no line): a soft patter: butterflies and bees lie on the path, legs up; Auntie Mei, a bandage round her head, kneels and lifts one in her palm |
| 23 | 1:37.5 | 1:55.5 | CU | a1 | CLOSE-UP: Auntie Mei, the dead butterfly in her hand (Auntie Mei: The flood left this garden alone. It took a robot ten seconds.) |
| 24 | 1:43.2 | 2:01.2 | CU | a1 | CLOSE-UP: GLITCH lays the wand on the bench; in the corner of his screen a small icon stays lit: UPGRADE 2: INSTALLED; nobody sees (GLITCH: I did that. Wand down. Sorry is... an insufficient word.) |
| 25 | 1:49.6 | 2:07.6 | INS | a1 | INSERT: time-lapse: under the one leaf Basil was shielding, a fat caterpillar sits head-up against the stem in a silk girdle; its skin splits and slides down; a smooth green pupa sits in its place, upright in the girdle (QA round 1: the Lime Butterfly's pupa does not hang) (Auntie Mei: One left. And it isn't dying. It is turning into a pupa.) |
| 26 | 1:55.7 | 2:13.7 | CARD | a1 | CARD: the word card BUTTERFLY: 4 STAGES, a loop with arrows and no numbers (Heart: The butterfly has four stages: the egg, the larva, the pupa and the adult.) |
| 27 | 2:01.0 | 2:19.0 | TWO | a1 | TWO-SHOT: Auntie Mei and Basil; a second clock appears beside the first: LAST PUPA: 7 DAYS (Auntie Mei: The butterfly larva is also called a caterpillar. This one comes out in about seven days.) |
| 28 | 2:08.6 | 2:26.6 | INS | a1 | INSERT: Momo's paw points at the cooking pot in the wrecked kitchen; tiny dark things jerk about in the rainwater (Momo: Pip. That pot in the rubble. The water is moving.) |
| 29 | 2:13.0 | 2:31.0 | WIDE | a1 | WIDE: a sparkle rings the trio and GLITCH (TWINKLE) (Heart: Hold on.) |
| 30 | 2:14.1 | 2:32.1 | MOVE | a1 | MOVE 1 (camera move 1 of 2): THE SHRINK into the pot of rainwater (WHOOSH!) |
| 31 | 2:15.7 | 2:33.7 | WIDE | ride1 | WIDE: under the silver skin of the water; the pot wall rises like a steel cliff (Basil: Great. A lake. In somebody's rice pot.) |
| 32 | 2:19.3 | 2:37.3 | INS | ride1 | INSERT: tiny dark eggs in a band on the pot wall, at and just above the waterline (none under the water); the newly hatched wriggle away below; the word card STAGNANT WATER = STILL WATER (Pip: Eggs. Hundreds, laid in stagnant water. Still water, like this.) |
| 33 | 2:24.8 | 2:42.8 | WIDE | ride1 | WIDE (no line): dozens of larvae hang head-down from the surface, a little tube touching the air (wriggle, wriggle) |
| 34 | 2:27.7 | 2:45.7 | CU | ride1 | CLOSE-UP: Momo, a wriggler jerking past behind her (Momo: The mosquito larva is also called a wriggler. No prizes for guessing why.) |
| 35 | 2:33.0 | 2:51.0 | INS | ride1 | INSERT: a wriggler's tube breaks the surface; a ring spreads (Pip: They stay near the water surface. That tube is a snorkel. They breathe air.) |
| 36 | 2:38.8 | 2:56.8 | INS | ride1 | INSERT: three comma-shaped pupae tumble down from the surface and float back up (Momo: And those commas are pupae. The butterfly's hangs still. These swim. Neither eats.) |
| 37 | 2:45.3 | 3:03.3 | INS | ride1 | INSERT (no line): crack... one pupa at the surface splits along its back; an adult mosquito pulls itself out and stands on the water |
| 38 | 2:48.1 | 3:06.1 | CARD | ride1 | CARD: the word card MOSQUITO: 4 STAGES, a loop with arrows and no numbers (Heart: The mosquito has four stages: the egg, the larva, the pupa and the adult.) |
| 39 | 2:53.4 | 3:11.4 | INS | ride1 | INSERT: the loop turns; the arrow from adult back to egg glows red (Pip: And the adult lays eggs again. The stages are repeated. It never just ends.) |
| 40 | 2:59.6 | 3:17.6 | WIDE | ride1 | WIDE (no line): VRRRRMMM! the adult towers over them like a helicopter, then takes off; the wind from its wings flings the trio across the water |
| 41 | 3:02.2 | 3:20.2 | INS | a1b | POP! back (not a camera move): they are back, full size, in the rubble |
| 42 | 3:03.7 | 3:21.7 | TWO | a1b | TWO-SHOT: Pip and Momo by the pot; Pip chalks the plan on a broken door: NO STILL WATER = NO YOUNG (Pip: No water, no eggs. No eggs, no wrigglers. No wrigglers, no swarm.) |
| 43 | 3:09.5 | 3:27.5 | INS | a1b | INSERT: Auntie Mei tips the pot onto dry rubble; the wrigglers flip in the dust and go still; small print (Auntie Mei: Tip it out on dry ground. They can't live without water.) |
| 44 | 3:14.8 | 3:32.8 | CARD | a2 | CARD (no line): the clock: DAY 3 · 5 DAYS LEFT · 9 SICK (TICK) |
| 45 | 3:16.9 | 3:34.9 | TWO | a2 | TWO-SHOT: the Medic and Momo; on the Medic's phone, a photo through intensive-care glass: monitors, a drip, a small shape in the bed (the Medic: Uncle Lim is in intensive care. His platelets are falling, so his blood can't clot properly.) |
| 46 | 3:23.3 | 3:41.3 | MED | a2 | MEDIUM: GLITCH at the microphone on the hall stage, his voice booming from the speakers; his header: KILL THE FLYING ONES AND IT'S OVER (a small ? from its first frame) (GLITCH: Attention, hall! The fog killed the flying ones. It is over. Stop the checks!) |
| 47 | 3:30.8 | 3:48.8 | CU | a2 | CLOSE-UP: COUNTER-EXAMPLE: Momo, at once; an inset: a mop, a dripping ceiling, a new puddle; BUT WAIT! (Momo: I mopped under the leaking roof yesterday. This morning the puddle was back.) |
| 48 | 3:35.5 | 3:53.5 | CU | a2 | CLOSE-UP: NEW IDEA: Pip, pointing at the red arrow on his loop (Pip: Fog can't reach the young in the water. New adults come out every day.) |
| 49 | 3:40.4 | 3:58.4 | WIDE | a2 | WIDE: down the hall people set their pails upright again under the roof leaks and sit back on their beds; Pip rubs ticks off the map (Pip: Forty pails turned back up. Two days of work, gone in one announcement.) |
| 50 | 3:45.4 | 4:03.4 | CU | a2 | CLOSE-UP: the Medic; the word card SOME MOSQUITOES SPREAD DENGUE (the Medic: Most mosquitoes do not spread diseases. But some do. Some of ours carry dengue.) |
| 51 | 3:51.5 | 4:09.5 | INS | a2 | INSERT: the Medic's hand closes over a strip of tablets a neighbour (standing between them) is offering a feverish woman; small print (the Medic: Not aspirin. Not ibuprofen. With dengue they can worsen bleeding. Paracetamol only.) |
| 52 | 3:59.0 | 4:17.0 | INS | a2 | INSERT: the map; red dots break out all round the hall (Heart: We can reduce mosquito breeding by removing their breeding spots.) |
| 53 | 4:03.5 | 4:21.5 | CU | a2 | CLOSE-UP: Pip at the broken door: TIP · TURN · CHANGE · LOOSEN · CLEAR (Pip: Five jobs. Every corner of this centre. Before Day 7.) |
| 54 | 4:08.8 | 4:26.8 | INS | a2 | INSERT: a father heaves the water out of a sagging tarpaulin while his teenage daughter points to the next (Momo: Tip out every tray, tarp and tin that holds water.) |
| 55 | 4:12.4 | 4:30.4 | MED | a2 | MEDIUM: Basil flips a tower of pails in one go; a neighbour wipes a rim with a cloth (Basil: Turn the pails over. Wipe the rims. The eggs stick there.) |
| 56 | 4:16.6 | 4:34.6 | INS | a2 | INSERT: Auntie Mei empties the flower vase on the hall's remembrance table and refills it; she stops to wipe her forehead (Auntie Mei: Change the water in vases and bowls every other day.) |
| 57 | 4:21.4 | 4:39.4 | INS | a2 | INSERT: a teenager with a garden fork breaks the crust in a planter (Pip: Loosen hard soil and dried flood mud, so no puddle sits on top.) |
| 58 | 4:26.1 | 4:44.1 | MED | a2 | MEDIUM: the estate's environment Officer with a ladder and long tongs; small print (the Officer: Roofs, gutters and drains are mine. Nobody else climbs. Nobody reaches in.) |
| 59 | 4:33.0 | 4:51.0 | WIDE | a2 | WIDE (no line): montage 1 of 3: people who have lost everything tip, turn and wipe along the back wall of the hall |
| 60 | 4:36.0 | 4:54.0 | MED | a2 | MEDIUM (no line): montage 2 of 3: Basil drags a waterlogged sofa and a tyre out of the rubble |
| 61 | 4:39.0 | 4:57.0 | INS | a2 | INSERT (no line): montage 3 of 3: Momo opens her paw on broken glass, binds it with a strip of cloth and keeps pointing: a helmet full of rain on a wrecked scooter; ticks fill Pip's map |
| 62 | 4:41.9 | 4:59.9 | MED | a2 | MEDIUM: the Fog Man with a loudhailer at the hall door; a committee man hands him an envelope marked RELIEF FUND, and two neighbours drop their cloths (the Fog Man: Why work? You've lost enough. I fog again on Friday. Thirty a bed.) |
| 63 | 4:48.5 | 5:06.5 | INS | a2 | INSERT (no line): drip: the back of the Fog Man's truck: a sagging tarpaulin full of rainwater, a stack of open pails |
| 64 | 4:51.3 | 5:09.3 | CU | a2 | CLOSE-UP: Momo at the tailgate, eyes narrow (Momo: Rainwater on his truck. And it's wriggling.) |
| 65 | 4:54.7 | 5:12.7 | MED | a2 | MEDIUM: the Fog Man slams the tailgate shut in front of Momo; his gloved finger points across the park at the pond (the Fog Man: You want still water? That filthy pond goes next. Still water is still water.) |
| 66 | 5:01.1 | 5:19.1 | TWO | a2 | TWO-SHOT: Auntie Mei sits down hard on the garden bench, shivering in the heat; Momo's paw is on her wrist (Momo: Auntie Mei? You're burning up.) |
| 67 | 5:03.9 | 5:21.9 | CARD | a3 | CARD (no line): the clock: DAY 5 · 3 DAYS LEFT · 17 SICK (TICK) |
| 68 | 5:06.0 | 5:24.0 | TWO | a3 | TWO-SHOT: Pip and Momo at the map by the park pond; through the hall door behind them, one bed under a mosquito net (Pip: Ninety-eight spots cleared. Seventeen people sick. Auntie Mei is number seventeen.) |
| 69 | 5:12.6 | 5:30.6 | MED | a3 | MEDIUM: the Fog Man hands GLITCH a pump hose; the icon on GLITCH's screen pulses (the Fog Man: Little robot. One more upgrade: the Drain-O-Matic. Finish the job. Drain it all.) |
| 70 | 5:20.1 | 5:38.1 | MED | a3 | MEDIUM: GLITCH drops the hose in; his header: ALL STILL WATER IS BAD: DRAIN THE POND (a small ? from its first frame); GLUG, GLUG; for three frames, at the end of his line, a lightning bolt on his screen (GLITCH: All still water is bad. Draining the pond. This time I am helping!) |
| 71 | 5:26.6 | 5:44.6 | CU | a3 | CLOSE-UP: COUNTER-EXAMPLE: Momo, at once; an inset: a bright fish tank on a shelf; BUT WAIT! (Momo: Uncle Lim's fish tank is still water. It has never had one wriggler.) |
| 72 | 5:31.0 | 5:49.0 | CU | a3 | CLOSE-UP: NEW IDEA: Pip, a paw on the hose; the water line is already a hand lower (Pip: So something in there stops them. Pump off, GLITCH. We look first.) |
| 73 | 5:36.3 | 5:54.3 | CU | a3 | CLOSE-UP: GLITCH's screen: UPGRADE 2: CANNOT CANCEL; the hose shudders (GLITCH: Pump is not responding. The upgrade is holding it on.) |
| 74 | 5:41.6 | 5:59.6 | WIDE | a3 | WIDE: a sparkle rings the trio; GLITCH stays on the bank, wrestling the pump (TWINKLE) (Heart: Hold on.) |
| 75 | 5:42.7 | 6:00.7 | MOVE | a3 | MOVE 2 (camera move 2 of 2): THE SHRINK into the pond (WHOOSH!) |
| 76 | 5:44.3 | 6:02.3 | WIDE | ride2 | WIDE: green water, lily stems like tree trunks; three wrigglers hang from the silver surface; silt streams one way, towards a dark round mouth (Pip: Lily stems. Snails. And three wrigglers in the whole pond. Only three.) |
| 77 | 5:50.9 | 6:08.9 | WIDE | ride2 | WIDE (no line): WHOOSH... GULP! a guppy as big as a bus sweeps past, tail flashing orange, and the three wrigglers are gone |
| 78 | 5:53.7 | 6:11.7 | CU | ride2 | CLOSE-UP: Basil, bubbles rising (Basil: That fish just ate all three. I like that fish.) |
| 79 | 5:57.2 | 6:15.2 | INS | ride2 | INSERT: four guppies patrol under the surface; one snaps at the water (no wriggler is left: the fish ate all three) (Momo: Guppies. They eat wrigglers all day. This pond has been guarding the estate.) |
| 80 | 6:02.7 | 6:20.7 | WIDE | ride2 | WIDE (no line): chase 1 of 2: the trio dart between the lily stems, the guppy nosing after them; the surface drops and drops |
| 81 | 6:06.2 | 6:24.2 | WIDE | ride2 | WIDE (no line): chase 2 of 2: the current takes hold and drags fish, silt and buddies towards the hose mouth |
| 82 | 6:09.6 | 6:27.6 | CU | ride2 | CLOSE-UP: Momo, clinging to a lily stem; behind her Pip slides across the mud towards the intake (Momo: The pump! Pip's in the pull!) |
| 83 | 6:12.2 | 6:30.2 | INS | ride2 | INSERT (no line): ROAR: Pip is pinned against the grille of the hose, water hammering past him; guppies slam into the mesh on either side |
| 84 | 6:15.1 | 6:33.1 | TWO | ride2 | TWO-SHOT: Basil wedged behind a snail shell, tail stretched to its limit; Pip's paws lock round the tip (Basil: Grab my tail. Do not argue with me.) |
| 85 | 6:20.0 | 6:38.0 | INS | a3b | POP! back (not a camera move): the trio are back, full size, on the bank; Pip is on his knees, coughing up pond water (Heart: Out. Now!) |
| 86 | 6:21.5 | 6:39.5 | CU | a3b | CLOSE-UP: GLITCH rips the hose out (CLUNK); the icon on his screen goes dark (GLITCH: Overriding. Uninstalling both upgrades. Pump off!) |
| 87 | 6:26.9 | 6:44.9 | WIDE | a3b | WIDE (no line): flap... flap... half the pond is gone; guppies flap on bare mud; the pumped water lies in a wide shallow sheet across the field, right beside the hall |
| 88 | 6:30.5 | 6:48.5 | CU | a3b | CLOSE-UP: Momo, a guppy gasping in her cupped paws (Momo: Half the guards are dying in the mud. And you built us a new swamp.) |
| 89 | 6:35.0 | 6:53.0 | WIDE | a3b | WIDE: GLITCH, very small on the bank (GLITCH: I drained the one place that was winning.) |
| 90 | 6:38.4 | 6:56.4 | CU | a3b | CLOSE-UP: Pip draws a small fish on the map beside the pond (Pip: Guppies eat the young. Drain the pond, and the next rain refills it unguarded.) |
| 91 | 6:43.8 | 7:01.8 | WIDE | a3b | WIDE (no line): montage 1 of 2: Basil and Momo carry stranded guppies by the pailful to the deep end |
| 92 | 6:47.3 | 7:05.3 | WIDE | a3b | WIDE (no line): montage 2 of 2: GLITCH cuts a channel with his wheels from the new swamp to the storm drain, and the sheet of water runs off; some small fish lie still on the mud; small print |
| 93 | 6:50.7 | 7:08.7 | CARD | a3b | CARD: the word card PAILS: TIP THEM · PONDS WITH GUPPIES: KEEP THEM (Heart: Different animals have different life cycles. Know them, and you know what to break and what to keep.) |
| 94 | 6:56.7 | 7:14.7 | INS | a3b | INSERT (no line): slosh: Momo flips the truck's tailgate down; the Officer dips a clear cup into the tarpaulin: wrigglers and comma-shaped pupae swarm in it |
| 95 | 6:59.6 | 7:17.6 | CU | a3b | CLOSE-UP: Momo holds the cup up to the light (Momo: You fogged the flying ones. Then bred the replacements. On your own truck.) |
| 96 | 7:04.9 | 7:22.9 | MED | a3b | MEDIUM: the Officer, notebook out, in no hurry (the Officer: Breeding mosquitoes beside three hundred homeless people. The truck stays here. So do you.) |
| 97 | 7:12.1 | 7:30.1 | MED | a3b | MEDIUM: his gloved hands, thrown up; we never see his face (the Fog Man: Eggs, wrigglers, pupae. Who has time for four stages? People pay for one puff.) |
| 98 | 7:18.7 | 7:36.7 | CU | a3b | CLOSE-UP: Pip looks up at the flat roof of the community club, black clouds piling behind it (Pip: Ninety-nine. One left. The roof over the hall.) |
| 99 | 7:23.4 | 7:41.4 | CARD | clim | CARD (no line): the clock: DAY 6 · 1 DAY LEFT · 21 SICK · 9:00 P.M. (TICK) |
| 100 | 7:25.8 | 7:43.8 | WIDE | clim | WIDE (no line): CRACK! thunder over the wrecked blocks; rain hammers the hall roof and runs off rows of upside-down pails |
| 101 | 7:27.4 | 7:45.4 | WIDE | clim | WIDE (no line): inside, faces look up from their beds |
| 102 | 7:28.7 | 7:46.7 | TWO | clim | TWO-SHOT: Momo at the bed under the net; Auntie Mei is grey, a thread of blood at the corner of her mouth (Momo: Auntie Mei's fever just dropped. And her gums are bleeding.) |
| 103 | 7:32.8 | 7:50.8 | MED | clim | MEDIUM: the Medic, already running for the gate with a radio (the Medic: Same pattern as Uncle Lim. Keep her still. The ambulance is ten minutes out.) |
| 104 | 7:38.8 | 7:56.8 | CU | clim | CLOSE-UP: Momo, one ear turned; her torch finds a ceiling panel bulging, water threading down from it (Momo: Listen. The ceiling. That isn't rain. That's weight.) |
| 105 | 7:43.7 | 8:01.7 | MED | clim | MEDIUM: the Officer in the storm, his ladder against the outside wall; small print (the Officer: The roof drain is blocked. Six days of water. I climb. Nobody follows me.) |
| 106 | 7:51.9 | 8:09.9 | CU | clim | CLOSE-UP: Pip, rain on his whiskers; behind him the hall ceiling bows over the rows of camp beds (Pip: Six days. So it's full of pupae. And it's sagging over three hundred beds.) |
| 107 | 7:57.8 | 8:15.8 | MED | clim | MEDIUM: Pip, Momo and Basil in the doorway, lit by lightning (Pip: Momo, empty the hall. Basil, the ladder. GLITCH, you're the Officer's anchor.) |
| 108 | 8:03.8 | 8:21.8 | CU | clim | CLOSE-UP: GLITCH clips the Officer's safety rope to his own frame (GLITCH: Anchor. A job with no upgrades. Accepted.) |
| 109 | 8:08.7 | 8:26.7 | WIDE | clim | WIDE (no line): montage 1 of 3: the Officer climbs into the storm; Basil braces the ladder; GLITCH pays out rope |
| 110 | 8:11.5 | 8:29.5 | WIDE | clim | WIDE (no line): montage 2 of 3: inside, Momo drives a river of people out of the side doors to the covered court |
| 111 | 8:14.3 | 8:32.3 | WIDE | clim | WIDE (no line): montage 3 of 3: on the roof, a knee-deep black lake, a plug of leaves and flood rubbish over the drain, and pupae bobbing in it by the thousand |
| 112 | 8:17.0 | 8:35.0 | CU | clim | CLOSE-UP: Momo at the side door, her torch swinging back into the dark hall (Momo: Hall's clear! Except one bed. Auntie Mei can't stand.) |
| 113 | 8:21.6 | 8:39.6 | INS | clim | INSERT (no line): CRRRACK! a ceiling beam splits above the last bed; plaster and water start to fall |
| 114 | 8:24.5 | 8:42.5 | CU | clim | CLOSE-UP: Basil; no joke in it this time; he lets go of the ladder and runs in (Basil: Leave it to the expert.) |
| 115 | 8:26.2 | 8:44.2 | WIDE | clim | WIDE (no line): the rescue 1 of 2: Basil sprints down the empty rows towards the last bed |
| 116 | 8:29.7 | 8:47.7 | WIDE | clim | WIDE (no line): the rescue 2 of 2: he gathers Auntie Mei up, net and blanket and all; the ceiling comes down behind him in a sheet of water and broken panels; a steel strut rakes his shoulder as he clears the door |
| 117 | 8:33.1 | 8:51.1 | TWO | clim | TWO-SHOT: in the covered court Basil lays Auntie Mei down; blood runs down his teal arm; Momo presses a cloth to it; the ambulance's blue light sweeps over them as the stretcher arrives (Basil: I'm fine. It's a scratch. A large, deep scratch.) |
| 118 | 8:37.2 | 8:55.2 | MED | clim | MEDIUM: on the roof the Officer heaves the plug clear; the lake spins down the drain; the parapet under his knee crumbles (the Officer: Plug's out! It's draining! The edge... the edge is going!) |
| 119 | 8:43.4 | 9:01.4 | WIDE | clim | WIDE (no line): SNAP! the Officer goes over the edge, three storeys up, and swings on the rope; below, GLITCH is dragged across the wet concrete towards the wall |
| 120 | 8:46.2 | 9:04.2 | CU | clim | CLOSE-UP: GLITCH hits the wall; a crack runs across his screen (GLITCH: Wheels locked. Wheels sliding. I do not have enough weight!) |
| 121 | 8:51.9 | 9:09.9 | TWO | clim | TWO-SHOT: Pip throws himself onto GLITCH's frame and wraps the rope round both arms (Pip: Then borrow ours!) |
| 122 | 8:53.7 | 9:11.7 | WIDE | clim | WIDE (no line): the haul 1 of 2: Momo and bleeding Basil pile onto the line behind Pip; hand over hand in the rain; the Officer rises past the broken parapet |
| 123 | 8:56.9 | 9:14.9 | INS | clim | INSERT (no line): the haul 2 of 2: he gets an elbow over and rolls onto the roof; below him the roof water roars out of the downpipe into the storm drain, pupae and all |
| 124 | 9:00.0 | 9:18.0 | CU | clim | CLOSE-UP: the Officer on his back on the roof, his hard hat off beside him, rain on his face, one hand still locked on the rope (the Officer: It's empty. All of it. Thank you for the weight.) |
| 125 | 9:04.9 | 9:22.9 | INS | clim | INSERT: Pip ticks the last square on the soggy map; then, beside his foot, a bottle cap on the ground, brim-full of rainwater; one wriggler jerks in it (Momo: A hundred spots cleared. Number one hundred and one is by your foot.) |
| 126 | 9:09.7 | 9:27.7 | CU | clim | CLOSE-UP: Basil, arm bound in a strip of blanket, staring down at it (Basil: We nearly died for a roof. And they'd settle for a bottle cap.) |
| 127 | 9:13.5 | 9:31.5 | INS | clim | INSERT: the Officer tips the cap out on the dry step and bins it; Pip adds a tiny tick: 101 (the Officer: Water the size of a twenty-cent coin is enough for them.) |
| 128 | 9:17.4 | 9:35.4 | CARD | day7 | CARD (no line): the clock: DAY 7 · SUNRISE (TICK) |
| 129 | 9:19.6 | 9:37.6 | WIDE | day7 | WIDE (no line): sunrise; no whine; the wrecked houses are still wrecked |
| 130 | 9:23.1 | 9:41.1 | WIDE | day7 | WIDE (no line): the hall is taped off, its ceiling on the floor; in the covered court people fold blankets beside rows of upside-down pails |
| 131 | 9:26.5 | 9:44.5 | WIDE | day7 | WIDE: the quiet yard; the fogging truck stands empty with a notice on its window (Heart: Day 7. No swarm.) |
| 132 | 9:29.2 | 9:47.2 | MED | day7 | MEDIUM: the Medic on her round of the rows in the court, a thermometer in her hand (she stands: a walk across the frame read as a camera move) (Heart: People bitten last week may still fall sick. But the next wave never got wings.) |
| 133 | 9:34.5 | 9:52.5 | TWO | day7 | TWO-SHOT: the Medic holds the phone out to Momo (the Medic: Uncle Lim is out of intensive care. Auntie Mei is stable. They caught hers early.) |
| 134 | 9:40.6 | 9:58.6 | CU | day7 | CLOSE-UP: the phone screen: Uncle Lim, grey and thin, an oxygen tube at his nose, lifts two fingers off the sheet (Uncle Lim: Tough old man. Told you.) |
| 135 | 9:44.0 | 10:02.0 | CU | day7 | CLOSE-UP: Momo, eyes wet, not looking away from the screen (Momo: You bled on my paw. You don't get to be smug yet.) |
| 136 | 9:47.8 | 10:05.8 | CU | day7 | CLOSE-UP: Basil, arm in a sling, nose to the lime plant (Basil: It's splitting.) |
| 137 | 9:49.0 | 10:07.0 | INS | day7 | INSERT (no line): crick... the pupa splits; a butterfly climbs out, its wings small and crumpled, then slowly opening, black and yellow; Basil holds a hand up: nobody touches it |
| 138 | 9:52.9 | 10:10.9 | CARD | day7 | CARD: the word card 4 STAGES: THE YOUNG DO NOT LOOK LIKE THE ADULT (Heart: In a life cycle with four stages, the young do not look like the adult.) |
| 139 | 9:57.7 | 10:15.7 | CU | day7 | CLOSE-UP: the butterfly settles on GLITCH's head, above his cracked screen; he holds very still (GLITCH: A bug has landed on me. Not a mosquito. Not fogging. Not moving.) |
| 140 | 10:04.8 | 10:22.8 | TWO | day7 | TWO-SHOT: Basil taps GLITCH once with his good hand (Basil: He can be taught.) |
| 141 | 10:06.3 | 10:24.3 | WIDE | close | WIDE: the estate from above: the burst canal, the slid slope, the court full of beds; one butterfly crosses the grey garden (Heart: Eighty homes are still gone. Three hundred people still sleep on camp beds tonight.) |
| 142 | 10:11.8 | 10:29.8 | INS | close | INSERT: GLITCH's log screen: the old rule crossed out, the new one typed in; under it: COST OF MY ERRORS: 1 GARDEN · HALF A POND · 2 DAYS (GLITCH: Rule deleted: all bugs are mosquitoes. New rule: learn the life cycle. Then act.) |
| 143 | 10:19.3 | 10:37.3 | WIDE | close | WIDE: Pip pins a fresh map to the court wall; a rota of names beside it (Pip: Mosquitoes never stop laying eggs. So we check for still water every week.) |
| 144 | 10:24.6 | 10:42.6 | INS | close | INSERT: the hi-vis vest on the truck seat, flapped open: the edge of a lightning bolt (Momo: The Fog Man slipped off in the storm. Did anyone see under that vest?) |
| 145 | 10:29.1 | 10:47.1 | INS | close | INSERT (no line): click: somewhere dry and dark, a hand in a white sleeve opens the notebook |
| 146 | 10:32.0 | 10:50.0 | CU | close | CLOSE-UP: the notebook page: GLITCH: EASY TO UPGRADE ✓✓; we never see his face (only the shadow of a hood on the wall) (the Fog Man: Five days with my upgrade, and he almost drained their defences. Next time, he keeps it.) |
| 147 | 10:38.6 | 10:56.6 | CU | close | CLOSE-UP (no line): bzzt: GLITCH's cracked screen flickers; for eight frames, a lightning bolt; nobody sees |
| 148 | 10:41.6 | 10:59.6 | WIDE | sub | WIDE (no line): like and subscribe: Pip boops LIKE, Momo rings the bell, Basil pushes SUBSCRIBE (the shared end beat; no spoken line) |
| 149 | 10:49.2 | 11:07.2 | CARD | endc | CARD (no line): the end card, with the small print: Ask before touching flood debris or drains. Roofs are for trained adults. Never handle insecticide. Never release fish. |

## v8 (2026-12-19)
Shot a312 ("Grab my tail"): Pip moved 200 px closer to Basil, the tail now drawn in front of Pip, and grey paws (gripPaws) grip it. Only chunk 22500 (375-380 s) was re-rendered and spliced into body_v7, giving body_v8 (656.25 s, 39375 frames). final_v8 = intro_v5 + flood + body_v8, 681.276 s, 0 decode errors. srt and chapters are the same as v7.

## v9 (2026-12-19)
a312: one tapered, banded tail grows from behind Basil hip (basilTail); his painted tail is clipped off. x14: the officer arm is slimmer and shorter (19/16 wide, hand r13). Chunks 22200, 22500, 32100, 32400 and 32700 were re-rendered and spliced into body_v7, giving body_v9 (39375 frames, 0 errors). final_v9 is 681.276 s; srt and chapters are the same as v7.

## v10 (2026-12-19)
The Medic arms are shorter (armK .72 on PPL.medic; bones 86/84 scaled), so her arms are in proportion in all 9 shots, and her hands still reach the phone, tablets and torch. 16 chunks were re-rendered (600-2100, 11700-14100, 27000-27300, 33900-34800) plus the 5 v9 chunks, then spliced into body_v7 to make body_v10 (39375 frames, 0 errors). final_v10 is 681.276 s. Note: /dev/shm/adv_s1ep06 gets cleared by other work, so copy the chunks to the scratchpad straight after rendering.

## v11 (19 Dec)
- Teacher: "revert to the old speaking mouth for Basil" -> "Original painted mouth". Grave half/wide frames = Basil's own painted sit frames; only the shut mouth stays flat. 17 Basil-speaking chunks re-rendered (walk cycles rebuilt into /dev/shm/advwalk for 30300/30600). final_v11: 39375 body frames, 681.276 s, 0 decode errors. Not uploaded.
