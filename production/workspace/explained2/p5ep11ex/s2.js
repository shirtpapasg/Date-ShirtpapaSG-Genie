// s2.js: P5 EP11 Explained: ZOOM IN! (Dr Binocs style: the dive from the HDB corridor onto a wet school shirt on the laundry pole; then one
// idea at a time, each on its own ground: the wet patch shrinks: the water EVAPORATES, LIQUID WATER into WATER VAPOUR; the patch almost gone,
// a dashed outline in the air beside it (never dots): WATER VAPOUR (CANNOT BE SEEN), the water SEEMS TO DISAPPEAR; Basil: not gone, in the
// air!; a shallow dish of water, its top surface lit: AT THE EXPOSED SURFACE, AT ANY TEMPERATURE (TEMPERATURE and SURFACE pop); a boiling
// beaker: BOILING IS DIFFERENT, ONLY AT 100 °C, ALL THROUGH THE WATER) and THE RIDE ON THE PUDDLE (The Magic School Bus: the Bubble Pop
// shrink onto a fallen leaf by a puddle on the school field; the trio sail the leaf boat (SPLOSH!); Momo: Ahoy! Sunny and breezy today!; the
// water at the surface GAINS HEAT FROM THE WARM SURROUNDINGS (wiggly heat arrows from the sun-warmed air and ground into the surface) and
// EVAPORATES (a dashed outline rising off it); Pip: the puddle's edge is moving in! (the edge creeps in, the damp ring stays dark); a GUST OF
// WIND (WHOOSH!), EVEN FASTER (WIND pops); MARK SENTENCE CARD 1 (Pip); the leaf runs aground on the damp mud (BUMP!); Basil: abandon ship!;
// Pip: it never boiled! Time to go!; the Bubble Pop POP! back to the school field). Camera moves: the two of the episode.
const TRS = "bubble";   // the SHRINK / POP! transition style (../transitions.js): Bubble Pop, the theme map's style for the water cycle (P5 EP9-14)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 WIDE: the corridor: the laundry poles in the middle, the wet school shirts on them; the trio either side (the towel tower out of frame)
const ZR = [960, 930, .95];   // the rack: x, y (feet), scale
const zRack = (t) => TF(ZR[0], ZR[1], ZR[2], poleRack511(t, { w: 900, h: 560, sk: .78, shirts: [[-260, 1, 0], [20, 1, 1.3], [290, .9, 2.1]] }));
function zoomSrc(t) { return corW() + zRack(t)
  + stageCast("pip", 260, 1050, 330, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 470, 1056, 340, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("basil", 1680, 1060, 370, t, { flip: true, poses: [[0, "pointing"]], look: -3 }); }
// the zoom point: the middle shirt's wet lower half
const zoomPt = () => [ZR[0] + 20 * ZR[2], ZR[1] + (-560 - 10 + 300 * .78) * ZR[2]];
// 16: the shirt close (the cloth fills the frame): the wet patch shrinks; LIQUID WATER -> WATER VAPOUR; EVAPORATION pops
function shotPatch(t, o = {}) { const a = LA("z102") - .2, p = o.bare ? .9 : lerp(.9, .5, eio(clamp((t - a) / 5.2)));
  let s = shirtClose511(t, { patch: p, cx: 800, cy: 640 });
  if (o.bare) return s;
  return s + chip(t, MK("zliquid") - .1, 420, 980, "LIQUID WATER", 48, "#fff", "#2F6FA8")
    + (t >= MK("zvap") - .3 ? LAB(OP(clamp((t - MK("zvap") + .3) / .25), `<path d="M680 980 H880" stroke="${P.ink}" stroke-width="10" stroke-linecap="round"/><path d="M860 958 L896 980 L860 1002" fill="none" stroke="${P.ink}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`)) : "")
    + chip(t, MK("zvap") - .1, 1160, 980, "WATER VAPOUR", 48, P.sun); }
// 17: the shirt on its pole, its wet patch almost gone; a dashed outline in the air beside it (nothing drawn inside: it cannot be seen)
function shotSeen(t) { const a = LA("z103") - .1, w = lerp(.55, .2, eio(clamp((t - a) / 3.5))), d = `M980 330 Q1280 250 1540 340 Q1640 580 1520 850 Q1250 940 1000 830 Q900 580 980 330Z`;
  return corCU(1200, 640, 1.7, 6) + `<rect width="1920" height="1080" fill="#20304A" opacity=".25"/>` + `<path d="M-20 150 H1940" stroke="#A98A4A" stroke-width="30"/><path d="M-20 146 H1940" stroke="url(#e511Bam)" stroke-width="24"/>`
    + TF(620, 130, 1.85, shirt511(t, { wet: w, ph: .5 }))
    + vapourZone510(t, d, { u: clamp((t - MK("zseen") + .6) / .8), w: 10 })
    + chip(t, MK("zseen") - .2, 1260, 540, "WATER VAPOUR", 48, P.sun) + chip(t, MK("zseen") + .1, 1260, 640, "(CANNOT BE SEEN)", 40, "#fff", "#C2410C")
    + chip(t, MK("zdis") - .1, 1260, 980, "SEEMS TO DISAPPEAR", 44, "#fff", "#5A4A9A"); }
// 18 CU: Basil pointing at the air (his talking painting on his line, pointing after); a dashed outline drifting by him (a deep blue ground)
function shotBasilAir(t) { return softGround("#1E3A6A", "#2F5A9A", 131) + vapourZone510(t, `M120 200 Q520 60 820 220 Q960 520 760 820 Q420 940 160 780 Q20 480 120 200Z`, { w: 9 })
  + chip(t, MK("zair") - .1, 470, 930, "IN THE AIR", 50, P.sun)
  + stageCast("basil", 1300, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "pointing"], [LA("z103b") - .15, "sit"], [LB("z103b") + .1, "pointing"]] }) + say("z103b", 900, 220, t, { maxW: 560 }); }
