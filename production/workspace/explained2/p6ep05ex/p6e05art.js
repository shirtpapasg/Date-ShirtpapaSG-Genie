// p6e05art.js: P6 EP5 Explained "Respiration: Energy From Food, Oxygen, Carbon Dioxide | Do Plants Rest at Night? | P6 EP5" (10 Dec 2026):
// the code art of the episode (no new paintings). It replaces P6 EP3's p6e03art.js in this folder (loaded in its place, after p5e20art.js).
// Reuses P4 EP2's leaf outline and ride ground (leafD02, rideLeaf02), P5 EP18's tiny opening and arrows (tinyOpen518, arrow518, OXC518,
// COC518), P5 EP19's word tags and glow (tag519, glow519), P5 EP15's water drop (wdrop515). Every top-level name ends in 605 (EP5 and EP19's
// lesson: a new name can clash with an older art file).
//   BG.room605        the living room at home (world -192..2112 x -108..1188): a cream wall, a wooden floor, a big window at the right with
//                     curtains and a white sill, a standard lamp at the far right, a framed picture. window._K605 = { day 0..1 }: 0 the
//                     evening (the window dark blue with the Moon and stars, the room dim, the lamp's warm glow), 1 the next morning (a blue
//                     sky, the Sun's glow at the window's top corner, a warm beam over the sill)
//   STOOL605, SILL605, CUP605   where things stand in the room (world): the plant's low stool, the window sill, the cupboard
//   stool605          a small wooden stool (origin its feet's middle)
//   potPlant605       Momo's potted plant (origin the pot's base): a round terracotta pot, a stem, eight broad leaves; o.blanket 0..1 (a
//                     little blue blanket with stars tucked round the pot), o.note (a GOODNIGHT, PLANT card on a stick in the soil), o.sun
//                     0..1 (sunlit), o.dark 0..1 (dimmed, in the dark), o.starch 0..1 (starch grains glowing in two leaves); PLANTLEAF605 the
//                     leaf the ZOOM IN! dives onto, PLANTH605 its height
//   heldBlanket605    the blanket held ONLY in Momo's SITTING (talking) painting (lib.js o.held), so her mouth always moves while she speaks:
//                     o.mode "tuck" (a corner of the blanket in her paws, its edge trailing down towards the plant at her left in the
//                     picture, +x) or "folded" (folded neatly in her arms)
//   cupboard605       a wooden cupboard (origin its foot's middle; 440 x 660): o.open 0..1 the doors open, o.plant (the potted plant inside,
//                     in the dark), o.q a "?" in the dark
//   dayClock605       the 2 DAYS clock: a clock face whose hand goes round twice (o.u 0..1), a Moon and a Sun taking turns, 2 DAYS
//   starchLeaf605     one broad leaf with its starch grains (origin its middle, pointing right; o.L its length): o.n 0..1 how many grains are
//                     left (1 many, 0 none), o.dim 0..1 (in the dark), o.glow 0..1 (new grains glowing), o.shrink 0..1 (each grain shrinking
//                     in turn, giving off ENERGY sparks), o.iodine 0..1 (an iodine stain: brown); LEAFPATH605(L) its outline
//   spark605          one ENERGY spark (a little yellow star burst); sparks605 a ring of them twinkling round a point
//   catSit605         a grey cat sitting (origin its feet's middle; about 300 tall), its tail curling, breathing
//   nightPair605      the night sky: a potted plant and a grey cat side by side under the Moon and stars; o.spark 0..1 ENERGY sparks round both
//   foodChip605       a golden FOOD chip (a rounded tile with the word); o.glow 0..1
//   respIO605         respiration on one card: FOOD and OXYGEN go in (arrows), ENERGY, CARBON DIOXIDE and WATER come out (arrows), round a
//                     glowing FOOD chip in a leaf cell; o.inA, o.outA 0..1
//   rideNight605      the ride's ground inside the leaf at night: rideLeaf02's cells, dimmed dark blue; a vein of water along the bottom;
//                     starch grains in the cells (o.grains 0..1 left; o.burn 0..1 sparks rising from them); a tiny opening at the right
//                     (o.ox OXYGEN tags drifting in, o.co CARBON DIOXIDE and WATER tags drifting out); o.clock a small night-to-dawn clock
//   panels605         the side by side: PHOTOSYNTHESIS (left) and RESPIRATION (right) panels, three rows each (WHO, WHEN, TAKES IN),
//                     joined by plain lines to a leaf in the middle; o.a / o.b lit; o.only "ph" or "re"; o.gas 0..1 the TAKES IN row lit
//   dayNight605       the two-row table: DAY (PHOTOSYNTHESIS and RESPIRATION both glowing) and NIGHT (only RESPIRATION glowing); o.day, o.night
//   iodine605         iodine solution on a leaf from the dark cupboard: a dropper, a drop falling (o.drop 0..1), the stain staying brown
//   cardPic605        the card pictures: 1 STAYS THE SAME (a leaf full of grains, "="), 2 DECREASES (a few grains, a down arrow), 3 INCREASES
//                     (more grains, an up arrow), 0 the lock-in ring's (the shut cupboard and a "?")
//   easelP605         Pip's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 2: "Respiration is just breathing in and
//                     out." (o.strike: red through "is just breathing in and out"; o.fix: the green rewrite "Respiration releases energy from
//                     food." under it); lines 1 and 3 correct
// THE SCIENCE IN THE PICTURES (the script's science checks, P6 words): respiration releases energy from food in every living thing, plants and
// animals, all the time, day and night; it takes in OXYGEN and gives out CARBON DIOXIDE and WATER with the energy; photosynthesis takes in
// CARBON DIOXIDE and needs light, so in the dark no new food is made and the stored starch is used up (the grains go from many to few); a leaf
// tested with iodine after two days in the dark stays brown (little or no starch). Gases are words and arrows, never dots; no particles, no
// molecules; "tiny openings", never stomata; energy is a spark with the word, never "used up".
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e605Wall", [[0, "#FFF1D6"], [1, "#F3D9AE"]]) + lg("e605Floor", [[0, "#C98E5A"], [1, "#9E6838"]]) + lg("e605Night", [[0, "#0E1640"], [.6, "#1E2E6E"], [1, "#33407E"]])
  + lg("e605Day", [[0, "#5FB4F0"], [.6, "#A9DBFA"], [1, "#EAF7FF"]]) + lg("e605Pot", [[0, "#E2875A"], [1, "#B8572E"]], 1, 0) + lg("e605Leaf", [[0, "#6BCB4E"], [1, "#2F8A2C"]])
  + lg("e605Wood", [[0, "#B9824E"], [1, "#8A5A30"]], 1, 0) + lg("e605Blank", [[0, "#8EC8F2"], [1, "#5A9AD6"]]) + lg("e605Sky", [[0, "#0B1236"], [1, "#24306A"]])
  + rg("e605Lamp", [[0, "#FFE7A0", .85], [.5, "#FFC870", .35], [1, "#FFB050", 0]]) + rg("e605Sun", [[0, "#FFFBE0", 1], [.3, "#FFE680", .9], [.65, "#FFC23A", .4], [1, "#FFB020", 0]])
  + rg("e605Glow", [[0, "#FFF6A8", .95], [.5, "#FFE36E", .45], [1, "#FFC83A", 0]]) + rg("e605Moon", [[0, "#FFFBE8", .9], [1, "#C8D8FF", 0]])
  + rg("e605SunBody", [[0, "#FFF8C8"], [.45, "#FFE04A"], [.8, "#FFB81E"], [1, "#F28A12"]]) + rg("e605Gran", [[0, "#FFF6B8", .9], [1, "#FFF6B8", 0]]) + rg("e605Spot", [[0, "#B85A08", .75], [1, "#D9780E", 0]]) + rg("e605Warm", [[0, "#FFE27A", .7], [1, "#FFB020", 0]])
  + rg("e605MoonBody", [[0, "#FFFDF0"], [.6, "#F6ECCB"], [1, "#DCCB9C"]], .38, .34))(window.XDEFSE4C);
const INK605 = INK519, FAM605 = "Atkinson Hyperlegible";
/* fix pass (12 Dec, teacher: "the Sun with a glowing, textured surface"; as P6 EP2's sunGlow602): a real-looking Sun, never a face: a disc
   (radius .8 r) with a limb-darkened surface, drifting granules and two small sunspots, a corona, turning shimmering rays, a warm halo */
