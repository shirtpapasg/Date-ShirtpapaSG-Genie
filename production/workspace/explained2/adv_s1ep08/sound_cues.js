// sound_cues.js: TheOneApp, ADVENTURE S1 EP8 "Three Rivers Rising" (the 2D build): every sound hangs on the SAME mark or word the picture
// uses (script.py marks, the timeline's words); runs in the page; dump_cues.js writes window.CUES to cues_p1.json; song.js plays it.
// Tense is the main bed; the journey pad for the two rides; action for the three crossings; calm for the close; noir for the Stranger.
// Rain runs under every outdoor scene until the fields at noon. EVERY cue passes a finite value where song.js takes one.
window.CUES = (() => { const ev = [], bad = [], E = (t, k, v) => { if (!isFinite(t) || (v !== undefined && !isFinite(v))) { bad.push([t, k, v]); return; } ev.push(v === undefined ? { t: Math.round(t * 1000) / 1000, k } : { t: Math.round(t * 1000) / 1000, k, v }); };
  const S = SCN, mk = (k) => TL.marks[k];
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [], rain: [], hallamb: [], wind: [] };
  const add = (key, a, b) => { if (isFinite(a) && isFinite(b) && b > a + .5) R[key].push([a, b]); };
  const A = (id) => TL.lines[id].words[0].a, B = (id) => TL.lines[id].words[TL.lines[id].words.length - 1].b, C0 = (id) => CB(id);  // ---- the music beds, in order (each [bed, from]; a bed runs to the next one's start)
  const SEQ = [["tense", 0], ["action", S.title.t0 - .2], ["tense", S.a1.t0], ["calm", C0("a12")], ["tense", S.man1.t0], ["wonder", mk("shrinkr1")], ["tense", mk("popr1") + 1.0], ["calm", C0("h07")], ["tense", S.brk1.t0], ["wonder", mk("shrinkr2")], ["calm", mk("popr2") + 1.0], ["tense", S.man2.t0], ["calm", C0("n07")], ["tense", S.brk2.t0], ["calm", C0("x07")], ["action", S.clim.t0],
    ["tense", mk("crackj")], ["action", C0("k05")], ["tense", mk("carloss")], ["calm", C0("k10")], ["lite", mk("cheer1")], ["calm", S.close.t0], ["tense", C0("z03")], ["noir", mk("steps")], ["lite", S.end.t0], ["noir", C0("e05")], ["lite", mk("blooper")], ["noir", C0("e06")], ["lite", S.sub.t0], ["calm", S.endc.t0], [null, mk("black") + .4]];
  for (let i = 0; i + 1 < SEQ.length; i++) if (SEQ[i][0]) add(SEQ[i][0], SEQ[i][1], SEQ[i + 1][1]);
  for (const k of Object.keys(R)) { R[k].sort((a, b) => a[0] - b[0]); const o = []; for (const s of R[k]) { if (o.length && s[0] <= o[o.length - 1][1] + .05) o[o.length - 1][1] = Math.max(o[o.length - 1][1], s[1]); else o.push(s); } R[k] = o; }
  // ---- ambiences: rain from the first frame to the noon fields (not inside the two rides, not on the cards), then rain again at the void deck
  add("rain", 0, S.title.t0); add("rain", S.a1.t0, mk("shrinkr1")); add("rain", mk("popr1"), mk("shrinkr2")); add("rain", mk("popr2"), S.close.t0); add("rain", C0("z03"), S.end.t0 + 2); add("rain", C0("e06") - .5, S.sub.t0);
  add("park", S.close.t0, C0("z03")); add("deck", S.end.t0 + 2, C0("e05"));
  // ---- the cold open
  E(.3, "heartbeat"); E(mk("crack") + .2, "crackbig"); E(mk("crack") + .9, "splash"); E(mk("tin") + .2, "clang"); E(mk("tin") + .9, "thunder"); E(mk("engine") + .2, "splashsmall"); E(mk("engine") + .8, "slowdown");
  // ---- the title
  E(mk("title") + .33, "slam", 0); E(mk("title") + .33, "trailerboom"); E(mk("card") + .1, "whoosh");
  // ---- act 1 (Kerala), Manila, ride 1, Houston
  for (const m of ["clock1", "clock2", "clock3", "clock4"]) { E(mk(m) + .1, "clockpop"); for (let i = 0; i < 4; i++) E(mk(m) + .5 + i * .5, "clocktick"); }
  E(mk("smash") + .3, "crackbig"); E(mk("smash") + .45, "clink"); E(mk("smash") + .7, "clink"); E(mk("rip") + .3, "taperip"); E(mk("creak1") + .2, "creak"); E(mk("creak1") + 1.3, "creak"); E(mk("creak1") + 2.0, "ropetie");
  E(mk("glug", 0) + .2, "glug", 0); E(mk("glug", 0) + 1.0, "glug", 0); E(mk("glug", 0) + 1.6, "bubble"); E(mk("plop") + .3, "splashsmall"); E(mk("plop") + .8, "bubble");
  { const c = TRX.cue("shrink", TRS, mk("shrinkr1")); E(c.t, c.k); } E(mk("hiss") + .2, "hiss"); E(mk("hiss") + 1.0, "trickle"); E(mk("hiss") + 2.2, "bubble"); E(mk("hiss") + 3.4, "glug", 0); { const c = TRX.cue("pop", TRS, mk("popr1")); E(c.t, c.k); }
  E(mk("creak2") + .2, "creak"); E(mk("creak2") + .9, "splash"); E(C0("h01") + .3, "thunder"); E(LA("h06") + .6, "clunk", 0); E(LA("h06") + 1.4, "ropetie");
  // ---- act 2, ride 2, Manila on the roof
  { const c = TRX.cue("shrink", TRS, mk("shrinkr2")); E(c.t, c.k); } for (let i = 0; i < 8; i++) E(mk("shrinkr2") + 2 + i * 2.2, "dripp", i % 2); E(mk("whoosh2") + .2, "whoosh"); E(mk("whoosh2") + .8, "plip", 0); { const c = TRX.cue("pop", TRS, mk("popr2")); E(c.t, c.k); }
  E(LA("s06") + .4, "pour", 0); E(WA("s06", "then") + .3, "taperip"); E(LA("n02") - .1, "uhoh"); E(LA("n07") + .4, "pour", 0); E(mk("groan") + .3, "creak"); E(mk("groan") + .9, "slowdown"); E(mk("groan") + 1.6, "splashsmall");
  // ---- act 3
  for (const [id, w] of [["x03", "strong"], ["x04", "trapped"], ["x05", "coolers"]]) E(WA(id, w) - .2, "tick", 0); E(WA("x03", "fragile") - .2, "bonk"); E(WA("x04", "steel") - .1, "bonk"); E(WA("x05", "ladder's"), "tick", 1); E(LA("x07") + .2, "clunk", 1); E(LA("x08") + 1.9, "click"); E(LA("x08") + 2.0, "glow", 0); E(WA("x09", "each") - .3, "cardpop", 0);
  // ---- the three crossings
  E(mk("splash1") + 1.5, "splash"); E(mk("creak3") + .3, "creak"); E(mk("creak3") + 1.5, "creak"); E(mk("splash2") + .15, "splashsmall"); E(mk("crackj") + .5, "crackbig"); E(mk("crackj") + 1.2, "hiss"); E(LA("k04") + 2.4, "bubble"); E(LA("k04") + 2.6, "softpop", 1);
  E(mk("alarm") + .2, "waterroar", 2.5); for (let i = 0; i < 5; i++) E(mk("alarm") + .4 + i * .55, "beep"); E(LA("k06") + .2, "creak"); E(mk("thunk") + .15, "clunk", 0); E(mk("carloss") + .3, "creak"); E(mk("carloss") + 1.0, "slowdown"); E(mk("carloss") + 2.2, "splash");
  E(LA("k10") + .5, "glow", 0); E(mk("boat") + .3, "siren"); E(mk("cheer1") + .3, "cheerhit"); E(mk("cheer1") + .5, "clap"); E(mk("cheer2") + .3, "cheerhit"); E(mk("cheer2") + .5, "clap"); E(WA("k11", "all") + .3, "tagpop", 1);
  // ---- the close, the void deck, the Stranger
  E(LA("z01") - .3, "warmchord"); E(LA("z02") + .2, "cardpop", 0); for (let i = 0; i < 3; i++) E(WA("z03", "disconnecting") - .2 + i * .5, "blip"); E(LA("z04") - .2, "sadnote");
  for (let i = 0; i < 5; i++) E(mk("steps") + .3 + i * .6, "step", i % 2); E(mk("steps") + 1.8, "noirtease"); E(mk("chipin") + 1.1, "click"); E(mk("chipin") + 1.3, "bzzt"); E(mk("chipin") + 1.5, "cello"); E(LB("z09") - 2.0, "radiocrackle", .5); E(LB("z09") - 1.0, "radiocrackle", .7); E(LB("z09") - .2, "bzzt");
  for (let i = 0; i < 4; i++) E(mk("walkoff") + .3 + i * .7, "step", i % 2);
  // ---- the ending
  E(mk("mission") + .6, "bigstamp"); E(mk("exam") + .1, "cardpop", 0); E(LA("e04") + .2, "cheerhit"); E(LA("e05") - .4, "tagpop", 2); E(LA("e05") - .2, "cello"); E(mk("blooper") + .9, "boing"); E(mk("blooper") + 1.9, "roll"); E(LA("e06") - .3, "paper");
  for (const c of SUBX.cues({ like: mk("klike") - .55, bell: mk("klike") + .7, sub: mk("klike") + 1.95 })) E(c.t, c.k, c.v);
  E(S.endc.t0 + .2, "whoosh"); E(S.endc.t0 + .6, "warmchord");
  // ---- the counter-examples: the orange ? pops as each lands; a soft pop when a rule is beaten
  for (const r of RULES()) { E(r.q, "tagpop", 2); E(r.beat + .15, "softpop", 0); }
  window.CUEBAD = bad;
  const duck = [[A("e04") - .25, B("e04") + .2, 4]];
  return { ev: ev.sort((a, b) => a.t - b.t), R, duck, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
