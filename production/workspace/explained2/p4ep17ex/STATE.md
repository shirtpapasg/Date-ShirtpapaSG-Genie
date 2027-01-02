# P4 EP17 "Shape of Shadows: Triangular, Circular, Sundial | Can a Cone Make a Circle? | P4 EP17": the fifteenth new-style TheOneApp, Explained episode and the FIRST WITH THE COLD OPEN. STATE (30 Nov 2026)

## v2 (30 Nov 2026): THE FIX THE TEACHER ASKED FOR, replacing ww4BkS7NwrU
**LIVE v2: https://youtu.be/QfiVqBOuTdk** (public, Made for Kids, both P4 playlists at position 17; ww4BkS7NwrU Unlisted, never deleted; TheOneApp PR #309 merged).
The teacher, 30 Nov, on the live EP17 (a close-up of Momo, paw on her head): "fix the scarf. EP17. Also, the "say it with me" is once again
all 3 back to back. Anyway to split them?"; then "you can return back to the pet buddies not wearing any items"; then "Is the video once
again in 30 or 60 fps?"; and the pre-upload checklist (vault `Reference/Explained-Checklist.md`, below, every item PASS before the upload).
- **The scarf: the cause.** `spr/momo_nkt_oops.png` and `spr/momo_nkt_waving.png` (`../p4ep02/nk_talk.py`, 27 Nov) are not paintings: the
  teacher painted the neckerchief only on arms_crossed / thinking / pointing / cheer / surprised (`momo_nk_*`); for oops and waving the script
  cut the scarf out of the arms-crossed painting by pixel difference and pasted it at a fixed offset. In the arms-crossed painting the band's
  end is tucked under her crossed arm; on oops / waving that arm is raised, so the pasted band runs out straight across it as a flat strip
  (mirrored, to the LEFT: v1 shot 53, the 3:40 close-up the teacher sent). In v1: oops in shots 53-55 (3:40.3-3:51.4), waving in shots 5
  (0:16.6-0:17.8) and 62 (4:18.8-4:20.0).
- **The fix (no redrawing): the buddies wear NO items** (`noitems.js`, loaded after items_options.js): Momo's manifest entries point at the
  teacher's plain paintings (`spr/momo_<pose>.png`, ep00's anchors; the shared manifest is NOT changed, so the earlier episodes' builds are
  as they were), and `itemsOf` draws nothing on anyone (no goggles on Pip, no scarf / medal / magnifier on Momo, Basil plain). The score bar
  faces, the card discs, the subscribe beat and the thumbnail follow (the thumbnail cuts Pip out of this page: no goggles now).
- **The same pasted sprites in the other LIVE P4 Explained episodes (NOT changed, report only)**: every one uses `momo_nkt_waving` in its
  welcome / tell-someone / end waves and most use `momo_nkt_oops` in the spot-the-mistake: EP3 0:18, 3:42, 4:08 · EP4 0:20, 4:27, 4:53 · EP5 0:11
  (oops), 0:11, 3:55, 4:30, 5:01 · EP6 0:09, 3:43, 4:07 · EP7 0:09, 3:08 (oops), 3:32, 3:59 · EP8 0:17, 2:55, 3:11, 3:35 · EP9 0:11, 2:51
  (oops), 3:23, 3:50 · EP10 0:10, 1:55, 3:19 (oops), 3:54, 4:18 · EP11 0:09, 2:48-2:60 (oops, shots 45-47), 3:48, 4:18 · EP12 0:06-0:09
  (oops), 0:10, 4:04, 4:33 · EP13 0:09, 4:00, 4:29 · EP14 0:15, 3:19-3:30 (oops, shots 52-54), 3:54, 4:23 · EP15 0:12, 3:42-3:45 (oops),
  3:58, 4:27 · EP16 0:11, 3:44-3:47 (oops), 4:01, 4:27 (each its shot census). Not fixed in the shared file: the shared manifest stays.