// 19: a shallow dish of water on a bench (a warm cream ground): its top surface lit white: AT THE EXPOSED SURFACE; three thermometers (cool,
// warm, hot): AT ANY TEMPERATURE; TEMPERATURE and SURFACE pop (the shelf in)
const benchTop = (by, c = "#C8955E") => `<path d="M-20 ${by} H1940 V1100 H-20Z" fill="${c}"/><path d="M-20 ${by} H1940" stroke="#7E4F27" stroke-width="8"/>`;
function shotDish(t) { const s0 = MK("kwsurf") - .3, lit = clamp((t - s0) / .5), DX = 820, DY = 1000, DK = 1.55;
  return softGround("#FFF0D6", "#FFFFFF", 141) + benchTop(960) + TF(DX, DY, DK, dish511(t, { lit }))
    + [[-5, 300], [25, 420], [60, 540]].map(([T0, x], i) => TF(1380 + i * 150, 900, .52, thermoE18(t, { T: T0, k: .52 }))).join("")
    + chip(t, MK("zany") - .1, 1530, 980, "AT ANY TEMPERATURE", 40, "#fff", "#C2410C")
    + (lit > 0 ? LAB(OP(lit, `<path d="M${DX} ${DY - 150} L${DX} ${DY - 250}" stroke="${P.ink}" stroke-width="6"/><circle cx="${DX}" cy="${DY - 105}" r="10" fill="${P.ink}"/>`)) : "")
    + chip(t, s0 + .2, DX, DY - 300, "AT THE EXPOSED SURFACE", 42, "#fff", "#1F7A3A"); }
// 20: a beaker of water boiling over a flame (a dark slate ground): BOILING IS DIFFERENT; ONLY AT 100 °C; ALL THROUGH THE WATER (bubbles
// rising from the bottom, red-traced)
function shotBoil(t) { const cx = 640, by = 1010, k = 1.3, a = MK("zall") - .3, top = by - BH59 * k;
  return softGround("#26303E", "#3A4656", 151) + boilClose59(t, cx, by, k, { mist: .4 })
    + (t > a ? redTrace(`M${n2(cx - 165 * k)} ${n2(by - 40 * k)} H${n2(cx + 165 * k)} V${n2(top + 120 * k)} H${n2(cx - 165 * k)}Z`, clamp((t - a) / .8), 9, 1) : "")
    + chip(t, MK("zboil") - .1, 1340, 300, "BOILING IS DIFFERENT", 46, P.sun) + chip(t, MK("z100") - .2, 1340, 560, "ONLY AT 100 °C", 52, "#fff", "#C2410C")
    + chip(t, MK("zall") - .1, 1340, 760, "ALL THROUGH THE WATER", 42, "#fff", "#2F6FA8") + TF(1700, 960, .7, adultBadge59()); }
