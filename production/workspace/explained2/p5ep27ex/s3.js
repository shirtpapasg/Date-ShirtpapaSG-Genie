// s3.js: P5 EP27 Explained: SIDE BY SIDE (two HDB flats at night side by side, plain diagram lines over each: one in series, one in
// parallel; the series flat: one bulb fuses and every light goes dark; the parallel flat: one bulb fuses, the others stay on, the fridge
// stays cold; a block of flats, all lit (HOUSEHOLD CIRCUITS pops); Momo with the fridge; the toy robot: one switch in series opens and
// closes both eyes (CLICK!); Mark Sentence card 1 (Momo)), SPOT THE MISTAKE (Basil's MY NOTES easel, THREE statements, the mistake on LINE 3:
// "Removing one bulb always switches off all the others."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the ring (5 s, music at 10 %); "always
// switches off all the others." struck through in red, "Removing one bulb in parallel leaves the others lit." in green; Basil shy; Pip reads
// the cream MARK SENTENCE strip; YOU +1; card 2 (Basil, two breaths)), THE ANSWER (card 1 lights: THE ANSWER; the robot's series loop dark,
// the fused filament's gap ringed: OPEN, NO CURRENT; the score (YOU +1, Basil +1); Pip: one path, one gap, all dark; card 3 (Pip, two
// breaths)), SAFE HANDS (the yellow ⚠ SAFE HANDS badge: a socket and a light fitting, each crossed: ASK AN ADULT; Momo by a dripping wet
// towel: water and electricity don't mix!), THE PAYOFF (the Help Desk: a new bulb twists into the robot's dark eye (TWIST!), both eyes
// light (GLOW!); Momo: So THAT's how!), THE CLOSE, the KEY-WORD SHELF and the shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
const flatAt = (t, x, y, k, o = {}) => TF(x, y, k, flat527(t, o));
const ALL_ON = { k: 1, l: 1, b: 1 };
// 30 INSERT: a cream ground: two flats side by side, all lit, the plain lines over each: IN SERIES (orange: one loop) | IN PARALLEL (teal: a
// branch to each room)
function shotTwoFlats(t, o = {}) { const a = o.lit ? 1 : clamp((t - MK("sser") + .2) / .4), b = o.lit ? 1 : clamp((t - MK("spar") + .2) / .4);
  return softGround(o.lit ? "#F4EEFF" : "#FFF4E0", "#FFFFFF", o.lit ? 302 : 301) + flatAt(t, 520, 560, .62, { rooms: ALL_ON, fridge: 1, wire: "series", ov: a, flow: 1 }) + flatAt(t, 1440, 560, .62, { rooms: ALL_ON, fridge: 1, wire: "parallel", ov: b, flow: 1 })
    + chipA(t, MK("sser") - .1, 520, 860, "IN SERIES", 48, "#fff", "#C2410C") + chipA(t, MK("spar") - .1, 1440, 860, "IN PARALLEL", 48, "#fff", "#1E8C82")
    + (o.lit ? "" : chipA(t, MK("sside") - .1, 960, 140, "SIDE BY SIDE", 46, P.sun)); }
// 31 INSERT: a deep navy ground: the series flat big: the kitchen bulb fuses, and every light in the flat goes dark (the fridge too); the
// dashes stop: ONE BULB OUT, EVERY LIGHT: DARK
const F31 = { x: 1030, y: 560, k: 1.1 };
// 12 Dec: a slow push in (the dark flat held still); in series every light goes out TOGETHER (one path), so they do not go out one by one
function shotSerFlat(t) { const f0 = LA("s102c") + 1.2, f = clamp((t - f0 + .15) / .3), d = clamp((t - f0 - .2) / .3), on = 1 - d, k = F31.k * (1 + .035 * eio(clamp((t - f0) / 5)));   /* v2: the kitchen fuses as Heart says "look" */
  return softGround("#141C40", "#22306A", 311) + flatAt(t, F31.x, F31.y, k, { rooms: { k: 1 - f, l: on, b: on }, fridge: on, fusedK: f, wire: "series", ov: .9, flow: 1 })
    + chipA(t, LA("s102c") + .1, 260, 140, "IN SERIES", 46, "#fff", "#C2410C") + chipA(t, f0 - .1, F31.x - 400 * F31.k, 980, "ONE BULB OUT", 44, "#fff", "#5A5470"); }
// 32 INSERT: a light mint ground: the parallel flat big: the kitchen bulb fuses; only its branch stops, the other rooms stay lit, the fridge
// stays on: EACH HAS ITS OWN PATH, THE OTHERS STAY ON
function shotParFlat(t) { const f = clamp((t - LA("s103") - .3) / .3);
  return softGround("#E2F6EE", "#FFFFFF", 321) + flatAt(t, F31.x, F31.y, F31.k, { rooms: { k: 1 - f, l: 1, b: 1 }, fridge: 1, fusedK: f, wire: "parallel", ov: .9, flow: 1 })
    + chipA(t, LA("s103") + .1, 260, 140, "IN PARALLEL", 46, "#fff", "#1E8C82") + chipA(t, LA("s103") + .5, F31.x - 400 * F31.k, 980, "ONE BULB OUT", 44, "#fff", "#5A5470")
    + askChip(t, LA("s103") + 1.3, F31.x + 260, 990, "WHAT IS DIFFERENT?"); }
