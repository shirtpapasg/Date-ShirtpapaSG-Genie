// sound_cues.js: P4 EP19 Explained "Heat and Temperature" (30 Nov 2026), built on P4 EP18's. Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the cold open, the welcome, the pick, the picks, the answer, the payoff · lite: ZOOM IN!, side by side, the spot the mistake
//   · the micro-world pad ALONE: the ride · a soft calm bed under the lock-in and the arms-crossed ring (ticks, the bell, LOCKED IN! on top)
//   · calm: the close · the BLAST on "Now you know!" · calm again under the like and subscribe beat to the end
// Comic sounds on the humour bus, each in a gap or on its sound-word, never on a word; label pops and red traces are soft markers.
// The key-word shelf: the "term" chime as each key word pops large (s3.js KW). Each Mark Sentence card: a soft paper sound as it flies in.
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => { const v = TL.marks[k]; if (v === undefined) console.error("no mark", k); return v; };
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  const W = (id) => TL.lines[id].words, A = (id) => W(id)[0].a, B = (id) => W(id)[W(id).length - 1].b;
  const ring = (r0, d) => { for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); };
  // ---- the beds (music under the whole episode)
  add("theme", .05, S.pick.t1 + .2);
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.zoom.t0 + .1, S.ride.t0 - .2); add("wonder", S.ride.t0 + .2, mk("popmove") + 1.6); add("lite", mk("popmove") + 1.6, S.side.t0 - .1);
  add("lite", S.side.t0 + .1, mk("ring0s") - .4); add("lite", mk("bells") + .8, S.spot.t1 + .2);
  add("calm", S.lock.t0 + .05, S.picks.t0 + .1); add("calm", mk("ring0s") - .4, mk("bells") + .8);   /* a soft calm bed under the two countdown rings (their ticks and bell on top) */
  add("theme", S.answer.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, S.nyk.t0 + 3); add("calm", A("h1306") - .6, TL.END);   /* the like and subscribe beat: the calm bed back under Heart's line to the end */
  // ---- the cold open (v4): SLIDE! from the first frame (a whoosh); Momo's "Too hot!" (a rimshot); Pip's question (hmm); Basil's
  //      "Obviously." (a cheer hit); Pip's doubt (hmm); Heart arrives (a soft pop)
  E(.02, "whoosh"); E(B("o001") + .05, "rimshot"); E(B("o002") + .1, "hmm"); E(B("o003") + .1, "cheerhit"); E(B("o004") + .1, "hmm"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the pour (a soft splash into each), the chips; the cards pop; the lock-in; the picks
  E(A("l102") + .3, "splash"); E(mk("ppot") + 1.3, "splash"); E(mk("pmin") - .2, "tagpop", 1);
  ["c1", "c2", "c3"].forEach((k, i) => E(mk(k) - .1, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .05, "rimshot"); E(B("p102") + .1, "hmm"); E(B("p103") + .1, "cheerhit");
  // ---- ZOOM IN! (move 1): the whoosh; TEMPERATURE; heat (the lines); the milk and the water (markers, readings); Momo's question; the flow; temperature vs heat
  E(mk("move") - .02, "whooshbig"); E(A("z102") - .1, "tagpop", 1); E(mk("zhot") - .2, "softpop", 2); E(mk("zhot") + .2, "marker");
  E(mk("zheat") - .2, "tagpop", 2); E(mk("kwform") + 2.4, "softpop", 1);
  E(mk("zmilk") - .1, "tagpop", 1); E(mk("zinc") - .2, "softpop", 2); E(mk("zdec") - .2, "softpop", 3);
  E(B("z106") + .1, "hmm"); E(mk("zwl") - .2, "tagpop", 1); E(mk("zmg") - .2, "tagpop", 2);
  E(mk("zmeas") - .2, "tagpop", 1); E(mk("zmeas") - .2, "marker"); E(mk("zchg") - .2, "tagpop", 2);
  // ---- the ride (move 2): the Heat Wave SHRINK in; "where?"; WHOOSH!; TICK-TICK...; LOSES HEAT; FWOOSH!; GAINS HEAT; the Heat Wave POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */ E(B("r102") + .1, "flump");
  E(mk("rair") - .1, "whoosh"); E(mk("rair") - .3, "tagpop", 1); E(mk("rtable") - .3, "tagpop", 2);
  for (let i = 0; i < 8; i++) E(mk("r60") + .1 + i * .3, "tick", 0);
  E(mk("rloses") - .2, "tagpop", 1); E(mk("rdec") - .2, "softpop", 2);
  E(mk("rflow") - .1, "whoosh"); E(B("r106") + .1, "cheerhit"); E(mk("rgains") - .2, "tagpop", 1); E(mk("rinc") - .2, "softpop", 2);
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound (after Pip's voiced "POP!") */
  // ---- side by side: the ? tags flip (a pop each), the readings traced; Pip's cheer; the graphs drawn and traced; both graphs
  E(mk("sbig") + .3, "tagpop", 1); E(mk("sbig") + .7, "marker"); E(mk("ssmall") + .3, "tagpop", 2); E(mk("ssmall") + .7, "marker"); E(B("s102") + .1, "cheerhit");
  E(mk("sloses") - .2, "tagpop", 1); E(B("s103") - .3, "marker"); E(mk("sroom") - .2, "softpop", 2);
  E(mk("sgains") - .2, "tagpop", 1); E(B("s104") - .3, "marker"); E(mk("sroom2") - .2, "softpop", 2);
  E(mk("sdown") - .2, "softpop", 1); E(mk("sup") - .2, "softpop", 2); E(mk("send") - .2, "tagpop", 3);
  // ---- spot the mistake: Pip's easel (paper); the prompt; the ring; the strike and the green rewrite; Pip's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + .9, "bellting");
  E(B("n105") + .1, "sadtrombone"); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin");
  // ---- the answer: the card 2 stamp; the same pot; the coin; Momo's grin; Basil's "Now, cocoa?"
  E(mk("asame") + .2, "stamp"); E(mk("apot") - .2, "tagpop", 1); E(mk("coin") - .05, "coin"); E(B("a104") + .1, "cheerhit"); E(B("a105") + .05, "rimshot");
  // ---- the payoff (v4): the thermometers go in (a splash), the red liquids stop (DING!, in the gap before Momo's line), her cheer; the small cup slides to her
  E(mk("ydip") + .5, "splash"); E(mk("yding"), "bellting"); E(B("y101") + .15, "whoosh");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 4; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
