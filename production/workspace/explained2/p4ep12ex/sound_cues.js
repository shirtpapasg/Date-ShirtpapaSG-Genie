// sound_cues.js: P4 EP12 Explained "Hypothesis and Fair Test" (30 Nov 2026), built on P4 EP11's. Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the hook, the welcome, the pick, the picks, the answer · lite: ZOOM IN! (its Mark Sentence cards too), side
//   by side, the spot the mistake · the micro-world pad ALONE: the ride · the answer's Mark Sentence card: theme · silence: the lock-in and the
//   arms-crossed ring (ticks, the bell, LOCKED IN!) · calm: the close · the BLAST on "Now you know!"
// Comic sounds on the humour bus, each in a gap or on its sound-word, never on a word; label pops and red-trace markers are soft.
// The key-word shelf: the "term" chime as each key word pops large (s3.js KW). Each Mark Sentence card: a soft paper sound as it flies in.
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => TL.marks[k];
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  const W = (id) => TL.lines[id].words, A = (id) => W(id)[0].a, B = (id) => W(id)[W(id).length - 1].b;
  const ring = (r0, d) => { for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); };
  // ---- the beds
  add("theme", .05, S.pick.t1 + .2); add("deck", (B("h001") + A("h002")) / 2, S.welcome.t1);
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.zoom.t0 + .1, S.ride.t0 + 1.0); add("wonder", S.ride.t0 + 1.2, mk("pop") + .6);
  add("lite", S.side.t0 + .3, mk("ring0s") - .4); add("lite", mk("bells") + .8, S.spot.t1 + .2);
  add("theme", S.answer.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, S.nyk.t0 + 3);
  // ---- the hook: the slam; the chips (soft pops); the squish; Momo's SPLAT (a squelch, a flump), her oops (the sad trombone)
  E(0, "glow", 0); E(.05, "slam", 0); E(mk("ball") - .1, "softpop", 0); E(mk("squash") - .1, "squelch"); E(mk("squash"), "softpop", 1);
  E(mk("splat") + .05, "squelch"); E(mk("splat") + .1, "flump"); E(B("p001") + .08, "sadtrombone");
  // ---- the pick: 50 g (a marker, a tag); squish (MASS pops); the cards pop; the lock-in (silent but for the ticks, the bell and the stamp)
  E(mk("g50") - .15, "marker"); E(mk("g50"), "tagpop", 1); E(mk("lsquash") + .05, "squelch"); E(mk("lsquash") + .3, "softpop", 2);
  ["c1", "c2", "c3"].forEach((k, i) => E(mk(k) - .1, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .05, "rimshot"); E(B("p103") + .05, "hmm");
  // ---- ZOOM IN! (move 1): the whoosh; the plan board (chips); hypothesis (its chips); Basil's thought; fair test, the variable (the red
  //      traces round the ball and the pancake); kept the same; the result (the display traced, the digits flickering); Momo's WHY; the line
  E(mk("move") - .02, "whooshbig"); E(mk("guess") - .2, "softpop", 0); E(mk("plan") - .2, "softpop", 1);
  E(mk("think") - .2, "softpop", 2); E(mk("know") - .2, "softpop", 3); E(A("z104") + .4, "paper");
  E(mk("kwvar") + 2.4, "softpop", 4); E(mk("thing") - .2, "softpop", 0); E(mk("shape") - .2, "tagpop", 1); E(mk("shape") - .1, "marker"); E(mk("shape") + .3, "marker");
  E(mk("keep") - .2, "tagpop", 2); E(mk("kplas") - .2, "softpop", 1); E(mk("kbal") - .2, "softpop", 2);
  E(mk("zmass") - .2, "marker"); E(mk("zmass") - .2, "softpop", 3); E(mk("kwres") + 2.3, "tagpop", 1); E(B("z109") + .1, "hmm");
  E(LA("z110"), "softpop", 0); E(LA("z110") + .2, "softpop", 1); E(mk("caused") - .3, "marker"); E(mk("caused") + .6, "bellting");
  // ---- the ride (move 2): SHRINK! onto the ball; the rolling pin rolls in (a low rumble), SQUASH! (a squelch); WHEEE! (the slide);
  //      the outline traced; BEEP! on the pan; POP! back to size
  E(mk("shrinkmove") - .02, "shrink"); E(mk("shrinkmove") + .05, "bloop"); E(B("r102") + .1, "hmm"); E(LA("r102") + .2, "rollrumble");
  E(mk("hold") + .35, "squelchslow"); E(mk("hold") + .4, "flump"); E(LA("r104") + .3, "whiff"); E(LA("r104") + .5, "skid");
  E(mk("falls") - .2, "softpop", 1); E(mk("added") - .2, "softpop", 2); E(mk("falls"), "marker");
  E(LA("r107") + 1.1, "flump"); E(LA("r107") + 1.2, "beep"); E(LA("r107") + 1.4, "marker"); E(mk("pop") + .1, "bloop", 1); E(mk("pop") + .2, "boing");
  // ---- side by side: the two displays traced; the outlines; Momo's 45 g (the trace), her missing piece (traced), the two changes, the
  //      cubes (traced, 3 cm), the two readings, BOING!, Basil's oops
  E(mk("sball") - .1, "marker"); E(mk("span") - .1, "marker"); E(mk("smass") - .2, "tagpop", 1); E(mk("sshape") - .2, "marker"); E(mk("sshape"), "tagpop", 2);
  E(mk("s45"), "marker"); E(B("s103") + .1, "cheerhit"); E(mk("piece") - .2, "marker"); E(mk("piece") + .3, "softpop", 3);
  E(mk("two") - .2, "tagpop", 1); E(mk("two") + .2, "softpop", 1); E(mk("notfair") - .3, "tagpop", 2);
  E(mk("cubes") - .2, "softpop", 0); E(mk("wood") - .2, "softpop", 1); E(mk("size") - .2, "marker"); E(mk("size"), "marker"); E(mk("size") + 1.1, "tagpop", 1);
  E(B("s107") + .05, "rimshot"); E(mk("c45") - .1, "marker"); E(mk("c15") - .1, "marker"); E(mk("c15") + .25, "boing"); E(mk("made") - .2, "tagpop", 2); E(B("s109") + .1, "sadtrombone");
  // ---- spot the mistake: Basil's easel (paper); the prompt (slam, the arms pop); the ring (ticks, the bell, the stamp); the strike (a marker
  //      scribble) and the green rewrite (a soft chime); Basil's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + .9, "bellting");
  E(B("n105") + .1, "sadtrombone"); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin");
  // ---- the answer: the card 1 stamp; the labels; the coin; Momo's cheer
  E(mk("same") - .05, "stamp"); E(mk("aadd") - .2, "softpop", 1); E(mk("ashape") - .2, "softpop", 2); E(mk("coin") - .05, "coin"); E(B("a104") + .1, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 4; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti");
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
