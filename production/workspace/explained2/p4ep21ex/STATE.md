# P4 EP21 "Conductors of Heat: Metal, Plastic, Trapped Air | Why Does a Pot Have a Plastic Handle? | P4 EP21": the nineteenth new-style TheOneApp, Explained episode and the fifth with the cold open. STATE (30 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep21_explained_script.md`, v6: the cold open with Pip's
hot Milo and its payoff; the four Mark Sentence cards each alone (card 1 inside the ZOOM IN! after "Wood is a poor conductor of heat, and
so is plastic...", card 2 in the side by side after Basil's plastic handle line, card 3 after the spot-the-mistake fix, card 4 after the
answer); the spot the mistake on Basil's notes; the like and subscribe end beat). The teacher (30 Nov): "once ready, you may continue for
all videos on Primary 4 following the same concepts" (no review round). The script's mentions of Pip's goggles are out of date: the
buddies wear NO items (House-Rules).
**LIVE: https://youtu.be/1Zhj_FDjRaA** (30 Nov 2026 UTC; public, Made for Kids; both P4 playlists at position 21 after EP20
g6_sm2Puky8; the old no. 21 mapO3vt31GQ stays live). TheOneApp PR #313 (no. 21 edited in place, `was: 'mapO3vt31GQ'`, comb 21 = the key
words): OPEN (this helper's merge was refused by the permission check; the main session has the teacher's standing OK to merge it).
Copied from `../p4ep20ex/` (the key-word shelf, the P3 Mark Sentence cards, the spot-the-mistake easel / ring / strike, the cold open
recipe, the subscribe beat, `noitems.js`, the 60 fps `render.js`, the buddy thumbnail entry, lib.js with buddy0 `o.held`). Shared files
used, not changed: `../transitions.js` + `../transitions_sfx.js` (style **"heat", Heat Wave**: the theme map, Heat = P4 EP18-22),
`../subscribe_end.js`, `../qa/*`, `../kit/*`. Shared file changed: `../thumb_p4ex.js` (a new `p4ep21ex` entry only).
The Help Desk by day is P4 EP11's set (bg `vd3` + `deskV3`); the kitchen and every science picture are `ep21art.js` (see its header) on
top of EP19's heat lines (`heatLine19`, wrapped as `HL21`: a growing line shorter than 6 px draws nothing, no NaN), `vessel19`, and EP20's
`burner20`, `pawUp20`, `iceCube20`.

## THE COLD OPEN AND THE PAYOFF (how EP21 builds them)
- **Pip holds the spoon with his plain sitting painting.** Pip's SITTING (talking) painting (`spr/pip_sit_closed.png`) has both paws
  curled in front of his tummy; the paw on the viewer's right is a small fist at sprite pixel (612, 425). Pip is a small chinchilla, so he
  sits ON the kitchen table (the table top is the floor of every kitchen shot; Basil and Momo stand on it too) beside a green mug of hot
  Milo that is a quarter of his height. `s1.js pipStir()` draws Pip (keepPose + noreact: a speaking Pip keeps the sitting painting, which
  lip-syncs), then the mug's back, then the spoon (`ep21art.js stir21`: its handle's top in the fist, from `sprPt`, its bowl circling in the
  drink: the stirring IS the action and the small life), then the mug's front, so the near rim hides the bowl in the drink. No hops for a
  Pip with the spoon (a hop would lift the fist off the handle).
- **script.py:** scene `hook` = `("wait", .8)` first (the first frame plays before anyone speaks), o001 Pip ("Metal spoon for hot Milo.
  Plastic melts easily, so it would get hot fast!"), o002 Basil "Pip, what are you doing?", o003 Momo (her own idea: never wood, wood
  burns in a campfire), o004 Basil doubts ("Hmm. Interesting choice."); scene `welcome` = Heart's h004 ("Hello, I'm Heart! Hmm... why does
  a pot have a plastic handle? Let's investigate!"). The cold open hides the shelf, so METAL and PLASTIC pop at their first saying where
  the shelf shows: Heart's l102 in the pick ("...: metal, plastic and wood."). The payoff is its own scene `payoff` after card 4:
  `("mark", "ystir")` (STIR-STIR!, then the chip "plastic handle: COOL to hold"), then y101 "So THAT's how! The plastic spoon stays cool to
  hold. Heat flows through it slowly!".
