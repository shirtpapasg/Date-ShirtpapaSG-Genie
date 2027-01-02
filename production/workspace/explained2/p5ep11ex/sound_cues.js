// sound_cues.js: P5 EP11 Explained "Evaporation: Temperature, Surface Area, Wind" (3 Dec 2026), built on P5 EP10's (the same beds; the events re-cued). Earlier: P5 EP10 Explained "Condensation: Where Do the Drops on a Cold Can Come From?" (3 Dec 2026), built on P5 EP9's. Earlier: P5 EP9 Explained "Melting, Freezing, Boiling" (3 Dec 2026), built on P5 EP8's. Earlier: P5 EP8 Explained "A New Plant Moves In" (3 Dec 2026), built on P5 EP7's. Earlier: P5 EP7 Explained "Flowering Plants: What Comes First?" (3 Dec 2026), built on P5 EP6's. Earlier: P5 EP6 Explained "Germination" (1 Dec 2026), built on P5 EP5's. Earlier: P5 EP5 Explained "Seed Dispersal" (1 Dec 2026), built on P5 EP4's (the same beds; the events re-cued). Earlier: P5 EP4 Explained "Fertilisation in Plants" (1 Dec 2026), built on P5 EP3's (the same beds; the events re-cued). Earlier: P5 EP3 Explained "Flower Parts and Pollination" (1 Dec 2026), built on P5 EP1's (the same beds; the events re-cued). Earlier: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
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
  // ---- the cold open: DRIP! from the first frame (the towel tower dripping); Momo (a softpop); Pip (a rimshot); Momo (hmm), VERY WET (a tag);
  //      Heart arrives (a soft pop)
  E(.02, "plip", 0); E(.9, "plip", 1); E(mk("owet") - .1, "tagpop", 1);
  E(B("o001") + .1, "softpop", 2); E(B("o002") + .1, "softpop", 1); E(B("o003") + .1, "rimshot"); E(B("o004") + .1, "hmm"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the jug pours (the plate, the glass), their chips; THE SAME TABLE; the cards light; the lock-in; the picks
  E(LA("l102") + .1, "pour", 0); E(mk("lplate") - .1, "tagpop", 1); E(mk("lglass") - .1, "tagpop", 2); E(mk("ltable") - .1, "tagpop", 3);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "softpop", 2); E(B("p102") + .1, "rimshot"); E(B("p103") + .1, "hmm");
  // ---- ZOOM IN! (move 1): the whoosh; LIQUID WATER -> WATER VAPOUR; the dashed outline in the air (whiff), WATER VAPOUR (CANNOT BE SEEN),
  //      SEEMS TO DISAPPEAR; IN THE AIR (Basil, then hmm); the dish's surface lit (glow), AT ANY TEMPERATURE, AT THE EXPOSED SURFACE; the
  //      boiling beaker (bubble), BOILING IS DIFFERENT, ONLY AT 100 °C, ALL THROUGH THE WATER (the trace)
  E(mk("move") - .02, "whooshbig"); E(mk("zliquid") - .1, "tagpop", 1); E(mk("zvap") - .1, "tagpop", 2);
  E(mk("zseen") - .6, "whiff"); E(mk("zseen") - .2, "tagpop", 1); E(mk("zseen") + .1, "tagpop", 2); E(mk("zdis") - .1, "tagpop", 3);
  E(mk("zair") - .1, "tagpop", 1); E(B("z103b") + .1, "hmm");
  E(mk("zany") - .1, "tagpop", 2); E(mk("kwsurf") - .3, "glow", 0); E(mk("kwsurf") - .1, "tagpop", 1);
  E(kwCut("z104", "z105", "kwsurf") + .1, "bubble"); E(mk("zboil") - .1, "tagpop", 1); E(mk("z100") - .2, "tagpop", 2); E(mk("zall") - .3, "marker"); E(mk("zall") - .1, "tagpop", 3);
  // ---- the ride (move 2): the Bubble Pop SHRINK in; SPLOSH! (the leaf boat lands); SUNNY; the heat arrows (whiff), GAINS HEAT, FROM THE WARM
  //      SURROUNDINGS, EVAPORATES; Pip (THE EDGE MOVES IN); the gust (WHOOSH!), EVEN FASTER; card 1; BUMP! (aground); NEVER BOILED; goodbye;
  //      the POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */
  E(mk("shrinkmove") + TRX.dur(TRS, "shrink") + .05, "splashsmall"); E(mk("rsun") - .2, "tagpop", 1);
  E(mk("rgains") - .3, "whiff"); E(mk("rgains") - .2, "tagpop", 1); E(mk("rwarm") - .1, "tagpop", 2); E(mk("revap") - .1, "tagpop", 3);
  E(mk("redge") - .1, "tagpop", 1); E(B("r104") + .1, "uhoh");
  E(LA("r105") - .15, "whoosh"); E(mk("rfaster") - .1, "tagpop", 2);
  E(gapCut("m101", "r106") + .2, "thump"); E(mk("rboiled") - .1, "tagpop", 1); E(B("r107") + .1, "rimshot");
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound */
  // ---- side by side: A FAIR TEST, TWO WET PAPER TOWELS, SAME SIZE AND TYPE (the traces); the variable chips; the lamp test (the readings, the
  //      traces), card 2; flat vs folded; Momo (a cheer hit); the fan (WHIRR!), its readings; Basil: WARMER, WIDER, WINDIER; card 3
  E(mk("sfair") - .1, "tagpop", 1); E(mk("stwo") - .1, "tagpop", 2); E(mk("ssize") - .3, "marker"); E(mk("ssize") - .1, "tagpop", 3);
  E(mk("svar") - .1, "tagpop", 1); E(mk("svar") + .5, "tagpop", 2); E(mk("sconst") - .1, "tagpop", 3);
  E(mk("slamp") - .1, "tagpop", 1); E(mk("slamp") + .6, "tagpop", 2); E(mk("s65") - .2, "beep"); E(mk("s65") + .1, "tagpop", 3); E(mk("s35") - .2, "beep"); E(mk("s35") + .1, "tagpop", 1);
  E(mk("sflat") - .1, "tagpop", 1); E(mk("sfold") - .1, "tagpop", 2); E(mk("s60") - .2, "beep"); E(mk("s60") + .1, "tagpop", 3); E(mk("s30") - .2, "beep"); E(mk("s30") + .1, "tagpop", 1);
  E(B("s105") + .1, "cheerhit");
  E(mk("sfan") - .1, "tagpop", 1); E(mk("sfan") + .1, "whirr", 1.3); E(mk("s75") - .2, "beep"); E(mk("s75") + .1, "tagpop", 2); E(mk("swo") - .1, "tagpop", 3); E(mk("swo") + .6, "beep"); E(mk("swo") + .9, "tagpop", 1);
  E(mk("swarm") - .05, "tagpop", 1); E(mk("swide") - .05, "tagpop", 2); E(mk("swind") - .05, "tagpop", 3);
  // ---- spot the mistake: Momo's easel (paper); the prompt; the ring; the strike and the green rewrite; Momo's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone"); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin");
  // ---- the answer: the card 3 stamp; the time-lapse (TICK-TICK... DING!), DRY!, SAME WATER, SAME TABLE, LARGER EXPOSED SURFACE AREA (the
  //      trace); the coin; Pip (hmm); Basil (softpop)
  { const t0 = gapCut("a101", "a102"); E(mk("a3") + .2, "stamp"); E(t0 + .3, "timelapse"); E(t0 + 3.5, "dingdong"); E(t0 + 3.6, "tagpop", 1); }
  E(mk("asame") - .1, "tagpop", 2); E(mk("alarger") - .2, "marker"); E(mk("alarger") - .1, "tagpop", 3);
  E(mk("coin") - .05, "coin"); E(mk("atime") - .1, "tagpop", 1); E(B("a104") + .1, "hmm"); E(B("a105") + .1, "softpop", 1);
  // ---- the payoff: FLAP! (the towel spread on the pole in the breeze); DRY BY LUNCH!; a cheer hit after Basil's line
  E(mk("ytowel") + .1, "flap", 1); E(mk("ytowel") + .5, "flap", 2); E(mk("ylunch") - .2, "tagpop", 1); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 4; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
