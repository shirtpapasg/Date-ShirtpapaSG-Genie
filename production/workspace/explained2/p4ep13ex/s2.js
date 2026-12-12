// s2.js: P4 EP13 Explained: ZOOM IN! (Dr Binocs style: the torch big on a plain backdrop: LIGHT IS A FORM OF ENERGY (it lets us see),
// SOURCE OF LIGHT (the bulb lit, red-traced: it gives out its own light), NATURAL SOURCES (not made by people), the Sun, the stars and
// lightning (each red-traced, CRACKLE!), Momo's "But WHAT about the ones people make?", MAN-MADE SOURCES (a torch, a lamp, a candle flame,
// red traces), Basil and his mirror (FLASH!), the mirror in a dark room (nothing; a lamp comes on and it shines: it only bounces light
// back), MARK SENTENCE CARDS 1 and 2, Pip's "and fireflies?", a firefly blinks on a leaf) and THE RIDE WITH A FIREFLY (The Magic School
// Bus: shrink onto a firefly's back by the hedge; fly over a mangrove at night (BZZZ!); its tail blinks (BLINK! BLINK!), LIVING LIGHT; a
// mangrove tree twinkling with fireflies; a deep-sea fish with its own light; back to the hedge, POP!).
// Camera moves: the two of the episode (the ZOOM IN! dive onto Pip's torch, the shrink onto the firefly). The Mark Sentence card shots are
// made in s3.js (msCard(i): the card flies in, Basil's "Say it with me!", then the card read).
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const divider = `<path d="M960 170 V1000" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`;
// the zoom scene's wide: the trio round the desk at night, Pip's torch lit on it (a little closer than the welcome)
const ZC = [1.35, 960, 690];
function deskSrc(t, o = {}) { const c = ZC, at = (p) => camPt(c, p);
  let s = `<g data-layer="bg">${CAM(`<g filter="url(#e13Night)">${bg("vd3")}</g>`, c[0], c[1], c[2])}</g>`;
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: o.bp || [[0, "pointing"]], look: -4 }); }
  s += CAM(deskW(t) + deskRig(t, { lit: o.lit, on: 1 }), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 60, y, MOM[2] * c[0], t, { poses: o.mp || [[0, "pointing"]], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: o.pp || [[0, "thinking"]], look: -4 }); }
  return s; }
const deskTorch = () => camPt(ZC, [DTORCH[0] - 50, DTORCH[1] - 4]);   // the ZOOM IN! dive: onto the torch's head (clear of every face)

// 14: the torch big on a plain backdrop, its beam across: LIGHT IS A FORM OF ENERGY, it lets us see (ENERGY pops at the top left)
const TBIG = [760, 700, 1.7];
function shotEnergy(t) { const se = MK("see") - .2;
  return plainBackdrop({ c0: "#FFF8EA", c1: "#F2DDB8" }) + TF(TBIG[0], TBIG[1], TBIG[2], torchP(t, { on: 1, beam: 380, beamA: .9 }))
    + chip(t, MK("kwen") + 2.2, 960, 280, "LIGHT is a form of ENERGY", 60) + chip(t, se, 1420, 960, "it lets us see", 50, "#fff", "#1F5FD0"); }
// 15: SOURCE OF LIGHT: the torch's head close on a dark backdrop, the lit bulb red-traced, "gives out its own light"
function shotSource(t) { const ow = MK("zown") - .2, sr = MK("zsrc") - .2, X = 700, Y = 560, K = 2.6;
  return plainBackdrop({ c0: "#3A2F7A", c1: "#17123A" }) + TF(X, Y, K, torchP(t, { on: 1, beam: 260, beamA: .7 }))
    + redTrace(`M${n2(X + K * 146)} ${n2(Y - K * 60)} a${n2(K * 34)} ${n2(K * 60)} 0 1 0 .1 0`, clamp((t - ow) / .7), 10)
    + chip(t, ow, 1430, 330, "gives out its own light", 50, "#fff", "#C2410C") + chip(t, sr, 1430, 470, "SOURCE OF LIGHT", 64); }