function sunTex605(x, y, r, t = 0, o = {}) { const b = 1 + .02 * Math.sin(t * 1.3), R = r * .8 * b, rot = t * 4, RD = Math.PI / 180;
  let s = `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r * 2.3 * b)}" fill="url(#e605Warm)" opacity="${n2(o.halo === undefined ? .55 : o.halo)}"/>`;
  for (let i = 0; i < 16; i++) { const a = (i * 22.5 + rot) * RD, L = R * ((i % 2 ? 1.34 : 1.55) + .06 * Math.sin(t * 2.2 + i * 1.7)), w = R * (i % 2 ? .09 : .13), c = Math.cos(a), sn = Math.sin(a), px = -sn * w, py = c * w;
    s += `<path d="M${n2(x + c * R * .96 + px)} ${n2(y + sn * R * .96 + py)} L${n2(x + c * L)} ${n2(y + sn * L)} L${n2(x + c * R * .96 - px)} ${n2(y + sn * R * .96 - py)}Z" fill="${i % 2 ? "#FFE680" : "#FFC83A"}" opacity="${n2(.75 + .2 * Math.sin(t * 3 + i))}"/>`; }
  s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(R * 1.1)}" fill="#FFE680" opacity="${n2(.45 + .1 * Math.sin(t * 2.4))}"/><circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(R)}" fill="url(#e605SunBody)"/>`;
  if (R > 18) { for (let i = 0; i < 26; i++) { const a = hash(i, 3) * 6.283 + t * .05 * (i % 2 ? 1 : -1), d = R * .86 * Math.sqrt(hash(i, 7)), gr = R * (.07 + .07 * hash(i, 11));
      s += `<circle cx="${n2(x + Math.cos(a) * d)}" cy="${n2(y + Math.sin(a) * d)}" r="${n2(gr)}" fill="url(#e605Gran)" opacity="${n2(.45 + .35 * Math.sin(t * 1.7 + i * 2.3))}"/>`; }
    for (const [a0, d0, k] of [[.9, .45, .1], [2.2, .6, .07]]) { const a = a0 + t * .03; s += `<ellipse cx="${n2(x + Math.cos(a) * R * d0)}" cy="${n2(y + Math.sin(a) * R * d0)}" rx="${n2(R * k)}" ry="${n2(R * k * .7)}" fill="url(#e605Spot)"/>`; } }
  return s + `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(R)}" fill="none" stroke="#FFF3B0" stroke-width="${n2(Math.max(2, R * .03))}" opacity=".7"/>`; }
let _i605 = 0; const id605 = (p) => p + "605_" + (++_i605);
const h605 = (i, s = 1) => hash(i, s + 605);
/* fix pass 12 Dec (audit: the Moon was a pale disc with 2 craters): a glow, a shaded body (lit from the upper left), soft grey seas, eight
   craters with a light rim and a dark inner edge */
const MOONCR605 = [[-.32, -.28, .17], [.28, .32, .13], [.4, -.2, .09], [-.1, .45, .1], [-.5, .15, .08], [.08, -.5, .07], [.55, .12, .06], [-.2, .05, .06]];
const moon605 = (x, y, r) => `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r * 2.4)}" fill="url(#e605Moon)" opacity=".55"/><circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="url(#e605MoonBody)" stroke="#E8D9A8" stroke-width="${n2(r * .05 + 1.5)}"/>`
  + `<path d="M${n2(x - r * .55)} ${n2(y - r * .05)} q${n2(r * .2)} ${n2(-r * .32)} ${n2(r * .5)} ${n2(-r * .2)} q${n2(r * .2)} ${n2(r * .12)} ${n2(r * .05)} ${n2(r * .34)} q${n2(-r * .25)} ${n2(r * .2)} ${n2(-r * .55)} ${n2(-r * .14)}Z" fill="#D8CDA6" opacity=".7"/><ellipse cx="${n2(x + r * .22)}" cy="${n2(y + r * .05)}" rx="${n2(r * .3)}" ry="${n2(r * .2)}" fill="#D8CDA6" opacity=".6"/>`
  + MOONCR605.map(([u, v, k]) => `<circle cx="${n2(x + u * r)}" cy="${n2(y + v * r)}" r="${n2(k * r)}" fill="#E2D6AE" stroke="#FFF8E0" stroke-width="${n2(Math.max(1, r * .025))}"/><path d="M${n2(x + u * r - k * r * .8)} ${n2(y + v * r + k * r * .3)} A${n2(k * r)} ${n2(k * r)} 0 0 0 ${n2(x + u * r + k * r * .6)} ${n2(y + v * r + k * r * .7)}" stroke="#BFAF82" stroke-width="${n2(Math.max(1, r * .03))}" fill="none"/>`).join("")
  + `<path d="M${n2(x + r * .35)} ${n2(y - r * .92)} A${n2(r)} ${n2(r)} 0 0 1 ${n2(x + r * .35)} ${n2(y + r * .92)} A${n2(r * 1.15)} ${n2(r * 1.15)} 0 0 0 ${n2(x + r * .35)} ${n2(y - r * .92)}Z" fill="#B8A878" opacity=".25"/>`;
const stars605 = (x0, y0, w, h, n, t, seed = 1) => [...Array(n)].map((_, i) => { const x = x0 + w * h605(i, seed), y = y0 + h * h605(i, seed + 1), k = .55 + .45 * Math.sin(t * 2.2 + i * 1.7), r = 3 + 4 * h605(i, seed + 2);
  return `<path d="M${n2(x)} ${n2(y - r * 2)} L${n2(x + r * .5)} ${n2(y - r * .5)} L${n2(x + r * 2)} ${n2(y)} L${n2(x + r * .5)} ${n2(y + r * .5)} L${n2(x)} ${n2(y + r * 2)} L${n2(x - r * .5)} ${n2(y + r * .5)} L${n2(x - r * 2)} ${n2(y)} L${n2(x - r * .5)} ${n2(y - r * .5)}Z" fill="#FFF6C8" opacity="${n2(k)}"/>`; }).join("");

/* ================================================================ the living room ================================================================ */
const WIN605 = { x0: 1000, x1: 1640, y0: 230, y1: 690 };
const STOOL605 = [1210, 1000], SILL605 = [1300, 712], CUP605 = [330, 1004];
BG.room605 = () => { const t = window._T || 0, K = window._K605 || {}, day = clamp(K.day || 0), W = WIN605;
  let s = `<rect x="-200" y="-120" width="2330" height="1330" fill="url(#e605Wall)"/>`;
  // the wallpaper's soft stripes, the picture rail, the skirting and the wooden floor
  s += [...Array(24)].map((_, i) => `<rect x="${-200 + i * 100}" y="-120" width="40" height="900" fill="#F6E2BC" opacity=".55"/>`).join("") + `<rect x="-200" y="120" width="2330" height="14" fill="#E2C49A"/>`;
  s += `<rect x="-200" y="790" width="2330" height="420" fill="url(#e605Floor)"/>` + [...Array(9)].map((_, i) => `<path d="M-200 ${830 + i * 46} H2130" stroke="#8A5A30" stroke-width="4" opacity=".55"/>`).join("")
    + [...Array(30)].map((_, i) => `<path d="M${-180 + ((i * 263) % 2300)} ${830 + (i % 8) * 46} v46" stroke="#8A5A30" stroke-width="4" opacity=".45"/>`).join("") + `<rect x="-200" y="770" width="2330" height="28" fill="#F3E6CF" stroke="#C9A878" stroke-width="4"/>`;
  // a framed picture (a hill and a tree) and a small shelf with a jar
  s += `<g transform="translate(720 330)"><rect x="-120" y="-96" width="240" height="180" rx="8" fill="#B9773E" stroke="${INK605}" stroke-width="6"/><rect x="-100" y="-76" width="200" height="140" fill="#DFF1FF"/><path d="M-100 40 Q-30 -20 30 26 Q60 0 100 26 V64 H-100Z" fill="#7CC25A"/><circle cx="56" cy="-34" r="18" fill="#FFD75A"/></g>`;
  // the window: the sky outside (night: deep blue, the Moon and stars; day: blue sky, clouds, the Sun's glow at the top right corner)
  const cw = id605("win"), sky = `<rect x="${W.x0}" y="${W.y0}" width="${W.x1 - W.x0}" height="${W.y1 - W.y0}" fill="url(#e605Night)"/>` + stars605(W.x0, W.y0, W.x1 - W.x0, W.y1 - W.y0 - 120, 18, t, 7)
    + moon605(W.x1 - 150, W.y0 + 120, 54) + `<path d="M${W.x0} ${W.y1 - 90} h90 v-70 h70 v100 h110 v-150 h90 v120 h80 v-80 h100 v40 h100 V${W.y1}H${W.x0}Z" fill="#0A0F2A"/>`
    + [...Array(7)].map((_, i) => `<rect x="${W.x0 + 30 + i * 88}" y="${W.y1 - 60 - (i % 3) * 30}" width="14" height="14" fill="#FFD86A" opacity="${i % 2 ? .8 : .5}"/>`).join("")
    + (day > .01 ? OP(day, `<rect x="${W.x0}" y="${W.y0}" width="${W.x1 - W.x0}" height="${W.y1 - W.y0}" fill="url(#e605Day)"/>` + `<circle cx="${W.x1 - 40}" cy="${W.y0 + 30}" r="220" fill="url(#e605Sun)"/>`
      + [[W.x0 + 150, W.y0 + 130, 1], [W.x0 + 360, W.y0 + 80, .8]].map(([x, y, k]) => TF(x, y, k, `<g fill="#fff" opacity=".92"><ellipse cx="0" cy="0" rx="90" ry="36"/><ellipse cx="56" cy="-20" rx="56" ry="36"/><ellipse cx="-50" cy="-12" rx="50" ry="30"/></g>`)).join("")
      + `<path d="M${W.x0} ${W.y1 - 90} h90 v-70 h70 v100 h110 v-150 h90 v120 h80 v-80 h100 v40 h100 V${W.y1}H${W.x0}Z" fill="#B9CAE0"/>`) : "");
  s += `<clipPath id="${cw}"><rect x="${W.x0}" y="${W.y0}" width="${W.x1 - W.x0}" height="${W.y1 - W.y0}"/></clipPath><g clip-path="url(#${cw})">${sky}</g>`;
  s += `<path d="M${(W.x0 + W.x1) / 2} ${W.y0} V${W.y1} M${W.x0} ${(W.y0 + W.y1) / 2} H${W.x1}" stroke="#FFFFFF" stroke-width="16"/><rect x="${W.x0 - 22}" y="${W.y0 - 22}" width="${W.x1 - W.x0 + 44}" height="${W.y1 - W.y0 + 44}" rx="8" fill="none" stroke="#FFFFFF" stroke-width="24"/><rect x="${W.x0 - 22}" y="${W.y0 - 22}" width="${W.x1 - W.x0 + 44}" height="${W.y1 - W.y0 + 44}" rx="8" fill="none" stroke="${INK605}" stroke-width="5"/>`;
  // the sill (the plant stands here in the morning) and the curtains, tied back
  s += `<rect x="${W.x0 - 70}" y="${W.y1 + 18}" width="${W.x1 - W.x0 + 140}" height="30" rx="8" fill="#FFFFFF" stroke="${INK605}" stroke-width="5"/>`;
  const cur = (x, sd) => `<path d="M${x} ${W.y0 - 60} H${x + sd * 150} Q${x + sd * 80} ${W.y0 + 200} ${x + sd * 110} ${W.y1 - 40} Q${x + sd * 60} ${W.y1 + 60} ${x + sd * 130} ${W.y1 + 150} H${x} Z" fill="#D9506A" stroke="${INK605}" stroke-width="5" stroke-linejoin="round"/><path d="M${x + sd * 40} ${W.y0 - 50} Q${x + sd * 30} ${W.y0 + 200} ${x + sd * 50} ${W.y1 + 130}" stroke="#B83A50" stroke-width="6" fill="none" opacity=".6"/>`;
  s += cur(W.x0 - 60, -1) + cur(W.x1 + 60, 1) + `<rect x="${W.x0 - 260}" y="${W.y0 - 74}" width="${W.x1 - W.x0 + 520}" height="20" rx="10" fill="#8A5A30" stroke="${INK605}" stroke-width="4"/>`;
  // the standard lamp at the far right (lit in the evening)
  s += `<g transform="translate(1930 1000)"><ellipse cx="0" cy="4" rx="90" ry="14" fill="${INK605}" opacity=".2"/><rect x="-60" y="-16" width="120" height="18" rx="8" fill="#6A5A4A"/><rect x="-7" y="-560" width="14" height="546" fill="#8A7A6A"/><path d="M-110 -540 L-70 -700 H70 L110 -540Z" fill="#FFE9B8" stroke="${INK605}" stroke-width="5"/></g>`;
  // the light: the evening room dim with the lamp's warm pool; the morning room bright, a warm beam from the window over the sill
  if (day < .99) s += OP(1 - day, `<rect x="-200" y="-120" width="2330" height="1330" fill="#1C1A4A" opacity=".42"/><circle cx="1930" cy="380" r="520" fill="url(#e605Lamp)"/>`);
  if (day > .01) s += OP(day, `<path d="M${W.x0} ${W.y0} L${W.x1} ${W.y0} L${W.x1 - 120} 1200 L${W.x0 - 700} 1200Z" fill="#FFE27A" opacity=".22"/><rect x="-200" y="-120" width="2330" height="1330" fill="#FFD75A" opacity=".06"/>`);
  return s; };
