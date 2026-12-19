# P4 EP13 "Sources of Light: Natural and Man-Made | Which Things Make Their Own Light? | P4 Science": the eleventh new-style TheOneApp, Explained episode. STATE (30 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep13_explained_script.md`, v2 with Pip's spot-the-mistake,
**v3: the Mark Sentence cards spread out**); the teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put
them live" (later EP15; no review round). **LIVE: https://youtu.be/-CzXOJxsUNc** (30 Nov 2026 UTC; both P4 playlists after qGGT8SioHv0,
position 13; TheOneApp PR #303, entry 13B + its comb: open, the merge was refused by the session's permission check). Copied from `../p4ep12ex/` (the live 12B: the key-word shelf, the P3
Mark Sentence cards, the spot-the-mistake easel / ring / strike, the buddy thumbnail) and changed only here; the one shared file changed is
`../thumb_p4ex.js` (an entry added for p4ep13ex). New here: `ep13art.js` (all the episode's code art).

## The episode
4:32 (END 271.97 s, 1920x1080, 30 fps). File in RAM: `/dev/shm/p4ep13ex/p4ep13_ex.mp4` (rebuilt by `rebuild_and_upload.sh` if missing).
72 staged shots, 2 camera moves (the ZOOM IN! dive onto Pip's torch, the SHRINK! onto the firefly's back). No GLITCH, no costumes, no
guest: Pip in his goggles (items_options C), Basil and Momo bare; no run poses (nobody runs; the trio ride the firefly standing).
The void deck is at NIGHT all episode (`nightBG`: the baked vd3 through an sRGB colour-matrix filter `e13Night`, the four ceiling lamps
glowing on top). Scenes: hook (drawn in code: the night sky, HDB blocks with lit windows, the full Moon, a pillar with a mirror that
flashes, a firefly on a hedge leaf, a torch beam; WHICH ONES MAKE / THEIR OWN LIGHT?; chips the Moon, a mirror, a firefly, a torch;
Heart at 0.2 s) + the trio beat (Pip switches on the torch on the desk, CLICK!; "Um... much better.") · welcome · pick (the three things
at night, SOURCE OF LIGHT pops; cards 1 THE MOON, 2 A MIRROR, 3 A FIREFLY, dim until named, FIREFLY pops) + lock-in (a glowing ? in the
ring) · picks (Momo 1, Basil 2, Pip 3) · ZOOM IN! (the torch on a plain backdrop: LIGHT is a form of ENERGY, ENERGY pops; the lit bulb
red-traced, gives out its own light, SOURCE OF LIGHT; NATURAL (the Sun over trees, NOT made by people); the Sun, the stars, lightning as
three tiles, each red-traced, CRACKLE!, LIGHTNING pops; Momo: but WHAT...; MAN-MADE (a torch, a lamp, a candle flame on a shelf, each
outline red-traced); Basil and his hand mirror (FLASH!); the mirror in a dark room (black: nothing), a lamp comes on, its light reaches
the mirror and bounces back; **cards 1 and 2**; Pip: and fireflies?; a firefly blinks on a leaf, BLINK!) · the ride (the trio by the
hedge at night, the firefly on a leaf; SHRINK! onto its back; over a mangrove at night (prop roots in the water, trees twinkling with
fireflies), BZZZ!; Momo and Basil and the tail going on, off, on with her words, BLINK! BLINK!; the tail red-traced, LIVING LIGHT label;
a mangrove tree full of fireflies (Basil); the trio among flying fireflies (natural, nobody made them glow); an anglerfish with its
glowing lure in the deep sea; back on the hedge leaf, POP!) · side by side (the sorting board NATURAL | MAN-MADE; SUN vs LAMP, LIGHTNING vs
TORCH (outlines red-traced); the column headings light up (Momo); FIREFLY vs CANDLE FLAME; THE DARK BOX TEST: two closed boxes, a peep
hole each; through the holes: the firefly glows (SOURCE OF LIGHT), the mirror: nothing to see (NOT A SOURCE); Basil: borrowing light,
oops; **cards 3 and 4**) · SPOT THE MISTAKE (Pip's MY NOTES easel: 1 "Light is a form of energy." (a torch with rays), 2 "A shiny spoon is
a source of light." (a spoon, a sparkle); SPOT THE MISTAKE? CROSS YOUR ARMS!; the ring, 5 s; "is" struck through in red, "is not" written
above it in green (Heart says why); Pip shy (oops) through the whole fix, Momo and Basil arms crossed; the cream MARK SENTENCE strip read
by Momo; YOU +1, the buddies nothing) · the answer (card 3 THE ANSWER; cards 1 and 2: not a source of light, no light of their own; YOU
+1, Pip +1; Momo: the Moon isn't a source of light? (surprised); the Moon lit by the Sun from the side, next time!; **card 5**) · tell
someone at home · the read-along (six words, three shots) · "Now you know!" + 4 s.
- **The Mark Sentence cards SPREAD OUT (v3, as EP12):** `msCard(i, prev)` in s3.js makes two CARD shots per card (`msIntro`: the card flies
  in over the scene's set, blurred, not yet lit, Basil pops into his teal disc and says "Say it with me!"; `msShot`: the card read, held
  about 2.5 s). Placement (the script v3): cards 1 (Light is a form of energy.) and 2 (A source of light gives out its own light.) at the
  end of ZOOM IN!, before Pip's lead-in "Um... and fireflies?"; cards 3 (natural sources) and 4 (man-made sources) after the side by side;
  card 5 (The Moon and a mirror are not sources of light.) after the answer. All five read by Basil (the script's reader), each with his
  own "Say it with me!" (m1s..m5s; the brief: one per card). `MSC_PREV` = z109, m101, s107, m103, a105.
- **The key-word shelf: SOURCE OF LIGHT, FIREFLY, ENERGY, NATURAL, LIGHTNING, MAN-MADE = EXACTLY the 13B spelling comb** (TheOneApp
  spell-words.js 13B), in the order first said (l102, l102b, z102, z104, z105, z107). Every word + sentence pair is no. 13's comb verbatim
  (Heart's clips already in spell.pack: checked with heartKey against spell.json; the script's own two sentences for natural and energy had
  no clips, so no. 13's sentences are used). No new clips were needed. The read-along reads all six (three shots: 1-2, 3-4, 5-6 + Well
  done!), `window.KWRC = { y0: 170, gap: 88, max: 1.5 }`. Keep labels out of x > 1400, y < 430 (the shelf).
- **The art is code** (`ep13art.js`, see its header): `fireflyP` (side view, a real beetle: dark wing covers with pale edges, an orange-pink
  head shield with a dark spot, the light organ at the tail end; o.lit, o.fly), `fireflyTopY` (where the riders stand), `leafP`, `moonP`,
  `sunP`, `starP`, `boltP` / `BOLT_D`, `torchP` / `TORCH_D`, `lampP` / `LAMP_D`, `candleP` / `CANDLE_D` (the `_D` paths are the outlines the
  red traces follow), `mirrorP` (o.shine, o.dark), `spoonP`, `anglerP` (an anglerfish with its glowing lure; `fishP` is art22.js's),
  `deepSea`, `mangroveTree` / `mangroveW` (the ride world; the fireflies in a tree flash together), `darkBox` / `peepView`, `easelE13`
  (Pip's notes; o.lit, o.strike on "is", o.fix "is not" above it), `cardPic13`, `nightBG`.
- Files: `script.py`, `make_voice.py` (EP12's, unchanged), `s1.js`, `s2.js`, `s3.js`, `ep13art.js`, `sound_cues.js`, `fixbub.py` (the five
  "Say it with me!" bubbles above Basil's disc, Pip's line 2 above the easel, Momo's mark sentence inside the frame kept at the scene's
  spot), `upload_ex.json`, `rebuild_and_upload.sh`, `thumb_buddy.jpg` (`../thumb_p4ex.js p4ep13ex`: Basil surprised, a gold-orange burst
  (EP12 magenta), OWN LIGHT?, the Moon beside a glowing firefly on a leaf on a night-blue panel), `qa/`, `voice_json/`.

## Checks (qa/)
Before the render: `shot_rules` ALL RULES PASS on the census (0 cuts inside a line, 0 crops, longest shot 8.92 s, 2 moves; every Basil
draw a painted `basil_*`, no code hat, Pip's goggles whole); `face_cover_scan`: no face covered.
Visual review before the render: stills every 2 s (two full passes at offsets .5 and 1.5 s, contact sheets) and spot re-checks. Fixed: the
night filter was too weak in linearRGB (now sRGB, a real night); the hook's Moon behind the title words and its chips overlapping (the
Moon moved down between the blocks); CRACKLE! and BLINK! over the shelf (moved); the man-made red traces were boxes (now the real
outlines: TORCH_D, LAMP_D, CANDLE_D; the firefly an ellipse); Pip's notes read "isa" (SVG ate the space after the struck word); the notes'
drawings at the paper's edge; the sorting board under the shelf (smaller, further left); the firefly's flying wings hung below its body
(now above its back); a plain black frame in the dark room (a chip "a mirror in a dark room"); Momo's raised arm held 4.8 s on the
firefly (shot_rules; now sitting); Basil out of frame in his mirror close-up and in the spot MED (moved in).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
-> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh`.

On the video (the first render): `shot_rules` ALL RULES PASS (the near-duplicate test included); `hold_check` longest hold 7.25 s (the
lock-in), 0 over 10 s; `camera_motion_check` PASS (1 moving shot of 2 allowed); `finish.txt` 271.97 s, -16.1 LUFS, true peak -3.7 dBTP,
0 decode errors, 8159 frames. Visual review of the render: a contact sheet every 2 s (136 frames) and the six cut sheets (71 cuts): nothing
to fix. Known, left: each key-word pop in the pick (SOURCE OF LIGHT, FIREFLY) is still flying to the shelf for a moment after the cut
into the next shot (as EP12's VARIABLE); nothing is covered for long.

## Result
Uploaded 30 Nov 2026 as -CzXOJxsUNc (public, Made for Kids, the buddy thumbnail set, both P4 playlists at position 13 after EP12
Explained qGGT8SioHv0). The old no. 13 XDLRqeMHpF0 stays live. `apply_chapters.py --only -CzXOJxsUNc`: nothing to change (the id is not in
chapters_p3.json; the chapters are in the description: 0:00, 0:13, 0:47, 1:45, 2:19, 3:00, 3:33, 4:00).
TheOneApp PR #303 (13B + the comb: source of light, firefly, energy, natural, lightning, man-made; no new Heart clips: every pair is no.
13's), branched from PR #302's head `p4-12b-hypothesis` (still open), so it carries 12B too: npm test 643 pass, 3 fail (208, 634, 637, as
main). The merge was refused by this session's permission check: PR #303 is OPEN (merge #302 then #303, never deploy).
- **For EP14+:** the night void deck (`nightBG`) and the light-source art in `ep13art.js` (Moon, Sun, torch, lamp, candle, mirror) suit
  the Light episodes; copy what is needed into the next episode's own art file. Text drawn after a struck word must not start with a space
  (SVG drops it): place it with tw(" ").
