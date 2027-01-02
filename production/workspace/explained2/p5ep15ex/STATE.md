# P5 EP15 "Plant Transport: Food-Carrying Tubes | Why Does a Ringed Branch Grow Bigger Fruit? | P5 EP15": the NEW TheOneApp, Explained episode for P5 EP15. STATE (3 Dec 2026)
Built line for line from the vault script `Plans/videos/P5-new/p5_ep15_explained_script.md` (v6) on the template `../p5ep14ex/` (copied; never
edited p4ep* or other p5ep*). The teacher (30 Nov): "i need a full replacement of all the primary 5 and 6 videos"; (1 Dec) "all the primary 5
videos will be put scheduled. One day upload 1 video from episode 3 onwards". Built with the three 1 Dec rules (the 10 % countdown music, the
card readers, three MY NOTES statements) and the 3 Dec rule (a buddy never speaks without a moving mouth). **Status: see "Result" at the end.**
There is NO old P5 video on this topic: a new upload, a new app slot 15 on the 'Plant Transport System' shelf made by EP14 (no `was`, nothing to
fold); no old video is touched.
Shared files used, not changed: `../transitions.js` (style **"flow"**, tint **"water"**, as the brief asks), `../subscribe_end.js`, `../qa/*`,
`../kit/*`. Shared file changed (backward compatible): `../thumb_p4ex.js` (a new `p5ep15ex` entry only).
The places and props: new code art in `p5e15art.js` (every name ends in 515), loaded after `p5e14art.js` (EP14's knife, lens, tube ride grounds
reused): the park's young tree with a thin ring of bark scraped off near the base (Momo's party ribbon above it; the roots in a soil cut-away, pale
in the answer), the tree guard, the starfruit tree and fruits, the potted sapling (`youngTree515`), the stem cut across with blue and orange tube
bundles (`stemCut515`), the long tube views (`tubeLong515`), the three small sections ROOT / STEM / LEAF, the ride's leaf and food-carrying tube
grounds, the branches side by side (no ring, thin ring, deep cut; `branch515`), the clock card THIRTY DAYS LATER (`clock515`), the rulers
(46, 56 and 40 mm), Basil's easel (`easelB515`, three statements, line 3 wrong), the card pictures (`cardPic515`). No logos anywhere.

## THE COLD OPEN AND THE PAYOFF
- **Momo's action:** frame 0: the park by the void deck, a young tree with a thin ring of bark scraped off near the bottom of its trunk (a grass
  trimmer's mark); Momo ties a bright party ribbon above the ring, TWIRL!, WHY DOES A RINGED BRANCH / GROW BIGGER FRUIT? in frame 0. Momo: "A
  party ribbon! The food piles up at this ring, so the roots get extra!" (RING pops). Basil: "Momo, what are you doing?"; Pip: "Um... a cut like
  that? The water stops at once, surely?"; Heart (14.82 s): "Hello, I'm Heart! Hmm... what happens when a ring of bark is removed? Let's
  investigate!".
- **The payoff:** a WIDE in the park (another young tree; Momo clips a tree guard round its trunk, CLICK!), then the MEDIUM: Momo "So THAT's how!
  A tree guard keeps the bark whole, so food reaches the roots!" (A TREE GUARD, THE BARK STAYS WHOLE, FOOD REACHES THE ROOTS).
- **The spot the mistake is a different misconception** (cold open: the food piles up at the ring so the roots get extra; Basil's notes: food and
  water travel in the same tubes). Momo (the cold-open buddy) picks her wrong idea (card 1, extra food); Pip 3 (no water at once); Basil 2 (right:
  "They lack food. The food can't get past. Obviously."). Score YOU +1 and Basil +1 for card 2.

## The 1 Dec and 3 Dec rules
- **Countdown music at 10 %** (`song.js` RINGS10 / ringEnv, unchanged): in the lock-in ring (40.77 -> bell 46.77 s) and the arms-crossed ring
  (201.86 -> bell 206.86 s) the beds go to x0.1, the ticks and the bell stay at full level, the music returns after the bell. Measured
  (`qa/ring_music.txt`): ring 1 music bus -43.4 dB (x0.10, -20 dB), ticks + bell -22.0 dB; ring 2 music -43.7 dB (x0.10), ticks + bell
  -21.4 dB. Every sound cue that takes a value has one (167 events, 0 without).
