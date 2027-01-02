# P4 EP14 "How Do We See? Light Enters Our Eyes Directly or by Reflection | P4 Science": the twelfth new-style TheOneApp, Explained episode. STATE (30 Nov 2026)
Built line for line from the build-ready script (vault `Plans/videos/P4-new/p4_ep14_explained_script.md`, v2 with Momo's spot-the-mistake,
**v3: the Mark Sentence cards spread out**); the teacher: "so far this format is stable. Go ahead and create all the way to episode 10. put
them live" (later EP15; no review round). **LIVE: https://youtu.be/atDwlSZn5II** (30 Nov 2026 UTC; both P4 playlists after -CzXOJxsUNc, position 14; TheOneApp PR #304, entry 14B + its comb + Heart's clips for REFLECT: open, the merge was refused by the session's permission check; it carries 13B (PR #303) too). Copied from `../p4ep13ex/` (the live 13B: the key-word shelf, the P3 Mark Sentence cards,
the spot-the-mistake easel / ring / strike, the buddy thumbnail, the night void deck and the light-source art of `ep13art.js`) and changed
only here; the one shared file changed is `../thumb_p4ex.js` (an entry added for p4ep14ex). New here: `ep14art.js` (all the episode's new
code art; it is loaded after `ep13art.js` and reuses its Moon, Sun, lamp, torch, dark box and night void deck).