// 16: NATURAL SOURCES: the Sun over the trees and the grass (no people made it); a chip "not made by people"
function shotNatural(t) { const pe = MK("people") - .2;
  return plainBackdrop({ c0: "#EAF7FF", c1: "#B5DDF5" }) + `<path d="M0 860 Q480 800 960 850 T1920 840 V1080 H0Z" fill="#7CC46A" stroke="#3E8A3A" stroke-width="6"/>`
    + [[300, 860, 1], [1650, 850, .9]].map(([x, y, k]) => TF(x, y, k, `<rect x="-18" y="-200" width="36" height="200" fill="#8A5A36" stroke="${P.ink}" stroke-width="6"/><g fill="#3FA34D" stroke="#1F6A2A" stroke-width="6"><circle cx="0" cy="-260" r="110"/><circle cx="-80" cy="-200" r="80"/><circle cx="80" cy="-200" r="80"/></g>`)).join("")
    + TF(1300, 380, 1.25, sunP(t, 100)) + chip(t, pe, 960, 980, "NOT made by people", 54, "#fff", "#1F8A4C"); }
// 17: the Sun, the stars, lightning: three tiles (day sky, night sky, a storm), each red-traced as Heart names it (CRACKLE!)
const tile = (x, y, w, h, fill, inner) => `<g filter="url(#drop)"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="30" fill="${fill}" stroke="#fff" stroke-width="10"/></g><clipPath id="tl${x}"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="30"/></clipPath><g clip-path="url(#tl${x})">${inner}</g>`;
function shotSkyThree(t) { const a = MK("zsun") - .1, b = MK("zstars") - .1, c = MK("kwlit") - .1, Y = 620;
  const stars = [[-70, -60, 30, 0], [60, -90, 24, 1], [10, 40, 36, 2], [-90, 90, 20, 3], [100, 70, 22, 4]];
  return plainBackdrop({ c0: "#2A2266", c1: "#0F0B2E" })
    + tile(380, Y, 500, 520, "#8FD3FF", TF(380, Y, 1, sunP(t, 95))) + tile(960, Y, 500, 520, "#0E1640", stars.map(([x, y, r, p]) => TF(960 + x, Y + y, 1, starP(t, r, p))).join(""))
    + tile(1540, Y, 500, 520, "#3C4466", TF(1540, Y + 60, 1.1, boltP(t, { flash: .6 + .4 * pulse(t, c + .1, .02, .5) })))
    + TF(380, Y, 1, redTrace(`M-152 0 a152 152 0 1 0 304 0 a152 152 0 1 0 -304 0`, clamp((t - a) / .6), 10))
    + TF(960, Y, 1, redTrace(`M-200 -180 H200 V180 H-200Z`, clamp((t - b) / .7), 10))
    + TF(1540, Y + 60, 1.1, redTrace(BOLT_D, clamp((t - c) / .6), 10, 1.1))
    + chip(t, a, 380, 940, "the Sun", 50, "#fff") + chip(t, b, 960, 940, "the stars", 50, "#fff") + chip(t, c, 1540, 940, "lightning", 50, "#fff")
    + sfxWord(t, c + .15, 1560, 800, "CRACKLE!", { size: 60, d: 1.0, rot: 8 }); }
