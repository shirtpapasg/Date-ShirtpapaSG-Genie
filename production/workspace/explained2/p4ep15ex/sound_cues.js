// sound_cues.js: P4 EP15 Explained "How Are Shadows Formed?" (30 Nov 2026), built on P4 EP14's. Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the hook, the welcome, the pick, the picks, the answer · lite: ZOOM IN!, side by side, the spot the mistake
//   · the micro-world pad ALONE: the ride · silence: the lock-in and the arms-crossed ring (ticks, the bell, LOCKED IN!) · calm: the close
//   · the BLAST on "Now you know!"
// Comic sounds on the humour bus, each in a gap or on its sound-word, never on a word; label pops and red traces / rays are soft markers.
// The key-word shelf: the "term" chime as each key word pops large (s3.js KW). Each Mark Sentence card: a soft paper sound as it flies in.
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => TL.marks[k];
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  const W = (id) => TL.lines[id].words, A = (id) => W(id)[0].a, B = (id) => W(id)[W(id).length - 1].b;
  const ring = (r0, d) => { for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); };
  // ---- the beds
  add("theme", .05, S.pick.t1 + .2);
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.zoom.t0 + .1, S.ride.t0 - .2); add("wonder", S.ride.t0 + .2, S.side.t0 - .2);
  add("lite", S.side.t0 + .3, mk("ring0s") - .4); add("lite", mk("bells") + .8, S.spot.t1 + .2);
  add("theme", S.answer.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, S.nyk.t0 + 3);
  // ---- the hook: the slam; the bird's wings (a flap); BOING! on the bunny; ROAR! (a comic kazoo: it is only a lizard); Pip's hmm
  E(.05, "slam", 0); E(.3, "flap", 0); E(.75, "flap", 1); E(B("h001") + .1, "flutter"); E(B("p001") + .05, "boing"); E(mk("roar") + .05, "kazoo"); E(B("p003") + .1, "hmm");
  // ---- the pick: the cards pop; the lock-in (silent but for the ticks, the bell and the stamp); the picks
  ["c1", "c2", "c3"].forEach((k, i) => E(mk(k) - .1, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .05, "rimshot"); E(B("p102") + .1, "cheerhit"); E(B("p103") + .05, "hmm");
  // ---- ZOOM IN! (move 1): the whoosh; the rays drawn (markers); the paw traced; the shadow traced; Momo's question; the ✗ curve and the ✓;
  //      completely / partially; Basil's question; the mirror's bounce (BOING!) and the shadow
  E(mk("move") - .02, "whooshbig"); for (let i = 0; i < 5; i++) E(mk("move") + .9 + i * .18, "marker"); E(mk("move") + 2.3, "softpop", 1);
  E(mk("zobj") - .2, "marker"); E(mk("zblocks") - .1, "marker"); E(mk("zblocks") + .1, "tagpop", 1);
  E(LA("z104") - .2, "marker"); E(mk("behind") - .2, "softpop", 1); E(mk("zshadow") - .15, "marker"); E(mk("zshadow") - .1, "tagpop", 2);
  E(B("z105") + .1, "hmm"); E(mk("zstr2") - .2, "marker"); E(mk("zstr2") + .7, "softpop", 1); E(mk("curve") - .2, "tagpop", 2);
  E(mk("completely") - .2, "tagpop", 1); E(mk("completely") + .3, "softpop", 2);
  E(B("z108") + .1, "uhoh"); E(mk("zrefl") - .2, "marker"); E(mk("zrefl") + .6, "boing"); E(mk("zsh2") - .2, "tagpop", 2);
  // ---- the ride (move 2): SHRINK! onto a ray; ZOOM! dead straight; BONK! the rays stop at the paw; the skim; DING! on the wall; the patch
  //      traced; POP! back to size
  E(mk("shrinkmove") - .02, "shrink"); E(mk("shrinkmove") + .05, "bloop"); E(B("r102") + .1, "hmm"); E(LA("r103") + .2, "whoosh"); E(mk("rstr") - .2, "softpop", 1);
  { const h0 = gapCut("r103", "r104") + .3; E(h0, "bonk"); E(h0 + .35, "bonk"); E(h0 + .7, "bonk"); }
  E(gapCut("r104", "r105") + .3, "whoosh"); E(mk("misses") - .2, "softpop", 1); E(mk("rwall") - .2, "softpop", 2);
  E(gapCut("r105", "r106") + .3, "bellting"); E(mk("patch") - .2, "marker"); E(mk("patch") - .2, "tagpop", 1); E(mk("rshadow") - .2, "softpop", 2);
  E(gapCut("r107", "r108") + .1, "flump"); E(mk("pop") + .05, "bloop", 1); E(mk("pop") + .15, "boing");
  // ---- side by side: the row; each object (its rays drawn, its name, its shadow traced); Pip; the tubes (CLICK!), the light out, the bend
  E(S.side.t0 + .3, "softpop", 1);
  for (const [k0, k1] of [["kwopq", "sdark"], ["kwtrl", "sfaint"], ["kwtrp", "svfaint"]]) { E(mk(k0) - .1, "marker"); E(mk(k1) - .15, "marker"); E(mk(k1) - .1, "tagpop", 2); }
  E(B("s105") + .1, "ooh"); E(mk("stube") - .1, "click"); E(mk("btube") - .1, "click");
  E(mk("sout") - .2, "marker"); E(mk("sout") + .2, "sparkle"); E(mk("snone") - .2, "marker"); E(mk("snone") + .3, "sadnote");
  E(mk("sstr") - .2, "marker"); E(mk("sstr") + .7, "thump"); E(mk("sbend") - .2, "softpop", 2);
  // ---- spot the mistake: Basil's easel (paper); the prompt (slam, the arms pop); the ring (ticks, the bell, the stamp); the strike (a marker
  //      scribble) and the green rewrite (a soft chime); Basil's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + .9, "bellting");
  E(B("n105") + .1, "sadtrombone"); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin");
  // ---- the answer: the card 1 stamp; the row (the dark shadow traced); the coin; Momo's oops; Basil's ROAR! (the kazoo) in the gap
  E(mk("one") + .1, "stamp"); E(mk("ablocks") - .2, "softpop", 1); E(mk("ashadow") - .2, "marker"); E(mk("coin") - .05, "coin"); E(B("a104") + .1, "sadtrombone"); E(B("a105") + .05, "kazoo");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 4; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti");
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
