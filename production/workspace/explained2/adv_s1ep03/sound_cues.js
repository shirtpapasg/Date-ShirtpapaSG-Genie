// sound_cues.js: TheOneApp, ADVENTURE S1 EP3 "The Garden Show Shuffle" (2 Dec 2026): every sound hangs on the SAME mark or word the
// picture uses (script.py marks, the timeline's words); runs in the page; dump_cues.js writes window.CUES to cues_p1.json; song.js plays
// it. The series music as S1 EP1 and EP2 (theme, lite, tense, calm, party, wonder; never Kampong Walk), the music down to 10% under every
// lock-in ring and Think! countdown (the calm bed + song.js's duck), the garden (park) and void-deck ambiences under their sets. EVERY cue
// passes a finite value where song.js takes one (the guard below drops any non-finite time or value and lists it in window.CUEBAD). Light
// synth sounds only (no long sample beds), as EP2, so the 13-minute mix fits in memory.
window.CUES = (() => { const ev = [], bad = [], E = (t, k, v) => { if (!isFinite(t) || (v !== undefined && !isFinite(v))) { bad.push([t, k, v]); return; } ev.push(v === undefined ? { t: Math.round(t * 1000) / 1000, k } : { t: Math.round(t * 1000) / 1000, k, v }); };
  const S = SCN, mk = (k) => TL.marks[k];
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (isFinite(a) && isFinite(b) && b > a + .5) R[key].push([a, b]); };
  const A = (id) => TL.lines[id].words[0].a, B = (id) => TL.lines[id].words[TL.lines[id].words.length - 1].b;
  const ring = (r0, d) => { for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); };
  const think = (t0) => { for (let s = 0; s < 4; s += 1) E(t0 + s, "tick", 1); E(t0 + 4, "bell"); };
  const T3 = add;
  // ---- the beds
  T3("lite", 0, mk("reveal") - .2); T3("tense", mk("reveal") - .2, A("c10") - .2); T3("calm", A("c10") - .2, S.title.t0); T3("theme", S.title.t0, S.title.t1);
  T3("tense", S.clk1.t0, S.pick1.t0);
  for (const n of [1, 2, 3, 4]) { T3("theme", S["pick" + n].t0, S["lock" + n].t0 + .1); T3("calm", S["lock" + n].t0 + .1, S["lock" + n].t1 + .2); }
  T3("party", mk("mont1"), mk("mont1") + 7.0); T3("lite", S.pp1.t0, mk("think1") - .2); T3("calm", mk("think1") - .2, mk("thinkE1") + .6); T3("lite", mk("thinkE1") + .6, mk("log1") - .1);
  T3("calm", mk("log1") - .1, mk("log1") + 6.2); T3("lite", mk("log1") + 6.2, S.clk2.t0);
  T3("tense", S.clk2.t0, S.pick2.t0);
  T3("lite", S.a2.t0, mk("shrinkmove1")); T3("wonder", mk("shrinkmove1"), mk("crack")); T3("party", mk("crack"), mk("flump") + 1.0); T3("wonder", mk("flump") + 1.0, mk("popmove1") + 1.6);
  T3("calm", S.pp2.t0, mk("thinkE2") + .6); T3("lite", mk("thinkE2") + .6, mk("log2") - .1); T3("calm", mk("log2") - .1, mk("log2") + 6.4); T3("party", mk("log2") + 6.4, S.clk3.t0);
  T3("tense", S.clk3.t0, S.pick3.t0);
  T3("lite", S.a3.t0, mk("shrinkmove2")); T3("wonder", mk("shrinkmove2"), mk("flomp")); T3("tense", mk("flomp"), mk("phew")); T3("wonder", mk("phew"), mk("popmove2") + 1.6); T3("lite", mk("popmove2") + 1.6, S.pp3.t0);
  T3("calm", S.pp3.t0, mk("thinkE3") + .6); T3("lite", mk("thinkE3") + .6, mk("log3") - .1); T3("calm", mk("log3") - .1, mk("log3") + 6.4); T3("lite", mk("log3") + 6.4, S.clk4.t0);
  T3("tense", S.clk4.t0, S.pick4.t0);
  T3("theme", S.clim.t0, mk("mont4")); T3("party", mk("mont4"), mk("mont4") + 7.2); T3("lite", mk("mont4") + 7.2, S.mission.t0 + .3); T3("party", S.mission.t0 + .3, S.sub.t0); T3("calm", S.sub.t0, S.blooper.t0); T3("lite", S.blooper.t0, S.sting.t0); T3("calm", S.sting.t0, mk("black") + .6);
  // ambiences: the estate garden (park), the void deck (Uncle Lim's papaya by the bicycles)
  T3("park", S.a1.t0, S.pp1.t0); T3("park", S.pp1.t0 + 4, A("l01") - .3); T3("deck", A("l01") - .3, B("l02") + .5); T3("park", B("l02") + .5, mk("log1"));
  T3("park", S.brk1.t0 + 3.6, S.pick2.t0); T3("park", S.a2.t0, mk("shrinkmove1")); T3("park", mk("thinkE2"), A("l03") - .3); T3("deck", A("l03") - .3, B("l04") + .4); T3("park", B("l04") + .4, mk("log2"));
  T3("park", S.brk2.t0, S.pick3.t0); T3("park", S.a3.t0, mk("shrinkmove2")); T3("park", mk("popmove2") + 1.6, S.pp3.t0); T3("park", mk("thinkE3"), A("l05") - .3); T3("deck", A("l05") - .3, B("l06") + .5); T3("park", B("l06") + .5, mk("log3"));
  T3("park", S.clk4.t0 + 2, S.pick4.t0); T3("park", S.clim.t0 + 3, A("x12") - .3); T3("deck", A("x12") - .3, B("x12") + .6); T3("park", B("x12") + .6, S.mission.t0); T3("park", S.blooper.t0, S.sting.t0);
  // ---- the cold open (the fungi shed)
  E(.2, "creak"); E(mk("squeeze") + .1, "gloop"); E(mk("gpop") - .05, "blip"); E(mk("ghop") + .1, "boing");
  E(mk("reveal") - .1, "whoosh"); E(mk("reveal") + .1, "slam", 0); E(mk("r1") - .3, "tagpop", 0); E(mk("fish") - .2, "softpop", 1); E(mk("gulp") + .05, "glug", 0);
  // ---- the title
  E(mk("title") - .1, "whoosh"); E(mk("title") + .05, "slam", 0); E(mk("title") + .4, "slam", 0); E(mk("title") + .9, "slam", 2); E(mk("title") + .9, "titlesting");
  // ---- Act 1
  E(mk("clk1") + .2, "clocktick");
  E(mk("pk1"), "coin", 0); [mk("f1a"), mk("f1b"), mk("f1c")].forEach((t, i) => E(t, "pick", i)); ring(mk("ring1"), mk("bell1") - mk("ring1")); E(mk("bell1"), "bell"); E(mk("bell1") + .05, "stamp");
  E(mk("mont1") + .3, "lift"); for (let i = 0; i < 8; i++) E(mk("mont1") + .6 + i * .45, "step", i % 2); E(mk("mont1") + 4.6, "clunk", 0); E(mk("mont1") + 5.6, "sparkle");
  E(S.pp1.t0, "whoosh"); think(mk("think1")); ["fl", "fs", "fr"].forEach((k, i) => E(mk(k) - .1, "softpop", i)); E(mk("cap") + .05, "tagpop", 1); E(mk("food1"), "sparkle");
  E(mk("coin1") + .05, "coin", 0); E(mk("coin1") + .3, "levelup"); E(mk("mwah") + .1, "pffrt"); E(mk("bedF") + .05, "shing"); E(mk("bedN") + .05, "shing");
  E(mk("stomp") + .2, "thump"); E(mk("stomp") + .6, "thump"); E(mk("div") + .1, "sparkle"); E(mk("bzzt1") + .05, "bzzt"); E(mk("log1") + .1, "upgrade");
  E(mk("fan") + .1, "flap", 0); E(mk("fan") + .4, "flap", 1);
  // ---- Act break 1
  E(mk("clk2") + .2, "clocktick"); E(mk("clk2") + .9, "clocktick"); E(mk("epic") + .1, "whooshbig"); E(mk("epic") + 3.0, "dundun"); E(mk("r2") - .3, "tagpop", 2);
  // ---- Act 2 (the ride into Fernando's spore bag)
  E(mk("pk2"), "coin", 0); [mk("f2a"), mk("f2b"), mk("f2c")].forEach((t, i) => E(t, "pick", i)); ring(mk("ring2"), mk("bell2") - mk("ring2")); E(mk("bell2"), "bell"); E(mk("bell2") + .05, "stamp");
  E(mk("flip") + .2, "leafflop"); E(mk("twink"), "sparkle");
  { const c = TRX.cue("shrink", "warp", mk("shrinkmove1")); E(c.t, c.k); }
  E(mk("boop") + .1, "boop", 0); E(mk("kwNF") - .1, "term"); E(mk("crack") + .05, "snap"); [.6, .9, 1.2].forEach((d, i) => E(mk("crack") + d, "softpop", i)); E(mk("whee") + .1, "whooshout");
  E(mk("flump") + .05, "flump"); E(mk("weeks") - .1, "timelapse"); E(mk("sniff") + .1, "glug", 1);
  { const c = TRX.cue("pop", "warp", mk("popmove1")); E(c.t, c.k); }
  E(S.pp2.t0, "whoosh"); think(mk("think2")); E(mk("cases") - .1, "softpop", 0); E(mk("coin2") + .05, "coin", 0); E(mk("coin2") + .3, "levelup");
  E(mk("purple") - .1, "softpop", 1); ["s1", "s2", "s3"].forEach((k, i) => E(mk(k) - .05, "tagpop", i)); E(mk("d1") - .05, "tagpop", 0); E(mk("d2") - .05, "tagpop", 1);
  E(mk("sing") + .2, "kazoo"); E(mk("bzzt2") + .05, "bzzt"); E(mk("log2") + .1, "upgrade"); E(mk("zoom") - .1, "whoosh"); E(mk("zoom"), "servo");
  for (let i = 0; i < 6; i++) E(mk("run1") + .05 + i * .28, "runstep"); E(mk("run1") + .2, "whoosh");
  // ---- Act break 2
  E(mk("clk3") + .2, "clocktick"); E(mk("clk3") + .8, "clocktick"); E(mk("clk3") + 1.4, "clocktick"); E(mk("scrape") + .1, "scratch"); E(mk("r3") - .3, "tagpop", 0); E(mk("pink") + .1, "sparkle");
  // ---- Act 3 (the ride into the chilli flower)
  E(mk("pk3"), "coin", 0); E(mk("hah") + .2, "boing"); [mk("f3a"), mk("f3b"), mk("f3c")].forEach((t, i) => E(t, "pick", i)); ring(mk("ring3"), mk("bell3") - mk("ring3")); E(mk("bell3"), "bell"); E(mk("bell3") + .05, "stamp");
  E(mk("r4") - .3, "tagpop", 2); E(mk("pucker") + .1, "squeak"); E(mk("twink2"), "sparkle");
  { const c = TRX.cue("shrink", "warp", mk("shrinkmove2")); E(c.t, c.k); }
  E(mk("days") - .1, "timelapse"); E(mk("flomp") + .1, "flopsoft"); E(mk("flomp") + .8, "flopsoft"); E(mk("creak") + .1, "creak"); E(mk("phew") + .2, "sigh"); E(mk("achoo") + .1, "pffrt");
  E(mk("ff1") - .1, "softpop", 0); E(mk("ff2") - .1, "softpop", 1);
  { const c = TRX.cue("pop", "warp", mk("popmove2")); E(c.t, c.k); }
  ["sw", "so", "sp"].forEach((k, i) => E(mk(k) - .05, "tagpop", i));
  E(S.pp3.t0, "whoosh"); think(mk("think3")); E(mk("chop") + .05, "snip"); E(mk("coin3") + .05, "coin", 0); E(mk("coin3") + .3, "levelup");
  E(mk("nom") + .1, "tummy"); E(mk("thunk") + .05, "thump"); E(mk("r5") - .3, "tagpop", 1); E(mk("swish") + .1, "whiff"); E(mk("ow") + .05, "bonk");
  E(mk("needle") - .1, "softpop", 0); E(mk("stemc") - .1, "softpop", 1); E(mk("usually") - .1, "term"); E(mk("bud") + .05, "softpop", 2); E(mk("bloom") + .1, "sparkle");
  E(mk("scroll") + .1, "beepboop"); ["p1", "p2", "p3", "p4", "p5"].forEach((k, i) => E(mk(k) - .05, "tagpop", i % 3)); E(mk("kwPlant") - .1, "term"); E(mk("kwPlant") + .3, "shing");
  ["ph1", "ph2", "ph3"].forEach((k, i) => E(mk(k) - .2, "softpop", i)); E(mk("bzzt3") + .05, "bzzt"); E(mk("log3") + .1, "upgrade");
  // ---- the climax (judging at 5:00 p.m.)
  E(mk("clk4") + .2, "clocktick"); E(mk("judges") + .2, "clap");
  E(mk("pk4"), "coin", 0); E(mk("pk4") + .2, "tadaa"); [mk("c4a"), mk("c4b"), mk("c4c")].forEach((t, i) => E(t, "softpop", i)); [mk("f4a"), mk("f4b"), mk("f4c")].forEach((t, i) => E(t, "pick", i));
  ring(mk("ring4"), mk("bell4") - mk("ring4")); E(mk("bell4"), "bell"); E(mk("bell4") + .05, "stamp");
  ["k1", "k2", "k3"].forEach((k, i) => E(mk(k) - .2, "softpop", i)); E(mk("fence") + .1, "rustle"); E(mk("coin4") + .05, "coin", 0); E(mk("coin4") + .3, "levelup");
  E(mk("whirr") + .1, "whirr", 1.2); ["t1", "t2", "t3"].forEach((k, i) => E(mk(k) - .1, "softpop", i));
  E(mk("mont4") + .3, "lift"); for (let i = 0; i < 8; i++) E(mk("mont4") + .6 + i * .45, "step", i % 2); E(mk("mont4") + 5.0, "clunk", 0); E(mk("mont4") + 6.0, "sparkle");
  E(mk("clink") + .1, "clink"); E(mk("pat") - .2, "pat");
  // ---- the counter-examples: the orange ? pops as each lands; a click when a rule is beaten
  for (const r of RULES()) { E(r.q, "tagpop", 2); E(r.beat + .15, "softpop", 0); }
  E(A("c10") + .05, "uhoh"); for (const id of ["c09", "c12", "b03", "d03", "a308", "a327"]) E(A(id) + 1.2, "sparkle");
  // ---- MISSION COMPLETE, the close, the subscribe beat, the blooper, the sting
  E(mk("stamp") + .62, "bigstamp"); E(mk("stamp") + .8, "fanfare"); E(A("m02") - .05, "cheerhit"); E(mk("exam") + .05, "tagpop", 1); E(mk("tq") + .2, "tagpop", 2);
  for (const c of SUBX.cues({ like: MK("klike") - .55, bell: MK("klike") + .7, sub: MK("klike") + 1.95 })) E(c.t, c.k, c.v);
  E(mk("flop") + .1, "flop"); E(mk("rim3") + .02, "rimshot"); [0, 1, 2].forEach((n) => E(mk("dock") + .4 + n * .7, "glow", n));
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  window.CUEBAD = bad;
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