// 19: MAN-MADE SOURCES: a torch, a lamp, a candle flame on a shelf, each red-traced as Heart names it
function shotManMade(t) { const a = MK("ztorch") - .1, b = MK("zlamp") - .1, c = MK("zcandle") - .1, Y = 820;
  return plainBackdrop({ c0: "#FFF1E6", c1: "#F6CBA8" }) + `<rect x="80" y="${Y}" width="1760" height="40" rx="12" fill="#C9955A" stroke="${P.ink}" stroke-width="6"/>`
    + TF(400, Y - 70, 1.15, torchP(t, { on: 1, beam: 120, beamA: .6 })) + TF(960, Y, .95, lampP(t)) + TF(1520, Y, 1.0, candleP(t))
    + TF(400, Y - 70, 1.15, redTrace(TORCH_D, clamp((t - a) / .6), 10, 1.15)) + TF(960, Y, .95, redTrace(LAMP_D, clamp((t - b) / .6), 10, .95)) + TF(1520, Y, 1.0, redTrace(CANDLE_D, clamp((t - c) / .6), 10))
    + chip(t, a, 400, Y + 120, "a torch", 50, "#fff") + chip(t, b, 960, Y + 120, "a lamp", 50, "#fff") + chip(t, c, 1520, Y + 120, "a candle flame", 50, "#fff"); }
// 20: Basil with his hand mirror on a little stand beside him; it flashes (FLASH!)
function shotBasilMirror(t) { const f = LA("z108") + .3;
  return nightBG([1400, 760], 2.0, [960, 540], { blur: 4 }) + `<rect x="-20" y="900" width="1960" height="200" fill="#6E5A8A"/><path d="M-20 900 H1940" stroke="#3A2E5A" stroke-width="6"/>`
    + TF(560, 930, 1.3, mirrorP(t, { shine: .4 + .6 * pulse(t, f, .02, .9) })) + sfxWord(t, f, 560, 330, "FLASH!", { size: 96, d: 1.0, rot: -6 })
    + stageCast("basil", 1250, 1330, 1120, t, { flip: true, look: -2, poses: [[0, "pointing"], [LB("z108") + .1, "arms_crossed"]] }) + say("z108", 1000, 200, t, { maxW: 620 }); }
// 21: the mirror in a dark room: nothing to see; "bounces": a lamp comes on at the left, its light reaches the mirror and the mirror shines
function shotDarkMirror(t) { const on = MK("bounce") - .4, u = clamp((t - on) / .3), X = 1300, Y = 900;
  let s = `<rect width="1920" height="1080" fill="#05040C"/>`;
  if (u <= 0) return s + TF(X, Y, 1.4, mirrorP(t, { dark: 1 })) + chip(t, LA("z109") - .1, 560, 900, "a mirror in a dark room", 46, "#fff") + chip(t, MK("zno") - .2, 960, 160, "no light of its own", 54, "#fff", "#9E1328");
  s += `<rect width="1920" height="1080" fill="#2A2350" opacity="${n2(u)}"/>` + TF(380, 980, 1.05, lampP(t, { on: 1 }));
  const v = clamp((t - on - .2) / .6), x1 = lerp(470, X - 60, v), y1 = lerp(740, Y - 360, v);
  s += `<path d="M470 740 L${n2(x1)} ${n2(y1)}" stroke="#FFF3B0" stroke-width="16" stroke-linecap="round" opacity=".85"/>`;
  if (v >= 1) { const w = clamp((t - on - .8) / .5); s += `<path d="M${X - 60} ${Y - 360} L${n2(lerp(X - 60, X - 520, w))} ${n2(lerp(Y - 360, Y - 600, w))}" stroke="#FFF3B0" stroke-width="12" stroke-linecap="round" opacity=".7"/>`; }
  return s + TF(X, Y, 1.4, mirrorP(t, { shine: v })) + chip(t, MK("zno") - .2, 960, 160, "no light of its own", 54, "#fff", "#9E1328") + chip(t, MK("bounce") + .4, 1300, 1010, "it only bounces light back", 50, "#fff", "#1F5FD0"); }
