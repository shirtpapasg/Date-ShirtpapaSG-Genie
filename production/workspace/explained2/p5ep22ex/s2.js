// s2.js v2 (P5 EP22 Explained v2, the Socratic rewrite, 20 Dec 2026): the same art and the same two camera moves as v1 below, the shot lists
// rewritten for the v2 lines: every buddy line a close-up with a round picture (cuWith) or a host beside an insert (withHost). v1 header:
// s2.js: P5 EP22 Explained: ZOOM IN! (the real parts laid on a bench: a battery in its holder, crocodile-clip wires, a bulb in its holder, a
// lever switch (ELECTRIC CIRCUIT pops); the battery close, + and - marked, red-traced: BATTERY, ENERGY SOURCE; the parts joined in one loop,
// each lit in turn (WIRE, BULB, SWITCH; the switch closes on "on" and opens on "off"); the trio by the circuit board on its stand: ZOOM IN! (the
// dive into the bulb, MOVE 1); the cut-away bulb: the metal tip and the metal casing red-traced; the thin metal filament red-traced (FILAMENT
// pops); Pip: both contacts?; a wire clipped to the tip and one to the casing, the battery joined at + and -: the bulb glows (GLOW!)) and THE
// RIDE (the Spark Zap shrink into the copper of a wire (MOVE 2); the trio on a glowing flow dash (WHOOSH!; Momo: inside the wire!); the dashes
// pour through the filament (GLOW!); round the loop and back into the battery (ZIP!; ALL THE WAY ROUND); the whole loop lit (ELECTRIC CURRENT
// pops); Basil and Pip by the filament: IN = OUT (as many dashes leave as went in); the trio wave; the Spark Zap POP! back to the stage).
// Camera moves: the two. Flow dashes only in a closed circuit (the README's electricity rule); "electricity flows" is said first (z102).
const TRS = "zap";    // the SHRINK / POP! transition style (../transitions.js): Spark Zap, the theme map's style for electrical systems (P5 EP22-28)

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 INSERT: the real parts laid out on a wooden bench top (not joined yet): THE LAMP'S PARTS; WHICH ONE LIGHTS THE BULB?
const coil = (x, y, col, k = 1) => { let d = ""; for (let i = 0; i < 4; i++) d += `M${x - 70 * k} ${y + i * 14 * k} a${70 * k} ${36 * k} 0 1 0 ${140 * k} 0 a${70 * k} ${36 * k} 0 1 0 ${-140 * k} 0 `;
  return `<path d="${d}" stroke="${INK522}" stroke-width="${18 * k}" fill="none"/><path d="${d}" stroke="${col}" stroke-width="${11 * k}" fill="none"/>`; };
function shotParts(t) { const t0 = SCN.zoom.t0, ap = (i) => spring(t, t0 + .2 + i * .35, .4);
  return `<rect width="1920" height="1080" fill="url(#e522Board)"/>` + [0, 1, 2, 3, 4].map((i) => `<path d="M0 ${150 + i * 210} H1920" stroke="#B88A50" stroke-width="4" opacity=".45"/>`).join("")
    + TF(560, 780, ap(0) * 1.15, battery522({})) + TF(1360, 820, ap(1) * 1.4, switch522(t, { open: .8 }))
    + TF(560, 420, ap(2), holder522(1.4) + TF(0, -50, 2.8, spareBulb522(1)))
    + TF(1180, 360, ap(3), coil(0, 0, "#E8304A", 1.1) + TF(150, 20, 1, croc522("#E8304A"))) + TF(1560, 470, ap(3) * .95, coil(0, 0, "#2E2E36", 1.0) + TF(-150, 20, 1, croc522("#2E2E36"), 180))
    + chipA(t, MK("zparts") - .1, 960, 1010, "THE LAMP'S PARTS", 46, "#fff", "#7E5230") + chipS(t, MK("zwhich") - .1, 960, 90, "WHICH ONE LIGHTS THE BULB?", 44, P.sun); }
// 16 INSERT: the battery close on a deep blue ground, + and - marked, red-traced: BATTERY; then (z111f) ENERGY SOURCE, MAKES ELECTRICITY FLOW
function shotBattery(t) { const r = clamp((t - MK("zbat") + .1) / .7);
  return softGround("#163F78", "#2F72B8", 161) + TF(900, 560, 2.2, battery522({})) + LAB(redTrace(`M${900 - 490} ${560 - 200} H${900 + 490} V${560 + 200} H${900 - 490}Z`, r, 9))
    + chipA(t, MK("zbat") - .1, 520, 260, "BATTERY", 52, "#fff", "#1E4CA8") + chipA(t, MK("zsrc") - .1, 1010, 260, "ENERGY SOURCE", 52, P.sun)
    + chipA(t, MK("zflow") - .1, 900, 900, "MAKES ELECTRICITY FLOW", 46, "#fff", "#1F6A36"); }
// 17 INSERT: the parts joined in one loop on the board (a cream ground); WIRE (the wires lit as Heart says it), then (z112c, Pip the host)
// SWITCH and BACK TO THE BATTERY; o.jobs: every part lit with its job (z112h)
const B17 = { x: 960, y: 560, k: 1.15 };
function shotLoop(t, o = {}) { const lt = (m, d = 1.6) => t >= MK(m) - .1 && t < MK(m) + d ? 1 : 0, j = o.jobs ? 1 : 0;
  return plainBackdrop({ c0: "#FFF8EA", c1: "#EAD8B8" }) + TF(B17.x, B17.y, B17.k, benchCircuit522(t, { lt: { wire: j ? .5 : lt("zwire", 2.2), bulb: j, switch: j || lt("zsw", 2.0), battery: j || lt("zback", 1.6) } }))
    + chipA(t, MK("zwire") - .1, 300, 1010, "WIRES", 50, "#fff", "#B5162E") + chipA(t, MK("zsw") - .1, 1420, 1010, "THE SWITCH TOO!", 46, P.sun) + chipA(t, MK("zback") - .1, 880, 1010, "BACK TO THE BATTERY", 44, "#fff", "#1E4CA8")
    + (j ? chipA(t, MK("zjob") - .1, 420, 90, "BATTERY: ENERGY SOURCE", 36, "#fff", "#1E4CA8") + chipA(t, MK("zjob") + .2, 1100, 90, "BULB: LIGHTS UP", 36, "#fff", "#8A5A1E") + chipA(t, MK("zjob") + .5, 1580, 1010, "SWITCH: ON AND OFF", 36, P.sun) : ""); }