## The episode
4:26 (END 265.67 s, 1920x1080, 30 fps). File in RAM: `/dev/shm/p4ep14ex/p4ep14_ex.mp4` (rebuilt by `rebuild_and_upload.sh` if missing).
68 staged shots, 2 camera moves (the ZOOM IN! dive onto the desk between the lamp and the book, the SHRINK! onto the beam of sunlight). No
GLITCH, no costumes, no guest: Pip in his goggles (items_options C), Basil and Momo bare; no run poses (nobody runs; the trio ride the beam
standing). Scenes: hook (a pitch-dark study corner, only the desk's outline, HOW DO YOU SEE / THIS BOOK? from the first frame, Heart at
0.3 s; CLICK! the desk lamp comes on and the storybook is bright; the shot holds through "Now you can. But how?") + the trio beat (Pip at the
Help Desk: my eyes get used to the dark; Heart: not in TOTAL darkness: a sealed box, a black peep view, a stopwatch running: nothing can be
seen) · welcome (the trio at the Help Desk at night, the lamp and the book on it) · pick (cards 1 EYES SHINE OUT, 2 LIGHT BOUNCES INTO EYES,
3 THE BOOK GLOWS; card 1 big first, then the row) + lock-in · picks (Basil 1, Momo 2, Pip 3) · ZOOM IN! (an eye on a plain backdrop, light
rays going IN: ENTERS OUR EYES; the lamp lit and red-traced: SOURCE OF LIGHT pops; a ray lamp -> eye: DIRECTLY pops; the book in the dark:
NO light of its own; lamp -> book and bouncing off: REFLECTED, BOING!; book -> eye, the eye lights: REFLECTED LIGHT pops; Basil: my eyes
don't shine out?; ✗ eyes shine out (card 1) | ✓ light ENTERS the eyes; Momo: but WHY can I see the Moon? MOON pops) · the ride (space, the
Sun at the left and its beam, SUNLIGHT pops; SHRINK! onto the beam; Pip: never look straight at the Sun! (the trio face away from it);
WHOOSH! across space; Basil and Momo at the front; the Moon ahead, lit on the side facing the Sun: no light of its own; the beam hits it and
bounces off, BOINK!; down to the Earth; into a child's eye at the void deck at night (the hotel.js `kid()` stand-in), DING!; POP! back to
size at the void deck) · **card 1** · side by side (two paths: DIRECTLY | REFLECTED LIGHT; SUN: a source of light | MOON: reflects light,
red traces; Basil: the Moon just bounces it; a school bag at night, a torch switched on, CLICK!; SHINY STRIP | DULL CLOTH, red traces, Pip;
four rays from the strip into an eye, one weak ray from the cloth: REFLECT pops) · **cards 2 and 3** · SPOT THE MISTAKE (Momo's MY NOTES
easel: 1 "The Moon reflects light from the Sun." (the Moon and a sunbeam), 2 "The dull cloth reflects no light at all." (a swatch of the
bag's cloth); SPOT THE MISTAKE? CROSS YOUR ARMS!; the ring, 5 s; "no light at all" struck through in red, "less light" written above it in
green while Pip says why; Momo shy (oops) through the whole fix, Pip and Basil arms crossed; the cream MARK SENTENCE strip read by Basil;
YOU +1, the buddies nothing) · the answer (card 2 THE ANSWER; the whole path lamp -> book -> eye red-traced; YOU +1, Momo +1; Basil: so
I'm not a torch (a torch beside him); Pip: no light at all, we see nothing (the dark box beside him); **card 4**) · tell someone at home ·
the read-along (six words, three shots) · "Now you know!" + 4 s.
- **The Mark Sentence cards SPREAD OUT (v3, as EP12/EP13):** `msCard(i, prev)` in s3.js makes two CARD shots per card (`msIntro`: the card
  flies in over the scene's set, not yet lit, Momo pops into her coral disc and says "Say it with me!"; `msShot`: the card read, held about
  2.5 s). Placement (the script v3): card 1 (We see an object when light from it enters our eyes.) after the ride; cards 2 (Light from a
  source of light can enter our eyes directly.) and 3 (The Moon is not a source of light. It reflects light from the Sun.) after the side by
  side; card 4 (Other objects reflect light from a source into our eyes.) after the answer. All four read by Momo (the script's reader), each
  with her own "Say it with me!" (m1s..m4s). `MSC_PREV` = r109, s107, m102, a105. Footer "Primary 4 Science · Energy · Light: how we see".
- **The key-word shelf: SOURCE OF LIGHT, DIRECTLY, REFLECTED LIGHT, MOON, SUNLIGHT, REFLECT = EXACTLY the 14B spelling comb** (TheOneApp
  spell-words.js 14B), in the order first said (z103, z103b, z106, z109, r101, s107). The script listed four key words and six comb words;
  the shelf, the read-along and the comb are one list of the six (the brief). Five pairs are no. 14's verbatim (Heart's clips already in
  spell.pack); REFLECT is the script's own pair ("Shiny surfaces reflect a lot of light into our eyes."), its two clips made with the vault's
  `tools/kits/heart-spell-clips/add_spell_clips.py --check 6` (verdict: the recipe reproduces Heart's spelling voice) in the same TheOneApp
  PR. Every pair checked with heartKey against spell.json (12 of 12 lines have a clip). Two script lines are split at their sentence end
  (z103 / z103b) so SOURCE OF LIGHT and DIRECTLY each get a pop and a shot. **Every pop lands on the shelf before the next cut** (EP12/EP13
  left them flying for a moment): s3.js `window.KWLAND` lists each pop's hold and landing against the next cut (all six hold the full 2.0 s
  and land 0.18-1.94 s before the cut). The read-along reads all six (three shots: 1-2, 3-4, 5-6 + Well done!).
- **The science pictures** (`ep14art.js` `rayP`): every light ray is a straight red line with arrowheads pointing the way the light goes,
  FROM the source or the object INTO the eye, never out of it; the eye is drawn simply (no part named); the Moon is lit on the side facing
  the Sun; shiny surfaces send more rays into the eye than the dull cloth; total darkness: nothing seen. The only light "out of an eye" is
  card 1's picture (the WRONG option EYES SHINE OUT: a soft glow, no arrowheads), later shown with a ✗ at the start of its line.
- **The art is code** (`ep14art.js`, see its header): `bookP` (a storybook standing up; o.dark, o.glow), `eyeP` / `eyeIn`, `rayP`, `spaceBG`,
  `earthP`, `beamP` (a beam of sunlight to ride, streaks running forwards), `bagP` (a school bag with a reflective strip; o.lit; `STRIP_D`,
  `CLOTH_D` the trace outlines), `clockP`, `kid14` (hotel.js `kid()`, a code stand-in as in earlier P4 episodes; its gradient `hShirt` is
  defined here), `easelE14` (Momo's notes; o.lit, o.strike on "no light at all", o.fix "less light" above it), `cardPic14`, `studyCorner`.
- Files: `script.py`, `make_voice.py` (EP13's + one aligner word, lamp's), `s1.js`, `s2.js`, `s3.js`, `ep14art.js`, `sound_cues.js`,
  `fixbub.py` (the four "Say it with me!" bubbles above Momo's disc, Momo's line 2 above the easel, Basil's mark sentence, Momo's "We're
  bouncing off it!", Pip's two ride and strike lines kept at the scene's spot), `upload_ex.json`, `rebuild_and_upload.sh`, `thumb_buddy.jpg`
  (`../thumb_p4ex.js p4ep14ex`: Pip surprised, goggles whole, a purple burst (EP13 gold-orange), SEE HOW?, the storybook, a ? and an eye on
  a night-blue panel: no light path, so nothing of the answer), `qa/`, `voice_json/`.

## Checks (qa/)
Before the render: `shot_rules` ALL RULES PASS on the census (0 cuts inside a line, 0 crops, longest shot 8.78 s, 2 moves; every Basil draw
a painted `basil_*`, no code hat, Pip's goggles whole in every sample); `face_cover_scan`: no face covered.
Visual review before the render: stills every 2 s (two full passes at offsets .5 and 1.5 s, contact sheets) and spot re-checks. Fixed: the
hook's lit book showed for only 0.7 s before a cut (the hook now holds through "Now you can. But how?"; its separate wide dropped, the study
corner's wide comes at the welcome); the book on the desk covered Basil's face as he waved (face scan; the lamp and book moved left); the
trio bunched on the beam (spread); Momo's bubble over BOINK! and BOINK! in the sky (moved below the Moon, bubble kept at its spot); the
riders landing on the child's face (they now stop short; the ray goes on into the eye); the chip on the Earth (moved); the Sun -> Moon
sunbeam a grey wedge (now a real beam); the DULL CLOTH panel showing the bright strip and a trace bigger than the panel (closer, smaller
trace); two chips on top of each other in MORE REFLECTED LIGHT; BOING! on the ray and POP! on Pip (moved; two crossings of the frame edge
found by shot_rules fixed); Pip's bubble on the notes in the strike shot (the easel smaller and right, the bubble above Pip).

## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh`
-> the checks on the video. All of it, then the upload: `bash rebuild_and_upload.sh`.

On the video (render 2): `shot_rules` ALL RULES PASS (the near-duplicate test included); `hold_check` longest hold 7.25 s (the lock-in),
0 over 10 s; `camera_motion_check` PASS; `finish.txt` 265.67 s, -16.1 LUFS, true peak -3.8 dBTP, 0 decode errors, 7970 frames. Render 1 failed
two near-duplicate cuts on the picture (the pick's wide -> card 1 on the same purple stage, 34 %; the Moon ahead -> the bounce, 18 %): card
1 now stands on a warm cream backdrop and the bounce shot is drawn closer (the Moon big at the middle, a violet tint), then re-rendered.
Visual review of render 2: a contact sheet every 2 s (133 frames) and the six cut sheets (67 cuts): nothing to fix.

## Result
Uploaded 30 Nov 2026 as atDwlSZn5II (public, Made for Kids, the buddy thumbnail set, both P4 playlists at position 14 after EP13
Explained -CzXOJxsUNc). The old no. 14 oRlYkmQ8GtA stays live. `apply_chapters.py --only atDwlSZn5II`: nothing to change (the id is not in
chapters_p3.json; the chapters are in the description: 0:00, 0:20, 0:54, 1:33, 2:12, 2:56, 3:29, 3:53).
TheOneApp PR #304 (14B + the comb: source of light, directly, reflected light, Moon, sunlight, reflect; Heart's clips for REFLECT appended to
spell.pack), branched from PR #303's head `p4-13b-sources-of-light` (still open), so it carries 13B too: npm test 643 pass, 3 fail (208, 634,
637, as main). The merge was refused by this session's permission check: PR #304 is OPEN (merge #303 then #304, never deploy).
- **For EP15+:** `ep14art.js` has the light-path kit (`rayP` rays with arrowheads into an eye, `eyeP`, `bookP`, `beamP`, `spaceBG`, `earthP`);
  shadows episodes can reuse `rayP` for straight-line rays. Keep `window.KWLAND` (s3.js) so every pop lands before its cut.
