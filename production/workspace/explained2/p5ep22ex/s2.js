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
// 15 INSERT: the real parts laid out on a wooden bench top (not joined yet): ELECTRIC CIRCUIT (label after its pop), PARTS, EACH WITH A JOB
const coil = (x, y, col, k = 1) => { let d = ""; for (let i = 0; i < 4; i++) d += `M${x - 70 * k} ${y + i * 14 * k} a${70 * k} ${36 * k} 0 1 0 ${140 * k} 0 a${70 * k} ${36 * k} 0 1 0 ${-140 * k} 0 `;
  return `<path d="${d}" stroke="${INK522}" stroke-width="${18 * k}" fill="none"/><path d="${d}" stroke="${col}" stroke-width="${11 * k}" fill="none"/>`; };
function shotParts(t) { const t0 = SCN.zoom.t0, ap = (i) => spring(t, t0 + .2 + i * .35, .4);
  return `<rect width="1920" height="1080" fill="url(#e522Board)"/>` + [0, 1, 2, 3, 4].map((i) => `<path d="M0 ${150 + i * 210} H1920" stroke="#B88A50" stroke-width="4" opacity=".45"/>`).join("")
    + TF(560, 780, ap(0) * 1.15, battery522({})) + TF(1360, 820, ap(1) * 1.4, switch522(t, { open: .8 }))
    + TF(560, 420, ap(2), holder522(1.4) + TF(0, -50, 2.8, spareBulb522(1)))
    + TF(1180, 360, ap(3), coil(0, 0, "#E8304A", 1.1) + TF(150, 20, 1, croc522("#E8304A"))) + TF(1560, 470, ap(3) * .95, coil(0, 0, "#2E2E36", 1.0) + TF(-150, 20, 1, croc522("#2E2E36"), 180))
    + chipA(t, MK("zparts") - .1, 960, 1010, "PARTS, EACH WITH A JOB", 46, "#fff", "#7E5230"); }
// 16 INSERT: the battery close on a deep blue ground, + and - marked, red-traced: BATTERY, ENERGY SOURCE, MAKES ELECTRICITY FLOW
function shotBattery(t) { const r = clamp((t - MK("zbat") + .1) / .7);
  return softGround("#163F78", "#2F72B8", 161) + TF(900, 560, 2.2, battery522({})) + LAB(redTrace(`M${900 - 490} ${560 - 200} H${900 + 490} V${560 + 200} H${900 - 490}Z`, r, 9))
    + chipA(t, MK("zbat") - .1, 520, 260, "BATTERY", 52, "#fff", "#1E4CA8") + chipA(t, MK("zsrc") - .1, 1010, 260, "ENERGY SOURCE", 52, P.sun)
    + chipA(t, MK("zflow") - .1, 900, 900, "MAKES ELECTRICITY FLOW", 46, "#fff", "#1F6A36"); }
// 17 INSERT: the parts joined in one loop on the board (a cream ground); WIRE, BULB, SWITCH lit in turn; the switch closes on "on", opens on "off"
const B17 = { x: 960, y: 560, k: 1.15 };
function shotLoop(t) { const sw = t < MK("zon") - .1 ? 1 : t < MK("zoff") - .1 ? 0 : 1, lt = (m, d = 1.6) => t >= MK(m) - .1 && t < MK(m) + d ? 1 : 0;
  return plainBackdrop({ c0: "#FFF8EA", c1: "#EAD8B8" }) + TF(B17.x, B17.y, B17.k, benchCircuit522(t, { sw, lt: { wire: lt("zwire"), bulb: lt("zbulb"), switch: lt("zsw", 2.4) } }))
    + chipA(t, MK("zwire") - .1, 300, 1010, "WIRE", 50, "#fff", "#B5162E") + chipA(t, MK("zbulb") - .1, 960, 1010, "BULB", 50, "#fff", "#8A5A1E") + chipA(t, MK("zsw") - .1, 1620, 1010, "SWITCH", 50, P.sun)
    + (t >= MK("zon") - .1 && t < MK("zon") + 1 ? sfxWord(t, MK("zon") - .1, 1180, 150, "CLICK!", { size: 54, d: .9, rot: -6 }) : "") + (t >= MK("zoff") - .1 ? sfxWord(t, MK("zoff") - .1, 1180, 150, "CLICK!", { size: 54, d: .9, rot: 6 }) : ""); }
