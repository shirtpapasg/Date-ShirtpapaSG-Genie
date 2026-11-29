// sound_cues.js: P4 EP3 v4 TEST CLIP (script v3: the cold open + the ZOOM IN! beat). Runs in the page (LT, LE, MK, SCN, TL); dump_cues.js
// writes window.CUES to cues_p1.json; song.js plays it. The ORIGINAL series music (P4 EP3's own Scoop Parade NOIR, the Case File voicing,
// in song.js; never Kampong Walk), ducked under every voice; the comic sounds on the humour bus (+3 dB, never on a word).
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => TL.marks[k];
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  const W = (id) => TL.lines[id].words, A = (id) => W(id)[0].a, B = (id) => W(id)[W(id).length - 1].b;
  // ---- the beds: the noir Case File voicing under the cold open; the lite voicing under the ZOOM IN! (the teaching beat)
  add("noir", S.cold.t0 + .2, S.cold.t1 + .3); add("deck", S.cold.t0, S.cold.t1 + .3); add("lite", S.zoom.t0 + .1, TL.END - .2);
  // ---- the cold open
  E(mk("cap") - .12, "capflump");                                     // the deerstalker plops on: FLUMP!
  E(mk("skr"), "taperip"); E(mk("skr") + .05, "whirr");               // GLITCH rolls in: SKRRRITCH! (the tape roll) and his wheels
  E(A("c103") - .35, "scanner");                                      // his scan (before the line)
  E(mk("pandan") + .05, "dundun");                                     // the insert: the taped mango leaf on the pandan (the noir "dun-dun")
  E(W("c105")[0].b + .12, "tapestrip");                               // SKRITCH! in the pause after "Correct."
  // ---- the bridge card
  E(mk("later") - .05, "whoosh"); E(mk("later") + .02, "slam", 0);
  // ---- ZOOM IN!
  E(mk("move") - .02, "whooshbig");                                   // the one camera move: ZOOM!
  const lab = (t) => E(t, "softpop");
  E(W("z703").find((w) => w.w.toLowerCase().startsWith("leaf")).a + .05, "marker");   // the red trace along the stalk
  lab(W("z703").find((w) => w.w.toLowerCase().startsWith("leaf")).a + .35); lab(mk("stem") - .05);
  lab(mk("plant") - .45); E(W("z704").find((w) => w.w.toLowerCase() === "leaf").a, "marker"); lab(W("z704").find((w) => w.w.toLowerCase() === "leaf").a + .15); lab(B("z704") - .2);
  E(mk("main") - .1, "marker"); lab(mk("main") + .2); lab(mk("starts") + .05);
  E(mk("round") - .1, "marker"); lab(mk("round") + .5);
  E(mk("react") + .05, "uhoh");                                       // the reaction shot: GASP!
  lab(mk("blade") - .05);                                              // LEAF BLADE
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
