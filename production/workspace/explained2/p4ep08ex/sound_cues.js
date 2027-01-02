// sound_cues.js: P4 EP8 Explained "What Is Matter? Is Air Matter?" (29 Nov 2026), built on P4 EP7's (GLITCH's gag sounds from P4 EP4's). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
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
  // ---- the hook: the slam; the one GLITCH gag: he rolls in (whirr, his fanfare), BEEP-BOOP! and the scanner, the rimshot, WHIRR! off
  E(0, "glow", 0); E(.05, "slam", 0); E(.1, "bubble");
  E(mk("gin"), "whirr"); E(mk("gin") + .1, "glitchfan2"); E(A("g001") - .3, "beepboop"); E(A("g001") - .1, "scanner"); E(mk("nothing") + .5, "smugding");
  E(B("g002") + .08, "rimshot"); E(A("g003") - .2, "scanner"); E(mk("roll") + .1, "whirr");
  // ---- the pick: the cup goes in (a soft splash); the cards pop; the lock-in (silent but for the ticks, the bell and the stamp); the picks
  E(mk("push") + .9, "splashsmall");
  ["c1", "c2", "c3"].forEach((k, i) => E(mk(k) - .1, "cardpop", i));
  { const r0 = mk("ring0"), d = mk("bell") - r0; for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp"); }
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p103") + .05, "cheerhit");
  // ---- ZOOM IN! (move 1): the whoosh; MATTER slams; the two chips; BONK!; the block and the water; the rim (marker); AIR (marker, chime)
  E(mk("move") - .02, "whooshbig"); E(mk("matter") - .3, "slam", 1); E(mk("matter") + .1, "term");
  E(mk("mass") - .2, "softpop", 0); E(mk("occupies") - .2, "softpop", 1);
  E(mk("takes") - .2, "softpop", 2); E(mk("twothings") - .3, "whoosh"); E(mk("twothings") + .4, "bonk"); E(mk("once") - .4, "softpop", 3);
  E(mk("wooden") - .2, "softpop", 4); E(mk("zwater") - .2, "softpop", 5); E(B("z107") + .05, "boing");
  E(mk("look") - .3, "sparkle"); E(mk("rim") - .4, "marker"); E(mk("rim") - .3, "softpop", 0); E(mk("already") - .2, "softpop", 1);
  E(mk("air") - .2, "marker"); E(mk("air") - .1, "tagpop", 1); E(mk("air") + .3, "term"); E(mk("zocc") - .2, "softpop", 2); E(B("z111") + .1, "cheerhit");
  // ---- the ride (move 2): SHRINK! into the air; the wobbly floor; the air glows; CREAK! (the tilt); BLOOP! (the bubble); SPLOOSH!; POP!
  E(mk("shrinkmove") - .02, "shrink"); E(mk("shrinkmove") + .05, "bloop");
  E(mk("down") - .2, "trickle"); E(mk("down") + .1, "softpop", 0);
  E(mk("rtakes") - .3, "sparkle"); E(mk("rtakes") - .2, "tagpop", 1); E(mk("stays") - .2, "softpop", 1);
  E(mk("tilt") + .3, "creak"); E(LA_("r107") + .2, "bloop", 1); E(mk("leaves") + .45, "splash"); E(mk("wtakes") - .2, "softpop", 2);
  E(W("r109")[4].a + .1, "boing"); E(mk("pop") + .07, "boing"); E(mk("pop") + .05, "bloop", 1);
  // ---- side by side: the balance, the balls (the pump hiss), CLUNK!, AIR HAS MASS; the torch click; the book, the shadow, the light
  E(mk("balance") - .1, "softpop", 0); E(mk("flat") - .2, "softpop", 1); E(mk("pumped") - .2, "softpop", 2); E(mk("pumped"), "ropehiss");
  E(A("s103") + .1, "clunk"); E(A("s103") + .3, "marker"); E(B("s103") + .1, "cheerhit"); E(mk("hasmass") - .2, "tagpop", 1); E(mk("ismatter") - .2, "term");
  E(mk("book") - .4, "click"); E(mk("book") - .2, "softpop", 3); E(mk("shadow") - .2, "softpop", 4);
  E(mk("bmass") - .3, "marker"); E(mk("sshadow") - .2, "marker"); E(mk("light") - .2, "marker"); E(B("s107") + .1, "sadtrombone");
  E(mk("nomass") - .2, "softpop", 0); E(mk("nospace") - .2, "softpop", 1);
  // ---- the answer: the card 3 stamp; the air traced; the coin; Pip's cheer; Basil's oops
  E(mk("adry") - .05, "stamp"); E(mk("aocc") - .3, "marker"); E(mk("cannot") - .2, "softpop", 2); E(mk("coin") - .05, "coin"); E(B("a104") + .1, "cheerhit"); E(B("a105") + .1, "rimshot");
  // ---- the words (a soft paper sound); the close: the read-along chimes, the count-in, the BLAST and confetti
  E(S.words.t0 + .1, "paper");
  for (const id of ["hk_matter", "hk_mass", "hk_occupies_space", "hk_air"]) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti");
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) };
  function LA_(id) { return A(id); } })();
