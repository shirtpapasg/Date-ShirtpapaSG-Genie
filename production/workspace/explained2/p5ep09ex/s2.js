// s2.js: P5 EP9 Explained: ZOOM IN! (Dr Binocs style: the dive from the classroom bench onto the beaker of crushed ice; then one idea at a
// time, lit, red-traced, labelled, each on its own ground: the three states (an ice cube SOLID · water in a glass LIQUID · an empty-looking
// flask, red-traced: GAS: WATER VAPOUR, CANNOT BE SEEN); Momo: spooky!; AB 2.1: the crushed ice gains heat from the warmer surroundings (wiggly
// lines pointing IN); the thermometer close: the reading rises to 0 °C and stays there while the ice is MELTING (the graph draws flat at 0);
// the flat part red-traced: MELTING POINT OF ICE: 0 °C; Pip: stuck at zero!) and THE RIDE ALONG THE THERMOMETER LINE (The Magic School Bus: the
// Bubble Pop shrink into a little cart on the heating graph's line (CLICK-CLACK!); uphill as the ice gains heat (WHOOSH!); Momo: why flat?;
// flat at 0 °C: the ice block beside the track melting (MELTING), it still gains heat but the temperature stays the same; uphill to 100;
// Basil: is it broken? (CLUNK!); flat at 100 °C: the water beside the track boiling, big bubbles all through it (BLOOP-BLOOP!; BOILING pops);
// Pip: flat, up, flat!; the Bubble Pop POP! back to the classroom). Camera moves: the two of the episode.
const TRS = "bubble";   // the SHRINK / POP! transition style (../transitions.js): Bubble Pop, the theme map's style for the water cycle (P5 EP9-14)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));

