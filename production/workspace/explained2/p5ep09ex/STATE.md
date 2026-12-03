# P5 EP9 "Melting, Freezing, Boiling: Melting Point, Boiling Point | Why Won't the Thermometer Budge? | P5 EP9": the NEW TheOneApp, Explained episode for P5 EP9. STATE (3 Dec 2026)
Built line for line from the vault script `Plans/videos/P5-new/p5_ep09_explained_script.md` (v3-v6) on the template `../p5ep08ex/` (copied;
never edited p4ep* or other p5ep*). The teacher (30 Nov): "i need a full replacement of all the primary 5 and 6 videos"; (1 Dec) "all the
primary 5 videos will be put scheduled. One day upload 1 video from episode 3 onwards". Built with the three 1 Dec rules (the 10 % countdown
music, the card readers, three MY NOTES statements) and the 3 Dec rule (a buddy never speaks without a moving mouth). **Status: see "Result" at the end.**
The old P5 video on this topic, Lfl_1J8Wgjo "Why Does Ice Stay At 0 °C While It Melts?" (the old P5 no. 7, app slot 9 since PR #323), stays
live and public on YouTube and is never touched; only the app's no. 9 entry moves to the new video (`was: 'Lfl_1J8Wgjo'`).
Shared files used, not changed: `../transitions.js` (style **"bubble"**, Bubble Pop: the script names none, the theme map's style for the water
cycle, P5 EP9-14), `../subscribe_end.js`, `../qa/*` (incl. the mouth rule in `qa/shot_rules.py`), `../kit/*`. Shared file changed (backward
compatible): `../thumb_p4ex.js` (a new `p5ep09ex` entry only).
The places and props: the baked P4 void deck `vdv2` dressed for a birthday party, the classroom `BG.class56` (p5e06art.js), and new code art in
`p5e09art.js` (see its header; every name ends in 59): `partyDecor59` (bunting, a HAPPY BIRTHDAY banner, balloons), `jug59` (the glass party
jug, ice cubes floating) + `thermoIn59` / `qTag59` (P4 EP18's lab thermometer standing in it, its reading hidden by a "?" tag in the pick),
`heldCan59` (the can drawn inside Pip's TALKING painting's paws, so his mouth still moves; `o.dip` DUNK one second, ZIP out), `can59`, `cake59`,
`cups59`, `hourCard59` (ONE HOUR LATER), `stateIce59` / `stateGlass59` / `stateFlask59` (the empty-looking flask: water vapour is never drawn),
`iceRig59` (AB 2.1: crushed ice in a beaker on a tripod stand, the thermometer in a retort clamp, bulb in the ice, not touching the glass),
`graph59` (TEMPERATURE (°C) against TIME (MIN): below 0, up to 0, FLAT at 0, up to 100, FLAT at 100; only 0 and 100 numbered) as the ride's
track (`gPt59`), `freezer59` (a tray of water freezing from the edges, a thermometer at 0 °C), `boilRig59` (a beaker on wire gauze on a tripod
over a lab burner, low or high flame, a thermometer in a retort clamp, big bubbles all through the water), `goggles59` (lying on the bench: an
object, nobody wears them), `adultBadge59` (ASK AN ADULT), `boilClose59` (the clear gap above boiling water; the white mist higher up),
`cardPic59` (the three cards: the jug + a thermometer close at -5, 30 and 0 °C), Basil's easel `easelB59` (three statements, doodles per line).

## THE COLD OPEN AND THE PAYOFF (how P5 EP9 builds them)
- **The buddies are pet-sized:** at the party they stand ON the long party table among the cake, the cups and the jug (the void deck soft
  behind), so Pip's paws reach the jug.
- **Pip's action:** his plain TALKING painting right behind the jug of ice water, the can held in his paws (lib.js buddy0 `o.held`, drawn inside
  the painting), dipped into the water (the first dip already under way in frame 0) and whipped out, again on "dip"; WHY WON'T THE /
  THERMOMETER BUDGE?, DUNK! and the ONE HOUR LATER card from frame 0 (shot 1, INS); the thermometer's reading hidden by a "?" tag. His line plays
  with his mouth moving (no keepPose).
- Basil and Momo have come in by a cut (shot 2 WIDE, already standing on the table), Momo close-up (pointing, then her talking painting: "that
  water must be warm!", PHEW!), Basil close-up (thinking after his line), Heart's welcome wide (the trio wave).
- **The payoff:** a short WIDE (back at the party: Pip's can standing in the ice water, the thermometer red-traced at 0 °C, TICK... DING!, 0 °C),
  then the MEDIUM: Pip with his cold can (little cold drops on it, in his talking painting's paws) beside the jug at 0 °C: "So THAT's how! Zero
  degrees while the ice melts. A cold drink, and no freezing!".
- **The spot the mistake is a different misconception** (cold open: ice water is colder than zero; Basil's notes: ice LOSES heat and melts).
  Pip (the cold-open buddy) picks his wrong idea (card 1); Momo picks 2 (about 30 °C); Basil 3 (right).

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged from EP6-EP8): in the lock-in ring (ring0 39.55 -> bell 45.55 s) and the
  arms-crossed ring (ring0s 224.97 -> bells 229.97 s) the beds go to x0.1 (a 0.2 s fade ending as the ring starts), the ticks and the bell /
  LOCKED IN! stay at full level, the music fades back (0.3 s) after the bell. Measured (`qa/ring_music.txt`): ring 1 music bus -43.3 dB (-23.3 dB
  at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB (21.3 dB above the music); ring 2 music -43.6 dB (-23.6 dB at full: x0.10), ticks +
  bell -21.4 dB. Music present throughout (0 NaN samples; quietest second of the mix -33.2 dB, none below -40).
- **Card readers = the buddy who learnt it** (the script had Momo read all four): card 1 ("Ice gains heat and changes into water at 0 °C.")
  **Pip** (he had it wrong in the cold open, "ice water is colder than zero", and discovers it just before: "Um... stuck at zero, until the ice is
  gone!"); card 2 ("Water gains heat and changes into steam at 100 °C.") **Basil** (he asked in the ride, "Flat again! Is it broken?", and learnt
  that the water is boiling); card 3 ("This process is called boiling, where a change in state from liquid to gas occurs.") **Basil** (he
  discovers it in the side by side just before: "Sooner, but never hotter than one hundred."); card 4 ("This process is called melting, where a
  change in state from solid to liquid occurs.") **Momo** (she had it wrong, "about thirty", and says just before: "Thirty was way too warm.
  Noted, for my next drink."). Each says their own "Say it with me!" in their disc. Never Heart. The cards say "0 °C" / "100 °C"; the buddy says
  "zero degrees Celsius" / "one hundred degrees Celsius" (script opts `pron`; aligner words `degrees-celsius`, `one-hundred`, `vapour` added).
- **MY NOTES with three statements**, one wrong, this time on **line 2** (EP6 line 2, EP7 line 1, EP8 line 3): 1 "Water boils at 100 °C."
  (correct, the script's line 1), 2 "Ice loses heat and melts at 0 °C." (the mistake: "loses heat" struck in red, "Ice gains heat and melts at
  0 °C." written under it in green), 3 "Water loses heat and freezes at 0 °C." (correct, 2.7 / the episode's wording; the new third line, voiced as
  n102b); Basil reads all three; the ring card shows all three; each line lights as he reads it; doodles per line (a beaker with big bubbles; an
  ice cube by a thermometer whose heat lines cross-fade from OUT to IN after the fix; a tray of ice with lines pointing out). Pip reads the cream
  MARK SENTENCE strip (as the script).
- **A buddy never speaks without a moving mouth (teacher, 3 Dec):** no keepPose on any speaking buddy (keepPose only on Basil's silent shy /
  worried shots in the spot the mistake); held props only inside the talking painting (Pip's can); "Now you know!" said in the talking paintings,
  the cheer bursts after it; `qa/shot_rules.py` "(+) a buddy never speaks without a moving mouth": ok, every buddy line shows the talking painting
  (1129 speaking samples on the census; on the video too).

## Other build decisions
- The script's long ride lines are voiced as two lines each, so the picture can cut between them (no line over 8 s; longest line 6.82 s, z102):
  r105 / r105b ("Zero degrees Celsius. The ice is melting." / "It still gains heat, but its temperature stays the same."), r108 / r108b ("No! The
  water is boiling." / "Big bubbles form all through it, and the temperature stays the same."), s106 / s106b (the steam gap / the mist).
- The ride: the heating graph drawn true (rising below 0, flat at 0, rising, flat at 100) is the track; the cart's tilt is capped at 24° and the
  riders spaced wider on the steep slope (a face was covered at 40°). Beside the track: an ice block melting (heat lines in), the water warming on
  a burner, then boiling (big bubbles from the bottom).
- Steam and water vapour are never drawn: the flask looks empty (red-traced, CANNOT BE SEEN), the clear gap just above boiling water is red-traced
  (STEAM: CANNOT BE SEEN), the white mist higher up is labelled TINY WATER DROPLETS.
- Momo's "cup of iced water in her paw" (shot 54) stands on the table beside her (her talking painting has crossed paws; no held prop needed).
- The shelf is EXACTLY the P5 comb 9, in the order first said: WATER VAPOUR (z102), MELTING (z105) and MELTING POINT (z106) in the ZOOM IN!,
  BOILING (r108) in the ride (that shot keeps the shelf in), FREEZING (s102), BOILING POINT (s104) and STEAM (s106) in the side by side; the
  read-along in the script's order (water vapour, melting, melting point, freezing, boiling, steam, boiling point); every pop holds 2.0 s and lands
  before the next cut (KWLAND).
- °F is in the description only (the first-frame thermometer's reading is hidden by its "?" tag).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `../kit/shot_check.js
. out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh` (60 fps) -> the checks; all of it
then the upload: `bash rebuild_and_upload.sh`. `voice/` and `out/` are links into /dev/shm/p5ep09ex/ (git-excluded).

## The visual review (before the render, and on the render)
Stills every 2 s at offsets 0 and 1 s (two full passes, `/dev/shm/p5ep09ex/sh1`, `sh2`, contact sheets `v_*`, `x_*`) plus spot checks; then
`v1/` every 2 s from the first render and `cut/cutsheet_1..6` (two frames per cut). Found and fixed: the first frame's can hidden inside the
jug and the jug covering Pip (Pip on the table, the can held higher so it dips into the water, the jug smaller); the "?" tag drawn under the jug's
glass (now over it) and the ice cubes hiding the thermometer (cubes moved left); the hook words cut at the frame edge while slamming in; the
pick's thermometer close cropped and its "?" too small (a stem close with a big "?"); the card pictures cluttered (the jug + a thermometer close
per card); the "water vapour" chip under Momo's bubble; the ride wide's buddies covering TIME (MIN) and Basil cut at the frame edge (shot_rules);
Basil cut at the frame edge in his oops close-up (shot_rules), the corrected card too small; the graph labels too small in the reading-rises
shot; the big thermometer under the shelf in Pip's close-up; a face covered on the steep slope (face_cover_scan: tilt capped, riders spaced);
the side-by-side panels cropping the set-ups; the LOSES HEAT chip, the mist chips and the STEAM chip under the shelf; the FREEZING and BOILING
POINT pops over the heat lines and a beaker; the boiling close running off the frame top; the mist too high; the payoff's can drawn both in the
jug and in Pip's paws (now only in his paws in the medium); the answer jug's tiny reading (a thermometer close beside it); and, from the first
render's video check, a near-duplicate cut (only 29 % of the picture changed at 117.48 s, the cart MED -> the first slope, both blue grids): the
first slope now on a violet grid, the flat at 100 on plum, the cart started off the axis label. Re-rendered.

## THE PRE-UPLOAD CHECKLIST
Evidence: RAM `/dev/shm/p5ep09ex/` (`sh1/`, `sh2/` stills every 2 s before the render, offsets 0 and 1 s, sheets `v_*`, `x_*`, `w_*`; `v1/` +
`vsheet_1..5` every 2 s from the final video (162 frames); `cut/cutsheet_1..6` two frames per cut), `qa/` (every check's output), the ffprobe
line. Copied from the vault's `Reference/Explained-Checklist.md` (19 items) and filled before the upload. All 19 PASS.
1. **Cold open: PASS.** 0:00 a void deck birthday party (bunting, HAPPY BIRTHDAY!, balloons, a cake): Pip (his talking painting) on the party
   table right behind a glass jug of water with ice cubes still floating, a lab thermometer in it, its reading hidden by a "?" tag, ONE HOUR
   LATER; his can dipped into the ice water (DUNK!) and whipped out (ZIP!); WHY WON'T THE / THERMOMETER BUDGE? in frame 0 (shot 1); "Quick dip
   only! Ice water is colder than zero. My drink would freeze solid!"; Basil "Pip, what are you doing?"; Momo "Freeze? After an hour at a party,
   that water must be warm!"; Basil "Two buddies, two guesses. Hmm."; Heart (16.8 s) "Hello, I'm Heart! Hmm... why won't the thermometer budge?
   Let's investigate!"; his mistake leads to the pick (he picks 1, below 0 °C).
2. **The pick: PASS.** Three numbered cards with pictures (1 BELOW 0 °C, 2 ABOUT 30 °C, 3 0 °C), the ring (6 s + bell, 7.2 s scene), LOCKED IN!,
   the four-face score bar; the buddies reveal after the viewer with a reason each (Pip 1 "ice is colder than zero, I think?", Momo 2 "An hour at
   a warm party? Thirty!", Basil 3 "There is still ice in it. Obviously."); the wrong idea rotates (EP8 Pip's more-friends idea, here Pip's
   colder-than-zero idea from his own cold open; Momo's warm-party idea is the second wrong pick).
3. **ZOOM IN! (move 1): PASS.** The dive from the classroom bench onto the beaker of crushed ice; one idea at a time, each on its own ground, lit /
   red-traced / labelled: SOLID · LIQUID · GAS (the empty-looking flask red-traced, water vapour: CANNOT BE SEEN); AB 2.1 (tripod stand, retort
   clamp, bulb in the ice) with wiggly heat lines pointing IN, GAINS HEAT from the warmer surroundings; the thermometer close rising to 0 and
   staying while the graph draws flat at 0; the flat part red-traced, MELTING POINT OF ICE: 0 °C; Pip "stuck at zero" by a big thermometer at 0 °C.
4. **The ride (move 2): PASS.** Bubble Pop shrink into a little cart on the heating graph's line and POP! back (`TRS = "bubble"`: the water
   cycle, P5 EP9-14; the script names none); uphill (the ice gains heat), flat at 0 (MELTING; it still gains heat, the temperature stays the
   same), uphill to 100, flat again (CLUNK!; Basil "Is it broken?"), BOILING (big bubbles all through it, the temperature stays the same);
   shot_rules moves 2; camera_motion_check RESULT: PASS (72 still shots, largest travel 60 px).
5. **Side by side: PASS.** ICE GAINS HEAT (lines in) | WATER LOSES HEAT (lines out), both at 0 °C; the freezer close, ice forming, lines out,
   the thermometer red-traced at 0 °C, FREEZING; LOW FLAME · 10 MIN | HIGH FLAME · 5 MIN (bench 2.2), goggles on the bench, ASK AN ADULT, both
   thermometers red-traced at 100 °C, BOILING POINT: 100 °C; the boiling beaker close: the clear gap just above the water red-traced, STEAM:
   CANNOT BE SEEN; the white mist higher up: TINY WATER DROPLETS.
6. **Spot the mistake: PASS.** Basil's MY NOTES easel with THREE statements, one wrong, on line 2 this time (EP6 line 2, EP7 line 1, EP8 line 3):
   "Ice loses heat and melts at 0 °C." (a different misconception from the cold open's "colder than zero"); "Spot the mistake? Cross your arms!"
   and the ring (5 s + bell, music at 10 %); red strike through "loses heat", the green "Ice gains heat and melts at 0 °C." (Heart: "Melting
   needs heat! Ice gains heat from the warmer surroundings, and melts."); the line-2 doodle's heat lines cross-fade from OUT to IN; Basil worried
   in the ring and shy (oops) through the fix (his talking painting only while he says "Oops. Gains heat. Not loses.": the 3 Dec mouth rule), his
   close-up, the strip (Pip reads it) and the score; YOU +1, the buddies nothing (SCORE4 [1, 0, 0, 0]).
7. **The answer and the score: PASS.** Card 3 THE ANSWER ("Number three: zero degrees Celsius!"); the party jug with a thermometer close
   red-traced at 0 °C, ICE STILL MELTING: 0 °C; YOU +1, Basil +1 (2 : 0 : 0 : 1); Momo: "Thirty was way too warm. Noted, for my next drink."
8. **Say it with me: PASS.** Four P3 Mark Sentence cards, one sentence each (definitions 2.2 and 2.5, word for word, "0 °C" / "100 °C" on the
   card), "1 of 4" ... "4 of 4", each with its reader's own "Say it with me!", read by the buddy who learnt it (Pip, Basil, Basil, Momo: see
   "The 1 Dec and 3 Dec rules"; never Heart); each alone right after its beat (1:38 after the ZOOM IN!, 2:33 after the ride, 3:18 after the side by
   side, 4:26 after the answer); never two back to back (cut sheets).
9. **The key-word shelf: PASS.** Top right under the score pill; exactly the new comb 9 (WATER VAPOUR, MELTING, MELTING POINT, FREEZING,
   BOILING, STEAM, BOILING POINT), popping in the order first said (WATER VAPOUR z102, MELTING z105, MELTING POINT z106, BOILING r108, FREEZING
   s102, BOILING POINT s104, STEAM s106), each with the "term" chime, each holds 2.0 s and lands before the next cut (KWLAND all 2.0); the ride
   shot with the BOILING pop keeps the shelf in; chips, thermometers and labels kept out of the pills' corner.
10. **The close: PASS.** The payoff (4:36: a short wide, the can standing in the ice water, TICK... DING!, 0 °C; then the medium: "So THAT's how!
   Zero degrees while the ice melts. A cold drink, and no freezing!"); "Tell someone at home!"; the read-along (seven, lit in Heart's order);
   "Now you know!" held about 2 s (314.6-317.1 s; the trio say it in their talking paintings, then cheer) before the like and subscribe beat for
   grown-ups (`../subscribe_end.js`).
11. **Thumbnail: PASS.** Momo (her plain orange painting, momo_v2_surprised, no items) big at the left, surprised; a saturated ICY-BLUE burst;
   WON'T IT BUDGE? (a question, never the answer; not "STUCK AT ZERO?", which would hint the answer 0 °C); the party jug with floating ice cubes
   and the lab thermometer, its reading hidden by a "?" tag, and a big ?; chip P5; right way up. The video before it in both playlists
   (UtFHjl2RB_k, P5 EP8) is Pip on coral red: buddy and colour differ. `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; stills and sheets: Momo plain, Pip without goggles, Basil plain, only the teacher's paintings (shot_rules:
   no code-drawn hat; all 1815 Basil draws from basil_*); the goggles in the side by side lie on the bench (an object, nobody wears them); no
   broken or cut-off parts on any buddy shot (shot_rules 0 crops). **A buddy never speaks without a moving mouth (3 Dec): PASS**, shot_rules
   "every buddy line shows the talking painting (1129 speaking samples)" on the census and on the video; stills of every buddy line that was in
   a pose looked at (Pip's cold open with the can in his talking painting's paws, Momo's and Basil's pick close-ups, Basil's "Oops", Momo's
   "Noted", Pip's payoff with the cold can, "Now you know!").
13. **Shots and timing: PASS.** shot_rules ALL RULES PASS on the census and on the video (0 cuts inside lines, 0 cropped faces / bubbles /
   sound-words, longest shot 8.68 s, no near-duplicate cut (the first render's 117.48 s cut fixed), nothing frozen); every line under 8 s (longest
   6.82 s, z102); hold_check longest 8.50 s, 0 over 10 s; face_cover_scan no face covered; sound-words in the air, off faces, inside the frame.
14. **The file: PASS.** ffprobe `1920,1080,60/1,19435` (323.92 s); -15.9 LUFS, true peak -3.7 dBTP, 0 decode errors; music under the whole
   episode (0 NaN, quietest second -33.2 dB, none below -40). **Countdown music at 10 % (teacher, 1 Dec):** ring 1 (39.55-45.55 s) music bus
   -43.3 dB vs -23.3 dB at full level (x0.10), ticks + bell -22.0 dB; ring 2 (224.97-229.97 s) music -43.6 dB vs -23.6 dB (x0.10), ticks + bell
   -21.4 dB; fades 0.2 s down / 0.3 s up after the bell; never silent.
15. **Science: PASS.** Water in three interchangeable states, solid (ice), liquid (water), gas (water vapour, never drawn: an empty-looking flask);
   ice gains heat from the warmer surroundings (lines IN) and melts; the reading rises to 0 °C and stays at 0 °C (the melting point) while the ice
   melts, heat still gained; water loses heat to the freezer (lines OUT in all directions) and freezes at 0 °C (the freezing point); water gains
   heat and boils at 100 °C (the boiling point), big bubbles all through it, the temperature stays at 100 °C; a high flame reaches 100 °C sooner
   (5 min vs 10 min, bench 2.2), never hotter; steam cannot be seen (a clear gap), the white mist is tiny water droplets; every thermometer upright,
   readable, true to the words (red liquid, bulb in the water, not touching the glass); real apparatus (tripod, wire gauze, lab burner, retort
   stand), ASK AN ADULT; P5 vocabulary: "gains heat from / loses heat to", no particles, no molecules, no energy.
16. **Spelling list: PASS.** Seven words, all real key words (water vapour: no. 16's pair; melting, melting point, freezing: the old no. 7's;
   steam: the old P4 no. 22's; boiling, boiling point: new_pairs.json); `add_spell_clips.py --dry-run`: "7 pairs, 14 lines: 14 already have
   Heart's clip, 0 to record"; no sentence holds another form of its word (tests/spell-complete passes once the no. 9 entry carries the new
   title: see 19).
17. **Title: PASS.** "Melting, Freezing, Boiling: Melting Point, Boiling Point | Why Won't the Thermometer Budge? | P5 EP9" (100 characters).
18. **Upload: PASS (as configured).** A new upload (no replaces / retire_old: the old Lfl_1J8Wgjo stays live and public, untouched), Made for
   Kids; SCHEDULED (teacher, 1 Dec): `publishAt` 2026-12-07T01:30:00Z, private until then; no EP9 copy on the channel (read-only: the newest 50
   uploads and both playlists, `qa/playlists_read.txt`); the playlists read 3 Dec: PLNNQRWTNOoB8 (16 items, UtFHjl2RB_k last at 15) and
   PLPfEuT7l4KjI (127 items, UtFHjl2RB_k last at 126); 'after' UtFHjl2RB_k in both; `--check` (`qa/upload_check.txt`): "private until 2026-12-07T01:30:00Z", "would insert at position 16 (after UtFHjl2RB_k before the end)" and "at position 127"; chapters in the
   description (8, each at least 10 s), the grown-ups line after the first paragraph.
19. **App: PASS (the entry is written after the upload, with the new id).** TheOneApp branch `p5-9-melting-explained`, STACKED on EP8's
   `p5-8-competition-explained` (PR #324, itself on #323): comb 9 = the seven key words (commit 5c783cd, replaced in place); after the upload, the
   no. 9 entry (the old ice film Lfl_1J8Wgjo) EDITED IN PLACE (`no: 9`, new title / art / len / url / moments, `was: 'Lfl_1J8Wgjo'`, the old
   moment keys on the new moments); tests/p5-renumber.test.mjs updated to the new entry (never skipped); npm test must show only the three main
   failures; the saved-progress fold 7 -> 9 unchanged; the website never deployed; the PR is not merged here (merged after #324, on 7 Dec).

## Result
5:24 (323.92 s, 1920x1080, **60 fps**, 19435 frames), 73 staged shots, 2 camera moves. Uploaded as **nKrVO7WjC5k** (https://youtu.be/nKrVO7WjC5k),
**SCHEDULED**: read back after the upload (`qa/readback.txt`): privacyStatus private, publishAt **2026-12-07T01:30:00Z** (public then; EP8 goes
public 2026-12-06T01:30Z), madeForKids true; the buddy thumbnail (Momo, icy blue, WON'T IT BUDGE?, chip P5). Playlists (`--check` first, then
read back): PLNNQRWTNOoB8 "TheOneApp, Explained · Primary 5" at position **16** and PLPfEuT7l4KjI "TheOneApp, Explained" at position **127**
(0-based), both right after the new P5 EP8 UtFHjl2RB_k (15 / 126), at the end; no other video moved; the old Lfl_1J8Wgjo still public (7 / 118 in
the playlists, untouched). Chapters in the description (0:00, 0:24, 1:02, 1:47, 2:43, 3:28, 4:09, 4:37); `apply_chapters.py --only nKrVO7WjC5k`:
0 of 0 (as EP4-EP8). TheOneApp **PR #325** (https://github.com/shirtpapasg/TheOneApp/pull/325), branch `p5-9-melting-explained` STACKED on #324
(`p5-8-competition-explained`): comb 9 replaced in place (5c783cd), the no. 9 entry edited in place, `was: 'Lfl_1J8Wgjo'`, and the two tests
pinned to the old ice entry updated (d3f5a5c); npm test 654: 651 pass, 208 / 642 / 645 fail (as on #323 / #324): OPEN, not merged here (merged
after #324, on 7 Dec). The final mp4 stays in RAM: `/dev/shm/p5ep09ex/p5ep09_ex.mp4`.
