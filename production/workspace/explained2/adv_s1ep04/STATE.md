# TheOneApp, ADVENTURE S1 EP4 "The Prickly Patient" (the pilot): THE ~30 s TEST CLIP. STATE (1 Dec 2026)
The teacher approved the Adventure plan and the pilot outline on 1 Dec 2026 ("ok": all twelve recommendations; vault
`Plans/videos/Adventure/00_series_plan.md`, `pilot_outline.md`). The series rule: outline -> **a ~30 s test clip (THIS)** -> the full build,
each locked by the teacher's OK. **Built: the pilot's opening, 0:00 to the title slam, 43.2 s** (from the pilot script, vault
`Plans/videos/Adventure/s1_ep04_prickly_patient_script.md`). **NOT uploaded; nothing on YouTube or in TheOneApp changed. The full episode is
NOT built** (it waits for the teacher's OK on this clip and for Spike's 6 paintings).

## SPIKE IS A CODE STAND-IN (test clip only)
The teacher's rule is "use the teacher's paintings; draw in code only as a stand-in, and say so". **Spike here is the 28 Nov sample's code
stand-in** (`ep4story.js` = `../p4ep04/ep4art.js` `spikeV4`: a round ribbed barrel cactus, spine clusters on small pads, a pale stretched
leaning top, a soft brown base, a glossy blue pot with no hole, wet soil, HIS FACE ON THE POT with a mouth on his voice and blinks, moods fed /
surprised / dry / indignant + hop, three taped plastic leaves). **Every frame with Spike carries the corner tag "Spike: stand-in until the
paintings arrive".** Replace it with the teacher's 6 paintings (brief: vault `Plans/videos/Adventure/spike_painting_brief.md`) before the
full build; then drop the tag.

## The look
- **Plain buddies** (`noitems.js` after `items_options.js`: the teacher's plain paintings, no coats, no items; decided 1 Dec, Q6).
- **GLITCH** = the teacher's painted base with crossed arms and the tape roll (`ep3art.js glitchTape` on `ep2art.js glitchV3`), code screen
  faces (LEAF RETURN SERVICE on the header row, never over his eyes); `s1.js gLife`: a soft hover bob and sway so he is never frozen.
- **Heart's voice** (af_heart .90, the series recipe); **Spike = voice A** (bm_daniel, the teacher's 28 Nov choice); every voice the series
  recipe (`make_voice.py`, from P4 EP2 Explained, unchanged but for its header).
- **The corner logo reads "TheOneApp, Adventure"** (`lib.js logo` now takes `window.SERIES_NAME`, default "Explained"; set in `s1.js`).
- **The title slam:** THE PRICKLY / PATIENT! on the clinic clipboard chart, then the new series card **`../kit/adventure_card.js`
  `advCard(t, t0, x, y, k, {ep})`** (NEW shared file; nothing else in the kit changed): a slanted navy plate with a gold rim, a compass rose
  (the needle swings and settles), "TheOneApp," in white, ADVENTURE in an orange-gold fill with a thick ink outline, a dotted map trail to a
  red X, a red EP4 tag. Distinct from Explained's cream cards and yellow pills on purpose; the same card every Adventure episode.

## The shots (15 staged shots, `s1.js SH_COLD`; cuts only in the gaps between lines; 0 camera moves)
| # | Start | Kind | What |
|---|---|---|---|
| 1 | 0:00.0 | INS | THE HOOK: Spike on the Help Desk, three taped plastic leaves; WHO TAPED THESE ON? and DING! in frame 0; "Doctor, my family loves me too much!" |
| 2 | 0:03.2 | CU | Basil: "Doctor Basil is in. I'm an expert at plants." |
| 3 | 0:06.8 | WIDE | the Plant Clinic (banner, desk, trio, Spike, GLITCH, pigeon); Heart: "Basil has been a doctor for five minutes." |
| 4 | 0:09.7 | TWO | Momo + Spike: "They water me every day. They keep me in the dark bathroom." + the insets watered EVERY DAY / the dark bathroom |
| 5 | 0:15.2 | INS | the taped plastic leaves close: "And someone taped plastic leaves on me!" |
| 6 | 0:18.4 | MED | all turn to GLITCH and his tape roll; the pigeon: KOO! |
| 7 | 0:19.5 | CU | GLITCH: "...Not me." (eyes sideways), BEEP-BOOP! |
| 8 | 0:21.1 | CU | Momo: "But WHY are you holding the tape?" |
| 9 | 0:23.2 | INS | his chest panel USING LOG · ENTRY 2: LEAF BLADE / LEAF STALK: NOT FOUND ("Correction. Leaf blade: not found. Leaf stalk: not found.") |
| 10 | 0:29.6 | MED | GLITCH, proud: "No leaves, no food." |
| 11 | 0:32.1 | INS | the 2 s flashback, THIS MORNING at the lift lobby: he peels a leaf off the plastic plant, SKRITCH! ("So I installed some.") |
| 12 | 0:34.3 | TWO | Basil + Spike: "You look like a cucumber with opinions." |
| 13 | 0:36.5 | REACT | Pip laughing (rimshot, BA-DUM TSS!) |
| 14 | 0:37.8 | CU | Spike, indignant, a hop: "I AM a plant, thank you!" (HOP!) |
| 15 | 0:40.3 | CARD | the title slam + the TheOneApp, Adventure card; Heart: "The Prickly Patient!" |

