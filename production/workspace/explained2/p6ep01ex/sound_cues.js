// sound_cues.js: P6 EP1 Explained "Energy for Life: Life Processes, Sugar, Calories" (10 Dec 2026), built on P5 EP21's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP21 Explained "Systems Working Together: Heart Rate, Breathing Rate" (3 Dec 2026), built on P5 EP20's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP20 Explained "Transport in Plants and Humans: Separate Tubes, a Pump" (3 Dec 2026), built on P5 EP19's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP19 Explained "The Circulatory System: Heart, Blood Vessels, Blood" (3 Dec 2026), built on P5 EP18's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP18 Explained "Plants, Fish and Humans: Tiny Openings, Gills, Lungs" (3 Dec 2026), built on P5 EP17's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP17 Explained "Inhaled and Exhaled Air: Limewater, Carbon Dioxide" (3 Dec 2026), built on P5 EP16's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP16 Explained "Respiratory System: Nose, Windpipe, Lungs, Nitrogen" (3 Dec 2026), built on P5 EP15's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP15 Explained "Plant Transport: Food-Carrying Tubes" (3 Dec 2026), built on P5 EP14's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP14 Explained "Plant Transport: Water-Carrying Tubes, Roots", built on P5 EP13's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP13 Explained "Water for Life: Conserve Water, Water Pollution". Earlier: P5 EP12 Explained "The Water Cycle: Evaporation, Condensation, Clouds, Rain". Earlier: P5 EP11 Explained "Evaporation: Temperature, Surface Area, Wind". Earlier: P5 EP10 Explained "Condensation: Where Do the Drops on a Cold Can Come From?" (3 Dec 2026), built on P5 EP9's. Earlier: P5 EP9 Explained "Melting, Freezing, Boiling" (3 Dec 2026), built on P5 EP8's. Earlier: P5 EP8 Explained "A New Plant Moves In" (3 Dec 2026), built on P5 EP7's. Earlier: P5 EP7 Explained "Flowering Plants: What Comes First?" (3 Dec 2026), built on P5 EP6's. Earlier: P5 EP6 Explained "Germination" (1 Dec 2026), built on P5 EP5's. Earlier: P5 EP5 Explained "Seed Dispersal" (1 Dec 2026), built on P5 EP4's (the same beds; the events re-cued). Earlier: P5 EP4 Explained "Fertilisation in Plants" (1 Dec 2026), built on P5 EP3's (the same beds; the events re-cued). Earlier: P5 EP3 Explained "Flower Parts and Pollination" (1 Dec 2026), built on P5 EP1's (the same beds; the events re-cued). Earlier: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the cold open, the welcome, the pick, the picks, the answer, the payoff · lite: ZOOM IN!, side by side, the spot the mistake
//   · the micro-world pad ALONE: the ride · a soft calm bed under the lock-in and the arms-crossed ring (ticks, the bell, LOCKED IN! on top)
//   · calm: the close · the BLAST on "Now you know!" · calm again under the like and subscribe beat to the end
// Comic sounds on the humour bus, each in a gap or on its sound-word, never on a word; label pops and red traces are soft markers.
// The key-word shelf: the "term" chime as each key word pops large (s3.js KW). Each Mark Sentence card: a soft paper sound as it flies in.
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => { const v = TL.marks[k]; if (v === undefined) console.error("no mark", k); return v; };
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  const W = (id) => TL.lines[id].words, A = (id) => W(id)[0].a, B = (id) => W(id)[W(id).length - 1].b, LA = A, LB_ = B, LB = B;
  const ring = (r0, d) => { for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); };
  // ---- the beds (music under the whole episode)
  add("theme", .05, S.pick.t1 + .2);
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.zoom.t0 + .1, S.ride.t0 - .2); add("wonder", S.ride.t0 + .2, mk("popmove") + 1.6); add("lite", mk("popmove") + 1.6, S.side.t0 + .1);
  add("lite", S.side.t0 + .1, mk("ring0s") - .4); add("lite", mk("bells") + .8, S.spot.t1 + .2);
  add("calm", S.lock.t0 + .05, S.picks.t0 + .1); add("calm", mk("ring0s") - .4, mk("bells") + .8);   /* a soft calm bed under the two countdown rings (their ticks and bell on top) */
  add("theme", S.answer.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, Math.max(S.nyk.t0 + 3, A("h1305") + .3)); add("calm", A("h1306") - .6, TL.END);   /* the like and subscribe beat: the calm bed back under Heart's line to the end */
  // ---- the cold open: PLOP! (the pellet just dropped in the bowl: a bloop), WHIRR! (the hamster's wheel), Pip (softpop), Momo (softpop), a rimshot
  //      after Basil's "Obviously.", Momo (hmm); Heart arrives (a soft pop)
  E(.02, "bloop", 1); E(.1, "whirr", 1.2); E(2.4, "whirr", 1.4); E(B("o001") + .1, "softpop", 2); E(B("o002") + .1, "softpop", 1); E(B("o003") + .1, "rimshot"); E(B("o004") + .1, "hmm"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: THE SAME MOULD, 1 g, 4 g (tagpops); the 4-DAY clock (clock ticks, a time-lapse); the question (tagpop); the cards light; the lock-in; the picks
  E(gapCut("l101", "l102") + .3, "tagpop", 1); E(mk("lone") - .1, "tagpop", 2); E(mk("lfour") - .1, "tagpop", 3);
  E(gapCut("l102", "l103") + .2, "timelapse"); E(mk("larea") - .1, "tagpop", 1);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "hmm"); E(B("p102") + .1, "rimshot"); E(B("p103") + .1, "softpop", 2);
  // ---- ZOOM IN! (move 1): ZOOM! (the dive: whooshbig); the three chips light (rise each); the ENERGY hub (glow); Basil (cheer hit); the threads
  //      spread (a time-lapse; the trace: a marker; GROWING); Pip (hmm); the new spot (sparkle; GROWING, REPRODUCING); the windowsill (leaves)
  E(mk("move") - .02, "whooshbig");
  ["zmove", "zgrow", "kwrep"].forEach((k, i) => E(mk(k) - .1, "rise", i));
  E(mk("kwen") - .05, "glow", 1); E(B("z104") + .1, "cheerhit");
  E(gapCut("z104", "z105") + .3, "timelapse"); E(mk("zspread") - .1, "marker"); E(mk("zspread") + .2, "tagpop", 1); E(B("z106") + .1, "hmm");
  E(mk("zrepro") - .2, "sparkle"); E(gapCut("z106", "z107") + .2, "tagpop", 1); E(mk("zrepro") - .1, "tagpop", 2);
  E(cardOut("m101", "z108") + .1, "leaves");
  // ---- the ride (move 2): the Flow Rush SHRINK in; WHOOSH! (the stream); Momo (softpop); light (glow), water (pour), carbon dioxide (a soft
  //      whoosh) with their labels (tagpops); SUGAR forms (sparkle, glow); the sugar streams away (rise; ENERGY, TO GROW, TO REPRODUCE); Basil
  //      (hmm); Pip: a cheer hit; POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */
  E(mk("shrinkmove") + TRX.dur(TRS, "shrink") + .1, "whoosh"); E(B("r102") + .1, "softpop", 1);
  E(mk("rlight") - .1, "glow", 0); E(mk("rlight") - .1, "tagpop", 1); E(mk("rwater") - .1, "pour", 0); E(mk("rwater") - .1, "tagpop", 2); E(mk("rco2") - .1, "softwhoo", 0); E(mk("rco2") - .1, "tagpop", 3);
  E(mk("rsugar") - .2, "sparkle"); E(mk("rsugar") + .1, "glow", 1); E(mk("rsugar") + .1, "tagpop", 1);
  E(gapCut("r104", "r105") + .2, "rise", 0); E(mk("rgives") - .1, "tagpop", 1); E(mk("rgrow") - .1, "tagpop", 2); E(mk("rrepro") - .1, "tagpop", 3);
  E(B("r106") + .1, "hmm"); E(B("r107") + .1, "cheerhit");
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound */
  // ---- side by side: SIDE BY SIDE, PLANT, ANIMAL (tagpops); the leaves ringed (a marker), the sugar (sparkle; SUGAR, = ITS ENERGY); CRUNCH! (snap,
  //      tok); the bowl traced (a marker; THE FOOD IT EATS); Momo (cheer hit); the ENERGY chip (glow; EVERY ONE NEEDS IT)
  E(mk("sside") - .1, "tagpop", 1); E(mk("splant") - .1, "tagpop", 2); E(mk("sham") - .1, "tagpop", 3);
  E(mk("sleaves") - .1, "marker"); E(LA("s102") + 1.0, "sparkle"); E(LA("s102") + 1.0, "tagpop", 1); E(mk("sen") - .1, "tagpop", 2);
  { const h0 = cardOut("m102", "s103"); E(h0 + .5, "snap"); E(h0 + .62, "tok"); E(h0 + .2, "tagpop", 1); } E(mk("seats") - .1, "marker"); E(mk("seats") - .05, "tagpop", 2);
  E(B("s104") + .1, "cheerhit"); E(mk("sways") - .1, "glow", 1); E(mk("severy") - .1, "tagpop", 3);
  // ---- spot the mistake: Momo's easel (paper); the prompt; the ring; the strike and the green rewrite; Momo's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone", 2); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin", 0);
  // ---- the answer: the card 2 stamp; AFTER 4 DAYS, the two traces (markers), the areas, ABOUT 4 TIMES; NASI LEMAK, the label (paper; its row
  //      lit: a marker); the two labels (the trace: a marker; MORE CALORIES: MORE ENERGY); the coin; Pip (a cheer hit after "Got it.")
  E(mk("a2") + .2, "stamp"); E(gapCut("a101", "a102") + .2, "tagpop", 1); E(mk("amore") - .1, "marker"); E(mk("amore") - .05, "tagpop", 2); E(mk("amore") + .5, "marker"); E(mk("amore") + .55, "tagpop", 3); E(mk("atimes") - .1, "tagpop", 1);
  E(mk("afood") - .1, "tagpop", 2); E(mk("ameas") - .2, "paper"); E(mk("kwcal") - .1, "marker");
  E(mk("acal") - .1, "marker"); E(mk("aen") - .1, "tagpop", 1);
  E(mk("coin") - .05, "coin", 1); E(B("a106") + .1, "cheerhit");
  // ---- the payoff: WHIRR! (the wheel); the bread back in the dish (a soft pop); CLICK! (the lid back on); a cheer hit after it
  E(mk("yta") + .2, "whirr", 1.4); E(MK("ybread") + .35, "softpop", 1); E(LB("y101") + .45, "lid"); E(LB("y101") + .5, "click"); E(LB("y101") + .9, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 4; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
