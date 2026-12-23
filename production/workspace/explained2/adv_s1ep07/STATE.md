# TheOneApp, ADVENTURE S1 EP7 "Whiteout on Kinabalu" (script v3): THE 2D BUILD. STATE

Built line for line from the approved script (vault `Plans/videos/Adventure/s1_ep07_kinabalu_script.md`) on the EP6 2D code
(`../adv_s1ep06/`, untouched). Rules: vault `Reference/Adventure-Rules.md`. **A preview: not uploaded, scheduled, merged or deployed.**
137 spoken lines, word for word, in order, same speakers (`check_script.py`: 0 mismatches). Story body 13:26 (806.4 s); 18 s slate first.

**WAITING (23 Dec): the final render has NOT been run.** The four matched voice recipes are provisional; render only when the coordinator
confirms: `./run_render.sh`, then `./make_full.sh`, make the 720p preview and copy to the outputs folder.

## The outputs (session scratchpad `adv_ep07/`; not committed; only the chapters file exists so far)
`adventure_s1ep07_2d_full.mp4` (slate + body), `adventure_s1ep07_2d_body.mp4`, `adventure_s1ep07_2d_full_preview720.mp4`,
`adventure_s1ep07_2d_body.srt` (body times; add 18 s for the full file), `adventure_s1ep07_2d_chapters.txt` (full-file times).

## Stand-ins
- Every person is a code figure (`e7art.js`): Guide Joanis, Ayu, Siti, Mr Lee, the climbers, the rangers, the Gadget Seller (poncho,
  wide hat, face never drawn). Every set, prop and animal is code art (`e7sets.js` -> `bg7/`, `e7props.js`). Pip, Momo and Basil are the
  teacher's paintings; GLITCH is the code stand-in. The intro is a slate ("INTRO v5 GOES HERE"): `./make_full.sh intro_v5.mp4`.
- Guest voices. In `recipes_ep07.py`: Guide Joanis (a woman), Ayu, Mr Lee and the Gadget Seller are matched to the teacher's clips,
  PROVISIONAL until the teacher OKs them by ear. Siti and the climber are the builder's stand-ins, unheard. Change an entry there and only
  that speaker's lines are recorded again. **Nobody has listened to this build at all** (words are machine-aligned).

## Files
`script.py`, `check_script.py`, `make_voice.py`, `recipes_ep07.py`, `build_tl.py`, `e7art.js` (people), `e7props.js` (props, paws, animals, weather),
`e7sets.js` + `bake7.js`, `e7art2.js` (shot helpers), `e7s1.js` (cold open, climb, flashback, title), `e7s2.js` (Act 1, ride 1),
`e7s3.js` (Act 2, ride 2, Act 3), `e7s4.js` (climax, close, forest, gate, sting), `e7fin.js` (shot list and end card), `page.html`,
`sound_cues.js`, `song.js`, `nudge_bubbles.py` (hand nudges after each bubble layout), `run_render.sh`, `finish.sh`, `make_full.sh`,
`make_slate.js`, the check tools, `qa/` (check outputs). Engine files copied unchanged from EP6.

## Rebuild
(`/dev/shm` is lost on a container restart: re-run from the start; the voices come out with slightly different timing.)

`mkdir -p /dev/shm/adv_s1ep07/{voice,out}` -> `python3 ../adv_s1ep02/make_walk_cycles.py /dev/shm/advwalk` -> `python3
../kit/synth_sfx.py /dev/shm/advsfx` -> `/home/user/heart-tts/venv/bin/python make_voice.py` -> `python3 build_tl.py 1` -> `node
bake7.js` -> `node dump_cues.js` -> `python3 cue_check.py` -> `SFX_DIR=/dev/shm/advsfx node song.js 1` -> `python3 counter_check.py` ->
`node ../kit/bubble_layout.js . 1` -> `python3 nudge_bubbles.py` -> `node ../kit/shot_check.js . out/shot_census.json .1` -> `python3
../qa/shot_rules.py . out/shot_census.json --basil-set basil_` -> (from explained2/) `node qa/face_cover_scan.js adv_s1ep07 1 0-806`
-> `node cutcheck.js <dir>; python3 cutcheck.py <dir>` -> `node textbox_check.js` -> `./run_render.sh` -> `./make_full.sh`.
Node commands need `NODE_PATH=$(npm root -g)`.

## Checks and what they still flag
- cue_check PASS. counter_check: GLITCH's three wrong ideas answered within 5 s; c16 (the Gadget Seller) is answered later (z13).
- shot_rules: no cut inside a line, no cropping, longest shot 10.0 s, 2 camera moves. Flags: c14, c18, z16, z17 (the speaker is not
  "in shot": GLITCH's hatch close-up and the faceless villain, as scripted); ride 2 opens on its move.
- face_cover_scan: GLITCH under his own "COST: AYU" readout (about 507-508 s, as scripted); single samples: a card over Basil at 396 s, Basil over Pip and "POP!" at
  437 s, "PHWEEE!" over a climber at 671 s.
- cutcheck: 7 cuts under the 35 % threshold (about 233, 327, 343, 386, 421 s and two more in qa/cutcheck.txt): same grey rock either side.
- textbox_check PASS.

## Open faults (seen in stills, not fixed)
- Three engine files copied from EP6 had a model name in a header comment; only that word was removed.
- Several insert shots use long, straight stand-in arms reaching from a buddy to the thing held (worst: the spoon-and-magnet test at
  about 9:37, the needle marking at about 5:14); they are joined to the body but look stretched.
- In the piggyback shot (about 11:09) Ayu's arms and hands around Basil look pasted on.
- A faint starry sky still shows through the storm in the "behind the peak" wide (about 2:14).
- Ayu's strapped ankle is a simple white wrap block.
- Script line x29 "That's him. That's him." (11:51 in the script) still says "him" although the guide is now a woman; built as written.

## Not checked
- Script's "checks before building": the fifty-stroke spoon magnet was NOT tested in real life; Laban Rata being south of the summit
  plateau was NOT checked on a map; the legend and animal facts were not re-checked by this build.
- No listening pass; no independent QA; motion was judged from stills (one per shot plus spot times), not by watching the video.
