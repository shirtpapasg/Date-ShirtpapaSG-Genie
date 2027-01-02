// sound_cues.js: P4 EP4's sound plan for THE SAMPLE (the cold open and the title; the script's section 3; runs in the page: LT, LE, MK, SCN,
// TL). dump_cues.js writes window.CUES to cues_p1.json; song.js plays it. Every sound hangs on the SAME mark the picture uses (script.py).
// The ORIGINAL series music, the P4 "Scoop Parade" family (never Kampong Walk), one bar clock, 0.8 s crossfades, ducked under every voice:
// R.theme   Scoop Parade, the HELP-DESK voicing (the desk-bell ding on beat 1; EP2's, teased by EP3's tag): from the first word to the title
// R.deck    the void deck in the morning (mynahs, a koel far off, a lift chime)
// Comic sounds on the humour bus (+3 dB over the dialogue, never on a word): the desk bell DING!, the pigeon's loud KOO!, the small guilty
// BEEP-BOOP, the scanner, SKRITCH! (the tape), rimshot 1, the hop thump. The title: a whoosh, the help-desk voicing's two-note "ding-dong".
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => TL.marks[k];
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  // ---- the beds: the help-desk voicing on the first word, through the title; the void-deck morning under the cold open
  add("theme", S.cold.t0 + .2, TL.END - .3); add("deck", S.cold.t0, S.cold.t1 + .4);
  // ---- the cold open
  E(mk("ding") - .02, "deskbell");                                   // Spike bumps the desk bell: DING!
  E(mk("button") - .2, "tagpop", 0);                                       // Basil does up his last button
  E(mk("inWater") - .05, "softpop"); E(mk("inDark") - .05, "softpop");   // the two insets ('pip' pops)
  E(mk("leaves4") + .1, "rustle");                                    // the tape end flaps
  E(mk("turn") + .05, "whum");                                       // all three turn to GLITCH
  E(mk("koo") + .05, "pigeonkoo", 1.12);                             // the loud pigeon KOO! (voice level)
  E(LE("c106") + .05, "beepboop");                                   // one small guilty BEEP-BOOP
  E(mk("blade") - .3, "scanner"); [0, 1].forEach((i) => E([mk("blade"), mk("stalk")][i] + .55, "beep", i)); E(mk("nofood") + 1.0, "beep", 2);
  E(mk("installed") + .4, "tapestrip");                              // the flashback: SKRITCH!
  E(mk("rim") + .02, "rimshot");                                     // rimshot 1 ("a cucumber with opinions")
  E(mk("hop") + .2, "hop", 1);                                       // Spike's indignant hop
  // ---- the title: a whoosh, the clipboard slams, the help-desk "ding-dong"
  E(mk("title") - .1, "whoosh"); [0, .35].forEach((d) => E(mk("title") + d, "slam", 0)); E(mk("title") + .7, "dingdong");
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
