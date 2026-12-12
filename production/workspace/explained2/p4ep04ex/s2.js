// s2.js: P4 EP4 Explained: ZOOM IN! (Dr Binocs style: the cactus big on a plain backdrop; the plastic leaves peel off; one part at a time,
// lit, red-traced, labelled: SPINE-LIKE LEAVES, the water-loss chip, the goat, GREEN STEM, the cut-away of a different cactus: STORES
// WATER) and THE RIDE (The Magic School Bus: the trio shrink into a drop of water: root -> the thick green stem -> stored -> a spine lets
// out very little water -> the whole stem full; POP! back). Camera moves: the two of the episode (the ZOOM IN! dive, the shrink into the drop).
const LAB = (s) => `<g data-lab="1">${s}</g>`;
const kwChip = (t, t0, x, y) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, "⭐ KEY WORD", 34, P.sun, P.ink, { w: 700 })));
const circD = (x, y, r) => `M${n2(x + r)} ${n2(y)} A${n2(r)} ${n2(r)} 0 1 1 ${n2(x - r)} ${n2(y)} A${n2(r)} ${n2(r)} 0 1 1 ${n2(x + r)} ${n2(y)}`;
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
// the zoom scene's wide: the trio round the cactus on the Help Desk (a new angle: a little closer than the welcome)
const ZC = [1.35, 960, 690];
function deskSrc(t, o = {}) { const c = ZC, at = (p) => camPt(c, p);
  let s = `<g data-layer="bg">${CAM(bg("vd3"), c[0], c[1], c[2])}</g>`;
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: o.bp || [[0, "pointing"]], look: -4 }); }
  s += CAM(deskW(t) + TF(CXDESK[0], CXDESK[1], CXDESK[2], cactusE4(t, { leaves: o.leaves, soil: o.drop })) + (o.drop ? TF(CXDESK[0] - 128 * CXDESK[2], CXDESK[1] - 176 * CXDESK[2], .55, `<circle cy="-12" r="58" fill="#FFF6B0" opacity="${n2(.35 + .2 * Math.sin(t * 5))}"/>` + waterDrop(1)) : ""), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 120, y, MOM[2] * c[0], t, { poses: o.mp || [[0, "pointing"]], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: o.pp || [[0, "thinking"]], look: -4 }); }
  return s; }
const waterDrop = (k = 1) => `<g transform="scale(${k})"><path d="M0 -60 Q34 -14 34 14 A34 34 0 0 1 -34 14 Q-34 -14 0 -60Z" fill="#BFE6FF" opacity=".9" stroke="#3C8FCB" stroke-width="5"/><ellipse cx="-12" cy="2" rx="8" ry="14" fill="#fff" opacity=".8"/></g>`;
// the big cactus on the clean backdrop (ZOOM IN!): base at (X, Y), scale K; screen point of a local point
const ZX = { X: 960, Y: 1050, K: 1.72 };
const zpt = (p, z = ZX) => [z.X + z.K * p[0], z.Y + z.K * p[1]];
const bigCactus = (t, o = {}, z = ZX) => TF(z.X, z.Y, z.K, cactusE4(t, o));
// 16: the plastic leaves peel off one by one (SKRITCH! x3) and drop out of the frame
const PEEL = (i) => MK("peel") + i * .42;
function shotPeel(t, still) { const pe = [0, 1, 2].map((i) => still ? 0 : clamp((t - PEEL(i)) / .8));
  return plainBackdrop() + bigCactus(t, { leaves: pe }) + (still ? "" : [0, 1, 2].map((i) => sfxWord(t, PEEL(i), [560, 1330, 1250][i], [330, 420, 200][i], "SKRITCH!", { size: 72, d: .55, rot: [-8, 6, -4][i] })).join("")); }