window.BG_OBST = window.BG_OBST || {};

/* ================================================================ the stool and the potted plant ================================================================ */
const stool605 = () => `<ellipse cx="0" cy="4" rx="140" ry="14" fill="${INK605}" opacity=".2"/><path d="M-100 0 L-80 -180 M100 0 L80 -180 M-40 0 L-30 -180 M40 0 L30 -180" stroke="#8A5A30" stroke-width="18" stroke-linecap="round"/><path d="M-92 -96 H92" stroke="#7A4E28" stroke-width="10"/><rect x="-130" y="-206" width="260" height="34" rx="12" fill="url(#e605Wood)" stroke="${INK605}" stroke-width="5"/>`;
const STOOLH605 = 206;
const POTH605 = 130, PLANTH605 = 420;
const PLANTLEAF605 = [96, -332];   // the leaf the ZOOM IN! dives onto (the upper right leaf's middle), from the pot's base
// the leaf shape (origin its foot, pointing right): broad, a pointed tip
const LEAFPATH605 = (L) => { const W = L * .5; return `M0 0 C${n2(L * .16)} ${n2(-W * .95)} ${n2(L * .72)} ${n2(-W * .9)} ${n2(L)} 0 C${n2(L * .72)} ${n2(W * .82)} ${n2(L * .18)} ${n2(W * .88)} 0 0Z`; };
const leafOn605 = (x, y, a, L, col, dk) => `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(a)})"><path d="${LEAFPATH605(L)}" fill="${col}" stroke="${dk}" stroke-width="4"/><path d="M4 0 Q${n2(L * .5)} ${n2(-L * .04)} ${n2(L * .92)} 0" stroke="#A8E07E" stroke-width="4" fill="none"/></g>`;
const PLEAVES605 = [[-1, -150, 150, 120], [1, -175, 148, 30], [-1, -215, 142, 140], [1, -250, 140, 20], [-1, -285, 132, 150], [1, -312, 124, 335], [-1, -350, 112, 205], [0, -392, 100, 270]];
function potPlant605(t, o = {}) { const bl = clamp(o.blanket || 0), sun = clamp(o.sun || 0), dark = clamp(o.dark || 0), st = clamp(o.starch || 0), sw = 2.2 * Math.sin(t * 1.1) + (o.lean || 0);
  let s = `<ellipse cx="0" cy="6" rx="120" ry="14" fill="${INK605}" opacity=".22"/>`;
  s += `<path d="M-70 0 L-92 ${-POTH605} H92 L70 0Z" fill="url(#e605Pot)" stroke="#7A3A1C" stroke-width="6" stroke-linejoin="round"/><rect x="-104" y="${-POTH605 - 24}" width="208" height="30" rx="8" fill="#D97A4C" stroke="#7A3A1C" stroke-width="6"/>`
    + `<ellipse cx="0" cy="${-POTH605 - 22}" rx="90" ry="12" fill="#4E3424"/>`;
  // the stem and the leaves (the crown sways a little)
  const tr = (y) => sw * (-y - POTH605) / 300, top = -POTH605 - 290;
  s += `<path d="M-7 ${-POTH605 - 20} C-4 ${-POTH605 - 120} ${n2(tr(top) - 5)} ${top + 60} ${n2(tr(top))} ${top} L${n2(tr(top) + 6)} ${top} C${n2(tr(top) + 6)} ${top + 60} 7 ${-POTH605 - 120} 8 ${-POTH605 - 20}Z" fill="#4E8A2E" stroke="#2C5A1C" stroke-width="4"/>`;
  const lc = sun > .02 ? "#6BD04E" : "#4FAE3E";
  PLEAVES605.forEach(([sd, y, L, a], i) => { s += leafOn605(tr(y), y, a + 4 * Math.sin(t * 1.4 + i), L, lc, "#24601C"); });
  if (st > .02) [[3, 6], [5, 5]].forEach(([li]) => { const [sd, y, L, a] = PLEAVES605[li], ar = a * Math.PI / 180; for (let k = 0; k < 5; k++) { const u = .25 + .13 * k, x = tr(y) + Math.cos(ar) * L * u, yy = y + Math.sin(ar) * L * u + (k % 2 ? 6 : -6);
    s += OP(st * (.7 + .3 * Math.sin(t * 4 + k)), `<ellipse cx="${n2(x)}" cy="${n2(yy)}" rx="9" ry="6" fill="#FFF6D0" stroke="#B89A40" stroke-width="2"/>`); } });
  if (sun > .02) s += OP(sun * (.45 + .15 * Math.sin(t * 3)), `<ellipse cx="${n2(tr(top))}" cy="${top + 110}" rx="220" ry="170" fill="url(#e605Glow)"/>`);
  // the note on a stick in the soil: GOODNIGHT, PLANT
  if (o.note) s += `<g transform="translate(-60 ${-POTH605 - 20}) rotate(-8)"><path d="M0 0 V-110" stroke="#8A6A3A" stroke-width="6"/><g filter="url(#dropS)"><rect x="-96" y="-196" width="192" height="96" rx="10" fill="#FFFDF2" stroke="#C9A060" stroke-width="4"/></g>`
    + T(0, -158, "GOODNIGHT,", 28, INK605) + T(0, -120, "PLANT", 30, "#D9506A") + `</g>`;
  // the little blanket tucked round the pot (blue with white stars, a folded hem at the top)
  if (bl > .02) { const hh = lerp(30, POTH605 + 36, bl);
    s += `<path d="M-112 6 Q-122 ${n2(-hh * .5)} -108 ${n2(-hh)} Q0 ${n2(-hh - 22)} 108 ${n2(-hh)} Q124 ${n2(-hh * .5)} 112 6 Q0 18 -112 6Z" fill="url(#e605Blank)" stroke="#2A4E8A" stroke-width="6" stroke-linejoin="round"/>`
      + `<path d="M-110 ${n2(-hh)} Q0 ${n2(-hh - 22)} 110 ${n2(-hh)} L106 ${n2(-hh + 26)} Q0 ${n2(-hh + 6)} -106 ${n2(-hh + 26)}Z" fill="#B8DEFA" stroke="#2A4E8A" stroke-width="5"/>`
      + [[-60, .45], [10, .3], [60, .6], [-20, .75], [80, .85]].map(([x, f]) => { const y = -hh * f + 8; return y < -hh + 30 ? "" : `<path d="M${x} ${n2(y - 10)} l3 7 l8 1 l-6 5 l2 8 l-7 -4 l-7 4 l2 -8 l-6 -5 l8 -1z" fill="#FFFFFF" opacity=".9"/>`; }).join("")
      + `<path d="M104 ${n2(-hh * .6)} q30 20 18 60 q-24 -10 -30 -30" fill="#7AB6EA" stroke="#2A4E8A" stroke-width="5" stroke-linejoin="round"/>`; }
  if (dark > .02) s = `<g style="filter:brightness(${n2(1 - .5 * dark)}) saturate(${n2(1 - .3 * dark)})">${s}</g>`;   /* dimmed in the dark: the plant itself, no box round it */
  return s; }
