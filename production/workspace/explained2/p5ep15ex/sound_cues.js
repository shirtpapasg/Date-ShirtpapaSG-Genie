// sound_cues.js: P5 EP15 Explained "Plant Transport: Food-Carrying Tubes" (3 Dec 2026), built on P5 EP14's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP14 Explained "Plant Transport: Water-Carrying Tubes, Roots", built on P5 EP13's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP13 Explained "Water for Life: Conserve Water, Water Pollution". Earlier: P5 EP12 Explained "The Water Cycle: Evaporation, Condensation, Clouds, Rain". Earlier: P5 EP11 Explained "Evaporation: Temperature, Surface Area, Wind". Earlier: P5 EP10 Explained "Condensation: Where Do the Drops on a Cold Can Come From?" (3 Dec 2026), built on P5 EP9's. Earlier: P5 EP9 Explained "Melting, Freezing, Boiling" (3 Dec 2026), built on P5 EP8's. Earlier: P5 EP8 Explained "A New Plant Moves In" (3 Dec 2026), built on P5 EP7's. Earlier: P5 EP7 Explained "Flowering Plants: What Comes First?" (3 Dec 2026), built on P5 EP6's. Earlier: P5 EP6 Explained "Germination" (1 Dec 2026), built on P5 EP5's. Earlier: P5 EP5 Explained "Seed Dispersal" (1 Dec 2026), built on P5 EP4's (the same beds; the events re-cued). Earlier: P5 EP4 Explained "Fertilisation in Plants" (1 Dec 2026), built on P5 EP3's (the same beds; the events re-cued). Earlier: P5 EP3 Explained "Flower Parts and Pollination" (1 Dec 2026), built on P5 EP1's (the same beds; the events re-cued). Earlier: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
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
  // ---- the cold open: TWIRL! (the ribbon); Momo (softpop), Basil (softpop), Pip (hmm); Heart arrives (a soft pop)
  E(.3, "ribbon"); E(B("o001") + .1, "softpop", 2); E(B("o002") + .1, "softpop", 1); E(B("o003") + .1, "hmm"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the ring (the red trace: a marker; A THIN RING OF BARK, REMOVED; NEAR THE BOTTOM); the cut-away (LEAVES, THE RING, THE
  //      ROOTS, AFTER SOME WEEKS, the "?"); the cards light; the lock-in; the picks
  E(mk("lring") - .2, "marker"); E(mk("lring"), "tagpop", 1); E(mk("ltrunk") - .1, "tagpop", 2);
  E(mk("lleaves") - .1, "tagpop", 1); E(mk("lleaves") + .4, "tagpop", 2); E(mk("lweeks") - .1, "tagpop", 3); E(mk("lroots") - .1, "tagpop", 1); E(mk("lroots") - .3, "plip", 0);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "softpop", 2); E(B("p102") + .1, "rimshot"); E(B("p103") + .1, "cheerhit");
  // ---- ZOOM IN! (move 1): the clue (the leaves glow, the trace: a marker; THE LEAVES MAKE FOOD; ROOTS, STEM, FRUITS: NEED FOOD); the whoosh
  //      of the dive; the lens pops in (CUT ACROSS), the bundles traced (TWO KINDS OF TUBES); the blue tubes (labels); the orange tubes
  //      (labels); Momo (hmm); the three sections (labels)
  E(mk("zleaves") - .3, "glow", 0); E(mk("zleaves") - .2, "marker"); E(mk("zmake") - .1, "tagpop", 1);
  E(mk("zroots") - .1, "tagpop", 1); E(mk("zstem") - .1, "tagpop", 2); E(mk("zfruits") - .1, "tagpop", 3);
  E(mk("move") - .02, "whooshbig"); E(mk("zcut") - .1, "tagpop", 1); E(mk("zlook") - .3, "softpop", 1); E(mk("ztwo") - .1, "marker"); E(mk("ztwo") - .05, "tagpop", 2);
  E(mk("kwwct") + 2.6, "tagpop", 1); E(mk("zmin") - 1.2, "tagpop", 2); E(mk("zmin") - .1, "tagpop", 3); E(mk("zup") - .1, "rise", 0);
  E(mk("kwfct") + 2.6, "tagpop", 1); E(mk("zfood") - .1, "tagpop", 2);
  E(B("z106") + .1, "hmm"); E(mk("zr") - .1, "tagpop", 1); E(mk("zs") - .1, "tagpop", 2); E(mk("zl") - .1, "tagpop", 3); E(LA("z107") + .2, "tagpop", 1);
  // ---- the ride (move 2): the Flow Rush SHRINK in; BLOOP! (into the leaf); THE LEAF MAKES FOOD; into the tube (WHOOSH!); down the stem
  //      (ZOOOM!: a whoosh), ROOTS, WATER GOES UP; Pip (hmm); PLOP! (a plip), FRUITS, FLOWERS, EVERY PART; the whole plant glows (labels);
  //      Momo (a cheer hit); the POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */
  E(mk("shrinkmove") + TRX.dur(TRS, "shrink") + .05, "bloop", 1); E(mk("rmakes") - .1, "tagpop", 1);
  E(mk("rtube") - .05, "whoosh"); E(mk("rtube") + .1, "tagpop", 2); E(mk("rstem") - .05, "whoosh"); E(mk("rstem") - .1, "tagpop", 1); E(LA("r104") + .3, "tagpop", 2); E(mk("rroots") - .1, "tagpop", 3);
  E(B("r105") + .1, "hmm"); E(mk("rfr") + .2, "plip", 1); E(mk("rfr") - .1, "tagpop", 1); E(mk("rfl") - .1, "tagpop", 2); E(mk("revery") - .1, "tagpop", 3);
  E(LA("r107") - .1, "glow", 1); E(mk("rleaves") - .1, "tagpop", 1); E(mk("rall") - .1, "tagpop", 2); E(LA("r107") + .3, "tagpop", 3); E(B("r108") + .1, "cheerhit");
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound */
  // ---- side by side: SIDE BY SIDE, NO RING, THIN RING (the trace: a marker), BARK REMOVED; the ring close (THE RING, the trace, REMOVED,
  //      STAY); the food piles up (CAN'T PASS THE RING, INTO THE FRUITS); THIRTY DAYS LATER (a clocktick), 46 MM, 56 MM (the trace); Basil
  //      (BIGGER FRUIT); the deep cut (the trace, DEEP CUT, CUT TOO, the leaves droop: a leafflop), FRUIT: 40 MM, THE LEAVES ABOVE: WILT
  E(mk("sside") - .1, "tagpop", 1); E(mk("snor") - .1, "tagpop", 2); E(mk("sthin") - .1, "marker"); E(mk("sthin") - .05, "tagpop", 3); E(mk("sthin") + .5, "tagpop", 1);
  E(LA("s102") + .2, "marker"); E(LA("s102") + .3, "tagpop", 1); E(mk("sfood") - .1, "tagpop", 2); E(mk("swater") - .1, "tagpop", 3);
  E(LA("s103") + .1, "tagpop", 1); E(mk("spass") - .1, "tagpop", 2); E(mk("sfruits") - .1, "tagpop", 3);
  E(LA("s104") - .25, "clocktick"); E(mk("s46") - .1, "tagpop", 1); E(mk("s56") - .1, "tagpop", 2); E(mk("s56") + .1, "marker"); E(LA("s105") + .4, "tagpop", 3);
  E(mk("sdeep") - .1, "marker"); E(mk("sdeep") - .05, "tagpop", 1); E(mk("sgo") - .1, "tagpop", 2); E(mk("sgo") + .2, "leafflop"); E(LA("s106") + .2, "tagpop", 3); E(mk("kwwilt") + .2, "tagpop", 1);
  // ---- spot the mistake: Basil's easel (paper); the prompt; the ring; the strike and the green rewrite; Basil's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone"); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin", 0);
  // ---- the answer: the card 2 stamp; the tree (the trace: a marker; FOOD STOPS AT THE RING, LACK FOOD, WATER STILL FLOWS UP); the coin; Pip (a softpop)
  E(mk("a2") + .2, "stamp"); E(mk("apass") - .1, "marker"); E(mk("apass") - .05, "tagpop", 1); E(mk("afood") + .5, "tagpop", 2); E(mk("awater") - .1, "tagpop", 3);
  E(mk("coin") - .05, "coin", 1); E(B("a104") + .1, "softpop", 1);
  // ---- the payoff: CLICK! (the tree guard); A TREE GUARD, THE BARK STAYS WHOLE, FOOD REACHES THE ROOTS; a cheer hit
  E(mk("yta") + .62, "click"); E(mk("yta") + .7, "tadaa"); E(mk("yguard") - .1, "tagpop", 1); E(mk("ybark") - .1, "tagpop", 2); E(mk("yroots") - .1, "tagpop", 3); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 4; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