// 17: the spines in clusters along the ribs, lit; "lives in dry places" (a sun chip)
function shotSpines(t) { const g = clamp((t - MK("spines") + .3) / .6), dz = { X: 900, Y: 1100, K: 1.95 };
  return plainBackdrop({ c0: "#FFF6DD", c1: "#F2D9A8" }) + bigCactus(t, { spineHi: g }, dz) + (t >= MK("dry") - .1 ? LAB(TF(1560, 260, spring(t, MK("dry") - .1, .4), `<circle cx="-150" r="44" fill="#FFC93A" stroke="${P.ink}" stroke-width="6"/>` + [...Array(8)].map((_, i) => `<path d="M${n2(-150 + 56 * Math.cos(i * Math.PI / 4))} ${n2(56 * Math.sin(i * Math.PI / 4))} L${n2(-150 + 74 * Math.cos(i * Math.PI / 4))} ${n2(74 * Math.sin(i * Math.PI / 4))}" stroke="#E89A1A" stroke-width="8" stroke-linecap="round"/>`).join("") + tpill(80, 0, "lives in dry places", 44, "#fff", P.ink, { w: 700 }))) : "")
    + (g > 0 ? LAB(partTag(t, MK("spines") - .1, 1480, 820, "SPINES", "in clusters on the ribs", "#A66A00", ...zpt(AREOLES[18], dz))) : ""); }
// 18: SPINE-LIKE LEAVES: close on one cluster, a red trace round it
const SLA = 18;   // the cluster we circle (an areole near the middle of the body)
function shotSpineLeaf(t) { const z = { K: 3.6, X: 0, Y: 0 }, a = AREOLES[SLA]; z.X = 760 - z.K * a[0]; z.Y = 560 - z.K * a[1]; const u = clamp((t - MK("sl") + .4) / .9);
  return plainBackdrop({ c0: "#F4FBEA", c1: "#D6EDC0" }) + bigCactus(t, { spineHi: .6 }, z) + LAB(redTrace(circD(760, 560, 175), u, 12)) + LAB(partTag(t, MK("sl") + .1, 1440, 820, "SPINE-LIKE LEAVES", "the cactus's leaves", "#C4170F", 760 + 124, 560 + 124)) + kwChip(t, MK("sl") + .4, 1440, 650); }
// 20: a flat leaf beside a spine: LOSES MORE WATER vs LOSES VERY LITTLE WATER; then REDUCE WATER LOSS
const divider = `<path d="M960 170 V1000" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`;
function shotWaterLoss(t) { const tl = MK("little") - .2;
  let s = plainBackdrop({ c0: "#EEF7FF", c1: "#C7DDF0" }) + divider + TF(150, 560, 2.2, `<g transform="rotate(-12)">${hibLeaf({ id: "wl" })}</g>`) + waterLoss(t, 230, 480, 760, 420, 14, 2.0)
    + TF(1440, 520, 4.4, spineCluster(0, 0, -90, 1)) + (t >= tl ? waterLoss(t * .5, 1430, 420, 1450, 420, 1, 1.6) : "");
  s += LAB(TF(480, 250, 1, tpill(0, 0, "a flat leaf", 44, "#fff", P.ink, { w: 700 }))) + LAB(TF(1440, 250, 1, tpill(0, 0, "a spine-like leaf", 44, "#fff", P.ink, { w: 700 })));
  s += chip(t, tl - .4, 480, 800, "LOSES MORE WATER", 46, "#fff") + chip(t, tl, 1440, 800, "LOSES VERY LITTLE WATER", 42, "#fff");
  return s + chip(t, MK("reduce") - .1, 960, 950, "SPINE-LIKE LEAVES REDUCE WATER LOSS", 48); }
// 22: a goat sniffs the spines and springs back (BOING!), unhurt, then trots away facing the way it goes
function shotGoat(t) { const t0 = gapCut("z106", "z107"), a = t0 + .2, b = a + 1.3, sn0 = b + .1, bo = sn0 + .75, tu = bo + .55, out = tu + .1;
  let gx, flip = false, step = 0, sniff = 0, st = 0, lift = 0;
  if (t < b) { const u = clamp((t - a) / (b - a)); gx = lerp(-320, 820, eo(u)); step = (t - a) * 2.2; }
  else if (t < bo) { gx = 820 + 30 * clamp((t - sn0) / .5); sniff = clamp((t - sn0) / .4); }
  else if (t < tu) { gx = 850; st = 1; lift = 60 * hop(t, bo, .45); sniff = 1 - clamp((t - bo) / .2); }
  else { flip = true; const u = clamp((t - out) / 1.6); gx = lerp(850, -420, ei(u)); step = (t - out) * 2.4; st = .4; }
  const G = TF(gx, 1000 - lift, 1.25, goatE4(t, { step, sniff, startle: st }), 0, undefined);
  return plainBackdrop({ c0: "#FFF4DC", c1: "#EBD3A2" }) + `<rect y="990" width="1920" height="90" fill="#E2C48E"/>` + TF(1380, 1000, 1.1, cactusE4(t, {}))
    + (flip ? `<g transform="translate(${n2(2 * gx)} 0) scale(-1 1)">${G}</g>` : G) + sfxWord(t, bo, 780, 380, "BOING!", { size: 96, d: .8, rot: -8 })
    + chip(t, MK("protect") - .1, 960, 150, "SHARP SPINES PROTECT IT FROM ANIMALS", 46, "#fff"); }
