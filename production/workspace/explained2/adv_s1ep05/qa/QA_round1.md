# Adventure S1 EP5 (2D): QA round 1 (17 Dec 2026)
The independent QA's verdict on the first build (commit f659236b): **PASS WITH FIXES**. Times are in the FULL file (body = full - 18.021 s).
No spoken wording changes, except the subscribe line of item 4. What was done about each item is in STATE.md ("v2").

## Must-fix
1. **The cheese insert (7:47.7-7:54.2) shows the method wrongly.** Then: a knife with no hand cut the mould off at its edge, the 2.5 cm
   bracketed slab stayed on the kept block, nothing went in a bin. Wanted: Uncle Lim's hand makes ONE cut at least 2.5 cm from the edge of
   the spot, round and below it; the whole end piece (spot + margin + the cheese under it) carries the 2.5 cm bracket and goes into a bin;
   the kept block is all clean yellow. Hold the small print longer into the montage ("soft cheese and cooked food: throw it away" is
   nowhere else).
2. **The HOORAY! burst covers Adi's face at 9:20.10-9:20.85.** Move it to the empty wall above his raised hand. Extend face_cover_scan to
   every guest face (Ah Ma, Adi, the nurse, the Supplier, the ranger, the villagers) and re-run it on the whole episode.
3. **A pronunciation test clip for the teacher** (scratchpad `adv_ep05/test_clip_names.mp4`, about 30-45 s): Heart saying "Pulau Ubin";
   "Ah Ma" and "Adi"; one line each from the Ah Ma, Adi and nurse voices; one line with "fungi".
4. **The like-and-subscribe ending before the end card**: Heart says "Grown-ups, if this helped, like and subscribe for the next
   adventure!" over `explained2/subscribe_end.js` (about 5 s).
5. **Pip's plan board (2:51.2-2:58.1)**: DRY · COOL · OPEN AIR readable for only 0.4-1.2 s. All three words readable for at least 2 s.
6. **Ride 2 (3:52.8-3:55.8)** mixes TWINKLE, Bubble Pop and a WHOOSH that touches the microscope: a clean Sparkle Warp in, as ride 1.
7. **Intro swap**: `swap_intro.sh` also shifts the full .srt by the measured real intro length (the body starts at +18.021 s, not
   18.000); the intro encoded with the body's colour tags (tv / bt470bg); then a full decode and loudness check.

## Nice-to-have (do them)
- **Bubbles on the prop being discussed** (move): bread 1:22-1:24; spore case 1:54; fan head 2:10; split screen 7:38.6; the cheese
  7:42-7:47 (the worst); Ah Ma's cup 9:26-9:27. Widen the narrow 4-line columns (e.g. 2:51.7, about 7:00).
- **Floating props**: clipboard 0:34-0:36; loudhailer 4:28-4:30; cheese wedge 7:54; knife 8:10; bottle 8:28-8:30; rolls 9:10 and
  9:30-9:32.
- **Props out of scale**: the ISLAND SPRING bottles at 4:22 as tall as people; the cheese block at 7:24 about 1.5x Uncle Lim.
- **Text overflow**: ANTI-FUZZ SPRAY label (about 3:01-3:05); "FLOUR" on its sack, which also hides the "? BREAD" pill (7:00-7:02);
  "FERRY: BACK TODAY" (9:56.75-9:58).
- **Text cut by the frame**: GERM ZAPPER can 6:38; "EASY TO UPGRADE" 8:38-8:42; COMMUNITY HALL sign 9:10 and 9:19-9:21.
- **Bubbles**: the "Ah / Ma" line split at 6:38; the small-print pill touching the stand-in tag at 4:22-4:27.
- **Acting**: Pip angry, not grinning (4:16-4:18); Momo grabs GLITCH's arm (6:20-6:25); Ah Ma over her trays (6:15-6:19) and slicing
  the blue cheese (7:57.5); Basil pats GLITCH where PAT PAT plays (9:54.5-9:56.5); no Adi lookalike in the 8:12-8:14 montage.
- **Captions**: merge the orphan cues #7, #32, #35, #113, #116 into their neighbours; start cues #8, #29, #36 with their voice.
- **Voices**: re-generate (same words) GLITCH's "Error. Error." (5:31.5, heard as "Narrow"), "All germs" (6:09.1, heard as "Old germs")
  and Basil's "The yeast did it!" (9:11.3, "The" swallowed) if a cleaner take exists.
- **Small picture points**: the bolt edge in the sticker-peel (10:20-10:22) more visible; no orange "?" on "? BREAD" (6:59) or at 10:21
  (another marker).

## Left for the teacher (not changed)
The counter gap at 6:14-6:21 (whether Ah Ma counts as the counter); "Rods, balls, spirals"; "OPEN AIR"; how "fungi" is said; the
stand-in looks and voices; the rest of the section 6 ending.