- **Frame 0 (shot 1, INS):** the kitchen (blurred), Pip big on the table stirring with the metal teaspoon, the violet plastic spoon pushed
  aside on the table; WHY DOES A POT HAVE / A PLASTIC HANDLE? slammed in by frame 0 and CLINK-CLINK! in the air from frame 0. The Milo was
  poured by an adult before the scene: no kettle, no stove, no flame anywhere in the kitchen.
- **The others arrive by a cut** (shot 2 WIDE: Basil and Momo already standing on the table at the right), one close-up each (shots 3-4),
  then Heart's wide (shot 5).
- **The payoff (shot 59, a WIDE: the scene opens on its wide):** the same kitchen and mug; Pip stirs with the plastic spoon (STIR-STIR!),
  the metal teaspoon resting on a saucer; "plastic handle: COOL to hold".
- **The spot the mistake is a different misconception** (Basil writes "My woollen sweater gives heat to my body." -> "slows down the heat
  flowing out of my body"; the doodle's heat lines point INTO the sweater until the green rewrite, then OUT); Basil picked right (card 1),
  Pip (the cold-open buddy) picked his wrong idea (card 2), Momo picked 3 (her cold-open wood idea).

## The episode
Scenes: the cold open · welcome · pick (the wax-rod test on the Help Desk: three rods of the SAME SIZE, metal, plastic, wood, in a glass
trough of hot water, a wax blob on each; METAL and PLASTIC pop; 1 METAL · 2 PLASTIC · 3 WOOD cards, each a rod in hot water) + lock-in ·
picks (Basil 1, Pip 2, Momo 3) · ZOOM IN! (move 1: the dive onto the rods' bottom ends in the hot water; heat lines from the water INTO each
rod's bottom; the metal rod alone, heat climbing, HOTTER PART · COOLER PART; the metal rod across the frame, heat racing along it, red-traced:
GOOD CONDUCTOR OF HEAT pops; the wooden and plastic rods, heat creeping, red-traced: POOR CONDUCTOR OF HEAT pops; card 1; Momo with a metal
and a wooden spoon in a jar; the two spoons on palm-up paws, both 30 °C: heat leaves the paw QUICKLY along the metal one, SLOWLY into the
wooden one, "feels COLDER") · the ride (move 2: Heat Wave shrink to the foot of the rods; Pip takes the metal rod; ZOOM! up it on a heat
ribbon; its wax MELTING, DRIP!; Basil and Momo CREEP... up the wooden rod; its wax STILL SOLID (traced); "Still solid! Time to get out!
POP!"; Heat Wave POP! back) · side by side (the three rods after the same time: METAL most wax melted · PLASTIC some · WOOD least, each
wax traced; the pot on the gas ring: heat lines through the metal into the soup, POT: METAL; the handle close, traced, HANDLE: PLASTIC,
Basil the host) · card 2 · TRAPPED AIR (wool fibres close, the air pockets traced; TRAPPED AIR pops) · WOOLLEN SWEATER | COTTON SWEATER ·
the polystyrene box of fish at the wet market (Momo the host) · spot the mistake (Basil's notes; YOU +1) · card 3 · the answer (card 1;
the metal rod, its wax melted; YOU +1, Basil +1; Momo, then Pip) · card 4 · THE PAYOFF · tell someone at home (the kitchen) · the
read-along (five) · "Now you know!" (about 2 s) · the like and subscribe beat.
- **Mark Sentence cards:** four, read by Pip (his purple disc), each with his own "Say it with me!", EACH ALONE: card 1 inside the ZOOM IN!
  straight after z105 (1:26), card 2 straight after Basil's s103 (2:27), card 3 after the spot-the-mistake score (3:25), card 4 after the
  answer (3:57); each intro drawn LIVE over its own set, never the shot just before it (card 1 the Help Desk wide, card 2 the pot, card 3
  the sweaters, card 4 the wax results). Footer "Primary 4 Science · Energy · Heat: good and poor conductors of heat"; highlights as the
  script (METALS · PLASTIC · WOOD; PLASTIC HANDLE · POOR CONDUCTOR OF HEAT; NOT ... QUICKLY · POOR CONDUCTORS OF HEAT; QUICKLY · GOOD
  CONDUCTORS OF HEAT).
- **The key-word shelf = EXACTLY P4 comb 21 (TheOneApp):** METAL and PLASTIC (l102), GOOD CONDUCTOR OF HEAT (z104), POOR CONDUCTOR OF HEAT
  (z105), TRAPPED AIR (s104); the five pairs verbatim from the old no. 21 comb: `add_spell_clips.py --dry-run`: 5 pairs, 10 lines, 10
  already have Heart's clip, 0 to record. `window.KWLAND`: every pop holds 2.0 s and lands before its cut (lands 31.46 / 32.08 / 79.10 /
  83.03 / 164.27 s, cuts 32.17 / 32.17 / 79.98 / 86.68 / 164.53 s).
