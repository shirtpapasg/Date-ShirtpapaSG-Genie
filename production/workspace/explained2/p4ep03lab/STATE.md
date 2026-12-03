# P4 EP3 "THE LAB" segment: WORK IN PROGRESS, PAUSED (29 Nov 2026)
The teacher OK'd the v4 test, then decided ("Go") to split the series: **TheOneApp, Explained** (the P3-style explainer) and a later
**TheOneApp, Adventure** (the story). P4 EP3 becomes the first new-style Explained episode, about 5:00, a NEW upload; outline for the teacher's
OK: the vault's `Plans/videos/P4-new/p4_ep03_explained_outline.md`. **Paused until that OK: nothing rendered here.**
- Done: `script.py` (THE LAB, Heart-led, 41 lines, 385 words), all 41 lines recorded (`make_voice.py`, P4 EP3 recipes; WAVs in RAM
  `/dev/shm/p4ep03lab/voice`, JSONs in `voice_json/`); timeline built at 2:47.7 (`build_tl.py`). r102 ("un-shrink") and r105 ("Wheee!")
  were spread by word length (pocketsphinx has no entry for "un-shrink" / "wheee"): add EXTRA entries or respell before the build.
- To change for the 5-min episode: l101 "for our case" and a106 "Now, back to the case!" go; the hook, the GLITCH gag, the welcome, the
  hibiscus match, the words card and the P3 close are added (outline).
- Engine and files copied from `../p4ep03v4/` (the staged-shot test: `s1.js` there is the model for the shot lists); `out` and `voice` are
  RAM symlinks.
- **29 Nov, later:** l101 is now "Here's the big question." and a106 "Detective Basil reads every part." (no "case"); the aligner has
  EXTRA entries for "un-shrink" and "wheee" (spellings for alignment only; the spoken words unchanged): r102 and r105 now align word by
  word. A container restart wiped /dev/shm: all 41 lines were re-recorded (all aligned); timeline 2:47.8.
