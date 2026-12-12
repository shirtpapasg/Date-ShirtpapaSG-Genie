// sound_cues.js: P5 EP16 Explained "Respiratory System: Nose, Windpipe, Lungs, Nitrogen" (3 Dec 2026), built on P5 EP15's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP15 Explained "Plant Transport: Food-Carrying Tubes" (3 Dec 2026), built on P5 EP14's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP14 Explained "Plant Transport: Water-Carrying Tubes, Roots", built on P5 EP13's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP13 Explained "Water for Life: Conserve Water, Water Pollution". Earlier: P5 EP12 Explained "The Water Cycle: Evaporation, Condensation, Clouds, Rain". Earlier: P5 EP11 Explained "Evaporation: Temperature, Surface Area, Wind". Earlier: P5 EP10 Explained "Condensation: Where Do the Drops on a Cold Can Come From?" (3 Dec 2026), built on P5 EP9's. Earlier: P5 EP9 Explained "Melting, Freezing, Boiling" (3 Dec 2026), built on P5 EP8's. Earlier: P5 EP8 Explained "A New Plant Moves In" (3 Dec 2026), built on P5 EP7's. Earlier: P5 EP7 Explained "Flowering Plants: What Comes First?" (3 Dec 2026), built on P5 EP6's. Earlier: P5 EP6 Explained "Germination" (1 Dec 2026), built on P5 EP5's. Earlier: P5 EP5 Explained "Seed Dispersal" (1 Dec 2026), built on P5 EP4's (the same beds; the events re-cued). Earlier: P5 EP4 Explained "Fertilisation in Plants" (1 Dec 2026), built on P5 EP3's (the same beds; the events re-cued). Earlier: P5 EP3 Explained "Flower Parts and Pollination" (1 Dec 2026), built on P5 EP1's (the same beds; the events re-cued). Earlier: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the cold open, the welcome, the pick, the picks, the answer, the payoff · lite: ZOOM IN!, side by side, the spot the mistake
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
  // ---- the cold open: TWIST! (the lid: a lid click), Basil (softpop), Pip (softpop), Momo (hmm); Heart arrives (a soft pop)
  E(1.05, "lid"); E(1.6, "lid"); E(B("o001") + .1, "softpop", 2); E(B("o002") + .1, "softpop", 1); E(B("o003") + .1, "hmm"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the jar (BASIL'S JAR OF AIR, A MIXTURE OF GASES, MOST OF IT: ?); the cards light; the lock-in; the picks
  E(mk("ljar") - .1, "tagpop", 1); E(mk("lmix") - .1, "tagpop", 2); E(mk("lmost") - .1, "tagpop", 3); E(mk("lmost") - .2, "plip", 0);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "softpop", 2); E(B("p102") + .1, "rimshot"); E(B("p103") + .1, "hmm");
  // ---- ZOOM IN! (move 1): the whole system (the breath arrows: a breathe; EVERY BREATH); Basil's deep breath; the whoosh of the dive; the nose
  //      (the trace: a marker; AIR IN, FILTERS, WARMS, MOISTENS); Momo (hmm); the windpipe (the trace, BETWEEN ...); the lungs light (a glow);
  //      the two lungs (the trace, TWO LUNGS, ONE ON EACH SIDE)
  E(LA("z101") + .3, "breathe"); E(mk("zbreath") - .1, "tagpop", 1); E(LA("z102") + .2, "breathe");
  E(mk("move") - .02, "whooshbig"); E(mk("kwnose") - .1, "marker"); E(mk("zin") - .1, "tagpop", 1); E(mk("zfil") - .1, "tagpop", 2); E(mk("zwarm") - .1, "tagpop", 3); E(mk("zmoist") - .1, "tagpop", 1);
  E(B("z104") + .1, "hmm"); E(mk("kwwind") - .1, "marker"); E(mk("zbetw") - .1, "tagpop", 2); E(mk("kwlungs") - .2, "glow", 1);
  E(mk("ztwo") - .1, "marker"); E(mk("ztwo") - .05, "tagpop", 1); E(mk("zeach") - .1, "tagpop", 2);
  // ---- the ride (move 2): the Flow Rush SHRINK in; SNIFF! (a breathe), NOSE HAIRS, DUST, CAUGHT; WHOOSH! (swept along), AIR ENTERS; down the
  //      windpipe (WHOOOSH!), WINDPIPE, INTO THE LUNGS; SQUISH! (the lung), Pip (hmm); the vessel (IN THE LUNGS, OXYGEN, INTO THE BLOOD: a rise,
  //      CARBON DIOXIDE, REMOVED); the way out (a breathe, BREATHE OUT, UP THE WINDPIPE, OUT THROUGH THE NOSE); Momo (a cheer hit); the POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */
  E(mk("shrinkmove") + TRX.dur(TRS, "shrink") + .05, "breathe"); E(mk("rhairs") - .1, "tagpop", 1); E(mk("rdust") - .1, "tagpop", 2); E(B("r102") + .1, "softpop", 1);
  E(LA("r103") - .2, "whoosh"); E(mk("renters") - .1, "tagpop", 1);
  E(LA("r104") - .1, "whoosh"); E(mk("rwind") - .1, "tagpop", 1); E(mk("rlungs") - .1, "tagpop", 2);
  { const g = B("r104") + (A("r105") - B("r104")) * .5; E(g + .15, "squelch"); E(g + 1.0, "bloop", 1); } E(B("r105") + .1, "hmm");
  E(LA("r106") + .1, "tagpop", 1); E(mk("roxy") - .1, "tagpop", 2); E(mk("roxy") + .2, "rise", 1); E(mk("rblood") - .1, "tagpop", 3); E(mk("rco2") - .1, "tagpop", 1); E(mk("rremoved") - .1, "tagpop", 2);
  E(mk("rout") - .2, "breathe"); E(mk("rout") - .1, "tagpop", 1); E(mk("rup") - .1, "tagpop", 2); E(mk("rnose2") - .1, "tagpop", 3); E(B("r108") + .1, "cheerhit");
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound */
  // ---- side by side: SIDE BY SIDE, OUTSIDE YOUR NOSE, PAST YOUR NOSE; the nose cut away (DUST, the trace: a marker, CAUGHT, FILTERS); the
  //      thermometers (COOL, DRY, WARMER: a rise, MOISTER); Basil (A FILTER, A HEATER)
  E(mk("sside") - .1, "tagpop", 1); E(mk("sout") - .1, "tagpop", 2); E(mk("spast") - .1, "tagpop", 3);
  E(mk("sdust") - .1, "tagpop", 1); E(mk("scaught") - .2, "marker"); E(mk("scaught") - .1, "tagpop", 2); E(mk("sfilt") - .1, "tagpop", 3);
  E(mk("scool") - .1, "tagpop", 1); E(mk("sdry") - .1, "tagpop", 2); E(mk("swarm") - .3, "rise", 2); E(mk("swarm") - .1, "tagpop", 3); E(mk("smoist") - .1, "tagpop", 1);
  E(mk("sfilter") - .1, "tagpop", 2); E(mk("sheater") - .1, "tagpop", 3);
  // ---- spot the mistake: Pip's easel (paper); the prompt; the ring; the strike and the green rewrite; Pip's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone", 2); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin", 0);
  // ---- the answer: the card 1 stamp; the grid (78 squares fill: a rise; 78 IN 100, NITROGEN; 21 IN 100, OXYGEN); the last square (the trace:
  //      a marker; THE REST, CARBON DIOXIDE, WATER VAPOUR); the coin; Basil (a softpop)
  E(mk("a1") + .2, "stamp"); E(mk("a78") - .2, "rise", 0); E(mk("anit") - .1, "tagpop", 1); E(mk("anit") + .2, "tagpop", 2); E(mk("a21") - .1, "rise", 3); E(mk("aoxy") - .2, "tagpop", 1); E(mk("aoxy") + .1, "tagpop", 2);
  E(mk("arest") - .1, "marker"); E(mk("arest") - .05, "tagpop", 1); E(mk("aco2") - .1, "tagpop", 2); E(mk("kwwv") + 2.6, "tagpop", 3);
  E(mk("coin") - .05, "coin", 1); E(B("a105") + .1, "softpop", 1);
  // ---- the payoff: STICK! (the label: a paper and a click); MOSTLY NITROGEN, ABOUT A FIFTH OXYGEN, LABELLED RIGHT; a cheer hit
  E(mk("yta") + .5, "paper"); E(mk("yta") + .62, "click"); E(mk("yta") + .7, "tadaa"); E(mk("ynit") - .1, "tagpop", 1); E(mk("yoxy") - .1, "tagpop", 2); E(mk("yjar") - .1, "tagpop", 3); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 4; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
