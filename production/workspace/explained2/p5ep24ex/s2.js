// s2.js: P5 EP24 Explained: ZOOM IN! (a slow shaded drawing of a real battery and bulb, then the same parts as neat symbols, one stroke each
// (CIRCUIT SYMBOL pops); the trio by a tray of real parts: ZOOM IN! (the dive onto the parts and their symbols, MOVE 1); a real battery beside
// its symbol, red-traced: the long thin line +, the short thick line − (BATTERY pops); two batteries end to end beside two battery symbols
// joined long line to short line; a real bulb beside a circle with a cross, a clip wire beside a straight line; Pip: much faster to draw!; a
// real lever switch beside its symbol: closed, then open with a gap (CLICK!)) and THE RIDE (the Spark Zap shrink onto the battery symbol of a
// neat diagram (MOVE 2); the trio tiny on a glowing flow dash on a drawn line (WHOOSH!; Momo: like riding the train map!); the dash along a
// straight line and through the bulb symbol, which glows (GLOW!); round the square corners (ZIP! ZIP!), through the closed switch and back:
// ALL THE WAY ROUND; the whole diagram lit, dashes moving round (CLOSED CIRCUIT pops); Basil and Pip at a square corner; the trio wave; the
// Spark Zap POP! back to the stage). Flow dashes ONLY in a closed circuit. Camera moves: the two.
const TRS = "zap";    // the SHRINK / POP! transition style (../transitions.js): Spark Zap, the theme map's style for electricity (no tint)

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 INSERT: a warm paper ground: a slow, careful shaded drawing of a real battery and bulb (a pencil working), then the same parts as neat
// symbols, one quick stroke each: SLOW TO DRAW | QUICK TO DRAW; CIRCUIT SYMBOLS (label) (CIRCUIT SYMBOL pops)
const symIn = (t, t0, x, y, k, art) => t < t0 ? "" : TF(x, y, k * (1 + .12 * pulse(t, t0, .01, .3)), OP(clamp((t - t0) / .2), art));
function shotWhySym(t) { const t0 = SCN.zoom.t0, u = clamp((t - t0 - .2) / 3.6), s0 = MK("kwsym") - .2;
  return softGround("#F6EBD6", "#FFFFFF", 151) + gridPaper(560, 520, 860, 620) + gridPaper(1420, 520, 640, 620)
    + TF(560, 560, .95, shaded524(t, { u })) + symIn(t, s0, 1420, 400, 1.0, symBat2524({})) + symIn(t, s0 + .35, 1420, 660, 1.0, symBulb524({}))
    + chipA(t, MK("zages") - .1, 560, 900, "SLOW TO DRAW", 46, "#fff", "#6A5A35") + chipA(t, s0, 1420, 900, "QUICK TO DRAW", 46, "#fff", "#1F8A4C")
    + chipA(t, MK("kwsym") + 2.4, 1000, 1010, "CIRCUIT SYMBOLS", 48, P.sun); }
