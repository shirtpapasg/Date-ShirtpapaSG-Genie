// sound_cues.js: P4 EP4 Explained "Why Do Plant Parts Look So Different?" (29 Nov 2026). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP3 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the hook, the gag, the welcome, the pick, the picks, the answer · lite: ZOOM IN!, side by side, the words ·
//   the micro-world pad ALONE: the ride · silence: the lock-in (ticks, the bell, LOCKED IN!) · calm: the close · the BLAST on "Now you know!"
// Comic sounds on the humour bus, each in a gap or on its sound-word, never on a word; label pops and red-trace markers are soft.
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => TL.marks[k];
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  const W = (id) => TL.lines[id].words, A = (id) => W(id)[0].a, B = (id) => W(id)[W(id).length - 1].b;
  // ---- the beds
  add("theme", .05, S.pick.t1 + .2); add("deck", (W("h001")[0].b + A("h002")) / 2, S.welcome.t1);
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.zoom.t0 + .1, S.ride.t0 + 1.0); add("wonder", S.ride.t0 + 1.2, mk("pop") + .2);
  add("lite", mk("pop") + 1.0, S.side.t1 + .2); add("theme", S.answer.t0 + .1, S.answer.t1 + .2); add("lite", S.words.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, S.nyk.t0 + 3);
  // ---- the hook and the gag: the can pours (SPLOSH!), GLITCH rolls in, the tape, the rimshot, he rolls off (WHIRR!)
  E(0, "glow", 0); E(.05, "slam", 0); E(.05, "pour"); E(.35, "splash");
  E(mk("gin"), "whirr"); E(mk("gin") + .1, "glitchfan"); E(A("g001") - .3, "scanner");
  E(mk("tape") + .1, "tapestrip"); E(B("g003") + .08, "rimshot"); E(gapCutS("g003", "g004") + .3, "clunk"); E(mk("roll") + .15, "whirr");
  // ---- the pick: the cards pop; the lock-in (silent but for the ticks, the bell and the stamp); the picks
  ["c1", "c2", "c3"].forEach((k, i) => E(mk(k) - .1, "cardpop", i));
  { const r0 = mk("ring0"), d = mk("bell") - r0; for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp"); }
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i));
  // ---- ZOOM IN! (move 1): the whoosh; SKRITCH! x3 (the plastic leaves peel off); the red traces (marker) and label pops; the goat's BOING!
  E(mk("move") - .02, "whooshbig"); [0, 1, 2].forEach((i) => E(mk("peel") + i * .42, "taperip"));
  E(mk("spines") - .1, "sparkle"); E(mk("sl") - .4, "marker"); E(mk("sl") + .1, "term"); E(mk("little") - .6, "softpop", 1); E(mk("reduce") - .1, "softpop", 2);
  { const a = gapCutS("z106", "z107") + .2, bo = a + 1.3 + .1 + .75; E(bo, "boing"); }
  E(mk("protect") - .1, "softpop", 3); E(mk("stem") - .1, "marker"); E(mk("green") - .2, "sparkle"); E(gapCutS("z108", "z109") + .25, "softpop", 4); E(mk("makes") + .3, "softpop", 5);
  E(mk("inside") - .2, "whoosh"); E(mk("stores") - .3, "marker"); E(mk("stores") - .1, "softpop", 0);
  // ---- the ride (move 2): BLOOP! into the drop; a soft trickle; the station signs; WHOA!; BLOOP! (stored); BOINK! (the spine); POP! back
  E(mk("shrinkmove") - .02, "shrink"); E(mk("shrinkmove") + .05, "bloop"); E(A("r103") - .2, "trickle"); [A("r103") + .4, A("r104") + .3].forEach((t) => E(t, "softpop", 2));
  E(mk("settle") + .3, "bloop"); E(mk("boink") + .35, "boing"); E(gapCutS("r109", "r110") + .1, "glow", 1); E(LA_("r111") + .2, "softpop", 3); E(mk("rot") - .2, "softpop", 4); E(mk("pop") + .05, "boing");
  // ---- side by side: the red traces and the key words; SHHHK! (the planter box opens)
  E(mk("woody") - .2, "marker"); E(mk("woody") + .3, "term"); E(mk("nonwoody") - .2, "marker"); E(mk("nonwoody") + .1, "softpop", 1);
  E(mk("climber") - .1, "term"); E(mk("coils") - .3, "marker"); E(mk("light") - .3, "sparkle"); E(mk("creeper") - .1, "term"); E(mk("creeps") - .3, "marker");
  E(mk("open") + .05, "zip"); E(mk("sroot") - .2, "marker"); E(mk("sroot") + .3, "term"); E(mk("carrot") - .3, "softpop", 2); [0, 1, 2, 3, 4].forEach((i) => E(A("s117") + .3 * i, "softpop", i));
  // ---- the answer: the card 2 stamp; the coin
  E(mk("two") - .05, "stamp"); E(mk("coin") - .05, "coin");
  // ---- the words (a soft paper sound); the close: the read-along chimes, the count-in, the BLAST and confetti
  E(S.words.t0 + .1, "paper");
  for (const id of ["hk_spine_like_leaves", "hk_woody_stem", "hk_climbers", "hk_storage_roots"]) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti");
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) };
  function gapCutS(a, b, f = .5) { return B(a) + (A(b) - B(a)) * f; }
  function LA_(id) { return A(id); } })();