- **Card readers = the buddy who learnt it:** card 1 ("Food from the leaves above the cut cannot be transported to other parts of the tree.")
  **Momo** (her idea was that the food piles up at the ring so the roots get extra; she sees it cannot pass the ring); card 2 ("Food is then
  transported and stored in the fruits.") **Basil** ("Bigger fruit. The food stays up there."); card 3 ("The food-carrying tubes transport food in
  plants.") **Basil** (his notes said the same tubes; "Hmm. Separate tubes. Noted."); card 4 ("Food is transported by food-carrying tubes from
  the leaves to all parts of a plant.") **Pip** (he picked no water at once; "Um... the water gets past. The food does not. Got it."). Each card
  has its reader's own "Say it with me!". Never Heart.
- **MY NOTES with three statements**, one wrong, on **line 3** (EP12 line 3, EP13 line 2, EP14 line 1): 1 "The leaves make food for the whole
  plant." (correct), 2 "Water-carrying tubes carry water and mineral salts." (correct), 3 "Food and water travel in the same tubes." (the mistake:
  "the same tubes" struck in red, the green rewrite "Food and water travel in separate tubes."; Heart: "Two kinds of tubes! Food and water travel in
  separate tubes."). Basil reads all three (his notes; each line lights as he reads it) and is shy through the ring and the fix (keepPose only
  while silent). Pip reads the cream MARK SENTENCE strip ("There are actually separate water-carrying and food-carrying tubes found in plants.").
- **A buddy never speaks without a moving mouth (teacher, 3 Dec):** no keepPose on any speaking buddy; `qa/shot_rules.py` "(+) a buddy never
  speaks without a moving mouth": ok on the census and on the video.

## Other build decisions
- P5 science vocabulary: never particles or molecules, never xylem or phloem, never photosynthesis ("the leaves make food"); the two sets of tubes
  are water-carrying tubes (water and mineral salts, up from the roots) and food-carrying tubes (food, from the leaves to all parts); the thin
  ring removes the food-carrying tubes there, the water-carrying tubes stay; a deep cut removes the water-carrying tubes too, so the leaves above
  wilt. The upload description holds none of the banned words either (a draft parenthesis naming them was removed before the upload).
- The ZOOM IN! (move 1, from the garden trio into the sapling): the clue THE LEAVES MAKE FOOD; the stem cut across (an adult's knife, ASK AN
  ADULT), the lens: TWO KINDS OF TUBES; the blue tube: WATER-CARRYING TUBES, WATER and MINERAL SALTS going up; the orange tube: FOOD-CARRYING
  TUBES, FOOD going everywhere; Momo's close-up "Two kinds! In the roots and leaves too?"; ROOT / STEM / LEAF sections, each with both colours
  (SEPARATE pops).
- The ride (Flow, tint water, move 2): SHRINK! into a leaf (BLOOP!), Basil "Inside a leaf. Very green. Obviously.", into a food-carrying tube
  (WHOOSH!), down the stem to the roots (ZOOOM!; WATER GOES UP in the tube beside it), the fork to the fruits and the flower (PLOP!), the whole
  plant with the food reaching every part, POP! back.
- The side by side: two starfruit branches NO RING | THIN RING (BARK REMOVED); the ring close (THE RING, FOOD-CARRYING TUBES: REMOVED, WATER-CARRYING
  TUBES: STAY); food piles above the ring INTO THE FRUITS ABOVE IT; card 1 (Momo); THIRTY DAYS LATER: 46 MM | 56 MM on the rulers; Basil's
  close-up "Bigger fruit. The food stays up there."; card 2 (Basil); the DEEP CUT: the leaves above droop (WILT pops), the fruit 40 mm.
- The shelf is EXACTLY the P5 comb 15 (RING, WATER-CARRYING TUBES, FOOD-CARRYING TUBES, SEPARATE, WILT) in the order first said; the read-along
  reads the same order.