// 18 WIDE: the stage: the circuit board on a display stand at the right (closed, the bulb lit), the trio at the left; ZOOM IN!
const STD = { x: 1330, y: 560, k: .62 };
const standLegs = () => `<path d="M${STD.x - 120} ${STD.y + 200} L${STD.x - 200} 1050 M${STD.x + 120} ${STD.y + 200} L${STD.x + 200} 1050" stroke="#5A4A3A" stroke-width="18" stroke-linecap="round"/>`;
function shotBenchWide(t, o = {}) { const s = bg("daystage") + standLegs() + TF(STD.x, STD.y, STD.k, benchCircuit522(t, {}));
  if (o.bare) return s;
  return s + stageCast("pip", 150, 1040, 300, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("momo", 410, 1045, 315, t, { poses: [[0, "surprised"]], look: 3 })
    + stageCast("basil", 680, 1050, 330, t, { poses: [[0, "thinking"]], look: 3 }); }
const bulbOnStand = () => [STD.x + CIRC522.bulb[0] * STD.k, STD.y + (CIRC522.bulb[1] - 100) * STD.k];
// 19 INSERT: the cut-away bulb on a pale blue ground: the metal tip and the metal casing red-traced; METAL TIP, METAL CASING (labels, lines)
const BC = { x: 760, y: 980, k: 1.0 };
const bcPt = (x, y) => [BC.x + x * BC.k, BC.y + y * BC.k];
function shotBulbParts(t, o = {}) { const rc = clamp((t - MK("zcase") + .1) / .6), rt = clamp((t - MK("ztip") + .1) / .6);
  let s = softGround("#E4F1FF", "#FFFFFF", 191) + TF(BC.x, BC.y, BC.k, bulbCut522(t, {}));
  if (o.bare) return s;
  return s + LAB(TF(BC.x, BC.y, BC.k, redTrace(BULBP522.tip, rt, 9) + redTrace(BULBP522.casing, rc, 9)))
    + LAB(leadA(t, MK("ztip") - .1, 1280, 880, ...bcPt(64, -26))) + chipA(t, MK("ztip") - .1, 1450, 880, "METAL TIP", 50, "#fff", "#8A5A1E")
    + LAB(leadA(t, MK("zcase") - .1, 1280, 640, ...bcPt(144, -180))) + chipA(t, MK("zcase") - .1, 1480, 640, "METAL CASING", 50, "#fff", "#4A5A6A")
    + chipA(t, MK("ztwo") - .1, 1480, 430, "TWO METAL CONTACTS", 44, P.sun); }
// 20 INSERT: the bulb's filament close on a warm cream ground, red-traced from one contact to the other (FILAMENT pops, then its label)
// fix 12 Dec: framed wider so the metal tip and the metal casing are in the shot while the trace joins them (they were off the bottom)
function shotFilament(t) { const r = clamp((t - MK("kwfil") + .1) / .8), k = 1.1, x0 = 720, y0 = 1015;
  return softGround("#FFF4E0", "#FFFFFF", 201) + TF(x0, y0, k, bulbCut522(t, {})) + LAB(TF(x0, y0, k, redTrace(BULBP522.fil, r, 7)))
    + chipA(t, MK("kwfil") + 2.4, 1380, 520, "FILAMENT", 52, "#fff", "#C2410C") + chipA(t, MK("zjoins") - .1, 1380, 860, "JOINS THE TIP AND THE CASING", 44, P.sun); }
// 21 CLOSE-UP: Pip big at the left (both contacts must be joined?), the cut-away bulb in a round panel (a deep teal ground)
function shotPipBulb(t) { return softGround("#0F4A5A", "#1E6A7A", 211) + roundPanel(1330, 640, 280, `<rect x="1050" y="360" width="560" height="560" fill="#EAF4FB"/>` + TF(1330, 900, .42, bulbCut522(t, {})), "#EAF4FB", "pb522")
    + stageCast("pip", 560, 1430, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("z107") - .15, "sit"], [LB("z107") + .1, "thinking"]] }) + say("z107", 1100, 200, t, { maxW: 560 }); }