// Momo's blanket, drawn ONLY on her SITTING (talking) painting (momo_sit_*: her crossed paws at about (500, 384) in the painting's pixels)
function heldBlanket605(o = {}) { return (name, t) => { if (!/^momo_sit_/.test(name)) return ""; const mode = o.mode || "tuck";
  if (mode === "folded") return `<g transform="translate(500 400) rotate(-6)"><rect x="-120" y="-56" width="240" height="112" rx="16" fill="url(#e605Blank)" stroke="#2A4E8A" stroke-width="7"/><path d="M-116 -14 H116 M-116 22 H116" stroke="#2A4E8A" stroke-width="5" opacity=".6"/>`
    + [[-60, -34], [30, 0], [80, 38], [-20, 40]].map(([x, y]) => `<path d="M${x} ${y - 10} l3 7 l8 1 l-6 5 l2 8 l-7 -4 l-7 4 l2 -8 l-6 -5 l8 -1z" fill="#fff"/>`).join("") + `</g>`;
  const w = 6 * Math.sin(t * 2.4);
  return `<path d="M440 360 Q520 330 600 380 Q700 430 ${n2(760 + w)} 560 Q${n2(700 + w)} 600 ${n2(640 + w)} 590 Q590 470 520 430 Q470 410 440 400Z" fill="url(#e605Blank)" stroke="#2A4E8A" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M448 372 Q520 346 596 392" stroke="#B8DEFA" stroke-width="10" fill="none" stroke-linecap="round"/>` + [[560, 420], [640, 470], [690, 540]].map(([x, y]) => `<path d="M${x} ${y - 10} l3 7 l8 1 l-6 5 l2 8 l-7 -4 l-7 4 l2 -8 l-6 -5 l8 -1z" fill="#fff"/>`).join(""); }; }

/* ================================================================ the cupboard and the 2 DAYS clock ================================================================ */
function cupboard605(t, o = {}) { const op = clamp(o.open || 0), W = 440, H = 660;
  let s = `<ellipse cx="0" cy="6" rx="250" ry="18" fill="${INK605}" opacity=".22"/><rect x="${-W / 2 - 14}" y="${-H - 20}" width="${W + 28}" height="34" rx="8" fill="#8A5A30" stroke="${INK605}" stroke-width="6"/>`
    + `<rect x="${-W / 2}" y="${-H}" width="${W}" height="${H}" fill="url(#e605Wood)" stroke="${INK605}" stroke-width="7"/><rect x="${-W / 2 + 18}" y="${-H + 18}" width="${W - 36}" height="${H - 60}" fill="#0C0A1E"/>`
    + `<rect x="${-W / 2 + 18}" y="${-H / 2 - 10}" width="${W - 36}" height="16" fill="#3A2818"/>`;
  if (o.plant) s += TF(0, -46, .62, potPlant605(t, { dark: 1 })) + `<rect x="${-W / 2 + 18}" y="${-H + 18}" width="${W - 36}" height="${H - 60}" fill="#0C0A1E" opacity=".38"/>`;
  if (o.q) s += TF(0, -H * .7, 1, `<circle r="64" fill="${P.sun}" stroke="${INK605}" stroke-width="7"/>` + T(0, 30, "?", 90, INK605));
  // the two doors: each hinged at its outer edge, swinging out (drawn narrower as they open)
  const door = (sd) => { const w = (W / 2 - 4) * Math.cos(op * Math.PI * .46), x0 = sd * (W / 2), x1 = x0 - sd * w, sk = 40 * op;
    return `<path d="M${n2(x0)} ${-H + 4} L${n2(x1)} ${n2(-H + 4 - sk * .3)} L${n2(x1)} ${n2(-4 + sk * .3)} L${n2(x0)} -4Z" fill="url(#e605Wood)" stroke="${INK605}" stroke-width="6" stroke-linejoin="round"/>`
      + `<path d="M${n2(lerp(x0, x1, .15))} ${-H + 50} L${n2(lerp(x0, x1, .85))} ${n2(-H + 50 - sk * .2)} L${n2(lerp(x0, x1, .85))} ${n2(-50 + sk * .2)} L${n2(lerp(x0, x1, .15))} -50Z" fill="none" stroke="#6A4020" stroke-width="5" opacity=".7"/>`
      + `<circle cx="${n2(lerp(x0, x1, .9))}" cy="${-H / 2}" r="10" fill="#E8C060" stroke="${INK605}" stroke-width="4"/>`; };
  s += door(-1) + door(1);
  return s; }
/* fix pass 12 Dec (audit: "2 DAYS" but the hand went round twice, about 2 hours): u 0..1 is now 48 hours from 6 am: the short red hour
   hand turns FOUR times on the 12-hour face; the long hand turns 48 times, so while the clock runs it is a soft spinning blur (crisp when it
   stops; o.run forces either); the face tints with the hour of day (dark at night, white by day) and the Moon / a textured Sun take turns */
function dayClock605(t, o = {}) { const u = clamp(o.u === undefined ? 0 : o.u), h = u * 48, hd = (6 + h) % 24, run = o.run === undefined ? u > .002 && u < .998 : o.run,
    nf = clamp(.5 + .8 * Math.cos(2 * Math.PI * hd / 24)), night = nf > .5, ha = (6 + h) / 12 * 360, ma = h * 360,
    face = `rgb(${Math.round(lerp(255, 118, nf))},${Math.round(lerp(253, 130, nf))},${Math.round(lerp(246, 196, nf))})`;
  let s = `<g filter="url(#drop)"><circle r="150" fill="#FFFDF6"/></g><circle r="140" fill="${face}"/><circle r="150" fill="none" stroke="${INK605}" stroke-width="10"/>` + [...Array(12)].map((_, i) => `<path d="M0 -128 V${i % 3 ? -116 : -106}" stroke="${INK605}" stroke-width="${i % 3 ? 4 : 8}" transform="rotate(${i * 30})"/>`).join("")
    + (run ? `<circle r="96" fill="${INK605}" opacity=".1"/><path d="M0 0 L0 -96 A96 96 0 0 0 ${n2(-96 * Math.sin(1.1))} ${n2(-96 * Math.cos(1.1))}Z" fill="${INK605}" opacity=".28" transform="rotate(${n2(t * 520 % 360)})"/>`
      : `<path d="M0 0 L0 -96" stroke="${INK605}" stroke-width="10" stroke-linecap="round" transform="rotate(${n2(ma)})"/>`)
    + `<path d="M0 0 L0 -64" stroke="#E1251B" stroke-width="10" stroke-linecap="round" transform="rotate(${n2(ha)})"/><circle r="12" fill="${INK605}"/>`;
  s += TF(190, -120, .9, night ? moon605(0, 0, 40) : sunTex605(0, 0, 46, t, { halo: .35 }));
  s += tpill(0, 230, o.label || "2 DAYS", 54, "#fff", INK605, { w: 700 });
  return s; }

