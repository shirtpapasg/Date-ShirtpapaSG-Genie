// sound_cues.js: P5 EP7 Explained "Flowering Plants: What Comes First?" (3 Dec 2026), built on P5 EP6's (the same beds; the events re-cued). Earlier: P5 EP6 Explained "Germination" (1 Dec 2026), built on P5 EP5's. Earlier: P5 EP5 Explained "Seed Dispersal" (1 Dec 2026), built on P5 EP4's (the same beds; the events re-cued). Earlier: P5 EP4 Explained "Fertilisation in Plants" (1 Dec 2026), built on P5 EP3's (the same beds; the events re-cued). Earlier: P5 EP3 Explained "Flower Parts and Pollination" (1 Dec 2026), built on P5 EP1's (the same beds; the events re-cued). Earlier: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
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
  // ---- the cold open: PAT-PAT! from the first frame (pats); Basil's line; Pip's question (a soft pop); Momo (cheer); Pip (hmm); Heart arrives (a soft pop)
  E(.02, "pat"); E(.52, "pat"); E(1.02, "pat"); E(2.62, "pat"); E(3.12, "pat"); E(3.62, "pat"); E(B("o001") + .1, "rimshot"); E(B("o002") + .1, "softpop", 1); E(mk("osprout") - .3, "cheerhit"); E(B("o004") + .1, "hmm"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the berry, the bird's flight, the seed on the grass; the cards light; the lock-in; the picks
  E(mk("lberry") - .1, "tagpop", 1); E(mk("ldrops") - .1, "flutter"); E(mk("ldrops") + .5, "tagpop", 2); E(mk("lpark") + .1, "tagpop", 3); E(LA("l103") + .3, "tagpop", 1);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(mk("p1sprout") - .3, "cheerhit"); E(B("p102") + .1, "rimshot"); E(B("p103") + .1, "hmm");
  // ---- ZOOM IN! (move 1): the whoosh; the anther and the stigma (the trace); the cells fuse (ZING!); OVULE -> SEED, OVARY -> FRUIT; Momo (cheer);
  //      the fruit bat (flaps), the seed lands; the needs, ROOT, the young plant; Basil's four chips and his cheer
  E(mk("move") - .02, "whooshbig"); E(mk("zanther") + .1, "tagpop", 1); E(mk("zanther") - .1, "marker"); E(mk("zstigma") + .1, "tagpop", 2);
  E(LA("z103") + 1.4, "tagpop", 1); E(mk("zfuse") - .1, "glow", 0); E(mk("zfuse") + .1, "shing"); E(mk("zfuse") + .3, "tagpop", 2);
  E(mk("zseed") - .1, "tagpop", 1); E(mk("zfruit") - .1, "tagpop", 2); E(mk("zmango") - .2, "cheerhit");
  E(mk("zbat") - .3, "flap", 1); E(mk("zbat") + .1, "flap", 2); E(mk("zbat") + .3, "tagpop", 1); E(mk("zdrop") - .2, "plip"); E(mk("zdrop") + .3, "tagpop", 2);
  E(mk("zwater") - .1, "tagpop", 1); E(mk("zwater") + .25, "tagpop", 2); E(mk("zwater") + .6, "tagpop", 3); E(LA("z107") + 1.2, "snap"); E(LA("z107") + 2.0, "tagpop", 1); E(mk("zyoung") - .1, "tagpop", 2);
  ["zb1", "zb2", "zb3", "zb4"].forEach((m, i) => E(mk(m) - .05, "softpop", 1 + (i % 2))); E(mk("zfour") - .1, "cheerhit");
  // ---- the ride (move 2): the Sparkle Warp SHRINK in; CLICK-CLACK!; the loop lighting (WHOOSH!); Momo (hmm); the links dim (CLUNK!); Basil: back
  //      on track (the rails re-light); WHEEE!; goodbye; the POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */
  E(SCN.ride.t0 + 3.4, "clack"); E(SCN.ride.t0 + 3.9, "clack"); E(LA("r103") - .2, "rollrumble"); E(mk("rpoll") - .2, "glow", 0); E(mk("rfert") - .2, "whoosh");
  E(B("r104") + .1, "hmm"); E(LA("r105") + .5, "sadnote"); E(mk("rnoseed") - .1, "clunk"); E(mk("rnof") - .1, "tagpop", 1); E(mk("rnoseed") - .05, "tagpop", 2);
  E(mk("rback") - .1, "glow", 1); E(mk("rback"), "cheerhit"); E(LA("r107") - .2, "rollrumble"); E(mk("rdisp") - .2, "glow", 2); E(mk("rgerm") + .2, "whoosh");
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound */
  // ---- side by side: the panels' chips; FERN's chip; the fern traced, NO FLOWERS / NO SEEDS; Momo (hmm); the dots traced; the spores drift (a
  //      breeze), MOSS; Basil's chips
  E(SCN.side.t0 + .1, "tagpop", 1); E(mk("smango") - .1, "tagpop", 2); E(mk("kwfern") + 2.4, "tagpop", 3);
  E(LA("s102") + .2, "marker"); E(mk("snoflow") - .1, "tagpop", 1); E(mk("snoseed") - .1, "tagpop", 2); E(B("s103") + .05, "hmm");
  E(mk("sunder") - .1, "tagpop", 1); E(mk("sdots") - .1, "marker"); E(mk("sdots") + .4, "tagpop", 2);
  E(LA("s105") - .2, "whiff"); E(mk("swind") - .1, "tagpop", 1); E(mk("smoss") - .1, "tagpop", 2); E(mk("sseeds") - .1, "softpop", 1); E(mk("sspores") - .1, "softpop", 2);
  // ---- spot the mistake: Pip's easel (paper); the prompt; the ring; the strike and the green rewrite; Pip's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone"); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin");
  // ---- the answer: the card 1 stamp; the loop ticks, NOW, NEXT (the bulbul flaps); the coin; Momo (cheer); Basil (hmm)
  E(mk("a1") + .2, "stamp"); E(mk("aboth") - .1, "tagpop", 1); E(LA("a102") - .1, "softpop", 1); E(LA("a102") + .2, "softpop", 2); E(mk("abird") - .1, "flutter"); E(mk("anow"), "tagpop", 2); E(mk("coin") - .05, "coin");
  E(mk("alast") + .2, "cheerhit"); E(B("a105") + .1, "hmm");
  // ---- the payoff: PAT-PAT!, the chips, Basil's cheer
  E(SCN.payoff.t0 + .15, "tagpop", 1); [0, 1, 2].forEach((i) => E(mk("yplant") + .05 + i * .45, "pat")); E(mk("ymango") - .1, "tagpop", 1); E(mk("yseed") - .1, "tagpop", 2); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 2; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
