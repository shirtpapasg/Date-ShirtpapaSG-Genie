# P5 EP11 "Evaporation: Temperature, Surface Area, Wind | Where Did the Water in the Laundry Go? | P5 EP11": the NEW TheOneApp, Explained episode for P5 EP11. STATE (3 Dec 2026)
Built line for line from the vault script `Plans/videos/P5-new/p5_ep11_explained_script.md` (v6) on the template `../p5ep10ex/` (copied; never
edited p4ep* or other p5ep*). The teacher (30 Nov): "i need a full replacement of all the primary 5 and 6 videos"; (1 Dec) "all the primary 5
videos will be put scheduled. One day upload 1 video from episode 3 onwards". Built with the three 1 Dec rules (the 10 % countdown music, the
card readers, three MY NOTES statements) and the 3 Dec rule (a buddy never speaks without a moving mouth). **Status: see "Result" at the end.**
There is NO old P5 video on this topic: a new upload, a new app slot 11 (no `was`, nothing to fold); no old video is touched.
Shared files used, not changed: `../transitions.js` (style **"bubble"**, Bubble Pop: the script names none, the theme map's style for the water
cycle, P5 EP9-14), `../subscribe_end.js`, `../qa/*` (incl. the mouth rule in `qa/shot_rules.py`), `../kit/*`. Shared file changed (backward
compatible): `../thumb_p4ex.js` (a new `p5ep11ex` entry only).
The places and props: new code art in `p5e11art.js` (see its header; every name ends in 511): the P4 EP2 HDB corridor (`cor02`) reused as the
cold-open set; `stool511` + `towelTower511` (Basil's wet towel rolled tight and stood on its end on a stool, dripping, a little puddle),
`towelHung511` (the same towel spread flat over a pole; wet, flapping), `poleRack511` + `shirt511` (laundry poles with wet school shirts),
`shirtClose511` (the shirt's weave: the wet patch shrinks at its edges), `plate511` / `glass511` / `jugPour511` (the pick: the same 50 ML into a
wide plate and a tall glass), `dish511` (a shallow dish, its top surface lit: AT THE EXPOSED SURFACE), `field511` / `puddle511` / `leafBoat511`
(the ride: a sunny, breezy school field, a puddle that shrinks at its edges, a leaf boat), `towelRig511` (a paper towel on a wire frame on P4
EP10's electronic balance `ebalE10`), `lamp511`, `fan511`, `cardPic511` (the three cards), Momo's easel `easelM511` (three statements, line 2
wrong). Water vapour is never drawn: P5 EP10's dashed outline (`vapourZone510`) only, always labelled CANNOT BE SEEN.

## THE COLD OPEN AND THE PAYOFF (how P5 EP11 builds them)
- **The buddies are pet-sized** on the HDB corridor floor by day; school shirts on the laundry poles behind.
- **Basil's action:** frame 0: Basil (his talking painting) by his wet towel rolled into a tall tower on a stool, dripping (DRIP!), WHERE DID
  THE WATER IN / THE LAUNDRY GO? in frame 0 (shot 1, INS): "A tall towel tower. Tall things dry faster. Obviously." with his mouth moving.
- Momo and Pip have come in by a cut (shot 2 WIDE, already standing there): Momo "Basil, what are you doing?"; Pip close-up with a "?" ("Um...
  rolled or spread out, it's the same water. Same time?"); Momo close-up with a VERY WET chip ("Hmm. It still looks very wet."); Heart's
  welcome on the corridor wide.
- **The payoff:** a short WIDE (back on the corridor: the towel now spread flat over the pole in the breeze, FLAP!), then the MEDIUM: Basil by
  the dry spread towel, DRY BY LUNCH!: "So THAT's how! Spread out in the breeze, and it's dry by lunch!". The payoff prop is shown once.
- **The spot the mistake is a different misconception** (cold open: tall things dry faster; Momo's notes: water can only evaporate when it
  boils). Basil (the cold-open buddy) picks his wrong idea (card 1, the tall glass); Pip picks 2 (both at the same time, his cold-open
  thought); Momo 3 (right: "The water's all spread out!"). Score YOU +1 and Momo +1 for card 3.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged from EP6-EP10): in the lock-in ring (ring0 41.60 -> bell 47.60 s) and the
  arms-crossed ring (ring0s 211.44 -> bells 216.44 s) the beds go to x0.1 (a 0.2 s fade ending as the ring starts), the ticks and the bell /
  LOCKED IN! stay at full level, the music fades back (0.3 s) after the bell. Measured (`qa/ring_music.txt`): ring 1 music bus -43.3 dB (-23.3 dB
  at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB (21.3 dB above the music); ring 2 music -43.4 dB (-23.4 dB at full: x0.10), ticks +
  bell -21.4 dB (22.0 dB above). Music present throughout (`qa/mix_check.txt`: 0 NaN samples; quietest second of the mix -31.8 dB, none below -40). Every sound cue that takes a value has one
  (`cues_p1.json` checked: the new glow, flap, whirr and pour cues were first written without one and song.js stopped on "bad note name:
  undefined"; each now has its value; only coin and sadtrombone take none).
- **Card readers = the buddy who learnt it** (the script has Pip read all four; re-assigned to fit, each justified): card 1 ("When there is
  wind, the rate of evaporation is higher.") **Pip** (he thought the same water dries in the same time whatever happens; in the ride he
  discovers the puddle's edge moving in, "Um... the puddle's edge is moving in!", and the gust makes it faster just before the card); card 2
  ("When the surrounding temperature is higher, the rate of evaporation of water is higher.") **Pip** (the same wrong idea, "the same water, so
  the same time"; the lamp test just before shows the warmer towel losing nearly twice as much); card 3 ("Temperature, exposed surface area and
  wind are factors that affect the rate of evaporation of water.") **Basil** (he sums up what he has just found, "Warmer, wider, windier: a
  higher rate of evaporation!", right before the card); card 4 ("When the exposed surface area is larger, the rate of evaporation of water is
  higher.") **Basil** (he had it wrong, "Tall things dry faster. Obviously.", and says just before: "Tall doesn't mean fast. Noted."). Each card
  has its reader's own "Say it with me!" in his disc (m1s, m2s Pip; m3s, m4s Basil). Never Heart.
- **MY NOTES with three statements**, one wrong, this time on **line 2** (EP8 line 3, EP9 line 2, EP10 line 1): 1 "When there is wind, water
  evaporates faster." (correct), 2 "Water can only evaporate when it boils." (the mistake: "only" and "when it boils." struck in red, the green
  rewrite "can evaporate at any temperature." under it; Heart: "The laundry never boiled, and it dried! Water evaporates at any temperature."),
  3 "When the surrounding temperature is higher, water evaporates faster." (correct; the third line, voiced as n102b). Momo reads all three;
  each line lights as she reads it; the ring card shows all three. Basil reads the cream MARK SENTENCE strip (2.11 first half, word for word:
  "Evaporation of water takes place at the exposed surface area of the water and at any temperature.").
- **A buddy never speaks without a moving mouth (teacher, 3 Dec):** no keepPose on any speaking buddy (keepPose only on Momo's silent worried /
  shy shots in the spot the mistake, never while she speaks); no held props (the towel, shirts, plate, glass, jug, lamp and fan stand on
  their own); "Now you know!" in the talking paintings, the cheer after it; `qa/shot_rules.py` "(+) a buddy never speaks without a moving
  mouth": ok, every buddy line shows the talking painting (1171 speaking samples on the census; on the video too).

## Other build decisions
- The cold open's Pip and Momo lines are filmed as two separate close-ups (Pip: a "?" badge; Momo: the VERY WET chip), each on its own ground;
  no buddy speaks off screen.
- The ZOOM IN! keeps one idea per shot, each on its own ground: the shirt's wet patch shrinking (LIQUID WATER -> WATER VAPOUR), the shirt on the
  pole with a dashed outline beside it (WATER VAPOUR (CANNOT BE SEEN), SEEMS TO DISAPPEAR), Basil "It's in the air!" (IN THE AIR), the dish with
  its top surface lit and three thermometers (AT ANY TEMPERATURE, AT THE EXPOSED SURFACE), and P5 EP9's boiling beaker red-traced all through
  (BOILING IS DIFFERENT, ONLY AT 100 °C, ALL THROUGH THE WATER, the ASK AN ADULT badge).
- The ride: "gains heat from the warm surroundings" drawn as wiggly heat arrows from the sun-warmed air into the puddle's surface (GAINS HEAT,
  FROM THE WARM SURROUNDINGS, EVAPORATES); no "energy", no particles, no molecules anywhere.
- The side by side is bench 2.4's numbers exactly (lamp 6.5 g vs 3.5 g, flat 6.0 g vs folded 3.0 g, fan 7.5 g vs 3.5 g, 10 minutes), each on its
  own pair of balances: the balance reads "--" until its result appears; the lamp is visibly further from the second towel.
- The shelf is EXACTLY the P5 comb 11 and pops in the order first said: EVAPORATION (z102), TEMPERATURE and SURFACE (z104, "at any temperature,
  at the exposed surface"), WIND (r105), EXPOSED SURFACE AREA (s105), RATE OF EVAPORATION (s107); `SHELF_HIDE.hook = 1` only; every pop holds
  2.0 s (SURFACE and EXPOSED SURFACE AREA 1.97 s) and lands before the next cut (KWLAND 71.13 / 85.83 / 87.86 before the 87.94 cut, 116.42,
  171.92 before 172.00, 182.62). The read-along is voiced in the script's order (evaporation, surface, temperature, rate of evaporation,
  exposed surface area, wind); each pill lights as its word is read.
- `make_voice.py` EXTRA: "windier", "puddle's" (the aligner lacked them). No line over 8 s (longest 6.24 s, h005).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `../kit/shot_check.js
. out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh` (60 fps) -> the checks; all of it
then the upload: `bash rebuild_and_upload.sh`. `voice/` and `out/` are links into /dev/shm/p5ep11ex/ (git-excluded).

## The visual review (before the render, and on the render)
Stills every 2 s before the render (`/dev/shm/p5ep11ex/st/` (deleted after the review), 157 stills from 0.5 s at 1920x1080, contact sheets `sheets/sheet_00..17`;
re-checks in `st2/`, `sheets2/`), then every 2 s from the final video (`v1/`, `vsheet_1..8`, 156 frames) and `cut_1..6`
(`../qa/stage_cut_sheet.py`: the last frame before and the first after every cut). Found and fixed before the render: shot_rules framing:
Basil off frame in the ride wide (moved to x 1700), SPLOSH! on the bottom edge (moved up to 1460,560), Basil's close-up s107 at the edge (1340 ->
1290); the dashed vapour outline and its chips reaching into the shelf (moved down and left); the boiling beaker cut at the bottom (raised); the
sun under the shelf (moved left); NEVER BOILED beside Pip's speech bubble (moved); the lamp "further away" not visibly further (lamps at x 330 /
1010, balances at 640 / 1640); the right-hand LOST chips inside the shelf (moved to x 1300); the RATE OF EVAPORATION pop near Basil's face
(moved); LARGER EXPOSED SURFACE AREA over the glass and DING! moved (both repositioned); the shelf over Pip's ear in the answer close-up
(restaged: Pip at 600, the plate and glass to his right); the towel tower under the shelf in Basil's close-up (smaller, lower); FLAP! inside
the shelf (moved); the first thumbnail showed a flat spread towel (it hinted the answer and read as a red board: restaged to the towel tower
and a wet shirt on the pole). On the video: shot_rules on the first render failed rule (ii) twice, both fixed and re-rendered: the YOU-hand MEDIUM (shot 10) and the lock-in card (shot 11) were both on the purple stage (only 35 % of the picture changed: shot 10 now on its own deep ocean-blue ground, 96 % change); card 4 (shot 58) started at card4 + 0.05 = 257.65 s, exactly on a 60 fps frame boundary, so the picture changed one frame after the cut the census declares (2 %: now card4 + 0.06). On the second render: nothing further (the two identical frames around the SHRINK! and the POP! back are the Bubble Pop's own start and end, as every episode; shot_rules on the video passes). The stills folder `st/` was deleted after the review to free RAM; its sheets are kept.

## THE PRE-UPLOAD CHECKLIST
Evidence: RAM `/dev/shm/p5ep11ex/` (`st/` stills every 2 s before the render, sheets `sheets/`, `sheets2/`; `v1/` + `vsheet_*` every 2 s
from the final video; `cut_*` two frames per cut), `qa/` (every check's output), the ffprobe line. Copied from the vault's
`Reference/Explained-Checklist.md` (19 items) and filled before the upload. All 19 PASS.
1. **Cold open: PASS.** 0:00 the HDB corridor: Basil by his wet towel rolled into a tall tower on a stool, dripping, WHERE DID THE WATER IN / THE
   LAUNDRY GO? and DRIP! in frame 0 (shot 1); "A tall towel tower. Tall things dry faster. Obviously."; Momo "Basil, what are you doing?"; Pip
   "Um... rolled or spread out, it's the same water. Same time?"; Momo "Hmm. It still looks very wet."; Heart (16.8 s) "Hello, I'm Heart!
   Hmm... where does the water in wet laundry go? Let's investigate!"; his mistake leads to the pick (he picks 1, the tall glass).
2. **The pick: PASS.** The same water poured into a wide plate and a tall glass (50 ML each) on the same table; three numbered cards with
   pictures (1 THE TALL GLASS, 2 BOTH AT THE SAME TIME, 3 THE WIDE PLATE), the ring (6 s + bell), LOCKED IN!, the four-face score bar; the
   buddies reveal after the viewer with a reason each (Basil 1 "Tall things dry faster. Obviously.", Pip 2 "the same water, so the same time?",
   Momo 3 "The water's all spread out!"); the wrong idea rotates (EP10 Momo's, here Basil's from his own cold open).
3. **ZOOM IN! (move 1): PASS.** The dive from the corridor wide onto the wet shirt; one idea at a time, each on its own ground, lit /
   red-traced / labelled: the wet patch shrinking, LIQUID WATER -> WATER VAPOUR (EVAPORATION pops); the dashed outline: WATER VAPOUR (CANNOT BE
   SEEN), SEEMS TO DISAPPEAR; Basil IN THE AIR; the dish's top surface lit: AT ANY TEMPERATURE, AT THE EXPOSED SURFACE (three thermometers;
   TEMPERATURE and SURFACE pop); the boiling beaker: BOILING IS DIFFERENT, ONLY AT 100 °C, ALL THROUGH THE WATER (red-traced).
4. **The ride (move 2): PASS.** Bubble Pop shrink onto a leaf boat on a puddle on the school field and POP! back (`TRS = "bubble"`, the water
   cycle; the script names none); SPLOSH!, SUNNY; heat arrows from the warm surroundings into the surface, GAINS HEAT, EVAPORATES (a dashed
   outline rising); THE EDGE MOVES IN (Pip); the gust (WHOOSH!), EVEN FASTER (WIND pops); card 1; aground (BUMP!, "Abandon ship!"); NEVER
   BOILED; shot_rules moves 2; camera_motion_check RESULT: PASS (69 still shots, largest travel 61 px, 0 moving shots).
5. **Side by side: PASS.** A FAIR TEST: TWO WET PAPER TOWELS, SAME SIZE AND TYPE (both red-traced), the three variable rows, ONE VARIABLE AT A
   TIME; near a lamp 6.5 g vs FURTHER AWAY 3.5 g (10 MIN, ASK AN ADULT), card 2; spread flat 6.0 g vs folded 3.0 g, Momo "Spread out, a larger
   exposed surface area!" (EXPOSED SURFACE AREA pops); fan 7.5 g vs no fan 3.5 g (WHIRR!); Basil "Warmer, wider, windier: a higher rate of
   evaporation!" (WARMER / WIDER / WINDIER; RATE OF EVAPORATION pops); card 3. Each shot on its own ground.
6. **Spot the mistake: PASS.** Momo's MY NOTES easel with THREE statements, one wrong, on line 2 this time (EP8 line 3, EP9 line 2, EP10 line 1):
   "Water can only evaporate when it boils." (a different misconception from the cold open's "tall things dry faster"); "Spot the mistake?
   Cross your arms!" and the ring (5 s + bell, music at 10 %); red strike through "only" and "when it boils.", the green "can evaporate at any
   temperature." (Heart says why); Momo worried in the ring and shy through the fix (her talking painting only while she says "Oops. Any
   temperature, not only when it boils."), the strip (Basil reads 2.11) and the score; YOU +1, the buddies nothing (SCORE4 [1, 0, 0, 0]).
7. **The answer and the score: PASS.** Card 3 THE ANSWER ("Number three: the wide plate!"); the time-lapse: the plate dry first (DING!,
   LARGER EXPOSED SURFACE AREA, DRY!) while the glass is still nearly full; YOU +1, Momo +1 (2 : 0 : 1 : 0); Pip "Um... the same amount of
   water, but not the same time."; Basil "Tall doesn't mean fast. Noted."
8. **Say it with me: PASS.** Four P3 Mark Sentence cards, one sentence each (definition 2.12 and the three sentences of 2.13 word for word),
   "1 of 4" ... "4 of 4", footer "Primary 5 Science · Cycles · Water: evaporation", each with its reader's own "Say it with me!", read by the
   buddy who learnt it (Pip, Pip, Basil, Basil: see "The 1 Dec and 3 Dec rules"; never Heart); each alone right after its beat (1:59 in the
   ride after the gust, 2:34 after the lamp test, 3:03 after the side by side, 4:18 after the answer); never two back to back.
9. **The key-word shelf: PASS.** Top right under the score pill; exactly the new comb 11 (EVAPORATION, SURFACE, TEMPERATURE, RATE OF
   EVAPORATION, EXPOSED SURFACE AREA, WIND), popping in the order first said, each with the "term" chime, each holds about 2.0 s and lands
   before the next cut (KWLAND); no pop over a face; chips, panels and labels kept out of the pills' corner (down to about y 505 for six words).
10. **The close: PASS.** The payoff (4:28: a short wide, the towel spread over the pole in the breeze, FLAP!; then the medium: "So THAT's how!
   Spread out in the breeze, and it's dry by lunch!"); "Tell someone at home!"; the read-along (six, each pill lit as it is read); "Now you
   know!" held about 2 s (303.2-305.2 s; the trio say it in their talking paintings, then cheer) before the like and subscribe beat for
   grown-ups.
11. **Thumbnail: PASS.** Pip (his plain surprised painting, no items) big at the left; a saturated HOT-PINK burst; WHERE DID / IT GO? (a
   question, never the answer); the wet towel tower dripping on its stool and a wet shirt on a pole, and a big ?; chip P5; right way up. The
   video before it in both playlists (OJNYv3QQJJ0, P5 EP10) is Basil on mint green: buddy and colour differ. `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; stills and sheets: Momo plain, Pip without goggles, Basil plain, only the teacher's paintings (shot_rules:
   no code-drawn hat; all 1598 Basil draws from basil_*); nobody holds a prop; no broken or cut-off parts on any buddy shot (shot_rules 0
   crops, after the three framing fixes). **A buddy never speaks without a moving mouth (3 Dec): PASS**, shot_rules "every buddy line shows
   the talking painting (1171 speaking samples)" on the census and on the video.
13. **Shots and timing: PASS.** shot_rules ALL RULES PASS on the census and on the video (69 shots, 0 cuts inside lines, 0 cropped faces /
   bubbles / sound-words, longest shot 8.84 s, 2 moves, nothing frozen); every line under 8 s (longest 6.24 s, h005); hold_check longest 8.75 s (185.00-193.75, card 3), 0 over 10 s;
   face_cover_scan "no face covered"; sound-words in the air, off faces, inside the frame; consecutive shots of the same subject on different grounds.
14. **The file: PASS.** ffprobe `1920,1080,60/1,18755` (312.58 s); -16.1 LUFS, true peak -3.8 dBTP (ebur128 peak=true), 0 decode errors (`qa/finish.txt`); music under the whole episode (`qa/mix_check.txt`:
   0 NaN samples; quietest second of the mix -31.8 dB, none below -40). **Countdown music at 10 % (teacher, 1 Dec):** ring 1 (41.60-47.60 s) music bus -43.3 dB vs -23.3 dB at full level (x0.10), ticks +
   bell -22.0 dB; ring 2 (211.44-216.44 s) music -43.4 dB vs -23.4 dB (x0.10), ticks + bell -21.4 dB (`qa/ring_music.txt`); fades 0.2 s down /
   0.3 s up after the bell; never silent.
15. **Science: PASS.** Liquid water evaporates into water vapour, which cannot be seen (never drawn: a dashed outline only), so the water seems
   to disappear but is in the air; evaporation happens at any temperature, at the exposed surface of the water; boiling happens only at the
   boiling point (100 °C), all through the water; the water at the surface gains heat from the warm surroundings and evaporates; a higher
   temperature, a larger exposed surface area and wind each raise the rate of evaporation (bench 2.4's numbers); a fair test changes one
   variable and keeps the others constant; P5 vocabulary: "gains heat from", no particles, no molecules, no "energy"; 2.11, 2.12 and 2.13 word
   for word on the strip and the cards.
16. **Spelling list: PASS.** Six words, all real key words (temperature: P4 no. 18's pair; evaporation, surface, rate of evaporation, exposed
   surface area, wind: new_pairs.json, P5 EP11); `add_spell_clips.py --dry-run`: "6 pairs, 12 lines: 12 already have Heart's clip, 0 to
   record"; no sentence holds another form of its word (tests/spell-complete: see 19).
17. **Title: PASS.** "Evaporation: Temperature, Surface Area, Wind | Where Did the Water in the Laundry Go? | P5 EP11" (95 characters).
18. **Upload: PASS (as configured).** A new upload (no old video on this topic: no replaces / retire_old), Made for Kids; SCHEDULED (teacher,
   1 Dec): `publishAt` 2026-12-09T01:30:00Z, private until then; no EP11 copy on the channel (read-only: the newest 50 uploads and both
   playlists, `qa/playlists_read.txt`); the playlists read 3 Dec: PLNNQRWTNOoB8 (18 items, OJNYv3QQJJ0 last at 17) and PLPfEuT7l4KjI (129 items,
   OJNYv3QQJJ0 last at 128); 'after' OJNYv3QQJJ0 in both; `--check` (`qa/upload_check.txt`): "private until 2026-12-09T01:30:00Z", "would insert at position 18 (after OJNYv3QQJJ0 before the end)" in PLNNQRWTNOoB8 and "at position 129" in PLPfEuT7l4KjI; chapters in the description (8, each
   at least 10 s), the grown-ups line after the first paragraph.
19. **App: PASS (the entry is written after the upload, with the new id).** TheOneApp branch `p5-11-evaporation-explained`, STACKED on EP10's
   `p5-10-condensation-explained` (PR #326): spelling list 11 = the six key words (commit 77e260a; npm test then: only test 526 "every comb
   belongs to an episode in videos.js" beyond the known three, as the entry comes after the upload); after the upload, a NEW `no: 11` entry
   between no. 10 and no. 16 (no `was`, nothing to fold); npm test, the PR and its number are recorded under "Result" (the PR is opened after the upload, never merged here; merged after #326, on 9 Dec); the website never deployed.

## Result
5:13 (312.58 s, 1920x1080, **60 fps**, 18755 frames), 69 staged shots, 2 camera moves. Uploaded as **yA9IZriBTsM** (https://youtu.be/yA9IZriBTsM),
**SCHEDULED**: read back after the upload (`qa/readback.txt`): privacyStatus private, publishAt **2026-12-09T01:30:00Z** (public then; EP10 goes
public 2026-12-08T01:30Z), madeForKids true; the buddy thumbnail (Pip, hot pink, WHERE DID IT GO?, chip P5). Playlists (`--check` first, then
read back): PLNNQRWTNOoB8 "TheOneApp, Explained · Primary 5" at position **18** and PLPfEuT7l4KjI "TheOneApp, Explained" at position **129**
(0-based), both right after the new P5 EP10 OJNYv3QQJJ0 (17 / 128), at the end; no other video moved. Chapters in the description (0:00, 0:24,
1:04, 1:35, 2:17, 3:14, 3:57, 4:28); `apply_chapters.py --only yA9IZriBTsM`: 0 of 0 (as EP4-EP10). TheOneApp **PR #327**
(https://github.com/shirtpapasg/TheOneApp/pull/327), branch `p5-11-evaporation-explained` STACKED on #326 (`p5-10-condensation-explained`, its
history untouched): spelling list 11 (77e260a) and the new no. 11 entry between no. 10 and no. 16 (0d7bef7); npm test 654: 651 pass, 208 / 642 /
645 fail (as on #323-#326): OPEN, not merged here (merged after #326, on 9 Dec). The shared checkout left clean, detached at 1dc5ebe as found. The
final mp4 stays in RAM: `/dev/shm/p5ep11ex/p5ep11_ex.mp4`.
