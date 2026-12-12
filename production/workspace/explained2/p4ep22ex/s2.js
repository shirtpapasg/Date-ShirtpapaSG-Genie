// s2.js: P4 EP22 Explained: ZOOM IN! (Dr Binocs style: the dive onto the metal ball and ring on its stand; cold, the ball passes through
// the ring (CLINK!), red traces round the ball and the hole; a clamp holds the ball over a lab burner's flame, heat lines into it (FWOOM!);
// the hot ball rests on the ring, too big to pass (CLUNK!), its new outline red-traced: EXPAND pops; the cold outline (dashed) inside the
// hot one: EXPANSION pops; Momo: but does it get heavier?; the balance, cold 120 g | hot 120 g (the readings red-traced: the same mass);
// the ball cooled in cold water (FSSSS!), then slipping through the ring again (CLINK!); the outline back to its cold size: CONTRACT and
// CONTRACTION pop) and THE RIDE INTO A FLASK OF AIR (The Magic School Bus: the Heat Wave shrink into the flask (a balloon over its mouth)
// on a tray of hot water; Pip: the air is getting warm; the warm air swells up into the neck and the balloon inflates (SWOOSH!); Basil and
// Momo carried up inside the growing balloon; off the hot water, the flask cools, the air contracts; the balloon goes floppy round the
// trio (FLOP!); "Time to get out! POP!"; the Heat Wave POP! back). Camera moves: the two of the episode (the ZOOM IN! dive, the Heat Wave
// shrink in).
const TRS = "heat";   // the SHRINK / POP! transition style (../transitions.js): the theme map (TRANSITIONS.md): Heat (P4 EP18-22) -> Heat Wave
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const divider = `<path d="M960 170 V1000" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`;
const deskSrc = (t) => deskWide(t, { props: "ring", bp: [[0, "sit"]], mp: [[0, "sit"]], pp2: [[0, "thinking"]] });
// a circle traced in red as two half arcs (a whole-circle arc is undefined in SVG)
const circTrace = (x, y, r, u, w = 9) => redTrace(`M${n2(x - r)} ${n2(y)} A${n2(r)} ${n2(r)} 0 0 1 ${n2(x + r)} ${n2(y)} A${n2(r)} ${n2(r)} 0 0 1 ${n2(x - r)} ${n2(y)}`, u, w);
const ellTrace = (x, y, rx, ry, u, w = 9) => redTrace(`M${n2(x - rx)} ${n2(y)} A${n2(rx)} ${n2(ry)} 0 0 1 ${n2(x + rx)} ${n2(y)} A${n2(rx)} ${n2(ry)} 0 0 1 ${n2(x - rx)} ${n2(y)}`, u, w);
// the ring on its stand at screen (x, foot y), scale k, and the ball at ball centre (bx, by) (screen), radius r (world), hot 0..1
function ringScene(t, x, y, k, by, r, hot = 0, o = {}) { const ry = y - RY22 * k;
  return TF(x, y, k, standE22()) + TF(x, ry, k, ringBackE22(0, 0)) + (o.chain === false ? "" : TF(x, 0, k, chainE22(0, -40, (by - r * k) / k)))
    + TF(x, by, k, ballE22(r, { hot })) + TF(x, ry, k, ringFrontE22(0, 0)); }
// 15: cold, the ball on its chain passes down through the ring (CLINK!); red traces round the ball, then the hole
function shotPass(t) { const x = 1060, y = 1020, k = 1.15, ry = y - RY22 * k, u = clamp((t - MK("zpass") + .5) / 1.6), by = lerp(ry - 230, ry + 250, eio(u));
  return plainBackdrop({ c0: "#F4FAFF", c1: "#C7DDF0" }) + ringScene(t, x, y, k, by, BALLC)
    + (t > MK("zring") ? ellTrace(x, ry, (RING22.R - RING22.sw / 2) * k, (RING22.ry - 6) * k, clamp((t - MK("zring")) / .6), 8) : "")
    + (t > MK("zcold") ? circTrace(x, by, BALLC * k + 12, clamp((t - MK("zcold")) / .6), 8) : "")
    + chip(t, LA("z102") + .2, 420, 300, "METAL BALL", 50, "#fff", "#4E5965") + chip(t, MK("zring") - .1, 420, 420, "METAL RING", 50, "#fff", "#4E5965")
    + chip(t, MK("zcold") - .1, 420, 820, "COLD: it passes through", 46, P.sun) + sfxWord(t, MK("zpass") + .3, 1560, 520, "CLINK!", { size: 88, d: 1.2, rot: 8 }); }