- **The cards (script v6): never two back to back.** Card 1 after the ZOOM IN! (unchanged, 1:33); card 2 straight after s101 "Now, side by
  side. The same hat, turned three ways." (2:21, over the three panels, set "three"); card 3 straight after s104 "In the morning and late
  afternoon..." (2:43); card 4 straight after Pip's s105 "And around noon..." (2:58). Each opens with Momo's own "Say it with me!", n of 4 in
  order. Same lines and voices (make_voice: all cached); the length is unchanged (292.04 s); the chapters too (the scene starts did not move).
  Re-timed: shotBalls / shotOpposite and two sound cues now start from the card before them (gapCut("m102", "s102"), gapCut("m104", "s106")).
- **60 fps:** render.js `FPS = +(process.env.FPS || 60)`; 17523 frames; `../qa/shot_rules.py` now reads the video's own rate with ffprobe
  for the cut test (it assumed 30; backward compatible). hold_check / camera_motion_check sample at 4 fps (rate-independent).
- **Files:** `p4ep17_ex.mp4` in RAM (99 MB; v1 kept as `p4ep17_ex_v1.mp4`); `upload_ex_v2.json` (key ...-v2, same title, tags, thumbnail, the
  description + the grown-ups like-and-subscribe paragraph the kit requires, `replaces` / `retire_old`, both playlists after ww4BkS7NwrU);
  `rebuild_and_upload_v2.sh` (stops unless ffprobe says 1920,1080,60/1; then the upload and set_unlisted.py for the old one).