/* ================================================================ the leaf with its starch grains ================================================================ */
const LEAFP605 = (L) => { const W = L * .46, x = -L / 2; return `M${n2(x)} 0 C${n2(x + L * .18)} ${n2(-W * 1.05)} ${n2(x + L * .72)} ${n2(-W * 1.0)} ${n2(x + L)} 0 C${n2(x + L * .74)} ${n2(W * .88)} ${n2(x + L * .2)} ${n2(W * .95)} ${n2(x)} 0Z`; };
const GRAINS605 = [[.17, -.06], [.24, .16], [.29, -.2], [.35, .04], [.41, -.13], [.44, .26], [.49, -.3], [.53, .12], [.58, -.08], [.63, .27], [.66, -.24], [.71, .07], [.76, -.12], [.79, .17], [.85, -.01], [.33, .31]].map(([u, v], i) => [u, v, .85 + .35 * h605(i, 63)]);
function starchLeaf605(t, o = {}) { const L = o.L || 900, W = L * .46, x0 = -L / 2, n = clamp(o.n === undefined ? 1 : o.n), dim = clamp(o.dim || 0), gl = clamp(o.glow || 0), sh = clamp(o.shrink || 0), io = clamp(o.iodine || 0), id = id605("lf");
  let s = `<path d="M${n2(x0 - L * .16)} ${n2(L * .05)} L${n2(x0 + 6)} 0" stroke="#2C6A1C" stroke-width="${n2(L * .03)}" stroke-linecap="round"/>`;
  s += `<path d="${LEAFP605(L)}" fill="url(#e605Leaf)" stroke="#1F5A1A" stroke-width="${n2(L * .01 + 3)}"/><clipPath id="${id}"><path d="${LEAFP605(L)}"/></clipPath><g clip-path="url(#${id})">`;
  s += `<path d="M${n2(x0)} 0 Q0 ${n2(-W * .05)} ${n2(-x0 - 10)} 0" stroke="#A8E07E" stroke-width="${n2(L * .012 + 2)}" fill="none"/>`;
  for (let i = 1; i <= 6; i++) { const x = x0 + L * i / 7.2; s += [-1, 1].map((sd) => `<path d="M${n2(x)} 0 Q${n2(x + L * .06)} ${n2(sd * W * .3)} ${n2(x + L * .12)} ${n2(sd * W * .62)}" stroke="#8ED26E" stroke-width="${n2(L * .006 + 1.5)}" fill="none" opacity=".85"/>`).join(""); }
  // the starch grains: cream ovals; n of them left (the last ones fade first); o.shrink: each grain shrinks in turn, a spark rising from it
  const N = GRAINS605.length, keep = n * N;
  GRAINS605.forEach(([u, v, k], i) => { let a = clamp(keep - i); if (a <= .02) return; let r = L * .028 * k, x = x0 + L * u, y = v * W;
    if (sh > 0) { const si = clamp(sh * (N + 2) - i); r *= 1 - .75 * si; if (si > .05 && si < .95) s += OP(Math.sin(Math.PI * si), spark605(x, y - r - L * .03 * si * 2, L / 900 * .9, t)); }
    s += OP(a, `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(r * 1.25)}" ry="${n2(r)}" fill="#FFF6D0" stroke="#B89A40" stroke-width="${n2(L * .003 + 1.5)}"/><ellipse cx="${n2(x - r * .3)}" cy="${n2(y - r * .3)}" rx="${n2(r * .4)}" ry="${n2(r * .25)}" fill="#fff" opacity=".8"/>`); });
  if (gl > .02) s += OP(gl * (.5 + .2 * Math.sin(t * 3)), `<ellipse cx="0" cy="0" rx="${n2(L * .45)}" ry="${n2(W * .6)}" fill="url(#e605Glow)"/>`);
  /* fix pass 12 Dec (audit: iodine on a green leaf): o.pale 0..1 the leaf boiled and soaked in alcohol, its green taken out (a pale cream leaf);
     o.spread 0..1 the brown iodine stain grows a little more with each drop */
  const pl = clamp(o.pale || 0); if (pl > .02) s += `<path d="${LEAFP605(L)}" fill="#F2EDC8" opacity="${n2(pl)}"/>` + OP(pl, `<path d="M${n2(x0)} 0 Q0 ${n2(-W * .05)} ${n2(-x0 - 10)} 0" stroke="#FFFFFF" stroke-width="${n2(L * .012 + 2)}" fill="none" opacity=".6"/>`);
  const sp = 1 + .35 * clamp(o.spread || 0);
  if (io > .02) s += OP(io, `<ellipse cx="${n2(L * .05)}" cy="${n2(W * .05)}" rx="${n2(L * .2 * sp)}" ry="${n2(W * .32 * sp)}" fill="#B8862A" opacity=".85"/><ellipse cx="${n2(L * .02)}" cy="0" rx="${n2(L * .13 * sp)}" ry="${n2(W * .2 * sp)}" fill="#A0701E" opacity=".6"/>`);
  if (dim > .02) s += `<rect x="${n2(x0 - 10)}" y="${n2(-W)}" width="${n2(L + 20)}" height="${n2(2 * W)}" fill="#0E1238" opacity="${n2(.5 * dim)}"/>`;
  s += `</g>`;
  return s; }

/* ================================================================ energy sparks, the cat, the night pair ================================================================ */
const spark605 = (x, y, k = 1, t = 0) => { const r = 1 + .15 * Math.sin(t * 9 + x); return `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(k * r)})"><path d="M0 -30 L7 -8 L30 0 L7 8 L0 30 L-7 8 L-30 0 L-7 -8Z" fill="#FFE36E" stroke="#E0A010" stroke-width="3" stroke-linejoin="round"/><circle r="7" fill="#FFFBE0"/></g>`; };
const sparks605 = (x, y, R, t, n = 5, k = 1, seed = 1) => [...Array(n)].map((_, i) => { const a = i / n * Math.PI * 2 + t * .7 + seed, u = (t * .5 + i / n) % 1;
  return OP(Math.sin(Math.PI * u), spark605(x + Math.cos(a) * R * (.8 + .3 * u), y + Math.sin(a) * R * .7 - 40 * u, k * (.7 + .4 * Math.sin(Math.PI * u)), t)); }).join("");
function catSit605(t, o = {}) { const br = 1 + .02 * Math.sin(t * 2.6), tl = 10 * Math.sin(t * 1.3), blink = (t % 3.7) < .12;
  let s = `<ellipse cx="0" cy="4" rx="120" ry="14" fill="${INK605}" opacity=".22"/>`
    + `<path d="M70 -10 Q170 ${n2(-20 + tl)} 150 ${n2(-120 + tl)} Q140 ${n2(-150 + tl)} 120 ${n2(-130 + tl)}" stroke="#8C8C96" stroke-width="26" fill="none" stroke-linecap="round"/>`
    + `<g transform="scale(1 ${n2(br)})"><path d="M-80 0 Q-100 -120 -50 -170 Q0 -200 50 -170 Q100 -120 80 0Z" fill="#A8A8B2" stroke="${INK605}" stroke-width="6"/><path d="M-30 -20 Q0 -130 30 -20" fill="#E6E6EC"/>`
    + `<rect x="-52" y="-34" width="34" height="34" rx="14" fill="#B8B8C2" stroke="${INK605}" stroke-width="5"/><rect x="18" y="-34" width="34" height="34" rx="14" fill="#B8B8C2" stroke="${INK605}" stroke-width="5"/></g>`
    + `<g transform="translate(0 ${n2(-210 * br)})"><path d="M-62 -20 L-56 -96 L-16 -54Z M62 -20 L56 -96 L16 -54Z" fill="#A8A8B2" stroke="${INK605}" stroke-width="6" stroke-linejoin="round"/><path d="M-50 -40 L-48 -80 L-26 -56Z M50 -40 L48 -80 L26 -56Z" fill="#F2B6C2"/>`
    + `<ellipse cx="0" cy="0" rx="78" ry="66" fill="#A8A8B2" stroke="${INK605}" stroke-width="6"/>`
    + (blink ? `<path d="M-38 -6 q12 8 24 0 M14 -6 q12 8 24 0" stroke="${INK605}" stroke-width="5" fill="none" stroke-linecap="round"/>` : `<ellipse cx="-26" cy="-6" rx="13" ry="16" fill="#3A8A3A"/><ellipse cx="26" cy="-6" rx="13" ry="16" fill="#3A8A3A"/><ellipse cx="-26" cy="-6" rx="5" ry="13" fill="${INK605}"/><ellipse cx="26" cy="-6" rx="5" ry="13" fill="${INK605}"/>`)
    + `<path d="M-7 16 h14 l-7 8z" fill="#E86A7A"/><path d="M0 24 q-10 12 -20 4 M0 24 q10 12 20 4" stroke="${INK605}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-36 18 h-40 M-36 26 l-38 10 M36 18 h40 M36 26 l38 10" stroke="#fff" stroke-width="3" opacity=".85"/></g>`;
  return s; }
function nightPair605(t, o = {}) { const sp = clamp(o.spark || 0);
  let s = `<rect width="1920" height="1080" fill="url(#e605Sky)"/>` + stars605(0, 0, 1920, 640, 40, t, 3) + moon605(1600, 190, 80)
    + `<path d="M-20 860 Q480 800 960 840 Q1440 880 1940 830 V1100 H-20Z" fill="#1E3A2A"/><path d="M-20 900 Q600 860 1940 900 V1100 H-20Z" fill="#16301F"/>`;
  s += TF(640, 940, 1.25, potPlant605(t, {})) + TF(1240, 920, 1.25, catSit605(t));
  s += `<rect width="1920" height="1080" fill="#0E1238" opacity=".18"/>`;
  if (sp > .02) s += OP(sp, glow519(640, 560, 260, .5) + glow519(1240, 640, 240, .5) + sparks605(640, 560, 230, t, 6, 1.2, 1) + sparks605(1240, 640, 210, t, 6, 1.2, 3));
  return s; }
const foodChip605 = (k = 1, glow = 0) => `<g transform="scale(${n2(k)})">${glow > .02 ? `<circle r="150" fill="url(#e605Glow)" opacity="${n2(glow)}"/>` : ""}<rect x="-90" y="-52" width="180" height="104" rx="30" fill="#FFC83A" stroke="#8A5A00" stroke-width="7"/><path d="M-60 -30 H40" stroke="#FFF0B0" stroke-width="8" stroke-linecap="round" opacity=".8"/>${T(0, 16, "FOOD", 44, "#5A3A00")}</g>`;
/* fix pass 12 Dec (audit: still arrows): white chevrons that keep running along an arrow518 from its tail to its head (gases are words and
   arrows, never dots: these are arrow marks); k 0..1 the arrow drawn, ph a phase */
