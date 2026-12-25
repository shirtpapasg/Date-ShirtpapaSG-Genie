// s2.js: P5 EP18 Explained: ZOOM IN! (the kitchen: a leaf dropped into a beaker of warm water (PLINK!); the beaker close, tiny bubbles on the
// leaf (mostly its underside); the dive onto the leaf (MOVE 1); the leaf surface: TINY OPENINGS (red-traced; pops); one tiny opening close in a
// round panel: an OXYGEN arrow in, a CARBON DIOXIDE arrow out (arrows and words: a gas is never drawn as if seen; CARBON DIOXIDE pops); Momo:
// like tiny doors?; the goldfish side view, the gill cover lifted in a cut-away: GILL COVER, GILLS (pops)) and THE RIDE THROUGH A FISH (the
// Flow Rush shrink at the open mouth of a goldfish in a tank on the counter; in through the mouth (GLUG!; Basil: politely); over the red
// feathery gills (SWOOSH!); one gill close: DISSOLVED OXYGEN from the water into the gill (a green arrow; pops), CARBON DIOXIDE out into the
// water (a purple arrow); Pip and Momo: the oxygen was hiding in the water!; out under the gill cover (WHOOSH!); in the tank outside the fish
// (Momo: bubbly! time to go!, then they wave); the Flow Rush POP! back to the kitchen). Camera moves: the two.
const TRS = "flow";   // the SHRINK / POP! transition style (../transitions.js): Flow Rush, the theme map's style for plant and human systems (P5 EP15-21)
const TRT = "water";  // its tint: the pale blue "water" tint (a fish's water)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const roundPanel = (x, y, r, inner, bgc, id) => `<g filter="url(#drop)"><circle cx="${x}" cy="${y}" r="${r}" fill="${bgc}"/></g><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="9"/>`
  + `<rect data-obst="pic" x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="none" stroke="none"/>`;   // v2 (as EP16): a speech bubble keeps off the picture
const ovalTrace = (x, y, rx, ry) => `M${x - rx} ${y} A${rx} ${ry} 0 1 0 ${x + rx} ${y} A${rx} ${ry} 0 1 0 ${x - rx} ${y}Z`;

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 WIDE: the kitchen counter: a beaker of warm water; a leaf drops in (PLINK!); the trio round it (kept out of the shelf corner)
const BKW18 = { x: 1000, y: GY + 10, k: 1.0 };
const leafDrop = (t) => t < MK("zdrop") - .65 ? -1 : clamp((t - MK("zdrop") + .65) / .7);   /* the leaf appears just above the rim and drops in (PLINK!) */
function shotBeakerWide(t) { return bg("kitchen518") + TF(BKW18.x, BKW18.y, BKW18.k, beaker518(t, { drop: leafDrop(t), bub: 0 }))
    + stageCast("pip", 330, GY, 330, t, { poses: [[0, "sit"], [MK("zdrop") - .8, "pointing"], [MK("zdrop") + .6, "cheer"], [MK("zwarm") + 1.2, "thinking"]], look: 3, jump: [[MK("zdrop") + .5, 10]] }) + stageCast("momo", 620, GY + 5, 350, t, { poses: [[0, "thinking"], [MK("zdrop") + .3, "surprised"]], look: 3 })
    + stageCast("basil", 1480, GY + 10, 380, t, { flip: true, poses: [[0, "arms_crossed"], [MK("zdrop") + .4, "thinking"]], look: -3 })
    + sfxWord(t, MK("zdrop") + .3, 1320, 420, "PLINK!", { size: 60, d: 1.1, rot: 8 }) + chip(t, MK("zwarm") - .1, 1000, 470, "WARM WATER", 44, "#fff", "#C2410C"); }
