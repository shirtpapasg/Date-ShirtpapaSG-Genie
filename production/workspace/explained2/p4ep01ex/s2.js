// s2.js: P4 EP1 Explained: ZOOM IN! (Dr Binocs style: the dive onto Momo's bicycle, drawn whole and the right way up on a plain backdrop,
// its chain in place; a red trace along its outline (SYSTEM pops), its parts glowing one at a time (PARTS pops); the pedals and the front
// gear close, red-traced and labelled (FUNCTION pops), a pedal turns and the front gear turns with it; the chain red-traced from the front
// gear to the back gear on the back wheel (CHAIN · BACK GEAR); the brakes at the rims and the levers on the handlebar (BRAKES); Momo: but
// WHAT does my shiny bell do?; the bell lit and traced (BELL, TING-TING!)) and THE RIDE ON A CHAIN LINK (The Magic School Bus: the Sparkle
// Warp shrink onto one link of the chain at the front gear; Pip: oily; the front gear turns, its teeth pull the chain (CLUNK! CLUNK!);
// round the back gear (WHIRR!); the back gear turns the huge back wheel; Momo: they all turn as a team; "Time to get off! POP!"; the
// Sparkle Warp POP! back to the whole bicycle, turning (WORK TOGETHER and INTERACT pop)). Camera moves: the two of the episode (the ZOOM IN!
// dive, the Sparkle Warp shrink in).
const TRS = "warp";   // the SHRINK / POP! transition style (../transitions.js): the script names Sparkle Warp for the systems opener (a ride on a metal chain)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const circTrace = (x, y, r, u, w = 9) => redTrace(`M${n2(x - r)} ${n2(y)} A${n2(r)} ${n2(r)} 0 0 1 ${n2(x + r)} ${n2(y)} A${n2(r)} ${n2(r)} 0 0 1 ${n2(x - r)} ${n2(y)}`, u, w);
// a point of the standing bike (bike units) on screen, the bike at (x, y) scale k
const bpt = (x, y, k, p) => [x + k * p[0], y + k * p[1]];
// the whole bike's outline (bike units): the two wheels and the frame
const BIKE_OUT = `M${BK.RA[0] - BK.R} ${BK.RA[1]} A${BK.R} ${BK.R} 0 0 1 ${BK.RA[0] + BK.R} ${BK.RA[1]} A${BK.R} ${BK.R} 0 0 1 ${BK.RA[0] - BK.R} ${BK.RA[1]} M${BK.RA[0]} ${BK.RA[1]} L${BK.SC[0]} ${BK.SC[1]} L${BK.HT[0]} ${BK.HT[1]} L${BK.HB[0]} ${BK.HB[1]} L${BK.BB[0]} ${BK.BB[1]} Z M${BK.HB[0]} ${BK.HB[1]} L${BK.FA[0]} ${BK.FA[1]} M${BK.FA[0] - BK.R} ${BK.FA[1]} A${BK.R} ${BK.R} 0 0 1 ${BK.FA[0] + BK.R} ${BK.FA[1]} A${BK.R} ${BK.R} 0 0 1 ${BK.FA[0] - BK.R} ${BK.FA[1]}`;
// the parts that glow one at a time (bike units)
const PARTS01 = [[BK.BB[0] + 50, BK.BB[1] + 20, 46], [(BK.RA[0] + BK.BB[0]) / 2, BK.BB[1] - 40, 50], [BK.RA[0], BK.RA[1], 120], [BK.FA[0], BK.FA[1], 120], [BK.HT[0] - 40, BK.HT[1] - 56, 48], [BK.ST[0], BK.ST[1] - 4, 46], [BK.HT[0] - 24, BK.HT[1] - 66, 26], [-184, -213, 26], [200, -224, 26]];
const ZB = { x: 1220, y: 1010, k: 1.45 };
// 17: the whole bicycle, the right way up, on the plain backdrop: a red trace along its outline (SYSTEM), then its parts glow (PARTS)
function shotWhole(t, o = {}) { const { x, y, k } = ZB, a = LA("z102") + .1, p0 = MK("kwparts") + .3;
  let s = plainBackdrop({ c0: "#FFFBEF", c1: "#EFD9AE" }) + `<ellipse cx="${x}" cy="${y + 6}" rx="${n2(420 * k)}" ry="20" fill="${P.ink}" opacity=".15"/>` + TF(x, y, k, bikeE01(t, { chain: 1, crank: .6 }));
  if (o.bare) return s;
  s += t > a ? TF(x, y, k, redTrace(BIKE_OUT, clamp((t - a) / 1.8), 9, k)) : "";
  s += PARTS01.map(([px, py, r], i) => { const g = pulse(t, p0 + i * .22, .05, .7); return g > .02 ? TF(x, y, k, `<circle cx="${px}" cy="${py}" r="${r}" fill="${P.sun}" opacity="${n2(.55 * g)}"/><circle cx="${px}" cy="${py}" r="${r}" fill="none" stroke="#fff" stroke-width="${n2(5 / k)}" opacity="${n2(g)}"/>`) : ""; }).join("");
  return s + chip(t, MK("kwsystem") + 2.4, 400, 330, "the whole bike: a SYSTEM", 44, "#fff", "#1F5FD0") + chip(t, MK("kwparts") + 2.3, 400, 440, "made up of PARTS", 44, P.sun); }
