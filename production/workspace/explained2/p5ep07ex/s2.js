// s2.js: P5 EP7 Explained: ZOOM IN! (Dr Binocs style: the dive from the school garden onto a cluster of mango flowers on the mango tree; then
// one process at a time, lit, red-traced, labelled, each on its own ground: POLLINATION (an insect on ONE mango flower; a red trace from the
// anther to the stigma); FERTILISATION (the ovary cut open: the male reproductive cell comes down to the ovule, the two cells fuse, a glow ring);
// the ovule develops into a seed, the ovary into a fruit (a young green mango on its long stalk, and the same mango cut open: ONE large seed);
// Momo: the mango is the ovary!; SEED DISPERSAL (a fruit bat flies off with a ripe mango; later the seed on the ground far from the tree);
// GERMINATION (water, air and warmth; the seed splits, the root first, then the shoot; a young mango plant); Basil counts four) and THE RIDE
// ROUND THE STORY LOOP (The Magic School Bus: the Sparkle Warp shrink into a little cart on the loop track (CLICK-CLACK!); it rolls past
// POLLINATION and FERTILISATION, each lighting (WHOOSH!); Momo: what if there's no pollination?; the track dims link by link, the cart stops
// (CLUNK!); Basil: back on track!; the track re-lights; on past SEED DISPERSAL and GERMINATION, round to the flowers again (WHEEE!); goodbye;
// the Sparkle Warp POP! back to the garden). Camera moves: the two of the episode. THE LOOP IS NEVER NUMBERED (the P3 rule).
const TRS = "warp";   // the SHRINK / POP! transition style (../transitions.js): Sparkle Warp, the theme map's style for reproduction (P5 EP1-8)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const fTrace = (t, t0, d, x, y, k, dur = .8) => t > t0 ? TF(x, y, k, redTrace(d, clamp((t - t0) / dur), 8, k)) : "";
const softGround = (c0, c1, seed = 1) => `<rect width="1920" height="1080" fill="${c0}"/><g opacity=".28">${[...Array(8)].map((_, i) => `<circle cx="${n2(150 + h57(i, seed) * 1650)}" cy="${n2(120 + h57(i, seed + 1) * 840)}" r="${n2(70 + 60 * h57(i, seed + 2))}" fill="${c1}"/>`).join("")}</g>`;

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 WIDE: the school garden: the trio under the mango tree (the tree's flower clusters at the top left)
const ZV57 = { wp: [960, 540], z: .85 };
const zoomBG = () => stageBG("garden57", ZV57.wp, ZV57.z, [960, 540]);
function zoomSrc(t) { return zoomBG() + TF(POT57[0] * .85 + 144, 1000, .5, pot57(t, { flower: 1 }))
  + stageCast("basil", 900, 1066, 320, t, { poses: [[0, "pointing"]], look: -2, flip: true }) + stageCast("pip", 1230, 1060, 300, t, { flip: true, poses: [[0, "surprised"]], look: -3 }) + stageCast("momo", 1520, 1064, 320, t, { flip: true, poses: [[0, "thinking"]], look: -3 }); }
// the dive point: the flower cluster at the tree's F[8] spot (world 150 + 300 * 1, 900 - 700 + 20) seen at zoom .85
const zoomPt = () => [(150 + 300 - 960) * ZV57.z + 960, (900 - 680 - 540) * ZV57.z + 540 - 40];
// 16: POLLINATION: ONE mango flower big, lit (a cream ground); an insect on it; a red trace from the anther to the stigma
const FL57 = { x: 860, y: 640, R: 300 };
function shotPoll(t, o = {}) { const M = MF57(FL57.R), a = MK("zanther") - .1, g = MK("zstigma") - .1, u = clamp((t - a) / 1.6);
  const ax = FL57.x + M.anther[0], ay = FL57.y + M.anther[1], sx = FL57.x + M.stigma[0], sy = FL57.y + M.stigma[1];
  let s = plainBackdrop({ c0: "#FFFBEF", c1: "#F2DDB4" }) + TF(FL57.x, FL57.y, 1, mangoFlower57(t, FL57.R, { grains: 5, lit: t > g ? "stigma" : t > a ? "anther" : null, onStigma: t > g + .9 }));
  if (o.bare) return s;
  s += TF(1380 + 30 * Math.sin(t * 3), 330 + 18 * Math.sin(t * 5), .9, bee53(t, { fly: 1, dust: 1 }));
  if (u > 0) { const d = `M${n2(ax)} ${n2(ay)} Q${n2((ax + sx) / 2)} ${n2(Math.min(ay, sy) - 160)} ${n2(sx)} ${n2(sy)}`; s += redTrace(d, u, 9, 1);
    const k = Math.min(1, u * 1.05), gx = (1 - k) * (1 - k) * ax + 2 * (1 - k) * k * (ax + sx) / 2 + k * k * sx, gy = (1 - k) * (1 - k) * ay + 2 * (1 - k) * k * (Math.min(ay, sy) - 160) + k * k * sy;
    if (u < 1) s += TF(gx, gy, 1, grain53(14)); }
  return s + partTag(t, a + .2, 1480, 640, "ANTHER", "holds the pollen", "#B84A8A", ax + 20, ay + 10, { size: 50 }) + partTag(t, g + .2, 330, 330, "STIGMA", "", "#4F7A2A", sx - 14, sy - 6, { size: 50 }); }
// 17: FERTILISATION: the ovary cut open (a deep plum ground): the male reproductive cell comes down into the ovule, the two cells fuse (ZING!)
function shotFert(t) { const a = LA("z103") + .9, f0 = MK("zfuse") - .1, u = clamp((t - a) / (f0 - a)), f = clamp((t - f0) / .6);
  return softGround("#3A1E5A", "#7A4AA8", 41) + TF(820, 760, 1, ovaryCut57(t, 250, { u, fuse: f })) + sfxWord(t, f0 + .1, 1350, 360, "ZING!", { size: 80, d: 1.4, rot: -8 })
    + partTag(t, LA("z103") + 1.4, 1420, 760, "OVULE", "in the ovary", "#C2410C", 920, 760, { size: 50 }) + chip(t, f0 + .3, 1360, 980, "the two cells FUSE", 46, P.sun); }
// 18: the ovule develops into a seed, the ovary into a fruit: a young green mango on its long stalk (a light green ground); the same mango cut
// open beside it (ONE large seed)
function shotFruit(t) { const s0 = MK("zseed") - .1, f0 = MK("zfruit") - .1;
  return softGround("#DDF2C8", "#FFFFFF", 51) + `<path d="M0 140 Q500 100 760 160" stroke="#5E4634" stroke-width="30" fill="none" stroke-linecap="round"/>` + TF(260, 120, 1, leaf57(240, "#2F6E2C"), 20) + TF(620, 140, 1, leaf57(220, "#3E8A36"), -30)
    + TF(470, 150, 1, mango57(330, 0, { stalk: 230 }), 3 * Math.sin(t * 1.2)) + TF(1320, 600, 1, mangoHalf57(560, { lit: t > s0 ? .8 : 0 }))
    + (t > s0 ? `<path d="M1500 900 L1350 680" stroke="${P.ink}" stroke-width="6"/>` + TF(1500, 950, spring(t, s0, .4), tpill(0, 0, "OVULE → SEED", 50, "#fff", "#8A5A20", { w: 700 })) : "")
    + (t > f0 ? `<path d="M470 900 L470 780" stroke="${P.ink}" stroke-width="6"/>` + TF(470, 950, spring(t, f0, .4), tpill(0, 0, "OVARY → FRUIT", 50, P.sun, P.ink, { w: 700 })) : ""); }
// 19 CU: Momo proud, the garden soft behind (the tree side)
function shotMomoOvary(t) { return gardenCU(420, 420, 2.0, 7) + stageCast("momo", 1280, 1430, 1170, t, { flip: true, look: -2, achieved: true, poses: [[0, "pointing"], [MK("zmango") - .2, "cheer"], [LB("z105") + .3, "sit"]] }) + say("z105", 620, 300, t, { maxW: 620 }); }
// 20: SEED DISPERSAL: dusk: a fruit bat flies off from the mango tree with a ripe mango; later the seed lies on the ground far from the tree
function shotDisp(t) { const b0 = MK("zbat") - .3, u = clamp((t - b0) / 2.4), d0 = MK("zdrop") - .2;
  return `<rect width="1920" height="1080" fill="#3A3A7A"/><rect width="1920" height="700" fill="url(#e57Dusk)"/>` + `<circle cx="1600" cy="200" r="70" fill="#FFF3C0" opacity=".9"/>`
    + `<path d="M0 860 Q960 820 1920 860 V1080 H0Z" fill="#2E5A34"/>` + TF(260, 900, .7, mangoTree57(t, { fruit: 1, ripe: 1, mk: 80 })).replace(/url\(#e57Crown\)/g, "#1F4A24")
    + (t < d0 + .4 ? TF(lerp(560, 1500, u), lerp(420, 560, u) - 60 * Math.sin(u * Math.PI), 1.1, fruitBat57(t, { mango: 1 })) : TF(lerp(1500, 2050, clamp((t - d0 - .4) / 1.2)), lerp(560, 640, clamp((t - d0 - .4) / 1.2)), 1.1, fruitBat57(t, {})))
    + (t > d0 ? TF(1500, 940, 1, seed57(t, 50)) + `<path d="M1500 880 L1500 ${n2(lerp(620, 880, clamp((t - d0) / .5)))}" stroke="#FFE36A" stroke-width="5" stroke-dasharray="10 12" opacity="${n2(1 - clamp((t - d0 - .6) / .4))}"/>` : "")
    + chip(t, d0 + .3, 1500, 1020, "the SEED, far from the tree", 42, P.sun) + chip(t, b0 + .6, 960, 150, "a FRUIT BAT carries the mango AWAY", 44, "#fff", "#2B2A5E"); }
// 21: GERMINATION: water, air and warmth; the seed splits, the root first, then the shoot; a young mango plant (a lime ground)
function shotGerm(t) { const g0 = LA("z107") + 1.2, r = clamp((t - g0) / 1.4), h = clamp((t - g0 - 1.3) / 1.4), lv = clamp((t - g0 - 2.4) / .8);
  return softGround("#CFEAA0", "#F4FFE0", 61) + `<rect y="700" width="1920" height="380" fill="url(#e57Soil)"/><path d="M0 700 H1920" stroke="#3E2618" stroke-width="8"/>`
    + TF(960, 640, 1.2, seed57(t, 110, { r, h, lv, split: t > g0 - .2 }))
    + [["water", "WATER", MK("zwater") - .1, 300, 230, "#1F6FB0"], ["air", "AIR", MK("zwater") + .25, 300, 480, "#3A86D0"], ["warmth", "WARMTH", MK("zwater") + .6, 300, 730, "#C2410C"]]
      .map(([k, lab, t0, x, y, col]) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4) * .72, `<g filter="url(#dropS)"><circle r="96" fill="#fff" stroke="${col}" stroke-width="8"/></g>` + TF(0, 0, 1.3, needIcon56(k)) + tpill(0, 140, lab, 44, col, "#fff", { w: 700 })))).join("")
    + partTag(t, g0 + .8, 1500, 900, "ROOT", "first", "#8A5A20", 960, 900, { size: 46 }) + chip(t, MK("zyoung") - .1, 1560, 640, "a YOUNG PLANT", 46, "#fff", "#2F7A3A"); }