### The pre-upload checklist (vault Reference/Explained-Checklist.md), filled for v2
| # | Item | Result | Evidence |
|---|---|---|---|
| 1 | Cold open | PASS | shots 1-5 (qa/v2_shots_0.jpg): Basil's shadow show at 0:00 with CAN A CONE MAKE A CIRCLE? and TA-DA! in frame 0; Momo "What are you doing, Basil?"; Heart "...Let's investigate!" at 0:16; Basil picks his wrong idea (1) |
| 2 | The pick | PASS | shots 8-13: three numbered cards, the 6.5 s ring + LOCKED IN!, the four-face score bar (item-free faces); Basil 1, Momo 2, Pip 3, one line each |
| 3 | ZOOM IN! (move 1) | PASS | shots 15-22 (qa/v2_shots_1.jpg): lit part, red traces, labels; camera_motion_check: 2 moves allowed, PASS |
| 4 | The ride, Shrink Ray (light) | PASS | shots 25-34 (qa/v2_shots_2.jpg): SHRINK IN, ride, POP! back (TRS "ray"); shot_rules: moves 2 |
| 5 | Side by side | PASS | shots 35, 38-40, 43, 46-47: zoom, red trace, labels |
| 6 | Spot the mistake | PASS | shots 48-55 (qa/v2_shots_4.jpg): Momo's MY NOTES, one mistake (noon longest; not the cold open's), the ring (the 5 s count, the bell and the stamp: shot 51, 6.1 s on screen, as EP10-EP16), red strike then green "the shortest.", Momo shy (oops), YOU 1 and the buddies 0 at 3:50 |
| 7 | Answer and score | PASS | shots 56-60: card 2 lights, YOU 2, Momo 1 |
| 8 | "Say it with me" cards | PASS | qa/v2_cards_cutsheet.jpg: 1 of 4 at 1:33, 2 of 4 at 2:21, 3 of 4 at 2:43, 4 of 4 at 2:58; each card alone, a picture shot between every two (shots 35 / 36-37 / 38-40 / 41-42 / 43 / 44-45 / 46); read by Momo, never Heart |
| 9 | Key-word shelf | PASS | window.KWLAND: SHAPE 22.25 < cut 23.58, TRIANGULAR 77.01 < 77.51, CIRCULAR 86.21 < 86.56, OPPOSITE 190.88 < 191.13, SUNDIAL 196.79 < 197.89 (each 2 s); the five = comb 17 |
| 10 | The close | PASS | qa/v2_shots_5.jpg: the payoff 4:11 (Basil's moon), Tell someone at home! 4:18, the read-along, NOW YOU KNOW! held about 2 s, the like / bell / SUBSCRIBE beat to grown-ups |
| 11 | Thumbnail | PASS | thumb_buddy.jpg (rebuilt): Pip surprised, no goggles; sky-blue burst; WHICH SHAPE?; EP16 was Basil on coral |
| 12 | No items, painted only | PASS | qa/v2_momo_stills.jpg + qa/v2_shots_0-5.jpg (a still of every shot): Momo no scarf / medal, Pip no goggles, Basil plain; census poses all plain (`momo_*`, `pip_*`, `basil_*`, no nk / nkt / doc / det / run); nothing cut off |
| 13 | Shots and timing | PASS | shot_rules census + video ALL RULES PASS: cuts inside lines 0, crops 0, longest shot 8.30 s; longest line 6.04 s (h004); hold_check longest 7.50 s, 0 over 10 s; face_cover_scan "no face covered" |
| 14 | The file | PASS | ffprobe `1920,1080,60/1,17523`; -16.1 LUFS; true peak -3.8 dBTP; decode errors 0; the mix: no gap under -45 dB for 0.5 s (music under all of it) |
| 15 | Science | PASS | unchanged from v1 (no line changed) |
| 16 | Spelling list | PASS | unchanged: SHAPE, TRIANGULAR, CIRCULAR, OPPOSITE, SUNDIAL (comb 17; Heart's clips in spell.pack) |
| 17 | Title | PASS | "Shape of Shadows: Triangular, Circular, Sundial \| Can a Cone Make a Circle? \| P4 EP17" (85 characters) |
| 18 | Upload | PASS | QfiVqBOuTdk (30 Nov, 14:37 UTC): public, madeForKids true, 4:53, the buddy thumbnail set (maxres checked: Pip, no goggles); both P4 playlists at position 17 between 1VadnajkzCU and CHAXJoRGXgU; chapters in the description; ww4BkS7NwrU: NEW VERSION first line, out of both playlists, Unlisted (set_unlisted.py), never deleted; apply_chapters.py --only QfiVqBOuTdk: 0 of 0 |
| 19 | App | PASS | TheOneApp PR #309 MERGED: P4 no. 17 url -> QfiVqBOuTdk (was: 'n-zv_M6pGlM' kept), moments re-timed (2:31, 3:03, 3:10), comb 17 unchanged; npm test 645 pass, 3 fail (208, 636, 639) = main; not deployed |
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep17_explained_script.md`, **v4**: the cold open with a
buddy's mistake, Basil's shadow show, and its payoff; v3: the Mark Sentence cards spread out; spot the mistake with Momo's notes). The
teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put them live" (later EP15 and on; no review round).
**LIVE: https://youtu.be/ww4BkS7NwrU** (30 Nov 2026 UTC; public, Made for Kids; both P4 playlists at position 17 after 1VadnajkzCU;
the old no. 17 n-zv_M6pGlM stays live). TheOneApp PR #308 (no. 17 edited in place, `was: 'n-zv_M6pGlM'`, comb 17 = the key words; the
PR #307 rule, no 'NB' entry): OPEN, the merge was refused by the session's permission check.
An earlier EP17 build (the old hook / trio beat / welcome) was stopped before upload; this folder reuses its art (`ep17art.js`: the party
hat as a real cone, every shadow its projection; the side views; the lawn by day; the sundial; Momo's easel) and rebuilds the opening, the
pick shot, the POP! back, the answer order, the payoff and the close. Copied from `../p4ep16ex/` (the key-word shelf, the P3 Mark Sentence
cards, the spot-the-mistake easel / ring / strike, the buddy thumbnail). Shared files: `../transitions.js` + `../transitions_sfx.js`
(the SHRINK / POP! kit, `../TRANSITIONS.md`; used, not changed), **`../subscribe_end.js` + `../SUBSCRIBE.md` (NEW here: the like and
subscribe end beat, shared)**, `../qa/shot_rules.py` (changed, backward compatible: the kit's POP! back is not a cut, skipped like a MOVE in
the near-duplicate test), `../thumb_p4ex.js` (its p4ep17ex entry was added by the stopped build).
**The transition style: Shrink Ray (`TRS = "ray"` in s2.js)**, the teacher, 30 Nov: "For light, I will choose shrink ray. For water cycle, I
will choose bubble pop. For life cycles, I will choose Sparkle warp." Both moments: the SHRINK IN (camera move 2: the trio dive into the
light rays at the bulb) and the POP! back (the trio, small at the wall by the round shadow after Pip's "A circle! Not a dot! POP!", burst out
at full size at the void deck wall, Basil holding the hat tip to the torch).
**The end line (the teacher, 30 Nov: "yes, add the subscribe line", then "do some amazing animation for the like and subscribe line too"):**
after "Now you know!", Heart: "Grown-ups, if this helped, like and subscribe for the next adventure!" (h1306) over `SUBX.shot` (Pip boops
LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE: SUBSCRIBED ✓ and confetti; then cheers and waves); its sounds `SUBX.cues`;
a calm bed under it to the end.

## THE COLD OPEN AND THE PAYOFF (new from EP17: copy this for EP18 on)
The teacher, 30 Nov: "...we have one or two of the pet buddy(ies) doing something. Then the other one/ two coming in to find out what
happen. Let the current pet buddy do something that might be wrong, and that's where the investigation take place..." (House-Rules: the
cold open). How it is built here:
- **script.py:** scene `hook` = the cold open's buddy lines (o001 Basil does it and says why, one cheerful line with his wrong idea;
  o002 Momo "What are you doing, Basil?"; o003 Pip agrees; o004 Momo doubts), then scene `welcome` = Heart's ONE line
  ("Hello, I'm Heart! Hmm... what decides the shape of a shadow? Let's investigate!", h004), which carries the first key word (SHAPE: the
  shelf is hidden in `hook`, `SHELF_HIDE.hook = 1`, and shows in `welcome`). Heart is first heard at 0:16; the hook rule (the question in 5 s)
  is met by the picture + the big words + a sound-word in frame 0. The payoff is its own scene `payoff` between the answer and `home`:
  `("mark", "yturn")` (the prop turns, 1.5 s, no voice), `("mark", "ytada")` (TA-DA! + the fanfare in the gap), then the buddy's line
  y101 "So THAT's how! ..." (about 7.5 s in all).
- **The first frame (shot 1, INS):** the whole action readable as a still: the set, the buddy doing the wrong thing, its result (the
  triangle "mountain" on the wall), a hand-lettered sign (`showCard`: BASIL'S SHADOW SHOW), the question words big at the top
  (`hookBig`, slammed in by frame 0) and a comic word (`sfxWord(t, -.12, ...)`: already there at frame 0, popping again when he says it).
- **The others arrive by a CUT** (shot 2 WIDE: already standing at the edge of the light; no walk or run poses), then one close-up each
  (shots 3-4), then Heart's wide (shot 5: the trio at the set, waves that move, the key word pops).
- **The payoff (shot 55, a WIDE of the same set, so the scene opens on a wide):** the same set, prop and sign as the first frame, framed a
  little differently; the buddy does it the right way while the result changes on screen (here the hat's axis eases from side-on to tip to
  the torch: `showSet({ turn: u })`, the shadow its true projection all the way: triangle, teardrop, round moon), TA-DA!, then the line.
- **Acting with painted poses only:** Basil holds the hat on a thin wooden puppet stick in his plain SIT painting (`basilPaw()` puts the
  stick's foot in his front paw through the same breathing / nod transform as lib.js; `noreact: true` keeps him in that painting; he hops
  on TA-DA!). The stick is drawn behind him (it comes out of his paw), the hat in front.
- **The show set (`showSet`, `wallWide`, s1.js):** the bulb at depth SZ 1800 in front of the wall (the torch on its stool), the hat, the
  stick and Basil at depth HZ 540: the hat sits on the beam's axis at the spot's centre, the shadow of the hat AND of the stick are their
  projections from the bulb (x 1/0.7), Basil stands outside the beam (checked: his outline projects outside the lit spot, so he casts no
  visible shadow), the beam in the air (`beamTo`) stops at the hat so nothing pale crosses the shadow. Side-on = `sideAxis()` (tip up, the
  round bottom's plane through the bulb: a clean triangle). The same set is the welcome, the ZOOM IN! wide, the POP! back's destination, the
  payoff and "Tell someone at home!", so the episode returns to the show.
- **Checks:** the payoff scene must open on a WIDE (shot_rules: "every scene opens on its WIDE"); the cold-open buddy's pick is the wrong
  idea (Basil 1); the spot the mistake uses a different misconception (Momo's noon) and a buddy who picked right; the moment name for the
  payoff has no "not / no / never / mistake".

## The episode
4:52 (END 292.04 s, 1920x1080, 30 fps, 8762 frames). File in RAM: `/dev/shm/p4ep17ex/p4ep17_ex.mp4` (rebuilt by `rebuild_and_upload.sh`).
69 staged shots, 2 camera moves (the ZOOM IN! dive onto the hat; the Shrink Ray SHRINK IN onto the light rays at the bulb); the POP! back is
the kit's (not a move). No GLITCH, no costumes, no guest: Pip in his goggles (items_options C), Basil and Momo bare; no run poses.
Scenes: the cold open (0:00, see above) · welcome (Heart, SHAPE) · pick (Basil turns the hat on its stick, the wall behind a "?" panel;
1 A TRIANGLE, 2 A CIRCLE, 3 A TINY DOT) + lock-in · picks (Basil 1, Momo 2, Pip 3) · ZOOM IN! (the stopped build's art: the part that light
shines onto, TRIANGULAR, CIRCULAR, the hat turning) · card 1 · the ride (Shrink Ray in; BONK!; the ring of stopped rays; Momo DING! on the
wall; only rays past the round edge; Pip small at the wall with Momo and Basil: "A circle! Not a dot! POP!"; Shrink Ray POP! back to the
show set) · side by side (three ways; the balls; the lawn; MORNING | LATE AFTERNOON; AROUND NOON; OPPOSITE; SUNDIAL) · cards 2-4 · spot the
mistake (Momo's notes, noon: longest -> shortest; YOU +1) · the answer (card 2; YOU +1, Momo +1; Basil "I'll allow it", then Pip) · THE
PAYOFF (4:11: Basil's round moon, TA-DA!) · tell someone at home · the read-along (five words) · "Now you know!" · the like and subscribe beat.
- **Mark Sentence cards (v3, spread out):** four, read by Momo (coral disc), each with his own "Say it with me!"; card 1 after the ZOOM IN!,
  cards 2-4 after the side by side. Footer "Primary 4 Science · Energy · Light: the shape of a shadow".
- **The key-word shelf = EXACTLY comb 17 (TheOneApp):** SHAPE (h004, Heart's cold-open line, in the welcome scene), TRIANGULAR (z104),
  CIRCULAR (z106), OPPOSITE (s106), SUNDIAL (s107). Five of no. 17's pairs verbatim (10 of 10 lines already have Heart's clips).
  `window.KWLAND`: every pop lands before its cut (SUNDIAL holds 1.91 s).
- **The science pictures:** `ep17art.js` (the stopped build's; see its header) + the show set in s1.js (above). FLAG 1: no clock times
  (MORNING, AROUND NOON, LATE AFTERNOON); FLAG 2: the hat a closed cone.

## Checks (qa/)
Before the render: `shot_rules` ALL RULES PASS on the census (0 cuts inside a line, 0 crops, longest shot 8.30 s, 2 moves, every Basil
draw `basil_*`, no code hat, Pip's goggles whole); `face_cover_scan`: no face covered; the mix: no NaN, music under every second.
Visual review before the render (stills every 2 s, 146, and at every new shot). Fixed: TA-DA! off the question words and the sign moved
off it; the sign under the SHAPE pop moved; the torch's air beam (it lightened the shadow on the wall: now it stops at the hat); the bulb
moved nearer the camera (SZ 1800) so the tip-on shadow is round (it was an oval at SZ 1100); the pick shot (Basil, torch at the left, his
tail inside the frame); Momo's ball-shot bubble off the third ball (fixbub keeps its spot); the small-world trio before the POP! spaced and
bigger; the subscribe beat's start moved 1.1 s later so NOW YOU KNOW! holds about 2 s; a calm bed under the end line (the last 2 s were silent).
On the draft render (Sparkle Warp placeholder) and the final (Shrink Ray): `shot_rules` on the video failed only at the kit's POP! back
(3 % / 0 % picture change: it is a transition, not a cut) -> `../qa/shot_rules.py` skips the kit's pop-back / shrink-in shots like a MOVE.
Final video: `shot_rules` ALL RULES PASS; `hold_check` longest hold 7.50 s (16.00-23.50, Heart's welcome), 0 over 10 s;
`camera_motion_check` PASS; `finish.txt` 292.07 s, -16.1 LUFS, true peak -3.2 dBTP, 0 decode errors. Visual review of the render: a contact
sheet every 2 s (146 frames), the transition frames every 0.3 s and the six cut sheets (68 cuts, every one in a gap between lines).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
-> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh`.

## Result
Uploaded 30 Nov 2026 as ww4BkS7NwrU (public, Made for Kids, the buddy thumbnail set (Pip surprised, sky-blue burst, WHICH SHAPE?),
both P4 playlists at position 17 after 1VadnajkzCU). Chapters in the description (0:00, 0:23, 0:59, 1:41, 2:16, 3:17, 3:51, 4:11);
`apply_chapters.py --only ww4BkS7NwrU`: 0 of 0. TheOneApp PR #308 (no. 17 in place + comb 17), npm test 645 pass, 3 fail (208, 636, 639:
welcome tour, as main); the merge was refused by the permission check: OPEN.

## 60 fps + chant fix, 4 Dec 2026 (`bash rerender60.sh 17`)
- Re-rendered at 60 fps (render.js already `FPS = +(process.env.FPS || 60)`), the committed `tl_p1.json` and cues kept byte-identical;
  voice clips re-made (largest length change 33 ms).
- **The one change besides the frame rate** (s3.js, the NOW YOU KNOW! card, as P4 EP4-6 and P5 EP7): the trio SAY "Now you know!" in
  their talking paintings (a hop on "Now") and the cheer bursts start when the chant ends (`nykEnd()` = u1305.end). Before the fix the
  census failed the mouth rule at u1305; after it ALL RULES PASS. Words, art, timeline, voices, music and length unchanged.
- **Live now: -QLVEowokio** (public, Made for Kids, 2026-12-04), replaced **QfiVqBOuTdk** (NEW VERSION first line, out of both P4
  playlists, Unlisted, never deleted). PLK9BW3T6kXx4 and PLPfEuT7l4KjI: index 19 in both (the old one's slot, after 1VadnajkzCU).
  Title, description, tags (14), category 27 from the live copy (`upload_ex_60.json`); buddy thumbnail `thumb_buddy.jpg`.
  set_buddy_thumbs.py: not in MAP; apply_chapters.py --only -QLVEowokio: 0 of 0.
- Checks: ffprobe 1920,1080,60/1, 17523 frames; 292.050 s vs 292.050 s at 30 fps; -16.1 LUFS, true peak -3.7 dBTP; 0 decode errors;
  mix 0 NaN; shot_rules ALL PASS (census and video); hold_check longest 7.5 s; camera_motion_check PASS; no face covered. Compare
  sheet: the same pictures (1.0-3.0/255); the live copy's YouTube frames hq1/hq2 match (3.6, 1.7), hq3 at 282.6 s falls in the chant.