// 16 WIDE: the stage: a low table at the right with a tray of real parts on it; the trio at the left; ZOOM IN!
const TRAY = { x: 1290, y: 790, k: .78 };
function shotTrayWide(t, o = {}) { let s = bg("daystage") + `<rect x="${TRAY.x - 440}" y="${TRAY.y + 110}" width="880" height="34" rx="12" fill="#A9703C" stroke="#7E4F27" stroke-width="6"/><path d="M${TRAY.x - 380} ${TRAY.y + 144} V1060 M${TRAY.x + 380} ${TRAY.y + 144} V1060" stroke="#7E4F27" stroke-width="22" stroke-linecap="round"/>`
    + TF(TRAY.x, TRAY.y, TRAY.k, tray524(t, {}));
  if (o.bare) return s;
  return s + stageCast("pip", 170, 1040, 300, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("momo", 430, 1045, 315, t, { poses: [[0, "surprised"]], look: 3 })
    + stageCast("basil", 700, 1050, 330, t, { poses: [[0, "thinking"]], look: 3 }); }
// 17 INSERT: a real battery beside its symbol on a cream ground, red-traced: LONG LINE = +, SHORT LINE = −; BATTERY (label) (BATTERY pops)
const BS = { x: 1330, y: 560, k: 1.7 };
function shotBattery(t, o = {}) { const tl = clamp((t - MK("zlong") + .1) / .5), ts = clamp((t - MK("zshort") + .1) / .5);
  let s = softGround("#FFF4E0", "#FFFFFF", 171) + gridPaper(BS.x, BS.y, 700, 560) + TF(520, 560, 1.7, battery524()) + TF(BS.x, BS.y, BS.k, symBat524({ pm: 1 }));
  if (o.bare) return s;
  const lx = BS.x + 18 * BS.k, sx = BS.x - 18 * BS.k;
  return s + LAB(redTrace(`M${n2(lx + 22)} ${n2(BS.y - 68 * BS.k - 14)} V${n2(BS.y + 68 * BS.k + 14)}`, tl, 8)) + LAB(redTrace(`M${n2(sx - 30)} ${n2(BS.y - 34 * BS.k - 14)} V${n2(BS.y + 34 * BS.k + 14)}`, ts, 8))
    + chipA(t, MK("zlong") - .1, 1500, 390, "LONG LINE", 44, "#fff", "#C2183A") + chipA(t, MK("zshort") - .1, 1090, 800, "SHORT LINE", 44, "#fff", "#2F6FD6")
    + chipA(t, MK("zpos") - .1, 1560, 860, "+ POSITIVE TERMINAL", 40, P.sun) + chipA(t, MK("kwbat") + 2.4, 520, 820, "BATTERY", 52, "#fff", "#C2410C"); }
// 18 INSERT: two real batteries end to end (+ to −) beside two battery symbols joined long line to short line, red-traced: TWO BATTERIES
function shotTwoBat(t) { const tj = clamp((t - MK("zjoin") + .1) / .5);
  return softGround("#1E5A46", "#2E7A5E", 181) + gridPaper(1350, 560, 760, 520) + TF(330, 560, 1.25, battery524()) + TF(617, 560, 1.25, battery524())
    + TF(1350, 560, 1.5, symBat2524({ pm: 1 })) + LAB(redTrace(`M${n2(1350 - 70)} 610 H${n2(1350 + 70)}`, tj, 8))
    + chipA(t, LA("z104") - .2, 470, 800, "TWO BATTERIES", 46, "#fff", "#2E7A28") + chipA(t, MK("zlong2") - .1, 1350, 820, "LONG LINE TO SHORT LINE", 40, P.sun); }
// 19 INSERT: a real bulb beside a circle with a cross; a clip wire beside a straight line; red-traced: BULB · WIRE
function shotBulbWire(t) { const tc = clamp((t - MK("zcircle") + .1) / .6), tw_ = clamp((t - MK("zstraight") + .1) / .5);
  return softGround("#F1EAFA", "#FFFFFF", 191) + gridPaper(1300, 600, 640, 820) + TF(500, 640, 1.35, bulb524(t, {})) + TF(1300, 400, 1.4, symBulb524({}))
    + wire524("M300 900 C420 840 560 960 700 880", [300, 900], 200, [700, 880], -20, "#E8304A") + TF(1300, 880, 1.4, symWire524({}))
    + LAB(redTrace(ringTrace(1300, 400, 104), tc, 8)) + LAB(redTrace(`M1062 916 H1538`, tw_, 8))
    + chipA(t, MK("zbulb") - .1, 500, 180, "BULB", 52, "#fff", "#8A5A1E") + chipA(t, MK("zwire") - .1, 500, 1000, "WIRE", 50, "#fff", "#5A5470")
    + chipA(t, MK("zcross") - .1, 1300, 560, "A CIRCLE WITH A CROSS", 38, P.sun) + chipA(t, MK("zstraight") - .1, 1300, 990, "A STRAIGHT LINE", 38, P.sun); }
// 20 CLOSE-UP: Pip big at the left (much faster to draw!), the symbols on a cream panel at the right (a deep teal ground)
function shotPipFast(t) { return softGround("#0F4A5A", "#1E6A7A", 201) + roundPanel(1340, 660, 300, `<rect x="1040" y="360" width="600" height="600" fill="#FFFDF6"/>` + TF(1340, 520, .8, symBat2524({})) + TF(1340, 680, .8, symBulb524({})) + TF(1340, 830, .8, symSwitch524(1)), "#FFFDF6", "pf524")
    + stageCast("pip", 560, 1420, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("z106") - .15, "sit"], [LB("z106") + .1, "cheer"]] }) + say("z106", 1000, 190, t, { maxW: 560 }); }
