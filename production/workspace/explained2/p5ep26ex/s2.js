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
function shotSerBench(t) { const tr = clamp((t - MK("zsingle") + .1) / 1.4);
  return softGround("#FFF1DC", "#FFFFFF", 151) + TF(900, 560, 1.18, seriesBoard526(t, { n: 2, trace: tr }))
    + chipA(t, MK("zafter") - .1, 900, 150, "ONE AFTER ANOTHER", 46, "#fff", "#C2410C") + chipA(t, MK("zsingle") - .1, 1560, 960, "A SINGLE PATH", 44, P.sun)
    + chipA(t, MK("kwser") + 2.4, 400, 960, "SERIES", 54, "#fff", "#1F5FA8"); }
// 16 INSERT: the same circuit as a neat diagram on squared paper (a pale blue ground): the flow dashes round its one loop; ELECTRICITY FLOWS,
// ONLY ONE PATH (the loop red-traced on "path")
function shotSerDiag(t) { const tr = clamp((t - MK("zpath") + .1) / 1.2);
  return softGround("#E4EEF8", "#FFFFFF", 161) + gridPaper(820, 560, 1120, 760) + TF(820, 560, 1.05, seriesDiag526(t, { n: 2, flow: 1, trace: tr, pm: 1 }))
    + chipA(t, MK("zflow") - .1, 1620, 300, "ELECTRICITY FLOWS", 40, P.sun) + chipA(t, MK("zonly") - .1, 1620, 820, "ONLY ONE PATH", 44, "#fff", "#C2183A"); }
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
const SH_ZOOM = () => [
  /* 15 INSERT (the zoom opens on its full-frame insert): the bench circuit, two bulbs in series (SERIES pops) */
  { t0: SCN.zoom.t0, kind: "INS", subj: ["series-bench"], scene: "zoom", label: "INSERT: the class's bench circuit: two bulbs in series, one after another, both dim; the one loop red-traced: ONE AFTER ANOTHER, A SINGLE PATH, SERIES (SERIES pops)", render: (t) => shotSerBench(t) + HUD(t) },
  /* 16 INSERT: the same as a neat diagram, the flow dashes round its one loop */
  { t0: kwCut("z101", "z102", "kwser"), kind: "INS", subj: ["series-diagram"], scene: "zoom", label: "INSERT: the same circuit as a neat diagram, the flow dashes round its one loop, red-traced: ELECTRICITY FLOWS, ONLY ONE PATH", render: (t) => shotSerDiag(t) + HUD(t) },
  /* 17 WIDE: the trio by the bench; Heart: Let's add bulbs, one at a time. ZOOM IN! */
  { t0: gapCut("z102", "z103"), kind: "WIDE", subj: ["pip", "momo", "basil", "bench"], scene: "zoom", label: "WIDE: the trio by a low bench: a one-bulb circuit on it, a blank brightness graph on a stand; Heart: Let's add bulbs, one at a time. ZOOM IN!", render: (t) => shotBenchWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the bulb and the graph */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["bench-bulbs"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the bench's bulb and the graph",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7);
      return zoomThrough(u, BENCH.x - 30, BENCH.y - 150, shotBenchWide(t, { bare: 1 }), shotStep(MK("move") + .7, 1)) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["one-bulb"], scene: "zoom", label: "INSERT: one bulb, bright (GLOW!), beside the graph's first point: brightness score 9", render: (t) => shotStep(t, 1) + sfxWord(t, MK("move") + 1.0, 560, 200, "GLOW!", { size: 66, d: 1.1, rot: -8 }) + stepChip(t, "z9", "SCORE 9") + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["two-bulbs"], scene: "zoom", label: "INSERT: two bulbs in series, both dimmer, beside the graph's second point: 4 each", render: (t) => shotStep(t, 2, { mark: "z4" }) + stepChip(t, "z4", "4 EACH") + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["three-bulbs"], scene: "zoom", label: "INSERT: three bulbs in series, all equally dim, beside the graph's third point: about 2 each", render: (t) => shotStep(t, 3, { mark: "z2" }) + stepChip(t, "z2", "ABOUT 2 EACH") + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "CU", subj: ["pip", "dim-bulbs"], scene: "zoom", label: "CLOSE-UP: Pip: Um... they're all getting dimmer! (three dim bulbs in a round panel beside him)", render: (t) => shotPipDim(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "INS", subj: ["series-graph"], scene: "zoom", label: "INSERT: the series graph, the falling line red-traced: MORE BULBS, EACH BULB DIMMER", render: (t) => shotFall(t) + HUD(t) },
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
function shotBranches(t) { const X = (x) => D27.x + x * D27.k, Y = (y) => D27.y + y * D27.k, a = MK("reach") - .1, st = (i) => clamp((t - a - i * 1.0) / .9);
  const hl = [0, 1, 2].map((i) => st(i)), u = clamp((t - LA("r103") + .2) / (LB("r103") - LA("r103") + .6));
  return gridPaper(960, 560, 1960, 1120, "#FFFDF6") + TF(D27.x, D27.y, D27.k, ladderDiag526(t, { n: 3, lit: 1, hl, trace: hl, pm: 1 })) + rider(t, X, Y, LAD526(3, 0), u, 66)
    + chipA(t, MK("rback") - .1, 1660, 140, "BACK TO THE BATTERY", 36, "#fff", "#C2183A") + chipA(t, MK("kwsep") + 2.4, 1620, 1010, "SEPARATE PATH", 46, "#fff", "#1F9A4C"); }
// 28 WIDE: the whole ladder on a lilac ground: dashes along every path at once (ZIP!), every bulb lit: EVERY PATH
const D28 = { x: 860, y: 540, k: 1.0 };
function shotEvery(t) { const f = clamp((t - MK("revery") + .2) / .3);
  return softGround("#ECE4F8", "#FFFFFF", 281) + gridPaper(D28.x - 40, D28.y, 1200, 760) + TF(D28.x, D28.y, D28.k, ladderDiag526(t, { n: 3, flow: [1, f, f], lit: [1, f, f], speed: 200 }))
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
const SH_RIDE = () => [
  /* 25 WIDE (the ride opens on its wide): the ladder diagram on the board; the trio (PARALLEL pops) */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["ladder-board", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the stage: a parallel circuit diagram on a big board (one battery, three bulbs, each on its own branch); the trio; Heart: Shrink down, everyone, and ride into a parallel circuit! (PARALLEL pops)", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Spark Zap SHRINK in (the transition kit, ../transitions.js): the trio onto the battery symbol */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotSplit(t, { bare: 1 }), at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio onto the diagram's battery symbol` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "dash"], scene: "ride", label: "MEDIUM: the trio tiny on a glowing flow dash riding towards a junction where the line splits into three (WHOOSH!); Momo: Ooh! The path splits!", away: 1, render: (t) => shotSplit(t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["ladder-branches"], scene: "ride", label: "WIDE: the ladder diagram: each branch lit and red-traced in turn, out of the battery and back to it; the riders on the first branch: BACK TO THE BATTERY, SEPARATE PATH (SEPARATE PATH pops)", away: 1, render: (t) => shotBranches(t) + HUD(t) },
  { t0: kwCut("r103", "r104", "kwsep"), kind: "WIDE", subj: ["ladder-every"], scene: "ride", label: "WIDE: the flow dashes along every path at once (ZIP!), every bulb lit: CURRENT FLOWS, EVERY PATH", away: 1, render: (t) => shotEvery(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "INS", subj: ["same-brightness"], scene: "ride", label: "INSERT: one bulb on its own beside three bulbs in parallel, all equally bright: SAME BRIGHTNESS", away: 1, render: (t) => shotSame(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "TWO", subj: ["basil", "pip", "branch"], scene: "ride", label: "TWO-SHOT: Basil and Pip on the dash on their own branch by its glowing bulb; Basil: Own path. Own glow. Noted.", away: 1, render: (t) => shotOwn(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "dash"], scene: "ride", label: "MEDIUM: the trio wave goodbye from the dash; Pip: Um... phew! Time to go!", away: 1, render: (t) => shotWave(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size on the stage */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [480, 420], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the stage` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "stage-back"], scene: "ride", label: "WIDE: back to size: the trio on the stage by the parallel circuit board", render: (t) => shotBackSize(t) + HUD(t) },
];