const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the corridor; the laundry poles, the wet shirts; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "shirts-pole"], scene: "zoom", label: "WIDE: the HDB corridor; the laundry poles with the wet school shirts; the trio either side; Heart: ZOOM IN!", render: (t) => zoomSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the wet patch of a school shirt */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["shirt-patch"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the wet patch of a school shirt on the pole",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, zoomSrc(t), shotPatch(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 1000, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["shirt-patch"], scene: "zoom", label: "INSERT: the shirt close: the wet patch shrinks; LIQUID WATER -> WATER VAPOUR (EVAPORATION pops)", render: (t) => shotPatch(t) + HUD(t) },
  { t0: kwCut("z102", "z103", "kwevap"), kind: "INS", subj: ["shirt-air"], scene: "zoom", label: "INSERT: the shirt on its pole, the wet patch almost gone; a dashed outline in the air: WATER VAPOUR (CANNOT BE SEEN), SEEMS TO DISAPPEAR", render: (t) => shotSeen(t) + HUD(t) },
  { t0: gapCut("z103", "z103b"), kind: "CU", subj: ["basil"], scene: "zoom", label: "CLOSE-UP: Basil: But it's not gone. It's in the air! (a dashed outline drifting by him)", render: (t) => shotBasilAir(t) + HUD(t) },
  { t0: gapCut("z103b", "z104"), kind: "INS", subj: ["dish-surface"], scene: "zoom", label: "INSERT: a shallow dish of water, its top surface lit: AT THE EXPOSED SURFACE; three thermometers: AT ANY TEMPERATURE (TEMPERATURE, SURFACE pop)", render: (t) => shotDish(t) + HUD(t) },
  { t0: kwCut("z104", "z105", "kwsurf"), kind: "INS", subj: ["boiling"], scene: "zoom", label: "INSERT: a beaker boiling: BOILING IS DIFFERENT, ONLY AT 100 °C, ALL THROUGH THE WATER (red-traced); ASK AN ADULT", render: (t) => shotBoil(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 21 WIDE: the school field: a puddle on the grass, a fallen leaf at its edge (it becomes the boat); the trio by it
const PUD = [1000, 860, 520, 120], RLEAF = [760, 860];
function shotRideWide(t) { return field511(t, { hz: 520 }) + puddle511(t, PUD[0], PUD[1], PUD[2], PUD[3], {}) + TF(RLEAF[0], RLEAF[1], .28, leafBoat511(t, 1))
  + stageCast("pip", 260, 1010, 330, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 1500, 1016, 340, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + stageCast("basil", 1700, 1040, 360, t, { flip: true, poses: [[0, "pointing"]], look: -3 }); }
const ridePt = () => [RLEAF[0], RLEAF[1] - 6];
// the riders on the leaf boat (origin = the deck's middle at (x, y), scale k: riders' height 300 k)
function leafRide(t, x, y, k, o = {}) { const who = o.who || ["momo", "pip", "basil"], n = who.length, H = 300 * k, bob = 8 * k * Math.sin(t * 2.2), yy = y + bob, tilt = o.tilt || 0;
  let s = TF(x, y, k * (n === 1 ? .6 : n === 2 ? .8 : 1), leafBoat511(t, 1));
  who.forEach((w, i) => { const dx = (i - (n - 1) / 2) * (o.gap || 200) * k; s += stageCast(w, x + dx, yy + 4 * k + dx * tilt, H, t, { poses: (o.poses && o.poses[w]) || [[0, "sit"]], look: o.look || 0, shadow: false, flip: w === "basil", ...(o.opts || {}) }); });
  return s; }
// the big puddle at the riders' size: the far field low behind it; the water filling the lower frame
const bigPud = (t, o = {}) => field511(t, { hz: 360, gust: o.gust || 0, sunX: o.sunX, sunY: o.sunY }) + puddle511(t, 960, 900, 1500, 420, { edge: o.edge === undefined ? 1 : o.edge, gust: o.gust || 0 });
// 22 MED: the trio tiny on the leaf boat on the puddle in the sun (SPLOSH! as it lands); Momo: Ahoy!
function shotSail(t, o = {}) { let s = bigPud(t);
  if (o.bare) return s + TF(900, 800, .9, leafBoat511(t, 1));
  return s + leafRide(t, 900, 800, .95, { look: 2, poses: { momo: [[0, "sit"]], pip: [[0, "surprised"]], basil: [[0, "thinking"]] } })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .05, 1460, 560, "SPLOSH!", { size: 62, d: 1.3, rot: -6 }) + chip(t, MK("rsun") - .2, 560, 470, "SUNNY", 46, P.sun); }
// 23 WIDE: the puddle's surface close (a hot orange sky): wiggly heat arrows from the sun-warmed air and the warm ground INTO the surface;
// GAINS HEAT FROM THE WARM SURROUNDINGS; a dashed outline rising off the surface: EVAPORATES; the leaf small at the left
const SURF = 640;
function shotGains(t) { const g = MK("rgains") - .3, e = MK("revap") - .3;
  return `<rect width="1920" height="${SURF + 10}" fill="#FFB070"/><circle cx="1100" cy="140" r="230" fill="url(#e511Sun)"/><circle cx="1100" cy="140" r="80" fill="#FFF3A0"/>`
    + `<rect y="${SURF}" width="1920" height="${1080 - SURF}" fill="url(#e511Pud)"/><path d="M0 ${SURF} H1920" stroke="#3E6E9A" stroke-width="8"/>`
    + [...Array(6)].map((_, i) => `<path d="M${n2(((t * 40 + i * 340) % 2200) - 200)} ${SURF + 60 + i * 60} q40 -10 80 0 t80 0" stroke="#FFFFFF" stroke-width="5" fill="none" opacity=".55"/>`).join("")
    + [[1300, 280, 1420, SURF - 10], [1100, 300, 1100, SURF - 10], [900, 280, 800, SURF - 10]].map(([x0, y0, x1, y1], i) => heatLine19(t, x0, y0, x1, y1, { w: 13, u: clamp((t - g) / .8 - i * .15), ph: i })).join("")
    + vapourZone510(t, `M300 ${SURF - 20} Q260 400 380 250 Q560 140 700 260 Q760 420 720 ${SURF - 20}Z`, { u: clamp((t - e) / .8), w: 9 })
    + TF(240, SURF + 70, .32, leafRide(t, 0, 0, 1, { look: 3 }))
    + chip(t, g + .1, 1120, 760, "GAINS HEAT", 50, "#fff", "#C2410C") + chip(t, MK("rwarm") - .1, 1120, 870, "FROM THE WARM SURROUNDINGS", 40, P.sun)
    + chip(t, e + .2, 520, 120, "EVAPORATES", 50, "#fff", "#5A4A9A"); }
// 24 CU: Pip at the leaf's edge, the puddle's edge creeping in behind him (the damp ring stays dark): THE EDGE MOVES IN
function shotEdge(t) { const a = SCN.ride.t0, u = clamp((t - LA("r104") + .3) / 3.2), e = lerp(1, .72, eio(u));
  return `<rect width="1920" height="1080" fill="#8A7450"/>` + puddle511(t, 620, 640, 1200, 760, { edge: e }) + `<rect width="1920" height="1080" fill="#FFE2C0" opacity=".1"/>`
    + chip(t, MK("redge") - .1, 380, 940, "THE EDGE MOVES IN", 46, P.sun)
    + stageCast("pip", 1320, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "surprised"], [LA("r104") - .15, "sit"], [LB("r104") + .1, "surprised"]] }) + say("r104", 760, 300, t, { maxW: 620 }); }
