// sound_cues.js: P4 EP3 "Parts of a Leaf" (the first new-style Explained episode). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the hook, the gag, the welcome, the pick, the picks, the answer · lite: ZOOM IN!, side by side, the words ·
//   the micro-world pad ALONE: the ride · silence: the lock-in (ticks, the bell, LOCKED IN!) · calm: the close · the BLAST on "Now you know!"
// Comic sounds on the humour bus (+3 dB), each in a gap, never on a word; label pops and red-trace markers are soft.
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => TL.marks[k];
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  const W = (id) => TL.lines[id].words, A = (id) => W(id)[0].a, B = (id) => W(id)[W(id).length - 1].b, wa = (id, w) => { const x = W(id).find((q) => q.w.toLowerCase().replace(/[^a-z-]/g, "") === w); return x ? x.a : A(id); };
  // ---- the beds
  add("theme", .05, S.pick.t1 + .2); add("deck", (W("h001")[0].b + A("h002")) / 2, S.welcome.t1);
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.zoom.t0 + .1, S.ride.t0 + 1.0); add("wonder", S.ride.t0 + 1.2, mk("pop") + .2);
  add("lite", mk("pop") + 1.2, S.compare.t1 + .2); add("theme", S.match.t0 + .1, S.answer.t1 + .2); add("lite", S.words.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, S.nyk.t0 + 3);
  // ---- the hook and the gag (as the approved test)
  E(0, "glow", 0); E(.05, "slam", 0); [.1, .35, .6].forEach((d) => E(A("h002") + d, "softpop"));
  E(mk("skr"), "taperip"); E(mk("skr") + .05, "whirr"); E(mk("skr") + .15, "glitchfan"); E(A("g001") - .3, "scanner");
  E(mk("tape") + .3, "tapestrip"); E(B("g003") + .08, "rimshot"); E(mk("peel") + .1, "tapestrip"); E(mk("peel") + .55, "whirr");
  // ---- the pick: the cards pop; the lock-in (silent but for the ticks, the bell and the stamp); the picks
  ["c1", "c2", "c3"].forEach((k, i) => E(mk(k) - .1, "cardpop", i));
  { const r0 = mk("ring0"), d = mk("bell") - r0; for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp"); }
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i));
  // ---- ZOOM IN! (move 1): the whoosh; the red traces (marker) and label pops; a chime on each key word
  E(mk("move") - .02, "whooshbig");
  E(mk("blade") - .1, "term"); E(mk("stalk"), "marker"); E(mk("stalk") + .3, "term"); E(mk("stem") - .05, "softpop", 1);
  E(mk("plant") - .45, "softpop", 2); E(mk("leafst"), "marker"); E(B("z106") - .2, "softpop", 3);
  E(mk("main") - .1, "marker"); E(mk("main") + .2, "softpop", 4); E(mk("starts") + .05, "softpop", 5); E(mk("smaller") - .2, "sparkle"); E(mk("smaller") + 1.3, "softpop", 0);
  E(mk("round") - .1, "marker"); E(mk("round") + .5, "softpop", 1);
  // ---- the ride (move 2): BLOOP! into the drop; a soft trickle; the station signs; BLOOP! at the join; a bell chord on the net; POP! back
  E(mk("shrinkmove") - .02, "shrink"); E(mk("shrinkmove") + .05, "bloop"); E(A("r103") - .2, "trickle"); [A("r103") + .4, A("r104") + .3, A("r106") + .3].forEach((t) => E(t, "softpop", 2));
  E(B("r105") + .05, "boing"); E(mk("join") + .32, "bloop"); E(A("r109") + .2, "glow", 1); E(mk("pop") + .05, "boing"); E(mk("netv") - .2, "term");
  // ---- side by side: the red traces and the key words
  E(mk("parv") - .2, "marker"); E(mk("parv") + .1, "term"); E(A("v102") + .6, "softpop", 3);
  E(mk("straight") - .3, "marker"); E(mk("straight") + .2, "softpop", 4); E(mk("jagged") - .3, "marker"); E(mk("jagged") + .2, "softpop", 5); E(mk("both"), "whoosh");
  // ---- the answer: three ticks; the card 3 stamp; the coin
  [mk("t1"), mk("t2"), mk("t3")].forEach((t, i) => E(t - .05, "softtick", i)); E(B("x103") + .1, "cheerhit");
  E(mk("three") - .05, "stamp"); E(mk("coin") - .05, "coin");
  // ---- the words (a soft paper sound); the close: the read-along chimes, the count-in, the BLAST and confetti
  E(S.words.t0 + .1, "paper");
  for (const id of ["hk_leaf_blade", "hk_leaf_stalk", "hk_net_veins", "hk_parallel_veins"]) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti");
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
