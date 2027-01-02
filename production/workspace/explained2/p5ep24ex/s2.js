// s2.js: P5 EP24 Explained (v2 SOCRATIC, 22 Dec 2026: every part asked before it is shown; see SCRIPT_v2_socratic.md): ZOOM IN! (a slow shaded drawing of a real battery and bulb, then the same parts as neat symbols, one stroke each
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
function shotWhySym(t) { const u = .62, s0 = LA("z125") + 1.2;   // v2: the shaded drawing still unfinished; the symbols in as Heart says the scientists had the idea
  return softGround("#F6EBD6", "#FFFFFF", 151) + gridPaper(560, 520, 860, 620) + gridPaper(1420, 520, 640, 620)
    + TF(560, 560, .95, shaded524(t, { u })) + symIn(t, s0, 1420, 400, 1.0, symBat2524({})) + symIn(t, s0 + .35, 1420, 660, 1.0, symBulb524({}))
    + chipA(t, MK("zages") - .1, 560, 900, "SLOW TO DRAW", 46, "#fff", "#6A5A35") + chipA(t, s0, 1420, 900, "QUICK TO DRAW", 46, "#fff", "#1F8A4C")
    + chipA(t, MK("kwsym") - .1, 1000, 1010, "CIRCUIT SYMBOLS", 48, P.sun); }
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
function shotTwoBat(t) { const tj = clamp((t - LA("z122c") - 1.0) / .5), sy = clamp((t - LA("z122c") - .3) / .3);   // v2: the symbols only once Heart asks to look where they join
  return softGround("#1E5A46", "#2E7A5E", 181) + gridPaper(1350, 560, 760, 520) + TF(330, 560, 1.25, battery524()) + TF(617, 560, 1.25, battery524())
    + (sy > 0 ? OP(sy, TF(1350, 560, 1.5, symBat2524({ pm: 1 }))) : TF(1350, 560, 1, T(0, 40, "?", 130, "#9AD8BC"))) + LAB(redTrace(`M${n2(1350 - 70)} 610 H${n2(1350 + 70)}`, tj, 8))
    + chipA(t, LA("z120c") + .2, 470, 800, "TWO BATTERIES", 46, "#fff", "#2E7A28") + chipA(t, LA("z122c") + 1.0, 1350, 820, "LONG LINE TO SHORT LINE", 40, P.sun); }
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
/* ---- v2 SOCRATIC (22 Dec 2026): the zoom's pictures and inserts for the v2 lines (z120-z144) ---- */
// the slow shaded drawing alone (it never gets finished while they watch), on the same warm paper as shotWhySym
function shotShading(t, o = {}) { const a = LA(o.from || "z122") - .2, u = .12 + .5 * clamp((t - a) / 9);
  return softGround("#F3E4C8", "#FFFFFF", 153) + gridPaper(820, 540, 1100, 760) + TF(820, 580, 1.2, shaded524(t, { u }))
    + chipS(t, a + .2, 820, 980, "STILL DRAWING...", 44, "#fff", "#6A5A35") + sfxWord(t, a + .6, 1500, 300, "SCRITCH...", { size: 48, d: 1.6, rot: 6 }); }
// "if they all looked the same": a loop with four identical grey boxes where the parts should be; which one is the bulb?
function sameSym(t) { const box = (x, y) => `<rect x="${x - 60}" y="${y - 60}" width="120" height="120" rx="10" fill="#D8D4E4" stroke="${INK524}" stroke-width="${SW524}"/>`;
  return ln524("M-420 -250 H420 V250 H-420Z") + box(-140, -250) + box(140, -250) + box(420, 0) + box(0, 250)
    + [[-140, -250], [140, -250], [420, 0], [0, 250]].map(([x, y]) => T(x, y + 26, "?", 70, "#7A3FB8")).join(""); }
function shotSame(t) { return softGround("#EDE6FA", "#FFFFFF", 157) + gridPaper(900, 540, 1100, 780) + TF(900, 540, .9, sameSym(t))
    + chipS(t, LA("z127") + .2, 900, 960, "WHICH ONE IS THE BULB?", 46, "#fff", "#7A3FB8"); }
// two battery symbols joined long line to long line (Pip's guess)
const longLong = () => ln524("M-210 0 H-78 M78 0 H210") + `<path d="M-60 -68 V68" stroke="${INK524}" stroke-width="9"/><path d="M-24 -34 V34" stroke="${INK524}" stroke-width="20"/>`
  + `<path d="M60 -68 V68" stroke="${INK524}" stroke-width="9"/><path d="M24 -34 V34" stroke="${INK524}" stroke-width="20"/>` + ln524("M-24 0 H-60 M24 0 H60");
// the battery insert at each step: o.sym the symbol in, o.plus the plus sign ringed, o.both the long line ringed too
const BAT = { x: 520, y: 560, k: 1.7 };
function shotBat2(t, o = {}) { const s0 = o.sym === undefined ? 9e9 : o.sym, sy = clamp((t - s0) / .3), rp = o.plus ? clamp((t - o.plus) / .5) : 0, rl = o.both ? clamp((t - o.both) / .5) : 0;
  let s = softGround(o.g0 || "#FFF4E0", o.g1 || "#FFFFFF", o.seed || 171) + gridPaper(BS.x, BS.y, 700, 560, o.paper) + TF(BAT.x, BAT.y, BAT.k, battery524());
  s += sy > 0 ? OP(sy, TF(BS.x, BS.y, BS.k, symBat524({}))) : TF(BS.x, BS.y, 1, T(0, 40, "?", 130, "#C9B48A"));
  if (rp > 0) s += LAB(redTrace(ringTrace(BAT.x + 80 * BAT.k, BAT.y, 70), rp, 8));
  if (rl > 0) s += LAB(redTrace(`M${n2(BS.x + 18 * BS.k + 22)} ${n2(BS.y - 68 * BS.k - 14)} V${n2(BS.y + 68 * BS.k + 14)}`, rl, 8)) + LAB(OP(rl, T(BS.x + 18 * BS.k + 60, BS.y - 68 * BS.k - 20, "+", 64, "#C2183A")));
  return s + (o.chips ? o.chips(t) : ""); }
