// s2.js: P5 EP10 Explained: ZOOM IN! (Dr Binocs style: the dive from the kopitiam table onto the wet side of Basil's cold can; then one idea
// at a time, lit, red-traced, labelled, each on its own ground: the drops are LIQUID WATER, but the can is SEALED (the ring-pull red-traced);
// where from?; AB 2.3: ice and blue water in a covered beaker; droplets form outside and under the cover, a magnifying glass moves in (an
// object: nobody holds it); Momo: clear!; COLOURLESS, the blue water STAYS INSIDE; they came from the air around it: a dashed outline (never
// dots): WATER VAPOUR IN THE AIR, a GAS, CANNOT BE SEEN; Basil: invisible water?) and THE RIDE ON THE WARM AIR (The Magic School Bus: the
// Bubble Pop shrink onto Momo's paper napkin, a flying carpet on the warm air beside the huge cold can (WHOOSH!); Pip: still can't see any
// water vapour (the dashed outline round them); Momo: brrr! by the icy wall; the water vapour touches the COOLER SURFACE and loses heat to it
// (wiggly heat arrows from the air into the can); it condenses into WATER DROPLETS one by one (PLINK! PLINK!), GAS TO LIQUID; Basil pokes a
// droplet (BOING!); Pip: CONDENSATION!; the Bubble Pop POP! back to the kopitiam table). Camera moves: the two of the episode.
const TRS = "bubble";   // the SHRINK / POP! transition style (../transitions.js): Bubble Pop, the theme map's style for the water cycle (P5 EP9-14)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 16 WIDE: the trio round Basil's cold can on the kopitiam table (the can wet with droplets)
const ZCAN = [960, 1000, 1.3];
function zoomSrc(t) { return kopiBG510([960, 480], 1.25, 2) + marble510(870) + bottleAt(t, 1250, 990, .8, {}) + canAt(t, ZCAN[0], ZCAN[1], ZCAN[2], { drops: .75 })
  + stageCast("pip", 360, 1040, 320, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 620, 1046, 330, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("basil", 1620, 1050, 340, t, { flip: true, poses: [[0, "pointing"]], look: -3 }); }
const zoomPt = () => [ZCAN[0] + 20, ZCAN[1] - 110 * ZCAN[2]];
// 17: the can's side, huge (a slate ground): the droplets red-traced: LIQUID WATER; the sealed ring-pull red-traced: SEALED
function shotCanSide(t, o = {}) { const k = 3.9, cx = 760, cy = 1070, a = MK("zliquid") - .2, b = MK("zsealed") - .2;
  let s = softGround("#2B3A4E", "#40536E", 61) + TF(cx, cy, k, can510(t, { drops: .9, ring: !o.bare && t > b ? clamp((t - b) / .4) : 0 }));
  if (o.bare) return s;
  return s + (t > a ? redTrace(`M${cx - 190} ${cy - 560} Q${cx - 250} ${cy - 420} ${cx - 170} ${cy - 300} Q${cx - 20} ${cy - 250} ${cx + 30} ${cy - 400} Q${cx + 40} ${cy - 560} ${cx - 190} ${cy - 560}Z`, clamp((t - a) / .7), 9, 1) : "")
    + chip(t, a + .3, 1420, 620, "drops of LIQUID WATER", 46, "#fff", "#2F6FA8") + leadA(t, a + .4, 1160, 620, cx + 40, cy - 420)
    + chip(t, b + .2, 1420, 300, "SEALED", 56, "#fff", "#C2410C") + leadA(t, b + .3, 1260, 300, cx + 250, cy - 214 * k + 10); }
// 18: where did they come from? the can small on a night-blue ground, three ? orbiting it
function shotWhere(t) { return softGround("#1E2A5A", "#33427A", 71) + TF(960, 860, 1.8, can510(t, { drops: .9 }))
  + [0, 1, 2].map((i) => { const a = t * .9 + i * 2.09; return qBadge(t, 960 + 420 * Math.cos(a), 560 + 160 * Math.sin(a), .9); }).join("")
  + chip(t, MK("zwhere") - .1, 960, 980, "WHERE FROM?", 52, P.sun); }
// 19: AB 2.3 on the lab bench (a cream ground): a beaker of ice cubes and blue coloured water, a glass cover on top; no droplets yet
const benchTop = (by, c = "#C8955E") => `<path d="M-20 ${by} H1940 V1100 H-20Z" fill="${c}"/><path d="M-20 ${by} H1940" stroke="#7E4F27" stroke-width="8"/>`;
function shotSetup(t) { return softGround("#FFF4DE", "#FFFFFF", 81) + benchTop(900) + TF(960, 940, 1.55, coverBeaker510(t, { d: 0 }))
  + chip(t, MK("zice") - .1, 470, 640, "ICE CUBES", 46, "#fff", "#2F6FA8") + leadA(t, MK("zice"), 610, 640, 850, 560)
  + chip(t, MK("zblue") - .1, 470, 790, "BLUE WATER", 46, "#fff", "#2F7FD0") + leadA(t, MK("zblue"), 620, 790, 850, 760)
  + chip(t, MK("zcover") - .1, 1440, 300, "COVER", 50, P.sun) + leadA(t, MK("zcover"), 1440, 340, 1180, 400); }
// 20: the set-up closer (a pale mint ground): droplets form on the outer wall and under the cover; a magnifying glass moves in from the right
function shotForming(t) { const t0 = LA("z103b") - .4, d = clamp((t - t0) / 2.2), mx = lerp(2100, 1430, eo(clamp((t - t0 - .6) / .9)));
  return softGround("#DDF3EA", "#FFFFFF", 91) + benchTop(1000, "#B9875A") + TF(860, 1040, 2.3, coverBeaker510(t, { d }))
    + TF(mx, 560, 1, magnifier510(130)) + sfxWord(t, t0 + .5, 360, 360, "PLINK!", { size: 54, d: 1.0, rot: -8 }) + chip(t, MK("zcolour") - .1, 360, 860, "WHAT COLOUR?", 48, P.sun); }
// the lens view: a big clear droplet on the cold glass (blue water blurred behind the glass)
const lensView = (cx, cy, r) => lensClip510(cx, cy, r, `<rect x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}" fill="#EAF6FD"/><rect x="${cx - r}" y="${cy + r * .2}" width="${2 * r}" height="${r}" fill="#6FB8F2" opacity=".35"/>` + drop510(cx, cy - r * .05, r * .5));
// 21 CU: Momo amazed (her talking painting on her line, surprised after), the lens view beside her (a teal ground of her own)
function shotMomoClear(t) { return softGround("#0F5A5A", "#1E7A7A", 101) + lensView(560, 540, 250) + TF(560, 540, 2.08, magnifier510(120))
  + stageCast("momo", 1360, 1430, 1170, t, { flip: true, look: -3, poses: [[0, "surprised"], [LA("z104") - .15, "sit"], [LB("z104") + .1, "surprised"]] })
  + chip(t, MK("zclear") + .2, 560, 900, "CLEAR, NOT BLUE", 46, "#fff", "#2F6FA8") + say("z104", 1300, 210, t, { maxW: 560 }); }
// 22: the magnifier on one droplet: COLOURLESS; the blue water inside red-traced: STAYS INSIDE (a warm sand ground)
function shotColourless(t) { const bx = 700, by = 1020, k = 1.7, a = MK("zleak") - .2;
  return softGround("#F6E3C4", "#FFF6E6", 111) + benchTop(980, "#B9875A") + TF(bx, by, k, coverBeaker510(t, { d: 1 }))
    + (t > a ? redTrace(`M${bx - 140 * k} ${by + CB510.wl * k - 10} H${bx + 140 * k} V${by - 14 * k} H${bx - 140 * k}Z`, clamp((t - a) / .8), 9, 1) : "")
    + lensView(1440, 470, 190) + TF(1440, 470, 1.6, magnifier510(120)) + leadA(t, SCN.zoom.t0, 1250, 520, bx + 130 * k, by - 200 * k)
    + chip(t, a - .1, 1440, 760, "COLOURLESS", 54, "#fff", "#1F7A3A") + chip(t, a + .5, 700, 230, "the blue water STAYS INSIDE", 46, P.sun); }
// 23: the air around the beaker (a dusk-violet ground): a dashed outline draws round it: FROM THE AIR AROUND IT; then WATER VAPOUR IN THE
// AIR, a GAS, CANNOT BE SEEN (nothing is drawn inside the outline: water vapour cannot be seen)
function shotAir(t) { const a = MK("zair") - .3, v = MK("zvap") - .2, d = `M560 260 Q960 120 1360 260 Q1560 520 1380 900 Q960 1000 540 900 Q360 520 560 260Z`;
  return softGround("#3A2E6A", "#55468A", 121) + benchTop(960, "#8A6A4A") + TF(960, 980, 1.25, coverBeaker510(t, { d: 1 }))
    + vapourZone510(t, d, { u: clamp((t - a) / .9), w: 10 }) + chip(t, a + .1, 960, 170, "from THE AIR AROUND IT", 46, "#fff", "#5A4A9A")
    + chip(t, v, 380, 520, "WATER VAPOUR", 50, P.sun) + chip(t, v + .2, 380, 620, "IN THE AIR", 40, "#fff", "#5A4A9A") + chip(t, MK("zgas") - .1, 1560, 640, "a GAS", 52, "#fff", "#2F6FA8")
    + chip(t, MK("zseen") - .2, 960, 1040, "CANNOT BE SEEN", 50, "#fff", "#C2410C"); }
// 24 CU: Basil squinting at the air (his talking painting on his line, thinking after); a dashed outline drifting by him (a deep blue ground)
function shotBasilAir(t) { return softGround("#1E3A6A", "#2F5A9A", 131) + vapourZone510(t, `M120 200 Q520 60 820 220 Q960 520 760 820 Q420 940 160 780 Q20 480 120 200Z`, { w: 9 })
  + chip(t, SCN.zoom.t0, 470, 900, "water vapour: all around us", 42, P.sun)
  + stageCast("basil", 1260, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "thinking"], [LA("z107") - .15, "sit"], [LB("z107") + .1, "thinking"]] }) + say("z107", 900, 220, t, { maxW: 560 }); }
