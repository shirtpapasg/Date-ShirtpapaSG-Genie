// sound_cues.js v2 (22 Dec 2026: the zoom, ride, side, spot, answer and safe cues re-cued for the Socratic rewrite, GUESS hmms and AHA bell-tings as P5 EP22 v2). v1: P5 EP24 Explained "Circuit Diagrams: Circuit Symbols, Open Switch" (10 Dec 2026), built on P5 EP21's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP21 Explained "Systems Working Together: Heart Rate, Breathing Rate" (3 Dec 2026), built on P5 EP20's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP20 Explained "Transport in Plants and Humans: Separate Tubes, a Pump" (3 Dec 2026), built on P5 EP19's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP19 Explained "The Circulatory System: Heart, Blood Vessels, Blood" (3 Dec 2026), built on P5 EP18's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP18 Explained "Plants, Fish and Humans: Tiny Openings, Gills, Lungs" (3 Dec 2026), built on P5 EP17's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP17 Explained "Inhaled and Exhaled Air: Limewater, Carbon Dioxide" (3 Dec 2026), built on P5 EP16's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP16 Explained "Respiratory System: Nose, Windpipe, Lungs, Nitrogen" (3 Dec 2026), built on P5 EP15's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP15 Explained "Plant Transport: Food-Carrying Tubes" (3 Dec 2026), built on P5 EP14's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP14 Explained "Plant Transport: Water-Carrying Tubes, Roots", built on P5 EP13's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP13 Explained "Water for Life: Conserve Water, Water Pollution". Earlier: P5 EP12 Explained "The Water Cycle: Evaporation, Condensation, Clouds, Rain". Earlier: P5 EP11 Explained "Evaporation: Temperature, Surface Area, Wind". Earlier: P5 EP10 Explained "Condensation: Where Do the Drops on a Cold Can Come From?" (3 Dec 2026), built on P5 EP9's. Earlier: P5 EP9 Explained "Melting, Freezing, Boiling" (3 Dec 2026), built on P5 EP8's. Earlier: P5 EP8 Explained "A New Plant Moves In" (3 Dec 2026), built on P5 EP7's. Earlier: P5 EP7 Explained "Flowering Plants: What Comes First?" (3 Dec 2026), built on P5 EP6's. Earlier: P5 EP6 Explained "Germination" (1 Dec 2026), built on P5 EP5's. Earlier: P5 EP5 Explained "Seed Dispersal" (1 Dec 2026), built on P5 EP4's (the same beds; the events re-cued). Earlier: P5 EP4 Explained "Fertilisation in Plants" (1 Dec 2026), built on P5 EP3's (the same beds; the events re-cued). Earlier: P5 EP3 Explained "Flower Parts and Pollination" (1 Dec 2026), built on P5 EP1's (the same beds; the events re-cued). Earlier: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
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
  // ---- the cold open: TICK... TICK... (Momo waiting for the bulb: two soft ticks each), Momo (softpop), Basil (softpop), Pip (hmm), a rimshot after Basil's "Hmm."; Heart arrives (a soft pop)
  E(.2, "tick", 1); E(.7, "tick", 0); E(2.3, "tick", 1); E(2.8, "tick", 0); E(B("o001") + .1, "softpop", 2); E(B("o002") + .1, "softpop", 1); E(B("o003") + .1, "hmm"); E(B("o004") + .1, "rimshot"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the diagram (TWO BATTERIES, A BULB, A SWITCH, DRAWN OPEN: tagpops); WILL IT LIGHT? (tagpop); the cards light; the lock-in; the picks
  E(mk("lbat") - .1, "tagpop", 1); E(mk("lbulb") - .1, "tagpop", 2); E(mk("lsw") - .1, "tagpop", 3); E(mk("lopen") - .1, "tagpop", 1); E(LA("l103") + .3, "tagpop", 2);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "hmm"); E(B("p102") + .1, "softpop", 2); E(B("p103") + .1, "rimshot");
  // ---- ZOOM IN! (move 1): the pencil (SLOW TO DRAW), the quick symbols (two snaps; QUICK TO DRAW, CIRCUIT SYMBOLS); ZOOM! (the dive: whooshbig);
  //      the battery (the two traces: markers; LONG LINE, SHORT LINE, + POSITIVE TERMINAL, BATTERY); two batteries (the trace; the chips); the bulb
  //      and the wire (traces; chips); Pip (softpop); the switch (CLOSED SWITCH, then CLICK! as it opens; OPEN SWITCH; the gap ringed)
  E(mk("zdraw") - .1, "tagpop", 1); E(mk("zages") - .1, "tagpop", 1); E(mk("kwsym") - .2, "snap"); E(mk("kwsym") + .15, "snap"); E(mk("kwsym") - .2, "tagpop", 2); E(mk("kwsym") - .1, "tagpop", 3); E(LA("z122") + .6, "pentap"); E(LA("z127") + .2, "tagpop", 1); E(mk("zeach") - .1, "tagpop", 2);
  E(mk("move") - .02, "whooshbig");
  E(mk("zlong") - .1, "marker"); E(mk("zlong") - .1, "tagpop", 1); E(mk("zshort") - .1, "marker"); E(mk("zshort") - .1, "tagpop", 2); E(mk("zpos") - .1, "tagpop", 3); E(mk("kwbat") + 2.4, "tagpop", 1); E(LA("z134b") + .3, "tagpop", 2); E(LA("z136b") + .6, "marker"); E(LA("z139b") + .2, "marker");
  E(LA("z120c") + .2, "tagpop", 2); E(LA("z122c") + .3, "snap"); E(LA("z122c") + 1.0, "marker"); E(mk("zlong2") - .1, "tagpop", 3); E(mk("zshort2") - .1, "tagpop", 1);
  E(mk("zbulb") - .1, "tagpop", 1); E(LA("z131d") + .9, "marker"); E(mk("zcircle") - .1, "tagpop", 3); E(mk("zcross") - .1, "tagpop", 2); E(LA("z132") + .3, "tagpop", 3); E(LA("z134") + .6, "snap"); E(mk("zstraight") - .1, "marker"); E(mk("zstraight") - .1, "tagpop", 1);
  E(B("z106") + .1, "softpop", 2);
  E(mk("zsw") - .1, "tagpop", 1); E(LA("z139") + 1.2, "marker"); E(mk("zclosed") - .1, "tagpop", 2); E(LA("z144") + .3, "tagpop", 1); E(mk("zopen") - .05, "click"); E(mk("zopen") - .1, "tagpop", 3); E(mk("zgap") - .1, "marker");
  // ---- the ride (move 2): the Spark Zap SHRINK in; WHOOSH! (the dash ride); Momo (softpop); ELECTRICITY FLOWS (tagpop), GLOW! (a glow); ZIP! ZIP!
  //      (zips); ALL THE WAY ROUND (tagpop); NO GAPS (tagpop), CLOSED CIRCUIT (tagpop, after the pop); ONE LOOP; Basil (hmm); Pip: a cheer hit; POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */
  E(mk("shrinkmove") + TRX.dur(TRS, "shrink") + .1, "whoosh"); E(B("r102") + .1, "softpop", 1);
  E(LA("r121") + .5, "tagpop", 2); E(mk("rflow") - .1, "tagpop", 1); E(mk("rbulb") + .1, "glow", 0);
  E(LA("r126") + .1, "tagpop", 3); E(mk("rcorner") - .1, "zip"); E(mk("rsw") + .4, "zip"); E(mk("rback") - .1, "tagpop", 2);
  E(LA("r129") + .3, "tagpop", 2); E(mk("rgaps") - .1, "tagpop", 1); E(mk("kwclosed") - .1, "tagpop", 3); E(mk("rcurrent") - .1, "tagpop", 1); E(mk("rlights") - .1, "tagpop", 2); E(mk("rloop") - .1, "tagpop", 2); E(B("r106") + .1, "hmm");
  E(B("r107") + .1, "cheerhit");
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound */
  // ---- side by side: REAL CIRCUIT, CIRCUIT DIAGRAM (tagpops); the parts light in turn (markers; chips); SAME ORDER; the wire straightens (a rise;
  //      STRAIGHT LINES, NEAT CORNERS, the trace); the parts slide onto the board (three CLICK!s), the wires join (a snap; a glow); Momo (cheer hit)
  E(mk("sreal") - .1, "tagpop", 1); E(LA("s123") + .4, "marker"); E(mk("kwdiag") - .1, "tagpop", 2);
  { const h0 = LA("s127") + .8; [0, 1, 2].forEach((i) => { E(h0 + i * 1.0, "marker"); E(h0 + i * 1.0 + .05, "tagpop", i + 1); }); } E(mk("sorder") - .1, "tagpop", 1);
  E(LA("s132") - .3, "rise", 1); E(mk("sstraight") - .1, "tagpop", 2); E(mk("scorners") - .1, "marker"); E(mk("scorners") - .1, "tagpop", 3);
  { const tb = mk("smatch2") - .2; [0, 1, 2].forEach((i) => E(tb + i * 1.0 + .6, "click")); E(mk("smatch2") - .2, "tagpop", 1); E(mk("sjoin") - .1, "snap"); E(mk("sjoin") - .1, "tagpop", 2); E(mk("sjoin") + .5, "glow", 0); }
  E(B("s105") + .1, "cheerhit");
  // ---- spot the mistake: Basil's easel (paper); the prompt; the ring; the strike and the green rewrite (SCRIBBLE!: the doodle turns into symbols); Basil's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.0, "pentap"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone", 2); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin", 0);
  // ---- the answer: the card 2 stamp; the open diagram (OPEN SWITCH, A GAP, NO ELECTRIC CURRENT; the ring: a marker); the switch closes (CLICK!;
  //      CLOSED), the bulb glows (GLOW!; IT LIGHTS!); the coin; Pip (a cheer hit after "Got it.")
  E(LA("a122") + .8, "marker"); E(LA("a129") + 1.4, "tagpop", 1); E(mk("a2") + .2, "stamp"); E(LA("a132") + .3, "tagpop", 2); E(mk("aopen") - .1, "tagpop", 1); E(mk("agap") - .1, "tagpop", 2); E(mk("agap") - .05, "marker"); E(mk("acur") - .1, "tagpop", 3);
  E(mk("aclose"), "click"); E(mk("aclose") - .1, "tagpop", 1); E(mk("alights") - .1, "glow", 0); E(mk("alights") - .1, "tagpop", 2);
  E(mk("coin") - .05, "coin", 1); E(B("a105") + .1, "cheerhit");
  // ---- SAFE HANDS: the badge (a soft pop), the tick (a softpop), the cross (a soft buzz: bzzt), Momo by the tap (plips), the chip
  E(S.safe.t0 + .1, "softpop", 1); E(mk("fbat") - .2, "softpop", 2); E(mk("fsock") - .2, "bzzt"); [0, .9, 1.8, 2.7].forEach((d) => E(B("f121") + .3 + d, "plip", 0)); E(mk("fmix") - .1, "tagpop", 1);
  // ---- the payoff: CLICK! (Momo closes the switch), GLOW! (the bulb); IT LIGHTS! (tagpop); a cheer hit after Momo's line
  E(mk("yta") + .5, "click"); E(mk("yta") + .85, "glow", 0); E(mk("ylights") - .1, "tagpop", 1); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  // ---- v2: a soft "hmm" after each wrong or unsure guess; a soft bell-ting just before each line where a buddy works something out
  const GUESS = ["z121", "z126", "z135b", "z121c", "z131c", "z133", "z138", "r122", "s121", "s126", "s131", "s135", "a121", "a131"];
  const AHA = ["z124", "z128", "z137b", "z123c", "z124c", "z131e", "z135", "z140", "z142", "z143", "r128", "r130", "r134", "s123", "s124", "s128", "s129", "s133", "s137", "s138", "s139", "n120", "a123", "a124", "a126", "a128", "a133", "a134", "a135"];
  GUESS.forEach((id) => E(B(id) + .1, "hmm")); AHA.forEach((id) => E(B(id) - .2, "bellting"));
  for (let i = 1; i <= 3; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