- No line over 8 s (longest 6.65 s, h005).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `../kit/shot_check.js
. out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `node qa/face_cover_scan.js p5ep15ex 1 0-305` (from
explained2) -> `./run_render.sh` (60 fps) -> the checks; all of it then the upload: `bash rebuild_and_upload.sh`. `voice/` and `out/` are links into
/dev/shm/p5ep15ex/ (git-excluded).

## The visual review (before the render, and on the render)
Stills every 2 s before the render (`probe.js` under the render lock; the stills cleared from RAM after the review, the contact sheets kept in the session scratchpad), viewed in rounds, then frames from the
final video and the cut sheets (`../qa/stage_cut_sheet.py`). Found and fixed before the render: shot_rules framing (rule iii): TWIRL!, WHOOSH!
and ZOOOM! at the frame edge (moved in), Basil's close-ups cut at the left (moved to x 700); (+) Momo's raised arm held 2.7 s in the ride (the
cheer limited to its line); chips, pops and props out of the shelf corner (top right to y 505): the orange FOOD-CARRYING TUBES pop, WATER GOES
UP, the whole-plant chips, the ring-close chips, the fruit in Basil's close-up, the payoff tree; the deep-cut fruits no longer cover the cut; the
answer tree's and the card pictures' crowns no longer cut at the top; CLICK! moved off Basil's face; the cold open's ring chip moved clear of
Momo. **One render (v1, the final), nothing to redo.** On the final render: frames every 2 s from the video (`/dev/shm/p5ep15ex/v1/`, 152 frames, sheets `vs_aa..am`) and the six cut sheets (`cut_1..6`, 67 cuts) match the reviewed stills; every buddy line with a moving mouth; no new fault (the POP! back ends on the garden wide that the next shot holds, as in EP14's ride).

## THE PRE-UPLOAD CHECKLIST
Evidence: RAM `/dev/shm/p5ep15ex/` (`v1/` every 2 s from the final video, sheets `vs_*`; `cut_*` two frames per
cut), `qa/` (every check's output), the ffprobe line. Copied from the vault's `Reference/Explained-Checklist.md` (19 items) and filled before
the upload. All 19 PASS.

1. **Cold open: PASS.** 0:00 the park: Momo ties a party ribbon above the thin ring of bark on a young tree's trunk, TWIRL!; WHY DOES A RINGED
   BRANCH / GROW BIGGER FRUIT? in frame 0; "A party ribbon! The food piles up at this ring, so the roots get extra!"; Basil "Momo, what are you
   doing?"; Pip "Um... a cut like that? The water stops at once, surely?"; Heart (14.82 s) "Hello, I'm Heart! Hmm... what happens when a ring of
   bark is removed? Let's investigate!"; her mistake leads to the pick (she picks 1, extra food).
2. **The pick: PASS.** THE BIG QUESTION: a thin ring of bark removed NEAR THE BOTTOM OF THE TRUNK, the leaves above it, AFTER SOME WEEKS, "what
   happens to the roots?"; three numbered cards with pictures (1 EXTRA food, 2 LACK food, 3 NO WATER AT ONCE), the ring (6 s + bell, music at
   10 %), LOCK IT IN!, the four-face score bar; the buddies reveal after the viewer with a reason each (Pip 3 "a cut stops the water?", Momo 1
   "The food piles up at the ring, right by the roots!", Basil 2 "They lack food. The food can't get past. Obviously."); the wrong idea rotates
   (EP14 Pip's, here Momo's from her own cold open).
3. **ZOOM IN! (move 1): PASS.** From the garden wide into the sapling's stem; one part at a time, each lit, red-traced and labelled: THE LEAVES
   MAKE FOOD, the stem cut across under the lens (TWO KINDS OF TUBES), the blue tube (WATER-CARRYING TUBES, WATER, MINERAL SALTS, up), the orange
   tube (FOOD-CARRYING TUBES, FOOD), ROOT / STEM / LEAF each with both kinds (SEPARATE).
4. **The ride (move 2): PASS.** Flow SHRINK! into a leaf and POP! back (`TRS = "flow"`, `TRT = "water"`, as the brief); leaf (BLOOP!), into the
   food-carrying tube (WHOOSH!), down the stem (ZOOOM!) to the roots, the fork to the fruits (PLOP!), the whole plant, every part. shot_rules
   moves 2; camera_motion_check RESULT: PASS (1 moving shot on the picture, 242.00-245.75 s, travel up to 31 px, allowed 2; 65 still shots, the largest travel in a still shot 40 px: single frames).
5. **Side by side: PASS.** Two branches NO RING | THIN RING (BARK REMOVED); the ring close, red-traced: FOOD-CARRYING TUBES: REMOVED, WATER-CARRYING TUBES:
   STAY; INTO THE FRUITS ABOVE IT; THIRTY DAYS LATER 46 MM | 56 MM; the DEEP CUT: the leaves above wilt, 40 MM. Each shot on its own ground.
6. **Spot the mistake: PASS.** Basil's MY NOTES easel with THREE statements, line 3 wrong ("Food and water travel in the same tubes."; a
   different misconception from the cold open's); "One of these is wrong. Spot the mistake? Cross your arms!" and the ring (5 s + bell, music at
   10 %); the red strike and the green "Food and water travel in separate tubes."; Basil shy through the ring and the fix (his talking painting on
   his own line "Hmm. Separate tubes. Noted."); Pip reads the strip; YOU +1 only, the buddies nothing.
7. **The answer and the score: PASS.** Card 2 THE ANSWER ("Number two: they lack food!"); the tree with its pale roots: FOOD STOPS AT THE RING,
   THE ROOTS: LACK FOOD, WATER STILL FLOWS UP; YOU +1, Basil +1; Pip "Um... the water gets past. The food does not. Got it."
8. **Say it with me: PASS.** Four P3 Mark Sentence cards, one sentence each (word for word as the script), "1 of 4" to "4 of 4", footer "Primary
   5 Science · Systems · Plant Transport: food-carrying tubes", each with its reader's own "Say it with me!": card 1 **Momo** (2:34, after Heart's
   "Food from the leaves above can't pass the ring..."), card 2 **Basil** (2:52, after "Bigger fruit. The food stays up there."), card 3
   **Basil** (3:45, after the notes fix), card 4 **Pip** (4:13, after the answer); never Heart, never two back to back.
9. **The key-word shelf: PASS.** Top right under the score pill; exactly the new comb 15 (RING, WATER-CARRYING TUBES, FOOD-CARRYING TUBES,
   SEPARATE, WILT), popping in the order first said, each with the chime, landing before the next cut; no pop over a face (face_cover_scan);
   chips, props and labels kept out of the shelf corner (top right to y 505).
10. **The close: PASS.** The payoff opens on a short WIDE (4:22, the park, the tree guard, CLICK!), then the medium "So THAT's how! A tree guard
   keeps the bark whole, so food reaches the roots!"; "Tell someone at home!" (4:30); the read-along (five, each pill lit as it is read); "Now you
   know!" (4:55) held about 2 s before the like and subscribe beat for grown-ups.
11. **Thumbnail: PASS.** Momo (her plain surprised painting) big at the left; a saturated GOLDEN-YELLOW burst; WHY / SO BIG? (a question, never
   the answer); a branch with its ring band and a big starfruit below it on a twig, and a big ?; chip P5; right way up. The video before it in
   both playlists (dsPk_46l_Po, P5 EP14) is Pip on lime green: buddy and colour differ. `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; stills and sheets: Momo plain, Pip without goggles, Basil plain, only the teacher's paintings (shot_rules:
   every Basil draw from basil_*); nothing in a speaker's paws; no broken or cut-off parts on any buddy shot (shot_rules 0 crops). **A buddy
   never speaks without a moving mouth (3 Dec): PASS** (shot_rules on the census and on the video).
