// sound_cues.js: P4 EP11 Explained "How to Measure Volume" (30 Nov 2026), built on P4 EP10's. Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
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
  // ---- the hook: the slam; the rock goes in (SPLOOSH!); the chips (soft pops); Basil's ruler (a rimshot), Pip's "which side?" (hmm)
  E(0, "glow", 0); E(.05, "slam", 0); E(splashAt, "splash"); E(.7, "softpop", 0); E(1.1, "softpop", 1);
  E(B("p001") + .08, "rimshot"); E(B("p002") + .08, "hmm");
  // ---- the pick: 50 mℓ (a marker); the rock lowered in (SPLOOSH!); 80 mℓ; the cards pop; the lock-in (silent but for the ticks, the bell
  //      and the stamp); the picks
  E(mk("w50") - .1, "marker"); { const lo = mk("lower") - .1; for (let u = 0; u < 2; u += .02) if (lerp(-640, -250, eio(clamp(u / 1.5))) + RK.ry >= cylY(50)) { E(lo + u, "splash"); break; } }
  E(mk("w80") - .2, "tagpop", 1); ["c1", "c2", "c3"].forEach((k, i) => E(mk(k) - .1, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .05, "rimshot"); E(B("p103") + .05, "boing");
  // ---- ZOOM IN! (move 1): the whoosh; volume (the outline traced); the cylinder (a trace up its side), mℓ; the cube; the marks (TICK-TICK!);
  //      the curved surface; eye level; the eye moving (WOBBLE!)
  E(mk("move") - .02, "whooshbig"); E(mk("vspace") - .2, "marker"); E(mk("occupies") - .2, "softpop", 1);
  E(mk("kwmc") + .2, "marker"); E(mk("liquid") - .2, "softpop", 2); E(mk("kwml") + .1, "tagpop", 1);
  E(mk("onemil") - .3, "softpop", 3); E(mk("kwcc") + 2.2, "softpop", 4); E(mk("kwcc") + 2.4, "tagpop", 2);
  E(mk("step") - .2, "softpop", 0); E(mk("step"), "tagpop", 1); for (let i = 0; i < 6; i++) E(mk("count") - .1 + i * .3, "softtick");
  E(mk("curved0") - .1, "boing"); E(mk("curved") - .2, "tagpop", 2); E(mk("bottom") - .1, "marker"); E(mk("bottom") + .2, "softpop", 5);
  E(mk("eye") - .2, "softpop", 0); E(mk("eye") + .1, "marker"); E(mk("withwater") - .2, "softpop", 1);
  E(mk("above") - .2, "whiff"); E(mk("above") + .1, "sproing"); E(mk("below") - .2, "whiff"); E(mk("soon") - .2, "softpop", 2);
  // ---- the ride (move 2): SHRINK! onto the rock; down into the water (SPLOOSH!); the swirl; the water up the gaps; GLUG!; DING! at 80; POP!
  E(mk("shrinkmove") - .02, "shrink"); E(mk("shrinkmove") + .05, "bloop");
  E(rideSplash(), "splash"); E(B("r102") + .1, "hmm"); E(mk("moving"), "bubble"); E(mk("occ2") - .2, "softpop", 1); E(mk("pushes") + .1, "trickle");
  E(mk("up") - .3, "glug"); E(mk("up") + .1, "glug", 1); E(mk("fully") - .2, "softpop", 2); E(mk("newlvl") - .1, "tagpop", 1); E(mk("newlvl") + .2, "bellting");
  E(mk("displaces") - .2, "marker"); E(mk("displaces"), "tagpop", 2); E(mk("pop") + .2, "bloop", 1); E(mk("pop") + .3, "boing");
  // ---- side by side: the eyes; the lines of sight (markers); before and after; the sum; the big and small rocks (SPLOOSH! SPLOSH!); the labels
  [0, 1, 2].forEach((i) => E(LA("s101") + .2 + i * .25, "softpop", i)); E(mk("s3eyes") - .2, "softpop", 3);
  E(mk("sabove") - .1, "marker"); E(mk("sbelow") - .1, "marker"); E(mk("seye") - .1, "marker"); E(mk("seye") + .3, "bellting");
  E(mk("before") - .2, "softpop", 0); E(mk("s50") - .2, "marker"); E(mk("s80") - .2, "marker"); E(mk("s80"), "softpop", 1);
  E(A("s104") + .15, "tagpop", 1); E(mk("s30") + .1, "tagpop", 2); E(mk("s30") + .8, "softpop", 3); E(B("s104") + .1, "cheerhit");
  E(bsEntry(mk("big") - .1, 1), "splash"); E(bsEntry(mk("small") - .1, .62), "splashsmall"); E(mk("big") - .1, "softpop", 2); E(mk("small") - .1, "softpop", 3);
  E(mk("more") - .2, "marker"); E(mk("more") + .1, "marker"); E(mk("bigger") - .2, "tagpop", 1); E(mk("bigger") + .3, "tagpop", 2);
  // ---- spot the mistake: Momo's easel (paper); the prompt (slam, the arms pop); the ring (ticks, the bell, the stamp); the strike (a marker
  //      scribble) and the green rewrite (a soft chime); Momo's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + .8, "bellting");
  E(B("n105") + .1, "sadtrombone"); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin");
  // ---- the answer: the card 3 stamp; the labels; the coin; Basil (oops), Pip
  E(mk("thirty") - .05, "stamp"); E(mk("a80") - .2, "softpop", 1); E(mk("a50") - .2, "softpop", 2); E(mk("coin") - .05, "coin"); E(B("a104") + .1, "sadtrombone"); E(A("a105") + .3, "tagpop", 1);
  // ---- the words (a soft paper sound); the close: the read-along chimes, the count-in, the BLAST and confetti
  E(S.words.t0 + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti");
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
