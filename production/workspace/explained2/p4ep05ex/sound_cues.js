// sound_cues.js: P4 EP5 Explained "Human Body Systems" (29 Nov 2026). Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the hook, the welcome, the pick, the picks, the answer · lite: ZOOM IN!, side by side, the words ·
//   the micro-world pad ALONE: the ride · silence: the lock-in (ticks, the bell, LOCKED IN!) · calm: the close · the BLAST on "Now you know!"
// Comic sounds on the humour bus, each in a gap or on its sound-word, never on a word; label pops and red-trace markers are soft.
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => TL.marks[k];
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  const W = (id) => TL.lines[id].words, A = (id) => W(id)[0].a, B = (id) => W(id)[W(id).length - 1].b;
  // ---- the beds
  add("theme", .05, S.pick.t1 + .2); add("deck", (W("h001")[0].b + A("h002")) / 2, S.welcome.t1);
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.zoom.t0 + .1, S.ride.t0 + 1.0); add("wonder", S.ride.t0 + 1.2, mk("pop") + .2);
  add("lite", mk("pop") + 1.0, S.side.t1 + .2); add("theme", S.answer.t0 + .1, S.answer.t1 + .2); add("lite", S.words.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, S.nyk.t0 + 3);
  // ---- the hook: the systems glow (a soft heartbeat and a breath under the slam); Basil's snore; Momo's tummy (GRRRUMBLE!)
  E(0, "glow", 0); E(.05, "slam", 0); E(.3, "heartbeat"); E(1.15, "heartbeat");
  E(B("b001") + .1, "breathe"); E(mk("rumble") + .05, "tummy"); E(B("m001") + .1, "rimshot");
  // ---- the pick: the cards pop; the lock-in (silent but for the ticks, the bell and the stamp); the picks
  ["c1", "c2", "c3"].forEach((k, i) => E(mk(k) - .1, "cardpop", i));
  { const r0 = mk("ring0"), d = mk("bell") - r0; for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp"); }
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i));
  // ---- ZOOM IN! (move 1): the whoosh; each system: a red-trace marker and the key-word chime; WHOOSH! (breath); THUMP-THUMP!; BLINK!
  E(mk("move") - .02, "whooshbig"); E(mk("parts") - .2, "softpop", 0); E(mk("job") - .5, "softpop", 1);
  E(mk("resp") - .3, "marker"); E(mk("resp") + .4, "term"); E(mk("oxy") - .2, "softpop", 2); E(mk("oxy"), "breathe"); E(mk("co2") - .2, "softpop", 3);
  E(mk("circ") - .1, "marker"); E(mk("circ") + .4, "term"); E(A("z107") + .15, "heartbeat"); E(A("z107") + .55, "heartbeat"); E(mk("allparts") - .1, "softpop", 4);
  E(mk("hpb") - .2, "softpop", 1); E(mk("lungs") - .2, "softpop", 2);
  E(mk("skel") - .3, "marker"); E(mk("skel") + .4, "term"); E(mk("shape") - .3, "softpop", 3); E(mk("protects") - .2, "sparkle");
  E(mk("musc") - .3, "marker"); E(mk("musc") + .4, "term"); E(mk("mmove") - .2, "softpop", 4);
  E(mk("holdup") - .1, "softpop", 0); E(mk("blink"), "hint"); E(mk("turn") - .1, "softpop", 2);
  E(mk("dig") - .3, "marker"); E(mk("dig") + .4, "term"); E(mk("breaks") + .2, "softpop", 5);
  // ---- the ride (move 2): BLOOP! into the drop; THUMP! (the heart squeezes); WHEEE!; the station signs; oxygen and food hop on (bloops); DING!; POP!
  E(mk("shrinkmove") - .02, "shrink"); E(mk("shrinkmove") + .05, "bloop"); E(mk("squeeze") - .05, "heartbeat"); E(mk("away") - .3, "whoosh");
  E(A("r104") - .1, "whistle"); [A("r105") + .3, A("r106") + .3, A("r108") + .2].forEach((t) => E(t, "softpop", 2));
  [0, 1, 2, 3].forEach((i) => E(mk("oxon") - .1 + .15 * i + .7, "bloop", i)); [0, 1, 2].forEach((i) => E(mk("foodon") - .1 + .15 * i + .7, "bloop", i + 2));
  E(mk("ding") + .1, "bellting"); E(mk("needs") - .2, "softpop", 3);
  // v2 (30 Nov 2026): the waste beat: the two signs, WASTE, carbon dioxide hops on (bloops), WHOOSH! out at the lungs (the breath of ZOOM IN!)
  E(A("r108c") + .2, "softpop", 2); E(mk("waste") + .15, "softpop", 1); [0, 1, 2, 3].forEach((i) => E(mk("co2on") - .2 + .15 * i + .7, "bloop", i)); E(mk("blungs") - .5, "softpop", 2);
  E(mk("blungs") - .15 + .3, "breathe"); E(mk("wasteaway") - .2, "softpop", 5); E(mk("carries") - .1, "softpop", 4); E(gapCutS("r110", "r111") + .1, "glow", 1); E(mk("together") - .3, "softpop", 5); E(A("r112") + .02, "boing");
  // ---- side by side: the red traces and labels; Basil's lap (ZOOM! and his steps); the meters
  E(mk("bones") - .3, "marker"); E(mk("bones") - .1, "softpop", 1); E(mk("muscles") - .3, "marker"); E(mk("muscles") - .1, "softpop", 2); E(mk("pull") - .1, "softpop", 3);
  E(B("s104") + .05, "cheerhit"); E(LA_("s105") + .2, "softpop", 0);
  { const a = A("s107") - .2; E(a + .5, "dash"); for (let k = 0; k < 12; k++) E(a + .2 + k * .165, "runstep"); }
  E(mk("bfast") - .1, "softpop", 3); E(mk("hfast") - .1, "softpop", 4);
  // ---- the answer: the card 1 stamp; the systems light up; BLINK!; the coin; Pip's two blinks
  E(mk("five") - .05, "stamp"); [mk("abreathe"), mk("apumps"), mk("askel"), mk("adig")].forEach((t, i) => E(t - .1, "softpop", i)); E(mk("ablink"), "hint"); E(mk("coin") - .05, "coin");
  E(B("a106") + .15, "hint"); E(B("a106") + .65, "hint");
  // ---- the words (a soft paper sound); the close: the read-along chimes, the count-in, the BLAST and confetti
  E(S.words.t0 + .1, "paper"); [["m103", "ws1"], ["m104", "m102"], ["m105", "ws3"], ["m106", "ws4"], ["m107", "ws5"]].forEach(([r, w]) => E(gapCutS(w, r) + .05, "paper"));   // v2: each Mark Sentence card slides in
  for (const id of ["hk_respiratory_system", "hk_circulatory_system", "hk_skeletal_system", "hk_muscular_system", "hk_digestive_system"]) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti");
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) };
  function gapCutS(a, b, f = .5) { return B(a) + (A(b) - B(a)) * f; }
  function LA_(id) { return A(id); } })();
