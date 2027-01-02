// sound_cues.js: P5 EP21 Explained "Systems Working Together: Heart Rate, Breathing Rate" (3 Dec 2026), built on P5 EP20's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP20 Explained "Transport in Plants and Humans: Separate Tubes, a Pump" (3 Dec 2026), built on P5 EP19's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP19 Explained "The Circulatory System: Heart, Blood Vessels, Blood" (3 Dec 2026), built on P5 EP18's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP18 Explained "Plants, Fish and Humans: Tiny Openings, Gills, Lungs" (3 Dec 2026), built on P5 EP17's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP17 Explained "Inhaled and Exhaled Air: Limewater, Carbon Dioxide" (3 Dec 2026), built on P5 EP16's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP16 Explained "Respiratory System: Nose, Windpipe, Lungs, Nitrogen" (3 Dec 2026), built on P5 EP15's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP15 Explained "Plant Transport: Food-Carrying Tubes" (3 Dec 2026), built on P5 EP14's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP14 Explained "Plant Transport: Water-Carrying Tubes, Roots", built on P5 EP13's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP13 Explained "Water for Life: Conserve Water, Water Pollution". Earlier: P5 EP12 Explained "The Water Cycle: Evaporation, Condensation, Clouds, Rain". Earlier: P5 EP11 Explained "Evaporation: Temperature, Surface Area, Wind". Earlier: P5 EP10 Explained "Condensation: Where Do the Drops on a Cold Can Come From?" (3 Dec 2026), built on P5 EP9's. Earlier: P5 EP9 Explained "Melting, Freezing, Boiling" (3 Dec 2026), built on P5 EP8's. Earlier: P5 EP8 Explained "A New Plant Moves In" (3 Dec 2026), built on P5 EP7's. Earlier: P5 EP7 Explained "Flowering Plants: What Comes First?" (3 Dec 2026), built on P5 EP6's. Earlier: P5 EP6 Explained "Germination" (1 Dec 2026), built on P5 EP5's. Earlier: P5 EP5 Explained "Seed Dispersal" (1 Dec 2026), built on P5 EP4's (the same beds; the events re-cued). Earlier: P5 EP4 Explained "Fertilisation in Plants" (1 Dec 2026), built on P5 EP3's (the same beds; the events re-cued). Earlier: P5 EP3 Explained "Flower Parts and Pollination" (1 Dec 2026), built on P5 EP1's (the same beds; the events re-cued). Earlier: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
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
  // ---- the cold open: THUMP... THUMP... (Momo's slow pulse: two soft heartbeats), Momo (softpop), Pip (softpop), a rimshot after Basil's "Up THAT hill?", Pip (hmm); Heart arrives (a soft pop)
  E(.25, "heartbeat"); E(2.65, "heartbeat"); E(B("o001") + .1, "softpop", 2); E(B("o002") + .1, "softpop", 1); E(B("o003") + .1, "rimshot"); E(B("o004") + .1, "hmm"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the walker (FLAT GROUND, STEEP HILL: tagpops); HEART RATE? (tagpop); the cards light; the lock-in; the picks
  E(mk("lflat") - .1, "tagpop", 1); E(mk("lsteep") - .1, "tagpop", 2); E(LA("l103") + .3, "tagpop", 3);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "hmm"); E(B("p102") + .1, "softpop", 2); E(B("p103") + .1, "rimshot");
  // ---- ZOOM IN! (move 1): the wrist (HEART RATE, BEATS A MINUTE: tagpops; a heartbeat under the fingers); the chest (BREATHS A MINUTE; a breath);
  //      ZOOM! (the dive: whooshbig); the bars rise (a rise each) and their traces (markers); SITTING STILL, MARCHING, JUMPING (tagpops); Pip
  //      (softpop); the trend lines (markers), MORE VIGOROUS: HIGHER
  E(S.zoom.t0 + .2, "tagpop", 1); E(S.zoom.t0 + .6, "heartbeat"); E(mk("zbeats") - .1, "tagpop", 2);
  E(LA("z112") + .3, "breathe"); E(LA("z112b") + .2, "breathe"); E(LA("z111c") + .4, "tagpop", 1); E(mk("zbreaths") - .1, "tagpop", 3);
  E(mk("move") - .02, "whooshbig");
  [["zsit", "z75", "z20"], ["zmarch", "z105", "z30"], ["zjump", "z140", "z45"]].forEach(([a, h, b], i) => { E(mk(a) - .1, "tagpop", i + 1); E(mk(a) - .05, "rise", i); E(mk(h) - .1, "marker"); E(mk(b) - .1, "marker"); });
  E(B("z107") + .1, "softpop", 2); E(mk("zhr") - .15, "marker"); E(mk("zbr") - .15, "marker"); E(mk("kwvig") + 2.4, "tagpop", 1);
  // ---- the ride (move 2): the Flow Rush SHRINK in; WHOOSH! (the rush); Momo (softpop); the muscle (NEEDS MORE, OXYGEN, DIGESTED FOOD: tagpops;
  //      a glow); PUFF-PUFF! (two breaths; OXYGEN IN, CARBON DIOXIDE OUT, BREATHE FASTER); THUMP-THUMP! (heartbeats; PUMPS FASTER), ZOOM!
  //      (whoosh; MORE QUICKLY); the riders hop off and on (hops); Basil (hmm); Pip: a cheer hit; POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */
  E(mk("shrinkmove") + TRX.dur(TRS, "shrink") + .1, "whoosh"); E(B("r102") + .1, "softpop", 1);
  E(gapCut("r111e", "r112") + .1, "glow", 0); E(LA("r112c") + .3, "tagpop", 1); E(LA("r112c") + .55, "tagpop", 2); E(LA("r112c") + .8, "tagpop", 3);
  E(gapCut("r113b", "r113c") + .3, "breathe"); E(gapCut("r113b", "r113c") + 1.2, "breathe"); E(mk("rbreathe") - .1, "tagpop", 1); E(mk("rin") - .1, "tagpop", 2); E(mk("rout") - .1, "tagpop", 3);
  E(gapCut("r114b", "r114c") + .25, "heartbeat"); E(gapCut("r114b", "r114c") + .6, "heartbeat"); E(mk("rheart") - .1, "tagpop", 1); E(mk("rdel") - .2, "whoosh"); E(mk("rquick") - .1, "tagpop", 2);
  { const h0 = gapCut("r114e", "r106"); E(h0 + .4, "hop", 0); E(h0 + .9, "hop", 1); E(h0 + 1.6, "hop", 2); } E(B("r106") + .1, "hmm");
  E(B("r107") + .1, "cheerhit");
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound */
  // ---- side by side: the team (SIDE BY SIDE, WORKING AS A TEAM); the digestive system (the trace: a marker; DIGESTED FOOD, INTO THE BLOOD); the
  //      respiratory system (the trace; OXYGEN IN, CARBON DIOXIDE OUT); the circulatory system (the trace; TO AND FROM EVERY PART; all glow: a
  //      rise); Momo (cheer hit); SKELETAL and MUSCULAR join (tagpops; HELP YOU MOVE)
  E(mk("sside") - .1, "tagpop", 1); E(LA("s110") + 2.1, "tagpop", 2);
  E(mk("kwdig") + .15, "marker"); E(mk("kwdig") + 2.5, "tagpop", 3); E(mk("sdf") - .1, "tagpop", 1); E(mk("sblood") - .1, "tagpop", 2);
  E(mk("kwresp") + .15, "marker"); E(mk("kwresp") + 2.5, "tagpop", 3); E(mk("sox") - .1, "tagpop", 1); E(mk("sco") - .1, "tagpop", 2);
  E(mk("kwcirc") + .15, "marker"); E(mk("kwcirc") + 2.5, "tagpop", 3); E(mk("severy") - .1, "tagpop", 1); E(LA("s114c") + .6, "rise", 1);
  E(B("s105") + .1, "cheerhit"); E(Math.max(gapCut("s105", "s115") + .2, mk("sskel") - .15), "tagpop", 2); E(mk("smove") - .1, "tagpop", 3);
  // ---- v2 (the Socratic rewrite): a "hmm" after each wrong guess, a bell-ting near the end of each aha line, a soft tagpop as each new
  //      close-up chip pops (the KW shelf words get the "term" chime instead)
  const GUESS = ["z110c", "z111b", "z112d", "z113b", "z114b", "r111b", "r112b", "r113b", "r114b", "s111b", "s112d", "s113b", "s114b", "a111"];
  const AHA = ["z110b", "z110d", "z111d", "z111e", "z112b", "z112f", "z114d", "z114e", "z114f", "r111d", "r111e", "r112e", "r113d", "r113e", "r113g", "r114d", "r114e",
    "s111d", "s111e", "s112f", "s112g", "s113d", "s113e", "s114d", "s115c", "n110", "a111c", "a111e", "a111f"];
  GUESS.forEach((id) => E(B(id) + .1, "hmm")); AHA.forEach((id) => E(B(id) - .2, "bellting"));
  ["zpush", "zpulse", "zhard", "zhowmany", "zrises", "zfalls", "zbig", "zsamehr", "zhardly", "zdouble", "rair", "rblood", "rnotair", "rless", "rmore", "rfill", "rslower", "rbeats",
   "sair", "sbroken", "slungs", "smakes", "scarried", "salone", "stog"].forEach((k, i) => E(mk(k) - .1, "tagpop", 1 + i % 3));
  // ---- spot the mistake: Basil's easel (paper); the prompt; the ring; the strike and the green rewrite; Basil's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone", 2); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin", 0);
  // ---- the answer: the card 2 stamp; FLAT GROUND, STEEP HILL (the trace round the fast heartbeat: a marker), MORE VIGOROUS, NEEDS MORE...; the
  //      climbing pupil (heartbeats; PUMPS FASTER, BLOOD DELIVERS MORE QUICKLY); the coin; Momo (a cheer hit after "Got it.")
  E(mk("a2") + .2, "stamp"); E(S.answer.t0 + .05, "tagpop", 1); E(mk("asteep") - .1, "tagpop", 2); E(mk("asteep") - .05, "marker"); E(LA("a110") + 1.0, "tagpop", 3); E(mk("avig") - .1, "tagpop", 3); E(mk("aneed") - .1, "tagpop", 1);
  E(gapCut("a111c", "a111d") + .2, "heartbeat"); E(mk("aheart") - .1, "tagpop", 2); E(mk("adel") - .1, "tagpop", 3);
  E(mk("coin") - .05, "coin", 1); E(B("a105") + .1, "cheerhit");
  // ---- the payoff: THUMP-THUMP-THUMP! (Momo's racing pulse: three quick heartbeats); HEART RATE: HIGHER (tagpop); a cheer hit after Momo's line
  E(mk("yta") + .2, "heartbeat"); E(mk("yta") + .6, "heartbeat"); E(mk("yta") + 1.0, "heartbeat"); E(mk("yhigher") - .1, "tagpop", 1); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 4; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
