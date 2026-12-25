// s2.js: P4 EP21 Explained: ZOOM IN! (Dr Binocs style: the dive onto the rods' bottom ends in the hot water; heat lines from the hot water
// INTO each rod's bottom; the metal rod alone, heat climbing it from the HOTTER PART to the COOLER PART; the metal rod: GOOD CONDUCTOR OF
// HEAT (pops; the rod red-traced, the heat racing up it); the wooden and plastic rods: POOR CONDUCTOR OF HEAT (pops; red-traced, the heat
// creeping); MARK SENTENCE CARD 1 (s3.js); Momo: why does a metal spoon feel colder?; the two spoons at the same temperature, heat lines
// leaving the paw quickly into the metal one, slowly into the wooden one) and THE RIDE UP THE RODS (The Magic School Bus: the Heat Wave
// shrink to the foot of the rods in the hot water; Pip takes the metal rod; he whizzes up it on a heat line (ZOOM!); its wax melts (DRIP!);
// Basil and Momo creep up the wooden rod (CREEP... CREEP...); its wax still solid; "Still solid! Time to get out! POP!"; the Heat Wave POP!
// back). Camera moves: the two of the episode (the ZOOM IN! dive, the Heat Wave shrink in).
const TRS = "heat";   // the SHRINK / POP! transition style (../transitions.js): the theme map (TRANSITIONS.md): Heat (P4 EP18-22) -> Heat Wave
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const divider = `<path d="M960 170 V1000" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`;
const deskSrc = (t) => deskWide(t, { bp: [[0, "sit"]], mp: [[0, "sit"]], pp2: [[0, "thinking"]] });

// 15: the rods' bottom ends in the hot water, big (the trough seen close), heat lines from the water INTO each rod's bottom end
function shotInto(t) { const a = LA("z102") + .3;
  return plainBackdrop({ c0: "#FFF6E6", c1: "#F2D2A8" }) + TF(960, 1030, 1.5, rodsTank21(t, { into: clamp((t - a) / 1.2), water: 1 }))
    + chip(t, MK("zbottom") - .2, 960, 240, "heat flows INTO the bottom of each rod", 48, "#fff", "#C2410C"); }
// 16: the metal rod alone in the hot water (dark backdrop): heat lines climbing it; HOTTER PART (the bottom) · COOLER PART (the top)
function shotClimb(t) { const a = LA("z103"), x = 820, yb = 1010, L = 800, w = 120, u = clamp((t - a) / 2.2);
  return `<rect width="1920" height="1080" fill="#1E4A6E"/><rect x="0" y="860" width="1920" height="220" fill="url(#e21Water)"/><path d="M0 860 H1920" stroke="#FFFFFF" stroke-width="6" opacity=".7"/>`
    + TF(x, yb, 1, rod21("metal", L, w)) + TF(x, yb - L, 1, wax21(t, w, 0))
    + HL21(t, x - 20, yb - 60, x - 20, yb - 60 - (L - 160) * u, { w: 16, amp: 14, wl: 60 }) + HL21(t, x + 30, yb - 30, x + 30, yb - 30 - (L - 220) * clamp(u * 1.1 - .1), { w: 13, amp: 12, wl: 54, ph: 2 })
    + partTag(t, MK("zhotter") - .1, 1340, 820, "HOTTER PART", "", "#C2410C", x + w / 2 + 10, 840, { size: 50 })
    + partTag(t, MK("zcooler") - .1, 1340, 330, "COOLER PART", "", "#1F6FD0", x + w / 2 + 10, yb - L + 60, { size: 50 }); }
// 17: the metal rod lying across the frame (a pale steel-blue backdrop): heat lines race along it; red trace along the rod; GOOD CONDUCTOR
// OF HEAT pops; the chip "heat flows QUICKLY"
function shotGood(t) { const a = MK("zquick") - .3, y = 620, x0 = 300, x1 = 1700, w = 110, tr = clamp((t - MK("kwgood") - .2) / .8);
  return `<rect width="1920" height="1080" fill="#DCEBF5"/><rect x="0" y="0" width="1920" height="1080" fill="url(#pbD)" opacity=".5"/>`
    + `<g transform="translate(${x0} ${y}) rotate(90)">${rod21("metal", x1 - x0, w)}</g>`
    + [0, 1].map((i) => HL21(t, x0 + 60, y - 22 + i * 44, x0 + 60 + (x1 - x0 - 160) * clamp((t - a) * 1.6 - i * .15), y - 22 + i * 44, { w: 11, amp: 7, wl: 44, ph: i * 1.7 })).join("")
    + (tr > 0 ? redTrace(`M${x0 + 10} ${y - w / 2 - 14} H${x1 - 10}`, tr, 9) : "")
    + `<rect x="${x0 - 260}" y="${y - 70}" width="260" height="140" rx="20" fill="url(#e21Water)" stroke="#5E95B8" stroke-width="6"/>` + T(x0 - 130, y + 12, "HOT", 40, "#C2410C", { read: 1 })
    + chip(t, a + .1, 960, 830, "heat flows QUICKLY through METAL", 52, "#fff", "#3E4450"); }
