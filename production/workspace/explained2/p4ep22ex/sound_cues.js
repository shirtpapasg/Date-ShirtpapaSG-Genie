// sound_cues.js: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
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
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.zoom.t0 + .1, S.ride.t0 - .2); add("wonder", S.ride.t0 + .2, mk("popmove") + 1.6); add("lite", mk("popmove") + 1.6, S.side.t0 + .1);
  add("lite", S.side.t0 + .1, mk("ring0s") - .4); add("lite", mk("bells") + .8, S.spot.t1 + .2);
  add("calm", S.lock.t0 + .05, S.picks.t0 + .1); add("calm", mk("ring0s") - .4, mk("bells") + .8);   /* a soft calm bed under the two countdown rings (their ticks and bell on top) */
  add("theme", S.answer.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, S.nyk.t0 + 3); add("calm", A("h1306") - .6, TL.END);   /* the like and subscribe beat: the calm bed back under Heart's line to the end */
  // ---- the cold open (v4): CLUNK! from the first frame (an ice cube knocks the jar: a soft clunk); Basil's line; Momo's question (a cheer
  //      hit); Pip's doubt (hmm); Heart arrives (a soft pop)
  E(.02, "softpop", 1); E(.05, "stamp"); E(mk("oice") + .2, "stamp"); E(B("o001") + .1, "rimshot"); E(B("o002") + .1, "cheerhit"); E(B("o003") + .1, "hmm"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the chips; the cards light; the lock-in; the picks
  E(mk("lmetal") - .1, "tagpop", 1); E(mk("lhot") - .1, "tagpop", 2); E(mk("ljar") - .1, "softpop", 2);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .05, "rimshot"); E(B("p102") + .1, "hmm"); E(B("p103") + .1, "cheerhit");
  // ---- ZOOM IN! (move 1): the whoosh; the ball and ring (CLINK!), the flame (FWOOM!), stuck (CLUNK!), the two outlines, Momo's question,
  //      the balance, the cold water (FSSSS!), CLINK!, the ball back to its size
  E(mk("move") - .02, "whooshbig"); E(TL.lines.z102.t + .2, "tagpop", 1); E(mk("zring") - .1, "tagpop", 2); E(mk("zcold") - .1, "tagpop", 3); E(mk("zpass") + .3, "bellting");
  E(mk("zgains") - .1, "tagpop", 1); E(mk("zflame") + .05, "whoosh"); E(mk("zflame") - .1, "tagpop", 2);
  E(mk("zstuck") + .05, "stamp"); E(mk("zstuck") - .1, "tagpop", 1); E(mk("zstuck") + .2, "marker"); E(TL.lines.z105.t + .1, "marker"); E(mk("zvol") - .1, "tagpop", 1);
  E(B("z106") + .1, "hmm"); E(TL.lines.z107.t + .1, "tagpop", 1); E(TL.lines.z107.t + .3, "tagpop", 2); E(mk("zmass") - .2, "marker"); E(mk("zmass") + .1, "tagpop", 3); E(mk("zonly") - .1, "softpop", 2);
  E(TL.lines.z108.t + .5, "splash"); E(mk("zcools") - .1, "tagpop", 1); E(mk("zslips") + .3, "bellting"); E(TL.lines.z109.t + 1.1, "marker"); E(TL.lines.z109.t + 1.0, "tagpop", 2);
  // ---- the ride (move 2): the Heat Wave SHRINK in; AIR; SWOOSH! (a big whoosh); up (a whoosh); off the hot water; FLOP! (a flump); the POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */ E(mk("rwarm") - .1, "tagpop", 1);
  E(mk("rexp") + .2, "whooshbig"); E(mk("rexp") - .1, "tagpop", 1); E(mk("rspace") - .1, "tagpop", 2); E(mk("rinfl") - .1, "tagpop", 1); E(mk("rup"), "whoosh");
  E(mk("roff") - .1, "tagpop", 1); E(mk("rloses") - .1, "tagpop", 2); E(mk("rcon") - .1, "tagpop", 3); E(mk("rflop") + .1, "flump");
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound (after Pip's voiced "POP!") */
  // ---- side by side: the tubes (the traces); the roads; the crack; the state boxes; HEAT GAINED; HEAT LOST
  E(mk("sside") - .1, "tagpop", 1); E(mk("sside") + .2, "tagpop", 2); E(mk("sliq") - .1, "tagpop", 3); E(TL.lines.s101.t + .6, "marker");
  E(mk("sroads") - .2, "tagpop", 1); E(mk("shot") - .1, "tagpop", 2); E(mk("sgaps") - .1, "marker"); E(mk("sgaps") + .1, "tagpop", 1); E(mk("sgaps") + .4, "tagpop", 2);
  E(TL.lines.s103.t + .1, "tagpop", 1); E(mk("scrack") - .1, "marker"); E(B("s103") + .1, "cheerhit"); E(mk("sstate") - .2, "tagpop", 1);
  E(TL.lines.s105.t + .2, "tagpop", 1); E(mk("swater") + .1, "tagpop", 2); E(mk("ssteam2") - .1, "tagpop", 1); E(mk("sice2") - .2, "tagpop", 2); E(B("s106") + .1, "cheerhit");
  // ---- spot the mistake: Pip's easel (paper); the prompt; the ring; the strike and the green rewrite; Pip's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + .9, "bellting");
  E(B("n105") + .1, "sadtrombone"); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin");
  // ---- the answer: the card 2 stamp; the lid (the chips); the coin; TWIST!; Basil's "I'll allow it"
  E(mk("aloose") + .2, "stamp"); E(mk("agains") - .2, "tagpop", 1); E(mk("aexp") - .1, "tagpop", 2); E(mk("aexp") + .8, "marker"); E(mk("aeasy") - .2, "tagpop", 3); E(mk("coin") - .05, "coin");
  E(A("a104") - .25, "skid"); E(B("a104") + .1, "cheerhit"); E(B("a105") + .05, "rimshot");
  // ---- the payoff (v4): the jam jar in hot water (a soft pop, the chip), POP! as Basil holds up the lid, the chip, his cheer
  E(mk("ysoak") + .1, "softpop", 1); E(mk("ysoak") + .3, "tagpop", 1); E(A("y101") - .3, "softpop", 2); E(mk("yexp") - .1, "tagpop", 2); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 4; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
