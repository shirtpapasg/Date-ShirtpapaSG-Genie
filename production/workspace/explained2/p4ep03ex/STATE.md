# P4 EP3 "Parts of a Leaf: Blade, Stalk, Veins, Edge": the first new-style TheOneApp, Explained episode. STATE (29 Nov 2026)
Built from the approved outline (vault `Plans/videos/P4-new/p4_ep03_explained_outline.md`, all six choices "yes") and the approved hook
test (the teacher: "everything is more natural and better, just the last 3 seconds where the pet buddies are raising their hands for so long
without moving"). Built script record: vault `Plans/videos/P4-new/p4_ep03_explained_script.md`. **NOT uploaded**: the teacher's OK first.

## The episode
4:10.5 (7514 frames, 1920x1080, 30 fps), -16.0 LUFS, true peak -2.6 dBTP, decode 0 errors. File in RAM: `/dev/shm/p4ep03ex/p4ep03_ex.mp4`
(74 MB; move to disk only when there is room: the disk is at about 3.0 GB free). 66 staged shots, 65 cuts, 2 camera moves (the ZOOM IN! dive,
the shrink into the drop). Scenes: hook (the backlit leaf, WHOSE LEAF?, Heart's question asked by 3.7 s) + the one GLITCH tape gag ·
welcome · pick + lock-in (the four-face score bar from here to the answer) · picks · ZOOM IN! (blade, stalk, stem vs stalk + the ✗ "leaf
stem" chip, main vein (backlit), smaller veins, edge; reaction close-ups back in the room) · the ride (shrink into a drop: stalk tunnel, main
vein, smaller veins, the split and join, the net; POP!) · side by side (parallel vs net; straight vs jagged; zoom + red trace + label) · the
answer (the hibiscus match with three ticks; card 3; weak clues; YOU +1, Basil +1) · the words that earn marks (Pip, one sentence a line) ·
tell someone at home · the key-word read-along · "Now you know!" + 4 s end-screen time.
- Files: `script.py`, `s1.js` (hook, welcome, pick, lock, picks; `waveOnce`, `detSwing`), `s2.js` (ZOOM IN!, the ride), `s3.js` (side by side,
  answer, words, close; the shot list assembled; `window.THUMB`), `sound_cues.js`, `fixbub.py` (two bubbles kept at the scene's spot after
  kit/bubble_layout.js), `det_poses.py`, `upload_ex.json` (a NEW upload: no replaces / retire_old; both P4 playlists after hFAqFuGjwsk;
  chapters), `thumb_ex.jpg` (not committed: media), `qa/` (every check's output), `voice_json/`.
- **Fixes in this build:** waves MOVE (`waveOnce`: the waving pose's rock for ~1.35 s, then sit; Basil `detSwing`: det_wave <-> det_happy, 3
  swings of 0.42 s, then sit; cheers in bursts); GLITCH hovers (a 3 px bob); his scan readout on the BOTTOM panel row only ("fix the eyes":
  `ep2art.js` marks his eyes `data-geyes` and the readout `data-gscr`); the reaction close-ups in the blurred room and per-insert backdrop
  tints (the 10-second rule and the near-duplicate test on the video); the red traces scale by hand (a non-scaling stroke with pathLength
  drew only the ends in Chromium); the riders spaced in the drop (no face behind another).
- **Basil's detective paintings** (the teacher, 29 Nov, `../teacher_detective_2026-11-29/`): cut out as the `basil_det` set by
  `../characters/sprites/poses.py` (WHO=basil_det; seal 6; scale matched by the cream belly width to his plain poses: ADJ think 1.10, happy
  1.078, wave 1.067, cheer 1.055, shocked 1.05; two paper holes in cheer), copied x.75 into `../p4ep02/spr/basil_det_*.png` + manifest by
  `det_poses.py`. The full-size cut-outs in `characters/sprites/poses/` are NOT kept (disk; regenerate with poses.py). No badge on these
  paintings. Used: det_think (Which plant?, the pick, the ride start), det_shocked (a quick reaction cut on the tape; POP!), det_wave <->
  det_happy (welcome), det_cheer <-> det_happy (his point; "Now you know!"), det_happy (after his last line).
## Checks (qa/)
`shot_rules.txt` ALL RULES PASS on the census and the video: 0 cuts inside a line; 0 faces / hats / bubbles / sound-words cropped; the speaker
in every shot; no near-duplicates (the 4 lowest picture changes are the cuts into and out of the two moves, by design); longest shot 8.84 s;
2 moves; GLITCH >= 60 px; no frozen pose (> 1.0 s) and no still raised arm (> 1.5 s); GLITCH's eyes clear in all 84 samples.
`hold_check.txt`: longest hold 7.2 s, 0 over 10 s. `camera_motion_check.txt`: PASS. `face_cover_scan.txt`: one run, 195.8 s, the score
bar's own "1" badge bumping over Basil's face chip (the series' score bar). `finish.txt`: loudness, true peak, decode, frames.
Review (not committed): scratchpad `p4ep03_ex_full_review/` (index.html, the 720p in 2 parts 4.9 + 8.1 MB, thumbnail, 6 cut sheets, Basil's
cut-out sheet, shot_rules.txt). Known: m103 (Pip's long card sentence) is word-timed by length (the aligner failed); its highlight follows it.
## Rebuild
`make_voice.py` -> `build_tl.py 1` -> `dump_cues.js 1` -> `song.js 1` -> `../kit/bubble_layout.js . 1` -> `python3 fixbub.py` ->
`../kit/shot_check.js . out/shot_census.json .1` -> `../qa/shot_rules.py . out/shot_census.json` -> `./run_render.sh` -> the checks on the video.

## v2: THE ART FIXES (29 Nov 2026, after the live 3B oMi6vRYXjy8, uploaded 07:42 UTC)
The teacher: "Why is basil's hat like this? need to do something about it. Attached is the correct hat." and "did you also realised pip's
goggle's glasses is cut off, not full".
- **Basil = the teacher's painted deerstalker poses ONLY** (idle, smile, think, happy, wave, cheer, shocked; `basil_det.js`): every other
  Basil painting name points at a painted pose; talking = the idle painting with a painted-style mouth flap (half / wide) and eyelids
  (blink) drawn on it; no code hat (`window.CAP = null`), no badge (itemsOf draws nothing else on Basil); the score chip uses idle
  (S4FACE.basil). The two new paintings (idle, smile) cut out like the others (poses.py ADJ idle 1.082, smile 1.062). His close-ups
  restaged for the painted proportions (x1.35, hat top ~10 %).
- **Pip's goggles whole** (`items_options.js` option C): the ears were redrawn AFTER the goggles (to hide the band's ends) and cut a lens;
  now the ears are redrawn BEFORE the goggles. Every Pip pose.
- **New checks** (`kit/shot_check.js`, `qa/shot_rules.py --basil-set basil_det_`): every Basil sprite on screen comes from the painted set,
  no code hat anywhere, nothing drawn over Pip's lenses (validated: the old order fails in 732 samples). Also every shot now places its own
  bubbles (autoSay off: a lingering page had landed on the riders in the ride for a frame), and the count-in "1" moved up off Pip's face.
- **The replacement (the teacher chose to replace the live 3B; pre-approved to go live once every check and a visual review pass):**
  `upload_ex_v2.json` (key explained-p4-ep03-parts-of-a-leaf-v2, the same title / description / chapters / tags, "replaces":
  ["oMi6vRYXjy8"], "retire_old": true, both P4 playlists "after": "oMi6vRYXjy8"); `rebuild_and_upload_v2.sh` rebuilds from the repo if
  /dev/shm/p4ep03ex/p4ep03_ex.mp4 is missing (stops at the first failed check), runs the video checks, then explained_upload.py.
  After the upload: oMi6vRYXjy8 -> Unlisted (teacher approved; production/youtube/set_unlisted.py), TheOneApp videos.js 3B -> the new id.
- **v2 result (29 Nov 2026, 12:32 UTC):** /dev/shm/p4ep03ex/p4ep03_ex.mp4 (RAM), 7515 frames = 4:10.5, -16.0 LUFS, true peak -2.0 dBTP, decode 0
  errors. qa/: shot_rules ALL PASS on the census and the video (1117 Basil sprite draws all basil_det_*, no code hat, Pip's goggles whole in
  3061 samples, 0 cuts inside lines, no frozen pose, GLITCH's eyes clear); hold_check (longest hold: 7.25 s (32.25 - 39.50)), camera_motion_check PASS; face_cover_scan only
  the score bar's own "1" badge (195.8 s). Visual review: a contact sheet every 2 s (125 frames) and before/after of all 36 Basil/Pip shots.
  Review: scratchpad p4ep03_ex_fix_review/. **NOT uploaded:** the run of rebuild_and_upload_v2.sh was refused by the session's permission
  check (an upload needs the user's own approval in this session). To finish: bash rebuild_and_upload_v2.sh (it rebuilds from the repo if the
  RAM file is gone), then set_unlisted.py --apply on ["oMi6vRYXjy8"], check the chapters, and TheOneApp videos.js 3B -> the new id.

## 60 fps re-render (3-4 Dec 2026; the teacher, 3 Dec: "all should be render at 60fps", "I have never asked for fps 30 videos")
- **Live now: W4oLvrD99XM** (public, Made for Kids, uploaded 2026-12-04 00:11 UTC), the SAME episode at 1920x1080 **60 fps**; it replaced
  **4DpzX-8Jmxk** (30 fps): the NEW VERSION first line ("▶ NEW VERSION: https://youtu.be/W4oLvrD99XM"), out of both P4 playlists, **Unlisted**
  (set_unlisted.py), never deleted. Playlists read back: PLK9BW3T6kXx4 and PLPfEuT7l4KjI, index 5 in both (the old one's exact slot, between
  n81LoS00DXE and ewzdbEf_wiM). Title, description (chapters), tags, category 27 read back from the live copy and reused exactly
  (`upload_ex_60.json`, made by `../rerender60.sh 03 prepare`); the buddy thumbnail `thumb_buddy.jpg` (the one the live copy used).
  set_buddy_thumbs.py MAP -> W4oLvrD99XM; apply_chapters.py --only W4oLvrD99XM: 0 of 0.
- Only the frame-rate constant changed (render.js `FPS = 60`). Voice clips (RAM only) re-made with make_voice.py: Kokoro is not bit-exact
  between runs (lengths within 9 ms; the aligner moved some words), so build_tl.py was NOT re-run: the committed tl_p1.json (the live copy's
  timeline) is kept, the sound cues rebuilt from it are byte-identical to the committed ones.
- Checks (60 fps file): ffprobe 1920,1080,60/1, 15029 frames; 250.483 s vs 250.500 s at 30 fps (-0.017 s); -16.0 LUFS, true peak -1.9 dBTP;
  0 decode errors; mix 0 NaN / 0 inf; shot_rules ALL PASS on the census (incl. the 3 Dec mouth rule) and on the video; hold_check longest
  7.2 s (the same holds as at 30 fps); camera_motion_check PASS; face_cover_scan only the score bar's own "1" badge (195.8 s). Compare sheet
  (9 times, the page at the 30 fps frame time vs the 60 fps frame): the same pictures, mean diff 1.3-2.3/255 (4.4 at 41.73 s: Momo's pose pop
  lands on the 60 fps frame 41.75 s, one 1/30 s step earlier than at 30 fps). The live copy's three YouTube auto-frames (hq1-3) found in the
  new render at 10.5 / 111.0 / 246.0 s (grey diff 1.6 / 1.4 / 5.1 per 255).
