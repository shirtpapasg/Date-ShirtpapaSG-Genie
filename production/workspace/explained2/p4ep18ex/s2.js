// s2.js: P4 EP18 Explained: ZOOM IN! (Dr Binocs style: the dive onto the thermometer in the tap water; TEMPERATURE: how hot or cold
// something is (the three bowls); a THERMOMETER, in DEGREE CELSIUS (°C) (the scale and °C traced; THERMOMETER and DEGREE CELSIUS pop); the
// LABORATORY THERMOMETER (traced; BULB and RED LIQUID labelled; liquids and gases; LABORATORY THERMOMETER pops); the DIGITAL (37.0 °C, body
// temperature) | the INFRARED thermometer (its dot on a pan's surface, not touching); Momo: but HOW?; STEP 1 the bulb fully in the liquid,
// not touching the bowl; STEP 2 wait for the red liquid to stop (TICK-TICK... DING!); STEP 3 the eye level with the bottom of the curved
// surface (the close circle)), MARK SENTENCE CARD 1 (s3.js msCard), and THE RIDE UP THE RED LIQUID (The Magic School Bus: the Heat Wave
// shrink into the glass tube just above the bulb; "a very narrow tube"; into the warm water: the red liquid rises past 30, 35, 40 (WHOOSH!)
// and stops (DING!); into the iced water: it falls past 30, 20, 10 to 5 (WHEEE!); "Time to get out! POP!", the Heat Wave POP! back).
// Camera moves: the two of the episode (the ZOOM IN! dive, the Heat Wave shrink in). Every reading drawn is the reading said.
const TRS = "heat";   // the SHRINK / POP! transition style (../transitions.js): the theme map (TRANSITIONS.md): Heat (P4 EP18-22) -> Heat Wave
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const divider = `<path d="M960 170 V1000" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`;
const deskSrc = (t) => deskWide(t, { pipBehind: 1, pbx: 1150, th: 1, bp: [[0, "pointing"]], mp: [[0, "sit"]], pp: [[0, "pointing"]] });

// 16: TEMPERATURE: how hot or cold something is: the three bowls in a row on a cold-to-hot band (COLD ... HOT), each with its tag
function shotTemp(t) { const a = MK("zhot") - .2, b = MK("zcold") - .2;
  const band = `<defs><linearGradient id="e18Band" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2F7FD0"/><stop offset=".5" stop-color="#C8B8E8"/><stop offset="1" stop-color="#E8642A"/></linearGradient></defs><rect x="220" y="930" width="1480" height="46" rx="23" fill="url(#e18Band)" stroke="${P.ink}" stroke-width="5"/>`;
  return `<rect width="1920" height="1080" fill="#23305E"/>` + band + T(170, 966, "COLD", 40, "#9FDBFF", { a: "end" }) + T(1750, 966, "HOT", 40, "#FFB36B", { a: "start" })
    + bowlAt(t, 480, 860, .95, { kind: "iced", tag: "ICED", ph: 1 }) + bowlAt(t, 960, 860, .95, { kind: "tap", tag: "TAP WATER", ph: 2 }) + bowlAt(t, 1440, 860, .95, { kind: "warm", tag: "WARM", ph: 3 })
    + chip(t, LA("z102") - .1, 960, 200, "TEMPERATURE", 78, P.sun) + chip(t, a, 960, 360, "how HOT or COLD something is", 52, "#fff", "#9E1328"); }
// 17: the thermometer on a plain backdrop, upright, big: its scale and °C traced; THERMOMETER and DEGREE CELSIUS pop at the sides
function shotThermo(t) { const k = 1.02, X = 960, Y = 1010, a = MK("kwtherm") - .3, b = MK("kwdeg") - .2;
  return plainBackdrop({ c0: "#FFF8E6", c1: "#EED2A0" }) + TF(X, Y, k, thermoE18(t, { T: 30, k, numSize: 30, trace: { stem: clamp((t - a) / 1.0), scale: clamp((t - b) / .9) } }))
    + chip(t, b + .4, 1440, 940, "°C = degree Celsius", 52, "#fff", "#9E1328"); }
