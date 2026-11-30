// sound_cues.js: P4 EP18 Explained "Temperature" (30 Nov 2026), built on P4 EP17's. Runs in the page; dump_cues.js -> cues_p1.json -> song.js.
// The ORIGINAL series music, as P4 EP4 Explained (the P4 Scoop Parade family; never Kampong Walk), one bar clock, ducked under every voice:
//   theme (help-desk voicing): the cold open, the welcome, the pick, the picks, the answer, the payoff · lite: ZOOM IN!, side by side, the spot the mistake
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
  add("theme", S.picks.t0 + .1, S.picks.t1 + .2); add("lite", S.zoom.t0 + .1, S.ride.t0 - .2); add("wonder", S.ride.t0 + .2, mk("popmove") + 1.6); add("lite", mk("popmove") + 1.6, S.side.t0 - .1);
  add("lite", S.side.t0 + .1, mk("ring0s") - .4); add("lite", mk("bells") + .8, S.spot.t1 + .2);
  add("calm", S.lock.t0 + .05, S.picks.t0 + .1); add("calm", mk("ring0s") - .4, mk("bells") + .8);   /* the checklist: music under the whole episode: a soft calm bed under the two countdown rings (their ticks and bell on top) */
  add("theme", S.answer.t0 + .1, S.home.t1 + .2); add("calm", S.kwrecap.t0, S.nyk.t0 + 3); add("calm", A("h1306") - .6, TL.END);   /* the like and subscribe beat: the calm bed back under Heart's line to the end */
  // ---- the cold open (v4): SPLOSH! from the first frame (a splash under Pip's first words); his "Twenty degrees!" (a ding); Momo's "Ooh!"
  //      (a cheer hit); Basil's "Paws as thermometers?" (hmm); Heart arrives (a soft pop)
  E(.02, "splash"); E(mk("osplosh") + .1, "splash"); E(B("o001") + .05, "rimshot"); E(B("o003") + .1, "cheerhit"); E(B("o004") + .1, "hmm"); E(SCN.welcome.t0 + .05, "softpop", 1);
  // ---- the pick: BRRR! and AHHH! (soft pops); the paws dip (a splash); the ? ; the cards pop; the lock-in; the picks
  E(mk("piced") + .1, "softpop", 1); E(mk("pwarm") + .1, "softpop", 2); E(mk("pmid") + .4, "splash"); E(mk("pfeel") - .3, "tagpop", 1);
  ["c1", "c2", "c3"].forEach((k, i) => E(mk(k) - .1, "cardpop", i));
  ring(mk("ring0"), mk("bell") - mk("ring0")); E(mk("bell"), "bell"); E(mk("bell") + .05, "stamp");
  [0, 1, 2].forEach((i) => E(S.picks.t0 + .2 + i * .25, "pick", i)); E(B("p101") + .05, "rimshot"); E(B("p102") + .1, "hmm"); E(B("p103") + .1, "cheerhit");
  // ---- ZOOM IN! (move 1): the whoosh; TEMPERATURE (chips); the scale traced; the lab thermometer traced, its labels; digital | infrared;
  //      Momo's question; the three steps (the bulb traced; TICK-TICK... DING!; the eye line and the close circle)
  E(mk("move") - .02, "whooshbig"); E(LA("z102") - .1, "tagpop", 1); E(mk("zhot") - .2, "softpop", 2);
  E(mk("kwtherm") - .3, "marker"); E(mk("kwdeg") - .2, "marker"); E(mk("kwdeg") + 2.4, "softpop", 1);
  E(mk("kwlab") - .2, "marker"); E(mk("kwlab") + 1.0, "tagpop", 1); E(mk("kwlab") + 1.5, "tagpop", 2); E(mk("zliq") - .2, "softpop", 3);
  E(mk("zdig") - .2, "tagpop", 1); E(mk("zbody") - .2, "softpop", 2); E(mk("zinf") - .2, "tagpop", 2); E(mk("zinf") + .3, "bellting"); E(mk("zsurf") - .2, "softpop", 3);
  E(B("z106") + .1, "hmm"); E(LA("z107") - .1, "tagpop", 1); E(mk("zbulb") - .2, "marker"); E(mk("zbulb") + .7, "softpop", 2);
  E(LA("z108") - .2, "tagpop", 1); for (let i = 0; i < 6; i++) E(LA("z108") + .9 + i * .3, "tick", 0); E(mk("zstop") + .5, "bell");
  E(LA("z109") - .1, "tagpop", 1); E(mk("zeye") - .2, "marker"); E(mk("zcurv") - .2, "marker"); E(mk("zcurv") + .1, "softpop", 2); E(mk("zread") - .2, "softpop", 3);
  // ---- the ride (move 2): the Heat Wave SHRINK in; "narrow"; WHOOSH! up; DING! at 40; WHEEE! down; BRRR!; the Heat Wave POP! back
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove")); E(c.t, c.k); } /* the transition kit's SHRINK IN sound */ E(B("r102") + .1, "flump");
  E(mk("rrise") - .1, "whoosh"); E(mk("rstop") + .1, "bellting"); E(mk("rfall") - .1, "whoosh"); E(mk("rbrr") + .1, "flump"); E(B("r106") + .1, "cheerhit");
  { const c = TRX.cue("pop", TRS, mk("popmove")); E(c.t, c.k); } /* the kit's POP! BACK sound (after Pip's voiced "POP!") */
  // ---- side by side: the three readings traced; the middle bowl (30 °C); WARM | COOL; touch | thermometer; eye above | eye level
  [0, 1, 2].forEach((i) => { E(S.side.t0 + .1 + i * .35, "softpop", i); E(S.side.t0 + 1.0 + i * .35, "marker"); });
  E(mk("ssame") - .2, "tagpop", 1); E(mk("s30") - .3, "marker"); E(mk("swarm") - .2, "softpop", 1); E(mk("scool") - .2, "softpop", 2);
  E(mk("srough") - .2, "tagpop", 1); E(mk("sexact") - .2, "marker"); E(mk("sexact") - .2, "tagpop", 2);
  E(mk("sabove") - .2, "marker"); E(mk("slevel") - .2, "marker"); E(mk("slevel") - .2, "tagpop", 1);
  // ---- spot the mistake: Basil's easel (paper); the prompt; the ring; the strike and the green rewrite; Basil's oops (the sad trombone); the strip; the coin
  E(S.spot.t0 + .1, "paper"); E(mk("wrong") + .25, "slam", 1); E(mk("cross") - .2, "tagpop", 2);
  ring(mk("ring0s"), mk("bells") - mk("ring0s")); E(mk("bells"), "bell"); E(mk("bells") + .05, "stamp");
  E(mk("strike") - .1, "marker"); E(mk("fixw") - .1, "marker"); E(mk("fixw") + .9, "bellting");
  E(B("n105") + .1, "sadtrombone"); E(A("n106") - .3, "paper"); E(mk("coin1") - .05, "coin");
  // ---- the answer: the card 1 stamp; WARM | COOL; the coin; Pip's grin; Momo's "Noted!"
  E(mk("one") + .5, "stamp"); E(mk("afw") - .2, "softpop", 1); E(mk("afc") - .2, "softpop", 2); E(mk("coin") - .05, "coin"); E(B("a104") + .1, "cheerhit"); E(B("a105") + .05, "rimshot");
  // ---- the payoff (v4): the thermometer goes in (a splash), the red liquid stops (DING!, in the gap before Pip's line), his cheer
  E(mk("ydip") + .5, "splash"); E(mk("yding"), "bellting"); E(B("y101") + .1, "cheerhit");
  // ---- the Mark Sentence cards (a soft paper sound as each flies in); the close: the read-along chimes, the count-in, the BLAST and confetti
  for (let i = 1; i <= 4; i++) E(mk("card" + i) + .1, "paper");
  for (const k of KW) E(k.t, "term");
  for (const id of KWLINE) E(TL.lines[id].t - .05, "term");
  E(A("h1305"), "blast"); E(A("h1305") + .05, "confetti"); for (const c of SUBX.cues(SUBT())) E(c.t, c.k, c.v);   // the like and subscribe beat (../subscribe_end.js)
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
