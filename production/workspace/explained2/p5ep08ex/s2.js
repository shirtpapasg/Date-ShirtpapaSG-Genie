// s2.js: P5 EP8 Explained: ZOOM IN! (Dr Binocs style: the dive from the plot onto the new shrub; then plant C one feature at a time, lit,
// red-traced, labelled, each on its own ground: GROWS FAST (a red trace up its tall shoot beside a short native shrub); SUN · SHADE (plant C
// leafy in a sunny gap and under a tall tree); JUICY FRUITS · MANY TINY SEEDS (a bunch of small dark berries, one cut open: a red trace round
// the many tiny seeds); Momo: hundreds?; a bulbul eats a berry and flies off, plant C seedlings pop up across the plot; the plot from above:
// the seedlings scattered at random, DISPERSED BY ANIMALS; Basil: fast, tough, everywhere) and THE RIDE ON A RAINDROP (The Magic School Bus:
// the Sparkle Warp shrink onto a falling raindrop (WHOOSH!); past plant C's wide leaves shading the small plants (SUNLIGHT); Momo: they need
// sunlight too!; into the soil (SPLOOSH!): plant C's many roots crowd round, WATER · MINERAL SALTS go into them; Basil and Pip squeezed
// between two roots (SQUISH!); the four chips WATER · SUNLIGHT · MINERAL SALTS · SPACE slide to plant C, the natives shrink and fade
// (RESOURCES pops); Pip: plant C wins the competition (COMPETITION pops); the Sparkle Warp POP! back to the plot). Camera moves: the two of
// the episode. Nothing dies on screen: the natives shrink and fade.
const TRS = "warp";   // the SHRINK / POP! transition style (../transitions.js): Sparkle Warp, the theme map's style for reproduction (P5 EP1-8)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const softGround = (c0, c1, seed = 1) => `<rect width="1920" height="1080" fill="${c0}"/><g opacity=".28">${[...Array(8)].map((_, i) => `<circle cx="${n2(150 + h58(i, seed) * 1650)}" cy="${n2(120 + h58(i, seed + 1) * 840)}" r="${n2(70 + 60 * h58(i, seed + 2))}" fill="${c1}"/>`).join("")}</g>`;

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 WIDE: the trio at the plot fence; plant C at the plot's edge (right)
const ZV58 = { wp: [960, 600], z: 1.0 };
function zoomSrc(t) { return plotBG(t, ZV58.wp, ZV58.z, { c: 1, ck: .7 })
  + stageCast("pip", 380, 1070, 300, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 640, 1074, 310, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("basil", 920, 1076, 320, t, { poses: [[0, "pointing"]], look: 3 }); }
const zoomPt = () => [PCEDGE58[0], PCEDGE58[1] - 160];
// 16: GROWS FAST: plant C big on a plain cream field, a short native shrub beside it; a red trace up its tall shoot
const PCB58 = { x: 1120, y: 960, k: 1.45 };
function shotFast(t, o = {}) { const a = MK("zfast") - .2, u = clamp((t - a) / 1.2), kk = PCB58.k;
  let s = plainBackdrop({ c0: "#FFFBEF", c1: "#F2DDB4" }) + `<rect y="960" width="1920" height="120" fill="#8A6A44"/><path d="M0 960 H1920" stroke="#5E4428" stroke-width="8"/>` + TF(560, 960, 1, nativeShrub58(t, 1, 1.05, {})) + TF(PCB58.x, PCB58.y, 1, plantC58(t, kk, {}));
  if (o.bare) return s;
  s += (u > 0 ? TF(PCB58.x, PCB58.y, kk, redTrace(PC58.shoot, u, 9, kk)) : "");
  return s + partTag(t, a + .4, 420, 330, "GROWS FAST", "", "#C2410C", PCB58.x - 30, PCB58.y - 380 * kk, { size: 54 }) + chip(t, MK("zfast") + .3, 560, 1020, "the plants around it", 40, "#fff", "#2F7A3A"); }
// 17: SUN · SHADE: two halves: plant C leafy in a sunny gap | plant C leafy under a tall tree
function shotSunShade(t) { const s0 = MK("zsun") - .1, h0 = MK("zshade") - .1;
  return `<rect width="960" height="1080" fill="#FFE9A8"/><circle cx="220" cy="210" r="110" fill="#FFD34D" stroke="#E8A510" stroke-width="10"/>` + [...Array(10)].map((_, i) => `<path d="M${n2(220 + 140 * Math.cos(i * .63))} ${n2(210 + 140 * Math.sin(i * .63))} L${n2(220 + 190 * Math.cos(i * .63))} ${n2(210 + 190 * Math.sin(i * .63))}" stroke="#E8A510" stroke-width="12" stroke-linecap="round"/>`).join("")
    + `<rect y="900" width="960" height="180" fill="#8CCB5E"/>` + TF(520, 920, 1, plantC58(t, 1.25, { ph: 1 }))
    + `<rect x="960" width="960" height="1080" fill="#3E6A52"/><rect x="960" y="900" width="960" height="180" fill="#4E7A3E"/><path d="M1840 1080 V420" stroke="#5E4428" stroke-width="70"/>` + [[1300, 120, 260], [1560, 90, 250], [1800, 160, 260], [1150, 230, 200]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1E4A2C"/>`).join("") + `<rect x="960" y="400" width="960" height="500" fill="#14301A" opacity=".2"/>`
    + TF(1360, 920, 1, plantC58(t, 1.25, { ph: 2 })) + `<path d="M960 0 V1080" stroke="#fff" stroke-width="10"/>`
    + chip(t, s0, 480, 1000, "in the SUN", 54, P.sun) + chip(t, h0, 1440, 1000, "in the SHADE", 54, "#fff", "#1E4A2C"); }
// 18: JUICY FRUITS · MANY TINY SEEDS: a bunch of small dark berries (left), one cut open big (right): a red trace round the many tiny seeds
const BCUT58 = { x: 1180, y: 620, r: 250 };
function shotBerries(t) { const s0 = MK("zseeds") - .1;
  return softGround("#F6EEFF", "#FFFFFF", 21) + TF(470, 200, 2.2, berryCluster58(t)) + TF(BCUT58.x, BCUT58.y, 1, berryCut58(BCUT58.r))
    + (t > s0 ? TF(BCUT58.x, BCUT58.y, 1, redTrace(BC58(BCUT58.r * .82), clamp((t - s0) / .8), 9, 1)) : "")
    + chip(t, MK("zjuicy") - .1, 470, 1000, "JUICY FRUITS", 54, "#fff", "#4A2A6E") + chip(t, s0 + .3, BCUT58.x, 960, "MANY TINY SEEDS", 54, P.sun); }
// 19 CU: Momo amazed (her surprised painting; no magnifier: no items), a berry soft behind
function shotMomoHund(t) { return softGround("#E9DDF7", "#FFFFFF", 31) + `<g filter="url(#stB6)">${TF(560, 520, 1.6, berryCut58(220))}</g>` + stageCast("momo", 1280, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "surprised"]] }) + say("z105", 620, 300, t, { maxW: 620 }); }
// 20: a bulbul eats a berry on plant C and flies off; later plant C seedlings pop up across the plot
const SEEDSPOT58 = [[700, 900], [980, 860], [1240, 930], [1480, 880], [1720, 940], [860, 1000], [1600, 1010]];
function shotBird(t) { const d0 = MK("zdrop") - .5, u = clamp((t - d0) / 1.4), tipX = 330 + 6 * 1.2, tipY = 960 - 420 * 1.2;
  return stageBG("plot58", [1000, 640], 1.1, [960, 540], { blur: 2 }) + `<rect y="820" width="1920" height="260" fill="url(#e58Soil)"/>`
    + TF(330, 960, 1, plantC58(t, 1.2, {})) + (t < d0 ? TF(tipX + 70, tipY + 40, 1.6, bulbul55(t, { eat: 1, berry: Math.sin(t * 5) > .2 })) : TF(lerp(tipX + 70, 2050, u), lerp(tipY + 40, 560, u) - 120 * Math.sin(u * Math.PI), 1.6, bulbul55(t, { fly: 1 })))
    + SEEDSPOT58.map(([x, y], i) => TF(x, y, 1, seedC58(spring(t, MK("zdrop") + .2 + i * .18, .35) * 1.1, t, i))).join("")
    + chip(t, MK("zbirds") - .1, 760, 150, "birds eat the juicy fruits", 46, "#fff", "#4A2A6E") + chip(t, MK("zdrop") + .3, 1160, 1030, "the seeds, dropped all over the land", 42, P.sun); }
