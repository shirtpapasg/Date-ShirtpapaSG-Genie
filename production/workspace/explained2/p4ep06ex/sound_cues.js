// sound_cues.js: P4 EP6 Explained "Digestion Part 1: Mouth, Gullet and Stomach" (29 Nov 2026), built on P4 EP5's. Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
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
  // ---- the hook: the glow and the slam; the spoon whooshes in; Pip's CHOMP!
  E(0, "glow", 0); E(.05, "slam", 0); E(.1, "whoosh"); E(B("p001") + .05, "snap"); E(B("p001") + .1, "rimshot");
  // ---- the pick: the cards pop; the lock-in (silent but for the ticks, the bell and the stamp); the picks
  ["c1", "c2", "c3"].forEach((k, i) => E(mk(k) - .1, "cardpop", i));
  { const r0 = mk("ring0"), d = mk("bell") - r0; for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp"); }
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i));
  // ---- ZOOM IN! (move 1): the whoosh; the definition (CRUNCH!, the bits slip in; BONK!); each part: a red-trace marker and a chime
  E(mk("move") - .02, "whooshbig"); E(mk("dword") - .2, "term");
  E(mk("brk") - .1, "clatter"); E(mk("brk") - .1, "snap"); E(mk("simp") - .1, "softpop", 0); E(mk("absorb") - .2, "softpop", 1); [0, 1, 2].forEach((i) => E(mk("absorb") + .4 + i * .25, "plip"));
  { const t0 = A("z105") - .2; E(t0 + .9, "bonk"); E(mk("toobig") - .1, "softpop", 2); E(mk("broken") - .1, "softpop", 3); }
  E(mk("teeth") - .3, "marker"); E(mk("teeth") - .1, "softpop", 1); E(mk("grind"), "clack"); E(mk("grind") + .2, "clack"); E(mk("grind") - .1, "softpop", 4);
  E(mk("saliva") - .3, "marker"); E(mk("saliva") + .4, "term"); E(mk("softens") - .1, "squelch");
  E(mk("starts") - .1, "softpop", 2); E(mk("begins") - .15, "sparkle");
  E(mk("tongue") - .3, "marker"); E(mk("tongue") - .1, "softpop", 3); E(mk("rolls") - .1, "roll");
  // ---- the ride (move 2): SHRINK! onto the bite; GULP!; the gullet (SQUEEZE!); SPLOOSH!; CHURN!; the bits; POP!
  E(mk("shrinkmove") - .02, "shrink"); E(mk("shrinkmove") + .05, "bloop");
  E(A("r103") + .2, "softpop", 0); E(mk("pushes") - .1, "rollrumble"); E(mk("swallow"), "gloop"); E(mk("swallow") + .08, "glug", 0);
  E(A("r104") + .2, "softpop", 1); E(mk("gullet") + .3, "term"); E(A("r105") + .1, "squelchslow"); E(mk("squeeze") - .2, "squelch"); E(mk("squeeze") + .6, "softpop", 2); E(mk("nodig") - .1, "softpop", 3);
  { const t0 = A("r107") - .2; E(A("r107") + .1, "softpop", 4); E(t0 + .85, "splash"); }
  E(A("r108") - .1, "bubble"); E(A("r109") + .1, "rollrumble"); E(A("r109") + .1, "bubble"); E(mk("smix") - .1, "softpop", 0); E(mk("juices") - .1, "softpop", 1);
  E(mk("continues") - .3, "tagpop", 1); E(mk("continues") - .1, "softpop", 2); E(mk("more") - .2, "softpop", 3);
  E(A("r112") - .3, "marker"); E(A("r112") + .4, "term"); E(A("r113") + .02, "boing");
  // ---- side by side: the two tubes; UH-OH!; the cubes (CHOP!, the counts); the juices
  E(mk("tubes") - .1, "softpop", 0); E(mk("sgul") - .3, "marker"); E(mk("sgul") - .1, "softpop", 1); E(mk("swind") - .3, "marker"); E(mk("swind") - .1, "softpop", 2);
  E(A("s104") + 1.1, "uhoh"); E(mk("wrong") - .1, "softpop", 3);
  E(mk("cube") - .4, "tagpop", 1); E(mk("cube") + .6, "softpop", 4); E(mk("cube") + 1.0, "softpop", 5);
  E(mk("cut"), "snip"); E(mk("cut") + .05, "clack"); E(mk("count") - .1, "softpop", 0); E(mk("count") + 1.3, "coin");
  E(A("s107") + .1, "cheerhit"); E(mk("surfaces") - .2, "softpop", 1); E(mk("surfaces") + .3, "softpop", 2); E(mk("sjuice") - .2, "pour", 0); E(B("s109") + .05, "cheerhit");
  // ---- the answer: the card 3 stamp; the notes; the coin; MUNCH!
  E(mk("amouth") - .05, "stamp"); E(mk("asal") - .1, "softpop", 0); E(mk("acont") - .1, "softpop", 1); E(mk("acont") + .5, "softpop", 2); E(mk("coin") - .05, "coin");
  E(A("a106") + .1, "clack"); E(A("a106") + .5, "clack"); E(B("a106") + .02, "squelch");
  // ---- the words (a soft paper sound); the close: the read-along chimes, the count-in, the BLAST and confetti
  E(S.words.t0 + .1, "paper");
  for (const id of ["hk_digestion", "hk_saliva", "hk_gullet", "hk_stomach"]) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti");
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) };
  function gapCutS(a, b, f = .5) { return B(a) + (A(b) - B(a)) * f; }
  function LA_(id) { return A(id); } })();
