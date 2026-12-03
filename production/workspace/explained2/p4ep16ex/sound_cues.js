// sound_cues.js: P4 EP16 Explained "Size of Shadows" (30 Nov 2026), built on P4 EP15's. Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the hook, the welcome, the pick, the picks, the answer · lite: ZOOM IN!, side by side, the spot the mistake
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
  add("theme", S.answer.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, S.nyk.t0 + 3);
  // ---- the hook: the slam; Basil's wanting (hmm); TEE-HEE! (a giggle hit) after Momo's baby dragon
  E(.05, "slam", 0); E(B("h001") + .1, "flutter"); E(B("p001") + .1, "hmm"); E(B("p002") + .05, "cheerhit");
  // ---- the pick: the cards pop; the lock-in (silent but for the ticks, the bell and the stamp); the picks
  ["c1", "c2", "c3"].forEach((k, i) => E(mk(k) - .1, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .05, "rimshot"); E(B("p102") + .1, "cheerhit"); E(B("p103") + .05, "hmm");
  // ---- ZOOM IN! (move 1): the whoosh; the rays drawn (markers); SOURCE OF LIGHT · OBJECT · SCREEN tags; the screen traced; the bars (markers);
  //      Momo's question; the rays fanning
  E(mk("move") - .02, "whooshbig"); E(mk("move") + .8, "marker"); E(mk("zsrc") - .2, "tagpop", 1); E(mk("zobj") - .2, "tagpop", 2); E(mk("kwscr") - .15, "tagpop", 3);
  E(mk("surface") - .25, "marker"); E(mk("zforms") - .2, "marker"); E(mk("zforms") + .1, "softpop", 2);
  E(mk("ztwo") - .3, "marker"); E(mk("ztwo") + .2, "marker"); E(mk("ztwo") - .6, "tagpop", 1);
  E(mk("kwdist") + .2, "marker"); E(mk("kwdist") + .3, "softpop", 1); E(mk("zdist2") - .3, "marker"); E(mk("zdist2") + .1, "softpop", 2);
  E(B("z107") + .1, "hmm"); for (let i = 0; i < 4; i++) E(mk("kwrays") - .3 + i * .12, "marker"); E(mk("zstr") - .2, "softpop", 1);
  // ---- the ride (move 2): SHRINK! onto the rays; Pip's ray; BONK! Basil's ray stops at the paws; ZOOM! the edge rays spread; DING! on the
  //      wall; the shadow traced; WHOOSH! the torch slides closer; the big shadow traced; POP! back to size
  E(mk("shrinkmove") - .02, "shrink"); E(mk("shrinkmove") + .05, "bloop"); E(mk("rtop") - .2, "softpop", 1);
  E(gapCut("r102", "r103") + .4, "bonk"); E(B("r103") + .1, "flump");
  E(gapCut("r103", "r104") + .3, "whoosh"); E(mk("rmiss") - .2, "softpop", 1); E(mk("rspread") - .2, "softpop", 2);
  E(gapCut("r104", "r105") + .25, "bellting"); E(mk("rpatch") - .3, "marker"); E(mk("rshadow") - .2, "tagpop", 1);
  E(mk("rcloser") + .05, "whoosh"); E(mk("rcloser") - .1, "softpop", 1); E(mk("rbig") - .2, "marker"); E(mk("rwider") - .2, "tagpop", 2);
  E(gapCut("r107", "r108") + .1, "flump"); E(mk("pop") + .05, "bloop", 1); E(mk("pop") + .15, "boing");
  // ---- side by side: the two pairs (labels, the shadows traced); Pip; the screen pair; Momo's cheer; Basil's question; the paws slide
  E(S.side.t0 + .3, "softpop", 1); E(mk("sfar") - .6, "tagpop", 1); E(mk("snear") - .6, "tagpop", 2); E(mk("sfar") + .1, "marker"); E(mk("snear") + .1, "marker");
  E(mk("scloser") - .2, "softpop", 1); E(mk("kwinc") - .2, "marker");
  E(B("s103") + .1, "hmm"); E(mk("still") - .8, "tagpop", 1); E(mk("still") - .5, "tagpop", 2); E(mk("sscr") + .2, "marker"); E(mk("sscr") + .6, "marker");
  E(B("s105") + .1, "cheerhit"); E(B("s106") + .1, "hmm"); E(LA("s107") - .1, "whoosh"); E(mk("pcloser") - .2, "tagpop", 1); E(mk("pfur") - .2, "tagpop", 2); E(mk("pbig") - .2, "softpop", 3);
  // ---- spot the mistake: Pip's easel (paper); the prompt (slam, the arms pop); the ring (ticks, the bell, the stamp); the strike (a marker
  //      scribble) and the green rewrite (a soft chime); Pip's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + .9, "bellting");
  E(B("n105") + .1, "sadtrombone"); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin");
  // ---- the answer: the card 3 stamp; the rig (the short bar, the big shadow traced); the coin; Momo's oops; Basil's ROAR! (the kazoo) after his line
  E(mk("three") + .1, "stamp"); E(mk("acl") - .2, "softpop", 1); E(mk("abig") - .2, "marker"); E(mk("coin") - .05, "coin"); E(B("a104") + .1, "sadtrombone"); E(B("a105") + .05, "kazoo");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 4; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti");
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
