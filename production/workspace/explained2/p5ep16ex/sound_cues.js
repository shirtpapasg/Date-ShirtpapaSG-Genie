// sound_cues.js v2 SOCRATIC (17 Dec 2026): the beds are unchanged; the events follow the new exchanges (an "aha" chime, bellting, when a buddy reaches the idea). The v1 header follows.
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
  E(1.05, "lid"); E(1.6, "lid"); E(B("o001") + .1, "softpop", 2); E(B("o002") + .1, "softpop", 1); E(B("o003") + .1, "hmm"); E(B("o003") + .75, "rise", 1); E(B("o003") + 1.35, "softpop", 2); E(B("o003") + 1.85, "plip", 0); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the jar (BASIL'S JAR OF AIR, A MIXTURE OF GASES, MOST OF IT: ?); the cards light; the lock-in; the picks
  E(mk("ljar") - .1, "tagpop", 1); E(mk("ljar") + .9, "tagpop", 2); E(mk("lmost") - .1, "tagpop", 3); E(mk("lmost") - .2, "plip", 0);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i)); [0, 1, 2].forEach((i) => { E(B("l103") + .3 + i * .35, "plip", i); }); E(B("l103") + 1.25, "softpop", 1);
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "softpop", 2); E(B("p102") + .1, "rimshot"); E(B("p103") + .1, "hmm");
  // ---- v2 SOCRATIC (17 Dec 2026): the same sounds, re-cued to the new exchanges. tagpop = a label; marker = a red trace; hmm = a guess;
  //      bellting = the "aha" chime when a buddy reaches the idea; glow = a part lights. Sound-words are sounds only (never spoken).
  // ---- ZOOM IN! (move 1): Basil's big breath (SNIFF!: a breathe), his guess and Momo's (hmm); the whoosh of the dive; the diagram
  E(mk("zbreath") + .15, "breathe"); E(mk("zwhere") - .1, "tagpop", 1); E(mk("ztummy") - .1, "tagpop", 2); E(B("z102") + .1, "hmm");
  E(mk("move") - .02, "whooshbig"); E(mk("zarrows") - .1, "tagpop", 1); E(B("z105") - .5, "tagpop", 2);
  E(mk("kwnose") - .1, "marker"); E(mk("ztube") - .1, "tagpop", 1); E(mk("zsplits") - .1, "marker"); E(mk("zsplits") - .05, "tagpop", 2); E(mk("zbags") - .2, "glow", 1); E(mk("znot") - .1, "tagpop", 3); E(B("z107") + .1, "bellting");
  E(A("z108") + .9, "tagpop", 1); E(mk("kwwind") - .1, "marker"); E(A("z108b") + .3, "tagpop", 2); E(mk("kwlungs") - .3, "marker"); E(mk("kwlungs") - .5, "glow", 1); E(mk("kwlungs") + .2, "tagpop", 3); E(mk("kwlungs") + .7, "tagpop", 1);
  E(mk("zthrough") - .1, "tagpop", 1); E(mk("zbetw") - .1, "tagpop", 2); E(B("z109") + .1, "bellting");
  E(mk("zn1") - .1, "tagpop", 1); E(mk("zn2") - .1, "tagpop", 2); E(mk("zn3") - .1, "tagpop", 3); E(mk("zballoon") - .3, "softpop", 1); E(mk("zempty") - .1, "tagpop", 2); E(B("z112") + .1, "hmm");
  // ---- the ride (move 2): the SHRINK in; SNIFF! (a breathe); Momo's guess (hmm); the look closer (two red rings: markers; the walls: a glow);
  //      Basil (labels), Pip's aha (bellting); MUCUS (a slam), the textbook words; WHOOSH!; the windpipe (WHOOOSH!); SQUISH! (the lung);
  //      the vessel: Basil's guess (hmm), the green stream (a rise), Momo's aha, the purple stream (a rise), Pip's aha, the swap; the sentence
  //      (paper); the way out (a breathe); the goodbye (a cheer hit); the POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); }
  E(mk("shrinkmove") + TRX.dur(TRS, "shrink") + .05, "breathe"); E(A("r102") + .3, "tagpop", 1); E(mk("rtickle") - .1, "tagpop", 2); E(B("r103") + .1, "hmm");
  E(mk("rlook") - .1, "marker"); E(mk("rlook") + .3, "marker"); E(mk("rlook") - .05, "tagpop", 1); E(mk("rsticky") - .2, "glow", 1); E(mk("rsticky") - .1, "tagpop", 2);
  E(mk("rdust") - .1, "tagpop", 1); E(mk("rstuff") - .1, "tagpop", 2); E(B("r105") + .1, "softpop", 1); E(mk("rstays") - .1, "tagpop", 3); E(mk("rcleaner") - .1, "tagpop", 1); E(B("r106") + .1, "bellting");
  E(mk("rmucus") - .1, "slam", 1); E(mk("rnot") - .1, "tagpop", 1); E(mk("rtrap") - .1, "tagpop", 2); E(B("r107c") + .1, "bellting");
  E(A("r110") - .9, "whoosh"); E(mk("rrings") - .1, "tagpop", 1); E(mk("rwind") - .1, "tagpop", 2); E(mk("rlungs") - .1, "tagpop", 3);
  { const g = B("r110") + (A("r111") - B("r110")) * .5; E(g + .15, "bloop"); E(g + 1.0, "bloop", 1); } E(mk("rlanded") - .1, "tagpop", 1); E(mk("rballoon") - .2, "tagpop", 2);
  E(mk("rsoft") - .1, "tagpop", 3); E(mk("rspaces") - .1, "tagpop", 1); E(B("r112") + .1, "bellting"); E(mk("rspongy") - .1, "tagpop", 2); E(mk("rcant") - .3, "tagpop", 3); E(B("r113") + .1, "bellting");
  E(A("r114") + .1, "tagpop", 1); E(mk("rvessel") - .1, "tagpop", 2); E(mk("rbeside") - .1, "tagpop", 3); E(mk("rwhat") - .1, "tagpop", 1); E(mk("rstored") - .1, "tagpop", 2); E(B("r115") + .1, "hmm");
  E(mk("rgreen") - .1, "tagpop", 1); E(mk("rgreen") - .2, "rise", 1); E(mk("rinto") - .1, "tagpop", 3); E(B("r117") + .1, "bellting");
  E(mk("rpurple") - .1, "tagpop", 1); E(mk("rpurple") - .3, "rise", 2); E(mk("rcomes") - .1, "tagpop", 2); E(mk("rbreathe") - .1, "tagpop", 3); E(B("r119") + .1, "bellting");
  E(mk("rin") - .3, "tagpop", 1); E(mk("rco2") - .1, "tagpop", 2); E(mk("rswap") - .1, "slam", 1); E(A("r121b") - .3, "paper");
  E(mk("rout") - .1, "tagpop", 1); E(mk("rup") - .2, "breathe"); E(mk("rup") - .1, "tagpop", 2); E(mk("rnose2") - .1, "tagpop", 3); E(mk("bye") + .1, "cheerhit");
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); }
  // ---- side by side: the two panels; Pip reads them (the trace: a marker; his aha); Momo's guess (hmm); the thermometers (a rise as the
  //      line climbs); Momo's aha; MOIST and the textbook words; Basil (A FILTER, A HEATER)
  E(mk("sside") - .1, "tagpop", 1); E(mk("sout") - .1, "tagpop", 2); E(mk("spast") - .1, "tagpop", 3);
  E(mk("scool") - .1, "tagpop", 1); E(mk("ssame") - .1, "tagpop", 2); E(B("s104") + .1, "hmm");
  E(mk("scoolb") - .1, "tagpop", 1); E(mk("sclimbs") - .3, "rise", 2); E(mk("swarm") - .1, "tagpop", 3); E(B("s106") + .1, "softpop", 1);
  E(mk("swet") - .1, "tagpop", 1); E(mk("sdamp") - .1, "tagpop", 2); E(B("s107") + .1, "bellting");
  E(A("s108"), "marker"); E(mk("smoist") - .1, "tagpop", 1); E(mk("sfil") - .3, "tagpop", 2); E(mk("sfil") - .1, "tagpop", 3); E(mk("swarms") - .1, "tagpop", 1); E(mk("smoistens") - .1, "tagpop", 2); E(B("s108b") + .1, "bellting");
  // ---- spot the mistake: Pip's easel (paper); the prompt; the ring; Pip names the three parts (labels), sees there is no mouth (a marker,
  //      the sad trombone), fixes his line (the strike and the green rewrite, a ting); Basil's question (hmm) and his answer (the trace, a ting)
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("nn1") - .1, "tagpop", 1); E(mk("nn2") - .1, "tagpop", 2); E(mk("nn3") - .1, "tagpop", 3); E(mk("nno") - .1, "marker"); E(mk("nno") - .05, "tagpop", 1); E(B("n105") + .1, "sadtrombone", 2);
  E(A("n105b") - .4, "paper"); E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting");
  E(mk("nmouth") - .1, "tagpop", 1); E(B("n105c") + .1, "hmm"); E(mk("nnose") - .1, "marker"); E(mk("ncatch") - .1, "tagpop", 3); E(B("n105d") + .1, "bellting");
  E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin", 0);
  // ---- the answer: the cards; the grid fills (a rise); Momo: three colours (three label pops, her aha); Basil counts the green (a rise,
  //      21: a slam); Pip counts the blue (a rise, 78: a slam, his aha); card 1: THE ANSWER (the stamp); Momo and the last square (a marker,
  //      her aha); the rest (labels); the coin; Basil (a softpop)
  E(mk("asquares") - .6, "rise", 0); E(A("a101b") + .2, "tagpop", 1); E(mk("asquares") - .1, "tagpop", 2); E(mk("acolour") - .1, "tagpop", 3); E(mk("acolour") + .3, "tagpop", 1);
  [0, 1, 2].forEach((i) => E(mk("athree") - .1 + i * .18, "tagpop", i + 1)); E(mk("anotone") - .1, "tagpop", 2); E(B("a102") + .1, "bellting"); E(mk("agreen") - .1, "tagpop", 3);
  E(B("a103") + .25, "rise", 3); E(mk("a21") - .05, "slam", 1); E(mk("aonly") - .1, "tagpop", 1); E(mk("aonly") + .3, "tagpop", 2); E(mk("anot") - .1, "tagpop", 3); E(B("a104") + .1, "softpop", 2);
  E(mk("ablue") - .1, "tagpop", 1); E(mk("ablue"), "rise", 0); E(mk("a78") - .05, "slam", 1); E(mk("a78") + .3, "tagpop", 2); E(mk("amost") - .1, "tagpop", 3); E(B("a106") + .1, "bellting");
  E(B("a107") + .15, "softpop", 2); E(mk("awhere") - .1, "tagpop", 1); E(B("a108") + .1, "hmm"); E(mk("alast") - .1, "marker"); E(mk("alast") - .05, "tagpop", 2);
  E(A("a110") - .5, "marker"); E(A("a110") - .3, "tagpop", 1); E(mk("atiny") - .1, "tagpop", 2); E(mk("apart") - .1, "tagpop", 3); E(B("a110") + .1, "bellting");
  E(mk("ahides") - .1, "tagpop", 1); E(mk("abreathe") - .1, "tagpop", 2); E(B("a111") + .2, "breathe"); E(B("a111") + .55, "glow", 1);
  E(mk("afogs") - .1, "tagpop", 1); E(mk("adrops") - .1, "plip", 0); E(mk("adrops") + .05, "tagpop", 2); E(mk("anodrops") - .1, "tagpop", 3); E(B("a111b") + .1, "hmm");
  E(mk("ainair") - .1, "tagpop", 1); E(mk("agas") - .1, "tagpop", 2); E(B("a111c") + .1, "bellting");
  E(A("a111d") - .2, "tagpop", 1); E(mk("arest") - .1, "tagpop", 2); E(mk("kwwv") + .2, "tagpop", 3);
  E(mk("coin") - .05, "coin", 1); E(B("a113") + .1, "softpop", 1);
  // ---- the payoff: STICK! (the label: a paper and a click); MOSTLY NITROGEN, ABOUT A FIFTH OXYGEN, LABELLED RIGHT; a cheer hit
  E(mk("yta") + .5, "paper"); E(mk("yta") + .62, "click"); E(mk("yta") + .7, "tadaa"); E(mk("ynit") - .1, "tagpop", 1); E(mk("yoxy") - .1, "tagpop", 2); E(mk("yjar") - .1, "tagpop", 3); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 4; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blastsoft"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
