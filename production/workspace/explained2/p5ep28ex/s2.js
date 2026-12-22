// s2.js: P5 EP28 Explained: THE FOUR HAZARDS (1 wet hands by a plugged-in socket: nothing hot, yet harm (ELECTRICAL HAZARD pops); the dotted line
// from the socket through the water to the hand (ELECTRIC SHOCK pops); 2 the lamp cord: the red line to the tear, bare metal, the metal and the
// plastic lit as they are named (FRAYED WIRES pops); 3 one socket, two adaptors, five plugs: one plug one row of beads, five plugs five rows
// behind the wall, a small warm-orange glow (OVERLOADING pops); 4 the fish tank by a socket: the tail flick, drops over the rim, one lands NEXT
// TO the socket; the four hazards line up: 4/4; Mark Sentence card 1 after it) and THE RIDE TO THE METER (the HDB block at dusk, the Spark Zap
// shrink onto the cable (MOVE 2); the trio on a glowing dash (WHOOSH!); the big meter dial; the cut-away flat: 12 units, lights off 10, the TV
// and chargers off 5 (CONSERVE ELECTRICITY pops); the trio wave; the POP! back to the living room). The hazards stay calm: no sparks, smoke,
// flames or injury; the wet hands never reach the plug; nobody touches the frayed wires.
const TRS = "zap";    // the SHRINK / POP! transition style (../transitions.js): Spark Zap, the theme map's style for electricity (no tint)

/* ---------------------------------------------------------------- HAZARD 1: WET HANDS ---------------------------------------------------------------- */
const wetPic = (o = {}, cx = 830, cy = 560, z = .85) => fullPic((t) => wetSet528(t, ov(o, t)), cx, cy, z);
const HW = { hand: [WET528.wrist[0] + 200, WET528.wrist[1] - 190], plug: [WET528.sock[0], WET528.sock[1] - 200] };
const wetIns = (t, o = {}) => wetSet528(t, o) + counterAt(t);
const SH_WET = () => [
  { t0: SCN.wethands.t0, kind: "INS", subj: ["wet-hands"], scene: "wethands", label: "INSERT: wet hands, drops sliding off the fingers, stopped well short of a plugged-in wall socket (a red X between them): WET HANDS, THE PLUG; IS ANYTHING HOT?",
    render: (t) => wetIns(t, { stop: 1 }) + chipA(t, MK("wwet") - .1, HW.hand[0], HW.hand[1], "WET HANDS", 46, "#fff", "#2F6FD6") + chipA(t, MK("wplug") - .1, HW.plug[0], HW.plug[1], "THE PLUG", 46, P.sun) + askChip(t, LA("w101") + 2.0, 960, 960, "IS ANYTHING HOT?") + HUD(t) },
  CU("w101", "w102", "momo", "nothing-hot", "the wet hands and the plug", { scene: "wethands", side: "R", g0: "#14304A", g1: "#22486A", seed: 801, pic: wetPic({ stop: 1 }), pre: "thinking", post: "surprised", over: chipOver(LA("w102") + 1.2, "NOTHING IS HOT", 46, P.sun) }),
  CU("w102", "w103", "pip", "could-get-hurt", "the wet hands near the plug", { scene: "wethands", g0: "#3A1E4A", g1: "#5A2E6A", seed: 803, pic: wetPic({ stop: 1 }), pre: "thinking", post: "thinking", over: chipOver("whurt", "SOMEBODY COULD GET HURT", 40, "#fff", "#C2183A") }),
  CU("w103", "w104", "momo", "harm", "the wet hands near the plug", { scene: "wethands", side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 805, pic: wetPic({ stop: 1 }), pre: "thinking", post: "cheer", over: chipOver("wharm", "IT COULD CAUSE HARM!", 44, P.sun) }),
  { t0: gapCut("w104", "w105"), kind: "INS", subj: ["wet-hands-hazard"], scene: "wethands", label: "INSERT: the wet hands and the plug, each ringed in red (ELECTRICAL HAZARD pops)",
    render: (t) => wetIns(t, { stop: 1, trace: (t - LA("w105") - .2) / .8 }) + HUD(t) },
  { t0: kwCut("w105", "w106", "kwhaz"), kind: "INS", subj: ["wet-hands-why"], scene: "wethands", label: "INSERT: the wet hands and the plug: WHY COULD WET HANDS CAUSE HARM?",
    render: (t) => TF(-244, -214, 1.45, wetSet528(t, { stop: 1 })) + counterAt(t) + askChip(t, LA("w106") + .4, 960, 960, "WHY COULD WET HANDS CAUSE HARM?", 40) + HUD(t) },
  CU("w106", "w107", "basil", "slippery-guess", "the wet hands", { scene: "wethands", g0: "#3A2A1A", g1: "#5A4028", seed: 807, pic: wetPic({ stop: 1 }, 600, 560, 1.3), pre: "arms_crossed", post: "arms_crossed", over: chipOver(LA("w107") + .9, "SLIPPERY?", 50, "#fff", GREY) }),
  { t0: gapCut("w107", "w108"), kind: "INS", subj: ["wet-hands-dots"], scene: "wethands", label: "INSERT: a dotted line draws from the socket, down the cord, along the wet counter, to the hand: FOLLOW THE DOTTED LINE; WHERE COULD ELECTRICITY FLOW?",
    render: (t) => wetIns(t, { stop: 1, dots: (t - MK("wdots") + .1) / 2.2 }) + chipA(t, MK("wdots") - .1, 1500, 960, "FOLLOW THE DOTTED LINE", 42, P.sun) + askChip(t, LA("w108") + 2.6, 600, 960, "WHERE COULD ELECTRICITY FLOW?", 40) + HUD(t) },
  CU("w108", "w109", "pip", "plug-water-hand", "the dotted line", { scene: "wethands", side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 809, pic: wetPic({ dots: 1 }), pre: "thinking", post: "surprised", over: chipOver("whand", "PLUG, WATER, HAND!", 46, P.sun) }),
  CU("w109", "w110", "basil", "through-a-body", "the dotted line to the hand", { scene: "wethands", g0: "#1A2350", g1: "#2A3570", seed: 811, pic: wetPic({ dots: 1, outline: 1 }), pre: "thinking", post: "arms_crossed", over: chipOver("wbody", "THROUGH A PERSON'S BODY", 40, "#fff", "#C2183A") }),
  { t0: gapCut("w110", "w111"), kind: "INS", subj: ["electric-shock"], scene: "wethands", label: "INSERT: the dotted line, the hand outlined in red dashes (ELECTRIC SHOCK pops); HAZARDS FOUND 1/4",
    render: (t) => wetIns(t, { stop: 1, dots: 1, outline: (t - LA("w111")) / .5 }) + HUD(t) },
];

