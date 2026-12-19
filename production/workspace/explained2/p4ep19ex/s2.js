// s2.js: P4 EP19 Explained: ZOOM IN! (Dr Binocs style: the dive onto the big mug's thermometer; TEMPERATURE: how hot or cold an object is
// (a thermometer big on a cold-to-hot band); MARK SENTENCE CARD 1 (s3.js msCard) straight after it; HEAT: A FORM OF ENERGY (heat lines
// leaving a hot mug; FORM OF ENERGY pops); the cold milk carton in a basin of hot water: GAINS HEAT (the milk's thermometer 8 -> 25 °C,
// pops), LOSES HEAT (the water's thermometer 60 -> 48 °C, pops); Momo: but WHERE?; heat lines FROM the hot water INTO the carton (LOSES HEAT
// · GAINS HEAT); TEMPERATURE: WHAT WE MEASURE | HEAT: WHAT MAKES IT CHANGE), MARK SENTENCE CARD 2, and THE RIDE OUT OF THE COCOA (The Magic
// School Bus: the Heat Wave shrink onto the cocoa's surface; the trio ride a wiggly heat line up off the cocoa; heat lines spread out of
// the mug in all directions, into the air and down into the table (SURROUNDINGS pops: this shot keeps the shelf); Basil and Momo watch the
// cocoa's thermometer fall 60 -> 50 -> 40 (TICK-TICK...); the mug from above, its heat lines thinning; the iced milo: heat lines from the
// warmer air INTO the glass (FWOOSH!), its thermometer rising 5 -> 15; "Time to get out! POP!", the Heat Wave POP! back).
// Camera moves: the two of the episode (the ZOOM IN! dive, the Heat Wave shrink in). Every reading drawn is the reading said.
const TRS = "heat";   // the SHRINK / POP! transition style (../transitions.js): the theme map (TRANSITIONS.md): Heat (P4 EP18-22) -> Heat Wave
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const divider = `<path d="M960 170 V1000" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`;
const deskSrc = (t) => deskWide(t, { momoFront: 1, mx: 1330, px: 1560, th: 1, bp: [[0, "pointing"]], mp: [[0, "sit"]], pp2: [[0, "thinking"]] });

// 15: TEMPERATURE: how hot or cold an object is: a laboratory thermometer lying across, big, on a cold-to-hot band (COLD ... HOT); an iced
// glass at the cold end, the cocoa at the hot end; the reading 60 (the cocoa's) traced
function shotTemp(t) { const a = MK("zhot") - .2, k = .95, X = 960, Y = 1020, g = glassE19(t), m = mugE19(t);
  return `<rect width="1920" height="1080" fill="#23305E"/><rect x="0" y="1000" width="1920" height="80" fill="#2E3D73"/>`
    + `<defs><linearGradient id="e19BandV" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2F7FD0"/><stop offset=".5" stop-color="#C8B8E8"/><stop offset="1" stop-color="#E8642A"/></linearGradient></defs><rect x="1090" y="${n2(Y + thY(110) * k)}" width="30" height="${n2((thY(-10) - thY(110)) * k)}" rx="15" fill="url(#e19BandV)" stroke="${P.ink}" stroke-width="4"/>`
    + T(1140, Y + thY(100) * k + 10, "HOT", 40, "#FFB36B", { a: "start" }) + T(1140, Y + thY(0) * k + 10, "COLD", 40, "#9FDBFF", { a: "start" })
    + TF(X, Y, k, thermoE18(t, { T: 60, k, numSize: 24, trace: { lvl: clamp((t - a - .4) / .5) } }))
    + TF(330, 1000, .95, g.back + g.front) + T(330, 640, "COLD", 48, "#9FDBFF") + TF(1560, 1000, 1.0, m.back + m.front) + T(1560, 680, "HOT", 48, "#FFB36B")
    + chip(t, LA("z102") - .1, 470, 170, "TEMPERATURE", 72, P.sun) + chip(t, a, 470, 330, "how HOT or COLD an object is", 40, "#fff", "#9E1328"); }