Script changes from the story script's cold open (all from the approved outline): c103 "Basil has been a doctor for five minutes."; c109 the
outline's short form; c104 and c108 split at sentence breaks (c104a/b, c108a/b/c) so every line is under 8 s and the cuts fall between lines.

## Files
`script.py` (the lines), `make_voice.py` (P4 EP2 Explained's), `build_tl.py`, `dump_cues.js`, `song.js`, `sound_cues.js` (the sample's plan on
this clip's marks: the help-desk Scoop Parade from frame 0, deskbell in frame 0, insets' soft pops, KOO, BEEP-BOOP, scanner beeps, SKRITCH in
the gap before "So I installed some.", rimshot, hop; the title whoosh, slams, the card's slam, "ding-dong"), `s1.js` (the set, the 15 shots,
the title), `ep4story.js` (the sample's story art: Spike stand-in, banner, insets, USING LOG panel, lift-lobby flashback, clipboard chart),
`lib.js` (+ `window.SERIES_NAME`), `page.html` (the sample's art set + `noitems.js`, `../kit/stage.js`, `../kit/adventure_card.js`; s1.js only),
`fixbub.py` (c104a keeps its scene spot, clear of the insets), `run_render.sh` / `finish.sh` (RAM output), `probe.js` (stills).
Unused Explained art files were not copied. `bg` -> `../p4ep03/bg`, `spr` -> `../p4ep02/spr`, `audio` -> `../p4ep03/audio`; `voice` and `out` ->
`/dev/shm/adv_s1ep04/` (RAM; in .git/info/exclude).

## Rebuild
`/home/user/heart-tts/venv/bin/python make_voice.py` -> `python3 build_tl.py 1` -> `node dump_cues.js 1` -> `node song.js 1` ->
`node ../kit/bubble_layout.js . 1` -> `python3 fixbub.py` -> `node ../kit/shot_check.js . out/shot_census.json .1` ->
`python3 ../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> `./run_render.sh` (flock /tmp/explained_render.lock; 3 workers,
about 4 min) -> `/dev/shm/adv_s1ep04/adv_s1ep04_test.mp4`.

## Checks (1 Dec 2026, the first render; `qa/`)
- ffprobe `h264 1920,1080,60/1, 2592 frames` (43.2 s); 12.6 MB (under 14 MB, no re-encode); **-16.1 LUFS, true peak -3.3 dBTP, 0 decode errors**.
- `shot_rules` ALL RULES PASS on the census and on the video: 0 cuts inside lines, 0 cropped faces / bubbles / sound-words, longest shot
  6.48 s (the panel), 0 moves, GLITCH never within 60 px of a buddy, his eyes never covered, no frozen pose, Basil painted only.
- `hold_check`: longest hold 6.50 s, 0 over 10 s. `camera_motion_check`: PASS (0 moving shots, 15 still shots, largest travel 18 px).
- `face_cover_scan` (0-43.1 s): no face covered. Every line under 8 s (longest 5.86 s, c108a).
- **Looked at:** stills every 1 s before the render (two passes) and every 1 s of the rendered video (`/dev/shm/adv_s1ep04/v1/vsheet_*`).
  Fixed after looking: the corner logo said "Explained" (now "Adventure"); GLITCH cut by the wide's right edge (GLITCH 1800 -> 1730, Pip
  1390 -> 1340, the wide at zoom 1); the desk's front sign cut by the frame in the close and two-shots (left out there); the PLANT CLINIC
  banner's words half-cut behind close shots (each close shot's background has its own lower camera); Spike's face cut by the frame bottom in
  the leaves close-up (zoom 4.3 -> 3.6); Spike's top cut in his last close-up; the hook words over the banner on Basil's close-up (removed
  there); the title words over the chart's PATIENT CHART line (moved down); the card's EP tag and X over ADVENTURE (moved); the title's blurred
  background cutting Momo and GLITCH at the edges (now the wide); GLITCH frozen in five shots (the hover bob); SKRITCH! over the peeled leaf
  (moved beside GLITCH, and into the gap before his line); DING! not yet in frame 0 (now from -0.05 s). After the render: nothing new found.
- Not done here (the full build's job): the Explained-Checklist, a thumbnail, the upload.

## Output (for the main session)
`/tmp/claude-0/-home-user/74176568-2247-5488-9d44-67460063f436/scratchpad/adventure_test_clip.mp4` and `adventure_still_1..3.jpg`
(0.6 s the hook, 19.1 s the turn and KOO!, 42.2 s the title with the Adventure card).