/* ---------------------------------------------------------------- HAZARD 2: FRAYED WIRES ---------------------------------------------------------------- */
const tearPic = (o = {}) => fullPic((t) => cordSet528(t, ov(o, t)), CD528.tear[0], CD528.tear[1] - 30, 2.2);
const cordIns = (t, o = {}) => cordSet528(t, o) + counterAt(t);
const SH_FRAY = () => [
  { t0: SCN.frayed.t0, kind: "INS", subj: ["lamp-cord"], scene: "frayed", label: "INSERT: a lit floor lamp, its cord along the floor to a wall socket; a fuzzy patch on the cord: THE LAMP CORD; WHAT DO YOU THINK OF IT?",
    render: (t) => cordIns(t) + chipA(t, MK("xcord") - .1, 620, 880, "THE LAMP CORD", 46, P.sun) + askChip(t, LA("x101") + 1.4, 1300, 960, "WHAT DO YOU THINK OF IT?") + HUD(t) },
  CU("x101", "x102", "momo", "old-fuzzy-guess", "the fuzzy patch on the cord", { scene: "frayed", side: "R", g0: "#6A2E14", g1: "#8A4422", seed: 821, pic: tearPic(), pre: "thinking", post: "cheer", over: chipOver(LA("x102") + 1.0, "JUST OLD AND FUZZY?", 44, "#fff", GREY) }),
  { t0: gapCut("x102", "x103"), kind: "INS", subj: ["lamp-cord-red"], scene: "frayed", label: "INSERT: a red line runs along the cord from the socket and stops at the tear: FOLLOW THE RED LINE; WHAT HAS HAPPENED?",
    render: (t) => cordIns(t, { red: (t - MK("xred") + .1) / 1.6 }) + askChip(t, LA("x103") + 1.8, 600, 960, "WHAT HAS HAPPENED TO THE CORD?", 40) + HUD(t) },
  CU("x103", "x104", "pip", "torn-bare", "the tear close: the coating split, bare metal strands", { scene: "frayed", g0: "#2A1E5A", g1: "#3E2E7A", seed: 823, pic: tearPic({ red: 1 }), pre: "thinking", post: "surprised", over: chipOver("xbare", "TORN COATING, BARE METAL!", 40, P.sun) }),
  { t0: gapCut("x104", "x105"), kind: "INS", subj: ["metal-plastic"], scene: "frayed", label: "INSERT: the cord: the bare metal lit (METAL), then the plastic coating lit (PLASTIC); a DO NOT TOUCH X above the tear",
    render: (t) => cordIns(t, { dnt: 1, metal: (t - MK("xmetal") + .1) / .4, plastic: (t - MK("xplastic") + .1) / .4 }) + chipA(t, MK("xmetal") - .1, 700, 560, "METAL", 46, "#fff", "#8A5A1E") + chipA(t, MK("xplastic") - .1, 1330, 860, "PLASTIC", 46, "#fff", "#2F6FD6") + HUD(t) },
  CU("x105", "x106", "basil", "metal-plastic", "the metal and the plastic", { scene: "frayed", side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 825, pic: tearPic({ metal: 1, plastic: 1 }), pre: "thinking", post: "arms_crossed", over: chipOver("xaway", "PLASTIC KEEPS IT AWAY FROM HANDS", 34, "#fff", "#2F6FD6") }),
  CU("x106", "x107", "momo", "touch-shock", "the bare metal, DO NOT TOUCH", { scene: "frayed", g0: "#5A1E36", g1: "#7A2E4E", seed: 827, pic: tearPic({ metal: 1, dnt: 1 }), pre: "surprised", post: "surprised", over: chipOver("xshock", "TOUCHING IT: ELECTRIC SHOCK!", 38, "#fff", "#C2183A") }),
  { t0: gapCut("x107", "x108"), kind: "INS", subj: ["frayed-wires"], scene: "frayed", label: "INSERT: the tear ringed in red, DO NOT TOUCH (FRAYED WIRES pops); HAZARDS FOUND 2/4",
    render: (t) => cordIns(t, { red: 1, dnt: 1, ring: (t - LA("x108") - .2) / .5 }) + HUD(t) },
];