// 21 INSERT: a real lever switch beside its symbol: closed (the hinged line down across), then lifted with a visible gap (CLICK!): CLOSED
// SWITCH, then OPEN SWITCH; the gap ringed in red
const SWS = { x: 1320, y: 560, k: 1.6 };
function shotSwitch(t) { const o = clamp((t - MK("zopen") + .1) / .25), tg = clamp((t - MK("zgap") + .1) / .5);
  return softGround("#FFEEE2", "#FFFFFF", 211) + gridPaper(SWS.x, SWS.y, 720, 460) + TF(540, 720, 1.5, switch524(t, { open: o })) + TF(SWS.x, SWS.y, SWS.k, symSwitch524(o))
    + LAB(redTrace(ringTrace(SWS.x + 30 * SWS.k, SWS.y - 26, 72), tg, 8))
    + (o < .5 ? chipA(t, MK("zclosed") - .1, SWS.x, 870, "CLOSED SWITCH", 48, "#fff", "#1F8A4C") : chipA(t, MK("zopen") - .1, SWS.x, 870, "OPEN SWITCH", 48, "#fff", "#C2410C"))
    + (o > 0 ? sfxWord(t, MK("zopen") - .05, 640, 300, "CLICK!", { size: 70, d: 1.0, rot: -8 }) : "") + (tg > 0 ? chipA(t, MK("zgap") - .1, SWS.x - 80, 290, "A GAP", 46, P.sun) : ""); }
