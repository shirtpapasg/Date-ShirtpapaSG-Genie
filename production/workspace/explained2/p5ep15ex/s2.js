// s2.js: P5 EP15 Explained: ZOOM IN! (first the clue: the starfruit sapling, the soil cut away: the sunlit leaves glow, red-traced (THE LEAVES
// MAKE FOOD); the ROOTS, the STEM and the FRUITS each with a NEED FOOD tag; then the trio by the sapling in the garden, the dive onto the stem
// (MOVE 1), the stem cut across under a magnifying glass (the knife on its board: ASK AN ADULT): small bundles, each with blue and orange
// tubes, red-traced (TWO KINDS OF TUBES); the blue tubes close: one water-carrying tube along its length, water and mineral salts moving UP
// (WATER-CARRYING TUBES pops); the orange tubes close: one food-carrying tube, food moving along it (FOOD-CARRYING TUBES pops); Momo: in the
// roots and leaves too?; three small sections ROOT · STEM · LEAF, each with both colours (SEPARATE pops)) and THE RIDE DOWN A FOOD-CARRYING
// TUBE (The Magic School Bus: the Flow Rush shrink into a sunlit leaf; inside the leaf (BLOOP!); into a food-carrying tube with the orange food
// dots (WHOOSH!); down the stem to the roots (ZOOOM!), a blue water-carrying tube beside them carrying water UP; Pip and Momo at a branching; to
// the fruits and the flowers (PLOP!); the whole plant: orange paths from the leaves to every part, blue paths up from the roots; Momo: every
// part, time to go!; the Flow Rush POP! back to the garden). Camera moves: the two of the episode.
const TRS = "flow";   // the SHRINK / POP! transition style (../transitions.js): Flow Rush, the theme map's style for plant and human systems (P5 EP15-21)
const TRT = "water";  // its tint (TRANSITIONS.md: "water" for plants)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const roundPanel = (x, y, r, inner, bgc, id) => `<g filter="url(#drop)"><circle cx="${x}" cy="${y}" r="${r}" fill="${bgc}"/></g><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="9"/>`;
const SAPF = [[-120, 150, 64], [130, 140, 72]], SAPFL = [[20, 205]];   // the sapling's starfruits and its flower (relative to the crown's middle)
const sapling = (t, o = {}) => youngTree515(t, { h: 380, roots: 1, fruits: SAPF, flowers: SAPFL, ph: .8, ...o });

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 14: the clue (a pale yellow ground, the soil cut away): the starfruit sapling; the sunlit leaves glow and are red-traced (THE LEAVES MAKE
// FOOD); ROOTS · STEM · FRUITS, each with a NEED FOOD tag
const SP = { x: 820, y: 720, k: .9 };
function shotClue(t) { const g = clamp((t - MK("zleaves") + .3) / .6), top = SP.y - SP.k * (380 + 150);
  return `<rect width="1920" height="1080" fill="#FFF4C8"/>` + sunDisc512(260, 160, 80) + `<g opacity="${n2(.5 * g)}"><circle cx="${SP.x}" cy="${top}" r="330" fill="url(#e515Glow)"/></g>` + soilCut(SP.y, "#6CC24A")
    + TF(SP.x, SP.y, SP.k, sapling(t))
    + LAB(redTrace(`M${SP.x - 300} ${n2(top + 20)} C${SP.x - 300} ${n2(top - 230)} ${SP.x + 300} ${n2(top - 230)} ${SP.x + 300} ${n2(top + 20)} C${SP.x + 300} ${n2(top + 170)} ${SP.x - 300} ${n2(top + 170)} ${SP.x - 300} ${n2(top + 20)}Z`, clamp((t - MK("zleaves") + .2) / .8), 9))
    + chip(t, MK("zmake") - .1, 300, 470, "THE LEAVES MAKE FOOD", 36, "#fff", "#1F7A3A")
    + chip(t, MK("zroots") - .1, 1380, 880, "ROOTS: NEED FOOD", 42, "#fff", "#7A4A1E") + leadA(t, MK("zroots") - .1, 1170, 880, SP.x + 90, 850)
    + chip(t, MK("zstem") - .1, 1380, 620, "STEM: NEED FOOD", 42, "#fff", "#5A361C") + leadA(t, MK("zstem") - .1, 1190, 620, SP.x + 30, 600)
    + chip(t, MK("zfruits") - .1, 1380, 360, "FRUITS: NEED FOOD", 42, "#fff", "#B88A10") + leadA(t, MK("zfruits") - .1, 1160, 360, SP.x + SP.k * 130 + 30, n2(top + SP.k * 140 + 70)); }
// 15 WIDE: the garden: the starfruit sapling on the lawn; the trio by it (Pip points); Heart: So how does the food get there? ZOOM IN!
const GS = { x: 1080, y: 860, k: .78 };
function zoomSrc(t) { return bg("gardenv2") + TF(GS.x, GS.y, GS.k, youngTree515(t, { h: 380, fruits: SAPF, flowers: SAPFL, ph: .8 }))
  + stageCast("pip", 560, 900, 330, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("momo", 820, 905, 340, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("basil", 1440, 905, 370, t, { flip: true, poses: [[0, "thinking"]], look: -3 }); }
const zoomPt = () => [GS.x, GS.y - GS.k * 220];
// 16: the stem cut across (a pale ground, a board): the knife on its board (ASK AN ADULT); the cut piece of stem; a magnifying glass over it:
// small bundles, each with blue and orange tubes, red-traced (TWO KINDS OF TUBES)
const stemPiece = (t) => `<rect x="-60" y="-150" width="120" height="150" fill="#6CC24A" stroke="#2E7A28" stroke-width="5"/><ellipse cx="0" cy="-150" rx="60" ry="22" fill="#CBEFA8" stroke="#2E7A28" stroke-width="5"/>` + [...Array(8)].map((_, i) => { const a = i * Math.PI / 4 + .4; return `<circle cx="${n2(40 * Math.cos(a))}" cy="${n2(-150 + 14 * Math.sin(a))}" r="5" fill="${i % 2 ? FOOD515.fl : WAT515.fl}"/>`; }).join("");
/* quality pass: the knife (in an adult's gloved hand reaching in from the left) slices across the stem, the top piece tips off onto the table,
   the hand withdraws, then the magnifying glass slides over the cut end and out to the right, where it drifts gently */
const ease515 = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
function cutKnife515(t) { const z = MK("zcut"), a = ease515((t - z + .5) / .35), c = ease515((t - z + .1) / .75), w = ease515((t - z - .75) / .6);
  let x = lerp(300, 280, a), y = lerp(560, 668, a); x = lerp(x, 620, c); x = lerp(x, -460, w); y = lerp(y, 520, w); y += c > 0 && c < 1 ? 3 * Math.sin(t * 40) : 0;
  const rot = lerp(-10, 0, a) - 8 * w, hx = x - 175, hy = y;
  const sl = `M${n2(hx - 20)} ${n2(hy + 6)} Q${n2(hx - 140)} ${n2(hy + 120)} -120 ${n2(hy + 360)}`;
  return `<path d="${sl}" stroke="${INK515}" stroke-width="86" fill="none" stroke-linecap="round"/><path d="${sl}" stroke="#3F7F86" stroke-width="74" fill="none" stroke-linecap="round"/>`
    + `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(rot)})"><path d="M-130 -10 H60 Q100 -10 120 6 H-130Z" fill="#DDE3EA" stroke="#6E7A88" stroke-width="4"/><rect x="-220" y="-14" width="96" height="26" rx="10" fill="#2B2F36"/>`
    + `<rect x="-214" y="-36" width="80" height="70" rx="26" fill="#F2A33A" stroke="${INK515}" stroke-width="5"/><path d="M-196 -10 h44 M-196 10 h44" stroke="#C97A1E" stroke-width="4" opacity=".6"/></g>`; }
function stemSlice515(t) { const z = MK("zcut"), f = ease515((t - z - .65) / .55), dx = 150 * f, dy = 175 * f * f, r = 80 * f;
  return `<g transform="translate(${n2(dx)} ${n2(dy)}) rotate(${n2(r)} 60 -150)"><path d="M-60 -190 V-150 A60 22 0 0 0 60 -150 V-190Z" fill="#6CC24A" stroke="#2E7A28" stroke-width="5"/><ellipse cx="0" cy="-190" rx="60" ry="22" fill="#9ED27E" stroke="#2E7A28" stroke-width="5"/></g>`; }
function shotLens(t, o = {}) { const g = MK("zlook") - .3, e = ease515((t - g) / .75), tr = MK("ztwo") - .1;
  let s = softGround("#EEF7E4", "#FFFFFF", 171) + tableTop(860, "#E2C9A0") + TF(420, 960, 1.05, `<rect x="-200" y="-40" width="400" height="80" rx="20" fill="url(#e514Board)" stroke="#8A5A30" stroke-width="5"/>` + TF(120, -90, 1, tpill(0, 0, "ASK AN ADULT", 26, "#C2410C", "#fff", { w: 700 })))
    + TF(470, 820, 1, stemPiece(t) + stemSlice515(t)) + cutKnife515(t);
  const inner = (u) => TF(0, 0, 1, stemCut515(t, 250, {})) + [...Array(8)].map((_, i) => { const a = (i * 45 + 22.5) * Math.PI / 180; return redTrace(`M${n2(Math.sin(a) * 165 - 30)} ${n2(-Math.cos(a) * 165)} a30 30 0 1 0 60 0 a30 30 0 1 0 -60 0`, u, 5); }).join("");
  if (o.bare) return s;
  const lx = lerp(470, 1180, e) + 10 * Math.sin(t * .9) * e, ly = lerp(650, 500, e) + 7 * Math.sin(t * .7 + 1) * e, lk = lerp(.22, 1, e);
  return s + (t > g ? TF(lx, ly, lk, lens514(330, inner(clamp((t - tr) / .8)))) : "")
    + chip(t, MK("zcut") - .1, 470, 560, "CUT ACROSS", 46, "#fff", "#1F7A3A") + chip(t, tr, 1180, 950, "TWO KINDS OF TUBES", 46, P.sun); }
// 17: the blue tubes close (a deep blue ground): one water-carrying tube along its length, water drops and mineral-salt specks moving UP; the
// stem cut across small at the left with its blue tubes lit; WATER-CARRYING TUBES (label), WATER · MINERAL SALTS, UP (WATER-CARRYING TUBES pops)
function shotBlue(t) { const l = MK("kwwct") + 2.6, m = MK("zmin") - .1, u = MK("zup") - .1;
  return `<rect width="1920" height="1080" fill="#123A66"/>` + tubeLong515(t, "water", 1180, 440)
    + TF(330, 330, .62, `<g filter="url(#dropS)"><circle r="270" fill="#FFFDF6"/></g>` + stemCut515(t, 240, { hl: "blue" }))
    + LAB(OP(clamp((t - LA("z104") - .1) / .3), `<path d="M490 330 L960 330" stroke="#fff" stroke-width="5" stroke-dasharray="10 10"/>`))
    + chip(t, l, 520, 640, "WATER-CARRYING TUBES", 40, "#FFFDF6", WAT515.dk) + leadA(t, l, 770, 640, 960, 640)
    + chip(t, MK("zmin") - 1.2, 1640, 560, "WATER", 46, "#fff", WAT515.dk) + leadA(t, MK("zmin") - 1.2, 1560, 560, 1400, 560)
    + chip(t, m, 1600, 700, "MINERAL SALTS", 40, "#fff", "#5B3FD6") + leadA(t, m, 1470, 700, 1400, 700)
    + `<g opacity="${n2(clamp((t - u) / .3))}"><path d="M1620 1000 V820 M1590 860 L1620 810 L1650 860" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` + chip(t, u, 1500, 960, "UP", 46, P.sun); }
// 18: the orange tubes close (a warm deep red ground; mirrored: the tube at the left, the section at the right): one food-carrying tube, food
// moving along it; FOOD-CARRYING TUBES (label), FOOD (FOOD-CARRYING TUBES pops)
function shotOrange(t) { const l = MK("kwfct") + 2.6, f = MK("zfood") - .1;
  return `<rect width="1920" height="1080" fill="#6A1F2A"/>` + tubeLong515(t, "food", 640, 440)
    + TF(1560, 700, .62, `<g filter="url(#dropS)"><circle r="270" fill="#FFFDF6"/></g>` + stemCut515(t, 240, { hl: "orange" }))
    + LAB(OP(clamp((t - LA("z105") - .1) / .3), `<path d="M1400 700 L860 700" stroke="#fff" stroke-width="5" stroke-dasharray="10 10"/>`))
    + chip(t, l, 1350, 960, "FOOD-CARRYING TUBES", 40, "#FFFDF6", FOOD515.dk) + leadA(t, l, 1100, 960, 860, 900)
    + chip(t, f, 1150, 300, "FOOD", 50, "#fff", FOOD515.dk) + leadA(t, f, 1040, 300, 820, 300); }
// 19 CU: Momo (curious, leaning in; her talking painting on her line), the stem cut across small beside her (a teal ground)
function shotMomoQ(t) { return softGround("#0F5A6A", "#1E7A86", 191) + TF(1460, 720, .9, `<g filter="url(#dropS)"><circle r="270" fill="#FFFDF6"/></g>` + stemCut515(t, 240, {}))
  + stageCast("momo", 600, 1430, 1170, t, { look: 2, poses: [[0, "surprised"], [LA("z106") - .15, "sit"], [LB("z106") + .1, "thinking"]] }) + say("z106", 1080, 220, t, { maxW: 600 }); }
// 20: three small sections side by side (a pale lilac ground): ROOT · STEM · LEAF, each with blue and orange tubes (bench 3.3); SEPARATE
function shotThree(t) { const r = MK("zr") - .1, s = MK("zs") - .1, l = MK("zl") - .1;
  return softGround("#EEE8FA", "#FFFFFF", 201) + TF(380, 470, 1, `<g filter="url(#dropS)">${rootCut515(t, 170)}</g>`) + TF(960, 470, .78, `<g filter="url(#dropS)">${stemCut515(t, 240, {})}</g>`) + TF(1530, 470, .95, `<g filter="url(#dropS)">${leafCut515(t, 300)}</g>`)
    + chip(t, r, 380, 720, "ROOT", 50, "#fff", "#7A4A1E") + chip(t, s, 960, 720, "STEM", 50, "#fff", "#2E7A28") + chip(t, l, 1530, 720, "LEAF", 50, "#fff", "#1F7A3A")
    + chip(t, LA("z107") + .2, 960, 150, "BLUE: WATER-CARRYING · ORANGE: FOOD-CARRYING", 34, "#fff", INK515); }
const SH_ZOOM = () => [
  /* 14 INSERT (the zoom opens on a full-frame insert): the clue: the sapling, the sunlit leaves, NEED FOOD */
  { t0: SCN.zoom.t0, kind: "INS", subj: ["sapling-clue"], scene: "zoom", label: "INSERT: the clue: the starfruit sapling, the soil cut away: the sunlit leaves glow, red-traced (THE LEAVES MAKE FOOD); ROOTS · STEM · FRUITS: NEED FOOD", render: (t) => shotClue(t) + HUD(t) },
  /* 15 WIDE: the garden: the trio by the sapling; Heart: ZOOM IN! */
  { t0: gapCut("z101b", "z102"), kind: "WIDE", subj: ["pip", "momo", "basil", "sapling"], scene: "zoom", label: "WIDE: the garden: the trio by the starfruit sapling (Pip points); Heart: So how does the food get there? ZOOM IN!", render: (t) => zoomSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the stem, cut across */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["stem-cut"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the stem, cut across under a magnifying glass",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, zoomSrc(t), shotLens(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 1000, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["stem-cut"], scene: "zoom", label: "INSERT: the stem cut across (the knife on its board: ASK AN ADULT); a magnifying glass over it: small bundles, each with blue and orange tubes, red-traced: TWO KINDS OF TUBES", render: (t) => shotLens(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["blue-tubes"], scene: "zoom", label: "INSERT: the blue tubes close: one water-carrying tube along its length, water and mineral salts moving UP; WATER-CARRYING TUBES pops; WATER-CARRYING TUBES, WATER, MINERAL SALTS, UP (labels)", render: (t) => shotBlue(t) + HUD(t) },
  { t0: kwCut("z104", "z105", "kwwct"), kind: "INS", subj: ["orange-tubes"], scene: "zoom", label: "INSERT: the orange tubes close: one food-carrying tube, food moving along it; FOOD-CARRYING TUBES pops; FOOD-CARRYING TUBES, FOOD (labels)", render: (t) => shotOrange(t) + HUD(t) },
  { t0: kwCut("z105", "z106", "kwfct"), kind: "CU", subj: ["momo", "stem-cut"], scene: "zoom", label: "CLOSE-UP: Momo: Two kinds! In the roots and leaves too? (curious; the stem cut across beside her)", render: (t) => shotMomoQ(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["three-sections"], scene: "zoom", label: "INSERT: three small sections: ROOT · STEM · LEAF, each with blue and orange tubes (SEPARATE pops)", render: (t) => shotThree(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 21 WIDE: the garden, close by the sapling: one big sunlit leaf on a low branch at the right; the trio on the lawn at the left
function leafBig(t, x, y, k) { const sw = 4 * Math.sin(t * 1.3); return TF(x, y, k, `<path d="M-420 120 Q-200 60 0 0" stroke="#7A4A2A" stroke-width="26" fill="none" stroke-linecap="round"/>` + leaf515(0, 0, -20 + sw, 6.2, "url(#e515Leaf)")); }
function shotRideWide(t) { return stageBG("gardenv2", [900, 760], 1.4, [960, 560], { blur: 3 }) + `<rect width="1920" height="1080" fill="url(#e515Glow)" opacity=".35"/>` + grassStrip(940, "#6CC24A") + leafBig(t, 1120, 520, .84)
  /* drawn nearest the shrink point first (Basil, Momo, Pip): the kit sends them in that order, so no one flies over a face still standing */
    + stageCast("basil", 820, 942, 330, t, { flip: true, poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 540, 942, 320, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 270, 942, 310, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => [1120 + 220, 520 - 70];
// the riders inside a big orange food bubble (a see-through blob of food): pass cx, cy, rx, ry and each rider's poses
const foodBack = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#FFB25E" opacity=".55"/>`;
const foodFront = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#FFE2C0" stroke-width="8" opacity=".9"/><ellipse cx="${cx}" cy="${cy}" rx="${rx + 6}" ry="${ry + 6}" fill="none" stroke="${FOOD515.dk}" stroke-width="4" opacity=".7"/>`
  + `<path d="M${n2(cx - rx * .78)} ${n2(cy - ry * .5)} A${rx * .9} ${ry * .9} 0 0 1 ${n2(cx - rx * .3)} ${n2(cy - ry * .85)}" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" opacity=".7"/>`;
function foodCrew(t, cx, cy, rx, ry, h, o = {}) { const P3 = o.poses || {};
  return foodBack(cx, cy, rx, ry) + ["pip", "momo", "basil"].map((w, i) => stageCast(w, cx + (i - 1) * rx * .56, cy + ry * .74, h, t, { noreact: true, shadow: false, flip: w === "basil", look: o.look || 0, poses: P3[w] || [[0, "surprised"]], ...(o.opts || {}) })).join("") + foodFront(cx, cy, rx, ry); }
// 22 MED: inside the leaf: the trio standing on a row of green cells (BLOOP! as they land); Basil: Inside a leaf. Very green. Obviously.
function shotInLeaf(t, o = {}) { if (o.bare) return rideLeaf515(t);
  return rideLeaf515(t) + `<rect y="900" width="1920" height="180" fill="#2E7A28"/>` + stageCast("pip", 560, 905, 400, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 900, 905, 410, t, { poses: [[0, "surprised"]], look: 3 })
    + stageCast("basil", 1280, 905, 440, t, { flip: true, look: -3, poses: [[0, "thinking"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "arms_crossed"]] })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .05, 330, 330, "BLOOP!", { size: 62, d: 1.2, rot: -6 }) + say("r102", 1280, 280, t, { maxW: 560 }); }
// 23 WIDE: the leaf makes food: orange food dots slip into a tube mouth; the trio inside a big food bubble slips in with them (WHOOSH!)
function shotIntoTube(t) { const a = MK("rtube") - .3, u = eio(clamp((t - a) / 1.2)), cx = lerp(760, 1180, u), cy = lerp(560, 700, u);
  return rideLeaf515(t) + `<ellipse cx="1300" cy="760" rx="300" ry="190" fill="#FFE6C8" stroke="${FOOD515.dk}" stroke-width="14"/><ellipse cx="1300" cy="790" rx="230" ry="130" fill="#F0A860"/>`
    + flowDots515([[300, 300], [800, 500], [1300, 780]], t, 8, .35, (x, y) => fdot515(x, y, 18))
    + foodCrew(t, cx, cy, 250, 210, 190, { poses: { pip: [[0, "cheer"]], momo: [[0, "surprised"]], basil: [[0, "surprised"]] } })
    + chip(t, MK("rmakes") - .1, 520, 160, "THE LEAF MAKES FOOD", 44, "#fff", "#1F7A3A") + sfxWord(t, MK("rtube") - .05, 1460, 420, "WHOOSH!", { size: 76, d: 1.3, rot: -8 })
    + chip(t, MK("rtube") + .1, 1300, 1010, "FOOD-CARRYING TUBE", 46, "#FFFDF6", FOOD515.dk); }
// 24 WIDE: down the stem inside the food-carrying tube (ZOOOM!), the roots coming up from below; a blue water-carrying tube beside carries
// water UP
function shotDown(t) { const r = clamp((t - MK("rroots") + .6) / 1.2), bob = 6 * Math.sin(t * 9);
  return rideFood515(t, { roots: r }) + foodCrew(t, 880, 430 + bob, 300, 250, 230, { poses: { pip: [[0, "surprised"]], momo: [[0, "surprised"], [MK("rroots") - .2, "cheer"], [MK("rroots") + 1.0, "surprised"]], basil: [[0, "surprised"]] } })
    + sfxWord(t, MK("rstem") - .05, 430, 300, "ZOOOM!", { size: 76, d: 1.3, rot: -8 }) + chip(t, MK("rstem") - .1, 230, 520, "DOWN THE STEM", 40, P.sun)
    + chip(t, LA("r104") + .3, 1600, 560, "WATER GOES UP", 36, "#fff", WAT515.dk) + chip(t, MK("rroots") - .1, 880, 1010, "ROOTS", 50, "#fff", "#7A4A1E"); }
// 25 TWO: Pip and Momo on a big food blob at a branching of the tube (a warm tube ground): one way ahead leads to a fruit
function shotFork2(t) { return `<rect width="1920" height="1080" fill="#F6C48E"/>` + `<path d="M0 0 H1920 V1080 H0Z" fill="none"/>`
    + `<ellipse cx="560" cy="380" rx="300" ry="250" fill="#FFE6C8" stroke="${FOOD515.dk}" stroke-width="16"/><ellipse cx="1420" cy="380" rx="300" ry="250" fill="#FFE6C8" stroke="${FOOD515.dk}" stroke-width="16"/>`
    + TF(560, 250, 1.3, starfruit515(110, {})) + TF(1420, 380, 1, [0, 1, 2, 3, 4].map((i) => `<ellipse cx="0" cy="-60" rx="44" ry="66" fill="#F7B7D6" stroke="#C2416E" stroke-width="6" transform="rotate(${i * 72})"/>`).join("") + `<circle r="34" fill="#FFD34D" stroke="#B88A10" stroke-width="6"/>`)
    + `<ellipse cx="960" cy="980" rx="620" ry="120" fill="${FOOD515.fl}" stroke="${FOOD515.dk}" stroke-width="8"/>`
    + stageCast("pip", 760, 960, 420, t, { look: 2, poses: [[0, "thinking"], [LA("r105") - .15, "sit"], [LB("r105") + .1, "thinking"]] }) + stageCast("momo", 1160, 960, 430, t, { flip: true, look: -2, poses: [[0, "surprised"]] }) + say("r105", 960, 160, t, { maxW: 600 }); }
// 26 WIDE: the tube branches into a starfruit and a flower; the riders' bubble goes along the fruit's branch (PLOP!); FRUITS · FLOWERS
function shotFork(t) { const a = LA("r106") - .2, u = clamp((t - a) / 2.4), [x, y] = along515([[960, 1120], [960, 760], [560, 560], [430, 470]], .35 + .6 * u);
  return rideFork515(t) + foodCrew(t, x, y, 70, 60, 64, { poses: { pip: [[0, "surprised"]], momo: [[0, "cheer"], [LA("r106") + 1.0, "surprised"]], basil: [[0, "surprised"]] } })
    + sfxWord(t, MK("rfr") + .2, 760, 260, "PLOP!", { size: 70, d: 1.2, rot: 6 })
    + chip(t, MK("rfr") - .1, 430, 820, "FRUITS", 50, "#fff", "#B88A10") + chip(t, MK("rfl") - .1, 1490, 820, "FLOWERS", 50, "#fff", "#C2416E") + chip(t, MK("revery") - .1, 960, 980, "EVERY PART", 46, P.sun); }
// 27 WIDE: the whole plant (a deep teal ground, the soil cut away): orange paths from the leaves to every part, blue paths up from the roots
function shotWhole(t) { const g = clamp((t - LA("r107") + .2) / 1.0), x = 760, y = 660, k = .78;
  return `<rect width="1920" height="1080" fill="#0F4E5E"/><rect y="${y}" width="1920" height="${1080 - y}" fill="#3A2616"/>` + TF(x, y, k, youngTree515(t, { h: 380, roots: 1, see: 1, food: g, water: g, fruits: SAPF, flowers: SAPFL, ph: .8 }))
    + chip(t, MK("rleaves") - .1, 1340, 560, "FOOD: FROM THE LEAVES", 42, "#fff", FOOD515.dk) + chip(t, MK("rall") - .1, 1340, 670, "TO ALL PARTS", 46, P.sun)
    + chip(t, LA("r107") + .3, 1340, 900, "WATER: UP FROM THE ROOTS", 38, "#fff", WAT515.dk); }
// 28 MED: the trio on a big starfruit in the late sun, waving goodbye; Momo: Every part! Time to go!
function fruitGround(t) { return `<rect width="1920" height="1080" fill="#FFB27A"/><rect width="1920" height="560" fill="#FFD6A0"/>` + TF(960, 300, 6.2, starfruit515(140, {})) + `<rect y="980" width="1920" height="100" fill="#E89A4A" opacity=".5"/>`; }
function shotBye(t, o = {}) { if (o.bare) return fruitGround(t);
  const w0 = LB("r108") + .1;
  return fruitGround(t) + stageCast("pip", 560, 980, 350, t, { look: 2, poses: [[0, "sit"], ...waveOnce(w0 - .3)] }) + stageCast("momo", 960, 980, 360, t, { poses: [[0, "cheer"], [LA("r108") - .15, "sit"], [LB("r108") + .1, "waving"], [LB("r108") + 1.5, "sit"]] })
    + stageCast("basil", 1360, 982, 380, t, { flip: true, look: -2, poses: [[0, "sit"], ...waveOnce(w0)] }) + say("r108", 960, 200, t, { maxW: 520 }); }
// back to size: the trio in the garden by the sapling again
function shotBack(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return bg("gardenv2") + TF(1300, 860, .78, youngTree515(t, { h: 380, fruits: SAPF, flowers: SAPFL, ph: .8 }))
    + stageCast("pip", 460, 900, 330, t, { poses: [[0, "cheer"]], look: 3, jump: [[a + .1, 12]], achieved: true }) + stageCast("momo", 760, 905, 340, t, { poses: [[0, "cheer"]], look: 3 }) + stageCast("basil", 1040, 905, 370, t, { flip: true, poses: [[0, "surprised"]], look: -3 }); }
const SH_RIDE = () => [
  /* 21 WIDE (the ride opens on its wide): the garden close: one big sunlit leaf; the trio on the lawn */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["big-leaf", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the garden close: one big sunlit leaf on the sapling's low branch; the trio on the lawn; Heart: Shrink down, everyone, and ride the food from a leaf!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Flow Rush SHRINK in (the transition kit, ../transitions.js): the trio into the leaf */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotInLeaf(t, { bare: 1 }), at: ridePt(), tint: TRT, scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into the sunlit leaf` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "in-leaf"], scene: "ride", label: "MEDIUM: inside the leaf: the trio on a row of green cells (BLOOP!); Basil: Inside a leaf. Very green. Obviously.", away: 1, render: (t) => shotInLeaf(t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["into-tube"], scene: "ride", label: "WIDE: THE LEAF MAKES FOOD: orange food dots slip into a tube; the trio in a food bubble slips in with them (WHOOSH!): FOOD-CARRYING TUBE", away: 1, render: (t) => shotIntoTube(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "WIDE", subj: ["down-tube"], scene: "ride", label: "WIDE: DOWN THE STEM inside the food-carrying tube (ZOOOM!) to the ROOTS; a blue water-carrying tube beside: WATER GOES UP", away: 1, render: (t) => shotDown(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "TWO", subj: ["pip", "momo", "fork"], scene: "ride", label: "TWO: Pip and Momo on a big food blob at a branching of the tube (a fruit one way, a flower the other)", away: 1, render: (t) => shotFork2(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "WIDE", subj: ["fork-fruit"], scene: "ride", label: "WIDE: the tube branches into a starfruit and a flower (PLOP!): FRUITS · FLOWERS · EVERY PART", away: 1, render: (t) => shotFork(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "WIDE", subj: ["whole-plant"], scene: "ride", label: "WIDE: the whole plant: orange paths FROM THE LEAVES TO ALL PARTS, blue paths UP FROM THE ROOTS", render: (t) => shotWhole(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "MED", subj: ["pip", "momo", "basil", "fruit"], scene: "ride", label: "MEDIUM: the trio on a big starfruit in the late sun, waving; Momo: Every part! Time to go!", away: 1, render: (t) => shotBye(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size in the garden */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotBye(t, { bare: 1 }), dst: shotBack, from: [960, 700], tint: TRT, scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size in the garden` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "garden-back"], scene: "ride", label: "WIDE: back to size: the trio in the garden by the sapling", render: (t) => shotBack(t) + HUD(t) },
];