// 23: GREEN STEM: a red trace down the outline, the stem lit green
const GZ = { X: 960, Y: 1060, K: 1.7 };
function shotGreenStem(t) { const u = clamp((t - MK("stem") + .1) / 1.4), g = clamp((t - MK("green") + .2) / .5);
  return plainBackdrop({ c0: "#F2FBE8", c1: "#CBE7B0" }) + TF(GZ.X, GZ.Y, GZ.K, cactusE4(t, { stemHi: g * .9 }) + redTrace(CX_OUTLINE, u, 12, GZ.K))
    + LAB(partTag(t, MK("stem") + .3, 1560, 520, "GREEN STEM", "thick and green", "#2E7D1F", ...zpt([CXG.RX * .96, CXG.CY - 40], GZ))); }
// 24: GREEN STEM: MAKES FOOD (the label chip); the spines are leaves, but here the STEM makes the food
function shotMakesFood(t) { const z = { X: 560, Y: 1000, K: 1.35 };
  return plainBackdrop({ c0: "#FFFBEF", c1: "#E9F2CF" }) + TF(z.X, z.Y, z.K, cactusE4(t, { stemHi: .8 })) + LAB(partTag(t, gapCut("z108", "z109") + .25, 1380, 430, "GREEN STEM", "makes the food", "#2E7D1F", ...zpt([CXG.RX * .9, CXG.CY], z), { size: 70, lsize: 46 }))
    + chip(t, MK("makes") + .3, 1380, 760, "in a cactus: the stem, not the leaves", 40, "#fff"); }
// 26: inside a cactus stem: a DIFFERENT, healthy cactus (tall) and its cut face (green skin, pale juicy flesh)
function shotCutaway(t) { const t0 = MK("inside") - .2;
  return plainBackdrop({ c0: "#FFF8EE", c1: "#EADCC4" }) + TF(420, 1010, 1.0, cactusCol({ cut: true })) + LAB(TF(420, 380, 1, tpill(0, 0, "a different cactus", 42, "#fff", P.ink, { w: 700 })))
    + TF(1300, 520, spring(t, t0, .5) * 1.0, cactusSlice(t)) + (t >= t0 + .4 ? LAB(TF(1300, 920, spring(t, t0 + .4, .4), tpill(0, 0, "inside its stem", 44, "#fff", P.ink, { w: 700 }))) : ""); }
// 27: STORES WATER: closer on the cut face, a red trace round the juicy middle
function shotStores(t) { const u = clamp((t - MK("stores") + .3) / 1.0), K = 1.45;
  return plainBackdrop({ c0: "#EAF6FF", c1: "#BFD9EE" }) + TF(760, 540, K, cactusSlice(t) + redTrace(sliceOutline(SLICE_R, .86), u, 12, K))
    + LAB(partTag(t, MK("stores") - .1, 1560, 760, "STORES WATER", "pale, juicy flesh", "#1D6FB0", 760 + 160, 540 + 120)); }
// a buddy's reaction close-up: back in the room (the void deck behind the desk, blurred: depth of field)
const zoomCU = (t, who, x, y, h, o = {}, extra = "") => stageBG("vd3", [o.wx || 980, 700], 2.0, [960, 540], { blur: 4 }) + extra + stageCast(who, x, y, h, t, { poses: [[0, "sit"]], ...o });