// 18: HEAT: A FORM OF ENERGY: the big mug of cocoa on a plain backdrop, heat lines leaving it outward in all directions (FORM OF ENERGY pops
// above it); "Heat is different": TEMPERATURE ≠ HEAT
function shotHeat(t) { const a = MK("zheat") - .2, m = mugE19(t), cx = 960, cy = 780;
  return plainBackdrop({ c0: "#FFF1DE", c1: "#F2B98A" }) + `<rect x="0" y="930" width="1920" height="150" fill="#D9A877"/>`
    + heatOut19(t, cx, cy - 120, [-150, -120, -90, -60, -30, 0, 180], 230, [430, 470, 500, 470, 430, 400, 400], { u: (t - a) / 1.2, w: 14, amp: 18 }) + vesAt(m, cx, 930, 1.5)
    + chip(t, a, 960, 470, "HEAT", 70, "#fff", "#C2410C") + (t > MK("kwform") + 2.4 ? chip(t, MK("kwform") + 2.4, 960, 1000, "HEAT is a FORM OF ENERGY", 50, P.sun) : ""); }
// 19: the cold milk carton in the basin of hot water; its thermometer (the stem close at the right) rises 8 -> 25 °C (the reading traced)
const milkT = (t) => { const a = MK("zmilk") + .2, b = LB("z104") + 1.2; return lerp(8, 25, eio(clamp((t - a) / (b - a)))); };
const waterT = (t) => { const a = LA("z105") + .1, b = LB("z105") + 1.2; return lerp(60, 48, eio(clamp((t - a) / (b - a)))); };
function basinScene(t, x, y, k, o = {}) { const b = basinE19(t, { tag: "HOT WATER" }), r1 = thermoIn19(t, x, y, k, { T: o.milkT || 8, dx: -80, bulbY: -120, tk: .42, stand: false }), r2 = thermoIn19(t, x, y, k, { T: o.waterT || 60, dx: 180, bulbY: -60, tk: .42, stand: false });
  return TF(x, y, k, b.back) + r2.th + r1.th + TF(x - 80 * k, y - 16 * k, k * 1.25, cartonE19()) + TF(x, y, k, b.front) + (o.lines ? heatIn19(t, x - 80 * k, y - 60 * k, [180, 190, 0, -10], 110 * k, 220 * k, { w: 11, amp: 9, wl: 44, u: o.lines }) : ""); }
function shotMilk(t) { const Tm = milkT(t), c = thClose(t, 1400, 650, 26, Tm, { span: 10, moving: Tm < 24.9 ? 1 : 0 }), a = MK("kwgain");
  return `<rect width="1920" height="1080" fill="#18305A"/><rect x="1060" y="230" width="680" height="830" rx="40" fill="#22427A"/>` + basinScene(t, 520, 960, 1.15, { milkT: Tm, waterT: 60 }) + c.svg + redTrace(`M${n2(c.bx - 20)} ${n2(c.Y)} H${n2(c.bx + c.bw + 20)}`, 1, 8)
    + chip(t, MK("zmilk") - .1, 330, 260, "COLD MILK", 54, "#fff", "#1F5FD0") + chip(t, MK("zinc") - .2, 1400, 1010, "temperature INCREASES", 46, P.sun) + T(1240, 300, "MILK", 44, "#9FDBFF"); }
// 20: the basin's thermometer close (big, left) falls 60 -> 48 °C (the reading traced); the basin small at the right
function shotWater(t) { const Tm = waterT(t), c = thClose(t, 560, 560, 26, Tm, { span: 12, moving: Tm > 48.1 ? 1 : 0 });
  return `<rect width="1920" height="1080" fill="#4A1F2A"/><rect x="200" y="40" width="720" height="1000" rx="40" fill="#5E2A36"/>` + c.svg + redTrace(`M${n2(c.bx - 20)} ${n2(c.Y)} H${n2(c.bx + c.bw + 20)}`, 1, 8)
    + basinScene(t, 1420, 960, .95, { milkT: 25, waterT: Tm }) + T(700, 160, "HOT WATER", 44, "#FFB36B") + chip(t, MK("zdec") - .2, 560, 990, "temperature DECREASES", 46, P.sun); }
