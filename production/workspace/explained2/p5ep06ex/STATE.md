# P5 EP6 "Germination: Water, Air, Warmth, Seed Leaves, Fair Test | Can a Seed Grow in the Dark? | P5 EP6": the NEW TheOneApp, Explained episode for P5 EP6. STATE (1 Dec 2026)
**Status: PAUSED (1 Dec ~06:20 UTC) on the coordinator's STOP (the teacher saves credits until Thursday). NOT rendered, NOT uploaded, no
TheOneApp PR, no vault records yet.** Built line for line from the vault script `Plans/videos/P5-new/p5_ep06_explained_script.md` (v3-v6) on
the template `../p5ep05ex/` (copied; never edited p4ep* or other p5ep*). Shared kit files used, not changed.

## Where it stopped
- DONE: `script.py` (all lines; Momo reads the 3 cards; Basil's notes; Pip's "taugeh" respelt "taogay" for the voice), `make_voice.py` (+ aligner
  words sunniest, windowsill, germinating, taogay), voices made and ALL aligned (in RAM `/dev/shm/p5ep06ex/voice`, wiped by a restart),
  `build_tl.py 1` -> `tl_p1.json` (END 297.77 s = 4:57.8; longest line 6.36 s), `p5e06art.js` (the classroom BG.class56, cupboard56, plate56,
  bean56, the inside of the bean, need icons, card pictures, Basil's easel easelB56, taugeh56), `s1.js` / `s2.js` / `s3.js` (69 staged shots,
  2 moves, transition "warp"), `sound_cues.js` (events re-cued), `page.html` (+ p5e06art.js), `fixbub.py`, `run_render.sh` / `finish.sh` (paths
  p5ep06).
- The visual review: stills every 2 s at offsets 0 and 1 s (two full passes) plus spot checks; fixed: plates too small in the pick inserts and
  the side by side, card-picture X/Y tags (read as a close button; hidden under the number badge), the clock under the hook words, buddies cut
  at the frame edge (zoom wide, back-to-size, Basil's oops close-up, read-along 3-4), Pip under Basil in the POP! back (face_cover), the
  answer's PLATE Y chip under the shelf (the X | Y shot redrawn as two full-bleed halves), the coin by the shelf, the plate still on the sill
  in the payoff, SQUISH! and CRACK! moved off faces / the bean, the WARMTH pop off the root, the oxygen shot opening empty, bigger food specks,
  the same bean framing in two inserts in a row. Every key-word pop holds 2.0 s and lands before its cut (`kwCut` in s1.js; window.KWLAND).
- Checks passed BEFORE the render: `shot_rules` on the census ALL RULES PASS (0 cuts inside lines, 0 crops, longest shot 8.61 s, 2 moves);
  `face_cover_scan` no face covered.
- IN PROGRESS when stopped: (1) the teacher's new countdown rule (1 Dec, via the coordinator: music to 10 % in every countdown ring, ticks and
  bell on top, music back only after zero): coded in `song.js` (RINGS10 / ringEnv: beds, calm, wonder and ambience x0.1 from ring0 -> bell and
  ring0s -> bells, 0.2 s fade down, 0.3 s fade up after the bell; levels written to `out/ring_music.txt`), but `node song.js 1` was STOPPED
  before it finished: `out/mix_p1.wav` in RAM is the OLD mix without the 10 % rule. (2) The full render had just started under the flock and was
  killed (lock released, chunks deleted).

## Left to do (resume on Thursday)
1. If /dev/shm was wiped: `mkdir -p /dev/shm/p5ep06ex/{voice,out}`, `/home/user/heart-tts/venv/bin/python make_voice.py` (must end
   "not aligned: []"), `python3 build_tl.py 1`.
2. `node dump_cues.js 1 && node song.js 1` (check it prints the two ring lines: music x0.10 in each ring; record them here and in checklist
   item 14), then check the mix for NaN and music throughout.
3. `node ../kit/bubble_layout.js . 1 && python3 fixbub.py`, `node ../kit/shot_check.js . out/shot_census.json .1`, `python3 ../qa/shot_rules.py
   . out/shot_census.json --basil-set basil_`, face_cover_scan (expect ALL PASS / no face covered as before).
4. `./run_render.sh` (takes the render flock; 60 fps) -> `/dev/shm/p5ep06ex/p5ep06_ex.mp4`; then hold_check, camera_motion_check, shot_rules
   --video, loudness / true peak / decode, cut sheets; look at them.
5. Thumbnail: a `p5ep06ex` entry in `../thumb_p4ex.js` (THUMBNAIL_V2: Momo big and surprised, no items, saturated GOLDEN-YELLOW burst, words like
   IN THE DARK?, the seeds on their plates; chip P5) -> `thumb_buddy.jpg`.
6. `upload_ex.json` (still EP5's: rewrite for EP6: title from the script, the description and chapters re-timed from tl_p1.json, tags,
   `publishAt` 2026-12-04T01:30:00Z, playlists PLNNQRWTNOoB8 and PLPfEuT7l4KjI with "after": "C16xqUl30dQ") and `rebuild_and_upload.sh` (still
   EP5's paths); read-only checks (no EP6 copy on the channel, both playlists hold C16xqUl30dQ), `--check` must say "private until
   2026-12-04T01:30:00Z".
7. Fill the 19-item checklist (vault `Reference/Explained-Checklist.md`) here, all PASS with evidence, BEFORE the upload; then upload,
   apply_chapters, read back the scheduled status and playlist positions.
8. TheOneApp inside `flock /tmp/theoneapp.lock`: P5 no. 6 edited in place (`was: 'uN2MKDO1gRU'`), comb 6 replaced in place (no 'NB'), spell.json
   check, npm test (only 208, 636, 639 may fail), PR via `gh api`, not merged.
9. Vault: journal, YouTube-Upload-Kit-P5, Projects-and-Status, P5-new README built line; commit and push.

## Notes for the resume
- The script's Pip line "the taugeh grew in the dark" refers to a taugeh beat the v4 cold open removed: shot 53 puts a bowl of taugeh beside Pip
  with the chip "TAUGEH: grown in the dark".
- SEED LEAVES pops in the ride: that one ride shot keeps the shelf in (not `away`) so the pill lands visibly.

## Card readers (teacher, 1 Dec; apply on resume)
Each "Say it with me" card is read by the buddy who LEARNT that fact in the beat just before it (had it wrong, asked, or discovered it); never Heart. Re-check the four card readers against this before the render (re-voice any card whose reader changes) and record the choice per card here.

## MY NOTES: three statements (teacher, 1 Dec; apply on resume)
"revert 'My notes' to 3 options so this reduces 50% guessing." The easel must show THREE numbered statements, exactly one wrong (the script's mistake), two correct in syllabus wording; the wrong one need not be last. Add the third line (and its voice if the buddy reads it) before the render.