// 16: a clamp holds the ball by its chain over a lab burner's flame (dark backdrop); heat lines from the flame into the ball (FWOOM!)
function shotFlame(t) { const bx = 820, fy = 1030, k = 1.25, [, ty] = flameTip(bx, fy, k), r = BALLC * 1.25, by = ty - r + 10, a = MK("zgains") - .2, hot = clamp((t - a) / 2.5);
  return `<rect width="1920" height="1080" fill="#22305A"/><rect x="0" y="1000" width="1920" height="80" fill="#3E4450"/>`
    + `<rect x="1440" y="140" width="30" height="880" rx="10" fill="#8E9AA8" stroke="${P.ink}" stroke-width="6"/><rect x="1330" y="1000" width="300" height="34" rx="10" fill="#59616B" stroke="${P.ink}" stroke-width="6"/>`
    + `<path d="M1440 200 H${bx + 30}" stroke="${P.ink}" stroke-width="30" stroke-linecap="round"/><path d="M1440 200 H${bx + 30}" stroke="#B9C3CD" stroke-width="16" stroke-linecap="round"/><rect x="${bx - 40}" y="170" width="80" height="60" rx="10" fill="#59616B" stroke="${P.ink}" stroke-width="6"/>`
    + chainE22(bx, 230, by - r) + TF(bx, fy, k, bunsenE22(t)) + TF(bx, by, 1, ballE22(r, { hot }))
    + [-1, 0, 1].map((i) => HL21(t, bx + i * 60, ty + 70, bx + i * 46, by + r * .35, { w: 12, amp: 9, wl: 30, ph: i * 1.5, u: clamp((t - a) / .8 - Math.abs(i) * .15) })).join("")
    + chip(t, MK("zflame") - .1, 1450, 640, "CLAMP", 44, "#fff", "#4E5965") + chip(t, MK("zgains") - .1, 400, 380, "the ball GAINS HEAT", 50, P.sun)
    + sfxWord(t, MK("zflame") + .05, 540, 660, "FWOOM!", { size: 80, d: 1.3, rot: -6 }); }
// 17: the hot ball rests on the ring, too big to pass (CLUNK!); its outline red-traced; EXPAND pops (centre left)
function shotStuck(t) { const x = 1180, y = 1180, k = 1.45, ry = y - RY22 * k, r = BALLH, by = ry - 46 * k;
  return plainBackdrop({ c0: "#FFF3E6", c1: "#F2B58A" }) + ringScene(t, x, y, k, by, r, 1, { chain: true })
    + (t > MK("zstuck") + .2 ? circTrace(x, by, r * k + 12, clamp((t - MK("zstuck") - .2) / .7), 9) : "")
    + chip(t, MK("zstuck") - .1, 1180, 980, "HOT: too big to pass", 48, P.sun)
    + sfxWord(t, MK("zstuck") + .05, 1600, 560, "CLUNK!", { size: 88, d: 1.3, rot: 7 }); }
// 18: the ball big (a deep blue backdrop): its cold outline (thin, dashed) inside its hot outline (red): VOLUME INCREASES; EXPANSION pops
function shotExpansion(t) { const x = 1240, y = 600, k = 3.6;
  return `<rect width="1920" height="1080" fill="#1E3F66"/>` + TF(x, y, k, ballE22(BALLH, { hot: .8 }))
    + `<circle cx="${x}" cy="${y}" r="${n2(BALLC * k)}" fill="none" stroke="#fff" stroke-width="8" stroke-dasharray="22 16"/>`
    + circTrace(x, y, BALLH * k + 8, clamp((t - LA("z105") - .1) / .8), 10)
    + chip(t, LA("z105") + .2, 1240, 140, "hot outline", 40, "#fff", TRACE_RED) + chip(t, LA("z105") + .5, 1240, 600, "cold outline", 40, "#fff", "#2F6FA8")
    + chip(t, MK("zvol") - .1, 420, 960, "VOLUME INCREASES", 52, P.sun); }