// the bulb insert: the real bulb; its symbol drawn shape by shape from o.draw (the circle, then the cross)
const BUL = { x: 1300, y: 520 };
function shotBulb2(t, o = {}) { const d = o.draw === undefined ? 9e9 : o.draw, c = clamp((t - d) / .9), x = clamp((t - d - 1.0) / .5), full = o.full ? 1 : 0;
  let s = softGround("#F1EAFA", "#FFFFFF", 191) + gridPaper(BUL.x, BUL.y, 700, 620) + TF(520, 760, 1.6, bulb524(t, { lit: o.lit || 0 }));
  if (full) s += TF(BUL.x, BUL.y, 1.6, symBulb524({}));
  else if (c > 0) { const r = 56 * 1.6, k = .7071 * r;
    s += `<path d="${ringTrace(BUL.x, BUL.y, r)}" pathLength="1" stroke-dasharray="${n2(c)} 2" stroke="${INK524}" stroke-width="${SW524 * 1.6}" fill="${c >= 1 ? "#FFFDF6" : "none"}"/>` + (x > 0 ? OP(x, `<path d="M${n2(BUL.x - k)} ${n2(BUL.y - k)} L${n2(BUL.x + k)} ${n2(BUL.y + k)} M${n2(BUL.x + k)} ${n2(BUL.y - k)} L${n2(BUL.x - k)} ${n2(BUL.y + k)}" stroke="${INK524}" stroke-width="${SW524 * 1.6}"/>`) : ""); }
  return s + (o.chips ? o.chips(t) : ""); }
// the wire insert: a real clip wire, bendy; o.sym its symbol (a straight line) in at that time
function shotWire2(t, o = {}) { const sy = o.sym === undefined ? 0 : clamp((t - o.sym) / .3);
  return softGround("#1F4A3A", "#2E6650", 195) + gridPaper(1340, 560, 680, 520, "#E8F4FF")
    + `<g transform="translate(-20 -260) scale(1.25)">${wire524("M200 600 C320 480 420 760 560 620 S760 520 820 640", [200, 600], 220, [820, 640], -20, "#E8304A")}</g>`
    + (sy > 0 ? OP(sy, TF(1340, 560, 1.6, symWire524({}))) : TF(1340, 560, 1, T(0, 40, "?", 130, "#9A94B0")))
    + chipS(t, LA(o.q || "z132") + .3, 560, 960, "A REAL WIRE", 44, "#fff", "#B5162E") + (sy > 0 ? chipS(t, o.sym + .1, 1340, 960, "ITS SYMBOL", 44, P.sun) : ""); }
// the switch insert: the real lever switch and its symbol; o.open a function of t (0 closed .. 1 open); o.trace the joined line red-traced
function shotSwitch2(t, o = {}) { const op = o.open ? o.open(t) : 0, tr = o.trace ? clamp((t - o.trace) / .6) : 0, tg = o.gap ? clamp((t - o.gap) / .5) : 0;
  return softGround(o.g0 || "#FFEEE2", "#FFFFFF", o.seed || 211) + gridPaper(SWS.x, SWS.y, 720, 460) + TF(540, 720, 1.5, switch524(t, { open: op })) + TF(SWS.x, SWS.y, SWS.k, symSwitch524(op))
    + (tr > 0 ? LAB(redTrace(`M${n2(SWS.x - 180 * SWS.k)} ${n2(SWS.y + 26)} H${n2(SWS.x + 180 * SWS.k)}`, tr, 8)) : "")
    + (tg > 0 ? LAB(redTrace(ringTrace(SWS.x + 30 * SWS.k, SWS.y - 26, 72), tg, 8)) : "") + (o.chips ? o.chips(t) : ""); }
// both switch symbols side by side (z144): CLOSED SWITCH | OPEN SWITCH
function shotBothSw(t) { const a = LA("z144") + .3;
  return softGround("#E2F2EA", "#FFFFFF", 215) + gridPaper(520, 520, 720, 460) + gridPaper(1400, 520, 720, 460) + TF(520, 520, 1.6, symSwitch524(0)) + TF(1400, 520, 1.6, symSwitch524(1))
    + chipS(t, a, 520, 860, "CLOSED SWITCH", 48, "#fff", "#1F8A4C") + chipS(t, a + .5, 1400, 860, "OPEN SWITCH", 48, "#fff", "#C2410C") + chipS(t, a + .9, 960, 150, "JOINED UP  ·  A GAP", 44, P.sun); }
