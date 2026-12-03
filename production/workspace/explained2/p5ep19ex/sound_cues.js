// sound_cues.js: P5 EP19 Explained "The Circulatory System: Heart, Blood Vessels, Blood" (3 Dec 2026), built on P5 EP18's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP18 Explained "Plants, Fish and Humans: Tiny Openings, Gills, Lungs" (3 Dec 2026), built on P5 EP17's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP17 Explained "Inhaled and Exhaled Air: Limewater, Carbon Dioxide" (3 Dec 2026), built on P5 EP16's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP16 Explained "Respiratory System: Nose, Windpipe, Lungs, Nitrogen" (3 Dec 2026), built on P5 EP15's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP15 Explained "Plant Transport: Food-Carrying Tubes" (3 Dec 2026), built on P5 EP14's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP14 Explained "Plant Transport: Water-Carrying Tubes, Roots", built on P5 EP13's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP13 Explained "Water for Life: Conserve Water, Water Pollution". Earlier: P5 EP12 Explained "The Water Cycle: Evaporation, Condensation, Clouds, Rain". Earlier: P5 EP11 Explained "Evaporation: Temperature, Surface Area, Wind". Earlier: P5 EP10 Explained "Condensation: Where Do the Drops on a Cold Can Come From?" (3 Dec 2026), built on P5 EP9's. Earlier: P5 EP9 Explained "Melting, Freezing, Boiling" (3 Dec 2026), built on P5 EP8's. Earlier: P5 EP8 Explained "A New Plant Moves In" (3 Dec 2026), built on P5 EP7's. Earlier: P5 EP7 Explained "Flowering Plants: What Comes First?" (3 Dec 2026), built on P5 EP6's. Earlier: P5 EP6 Explained "Germination" (1 Dec 2026), built on P5 EP5's. Earlier: P5 EP5 Explained "Seed Dispersal" (1 Dec 2026), built on P5 EP4's (the same beds; the events re-cued). Earlier: P5 EP4 Explained "Fertilisation in Plants" (1 Dec 2026), built on P5 EP3's (the same beds; the events re-cued). Earlier: P5 EP3 Explained "Flower Parts and Pollination" (1 Dec 2026), built on P5 EP1's (the same beds; the events re-cued). Earlier: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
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
  // ---- the cold open: HUFF! (Basil's huge deep breath: breathe), a rimshot after "Obviously.", Pip (softpop), Momo (softpop), Pip (hmm); Heart arrives (a soft pop)
  E(.25, "breathe"); E(B("o001") + .1, "rimshot"); E(B("o002") + .1, "softpop", 1); E(B("o003") + .1, "softpop", 2); E(B("o004") + .1, "hmm"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the body outline (A DROP OF BLOOD, CARRIES WHAT?: tagpops); the cards light; the lock-in; the picks
  E(gapCut("l101", "l102") + .3, "tagpop", 1); E(mk("lcarry") - .1, "tagpop", 2); E(mk("lpart") - .1, "tagpop", 3);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "softpop", 2); E(B("p102") + .1, "rimshot"); E(B("p103") + .1, "hmm");
  // ---- ZOOM IN! (move 1): the body outline (the red trace round the heart: a marker; HEART, BLOOD: tagpops); ZOOM! (the dive: whooshbig);
  //      the heart (THUMP-THUMP!: a heartbeat; IN THE CHEST, A STRONG MUSCLE); Pip (softpop; FIST-SIZED?); the blood vessels (the traces:
  //      markers; BLOOD VESSELS, TUBES, TO EVERY PART); the cut-away (BLOOD, FLOWS INSIDE)
  E(mk("zheart") - .15, "marker"); E(mk("zheart") - .1, "tagpop", 1); E(mk("zblood") - .1, "tagpop", 2);
  E(mk("move") - .02, "whooshbig");
  E(LA("z103") - .15, "marker"); E(LA("z103") - .1, "tagpop", 1); E(mk("zchest") - .1, "tagpop", 2); E(mk("zmuscle") - .3, "heartbeat"); E(mk("zmuscle") - .1, "tagpop", 3);
  E(B("z104") + .1, "softpop", 2); E(mk("zfist") - .1, "tagpop", 1);
  E(mk("znext") - .1, "tagpop", 1); E(mk("ztubes") - .1, "tagpop", 2); E(mk("zevery") - .15, "marker"); E(mk("zevery") - .1, "tagpop", 3);
  E(LA("z106") - .15, "marker"); E(LA("z106") - .1, "tagpop", 1); E(mk("zflows") - .1, "tagpop", 2);
  // ---- the ride (move 2): the Flow Rush SHRINK in; SPLOOSH! (onto the drop: a splash); A BLOOD VESSEL; Basil (softpop); at the lungs
  //      (AT THE LUNGS; OXYGEN IN: a rise; CARBON DIOXIDE OUT: a rise); into the heart (LUNGS -> HEART; THUMP-THUMP!: a heartbeat); WHOOSH!
  //      out to the body (HEART -> BODY, TO THE REST OF THE BODY); the leg muscle (A LEG MUSCLE; the riders hop off: a rise; Momo: a cheer
  //      hit); WHEEE! back, darker (BODY -> HEART -> LUNGS, DARKER RED); Pip (softpop); POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */
  E(mk("shrinkmove") + TRX.dur(TRS, "shrink") + .1, "splash"); E(mk("rriver") - .1, "tagpop", 1); E(B("r102") + .1, "softpop", 1);
  E(mk("rlungs") - .1, "tagpop", 2); E(mk("roxy") - .1, "tagpop", 1); E(mk("roxy") + .1, "rise", 1); E(mk("rco2") - .1, "tagpop", 2); E(mk("rco2") + .1, "rise", 2);
  E(mk("rflows") - .1, "tagpop", 3); E(LA("r104") + .4, "heartbeat");
  E(LA("r105") + .1, "whoosh"); E(mk("rpumps") - .1, "tagpop", 1); E(mk("rrest") - .1, "tagpop", 2);
  E(mk("rleg") - .1, "tagpop", 3); E(B("r106") - .1, "rise", 0); E(B("r106") + .1, "cheerhit");
  E(LA("r107") + .1, "whoosh"); E(mk("rback") - .1, "tagpop", 1); E(LA("r107") - .1, "tagpop", 2); E(B("r108") + .1, "softpop", 2);
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound */
  // ---- side by side: the two vessels (SIDE BY SIDE, FROM THE LUNGS, FROM THE BODY); the two loads (MORE OXYGEN, MORE CARBON DIOXIDE: rises);
  //      the two drops (BOTH GASES, DIFFERENT AMOUNTS; the traces: markers; BOTH RED!); Basil (SAME BLOOD, A DIFFERENT LOAD; hmm)
  E(mk("sside") - .1, "tagpop", 1); E(mk("slungs") - .1, "tagpop", 2); E(mk("sbody") - .1, "tagpop", 3);
  E(mk("smoreo") - .1, "rise", 1); E(mk("smoreo") - .05, "tagpop", 1); E(mk("smorec") - .1, "rise", 2); E(mk("smorec") - .05, "tagpop", 2);
  E(mk("sboth") - .1, "tagpop", 1); E(mk("samounts") - .1, "tagpop", 2); E(mk("sred") - .15, "marker"); E(mk("sred") - .1, "tagpop", 3);
  E(mk("sload") - .1, "tagpop", 1); E(B("s104") + .1, "hmm");
  // ---- spot the mistake: Pip's easel (paper); the prompt; the ring; the strike and the green rewrite; Pip's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone", 2); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin", 0);
  // ---- the answer: the card 1 stamp; the delivery (the riders hop off: a rise; CARRIED AWAY); AIR, a mix of gases (ONE GAS FROM THE AIR: a
  //      rise; NOT THE AIR ITSELF); the coin; Momo (softpop)
  E(mk("a1") + .2, "stamp"); E(gapCut("a101", "a102") + .1, "tagpop", 1); E(LA("a102") + .1, "rise", 0); E(mk("aaway") - .1, "tagpop", 2);
  E(mk("agas") - .1, "rise", 1); E(mk("agas") - .05, "tagpop", 1); E(mk("anotair") - .1, "tagpop", 2);
  E(mk("coin") - .05, "coin", 1); E(B("a104") + .1, "softpop", 1);
  // ---- the payoff: GLUG! (Basil drinks his water: a glug, a ta-daa); a cheer hit after Basil's line
  E(mk("yta") + .3, "glug", 0); E(mk("yta") + .9, "tadaa"); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 4; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