// 19: Momo close (the Help Desk blurred), thinking: but does the ball get heavier?
function shotMomoQ(t) { return deskCU(760) + deskTop(1000) + TF(560, 1000, .9, standE22() + ringBackE22(0, -RY22) + TF(0, -RY22 - 46, 1, ballE22(BALLH, { hot: 1 })) + ringFrontE22(0, -RY22))
  + stageCast("momo", 1320, 1430, 1250, t, { flip: true, look: -2, poses: [[0, "thinking"]] }) + say("z106", 1100, 240, t, { maxW: 600 }); }
// 20: side by side: the ball on an electronic balance, COLD 120 g | HOT 120 g (the readings red-traced): the mass stays the same
function shotBalance(t) { const a = MK("zmass") - .2, on = (hot) => TF(0, -BALLC * .9, .9, ballE22(BALLC, { hot }));
  const one = (x, hot, t0) => TF(x, 900, 1.1, ebalE10(t, { read: 120, on: on(hot), k: 1.1, trace: { digits: clamp((t - t0) / .6) } }));
  return `<rect width="1920" height="1080" fill="#2A2266"/><rect x="40" y="150" width="900" height="890" rx="30" fill="#3E3275"/><rect x="980" y="150" width="900" height="890" rx="30" fill="#3E3275"/>`
    + one(490, 0, a) + one(1430, 1, a + .3)
    + chip(t, LA("z107") + .1, 490, 260, "COLD BALL", 48, "#fff", "#2F6FA8") + chip(t, LA("z107") + .3, 1430, 260, "HOT BALL", 48, "#fff", "#C2410C")
    + chip(t, MK("zmass") + .1, 960, 1010, "the SAME MASS", 50, P.sun) + chip(t, MK("zonly") - .1, 960, 160, "only the VOLUME changes", 44, "#fff") + divider; }
// 21: the hot ball dunked in a beaker of cold water (FSSSS!, the left), then slipping through the ring again (CLINK!, the right)
function shotDunk(t) { const a = LA("z108"), bk = beakerE22(t), bx = 500, by0 = 1010, dip = eio(clamp((t - a) / .8)), cool = clamp((t - a - .6) / 1.6), ballY = lerp(560, by0 + BKWL - 10, dip);
  const s2 = MK("zslips") - .4, u = clamp((t - s2) / 1.4), x = 1430, y = 1030, k = .8, ry = y - RY22 * k, rr = BALLC, by = lerp(ry - 200, ry + 220, eio(u));
  return `<rect width="1920" height="1080" fill="#DDEFF9"/><rect x="980" y="0" width="940" height="1080" fill="#F4FAFF"/>`
    + TF(bx, by0, 1, bk.back) + chainE22(bx, 0, ballY - BALLH) + TF(bx, ballY, 1, ballE22(lerp(BALLH, BALLC, cool), { hot: 1 - cool })) + TF(bx, by0, 1, bk.front)
    + (t > a + .5 && t < a + 3 ? [0, 1, 2, 3].map((i) => { const q = ((t * 1.6 + i * .25) % 1); return `<circle cx="${n2(bx - 50 + i * 34)}" cy="${n2(by0 + BKWL - 10 - 90 * q)}" r="${n2(8 + 6 * q)}" fill="#fff" stroke="#5E95B8" stroke-width="3" opacity="${n2(1 - q)}"/>`; }).join("") : "")
    + ringScene(t, x, y, k, by, rr, 0) + chip(t, MK("zcools") - .1, 500, 200, "it LOSES HEAT", 48, "#fff", "#2F6FA8")
    + sfxWord(t, a + .5, 760, 380, "FSSSS!", { size: 80, d: 1.4, rot: -6 }) + sfxWord(t, MK("zslips") + .3, 1700, 560, "CLINK!", { size: 76, d: 1.2, rot: 8 }) + divider; }
