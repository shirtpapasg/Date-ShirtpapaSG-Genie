# P6 EP3 "Photosynthesis: Chlorophyll, Tiny Openings | How Did the Tree Grow Without Eating Soil? | P6 EP3": the NEW TheOneApp, Explained episode for P6 EP3. STATE (10 Dec 2026)
Built line for line from the vault script `Plans/videos/P6-new/p6_ep03_explained_script.md` (v6 format, 30 Nov) on the template `../p5ep21ex/`
(copied; never edited, nor any other p4ep* / p5ep* / p6ep* folder). The series rules come from `Plans/videos/P6-new/README.md` (titles end
"| P6 EPn"; the EP3 transition; the old->new P6 film table; the subscribe line; the buddy rotation). Built with the 1 Dec rules (countdown music
at 10 %, the card readers, three MY NOTES statements), the 3 Dec rules (a buddy never speaks without a moving mouth; every speech bubble starts
with a capital letter; every insert on its own ground), the 30 Nov app slot rule and the like-and-subscribe end (`../subscribe_end.js`).
**Status: built, checkpoint before the render; not rendered, not uploaded.**

This is the first P6 episode in the Explained format built today alongside P6 EP1 (`../p6ep01ex/`) and P6 EP2 (`../p6ep02ex/`). The old P6
film this one replaces IN THE APP is old no. 2 "How Does A Leaf Make Food From Light?" (`iOs97wrKzxY`): it is recorded only for TheOneApp
(`upload_ex.json` "app" block and `app_moments.js`: `was: 'iOs97wrKzxY'`). The old film is never deleted, hidden or edited: no `replaces`, no
`retire_old`, no visibility or playlist change; nothing on YouTube changes.
Shared files used, not changed: `../transitions.js` (style **"flow"** = Flow Rush, tint **"water"**), `../subscribe_end.js`, `../qa/*`, `../kit/*`,
`../thumb_v2.js`. Shared file changed (append only): `../thumb_p4ex.js` (a new `p6ep03ex` entry, one Edit after the `p6ep02ex` entry).
Outside the repo tree: `.git/info/exclude` got the p6ep03ex ignore lines (out, voice, `_art*`, `_shot.js`, audio, bg, spr, thumb_buddy.jpg,
`__pycache__`), as every episode folder has.
The places and props: new code art in `p6e03art.js` (every global name ends in 603; it is loaded in place of `p5e21art.js`): the school garden
(`BG.garden603`, P5 EP7's garden and school block), the rain tree sapling in its pot (`sapling603`: soil heap, wet soil, lean, sun glow), the
GARDEN SOIL bag (`soilBag603`, open or folded shut), Basil's trowel and watering can (`heldTrowel603`, `heldCan603`: drawn only on his
`basil_sit_*` talking painting, so his mouth always moves), the willow on a scale with FIVE YEARS (`willow603`, `scale603`, `years603`), the
mass bars (`massBars603`), the card pictures (`cardPic603`), the leaf, its glow, light rays and underside (`leaf603`), one tiny opening with the
CO2-in / O2-out arrows (`opening603`), the sugar chip (`sugar603`), the inside of the leaf on the ride (`rideLeafIn603`), the IN / OUT panels
(`inOut603`) and Pip's easel (`easelP603`). P6 words only: chlorophyll, photosynthesis, tiny openings (never "stomata"), carbon dioxide,
oxygen, sugar, water, light, mineral salts. No logos anywhere.

## THE COLD OPEN AND THE PAYOFF
- **Basil's action:** frame 0: the school garden; Basil spoons soil from a trowel onto a heap round the rain tree sapling, the GARDEN SOIL bag
  open beside it; DO TREES / EAT SOIL? in frame 0. Basil: "Lunchtime, little tree! Plants eat soil. More soil, more tree. Obviously."; Pip:
  "Basil, what are you doing?"; Momo: "Ooh, maybe it just drinks lots of water?" (her close-up); Pip: "Um... I've never seen a tree chew." (his
  close-up); Heart (15.6 s): "Hello, I'm Heart! Hmm... do trees eat soil? Let's investigate!".