// a STOP sign (Momo's shop guess)
const stopSign = () => `<path d="M-83 -200 H83 L200 -83 V83 L83 200 H-83 L-200 83 V-83Z" fill="#D8322E" stroke="#fff" stroke-width="16"/>` + T(0, 34, "STOP", 96, "#fff");
// the round pictures of the close-ups
const realPic = objPic((t) => realCircuit524(t, { open: 1, lit: 0 }), "#FFF6E4", .42);
const shadePic = fullPic((t) => shotShading(t, { from: "z122" }), 820, 560, 1.15);
const symsPic = objPic(() => TF(0, -130, .8, symBat2524({})) + TF(0, 30, .8, symBulb524({})) + TF(0, 170, .8, symSwitch524(1)), "#FFFDF6", 1);
const samePic = objPic((t) => TF(0, 0, .45, sameSym(t)), "#EDE6FA", 1);
const batPic524 = objPic(() => TF(0, 0, 1.5, battery524()), "#FFF4E0", 1);
const batSymPic = (o = {}) => objPic(() => TF(0, 0, 1.3, symBat524({})) + (o.plusShort ? T(-70, -100, "+?", 60, "#C2183A") : "") + (o.pm ? T(60, -100, "+", 64, "#C2183A") + T(-62, -70, "−", 64, "#2F6FD6") : ""), "#FFFDF6", 1);
const llPic = objPic(() => TF(0, 0, 1.1, longLong()) + T(0, 150, "?", 90, "#7A3FB8"), "#FFFDF6", 1);
const lsPic = objPic(() => TF(0, 0, 1.1, symBat2524({ pm: 1 })), "#FFFDF6", 1);
const pairPic = objPic(() => TF(0, 0, .95, batPair524()), "#DDEBFF", 1);
const bulbPic524 = (lit = 1) => objPic((t) => TF(0, 140, 1.4, bulb524(t, { lit })), lit ? "#FFF3D6" : "#EEF2F8", 1);
const bulbSymPic = objPic(() => TF(0, 0, 1.3, symBulb524({})), "#FFFDF6", 1);
const wirePic = objPic(() => `<g transform="translate(-500 -620)">${wire524("M200 600 C320 480 420 760 560 620 S760 520 820 640", [200, 600], 220, [820, 640], -20, "#E8304A")}</g>`, "#E6F0FA", .85);
const wireSymPic = objPic(() => TF(0, 0, 1.3, symWire524({})), "#FFFDF6", 1);
const stopPic = objPic(() => TF(0, 0, .9, stopSign()), "#FBE8E4", 1);
const swPic = (open) => objPic(() => TF(0, 0, 1.2, symSwitch524(open)) + (open ? `<circle cx="36" cy="-30" r="70" fill="none" stroke="${TRACE_RED}" stroke-width="9"/>` : ""), "#FFFDF6", 1);
const swBothPic = objPic(() => TF(0, -110, 1.0, symSwitch524(0)) + TF(0, 130, 1.0, symSwitch524(1)), "#FFFDF6", 1);
// a close-up shot entry: who says ids beside a round picture
const CU = (prev, id, who, sub, label, o) => ({ t0: gapCut(prev, id), kind: "CU", subj: [who, sub], scene: o.scene || "zoom", label: `CLOSE-UP: ${BNAME[who]} (${label}): ${TL.lines[id].text}`, ...(o.away ? { away: 1 } : {}),
  render: (t) => cuWith(t, who, id, o) + HUD(t) });
const chipOver = (mk, txt, size = 44, fill = P.sun, ink = P.ink, dy = -1) => (t, px, py, r) => chipS(t, (typeof mk === "number" ? mk : MK(mk)) - .1, px, py + dy * (r + 50), txt, size, fill, ink);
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
// v2: o.start = the riders waiting at the battery (no flow yet; Heart: where will the electricity take us?)
function shotFlowBulb(t, o = {}) { const X = (x) => D24.x + x * D24.k, Y = (y) => D24.y + y * D24.k, a = LA("r123") + .5, b = LB("r125"), u = o.start ? .02 : .02 + .28 * clamp((t - a) / (b - a)), lit = o.start ? 0 : clamp((t - MK("rbulb") + .2) / .4);
  return gridPaper(960, 540, 1960, 1120, o.start ? "#E0EEFF" : "#FFFDF6") + TF(D24.x, D24.y, D24.k, diagram524(t, { open: 0, flow: o.start ? 0 : 1, lit, speed: 200 })) + rider(t, X, Y, u)
    + (o.start ? chipA(t, LA("r121") + .5, 640, 640, "START: THE BATTERY", 46, "#fff", "#C2410C") + chipA(t, LA("r121") + 2.0, 1500, 260, "WHERE NEXT?", 46, P.sun) : chipA(t, MK("rflow") - .1, 640, 640, "ELECTRICITY FLOWS", 50, P.sun)) + sfxWord(t, MK("rbulb") + .1, 1560, 420, "GLOW!", { size: 70, d: 1.2, rot: 8 }); }