// 22: the ball big (a teal backdrop): the hot outline (grey, dashed) and the ball back at its cold size, red-traced: VOLUME DECREASES;
// CONTRACT and CONTRACTION pop (centre left)
function shotContract(t) { const x = 1300, y = 620, k = 3.4, u = eio(clamp((t - LA("z109") + .2) / 1.2)), r = lerp(BALLH, BALLC, u);
  return `<rect width="1920" height="1080" fill="#0F5E6E"/>` + TF(x, y, k, ballE22(r, { hot: 0 }))
    + `<circle cx="${x}" cy="${y}" r="${n2(BALLH * k)}" fill="none" stroke="#DDE6EE" stroke-width="7" stroke-dasharray="20 16"/>`
    + (u > .95 ? circTrace(x, y, BALLC * k + 8, clamp((t - LA("z109") - 1.1) / .7), 10) : "")
    + chip(t, LA("z109") + 1.0, 1300, 1000, "VOLUME DECREASES", 50, P.sun); }
const SH_ZOOM = () => [
  /* 14 WIDE (the zoom opens on its wide): the trio at the Help Desk, the ball and ring on its stand on the desk; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "desk"], scene: "zoom", label: "WIDE: the trio at the Help Desk, the ball and ring on its stand on the desk; Heart: ZOOM IN!", render: (t) => deskSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the ring */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["ball-ring"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the metal ball and ring",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, deskSrc(t), shotPass(MK("move") + .7)) + sfxWord(t, MK("move") + .02, 1350, 260, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["ball-pass"], scene: "zoom", label: "INSERT: cold, the ball passes through the ring (CLINK!); red traces round the ball and the hole", render: (t) => shotPass(t) + HUD(t) },
  { t0: gapCut("z102", "z103"), kind: "INS", subj: ["ball-flame"], scene: "zoom", label: "INSERT: a clamp holds the ball over a lab burner's flame, heat lines into the ball (FWOOM!)", render: (t) => shotFlame(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["ball-stuck"], scene: "zoom", label: "INSERT: the hot ball rests on the ring, too big to pass (CLUNK!), red-traced (EXPAND pops)", render: (t) => shotStuck(t) + HUD(t) },
  { t0: gapCut("z104", "z105", .93), kind: "INS", subj: ["ball-expansion"], scene: "zoom", label: "INSERT: the cold outline inside the hot outline, red-traced: VOLUME INCREASES (EXPANSION pops)", render: (t) => shotExpansion(t) + HUD(t) },
  { t0: gapCut("z105", "z106", .93), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo beside the hot ball on its ring: but does the ball get heavier?", render: (t) => shotMomoQ(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["balance"], scene: "zoom", label: "INSERT: side by side: the ball on a balance, cold 120 g | hot 120 g (the readings red-traced)", render: (t) => shotBalance(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "INS", subj: ["ball-dunk"], scene: "zoom", label: "INSERT: the ball dunked in cold water (FSSSS!), then slipping through the ring (CLINK!)", render: (t) => shotDunk(t) + HUD(t) },
  { t0: gapCut("z108", "z109"), kind: "INS", subj: ["ball-contract"], scene: "zoom", label: "INSERT: the ball back to its cold size, red-traced: VOLUME DECREASES (CONTRACT and CONTRACTION pop)", render: (t) => shotContract(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 23 WIDE: the flask (a floppy balloon over its mouth) on the tray of hot water on the desk, the trio small beside it (Heart: shrink!)
const RW0 = { x: 1120, ty: 960, k: 1.0 };
function flaskOnTray(t, x, y, k, o = {}) { const tr = trayE22(t, o); return TF(x, y, k, tr.back + `<g transform="translate(0 -20)">${flaskE22(t, o)}</g>` + tr.front); }
function shotRideWide(t) { return deskCU(900, 2.2, 6) + deskTop(RW0.ty + 20)
    + flaskOnTray(t, RW0.x, RW0.ty + 20, RW0.k, { inf: 0, glow: 0 })
    + stageCast("pip", 150, RW0.ty + 24, 230, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 390, RW0.ty + 24, 240, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("basil", 690, RW0.ty + 24, 250, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => [RW0.x, RW0.ty - 120 * RW0.k];
// 24 MED: inside the flask: the glass walls, the neck far above, the air glowing warm; the trio on the flask's floor
function shotInside(t) { return flaskInE22(t, { glow: .35 + .4 * clamp((t - MK("shrinkmove") - 1.8) / 3) })
    + stageCast("pip", 760, FLR + 4, 360, t, { poses: [[0, "thinking"]], look: 2 }) + stageCast("momo", 1080, FLR + 4, 360, t, { flip: true, poses: [[0, "surprised"]], look: -2 }) + stageCast("basil", 1360, FLR + 4, 370, t, { flip: true, poses: [[0, "sit"]], look: -2 })
    + chip(t, MK("rwarm") - .1, 400, 560, "AIR", 56, "#fff", "#2F6FA8"); }
// 25 WIDE: the flask big on the tray of hot water (cut away): the warm air swells up into the neck, the balloon fills (SWOOSH!); the trio
// inside (too small to show here: the next shot rides with them)
function shotSwell(t) { const a = LA("r103"), u = eio(clamp((t - a) / 3.2)), x = 760, y = 1050, k = 1.15;
  return `<rect width="1920" height="1080" fill="#FFE7CF"/><rect x="0" y="1000" width="1920" height="80" fill="#E2C9A6"/>` + flaskOnTray(t, x, y, k, { inf: u, glow: .4 + .6 * u, tag: true })
    + [-1, 1].map((i) => HL21(t, x + i * 230, y - 70, x + i * 130, y - 150, { w: 12, amp: 8, wl: 30, ph: i * 1.4, u: clamp((t - a) / .9) })).join("")
    + `<path d="M${x} ${n2(y - 300)} V${n2(lerp(y - 330, y - 560, u))}" stroke="${P.ink}" stroke-width="22" stroke-linecap="round"/><path d="M${x} ${n2(y - 300)} V${n2(lerp(y - 330, y - 560, u))}" stroke="#FF8A2A" stroke-width="12" stroke-linecap="round"/><path d="M${x - 26} ${n2(lerp(y - 310, y - 540, u))} L${x} ${n2(lerp(y - 345, y - 575, u))} L${x + 26} ${n2(lerp(y - 310, y - 540, u))}" fill="none" stroke="${P.ink}" stroke-width="8" stroke-linejoin="round"/>`

    + chip(t, MK("rexp") - .1, 1400, 620, "the AIR EXPANDS", 52, P.sun) + chip(t, MK("rspace") - .1, 1400, 760, "it takes up MORE SPACE", 44, "#fff", "#C2410C")
    + sfxWord(t, MK("rexp") + .2, 1260, 420, "SWOOSH!", { size: 88, d: 1.4, rot: -7 }); }
// 26 TWO: inside the balloon as it fills: Basil and Momo carried up (UP WE GO!)
function shotUp(t) { const a = LA("r104") - .3, u = eio(clamp((t - a) / 2.6));
  return balloonInE22(t, { inf: .5 + .5 * u }) + stageCast("momo", 760, lerp(1060, 760, u), 380, t, { poses: [[0, "cheer"]], achieved: true, rock: 2 }) + stageCast("basil", 1180, lerp(1080, 720, u), 400, t, { flip: true, look: -2, poses: [[0, "sit"]], rock: 2 })
    + [0, 1].map((i) => HL21(t, 960 + (i ? 120 : -120), 1060, 960 + (i ? 90 : -90), lerp(980, 640, u), { w: 12, amp: 9, wl: 40, ph: i * 2 })).join("")
    + chip(t, MK("rinfl") - .1, 1480, 960, "the balloon INFLATES", 46, "#fff", "#A8141E"); }
// 27 WIDE: the flask off the tray, on the cool desk top (a cool blue room): the glow shrinks back down, the balloon goes limp
function shotCool(t) { const a = MK("roff") - .3, u = eio(clamp((t - a) / 3.6)), x = 980, y = 1010, k = 1.15;
  return `<rect width="1920" height="1080" fill="#CFE3F4"/><rect x="0" y="980" width="1920" height="100" fill="#AFC6D8"/>` + TF(x, y, k, flaskE22(t, { inf: 1 - u, glow: 1 - u }))
    + TF(360, 1010, .7, trayE22(t).back + trayE22(t).front)
    + chip(t, MK("roff") - .1, 360, 820, "OFF the hot water", 44, "#fff", "#C2410C") + chip(t, MK("rloses") - .1, 1500, 640, "the air LOSES HEAT", 46, "#fff", "#2F6FA8") + chip(t, MK("rcon") - .1, 1500, 780, "the AIR CONTRACTS", 50, P.sun); }
// 28 MED: inside the balloon as it sags: the skin flops down round the trio (FLOP!)
function shotFlop(t) { const a = LA("r106") - .2, u = eio(clamp((t - a) / 2.2));
  return balloonInE22(t, { inf: .45 - .45 * u }) + stageCast("momo", 700, 1060, 380, t, { poses: [[0, "surprised"]], rock: 1 }) + stageCast("pip", 980, 1060, 350, t, { poses: [[0, "surprised"]] }) + stageCast("basil", 1260, 1060, 390, t, { flip: true, look: -2, poses: [[0, "worried"]] })
    + sfxWord(t, MK("rflop") + .1, 1440, 470, "FLOP!", { size: 84, d: 1.3, rot: 7 }); }
// 29 MED: the trio on the flask's floor (cool air now), wave goodbye: "Time to get out! POP!"
function shotBye(t) { return flaskInE22(t, { glow: .2, cool: 1 }) + stageCast("momo", 640, FLR + 4, 330, t, { poses: [[0, "sit"], ...waveOnce(LB("r107") - .1)] }) + stageCast("basil", 1300, FLR + 4, 340, t, { flip: true, look: -2, poses: [[0, "sit"], ...waveOnce(LB("r107"))] }) + stageCast("pip", 960, FLR + 4, 320, t, { poses: [[0, "pointing"]] }); }
// the POP! back's destination: the Help Desk wide, the trio at full size, the flask on the desk
const popDst = (t) => deskWide(t, { props: "none", bj: [[MK("popmove") + TRX.dur(TRS, "pop") + .1, 16]], mp: [[0, "sit"]], pp2: [[0, "sit"]] });

const SH_RIDE = () => [
  /* 23 WIDE (the ride opens on its wide): the flask on the tray of hot water, the trio small on the desk (Heart: shrink!) */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "flask"], scene: "ride", label: "WIDE: the flask (a balloon over its mouth) on a tray of hot water, the trio small on the desk (Heart: shrink!)", away: 1, render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Heat Wave SHRINK in (the transition kit, ../transitions.js: the trio into the flask) */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: shotInside, at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into the flask of air` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "basil", "momo", "flask-in"], scene: "ride", label: "MEDIUM: inside the flask, the air glowing warm; Pip: the air in here is getting warm", away: 1, render: (t) => shotInside(t) + say("r102", 960, 330, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["flask-swell"], scene: "ride", label: "WIDE: the warm air swells up into the neck, the balloon fills (SWOOSH!)", away: 1, render: (t) => shotSwell(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["basil", "momo", "balloon-up"], scene: "ride", label: "TWO-SHOT: Basil and Momo carried up inside the filling balloon", away: 1, render: (t) => shotUp(t) + say("r104", 960, 330, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["flask-cool"], scene: "ride", label: "WIDE: the flask off the hot water: the warm air shrinks back down, the balloon goes limp", away: 1, render: (t) => shotCool(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "MED", subj: ["momo", "pip", "basil", "balloon-flop"], scene: "ride", label: "MEDIUM: the balloon sags round the trio (FLOP!)", away: 1, render: (t) => shotFlop(t) + say("r106", 960, 260, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["momo", "pip", "basil", "bye"], scene: "ride", label: "MEDIUM: the trio on the flask's floor wave goodbye; Pip: Time to get out! POP!", away: 1, render: (t) => shotBye(t) + say("r107", 960, 330, t, { maxW: 560 }) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size at the Help Desk */
  TRX.shot("pop", TRS, MK("popmove"), { src: shotBye, dst: popDst, from: [960, 760], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size at the Help Desk` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["momo", "basil", "pip", "desk"], scene: "ride", label: "WIDE: back to size at the Help Desk", render: (t) => popDst(t) + HUD(t) },
];
