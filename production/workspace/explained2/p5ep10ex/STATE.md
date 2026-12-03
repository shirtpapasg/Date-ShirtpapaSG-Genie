# P5 EP10 "Condensation: Water Vapour, Cooler Surface | Where Do the Drops on a Cold Can Come From? | P5 EP10": the NEW TheOneApp, Explained episode for P5 EP10. STATE (3 Dec 2026)
Built line for line from the vault script `Plans/videos/P5-new/p5_ep10_explained_script.md` (v6) on the template `../p5ep09ex/` (copied; never
edited p4ep* or other p5ep*). The teacher (30 Nov): "i need a full replacement of all the primary 5 and 6 videos"; (1 Dec) "all the primary 5
videos will be put scheduled. One day upload 1 video from episode 3 onwards". Built with the three 1 Dec rules (the 10 % countdown music, the
card readers, three MY NOTES statements) and the 3 Dec rule (a buddy never speaks without a moving mouth). **Status: see "Result" at the end.**
There is NO old P5 video on this topic: a new upload, a new app slot 10 (no `was`, nothing to fold); no old video is touched.
Shared files used, not changed: `../transitions.js` (style **"bubble"**, Bubble Pop: the script names none, the theme map's style for the water
cycle, P5 EP9-14), `../subscribe_end.js`, `../qa/*` (incl. the mouth rule in `qa/shot_rules.py`), `../kit/*`. Shared file changed (backward
compatible): `../thumb_p4ex.js` (a new `p5ep10ex` entry only).
The places and props: new code art in `p5e10art.js` (see its header; every name ends in 510): `kopiWorld510` / `kopiBG510` (a kopitiam: a
DRINKS · KOPI · TEH · ICE WATER stall, a checked wall, ceiling fans, a clock), `marble510` (the marble table top), `napkin510`, `drop510` /
`dropField510` (a clear water droplet: pale fill, outline, highlight), `bottle510` (a steel water bottle, a FROM THE FRIDGE tag, droplets),
`can510` (a plain sealed drink can, no brand, droplets), `coverBeaker510` + `CB510` (AB 2.3: a beaker of ice cubes and blue coloured water, a
glass cover; colourless droplets on the outer wall and under the cover), `magnifier510` / `lensClip510` (a free-standing magnifying glass: an
object, nobody holds it), `vapourZone510` (water vapour drawn ONLY as a dashed outline: nothing inside it), `canWall510` (the huge cold can wall
in the ride), `carpet510` (Momo's paper napkin as the flying carpet), `lidBeaker510` (bench: a warm lid / a cold lid with ice on it over the same
hot water, about 8 / about 30 droplets underneath), `soupBowl510` (a bowl of hot soup: a clear gap, the white mist higher up), `cardPic510` (the
three cards), Pip's easel `easelP510` (three statements, line 1 wrong, doodles per line).

## THE COLD OPEN AND THE PAYOFF (how P5 EP10 builds them)
- **The buddies are pet-sized:** they stand ON the kopitiam marble table among the drinks (the stall soft behind).
- **Momo's action:** frame 0: Momo (her talking painting) tucks a paper napkin under each of two drinks, her steel bottle and Basil's cold can
  (the second napkin sliding in), WHERE DO THE DROPS ON / A COLD CAN COME FROM? and SWISH! in frame 0 (shot 1, INS); "Napkins for everyone!
  Every bottle on a table drips, so I'm ready!" with her mouth moving (no keepPose).
- Pip and Basil have come in by a cut (shot 2 WIDE, already standing on the table): Pip "Momo, what are you doing?"; Basil close-up with his can
  FROM THE FRIDGE ("Mine is fresh from the fridge. Very refreshing."); Pip close-up by Momo's dry bottle and a "?" ("Um... does every bottle
  really drip?"); Heart's welcome on the kopitiam wide.
- **The payoff:** a short WIDE (back at the table: droplets only on the cold can; Momo slides the napkins under it, SWISH! PLIP!), then the MEDIUM:
  Momo by the cold can on its two napkins, her own bottle dry on the bare marble: "So THAT's how! Only the cold one gets droplets. One napkin is
  enough!". The payoff prop (the can on its napkins) is shown once.