// 16 INSERT: the beaker close on a pale sun ground: tiny bubbles appear on the leaf (mostly its underside): TINY BUBBLES, WHERE FROM?
const BC = { x: 760, y: 1050, k: 2.0 };
const zoomPt = () => [BC.x - 10 * BC.k, BC.y - 150 * BC.k];
function shotBeakerClose(t, o = {}) { const b = o.bare ? 1 : clamp((t - MK("zbub") + .3) / 1.0);
  const s = plainBackdrop({ c0: "#FFF8E2", c1: "#F6DFA8" }) + TF(BC.x, BC.y, BC.k, beaker518(t, { drop: 1, bub: b }));
  if (o.bare) return s;
  return s + chip(t, MK("zbub") - .1, 1400, 300, "TINY BUBBLES", 52, "#fff", "#2F5F88") + chip(t, MK("zwhere") - .1, 1400, 430, "WHERE FROM?", 52, P.sun)
    + leadA(t, MK("zbub") - .1, 1210, 320, BC.x + 60, BC.y - 150 * BC.k + 60)
    + host("momo", 1640, 1075, 400, t, "z102", "surprised", "cheer", { flip: true }); }
// 17 INSERT: the leaf surface magnified: the cells, the TINY OPENINGS (three red-traced; TINY OPENINGS pops), IN AND OUT
function shotLeaf(t, o = {}) { const s = leafSurf518(t, { bubble: o.bare ? 0 : clamp((t - MK("move") - .8) / 1.2) }); if (o.bare) return s;
  return s + [OPEN518[1], OPEN518[3], OPEN518[4]].map(([x, y], i) => LAB(redTrace(ovalTrace(x, y, 80, 64), clamp((t - MK("kwto") + .1 - i * .25) / .7), 9))).join("")
    + chip(t, MK("zgases") - .1, 1000, 500, "GASES MOVE", 46, "#fff", "#2E6A2A") + chip(t, MK("zin") - .1, 1000, 610, "IN AND OUT", 46, P.sun)
    + (o.host ? host("basil", 250, 1075, 400, t, "z103b", "thinking", "arms_crossed") : ""); }
// v2: Pip's close-up (the leaf surface with its bubble in a round panel): lots of them, all the same, the bubbles come out of them
const leafPic = (t, px, py, r) => TF(px - 960 * .62, py - 540 * .62, .62, leafSurf518(t, { bubble: .5 + .5 * Math.sin(t * 2) }));
function shotPipLeaf(t) { return cuWith(t, "pip", "z103c", { g0: "#1E4A3A", g1: "#2E6A54", seed: 171, pic: leafPic, pbg: "#6FBF4A", pre: "thinking", post: "pointing" }); }
// 18 INSERT: one tiny opening close in a round panel (a deep navy ground: never the look of 17): an OXYGEN arrow in, a CARBON DIOXIDE arrow out
const OPK = .72;
function shotOpening(t, o = {}) { const ox = clamp((t - LB("z104") - .1) / .6), co = clamp((t - LB("z104") - .7) / .6);   /* the arrows grow as the shot opens */
  return softGround("#1E2A5A", "#2E3E7E", 181) + roundPanel(680, 540, 410, TF(680 - 960 * .68, 540 - 560 * .68, .68, opening518(t, { ox, co })), "#4E9A32", "op518")
    + chip(t, MK("zoxy") - .1, 1490, 260, "OXYGEN IN", 50, "#fff", OXC518) + chip(t, MK("kwco2") - .1, 1490, 380, "CARBON DIOXIDE OUT", 42, "#fff", COC518)
    + chip(t, MK("zthrough") - .1, 1490, 500, "THROUGH A TINY OPENING", 36, P.sun)
    + host("basil", 1500, 1075, 380, t, "z104b", "arms_crossed", "thinking", { flip: true }); }
// v2: Pip's close-up (the opening in a round panel): the green arrow goes in, it says oxygen
const openPic = (t, px, py, r) => TF(px - 960 * .5, py - 560 * .5, .5, opening518(t, { ox: 1, co: 1 }));
function shotPipOpen(t) { return cuWith(t, "pip", "z104c", { g0: "#1E2A5A", g1: "#2E3E7E", seed: 183, pic: openPic, pbg: "#4E9A32", pre: "thinking", post: "pointing",
  over: (t, px, py, r) => chipS(t, MK("zoxy") - .1, px, py - r - 50, "OXYGEN IN", 46, "#fff", OXC518) }); }