/* ---------------------------------------------------------------- HAZARD 3: OVERLOADING ---------------------------------------------------------------- */
const loadPic = (o = {}, cx = 860, cy = 560, z = .95) => fullPic((t) => loadSet528(t, ov(o, t)), cx, cy, z);
const loadIns = (t, o = {}) => loadSet528(t, o) + counterAt(t);
const SH_LOAD = () => [
  { t0: SCN.overload.t0, kind: "INS", subj: ["power-strip"], scene: "overload", label: "INSERT: one wall socket, two adaptors stacked on it, five plugs, their cords hanging down: ONE SOCKET, TWO ADAPTORS, FIVE PLUGS",
    render: (t) => loadIns(t, { n: 5, on: 0 }) + chipA(t, MK("vone") - .1, 440, 760, "ONE SOCKET", 46, P.sun) + chipA(t, MK("vtwo") - .1, 440, 600, "TWO ADAPTORS", 46, "#fff", "#7A3FB8") + chipA(t, MK("vfive") - .1, 440, 440, "FIVE PLUGS", 46, "#fff", "#C2410C") + HUD(t) },
  CU("v101", "v102", "basil", "fits-guess", "the five plugs", { scene: "overload", side: "R", g0: "#3A2A1A", g1: "#5A4028", seed: 841, pic: loadPic({ n: 5, on: 0 }, 1000, 470, 1.3), pre: "arms_crossed", post: "arms_crossed", over: chipOver(LA("v102") + 1.0, "EVERY PLUG FITS?", 46, "#fff", GREY) }),
  { t0: gapCut("v102", "v103"), kind: "INS", subj: ["one-plug"], scene: "overload", label: "INSERT: the socket with ONE plug, switched on; behind the wall (an x-ray panel) one row of beads in the wire: ONE PLUG",
    render: (t) => loadIns(t, { n: 1, on: 1, xray: 1 }) + chipA(t, MK("vstart") - .1, 1560, 560, "ONE PLUG", 46, P.sun) + HUD(t) },
  CU("v103", "v104", "momo", "one-row", "behind the wall: one row of beads", { scene: "overload", g0: "#14304A", g1: "#22486A", seed: 843, pic: loadPic({ n: 1, on: 1, xray: 1 }, 500, 520, 1.05), pre: "thinking", post: "cheer", over: chipOver("vrow", "ONE ROW OF DASHES", 44, P.sun) }),
  { t0: gapCut("v104", "v105"), kind: "INS", subj: ["five-plugs-on"], scene: "overload", label: "INSERT: all five plugs switched on; behind the wall five rows of beads squeezing into the one wire: WHAT CHANGES?",
    render: (t) => { const on = Math.min(5, 1 + Math.floor(clamp((t - MK("vall")) / 1.2) * 4.999)); return loadIns(t, { n: 5, on, xray: 1, glow: clamp((t - MK("vall") - 1.5) / 2) * .5 }) + chipA(t, MK("von") - .1, 1560, 560, "ALL FIVE ON", 46, P.sun) + askChip(t, LA("v105") + 1.8, 1560, 900, "WHAT CHANGES?") + HUD(t); } },
  CU("v105", "v106", "momo", "five-rows", "behind the wall: five rows of beads", { scene: "overload", side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 845, pic: loadPic({ n: 5, on: 5, xray: 1, glow: .5 }, 500, 520, 1.05), pre: "surprised", post: "surprised", over: chipOver("vsqueeze", "FIVE ROWS, ONE SOCKET!", 44, P.sun) }),
  CU("v106", "v107", "pip", "glowing", "the socket, a small warm-orange glow", { scene: "overload", g0: "#5A2A10", g1: "#7A3E1E", seed: 847, pic: loadPic({ n: 5, on: 5, glow: 1 }, 1000, 470, 1.4), pre: "thinking", post: "surprised", over: chipOver("vglow", "GLOWING ORANGE", 46, "#fff", "#C2410C") }),
  CU("v107", "v108", "basil", "too-much", "the glowing socket", { scene: "overload", side: "R", g0: "#3A1E4A", g1: "#5A2E6A", seed: 849, pic: loadPic({ n: 5, on: 5, glow: 1, xray: 1 }), pre: "thinking", post: "arms_crossed", over: chipOver("vmuch", "TOO MUCH ELECTRICITY FLOWS", 38, "#fff", "#C2183A") }),
  { t0: gapCut("v108", "v109"), kind: "INS", subj: ["five-rows-ask"], scene: "overload", label: "INSERT: the five rows of beads behind the wall: A FLOW OF ELECTRICITY IS CALLED...?",
    render: (t) => loadIns(t, { n: 5, on: 5, xray: 1, glow: .6 }) + askChip(t, LA("v109") + 1.4, 1500, 960, "A FLOW OF ELECTRICITY IS CALLED...?", 38) + HUD(t) },
  CU("v109", "v110", "pip", "large-current", "the five rows of beads", { scene: "overload", side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 851, pic: loadPic({ n: 5, on: 5, xray: 1, glow: .6 }, 500, 520, 1.05), pre: "thinking", post: "cheer", over: chipOver("vlarge", "A LARGE FLOW OF CURRENT", 40, P.sun) }),
  { t0: gapCut("v110", "v111"), kind: "INS", subj: ["overloading"], scene: "overload", label: "INSERT: the overloaded socket, its warm-orange glow, five rows of beads behind the wall (OVERLOADING pops)",
    render: (t) => loadIns(t, { n: 5, on: 5, xray: 1, glow: .8 }) + HUD(t) },
  { t0: kwCut("v111", "v112", "kwover"), kind: "INS", subj: ["overloading-sentence", "momo"], scene: "overload", label: "INSERT (Momo hosts): the overloaded socket; Momo: Overloading sockets with multiple plugs can lead to a large flow of current and result in a fire. HAZARDS FOUND 3/4",
    render: (t) => withHost(t, TF(-590, -190, 1.35, loadSet528(t, { n: 5, on: 5, glow: .8 })) + counterAt(t), "momo", "v112", 1700, 1090, 400, { pre: "pointing", post: "cheer", flip: true, bx: 520, by: 260 }) + HUD(t) },
];

