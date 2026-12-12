// sound_cues.js: P6 EP2 Explained "The Sun: Primary Source, Directly, Indirectly | Does Your Breakfast Run on Sunshine?" (10 Dec 2026), built on P5 EP21's (the same beds; the events re-cued for this episode; every cue whose song.js sound takes a value passes one). Earlier: P5 EP21 Explained "Systems Working Together: Heart Rate, Breathing Rate" (3 Dec 2026), built on P5 EP20's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP20 Explained "Transport in Plants and Humans: Separate Tubes, a Pump" (3 Dec 2026), built on P5 EP19's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP19 Explained "The Circulatory System: Heart, Blood Vessels, Blood" (3 Dec 2026), built on P5 EP18's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP18 Explained "Plants, Fish and Humans: Tiny Openings, Gills, Lungs" (3 Dec 2026), built on P5 EP17's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP17 Explained "Inhaled and Exhaled Air: Limewater, Carbon Dioxide" (3 Dec 2026), built on P5 EP16's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP16 Explained "Respiratory System: Nose, Windpipe, Lungs, Nitrogen" (3 Dec 2026), built on P5 EP15's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP15 Explained "Plant Transport: Food-Carrying Tubes" (3 Dec 2026), built on P5 EP14's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP14 Explained "Plant Transport: Water-Carrying Tubes, Roots", built on P5 EP13's (the same beds; the events re-cued; every cue whose song.js sound takes a value passes one). Earlier: P5 EP13 Explained "Water for Life: Conserve Water, Water Pollution". Earlier: P5 EP12 Explained "The Water Cycle: Evaporation, Condensation, Clouds, Rain". Earlier: P5 EP11 Explained "Evaporation: Temperature, Surface Area, Wind". Earlier: P5 EP10 Explained "Condensation: Where Do the Drops on a Cold Can Come From?" (3 Dec 2026), built on P5 EP9's. Earlier: P5 EP9 Explained "Melting, Freezing, Boiling" (3 Dec 2026), built on P5 EP8's. Earlier: P5 EP8 Explained "A New Plant Moves In" (3 Dec 2026), built on P5 EP7's. Earlier: P5 EP7 Explained "Flowering Plants: What Comes First?" (3 Dec 2026), built on P5 EP6's. Earlier: P5 EP6 Explained "Germination" (1 Dec 2026), built on P5 EP5's. Earlier: P5 EP5 Explained "Seed Dispersal" (1 Dec 2026), built on P5 EP4's (the same beds; the events re-cued). Earlier: P5 EP4 Explained "Fertilisation in Plants" (1 Dec 2026), built on P5 EP3's (the same beds; the events re-cued). Earlier: P5 EP3 Explained "Flower Parts and Pollination" (1 Dec 2026), built on P5 EP1's (the same beds; the events re-cued). Earlier: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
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
  // ---- the cold open: SNAP! (the first frame), Momo (softpop), Basil (softpop), Pip (hmm), a rimshot after Basil's "hmm."; Heart arrives (a soft pop)
  E(.2, "snap"); E(B("o001") + .1, "softpop", 2); E(B("o002") + .1, "softpop", 1); E(B("o003") + .1, "hmm"); E(B("o004") + .1, "rimshot"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the plate (WHEAT, BREAD, HEN, EGG: tagpops); ENERGY? and the "?" (tagpops); the cards light; the lock-in; the picks
  E(mk("lwheat") - .1, "tagpop", 1); E(mk("lbread") - .1, "tagpop", 2); E(mk("lhen") - .1, "tagpop", 3); E(mk("lenergy") - .1, "tagpop", 1); E(mk("lsun") - .1, "tagpop", 2);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "softpop", 2); E(B("p102") + .1, "hmm"); E(B("p103") + .1, "rimshot");
  // ---- ZOOM IN! (move 1): ZOOM! (the dive: whooshbig); the field (a warm glow; LIGHT and HEAT chips after the pops); the lizard (HEAT, KEEPS
  //      LIVING THINGS WARM); the leaf (LIGHT; the trace: a marker; MAKES FOOD); Pip (hmm); the line from the Sun (a rise; SUN → WHEAT); the hen
  //      (PECK!: a bonk; CANNOT MAKE FOOD)
  E(mk("move") - .02, "whooshbig"); E(mk("move") + .75, "glow", 0); E(mk("kwlight") + 2.45, "tagpop", 1); E(mk("kwheat") + 2.45, "tagpop", 2);
  E(mk("zheat") - .1, "tagpop", 1); E(mk("zwarm") - .1, "tagpop", 2);
  E(mk("zlight") - .1, "tagpop", 1); E(mk("ztrap") - .05, "marker"); E(mk("zfood") - .1, "tagpop", 2);
  E(B("z105") + .1, "hmm"); E(LA("z106") + .3, "rise", 1); E(Math.max(mk("zstraight"), LA("z106") + .9) - .05, "tagpop", 3);
  E(LA("z107") + .2, "bonk"); E(mk("zhen") + .4, "tagpop", 1);
  // ---- the ride (move 2): the Flow Rush SHRINK in; WHOOSH! (the rush); Momo (softpop); inside the plant (a glow; FOOD, STORED IN THE GRAINS; a
  //      rise as the grains fill); PECK! (a bonk; the WHEAT → HEN links); HEN → EGG → MOMO (glows; LAYS AN EGG); the five links as Basil counts
  //      (pops); Basil (hmm); Pip: a cheer hit; POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */
  E(mk("shrinkmove") + TRX.dur(TRS, "shrink") + .1, "whoosh"); E(B("r102") + .1, "softpop", 1);
  E(gapCut("r102", "r103") + .1, "glow", 0); E(mk("rfood") - .1, "tagpop", 1); E(mk("rstores") + .1, "rise", 2); E(mk("rgrains") - .1, "tagpop", 2);
  E(gapCut("r103", "r104") + .3, "softpop", 3); E(mk("reats") + .25, "bonk"); E(mk("rpass") - .1, "rise", 3); E(mk("rhen") - .3, "softpop", 2);
  E(mk("rlays") - .1, "glow", 1); E(mk("rlays") + .2, "tagpop", 1); E(mk("regg") - .2, "softpop", 3); E(mk("rmomo") - .3, "glow", 2);
  ["rc1", "rc2", "rc3", "rc4", "rc5"].forEach((m, i) => E(mk(m) - .1, "softpop", i)); E(B("r106") + .1, "hmm");
  E(B("r107") + .1, "cheerhit");
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound */
  // ---- side by side: the panels (SIDE BY SIDE, DIRECTLY, INDIRECTLY); the wheat (the trace: a marker; DIRECTLY, USES ITS LIGHT TO MAKE FOOD); the
  //      hen (the trace; INDIRECTLY, EATS PLANTS, OR ANIMALS THAT ATE PLANTS); Momo (cheer hit); Pip (hmm); the Sun over the field (a warm chord;
  //      PRIMARY SOURCE OF ENERGY, FOR LIVING THINGS)
  E(mk("sside") - .1, "tagpop", 1); E(mk("sd1") - .1, "tagpop", 2); E(mk("si1") - .1, "tagpop", 3);
  E(mk("sdirect") - .05, "marker"); E(mk("sdirect") - .1, "tagpop", 1); E(mk("slight") - .1, "tagpop", 2);
  E(mk("sindirect") - .05, "marker"); E(mk("sindirect") - .1, "tagpop", 1); E(mk("splants") - .1, "tagpop", 2); E(mk("sate") - .1, "tagpop", 3);
  E(B("s104") + .1, "cheerhit"); E(B("s105") + .1, "hmm"); E(gapCut("s105", "s106") + .1, "warmchord"); E(mk("kwprimary") + 2.45, "tagpop", 1); E(mk("sliving") - .1, "tagpop", 2);
  // ---- spot the mistake: Basil's easel (paper); the prompt; the ring; the strike and the green rewrite; Basil's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone", 2); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin", 0);
  // ---- the answer: the card 3 stamp; the two paths (the traces: markers; DIRECTLY, INDIRECTLY, FROM THE GRAINS); the trace back to the Sun (a
  //      rise; BACK TO THE SUN); the chain dimming (a soft thud each: pat), then lit again (a glow; NO SUN, NO BREAKFAST); the coin; Momo (a cheer hit)
  E(mk("a3") + .2, "stamp"); E(mk("atoast") - .05, "marker"); E(mk("adirect") - .1, "tagpop", 1); E(mk("ahen") - .05, "marker"); E(mk("aindirect") - .1, "tagpop", 2); E(mk("agrains") - .1, "tagpop", 3);
  E(mk("atrace") + .1, "rise", 1); E(mk("areach") - .1, "tagpop", 1);
  ["ad1", "ad2", "ad3", "ad4", "ad5"].forEach((m) => E(mk(m) - .1, "pat")); E(B("a104") + .15, "glow", 1); E(mk("ad5") - .1, "tagpop", 2);
  E(mk("coin") - .05, "coin", 1); E(B("a106") + .1, "cheerhit");
  // ---- the payoff: SNAP! (the blinds), the sunshine pours in (a sparkle, a warm chord); BACK TO THE SUN (tagpop); a cheer hit after Momo's line
  E(mk("yta") + .3, "snap"); E(mk("yta") + .45, "sparkle"); E(mk("yta") + .6, "warmchord"); E(mk("yback") - .1, "tagpop", 1); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 2; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