// v2: Basil's guess about the fish (the goldfish in a round panel)
function shotBasilGulp(t) { return cuWith(t, "basil", "z106b", { g0: "#1E4A5A", g1: "#2E6A7E", seed: 201, pic: (t, px, py, r) => `<rect x="${px - r}" y="${py - r}" width="${2 * r}" height="${2 * r}" fill="#BFE6E0"/>` + TF(px, py, .9, goldfish518(t, {})), pbg: "#BFE6E0", pre: "thinking", post: "arms_crossed" }); }
// v2: the gill cover close (the head of the goldfish, nearer than shot 20): the cover lifts; Momo (host) sees the red, feathery gills
function shotGillClose(t) { const cut = clamp((t - MK("zcover") + .3) / .8), k = 2.7, x = 700, y = 560;
  return plainBackdrop({ c0: "#E2F4FF", c1: "#B5DDF0" }) + TF(x, y, k, goldfish518(t, { cut }))
    + chip(t, MK("zcover") - .1, 1480, 470, "GILL COVER", 46, P.sun) + leadA(t, MK("zcover") - .1, 1300, 480, x + 95 * k, y - 50 * k)
    + host("momo", 1640, 1075, 360, t, "z106d", "thinking", "surprised", { flip: true }); }
// 19 CLOSE-UP: Momo (delighted: tiny doors?), the leaf surface in a round panel beside her (a plum ground)
function shotMomoDoors(t, id = "z103d", op = false) { const ox = 1, co = 1;
  return softGround("#5A2A5A", "#7A4A7E", op ? 192 : 191) + roundPanel(1380, 560, 290, op ? TF(1380 - 960 * .46, 560 - 560 * .46, .46, opening518(t, { ox, co })) : TF(1380 - 960 * .55, 560 - 540 * .55, .55, leafSurf518(t, { bubble: .5 + .5 * Math.sin(t * 2) })), op ? "#4E9A32" : "#6FBF4A", op ? "mo518" : "md518")
    + (op ? chipS(t, MK("zthrough") - .1, 1380, 930, "OXYGEN IN · CARBON DIOXIDE OUT", 36, P.sun) : chip(t, MK("zgases") - .1, 1380, 940, "GASES GO IN AND OUT", 40, "#fff", "#2E6A2A"))
    + stageCast("momo", 600, 1420, 1170, t, { look: 2, poses: act(id, "surprised", "cheer") }) + say(id, 1100, 180, t, { maxW: 600 }); }
// 20 INSERT: the goldfish side view on a pale aqua ground; the gill cover lifted in a cut-away: GILL COVER, GILLS (pops)
const GF = { x: 840, y: 600, k: 2.0 };
function shotFishCut(t) { const cut = clamp((t - MK("zcover") + .3) / .8);
  return plainBackdrop({ c0: "#EAF8F6", c1: "#BFE6E0" }) + TF(GF.x, GF.y, GF.k, goldfish518(t, { cut }))
    + chip(t, MK("zfish") - .1, 840, 170, "A GOLDFISH", 48, "#fff", "#E8650F")
    + chip(t, MK("zcover") - .1, 1500, 360 + 120, "GILL COVER", 46, P.sun) + leadA(t, MK("zcover") - .1, 1330, 490, GF.x + 95 * GF.k, GF.y - 50 * GF.k)
    + leadA(t, MK("kwgills") - .1, 1330, 860, GF.x + 44 * GF.k, GF.y + 20 * GF.k); }
