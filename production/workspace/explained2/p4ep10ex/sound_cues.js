// sound_cues.js: P4 EP10 Explained "How to Measure Mass" (30 Nov 2026), built on P4 EP9's. Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the hook, the welcome, the pick, the picks, the answer · lite: ZOOM IN!, side by side, the spot the mistake,
//   the words · the micro-world pad ALONE: the ride · silence: the lock-in and the arms-crossed ring (ticks, the bell, LOCKED IN!) · calm:
//   the close · the BLAST on "Now you know!"
// Comic sounds on the humour bus, each in a gap or on its sound-word, never on a word; label pops and red-trace markers are soft.
// The key-word shelf: the "term" chime as each key word pops large (s3.js KW).
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => TL.marks[k];
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  const W = (id) => TL.lines[id].words, A = (id) => W(id)[0].a, B = (id) => W(id)[W(id).length - 1].b;
  const ring = (r0, d) => { for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); };
  // ---- the beds
  add("theme", .05, S.pick.t1 + .2); add("deck", (B("h001") + A("h002")) / 2, S.welcome.t1);
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.zoom.t0 + .1, S.ride.t0 + 1.0); add("wonder", S.ride.t0 + 1.2, mk("pop") + .6);
  add("lite", S.side.t0 + .3, mk("ring0s") - .4); add("lite", mk("bells") + .8, S.spot.t1 + .2);
  add("theme", S.answer.t0 + .1, S.answer.t1 + .2); add("lite", S.words.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, S.nyk.t0 + 3);
  // ---- the hook: the slam; the chips (soft pops); Basil's "Easy." (a rimshot), Pip's "we'll see" (hmm)
  E(0, "glow", 0); E(.05, "slam", 0); E(.5, "softpop", 0); E(.8, "softpop", 1); E(1.1, "softpop", 2);
  E(B("p001") + .08, "rimshot"); E(B("p002") + .08, "hmm");
  // ---- the pick: the pump (PSHHH!); the cards pop; the lock-in (silent but for the ticks, the bell and the stamp); the picks
  E(mk("pumpq") + .3, "ropehiss"); ["c1", "c2", "c3"].forEach((k, i) => E(mk(k) - .1, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .05, "boing"); E(B("p103") + .05, "rimshot");
  // ---- ZOOM IN! (move 1): the whoosh; mass; grams and kilograms; the balance's display (a marker); rule 1 (zero), the zero error (BEEP!);
  //      rule 2 (the apple sets down: a soft tok); rule 3 (TICK-TICK... DING!); Pip's three rules
  E(mk("move") - .02, "whooshbig"); E(mk("matter") - .2, "softpop", 0); E(mk("object") - .2, "softpop", 1);
  E(mk("kilo") - .2, "softpop", 2); E(mk("thousand") - .2, "tagpop", 1); E(mk("number") - .1, "marker");
  E(mk("rule1") - .2, "tagpop", 2); E(mk("zero1") - .2, "marker"); E(mk("kwze") + 2.2, "softpop", 3);
  E(mk("tare") - .2, "softpop", 4); E(mk("tare") + .35, "beep"); E(mk("zero2") - .1, "softpop", 5);
  E(mk("rule2") - .2, "tagpop", 1); E(mk("gently") + .85, "tok"); E(mk("middle") - .2, "marker");
  E(mk("rule3") - .2, "tagpop", 2); for (let i = 0; i < 6; i++) E(A("z109") + .3 + i * .22, "softtick"); E(mk("stops") + .3, "bellting"); E(mk("readit") - .2, "softpop", 0);
  E(mk("pz") - .15, "softpop", 1); E(mk("pm") - .15, "softpop", 2); E(mk("pw") - .15, "softpop", 3); E(B("z110") + .1, "cheerhit");
  // ---- the ride (move 2): SHRINK! into the pump; PSHHH! (the piston); WHOOSH! (the valve); inside the ball; PSHHH! (another push); MORE AIR, MORE MASS; POP!
  E(mk("shrinkmove") - .02, "shrink"); E(mk("shrinkmove") + .05, "bloop");
  E(mk("push") + .2, "ropehiss"); E(mk("push") + .9, "softpop", 0); E(mk("valve") + .2, "whoosh"); E(B("r104") + .1, "boing");
  E(mk("already") - .2, "softpop", 1); E(mk("another") - .2, "ropehiss"); E(B("r106") + .1, "squeak");
  E(mk("adds") - .1, "tagpop", 1); E(mk("hasmass") - .3, "tagpop", 2); E(mk("pop") + .2, "bloop", 1); E(mk("pop") + .3, "boing");
  // ---- side by side: the readings (markers); the subtraction; the beaker; the water; the zero error; zeroed
  E(mk("soft") - .2, "marker"); E(mk("pumped") - .2, "marker"); E(B("s102") + .1, "cheerhit");
  E(mk("sadded") - .3, "softpop", 0); E(mk("subtract") - .2, "tagpop", 1); E(mk("subtract") + .4, "marker"); E(B("s104") + .1, "rimshot");
  E(mk("beaker") - .2, "softpop", 1); E(mk("r350") - .2, "marker"); E(mk("empty") - .2, "marker"); E(mk("r250") - .2, "tagpop", 2);
  E(mk("ze2") - .2, "softpop", 2); E(mk("r155") - .2, "marker"); E(mk("really") - .2, "marker"); E(mk("check") - .2, "tagpop", 1);
  // ---- spot the mistake: Pip's easel (paper); the prompt (slam, the arms pop); the ring (ticks, the bell, the stamp); the strike (a marker
  //      scribble) and the green rewrite (a soft chime); Pip's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("strike") + .65, "marker"); E(mk("strike") + 1.4, "bellting"); E(mk("vol") - .2, "softpop", 3);
  E(B("n105") + .1, "sadtrombone"); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin");
  // ---- the answer: the card 2 stamp; the reading; the coin; Momo and Basil
  E(mk("more") - .05, "stamp"); E(mk("added") - .2, "marker"); E(mk("added") + .9, "tagpop", 1); E(mk("coin") - .05, "coin"); E(B("a105") + .1, "rimshot");
  // ---- the words (a soft paper sound); the close: the read-along chimes, the count-in, the BLAST and confetti
  E(S.words.t0 + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti");
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