const SH_ZOOM = () => [
  /* 15 INSERT (the zoom opens on its full-frame insert): the slow shaded drawing, then the quick symbols (CIRCUIT SYMBOL pops) */
  { t0: SCN.zoom.t0, kind: "INS", subj: ["shaded-vs-symbols"], scene: "zoom", label: "INSERT: a slow, shaded pencil drawing of a real battery and bulb, then the same parts as neat symbols in one stroke each: SLOW TO DRAW, QUICK TO DRAW, CIRCUIT SYMBOLS (CIRCUIT SYMBOL pops)", render: (t) => shotWhySym(t) + HUD(t) },
  /* 16 WIDE: the trio by a tray of real parts; Heart: Each part has its own symbol. ZOOM IN! */
  { t0: kwCut("z101", "z102", "kwsym"), kind: "WIDE", subj: ["pip", "momo", "basil", "tray"], scene: "zoom", label: "WIDE: the trio by a tray of real parts (a battery, a bulb, a clip wire, a lever switch); Heart: Each part has its own symbol. ZOOM IN!", render: (t) => shotTrayWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the parts and their symbols */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["tray-parts"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the tray's parts and their symbols",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7);
      return zoomThrough(u, TRAY.x - 290 * TRAY.k, TRAY.y, shotTrayWide(t, { bare: 1 }), shotBattery(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["battery-symbol"], scene: "zoom", label: "INSERT: a real battery beside its symbol, red-traced: the long thin line (+, the positive terminal), the short thick line (−); BATTERY (BATTERY pops)", render: (t) => shotBattery(t) + HUD(t) },
  { t0: kwCut("z103", "z104", "kwbat"), kind: "INS", subj: ["two-batteries"], scene: "zoom", label: "INSERT: two batteries end to end (+ to −) beside two battery symbols joined long line to short line, red-traced: TWO BATTERIES, LONG LINE TO SHORT LINE", render: (t) => shotTwoBat(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["bulb-wire"], scene: "zoom", label: "INSERT: a real bulb beside a circle with a cross, a clip wire beside a straight line, red-traced: BULB, WIRE", render: (t) => shotBulbWire(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "CU", subj: ["pip", "symbols"], scene: "zoom", label: "CLOSE-UP: Pip: Um... that's much faster to draw! (the symbols in a round panel beside him)", render: (t) => shotPipFast(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["switch-symbol"], scene: "zoom", label: "INSERT: a real lever switch beside its symbol: closed (the line joins up), then open with a visible gap (CLICK!): CLOSED SWITCH, OPEN SWITCH, A GAP", render: (t) => shotSwitch(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 22 WIDE: the stage: a neat circuit diagram on a big board on a stand at the right (two batteries, a bulb, a CLOSED switch); the trio at the left
const RB24 = { x: 1240, y: 500, k: .72 };
const rbBoard = (t, o = {}) => `<path d="M${RB24.x - 220} ${RB24.y + 300} L${RB24.x - 280} 1060 M${RB24.x + 220} ${RB24.y + 300} L${RB24.x + 280} 1060" stroke="#7E4F27" stroke-width="20" stroke-linecap="round"/>`
  + TF(RB24.x, RB24.y, RB24.k, gridPaper(0, 0, 1060, 760) + diagram524(t, { open: 0, flow: o.flow || 0, lit: o.lit || 0 }));
function shotRideWide(t) { return bg("daystage") + rbBoard(t)
  /* drawn nearest the shrink point first (Basil, Momo, Pip): the kit sends them in that order, so no one flies over a face still standing */
    + stageCast("basil", 700, 1050, 340, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 430, 1045, 325, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 170, 1040, 305, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => [RB24.x - 60 * RB24.k, RB24.y - DG524.H * RB24.k];   // the battery symbol
// a drawn line, close: a thick ink line across the frame at y, the flow dashes running along it (speed px/s; dir 1 = to the right)
const bigLine = (t, y, w = 64, speed = 520, dir = 1) => { const off = n2(-dir * ((t * speed) % 260)), da = `stroke-dasharray="110 150" stroke-dashoffset="${off}"`;
  return `<path d="M-120 ${y} H2040" stroke="${INK524}" stroke-width="${w}" stroke-linecap="butt"/><path d="M-120 ${y} H2040" stroke="#FFF6B0" stroke-width="${w * .7}" ${da} opacity=".55"/><path d="M-120 ${y} H2040" stroke="#FFC21A" stroke-width="${w * .42}" ${da}/>`; };
// the glowing dash the riders stand on (origin its middle top)
const dashRaft = (x, y, w) => `<g transform="translate(${n2(x)} ${n2(y)})"><rect x="${-w / 2 - 18}" y="-26" width="${w + 36}" height="52" rx="26" fill="#FFF6B0" opacity=".6"/><rect x="${-w / 2}" y="-16" width="${w}" height="32" rx="16" fill="#FFC21A" stroke="${INK524}" stroke-width="5"/></g>`;
function crew(t, x, y, h, o = {}) { const bob = 5 * Math.sin(t * 7);
  return stageCast("pip", x - h * .78, y + bob, h * .92, t, { noreact: true, shadow: false, poses: o.pp || [[0, "surprised"]], ...(o.po || {}) })
    + stageCast("momo", x, y - bob, h * .96, t, { noreact: true, shadow: false, poses: o.mp || [[0, "cheer"]], ...(o.mo || {}) })
    + stageCast("basil", x + h * .78, y + bob, h, t, { shadow: false, flip: true, poses: o.bp || [[0, "surprised"]], ...(o.bo || {}) }); }
const speedLines = (t, n = 16, c = "#C9D8EA") => [...Array(n)].map((_, i) => { const y = 120 + (i * 61) % 840, x = 2000 - ((t * (900 + 300 * hash(i, 3)) + 400 * hash(i, 7) * 6) % 2400); return `<path d="M${n2(x)} ${y} h${n2(140 + 160 * hash(i, 5))}" stroke="${c}" stroke-width="8" stroke-linecap="round" opacity=".7"/>`; }).join("");
// 23 MED: the trio tiny on a glowing flow dash riding a drawn line (paper grid behind, speed lines; WHOOSH!); Momo: like riding the train map!
function shotRush(t, o = {}) { const base = gridPaper(960, 540, 1960, 1120) + speedLines(t) + bigLine(t, 860, 70, 700, -1); if (o.bare) return base;
  return base + dashRaft(960, 826, 560) + crew(t, 960, 816, 290, { mp: [[0, "cheer"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "cheer"]] })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .1, 1360, 330, "WHOOSH!", { size: 64, d: 1.1, rot: -6 }) + say("r102", 900, 200, t, { maxW: 560 }); }
// the riders' path round the diagram (LOOP524: out of +, along the top, down through the bulb, along the bottom through the switch, up and
// back to −); a rider = a tiny dash with the trio on it
const loopAt = (u) => along524(LOOP524, ((u % 1) + 1) % 1);
const rider = (t, X, Y, u, h = 54) => { const [x, y] = loopAt(u); return dashRaft(X(x), Y(y) - 4, h * 2.4) + crew(t, X(x), Y(y) - 12, h, {}); };
// 24 WIDE: the diagram big on paper: the flow dashes run out of the battery, along the top line and through the bulb symbol, which glows
// (GLOW!); the riders on their dash; ELECTRICITY FLOWS
const D24 = { x: 640, y: 640, k: 1.45 };
function shotFlowBulb(t) { const X = (x) => D24.x + x * D24.k, Y = (y) => D24.y + y * D24.k, a = LA("r103") - .3, u = .02 + .30 * clamp((t - a) / (LB("r103") - a + .2)), lit = clamp((t - MK("rbulb") + .2) / .4);
  return gridPaper(960, 540, 1960, 1120, "#FFFDF6") + TF(D24.x, D24.y, D24.k, diagram524(t, { open: 0, flow: 1, lit, speed: 200 })) + rider(t, X, Y, u)
    + chipA(t, MK("rflow") - .1, 640, 640, "ELECTRICITY FLOWS", 50, P.sun) + sfxWord(t, MK("rbulb") + .1, 1560, 420, "GLOW!", { size: 70, d: 1.2, rot: 8 }); }
// 25 WIDE: the whole diagram (a lilac paper): the riders turn the square corners (ZIP! ZIP!), cross the closed switch and come back to the
// battery: ALL THE WAY ROUND (a loop arrow)
const D25 = { x: 900, y: 560, k: 1.0 };
function shotCorners(t) { const X = (x) => D25.x + x * D25.k, Y = (y) => D25.y + y * D25.k, a = LA("r104") - .2, u = .32 + .66 * clamp((t - a) / (LB("r104") - a + .2));
  const arrow = `<path d="M${X(-300)} ${Y(-150)} A260 120 0 1 1 ${X(-300)} ${Y(150)}" fill="none" stroke="#7A3FB8" stroke-width="12" stroke-dasharray="1 0"/><path d="M${X(-300) - 24} ${Y(150) - 22} L${X(-300)} ${Y(150)} L${X(-300) + 4} ${Y(150) - 34}" fill="none" stroke="#7A3FB8" stroke-width="12" stroke-linecap="round"/>`;
  return softGround("#ECE4F8", "#FFFFFF", 251) + gridPaper(D25.x, D25.y, 1120, 820) + TF(D25.x, D25.y, D25.k, diagram524(t, { open: 0, flow: 1, lit: 1, speed: 200 })) + rider(t, X, Y, u, 46)
    + sfxWord(t, MK("rcorner") - .1, X(560), Y(330), "ZIP!", { size: 60, d: .9, rot: 8 }) + sfxWord(t, MK("rsw") + .4, X(-560), Y(330), "ZIP!", { size: 60, d: .9, rot: -8 })
    + (t >= MK("rback") - .1 ? OP(clamp((t - MK("rback") + .1) / .3), arrow) : "") + chipA(t, MK("rback") - .1, 1640, 900, "ALL THE WAY ROUND", 40, "#fff", "#7A3FB8"); }
// 26 INSERT: the whole diagram lit on a deep navy ground, dashes moving round: NO GAPS; CLOSED CIRCUIT (CLOSED CIRCUIT pops)
const D26 = { x: 900, y: 500, k: .82 };
function shotLoopLit(t) { return softGround("#1A2350", "#2A3570", 261) + gridPaper(D26.x, D26.y, 900, 640) + TF(D26.x, D26.y, D26.k, diagram524(t, { open: 0, flow: 1, lit: 1, speed: 200 }))
    + chipA(t, MK("rgaps") - .1, 1640, 600, "NO GAPS", 50, P.sun) + chipA(t, MK("kwclosed") + 2.4, D26.x, 950, "CLOSED CIRCUIT", 52, "#fff", "#1F8A4C"); }
// 27 TWO-SHOT: Basil and Pip big on the dash at a square corner of the drawn line (Basil traces the loop with a claw)
function shotCorner(t) { const off = n2((t * 520) % 260), da = `stroke-dasharray="110 150" stroke-dashoffset="${off}"`, d = "M-120 880 H1480 V-120";
  return gridPaper(960, 540, 1960, 1120, "#FFFDF6") + `<path d="${d}" stroke="${INK524}" stroke-width="70" fill="none" stroke-linejoin="miter"/><path d="${d}" stroke="#FFF6B0" stroke-width="50" fill="none" ${da} opacity=".55"/><path d="${d}" stroke="#FFC21A" stroke-width="30" fill="none" ${da}/>`
    + dashRaft(820, 846, 760) + stageCast("pip", 560, 836, 430, t, { look: 2, shadow: false, noreact: true, poses: [[0, "surprised"]] })
    + stageCast("basil", 1010, 840, 460, t, { flip: true, look: 2, shadow: false, poses: [[0, "pointing"], [LA("r106") - .15, "sit"], [LB("r106") + .1, "arms_crossed"]] })
    + chipA(t, MK("rloop") - .1, 1720, 960, "ONE LOOP", 46, P.sun) + say("r106", 760, 200, t, { maxW: 520 }); }
// 28 MED: the trio wave goodbye from the dash (2-3 swings); Pip: phew! time to go!
function shotWave(t, o = {}) { const w0 = LA("r107") + .3, base = softGround("#2A1E5A", "#3E2E7A", 281) + speedLines(t, 12, "#5A4E9A") + bigLine(t, 860, 70, 500, 1);
  if (o.bare) return base;
  return base + dashRaft(1000, 826, 620) + stageCast("pip", 720, 816, 320, t, { look: -2, shadow: false, poses: [[0, "sit"], [LB("r107") + .1, "cheer"]] })
    + stageCast("momo", 1010, 816, 330, t, { flip: true, look: -2, shadow: false, poses: [[0, "cheer"], ...waveOnce(w0)] })
    + stageCast("basil", 1290, 818, 350, t, { flip: true, look: -2, shadow: false, poses: [[0, "sit"], ...waveOnce(w0 + .3)] }) + say("r107", 960, 250, t, { maxW: 520 }); }
// back to size: the trio on the stage by the diagram board
function shotBackSize(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return bg("daystage") + rbBoard(t, { flow: 1, lit: 1 })
    + stageCast("pip", 170, 1040, 305, t, { poses: [[0, "cheer"]], look: 3, jump: [[a + .1, 12]], achieved: true })
    + stageCast("momo", 430, 1045, 325, t, { poses: [[0, "cheer"]], look: 3 }) + stageCast("basil", 700, 1050, 340, t, { poses: [[0, "surprised"]], look: 3 }); }
const SH_RIDE = () => [
  /* 22 WIDE (the ride opens on its wide): the neat diagram on the board; the trio */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["diagram-board", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the stage: a neat circuit diagram on a big board (two batteries, a bulb, a closed switch); the trio; Heart: Shrink down, everyone, and ride along the diagram's lines!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Spark Zap SHRINK in (the transition kit, ../transitions.js): the trio onto the battery symbol */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotRush(t, { bare: 1 }), at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio onto the diagram's battery symbol` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "dash"], scene: "ride", label: "MEDIUM: the trio tiny on a glowing flow dash on a drawn line (WHOOSH!); Momo: Ooh! It's like riding the train map!", away: 1, render: (t) => shotRush(t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["diagram-bulb"], scene: "ride", label: "WIDE: the flow dashes out of the battery, along a straight line and through the bulb symbol, which glows (GLOW!): ELECTRICITY FLOWS", away: 1, render: (t) => shotFlowBulb(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "WIDE", subj: ["diagram-corners"], scene: "ride", label: "WIDE: the riders turn two square corners (ZIP! ZIP!), cross the closed switch and return to the battery: ALL THE WAY ROUND", away: 1, render: (t) => shotCorners(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "INS", subj: ["diagram-lit"], scene: "ride", label: "INSERT: the whole diagram lit, dashes moving round: NO GAPS; CLOSED CIRCUIT (CLOSED CIRCUIT pops)", away: 1, render: (t) => shotLoopLit(t) + HUD(t) },
  { t0: kwCut("r105", "r106", "kwclosed"), kind: "TWO", subj: ["basil", "pip", "corner"], scene: "ride", label: "TWO-SHOT: Basil and Pip on the dash at a square corner; Basil: Every line, one loop. Noted.", away: 1, render: (t) => shotCorner(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "dash"], scene: "ride", label: "MEDIUM: the trio wave goodbye from the dash; Pip: Um... phew! Time to go!", away: 1, render: (t) => shotWave(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size on the stage */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [960, 600], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the stage` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "stage-back"], scene: "ride", label: "WIDE: back to size: the trio on the stage by the diagram board", render: (t) => shotBackSize(t) + HUD(t) },
];
