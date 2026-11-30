// sound_cues.js: P4 EP17 Explained "Shape of Shadows" (30 Nov 2026), built on P4 EP16's. Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the cold open, the welcome, the pick, the picks, the answer, the payoff · lite: ZOOM IN!, side by side, the spot the mistake
//   · the micro-world pad ALONE: the ride · silence: the lock-in and the arms-crossed ring (ticks, the bell, LOCKED IN!) · calm: the close
//   · the BLAST on "Now you know!"
// Comic sounds on the humour bus, each in a gap or on its sound-word, never on a word; label pops and red traces / rays are soft markers.
// The key-word shelf: the "term" chime as each key word pops large (s3.js KW). Each Mark Sentence card: a soft paper sound as it flies in.
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => TL.marks[k];
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  const W = (id) => TL.lines[id].words, A = (id) => W(id)[0].a, B = (id) => W(id)[W(id).length - 1].b;
  const ring = (r0, d) => { for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); };
  // ---- the beds
  add("theme", .05, S.pick.t1 + .2);
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.zoom.t0 + .1, S.ride.t0 - .2); add("wonder", S.ride.t0 + .2, S.side.t0 - .2);
  add("lite", S.side.t0 + .3, mk("ring0s") - .4); add("lite", mk("bells") + .8, S.spot.t1 + .2);
  add("theme", S.answer.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, S.nyk.t0 + 3); add("calm", A("h1306") - .6, TL.END);   /* the like and subscribe beat: the calm bed back under Heart's line to the end */
  // ---- the cold open (v4): TA-DA! from the first frame (the fanfare under Basil's first words); Pip's "always pointy" (a rimshot); Momo's
  //      "round moon?" (hmm); Heart arrives (a soft pop)
  E(.02, "tadaa"); E(B("o003") + .05, "rimshot"); E(B("o004") + .1, "hmm"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: the hat turns (a whoosh); the cards pop; the lock-in (silent but for the ticks, the bell and the stamp); the picks
  E(mk("ptip") - 1.35, "whoosh"); ["c1", "c2", "c3"].forEach((k, i) => E(mk(k) - .1, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .05, "rimshot"); E(B("p102") + .1, "cheerhit"); E(B("p103") + .05, "hmm");
  // ---- ZOOM IN! (move 1): the whoosh; the rays drawn (markers); the part that light shines onto (a tag); the triangle traced; the shadow
  //      traced; Momo's question; the round bottom and its shadow traced; Basil's shock; the hat turns
  E(mk("move") - .02, "whooshbig"); E(mk("move") + .8, "marker"); E(mk("zpart") - .25, "tagpop", 1);
  E(mk("zside") - .2, "softpop", 1); E(mk("ztri") - .3, "marker"); E(mk("ztri") + .1, "softpop", 2);
  E(LA("z104") - .1, "marker"); E(mk("kwtri") + .3, "softpop", 1);
  E(B("z105") + .1, "hmm"); E(mk("zcirc") - .3, "marker"); E(LA("z106") - .1, "softpop", 1); E(mk("kwcir") - .1, "marker"); E(mk("kwcir") + .2, "softpop", 2);
  E(B("z107") + .1, "flump"); E(gapCut("z107", "z108") + .4, "whoosh"); E(mk("zturn") - .2, "tagpop", 1); E(mk("zchange") - .2, "tagpop", 2);
  // ---- the ride (move 2): SHRINK! onto the rays; the tip ahead; BONK! two rays land on the sloping sides; the ring of stopped rays (markers);
  //      DING! on the wall; only the rays past the round edge; the circle traced; POP! back to size
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */ E(mk("rsmall") - .2, "softpop", 1);
  E(gapCut("r102", "r103") + .4, "bonk"); E(B("r103") + .1, "flump");
  for (let i = 0; i < 4; i++) E(gapCut("r103", "r104") + .2 + i * .3, "marker"); E(mk("rround") - .2, "softpop", 1); E(mk("rblocked") - .2, "tagpop", 2);
  E(gapCut("r104", "r105") + .25, "bellting"); E(mk("rpast") - .2, "softpop", 1); E(mk("rcircle") - .2, "marker"); E(mk("rcircle") - .1, "tagpop", 2);
  E(gapCut("r106", "r107") + .1, "flump"); { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound (after Pip's voiced "POP!") */
  // ---- side by side: the three panels pop and their shadows are traced; the balls; the lawn (the Sun); morning | late afternoon; noon; the
  //      Sun moving across the sky; the sundial
  [0, 1, 2].forEach((i) => { E(S.side.t0 + .2 + i * .5, "softpop", i); E(S.side.t0 + 1.0 + i * .85, "marker"); });
  E(gapCut("s101", "s102") + .9, "marker"); E(B("s102") + .1, "cheerhit"); E(mk("sturn") - .1, "softpop", 2);
  E(mk("ssun") - .2, "tagpop", 1); E(mk("smorn") - .2, "tagpop", 1); E(mk("slate") - .2, "tagpop", 2); E(mk("slong") - .2, "marker"); E(mk("slow") - .2, "softpop", 3);
  E(mk("snoon") - .2, "tagpop", 1); E(mk("sshort") - .3, "marker"); E(B("s105") + .1, "cheerhit");
  E(gapCut("s105", "s106") + .3, "whoosh"); E(mk("kwopp") + 2.2, "tagpop", 2);
  E(mk("stime") - .3, "marker"); E(mk("stime") - .1, "softpop", 1);
  // ---- spot the mistake: Momo's easel (paper); the prompt (slam, the arms pop); the ring (ticks, the bell, the stamp); the strike (a marker
  //      scribble) and the green rewrite (a soft chime); Momo's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + .9, "bellting");
  E(B("n105") + .1, "sadtrombone"); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin");
  // ---- the answer: the card 2 stamp; the rig (the round bottom, the circle traced); the coin; Basil's "I'll allow it" (a rimshot); Pip's oops then grin
  E(mk("two") + .1, "stamp"); E(mk("atip") - .2, "softpop", 1); E(mk("ablocks") - .2, "marker"); E(mk("coin") - .05, "coin"); E(B("a105") + .05, "rimshot"); E(B("a104") + .1, "cheerhit");
  // ---- the payoff (v4): the hat turns (a whoosh), TA-DA! (the fanfare, in the gap before Basil's line), his "A moon!" (a cheer hit)
  E(mk("yturn"), "whoosh"); E(mk("ytada"), "tadaa"); E(B("y101") + .1, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 4; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