// 18: the pedals and the front gear close (a deep teal backdrop): red-traced, labelled; a pedal turns and the front gear turns with it
function shotPedals(t) { const x = 1120, y = 896, k = 3.0, a = MK("zpush") - .1, cr = .6 + (t > a ? (t - a) * 1.6 * ss(a, a + .4, t) : 0), bb = bpt(x, y, k, BK.BB), pd = bpt(x, y, k, [BK.BB[0] + BK.crank * Math.cos(cr), BK.BB[1] + BK.crank * Math.sin(cr)]);
  return `<rect width="1920" height="1080" fill="#0F5E6E"/>` + TF(x, y, k, bikeE01(t, { chain: 1, crank: cr }))
    + (t > LA("z103") + .3 ? circTrace(bb[0], bb[1], (BK.r1 + 9) * k, clamp((t - LA("z103") - .3) / .8), 9) : "")
    + (t > a + .2 ? circTrace(pd[0], pd[1], 70, clamp((t - a - .2) / .5), 8) : "")
    + partTag(t, LA("z103") + .5, 420, 780, "FRONT GEAR", "", "#1F5FD0", bb[0] - (BK.r1 + 12) * k, bb[1], { size: 48 })
    + partTag(t, a, 1650, 560, "PEDALS", "", "#B4520F", pd[0], pd[1], { size: 48 })
    + chip(t, MK("kwfunction") + 2.4, 560, 330, "FUNCTION = ITS OWN JOB", 46, P.sun); }
// 19: the chain red-traced from the front gear round to the back gear on the back wheel (a navy backdrop); CHAIN · BACK GEAR
function shotChain(t) { const x = 1020, y = 1060, k = 2.15, a = MK("zchain") - .1, cr = .6 + (t - SCN.zoom.t0) * .8, bg2 = bpt(x, y, k, BK.RA), mid = bpt(x, y, k, [(BIKELOOP.P2t[0] + BIKELOOP.P1t[0]) / 2, (BIKELOOP.P2t[1] + BIKELOOP.P1t[1]) / 2]);
  return `<rect width="1920" height="1080" fill="#1E2F5E"/>` + TF(x, y, k, bikeE01(t, { chain: 1, crank: cr }))
    + (t > a ? TF(x, y, k, redTrace(BIKELOOP.d, clamp((t - a) / 1.6), 9, k)) : "")
    + (t > MK("zback") ? circTrace(bg2[0], bg2[1], (BK.r2 + 10) * k, clamp((t - MK("zback")) / .6), 8) : "")
    + partTag(t, a + .2, 980, 250, "CHAIN", "", TRACE_RED, mid[0], mid[1] - 10, { size: 50 })
    + partTag(t, MK("zback") - .1, 300, 360, "BACK GEAR", "", "#1F5FD0", bg2[0] - 30, bg2[1] - (BK.r2 + 12) * k, { size: 48 })
    + chip(t, MK("zwheel") - .1, 330, 980, "on the BACK WHEEL", 44, "#fff", P.ink); }
