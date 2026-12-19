// s2.js: P6 EP5 Explained: ZOOM IN! (the trio in the dark room by the open cupboard, the plant inside: ZOOM IN! (the dive into one leaf, MOVE
// 1); a potted plant and a grey cat under the night sky (LIFE PROCESSES pops): DAY AND NIGHT; a FOOD chip in a leaf cell glowing and giving
// off ENERGY sparks (RESPIRATION pops); card 1 (Pip); Pip: plants too?; a plant and a cat each with ENERGY sparks: PLANTS, ANIMALS; the trio
// with small sparks: YOU TOO!; FOOD and OXYGEN in, ENERGY, CARBON DIOXIDE and WATER out (OXYGEN and CARBON DIOXIDE pop); Basil: noted) and
// THE RIDE INTO A LEAF AT NIGHT (the Flow Rush shrink into a leaf of Momo's tucked-in plant (MOVE 2, tint water: the README's P6 Ch 1
// style); the trio tiny on a water drop riding the stream in the dim leaf (WHOOSH!; Basil: dark in here, still busy); NO LIGHT (a crossed-out
// sun), NO NEW FOOD; the starch grains shrinking, ENERGY sparks rising from them; the tiny opening: OXYGEN drifts in, CARBON DIOXIDE and WATER
// drift out (PUFF!); the plant under the night sky, sparks all round it, a clock running from night to dawn: ALL NIGHT LONG; Momo and Pip
// watching the grains shrink (Momo: working all night!); the trio wave (Pip: time to go!); the Flow Rush POP! back to the room; card 2
// (Basil)). Camera moves: the two.
const TRS = "flow";   // the SHRINK / POP! transition style (../transitions.js): Flow Rush, the README's style for P6 Ch 1 (a FLAG: TRANSITIONS.md has no P6 theme yet)
const TRT = "water";  // its tint: "water" (the README's tint for P6 Ch 1)

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 WIDE: the room at night: the cupboard open at the left, the plant inside in the dark; the trio beside it (Momo nearest); ZOOM IN!
const ZC = [760, 760], ZZ = 1.15, ZS = [900, 620];
const CUPLEAF = [CUP605[0] + PLANTLEAF605[0] * .62, CUP605[1] - 46 + PLANTLEAF605[1] * .62];   // the leaf of the plant in the cupboard (world)
const leafScr = () => W2S(ZC, ZZ, ZS, ...CUPLEAF);
function shotCupWide(t, o = {}) { const P0 = (w) => W2S(ZC, ZZ, ZS, ...w), s = room(ZC, ZZ, ZS, 0) + rProps(ZC, ZZ, ZS, t, { plant: { blanket: 1, note: 1, dark: .35 }, cup: { open: 1, plant: 1 } });
  if (o.bare) return s;
  return s + stageCast("momo", ...P0([700, 1014]), 370 * ZZ, t, { flip: true, poses: [[0, "surprised"]], look: -3 })
    + stageCast("pip", ...P0([960, 1016]), 350 * ZZ, t, { flip: true, poses: [[0, "pointing"]], look: -3 }) + stageCast("basil", ...P0([1250, 1018]), 380 * ZZ, t, { flip: true, poses: [[0, "thinking"]], look: -3 }); }
// 16 INSERT: the night sky: a potted plant and a grey cat side by side (LIFE PROCESSES pops); ENERGY sparks round both; DAY AND NIGHT
function shotNight(t, o = {}) { const sp = o.bare ? 0 : clamp((t - MK("zenergy") + .2) / .6);
  return nightPair605(t, { spark: sp }) + (o.bare ? "" : chipA(t, MK("zenergy") - .1, 940, 700, "ENERGY", 50, P.sun) + chipA(t, MK("zday") - .1, 940, 1010, "DAY AND NIGHT", 46, "#fff", "#1A2350")); }