// 25 WIDE: the whole diagram (a lilac paper): the riders turn the square corners (ZIP! ZIP!), cross the closed switch and come back to the
// battery: ALL THE WAY ROUND (a loop arrow)
const D25 = { x: 900, y: 560, k: 1.0 };
function shotCorners(t, o = {}) { const X = (x) => D25.x + x * D25.k, Y = (y) => D25.y + y * D25.k, a = LA("r126"), u = .30 + .68 * clamp((t - a) / (LB("r128") - .3 - a));
  const arrow = `<path d="M${X(-300)} ${Y(-150)} A260 120 0 1 1 ${X(-300)} ${Y(150)}" fill="none" stroke="#7A3FB8" stroke-width="12" stroke-dasharray="1 0"/><path d="M${X(-300) - 24} ${Y(150) - 22} L${X(-300)} ${Y(150)} L${X(-300) + 4} ${Y(150) - 34}" fill="none" stroke="#7A3FB8" stroke-width="12" stroke-linecap="round"/>`;
  return softGround("#ECE4F8", "#FFFFFF", 251) + gridPaper(D25.x, D25.y, 1120, 820) + TF(D25.x, D25.y, D25.k, diagram524(t, { open: 0, flow: 1, lit: 1, speed: 200 })) + rider(t, X, Y, u, 46)
    + sfxWord(t, MK("rcorner") - .1, X(560), Y(330), "ZIP!", { size: 60, d: .9, rot: 8 }) + sfxWord(t, MK("rsw") + .4, X(-560), Y(330), "ZIP!", { size: 60, d: .9, rot: -8 })
    + (t >= MK("rback") - .1 ? OP(clamp((t - MK("rback") + .1) / .3), arrow) : "") + chipA(t, MK("rback") - .1, 1640, 900, "ALL THE WAY ROUND", 40, "#fff", "#7A3FB8") + chipA(t, LA("r126") + .1, 1680, 540, "STOP HERE?", 44, P.sun)
    + (o.say ? say(o.say, 1300, 200, t, { maxW: 520 }) : ""); }
// 26 INSERT: the whole diagram lit on a deep navy ground, dashes moving round: NO GAPS; CLOSED CIRCUIT (CLOSED CIRCUIT pops)
const D26 = { x: 900, y: 500, k: .82 };
// v2: o.look = Heart's question (a deep green ground, ANY BREAK?); else the answer (NO GAPS; CLOSED CIRCUIT)
function shotLoopLit(t, o = {}) { if (o.look) return softGround("#123A2C", "#1E5A44", 263) + gridPaper(D26.x, D26.y, 900, 640) + TF(D26.x, D26.y, D26.k, diagram524(t, { open: 0, flow: 1, lit: 1, speed: 200 }))
    + chipA(t, LA("r129") + .3, 1640, 600, "ANY BREAK?", 50, P.sun);
  return softGround("#1A2350", "#2A3570", 261) + gridPaper(D26.x, D26.y, 900, 640) + TF(D26.x, D26.y, D26.k, diagram524(t, { open: 0, flow: 1, lit: 1, speed: 200 }))
    + chipA(t, LA("r131") - .2, 1640, 600, "NO GAPS", 50, P.sun) + chipA(t, MK("kwclosed") - .1, D26.x, 950, "CLOSED CIRCUIT", 52, "#fff", "#1F8A4C"); }
// v2: ELECTRIC CURRENT: the lit diagram big on a plum ground, the dashes faster; then Heart: so why does the bulb light?
const D27 = { x: 960, y: 520, k: 1.05 };
function shotCurrent(t, o = {}) { return softGround("#3A1A46", "#5A2A6A", 271) + gridPaper(D27.x, D27.y, 1160, 800) + TF(D27.x, D27.y, D27.k, diagram524(t, { open: 0, flow: 1, lit: 1, speed: 320 }))
    + (o.bare ? "" : chipA(t, MK("rcurrent") - .1, D27.x, 990, "ELECTRIC CURRENT", 52, "#fff", "#7A3FB8") + chipA(t, LA("r133") + .2, D27.x, 90, "WHY DOES THE BULB LIGHT?", 44, P.sun)); }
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

/* v2 SOCRATIC (22 Dec 2026): the zoom worked out by the buddies: Basil's "draw every shiny bit" (z121) against a drawing that never gets
   finished (z122-z123), Momo's quick signs (z124) named (z125), one symbol for all? (z126-z128), ZOOM IN!; then each part asked before it is
   shown: the battery (z130-z139b: Basil's "the short one" tested by the plus sign), two batteries (z120c-z124c: Pip's long to long tested
   by looking), the bulb (z130c-z131e), the wire (z132-z135, z106), the switch (z137-z144: Momo's "closed like a shop" tested by the line) */
