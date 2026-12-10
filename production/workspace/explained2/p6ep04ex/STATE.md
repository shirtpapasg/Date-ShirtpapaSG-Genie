# P6 EP4 "Starch and the Iodine Test: Blue-Black, Light | Can a Leaf Prove It Made Food? | P6 EP4": the NEW TheOneApp, Explained episode for P6 EP4. STATE (10 Dec 2026)
Built line for line from the vault script `Plans/videos/P6-new/p6_ep04_explained_script.md` (v6 format, 30 Nov) on the template `../p6ep03ex/`
(copied; never edited, nor any other p4ep* / p5ep* / p6ep* folder). The series rules come from `Plans/videos/P6-new/README.md` (titles end
"| P6 EPn"; the EP4 transition; the old->new P6 film table; the subscribe line; the buddy rotation). Built with the 1 Dec rules (countdown music
at 10 %, the card readers, three MY NOTES statements), the 3 Dec rules (a buddy never speaks without a moving mouth; every speech bubble starts
with a capital letter; every insert on its own ground), the 30 Nov app slot rule and the like-and-subscribe end (`../subscribe_end.js`).
**Status: built, checkpoint before the render; not rendered, not uploaded.**

One of six P6 episodes built side by side today (EP1-EP6; each in its own folder). There is **no old P6 film on this topic** (the twelve old
P6 films cover other topics; the old no. 2, now EP3, touched the bubbles and the iodine test in passing, and its keys for them move here). In
TheOneApp this is a **new entry, no. 4**, with **no `was`**. No old film is touched: no `replaces`, no `retire_old`, no visibility or playlist
change; nothing on YouTube changes.
Shared files used, not changed: `../transitions.js` (style **"flow"** = Flow Rush, tint **"water"**), `../subscribe_end.js`, `../qa/*`, `../kit/*`,
`../thumb_v2.js`. Shared file changed (append only): `../thumb_p4ex.js` (a new `p6ep04ex` entry, one Edit after the `p6ep05ex` entry; the parent
has since committed it in ccdbef9).
Outside the repo tree: `.git/info/exclude` got the p6ep04ex ignore lines (out, voice, `_art*`, `_shot.js`, audio, bg, spr, thumb_buddy.jpg,
`__pycache__`), as every episode folder has.
The places and props: new code art in `p6e04art.js` (every global name ends in 604; it is loaded in place of `p6e03art.js`, which is removed
from this folder): Pip's potted plant on the classroom windowsill (`plant604`: the leaf held out with its black paper strip, `band` 0..1, the
sun glow, `POT604`, `PIPS604`, `LEAFT604`), the leaf (`leaf604`: green, pale, banded), the dropper of iodine solution (`dropper604`: the brown
drop and its fall), the classroom cupboard in the dark and the clock that runs round twice (`dayClock604`: DAY 1, DAY 2), the lamp
(`lamp604`), the sugar chips and starch grains, the potato (a stem) and the sweet potatoes (a root) at the wet-market stall, the bottle and
tray, the stained slice (brown to blue-black), the inside of the half-covered leaf for the ride (`rideHalf604`: bright side with sugar and
starch, the covered side dim under the paper), the water-plant beaker with its bubbles and counter (`beakerPlant604`, `counter604`), the tested
leaf (`testLeaf604`: the ends blue-black, the middle brown, the red traces), Basil's easel (`easelB604`) and the card pictures (`cardPic604`). P6
words only: sugar, starch, iodine solution, blue-black, brown, oxygen, carbon dioxide, light. No logos anywhere.

## THE COLD OPEN AND THE PAYOFF
- **Pip's action:** frame 0: the classroom windowsill; Pip by his potted plant, the black paper strip clipped over the middle of a leaf (CLIP!),
  CAN A LEAF / PROVE IT MADE FOOD? in frame 0. Pip: "A sunhat for this leaf! Um... shade helps it make more food."; Momo: "Pip, what are you
  doing?"; Basil: "Shade? Leaves love light. I think." (his close-up, the sunny leaf in a round panel); Momo: "Ooh, will the whole leaf still
  make food?" (her close-up, the banded leaf); Heart (14.5 s): "Hello, I'm Heart! Hmm... can a leaf prove it made food? Let's investigate!".
- **The payoff:** the WIDE (4:11.1): the paper strip comes off the leaf (CLIP!) and the pot is turned so the leaf faces the sun, the leaf glowing;
  Momo and Basil watching from the floor; the MEDIUM: Pip at the sunlit plant: "So THAT's how! Leaves need light to make food. Off comes the
  sunhat!" (LEAVES NEED LIGHT). Pip holds nothing (noitems.js).
