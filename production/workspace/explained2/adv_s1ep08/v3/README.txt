EP8 v3 "Shipwreck!" builder (free, code only, no credits)
- Shot plan: shots.py (one shot per spoken line: set, who stands where, bottles state). Builder: build3.py, 1920x1080, 60 fps.
- Commands (working copy /home/user/ep8work/v3): python3 build3.py plan | audio | render N K | proxy out.mp4 [fps] | still <seconds> out.jpg
- Staging: the first line on a new set is the wide; every later line is a staged close-up or medium close-up of the speaker
  (drawn at that scale, never a crop of the wide). GLITCH lines cut to his room. The camera never moves inside a shot.
- Set motion, all code: rain streaks (deck, sea, raft, rain beach), water wobble (sea, cabin, rock pool, night sea), screen flicker (GLITCH's room).
- Bottles: four tied glass bottles on the deck from the first deck shot; at a08 the end bottle tips, knocks its neighbour and breaks;
  the base and shards stay in every later deck shot.
- Worried faces: ../make_worried8.py writes gst8/<pose>_w*.png (9 human poses) and bud8/basil_worry*.png. shots.py swaps them in (WORRIED).
- Real clips still used: K0, K1, K8, K9, K10, K14 in /home/user/ep8work/clips/out. The S<n> stills are no longer used.
- Gate before any render (House Rules 8): python3 gate3.py sheets <dir> | census <dir> | cover | facing | camera, then the kit's own
  qa/hold_check.py and qa/camera_motion_check.py on a 4 fps proxy, and qa/shot_rules.py <dir>/ep <dir>/census.json --video proxy.mp4.
- Full render: ./finish.sh (holds /tmp/explained_render.lock). Not yet run at 60 fps; expect about twice the old 25 min.
- Round 3 (2 Jan 2027, House Rules 7 "show the science, then the faces"): inserts.py draws the object / effect shots (shot helper I(ins, bg, frame) in shots.py;
  the speaker is heard over the object, the next shot is always faces). qa/shot_rules.py rule (iv) therefore reports exactly the 16 insert lines: expected.
  Held things are sprite copies "<pose>+<thing>" made by ../make_props8.py; things standing in the set (first-aid kit, open phone case) are the
  dress= option (dress_fx in build3.py). strip.py out.jpg n id... shows n frames of a shot to look at an effect moving.
- Music (2 Jan 2027): score8.js makes the score with the Adventure series music engine (explained2/adv_s1ep07: audio/dsp, instruments, mix,
  music.js; read only, needs node). build3.py audio writes music_regions.json, runs score8.js -> music.wav, ducks it under the voices
  (depth .62, as the series) and mixes story.wav. Beds: storm (A minor, driving pizzicato) to k08, island (D minor) to e01, warm (C major)
  to the end, and the series calm bed under each run of explanation lines. Music under the whole episode, no silent gap. MUSIC_GAIN .63.
  Audio only: the picture needs no re-render for a music change (finish.sh muxes story.wav).
- K1 (2 Jan 2027): c01 uses K1 only up to 1.62 s (an extra hand appears from about 1.78 s), slowed to fill the line; c02 is a code shot.
- Round of 2 Jan 2027 (late): the film opens on c01 (K1 from 0.82 to 1.62 s, slow motion from the 240 fps copy), then the wave K0, then c02.
  w06 = the island (B4 seen closer, the raft outside the view). After o02: card "One hour later...", a clearing shot (rain stops, light lifts),
  new line o02b (Pip, "Finally, clear sky!": make_line8.py with the heart-tts venv; the wav lives in /home/user/ep8work/voice, not in git).
  o05/o06: Kuya Jun lifts the phone (gst8/kuya_jun_side_w+call, make_props8.py callarm); o06 has the breaking-up phone sound (audio()).
  Humans never bob: eyes8.py (kids glance, everyone blinks; look=True lets grown-ups glance in a shot). Buddies' bob is sub-pixel.
  Kling clips at real 60 fps: mk60.sh (minterpolate) -> /home/user/ep8work/clips/out60, used by ClipReader when present.
  qa60.py <final.mp4>: unique frames per second in every shot span. span.py: render one span for a test.

ROUND 5 (teacher, 2 Jan 2027, after the third render)
- Water crate: dress "crate" on the deck (shots.py CRATE) until m07; plan() adds two shots with no line before m08 (_sink1 sea, _sink2 under water;
  inserts.ins_sink_top / ins_sink_deep, the same crate() drawing); audio(): splash, dull storm under water, bubbles, thud. plan.json "sink".
- Rope shot a07/a08: frame ROPEF (5.6x), ins_knot_bottles scales from the frame.
- Momo: momo_gasp is not used. New speaking pictures momo_tell / momo_halt / momo_calm (adv_s1ep08/make_momo8.py).
- Cabin: build3.rock / rock_fx roll the whole B2 cabin set (ROCK_SETS) about 2 degrees with a little heave; the flood water sloshes the other way
  (bg_fx "SH"). camera_check8.py runs the kit's camera_motion_check.py and lists the rocking cabin apart; gate3.py camera prints it apart too.
- GLITCH's wire: build3.wire_fx (shot option wire = idle | hand | in | pulse | live); plan() adds the shot _wire (no line) before z09; red_at = when
  his eyes turn red inside a shot. audio(): click, pulse, and the eerie bed (EERIE_GAIN) from the plug-in to the end of z09. plan.json "wire".
- "Eight people": z01 re-made with make_heart8.py (Heart's own free local recipe); the old take is voice/z01_twelve.*. o05 (Kuya Jun) is a paid
  recording and still says "Twelve" until the teacher decides.

ROUND 6 (teacher, 2 Jan 2027)
- The SOS call (o05, o06) is the painted picture shipwreck/bg/NB_phone_sand.png, brought to life by paint8.py (spec: C(name, paint=..., frame=...);
  Frames.frame draws it). o05 = the whole picture, o06 = one fixed closer view (195, 400, 1.6x). No camera move, no bobbing: Kuya Jun's mouth follows
  his voice and he blinks; Pip and Basil blink and glance; the sea shimmers; the palm leaves sway a few pixels. His painted smile is painted out.
- "Twelve people" is cut out of o05 (cut_o05.py; the first take is voice/o05_twelve.*): "...sank on a reef. Safe on a small island...".
