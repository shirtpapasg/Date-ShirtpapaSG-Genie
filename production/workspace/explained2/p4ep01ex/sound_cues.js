// sound_cues.js: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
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
  // ---- the cold open: SQUEAK-SQUEAK! from the first frame (the cloth on the bell: soft squeaks); Momo's line; Pip's question (a soft pop);
  //      Basil's "Smart!" (a cheer hit); Pip's doubt (hmm); Heart arrives (a soft pop)
  E(.02, "softpop", 1); E(.08, "tagpop", 1); E(.35, "tagpop", 2); E(mk("obell") - .1, "tagpop", 1); E(B("o001") + .1, "rimshot"); E(B("o002") + .1, "softpop", 2); E(mk("osmart"), "cheerhit"); E(B("o004") + .1, "hmm"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the chips; the ?; the cards light; the lock-in; the picks
  E(mk("lupside") - .1, "tagpop", 1); E(mk("lchain") - .1, "tagpop", 2); E(mk("lturns") - .1, "softpop", 2); E(mk("lwhat") - .1, "tagpop", 3);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .05, "hmm"); E(B("p102") + .1, "rimshot"); E(B("p103") + .1, "cheerhit");
  // ---- ZOOM IN! (move 1): the whoosh; the outline trace, the parts glowing; the pedals and the front gear; the chain; the brakes; Momo's
  //      question; the bell (TING-TING!: the bell itself)
  E(mk("move") - .02, "whooshbig"); E(TL.lines.z102.t + .1, "marker"); [0, 1, 2, 3, 4, 5, 6, 7, 8].forEach((i) => E(mk("kwparts") + .3 + i * .22, "tagpop", i % 3 + 1));
  E(mk("kwsystem") + 2.4, "tagpop", 1); E(mk("kwparts") + 2.3, "tagpop", 2);
  E(TL.lines.z103.t + .3, "marker"); E(TL.lines.z103.t + .5, "tagpop", 1); E(mk("zpush") - .1, "tagpop", 2); E(mk("zpush") + .2, "marker"); E(mk("kwfunction") + 2.4, "tagpop", 3);
  E(mk("zchain") - .1, "marker"); E(mk("zchain") + .1, "tagpop", 1); E(mk("zback") - .1, "tagpop", 2); E(mk("zwheel") - .1, "tagpop", 3);
  E(mk("zbrakes") - .1, "marker"); E(mk("zbrakes"), "tagpop", 1); E(mk("zstop") - .1, "tagpop", 2);
  E(B("z106") + .1, "hmm"); E(mk("zbell") - .1, "tagpop", 1); E(mk("zbell") + .1, "marker"); E(mk("zwarns") + .1, "bellting"); E(mk("zwarns") + .45, "bellting"); E(mk("zwarns") - .1, "tagpop", 2);
  // ---- the ride (move 2): the Sparkle Warp SHRINK in; the link; CLUNK! CLUNK! (the teeth); WHIRR! (the back gear); the wheel; the team; the POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */ E(mk("roily") - .1, "tagpop", 1);
  E(mk("rpush") - .1, "tagpop", 1); E(mk("rteeth"), "stamp"); E(mk("rteeth") - .1, "tagpop", 2); E(mk("rpull") + .5, "stamp");
  E(mk("rback") - .1, "tagpop", 1); E(mk("rturning"), "whoosh"); E(mk("rjoined") - .1, "tagpop", 1); E(mk("rwheel") - .1, "tagpop", 2); E(mk("rturns") - .1, "tagpop", 3);
  E(TL.lines.r106.t + .2, "tagpop", 1); E(B("r106") + .1, "cheerhit");
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound (after Pip's voiced "POP!") */
  E(mk("kwwork") + 2.4, "tagpop", 1); E(mk("kwinteract") + 2.0, "tagpop", 2);
  // ---- side by side: the three panels (traces); the body (the organs light); the plant; the two bikes; Momo; Pip
  E(mk("sside") - .1, "tagpop", 1); ["sbike", "sbody", "splant"].forEach((k, i) => { E(mk(k) - .15, "marker"); E(mk(k) - .15, "tagpop", i + 1); });
  E(TL.lines.s102.t + .2, "tagpop", 1); E(mk("smany") - .1, "tagpop", 2); E(mk("srun") - .1, "tagpop", 1); E(mk("seat") - .1, "tagpop", 2); E(mk("sbreathe") - .1, "tagpop", 3);
  ["sroots", "sstem", "sleaves"].forEach((k, i) => { E(mk(k) - .1, "marker"); E(mk(k) - .1, "tagpop", i + 1); }); E(TL.lines.s103.t + .2, "tagpop", 1); E(mk("sjob") - .1, "tagpop", 2);
  E(TL.lines.s104.t, "tagpop", 1); E(TL.lines.s104.t + .3, "tagpop", 2); E(mk("sstops") - .1, "tagpop", 3);
  E(mk("smoves") - .1, "tagpop", 1); E(mk("ssafe") - .1, "tagpop", 2); E(B("s105") + .1, "hmm"); E(mk("sbrakes") - .1, "tagpop", 1); E(mk("sstop") - .1, "tagpop", 2);
  // ---- spot the mistake: Pip's easel (paper); the prompt; the ring; the strike and the green rewrite; Pip's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + .9, "bellting");
  E(B("n105") + .1, "sadtrombone"); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin");
  // ---- the answer: the card 3 stamp; the pedals spin (WHIRR!), the back wheel still, the chain's empty path traced; the coin; Basil; Momo
  E(mk("a3") + .2, "stamp"); E(mk("aspin") - .1, "tagpop", 1); E(mk("aspin") + .1, "whoosh"); E(mk("astill") - .1, "tagpop", 2); E(mk("achain") - .1, "marker"); E(mk("ajoins") - .2, "tagpop", 3); E(mk("coin") - .05, "coin");
  E(mk("afreely") - .2, "cheerhit"); E(B("a105") + .05, "rimshot");
  // ---- the payoff: the chain going back on (a soft pop, the chip), WHIRRR! as the back wheel spins, the chip, her cheer
  E(mk("yhook") + .1, "softpop", 1); E(mk("yhook") + .3, "tagpop", 1); E(mk("ychain") - .1, "tagpop", 2); E(mk("yspins") - .1, "whoosh"); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 4; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