const SH_ZOOM = () => [
  /* 16 WIDE (the zoom opens on its wide): the trio round Basil's cold can; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "can"], scene: "zoom", label: "WIDE: the trio round Basil's cold can on the kopitiam table (droplets on it); Heart: ZOOM IN!", render: (t) => zoomSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the wet side of the cold can */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["can-side"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the wet side of the cold can",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, zoomSrc(t), shotCanSide(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 1000, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["can-side"], scene: "zoom", label: "INSERT: the can's side close: the droplets red-traced: LIQUID WATER; the sealed ring-pull red-traced: SEALED", render: (t) => shotCanSide(t) + HUD(t) },
  { t0: gapCut("z102", "z102b"), kind: "INS", subj: ["where-from"], scene: "zoom", label: "INSERT: where did they come from? the can small, three ? round it", render: (t) => shotWhere(t) + HUD(t) },
  { t0: gapCut("z102b", "z103"), kind: "INS", subj: ["ab23-setup"], scene: "zoom", label: "INSERT: AB 2.3: a beaker of ice cubes and blue coloured water, a glass cover on top", render: (t) => shotSetup(t) + HUD(t) },
  { t0: gapCut("z103", "z103b"), kind: "INS", subj: ["ab23-forming"], scene: "zoom", label: "INSERT: droplets form on the outer wall and under the cover; a magnifying glass moves in", render: (t) => shotForming(t) + HUD(t) },
  { t0: gapCut("z103b", "z104"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: Clear! Not blue at all! (the lens view of a clear droplet beside her)", render: (t) => shotMomoClear(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["colourless"], scene: "zoom", label: "INSERT: the magnifier on one droplet: COLOURLESS; the blue water inside red-traced: STAYS INSIDE", render: (t) => shotColourless(t) + HUD(t) },
  { t0: gapCut("z105", "z105b"), kind: "INS", subj: ["air-vapour"], scene: "zoom", label: "INSERT: the air around the beaker, a dashed outline (no dots): WATER VAPOUR IN THE AIR, a GAS, CANNOT BE SEEN", render: (t) => shotAir(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "CU", subj: ["basil"], scene: "zoom", label: "CLOSE-UP: Basil: Invisible water? All around us? Wow. (squinting at the air)", render: (t) => shotBasilAir(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 25 WIDE: the kopitiam table: the trio by the cold can; a napkin lies on the table by them (it becomes the flying carpet)
const RNAP = [760, 990];
function shotRideWide(t) { return kopiBG510([1000, 520], 1.15, 2) + marble510(870) + TF(RNAP[0], RNAP[1], 1.3, napkin510()) + canAt(t, 1180, 1000, 1.35, { drops: .5, nap: undefined })
  + stageCast("pip", 300, 1040, 300, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 520, 1046, 310, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("basil", 1640, 1050, 330, t, { flip: true, poses: [[0, "pointing"]], look: -3 }); }
const ridePt = () => [RNAP[0], RNAP[1] - 20];
// the riders on the carpet (origin = the carpet top's middle at (x, y), scale k: riders' height 300 k)
function carpetRide(t, x, y, k, o = {}) { const who = o.who || ["momo", "pip", "basil"], n = who.length, H = 300 * k, bob = 10 * k * Math.sin(t * 1.8), yy = y + bob;
  let s = TF(x, yy, k * (n === 1 ? .6 : n === 2 ? .8 : 1), carpet510(t, 1));
  who.forEach((w, i) => { const dx = (i - (n - 1) / 2) * (o.gap || 210) * k; s += stageCast(w, x + dx, yy + 18 * k, H, t, { poses: (o.poses && o.poses[w]) || [[0, "sit"]], look: o.look || 0, shadow: false, flip: w === "basil" || (o.flipAll && w !== "basil" ? false : false), ...(o.opts || {}) }); });
  return s; }
// the warm air: a peach ground with soft drifting swirls (air moving; nothing drawn for the water vapour)
const warmAir = (t, c0 = "#FFB98A", c1 = "#FFE2C8", seed = 141) => softGround(c0, c1, seed) + [0, 1, 2, 3].map((i) => `<path d="M${n2(-200 + ((t * 60 + i * 520) % 2300))} ${300 + i * 170} q120 -50 240 0 t240 0" stroke="#FFFFFF" stroke-width="7" fill="none" opacity=".35" stroke-linecap="round"/>`).join("");
// 26 MED: the trio tiny on the flying napkin on the warm air, the huge can's wall at the right (WHOOSH!); a dashed outline round them: WATER
// VAPOUR (CANNOT BE SEEN)
function shotFloat(t, o = {}) { let s = warmAir(t) + canWall510(t, 1500, { band: 520, drops: [] });
  if (o.bare) return s + TF(760, 760, .75, carpet510(t, 1));
  return s + vapourZone510(t, `M300 260 Q760 140 1220 280 Q1320 560 1200 900 Q760 1000 330 900 Q200 560 300 260Z`, { w: 9 })
    + carpetRide(t, 760, 760, .95, { look: 2, poses: { momo: [[0, "surprised"]], pip: [[0, "sit"]], basil: [[0, "thinking"]] } })
    + sfxWord(t, SCN.ride.t0 + 4.4, 1260, 990, "WHOOSH!", { size: 64, d: 1.4, rot: -6 }) + chip(t, MK("rsee") - .2, 760, 190, "WATER VAPOUR (CANNOT BE SEEN)", 40, "#fff", "#5A4A9A"); }
// 27 CU: Momo on the carpet's edge by the icy wall (an ice-blue ground of her own), shivering: BRRR!
function shotMomoBrrr(t) { const sh = t >= LB("r103") ? 4 * Math.sin(t * 40) * clamp(1 - (t - LB("r103")) / 1.5) : 0;
  return softGround("#BFE0F6", "#EAF6FF", 151) + canWall510(t, 1180, { drops: [[1420, 300, 26, -9], [1560, 640, 22, -9]] }) + TF(560, 1000, 1.4, carpet510(t, 1))
    + stageCast("momo", 600 + sh, 1420, 1100, t, { look: 3, poses: [[0, "surprised"], [LA("r103") - .15, "sit"], [LB("r103") + .1, "surprised"]] })
    + sfxWord(t, MK("rbrrr") + .05, 1500, 860, "BRRR!", { size: 70, d: 1.4, rot: 7 }) + say("r103", 1100, 210, t, { maxW: 520 }); }
// 28 WIDE: the dashed outline of the air meets the can's wall; wiggly heat arrows from the air INTO the cold can; LOSES HEAT; COOLER SURFACE
// pops (the shelf stays in for it); the trio small on the carpet at the left, watching
const WX = 1120;
function shotTouch(t) { const a = MK("rtouch") - .2, l = MK("rloses") - .2;
  return warmAir(t, "#F4A070", "#FFD2B0", 161) + canWall510(t, WX, { band: 600 }) + vapourZone510(t, `M300 330 Q700 240 ${WX - 10} 330 Q${WX - 40} 560 ${WX - 10} 800 Q700 880 300 800 Q200 560 300 330Z`, { u: clamp((t - a) / .8), w: 9 })
    + [380, 520, 660].map((y, i) => heatLine19(t, 520, y + 40 * Math.sin(i), WX + 90, y + 20, { w: 13, u: clamp((t - l) / .8 - i * .15), ph: i })).join("")
    + carpetRide(t, 280, 960, .42, { look: 3 }) + chip(t, l, 700, 940, "LOSES HEAT to the can", 46, "#fff", "#C2410C")
    + chip(t, MK("kwcool") + 2.6, WX + 330, 900, "the COOLER SURFACE", 42, P.sun); }
// 29 WIDE: close to the wall (a night-blue ground): droplets appear on it one by one (PLINK! PLINK!); GAS TO LIQUID; WATER DROPLETS pops
const DROPS29 = (t0) => [[1100, 300, 30, t0], [1300, 520, 34, t0 + .5], [1180, 760, 30, t0 + 1.0], [1420, 330, 28, t0 + 1.5], [1500, 640, 32, t0 + 2.0], [1260, 900, 28, t0 + 2.5], [1650, 450, 30, t0 + 3.0], [1700, 820, 32, t0 + 3.4]];
function shotDroplets(t) { const t0 = MK("rcond") - .1;
  return softGround("#1E2A5A", "#2F3F7A", 171) + canWall510(t, 900, { drops: DROPS29(t0) }) + vapourZone510(t, `M80 220 Q480 140 880 230 Q850 540 880 860 Q480 940 80 860 Q20 540 80 220Z`, { w: 8, op: .6 })
    + sfxWord(t, t0 + .05, 700, 300, "PLINK!", { size: 58, d: .9, rot: -8 }) + sfxWord(t, t0 + 1.05, 760, 800, "PLINK!", { size: 58, d: .9, rot: 8 })
    + chip(t, MK("rgas") - .1, 420, 960, "GAS TO LIQUID", 52, "#fff", "#2F6FA8"); }
// 30 TWO: Basil and Pip on the carpet docked by one big droplet on the wall (a pale lilac ground); Basil pokes it (BOING!) before his line
function shotPoke(t) { const p0 = kwCut("r105", "r106", "kwdrop") + .15;
  return softGround("#E6DEFA", "#FFFFFF", 181) + canWall510(t, 1250, { drops: [[1380, 520, 120, -9]] }) + TF(760, 1010, 1.15, carpet510(t, 1))
    + stageCast("pip", 480, 1030, 520, t, { look: 3, poses: [[0, "surprised"]] }) + stageCast("basil", 940, 1036, 540, t, { look: 3, poses: [[0, "pointing"], [LA("r106") - .15, "sit"], [LB("r106") + .1, "pointing"]] })
    + sfxWord(t, p0, 1360, 280, "BOING!", { size: 62, d: 1.1, rot: 8 }) + say("r106", 760, 200, t, { maxW: 560 }); }
// 31 MED: a row of droplets down the can (a teal ground); the trio on the carpet; Pip: CONDENSATION pops; the trio wave goodbye after
function shotRow(t, o = {}) { const w0 = LB("r107") + .1;
  let s = softGround("#0F5A6A", "#1E7A86", 191) + canWall510(t, 1300, { drops: [300, 440, 580, 720, 860].map((y, i) => [1420 + 60 * (i % 2), y, 30, -9]) });
  if (o.bare) return s + TF(700, 860, .9, carpet510(t, 1));
  return s + carpetRide(t, 700, 860, .9, { look: 2, poses: { momo: [[0, "sit"], ...waveOnce(w0 - .3)], pip: [[0, "sit"], ...waveOnce(w0)], basil: [[0, "sit"], ...waveOnce(w0 + .3)] } })
    + chip(t, MK("kwcond") + 2.6, 1500, 990, "CONDENSATION", 44, P.sun) + say("r107", 700, 330, t, { maxW: 520 }); }
// back to size: the trio on the kopitiam table by the cold can, now wet with droplets
function shotBack(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return kopiBG510([1000, 520], 1.15, 2) + marble510(870) + canAt(t, 1180, 1000, 1.35, { drops: .9 })
    + stageCast("pip", 380, 1050, 300, t, { poses: [[0, "sit"]], look: 3, jump: [[a + .1, 16]] }) + stageCast("momo", 640, 1054, 310, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 1640, 1056, 330, t, { flip: true, poses: [[0, "sit"]], look: -3 }); }
const SH_RIDE = () => [
  /* 25 WIDE (the ride opens on its wide): the kopitiam table, the trio by the cold can, a napkin on the table */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["can", "napkin", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the kopitiam table; the trio by the cold can, a paper napkin by them; Heart: shrink down and float on the warm air!", away: 1, render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Bubble Pop SHRINK in (the transition kit, ../transitions.js): the trio onto the napkin, the flying carpet */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotFloat(t, { bare: 1 }), at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio onto the napkin on the warm air` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "carpet"], scene: "ride", label: "MEDIUM: the trio tiny on the flying napkin on the warm air by the huge can (WHOOSH!); a dashed outline: WATER VAPOUR (CANNOT BE SEEN)", away: 1, render: (t) => shotFloat(t) + say("r102", 1000, 230, t, { maxW: 520 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "CU", subj: ["momo"], scene: "ride", label: "CLOSE-UP: Momo by the icy wall: Brrr! That can is so cold!", away: 1, render: (t) => shotMomoBrrr(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "WIDE", subj: ["can-wall", "heat-arrows", "carpet"], scene: "ride", label: "WIDE: the air meets the can's wall; wiggly heat arrows from the air into the can; LOSES HEAT; COOLER SURFACE", render: (t) => shotTouch(t) + HUD(t) },
  { t0: kwCut("r104", "r105", "kwcool"), kind: "WIDE", subj: ["droplets-forming"], scene: "ride", label: "WIDE: droplets appear on the can's wall one by one (PLINK! PLINK!); GAS TO LIQUID; WATER DROPLETS", render: (t) => shotDroplets(t) + HUD(t) },
  { t0: kwCut("r105", "r106", "kwdrop"), kind: "TWO", subj: ["basil", "pip", "droplet"], scene: "ride", label: "TWO-SHOT: Basil and Pip by a big droplet, Basil poking it (BOING!): Drops out of nowhere!", away: 1, render: (t) => shotPoke(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "droplet-row"], scene: "ride", label: "MEDIUM: a row of droplets down the can; Pip: That's condensation! Time to go! (CONDENSATION); the trio wave", render: (t) => shotRow(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size on the kopitiam table */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotRow(t, { bare: 1 }), dst: shotBack, from: [700, 760], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the kopitiam table` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "kopi-back"], scene: "ride", label: "WIDE: back to size: the trio on the kopitiam table by the wet can", render: (t) => shotBack(t) + HUD(t) },
];