13. **Shots and timing: PASS.** shot_rules ALL RULES PASS on the census (68 shots, 0 cuts inside lines, 0 cropped faces / bubbles /
   sound-words, longest shot 8.56 s, 2 moves) and on the video (`qa/shot_rules_video.txt`: ALL RULES PASS, the mouth rule included); every line under 8 s (longest
   6.65 s, h005); hold_check longest 8.75 s (177.25-186.00, the deep cut), 0 over 10 s; face_cover_scan "no face covered"; sound-words inside the frame; speech bubbles never over labels;
   consecutive shots differ.
14. **The file: PASS.** ffprobe `1920,1080,60/1,18255` (304.25 s); -16.1 LUFS, true peak -3.9 dBTP (ebur128 peak=true), 0 decode errors (`qa/finish.txt`). The mix (`qa/mix_check.txt`): **0 NaN samples** (0 inf),
   no second below -40 dB, peak 0.66; 167 sound events, 0 value-taking cues without a value. **Countdown music at 10 %:** ring 1 (40.77-46.77 s)
   music bus -43.4 dB (x0.10, -20 dB), ticks + bell -22.0 dB; ring 2 (201.86-206.86 s) -43.7 dB (x0.10), ticks + bell -21.4 dB
   (`qa/ring_music.txt`); music under the whole episode.
15. **Science: PASS.** The leaves make food for the whole plant; a plant has two separate kinds of tubes, in the roots, the stem and the leaves:
   water-carrying tubes carry water and mineral salts up from the roots, food-carrying tubes transport food from the leaves to all parts; a thin
   ring of bark removes the food-carrying tubes there (the water-carrying tubes stay), so food from the leaves above cannot pass, is stored in
   the fruits above (bigger fruit) and the roots below lack food, while water still flows up; a deep cut removes the water-carrying tubes too and
   the leaves above wilt; a tree guard keeps the bark whole. P5 vocabulary: no particles, no molecules, no xylem, phloem or photosynthesis; the
   four card sentences word for word.