/* ---------------------------------------------------------------- HAZARD 4: THE FISH TANK ---------------------------------------------------------------- */
const tankPic = (o = {}, cx = 1050, cy = 560, z = .9) => fullPic((t) => tankSet528(t, ov(o, t)), cx, cy, z);
const tankIns = (t, o = {}) => tankSet528(t, o) + counterAt(t);
// the four hazard pictures in a row (each pops in), the counter big under them
const fourRow = (t, t0, o = {}) => softGround(o.g0 || "#FFF4E0", "#FFFFFF", 291) + [0, 1, 2, 3].map((i) => { const k = spring(t, t0 + .15 * i, .4); return k < .02 ? "" : TF(300 + i * 440, 520, 1.5 * k, hazIcon528(t, i, { safe: o.safe })); }).join("");
const SH_TANK = () => [
  { t0: SCN.fishtank.t0, kind: "INS", subj: ["fish-tank"], scene: "fishtank", label: "INSERT: a fish tank filled close to the top, right beside a wall socket; the gap between them traced in red: THE FISH TANK, A SOCKET",
    render: (t) => tankIns(t, { trace: (t - MK("tsock") - .1) / .8 }) + chipA(t, MK("ttank") - .1, TK528.x, 300, "A FISH TANK", 46, "#fff", "#2F6FD6") + chipA(t, MK("tsock") - .1, TK528.sock[0], 480, "A SOCKET", 46, P.sun) + HUD(t) },
  CU("t101", "t102", "momo", "glass-guess", "the tank by the socket", { scene: "fishtank", side: "R", g0: "#0F4A5A", g1: "#1E6A7A", seed: 861, pic: tankPic(), pre: "thinking", post: "cheer", over: chipOver(LA("t102") + 1.4, "THE GLASS KEEPS IT IN?", 42, "#fff", GREY) }),
  { t0: gapCut("t102", "t103"), kind: "INS", subj: ["tail-flick"], scene: "fishtank", label: "INSERT: the fish flicks its tail: drops arc over the rim in slow motion; one lands on the cabinet next to the socket (never in it): WHERE DO THE DROPS GO?",
    render: (t) => tankIns(t, { flick: MK("tflick") + .3 }) + askChip(t, LA("t103") + 1.9, 600, 960, "WHERE DO THE DROPS GO?") + HUD(t) },
  CU("t103", "t104", "pip", "drop-landed", "the drop next to the socket", { scene: "fishtank", g0: "#2A1E5A", g1: "#3E2E7A", seed: 863, pic: tankPic({ flick: -50 }, 1320, 640, 1.6), pre: "surprised", post: "surprised", over: chipOver("tland", "NEXT TO THE SOCKET!", 44, P.sun) }),
  CU("t104", "t105", "momo", "dont-mix", "the drop beside the socket", { scene: "fishtank", side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 865, pic: tankPic({ flick: -50 }, 1320, 640, 1.6), pre: "surprised", post: "cheer", over: chipOver("tmix", "WATER AND ELECTRICITY DON'T MIX!", 36, "#fff", "#C2183A") }),
  { t0: Math.min(gapCut("t105", "t106"), MK("found4") - .05), kind: "INS", subj: ["four-hazards"], scene: "fishtank", label: "INSERT: the four hazards line up (wet hands, frayed wires, overloading, the tank): HAZARDS FOUND 4/4",
    render: (t) => fourRow(t, MK("found4") - .05) + counterAt(t, 960, 900, 1.2, 780) + HUD(t) },
  CU("t106", "t107", "pip", "four-found", "the four hazards", { scene: "fishtank", g0: "#123A2C", g1: "#1E5A44", seed: 867, pic: objPic((t) => [0, 1, 2, 3].map((i) => TF(-110 + 220 * (i % 2), -110 + 220 * Math.floor(i / 2), .9, hazIcon528(t, i))).join(""), "#FFF4E0", 1), pre: "thinking", post: "cheer", over: chipOver("tfour", "4 HAZARDS, FOUND!", 46, P.sun) }),
];

