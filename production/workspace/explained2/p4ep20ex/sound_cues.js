// sound_cues.js: P4 EP20 Explained "Heat Flow" (30 Nov 2026), built on P4 EP19's. Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the cold open, the welcome, the pick, the picks, the answer, the payoff · lite: ZOOM IN!, side by side, the spot the mistake
//   · the micro-world pad ALONE: the ride · a soft calm bed under the lock-in and the arms-crossed ring (ticks, the bell, LOCKED IN! on top)
//   · calm: the close · the BLAST on "Now you know!" · calm again under the like and subscribe beat to the end
// Comic sounds on the humour bus, each in a gap or on its sound-word, never on a word; label pops and red traces are soft markers.
// The key-word shelf: the "term" chime as each key word pops large (s3.js KW). Each Mark Sentence card: a soft paper sound as it flies in.
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => { const v = TL.marks[k]; if (v === undefined) console.error("no mark", k); return v; };
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  const W = (id) => TL.lines[id].words, A = (id) => W(id)[0].a, B = (id) => W(id)[W(id).length - 1].b, LA = A;
  const ring = (r0, d) => { for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); };
  // ---- the beds (music under the whole episode)
  add("theme", .05, S.pick.t1 + .2);
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.zoom.t0 + .1, S.ride.t0 - .2); add("wonder", S.ride.t0 + .2, mk("popmove") + 1.6); add("lite", mk("popmove") + 1.6, S.side.t0 - .1);
  add("lite", S.side.t0 + .1, mk("ring0s") - .4); add("lite", mk("bells") + .8, S.spot.t1 + .2);
  add("calm", S.lock.t0 + .05, S.picks.t0 + .1); add("calm", mk("ring0s") - .4, mk("bells") + .8);   /* a soft calm bed under the two countdown rings (their ticks and bell on top) */
  add("theme", S.answer.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, S.nyk.t0 + 3); add("calm", A("h1306") - .6, TL.END);   /* the like and subscribe beat: the calm bed back under Heart's line to the end */
  // ---- the cold open (v4): BRRR! from the first frame (a soft flump + a shiver of ticks); Basil's "Obviously." (a rimshot); Momo's question
  //      (hmm); Pip's idea (hmm); Momo (hmm); Heart arrives (a soft pop)
  E(.02, "flump"); for (let i = 0; i < 4; i++) E(.1 + i * .12, "tick", 0); E(B("o001") + .05, "rimshot"); E(B("o002") + .1, "hmm"); E(B("o003") + .1, "hmm"); E(B("o004") + .1, "hmm"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the ? and the chip; the cards pop; the lock-in; the picks
  E(mk("pfeel") - .15, "tagpop", 1); E(mk("pflow") - .2, "softpop", 2);
  ["c1", "c2", "c3"].forEach((k, i) => E(mk(k) - .1, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .05, "rimshot"); E(B("p102") + .1, "hmm"); E(B("p103") + .1, "cheerhit");
  // ---- ZOOM IN! (move 1): the whoosh; the part tags; the heat lines (the trace); DRIP!; Basil's question; the chips; Momo's question; the set-up
  E(mk("move") - .02, "whooshbig"); E(mk("kwhigh") + 2.2, "tagpop", 1); E(mk("kwlow") + 2.2, "tagpop", 2);
  E(mk("zwarm") - .2, "tagpop", 1); E(mk("zflow") - .3, "whoosh"); E(mk("zflow") + .7, "marker");
  E(mk("zloses") - .2, "tagpop", 1); E(mk("zgains") - .2, "tagpop", 2); E(mk("zmelt") + .1, "splash");
  E(B("z105") + .1, "hmm"); E(mk("zcold") - .25, "tagpop", 1); E(mk("zonly") - .2, "tagpop", 2); E(mk("zonly") + .1, "bellting");
  E(B("z107") + .1, "hmm"); E(LA("z108") + .1, "tagpop", 1); E(LA("z108") + .5, "tagpop", 2);
  // ---- the ride (move 2): the Heat Wave SHRINK in; 60 °C; WHOOSH! through the wall; the readouts step (a tick each); DING! at 38; the POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */ E(mk("r60") - .2, "softpop", 1);
  E(mk("rmetal") - .1, "whoosh"); E(mk("rhot") - .2, "tagpop", 1); E(mk("rmetal") - .2, "tagpop", 2); E(mk("rcold") - .2, "tagpop", 3);
  E(mk("rrise") - .1, "tagpop", 1); E(B("r104") + .4, "tagpop", 2); E(A("r105") + .2, "tagpop", 1); E(mk("rfall") - .1, "tagpop", 2);
  E(mk("r38") - .1 + .1, "bellting"); E(mk("rsame") - .2, "softpop", 2);
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound (after Pip's voiced "POP!") */
  // ---- side by side: the graph drawn and traced; the flat part; Momo's cheer; the tea; the flame and the tea; the Sun
  E(mk("slog") - .3, "tagpop", 1); E(mk("sgraph") - .2, "tagpop", 2); E(B("s101") + .3, "marker");
  E(mk("smeet") - .1, "tagpop", 1); E(mk("sstop") - .1, "marker"); E(mk("sstop"), "tagpop", 2); E(B("s103") + .1, "cheerhit");
  E(mk("ssurr") - .2, "tagpop", 1); E(mk("sflame") - .2, "tagpop", 1); E(mk("stea") - .2, "tagpop", 2); E(mk("ssun") - .2, "tagpop", 1); E(B("s106") + .1, "cheerhit");
  // ---- spot the mistake: Momo's easel (paper); the prompt; the ring; the strike and the green rewrite; Momo's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + .9, "bellting");
  E(B("n105") + .1, "sadtrombone"); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin");
  // ---- the answer: the card 3 stamp; the paw (the chips); the coin; Pip's grin; Basil's "Very generous of me."
  E(mk("aice") + .2, "stamp"); E(mk("awarm") - .2, "tagpop", 1); E(mk("aloses") - .2, "tagpop", 2); E(mk("coin") - .05, "coin"); E(B("a104") + .1, "cheerhit"); E(B("a105") + .05, "rimshot");
  // ---- the payoff (v4): the heat lines grow (a soft whoosh), DRIP! (a splash, in the gap before Basil's line), his cheer
  E(mk("ylines") + .1, "whoosh"); E(mk("ylines") + .7, "tagpop", 1); E(mk("ydrip"), "splash"); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 4; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