// 33 INSERT: a deep plum ground: a block of flats at night, every flat lit (no overlay: the real look): USUALLY IN PARALLEL (HOUSEHOLD
// CIRCUITS pops above the block)
function shotBlock(t) { let s = softGround("#2A1638", "#3E2252", 331) + `<g filter="url(#drop)"><rect x="200" y="320" width="1520" height="640" rx="18" fill="#B8AE9C" stroke="${INK527}" stroke-width="8"/></g>`;
  // 12 Dec: the flats' lights come on one after another as the shot opens (it used to sit still)
  const on = (i, j) => clamp((t - gapCut("s103e", "s104") - .15 - (i * 3 + j) * .07) / .2);
  [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]].forEach(([c, r], i) => { s += flatAt(t, 450 + c * 510, 470 + r * 310, .37, { rooms: { k: i === 4 ? 0 : on(i, 0), l: on(i, 1), b: (i === 2 ? .6 : 1) * on(i, 2) }, fridge: 1 }); });
  return s + `<rect x="200" y="960" width="1520" height="40" fill="#8E8576"/>` + chipA(t, LA("s104") + 1.2, 960, 1030, "USUALLY IN PARALLEL", 46, P.sun); }
// 34 CLOSE-UP: Momo big at the left (lights stay on, the fridge stays cold!), the parallel flat's fridge and the lit living room in a round
// panel (a warm teal ground)
function shotMomoFridge(t) { return softGround("#0F5A5A", "#1E7A74", 341) + roundPanel(1340, 640, 300, `<rect x="1040" y="340" width="600" height="600" fill="#1C2452"/>` + flatAt(t, 1670, 470, 1.0, { rooms: { k: 0, l: 1, b: 1 }, fridge: 1, fusedK: 1 }), "#1C2452", "mf527")
    + chipA(t, MK("scold") - .1, 1340, 1000, "STAYS COLD", 44, "#fff", "#2F6FD6")
    + stageCast("momo", 560, 1420, 1150, t, { look: 2, poses: [[0, "cheer"], [LA("s105") - .15, "sit"], [LB("s105") + .1, "cheer"]] }) + say("s105", 1000, 190, t, { maxW: 560 }); }
// 35 INSERT: a lilac ground: the toy robot with its series loop and a switch on it: the switch opens (CLICK!), both eyes go dark; it closes
// (CLICK!), both light again: IN A TOY, SWITCH IN SERIES, ONE SWITCH CONTROLS BOTH
const R35 = { x: 820, y: 1010, k: 1.42 };
function shotToySwitch(t) { const o0 = MK("sswitch") + .15, c0 = MK("sctl") + .2, sw = clamp((t - o0) / .2) - clamp((t - c0) / .2), X = (x) => R35.x + x * R35.k, Y = (y) => R35.y + y * R35.k;
  return softGround("#EEE6FA", "#FFFFFF", 351) + TF(R35.x, R35.y, R35.k, robot527(t, { loop: 1, flow: 1, eyes: [1, 1], sw }))
    + (t >= o0 ? sfxWord(t, o0, X(320), Y(-420), "CLICK!", { size: 60, d: .8, rot: 8 }) : "") + (t >= c0 ? sfxWord(t, c0, X(320), Y(-420), "CLICK!", { size: 60, d: .8, rot: -8 }) : "")
    + chipA(t, MK("stoy") - .1, 330, 160, "IN A TOY", 46, "#fff", "#7A3FB8") + leadA(t, MK("sswitch") - .1, X(330), Y(-210), X(94), Y(-326)) + chipA(t, MK("sswitch") - .1, X(430), Y(-180), "SWITCH IN SERIES", 42, "#fff", "#1F5FA8")
    + chipA(t, MK("sctl") - .1, 1500, 900, "ONE SWITCH CONTROLS BOTH", 38, P.sun); }
// v2: the toy and its switch in three beats: ask (the switch shut, both lit), open (already open as the shot cuts in, CLICK!: a gap, both dark; an opening
// inside the shot read as a camera move), shut (CLICK!: both lit)
function shotToy(t, mode) { const o0 = gapCut("s106b", "s106c"), c0 = MK("sctl") + .2, sw = mode === "ask" ? 0 : mode === "open" ? 1 : 1 - clamp((t - c0) / .2), X = (x) => R35.x + x * R35.k, Y = (y) => R35.y + y * R35.k;
  return softGround(mode === "open" ? "#E6E0F4" : "#EEE6FA", "#FFFFFF", mode === "ask" ? 351 : mode === "open" ? 352 : 353) + TF(R35.x, R35.y, R35.k, robot527(t, { loop: 1, flow: 1, eyes: [1, 1], sw }))
    + (mode === "open" ? sfxWord(t, o0 + .1, X(320), Y(-420), "CLICK!", { size: 60, d: .8, rot: 8 }) : "") + (mode === "shut" && t >= c0 ? sfxWord(t, c0, X(320), Y(-420), "CLICK!", { size: 60, d: .8, rot: -8 }) : "")
    + (mode === "ask" ? chipA(t, MK("stoy") - .1, 330, 160, "IN A TOY", 46, "#fff", "#7A3FB8") + leadA(t, MK("sswitch") - .1, X(330), Y(-210), X(94), Y(-326)) + chipA(t, MK("sswitch") - .1, X(430), Y(-180), "THE SWITCH", 42, "#fff", "#1F5FA8") + askChip(t, LA("s106") + 1.8, 1500, 900, "WHERE SHOULD IT GO?")
      : mode === "open" ? chipA(t, LA("s106c") + .2, 330, 160, "AN OPEN SWITCH", 44, "#fff", "#5A5470") + askChip(t, LA("s106c") + 1.6, 1500, 900, "WHAT HAPPENS TO THE PATH?", 40)
      : chipA(t, LA("s106f") + .2, 330, 160, "SWITCH IN SERIES", 44, "#fff", "#1F5FA8") + chipA(t, MK("sctl") - .1, 1500, 900, "ONE SWITCH CONTROLS BOTH", 38, P.sun)); }
