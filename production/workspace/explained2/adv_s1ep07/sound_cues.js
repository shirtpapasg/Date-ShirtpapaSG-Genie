// sound_cues.js: TheOneApp, ADVENTURE S1 EP7 "Whiteout on Kinabalu" (the 2D build): every sound hangs on the SAME mark or word the picture
// uses (script.py marks, the timeline's words); runs in the page; dump_cues.js writes window.CUES to cues_p1.json; song.js plays it.
// Serious throughout: the tense bed is the main bed, noir for the Gadget Seller, action for the edge, the journey pad for the two rides,
// calm for the close. Rain and mountain wind on the summit. EVERY cue passes a finite value where song.js takes one.
window.CUES = (() => { const ev = [], bad = [], E = (t, k, v) => { if (!isFinite(t) || (v !== undefined && !isFinite(v))) { bad.push([t, k, v]); return; } ev.push(v === undefined ? { t: Math.round(t * 1000) / 1000, k } : { t: Math.round(t * 1000) / 1000, k, v }); };
  const S = SCN, mk = (k) => TL.marks[k];
  const R = { theme: [], lite: [], tense: [], party: [], wonder: [], calm: [], deck: [], park: [], action: [], noir: [], rain: [], hallamb: [], wind: [] };
  const add = (key, a, b) => { if (isFinite(a) && isFinite(b) && b > a + .5) R[key].push([a, b]); };
  const A = (id) => TL.lines[id].words[0].a, B = (id) => TL.lines[id].words[TL.lines[id].words.length - 1].b, C0 = (id) => CB(id);
  // ---- the music beds, in order (each [bed, from]; a bed runs to the next one's start)
  const SEQ = [["tense", 0], ["calm", C0("c02")], ["tense", C0("c04")], ["calm", C0("c06")], ["tense", mk("boots")], ["action", mk("rumble")], ["tense", C0("c10")], ["noir", mk("flashin")], ["tense", C0("c19")], ["action", S.title.t0 - .2], ["tense", S.a1.t0], ["calm", C0("a08")], ["tense", C0("a12")], ["calm", C0("a14")], ["noir", mk("howl")],
    ["wonder", mk("shrinkr1")], ["calm", mk("popr1") + 1.0], ["tense", S.a2.t0], ["calm", C0("b14")], ["wonder", mk("shrinkr2")], ["calm", mk("popr2") + 1.0], ["tense", S.a3.t0], ["action", mk("scream")], ["tense", S.slab2.t0], ["action", S.clim.t0], ["tense", C0("x03")], ["calm", mk("think")], ["tense", mk("fwip") + 3], ["action", C0("x18")], ["tense", C0("x21")], ["action", mk("claws")], ["calm", mk("answer")],
    ["calm", S.close.t0], ["lite", S.forest.t0], ["calm", S.gate.t0], ["noir", S.sting.t0], ["lite", S.last.t0], ["lite", S.sub.t0], ["calm", S.endc.t0], [null, mk("black") + .4]];
  for (let i = 0; i + 1 < SEQ.length; i++) if (SEQ[i][0]) add(SEQ[i][0], SEQ[i][1], SEQ[i + 1][1]);
  for (const k of Object.keys(R)) { R[k].sort((a, b) => a[0] - b[0]); const o = []; for (const s of R[k]) { if (o.length && s[0] <= o[o.length - 1][1] + .05) o[o.length - 1][1] = Math.max(o[o.length - 1][1], s[1]); else o.push(s); } R[k] = o; }
  // ---- ambiences: wind and rain on the mountain, birds at dawn and by the gate
  add("wind", 0, mk("boots")); add("wind", mk("boots"), mk("flashin")); add("wind", C0("c19"), mk("shrinkr1")); add("wind", mk("popr1"), mk("shrinkr2")); add("wind", mk("popr2"), S.close.t0 + 1); add("wind", S.last.t0, S.sub.t0);
  add("rain", mk("boots") + 6, mk("flashin") - .2); add("rain", C0("c19"), S.close.t0); add("rain", S.forest.t0, S.gate.t0);
  add("park", mk("flashin"), C0("c19")); add("park", S.close.t0 + 2, S.forest.t0); add("park", S.gate.t0, S.sting.t0); add("park", S.last.t0, S.sub.t0);
  // ---- the cold open, the climb
  [.25, 1.0, 1.7].forEach((d, i) => E(d, "softpop", i)); E(.3, "heartbeat"); E(C0("c01") + .1, "uhoh"); E(C0("c02") + .5, "cloth"); E(C0("c04") + .2, "click"); E(mk("squeak") + .15, "squeak"); E(mk("boots") + .3, "step", 1); for (let i = 1; i < 6; i++) E(mk("boots") + .3 + i * .45, "step", i % 2); E(mk("clink") + .35, "clink");
  E(mk("rumble") + .15, "crackbig"); E(mk("rumble") + .7, "collapse"); E(mk("rumble") + 1.9, "snap"); E(mk("thud") + .25, "skid"); E(mk("thud") + .75, "thump"); E(C0("c14") + .2, "clunk", 0);
  // ---- the flashback, the receipt, the radio
  E(mk("flashin") + .05, "whoosh"); E(A("c16") + 1.0, "cloth"); for (const w of ["torch", "walkie-talkie", "you"]) E(WA("c17", w), "tick", 0); E(WA("c18", "compass") + .2, "clink"); E(WA("c18", "for") + .2, "clunk", 1);
  E(mk("receipt") + .1, "beep"); E(mk("signal") + .1, "bzzt"); for (const d of [.3, 1.1, 1.9]) E(mk("static") + d, "radiocrackle", .45); E(WA("c23", "lightning") + .9, "thunder"); E(WA("c24", "summit") + .6, "thunder");
  // ---- the title
  E(mk("title") + .33, "slam", 0); E(mk("title") + .33, "trailerboom"); E(mk("card") + .1, "whoosh"); E(mk("card") + 2.6 + .3, "thunder");
  // ---- act 1 and ride 1
  E(WA("a03", "stronger"), "clunk", 0); E(mk("zzip") + .15, "buzz", .25); E(mk("zzip") + .65, "buzz", .25); E(WA("a04", "jumps") + .18, "click"); E(mk("split") + .55, "snap"); E(mk("split") + 1.1, "splashsmall"); E(C0("a07") + .4, "cloth"); E(C0("a09") + .5, "scratch"); E(LA("a12") + .5, "thunder"); E(mk("tik") + .8, "clink"); E(mk("tik") + .95, "tick", 1); E(mk("howl") + .1, "whooshbig"); E(WA("s02", "low") + .4, "thunder");
  { const c = TRX.cue("shrink", TRS, mk("shrinkr1")); E(c.t, c.k); } E(mk("creak") + .2, "creak"); E(mk("creak") + 1.4, "creak"); for (let i = 0; i < 12; i++) E(mk("shrinkr1") + 3 + i * 2.1, "dripp", i % 2); E(LB("r05") - .2, "tagpop", 0); E(LA("r06") + .7, "splashsmall");
  { const c = TRX.cue("pop", TRS, mk("popr1")); E(c.t, c.k); } E(WA("r09", "south") + .9, "marker"); E(mk("close1") + .2, "whoosh"); E(WA("r11", "together") + .05, "clack"); E(WA("r11", "pushes"), "skid");
  // ---- act 2 and ride 2
  E(mk("drop") + .55, "clink"); E(mk("drop") + .9, "clink"); E(mk("drop") + 1.4, "tick", 1); E(WA("b03", "picks") + .4, "clunk", 0); E(mk("skree") + .2, "skid"); E(mk("skree") + .8, "clack"); E(mk("skree") + 1.0, "clack"); E(B("b06"), "bzzt");
  E(WA("b08", "wire") + .5, "snip"); E(WA("b08", "batteries") + .3, "clunk", 1); E(mk("click1") + .15, "click"); E(mk("click1") + 1.5, "tick", 0); E(C0("b11") + .5, "ropehiss"); E(WA("b12", "battery") - .3, "snap"); E(WA("b14", "made"), "clink"); E(WA("b14", "made") + .2, "tick", 1);
  { const c = TRX.cue("shrink", TRS, mk("shrinkr2")); E(c.t, c.k); } for (let i = 0; i < 9; i++) E(mk("shrinkr2") + 1.4 + i * 1.6, "dripp", i % 2); E(mk("ting") + .78, "clang"); { const c = TRX.cue("pop", TRS, mk("popr2")); E(c.t, c.k); } E(WA("d05", "switch"), "click"); E(mk("clunk") + .55, "clunk", 0); E(mk("clack") + .65, "clack"); E(mk("clack") + 1.0, "ropetie");
  // ---- act 3, the slab, the edge
  E(mk("tingspoon") + .8, "clink"); E(mk("scream") + .15, "uhoh"); E(mk("scream") + .5, "collapse"); E(mk("boom1") + .3, "thunder"); E(mk("boom1") + .25, "crackbig"); E(mk("roar") + .1, "whooshbig");
  E(mk("whistle1") + .1, "emwhistle", 1); E(mk("whistle1") + 1.4, "emwhistle", 1); E(mk("slip") + .1, "skid"); E(mk("slip") + .9, "clang"); E(mk("slip") + 1.5, "splashsmall"); E(C0("x03") + .8, "scratch"); E(mk("think") + 1.6, "softpop", 2); E(C0("x05") + 1.3, "clunk", 1); E(LB("x06") + .1, "snort"); E(WA("x08", "sparkles") - .1, "sparkle");
  E(mk("scrape") + .35, "scratch"); E(mk("clink2") + .72, "clink"); for (let i = 0; i < 4; i++) E(C0("x11") + .3 + i * .8, "scratch"); E(mk("ting50") + .05, "tick", 0); E(mk("ting50") + .5, "tick", 0); E(mk("ting50") + .95, "tick", 1); E(mk("ting50") + 1.62, "clink"); E(mk("fwip") + .42, "whoosh");
  E(LA("x17") + .2, "emwhistle", .7); E(WA("x20", "off"), "click"); E(WA("x20", "off") + 1.0, "thump"); E(mk("settle") + .15, "creak"); E(C0("x25") + .6, "ropetie"); E(A("x26") - .4, "ropehiss"); E(mk("claws") + .2, "scratch"); E(mk("claws") + .9, "scratch");
  E(mk("haul") + .2, "crackbig"); E(mk("haul") + .3, "thunder"); for (let i = 0; i < 4; i++) E(mk("haul") + .6 + i * .45, "ropehiss"); E(mk("answer") + .1, "emwhistle", 1);
  // ---- the close, the forest, the gate, the sting, the end
  E(mk("dawn") + .2, "warmchord"); for (const d of [.2, 1.0, 1.9, 2.7]) E(LA("z02") + d + .1, "thunder"); E(mk("leaves") + .2, "leafflutter"); E(LA("z05") + .3, "rustle"); E(mk("crate") + .2, "clink"); E(mk("crate") + .6, "clink"); E(mk("crate") + 1.0, "clink"); E(mk("vandoor") + 1.15, "clunk", 0); E(mk("vandoor") + 1.2, "click");
  E(C0("z17") + .4, "paper"); E(C0("z16") + .2, "paper"); E(mk("bzzt") + .8, "bzzt"); E(mk("bzzt") + 1.1, "cello");
  for (const c of SUBX.cues({ like: mk("klike") + .5, bell: mk("klike") + 1.75, sub: mk("klike") + 3.0 })) E(c.t, c.k, c.v);
  E(S.endc.t0 + .2, "whoosh"); E(S.endc.t0 + .6, "warmchord");
  // ---- the counter-examples: the orange ? pops as each lands; a soft pop when a rule is beaten
  for (const r of RULES()) { E(r.q, "tagpop", 2); E(r.beat + .15, "softpop", 0); }
  window.CUEBAD = bad;
  const duck = [[A("e08") - .25, B("e08") + .2, 4], [A("x02") - .2, B("x02") + .2, 3]];
  return { ev: ev.sort((a, b) => a.t - b.t), R, duck, END: TL.END, lines: TL.order.map((id) => ({ id, t: TL.lines[id].t, who: TL.lines[id].who })) }; })();
