"""EP8 guest voices: STAND-IN Kokoro recipes, every one WAITING FOR THE TEACHER'S OK (nobody has heard them). Chosen for age, sex and a
light local accent where Kokoro allows it (a Hindi voice in the blend for Kerala, a Spanish voice for Manila and for Mrs Diaz; Kokoro has no
Malayalam or Filipino voice). Change an entry and run make_voice.py: only that speaker's lines are recorded again (then build_tl.py onwards).
Keys as voice_maker.CHARACTERS; "slow" (optional) = the speed factor applied on top (default .88, the series' 12% slower).
The Stranger (Dr Shortcut) is NOT here and is never synthesised: his three lines are real recordings in voice_ext/ (z06, z07, e06)."""
SWAP = {
    "arun": dict(desc="Arun, 16, a senior pupil in Kuttanad (stand-in, waiting for the teacher's OK)", mix={"hm_omega": .45, "am_puck": .55}, speed=1.0, formant=1.04, median=160, range=1.1),
    "lakshmi": dict(desc="Ms Lakshmi, a teacher in Kuttanad (stand-in, waiting for the teacher's OK)", mix={"hf_alpha": .5, "bf_emma": .5}, speed=.97, formant=1.0, median=205, range=1.0, lang="en-gb"),
    "jun": dict(desc="Kuya Jun, a barangay rescuer in Marikina, about 30 (stand-in, waiting for the teacher's OK)", mix={"am_michael": .6, "em_alex": .4}, speed=1.0, formant=1.0, median=128, range=1.1),
    "lola": dict(desc="Lola Nena, a grandmother in Marikina (stand-in, waiting for the teacher's OK)", mix={"bf_isabella": .5, "af_nicole": .3, "ef_dora": .2}, speed=.9, formant=.97, median=176, range=.95),
    "bea": dict(desc="Bea, 10, a girl in Marikina (stand-in, waiting for the teacher's OK)", mix={"af_nova": .5, "af_sky": .3, "ef_dora": .2}, speed=1.04, formant=1.14, median=285, range=1.3),
    "okafor": dict(desc="Ms Okafor, a science teacher in Houston (stand-in, waiting for the teacher's OK)", mix={"bf_emma": .5, "af_sarah": .5}, speed=1.0, formant=.98, median=186, range=.95),
    "diaz": dict(desc="Mrs Elena Diaz, a mother in Houston (stand-in, waiting for the teacher's OK)", mix={"af_sarah": .55, "ef_dora": .45}, speed=1.02, formant=1.0, median=208, range=1.15),
    "leo": dict(desc="Leo, 12, her son (stand-in, waiting for the teacher's OK)", mix={"am_puck": .55, "am_echo": .45}, speed=1.05, formant=1.1, median=225, range=1.25),
}