function flow605(x0, y0, x1, y1, t, k = 1, ph = 0, w = 34) { if (k < .98) return ""; const L = Math.hypot(x1 - x0, y1 - y0) - w * 1.6, ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI; let s = "";
  for (let i = 0; i < 3; i++) { const q = (t * .7 + ph + i / 3) % 1, x = 14 + q * (L - 20); s += `<path d="M${n2(x - 9)} ${n2(-w * .3)} L${n2(x + 5)} 0 L${n2(x - 9)} ${n2(w * .3)}" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${n2(.85 * Math.sin(Math.PI * q))}"/>`; }
  return `<g transform="translate(${n2(x0)} ${n2(y0)}) rotate(${n2(ang)})">${s}</g>`; }
// respiration on one card: a leaf cell with a glowing FOOD chip; FOOD and OXYGEN in (left), ENERGY, CARBON DIOXIDE, WATER out (right)
function respIO605(t, o = {}) { const ia = clamp(o.inA === undefined ? 1 : o.inA), oa = clamp(o.outA === undefined ? 1 : o.outA);
  let s = `<g filter="url(#drop)"><ellipse cx="960" cy="560" rx="330" ry="250" fill="#7CCB5A"/></g><ellipse cx="960" cy="560" rx="330" ry="250" fill="none" stroke="#2E7A22" stroke-width="10"/>`
    + [...Array(7)].map((_, i) => `<ellipse cx="${n2(780 + 360 * h605(i, 71))}" cy="${n2(420 + 280 * h605(i, 72))}" rx="40" ry="26" fill="#5FAE40" opacity=".6"/>`).join("")
    + TF(960, 560, 1.1, foodChip605(1, .6 + .2 * Math.sin(t * 4)));
  /* fix pass 12 Dec (audit, must: the ENERGY pill sat under the key-word shelf at 1640,240, so ENERGY was never seen): the three out-arrows
     now fan out below the shelf (ENERGY on top, its pill at the arrow's head, sparks rising off it); every arrow carries running chevrons */
  s += arrow518(230, 420, 640, 500, OXC518, ia, 34) + flow605(230, 420, 640, 500, t, ia, 0) + OP(ia, TF(330, 360, 1, tag519("OXYGEN", 40)));
  s += arrow518(1285, 480, 1560, 450, "#E0A010", oa, 34) + flow605(1285, 480, 1560, 450, t, oa, .3) + OP(oa, TF(1730, 450, 1, tpill(0, 0, "ENERGY", 40, "#FFE36E", INK605, { w: 700 })) + sparks605(1730, 440, 120, t, 4, .7, 5));
  s += arrow518(1290, 575, 1640, 600, COC518, oa, 34) + flow605(1290, 575, 1640, 600, t, oa, .6) + OP(oa, TF(1640, 676, 1, tag519("CARBON DIOXIDE", 36)));
  s += arrow518(1280, 660, 1640, 820, "#3AA6E8", oa, 34) + flow605(1280, 660, 1640, 820, t, oa, .1) + OP(oa, TF(1660, 892, 1, tag519("WATER", 38)));
  return s; }

/* ================================================================ the ride: inside the leaf at night ================================================================ */
const RGR605 = [[420, 330], [760, 260], [1120, 330], [1460, 280], [560, 600], [940, 560], [1300, 620], [1650, 540]];
function rideNight605(t, o = {}) { const gr = clamp(o.grains === undefined ? 1 : o.grains), bu = clamp(o.burn || 0), ox = clamp(o.ox || 0), co = clamp(o.co || 0);
  let s = rideLeaf02(t, {}) + `<rect width="1920" height="1080" fill="#0E1446" opacity=".58"/>`;
  s += `<path d="M-40 1010 C400 960 900 990 1960 1000" stroke="#4A8AC0" stroke-width="80" fill="none" opacity=".8"/><path d="M-40 1010 C400 960 900 990 1960 1000" stroke="#86C0E8" stroke-width="30" fill="none" opacity=".55"/>`;
  // the starch grains in the cells (cream ovals, dimmed by the dark), shrinking as respiration uses them; ENERGY sparks rising from them
  RGR605.forEach(([x, y], i) => { const k = clamp(gr * 1.4 - i * .05) * (1 - .55 * bu * (.5 + .5 * Math.sin(i))), r = 34 * (.4 + .6 * k);
    s += `<ellipse cx="${x}" cy="${y}" rx="${n2(r * 1.3)}" ry="${n2(r)}" fill="#F2E6B8" stroke="#8A7A40" stroke-width="4" opacity=".92"/><ellipse cx="${n2(x - r * .35)}" cy="${n2(y - r * .3)}" rx="${n2(r * .4)}" ry="${n2(r * .25)}" fill="#fff" opacity=".6"/>`;
    if (bu > .02) { const u = (t * .6 + i * .37) % 1; s += OP(bu * Math.sin(Math.PI * u), spark605(x + 20 * Math.sin(i + u * 4), y - r - 90 * u, .8, t)); } });
  // the tiny opening at the right (to the air outside)
  s += `<g transform="translate(1700 860)"><ellipse rx="190" ry="80" fill="#1E5A22" stroke="#123A16" stroke-width="8"/><path d="M-130 0 C-110 -46 110 -46 130 0 C110 46 -110 46 -130 0Z" fill="#06081C"/><path d="M-130 0 C-110 -46 110 -46 130 0" stroke="#5FA83A" stroke-width="10" fill="none"/></g>`;
  if (ox > .02) for (let i = 0; i < 2; i++) { const u = ((t * .35 + i * .5) % 1); s += OP(ox * Math.min(1, 2.5 * Math.sin(Math.PI * u)), TF(lerp(1720, 1260, u), lerp(860, 520, u) + 26 * i, 1, tag519("OXYGEN", 36))); }
  if (co > .02) for (let i = 0; i < 2; i++) { const u = ((t * .3 + i * .5 + .25) % 1); s += OP(co * Math.min(1, 2.5 * Math.sin(Math.PI * u)), TF(lerp(1240, 1600, u) - 40 * i, lerp(470, 780, u), 1, tag519(i ? "WATER" : "CARBON DIOXIDE", 34))); }
  return s; }

/* ================================================================ the side by side: photosynthesis and respiration ================================================================ */
const sunIcon605 = (k = 1) => `<g transform="scale(${n2(k)})"><circle r="40" fill="#FFC83A" stroke="#C98A00" stroke-width="5"/>${[...Array(8)].map((_, i) => { const a = i * Math.PI / 4; return `<path d="M${n2(54 * Math.cos(a))} ${n2(54 * Math.sin(a))} l${n2(18 * Math.cos(a))} ${n2(18 * Math.sin(a))}" stroke="#FFB52E" stroke-width="8" stroke-linecap="round"/>`; }).join("")}</g>`;
const plantIcon605 = (k = 1) => `<g transform="scale(${n2(k)})"><path d="M-30 0 L-38 -50 H38 L30 0Z" fill="#D97A4C" stroke="#7A3A1C" stroke-width="5"/><path d="M0 -50 V-120" stroke="#3E7A2A" stroke-width="7"/>${leafOn605(0, -80, 200, 60, "#4FAE3E", "#24601C")}${leafOn605(0, -100, -20, 60, "#4FAE3E", "#24601C")}${leafOn605(0, -118, 250, 44, "#4FAE3E", "#24601C")}</g>`;
const catIcon605 = (k = 1) => `<g transform="scale(${n2(k)})">${TF(0, 0, .42, catSit605(0))}</g>`;
const PANX605 = [430, 1490];
function panels605(t, o = {}) { const a = clamp(o.a === undefined ? 1 : o.a), b = clamp(o.b === undefined ? 1 : o.b), g = clamp(o.gas === undefined ? 1 : o.gas);
  /* fix pass 12 Dec (audit: the panels sat still for 14 s): the links to the leaf carry small arrowheads running into it (photosynthesis) and out
     of it (respiration), the leaf breathes, the sun turns and glows, the Moon glows, the IN badges pulse; the cat no longer covers its words */
  let s = o.only ? "" : `<path d="M${PANX605[0] + 250} 560 H800 M1120 560 H${PANX605[1] - 250}" stroke="${INK605}" stroke-width="7" stroke-linecap="round"/>` + TF(960, 560, 1 + .03 * Math.sin(t * 2), `<g transform="scale(.42)">${starchLeaf605(t, { L: 600, n: 0 })}</g>`)
    + [0, 1].map((j) => [0, .5].map((ph) => { const q = (t * .5 + ph) % 1, x = j ? lerp(1130, PANX605[1] - 262, q) : lerp(PANX605[0] + 262, 790, q);
      return `<path d="M${n2(x - 10)} 548 L${n2(x + 4)} 560 L${n2(x - 10)} 572" stroke="${INK605}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${n2(Math.sin(Math.PI * q))}"/>`; }).join("")).join("");
  const pul = 1 + .07 * Math.sin(t * 3.2);
  const panel = (x, head, col, k) => `<g filter="url(#drop)"><rect x="${x - 250}" y="200" width="500" height="720" rx="34" fill="#FFFDF6" opacity="${n2(.55 + .45 * k)}"/></g><rect x="${x - 250}" y="200" width="500" height="100" rx="34" fill="${col}"/>` + T(x, 268, head, head.length > 12 ? 44 : 50, "#fff", { ls: 3 });
  const row = (x, y, icon, lab, k, col) => OP(.35 + .65 * k, TF(x - 150, y, 1, icon) + T(x - 62, y + 14, lab, lab.length > 12 ? 30 : 36, col || INK605, { a: "start" }));
  if (o.only !== "re") { const x = PANX605[0];
    s += panel(x, "PHOTOSYNTHESIS", "#2E8A3A", a) + row(x, 420, TF(0, 60, 1, plantIcon605(.85)), "ONLY PLANTS", a, "#2E6A1C") + row(x, 610, sunTex605(0, 0, 46, t, { halo: .35 }), "ONLY IN LIGHT", a, "#B8860B")
      + row(x, 790, `<g transform="scale(${n2(pul)})"><circle r="40" fill="${COC518}" stroke="${INK605}" stroke-width="5"/>` + T(0, 12, "IN", 30, "#fff") + `</g>`, "CARBON DIOXIDE", a * (.3 + .7 * g), "#5A4A8A")
      + OP(a, T(x + 50, 860, "TAKES IN", 26, "#6A6A7A", { ls: 3 })); }
  if (o.only !== "ph") { const x = PANX605[1];
    s += panel(x, "RESPIRATION", "#D9622B", b) + row(x, 420, TF(-54, 60, 1, plantIcon605(.62)) + TF(22, 58, .7, catIcon605(1)), "PLANTS, ANIMALS", b, "#A0441A") + row(x, 610, sunTex605(-34, 0, 28, t, { halo: .3 }) + moon605(40, 4, 26), "ALL THE TIME", b, "#1E2E6E")
      + row(x, 790, `<g transform="scale(${n2(2 - pul)})"><circle r="40" fill="${OXC518}" stroke="${INK605}" stroke-width="5"/>` + T(0, 12, "IN", 30, "#fff") + `</g>`, "OXYGEN", b * (.3 + .7 * g), "#06705A")
      + OP(b, T(x + 50, 860, "TAKES IN", 26, "#6A6A7A", { ls: 3 })); }
  return s; }