const SH_ZOOM = () => [
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "tray"], scene: "zoom", label: "WIDE: the trio by a tray of real parts; Heart: Let's find out. How would you draw Momo's circuit for a friend?", render: (t) => shotTrayWide(t) + HUD(t) },
  CU("z120", "z121", "basil", "real-circuit", "the real circuit in a round panel", { g0: "#3A2A1A", g1: "#5A4028", seed: 701, pic: realPic, pbg: "#FFF6E4", pre: "arms_crossed", post: "arms_crossed", over: chipOver("zdraw", "EVERY SHINY BIT", 44, "#fff", "#6A5A35") }),
  { t0: gapCut("z121", "z122"), kind: "INS", subj: ["shaded-drawing"], scene: "zoom", label: "INSERT: a slow, shaded pencil drawing of a real battery and bulb, still unfinished (SCRITCH...): STILL DRAWING...", render: (t) => shotShading(t) + HUD(t) },
  CU("z122", "z123", "pip", "shaded-drawing", "the unfinished shaded drawing in a round panel", { side: "R", g0: "#2A3A5A", g1: "#3A4E7A", seed: 703, pic: shadePic, pbg: "#F3E4C8", pre: "surprised", post: "oops", over: chipOver("zages", "IT TAKES AGES!", 44, P.sun, P.ink, 1) }),
  CU("z123", "z124", "momo", "quick-signs", "quick neat signs in a round panel", { g0: "#0F4A5A", g1: "#1E6A7A", seed: 705, pic: symsPic, pbg: "#FFFDF6", pre: "thinking", post: "cheer", over: chipOver(LA("z124") + 1.2, "A QUICK SIGN?", 44) }),
  { t0: gapCut("z124", "z125"), kind: "INS", subj: ["shaded-vs-symbols"], scene: "zoom", label: "INSERT: the slow shaded drawing beside the same parts as neat symbols, one stroke each: SLOW TO DRAW, QUICK TO DRAW, CIRCUIT SYMBOLS (CIRCUIT SYMBOL pops)", render: (t) => shotWhySym(t) + HUD(t) },
  CU("z125", "z126", "pip", "one-symbol", "the same box for every part in a round panel", { g0: "#3A1E4A", g1: "#5A2E6A", seed: 707, pic: samePic, pbg: "#EDE6FA", pre: "thinking", post: "thinking", over: chipOver(LA("z126") + 1.0, "ONE SYMBOL FOR ALL?", 42, "#fff", "#8E86A8") }),
  { t0: gapCut("z126", "z127"), kind: "INS", subj: ["same-boxes"], scene: "zoom", label: "INSERT: a loop with four identical grey boxes where the parts should be: WHICH ONE IS THE BULB?", render: (t) => shotSame(t) + HUD(t) },
  CU("z127", "z128", "momo", "own-symbols", "a different symbol for each part in a round panel", { side: "R", g0: "#5A2A10", g1: "#7A3E1E", seed: 709, pic: symsPic, pbg: "#FFFDF6", pre: "surprised", post: "cheer", over: chipOver("zeach", "EACH PART: ITS OWN SYMBOL", 38, P.sun, P.ink, 1) }),
  { t0: gapCut("z128", "z129"), kind: "WIDE", subj: ["pip", "momo", "basil", "tray"], scene: "zoom", label: "WIDE: the trio by the tray of real parts; Heart: Let's check. ZOOM IN!", render: (t) => shotTrayWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the tray's battery */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["tray-parts"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the tray's battery",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7);
      return zoomThrough(u, TRAY.x - 290 * TRAY.k, TRAY.y, shotTrayWide(t, { bare: 1 }), shotBat2(MK("move") + .7, {})) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "WIDE", subj: ["battery", "pip"], scene: "zoom", label: "WIDE (Pip the host): a real battery on a cream ground, its symbol still a ?; Heart: Look at this real part. What is it? Pip: Um... a battery!",
    render: (t) => withHost(t, shotBat2(t, {}), "pip", "z131", 1720, 1075, 300, { flip: true, pre: "thinking", post: "cheer", bx: 1240, by: 220 }) + HUD(t) },
  { t0: gapCut("z131", "z132b"), kind: "INS", subj: ["battery-symbol"], scene: "zoom", label: "INSERT: the real battery beside its symbol (two lines); BATTERY (BATTERY pops)",
    render: (t) => shotBat2(t, { sym: LA("z132b") + 1.4, g0: "#2A3F6E", g1: "#3D5A94", paper: "#FFF0DA", seed: 173, chips: (t) => chipS(t, MK("kwbat") + 2.4, 520, 860, "BATTERY", 52, "#fff", "#C2410C") }) + HUD(t) },
  CU("z132b", "z133b", "momo", "battery-symbol", "the battery symbol in a round panel", { g0: "#6A2E14", g1: "#8A4422", seed: 711, pic: batSymPic(), pbg: "#FFFDF6", pre: "surprised", post: "cheer",
    over: (t, px, py, r) => chipS(t, MK("zlong") - .1, px, py - r - 50, "LONG LINE", 44, "#fff", "#C2183A") + chipS(t, MK("zshort") - .1, px - 200, py + r - 20, "SHORT LINE", 40, "#fff", "#2F6FD6") }),
  { t0: gapCut("z133b", "z134b"), kind: "INS", subj: ["battery-plus-question"], scene: "zoom", label: "INSERT: the real battery and its symbol: WHICH LINE IS THE PLUS END?",
    render: (t) => shotBat2(t, { sym: -9, g0: "#FFE2CC", seed: 175, chips: (t) => chipS(t, LA("z134b") + .3, 1330, 930, "WHICH LINE IS THE + END?", 44, P.sun) }) + HUD(t) },
  CU("z134b", "z135b", "basil", "short-line-guess", "the battery symbol, a + ? by the short line", { side: "R", g0: "#1E3A2E", g1: "#2E5A44", seed: 713, pic: batSymPic({ plusShort: 1 }), pbg: "#FFFDF6", pre: "thinking", post: "arms_crossed",
    over: chipOver(LA("z135b") + .6, "THE SHORT ONE?", 44, "#fff", "#8E86A8", 1) }),
  { t0: gapCut("z135b", "z136b"), kind: "INS", subj: ["battery-plus-sign"], scene: "zoom", label: "INSERT: the plus sign on the real battery ringed in red beside the symbol: WHICH LINE IS BESIDE IT?",
    render: (t) => shotBat2(t, { sym: -9, plus: LA("z136b") + .6, g0: "#FFF2DA", seed: 177, chips: (t) => chipS(t, LA("z136b") + 1.0, 520, 220, "THE PLUS SIGN", 44, "#fff", "#C2183A") }) + HUD(t) },
  CU("z136b", "z137b", "momo", "plus-long-line", "the battery symbol with + by the long line", { g0: "#5A1E36", g1: "#7A2E4E", seed: 715, pic: batSymPic({ pm: 1 }), pbg: "#FFFDF6", pre: "thinking", post: "cheer", over: chipOver(LA("z137b") + .5, "THE LONG LINE!", 46, P.sun) }),
  CU("z137b", "z138b", "basil", "long-line-plus", "the battery symbol with + by the long line", { side: "R", g0: "#14304A", g1: "#22486A", seed: 717, pic: batSymPic({ pm: 1 }), pbg: "#FFFDF6", pre: "surprised", post: "arms_crossed", over: chipOver(LA("z138b") + 1.2, "LONG LINE = + END", 42, "#fff", "#C2183A", 1) }),
  { t0: gapCut("z138b", "z139b"), kind: "INS", subj: ["positive-terminal"], scene: "zoom", label: "INSERT: the battery and its symbol, the plus sign and the long line ringed in red: + POSITIVE TERMINAL",
    render: (t) => shotBat2(t, { sym: -9, plus: -9, both: LA("z139b") + .2, g0: "#FFF8E8", seed: 179, chips: (t) => chipS(t, MK("zpos") - .1, 1330, 900, "+ POSITIVE TERMINAL", 42, P.sun) }) + HUD(t) },
  { t0: gapCut("z139b", "z120c"), kind: "INS", subj: ["two-batteries"], scene: "zoom", label: "INSERT: two real batteries end to end, the symbols still a ?: TWO BATTERIES; Heart: Which lines should meet?", render: (t) => shotTwoBat(t) + HUD(t) },
  CU("z120c", "z121c", "pip", "long-to-long-guess", "two battery symbols long line to long line, a ?", { side: "R", g0: "#2A3A5A", g1: "#3A4E7A", seed: 721, pic: llPic, pbg: "#FFFDF6", pre: "thinking", post: "thinking", over: chipOver(LA("z121c") + .8, "LONG TO LONG?", 44, "#fff", "#8E86A8", 1) }),
  { t0: gapCut("z121c", "z122c"), kind: "INS", subj: ["two-battery-symbols"], scene: "zoom", label: "INSERT: the two batteries beside two battery symbols, the join red-traced: LONG LINE TO SHORT LINE", render: (t) => shotTwoBat(t) + HUD(t) },
  CU("z122c", "z123c", "momo", "long-to-short", "two battery symbols joined long line to short line", { g0: "#5A2A10", g1: "#7A3E1E", seed: 723, pic: lsPic, pbg: "#FFFDF6", pre: "surprised", post: "cheer",
    over: (t, px, py, r) => chipS(t, MK("zlong2") - .1, px, py - r - 50, "LONG LINE...", 42, "#fff", "#C2183A") + chipS(t, MK("zshort2") - .1, px, py + r - 30, "...TO SHORT LINE", 40, "#fff", "#2F6FD6") }),
  CU("z123c", "z124c", "pip", "plus-to-minus", "two batteries in a holder, + to −", { side: "R", g0: "#1E3A2E", g1: "#2E5A44", seed: 725, pic: pairPic, pbg: "#DDEBFF", pre: "thinking", post: "cheer", over: chipOver(LA("z124c") + 1.6, "+ JOINS −", 46, P.sun, P.ink, 1) }),
  { t0: gapCut("z124c", "z130c"), kind: "INS", subj: ["bulb"], scene: "zoom", label: "INSERT: a real bulb, its symbol still a ?: BULB",
    render: (t) => shotBulb2(t, { chips: (t) => chipS(t, MK("zbulb") - .1, 520, 200, "BULB", 52, "#fff", "#8A5A1E") + chipS(t, LA("z130c") + 1.0, 1300, 520, "?", 90, P.sun) }) + HUD(t) },
  CU("z130c", "z131c", "basil", "lamp-guess", "a glowing bulb in a round panel", { side: "R", g0: "#3A2A1A", g1: "#5A4028", seed: 727, pic: bulbPic524(1), pbg: "#FFF3D6", pre: "thinking", post: "arms_crossed", over: chipOver(LA("z131c") + .6, "A TINY SHINY LAMP?", 40, "#fff", "#8E86A8", 1) }),
  { t0: gapCut("z131c", "z131d"), kind: "WIDE", subj: ["bulb-symbol", "momo"], scene: "zoom", label: "WIDE (Momo the host): the bulb symbol drawn shape by shape beside the real bulb: A CIRCLE, WITH A CROSS",
    render: (t) => withHost(t, shotBulb2(t, { draw: LA("z131d") + .9, chips: (t) => chipS(t, MK("zcircle") - .1, 1300, 860, "A CIRCLE...", 44, P.sun) + chipS(t, MK("zcross") - .1, 1300, 950, "...WITH A CROSS", 44, "#fff", "#7A3FB8") }),
      "momo", "z131e", 170, 1075, 260, { pre: "thinking", post: "cheer", bx: 700, by: 200 }) + HUD(t) },
  { t0: gapCut("z131e", "z132"), kind: "INS", subj: ["wire"], scene: "zoom", label: "INSERT: a real clip wire, bendy, its symbol a ?: A REAL WIRE", render: (t) => shotWire2(t, {}) + HUD(t) },
  CU("z132", "z133", "momo", "wiggly-guess", "a bendy real wire in a round panel", { g0: "#14304A", g1: "#22486A", seed: 731, pic: wirePic, pbg: "#E6F0FA", pre: "thinking", post: "thinking", over: chipOver(LA("z133") + .5, "A WIGGLY LINE?", 44, "#fff", "#8E86A8") }),
  { t0: gapCut("z133", "z134"), kind: "INS", subj: ["wire-symbol"], scene: "zoom", label: "INSERT: the bendy real wire beside its symbol, a straight line: ITS SYMBOL", render: (t) => shotWire2(t, { sym: LA("z134") + .6 }) + HUD(t) },
  CU("z134", "z135", "basil", "straight-line", "the wire symbol, a straight line", { side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 733, pic: wireSymPic, pbg: "#FFFDF6", pre: "thinking", post: "arms_crossed", over: chipOver("zstraight", "A STRAIGHT LINE", 44, P.sun, P.ink, 1) }),
  { t0: gapCut("z135", "z106"), kind: "CU", subj: ["pip", "symbols"], scene: "zoom", label: "CLOSE-UP: Pip: Um... that's much faster to draw! (the symbols in a round panel beside him)", render: (t) => shotPipFast(t) + HUD(t) },
  { t0: gapCut("z106", "z137"), kind: "INS", subj: ["switch"], scene: "zoom", label: "INSERT: a real lever switch, closed, beside its symbol: SWITCH; Heart: What do you think a closed switch does?",
    render: (t) => shotSwitch2(t, { chips: (t) => chipS(t, MK("zsw") - .1, 540, 200, "SWITCH", 52, "#fff", "#8A5A1E") + chipS(t, LA("z137") + 2.0, SWS.x, 870, "CLOSED: WHAT DOES IT DO?", 40, P.sun) }) + HUD(t) },
  CU("z137", "z138", "momo", "stop-guess", "a STOP sign in a round panel", { side: "R", g0: "#5A1E1E", g1: "#7A2E2E", seed: 735, pic: stopPic, pbg: "#FBE8E4", pre: "thinking", post: "thinking", over: chipOver(LA("z138") + 2.0, "CLOSED = STOP?", 44, "#fff", "#8E86A8", 1) }),
  { t0: gapCut("z138", "z139"), kind: "INS", subj: ["closed-switch"], scene: "zoom", label: "INSERT: the closed switch and its symbol, the joined line red-traced: CLOSED SWITCH",
    render: (t) => shotSwitch2(t, { trace: LA("z139") + 1.2, g0: "#E4F4EA", seed: 213, chips: (t) => chipS(t, MK("zclosed") - .1, SWS.x, 870, "CLOSED SWITCH", 48, "#fff", "#1F8A4C") }) + HUD(t) },
  CU("z139", "z140", "pip", "joined-line", "the closed switch symbol", { g0: "#1E3A2E", g1: "#2E5A44", seed: 737, pic: swPic(0), pbg: "#FFFDF6", pre: "thinking", post: "cheer", over: chipOver(LA("z140") + 1.0, "IT JOINS UP", 46, P.sun) }),
  { t0: gapCut("z140", "z141"), kind: "INS", subj: ["open-switch"], scene: "zoom", label: "INSERT: the lever lifted (CLICK!), the symbol opens with a gap: OPEN SWITCH",
    render: (t) => shotSwitch2(t, { open: (t) => clamp((t - MK("zopen") + .1) / .25), g0: "#FFE6D8", seed: 217, chips: (t) => chipS(t, MK("zopen") - .1, SWS.x, 870, "OPEN SWITCH", 48, "#fff", "#C2410C") + sfxWord(t, MK("zopen") - .05, 640, 300, "CLICK!", { size: 70, d: 1.0, rot: -8 }) }) + HUD(t) },
  CU("z141", "z142", "basil", "the-gap", "the open switch symbol, its gap ringed", { side: "R", g0: "#3A1E4A", g1: "#5A2E6A", seed: 739, pic: swPic(1), pbg: "#FFFDF6", pre: "thinking", post: "arms_crossed", over: chipOver("zgap", "A GAP", 50, P.sun, P.ink, 1) }),
  CU("z142", "z143", "momo", "closed-open", "the closed and the open switch symbols", { g0: "#0F4A5A", g1: "#1E6A7A", seed: 741, pic: swBothPic, pbg: "#FFFDF6", pre: "surprised", post: "cheer", over: chipOver(LA("z143") + 1.4, "CLOSED = JOINED · OPEN = A GAP", 34, P.sun) }),
  { t0: gapCut("z143", "z144"), kind: "INS", subj: ["both-switches"], scene: "zoom", label: "INSERT: the closed switch symbol beside the open switch symbol: CLOSED SWITCH, OPEN SWITCH", render: (t) => shotBothSw(t) + HUD(t) },
];

