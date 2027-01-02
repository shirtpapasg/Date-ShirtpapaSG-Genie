// s2.js: P4 EP2 Explained: ZOOM IN! (Dr Binocs style: the dive onto the basil plant, drawn on a plain backdrop with its pot and soil cut
// away so the white roots show; a red trace along its outline (A PLANT IS A SYSTEM), the leaves, the stem and the roots glow once each; the
// LEAVES lit and red-traced, light streaming onto them; one leaf's underside in a close circle (tiny openings, gases in and out; Momo at
// the side); MARK SENTENCE CARD 1; the STEM red-traced (HOLDS THE PLANT UPRIGHT); the see-through stem (TRANSPORT: blue water drops UP,
// golden food specks from the leaves to every part); Basil: but WHAT happens down in the soil?; the ROOTS red-traced (HOLD THE PLANT
// FIRMLY); a white root tip in a close circle (ABSORB · WATER · MINERAL SALTS); MARK SENTENCE CARD 2) and THE RIDE IN A DROP OF WATER (The
// Magic School Bus: the Flow Rush shrink (water tint) into a drop beside a root tip; the root absorbs it (SLURP!); up the stem like a lift
// (WHOOSH!); the trio carried up into a leaf; inside the leaf, light, food made (TWINKLE!); the food goes from the leaves to all parts;
// "Time to get out! POP!"; the Flow Rush POP! back). Camera moves: the two of the episode (the ZOOM IN! dive, the Flow Rush shrink in).
const TRS = "flow", TRT = "water";   // the SHRINK / POP! transition style (../transitions.js): Flow Rush, the theme map's style for plant systems, the water tint
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const circTrace = (x, y, r, u, w = 9) => redTrace(`M${n2(x - r)} ${n2(y)} A${n2(r)} ${n2(r)} 0 0 1 ${n2(x + r)} ${n2(y)} A${n2(r)} ${n2(r)} 0 0 1 ${n2(x - r)} ${n2(y)}`, u, w);
// a point of the plant (plant units, origin = the soil surface) on screen, the plant at (x, y) scale k
const ppt = (x, y, k, p) => [x + k * p[0], y + k * p[1]];
const lfTip02 = (lf, f = 1) => [lf.x + f * lf.L * Math.cos(lf.a * Math.PI / 180), lf.y + f * lf.L * Math.sin(lf.a * Math.PI / 180)];
// the whole plant's outline (plant units): a smooth loop round the leaf tips, the top and the root tips
function plantHullD() { const c = [0, -60], pts = [...leaves02(0, 0).map((lf) => lfTip02(lf, 1.04)), [stemPt02(1)[0], -PLH - 34], ...ROOTTIPS02.map(([x, y]) => [x * 1.06, y + 12])];
  pts.sort((a, b) => Math.atan2(a[1] - c[1], a[0] - c[0]) - Math.atan2(b[1] - c[1], b[0] - c[0]));
  const n = pts.length, P_ = (i) => pts[(i + n) % n]; let d = `M${n2(P_(0)[0])} ${n2(P_(0)[1])}`;
  for (let i = 0; i < n; i++) { const p0 = P_(i - 1), p1 = P_(i), p2 = P_(i + 1), p3 = P_(i + 2), c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${n2(c1[0])} ${n2(c1[1])} ${n2(c2[0])} ${n2(c2[1])} ${n2(p2[0])} ${n2(p2[1])}`; } return d; }
const PLHULL = plantHullD();
// light streaming onto the leaves from the top of the frame (soft beams and a sun)
const sunBeams = (t, x = 260, y = 110, n = 5, len = 900) => `<circle cx="${x}" cy="${y}" r="${n2(80 + 4 * Math.sin(t * 2))}" fill="#FFC83A" stroke="#FFE48A" stroke-width="12"/>` + [...Array(n)].map((_, i) => { const a = .35 + i * .16; return `<path d="M${n2(x + 90 * Math.cos(a))} ${n2(y + 90 * Math.sin(a))} L${n2(x + len * Math.cos(a))} ${n2(y + len * Math.sin(a))}" stroke="#FFF3B0" stroke-width="${n2(46 + 10 * Math.sin(t * 1.5 + i))}" stroke-linecap="round" opacity=".45"/>`; }).join("");
const ZW = { x: 900, y: 640, k: 1.25 };
// 16: the whole plant, its pot and soil cut away, on the plain backdrop: a red trace round its outline (A PLANT IS A SYSTEM); then the leaves,
// the stem and the roots glow once each
function shotWhole(t, o = {}) { const { x, y, k } = ZW, a = LA("z102") + .1, j = MK("zjob") - .1, g = (d) => pulse(t, j + d, .05, .7);
  let s = plainBackdrop({ c0: "#FFFBEF", c1: "#EFD9AE" }) + TF(x, y, k, plantX02(t, { lit: o.bare ? {} : { leaves: g(0), stem: g(.5), roots: g(1.0) } }));
  if (o.bare) return s;
  s += t > a ? TF(x, y, k, redTrace(PLHULL, clamp((t - a) / 1.8), 9, k)) : "";
  return s + chip(t, MK("zsystem") - .1, 1480, 560, "A PLANT IS A SYSTEM", 46, P.sun) + chip(t, j - .1, 1480, 680, "each part has a JOB", 44, "#fff", P.ink); }
// 17: the leaves big, lit and red-traced, LEAVES labelled; light streams onto them from the top of the frame
const ZL = { x: 820, y: 1170, k: 1.9 };
function shotLeaves(t) { const { x, y, k } = ZL, a = MK("kwleaves") + .2, lf = leaves02(t, 0).find((q) => q.i === 1 && q.s > 0), tip = ppt(x, y, k, lfTip02(lf, .6));
  return plainBackdrop({ c0: "#FFF8DC", c1: "#CFEFC0" }) + sunBeams(t, 250, 110, 5, 900) + TF(x, y, k, plantTop02(t, { lit: { leaves: .5 * clamp((t - a) / .4) }, stemW: 13 }))
    + (t > a ? TF(x, y, k, redTrace(leafTraceD02(t, (q) => q.i < 4), clamp((t - a) / 1.6), 8, k)) : "")
    + partTag(t, a + .3, 1440, 700, "LEAVES", "", "#2E8B3A", tip[0], tip[1], { size: 60 })
    + chip(t, MK("zfood") + .1, 1440, 850, "make FOOD for the plant", 44, "#fff", P.ink) + chip(t, MK("zlight") - .1, 1440, 960, "using LIGHT", 46, P.sun); }
// 18: one leaf's underside in a close circle: tiny openings, soft puffs of gas drifting in and out (GASES IN · GASES OUT); Momo at the side
function shotUnder(t, o = {}) { let s = plainBackdrop({ c0: "#EAF8E0", c1: "#9CCB86" }) + TF(1080, 560, 1, leafUnder02(t, 390));
  if (o.bare) return s;
  return s + chip(t, MK("zopen") - .1, 1080, 1010, "tiny OPENINGS", 46, "#fff", "#2E8B3A") + chip(t, MK("zgases") - .1, 1700, 620, "GASES IN", 44, "#fff", P.ink) + chip(t, MK("zgases") + .3, 1700, 740, "GASES OUT", 44, P.sun)
    + stageCast("momo", 300, 1060, 430, t, { look: 3, poses: [[0, "pointing"], [LB("z104") + .1, "sit"]] }) + say("z104", 400, 300, t, { maxW: 560 }); }
// 19: the stem red-traced from the soil to the top (STEM, HOLDS THE PLANT UPRIGHT); the leaves held up to the light
const ZS = { x: 860, y: 930, k: 1.3 };
function shotStem(t) { const { x, y, k } = ZS, a = MK("kwstem") + .1, sp = ppt(x, y, k, stemPt02(.6, t));
  return plainBackdrop({ c0: "#FFF6E0", c1: "#F2D7A8" }) + sunBeams(t, 220, 120, 4, 700) + TF(x, y, k, plantX02(t, { lit: { stem: .7 * clamp((t - a) / .4) }, h: 200 }))
    + (t > a ? TF(x, y, k, redTrace(stemD02(t), clamp((t - a) / 1.2), 9, k)) : "")
    + partTag(t, a + .2, 1400, 640, "STEM", "", "#3E8A2E", sp[0] + 14, sp[1], { size: 60 })
    + chip(t, MK("zupright") - .1, 1400, 800, "HOLDS THE PLANT UPRIGHT", 42, P.sun) + chip(t, MK("zlight2") - .1, 1400, 900, "so its leaves get LIGHT", 40, "#fff", P.ink); }
// 20: the see-through stem on a deep blue backdrop: blue water drops go UP from the roots to the leaves, golden food specks go from the leaves
// to every part (TRANSPORT); a key: a drop = WATER, a speck = FOOD
function shotSee(t, o = {}) { const { x, y, k } = ZW;
  let s = `<rect width="1920" height="1080" fill="#16305E"/><g opacity=".14">${[0, 1, 2, 3].map((i) => `<circle cx="${250 + i * 480}" cy="${420 + 160 * (i % 2)}" r="210" fill="#fff"/>`).join("")}</g>` + TF(x, y, k, plantX02(t, { see: 1, stemW: 22 }));
  if (o.bare) return s;
  const key = (yy, a, isW, txt) => t < a ? "" : LAB(TF(1540, yy, spring(t, a, .4), `<rect x="-200" y="-40" width="400" height="80" rx="40" fill="#fff"/>` + (isW ? `<ellipse cx="-150" cy="0" rx="16" ry="22" fill="#3A9BEA" stroke="${P.ink}" stroke-width="3"/>` : `<circle cx="-150" cy="0" r="18" fill="#FFC21A" stroke="#8A5A00" stroke-width="3"/>`) + T(20, 15, txt, 40, P.ink)));
  return s + key(620, MK("zwater") - .1, 1, "WATER goes UP") + key(740, MK("zfood2") - .1, 0, "FOOD: ALL PARTS") + chip(t, MK("zall") + .2, 1540, 870, "to all parts of the plant", 40, P.sun); }
// 21: Basil close (a soil-brown backdrop, the plant small behind, blurred): but WHAT happens down in the soil?
function shotBasilQ(t) { return `<rect width="1920" height="1080" fill="#7A5A3C"/><g filter="url(#stB6)">${TF(520, 640, 1.1, plantX02(t, {}))}</g><rect width="1920" height="1080" fill="#2E1E10" opacity=".25"/>`
  + stageCast("basil", 1300, 1430, 1150, t, { flip: true, look: -2, poses: [[0, "thinking"]] }) + say("z107", 640, 260, t, { maxW: 600 }); }
// 22: the roots big in the cut-away soil, lit and red-traced (ROOTS, HOLD THE PLANT FIRMLY); the stem rising out of the top of the frame
const ZR = { x: 880, y: 250, k: 2.0 };
function shotRoots(t, o = {}) { const { x, y, k } = ZR, a = MK("kwroots") + .1, rt = ppt(x, y, k, [130, 128]);
  let s = `<rect width="1920" height="1080" fill="#F6E6C8"/><rect width="1920" height="${y}" fill="#CFEAFF"/>` + TF(x, y, k, plantX02(t, { lit: { roots: .6 * clamp((t - a) / .4) }, w: 300, h: 340, pot: false }));
  if (o.bare) return s;
  return s + (t > a ? TF(x, y, k, redTrace(ROOTS02.join(" "), clamp((t - a) / 1.4), 8, k)) : "")
    + partTag(t, a + .3, 1640, 660, "ROOTS", "", "#8A5A2B", rt[0], rt[1], { size: 60 })
    + chip(t, MK("zfirm") - .1, 1560, 820, "HOLD THE PLANT FIRMLY", 42, P.sun) + chip(t, MK("zfirm") + .3, 1560, 920, "in the ground", 40, "#fff", P.ink); }
// 23: a white root tip in a close circle: water drops and tiny mineral-salt specks moving INTO it (ABSORB · WATER · MINERAL SALTS)
function shotTip(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#3E2A1A"/><g opacity=".2">${[0, 1, 2].map((i) => `<circle cx="${300 + i * 700}" cy="${300 + 300 * (i % 2)}" r="260" fill="#C9A27A"/>`).join("")}</g>` + TF(700, 560, 1, rootTip02(t, 410));
  if (o.bare) return s;
  const a = MK("kwmineral") + 2.55, a2 = a + .4;
  return s + chip(t, a, 1520, 560, "ABSORB", 50, P.sun) + LAB(t < a + .2 ? "" : TF(1520, 680, spring(t, a + .2, .4), `<rect x="-230" y="-40" width="460" height="80" rx="40" fill="#fff"/><path d="M-170 -18 q14 18 0 30 q-14 -12 0 -30Z" fill="#3A9BEA" stroke="${P.ink}" stroke-width="3"/>` + T(20, 15, "WATER", 42, "#1F5FD0")))
    + LAB(t < a2 ? "" : TF(1520, 800, spring(t, a2, .4), `<rect x="-230" y="-40" width="460" height="80" rx="40" fill="#fff"/><path d="M-180 -12 l12 12 l-12 12 l-12 -12Z" fill="#F3EEFF" stroke="#7B5CF6" stroke-width="3"/>` + T(20, 15, "MINERAL SALTS", 40, "#5B3FD6"))); }
// the corridor wide, the dive's source: the trio round the basil plant (the biscuit still in its soil)
const zoomSrc = (t) => corWide(t, { bp: [[0, "thinking"]], pp: [[0, "sit"]], mp: [[0, "sit"]] });
const zoomPt = () => [POT_SHADE[0], POT_SHADE[1] - 230 * .72 - 120];
const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the trio round the basil plant in the corridor; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "plant"], scene: "zoom", label: "WIDE: the trio round the basil plant in the corridor; Heart: ZOOM IN!", render: (t) => zoomSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the plant */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["plant-whole"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the basil plant, on a plain backdrop, its pot and soil cut away",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, zoomSrc(t), shotWhole(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 1350, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["plant-system"], scene: "zoom", label: "INSERT: the whole plant, pot and soil cut away: a red trace round its outline (A PLANT IS A SYSTEM); the leaves, stem and roots glow once each", render: (t) => shotWhole(t) + HUD(t) },
  { t0: gapCut("z102", "z103"), kind: "INS", subj: ["leaves"], scene: "zoom", label: "INSERT: the leaves lit and red-traced (LEAVES), light streaming onto them", render: (t) => shotLeaves(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["leaf-underside", "momo"], scene: "zoom", label: "INSERT: one leaf's underside in a close circle: tiny openings, gases in and out; Momo at the side", render: (t) => shotUnder(t) + HUD(t) },
];
const SH_ZOOM2 = () => [
  { t0: gapCut("m101", "z105"), kind: "INS", subj: ["stem"], scene: "zoom", label: "INSERT: the stem red-traced from the soil to the top (STEM, HOLDS THE PLANT UPRIGHT)", render: (t) => shotStem(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["stem-see"], scene: "zoom", label: "INSERT: the see-through stem: blue water drops go up, golden food specks go from the leaves to every part (TRANSPORT)", render: (t) => shotSee(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "CU", subj: ["basil"], scene: "zoom", label: "CLOSE-UP: Basil: but WHAT happens down in the soil?", render: (t) => shotBasilQ(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "INS", subj: ["roots"], scene: "zoom", label: "INSERT: the roots in the cut-away soil, lit and red-traced (ROOTS, HOLD THE PLANT FIRMLY)", render: (t) => shotRoots(t) + HUD(t) },
  { t0: gapCut("z108", "z109"), kind: "INS", subj: ["root-tip"], scene: "zoom", label: "INSERT: a white root tip in a close circle: water and mineral salts move into it (ABSORB)", render: (t) => shotTip(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 24 WIDE: the cut-away plant on the plain backdrop; the trio small beside it (Heart: hop into a drop of water, and shrink!)
const RW02 = { x: 1250, y: 520, k: 1.0 };
function shotRideWide(t) { const { x, y, k } = RW02; return plainBackdrop({ c0: "#F4FAFF", c1: "#C7DDF0" }) + TF(x, y, k, plantX02(t, {}))
  + stageCast("pip", 190, 1050, 290, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 440, 1050, 300, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("basil", 700, 1050, 310, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => ppt(RW02.x, RW02.y, RW02.k, ROOTTIPS02[1]);
// 25 MED: the trio inside a big water drop beside a white root tip, soil grains like boulders round them
const D25 = [820, 600, 560, 400];
function shotSoilDrop(t, o = {}) { const [cx, cy, rx, ry] = D25, bob = 8 * Math.sin(t * 1.4);
  return rideSoil02(t) + dropBack02(cx, cy + bob, rx, ry) + stageCast("pip", cx - 300, cy + bob + 300, 320, t, { noreact: true, shadow: false, poses: [[0, "surprised"]], look: 2 }) + stageCast("momo", cx, cy + bob + 310, 330, t, { noreact: true, shadow: false, poses: [[0, "pointing"]], look: 2, ...(o.momo || {}) })
    + stageCast("basil", cx + 300, cy + bob + 312, 330, t, { noreact: true, shadow: false, poses: [[0, "surprised"]], look: 2 }) + dropFront02(cx, cy + bob, rx, ry)
    + (o.bare ? "" : chip(t, MK("rroot") - .1, 1480, 960, "a ROOT TIP", 46, "#fff", "#8A5A2B")); }
// 26 WIDE: the drop is taken into the root (SLURP!), tiny mineral-salt specks with it
function shotSlurp(t) { const a = MK("rabsorbs") - .4, u = eio(clamp((t - a) / 1.4)), cx = 980, cy = lerp(960, 560, u), r = 130;
  let s = rideRoot02(t) + dropBack02(cx, cy, r, r * .85);
  s += stageCast("pip", cx - 60, cy + 70, 92, t, { noreact: true, shadow: false, poses: [[0, "surprised"]] }) + stageCast("momo", cx, cy + 72, 95, t, { noreact: true, shadow: false, poses: [[0, "surprised"]] }) + stageCast("basil", cx + 62, cy + 72, 96, t, { noreact: true, shadow: false, poses: [[0, "surprised"]] });
  s += dropFront02(cx, cy, r, r * .85);
  s += [...Array(6)].map((_, i) => { const a2 = i * 1.05 + t, rr = r + 40 + 14 * Math.sin(t * 3 + i); return `<path d="M${n2(cx + rr * Math.cos(a2))} ${n2(cy + rr * Math.sin(a2) - 8)} l8 8 l-8 8 l-8 -8Z" fill="#F3EEFF" stroke="#7B5CF6" stroke-width="3"/>`; }).join("");
  return s + chip(t, MK("rabsorbs") - .1, 470, 200, "the root ABSORBS the water", 44, P.sun) + chip(t, MK("rsalts") - .1, 470, 300, "+ MINERAL SALTS in it", 42, "#fff", "#5B3FD6")
    + sfxWord(t, MK("rabsorbs") + .3, 1380, 880, "SLURP!", { size: 70, d: 1.3, rot: 7 }); }
// 27 TWO: Basil and Pip rushing UP inside the green stem (WHOOSH!)
function shotStemRide(t) { const cx = 960, cy = 600, bob = 6 * Math.sin(t * 9);
  return rideStem02(t) + dropBack02(cx, cy + bob, 400, 340) + stageCast("basil", cx - 150, cy + bob + 250, 330, t, { noreact: true, shadow: false, poses: [[0, "cheer"], [LB("r104") - .3, "sit"]], achieved: true, look: 2 })
    + stageCast("pip", cx + 170, cy + bob + 250, 310, t, { noreact: true, shadow: false, flip: true, poses: [[0, "surprised"]], look: -2 }) + dropFront02(cx, cy + bob, 400, 340)
    + sfxWord(t, MK("rup") - .05, 520, 280, "WHOOSH!", { size: 84, d: 1.3, rot: -8 }) + say("r104", 1340, 200, t, { maxW: 520 }); }
// 28 WIDE: the drop carried up the stem and into a leaf (the cut-away plant on a deep teal backdrop; water drops only, going UP)
const R28 = { x: 860, y: 700, k: 1.25 };
function shotUp(t) { const { x, y, k } = R28, a = TL.lines.r105.t - .3, u = clamp((t - a) / 3.6), lf = leaves02(t, 0).find((q) => q.i === 2 && q.s > 0);
  const p = u < .75 ? stemPt02(lerp(0, NODES02[2][0], u / .75), t) : lfTip02(lf, (u - .75) / .25 * .55), [mx, my] = ppt(x, y, k, p);
  return `<rect width="1920" height="1080" fill="#0F4E5E"/>` + TF(x, y, k, plantX02(t, { see: 1, food: false, stemW: 20 }))
    + `<circle cx="${n2(mx)}" cy="${n2(my)}" r="${n2(30 + 4 * Math.sin(t * 8))}" fill="#8FD3FF" stroke="#fff" stroke-width="6" opacity=".9"/><circle cx="${n2(mx)}" cy="${n2(my)}" r="52" fill="none" stroke="#BFE6FF" stroke-width="4" opacity="${n2(.5 + .4 * Math.sin(t * 6))}"/>`
    + `<path d="M${n2(x - 120)} ${n2(y - 60)} V${n2(y - 380)}" stroke="#5CB8F0" stroke-width="16" stroke-linecap="round"/><path d="M${n2(x - 150)} ${n2(y - 350)} L${n2(x - 120)} ${n2(y - 400)} L${n2(x - 90)} ${n2(y - 350)}" stroke="#5CB8F0" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    + chip(t, MK("rtransports") - .1, 1450, 560, "the stem TRANSPORTS", 44, P.sun) + chip(t, MK("rleaves") - .1, 1450, 670, "water + mineral salts UP", 40, "#fff", "#1F5FD0"); }
// 29 MED: the trio inside the leaf, light streaming in, golden food specks appearing round them (TWINKLE!)
function shotLeafIn(t, o = {}) { const f = clamp((t - MK("rfood") + .4) / 1.6), cx = 960, cy = 640, bob = 6 * Math.sin(t * 1.3);
  return `<g${o.k ? ` transform="translate(960 540) scale(${o.k}) translate(-960 -540)"` : ""}>${rideLeaf02(t, { food: o.bare ? .4 : f })}</g>` + dropBack02(cx, cy + bob, 470, 330)
    + stageCast("pip", cx - 250, cy + bob + 240, 250, t, { noreact: true, shadow: false, poses: [[0, "surprised"]], look: 2 }) + stageCast("momo", cx, cy + bob + 250, 260, t, { noreact: true, shadow: false, poses: [[0, "pointing"]], look: 2 })
    + stageCast("basil", cx + 250, cy + bob + 252, 260, t, { noreact: true, shadow: false, flip: true, poses: [[0, "surprised"]], look: -2 }) + dropFront02(cx, cy + bob, 470, 330)
    + (o.bare ? "" : sfxWord(t, MK("rfood") + .1, 1560, 560, "TWINKLE!", { size: 64, d: 1.4, rot: 7 }) + chip(t, MK("rlight") - .1, 300, 960, "LIGHT in", 44, P.sun) + chip(t, MK("rfood") - .1, 1620, 980, "FOOD is made", 44, "#fff", "#B26A00")); }
// 30 WIDE: golden food specks flow from the leaves down the stem to the roots and up to the new shoot (a deep purple backdrop)
const R30 = { x: 900, y: 640, k: 1.25 };
function shotFood(t) { const { x, y, k } = R30, top = ppt(x, y, k, stemPt02(.93, t)), mid = ppt(x, y, k, stemPt02(.55, t)), low = ppt(x, y, k, stemPt02(.12, t));
  const arr = (x0, y0, x1, y1) => `<path d="M${n2(x0)} ${n2(y0)} L${n2(x1)} ${n2(y1)}" stroke="#FFC21A" stroke-width="14" stroke-linecap="round"/><path d="M${n2(x1 - 26)} ${n2(y1 - Math.sign(y1 - y0) * 34)} L${n2(x1)} ${n2(y1)} L${n2(x1 + 26)} ${n2(y1 - Math.sign(y1 - y0) * 34)}" stroke="#FFC21A" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<rect width="1920" height="1080" fill="#2E1F5E"/>` + TF(x, y, k, plantX02(t, { see: 1, water: false, stemW: 20 }))
    + (t > MK("rfood2") - .1 ? arr(mid[0] + 110, mid[1] - 40, low[0] + 110, low[1] + 160) + arr(mid[0] + 110, mid[1] - 80, top[0] + 110, top[1] - 10) : "")
    + chip(t, MK("rfood2") - .1, 1480, 560, "FOOD from the LEAVES", 44, P.sun) + chip(t, MK("rall") - .1, 1480, 670, "to ALL PARTS", 46, "#fff", "#B26A00") + chip(t, MK("rall") + .3, 1480, 780, "down AND up", 42, "#fff", P.ink); }
// 31 MED: the trio wave goodbye to the leaf (closer on the cells): "Time to get out! POP!"
function shotBye(t) { return shotLeafIn(t, { bare: 1, k: 1.35 }); }
const shotByeW = (t) => { let s = shotLeafIn(t, { bare: 1, k: 1.35 }); return s; };
// 32 WIDE: back to size: the trio beside the whole plant on a warm plain backdrop (the shelf slides back)
function shotBack(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return plainBackdrop({ c0: "#FFF8E6", c1: "#F3D49A" }) + TF(1250, 560, .95, plantX02(t, {}))
    + stageCast("pip", 190, 1050, 300, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 440, 1050, 310, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 700, 1050, 320, t, { poses: [[0, "sit"]], look: 3, jump: [[a + .1, 16]] }); }

const SH_RIDE = () => [
  /* 24 WIDE (the ride opens on its wide): the cut-away plant, the trio small beside it (Heart: hop into a drop of water, and shrink!) */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "plant-roots"], scene: "ride", label: "WIDE: the cut-away plant, the trio beside it (Heart: hop into a drop of water, everyone, and shrink!)", away: 1, render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Flow Rush SHRINK in (the transition kit, ../transitions.js, water tint: the trio into a drop beside a root tip) */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotSoilDrop(t, { bare: 1 }), at: ridePt(), tint: TRT, scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}, water): the trio into a drop of water beside a root tip` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "basil", "momo", "drop-soil"], scene: "ride", label: "MEDIUM: the trio inside a big water drop beside a white root tip, soil grains like boulders", away: 1, render: (t) => shotSoilDrop(t) + say("r102", 1300, 200, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["root-slurp"], scene: "ride", label: "WIDE: the drop is taken into the root (SLURP!), mineral-salt specks with it", away: 1, render: (t) => shotSlurp(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["basil", "pip", "stem-inside"], scene: "ride", label: "TWO-SHOT: Basil and Pip rushing up inside the green stem (WHOOSH!)", away: 1, render: (t) => shotStemRide(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["stem-up"], scene: "ride", label: "WIDE: the drop carried up the stem and into a leaf (water goes UP)", away: 1, render: (t) => shotUp(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "MED", subj: ["momo", "pip", "basil", "leaf-inside"], scene: "ride", label: "MEDIUM: the trio inside the leaf, light streaming in, golden food specks appearing (TWINKLE!)", away: 1, render: (t) => shotLeafIn(t) + say("r106", 1300, 200, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "WIDE", subj: ["food-all-parts"], scene: "ride", label: "WIDE: golden food specks flow from the leaves down to the roots and up to the new shoot", away: 1, render: (t) => shotFood(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "MED", subj: ["momo", "pip", "basil", "bye"], scene: "ride", label: "MEDIUM: the trio wave goodbye to the leaf; Pip: Time to get out! POP!", away: 1,
    render: (t) => rideLeafBye(t) + say("r108", 1340, 200, t, { maxW: 520 }) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size beside the whole plant */
  TRX.shot("pop", TRS, MK("popmove"), { src: rideLeafBye, dst: shotBack, from: [960, 640], tint: TRT, scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size beside the whole plant` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["momo", "basil", "pip", "plant-back"], scene: "ride", label: "WIDE: back to size: the trio beside the whole plant", render: (t) => shotBack(t) + HUD(t) },
];
// 31: the goodbye inside the leaf, closer on the cells; the trio wave (Pip's POP! line)
function rideLeafBye(t) { const cx = 960, cy = 640, bob = 6 * Math.sin(t * 1.3), w0 = LA("r108");
  return `<g transform="translate(960 540) scale(1.35) translate(-960 -540)">${rideLeaf02(t, { food: 1 })}</g><rect width="1920" height="1080" fill="#FFF6C8" opacity=".12"/>` + dropBack02(cx, cy + bob, 470, 330)
    + stageCast("momo", cx - 250, cy + bob + 250, 250, t, { noreact: true, shadow: false, poses: [[0, "sit"], ...waveOnce(w0)], look: 2 }) + stageCast("pip", cx, cy + bob + 250, 250, t, { noreact: true, shadow: false, poses: [[0, "sit"]], look: 0 })
    + stageCast("basil", cx + 250, cy + bob + 252, 260, t, { noreact: true, shadow: false, flip: true, poses: [[0, "sit"], ...waveOnce(w0 + .3)], look: -2 }) + dropFront02(cx, cy + bob, 470, 330); }
