// sound_cues.js: P5 EP13 Explained "Water for Life: Conserve Water, Water Pollution" (3 Dec 2026), built on P5 EP12's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP12 Explained "The Water Cycle: Evaporation, Condensation, Clouds, Rain". Earlier: P5 EP11 Explained "Evaporation: Temperature, Surface Area, Wind". Earlier: P5 EP10 Explained "Condensation: Where Do the Drops on a Cold Can Come From?" (3 Dec 2026), built on P5 EP9's. Earlier: P5 EP9 Explained "Melting, Freezing, Boiling" (3 Dec 2026), built on P5 EP8's. Earlier: P5 EP8 Explained "A New Plant Moves In" (3 Dec 2026), built on P5 EP7's. Earlier: P5 EP7 Explained "Flowering Plants: What Comes First?" (3 Dec 2026), built on P5 EP6's. Earlier: P5 EP6 Explained "Germination" (1 Dec 2026), built on P5 EP5's. Earlier: P5 EP5 Explained "Seed Dispersal" (1 Dec 2026), built on P5 EP4's (the same beds; the events re-cued). Earlier: P5 EP4 Explained "Fertilisation in Plants" (1 Dec 2026), built on P5 EP3's (the same beds; the events re-cued). Earlier: P5 EP3 Explained "Flower Parts and Pollination" (1 Dec 2026), built on P5 EP1's (the same beds; the events re-cued). Earlier: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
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
  // ---- the cold open: the tap running full (the trickle, GUSH!); Basil (a softpop), Pip (softpop); ONLY 2 MINUTES? (a tag), Momo (hmm); DOWN
  //      THE DRAIN (a tag), the glug after Pip's line; Heart arrives (a soft pop)
  E(.05, "trickle"); E(.35, "pour", 0); E(B("o001") + .1, "softpop", 2); E(B("o002") + .1, "softpop", 1); E(mk("omins") - .2, "tagpop", 1); E(B("o003") + .1, "hmm");
  E(mk("odrain") - .1, "tagpop", 2); E(B("o004") + .1, "glug", 0); E(B("o004") + .35, "glug", 1); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: 2 MINUTES OF BRUSHING; BASIL: TAP RUNNING (the pour), PIP: TAP OFF, BETWEEN RINSES; the meter whirrs; the cards light; the
  //      lock-in; the picks
  E(mk("lmins") - .2, "tagpop", 1); E(mk("lrun") - .2, "pour", 1); E(mk("lrun") - .2, "tagpop", 2); E(mk("loff") - .2, "tagpop", 3); E(mk("loff") + .2, "tagpop", 1);
  E(gapCut("l102", "l103") + .1, "whirr", 2.4); E(LA("l103") + .2, "tagpop", 2);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "softpop", 2); E(B("p102") + .1, "rimshot"); E(B("p103") + .1, "hmm");
  // ---- ZOOM IN! (move 1): the whoosh; the four living things pop round the drop (softpops), ALL LIVING THINGS NEED WATER; the plant (GROW AND
  //      MAKE FOOD, the roots: a rise), the seed (plips), the animals (a bubble), Momo (a cheer hit), the bench (9 and 2 OUT OF 10)
  E(mk("move") - .02, "whooshbig"); [0, 1, 2, 3].forEach((i) => E(mk("zall") - .3 + i * .3, "softpop", i)); E(mk("zall") + .3, "tagpop", 1);
  E(mk("zgrow") - .2, "tagpop", 1); E(mk("zroots") - .2, "rise", 0); E(mk("zroots") + .1, "tagpop", 2);
  E(LA("z104") - .3, "plip", 1); E(mk("zseed") - .1, "tagpop", 1); E(mk("zgerm") - .1, "tagpop", 2);
  E(mk("zalive") - .2, "tagpop", 1); E(mk("zfish") - .4, "bubble"); E(mk("zfish") - .4, "tagpop", 2);
  E(mk("zbottle") - .1, "tagpop", 3); E(B("z106") + .1, "cheerhit");
  E(LA("z107"), "tagpop", 1); E(LA("z107") + .2, "tagpop", 2); E(mk("znine") - .1, "glow", 0); E(mk("ztwo") - 1.2, "tagpop", 3); E(mk("ztwo") - .1, "glow", 1);
  // ---- the ride (move 2): the Bubble Pop SHRINK in; SPLOSH! (onto the drop in the reservoir); Pip (hmm); the rain (trickle); the waterworks
  //      (CLEANED, a bubble), the pipes (WHOOSH!); out of the tap (the pour), DOWN THE DRAIN, GLUG-GLUG!; Basil (the sad trombone, short); the
  //      sign (a softpop; LIMITED and CONSERVE chime); Pip (a cheer hit); the POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */
  E(mk("shrinkmove") + TRX.dur(TRS, "shrink") + .05, "splash"); E(mk("rlong") - .3, "tagpop", 1); E(B("r102") + .1, "hmm");
  E(mk("rrain") - .3, "trickle"); E(mk("rrain") - .1, "tagpop", 1); E(mk("rclean") - .2, "tagpop", 2); E(mk("rclean") + .2, "bubble");
  E(mk("rpipes") - .2, "whoosh"); E(mk("rhomes") - .3, "tagpop", 3);
  E(mk("rtap") - .2, "pour", 2); E(mk("rtap") - .1, "tagpop", 1); E(mk("rdrain") - .1, "tagpop", 2); E(B("r104") + .05, "glug", 0); E(B("r104") + .3, "glug", 2);
  E(B("r105") + .1, "sadtrombone", 1.4); E(gapCut("r105", "r106") + .1, "softpop", 1); E(B("r107") + .1, "cheerhit");
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound */
  // ---- side by side: the two ponds (their titles); THE LITTER BLOCKS THE SUNLIGHT, THE WATER PLANTS NEED IT; the bench (3 and 8 OUT OF 10);
  //      Momo (a cheer hit); the litter lands (PLOP!; LITTERING and WATER POLLUTION chime); the drain (LITTER NEAR DRAINS, the trickle), the
  //      three water bodies (softpops; WATER BODIES chimes); Basil (BIN IT!, the wrapper flies, the bin clunks)
  E(mk("slitter") - .4, "tagpop", 1); E(mk("scleared") - .3, "tagpop", 2); E(mk("sblocks") - .3, "tagpop", 1); E(mk("splants") - .3, "tagpop", 2);
  E(LA("s103"), "tagpop", 1); E(LA("s103") + .3, "tagpop", 2); E(mk("sthree") - .1, "glow", 0); E(mk("seight") - .1, "glow", 1); E(B("s104") + .1, "cheerhit");
  E(LA("s105") - .25, "splashsmall");
  E(LA("s105b") - .2, "trickle"); E(mk("sdrains") - .1, "tagpop", 1); [0, 1, 2].forEach((i) => E(mk("sres") - .4 + i * .35, "softpop", i));
  E(mk("sbin") - .1, "tagpop", 1); E(LB("s106") + .15, "whiff"); E(LB("s106") + .65, "clunk", 0);
  // ---- spot the mistake: Pip's easel (paper); the prompt; the ring; the strike and the green rewrite; Pip's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone", 2.0); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin", 0);
  // ---- the answer: the card 1 stamp; the two jugs (TAP RUNNING, TAP OFF; the pour), 8 LITRES, 2 LITRES, ABOUT 4 TIMES AS MUCH!; the coin;
  //      the three ways to save (cardpops), WATER CONSERVATION; Basil (TAP OFF, a softpop)
  { const t0 = gapCut("a101", "a102"); E(mk("a1") + .2, "stamp"); E(t0 + .1, "tagpop", 1); E(t0 + .15, "tagpop", 2); E(LA("a102") - .2, "pour", 3); }
  E(mk("aeight") - .1, "tagpop", 1); E(mk("atwo") - .1, "tagpop", 2); E(LB("a102") - .3, "tagpop", 3);
  E(mk("coin") - .05, "coin", 1);
  [["ashower", 0], ["aflush", 1], ["arain", 2]].forEach(([m, i]) => { E(mk(m) - .15, "cardpop", i); E(mk(m) - .05, "tagpop", i + 1); }); E(mk("acons") - .2, "tagpop", 1);
  E(LA("a105") + .3, "tagpop", 2); E(B("a105") + .1, "softpop", 1);
  // ---- the payoff: CLICK! (the tap off: a clunk), the stream stops; TAP OFF WHILE BRUSHING, ONE CUP TO RINSE, WATER SAVED!; a cheer hit
  E(mk("yoff") + .2, "clunk", 1); E(mk("yhow") + .4, "tagpop", 1); E(mk("ycup") - .1, "tagpop", 2); E(mk("ysaved") - .1, "tagpop", 3); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 3; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