/* ---------------------------------------------------------------- the classroom bench ---------------------------------------------------------------- */
// the classroom (BG.class56) at world wp, zoom z; a long wooden lab bench top across the frame from y by (the buddies stand on it)
const classBG = (wp, z, blur = 0) => stageBG("class56", wp, z, [960, 540], { blur });
const bench = (by) => `<path d="M-20 ${by} H1940 V1100 H-20Z" fill="#C8955E"/><path d="M-20 ${by} H1940" stroke="#7E4F27" stroke-width="8"/><rect y="${by + 8}" width="1920" height="26" fill="#E0B47E" opacity=".6"/>`
  + [...Array(6)].map((_, i) => `<path d="M${-40 + i * 400} ${by + 40} q200 20 400 0" stroke="#A9703C" stroke-width="4" fill="none" opacity=".5"/>`).join("");

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 WIDE: the trio on the classroom bench by the AB 2.1 set-up (crushed ice in a beaker on a tripod stand, the thermometer in a retort clamp)
const RIG59 = [1180, 960, .78];
function zoomSrc(t) { return classBG([960, 540], 1.0, 0) + bench(880) + TF(RIG59[0], RIG59[1], RIG59[2], iceRig59(t, { T: 0 }))
  + stageCast("pip", 300, 1040, 300, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 560, 1044, 310, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("basil", 1640, 1046, 320, t, { flip: true, poses: [[0, "pointing"]], look: -3 }); }
const zoomPt = () => [RIG59[0], RIG59[1] - (TPH59 + 150) * RIG59[2]];
// 16: the three states, three panels lit one by one on a cream field: SOLID · LIQUID · GAS: WATER VAPOUR (CANNOT BE SEEN), the flask red-traced
const ST59 = [[400, "SOLID", "ice"], [960, "LIQUID", "water"], [1520, "GAS", "water vapour"]];
function shotStates(t, o = {}) { const lit = o.bare ? [1, 1, 1] : [MK("zsolid") - .2, MK("zliquid") - .2, MK("kwvap") - .3].map((a) => clamp((t - a) / .3));
  let s = plainBackdrop({ c0: "#F4FBFF", c1: "#CFE6F6" });
  ST59.forEach(([x, w, sub], i) => { const a = .35 + .65 * lit[i];
    s += OP(a, `<g filter="url(#drop)"><rect x="${x - 250}" y="250" width="500" height="560" rx="34" fill="#FFFFFF" stroke="${["#2F7FD0", "#1F9AB0", "#7A6FA8"][i]}" stroke-width="10"/></g>`
      + TF(x, 720, 1.05, i === 0 ? stateIce59(t) : i === 1 ? stateGlass59(t) : stateFlask59()));
    if (!o.bare) s += chip(t, [MK("zsolid"), MK("zliquid"), MK("kwvap") + 2.2][i] - .1, x, 880, w, 52, "#fff", ["#2F7FD0", "#1F9AB0", "#7A6FA8"][i]) + (i < 2 ? chip(t, [MK("zsolid"), MK("zliquid")][i] + .2, x, 960, sub, 40, P.sun) : ""); });
  if (!o.bare) { const v = MK("kwvap") + 2.2; s += (t > v - .2 ? TF(ST59[2][0], 720, 1.05, redTrace(`M-136 -10 L-46 -256 V-340 H46 V-256 L136 -10 Q136 8 118 8 H-118 Q-136 8 -136 -10Z`, clamp((t - v + .2) / .8), 9, 1.05)) : "")
    + chip(t, v + .3, ST59[2][0], 960, "water vapour: CANNOT BE SEEN", 34, P.sun); }
  return s; }
// 17 CU: Momo peering into the empty-looking flask (her surprised painting after her line), a violet ground of her own
function shotMomoSpooky(t) { return softGround("#4A3A8A", "#7A6AC8", 21) + TF(400, 920, 1.5, stateFlask59()) + chip(t, SCN.zoom.t0, 400, 1010, "water vapour", 44, "#fff", "#7A6FA8")
  + stageCast("momo", 1300, 1430, 1170, t, { flip: true, look: -3, poses: [[0, "surprised"]] }) + sfxWord(t, MK("zspooky") + .1, 760, 300, "OOOH!", { size: 60, d: 1.3, rot: -8 }) + say("z103", 1300, 210, t, { maxW: 560 }); }
// 18: AB 2.1: the crushed ice in its beaker on the tripod, the thermometer held by the retort clamp; wiggly heat lines pointing IN from the warmer
// surroundings (a warm peach ground: the warm room); GAINS HEAT
function shotIceRig(t) { const a = MK("zgain") - .3;
  return softGround("#FFE2C8", "#FFF4E6", 41) + `<rect y="900" width="1920" height="180" fill="#C8955E"/><path d="M0 900 H1920" stroke="#7E4F27" stroke-width="8"/>`
    + TF(980, 960, .92, iceRig59(t, { T: 0 })) + (t > a ? heatIn19(t, 980, 960 - (TPH59 + 14 + 170) * .92, [180, 215, 325, 0, 145, 35], 230, 420, { u: clamp((t - a) / 1.2), w: 12 }) : "")
    + chip(t, MK("zgain") - .1, 1560, 300, "GAINS HEAT", 56, "#fff", "#C2410C") + chip(t, MK("zsurr") - .2, 980, 1010, "from the warmer surroundings", 44, P.sun); }
// 19: the thermometer close (a teal ground): the reading rises to 0 °C and stays there; the graph TEMPERATURE / TIME draws flat at 0; MELTING
function shotRise(t) { const r0 = MK("zrise") - .3, lv = lerp(-8, 0, eio(clamp((t - r0) / 1.4))), th = thClose(t, 430, 560, 34, 0, { span: 10, level: lv, moving: t < r0 + 1.4 ? 1 : 0, lit: t > MK("zstay") ? 1 : 0 });
  const gu = t < r0 ? 0 : t < r0 + 1.4 ? gU59(1) * clamp((t - r0) / 1.4) : gU59(1) + (gU59(2) - gU59(1)) * clamp((t - MK("zstay") + .2) / 2.2);
  return softGround("#12505A", "#1E7A86", 51) + LAB(th.svg) + (t > MK("zstay") - .1 ? redTrace(`M${n2(th.bx - 26)} ${n2(th.Y)} H${n2(th.bx + th.bw + 60)}`, clamp((t - MK("zstay") + .1) / .6), 8, 1) : "")
    + `<g filter="url(#drop)"><rect x="760" y="190" width="760" height="720" rx="30" fill="#FFFDF6"/></g>` + TF(870, 840, .5, graph59(t, { u: gu, labels: true, ls: 64, ns: 80 }))
    + chip(t, MK("zstay") - .1, 1140, 990, "stays at 0 °C while the ice melts", 40, P.sun); }
// 20: the whole graph (a navy ground): the flat part red-traced; MELTING POINT OF ICE: 0 °C
function shotMP(t) { const a = MK("kwmp") - .3;
  return softGround("#1E2A5A", "#33427A", 61) + `<g filter="url(#drop)"><rect x="100" y="130" width="1360" height="900" rx="30" fill="#FFFDF6"/></g>` + TF(250, 960, .95, graph59(t, { u: gU59(2), lit: [1, 0] }))
    + (t > a ? TF(250, 960, .95, redTrace(`M${GP59[1][0]} ${GP59[1][1] - 26} H${GP59[2][0]}`, clamp((t - a) / .8), 9, .95)) : "")
    + chip(t, a + 2.6, 760, 560, "MELTING POINT OF ICE: 0 °C", 46, "#fff", "#C2410C"); }
// 21 CU: Pip, sure now: stuck at zero (his talking painting on his line, pointing after), a big thermometer at 0 °C beside him (a lilac ground)
function shotPipStuck(t) { const th = thClose(t, 1320, 640, 30, 0, { span: 7, level: 0, lit: 1 });
  return softGround("#E6DEFA", "#FFFFFF", 71) + LAB(th.svg) + stageCast("pip", 640, 1430, 1170, t, { look: 2, poses: [[0, "surprised"], [LB("z107") + .15, "pointing"]] })
    + chip(t, MK("zstuck") - .1, 1320, 1000, "0 °C", 56, "#fff", "#1F7A3A") + say("z107", 1100, 230, t, { maxW: 560 }); }
const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the trio on the classroom bench by the AB 2.1 set-up; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "ice-rig"], scene: "zoom", label: "WIDE: the trio on the classroom bench by the crushed ice in a beaker (tripod, retort stand, thermometer); Heart: ZOOM IN!", render: (t) => zoomSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the beaker of crushed ice */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["ice-beaker"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the beaker of crushed ice",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, zoomSrc(t), shotStates(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 1000, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["three-states"], scene: "zoom", label: "INSERT: three panels lit one by one: an ice cube SOLID · water in a glass LIQUID · an empty-looking flask, red-traced: GAS: WATER VAPOUR (CANNOT BE SEEN)", render: (t) => shotStates(t) + HUD(t) },
  { t0: kwCut("z102", "z103", "kwvap"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: I can't see it. Spooky! (peering at the empty-looking flask)", render: (t) => shotMomoSpooky(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["ice-rig-heat"], scene: "zoom", label: "INSERT: the crushed ice in a beaker on a tripod stand, the thermometer in a retort clamp; wiggly heat lines pointing IN: GAINS HEAT from the warmer surroundings", render: (t) => shotIceRig(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["thermo-rise"], scene: "zoom", label: "INSERT: the thermometer close: the reading rises to 0 °C and stays; the graph draws flat at 0; MELTING", render: (t) => shotRise(t) + HUD(t) },
  { t0: kwCut("z105", "z106", "kwmelt"), kind: "INS", subj: ["graph-mp"], scene: "zoom", label: "INSERT: the flat part of the graph red-traced; MELTING POINT OF ICE: 0 °C", render: (t) => shotMP(t) + HUD(t) },
  { t0: kwCut("z106", "z107", "kwmp"), kind: "CU", subj: ["pip"], scene: "zoom", label: "CLOSE-UP: Pip: Um... stuck at zero, until the ice is gone! (a big thermometer at 0 °C beside him)", render: (t) => shotPipStuck(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// the heating graph as a ride track on the classroom whiteboard (world: the graph's axes corner at GO59, scale GK59)
const GO59 = [300, 940], GK59 = .88;
const gScr = (u) => { const [x, y] = gPt59(u); return [GO59[0] + x * GK59, GO59[1] + y * GK59]; };
function shotRideWide(t) { return classBG([960, 540], 1.0, 4) + `<rect width="1920" height="1080" fill="#F4F1E8" opacity=".55"/><g filter="url(#drop)"><rect x="150" y="110" width="1300" height="900" rx="26" fill="#FFFFFF" stroke="#8E9AA8" stroke-width="10"/></g>`
  + TF(GO59[0], GO59[1], GK59, graph59(t, { track: 1 })) + TF(...gScr(0), .34, cart57.back() + cart57.front(0))
  + `<rect y="1010" width="1920" height="70" fill="#C8955E"/>` + stageCast("pip", 1500, 1050, 240, t, { poses: [[0, "surprised"]], look: -2, flip: true }) + stageCast("momo", 1640, 1054, 250, t, { flip: true, poses: [[0, "thinking"]], look: -2 }) + stageCast("basil", 1765, 1056, 250, t, { flip: true, poses: [[0, "pointing"]], look: -2 }); }
const ridePt = () => gScr(0);
// the riders in the cart (EP7's cartRide: origin = the cart floor's middle at (x, y), scale k: riders' height 300 k); ang: the slope (capped)
function cartRide(t, x, y, k, o = {}) { const who = o.who || ["momo", "pip", "basil"], n = who.length, H = 300 * k, sx = n === 2 ? 1.5 : n === 1 ? 1.1 : 2.0; let s = TF(x, y, k * sx, cart57.back(), 0, k);
  who.forEach((w, i) => { const dx = (i - (n - 1) / 2) * (o.gap || (n === 2 ? 190 : 185)) * k; s += stageCast(w, x + dx, y - 14 * k + (o.bob ? 6 * k * Math.sin(t * 9 + i) : 0), H, t, { poses: (o.poses && o.poses[w]) || [[0, "sit"]], look: o.look || 0, shadow: false, flip: w === "basil", ...(o.opts || {}) }); });
  s += TF(x, y, k * sx, cart57.front(o.roll ? t : 0), 0, k); return o.ang ? `<g transform="rotate(${n2(Math.max(-24, Math.min(24, o.ang)))} ${n2(x)} ${n2(y)})">${s}</g>` : s; }
// a close framing of the track: the graph drawn at scale k, the point at u placed at screen (cx, cy); a ground of its own (c0) and graph paper
function trackAt(t, u, k, cx, cy, c0, o = {}) { const [px, py, ang] = gPt59(u);
  const grid = `<g opacity=".25">${[...Array(26)].map((_, i) => `<path d="M${i * 80} 0 V1080" stroke="#fff" stroke-width="2"/>`).join("")}${[...Array(15)].map((_, i) => `<path d="M0 ${i * 80} H1920" stroke="#fff" stroke-width="2"/>`).join("")}</g>`;
  return { s: `<rect width="1920" height="1080" fill="${c0}"/>` + grid + TF(cx - px * k, cy - py * k, k, graph59(t, { track: 1, labels: false, ink: o.ink || "#FFFFFF", lit: o.lit })), ang, at: (uu) => { const [qx, qy] = gPt59(uu); return [cx + (qx - px) * k, cy + (qy - py) * k]; } }; }
// 25 MED: the trio tiny in the cart at the bottom of the line (CLICK-CLACK!), the graph's start big behind
function shotCart(t, o = {}) { const tr = trackAt(t, .02, 2.2, 760, 860, "#2A6A9A");
  return tr.s + chip(t, -1, 1500, 900, "below 0 °C", 46, "#fff", "#2F6FA8")
    + (o.bare ? "" : cartRide(t, 760, 860, .95, { look: 2, bob: 1, roll: 1, ang: tr.ang, poses: { momo: [[0, "surprised"]], pip: [[0, "thinking"]], basil: [[0, "laughing"]] } }) + sfxWord(t, SCN.ride.t0 + 4.6, 1300, 330, "CLICK-CLACK!", { size: 68, d: 1.8, rot: -6 })); }
// a melting ice block beside the track (screen x, y foot; m 0..1 melted), heat lines pointing in
const iceBlock = (t, x, y, k, m) => `<ellipse cx="${x}" cy="${y}" rx="${n2((90 + 120 * m) * k)}" ry="${n2((14 + 10 * m) * k)}" fill="#9FD6F2" stroke="#3E83B5" stroke-width="4" opacity="${n2(.3 + .7 * m)}"/>` + (m < .98 ? TF(x, y - 70 * k * (1 - .5 * m), k * (1 - .6 * m), iceCube20(t, 140, { melt: m })) : "");
// 26 WIDE: the cart climbs the first slope (WHOOSH!); a little ice block beside the track, wiggly heat lines pointing in
function shotUp1(t) { const t0 = LA("r103") - .3, u = lerp(.055, gU59(1), clamp((t - t0) / 3.6)), tr = trackAt(t, u, 1.6, 860, 640, "#5A3A8A"), [cx, cy] = [860, 640];
  return tr.s + iceBlock(t, 1460, 900, 1.2, 0) + heatIn19(t, 1460, 830, [180, 225, 315, 0, 270], 120, 260, { w: 10, u: clamp((t - MK("rgain") + .2) / .8) })
    + cartRide(t, cx, cy, .42, { bob: 1, roll: 1, ang: tr.ang }) + sfxWord(t, MK("rup") + .1, 420, 260, "WHOOSH!", { size: 70, d: 1.4, rot: -8 })
    + chip(t, MK("rgain") - .1, 1460, 1010, "the ice GAINS HEAT", 42, P.sun) + chip(t, MK("rrise") - .2, 520, 980, "temperature rises", 42, "#fff", "#C2410C"); }
// 27 CU: Momo holding on tight in the cart (an orange ground of her own)
function shotMomoFlat(t) { return softGround("#C2541C", "#E8843C", 81) + `<path d="M-40 940 H1960" stroke="#6E5A48" stroke-width="30"/><path d="M-40 940 H1960" stroke="#FFD34D" stroke-width="8"/>` + cartRide(t, 960, 930, 1.9, { who: ["momo"], look: 0, poses: { momo: [[0, "surprised"]] } }) + say("r104", 1500, 260, t, { maxW: 520 }); }
// 28 WIDE: the flat stretch at 0 °C (a cool blue ground), the cart rolling along it; the ice block beside the track melting into water; MELTING
function shotFlat0(t) { const t0 = LA("r105") - .3, u = lerp(gU59(1) + .01, gU59(1) + .45 * (gU59(2) - gU59(1)), clamp((t - t0) / 3.4)), tr = trackAt(t, u, 1.5, 760, 560, "#1F6A6A", { lit: [1, 0] });
  return tr.s + iceBlock(t, 1420, 930, 1.25, clamp((t - t0) / 6)) + cartRide(t, 760, 560, .42, { bob: 1, roll: 1, ang: tr.ang }) + chip(t, MK("rzero") - .1, 760, 360, "0 °C", 56, "#fff", "#1F7A3A") + chip(t, MK("rmelt") - .1, 1420, 1010, "MELTING", 50, "#fff", "#2F6FA8"); }
// 28b INSERT: close on the ice block beside the track (a pale ground): heat lines still going IN, a thermometer beside it still at 0 °C
function shotStill(t) { const th = thClose(t, 1520, 540, 26, 0, { span: 8, level: 0, lit: 1 });
  return softGround("#DDEFFA", "#FFFFFF", 91) + iceBlock(t, 760, 860, 2.0, .55) + heatIn19(t, 760, 760, [180, 215, 270, 325, 0], 190, 400, { w: 12 }) + LAB(th.svg)
    + chip(t, MK("rstill") - .1, 760, 220, "STILL GAINS HEAT", 52, "#fff", "#C2410C") + chip(t, MK("rsame") - .3, 1520, 990, "stays the same: 0 °C", 42, P.sun); }
// 29 WIDE: the cart climbs the second slope to the 100 mark (a warm ground); a beaker of water beside the track warming on a burner
function shotUp2(t) { const t0 = LA("r106") - .3, u = lerp(gU59(2), gU59(3) - .004, clamp((t - t0) / 3.6)), tr = trackAt(t, u, 1.05, 860, 660, "#7A3A2A");
  return tr.s + TF(1500, 1000, .7, boilRig59(t, { flame: "high", T: Math.round(lerp(10, 100, clamp((t - t0) / 3.6))), boil: 0 })) + cartRide(t, 860, 660, .4, { bob: 1, roll: 1, ang: tr.ang, gap: 235 })
    + chip(t, MK("r100") - .2, 700, 150, "up to 100 °C", 48, "#fff", "#C2410C"); }
// 30 TWO: Basil and Pip in the cart on the second flat stretch (CLUNK!), a deep red ground
function shotClunk(t) { return softGround("#5A1E2A", "#8A3A4A", 101) + `<path d="M-40 900 H1960" stroke="#6E5A48" stroke-width="30"/><path d="M-40 900 H1960" stroke="#FFD34D" stroke-width="8"/>`
  + cartRide(t, 960, 890, 1.3, { who: ["pip", "basil"], look: 1, poses: { pip: [[0, "surprised"]], basil: [[0, "surprised"]] } }) + sfxWord(t, MK("rclunk") - .4, 330, 380, "CLUNK!", { size: 76, d: 1.4, rot: -8 }) + say("r107", 1420, 230, t, { maxW: 520 }); }
// 31 WIDE: the flat stretch at 100 °C, the cart rolling along it; the water beside the track BOILING, big bubbles (BLOOP-BLOOP!); BOILING pops
function shotFlat100(t) { const t0 = LA("r108") - .3, u = lerp(gU59(3) + .01, gU59(3) + .35 * (1 - gU59(3)), clamp((t - t0) / 4)), tr = trackAt(t, u, 1.5, 640, 420, "#6A2A6A", { lit: [0, 1] });
  return tr.s + TF(1480, 1050, .62, boilRig59(t, { flame: "high", T: 100, boil: 1 })) + cartRide(t, 640, 420, .42, { bob: 1, roll: 1, ang: tr.ang })
    + sfxWord(t, MK("kwboil") + .4, 1180, 260, "BLOOP-BLOOP!", { size: 58, d: 1.8, rot: 6 }) + chip(t, LA("r108") + .3, 640, 640, "100 °C", 56, "#fff", "#C2410C"); }
// 31b INSERT: the boiling beaker beside the track close (a dark ground): big bubbles from the bottom, all through the water; the thermometer at 100
function shotBubbles(t) { return softGround("#2A1E3A", "#4A3A5A", 111) + TF(820, 1060, .9, boilRig59(t, { flame: "high", T: 100, boil: 1 }))
  + chip(t, MK("rbub") - .1, 1440, 420, "BIG BUBBLES, all through it", 46, "#fff", "#2F6FA8") + chip(t, MK("rsame2") - .3, 1440, 560, "stays the same: 100 °C", 44, P.sun); }
// 32 MED: the trio wave goodbye from the cart (2-3 swings), the whole graph soft behind
function rideBye(t, o = {}) { const w0 = LA("r109") - .2;
  return `<g filter="url(#stB6)"><rect width="1920" height="1080" fill="#FFFDF6"/>${TF(300, 980, 1.1, graph59(t, { track: 1 }))}</g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".15"/>`
    + `<path d="M-40 980 H1960" stroke="#6E5A48" stroke-width="24"/><path d="M-40 1060 H1960" stroke="#6E5A48" stroke-width="24"/>`
    + (o.bare ? "" : cartRide(t, 960, 1000, 1.1, { look: 0, poses: { momo: [[0, "sit"], ...waveOnce(w0 + .1)], pip: [[0, "sit"], ...waveOnce(LB("r109") + .1)], basil: [[0, "sit"], ...waveOnce(w0 + .5)] } })); }
// back to size: the trio on the classroom bench by the whiteboard graph
function shotBack(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return classBG([960, 540], 1.0, 0) + bench(900) + TF(1180, 960, .78, iceRig59(t, { T: 0 }))
    + stageCast("pip", 380, 1050, 300, t, { poses: [[0, "sit"]], look: 3, jump: [[a + .1, 16]] }) + stageCast("momo", 640, 1054, 310, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 1660, 1056, 320, t, { flip: true, poses: [[0, "sit"]], look: -3 }); }
const SH_RIDE = () => [
  /* 24 WIDE (the ride opens on its wide): the heating graph as a ride track on the whiteboard; the cart waiting at its start */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["graph-track", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the heating graph TEMPERATURE (°C) against TIME (MIN) as a ride track; the cart at its start; Heart: shrink down and ride the thermometer reading!", away: 1, render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Bubble Pop SHRINK in (the transition kit, ../transitions.js): the trio into the cart on the line */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotCart(t, { bare: 1 }), at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into the cart on the line` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "cart"], scene: "ride", label: "MEDIUM: the trio tiny in a little cart at the bottom of the line (CLICK-CLACK!)", away: 1, render: (t) => shotCart(t) + say("r102", 1300, 230, t, { maxW: 520 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["slope-1", "cart", "ice-block"], scene: "ride", label: "WIDE: the cart climbs the first slope; an ice block beside the track, heat lines pointing in (WHOOSH!)", away: 1, render: (t) => shotUp1(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "CU", subj: ["momo"], scene: "ride", label: "CLOSE-UP: Momo: Why is it flat now? (holding on tight)", away: 1, render: (t) => shotMomoFlat(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["flat-0", "cart", "ice-melting"], scene: "ride", label: "WIDE: the flat stretch at 0 °C; the ice block beside the track melting into water; MELTING", away: 1, render: (t) => shotFlat0(t) + HUD(t) },
  { t0: gapCut("r105", "r105b"), kind: "INS", subj: ["ice-still-gains"], scene: "ride", label: "INSERT: close on the melting ice: heat lines still going in; a thermometer beside it stays at 0 °C", away: 1, render: (t) => shotStill(t) + HUD(t) },
  { t0: gapCut("r105b", "r106"), kind: "WIDE", subj: ["slope-2", "cart", "water-warming"], scene: "ride", label: "WIDE: the cart climbs the second slope to the 100 mark; the water beside the track warming", away: 1, render: (t) => shotUp2(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "TWO", subj: ["basil", "pip", "cart"], scene: "ride", label: "TWO-SHOT: Basil and Pip on the second flat stretch (CLUNK!): Flat again! Is it broken?", away: 1, render: (t) => shotClunk(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "WIDE", subj: ["flat-100", "cart", "boiling"], scene: "ride", label: "WIDE: the flat stretch at 100 °C; the water beside the track boiling, big bubbles (BLOOP-BLOOP!); BOILING", render: (t) => shotFlat100(t) + HUD(t) },
  { t0: kwCut("r108", "r108b", "kwboil"), kind: "INS", subj: ["boil-bubbles"], scene: "ride", label: "INSERT: the boiling beaker close: big bubbles from the bottom, all through the water; the thermometer stays at 100 °C", away: 1, render: (t) => shotBubbles(t) + HUD(t) },
  { t0: gapCut("r108b", "r109"), kind: "MED", subj: ["pip", "momo", "basil", "bye"], scene: "ride", label: "MEDIUM: the trio wave goodbye from the cart: Flat, up, flat! Time to go!", away: 1, render: (t) => rideBye(t) + say("r109", 960, 260, t, { maxW: 560 }) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size on the classroom bench */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => rideBye(t, { bare: 1 }), dst: shotBack, from: [960, 860], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the classroom bench` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "class-back"], scene: "ride", label: "WIDE: back to size: the trio on the classroom bench", render: (t) => shotBack(t) + HUD(t) },
];
