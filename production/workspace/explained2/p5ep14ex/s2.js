// s2.js: P5 EP14 Explained: ZOOM IN! (first the clue: two potted plants, one left without water drooping (its leaves hang but stay green), one
// upright; the drooping one watered (the can pours), its roots red-traced in the damp soil as they ABSORB the water, a clock card A FEW HOURS
// LATER and it stands up again; then the Help Desk wide, the dive onto the celery stalk (MOVE 1), the stalk cut across under a magnifying glass
// (the knife on its board: ASK AN ADULT), little red dots in a ring, red-traced; one dot close: WATER-CARRYING TUBES and TRANSPORT SYSTEM pop;
// the tube seen along its length, water and mineral salts moving up (MINERAL SALTS pops); Pip: like tiny drinking straws? (a juice box beside
// him); the stalk cut lengthwise: red lines up into the leaves) and THE RIDE UP A WATER-CARRYING TUBE (The Magic School Bus: the Bubble Pop
// shrink into the damp soil by a root (SQUELCH!); the root absorbs the water and mineral salts (SLURP!); up a water-carrying tube through the stem
// (WHOOSH!); out along the veins into a leaf and a petal; Basil and Momo on a petal: tubes go everywhere; the whole plant glowing along its tubes;
// Pip: all parts, time to go!; the Bubble Pop POP! back to the Help Desk). Camera moves: the two of the episode. MARK SENTENCE CARD 1 (Pip)
// follows the lengthwise cut (s3.js msCard(0)).
const TRS = "bubble";   // the SHRINK / POP! transition style (../transitions.js): Bubble Pop, the theme map's style for water (P5 EP9-14)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
// a round picture panel (screen units): a white rim, the picture clipped inside
const roundPanel = (x, y, r, inner, bgc, id) => `<g filter="url(#drop)"><circle cx="${x}" cy="${y}" r="${r}" fill="${bgc}"/></g><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="9"/>`;

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 14: the clue (a pale green ground, a bench): LEFT WITHOUT WATER (drooping, still green) | WATERED (upright)
function shotPots(t) { const a = LA("z101") + .5;
  return softGround("#DDF2E0", "#FFFFFF", 141) + tableTop(900, "#C8955E") + TF(560, 905, 1.3, potPlant513(t, { droop: .85 })) + TF(1320, 905, 1.3, potPlant513(t, { wet: 1, ph: 1 }))
    + chip(t, a, 560, 330, "LEFT WITHOUT WATER", 44, "#fff", "#7A4A1E") + chip(t, a + .3, 1320, 330, "WATERED", 44, "#fff", "#2F78B8")
    + chip(t, MK("zdroop") - .1, 560, 990, "IT DROOPS", 46, P.sun); }
// 15: the drooping plant watered (the can pours), a round panel beside it: the soil cut away, the roots red-traced as they absorb the water
// (blue drops moving in); then the clock card A FEW HOURS LATER, and the plant stands up again
const CLOCK514 = (t, t0) => t < t0 ? "" : LAB(TF(560, 190, spring(t, t0, .45), `<g filter="url(#drop)"><rect x="-290" y="-70" width="580" height="140" rx="30" fill="#FFFDF6" stroke="${P.ink}" stroke-width="6"/></g>`
  + `<g transform="translate(-210 0)"><circle r="48" fill="#fff" stroke="${P.ink}" stroke-width="7"/><path d="M0 0 V-32" stroke="${P.ink}" stroke-width="7" stroke-linecap="round" transform="rotate(${n2((t - t0) * 240)})"/><path d="M0 0 H22" stroke="${P.ink}" stroke-width="7" stroke-linecap="round"/></g>`
  + T(60, 14, "A FEW HOURS LATER", 40, P.ink, { w: 700 })));