// the gas rows' places (for the red traces): panel x, row y = 780
function dayNight605(t, o = {}) { const d = clamp(o.day || 0), nt = clamp(o.night || 0);
  const cell = (x, y, lab, col, on, k) => { const lit = on * k; return lit > .5 ? TF(x, y, 1 + .025 * Math.sin(t * 3.4 + x * .01), cell0(0, 0, lab, col, on, k)) : cell0(x, y, lab, col, on, k); };
  const cell0 = (x, y, lab, col, on, k) => { const lit = on * k; return `<g filter="url(#dropS)"><rect x="${x - 250}" y="${y - 70}" width="500" height="140" rx="26" fill="${on ? col : "#4A4A5E"}" opacity="${n2(on ? .35 + .65 * k : .55)}"/></g>`
    + (lit > .02 ? OP(lit * (.5 + .2 * Math.sin(t * 4)), `<rect x="${x - 262}" y="${y - 82}" width="524" height="164" rx="34" fill="none" stroke="${P.sun}" stroke-width="10"/>`) : "") + T(x, y + 14, lab, 40, on ? "#fff" : "#B8B8C8", { ls: 2 })
    + (on ? "" : T(x + 200, y + 18, "✗", 50, "#E86A7A")); };
  let s = `<rect width="1920" height="1080" fill="#FFF6E4"/>`;
  /* fix pass 12 Dec (audit: the grid sat still): a textured glowing Sun, a glowing Moon, and the lit cells breathe */
  s += `<rect x="0" y="0" width="1920" height="520" fill="#CFEAFF"/>` + sunTex605(160, 280, 96, t, { halo: .6 });
  s += `<rect x="0" y="540" width="1920" height="540" fill="#1A2350"/>` + stars605(0, 560, 340, 500, 10, t, 9) + `<circle cx="160" cy="800" r="${n2(150 + 10 * Math.sin(t * 1.8))}" fill="url(#e605Moon)" opacity="${n2(.4 + .15 * Math.sin(t * 1.8))}"/>` + moon605(160, 800, 64);
  s += T(160, 470, "DAY", 52, "#1F4F8A", { ls: 4 }) + T(160, 1010, "NIGHT", 52, "#FFF6C8", { ls: 4 });
  s += cell(720, 280, "PHOTOSYNTHESIS", "#2E8A3A", 1, d) + cell(1400, 280, "RESPIRATION", "#D9622B", 1, d);
  s += cell(720, 800, "PHOTOSYNTHESIS", "#2E8A3A", 0, nt) + cell(1400, 800, "RESPIRATION", "#D9622B", 1, nt);
  return s; }

/* ================================================================ the iodine test, the card pictures ================================================================ */
/* fix pass 12 Dec (audit: the test was done on a green leaf, the dropper still): o.pale 0..1 the leaf made ready (boiled, then in alcohol:
   pale), o.drop 0..1 the first drop falling and the brown stain spreading, o.drips the later drops (each one falls and the stain grows) */
function iodine605(t, o = {}) { const dr = clamp(o.drop || 0), st = clamp((dr - .55) / .45), nd = o.drips || 0, k = Math.floor(nd), q = nd - k;
  let s = `<rect width="1920" height="1080" fill="#EAF2F6"/><g opacity=".35">${[...Array(9)].map((_, i) => `<path d="M${i * 240} 0 V1080 M0 ${i * 240} H1920" stroke="#C8D6DE" stroke-width="6"/>`).join("")}</g>`
    + `<g filter="url(#drop)"><ellipse cx="900" cy="640" rx="560" ry="300" fill="#FFFFFF"/></g>` + TF(900, 640, 1, starchLeaf605(t, { L: 820, n: 0, iodine: st, pale: o.pale === undefined ? 1 : o.pale, spread: clamp((k + (q > .55 ? (q - .55) / .45 : 0)) / 4) }));
  const fall = dr > .02 && dr < .58 ? dr : nd > 0 && q < .58 ? q : -1, dy = lerp(0, 300, clamp(fall / .55)), dx = 900, sq = fall > .4 && fall < .58 ? 1 : 0;
  s += `<g transform="translate(${dx} 250)"><rect x="-26" y="-140" width="52" height="150" rx="14" fill="#E8EEF4" stroke="${INK605}" stroke-width="6"/><rect x="-22" y="-60" width="44" height="64" fill="#B8862A" opacity=".85"/><path d="M-12 10 L0 60 L12 10Z" fill="#E8EEF4" stroke="${INK605}" stroke-width="5"/><g transform="scale(${n2(1 + .12 * sq)} ${n2(1 - .1 * sq)})" transform-origin="0 -170"><path d="M-30 -200 Q0 -240 30 -200 V-140 H-30Z" fill="#E1251B" stroke="${INK605}" stroke-width="6"/></g></g>`;
  if (fall >= 0) s += `<path d="M${dx} ${n2(320 + dy - 30)} Q${dx + 20} ${n2(320 + dy)} ${dx} ${n2(320 + dy + 16)} Q${dx - 20} ${n2(320 + dy)} ${dx} ${n2(320 + dy - 30)}Z" fill="#B8862A" stroke="${INK605}" stroke-width="4"/>`;
  const rq = nd > 0 ? clamp((q - .55) / .4) : dr > .55 ? clamp((dr - .55) / .4) : 0; if (rq > 0 && rq < 1) s += `<ellipse cx="${dx + 40}" cy="645" rx="${n2(60 + 120 * rq)}" ry="${n2(30 + 60 * rq)}" fill="none" stroke="#D8A850" stroke-width="5" opacity="${n2(1 - rq)}"/>`;
  return s; }
/* fix pass 12 Dec: how the leaf is made ready for the iodine test, three small step tiles (origin the middle tile's centre, 250 px apart):
   1 BOIL IN WATER, 2 ALCOHOL: GREEN OUT (the alcohol turns green as the leaf goes pale), 3 ADD IODINE; o.k [k1,k2,k3], o.on the lit tile, o.g 0..1 */