// 22: the basin and the carton together, close: heat lines FROM the hot water INTO the carton; LOSES HEAT (the water) · GAINS HEAT (the milk)
function shotFlow(t) { const a = LA("z107") + .2;
  return `<rect width="1920" height="1080" fill="#0F5A5A"/><rect x="0" y="900" width="1920" height="180" fill="#167070"/>` + basinScene(t, 960, 1010, 1.75, { milkT: 25, waterT: 48, lines: clamp((t - a) / 1.0) })
    + partTag(t, MK("zwl") - .2, 1500, 820, "LOSES HEAT", "", "#C2410C", 1350, 860, { size: 48 }) + partTag(t, MK("zmg") - .2, 420, 360, "GAINS HEAT", "", "#1F5FD0", 760, 560, { size: 48 }); }
// 23: side by side: TEMPERATURE: WHAT WE MEASURE (a thermometer, the reading traced) | HEAT: WHAT MAKES IT CHANGE (heat lines into the milk)
function shotVs(t) { const a = MK("zmeas") - .2, b = MK("zchg") - .2;
  let s = `<rect width="1920" height="1080" fill="#3A2466"/><rect x="50" y="200" width="880" height="760" rx="30" fill="#4C3283"/><rect x="990" y="200" width="880" height="760" rx="30" fill="#4C3283"/>`;
  s += TF(490, 900, .62, thermoE18(t, { T: 25, k: .62, numSize: 24, trace: { lvl: clamp((t - a) / .6) } })) + chip(t, a, 490, 260, "TEMPERATURE", 52, P.sun) + chip(t, a + .3, 490, 940, "what we MEASURE", 44, "#fff", "#1F5FD0");
  s += basinScene(t, 1470, 880, .95, { milkT: 25, waterT: 48, lines: clamp((t - b) / .8) }) + chip(t, b - .2, 1430, 260, "HEAT", 52, "#fff", "#C2410C") + chip(t, b + .2, 1430, 940, "what makes it CHANGE", 44, "#fff", "#C2410C");
  return s + divider; }
// a buddy's reaction close-up: back at the Help Desk (blurred: depth of field)
const zoomCU = (t, who, x, y, h, o = {}) => deskCU(o.wx || 960, 2.0, 4) + stageCast(who, x, y, h, t, { poses: [[0, "sit"]], ...o });

