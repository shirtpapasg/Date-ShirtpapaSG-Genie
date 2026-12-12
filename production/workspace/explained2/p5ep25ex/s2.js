// s2.js: P5 EP25 Explained: ZOOM IN! (three batteries joined end to end in a holder, red-traced along the line (SERIES pops); the trio by the
// bench circuit: ZOOM IN! (the dive onto the bump of a battery, MOVE 1); a battery standing up, the bump on top ringed (POSITIVE TERMINAL
// pops); the flat end close, ringed (NEGATIVE TERMINAL pops); the battery train: three batteries on little wheels, each flat end touching the
// next bump (CHOO-CHOO!); the fair test: three bench circuits, 1, 2 and 3 batteries, the same bulb (CHANGE, KEEP THE SAME, MEASURE); the graph
// 2, 5, 8 (BRIGHTNESS pops; GLOW!); Pip: more batteries, brighter bulb!; the rising line traced: BRIGHTER) and THE RIDE (the Spark Zap shrink
// into the wire at the last battery's bump (MOVE 2); the trio tiny on a glowing flow dash on a copper wire (WHOOSH!; Momo: Choo-choo!); round
// the bench loop, through the bulb and back (GLOW!, ALL THE WAY ROUND); a second and a third battery join, the dashes crowd closer and run
// faster, the filament glows brighter (MORE ELECTRIC CURRENT, GLOW!); Basil and Pip on the dash before a big bright bulb; the trio wave; the
// Spark Zap POP! back to the stage). Flow dashes ONLY in a closed circuit. Camera moves: the two.
const TRS = "zap";    // the SHRINK / POP! transition style (../transitions.js): Spark Zap, the theme map's style for electricity (no tint)

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 INSERT: a cream ground: three batteries end to end in a holder, big; a red trace along the line (JOINED IN A LINE); SERIES pops above
function shotSeries(t) { const tr = clamp((t - MK("zline") + .2) / 1.0), j = (i) => clamp((t - MK("zjoined") + .1 - i * .25) / .3);
  const X = (x) => 960 + x * 1.75, y = 600;
  return softGround("#FFF4E0", "#FFFFFF", 151) + gridPaper(960, 600, 1500, 520) + TF(960, y, 1.75, batRow525(3, { hl: [0, 1, 2].map((i) => ({ bump: .6 * pulse(t, MK("zjoined") + i * .25, .02, .5) })) }))
    + LAB(redTrace(`M${n2(X(-BR525(3)))} ${y + 130} H${n2(X(BR525(3)))}`, tr, 8))
    + [1, 2].map((i) => j(i) > 0 ? LAB(OP(j(i), `<circle cx="${n2(X(-BR525(3) + 14 + i * 230))}" cy="${y}" r="62" fill="none" stroke="${TRACE_RED}" stroke-width="8"/>`)) : "").join("")
    + chipA(t, MK("zline") - .1, 960, 860, "JOINED IN A LINE", 48, "#fff", "#1F5FA8"); }
// 16 WIDE: the stage: the bench circuit (three batteries in series, the bulb lit) on a low table at the right; the trio at the left; ZOOM IN!
const BNW = { x: 1290, y: 640, k: .62 };
const benchTable = (t, o = {}) => `<rect x="${BNW.x - 360}" y="${BNW.y + 196}" width="720" height="34" rx="12" fill="#A9703C" stroke="#7E4F27" stroke-width="6"/><path d="M${BNW.x - 310} ${BNW.y + 230} V1060 M${BNW.x + 310} ${BNW.y + 230} V1060" stroke="#7E4F27" stroke-width="22" stroke-linecap="round"/>`
  + TF(BNW.x, BNW.y, BNW.k, bench525(t, { n: 3, flow: o.flow === undefined ? 1 : o.flow }));
