// s2.js: P5 EP3 Explained: ZOOM IN! (Dr Binocs style: the dive onto a lily cut in half on a white tile in the school garden; one part at a
// time, lit, red-traced, labelled: STAMEN (blue, the male part); MARK SENTENCE CARD 1; ANTHER and FILAMENT (blue); POLLEN GRAINS (blue: they
// contain the male reproductive cells); Momo: what's in the middle?; PISTIL, STIGMA, STYLE (black, the female part); OVARY, OVULES (black);
// Pip counts the parts; MARK SENTENCE CARD 2) and THE RIDE ON A POLLEN GRAIN (The Magic School Bus: the Sparkle Warp shrink onto an anther;
// the trio among big pollen grains (ACHOO!); the bee lands, pollen grains cling to its hairs (BZZZ!); the flight (WHOOSH!); the second lily's
// sticky stigma (STICK!); stuck!; POLLINATION: the bee's path from the first anther to the second stigma, red-traced; goodbye; the Sparkle Warp
// POP! back; MARK SENTENCE CARD 3). Camera moves: the two of the episode (the ZOOM IN! dive, the Sparkle Warp shrink in).
const TRS = "warp";   // the SHRINK / POP! transition style (../transitions.js): Sparkle Warp, the theme map's style for reproduction (P5 EP1-8)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const BLUE53 = "#1F5FD0", BLACK53 = "#2B2147";   // the Activity Book's label colours: blue for the male parts, black for the female parts
// a red trace of a cut-lily part drawn at (x, y, k), from t0 over d seconds
const cutTrace = (t, t0, part, x, y, k, i = 1, d = .8) => t > t0 ? TF(x, y, k, redTrace(cutPartD53(part, i), clamp((t - t0) / d), 8, k)) : "";
const cutPt = (p, x, y, k) => [x + k * p[0], y + k * p[1]];

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 WIDE: the school garden: a small wooden table in front of the beds, the white tile propped on a stand with the cut lily on it, the
// tweezers and the magnifying glass; the trio round it
const ZT = { x: 960, y: 770, w: 300 };   // the tile's centre on the table (screen), its width
function gardenTable(t) { let s = `<rect x="610" y="820" width="700" height="34" rx="10" fill="#B9824C" stroke="#5A3A1E" stroke-width="6"/><path d="M650 854 L630 1060 M1270 854 L1290 1060" stroke="#8A5A30" stroke-width="22" stroke-linecap="round"/>`;
  s += `<path d="M${ZT.x - 40} 822 L${ZT.x} 760 L${ZT.x + 40} 822" stroke="#8A5A30" stroke-width="10" fill="none"/>` + TF(ZT.x, ZT.y - 120, ZT.w / 1100, tile53(t) + TF(0, 300, .62, cutLily53(t))) + TF(700, 812, .45, tweezers53(), -6) + TF(1180, 800, .4, magnifier53(), -20);
  return s; }
