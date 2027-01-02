// sound_cues.js: P4 EP14 Explained "How Do We See?" (30 Nov 2026), built on P4 EP13's. Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the hook, the welcome, the pick, the picks, the answer · lite: ZOOM IN! , side by side, the spot the mistake
//   · the micro-world pad ALONE: the ride (its Mark Sentence card too) · silence: the lock-in and the arms-crossed ring (ticks, the bell,
//   LOCKED IN!) · calm: the close · the BLAST on "Now you know!"
// Comic sounds on the humour bus, each in a gap or on its sound-word, never on a word; label pops and red traces / rays are soft markers.
// The key-word shelf: the "term" chime as each key word pops large (s3.js KW). Each Mark Sentence card: a soft paper sound as it flies in.
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => TL.marks[k];
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  const W = (id) => TL.lines[id].words, A = (id) => W(id)[0].a, B = (id) => W(id)[W(id).length - 1].b;
  const ring = (r0, d) => { for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); };
  // ---- the beds
  add("theme", .05, S.pick.t1 + .2);
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.zoom.t0 + .1, S.ride.t0 + 1.0); add("wonder", S.ride.t0 + 1.2, S.side.t0 - .2);
  add("lite", S.side.t0 + .3, mk("ring0s") - .4); add("lite", mk("bells") + .8, S.spot.t1 + .2);
  add("theme", S.answer.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, S.nyk.t0 + 3);
  // ---- the hook: the slam; the dark; CLICK! the lamp on (a glow); the sealed box (the stopwatch ticks softly), its chips
  E(.05, "slam", 0); E(mk("click") + .12, "click"); E(mk("click") + .16, "glow", 1); E(B("p001") + .1, "hmm");
  E(LA("h005") - .1, "softpop", 1); for (let s = 0; s < 4; s += 1) E(LA("h005") + .4 + s, "softtick"); E(mk("nothing") - .2, "softpop", 2); E(mk("total") - .2, "tagpop", 1);
  // ---- the pick: the cards pop; the lock-in (silent but for the ticks, the bell and the stamp); the picks
  ["c1", "c2", "c3"].forEach((k, i) => E(mk(k) - .1, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .05, "rimshot"); E(B("p102") + .1, "cheerhit"); E(B("p103") + .05, "hmm");
  // ---- ZOOM IN! (move 1): the whoosh; the rays going into the eye; the lamp traced; DIRECTLY's ray; the book in the dark; BOING!; the
  //      reflected light into the eye; Basil's surprise; the ✗ and ✓; Momo's question
  E(mk("move") - .02, "whooshbig"); E(mk("enters") - .3, "marker"); E(mk("zobj") - .2, "softpop", 1); E(mk("enters") - .3, "tagpop", 2);
  E(mk("kwsrc") - .1, "marker"); E(mk("zent") - .2, "marker"); E(mk("zent") + .7, "shing");
  E(LA("z104") - .1, "softpop", 1); E(mk("zno") - .2, "tagpop", 2);
  E(mk("bounce") - .6, "marker"); E(mk("bounce") + .15, "boing"); E(mk("zrefl") - .2, "tagpop", 1);
  E(mk("kwrl") - .1, "marker"); E(mk("kwrl") + .9, "shing"); E(mk("zsee") - .2, "softpop", 2);
  E(B("z107") + .1, "uhoh"); E(LA("z108") - .1, "softpop", 1); E(mk("into") - .2, "tagpop", 2); E(mk("never") - .2, "softpop", 3); E(B("z109") + .15, "hmm");
  // ---- the ride (move 2): SHRINK! onto the beam; WHOOSH! across space; the Moon (a cold twinkle); BOINK! off the Moon; down to Earth; DING!
  //      into the child's eye; the landing and POP! back to size
  E(mk("shrinkmove") - .02, "shrink"); E(mk("shrinkmove") + .05, "bloop"); E(B("r102") + .1, "hmm"); E(LA("r103") + .2, "whoosh");
  E(B("r104") + .1, "cheerhit"); E(gapCut("r104", "r105") + .2, "coldtwinkle"); E(mk("rno") - .2, "softpop", 1);
  E(gapCut("r105", "r106") + .5, "bonk"); E(gapCut("r105", "r106") + .55, "sproing"); E(mk("rrefl") - .2, "softpop", 1); E(mk("earth") - .2, "softpop", 2);
  E(gapCut("r107", "r108") + .2, "marker"); E(gapCut("r107", "r108") + 1.6, "bellting"); E(mk("sees") - .2, "softpop", 2);
  E(gapCut("r108", "r109") + .1, "flump"); E(mk("pop") + .1, "bloop", 1); E(mk("pop") + .2, "boing");
  // ---- side by side: the two paths (markers); the Sun and the Moon traced; Basil; the bag (CLICK! the torch); strip vs cloth; the rays
  E(mk("slamp") - .2, "marker"); E(mk("sbook") - .2, "marker"); E(mk("ssun") - .1, "marker"); E(mk("smoon") - .1, "marker");
  E(B("s104") + .1, "rimshot"); E(mk("bag") - .2, "softpop", 1); E(mk("storch") - .1, "click"); E(mk("storch") + .1, "sparkle");
  E(mk("shiny") - .1, "marker"); E(mk("dull") - .1, "marker"); E(mk("kwref") - .1, "marker"); E(mk("kwref") + .9, "tagpop", 1); E(mk("kwref") + 1.3, "softpop", 2); E(mk("easy") - .2, "softpop", 3);
  // ---- spot the mistake: Momo's easel (paper); the prompt (slam, the arms pop); the ring (ticks, the bell, the stamp); the strike (a marker
  //      scribble) and the green rewrite (a soft chime); Momo's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + .9, "bellting");
  E(B("n105") + .1, "sadtrombone"); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin");
  // ---- the answer: the card 2 stamp; the path traced; the coin; Basil's oops; Pip's dark box
  E(mk("two") + .1, "stamp"); E(mk("alamp") - .2, "marker"); E(mk("abook") - .2, "marker"); E(mk("aeyes") - .2, "softpop", 1); E(mk("coin") - .05, "coin"); E(B("a104") + .1, "sadtrombone");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 4; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti");
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