function prepSteps605(t, o = {}) { const k = o.k || [1, 1, 1], g = clamp(o.g === undefined ? 1 : o.g);
  const lf = (L, pale, rot) => `<g transform="rotate(${n2(rot)}) translate(${n2(-L / 2)} 0)"><path d="${LEAFPATH605(L)}" fill="rgb(${Math.round(lerp(79, 242, pale))},${Math.round(lerp(174, 237, pale))},${Math.round(lerp(62, 200, pale))})" stroke="${pale > .5 ? "#B8AE80" : "#24601C"}" stroke-width="3"/></g>`;
  const glass = (w, h, water) => `<path d="M${-w / 2} ${-h} V-8 Q${-w / 2} 0 ${-w / 2 + 10} 0 H${w / 2 - 10} Q${w / 2} 0 ${w / 2} -8 V${-h}" fill="#EAF6FF" fill-opacity=".6" stroke="${INK605}" stroke-width="5"/><rect x="${-w / 2 + 5}" y="${-h * water}" width="${w - 10}" height="${h * water - 5}" rx="6" fill="#A9D8F2" opacity=".85"/>`;
  const bub = (w, h, n, sp, seed) => [...Array(n)].map((_, i) => { const q = (t * sp + h605(i, seed)) % 1; return `<circle cx="${n2((h605(i, seed + 1) - .5) * (w - 24))}" cy="${n2(-8 - q * (h - 14))}" r="${n2(3 + 4 * h605(i, seed + 2))}" fill="#fff" stroke="#6AA8C8" stroke-width="2" opacity="${n2(1 - q * .7)}"/>`; }).join("");
  const flame = (x, y) => `<path d="M${x - 22} ${y} Q${x - 24} ${n2(y - 26 - 6 * Math.sin(t * 13))} ${x} ${n2(y - 46 - 8 * Math.sin(t * 9))} Q${x + 24} ${n2(y - 26 - 6 * Math.sin(t * 11))} ${x + 22} ${y}Z" fill="#FF8A1E"/>`;
  const tile = (i, inner, lab) => { const kk = clamp(k[i - 1]); if (kk < .02) return ""; const lit = o.on === i;
    return TF(0, (i - 2) * 250, spring(kk, 0, .5) * (lit ? 1.04 : 1), `<g filter="url(#dropS)"><rect x="-150" y="-112" width="300" height="224" rx="26" fill="#FFFFFF" stroke="${lit ? P.sun : "#B9C4CE"}" stroke-width="${lit ? 9 : 5}"/></g>`
      + inner + `<circle cx="-118" cy="-80" r="24" fill="${P.sun}" stroke="${INK605}" stroke-width="4"/>` + T(-118, -70, String(i), 30, INK605) + T(0, 96, lab, 25, INK605)); };
  let s = "";
  for (const yy of [125, 375]) if (k[yy < 200 ? 1 : 2] > .3) s += `<path d="M0 ${yy - 230} V${yy - 216}" stroke="${INK605}" stroke-width="6" stroke-linecap="round"/><path d="M-12 ${yy - 220} L0 ${yy - 206} L12 ${yy - 220}" fill="none" stroke="${INK605}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += tile(1, `<g transform="translate(0 62)"><rect x="-58" y="0" width="116" height="10" rx="5" fill="#5E6A78"/>${flame(-18, 0)}${flame(20, 0)}<g transform="translate(0 -6)">${glass(110, 120, .8)}${TF(0, -46, 1, lf(64, 0, 20 + 8 * Math.sin(t * 3)))}${bub(110, 96, 9, .9, 11)}</g></g>`, "BOIL IN WATER")
    + tile(2, `<g transform="translate(0 64)">${glass(130, 110, .72)}${bub(130, 80, 5, .6, 21)}<g transform="translate(14 -14) rotate(8)"><rect x="-17" y="-128" width="34" height="122" rx="17" fill="#EAF6FF" fill-opacity=".6" stroke="${INK605}" stroke-width="4"/><rect x="-13" y="-92" width="26" height="82" rx="13" fill="rgb(${Math.round(lerp(236, 120, g))},${Math.round(lerp(246, 196, g))},${Math.round(lerp(250, 90, g))})" opacity=".9"/>${TF(0, -54, 1, lf(48, g, 90))}</g></g>`, "ALCOHOL: GREEN OUT")
    + tile(3, `<g transform="translate(0 -14)">${lf(150, 1, 0)}<rect x="30" y="-96" width="18" height="60" rx="6" fill="#E8EEF4" stroke="${INK605}" stroke-width="3"/><path d="M30 -96 Q39 -112 48 -96Z" fill="#E1251B" stroke="${INK605}" stroke-width="3"/><path d="M39 -26 C32 -16 34 -8 39 -8 C44 -8 46 -16 39 -26Z" fill="#B8862A" opacity="${n2(.6 + .4 * Math.sin(t * 4))}"/></g>`, "ADD IODINE");
  return s; }
function cardPic605(t, n) { const bg = `<rect x="-300" y="-300" width="600" height="600" fill="${["#E6F2FF", "#EAF6DC", "#FFF1E0", "#EAF6DC"][n]}"/>`;
  if (n === 0) return `<rect x="-300" y="-300" width="600" height="600" fill="#1A2350"/>` + TF(0, 250, .62, cupboard605(t, { open: 0 })) + TF(130, -150, .8, `<circle r="70" fill="${P.sun}" stroke="${INK605}" stroke-width="8"/>` + T(0, 32, "?", 96, INK605));
  const leaf = TF(-20, 20, .58, starchLeaf605(t, { L: 760, n: [0, 1, .22, 1][n], glow: n === 3 ? .8 : 0 })), mark = n === 1 ? T(170, -120, "=", 150, "#2F6FD6")
    : n === 2 ? `<path d="M190 -200 V-40 M140 -100 L190 -40 L240 -100" stroke="#E1251B" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    : `<path d="M190 -40 V-200 M140 -140 L190 -200 L240 -140" stroke="#2E8A3A" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  return bg + leaf + mark; }

/* ================================================================ Pip's MY NOTES easel ================================================================ */
// THREE statements; the mistake is LINE 2 ("Respiration is just breathing in and out."): "is just breathing" and "in and out." struck through
// in red, the green rewrite under it ("Respiration releases energy from food.", one row); lines 1 and 3 correct. Line 3 moves down when the
// rewrite opens under line 2.
const NTS605 = 46, NX605 = -650;
const lungs605 = (k = 1, t = 0) => { const b = 1 + .05 * Math.sin(t * 3); return `<g transform="scale(${n2(k)})"><path d="M0 -70 V-24 M0 -24 L-18 -8 M0 -24 L18 -8" stroke="#B5455F" stroke-width="10" stroke-linecap="round" fill="none"/>`
  + `<g transform="scale(${n2(b)})"><path d="M-14 -14 C-60 -36 -84 20 -76 52 C-66 76 -24 70 -14 50Z" fill="#F29AAE" stroke="#B5455F" stroke-width="6"/><path d="M14 -14 C60 -36 84 20 76 52 C66 76 24 70 14 50Z" fill="#F29AAE" stroke="#B5455F" stroke-width="6"/></g></g>`; };
function easelP605(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK605, z = NTS605) => `<text x="${n2(x)}" y="${y}" font-family="${FAM605}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#2F6FD6"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = fx > .02 ? 66 : 0, X = (str) => NX605 + tw(str, NTS605, 700, FAM605);
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  const y1 = -826;
  s += band(0, y1, 150) + num(1, y1 + 46) + row(NX605, y1 + 62, "Plants respire all the time,") + row(NX605, y1 + 120, "day and night.");
  const y2 = y1 + 164, a0 = "Respiration ", a1 = "is just breathing", b1 = "in and out.", xa = X(a0), xb = X(a0 + a1), xc = NX605, xd = X(b1);
  const gone = st > .5 ? "#8E86A8" : INK605;
  s += `<path d="M-720 ${y2 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 4, 150 + g) + num(2, y2 + 44) + row(NX605, y2 + 60, a0) + row(xa, y2 + 60, a1, gone) + row(xc, y2 + 118, b1, gone);
  if (st > .02) { const u1 = clamp(st * 2), u2 = clamp(st * 2 - 1);
    s += `<path d="M${n2(xa - 8)} ${y2 + 44} H${n2(xa - 8 + (xb - xa + 16) * u1)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>` + (u2 > .02 ? `<path d="M${n2(xc - 8)} ${y2 + 102} H${n2(xc - 8 + (xd - xc + 16) * u2)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>` : ""); }
  if (fx > .02) { const f1 = "Respiration releases energy from food.", fz = 42, w = tw(f1, fz, 700, FAM605), cid = id605("pfx");
    s += `<clipPath id="${cid}"><rect x="${NX605 - 40}" y="${y2 + 136}" width="${n2(fx * (w + 120))}" height="62"/></clipPath>`
      + `<g clip-path="url(#${cid})"><path d="M${NX605 + 4} ${y2 + 154} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX605 + 40}" y="${y2 + 184}" font-family="${FAM605}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text></g>`; }
  const y3 = y2 + 164 + g;
  s += `<path d="M-720 ${y3 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 150) + num(3, y3 + 44) + row(NX605, y3 + 60, "Photosynthesis happens") + row(NX605, y3 + 118, "only in light.");
  // the doodles (right column): 1 a plant under the Moon; 2 a pair of lungs breathing; 3 a plant under the Sun
  const bx = 520;
  s += `<g transform="translate(${bx} ${y1 + 76})"><rect x="-120" y="-70" width="240" height="140" rx="14" fill="#1A2350"/>` + moon605(70, -30, 22) + TF(-30, 60, .7, plantIcon605(1)) + `</g>`;
  s += `<g transform="translate(${bx} ${y2 + 70})">` + lungs605(1, t) + `</g>`;
  s += `<g transform="translate(${bx} ${y3 + 76})"><rect x="-120" y="-70" width="240" height="140" rx="14" fill="#CFEAFF"/>` + TF(70, -30, .45, sunIcon605(1)) + TF(-30, 60, .7, plantIcon605(1)) + `</g>`;
  const Hh = 790 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK605}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="${-930 + Hh + 30}" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${Hh}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#DCEBFF"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#2F6FD6", { a: "start", ls: 5 }) + s; }
