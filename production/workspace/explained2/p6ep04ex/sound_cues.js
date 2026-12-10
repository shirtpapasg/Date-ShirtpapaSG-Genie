// sound_cues.js: P6 EP4 Explained "Starch and the Iodine Test: Blue-Black, Light" (10 Dec 2026), built on P6 EP3's (the same beds; the events re-cued for this episode; every cue whose song.js sound takes a value passes one). Earlier: P6 EP3 Explained "Photosynthesis: Chlorophyll, Tiny Openings" (10 Dec 2026), built on P5 EP21's (the same beds; the events re-cued for this episode; every cue whose song.js sound takes a value passes one). Earlier: P5 EP21 Explained "Systems Working Together: Heart Rate, Breathing Rate" (3 Dec 2026), built on P5 EP20's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP20 Explained "Transport in Plants and Humans: Separate Tubes, a Pump" (3 Dec 2026), built on P5 EP19's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP19 Explained "The Circulatory System: Heart, Blood Vessels, Blood" (3 Dec 2026), built on P5 EP18's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP18 Explained "Plants, Fish and Humans: Tiny Openings, Gills, Lungs" (3 Dec 2026), built on P5 EP17's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP17 Explained "Inhaled and Exhaled Air: Limewater, Carbon Dioxide" (3 Dec 2026), built on P5 EP16's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP16 Explained "Respiratory System: Nose, Windpipe, Lungs, Nitrogen" (3 Dec 2026), built on P5 EP15's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP15 Explained "Plant Transport: Food-Carrying Tubes" (3 Dec 2026), built on P5 EP14's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP14 Explained "Plant Transport: Water-Carrying Tubes, Roots", built on P5 EP13's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP13 Explained "Water for Life: Conserve Water, Water Pollution". Earlier: P5 EP12 Explained "The Water Cycle: Evaporation, Condensation, Clouds, Rain". Earlier: P5 EP11 Explained "Evaporation: Temperature, Surface Area, Wind". Earlier: P5 EP10 Explained "Condensation: Where Do the Drops on a Cold Can Come From?" (3 Dec 2026), built on P5 EP9's. Earlier: P5 EP9 Explained "Melting, Freezing, Boiling" (3 Dec 2026), built on P5 EP8's. Earlier: P5 EP8 Explained "A New Plant Moves In" (3 Dec 2026), built on P5 EP7's. Earlier: P5 EP7 Explained "Flowering Plants: What Comes First?" (3 Dec 2026), built on P5 EP6's. Earlier: P5 EP6 Explained "Germination" (1 Dec 2026), built on P5 EP5's. Earlier: P5 EP5 Explained "Seed Dispersal" (1 Dec 2026), built on P5 EP4's (the same beds; the events re-cued). Earlier: P5 EP4 Explained "Fertilisation in Plants" (1 Dec 2026), built on P5 EP3's (the same beds; the events re-cued). Earlier: P5 EP3 Explained "Flower Parts and Pollination" (1 Dec 2026), built on P5 EP1's (the same beds; the events re-cued). Earlier: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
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
  // ---- the cold open: CLIP! (the paper strip clipped on: a click and a snap at the first frame), Pip (softpop), Momo (softpop), Basil (hmm), Momo (softpop); Heart arrives (a soft pop)
  E(.02, "click"); E(.12, "snap"); E(B("o001") + .1, "softpop", 2); E(B("o002") + .1, "softpop", 1); E(B("o003") + .1, "hmm"); E(B("o004") + .1, "softpop", 2); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the dark cupboard (the clock: ticks; IN THE DARK, NO STARCH: tagpops); the paper clipped on (click; BLACK PAPER), the lamp on (click; LIGHT ALL DAY); the dropper (plips); the cards light; the lock-in; the picks
  E(mk("ldark") - .1, "tagpop", 1); for (let i = 0; i < 4; i++) E(LA("l102") + .5 + .9 * i, "tick", 1); E(mk("lno") - .1, "tagpop", 2);
  E(mk("lpaper") - .1, "click"); E(mk("lpaper") + .2, "tagpop", 1); E(mk("llight") - .2, "click"); E(mk("lday") - .1, "tagpop", 2);
  for (let i = 0; i < 2; i++) E(LA("l104") + .4 + 1.8 * i + 1.4 * .6, "plip", i);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "hmm"); E(B("p102") + .1, "softpop", 2); E(B("p103") + .1, "rimshot");
  // ---- ZOOM IN! (move 1): ZOOM! (the dive: whooshbig); the sugar chips (hops), SUGAR -> STARCH (a glow; tagpop); the tubers (two red traces: markers;
  //      STEM, ROOT: tagpops); Pip (hmm); the stall (A ROOT, FULL OF STARCH); Basil (softpop); the bottle (plips; IODINE SOLUTION, BROWN); DRIP! (plip),
  //      the slice turning blue-black (a sparkle; BLUE-BLACK)
  E(mk("move") - .02, "whooshbig"); [0, 1, 2].forEach((i) => E(mk("kwsugar") + .1 + .3 * i, "hop", i)); E(mk("zstarch") - .1, "glow", 0); E(mk("zstarch") + .3, "tagpop", 1);
  E(mk("zstore") - .1, "tagpop", 2); E(mk("zstems") - .05, "marker"); E(mk("zstems") + .1, "tagpop", 1); E(mk("zroots") - .05, "marker"); E(mk("zroots") + .1, "tagpop", 2); E(B("z104") + .1, "hmm");
  E(mk("zroot") - .1, "tagpop", 1); E(mk("zfull") - .1, "tagpop", 3); E(B("z106") + .1, "softpop", 1);
  E(mk("ziodine") - .1, "tagpop", 1); E(mk("zbrown") - .1, "tagpop", 2); for (let i = 0; i < 2; i++) E(mk("ztest") - .2 + 1.9 * i + 1.5 * .6, "plip", i);
  E(LA("z108") + .1 + .62, "plip", 2); E(mk("zbb") - .45, "sparkle"); E(mk("zbb") + .2, "tagpop", 3);
  // ---- the ride (move 2): the Flow Rush SHRINK in; WHOOSH! (into the leaf); Momo (softpop); the bright side (LIGHT, SUGAR, STARCH STORED: tagpops;
  //      the sugar chips: hops); the dark side (NO LIGHT, NO SUGAR, NO STARCH: tagpops); Basil (hmm); Pip waves (cheer hit); POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */
  E(mk("shrinkmove") + TRX.dur(TRS, "shrink") + .1, "whoosh"); E(B("r102") + .1, "softpop", 1);
  E(mk("rlight") - .1, "tagpop", 1); E(mk("rsugar") - .1, "tagpop", 2); [0, 1, 2].forEach((i) => E(mk("rsugar") + .1 + .35 * i, "hop", i)); E(mk("rstarch") - .1, "tagpop", 3);
  E(mk("rnolight") - .1, "tagpop", 1); E(mk("rnosugar") - .1, "tagpop", 2); E(mk("rnostarch") - .1, "tagpop", 3); E(B("r105") + .1, "hmm"); E(B("r106") + .1, "cheerhit");
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound */
  // ---- side by side: LAMP NEAR, LAMP FAR (tagpops); BLOOP-BLOOP! (bloops); LOTS OF BUBBLES; the far distance (a marker); FEWER BUBBLES, SLOWER; MORE CARBON DIOXIDE, MORE BUBBLES (bubbles); Momo (cheer hit)
  E(mk("sside") - .1, "tagpop", 1); E(mk("snear") - .1, "tagpop", 2); E(mk("sfar") - .1, "tagpop", 3);
  [0, 1, 2].forEach((i) => E(LA("s102") + .3 + .35 * i, "bloop", i)); E(mk("snear2") - .1, "tagpop", 1); E(mk("slots") - .1, "tagpop", 2);
  E(mk("sfar2") - .05, "marker"); E(mk("sfar2") - .1, "tagpop", 1); E(mk("sfewer") - .1, "tagpop", 2); E(mk("sslower") - .1, "tagpop", 3);
  E(mk("smore") - .1, "tagpop", 1); E(mk("smore") + .2, "bubble", 0); E(mk("smoreb") - .1, "tagpop", 2); E(B("s105") + .1, "cheerhit");
  // ---- spot the mistake: Basil's easel (paper); the prompt; the ring; the strike and the green rewrite; Basil's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone", 2); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin", 0);
  // ---- the answer: the card 3 stamp; the ends traced (a marker; GOT LIGHT, MADE STARCH, BLUE-BLACK); the middle traced (a marker; COVERED, NO STARCH, BROWN); PROOF! (a cheer hit); the coin; Pip (softpop)
  E(mk("a3") + .2, "stamp"); E(mk("alight") - .1, "tagpop", 1); E(mk("astarch") - .1, "tagpop", 2); E(mk("abb") - .1, "marker"); E(mk("abb") - .1, "tagpop", 3);
  E(mk("acov") - .1, "marker"); E(mk("acov") - .1, "tagpop", 1); E(mk("anostarch") - .1, "tagpop", 2); E(mk("abrown") - .1, "tagpop", 3);
  E(mk("aproof") - .1, "cheerhit"); E(mk("aonly") - .1, "tagpop", 1); E(mk("coin") - .05, "coin", 1); E(B("a106") + .1, "softpop", 2);
  // ---- the payoff: CLIP! (the paper strip off: a click and a snap); the pot turned (turn); a sparkle as the leaf meets the sun; LEAVES NEED LIGHT (tagpop); a cheer hit after Pip's line
  E(mk("yta") + .3, "click"); E(mk("yta") + .38, "snap"); E(mk("yta") + .9, "turn"); E(mk("yta") + 1.3, "sparkle"); E(mk("ylight") - .1, "tagpop", 1); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 2; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
