// sound_cues.js: P5 EP23 Explained "Electrical Conductors and Insulators: Metal, Rubber" (10 Dec 2026), built on P5 EP21's (the same beds; the events re-cued for the circuit tester; every cue whose song.js sound takes a value passes one). Earlier: P5 EP21 Explained "Systems Working Together: Heart Rate, Breathing Rate", built on P5 EP20's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP20 Explained "Transport in Plants and Humans: Separate Tubes, a Pump" (3 Dec 2026), built on P5 EP19's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP19 Explained "The Circulatory System: Heart, Blood Vessels, Blood" (3 Dec 2026), built on P5 EP18's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP18 Explained "Plants, Fish and Humans: Tiny Openings, Gills, Lungs" (3 Dec 2026), built on P5 EP17's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP17 Explained "Inhaled and Exhaled Air: Limewater, Carbon Dioxide" (3 Dec 2026), built on P5 EP16's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP16 Explained "Respiratory System: Nose, Windpipe, Lungs, Nitrogen" (3 Dec 2026), built on P5 EP15's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP15 Explained "Plant Transport: Food-Carrying Tubes" (3 Dec 2026), built on P5 EP14's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP14 Explained "Plant Transport: Water-Carrying Tubes, Roots", built on P5 EP13's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP13 Explained "Water for Life: Conserve Water, Water Pollution". Earlier: P5 EP12 Explained "The Water Cycle: Evaporation, Condensation, Clouds, Rain". Earlier: P5 EP11 Explained "Evaporation: Temperature, Surface Area, Wind". Earlier: P5 EP10 Explained "Condensation: Where Do the Drops on a Cold Can Come From?" (3 Dec 2026), built on P5 EP9's. Earlier: P5 EP9 Explained "Melting, Freezing, Boiling" (3 Dec 2026), built on P5 EP8's. Earlier: P5 EP8 Explained "A New Plant Moves In" (3 Dec 2026), built on P5 EP7's. Earlier: P5 EP7 Explained "Flowering Plants: What Comes First?" (3 Dec 2026), built on P5 EP6's. Earlier: P5 EP6 Explained "Germination" (1 Dec 2026), built on P5 EP5's. Earlier: P5 EP5 Explained "Seed Dispersal" (1 Dec 2026), built on P5 EP4's (the same beds; the events re-cued). Earlier: P5 EP4 Explained "Fertilisation in Plants" (1 Dec 2026), built on P5 EP3's (the same beds; the events re-cued). Earlier: P5 EP3 Explained "Flower Parts and Pollination" (1 Dec 2026), built on P5 EP1's (the same beds; the events re-cued). Earlier: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the cold open, the welcome, the pick, the picks, the answer, SAFE HANDS, the payoff · lite: ZOOM IN!, side by side, the spot the mistake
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
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.zoom.t0 + .1, S.ride.t0 - .2); add("wonder", S.ride.t0 + .2, mk("popmove") + 1.6); add("lite", mk("popmove") + 1.6, S.side.t0 + .1);   /* card 1 sits after the pop: the lite bed under it */
  add("lite", S.side.t0 + .1, mk("ring0s") - .4); add("lite", mk("bells") + .8, S.spot.t1 + .2);
  add("calm", S.lock.t0 + .05, S.picks.t0 + .1); add("calm", mk("ring0s") - .4, mk("bells") + .8);   /* a soft calm bed under the two countdown rings (their ticks and bell on top) */
  add("theme", S.answer.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, Math.max(S.nyk.t0 + 3, A("h1305") + .3)); add("calm", A("h1306") - .6, TL.END);   /* the like and subscribe beat: the calm bed back under Heart's line to the end */
  // ---- the cold open: CLIP! (the stick in the red clip), Pip (softpop), Momo (softpop), a rimshot after Basil's "Tyres carry cars", Momo (hmm);
  //      Heart arrives (a soft pop)
  E(.2, "snap"); E(B("o001") + .1, "softpop", 2); E(B("o002") + .1, "softpop", 1); E(B("o003") + .1, "rimshot"); E(B("o004") + .1, "hmm"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: ONE GAP, THREE OBJECTS (tagpops; the gap's trace: a marker), WHICH ONE LIGHTS IT? (tagpop); the cards light; the lock-in; the picks
  E(mk("lgap") - .1, "tagpop", 1); E(mk("lthree") - .1, "tagpop", 2); E(mk("lgap") - .05, "marker"); E(mk("lbulb") - .1, "tagpop", 3);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "hmm"); E(B("p102") + .1, "softpop", 2); E(B("p103") + .1, "rimshot");
  // ---- ZOOM IN! (move 1): the tester's parts (BATTERY, BULB, WIRES, GAP: tagpops); CLIP! (the nail: a snap), the bulb lights (glow), BULB LIGHTS,
  //      ELECTRICITY FLOWS; ZOOM! (the dive: whooshbig); the steel spoon (clink; GLOW!); copper, iron, paper clip (a clink and a glow each); the
  //      plastic spoon and the four others (a soft clunk each: dark); ALL DARK; Pip (softpop); CURRENT FLOWS THROUGH
  E(mk("zbatt") - .1, "tagpop", 1); E(mk("zbulb") - .1, "tagpop", 2); E(mk("zwires") - .1, "tagpop", 3); E(mk("zgap") - .1, "tagpop", 1);
  E(mk("zclip") + .2, "snap"); E(mk("zlights") - .1, "glow", 0); E(mk("zlights") - .05, "tagpop", 2); E(mk("zflows") - .1, "tagpop", 3);
  E(mk("move") - .02, "whooshbig");
  E(mk("zsteel") - .1, "clink"); E(mk("zsteel") - .05, "tagpop", 1); E(mk("zup") - .3, "glow", 1);
  ["zcopper", "ziron", "zpaper"].forEach((m, i) => { E(mk(m) - .12, "clink"); E(mk(m) - .05, "glow", i % 2); }); E(mk("ztoo") - .1, "tagpop", 2);
  E(mk("zdark") - .1, "clunk", 1); E(mk("zdark") - .05, "tagpop", 3); ["zrub", "zwood", "zcloth", "zglass"].forEach((m) => E(mk(m) - .12, "clunk", 1)); E(mk("zall") - .1, "tagpop", 1);
  E(B("z107") + .1, "softpop", 2); E(mk("zcurrent") - .1, "tagpop", 2);
  // ---- the ride (move 2): the Spark Zap SHRINK in; WHOOSH! (the dash along the steel); Momo (softpop); the loop (glow; THROUGH THE STEEL,
  //      ACROSS THE GAP, CLOSED CIRCUIT); the swap (the steel out: a whoosh-out; the plastic in: CLUNK!; THE FLOW STOPS); PLASTIC, CURRENT
  //      CANNOT FLOW; Basil (hmm); Pip: a cheer hit; POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */
  E(mk("shrinkmove") + TRX.dur(TRS, "shrink") + .2, "whoosh"); E(B("r102") + .1, "softpop", 1);
  E(gapCut("r102", "r103") + .1, "glow", 0); E(mk("rflows") - .1, "tagpop", 1); E(mk("rgap") - .1, "tagpop", 2); E(mk("rclosed") - .1, "tagpop", 3);
  E(mk("rswap") - .1, "whooshout"); E(mk("rswap") + .9, "clunk", 0); E(mk("rstops") - .1, "tagpop", 1); E(mk("rstops") + .5, "tagpop", 2);
  E(gapCut("r104", "r105") + .3, "tagpop", 3); E(mk("rcannot") - .1, "tagpop", 1);
  E(B("r106") + .1, "hmm"); E(B("r107") + .1, "cheerhit");
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound */
  // ---- side by side: the wire end (SIDE BY SIDE, INSIDE, OUTSIDE: tagpops); the copper (the trace: a marker; COPPER, ELECTRICAL CONDUCTOR, THE
  //      CURRENT FLOWS THROUGH); the coating (the trace; PLASTIC COATING, ELECTRICAL INSULATOR, THE CURRENT STAYS INSIDE); the charger (PLUGS
  //      AND CABLES; the two traces; PLASTIC, RUBBER); Momo (cheer hit)
  E(mk("sside") - .1, "tagpop", 1); E(mk("sinside") - .1, "tagpop", 2); E(mk("soutside") - .1, "tagpop", 3);
  E(mk("scopper") - .05, "marker"); E(mk("scopper") - .1, "tagpop", 1); E(mk("scon") - .1, "tagpop", 2); E(mk("sflows") - .1, "tagpop", 3);
  E(mk("scoat") - .05, "marker"); E(mk("scoat") - .1, "tagpop", 1); E(mk("sins") - .1, "tagpop", 2); E(mk("sstays") - .1, "tagpop", 3);
  E(mk("splugs") - .1, "tagpop", 1); E(mk("splastic") - .05, "marker"); E(mk("splastic") - .1, "tagpop", 2); E(mk("srubber") - .05, "marker"); E(mk("srubber") - .1, "tagpop", 3);
  E(B("s105") + .1, "cheerhit");
  // ---- spot the mistake: Momo's easel (paper); the prompt; the ring; the strike and the green rewrite; Momo's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone", 2); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin", 0);
  // ---- the answer: the card 1 stamp; the foil (GLOW!; the trace: a marker; ALUMINIUM: A METAL, THE CURRENT FLOWS, CLOSED CIRCUIT); the eraser and
  //      the stick (two soft clunks, two traces; RUBBER, WOOD, ELECTRICAL INSULATORS, THE BULB STAYS DARK); the coin; Basil (a cheer hit after "Got it.")
  E(mk("afoil") + .2, "stamp"); E(gapCut("a101", "a102") + .3, "glow", 1); E(mk("ametal") - .05, "marker"); E(mk("ametal") - .1, "tagpop", 1); E(mk("aflows") - .1, "tagpop", 2); E(mk("aclosed") - .1, "tagpop", 3);
  E(mk("arub") - .1, "clunk", 1); E(mk("arub") - .05, "marker"); E(mk("awood") - .1, "clunk", 1); E(mk("awood") - .05, "marker"); E(mk("arub") + .6, "tagpop", 1); E(mk("adark") - .1, "tagpop", 2);
  E(mk("coin") - .05, "coin", 1); E(B("a105") + .1, "cheerhit");
  // ---- SAFE HANDS: the badge (slam); the tick (a ding: bellting); the cross (a soft clunk); Pip's cup slides away (softwhoo)
  E(SCN.safe.t0 + .1, "slam", 0); E(mk("ftester") - .1, "bellting"); E(mk("fsocket") - .1, "clunk", 0); E(A("f102") + .2, "softwhoo", 0); E(mk("fmix") - .1, "tagpop", 1);
  // ---- the payoff: CLINK! (the steel spoon in the clip), GLOW! (the bulb), a cheer hit after Pip's line
  E(mk("yta") + .2, "snap"); E(mk("yta") + .25, "clink"); E(mk("yta") + .6, "glow", 1); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 3; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