// 25 WIDE: a gust of wind (WHOOSH!): the grass bends, ripples race across the puddle; the leaf boat speeds along; EVEN FASTER (WIND pops)
function shotGust(t) { const g0 = LA("r105") - .2, gust = clamp((t - g0) / .4), sx = 760 + 260 * eio(clamp((t - g0) / 4));
  return bigPud(t, { gust, edge: .9 }) + leafRide(t, sx, 820, .8, { look: 2, poses: { momo: [[0, "surprised"]], pip: [[0, "surprised"]], basil: [[0, "surprised"]] } })
    + sfxWord(t, g0 + .05, 1460, 640, "WHOOSH!", { size: 72, d: 1.4, rot: -6 }) + chip(t, MK("rfaster") - .1, 1300, 1000, "EVEN FASTER", 50, "#fff", "#2F6FA8"); }
// 26 TWO: the leaf run aground on the damp mud at the puddle's shrunken edge (BUMP!), tilted; Basil and Momo on it; Basil: abandon ship!
function shotAground(t) { const b0 = gapCut("m101", "r106") + .2;
  return field511(t, { hz: 330 }) + `<path d="M-20 600 Q600 560 1940 620 V1100 H-20Z" fill="#7E6A48"/><path d="M-20 600 Q600 560 1940 620" stroke="#5E4A2E" stroke-width="6" fill="none"/>`
    + puddle511(t, 1750, 900, 520, 200, { edge: .7 }) + TF(860, 900, 1.15, `<g transform="rotate(-6)">${leafBoat511(t, 1)}</g>`)
    + stageCast("momo", 640, 910, 480, t, { look: 3, poses: [[0, "surprised"]] }) + stageCast("basil", 1040, 896, 500, t, { look: 3, poses: [[0, "pointing"], [LA("r106") - .15, "sit"], [LB("r106") + .1, "pointing"]] })
    + sfxWord(t, b0, 1450, 380, "BUMP!", { size: 66, d: 1.1, rot: 8 }) + say("r106", 760, 180, t, { maxW: 560 }); }