const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the trio round the cactus on the desk; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "zoom", label: "WIDE: the trio round the cactus; Heart: ZOOM IN!", render: (t) => deskSrc(t, { leaves: true }) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the cactus */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["cactus"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the cactus",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = camPt(ZC, [CXDESK[0], CXDESK[1] - 140]);
      return zoomThrough(u, lx, ly, deskSrc(t, { leaves: true }), shotPeel(MK("move") + .7, true)) + sfxWord(t, MK("move") + .02, 1420, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["cactus-peel"], scene: "zoom", label: "INSERT: the cactus on a plain backdrop, the plastic leaves peeling off (SKRITCH! x3)", render: (t) => shotPeel(t) + HUD(t) },
  { t0: gapCut("z101", "z102", .9), kind: "INS", subj: ["cactus-spines"], scene: "zoom", label: "INSERT: the spines in clusters along the ribs (lit)", render: (t) => shotSpines(t) + HUD(t) },
  { t0: gapCut("z102", "z103"), kind: "INS", subj: ["spine-leaf"], scene: "zoom", label: "INSERT: SPINE-LIKE LEAVES (red trace round one cluster)", render: (t) => shotSpineLeaf(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but WHY so thin and pointy?", render: (t) => zoomCU(t, "momo", 1240, 1430, 1250, { look: -2, poses: [[0, "sit"], [LB("z104") + .05, "thinking"]] }) + say("z104", 1300, 200, t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["water-loss"], scene: "zoom", label: "INSERT: a flat leaf beside a spine: LOSES MORE WATER vs VERY LITTLE", render: (t) => shotWaterLoss(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "CU", subj: ["pip"], scene: "zoom", label: "CLOSE-UP: Pip leans back from the spines",
    render: (t) => zoomCU(t, "pip", 1300, 1350, 1200, { flip: true, look: -5, poses: [[0, "sit"], [LB("z106") + .05, "surprised"]] }, TF(-120, 1240, 2.3, cactusE4(t, {}))) + say("z106", 1300, 200, t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["goat"], scene: "zoom", label: "INSERT: a goat sniffs the spines and springs back, unhurt (BOING!)", render: (t) => shotGoat(t) + HUD(t) },
  { t0: gapCut("z107", "z108", .55), kind: "INS", subj: ["green-stem"], scene: "zoom", label: "INSERT: GREEN STEM (red trace down the outline, lit green)", render: (t) => shotGreenStem(t) + HUD(t) },
  { t0: gapCut("z108", "z109"), kind: "INS", subj: ["makes-food"], scene: "zoom", label: "INSERT: GREEN STEM: MAKES FOOD (label chip)", render: (t) => shotMakesFood(t) + HUD(t) },
  { t0: gapCut("z109", "z110"), kind: "CU", subj: ["basil"], scene: "zoom", label: "CLOSE-UP: Basil: the stem? Not the roots? (thinking)", render: (t) => zoomCU(t, "basil", 1300, 1320, 1150, { flip: true, look: -2, poses: [[0, "sit"], [LB("z110") + .05, "thinking"]] }) + say("z110", 640, 220, t) + HUD(t) },
  { t0: gapCut("z110", "z111"), kind: "INS", subj: ["cutaway"], scene: "zoom", label: "INSERT: the cut-away of a different, healthy cactus: pale juicy flesh", render: (t) => shotCutaway(t) + HUD(t) },
  { t0: gapCut("z111", "z112"), kind: "INS", subj: ["stores-water"], scene: "zoom", label: "INSERT: STORES WATER (red trace round the juicy middle)", render: (t) => shotStores(t) + HUD(t) },
  { t0: gapCut("z112", "z113"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but WHY not every day?", render: (t) => zoomCU(t, "momo", 1240, 1430, 1250, { look: -2, poses: [[0, "sit"], [LB("z113") + .05, "thinking"]] }) + say("z113", 1300, 200, t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// the drop: a clear bubble-car; the riders inside, facing the way it goes (dir 1 = right); cast = which buddies ride in it
function dropCar(t, x, y, r, cast = ["momo", "basil", "pip"], dir = 1, o = {}) { const id = "dc" + Math.round(x) + Math.round(y) + cast.join("").length;
  const xs = cast.length === 1 ? [0] : cast.length === 2 ? [-.4, .4] : [-.6, 0, .6], h = r * (cast.length === 1 ? 1.25 : cast.length === 2 ? .9 : .74);
  let inn = ""; cast.forEach((w, i) => { inn += stageCast(w, x + xs[i] * r, y + r * .62, h * (w === "basil" ? 1.06 : 1), t, { flip: dir < 0, poses: o.poses && o.poses[w] ? o.poses[w] : [[0, "sit"]], look: (o.look || 3) * dir, shadow: false, achieved: true }); });
  return `<ellipse cx="${n2(x)}" cy="${n2(y + r * .98)}" rx="${n2(r * .8)}" ry="${n2(r * .12)}" fill="#0B3A2A" opacity=".25" filter="url(#b4)"/>`
    + `<clipPath id="${id}"><circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}"/></clipPath><circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="#DFF4FF" opacity=".55"/><g clip-path="url(#${id})">${inn}</g>`
    + `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="#BFE6FF" opacity=".18" stroke="#3C8FCB" stroke-width="${n2(Math.max(4, r * .04))}"/><path d="M${n2(x - r * .62)} ${n2(y - r * .45)} A${n2(r * .78)} ${n2(r * .78)} 0 0 1 ${n2(x - r * .05)} ${n2(y - r * .78)}" stroke="#fff" stroke-width="${n2(r * .07)}" fill="none" opacity=".75" stroke-linecap="round"/>`; }
// a station sign (high contrast): the part's name and one plain line
const stationSign = (t, t0, x, y, title, line) => LAB(TF(x, y, spring(t, t0, .45), `<rect x="-8" y="30" width="16" height="130" fill="#5A3A1E"/><g filter="url(#drop)"><rect x="-300" y="-80" width="600" height="${line ? 150 : 110}" rx="22" fill="#1B5E3A" stroke="#fff" stroke-width="7"/></g>`
  + T(0, -14, title, 58, "#fff", { ls: 3 }) + (line ? T(0, 46, line, 32, "#D9F7C8", { w: 600 }) : "")));
// at the foot of the cactus (inside the drop): the soil, the pot's rim far behind, the cactus's green side with big spines at the right
const soilSet = (t) => stageBG("vd3", [CXDESK[0] - 60, CXDESK[1] - 100], 3.4, [960, 600], { blur: 8 }) + `<path d="M0 760 Q960 700 1920 760 V1080 H0Z" fill="url(#soilG)"/>`
  + [...Array(30)].map((_, i) => `<circle cx="${n2(hash(i, 3) * 1920)}" cy="${n2(790 + hash(i, 5) * 280)}" r="${n2(8 + 14 * hash(i, 7))}" fill="#5E3E26" opacity=".7"/>`).join("")
  + `<path d="M1500 1080 C1480 700 1600 300 1920 120 V1080Z" fill="#4FA23A" stroke="${INK4}" stroke-width="10"/><path d="M1700 1080 C1690 760 1760 420 1920 300" stroke="#2E6E26" stroke-width="12" fill="none"/>` + spineCluster(1560, 640, 200, 3.4) + spineCluster(1660, 330, 220, 3.2);
const rideInDrop = (t, still, o = {}) => soilSet(t) + dropCar(t, 860, 600, 420, ["momo", "basil", "pip"], 1, { poses: { pip: [[0, "surprised"]], momo: [[0, "surprised"]] } });
// the whole stem full of stored water (the view rises): the cactus, its body glowing blue inside
function fullTank(t) { const z = { X: 960, Y: 1060, K: 1.7 }, g = clamp((t - gapCut("r109", "r110") - .1) / .8);
  let s = plainBackdrop({ c0: "#1E4A5A", c1: "#0E2430" }) + TF(z.X, z.Y, z.K, cactusE4(t, {}));
  s += `<clipPath id="ftC"><ellipse cx="${z.X}" cy="${z.Y + z.K * CXG.CY}" rx="${z.K * CXG.RX - 14}" ry="${z.K * CXG.RY - 14}"/></clipPath><g clip-path="url(#ftC)" opacity="${n2(.75 * g)}">`
    + [...Array(30)].map((_, i) => { const x = z.X + (hash(i, 2) - .5) * 560, y = z.Y + z.K * CXG.CY + (hash(i, 4) - .5) * 580; return `<circle cx="${n2(x)}" cy="${n2(y + 6 * Math.sin(t * 2 + i))}" r="${n2(22 + 16 * hash(i, 6))}" fill="#8ED0F5" stroke="#E6F6FF" stroke-width="3"/>`; }).join("") + `</g>`;
  return s + chip(t, gapCut("r109", "r110") + .5, 1500, 200, "A FULL WATER TANK", 52) + chip(t, LA("r110") + 1.5, 1500, 330, "very little water lost", 40, "#fff"); }
// 39: the rule: WATER ONLY WHEN THE SOIL IS DRY (a calendar with a few drops), too much water can make it rot
function shotRule(t) { return plainBackdrop({ c0: "#FFF8EA", c1: "#F0DEBE" }) + TF(560, 990, 1.25, cactusE4(t, {})) + TF(1400, 470, 1.0, calendarE4({ title: "NOVEMBER", only: [2, 12, 23] }), 3)
  + chip(t, LA("r111") + .2, 960, 120, "WATER ONLY WHEN THE SOIL IS DRY", 54) + chip(t, MK("rot") - .2, 1400, 860, "too much water: it can rot", 42, "#fff"); }

const SH_RIDE = () => [
  /* 29 WIDE (the ride opens on its wide): the trio at the desk; a drop of water on the cactus's soil */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "ride", label: "WIDE: the cactus pot, a drop of water on the soil", render: (t) => deskSrc(t, { drop: 1, mp: [[0, "sit"]], bp: [[0, "thinking"]], pp: [[0, "surprised"]] }) + HUD(t) },
  /* MOVE 2 of 2: SHRINK! into the drop */
  { t0: MK("shrinkmove") - .05, kind: "MOVE", subj: ["drop"], scene: "ride", label: "MOVE 2/2: SHRINK! into the drop",
    render: (t) => { const u = clamp((t - MK("shrinkmove") + .05) / .85), [lx, ly] = camPt(ZC, [CXDESK[0] - 128 * CXDESK[2], CXDESK[1] - 186 * CXDESK[2]]);
      return zoomThrough(u, lx, ly, deskSrc(t, { drop: 1, mp: [[0, "sit"]], bp: [[0, "sit"]], pp: [[0, "surprised"]] }), rideInDrop(MK("shrinkmove") + .9, true)) + sfxWord(t, MK("shrinkmove") + .02, 1420, 300, "BLOOP!", { size: 100, d: .8, rot: -8 }) + HUD(t); } },
  { t0: MK("shrinkmove") + .85, kind: "MED", subj: ["momo", "basil", "pip"], scene: "ride", label: "MEDIUM: inside the drop (Pip: mind the spines!)", render: (t) => rideInDrop(t) + say("r102", 1080, 200, t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["drop-root"], scene: "ride", label: "WIDE: up through a root (station sign ROOT)",
    render: (t) => { const u = clamp((t - LA("r103") + .3) / (LB("r103") - LA("r103") + .8)), x = lerp(260, 1380, eio(u)), y = lerp(1000, 330, eio(u)); return rootTunnel(t) + dropCar(t, x, y, 135) + stationSign(t, LA("r103") + .4, 470, 200, "ROOT", "takes in water from the soil") + HUD(t); } },
  { t0: gapCut("r103", "r104"), kind: "WIDE", subj: ["drop-stem"], scene: "ride", label: "WIDE: inside the stem, juicy flesh all round (station sign STEM)",
    render: (t) => { const u = clamp((t - LA("r104") + .3) / 4.0), x = lerp(500, 1250, eio(u)), y = lerp(880, 520, eio(u)); return stemCells(t, { drops: .2 }) + dropCar(t, x, y, 140) + stationSign(t, LA("r104") + .3, 1440, 200, "THICK GREEN STEM", "lots of space inside") + HUD(t); } },
  { t0: gapCut("r104", "r105"), kind: "TWO", subj: ["basil", "momo"], scene: "ride", label: "TWO-SHOT: Basil and Momo at the front of the drop (WHOA!)",
    render: (t) => stemCells(t, { drops: .2, k: 2.1, bgc: "#7FB85A", cell: "#D4EDB0", wall: "#4F8F32" }) + `<g opacity=".55">${[0, 1, 2, 3, 4].map((i) => `<path d="M${n2(((i * 430 - t * 900) % 2200 + 2200) % 2200 - 200)} ${300 + i * 110} h160" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`).join("")}</g>`
      + dropCar(t, 900, 640, 560, ["momo", "basil"], 1, { poses: { momo: [[0, "surprised"]] } }) + sfxWord(t, LA("r105") - .1, 560, 290, "WHOA!", { size: 96, d: .8, rot: -8 }) + say("r105", 1480, 230, t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "WIDE", subj: ["drop-settle"], scene: "ride", label: "WIDE: the drop settles into the flesh beside many others (BLOOP!)",
    render: (t) => { const ts = MK("settle") + .3, u = clamp((t - LA("r106") + .3) / (ts - LA("r106") + .3)), x = lerp(300, 1040, eio(u)), y = lerp(300, 610, eio(u)), r = lerp(150, 108, u); return stemCells(t, { drops: .85, bgc: "#9FD3C0", cell: "#E4F6EE", wall: "#5FA08A" }) + dropCar(t, x, y + (t > ts ? 4 * Math.sin((t - ts) * 3) : 0), r) + sfxWord(t, ts, 1500, 260, "BLOOP!", { size: 88, d: .8, rot: 6 }) + chip(t, ts + .4, 600, 950, "stored for the dry days", 44, "#fff") + HUD(t); } },
  { t0: gapCut("r106", "r107"), kind: "CU", subj: ["momo"], scene: "ride", label: "CLOSE-UP: Momo looks up at a spine",
    render: (t) => `<g filter="url(#stB6)"><g transform="translate(-830 -40) scale(1.7)">${spineBase(t)}</g></g><rect width="1920" height="1080" fill="#0E3A2A" opacity=".25"/>` + dropCar(t, 760, 720, 330, ["momo"], 1, { look: -6, poses: { momo: [[0, "sit"], [LB("r107") + .05, "thinking"]] } }) + say("r107", 1400, 560, t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "WIDE", subj: ["drop-spine"], scene: "ride", label: "WIDE: the drop nudges the base of a spine and bounces back (BOINK!)",
    render: (t) => { const tb = MK("boink") + .35, up = clamp((t - LA("r108") + .2) / (tb - LA("r108") + .2)), bk = clamp((t - tb) / .6); const x = lerp(lerp(620, 1080, eio(up)), 940, eo(bk)), y = lerp(lerp(860, 440, eio(up)), 640, eo(bk));
      return spineBase(t) + dropCar(t, x, y, 120) + sfxWord(t, tb, 640, 420, "BOINK!", { size: 90, d: .8, rot: -8 }) + chip(t, tb + .5, 1400, 960, "very little water gets out", 44, "#fff") + HUD(t); } },
  { t0: gapCut("r108", "r109"), kind: "MED", subj: ["momo", "basil", "pip"], scene: "ride", label: "MEDIUM: inside the drop (Pip: cosy!)",
    render: (t) => `<g filter="url(#stB4)">${stemCells(t, { drops: .85 })}</g>` + dropCar(t, 860, 600, 420, ["momo", "basil", "pip"], 1, { poses: { pip: [[0, "sit"], [LB("r109") + .05, "arms_crossed"]] } }) + say("r109", 1520, 200, t) + HUD(t) },
  { t0: gapCut("r109", "r110"), kind: "WIDE", subj: ["full-tank"], scene: "ride", label: "WIDE: the view rises: the whole stem glows with stored water", render: (t) => fullTank(t) + HUD(t) },
  { t0: gapCut("r110", "r111"), kind: "INS", subj: ["rule"], scene: "ride", label: "INSERT: WATER ONLY WHEN THE SOIL IS DRY (chip)", render: (t) => shotRule(t) + HUD(t) },
  /* POP! back to full size at the desk */
  { t0: MK("pop") - .02, kind: "MED", subj: ["basil", "momo", "pip"], scene: "ride", label: "MEDIUM: POP! back to full size at the desk",
    render: (t) => stageBG("vd3", [980, 760], 1.6, [960, 560], { blur: 2 }) + stageCast("momo", 420, 1240, 700, t, { in: MK("pop"), poses: [[0, "surprised"]] }) + stageCast("basil", 960, 1240, 640, t, { in: MK("pop") + .1, poses: [[0, "surprised"]] }) + stageCast("pip", 1500, 1240, 680, t, { in: MK("pop") + .2, flip: true, poses: [[0, "surprised"]] }) + sfxWord(t, MK("pop") + .05, 960, 250, "POP!", { size: 110, d: .85 }) + HUD(t) },
];
