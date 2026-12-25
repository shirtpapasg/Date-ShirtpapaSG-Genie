// s2.js: P5 EP26 Explained: ZOOM IN! (the class's bench circuit, two bulbs in series on one loop of wire, red-traced (SERIES pops); the same as
// a neat diagram with the flow dashes round its one path: ONLY ONE PATH; the trio by the bench: ZOOM IN! (the dive onto the bulb and a
// brightness graph, MOVE 1); one bulb: score 9 (GLOW!); two bulbs in series: 4 each; three: about 2 each (all equally dim, each step on its own
// ground); Pip: they're all getting dimmer!; the falling line, red-traced: MORE BULBS, EACH BULB DIMMER) and THE RIDE INTO A PARALLEL
// CIRCUIT (a ladder diagram on a big board (PARALLEL pops); the Spark Zap shrink onto its battery (MOVE 2); the trio tiny on a glowing flow
// dash at a junction, three paths ahead (WHOOSH!; Momo: the path splits!); each branch lit and red-traced in turn, back to the battery
// (SEPARATE PATH pops); dashes along every path at once (ZIP!), every bulb lit; one bulb on its own beside three in parallel, all equally
// bright: SAME BRIGHTNESS; Basil and Pip on their own branch by its glowing bulb; the trio wave; the Spark Zap POP! back). Flow dashes ONLY in
// a closed circuit. Camera moves: the two.
const TRS = "zap";    // the SHRINK / POP! transition style (../transitions.js): Spark Zap, the theme map's style for electricity (no tint)

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 INSERT: a warm cream ground: the class's bench circuit big (two bulbs in series, both dim): ONE AFTER ANOTHER; the one loop red-traced on
// "single": A SINGLE PATH; SERIES (label) after the pop
function shotSerBench(t, o = {}) { const tr = clamp((t - MK("zsingle") + .1) / 1.4), g = o.g || ["#FFF1DC", "#FFFFFF", 151];
  return softGround(g[0], g[1], g[2]) + (o.ask ? askChip(t, o.ask[0], 1460, 1000, o.ask[1]) : "") + TF(900, 560, 1.18, seriesBoard526(t, { n: 2, trace: tr }))
    + chipA(t, MK("zafter") - .1, 900, 150, "ONE AFTER ANOTHER", 46, "#fff", "#C2410C") + chipA(t, MK("zsingle") - .1, 1560, 960, "A SINGLE PATH", 44, P.sun)
    + chipA(t, MK("kwser") + 2.4, 400, 960, "SERIES", 54, "#fff", "#1F5FA8"); }
// 16 INSERT: the same circuit as a neat diagram on squared paper (a pale blue ground): the flow dashes round its one loop; ELECTRICITY FLOWS,
// ONLY ONE PATH (the loop red-traced on "path")
function shotSerDiag(t, o = {}) { const tr = o.bare ? 0 : clamp((t - MK("zpath") + .1) / 1.2), g = o.g || ["#E4EEF8", "#FFFFFF", 161];
  return softGround(g[0], g[1], g[2]) + gridPaper(820, 560, 1120, 760) + TF(820, 560, 1.05, seriesDiag526(t, { n: o.n || 2, flow: 1, trace: tr, pm: 1 }))
    + (o.ask ? askChip(t, o.ask[0], 820, 1000, o.ask[1]) : "") + (o.bare ? "" : chipA(t, MK("zflow") - .1, 1620, 300, "ELECTRICITY FLOWS", 40, P.sun) + chipA(t, MK("zonly") - .1, 1620, 820, "ONLY ONE PATH", 44, "#fff", "#C2183A")); }
