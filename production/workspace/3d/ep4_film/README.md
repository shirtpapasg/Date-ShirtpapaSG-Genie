# Adventure S1 EP4 "The Monster in the Flood": FIRST CUT (overnight build, 12 Dec 2026)

Teacher: "do not need to ask for approval for this episode anymore. go ahead and built, then render. I want to see it
ready in the morning 8am". Told to her: by 8 a.m. this is a first cut, not the finished 1920x1080 at 60.

- `ep4_script_rows.py` + `ep4_script_head.md`: the approved script v3 as data (116 rows, 9:46).
- `ep4_film.py OUTDIR [first last]` (env FPS=6, SAMPLES=12, TEST=1 for one picture per shot): builds one night world
  with six places (FARM, REEDS, SKY, MOUND with its BANK, ROOTS, CUT), loads the 19 cast members at their approved
  sizes and the props from `../ep4_props/`, and renders every script row as one shot. Limited animation: breathing,
  blinks, speaker bounce, stored actions at true speed, slow camera push, new rain every picture. Resumable.
- Not in this cut: voices, talking mouths, 60 pictures a second, full 1920x1080 sharpness, hand-set acting.
- Needs the planted-walk buddy files in /home/user/render_scratch/move (made by `game_planted_walk.py` then
  `game_resize.py ... 0.5`); env MOVE points elsewhere.

## First cut delivered (12 Dec 2026, 4:57 a.m. SGT)

Rendered in three bounded runs (shots 0 to 54, 55 to 87, 88 to 115) because of the 2-hour limit on a background run.
3,474 rendered pictures plus 42 card pictures = 3,516, none missing. Measured: 1920x1080, 60 fps, 35,160 frames,
586.0 s (9:46), no frozen stretch of 1.5 s or longer. Silent. The mp4 (424 MB) is not committed.
Below standard, and said so to the teacher: 6 pictures a second, 960x540 enlarged, no voices, no talking mouths.

## Second cut: talking mouths and gestures (12 Dec 2026)

Teacher on the first cut: "what's missing in the videos are mouth movement during conversations and GESTURES!";
"the characters are standing still and head bouncing instead of mouth moving while talking, and hands not moving";
mouths should move "like how you animate mouth movement in the 2D TheOneApp explained videos".
- `make_talk_faces.py` writes `faces/NAME_EYE_MOUTH.png` (3 eye states x 3 mouth states) for Pip, Momo, GLITCH,
  Uncle Lim and the three people. Basil talks with his jaw bone. The Salesman's face is in shadow (gestures only).
- `ep4_film.py`: the speaker's mouth cycles with the letters of the line; the speaker gestures (talk, both hands,
  point, arms up, shrug; chosen from the line, or `g=` on a shot); head nods; listeners turn their heads to the
  speaker. The old speaking bounce is removed. Close-ups are a little wider so hands are in frame.
- Rendered into `/home/user/render_scratch/film/frames2` in six bounded ranges, two at a time.

## Second cut, the teacher's notes of 12 Dec 2026 (all built into `ep4_film.py`, `ep4_sound.py`, `ep4_post.py`)

- NO slow push-in on any shot (standing rule, see HANDOVER).
- Voices, sound effects, rain and music: `ep4_sound.py` (the 2D series' own Kokoro voice recipes and `sau/sfx_lib.py`).
  Farmer, Egg farmer, Ranger and Salesman are new guest voices chosen here, not yet heard by the teacher.
  Shots lengthen to fit their recorded line; mouths follow the recording's loudness.
- Crocodile swims low with a sweeping tail and ripples whenever she moves off the land; the water has moving waves.
- Pip's arms wrap the pup (arms lengthened 1.8x for the carry; pup at 0.60, back against his chest).
- No speaking bounce; speaker nods; listeners blink more often and turn head and body to the speaker; a few look away.
- Tails sway always. Idle habits: Pip cleans his head, Momo licks a paw and scratches, Basil looks about, the heron
  flaps once now and then, Farmer and Ranger fold their arms (the measured pose), Lim / Egg farmer / Salesman tap a foot.
- The speaker presents or points at the thing the line names (cages, lamp, crocodile, pup ...).
- People stand scattered, not in a row. Mangroves have stilt roots, hanging roots and breathing roots.
- Poly Haven (CC0) rocks, ferns and a stump from `assets/polyhaven/models`, repainted flat.
- Title card: two lightning flashes and thunder.
- Frames: `/home/user/render_scratch/film/frames3`, six shot ranges, two at a time. Voices: `/home/user/render_scratch/film/aud`.

## Second cut sent (12 Dec 2026, about 5:30 p.m. SGT)

3,568 pictures, 116 shots, 594.7 s; 1920x1080 at 60 fps (6 pictures a second repeated, rendered 960x540). Sound: voices, rain, effects, music;
-16.5 LUFS, true peak -1.3 dBFS, no silent gap. Per-shot stillness check on the raw pictures: no shot has 1.5 s without change
(shots 110 to 113 were still at first and were given a moving focus). Not heard by me. Known weak points: shot 1 is a wide shot of eight
characters under Heart's narration; shot 36 has a blown-out white patch on the bank; the title is pale on the brightest lightning picture.

## Teacher's notes on the second cut (12 Dec 2026, evening) and the fixes

"the otters are moving backwards to hug... momo's face also distorted. The paw also went into the head model. Check"
- Otter reunion (shot 105): both otters were turned the wrong way, so they slid backwards. Mother now -100, pup 80: they face each other.
- Momo's lick-and-scratch and Pip's head-cleaning sent the short arms into the big heads and over the face. Now the paws work in front
  of the chin, clear of the head (no lengthening). Listener head turn limited to 35 degrees.
- Idle timing is now repeatable (phase from the name, not a random number).
- `REDO=dry|1 REDO_T=<unix time>` re-renders only shots where Pip or Momo is in view as a listener, plus shot 105 (1,467 pictures).

## Paused on the teacher's instruction (13 Dec 2026)

Teacher: "the ongoing other things will put it to a stop, and resume automatically on Thursday when token resets."
- The REDO re-render is STOPPED. Shots 0 to 57 are redone (otters, grooming fix); shots 58 to 115 are NOT redone yet.
- To resume: `REDO=1 REDO_T=$(cat /home/user/render_scratch/film/redo_t) SAMPLES=12 FPS=6 python3 -I ep4_film/ep4_film.py /home/user/render_scratch/film/frames3 58 115`,
  then ep4_post.py, the sound mix on frames3/shots.json, encode, check, send the corrected cut. If render_scratch is gone, the whole cut must be re-rendered (about 5 hours).
- `higgsfield_prompts/`: the story as 14 Higgsfield video prompts of 45 seconds each, with one frame sheet per part (from the second cut).

## Second cut v2 sent (17 Dec 2026)
REDO of shots 58 to 115 done; 3,568 pictures, missing 0; 594.7 s; -16.5 LUFS, true peak -1.3 dBFS. Otters face each other in the reunion; Momo and Pip groom in front of the chin.