const bumpPt = () => [BNW.x + (-80 + BR525(3) - 14 - 4) * BNW.k, BNW.y - 170 * BNW.k];   // the front battery's bump (the row's + end)
function shotBenchWide(t, o = {}) { let s = bg("daystage") + benchTable(t);
  if (o.bare) return s;
  return s + stageCast("pip", 170, 1040, 300, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("momo", 430, 1045, 315, t, { poses: [[0, "surprised"]], look: 3 })
    + stageCast("basil", 700, 1050, 330, t, { poses: [[0, "thinking"]], look: 3 }); }
// 17 INSERT: one battery standing up, big, the bump on top: BUMP, then the + end ringed red (POSITIVE TERMINAL pops)
const BU = { x: 960, y: 650, k: 2.3 };
function shotBump(t, o = {}) { const r = clamp((t - MK("zbump") + .1) / .6), g = pulse(t, MK("kwpos") - .1, .05, 2.2);
  let s = softGround("#FFE9E4", "#FFFFFF", 171) + gridPaper(BU.x, BU.y, 760, 760) + TF(BU.x, BU.y, BU.k, battery525({ hl: { bump: .8 * g }, nomarks: 1 }), -90) + T(BU.x, BU.y - 72 * BU.k + 17 * BU.k, "+", 50 * BU.k, "#fff") + T(BU.x, BU.y + 72 * BU.k + 15 * BU.k, "−", 56 * BU.k, INK525);
  if (o.bare) return s;
  return s + LAB(redTrace(ringTrace(BU.x, BU.y - 106 * BU.k, 66), r, 8)) + leadA(t, MK("zbump") - .1, 1340, 400, BU.x + 60, BU.y - 110 * BU.k) + chipA(t, MK("zbump") - .1, 1500, 400, "THE BUMP", 48, "#fff", "#C2183A")
    + chipA(t, MK("kwpos") + 2.3, 1500, 900, "+ POSITIVE TERMINAL", 40, P.sun); }
// 18 INSERT: the flat end close (the battery lying down, very big, its flat end at the middle): FLAT END, ringed (NEGATIVE TERMINAL pops)
const FL = { x: 1290, y: 640, k: 3.0 };
// Hold fix (10 Dec): on its OWN deep night-blue ground (faint white grid lines, a soft light pool under the battery, a white lead), so the
// cuts from the pale pink bump and to the pale green train are real picture changes (the 10 s rule); the battery, ring and words unchanged.
const nightGrid = (c = "#FFFFFF", op = .1) => `<g opacity="${op}">${[...Array(32)].map((_, i) => `<path d="M${30 + i * 60} 0 V1080" stroke="${c}" stroke-width="2"/>`).join("")}${[...Array(18)].map((_, i) => `<path d="M0 ${30 + i * 60} H1920" stroke="${c}" stroke-width="2"/>`).join("")}</g>`;
function shotFlat(t) { const r = clamp((t - MK("zflat") + .1) / .6), g = pulse(t, MK("kwneg") - .1, .05, 2.2);
  return softGround("#1E2A5E", "#34479A", 181) + nightGrid() + `<ellipse cx="${FL.x}" cy="${FL.y + 10}" rx="520" ry="250" fill="#4E66C2" opacity=".55"/><ellipse cx="${FL.x}" cy="${FL.y + 10}" rx="430" ry="190" fill="#6F86DA" opacity=".45"/>`
    + TF(FL.x, FL.y, FL.k, battery525({ hl: { flat: .8 * g } }))
    + LAB(redTrace(ringTrace(FL.x - 116 * FL.k, FL.y, 120), r, 8)) + (t < MK("zflat") - .1 ? "" : LAB(OP(clamp((t - MK("zflat") + .1) / .25), `<path d="M470 840 L${n2(FL.x - 116 * FL.k - 40)} ${n2(FL.y + 80)}" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/><circle cx="${n2(FL.x - 116 * FL.k - 40)}" cy="${n2(FL.y + 80)}" r="9" fill="#FFFFFF"/>`))) + chipA(t, MK("zflat") - .1, 420, 900, "THE FLAT END", 48, "#fff", "#2F6FD6")
    + chipA(t, MK("kwneg") + 2.3, 1290, 930, "− NEGATIVE TERMINAL", 40, P.sun); }
// 19 INSERT: the battery train: three batteries on little wheels (a toy train), each flat end touching the next bump, the joins ringed;
// FLAT END TO BUMP; CHOO-CHOO!
function shotTrain(t) { const roll = Math.min(0, -140 + 140 * clamp((t - LA("z105") + .3) / 1.6)), X = (x) => 1000 + roll + x * 1.35, y = 560, r = (i) => clamp((t - MK("ztouch") + .1 - i * .35) / .5);
  const wa = (t * 60 + roll + 140) / (34 * 1.35) * 57.3;   // 12 Dec: the wheels turn with the ground they cover (the sleepers' scroll + the roll in), no spin in place
  const wheels = [0, 1, 2].map((i) => { const cx = -BR525(3) + 14 + 115 + i * 230; return [-70, 70].map((dx) => `<g transform="translate(${cx + dx} 86) rotate(${n2(wa)})"><circle r="34" fill="#3A3550" stroke="${INK525}" stroke-width="6"/><path d="M-26 0 H26 M0 -26 V26" stroke="#C9D2DC" stroke-width="6"/></g>`).join(""); }).join("");
  return softGround("#E6F6EA", "#FFFFFF", 191) + `<path d="M0 ${y + 175} H1920" stroke="#8A6A4A" stroke-width="14"/>` + [...Array(14)].map((_, i) => `<rect x="${n2(((i * 150 - t * 60) % 2100 + 2100) % 2100 - 90)}" y="${y + 166}" width="70" height="30" rx="6" fill="#A9703C"/>`).join("")
    + TF(1000 + roll, y, 1.35, wheels + batRow525(3, {}))
    + [1, 2].map((i) => r(i - 1) > 0 ? LAB(redTrace(ringTrace(X(-BR525(3) + 14 + i * 230), y, 74), r(i - 1), 8)) : "").join("")
    + chipA(t, MK("ztouch") - .1, 960, 230, "FLAT END TO BUMP", 48, "#fff", "#1F8A4C") + sfxWord(t, MK("ztrain") - .05, 1560, 320, "CHOO-CHOO!", { size: 62, d: 1.3, rot: 8 }); }
// 20 INSERT: the fair test: three bench circuits side by side, 1, 2 and 3 batteries, the same bulb in each (lit as a real circuit lights):
// FAIR TEST; CHANGE: NUMBER OF BATTERIES; KEEP THE SAME: THE BULB
function shotFair(t) { const xs = [330, 960, 1590], k = .56, ring = clamp((t - MK("zkeep") + .1) / .6);
  return softGround("#F2ECFA", "#FFFFFF", 201) + xs.map((x, i) => TF(x, 560, k, bench525(t, { n: i + 1, flow: 1 })) + T(x, 800, `${i + 1} ${i ? "BATTERIES" : "BATTERY"}`, 40, INK525, { ls: 1 })).join("")
    + (t >= MK("znum") - .1 ? xs.map((x, i) => LAB(OP(clamp((t - MK("znum") + .1) / .3), `<rect x="${n2(x + (-80 - BR525(i + 1) - 14) * k)}" y="${n2(560 - 170 * k - 44)}" width="${n2((2 * BR525(i + 1) + 28) * k)}" height="88" rx="16" fill="none" stroke="#C2410C" stroke-width="7" stroke-dasharray="14 10"/>`))).join("") : "")
    + [0, 1, 2].map((i) => LAB(redTrace(ringTrace(xs[i] + 330 * k, 560 + 50 * k, 80), ring, 7))).join("")
    + chipA(t, MK("zfair") - .1, 960, 170, "FAIR TEST", 56, P.sun) + chipA(t, MK("zchange") - .1, 640, 930, "CHANGE: NUMBER OF BATTERIES", 36, "#fff", "#C2410C")
    + chipA(t, MK("zkeep") - .1, 1440, 1010, "KEEP THE SAME: THE BULB", 36, "#fff", "#1F5FA8"); }
// 21 INSERT: the graph: brightness score against the number of batteries; 2, 5, 8 appear as said, a small bulb beside each (BRIGHTNESS pops;
// GLOW! on eight)
const GRS = { x: 900, y: 600, k: .9 };
const gN = (t) => ["zs2", "zs5", "zs8"].reduce((a, m) => a + clamp((t - MK(m) + .1) / .3), 0);
function shotGraph(t) { const [px, py] = GR525.pt(2);
  return softGround("#E4F0FA", "#FFFFFF", 211) + TF(GRS.x, GRS.y, GRS.k, graph525(t, { n: gN(t), line: 0, at: [MK("zs2") - .1, MK("zs5") - .1, MK("zs8") - .1] }))
    + sfxWord(t, MK("zs8") + .1, GRS.x + px * GRS.k + 300, GRS.y + py * GRS.k - 60, "GLOW!", { size: 66, d: 1.2, rot: 8 }); }
// 22 CLOSE-UP: Pip (more batteries, brighter bulb!), the bench circuit with three batteries glowing in a round panel beside him (a deep blue ground)
function shotPipMore(t) { return softGround("#14305A", "#24487A", 221) + roundPanel(1340, 660, 290, `<rect x="1050" y="370" width="580" height="580" fill="#FFF6E4"/>` + TF(1340, 700, .52, bench525(t, { n: 3, flow: 1, board: false })), "#FFF6E4", "pm525")
    + stageCast("pip", 580, 1420, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("z108") - .15, "sit"], [LB("z108") + .1, "cheer"]] }) + say("z108", 1000, 190, t, { maxW: 560 }); }
