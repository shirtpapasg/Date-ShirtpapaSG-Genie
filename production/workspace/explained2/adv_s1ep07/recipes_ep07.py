"""The four guest voices that are to be matched to the teacher's clips. Recipes matched to the clips (23 Dec), PROVISIONAL until the teacher OKs them
by ear. Change an entry and run make_voice.py: only that speaker's lines are recorded again (then the usual rebuild: build_tl.py
onwards). Keys as voice_maker.CHARACTERS; "slow" (optional) = the speed factor applied on top (default .88, the series' 12% slower)."""
SWAP = {
    "guide": dict(desc="Guide Joanis, a woman (approved by the teacher 23 Dec; eq = an ffmpeg filter on his lines only, before levelling)", mix={"bf_alice": .7, "af_sky": .3}, speed=.86, formant=1.0, median=198, range=.85, lang="en-gb"),
    "ayu": dict(desc="Ayu, 17 (approved by the teacher 23 Dec; eq = an ffmpeg filter on his lines only, before levelling)", mix={"af_jessica": .6, "af_sky": .4}, speed=.92, formant=1.0, median=192, range=1.18),
    "lee": dict(desc="Mr Lee, energetic (approved by the teacher 23 Dec; eq = an ffmpeg filter on his lines only, before levelling)", mix={"am_liam": .7, "bm_daniel": .3}, speed=.97, formant=1.0, median=123, range=.95),
    "fog": dict(desc="the Gadget Seller / Dr Shortcut, this episode (approved by the teacher 23 Dec; eq = an ffmpeg filter on his lines only, before levelling)", mix={"am_adam": .6, "am_puck": .4}, speed=.78, formant=1.12, median=176, range=.8, eq="equalizer=f=1300:t=q:w=1.0:g=5,equalizer=f=350:t=q:w=1.2:g=-3,equalizer=f=2800:t=q:w=1.5:g=2"),
}