// 17 INSERT: a deep green ground: a leaf cell, a FOOD chip glowing, ENERGY sparks leaving it (RESPIRATION pops): ENERGY RELEASED FROM FOOD
/* fix pass 12 Dec (audit: the food cell was still at first): the cell's green bodies drift round it and the FOOD chip glows softly from the
   first frame (brighter once energy is released) */
function shotFood(t) { const g = clamp((t - MK("zrel") + .2) / .6);
  return softGround("#163A22", "#24563A", 171) + `<g filter="url(#drop)"><ellipse cx="900" cy="560" rx="470" ry="330" fill="#7CCB5A"/></g><ellipse cx="900" cy="560" rx="470" ry="330" fill="none" stroke="#2E7A22" stroke-width="12"/>`
    + [...Array(9)].map((_, i) => { const a = i / 9 * 6.283 + t * .25 * (i % 2 ? 1 : -.8), r = .62 + .22 * hash(i, 41); return `<ellipse cx="${n2(900 + Math.cos(a) * 470 * r)}" cy="${n2(560 + Math.sin(a) * 330 * r)}" rx="46" ry="28" fill="#5FAE40" opacity=".65" transform="rotate(${n2(a * 57.3 + 90)} ${n2(900 + Math.cos(a) * 470 * r)} ${n2(560 + Math.sin(a) * 330 * r)})"/>`; }).join("")
    + TF(900, 560 + 6 * Math.sin(t * 1.6), 1.9 * (1 + .02 * Math.sin(t * 2.4)), foodChip605(1, Math.max(g, .35 + .1 * Math.sin(t * 3)))) + OP(g, sparks605(900, 560, 300, t, 7, 1.5, 4))
    + chipA(t, MK("zfood") - .1, 900, 990, "ENERGY RELEASED FROM FOOD", 44, P.sun); }
// 18 CLOSE-UP: Pip (wondering: so plants do it too?), a plant with sparks under the Moon in a round panel (a deep teal ground)
function shotPipToo(t) { return softGround("#0F4A5A", "#1E6A7A", 181) + roundPanel(1350, 650, 270, nightPanelArt(t, 1350, 650, 270, { spark: 1 }), "#1A2350", "pt605")
    + stageCast("pip", 600, 1430, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("z104") - .15, "sit"], [LB("z104") + .1, "surprised"]] }) + say("z104", 1060, 170, t, { maxW: 520 }); }
// 19 INSERT: a warm cream ground: a plant and a cat, each glowing with ENERGY sparks: PLANTS, ANIMALS (both respire)
function shotBoth(t) {
  return softGround("#FFF1DA", "#FFFFFF", 191) + glow519(600, 640, 300, .45) + glow519(1320, 680, 280, .45) + TF(600, 980, 1.25, potPlant605(t, { sun: .4 })) + TF(1320, 960, 1.25, catSit605(t))
    + sparks605(600, 640, 260, t, 6, 1.1, 1) + sparks605(1320, 700, 240, t, 6, 1.1, 5)
    + chipA(t, LA("z105") + .2, 600, 150, "PLANTS", 52, "#fff", "#2E6A1C") + chipA(t, LA("z105") + .5, 1320, 150, "ANIMALS", 52, "#fff", "#A0441A") + chipA(t, MK("zboth") - .1, 960, 1010, "BOTH RESPIRE", 50, P.sun); }
