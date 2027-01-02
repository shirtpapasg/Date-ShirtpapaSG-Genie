# S1 EP6 (2D build): QA round 2 (the round-2 check's code faults), 17-18 Dec 2026
Times are in the FULL file; body = full - 18.0 s. Evidence was in the session scratchpad `qa7/` (for example `qa7/chk/spark_330.png`).
**Not to change:** the "Pip's in the pull!" take, the voice takes, the ending, any script word (these wait for the teacher).

## Must-fix
1. Sparkles at 5:30.40-5:30.60 (Pip's pose swap during "Auntie Mei is number seventeen"): the grave range in `e6art2.js`
   `[CB("a218"), SCN.a3.t0]` stopped before a301. Extend it to `CB("a302")`, or set nofx on that swap.
2. Smiles in grave lines (interim, until the teacher sends serious-face paintings):
   - Momo: in grave stretches, her half-open mouth frame in place of the closed ":3" frame (5:12.4, 5:20.5-5:21.5, 6:28.5-6:28.9, 8:35.4, 9:22.9).
   - Basil: a worried face on his run at 8:44-8:46; avoid the smile at 8:43 and 9:28 where possible.
   - Pip: during his grave lines (1:39, 2:39.5, 5:26-5:30.3, 8:12), cut to or hold a serious listener where a cut is allowed, without
     breaking the shot rules.
3. Text past box edges: size boxes from the measured rendered text width plus padding. Covers the day clock ("D" on Day 6,
   7:44-9:34), the LAST PUPA box, the headers at 1:38-1:50 and 3:42-3:48, and the logo pill ("e" of Adventure). Extend the overlap check
   to catch text crossing its own box.

## Nice-to-have
4. Banner clipped at 4:52 (top border) and 9:44-9:47 (a fragment behind the logo).
5. GLITCH's "UP2" badge mirrored when he is flipped (5:30.9-5:37.8): counter-flip it like the v0.3 plate.
6. Collapse shot 8:49-8:51: soften the hard-edged light and dark rectangles.
7. "WHERE DO THE YOUNG LIVE?" at 1:47-1:50 reads "LVE": add letter-spacing.
8. nofx on the sparkles at a104 (1:46.9) and a111 (2:26.95).
9. Subscribe beat 11:00-11:07: Basil's sling and Momo's wrist bandage, if the shared scene allows it.
