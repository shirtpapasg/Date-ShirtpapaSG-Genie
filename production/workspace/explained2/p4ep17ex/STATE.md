# P4 EP17 "Shape of Shadows: Triangular, Circular, Sundial | Can a Cone Make a Circle? | P4 EP17": the fifteenth new-style TheOneApp, Explained episode and the FIRST WITH THE COLD OPEN. STATE (30 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep17_explained_script.md`, **v4**: the cold open with a
buddy's mistake, Basil's shadow show, and its payoff; v3: the Mark Sentence cards spread out; spot the mistake with Momo's notes). The
teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put them live" (later EP15 and on; no review round).
**LIVE: RESULT_PENDING**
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
RESULT_EPISODE

## Checks (qa/)
RESULT_CHECKS

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
-> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh`.

## Result
RESULT_UPLOAD