// 22 INSERT: a lilac ground: the cut-away bulb at the right; a red wire clipped to the casing, a black wire to the tip; the battery at the
// left joined at + and -; the bulb glows (GLOW!)
const JB = { x: 1300, y: 900, k: .78 };
function shotJoin(t) { const ct = spring(t, MK("jtip") - .1, .4), cc = spring(t, MK("jcase") - .1, .4), jt = MK("jterm") - .1, on = clamp((t - jt - .2) / .35), bx = 520, by = 860;
  const tip = [JB.x, JB.y + 8], cas = [JB.x - 140 * JB.k - 8, JB.y - 170 * JB.k], bp = [bx + 206 * .9, by], bm = [bx - 206 * .9, by], ja = clamp((t - jt) / .4);
  let s = softGround("#EFE8FA", "#FFFFFF", 221) + TF(JB.x, JB.y, JB.k, bulbCut522(t, { lit: on })) + TF(bx, by, .9, battery522({ lt: pulse(t, jt, .05, .8) }));
  // the red wire: battery + -> up -> the casing clip; the black wire: battery - -> down and along under the bulb -> up to the tip clip
  const red = [[bp[0] + 40, by], [bp[0] + 100, by], [bp[0] + 100, cas[1]], [cas[0] - 70, cas[1]]], blk = [[bm[0] - 40, by], [bm[0] - 100, by], [bm[0] - 100, 1040], [tip[0], 1040], [tip[0], tip[1] + 76]];
  s += OP(cc, wire522(red, "#E8304A") + TF(cas[0], cas[1], .9, croc522("#E8304A"), 180)) + OP(ct, wire522(blk, "#2E2E36") + TF(tip[0], tip[1], .9, croc522("#2E2E36"), 90));
  s += OP(ja, TF(bp[0] + 4, by, .9, croc522("#E8304A"), 0) + TF(bm[0] - 4, by, .9, croc522("#2E2E36"), 180));
  return s + LAB(leadA(t, MK("jtip") - .1, 1580, 1000, tip[0] + 30, tip[1] - 10)) + chipA(t, MK("jtip") - .1, 1660, 1010, "TIP", 46, "#fff", "#8A5A1E")
    + LAB(leadA(t, MK("jcase") - .1, 820, 330, cas[0] + 60, cas[1] - 10)) + chipA(t, MK("jcase") - .1, 760, 300, "CASING", 46, "#fff", "#4A5A6A")
    + chipA(t, jt, 520, 690, "+ AND −", 50, P.sun) + sfxWord(t, jt + .3, 1640, 640, "GLOW!", { size: 80, d: 1.3, rot: 8 }); }
