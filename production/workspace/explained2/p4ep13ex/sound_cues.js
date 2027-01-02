// sound_cues.js: P4 EP13 Explained "Sources of Light" (30 Nov 2026), built on P4 EP12's. Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the hook, the welcome, the pick, the picks, the answer · lite: ZOOM IN! (its Mark Sentence cards too), side
//   by side, the spot the mistake · the micro-world pad ALONE: the ride · silence: the lock-in and the arms-crossed ring (ticks, the bell,
//   LOCKED IN!) · calm: the close · the BLAST on "Now you know!"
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
  // ---- the hook: the slam; the labels (soft pops); a sparkle on the mirror; Pip's CLICK! (the torch comes on), his relief (a soft chord)
  E(0, "glow", 0); E(.05, "slam", 0); [.5, .9, 1.3, 1.7].forEach((d, i) => E(A("h001") + d, "softpop", i)); E(A("h001") + .3, "sparkle");
  E(mk("click") + .05, "click"); E(mk("click") + .1, "glow", 1); E(B("p001") + .1, "warmchord");
  // ---- the pick: the night picture (a twinkle); the cards pop; the lock-in (silent but for the ticks, the bell and the stamp)
  E(LA("l102") - .1, "coldtwinkle"); ["c1", "c2", "c3"].forEach((k, i) => E(mk(k) - .1, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .1, "cheerhit"); E(B("p102") + .05, "rimshot"); E(B("p103") + .05, "hmm");
  // ---- ZOOM IN! (move 1): the whoosh; the chips; the bulb traced; the Sun, stars, lightning traced (CRACKLE!); Momo's WHAT; the torch,
  //      lamp, candle traced; Basil's FLASH!; the dark room (a lamp clicks on, a shing on the mirror); Pip's hmm; the firefly's BLINK!
  E(mk("move") - .02, "whooshbig"); E(mk("see") - .2, "softpop", 1);
  E(mk("zown") - .2, "marker"); E(mk("zsrc") - .2, "tagpop", 1); E(mk("people") - .2, "softpop", 2);
  E(mk("zsun") - .1, "marker"); E(mk("zstars") - .1, "sparkle"); E(mk("kwlit") + .05, "zip"); E(mk("kwlit") + .15, "bzzt");
  E(B("z106") + .1, "hmm"); E(mk("ztorch") - .1, "marker"); E(mk("zlamp") - .1, "marker"); E(mk("zcandle") - .1, "marker");
  E(LA("z108") + .3, "shing"); E(mk("zno") - .2, "softpop", 1); E(mk("bounce") - .4, "click"); E(mk("bounce") + .4, "sparkle"); E(mk("bounce") + .4, "softpop", 2);
  E(B("z110") + .1, "hmm"); E(LA("z111") + .25, "blip"); E(LA("z111") + 1.35, "blip");
  // ---- the ride (move 2): SHRINK! onto the firefly; BZZZ! (the wings: a flutter); BLINK! BLINK! (two blips); LIVING LIGHT (a marker, a
  //      tag); the twinkling tree (sparkle); the deep sea (bubbles); the landing and POP! back to size
  E(mk("shrinkmove") - .02, "shrink"); E(mk("shrinkmove") + .05, "bloop"); E(B("r102") + .1, "hmm"); E(LA("r103") + .2, "flutter"); E(LA("r103") + .25, "bzzt");
  E(mk("on1"), "blip"); E(mk("on2"), "blip", 1); E(mk("rown") - .2, "marker"); E(mk("living") - .2, "tagpop", 1);
  E(LA("r106") - .3, "sparkle"); E(mk("rnat") - .2, "softpop", 1); E(mk("nobody") - .2, "softpop", 2);
  E(gapCut("r107", "r108") + .1, "bubble"); E(mk("deep") - .2, "softpop", 1); E(mk("animals") - .2, "tagpop", 2);
  E(gapCut("r108", "r109") + .6, "flump"); E(mk("pop") + .1, "bloop", 1); E(mk("pop") + .2, "boing");
  // ---- side by side: the pairs traced; the column labels; firefly vs candle; the dark-box test (a lid thump), the peep holes, Basil's oops
  E(mk("ssun") - .1, "marker"); E(mk("slamp") - .1, "marker"); E(mk("slit") - .1, "marker"); E(mk("storch") - .1, "marker");
  E(mk("snat") - .1, "tagpop", 1); E(mk("sman") - .1, "tagpop", 2); E(mk("sff") - .1, "marker"); E(mk("scan") - .1, "marker");
  E(mk("box") - .2, "tagpop", 1); E(mk("bff") - .1, "softpop", 1); E(mk("bmir") - .1, "softpop", 2);
  E(mk("glows") - .1, "marker"); E(mk("seen") - .2, "softpop", 3); E(B("s107") + .1, "sadtrombone");
  // ---- spot the mistake: Pip's easel (paper); the prompt (slam, the arms pop); the ring (ticks, the bell, the stamp); the strike (a marker
  //      scribble) and the green rewrite (a soft chime); Pip's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + .9, "bellting");
  E(B("n105") + .1, "sadtrombone"); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin");
  // ---- the answer: the card 3 stamp; the notes; the coin; Momo's surprise; the sunbeam
  E(mk("aff") - .05, "stamp"); E(mk("amoon") - .1, "softpop", 1); E(mk("amir") - .1, "softpop", 2); E(mk("coin") - .05, "coin"); E(B("a104") + .1, "uhoh");
  E(mk("asun") - .3, "warmswell"); E(mk("next") - .2, "softpop", 1);
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 5; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti");
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