- **The spot the mistake is a different misconception** (cold open: shade helps a leaf make food; Basil's notes: the bubbles are carbon
  dioxide). Pip (the cold-open buddy) picks his wrong idea (card 1, the covered part); Momo 2 (the whole leaf); Basil 3 (right). Score: YOU +1
  at the spot (arms crossed; the buddies score nothing on a buddy's mistake), then YOU +1 and Basil +1 for card 3: YOU 2 : Basil 1.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged): measured (`out/song.log`): ring 1 (49.65-55.65 s) music bus -43.4 dB
  (would be -23.4 dB at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB; ring 2 (196.28-201.28 s) music bus -43.4 dB (x0.10), ticks + bell
  -21.4 dB. The mix: 293.74 s, -16.0 LUFS.
- **Card readers = the buddy who learnt it** (the 1 Dec rule). The script has two Mark Sentence cards; **Pip reads both** (FLAG 6): never
  Heart, never back to back (34 s apart), each with Pip's own "Say it with me!" (fixbub keeps each above the reader in the disc):
  - card 1 ("During photosynthesis, sugar is produced. / Excess sugar produced is converted to starch.", two breaths) **Pip** (1:20), straight
    after the sunlit leaf makes sugar and the chips join into starch grains in the ZOOM IN!;
  - card 2 ("The colour of iodine solution changes from brown to blue-black / in the presence of starch.", two breaths) **Pip** (1:54), straight
    after the drop on the potato slice turns blue-black.
  Two-breath cards light word by word across both lines (`withLine`: the two lines merged under a temporary key while drawing only).
- **MY NOTES with three statements**, one wrong, on **line 2** (Basil's easel; Basil hosts and reads all three): 1 "Iodine solution turns
  blue-black where there is starch." (correct), 2 "The bubbles from the water plant are carbon dioxide." (the mistake, the book's listed error:
  struck in red, the green rewrite "The bubbles from the water plant are oxygen."; the doodle's tag turns from CARBON DIOXIDE to OXYGEN; Heart:
  "Those bubbles are oxygen! The plant gives out oxygen in photosynthesis."), 3 "Plants store starch in their leaves, stems and roots." (correct;
  FLAG 7). Basil is worried through the ring (oops pose, keepPose only while he is not speaking) and speaks in his talking painting ("Hmm.
  Oxygen, not carbon dioxide. Noted."). Momo reads the cream MARK SENTENCE strip ("Plants use light, water and carbon dioxide to produce sugar
  and oxygen during photosynthesis.").
- **A buddy never speaks without a moving mouth:** no keepPose on any speaking buddy; `qa/shot_rules.py` "(+) a buddy never speaks without a
  moving mouth": ok (census).
- **Every speech bubble starts with a capital letter** (`lib.js` `say()`; checked on the stills).
- **Every insert on its own ground** (the dark cupboard, the lamp-lit leaf, the dropper on pale blue, the sugar leaf on pale green, the tubers,
  the stall, the bottle tray, the slice, the beakers on blue / dusk / green, the tested leaf on white and warm, the easel on a blurred classroom).

## Other build decisions
- The pick (the book's Let's Apply idea, new numbers and words): the plant in the classroom cupboard, in the dark, the clock twice round (DAY 1,
  DAY 2: IN THE DARK, NO STARCH); one leaf half covered with black paper under a bright lamp all day (BLACK PAPER, LIGHT ALL DAY); the paper off,
  a dropper of brown iodine solution over the leaf: "Which part turns blue-black?"; cards 1 THE COVERED PART, 2 THE WHOLE LEAF, 3 ONLY THE
  UNCOVERED PARTS (`cardPic604`: each card shows its leaf).
- The ZOOM IN! (move 1, into the upper sunlit leaf): sugar chips form (SUGAR pops) and join into starch grains (SUGAR -> STARCH), card 1, the
  potato (A STEM) and sweet potato (A ROOT), red-traced (STARCH STORES); Pip's close-up with sweet potatoes; the wet-market stall; Basil's close-up
  with the potato; the bottle of IODINE SOLUTION (BROWN) on a lab tray; a drop on a potato slice (DRIP!) turns BLUE-BLACK: STARCH!; card 2.
- The ride (Flow Rush, tint water, move 2): the trio on the floor in a row LEFT of the sill (Pip on the sill), framed wider (zoom 1.25) so no
  rider is cut by the frame edge; SHRINK! into the leaf at the paper's edge; inside: the bright side (LIGHT, SUGAR, STARCH STORED) and the covered
  side (NO LIGHT, NO SUGAR, NO STARCH: framed at 2.5x on the dark half only); Basil: "No light, no food. Noted."; the wave; POP! back. The kit puts
  the shrink's own WHOOSH! word at the spot farthest from the faces at the start (bottom right here), but the riders slide down the tube right
  under it, so a local wrapper (`moveSfx604` in `s2.js`) moves only that word to the top left over the whiteboard (face_cover_scan "no face
  covered"; no shared file changed).
- The side by side: two beakers of the same water plant, LAMP NEAR / LAMP FAR (SIDE BY SIDE: THE SAME WATER PLANT); the near one big (BLOOP-
  BLOOP!, LOTS OF BUBBLES, the counter running fast; OXYGEN pops); the far one (the longer distance red-traced, FEWER BUBBLES, LESS LIGHT:
  SLOWER); more carbon dioxide (MORE CARBON DIOXIDE: a CARBON DIOXIDE tag sinks into the lower water below the bubbles; MORE BUBBLES); Momo's
  close-up with the counter. The bubble counters sit under their chips, clear of the key-word shelf.
- The answer: card 3 THE ANSWER; the tested leaf: the two uncovered ends blue-black, red-traced (GOT LIGHT, MADE STARCH, BLUE-BLACK); the middle
  band close, red-traced (COVERED: NO LIGHT, NO STARCH, BROWN); the leaf on a lab tray on a table, the trio round it (PROOF!, FOOD MADE ONLY
  WHERE THERE WAS LIGHT); the score; Pip's close-up ("Um... no light, no starch. Got it.").
- The shelf is EXACTLY the P6 spelling comb no. 4 (SUGAR, STARCH, IODINE SOLUTION, BLUE-BLACK, OXYGEN) spelled the same, in the order **first
  said**: STARCH (l102, the dark cupboard), IODINE SOLUTION and BLUE-BLACK (l104, the dropper), SUGAR (z102), OXYGEN (s102) (FLAG 5). Pops never
  over a face and never in the shelf corner, each holding 2.0 s (bottom pops at y 920 so the NEW WORD tag is never cut); the read-along reads the
  same order.
- No line over 8 s (longest 6.20 s, n106; then h005 5.77 s, p101 5.56 s, y101 5.38 s).
- Global names carry 604 (no clash with other art on the page). Cuts within 2 ms of a frame boundary move 0.01 s later.

## P5 / P6 EP3 -> P6 EP4 changes (every series-level place in the copied files)
- Titles and names: `script.py`, `make_voice.py` (+ aligner words blue-black, sunhat, half-covered), `page.html`, `sound_cues.js`, `finish.sh`,
  `run_render.sh`, `rebuild_and_upload.sh` headers say P6 EP4; the output is `/dev/shm/p6ep04ex/p6ep04_ex.mp4` and `out/p6ep04_ex.srt` (was
  p6ep03); `page.html` loads `p6e04art.js` (was `p6e03art.js`, removed from this folder). `s1.js`, `s2.js`, `s3.js`, `sound_cues.js` rewritten for
  this episode (every sound name checked in `song.js`).
- The Mark Sentence footer: `MSFOOT = "Primary 6 Science · Energy · Photosynthesis: the starch test"`.
- The level on screen: a local **"P6 EP4" chip** under the logo (`LEVELCHIP` in `s3.js`, at 170,168) on the NOW YOU KNOW card and the like-and-
  subscribe end (the shared `subscribe_end.js` has no level badge; checked on a still). If a shared P6 badge is added, swap this local chip for it.
- `fixbub.py`: `KEEP_SCENE_SPOT` for this episode's two cards and Basil's notes (m1s, m2s, n102, n102b).
- `upload_ex.json`: key `explained-p6-ep04-iodine-test`; title "... | P6 EP4" (87 characters); the script's description and tags (P6 / PSLE /
  "primary 6 science photosynthesis"; "grade 5 science" as the script, NGSS 5-LS1-1), chapters re-timed from this build; **`publishAt:
  "SET_BY_PARENT"`**; playlists `PLLx5_NpB1UMI` ("TheOneApp, Explained · Primary 6") and `PLPfEuT7l4KjI` ("TheOneApp, Explained"), each **`after:
  "SET_BY_PARENT"`**; the "app" block (level P6, no 4, no `was`, moments in `app_moments.js`), not read by `explained_upload.py`.
- `rebuild_and_upload.sh`: the upload step runs only with `--upload`, and then STOPS while any `SET_BY_PARENT` is left in `upload_ex.json`.
- Thumbnail: `../thumb_p4ex.js` entry `p6ep04ex`, chip **P6**: Pip big and surprised on a lime-green burst, WHICH / PART?, a cream panel with the
  leaf under its black paper strip, the dropper of brown iodine solution and a big ? (`thumb_buddy.jpg` made and looked at; git-excluded).

## Chapters (in `upload_ex.json`; scene starts from `tl_p1.json`, rounded up)
0:00 What is Pip doing? · 0:22 The big question: pick 1, 2 or 3 · 1:11 ZOOM IN! Sugar, starch and the iodine test · 2:05 Ride into a
half-covered leaf · 2:35 Lamp near vs lamp far: count the bubbles · 2:59 Spot the mistake: Basil's notes · 3:43 The answer: only where the light
got in · 4:12 Pip's leaf in the sun, key words and Now you know! (every chapter at least 10 s).

## TheOneApp (data only, `app_moments.js`; nothing in /home/user/theoneapp touched)
videos.js P6: a **new entry no. 4** (art '🥔', 'The Iodine Test: Can a Leaf Prove It Made Food?'), len '4:54', **no `was`**, eight moments 1.5 s
before each line (0:20 pick, 1:12 sugar to starch, 1:45 the iodine test, 2:03 ride, 2:33 lamp near / far, 2:57 fix the notes, 3:41 the answer,
4:11 Pip's leaf), the script's keys. spell-words.js P6 comb no. 4: the five key words, verbatim from the script ('sugar', 'iodine solution',
'blue-black' NEED Heart spell clips; 'sugar' is the same pair as EP1).

## FLAGS for the teacher (the script's four, plus the build's)
1. **The leaf test is simplified:** in a real test a grown-up first softens the leaf in hot water and takes out its green colour, so the iodine
   colour can be seen. The video shows only the iodine step (a pale leaf is used in the pick and the answer, without saying why); the
   description says a grown-up handles iodine solution. Say if the steps should be named.
2. **"Kept in the dark for two days, so its leaves have no starch"** names the result, not why (the plant uses its starch for its life
   processes: respiration is EP5).
3. **"More carbon dioxide in the water"** follows bench 1.3B; how it is added (e.g. a little baking soda) is not shown.
4. **The transition** `flow` (Flow Rush, tint water) is a proposal: `../TRANSITIONS.md` has no P6 theme yet (README: Ch 1 `flow`, Ch 2 `zap`,
   Ch 3 `ray`, Ch 4-5 `warp`).
5. **The shelf / read-along order** is the order first said (STARCH, IODINE SOLUTION, BLUE-BLACK, SUGAR, OXYGEN), not the script's list order
   (SUGAR first): sugar is first said only in the ZOOM IN!, after the pick. The description and the app comb keep the script's order.
6. **Pip reads both Mark Sentence cards** (he learns both ideas in the ZOOM IN!; the 1 Dec rule). If the teacher wants each buddy to read one,
   card 2 could go to Momo or Basil (only the reader in the disc and the "Say it with me!" voice change).
7. **The third MY NOTES statement** ("Plants store starch in their leaves, stems and roots.") was written at build time to meet the three-
   statement rule; it follows the book (TB p. 10) and the ZOOM IN! (potato a stem, sweet potato a root). Check the wording.
8. Not science, but needed before the upload: `publishAt` and both playlists' `after` are `SET_BY_PARENT`; 'sugar', 'iodine solution' and
   'blue-black' need Heart spell clips for the app (`add_spell_clips.py`).

## Rebuild
`make_voice.py` (`/home/user/heart-tts/venv/bin/python`) -> `build_tl.py 1` -> `NODE_PATH=$(npm root -g) node dump_cues.js 1` -> `node song.js 1`
(about 4.6 GB of RAM: wait for free memory when other episodes mix) -> `node ../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `node
../kit/shot_check.js . out/shot_census.json .1` -> `python3 ../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `node
qa/face_cover_scan.js p6ep04ex 1 0-293.53` (from explained2) -> `./run_render.sh` (60 fps) -> the checks. `voice/` and `out/` are links into
/dev/shm/p6ep04ex/ (git-excluded), and so are the `audio`, `bg`, `spr` links. If /dev/shm is wiped, rebuild from `make_voice.py`.

## The checks at this checkpoint (no full render)
- `make_voice.py`: every line voiced and aligned ("not aligned: []"), 558 words (Heart 41 lines, Pip 12, Basil 8, Momo 6). `build_tl.py 1`:
  END 293.535 s = **4:53.5**.
- `dump_cues.js`: 165 sound events, no missing marks. `song.js`: mix 293.74 s, -16.0 LUFS; both rings at x0.10.
- `bubble_layout.js`: 38 bubble pages, all placed next to the speaker; `fixbub.py` OK.
- `shot_check.js`: 3066 samples, **66 shots**, 0 page errors. `shot_rules.py`: **ALL RULES PASS**: 0 cuts inside voiced lines, 0 cropped
  faces/hats/bubbles/sound-words, longest shot 9.13 s (the read-along card), 2 camera moves, every buddy line in its talking painting, every
  scene opening on its WIDE/INS/CARD (`out/rules_pre.txt`). (Close-up headroom notes are advisory, as in EP3.)
- `face_cover_scan.js` 0-293.53: **no face covered** (`out/fcs.txt`; the ride WIDE reframed, the cast order in it swapped so Momo is in
  front for the POP! burst, and the shrink's WHOOSH! moved, to get there).
- Still frames looked at (deleted after): frame 0, every cold-open shot, the welcome, the dark cupboard, the lamp leaf, the dropper, the three
  cards, the lock-in, the picks, the zoom move, sugar to starch, card 1, the tubers, the stall, the bottle, the slice, card 2, the ride (wide,
  shrink, the edge, bright side, dark side, wave, pop, back to size), the side by side (near, far, more carbon dioxide, Momo's close-up), the spot
  the mistake (easel, prompt, ring, strike and fix, Basil's close-up, the strip, the score), the answer (card 3, the ends, the middle, the
  proof, the score, Pip's close-up), the payoff WIDE and MEDIUM, home, the read-along, NOW YOU KNOW and the like-and-subscribe end with the P6
  EP4 chip. Fixed on the stills: Momo and Basil no longer overlap Pip in the welcome / zoom / ride / payoff wides; Basil inside the frame
  everywhere; the leaf's paper band fitted to the leaf; the key-word pops lifted so their tag is whole; the dropper clear of the question; the
  dark-side framing; the counters and the NO STARCH chip clear of the shelf; the CARBON DIOXIDE tag clear of the bubbles.
- Not run (they need the rendered video): `qa/hold_check.py` (the 10-second rule on the picture), the decode / loudness / true-peak checks in
  `finish.sh`, and the review of the render.

## The render (not run)
```
cd /home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2/p6ep04ex && ./run_render.sh
```
It queues on `flock /tmp/explained_render.lock`, renders with `RENDER_OUT=/dev/shm/p6ep04ex/render FINAL=/dev/shm/p6ep04ex` (`node render.js 1 3`,
60 fps, up to 3 tries), then `finish.sh 1` muxes with `out/mix_p1.wav` into `/dev/shm/p6ep04ex/p6ep04_ex.mp4` (+ `out/p6ep04_ex.srt`), deleting
the chunks. After it: `python3 ../qa/hold_check.py /dev/shm/p6ep04ex/p6ep04_ex.mp4`, look at the render, then the teacher's OK, then the upload
(`bash rebuild_and_upload.sh --upload`, once `publishAt` and both playlists' `after` are set).

## Result
**Status: built, checkpoint before the render; not rendered, not uploaded.** Planned length 4:54 (4:53.5, 60 fps). Nothing on YouTube or in
TheOneApp changed. Not committed (the parent commits).

## Rendered and uploaded (10 Dec 2026, parent)
- Rendered at 60 fps in RAM: `/dev/shm/p6ep04ex/p6ep04_ex.mp4`, 60/1, 17613 frames, 4:53.6, 101 MB; decode errors 0, peak -3.4 dBFS.
- QA: hold_check --max 10: 0 over 10 s (longest 9.25 s at 130.0). Contact sheet and last frame (like-and-subscribe end, "P6 EP4" chip) looked at.
- Uploaded **GJVrXZWW0nc**, private, scheduled **2026-12-14T10:00:00Z** (6 pm SGT, two-a-day plan), Made for Kids, buddy thumbnail set; PLLx5_NpB1UMI at 15 and PLPfEuT7l4KjI at 146, both right after P6 EP3 h5en7WMx7sk.
- TheOneApp app PR: not yet.
- App PR: #353, draft (branch explained-p6-ep04-iodine-test; merge only after the video is public, 2026-12-14 10:00 UTC).