// 18: the wooden and plastic rods side by side (a warm brown backdrop): heat lines creep a little way up each; POOR CONDUCTOR OF HEAT pops;
// a red trace along each rod; "heat flows SLOWLY"
function shotPoor(t) { const a = LA("z105"), xs = [560, 1160], kinds = ["wood", "plastic"], yb = 1000, L = 600, w = 110, tr = clamp((t - MK("kwpoor") - .2) / .8);
  return `<rect width="1920" height="1080" fill="#5A3A26"/><rect x="0" y="880" width="1920" height="200" fill="url(#e21Water)"/><path d="M0 880 H1920" stroke="#FFFFFF" stroke-width="6" opacity=".7"/>`
    + xs.map((x, i) => TF(x, yb, 1, rod21(kinds[i], L, w)) + TF(x, yb - L, 1, wax21(t, w, 0)) + HL21(t, x, yb - 60, x, yb - 60 - 220 * clamp((t - a) / 4), { w: 14, amp: 12, wl: 50, ph: i })
      + (tr > 0 ? redTrace(`M${x + w / 2 + 16} ${yb - 60} V${yb - L + 20}`, tr, 9) : "")).join("")
    + chip(t, LA("z105") - .1, 300, 780, "WOOD", 54, "#fff", ROD21.wood.line) + chip(t, MK("zplastic") - .1, 1440, 780, "PLASTIC", 54, "#fff", ROD21.plastic.line)
    + chip(t, MK("zslow") - .2, 960, 980, "heat flows SLOWLY", 52, P.sun); }
// 21: Momo close (the Help Desk blurred), a metal spoon and a wooden spoon standing in a jar beside her
function shotMomoSpoons(t) { return deskCU(760) + `<g transform="translate(560 900)"><rect x="-150" y="-240" width="300" height="250" rx="30" fill="#EAF6FD" stroke="#5E95B8" stroke-width="8" opacity=".95"/></g>`
  + spoon21(470, 860, 500, 330, "metal", 34) + spoon21(650, 860, 640, 310, "wood", 34) + `<rect x="410" y="660" width="300" height="250" rx="30" fill="#EAF6FD" stroke="#5E95B8" stroke-width="8" opacity=".55"/>`
  + chip(t, MK("zspoon") - .2, 470, 230, "METAL", 46, "#fff", ROD21.metal.line) + chip(t, MK("zspoon") + .3, 690, 990, "WOOD", 46, "#fff", ROD21.wood.line)
  + stageCast("momo", 1300, 1430, 1250, t, { flip: true, look: -2, poses: [[0, "thinking"]] }) + say("z106", 1080, 260, t, { maxW: 600 }); }