const SH_ZOOM = () => [
  /* 14 WIDE (the zoom opens on its wide): the trio at the Help Desk, a thermometer in each drink; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "desk"], scene: "zoom", label: "WIDE: the trio at the Help Desk, a thermometer in each drink; Heart: ZOOM IN!", render: (t) => deskSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the big mug's thermometer */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["thermometer"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the big mug's thermometer",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, deskSrc(t), shotTemp(MK("move") + .7)) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["temperature"], scene: "zoom", label: "INSERT: TEMPERATURE: how hot or cold an object is (a thermometer on a COLD ... HOT band)", render: (t) => shotTemp(t) + HUD(t) },
  { t0: gapCut("m101", "z103"), kind: "INS", subj: ["heat-energy"], scene: "zoom", label: "INSERT: HEAT: A FORM OF ENERGY (heat lines leaving the mug in all directions; FORM OF ENERGY pops)", render: (t) => shotHeat(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["milk-gains"], scene: "zoom", label: "INSERT: cold milk in hot water: the milk's thermometer rises 8 -> 25 °C (GAINS HEAT pops)", render: (t) => shotMilk(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["water-loses"], scene: "zoom", label: "INSERT: the hot water's thermometer falls 60 -> 48 °C (LOSES HEAT pops)", render: (t) => shotWater(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but WHERE did the milk's heat come from? (thinking)",
    render: (t) => zoomCU(t, "momo", 1300, 1430, 1250, { flip: true, look: -2, wx: 760, poses: [[0, "thinking"], [LB("z106") + .05, "pointing"]] }) + say("z106", 640, 300, t, { maxW: 640 }) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["heat-flow"], scene: "zoom", label: "INSERT: heat lines from the hot water into the carton: LOSES HEAT · GAINS HEAT", render: (t) => shotFlow(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "INS", subj: ["temp-vs-heat"], scene: "zoom", label: "INSERT: TEMPERATURE: WHAT WE MEASURE | HEAT: WHAT MAKES IT CHANGE", render: (t) => shotVs(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 26 WIDE: the big mug close on the desk (its thermometer in), the trio small beside it on the desk top (Heart: shrink!)
const RW0 = { mx: 820, ty: 930, k: 1.9 };
function shotRideWide(t) { const m = mugE19(t), r = thermoIn19(t, RW0.mx, RW0.ty, RW0.k, { T: 60, dir: -1, foot: 200, bulbY: -80, tk: .5 });
  return deskCU(900, 2.2, 6) + `<rect x="-20" y="${RW0.ty - 6}" width="1960" height="40" rx="8" fill="#E9E2D4" stroke="#A39B8C" stroke-width="5"/><rect x="-20" y="${RW0.ty + 30}" width="1960" height="200" fill="#2E8C85" stroke="${P.ink}" stroke-width="5"/>`
    + TF(RW0.mx, RW0.ty, RW0.k, m.back) + r.th + TF(RW0.mx, RW0.ty, RW0.k, m.front) + r.stand
    + stageCast("momo", 1300, RW0.ty + 4, 250, t, { flip: true, poses: [[0, "surprised"]], look: -3 }) + stageCast("basil", 1500, RW0.ty + 4, 260, t, { flip: true, poses: [[0, "pointing"]], look: -3 }) + stageCast("pip", 1690, RW0.ty + 4, 240, t, { flip: true, poses: [[0, "thinking"]], look: -3 }); }
const ridePt = () => [RW0.mx + 40, RW0.ty - (MUG19.h - 14) * RW0.k];
// the ride's riders: three buddies at given points (x, y feet), height h
const riders19 = (t, pts, h, o = {}) => stageCast("momo", pts[0][0], pts[0][1], h, t, { poses: o.mp || [[0, "sit"]], look: 3, ...(o.mo || {}) }) + stageCast("pip", pts[1][0], pts[1][1], h * .97, t, { poses: o.pp || [[0, "sit"]], ...(o.po || {}) }) + stageCast("basil", pts[2][0], pts[2][1], h * 1.02, t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3, ...(o.bo || {}) });
// a wide wiggly heat ribbon the riders stand on (from (x0, y0) to (x1, y1)); y at x along it
const ribY = (t, x, x0, y0, x1, y1) => lerp(y0, y1, (x - x0) / (x1 - x0)) + 26 * Math.sin((x - x0) / 140 - t * 4);
function ribbon19(t, x0, y0, x1, y1) { let d = "", e = ""; for (let x = x0; x <= x1; x += 12) { d += (x === x0 ? "M" : " L") + `${x} ${n2(ribY(t, x, x0, y0, x1, y1))}`; }
  for (let x = x1; x >= x0; x -= 12) e += ` L${x} ${n2(ribY(t, x, x0, y0, x1, y1) + 46)}`;
  const ex = x1, ey = ribY(t, x1, x0, y0, x1, y1);
  return `<path d="${d}${e}Z" fill="#FF8A2A" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/><path d="${d}" stroke="#FFD08A" stroke-width="8" fill="none" opacity=".8"/>`
    + `<path d="M${ex - 10} ${n2(ey - 50)} L${ex + 90} ${n2(ey + 22)} L${ex - 10} ${n2(ey + 96)}Z" fill="#FF8A2A" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`; }
// 27 MED: off the cocoa's surface: the trio ride a wiggly heat ribbon up into the air; Pip: where are we going?
function shotRideUp(t) { const x0 = 200, y0 = 980, x1 = 1580, y1 = 380, xs = [620, 900, 1180];
  let s = `<defs><linearGradient id="r19Air" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4E2"/><stop offset="1" stop-color="#FFD7A8"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#r19Air)"/>`
    + `<ellipse cx="960" cy="1240" rx="1300" ry="340" fill="url(#e19CocoaTop)" stroke="${P.ink}" stroke-width="8"/><ellipse cx="700" cy="1000" rx="260" ry="40" fill="#C08A57" opacity=".4"/>`
    + heatLine19(t, 1700, 1000, 1760, 640, { w: 12, amp: 14 }) + heatLine19(t, 260, 940, 140, 600, { w: 12, amp: 14, ph: 2 }) + ribbon19(t, x0, y0, x1, y1);
  return s + riders19(t, xs.map((x) => [x, ribY(t, x, x0, y0, x1, y1) + 4]), 230, { pp: [[0, "thinking"]], mp: [[0, "surprised"]], bp: [[0, "surprised"]] }); }
// 28 WIDE: the mug from outside, small in the middle of the frame: heat lines spread out of it in ALL directions, into the air and down
// into the table (SURROUNDINGS pops; this shot keeps the shelf); the trio tiny on one line (WHOOSH!)
function shotSpread(t) { const a = MK("rair") - .3, b = MK("rtable") - .3, m = mugE19(t), cx = 860, ty = 760, k = 1.0;
  let s = `<rect width="1920" height="1080" fill="#FFE9C9"/><rect x="0" y="${ty}" width="1920" height="${1080 - ty}" fill="#C98E5C"/><path d="M0 ${ty} H1920" stroke="${P.ink}" stroke-width="8"/>`
    + `<path d="M0 ${ty + 90} H1920 M0 ${ty + 200} H1920" stroke="#B07A4A" stroke-width="6" opacity=".6"/>`;
  s += heatOut19(t, cx, ty - 130, [-170, -140, -110, -80, -50, -20, 10, 190], 170, [520, 560, 560, 540, 520, 560, 560, 520], { u: (t - a) / 1.1, w: 13, amp: 16 });
  s += heatOut19(t, cx, ty - 10, [40, 70, 110, 140], 120, [260, 300, 300, 260], { u: (t - b) / .8, w: 13, amp: 14 });
  s += vesAt(m, cx, ty, k);
  const rp = (r) => [cx + Math.cos(-140 * Math.PI / 180) * r, ty - 130 + Math.sin(-140 * Math.PI / 180) * r + 30];   // on the up-left line, spread along it
  s += riders19(t, [rp(250), rp(345), rp(440)], 80, { mo: { achieved: true }, po: { achieved: true } })
    + chip(t, a, 400, 200, "AIR", 56, "#fff", "#1F5FD0") + chip(t, b, 1400, 960, "TABLE", 56, "#fff", "#7A4A2A") + sfxWord(t, a + .2, 1300, 520, "WHOOSH!", { size: 84, d: 1.3, rot: -6 });
  return s; }
// 29 TWO: Basil and Momo on the mug's rim beside the thermometer's stem (close): the red liquid falls past 60, 50, 40 (TICK-TICK...)
const cocoaT = (t) => { const a = MK("r60"), b = MK("r50"), c = MK("r40"); if (t < a) return 60; if (t < b) return lerp(60, 50, eio((t - a) / (b - a))); if (t < c) return lerp(50, 40, eio((t - b) / (c - b))); return 40; };
function shotDrop(t) { const Tm = cocoaT(t), c = thClose(t, 500, 540, 24, Tm, { span: 18, moving: Tm > 40.05 && t > MK("r60") - .2 ? 1 : 0 });
  return `<rect width="1920" height="1080" fill="#6A3E22"/><rect x="0" y="880" width="1920" height="200" fill="#2F7FD0"/><path d="M0 880 H1920" stroke="${P.ink}" stroke-width="8"/><rect x="0" y="880" width="1920" height="40" fill="#6FB6F5"/>`
    + c.svg + stageCast("momo", 1130, 892, 420, t, { flip: true, look: -3, poses: [[0, "surprised"]] }) + stageCast("basil", 1520, 892, 440, t, { flip: true, look: -2, poses: [[0, "pointing"]] })
    + sfxWord(t, MK("r60") + .1, 880, 330, "TICK-TICK...", { size: 56, d: 2.2, rot: -6, col: "#fff" }) + say("r104", 1340, 200, t, { maxW: 640 }); }
// 30 WIDE: the mug from above (looking down: a ring of blue, the cocoa inside, the handle): heat lines leaving it all round, thinning out;
// the trio small on the rim; the cocoa LOSES HEAT, its temperature DECREASES
function shotAbove(t) { const cx = 860, cy = 560, R = 300, op = lerp(1, .45, clamp((t - LA("r105")) / 3));
  let s = `<rect width="1920" height="1080" fill="#C98E5C"/>` + [...Array(6)].map((_, i) => `<path d="M0 ${120 + i * 180} H1920" stroke="#B07A4A" stroke-width="6" opacity=".5"/>`).join("");
  s += heatOut19(t, cx, cy, [...Array(10)].map((_, i) => i * 36 + 10), R + 40, R + 260, { w: 12, amp: 14, op, u: 1 });
  s += `<path d="M${cx + R - 20} ${cy - 70} q190 -10 190 70 q0 80 -190 70" fill="none" stroke="${P.ink}" stroke-width="56" stroke-linecap="round"/><path d="M${cx + R - 20} ${cy - 70} q190 -10 190 70 q0 80 -190 70" fill="none" stroke="#2F7FD0" stroke-width="40" stroke-linecap="round"/>`
    + `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#4C9BE8" stroke="${P.ink}" stroke-width="10"/><circle cx="${cx}" cy="${cy}" r="${R - 34}" fill="url(#e19CocoaTop)" stroke="${P.ink}" stroke-width="6"/>`;
  s += riders19(t, [[cx - 120, cy - R + 26], [cx, cy - R + 14], [cx + 120, cy - R + 26]], 120, {});
  return s + chip(t, MK("rloses") - .2, 1500, 760, "LOSES HEAT", 56, "#fff", "#C2410C") + chip(t, MK("rdec") - .2, 1500, 900, "temperature DECREASES", 44, P.sun); }
// 31 MED: the trio on the table beside a giant glass of iced milo: heat lines from the warmer air INTO the glass (FWOOSH!)
function shotIced(t) { const g = glassE19(t), gx = 640, ty = 980, k = 2.7, a = MK("rflow") - .3;
  return `<rect width="1920" height="1080" fill="#FFE2B8"/><rect x="0" y="${ty}" width="1920" height="100" fill="#C98E5C"/><path d="M0 ${ty} H1920" stroke="${P.ink}" stroke-width="8"/>`
    + TF(gx, ty, k, g.back + g.front) + heatIn19(t, gx, ty - 420, [-160, -20, 180, 200, -200, 0], 260, 560, { w: 14, amp: 16, u: (t - a) / .9 })
    + riders19(t, [[1250, ty + 4], [1480, ty + 4], [1710, ty + 4]], 330, { mo: { flip: true, look: -3 }, po: { flip: true, look: -3 }, mp: [[0, "pointing"]], pp: [[0, "surprised"]], bp: [[0, "sit"]] })
    + sfxWord(t, a + .3, 1080, 190, "FWOOSH!", { size: 88, d: 1.3, rot: 6, col: "#FFE27A" }) + say("r106", 1460, 200, t, { maxW: 600 }); }
// 32 WIDE: the iced milo glass smaller, its thermometer in; the stem close at the right rises 5 -> 15 °C (the reading traced); GAINS HEAT
const icedT = (t) => { const a = LA("r107") + .3, b = LB("r107") + .6; return lerp(5, 15, eio(clamp((t - a) / (b - a)))); };
function shotIcedUp(t) { const Tm = icedT(t), g = glassE19(t), gx = 520, ty = 1000, k = 1.6, r = thermoIn19(t, gx, ty, k, { T: Tm, dir: 1, foot: 230, bulbY: -90, tk: .5 }), c = thClose(t, 1440, 560, 26, Tm, { span: 12, moving: Tm < 14.9 ? 1 : 0 });
  return `<rect width="1920" height="1080" fill="#173C5A"/><rect x="1080" y="40" width="720" height="1000" rx="40" fill="#22507A"/>` + TF(gx, ty, k, g.back) + r.th + TF(gx, ty, k, g.front) + r.stand
    + heatIn19(t, gx, ty - 260, [-150, -30, 180, 0], 170, 330, { w: 11, amp: 12, u: 1 }) + c.svg + redTrace(`M${n2(c.bx - 20)} ${n2(c.Y)} H${n2(c.bx + c.bw + 20)}`, 1, 8)
    + riders19(t, [[160, ty + 4], [260, ty + 4], [360, ty + 4]], 120, {}) + chip(t, MK("rgains") - .2, 560, 160, "GAINS HEAT", 56, "#fff", "#1F5FD0") + chip(t, MK("rinc") - .2, 1440, 990, "temperature INCREASES", 44, P.sun); }
// 33 MED: the trio on the table by the glass wave goodbye: "Time to get out! POP!" (the kit's POP! back follows his "POP!")
function shotBye(t) { const g = glassE19(t), ty = 900;
  return `<rect width="1920" height="1080" fill="#FFD9A8"/><rect x="0" y="${ty}" width="1920" height="180" fill="#C98E5C"/><path d="M0 ${ty} H1920" stroke="${P.ink}" stroke-width="8"/>` + TF(1600, ty, 2.2, g.back + g.front)
    + riders19(t, [[560, ty + 4], [800, ty + 4], [1040, ty + 4]], 300, { mo: { flip: false }, bo: { flip: true, look: -3 }, mp: [[0, "sit"], ...waveOnce(LA("r108") + .1)], bp: [[0, "sit"], ...waveOnce(LA("r108") + .3)], pp: [[0, "pointing"]] }); }
// the POP! back's destination: the Help Desk wide, the trio at full size (Momo in front of the desk)
const popDst = (t) => deskWide(t, { momoFront: 1, mx: 1330, px: 1560, th: 1, bp: [[0, "cheer"], [MK("popmove") + TRX.dur(TRS, "pop") + .6, "sit"]], bo: { achieved: true }, mp: [[0, "sit"]], pp2: [[0, "sit"]] });

const SH_RIDE = () => [
  /* 26 WIDE (the ride opens on its wide): the big mug close, the trio small on the desk (Heart: shrink!) */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "mug"], scene: "ride", label: "WIDE: the big mug of cocoa close, the trio small on the desk (Heart: shrink!)", away: 1, render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Heat Wave SHRINK in (the transition kit, ../transitions.js: the trio float into the cocoa's surface) */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: shotRideUp, at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio onto the cocoa's surface` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["momo", "pip", "basil", "heat-ribbon"], scene: "ride", label: "MEDIUM: the trio ride a wiggly heat line up off the cocoa; Pip: where are we going?", away: 1, render: (t) => shotRideUp(t) + say("r102", 760, 200, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["mug-spread"], scene: "ride", label: "WIDE: heat lines spread out of the mug in all directions, into the air and the table (SURROUNDINGS pops; WHOOSH!)", render: (t) => shotSpread(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["basil", "momo", "thermometer"], scene: "ride", label: "TWO-SHOT: Basil and Momo on the rim watch the cocoa's thermometer fall 60, 50, 40 (TICK-TICK...)", away: 1, render: (t) => shotDrop(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["mug-above"], scene: "ride", label: "WIDE: the mug from above, its heat lines thinning out (LOSES HEAT, temperature DECREASES)", away: 1, render: (t) => shotAbove(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "MED", subj: ["momo", "pip", "basil", "iced"], scene: "ride", label: "MEDIUM: the trio beside a glass of iced milo, heat lines from the air into it (FWOOSH!)", away: 1, render: (t) => shotIced(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "WIDE", subj: ["iced-rise"], scene: "ride", label: "WIDE: the iced milo's thermometer rises 5 -> 15 °C (GAINS HEAT)", away: 1, render: (t) => shotIcedUp(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "MED", subj: ["momo", "pip", "basil", "bye"], scene: "ride", label: "MEDIUM: the trio by the glass wave goodbye; Pip: Time to get out! POP!", away: 1, render: (t) => shotBye(t) + say("r108", 800, 360, t, { maxW: 520 }) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size at the Help Desk */
  TRX.shot("pop", TRS, MK("popmove"), { src: shotBye, dst: popDst, from: [800, 760], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size at the Help Desk` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["momo", "basil", "pip", "desk"], scene: "ride", label: "WIDE: back to size at the Help Desk", away: 1, render: (t) => popDst(t) + HUD(t) },
];
