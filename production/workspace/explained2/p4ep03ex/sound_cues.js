// sound_cues.js: P4 EP3 "Parts of a Leaf" (new-style Explained), THE HOOK TEST CLIP. Runs in the page; dump_cues.js -> cues_p1.json ->
// song.js. The series music: the P4 Scoop Parade, help-desk voicing (R.theme), from the first frame, ducked under every voice; the void
// deck's morning ambience under the gag and the welcome. Comic sounds on the humour bus (+3 dB), each in a gap, never on a word.
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => TL.marks[k];
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  const W = (id) => TL.lines[id].words, A = (id) => W(id)[0].a, B = (id) => W(id)[W(id).length - 1].b;
  add("theme", .05, TL.END - .2); add("deck", (W("h001")[0].b + A("h002")) / 2, TL.END);
  E(0, "glow", 0); E(.05, "slam", 0);                                         // the hook: the leaf glows, WHOSE LEAF? slams in
  [.1, .35, .6].forEach((d) => E(A("h002") + d, "softpop"));               // the three plant labels
  E(mk("skr"), "taperip"); E(mk("skr") + .05, "whirr"); E(mk("skr") + .15, "glitchfan");   // SKRRRITCH! GLITCH rolls in (his fanfare)
  E(A("g001") - .3, "scanner");                                            // his scan, before the line
  E(mk("tape") + .3, "tapestrip");                                         // SKRITCH! the leaf taped onto the trunk
  E(B("g003") + .08, "rimshot");                                           // Basil's deadpan
  E(mk("peel") + .1, "tapestrip"); E(mk("peel") + .55, "whirr");          // SKRITCH! the tape comes off; he rolls away
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