// 20: the brakes at both rims and the levers on the handlebar, red-traced (a warm orange backdrop); BRAKES
function shotBrakes(t) { const x = 900, y = 1010, k = 1.75, a = MK("zbrakes") - .1, c1 = bpt(x, y, k, [-184, -213]), c2 = bpt(x, y, k, [200, -224]), lv = bpt(x, y, k, [BK.HT[0] - 76, BK.HT[1] - 38]);
  return `<rect width="1920" height="1080" fill="#F6B27A"/><rect x="0" y="1010" width="1920" height="70" fill="#D9925A"/>` + TF(x, y, k, bikeE01(t, { chain: 1, crank: .6 }))
    + [[c1, 0], [c2, .25], [lv, .5]].map(([p, d]) => t > a + d ? circTrace(p[0], p[1], 52, clamp((t - a - d) / .5), 8) : "").join("")
    + partTag(t, a + .1, 1300, 250, "BRAKES", "", TRACE_RED, c2[0] + 20, c2[1] - 40, { size: 56 })
    + LAB(t > a + .1 ? `<path d="M1300 250 L${n2(lv[0] + 36)} ${n2(lv[1] - 20)} M1300 250 L${n2(c1[0] + 20)} ${n2(c1[1] - 40)}" stroke="${P.ink}" stroke-width="6" opacity="${n2(clamp((t - a - .1) / .3))}"/>` : "")
    + chip(t, MK("zstop") - .1, 1400, 960, "slow down and STOP safely", 44, "#fff", P.ink); }
// 21: Momo close (a violet backdrop, her bike small behind): but WHAT does my shiny bell do?
function shotMomoQ(t) { return `<rect width="1920" height="1080" fill="#5B3FA8"/><g opacity=".2">${[0, 1, 2, 3].map((i) => `<circle cx="${300 + i * 460}" cy="${300 + 200 * (i % 2)}" r="${150 + 30 * i}" fill="#fff"/>`).join("")}</g>`
  + TF(520, 1000, .8, bikeE01(t, { chain: 1, crank: .6 })) + stageCast("momo", 1320, 1430, 1250, t, { flip: true, look: -2, poses: [[0, "thinking"]] }) + say("z106", 1060, 240, t, { maxW: 600 }); }
// 22: the bell close (a deep purple backdrop): lit, red-traced, BELL; it rings (TING-TING!)
function shotBell(t) { const k = 5.2, bp = [BK.HT[0] - 24, BK.HT[1] - 66], x = 960 - k * bp[0], y = 640 - k * bp[1], a = MK("zbell") - .1, ring = t > MK("zwarns") ? Math.max(0, Math.sin((t - MK("zwarns")) * 22)) * (1 - clamp((t - MK("zwarns")) / 1.4)) : 0;
  return `<rect width="1920" height="1080" fill="#3A1F6E"/>` + `<circle cx="960" cy="620" r="${n2(190 + 10 * pulse(t, a, .05, .8))}" fill="${P.sun}" opacity="${n2(.35 * clamp((t - a) / .4))}"/>`
    + TF(x, y, k, bikeE01(t, { chain: 1, crank: .6, ring }))
    + (t > a + .2 ? circTrace(960, 590, 150, clamp((t - a - .2) / .7), 10) : "")
    + partTag(t, a + .1, 1480, 360, "BELL", "", "#5B3FD6", 1090, 520, { size: 60 })
    + chip(t, MK("zwarns") - .1, 1420, 900, "it WARNS people you are coming", 42, "#fff", P.ink)
    + sfxWord(t, MK("zwarns") + .1, 620, 380, "TING-TING!", { size: 72, d: 1.4, rot: -7 }); }
