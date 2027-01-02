// sound_cues.js v2 (20 Dec 2026: the zoom, ride, side, spot and answer cues re-cued for the Socratic rewrite, GUESS hmms and AHA bell-tings as P5 EP21 v2). v1: P5 EP22 Explained "Closed Circuits: Battery, Bulb, Switch, Electric Current" (10 Dec 2026), built on P5 EP21's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP21 Explained "Systems Working Together: Heart Rate, Breathing Rate" (3 Dec 2026), built on P5 EP20's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP20 Explained "Transport in Plants and Humans: Separate Tubes, a Pump" (3 Dec 2026), built on P5 EP19's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP19 Explained "The Circulatory System: Heart, Blood Vessels, Blood" (3 Dec 2026), built on P5 EP18's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP18 Explained "Plants, Fish and Humans: Tiny Openings, Gills, Lungs" (3 Dec 2026), built on P5 EP17's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP17 Explained "Inhaled and Exhaled Air: Limewater, Carbon Dioxide" (3 Dec 2026), built on P5 EP16's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP16 Explained "Respiratory System: Nose, Windpipe, Lungs, Nitrogen" (3 Dec 2026), built on P5 EP15's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP15 Explained "Plant Transport: Food-Carrying Tubes" (3 Dec 2026), built on P5 EP14's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP14 Explained "Plant Transport: Water-Carrying Tubes, Roots", built on P5 EP13's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP13 Explained "Water for Life: Conserve Water, Water Pollution". Earlier: P5 EP12 Explained "The Water Cycle: Evaporation, Condensation, Clouds, Rain". Earlier: P5 EP11 Explained "Evaporation: Temperature, Surface Area, Wind". Earlier: P5 EP10 Explained "Condensation: Where Do the Drops on a Cold Can Come From?" (3 Dec 2026), built on P5 EP9's. Earlier: P5 EP9 Explained "Melting, Freezing, Boiling" (3 Dec 2026), built on P5 EP8's. Earlier: P5 EP8 Explained "A New Plant Moves In" (3 Dec 2026), built on P5 EP7's. Earlier: P5 EP7 Explained "Flowering Plants: What Comes First?" (3 Dec 2026), built on P5 EP6's. Earlier: P5 EP6 Explained "Germination" (1 Dec 2026), built on P5 EP5's. Earlier: P5 EP5 Explained "Seed Dispersal" (1 Dec 2026), built on P5 EP4's (the same beds; the events re-cued). Earlier: P5 EP4 Explained "Fertilisation in Plants" (1 Dec 2026), built on P5 EP3's (the same beds; the events re-cued). Earlier: P5 EP3 Explained "Flower Parts and Pollination" (1 Dec 2026), built on P5 EP1's (the same beds; the events re-cued). Earlier: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the cold open, the welcome, the pick, the picks, the answer, the payoff · lite: ZOOM IN!, side by side, the spot the mistake, SAFE HANDS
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
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.zoom.t0 + .1, S.ride.t0 - .2); add("wonder", S.ride.t0 + .2, mk("popmove") + 1.6); add("lite", mk("popmove") + 1.6, S.side.t0 + .1);
  add("lite", S.side.t0 + .1, mk("ring0s") - .4); add("lite", mk("bells") + .8, S.spot.t1 + .2);
  add("calm", S.lock.t0 + .05, S.picks.t0 + .1); add("calm", mk("ring0s") - .4, mk("bells") + .8);   /* a soft calm bed under the two countdown rings (their ticks and bell on top) */
  add("theme", S.answer.t0 + .1, S.answer.t1 + .1); add("lite", S.safe.t0 + .05, S.safe.t1 + .1); add("theme", S.payoff.t0, S.home.t1 + .2); add("calm", S.kwrecap.t0, Math.max(S.nyk.t0 + 3, A("h1305") + .3)); add("calm", A("h1306") - .6, TL.END);   /* the like and subscribe beat: the calm bed back under Heart's line to the end */
  // ---- the cold open: TWIST! (Momo's torch: a ratchet of soft clicks), Momo (softpop), Pip (softpop), a rimshot after Basil's "Obviously.", Pip (hmm); Heart arrives (a soft pop)
  [0, .14, .28, .42, .56].forEach((d) => E(.35 + d, "chainclick", 0));   /* TWIST! (a ratchet of soft clicks) */ E(B("o001") + .1, "softpop", 2); E(B("o002") + .1, "softpop", 1); E(B("o003") + .1, "rimshot"); E(B("o004") + .1, "hmm"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the desk lamp (GOOD BATTERY, GOOD BULB, SWITCH: ON: tagpops); WHY? (tagpop); the cards light; the lock-in; the picks
  E(mk("kwbat") - .1, "tagpop", 1); E(mk("lbulb") - .1, "tagpop", 2); E(mk("kwsw") - .1, "tagpop", 3); E(mk("lwhy") - .1, "tagpop", 3);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "hmm"); E(B("p102") + .1, "softpop", 2); E(B("p103") + .1, "rimshot");
  // ---- ZOOM IN! (move 1), v2: the parts pop onto the bench (pops); THE LAMP'S PARTS, WHICH ONE? (tagpops); the battery (a marker for the
  //      trace; BATTERY, ENERGY SOURCE); the loop: WIRES, THE SWITCH TOO!, BACK TO THE BATTERY (tagpops); the switch CLICK! on "on" and "off";
  //      ZOOM! (the dive: whooshbig); the bulb's traces (markers; METAL TIP, METAL CASING, TWO METAL CONTACTS); the filament trace (a marker;
  //      FILAMENT, JOINS...); the ? marks; the clips (clicks), the battery joined, GLOW! (a glow)
  for (let i = 0; i < 4; i++) E(S.zoom.t0 + .2 + i * .35, "softpop", i % 3); E(mk("zparts") - .1, "tagpop", 1); E(mk("zwhich") - .1, "tagpop", 2);
  E(mk("zbat") - .1, "tagpop", 1); E(mk("zbat") - .05, "marker"); E(mk("zsrc") - .1, "tagpop", 2);
  E(mk("zwire") - .1, "tagpop", 1); E(mk("zsw") - .1, "tagpop", 3); E(mk("zback") - .1, "tagpop", 2); E(mk("zon") - .1, "click"); E(mk("zoff") - .1, "click");
  E(mk("zjob") - .1, "tagpop", 1); E(mk("zjob") + .2, "tagpop", 2); E(mk("zjob") + .5, "tagpop", 3);
  E(mk("move") - .02, "whooshbig");
  E(mk("ztip") - .1, "tagpop", 2); E(mk("ztip") - .05, "marker"); E(mk("zcase") - .1, "tagpop", 3); E(mk("zcase") - .05, "marker"); E(mk("zcont") - .1, "tagpop", 1);
  E(mk("kwfil") - .05, "marker"); E(mk("kwfil") + 2.4, "tagpop", 1); E(mk("kwfil") + 2.8, "tagpop", 2); E(mk("zwhere") + .1, "softpop", 1); E(mk("zwhere") + .35, "softpop", 2); E(mk("zboth") - .1, "tagpop", 3);
  { const jt = mk("jcase") + .35; E(mk("jtip") - .1, "click"); E(mk("jcase") - .1, "click"); E(jt, "tagpop", 3); E(jt + .3, "glow", 0); }
  // ---- the ride (move 2): the Spark Zap SHRINK in; WHOOSH! (the rush); Momo (softpop); the filament (GLOW!; OUT OF THE BATTERY, ALONG THE WIRE,
  //      THROUGH THE FILAMENT: tagpops); round the loop (ZIP!: a whoosh; ALL THE WAY ROUND); IN / OUT (tagpops); ELECTRIC CURRENT (a rise);
  //      Pip: a cheer hit; POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */
  E(mk("shrinkmove") + TRX.dur(TRS, "shrink") + .1, "whoosh"); E(B("r102") + .1, "softpop", 1);
  { const c0 = gapCut("r110", "r110b"); E(c0 + .05, "tagpop", 1); } E(mk("ralong") - .1, "tagpop", 2); E(mk("rfil") - .2, "glow", 0); E(mk("rfil") - .1, "tagpop", 3);
  { const c0 = gapCut("r111", "r111b"); E(Math.max(c0 + .05, mk("rway") - .1), "tagpop", 1); } E(mk("rback") - .1, "whoosh");
  { const h0 = gapCut("r111b", "r111c"); E(h0 + .3, "tagpop", 1); E(h0 + .5, "tagpop", 2); }
  E(mk("rflowing") - .1, "tagpop", 1); E(mk("rloop") - .1, "tagpop", 2);
  E(mk("kwcur") + .2, "rise", 1);
  { const h0 = kwCut("r112c", "r106", "kwcur"); E(h0 + .3, "tagpop", 1); E(h0 + .5, "tagpop", 2); }
  E(B("r114") + .1, "cheerhit");
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound */
  // ---- side by side: SIDE BY SIDE, WHY IS THIS ONE LIT? (tagpops); the closed circuit traced (a marker; NO GAPS, CURRENT FLOWS, BULB LIGHTS
  //      UP); the open circuit: the clip lifts (a click), the gap circled (a marker; A GAP, BULB STAYS DARK); the names (a tagpop); the lever
  //      switch (SWITCH; CLICK! open, CLICK! close; OPENS AND CLOSES THE GAP); Momo's switch (two clicks)
  E(mk("sside") - .1, "tagpop", 1); E(mk("sfirst") - .1, "tagpop", 2);
  E(LA("s111d") - .2, "marker"); E(mk("sgaps") - .1, "tagpop", 1); E(mk("sflows") - .1, "tagpop", 2); E(mk("slit") - .1, "tagpop", 3);
  E(mk("slift") - .1, "click"); E(mk("sgap") - .1, "tagpop", 1); E(mk("sgap") - .05, "marker"); E(mk("sdark") - .1, "tagpop", 2); E(mk("kwoc") + 2.4, "tagpop", 3);
  E(mk("sswitch") - .1, "tagpop", 1); E(mk("swopen") - .1, "click"); E(mk("swclose") - .1, "click"); E(mk("spurp") - .1, "tagpop", 2);
  E(mk("click1") - .05, "click"); E(mk("click2") - .05, "click");
  // ---- v2 (the Socratic rewrite): a "hmm" after each wrong guess, a bell-ting near the end of each aha line, a soft tagpop as each new
  //      close-up chip pops (the KW shelf words get the "term" chime instead)
  const GUESS = ["z110c", "z112b", "z113b", "z114b", "z115b", "r110c", "s111b", "s112b", "s113b"];
  const AHA = ["z111d", "z111e", "z112g", "z112h", "z113c", "z114c", "z115d", "z116b", "r111b", "r111d", "r111e", "r112b", "r113b", "s111e", "s112d", "s112f", "s112h", "s113f", "s113h", "n110", "a110c", "a110e"];
  GUESS.forEach((id) => E(B(id) + .1, "hmm")); AHA.forEach((id) => E(B(id) - .2, "bellting"));
  ["zshiny", "zplus", "zminus", "znew", "zflow", "zbulb", "zloop", "zonem", "zhair", "zthin", "zpointy", "jglow", "jterm", "jboth", "rdrink", "rthrough", "rlong",
   "snewer", "sturn", "sstop", "ssame", "smakes", "scur", "aloose", "fbat", "fsock"].forEach((k, i) => { if (TL.marks[k] !== undefined) E(mk(k) - .1, "tagpop", 1 + i % 3); });
  // ---- spot the mistake: Pip's easel (paper); the prompt; the ring; the strike and the green rewrite; Pip's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone", 2); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin", 0);
  // ---- the answer (v2): THE BULB HOLDER (tagpop); A GAP (the trace: a marker), OPEN, NO CURRENT; the wire pushed home as Basil's shot opens
  //      (CLICK!), GLOW!, CLOSED, THE LAMP LIGHTS UP; the card 3 stamp; the coin; Momo (a cheer hit after "Got it.")
  E(mk("aholder") - .1, "tagpop", 1); E(mk("agap") - .1, "tagpop", 1); E(mk("agap") - .05, "marker"); E(mk("aopen") - .1, "tagpop", 2); E(mk("aflows") - .1, "tagpop", 3);
  E(gapCut("a110d", "a110e") + .6, "click"); E(mk("aclosed") - .1, "tagpop", 1); E(mk("alit") - .1, "glow", 0); E(mk("alit") - .05, "tagpop", 2);
  E(mk("a3") + .2, "stamp"); E(mk("coin") - .05, "coin", 1); E(B("a105") + .1, "cheerhit");
  // ---- SAFE HANDS: the badge (a soft pop as it springs in; the tick and the cross: tagpops); Basil (KEEP WATER AWAY: tagpop)
  E(SCN.safe.t0 + .1, "softpop", 1); E(mk("fbat") - .2, "tagpop", 1); E(mk("fsock") - .2, "tagpop", 2); E(mk("fwater") - .1, "tagpop", 3);
  // ---- the payoff: the cap twists tight (soft ratchet clicks, CLICK!), the torch shines (GLOW!); GAP CLOSED (tagpop); a cheer hit after Momo's line
  [0, .12, .24].forEach((d) => E(mk("ytwist") - .1 + d, "chainclick", 0)); E(mk("ytwist") + .3, "click"); E(mk("ylight") + .05, "glow", 0); E(mk("ygap") - .1, "tagpop", 1); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 3; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
