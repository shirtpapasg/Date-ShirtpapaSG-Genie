// s2.js: P6 EP4 Explained: ZOOM IN! (the trio by the potted plant on the classroom windowsill: ZOOM IN! (the dive into one sunlit leaf, MOVE
// 1); sugar chips forming in the leaf (SUGAR pops), then joining into starch grains: SUGAR -> STARCH; card 1 (Pip); a potato and a sweet potato
// cut open, red-traced: STEM, ROOT; Pip's close-up (the sweet potatoes at the wet market?); the wet-market stall heaped with sweet potatoes: A
// ROOT, FULL OF STARCH; Basil's close-up (a potato is a stem: surprised, then a nod); the dropper bottle of iodine solution on a lab tray, a
// brown drop: BROWN; a drop on a slice of sweet potato turns blue-black (DRIP!): BLUE-BLACK; card 2 (Pip)) and THE RIDE INTO THE HALF-COVERED
// LEAF (the plant on the sill in the light, the black paper on its leaf; the Flow Rush shrink into the leaf at the paper's edge (MOVE 2, tint
// water: the README's P6 Ch 1 style); the trio tiny at the edge of the paper's shadow (WHOOSH!; Momo: bright here, dark over there!); the
// uncovered part busy (light, sugar chips, starch grains piling up); the covered part dim and quiet, empty of grains; Basil and Pip at the line
// between light and shadow (Basil: no light, no food); the trio wave (Pip: phew! time to go!); the Flow Rush POP! back to the classroom).
// Camera moves: the two.
const TRS = "flow";   // the SHRINK / POP! transition style (../transitions.js): Flow Rush, the README's style for P6 Ch 1 (a FLAG: TRANSITIONS.md has no P6 theme yet)
const TRT = "water";  // its tint: "water" (the README: the leaf and the water and sugar it moves)

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 16 WIDE: the classroom (closer than the cold open's wide): Pip on the sill by the plant, Momo and Basil on the floor before the window; ZOOM IN!
const ZC = [1190, 760], ZZ = 1.35, ZS = [960, 600];
const ZLEAF = [POT604[0] + 70, POT604[1] - 410];   // the upper sunlit leaf the dive goes into (world)
const leafScr = () => W2S(ZC, ZZ, ZS, ...ZLEAF);
function shotSillWide(t, o = {}) { const P0 = (w) => W2S(ZC, ZZ, ZS, ...w), s = cls(ZC, ZZ, ZS) + winSun(ZC, ZZ, ZS, t) + cProps(ZC, ZZ, ZS, t, { band: 1, sun: .5 });
  if (o.bare) return s;
  return s + stageCast("pip", ...P0(PIPS604), PIPH * ZZ, t, { poses: [[0, "pointing"]], look: 3 })
    + stageCast("basil", ...P0([685, 1012]), 380 * ZZ, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", ...P0([900, 1016]), 370 * ZZ, t, { poses: [[0, "surprised"]], look: 3 }); }
// 17 INSERT: a pale green ground: one sunlit leaf big; sugar chips form in it (SUGAR pops), then join into starch grains: SUGAR -> STARCH
const SGP = [[520, 360], [760, 300], [1000, 380], [640, 520], [900, 560]], STP = [[620, 800], [900, 820], [1180, 800]];
function shotSugar(t, o = {}) { const sg = o.bare ? 0 : clamp((t - MK("kwsugar") + .2) / 1.0), j = o.bare ? 0 : clamp((t - MK("zstarch") + .4) / 1.0);
  let s = softGround("#EAF8DC", "#FFFFFF", 171) + sunTex604(1650, 170, 105, t, { halo: .6 }) /* fix pass: the Sun turns and glows (was a still disc) */ + TF(900, 560, 1.05, `<g transform="rotate(${n2(1.6 * Math.sin(t * .9))}) scale(${n2(1 + .012 * Math.sin(t * 1.3))})">${leaf604(t, { L: 1300, glow: .7 + .12 * Math.sin(t * 2), rays: .6 })}</g>`);   /* fix pass: the leaf sways in the light */
  if (o.bare) return s;
  SGP.forEach(([x, y], i) => { const k = clamp(sg * 3 - i * .4), g = STP[i % 3], m = eio(clamp(j * 1.4 - i * .1)); if (k > .02 && m < .98) s += OP(1 - m, TF(lerp(x, g[0], m), lerp(y, g[1], m) + 6 * Math.sin(t * 2 + i), spring(k, 0, .5) * .8 * (1 - .5 * m), sugar604(1))); });
  STP.forEach(([x, y], i) => { const k = clamp(j * 2 - .5 - i * .25); if (k > .02) s += TF(x, y, spring(k, 0, .5) * .85, starch604(1)); });
  return s + chipA(t, MK("zstarch") + .3, 1540, 980, "SUGAR → STARCH", 46, P.sun); }
// 20 INSERT: a warm cream ground: a potato (a storage stem) and a sweet potato (a storage root), cut open, red-traced: STEM, ROOT
function shotTubers(t) { const a = clamp((t - MK("zstems") + .05) / .6), b = clamp((t - MK("zroots") + .05) / .6);
  return softGround("#FFF3E0", "#FFFFFF", 201) + TF(560, 560, 1.25, tuber604("potato") + LAB(redTrace(TUBERD604("potato"), a, 8 / 1.25)))
    + TF(1360, 560, 1.15, tuber604("sweet") + LAB(redTrace(TUBERD604("sweet"), b, 8 / 1.15)))
    + chipA(t, MK("zstems") + .1, 560, 860, "POTATO: A STEM", 46, "#fff", "#6A4824") + chipA(t, MK("zroots") + .1, 1360, 860, "SWEET POTATO: A ROOT", 46, "#fff", "#7A2440")
    + chipA(t, MK("zstore") - .1, 960, 190, "STARCH STORES", 44, P.sun); }
// 21 CLOSE-UP: Pip (thinking: the sweet potatoes at the wet market?), sweet potatoes in a round panel beside him (a deep purple ground)
function shotPipMarket(t) { return softGround("#3A1E4A", "#5A3A6A", 211) + roundPanel(1360, 650, 270, `<rect x="1090" y="380" width="540" height="540" fill="#CDEBE4"/>` + TF(1300, 640, 1, sweetWhole604(1.3, -12)) + TF(1420, 760, 1, sweetWhole604(1.2, 10)), "#CDEBE4", "pm604")
    + stageCast("pip", 600, 1430, 1130, t, { look: 2, poses: [[0, "thinking"], [LA("z104") - .15, "sit"], [LB("z104") + .1, "thinking"]] }) + say("z104", 1060, 170, t, { maxW: 560 }); }
// 22 INSERT: the wet-market stall heaped with sweet potatoes: A ROOT, FULL OF STARCH
function shotStall(t) { return stall604(t) + chipA(t, MK("zroot") - .1, 1450, 860, "A ROOT", 50, "#fff", "#7A2440") + chipA(t, MK("zfull") - .1, 1450, 960, "FULL OF STARCH", 50, P.sun); }
// 23 CLOSE-UP: Basil (a potato is a stem? eyebrows up, then a nod), the cut potato in a round panel beside him (a deep brown ground)
function shotBasilStem(t) { return softGround("#4A2E1E", "#6A4632", 231) + roundPanel(560, 650, 270, `<rect x="290" y="380" width="540" height="540" fill="#FFF3E0"/>` + TF(560, 650, .95, tuber604("potato")), "#FFF3E0", "bp604")
    + stageCast("basil", 1300, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "surprised"], [LA("z106") - .15, "sit"], [LB("z106") + .1, "thinking"]], jump: [[LB("z106") + .3, 8]] }) + say("z106", 860, 170, t, { maxW: 560 }); }
