// sound_cues.js: TheOneApp, ADVENTURE S1 EP2 "The Nature Trail Mix-Up" (2 Dec 2026): every sound hangs on the SAME mark or word the
// picture uses (script.py marks, the timeline's words); runs in the page; dump_cues.js writes window.CUES to cues_p1.json; song.js plays
// it. The series music as S1 EP1 (theme, lite, tense, calm, party, wonder; never Kampong Walk), the music down to 10% under every lock-in
// ring and Think! countdown (the calm bed + song.js's duck), the garden (park) and void-deck ambiences under their sets. EVERY cue passes
// a finite value (S1 EP1's first mix went silent from 5:10 when two cues were sent without one: the guard below drops any non-finite time
// or value and lists it in window.CUEBAD).
window.CUES = (() => { const ev = [], bad = [], E = (t, k, v) => { if (!isFinite(t) || (v !== undefined && !isFinite(v))) { bad.push([t, k, v]); return; } ev.push(v === undefined ? { t: Math.round(t * 1000) / 1000, k } : { t: Math.round(t * 1000) / 1000, k, v }); };
  const S = SCN, mk = (k) => TL.marks[k];
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (isFinite(a) && isFinite(b) && b > a + .5) R[key].push([a, b]); };
  const A = (id) => TL.lines[id].words[0].a, B = (id) => TL.lines[id].words[TL.lines[id].words.length - 1].b;
  const ring = (r0, d) => { for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); };
  const think = (t0) => { for (let s = 0; s < 4; s += 1) E(t0 + s, "tick", 1); E(t0 + 4, "bell"); };
  const T3 = add;
  // ---- the beds
  T3("theme", 0, S.title.t1); T3("tense", S.clk1.t0, S.a1.t0 + .3); T3("lite", S.a1.t0 + .3, S.pick1.t0);
  for (const n of [1, 2, 3, 4]) { T3("theme", S["pick" + n].t0, S["lock" + n].t0 + .1); T3("calm", S["lock" + n].t0 + .1, S["lock" + n].t1 + .2); }
  T3("lite", S.pp1.t0, mk("think1") - .2); T3("calm", mk("think1") - .2, mk("thinkE1") + .6); T3("lite", mk("thinkE1") + .6, mk("mont1"));
  T3("party", mk("mont1"), mk("mont1") + 8.0); T3("lite", mk("mont1") + 8.0, mk("log1") - .1); T3("calm", mk("log1") - .1, mk("log1") + 6.2); T3("lite", mk("log1") + 6.2, S.clk2.t0);
  T3("tense", S.clk2.t0, S.pick2.t0);
  T3("party", mk("mont2"), mk("mont2") + 6.4); T3("lite", mk("mont2") + 6.4, mk("shrinkmove1")); T3("wonder", mk("shrinkmove1"), mk("crumble")); T3("tense", mk("crumble"), mk("whump") + 3.5); T3("wonder", mk("whump") + 3.5, mk("popmove1") + 1.6);
  T3("calm", S.pp2.t0, mk("thinkE2") + .6); T3("lite", mk("thinkE2") + .6, mk("log2") - .1); T3("calm", mk("log2") - .1, mk("log2") + 6.6); T3("theme", mk("log2") + 6.6, S.clk3.t0);
  T3("tense", S.clk3.t0, S.pick3.t0);
  T3("lite", S.a3.t0, mk("shrinkmove2")); T3("wonder", mk("shrinkmove2"), mk("drip")); T3("tense", mk("drip"), mk("splash") + 1.2); T3("wonder", mk("splash") + 1.2, mk("popmove2") + 1.6);
  T3("calm", S.pp3.t0, mk("thinkE3") + .6); T3("lite", mk("thinkE3") + .6, mk("mont3")); T3("party", mk("mont3"), mk("mont3") + 7.0); T3("calm", mk("bzzt3") - .1, mk("log3") + 6.4); T3("lite", mk("log3") + 6.4, S.clk4.t0);
  T3("tense", S.clk4.t0, S.pick4.t0);
  T3("theme", S.clim.t0, mk("mont4")); T3("party", mk("mont4"), mk("mont4") + 7.2); T3("lite", mk("mont4") + 7.2, S.mission.t0 + .3); T3("party", S.mission.t0 + .3, S.sub.t0); T3("calm", S.sub.t0, S.blooper.t0); T3("lite", S.blooper.t0, S.sting.t0); T3("calm", S.sting.t0, mk("black") + .6);
  // ambiences: the garden trail (park), the void deck (Uncle Lim's table)
  T3("park", 0, S.title.t0); T3("park", S.a1.t0, S.pick1.t0); T3("park", S.pp1.t0 + 4, mk("log1")); T3("deck", A("l01") - .3, B("l02") + .5); T3("park", B("l02") + .5, S.clk2.t0);
  T3("park", S.brk1.t0, S.pick2.t0); T3("park", S.a2.t0, mk("shrinkmove1")); T3("park", mk("thinkE2"), A("l03") - .3); T3("deck", A("l03") - .3, B("l04") + .4); T3("park", B("l04") + .4, mk("log2"));
  T3("park", S.brk2.t0, S.pick3.t0); T3("park", mk("thinkE3"), mk("log3")); T3("deck", A("l05") - .3, S.clk4.t0); T3("park", S.clk4.t0 + 2, S.pick4.t0); T3("park", S.clim.t0 + 3, A("x13") - .3); T3("deck", A("x13") - .3, B("x13") + .6); T3("park", B("x13") + .6, S.mission.t0);
  // ---- the cold open
  E(0, "plip", 0); E(.15, "plip", 1); E(.3, "gloop"); E(.6, "trickle");
  E(A("c02") + 2.0, "plip", 0); E(mk("book") - .2, "softpop", 1); E(mk("flutter") + .1, "flutter"); E(mk("gpop") - .05, "blip"); E(mk("ghop") + .1, "boing");
  E(mk("reveal") - .1, "whoosh"); E(mk("reveal") + .1, "slam", 0); E(mk("crunch") + .05, "snap"); E(mk("plop") + .1, "bonk");
  // ---- the title
  E(mk("title") - .1, "whoosh"); E(mk("title") + .05, "slam", 0); E(mk("title") + .4, "slam", 0); E(mk("title") + .9, "slam", 2); E(mk("title") + .9, "titlesting");
  // ---- Act 1
  E(mk("clk1") + .2, "clocktick"); for (let i = 0; i < 4; i++) E(mk("walk1") + .2 + i * .45, "step", i % 2); E(mk("r2") - .3, "tagpop", 0); E(mk("glug") + .05, "glug", 0); E(mk("glug") + .3, "glug", 1);
  E(mk("pk1"), "coin", 0); [mk("f1a"), mk("f1b"), mk("f1c")].forEach((t, i) => E(t, "pick", i)); ring(mk("ring1"), mk("bell1") - mk("ring1")); E(mk("bell1"), "bell"); E(mk("bell1") + .05, "stamp");
  E(S.pp1.t0, "whoosh"); think(mk("think1")); E(mk("tapS") + .1, "click"); E(mk("hop") + .1, "boing"); ["tr1", "tr2", "tr3"].forEach((k, i) => E(mk(k) - .1, "softpop", i));
  E(mk("coin1") + .05, "coin", 0); E(mk("coin1") + .3, "levelup"); E(A("a116") + .2, "uhoh"); E(mk("kwComp") - .1, "term"); E(mk("kwClass") - .1, "term"); E(mk("kwClass") + .3, "shing");
  E(mk("flap") + .2, "flap", 0); E(mk("flap") + .5, "flap", 1); E(mk("flap") + .8, "flap", 2);
  ["cr1", "cr2", "cr3", "cr4"].forEach((k) => E(mk(k) + .05, "thump")); E(mk("rim1") + .02, "rimshot");
  E(mk("mont1") + .8, "clunk", 0); E(mk("mont1") + 2.0, "clunk", 1); E(mk("mont1") + 1.9, "boing"); E(mk("mont1") + 3.35, "taperip"); E(mk("mont1") + 4.2, "sparkle"); E(mk("mont1") + 5.9, "curious");
  E(mk("wiggle") + .1, "boing"); ["h1", "h2", "h3"].forEach((k, i) => E(mk(k) - .1, "softpop", i)); E(mk("food1"), "sparkle");
  E(mk("bzzt1") + .05, "bzzt"); E(mk("log1") + .1, "upgrade"); E(mk("sniff") + .1, "glug", 1); E(mk("gulp2") + .05, "glug", 0);
  // ---- Act break 1
  E(mk("clk2") + .2, "clocktick"); E(mk("clk2") + .9, "clocktick"); E(mk("sizzle") + .1, "softwhoo", 1); E(mk("r3") - .3, "tagpop", 2); E(mk("wiggle2") + .1, "gloop");
  // ---- Act 2
  E(mk("pk2"), "coin", 0); [mk("f2a"), mk("f2b"), mk("f2c")].forEach((t, i) => E(t, "pick", i)); ring(mk("ring2"), mk("bell2") - mk("ring2")); E(mk("bell2"), "bell"); E(mk("bell2") + .05, "stamp");
  for (let i = 0; i < 6; i++) E(mk("mont2") + .1 + i * .45, "step", i % 2); E(mk("mont2") + .4, "lift"); E(mk("mont2") + 3.5, "trickle"); E(mk("mont2") + 4.6, "sparkle"); E(mk("twink") - .2, "sparkle");
  { const c = TRX.cue("shrink", "warp", mk("shrinkmove1")); E(c.t, c.k); }
  E(A("a208") + .2, "curious"); E(mk("trace1") - .2, "softpop", 0); E(mk("crumble") + .05, "rollrumble"); E(mk("crumble") + .5, "clunk", 1); E(mk("whump") + .05, "flump"); E(mk("rumble") + .05, "rollrumble"); E(mk("rumble") + 1.0, "rollrumble");
  E(mk("munch") + .2, "snap"); E(mk("kwAnim") - .1, "term");
  { const c = TRX.cue("pop", "warp", mk("popmove1")); E(c.t, c.k); }
  E(S.pp2.t0, "whoosh"); think(mk("think2")); E(mk("think2") + 2.4, "creak"); E(mk("pops"), "softpop", 0); E(mk("pops") + .4, "softpop", 1); E(mk("coin2") + .05, "coin", 0); E(mk("coin2") + .3, "levelup");
  E(mk("dust") - .5, "lift"); E(mk("kwFungi") - .1, "term"); E(mk("kwFungi") + .2, "shing"); E(mk("rim2") + .02, "rimshot"); E(mk("plonk") + .05, "clunk", 0);
  E(mk("slurp") + .05, "glug", 0); E(mk("bzzt2") + .05, "bzzt"); E(mk("log2") + .1, "upgrade"); E(B("a230b") + .05, "whoosh"); E(B("a230b"), "servo");
  for (let i = 0; i < 6; i++) E(mk("run1") + .05 + i * .28, "runstep"); E(mk("run1") + .2, "whoosh");
  // ---- Act break 2
  E(mk("clk3") + .2, "clocktick"); E(mk("clk3") + .8, "clocktick"); E(mk("clk3") + 1.4, "clocktick"); E(mk("riip") + .4, "taperip"); E(mk("r4") - .3, "tagpop", 0); E(mk("scrub") + .1, "bubble");
  // ---- Act 3
  E(mk("pk3"), "coin", 0); [mk("f3a"), mk("f3b"), mk("f3c")].forEach((t, i) => E(t, "pick", i)); ring(mk("ring3"), mk("bell3") - mk("ring3")); E(mk("bell3"), "bell"); E(mk("bell3") + .05, "stamp");
  E(A("a306") + .7, "sparkle"); { const c = TRX.cue("shrink", "warp", mk("shrinkmove2")); E(c.t, c.k); }
  E(mk("scales") - .2, "tagpop", 0); E(mk("scales") + .5, "tagpop", 1); E(mk("scales") + 1.2, "tagpop", 2); E(mk("drip") + .1, "plip", 0); E(mk("drip") + .6, "plip", 0); E(mk("drip") + 1.0, "gloop"); E(mk("splash") + .05, "gloop"); E(mk("splash") + .2, "plip", 0); E(mk("splash") + .35, "plip", 1);
  E(mk("shapes") - .3, "softpop", 0); E(mk("rod"), "softpop", 0); E(mk("ball"), "softpop", 1); E(mk("spiral"), "softpop", 2); ["g1", "g2", "g3", "g4"].forEach((k, i) => E(mk(k) - .05, "tagpop", i % 3));
  { const c = TRX.cue("pop", "warp", mk("popmove2")); E(c.t, c.k); }
  E(S.pp3.t0, "whoosh"); think(mk("think3")); E(mk("kwMicro") - .1, "term"); E(mk("coin3") + .05, "coin", 0); E(mk("coin3") + .3, "levelup"); E(mk("coin3") - .1, "shing"); E(mk("kwObs") - .1, "term"); E(mk("zip") + .05, "zip");
  E(mk("mont3") + .5, "clunk", 0); E(mk("mont3") + 1.2, "clunk", 1); E(mk("mont3") + 2.0, "clunk", 0); E(mk("mont3") + 3.7, "click"); E(mk("mont3") + 4.9, "taperip");
  E(mk("bzzt3") + .05, "bzzt"); E(mk("log3") + .1, "upgrade"); E(mk("clk4") + .2, "clocktick"); E(mk("crowd") + .2, "tadaa");
  // ---- the climax
  E(mk("pk4"), "coin", 0); E(mk("pk4") + .2, "tadaa"); [mk("c4a"), mk("c4b"), mk("c4c")].forEach((t, i) => E(t, "pick", i)); ring(mk("ring4"), mk("bell4") - mk("ring4")); E(mk("bell4"), "bell"); E(mk("bell4") + .05, "stamp");
  ["k1", "k2", "k3"].forEach((k, i) => E(mk(k) - .2, "softpop", i)); E(B("x05") + .1, "tagpop", 0); E(mk("cricket") + .2, "cricket"); E(mk("cricket") + .7, "cricket"); E(mk("clunk") + .4, "clunk", 0);
  E(B("x09") - .3, "tagpop", 1); E(B("x10") - .2, "tagpop", 2); E(mk("coin4") + .05, "coin", 0); E(mk("coin4") + .3, "levelup"); ["t1", "t2", "t3"].forEach((k, i) => E(mk(k) - .1, "softpop", i));
  E(mk("mont4") + .2, "tagpop", 0); E(mk("mont4") + 1.0, "whirr", 1.2); for (let i = 0; i < 5; i++) E(mk("mont4") + 2.6 + i * .45, "step", i % 2); E(mk("mont4") + 3.4, "paper"); E(mk("mont4") + 6.0, "sparkle");
  E(mk("chip") + .1, "clink"); E(mk("slurp2") + .05, "glug", 0); E(mk("slap") + .05, "snap"); E(mk("shing") + .05, "shing");
  // ---- the counter-examples: the orange ? pops as each lands; a click when a rule is beaten
  for (const r of RULES()) { E(r.q, "tagpop", 2); E(r.beat + .15, "softpop", 0); }
  E(A("c10") + .05, "uhoh"); for (const id of ["c11", "a103", "b04", "d03"]) E(A(id) + 1.2, "sparkle");
  // ---- MISSION COMPLETE, the close, the subscribe beat, the blooper, the sting
  E(mk("stamp") + .62, "bigstamp"); E(mk("stamp") + .8, "fanfare"); E(A("m02") - .05, "cheerhit"); E(mk("exam") + .05, "tagpop", 1); E(mk("tq") + .2, "tagpop", 2);
  for (const c of SUBX.cues({ like: MK("klike") - .55, bell: MK("klike") + .7, sub: MK("klike") + 1.95 })) E(c.t, c.k, c.v);
  E(mk("print") + .6, "whirr", 1.0); for (let i = 0; i < 6; i++) E(mk("chunk") + .1 + i * .3, "clack"); E(mk("rim3") + .02, "rimshot"); [0, 1, 2].forEach((n) => E(mk("dock") + .4 + n * .7, "glow", n));
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  window.CUEBAD = bad;
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
