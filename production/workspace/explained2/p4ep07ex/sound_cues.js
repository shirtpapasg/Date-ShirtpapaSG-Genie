// sound_cues.js: P4 EP7 Explained "Digestion Part 2: Small and Large Intestines" (29 Nov 2026), built on P4 EP6's. Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the hook, the welcome, the pick, the picks, the answer · lite: ZOOM IN!, side by side, the words ·
//   the micro-world pad ALONE: the ride · silence: the lock-in (ticks, the bell, LOCKED IN!) · calm: the close · the BLAST on "Now you know!"
// Comic sounds on the humour bus, each in a gap or on its sound-word, never on a word; label pops and red-trace markers are soft.
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => TL.marks[k];
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  const W = (id) => TL.lines[id].words, A = (id) => W(id)[0].a, B = (id) => W(id)[W(id).length - 1].b;
  // ---- the beds
  add("theme", .05, S.pick.t1 + .2); add("deck", (W("h001")[W("h001").length - 1].b + A("h002")) / 2, S.welcome.t1);
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.zoom.t0 + .1, S.ride.t0 + 1.0); add("wonder", S.ride.t0 + 1.2, mk("pop") + .2);
  add("lite", mk("pop") + 1.0, S.side.t1 + .2); add("theme", S.answer.t0 + .1, S.answer.t1 + .2); add("lite", S.words.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, S.nyk.t0 + 3);
  // ---- the hook: the glow and the slam; Pip's GURGLE!
  E(0, "glow", 0); E(.05, "slam", 0); E(.1, "whoosh"); E(B("p001") + .05, "squelchslow"); E(B("p001") + .3, "rimshot");
  // ---- the pick: the cards pop; the lock-in (silent but for the ticks, the bell and the stamp); the picks
  ["c1", "c2", "c3"].forEach((k, i) => E(mk(k) - .1, "cardpop", i));
  { const r0 = mk("ring0"), d = mk("bell") - r0; for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp"); }
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p103") + .05, "cheerhit");
  // ---- ZOOM IN! (move 1): the whoosh; each part: a red-trace marker and a chime; the unwinding; WHOOSH!; FIZZ!; the bits into the blood
  E(mk("move") - .02, "whooshbig"); E(mk("si") - .3, "marker"); E(mk("si") - .1, "softpop", 0); E(mk("si") + .3, "term");
  E(mk("long") - .1, "softpop", 1); E(mk("narrow") - .1, "softpop", 2); E(mk("coiled") - .1, "softpop", 3); E(mk("coiled") + .5, "ribbon");
  E(B("z104") + .05, "boing");
  E(mk("notshort") - .05, "whoosh"); E(mk("longer") - .1, "softpop", 4); for (let k = 1; k <= 4; k++) E(mk("notshort") - .2 + .9 + k * .25, "plip", k % 2);
  E(mk("juices") - .2, "pour", 0); E(mk("completed") - .1, "tagpop", 1); E(mk("completed") - .05, "blip");
  E(mk("absorbed") - .2, "softpop", 0); E(mk("blood") - .1, "softpop", 1); E(mk("walls") - .3, "marker"); [0, 1, 2].forEach((i) => E(mk("absorbed") + .4 + i * .3, "plip", i));
  E(mk("li") - .3, "marker"); E(mk("li") - .1, "softpop", 2); E(mk("li") + .3, "term");
  E(mk("water") - .2, "softpop", 3); E(mk("undig") - .1, "softpop", 4); [0, 1, 2].forEach((i) => E(mk("water") + .2 + i * .35, "plip", i));
  E(mk("waste") - .2, "softpop", 0);
  // ---- the ride (move 2): SHRINK! onto the bit; SWOOSH!; WHEEE!; FIZZ!; the bits into the blood; the skin; the wide tunnel; DRIP! DRIP!; POP!
  E(mk("shrinkmove") - .02, "shrink"); E(mk("shrinkmove") + .05, "bloop");
  E(A("r103") + .1, "whoosh"); E(A("r103") + .2, "softpop", 0); E(B("r104") + .05, "zip"); E(B("r104") + .1, "cheerhit");
  E(mk("finish") - .2, "pour", 1); E(mk("breaks"), "pour", 2); E(mk("breaks") + .1, "blip");
  E(mk("pass") - .2, "marker"); [0, 1, 2, 3].forEach((i) => E(A("r106") + .3 + i * .35, "plip", i)); E(mk("rblood") - .1, "softpop", 1);
  E(A("r107") + .1, "bubble"); E(mk("skin") - .2, "softpop", 2); E(mk("cant") - .2, "tagpop", 1);
  E(A("r109") + .3, "softpop", 3); E(mk("wide") - .1, "softpop", 4);
  E(mk("rwater") + .2, "plipslow"); E(mk("rwater") + .75, "plipslow"); E(mk("drier") - .2, "softpop", 0);
  E(mk("pop") + .07, "boing"); E(mk("pop") + .05, "bloop", 1);
  // ---- side by side: the widths; digested and undigested; the whole tube; the five parts
  E(mk("snarrow") - .3, "marker"); E(mk("snarrow") - .2, "softpop", 0); E(mk("swide") - .3, "marker"); E(mk("swide") - .2, "softpop", 1); E(B("s103") + .05, "cheerhit");
  E(mk("sdig") - .3, "softpop", 2); E(mk("sblood") - .1, "softpop", 3); E(mk("sundig") - .2, "softpop", 4); E(mk("swater") - .2, "softpop", 5);
  E(mk("whole") - .3, "sparkle"); E(mk("send") - .1, "softpop", 0);
  ["k1", "k2", "k3", "k4", "k5"].forEach((k, i) => { E(mk(k) - .1, "rise", i); });
  E(B("s108") + .1, "cheerhit");
  // ---- the answer: the card 2 stamp; the notes; the coin; Momo's oops
  E(mk("asi") - .05, "stamp"); E(mk("asto") - .1, "softpop", 1); E(mk("ali") - .1, "softpop", 2); E(mk("coin") - .05, "coin");
  E(B("a104") + .1, "sadtrombone");
  // ---- the words (a soft paper sound); the close: the read-along chimes, the count-in, the BLAST and confetti
  E(S.words.t0 + .1, "paper");
  for (const id of ["hk_small_intestine", "hk_large_intestine", "hk_absorbed", "hk_undigested_food"]) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti");
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) };
})();