- **The payoff:** the WIDE (4:15.5): the soil bag folded shut and put aside, Basil waters the sunlit sapling (GLUG!), Pip and Momo watch; the
  MEDIUM: Basil with his can: "So THAT's how! Light, water and air. You make your own lunch, little tree!" (LIGHT, WATER, AIR chips).
- **The spot the mistake is a different misconception** (cold open: plants eat soil; Pip's notes: the gases swapped round). Basil (the cold-open
  buddy) picks his wrong idea (card 2, it ate the soil); Momo 3 (from the water only); Pip 1 (right). Score: YOU +1 at the spot (arms crossed;
  the buddies score nothing on a buddy's mistake), then YOU +1 and Pip +1 for card 1: YOU 2 : Pip 1.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged): measured (`out/ring_music.txt`): ring 1 (43.85-49.85 s) music bus
  -43.2 dB (would be -23.2 dB at full level: -20.0 dB = x0.10), ticks + bell -22.0 dB; ring 2 (195.48-200.48 s) music bus -43.7 dB (x0.10),
  ticks + bell -21.4 dB. The mix: 299.29 s, -16.0 LUFS.
- **Card readers = the buddy who learnt it** (the 1 Dec rule; the script asks for Basil on all three, the rule overrides it). Never Heart, never
  two cards back to back, each with the reader's own "Say it with me!" (fixbub keeps each "Say it with me!" above the reader in the disc):
  - card 1 ("Light is absorbed by a green substance called chlorophyll, which is usually found in leaves.", two breaths) **Momo** (1:24),
    straight after the light rays and the chlorophyll glow in the ZOOM IN!;
  - card 2 ("Photosynthesis is a process whereby plants use water, carbon dioxide and light to produce sugar and oxygen.", two breaths)
    **Pip** (2:21), after the ride ("Um... so the food is made from water, air and light?");
  - card 3 ("Plants use light, water and carbon dioxide to produce sugar and oxygen during photosynthesis.") **Basil** (3:57), in the answer,
    after he learnt it from his own mistake.
  Two-breath cards light word by word across both lines (`withLine`: the two lines merged under a temporary key while drawing only).
- **MY NOTES with three statements**, one wrong, on **line 2** (Pip's easel; Pip hosts and reads all three): 1 "Chlorophyll traps light for
  photosynthesis." (correct), 2 "Leaves take in oxygen and give out carbon dioxide for photosynthesis." (the mistake: struck in red, the green
  rewrite "Leaves take in carbon dioxide and give out oxygen."; Heart: "The other way round! In photosynthesis, carbon dioxide goes in and
  oxygen comes out."), 3 "The soil gives a plant water and mineral salts." (correct). Pip is shy through the ring (keepPose only while he is not
  speaking) and speaks in his talking painting ("Um... the other way round. Got it."). Momo reads the cream MARK SENTENCE strip ("Leaves also
  take in carbon dioxide and give out oxygen through tiny openings found on them."); Basil arms crossed.
- **A buddy never speaks without a moving mouth:** no keepPose on any speaking buddy; the trowel and can are drawn only on Basil's sitting
  (talking) painting; `qa/shot_rules.py` "(+) a buddy never speaks without a moving mouth": ok (census).
- **Every speech bubble starts with a capital letter** (`lib.js` `say()`; checked on the stills).
- **Every insert on its own ground** (garden, leaf green, IN/OUT panels, the easel on a blurred garden).

## Other build decisions
- The pick: the willow story (the scientist not named): a young willow in a pot of soil on a scale grows over FIVE YEARS (the ticks), then the
  mass bars (THE TREE: BEFORE short, AFTER very tall; THE SOIL: the same, red-traced); "Where did the tree's food come from?"; cards 1 IT MADE
  ITS OWN FOOD (a sunlit leaf), 2 IT ATE THE SOIL (a heap of soil), 3 FROM THE WATER ONLY (a watering can).
- The ZOOM IN! (move 1, onto a leaf of the sapling): the leaf glowing green (CHLOROPHYLL pops), light rays trapped in the green
  (PHOTOSYNTHESIS pops), card 1, the leaf turned over (rows of tiny openings, one ringed; TINY OPENINGS pops), Momo's close-up ("Ooh! Tiny
  doors!"), one opening close with CARBON DIOXIDE in and OXYGEN out (both pop).
- The ride (Flow Rush, tint water, move 2): the trio in a row LEFT of the pot (so no rider flies over a face: face_cover_scan "no face
  covered"), SHRINK! into the soil at the foot of the trunk; up the stem on a water drop (WHOOSH!; Basil: "Whoa! We're going up with the
  water!"); inside the leaf: water along a vein, CARBON DIOXIDE tags in through a tiny opening, the green glows, SUGAR chips form (FIZZ!),
  OXYGEN tags drift out; THE PLANT'S FOOD; Pip and Momo by a sugar chip; the wave; POP! back (the burst point set inside the trio, so the riders
  fan out and never cross a face or leave the frame).
- The side by side: IN (WATER, CARBON DIOXIDE, LIGHT) and OUT (SUGAR, OXYGEN), each red-traced; Momo: "And no soil on either side!"; the roots
  in the soil (WATER, MINERAL SALTS) and the leaves (FOOD MADE HERE); Basil: "So soil is a drink and some salts. Not lunch. Noted."
- The answer: card 1 THE ANSWER; the willow and the bars again with SUGAR made in the leaves; arrows from the air (CARBON DIOXIDE) and the pot
  (WATER) into the tree (MOST OF ITS NEW MASS); card 3; the score; Basil's close-up ("Hmm. Trees do not eat soil. Noted.").
- The shelf is EXACTLY the P6 spelling comb no. 3 (CHLOROPHYLL, PHOTOSYNTHESIS, TINY OPENINGS, CARBON DIOXIDE, OXYGEN) in the order first said;
  pops never over a face and never in the shelf corner, each holding 2.0 s; the read-along reads the same order in three shots.
- No line over 8 s (longest 6.37 s, n104; then m103 6.18 s, n106 6.08 s, l102 5.80 s).
- Payoff can: the can is mirrored so its spout faces the pot, tilted less (10 deg) and Basil stands a step nearer the pot in both payoff shots
  (`BASPAY`), so the water reaches the pot's rim and the soil darkens. A watcher might still see the stream run down the pot's front a little
  in the MEDIUM: a small point to look at on the render.
- Global names carry 603 (no clash with other art on the page). Cuts within 2 ms of a frame boundary move 0.01 s later.

## P5 -> P6 changes (every series-level place in the copied files)
- Titles and names: `script.py`, `make_voice.py`, `page.html`, `sound_cues.js`, `finish.sh`, `run_render.sh`, `rebuild_and_upload.sh` headers
  say P6 EP3; the output is `/dev/shm/p6ep03ex/p6ep03_ex.mp4` and `out/p6ep03_ex.srt` (was p5ep21); `page.html` loads `p6e03art.js` (was
  `p5e21art.js`, removed from this folder).
- The Mark Sentence footer: `MSFOOT = "Primary 6 Science · Energy · Photosynthesis: photosynthesis"` (was Primary 5 · Systems).
- The level on screen: a local **"P6 EP3" chip** under the logo (`LEVELCHIP` in `s3.js`, at 170,168) on the NOW YOU KNOW card and the like-and-
  subscribe end (the shared `subscribe_end.js` has no level badge; checked on a still). If P6 EP1's agent adds a shared P6 badge, swap this
  local chip for it.
- `fixbub.py`: `KEEP_SCENE_SPOT` for this episode's three cards and Pip's notes (m1s, m2s, m3s, n102, n102b).
- `upload_ex.json`: title "... | P6 EP3" (96 characters), the script's description and tags (P6 / PSLE / "primary 6 science photosynthesis";
  "grade 5 science" as the script, NGSS 5-LS1-1), chapters re-timed from this build; playlist only `PLPfEuT7l4KjI` ("TheOneApp, Explained")
  with `after: FILL_IN_P6_EP2_KEY_OR_VIDEO_ID` (there is NO "TheOneApp, Explained · Primary 6" playlist yet; P5's `PLNNQRWTNOoB8` removed);
  no publishAt; the "app" block (level P6, no 3, `was: iOs97wrKzxY`, moments in `app_moments.js`), not read by `explained_upload.py`.
- `rebuild_and_upload.sh`: the upload step now runs only with `--upload` (so a rebuild can never upload by accident).
- Thumbnail: `../thumb_p4ex.js` entry `p6ep03ex`, chip **P6**: Basil big and surprised (basil_v2_surprised), a hot pink burst (P6 EP2 before it
  is Momo on violet), TREES EAT / SOIL?, the open GARDEN SOIL bag, a trowel of soil and the sapling with its soil heaped high, and a big ?
  (`thumb_buddy.jpg` made and looked at; git-excluded).

## Chapters (in `upload_ex.json`; scene starts from `tl_p1.json`, rounded up)
0:00 What is Basil doing? · 0:23 The big question: pick 1, 2 or 3 · 1:08 ZOOM IN! Chlorophyll and the tiny openings · 1:50 Ride up the stem:
how a leaf makes food · 2:34 What goes in, what comes out · 2:57 Spot the mistake: Pip's notes · 3:43 The answer: the tree made its own food ·
4:16 Basil's sapling, key words and Now you know! (every chapter at least 10 s).

## TheOneApp (data only, `app_moments.js`; nothing in /home/user/theoneapp touched)
videos.js P6: an in-place edit of the old no. 2 entry, which becomes no. 3, len '4:59', `was: 'iOs97wrKzxY'`, eight moments 1.5 s before each
line (0:20 pick, 1:10 chlorophyll, 1:33 tiny openings, 1:48 ride, 2:32 in/out, 2:54 fix the notes, 3:41 the answer, 4:16 Basil's sapling), the
script's keys. spell-words.js P6 comb no. 3: the five key words, verbatim from the script ('tiny openings' NEEDS a Heart spell clip).

## FLAGS for the teacher (the script's, at the P6 textbook level)
1. **"The soil's mass hardly changed"** (Heart, l103): the P6 book says the soil's mass stayed the same. The real soil lost a tiny amount, so
   "hardly changed" is more exact; if the book's words are wanted, the line becomes "The soil's mass stayed the same." (Pip already says "The
   soil stayed the same." in his pick.)
2. **"Most of its new mass came from the air and the water!"** (Heart, a103, and the MOST OF ITS NEW MASS chip) goes a little past the P6 book
   (which says only that the food did not come from the soil and that carbon dioxide from the air was used). Correct science; drop it if it is
   above the level.
3. **Three long Mark Sentence cards** (cards 1 and 2 are read in two breaths; card 2 holds 9.7 s, the longest shot); card 3 repeats card 2 in the
   book's other wording. If it is too much, card 3 can go (about 9 s).
4. **The transition** `flow` (Flow Rush, tint water) is a proposal: `../TRANSITIONS.md` has no P6 theme yet (README: Ch 1 `flow`, Ch 2 `zap`,
   Ch 3 `ray`, Ch 4-5 `warp`).
5. Not science, but needed before the upload: there is no P6 playlist id (fill in `upload_ex.json`); 'tiny openings' needs a Heart spell clip
   for the app (`add_spell_clips.py`); the mapping to old no. 2 is from the README's table.

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `NODE_PATH=$(npm root -g) node dump_cues.js 1` -> `node song.js 1` -> `node ../kit/bubble_layout.js . 1` ->
`python3 fixbub.py` -> `node ../kit/shot_check.js . out/shot_census.json .1` -> `python3 ../qa/shot_rules.py . out/shot_census.json --basil-set
basil_` -> `node qa/face_cover_scan.js p6ep03ex 1 0-299.08` (from explained2) -> `./run_render.sh` (60 fps) -> the checks. `voice/` and `out/` are
links into /dev/shm/p6ep03ex/ (git-excluded), and so are the `audio`, `bg`, `spr` links. If /dev/shm is wiped, rebuild from `make_voice.py`.

## The checks at this checkpoint (no full render)
- `make_voice.py`: every line voiced and aligned ("not aligned: []"), 566 words. `build_tl.py 1`: END 299.089 s = **4:59.1**.
- `dump_cues.js`: 157 sound events, none NaN. `song.js`: mix 299.29 s, -16.0 LUFS; both rings at x0.10.
- `bubble_layout.js`: 39 bubble pages, all placed next to the speaker; `fixbub.py` OK.
- `shot_check.js`: 3121 samples, **66 shots**, 0 page errors. `shot_rules.py`: **ALL RULES PASS**: 0 cuts inside voiced lines, 0 cropped
  faces/hats/bubbles/sound-words, longest shot 9.69 s (card 2), 2 camera moves, every buddy line in its talking painting, every scene opening on
  its WIDE/INS/CARD (`out/rules_pre.txt`).
- `face_cover_scan.js` 0-299.08: **no face covered** (`out/fcs.txt`; the ride WIDE and the POP! burst point were moved to get there).
- Still frames looked at (deleted after): frame 0, every cold-open shot, the willow, the bars, the three cards, the lock-in, the picks, the
  zoom move, the leaf glow and rays, card 1, the underside, Momo's close-up, the gases, the ride (shrink, stem, inside the leaf, sugar, wave,
  pop, back to size), card 2, the side by side, the spot the mistake (easel, prompt, ring, strike and fix, Pip's close-up, the strip, the
  score), the answer, the willow with sugar, the mass arrows, card 3, Basil's close-up, the payoff WIDE and MEDIUM, home, the read-along, NOW YOU
  KNOW and the like-and-subscribe end with the P6 EP3 chip.
- Not run (they need the rendered video): `qa/hold_check.py` (the 10-second rule on the picture), the decode / loudness / true-peak checks in
  `finish.sh`, and the review of the render.

## The render (not run)
```
cd /home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2/p6ep03ex && ./run_render.sh
```
It queues on `flock /tmp/explained_render.lock`, renders with `RENDER_OUT=/dev/shm/p6ep03ex/render FINAL=/dev/shm/p6ep03ex` (`node render.js 1 3`,
60 fps, up to 3 tries), then `finish.sh 1` muxes with `out/mix_p1.wav` into `/dev/shm/p6ep03ex/p6ep03_ex.mp4` (+ `out/p6ep03_ex.srt`), deleting
the chunks. After it: `python3 ../qa/hold_check.py /dev/shm/p6ep03ex/p6ep03_ex.mp4`, look at the render, then the teacher's OK, then the upload
(`bash rebuild_and_upload.sh --upload`, once the P6 playlist id and `after` are filled in).

## Result
**Status: built, checkpoint before the render; not rendered, not uploaded.** Planned length 4:59 (60 fps). Nothing on YouTube or in TheOneApp
changed. Not committed (the parent commits).

## Rendered and uploaded (10 Dec 2026, parent)
- Rendered at 60 fps in RAM: `/dev/shm/p6ep03ex/p6ep03_ex.mp4`, 60/1, 17946 frames, 4:59.1, 110 MB; decode errors 0, peak -3.3 dBFS.
- QA: hold_check --max 10: holds over 10 s 0 (longest 9.75 s at 144.0). Contact sheet and last frame (like-and-subscribe end, P6 EP3 chip) looked at.
- Uploaded **h5en7WMx7sk**, private, scheduled **2026-12-13T10:00:00Z** (6 pm SGT), Made for Kids, buddy thumbnail set; PLLx5_NpB1UMI at 13 and PLPfEuT7l4KjI at 144, both right after P6 EP2 EH0eR7rRxb4. The old film iOs97wrKzxY untouched (app-only `was`).
- TheOneApp app PR: not yet.
- App PR: #352, draft (branch explained-p6-ep03-photosynthesis; merge only after the video is public, 2026-12-13 10:00 UTC).