/* ---------------------------------------------------------------- THE RIDE TO THE METER ---------------------------------------------------------------- */
// a drawn line, close: a thick ink line, round beads of light moving along it (speed px/s; dir 1 = along the path)
const flowD = (d, t, w, speed, dir) => { const off = n2(-dir * ((t * speed) % 200)), da = `stroke-dasharray="0.01 199.99" stroke-dashoffset="${off}"`;
  return `<path d="${d}" stroke="${INK528}" stroke-width="${w}" fill="none" stroke-linejoin="round"/><path d="${d}" stroke="#FFF6B0" stroke-width="${n2(w * .88)}" fill="none" ${da} stroke-linecap="round" opacity=".55"/>`
    + `<path d="${d}" stroke="#FFC21A" stroke-width="${n2(w * .58)}" fill="none" ${da} stroke-linecap="round"/><path d="${d}" stroke="#FFFBE0" stroke-width="${n2(w * .24)}" fill="none" ${da} stroke-linecap="round" opacity=".9"/>`; };
const bigLine = (t, y, w = 64, speed = 520, dir = 1) => flowD(`M-120 ${y} H2040`, t, w, speed, dir);
const dashRaft = (x, y, w) => `<g transform="translate(${n2(x)} ${n2(y)})"><rect x="${-w / 2 - 18}" y="-26" width="${w + 36}" height="52" rx="26" fill="#FFF6B0" opacity=".6"/><rect x="${-w / 2}" y="-16" width="${w}" height="32" rx="16" fill="#FFC21A" stroke="${INK528}" stroke-width="5"/></g>`;
function crew(t, x, y, h, o = {}) { const bob = 5 * Math.sin(t * 7);
  return stageCast("pip", x - h * .78, y + bob, h * .92, t, { noreact: true, shadow: false, poses: o.pp || [[0, "surprised"]], ...(o.po || {}) })
    + stageCast("momo", x, y - bob, h * .96, t, { noreact: true, shadow: false, poses: o.mp || [[0, "cheer"]], ...(o.mo || {}) })
    + stageCast("basil", x + h * .78, y + bob, h, t, { shadow: false, flip: true, poses: o.bp || [[0, "surprised"]], ...(o.bo || {}) }); }
