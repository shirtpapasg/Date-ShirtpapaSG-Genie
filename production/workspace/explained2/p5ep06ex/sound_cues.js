// sound_cues.js: P5 EP6 Explained "Germination" (1 Dec 2026), built on P5 EP5's (the same beds; the events re-cued). Earlier: P5 EP5 Explained "Seed Dispersal" (1 Dec 2026), built on P5 EP4's (the same beds; the events re-cued). Earlier: P5 EP4 Explained "Fertilisation in Plants" (1 Dec 2026), built on P5 EP3's (the same beds; the events re-cued). Earlier: P5 EP3 Explained "Flower Parts and Pollination" (1 Dec 2026), built on P5 EP1's (the same beds; the events re-cued). Earlier: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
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
  // ---- the cold open: GLEAM! from the first frame (a sparkle); Momo's line; Basil's question (a soft pop); Pip (hmm); Basil (rimshot); Heart arrives (a soft pop)
  E(.02, "sparkle"); E(B("o001") + .1, "softpop", 2); E(B("o002") + .1, "softpop", 1); E(B("o003") + .1, "hmm"); E(B("o004") + .1, "rimshot"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: plate X's chips (the warmth badge); plate Y's chips; the cards light; the lock-in; the picks
  E(mk("lx") - .1, "tagpop", 1); E(mk("ldamp") - .1, "tagpop", 2); E(mk("ldark") - .1, "tagpop", 3); E(mk("lroom") - .1, "tagpop", 1);
  E(mk("ly") - .1, "tagpop", 1); E(mk("ldry") - .1, "tagpop", 2); E(mk("lsunny") - .1, "tagpop", 3);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .05, "cheerhit"); E(B("p102") + .1, "hmm"); E(B("p103") + .1, "rimshot");
  // ---- ZOOM IN! (move 1): the whoosh; GERMINATION's chip; the water drops, SWELLS, CRACK! (the split traced); ROOT, SHOOT; Momo; the three needs;
  //      OXYGEN and the exam line; Pip's three chips
  E(mk("move") - .02, "whooshbig"); E(mk("zgrow") - .1, "tagpop", 1);
  E(mk("zwater") - .1, "tagpop", 1); E(mk("zwater"), "splash"); E(mk("zswell") - .1, "tagpop", 2); E(mk("zsplit") - .05, "snap"); E(mk("zsplit") + .2, "marker"); E(mk("zsplit") + .3, "tagpop", 3);
  E(mk("zroot") + .4, "tagpop", 1); E(mk("zshoot") + .6, "tagpop", 2); E(B("z105") + .1, "hmm");
  E(mk("zw1") - .1, "tagpop", 1); E(mk("zw2") - .1, "tagpop", 2); E(mk("kwwarm") - .1, "tagpop", 3);
  E(LA("z107") - .2, "tagpop", 1); E(mk("zoxy") - .2, "tagpop", 2); E(mk("zoxy") + .3, "tagpop", 3); E(mk("zline") - .1, "marker");
  ["zp1", "zp2", "zp3"].forEach((m, i) => E(mk(m) - .05, "softpop", 1 + (i % 2))); E(mk("zp3") + .5, "cheerhit");
  // ---- the ride (move 2): the Sparkle Warp SHRINK in; SQUISH!; SEED LEAVES, FOOD STORE; Momo (cheer); the food flowing; the leaf shrinking;
  //      the first green leaves; goodbye; the POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */
  E(mk("rcush") - .1, "squelch"); E(mk("kwseed") + 2.3, "marker"); E(mk("kwseed") + 2.3, "tagpop", 1); E(mk("rstore") - .1, "tagpop", 2);
  E(mk("rsnack") - .2, "cheerhit"); E(mk("ryoung") - .1, "tagpop", 1); E(LA("r105") + .4, "softwhoo", 1); E(mk("ruses") - .1, "tagpop", 2);
  E(LA("r106") - .3, "softwhoo", 1); E(B("r106") + .05, "hmm"); E(mk("rgreen") - .3, "sparkle"); E(mk("rgreen") + .2, "tagpop", 1); E(mk("rown") - .1, "tagpop", 2);
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound */
  // ---- side by side: the panels' chips; the constant variables (=); the changed and measured chips; a few days later (traces); Momo; the dark plate
  E(SCN.side.t0 + .1, "tagpop", 1); E(mk("sfair") - .1, "tagpop", 2); E(mk("stable") - .1, "tagpop", 3); E(mk("scup") - .1, "tagpop", 1);
  E(LA("s102") - .2, "tagpop", 2); ["ss1", "ss2", "ss3"].forEach((m, i) => E(mk(m) - .1, "softpop", 1 + (i % 2))); E(mk("sonly") - .1, "tagpop", 3);
  E(mk("kwchg") + 2.3, "tagpop", 1); E(mk("kwmeas") + 2.3, "tagpop", 2);
  E(mk("sdays") - .3, "whoosh"); E(mk("sboth") - .1, "marker"); E(mk("sboth") + .2, "tagpop", 1); E(mk("sboth") + .35, "tagpop", 2);
  E(B("s105") + .05, "hmm"); E(LA("s106") - .1, "tagpop", 1); E(mk("sneed") - .1, "tagpop", 2); E(LA("s106") + .6, "tagpop", 3);
  // ---- spot the mistake: Basil's easel (paper); the prompt; the ring; the strike and the green rewrite; Basil's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone"); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin");
  // ---- the answer: the card 2 stamp; X and Y's chips; the coin; Momo (cheer); Pip and the taugeh (cheer)
  E(mk("a2") + .2, "stamp"); E(LA("a102") - .1, "tagpop", 1); E(mk("ax") - .1, "tagpop", 2); E(mk("ay") - .1, "tagpop", 3); E(mk("anow") - .1, "tagpop", 1); E(mk("coin") - .05, "coin");
  E(mk("awater") - .3, "softpop", 2); E(LA("a105") + .6, "tagpop", 2); E(mk("afits") - .3, "cheerhit");
  // ---- the payoff: the cupboard opens (a soft whoosh), SPROING! (a sparkle and a cheer hit), the chips, Momo's cheer
  E(SCN.payoff.t0 + .1, "softwhoo", 1); E(mk("ysprout") + .1, "boing"); E(mk("ysprout") + .2, "sparkle"); E(mk("ywater") - .1, "tagpop", 1); E(mk("ysun") - .1, "tagpop", 2); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 3; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