/* v2 SOCRATIC: the ride worked out by the buddies: Basil's "it stops at the bulb" (r122) tested by riding on round the corners and back
   (r123-r128), the whole path checked for a break (r129-r130) and named (r131 closed circuit, r132 electric current), why the bulb lights
   (r133-r134) */
const rideCU = (prev, id, who, sub, label, o) => CU(prev, id, who, sub, label, { scene: "ride", away: 1, ...o });
const SH_RIDE = () => [
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["diagram-board", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the stage: a neat circuit diagram on a big board (two batteries, a bulb, a closed switch); the trio; Heart: Shrink down, everyone, and ride along these lines!", render: (t) => shotRideWide(t) + HUD(t) },
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotRush(t, { bare: 1 }), at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio onto the diagram's battery symbol` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "dash"], scene: "ride", label: "MEDIUM: the trio tiny on a glowing flow dash on a drawn line (WHOOSH!); Momo: Ooh! It's like riding the train map!", away: 1, render: (t) => shotRush(t) + HUD(t) },
  { t0: gapCut("r102", "r121"), kind: "WIDE", subj: ["diagram-start"], scene: "ride", label: "WIDE: the diagram big on paper, the riders waiting on the battery symbol: START: THE BATTERY, WHERE NEXT?", away: 1, render: (t) => shotFlowBulb(t, { start: 1 }) + HUD(t) },
  rideCU("r121", "r122", "basil", "stops-at-bulb-guess", "the diagram, the bulb symbol ringed", { side: "R", g0: "#3A2A1A", g1: "#5A4028", seed: 751, pic: objPic((t) => TF(0, 0, .42, diagram524(t, { open: 0, hl: { bulb: 1 } })), "#FFFDF6", 1), pbg: "#FFFDF6", pre: "thinking", post: "arms_crossed",
    over: chipOver(LA("r122") + 1.4, "IT STOPS AT THE BULB?", 40, "#fff", "#8E86A8", 1) }),
  { t0: gapCut("r122", "r123"), kind: "WIDE", subj: ["diagram-flow"], scene: "ride", label: "WIDE: the flow dashes run out of the battery along the top line; the riders on their dash; Heart: Hold on tight and watch.", away: 1, render: (t) => shotFlowBulb(t) + HUD(t) },
  rideCU("r123", "r124", "pip", "flow-out", "the riders on the flowing line", { g0: "#14304A", g1: "#22486A", seed: 753, pic: fullPic((t) => shotFlowBulb(t), 900, 300, 1.4), pbg: "#FFFDF6", pre: "surprised", post: "cheer", over: chipOver("rflow", "OUT OF THE BATTERY, ALONG THE LINES", 32, P.sun) }),
  rideCU("r124", "r125", "momo", "through-bulb", "the riders through the glowing bulb symbol", { side: "R", g0: "#5A2A10", g1: "#7A3E1E", seed: 755, pic: fullPic((t) => shotFlowBulb(t), D24.x + 420 * D24.k, D24.y, 1.3), pbg: "#FFFDF6", pre: "surprised", post: "cheer",
    over: (t, px, py, r) => chipS(t, MK("rbulb") - .1, px, py + r + 50, "THROUGH THE BULB", 44, "#fff", "#8A5A1E") + sfxWord(t, MK("rbulb") + .1, px + 220, py - 200, "GLOW!", { size: 64, d: 1.2, rot: 8 }) }),
  { t0: gapCut("r125", "r126"), kind: "WIDE", subj: ["diagram-corners", "pip"], scene: "ride", label: "WIDE: the whole diagram: the riders turn the square corners (ZIP!) and cross the closed switch; Heart: Do we stop here? Pip: No! Round the neat corners...", away: 1,
    render: (t) => shotCorners(t, { say: "r127" }) + HUD(t) },
  rideCU("r127", "r128", "basil", "back-to-battery", "the riders back at the battery", { g0: "#2A1E5A", g1: "#3E2E7A", seed: 757, pic: fullPic((t) => shotCorners(t), D25.x, D25.y, 1.0), pbg: "#ECE4F8", pre: "surprised", post: "thinking",
    over: chipOver(LA("r128") + 2.6, "IT NEVER STOPPED!", 42, P.sun) }),
  { t0: gapCut("r128", "r129"), kind: "INS", subj: ["loop-check"], scene: "ride", label: "INSERT: the whole diagram lit on a deep green ground, dashes moving round: ANY BREAK?", away: 1, render: (t) => shotLoopLit(t, { look: 1 }) + HUD(t) },
  rideCU("r129", "r130", "momo", "no-gaps", "the lit diagram, the loop joined all the way round", { side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 759, pic: objPic((t) => TF(0, 0, .42, diagram524(t, { open: 0, flow: 1, lit: 1, speed: 160 })), "#FFFDF6", 1), pbg: "#FFFDF6", pre: "thinking", post: "cheer",
    over: chipOver("rgaps", "NO GAPS!", 50, P.sun, P.ink, 1) }),
  { t0: gapCut("r130", "r131"), kind: "INS", subj: ["closed-circuit"], scene: "ride", label: "INSERT: the whole diagram lit on a deep navy ground: NO GAPS; CLOSED CIRCUIT (CLOSED CIRCUIT pops)", away: 1, render: (t) => shotLoopLit(t) + HUD(t) },
  { t0: kwCut("r131", "r132", "kwclosed"), kind: "INS", subj: ["electric-current"], scene: "ride", label: "INSERT: the lit diagram big on a plum ground, the dashes faster: ELECTRIC CURRENT; WHY DOES THE BULB LIGHT?", away: 1, render: (t) => shotCurrent(t) + HUD(t) },
  rideCU("r133", "r134", "pip", "why-lights", "the lit diagram with the current flowing", { g0: "#3A1A46", g1: "#5A2A6A", seed: 761, pic: fullPic((t) => shotCurrent(t, { bare: 1 }), D27.x, D27.y, .85), pbg: "#3A1A46", pre: "thinking", post: "cheer",
    over: (t, px, py, r) => chipS(t, LA("r134") + 1.0, px, py - r - 50, "CLOSED → CURRENT FLOWS", 38, "#fff", "#1F8A4C") + chipS(t, MK("rlights") - .1, px, py + r - 20, "THE BULB LIGHTS!", 40, P.sun) }),
  { t0: gapCut("r134", "r106"), kind: "TWO", subj: ["basil", "pip", "corner"], scene: "ride", label: "TWO-SHOT: Basil and Pip on the dash at a square corner; Basil: Every line, one loop. Noted.", away: 1, render: (t) => shotCorner(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "dash"], scene: "ride", label: "MEDIUM: the trio wave goodbye from the dash; Pip: Um... phew! Time to go!", away: 1, render: (t) => shotWave(t) + HUD(t) },
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [960, 600], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the stage` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "stage-back"], scene: "ride", label: "WIDE: back to size: the trio on the stage by the diagram board", render: (t) => shotBackSize(t) + HUD(t) },
];