- **The spot the mistake is a different misconception** (cold open: every bottle on a table drips; Pip's notes: the droplets leaked out through
  the glass). Momo (the cold-open buddy) picks her wrong idea (card 2, both); Basil picks 3 (the table one, "sweating"); Pip 1 (right), and his
  reason ("The water vapour in the air loses heat to it.", p103b) pops WATER VAPOUR and LOSES HEAT.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged from EP6-EP9): in the lock-in ring (ring0 40.71 -> bell 46.71 s) and the
  arms-crossed ring (ring0s 201.22 -> bells 206.22 s) the beds go to x0.1 (a 0.2 s fade ending as the ring starts), the ticks and the bell /
  LOCKED IN! stay at full level, the music fades back (0.3 s) after the bell. Measured (`qa/ring_music.txt`): ring 1 music bus -43.3 dB (-23.3 dB
  at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB (21.3 dB above the music); ring 2 music -43.5 dB (-23.5 dB at full: x0.10), ticks +
  bell -21.4 dB. Music present throughout (`qa/mix_check.txt`: 0 NaN samples; quietest second of the mix -30.6 dB, none below -40). Every
  sound cue that takes a value has one (cues_p1.json checked: tagpop, softpop, plip, cardpop, tick, pick, slam all valued; coin takes none).
- **Card readers = the buddy who learnt it** (the script has Basil read all three; kept, each justified): card 1 ("When water vapour loses
  heat, it changes into water droplets.") **Basil** (he thought the can sweats, and discovers it in the ride just before: "Drops out of nowhere!
  Well, out of the air."); card 2 ("Mist is made up of tiny water droplets.") **Basil** (he discovers it in the side by side just before: "So mist
  is water you can see. Water vapour, you cannot."); card 3 ("This process is called condensation, where a change in state from gas to liquid
  occurs.") **Basil** (he had it wrong, "sweating all day. Obviously.", and says just before: "Cans don't sweat. Water vapour condenses.
  Noted."). Each card has his own "Say it with me!" in his disc. Never Heart.
- **MY NOTES with three statements**, one wrong, this time on **line 1** (EP7 line 1, EP8 line 3, EP9 line 2): 1 "The droplets on the cold beaker
  leaked out through the glass." (the mistake: "leaked out through the glass." struck in red, "came from water vapour in the air." written under
  it in green; Heart: "The blue water stayed inside! The clear droplets came from water vapour in the air."), 2 "Water vapour in the air cannot be
  seen." (correct), 3 "Condensation is a change in state from gas to liquid." (correct, 2.8's wording; the new third line, voiced as n102b); Pip
  reads all three; the ring card shows all three; each line lights as he reads it; doodles per line (a beaker whose arrows cross-fade from OUT to
  IN after the fix; a dashed outline with a ?; GAS -> LIQUID). Momo reads the cream MARK SENTENCE strip (2.9, word for word).
- **A buddy never speaks without a moving mouth (teacher, 3 Dec):** no keepPose on any speaking buddy (keepPose only on Pip's silent worried /
  shy shots in the spot the mistake); no held props (the magnifying glass stands on its own, the napkins and drinks stand on the table); "Now you
  know!" said in the talking paintings, the cheer bursts after it; `qa/shot_rules.py` "(+) a buddy never speaks without a moving mouth": ok,
  every buddy line shows the talking painting (1113 speaking samples on the census; on the video too).

## Other build decisions
- Pip's pick reason is split into p103 / p103b so WATER VAPOUR and LOSES HEAT pop in their own MED shot (Pip by the cold bottle), clear of his
  face. Long Heart lines are split at sentence breaks (z102 / z102b, z103 / z103b, z105 / z105b); no line over 8 s (longest 6.34 s, h005).
- Water vapour is never drawn: a dashed outline only (CANNOT BE SEEN); the clear gap just above the hot soup is red-traced (WATER VAPOUR (CANNOT
  BE SEEN)); the white mist higher up: MIST: TINY WATER DROPLETS.
- The ZOOM IN! labels the can's drops "drops of LIQUID WATER" (not WATER DROPLETS: the key word pops later, in the ride).
- Momo's old "magnifier" is a free-standing magnifying glass object (no items); the ride floats on Momo's napkin as a flying carpet.
- The shelf is EXACTLY the P5 comb 10, in the order first said: WATER VAPOUR and LOSES HEAT (p103b, the picks scene keeps the shelf in for it:
  `SHELF_HIDE.picks = 0`), COOLER SURFACE (r104), WATER DROPLETS (r105) and CONDENSATION (r107) in the ride (those shots keep the shelf in); the
  read-along in the script's order (water vapour, cooler surface, loses heat, condensation, water droplets; lib.js stands the pills in Heart's
  order); every pop holds 2.0 s and lands before the next cut (KWLAND: 65.77 / 66.93 before the 67.60 cut, 117.53, 123.93, 132.71).