- **No items:** `noitems.js`; Pip without goggles, Momo plain (her orange v2 paintings), Basil plain; nothing code-drawn on anyone (the
  spoon is a prop in Pip's fist, not an item worn).
- **Fixes from the visual review before the render** (stills every 2 s, 146 frames, then each fixed shot again, then a second pass offset
  1 s, 145 frames): a rename for name clashes (RW was ep11art's; the rods' constants are RX21 / RL21 / RW21 / ROD21 / KINDS21) broke three
  on-screen words ("METAL ROD21": restored); heat lines growing from zero length drew NaN paths (HL21 guard); the card pictures' wax cut off
  by the card's picture box (shorter rods); the Help Desk wide had Momo in front of the trough and Pip cut at the right edge (shot_rules:
  Pip's face outside the frame in 4 shots and the card-1 intro set): both moved right/left; the ZOOM IN!'s first insert cut the rods' bottom
  ends off the frame (the point of the line: re-framed 1.5x); the metal rod's wax cut at the top (shorter); three stacked heat lines on the
  lying metal rod read as a tangle (two, spaced); the wooden and plastic rods' wax under the shelf pills, the WOOD chip under the POOR
  CONDUCTOR OF HEAT pop (rods shorter and moved left, chips lower); the spoons in Momo's jar stood bowl-down (bowls up); the two-spoon insert
  drew the paws' forearms across both panels and the spoons off the palms (redrawn: each spoon lies across a palm, the paw clipped to its
  panel, the heat lines run along the handle; the chips out from under the shelf); Pip's ride up the metal rod ended under the score pill
  (lower slope); the melting-wax insert (the drips scaled to a giant U; Pip now on the heat ribbon beside the rod top); the ride's goodbye
  had the plastic rod hanging in mid-air (all three rods stand to the trough's floor, the trio between them); the wax results' labels
  overlapped each other and the shelf (the rods spaced wider, part tags with plain lines); the wool's red traces sat off the air pockets
  (an almost-closed SVG arc puts its centre anywhere: two half arcs now) and the AIR chip sat on the logo; the COTTON SWEATER chip under
  the shelf and a heat line off the frame bottom (chips at the bottom, shorter lines); the POLYSTYRENE tag under the shelf; CREEP... off the
  frame edge (shot_rules); the easel's sweater doodle kept its wrong inward heat lines after the fix (they turn outward with the green
  rewrite).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
