// sound_cues.js: P5 EP20 Explained "Transport in Plants and Humans: Separate Tubes, a Pump" (3 Dec 2026), built on P5 EP19's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP19 Explained "The Circulatory System: Heart, Blood Vessels, Blood" (3 Dec 2026), built on P5 EP18's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP18 Explained "Plants, Fish and Humans: Tiny Openings, Gills, Lungs" (3 Dec 2026), built on P5 EP17's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP17 Explained "Inhaled and Exhaled Air: Limewater, Carbon Dioxide" (3 Dec 2026), built on P5 EP16's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP16 Explained "Respiratory System: Nose, Windpipe, Lungs, Nitrogen" (3 Dec 2026), built on P5 EP15's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP15 Explained "Plant Transport: Food-Carrying Tubes" (3 Dec 2026), built on P5 EP14's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP14 Explained "Plant Transport: Water-Carrying Tubes, Roots", built on P5 EP13's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP13 Explained "Water for Life: Conserve Water, Water Pollution". Earlier: P5 EP12 Explained "The Water Cycle: Evaporation, Condensation, Clouds, Rain". Earlier: P5 EP11 Explained "Evaporation: Temperature, Surface Area, Wind". Earlier: P5 EP10 Explained "Condensation: Where Do the Drops on a Cold Can Come From?" (3 Dec 2026), built on P5 EP9's. Earlier: P5 EP9 Explained "Melting, Freezing, Boiling" (3 Dec 2026), built on P5 EP8's. Earlier: P5 EP8 Explained "A New Plant Moves In" (3 Dec 2026), built on P5 EP7's. Earlier: P5 EP7 Explained "Flowering Plants: What Comes First?" (3 Dec 2026), built on P5 EP6's. Earlier: P5 EP6 Explained "Germination" (1 Dec 2026), built on P5 EP5's. Earlier: P5 EP5 Explained "Seed Dispersal" (1 Dec 2026), built on P5 EP4's (the same beds; the events re-cued). Earlier: P5 EP4 Explained "Fertilisation in Plants" (1 Dec 2026), built on P5 EP3's (the same beds; the events re-cued). Earlier: P5 EP3 Explained "Flower Parts and Pollination" (1 Dec 2026), built on P5 EP1's (the same beds; the events re-cued). Earlier: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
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
  // ---- the cold open: SHHH! (Pip listening: a soft breath of air), a heartbeat-less hush; Momo (softpop), a rimshot after "Obviously.", Momo (hmm); Heart arrives (a soft pop)
  E(.3, "breathe"); E(B("o001") + .1, "softpop", 2); E(B("o002") + .1, "softpop", 1); E(B("o003") + .1, "rimshot"); E(B("o004") + .1, "hmm"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the two systems (PLANTS, HUMANS, A TRANSPORT SYSTEM IN EACH: tagpops); PUMP? on each; the cards light; the lock-in; the picks
  E(mk("lplants") - .1, "tagpop", 1); E(mk("lhumans") - .1, "tagpop", 2); E(mk("kwtransport") + 2.6, "tagpop", 3);
  E(LA("l103") - .1, "tagpop", 1); E(LA("l103") + .1, "tagpop", 2);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "softpop", 2); E(B("p102") + .1, "rimshot"); E(B("p103") + .1, "hmm");
  // ---- v2 (the Socratic rewrite): a "hmm" after each wrong or lazy guess, a bell-ting near the end of each aha line; a soft tagpop as each
  //      new label chip pops (the KW shelf words get the "term" chime below instead)
  const GUESS = ["l102b", "z101b", "z103b", "z105b", "r103b", "r105b", "r105g", "s105b", "a101c"];
  const AHA = ["l102d", "l102f", "l102g", "z101c", "z101d", "z102b", "z102c", "z103c", "z104b", "z104d", "z105c", "z106b", "z106d", "z106e", "r104b", "r104d",
    "r105c", "r105d", "r105f", "r105h", "r105j", "r105k", "s102b", "s103b", "s105d", "s105e", "s106", "n108b", "a101b", "a102b", "a102c", "a102d"];
  GUESS.forEach((id) => E(B(id) + .1, "hmm")); AHA.forEach((id) => E(B(id) - .2, "bellting"));
  ["ltravel", "lstand", "ltop", "lup", "lyou", "lfood", "zonly", "zwhy", "zalive", "zcut", "zstraw", "zblue", "zorange", "ztwo", "zsalts", "ztemb", "zwrist", "zsame",
   "zblood0", "zbt", "zwhere", "zmany", "rfeel", "rflows", "rhold", "rwho", "rpump", "rmap", "rstops", "rvisit", "rdrop", "rco2", "rlungs", "rwhat", "rbreathe", "roxy", "rpicks",
   "sdiff", "sjobs", "send", "spart", "ssame", "nwhose", "nours", "apump", "atemb", "atall", "awct", "aneither"].forEach((k, i) => E(mk(k) - .1, "tagpop", 1 + i % 3));
  // ---- ZOOM IN! (move 1): the body and the tree (BOTH, FOOD AND WATER, TO ALL PARTS: tagpops); ZOOM! (the dive: whooshbig); the twig cut
  //      across (WATER-CARRYING TUBES, FOOD-CARRYING TUBES; the trace round a bundle: a marker); Momo (softpop; WATER, FOOD); the wrist
  //      (BLOOD, MANY SUBSTANCES TOGETHER); the riders hop in one by one (tagpops), ALL IN THE BLOOD
  E(mk("zboth") - .1, "tagpop", 1); E(mk("zfood") - .1, "tagpop", 2); E(mk("zall") - .1, "tagpop", 3);
  E(mk("move") - .02, "whooshbig");
  E(mk("zwat") - .1, "tagpop", 1); E(mk("zfoodt") - .1, "tagpop", 2); E(mk("kwsep") + 2.55, "marker");
  E(B("z104") + .1, "softpop", 2); E(mk("zwater") - .1, "tagpop", 1); E(mk("zfood2") - .1, "tagpop", 2);
  E(mk("kwbv") - .25, "glow", 0); E(mk("zblood") - .1, "tagpop", 1); E(mk("ztogether") - .1, "tagpop", 2);
  E(mk("zdf") - .2, "tagpop", 1); E(mk("zwa") - .2, "tagpop", 2); E(mk("zox") - .2, "tagpop", 3); E(mk("zco") - .2, "tagpop", 1); E(B("z106") - .6, "tagpop", 2);
  // ---- the ride (move 2): the Flow Rush SHRINK in; SPLOOSH! (onto the drop: a splash); Basil (softpop; EVERYTHING RIDES TOGETHER); THUMP!
  //      (a heartbeat; THE HEART PUMPS), the beats under the surge; Pip (softpop; A PUSH WITH EVERY BEAT); WHOOSH! along the branches (TO
  //      EVERY PART, AND BACK TO THE HEART); Momo: a cheer hit; POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */
  E(mk("shrinkmove") + TRX.dur(TRS, "shrink") + .1, "splash"); E(B("r102") + .1, "softpop", 1); E(mk("rtogether") - .1, "tagpop", 1);
  E(A("r103") - 1.07, "heartbeat");   /* fix 12 Dec: the heartbeat in the gap before the line, where the spoken "Thump!" was */ E(mk("rpumps") - .1, "tagpop", 2); E(B("r103") + .2, "heartbeat");
  E(B("r104") + .1, "softpop", 2); E(mk("rbeat") - .1, "tagpop", 3);
  E(gapCut("r105b", "r105c") + .2, "whoosh");   /* v2: the branching shot moved to after Pip's guess */ E(mk("revery") - .1, "tagpop", 1); E(mk("rback") - .1, "tagpop", 2);
  E(B("r106") + .1, "cheerhit");
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound */
  // ---- side by side: the two sections (SIDE BY SIDE, A PLANT'S TUBES, YOUR BLOOD VESSELS); the two tubes (the traces: markers; WATER AND
  //      MINERAL SALTS, FOOD); the riders together (the trace: a marker; EVERYTHING TOGETHER); Basil (hmm); THE SAME JOB! (a rise)
  E(mk("sside") - .1, "tagpop", 1); E(mk("splant") - .1, "tagpop", 2); E(mk("sves") - .1, "tagpop", 3);
  E(mk("swater") - .15, "marker"); E(mk("swater") - .1, "tagpop", 1); E(mk("sfood") - .15, "marker"); E(mk("sfood") - .1, "tagpop", 2);
  E(mk("severy") - .1, "tagpop", 1); E(mk("sblood") - .15, "marker");
  E(B("s104") + .1, "hmm"); E(mk("sboth") - .1, "tagpop", 1); E(mk("sjob") - .1, "rise", 1); E(mk("sjob") - .05, "tagpop", 2);
  // ---- spot the mistake: Momo's easel (paper); the prompt; the ring; the strike and the green rewrite; Momo's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone", 2); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin", 0);
  // ---- the answer: the card 3 stamp; THE HEART: PUMP (a heartbeat), THE PLANT: NO PUMP; the tembusu (the trace: a marker; WATER-CARRYING
  //      TUBES, UP TO THE TOP LEAVES: a rise; NO HEART AT ALL); the coin; Pip (hmm)
  E(mk("a3") + .2, "stamp"); E(mk("aheart") - .1, "tagpop", 1); E(mk("aheart") + .1, "heartbeat"); E(mk("aplant") - .1, "tagpop", 2); E(mk("anopump") - .1, "tagpop", 3);
  E(mk("aup") - .15, "marker"); E(mk("aup") - .1, "tagpop", 1); E(mk("atop") - .1, "rise", 0); E(mk("atop") - .05, "tagpop", 2); E(mk("anoheart") - .1, "tagpop", 3);
  E(mk("coin") - .05, "coin", 1); E(B("a105") + .1, "hmm");
  // ---- the payoff: THUMP-THUMP! (Pip hears his own heart: a heartbeat, twice; a ta-daa); NO PUMP! (tagpop); a cheer hit after Pip's line
  E(mk("yta") + .3, "heartbeat"); E(mk("yta") + .8, "heartbeat"); E(mk("ynopump") - .1, "tagpop", 1); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 2; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
