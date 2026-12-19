// sound_cues.js: TheOneApp, ADVENTURE S1 EP6 "Seven Days to the Swarm" (the 2D build, 17 Dec 2026): every sound hangs on the SAME mark
// or word the picture uses (script.py marks, the timeline's words); runs in the page; dump_cues.js writes window.CUES to cues_p1.json;
// song.js plays it. The music stays serious: the tense bed (the ticking clock) is the episode's main bed, the calm bed for the hall, the
// sick and the garden, the noir voicing for the Fog Man, the action voicing for the chase and the rescue, the journey pad for the two
// rides; the bouncy theme and the party finale are not used. Rain from the Day 6 card to the end of the night; the hall's murmur; birds
// and wind outside by day. EVERY cue passes a finite value where song.js takes one (the guard drops any other and lists it in CUEBAD).
window.CUES = (() => { const ev = [], bad = [], E = (t, k, v) => { if (!isFinite(t) || (v !== undefined && !isFinite(v))) { bad.push([t, k, v]); return; } ev.push(v === undefined ? { t: Math.round(t * 1000) / 1000, k } : { t: Math.round(t * 1000) / 1000, k, v }); };
  const S = SCN, mk = (k) => TL.marks[k];
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [], rain: [], hallamb: [] };
  const add = (key, a, b) => { if (isFinite(a) && isFinite(b) && b > a + .5) R[key].push([a, b]); };
  const A = (id) => TL.lines[id].words[0].a, B = (id) => TL.lines[id].words[TL.lines[id].words.length - 1].b, C0 = (id) => CB(id);
  // ---- the music beds, in order (each [bed, from]; a bed runs to the next one's start)
  const SEQ = [["calm", 0], ["tense", C0("c02")], ["noir", C0("c07")], ["tense", C0("c08")], ["action", S.title.t0 - .2], ["tense", S.a1.t0], ["noir", C0("a101")], ["tense", C0("a102")], ["calm", mk("patter")], ["tense", C0("a111")],
    ["wonder", mk("shrinkmove1")], ["calm", mk("popmove1") + 1.5], ["tense", S.a2.t0], ["calm", C0("a201")], ["tense", C0("a202")], ["calm", C0("a206")], ["lite", C0("a208")], ["tense", mk("mont2")], ["noir", C0("a215")], ["calm", C0("a218")],
    ["tense", S.a3.t0], ["calm", C0("a301")], ["noir", C0("a302")], ["tense", C0("a303")], ["wonder", mk("shrinkmove2")], ["action", mk("chase")], ["tense", mk("popmove2") + 1.5], ["calm", mk("flap")], ["lite", mk("mont3")], ["calm", C0("a318")], ["noir", mk("slosh")], ["tense", C0("a322")],
    ["tense", S.clim.t0], ["action", C0("x06")], ["calm", C0("x10")], ["action", C0("x11")], ["calm", C0("x14")], ["calm", S.day7.t0], ["lite", C0("z07")], ["calm", S.close.t0], ["lite", C0("z11")], ["noir", C0("z13")], ["lite", S.sub.t0], ["calm", S.endc.t0], [null, mk("black") + .4]];
  for (let i = 0; i + 1 < SEQ.length; i++) if (SEQ[i][0]) add(SEQ[i][0], SEQ[i][1], SEQ[i + 1][1]);
  // merge a bed's touching spans (calm -> calm), so it does not dip
  for (const k of Object.keys(R)) { R[k].sort((a, b) => a[0] - b[0]); const o = []; for (const s of R[k]) { if (o.length && s[0] <= o[o.length - 1][1] + .05) o[o.length - 1][1] = Math.max(o[o.length - 1][1], s[1]); else o.push(s); } R[k] = o; }
  // ---- ambiences: the hall's murmur, birds and wind outside by day, the Day 7 court (birds, people), the rain of the last night
  add("hallamb", mk("hall1"), mk("siren")); add("hallamb", C0("c06"), C0("c07")); add("hallamb", C0("a201"), C0("a209")); add("hallamb", C0("a212"), C0("a213"));
  add("park", C0("c01"), mk("hall1")); add("park", mk("siren"), C0("c06")); add("park", C0("c07"), S.title.t0); add("park", S.a1.t0, mk("shrinkmove1")); add("park", mk("popmove1") + 1.5, S.a2.t0); add("park", C0("a209"), C0("a212")); add("park", C0("a213"), S.a3.t0);
  add("park", S.a3.t0, mk("shrinkmove2")); add("park", mk("popmove2") + 1.5, S.clim.t0); add("deck", S.day7.t0, C0("z06")); add("park", C0("z06"), mk("click"));
  add("rain", S.clim.t0 + .6, S.day7.t0 - .2);
  // ---- the cold open
  [.5, 1.6, 2.7].forEach((d, i) => E(d, "dripp", i % 2)); E(A("c01") - .3, "whooshbig"); E(WA("c01", "eighty"), "tagpop", 1); E(mk("hall1") + 3.1, "cloth"); E(WA("c02", "tough") - .1, "heartbeat"); E(A("c03") + .7, "heartbeat"); E(A("c04") - .1, "uhoh");
  E(mk("siren") + .2, "siren"); E(mk("siren") + .9, "whoosh"); E(WA("c05", "seven") - .05, "slam", 0); E(WA("c05", "seven") + .1, "clocktick"); E(A("c07") - .2, "hiss"); E(mk("note1") + .3, "paper"); E(mk("note1") + 1.0, "marker"); E(mk("note1") + 1.2, "sadnote"); E(A("c09") + .2, "paper");
  // ---- the title: seven counters flip, the title slams
  for (let i = 0; i < 7; i++) E(mk("title") + .08 + i * .1, "tick", i === 6 ? 1 : 0); E(mk("title") + .9, "slam", 0); E(mk("title") + 1.2, "slam", 2); E(mk("title") + 1.2, "trailerboom"); E(mk("title") + 1.9, "whoosh");
  // ---- the day clocks (TICK; TICK, TICK; ...)
  const clk = (m, n) => { E(mk(m) + .05, "whoosh"); for (let i = 0; i < 3; i++) E(mk(m) + .25 + i * .22, "softpop", i); for (let i = 0; i < n; i++) E(mk(m) + 1.0 + i * .32, "tick", 1); };
  clk("clk1", 1); clk("clk2", 2); clk("clk3", 3); clk("clk4", 1); clk("clk5", 0);
  // ---- Act 1: the garden, ride 1
  E(A("a101") + .2, "hiss"); E(WA("a101", "upgrade") + .3, "blip"); E(A("a102") + .1, "upgrade"); E(WA("a102", "fogging"), "hiss"); E(WA("a102", "fogging") + 1.2, "hiss"); E(WA("a103", "that") - .1, "softpop", 1); E(WA("a105", "down") + .2, "clunk", 0);
  for (let i = 0; i < 8; i++) E(mk("patter") + .2 + i * .12, "softpop", i % 3); E(mk("patter") + 1.5, "sadnote"); E(WA("a107", "wand"), "clunk", 1); E(WA("a107", "insufficient") - .1, "beep"); E(A("a108") + .5, "timelapse");
  ["egg", "larva", "pupa", "adult"].forEach((w, i) => E(WA("a109", w) - .15, "tagpop", i % 3)); E(WA("a110", "seven"), "clocktick"); E(WA("a110", "seven") - .1, "term"); E(A("a111") + .5, "dripp", 0); E(A("a112") - .2, "sparkle");
  { const c = TRX.cue("shrink", TRS, mk("shrinkmove1")); E(c.t, c.k); } E(mk("shrinkmove1") + 1.5, "bubble"); E(WA("a114", "stagnant") - .1, "term"); for (let i = 0; i < 5; i++) E(mk("wrig") + .3 + i * .5, "softpop", i % 3); E(WA("a116", "snorkel") - .1, "tagpop", 0); E(WA("a116", "near") - .1, "tagpop", 1);
  E(WA("a117", "swim") - .1, "tagpop", 0); E(WA("a117", "neither") - .1, "tagpop", 1); E(mk("crack") + .5, "snap"); E(mk("crack") + 1.6, "buzz", .9); ["egg", "larva", "pupa", "adult"].forEach((w, i) => E(WA("a118", w) - .15, "tagpop", i % 3)); E(WA("a119", "again") - .05, "uhoh"); E(WA("a119", "repeated"), "tagpop", 2);
  E(mk("vrrm") + .1, "buzz", 2.3); E(mk("vrrm") + .9, "whooshbig"); { const c = TRX.cue("pop", TRS, mk("popmove1")); E(c.t, c.k); }
  E(WA("a120", "water") - .2, "marker"); E(WA("a120", "swarm") - .6, "marker"); E(A("a121") + .4, "pour", 0); E(A("a121") + 1.0, "splashsmall");
  // ---- Act 2: the hunt
  E(WA("a201", "intensive") - .1, "tagpop", 0); E(A("a201") + .3, "heartbeat"); E(WA("a201", "platelets"), "heartbeat"); E(A("a202") - .25, "bzzt"); E(WA("a203", "mopped") + .3, "softpop", 1); E(A("a203") + 2.2, "dripp", 1); E(A("a205") + .6, "clunk", 0); E(A("a205") + 1.5, "clunk", 1); E(A("a205") + 2.6, "sadnote");
  E(WA("a206", "some") - .1, "term"); E(WA("a207", "paracetamol") - .1, "tagpop", 2); E(A("a208") + .2, "paper"); for (let i = 0; i < 8; i++) E(A("a208") + .4 + i * .14, "softpop", i % 3); for (let i = 0; i < 5; i++) E(A("a209") + .5 + i * .32, "marker");
  E(A("a210") + 1.2, "pour", 0); E(A("a210") + 1.7, "splashsmall"); E(WA("a211", "turn") + .2, "clunk", 0); E(WA("a211", "turn") + .5, "clunk", 1); E(WA("a211", "eggs") - .1, "tagpop", 1); E(A("a212") + .8, "pour", 1); E(A("a213") + .6, "thump"); E(A("a213") + 1.8, "thump"); E(A("a213") + 3.0, "thump"); E(A("a214") + .1, "clang");
  for (let i = 0; i < 3; i++) { E(mk("mont2") + .5 + i * .5, "clunk", i % 2); E(mk("mont2") + 1.0 + i * .5, "pour", i); } E(mk("mont2") + 3.3, "scratch"); E(mk("mont2") + 4.6, "scratch"); E(mk("mont2") + 6.3, "snap"); E(mk("mont2") + 7.3, "cloth"); for (let i = 0; i < 6; i++) E(mk("mont2") + 6.4 + i * .4, "softpop", i % 3);
  E(A("a215") - .2, "hiss"); E(WA("a215", "thirty") - .2, "paper"); E(mk("tdrip") + .4, "dripp", 0); E(mk("tdrip") + 1.5, "dripp", 1); E(mk("tdrip") + 2.4, "dripp", 0); E(A("a217") + .1, "thump"); E(WA("a217", "pond") - .05, "tagpop", 0); E(A("a218") + .2, "heartbeat"); E(B("a218") + .1, "heartbeat");
  // ---- Act 3: the pond twist, ride 2
  E(WA("a302", "upgrade") + .2, "blip"); E(A("a303") + .2, "upgrade"); E(WA("a303", "draining") + .4, "glug", 0); E(WA("a303", "draining") + .8, "glug", 1); E(WA("a303", "draining") + .2, "waterroar", 3); E(B("a303") + .02, "bzzt"); E(WA("a304", "fish") - .2, "softpop", 1);
  E(A("a306") - .15, "fallbeep"); E(A("a306") + 1.6, "beep"); E(A("a307") - .2, "sparkle"); { const c = TRX.cue("shrink", TRS, mk("shrinkmove2")); E(c.t, c.k); } E(mk("shrinkmove2") + 1.5, "bubble");
  E(mk("gulp") + .3, "whooshbig"); E(mk("gulp") + 1.25, "gulp"); E(WA("a310", "eat"), "gulp"); E(WA("a310", "eat") + .1, "tagpop", 0); E(mk("chase") + .1, "whoosh"); for (let i = 0; i < 9; i++) E(mk("chase") + .2 + i * .36, "runstep"); E(mk("chase") + 3.5, "waterroar", 3.6); E(mk("chase") + 3.6, "whooshbig");
  E(A("a311") - .1, "waterroar", 3); E(mk("roar"), "waterroar", 3.2); E(mk("roar") + .2, "clang"); E(mk("roar") + 1.1, "thump"); E(mk("roar") + 1.9, "thump"); E(A("a312") - .1, "waterroar", 4); E(A("a312") + 1.2, "ropetie");
  { const c = TRX.cue("pop", TRS, mk("popmove2")); E(c.t, c.k); } E(WA("a314", "pump") + .45, "clunk", 0); E(WA("a314", "pump") + .5, "standdown"); for (let i = 0; i < 6; i++) E(mk("flap") + .3 + i * .55, "flopsoft"); E(mk("flap") + 1.2, "tagpop", 1); E(A("a316") - .3, "sadnote"); E(WA("a317", "eat"), "softpop", 0);
  for (let i = 0; i < 7; i++) E(mk("mont3") + .3 + i * .45, "step", i % 2); E(mk("mont3") + 1.6, "splashsmall"); E(mk("mont3") + 3.6, "servo"); E(mk("mont3") + 4.4, "trickle"); E(WA("a318", "know") - .2, "term"); E(WA("a318", "break") - .2, "term");
  E(mk("slosh") + .2, "clunk", 1); E(mk("slosh") + 1.0, "splashsmall"); E(WA("a320", "stays"), "paper"); E(A("a322") + .2, "softpop", 2); E(B("a322") + .1, "thunder");
  // ---- the climax: the storm, the roof, the rescue
  E(mk("thunder") + .12, "thunder"); E(mk("thunder") + .15, "crackbig"); E(A("x01") + .5, "heartbeat"); E(WA("x01", "gums"), "heartbeat"); E(A("x02") + .2, "beep"); E(A("x03") + 1.2, "creak"); E(A("x03") + 2.4, "dripp", 1); E(A("x03") + 3.2, "creak"); E(WA("x04", "six"), "thunder");
  E(A("x05") + 1.5, "creak"); E(WA("x06", "basil") - .1, "thunder"); E(WA("x07", "accepted") - .3, "click"); E(WA("x07", "accepted") + .1, "beep"); for (let i = 0; i < 6; i++) E(mk("mont4") + .3 + i * .4, "step", i % 2); for (let i = 0; i < 8; i++) E(mk("mont4") + 2.9 + i * .33, "runstep"); E(mk("mont4") + 5.7, "waterroar", 2.6); E(mk("mont4") + 6.0, "thunder");
  E(A("x08") + .3, "creak"); E(mk("beam") + .25, "crackbig"); E(mk("beam") + .9, "creak"); E(mk("beam") + 1.6, "crackbig"); for (let i = 0; i < 10; i++) E(mk("run") + .15 + i * .3, "runstep"); E(mk("run") + 3.5, "collapse"); E(mk("run") + 4.3, "waterroar", 2.4); E(mk("run") + 5.2, "clang"); for (let i = 0; i < 8; i++) E(mk("run") + 3.6 + i * .36, "runstep");
  E(A("x10") - .2, "siren"); E(A("x11") + .1, "waterroar", 4); E(A("x11") + .3, "splashsmall"); E(WA("x11", "edge") + .2, "crackbig"); E(mk("snapm") + .1, "snap"); E(mk("snapm") + .15, "whooshbig"); E(mk("snapm") + .6, "skid"); E(mk("snapm") + 1.5, "skid"); E(C0("x12") + .35, "clang"); E(C0("x12") + .4, "bzzt");
  E(A("x13") + .5, "ropetie"); for (let i = 0; i < 6; i++) E(mk("mont5") + .3 + i * .48, "ropehiss"); E(mk("mont5") + 3.2, "waterroar", 3.2); E(mk("mont5") + 5.9, "thump"); E(WA("x15", "number"), "softpop", 0); E(WA("x15", "number") + .2, "dripp", 0); E(A("x17") + .6, "pour", 2); E(WA("x17", "twenty-cent") - .2, "tagpop", 0); E(WA("x17", "enough"), "coin", 0);
  // ---- Day 7 and the close
  E(mk("sunrise") + .3, "warmchord"); E(WA("z01", "no"), "tagpop", 1); E(WA("z04", "told"), "softpop", 0); E(mk("crick") + .3, "snap"); E(mk("crick") + 1.6, "leafflutter"); E(mk("crick") + 2.8, "sparkle"); E(A("z07") + .1, "term"); E(WA("z07", "do"), "tagpop", 2); E(A("z08") - .3, "leafflutter"); E(WA("z09", "taught") + .2, "boop", 0);
  E(WA("z10", "three"), "tagpop", 0); E(A("z11") - .1, "beepboop"); E(WA("z11", "mosquitoes") + .3, "scratch"); E(WA("z11", "new") - .05, "softpop", 0); E(WA("z11", "then") + .5, "softpop", 1); E(A("z12") + .3, "paper"); E(WA("z13", "did") + .3, "sadnote"); E(mk("click") + .6, "click"); E(mk("click") + .9, "paper"); E(WA("z14", "next"), "marker");
  E(mk("bzzt") + 1.2, "bzzt"); E(mk("bzzt") + 1.5, "cello"); for (const c of SUBX.cues({ like: mk("klike") + .5, bell: mk("klike") + 1.75, sub: mk("klike") + 3.0 })) E(c.t, c.k, c.v);   // QA round 1: the like-and-subscribe beat (no spoken line) E(S.endc.t0 + .2, "whoosh"); E(S.endc.t0 + .6, "warmchord");
  // ---- the counter-examples: the orange ? pops as each lands; a click when a rule is beaten
  for (const r of RULES()) { E(r.q, "tagpop", 2); E(r.beat + .15, "softpop", 0); } for (const id of ["a102", "a202", "a303"]) E(B(id) + .1, "uhoh"); for (const id of ["a104", "a204", "a305"]) E(A(id) + 1.2, "sparkle");
  window.CUEBAD = bad;
  // QA round 1: extra room for three stretches of speech: the beds and the sound effects drop by [dB] from a to b (song.js, 0.15 s ramps)
  const duck = [[A("a311") - .25, B("a311") + .2, 5], [A("x06") - .2, B("x07") + .2, 3.5], [A("x14") - .2, B("x15") + .2, 3.5]];
  return { ev: ev.sort((a, b) => a.t - b.t), R, duck, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
