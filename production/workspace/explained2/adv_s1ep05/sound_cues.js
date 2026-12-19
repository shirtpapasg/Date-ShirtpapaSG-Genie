// sound_cues.js: TheOneApp, ADVENTURE S1 EP5 "The Fuzz That Ate the Island" (the 2D build, 17 Dec 2026): every sound hangs on the SAME
// mark or word the picture uses (script.py marks, the timeline's words); runs in the page; dump_cues.js writes window.CUES to
// cues_p1.json; song.js plays it. The series music as S1 EP1-EP3 (theme, lite, tense, calm, party, wonder, action for the two chases, noir
// for the Supplier's last page; never Kampong Walk). Ambience at every location: birds and wind (park) in the kampong, the sea at the
// jetty (sea), rain in the storm (rain), a far murmur of people (deck) where the families gather; sea and rain are made in code by
// make_amb.py. EVERY cue passes a finite value where song.js takes one (the guard drops any non-finite time or value: window.CUEBAD).
window.CUES = (() => { const ev = [], bad = [], E = (t, k, v) => { if (!isFinite(t) || (v !== undefined && !isFinite(v))) { bad.push([t, k, v]); return; } ev.push(v === undefined ? { t: Math.round(t * 1000) / 1000, k } : { t: Math.round(t * 1000) / 1000, k, v }); };
  const S = SCN, mk = (k) => TL.marks[k];
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [], rain: [], sea: [] };
  const T3 = (key, a, b) => { if (isFinite(a) && isFinite(b) && b > a + .5) R[key].push([a, b]); };
  const A = (id) => TL.lines[id].words[0].a, B = (id) => TL.lines[id].words[TL.lines[id].words.length - 1].b;
  // ---- the music
  T3("tense", 0, A("c04") - .3); T3("calm", A("c04") - .3, A("c06") - .3); T3("lite", A("c06") - .3, mk("whisper")); T3("tense", mk("whisper"), S.title.t0); T3("theme", S.title.t0, S.title.t1);
  T3("tense", S.a1.t0, A("a101") - .2); T3("lite", A("a101") - .2, mk("shrinkmove1")); T3("wonder", mk("shrinkmove1"), mk("pop1")); T3("tense", mk("pop1"), mk("popmove1")); T3("wonder", mk("popmove1"), mk("popmove1") + 1.5);
  T3("lite", S.a1b.t0, mk("mont1")); T3("party", mk("mont1"), mk("mont1") + 6.2); T3("lite", mk("mont1") + 6.2, mk("squeak")); T3("tense", mk("squeak"), A("a119") - .2); T3("lite", A("a119") - .2, A("a123") - .3); T3("noir", A("a123") - .3, S.a2.t0);
  T3("tense", S.a2.t0, A("b02") - .2); T3("lite", A("b02") - .2, mk("shrinkmove2")); T3("wonder", mk("shrinkmove2"), mk("popmove2") + 1.6); T3("tense", S.a2b.t0, mk("mont2")); T3("party", mk("mont2"), mk("mont2") + 6.2); T3("lite", mk("mont2") + 6.2, A("b15") - .3);
  T3("tense", A("b15") - .3, mk("chase1")); T3("action", mk("chase1"), mk("chase1") + 10); T3("calm", mk("chase1") + 10, A("b23") - .2); T3("tense", A("b23") - .2, A("b24") - .3); T3("calm", A("b24") - .3, S.a3.t0);
  T3("tense", S.a3.t0, A("d02") - .3); T3("lite", A("d02") - .3, A("d04") - .3); T3("noir", A("d04") - .3, A("d05") - .2); T3("tense", A("d05") - .2, A("d08") - .3); T3("lite", A("d08") - .3, mk("thud")); T3("tense", mk("thud"), A("d20") - .2);
  T3("wonder", A("d20") - .2, A("d26") - .3); T3("lite", A("d26") - .3, mk("mont3")); T3("party", mk("mont3"), mk("mont3") + 12); T3("tense", mk("crash"), A("d28") - .3); T3("lite", A("d28") - .3, S.clim.t0);
  T3("tense", S.clim.t0, mk("chase2")); T3("action", mk("chase2"), mk("chase2") + 10); T3("party", mk("ding2"), mk("clk5")); T3("theme", mk("clk5"), mk("feast")); T3("party", mk("feast"), A("x04") - .3); T3("lite", A("x04") - .3, A("x07") - .3); T3("calm", A("x07") - .3, mk("crunch")); T3("lite", mk("crunch"), S.close.t0);
  T3("calm", S.close.t0, A("z02") - .3); T3("lite", A("z02") - .3, A("z04") - .3); T3("calm", A("z04") - .3, A("z05") - .3); T3("noir", A("z05") - .3, S.sub.t0); T3("calm", S.sub.t0, mk("endcard")); T3("theme", mk("endcard"), mk("black") + .6);
  // ---- the ambiences
  T3("park", 0, A("c01") - .3); T3("sea", A("c01") - .3, A("c02") - .2); T3("park", A("c02") - .2, A("c06") - .3); T3("sea", A("c06") - .3, A("c07") - .3); T3("park", A("c07") - .3, S.title.t0);
  T3("park", A("a101") - .3, mk("shrinkmove1")); T3("park", S.a1b.t0, S.a2.t0); T3("park", A("b01") - .3, mk("shrinkmove2")); T3("park", S.a2b.t0, mk("mont2")); T3("deck", mk("mont2"), A("b15") - .3); T3("park", A("b15") - .3, A("b18") - .3); T3("sea", A("b18") - .3, S.a3.t0);
  T3("park", A("d01") - .3, mk("thud")); T3("sea", mk("thud"), mk("mont3")); T3("deck", mk("mont3"), mk("crash")); T3("sea", mk("crash"), S.clim.t0);
  T3("rain", mk("crack") + .3, mk("ding2")); T3("deck", mk("ding2"), mk("clk5")); T3("deck", mk("feast"), mk("crunch")); T3("park", mk("crunch"), S.close.t0);
  T3("sea", S.close.t0, A("z02") - .3); T3("park", A("z02") - .3, A("z05") - .3); T3("sea", A("z05") - .3, mk("bzzt")); T3("park", mk("bzzt"), S.sub.t0);
  // ---- the cold open
  E(.2, "creak"); E(1.4, "creak"); E(mk("whirr") + .1, "fanrun", 2.2); E(mk("clock0"), "tagpop", 1); E(A("c04") - .1, "sadnote"); E(mk("spray0"), "softpop", 0); E(mk("water0"), "softpop", 1); E(mk("whisper") + .2, "curious"); E(mk("whisper") + 1.2, "paper");
  E(A("c08") + .1, "glug", 1); E(mk("pull") + .5, "zip");
  // ---- the title
  E(mk("title") - .1, "whoosh"); E(mk("title") + .05, "slam", 0); E(mk("title") + .4, "slam", 0); E(mk("title") + .9, "slam", 2); E(mk("title") + .9, "titlesting");
  // ---- Act 1
  E(mk("clk1") + .2, "clocktick"); E(mk("r1") + .1, "tagpop", 0); E(mk("wipe") + .1, "squeak"); E(mk("wipe") + .6, "squeak"); E(mk("weed") - .2, "softpop", 1); E(mk("roots"), "tagpop", 1); E(A("a103") + 2.2, "sparkle"); E(mk("twink1"), "sparkle");
  { const c = TRX.cue("shrink", "warp", mk("shrinkmove1")); E(c.t, c.k); }
  E(A("a106") + 2.0, "tagpop", 0); E(A("a107") + .1, "term"); E(mk("absorb"), "slurp"); E(A("a109") + 1.0, "tagpop", 2); E(mk("pop1") + 1.2, "softpop", 0); E(mk("pop1") + 1.9, "softpop", 2); E(mk("burst") - .3, "snap"); E(mk("burst") + .1, "softpop", 1);
  E(mk("wind") + .1, "whooshbig"); E(mk("wind") + 1.2, "whoosh"); E(A("a112") + .2, "term");
  { const c = TRX.cue("pop", "warp", mk("popmove1")); E(c.t, c.k); }
  E(S.a1b.t0 + .1, "fanrun", Math.max(.4, mk("click") + .2 - S.a1b.t0 - .1)); E(mk("click") + .2, "fanclick"); E(mk("doors"), "creak"); E(mk("take") + .1, "whiff");
  E(mk("mont1") + .3, "lift"); for (let i = 0; i < 4; i++) E(mk("mont1") + .5 + i * .42, "step", i % 2); E(mk("mont1") + 3.2, "flump"); E(mk("mont1") + 4.5, "win");
  E(mk("saved") - .6, "tagpop", 1); E(mk("gone") - .6, "tagpop", 0); E(mk("squeak") + .4, "squeak"); E(mk("squeak") + .9, "lid"); E(mk("r2") - .2, "tagpop", 0); E(mk("lunch") - .2, "softpop", 1);
  E(mk("pl1"), "tagpop", 0); E(mk("pl2"), "tagpop", 1); E(mk("pl3"), "tagpop", 2); E(mk("pssht") + .2, "heatwhoosh"); E(mk("pssht") + 1.4, "glug", 1); E(A("a122") + 2.0, "tagpop", 1); E(mk("under"), "marker");
  // ---- Act 2
  E(mk("clk2") + .2, "clocktick"); E(mk("clk2") + .9, "clocktick"); E(mk("clink") + .25, "clink"); E(mk("clink") + .9, "roll"); E(mk("r3") - .2, "tagpop", 0); E(mk("paw") - .5, "softpop", 1); E(mk("scope") - .6, "sparkle"); E(mk("blow"), "whiff"); E(mk("twink2"), "sparkle");
  { const c = TRX.cue("shrink", "warp", mk("shrinkmove2")); E(c.t, c.k); }
  [0, .35, .7].forEach((d, i) => E(mk("shapes") - .6 + d, "softpop", i)); E(mk("rods"), "tagpop", 0); E(mk("balls"), "tagpop", 1); E(mk("spirals"), "tagpop", 2); E(mk("whoa") - .4, "whoosh"); E(A("b11") + .2, "term");
  { const c = TRX.cue("pop", "warp", mk("popmove2")); E(c.t, c.k); }
  E(mk("match") + .3, "tagpop", 2); E(A("b13") + 1.0, "tagpop", 0); [0, .5, 1.0].forEach((d, i) => E(mk("mont2") + .3 + d, "pour", i)); E(mk("mont2") + 2.5, "bubble"); E(mk("mont2") + 3.2, "bubble"); E(mk("mont2") + 4.6, "splashsmall"); E(mk("mont2") + 5.0, "squeak"); E(mk("mont2") + 5.4, "squeak");
  E(A("b14") - .2, "toot"); E(mk("phew") + .3, "sigh"); E(A("b15") + 2.0, "tagpop", 0); E(mk("flex"), "heronote");
  for (let i = 0; i < 9; i++) E(mk("chase1") + .2 + i * .34, "runstep"); E(mk("chase1") + .5, "splashsmall"); E(mk("chase1") + 1.9, "splashsmall"); for (let i = 0; i < 7; i++) E(mk("chase1") + 3.5 + i * .42, "step", i % 2); E(mk("chase1") + 5.0, "splashsmall");
  E(mk("chase1") + 7.6, "lift"); E(mk("chase1") + 8.2, "rollrumble"); E(mk("chase1") + 9.0, "thump");
  E(mk("pen") + .1, "term"); E(A("b20") + 2.4, "curious"); E(mk("dish") - 1.0, "paper"); E(A("b22") + 2.6, "softpop", 1); E(mk("err"), "fallbeep"); E(mk("bolt1"), "fallbeep"); E(mk("bolt1") + .5, "gstutter"); E(A("b24") + .2, "term"); E(mk("kwH") + 1.0, "term"); E(mk("ding1") + .3, "bellting");
  // ---- Act 3
  E(mk("clk3") + .2, "clocktick"); E(mk("clk3") + .7, "clocktick"); E(mk("clk3") + 1.2, "clocktick"); ["soya", "flour", "milk"].forEach((k, i) => E(mk(k), "softpop", i)); E(A("d03") + 3.0, "sadnote");
  E(mk("zapper"), "upgrade"); E(mk("r4") - .3, "tagpop", 0); E(A("d05") + .2, "beepboop"); E(mk("spray") + .05, "heatwhoosh"); E(mk("spray") + .6, "whiff"); E(A("d06"), "uhoh"); E(mk("yog") - .3, "softpop", 1); E(A("d08") + .2, "term");
  E(mk("clunk") + .4, "clunk", 0); E(mk("clunk"), "fallbeep"); E(mk("phew2") + .5, "cloth"); E(mk("phew2") + .9, "sigh"); E(A("d11") + .8, "tagpop", 2); E(A("d12") + .2, "term"); E(A("d13") + .1, "term");
  ["p1", "p2", "p3"].forEach((k, i) => E(mk(k), "tagpop", i)); E(mk("foam") - 1.0, "bubble"); E(mk("foam"), "bubble"); E(A("d16") + .1, "term"); E(A("d17") + 2.8, "sadnote");
  E(mk("thud") + .3, "thump"); E(mk("thud") + .5, "clatter"); E(A("d18") + 2.4, "tagpop", 1); E(A("d19") + .3, "tagpop", 0); E(mk("hard") - .3, "tagpop", 2); E(mk("deep"), "tagpop", 0); E(mk("deep") + 1.4, "tagpop", 1);
  E(mk("adult") - .2, "sparkle"); E(mk("cut") - .5, "tagpop", 0); E(mk("cut") + 1.0, "tok"); E(mk("cut") + 3.25, "thump"); E(A("d24") + 1.2, "curious"); E(mk("blue") - .6, "sparkle"); E(A("d26") + 3.4, "kazoo");
  [0, .45, .9, 1.35, 1.8].forEach((d) => E(mk("mont3") + .4 + d, "tok"));   /* (the knife on the board: "tok", not "snip": five snips in a row made the AAC encoder overshoot to +1.8 dBTP) */ [0, .5, 1.0, 1.5].forEach((d) => E(mk("mont3") + 3.3 + d, "squelch")); E(mk("mont3") + 6.1, "timelapse"); E(mk("mont3") + 7.2, "sizzle"); [9.2, 9.7, 10.2, 10.7].forEach((d) => E(mk("mont3") + d, "marker"));
  E(mk("crash") + .25, "clatter"); E(mk("crash") + .6, "thump"); E(mk("crash") + .1, "fanrun", 2.6); E(A("d29") + 3.6, "bigstamp"); E(A("d30") + 3.4, "sadtrombone", 0);
  // ---- the climax
  E(mk("clk4") + .2, "clocktick"); E(mk("crack") + .3, "blast"); E(mk("crack") + .5, "rollrumble"); E(mk("crack") + .8, "slowdown"); E(A("x01") + .3, "tagpop", 0); E(A("x02") + .6, "hint");
  for (let i = 0; i < 9; i++) E(mk("chase2") + .2 + i * .34, "runstep"); E(mk("chase2") + .6, "splashsmall"); E(mk("chase2") + 2.2, "splashsmall"); for (let i = 0; i < 8; i++) E(mk("chase2") + 3.6 + i * .38, "runstep"); E(mk("chase2") + 4.4, "splashsmall"); E(mk("chase2") + 7.2, "heatwhoosh");
  E(mk("ding2") + .2, "bellting"); E(mk("ding2") + .5, "sparkle"); E(A("x03") + 1.4, "win"); E(mk("clk5") + .3, "dingdong"); E(mk("feast") + .2, "fanfare"); E(mk("feast") + 1.2, "clap"); E(mk("feast") + 3.0, "splashsmall"); E(mk("feast") + 3.5, "squeak"); E(mk("feast") + 5.6, "cheerhit"); E(mk("feast") + 6.2, "clap");
  ["f1", "f2", "f3"].forEach((k, i) => E(mk(k), "softpop", i)); E(mk("nom") + .5, "tummy"); E(A("x07") + .2, "term"); E(A("x07") + 3.3, "tagpop", 0); E(A("x07") + 4.4, "tagpop", 1); E(mk("crunch") + .8, "rustle"); E(mk("crunch") + 1.1, "flump"); E(mk("worm") - .6, "bloop", 0); E(mk("pat") + .2, "pat"); E(mk("pat") + .6, "pat");
  // ---- the close
  E(S.close.t0 + .3, "toot"); E(S.close.t0 + 1.4, "splashsmall"); E(mk("del"), "scratch"); E(mk("newr") - .2, "beepboop"); E(A("z03") + .2, "tagpop", 0); E(mk("hop") - .1, "tagpop", 1); E(mk("hop") + .2, "hop", 0); [.2, 2.4, 3.9].forEach((d, i) => E(A("z04") + d, "softpop", i));
  E(mk("peel") - .7, "taperip"); E(mk("peel") + .2, "softpop", 2); E(mk("splash") + .2, "splash"); E(mk("splash") + .8, "paper"); E(mk("tick"), "marker"); E(mk("bzzt") + .4, "bzzt"); E(mk("bzzt") + 1.5, "gstutter");
  for (const c of SUBX.cues({ like: MK("klike") - .55, bell: MK("klike") + .7, sub: MK("klike") + 1.95 })) E(c.t, c.k, c.v);
  E(mk("endcard") + .2, "slam", 2); E(mk("endcard") + .3, "titlesting"); [1.0, 1.35, 1.7].forEach((d, i) => E(mk("endcard") + d, "softpop", i));
  // ---- the counter-examples: the orange ? pops as each lands; a soft pop when a wrong idea is beaten
  for (const r of RULES()) { E(r.q, "tagpop", 2); E(r.beat + .15, "softpop", 0); }
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  window.CUEBAD = bad;
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