function shotWater(t) { const p0 = LA("z102") - .4, pour = clamp((t - p0) / .3) * (1 - clamp((t - p0 - 2.4) / .3)), h0 = MK("zhours") - .2, up = eio(clamp((t - h0 - .5) / 1.4)), r = MK("kwabs") - .5;
  const rootsIn = TF(0, -150, 1.1, `<rect x="-440" y="290" width="880" height="420" fill="#4E3420"/>` + flowerPlant514(t, { flow: clamp((t - p0 - .6) / .6) }) + `<g>${FPROOTS514.map((d, i) => hiTrace514(d, clamp((t - r - i * .08) / .6), 7, 1, "#3E9BEA", "#fff")).join("")}</g>`);
  let s = softGround("#8FC0E6", "#B5D8F2", 151) + tableTop(940, "#C8955E") + TF(500, 945, 1.35, potPlant513(t, { droop: .85 * (1 - up), wet: t > p0 + .8 ? 1 : 0 }));
  if (pour > 0) s += OP(pour, TF(230, 560, 1.1, canV3(t, { tilt: 32 })) + streamV3(t, 437, 552, 500, 700, pour, 16));   /* quality pass (pour rule): tipped further, the stream leaves the rose, the can's lowest outlet, and curves down */
  return s + roundPanel(1240, 560, 300, `<rect x="900" y="200" width="700" height="760" fill="#BFE3FF"/>` + TF(1240, 560, 1, rootsIn), "#BFE3FF", "rt514")
    + LAB(OP(clamp((t - r) / .3), `<path d="M1000 890 L1085 690" stroke="${P.ink}" stroke-width="6"/><circle cx="1085" cy="690" r="9" fill="${P.ink}"/>`)) + chip(t, r, 1000, 920, "ROOTS", 42, "#fff", "#7A4A1E")
    + CLOCK514(t, h0); }
// 16 WIDE: the Help Desk: the trio look at the celery glass (Pip points); Heart: So how does it get up there? ZOOM IN!
function zoomSrc(t) { return deskWide(t, { pp: [[0, "pointing"]], mp: [[0, "surprised"]], bp: [[0, "thinking"]] }); }
const zoomPt = () => [CEL.x, deskTop - 150];
// 17: the stalk cut across (a pale ground, a board): the knife on its board (ASK AN ADULT); the cut piece; a magnifying glass over it: little red
// dots in a ring (red-traced round the ring)
function shotLens(t, o = {}) { const g = MK("zglass") - .3, k = o.bare ? 1 : spring(t, g, .5), rr = MK("zring") - .1;
  let s = softGround("#EEF7E4", "#FFFFFF", 171) + tableTop(860, "#E2C9A0") + TF(420, 960, 1.05, knife514()) + TF(470, 800, .55, celeryCut514(t, {}));
  if (!o.bare) { const k0 = t < g ? 1 : 1 + .06 * Math.sin(clamp((t - g) / .5) * Math.PI); s += TF(1180 + 10 * Math.sin(t * .9), 500 + 7 * Math.sin(t * .7 + 1), k0, lens514(330, TF(0, 20, 2.0, celeryCut514(t, {}) + hiTrace514(cutRingD514(), clamp((t - rr) / .8), 5))))
    + chip(t, MK("zcut") - .1, 470, 600, "CUT ACROSS", 46, "#fff", "#1F7A3A") + chip(t, MK("zdots") - .1, 1180, 950, "LITTLE RED DOTS, IN A RING", 42, P.sun); return s; }
  if (o.bare) return s + TF(1180, 500, 1, lens514(330, TF(0, 20, 2.0, celeryCut514(t, {}))));
  s += (k > 0 ? TF(1180, 500, k, lens514(330, TF(0, 20, 2.0, celeryCut514(t, {}) + hiTrace514(cutRingD514(), clamp((t - rr) / .8), 5)))) : "")
    + chip(t, MK("zcut") - .1, 470, 600, "CUT ACROSS", 46, "#fff", "#1F7A3A") + chip(t, MK("zdots") - .1, 1180, 950, "LITTLE RED DOTS, IN A RING", 42, P.sun);
  return s; }