// 21: the plot from above (a soft sky-blue ground round it): plant C seedlings scattered at random, growing; DISPERSED BY ANIMALS
function shotTop(t) { return `<rect width="1920" height="1080" fill="#8CCB5E"/>` + TF(860, 560, 1.05, plotTop58(t, { pop: LA("z107") - .2, ck: lerp(1, 1.5, clamp((t - MK("zevery")) / 1.5)) }))
  + chip(t, MK("zanim") - .1, 760, 1020, "DISPERSED BY ANIMALS", 54, "#fff", "#4A2A6E") + chip(t, MK("zevery") - .1, 760, 90, "plant C, everywhere", 46, P.sun); }
// 22 CU: Basil impressed, a little worried (three chips pop as he says them)
function shotBasilWow(t) { return softGround("#FFE9C2", "#FFFFFF", 41) + stageCast("basil", 1280, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "surprised"], [LB("z108") + .2, "worried"]] })
  + [["FAST", "zb1", "#C2410C"], ["TOUGH", "zb2", "#2F7A3A"], ["EVERYWHERE", "zb3", "#4A2A6E"]].map(([w, m, c], i) => chip(t, MK(m) - .05, 460, 520 + i * 130, w, 52, "#fff", c)).join("")
  + say("z108", 620, 250, t, { maxW: 620 }); }