// 24 INSERT: a lab tray: the dropper bottle of IODINE SOLUTION and its dropper; a brown drop (IODINE SOLUTION, BROWN)
/* fix pass 12 Dec (audit: still for 5 s): each drop lands on the tray with a splash ring and the brown pool there spreads, drop by drop */
function shotBottle(t) { const ph = ((t - MK("ztest") + .2) % 1.9 + 1.9) % 1.9, d = ph / 1.5, nd = Math.floor((t - MK("ztest") + .2) / 1.9), land = clamp((ph - 1.5) / .4),
    rx = nd < 0 ? 0 : 26 + 15 * Math.min(nd, 5) + (nd < 5 ? 15 * eo(land) : 0), pool = rx > 0 ? `<ellipse cx="1180" cy="818" rx="${n2(rx)}" ry="${n2(rx * .3)}" fill="${BROWN604}" opacity=".9"/><ellipse cx="${n2(1180 - rx * .3)}" cy="814" rx="${n2(rx * .3)}" ry="${n2(rx * .07)}" fill="#fff" opacity=".3"/>` : "",
    ring = nd >= 0 && land > 0 && land < 1 ? `<ellipse cx="1180" cy="818" rx="${n2(rx + 50 * land)}" ry="${n2((rx + 50 * land) * .3)}" fill="none" stroke="${BROWNL604}" stroke-width="5" opacity="${n2(1 - land)}"/>` : "";
  return softGround("#EEF2F6", "#FFFFFF", 241) + TF(960, 860, 1, tray604(1300, 140)) + pool + ring + TF(700, 830, 1.15, bottle604())
    + TF(1180, 540, 1.1, dropper604(t, { drop: Math.min(1, d), fall: 220 })) + chipA(t, MK("ziodine") - .1, 700, 190, "IODINE SOLUTION", 46, "#fff", BROWN604) + chipA(t, MK("zbrown") - .1, 1480, 560, "BROWN", 50, "#fff", BROWN604); }
