// sound_cues.js: P6 EP10 Explained "How High Can the Skateboarder Go? Energy on a Ramp" (2 Jan 2027), built on P6 EP9's (the same beds and
// sounds; the events re-cued for this episode; every cue whose song.js sound takes a value passes one).
// The ORIGINAL series music, one bar clock, ducked under every voice: theme: the cold open, the welcome, the pick, the picks, the answer,
// the payoff · lite: ZOOM IN!, the sand test, the ramp, side by side, the playground, the spot the mistake · the micro-world pad ALONE: the
// ride · a soft calm bed under the lock-in and the arms-crossed ring · calm: the close · the BLAST on "Now you know!".
// Comic sounds on the humour bus, each in a gap or on its sound-word (CLACK! ZOOM! THUD! RUMBLE!), never on a word; chips are soft markers.
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => { const v = TL.marks[k]; if (v === undefined) console.error("no mark", k); return v; };
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  const W = (id) => TL.lines[id].words, A = (id) => W(id)[0].a, B = (id) => W(id)[W(id).length - 1].b, LA = A, LB_ = B;
  const ring = (r0, d) => { for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); };
  // ---- the beds (music under the whole episode)
  add("theme", .05, S.pick.t1 + .2); add("theme", S.picks.t0 + .1, S.picks.t1 + .2);
  add("lite", S.zoomramp.t0 + .1, S.wheelride.t0 - .2); add("wonder", S.wheelride.t0 + .2, mk("popmove") + 1.6); add("lite", mk("popmove") + 1.6, mk("ring0s") - .4); add("lite", mk("bells") + .8, S.spot.t1 + .2);
  add("calm", S.lock.t0 + .05, S.picks.t0 + .1); add("calm", mk("ring0s") - .4, mk("bells") + .8);
  add("theme", S.answer.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, Math.max(S.nyk.t0 + 3, A("h1305") + .3)); add("calm", A("h1306") - .6, TL.END);
  const tp = (ks) => ks.forEach((k, i) => E(mk(k) - .1, "tagpop", 1 + (i % 3)));
  const hm = (ids) => ids.forEach((id) => E(B(id) + .1, "hmm"));
  // ---- the cold open: CLACK! (the marble settles behind its peg), the dotted line (a marker), the guesses; Heart arrives
  E(.35, "clack"); E(mk("osame") + .3, "marker"); tp(["oland", "opaw", "ohigher", "omarble"]); E(B("o002") + .1, "softpop", 2); E(B("o004") + .1, "hmm"); E(S.welcome.t0 + .05, "softpop", 1); tp(["hhigh", "hinv"]);
  // ---- the pick: the ramp (tagpops on its chips); the cards light; the lock-in; the picks
  tp(["lskate", "ltop", "lpush", "ldown", "lup", "lhow"]);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "softpop", 1); E(B("p103") + .1, "hmm");
  // ---- ZOOM IN! (a cut, ZOOM!): the red line (a marker); the bar (a rise)
  E(mk("move") - .02, "whooshbig"); tp(["zoomin", "ztop", "zmoving", "zhelmet", "zpads", "znone", "zlets", "zrolls", "zstored", "zwhere", "zheight", "zbecause"]); E(mk("zline") - .2, "marker"); hm(["z102c", "z102g"]); E(mk("kwgr") - .4, "rise", 1);
  // ---- the sand test: the catches open (clack), THUD!; the deeper dent
  tp(["dmore", "dtest", "dsame", "dten", "dforty", "dpaws", "ddiff", "donly", "dgpe"]); E(mk("dropgo"), "clack"); E(mk("dropgo") + .55, "slam", 1); E(mk("ddeep") - .1, "marker"); hm(["d101b"]);
  // ---- down the ramp: the bars; the speed readings (blips)
  tp(["edown", "eshrink", "egrow", "eother", "emoving", "echanged", "eall", "eke", "efast", "esteep", "einc", "emost", "eturns"]); E(mk("egpe") - .1, "marker"); E(mk("enext") - .1, "marker");
  ["etop", "ehalf", "ebottom"].forEach((k) => E(mk(k) - .1, "blip")); ["ezero", "efour", "esix"].forEach((k) => E(mk(k) - .05, "marker")); hm(["e101b", "e105b"]);
  // ---- up the other side
  tp(["fup", "fwhere", "fnew", "fshrink", "fslow", "fgrow", "fhigher", "fown", "fback", "fconv", "fke", "fgpe", "fwhy", "felse"]); E(mk("fbars") - .1, "marker"); hm(["f101b", "f104b"]);
  // ---- the ride: the Spark Zap SHRINK in; RUMBLE! (a whirr); the thermometers (a rise); POP! back
  tp(["shrink", "rwheel"]); { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); }
  E(RA() + .3, "whirr", 1.2); E(A("r104") + .2, "whirr", 1.4); E(mk("rrolling"), "whirr", 1.0);
  E(mk("rrumb") - .1, "whirr", 1.1); tp(["rflat", "rdrop", "rwhere", "rhear", "rnoise", "rparked", "rstill", "rconv", "rsound", "rse", "rfeel", "rwarm", "rsun", "rtoo", "rroll", "rheat", "rhe", "rcatch", "rrings", "rarrows", "rair", "revery", "rlift", "ruseful", "rlower", "rgo"]);
  E(mk("rke") - .1, "marker"); E(mk("rtherm") - .3, "rise", 1); E(mk("rthirty") - .1, "marker"); E(mk("rour") - .1, "marker"); hm(["r104b", "r106b", "r108"]);
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); }
  // ---- side by side: the gates lift (clack); the speed readings (blips); the red lines (markers)
  tp(["sside", "slow", "shigh", "ssame", "sheight", "sfurther", "stest", "sspeed", "sone", "stwo", "swhy", "sgpe", "sbottom", "ske", "sinc", "srule", "slonger"]); E(mk("cargo"), "clack"); E(mk("cargo") + .75, "blip"); E(mk("cargo") + .85, "blip");
  E(mk("slines"), "marker"); E(mk("sfifty") - .05, "marker"); E(mk("shundred") - .05, "marker"); E(mk("sstart") - .1, "marker"); hm(["s102b"]);
  // ---- the playground: the slides (soft whooshes as she slides)
  tp(["tshort", "ttall", "tsits", "tdad", "tfaster", "tsooner", "tgpe", "tke"]); E(mk("tshort"), "whoosh"); E(mk("tspeed") + .9, "blip"); E(mk("tspeed") + 1.3, "blip"); E(mk("ttwo") - .05, "marker"); E(mk("tthree") - .05, "marker"); E(mk("tagain") - .1, "marker"); hm(["t102b"]);
  // ---- spot the mistake: Basil's easel (paper); the prompt; the ring; the cross; the green rewrite; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("l1") - .1, "tagpop", 1); E(mk("l2") - .1, "tagpop", 2); E(mk("l3") - .1, "tagpop", 3); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); tp(["nwhere", "nwheel", "nrumb", "nwarm", "nforms", "nfour", "nform"]);
  E(mk("fixw") - .2, "marker"); E(mk("fixh") - .1, "tagpop", 1); E(mk("fixs") - .1, "tagpop", 2); E(mk("fixs") + .9, "bellting"); E(B("n105") + .1, "sadtrombone", 2); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin", 0);
  // ---- the answer: the dotted line; 200 and 180; card 2 (stamp); heat and sound; the coin
  E(mk("adot") - .3, "marker"); tp(["astart", "astop", "achange", "awhy", "alabels", "aless", "aever", "afast", "apush", "aspeed", "aheight", "anever", "akeeps", "alower"]); E(mk("anumber") - .1, "cardpop", 1); E(mk("a2") - .1, "stamp");
  E(mk("aheat") - .05, "marker"); E(mk("asound") + .1, "marker"); hm(["a103b"]); E(mk("coin") - .05, "coin", 1); E(B("a106") + .1, "softpop", 1);
  // ---- the payoff: the peg lets go (a soft whoosh), CLACK! into the cup, a cheer hit
  E(PYA() + .05, "whoosh"); E(PYA() + PYD, "clack"); tp(["yhow", "yheat", "ysound", "ylower"]); E(mk("ylower") + .5, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 2; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