// the whole circuit big, lit, its dashes moving (ELECTRIC CIRCUIT pops over it)
function shotCircuitBig(t) { return softGround("#2A2A5A", "#3E3E7A", 175) + TF(960, 540, 1.2, benchCircuit522(t, {})); }
// 18 WIDE: the stage: the circuit board on a display stand at the right (closed, the bulb lit), the trio at the left; ZOOM IN!
const STD = { x: 1330, y: 560, k: .62 };
const standLegs = () => `<path d="M${STD.x - 120} ${STD.y + 200} L${STD.x - 200} 1050 M${STD.x + 120} ${STD.y + 200} L${STD.x + 200} 1050" stroke="#5A4A3A" stroke-width="18" stroke-linecap="round"/>`;
function shotBenchWide(t, o = {}) { const s = bg("daystage") + standLegs() + TF(STD.x, STD.y, STD.k, benchCircuit522(t, {}));
  if (o.bare) return s;
  return s + stageCast("pip", 150, 1040, 300, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("momo", 410, 1045, 315, t, { poses: [[0, "surprised"]], look: 3 })
    + stageCast("basil", 680, 1050, 330, t, { poses: [[0, "thinking"]], look: 3 }); }
const bulbOnStand = () => [STD.x + CIRC522.bulb[0] * STD.k, STD.y + (CIRC522.bulb[1] - 100) * STD.k];
// 19 INSERT: the cut-away bulb on a pale blue ground: (z113c) the metal tip and the metal casing red-traced; METAL TIP, METAL CASING; (z113d)
// TWO METAL CONTACTS
const BC = { x: 760, y: 980, k: 1.0 };
const bcPt = (x, y) => [BC.x + x * BC.k, BC.y + y * BC.k];
function shotBulbParts(t, o = {}) { const rc = clamp((t - MK("zcase") + .1) / .6), rt = clamp((t - MK("ztip") + .1) / .6);
  let s = (o.warm ? softGround("#5FAFA2", "#8CCFC3", 193) : softGround("#E4F1FF", "#FFFFFF", 191)) + TF(BC.x, BC.y, BC.k, bulbCut522(t, {}));
  if (o.bare) return s;
  return s + LAB(TF(BC.x, BC.y, BC.k, redTrace(BULBP522.tip, rt, 9) + redTrace(BULBP522.casing, rc, 9)))
    + LAB(leadA(t, MK("ztip") - .1, 1280, 880, ...bcPt(64, -26))) + chipA(t, MK("ztip") - .1, 1450, 880, "METAL TIP", 50, "#fff", "#8A5A1E")
    + LAB(leadA(t, MK("zcase") - .1, 1280, 640, ...bcPt(144, -180))) + chipA(t, MK("zcase") - .1, 1480, 640, "METAL CASING", 50, "#fff", "#4A5A6A")
    + chipA(t, MK("zcont") - .1, 1480, 430, "TWO METAL CONTACTS", 44, P.sun); }
// the cut-away bulb again with the question: WHERE MUST THE WIRES TOUCH? (a ? at the tip and at the casing)
function shotBulbWhere(t) { const q = (x, y, d) => t < MK("zwhere") + d ? "" : TF(x, y, spring(t, MK("zwhere") + d, .4), T(0, 30, "?", 96, P.sun, { x: `stroke="${P.ink}" stroke-width="10" paint-order="stroke"` }));
  return softGround("#E8E4FA", "#FFFFFF", 193) + TF(BC.x, BC.y, BC.k, bulbCut522(t, {})) + q(...bcPt(150, -30), .1) + q(...bcPt(230, -200), .35)
    + chipS(t, MK("zwhere") - .1, 1320, 560, "WHERE MUST THE WIRES TOUCH?", 42, "#fff", "#4A3A8A"); }
// 20 INSERT: the bulb's filament close on a warm cream ground, red-traced from one contact to the other (FILAMENT pops, then its label)
// fix 12 Dec: framed wider so the metal tip and the metal casing are in the shot while the trace joins them (they were off the bottom)
function shotFilament(t, o = {}) { const r = clamp((t - MK("kwfil") + .1) / .8), k = 1.1, x0 = 720, y0 = 1015;
  const s = softGround("#FFF4E0", "#FFFFFF", 201) + TF(x0, y0, k, bulbCut522(t, {}));
  if (o.bare) return s;
  return s + LAB(TF(x0, y0, k, redTrace(BULBP522.fil, r, 7)))
    + chipA(t, MK("kwfil") + 2.4, 1380, 520, "FILAMENT", 52, "#fff", "#C2410C") + chipA(t, MK("kwfil") + 2.8, 1380, 860, "JOINS THE TIP AND THE CASING", 40, P.sun)
    + (o.both ? chipA(t, MK("zboth") - .1, 1380, 690, "BOTH MUST BE JOINED!", 44, "#fff", "#1F6A36") : ""); }
// 22 INSERT: a lilac ground: the cut-away bulb at the right; a red wire clipped to the casing, a black wire to the tip; the battery at the
// left joined at + and -; the bulb glows (GLOW!) once both clips are on
const JB = { x: 1300, y: 900, k: .78 };
function shotJoin(t, o = {}) { const ct = spring(t, MK("jtip") - .1, .4), cc = spring(t, MK("jcase") - .1, .4), jt = MK("jcase") + .35, on = clamp((t - jt - .2) / .35), bx = 520, by = 860;
  const tip = [JB.x, JB.y + 8], cas = [JB.x - 140 * JB.k - 8, JB.y - 170 * JB.k], bp = [bx + 206 * .9, by], bm = [bx - 206 * .9, by], ja = clamp((t - jt) / .4);
  let s = softGround("#EFE8FA", "#FFFFFF", 221) + TF(JB.x, JB.y, JB.k, bulbCut522(t, { lit: on })) + TF(bx, by, .9, battery522({ lt: pulse(t, jt, .05, .8) }));
  // the red wire: battery + -> up -> the casing clip; the black wire: battery - -> down and along under the bulb -> up to the tip clip
  const red = [[bp[0] + 40, by], [bp[0] + 100, by], [bp[0] + 100, cas[1]], [cas[0] - 70, cas[1]]], blk = [[bm[0] - 40, by], [bm[0] - 100, by], [bm[0] - 100, 1040], [tip[0], 1040], [tip[0], tip[1] + 76]];
  s += OP(cc, wire522(red, "#E8304A") + TF(cas[0], cas[1], .9, croc522("#E8304A"), 180)) + OP(ct, wire522(blk, "#2E2E36") + TF(tip[0], tip[1], .9, croc522("#2E2E36"), 90));
  s += OP(ja, TF(bp[0] + 4, by, .9, croc522("#E8304A"), 0) + TF(bm[0] - 4, by, .9, croc522("#2E2E36"), 180));
  if (o.bare) return s;
  return s + LAB(leadA(t, MK("jtip") - .1, 1580, 1000, tip[0] + 30, tip[1] - 10)) + chipA(t, MK("jtip") - .1, 1660, 1010, "TIP", 46, "#fff", "#8A5A1E")
    + LAB(leadA(t, MK("jcase") - .1, 820, 330, cas[0] + 60, cas[1] - 10)) + chipA(t, MK("jcase") - .1, 760, 300, "CASING", 46, "#fff", "#4A5A6A")
    + chipA(t, jt, 520, 690, "+ AND −", 50, P.sun) + sfxWord(t, jt + .3, 1640, 640, "GLOW!", { size: 80, d: 1.3, rot: 8 }); }
// the round pictures of the close-ups
const bulbPic = (lit = 0) => objPic(() => holder522(1.5) + TF(0, -45, 3.0, spareBulb522(1, { lit })), lit ? "#FFF3D6" : "#E6EEF6", 1, 150);
const batPic = (lt = 0) => objPic(() => battery522({ lt }), lt ? "#FFF3D6" : "#DDEBFF", .95);
const noBatPic = objPic(() => holder522(1.5) + TF(0, -45, 3.0, spareBulb522(1)) + TF(0, 150, .55, battery522({})) + `<path d="M-150 60 L150 240 M150 60 L-150 240" stroke="${TRACE_RED}" stroke-width="22" stroke-linecap="round"/>`, "#2E3350", .95, 60);
const loopPic = (o = {}) => objPic((t) => benchCircuit522(t, { board: false, ...o }), "#FFF6E4", .4);
const switchPic = objPic((t) => benchCircuit522(t, { board: false, sw: t < MK("zon") - .05 ? 1 : t < MK("zoff") - .05 ? 0 : 1 }), "#FFF6E4", .4);
const bulbCutPic = fullPic((t) => shotBulbParts(t, { bare: 1 }), 760, 830, 1.25);
const filPic = fullPic((t) => shotFilament(t, { bare: 1 }), 720, 480, 1.25);
const joinPic = fullPic((t) => shotJoin(t, { bare: 1 }), 920, 760, .78);
const SH_ZOOM = () => [
  /* v2 SOCRATIC (20 Dec 2026): the energy source (z110-z111f), the circuit (z112-z112i), the contacts (z113-z113e), the filament (z114-z114d),
     both joined (z115-z116d), worked out by the buddies: every buddy line a close-up with a round picture, or a host beside an insert */
  /* 15 INSERT (the zoom opens on its full-frame insert): the parts laid out on the bench */
  { t0: SCN.zoom.t0, kind: "INS", subj: ["parts"], scene: "zoom", label: "INSERT: the real parts laid out on a wooden bench: a battery in its holder, crocodile-clip wires, a bulb in its holder, a lever switch: THE LAMP'S PARTS; WHICH ONE LIGHTS THE BULB?", render: (t) => shotParts(t) + HUD(t) },
  { t0: gapCut("z110b", "z110c"), kind: "CU", subj: ["momo", "bulb"], scene: "zoom", label: "CLOSE-UP: Momo (the bulb in a round panel): Ooh! The bulb itself! It's the bright, shiny one!",
    render: (t) => cuWith(t, "momo", "z110c", { g0: "#6A4A1A", g1: "#8A6A2E", seed: 501, pic: bulbPic(0), pre: "surprised", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("zshiny") - .1, px, py - r - 50, "THE BULB ITSELF?", 44, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("z110c", "z111"), kind: "INS", subj: ["battery"], scene: "zoom", label: "INSERT: the battery close, + and - marked, red-traced: BATTERY", render: (t) => shotBattery(t) + HUD(t) },
  { t0: gapCut("z111", "z111b"), kind: "CU", subj: ["pip", "battery"], scene: "zoom", label: "CLOSE-UP: Pip (the battery in a round panel): Um... a plus sign on one end, and a minus sign on the other.",
    render: (t) => cuWith(t, "pip", "z111b", { side: "R", g0: "#2A3A6A", g1: "#3E4E8E", seed: 503, pic: batPic(0), pre: "thinking", post: "surprised", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("zplus") - .1, px + 150, py + r + 50, "+ PLUS", 44, "#fff", "#B5162E") + chipS(t, MK("zminus") - .1, px - 150, py + r + 50, "− MINUS", 44, "#fff", "#2E2E36") }) + HUD(t) },
  { t0: gapCut("z111c", "z111d"), kind: "CU", subj: ["basil", "no-battery"], scene: "zoom", label: "CLOSE-UP: Basil (a bulb with the battery crossed out, in a round panel): Hmm. No. Nothing would light. Not even a new bulb.",
    render: (t) => cuWith(t, "basil", "z111d", { g0: "#1E4A3A", g1: "#2E6A54", seed: 505, pic: noBatPic, pbg: "#2E3350", pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("znew") - .1, px, py - r - 50, "NOT EVEN A NEW BULB", 42, "#fff", "#2E2E36") }) + HUD(t) },
  { t0: gapCut("z111d", "z111e"), kind: "CU", subj: ["momo", "battery-flow"], scene: "zoom", label: "CLOSE-UP: Momo (the battery glowing in a round panel): Ooh! So the battery makes the electricity flow. Not the bulb!",
    render: (t) => cuWith(t, "momo", "z111e", { side: "R", g0: "#5A3A1A", g1: "#7A5430", seed: 507, pic: batPic(.8), pre: "surprised", post: "cheer", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("zflow") - .1, px, py + r + 50, "MAKES ELECTRICITY FLOW", 40, P.sun) }) + HUD(t) },
  { t0: gapCut("z111e", "z111f"), kind: "INS", subj: ["battery-source"], scene: "zoom", label: "INSERT: the battery close again: ENERGY SOURCE (Heart names it)", render: (t) => shotBattery(t) + HUD(t) },
  { t0: gapCut("z111f", "z112"), kind: "INS", subj: ["loop"], scene: "zoom", label: "INSERT: the parts joined in one loop on the board: the wires lit (WIRES)", render: (t) => shotLoop(t) + HUD(t) },
  { t0: gapCut("z112", "z112b"), kind: "CU", subj: ["basil", "loop"], scene: "zoom", label: "CLOSE-UP: Basil (the circuit in a round panel): The battery to the bulb. That's all. Obviously.",
    render: (t) => cuWith(t, "basil", "z112b", { side: "R", g0: "#3A2A5A", g1: "#54407A", seed: 509, pic: loopPic({ lt: { bulb: 1, battery: 1 } }), pbg: "#FFF6E4", pre: "thinking", post: "arms_crossed", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("zbulb") - .1, px, py + r + 50, "JUST BATTERY TO BULB?", 42, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("z112b", "z112c"), kind: "INS", subj: ["loop-switch", "pip"], scene: "zoom", label: "INSERT (Pip the host): the loop: the switch lit (THE SWITCH TOO!), then the battery (BACK TO THE BATTERY)",
    render: (t) => withHost(t, shotLoop(t), "pip", "z112c", 1800, 1075, 250, { flip: true, pre: "pointing", post: "cheer", bx: 1300, by: 120 }) + HUD(t) },
  { t0: gapCut("z112d", "z112e"), kind: "CU", subj: ["momo", "switch"], scene: "zoom", label: "CLOSE-UP: Momo (the circuit's switch in a round panel: on, CLICK!, off, CLICK!): Ooh! Like the light switch in my room. It turns the bulb on and off!",
    render: (t) => cuWith(t, "momo", "z112e", { g0: "#0F4A5A", g1: "#1E6A7A", seed: 511, pic: switchPic, pbg: "#FFF6E4", pre: "surprised", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("zon") - .1, px - 120, py - r - 50, "ON", 46, P.sun) + chipS(t, MK("zoff") - .1, px + 120, py - r - 50, "OFF", 46, "#fff", "#2E2E36")
        + (t >= MK("zon") - .1 && t < MK("zon") + .9 ? sfxWord(t, MK("zon") - .1, px - 200, py + r - 40, "CLICK!", { size: 50, d: .9, rot: -6 }) : "") + (t >= MK("zoff") - .1 ? sfxWord(t, MK("zoff") - .1, px + 200, py + r - 40, "CLICK!", { size: 50, d: .9, rot: 6 }) : "") }) + HUD(t) },
  { t0: gapCut("z112f", "z112g"), kind: "CU", subj: ["basil", "loop-shape"], scene: "zoom", label: "CLOSE-UP: Basil (the circuit with its loop traced, in a round panel): Hmm. Not a line. A loop! Every part joined to the next.",
    render: (t) => cuWith(t, "basil", "z112g", { side: "R", g0: "#1A4A6A", g1: "#2A6A8E", seed: 513, pic: loopPic({ lt: { wire: clamp((t - MK("zloop") + .2) / .4) } }), pbg: "#FFF6E4", pre: "thinking", post: "arms_crossed", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("zloop") - .1, px, py + r + 50, "A LOOP!", 50, P.sun) }) + HUD(t) },
  { t0: gapCut("z112g", "z112h"), kind: "INS", subj: ["loop-jobs", "pip"], scene: "zoom", label: "INSERT (Pip the host): the loop, every part lit with its job: BATTERY: ENERGY SOURCE, BULB: LIGHTS UP, SWITCH: ON AND OFF",
    render: (t) => withHost(t, shotLoop(t, { jobs: 1 }), "pip", "z112h", 1800, 1075, 250, { flip: true, pre: "thinking", post: "cheer", bx: 1300, by: 220 }) + HUD(t) },
  { t0: gapCut("z112h", "z112i"), kind: "INS", subj: ["circuit"], scene: "zoom", label: "INSERT: the whole circuit big, lit, its dashes moving (ELECTRIC CIRCUIT pops)", render: (t) => shotCircuitBig(t) + HUD(t) },
  /* 18 WIDE: the trio by the circuit board on its stand; Heart: Now look closely at the bulb. ZOOM IN! */
  { t0: kwCut("z112i", "z104", "kwec"), kind: "WIDE", subj: ["pip", "momo", "basil", "board"], scene: "zoom", label: "WIDE: the trio by the circuit board on its stand (closed, the bulb lit); Heart: Now look closely at the bulb. ZOOM IN!", render: (t) => shotBenchWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive into the bulb */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["bulb"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! into the bulb",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7);
      return zoomThrough(u, ...bulbOnStand(), shotBenchWide(t, { bare: 1 }), shotBulbParts(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["bulb-cut"], scene: "zoom", label: "INSERT: the cut-away bulb (Heart: how many metal parts at the bottom?)", render: (t) => shotBulbParts(t) + HUD(t) },
  { t0: gapCut("z113", "z113b"), kind: "CU", subj: ["basil", "bulb-bottom"], scene: "zoom", label: "CLOSE-UP: Basil (the bulb's bottom in a round panel): One. It's all one metal bottom. Obviously.",
    render: (t) => cuWith(t, "basil", "z113b", { g0: "#3A2A5A", g1: "#54407A", seed: 515, pic: bulbCutPic, pbg: "#E4F1FF", pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("zonem") - .1, px, py - r - 50, "ONE METAL BOTTOM?", 42, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("z113b", "z113c"), kind: "INS", subj: ["bulb-contacts", "momo"], scene: "zoom", label: "INSERT (Momo the host): the cut-away bulb: the metal tip and the metal casing red-traced: METAL TIP, METAL CASING; TWO METAL CONTACTS (Heart)",
    render: (t) => withHost(t, shotBulbParts(t), "momo", "z113c", 230, 1075, 330, { pre: "surprised", post: "cheer", bx: 1450, by: 170 }) + HUD(t) },
  { t0: gapCut("z113c", "z113d"), kind: "INS", subj: ["bulb-contacts"], scene: "zoom", label: "INSERT: the cut-away bulb, the two contacts traced (Heart: the bulb's two metal contacts): TWO METAL CONTACTS", render: (t) => shotBulbParts(t, { warm: 1 }) + HUD(t) },
  ...(TL.lines.z113e ? [{ t0: gapCut("z113d", "z113e"), kind: "CU", subj: ["basil", "contacts"], scene: "zoom", label: "CLOSE-UP: Basil (the two contacts in a round panel): Hmm. Two, not one. Noted.",
    render: (t) => cuWith(t, "basil", "z113e", { side: "R", g0: "#1E4A3A", g1: "#2E6A54", seed: 517, pic: fullPic((t) => shotBulbParts(t), 760, 830, 1.25), pbg: "#E4F1FF", pre: "sit", post: "arms_crossed", cx: 1290,
      over: (t, px, py, r) => chipS(t, LA("z113e") + .5, px, py + r + 50, "TWO, NOT ONE", 46, P.sun) }) + HUD(t) }] : []),
  { t0: gapCut(TL.lines.z113e ? "z113e" : "z113d", "z114"), kind: "INS", subj: ["filament-q"], scene: "zoom", label: "INSERT: inside the glass: the thin coil between the two contacts (Heart: what joins them?)", render: (t) => shotFilament(t) + HUD(t) },
  { t0: gapCut("z114", "z114b"), kind: "CU", subj: ["momo", "filament"], scene: "zoom", label: "CLOSE-UP: Momo (the filament in a round panel): Ooh! There's a tiny hair in there!",
    render: (t) => cuWith(t, "momo", "z114b", { g0: "#6A2A3A", g1: "#8A3E50", seed: 519, pic: filPic, pbg: "#FFF4E0", pre: "surprised", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("zhair") - .1, px, py - r - 50, "A TINY HAIR?", 46, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("z114b", "z114c"), kind: "CU", subj: ["pip", "filament"], scene: "zoom", label: "CLOSE-UP: Pip (the filament in a round panel): Um... not a hair. A very thin metal wire, from one contact to the other.",
    render: (t) => cuWith(t, "pip", "z114c", { side: "R", g0: "#3A4A1E", g1: "#54683A", seed: 521, pic: filPic, pbg: "#FFF4E0", pre: "thinking", post: "cheer", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("zthin") - .1, px, py + r + 50, "A THIN METAL WIRE", 44, P.sun) }) + HUD(t) },
  { t0: gapCut("z114c", "z114d"), kind: "INS", subj: ["filament"], scene: "zoom", label: "INSERT: the thin metal filament red-traced from one contact to the other (FILAMENT pops): JOINS THE TIP AND THE CASING", render: (t) => shotFilament(t) + HUD(t) },
  { t0: kwCut("z114d", "z115", "kwfil"), kind: "INS", subj: ["bulb-where"], scene: "zoom", label: "INSERT: the cut-away bulb: WHERE MUST THE WIRES TOUCH? (a ? at the tip and at the casing)", render: (t) => shotBulbWhere(t) + HUD(t) },
  { t0: gapCut("z115", "z115b"), kind: "CU", subj: ["pip", "bulb-tip"], scene: "zoom", label: "CLOSE-UP: Pip (the bulb's bottom in a round panel): Um... just the tip? It's the pointy end.",
    render: (t) => cuWith(t, "pip", "z115b", { g0: "#2A3A6A", g1: "#3E4E8E", seed: 523, pic: bulbCutPic, pbg: "#E4F1FF", pre: "thinking", post: "thinking",
      over: (t, px, py, r) => chipS(t, MK("zpointy") - .1, px, py - r - 50, "JUST THE TIP?", 46, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("z115c", "z115d"), kind: "INS", subj: ["filament-ends", "basil"], scene: "zoom", label: "INSERT (Basil the host): the filament traced from the tip to the casing: BOTH MUST BE JOINED!",
    render: (t) => withHost(t, shotFilament(t, { both: 1 }), "basil", "z115d", 230, 1075, 340, { pre: "thinking", post: "arms_crossed", bx: 1380, by: 200 }) + HUD(t) },
  { t0: gapCut("z115d", "z116"), kind: "INS", subj: ["bulb-joined", "battery"], scene: "zoom", label: "INSERT: a wire clipped to the tip and one to the casing, the battery joined at + and -: the bulb glows (GLOW!)", render: (t) => shotJoin(t) + HUD(t) },
  { t0: gapCut("z116", "z116b"), kind: "CU", subj: ["momo", "bulb-glows"], scene: "zoom", label: "CLOSE-UP: Momo (the joined, glowing bulb in a round panel): Ooh! It glows! And both ends of the battery are joined too!",
    render: (t) => cuWith(t, "momo", "z116b", { side: "R", g0: "#5A3A1A", g1: "#7A5430", seed: 525, pic: joinPic, pbg: "#EFE8FA", pre: "surprised", post: "cheer", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("jglow") - .1, px - 120, py + r + 50, "IT GLOWS!", 44, P.sun) }) + HUD(t) },
  { t0: gapCut("z116b", "z116c"), kind: "INS", subj: ["bulb-joined", "terminals"], scene: "zoom", label: "INSERT: the joined, glowing bulb and the battery's two ends (Heart: the battery's terminals)", render: (t) => shotJoin(t) + chipS(t, MK("jterm") - .1, 720, 985, "TERMINALS", 56, "#fff", "#1E4CA8") + HUD(t) },
  ...(TL.lines.z116d ? [{ t0: gapCut("z116c", "z116d"), kind: "CU", subj: ["pip", "bulb-joined"], scene: "zoom", label: "CLOSE-UP: Pip (the joined bulb in a round panel): Um... so not just the tip. Both contacts, and both terminals. Got it.",
    render: (t) => cuWith(t, "pip", "z116d", { g0: "#0F4A5A", g1: "#1E6A7A", seed: 527, pic: joinPic, pbg: "#EFE8FA", pre: "oops", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("jboth") - .1, px, py - r - 50, "BOTH CONTACTS, BOTH TERMINALS", 36, P.sun) }) + HUD(t) }] : []),
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 23 WIDE: the stage: the lit circuit board on its stand, the trio (drawn nearest the shrink point first: Basil, Momo, Pip)
function shotRideWide(t) { return bg("daystage") + standLegs() + TF(STD.x, STD.y, STD.k, benchCircuit522(t, {}))
    + stageCast("basil", 850, 1050, 370, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 480, 1045, 350, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 190, 1040, 330, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => [STD.x + 470 * STD.k, STD.y + 40 * STD.k];   // the right-hand wire (from +)
function crew(t, x, y, h, o = {}) { const bob = 6 * Math.sin(t * 7);
  return stageCast("pip", x - h * .78, y + bob, h * .92, t, { noreact: true, shadow: false, poses: o.pp || [[0, "surprised"]] })
    + stageCast("momo", x, y - bob, h * .96, t, { noreact: true, shadow: false, poses: o.mp || [[0, "cheer"]] })
    + stageCast("basil", x + h * .78, y + bob, h, t, { shadow: false, flip: true, poses: o.bp || [[0, "surprised"]], ...(o.bo || {}) }); }
// 24 MED: inside the copper: the trio on a glowing flow dash rushing along (WHOOSH!); Momo: we're inside the wire!
function shotRush(t, o = {}) { const base = rideWire522(t, { clear: [960, 820] }); if (o.bare) return base; const dx = 24 * Math.sin(t * 1.6);
  return base + TF(980 + dx, 840, 1, dash522(300)) + crew(t, 960 + dx, 820, 270, { mp: [[0, "cheer"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "cheer"]] })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .1, 1560, 300, "WHOOSH!", { size: 70, d: 1.2, rot: -6 }) + say("r102", 960, 240, t, { maxW: 560 }); }
// 25 WIDE: through the filament: the dashes pour through the glowing coil (GLOW!); OUT OF THE BATTERY, ALONG THE WIRE, THROUGH THE FILAMENT
function shotFilRide(t, o = {}) { const s = rideFil522(t, {}); if (o.bare) return s;
  return s + sfxWord(t, MK("rfil") - .2, 1500, 260, "GLOW!", { size: 80, d: 1.3, rot: 8 })
    + chipA(t, MK("rbat") - .1, 420, 170, "OUT OF THE BATTERY", 42, "#fff", "#1E4CA8") + chipA(t, MK("ralong") - .1, 760, 960, "ALONG THE WIRE", 42, "#fff", "#7A3A12") + chipA(t, MK("rfil") - .1, 1300, 960, "THROUGH THE FILAMENT", 42, P.sun); }
// 26 WIDE: the loop on a copper-brown ground: the dashes run on round the loop and back into the battery (ZIP!); a loop arrow ALL THE WAY ROUND
const LP = { x: 960, y: 560, k: 1.18 };
// fix 12 Dec: the arrow runs the SAME way as the dashes (out of + at the right of the battery, up, across the top, down the left, into -) and
// stops at the terminals (it used to run the other way round and through the battery)
function loopArrow(u) { const r = 330, a0 = 58, a1 = a0 - 296 * clamp(u), Q = []; for (let a = a0; a >= a1; a -= 6) Q.push([960 + r * 1.7 * Math.cos(a * R522), 560 + r * Math.sin(a * R522)]);
  if (Q.length < 2) return ""; const [x, y] = Q[Q.length - 1], an = Math.atan2(Q[Q.length - 1][1] - Q[Q.length - 2][1], Q[Q.length - 1][0] - Q[Q.length - 2][0]) / R522;
  return `<path d="${pl522(Q)}" stroke="${P.sun}" stroke-width="16" fill="none" stroke-linecap="round" opacity=".9"/><g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(an)})"><path d="M-10 -26 L26 0 L-10 26Z" fill="${P.sun}" stroke="${P.ink}" stroke-width="4"/></g>`; }
// o.flow (r112b, Pip the host): FLOWING, THROUGH EVERY PART (the arrow already all the way round)
function shotLoopRide(t, o = {}) { const a = clamp((t - MK("rway") + .3) / 1.6);
  return softGround("#5A2A10", "#7A3E1E", o.flow ? 263 : 261) + TF(LP.x, LP.y, LP.k, benchCircuit522(t, { v: 220, lt: { battery: pulse(t, MK("rback"), .05, 1.0) } })) + loopArrow(a)
    + (o.flow ? chipA(t, MK("rflowing") - .1, 760, 70, "FLOWING!", 48, P.sun) + chipA(t, MK("rloop") - .1, 760, 1010, "THROUGH EVERY PART", 44, "#fff", "#7A3A12")
      : sfxWord(t, MK("rback") - .1, 560, 900, "ZIP!", { size: 76, d: 1.1, rot: -8 }) + chipA(t, MK("rway") - .1, 760, 70, "ALL THE WAY ROUND", 48, P.sun)); }
// 27 INSERT: the whole loop lit on a deep navy ground (no board): moving dashes all round (ELECTRIC CURRENT pops, then its label)
function shotCurrent(t, o = {}) { const g = .6 + .2 * Math.sin(t * 5);
  return softGround("#141E46", "#22306A", 271) + `<g opacity="${n2(g)}">${TF(960, 560, 1.25, `<path d="${pl522(circPath522({}).loop)}" stroke="${P.sun}" stroke-width="54" fill="none" stroke-linejoin="round" opacity=".35"/>`)}</g>`
    + TF(960, 560, 1.25, benchCircuit522(t, { board: false, v: 200 })) + (o.bare ? "" : chipA(t, MK("kwcur") + 2.4, 960, 1010, "ELECTRIC CURRENT", 54, P.sun)); }
// 28 TWO-SHOT: Basil and Pip on a dash by a stretch of the filament: the dashes going IN and coming OUT counted (as many out as in); o.who,
// o.id: the speaker (Pip r111d; Basil r106), the other listens
function inOutBase(t, t0) { const nIn = Math.max(0, Math.floor((t - t0 - .3) * 2.2)), nOut = nIn;
  const P = [[1000, 560], [1130, 500], [1240, 620], [1350, 500], [1460, 620], [1570, 500], [1700, 560]];
  return `<rect width="1920" height="1080" fill="#2E2236"/>` + glowAt522(1350, 560, 420, .7) + `<path d="M700 560 H1000 M1700 560 H2000" stroke="#7A3A12" stroke-width="60"/><path d="M700 560 H1000 M1700 560 H2000" stroke="#D98A4A" stroke-width="40"/>`
    + `<path d="${pl522(P)}" stroke="#FFB13B" stroke-width="30" fill="none" stroke-linejoin="round"/><path d="${pl522(P)}" stroke="#FFF6B0" stroke-width="10" fill="none" stroke-linejoin="round"/>`
    + dashes522(t, [[700, 560], [1000, 560]].concat(P.slice(1, -1), [[1700, 560], [2000, 560]]), { a: 1, sp: 110, v: 220, w: 16, len: 40 })
    + TF(800, 380, 1, tpill(0, 0, `IN: ${Math.min(nIn, 9)}`, 46, "#fff", "#1E4CA8", { w: 700 })) + TF(1640, 380, 1, tpill(0, 0, `OUT: ${Math.min(nOut, 9)}`, 46, "#fff", "#1F6A36", { w: 700 })); }
function shotInOut(t, o) { const t0 = o.t0, pip = o.who === "pip";
  return inOutBase(t, t0) + TF(430, 960, 1, dash522(300))
    + stageCast("pip", 260, 930, 420, t, { look: 2, shadow: false, noreact: true, poses: pip ? act(o.id, "surprised", "cheer") : [[0, "surprised"]] })
    + stageCast("basil", 580, 934, 450, t, { flip: true, look: 2, shadow: false, poses: pip ? [[0, "thinking"]] : act(o.id, "thinking", "arms_crossed") })
    + say(o.id, 640, 180, t, { maxW: 520 }); }
// 29 MED: the trio wave goodbye from the dash (2-3 swings); Pip: what a ride! time to go!
function shotWave(t, o = {}) { const w0 = LA("r114") + .3, base = `<rect width="1920" height="1080" fill="#6A3010"/>` + streaks518(t, 100, 1000, 1, 18, "#F3B27A", 400);
  if (o.bare) return base;
  return base + TF(960, 900, 1, dash522(330)) + stageCast("pip", 700, 860, 330, t, { look: -2, shadow: false, poses: act("r114", "sit", "cheer") })
    + stageCast("momo", 1010, 860, 340, t, { flip: true, look: -2, shadow: false, poses: [[0, "cheer"], ...waveOnce(w0)] })
    + stageCast("basil", 1300, 862, 360, t, { flip: true, look: -2, shadow: false, poses: [[0, "sit"], ...waveOnce(w0 + .3)] }) + say("r114", 960, 250, t, { maxW: 520 }); }
// back to size: the trio on the stage by the circuit board
function shotBackSize(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return bg("daystage") + standLegs() + TF(STD.x, STD.y, STD.k, benchCircuit522(t, {}))
    + stageCast("pip", 190, 1040, 330, t, { poses: [[0, "cheer"]], look: 3, jump: [[a + .1, 12]], achieved: true })
    + stageCast("momo", 480, 1045, 350, t, { poses: [[0, "cheer"]], look: 3 }) + stageCast("basil", 790, 1050, 370, t, { poses: [[0, "surprised"]], look: 3 }); }
const SH_RIDE = () => [
  /* 23 WIDE (the ride opens on its wide): the lit circuit board on its stand; the trio */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["board", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the stage: the lit circuit board on its stand; the trio; Heart: Shrink down, everyone, and ride the electricity round the circuit!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Spark Zap SHRINK in (the transition kit, ../transitions.js): the trio into the copper of the wire from + */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotRush(t, { bare: 1 }), at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into the copper of a wire` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "dash"], scene: "ride", label: "MEDIUM: the trio tiny on a glowing flow dash inside the copper of the wire, rushing along (WHOOSH!); Momo: Ooh! We're inside the wire!", away: 1, render: (t) => shotRush(t) + HUD(t) },
  /* v2 SOCRATIC: the flow worked out by the buddies: Momo's "drinks" (r110c) tested by the dashes in and out (r111-r111e), then the current
     named (r112-r112c), Basil's long wires dropped (r113-r113b) */
  { t0: gapCut("r110", "r110b"), kind: "WIDE", subj: ["filament-ride", "pip"], scene: "ride", label: "WIDE (Pip the host): the flow dashes pour through the filament, which glows (GLOW!): OUT OF THE BATTERY, ALONG THE WIRE, THROUGH THE FILAMENT", away: 1,
    render: (t) => withHost(t, shotFilRide(t), "pip", "r110b", 1810, 1075, 240, { flip: true, pre: "pointing", post: "surprised", bx: 1000, by: 360 }) + HUD(t) },
  { t0: gapCut("r110b", "r110c"), kind: "CU", subj: ["momo", "filament-ride"], scene: "ride", label: "CLOSE-UP: Momo (the glowing filament in a round panel): Ooh! The filament's glowing! Now the bulb drinks the electricity, right?", away: 1,
    render: (t) => cuWith(t, "momo", "r110c", { g0: "#5A2A10", g1: "#7A3E1E", seed: 601, pic: fullPic((t) => shotFilRide(t, { bare: 1 }), 1100, 560, 1.1), pbg: "#3A2A1E", pre: "surprised", post: "thinking",
      over: (t, px, py, r) => chipS(t, MK("rdrink") - .1, px, py - r - 50, "DRINKS IT?", 46, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("r111", "r111b"), kind: "WIDE", subj: ["loop-ride", "basil"], scene: "ride", label: "WIDE (Basil the host): the dashes run on round the loop and back into the battery (ZIP!): ALL THE WAY ROUND", away: 1,
    render: (t) => withHost(t, shotLoopRide(t), "basil", "r111b", 1740, 1075, 280, { flip: true, pre: "surprised", post: "arms_crossed", bx: 1250, by: 200 }) + HUD(t) },
  { t0: gapCut("r111b", "r111c"), kind: "TWO", subj: ["pip", "basil", "filament-count"], scene: "ride", label: "TWO-SHOT: Pip and Basil on a dash by the filament: IN and OUT counted; Pip: Um... the same! As many dashes come out as go in.", away: 1,
    render: (t) => shotInOut(t, { who: "pip", id: "r111d", t0: gapCut("r111b", "r111c") }) + HUD(t) },
  { t0: gapCut("r111d", "r111e"), kind: "CU", subj: ["momo", "in-out"], scene: "ride", label: "CLOSE-UP: Momo (IN and OUT in a round panel): So the bulb doesn't drink any! The electricity just flows through it.", away: 1,
    render: (t) => cuWith(t, "momo", "r111e", { side: "R", g0: "#3A1E4A", g1: "#5A2E6A", seed: 603, pic: fullPic((t) => inOutBase(t, gapCut("r111b", "r111c")), 1220, 480, .95), pbg: "#2E2236", pre: "oops", post: "cheer", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("rthrough") - .1, px, py + r + 50, "IT FLOWS THROUGH!", 44, P.sun) }) + HUD(t) },
  { t0: gapCut("r112", "r112b"), kind: "WIDE", subj: ["loop-flow", "pip"], scene: "ride", label: "WIDE (Pip the host): the dashes all the way round the loop: FLOWING!, THROUGH EVERY PART", away: 1,
    render: (t) => withHost(t, shotLoopRide(t, { flow: 1 }), "pip", "r112b", 1800, 1075, 250, { flip: true, pre: "thinking", post: "cheer", bx: 1250, by: 200 }) + HUD(t) },
  { t0: gapCut("r112b", "r112c"), kind: "INS", subj: ["current"], scene: "ride", label: "INSERT: the whole loop lit with moving dashes on a deep navy ground (ELECTRIC CURRENT pops)", away: 1, render: (t) => shotCurrent(t) + HUD(t) },
  { t0: kwCut("r112c", "r106", "kwcur"), kind: "TWO", subj: ["basil", "pip", "filament"], scene: "ride", label: "TWO-SHOT: Basil and Pip on a dash by the filament: IN and OUT counted again; Basil: Round and round. Nothing gets used up. Noted.", away: 1,
    render: (t) => shotInOut(t, { who: "basil", id: "r106", t0: kwCut("r112c", "r106", "kwcur") }) + HUD(t) },
  { t0: gapCut("r113", "r113b"), kind: "CU", subj: ["basil", "loop-long"], scene: "ride", label: "CLOSE-UP: Basil (the whole lit loop in a round panel): Hmm. No. They went all the way round. Long wires were never the problem.", away: 1,
    render: (t) => cuWith(t, "basil", "r113b", { g0: "#141E46", g1: "#22306A", seed: 605, pic: fullPic((t) => shotCurrent(t, { bare: 1 }), 960, 560, .8), pbg: "#141E46", pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("rlong") - .1, px, py - r - 50, "LONG WIRES? NOT THE PROBLEM", 36, "#fff", "#2E2E36") }) + HUD(t) },
  { t0: gapCut("r113b", "r114"), kind: "MED", subj: ["pip", "momo", "basil", "dash"], scene: "ride", label: "MEDIUM: the trio wave goodbye from the dash; Pip: Um... what a ride! Time to go!", away: 1, render: (t) => shotWave(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size on the stage */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [960, 600], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the stage` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "stage-back"], scene: "ride", label: "WIDE: back to size: the trio on the stage by the circuit board", render: (t) => shotBackSize(t) + HUD(t) },
];
