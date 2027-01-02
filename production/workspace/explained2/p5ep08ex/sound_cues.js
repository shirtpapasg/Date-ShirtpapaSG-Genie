// sound_cues.js: P5 EP8 Explained "A New Plant Moves In: Where Did the Other Plants Go?" (3 Dec 2026), built on P5 EP7's (the same beds; the events re-cued). Earlier: P5 EP7 Explained "Flowering Plants: What Comes First?" (3 Dec 2026), built on P5 EP6's. Earlier: P5 EP6 Explained "Germination" (1 Dec 2026), built on P5 EP5's. Earlier: P5 EP5 Explained "Seed Dispersal" (1 Dec 2026), built on P5 EP4's (the same beds; the events re-cued). Earlier: P5 EP4 Explained "Fertilisation in Plants" (1 Dec 2026), built on P5 EP3's (the same beds; the events re-cued). Earlier: P5 EP3 Explained "Flower Parts and Pollination" (1 Dec 2026), built on P5 EP1's (the same beds; the events re-cued). Earlier: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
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
  // ---- the cold open: SQUISH! from the first frame (the squeeze dips); Pip's line; Momo's question (a soft pop); Basil (rimshot); Momo (hmm);
  //      Heart arrives (a soft pop)
  E(.05, "squelch"); E(.62, "squelch"); E(1.12, "squelch"); E(B("o001") + .1, "softpop", 2); E(LA("o002") - .3, "squelch"); E(B("o002") + .1, "softpop", 1); E(B("o003") + .1, "rimshot"); E(B("o004") + .1, "hmm"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the new plant's chip; the 12 WEEKS card; the ?; the cards light; the lock-in; the picks
  E(mk("lnew") - .1, "tagpop", 1); E(mk("lland") - .1, "tagpop", 2); E(LA("l103") - .2, "paper"); E(mk("lfirst") - .2, "tagpop", 3);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "hmm"); E(B("p102") + .1, "rimshot");
  // ---- ZOOM IN! (move 1): the whoosh; GROWS FAST (the trace); SUN, SHADE; the berries, MANY TINY SEEDS (the trace); Momo (hmm); the bulbul pecks
  //      and flaps away, the seedlings pop up; the plot from above (pops), DISPERSED BY ANIMALS; Basil's three chips
  E(mk("move") - .02, "whooshbig"); E(mk("zfast") - .2, "marker"); E(mk("zfast") + .2, "tagpop", 1); E(mk("zfast") + .3, "tagpop", 2);
  E(mk("zsun") - .1, "tagpop", 1); E(mk("zshade") - .1, "tagpop", 2); E(mk("zjuicy") - .1, "tagpop", 1); E(mk("zseeds") - .1, "marker"); E(mk("zseeds") + .2, "tagpop", 2);
  E(B("z105") + .05, "hmm"); E(mk("zbirds") - .1, "tagpop", 1); E(mk("zdrop") - .5, "flap", 1); E(mk("zdrop") - .2, "flap", 2); [0, 2, 4, 6].forEach((i) => E(mk("zdrop") + .2 + i * .18, "softpop", 1 + (i % 2))); E(mk("zdrop") + .3, "tagpop", 2);
  [0, 3, 6, 9, 12].forEach((i) => E(LA("z107") - .2 + i * .14, "softpop", 1 + (i % 2))); E(mk("zanim") - .1, "tagpop", 1); E(mk("zevery") - .1, "tagpop", 2);
  ["zb1", "zb2", "zb3"].forEach((m, i) => E(mk(m) - .05, "softpop", 1 + (i % 2))); E(B("z108") + .1, "hmm");
  // ---- the ride (move 2): the Sparkle Warp SHRINK in; WHOOSH! (falling); the leaves, SUNLIGHT, the shade; Momo; SPLOOSH! into the soil, the
  //      roots, WATER, MINERAL SALTS; SQUISH! between the roots; the four chips slide; goodbye; the POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */
  E(mk("shrinkmove") + TRX.dur(TRS, "shrink") + .2, "whoosh"); E(LA("r103") - .3, "whiff"); E(mk("rleaves") - .1, "tagpop", 1); E(mk("rshade") - .1, "tagpop", 2);
  E(LA("r105") + .6, "splash"); E(mk("rroots") - .1, "tagpop", 1); E(mk("rwater") - .1, "tagpop", 2); E(mk("rsalts") - .1, "tagpop", 3);
  E(mk("rcrowd") - .1, "squelchslow"); E(B("r106") + .1, "rimshot");
  ["r4a", "r4b", "r4c", "r4d"].forEach((m, i) => { E(mk(m) - .15, "tagpop", 1 + (i % 3)); E(mk(m) + .3, "whiff"); });
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound */
  // ---- side by side: the panels' chips; the lines drawn (markers) and their numbers; Pip (hmm); INCREASES / DECREASES; the volunteers (rustle);
  //      SOME MONTHS LATER (a chime)
  E(SCN.side.t0 + .1, "tagpop", 1); E(mk("splots") - .1, "tagpop", 2); E(mk("splots") + .3, "tagpop", 3); E(mk("sweeks") - .1, "tagpop", 1);
  E(LA("s102") + .3, "marker"); E(mk("sa") - .1, "tagpop", 1); E(mk("sten") - .1, "marker");
  E(mk("sb") - .1, "tagpop", 1); ["s9", "s7", "s4", "s2"].forEach((m, i) => E(mk(m) - .05, "softpop", 1 + (i % 2))); E(mk("s9") - .3, "marker");
  E(LA("s104") - .1, "tagpop", 1); ["sr3", "sr8", "sr15", "sr22"].forEach((m, i) => E(mk(m) - .05, "softpop", 1 + (i % 2))); E(mk("sr3") - .3, "marker");
  E(B("s105") + .05, "hmm"); E(mk("kwinc") + 2.3, "tagpop", 1); E(mk("kwdec") + 2.3, "tagpop", 2);
  E(mk("sremove") - .1, "tagpop", 1); E(LA("s107") + .6, "whiff"); E(mk("sreplant") - .1, "tagpop", 2); E(mk("sfirst") - .3, "bellting"); E(mk("sfirst") + .3, "tagpop", 3);
  // ---- spot the mistake: Momo's easel (paper); the prompt; the ring; the strike and the green rewrite; Momo's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone"); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin");
  // ---- the answer: the card 2 stamp; WEEK 12 chips, the four needs; the coin; Pip (hmm); Basil (hmm)
  E(mk("a2") + .2, "stamp"); E(SCN.answer.t0 + 1.0, "tagpop", 1); E(mk("amore") - .1, "tagpop", 2); [0, 1, 2, 3].forEach((i) => E(mk("a4") + i * .25, "softpop", 1 + (i % 2))); E(mk("coin") - .05, "coin");
  E(B("a104") + .1, "hmm"); E(B("a105") + .1, "hmm");
  // ---- the payoff: ONE POT EACH, SPLISH! (the watering), the four needs, for ALL
  E(SCN.payoff.t0 + .15, "tagpop", 1); E(mk("yplant") + .3, "splashsmall"); E(mk("yplant") + .9, "splashsmall"); [0, 1, 2, 3].forEach((i) => E(mk("yeach") + .3 + i * .25, "softpop", 1 + (i % 2))); E(mk("yall") - .2, "tagpop", 2); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 2; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