const sideCU = (prev, id, who, sub, label, o) => CU(prev, id, who, sub, label, { scene: "side", away: 1, ...o });
/* v2 SOCRATIC (22 Dec 2026): the flats worked out by the buddies: Pip's "only that room, in both flats" tested on the series flat (s102-s102e)
   and the parallel flat (s103-s103e); Basil's "the switch can go anywhere" tested by opening it (s106-s106g) */
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["two-flats"], scene: "side", away: 1, label: "INSERT: side by side: two HDB flats at night, all lit, plain diagram lines over each: IN SERIES (one loop), IN PARALLEL (a branch to each room); WHAT WILL HAPPEN?", render: (t) => shotTwoFlats(t) + askChip(t, LA("s102") + 1.6, 960, 990, "ONE BULB OUT IN EACH: WHAT WILL HAPPEN?", 40) + HUD(t) },
  sideCU("s102", "s102b", "pip", "one-room-guess", "the two flats", { side: "R", g0: "#3A2A1A", g1: "#5A4028", seed: 901, pic: flatPic({ rooms: ALL_ON, fridge: 1, wire: "series", ov: .9, flow: 1 }), pre: "thinking", post: "thinking", over: chipOver(LA("s102b") + 1.0, "ONLY THAT ROOM?", 46, "#fff", GREY) }),
  { t0: gapCut("s102b", "s102c"), kind: "INS", subj: ["series-flat"], scene: "side", away: 1, label: "INSERT: the series flat: the kitchen bulb fuses and every light in the flat goes dark, the fridge too: ONE BULB OUT", render: (t) => shotSerFlat(t) + HUD(t) },
  sideCU("s102c", "s102d", "momo", "every-light-dark", "the series flat, all dark", { g0: "#141C40", g1: "#22306A", seed: 903, pic: flatPic({ rooms: { k: 0, l: 0, b: 0 }, fridge: 0, fusedK: 1, wire: "series", ov: .9 }), pre: "surprised", post: "surprised", over: chipOver("sdark", "EVERY LIGHT: DARK", 46, P.sun) }),
  sideCU("s102d", "s102e", "pip", "one-path-gap", "the dark series flat", { side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 905, pic: flatPic({ rooms: { k: 0, l: 0, b: 0 }, fridge: 0, fusedK: 1, wire: "series", ov: .9 }), pre: "thinking", post: "cheer", over: chipOver(LA("s102e") + 1.4, "ONE PATH, NOW A GAP", 42, "#fff", "#C2410C") }),
  { t0: gapCut("s102e", "s103"), kind: "INS", subj: ["parallel-flat"], scene: "side", away: 1, label: "INSERT: the parallel flat: the kitchen bulb fuses, only its branch stops; the other rooms stay lit, the fridge stays on: WHAT IS DIFFERENT?", render: (t) => shotParFlat(t) + HUD(t) },
  sideCU("s103", "s103b", "momo", "one-light-out", "the parallel flat, one room dark", { side: "R", g0: "#0F4A5A", g1: "#1E6A7A", seed: 907, pic: flatPic({ rooms: { k: 0, l: 1, b: 1 }, fridge: 1, fusedK: 1, wire: "parallel", ov: .9, flow: 1 }), pre: "surprised", post: "cheer", over: chipOver(LA("s103b") + .3, "ONLY ONE LIGHT OUT!", 44, P.sun) }),
  sideCU("s103b", "s103c", "basil", "own-path", "the parallel flat, a branch to each room", { g0: "#123A2C", g1: "#1E5A44", seed: 909, pic: flatPic({ rooms: { k: 0, l: 1, b: 1 }, fridge: 1, fusedK: 1, wire: "parallel", ov: .9, flow: 1 }), pre: "thinking", post: "arms_crossed", over: chipOver("sown", "EACH HAS ITS OWN PATH", 42, "#fff", "#1F5FA8") }),
  { t0: gapCut("s103c", "s103d"), kind: "INS", subj: ["two-flats-ask"], scene: "side", away: 1, label: "INSERT: the two flats again side by side: WHICH WAY FOR A REAL HOME?", render: (t) => shotTwoFlats(t, { lit: 1 }) + askChip(t, LA("s103d") + .6, 960, 990, "WHICH WAY FOR A REAL HOME?") + HUD(t) },
  sideCU("s103d", "s103e", "pip", "in-parallel", "the parallel flat", { side: "R", g0: "#5A2A10", g1: "#7A3E1E", seed: 911, pic: flatPic({ rooms: { k: 0, l: 1, b: 1 }, fridge: 1, fusedK: 1, wire: "parallel", ov: .9, flow: 1 }), pre: "thinking", post: "cheer", over: chipOver(LA("s103e") + .4, "IN PARALLEL!", 50, P.sun) }),
  { t0: gapCut("s103e", "s104"), kind: "INS", subj: ["block-of-flats"], scene: "side", away: 1, label: "INSERT: a block of flats at night, every flat lit: USUALLY IN PARALLEL (HOUSEHOLD CIRCUITS pops)", render: (t) => shotBlock(t) + HUD(t) },
  sideCU("s104", "s104b", "basil", "whole-flat", "the block of flats, lit", { t0: kwCut("s104", "s104b", "kwhouse"), side: "R", g0: "#2A1638", g1: "#3E2252", seed: 913, pic: flatPic({ rooms: { k: 0, l: 1, b: 1 }, fridge: 1, fusedK: 1 }), pre: "thinking", post: "arms_crossed", over: chipOver(LA("s104b") + 1.0, "NOT THE WHOLE FLAT!", 44, P.sun) }),
  sideCU("s104b", "s105", "momo", "fridge", "the parallel flat's fridge and the lit living room", { g0: "#0F5A5A", g1: "#1E7A74", seed: 925, pic: objPic((t) => TF(-150, 0, .62, flat527(t, { rooms: { k: 0, l: 1, b: 1 }, fridge: 1, fusedK: 1 })), "#1C2452", 1), pre: "surprised", post: "cheer", over: chipOver("scold", "STAYS COLD", 46, "#fff", "#2F6FD6") }),
  { t0: gapCut("s105", "s106"), kind: "INS", subj: ["toy-switch"], scene: "side", label: "INSERT: the toy robot's series loop with a switch on it, shut, both eyes lit: IN A TOY, THE SWITCH; WHERE SHOULD IT GO?", render: (t) => shotToy(t, "ask") + HUD(t) },
  sideCU("s106", "s106b", "basil", "anywhere-guess", "the toy robot", { g0: "#3A1E4A", g1: "#5A2E6A", seed: 915, pic: robPic({ loop: 1, flow: 1, eyes: [1, 1] }, "#EEE6FA"), pre: "arms_crossed", post: "arms_crossed", over: chipOver(LA("s106b") + .4, "ANYWHERE?", 50, "#fff", GREY) }),
  { t0: gapCut("s106b", "s106c"), kind: "INS", subj: ["toy-switch-open"], scene: "side", label: "INSERT: the toy's switch opens (CLICK!): a gap, both eyes dark: AN OPEN SWITCH; WHAT HAPPENS TO THE PATH?", render: (t) => shotToy(t, "open") + HUD(t) },
  sideCU("s106c", "s106d", "pip", "makes-gap", "the toy, its switch open, both eyes dark", { side: "R", g0: "#14304A", g1: "#22486A", seed: 917, pic: robPic({ loop: 1, flow: 1, eyes: [1, 1], sw: 1 }, "#EEE6FA"), pre: "thinking", post: "surprised", over: chipOver(LA("s106d") + .5, "IT MAKES A GAP!", 46, P.sun) }),
  sideCU("s106d", "s106e", "momo", "same-path", "the toy, its switch on the loop", { g0: "#5A1E36", g1: "#7A2E4E", seed: 919, pic: robPic({ loop: 1, flow: 1, eyes: [1, 1], sw: 1 }, "#EEE6FA"), pre: "thinking", post: "cheer", over: chipOver(LA("s106e") + 1.2, "ON THE SAME PATH AS ITS BULB", 38, "#fff", "#1F5FA8") }),
  { t0: gapCut("s106e", "s106f"), kind: "INS", subj: ["toy-switch-shut"], scene: "side", label: "INSERT: the toy's switch shuts (CLICK!), both eyes light: SWITCH IN SERIES, ONE SWITCH CONTROLS BOTH", render: (t) => shotToy(t, "shut") + HUD(t) },
  sideCU("s106f", "s106g", "basil", "noted-same-path", "the toy, its switch shut", { side: "R", g0: "#1A2350", g1: "#2A3570", seed: 921, pic: robPic({ loop: 1, flow: 1, eyes: [1, 1] }, "#EEE6FA"), pre: "thinking", post: "arms_crossed", over: chipOver(LA("s106g") + .3, "NOT JUST ANYWHERE", 44, "#fff", "#C2410C") }),
  sideCU("s106g", "s107", "momo", "own-switch", "the parallel flat, a switch on each branch", { g0: "#0F5A5A", g1: "#1E7A74", seed: 923, pic: flatPic({ rooms: ALL_ON, fridge: 1, wire: "parallel", ov: .9, flow: 1 }), pre: "thinking", post: "cheer", over: chipOver(LA("s107") + 1.6, "ITS OWN PATH, ITS OWN SWITCH", 38, P.sun) }),
];
/* ---------------------------------------------------------------- spot the mistake: Basil's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
// the void deck soft behind the easel shots
const spotBG = (t, wx = 900) => stageBG("vdv2", [wx, 640], 1.5, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".14"/>`;
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelB527(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 600], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM527}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#C2410C", { a: "start", ls: 4 })
    + NOTES527.map(([a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#C2410C"/>` + T(108, y + 13, String(i + 1), 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, LB("n103") + .3, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 100, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("basil", 250, 1080, 300, t, { look: 2, poses: [[0, "oops"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected line on a cream card (for Basil's close-up)
const fixedCard = () => { const f = FAM527, z = 40, row = (x, y, s, c = INK527, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const p0 = "Removing one bulb ", w0 = "always", xa = -520 + tw(p0, z, 700, f), xb = xa + tw(w0, z, 700, f), l2 = "switches off all the others.";
  return `<g filter="url(#drop)"><rect x="-570" y="-250" width="1140" height="500" rx="24" fill="#FFFDF6"/></g>` + row(-520, -150, p0) + row(xa, -150, w0, "#8E86A8") + row(-520, -96, l2, "#8E86A8")
    + `<path d="M${n2(xa - 6)} -162 H${n2(xb + 6)} M-526 -108 H${n2(-520 + tw(l2, z, 700, f) + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-520, 10, "Removing one bulb in parallel", "#1F8A4C", 46) + row(-520, 80, "leaves the others lit.", "#1F8A4C", 46) + T(470, 180, "✔", 64, "#1F8A4C"); };
const EZ = { x: 860, y: 1180, k: .9 };   // the easel close
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "basil"], scene: "spot", label: "INSERT (Basil the host): Basil beside his easel MY NOTES at the Help Desk; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1180, 1150, .66, easelB527(t, { lit: noteLit(t) })) + stageCast("basil", 430, 1350, 820, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "basil"], scene: "spot", label: "INSERT: the easel close: line 2 lit (bulbs in series are joined on one path; the loop doodle), then line 3 lit (removing one bulb always switches off all the others); Basil small at the side, reading", away: 1,
    render: (t) => spotBG(t, 600) + TF(EZ.x, EZ.y, EZ.k, easelB527(t, { lit: noteLit(t) })) + stageCast("basil", 1760, 1092, 300, t, { flip: true, look: -3, poses: [[0, "sit"]] }) + say("n102", 880, 170, t, { maxW: 640, size: 40 }) + say("n102b", 880, 170, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Basil small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "momo", "basil"], scene: "spot", label: "INSERT (Momo hosts: Line three! That's only in series!): 'always switches off all the others.' struck through in red; 'Removing one bulb in parallel leaves the others lit.' in green under it; the doodle's other bulb lights; Basil shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(EZ.x, EZ.y, EZ.k, easelB527(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("basil", 1760, 1080, 300, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + host("momo", 150, 1092, 300, t, "n104", "pointing", "cheer") + say("n104", 640, 150, t, { maxW: 700, size: 38 })
      + (t >= MK("fixw") + 1.0 ? sfxWord(t, MK("fixw") + 1.0, 1500, 420, "SCRIBBLE!", { size: 52, d: 1.0, rot: 6 }) : "") + HUD(t) },
  CU("n104", "n104b", "pip", "our-bulb-stayed", "the ride: our bulb still lit, the other branch taken out", { scene: "spot", side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 931, pic: parPic({ flow: 1, empty: [0, 1] }), pre: "thinking", post: "cheer", over: chipOver(LA("n104b") + 1.4, "OUR BULB STAYED LIT", 44, P.sun) }),
  { t0: gapCut("n104b", "n105"), kind: "CU", subj: ["basil", "fixed-line"], scene: "spot", label: "CLOSE-UP: Basil shy (oops before and after his line; his talking painting while he speaks), the corrected line beside him",
    render: (t) => softGround("#1E4A3A", "#2E6A54", 471) + LAB(TF(1400, 740, .8, fixedCard())) + stageCast("basil", 640, 1430, 1150, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 900, 190, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["pip", "momo", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Pip reads it (confident), Momo arms crossed, Basil shy",
    render: (t) => spotBG(t, 1000) + TF(920, 800, .4, easelB527(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["gap", "path", "flow", "current", "paths"], 960, 8)
      + stageCast("pip", 230, 900, 300, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "cheer"]] }) + stageCast("momo", 1420, 900, 310, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("basil", 1740, 902, 320, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "pip", "momo", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Basil still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(290, 1010, .32, easelB527(t, { strike: 1, fix: 1 })) + stageCast("basil", 760, 1040, 400, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("pip", 1080, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("momo", 1360, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1080, 380, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 47: the robot with its series loop, the left eye fused, both eyes dark, no dashes; the broken filament's gap ringed: A GAP, OPEN, NO CURRENT
const A47 = { x: 760, y: 1010, k: 1.42 };
function shotOpenAns(t) { const [ex, ey] = RH527.eyes[0], gx = A47.x + ex * A47.k, gy = A47.y + (-466 + ey + 6) * A47.k;
  return softGround("#FBE6E0", "#FFFFFF", 471) + TF(A47.x, A47.y, A47.k, robot527(t, { loop: 1, flow: 1, eyes: [0, 0], fused: [1, 0] }))
    + LAB(redTrace(ringTrace(gx, gy, 74), clamp((t - MK("afused") - .4) / .5), 8))
    + chipA(t, MK("afused") - .1, 1500, 300, "THE FUSED BULB", 44, "#fff", "#8A5A1E") + askChip(t, LA("a102") + .2, 1500, 440, "HOW DO YOU KNOW?"); }
/* v2 SOCRATIC (22 Dec 2026): Momo names the answer (a101b); the buddies say why (a102-a102c) */
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the three answer cards: WHAT HAPPENS TO THE OTHER EYE?", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, {}) + HUD(t) },
  CU("a101", "a101b", "momo", "number-one", "card 1: it goes out", { scene: "answer", away: 1, g0: "#5A1E36", g1: "#7A2E4E", seed: 941, pic: objPic((t) => TF(0, 0, .8, cardPic527(t, 1)), "#E6EEF8", 1), pre: "thinking", post: "cheer", over: chipOver("a1", "THE ANSWER: NUMBER ONE", 42, P.sun) }),
  { t0: gapCut("a101b", "a102"), kind: "INS", subj: ["robot-open"], scene: "answer", away: 1, label: "INSERT: the robot's series loop: the left eye fused, both eyes dark, no dashes anywhere; the broken filament's gap ringed: THE FUSED BULB, A GAP", render: (t) => shotOpenAns(t) + HUD(t) },
  CU("a102", "a102b", "pip", "open-circuit", "the robot's fused eye, the loop open", { scene: "answer", away: 1, side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 943, pic: headPic({ eyes: [0, 0], fused: [1, 0] }), pre: "thinking", post: "surprised", over: chipOver("aopen", "A GAP: OPEN CIRCUIT", 44, "#fff", "#C2410C") }),
  CU("a102b", "a102c", "momo", "no-current", "the robot, both eyes dark", { scene: "answer", away: 1, g0: "#6A2E14", g1: "#8A4422", seed: 945, pic: robPic({ loop: 1, flow: 1, eyes: [0, 0], fused: [1, 0] }, "#FBE6E0"), pre: "thinking", post: "arms_crossed", over: chipOver("acur", "NO CURRENT FLOWS", 44, "#fff", "#5A5470") }),
  { t0: gapCut("a102c", "a103"), kind: "WIDE", subj: ["score", "basil"], scene: "answer", label: "WIDE: the score: YOU +1, Basil +1",
    render: (t) => bg("stage") + stageCast("momo", 480, 1040, 390, t, { poses: [[0, "arms_crossed"]], look: 3 }) + stageCast("pip", 860, 1040, 380, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1240, 1040, 400, t, { flip: true, achieved: true, look: -3, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 420) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["pip", "robot-dark"], scene: "answer", label: "CLOSE-UP: Pip: Um... one path, one gap, all dark. Got it. (card 1's picture in a round panel beside him; goggles whole)",
    render: (t) => softGround("#2A3A6A", "#3E5090", 501) + roundPanel(1320, 690, 260, `<rect x="1060" y="430" width="520" height="520" fill="#EEF2F8"/>` + TF(1320, 690, .8, cardPic527(t, 1)), "#EEF2F8", "pa527b")
      + stageCast("pip", 600, 1420, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("a104") - .15, "sit"], [LB("a104") + .15, "cheer"]] }) + say("a104", 1060, 190, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- SAFE HANDS (README EP22-28) ---------------------------------------------------------------- */
// 53: the yellow ⚠ SAFE HANDS badge: a wall socket and a ceiling light fitting, each with a red cross; ASK AN ADULT
// 12 Dec fix: the first panel is already in as the badge opens (it used to open blank)
function shotSafe(t) { const a = clamp((t - SCN.safe.t0 + .3) / .4), b = clamp((t - LA("f101") - 1.6) / .4);
  return softGround("#FFF4CC", "#FFFFFF", 531) + TF(960, 520, .92, safe527(t, { a, b })) + askChip(t, LA("f101") + 3.0, 960, 1000, "SHOULD WE OPEN IT UP?"); }
// 54 CU: Momo, serious, beside a dripping wet towel on a rail (water and electricity don't mix!)
function shotTowel(t, o = {}) { const tiles = `<rect width="1920" height="1080" fill="#DDEEF2"/>` + [...Array(12)].map((_, i) => `<path d="M${i * 170} 0 V1080" stroke="#C3DCE2" stroke-width="5"/>`).join("") + [...Array(7)].map((_, i) => `<path d="M0 ${i * 170} H1920" stroke="#C3DCE2" stroke-width="5"/>`).join("");
  if (o.bare) return tiles + TF(960, 300, 1.2, towel527(t)) + askChip(t, LA("f101g") + .6, 960, 960, "WET THINGS NEAR ELECTRICITY?", 42);
  return tiles + TF(1240, 330, 1.0, towel527(t)) + chipA(t, MK("fmix") - .1, 1300, 960, "WATER AND ELECTRICITY DON'T MIX", 36, "#fff", "#C2183A")
    + stageCast("momo", 600, 1420, 1150, t, { look: 2, poses: [[0, "arms_crossed"], [LA("f102") - .15, "sit"], [LB("f102") + .1, "pointing"]] }) + say("f102", 1040, 190, t, { maxW: 560 }); }
// v2 (f101c): the yellow warning badge big: WHAT COULD GO WRONG?
function shotWarn(t) { return softGround("#FFF4CC", "#FFFFFF", 533) + TF(960, 520, spring(t, gapCut("f101b", "f101c"), .45) * 3.2, warn527(1)) + askChip(t, LA("f101c") + 1.2, 960, 960, "WHAT COULD GO WRONG?"); }
const safeCU = (prev, id, who, sub, label, o) => CU(prev, id, who, sub, label, { scene: "safe", away: 1, ...o });
/* v2 SOCRATIC (22 Dec 2026): Basil's "I will fix it myself" tested against the warning badge (f101-f101f); wet things (f101g-f102) */
const SH_SAFE = () => [
  { t0: SCN.safe.t0, kind: "INS", subj: ["safe-hands"], scene: "safe", label: "INSERT: the yellow SAFE HANDS badge: a wall socket and a ceiling light fitting, each with a red cross; OPEN IT UP?", away: 1, render: (t) => shotSafe(t) + HUD(t) },
  safeCU("f101", "f101b", "basil", "fix-myself-guess", "a ceiling light fitting", { side: "R", g0: "#3A2A1A", g1: "#5A4028", seed: 951, pic: fitPic, pbg: "#FFF4CC", pre: "arms_crossed", post: "arms_crossed", over: chipOver(LA("f101b") + .9, "FIX IT MYSELF?", 46, "#fff", GREY) }),
  { t0: gapCut("f101b", "f101c"), kind: "INS", subj: ["warning-badge"], scene: "safe", label: "INSERT: the yellow warning badge big: WHAT COULD GO WRONG?", away: 1, render: (t) => shotWarn(t) + HUD(t) },
  safeCU("f101c", "f101d", "pip", "shock", "the warning badge", { g0: "#5A2A10", g1: "#7A3E1E", seed: 953, pic: warnPic, pbg: "#FFF4CC", pre: "surprised", post: "surprised", over: chipOver(LA("f101d") + 1.0, "AN ELECTRIC SHOCK!", 44, "#fff", "#C2183A") }),
  safeCU("f101d", "f101e", "momo", "never-open", "a wall socket", { side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 955, pic: sockPic, pbg: "#FFF4CC", pre: "arms_crossed", post: "arms_crossed", over: chipOver("fsock", "NEVER OPEN A SOCKET OR A FITTING", 34, "#fff", "#C2183A") }),
  safeCU("f101e", "f101f", "basil", "electrician", "a light fitting", { g0: "#123A2C", g1: "#1E5A44", seed: 957, pic: fitPic, pbg: "#FFF4CC", pre: "thinking", post: "arms_crossed", over: chipOver("felec", "LEAVE IT TO AN ELECTRICIAN", 38, P.sun) }),
  { t0: gapCut("f101f", "f101g"), kind: "INS", subj: ["wet-towel"], scene: "safe", label: "INSERT: a dripping wet towel on a rail by tiles: WET THINGS NEAR ELECTRICITY?", away: 1, render: (t) => shotTowel(t, { bare: 1 }) + HUD(t) },
  { t0: gapCut("f101g", "f102"), kind: "CU", subj: ["momo", "towel"], scene: "safe", label: "CLOSE-UP: Momo, serious, beside a dripping wet towel: Keep them away! Water and electricity don't mix!", render: (t) => shotTowel(t) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   The Help Desk again (a cut): an INSERT of the robot close: a new bulb twists into its dark eye (TWIST!), both eyes light (GLOW!); then the
   MEDIUM: Momo beside her robot: "So THAT's how! A new bulb closes the gap. Both eyes shine again!" */
function shotPayRobot(t) { const a = MK("yta") + .3, u = clamp((t - a) / .8), lit = clamp((t - a - .95) / .35);
  return deskCU(980, 560, 2.2, 6) + deskStrip(1010) + TF(960, 1010, 1.2, robot527(t, { eyes: [lit, lit], fused: [0, 0], newEye: u }))
    + (u > 0 ? sfxWord(t, a + .1, 520, 300, "TWIST!", { size: 70, d: 1.0, rot: -8 }) : "") + (lit > 0 ? sfxWord(t, a + .95, 1440, 300, "GLOW!", { size: 70, d: 1.2, rot: 8 }) : "") + LOGO(t); }
function shotPayoff(t) { return deskCU(1100, 600, 1.8, 6) + deskStrip(990) + TF(1350, 990, .8, robot527(t, { eyes: [1, 1], fused: [0, 0] })) + TF(1700, 1000, .55, showCard527(t))
    + stageCast("momo", 580, 1420, 1120, t, { look: 2, achieved: true, poses: [[0, "cheer"], [LA("y101") - .15, "sit"], [LB("y101") + .1, "cheer"]] })
    + chipA(t, MK("yshine") - .1, 1350, 160, "BOTH EYES SHINE", 52, P.sun) + say("y101", 1000, 170, t, { maxW: 600 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "INS", subj: ["robot", "payoff"], scene: "payoff", label: "INSERT (the payoff): the Help Desk: the robot close: a new bulb twists into its dark eye (TWIST!), both eyes light (GLOW!)", away: 1, render: (t) => shotPayRobot(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["momo", "robot"], scene: "payoff", label: "MEDIUM (the payoff): Momo beside her robot, both eyes shining: So THAT's how! A new bulb closes the gap. Both eyes shine again!", away: 1, render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 3", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over a set (never the shot just before) while the reader pops big into the disc and says
   "Say it with me!", then the card alone, read by that buddy (lib.js markCard). The readers (the buddy who LEARNT the fact in the beat just
   before; teacher, 1 Dec): card 1 Momo (s105 "Lights stay on, and the fridge stays cold!": household circuits); card 2 Basil (n105 "Not
   always. Only in series. Noted.": his notes were wrong); card 3 Pip (a104 "one path, one gap, all dark. Got it.": his pick was wrong). Never
   Heart, never back to back. Cards 2 and 3 are one sentence read in TWO breaths (the script): two voice lines, the card held whole, a cut
   between the halves (a second framing: the card at the left, the reader's disc at the right). The card's text = both halves (joinLine). */
const joinLine = (id, a, b) => { const A = TL.lines[a], B = TL.lines[b]; if (A && B && !TL.lines[id]) TL.lines[id] = { ...A, text: A.text + " " + B.text, words: [...A.words, ...B.words], end: B.end }; };
joinLine("m102all", "m102", "m102b"); joinLine("m103all", "m103", "m103b");
const MSC = [
  { sid: "m1s", id: "m101", lid: "m101", who: "momo", disc: P.momo, keyAt: [3, 4, 7, 9], bgc: "#6A3A7A", size: 56, others: ["pip", "basil"], set: "flat" },
  { sid: "m2s", id: "m102", b: "m102b", lid: "m102all", who: "basil", disc: P.basil, keyAt: [4, 6, 9, 13, 14, 21, 22], bgc: "#2A5A4A", size: 50, others: ["pip", "momo"], set: "parallel" },
  { sid: "m3s", id: "m103", b: "m103b", lid: "m103all", who: "pip", disc: P.pip, keyAt: [4, 6, 9, 13, 14, 15, 16, 22, 23], bgc: "#2A4A7A", size: 50, others: ["momo", "basil"], set: "series" }];
const MSFOOT = "Primary 5 Science · Systems · Series and Parallel Circuits: when one bulb goes out";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump, x = 300) => `<circle cx="${x}" cy="700" r="250" fill="${m.disc}"/><circle cx="${x}" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, x, 930, 470, t, { poses, jump, flip: x > 960 });
// each card's intro is drawn LIVE over a set of its own, never the shot just before it (a near-duplicate cut); no buddy in the set
const msSetArt = (t, m) => m.set === "flat" ? softGround("#141C40", "#22306A", 91) + flatAt(t, 960, 540, 1.1, { rooms: ALL_ON, fridge: 1, wire: "parallel", ov: .9, flow: 1 })
  : m.set === "parallel" ? bg("daystage") + parAt(t, 960, 640, .85, { flow: 1, empty: [0, 1] }) : softGround("#FFF6E8", "#FFFFFF", 93) + serAt(t, 960, 640, .95, { fused: [1, 0] });
const msSet = (t, m) => `<g filter="url(#stB6)">${msSetArt(t, m)}</g>`;
const msCardArt = (t, m, i, t0, x) => LAB(markCard(t, { id: m.lid, text: TL.lines[m.lid].text, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0, x, y: 190, w: 1250, size: m.size, footer: MSFOOT }));
const msExam = (x = 1200) => LAB(T(x, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }));
function msShot(t, i) { const m = MSC[i], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], []) + msCardArt(t, m, i, t0 - 1, 600) + msExam()
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
// the second breath: the card held whole at the left, the reader's disc at the right (a darker ground of the card's colour)
function msShot2(t, i) { const m = MSC[i];
  return msDeco(i + 3, m.bgc) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".22"/>` + msBuddy(t, m, [[0, "sit"]], [], 1620) + msCardArt(t, m, i, -9, 90) + msExam(720) + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + msCardArt(t, m, i, t0 + .3, 600) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["side", "spot", "answer"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of ${MSC.length} flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, read by ${BNAME[m.who]}${m.b ? " (the first breath)" : ""}`, render: (t) => msShot(t, i) },
  ...(m.b ? [{ t0: gapCut(m.id, m.b, .5), kind: "CARD", subj: ["mark-" + (i + 1) + "b", m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, the second breath: the card held whole at the left, ${BNAME[m.who]} in the disc at the right`, render: (t) => msShot2(t, i) }] : [])]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_parallel", "hk_fuses"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#1E5A3A"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#6FCF7A"/>`).join("")}</g>`
      + stageCast("pip", 300, 1110, 520, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1620, 1110, 520, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },   // 12 Dec: raised 120 px (Pip was cut off at the bottom)
  { t0: gapCut("uk_open_circuit", "hk_closed_circuit"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last two pills (5, 6, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 200, 1070, 280, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 1510, 1070, 270, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1750, 1070, 280, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h864") - .1 ? TF(960, 1000, spring(t, LA("h864") - .1, .4), T(0, 34, "Well done!", 96, "#fff", { ls: 4, x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio say it in their talking paintings, then cheer in bursts and wave)",
    render: (t) => { const k = LA("h1305"), e = TL.lines.u1305.end + .08; return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { achieved: true, poses: cheerBursts(e) }) + stageCast("pip", 960, 1080, 455, t, { achieved: true, poses: cheerBursts(e, .25) }) + stageCast("basil", 1400, 1080, 470, t, { achieved: true, flip: true, poses: cheerBursts(e, .5) }) + logo(t); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE */
  SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() }),   // "Now you know!" holds about 2 s first
];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the six key words of the script (the P5 spelling list 27: series,
   parallel, fuses, open circuit, closed circuit, household circuits), spelt the same. Each pops in the order first said: SERIES (l102, on the
   robot's loop), FUSES (l103, the eye's filament snaps), OPEN CIRCUIT (z104, the empty holder), PARALLEL (r101, the ride's wide), CLOSED
   CIRCUIT (r105, our lit path), HOUSEHOLD CIRCUITS (s104, the block of flats); the read-along (script.py KEYWORDS) reads the comb's order;
   KWLINE lists the read line of each KW in the pop order, so each pill lights as its own word is read. Each pops where the shot keeps a space
   free (o.at), never over a face, never in the shelf corner, with the chime. */
[["SERIES", "kwseries", { at: [1500, 470], size: 100 }], ["FUSES", "kwfuses", { at: [1480, 300], size: 100 }], ["OPEN CIRCUIT", "kwopen", { at: [700, 240], size: 90 }],
 ["PARALLEL", "kwpar", { at: [640, 300], size: 100 }], ["CLOSED CIRCUIT", "kwclosed", { at: [960, 190], size: 80 }], ["HOUSEHOLD CIRCUITS", "kwhouse", { at: [960, 170], size: 76 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_series", "hk_fuses", "hk_open_circuit", "hk_parallel", "hk_closed_circuit", "hk_household_circuits");   // KWLINE[i] = the read-along line of KW[i] (the pop order)
window.KWRC = { y0: 190, gap: 96, max: 1.5 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...SH_SIDE(), ...msCard(0, MK("card1") + .05), ...SH_SPOT(), ...msCard(1, MK("card2") + .05), ...SH_ANSWER(), ...msCard(2, MK("card3") + .05), ...SH_SAFE(), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// a cut that starts (almost) exactly on a frame boundary can land one frame late (P5 EP11): offset it by 0.01 s
for (const s of STAGE.shots) { const d = Math.abs(s.t0 * 60 - Math.round(s.t0 * 60)) / 60; if (s.t0 > 0 && d < .002) s.t0 += .01; }
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