// a buddy's reaction close-up: back in the room (the void deck at night, blurred: depth of field)
const zoomCU = (t, who, x, y, h, o = {}, extra = "") => nightBG([o.wx || 980, 700], 2.0, [960, 540], { blur: 4 }) + extra + stageCast(who, x, y, h, t, { poses: [[0, "sit"]], ...o });
// 26: a firefly on a leaf in the dark hedge, its tail blinking (BLINK!)
function shotFFLeaf(t, o = {}) { const b = LA("z111") + .2, lit = .25 + .75 * (Math.sin((t - b) * 2 * Math.PI / 1.1) > 0 ? 1 : 0) * (t > b ? 1 : .2);
  return `<rect width="1920" height="1080" fill="#0B1A16"/>` + `<g fill="#173D2A" stroke="#0B2016" stroke-width="8" opacity=".9">${[[200, 200, 220], [600, 120, 200], [1500, 160, 240], [1800, 420, 230], [150, 800, 260], [1700, 950, 260]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`
    + TF(980, 700, 2.1, `<g transform="rotate(-6)">${leafP(560)}</g>`) + TF(1000, 600, 1.4, fireflyP(t, { lit }))
    + (o.word === false ? "" : sfxWord(t, b + .05, 480, 300, "BLINK!", { size: 92, d: .9, rot: -8 })); }

