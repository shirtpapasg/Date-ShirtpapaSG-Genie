// s2.js: P4 EP20 Explained: ZOOM IN! (Dr Binocs style: the dive onto the ice cube in Basil's paws; the paw and the ice big on a plain
// backdrop: HIGHER TEMPERATURE (the paw) · LOWER TEMPERATURE (the ice), both pop; wiggly heat lines from the paw INTO the ice (the flow
// red-traced); the paw LOSES HEAT (it feels cold), the ice GAINS HEAT and starts to melt (DRIP!); Basil: nothing cold went in?; ✗ COLD
// FLOWS · ✓ ONLY HEAT FLOWS; Momo: but WHEN?; the metal cup of hot water in the box of cold water, a sensor in each, the data logger (SAME
// TEMPERATURE pops)) and THE RIDE THROUGH THE METAL CUP (The Magic School Bus: the Heat Wave shrink into the hot water; 60 °C; heat lines
// carry the trio through the cup's wall into the cold water (WHOOSH!); the cold side's readout 20 -> 25 -> 30 °C; the hot side's 60 -> 50
// -> 45 °C; both 38 °C (DING!); "And the heat flow stopped! POP!" (HEAT FLOW pops: this shot keeps the shelf); the Heat Wave POP! back).
// Camera moves: the two of the episode (the ZOOM IN! dive, the Heat Wave shrink in). Every reading drawn is the reading said.
const TRS = "heat";   // the SHRINK / POP! transition style (../transitions.js): the theme map (TRANSITIONS.md): Heat (P4 EP18-22) -> Heat Wave
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const divider = `<path d="M960 170 V1000" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`;
const deskSrc = (t) => deskWide(t, { momoFront: 1, mx: 1180, bp: [[0, "sit"]], mp: [[0, "sit"]], pp2: [[0, "thinking"]] });

// the paw and the ice on a plain backdrop (screen units): the palm's top middle at (px, py), the paw at scale k, the ice on the palm
const pawIce = (t, px, py, k, s, o = {}) => TF(px, py, k, pawUp20()) + TF(px + 10 * k, py - s / 2 + 4, 1, iceCube20(t, s, { melt: o.melt || 0 })) + TF(px, py, k, pawUp20({ front: 1 }));
// 16: HIGHER TEMPERATURE (the paw) · LOWER TEMPERATURE (the ice): the two pop as Heart says them; their part tags point at each
const PI1 = { px: 1060, py: 820, k: 1.05, s: 230 };
function shotRule(t) { const a = MK("kwhigh") - .1, b = MK("kwlow") - .1;
  return plainBackdrop({ c0: "#FFF6E6", c1: "#F2D2A8" }) + pawIce(t, PI1.px, PI1.py, PI1.k, PI1.s)
    + partTag(t, a + .2, 520, 980, "HIGHER TEMPERATURE", "", "#C2410C", 640, 860, { size: 44 }) + partTag(t, b + .2, 1560, 600, "LOWER TEMPERATURE", "", COLDC, PI1.px + 120, PI1.py - 200, { size: 44 }); }
// 17: closer: the palm and the cube, heat lines from the paw INTO the ice; one line red-traced along its flow
function shotFlowIn(t) { const a = MK("zflow") - .3, px = 900, py = 900, k = 1.6, s = 330, cx = px + 16, cy = py - s / 2;
  const lines = [[-330, -10, -120, -120], [-210, 40, -60, -60], [150, 30, 120, -60], [260, -20, 170, -150]].map(([x0, y0, x1, y1], i) => heatLine19(t, px + x0, py + y0, cx + x1, cy + y1, { w: 15, amp: 14, wl: 60, ph: i * 1.3, u: (t - a) * 1.6 - i * .12 })).join("");
  return `<rect width="1920" height="1080" fill="#1E4A6E"/><rect x="0" y="960" width="1920" height="120" fill="#183D5C"/>` + TF(px, py, k, pawUp20()) + TF(cx, cy, 1, iceCube20(t, s)) + TF(px, py, k, pawUp20({ front: 1 })) + lines
    + (t > a + 1 ? redTrace(`M${px - 330} ${py - 10} L${cx - 120} ${cy - 120}`, clamp((t - a - 1) / .6), 9) : "")
    + chip(t, MK("zwarm") - .2, 400, 300, "the paw is WARMER", 52, "#fff", "#C2410C") + chip(t, a + .2, 1300, 1010, "heat flows INTO the ice", 50, P.sun); }