// 20 WIDE: the trio in the dark room by the stool, small ENERGY sparks round each and round the plant: YOU TOO!
function shotTrioSparks(t) { const c = [1240, 760], z = 1.1, sp = [960, 640], P0 = (w) => W2S(c, z, sp, ...w), k = clamp((t - MK("znow") + .2) / .5), kp = clamp((t - MK("zplant") + .2) / .5);
  const [mx, my] = P0([960, 1014]), [px, py] = P0([1480, 1016]), [bx, by] = P0([1720, 1018]), [lx, ly] = plantTop(c, z, sp);
  return room(c, z, sp, 0) + rProps(c, z, sp, t, { plant: { blanket: 1, note: 1, dark: .35 } })
    + stageCast("momo", mx, my, 370 * z, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", px, py, 350 * z, t, { flip: true, poses: [[0, "cheer"]], look: -3 }) + stageCast("basil", bx, by, 380 * z, t, { flip: true, poses: [[0, "thinking"]], look: -3 })
    + OP(k, sparks605(mx, my - 230 * z, 170, t, 4, .7, 1) + sparks605(px, py - 220 * z, 160, t, 4, .7, 2) + sparks605(bx, by - 240 * z, 170, t, 4, .7, 3)) + OP(kp, sparks605(lx - 60, ly + 60, 180, t, 5, .8, 4))
    + chipA(t, MK("znow") - .1, 760, 200, "RIGHT NOW!", 48, P.sun); }
// 21 INSERT: respiration on one card: FOOD and OXYGEN in, ENERGY, CARBON DIOXIDE and WATER out (OXYGEN and CARBON DIOXIDE pop)
function shotIO(t) { const ia = clamp((t - MK("kwox") + .1) / .6), oa = clamp((t - MK("zrel2") + .1) / .8);
  return softGround("#EAF2FA", "#FFFFFF", 211) + respIO605(t, { inA: ia, outA: oa }) + chipA(t, LA("z107") - .1, 960, 980, "RESPIRATION", 50, "#fff", "#D9622B"); }
// 22 CLOSE-UP: Basil (noted: arms crossed, a nod), a FOOD chip and an OXYGEN tag making an ENERGY spark in a round panel (a deep brown ground)
function shotBasilNoted(t) { const inner = `<rect x="1080" y="390" width="540" height="540" fill="#FFF6DE"/>` + TF(1220, 560, .7, foodChip605(1, .4)) + TF(1485, 560, .95, tag519("OXYGEN", 32)) + T(1346, 582, "+", 64, INK605)
    + T(1350, 662, "=", 64, INK605) + TF(1350, 728, 1.15, spark605(0, 0, 1, t)) + T(1350, 800, "ENERGY", 38, "#B8860B")
    + T(1350, 842, "+ carbon dioxide", 24, "#5A4A8A", { read: true, w: 700 }) + T(1350, 874, "+ water", 24, "#1F6FB0", { read: true, w: 700 });   /* fix pass: what else respiration gives out */
  return softGround("#4A2E1E", "#6A4632", 221) + roundPanel(1350, 660, 270, inner, "#FFF6DE", "bn605")
    + stageCast("basil", 650, 1430, 1170, t, { look: 2, poses: [[0, "thinking"], [LA("z108") - .15, "sit"], [LB("z108") + .1, "arms_crossed"]], jump: [[LB("z108") + .3, 8]] }) + say("z108", 1060, 170, t, { maxW: 560 }); }
const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the trio by the open cupboard, the plant inside in the dark; Heart: Let's find out. ZOOM IN! */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "cupboard"], scene: "zoom", label: "WIDE: the room at night: the cupboard open, the potted plant inside in the dark; the trio beside it; Heart: Let's find out. ZOOM IN!", render: (t) => shotCupWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive into one leaf of the plant in the cupboard */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["leaf"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! into a leaf of the plant in the dark cupboard",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = leafScr();
      return zoomThrough(u, lx, ly, shotCupWide(t, { bare: 1 }), shotNight(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 1360, 300, "ZOOM!", { size: 100, d: .75, rot: 8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["night-pair"], scene: "zoom", label: "INSERT: the night sky: a potted plant and a grey cat side by side (LIFE PROCESSES pops); ENERGY sparks round both: ENERGY, DAY AND NIGHT", render: (t) => shotNight(t) + HUD(t) },
  { t0: kwCut("z102", "z103", "kwlife"), kind: "INS", subj: ["food-energy"], scene: "zoom", label: "INSERT: a leaf cell: a FOOD chip glowing, ENERGY sparks leaving it (RESPIRATION pops): ENERGY RELEASED FROM FOOD", render: (t) => shotFood(t) + HUD(t) },
  /* card 1 (Pip) here: s3.js msCard(0) */
  { t0: gapCut("m101b", "z104"), kind: "CU", subj: ["pip", "night-plant"], scene: "zoom", label: "CLOSE-UP: Pip: Um... so plants do it too? (wondering; a plant with ENERGY sparks under the Moon in a round panel)", render: (t) => shotPipToo(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["plant-cat"], scene: "zoom", label: "INSERT: a plant and a cat, each glowing with ENERGY sparks: PLANTS, ANIMALS, BOTH RESPIRE", render: (t) => shotBoth(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "WIDE", subj: ["momo", "pip", "basil", "plant"], scene: "zoom", label: "WIDE: the trio in the dark room by the plant, small ENERGY sparks round each and round the plant: RIGHT NOW!", render: (t) => shotTrioSparks(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["resp-io"], scene: "zoom", label: "INSERT: respiration on one card: FOOD and OXYGEN in, ENERGY, CARBON DIOXIDE and WATER out (OXYGEN and CARBON DIOXIDE pop)", render: (t) => shotIO(t) + HUD(t) },
  { t0: kwCut("z107", "z108", "kwco2"), kind: "CU", subj: ["basil", "food-oxygen"], scene: "zoom", label: "CLOSE-UP: Basil: Food plus oxygen gives energy. Noted. (FOOD + OXYGEN = ENERGY in a round panel)", render: (t) => shotBasilNoted(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 23 WIDE: the room at night from lower down: Momo's tucked-in plant on its stool at the right (dim, blanket, note), the open cupboard at
// the far left; the trio in a row LEFT of the plant, facing it (Basil nearest). The shrink goes into a leaf of the tucked-in plant, the
// one Momo said was resting: the Flow Rush tube grows from beside the rightmost buddy, so the target must be right of all three or the
// riders bunch at the mouth (face_cover_scan; a FLAG: the script's shot 25 shrinks into the cupboard plant, at the far left of the room)
const RC3 = [900, 800], RZ = 1.15, RS = [860, 640];
const rideLeafScr = () => plantTop(RC3, RZ, RS);
const RIDEPOP = () => W2S(RC3, RZ, RS, 735, 800);   // the POP! burst point, inside the trio (the riders fan out, no one crosses a face)
function shotRideWide(t, o = {}) { const P0 = (w) => W2S(RC3, RZ, RS, ...w);
  return room(RC3, RZ, RS, 0) + rProps(RC3, RZ, RS, t, { plant: { blanket: 1, note: 1, dark: .35 }, cup: { open: 1, plant: 1 } })
  /* drawn nearest the shrink point first (Basil, Pip, Momo): the kit sends them in that order */
    + stageCast("basil", ...P0([990, 1018]), 380 * RZ, t, { poses: o.bp || [[0, "surprised"]], look: 3, ...(o.bo || {}) })
    + stageCast("pip", ...P0([735, 1016]), 350 * RZ, t, { poses: o.pp || [[0, "pointing"]], look: 3, ...(o.po || {}) })
    + stageCast("momo", ...P0([480, 1014]), 370 * RZ, t, { poses: o.mp || [[0, "surprised"]], look: 3, ...(o.mo || {}) }); }
// the riders on a clear water drop (the drop's film behind them, its rim in front)
function crew(t, x, y, h, o = {}) { const bob = 6 * Math.sin(t * 7), rx = h * 1.55, ry = h * .62, cy = y - h * .38;
  return dropBack02(n2(x), n2(cy), n2(rx), n2(ry))
    + stageCast("pip", x - h * .78, y + bob, h * .92, t, { noreact: true, shadow: false, poses: o.pp || [[0, "surprised"]], ...(o.po || {}) })
    + stageCast("momo", x, y - bob, h * .96, t, { noreact: true, shadow: false, poses: o.mp || [[0, "surprised"]], ...(o.mo || {}) })
    + stageCast("basil", x + h * .78, y + bob, h, t, { shadow: false, flip: true, poses: o.bp || [[0, "surprised"]], ...(o.bo || {}) })
    + dropFront02(n2(x), n2(cy), n2(rx), n2(ry)); }
// 24 MED: inside the leaf at night: the trio on a water drop riding the stream (the dim cells sliding past); Basil: dark in here, still busy
function shotRide(t, o = {}) { const base = `<g transform="translate(${n2(-60 - 40 * Math.sin(t * .5))} 0)">${rideNight605(t, { grains: 1, burn: .5 })}</g>`; if (o.bare) return base; const dx = 18 * Math.sin(t * 1.4);
  return base + crew(t, 820 + dx, 900, 300, { bp: [[0, "surprised"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "thinking"]] })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .1, 1300, 560, "WHOOSH!", { size: 70, d: 1.1, rot: -6 }) + say("r102", 1280, 330, t, { maxW: 460 }); }
// 25 WIDE: the dim leaf: NO LIGHT (a crossed-out sun), NO NEW FOOD MADE (the riders small on their drop in the stream)
function shotNoLight(t) { const x = lerp(300, 620, eio(clamp((t - gapCut("r102", "r103")) / 4))), cr = clamp((t - MK("rlight") + .1) / .4);
  const sun = TF(0, 0, 1.3, sunIcon605(1)) + (cr > 0 ? `<path d="M-80 -80 L${n2(-80 + 160 * cr)} ${n2(-80 + 160 * cr)}" stroke="${TRACE_RED}" stroke-width="18" stroke-linecap="round"/>` + (cr > .5 ? `<path d="M80 -80 L${n2(80 - 320 * (cr - .5))} ${n2(-80 + 320 * (cr - .5))}" stroke="${TRACE_RED}" stroke-width="18" stroke-linecap="round"/>` : "") : "");
  return rideNight605(t, { grains: 1 }) + crew(t, x, 960, 110, {}) + TF(1200, 330, 1, `<g filter="url(#dropS)"><circle r="130" fill="#FFF6DE"/></g>` + sun)
    + chipA(t, MK("rlight") - .1, 1200, 520, "NO LIGHT", 52, "#fff", "#1A2350") + chipA(t, MK("rphoto") - .1, 1200, 620, "NO PHOTOSYNTHESIS", 42, "#fff", "#2E8A3A") + chipA(t, MK("rfood") - .1, 560, 160, "NO NEW FOOD MADE", 46, P.sun); }
// 26 WIDE (closer): the starch grains shrinking one by one, ENERGY sparks rising from them
function shotBurn(t) { const b = clamp((t - MK("rgoes") + .2) / .6), g = 1 - .45 * clamp((t - MK("rstarch")) / 3.2);
  return `<g transform="translate(-260 -160) scale(1.25)">${rideNight605(t, { grains: g, burn: b })}</g>`
    + chipA(t, MK("rstarch") - .1, 640, 980, "STORED STARCH", 46, "#fff", "#8A6A20") + chipA(t, MK("renergy") - .1, 1300, 980, "ENERGY", 52, P.sun); }
// 27 INSERT: the tiny opening close (the dim leaf soft behind): an OXYGEN arrow in, CARBON DIOXIDE and WATER arrows out (PUFF!)
const drift = (t, x0, y0, x1, y1, w, z, k, ph, dy = -62) => { if (k < .3) return ""; const q = (t * .36 + ph) % 1; return OP(Math.min(1, k * 4 * Math.sin(Math.PI * q)), TF(lerp(x0, x1, .12 + .76 * q), lerp(y0, y1, .12 + .76 * q) + dy, 1, tag519(w, z))); };   /* one word per arrow, drifting along it */
function shotOpening(t) { const ox = clamp((t - MK("rox") + .2) / .6), co = clamp((t - MK("rco2") + .2) / .6);
  return `<g filter="url(#stB6)">${rideLeaf02(t, {})}</g><rect width="1920" height="1080" fill="#0E1446" opacity=".62"/>`
    + `<g transform="translate(960 600) scale(2.1)"><ellipse rx="190" ry="80" fill="#1E5A22" stroke="#123A16" stroke-width="8"/><path d="M-130 0 C-110 -46 110 -46 130 0 C110 46 -110 46 -130 0Z" fill="#06081C"/><path d="M-130 0 C-110 -46 110 -46 130 0" stroke="#5FA83A" stroke-width="10" fill="none"/></g>`
    /* fix pass 12 Dec (audit: the arrows were still): each gas word drifts along its own arrow (two at a time, as rideNight605), chevrons run
       on the arrows; the carbon dioxide arrow ends clear of the key-word shelf, PUFF! moved off the arrows */
    + arrow518(260, 250, 800, 540, OXC518, ox, 34) + flow605(260, 250, 800, 540, t, ox, 0) + drift(t, 260, 250, 800, 540, "OXYGEN", 40, ox, 0)
    + arrow518(1120, 540, 1440, 330, COC518, co, 34) + flow605(1120, 540, 1440, 330, t, co, .4) + drift(t, 1120, 540, 1440, 330, "CARBON DIOXIDE", 36, co, .2)
    + arrow518(1120, 680, 1620, 880, "#3AA6E8", co, 34) + flow605(1120, 680, 1620, 880, t, co, .7) + drift(t, 1120, 680, 1620, 880, "WATER", 40, co, .55, 70)
    + sfxWord(t, MK("rco2") + .2, 1590, 600, "PUFF!", { size: 72, d: 1.1, rot: 8 }) + chipA(t, MK("rox") - .1, 400, 1000, "IN", 56, "#fff", OXC518) + chipA(t, MK("rout") - .1, 1180, 1000, "OUT", 56, "#fff", COC518); }
// 28 INSERT: the plant under the night sky, sparks all round it; a clock running from night to dawn: ALL NIGHT LONG
function shotAllNight(t) { const u = clamp((t - LA("r106") + .3) / (LB("r106") - LA("r106") + .6)), dawn = clamp((u - .7) / .3);
  return `<rect width="1920" height="1080" fill="url(#e605Sky)"/>` + stars605(0, 0, 1920, 640, 40, t, 3) + OP(1 - dawn, moon605(980, 150, 60)) + OP(dawn * .55, `<rect width="1920" height="1080" fill="#FFB070"/>`)
    + `<path d="M-20 860 Q480 800 960 840 Q1440 880 1940 830 V1100 H-20Z" fill="#1E3A2A"/><path d="M-20 900 Q600 860 1940 900 V1100 H-20Z" fill="#16301F"/>` + TF(640, 940, 1.25, potPlant605(t, { dark: .3 * (1 - dawn) })) + glow519(640, 560, 260, .5) + OP(.9, sparks605(640, 560, 240, t, 7, 1.2, 6))
    + TF(1380, 420, 1, dayClock605(t, { u: .25 + .25 * u, run: u > 0 && u < 1, label: "NIGHT TO DAWN" })) + chipA(t, MK("rnight") - .1, 1380, 900, "ALL NIGHT LONG", 50, P.sun); }
// 29 TWO-SHOT: Momo and Pip big inside the dim leaf beside the shrinking grains; Momo: the plant is working all night!
function shotMomoWork(t) { return `<g filter="url(#stB4)">${rideNight605(t, { grains: .5, burn: 1 })}</g>`
    + stageCast("momo", 560, 1080, 560, t, { look: 3, shadow: false, poses: [[0, "surprised"], [LA("r107") - .15, "sit"], [LB("r107") + .1, "cheer"]] })
    + stageCast("pip", 1000, 1080, 520, t, { look: 3, shadow: false, noreact: true, poses: [[0, "surprised"]] }) + say("r107", 800, 200, t, { maxW: 560 }); }
// 30 MED: the trio wave goodbye from their drop inside the leaf (2-3 swings); Pip: phew, time to go!
function shotWave(t, o = {}) { const w0 = LA("r108") + .3, base = `<g filter="url(#stB6)">${rideNight605(t, { grains: .5, burn: .6 })}</g>`;
  if (o.bare) return base;
  return base + dropBack02(960, 820, 620, 260) + stageCast("pip", 640, 960, 330, t, { look: -2, shadow: false, poses: [[0, "sit"], [LB("r108") + .1, "cheer"]] })
    + stageCast("momo", 960, 960, 340, t, { look: -2, shadow: false, poses: [[0, "cheer"], ...waveOnce(w0)] })
    + stageCast("basil", 1280, 962, 360, t, { flip: true, look: -2, shadow: false, poses: [[0, "sit"], ...waveOnce(w0 + .3)] }) + dropFront02(960, 820, 620, 260) + say("r108", 960, 250, t, { maxW: 520 }); }
// back to size: the trio in the room by Momo's plant
function shotBackSize(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return shotRideWide(t, { mp: [[0, "cheer"]], pp: [[0, "cheer"]], bp: [[0, "surprised"]], po: { jump: [[a + .1, 12]], achieved: true } }); }
const SH_RIDE = () => [
  /* 23 WIDE (the ride opens on its wide): Momo's tucked-in plant on its stool, the trio in a row at its left */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["plant", "momo", "pip", "basil"], scene: "ride", label: "WIDE: the room at night from lower down: Momo's tucked-in plant dim on its stool, the trio in a row at its left; Heart: Shrink down, everyone, and ride into a leaf in the dark!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Flow Rush SHRINK in (the transition kit, ../transitions.js): the trio into a leaf of Momo's tucked-in plant */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotRide(t, { bare: 1 }), at: rideLeafScr(), tint: TRT, scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}, water): the trio into a leaf of Momo's tucked-in plant, in the dark` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "drop"], scene: "ride", label: "MEDIUM: the trio tiny on a water drop riding the stream inside the dim leaf (WHOOSH!); Basil: Whoa. Dark in here. Still busy, though.", away: 1, render: (t) => shotRide(t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["leaf-night", "drop"], scene: "ride", label: "WIDE: the dim leaf: a crossed-out sun: NO LIGHT, NO PHOTOSYNTHESIS, NO NEW FOOD MADE (the riders small on their drop)", away: 1, render: (t) => shotNoLight(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "WIDE", subj: ["starch-burn"], scene: "ride", label: "WIDE (closer): the starch grains shrinking one by one, ENERGY sparks rising from them: STORED STARCH, ENERGY", away: 1, render: (t) => shotBurn(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "INS", subj: ["tiny-opening"], scene: "ride", label: "INSERT: the tiny opening close: OXYGEN drifting in, CARBON DIOXIDE and WATER drifting out (PUFF!)", away: 1, render: (t) => shotOpening(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "INS", subj: ["plant-night-clock"], scene: "ride", label: "INSERT: the plant under the night sky, ENERGY sparks all round it; a clock running from night to dawn: ALL NIGHT LONG", away: 1, render: (t) => shotAllNight(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "TWO", subj: ["momo", "pip", "grains"], scene: "ride", label: "TWO-SHOT: Momo and Pip inside the dim leaf beside the shrinking grains; Momo: Ooh. The plant is working all night!", away: 1, render: (t) => shotMomoWork(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "MED", subj: ["pip", "momo", "basil", "drop"], scene: "ride", label: "MEDIUM: the trio wave goodbye from their drop inside the leaf; Pip: Um... phew! Time to go!", away: 1, render: (t) => shotWave(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size in the room */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: RIDEPOP(), tint: TRT, scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size in the room` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["momo", "pip", "basil", "room-back"], scene: "ride", label: "WIDE: back to size: the trio in the room by Momo's plant", render: (t) => shotBackSize(t) + HUD(t) },
];