// 22: the two spoons, each lying on a palm-up paw; both 30 °C (the same temperature); heat lines leave the paw QUICKLY into the metal spoon
// (three long), SLOWLY into the wooden one (one short); FEELS COLDER under the metal one
function shotTwoSpoons(t) { const a = MK("zpaw") - .3, u = clamp((t - a) / .8);
  // each panel: a spoon lying across a palm-up paw (the paw clipped to its panel); heat lines run from the paw ALONG the handle: far and fast
  // in the metal spoon, only a little way in the wooden one
  const one = (x0, kind, far, id) => { const px = x0 + 330, py = 720, sx = px - 120, ex = px + 380;
    return `<clipPath id="${id}"><rect x="${x0}" y="150" width="900" height="890" rx="30"/></clipPath><g clip-path="url(#${id})">` + TF(px, py, .55, pawUp20()) + spoon21(sx, py - 52, ex, py - 64, kind, 34) + TF(px, py, .55, pawUp20({ front: 1 })) + `</g>`
      + [0, 1].map((i) => HL21(t, px - 40, py - 62 + (i - .5) * 16, px - 40 + far * clamp(u * (kind === "metal" ? 1.5 : .6) - i * .12), py - 64 + (i - .5) * 16, { w: 9, amp: 6, wl: 26, ph: i * 2 })).join(""); };
  return `<rect width="1920" height="1080" fill="#2A2266"/>` + `<rect x="40" y="150" width="900" height="890" rx="30" fill="#3E3275"/><rect x="980" y="150" width="900" height="890" rx="30" fill="#3E3275"/>`
    + one(40, "metal", 380, "e21p1") + one(980, "wood", 110, "e21p2")
    + chip(t, MK("zsame") - .2, 490, 400, "METAL SPOON 30 °C", 46, "#fff", ROD21.metal.line) + chip(t, MK("zsame") + .1, 1430, 400, "WOODEN SPOON 30 °C", 46, "#fff", ROD21.wood.line)
    + chip(t, MK("zpaw") + .3, 490, 900, "heat leaves the paw QUICKLY", 40, P.sun) + chip(t, MK("zpaw") + .6, 1430, 900, "heat leaves the paw SLOWLY", 40, "#fff")
    + chip(t, MK("zfeels") - .2, 490, 520, "feels COLDER", 50, "#fff", "#1F6FD0") + divider; }
