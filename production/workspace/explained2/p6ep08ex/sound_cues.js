// sound_cues.js: P6 EP8 Explained "Forms of Energy: Light, Sound, Heat, Electrical" (23 Dec 2026), built on P6 EP7's (the same beds; the events re-cued for this episode; every cue whose song.js sound takes a value passes one).
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the cold open, the welcome, the pick, the picks, the answer, the payoff · lite: ZOOM IN!, the fireworks, the spot the mistake
//   · the micro-world pad ALONE: the ride · a soft calm bed under the lock-in and the arms-crossed ring (ticks, the bell, LOCKED IN! on top)
//   · calm: the close · the BLAST on "Now you know!" · calm again under the like and subscribe beat to the end
// Comic sounds on the humour bus, each in a gap or on its sound-word, never on a word; label pops and red traces are soft markers.
// The key-word shelf: the "term" chime as each key word pops large (s3.js KW). Each Mark Sentence card: a soft paper sound as it flies in.
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => { const v = TL.marks[k]; if (v === undefined) console.error("no mark", k); return v; };
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  const W = (id) => TL.lines[id].words, A = (id) => W(id)[0].a, B = (id) => W(id)[W(id).length - 1].b, LA = A, LB_ = B;
  const ring = (r0, d) => { for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); };
  // ---- the beds (music under the whole episode)
  add("theme", .05, S.pick.t1 + .2);
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.torchzoom.t0 + .1, S.torchride.t0 - .2); add("wonder", S.torchride.t0 + .2, mk("popmove") + 1.6); add("lite", mk("popmove") + 1.6, S.fireworks.t0 + .1);
  add("lite", S.fireworks.t0 + .1, mk("ring0s") - .4); add("lite", mk("bells") + .8, S.spot.t1 + .2);
  add("calm", S.lock.t0 + .05, S.picks.t0 + .1); add("calm", mk("ring0s") - .4, mk("bells") + .8);   /* a soft calm bed under the two countdown rings */
  add("theme", S.torchanswer.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, Math.max(S.nyk.t0 + 3, A("h1305") + .3)); add("calm", A("h1306") - .6, TL.END);
  // ---- the cold open: CLICK! (the robot's switch, no battery in it), Basil, Pip's guess (softpop), Basil (hmm); Heart arrives (a soft pop)
  E(.3, "clack"); E(mk("obatt") - .1, "tagpop", 1);
  E(B("o002") + .1, "softpop", 2); E(B("o003") + .1, "softpop", 1); E(B("o004") + .1, "hmm"); E(SCN.robotwelcome.t0 + .05, "softpop", 1);
  // ---- the pick: the three things (tagpops on their labels); the cards light; the lock-in; the picks
  E(mk("lthree") - .1, "tagpop", 1); E(mk("loff") - .1, "tagpop", 2); E(mk("lbatt") - .1, "tagpop", 3);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "softpop", 1); E(B("p102") + .1, "softpop", 2); E(B("p103") + .1, "hmm");
  // ---- ZOOM IN! (move 1): the dive (whooshbig); the circuit chips; THE ENERGY VIEW (a rise); the red trace (marker); the four devices CLICK!
  E(mk("move") - .02, "whooshbig"); ["zbatt", "zbulb"].forEach((k, i) => E(mk(k) - .1, "tagpop", i + 1)); E(B("z102d") + .1, "hmm");
  E(mk("zview") - .1, "rise", 1); E(mk("zround") - .1, "tagpop", 1); E(mk("ztrace") - .05, "marker"); E(mk("zwhole") - .1, "tagpop", 2); E(mk("zpresent") - .1, "tagpop", 3);
  E(mk("zitself") - .1, "tagpop", 1); E(mk("zcloses") + .3, "clack"); E(mk("ztorch") - .1, "tagpop", 1); E(mk("zrobot") - .1, "tagpop", 2); E(mk("zstop") - .1, "tagpop", 3); E(mk("zdevices") - .1, "tagpop", 1);
  E(B("z104b") + .1, "hmm"); E(mk("zdark") - .1, "tagpop", 1); E(mk("zsee") - .1, "tagpop", 2); E(mk("zlight") - .1, "tagpop", 3);
  E(mk("zjust") - .1, "tagpop", 1); E(mk("znot") - .1, "tagpop", 2); E(mk("zwarm") - .1, "tagpop", 3); E(mk("zheat") - .1, "tagpop", 1);
  // ---- the ride (move 2): the Spark Zap SHRINK in; ZAP!; the battery chips; the switch CLICK! on and CLICK! off; the gap (marker); POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); }
  E(RA() + .2, "blip"); E(mk("rbatt") - .05, "marker"); E(mk("rnone") - .1, "tagpop", 1); E(mk("rgreen") - .1, "tagpop", 2); E(mk("rchem") - .1, "tagpop", 3); E(mk("rcpe") - .1, "tagpop", 1);
  E(SWON() + .4, "clack"); E(SWON() + .55, "bellting"); E(mk("rglows") - .1, "tagpop", 1); E(mk("rround") - .1, "tagpop", 2);
  E(B("r105b") + .1, "hmm"); E(SWOFF() + .05, "clack"); E(mk("rdark") - .1, "tagpop", 1); E(mk("rmetal") - .1, "tagpop", 2); E(mk("rgap") - .3, "marker"); E(mk("rwaiting") - .1, "tagpop", 3);
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); }
  // ---- the fireworks: the three panels; BOOM! BOOM! (two slams, far off) in the listen test; the thermometer (a rise, then a soft fall marker)
  E(mk("sside") - .05, "marker"); E(mk("slight") - .1, "tagpop", 1); E(B("s102b") + .1, "hmm");
  E(mk("listen") + .3, "slam", 1); E(mk("listen") + 1.1, "slam", 2); E(mk("shear") - .1, "tagpop", 1); E(mk("sanother") - .1, "tagpop", 2);
  E(mk("smissed") - .1, "tagpop", 1); E(B("s104b") + .1, "hmm"); E(mk("stherm") + .3, "rise", 1); E(mk("sgains") - .1, "tagpop", 1);
  E(mk("sfades") + .3, "marker"); E(mk("sloses") - .1, "tagpop", 2); E(mk("stemp") - .1, "tagpop", 3); E(mk("srelated") - .1, "tagpop", 1);
  E(mk("ssee") - .1, "tagpop", 1); E(mk("sfeel") - .1, "tagpop", 2); E(mk("saway") - .1, "tagpop", 3);
  // ---- spot the mistake: Basil's easel (paper); the prompt; the ring; the strike; the dark room; the arrows (a rise); the green rewrite; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(B("n104b") + .1, "hmm"); E(mk("non") - .05, "clack"); E(mk("narrows") - .1, "rise", 1); E(mk("nenters") - .1, "tagpop", 1);
  E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting"); E(B("n105b") + .1, "sadtrombone", 2); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin", 0);
  // ---- the answer: the gap (marker), the battery; the card 2 stamp; the flow (a rise); CONVERTED; the coin
  E(mk("agap") - .1, "tagpop", 1); E(mk("achange") - .1, "tagpop", 2); E(mk("acpe") - .1, "tagpop", 1); E(mk("aneeds") - .1, "tagpop", 2); E(mk("aonly") - .1, "tagpop", 3);
  E(mk("a2") + .2, "stamp"); E(B("a103b") + .1, "hmm"); E(mk("alook") - .1, "rise", 1); E(mk("agreen") - .1, "tagpop", 1); E(mk("achanging") - .1, "tagpop", 2);
  E(mk("aconv") - .1, "tagpop", 1); E(mk("coin") - .05, "coin", 1); E(B("a105") + .1, "softpop", 1);
  // ---- the payoff: the battery in, CLICK! the switch on, a cheer hit as the robot waves
  E(PYIN() - .05, "softpop", 2); E(PYSW(), "clack"); E(PYSW() + .15, "bellting"); E(PYSW() + 1.0, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 3; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