// 23 INSERT: the rising line traced through 2, 5, 8 (the graph at the left), three bulbs growing brighter at the right: BRIGHTER
function shotLine(t) { const ln = clamp((t - MK("zgreat") + .3) / 1.6), b = (i) => clamp((t - MK("zgreat") + .1 - i * .5) / .4);
  return softGround("#FFF0DC", "#FFFFFF", 231) + TF(700, 600, .82, graph525(t, { n: 3, line: ln, bulbs: false }))
    + [0, 1, 2].map((i) => TF(1520 + (i - 1) * 175, 620 + 140 - i * 0, .62, bulb525(t, { lit: LIT525(i + 1) * b(i) }))).join("")
    + (t >= MK("zbrighter") - .2 ? TF(1700, 380, spring(t, MK("zbrighter") - .2, .4) * .7, arrow525(0, 0, 1, "#FF8A1E")) : "")
    + chipA(t, MK("zbrighter") - .1, 1520, 900, "MORE BATTERIES: BRIGHTER", 36, P.sun); }
const SH_ZOOM = () => [
  /* 15 INSERT (the zoom opens on its full-frame insert): three batteries joined in a line (SERIES pops) */
  { t0: SCN.zoom.t0, kind: "INS", subj: ["battery-row"], scene: "zoom", label: "INSERT: three batteries end to end in a holder, red-traced along the line: JOINED IN A LINE (SERIES pops)", render: (t) => shotSeries(t) + HUD(t) },
  /* 16 WIDE: the trio by the bench circuit; Heart: Look closely at a battery. ZOOM IN! */
  { t0: kwCut("z101", "z102", "kwser"), kind: "WIDE", subj: ["pip", "momo", "basil", "bench"], scene: "zoom", label: "WIDE: the trio by the bench circuit (three batteries in series, a bulb, lit); Heart: Look closely at a battery. ZOOM IN!", render: (t) => shotBenchWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the bump of a battery */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["battery-end"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the bump of a battery",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [x, y] = bumpPt();
      return zoomThrough(u, x, y, shotBenchWide(t, { bare: 1 }), shotBump(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["battery-bump"], scene: "zoom", label: "INSERT: one battery standing up, the bump on top ringed red: THE BUMP, + POSITIVE TERMINAL (POSITIVE TERMINAL pops)", render: (t) => shotBump(t) + HUD(t) },
  { t0: kwCut("z103", "z104", "kwpos"), kind: "INS", subj: ["battery-flat"], scene: "zoom", label: "INSERT: the flat end of a battery close, ringed red: THE FLAT END, − NEGATIVE TERMINAL (NEGATIVE TERMINAL pops)", render: (t) => shotFlat(t) + HUD(t) },
  { t0: kwCut("z104", "z105", "kwneg"), kind: "INS", subj: ["battery-train"], scene: "zoom", label: "INSERT: the battery train: three batteries on little wheels, each flat end touching the next bump, the joins ringed: FLAT END TO BUMP (CHOO-CHOO!)", render: (t) => shotTrain(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["fair-test"], scene: "zoom", label: "INSERT: the fair test: three bench circuits, 1, 2 and 3 batteries, the same bulb: FAIR TEST, CHANGE: NUMBER OF BATTERIES, KEEP THE SAME: THE BULB", render: (t) => shotFair(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["graph"], scene: "zoom", label: "INSERT: the graph: brightness score 2, 5, 8 for 1, 2, 3 batteries, a small bulb by each (BRIGHTNESS pops; GLOW!)", render: (t) => shotGraph(t) + HUD(t) },
  { t0: kwCut("z107", "z108", "kwbright"), kind: "CU", subj: ["pip", "bench"], scene: "zoom", label: "CLOSE-UP: Pip: Um... more batteries, brighter bulb! (the three-battery circuit glowing in a round panel beside him)", render: (t) => shotPipMore(t) + HUD(t) },
  { t0: gapCut("z108", "z109"), kind: "INS", subj: ["graph-line"], scene: "zoom", label: "INSERT: the rising line traced through 2, 5, 8; three bulbs growing brighter: MORE BATTERIES: BRIGHTER", render: (t) => shotLine(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 26 WIDE: the stage: the bench circuit on its table at the right (three batteries, lit); the trio at the left (drawn nearest the shrink
// point first: Basil, Momo, Pip)
function shotRideWide(t) { return bg("daystage") + benchTable(t)
    + stageCast("basil", 700, 1050, 340, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 430, 1045, 325, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 170, 1040, 305, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => bumpPt();
// a copper wire, close: a thick wire across the frame at y, the flow dashes running along it (speed px/s; dir 1 = to the right)
// 12 Dec fix: a solid wire with round glowing beads moving along it (no long gaps that read as a broken wire); x0..x1 the wire's ends
const bigLine = (t, y, w = 64, speed = 520, dir = 1, x0 = -120, x1 = 2040) => { const per = 210, off = n2(-dir * ((t * speed) % per) + (x0 + 120) % per), da = `stroke-dasharray="0.01 ${per - .01}" stroke-dashoffset="${off}" stroke-linecap="round"`, d = `M${x0} ${y} H${x1}`;
  return `<path d="${d}" stroke="${INK525}" stroke-width="${w}" stroke-linecap="${x0 > -100 || x1 < 2000 ? "round" : "butt"}"/><path d="${d}" stroke="#E8304A" stroke-width="${w * .72}"/><path d="${d}" stroke="#FFF6B0" stroke-width="${w * .66}" ${da} opacity=".55"/><path d="${d}" stroke="#FFC21A" stroke-width="${w * .46}" ${da}/><path d="${d}" stroke="#FFFBE0" stroke-width="${w * .18}" ${da}/>`; };
// the glowing dash the riders stand on (origin its middle top)
const dashRaft = (x, y, w) => `<g transform="translate(${n2(x)} ${n2(y)})"><rect x="${-w / 2 - 18}" y="-26" width="${w + 36}" height="52" rx="26" fill="#FFF6B0" opacity=".6"/><rect x="${-w / 2}" y="-16" width="${w}" height="32" rx="16" fill="#FFC21A" stroke="${INK525}" stroke-width="5"/></g>`;
function crew(t, x, y, h, o = {}) { const bob = 5 * Math.sin(t * 7);
  return stageCast("pip", x - h * .78, y + bob, h * .92, t, { noreact: true, shadow: false, poses: o.pp || [[0, "surprised"]], ...(o.po || {}) })
    + stageCast("momo", x, y - bob, h * .96, t, { noreact: true, shadow: false, poses: o.mp || [[0, "cheer"]], ...(o.mo || {}) })
    + stageCast("basil", x + h * .78, y + bob, h, t, { shadow: false, flip: true, poses: o.bp || [[0, "surprised"]], ...(o.bo || {}) }); }
const speedLines = (t, n = 16, c = "#C9D8EA") => [...Array(n)].map((_, i) => { const y = 120 + (i * 61) % 840, x = 2000 - ((t * (900 + 300 * hash(i, 3)) + 400 * hash(i, 7) * 6) % 2400); return `<path d="M${n2(x)} ${y} h${n2(140 + 160 * hash(i, 5))}" stroke="${c}" stroke-width="8" stroke-linecap="round" opacity=".7"/>`; }).join("");
// the inside of the battery train behind the wire: a row of giant batteries passing (a deep navy ground)
const giantBats = (t) => [...Array(4)].map((_, i) => { const x = ((i * 640 - t * 260) % 2560 + 2560) % 2560 - 320; return TF(x, 420, 2.4, battery525({ nomarks: 0 })); }).join("");
// 27 MED: the trio tiny on a glowing flow dash riding a copper wire past the giant batteries (WHOOSH!); Momo: Ooh! Choo-choo!
function shotRush(t, o = {}) { const base = softGround("#16224A", "#24346A", 271) + OP(.55, giantBats(t)) + speedLines(t, 14, "#4A5A9A") + bigLine(t, 860, 70, 700, -1); if (o.bare) return base;
  return base + dashRaft(960, 826, 560) + crew(t, 960, 816, 290, { mp: [[0, "cheer"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "cheer"]] })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .1, 1360, 300, "WHOOSH!", { size: 64, d: 1.1, rot: -6 }) + say("r102", 900, 180, t, { maxW: 560 }); }
// the riders' path round the bench loop (n batteries): out of the + end, along the red wire, down to the bulb, through it, along the bottom
// and up the left side, back to the − end
const loopAt525 = (n, u) => along525(BENCH525.loop(n), ((u % 1) + 1) % 1);
const rider = (t, X, Y, n, u, h = 54) => { const [x, y] = loopAt525(n, u), [x2] = loopAt525(n, u + .004), back = x2 < x - .5;   // 12 Dec: the crew turn to face the way they travel
  const s = dashRaft(X(x), Y(y) - 4, h * 2.4) + crew(t, X(x), Y(y) - 12, h, {}); return back ? `<g transform="translate(${n2(2 * X(x))} 0) scale(-1 1)">${s}</g>` : s; };
// 28 WIDE: the bench circuit big, the flow dashes out of the batteries, through the bulb (GLOW!) and back; the riders on their dash
const D28 = { x: 960, y: 560, k: 1.3 };
function shotFlowLoop(t) { const X = (x) => D28.x + x * D28.k, Y = (y) => D28.y + y * D28.k, a = LA("r103") - .3, u = .02 + .96 * clamp((t - a) / (LB("r103") - a + .3));
  return softGround("#FFF4E0", "#FFFFFF", 281) + TF(D28.x, D28.y, D28.k, bench525(t, { n: 3, flow: 1 })) + rider(t, X, Y, 3, u, 74)
    + chipA(t, MK("rflow") - .1, 560, 1010, "ELECTRICITY FLOWS", 46, P.sun) + sfxWord(t, MK("rbulb") + .1, 1440, 330, "GLOW!", { size: 66, d: 1.1, rot: 8 })
    + chipA(t, MK("rback") - .1, 1380, 1010, "ALL THE WAY ROUND", 42, "#fff", "#7A3FB8"); }
// 29 INSERT: the same loop seen whole (a navy ground): one battery, then a second and a third drop in; the dashes crowd closer and run
// faster, the filament glows brighter: 1, 2, 3 BATTERIES; MORE ELECTRIC CURRENT; GLOW!
const D29 = { x: 900, y: 560, k: 1.05 };
const nMore = (t) => t < MK("rmore") - .1 ? 1 : t < MK("rcur") - .1 ? 2 : 3;
function shotMore(t) { const n = nMore(t), tn = n === 1 ? -9 : n === 2 ? MK("rmore") - .1 : MK("rcur") - .1, lit = lerp(LIT525(Math.max(1, n - 1)), LIT525(n), clamp((t - tn) / .5));
  return softGround("#141E3E", "#22305E", 291) + TF(D29.x, D29.y, D29.k, bench525(t, { n, flow: 1, lit })) + (n > 1 ? sfxWord(t, tn, 560, 250, "CLICK!", { size: 54, d: .8, rot: -8 }) : "")
    + TF(1720, 230, 1, tpill(0, 0, `${n} ${n > 1 ? "BATTERIES" : "BATTERY"}`, 44, "#fff", "#1F5FA8", { w: 700 }))
    + chipA(t, MK("rcur") - .1, D29.x, 1010, "MORE ELECTRIC CURRENT", 44, P.sun) + sfxWord(t, MK("rglow") - .05, 1480, 290, "GLOW!", { size: 70, d: 1.2, rot: 8 }); }
// 30 TWO-SHOT: Basil and Pip on the dash, a big bright bulb glowing beside them (Basil: More batteries. More current. Noted.)
// 12 Dec fix: the wire ends at the holder's two screws (it no longer runs across the holder); the beads go up through the filament and on
function shotBigBulb(t) { return softGround("#1A2350", "#2A3570", 301) + bigLine(t, 900, 64, 420, 1, -120, 1480 - 104 * 2.1) + bigLine(t, 900, 64, 420, 1, 1480 + 104 * 2.1, 2040)
    + TF(1480, 900 + 22 * 2.1, 2.1, bulb525(t, { lit: 1, flow: { gap: 74, speed: 200, dir: 1 } }))
    + dashRaft(640, 866, 700) + stageCast("pip", 430, 856, 400, t, { look: 2, shadow: false, noreact: true, poses: [[0, "surprised"]] })
    + stageCast("basil", 850, 860, 440, t, { flip: true, look: -2, shadow: false, poses: [[0, "pointing"], [LA("r105") - .15, "sit"], [LB("r105") + .1, "arms_crossed"]] })
    + say("r105", 640, 170, t, { maxW: 560 }); }
// 31 MED: the trio wave goodbye from the dash (2-3 swings); Pip: Um... phew! Time to go!
function shotWave(t, o = {}) { const w0 = LA("r106") + .3, base = softGround("#2A1E5A", "#3E2E7A", 311) + speedLines(t, 12, "#5A4E9A") + bigLine(t, 860, 70, 500, 1);
  if (o.bare) return base;
  return base + dashRaft(1000, 826, 620) + stageCast("pip", 720, 816, 320, t, { look: -2, shadow: false, poses: [[0, "surprised"], [LA("r106") - .15, "sit"], [LB("r106") + .1, "cheer"]] })
    + stageCast("momo", 1010, 816, 330, t, { flip: true, look: -2, shadow: false, poses: [[0, "cheer"], ...waveOnce(w0)] })
    + stageCast("basil", 1290, 818, 350, t, { flip: true, look: -2, shadow: false, poses: [[0, "sit"], ...waveOnce(w0 + .3)] }) + say("r106", 960, 230, t, { maxW: 520 }); }
// back to size: the trio on the stage by the bench circuit
function shotBackSize(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return bg("daystage") + benchTable(t)
    + stageCast("pip", 170, 1040, 305, t, { poses: [[0, "cheer"]], look: 3, jump: [[a + .1, 12]], achieved: true })
    + stageCast("momo", 430, 1045, 325, t, { poses: [[0, "cheer"]], look: 3 }) + stageCast("basil", 700, 1050, 340, t, { poses: [[0, "surprised"]], look: 3 }); }
const SH_RIDE = () => [
  /* 26 WIDE (the ride opens on its wide): the bench circuit on its table; the trio */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["bench", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the stage: the bench circuit (three batteries in series, lit) on its table; the trio; Heart: Shrink down, everyone, and ride through the battery train!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Spark Zap SHRINK in (the transition kit, ../transitions.js): the trio into the wire at the last battery's bump */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotRush(t, { bare: 1 }), at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into the wire at the last battery's bump` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "dash"], scene: "ride", label: "MEDIUM: the trio tiny on a glowing flow dash on a copper wire, giant batteries passing behind (WHOOSH!); Momo: Ooh! Choo-choo!", away: 1, render: (t) => shotRush(t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["bench-loop"], scene: "ride", label: "WIDE: the bench circuit big: the riders on their dash out of the batteries, along the wire, through the bulb (GLOW!) and back: ELECTRICITY FLOWS, ALL THE WAY ROUND", away: 1, render: (t) => shotFlowLoop(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "INS", subj: ["bench-more"], scene: "ride", label: "INSERT: one battery, then a second and a third drop in (CLICK!); the dashes crowd closer and run faster, the bulb glows brighter: MORE ELECTRIC CURRENT (GLOW!)", away: 1, render: (t) => shotMore(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "TWO", subj: ["basil", "pip", "big-bulb"], scene: "ride", label: "TWO-SHOT: Basil and Pip on the dash, a big bright bulb beside them; Basil: More batteries. More current. Noted.", away: 1, render: (t) => shotBigBulb(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "MED", subj: ["pip", "momo", "basil", "dash"], scene: "ride", label: "MEDIUM: the trio wave goodbye from the dash; Pip: Um... phew! Time to go!", away: 1, render: (t) => shotWave(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size on the stage */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [960, 600], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the stage` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "stage-back"], scene: "ride", label: "WIDE: back to size: the trio on the stage by the bench circuit", render: (t) => shotBackSize(t) + HUD(t) },
];
