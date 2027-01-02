// sound_cues.js: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026), built on P4 EP2's (the same beds; the events re-cued). Earlier: P4 EP2 Explained "Plant System" (30 Nov 2026), built on P4 EP1's. Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the cold open, the welcome, the pick, the picks, the answer, the payoff · lite: ZOOM IN!, side by side, the spot the mistake
//   · the micro-world pad ALONE: the ride · a soft calm bed under the lock-in and the arms-crossed ring (ticks, the bell, LOCKED IN! on top)
//   · calm: the close · the BLAST on "Now you know!" · calm again under the like and subscribe beat to the end
// Comic sounds on the humour bus, each in a gap or on its sound-word, never on a word; label pops and red traces are soft markers.
// The key-word shelf: the "term" chime as each key word pops large (s3.js KW). Each Mark Sentence card: a soft paper sound as it flies in.
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => { const v = TL.marks[k]; if (v === undefined) console.error("no mark", k); return v; };
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  const W = (id) => TL.lines[id].words, A = (id) => W(id)[0].a, B = (id) => W(id)[W(id).length - 1].b, LA = A;
  const ring = (r0, d) => { for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); };
  // ---- the beds (music under the whole episode)
  add("theme", .05, S.pick.t1 + .2);
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.zoom.t0 + .1, S.ride.t0 - .2); add("wonder", S.ride.t0 + .2, mk("popmove") + 1.6); add("lite", mk("popmove") + 1.6, S.side.t0 + .1);
  add("lite", S.side.t0 + .1, mk("ring0s") - .4); add("lite", mk("bells") + .8, S.spot.t1 + .2);
  add("calm", S.lock.t0 + .05, S.picks.t0 + .1); add("calm", mk("ring0s") - .4, mk("bells") + .8);   /* a soft calm bed under the two countdown rings (their ticks and bell on top) */
  add("theme", S.answer.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, Math.max(S.nyk.t0 + 3, A("h1305") + .3)); add("calm", A("h1306") - .6, TL.END);   /* the like and subscribe beat: the calm bed back under Heart's line to the end */
  // ---- the cold open: SHAKA-SHAKA! from the first frame (the scoop shaken over the tank: a dry rustle, again on "more"); Pip's question (a soft
  //      pop); Momo's delight (a cheer hit); Pip's doubt (hmm); Heart arrives (a soft pop)
  E(.02, "softpop", 1); E(.06, "rustle"); E(mk("omore") - .1, "rustle"); E(B("o001") + .1, "rimshot"); E(B("o002") + .1, "softpop", 2); E(mk("oparty") + .1, "cheerhit"); E(B("o004") + .1, "hmm"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the reserve's chips, the clock; the cards light; the lock-in; the picks
  E(mk("leight") - .1, "tagpop", 1); E(mk("lgrass") - .1, "tagpop", 2); E(mk("lten") - .1, "clockpop"); E(mk("lyoung") - .1, "tagpop", 3);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .05, "cheerhit"); E(B("p102") + .1, "rimshot"); E(B("p103") + .1, "hmm");
  // ---- ZOOM IN! (move 1): the whoosh; REPRODUCE; the cub (OFFSPRING); Momo's question; the generations; the cub's traces; side by side;
  //      passed on; Basil's lizards (rimshot)
  E(mk("move") - .02, "whooshbig"); E(mk("zrepro") - .1, "tagpop", 1); E(mk("zyoung") - .1, "tagpop", 2); E(mk("zkind") - .1, "tagpop", 3);
  E(mk("zcub") - .1, "glow", 0); E(mk("kwoffspring") + 2.4, "tagpop", 1); E(B("z104") + .1, "hmm");
  E(LA("z105") - .2, "tagpop", 1); E(LA("z105") + .35, "tagpop", 2); E(LA("z105") + .9, "tagpop", 3); E(mk("kwcontinuity") + 2.45, "tagpop", 1); E(mk("zyear") - .2, "tagpop", 2);
  E(mk("zeye") - .1, "marker"); E(mk("zeye") + .1, "tagpop", 1); E(mk("zears") - .5, "marker"); E(mk("zears") - .3, "tagpop", 2); E(mk("zlegs") - .4, "marker"); E(mk("zlegs") - .2, "tagpop", 3);
  E(mk("zparents") - .1, "marker"); E(mk("zparents") - .2, "tagpop", 1); E(LA("z109") - .1, "tagpop", 2); E(mk("zfrom") - .1, "tagpop", 3); E(mk("zpassed") - .2, "sparkle");
  E(B("z110") + .05, "rimshot");
  // ---- the ride (move 2): the Sparkle Warp SHRINK in; Pip; the cells' chips; TAP! TAP!; CELL (the trace); Basil's shock; WOW!; the microscope chip;
  //      the POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */
  E(mk("rtiny") - .1, "tagpop", 1); E(mk("rpacked") - .1, "tagpop", 2); E(mk("rtap") - .2, "pat"); E(mk("rtap") + .25, "pat");
  E(mk("kwcell") + .1, "marker"); E(mk("kwcell") + .5, "tagpop", 1); E(mk("rall") - .1, "tagpop", 2); E(B("r106") + .1, "uhoh");
  E(LA("r107") + .2, "glow", 1); E(mk("rwow") + .1, "sparkle"); E(mk("kwbasic") + 2.45, "tagpop", 1); E(mk("kwmicroscope") + 2.45, "tagpop", 2);
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound */
  // ---- side by side: the two reserves (the clocks); the old deer fade (soft); the fawns; Basil's cheer; the family (traces, the ear circle);
  //      the daughter; Momo
  E(mk("sno") - .1, "tagpop", 1); E(mk("swith") - .1, "tagpop", 2); E(mk("sold") - .1, "tagpop", 1); E(mk("sstop") - .1, "tagpop", 2); E(mk("sone"), "marker");
  E(mk("sfawns") - .1, "tagpop", 1); E(mk("sfull") - .1, "tagpop", 2); E(mk("scont") - .1, "cheerhit");
  E(mk("sfamily") - .2, "tagpop", 1); E(mk("sdimples") - .2, "marker"); E(mk("sdimples") + .1, "tagpop", 2); E(mk("searlobes") - .5, "marker"); E(mk("searlobes") - .3, "tagpop", 3); E(mk("searlobes") + .1, "tagpop", 1);
  E(LA("s106") - .2, "tagpop", 1); E(mk("sdimples2") - .2, "marker"); E(mk("sdimples2") + .2, "tagpop", 2); E(mk("searlobes2") - .5, "marker"); E(mk("searlobes2"), "tagpop", 3); E(mk("sboth") + .1, "cheerhit");
  // ---- spot the mistake: Pip's easel (paper); the prompt; the ring; the strike and the green rewrite; Pip's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone"); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin");
  // ---- the answer: the card 3 stamp; the reserve's chips; the coin; Momo; Basil (rimshot)
  E(mk("a3") + .2, "stamp"); E(mk("aold") - .1, "tagpop", 1); E(mk("ano") - .1, "tagpop", 2); E(mk("coin") - .05, "coin");
  E(B("a104") + .1, "hmm"); E(B("a105") + .05, "rimshot");
  // ---- the payoff: the pinch (PLINK!), the chips, the newborns (a sparkle), his cheer
  E(mk("ypinch") + .95, "plip"); E(mk("ypinch2") - .1, "tagpop", 1); E(mk("ynew") - .1, "tagpop", 2); E(mk("ynew") + .1, "sparkle"); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 4; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