- `make_voice.py` EXTRA: "condenses" (the aligner lacked it).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `../kit/shot_check.js
. out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh` (60 fps) -> the checks; all of it
then the upload: `bash rebuild_and_upload.sh`. `voice/` and `out/` are links into /dev/shm/p5ep10ex/ (git-excluded).

## The visual review (before the render, and on the render)
Stills every 2 s before the render (`/dev/shm/p5ep10ex/st/`, 150 stills from 0.5 s, contact sheets `sheets/sheet_00..16`; re-checks in
`st2/`, `sheets2/`), then every 2 s from the final video (`v1/`, `vsheet_1..8`, 150 frames) and `cut_1..6` (`../qa/stage_cut_sheet.py`: the last
frame before and the first after every cut, with the line timing). Found and fixed before the render: Basil cut at the frame edge in four
close-ups as his pose changed after his line (shot_rules (iii): shots 3, 25, 44, 59; each moved 50-70 px in); the side-by-side panels touching
the five-word shelf's corner (redrawn larger, lower, x 50-1870 from y 430; SIDE BY SIDE and "the same hot water under each" above them); the
hot water in the lid beakers drawn cream like milk (now pale clear blue); the cold beaker in the under-lid close too near the shelf (moved
left); the droplets on the can wall reading as hollow rings (drop510 now a pale-blue water drop with a highlight and a lower glint; the ride's
drops half as big again); ON THE TABLE ALL DAY sitting on the frame's bottom edge (moved beside the bottle); the hook words in shot 2 touching
the logo (moved down); the ZOOM IN! source wide had the bottle right of the can while the cold open has it left (restaged to match); the answer's
PLIP! and its droplets timed before their shot began (now on the bottles shot, sound cue too). On the video: nothing further (the two identical
frames at 104.16 s and 136.06 s are the Bubble Pop's own start and end on the wide, as every episode; shot_rules on the video passes).

## THE PRE-UPLOAD CHECKLIST
Evidence: RAM `/dev/shm/p5ep10ex/` (`st/` stills every 2 s before the render, sheets `sheets/`, `sheets2/`; `v1/` + `vsheet_1..8` every 2 s
from the final video (150 frames); `cut_1..6` two frames per cut), `qa/` (every check's output), the ffprobe line. Copied from the vault's
`Reference/Explained-Checklist.md` (19 items) and filled before the upload. All 19 PASS.
1. **Cold open: PASS.** 0:00 the kopitiam table: Momo (her talking painting) tucks a napkin under her steel bottle and Basil's cold can, WHERE DO
   THE DROPS ON / A COLD CAN COME FROM? and SWISH! in frame 0 (shot 1); "Napkins for everyone! Every bottle on a table drips, so I'm ready!"; Pip
   "Momo, what are you doing?"; Basil (can FROM THE FRIDGE) "Mine is fresh from the fridge. Very refreshing."; Pip "Um... does every bottle really
   drip?"; Heart (14.9 s) "Hello, I'm Heart! Hmm... where do the drops on a cold can come from? Let's investigate!"; her mistake leads to the pick
   (she picks 2, on both bottles).
2. **The pick: PASS.** Three numbered cards with pictures (1 ONLY ON THE COLD BOTTLE, 2 ON BOTH BOTTLES, 3 ONLY ON THE BOTTLE FROM THE TABLE), the
   ring (6 s + bell), LOCKED IN!, the four-face score bar; the buddies reveal after the viewer with a reason each (Momo 2 "Every bottle on a table
   gets drops!", Basil 3 "It's been sweating all day. Obviously.", Pip 1 "only the cold one ... The water vapour in the air loses heat to it.");
   the wrong idea rotates (EP9 Pip's, here Momo's from her own cold open, Basil's sweating idea the second wrong pick).
3. **ZOOM IN! (move 1): PASS.** The dive from the kopitiam wide onto the cold can; one idea at a time, each on its own ground, lit / red-traced /
   labelled: drops of LIQUID WATER, SEALED; WHERE FROM?; AB 2.3 (ICE CUBES, BLUE WATER, COVER); droplets forming (PLINK!), WHAT COLOUR?, the
   magnifying glass: CLEAR, NOT BLUE / COLOURLESS, the blue water STAYS INSIDE (red-traced); the dashed outline round the air: from THE AIR AROUND
   IT, WATER VAPOUR IN THE AIR, a GAS, CANNOT BE SEEN.
4. **The ride (move 2): PASS.** Bubble Pop shrink onto Momo's napkin and POP! back (`TRS = "bubble"`, the water cycle; the script names none);
   float on the warm air (WHOOSH!) to the huge cold can (BRRR!); the water vapour (a dashed outline) touches the COOLER SURFACE, wiggly heat arrows
   from the air into the can, LOSES HEAT to the can; droplets appear one by one (PLINK! PLINK!), GAS TO LIQUID; Basil pokes one (BOING!);
   CONDENSATION; shot_rules moves 2; camera_motion_check RESULT: PASS (71 still shots, largest travel 45 px).
5. **Side by side: PASS.** WARM LID | COLD LID over the same hot water (two panels); under each lid close, red-traced: WARM LID: ABOUT 8 · COLD LID:
   ABOUT 30 (bench 2.3); Momo "Colder surface, more droplets!"; the cold lid close: heat arrows from below into the lid, LOWER TEMPERATURE, MORE
   HEAT LOST; hot soup: the clear gap just above it red-traced, WATER VAPOUR (CANNOT BE SEEN); the mist higher up red-traced: MIST, TINY WATER
   DROPLETS; Basil "So mist is water you can see. Water vapour, you cannot." Each shot on its own ground.
6. **Spot the mistake: PASS.** Pip's MY NOTES easel with THREE statements, one wrong, on line 1 this time (EP7 line 1, EP8 line 3, EP9 line 2):
   "The droplets on the cold beaker leaked out through the glass." (a different misconception from the cold open's "every bottle drips"); "Spot
   the mistake? Cross your arms!" and the ring (5 s + bell, music at 10 %); red strike through "leaked out through the glass.", the green "came
   from water vapour in the air." (Heart says why); the line-1 doodle's arrows cross-fade OUT -> IN; Pip worried in the ring and shy (oops)
   through the fix (his talking painting only while he says "Oops. From the air, not from inside."), his close-up with the corrected card, the
   strip (Momo reads 2.9) and the score; YOU +1, the buddies nothing (SCORE4 [1, 0, 0, 0]).
7. **The answer and the score: PASS.** Card 1 THE ANSWER ("Number one: only on the cold bottle!"); the two bottles: droplets on the cold one only
   (PLIP!), COOLER THAN THE AIR · AS WARM AS THE AIR; YOU +1, Pip +1 (2 : 1 : 0 : 0); Momo "Not every bottle drips. Got it."; Basil "Cans don't
   sweat. Water vapour condenses. Noted."
8. **Say it with me: PASS.** Three P3 Mark Sentence cards, one sentence each (definitions 2.8, 2.10 and 2.8 word for word), "1 of 3" ... "3 of 3",
   each with its reader's own "Say it with me!", read by the buddy who learnt it (Basil, Basil, Basil: see "The 1 Dec and 3 Dec rules"; never
   Heart); each alone right after its beat (2:18 after the ride, 2:57 after the side by side, 4:06 after the answer); never two back to back.
9. **The key-word shelf: PASS.** Top right under the score pill; exactly the new comb 10 (WATER VAPOUR, COOLER SURFACE, LOSES HEAT, CONDENSATION,
   WATER DROPLETS), popping in the order first said (WATER VAPOUR and LOSES HEAT p103b, COOLER SURFACE r104, WATER DROPLETS r105, CONDENSATION
   r107), each with the "term" chime, each holds 2.0 s and lands before the next cut (KWLAND all 2.0); no pop over a face; chips, panels and
   labels kept out of the pills' corner (down to about y 390 for five words).
10. **The close: PASS.** The payoff (4:16: a short wide, both napkins slid under the cold can, SWISH! PLIP!; then the medium: "So THAT's how!
   Only the cold one gets droplets. One napkin is enough!"); "Tell someone at home!"; the read-along (five, lit in Heart's order); "Now you
   know!" held about 2 s (290.7-292.7 s; the trio say it in their talking paintings, then cheer) before the like and subscribe beat for grown-ups.
11. **Thumbnail: PASS.** Basil (basil_v2_surprised, his plain painting, no items) big at the left, surprised; a saturated MINT-GREEN burst; WHERE
   FROM? (a question, never the answer); the cold steel bottle FROM THE FRIDGE beaded with droplets on a table, and a big ?; chip P5; right way
   up. The video before it in both playlists (nKrVO7WjC5k, P5 EP9) is Momo on icy blue: buddy and colour differ. `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; stills and sheets: Momo plain, Pip without goggles, Basil plain, only the teacher's paintings (shot_rules:
   no code-drawn hat; all Basil draws from basil_*); the magnifying glass stands on its own (nobody holds it); no broken or cut-off parts on any
   buddy shot (shot_rules 0 crops, after the four Basil fixes). **A buddy never speaks without a moving mouth (3 Dec): PASS**, shot_rules "every
   buddy line shows the talking painting (1113 speaking samples)" on the census and on the video.
13. **Shots and timing: PASS.** shot_rules ALL RULES PASS on the census and on the video (0 cuts inside lines, 0 cropped faces / bubbles /
   sound-words, longest shot 9.30 s, 2 moves, nothing frozen); every line under 8 s (longest 6.34 s, h005); hold_check longest 8.25 s, 0 over
   10 s; face_cover_scan "no face covered"; sound-words in the air, off faces, inside the frame; consecutive shots of the same subject on
   different grounds (the ride: peach, ice blue, night blue, lilac, teal; the side by side: slate, dark slate, mint, ice blue, kopitiam,
   indigo, orange).
14. **The file: PASS.** ffprobe `1920,1080,60/1,18001` (300.02 s); -16.1 LUFS, true peak -3.4 dBTP, 0 decode errors (`qa/finish.txt`); music
   under the whole episode (`qa/mix_check.txt`: 0 NaN, quietest second -30.6 dB, none below -40). **Countdown music at 10 % (teacher, 1 Dec):**
   ring 1 (40.71-46.71 s) music bus -43.3 dB vs -23.3 dB at full level (x0.10), ticks + bell -22.0 dB; ring 2 (201.22-206.22 s) music -43.5 dB vs
   -23.5 dB (x0.10), ticks + bell -21.4 dB (`qa/ring_music.txt`); fades 0.2 s down / 0.3 s up after the bell; never silent.
15. **Science: PASS.** Water vapour in the surrounding air (a gas, cannot be seen: never drawn, a dashed outline only) comes into contact with a
   cooler surface, loses heat to it and condenses into water droplets (gas to liquid); the droplets did not leak through: the blue water stays
   inside, the droplets outside are colourless (AB 2.3); a colder lid collects more droplets (about 8 vs about 30, the brief's bench numbers);
   the white mist above hot soup is tiny water droplets, the clear gap just above it is water vapour; only the bottle cooler than the air gets
   droplets; P5 vocabulary: "loses heat to", no particles, no molecules; 2.8, 2.9 and 2.10 word for word on the cards and the strip.
16. **Spelling list: PASS.** Five words, all real key words (water vapour: no. 16's pair; loses heat: P4 no. 19's; cooler surface, condensation,
   water droplets: new_pairs.json, P5 EP10); `add_spell_clips.py --dry-run`: "5 pairs, 10 lines: 10 already have Heart's clip, 0 to record"; no
   sentence holds another form of its word (tests/spell-complete: see 19).
17. **Title: PASS.** "Condensation: Water Vapour, Cooler Surface | Where Do the Drops on a Cold Can Come From? | P5 EP10" (98 characters).
18. **Upload: PASS (as configured).** A new upload (no old video on this topic: no replaces / retire_old), Made for Kids; SCHEDULED (teacher,
   1 Dec): `publishAt` 2026-12-08T01:30:00Z, private until then; no EP10 copy on the channel (read-only: the newest 50 uploads and both
   playlists, `qa/playlists_read.txt`); the playlists read 3 Dec: PLNNQRWTNOoB8 (17 items, nKrVO7WjC5k last at 16) and PLPfEuT7l4KjI (128 items,
   nKrVO7WjC5k last at 127); 'after' nKrVO7WjC5k in both; `--check` (`qa/upload_check.txt`): "private until 2026-12-08T01:30:00Z", "would insert at position 17 (after nKrVO7WjC5k before the end)" and "at position 128"; chapters in the description (8, each at least
   10 s), the grown-ups line after the first paragraph.
19. **App: PASS (the entry is written after the upload, with the new id).** TheOneApp branch `p5-10-condensation-explained`, STACKED on EP9's
   `p5-9-melting-explained` (PR #325): comb 10 = the five key words (commit 3f6d0b1); after the upload, a NEW `no: 10` entry between no. 9 and
   no. 16 (no `was`, nothing to fold; 4ea82a9); npm test 654: 651 pass, only the three known failures (208, 642, 645); PR #326; the website never deployed; the PR is
   not merged here (merged after #325, on 8 Dec).

## Result
5:00 (300.02 s, 1920x1080, **60 fps**, 18001 frames), 71 staged shots, 2 camera moves. Uploaded as **OJNYv3QQJJ0** (https://youtu.be/OJNYv3QQJJ0),
**SCHEDULED**: read back after the upload (`qa/readback.txt`): privacyStatus private, publishAt **2026-12-08T01:30:00Z** (public then; EP9 goes
public 2026-12-07T01:30Z), madeForKids true; the buddy thumbnail (Basil, mint green, WHERE FROM?, chip P5). Playlists (`--check` first, then
read back): PLNNQRWTNOoB8 "TheOneApp, Explained · Primary 5" at position **17** and PLPfEuT7l4KjI "TheOneApp, Explained" at position **128**
(0-based), both right after the new P5 EP9 nKrVO7WjC5k (16 / 127), at the end; no other video moved. Chapters in the description (0:00, 0:22,
1:08, 1:40, 2:26, 3:04, 3:46, 4:16); `apply_chapters.py --only OJNYv3QQJJ0`: 0 of 0 (as EP4-EP9). TheOneApp **PR #326**
(https://github.com/shirtpapasg/TheOneApp/pull/326), branch `p5-10-condensation-explained` STACKED on #325 (`p5-9-melting-explained`): comb 10
(3f6d0b1) and the new no. 10 entry between no. 9 and no. 16 (4ea82a9); npm test 654: 651 pass, 208 / 642 / 645 fail (as on #323-#325): OPEN, not
merged here (merged after #325, on 8 Dec). The shared checkout left clean, detached at 1dc5ebe as found. The final mp4 stays in RAM:
`/dev/shm/p5ep10ex/p5ep10_ex.mp4`.
