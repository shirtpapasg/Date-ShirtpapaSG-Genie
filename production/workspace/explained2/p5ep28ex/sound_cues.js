// sound_cues.js: P5 EP28 Explained "Electrical Safety: Electric Shock, Frayed Wires, Overloading | Can You Spot 4 Hazards?" (22 Dec 2026), built on P5 EP27's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family), one bar clock, ducked under every voice:
//   theme: the cold open, the welcome, the pick, the picks, the answer, SAFE HANDS, the payoff · lite: the zoom and the four hazards, the fixes, spot the mistake
//   · the micro-world pad ALONE: the ride · a soft calm bed under the lock-in and the arms-crossed ring · calm: the close · the BLAST on "Now you know!"
// The hazards stay calm in sound too: no zaps, crackles or alarms; label pops and red traces are soft markers; FOUND! a soft cheer hit.
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => { const v = TL.marks[k]; if (v === undefined) console.error("no mark", k); return v; };
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  const W = (id) => TL.lines[id].words, A = (id) => W(id)[0].a, B = (id) => W(id)[W(id).length - 1].b, LA = A;
  const ring = (r0, d) => { for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); };
  // ---- the beds
  add("theme", .05, S.pick.t1 + .2);
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.livingzoom.t0 + .1, S.meterride.t0 - .2); add("wonder", S.meterride.t0 + .2, mk("popmove") + 1.6); add("lite", mk("popmove") + 1.6, S.fixes.t0 + .1);
  add("lite", S.fixes.t0 + .1, mk("ring0s") - .4); add("lite", mk("bells") + .8, S.spot.t1 + .2);
  add("calm", S.lock.t0 + .05, S.picks.t0 + .1); add("calm", mk("ring0s") - .4, mk("bells") + .8);
  add("theme", S.answer.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, Math.max(S.nyk.t0 + 3, A("h1305") + .3)); add("calm", A("h1306") - .6, TL.END);
  // ---- the cold open: HMPH! (a soft hmm), Pip, Momo, Basil; Heart arrives
  E(.15, "hmm"); E(B("o001") + .1, "softpop", 2); E(B("o002") + .1, "softpop", 1); E(B("o003") + .1, "rimshot"); E(B("o004") + .1, "hmm"); E(SCN.livingwelcome.t0 + .05, "softpop", 1);
  // ---- the pick, the lock-in, the picks
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "hmm"); E(B("p102") + .1, "softpop", 2); E(B("p103") + .1, "rimshot");
  // ---- the zoom (move 1): WHAT MAKES SOMETHING A HAZARD?; Momo's guess; THIS PLUG (the ring: a marker); ZOOM!
  E(LA("z101") + 1.2, "tagpop", 1); E(LA("z102") + .6, "tagpop", 2); E(mk("zlook") - .1, "marker"); E(mk("zlook") - .1, "tagpop", 3); E(mk("move") - .02, "whooshbig");
  // ---- hazard 1: WET HANDS, THE PLUG; the chips; the trace (a marker); the dotted line (a marker); the outline; FOUND! (1/4)
  E(mk("wwet") - .1, "tagpop", 1); E(mk("wplug") - .1, "tagpop", 2); E(mk("whurt") - .1, "tagpop", 3); E(mk("wharm") - .1, "tagpop", 1);
  E(LA("w105") + .2, "marker"); E(LA("w106") + .4, "tagpop", 2); E(LA("w107") + .9, "tagpop", 3); E(mk("wdots") - .1, "marker"); E(mk("whand") - .1, "tagpop", 1); E(mk("wbody") - .1, "tagpop", 2);
  [0, .9].forEach((d) => E(gapCut("w101", "w102") - .6 + d, "plip", 0));
  // ---- hazard 2: THE LAMP CORD; the red line (a marker); METAL, PLASTIC; the ring; FOUND! (2/4)
  E(mk("xcord") - .1, "tagpop", 1); E(LA("x102") + 1.0, "tagpop", 2); E(mk("xred") - .1, "marker"); E(mk("xbare") - .1, "tagpop", 3); E(mk("xmetal") - .1, "tagpop", 1); E(mk("xplastic") - .1, "tagpop", 2);
  E(mk("xaway") - .1, "tagpop", 3); E(mk("xshock") - .1, "tagpop", 1); E(LA("x108") + .2, "marker");
  // ---- hazard 3: ONE SOCKET, TWO ADAPTORS, FIVE PLUGS; ONE PLUG; ALL FIVE ON (clicks); the glow (a soft glow); FOUND! (3/4)
  E(mk("vone") - .1, "tagpop", 1); E(mk("vtwo") - .1, "tagpop", 2); E(mk("vfive") - .1, "tagpop", 3); E(LA("v102") + 1.0, "tagpop", 1); E(mk("vstart") - .1, "click"); E(mk("vrow") - .1, "tagpop", 2);
  [0, 1, 2, 3].forEach((i) => E(mk("vall") + .3 * i, "click")); E(mk("vsqueeze") - .1, "tagpop", 3); E(mk("vglow") - .1, "glow", 0); E(mk("vmuch") - .1, "tagpop", 1); E(mk("vlarge") - .1, "tagpop", 2);
  // ---- hazard 4: A FISH TANK, A SOCKET; the trace; the tail flick (plips); NEXT TO THE SOCKET; the four in a row; FOUND! (4/4)
  E(mk("ttank") - .1, "tagpop", 1); E(mk("tsock") - .1, "tagpop", 2); E(mk("tsock"), "marker"); E(LA("t102") + 1.4, "tagpop", 3); [0, .5, 1.0, 1.6].forEach((d) => E(mk("tflick") + .5 + d, "plip", 0));
  E(mk("tland") - .1, "tagpop", 1); E(mk("tmix") - .1, "tagpop", 2); [0, 1, 2, 3].forEach((i) => E(mk("found4") - .05 + .15 * i, "softpop", 1)); E(mk("tfour") - .1, "tagpop", 3);
  for (const f of ["found1", "found2", "found3", "found4"]) E(mk(f) + .02, "cheerhit");
  // ---- the ride (move 2): the Spark Zap SHRINK in; WHOOSH!; the meter; the lights off (clicks), the TV and chargers off (clicks); the tick; POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); }
  E(mk("shrinkmove") + TRX.dur(TRS, "shrink") + .1, "whoosh"); E(mk("rhome") - .1, "tagpop", 1); E(B("r102") + .1, "softpop", 1);
  E(LA("r103") + 1.2, "tagpop", 2); E(LA("r104") + .5, "tagpop", 3); E(B("r104") + .1, "rimshot"); E(mk("rhigh") - .1, "tagpop", 1); E(mk("rcounts") - .1, "tagpop", 2); E(mk("rmeter") - .1, "tagpop", 3);
  E(mk("r12") - .1, "tagpop", 1); E(LA("r111") + 1.2, "tagpop", 2); E(mk("roff") + .2, "click"); E(mk("roff") + .3, "click"); E(mk("rfewer") - .1, "tagpop", 3);
  E(mk("rcharge2") - .1, "tagpop", 1); E(mk("roff2") + .1, "click"); E(mk("roff2") + .4, "click"); E(mk("r5") - .1, "tagpop", 2); E(mk("roff2") + 1.9, "bellting"); E(mk("rless") - .1, "tagpop", 3);
  E(mk("rpart") - .1, "tagpop", 1); E(mk("rnoted") - .1, "tagpop", 2); E(B("r121") + .1, "cheerhit");
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); }
  // ---- the fixes: the board; SHAKE, SHAKE! (plips); the towel; the ticks (bellting); tape?; the electrician; the third adaptor; the spread; the lid, the pour (plips); move the tank
  E(S.fixes.t0 + .1, "paper"); E(LA("s101") + 4.2, "tagpop", 1); E(LA("s103") + .3, "pentap"); [0, .4, .8].forEach((d) => E(LA("s103") + .5 + d, "plip", 0)); E(B("s103") + .1, "rimshot");
  E(mk("sdrops") - .1, "tagpop", 2); E(mk("stowel") - .1, "tagpop", 3);
  for (const m of ["smeasure", "s2", "s3", "s4"]) E(mk(m) - .1, "bellting");
  E(LA("s108") + .5, "tagpop", 1); E(B("s108") + .1, "hmm"); E(mk("sbare") - .1, "tagpop", 2); E(mk("selec") - .1, "tagpop", 3);
  E(LA("s114") + .4, "tagpop", 1); E(mk("spict") - .1, "softpop", 1); E(mk("sone") - .1, "tagpop", 2); E(mk("sglow") - .1, "glow", 0); E(mk("sfewer") - .1, "tagpop", 3); E(mk("sspread") - .1, "whoosh"); E(mk("sgone") - .1, "tagpop", 1);
  E(LA("s121") + .6, "tagpop", 2); [0, .6, 1.2, 1.8].forEach((d) => E(mk("sfresh") + .9 + d, "plip", 0)); E(mk("sdrips") - .1, "tagpop", 3); E(mk("saway") - .1, "tagpop", 1); E(mk("sfixes") - .1, "tagpop", 2); E(mk("scare") - .1, "tagpop", 3);
  // ---- spot the mistake: Pip's easel (paper); the prompt; the ring; the TV's red light (a marker); the strike and the green rewrite; the switch off (a click); Pip's oops; the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("nred") - .1, "marker"); E(LA("n104b") + 1.6, "tagpop", 1);
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.0, "pentap"); E(mk("nwall") + .2, "click"); E(mk("nwall") - .1, "tagpop", 2); E(mk("nstandby") - .1, "tagpop", 3);
  E(B("n105") + .1, "sadtrombone", 2); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin", 0);
  // ---- the answer: THE HAZARD stamp (card 3); UNPLUG SOME!; SAFE HABIT stamps (cards 1 and 2); the coins; Basil
  E(mk("a3"), "stamp"); E(mk("aover") - .1, "tagpop", 1); E(mk("aunplug") - .1, "tagpop", 2); E(mk("a1") - .1, "tagpop", 3); E(mk("afix"), "stamp"); E(B("a106") + .1, "hmm");
  E(mk("ahand") - .1, "tagpop", 1); E(mk("aswitch") - .1, "tagpop", 2); E(mk("asafe"), "stamp"); E(mk("aoff") - .1, "tagpop", 3); E(mk("ahabits") - .1, "tagpop", 1);
  E(mk("coin") - .05, "coin", 1); E(mk("coin") + .2, "coin", 2); E(B("a111") + .1, "cheerhit");
  // ---- SAFE HANDS: the badge, the two crosses (soft markers), ASK AN ADULT; Momo by the kettle and the towel
  E(S.safe.t0 + .1, "softpop", 1); E(mk("fsock") - .1, "tagpop", 1); E(mk("fapp") - .1, "tagpop", 2); E(LA("f104") + .4, "tagpop", 3); E(mk("fadult") - .1, "tagpop", 1); E(mk("fmix") - .1, "tagpop", 2);
  // ---- the payoff: the towel rub, CLICK! (the wall switch), the red light out; a cheer hit after Basil's line
  E(mk("yta") + .2, "pentap"); E(mk("yta") + 1.8, "click"); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards; the close: the read-along chimes, the count-in, the BLAST and confetti, the like and subscribe beat, the goodbye
  for (let i = 1; i <= 3; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);
  E(S.goodbye.t0 + .1, "cheerhit"); E(mk("bsoon") - .1, "bellting");
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
