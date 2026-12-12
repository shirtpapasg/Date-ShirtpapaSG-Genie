// sound_cues.js: P5 EP12 Explained "The Water Cycle: Evaporation, Condensation, Clouds, Rain" (3 Dec 2026), built on P5 EP11's (the same beds; the events re-cued). Earlier: P5 EP11 Explained "Evaporation: Temperature, Surface Area, Wind". Earlier: P5 EP10 Explained "Condensation: Where Do the Drops on a Cold Can Come From?" (3 Dec 2026), built on P5 EP9's. Earlier: P5 EP9 Explained "Melting, Freezing, Boiling" (3 Dec 2026), built on P5 EP8's. Earlier: P5 EP8 Explained "A New Plant Moves In" (3 Dec 2026), built on P5 EP7's. Earlier: P5 EP7 Explained "Flowering Plants: What Comes First?" (3 Dec 2026), built on P5 EP6's. Earlier: P5 EP6 Explained "Germination" (1 Dec 2026), built on P5 EP5's. Earlier: P5 EP5 Explained "Seed Dispersal" (1 Dec 2026), built on P5 EP4's (the same beds; the events re-cued). Earlier: P5 EP4 Explained "Fertilisation in Plants" (1 Dec 2026), built on P5 EP3's (the same beds; the events re-cued). Earlier: P5 EP3 Explained "Flower Parts and Pollination" (1 Dec 2026), built on P5 EP1's (the same beds; the events re-cued). Earlier: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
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
  // ---- the cold open: FLICK! (Pip flicks the ice cubes off the wrap; they clink into the tub); the drips (plip) from the first frame; Momo
  //      (a softpop); Basil (hmm), MY ICE CUBES (a tag); Momo (hmm), THE CLING WRAP, THE MUDDY WATER; Heart arrives (a soft pop)
  E(.02, "plip", 0); E(mk("oice") + .12, "whiff"); E(mk("oice") + .7, "clink"); E(mk("oice") + .95, "clink"); E(3.4, "glow", 0);
  E(B("o001") + .1, "softpop", 2); E(B("o002") + .1, "softpop", 1); E(mk("ocubes") - .1, "tagpop", 1); E(B("o003") + .1, "hmm");
  E(mk("otouch") - .4, "tagpop", 2); E(mk("otouch") + .1, "tagpop", 3); E(B("o004") + .1, "hmm"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the catcher's parts (their chips); in the sun (whiff), the drips (plip), CLEAN-LOOKING WATER (the trace); the ice cubes
  //      on the wrap (clink); the question; the cards light; the lock-in; the picks
  E(mk("lbowl") - .1, "tagpop", 1); E(mk("lcup") - .1, "tagpop", 2); E(mk("lwrap") - .1, "tagpop", 3);
  E(LA("l103") - .1, "whiff"); E(mk("lsun") - .1, "tagpop", 1); E(mk("ldrips") - .1, "plip", 1); E(mk("ldrips") + .5, "plip", 2); E(mk("ldrips") + .1, "marker"); E(mk("ldrips") - .1, "tagpop", 2);
  [0, 1, 2].forEach((i) => E(mk("lice") + .2 + i * .3, "clink")); E(mk("lice") + 1.0, "tagpop", 3); E(mk("lwhat") - .2, "tagpop", 1);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "softpop", 2); E(B("p102") + .1, "rimshot"); E(B("p103") + .1, "hmm");
  // ---- ZOOM IN! (move 1): the whoosh; THE SEA, RIVERS, THE LAND (glows); the surface: GAINS HEAT (whiff), WATER VAPOUR (CANNOT BE SEEN); Pip
  //      (CANNOT BE SEEN, hmm); HIGH UP: COOLER AIR, LOSES HEAT; the droplets form (sparkle), A GAS -> A LIQUID; the cloud gathers (softwhoo), A
  //      CLOUD!; Momo (a cheer hit)
  E(mk("move") - .02, "whooshbig"); [["zsea", 1], ["zriv", 2], ["zland", 3]].forEach(([m, v]) => { E(mk(m) - .15, "glow", 0); E(mk(m) - .1, "tagpop", v); });
  E(mk("zgains") - .3, "whiff"); E(mk("zgains") - .2, "tagpop", 1); E(mk("zvap") + .1, "tagpop", 2); E(mk("zvap") + .5, "tagpop", 3);
  E(mk("zsee") - .1, "tagpop", 1); E(B("z104") + .1, "hmm");
  E(mk("zcool") - .2, "tagpop", 1); E(mk("zloses") - .3, "whiff"); E(mk("zloses") - .1, "tagpop", 2);
  E(mk("zdrop") - .6, "sparkle"); E(mk("zdrop") - .1, "tagpop", 1); E(mk("zgas") - .1, "tagpop", 2); E(mk("zliq") - .1, "tagpop", 3);
  E(mk("zlots") - .1, "softwhoo", 1); E(mk("zlots") - .1, "tagpop", 1); E(mk("zcloud") + .1, "tagpop", 2); E(B("z108") + .1, "cheerhit");
  // ---- the ride (move 2): the Bubble Pop SHRINK in; SQUISH! (onto the droplet); Basil (hmm); the droplets join (bloop), TOO HEAVY, WHEEE!
  //      (the fall); Pip (uh-oh); HILLS, RIVERS, RESERVOIRS (the trickle), THE SEA, SPLOOSH!; Momo (hmm); the loop draws (its labels), the
  //      goodbye (rimshot); the POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */
  E(mk("shrinkmove") + TRX.dur(TRS, "shrink") + .05, "squelch"); E(mk("rdamp") - .2, "tagpop", 1); E(B("r102") + .1, "hmm");
  E(mk("rjoin") - .1, "bloop"); E(mk("rjoin") - .1, "tagpop", 1); E(mk("rheavy") - .1, "tagpop", 2); E(mk("rheavy") + .25, "whoosh");
  E(B("r104") + .1, "uhoh");
  E(mk("rhill") - .1, "tagpop", 1); E(mk("rriver") - .3, "trickle"); E(mk("rriver") - .1, "tagpop", 2); E(mk("rres") - .1, "tagpop", 3); E(mk("rsea") - .1, "tagpop", 1); E(mk("rsea") - .1, "splash");
  E(B("r106") + .1, "hmm");
  { const a = LA("r107") - .2; [0, .3, .6, .9, 1.2].forEach((d, i) => E(a + .2 + d, "tagpop", 1 + i % 3)); }
  E(B("r108") + .1, "rimshot");
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound */
  // ---- side by side: the two panels (their titles); GAINS HEAT (whiff), EVAPORATION; COOLER (tags), CONDENSATION (sparkle); RAIN, INTO THE
  //      CUP (plips); Pip (the trace, a cheer hit); IT LOOKS CLEAN, NOT FOR DRINKING (a slam), IT MAY STILL HAVE GERMS
  E(S.side.t0 + .1, "tagpop", 1); E(S.side.t0 + .2, "tagpop", 2); E(mk("scatch") + .2, "tagpop", 3);
  E(mk("sgains") - .4, "whiff"); E(mk("sgains") - .2, "tagpop", 1); E(mk("sevap") - .1, "tagpop", 2);
  E(mk("scool") - .1, "tagpop", 1); E(mk("scond") - .4, "sparkle"); E(mk("scond") - .1, "tagpop", 2);
  E(mk("srain") - .1, "tagpop", 1); E(mk("scup") - .3, "plip", 1); E(mk("scup") - .3, "tagpop", 2); E(mk("scup") + .4, "plip", 2);
  E(mk("smud") - .2, "marker"); E(mk("smud") + .1, "tagpop", 1); E(B("s105") + .1, "cheerhit");
  E(LA("s106") + .2, "tagpop", 1); E(mk("sdrink") - .2, "slam", 1); E(mk("sgerms") - .2, "tagpop", 2);
  // ---- spot the mistake: Basil's easel (paper); the prompt; the ring; the strike and the green rewrite; Basil's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone"); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin");
  // ---- the answer: the card 2 stamp; the two catchers (NO ICE, ICE ON TOP; the drips), COLDER CLING WRAP (the trace), MORE DROPLETS; the
  //      coin; Pip (hmm), STILL EVAPORATES; Momo (JUST LIKE THE COLD CAN, a softpop)
  { const t0 = gapCut("a101", "a102"); E(mk("a2") + .2, "stamp"); E(t0 + .1, "tagpop", 1); E(t0 + .15, "tagpop", 2); E(t0 + 1.2, "plip", 1); E(t0 + 2.2, "plip", 2); }
  E(mk("acold") - .2, "marker"); E(mk("acold"), "tagpop", 3); E(mk("acond") - .2, "tagpop", 1);
  E(mk("coin") - .05, "coin"); E(mk("atop") + .1, "tagpop", 1); E(B("a104") + .1, "hmm"); E(mk("acan") - .1, "tagpop", 2); E(B("a105") + .1, "softpop", 1);
  // ---- the payoff: CLINK! (the ice back on the wrap); PLIP! PLIP!; MORE CLEAN WATER!; a cheer hit after Pip's line
  [0, 1, 2].forEach((i) => E(mk("yice") + .6 + i * .3, "clink")); { const a = LA("y101") - .3; E(a + .4, "plip", 1); E(a + 1.4, "plip", 2); } E(mk("yclean") - .2, "tagpop", 1); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 2; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