// 18: one dot close (a deep green ground): the end of one water-carrying tube, water moving up in it; the ring small at the left with that dot
// circled; WATER-CARRYING TUBE (a label on a line), then TRANSPORT SYSTEM (WATER-CARRYING TUBES and TRANSPORT SYSTEM pop low and right)
function shotDot(t) { const l1 = MK("kwwct") + 2.6, l2 = MK("kwts") + .2, [px, py] = CUTPTS514[6];
  return softGround("#1F5A3A", "#2F7A4E", 181) + TF(760, 540, 1, tubeEnd514(t, 270, { red: 1 }))
    + TF(250, 230, .8, `<g filter="url(#dropS)"><circle r="150" fill="#FFFDF6"/></g>` + TF(0, 30, .9, celeryCut514(t, {})) + `<circle cx="${n2(px * .9)}" cy="${n2(30 + py * .9)}" r="22" fill="none" stroke="#2B2147" stroke-width="10"/><circle cx="${n2(px * .9)}" cy="${n2(30 + py * .9)}" r="22" fill="none" stroke="${HI514}" stroke-width="6"/>`)
    + LAB(OP(clamp((t - LA("z105") - .1) / .3), `<path d="M${n2(250 + px * .72)} ${n2(254 + py * .72)} L560 330" stroke="#fff" stroke-width="5" stroke-dasharray="10 10"/>`))
    + (t >= l1 ? LAB(OP(clamp((t - l1) / .3), `<path d="M1180 470 L1010 520" stroke="${P.ink}" stroke-width="6"/><circle cx="1010" cy="520" r="9" fill="${P.ink}"/>`)) : "") + chip(t, l1, 1460, 450, "WATER-CARRYING TUBE", 42, "#FFFDF6", P.ink)
    + chip(t, l2, 1440, 560, "PART OF THE TRANSPORT SYSTEM", 34, "#fff", "#1F5F95"); }
