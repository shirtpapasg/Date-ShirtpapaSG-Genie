# P5 EP12 "The Water Cycle: Evaporation, Condensation, Clouds, Rain | Where Was This Raindrop Before? | P5 EP12": the NEW TheOneApp, Explained episode for P5 EP12. STATE (3 Dec 2026)
Built line for line from the vault script `Plans/videos/P5-new/p5_ep12_explained_script.md` (v5) on the template `../p5ep11ex/` (copied; never
edited p4ep* or other p5ep*). The teacher (30 Nov): "i need a full replacement of all the primary 5 and 6 videos"; (1 Dec) "all the primary 5
videos will be put scheduled. One day upload 1 video from episode 3 onwards". Built with the three 1 Dec rules (the 10 % countdown music, the
card readers, three MY NOTES statements) and the 3 Dec rule (a buddy never speaks without a moving mouth). **Status: see "Result" at the end.**
There is NO old P5 video on this topic: a new upload, a new app slot 12 (no `was`, nothing to fold); no old video is touched.
Shared files used, not changed: `../transitions.js` (style **"bubble"**, Bubble Pop: the theme map's style for the water cycle, P5 EP9-14),
`../subscribe_end.js`, `../qa/*` (incl. the mouth rule in `qa/shot_rules.py`), `../kit/*`. Shared file changed (backward compatible):
`../thumb_p4ex.js` (a new `p5ep12ex` entry only).
The places and props: new code art in `p5e12art.js` (see its header; every name ends in 512): the courtyard (`gardenv2` ground) as the cold-open
set; `catcher512` (AB 2.8, the clean-water catcher: a big glass bowl of MUDDY water, a small cup in the middle, cling wrap dipping to a pebble
above the cup; droplets under the wrap, drips into the cup, ice cubes on the wrap), `tub512` (the tub Pip flicks the ice into), `world512` (the
sky, the Sun, the sea, the land, hills, HDB blocks, a reservoir and a river running downhill), `vapourPath512` (a dashed path with an arrowhead:
water vapour is never drawn), `cloud512` / `dropsGather512` / `cloudIn512` / `bigDrop512` (tiny water droplets gathering into a cloud; the ride
inside the cloud on one big droplet), `loop512` (the whole water cycle as a loop, never numbered), `notTag512` (NOT FOR DRINKING), `cardPic512`
(1 LESS, 2 MORE, 3 THE SAME), Basil's easel `easelB512` (three statements, line 3 wrong).

## THE COLD OPEN AND THE PAYOFF (how P5 EP12 builds them)
- **The buddies are pet-sized** in the school courtyard in the sun; the science-fair clean-water catcher on a small table.
- **Pip's action:** frame 0: Pip (his talking painting) by the catcher, flicking Basil's ice cubes off the cling wrap into a tub (FLICK!, one
  droplet under the wrap circled), WHERE WAS THIS / RAINDROP BEFORE? in frame 0 (shot 1, INS): "Ice off! Ice makes everything colder, so less
  water evaporates. Less for us!" with his mouth moving.
- Momo and Basil have come in by a cut (shot 2 WIDE, already standing there): Momo "Pip, what are you doing?"; Basil close-up ("Hey. Those were
  my ice cubes."); Momo close-up with THE CLING WRAP and THE MUDDY WATER chips ("Hmm. The ice doesn't even touch the muddy water."); Heart's
  welcome on the courtyard wide.
- **The payoff:** a short WIDE (back in the courtyard: Pip puts the ice back from the tub onto the wrap, CLINK!), then the MEDIUM: Pip by the
  catcher with ice on top, thick droplets dripping into the cup (PLIP! PLIP!), MORE CLEAN WATER!: "So THAT's how! Ice on top, more droplets,
  more clean water!". The payoff prop is shown once.
- **The spot the mistake is a different misconception** (cold open: ice makes everything colder, so less water; Basil's notes: clouds are made
  of water vapour). Pip (the cold-open buddy) picks his wrong idea (card 1, LESS); Momo 3 (THE SAME: "the ice doesn't even touch the muddy
  water"); Basil 2 (right: "A colder cover, more droplets. Obviously."). Score YOU +1 and Basil +1 for card 2.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged from EP6-EP11): in the lock-in ring (43.08 -> bell 49.08 s) and the
  arms-crossed ring (210.18 -> bell 215.18 s) the beds go to x0.1, the ticks and the bell / LOCKED IN! stay at full level, the music fades back
  after the bell. Measured (`qa/ring_music.txt`): ring 1 music bus -43.3 dB (-23.3 dB at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB;
  ring 2 music -43.7 dB (-23.7 dB at full: x0.10), ticks + bell -21.4 dB. Every sound cue that takes a value has one (`cues_p1.json`).
- **Card readers = the buddy who learnt it** (the script has Momo read both; card 2 re-assigned to fit): card 1 (2.14, "The continuous
  movement of water from the Earth to the sky and back to the Earth again is called the water cycle.") **Momo** (in the ride she asks "And then
  the Sun heats us again?" and Heart answers "Yes! Round again. The water cycle is continuous." just before the card); card 2 (2.15,
  "Evaporation and condensation are two important processes in the water cycle.") **Pip** (in the side by side he finds the catcher evaporates
  and condenses like the water cycle, "And the mud stays behind in the bowl!", just before the card). Each card has its reader's own "Say it with
  me!" in her / his disc (m1s Momo; m2s Pip). Never Heart. Card 1 (22 words) is read in two breaths (m101 + m101b) on the same card and filmed in
  two shots (as P5 EP7), the sentence never shortened.
- **MY NOTES with three statements**, one wrong, this time on **line 3** (EP9 line 2, EP10 line 1, EP11 line 2): 1 "Evaporation and
  condensation are two important processes in the water cycle." (correct), 2 "The water cycle gives us a continuous supply of water."
  (correct), 3 "Clouds are made of water vapour." (the mistake: "water vapour." struck in red, the green rewrite "Clouds are made of tiny water
  droplets." under it; Heart: "Water vapour cannot be seen, but clouds can! Clouds are made of tiny water droplets."). Basil reads all three
  (his notes); each line lights as he reads it; the ring card shows all three. Pip reads the cream MARK SENTENCE strip (2.16, word for word:
  "Clouds are made up of water droplets which are in the liquid state.").
- **A buddy never speaks without a moving mouth (teacher, 3 Dec):** no keepPose on any speaking buddy (keepPose only on Basil's silent worried
  shot in the ring); no held props (the catcher, tub, ice, cups and easel stand on their own; Pip flicks the ice with his paw, never holding
  it); "Now you know!" in the talking paintings, the cheer after it; `qa/shot_rules.py` "(+) a buddy never speaks without a moving mouth": ok,
  every buddy line shows the talking painting (1039 speaking samples on the census; on the video too).

## Other build decisions
- The ZOOM IN! keeps one idea per shot, each on its own ground: the world (THE SEA, RIVERS, THE LAND lit in turn, the Sun's heat lines), the
  sea's surface (heat lines in, three dashed paths rising: GAINS HEAT, WATER VAPOUR, (CANNOT BE SEEN); EVAPORATION pops), Pip "I can't see it
  rising." (a close-up on its own ground), high up (HIGH UP: COOLER AIR, LOSES HEAT, heat lines out), condensation (tiny water droplets appear:
  WATER VAPOUR: A GAS -> WATER DROPLETS: A LIQUID; CONDENSATION pops), the droplets gather into a cloud, Momo "So clouds are made of water
  droplets!" (CLOUDS pops).
- The ride (Bubble Pop, move 2): SHRINK! into the cloud onto one big droplet (SQUISH!, TINY WATER DROPLETS), droplets join together, TOO HEAVY,
  falling as RAIN (WHEEE!; RAIN pops), down the hills (HILLS), into rivers and RESERVOIRS, SPLOOSH into the sea, the loop (round again: WATER
  CYCLE and CONTINUOUS pop), POP! back to size in the courtyard, then card 1.
- The side by side: two panels, THE WATER CYCLE | THE CLEAN-WATER CATCHER (IN THE SUN); in both: GAINS HEAT and EVAPORATES (dashed paths), LOSES
  HEAT to something cooler and CONDENSES (a cloud; droplets under the wrap), the droplets fall (RAIN; INTO THE CUP); Pip's mud close-up (THE MUD
  STAYS BEHIND, red-traced); the cup close-up (IT LOOKS CLEAN, the NOT FOR DRINKING tag, IT MAY STILL HAVE GERMS); then card 2.
- The answer: two catchers side by side (NO ICE | ICE ON TOP): thicker droplets and more water in the cup under the ice (cups .25 vs .8), the cold
  wrap red-traced; Momo "Just like the cold can!" with P5 EP10's cold can.
- The shelf is EXACTLY the P5 comb 12 (WATER CYCLE, EVAPORATION, CONDENSATION, CLOUDS, RAIN, CONTINUOUS) and pops in the order first said
  (EVAPORATION, CONDENSATION, CLOUDS in the ZOOM IN!; RAIN, WATER CYCLE, CONTINUOUS in the ride); `SHELF_HIDE.hook = 1` only; every pop holds
  2.0 s (KWHOLD) and lands before the next cut. The read-along is voiced in the script's order; each pill lights as its word is read.
- No line over 8 s (longest 6.71 s, p101). Science vocabulary: no particles, no molecules, no "energy"; water vapour cannot be seen (never drawn:
  dashed paths only); clouds are tiny water droplets.

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `../kit/shot_check.js
. out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `node qa/face_cover_scan.js p5ep12ex 1 0-301.2` (from
explained2) -> `./run_render.sh` (60 fps) -> the checks; all of it then the upload: `bash rebuild_and_upload.sh`. `voice/` and `out/` are links into
/dev/shm/p5ep12ex/ (git-excluded).

## The visual review (before the render, and on the render)
Stills every 2 s before the render (`/dev/shm/p5ep12ex/st/`, contact sheets; re-checks in `st2/`), then every 2 s from the final video (`v1/vsheet_1..8`,
151 frames) and `cut_1..6` (`../qa/stage_cut_sheet.py`: the last frame before and the first after every cut). Found and fixed before the render:
shot_rules framing (rule iii): characters off frame in shots 2, 3, 5, 47, 52 and 60 (the courtyard wide restaged with Pip 1220 / Momo 1450 / Basil
1690, Basil's close-up to x 1280, Basil the host to x 480, his close-up to x 620, the payoff wide); the Momo close-up's THE MUDDY WATER chip
clipped at the bottom (moved up); the IN THE SUN chip over the heat lines (moved); the sea's glow a boxy rectangle (now a soft ellipse); the
condensation droplets too small to read (drawn x1.8); the riders on the falling droplet too small (bigger droplet and riders); the cup-shot
chips and the NOT FOR DRINKING tag too close to the shelf (moved down / left); the two answer catchers too alike (bigger, the cups .25 vs .8);
the payoff's speech bubble squeezed (the catcher smaller, Pip moved). face_cover_scan then found the riders overlapping on the droplet, the
HILLS / RESERVOIRS / SPLOOSH chips over the riders, the RAIN pop's flight over Basil and an overlap in the POP! back: fixed (riders spaced .78 r
and lower, the chips and pop spots moved, the trio's back-to-size places and the pop's origin moved); the full scan then said "no face
covered". **On the first render (two faults, both fixed, re-rendered):** (1) hold_check failed: 10.5 s with no meaningful picture change
(164.00-174.50: the condensation and the falling panels looked alike, only the margins changed): the falling shot now has a rainy grey sky in
the left panel and the catcher seen closer in the right panel (51 % of the picture changes at the cut; longest hold now 8.25 s). (2) The mix
check found the music and sound bus NaN from 97.62 s to the end (19.5 million samples: the cloud's `softwhoo` cue was written without the
value its pan needs, `song.js` softwhoo(t, i), so the bus went NaN and the AAC audio after 1:37 was loud noise, mean -4.2 dB): the cue now
has its value (`"softwhoo", 1`; every other cue checked: only bloop, which guards its value, and coin, which ignores it, take one and have
none); the mix rebuilt (0 NaN, quietest second -32.8 dB) and re-muxed (mean volume about -19 to -20 dB all through). On the second render:
nothing further (the two near-identical frames around the SHRINK! and the POP! back are the Bubble Pop's own start and end, as every episode;
one Pip sparkle passes over the MUD STAYS BEHIND chip for a frame).

## THE PRE-UPLOAD CHECKLIST
Evidence: RAM `/dev/shm/p5ep12ex/` (`st/` stills every 2 s before the render, sheets; `v1/` + `vsheet_*` every 2 s from the final video;
`cut_*` two frames per cut), `qa/` (every check's output), the ffprobe line. Copied from the vault's `Reference/Explained-Checklist.md` (19
items) and filled before the upload. All 19 PASS.

1. **Cold open: PASS.** 0:00 the school courtyard in the sun: Pip by the clean-water catcher flicking Basil's ice cubes off the cling wrap into a
   tub, one droplet under the wrap circled, WHERE WAS THIS / RAINDROP BEFORE? and FLICK! in frame 0 (shot 1); "Ice off! Ice makes everything
   colder, so less water evaporates. Less for us!"; Momo "Pip, what are you doing?"; Basil "Hey. Those were my ice cubes."; Momo "Hmm. The ice
   doesn't even touch the muddy water."; Heart (16.7 s) "Hello, I'm Heart! Hmm... where was this raindrop before? Let's investigate!"; his
   mistake leads to the pick (he picks 1, less).
2. **The pick: PASS.** The catcher (muddy water in a big bowl, a small cup in the middle, cling wrap on top, in the sun) and the question "Ice on
   top: the water collected?"; three numbered cards with pictures (1 LESS, 2 MORE, 3 THE SAME), the ring (6 s + bell), LOCKED IN!, the
   four-face score bar; the buddies reveal after the viewer with a reason each (Pip 1 "Ice makes everything colder, so less evaporates.", Momo
   3 "The ice doesn't even touch the muddy water.", Basil 2 "A colder cover, more droplets. Obviously."); the wrong idea rotates (EP11 Basil's,
   here Pip's from his own cold open).
3. **ZOOM IN! (move 1): PASS.** The dive from the courtyard wide onto the world; one idea at a time, each on its own ground, lit / red-traced /
   labelled: the Sun heats the sea, rivers and land; water at the surface GAINS HEAT and evaporates into WATER VAPOUR (CANNOT BE SEEN), dashed
   paths only (EVAPORATION pops); Pip "I can't see it rising."; HIGH UP: COOLER AIR, the water vapour LOSES HEAT; CONDENSATION into tiny water
   droplets, A GAS -> A LIQUID (CONDENSATION pops); the droplets make a cloud; Momo "So clouds are made of water droplets!" (CLOUDS pops).
4. **The ride (move 2): PASS.** Bubble Pop shrink into the cloud onto one big droplet and POP! back (`TRS = "bubble"`, the water cycle's style);
   SQUISH!, TINY WATER DROPLETS; DROPLETS JOIN TOGETHER, TOO HEAVY, falling as rain (WHEEE!, RAIN pops); HILLS, RESERVOIRS, SPLOOSH into the
   sea; "And then the Sun heats us again?" "Yes! Round again. The water cycle is continuous." (WATER CYCLE, CONTINUOUS pop); card 1 (Momo).
   shot_rules moves 2; camera_motion_check RESULT: PASS (65 still shots, largest travel 28 px; 1 moving shot, 191.75-198.75 s, the easel push, 46 px, allowed 2).
5. **Side by side: PASS.** THE WATER CYCLE | THE CLEAN-WATER CATCHER (IN THE SUN): in both, water gains heat and evaporates (heat lines, dashed
   paths, EVAPORATES); in both, the water vapour loses heat to something cooler and condenses (a cloud; droplets under the wrap); the droplets
   fall (RAIN; INTO THE CUP); Pip "And the mud stays behind in the bowl!" (THE MUD STAYS BEHIND, red-traced); "It looks clean, but it is not for
   drinking. It may still have germs." (NOT FOR DRINKING, GERMS); card 2 (Pip). Each shot on its own ground.
6. **Spot the mistake: PASS.** Basil's MY NOTES easel with THREE statements, one wrong, on line 3 this time (EP9 line 2, EP10 line 1, EP11 line
   2): "Clouds are made of water vapour." (a different misconception from the cold open's "ice makes everything colder, so less water");
   "Spot the mistake? Cross your arms!" and the ring (5 s + bell, music at 10 %); red strike through "water vapour.", the green "Clouds are made
   of tiny water droplets." (Heart says why); Basil worried in the ring (silent) and shy through the fix (his talking painting while he says
   "Oops. Droplets, not vapour."), the strip (Pip reads 2.16) and the score; YOU +1, the buddies nothing (SCORE4 [1, 0, 0, 0]).
7. **The answer and the score: PASS.** Card 2 THE ANSWER ("Number two: more clean water!"); two catchers side by side, NO ICE | ICE ON TOP:
   thicker droplets and more water in the cup under the ice, the cold wrap red-traced ("The ice makes the cling wrap colder, so more water
   vapour loses heat to it and condenses."); YOU +1, Basil +1 (2 : 0 : 0 : 1); Pip "Um... the ice is on top, so the muddy water still
   evaporates."; Momo "A colder cover, more droplets. Just like the cold can!"
8. **Say it with me: PASS.** Two P3 Mark Sentence cards, one sentence each (definitions 2.14 and 2.15 word for word), "1 of 2", "2 of 2", footer
   "Primary 5 Science · Cycles · Water: the water cycle", each with its reader's own "Say it with me!", read by the buddy who learnt it (Momo,
   Pip; never Heart); each alone right after its beat (2:23 after the ride, 3:02 after the side by side); never two back to back; card 1 read in
   two breaths on one card.
9. **The key-word shelf: PASS.** Top right under the score pill; exactly the new comb 12 (WATER CYCLE, EVAPORATION, CONDENSATION, CLOUDS, RAIN,
   CONTINUOUS), popping in the order first said, each with the "term" chime, each holds about 2.0 s and lands before the next cut; no pop over a
   face (face_cover_scan); chips, panels and labels kept out of the pills' corner (the shelf away for the panels).
10. **The close: PASS.** The payoff (4:17: a short wide, Pip puts the ice back on the wrap, CLINK!; then the medium: "So THAT's how! Ice on top,
   more droplets, more clean water!", PLIP! PLIP!, MORE CLEAN WATER!); "Tell someone at home!"; the read-along (six, each pill lit as it is
   read); "Now you know!" held about 2 s before the like and subscribe beat for grown-ups.
11. **Thumbnail: PASS.** Momo (her plain surprised painting, no items) big at the left; a saturated SUNSET-ORANGE burst; WHERE / WAS IT? (a
   question, never the answer); a grey rain cloud, rain and one big raindrop, and a big ?; chip P5; right way up. The video before it in both
   playlists (yA9IZriBTsM, P5 EP11) is Pip on hot pink: buddy and colour differ. `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; stills and sheets: Momo plain, Pip without goggles, Basil plain, only the teacher's paintings (shot_rules:
   no code-drawn hat; all 1612 Basil draws from basil_*); nobody holds a prop; no broken or cut-off parts on any buddy shot (shot_rules 0
   crops, after the framing fixes). **A buddy never speaks without a moving mouth (3 Dec): PASS**, shot_rules "every buddy line shows the
   talking painting (1039 speaking samples)" on the census and on the video.
13. **Shots and timing: PASS.** shot_rules ALL RULES PASS on the census and on the video (69 shots, 0 cuts inside lines, 0 cropped faces /
   bubbles / sound-words, longest shot 9.28 s (the read-along card), 2 moves, nothing frozen); every line under 8 s (longest 6.71 s, p101);
   hold_check longest 8.25 s (25.00-33.25), 0 over 10 s (after the fix above); face_cover_scan "no face covered"; sound-words in the air, off
   faces, inside the frame; consecutive shots of the same subject on different grounds.
14. **The file: PASS.** ffprobe `1920,1080,60/1,18058` (300.97 s); -16.1 LUFS, true peak -3.7 dBTP (ebur128 peak=true), 0 decode
   errors (`qa/finish.txt`); music under the whole episode (`qa/mix_check.txt`: 0 NaN samples, after the softwhoo fix; quietest second of the
   mix -32.8 dB, none below -40). **Countdown music at 10 % (teacher, 1 Dec):** ring 1 (43.08-49.08 s) music bus -43.3 dB vs -23.3 dB at full
   level (x0.10), ticks + bell -22.0 dB; ring 2 (210.18-215.18 s) music -43.7 dB vs -23.7 dB (x0.10), ticks + bell -21.4 dB
   (`qa/ring_music.txt`); never silent.
15. **Science: PASS.** The Sun heats the sea, rivers and land; water at the surface gains heat and evaporates into water vapour, which cannot be
   seen (never drawn: dashed paths only); high up the air is cooler, the water vapour loses heat and condenses into tiny water droplets (a gas
   to a liquid); lots of tiny droplets make a cloud (clouds are tiny water droplets, never water vapour); droplets join together and fall as
   rain when too heavy; the rain runs down the hills into rivers and reservoirs and back to the sea; the water cycle is continuous; the catcher
   uses the same two processes (the mud stays behind; clean-looking is not for drinking); a colder cover (ice on top) makes more water vapour
   lose heat and condense, so more water is collected; P5 vocabulary: "gains heat", "loses heat", no particles, no molecules, no "energy";
   2.14, 2.15 and 2.16 word for word on the cards and the strip.
16. **Spelling list: PASS.** Six words, all real key words (water cycle, evaporation, condensation, clouds, rain, continuous: new_pairs.json,
   P5 EP10-EP12); `add_spell_clips.py --dry-run`: "6 pairs, 12 lines: 12 already have Heart's clip, 0 to record"; no sentence holds another
   form of its word (tests/spell-complete: see 19).
17. **Title: PASS.** "The Water Cycle: Evaporation, Condensation, Clouds, Rain | Where Was This Raindrop Before? | P5 EP12" (100 characters,
   the limit).
18. **Upload: PASS (as configured).** A new upload (no old video on this topic: no replaces / retire_old), Made for Kids; SCHEDULED (teacher,
   1 Dec): `publishAt` 2026-12-10T01:30:00Z, private until then; no EP12 copy on the channel (read-only: the newest 50 uploads and both
   playlists, `qa/playlists_read.txt`); the playlists read 3 Dec: PLNNQRWTNOoB8 (19 items, yA9IZriBTsM last at 18) and PLPfEuT7l4KjI (130 items,
   yA9IZriBTsM last at 129); 'after' yA9IZriBTsM in both; `--check` (`qa/upload_check.txt`): "private until 2026-12-10T01:30:00Z", "would insert
   at position 19 (after yA9IZriBTsM before the end)" in PLNNQRWTNOoB8 and "at position 130" in PLPfEuT7l4KjI; chapters in the description (8,
   each at least 10 s), the grown-ups line after the first paragraph.
19. **App: PASS (the entry is written after the upload, with the new id).** TheOneApp branch `p5-12-water-cycle-explained`, STACKED on EP11's
   `p5-11-evaporation-explained` (PR #327): spelling list 12 = the six key words (commit 4c43a9a; npm test then: only "every comb belongs to an
   episode in videos.js" beyond the known three, as the entry comes after the upload); after the upload, a NEW `no: 12` entry between no. 11 and
   no. 16 (no `was`, nothing to fold); npm test, the PR and its number are recorded under "Result" (the PR is opened after the upload, never
   merged here; merged after #327, on 10 Dec); the website never deployed.

## Result
5:01 (300.97 s, 1920x1080, **60 fps**, 18058 frames), 69 staged shots, 2 camera moves. Uploaded as **6d9aPMu2Kuc** (https://youtu.be/6d9aPMu2Kuc),
**SCHEDULED**: read back after the upload (`qa/readback.txt`): privacyStatus private, publishAt **2026-12-10T01:30:00Z** (public then; EP11 goes
public 2026-12-09T01:30Z), madeForKids true; the buddy thumbnail (Momo, sunset orange, WHERE WAS IT?, chip P5). Playlists (`--check` first, then
read back): PLNNQRWTNOoB8 "TheOneApp, Explained · Primary 5" at position **19** and PLPfEuT7l4KjI "TheOneApp, Explained" at position **130**
(0-based), both right after the new P5 EP11 yA9IZriBTsM (18 / 129), at the end; no other video moved. Chapters in the description (0:00, 0:24,
1:09, 1:46, 2:35, 3:12, 3:53, 4:17); `apply_chapters.py --only 6d9aPMu2Kuc`: 0 of 0 (as EP4-EP11). TheOneApp **PR #328**
(https://github.com/shirtpapasg/TheOneApp/pull/328), branch `p5-12-water-cycle-explained` STACKED on #327 (`p5-11-evaporation-explained`, its
history untouched): spelling list 12 (4c43a9a) and the new no. 12 entry between no. 11 and no. 16 (23bcdee); npm test 654: 651 pass, 208 / 642 /
645 fail (as on #323-#327): OPEN, not merged here (merged after #327, on 10 Dec). The shared checkout left clean, detached at 1dc5ebe as found. The
final mp4 stays in RAM: `/dev/shm/p5ep12ex/p5ep12_ex.mp4`.