const speedLines = (t, n = 16, c = "#C9D8EA") => [...Array(n)].map((_, i) => { const y = 120 + (i * 61) % 840, x = 2000 - ((t * (900 + 300 * hash(i, 3)) + 400 * hash(i, 7) * 6) % 2400); return `<path d="M${n2(x)} ${y} h${n2(140 + 160 * hash(i, 5))}" stroke="${c}" stroke-width="8" stroke-linecap="round" opacity=".7"/>`; }).join("");
// the HDB block at dusk, the trio on the grass in front (drawn nearest the shrink point first: the kit sends them in that order)
const RIDEAT = [800, 620];
function shotDusk(t) { return dusk528(t) + stageCast("basil", 1060, 1062, 300, t, { flip: true, poses: [[0, "surprised"]], look: -3 }) + stageCast("momo", 800, 1060, 290, t, { poses: [[0, "cheer"]], look: 2 }) + stageCast("pip", 560, 1058, 270, t, { poses: [[0, "pointing"]], look: 3 }); }
// the riders on a glowing dash along the cable at dusk (WHOOSH!)
const duskG = () => `<rect width="1920" height="1080" fill="url(#e528Dusk)"/>`;
function shotRush(t, o = {}) { const base = duskG() + speedLines(t, 16, "#FFD8B0") + bigLine(t, 860, 70, 700, -1) + `<rect x="1500" y="200" width="420" height="560" fill="#E9D9C0" stroke="${INK528}" stroke-width="8" opacity=".9"/>` + [0, 1, 2, 3, 4, 5, 6].map((r) => [0, 1, 2].map((c) => `<rect x="${1540 + c * 120}" y="${240 + r * 72}" width="80" height="44" rx="6" fill="#FFD868" stroke="${INK528}" stroke-width="3"/>`).join("")).join("");
  if (o.bare) return base;
  return base + dashRaft(860, 826, 560) + crew(t, 860, 816, 290, { mp: [[0, "cheer"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "cheer"]] })
    + chipA(t, MK("rhome") - .1, 1300, 960, "INTO AN HDB FLAT", 46, P.sun)
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .1, 1300, 300, "WHOOSH!", { size: 64, d: 1.1, rot: -6 }) + say("r102", 820, 200, t, { maxW: 560 }); }
// the meter, alone and big, the flow line running past into it; its number (units) set by meterN
const meterN = (t) => { const a = LA("r105") + .4, b = LB("r107"); if (t < a) return 2 + .2 * clamp((t - LA("r103")) / 4);
  if (t < MK("roff") + .2) return lerp(2.2, 12, eio(clamp((t - a) / (b - a))));
  if (t < MK("roff2") + .2) return lerp(12, 10, eio(clamp((t - MK("roff") - .2) / 1.0)));
  return lerp(10, 5, eio(clamp((t - MK("roff2") - .5) / 1.4))); };
const meterPic = (n) => objPic((t) => TF(0, 30, .7, meter528(t, { n: n === undefined ? meterN(t) : n })), "#2A2250", 1);
function shotMeter(t, o = {}) { return softGround("#2A2250", "#3E3470", 401) + flowD("M-120 900 H960 V880", t, 54, 300, 1) + TF(960, 520, 1.15, meter528(t, { n: meterN(t) }))
  + (o.ask ? askChip(t, o.ask[0], 1560, 960, o.ask[1]) : ""); }
// the cut-away flat beside the meter; its state at time t follows the test (lights in the empty rooms off at "roff", the TV and chargers at "roff2")
const flatState = (t) => { const L = t >= MK("roff") + .2 ? 0 : 1, T2 = t >= MK("roff2") + .1 ? 0 : 1, C2 = t >= MK("roff2") + .4 ? 0 : 1; return { lights: [L, 1, L], tv: T2, chg: C2 }; };
function meterFlat(t, o = {}) { const st = o.state || flatState(t), n = o.n === undefined ? meterN(t) : o.n;
  return softGround("#2A2250", "#3E3470", 403) + flowD("M1530 822 V940 H640 V797", t, 30, 200, 1) + TF(640, 560, .74, flatCut528(t, st)) + TF(1530, 560, .82, meter528(t, { n }))
    + (n <= 5.05 && o.tick !== false ? tick528(1760, 300, .9, clamp((t - MK("roff2") - 1.9) / .3)) : ""); }