// 19: the tube along its length (a stalk-green ground): one long see-through tube rising through the stalk, water drops and mineral-salt specks
// moving UP in it; WATER (a label on a drop) and MINERAL SALTS (a label on a speck); MINERAL SALTS pops low
function shotTubeUp(t) { let s = softGround("#9ACB6A", "#C8E6A2", 191);
  for (let i = 0; i < 4; i++) s += `<rect x="${i % 2 ? 1500 : 60}" y="${n2(((i * 280 + t * 120) % 1300) - 200)}" width="360" height="220" rx="70" fill="#B9DC8E" stroke="#6FAE45" stroke-width="6"/>`;
  s += `<rect x="740" y="-20" width="440" height="1120" fill="#CFE9FF"/><rect x="740" y="-20" width="440" height="1120" fill="#5CB8F0" opacity=".35"/>`;
  for (let i = 0; i < 8; i++) { const y = ((i * 160 + t * 160) % 1280) - 140; s += `<path d="M740 ${n2(y)} q220 26 440 0" stroke="#3A86C8" stroke-width="7" fill="none" opacity=".45"/>`; }
  s += `<path d="M740 -20 V1100 M1180 -20 V1100" stroke="#2F6FA8" stroke-width="12"/>`;
  for (let i = 0; i < 7; i++) { const x = 800 + hash(i, 3) * 320, y = ((hash(i, 5) * 1200 - t * 220) % 1300 + 1300) % 1300 - 100; s += `<path d="M${n2(x)} ${n2(y - 30)} q24 32 0 50 q-24 -18 0 -50Z" fill="#2F8FE0" stroke="#fff" stroke-width="3"/>`; }
  for (let i = 0; i < 6; i++) { const x = 800 + hash(i, 13) * 320, y = ((hash(i, 15) * 1200 - t * 220) % 1300 + 1300) % 1300 - 100; s += `<path d="M${n2(x)} ${n2(y - 14)} l14 14 l-14 14 l-14 -14Z" fill="#F3EEFF" stroke="#7B5CF6" stroke-width="3.5"/>`; }
  // the labelled drop and speck: held in place beside the stream's middle, so the lines stay put
  s += `<path d="M960 330 q26 34 0 54 q-26 -20 0 -54Z" fill="#2F8FE0" stroke="#fff" stroke-width="4"/><path d="M1040 690 l18 18 l-18 18 l-18 -18Z" fill="#F3EEFF" stroke="#7B5CF6" stroke-width="4"/>`;
  const w = MK("zwat") - .1, m = MK("kwmin") - .1;
  return s + (t >= w ? LAB(OP(clamp((t - w) / .25), `<path d="M560 330 L930 360" stroke="${P.ink}" stroke-width="6"/><circle cx="930" cy="360" r="9" fill="${P.ink}"/>`)) : "") + chip(t, w, 420, 330, "WATER", 50, "#fff", "#2F6FA8")
    + (t >= m ? LAB(OP(clamp((t - m) / .25), `<path d="M1320 640 L1060 700" stroke="${P.ink}" stroke-width="6"/><circle cx="1060" cy="700" r="9" fill="${P.ink}"/>`)) : "") + chip(t, m, 1500, 620, "MINERAL SALTS", 46, "#fff", "#5B3FD6")
    + `<path d="M620 760 V560 M590 600 L620 550 L650 600" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + chip(t, LA("z105b"), 620, 820, "UP", 46, P.sun); }
// 20 CU: Pip (his talking painting on his line), a juice box with its bendy straw big on the desk top beside him (not in his paws)
function shotPipStraw(t) { return softGround("#7A3FB8", "#9A62D0", 201) + deskStrip(990) + TF(1500, 992, 1.4, juiceBox514())
  + stageCast("pip", 600, 1430, 1170, t, { look: 2, poses: [[0, "thinking"], [LA("z106") - .15, "sit"], [LB("z106") + .1, "thinking"]] }) + say("z106", 1060, 200, t, { maxW: 560 }); }
// 21: the stalk cut lengthwise (a pale ground): red lines running up the stalk and into the leaves, red-traced; UP THE STALK, INTO THE LEAVES
function shotLong(t) { const u = MK("zup") - .2, l = MK("zleaves") - .2, K = .95, Y = 1012, H = 640;
  return softGround("#FFF0E0", "#FFFFFF", 211) + tableTop(1010, "#E2C9A0") + TF(960, Y, K, TF(0, 0, 1.3, glass514({ back: 1 })) + celeryLong514(t, { rise: .3 + .7 * clamp((t - u + 1.2) / 2.4) }) + TF(0, 0, 1.3, glass514({ col: "red", lv: .5 })))
    + LAB(hiTrace514(`M${n2(960 - 58 * K)} ${Y - 10} L${n2(960 - 56 * K)} ${n2(Y - H * K + 8)} M${n2(960 + 58 * K)} ${Y - 10} L${n2(960 + 56 * K)} ${n2(Y - H * K + 8)}`, clamp((t - u) / .8), 8))
    + LAB(hiTrace514(`M960 ${n2(Y - (H - 6) * K)} Q${n2(960 - 36 * K)} ${n2(Y - (H + 60) * K)} ${n2(960 - 90 * K)} ${n2(Y - (H + 120) * K)} M960 ${n2(Y - (H - 6) * K)} Q${n2(960 + 36 * K)} ${n2(Y - (H + 60) * K)} ${n2(960 + 90 * K)} ${n2(Y - (H + 120) * K)}`, clamp((t - l) / .6), 8))
    + chip(t, u, 1420, 640, "UP THE STALK", 46, "#fff", "#1F5F95") + leadA(t, u, 1230, 640, 1030, 640)
    + chip(t, l, 450, 290, "INTO THE LEAVES", 46, "#fff", "#1F7A3A") + leadA(t, l, 670, 290, 850, 290); }
const SH_ZOOM = () => [
  /* 14 INSERT (the zoom opens on a full-frame insert): the clue: LEFT WITHOUT WATER (drooping) | WATERED */
  { t0: SCN.zoom.t0, kind: "INS", subj: ["pots"], scene: "zoom", label: "INSERT: the clue: two potted plants: LEFT WITHOUT WATER (drooping, its leaves hang but stay green: IT DROOPS) | WATERED (upright)", render: (t) => shotPots(t) + HUD(t) },
  { t0: gapCut("z101", "z102"), kind: "INS", subj: ["watered-roots"], scene: "zoom", label: "INSERT: the drooping plant watered (the can pours); the soil cut away beside it, the ROOTS red-traced as they absorb the water (ABSORB pops); a clock card A FEW HOURS LATER: it stands up again", render: (t) => shotWater(t) + HUD(t) },
  /* 16 WIDE: the Help Desk: the trio by the celery glass; Heart: ZOOM IN! */
  { t0: kwCut("z102", "z103", "kwabs"), kind: "WIDE", subj: ["pip", "momo", "basil", "help-desk"], scene: "zoom", label: "WIDE: the Help Desk; the trio by the celery glass (Pip points); Heart: So how does it get up there? ZOOM IN!", render: (t) => zoomSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the celery stalk, cut across */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["celery-cut"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the celery stalk, cut across under a magnifying glass",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, zoomSrc(t), shotLens(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 1000, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["celery-cut"], scene: "zoom", label: "INSERT: the stalk cut across (the knife on its board: ASK AN ADULT); a magnifying glass over it: LITTLE RED DOTS, IN A RING (red-traced round the ring)", render: (t) => shotLens(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["tube-end"], scene: "zoom", label: "INSERT: one dot close: the end of one tube, water in it (the ring small at the left, that dot circled); WATER-CARRYING TUBES and TRANSPORT SYSTEM pop; WATER-CARRYING TUBE, PART OF THE TRANSPORT SYSTEM (labels)", render: (t) => shotDot(t) + HUD(t) },
  { t0: kwCut("z105", "z105b", "kwts"), kind: "INS", subj: ["tube-length"], scene: "zoom", label: "INSERT: the tube along its length: water drops and mineral-salt specks moving UP; WATER and MINERAL SALTS (labels; MINERAL SALTS pops)", render: (t) => shotTubeUp(t) + HUD(t) },
  { t0: kwCut("z105b", "z106", "kwmin"), kind: "CU", subj: ["pip", "juice-box"], scene: "zoom", label: "CLOSE-UP: Pip: Um... like tiny drinking straws? (a juice box with its bendy straw on the desk beside him)", render: (t) => shotPipStraw(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["celery-long"], scene: "zoom", label: "INSERT: the stalk cut lengthwise: red lines UP THE STALK and INTO THE LEAVES (red-traced)", render: (t) => shotLong(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 23 WIDE: the garden, the ground cut away: the flowering plant, its roots in the soil; the trio on the grass at the left (Heart: shrink down!)
const RW14 = { x: 1180, y: 640, k: .95 };
function gardenCut(t) { return `<rect width="1920" height="1080" fill="url(#e514Sky)"/>` + sunDisc512(240, 150, 70) + `<rect y="${RW14.y}" width="1920" height="${1080 - RW14.y}" fill="#6E4A2C"/>`
  + `<path d="M0 ${RW14.y - 10} H1920 V${RW14.y + 12} H0Z" fill="#5FB548"/>` + [...Array(40)].map((_, i) => `<path d="M${i * 50 + 10} ${RW14.y - 6} l8 -26 l8 26" fill="#4FA23A"/>`).join(""); }
function shotRideWide(t) { const { x, y, k } = RW14;
  return gardenCut(t) + TF(x, y, k, flowerPlant514(t, {}))
  /* drawn nearest the shrink point first (Basil, Momo, Pip): the kit sends them in that order, so no one flies over a face still standing */
    + stageCast("basil", 640, y + 2, 300, t, { flip: true, poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 410, y + 2, 290, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 190, y + 2, 280, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => [RW14.x - 150 * RW14.k, RW14.y + 220 * RW14.k];
// the riders inside a big water drop (P4 EP2's drop): pass cx, cy, rx, ry and each rider's poses
function dropCrew(t, cx, cy, rx, ry, h, o = {}) { const P3 = o.poses || {};
  return dropBack02(cx, cy, rx, ry) + ["pip", "momo", "basil"].map((w, i) => stageCast(w, cx + (i - 1) * rx * .56, cy + ry * .74, h, t, { noreact: true, shadow: false, flip: w === "basil", look: o.look || 0, poses: P3[w] || [[0, "surprised"]], ...(o.opts || {}) })).join("") + dropFront02(cx, cy, rx, ry); }
// 24 MED: in the soil, the trio inside a big drop beside a white root (SQUELCH! as they land); Momo: it's damp down here
function shotSoil(t, o = {}) { const bob = 8 * Math.sin(t * 1.4);
  if (o.bare) return rideSoil02(t);
  return rideSoil02(t) + dropCrew(t, 780, 590 + bob, 540, 390, 330, { look: 2, poses: { momo: [[0, "surprised"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "cheer"]], pip: [[0, "surprised"]], basil: [[0, "thinking"]] } })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .05, 1180, 170, "SQUELCH!", { size: 62, d: 1.2, rot: -6 }) + chip(t, MK("rdamp") - .1, 400, 990, "DAMP SOIL", 46, "#fff", "#7A4A1E") + say("r102", 780, 150, t, { maxW: 560 }); }
// 25 WIDE: the root taking the water in (SLURP!): the drop pulled into the root, mineral-salt specks with it; ROOTS ABSORB WATER AND MINERAL SALTS
function shotSlurp(t) { const a = MK("rabs") - .3, u = eio(clamp((t - a) / 1.6)), cx = 980, cy = lerp(940, 560, u), r = 130;
  return rideRoot02(t) + dropCrew(t, cx, cy, r, r * .85, 95, {})
    + [...Array(6)].map((_, i) => { const a2 = i * 1.05 + t, rr = r + 40 + 14 * Math.sin(t * 3 + i); return `<path d="M${n2(cx + rr * Math.cos(a2))} ${n2(cy + rr * Math.sin(a2) - 8)} l9 9 l-9 9 l-9 -9Z" fill="#F3EEFF" stroke="#7B5CF6" stroke-width="3"/>`; }).join("")
    + chip(t, MK("rroots") - .1, 960, 160, "ROOTS ABSORB WATER AND MINERAL SALTS", 44, P.sun) + sfxWord(t, MK("rabs") + .4, 1420, 900, "SLURP!", { size: 70, d: 1.3, rot: 7 }); }
// 26 WIDE: inside a water-carrying tube, rushing UP through the stem (WHOOSH!); WATER-CARRYING TUBE
function shotTubeRide(t) { const bob = 6 * Math.sin(t * 9);
  return rideTube514(t) + dropCrew(t, 960, 560 + bob, 330, 270, 250, { poses: { pip: [[0, "surprised"]], momo: [[0, "surprised"]], basil: [[0, "cheer"], [LA("r104") + 1.2, "surprised"]] }, opts: { achieved: true } })
    + sfxWord(t, MK("rtube") - .05, 640, 300, "WHOOSH!", { size: 80, d: 1.3, rot: -8 }) + chip(t, MK("rtube") + .1, 960, 990, "WATER-CARRYING TUBE", 46, "#FFFDF6", P.ink)
    + chip(t, MK("rstem") - .1, 960, 890, "UP THE STEM", 42, P.sun); }
// 27 WIDE: the tube branches: into a leaf's veins (left) and a petal's veins (right); the riders' drop goes up the right branch into the petal
const branch514 = (t) => [["M960 1110 Q960 1010 470 1000"], ["M960 1110 Q960 1010 1440 1000"]].map(([d]) => `<path d="${d}" stroke="#2E7A28" stroke-width="30" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#5CB8F0" stroke-width="18" fill="none" stroke-dasharray="26 16" stroke-dashoffset="${n2(-t * 90)}"/>`).join("");
function shotVeins(t) { const a = LA("r105") - .2, u = clamp((t - a) / 3.2), x = u < .4 ? lerp(960, 1440, u / .4) : 1440, y = u < .4 ? lerp(1060, 990, u / .4) : lerp(990, 330, (u - .4) / .6);
  return rideVein514(t) + branch514(t) + dropCrew(t, x, y, 64, 56, 62, { poses: { pip: [[0, "cheer"]], momo: [[0, "cheer"]], basil: [[0, "surprised"]] } })
    + chip(t, MK("rleaves") - .1, 220, 200, "LEAVES", 50, "#fff", "#1F7A3A") + chip(t, MK("rpetals") - .1, 1720, 560, "PETALS", 50, "#fff", "#C2416E"); }
// 28 TWO: Basil and Momo on a big petal (a sky ground), looking back down the stem; Basil: water-carrying tubes go everywhere!
function shotPetalTwo(t) { return petalBig514(t, {}) + stageCast("momo", 1180, 704, 400, t, { flip: true, look: -2, poses: [[0, "surprised"], [LB("r106") + .2, "cheer"]] })
  + stageCast("basil", 720, 700, 430, t, { look: 2, poses: [[0, "surprised"], [LA("r106") - .15, "sit"], [LB("r106") + .1, "cheer"]], achieved: true }) + say("r106", 960, 170, t, { maxW: 600 }); }
// 29 WIDE: the whole plant glowing along its tubes (a deep teal ground), FROM THE ROOTS, TO ALL PARTS
function shotGlow(t) { const g = clamp((t - LA("r107") + .2) / 1.6), x = 960, y = 700, k = .95;
  return `<rect width="1920" height="1080" fill="#0F4E5E"/><rect y="${y}" width="1920" height="${1080 - y}" fill="#3A2616"/>` + TF(x, y, k, flowerPlant514(t, { glow: g, flow: g }))
    + chip(t, MK("rroots2") - .1, 470, 930, "FROM THE ROOTS", 46, "#fff", "#7A4A1E") + leadA(t, MK("rroots2") - .1, 690, 930, 860, 880)
    + chip(t, MK("rall") - .1, 470, 300, "TO ALL PARTS", 50, P.sun) + leadA(t, MK("rall") - .1, 660, 300, 860, 330); }
// 30 MED: the trio on the petal in the late sun, waving goodbye; Pip: all parts! Time to go!
function shotBye(t, o = {}) { if (o.bare) return petalBig514(t, { sunset: 1 });
  const w0 = LB("r108") + .1;
  return petalBig514(t, { sunset: 1 }) + stageCast("momo", 560, 700, 360, t, { look: 2, poses: [[0, "sit"], ...waveOnce(w0 - .3)] }) + stageCast("pip", 960, 698, 350, t, { poses: [[0, "cheer"], [LA("r108") - .15, "sit"], [LB("r108") + .1, "waving"], [LB("r108") + 1.5, "sit"]] })
    + stageCast("basil", 1360, 702, 370, t, { flip: true, look: -2, poses: [[0, "sit"], ...waveOnce(w0)] }) + say("r108", 960, 160, t, { maxW: 520 }); }
// back to size: the trio at the Help Desk again (POP! lands at the top middle: kit/transitions.js picks the clearest spot)
function shotBack(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return deskWide(t, { pp: [[0, "cheer"]], po: { jump: [[a + .1, 12]] }, mp: [[0, "cheer"]], bp: [[0, "surprised"]] }); }
const SH_RIDE = () => [
  /* 23 WIDE (the ride opens on its wide): the garden cut away: the plant, its roots in the soil; the trio on the grass */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["garden-plant", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the garden, the ground cut away: a flowering plant, its roots in the soil; the trio on the grass; Heart: Shrink down, everyone, and ride the water up a plant, from the roots!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Bubble Pop SHRINK in (the transition kit, ../transitions.js): the trio into the soil by a root */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotSoil(t, { bare: 1 }), at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into the damp soil by a root` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "soil-drop"], scene: "ride", label: "MEDIUM: in the soil: the trio inside a big drop beside a white root (SQUELCH!); Momo: We're in the soil! It's damp down here. (DAMP SOIL)", away: 1, render: (t) => shotSoil(t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["root-slurp"], scene: "ride", label: "WIDE: the root takes the water in, the drop pulled into it with mineral-salt specks (SLURP!): ROOTS ABSORB WATER AND MINERAL SALTS", away: 1, render: (t) => shotSlurp(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "WIDE", subj: ["tube-ride"], scene: "ride", label: "WIDE: inside a WATER-CARRYING TUBE, rushing UP THE STEM (WHOOSH!)", away: 1, render: (t) => shotTubeRide(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["veins"], scene: "ride", label: "WIDE: the tube branches into a leaf's veins and a petal's veins (LEAVES · PETALS); the riders go up into the petal", away: 1, render: (t) => shotVeins(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "TWO", subj: ["basil", "momo", "petal"], scene: "ride", label: "TWO: Basil and Momo on a big petal: Water-carrying tubes go everywhere!", away: 1, render: (t) => shotPetalTwo(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "WIDE", subj: ["plant-glow"], scene: "ride", label: "WIDE: the whole plant glowing along its tubes, FROM THE ROOTS TO ALL PARTS (the leaves, the flower)", render: (t) => shotGlow(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "MED", subj: ["pip", "momo", "basil", "petal"], scene: "ride", label: "MEDIUM: the trio on the petal in the late sun, waving; Pip: Um... all parts! Time to go!", away: 1, render: (t) => shotBye(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size at the Help Desk */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotBye(t, { bare: 1 }), dst: shotBack, from: [330, 300], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size at the Help Desk` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "help-desk-back"], scene: "ride", label: "WIDE: back to size: the trio at the Help Desk", render: (t) => shotBack(t) + HUD(t) },
];