function zoomSrc(t) { const wp = [960, 640], z = 1.05, sp = [960, 540], c = stageCam(wp, z, sp);
  return stageBG("gardenv2", wp, z, sp, { blur: 2 }) + CAM(gardenWorld(t, { dish: 1 }), c[0], c[1], c[2]) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".15"/>` + gardenTable(t)
    + stageCast("momo", 430, 1050, 400, t, { poses: [[0, "sit"]], look: 4 }) + stageCast("pip", 1490, 1050, 380, t, { flip: true, poses: [[0, "thinking"]], look: -4 }) + stageCast("basil", 1720, 1060, 400, t, { flip: true, poses: [[0, "sit"]], look: -4 }); }
const zoomPt = () => [ZT.x, ZT.y - 120];
// 16: the cut lily on its white tile, plain backdrop: one stamen lit, a red trace along it: STAMEN (blue)
const CLT = { x: 880, y: 960, k: .98 };
function cutOnTile(t, o = {}) { const { x, y, k } = CLT; return plainBackdrop({ c0: "#FFFBEF", c1: "#EEDDBA" }) + TF(x, 560, 1, tile53(t, { w: 1500, h: 1000 })) + TF(260, 960, .8, tweezers53(), -16) + TF(1500, 900, .7, magnifier53(), -25)
  + TF(x, y, k, cutLily53(t, { lit: o.lit, glow: o.glow, si: 3 })); }
function shotCutStamen(t) { const { x, y, k } = CLT, a = MK("kwstamen") - .1, S = CL53.stamens[3], fm = cutPt([(S[0] + S[2]) / 2 + 30, (S[1] + S[3]) / 2], x, y, k);
  return cutOnTile(t, { lit: t > a ? "stamen" : "", glow: t > a ? 1 : 0 }) + cutTrace(t, a, "stamen", x, y, k, 3, .9)
    + partTag(t, MK("zmale") - .1, 1560, 930, "STAMEN", "the male part", BLUE53, fm[0], fm[1], { size: 56 }); }
// 19: one stamen big on a pale blue backdrop: ANTHER (the head) and FILAMENT (the thin stalk), blue labels, red traces
const STC = { x: 1000, y: 1090, k: 1.15 };
function shotStamen(t) { const { x, y, k } = STC, a = MK("kwanther") - .1, b = MK("zfil") - .2, an = [x + k * ST53.anther[0], y + k * ST53.anther[1]], fm = [x - 18 * k, y - 330 * k];
  return plainBackdrop({ c0: "#F2F8FF", c1: "#BFD6EE" }) + TF(x, y, k, stamen53(t, { lit: t > a ? "anther" : "" }))
    + (t > a ? TF(x, y, k, redTrace(stAntD53(), clamp((t - a) / .7), 8, k)) : "") + (t > b ? TF(x, y, k, redTrace(stFilD53(), clamp((t - b) / .8), 8, k)) : "")
    + partTag(t, a + .2, 450, 290, "ANTHER", "its head", BLUE53, an[0] - 80, an[1], { size: 60 }) + partTag(t, b + .2, 450, 740, "FILAMENT", "the thin stalk", BLUE53, fm[0] - 18, fm[1], { size: 58 }); }
// 20: the anther close on a golden backdrop, yellow pollen grains on it and drifting: POLLEN GRAINS (blue); they contain the male reproductive cells
const ANC = { x: 804, y: 2216, k: 2.4 };
function shotAnther(t) { const { x, y, k } = ANC, a = MK("kwpollen") - .1, an = [x + k * ST53.anther[0], y + k * ST53.anther[1]];
  let s = plainBackdrop({ c0: "#FFF6D6", c1: "#E6B85A" }) + TF(x, y, k, stamen53(t, { grains: 24 }));
  for (let i = 0; i < 9; i++) { const u = (t * .12 + hash(i, 3)) % 1, gx = an[0] + 160 + 700 * u + 30 * Math.sin(t + i), gy = 280 + 520 * hash(i, 7) - 60 * u; s += TF(gx, gy, 1, grain53(22 + 10 * hash(i, 5), { seed: i })); }
  const g = [an[0] + 210, an[1] + 120];
  return s + (t > a + .3 ? `<circle cx="${n2(g[0])}" cy="${n2(g[1])}" r="${n2(46 + 4 * Math.sin(t * 5))}" fill="none" stroke="${TRACE_RED}" stroke-width="8"/>` : "")
    + partTag(t, a + 2.5, 1500, 700, "POLLEN GRAINS", "", BLUE53, g[0] + 40, g[1] + 20, { size: 56 }) + chip(t, MK("zcells") - .2, 960, 990, "they contain the MALE REPRODUCTIVE CELLS", 42, "#fff", BLUE53); }
// 21: Momo close, the cut lily blurred behind: so what's in the very middle?
function shotMomoMid(t) { return `<g filter="url(#stB6)">${cutOnTile(t)}</g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".2"/>` + stageCast("momo", 640, 1430, 1170, t, { look: 2, poses: [[0, "thinking"]] }) + say("z105", 1320, 300, t, { maxW: 600 }); }
// 22: the pistil lit on a pale green backdrop (the cut lily bigger), a red trace round it: STIGMA, STYLE (left), PISTIL (right), black labels
const PIC53 = { x: 860, y: 960, k: 1.18 };
function pistilSet(t, o = {}) { const { x, y, k } = PIC53; return plainBackdrop({ c0: "#F6FFEC", c1: "#C9E6A6" }) + TF(x, y, k, cutLily53(t, { lit: o.lit, glow: o.glow })); }
function shotPistil(t) { const { x, y, k } = PIC53, a = MK("kwpistil") - .1, b = MK("kwstigma") - .1, c = MK("zstyle") - .2;
  return pistilSet(t, { lit: t > a ? "pistil" : "", glow: t > a ? 1 : 0 }) + cutTrace(t, a, "pistil", x, y, k, 1, 1.0)
    + partTag(t, a + .3, 360, 880, "PISTIL", "the female part", BLACK53, x - 64 * k, y - 120 * k, { size: 56 })
    + partTag(t, b + .1, 360, 250, "STIGMA", "sticky", BLACK53, x - 50 * k, y - 585 * k, { size: 56 })
    + partTag(t, c + .1, 360, 560, "STYLE", "", BLACK53, x - 14 * k, y - 380 * k, { size: 56 }); }
// 23: the ovary cut open, close: the ovules inside: OVARY (left), OVULES (right), black labels, red traces
const OVC = { x: 820, y: 960, k: 3.0 };
function shotOvary(t) { const { x, y, k } = OVC, a = MK("zovary") - .1, b = MK("zovules") - .1;
  return plainBackdrop({ c0: "#FFFDF4", c1: "#E8DDB6" }) + TF(x, y, k, cutLily53(t, { lit: "ovary" })) + cutTrace(t, a, "ovary", x, y, k, 1, .8) + cutTrace(t, b, "ovules", x, y, k, 1, .7)
    + partTag(t, a + .2, 330, 420, "OVARY", "", BLACK53, x - 62 * k, y - 140 * k, { size: 60 }) + partTag(t, b + .2, 1480, 760, "OVULES", "inside the ovary", BLACK53, x + 16 * k, y - 104 * k, { size: 58 }); }
// 23 as filmed (the render's hold check: the pistil insert and the ovary close read as one 12.5 s picture): the ovary close seen through a big
// magnifying-glass lens on a deep blue ground, the labels outside the lens
function shotOvaryLens(t) { const { x, y, k } = OVC, a = MK("zovary") - .1, b = MK("zovules") - .1, L = [x, 600, 450];
  return `<rect width="1920" height="1080" fill="#1E2A4A"/><g opacity=".14">${[...Array(7)].map((_, i) => `<circle cx="${160 + i * 280}" cy="${n2(540 + 380 * Math.sin(i * 1.7))}" r="${90 + 40 * (i % 3)}" fill="#fff"/>`).join("")}</g>`
    + `<clipPath id="ovl53"><circle cx="${L[0]}" cy="${L[1]}" r="${L[2]}"/></clipPath><g clip-path="url(#ovl53)"><rect width="1920" height="1080" fill="#FFFDF4"/>${TF(x, y, k, cutLily53(t, { lit: "ovary" }))}${cutTrace(t, a, "ovary", x, y, k, 1, .8)}${cutTrace(t, b, "ovules", x, y, k, 1, .7)}</g>`
    + `<circle cx="${L[0]}" cy="${L[1]}" r="${L[2]}" fill="none" stroke="#2B2147" stroke-width="34"/><circle cx="${L[0]}" cy="${L[1]}" r="${L[2] - 20}" fill="none" stroke="#9FB6D6" stroke-width="6"/><path d="M${L[0] + 330} ${L[1] + 330} L${L[0] + 520} ${L[1] + 520}" stroke="#2B2147" stroke-width="60" stroke-linecap="round"/>`
    + partTag(t, a + .2, 250, 330, "OVARY", "", BLACK53, x - 62 * k, y - 140 * k, { size: 60 }) + partTag(t, b + .2, 1560, 640, "OVULES", "inside the ovary", BLACK53, x + 16 * k, y - 104 * k, { size: 58 }); }
// 24: Pip close, counting the parts (the pistil set blurred behind)
function shotPipCount(t) { return `<g filter="url(#stB6)">${pistilSet(t)}</g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".2"/>` + stageCast("pip", 1260, 1420, 1160, t, { flip: true, look: -2, poses: [[0, "pointing"]], keepPose: false })
  + chip(t, MK("zmalep") - .1, 520, 640, "MALE: anther, filament", 44, "#fff", BLUE53) + chip(t, MK("zfemp") - .1, 520, 760, "FEMALE: stigma, style, ovary", 44, "#fff", BLACK53) + say("z108", 640, 300, t, { maxW: 720 }); }
const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the trio round the garden table, the cut lily on its white tile; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "tile"], scene: "zoom", label: "WIDE: the trio round a garden table: a lily cut in half on a white tile, tweezers and a magnifying glass; Heart: ZOOM IN!", render: (t) => zoomSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the cut lily */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["cut-lily"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the lily cut in half on the white tile",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, zoomSrc(t), cutOnTile(MK("move") + .7)) + sfxWord(t, MK("move") + .02, 1350, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["cut-lily-stamen"], scene: "zoom", label: "INSERT: the cut lily on a plain backdrop: one stamen lit, a red trace along it; STAMEN (blue label)", render: (t) => shotCutStamen(t) + HUD(t) },
];
const SH_ZOOM2 = () => [
  { t0: gapCut("m101", "z103"), kind: "INS", subj: ["stamen-close"], scene: "zoom", label: "INSERT: the stamen close: ANTHER and FILAMENT (blue labels, plain lines; red traces)", render: (t) => shotStamen(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["anther-grains"], scene: "zoom", label: "INSERT: the anther close, yellow pollen grains on it: POLLEN GRAINS (blue label)", render: (t) => shotAnther(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: so what's in the very middle?", render: (t) => shotMomoMid(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["pistil-lit"], scene: "zoom", label: "INSERT: the pistil lit, a red trace round it: PISTIL, STIGMA, STYLE (black labels, plain lines)", render: (t) => shotPistil(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["ovary-ovules"], scene: "zoom", label: "INSERT: the ovary cut open, seen through a big magnifying-glass lens on a deep blue ground: OVARY, OVULES (black labels)", render: (t) => shotOvaryLens(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "CU", subj: ["pip"], scene: "zoom", label: "CLOSE-UP: Pip counting: male parts, female parts", render: (t) => shotPipCount(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 27 WIDE: a lily big in the garden, the trio small on the lily bed's edge beside it (Heart: ride a pollen grain!)
const RL = { x: 1180, y: 450, k: 1.12 };
function rideBG(t) { return stageBG("gardenv2", [1500, 620], 1.7, [960, 540], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".15"/>`; }
function shotRideWide(t) { const { x, y, k } = RL; return rideBG(t) + TF(x, y, k, lily53(t, { dust: 1, stemL: 900 })) + TF(560, 900, 1, bed53(1100, { h: 200 }))
  + stageCast("pip", 260, 895, 230, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 520, 898, 240, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("basil", 790, 896, 240, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => { const { x, y, k } = RL, a = LILY53.anth(4); return [x + k * a[0], y + k * a[1]]; };
// 28 MED: the trio tiny on the anther among big yellow pollen grains (ACHOO!): a golden anther hill, pink petals beyond
function antherFloor(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#FCE3EE"/><g filter="url(#stB8)"><ellipse cx="300" cy="300" rx="520" ry="200" fill="#F7B6D0" transform="rotate(-20 300 300)"/><ellipse cx="1650" cy="260" rx="560" ry="210" fill="#F7B6D0" transform="rotate(18 1650 260)"/><ellipse cx="960" cy="120" rx="400" ry="160" fill="#FFFFFF" opacity=".8"/></g>`;
  s += `<path d="M-100 1080 Q-80 760 960 730 Q2000 760 2020 1080Z" fill="url(#e53Anth)" stroke="#8A5A08" stroke-width="10"/><path d="M-60 980 Q960 820 1980 980" stroke="#C98A12" stroke-width="8" fill="none" opacity=".6"/>`;
  const G = [[140, 760, 70], [380, 800, 58], [1530, 790, 62], [1790, 770, 74], [1100, 990, 66], [700, 1000, 60], [1450, 1010, 70], [260, 1010, 64], [1700, 1030, 58]];
  for (const [gx, gy, r] of G) s += TF(gx, gy, 1, grain53(r, { seed: gx }));
  for (let i = 0; i < 10; i++) { const u = (t * .2 + hash(i, 2)) % 1; s += OP(Math.sin(Math.PI * u), TF(200 + 1500 * hash(i, 6), 640 - 380 * u, 1, grain53(14 + 8 * hash(i, 9), { seed: i }))); }
  return s; }
function shotOnAnther(t) { return antherFloor(t) + stageCast("pip", 600, 800, 320, t, { poses: [[0, "surprised"]], look: 2 }) + stageCast("momo", 960, 790, 330, t, { poses: [[0, "surprised"]], look: 0 })
  + stageCast("basil", 1320, 800, 330, t, { flip: true, poses: [[0, "sit"]], look: -2, jump: [[MK("rachoo") - .1, 16]] }) + sfxWord(t, MK("rachoo") - .05, 1480, 420, "ACHOO!", { size: 70, d: 1.4, rot: 8 }); }
// 29 WIDE: the bee lands on the lily (big), pollen grains (and the trio) cling to its hairy body (BZZZ!)
const BEE29 = { x: 1200, y: 470, k: 1.6 };
function shotBeeLand(t) { const a = LA("r103") - .2, u = eo(clamp((t - a) / 1.0)), by = lerp(360, BEE29.y, u), bx = lerp(1500, BEE29.x, u), dust = Math.round(6 + 16 * clamp((t - MK("rstick") + .2) / 1.2));
  let s = `<rect width="1920" height="1080" fill="url(#e53Sky)"/><g filter="url(#stB6)"><ellipse cx="1600" cy="900" rx="500" ry="220" fill="#9FD27A"/></g>` + TF(720, 820, 2.0, lily53(t, { dust: 1, stem: false }));
  s += TF(bx, by, BEE29.k, bee53(t, { fly: u < 1 ? 1 : 0, legs: "land", dust }), u < 1 ? -10 : -4);
  const th = [bx, by - 62 * BEE29.k];
  s += stageCast("pip", th[0] - 80, th[1] + 14, 130, t, { poses: [[0, "surprised"]], shadow: false }) + stageCast("momo", th[0], th[1] + 4, 135, t, { poses: [[0, "surprised"]], shadow: false, jump: [[a + .9, 10], [a + 2.2, 10]] }) + stageCast("basil", th[0] + 80, th[1] + 14, 135, t, { poses: [[0, "surprised"]], shadow: false });
  return s + sfxWord(t, a + .2, 560, 260, "BZZZ!", { size: 76, d: 1.6, rot: -8 }); }
// 30 TWO: Momo and Pip hold on to the bee's hairs in flight (WHOOSH!): the fuzzy thorax close below, the sky streaming past
function shotFlight(t) { let s = `<rect width="1920" height="1080" fill="url(#e53Sky)"/>`;
  for (let i = 0; i < 6; i++) { const x = 2200 - ((t * 900 + i * 420) % 2600); s += `<ellipse cx="${n2(x)}" cy="${150 + 90 * (i % 3)}" rx="200" ry="56" fill="#fff" opacity=".8"/>`; }
  for (let i = 0; i < 8; i++) { const x = 2000 - ((t * 1600 + i * 330) % 2400); s += `<path d="M${n2(x)} ${380 + i * 40} h220" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>`; }
  s += `<ellipse cx="1650" cy="${n2(330 + 30 * Math.sin(t * 50))}" rx="520" ry="120" fill="#E8F6FF" opacity=".45" stroke="#9FBCD0" stroke-width="4" transform="rotate(-14 1650 330)"/>`;
  s += `<ellipse cx="960" cy="1420" rx="1250" ry="560" fill="url(#e53Fuzz)" stroke="#5A3A10" stroke-width="8"/>`;
  for (let i = 0; i < 70; i++) { const x = -40 + i * 29, yTop = 1420 - 560 * Math.sqrt(Math.max(0, 1 - Math.pow((x - 960) / 1250, 2))), w = 8 * Math.sin(t * 9 + i);
    s += `<path d="M${n2(x)} ${n2(yTop + 30)} q${n2(w)} -40 ${n2(w * 1.6 - 8)} -70" stroke="${i % 3 ? "#E9B25A" : "#C98A3A"}" stroke-width="7" fill="none" stroke-linecap="round"/>`; }
  for (const [gx, gy] of [[260, 980], [1560, 960], [1260, 1040], [520, 1050]]) s += TF(gx, gy, 1, grain53(44, { seed: gx }));
  return s + stageCast("momo", 700, 930, 440, t, { poses: [[0, "cheer"]], achieved: true, look: -3 }) + stageCast("pip", 1220, 930, 420, t, { flip: true, poses: [[0, "surprised"]], look: 3 })
    + sfxWord(t, LA("r104") - .1, 1560, 640, "WHOOSH!", { size: 72, d: 1.6, rot: -6 }) + say("r104", 640, 300, t, { maxW: 560 }); }
// 31 WIDE: the second lily: the bee lands; pollen grains rub off its hairs onto the sticky stigma (STICK!)
const L31 = { x: 820, y: 860, k: 2.1 };
function shotSecondLily(t) { const { x, y, k } = L31, sg = [x + k * LILY53.stig[0], y + k * LILY53.stig[1]], a = LA("r105") - .3, u = eo(clamp((t - a) / 1.0)), rub = clamp((t - MK("rrub") + .1) / 1.4);
  let s = `<rect width="1920" height="1080" fill="url(#e53Sky)"/><g filter="url(#stB6)"><ellipse cx="300" cy="200" rx="300" ry="90" fill="#fff"/><ellipse cx="1700" cy="900" rx="420" ry="220" fill="#9FD27A"/></g>` + TF(x, y, k, lily53(t, { stem: false, grainsOn: Math.round(6 * rub) }));
  const bx = lerp(1700, sg[0] + 370, u), by = lerp(200, sg[1] - 30, u);
  s += TF(bx, by, 1.2, bee53(t, { fly: u < 1 ? 1 : 0, legs: "land", dust: Math.round(16 - 8 * rub) }), -4);
  s += TF(sg[0], sg[1], k, stigmaHead53(0, 0, 1, Math.round(6 * rub)));   // the stigma in front of the bee's belly
  for (let i = 0; i < 6; i++) { const d = clamp(rub * 1.6 - i * .12); if (d <= 0 || d >= 1) continue; s += TF(lerp(bx - 300, sg[0] - 20 + i * 8, d), lerp(by + 40, sg[1] - 10, d), 1, grain53(14)); }
  return s + `<!-- stigma ${n2(sg[0])},${n2(sg[1])} -->` + sfxWord(t, MK("rsticky") - .1, 470, 470, "STICK!", { size: 76, d: 1.5, rot: -8 }); }
// 32 MED: the trio stuck on the stigma (big green sticky lobes, glistening drops, pollen grains stuck), laughing
function stigmaFloor(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#FCE3EE"/><g filter="url(#stB8)"><ellipse cx="960" cy="120" rx="900" ry="200" fill="#F7B6D0"/></g>`;
  const L = o.lobes || [[420, 1230, 540], [1100, 1180, 560], [1700, 1280, 500]];
  for (const [cx, cy, r] of L) s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#e53Stig)" stroke="#4E7A1C" stroke-width="10"/>`;
  for (let i = 0; i < 14; i++) { const x = 120 + i * 130, y = 860 + 140 * hash(i, 4); s += `<ellipse cx="${x}" cy="${n2(y)}" rx="${n2(14 + 10 * hash(i, 5))}" ry="${n2(10 + 6 * hash(i, 6))}" fill="#fff" opacity="${n2(.6 + .3 * Math.sin(t * 2 + i))}"/>`; }
  for (const [gx, gy, r] of o.grains || [[200, 900, 52], [700, 930, 46], [1420, 900, 50], [1800, 960, 48], [1000, 1010, 44]]) s += TF(gx, gy, 1, grain53(r, { seed: gx }));
  return s; }
function shotStuck(t) { return stigmaFloor(t) + stageCast("momo", 430, 700, 330, t, { poses: [[0, "surprised"], [LA("r106") + .6, "cheer"], [LA("r106") + 2.4, "sit"]], achieved: true, look: 3 }) + stageCast("pip", 1100, 640, 330, t, { poses: [[0, "surprised"]] })
  + stageCast("basil", 1690, 800, 330, t, { flip: true, poses: [[0, "laughing"]], achieved: true, look: -3 }) + say("r106", 1100, 200, t, { maxW: 560 }); }
// 33 WIDE: the two lilies: the bee's path from the first lily's anther to the second lily's stigma, red-traced: POLLINATION
const TWO = { a: [470, 690, .8], b: [1410, 790, .74] };
function twoLilies(t) { const [ax, ay, ak] = TWO.a, [bx, by, bk] = TWO.b; return plainBackdrop({ c0: "#F4FFEA", c1: "#BFE3A8" }) + `<rect y="960" width="1920" height="120" fill="#9FD27A"/>` + TF(ax, ay, ak, lily53(t, { dust: 1, stemL: 500 })) + TF(bx, by, bk, lily53(t, { ph: 1.4, stemL: 400, grainsOn: 5 })); }
const pathPts = () => { const [ax, ay, ak] = TWO.a, [bx, by, bk] = TWO.b, A = LILY53.anth(1), S = LILY53.stig; return [[ax + ak * A[0], ay + ak * A[1]], [960, 220], [bx + bk * S[0], by + bk * S[1] - 14]]; };
function shotPath(t) { const [p0, pc, p1] = pathPts(), d = `M${n2(p0[0])} ${n2(p0[1])} Q${pc[0]} ${pc[1]} ${n2(p1[0])} ${n2(p1[1])}`, a = MK("rtrans") - .2, u = clamp((t - LA("r107")) / 4.0);
  const q = (s) => [(1 - s) * (1 - s) * p0[0] + 2 * (1 - s) * s * pc[0] + s * s * p1[0], (1 - s) * (1 - s) * p0[1] + 2 * (1 - s) * s * pc[1] + s * s * p1[1]], bp = q(u);
  return twoLilies(t) + (t > a ? redTrace(d, clamp((t - a) / 1.4), 10) : `<path d="${d}" stroke="#2B2147" stroke-width="5" stroke-dasharray="4 18" stroke-linecap="round" fill="none" opacity=".5"/>`)
    + TF(bp[0], bp[1] - 30, .32, bee53(t, { fly: 1, dust: 6, dustR: 10 }), -10 + 30 * (u - .5))
    + chip(t, MK("ranther") - .1, 470, 1000, "FROM THE ANTHER", 44, "#fff", BLUE53) + chip(t, MK("rstigma") - .1, 1410, 1010, "TO THE STIGMA", 44, "#fff", BLACK53)
    + partTag(t, a + .4, 960, 420, "POLLINATION", "pollen grains transferred", "#C2410C", 960, 245, { size: 58 }); }
// 34 MED: the trio wave goodbye to the stigma (a wider stigma floor)
function rideBye(t, o = {}) { const w0 = LA("r108");
  return stigmaFloor(t, { lobes: [[960, 1640, 900]], grains: [[300, 960, 56], [1600, 940, 52], [960, 1040, 48]] }) + stageCast("momo", 560, 900, 360, t, { poses: [[0, "sit"], ...waveOnce(w0 + .1)], look: 2 })
    + stageCast("pip", 960, 880, 350, t, { poses: [[0, "sit"], ...waveOnce(w0 + .3)] }) + stageCast("basil", 1360, 900, 360, t, { flip: true, poses: [[0, "sit"]], look: -2 }); }
// back to size: the trio in the garden beside the lily bed (the shelf slides back)
function shotBack(t) { const wp = [1430, 700], z = 1.45, sp = [1100, 560], c = stageCam(wp, z, sp), a = MK("popmove") + TRX.dur(TRS, "pop");
  return stageBG("gardenv2", wp, z, sp, { blur: 2 }) + CAM(gardenWorld(t, { dish: 1 }), c[0], c[1], c[2])
    + stageCast("pip", 330, 1050, 340, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 960, 1060, 350, t, { poses: [[0, "sit"]], look: 0 }) + stageCast("basil", 1600, 1050, 360, t, { flip: true, poses: [[0, "sit"]], look: -3, jump: [[a + .1, 16]] }); }
const SH_RIDE = () => [
  /* 27 WIDE (the ride opens on its wide): a lily big, the trio small on the bed's edge beside it */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "lily-big"], scene: "ride", label: "WIDE: a lily big in the garden; the trio small on the bed's edge beside it (Heart: shrink down and ride a pollen grain!)", away: 1, render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Sparkle Warp SHRINK in (the transition kit, ../transitions.js): the trio onto an anther */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: shotOnAnther, at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio onto an anther of the lily` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "basil", "momo", "anther-floor"], scene: "ride", label: "MEDIUM: the trio tiny on the anther among big yellow pollen grains (ACHOO!)", away: 1, render: (t) => shotOnAnther(t) + say("r102", 1000, 250, t, { maxW: 520 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["bee-lands", "momo", "pip", "basil"], scene: "ride", label: "WIDE: the bee lands on the flower; pollen grains (and the trio) cling to its hairs (BZZZ!)", away: 1, render: (t) => shotBeeLand(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["momo", "pip", "bee-flight"], scene: "ride", label: "TWO-SHOT: Momo and Pip hold on to the bee's hairs in flight (WHOOSH!)", away: 1, render: (t) => shotFlight(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["second-lily", "stigma"], scene: "ride", label: "WIDE: the second lily: pollen grains rub off the bee onto its sticky stigma (STICK!)", away: 1, render: (t) => shotSecondLily(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "MED", subj: ["momo", "pip", "basil", "stigma-floor"], scene: "ride", label: "MEDIUM: the trio stuck on the sticky stigma, laughing", away: 1, render: (t) => shotStuck(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "WIDE", subj: ["two-lilies-path"], scene: "ride", label: "WIDE: the two lilies; a red trace along the bee's path from the first anther to the second stigma; POLLINATION (label)", render: (t) => shotPath(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "MED", subj: ["momo", "pip", "basil", "bye"], scene: "ride", label: "MEDIUM: the trio wave goodbye to the stigma", away: 1, render: (t) => rideBye(t) + say("r108", 1500, 330, t, { maxW: 520 }) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size in the garden */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => rideBye(t, { bare: 1 }), dst: shotBack, from: [960, 980], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size in the garden` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["momo", "basil", "pip", "garden-back"], scene: "ride", label: "WIDE: back to size: the trio in the garden beside the lily bed", render: (t) => shotBack(t) + HUD(t) },
];