const flatPic = (o) => fullPic((t) => meterFlat(t, ov(o, t)), 900, 560, .55);
const rideCU = (prev, id, who, sub, label, o) => CU(prev, id, who, sub, label, { scene: "meterride", away: 1, ...o });
const rideIns = (prev, id, sub, label, render) => ({ t0: gapCut(prev, id), kind: "INS", subj: [sub], scene: "meterride", away: 1, label, render: (t) => render(t) + HUD(t) });
function shotWave(t, o = {}) { const w0 = LA("r122") + .3, base = duskG() + speedLines(t, 12, "#FFD8B0") + bigLine(t, 860, 70, 500, 1);
  if (o.bare) return base;
  return base + dashRaft(1000, 826, 620) + stageCast("pip", 720, 816, 320, t, { look: -2, shadow: false, poses: act("r122", "sit", "cheer") })
    + stageCast("momo", 1010, 816, 330, t, { flip: true, look: -2, shadow: false, poses: [[0, "cheer"], ...waveOnce(w0)] })
    + stageCast("basil", 1290, 818, 350, t, { flip: true, look: -2, shadow: false, poses: [[0, "sit"], ...waveOnce(w0 + .3)] }) + say("r122", 960, 250, t, { maxW: 520 }); }
// back to size: the trio in the living room
function shotBackSize(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return roomWide(t, { pp: [[0, "cheer"]], po: { jump: [[a + .1, 12]], achieved: true }, mp: [[0, "cheer"]], bp: [[0, "surprised"]] }); }
const SH_RIDE = () => [
  { t0: SCN.meterride.t0, kind: "WIDE", subj: ["hdb-block", "pip", "momo", "basil"], scene: "meterride", label: "WIDE: an HDB block at dusk, a glowing cable line in from a distant power station; the trio on the grass; Heart: Shrink down, everyone, and ride the electricity into an HDB flat!", render: (t) => shotDusk(t) + HUD(t) },
  /* MOVE 2 of 2: the Spark Zap SHRINK in (the transition kit, ../transitions.js): the trio onto the cable */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotDusk, dst: (t) => shotRush(t, { bare: 1 }), at: RIDEAT, scene: "meterride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio onto the glowing cable` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "dash"], scene: "meterride", away: 1, label: "MEDIUM: the trio tiny on a glowing dash riding the cable at dusk, the block ahead (WHOOSH!); Momo: Ooh! We're heading home!", render: (t) => shotRush(t) + HUD(t) },
  rideIns("r102", "r103", "meter-dial", "INSERT: a big cartoon meter dial on a cream panel, the beads running past into it: WHAT IS IT FOR?", (t) => shotMeter(t, { ask: [LA("r103") + 1.2, "WHAT IS IT FOR?"] })),
  rideCU("r103", "r104", "basil", "clock-guess", "the meter dial", { side: "R", g0: "#3A2A1A", g1: "#5A4028", seed: 871, pic: meterPic(2), pre: "arms_crossed", post: "arms_crossed", over: chipOver(LA("r104") + .5, "A CLOCK?", 50, "#fff", GREY) }),
  rideIns("r104", "r105", "meter-climbs", "INSERT: the meter: as the beads flow past, its number climbs: WHAT DO YOU NOTICE?", (t) => shotMeter(t, { ask: [LA("r105") + 2.6, "WHAT DO YOU NOTICE?"] })),
  rideCU("r105", "r106", "pip", "higher", "the meter's number climbing", { g0: "#14304A", g1: "#22486A", seed: 873, pic: meterPic(), pre: "surprised", post: "cheer", over: chipOver("rhigh", "MORE ELECTRICITY, HIGHER NUMBER", 36, P.sun) }),
  rideCU("r106", "r107", "momo", "counts", "the meter", { side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 875, pic: meterPic(), pre: "thinking", post: "cheer", over: chipOver("rcounts", "IT COUNTS THE ELECTRICITY USED", 36, P.sun) }),
  rideIns("r107", "r108", "meter-flat", "INSERT: the cut-away flat beside the meter: every light on, the TV on, three chargers on; the meter at 12 UNITS: THE METER", (t) => meterFlat(t) + chipA(t, MK("rmeter") - .1, 1530, 230, "THE METER", 46, P.sun) + askChip(t, MK("rshow") - .1, 640, 960, "WHAT DOES IT SHOW NOW?")),
  rideCU("r108", "r109", "basil", "twelve", "the meter at 12", { g0: "#1A2350", g1: "#2A3570", seed: 877, pic: meterPic(12), pre: "thinking", post: "arms_crossed", over: chipOver("r12", "12 UNITS: EVERYTHING ON", 42, P.sun) }),
  rideIns("r109", "r110", "meter-flat-ask", "INSERT: the flat and the meter at 12: HOW COULD WE BRING IT DOWN?", (t) => meterFlat(t) + askChip(t, LA("r110") + .5, 640, 960, "HOW COULD WE BRING IT DOWN?")),
  rideCU("r110", "r111", "basil", "lights-guess", "the flat, every light on", { side: "R", g0: "#5A2A10", g1: "#7A3E1E", seed: 879, pic: flatPic({ n: 12 }), pre: "arms_crossed", post: "arms_crossed", over: chipOver(LA("r111") + 1.2, "ONLY THE LIGHTS?", 46, "#fff", GREY) }),
  rideIns("r111", "r112", "lights-off", "INSERT: the lights in the two empty rooms go off; the meter falls from 12 to 10", (t) => meterFlat(t) + chipA(t, MK("roff") + .2, 640, 960, "LIGHTS OFF IN EMPTY ROOMS", 40, "#fff", "#5A5470")),
  rideCU("r112", "r113", "pip", "ten", "the meter at 10", { g0: "#2A1E5A", g1: "#3E2E7A", seed: 881, pic: meterPic(10), pre: "thinking", post: "thinking", over: chipOver("rfewer", "10 UNITS: ONLY 2 FEWER", 42, "#fff", "#5A5470") }),
  rideIns("r113", "r114", "else-on", "INSERT: the flat, the TV and the three chargers still on (ringed): WHAT ELSE IS ON?", (t) => meterFlat(t) + LAB(redTrace(ringTrace(640, 640, 140), clamp((t - LA("r114") - .6) / .5), 8) + redTrace(ringTrace(985, 620, 150), clamp((t - LA("r114") - .9) / .5), 8)) + askChip(t, LA("r114") + .4, 640, 960, "WHAT ELSE IS ON, WITH NOBODY USING IT?", 38)),
  rideCU("r114", "r115", "momo", "tv-chargers", "the TV and the chargers", { side: "R", g0: "#0F4A5A", g1: "#1E6A7A", seed: 883, pic: flatPic({ n: 10, state: { lights: [0, 1, 0], tv: 1, chg: 1 } }), pre: "surprised", post: "cheer", over: chipOver("rcharge2", "THE TV AND 3 CHARGERS!", 42, P.sun) }),
  rideIns("r115", "r116", "tv-chargers-off", "INSERT: the TV and the three chargers switched off; the meter falls from 10 to 5 (a green tick)", (t) => meterFlat(t) + chipA(t, MK("roff2") + .3, 640, 960, "SWITCHED OFF", 44, "#fff", GREEN)),
  rideCU("r116", "r117", "pip", "five", "the meter at 5", { g0: "#123A2C", g1: "#1E5A44", seed: 885, pic: meterPic(5), pre: "surprised", post: "cheer", over: chipOver("r5", "FROM 12 TO 5!", 50, P.sun) }),
  rideCU("r117", "r118", "basil", "everything-counts", "the flat, only one light on", { side: "R", g0: "#1A2350", g1: "#2A3570", seed: 887, pic: flatPic({ n: 5, state: { lights: [0, 1, 0], tv: 0, chg: 0 } }), pre: "thinking", post: "arms_crossed", over: chipOver("rless", "SWITCH OFF WHAT NOBODY USES", 38, "#fff", GREEN) }),
  rideIns("r118", "r119", "conserve", "INSERT: the flat, one light on, the meter at 5, a green tick (CONSERVE ELECTRICITY pops)", (t) => meterFlat(t)),
  rideCU("r119", "r120", "momo", "do-our-part", "the flat at 5 units", { t0: kwCut("r119", "r120", "kwcons"), g0: "#3A1E4A", g1: "#5A2E6A", seed: 889, pic: flatPic({ n: 5, state: { lights: [0, 1, 0], tv: 0, chg: 0 } }), pre: "cheer", post: "cheer", over: chipOver("rpart", "EVERYONE CAN DO THEIR PART", 38, P.sun) }),
  rideCU("r120", "r121", "basil", "noted", "the meter at 5", { side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 891, pic: meterPic(5), pre: "thinking", post: "arms_crossed", over: chipOver("rnoted", "FEWER UNITS. LESS USED.", 42, "#fff", GREEN) }),
  { t0: gapCut("r121", "r122"), kind: "MED", subj: ["pip", "momo", "basil", "dash"], scene: "meterride", away: 1, label: "MEDIUM: the trio wave goodbye from the dash; Pip: Um... phew! Time to go!", render: (t) => shotWave(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size in the living room */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [960, 600], scene: "meterride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size in the living room` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "living-room-back"], scene: "meterride", label: "WIDE: back to size: the trio in the living room", render: (t) => shotBackSize(t) + HUD(t) },
];