const SH_ZOOM = () => [
  /* 13 WIDE (the zoom opens on its wide): the trio round the desk, Pip's torch lit; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "zoom", label: "WIDE: the trio round Pip's torch; Heart: ZOOM IN!", render: (t) => deskSrc(t, { lit: 1 }) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the torch, out onto the torch big on a plain backdrop */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["torch"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto Pip's torch",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = deskTorch();
      return zoomThrough(u, lx, ly, deskSrc(t, { lit: 1 }), shotEnergy(MK("move") + .7)) + sfxWord(t, MK("move") + .02, 1420, 360, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["torch-energy"], scene: "zoom", label: "INSERT: LIGHT IS A FORM OF ENERGY (chip), the torch on a plain backdrop", render: (t) => shotEnergy(t) + HUD(t) },
  { t0: gapCut("z102", "z103"), kind: "INS", subj: ["torch-bulb"], scene: "zoom", label: "INSERT: SOURCE OF LIGHT (red trace round the glowing bulb)", render: (t) => shotSource(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["natural"], scene: "zoom", label: "INSERT: NATURAL SOURCES: the Sun over the trees (not made by people)", render: (t) => shotNatural(t) + HUD(t) },
  { t0: gapCut("z104", "z105", .97), kind: "INS", subj: ["sun-stars-lightning"], scene: "zoom", label: "INSERT: the Sun, the stars and a lightning bolt, each red-traced (CRACKLE!)", render: (t) => shotSkyThree(t) + HUD(t) },
  { t0: gapCut("z105", "z106", .9), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but WHAT about the ones people make?",
    render: (t) => zoomCU(t, "momo", 1240, 1430, 1250, { look: -2, poses: [[0, "thinking"], [LB("z106") + .05, "surprised"], [LB("z106") + .8, "sit"]] }) + say("z106", 600, 220, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["man-made"], scene: "zoom", label: "INSERT: MAN-MADE SOURCES: a torch, a lamp, a candle flame (red traces)", render: (t) => shotManMade(t) + HUD(t) },
  { t0: gapCut("z107", "z108", .97), kind: "CU", subj: ["basil", "mirror"], scene: "zoom", label: "CLOSE-UP: Basil and his mirror (FLASH!)", render: (t) => shotBasilMirror(t) + HUD(t) },
  { t0: gapCut("z108", "z109"), kind: "INS", subj: ["dark-mirror"], scene: "zoom", label: "INSERT: in a dark room the mirror shows nothing; a lamp switched on, and it shines", render: (t) => shotDarkMirror(t) + HUD(t) },
  ...msCard(0, "z109"),
  ...msCard(1, "m101"),
  { t0: gapCut("m102", "z110"), kind: "CU", subj: ["pip"], scene: "zoom", label: "CLOSE-UP: Pip: and fireflies?",
    render: (t) => zoomCU(t, "pip", 700, 1400, 1180, { wx: 1500, look: 2, poses: [[0, "thinking"]] }) + say("z110", 1320, 300, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("z110", "z111"), kind: "INS", subj: ["firefly-leaf"], scene: "zoom", label: "INSERT: a firefly blinks on a leaf (BLINK!)", render: (t) => shotFFLeaf(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// the hedge at the right of the void deck (world vd3); the firefly on a leaf at the hedge's front
const HEDGE = [1560, 760], HC = [1.5, 1100, 700];
function hedgeSrc(t, o = {}) { const c = stageCam([1300, 760], 1.5, [960, 600]), at = (p) => camPt(c, p);
  let s = nightBG([1300, 760], 1.5, [960, 600]);
  const [fx, fy] = at(HEDGE); s += TF(fx, fy, .55 * c[0], `<g transform="rotate(-8)">${leafP(300, "#2B6B3A")}</g>`) + TF(fx + 5 * c[0], fy - 40 * c[0], .28 * c[0], fireflyP(t, { lit: .5 + .5 * Math.sin(t * 3.2) }));
  s += stageCast("momo", 420, 1080, 380, t, { poses: o.mp || [[0, "surprised"]], look: 4 }) + stageCast("basil", 760, 1080, 390, t, { poses: o.bp || [[0, "thinking"]], look: 4 }) + stageCast("pip", 1080, 1080, 370, t, { poses: o.pp || [[0, "worried"]], look: 4 });
  return s; }
const hedgeFF = () => { const c = stageCam([1300, 760], 1.5, [960, 600]), [x, y] = camPt(c, HEDGE); return [x + 5 * c[0], y - 40 * c[0]]; };
// the trio on the firefly's back (local x on the wing covers): Momo at the back, Basil in the middle, Pip near the head
const RID = { momo: -105, basil: -15, pip: 75 };
function ffRiders(t, X, Y, K, h, poses = {}, o = {}) { let s = TF(X, Y, K, fireflyP(t, { lit: o.lit === undefined ? .6 + .4 * Math.sin(t * 3) : o.lit, fly: o.fly, legs: !o.fly }));
  for (const who of o.cast || ["momo", "basil", "pip"]) { const lx = RID[who]; s += stageCast(who, X + K * lx, Y + K * (fireflyTopY(lx) + 10), h, t, { flip: who === "pip", look: who === "pip" ? -3 : 3, poses: poses[who] || [[0, "sit"]], achieved: (o.ach || {})[who] }); }
  return s; }
// 28 MED: the trio on the firefly's back, still on its leaf in the hedge (Pip: does it know where it's going?)
function shotOnFF(t) { return `<g filter="url(#stB6)">${nightBG([1500, 760], 2.4, [960, 540])}</g>` + `<rect width="1920" height="1080" fill="#0B1A2A" opacity=".35"/>`
  + TF(900, 1020, 3.6, `<g transform="rotate(-4)">${leafP(560, "#2B6B3A")}</g>`) + ffRiders(t, 900, 820, 2.2, 160, { pip: [[0, "worried"]], momo: [[0, "surprised"]], basil: [[0, "thinking"]] }); }
// 29 WIDE: over the mangrove at night, the firefly flying forwards to the right (BZZZ!), the trio small on its back
function shotFly(t) { const t0 = SCN.ride.t0, u = clamp((t - gapCut("r102", "r103")) / 4.0), X = lerp(560, 1250, u), Y = 380 + 18 * Math.sin(t * 3);
  return mangroveW(t, { drift: (t - t0) * 120 }) + ffRiders(t, X, Y, .85, 64, {}, { fly: 1 }) + sfxWord(t, LA("r103") + .2, X - 300, Y - 160, "BZZZ!", { size: 80, d: 1.2, rot: -8 }); }
// 30 TWO: Momo and Basil look back at the glowing tail; it goes on, off, on with Momo's words (BLINK! BLINK!)
const tailLit = (t) => { const a = MK("on1"), b = MK("off"), c = MK("on2"); return t < a - .1 ? .3 : t < b - .1 ? 1 : t < c - .1 ? .05 : 1; };
function shotTail(t) { const X = 1150, Y = 640, K = 3.0;
  return mangroveW(t, { drift: (t - SCN.ride.t0) * 120, water: 900 }) + ffRiders(t, X, Y, K, 260, { momo: [[0, "surprised"], [LB("r104") + .1, "cheer"], [LB("r104") + 1.2, "sit"]], basil: [[0, "surprised"]] }, { fly: 1, lit: tailLit(t), cast: ["momo", "basil"], ach: { momo: true } })
    + say("r104", 1300, 160, t, { maxW: 640 }) + sfxWord(t, MK("on1"), 330, 360, "BLINK!", { size: 80, d: .8, rot: -8 }) + sfxWord(t, MK("on2"), 380, 640, "BLINK!", { size: 80, d: .8, rot: 6 }); }
// 31 WIDE: the whole firefly side on, its tail lit; the LIVING LIGHT label on the tail (a plain line to it)
function shotLiving(t) { const X = 1000, Y = 560, K = 2.0, lv = MK("living") - .2, ow = MK("rown") - .2;
  return mangroveW(t, { drift: (t - SCN.ride.t0) * 120, water: 860 }) + ffRiders(t, X, Y, K, 150, {}, { fly: 1, lit: 1 })
    + redTrace(`M${n2(X + K * -122 - K * 62)} ${n2(Y + K * 18)} a${n2(K * 62)} ${n2(K * 38)} 0 1 0 ${n2(K * 124)} 0 a${n2(K * 62)} ${n2(K * 38)} 0 1 0 ${n2(-K * 124)} 0`, clamp((t - ow) / .7), 10)
    + LAB(partTag(t, lv, 520, 860, "LIVING LIGHT", "a living thing makes it", "#2E7D32", X + K * -122, Y + K * 50, { size: 58 })); }
// 32 WIDE: a mangrove tree full of flashing fireflies; the trio small on their firefly in front (Basil: the whole tree is twinkling!)
function shotTree(t) { return mangroveW(t, { trees: [[1250, 1.9, 0, 40]], water: 900, flow: .3 }) + ffRiders(t, 470, 560, 1.15, 90, { basil: [[0, "surprised"], [LB("r106") + .1, "pointing"]] }, { fly: 1 }) + say("r106", 520, 230, t, { maxW: 560 }); }
// 33 WIDE: the trio among the flashing fireflies: many fireflies flying round them, the trees behind
function shotAmong(t) { let s = mangroveW(t, { drift: 400 + (t - SCN.ride.t0) * 60, water: 940 });
  for (let i = 0; i < 14; i++) { const x = 160 + hash(i, 61) * 1600 + 30 * Math.sin(t + i), y = 160 + hash(i, 63) * 640 + 20 * Math.cos(t * 1.3 + i), on = Math.sin(t * 2 * Math.PI / 1.3 + i * .2) > 0 ? 1 : .2;
    if (Math.abs(x - 960) < 380 && Math.abs(y - 560) < 260) continue; s += TF(x, y, .22, fireflyP(t, { lit: on, fly: 1, legs: false })); }
  return s + ffRiders(t, 960, 600, 1.6, 120, {}, { fly: 1 })
    + chip(t, MK("rnat") - .2, 960, 960, "fireflies: natural sources of light", 50, "#fff", "#1F8A4C") + chip(t, MK("nobody") - .2, 960, 160, "nobody made them glow", 50); }
// 34 INSERT: far away, in the deep sea: an anglerfish with its own glowing lure
function shotDeep(t) { return deepSea(t) + TF(920, 640, 1.3, anglerP(t)) + chip(t, MK("deep") - .2, 560, 160, "the deep sea", 50, "#fff", "#1F5FD0") + chip(t, MK("animals") - .2, 1300, 960, "its own light", 52); }
// 35 MED: back at the hedge: the firefly lands on its leaf (POP! back to size)
function shotLand(t) { const p = MK("pop") + .1;
  return shotOnFF0(t) + say("r109", 1350, 200, t, { maxW: 560 }) + sfxWord(t, p, 1500, 520, "POP!", { size: 100, d: .9 }); }
function shotOnFF0(t) { const land = gapCut("r108", "r109") + .6, dy = -260 * (1 - eo(clamp((t - land + .8) / .8)));
  return `<g filter="url(#stB6)">${nightBG([1500, 760], 2.4, [960, 540])}</g>` + `<rect width="1920" height="1080" fill="#0B1A2A" opacity=".35"/>`
    + TF(860, 1020, 3.6, `<g transform="rotate(-4)">${leafP(560, "#2B6B3A")}</g>`) + ffRiders(t, 860, 820 + dy, 2.2, 160, { pip: [[0, "sit"], [LB("r109") + .1, "cheer"], [LB("r109") + 1.2, "sit"]], momo: [[0, "sit"]], basil: [[0, "sit"]] }, { fly: t < land, ach: { pip: true } }); }

const SH_RIDE = () => [
  /* 27 WIDE (the ride opens on its wide): the trio by the hedge at night, the firefly glowing on its leaf (Heart: shrink!) */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "firefly"], scene: "ride", label: "WIDE: the firefly on its leaf by the hedge (Heart: shrink!)", away: 1, render: (t) => hedgeSrc(t) + HUD(t) },
  /* MOVE 2 of 2: SHRINK! onto the firefly's back */
  { t0: MK("shrinkmove") - .05, kind: "MOVE", subj: ["firefly"], scene: "ride", label: "MOVE 2/2: SHRINK! onto the firefly's back",
    render: (t) => { const u = clamp((t - MK("shrinkmove") + .05) / .85), [lx, ly] = hedgeFF(), t1 = MK("shrinkmove") + .9;
      return zoomThrough(u, lx, ly, hedgeSrc(t), shotOnFF(t1)) + sfxWord(t, MK("shrinkmove") + .02, 420, 300, "SHRINK!", { size: 100, d: .8, rot: -8 }) + HUD(t); } },
  { t0: MK("shrinkmove") + .85, kind: "MED", subj: ["momo", "pip", "basil"], scene: "ride", label: "MEDIUM: the trio on the firefly's back (Pip: does it know where it's going?)", away: 1, render: (t) => shotOnFF(t) + say("r102", 1400, 200, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["mangrove-fly"], scene: "ride", label: "WIDE: over the mangrove at night, the firefly flying forwards (BZZZ!)", away: 1, render: (t) => shotFly(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["momo", "basil"], scene: "ride", label: "TWO-SHOT: Momo and Basil look back at the glowing tail (BLINK! BLINK!)", away: 1, render: (t) => shotTail(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["firefly-tail"], scene: "ride", label: "WIDE: the firefly's tail lit; LIVING LIGHT (label)", away: 1, render: (t) => shotLiving(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "WIDE", subj: ["firefly-tree", "basil"], scene: "ride", label: "WIDE: a mangrove tree full of flashing fireflies (Basil: the whole tree is twinkling!)", away: 1, render: (t) => shotTree(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "WIDE", subj: ["among-fireflies"], scene: "ride", label: "WIDE: the trio among the flashing fireflies", away: 1, render: (t) => shotAmong(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "INS", subj: ["deep-sea"], scene: "ride", label: "INSERT: a deep-sea fish with its own glowing light in the dark water", away: 1, render: (t) => shotDeep(t) + HUD(t) },
  { t0: gapCut("r108", "r109"), kind: "MED", subj: ["momo", "basil", "pip"], scene: "ride", label: "MEDIUM: the firefly lands on the hedge (POP! back to size)", away: 1, render: (t) => shotLand(t) + HUD(t) },
];
