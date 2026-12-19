// sound_cues.js: P5 EP27 Explained "One Bulb Out: Series, Parallel, Household Circuits" (10 Dec 2026), built on P5 EP24's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP24 Explained "Circuit Diagrams: Circuit Symbols, Open Switch" (10 Dec 2026), built on P5 EP21's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP21 Explained "Systems Working Together: Heart Rate, Breathing Rate" (3 Dec 2026), built on P5 EP20's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP20 Explained "Transport in Plants and Humans: Separate Tubes, a Pump" (3 Dec 2026), built on P5 EP19's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP19 Explained "The Circulatory System: Heart, Blood Vessels, Blood" (3 Dec 2026), built on P5 EP18's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP18 Explained "Plants, Fish and Humans: Tiny Openings, Gills, Lungs" (3 Dec 2026), built on P5 EP17's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP17 Explained "Inhaled and Exhaled Air: Limewater, Carbon Dioxide" (3 Dec 2026), built on P5 EP16's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP16 Explained "Respiratory System: Nose, Windpipe, Lungs, Nitrogen" (3 Dec 2026), built on P5 EP15's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP15 Explained "Plant Transport: Food-Carrying Tubes" (3 Dec 2026), built on P5 EP14's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP14 Explained "Plant Transport: Water-Carrying Tubes, Roots", built on P5 EP13's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP13 Explained "Water for Life: Conserve Water, Water Pollution". Earlier: P5 EP12 Explained "The Water Cycle: Evaporation, Condensation, Clouds, Rain". Earlier: P5 EP11 Explained "Evaporation: Temperature, Surface Area, Wind". Earlier: P5 EP10 Explained "Condensation: Where Do the Drops on a Cold Can Come From?" (3 Dec 2026), built on P5 EP9's. Earlier: P5 EP9 Explained "Melting, Freezing, Boiling" (3 Dec 2026), built on P5 EP8's. Earlier: P5 EP8 Explained "A New Plant Moves In" (3 Dec 2026), built on P5 EP7's. Earlier: P5 EP7 Explained "Flowering Plants: What Comes First?" (3 Dec 2026), built on P5 EP6's. Earlier: P5 EP6 Explained "Germination" (1 Dec 2026), built on P5 EP5's. Earlier: P5 EP5 Explained "Seed Dispersal" (1 Dec 2026), built on P5 EP4's (the same beds; the events re-cued). Earlier: P5 EP4 Explained "Fertilisation in Plants" (1 Dec 2026), built on P5 EP3's (the same beds; the events re-cued). Earlier: P5 EP3 Explained "Flower Parts and Pollination" (1 Dec 2026), built on P5 EP1's (the same beds; the events re-cued). Earlier: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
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
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.zoom.t0 + .1, S.ride.t0 - .2); add("wonder", S.ride.t0 + .2, mk("popmove") + 1.6); add("lite", mk("popmove") + 1.6, S.side.t0 + .1);
  add("lite", S.side.t0 + .1, mk("ring0s") - .4); add("lite", mk("bells") + .8, S.spot.t1 + .2);
  add("calm", S.lock.t0 + .05, S.picks.t0 + .1); add("calm", mk("ring0s") - .4, mk("bells") + .8);   /* a soft calm bed under the two countdown rings (their ticks and bell on top) */
  add("theme", S.answer.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, Math.max(S.nyk.t0 + 3, A("h1305") + .3)); add("calm", A("h1306") - .6, TL.END);   /* the like and subscribe beat: the calm bed back under Heart's line to the end */
  // ---- the cold open: PING! (the fused eye: a soft glow-out ping on the first frame), Momo (softpop), Basil (softpop), Pip (hmm); Heart arrives (a soft pop)
  E(.15, "bellting"); E(B("o001") + .1, "softpop", 2); E(B("o002") + .1, "softpop", 1); E(B("o003") + .1, "hmm"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the robot (TWO EYE BULBS, MOMO'S ROBOT, ONE LOOP: tagpops); the filament snaps (a snap; THIN FILAMENT; the ring: a marker); THE
  //      OTHER EYE? (tagpop); the cards light; the lock-in; the picks
  E(mk("leyes") - .1, "tagpop", 1); E(LA("l102") + .2, "tagpop", 2); E(mk("kwseries") + 2.4, "tagpop", 3);
  E(mk("lfil") - .1, "tagpop", 1); E(mk("kwfuses") - .05, "snap"); E(mk("lbreak") - .1, "marker"); E(mk("kwfuses") + .6, "tagpop", 2);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "hmm"); E(B("p102") + .1, "softpop", 2); E(B("p103") + .1, "rimshot");
  // ---- ZOOM IN! (move 1): TWO BULBS, IN SERIES, BOTH LIT (tagpops); ELECTRICITY FLOWS, ONE PATH (the red trace: a marker), THROUGH BOTH BULBS;
  //      ZOOM! (the dive: whooshbig); TWIST! (the bulb unscrews: a click), BULB REMOVED, A GAP (the ring: a marker), OPEN CIRCUIT (after the pop);
  //      NO ELECTRIC CURRENT, BULBS LEFT LIT: 0 (the ring: a marker); Pip (sadtrombone: one out, all out); the fused bulb (chips; the ring)
  E(LA("z101") + .4, "tagpop", 1); E(mk("ztwo") - .1, "tagpop", 2); E(mk("zboth") - .1, "tagpop", 3);
  E(mk("zflows") - .1, "tagpop", 1); E(mk("zone") - .2, "marker"); E(mk("zone") - .1, "tagpop", 2); E(mk("zboth2") - .1, "tagpop", 3);
  E(mk("move") - .02, "whooshbig"); E(mk("move") + .5, "click");
  E(mk("zremove") - .1, "tagpop", 1); E(mk("zgap") - .1, "marker"); E(mk("zgap") - .1, "tagpop", 2); E(mk("kwopen") + 2.4, "tagpop", 3);
  E(mk("zcur") - .1, "tagpop", 1); E(mk("zout") - .1, "marker"); E(mk("zout") - .1, "tagpop", 2); E(mk("zall") - .1, "tagpop", 3); E(B("z106") + .1, "sadtrombone", 1);
  E(mk("zfuse") - .1, "tagpop", 1); E(mk("zbroken") - .1, "tagpop", 2); E(mk("zgap2") - .1, "marker"); E(mk("zgap2") - .1, "tagpop", 3);
  // ---- the ride (move 2): the Spark Zap SHRINK in; WHOOSH! (the dash ride); TWO PATHS (tagpop); Momo (softpop); ELECTRICITY FLOWS, PATH 2, PATH 1
  //      (tagpops), GLOW! (a glow); TAKEN OUT (the bulb lifts: a click), A GAP (the ring: a marker); OUR PATH (the trace: a marker), OUR BULB: LIT,
  //      CLOSED CIRCUIT (tagpop, after the pop); STILL CLOSED; Basil (hmm); Pip: a cheer hit; POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */
  E(mk("shrinkmove") + TRX.dur(TRS, "shrink") + .1, "whoosh"); E(mk("rpaths") - .1, "tagpop", 1); E(B("r102") + .1, "softpop", 1);
  E(mk("rflow") - .1, "tagpop", 1); E(mk("rsep") - .1, "tagpop", 2); E(mk("rsep") + .2, "tagpop", 3); E(mk("rbulb") + .1, "glow", 0);
  E(mk("rtaken") - .3, "click"); E(mk("rtaken") - .1, "tagpop", 1); E(mk("rgap") - .1, "marker"); E(mk("rgap") - .1, "tagpop", 2);
  E(mk("rour") - .2, "marker"); E(mk("rour") - .1, "tagpop", 1); E(mk("rlit") - .1, "tagpop", 2); E(mk("kwclosed") + 2.4, "tagpop", 3); E(mk("rnoted") - .1, "tagpop", 1); E(B("r106") + .1, "hmm");
  E(B("r107") + .1, "cheerhit");
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound */
  // ---- side by side: SIDE BY SIDE, IN SERIES, IN PARALLEL (tagpops); the series flat: the kitchen bulb fuses (a snap), every light goes dark (a
  //      soft fall: rise 0), the chips; the parallel flat: the kitchen bulb fuses (a snap), the others stay on (chips); the block (USUALLY IN
  //      PARALLEL); Momo (cheer hit; STAYS COLD); the toy: CLICK! (opens), CLICK! (closes), the chips
  E(mk("sside") - .1, "tagpop", 1); E(mk("sser") - .1, "tagpop", 2); E(mk("spar") - .1, "tagpop", 3);
  E(LA("s102") + .1, "tagpop", 1); E(mk("sout") - .15, "snap"); E(mk("sout") - .1, "tagpop", 2); E(mk("sdark") - .1, "tagpop", 3);
  E(LA("s103") + .1, "tagpop", 1); E(LA("s103") + .3, "snap"); E(mk("sown") - .1, "tagpop", 2); E(mk("son") - .1, "tagpop", 3);
  E(mk("spar2") - .1, "tagpop", 1); E(mk("scold") - .1, "tagpop", 2); E(B("s105") + .1, "cheerhit");
  E(mk("stoy") - .1, "tagpop", 1); E(mk("sswitch") + .15, "click"); E(mk("sswitch") - .1, "tagpop", 2); E(mk("sctl") + .2, "click"); E(mk("sctl") - .1, "tagpop", 3);
  // ---- spot the mistake: Basil's easel (paper); the prompt; the ring; the strike and the green rewrite (SCRIBBLE!: the doodle's bulb lights); Basil's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.0, "pentap"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone", 2); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin", 0);
  // ---- the answer: the card 1 stamp; the robot's dark loop (THE FUSED BULB, A GAP (the ring: a marker), OPEN CIRCUIT, NO CURRENT FLOWS); the coin;
  //      Pip (a cheer hit after "Got it.")
  E(mk("a1") + .2, "stamp"); E(mk("afused") - .1, "tagpop", 1); E(mk("agap") - .1, "tagpop", 2); E(mk("agap") - .05, "marker"); E(mk("aopen") - .1, "tagpop", 3); E(mk("acur") - .1, "tagpop", 1);
  E(mk("coin") - .05, "coin", 1); E(B("a104") + .1, "cheerhit");
  // ---- SAFE HANDS: the badge (a soft pop), the socket cross and the fitting cross (soft buzzes: bzzt), ASK AN ADULT; Momo by the wet towel (plips), the chip
  E(S.safe.t0 + .1, "softpop", 1); E(mk("fsock") - .2, "bzzt"); E(mk("ffit") - .2, "bzzt"); E(mk("felec") - .1, "tagpop", 2);
  [0, .8, 1.6].forEach((d) => E(gapCut("f101", "f102") + .3 + d, "plip", 0)); E(mk("fmix") - .1, "tagpop", 1);
  // ---- the payoff: TWIST! (a click as the new bulb seats), GLOW! (both eyes); BOTH EYES SHINE (tagpop); a cheer hit after Momo's line
  E(mk("yta") + .3, "pentap"); E(mk("yta") + 1.1, "click"); E(mk("yta") + 1.25, "glow", 0); E(mk("yshine") - .1, "tagpop", 1); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 3; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