// 18: the paw LOSES HEAT (it feels cold), the ice GAINS HEAT and starts to melt (drops, a little puddle on the palm; DRIP!)
function shotMelt(t) { const px = 820, py = 880, k = 1.25, s = 260, m = clamp((t - MK("zmelt") + .5) / 2), cx = px + 12, cy = py - s / 2 + 4;
  return plainBackdrop({ c0: "#EAF6FF", c1: "#B9DDF2" }) + TF(px, py, k, pawUp20()) + `<ellipse cx="${px + 10}" cy="${py - 2}" rx="${n2(60 + 90 * m)}" ry="${n2(10 + 8 * m)}" fill="#9FD6F2" stroke="#3E83B5" stroke-width="4" opacity="${n2(.4 + .6 * m)}"/>`
    + TF(cx, cy + 10 * m, 1, iceCube20(t, s * (1 - .08 * m), { melt: m })) + TF(px, py, k, pawUp20({ front: 1 })) + (t > MK("zmelt") - .5 ? drops20(t, cx + 90, cy + s / 2 - 10, 120, 16, 1.0) + drops20(t, cx - 100, cy + s / 2 - 10, 120, 14, 1.2, .4) : "")
    + heatLine19(t, px - 300, py + 10, cx - 100, cy + 40, { w: 13, amp: 12, wl: 50 })
    + partTag(t, MK("zloses") - .2, 420, 470, "LOSES HEAT", "so it feels cold", "#C2410C", px - 250, py - 10, { size: 50 }) + partTag(t, MK("zgains") - .2, 1490, 430, "GAINS HEAT", "and starts to melt", COLDC, cx + 120, cy - 60, { size: 50 })
    + sfxWord(t, MK("zmelt") + .1, 1420, 860, "DRIP!", { size: 88, d: 1.2, rot: 6, col: "#CFEFFF" }); }
// 20: two chips: ✗ COLD FLOWS (a wrong idea: a ✗ at its start, never a strikeout) · ✓ ONLY HEAT FLOWS
function shotChips(t) { const a = MK("zcold") - .25, b = MK("zonly") - .2;
  const card = (x, y, k0, ok, txt, col, t0) => t < t0 ? "" : TF(x, y, spring(t, t0, .45), `<g filter="url(#drop)"><rect x="-400" y="-120" width="800" height="240" rx="40" fill="#FFFDF6" stroke="${col}" stroke-width="12"/></g><circle cx="-290" cy="0" r="70" fill="${col}"/>`
    + (ok ? `<path d="M-322 0 L-298 26 L-252 -28" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M-316 -26 L-264 26 M-264 -26 L-316 26" stroke="#fff" stroke-width="18" stroke-linecap="round"/>`)
    + T(60, 28, txt, txt.length > 12 ? 62 : 76, col, { w: 700 }));
  return `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`
    + card(960, 340, 1, false, "COLD FLOWS", "#8E86A8", a) + card(960, 720, 1, true, "ONLY HEAT FLOWS", "#1F8A4C", b)
    + (t > b + .3 ? TF(1560, 720, .55, iceCube20(t, 160)) + heatLine19(t, 1330, 720, 1490, 720, { w: 10, amp: 8, wl: 30 }) : ""); }
// 22: the metal cup of hot water standing in the box of cold water, a sensor in each, cables to the data logger (SAME TEMPERATURE pops)
function shotSetup(t) { const b = cupBox20(t, { tags: 1, lu: clamp((t - MK("kwsame") + .2) / 1.6), lx: 700 }), x = 760, y = 960, k = 1.05;
  return `<rect width="1920" height="1080" fill="#DCEBF5"/><rect x="0" y="${y}" width="1920" height="120" fill="#C9A27A"/><path d="M0 ${y} H1920" stroke="${P.ink}" stroke-width="6"/>`
    + TF(x, y, k, b.back + b.front)
    + chip(t, LA("z108") + .1, 470, 220, "METAL CUP of HOT WATER", 44, "#fff", "#C2410C") + chip(t, LA("z108") + .5, 470, 320, "in a box of COLD WATER", 44, "#fff", COLDC); }