const SH_ZOOM = () => [
  /* 15 INSERT (the zoom opens on its full-frame insert): the parts laid out on the bench (ELECTRIC CIRCUIT pops) */
  { t0: SCN.zoom.t0, kind: "INS", subj: ["parts"], scene: "zoom", label: "INSERT: the real parts laid out on a wooden bench: a battery in its holder, crocodile-clip wires, a bulb in its holder, a lever switch (ELECTRIC CIRCUIT pops): PARTS, EACH WITH A JOB", render: (t) => shotParts(t) + HUD(t) },
  /* 16 INSERT: the battery close, red-traced: BATTERY, ENERGY SOURCE */
  { t0: kwCut("z101", "z102", "kwec"), kind: "INS", subj: ["battery"], scene: "zoom", label: "INSERT: the battery close, + and - marked, red-traced: BATTERY, ENERGY SOURCE, MAKES ELECTRICITY FLOW", render: (t) => shotBattery(t) + HUD(t) },
  /* 17 INSERT: the parts joined in one loop; WIRE, BULB, SWITCH lit in turn */
  { t0: gapCut("z102", "z103"), kind: "INS", subj: ["loop"], scene: "zoom", label: "INSERT: the parts joined in one loop on the board: WIRE, BULB, SWITCH lit in turn (the switch closes: CLICK!, the bulb lights; opens: CLICK!, dark)", render: (t) => shotLoop(t) + HUD(t) },
  /* 18 WIDE: the trio by the circuit board on its stand; Heart: Now look closely at the bulb. ZOOM IN! */
  { t0: gapCut("z103", "z104"), kind: "WIDE", subj: ["pip", "momo", "basil", "board"], scene: "zoom", label: "WIDE: the trio by the circuit board on its stand (closed, the bulb lit); Heart: Now look closely at the bulb. ZOOM IN!", render: (t) => shotBenchWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive into the bulb */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["bulb"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! into the bulb",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7);
      return zoomThrough(u, ...bulbOnStand(), shotBenchWide(t, { bare: 1 }), shotBulbParts(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["bulb-cut"], scene: "zoom", label: "INSERT: the cut-away bulb: the metal tip and the metal casing red-traced: TWO METAL CONTACTS, METAL TIP, METAL CASING", render: (t) => shotBulbParts(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["filament"], scene: "zoom", label: "INSERT: the thin metal filament inside the glass, red-traced from one contact to the other (FILAMENT pops): JOINS THE TIP AND THE CASING", render: (t) => shotFilament(t) + HUD(t) },
  { t0: kwCut("z106", "z107", "kwfil"), kind: "CU", subj: ["pip", "bulb"], scene: "zoom", label: "CLOSE-UP: Pip: Um... so both contacts must be joined? (the cut-away bulb beside him)", render: (t) => shotPipBulb(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "INS", subj: ["bulb-joined", "battery"], scene: "zoom", label: "INSERT: a wire clipped to the tip and one to the casing, the battery joined at + and -: the bulb glows (GLOW!)", render: (t) => shotJoin(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 23 WIDE: the stage: the lit circuit board on its stand, the trio (drawn nearest the shrink point first: Basil, Momo, Pip)
function shotRideWide(t) { return bg("daystage") + standLegs() + TF(STD.x, STD.y, STD.k, benchCircuit522(t, {}))
    + stageCast("basil", 790, 1050, 370, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 480, 1045, 350, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 190, 1040, 330, t, { poses: [[0, "pointing"]], look: 3 }); }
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
function shotFilRide(t) { return rideFil522(t, {}) + sfxWord(t, MK("rfil") - .2, 1500, 260, "GLOW!", { size: 80, d: 1.3, rot: 8 })
    + chipA(t, MK("rbat") - .1, 420, 170, "OUT OF THE BATTERY", 42, "#fff", "#1E4CA8") + chipA(t, MK("ralong") - .1, 960, 960, "ALONG THE WIRE", 42, "#fff", "#7A3A12") + chipA(t, MK("rfil") - .1, 1500, 960, "THROUGH THE FILAMENT", 42, P.sun); }
// 26 WIDE: the loop on a copper-brown ground: the dashes run on round the loop and back into the battery (ZIP!); a loop arrow ALL THE WAY ROUND
const LP = { x: 960, y: 560, k: 1.18 };
// fix 12 Dec: the arrow runs the SAME way as the dashes (out of + at the right of the battery, up, across the top, down the left, into -) and
// stops at the terminals (it used to run the other way round and through the battery)
function loopArrow(u) { const r = 330, a0 = 58, a1 = a0 - 296 * clamp(u), Q = []; for (let a = a0; a >= a1; a -= 6) Q.push([960 + r * 1.7 * Math.cos(a * R522), 560 + r * Math.sin(a * R522)]);
  if (Q.length < 2) return ""; const [x, y] = Q[Q.length - 1], an = Math.atan2(Q[Q.length - 1][1] - Q[Q.length - 2][1], Q[Q.length - 1][0] - Q[Q.length - 2][0]) / R522;
  return `<path d="${pl522(Q)}" stroke="${P.sun}" stroke-width="16" fill="none" stroke-linecap="round" opacity=".9"/><g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(an)})"><path d="M-10 -26 L26 0 L-10 26Z" fill="${P.sun}" stroke="${P.ink}" stroke-width="4"/></g>`; }
function shotLoopRide(t) { const a = clamp((t - MK("rway") + .3) / 1.6);
  return softGround("#5A2A10", "#7A3E1E", 261) + TF(LP.x, LP.y, LP.k, benchCircuit522(t, { v: 220, lt: { battery: pulse(t, MK("rback"), .05, 1.0) } })) + loopArrow(a)
    + sfxWord(t, MK("rback") - .1, 560, 900, "ZIP!", { size: 76, d: 1.1, rot: -8 }) + chipA(t, MK("rway") - .1, 960, 70, "ALL THE WAY ROUND", 48, P.sun); }
// 27 INSERT: the whole loop lit on a deep navy ground (no board): moving dashes all round (ELECTRIC CURRENT pops, then its label)
function shotCurrent(t) { const g = .6 + .2 * Math.sin(t * 5);
  return softGround("#141E46", "#22306A", 271) + `<g opacity="${n2(g)}">${TF(960, 560, 1.25, `<path d="${pl522(circPath522({}).loop)}" stroke="${P.sun}" stroke-width="54" fill="none" stroke-linejoin="round" opacity=".35"/>`)}</g>`
    + TF(960, 560, 1.25, benchCircuit522(t, { board: false, v: 200 })) + chipA(t, MK("kwcur") + 2.4, 960, 1010, "ELECTRIC CURRENT", 54, P.sun); }
// 28 TWO-SHOT: Basil and Pip on a dash by a stretch of the filament: the dashes going IN and coming OUT counted (as many out as in)
function shotInOut(t) { const t0 = gapCut("r105", "r106"), nIn = Math.max(0, Math.floor((t - t0 - .3) * 2.2)), nOut = Math.max(0, Math.floor((t - t0 - .3) * 2.2));
  const P = [[1000, 560], [1130, 500], [1240, 620], [1350, 500], [1460, 620], [1570, 500], [1700, 560]];
  return `<rect width="1920" height="1080" fill="#2E2236"/>` + glowAt522(1350, 560, 420, .7) + `<path d="M700 560 H1000 M1700 560 H2000" stroke="#7A3A12" stroke-width="60"/><path d="M700 560 H1000 M1700 560 H2000" stroke="#D98A4A" stroke-width="40"/>`
    + `<path d="${pl522(P)}" stroke="#FFB13B" stroke-width="30" fill="none" stroke-linejoin="round"/><path d="${pl522(P)}" stroke="#FFF6B0" stroke-width="10" fill="none" stroke-linejoin="round"/>`
    + dashes522(t, [[700, 560], [1000, 560]].concat(P.slice(1, -1), [[1700, 560], [2000, 560]]), { a: 1, sp: 110, v: 220, w: 16, len: 40 })
    + TF(800, 380, 1, tpill(0, 0, `IN: ${Math.min(nIn, 9)}`, 46, "#fff", "#1E4CA8", { w: 700 })) + TF(1640, 380, 1, tpill(0, 0, `OUT: ${Math.min(nOut, 9)}`, 46, "#fff", "#1F6A36", { w: 700 }))
    + TF(430, 960, 1, dash522(300))
    + stageCast("pip", 260, 930, 420, t, { look: 2, shadow: false, noreact: true, poses: [[0, "surprised"]] })
    + stageCast("basil", 580, 934, 450, t, { flip: true, look: 2, shadow: false, poses: [[0, "thinking"], [LA("r106") - .15, "sit"], [LB("r106") + .1, "arms_crossed"]] })
    + say("r106", 640, 180, t, { maxW: 520 }); }
// 29 MED: the trio wave goodbye from the dash (2-3 swings); Pip: phew! time to go!
function shotWave(t, o = {}) { const w0 = LA("r107") + .3, base = `<rect width="1920" height="1080" fill="#6A3010"/>` + streaks518(t, 100, 1000, 1, 18, "#F3B27A", 400);
  if (o.bare) return base;
  return base + TF(960, 900, 1, dash522(330)) + stageCast("pip", 700, 860, 330, t, { look: -2, shadow: false, poses: [[0, "sit"], [LB("r107") + .1, "cheer"]] })
    + stageCast("momo", 1010, 860, 340, t, { flip: true, look: -2, shadow: false, poses: [[0, "cheer"], ...waveOnce(w0)] })
    + stageCast("basil", 1300, 862, 360, t, { flip: true, look: -2, shadow: false, poses: [[0, "sit"], ...waveOnce(w0 + .3)] }) + say("r107", 960, 250, t, { maxW: 520 }); }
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
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["filament-ride"], scene: "ride", label: "WIDE: the flow dashes pour through the filament, which glows (GLOW!): OUT OF THE BATTERY, ALONG THE WIRE, THROUGH THE FILAMENT", away: 1, render: (t) => shotFilRide(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "WIDE", subj: ["loop-ride"], scene: "ride", label: "WIDE: the dashes run on round the loop and back into the battery (ZIP!): ALL THE WAY ROUND", away: 1, render: (t) => shotLoopRide(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "INS", subj: ["current"], scene: "ride", label: "INSERT: the whole loop lit with moving dashes on a deep navy ground (ELECTRIC CURRENT pops)", away: 1, render: (t) => shotCurrent(t) + HUD(t) },
  { t0: kwCut("r105", "r106", "kwcur"), kind: "TWO", subj: ["basil", "pip", "filament"], scene: "ride", label: "TWO-SHOT: Basil and Pip on a dash by the filament: IN and OUT counted, as many out as in; Basil: Round and round. Nothing gets used up. Noted.", away: 1, render: (t) => shotInOut(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "dash"], scene: "ride", label: "MEDIUM: the trio wave goodbye from the dash; Pip: Um... phew! Time to go!", away: 1, render: (t) => shotWave(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size on the stage */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [960, 600], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the stage` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "stage-back"], scene: "ride", label: "WIDE: back to size: the trio on the stage by the circuit board", render: (t) => shotBackSize(t) + HUD(t) },
];
