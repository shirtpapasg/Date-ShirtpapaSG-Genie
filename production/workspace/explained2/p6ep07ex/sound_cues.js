// sound_cues.js: P6 EP7 Explained "Potential Energy: Gravitational, Elastic, Chemical" (22 Dec 2026), built on P6 EP6's (itself on P6 EP3's (the same beds; the events re-cued for this episode; every cue whose song.js sound takes a value passes one). Earlier: P6 EP3 Explained "Photosynthesis: Chlorophyll, Tiny Openings" (10 Dec 2026), built on P5 EP21's (the same beds; the events re-cued for this episode; every cue whose song.js sound takes a value passes one). Earlier: P5 EP21 Explained "Systems Working Together: Heart Rate, Breathing Rate" (3 Dec 2026), built on P5 EP20's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP20 Explained "Transport in Plants and Humans: Separate Tubes, a Pump" (3 Dec 2026), built on P5 EP19's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP19 Explained "The Circulatory System: Heart, Blood Vessels, Blood" (3 Dec 2026), built on P5 EP18's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP18 Explained "Plants, Fish and Humans: Tiny Openings, Gills, Lungs" (3 Dec 2026), built on P5 EP17's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP17 Explained "Inhaled and Exhaled Air: Limewater, Carbon Dioxide" (3 Dec 2026), built on P5 EP16's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP16 Explained "Respiratory System: Nose, Windpipe, Lungs, Nitrogen" (3 Dec 2026), built on P5 EP15's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP15 Explained "Plant Transport: Food-Carrying Tubes" (3 Dec 2026), built on P5 EP14's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP14 Explained "Plant Transport: Water-Carrying Tubes, Roots", built on P5 EP13's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP13 Explained "Water for Life: Conserve Water, Water Pollution". Earlier: P5 EP12 Explained "The Water Cycle: Evaporation, Condensation, Clouds, Rain". Earlier: P5 EP11 Explained "Evaporation: Temperature, Surface Area, Wind". Earlier: P5 EP10 Explained "Condensation: Where Do the Drops on a Cold Can Come From?" (3 Dec 2026), built on P5 EP9's. Earlier: P5 EP9 Explained "Melting, Freezing, Boiling" (3 Dec 2026), built on P5 EP8's. Earlier: P5 EP8 Explained "A New Plant Moves In" (3 Dec 2026), built on P5 EP7's. Earlier: P5 EP7 Explained "Flowering Plants: What Comes First?" (3 Dec 2026), built on P5 EP6's. Earlier: P5 EP6 Explained "Germination" (1 Dec 2026), built on P5 EP5's. Earlier: P5 EP5 Explained "Seed Dispersal" (1 Dec 2026), built on P5 EP4's (the same beds; the events re-cued). Earlier: P5 EP4 Explained "Fertilisation in Plants" (1 Dec 2026), built on P5 EP3's (the same beds; the events re-cued). Earlier: P5 EP3 Explained "Flower Parts and Pollination" (1 Dec 2026), built on P5 EP1's (the same beds; the events re-cued). Earlier: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the cold open, the welcome, the pick, the picks, the answer, the payoff · lite: ZOOM IN!, the springs, the orchard, the spot the mistake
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
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.zoom_spring.t0 + .1, S.ride_battery.t0 - .2); add("wonder", S.ride_battery.t0 + .2, mk("popmove") + 1.6); add("lite", mk("popmove") + 1.6, S.side_durian.t0 + .1);
  add("lite", S.side_durian.t0 + .1, mk("ring0s") - .4); add("lite", mk("bells") + .8, S.spot.t1 + .2);
  add("calm", S.lock.t0 + .05, S.picks.t0 + .1); add("calm", mk("ring0s") - .4, mk("bells") + .8);   /* a soft calm bed under the two countdown rings */
  add("theme", S.answer.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, Math.max(S.nyk.t0 + 3, A("h1305") + .3)); add("calm", A("h1306") - .6, TL.END);
  // ---- the cold open: CLICK-CLICK! (the key winding: ticks), Momo (softpop), Basil's guess (hmm); Heart arrives (a soft pop)
  for (let i = 0; i < 6; i++) E(.05 + i * .22, "tick", i % 2);
  E(B("o002") + .1, "softpop", 2); E(B("o003") + .1, "softpop", 1); E(B("o004") + .1, "hmm"); E(SCN.welcome_toy.t0 + .05, "softpop", 1);
  // ---- the pick: the held toy (tagpops on its chips); the cards light; the lock-in; the picks
  E(mk("lwound") - .1, "tagpop", 1); E(mk("lnot") - .1, "tagpop", 2);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "hmm"); E(B("p102") + .1, "softpop", 1); E(B("p103") + .1, "softpop", 2);
  // ---- ZOOM IN! (move 1): the dive (whooshbig); the spring chips; THE TEST: the key turns, let go: WHIRR!; the two springs; the state card
  E(mk("move") - .02, "whooshbig"); ["zspring", "ztight", "zfull"].forEach((k, i) => E(mk(k) - .1, "tagpop", i + 1));
  E(mk("zkey") - .1, "marker"); E(TESTA() + .1, "whirr", 2.0); E(mk("zstored") - .1, "tagpop", 1); E(mk("zpe") - .1, "tagpop", 2);
  E(mk("zloose") - .1, "tagpop", 1); E(mk("zwound") - .1, "tagpop", 2); E(mk("zstate") - .1, "tagpop", 3); E(B("z106") + .1, "hmm");
  // ---- the springs in a row: PLOP. (the slack band), FWIP! (the stretched band flies), BOING! (the pressed coil jumps); the shapes; the rule
  E(BA() + .5, "softpop", 1); E(BC() + .05, "whoosh"); E(PC() + .05, "boing");
  E(mk("zwone") - .1, "tagpop", 1); E(mk("zpone") - .1, "tagpop", 2); E(mk("zcone") - .1, "tagpop", 3); E(mk("zepe") - .1, "tagpop", 1); E(mk("zrule") - .05, "marker");
  // ---- the ride (move 2): the Spark Zap SHRINK in; ZAP!; the switch CLICK! and the lamp; the fuels (tagpops); the car VROOM!; POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); }
  E(RA() + .2, "blip"); E(SWA() + .05, "clack"); E(SWA() + .3, "bellting"); E(mk("rstoring") - .1, "tagpop", 1);
  E(mk("rfood") - .1, "tagpop", 1); E(mk("rpetrol") - .1, "tagpop", 2); E(mk("rgas") - .1, "tagpop", 3); E(mk("rcar") + .2, "rollrumble");
  E(mk("rall") - .1, "tagpop", 1); E(B("r104g") + .1, "softpop", 2);
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); }
  // ---- the orchard: SAME MASS, 8 m, 2 m (tagpops; the red trace: a marker); the dotted path (a soft whoosh, no fall); UP HIGH, STORED; 0 m;
  //      POSITION; the sand test: THUD! THUD! (two slams), the dents (tagpops); the same height: the bars (a rise; the red trace: a marker)
  E(mk("sside") - .05, "marker"); E(mk("ssame") - .1, "tagpop", 1); E(mk("seight") - .1, "tagpop", 2); E(mk("stwo") - .1, "tagpop", 3);
  E(B("s102b") + .1, "hmm"); E(mk("sstalk") - .05, "marker"); E(LA("s102e") - .1, "whoosh"); E(mk("shigh") - .1, "tagpop", 1); E(mk("sstored") - .1, "tagpop", 2);
  E(mk("sground") - .1, "tagpop", 3); E(mk("spos") - .1, "tagpop", 1);
  E(B("s104b") + .1, "hmm"); E(mk("sempty") - .1, "tagpop", 1); E(mk("sfence") - .1, "tagpop", 2); E(mk("sback") - .1, "tagpop", 3);
  E(DROP0() + .45, "slam", 1); E(DROP0() + .95, "slam", 2); E(mk("sfour") - .1, "tagpop", 1); E(mk("slow") - .1, "tagpop", 2);
  E(B("s105b") + .1, "hmm"); E(mk("smasses") - .1, "tagpop", 1); E(mk("sbars") - .1, "rise", 1); E(mk("sbars") + 1.2, "marker"); E(mk("smatters") - .1, "tagpop", 2);
  // ---- spot the mistake: Momo's easel (paper); the prompt; the ring; the strike and the green rewrite; Momo's oops (the sad trombone); the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("npot") - .1, "tagpop", 1); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone", 2); E(A("n106") - .3, "paper"); E(mk("ngrav") - .1, "tagpop", 2); E(mk("coin1") - .05, "coin", 0);
  // ---- the answer: the card 3 stamp; the still toy; letting go: WHIRR!, the bars (DOWN, UP: tagpops); ENERGY CONVERSION; the coin
  E(mk("a3") + .2, "stamp"); E(mk("aspring") - .1, "tagpop", 1); E(B("a103b") + .1, "hmm");
  E(LGO() + .1, "whirr", 2.0); E(mk("adown") - .1, "tagpop", 1); E(mk("aup") - .1, "tagpop", 2); E(mk("ake") - .1, "tagpop", 3); E(mk("aconv") - .1, "tagpop", 1);
  E(mk("astored") - .1, "tagpop", 2); E(mk("coin") - .05, "coin", 1); E(B("a106") + .1, "softpop", 1);
  // ---- the payoff: "go!": WHIRR! as the toy zooms off; a cheer hit
  E(mk("yela") - .1, "tagpop", 1); E(mk("yspring") - .1, "tagpop", 2); E(mk("yta") + .05, "whirr", 2.0); E(mk("yta") + 1.4, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 3; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