// 18: the LABORATORY THERMOMETER lying across, big: traced; BULB and RED LIQUID labelled (plain lines); liquids and gases
function shotLab(t) { const a = MK("kwlab") - .2, k = 1.65, X = 260, Y = 600, rot = 90, P0 = (u, v) => [X - v * k, Y + u * k];   // the thermometer turned on its side: the bulb at the left
  const bulb = P0(0, 0), liq = P0(-22, thY(10));
  return `<rect width="1920" height="1080" fill="#2B2A60"/><rect x="60" y="430" width="1800" height="340" rx="40" fill="#3A3A7A"/>`
    + `<g transform="translate(${X} ${Y}) rotate(${rot}) scale(${k})">${thermoE18(t, { T: 30, k, numSize: 22, trace: { stem: clamp((t - a) / 1.2) } })}</g>`
    + partTag(t, a + 1.0, 330, 900, "BULB", "", "#C2410C", bulb[0], bulb[1] + 70, { size: 48 })
    + partTag(t, a + 1.5, 700, 900, "RED LIQUID", "", "#B3121B", liq[0], liq[1] + 20, { size: 48 })
    + chip(t, MK("zliq") - .2, 1320, 900, "for LIQUIDS and GASES", 54, "#fff", "#1F5FD0"); }
// 19: side by side: the DIGITAL thermometer (37.0 °C: body temperature) | the INFRARED thermometer, its aiming dot on the pan's surface (it
// does not touch the pan)
function shotDigiIR(t) { const a = MK("zdig") - .2, b = MK("zinf") - .2, dot = (t > b + .5);
  let s = `<rect width="1920" height="1080" fill="#1E4A6E"/>` + `<rect x="50" y="200" width="880" height="700" rx="30" fill="#2C6A92"/><rect x="990" y="200" width="880" height="700" rx="30" fill="#2C6A92"/>`;
  s += TF(490, 540, 1.3, `<g transform="rotate(-8)">${digiE18(t)}</g>`) + chip(t, a, 490, 975, "DIGITAL THERMOMETER", 46, "#fff", "#1F5FD0") + chip(t, MK("zbody") - .2, 490, 780, "body temperature", 50, P.sun);
  s += TF(1560, 850, .68, panE18()) + TF(1200, 400, 1.15, irE18(t, { read: "45 °C" }));
  if (dot) s += `<path d="M1414 368 L1556 798" stroke="#FF4040" stroke-width="3" stroke-dasharray="10 12" opacity=".7"/><circle cx="1558" cy="804" r="${n2(11 + 2 * Math.sin(t * 8))}" fill="#FF3030" stroke="#fff" stroke-width="3"/>`;
  s += chip(t, b, 1430, 975, "INFRARED THERMOMETER", 46, "#fff", "#C2410C") + chip(t, MK("zsurf") - .2, 1230, 720, "a surface: it does not touch", 36, P.sun);
  return s + divider; }
// 21: STEP 1: the bulb fully in the liquid, not touching the bowl (the bulb traced; the gaps marked)
function shotStep1(t) { const a = MK("zbulb") - .2, k = 1.9, bx = 900, by = 1010;
  const r = thermoInBowl(t, bx, by, k, { th: { T: 30, trace: { bulb: clamp((t - a) / .8) } }, tk: .62, left: true });
  const b = bowlE18(t, { kind: "tap", ph: 1 });
  return `<rect width="1920" height="1080" fill="#16305A"/>` + TF(bx, by, k, b.back) + r.th + TF(bx, by, k, b.front) + r.stand
    + chip(t, LA("z107") - .1, 640, 120, "STEP 1: the bulb fully in the liquid", 56, P.sun) + chip(t, a + .9, 1520, 760, "not touching the bowl", 46, "#fff", "#1F5FD0"); }