const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the kitchen counter: Pip drops a leaf into a beaker of warm water (PLINK!) */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "beaker"], scene: "zoom", label: "WIDE: the kitchen counter: Pip drops a leaf into a beaker of warm water (PLINK!); the trio round it; Heart: Pip, drop a leaf into warm water. Watch closely.", render: (t) => shotBeakerWide(t) + HUD(t) },
  /* 16 INSERT: the beaker close: tiny bubbles on the leaf; Momo sees them (host) */
  { t0: gapCut("z101", "z102"), kind: "INS", subj: ["beaker-bubbles", "momo"], scene: "zoom", away: 1, label: "INSERT: the beaker close: tiny bubbles appear on the leaf, mostly underneath; Momo (host): Tiny bubbles on the leaf! Mostly underneath.; Heart: Where do the bubbles come from? ZOOM IN!", render: (t) => shotBeakerClose(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the leaf */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["leaf"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the leaf",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, shotBeakerClose(t, { bare: 1 }), shotLeaf(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["leaf-surface", "basil"], scene: "zoom", label: "INSERT: the leaf surface magnified, a bubble at one opening; Heart: What do you see?; Basil (host) guesses: little holes, the leaf is broken", away: 1, render: (t) => shotLeaf(t, { host: 1 }) + HUD(t) },
  { t0: gapCut("z103b", "z103c"), kind: "CU", subj: ["pip", "leaf-surface"], scene: "zoom", label: "CLOSE-UP: Pip tests the guess: lots of them, all the same, the bubbles come out of them (the leaf surface in a round panel)", render: (t) => shotPipLeaf(t) + HUD(t) },
  { t0: gapCut("z103c", "z103d"), kind: "CU", subj: ["momo", "leaf-surface"], scene: "zoom", label: "CLOSE-UP: Momo: not broken: gases go in and out through those tiny openings (GASES GO IN AND OUT)", render: (t) => shotMomoDoors(t, "z103d") + HUD(t) },
  { t0: gapCut("z103d", "z103e"), kind: "INS", subj: ["leaf-openings"], scene: "zoom", label: "INSERT: the leaf surface: three openings red-traced; Heart names them: TINY OPENINGS (pops)", away: 1, render: (t) => shotLeaf(t) + HUD(t) },
  { t0: gapCut("z104", "z104b"), kind: "INS", subj: ["one-opening", "basil"], scene: "zoom", label: "INSERT: one tiny opening in a round panel, the two arrows; Heart: watch the arrows; Basil (host) guesses only carbon dioxide goes in", away: 1, render: (t) => shotOpening(t) + HUD(t) },
  { t0: gapCut("z104b", "z104c"), kind: "CU", subj: ["pip", "one-opening"], scene: "zoom", label: "CLOSE-UP: Pip tests Basil's guess: the green arrow goes in, and it says oxygen (OXYGEN IN)", render: (t) => shotPipOpen(t) + HUD(t) },
  { t0: gapCut("z104c", "z104d"), kind: "CU", subj: ["momo", "one-opening"], scene: "zoom", label: "CLOSE-UP: Momo: carbon dioxide comes out; a plant takes in oxygen and gives out carbon dioxide through its tiny openings (CARBON DIOXIDE pops)", render: (t) => shotMomoDoors(t, "z104d", true) + HUD(t) },
  { t0: kwCut("z104d", "z106", "kwco2"), kind: "INS", subj: ["goldfish"], scene: "zoom", label: "INSERT: a goldfish side view (A GOLDFISH); Heart: a fish has no lungs, so how does it take in oxygen underwater?", away: 1, render: (t) => shotFishCut(t) + HUD(t) },
  { t0: gapCut("z106", "z106b"), kind: "CU", subj: ["basil", "goldfish"], scene: "zoom", label: "CLOSE-UP: Basil guesses: it swims up and gulps air at the top (the goldfish in a round panel)", render: (t) => shotBasilGulp(t) + HUD(t) },
  { t0: gapCut("z106b", "z106c"), kind: "INS", subj: ["goldfish-gills", "momo"], scene: "zoom", label: "INSERT: the goldfish's head close: the gill cover lifts (GILL COVER); Momo (host): red, feathery things underneath; Heart names GILLS (pops)", away: 1, render: (t) => shotGillClose(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 21 WIDE: the kitchen: a goldfish tank on the counter, one big goldfish in it, its mouth open; the trio at the left
const TNK18 = { x: 1270, y: GY + 10, w: 760, h: 500 }, BIGF = { x: 1210, y: GY + 10 - 260, k: .56 };
const tankWithFish = (t, o = {}) => TF(TNK18.x, TNK18.y, 1, tank518(t, TNK18.w, TNK18.h, { n: 0 })) + TF(BIGF.x, BIGF.y, BIGF.k, goldfish518(t, { open: .7 }));
function shotRideWide(t) { return bg("kitchen518") + tankWithFish(t)
  /* drawn nearest the shrink point first (Basil, Momo, Pip): the kit sends them in that order, so no one flies over a face still standing */
    + stageCast("basil", 720, GY + 10, 350, t, { flip: true, poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 450, GY + 5, 330, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 190, GY, 310, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => [BIGF.x + 168 * BIGF.k, BIGF.y];
// 22 MED: in through the open mouth (GLUG!): the trio sliding in; Basil says it
function shotMouth(t, o = {}) { if (o.bare) return rideMouth518(t); const bob = 8 * Math.sin(t * 9);
  return rideMouth518(t) + stageCast("pip", 660, 820 + bob, 280, t, { noreact: true, shadow: false, poses: [[0, "surprised"]] })
    + stageCast("momo", 960, 820 - bob, 290, t, { noreact: true, shadow: false, poses: [[0, "cheer"]] })
    + stageCast("basil", 1260, 820 + bob, 310, t, { shadow: false, flip: true, poses: [[0, "thinking"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "arms_crossed"]] })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .1, 520, 330, "GLUG!", { size: 76, d: 1.2, rot: -8 }) + say("r102", 960, 230, t, { maxW: 560 })
    + chip(t, MK("rmouth") - .1, 960, 930, "IN THROUGH THE MOUTH", 42, "#fff", "#2F5F88"); }
// 23 WIDE: over the red feathery gills (SWOOSH!): the trio riding the water over the arches: RED AND FEATHERY
function shotGills(t) { const bob = 10 * Math.sin(t * 8);
  return rideGills518(t) + ["pip", "momo", "basil"].map((w, i) => stageCast(w, 700 + i * 260, 560 + bob * (i % 2 ? 1 : -1), i === 1 ? 260 : 230, t, { noreact: i !== 1, shadow: false, flip: w === "basil", poses: i === 1 ? act("r103b", "surprised", "cheer") : [[0, "surprised"], [LB("r103") + .4 + i * .3, "pointing"]] })).join("")
    + sfxWord(t, LA("r103") + .1, 960, 810, "SWOOSH!", { size: 72, d: 1.3, rot: -8 }) + chip(t, MK("rflows") - .1, 960, 160, "THE WATER FLOWS OVER THE GILLS", 40, "#fff", "#2F5F88")
    + chip(t, MK("rgills") - .1, 960, 760, "RED AND FEATHERY", 48, "#fff", "#B5162E"); }
// 24 INSERT: one gill close (a deep water ground): DISSOLVED OXYGEN from the water into the gill (a green arrow; pops), CARBON DIOXIDE out of
// the gill into the water (a purple arrow): arrows and words only
function shotSwap(t, o = {}) { const ox = clamp((t - MK("rgreen") + .2) / .6), co = clamp((t - MK("rpurple") + .2) / .6);
  return rideSwap518(t, { ox, co }) + chip(t, MK("rgreen") - .1, 300, 330, "OXYGEN", 48, "#fff", OXC518) + chip(t, MK("rwater") - .1, 300, 450, "FROM THE WATER", 38, P.sun)
    + chip(t, MK("rco2") - .1, 1590, 470, "CARBON DIOXIDE", 44, "#fff", COC518) + chip(t, MK("rinto") - .1, 1590, 590, "INTO THE WATER", 38, P.sun)
    + (o.a ? host("basil", 260, 1075, 340, t, "r104b", "surprised", "thinking", { shadow: false }) : ""); }
// v2: Momo's close-up (the gill in a round panel): carbon dioxide passes out of the gills, into the water
function shotMomoOut(t) { return cuWith(t, "momo", "r105d", { side: "R", g0: "#2A3A6A", g1: "#3E4E8E", seed: 241, pic: (t, px, py, r) => TF(px - 960 * .5, py - 540 * .5, .5, rideSwap518(t, { ox: 1, co: 1 })), pbg: "#2F6F9A", pre: "thinking", post: "cheer",
  over: (t, px, py, r) => chipS(t, MK("rco2") - .1, px, py + r + 50, "CARBON DIOXIDE", 44, "#fff", COC518) + chipS(t, MK("rinto") - .1, px, py + r + 150, "INTO THE WATER", 38, P.sun) }); }
// v2: Basil drops his guess (the gill in a round panel beside him)
function shotBasilNoted(t) { return cuWith(t, "basil", "r105e", { g0: "#1E3A5A", g1: "#2E5A7E", seed: 251, pic: (t, px, py, r) => TF(px - 960 * .5, py - 540 * .5, .5, rideSwap518(t, { ox: 1, co: 1 })), pbg: "#2F6F9A", pre: "thinking", post: "arms_crossed" }); }
// 25 TWO: Pip (amazed: the oxygen was hiding in the water!) and Momo, on a blue water ground with streaks (not the gill)
function shotHide(t) { return `<rect width="1920" height="1080" fill="#1E5A8A"/>` + streaks518(t, 80, 1000, 1, 24, "#BFE6FF", 300)
    + stageCast("pip", 620, 1400, 1080, t, { look: 2, poses: [[0, "surprised"], [LA("r105") - .15, "sit"], [LB("r105") + .1, "cheer"]] })
    + stageCast("momo", 1460, 1180, 640, t, { flip: true, look: -2, poses: [[0, "surprised"]], jump: [[LB("r105") + .1, 14]] }) + say("r105", 1150, 200, t, { maxW: 600 }); }
// 26 WIDE: out under the gill cover (WHOOSH!): the trio shooting out into the bright tank water
function shotCover(t) { const u = clamp((t - LA("r106")) / 2.4);
  return rideCover518(t) + ["pip", "momo", "basil"].map((w, i) => stageCast(w, lerp(760, 1260, u) + i * 150, lerp(880, 940, u) - (i % 2) * 30, 200, t, { noreact: true, shadow: false, flip: false, poses: [[0, i === 1 ? "cheer" : "surprised"]] })).join("")
    + sfxWord(t, LA("r106") + .1, 540, 780, "WHOOSH!", { size: 76, d: 1.3, rot: -8 }) + chip(t, MK("rcover") - .1, 700, 200, "OUT UNDER THE GILL COVER", 44, "#fff", "#C2530A"); }
// 27 MED: in the tank outside the fish: the trio on the gravel; Momo: bubbly! time to go! (then they wave)
function shotTankIn(t, o = {}) { if (o.bare) return rideTank518(t); const w0 = LB("r107") + .1;
  return rideTank518(t) + stageCast("pip", 820, 960, 330, t, { look: -2, poses: [[0, "sit"], ...waveOnce(w0 - .3)] })
    + stageCast("momo", 1150, 960, 340, t, { flip: true, look: -2, poses: [[0, "cheer"], [LA("r107") - .15, "sit"], [LB("r107") + .1, "waving"], [LB("r107") + 1.5, "sit"]] })
    + stageCast("basil", 1460, 962, 360, t, { flip: true, look: -2, poses: [[0, "sit"], ...waveOnce(w0)] }) + say("r107", 1150, 300, t, { maxW: 520 }); }
// back to size: the trio at the kitchen counter by the tank
function shotBack(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return bg("kitchen518") + tankWithFish(t) + stageCast("pip", 190, GY, 310, t, { poses: [[0, "cheer"]], look: 3, jump: [[a + .1, 12]], achieved: true })
    + stageCast("momo", 450, GY + 5, 330, t, { poses: [[0, "cheer"]], look: 3 }) + stageCast("basil", 720, GY + 10, 350, t, { flip: true, poses: [[0, "surprised"]], look: -3 }); }
const SH_RIDE = () => [
  /* 21 WIDE (the ride opens on its wide): a goldfish tank on the kitchen counter; the trio */
  { t0: LA("r101") - .1, kind: "WIDE", subj: ["fish-tank", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the kitchen: a goldfish tank on the counter, one big goldfish in it, its mouth open; the trio; Heart: Shrink down, everyone, and ride the water through a fish!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Flow Rush SHRINK in (the transition kit, ../transitions.js): the trio into the fish's open mouth */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotMouth(t, { bare: 1 }), at: ridePt(), tint: TRT, scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into the goldfish's open mouth` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "mouth"], scene: "ride", label: "MEDIUM: in through the open mouth (GLUG!): the trio sliding in; Basil: In through the mouth. Politely.", away: 1, render: (t) => shotMouth(t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["gills-ride"], scene: "ride", label: "WIDE: over the red feathery gills (SWOOSH!): the trio riding the water over the gill arches: THE WATER FLOWS OVER THE GILLS, RED AND FEATHERY", away: 1, render: (t) => shotGills(t) + HUD(t) },
  { t0: gapCut("r103b", "r104"), kind: "INS", subj: ["gill-swap", "basil"], scene: "ride", label: "INSERT: one gill close: Heart points at the green arrow (OXYGEN, FROM THE WATER); Basil (host): in the water, but there is no air in here", away: 1, render: (t) => shotSwap(t, { a: 1 }) + HUD(t) },
  { t0: gapCut("r104b", "r105"), kind: "TWO", subj: ["pip", "momo"], scene: "ride", label: "TWO-SHOT: Pip works it out: the oxygen was hiding in the water! The gills take it in! (Momo beside him; a blue water ground)", away: 1, render: (t) => shotHide(t) + HUD(t) },
  { t0: gapCut("r105", "r105b"), kind: "INS", subj: ["gill-swap-2", "momo"], scene: "ride", label: "INSERT: the gill again: Heart names DISSOLVED OXYGEN (pops), then points at the purple arrow", away: 1, render: (t) => shotSwap(t) + HUD(t) },
  { t0: gapCut("r105c", "r105d"), kind: "CU", subj: ["momo", "gill"], scene: "ride", label: "CLOSE-UP: Momo: carbon dioxide passes out of the gills, into the water (CARBON DIOXIDE, INTO THE WATER)", render: (t) => shotMomoOut(t) + HUD(t) },
  { t0: gapCut("r105d", "r105e"), kind: "CU", subj: ["basil", "gill"], scene: "ride", label: "CLOSE-UP: Basil drops his guess: a fish never gulps air at the top. Noted.", render: (t) => shotBasilNoted(t) + HUD(t) },
  { t0: gapCut("r105e", "r106"), kind: "WIDE", subj: ["gill-cover-out"], scene: "ride", label: "WIDE: out under the gill cover (WHOOSH!): the trio shooting out into the bright tank water", away: 1, render: (t) => shotCover(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "tank-inside"], scene: "ride", label: "MEDIUM: in the tank outside the fish: the trio on the gravel; Momo: Bubbly! Time to go! (then they wave)", away: 1, render: (t) => shotTankIn(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size in the kitchen */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotTankIn(t, { bare: 1 }), dst: shotBack, from: [1150, 700], tint: TRT, scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size in the kitchen` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "kitchen-back"], scene: "ride", label: "WIDE: back to size: the trio at the kitchen counter by the goldfish tank", render: (t) => shotBack(t) + HUD(t) },
];
