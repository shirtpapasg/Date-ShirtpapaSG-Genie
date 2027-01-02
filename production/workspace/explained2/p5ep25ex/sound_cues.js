// sound_cues.js: P5 EP25 Explained "Batteries in Series: Terminals, Brightness" (10 Dec 2026), built on P5 EP24's (the same beds; the events re-cued). Earlier: P5 EP24 Explained "Circuit Diagrams: Circuit Symbols, Open Switch" (10 Dec 2026), built on P5 EP21's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP21 Explained "Systems Working Together: Heart Rate, Breathing Rate" (3 Dec 2026), built on P5 EP20's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP20 Explained "Transport in Plants and Humans: Separate Tubes, a Pump" (3 Dec 2026), built on P5 EP19's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP19 Explained "The Circulatory System: Heart, Blood Vessels, Blood" (3 Dec 2026), built on P5 EP18's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP18 Explained "Plants, Fish and Humans: Tiny Openings, Gills, Lungs" (3 Dec 2026), built on P5 EP17's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP17 Explained "Inhaled and Exhaled Air: Limewater, Carbon Dioxide" (3 Dec 2026), built on P5 EP16's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP16 Explained "Respiratory System: Nose, Windpipe, Lungs, Nitrogen" (3 Dec 2026), built on P5 EP15's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP15 Explained "Plant Transport: Food-Carrying Tubes" (3 Dec 2026), built on P5 EP14's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP14 Explained "Plant Transport: Water-Carrying Tubes, Roots", built on P5 EP13's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP13 Explained "Water for Life: Conserve Water, Water Pollution". Earlier: P5 EP12 Explained "The Water Cycle: Evaporation, Condensation, Clouds, Rain". Earlier: P5 EP11 Explained "Evaporation: Temperature, Surface Area, Wind". Earlier: P5 EP10 Explained "Condensation: Where Do the Drops on a Cold Can Come From?" (3 Dec 2026), built on P5 EP9's. Earlier: P5 EP9 Explained "Melting, Freezing, Boiling" (3 Dec 2026), built on P5 EP8's. Earlier: P5 EP8 Explained "A New Plant Moves In" (3 Dec 2026), built on P5 EP7's. Earlier: P5 EP7 Explained "Flowering Plants: What Comes First?" (3 Dec 2026), built on P5 EP6's. Earlier: P5 EP6 Explained "Germination" (1 Dec 2026), built on P5 EP5's. Earlier: P5 EP5 Explained "Seed Dispersal" (1 Dec 2026), built on P5 EP4's (the same beds; the events re-cued). Earlier: P5 EP4 Explained "Fertilisation in Plants" (1 Dec 2026), built on P5 EP3's (the same beds; the events re-cued). Earlier: P5 EP3 Explained "Flower Parts and Pollination" (1 Dec 2026), built on P5 EP1's (the same beds; the events re-cued). Earlier: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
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
  // ---- the cold open: CLICK! (the battery out), CLICK! (the wire in), Momo (softpop), Pip (softpop), Basil (hmm), a rimshot after Pip's "are you sure?"; Heart arrives (a soft pop)
  E(.0, "click"); E(mk("owire") + .65, "click"); E(B("o001") + .1, "softpop", 2); E(B("o002") + .1, "softpop", 1); E(B("o003") + .1, "hmm"); E(B("o004") + .1, "rimshot"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the torch (TWO BATTERIES, JOINED IN A LINE, ONE TAKEN OUT: tagpops), the wire (A WIRE IN ITS PLACE; the trace: a marker), THE BULB? (tagpop); the cards light; the lock-in; the picks
  E(mk("lbat") - .1, "tagpop", 1); E(mk("lline") - .1, "tagpop", 2); E(mk("lout") - .1, "tagpop", 3); E(mk("lwire") - .1, "tagpop", 1); E(mk("lbulb") - .3, "marker"); E(mk("lbulb") - .1, "tagpop", 2);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "hmm"); E(B("p102") + .1, "softpop", 2); E(B("p103") + .1, "rimshot");
  // ---- ZOOM IN! (move 1): the battery row (the joins: markers; the trace; JOINED IN A LINE); ZOOM! (the dive: whooshbig); the bump (the ring: a
  //      marker; THE BUMP; + POSITIVE TERMINAL); the flat end (marker; THE FLAT END; − NEGATIVE TERMINAL); the train (the joins: markers; FLAT END
  //      TO BUMP; CHOO-CHOO!: a whistle-like zip); the fair test (FAIR TEST, CHANGE, KEEP THE SAME); the graph (three pops; GLOW!); Pip (softpop);
  //      the line traced (a rise; MORE BATTERIES: BRIGHTER)
  E(mk("zjoined") - .1, "marker"); E(mk("zline") - .2, "marker"); E(mk("zline") - .1, "tagpop", 1);
  E(mk("move") - .02, "whooshbig");
  E(mk("zbump") - .1, "marker"); E(mk("zbump") - .1, "tagpop", 1); E(mk("kwpos") + 2.3, "tagpop", 2);
  E(mk("zflat") - .1, "marker"); E(mk("zflat") - .1, "tagpop", 2); E(mk("kwneg") + 2.3, "tagpop", 3);
  E(mk("ztouch") - .1, "marker"); E(mk("ztouch") + .25, "marker"); E(mk("ztouch") - .1, "tagpop", 1); E(mk("ztrain") - .05, "zip");
  E(mk("zfair") - .1, "tagpop", 1); E(mk("zchange") - .1, "tagpop", 2); E(mk("znum") - .1, "marker"); E(mk("zkeep") - .1, "marker"); E(mk("zkeep") - .1, "tagpop", 3);
  E(mk("zs2") - .1, "tagpop", 1); E(mk("zs5") - .1, "tagpop", 2); E(mk("zs8") - .1, "tagpop", 3); E(mk("zs8") + .1, "glow", 0);
  E(B("z108") + .1, "softpop", 2);
  E(mk("zgreat") - .3, "rise", 1); E(mk("zbrighter") - .1, "tagpop", 1);
  // ---- the ride (move 2): the Spark Zap SHRINK in; WHOOSH! (the dash ride); Momo (softpop); ELECTRICITY FLOWS (tagpop), GLOW! (a glow); ALL THE
  //      WAY ROUND (tagpop); a battery drops in twice (CLICK!s); MORE ELECTRIC CURRENT (tagpop), GLOW!; Basil (hmm); Pip: a cheer hit; POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */
  E(mk("shrinkmove") + TRX.dur(TRS, "shrink") + .1, "whoosh"); E(B("r102") + .1, "softpop", 1);
  E(mk("rflow") - .1, "tagpop", 1); E(mk("rbulb") + .1, "glow", 0); E(mk("rback") - .1, "tagpop", 2);
  E(mk("rmore") - .1, "click"); E(mk("rcur") - .1, "click"); E(mk("rcur") - .1, "tagpop", 3); E(mk("rglow") - .05, "glow", 0);
  E(B("r105") + .1, "hmm"); E(B("r106") + .1, "cheerhit");
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound */
  // ---- side by side: TORCH, TV REMOTE (tagpops); END TO END, the join ringed (marker), BUMP TO FLAT; SIDE BY SIDE, the strip (a glow; marker),
  //      METAL STRIP, BUMP TO FLAT; Momo (cheer hit; STILL IN SERIES); the table: REPEAT THE TEST, three rows (pentaps), the AVERAGE row (a rise)
  E(mk("storch") - .1, "tagpop", 1); E(mk("sremote") - .1, "tagpop", 2);
  E(mk("send") - .1, "tagpop", 1); E(mk("sbump") - .1, "marker"); E(mk("sbump") - .1, "tagpop", 2);
  E(mk("sside2") - .1, "tagpop", 1); E(mk("sstrip") - .1, "glow", 0); E(mk("sstrip") - .1, "marker"); E(mk("sstrip") - .1, "tagpop", 2); E(mk("sbump2") - .1, "tagpop", 3);
  E(B("s104") + .1, "cheerhit"); E(B("s104") - .3, "tagpop", 1);
  E(mk("srepeat") - .1, "tagpop", 2); [0, 1, 2].forEach((i) => E(mk("srepeat") - .1 + i * .45, "pentap")); E(mk("kwavg") - .1, "rise", 1);
  // ---- spot the mistake: Pip's easel (paper); the prompt; the ring; the strike and the green rewrite (SCRIBBLE!); AS DIM AS ONE BATTERY; Pip's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("ndim") - .1, "tagpop", 1); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.0, "pentap"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone", 2); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin", 0);
  // ---- the answer: the card 3 stamp; the two torches (FEWER BATTERIES, LESS ELECTRIC CURRENT; the dim bulb ringed: a marker); the diagram (the
  //      loop traced: a marker; CLOSED, IT STILL LIGHTS, LESS BRIGHTLY); the coin; Basil (a cheer hit after "Got it.")
  E(mk("a3") + .2, "stamp"); E(mk("afewer") - .1, "tagpop", 1); E(mk("aless") - .1, "tagpop", 2); E(mk("adim2") - .05, "marker");
  E(mk("aclosed") - .2, "marker"); E(mk("aclosed") - .1, "tagpop", 1); E(mk("alights") - .1, "glow", 0); E(mk("alights") - .1, "tagpop", 2); E(B("a103") - .6, "tagpop", 3);
  E(mk("coin") - .05, "coin", 1); E(B("a105") + .1, "cheerhit");
  // ---- SAFE HANDS: the badge (a soft pop), the tick (a softpop), the socket cross (a soft buzz: bzzt), the water cross (a plip and a bzzt); Momo: the wire across the ends crossed (bzzt), the chip
  E(S.safe.t0 + .1, "softpop", 1); E(mk("fbat") - .2, "softpop", 2); E(mk("fsock") - .2, "bzzt"); E(mk("fwater") - .25, "plip", 0); E(mk("fwater") - .1, "bzzt"); E(mk("fends") - .1, "bzzt"); E(mk("fends") - .1, "tagpop", 1);
  // ---- the payoff: the wire out (a pop), CLICK! (the battery back in), GLOW! (the torch shines); TWO IN SERIES: BRIGHT! (tagpop); a cheer hit after Momo's line
  E(mk("yta") + .25, "softpop", 1); E(mk("yta") + 1.2, "click"); E(mk("yta") + 1.35, "glow", 0); E(mk("ytwo") - .1, "tagpop", 1); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 3; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