const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the trio at the plot fence; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "plot"], scene: "zoom", label: "WIDE: the trio at the plot fence, plant C at the plot's edge; Heart: ZOOM IN!", render: (t) => zoomSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the new shrub */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["plant-c"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the new shrub",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, zoomSrc(t), shotFast(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 1000, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["plant-c-big"], scene: "zoom", label: "INSERT: plant C lit on a plain field beside a short native shrub: a red trace up its tall shoot; GROWS FAST", render: (t) => shotFast(t) + HUD(t) },
  { t0: gapCut("z102", "z103"), kind: "INS", subj: ["sun-shade"], scene: "zoom", label: "INSERT: plant C leafy in a sunny gap | under a tall tree: in the SUN · in the SHADE", render: (t) => shotSunShade(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["berries"], scene: "zoom", label: "INSERT: a bunch of small dark berries, one cut open: a red trace round the many tiny seeds; JUICY FRUITS · MANY TINY SEEDS", render: (t) => shotBerries(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: Hundreds? In one little berry? (amazed)", render: (t) => shotMomoHund(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["bulbul"], scene: "zoom", label: "INSERT: a bulbul eats a berry and flies off; plant C seedlings pop up across the plot", render: (t) => shotBird(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["plot-top"], scene: "zoom", label: "INSERT: the plot from above: plant C seedlings scattered at random, growing; DISPERSED BY ANIMALS", render: (t) => shotTop(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "CU", subj: ["basil"], scene: "zoom", label: "CLOSE-UP: Basil: Fast, tough, and everywhere. Wow. (impressed, a little worried)", render: (t) => shotBasilWow(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 25 WIDE: rain clouds over the plot; the trio at the fence look up; one big raindrop falls towards plant C
const RD58 = [1100, 330];
function shotRideWide(t) { return plotBG(t, [960, 600], 1.0, { c: 1, ck: .7 }) + `<rect width="1920" height="620" fill="#3E4E6E" opacity=".35"/>` + TF(820, 150, 1.1, rainCloud58(t)) + TF(1500, 120, .8, rainCloud58(t))
  + rainStreaks58(t, 26, 300, 1700, 200, 900, 700) + TF(RD58[0], RD58[1] + 10 * Math.sin(t * 2), 1, `<path d="M0 -60 Q44 0 38 22 A38 38 0 0 1 -38 22 Q-44 0 0 -60Z" fill="#9AD8F8" stroke="#2A86B8" stroke-width="6"/><path d="M-14 0 Q-16 18 -2 26" stroke="#fff" stroke-width="6" fill="none"/>`)
  + stageCast("pip", 300, 1070, 290, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 540, 1074, 300, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("basil", 790, 1076, 310, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => RD58;
// the drop round the riders (cx, cy, rx, ry), the riders inside it (o.who, o.poses), falling streaks behind
function dropRide(t, cx, cy, rx, ry, k, o = {}) { const who = o.who || ["pip", "momo", "basil"], n = who.length; let s = dropBack02(cx, cy, rx, ry);
  who.forEach((w, i) => { const dx = (i - (n - 1) / 2) * rx * (n === 1 ? 0 : 1.15 / n); s += stageCast(w, cx + dx, cy + ry * .78, 300 * k, t, { noreact: true, shadow: false, poses: (o.poses && o.poses[w]) || [[0, "sit"]], look: o.look || 0, flip: w === "basil" && n > 1, ...(o.opts || {}) }); });
  return s + dropFront02(cx, cy, rx, ry); }
const fallSky = (t, c0 = "#7FC6F4") => `<rect width="1920" height="1080" fill="${c0}"/><rect width="1920" height="1080" fill="url(#e58Rain)" opacity=".35"/>` + [...Array(30)].map((_, i) => { const x = h58(i, 91) * 1920, y = 1080 - ((h58(i, 92) * 1300 + t * 1400) % 1300); return `<path d="M${n2(x)} ${n2(y)} v90" stroke="#fff" stroke-width="5" opacity=".55" stroke-linecap="round"/>`; }).join("")
  + [...Array(8)].map((_, i) => { const x = h58(i, 93) * 1920, y = 1080 - ((h58(i, 94) * 1300 + t * 900) % 1300); return `<path d="M${n2(x)} ${n2(y - 34)} q26 34 22 50 a24 24 0 0 1 -44 0 q-4 -16 22 -50Z" fill="#CFEFFF" stroke="#5AA8D8" stroke-width="4" opacity=".8"/>`; }).join("");
// 26 MED: the trio tiny inside a raindrop, falling (WHOOSH!)
function shotFall(t, o = {}) { const bob = 6 * Math.sin(t * 7); return fallSky(t) + (o.bare ? "" : dropRide(t, 960, 560 + bob, 470, 380, 1.05, { look: 1, poses: { pip: [[0, "surprised"]], momo: [[0, "surprised"]], basil: [[0, "laughing"]] } }) + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .2, 330, 300, "WHOOSH!", { size: 76, d: 1.6, rot: -8 })); }
// 27 WIDE: falling past plant C's wide leaves; the small plants below in its shade; SUNLIGHT on the light its leaves catch
function shotLeaves(t) { const t0 = LA("r103") - .4, u = clamp((t - t0) / 5.5), cx = 960, cy = lerp(260, 560, u);
  return rideLeaves58(t, { scroll: 120 * u }) + `<path d="M0 0 L520 300 L360 380Z M300 0 L900 200 L760 300Z" fill="#FFF6B0" opacity=".45"/>` + dropRide(t, cx, cy, 150, 122, .34, { poses: { pip: [[0, "surprised"]], momo: [[0, "surprised"]], basil: [[0, "surprised"]] } })
    + chip(t, MK("rleaves") - .1, 420, 140, "SUNLIGHT on plant C's big leaves", 42, P.sun) + chip(t, MK("rshade") - .1, 960, 1010, "the small plants, in its SHADE", 42, "#fff", "#1E4A2C"); }
// 28 CU: Momo indignant inside the drop (a sky ground of her own, leaf shadows)
function shotMomoSun(t) { return `<rect width="1920" height="1080" fill="#4E8A6A"/>` + TF(1700, 200, 1, leafC58(600), 160) + TF(-80, 900, 1, leafC58(520), -20) + `<rect width="1920" height="1080" fill="#FFF6B0" opacity=".1"/>`
  + dropBack02(1280, 720, 470, 520) + stageCast("momo", 1280, 1250, 1000, t, { flip: true, look: -2, noreact: true, shadow: false, poses: [[0, "pointing"]] }) + dropFront02(1280, 720, 470, 520) + say("r104", 560, 320, t, { maxW: 600 }); }
// 29 WIDE: the drop soaks into the soil (SPLOOSH!): plant C's many roots crowd round the natives' roots; WATER · MINERAL SALTS go into them
function shotSoil(t) { const a = LA("r105") - .3, u = eio(clamp((t - a) / 1.6)), cx = 1040, cy = lerp(60, 520, u);
  return rideSoil58(t, { salts: MK("rwater") - .2 }) + dropRide(t, cx, cy, 130, 106, .3, { poses: { pip: [[0, "surprised"]], momo: [[0, "surprised"]], basil: [[0, "surprised"]] } })
    + sfxWord(t, a + .9, 760, 300, "SPLOOSH!", { size: 72, d: 1.4, rot: -6 }) + chip(t, MK("rroots") - .1, 1500, 1000, "plant C's MANY ROOTS", 44, "#fff", "#8A5A2B") + chip(t, MK("rwater") - .1, 430, 860, "WATER", 50, "#fff", "#1F6FB0") + chip(t, MK("rsalts") - .1, 430, 980, "MINERAL SALTS", 50, "#fff", "#5B3FD6"); }
// 30 TWO: Basil and Pip squeezed between two thick roots (SQUISH!)
function shotSqueeze(t) { const sq = clamp((t - LA("r106")) / 2.5);
  return `<rect width="1920" height="1080" fill="url(#e58Deep)"/>` + [...Array(30)].map((_, i) => `<ellipse cx="${n2(h58(i, 95) * 1920)}" cy="${n2(h58(i, 96) * 1080)}" rx="30" ry="20" fill="#6E4A2E" opacity=".5"/>`).join("") + rootPair58(t, sq)
    + dropRide(t, 960, 600, 380 - 60 * sq, 330, 1.0, { who: ["pip", "basil"], poses: { pip: [[0, "surprised"]], basil: [[0, "surprised"]] } })
    + sfxWord(t, MK("rcrowd") - .1, 1600, 760, "SQUISH!", { size: 80, d: 1.4, rot: 6 }) + say("r106", 960, 200, t, { maxW: 600 }); }
// 31 WIDE: the four chips WATER · SUNLIGHT · MINERAL SALTS · SPACE slide towards plant C; the natives shrink and fade (RESOURCES pops)
function shotFour(t) { const f = clamp((t - LA("r107") - .8) / 3.5);
  let s = softGround("#E8F4DA", "#FFFFFF", 51) + `<rect y="900" width="1920" height="180" fill="#8A6A44"/><path d="M0 900 H1920" stroke="#5E4428" stroke-width="8"/>`
    + [[260, 0], [480, 2], [700, 1]].map(([x, k], i) => TF(x, 900, 1, nativeShrub58(t, k, .9, { fade: f, ph: i }))).join("") + TF(1250, 900, 1, plantC58(t, 1.2, {}));
  [["water", "WATER", "r4a", "#1F6FB0"], ["light", "SUNLIGHT", "r4b", "#C98A10"], ["salts", "MINERAL SALTS", "r4c", "#5B3FD6"], ["space", "SPACE", "r4d", "#2B2147"]].forEach(([k, lab, m, col], i) => { const t0 = MK(m) - .15; if (t < t0) return;
    const v = eio(clamp((t - t0 - .4) / 1.4)), x = lerp(430, 1000 + (i % 2) * 520, v), y = lerp(250 + i * 190, 330 + Math.floor(i / 2) * 270, v);
    s += LAB(TF(x, y, spring(t, t0, .4) * .8, `<g filter="url(#dropS)"><circle r="80" fill="#fff" stroke="${col}" stroke-width="8"/></g>` + TF(0, 0, 1.2, needIcon55(k)) + tpill(0, 118, lab, 40, col, "#fff", { w: 700 }))); });
  return s; }
// 32 MED: the trio wave goodbye from the roots, in their drop (COMPETITION pops)
function rideBye(t, o = {}) { const w0 = LA("r108") + .1;
  return `<g filter="url(#stB6)">${rideSoil58(t, {})}</g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".1"/>`
    + (o.bare ? "" : dropRide(t, 960, 560, 560, 400, 1.05, { look: 0, poses: { pip: [[0, "sit"], ...waveOnce(LB("r108") + .1)], momo: [[0, "sit"], ...waveOnce(w0)], basil: [[0, "sit"], ...waveOnce(w0 + .3)] } })); }
// back to size: the trio at the plot fence, the sun out again
function shotBack(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return plotBG(t, [960, 600], 1.0, { c: 1, ck: .7 }) + stageCast("pip", 420, 1070, 300, t, { poses: [[0, "sit"]], look: 3, jump: [[a + .1, 16]] }) + stageCast("momo", 700, 1074, 310, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 980, 1076, 320, t, { poses: [[0, "sit"]], look: 3 }); }
const SH_RIDE = () => [
  /* 25 WIDE (the ride opens on its wide): rain clouds over the plot; Heart: shrink down and ride a raindrop! */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["plot-rain", "pip", "momo", "basil"], scene: "ride", label: "WIDE: rain clouds over the plot; the trio at the fence; a big raindrop falling", away: 1, render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Sparkle Warp SHRINK in (the transition kit, ../transitions.js): the trio onto the raindrop */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotFall(t, { bare: 1 }), at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio onto a falling raindrop` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "drop"], scene: "ride", label: "MEDIUM: the trio tiny inside a raindrop, falling (WHOOSH!)", away: 1, render: (t) => shotFall(t) + say("r102", 1300, 200, t, { maxW: 520 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["leaves", "drop"], scene: "ride", label: "WIDE: falling past plant C's wide leaves; the small plants below in its shade; SUNLIGHT", away: 1, render: (t) => shotLeaves(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "CU", subj: ["momo"], scene: "ride", label: "CLOSE-UP: Momo: Hey! The little plants need sunlight too! (indignant, in the raindrop)", away: 1, render: (t) => shotMomoSun(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["soil-roots", "drop"], scene: "ride", label: "WIDE: the drop soaks into the soil (SPLOOSH!): plant C's many roots crowd round; WATER · MINERAL SALTS", away: 1, render: (t) => shotSoil(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "TWO", subj: ["basil", "pip", "roots"], scene: "ride", label: "TWO-SHOT: Basil and Pip squeezed between two roots (SQUISH!)", away: 1, render: (t) => shotSqueeze(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "WIDE", subj: ["four-chips"], scene: "ride", label: "WIDE: the four chips WATER · SUNLIGHT · MINERAL SALTS · SPACE slide towards plant C; the natives shrink and fade (RESOURCES)", render: (t) => shotFour(t) + HUD(t) },
  { t0: kwCut("r107", "r108", "kwres"), kind: "MED", subj: ["pip", "momo", "basil", "bye"], scene: "ride", label: "MEDIUM: the trio wave goodbye from the roots (COMPETITION)", render: (t) => rideBye(t) + say("r108", 960, 170, t, { maxW: 560 }) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size at the plot */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => rideBye(t, { bare: 1 }), dst: shotBack, from: [960, 700], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size at the plot` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "plot-back"], scene: "ride", label: "WIDE: back to size: the trio at the plot fence", render: (t) => shotBack(t) + HUD(t) },
];