// 22: STEP 2: the stem close: the red liquid creeps up, then stops (TICK-TICK... DING!)
function shotStep2(t) { const a = LA("z108") - .2, st = MK("zstop") + .5, T0 = 26, T1 = 30, u = clamp((t - a) / (st - a)), Tn = lerp(T0, T1, 1 - Math.pow(1 - u, 2.2)), D = 34;
  const c = thClose(t, 760, 560, D, Tn, { span: 12, moving: u < 1 ? 1 : 0, lit: t > st ? pulse(t, st, .02, .6) : 0 });
  return `<rect width="1920" height="1080" fill="#4A2A1C"/><rect x="420" y="40" width="680" height="1000" rx="40" fill="#5E3A26"/>` + c.svg
    + chip(t, a, 1350, 400, "STEP 2: wait", 64, P.sun) + chip(t, a + .6, 1350, 510, "until the red liquid stops", 46, "#fff", "#9E1328")
    + sfxWord(t, a + .9, 1250, 700, "TICK-TICK...", { size: 62, d: 1.8, rot: -6, col: "#fff" }) + sfxWord(t, st, 1350, 700, "DING!", { size: 96, d: 1.0, rot: 6 })
    + (t > st + .2 ? chip(t, st + .2, 1350, 920, "it STOPPED", 56, "#fff", "#1F8A4C") : ""); }
// 23: STEP 3: the eye level with the bottom of the curved surface: the stem at the left, an eye at that level, a straight sight line; the
// curved surface magnified in a close circle at the right (its bottom traced); EYE LEVEL
function shotStep3(t) { const a = MK("zeye") - .2, b = MK("zcurv") - .2, D = 30, c = thClose(t, 520, 600, D, 30, { span: 13 }), ey = c.Y;
  let s = `<rect width="1920" height="1080" fill="#3A2466"/>` + c.svg;
  s += (t > a ? `<path d="M${n2(c.bx - 10)} ${n2(ey)} H200" stroke="#FFF3B0" stroke-width="7" stroke-dasharray="18 12"/>` + TF(150, ey, 1.05, `<g transform="scale(-1 1)">${eyeE11(t, 1, { look: 14 })}</g>`) : "");
  // the close circle: the bore's top 7x
  const CX = 1360, CY = 560, R = 330, cid = e18id("cc"), bw = 230, m = 70, bx = CX - bw / 2, yy = CY + 20;
  s += `<line x1="${n2(c.bx + c.bw / 2)}" y1="${n2(ey)}" x2="${CX - R}" y2="${CY}" stroke="#fff" stroke-width="5" opacity=".6"/>`
    + `<clipPath id="${cid}"><circle cx="${CX}" cy="${CY}" r="${R}"/></clipPath><circle cx="${CX}" cy="${CY}" r="${R}" fill="#F7FBFF"/><g clip-path="url(#${cid})">`
    + `<path d="M${bx} ${CY + R} V${yy - m} Q${CX} ${yy + m * .9} ${bx + bw} ${yy - m} V${CY + R}Z" fill="url(#e18Red)"/><path d="M${bx} ${CY - R} V${CY + R} M${bx + bw} ${CY - R} V${CY + R}" stroke="#7FA9C4" stroke-width="8"/>`
    + `<path d="M${bx + bw + 20} ${yy} h120" stroke="${P.ink}" stroke-width="10" stroke-linecap="round"/>`
    + `<path d="M${CX - R} ${yy} H${CX + R}" stroke="#FFF3B0" stroke-width="5" stroke-dasharray="16 12" opacity="${t > a ? 1 : 0}"/>` + `</g><circle cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="${P.ink}" stroke-width="12"/>`
    + redTrace(`M${bx + 70} ${yy - 2} H${bx + bw - 70}`, clamp((t - b) / .7), 9);
  s += chip(t, LA("z109") - .1, 960, 110, "STEP 3: eye level", 62, P.sun) + chip(t, b + .3, 1360, 960, "the BOTTOM of the curved surface", 46, "#fff", "#9E1328")
    + (t > MK("zread") - .2 ? chip(t, MK("zread") - .2, 520, 990, "30 °C", 64, P.sun) : "");
  return s; }
