// sound_cues.js: P4 EP2 Explained "Plant System: Where Does a Plant Get Its Food?" (30 Nov 2026), built on P4 EP1's (the same beds; the events re-cued). Earlier: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026), built on P4 EP22's (the same beds; the events re-cued). Earlier: P4 EP22 Explained "Expansion and Contraction" (30 Nov 2026), built on P4 EP21's (the same beds; the events re-cued). Earlier: P4 EP21 Explained "Conductors of Heat" (30 Nov 2026), built on P4 EP20's (the same beds; the events re-cued). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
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
  // ---- the cold open: SQUISH! from the first frame (the biscuit pushed into the soil: a soft squelch, again on "biscuit"); Pip's question (a soft
  //      pop); Momo's doubt (hmm); Pip's thirsty idea (hmm); Heart arrives (a soft pop)
  E(.02, "softpop", 1); E(.06, "squelch"); E(mk("obiscuit") - .1, "squelch"); E(B("o001") + .1, "rimshot"); E(B("o002") + .1, "softpop", 2); E(B("o003") + .1, "hmm"); E(B("o004") + .1, "softpop", 1); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the chip; the ?; the cards light; the lock-in; the picks
  E(mk("lneeds") - .1, "tagpop", 1); E(mk("lwhere") - .1, "tagpop", 3);
  [mk("c1") - .1, mk("c2") - .1, mk("c3") - .1].forEach((t, i) => E(t, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .05, "cheerhit"); E(B("p102") + .1, "rimshot"); E(B("p103") + .1, "hmm");
  // ---- ZOOM IN! (move 1): the whoosh; the outline trace, the parts glowing; the leaves (traced, labelled); the underside (gases); the stem;
  //      the see-through stem; Basil's question; the roots; the root tip
  E(mk("move") - .02, "whooshbig"); E(LA("z102") + .1, "marker"); E(mk("zsystem") - .1, "tagpop", 1); [0, .5, 1.0].forEach((d, i) => E(mk("zjob") - .1 + d, "tagpop", i + 1));
  E(mk("kwleaves") + .2, "marker"); E(mk("kwleaves") + .5, "tagpop", 1); E(mk("zfood") + .1, "tagpop", 2); E(mk("zlight") - .1, "tagpop", 3);
  E(mk("zopen") - .1, "tagpop", 1); E(mk("zgases") - .1, "tagpop", 2); E(mk("zgases") + .3, "tagpop", 3);
  E(mk("kwstem") + .1, "marker"); E(mk("kwstem") + .3, "tagpop", 1); E(mk("zupright") - .1, "tagpop", 2); E(mk("zlight2") - .1, "tagpop", 3);
  E(mk("zwater") - .1, "tagpop", 1); E(mk("zfood2") - .1, "tagpop", 2); E(mk("zall") + .2, "tagpop", 3);
  E(B("z107") + .1, "hmm"); E(mk("kwroots") + .1, "marker"); E(mk("kwroots") + .4, "tagpop", 1); E(mk("zfirm") - .1, "tagpop", 2); E(mk("zfirm") + .3, "tagpop", 3);
  E(mk("kwmineral") + 2.55, "tagpop", 1); E(mk("kwmineral") + 2.75, "tagpop", 2); E(mk("kwmineral") + 2.95, "tagpop", 3);
  // ---- the ride (move 2): the Flow Rush SHRINK in; the root tip; SLURP! (the root takes the drop in); WHOOSH! up the stem; up into a leaf;
  //      TWINKLE! (food made); the food to all parts; the POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */ E(mk("rroot") - .1, "tagpop", 1);
  E(mk("rabsorbs") - .1, "tagpop", 1); E(mk("rabsorbs") + .3, "slurp"); E(mk("rsalts") - .1, "tagpop", 2);
  E(mk("rup") - .05, "whoosh"); E(mk("rtransports") - .1, "tagpop", 1); E(mk("rleaves") - .1, "tagpop", 2);
  E(mk("rlight") - .1, "tagpop", 1); E(mk("rfood") - .1, "tagpop", 2); E(mk("rfood") + .1, "sparkle");
  E(mk("rfood2") - .1, "tagpop", 1); E(mk("rall") - .1, "tagpop", 2); E(mk("rall") + .3, "tagpop", 3);
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound (after Pip's voiced "POP!") */
  // ---- side by side: the three panels (traces, chips); Basil (hmm); the soil vs the leaves; Momo
  E(mk("sside") - .1, "tagpop", 1); ["sroots", "sstem", "sleaves"].forEach((k, i) => { E(mk(k) - .15, "marker"); E(mk(k) - .15, "tagpop", i + 1); });
  [0, 1, 2].forEach((i) => E(mk("sjobs") - .2 + i * .25, "tagpop", i % 3 + 1)); E(B("s102") + .1, "hmm");
  E(mk("ssoil") - .15, "marker"); E(mk("ssoil") - .15, "tagpop", 1); E(mk("ssoil") + .25, "tagpop", 2); E(mk("sleaves2") - .15, "marker"); E(mk("sleaves2") - .15, "tagpop", 3); E(mk("smade") - .1, "tagpop", 1);
  E(mk("ssystem") - .1, "tagpop", 2);
  // ---- spot the mistake: Momo's easel (paper); the prompt; the ring; the strike and the green rewrite; Momo's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + 1.3, "bellting");
  E(B("n105") + .1, "sadtrombone"); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin");
  // ---- the answer: the card 1 stamp; the leaf's FOOD chip, the specks; BUDDY SNACK; the coin; Pip; Basil (RIMSHOT)
  E(mk("a1") + .2, "stamp"); E(mk("afood") - .1, "tagpop", 1); E(mk("afood") + .2, "sparkle"); E(mk("alight") - .1, "tagpop", 2); E(mk("abisc") - .1, "tagpop", 3); E(mk("coin") - .05, "coin");
  E(B("a104") + .1, "cheerhit"); E(B("a105") + .05, "rimshot");
  // ---- the payoff: the soil biscuit into the bin (PLOP!), IN THE SUN, SPLOSH! (the watering), CRUNCH! (his own biscuit), his cheer
  E(mk("ybin") + .3, "tagpop", 1); E(mk("ybin") + 1.4, "flopsoft"); E(mk("ylight") - .1, "tagpop", 2); E(mk("ywater") - .1, "tagpop", 3); E(mk("ywater") + .1, "splashsmall"); E(mk("ymine") + .05, "snap"); E(B("y101") + .15, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 4; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