const SH_ZOOM = () => [
  /* 14 WIDE (the zoom opens on its wide): the trio at the Help Desk, the wax-rod test on the desk; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "desk"], scene: "zoom", label: "WIDE: the trio at the Help Desk, the wax-rod test on the desk; Heart: ZOOM IN!", render: (t) => deskSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the rods' bottom ends in the hot water */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["rods"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the rods' bottom ends in the hot water",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, deskSrc(t), shotInto(MK("move") + .7)) + sfxWord(t, MK("move") + .02, 1350, 260, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["rod-bottoms"], scene: "zoom", label: "INSERT: the rods' bottom ends in the hot water, heat lines into each", render: (t) => shotInto(t) + HUD(t) },
  { t0: gapCut("z102", "z103"), kind: "INS", subj: ["metal-climb"], scene: "zoom", label: "INSERT: the metal rod alone, heat lines climbing it (HOTTER PART at the bottom, COOLER PART at the top)", render: (t) => shotClimb(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["metal-good"], scene: "zoom", label: "INSERT: the metal rod, heat racing along it, red-traced (GOOD CONDUCTOR OF HEAT pops)", render: (t) => shotGood(t) + HUD(t) },
  { t0: gapCut("z104", "z105", .93), kind: "INS", subj: ["wood-plastic-poor"], scene: "zoom", label: "INSERT: the wooden and plastic rods, heat creeping, red-traced (POOR CONDUCTOR OF HEAT pops)", render: (t) => shotPoor(t) + HUD(t) },
  { t0: gapCut("m101", "z106"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo with a metal spoon and a wooden spoon in a jar: why does the metal one feel colder?", render: (t) => shotMomoSpoons(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["two-spoons"], scene: "zoom", label: "INSERT: the two spoons, both 30 °C; heat leaves the paw quickly into the metal one, slowly into the wooden one", render: (t) => shotTwoSpoons(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 23 WIDE: the wax-rod test close on the desk, the trio small beside it on the desk top (Heart: shrink!)
const RW0 = { x: 1060, ty: 960, k: .92 };
function shotRideWide(t) { return deskCU(900, 2.2, 6) + `<rect x="-20" y="${RW0.ty - 6}" width="1960" height="40" rx="8" fill="#E9E2D4" stroke="#A39B8C" stroke-width="5"/><rect x="-20" y="${RW0.ty + 30}" width="1960" height="200" fill="#2E8C85" stroke="${P.ink}" stroke-width="5"/>`
    + TF(RW0.x, RW0.ty, RW0.k, rodsTank21(t, { water: 1 }))
    + stageCast("pip", 150, RW0.ty + 4, 210, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 300, RW0.ty + 4, 220, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("basil", 460, RW0.ty + 4, 230, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => [RW0.x + RX21[0] * RW0.k, RW0.ty - 100 * RW0.k];
// in the hot water: a warm field with soft light bands
const water21 = (t) => `<rect width="1920" height="1080" fill="url(#e21Water)"/>` + [...Array(5)].map((_, i) => `<path d="M${n2(-200 + i * 480 + 60 * Math.sin(t * .7 + i))} -40 L${n2(40 + i * 480 + 60 * Math.sin(t * .7 + i))} 1120" stroke="#fff" stroke-width="${60 + 20 * (i % 2)}" opacity=".14"/>`).join("");
// a rod seen big and upright (a column at x, width w, from y0 down past the bottom edge)
const column21 = (kind, x, w, y0, y1 = 1120) => TF(x, y1, 1, rod21(kind, y1 - y0, w));
// 24 MED: at the foot of the rods in the hot water: the metal rod's foot at the left (Pip on a heat line at its foot), the wooden rod's foot at
// the right (Basil and Momo); the trough's floor
function shotFeet(t) { const floor = 990;
  return water21(t) + column21("metal", 560, 230, -40, floor - 70) + column21("wood", 1400, 230, -40, floor - 70) + `<rect x="0" y="${floor}" width="1920" height="90" fill="#9FC4DA" stroke="${P.ink}" stroke-width="6"/>`
    + HL21(t, 300, floor - 40, 520, floor - 160, { w: 16, amp: 12, wl: 50 }) + HL21(t, 1640, floor - 40, 1460, floor - 140, { w: 16, amp: 12, wl: 50, ph: 2 })
    + stageCast("pip", 330, floor + 4, 330, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("basil", 1700, floor + 4, 330, t, { flip: true, look: -3, poses: [[0, "thinking"]] }) + stageCast("momo", 1080, floor + 4, 310, t, { look: 2, poses: [[0, "surprised"]] })
    + chip(t, MK("rmetal1") - .2, 560, 200, "METAL ROD", 50, "#fff", ROD21.metal.line) + chip(t, SCN.ride.t0 + 3, 1400, 200, "WOODEN ROD", 50, "#fff", ROD21.wood.line); }
// a heat ribbon the riders stand on (from (x0, y0) to (x1, y1)); y at x along it
const ribY = (t, x, x0, y0, x1, y1, sp = 4) => lerp(y0, y1, (x - x0) / (x1 - x0)) + 22 * Math.sin((x - x0) / 140 - t * sp);
function ribbon21(t, x0, y0, x1, y1, sp = 4) { let d = "", e = ""; for (let x = x0; x <= x1; x += 12) { d += (x === x0 ? "M" : " L") + `${x} ${n2(ribY(t, x, x0, y0, x1, y1, sp))}`; }
  for (let x = x1; x >= x0; x -= 12) e += ` L${x} ${n2(ribY(t, x, x0, y0, x1, y1, sp) + 46)}`;
  const ex = x1, ey = ribY(t, x1, x0, y0, x1, y1, sp), a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
  return `<path d="${d}${e}Z" fill="#FF8A2A" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/><path d="${d}" stroke="#FFD08A" stroke-width="8" fill="none" opacity=".8"/>`
    + `<g transform="translate(${ex} ${n2(ey + 23)}) rotate(${n2(a)})"><path d="M-10 -73 L100 0 L-10 73Z" fill="#FF8A2A" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/></g>`; }
// a rod lying along a slope (the ride's view up a rod): from (x0, y0) (low) to (x1, y1) (high), width w
const slopeRod = (kind, x0, y0, x1, y1, w) => { const a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI + 90, L = Math.hypot(x1 - x0, y1 - y0); return `<g transform="translate(${x0} ${y0}) rotate(${n2(a)})">${rod21(kind, L, w)}</g>`; };
// 25 WIDE: Pip whizzes up the metal rod on the heat line (ZOOM!): the rod a long slope, the ribbon on it, Pip racing up (speed lines)
function shotWhizz(t) { const x0 = 120, y0 = 1000, x1 = 1600, y1 = 400, a = LA("r103") - .2, prog = clamp((t - a) / 2.6), px = lerp(260, 1340, eio(prog));
  return `<rect width="1920" height="1080" fill="#FFE0C4"/>` + `<g opacity=".35">${[...Array(7)].map((_, i) => `<path d="M${-200 + i * 330} 1200 L${200 + i * 330} -100" stroke="#fff" stroke-width="70"/>`).join("")}</g>`
    + slopeRod("metal", x0, y0 + 80, x1 + 80, y1 + 30, 170) + ribbon21(t, x0, y0 - 40, x1, y1 - 90, 9)
    + [0, 1, 2].map((i) => `<path d="M${n2(px - 120 - i * 60)} ${n2(ribY(t, px, x0, y0 - 40, x1, y1 - 90, 9) - 60 - i * 40)} l-130 30" stroke="${P.ink}" stroke-width="8" stroke-linecap="round" opacity="${n2(.5 * (prog > 0 && prog < 1 ? 1 : 0))}"/>`).join("")
    + stageCast("pip", px, ribY(t, px, x0, y0 - 40, x1, y1 - 90, 9) + 4, 230, t, { poses: [[0, "surprised"]], achieved: true, rock: 2 })
    + chip(t, MK("rquick") - .2, 1450, 980, "the heat flows QUICKLY", 50, P.sun) + chip(t, MK("rup") - .2, 520, 300, "METAL ROD", 50, "#fff", ROD21.metal.line)
    + sfxWord(t, MK("rup") - .1, 900, 260, "ZOOM!", { size: 100, d: 1.3, rot: -8 }); }
// 26 INSERT: the top of the metal rod close (a sky-blue backdrop): its wax blob melting and dripping (DRIP!), Pip beside it on the rod's top
function shotDrip(t) { const x = 760, top = 560, w = 330, m = clamp((t - LA("r104") + .2) / 2.4), rx = 1060, ry = 600;
  return `<rect width="1920" height="1080" fill="#A9DBF5"/><rect width="1920" height="1080" fill="url(#pbD)" opacity=".4"/>` + TF(x, 1300, 1, rod21("metal", 1300 - top, w)) + TF(x, top, 1, wax21(t, w, m, { ph: .2 }))
    + HL21(t, x + 90, 1080, x + 90, top + 120, { w: 16, amp: 12, wl: 50 }) + ribbon21(t, 900, 1080, 1260, 640, 3)
    + stageCast("pip", 1160, ribY(t, 1160, 900, 1080, 1260, 640, 3) + 4, 300, t, { flip: true, look: -3, poses: [[0, "surprised"]] }) + chip(t, MK("rmelting") - .1, 1500, 860, "MELTING", 56, P.sun)
    + sfxWord(t, MK("rmelting") + .2, 360, 820, "DRIP!", { size: 92, d: 1.3, rot: 6 }); }
// 27 TWO: Basil and Momo creep up the wooden rod (CREEP... CREEP...): the wooden rod a slope, a short slow ribbon, the two near its foot
function shotCreep(t) { const x0 = 160, y0 = 980, x1 = 1760, y1 = 300, prog = clamp((t - LA("r105")) / 6), ex = lerp(860, 980, prog);
  return `<rect width="1920" height="1080" fill="#3B2A54"/>` + slopeRod("wood", x0, y0 + 60, x1, y1 + 10, 190) + ribbon21(t, x0, y0 - 60, ex, lerp(y0, y1, (ex - x0) / (x1 - x0)) - 110, 1.5)
    + stageCast("momo", lerp(430, 480, prog), ribY(t, lerp(430, 480, prog), x0, y0 - 60, ex, lerp(y0, y1, (ex - x0) / (x1 - x0)) - 110, 1.5) + 4, 380, t, { poses: [[0, "thinking"]], look: 3 })
    + stageCast("basil", lerp(700, 760, prog), ribY(t, lerp(700, 760, prog), x0, y0 - 60, ex, lerp(y0, y1, (ex - x0) / (x1 - x0)) - 110, 1.5) + 4, 400, t, { flip: true, look: -2, poses: [[0, "sit"]] })
    + chip(t, LA("r105") + .2, 1400, 900, "WOODEN ROD", 50, "#fff", ROD21.wood.line)
    + sfxWord(t, LA("r105") - .3, 1320, 560, "CREEP...", { size: 84, d: 1.4, rot: -5 }) + sfxWord(t, MK("rslow") - .2, 1360, 400, "CREEP...", { size: 76, d: 1.4, rot: 5 }); }
// 28 WIDE: the top of the wooden rod (a deep green backdrop), its wax a hard blob, untouched; STILL SOLID; the heat line far below
function shotSolid(t) { const x = 820, top = 380, w = 300;
  return `<rect width="1920" height="1080" fill="#1F5A48"/><g opacity=".2">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`
    + TF(x, 1200, 1, rod21("wood", 1200 - top, w)) + TF(x, top, 1, wax21(t, w, 0)) + HL21(t, x, 1100, x, 1040, { w: 14, amp: 10, wl: 40 })
    + redTrace(`M${x - w * .95 - 18} ${top + 6} Q${x - w * .95 - 18} ${top - w * .95 - 22} ${x} ${top - w * .95 - 22} Q${x + w * .95 + 18} ${top - w * .95 - 22} ${x + w * .95 + 18} ${top + 6}`, clamp((t - MK("rsolid") + .1) / .6), 9)
    + chip(t, MK("rsolid") - .2, 1450, 330, "STILL SOLID", 60, P.sun) + chip(t, MK("rwood") - .2, 1450, 760, "the heat flows SLOWLY", 46, "#fff", ROD21.wood.line); }
// 29 MED: the trio at the foot of the rods (the hot water, a cooler tint: not the shot before), wave goodbye: "Still solid! Time to get out! POP!"
function shotBye(t) { const floor = 960;
  return `<rect width="1920" height="1080" fill="#F6B98A"/>` + column21("metal", 200, 180, -40, floor - 50) + column21("plastic", 960, 180, -40, floor - 50) + column21("wood", 1720, 180, -40, floor - 50)
    + `<rect x="0" y="${floor}" width="1920" height="120" fill="#9FC4DA" stroke="${P.ink}" stroke-width="6"/>`
    + stageCast("momo", 560, floor + 4, 320, t, { poses: [[0, "sit"], ...waveOnce(LB("r107") - .1)] }) + stageCast("basil", 1250, floor + 4, 330, t, { flip: true, look: -2, poses: [[0, "sit"], ...waveOnce(LB("r107"))] }) + stageCast("pip", 1480, floor + 4, 310, t, { flip: true, look: -2, poses: [[0, "pointing"]] }); }
// the POP! back's destination: the Help Desk wide, the trio at full size
const popDst = (t) => deskWide(t, { bj: [[MK("popmove") + TRX.dur(TRS, "pop") + .1, 16]], mp: [[0, "sit"]], pp2: [[0, "sit"]] });

const SH_RIDE = () => [
  /* 23 WIDE (the ride opens on its wide): the wax-rod test close, the trio small on the desk (Heart: shrink!) */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "rods"], scene: "ride", label: "WIDE: the wax-rod test close, the trio small on the desk (Heart: shrink!)", away: 1, render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Heat Wave SHRINK in (the transition kit, ../transitions.js: the trio into the hot water at the foot of the rods) */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: shotFeet, at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into the hot water at the foot of the rods` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "basil", "momo", "rod-feet"], scene: "ride", label: "MEDIUM: at the foot of the metal rod and the wooden rod in the hot water; Pip: I'll take the metal one", away: 1, render: (t) => shotFeet(t) + say("r102", 760, 520, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["pip", "metal-whizz"], scene: "ride", label: "WIDE: Pip whizzes up the metal rod on the heat line (ZOOM!)", away: 1, render: (t) => shotWhizz(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "INS", subj: ["pip", "metal-wax"], scene: "ride", label: "INSERT: the wax on top of the metal rod melts and drips (DRIP!), Pip beside it", away: 1, render: (t) => shotDrip(t) + say("r104", 1380, 300, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "TWO", subj: ["basil", "momo", "wood-creep"], scene: "ride", label: "TWO-SHOT: Basil and Momo creep up the wooden rod (CREEP... CREEP...)", away: 1, render: (t) => shotCreep(t) + say("r105", 960, 200, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "WIDE", subj: ["wood-wax"], scene: "ride", label: "WIDE: the top of the wooden rod, its wax still a hard blob (STILL SOLID)", away: 1, render: (t) => shotSolid(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["momo", "pip", "basil", "bye"], scene: "ride", label: "MEDIUM: the trio at the foot of the rods wave goodbye; Momo: Still solid! Time to get out! POP!", away: 1, render: (t) => shotBye(t) + say("r107", 960, 330, t, { maxW: 560 }) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size at the Help Desk */
  TRX.shot("pop", TRS, MK("popmove"), { src: shotBye, dst: popDst, from: [960, 760], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size at the Help Desk` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["momo", "basil", "pip", "desk"], scene: "ride", label: "WIDE: back to size at the Help Desk", render: (t) => popDst(t) + HUD(t) },
];