(60 fps) -> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh` (it also stops unless ffprobe reads
1920,1080,60/1). One voice line (p102) did not align with "Two. Plastic." / "Two. Plastic!" (pocketsphinx); "Two: plastic." aligns.

## THE PRE-UPLOAD CHECKLIST (vault `Reference/Explained-Checklist.md`, copied and filled before the upload)
Evidence: the stills (scratchpad `ep21x/`: `sh/` every 2 s before the render (146 frames) and `sh2/` offset 1 s (145 frames), `fx/` every
fixed shot, `v1/vsheet_*` every 2 s from the first render, `cut/cutsheet_*` two frames per cut (67 cuts) from the final render), `qa/`
(every check's output), the ffprobe line.
1. **Cold open: PASS.** 0:00 Pip on the kitchen table stirs his hot Milo with a metal teaspoon (held in his sitting painting's fist, the
   bowl circling in the drink), the plastic spoon pushed aside (shot 1; WHY DOES A POT HAVE / A PLASTIC HANDLE? and CLINK-CLINK! in frame 0,
   so the question is on screen inside 5 s); his line (o001, 1.0 s: plastic melts easily, so it would get hot fast); Basil "Pip, what are
   you doing?" (6.6 s); Momo agrees with her wood idea, Basil doubts; Heart: "Hello, I'm Heart! Hmm... why does a pot have a plastic
   handle? Let's investigate!" (h004, 16.4 s); his mistake leads to the pick (Pip picks 2). Safe: the Milo poured by an adult before the
   scene, no kettle, stove or flame in the kitchen.
2. **The pick: PASS.** Three numbered cards (1 METAL · 2 PLASTIC · 3 WOOD, each a rod in hot water with its wax blob), the ring (6 s +
   bell, 7.2 s scene), LOCKED IN!, the four-face score bar from the pick to the answer; the buddies reveal after the viewer with one line
   each (Basil 1, Pip 2, Momo 3); the cold-open buddy picks his wrong idea; the wrong idea rotates (EP19 Momo, EP20 Basil, EP21 Pip).
3. **ZOOM IN! (move 1): PASS.** The dive onto the rods' bottom ends in the hot water (shot 15); one idea at a time, lit / traced /
   labelled: heat lines INTO each rod's bottom; HOTTER PART · COOLER PART part tags with plain lines; the metal rod red-traced (GOOD
   CONDUCTOR OF HEAT); the wooden and plastic rods red-traced (POOR CONDUCTOR OF HEAT); the two spoons, both 30 °C.
4. **The ride (move 2): PASS.** Heat Wave shrink in and POP! back (`TRS = "heat"`, the theme map: Heat); `shot_rules`: moves 2;
   `camera_motion_check` RESULT: PASS (moving shots 0 of 2 allowed outside the kit's two).
5. **Side by side: PASS.** The three rods after the same time (METAL most · PLASTIC some · WOOD least wax melted, each wax red-traced, part
   tags with plain lines); WOOLLEN SWEATER | COTTON SWEATER (labels, "more trapped air: heat flows out SLOWLY" | "less trapped air: heat
   flows out faster"); the pot (POT: METAL) and its handle (red-traced, HANDLE: PLASTIC).
6. **Spot the mistake: PASS.** Basil's MY NOTES easel, one real mistake ("My woollen sweater gives heat to my body.": a different
   misconception from the cold open's "melts easily = gets hot fast"); "Spot the mistake? Cross your arms!" and the ring (5 s count +
   bell); red strike through "gives heat to my body", then the green "slows down the heat flowing out of my body"; Basil worried in the
   ring and shy (oops) in every later shot of the beat; YOU +1, the buddies nothing (SCORE4 [1, 0, 0, 0] at the coin).
7. **The answer and the score: PASS.** Card 1 (THE ANSWER stamp), the metal rod with its wax melted and heat lines up it; YOU +1, Basil +1
   (2 : 0 : 0 : 1).
8. **Say it with me: PASS.** Four P3 Mark Sentence cards, one sentence each, "1 of 4" ... "4 of 4", read by Pip (never Heart), each with
   his own "Say it with me!"; each alone right after the line or beat that shows its idea: card 1 after z105 (1:26), card 2 after Basil's
   handle line (2:27), card 3 after the spot-the-mistake score (3:25), card 4 after the answer (3:57); never two back to back (cut sheet:
   each card's neighbours are other beats).
9. **The key-word shelf: PASS.** Top right under the score pill; the pills are exactly comb 21 (METAL, PLASTIC, GOOD CONDUCTOR OF HEAT,
   POOR CONDUCTOR OF HEAT, TRAPPED AIR), each pops with the "term" chime, holds 2.0 s and lands before the next cut (KWLAND: lands 31.46 /
   32.08 / 79.10 / 83.03 / 164.27 s, cuts 32.17 / 32.17 / 79.98 / 86.68 / 164.53 s).
10. **The close: PASS.** The payoff (4:06: the kitchen wide, STIR-STIR!, then Pip close stirring with the plastic spoon, the metal
   teaspoon on a saucer, "So THAT's how!", "plastic handle: COOL to hold"); "Tell someone at home!"; the read-along (five); "Now you know!"
   held 2.2 s (281.6 -> 283.7) before the like and subscribe beat for grown-ups (`../subscribe_end.js`).
11. **Thumbnail: PASS.** Momo (her plain painting, no items) big at the left, surprised; a saturated lime burst; WHY PLASTIC? (no
   answer); a metal pot with its long plastic handle and a ? (no heat lines); the buddy and the colour differ from EP20 (Pip, icy teal).
   `thumb_buddy.jpg`.
12. **No items: PASS.** `noitems.js`; the stills and sheets: Pip without goggles, Momo plain, Basil plain, only the teacher's paintings
   (shot_rules: every Basil draw `basil_*`, no code-drawn hat); the spoon is a held prop in Pip's fist, not worn; while he stirs Pip keeps
   his sitting painting (keepPose + noreact); no broken or cut-off parts seen on any buddy shot.
13. **Shots and timing: PASS.** `shot_rules` ALL RULES PASS on the census and on the video (0 cuts inside lines, 0 cropped faces /
   bubbles / sound-words, longest shot 8.17 s, no near-duplicate cut, no frozen pose or still raised arm); every line under 8 s (longest
   6.23 s, h004); `hold_check` longest hold 8.00 s, 0 over 10 s; `face_cover_scan`: no face covered; sound-words inside the frame, off
   faces.
14. **The file: PASS.** ffprobe `1920,1080,60/1,17463` (291.05 s); -16.1 LUFS, true peak -3.8 dBTP, 0 decode errors; music under the
   whole episode (the beds cover every scene, a soft calm bed under both countdown rings, the BLAST under "Now you know!" as EP20; no NaN,
   quietest second of the mix -29.1 dB).
15. **Science: PASS.** The three rods are the same size in the same hot water; heat flows from the hot water into each rod's bottom and up
   it from the hotter part to the cooler part; the wax on the metal rod melts first (metal most, plastic some, wood least); metal is a good
   conductor of heat, plastic and wood are poor conductors of heat (heat flows through them slowly, never "stops"); the spoons at the same
   temperature, heat leaving the paw quickly into the metal one; the pot is metal (heat lines through its base into the soup), its handle
   plastic (stays cool to hold); air is a poor conductor; wool has more trapped air than cotton, every sweater heat line points OUT of
   the body (the sweater gives no heat); a polystyrene box has lots of trapped air; no particles; the only number drawn is 30 °C, as said.
16. **Spelling list: PASS.** Five words, all real key words, the old no. 21 comb's pairs verbatim; `add_spell_clips.py --dry-run`: 5 pairs,
   10 lines, 10 already have Heart's clip, 0 to record; no sentence holds another form of its word (spell-complete test passes).
17. **Title: PASS.** "Conductors of Heat: Metal, Plastic, Trapped Air | Why Does a Pot Have a Plastic Handle? | P4 EP21" (97 characters).
18. **Upload: PASS.** A new upload (no replaces / retire_old), public, Made for Kids (set by explained_upload.py); `--check`: both P4
   playlists at position 21 right after the live EP20 g6_sm2Puky8; chapters in the description (8, every one at least 10 s), the grown-ups
   line after the first paragraph.
19. **App: PASS.** TheOneApp no. 21 edited in place (`was: 'mapO3vt31GQ'`, eight moments, the old keys moved: O.conductors, lab:p4-7-2,
   M-02, M-04, mix:heat:2, mix:heat:6, M-05, mix:heat:1, lab:p4-7-4), comb 21 = the five key words; npm test 645 pass, 3 fail (208, 636,
   639: as main); the website never deployed; PR #313 opened (the merge was refused by the permission check: left open for the main session).


## Result
4:51 (291.05 s, 1920x1080, **60 fps**, 17463 frames), 68 staged shots, 2 camera moves. Uploaded 30 Nov 2026 as **1Zhj_FDjRaA**
(public, Made for Kids, the buddy thumbnail: Momo, lime burst, WHY PLASTIC?), both P4 playlists at position 21 right after EP20
g6_sm2Puky8. Chapters in the description (0:00, 0:23, 1:02, 1:46, 2:16, 2:53, 3:34, 4:06); `apply_chapters.py --only 1Zhj_FDjRaA`: 0 of 0.
Checks on the final video: shot_rules ALL PASS; hold_check longest 8.00 s, 0 over 10 s; camera_motion_check PASS; face_cover_scan no face
covered (census); -16.1 LUFS, true peak -3.8 dBTP, 0 decode errors; ffprobe 1920,1080,60/1. The first render failed two checks on the
video only and was not uploaded: a 10.5 s hold and a near-duplicate cut at 246-257 s (the payoff's kitchen wide, 8.7 s, cut straight to
the "Tell someone at home!" kitchen wide: one picture). The payoff is now its kitchen wide (STIR-STIR!, 2.0 s) and then Pip close for
his line (the first frame's framing with the plastic spoon and the teaspoon on a saucer); re-rendered, all checks pass.

## 60 fps + chant fix, 4 Dec 2026 (`bash rerender60.sh 21`)
- Re-rendered at 60 fps (render.js already `FPS = +(process.env.FPS || 60)`), the committed `tl_p1.json` and cues kept byte-identical;
  voice clips re-made (largest length change 21 ms). Built twice: the first final (04:21 UTC) was lost when the container restarted
  (/dev/shm wiped) while it waited for the 08:00 UTC quota reset; the rebuild gave the same frames, duration and checks.
- **The one change besides the frame rate** (s3.js, the NOW YOU KNOW! card, as P4 EP4-6, EP17-20): the trio SAY "Now you know!" in
  their talking paintings (a hop on "Now") and the cheer bursts start when the chant ends (`nykEnd()` = u1305.end). Before the fix the
  census failed the mouth rule at u1305; after it ALL RULES PASS. Words, art, timeline, voices, music and length unchanged.
- **Live now: 8efHsNifk5Q** (public, Made for Kids, 2026-12-04), replaced **1Zhj_FDjRaA** (NEW VERSION first line, out of both P4
  playlists, Unlisted, never deleted). PLK9BW3T6kXx4 and PLPfEuT7l4KjI: index 23 in both (the old one's slot, after OdkGFrAAH_g).
  Title, description, tags (13), category 27 from the live copy (`upload_ex_60.json`); buddy thumbnail `thumb_buddy.jpg` (matches the
  live one, 0.11/255). set_buddy_thumbs.py: not in MAP; apply_chapters.py --only 8efHsNifk5Q: 0 of 0.
- Checks: ffprobe 1920,1080,60/1, 17463 frames; 291.050 s vs 291.050 s at 30 fps; -16.1 LUFS, true peak -3.6 dBTP; 0 decode errors;
  mix 0 NaN; shot_rules ALL PASS (census and video); hold_check longest 8.0 s; camera_motion_check PASS; no face covered. Compare
  sheet: the same pictures (1.1-2.0/255); the live copy's YouTube frames hq1-3 are the same shots (2.1, 10.4, 1.3; hq2 looked at: the
  same art, the camera a moment apart).
