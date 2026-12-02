// sound_cues.js: TheOneApp, ADVENTURE S1 EP1 "The Great Void Deck Sort" (1 Dec 2026): every sound hangs on the SAME mark or word the
// picture uses (script.py marks, the timeline's words); runs in the page (LT, LE, MK, SCN, TL); dump_cues.js writes window.CUES to
// cues_p1.json; song.js plays it. The ORIGINAL series music (the P4 "Scoop Parade" family; never Kampong Walk), one bar clock, 0.8 s
// crossfades, ducked under every voice: theme (the cold open, the title, the picks' boards, the climax), lite (teaching), tense (the act
// breaks, the clock cards, the truck), calm (under the four lock-in rings and the Think! countdowns, the log cards, the subscribe beat),
// party (MISSION COMPLETE); void-deck and park ambiences under their sets. Comic sounds on the humour bus, never on a word; only the
// series' own synth one-shots (this machine has no sfx library: song.js skips a missing file silently).
window.CUES = (() => { const ev = [], E = (t, k, v) => { if (isFinite(t)) ev.push({ t: Math.round(t * 1000) / 1000, k, v }); }, S = SCN, mk = (k) => TL.marks[k];
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [] };
  const add = (key, a, b) => { if (b > a + .5) R[key].push([a, b]); };
  const A = (id) => TL.lines[id].words[0].a, LB = (id) => TL.lines[id].words[TL.lines[id].words.length - 1].b, B = (id) => TL.lines[id].words[TL.lines[id].words.length - 1].b;
  const ring = (r0, d) => { for (let s = 0; s < d - .01; s += .5) E(r0 + s, "tick", Math.abs(s - Math.round(s)) < .01 ? 1 : 0); for (let s = d - 2; s < d - .01; s += .25) if (Math.abs((s * 2) - Math.round(s * 2)) > .01) E(r0 + s, "tick", 0); };
  const think = (t0) => { for (let s = 0; s < 4; s += 1) E(t0 + s, "tick", 1); E(t0 + 4, "bell"); };
  // ---- the beds (v2: the four MUSIC ONLY beats ride the theme / party bed; the two shrink rides the wonder pad; Uncle Lim's cutaways the deck)
  const T3 = (k, a, b) => add(k, a, b);
  T3("theme", 0, S.title.t1); T3("tense", S.clk1.t0, S.a1.t0 + .3); T3("lite", S.a1.t0 + .3, S.pick1.t0);
  for (const n of [1, 2, 3, 4]) { T3("theme", S["pick" + n].t0, S["lock" + n].t0 + .1); T3("calm", S["lock" + n].t0 + .1, S["lock" + n].t1 + .2); }
  T3("lite", S.pp1.t0, mk("think1") - .2); T3("calm", mk("think1") - .2, mk("thinkE1") + .6); T3("lite", mk("thinkE1") + .6, mk("mont1"));
  T3("party", mk("mont1"), mk("mont1") + 8.4); T3("lite", mk("mont1") + 8.4, mk("log1") - .1); T3("calm", mk("log1") - .1, mk("log1") + 6.2); T3("lite", mk("log1") + 6.2, S.clk2.t0);
  T3("tense", S.clk2.t0, S.pick2.t0);
  T3("lite", S.a2.t0, mk("mont2")); T3("party", mk("mont2"), mk("mont2") + 7.4); T3("lite", mk("mont2") + 7.4, mk("shrinkmove1")); T3("wonder", mk("shrinkmove1"), mk("popmove1") + 1.6);
  T3("calm", S.pp2.t0, mk("thinkE2") + .6); T3("lite", mk("thinkE2") + .6, mk("log2") - .1); T3("calm", mk("log2") - .1, mk("log2") + 7); T3("theme", mk("log2") + 7, S.clk3.t0);
  T3("tense", S.clk3.t0, S.pick3.t0);
  T3("lite", S.a3.t0, mk("shrinkmove2")); T3("wonder", mk("shrinkmove2"), mk("fwip3")); T3("tense", mk("fwip3"), mk("wait3")); T3("calm", mk("wait3"), mk("fwoop")); T3("wonder", mk("fwoop"), mk("popmove2") + 1.6);
  T3("lite", S.a3b.t0, mk("log3") - .1); T3("calm", mk("log3") - .1, LT("l05") - .3); T3("tense", LT("l05") - .3, S.pick4.t0);
  T3("theme", S.clim.t0, mk("mont4")); T3("party", mk("mont4"), mk("mont4") + 7.2); T3("lite", mk("mont4") + 7.2, S.mission.t0 + .3); T3("party", S.mission.t0 + .3, S.sub.t0); T3("calm", S.sub.t0, S.blooper.t0); T3("lite", S.blooper.t0, S.sting.t0); T3("calm", S.sting.t0, mk("black") + .6);
  // ambiences: the void deck (cold open, Act 1, Uncle Lim, the climax), the garden (Act 2 out of the storeroom, Act 3's window and growing)
  T3("deck", 0, S.title.t0); T3("deck", S.a1.t0, S.pick1.t0); T3("deck", S.pp1.t0 + 4, mk("log1")); T3("deck", mk("log1") + 6.2, S.clk2.t0);
  T3("park", mk("mont2"), mk("shrinkmove1")); T3("park", mk("thinkE2"), mk("log2")); T3("deck", S.a3.t0, mk("shrinkmove2")); T3("park", S.a3b.t0, mk("log3")); T3("deck", LT("l05") - .3, S.pick4.t0); T3("deck", S.clim.t0 + 3, S.mission.t0);
  // ---- the cold open
  E(0, "boing"); E(mk("gpop") - .05, "blip"); E(mk("ghop") + .1, "boing"); E(mk("reveal") - .1, "whoosh"); E(mk("reveal") + .1, "slam", 0); E(mk("gulp") + .05, "glug", 0);
  // ---- the title
  E(mk("title") - .1, "whoosh"); E(mk("title") + .05, "slam", 0); E(mk("title") + .4, "slam", 0); E(mk("title") + .9, "slam", 2); E(mk("title") + .9, "titlesting");
  // ---- Act 1
  E(mk("clk1") + .2, "clocktick"); E(mk("r1") - .1, "tagpop", 0); E(mk("whirr"), "whirr", 1.6); E(mk("roll") + .1, "roll"); E(mk("r2") - .1, "tagpop", 1);
  E(mk("pk1"), "coin"); [MK("c1a"), MK("c1b"), MK("c1c")].forEach((t, i) => E(t, "pick", i)); ring(mk("ring1"), mk("bell1") - mk("ring1")); E(mk("bell1"), "bell"); E(mk("bell1") + .05, "stamp");
  E(S.pp1.t0, "whoosh"); think(mk("think1")); E(mk("kick") + .02, "bonk"); E(LT("a117") + .2, "uhoh"); E(mk("coin1") + .05, "coin"); E(mk("coin1") + .3, "levelup"); E(mk("kwClass") - .1, "term");
  ["pr1", "pr2", "pr3", "pr4", "pr5", "pr6"].forEach((k, i) => E(mk(k) - .1, "softpop", i)); E(mk("tap") + .1, "click"); E(mk("tap") + .3, "click"); E(mk("org") - .2, "tagpop", 0);
  E(mk("kwDiv") - .1, "term"); E(mk("kwDiv") + .3, "sparkle"); E(mk("rim1") + .02, "rimshot");
  E(mk("mont1") + .3, "taperip"); E(mk("mont1") + 1.55, "taperip"); E(mk("mont1") + 1.65, "boing"); E(mk("mont1") + 3.9, "sparkle"); E(mk("mont1") + 6.0, "tapestrip"); E(mk("mont1") + 6.4, "clunk", 0); E(mk("mont1") + 7.0, "tapestrip");
  E(mk("bzzt1") + .05, "bzzt"); E(mk("log1") + .1, "upgrade");
  // ---- Act break 1
  E(mk("clk2") + .2, "clocktick"); E(mk("clk2") + .9, "clocktick"); E(mk("creak") + .1, "creak"); E(mk("creak") + .5, "creak"); E(mk("r3") - .3, "tagpop", 2);
  // ---- Act 2
  E(mk("pk2"), "coin"); ring(mk("ring2"), mk("bell2") - mk("ring2")); E(mk("bell2"), "bell"); E(mk("bell2") + .05, "stamp");
  E(mk("kwWilt") - .1, "term"); E(mk("mont2") + .6, "step"); E(mk("mont2") + 1.2, "step"); E(mk("mont2") + 2.8, "trickle"); E(mk("mont2") + 3.8, "trickle"); E(mk("mont2") + 6.0, "sparkle");
  E(mk("glug") + .1, "glug", 0); E(mk("glug") + .35, "glug", 1);
  E(mk("trom1") + .1, "sadtrombone"); E(mk("twink") - .2, "sparkle");
  { const c = TRX.cue("shrink", "warp", MK("shrinkmove1")); E(c.t, c.k); }
  E(LT("a2s3") + .5, "sparkle"); E(LT("a2s4") + 1.5, "term"); E(LT("a217") + .2, "uhoh"); E(mk("dim") + .1, "softwhoo", 1); E(mk("bubbles") - .5, "plip"); E(mk("bubbles") + .4, "plip"); E(mk("bubbles") + 1.3, "plip");
  { const c = TRX.cue("pop", "warp", MK("popmove1")); E(c.t, c.k); }
  E(S.pp2.t0, "whoosh"); think(mk("think2")); E(mk("ding2") + .1, "coin"); E(mk("coin2") + .05, "coin"); E(mk("coin2") + .3, "levelup");
  E(mk("bzzt2") + .05, "bzzt"); E(mk("log2") + .1, "upgrade");
  E(mk("crunch") + .2, "snap"); E(LB("a237") + .05, "whoosh"); E(LB("a237"), "servo");
  // ---- Act break 2
  E(mk("clk3") + .2, "clocktick"); E(mk("clk3") + .8, "clocktick"); E(mk("fwip") + .05, "flap", 0); E(mk("r4") - .2, "tagpop", 0); E(mk("r5") - .2, "tagpop", 1);
  // ---- Act 3
  E(mk("pk3"), "coin"); ring(mk("ring3"), mk("bell3") - mk("ring3")); E(mk("bell3"), "bell"); E(mk("bell3") + .05, "stamp");
  E(LT("a3n1") + .8, "sparkle"); { const c = TRX.cue("shrink", "warp", MK("shrinkmove2")); E(c.t, c.k); }
  E(mk("boop") + .15, "bonk"); [0, .55, 1.1].forEach((d, i) => E(mk("fwip3") + d, "flap", i)); E(mk("kwResp") - .1, "term");
  E(mk("wait3") + .3, "clocktick"); E(mk("wait3") + 1.2, "tick"); E(mk("wait3") + 1.8, "tick"); E(mk("wait3") + 3.6, "tick"); E(mk("wait3") + 5.0, "tick"); E(mk("fwoop") + .3, "flap", 3); E(mk("fwoop") + .4, "sparkle");
  E(mk("coin3") + .05, "coin"); E(mk("coin3") + .3, "levelup"); { const c = TRX.cue("pop", "warp", MK("popmove2")); E(c.t, c.k); }
  E(mk("shing") + .05, "shing"); E(mk("clap") + .02, "snap"); E(mk("clap") + .35, "servo"); E(mk("rim2") + .02, "rimshot"); E(mk("pat2") + .3, "pat");
  E(mk("lapse") + 1.0, "softpop", 0); E(mk("lapse") + 1.7, "softpop", 2); E(mk("kwRepro") - .1, "term"); E(mk("spores") - .1, "tagpop", 0); E(mk("turn") - .3, "paper"); E(mk("crack") + .1, "snap");
  E(mk("kwExt") - .1, "sadnote"); E(mk("bzzt3") + .05, "bzzt"); E(mk("log3") + .1, "upgrade");
  [0, .7, 1.4].forEach((d) => E(mk("truck") + d, "beep")); E(mk("clk4") + .2, "clocktick");
  // ---- the climax
  E(mk("pk4"), "coin"); E(mk("pk4") + .2, "cheerhit"); [MK("c4a"), MK("c4b"), MK("c4c")].forEach((t, i) => E(t, "pick", i)); ring(mk("ring4"), mk("bell4") - mk("ring4")); E(mk("bell4"), "bell"); E(mk("bell4") + .05, "stamp");
  E(B("x06") + .1, "tagpop", 0); E(B("x07") + .1, "tagpop", 1); E(B("x08") + .1, "tagpop", 2); E(mk("cricket") + .2, "cricket"); E(mk("cricket") + .7, "cricket");
  E(mk("coin4") + .05, "coin"); E(mk("coin4") + .3, "levelup"); ["t1", "t2", "t3"].forEach((k, i) => E(mk(k) - .1, "softpop", i));
  E(mk("mont4") + .5, "clang"); E(mk("mont4") + 1.7, "clunk", 0); E(mk("mont4") + 3.85, "taperip"); E(mk("mont4") + 4.2, "curious"); E(mk("mont4") + 5.7, "sparkle");
  E(mk("pat1") - .3, "pat"); E(mk("vroom") + .2, "whoosh"); E(mk("safe") + .2, "sparkle");
  // ---- v3: the counter-examples and new ideas (the orange ? pops as each counter-example lands; a click when a rule is beaten)
  E(mk("huh") + .05, "uhoh"); E(LT("c09a") + 2.0, "sigh"); E(mk("click") - .05, "click"); E(mk("click") + .3, "servo"); E(mk("chirpB") + .1, "cricket"); E(mk("chirpB") + .6, "cricket");
  E(mk("yipe") - .4, "boing"); E(mk("push") + .25, "roll"); E(mk("seedl"), "softpop", 1);
  for (const r of RULES()) { E(r.q, "tagpop", 2); E(r.beat + .15, "softpop", 0); }
  for (const id of ["c09b", "a106", "b04", "d01c"]) E(LT(id) + 1.5, "sparkle");
  // ---- MISSION COMPLETE, the close, the subscribe beat, the blooper, the sting
  E(mk("stamp") + .62, "bigstamp"); E(mk("stamp") + .8, "fanfare"); E(A("m02") - .05, "cheerhit"); E(mk("exam") + .05, "tagpop", 1);
  for (const c of SUBX.cues({ like: MK("klike") - .55, bell: MK("klike") + .7, sub: MK("klike") + 1.95 })) E(c.t, c.k, c.v);
  E(mk("stick") + .35, "snap"); E(mk("snore") + .4, "sigh"); E(mk("rim3") + .02, "rimshot"); [0, 1, 2].forEach((n) => E(mk("dock") + .4 + n * .7, "glow", n));
  for (const k of Object.keys(R)) R[k].sort((a, b) => a[0] - b[0]);
  return { ev: ev.sort((a, b) => a.t - b.t), R, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