// the bay wide, the dive's source: the trio round the upside-down bike
const zoomSrc = (t) => bayWide(t, { mp: [[0, "sit"]], pp: [[0, "thinking"]], bp: [[0, "sit"]] });
const zoomPt = () => { const c = stageCam(...WCAM); return camPt(c, [BY.x, BY.y - 200 * BY.k]); };
const SH_ZOOM = () => [
  /* 16 WIDE (the zoom opens on its wide): the trio round Momo's upside-down bike at the bay; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "bike"], scene: "zoom", label: "WIDE: the trio round Momo's upside-down bike at the bicycle bay; Heart: ZOOM IN!", render: (t) => zoomSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the bike */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["bike-whole"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto Momo's bicycle, whole and the right way up on a plain backdrop",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, zoomSrc(t), shotWhole(MK("move") + .7)) + sfxWord(t, MK("move") + .02, 1350, 260, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["bike-system"], scene: "zoom", label: "INSERT: the whole bicycle on the plain backdrop: a red trace along its outline (SYSTEM), its parts glowing one at a time (PARTS)", render: (t) => shotWhole(t) + HUD(t) },
  { t0: gapCut("z102", "z103", .93), kind: "INS", subj: ["pedals-gear"], scene: "zoom", label: "INSERT: the pedals and the front gear close, red-traced and labelled (FUNCTION pops); a pedal turns the front gear", render: (t) => shotPedals(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["chain-trace"], scene: "zoom", label: "INSERT: the chain red-traced from the front gear to the back gear on the back wheel (CHAIN · BACK GEAR)", render: (t) => shotChain(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["brakes"], scene: "zoom", label: "INSERT: the brakes at the rims and the levers on the handlebar, red-traced (BRAKES)", render: (t) => shotBrakes(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but WHAT does my shiny bell do?", render: (t) => shotMomoQ(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["bell"], scene: "zoom", label: "INSERT: the bell lit and red-traced (BELL), TING-TING!", render: (t) => shotBell(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// the micro-world (artp4.js jWorld: the back gear at the left, the front gear at the right, one loop of huge links; the top run moves to the
// right, into the front gear; the bottom run moves to the left, round the back gear), with the huge back wheel round the back gear's hub
function chainWorld(t, sh, o = {}) { const W_ = jWorld(t, sh, -1), rw = sh / JW.r2; let wheel = `<circle cx="0" cy="0" r="1980" fill="none" stroke="#2E2F33" stroke-width="110"/><circle cx="0" cy="0" r="1900" fill="none" stroke="#B9C1CB" stroke-width="40"/>`;
  for (let i = 0; i < 18; i++) { const an = rw + i * Math.PI / 9; wheel += `<path d="M0 0 L${n2(1880 * Math.cos(an))} ${n2(1880 * Math.sin(an))}" stroke="#8C96A2" stroke-width="16"/>`; }
  return `<rect x="-6000" y="-6000" width="14000" height="12000" fill="${o.bgc || "#1E2430"}"/><rect x="-6000" y="-6000" width="14000" height="12000" fill="url(#rimLight)" opacity=".5"/>` + OP(o.wheelOp === undefined ? .85 : o.wheelOp, wheel) + W_.s
    + (o.oil ? [...Array(10)].map((_, i) => { const q = JLOOP.at(i * JW.pitch + sh + 40); return `<ellipse cx="${n2(q.x - 20)}" cy="${n2(q.y - 26)}" rx="46" ry="10" fill="#fff" opacity="${n2(.35 + .2 * Math.sin(t * 3 + i))}"/>`; }).join("") : ""); }
const jpt = (s) => { const q = JLOOP.at(s); return [q.x, q.y]; };
// a rider standing on link k (the link's rollers at s = k * pitch + sh), upright, feet on top of the link
const riderAt = (who, t, c, sh, k, h, o = {}) => { const q = JLOOP.at(k * JW.pitch + sh + JW.pitch / 2), [X, Y] = camPt(c, [q.x, q.y - 58]); return stageCast(who, X, Y, h, t, { noreact: true, shadow: false, ...o }); };
// the ride's chain shift: still until "Push a pedal", then the chain runs (the top run into the front gear)
const S0 = JLOOP.Lt - 3.4 * JW.pitch;
// 23 WIDE: the whole bike on the plain backdrop, chain on; the trio small beside it (Heart: shrink!)
const RB01 = { x: 1300, y: 1000, k: 1.3 };
function shotRideWide(t) { return plainBackdrop({ c0: "#F4FAFF", c1: "#C7DDF0" }) + TF(RB01.x, RB01.y, RB01.k, bikeE01(t, { chain: 1, crank: .6 }))
  + stageCast("pip", 170, 1050, 290, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 420, 1050, 300, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("basil", 680, 1050, 310, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => bpt(RB01.x, RB01.y, RB01.k, [BIKELOOP.P1t[0] - 30, BIKELOOP.P1t[1] + 4]);
// 24 MED: the trio standing on three big links of the top run, the front gear's teeth beside them, a shine of oil
function shotLink(t) { const c = camOn(jpt(S0 + .5 * JW.pitch), 1.03, 900, 720);
  return CAM(chainWorld(t, S0, { oil: 1 }), c[0], c[1], c[2]) + riderAt("pip", t, c, S0, 2, 270, { poses: [[0, "thinking"]], look: 2 }) + riderAt("momo", t, c, S0, 0, 270, { poses: [[0, "surprised"]], look: 2 }) + riderAt("basil", t, c, S0, -2, 280, { poses: [[0, "sit"]], look: 2 })
    + chip(t, MK("roily") - .1, 1500, 900, "a CHAIN LINK", 50, "#fff", P.ink); }
// 25 WIDE: a pedal is pushed: the front gear turns, its teeth hook the trio's links and pull them along the top run (CLUNK! CLUNK!)
const shR = (t) => { const a = MK("rpush"); return S0 + (t > a ? 150 * (t - a) * ss(a, a + .5, t) : 0); };
function shotGearPull(t, o = {}) { const sh = shR(t), c = camOn([1900, -300], .42, 1000, 560);
  if (o.bare) return CAM(chainWorld(t, sh), c[0], c[1], c[2]);
  return CAM(chainWorld(t, sh), c[0], c[1], c[2]) + riderAt("momo", t, c, sh, 0, 150, { poses: [[0, "surprised"]] }) + riderAt("pip", t, c, sh, 1, 145, { poses: [[0, "surprised"]] }) + riderAt("basil", t, c, sh, -1, 150, { poses: [[0, "pointing"]] })
    + chip(t, MK("rpush") - .1, 1450, 200, "FRONT GEAR", 48, "#fff", "#1F5FD0") + chip(t, MK("rteeth") - .1, 400, 900, "its TEETH PULL the chain", 46, P.sun)
    + sfxWord(t, MK("rteeth"), 1560, 470, "CLUNK!", { size: 76, d: .9, rot: -7 }) + sfxWord(t, MK("rpull") + .5, 1480, 720, "CLUNK!", { size: 58, d: .9, rot: 6 }); }
// 26 TWO: Basil and Momo on their links on the bottom run, coming round the back gear (WHIRR!)
const S26 = JLOOP.Lt + JLOOP.A1 + JLOOP.Lb - 2.6 * JW.pitch;
function shotBackGear(t) { const a = TL.lines.r104.t - .3, sh = S26 + 120 * (t - a), c = camOn([60, 120], .95, 960, 520);
  return CAM(chainWorld(t, sh, { bgc: "#24304A" }), c[0], c[1], c[2]) + riderAt("momo", t, c, sh, 0, 270, { poses: [[0, "surprised"]], flip: true }) + riderAt("basil", t, c, sh, -1, 280, { poses: [[0, "pointing"]], flip: true })
    + chip(t, MK("rback") - .1, 1500, 240, "BACK GEAR", 48, "#fff", "#1F5FD0") + sfxWord(t, MK("rturning"), 1540, 860, "WHIRR!", { size: 84, d: 1.2, rot: 7 }); }
// 27 WIDE: the back gear is joined to the huge back wheel: both turn; the trio wave from their links on the back gear
const S27 = JLOOP.Lt + JLOOP.A1 + JLOOP.Lb + JLOOP.A2 * .1;
function shotWheel(t) { const a = TL.lines.r105.t - .3, sh = 60 + 90 * (t - a), c = camOn([0, 0], .27, 960, 600);
  return CAM(chainWorld(t, sh, { wheelOp: 1 }), c[0], c[1], c[2]) + riderAt("momo", t, c, sh, 2, 110, { poses: [[0, "sit"], ...waveOnce(MK("rwheel"))] }) + riderAt("pip", t, c, sh, 4, 105, { poses: [[0, "sit"], ...waveOnce(MK("rwheel") + .3)] }) + riderAt("basil", t, c, sh, 0, 110, { poses: [[0, "sit"], ...waveOnce(MK("rwheel") + .6)] })
    + chip(t, MK("rjoined") - .1, 420, 220, "the BACK GEAR is joined", 44, "#fff", "#1F5FD0") + chip(t, MK("rwheel") - .1, 420, 330, "to the BACK WHEEL", 44, "#fff", "#1F5FD0") + chip(t, MK("rturns") - .1, 1500, 960, "the wheel TURNS!", 50, P.sun); }
// 28 MED: Momo grinning on her link, the back gear and the wheel turning behind her
function shotTeam(t) { const sh = S27 + 90 * (t - TL.lines.r105.t + .3), c = camOn([-180, 260], .62, 960, 540);
  return `<g filter="url(#stB4)">${CAM(chainWorld(t, sh, { wheelOp: 1 }), c[0], c[1], c[2])}</g>` + `<rect width="1920" height="1080" fill="#1A1440" opacity=".18"/>`
    + stageCast("momo", 760, 1120, 720, t, { achieved: true, poses: [[0, "cheer"], [MK("rteam") - .2, "cheer"], [MK("rteam") + 1.1, "sit"]], look: 2 })
    + chip(t, TL.lines.r106.t + .2, 1460, 760, "PEDALS · CHAIN · WHEEL", 44, P.sun); }
// 29 MED: the trio on their links (the chain still for a moment), waving goodbye: "Time to get off! POP!"
const S29 = JLOOP.Lt + JLOOP.A1 + JLOOP.Lb * .45;
function shotBye(t) { const c = camOn(jpt(S29 + 2 * JW.pitch), .86, 960, 760);
  return CAM(chainWorld(t, S29, { bgc: "#2A2050" }), c[0], c[1], c[2]) + riderAt("momo", t, c, S29, 0, 230, { poses: [[0, "sit"], ...waveOnce(LB("r107") - .1)] }) + riderAt("pip", t, c, S29, 2, 220, { poses: [[0, "pointing"]] }) + riderAt("basil", t, c, S29, 4, 240, { flip: true, look: -2, poses: [[0, "sit"], ...waveOnce(LB("r107"))] }); }
// 30 WIDE: back to size: the whole bicycle on the plain backdrop, the pedals, the chain and the back wheel turning together; the trio beside
// it (WORK TOGETHER and INTERACT pop); the shelf slides back
function shotTogether(t) { const a = MK("popmove") + TRX.dur(TRS, "pop"), cr = .6 + Math.max(0, t - a) * 1.3, x = 1300, y = 1000, k = 1.3;
  return plainBackdrop({ c0: "#FFF8E6", c1: "#F3D49A" }) + TF(x, y, k, bikeE01(t, { chain: 1, crank: cr }))
    + stageCast("pip", 170, 1050, 290, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 420, 1050, 300, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 680, 1050, 310, t, { poses: [[0, "sit"]], look: 3, jump: [[a + .1, 16]] })
    + chip(t, MK("kwwork") + 2.4, 520, 520, "the parts WORK TOGETHER", 44, P.sun) + chip(t, MK("kwinteract") + 2.0, 520, 625, "= they INTERACT", 44, "#fff", "#5B3FD6"); }

const SH_RIDE = () => [
  /* 23 WIDE (the ride opens on its wide): the whole bicycle on the plain backdrop, the trio small beside it (Heart: shrink!) */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "bike-chain"], scene: "ride", label: "WIDE: the whole bicycle, chain on, the trio beside it (Heart: shrink down and ride a chain link!)", away: 1, render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Sparkle Warp SHRINK in (the transition kit, ../transitions.js: the trio onto one link at the front gear) */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: shotLink, at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio onto one link of the chain at the front gear` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "basil", "momo", "chain-link"], scene: "ride", label: "MEDIUM: the trio standing on big chain links, the front gear's teeth beside them, a shine of oil", away: 1, render: (t) => shotLink(t) + say("r102", 960, 250, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["front-gear-pull"], scene: "ride", label: "WIDE: a pedal is pushed; the front gear turns, its teeth pull the trio's links along the top run (CLUNK! CLUNK!)", away: 1, render: (t) => shotGearPull(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["basil", "momo", "back-gear"], scene: "ride", label: "TWO-SHOT: Basil and Momo on their links coming round the back gear (WHIRR!)", away: 1, render: (t) => shotBackGear(t) + say("r104", 960, 250, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["back-wheel"], scene: "ride", label: "WIDE: the back gear turns the huge back wheel; the trio wave from their links", away: 1, render: (t) => shotWheel(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "MED", subj: ["momo", "gears-team"], scene: "ride", label: "MEDIUM: Momo grinning, the back gear and the wheel turning behind her", away: 1, render: (t) => shotTeam(t) + say("r106", 1300, 300, t, { maxW: 620 }) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["momo", "pip", "basil", "bye"], scene: "ride", label: "MEDIUM: the trio on their links wave goodbye; Pip: Time to get off! POP!", away: 1, render: (t) => shotBye(t) + say("r107", 960, 250, t, { maxW: 560 }) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size beside the whole bicycle */
  TRX.shot("pop", TRS, MK("popmove"), { src: shotBye, dst: shotTogether, from: [960, 640], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size beside the whole bicycle` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["momo", "basil", "pip", "bike-turning"], scene: "ride", label: "WIDE: back to size: the whole bicycle, pedals, chain and back wheel turning together (WORK TOGETHER, INTERACT pop)", render: (t) => shotTogether(t) + HUD(t) },
];