16. **Spelling list: PASS.** Five words, all the real key words (ring, water-carrying tubes, food-carrying tubes, separate, wilt; water-carrying
   tubes copied verbatim from new_pairs.json P5 EP14, the four new pairs as the script proposes); Heart's clips for the four new pairs made with
   `add_spell_clips.py` (8 new clips in `spell.pack`, TheOneApp commit 9473277); no sentence holds another form of its word (tests/spell-complete
   passes; 'ring': no other word in its sentence starts with "r"); no test exceptions added.
17. **Title: PASS.** "Plant Transport: Food-Carrying Tubes | Why Does a Ringed Branch Grow Bigger Fruit? | P5 EP15" (92 characters).
18. **Upload: PASS (as configured).** A new upload (no old video on this topic: no replaces / retire_old), Made for Kids; SCHEDULED: `publishAt`
   2026-12-13T01:30:00Z, private until then; no EP15 copy on the channel (read-only: the newest 50 uploads and both playlists,
   `qa/playlists_read.txt`); the playlists read 3 Dec: PLNNQRWTNOoB8 (22 items, dsPk_46l_Po last at 21) and PLPfEuT7l4KjI (133 items,
   dsPk_46l_Po last at 132); 'after' dsPk_46l_Po in both; `--check` (`qa/upload_check.txt`): "private until 2026-12-13T01:30:00Z", "would insert at position 22 (after dsPk_46l_Po before the end)" in PLNNQRWTNOoB8 and "at position 133" in PLPfEuT7l4KjI; chapters in the description (8, each at least 10 s), the grown-ups line
   after the first paragraph; no banned word in the description or tags.
19. **App: PASS (the entry is written after the upload, with the new id).** TheOneApp branch `p5-15-food-tubes-explained`, STACKED on EP14's
   `p5-14-water-tubes-explained` (PR #330): spelling list 15 = the five key words on the Plant Transport System topic after list 14 (commit
   9473277); after the upload, a NEW `no: 15` entry between no. 14 and no. 16 on the 'Plant Transport System' shelf (no `was`); npm test before
   the entry: 208 / 642 / 645 fail as before, and 526 only because the comb 15 has no episode yet (fixed by the entry); the PR is opened after
   the upload, never merged here (merged after #330, on 13 Dec); the website never deployed.

## Result
5:04 (304.25 s, 1920x1080, **60 fps**, 18255 frames), 68 staged shots, 2 camera moves, one render. Uploaded as **7yF3D6EaH-0** (https://youtu.be/7yF3D6EaH-0),
**SCHEDULED**: read back after the upload (`qa/readback.txt`): privacyStatus private, publishAt **2026-12-13T01:30:00Z** (public then; EP14 goes
public 2026-12-12T01:30Z), madeForKids true; the buddy thumbnail set (Momo, golden yellow, WHY SO BIG?, chip P5). Playlists (`--check` first,
then read back): PLNNQRWTNOoB8 "TheOneApp, Explained · Primary 5" at position **22** (23 items) and PLPfEuT7l4KjI "TheOneApp, Explained" at
position **133** (134 items) (0-based), both right after the new P5 EP14 dsPk_46l_Po (21 / 132), at the end, once each; no other video moved.
Chapters in the description (0:00, 0:22, 1:03, 1:40, 2:16, 3:06, 3:52, 4:22); `apply_chapters.py --only 7yF3D6EaH-0`: 0 of 0 would change (as
EP4-EP14), so no `--apply`.
TheOneApp **PR #331** (https://github.com/shirtpapasg/TheOneApp/pull/331), branch `p5-15-food-tubes-explained` STACKED on #330
(`p5-14-water-tubes-explained`, its history untouched): spelling list 15 + Heart's 8 new clips (9473277) and the new no. 15 entry on the Plant
Transport System shelf between no. 14 and no. 16 (d12e5bb; the P5 shelves read Reproduction 1-8 | Water 9-13 | Plant Transport System 14, 15 |
Respiratory System 16); npm test 654: 651 pass, 208 / 642 / 645 fail (as on #323-#330): OPEN, not merged here (merge after #330, on 13 Dec). The
shared checkout left clean, detached at 1dc5ebe as found. The final mp4 stays in RAM: `/dev/shm/p5ep15ex/p5ep15_ex.mp4`.