// 17 WIDE: the stage: a low bench at the right with a one-bulb series circuit standing on it and a blank brightness graph on a stand; the trio
// at the left; ZOOM IN!
const BENCH = { x: 1230, y: 860 };
function shotBenchWide(t, o = {}) { let s = bg("daystage") + `<path d="M1690 640 L1650 1060 M1790 640 L1830 1060" stroke="#7E4F27" stroke-width="18" stroke-linecap="round"/>` + TF(1740, 520, .4, graph526(t, { kind: "series", n: 0 }))
    + `<rect x="${BENCH.x - 330}" y="${BENCH.y}" width="600" height="34" rx="12" fill="#A9703C" stroke="#7E4F27" stroke-width="6"/><path d="M${BENCH.x - 280} ${BENCH.y + 34} V1060 M${BENCH.x + 220} ${BENCH.y + 34} V1060" stroke="#7E4F27" stroke-width="22" stroke-linecap="round"/>`
    + TF(BENCH.x - 30, BENCH.y - 150, .46, seriesBoard526(t, { n: 1, lit: 1 }));
  if (o.bare) return s;
  return s + stageCast("pip", 170, 1040, 300, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("momo", 430, 1045, 315, t, { poses: [[0, "surprised"]], look: 3 })
    + stageCast("basil", 690, 1050, 330, t, { poses: [[0, "thinking"]], look: 3 }); }
// 18-20 INSERT: the bench circuit with n bulbs in series (left) beside the brightness graph with n points (right), each step on its own ground
const STEP = { 1: ["#FFF4E0", "#FFFFFF", 181], 2: ["#EAF4E4", "#FFFFFF", 191], 3: ["#ECE4F8", "#FFFFFF", 201] };
function shotStep(t, n, o = {}) { const g = STEP[n], m = o.mark ? MK(o.mark) - .1 : 0, ln = clamp((t - m) / .6);
  return softGround(g[0], g[1], g[2]) + TF(500, 560, .78, seriesBoard526(t, { n })) + TF(1390, 540, .92, graph526(t, { kind: "series", n: t >= m ? n : n - 1, line: t >= m ? ln : 1 })); }
const stepChip = (t, mk, txt) => chipA(t, MK(mk) - .1, 500, 920, txt, 48, P.sun);
// 21 CLOSE-UP: Pip big at the left (they're all getting dimmer!), three dim bulbs in series in a round panel at the right (a deep teal ground)
function shotPipDim(t) { return softGround("#0F4A5A", "#1E6A7A", 211) + roundPanel(1360, 640, 300, `<rect x="1060" y="340" width="600" height="600" fill="#F5E9D2"/>` + TF(1360, 650, .56, seriesBoard526(t, { n: 3, board: false })), "#F5E9D2", "pd526")
    + stageCast("pip", 560, 1420, 1150, t, { look: 2, poses: [[0, "surprised"], [LA("z107") - .15, "sit"], [LB("z107") + .1, "oops"]] }) + say("z107", 1000, 190, t, { maxW: 560 }); }
// 22 INSERT: the series graph big on a navy ground, the falling line red-traced: MORE BULBS, EACH BULB DIMMER
function shotFall(t) { const tr = clamp((t - MK("zdim") + .1) / 1.0);
  return softGround("#1A2350", "#2A3570", 221) + TF(820, 540, 1.1, graph526(t, { kind: "series", n: 3, trace: tr }))
    + chipA(t, MK("zgreat") - .1, 1620, 700, "MORE BULBS", 46, "#fff", "#1F5FA8") + chipA(t, MK("zdim") - .1, 1600, 480, "EACH BULB DIMMER", 42, P.sun); }
/* ---- v2 SOCRATIC (22 Dec 2026): close-up entries and the round pictures (P5 EP24 v2's CU / chipOver / rideCU) ---- */
// a close-up shot entry: who says id (or o.ids) beside a round picture; t0 the gap before id (or o.t0)
const CU = (prev, id, who, sub, label, o) => ({ t0: o.t0 !== undefined ? o.t0 : gapCut(prev, id), kind: "CU", subj: [who, sub], scene: o.scene || "zoom",
  label: `CLOSE-UP: ${BNAME[who]} (${label}): ${[].concat(o.ids || id).map((i) => TL.lines[i].text).join(" ")}`, ...(o.away ? { away: 1 } : {}),
  render: (t) => cuWith(t, who, o.ids || id, o) + HUD(t) });
// always above the picture (a chip below a right-side picture sat under the speech bubble); dy kept for the call sites
const chipOver = (mk, txt, size = 44, fill = P.sun, ink = P.ink, dy = -1) => (t, px, py, r) => chipS(t, (typeof mk === "number" ? mk : MK(mk)) - .1, px, py - (r + 50), txt, size, fill, ink);
const GREY = "#8E86A8";   // a buddy's guess that the test will prove wrong
const askChip = (t, t0, x, y, txt, size = 44) => chipS(t, t0, x, y, txt, size, "#fff", "#2F6FD6");
const ov = (o, t) => typeof o === "function" ? o(t) : o;
// the round pictures: the bench circuit (n bulbs in series), the series diagram, the ladder (parallel) diagram, a graph, Pip's house
const serPic = (n, o = {}, k = .44, bgc = "#F5E9D2") => objPic((t) => TF(0, 10, k, seriesBoard526(t, { n, ...ov(o, t) })), bgc, 1);
const sdPic = (n, o = {}, k = .5) => objPic((t) => TF(0, 0, k, seriesDiag526(t, { n, pm: 1, ...ov(o, t) })), "#FFFDF6", 1);
const ladPic = (o = {}, k = .48) => objPic((t) => TF(0, 0, k, ladderDiag526(t, { n: 3, lit: 1, ...ov(o, t) })), "#FFFDF6", 1);
const grPic = (kind, o = {}, k = .56) => objPic((t) => TF(8, -8, k, graph526(t, { kind, col: kind === "parallel" ? "#1F9A4C" : "#C2410C", ...ov(o, t) })), "#FFF6E4", 1);
const gr2Pic = objPic((t) => TF(0, -118, .32, graph526(t, { kind: "series", col: "#C2410C" })) + TF(0, 112, .32, graph526(t, { kind: "parallel", col: "#1F9A4C" })), "#FFF6E4", 1);
const housePic = (o = {}) => objPic((t) => TF(0, 190, .44, house526(t, { lamps: [1, 1, 1], ...ov(o, t) })), "#FFF1DC", 1);
// the bench circuit's trace in a close-up: drawn over d s from t0
const traceFrom = (t0, d = 2.2) => (t) => ({ trace: clamp((t - t0) / d) });

/* v2 SOCRATIC: the zoom worked out by the buddies: Basil's "each bulb has its own wire" tested by following the wire (z101-z101f: SERIES);
   the dashes: Basil's "it stops at the first bulb" tested by watching one dash (z102-z102h: ONLY ONE PATH, ELECTRIC CURRENT); Momo's "a bulb
   is a bulb" tested by the brightness scores (z103-z107b), the falling line read (z108-z109b) */
const SH_ZOOM = () => [
  { t0: SCN.zoom.t0, kind: "INS", subj: ["series-bench"], scene: "zoom", label: "INSERT: the class's bench circuit: two bulbs, both dim; Heart: Let's find out. Look at these bulbs. How are they joined?",
    render: (t) => shotSerBench(t, { ask: [LA("z101") + 2.2, "HOW ARE THEY JOINED?"] }) + HUD(t) },
  CU("z101", "z101b", "basil", "own-wire-guess", "the bench circuit in a round panel", { side: "R", g0: "#3A2A1A", g1: "#5A4028", seed: 801, pic: serPic(2), pbg: "#F5E9D2", pre: "arms_crossed", post: "arms_crossed", over: chipOver(LA("z101b") + 1.0, "ITS OWN WIRE?", 44, "#fff", GREY, 1) }),
  { t0: gapCut("z101b", "z101c"), kind: "INS", subj: ["series-bench-follow"], scene: "zoom", label: "INSERT: the bench circuit on a pale green ground; Heart: Start at the battery and follow the wire. What do you meet?",
    render: (t) => shotSerBench(t, { g: ["#E6F2DE", "#FFFFFF", 153], ask: [LA("z101c") + 1.6, "FOLLOW THE WIRE"] }) + HUD(t) },
  CU("z101c", "z101d", "momo", "one-after-another", "the bench circuit, the loop traced from the battery", { g0: "#5A2A10", g1: "#7A3E1E", seed: 803, pic: serPic(2, traceFrom(LA("z101d") + .6, 3.0)), pbg: "#F5E9D2", pre: "thinking", post: "cheer", over: chipOver("zafter", "ONE AFTER ANOTHER", 42, "#fff", "#C2410C") }),
  CU("z101d", "z101e", "pip", "single-path", "the bench circuit, its one loop traced", { side: "R", g0: "#14304A", g1: "#22486A", seed: 805, pic: serPic(2, { trace: 1 }), pbg: "#F5E9D2", pre: "thinking", post: "cheer", over: chipOver("zsingle", "A SINGLE PATH", 44, P.sun, P.ink, 1) }),
  { t0: gapCut("z101e", "z101f"), kind: "INS", subj: ["series-bench-named"], scene: "zoom", label: "INSERT: the bench circuit, its one loop red-traced: ONE AFTER ANOTHER, A SINGLE PATH, SERIES (SERIES pops)", render: (t) => shotSerBench(t) + HUD(t) },
  { t0: kwCut("z101f", "z102", "kwser"), kind: "INS", subj: ["series-diagram"], scene: "zoom", label: "INSERT: the same circuit as a neat diagram, the flow dashes round its one loop; Heart: Watch the glowing dashes. Where does the electricity flow?", render: (t) => shotSerDiag(t) + HUD(t) },
  CU("z102", "z102b", "basil", "stops-guess", "the diagram, the dashes flowing", { side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 807, pic: sdPic(2, { flow: 1 }), pre: "arms_crossed", post: "arms_crossed", over: chipOver(LA("z102b") + .8, "IT STOPS AT THE FIRST BULB?", 38, "#fff", GREY, 1) }),
  { t0: gapCut("z102b", "z102c"), kind: "INS", subj: ["series-diagram-dash"], scene: "zoom", label: "INSERT: the diagram on a warm ground, the dashes flowing; Heart: Keep your eyes on just one dash. Where does it go?",
    render: (t) => shotSerDiag(t, { g: ["#FFEBD6", "#FFFFFF", 163], ask: [LA("z102c") + 1.2, "WATCH ONE DASH"] }) + HUD(t) },
  CU("z102c", "z102d", "momo", "round-and-back", "the diagram, one loop traced round", { g0: "#3A1E4A", g1: "#5A2E6A", seed: 809, pic: sdPic(2, (t) => ({ flow: 1, trace: clamp((t - LA("z102d") - .3) / 2.6) })), pre: "surprised", post: "cheer", over: chipOver(LA("z102d") + 2.4, "...AND BACK TO THE BATTERY!", 36, P.sun) }),
  { t0: gapCut("z102d", "z102e"), kind: "INS", subj: ["series-diagram-other"], scene: "zoom", label: "INSERT: the diagram on a lilac ground; Heart: Is there any other way round?",
    render: (t) => shotSerDiag(t, { g: ["#ECE4F8", "#FFFFFF", 165], ask: [LA("z102e") + .2, "ANY OTHER WAY ROUND?"] }) + HUD(t) },
  CU("z102e", "z102f", "pip", "only-one-path", "the diagram, its one loop traced", { side: "R", g0: "#2A3A5A", g1: "#3A4E7A", seed: 811, pic: sdPic(2, (t) => ({ flow: 1, trace: clamp((t - MK("zpath") + .1) / 1.2) })), pre: "thinking", post: "cheer", over: chipOver("zonly", "ONLY ONE PATH", 46, "#fff", "#C2183A", 1) }),
  CU("z102f", "z102g", "basil", "one-loop", "the diagram, the dashes going round", { g0: "#1A2350", g1: "#2A3570", seed: 813, pic: sdPic(2, { flow: 1, trace: 1 }), pre: "surprised", post: "arms_crossed", over: chipOver(LA("z102g") + 2.2, "ONE LOOP", 48, P.sun) }),
  { t0: gapCut("z102g", "z102h"), kind: "INS", subj: ["electric-current"], scene: "zoom", label: "INSERT: the diagram on a deep teal ground, the dashes flowing: ELECTRIC CURRENT",
    render: (t) => shotSerDiag(t, { g: ["#0F4A5A", "#1E6A7A", 167], ask: [LA("z102h") + 1.0, "ELECTRIC CURRENT"] }) + HUD(t) },
  { t0: gapCut("z102h", "z103"), kind: "WIDE", subj: ["pip", "momo", "basil", "bench"], scene: "zoom", label: "WIDE: the trio by a low bench: a one-bulb circuit on it, a blank brightness graph on a stand; Heart: Now let's add bulbs, one at a time. How bright will each one be?", render: (t) => shotBenchWide(t) + HUD(t) },
  CU("z103", "z103b", "momo", "same-guess", "one bulb glowing in a round panel", { side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 815, pic: serPic(1, { lit: 1 }), pre: "thinking", post: "cheer", over: chipOver(LA("z103b") + .8, "ALWAYS THE SAME?", 44, "#fff", GREY, 1) }),
  { t0: gapCut("z103b", "z103c"), kind: "WIDE", subj: ["pip", "momo", "basil", "bench-test"], scene: "zoom", label: "WIDE: the trio by the bench; Heart: Let's test that. Read me the brightness scores. ZOOM IN!", render: (t) => shotBenchWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the bulb, into Momo's close-up of the one bright bulb */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["bench-bulbs"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the bench's bulb",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7);
      return zoomThrough(u, BENCH.x - 30, BENCH.y - 150, shotBenchWide(t, { bare: 1 }), shotStep(MK("move") + .7, 1)) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  CU(null, "z104", "momo", "score-9", "one bulb beside the graph's first point", { t0: MK("move") + .7, g0: "#6A2E14", g1: "#8A4422", seed: 817, pic: grPic("series", { n: 1 }), pre: "surprised", post: "cheer",
    over: (t, px, py, r) => chipS(t, MK("z9") - .1, px, py - r - 50, "SCORE 9", 48, P.sun) + sfxWord(t, MK("move") + 1.0, px - 380, py - 300, "GLOW!", { size: 66, d: 1.1, rot: -8 }) }),
  CU("z104", "z105", "basil", "two-bulbs-4", "two bulbs in series, both dimmer", { side: "R", g0: "#1E3A2E", g1: "#2E5A44", seed: 819, cx: 1260, pic: serPic(2), pre: "thinking", post: "arms_crossed", over: chipOver("z4", "4 EACH", 50, P.sun, P.ink, 1) }),
  { t0: gapCut("z105", "z105b"), kind: "INS", subj: ["two-bulbs"], scene: "zoom", label: "INSERT: two bulbs in series beside the graph's second point: 4 EACH; Heart: Look at those two. Is one brighter than the other?",
    render: (t) => shotStep(t, 2, { mark: "z4" }) + stepChip(t, "z4", "4 EACH") + askChip(t, LA("z105b") + 1.2, 960, 110, "IS ONE BRIGHTER?") + HUD(t) },
  CU("z105b", "z105c", "pip", "they-match", "the two bulbs close, equally dim", { g0: "#2A1E5A", g1: "#3E2E7A", seed: 821, pic: serPic(2, {}, .7), pre: "thinking", post: "cheer", over: chipOver(LA("z105c") + 2.2, "THEY MATCH: BOTH 4", 42, P.sun) }),
  CU("z105c", "z106", "momo", "three-bulbs-2", "three bulbs in series, all dim", { side: "R", g0: "#3A1E4A", g1: "#5A2E6A", seed: 823, pic: serPic(3), pre: "surprised", post: "surprised", over: chipOver("z2", "ABOUT 2 EACH", 46, P.sun, P.ink, 1) }),
  { t0: gapCut("z106", "z106b"), kind: "INS", subj: ["three-bulbs"], scene: "zoom", label: "INSERT: three bulbs in series beside the graph's third point: ABOUT 2 EACH; Heart: Look at the line on the graph. What is it doing?",
    render: (t) => shotStep(t, 3, { mark: "z2" }) + stepChip(t, "z2", "ABOUT 2 EACH") + askChip(t, LA("z106b") + 1.0, 960, 110, "WHAT IS THE LINE DOING?") + HUD(t) },
  { t0: gapCut("z106b", "z107"), kind: "CU", subj: ["pip", "dim-bulbs"], scene: "zoom", label: "CLOSE-UP: Pip: Um... it's falling! They're all getting dimmer! (three dim bulbs in a round panel beside him)", render: (t) => shotPipDim(t) + HUD(t) },
  CU("z107", "z107b", "momo", "not-same", "the falling line on the graph", { side: "R", g0: "#5A2A10", g1: "#7A3E1E", seed: 825, pic: grPic("series", (t) => ({ trace: clamp((t - LA("z107b") + .1) / 1.4) })), pre: "surprised", post: "oops", over: chipOver(LA("z107b") + 1.4, "NOT THE SAME AFTER ALL!", 40, "#fff", "#C2410C", 1) }),
  CU("z107b", "z108", "basil", "more-dimmer", "the falling line, red-traced", { g0: "#14304A", g1: "#22486A", seed: 827, pic: grPic("series", { trace: 1 }), pre: "thinking", post: "arms_crossed",
    over: (t, px, py, r) => chipS(t, MK("zgreat") - .1, px, py - r - 50, "MORE BULBS", 44, "#fff", "#1F5FA8") + chipS(t, MK("zdim") - .1, px - 120, py + r - 10, "EACH BULB DIMMER", 40, P.sun) }),
  { t0: gapCut("z108", "z108b"), kind: "INS", subj: ["series-graph"], scene: "zoom", label: "INSERT: the series graph, the falling line red-traced: MORE BULBS, EACH BULB DIMMER; Heart: What if we added a fourth bulb in series?",
    render: (t) => shotFall(t) + askChip(t, LA("z108b") + .6, 820, 1000, "A FOURTH BULB?") + HUD(t) },
  CU("z108b", "z108c", "momo", "even-dimmer", "three very dim bulbs", { side: "R", g0: "#0F4A5A", g1: "#1E6A7A", seed: 829, pic: serPic(3, { lit: .1 }), pre: "thinking", post: "cheer", over: chipOver(LA("z108c") + .6, "EVEN DIMMER!", 46, P.sun, P.ink, 1) }),
  { t0: gapCut("z108c", "z109"), kind: "INS", subj: ["series-diagram-3"], scene: "zoom", label: "INSERT: three bulbs in series as a diagram; Heart: And how many paths would the current have?",
    render: (t) => shotSerDiag(t, { n: 3, bare: 1, g: ["#FFF4CC", "#FFFFFF", 169], ask: [LA("z109") + .5, "HOW MANY PATHS?"] }) + HUD(t) },
  CU("z109", "z109b", "pip", "still-one", "the three-bulb diagram, its one loop traced", { g0: "#3A2A1A", g1: "#5A4028", seed: 831, pic: sdPic(3, (t) => ({ flow: 1, trace: clamp((t - LA("z109b") - .6) / 1.8) })), pre: "thinking", post: "cheer", over: chipOver(LA("z109b") + 1.0, "STILL ONE PATH!", 46, "#fff", "#C2183A") }),
];

/* ---------------------------------------------------------------- THE RIDE INTO A PARALLEL CIRCUIT ---------------------------------------------------------------- */
// 25 WIDE: the stage: a ladder diagram (three bulbs in parallel) on a big board on a stand at the right; the trio at the left
const RB26 = { x: 1240, y: 500, k: .72 };
const rbBoard = (t, o = {}) => `<path d="M${RB26.x - 220} ${RB26.y + 300} L${RB26.x - 280} 1060 M${RB26.x + 220} ${RB26.y + 300} L${RB26.x + 280} 1060" stroke="#7E4F27" stroke-width="20" stroke-linecap="round"/>`
  + TF(RB26.x, RB26.y, RB26.k, gridPaper(-40, 0, 1180, 760) + ladderDiag526(t, { n: 3, flow: o.flow || 0, lit: o.lit === undefined ? 1 : o.lit }));
function shotRideWide(t) { return bg("daystage") + rbBoard(t)
  /* drawn nearest the shrink point first (Basil, Momo, Pip): the kit sends them in that order, so no one flies over a face still standing */
    + stageCast("basil", 700, 1050, 340, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 430, 1045, 325, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 170, 1040, 305, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => [RB26.x - LW526 * RB26.k, RB26.y];   // the battery symbol
const flowLine = (t, d, w = 64, speed = 520) => { const off = n2(-((t * speed) % 260)), da = `stroke-dasharray="110 150" stroke-dashoffset="${off}"`;
  return `<path d="${d}" stroke="${INK526}" stroke-width="${w}" fill="none" stroke-linejoin="round"/><path d="${d}" stroke="#FFF6B0" stroke-width="${w * .7}" fill="none" ${da} opacity=".55"/><path d="${d}" stroke="#FFC21A" stroke-width="${w * .42}" fill="none" ${da}/>`; };
const bigLine = (t, y, w = 64, speed = 520, dir = 1) => flowLine(t, dir > 0 ? `M-120 ${y} H2040` : `M2040 ${y} H-120`, w, speed);
// the glowing dash the riders stand on (origin its middle top)
const dashRaft = (x, y, w) => `<g transform="translate(${n2(x)} ${n2(y)})"><rect x="${-w / 2 - 18}" y="-26" width="${w + 36}" height="52" rx="26" fill="#FFF6B0" opacity=".6"/><rect x="${-w / 2}" y="-16" width="${w}" height="32" rx="16" fill="#FFC21A" stroke="${INK526}" stroke-width="5"/></g>`;
function crew(t, x, y, h, o = {}) { const bob = 5 * Math.sin(t * 7);
  return stageCast("pip", x - h * .78, y + bob, h * .92, t, { noreact: true, shadow: false, poses: o.pp || [[0, "surprised"]], ...(o.po || {}) })
    + stageCast("momo", x, y - bob, h * .96, t, { noreact: true, shadow: false, poses: o.mp || [[0, "cheer"]], ...(o.mo || {}) })
    + stageCast("basil", x + h * .78, y + bob, h, t, { shadow: false, flip: true, poses: o.bp || [[0, "surprised"]], ...(o.bo || {}) }); }
const speedLines = (t, n = 16, c = "#C9D8EA") => [...Array(n)].map((_, i) => { const y = 120 + (i * 61) % 840, x = 2000 - ((t * (900 + 300 * hash(i, 3)) + 400 * hash(i, 7) * 6) % 2400); return `<path d="M${n2(x)} ${y} h${n2(140 + 160 * hash(i, 5))}" stroke="${c}" stroke-width="8" stroke-linecap="round" opacity=".7"/>`; }).join("");
// 26 MED: the trio tiny on a glowing flow dash riding a drawn line towards a junction where it splits into three paths (WHOOSH!); Momo: the
// path splits!
const SPLIT = ["M-120 800 H1020 C1200 800 1220 420 1420 420 H2040", "M-120 800 H2040", "M1020 800 C1200 800 1220 1040 1420 1040 H2040"];
function shotSplit(t, o = {}) { const base = gridPaper(960, 540, 1960, 1120) + speedLines(t, 10) + SPLIT.map((d) => flowLine(t, d, 62, 620)).join("") + `<circle cx="1020" cy="800" r="40" fill="${INK526}"/>`;
  if (o.bare) return base;
  return base + dashRaft(560, 766, 560) + crew(t, 560, 756, 280, { mp: [[0, "cheer"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "pointing"]] })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .1, 1300, 310, "WHOOSH!", { size: 64, d: 1.1, rot: -6 }) + chipA(t, MK("rsplit") - .1, 1660, 640, "THE PATH SPLITS", 38, P.sun) + say("r102", 640, 230, t, { maxW: 520 }); }
// the riders round a branch of the ladder (out of +, along the top rail, down through its bulb, back along the bottom rail to −)
const rider = (t, X, Y, Q, u, h = 50) => { const [x, y] = along526(Q, clamp(u)); return dashRaft(X(x), Y(y) - 4, h * 2.4) + crew(t, X(x), Y(y) - 12, h, {}); };
// 27 WIDE: the ladder big on squared paper: each branch lit and red-traced in turn (its own separate path, back to the battery); the riders
// on the first branch; SEPARATE PATH (label) after the pop
const D27 = { x: 880, y: 590, k: 1.12 };
function shotBranches(t, o = {}) { const X = (x) => D27.x + x * D27.k, Y = (y) => D27.y + y * D27.k, a = MK("reach") - .1, st = (i) => clamp((t - a - i * 1.0) / .9);
  const hl = [0, 1, 2].map((i) => st(i)), u = clamp((t - a) / 5.0);
  return gridPaper(960, 560, 1960, 1120, o.g || "#FFFDF6") + (o.ask ? askChip(t, o.ask[0], 880, 1010, o.ask[1], 40) : "") + TF(D27.x, D27.y, D27.k, ladderDiag526(t, { n: 3, lit: 1, hl, trace: hl, pm: 1 })) + rider(t, X, Y, LAD526(3, 0), u, 66)
    + chipA(t, MK("rback") - .1, 1660, 140, "BACK TO THE BATTERY", 36, "#fff", "#C2183A") + chipA(t, MK("kwsep") + 2.4, 1620, 1010, "SEPARATE PATH", 46, "#fff", "#1F9A4C"); }
// 28 WIDE: the whole ladder on a lilac ground: dashes along every path at once (ZIP!), every bulb lit: EVERY PATH
const D28 = { x: 860, y: 540, k: 1.0 };
function shotEvery(t, o = {}) { const f = clamp((t - MK("revery") + .2) / .3), g = o.g || ["#ECE4F8", "#FFFFFF", 281];
  return softGround(g[0], g[1], g[2]) + (o.ask ? askChip(t, o.ask[0], 960, 110, o.ask[1], 40) : "") + gridPaper(D28.x - 40, D28.y, 1200, 760) + TF(D28.x, D28.y, D28.k, ladderDiag526(t, { n: 3, flow: [1, f, f], lit: [1, f, f], speed: 200 }))
    + sfxWord(t, MK("revery"), 1640, 330, "ZIP!", { size: 64, d: .9, rot: 8 }) + chipA(t, MK("rcur") - .1, 1640, 820, "CURRENT FLOWS", 38, P.sun) + chipA(t, MK("revery") - .1, 860, 1000, "EVERY PATH", 46, "#fff", "#7A3FB8"); }
// 29 INSERT: one bulb on its own (left) beside three bulbs in parallel (right), all equally bright: SAME BRIGHTNESS
function shotSame(t) { const e = clamp((t - MK("rone") + .1) / .4);
  return softGround("#1E4A3A", "#2E6A54", 291) + gridPaper(440, 520, 640, 560) + gridPaper(1340, 520, 960, 560) + TF(430, 520, .6, ladderDiag526(t, { n: 1 })) + TF(1330, 520, .8, ladderDiag526(t, { n: 3 }))
    + chipA(t, LA("r105") - .2, 440, 880, "ONE BULB ON ITS OWN", 36, "#fff", "#2E6A54") + chipA(t, LA("r105") - .2, 1340, 880, "THREE IN PARALLEL", 36, "#fff", "#2E6A54")
    + (e > 0 ? OP(e, T(810, 560, "=", 120, P.sun, { x: `stroke="${INK526}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` })) : "") + chipA(t, MK("rown") - .1, 900, 140, "SAME BRIGHTNESS", 50, P.sun); }
// 30 TWO-SHOT: Basil and Pip big on the dash on their own branch, its glowing bulb beside them (the line turns down through the bulb symbol)
function shotOwn(t) { const d = "M-120 380 H1380 V1200";
  return gridPaper(960, 540, 1960, 1120, "#FFFDF6") + flowLine(t, d, 70, 520) + TF(1380, 720, 2.0, `<rect x="-72" y="-72" width="144" height="144" fill="#FFFDF6"/>` + bulbSym526(0, 0, { lit: 1 }))
    + dashRaft(600, 346, 760) + stageCast("pip", 380, 336, 300, t, { look: 2, shadow: false, noreact: true, poses: [[0, "cheer"]] })
    + stageCast("basil", 800, 340, 320, t, { flip: true, look: 2, shadow: false, poses: [[0, "pointing"], [LA("r106") - .15, "sit"], [LB("r106") + .1, "arms_crossed"]] })
    + chipA(t, MK("rglow") - .1, 640, 980, "OWN PATH, OWN GLOW", 42, P.sun) + say("r106", 620, 640, t, { maxW: 520 }); }
// 31 MED: the trio wave goodbye from the dash (2-3 swings); Pip: phew! time to go!
function shotWave(t, o = {}) { const w0 = LA("r107") + .3, base = softGround("#2A1E5A", "#3E2E7A", 311) + speedLines(t, 12, "#5A4E9A") + bigLine(t, 860, 70, 500, 1);
  if (o.bare) return base;
  return base + dashRaft(1000, 826, 620) + stageCast("pip", 720, 816, 320, t, { look: -2, shadow: false, poses: [[0, "sit"], [LB("r107") + .1, "cheer"]] })
    + stageCast("momo", 1010, 816, 330, t, { flip: true, look: -2, shadow: false, poses: [[0, "cheer"], ...waveOnce(w0)] })
    + stageCast("basil", 1290, 818, 350, t, { flip: true, look: -2, shadow: false, poses: [[0, "sit"], ...waveOnce(w0 + .3)] }) + say("r107", 960, 250, t, { maxW: 520 }); }
// back to size: the trio on the stage by the ladder board, its dashes now moving (Basil at the far side of the board: POP! then sits top middle,
// clear of every face and inside the frame)
function shotBackSize(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return bg("daystage") + rbBoard(t, { flow: 1 })
    + stageCast("pip", 170, 1040, 305, t, { poses: [[0, "cheer"]], look: 3, jump: [[a + .1, 12]], achieved: true })
    + stageCast("momo", 430, 1045, 325, t, { poses: [[0, "cheer"]], look: 3 }) + stageCast("basil", 1680, 1050, 340, t, { flip: true, poses: [[0, "surprised"]], look: -3 }); }
// a ladder diagram big on squared paper on its own ground (the questions before the shrink); o.d the diagram's options, o.chips
function shotLadder(t, o = {}) { const g = o.g || ["#E4EEF8", "#FFFFFF", 241];
  return softGround(g[0], g[1], g[2]) + gridPaper(820, 540, 1180, 760) + TF(860, 540, 1.0, ladderDiag526(t, { n: 3, lit: 1, pm: 1, ...ov(o.d || {}, t) })) + (o.chips ? o.chips(t) : ""); }
const rideCU = (prev, id, who, sub, label, o) => CU(prev, id, who, sub, label, { scene: "ride", away: 1, ...o });
/* v2 SOCRATIC: the ride worked out by the buddies: Basil's "in series again" tested by following the wire (r101a-r101g: a fork, a ladder:
   PARALLEL); on the ride, Basil's "all three bulbs on one branch" tested by counting (r102b-r103: SEPARATE PATH); Basil's "only the shortest
   path" tested by the dashes (r104-r104d); Pip's "dim, like series" tested against one bulb on its own (r105-r105d) */
const SH_RIDE = () => [
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["ladder-board", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the stage: a new circuit on a big board (one battery, three bulbs, each on its own branch); the trio; Heart: Look at this new board. How are these bulbs joined?", render: (t) => shotRideWide(t) + HUD(t) },
  CU("r101a", "r101b", "basil", "series-again-guess", "the new board's diagram in a round panel", { scene: "ride", side: "R", g0: "#3A2A1A", g1: "#5A4028", seed: 851, pic: ladPic(), pre: "arms_crossed", post: "arms_crossed", over: chipOver(LA("r101b") + 1.4, "IN SERIES AGAIN?", 44, "#fff", GREY, 1) }),
  { t0: gapCut("r101b", "r101c"), kind: "INS", subj: ["ladder-follow"], scene: "ride", label: "INSERT: the new circuit as a diagram on squared paper; Heart: Follow the wire from the battery. Is there only one way to go?",
    render: (t) => shotLadder(t, { chips: (t) => askChip(t, LA("r101c") + 1.6, 860, 1000, "ONLY ONE WAY TO GO?") }) + HUD(t) },
  CU("r101c", "r101d", "pip", "a-fork", "the diagram, the fork at the top ringed", { scene: "ride", g0: "#2A3A5A", g1: "#3A4E7A", seed: 853, pic: ladPic((t) => ({ hl: [clamp((t - LA("r101d") - 1.0) / .6), 0, 0] })), pre: "surprised", post: "thinking", over: chipOver(LA("r101d") + 1.0, "A FORK!", 50, P.sun) }),
  CU("r101d", "r101e", "momo", "like-a-ladder", "the diagram: a ladder, a bulb on each rung", { scene: "ride", side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 855, pic: ladPic(), pre: "surprised", post: "cheer", over: chipOver(LA("r101e") + 1.2, "LIKE A LADDER!", 46, P.sun, P.ink, 1) }),
  CU("r101e", "r101f", "basil", "branches", "the diagram, each branch lit in turn", { scene: "ride", g0: "#123A2C", g1: "#1E5A44", seed: 857, pic: ladPic((t) => { const a = LA("r101f") + 1.6; return { hl: [0, 1, 2].map((i) => clamp((t - a - i * .6) / .5)) }; }), pre: "thinking", post: "arms_crossed", over: chipOver(LA("r101f") + 2.2, "DIFFERENT BRANCHES", 42, "#fff", "#1F9A4C") }),
  { t0: gapCut("r101f", "r101g"), kind: "INS", subj: ["ladder-named"], scene: "ride", label: "INSERT: the ladder diagram on a lilac ground, its branches lit: PARALLEL (PARALLEL pops)",
    render: (t) => shotLadder(t, { g: ["#ECE4F8", "#FFFFFF", 243], d: { hl: [1, 1, 1] } }) + HUD(t) },
  { t0: kwCut("r101g", "r101", "kwpar"), kind: "WIDE", subj: ["ladder-board-shrink", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the trio by the board; Heart: Shrink down, everyone, and ride into the parallel circuit!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Spark Zap SHRINK in (the transition kit, ../transitions.js): the trio onto the battery symbol */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotSplit(t, { bare: 1 }), at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio onto the diagram's battery symbol` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "dash"], scene: "ride", label: "MEDIUM: the trio tiny on a glowing flow dash riding towards a junction where the line splits into three (WHOOSH!); Momo: Ooh! The path splits!", away: 1, render: (t) => shotSplit(t) + HUD(t) },
  { t0: gapCut("r102", "r102b"), kind: "WIDE", subj: ["ladder-riders"], scene: "ride", label: "WIDE: the ladder big on paper, the riders waiting by the battery; Heart: If we take one branch, how many bulbs do we pass on the way round?", away: 1,
    render: (t) => shotBranches(t, { ask: [LA("r102b") + 1.6, "HOW MANY BULBS ON ONE BRANCH?"] }) + HUD(t) },
  rideCU("r102b", "r102c", "basil", "all-three-guess", "the ladder, all three bulbs", { side: "R", g0: "#3A1E4A", g1: "#5A2E6A", seed: 859, pic: ladPic(), pre: "arms_crossed", post: "arms_crossed", over: chipOver(LA("r102c") + .6, "ALL THREE?", 46, "#fff", GREY, 1) }),
  { t0: gapCut("r102c", "r102d"), kind: "WIDE", subj: ["ladder-branches"], scene: "ride", label: "WIDE: the ladder diagram: each branch lit and red-traced in turn, out of the battery and back to it; the riders on the first branch; Heart: Look along each branch in turn. Count the bulbs.", away: 1,
    render: (t) => shotBranches(t) + HUD(t) },
  rideCU("r102d", "r102e", "pip", "one-bulb-each", "the first branch traced, one bulb on it", { g0: "#14304A", g1: "#22486A", seed: 861, pic: ladPic({ hl: [1, 0, 0], trace: [1, 0, 0] }), pre: "thinking", post: "cheer",
    over: (t, px, py, r) => chipS(t, LA("r102e") + 1.0, px, py - r - 50, "ONLY ONE BULB!", 46, P.sun) + chipS(t, MK("rback") - .1, px, py + r - 10, "BACK TO THE BATTERY", 38, "#fff", "#C2183A") }),
  rideCU("r102e", "r102f", "momo", "path-to-itself", "each branch traced, one bulb each", { side: "R", g0: "#1E3A2E", g1: "#2E5A44", seed: 863, pic: ladPic({ hl: [1, 1, 1], trace: [1, 1, 1] }), pre: "surprised", post: "cheer", over: chipOver(LA("r102f") + .8, "A PATH ALL TO ITSELF", 42, P.sun, P.ink, 1) }),
  { t0: gapCut("r102f", "r103"), kind: "WIDE", subj: ["ladder-separate"], scene: "ride", label: "WIDE: the ladder, every branch traced: BACK TO THE BATTERY, SEPARATE PATH (SEPARATE PATH pops)", away: 1, render: (t) => shotBranches(t, { g: "#FFF6E4" }) + HUD(t) },
  { t0: kwCut("r103", "r104", "kwsep"), kind: "WIDE", subj: ["ladder-every"], scene: "ride", label: "WIDE: the whole ladder: Heart: Now, which path will the electric current take? Then the flow dashes along every path at once (ZIP!), every bulb lit: CURRENT FLOWS, EVERY PATH", away: 1, render: (t) => shotEvery(t) + HUD(t) },
  rideCU("r104", "r104b", "basil", "shortest-guess", "the ladder, only the first branch flowing", { side: "R", g0: "#5A2A10", g1: "#7A3E1E", seed: 865, pic: ladPic({ flow: [1, 0, 0], lit: [1, 0, 0], hl: [1, 0, 0] }), pre: "thinking", post: "arms_crossed", over: chipOver(LA("r104b") + .8, "ONLY THE SHORTEST?", 42, "#fff", GREY, 1) }),
  rideCU("r104b", "r104c", "momo", "every-path", "the ladder, the dashes along every path", { g0: "#2A1E5A", g1: "#3E2E7A", seed: 867, pic: ladPic((t) => { const f = clamp((t - MK("revery") + .2) / .3); return { flow: [1, f, f], lit: [1, f, f], speed: 200 }; }), pre: "surprised", post: "cheer", over: chipOver("revery", "EVERY PATH AT ONCE!", 42, P.sun) }),
  rideCU("r104c", "r104d", "pip", "each-lights", "the ladder, every bulb lit", { side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 869, pic: ladPic({ flow: 1, lit: 1, speed: 200 }), pre: "surprised", post: "cheer", over: chipOver("rlights", "EACH BULB LIGHTS UP", 42, P.sun, P.ink, 1) }),
  { t0: gapCut("r104d", "r105"), kind: "WIDE", subj: ["ladder-three"], scene: "ride", label: "WIDE: the whole ladder lit, dashes on every path; Heart: Three bulbs again. How bright will each one be?", away: 1,
    render: (t) => shotEvery(t, { g: ["#FFF1DC", "#FFFFFF", 283], ask: [LA("r105") + 1.4, "HOW BRIGHT WILL EACH ONE BE?"] }) + HUD(t) },
  rideCU("r105", "r105b", "pip", "dim-guess", "three dim bulbs in series", { g0: "#3A2A1A", g1: "#5A4028", seed: 871, pic: serPic(3), pre: "thinking", post: "thinking", over: chipOver(LA("r105b") + 1.0, "DIM, LIKE SERIES?", 44, "#fff", GREY) }),
  { t0: gapCut("r105b", "r105c"), kind: "INS", subj: ["same-brightness"], scene: "ride", label: "INSERT: one bulb on its own beside three bulbs in parallel, all equally bright: SAME BRIGHTNESS", away: 1, render: (t) => shotSame(t) + HUD(t) },
  rideCU("r105c", "r105d", "momo", "they-match", "one bulb on its own beside three in parallel", { side: "R", g0: "#3A1E4A", g1: "#5A2E6A", seed: 873, pic: fullPic((t) => shotSame(t), 885, 520, 1.05), pbg: "#1E4A3A", pre: "surprised", post: "cheer", over: chipOver(LA("r105d") + .4, "THEY MATCH!", 50, P.sun, P.ink, 1) }),
  { t0: gapCut("r105d", "r106"), kind: "TWO", subj: ["basil", "pip", "branch"], scene: "ride", label: "TWO-SHOT: Basil and Pip on the dash on their own branch by its glowing bulb; Basil: Own path. Own glow. Noted.", away: 1, render: (t) => shotOwn(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "dash"], scene: "ride", label: "MEDIUM: the trio wave goodbye from the dash; Pip: Um... phew! Time to go!", away: 1, render: (t) => shotWave(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size on the stage */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [480, 420], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the stage` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "stage-back"], scene: "ride", label: "WIDE: back to size: the trio on the stage by the parallel circuit board", render: (t) => shotBackSize(t) + HUD(t) },
];