// 22 CU: Basil counts the four on his claws (four chips pop as he says them; "Four!" cheers)
function shotBasilFour(t) { return softGround("#FFE9C2", "#FFFFFF", 71) + stageCast("basil", 640, 1430, 1180, t, { look: 2, achieved: true, poses: [[0, "pointing"], [MK("zfour") - .1, "cheer"], [LB("z108") + .3, "sit"]] })
  + [["POLLINATION", "zb1", LCOL57[0]], ["FERTILISATION", "zb2", LCOL57[1]], ["SEED DISPERSAL", "zb3", LCOL57[2]], ["GERMINATION", "zb4", LCOL57[3]]].map(([w, m, c], i) => chip(t, MK(m) - .05, 1380, 380 + i * 120, w, 44, "#fff", c)).join("")
  + say("z108", 1320, 170, t, { maxW: 640 }); }
const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the trio under the school mango tree; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "pip", "momo", "mango-tree"], scene: "zoom", label: "WIDE: the trio under the school mango tree; Heart: ZOOM IN!", render: (t) => zoomSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto a cluster of mango flowers */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["flower"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto a cluster of mango flowers",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, zoomSrc(t), shotPoll(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 1350, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["flower-big"], scene: "zoom", label: "INSERT: ONE mango flower lit, an insect on it: a red trace from an anther to a stigma; POLLINATION", render: (t) => shotPoll(t) + HUD(t) },
  { t0: kwCut("z102", "z103", "kwpoll"), kind: "INS", subj: ["ovary-cut"], scene: "zoom", label: "INSERT: the ovary cut away: the two reproductive cells fuse in an ovule (a glow ring, ZING!); FERTILISATION", render: (t) => shotFert(t) + HUD(t) },
  { t0: kwCut("z103", "z104", "kwfert"), kind: "INS", subj: ["young-mango"], scene: "zoom", label: "INSERT: a young green mango on its long stalk, and the mango cut open (ONE large seed): OVARY → FRUIT, OVULE → SEED", render: (t) => shotFruit(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: So the mango is the ovary! (proud)", render: (t) => shotMomoOvary(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["fruit-bat"], scene: "zoom", label: "INSERT: a fruit bat flies off with a ripe mango; later the seed on the ground far from the tree; SEED DISPERSAL", render: (t) => shotDisp(t) + HUD(t) },
  { t0: kwCut("z106", "z107", "kwdisp"), kind: "INS", subj: ["germination"], scene: "zoom", label: "INSERT: WATER · AIR · WARMTH; the seed splits, a root first, then a shoot; a young mango plant; GERMINATION", render: (t) => shotGerm(t) + HUD(t) },
  { t0: kwCut("z107", "z108", "kwgerm"), kind: "CU", subj: ["basil"], scene: "zoom", label: "CLOSE-UP: Basil: four! (four chips pop as he counts)", render: (t) => shotBasilFour(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
const LC57 = [960, 560], LR57 = 330;
const loopBG = (c = "#FFF4DE") => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".5">${[...Array(10)].map((_, i) => `<circle cx="${n2(100 + h57(i, 101) * 1720)}" cy="${n2(80 + h57(i, 102) * 920)}" r="${n2(50 + 50 * h57(i, 103))}" fill="#fff"/>`).join("")}</g>`;
// the cart with its riders (origin = the cart floor's middle at (x, y), scale k: riders' height 300 k); o.who: the riders, o.poses per rider
function cartRide(t, x, y, k, o = {}) { const who = o.who || ["momo", "pip", "basil"], n = who.length, H = 300 * k;
  const sx = n === 2 ? 1.5 : 2.0; let s = TF(x, y, k * sx, cart57.back(), 0, k);
  who.forEach((w, i) => { const dx = (i - (n - 1) / 2) * (n === 2 ? 190 : 185) * k; s += stageCast(w, x + dx, y - 14 * k + (o.bob ? 6 * k * Math.sin(t * 9 + i) : 0), H, t, { poses: (o.poses && o.poses[w]) || [[0, "sit"]], look: o.look || 0, shadow: false, flip: w === "basil", ...(o.opts || {}) }); });
  return s + TF(x, y, k * sx, cart57.front(o.roll ? t : 0), 0, k); }
// the cart's spot on the loop at angle a (degrees; -90 = the top station), on the track
const cartAt57 = (a, R = LR57) => [LC57[0] + R * Math.cos(a * Math.PI / 180), LC57[1] + R * Math.sin(a * Math.PI / 180)];
// 23 WIDE: the story loop as a little ride track round the four pictures; the trio at its left, the cart waiting at the flower
function shotRideWide(t) { const [cx, cy] = cartAt57(-112); return loopBG() + TF(LC57[0], LC57[1], 1, loop57(t, { track: 1, R: LR57, pk: .9, lk: .9 })) + TF(cx, cy + 30, .5, cart57.back() + cart57.front(0))
  + stageCast("momo", 180, 1060, 260, t, { poses: [[0, "surprised"]], look: 2 }) + stageCast("pip", 340, 1056, 250, t, { poses: [[0, "thinking"]], look: 2 }) + stageCast("basil", 1740, 1060, 270, t, { flip: true, poses: [[0, "pointing"]], look: -2 }); }
const ridePt = () => { const [cx, cy] = cartAt57(-112); return [cx, cy]; };
// 24 MED: the trio tiny in the little cart on the loop track (CLICK-CLACK!): the rails across the frame, the flower station big behind
function shotCart(t, o = {}) { return `<rect width="1920" height="1080" fill="#FFE8C8"/>` + TF(1500, 360, 2.4, `<circle r="122" fill="#fff" stroke="${INK57}" stroke-width="8"/>` + LPIC57[0](t))
  + `<path d="M-40 930 Q960 860 1960 930" stroke="#6E5A48" stroke-width="22" fill="none"/><path d="M-40 1010 Q960 940 1960 1010" stroke="#6E5A48" stroke-width="22" fill="none"/>` + [...Array(14)].map((_, i) => `<path d="M${n2(-40 + i * 150)} ${n2(925 - 50 * Math.sin(i / 13 * Math.PI))} l-14 92" stroke="#A9865E" stroke-width="16"/>`).join("")
  + (o.bare ? "" : cartRide(t, 820, 930, 1.05, { look: 2, bob: 1, roll: 1, poses: { momo: [[0, "surprised"]], pip: [[0, "thinking"]], basil: [[0, "laughing"]] } }) + sfxWord(t, SCN.ride.t0 + 3.4, 300, 330, "CLICK-CLACK!", { size: 70, d: 1.8, rot: -6 })); }
// 25 WIDE: the cart rolls past POLLINATION and FERTILISATION, each lighting as it passes (WHOOSH!)
function shotRollA(t) { const t0 = LA("r103") - .3, a = lerp(-112, 30, clamp((t - t0) / 4.2)), [cx, cy] = cartAt57(a);
  return loopBG("#FFF0D6") + TF(LC57[0], LC57[1], 1, loop57(t, { track: 1, R: LR57, pk: .9, lk: .9, lit: [t > MK("rpoll") - .2 ? 1 : 0, t > MK("rfert") - .2 ? 1 : 0, 0, 0] })) + cartRide(t, cx, cy + 14, .36, { bob: 1, roll: 1 })
    + sfxWord(t, MK("rfert") - .1, 420, 250, "WHOOSH!", { size: 68, d: 1.4, rot: 8 }); }
// 26 CU: Momo worried, a violet ground of her own
function shotMomoIf(t) { return softGround("#6A4AB8", "#9A7AE8", 111) + stageCast("momo", 640, 1430, 1170, t, { look: 2, poses: [[0, "surprised"]] }) + say("r104", 1320, 330, t, { maxW: 560 }); }
// 27 WIDE: no pollination: the track dims link by link after POLLINATION; the cart stops (CLUNK!)
function shotDim(t) { const d0 = LA("r105") + .2, dk = clamp((t - d0) / 4.5), [cx, cy] = cartAt57(-60);
  return loopBG("#E6E2F0") + TF(LC57[0], LC57[1], 1, loop57(t, { track: 1, R: LR57, pk: .9, lk: .9, dim: [0, dk], lit: [0, 0, 0, 0] })) + cartRide(t, cx, cy + 14, .36, { poses: { momo: [[0, "surprised"]], pip: [[0, "surprised"]], basil: [[0, "surprised"]] } })
    + sfxWord(t, MK("rnoseed") - .1, 560, 230, "CLUNK!", { size: 76, d: 1.4, rot: -8 }) + chip(t, MK("rnof") - .1, 1560, 980, "✗ no fertilisation", 40, "#fff", "#5A5470") + chip(t, MK("rnoseed") - .1, 360, 980, "✗ no seed", 40, "#fff", "#5A5470"); }
// 28 TWO: Basil and Pip in the stopped cart (close, a teal ground); the rails re-light behind them as Basil speaks
function shotStopped(t) { const re = clamp((t - MK("rback") + .1) / .8);
  return softGround("#1F6A6A", "#3FA0A0", 121) + `<path d="M-40 840 H1960" stroke="${re > .5 ? "#FFD34D" : "#5A6A6A"}" stroke-width="24"/><path d="M-40 920 H1960" stroke="${re > .5 ? "#FFD34D" : "#5A6A6A"}" stroke-width="24"/>` + [...Array(14)].map((_, i) => `<path d="M${-40 + i * 150} 830 V930" stroke="#A9865E" stroke-width="16"/>`).join("")
    + (re > 0 ? `<rect width="${n2(1920 * re)}" height="1080" fill="#FFF6B0" opacity=".12"/>` : "") + cartRide(t, 960, 880, 1.25, { who: ["pip", "basil"], look: 2, poses: { pip: [[0, "surprised"]], basil: [[0, "pointing"], [MK("rback"), "cheer"], [LB("r106") + .2, "sit"]] }, opts: { achieved: true } }) + say("r106", 960, 200, t, { maxW: 600 }); }
// 29 WIDE: the cart rolls on past SEED DISPERSAL and GERMINATION, round to the flowers again (WHEEE!)
function shotRollB(t) { const t0 = LA("r107") - .3, a = lerp(40, 260, clamp((t - t0) / 5.4)), [cx, cy] = cartAt57(a);
  return loopBG("#E8F6E0") + TF(LC57[0], LC57[1], 1, loop57(t, { track: 1, R: LR57, pk: .9, lk: .9, lit: [t > MK("ragain") - .1 ? 1 : 0, 1, t > MK("rdisp") - .2 ? 1 : 0, t > MK("rgerm") - .2 ? 1 : 0] })) + cartRide(t, cx, cy + 14, .36, { bob: 1, roll: 1, poses: { momo: [[0, "surprised"], [MK("rgerm") + .1, "cheer"], [MK("rgerm") + 1.5, "sit"]], pip: [[0, "thinking"], [MK("rgerm") + .3, "cheer"], [MK("rgerm") + 1.7, "sit"]], basil: [[0, "laughing"]] }, opts: { achieved: true } })
    + sfxWord(t, MK("rgerm") + .2, 440, 230, "WHEEE!", { size: 76, d: 1.6, rot: -8 }); }
// 30 MED: the trio wave goodbye from the cart (2-3 swings), the loop soft behind
function rideBye(t, o = {}) { const w0 = LA("r108") - .2;
  return `<g filter="url(#stB6)">${loopBG("#FFF0D6")}${TF(LC57[0], LC57[1], 1.6, loop57(t, { track: 1, R: LR57, labels: false, lit: [1, 1, 1, 1] }))}</g>` + `<rect width="1920" height="1080" fill="#FFF8EC" opacity=".15"/>`
    + `<path d="M-40 980 H1960" stroke="#6E5A48" stroke-width="24"/><path d="M-40 1060 H1960" stroke="#6E5A48" stroke-width="24"/>`
    + (o.bare ? "" : cartRide(t, 960, 1000, 1.1, { look: 0, poses: { momo: [[0, "sit"], ...waveOnce(w0 + .1)], pip: [[0, "sit"], ...waveOnce(w0 + .3)], basil: [[0, "sit"], ...waveOnce(w0 + .5)] } })); }
// back to size: the trio under the mango tree in the garden (the shelf slides back)
function shotBack(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return zoomBG() + stageCast("basil", 800, 1066, 320, t, { poses: [[0, "sit"]], look: -2, flip: true, jump: [[a + .1, 16]] }) + stageCast("pip", 1200, 1060, 300, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("momo", 1600, 1064, 320, t, { flip: true, poses: [[0, "sit"]], look: -3 }); }
const SH_RIDE = () => [
  /* 23 WIDE (the ride opens on its wide): the story loop as a little track; the cart waiting at the flower */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["loop", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the story loop as a little track round the four pictures (never numbered); Heart: shrink down and ride the story!", away: 1, render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Sparkle Warp SHRINK in (the transition kit, ../transitions.js): the trio into the cart at the flower */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotCart(t, { bare: 1 }), at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into the cart` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "cart"], scene: "ride", label: "MEDIUM: the trio tiny in a little cart on the loop track (CLICK-CLACK!)", away: 1, render: (t) => shotCart(t) + say("r102", 1240, 260, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["loop-a", "cart"], scene: "ride", label: "WIDE: the cart rolls past POLLINATION and FERTILISATION, each lighting as they pass (WHOOSH!)", away: 1, render: (t) => shotRollA(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "CU", subj: ["momo"], scene: "ride", label: "CLOSE-UP: Momo: What if there's no pollination? (worried)", away: 1, render: (t) => shotMomoIf(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["loop-dim", "cart"], scene: "ride", label: "WIDE: the track dims link by link after POLLINATION; the cart stops (CLUNK!)", away: 1, render: (t) => shotDim(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "TWO", subj: ["basil", "pip", "cart"], scene: "ride", label: "TWO-SHOT: Basil and Pip in the stopped cart; the track re-lights", away: 1, render: (t) => shotStopped(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "WIDE", subj: ["loop-b", "cart"], scene: "ride", label: "WIDE: the cart rolls on past SEED DISPERSAL and GERMINATION, round to the flowers again (WHEEE!)", away: 1, render: (t) => shotRollB(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "MED", subj: ["momo", "pip", "basil", "bye"], scene: "ride", label: "MEDIUM: the trio wave goodbye to the loop from the cart", away: 1, render: (t) => rideBye(t) + say("r108", 960, 300, t, { maxW: 560 }) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size under the mango tree */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => rideBye(t, { bare: 1 }), dst: shotBack, from: [960, 860], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size under the mango tree` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["momo", "basil", "pip", "garden-back"], scene: "ride", label: "WIDE: back to size: the trio under the mango tree", render: (t) => shotBack(t) + HUD(t) },
];