// a buddy's reaction close-up: back at the Help Desk (blurred: depth of field)
const zoomCU = (t, who, x, y, h, o = {}) => deskCU(o.wx || 960, 2.0, 4) + stageCast(who, x, y, h, t, { poses: [[0, "sit"]], ...o });

const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the trio at the Help Desk, the thermometer on its stand in the tap water; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "desk"], scene: "zoom", label: "WIDE: the trio at the Help Desk, the thermometer in the tap water; Heart: ZOOM IN!", render: (t) => deskSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the thermometer in the tap water */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["thermometer"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the thermometer in the tap water",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, deskSrc(t), shotTemp(MK("move") + .7)) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["temperature"], scene: "zoom", label: "INSERT: TEMPERATURE: how hot or cold something is (the three bowls, COLD ... HOT)", render: (t) => shotTemp(t) + HUD(t) },
  { t0: gapCut("z102", "z103"), kind: "INS", subj: ["thermometer-scale"], scene: "zoom", label: "INSERT: a thermometer, its scale and °C traced (THERMOMETER and DEGREE CELSIUS pop)", render: (t) => shotThermo(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["lab-thermometer"], scene: "zoom", label: "INSERT: the LABORATORY THERMOMETER traced; BULB and RED LIQUID labelled; liquids and gases", render: (t) => shotLab(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["digital-infrared"], scene: "zoom", label: "INSERT: DIGITAL (37.0 °C, body temperature) | INFRARED (the dot on a pan's surface, not touching)", render: (t) => shotDigiIR(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but HOW do we read it properly? (thinking)",
    render: (t) => zoomCU(t, "momo", 1300, 1430, 1250, { flip: true, look: -2, wx: 760, poses: [[0, "thinking"], [LB("z106") + .05, "pointing"]] }) + say("z106", 640, 300, t, { maxW: 640 }) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["step1"], scene: "zoom", label: "INSERT: STEP 1: the bulb fully in the liquid, not touching the bowl (the bulb traced)", render: (t) => shotStep1(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "INS", subj: ["step2"], scene: "zoom", label: "INSERT: STEP 2: the red liquid creeps up and stops (TICK-TICK... DING!)", render: (t) => shotStep2(t) + HUD(t) },
  { t0: gapCut("z108", "z109"), kind: "INS", subj: ["step3"], scene: "zoom", label: "INSERT: STEP 3: eye level with the bottom of the curved surface (the close circle)", render: (t) => shotStep3(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 26 WIDE: the thermometer in the tap water close on the desk, the trio small beside it on the desk top (Heart: shrink!)
const RW0 = { bx: 860, by: 930, k: 1.55 };   // (the tap-water tag stands to the side of the bulb)
function shotRideWide(t) { const r = thermoInBowl(t, RW0.bx, RW0.by, RW0.k, { th: { T: 30 }, left: false, tk: .62 }), b = bowlE18(t, { kind: "tap", tag: "TAP WATER", tagX: -150, ph: 1 });
  return deskCU(900, 2.2, 6) + `<rect x="-20" y="${RW0.by - 6}" width="1960" height="40" rx="8" fill="#E9E2D4" stroke="#A39B8C" stroke-width="5"/><rect x="-20" y="${RW0.by + 30}" width="1960" height="200" fill="#2E8C85" stroke="${P.ink}" stroke-width="5"/>`
    + TF(RW0.bx, RW0.by, RW0.k, b.back) + r.th + TF(RW0.bx, RW0.by, RW0.k, b.front) + r.stand
    + stageCast("momo", 1420, RW0.by + 4, 250, t, { flip: true, poses: [[0, "surprised"]], look: -3 }) + stageCast("basil", 1620, RW0.by + 4, 260, t, { flip: true, poses: [[0, "pointing"]], look: -3 }) + stageCast("pip", 1800, RW0.by + 4, 240, t, { flip: true, poses: [[0, "thinking"]], look: -3 }); }
const ridePt = () => { const r = thermoInBowl(0, RW0.bx, RW0.by, RW0.k, { th: { T: 30 }, tk: .62 }); return [r.cx + TH.bx * r.kk, r.cy - 70 * r.kk]; };
// the reading at the liquid's top during the ride: 30 in the tap water; up to 40 in the warm water (r103), down to 5 in the iced (r105)
function rideT(t) { const up0 = MK("rwarm") + .2, up1 = MK("r40") - .1, dn0 = MK("riced") + .2, dn1 = MK("r5") - .1;
  if (t < up0) return 30; if (t < up1) return lerp(30, 40, eio(clamp((t - up0) / (up1 - up0)))); if (t < dn0) return 40; if (t < dn1) return lerp(40, 5, eio(clamp((t - dn0) / (dn1 - dn0)))); return 5; }
const rideOut = (t) => t < MK("rwarm") - .3 ? "tap" : t < MK("riced") - .3 ? "warm" : "iced";
// the riders on the liquid's top (the middle of the curve at y Y): x positions, heights
const riders18 = (t, Y, xs, h, o = {}) => stageCast("momo", xs[0], Y + 6, h, t, { poses: o.mp || [[0, "sit"]], look: 3, ...(o.mo || {}) }) + stageCast("pip", xs[1], Y + 6, h * .97, t, { poses: o.pp || [[0, "sit"]], ...(o.po || {}) }) + stageCast("basil", xs[2], Y + 6, h * 1.02, t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3, ...(o.bo || {}) });
// 27 MED: the trio squeezed in the tube, standing on the top of the red liquid (30, the tap water); Pip: a very narrow tube
function shotInTube(t) { const Y = 840; return tubeWorld(t, { l: 560, r: 1360, Y, D: 70, T: rideT(t), out: "tap" }) + riders18(t, Y, [760, 960, 1160], 300, { pp: [[0, "thinking"]], mp: [[0, "surprised"]], bp: [[0, "surprised"]] }); }
// 28 WIDE: up the tube in the warm water: the scale scrolls past 30, 35, 40 (WHOOSH!)
function shotRise(t) { const Y = 780; return tubeWorld(t, { l: 720, r: 1200, Y, D: 48, T: rideT(t), out: rideOut(t) }) + riders18(t, Y, [840, 960, 1080], 170, { mp: [[0, "sit"], [MK("rrise") - .3, "cheer"], [MK("rrise") + 1.1, "sit"]], po: { achieved: true }, mo: { achieved: true }, pp: [[0, "sit"], [MK("rrise") - .1, "cheer"], [MK("rrise") + 1.3, "sit"]], bp: [[0, "surprised"]] })
  + sfxWord(t, MK("rrise") - .1, 420, 360, "WHOOSH!", { size: 92, d: 1.4, rot: -8 }); }
// 29 TWO: Basil and Momo at the 40 mark, the red liquid still (DING!)
function shotForty(t) { const Y = 900; return tubeWorld(t, { l: 380, r: 1300, Y, D: 80, T: rideT(t), out: "warm" }) + stageCast("momo", 640, Y + 6, 420, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("basil", 1010, Y + 6, 440, t, { flip: true, look: -2, poses: [[0, "sit"], [LB("r104") + .1, "cheer"]], achieved: true })
  + sfxWord(t, MK("rstop") + .1, 360, 300, "DING!", { size: 96, d: 1.0, rot: 6 }) + say("r104", 760, 200, t, { maxW: 560 }); }
// 30 WIDE: down the tube in the iced water: past 30, 20, 10 (WHEEE!)
function shotFall(t) { const Y = 300; return tubeWorld(t, { l: 720, r: 1200, Y, D: 48, T: rideT(t), out: "iced" }) + riders18(t, Y, [840, 960, 1080], 170, { mp: [[0, "sit"], [MK("rfall") - .3, "cheer"], [MK("rfall") + 1.1, "sit"]], pp: [[0, "surprised"]], bp: [[0, "sit"], [MK("rfall") - .1, "cheer"], [MK("rfall") + 1.3, "sit"]], bo: { achieved: true }, mo: { achieved: true } })
  + sfxWord(t, MK("rfall") - .1, 540, 760, "WHEEE!", { size: 92, d: 1.4, rot: 8, col: "#BFE6FF" }); }
// 31 MED: the trio at 5, shivering (a fast little shake), grinning; Momo: five degrees! Brrr!
function shotFive(t) { const Y = 880, sh = (i) => ({ rock: 1.2 }); return tubeWorld(t, { l: 520, r: 1400, Y, D: 70, T: 5, out: "iced" }) + riders18(t, Y, [1200, 960, 720], 330, { mo: { rock: 1.4, flip: true, look: -3 }, po: { rock: 1.2 }, bo: { rock: 1.3, flip: false, look: 3 }, mp: [[0, "sit"], [LB("r106") + .05, "cheer"]] }) + say("r106", 960, 200, t, { maxW: 620 })
  + sfxWord(t, MK("rbrr") + .1, 1580, 560, "BRRR!", { size: 84, d: 1.2, rot: 8, col: "#BFE6FF" }); }
// 32 MED: the trio at 5 wave goodbye to the tube: "Time to get out! POP!" (the kit's POP! back follows his "POP!")
function shotBye(t) { const Y = 760; return tubeWorld(t, { l: 720, r: 1200, Y, D: 44, T: 5, out: "iced" }) + riders18(t, Y, [1090, 960, 830], 190, { mo: { flip: true, look: -3 }, bo: { flip: false, look: 3 }, mp: [[0, "sit"], ...waveOnce(LA("r107") + .1)], bp: [[0, "sit"], ...waveOnce(LA("r107") + .3)], pp: [[0, "pointing"]] }); }
// the POP! back's destination: the Help Desk wide, the trio at full size
const popDst = (t) => deskWide(t, { pipFront: 1, px: 1250, mx: 1500, th: 1, bp: [[0, "cheer"], [MK("popmove") + TRX.dur(TRS, "pop") + .6, "sit"]], bo: { achieved: true }, mp: [[0, "sit"]], pp: [[0, "sit"]] });

const SH_RIDE = () => [
  /* 26 WIDE (the ride opens on its wide): the thermometer in the tap water close, the trio small on the desk (Heart: shrink!) */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "thermometer"], scene: "ride", label: "WIDE: the thermometer in the tap water close, the trio small on the desk (Heart: shrink!)", away: 1, render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Heat Wave SHRINK in (the transition kit, ../transitions.js: the trio float into the glass tube just above the bulb) */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: shotInTube, at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into the glass tube just above the bulb` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["momo", "pip", "basil", "tube"], scene: "ride", label: "MEDIUM: the trio squeezed in the glass tube on the red liquid; Pip: a very narrow tube", away: 1, render: (t) => shotInTube(t) + say("r102", 960, 200, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["tube-rise"], scene: "ride", label: "WIDE: into the warm water: the trio carried up past 30, 35, 40 (WHOOSH!)", away: 1, render: (t) => shotRise(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["basil", "momo"], scene: "ride", label: "TWO-SHOT: Basil and Momo at the 40 mark, the red liquid still (DING!)", away: 1, render: (t) => shotForty(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["tube-fall"], scene: "ride", label: "WIDE: into the iced water: the trio slide down past 30, 20, 10 (WHEEE!)", away: 1, render: (t) => shotFall(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "MED", subj: ["momo", "pip", "basil", "five"], scene: "ride", label: "MEDIUM: the trio at the 5 mark, shivering, grinning (BRRR!)", away: 1, render: (t) => shotFive(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "WIDE", subj: ["momo", "pip", "basil", "bye"], scene: "ride", label: "WIDE: the trio small at the 5 mark wave goodbye to the tube; Pip: Time to get out! POP!", away: 1, render: (t) => shotBye(t) + say("r107", 960, 420, t, { maxW: 520 }) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size at the Help Desk */
  TRX.shot("pop", TRS, MK("popmove"), { src: shotBye, dst: popDst, from: [1337, 330], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size at the Help Desk` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["momo", "basil", "pip", "desk"], scene: "ride", label: "WIDE: back to size at the Help Desk", away: 1, render: (t) => popDst(t) + HUD(t) },
];