// 27 MED: the trio on the dry mud by the leaf, the puddle shrunk behind them; Pip: it never boiled! (NEVER BOILED); the trio wave goodbye
function shotShore(t, o = {}) { const w0 = LB("r107") + .1;
  let s = field511(t, { hz: 400, sunX: 380, sunY: 150 }) + `<path d="M-20 640 Q900 600 1940 660 V1100 H-20Z" fill="#8A7450"/>` + puddle511(t, 1300, 860, 700, 170, { edge: .55 }) + TF(1460, 870, .7, leafBoat511(t, 1));
  if (o.bare) return s;
  return s + stageCast("momo", 420, 1000, 400, t, { look: 3, poses: [[0, "sit"], ...waveOnce(w0 - .3)] }) + stageCast("pip", 760, 1010, 390, t, { look: 3, poses: [[0, "sit"], ...waveOnce(w0)] }) + stageCast("basil", 1080, 1016, 420, t, { flip: true, look: -2, poses: [[0, "sit"], ...waveOnce(w0 + .3)] })
    + chip(t, MK("rboiled") - .1, 1450, 420, "NEVER BOILED", 46, "#fff", "#C2410C") + say("r107", 760, 260, t, { maxW: 560 }); }
// back to size: the trio by the puddle on the school field, the puddle smaller now
function shotBack(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return field511(t, { hz: 520 }) + puddle511(t, PUD[0], PUD[1], PUD[2], PUD[3], { edge: .62 }) + TF(RLEAF[0] + 60, RLEAF[1] + 20, .28, leafBoat511(t, 1))
    + stageCast("pip", 300, 1020, 330, t, { poses: [[0, "sit"]], look: 3, jump: [[a + .1, 16]] }) + stageCast("momo", 560, 1026, 340, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 1680, 1040, 360, t, { flip: true, poses: [[0, "sit"]], look: -3 }); }
const SH_RIDE = () => [
  /* 21 WIDE (the ride opens on its wide): the school field, a puddle, a fallen leaf at its edge; Heart: shrink down and sail! */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["puddle", "leaf", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the school field; a puddle on the grass, a fallen leaf at its edge; the trio by it; Heart: shrink down and sail across a puddle!", away: 1, render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Bubble Pop SHRINK in (the transition kit, ../transitions.js): the trio onto the leaf, the boat */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotSail(t, { bare: 1 }), at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio onto the leaf boat on the puddle` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "leaf-boat"], scene: "ride", label: "MEDIUM: the trio tiny on the leaf boat on the puddle in the sun (SPLOSH!); Momo: Ahoy! Sunny and breezy today!", away: 1, render: (t) => shotSail(t) + say("r102", 1000, 230, t, { maxW: 520 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["surface-heat", "leaf-boat"], scene: "ride", label: "WIDE: the puddle's surface: wiggly heat arrows from the warm surroundings into the surface; GAINS HEAT; a dashed outline rising: EVAPORATES", render: (t) => shotGains(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "CU", subj: ["pip"], scene: "ride", label: "CLOSE-UP: Pip: Um... the puddle's edge is moving in! (the edge creeping in behind him)", away: 1, render: (t) => shotEdge(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["gust", "leaf-boat"], scene: "ride", label: "WIDE: a gust of wind (WHOOSH!): the grass bends, ripples race, the leaf speeds; EVEN FASTER (WIND pops)", render: (t) => shotGust(t) + HUD(t) },
];
const SH_RIDE2 = () => [
  { t0: gapCut("m101", "r106"), kind: "TWO", subj: ["basil", "momo", "leaf-aground"], scene: "ride", label: "TWO-SHOT: the leaf run aground on the damp mud (BUMP!); Basil: We've run aground. Abandon ship!", away: 1, render: (t) => shotAground(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "shore"], scene: "ride", label: "MEDIUM: the trio on the dry mud, the puddle shrunk behind; Pip: And it never boiled! Time to go! (NEVER BOILED); the trio wave", away: 1, render: (t) => shotShore(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size on the school field */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotShore(t, { bare: 1 }), dst: shotBack, from: [760, 860], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the school field` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "field-back"], scene: "ride", label: "WIDE: back to size: the trio by the puddle, smaller now", render: (t) => shotBack(t) + HUD(t) },
];