// 25 INSERT: a slice of sweet potato on the tray; a drop falls (DRIP!) and turns blue-black where there is starch: BLUE-BLACK
const DROPT = () => LA("z108") + .1;
function shotSlice(t) { const d0 = DROPT(), d = clamp((t - d0) / .8), st = clamp((t - d0 - .65) / .5), bb = clamp((t - MK("zbb") + .45) / .6);
  return softGround("#EEF2F6", "#FFFFFF", 251) + TF(960, 900, 1, tray604(1300, 140)) + TF(900, 760, 1.15, slice604(t, { r: 300, stain: st, bb }))
    + TF(900, 300, 1.1, dropper604(t, { drop: d < 1 ? d : 0, fall: 360 })) + sfxWord(t, d0 + .62, 1260, 560, "DRIP!", { size: 76, d: 1.1, rot: 8 })
    + leadA(t, MK("zbb") + .2, 1275, 720, 1020, 750) + chipA(t, MK("zbb") + .2, 1565, 720, "BLUE-BLACK: STARCH!", 44, "#fff", BB604); }   /* fix pass: clear of the key-word shelf, led to the stain */
const SH_ZOOM = () => [
  /* 16 WIDE (the zoom opens on its wide): the trio by the plant on the sill; Heart: Let's find out. ZOOM IN! */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "plant"], scene: "zoom", label: "WIDE: the trio by the potted plant on the classroom windowsill; Heart: Let's find out. ZOOM IN!", render: (t) => shotSillWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive into one sunlit leaf */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["leaf"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! into one sunlit leaf",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = leafScr();
      return zoomThrough(u, lx, ly, shotSillWide(t, { bare: 1 }), shotSugar(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["leaf-sugar"], scene: "zoom", label: "INSERT: one sunlit leaf: sugar chips form (SUGAR pops), then join into starch grains: SUGAR → STARCH", render: (t) => shotSugar(t) + HUD(t) },
  /* card 1 (Pip) here: s3.js msCard(0) */
  { t0: gapCut("m101b", "z103"), kind: "INS", subj: ["tubers"], scene: "zoom", label: "INSERT: a potato (a storage stem) and a sweet potato (a storage root), cut open, red-traced: POTATO: A STEM, SWEET POTATO: A ROOT", render: (t) => shotTubers(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "CU", subj: ["pip", "sweet-potatoes"], scene: "zoom", label: "CLOSE-UP: Pip: Um... like the sweet potatoes at the wet market? (thinking; sweet potatoes in a round panel)", render: (t) => shotPipMarket(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["stall"], scene: "zoom", label: "INSERT: a wet-market stall heaped with sweet potatoes: A ROOT, FULL OF STARCH", render: (t) => shotStall(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "CU", subj: ["basil", "potato"], scene: "zoom", label: "CLOSE-UP: Basil: And a potato is a stem. Surprising. Noted. (eyebrows up, then a nod; the cut potato in a round panel)", render: (t) => shotBasilStem(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["iodine-bottle"], scene: "zoom", label: "INSERT: the dropper bottle of IODINE SOLUTION on a lab tray, a brown drop: IODINE SOLUTION, BROWN", render: (t) => shotBottle(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "INS", subj: ["slice-drop"], scene: "zoom", label: "INSERT: a drop on a slice of sweet potato turns blue-black (DRIP!): BLUE-BLACK: STARCH!", render: (t) => shotSlice(t) + HUD(t) },
  /* card 2 (Pip) here: s3.js msCard(1) */
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 28 WIDE: the classroom, closer on the sill: the plant in the light, the black paper on its leaf; Pip on the sill beside it, Momo and Basil
// on the floor at the left (all three on one side of the leaf, drawn nearest the shrink point first, so no one flies over a face still standing)
const RC4 = [1140, 720], RZ = 1.25, RS = [960, 560];
const leafInScr = () => { const [mx, my] = leafMid604(1); return W2S(RC4, RZ, RS, POT604[0] + mx + LEAFT604.L * BANDX604, POT604[1] + my); };   // the paper's edge on the leaf
function shotRideWide(t, o = {}) { const P0 = (w) => W2S(RC4, RZ, RS, ...w);
  return cls(RC4, RZ, RS) + winSun(RC4, RZ, RS, t) + cProps(RC4, RZ, RS, t, { band: o.back ? 1 : 1, sun: .6 })
    + stageCast("pip", ...P0(PIPS604), PIPH * RZ, t, { poses: o.pp || [[0, "pointing"]], look: 3, ...(o.po || {}) })
    + stageCast("basil", ...P0(o.bxy || [585, 1012]), 380 * RZ, t, { poses: o.bp || [[0, "surprised"]], look: 3, ...(o.bo || {}) })
    + stageCast("momo", ...P0(o.mxy || [850, 1016]), 370 * RZ, t, { poses: o.mp || [[0, "surprised"]], look: 3, ...(o.mo || {}) }); }
// the riders standing on the leaf's vein floor (y about 985)
const FLOOR4 = 1000;
// 29 MED: inside the leaf at the edge of the paper's shadow: the trio tiny on the vein, the bright side at the left, the dark side at the right
// (WHOOSH!); Momo: bright here, dark over there!
function shotEdge(t, o = {}) { const base = rideHalf604(t, { sugar: .5, starch: .3 }); if (o.bare) return base;
  return base + stageCast("pip", 640, FLOOR4, 330, t, { look: 3, shadow: false, poses: [[0, "surprised"]] }) + stageCast("momo", 880, FLOOR4, 345, t, { look: 3, shadow: false, poses: [[0, "pointing"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "pointing"]] })
    + stageCast("basil", 1220, FLOOR4, 360, t, { flip: true, look: -3, shadow: false, poses: [[0, "surprised"]] })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .05, 570, 310, "WHOOSH!", { size: 80, d: 1.1, rot: -7 }) /* fix pass 12 Dec: its slam-in frames inside the frame */ + say("r102", 1440, 330, t, { maxW: 460 }); }
// 30 WIDE: the uncovered part (the bright side, closer): light streaming in, sugar chips forming, starch grains piling up
function shotBright(t) { const sg = clamp((t - MK("rsugar") + .4) / 1.4), sc = clamp((t - MK("rstarch") + .3) / 1.4);
  return `<g transform="translate(-60 -120) scale(1.15)">${rideHalf604(t, { sugar: sg, starch: sc })}</g>`
    + chipA(t, MK("rlight") - .1, 300, 160, "LIGHT", 50, P.sun) + chipA(t, MK("rsugar") - .1, 840, 160, "SUGAR", 50, "#fff", "#8A5A00") + chipA(t, MK("rstarch") - .1, 1000, 1010, "STARCH STORED", 46, "#fff", "#6A5A2A"); }
// 31 WIDE: the covered part (the dark side, closer): dim and quiet under the paper, no grains: NO LIGHT, NO SUGAR, NO STARCH
/* fix pass 12 Dec (audit: dim and still): the view drifts slowly along the shaded side, and a few faint motes float in the dark */
function shotDarkSide(t) { const u = clamp((t - gapCut("r103", "r104")) / 6);
  return `<g transform="translate(${n2(-2860 + 70 * eio(u))} ${n2(-150 - 20 * eio(u))}) scale(${n2(2.5 + .06 * eio(u))})">${rideHalf604(t, { sugar: 1, starch: 1 })}</g>`
    + [...Array(9)].map((_, i) => { const q = (t * .06 + hash(i, 31)) % 1; return `<circle cx="${n2(200 + 1600 * hash(i, 32) + 40 * Math.sin(t * .7 + i))}" cy="${n2(1000 - 900 * q)}" r="${n2(3 + 4 * hash(i, 33))}" fill="#C8D4FF" opacity="${n2(.28 * Math.sin(Math.PI * q))}"/>`; }).join("")
    + chipA(t, MK("rnolight") - .1, 960, 340, "NO LIGHT", 50, "#fff", "#2B2147") + chipA(t, MK("rnosugar") - .1, 960, 540, "NO SUGAR", 50, "#fff", "#2B2147") + chipA(t, MK("rnostarch") - .1, 960, 740, "NO STARCH", 50, "#fff", "#2B2147"); }
// 32 TWO-SHOT: Basil and Pip big at the line between light and shadow (Pip in the light at the left, Basil in the shade at the right); Basil:
// No light, no food. Noted.
/* fix pass (teacher: every word whole inside the frame): in this close framing the SUGAR chips sit where the camera sees them whole */
function shotLine(t) { return `<g transform="translate(-700 -420) scale(1.6)">${rideHalf604(t, { sugar: 1, starch: 1, spots: [[562, 469], [820, 420], [525, 612], [987, 525]] })}</g>`
    + stageCast("pip", 560, 1080, 560, t, { look: 3, shadow: false, poses: [[0, "surprised"]] })
    + stageCast("basil", 1400, 1080, 600, t, { flip: true, look: -3, shadow: false, poses: [[0, "thinking"], [LA("r105") - .15, "sit"], [LB("r105") + .1, "arms_crossed"]] }) + say("r105", 960, 220, t, { maxW: 520 }); }
// 33 MED: the trio wave goodbye from the leaf, the line of shadow behind them (2-3 swings); Pip: phew! time to go!
function shotWave(t, o = {}) { const w0 = LA("r106") + .3, base = `<g filter="url(#stB4)"><g transform="translate(-200 -200) scale(1.2)">${rideHalf604(t, { sugar: 1, starch: 1 })}</g></g>`;
  if (o.bare) return base;
  return base + stageCast("momo", 600, 1000, 350, t, { look: -2, shadow: false, poses: [[0, "cheer"], ...waveOnce(w0 + .2)] })
    + stageCast("pip", 960, 1000, 330, t, { look: -2, shadow: false, poses: [[0, "surprised"], [LA("r106") - .15, "sit"], [LB("r106") + .1, "waving"], [LB("r106") + 1.45, "sit"]] })
    + stageCast("basil", 1320, 1002, 360, t, { flip: true, look: -2, shadow: false, poses: [[0, "sit"], ...waveOnce(w0)] }) + say("r106", 960, 250, t, { maxW: 520 }); }
// back to size: the trio in the classroom by the plant
function shotBackSize(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return shotRideWide(t, { bp: [[0, "surprised"]], mp: [[0, "cheer"]], pp: [[0, "cheer"]], po: { jump: [[a + .1, 12]], achieved: true }, back: 1, bxy: [600, 1012], mxy: [868, 1016] }); }   /* fix pass: Basil a step right, so the POP! burst never pushes him past the frame edge */
// the shrink's own WHOOSH! word: the kit puts it at the spot farthest from the faces at the start (bottom right here), but the riders slide
// down the tube right under it; moved (in this folder only) to the top left over the whiteboard, clear of every face all through the move
function moveSfx604(shot, txt, dx, dy, sc = 1, c = [0, 0]) { const r = shot.render;   /* fix pass 12 Dec: sc scales the burst about its own centre c, so the slam-in frames fit in the frame too */
  shot.render = (t) => { const svg = r(t), k = svg.indexOf(`<g data-sfx="${txt}">`); if (k < 0) return svg;
    const re = /<g[\s>]|<\/g>/g; re.lastIndex = k; let m, d = 0;
    while ((m = re.exec(svg))) { d += m[0] === "</g>" ? -1 : 1; if (!d) { const e = m.index + 4; return svg.slice(0, k) + `<g transform="translate(${dx + c[0]} ${dy + c[1]}) scale(${sc}) translate(${-c[0]} ${-c[1]})">` + svg.slice(k, e) + "</g>" + svg.slice(e); } }
    return svg; };
  return shot; }
const SH_RIDE = () => [
  /* 28 WIDE (the ride opens on its wide): the plant on the sill in the light, the black paper on its leaf; the trio by it */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["plant", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the classroom windowsill: the plant in the light, the black paper on its leaf, the trio by it; Heart: Shrink down, everyone, and ride into the half-covered leaf!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Flow Rush SHRINK in (the transition kit, ../transitions.js): the trio into the leaf at the paper's edge */
  moveSfx604(TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotEdge(t, { bare: 1 }), at: leafInScr(), tint: TRT, scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}, water): the trio into the half-covered leaf at the paper's edge` }), "WHOOSH!", -700, -436, .7, [1200, 721]),   /* fix pass 12 Dec (teacher: the burst was cut at the left edge): smaller, and every frame of its slam-in inside the frame */
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "leaf-edge"], scene: "ride", label: "MEDIUM: the trio tiny inside the leaf at the edge of the paper's shadow (WHOOSH!); Momo: Ooh! It's bright here, and dark over there!", away: 1, render: (t) => shotEdge(t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["leaf-bright"], scene: "ride", label: "WIDE: the uncovered part busy: light streaming in, sugar chips forming, starch grains piling up: LIGHT, SUGAR, STARCH STORED", away: 1, render: (t) => shotBright(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "WIDE", subj: ["leaf-dark"], scene: "ride", label: "WIDE: the covered part dim and quiet under the paper, empty of grains: NO LIGHT, NO SUGAR, NO STARCH", away: 1, render: (t) => shotDarkSide(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "TWO", subj: ["pip", "basil", "light-line"], scene: "ride", label: "TWO-SHOT: Pip in the light and Basil in the shade at the line between them; Basil: No light, no food. Noted.", away: 1, render: (t) => shotLine(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "MED", subj: ["pip", "momo", "basil", "leaf"], scene: "ride", label: "MEDIUM: the trio wave goodbye inside the leaf; Pip: Um... phew! Time to go!", away: 1, render: (t) => shotWave(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size in the classroom */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [960, 640], tint: TRT, scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size in the classroom` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "class-back"], scene: "ride", label: "WIDE: back to size: the trio in the classroom by the plant", render: (t) => shotBackSize(t) + HUD(t) },
];