// a buddy's reaction close-up: back at the Help Desk (blurred: depth of field)
const zoomCU = (t, who, x, y, h, o = {}) => deskCU(o.wx || 960, 2.0, 4) + stageCast(who, x, y, h, t, { poses: [[0, "sit"]], ...o });

const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the trio at the Help Desk, Basil holding the ice; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "desk"], scene: "zoom", label: "WIDE: the trio at the Help Desk, Basil holding the ice cube; Heart: ZOOM IN!", render: (t) => deskSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the paw and the ice cube */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["ice"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the ice cube in Basil's paws",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, deskSrc(t), shotRule(MK("move") + .7)) + sfxWord(t, MK("move") + .02, 1350, 260, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["paw-ice"], scene: "zoom", label: "INSERT: the paw and the ice on a plain backdrop: HIGHER TEMPERATURE (the paw) · LOWER TEMPERATURE (the ice)", render: (t) => shotRule(t) + HUD(t) },
  { t0: gapCut("z102", "z103", .9), kind: "INS", subj: ["heat-into-ice"], scene: "zoom", label: "INSERT: wiggly heat lines from the paw into the ice (the flow red-traced)", render: (t) => shotFlowIn(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["melt"], scene: "zoom", label: "INSERT: the paw LOSES HEAT (feels cold); the ice GAINS HEAT and starts to melt (DRIP!)", render: (t) => shotMelt(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "CU", subj: ["basil"], scene: "zoom", label: "CLOSE-UP: Basil, shocked, looks at his paw: so nothing cold went into my paw?",
    render: (t) => deskCU(1300) + `<g transform="translate(${n2(shiver(t, .5))} 0)">${basilIce(660, 1430, 1180, t, { look: 4, jump: [[LB("z105") + .1, 14]] })}</g>` + say("z105", 1340, 360, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["chips"], scene: "zoom", label: "INSERT: two chips: ✗ COLD FLOWS · ✓ ONLY HEAT FLOWS", render: (t) => shotChips(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but WHEN does the heat stop flowing? (thinking)",
    render: (t) => zoomCU(t, "momo", 1300, 1430, 1250, { flip: true, look: -2, wx: 760, poses: [[0, "thinking"]] }) + say("z107", 640, 300, t, { maxW: 640 }) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "INS", subj: ["setup"], scene: "zoom", label: "INSERT: a metal cup of hot water in a box of cold water, a sensor in each, the data logger (SAME TEMPERATURE pops)", render: (t) => shotSetup(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 23 WIDE: the set-up close on the desk, the trio small beside it on the desk top (Heart: shrink!)
const RW0 = { x: 980, ty: 940, k: 1.1 };
function shotRideWide(t) { const b = cupBox20(t, { tags: 1, lx: 620 });
  return deskCU(900, 2.2, 6) + `<rect x="-20" y="${RW0.ty - 6}" width="1960" height="40" rx="8" fill="#E9E2D4" stroke="#A39B8C" stroke-width="5"/><rect x="-20" y="${RW0.ty + 30}" width="1960" height="200" fill="#2E8C85" stroke="${P.ink}" stroke-width="5"/>`
    + TF(RW0.x, RW0.ty, RW0.k, b.back + b.front)
    + stageCast("pip", 110, RW0.ty + 4, 210, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 250, RW0.ty + 4, 220, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("basil", 400, RW0.ty + 4, 230, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => [RW0.x + (-70) * RW0.k, RW0.ty + (-300 + 60) * RW0.k];
// the riders: three buddies at given points (x, y feet), height h
const riders20 = (t, pts, h, o = {}) => stageCast("momo", pts[0][0], pts[0][1], h, t, { poses: o.mp || [[0, "sit"]], look: 3, ...(o.mo || {}) }) + stageCast("pip", pts[1][0], pts[1][1], h * .97, t, { poses: o.pp || [[0, "sit"]], ...(o.po || {}) }) + stageCast("basil", pts[2][0], pts[2][1], h * 1.02, t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3, ...(o.bo || {}) });
// underwater: a warm (hot water) or cool (cold water) field with soft light bands and a few drifting shimmer rings (no particles of matter)
const water = (t, hot) => `<rect width="1920" height="1080" fill="url(#${hot ? "e20Hot" : "e20Cold"})"/>` + [...Array(5)].map((_, i) => `<path d="M${n2(-200 + i * 480 + 60 * Math.sin(t * .7 + i))} -40 L${n2(40 + i * 480 + 60 * Math.sin(t * .7 + i))} 1120" stroke="#fff" stroke-width="${60 + 20 * (i % 2)}" opacity=".12"/>`).join("");
// the metal wall seen edge-on (a vertical steel band at x, width w)
const steelWall = (x, w = 150) => `<rect x="${x - w / 2}" y="-20" width="${w}" height="1120" fill="url(#e20Steel)" stroke="${P.ink}" stroke-width="7"/><path d="M${x - w / 4} 0 V1080" stroke="#fff" stroke-width="10" opacity=".4"/>`;
// a sensor's probe seen big (vertical, its tip at (x, y))
const probeBig = (x, y, k = 1) => TF(x, y, k, `<rect x="-26" y="-1200" width="52" height="1200" rx="26" fill="url(#e20Steel)" stroke="${P.ink}" stroke-width="7"/><path d="M-10 -1180 V-20" stroke="#fff" stroke-width="8" opacity=".5"/><circle cx="0" cy="-8" r="22" fill="#8E9AA8" stroke="${P.ink}" stroke-width="5"/>`);
// 24 MED: inside the cup of hot water: the steel wall at the right, the hot sensor's probe; its readout 60 °C; the trio on the cup's floor
function shotInHot(t) { const floor = 960;
  return water(t, 1) + `<rect x="0" y="${floor}" width="1920" height="120" fill="#B9C3CD" stroke="${P.ink}" stroke-width="6"/>` + steelWall(1800, 200) + probeBig(1180, 760)
    + TF(1180, 230, 1, readout20(60, { tag: "HOT WATER", col: HOTC })) + chip(t, MK("r60") - .2, 1180, 420, "60 °C", 60, P.sun)
    + riders20(t, [[380, floor + 4], [620, floor + 4], [860, floor + 4]], 330, { pp: [[0, "surprised"]], mp: [[0, "surprised"]], bp: [[0, "sit"]] }); }
// the ride's cross-section: hot water at the left, the metal cup's wall in the middle (x WX), cold water at the right
const WX = 960;
const crossSec = (t) => `<rect width="1920" height="1080" fill="url(#e20Cold)"/><rect width="${WX}" height="1080" fill="url(#e20Hot)"/>` + steelWall(WX, 140);
// a wide wiggly heat ribbon the riders stand on (from (x0, y0) to (x1, y1)); y at x along it
const ribY = (t, x, x0, y0, x1, y1) => lerp(y0, y1, (x - x0) / (x1 - x0)) + 22 * Math.sin((x - x0) / 140 - t * 4);
function ribbon20(t, x0, y0, x1, y1) { let d = "", e = ""; for (let x = x0; x <= x1; x += 12) { d += (x === x0 ? "M" : " L") + `${x} ${n2(ribY(t, x, x0, y0, x1, y1))}`; }
  for (let x = x1; x >= x0; x -= 12) e += ` L${x} ${n2(ribY(t, x, x0, y0, x1, y1) + 46)}`;
  const ex = x1, ey = ribY(t, x1, x0, y0, x1, y1);
  return `<path d="${d}${e}Z" fill="#FF8A2A" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/><path d="${d}" stroke="#FFD08A" stroke-width="8" fill="none" opacity=".8"/>`
    + `<path d="M${ex - 10} ${n2(ey - 50)} L${ex + 90} ${n2(ey + 22)} L${ex - 10} ${n2(ey + 96)}Z" fill="#FF8A2A" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`; }
// 25 WIDE: heat lines from the hot water through the cup's wall into the cold water; the trio ride one (WHOOSH!); HOT WATER | METAL | COLD
function shotThrough(t) { const a = MK("rhot") - .3, x0 = 140, x1 = 1640, y0 = 760, y1 = 640, prog = clamp((t - LA("r103")) / (LB("r103") - LA("r103") + .5)), xs = [lerp(260, 1180, prog), lerp(440, 1360, prog), lerp(620, 1540, prog)];
  return crossSec(t) + [180, 360, 920].map((y, i) => heatLine19(t, 300, y, 1700, y + 20, { w: 14, amp: 16, ph: i * 1.7, u: (t - a) * 1.2 - i * .1 })).join("")
    + ribbon20(t, x0, y0, x1, y1) + riders20(t, xs.map((x) => [x, ribY(t, x, x0, y0, x1, y1) + 4]), 200, { mo: { achieved: true }, po: { achieved: true }, mp: [[0, "sit"]], pp: [[0, "surprised"]] })
    + chip(t, MK("rhot") - .2, 420, 1000, "HOTTER WATER", 46, "#fff", "#C2410C") + chip(t, MK("rmetal") - .2, WX, 1000, "METAL CUP", 46, "#fff", "#3E4450") + chip(t, MK("rcold") - .2, 1500, 1000, "COLDER WATER", 46, "#fff", COLDC)
    + sfxWord(t, MK("rmetal") - .1, 1500, 290, "WHOOSH!", { size: 84, d: 1.3, rot: -6 }); }
// the readings (each one said: the cold side 20 -> 25 -> 30, the hot side 60 -> 50 -> 45, both 38): steps, never a flicker
const coldRead = (t) => t < MK("rrise") - .1 ? 20 : t < LB("r104") + .4 ? 25 : 30;
const hotRead = (t) => t < LA("r105") + .2 ? 60 : t < MK("rfall") - .1 ? 50 : 45;
// 26 TWO: Basil and Pip in the cold water by its sensor; the readout 20 -> 25 -> 30 °C; heat lines arriving through the wall from the left
function shotColdUp(t) { const floor = 980, pop = (v) => t > (v === 25 ? MK("rrise") - .1 : v === 30 ? LB("r104") + .4 : -9) ? 1 + .12 * pulse(t, v === 25 ? MK("rrise") - .1 : LB("r104") + .4, .01, .3) : 1;
  return water(t, 0) + `<rect x="0" y="${floor}" width="1920" height="100" fill="#7FA8C4" stroke="${P.ink}" stroke-width="6"/>` + steelWall(70, 220)
    + [300, 620].map((y, i) => heatLine19(t, 190, y, 560, y + 30, { w: 12, amp: 12, ph: i * 2 })).join("") + probeBig(900, 820)
    + TF(900, 250, pop(coldRead(t)), readout20(coldRead(t), { tag: "COLD WATER", col: COLDC }))
    + stageCast("basil", 1300, floor + 4, 520, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + stageCast("pip", 1700, floor + 4, 480, t, { flip: true, look: -2, poses: [[0, "surprised"]] })
    + chip(t, MK("rrise") - .1, 900, 480, "RISING", 54, P.sun); }
// 27 MED: Momo in the cold water points back through the wall at the hot water's readout: 60 -> 50 -> 45 °C
function shotHotDown(t) { const floor = 980;
  return `<rect width="1920" height="1080" fill="url(#e20Cold)"/><rect x="0" y="0" width="760" height="1080" fill="url(#e20Hot)"/>` + steelWall(760, 120) + `<rect x="0" y="${floor}" width="1920" height="100" fill="#7FA8C4" stroke="${P.ink}" stroke-width="6"/>`
    + TF(380, 330, 1, readout20(hotRead(t), { tag: "HOT WATER", col: HOTC })) + chip(t, MK("rfall") - .1, 380, 560, "FALLING", 54, P.sun)
    + stageCast("momo", 1330, floor + 4, 640, t, { flip: true, look: -3, poses: [[0, "pointing"]] }); }
// 28 WIDE: both readouts at 38 °C (red trace round each; DING!): the cross-section, the riders small on the floor; THE SAME TEMPERATURE
function shotBoth(t) { const d = MK("r38") - .1, lv = clamp((t - d - .3) / .5);
  return crossSec(t) + `<rect x="0" y="980" width="1920" height="100" fill="#8E9AA8" stroke="${P.ink}" stroke-width="6"/>`
    + TF(470, 360, 1, readout20(38, { tag: "HOT WATER", col: HOTC })) + TF(1450, 360, 1, readout20(38, { tag: "COLD WATER", col: COLDC }))
    + (lv > 0 ? redTrace(`M280 290 H660 V430 H280Z`, lv, 9) + redTrace(`M1260 290 H1640 V430 H1260Z`, lv, 9) : "")
    + chip(t, MK("rsame") - .2, 960, 620, "the SAME TEMPERATURE", 56, P.sun)
    + riders20(t, [[1160, 984], [1340, 984], [1520, 984]], 220, { mo: { flip: true, look: -3 }, po: { flip: true, look: -3 } })
    + sfxWord(t, d + .1, 960, 160, "DING!", { size: 96, d: 1.2, rot: 6 }); }
// 29 MED: the heat lines gone; the trio on the cup's floor wave goodbye: "And the heat flow stopped! POP!" (HEAT FLOW pops; the shelf shows)
function shotBye(t) { const floor = 940;   // the cold water close (all blue: not the two-colour cross-section of the shot before it), the cup's wall at the left edge
  return water(t, 0) + steelWall(60, 200) + `<rect x="0" y="${floor}" width="1920" height="140" fill="#7FA8C4" stroke="${P.ink}" stroke-width="6"/>`
    + TF(1640, 820, .7, readout20(38, { tag: "COLD WATER", col: COLDC }))
    + riders20(t, [[700, floor + 4], [960, floor + 4], [1220, floor + 4]], 300, { mp: [[0, "sit"], ...waveOnce(MK("pop") - .2)], bp: [[0, "sit"], ...waveOnce(MK("pop"))], pp: [[0, "pointing"]] }); }
// the POP! back's destination: the Help Desk wide, the trio at full size (Momo in front of the desk), Basil with the ice again
const popDst = (t) => deskWide(t, { momoFront: 1, mx: 1180, bj: [[MK("popmove") + TRX.dur(TRS, "pop") + .1, 16]], mp: [[0, "sit"]], pp2: [[0, "sit"]] });

const SH_RIDE = () => [
  /* 23 WIDE (the ride opens on its wide): the set-up close, the trio small on the desk (Heart: shrink!) */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "setup"], scene: "ride", label: "WIDE: the metal cup in the box of cold water close, the trio small on the desk (Heart: shrink!)", away: 1, render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Heat Wave SHRINK in (the transition kit, ../transitions.js: the trio into the cup of hot water) */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: shotInHot, at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into the cup of hot water` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["momo", "pip", "basil", "hot-water"], scene: "ride", label: "MEDIUM: inside the hot water beside the sensor, its readout 60 °C; Pip: sixty degrees!", away: 1, render: (t) => shotInHot(t) + say("r102", 760, 560, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["through-wall"], scene: "ride", label: "WIDE: heat lines carry the trio through the metal cup's wall into the cold water (WHOOSH!)", away: 1, render: (t) => shotThrough(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["basil", "pip", "cold-readout"], scene: "ride", label: "TWO-SHOT: Basil and Pip by the cold water's sensor, its readout 20, 25, 30 °C", away: 1, render: (t) => shotColdUp(t) + say("r104", 1380, 330, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "MED", subj: ["momo", "hot-readout"], scene: "ride", label: "MEDIUM: Momo points back at the hot water's readout: 60, 50, 45 °C", away: 1, render: (t) => shotHotDown(t) + say("r105", 1330, 200, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "WIDE", subj: ["both-38"], scene: "ride", label: "WIDE: both readouts at 38 °C, each traced (DING!): the same temperature", away: 1, render: (t) => shotBoth(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["momo", "pip", "basil", "bye"], scene: "ride", label: "MEDIUM: the heat lines gone, the trio wave; Pip: And the heat flow stopped! POP! (HEAT FLOW pops)", render: (t) => shotBye(t) + say("r107", 960, 330, t, { maxW: 560 }) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size at the Help Desk */
  TRX.shot("pop", TRS, MK("popmove"), { src: shotBye, dst: popDst, from: [960, 760], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size at the Help Desk` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["momo", "basil", "pip", "desk"], scene: "ride", label: "WIDE: back to size at the Help Desk", away: 1, render: (t) => popDst(t) + HUD(t) },
];
