// sound_cues.js: P4 EP9 Explained "Solid, Liquid or Gas?" (29 Nov 2026), built on P4 EP8's. Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the hook, the welcome, the pick, the picks, the answer · lite: ZOOM IN!, side by side, the words ·
//   the micro-world pad ALONE: the ride · silence: the lock-in (ticks, the bell, LOCKED IN!) · calm: the close · the BLAST on "Now you know!"
// Comic sounds on the humour bus, each in a gap or on its sound-word, never on a word; label pops and red-trace markers are soft.
// The key-word shelf: the "term" chime as each key word pops large (s3.js KW).
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => TL.marks[k];
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  const W = (id) => TL.lines[id].words, A = (id) => W(id)[0].a, B = (id) => W(id)[W(id).length - 1].b;
  // ---- the beds
  add("theme", .05, S.pick.t1 + .2); add("deck", (B("h001") + A("h002")) / 2, S.welcome.t1);
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.zoom.t0 + .1, S.ride.t0 + 1.0); add("wonder", S.ride.t0 + 1.2, mk("pop") + .4);
  add("lite", S.side.t0 + .3, S.side.t1 + .2); add("theme", S.answer.t0 + .1, S.answer.t1 + .2); add("lite", S.words.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, S.nyk.t0 + 3);
  // ---- the hook: the slam; the two caps (soft pops); Pip's worry; NO NEEDLES, CAPS ON (pops), SAFE! (the stamp)
  E(0, "glow", 0); E(.05, "slam", 0); E(.5, "softpop", 0); E(.8, "softpop", 1);
  E(B("p001") + .08, "hmm"); E(A("h005") - .1, "softpop", 2); E(mk("needles") - .2, "tagpop", 1); E(mk("capson") - .2, "tagpop", 2); E(mk("safe") - .1, "stamp");
  // ---- the pick: the cards pop; the lock-in (silent but for the ticks, the bell and the stamp); the picks
  ["c1", "c2", "c3"].forEach((k, i) => E(mk(k) - .1, "cardpop", i));
  { const r0 = mk("ring0"), d = mk("bell") - r0; for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp"); }
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p102") + .05, "boing"); E(B("p103") + .05, "cheerhit");
  // ---- ZOOM IN! (move 1): the whoosh; the three states; the solid (the box, the traces, CLONK!); the liquid (GLUG-GLUG!, the bowl); the gas (FWOOSH!)
  E(mk("move") - .02, "whooshbig"); E(mk("solid") - .2, "softpop", 0); E(mk("liquid") - .2, "softpop", 1); E(mk("gas") - .2, "softpop", 2);
  E(mk("incup") - .2, "softpop", 3); E(mk("inbox") - .2, "softpop", 4); E(mk("keeps") - .2, "marker");
  E(mk("dshape") - .3, "marker"); E(mk("dvol") - .2, "softpop", 5);
  E(mk("fixed") - .1, "lift"); E(mk("fixed") + 1.0, "clunk"); E(mk("fixed") - .1, "tagpop", 1); E(mk("change") - .2, "softpop", 0);
  E(mk("hundred") - .2, "softpop", 1); E(mk("tall") + 1.1, "glug", 0); E(mk("tall") + 1.5, "glug", 1); E(mk("tall") + 1.9, "glug", 2); E(mk("tall") + 1.2, "pour"); E(mk("wide") - .2, "softpop", 2);
  E(mk("lvol") - .3, "marker"); E(B("z109") + .1, "cheerhit");
  E(mk("balloon") - .2, "softpop", 3); E(mk("bigbox") + .2, "heatwhoosh"); E(mk("bigbox") + .5, "sparkle");
  E(mk("gshape") - .3, "softpop", 4); E(mk("gvol") - .3, "softpop", 5); E(mk("gfill") - .3, "marker");
  // ---- the ride (move 2): SHRINK! into the barrel; CREAK! (the plunger in); COMPRESSED; BOING! (it springs back); CLUNK! (the water one); POP!
  E(mk("shrinkmove") - .02, "shrink"); E(mk("shrinkmove") + .05, "bloop");
  E(mk("fills") - .2, "softpop", 0); E(mk("pushed") + .3, "creak"); E(mk("pushed") + 1.1, "creak");
  E(mk("squashed") - .2, "softpop", 1); E(mk("squashed") + .1, "marker"); E(B("r106") + .1, "squeak");
  E(mk("springs") + .1, "boing"); E(mk("rwater") - .2, "softpop", 2); E(A("r109") - .3, "clunk");
  E(mk("cannot") - .3, "marker"); E(mk("cannot") + .5, "softpop", 3); E(mk("pop") - .05, "bloop", 1); E(mk("pop") + .05, "boing");
  // ---- side by side: the glass and the bowl (traces); the syringes after the push; the tyre (HISS-HISS!, the pump)
  E(mk("sfirst") - .1, "softpop", 0); E(mk("stall") - .2, "marker"); E(mk("swide") - .2, "marker"); E(mk("same") - .2, "tagpop", 1);
  E(mk("after") - .3, "creak"); E(mk("after") + .7, "marker"); E(B("s104") + .1, "cheerhit");
  E(mk("pump") + .5, "ropehiss"); E(mk("pump") + 1.75, "ropehiss"); E(mk("tyre") - .2, "softpop", 1); E(mk("full") + .2, "tagpop", 2); E(B("s106") + .1, "rimshot");
  // ---- the answer: the card 1 stamp; the result notes; the coin; Momo's oops (the sad trombone); Pip's TOK!
  E(mk("aair") - .05, "stamp"); E(mk("acomp") - .3, "softpop", 1); E(mk("akeeps") - .3, "softpop", 2); E(mk("coin") - .05, "coin"); E(B("a104") + .1, "sadtrombone"); E(mk("kept") - .05, "tok");
  // ---- the words (a soft paper sound); the close: the read-along chimes, the count-in, the BLAST and confetti
  E(S.words.t0 + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti");
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
