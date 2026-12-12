// p6e02art.js: P6 EP2 Explained "The Sun: Primary Source, Directly, Indirectly | Does Your Breakfast Run on Sunshine? | P6 EP2" (10 Dec 2026):
// the code art of the episode (no new paintings). Loaded after p5e20art.js (P5 EP21's p5e21art.js is not loaded). Reuses the farm hen
// (trail.js hen(), its fHen / fEgg gradients), the house lizard (props.js cicak) and EP19's glow (glow519).
// Every top-level name ends in 602 (EP5 and EP19's lesson: a new name can clash with an older art file).
//   BG.kitchen602      the breakfast room at home (world -192..2112 x -108..1188): a cream wall, a wall clock, a window at the right with
//                      blinds (window._K602 = { open 0..1 the blinds pulled up, sun 0..1 the sunshine pouring in }); shut, the room is dim
//   table602           the breakfast table (drawn IN FRONT of the cast, through the same camera): a gingham cloth, a plate with a slice of
//                      kaya toast, a soft-boiled egg in its cup, the kaya jar with a butter knife, a mug
//   heldToast602       (lift raises it to the side, towards the window, never over her mouth) Momo's slice of kaya toast: drawn only on her SITTING (talking) painting (momo_sit_*), in its own pixels, at her
//                      paws (never worn; her mouth moves on every line). o.lift raises it (the payoff: her toast raised to the window)
//   BG.field602        a sunlit wheat field by day: the Sun a soft glow at the top left corner (never a face, never looked at), hills, trees,
//                      the golden wheat, a dirt path, a warm rock at the left (ROCK602), a fence
//   sunGlow602         the Sun as a soft glow (no face, no stare): rings of warm light
//   wheat602           one wheat plant, big: the stalk, four long narrow leaves, the ear of grains with its bristles; o.lit lights the
//                      traced leaf, o.light 0..1 light pouring onto the leaf, o.flow food chips moving from the leaf up the stalk to the
//                      grains, o.fill 0..1 the grains glowing as they fill
//   wheatLeafPath602   the outline of the traced leaf (for redTrace), in wheat602's own units
//   hen602             the farm hen (trail.js hen) pecking: o.peck 0..1 tips her forward onto her beak
//   toast602, egg602, kayaJar602, plate602   the breakfast things
//   lizardRock602      a lizard (cicak) basking on a warm rock, soft heat lines over the rock
//   fox602             a red fox, sitting, side view (Pip's question)
//   foodChip602        a glowing FOOD chip (the food the leaf makes: a word chip, never dots)
//   linkArrow602       a plain thick arrow between two chain links (WHEAT -> HEN)
//   cardPic602         the card pictures: 1 ONLY THE TOAST, 2 ONLY THE EGG, 3 BOTH, 0 the ring's (the plate and a "?")
//   easelB602          Basil's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 2: "The Sun gives the Earth light only."
//                      (o.strike: red through "light only"; o.fix: the green rewrite "The Sun provides the Earth with heat and light.")
//   thumbPlate602      the thumbnail's subject: the breakfast plate (kaya toast and the egg) under a soft Sun glow peeking in at the top edge (clipped to the panel drawn by ../thumb_p4ex.js)
// THE SCIENCE IN THE PICTURES (P6 words, TB pp. 6-7): the Sun gives the Earth LIGHT and HEAT; heat keeps living things warm enough to
// survive (the lizard basking); plants use light to make food (the leaf), the plant stores food in its grains; the hen eats the grains (the
// energy passes from the plant to the hen), lays an egg, and the energy passes on to Momo; plants get energy from the Sun DIRECTLY, animals
// INDIRECTLY (by eating plants, or animals that ate plants); the Sun is the PRIMARY SOURCE of energy. Food is a word chip, never dots; never
// particles, molecules or atoms; no stomata ("tiny openings" is EP3); the Sun is never looked at straight on.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e602Sky", [[0, "#5FB4F0"], [.55, "#A9DBFA"], [1, "#F2FAFF"]]) + lg("e602Wheat", [[0, "#F6D46A"], [1, "#D9A13A"]]) + lg("e602Field", [[0, "#F2C85A"], [1, "#C98A2A"]])
  + lg("e602Wall", [[0, "#FFF1D6"], [1, "#F6DDB4"]]) + lg("e602Bread", [[0, "#FFF1CC"], [1, "#F2D28E"]]) + lg("e602Kaya", [[0, "#D9A54A"], [1, "#A8722A"]])
  + lg("e602Leaf", [[0, "#7CC860"], [1, "#3E8E3A"]]) + lg("e602Cloth", [[0, "#FFFFFF"], [1, "#F3EEE6"]])
  + rg("e602Sun", [[0, "#FFFBE0", 1], [.28, "#FFE680", .95], [.6, "#FFC23A", .45], [1, "#FFB020", 0]])
  + rg("e602Warm", [[0, "#FFE27A", .7], [1, "#FFB020", 0]])
  + rg("e602SunBody", [[0, "#FFF8C8"], [.45, "#FFE04A"], [.8, "#FFB81E"], [1, "#F28A12"]]) + rg("e602Gran", [[0, "#FFF6B8", .9], [1, "#FFF6B8", 0]]) + rg("e602Spot", [[0, "#B85A08", .75], [1, "#D9780E", 0]])
  + `<pattern id="e602Ging" width="56" height="56" patternUnits="userSpaceOnUse"><rect width="56" height="56" fill="#FFFFFF"/><rect width="28" height="56" fill="#E8546A" opacity=".55"/><rect width="56" height="28" fill="#E8546A" opacity=".55"/></pattern>`)(window.XDEFSE4C);
const INK602 = "#2B2147", FAM602 = "Atkinson Hyperlegible";
let _i602 = 0; const id602 = (p) => p + "602_" + (++_i602);
const pl602 = (pts) => pts.map((p, i) => (i ? "L" : "M") + n2(p[0]) + " " + n2(p[1])).join(" ");
const R602 = Math.PI / 180;

/* ================================================================ the Sun ================================================================ */
// fix pass (12 Dec, teacher: "the Sun with a glowing, textured surface"): a real-looking Sun, never a face: a glowing disc (body radius
// .8 r) with a limb-darkened surface, slowly drifting granules and two small sunspots, a corona and rays that turn and shimmer, inside the
// old warm halo. Used everywhere the old soft glow was (the field's corner, the window, the link card, the doodles), so every line drawn from
// "the Sun" starts on its disc.
function sunGlow602(x, y, r, t = 0, o = {}) { const b = 1 + .02 * Math.sin(t * 1.3), R = r * .8 * b, rot = t * 4;
  let s = `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r * 2.3 * b)}" fill="url(#e602Warm)" opacity="${n2(o.halo === undefined ? .55 : o.halo)}"/>`;
  let rays = ""; for (let i = 0; i < 16; i++) { const a = (i * 22.5 + rot) * R602, L = R * ((i % 2 ? 1.34 : 1.55) + .06 * Math.sin(t * 2.2 + i * 1.7)), w = R * (i % 2 ? .09 : .13);
    const c = Math.cos(a), sn = Math.sin(a), px = -sn * w, py = c * w;
    rays += `<path d="M${n2(x + c * R * .96 + px)} ${n2(y + sn * R * .96 + py)} L${n2(x + c * L)} ${n2(y + sn * L)} L${n2(x + c * R * .96 - px)} ${n2(y + sn * R * .96 - py)}Z" fill="${i % 2 ? "#FFE680" : "#FFC83A"}" opacity="${n2(.75 + .2 * Math.sin(t * 3 + i))}"/>`; }
  s += rays + `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(R * 1.1)}" fill="#FFE680" opacity="${n2(.45 + .1 * Math.sin(t * 2.4))}"/><circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(R)}" fill="url(#e602SunBody)"/>`;
  if (R > 18) { for (let i = 0; i < 26; i++) { const a = hash(i, 3) * 6.283 + t * .05 * (i % 2 ? 1 : -1), d = R * .86 * Math.sqrt(hash(i, 7)), gr = R * (.07 + .07 * hash(i, 11));
      s += `<circle cx="${n2(x + Math.cos(a) * d)}" cy="${n2(y + Math.sin(a) * d)}" r="${n2(gr)}" fill="url(#e602Gran)" opacity="${n2(.45 + .35 * Math.sin(t * 1.7 + i * 2.3))}"/>`; }
    for (const [a0, d0, k] of [[.9, .45, .1], [2.2, .6, .07]]) { const a = a0 + t * .03; s += `<ellipse cx="${n2(x + Math.cos(a) * R * d0)}" cy="${n2(y + Math.sin(a) * R * d0)}" rx="${n2(R * k)}" ry="${n2(R * k * .7)}" fill="url(#e602Spot)"/>`; } }
  return s + `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(R)}" fill="none" stroke="#FFF3B0" stroke-width="${n2(Math.max(2, R * .03))}" opacity=".7"/>`; }

/* ================================================================ the breakfast things ================================================================ */
// a slice of kaya toast (origin the middle of the slice, about 220 wide at k 1): the crust, the soft bread, the kaya spread
function toast602(k = 1, o = {}) { const kaya = o.kaya === undefined ? 1 : o.kaya;
  return TF(0, 0, k, `<path d="M-104 70 L-110 -40 Q-112 -104 -40 -110 Q0 -128 40 -110 Q112 -104 110 -40 L104 70 Q0 82 -104 70Z" fill="#B8742E" stroke="${INK602}" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M-86 56 L-92 -36 Q-92 -86 -34 -90 Q0 -106 34 -90 Q92 -86 92 -36 L86 56 Q0 66 -86 56Z" fill="url(#e602Bread)"/>`
    + (kaya > .02 ? `<path d="M-78 44 L-82 -30 Q-80 -72 -30 -76 Q0 -88 30 -76 Q80 -72 82 -30 L78 44 Q0 52 -78 44Z" fill="url(#e602Kaya)" opacity="${n2(.92 * kaya)}"/><path d="M-50 -40 q30 -14 60 0 M-40 0 q36 -12 70 4" stroke="#F2CF86" stroke-width="7" fill="none" stroke-linecap="round" opacity="${n2(.8 * kaya)}"/>` : "")); }
// a soft-boiled egg in its egg cup, the top off (origin the cup's foot)
function egg602(k = 1) { return TF(0, 0, k, `<ellipse cx="0" cy="2" rx="70" ry="12" fill="${INK602}" opacity=".18"/><path d="M-60 0 Q-60 -20 -26 -28 L-34 -70 Q-56 -76 -60 -96 H60 Q56 -76 34 -70 L26 -28 Q60 -20 60 0Z" fill="#6FB6E6" stroke="${INK602}" stroke-width="6" stroke-linejoin="round"/>`
    + `<path d="M-62 -96 Q-70 -196 0 -214 Q70 -196 62 -96Z" fill="url(#fEgg)" stroke="${INK602}" stroke-width="6" stroke-linejoin="round"/>`
    + `<path d="M-58 -150 l14 -10 l12 10 l14 -10 l12 10 l14 -10 l12 10 l14 -10 l12 10" fill="none" stroke="${INK602}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="0" cy="-152" rx="54" ry="14" fill="#FFFDF4" stroke="${INK602}" stroke-width="4"/><ellipse cx="0" cy="-153" rx="30" ry="8" fill="#FFB21E"/>`
    + `<path d="M-36 -128 Q-40 -110 -30 -100" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".6"/>`); }
function kayaJar602(k = 1) { return TF(0, 0, k, `<ellipse cx="0" cy="2" rx="70" ry="10" fill="${INK602}" opacity=".18"/><path d="M-56 0 V-120 Q-56 -136 -40 -136 H40 Q56 -136 56 -120 V0Z" fill="#E9F4E6" opacity=".9" stroke="${INK602}" stroke-width="6"/>`
    + `<path d="M-50 -6 V-96 H50 V-6Z" fill="url(#e602Kaya)"/><rect x="-62" y="-162" width="124" height="34" rx="10" fill="#E8546A" stroke="${INK602}" stroke-width="6"/>`
    + `<rect x="-40" y="-86" width="80" height="44" rx="8" fill="#FFF8EA" stroke="${INK602}" stroke-width="4"/>` + T(0, -56, "KAYA", 22, "#5A7A20")
    + `<path d="M30 -150 L110 -250" stroke="#C9D2DC" stroke-width="16" stroke-linecap="round"/><path d="M30 -150 L110 -250" stroke="${INK602}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".4"/>`); }
function mug602(k = 1) { return TF(0, 0, k, `<ellipse cx="0" cy="2" rx="62" ry="10" fill="${INK602}" opacity=".18"/><path d="M48 -100 q52 4 46 46 q-6 34 -46 30" fill="none" stroke="${INK602}" stroke-width="20"/><path d="M48 -100 q52 4 46 46 q-6 34 -46 30" fill="none" stroke="#FFC83A" stroke-width="10"/>`
    + `<path d="M-52 -130 H52 V-14 Q52 0 38 0 H-38 Q-52 0 -52 -14Z" fill="#FFC83A" stroke="${INK602}" stroke-width="6" stroke-linejoin="round"/><ellipse cx="0" cy="-130" rx="52" ry="12" fill="#FFF6E6" stroke="${INK602}" stroke-width="5"/>`); }
function plate602(k = 1, o = {}) { return TF(0, 0, k, `<ellipse cx="0" cy="8" rx="210" ry="40" fill="${INK602}" opacity=".18"/><ellipse cx="0" cy="0" rx="200" ry="44" fill="#FFFFFF" stroke="${INK602}" stroke-width="6"/><ellipse cx="0" cy="-4" rx="140" ry="26" fill="none" stroke="#C9D7E6" stroke-width="5"/>`
    + (o.toast === false ? "" : TF(-30, -40, .8, `<g transform="rotate(-8) scale(1 .62)">${toast602(1)}</g>`))); }

/* ================================================================ the breakfast room ================================================================ */
// the window: x 1180..1780, y 110..640 (world); the blinds come down from the top
const WIN602 = { x0: 1180, x1: 1780, y0: 110, y1: 640 };
const TABLE602 = 790;   // the table top's back edge (world y)
BG.kitchen602 = () => { const t = window._T || 0, K = window._K602 || {}, open = clamp(K.open || 0), sun = clamp(K.sun === undefined ? open : K.sun), W = WIN602;
  let s = `<rect x="-200" y="-120" width="2330" height="1330" fill="url(#e602Wall)"/><rect x="-200" y="700" width="2330" height="30" fill="#E2C49A"/>`;
  // a skirting of tiles below the table line, a wall clock, a framed drawing, a shelf with two jars
  s += `<rect x="-200" y="730" width="2330" height="480" fill="#D9E6EE"/>` + [...Array(22)].map((_, i) => `<path d="M${-200 + i * 110} 730 V1200" stroke="#B9CAD6" stroke-width="4"/>`).join("") + [...Array(5)].map((_, i) => `<path d="M-200 ${830 + i * 100} H2130" stroke="#B9CAD6" stroke-width="4"/>`).join("");
  const ha = (t / 60) * 360 * .02, ma = (t / 60) * 360 * .3;
  s += `<g transform="translate(330 250)"><circle r="96" fill="#FFFFFF" stroke="${INK602}" stroke-width="10"/>` + [...Array(12)].map((_, i) => `<path d="M0 -80 V${i % 3 ? -70 : -62}" stroke="${INK602}" stroke-width="${i % 3 ? 4 : 7}" transform="rotate(${i * 30})"/>`).join("")
    + `<path d="M0 0 L0 -44" stroke="${INK602}" stroke-width="9" stroke-linecap="round" transform="rotate(${n2(210 + ha)})"/><path d="M0 0 L0 -66" stroke="${INK602}" stroke-width="6" stroke-linecap="round" transform="rotate(${n2(ma)})"/><circle r="8" fill="#E8546A"/></g>`;
  s += `<g transform="translate(730 300)"><rect x="-130" y="-110" width="260" height="200" rx="10" fill="#C98A4A" stroke="${INK602}" stroke-width="7"/><rect x="-108" y="-88" width="216" height="156" fill="#DFF1FF"/><path d="M-108 40 Q-40 -30 20 30 Q60 -10 108 30 V68 H-108Z" fill="#7CC25A"/><circle cx="60" cy="-40" r="22" fill="#FFD75A"/></g>`;
  s += `<rect x="-60" y="470" width="420" height="22" rx="6" fill="#B9773E" stroke="${INK602}" stroke-width="5"/>` + TF(110, 470, .5, kayaJar602(1)) + TF(250, 470, .55, mug602(1));   /* fix pass: the wall shelf a step in, so the jar's KAYA label is not at the frame edge */
  // the window: the sky and the Sun's glow outside (the glow at the window's top right corner), the frame, the sill
  const sky = `<rect x="${W.x0}" y="${W.y0}" width="${W.x1 - W.x0}" height="${W.y1 - W.y0}" fill="url(#e602Sky)"/>`
    + `<path d="M${W.x0} ${W.y1 - 120} h120 v-120 h80 v160 h90 v-220 h110 v180 h80 v-100 h120 V${W.y1}H${W.x0}Z" fill="#C9D8E6" opacity=".8"/>`
    + `<circle cx="${W.x0 + 140}" cy="${W.y0 + 150}" r="34" fill="#fff" opacity=".8"/><circle cx="${W.x0 + 180}" cy="${W.y0 + 140}" r="44" fill="#fff" opacity=".8"/>`
    + sunGlow602(W.x1 - 60, W.y0 + 40, 90, t, { halo: .7 });
  const cw = id602("win"); s += `<clipPath id="${cw}"><rect x="${W.x0}" y="${W.y0}" width="${W.x1 - W.x0}" height="${W.y1 - W.y0}"/></clipPath><g clip-path="url(#${cw})">${sky}`;
  // the blinds: slats from the top down to the bottom when shut; pulled up (open 1) they gather in a band at the top
  const bot = lerp(W.y1, W.y0 + 70, open), n = 18;
  for (let i = 0; i < n; i++) { const y = W.y0 + (bot - W.y0) * i / n, h = Math.max(4, (bot - W.y0) / n - 3);
    s += `<rect x="${W.x0}" y="${n2(y)}" width="${W.x1 - W.x0}" height="${n2(h)}" fill="#E9E2D2" stroke="#BFB39A" stroke-width="2"/>`; }
  s += `</g>`;
  s += `<path d="M${W.x0 - 6} ${n2(bot)} V${W.y1}" stroke="#8E8676" stroke-width="3" opacity="${n2(1 - open)}"/><path d="M${W.x1 - 60} ${n2(bot)} v${n2(60 + 40 * open)}" stroke="#8E8676" stroke-width="4"/><circle cx="${W.x1 - 60}" cy="${n2(bot + 64 + 40 * open)}" r="9" fill="#8E8676"/>`;
  s += `<rect x="${W.x0 - 26}" y="${W.y0 - 26}" width="${W.x1 - W.x0 + 52}" height="${W.y1 - W.y0 + 52}" rx="10" fill="none" stroke="#FFFFFF" stroke-width="26"/><rect x="${W.x0 - 26}" y="${W.y0 - 26}" width="${W.x1 - W.x0 + 52}" height="${W.y1 - W.y0 + 52}" rx="10" fill="none" stroke="${INK602}" stroke-width="5"/>`
    + `<rect x="${W.x0 - 60}" y="${W.y1 + 20}" width="${W.x1 - W.x0 + 120}" height="30" rx="8" fill="#FFFFFF" stroke="${INK602}" stroke-width="5"/>`;
  // the sunshine pouring in (a warm beam from the window down across the room and the table), or the dim room (the blinds shut)
  if (sun > .02) s += `<path d="M${W.x0} ${W.y0} L${W.x1} ${W.y0} L${W.x1 - 200} 1200 L${W.x0 - 900} 1200Z" fill="#FFE27A" opacity="${n2(.3 * sun)}"/><rect x="-200" y="-120" width="2330" height="1330" fill="#FFD75A" opacity="${n2(.08 * sun)}"/>`
    /* fix pass 12 Dec: the sunshine moves: rays slide slowly through the beam and dust motes float in it (never a flat wash) */
    + [0, 1, 2, 3].map((i) => { const q = ((t * .06 + i / 4) % 1), xa = lerp(W.x0, W.x1, q), w = 50 + 30 * (i % 2); return `<path d="M${n2(xa)} ${W.y0} L${n2(xa + w)} ${W.y0} L${n2(xa + w - 200 - 1100 * q)} 1200 L${n2(xa - 200 - 1100 * q - w * .6)} 1200Z" fill="#FFF4C0" opacity="${n2(.22 * sun * Math.sin(Math.PI * q))}"/>`; }).join("")
    + [...Array(16)].map((_, i) => { const q = (t * .03 + hash(i, 4)) % 1, x = lerp(W.x0 - 100, W.x0 - 700, hash(i, 6)) + 300 * q + 30 * Math.sin(t * .7 + i), y = lerp(W.y1, 1100, hash(i, 8)) - 260 * q; return `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(3 + 3 * hash(i, 2))}" fill="#FFFBE0" opacity="${n2(.8 * sun * Math.sin(Math.PI * q))}"/>`; }).join("");
  if (sun < .98) s += `<rect x="-200" y="-120" width="2330" height="1330" fill="#3A3F6A" opacity="${n2(.3 * (1 - sun))}"/>`;
  return s; };
// the table in front of the cast (world coordinates; draw through the shot's camera with stageFG): the gingham cloth, the plate, the egg,
// the kaya jar, the mug. o.toast false: the plate empty (Momo holds her slice)
function table602(t, o = {}) { const y = TABLE602, K = window._K602 || {}, sun = clamp(K.sun === undefined ? (K.open || 0) : K.sun);
  let s = `<path d="M420 ${y} H1600 L1660 ${y + 120} H360Z" fill="url(#e602Ging)" stroke="${INK602}" stroke-width="6" stroke-linejoin="round"/><path d="M360 ${y + 120} H1660 V1220 H360Z" fill="url(#e602Ging)" stroke="${INK602}" stroke-width="6"/>`
    + `<path d="M360 ${y + 120} H1660" stroke="#B83A50" stroke-width="10" opacity=".5"/>` + [...Array(11)].map((_, i) => `<path d="M${420 + i * 120} ${y + 130} q10 40 0 80" stroke="#C9405A" stroke-width="4" fill="none" opacity=".35"/>`).join("");
  s += TF(o.jarX || 540, y + 40, .9, kayaJar602(1)) + TF(930, y + 70, 1, plate602(1, { toast: o.toast })) + TF(1280, y + 56, 1.05, egg602(1)) + TF(700, y + 112, .78, mug602(1));   /* fix pass 12 Dec: the mug moved from x 1500 (it sat on Basil's head in the wide shots) to the front left of the plate */
  if (sun < .98) s += `<path d="M360 ${y} H1660 V1220 H360Z" fill="#3A3F6A" opacity="${n2(.3 * (1 - sun))}"/>`;
  if (sun > .02) s += `<path d="M700 ${y} L1500 ${y} L1660 1220 L500 1220Z" fill="#FFE27A" opacity="${n2(.22 * sun)}"/>`;
  return s; }
// Momo's toast: drawn on her sitting (talking) painting only, at her paws (the pixels of momo_sit_*: her top paw rests on her other wrist at
// about (500, 384)); o.lift 0..1 raises it (the payoff)
function heldToast602(o = {}) { return (name, t) => { if (!/^momo_sit_/.test(name)) return ""; const lift = typeof o.lift === "function" ? o.lift(t) : (o.lift || 0);
  return TF(500 + 140 * lift, 344 + 6 * lift, .62 + .03 * lift, toast602(1), -10 + 20 * lift); }; }

/* ================================================================ the wheat field ================================================================ */
const ROCK602 = [330, 980];
const fieldStalk602 = (x, y, h, sw, c) => `<path d="M${n2(x)} ${n2(y)} Q${n2(x + sw * .4)} ${n2(y - h * .5)} ${n2(x + sw)} ${n2(y - h)}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="${n2(x + sw)}" cy="${n2(y - h - 16)}" rx="9" ry="24" fill="${c}" transform="rotate(${n2(sw * .8)} ${n2(x + sw)} ${n2(y - h - 16)})"/>`;
BG.field602 = () => { const t = window._T || 0; let s = `<rect x="-200" y="-120" width="2330" height="1330" fill="url(#e602Sky)"/>`;
  s += sunGlow602(40, -40, 210, t, { halo: .8 });
  for (const [x, y, k] of [[700, 120, 1], [1300, 70, .8], [1850, 160, .9]]) s += `<g transform="translate(${n2(x + 12 * Math.sin(t * .1 + x))} ${y}) scale(${k})" opacity=".95"><ellipse rx="120" ry="40" fill="#fff"/><ellipse cx="-70" cy="10" rx="70" ry="32" fill="#fff"/><ellipse cx="80" cy="12" rx="80" ry="30" fill="#fff"/></g>`;
  s += `<path d="M-200 560 Q200 430 600 520 Q1000 410 1400 500 Q1800 420 2130 500 V700 H-200Z" fill="#8CC66E"/><path d="M-200 600 Q300 520 800 590 Q1300 520 2130 580 V720 H-200Z" fill="#6DB257"/>`;
  for (const [x, y, k] of [[1500, 560, .7], [1650, 575, .8], [1820, 560, .65], [230, 585, .6]]) s += `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-10 0 L-6 -90 H6 L10 0Z" fill="#7A5A40"/><circle cy="-130" r="70" fill="#3E8A34"/><circle cx="-40" cy="-100" r="46" fill="#357A2E"/><circle cx="44" cy="-100" r="48" fill="#4A9A3C"/></g>`;
  // the wheat field: golden rows to the back, the stalks bigger to the front
  s += `<path d="M-200 640 Q900 600 2130 640 V1200 H-200Z" fill="url(#e602Field)"/>`;
  for (let r = 0; r < 7; r++) { const y = 660 + r * r * 14 + r * 30, h = 40 + r * 22, gap = 40 + r * 12, c = ["#E3B44C", "#DDAA40", "#D6A03A", "#CF9634", "#C88C2E", "#C2842A", "#BA7C26"][r];
    for (let x = -200 + (r % 2) * gap / 2; x < 2140; x += gap) { const sw = 8 * Math.sin(t * 1.2 + x * .01 + r) + 6 * (hash(x, r) - .5); s += fieldStalk602(x, y + 40 * hash(x, r + 9), h, sw, c); } }
  // the dirt path across the front, the warm rock at the left, the fence at the right
  s += `<path d="M-200 1050 Q600 980 1100 1020 Q1600 1060 2130 1010 V1200 H-200Z" fill="#D8A56A" stroke="#A87444" stroke-width="5"/>`;
  s += `<path d="M${ROCK602[0] - 230} ${ROCK602[1] + 30} Q${ROCK602[0] - 220} ${ROCK602[1] - 110} ${ROCK602[0] - 60} ${ROCK602[1] - 130} Q${ROCK602[0] + 140} ${ROCK602[1] - 150} ${ROCK602[0] + 220} ${ROCK602[1] - 40} Q${ROCK602[0] + 250} ${ROCK602[1] + 20} ${ROCK602[0] + 200} ${ROCK602[1] + 30}Z" fill="#B7A28A" stroke="${INK602}" stroke-width="6"/><path d="M${ROCK602[0] - 120} ${ROCK602[1] - 90} q60 -30 140 -20" stroke="#E2D2BC" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  s += [...Array(6)].map((_, i) => `<path d="M${1560 + i * 110} 1030 V900" stroke="#8A5A36" stroke-width="14" stroke-linecap="round"/>`).join("") + `<path d="M1540 930 H2130 M1540 980 H2130" stroke="#8A5A36" stroke-width="10"/>`;
  return s; };
function lizardRock602(t, o = {}) { const heat = o.heat === undefined ? 1 : o.heat;
  let s = TF(0, -10, 1.6, `<g transform="rotate(${n2(-6 + 2 * Math.sin(t * .8))})">${cicak("#7FA85A", "#3E5A2A")}</g>`);
  if (heat > .02) for (let i = 0; i < 4; i++) { const ph = (t * .6 + i * .25) % 1; s += OP(heat * Math.sin(Math.PI * ph) * .8, `<path d="M${-150 + i * 100} ${n2(-60 - 160 * ph)} q20 -20 0 -40 q-20 -20 0 -40" stroke="#FF8A3D" stroke-width="7" fill="none" stroke-linecap="round"/>`); }
  return s; }

/* ================================================================ the wheat plant ================================================================ */
// origin the soil; about 900 tall at k 1. The traced leaf is leaf 1 (the long one at the left, from (0, -330) out to (-330, -560))
const LEAF602 = [[0, -330], [-120, -470], [-330, -580]];
const wheatLeafPath602 = () => `M0 -300 Q-60 -540 -350 -600 Q-180 -400 0 -380Z`;
function wheatLeaf602(x0, y0, x1, y1, bend, w, fill = "url(#e602Leaf)") { const mx = (x0 + x1) / 2 + bend, my = (y0 + y1) / 2 - Math.abs(bend) * .6;
  return `<path d="M${x0} ${y0} Q${n2(mx - w)} ${n2(my - w)} ${x1} ${y1} Q${n2(mx + w)} ${n2(my + w)} ${x0} ${y0 + 30}Z" fill="${fill}" stroke="${INK602}" stroke-width="5" stroke-linejoin="round"/><path d="M${x0} ${y0 + 12} Q${n2(mx)} ${n2(my)} ${x1} ${y1}" stroke="#2E6E2A" stroke-width="3" fill="none" opacity=".6"/>`; }
function ear602(t, fill = 0) { let s = `<path d="M0 0 V-300" stroke="#C99A3A" stroke-width="10"/>`;
  for (let i = 0; i < 9; i++) { const y = -24 - i * 32, sz = 1 - i * .05; for (const d of [-1, 1]) {
    const gx = d * 24 * sz, g = `<ellipse cx="${n2(gx)}" cy="${y}" rx="${n2(22 * sz)}" ry="${n2(30 * sz)}" fill="url(#e602Wheat)" stroke="#9A6A20" stroke-width="4" transform="rotate(${d * 24} ${n2(gx)} ${y})"/>`;
    s += g + `<path d="M${n2(gx + d * 10)} ${y - 20} L${n2(gx + d * 60)} ${y - 110}" stroke="#D9B45A" stroke-width="3"/>`;
    if (fill > .02) s += `<ellipse cx="${n2(gx)}" cy="${y}" rx="${n2(12 * sz)}" ry="${n2(18 * sz)}" fill="#FFF6A8" opacity="${n2(fill * (.5 + .5 * Math.sin(t * 5 + i)))}" transform="rotate(${d * 24} ${n2(gx)} ${y})"/>`; } }
  return s; }
function foodChip602(k = 1, o = {}) { return TF(0, 0, k, `<g filter="url(#dropS)"><rect x="-74" y="-30" width="148" height="60" rx="30" fill="#FFF3A8" stroke="#C98A00" stroke-width="5"/></g>` + T(0, 14, o.txt || "FOOD", 34, "#7A4A00", { ls: 2 })); }
function wheat602(t, o = {}) { const sw = 4 * Math.sin(t * 1.1), lit = clamp(o.lit || 0), light = clamp(o.light || 0), flow = clamp(o.flow || 0);
  let s = `<path d="M0 0 Q${n2(sw)} -400 ${n2(sw * 2)} -880" stroke="${INK602}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M0 0 Q${n2(sw)} -400 ${n2(sw * 2)} -880" stroke="#8FBF4A" stroke-width="13" fill="none" stroke-linecap="round"/>`;
  s += wheatLeaf602(0, -120, 300, -300, 30, 26) + wheatLeaf602(0, -220, -280, -380, -20, 26) + wheatLeaf602(0, -480, 290, -640, 30, 22);
  s += `<path d="${wheatLeafPath602()}" fill="url(#e602Leaf)" stroke="${INK602}" stroke-width="5" stroke-linejoin="round"/><path d="M0 -340 Q-130 -520 -350 -600" stroke="#2E6E2A" stroke-width="3" fill="none" opacity=".6"/>`;
  if (lit > .02) s += `<path d="${wheatLeafPath602()}" fill="#E8FF9A" opacity="${n2(.45 * lit * (.7 + .3 * Math.sin(t * 6)))}"/>`;
  if (light > .02) for (let i = 0; i < 3; i++) { const x = -250 + i * 80; s += OP(light * .75, `<path d="M${x - 260} -1100 L${x - 200} -1100 L${x + 40} ${-470 + i * 40} L${x - 20} ${-450 + i * 40}Z" fill="#FFF2A0"/>`); }
  s += TF(sw * 2, -880, 1, ear602(t, o.fill || 0));
  if (flow > .02) for (let i = 0; i < 3; i++) { const u = ((t * .35 + i / 3) % 1), x = lerp(-150, sw * 2, u), y = u < .35 ? lerp(-470, -380, u / .35) : lerp(-380, -900, (u - .35) / .65);
    s += OP(flow * Math.sin(Math.PI * u), TF(u < .35 ? x : sw * 1.5, y, .7, foodChip602(1))); }
  return s; }

/* ================================================================ the hen, the fox ================================================================ */
// fix pass (12 Dec, the teacher's audit: "the hen faces away from the grain it eats"): the hen's own drawing (trail.js hen() made to peck):
// o.peck 0..1 dips her head down to the ground IN FRONT of her (the beak lands HEN_BEAK602 units ahead of her feet), the body tips a little;
// o.face -1 turns her to face left; o.grains: a few grains on the ground under her beak (never pecking at nothing); o.eaten: how many of
// them are gone; o.glow 0..1 a warm glow (the energy has passed to her).
const HEN_BEAK602 = 172;
function hen602(t, o = {}) { const d = clamp(o.peck || 0), f = o.face || 1, hx = lerp(86, 132, d), hy = lerp(-190, -52, d), ha = 62 * d;
  // the neck (under the body and the head): a band from inside the body to the head, only seen as the head goes down
  const bx = 70, by = -120, vx = hx - bx, vy = hy - by, vl = Math.hypot(vx, vy) || 1, nx = -vy / vl, ny = vx / vl;
  const neck = `<path d="M${n2(bx + nx * 42)} ${n2(by + ny * 42)} L${n2(hx + nx * 30)} ${n2(hy + ny * 30)} L${n2(hx - nx * 30)} ${n2(hy - ny * 30)} L${n2(bx - nx * 42)} ${n2(by - ny * 42)}Z" fill="#9A5A2E" stroke="#5A3218" stroke-width="5" stroke-linejoin="round"/>`;
  const body = `<path d="M-20 -40 V0 l-15 7 M-20 0 l13 8 M26 -40 V0 l-15 7 M26 0 l13 8" stroke="#E0A030" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` + neck
    + `<g transform="rotate(${n2(12 * d)} 20 0)"><path d="M-92 -112 Q-176 -214 -150 -112 Q-196 -132 -152 -78 Q-120 -62 -88 -76z" fill="#7A4A2A" stroke="#5A3218" stroke-width="5" stroke-linejoin="round"/>`
    + `<path d="M-112 -100 Q-112 -30 -20 -30 H40 Q112 -34 112 -124 Q110 -176 66 -184 Q40 -150 -20 -150 Q-92 -150 -112 -100z" fill="url(#fHen)" stroke="#5A3218" stroke-width="5" stroke-linejoin="round"/></g>`
    + `<g transform="translate(${n2(hx)} ${n2(hy)}) rotate(${n2(ha + (o.bob || 0) * 10)})"><path d="M-24 -32 q4 -28 18 -8 q8 -28 20 -4 q16 -18 14 10z" fill="#E8375A" stroke="#A81F3C" stroke-width="4" stroke-linejoin="round"/><circle r="40" fill="url(#fHen)" stroke="#5A3218" stroke-width="5"/><path d="M36 -8 l34 10 l-34 12z" fill="#F7B531" stroke="#C98200" stroke-width="4" stroke-linejoin="round"/><path d="M26 22 q12 26 -6 24 q-8 -8 6 -24z" fill="#E8375A" stroke="#A81F3C" stroke-width="3"/><circle cx="12" cy="-8" r="6.5" fill="${INK602}"/><circle cx="14" cy="-10" r="2.2" fill="#fff"/></g>`
    + `<g transform="rotate(${n2(12 * d)} 20 0)"><path d="M-72 -112 Q-20 -152 44 -112 Q12 -48 -52 -64z" fill="#8F5A30" stroke="#5A3218" stroke-width="4" stroke-linejoin="round"/><path d="M-44 -102 q24 -14 48 0 M-36 -84 q20 -10 40 0" stroke="#5A3218" stroke-width="3" fill="none" opacity=".6"/></g>`;
  let gr = ""; const ng = o.grains || 0, eat = o.eaten || 0;
  for (let i = eat; i < ng; i++) { const gx = HEN_BEAK602 - 26 + 52 * hash(i, 5) + (i - ng / 2) * 6, gy = -4 + 8 * hash(i, 9); gr += `<ellipse cx="${n2(gx)}" cy="${n2(gy)}" rx="10" ry="6.5" fill="url(#e602Wheat)" stroke="#9A6A20" stroke-width="2.5" transform="rotate(${n2(60 * hash(i, 2) - 30)} ${n2(gx)} ${n2(gy)})"/>`; }
  const glow = clamp(o.glow || 0), gl = glow > .02 ? `<ellipse cx="0" cy="-100" rx="150" ry="110" fill="url(#e602Warm)" opacity="${n2(.9 * glow)}"/>` : "";
  return `<g transform="scale(${f} 1)">${gl}${gr}${body}</g>`; }
// a pecking hen: o.rate pecks a second (each peck: the head down to the ground and up again in .44 s)
const henPeckAt602 = (t, rate = .8) => { const ph = (t * rate) % 1; return ph < .35 ? Math.sin(Math.PI * ph / .35) : 0; };
// how many pecks have reached the ground by t (a peck lands at phase .175)
// the beak's tip (hen units, facing right) at dip d
const henBeak602 = (d) => { const hx = lerp(86, 132, d), hy = lerp(-190, -52, d), a = 62 * d * R602; return [hx + 70 * Math.cos(a) - 2 * Math.sin(a), hy + 70 * Math.sin(a) + 2 * Math.cos(a)]; };
const henPecks602 = (t, rate = .8) => Math.max(0, Math.floor(t * rate - .175 + 1));
function fox602(t, o = {}) { const tw = 8 * Math.sin(t * 2);
  return `<ellipse cx="0" cy="4" rx="150" ry="18" fill="${INK602}" opacity=".18"/><path d="M-90 -40 Q-230 ${n2(-60 + tw)} -250 ${n2(-170 + tw)} Q-180 -120 -120 -90Z" fill="#E8742E" stroke="${INK602}" stroke-width="6" stroke-linejoin="round"/><path d="M-250 ${n2(-170 + tw)} Q-236 ${n2(-120 + tw)} -205 ${n2(-118 + tw)}" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round"/>`
    + `<path d="M-110 0 Q-140 -150 -20 -200 Q90 -220 100 -120 Q110 -40 60 0Z" fill="#E8742E" stroke="${INK602}" stroke-width="6" stroke-linejoin="round"/><path d="M-10 -10 Q10 -120 80 -110 Q90 -40 50 -10Z" fill="#FFF4E6"/>`
    + [22, 66].map((x) => `<path d="M${x - 15} -128 Q${x - 19} -70 ${x - 13} -14 L${x + 13} -14 Q${x + 17} -70 ${x + 15} -128Z" fill="#E8742E" stroke="${INK602}" stroke-width="5" stroke-linejoin="round"/><path d="M${x - 13} -52 L${x + 15} -52 L${x + 13} -14 L${x - 13} -14Z" fill="#5A2E1A"/><path d="M${x - 22} -2 Q${x - 22} -22 ${x} -22 Q${x + 24} -22 ${x + 24} -2Z" fill="#5A2E1A" stroke="${INK602}" stroke-width="4" stroke-linejoin="round"/><path d="M${x - 8} -12 V-2 M${x + 8} -12 V-2" stroke="#2B1A10" stroke-width="3"/>`).join("")   /* fix pass 12 Dec: real front legs (shaped, dark socks, paws), not stripes */
    + `<g transform="translate(60 -205)"><path d="M-50 -30 L-40 -110 L0 -50Z M20 -50 L50 -116 L60 -30Z" fill="#E8742E" stroke="${INK602}" stroke-width="6" stroke-linejoin="round"/><path d="M-60 -20 Q-40 -70 30 -60 Q90 -50 130 -10 Q90 30 20 30 Q-50 30 -60 -20Z" fill="#E8742E" stroke="${INK602}" stroke-width="6" stroke-linejoin="round"/>`
    + `<path d="M40 10 Q90 20 130 -10 Q100 30 40 30Z" fill="#FFF4E6"/><circle cx="132" cy="-10" r="10" fill="${INK602}"/><circle cx="30" cy="-24" r="8" fill="${INK602}"/><circle cx="32" cy="-27" r="3" fill="#fff"/></g>`; }

/* ================================================================ the chain links ================================================================ */
function linkArrow602(x0, y, x1, o = {}) { const c = o.col || P.sun, k = clamp(o.u === undefined ? 1 : o.u), xe = lerp(x0, x1, k);
  if (k <= .02) return ""; return `<path d="M${n2(x0)} ${n2(y)} H${n2(xe - 30)}" stroke="${INK602}" stroke-width="30" stroke-linecap="round"/><path d="M${n2(x0)} ${n2(y)} H${n2(xe - 30)}" stroke="${c}" stroke-width="18" stroke-linecap="round"/>`
    + `<path d="M${n2(xe - 46)} ${n2(y - 34)} L${n2(xe + 6)} ${n2(y)} L${n2(xe - 46)} ${n2(y + 34)}Z" fill="${c}" stroke="${INK602}" stroke-width="7" stroke-linejoin="round"/>`; }
// fix pass (12 Dec): an arrow between two link cards at any angle (from the edge of one card to the edge of the next), drawn to u 0..1,
// with its head; o.pulse: glowing energy dots running along it (time t)
function linkArrowXY602(a, b, o = {}) { const r = o.r || 92, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, c = o.col || P.sun, k = clamp(o.u === undefined ? 1 : o.u);
  if (k <= .02) return ""; const x0 = a[0] + ux * r, y0 = a[1] + uy * r, x1 = b[0] - ux * r, y1 = b[1] - uy * r, xe = lerp(x0, x1, k), ye = lerp(y0, y1, k), hx = xe - ux * 30, hy = ye - uy * 30, nx = -uy, ny = ux;
  let s = `<path d="M${n2(x0)} ${n2(y0)} L${n2(hx)} ${n2(hy)}" stroke="${INK602}" stroke-width="30" stroke-linecap="round"/><path d="M${n2(x0)} ${n2(y0)} L${n2(hx)} ${n2(hy)}" stroke="${c}" stroke-width="18" stroke-linecap="round"/>`
    + `<path d="M${n2(xe - ux * 52 + nx * 34)} ${n2(ye - uy * 52 + ny * 34)} L${n2(xe + ux * 6)} ${n2(ye + uy * 6)} L${n2(xe - ux * 52 - nx * 34)} ${n2(ye - uy * 52 - ny * 34)}Z" fill="${c}" stroke="${INK602}" stroke-width="7" stroke-linejoin="round"/>`;
  if (o.pulse !== undefined && k >= 1) for (let i = 0; i < 2; i++) { const q = (o.pulse * .55 + i / 2) % 1, px = lerp(x0, hx, q), py = lerp(y0, hy, q); s += `<circle cx="${n2(px)}" cy="${n2(py)}" r="${n2(11 * Math.sin(Math.PI * q))}" fill="#FFF6C8" stroke="#E08A00" stroke-width="3"/>`; }
  return s; }
const linkSeg602 = (a, b, r = 92) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); return [[a[0] + dx / L * r, a[1] + dy / L * r], [b[0] - dx / L * r, b[1] - dy / L * r]]; };
// a link card: a round cream disc with a picture and its name under it (o.dim greys it)
function linkCard602(t, kind, o = {}) { const d = clamp(o.dim || 0); let pic = "";
  if (kind === "sun") pic = sunGlow602(0, -10, 70, t, { halo: .5 });
  if (kind === "wheat") pic = TF(0, 122, .19, wheat602(t, {}));   /* fix pass 12 Dec: smaller, so the ear of grain shows in the card */
  if (kind === "grains") pic = TF(0, 130, .5, ear602(t, .6));
  if (kind === "hen") pic = TF(-20, 90, .62, hen602(t, { peck: henPeckAt602(t, .5), grains: 4 }));
  if (kind === "egg") pic = TF(0, 90, .8, egg602(1));
  if (kind === "toast") pic = TF(0, 0, .8, toast602(1));
  if (kind === "momo") pic = `<rect x="-130" y="-130" width="260" height="260" fill="#FFF1D6"/>` + stageCast("momo", 0, 150, 250, t, { noreact: true, shadow: false, poses: [[0, "sit"]] });   /* fix pass 12 Dec: Momo herself, not a toast */
  const lab = o.lab || kind.toUpperCase();
  return `<g filter="url(#dropS)"><circle r="130" fill="#FFFDF4" stroke="${INK602}" stroke-width="8"/></g><clipPath id="lk602${kind}"><circle r="122"/></clipPath><g clip-path="url(#lk602${kind})">${pic}</g>`
    + (d > .02 ? `<circle r="126" fill="#4A4A5A" opacity="${n2(.6 * d)}"/>` : "") + tpill(0, 175, lab, 34, d > .5 ? "#8E86A8" : "#fff", INK602, { w: 700 }); }

/* ================================================================ the card pictures ================================================================ */
function cardPic602(t, n) { const bgc = ["#E6F2FF", "#FFF4E0", "#FFF8E6", "#EAF6E4"][n]; let s = `<rect x="-300" y="-300" width="600" height="600" fill="${bgc}"/>` + sunGlow602(230, -230, 70, t, { halo: .4 });
  if (n === 0) s += TF(-40, 120, .9, plate602(1, { toast: false })) + TF(-120, 60, .6, toast602(1)) + TF(60, 120, .62, egg602(1)) + TF(150, -60, 1, `<circle r="76" fill="${P.sun}" stroke="${INK602}" stroke-width="8"/>` + T(0, 34, "?", 104, INK602));
  if (n === 1) s += TF(0, 40, 1.35, toast602(1));
  if (n === 2) s += TF(0, 170, 1.25, egg602(1));
  if (n === 3) s += TF(-110, 40, .95, toast602(1)) + TF(120, 150, .95, egg602(1));
  return s; }

/* ================================================================ Basil's MY NOTES easel ================================================================ */
const NTS602 = 46, NX602 = -650;
function easelB602(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK602, z = NTS602) => `<text x="${n2(x)}" y="${y}" font-family="${FAM602}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#C2410C"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = fx > .02 ? 70 : 0;
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  const y1 = -826;
  s += band(0, y1, 150) + num(1, y1 + 46) + row(NX602, y1 + 62, "Plants get energy directly") + row(NX602, y1 + 120, "from the Sun.");
  // line 2: the mistake ("light only" struck through), the green rewrite under it
  const y2 = y1 + 164, p0 = "The Sun gives the Earth ", w0 = "light only", X = (str) => NX602 + tw(str, NTS602, 700, FAM602), xa = X(p0), xb = X(p0 + w0);
  s += `<path d="M-720 ${y2 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 4, 110 + g) + num(2, y2 + 44) + row(NX602, y2 + 60, p0) + row(xa, y2 + 60, w0, st > .5 ? "#8E86A8" : INK602) + row(xb, y2 + 60, ".");
  if (st > .02) s += `<path d="M${n2(xa - 8)} ${y2 + 44} H${n2(xa - 8 + (xb - xa + 16) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const f1 = "The Sun provides the Earth with heat and light.", fz = 40, w = tw(f1, fz, 700, FAM602), cid = id602("bfx"), u1 = clamp(fx);
    s += `<clipPath id="${cid}a"><rect x="${NX602 - 40}" y="${y2 + 76}" width="${n2(u1 * (w + 120))}" height="62"/></clipPath>`
      + `<g clip-path="url(#${cid}a)"><path d="M${NX602 + 4} ${y2 + 92} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX602 + 40}" y="${y2 + 122}" font-family="${FAM602}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text></g>`; }
  const y3 = y2 + 124 + g;
  s += `<path d="M-720 ${y3 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 150) + num(3, y3 + 44) + row(NX602, y3 + 60, "The Sun is the primary source") + row(NX602, y3 + 118, "of energy for living things.");
  // the doodles (right column): 1 a plant under the Sun; 2 a Sun with light rays only (a heat wave joins after the fix); 3 the Sun, a plant, a hen
  const bx = 560;
  s += `<g transform="translate(${bx} ${y1 + 110})">${sunGlow602(60, -50, 28, t, { halo: .3 })}<path d="M-40 20 Q-38 -20 -36 -50" stroke="#3E8E3A" stroke-width="6" fill="none"/><path d="M-37 -20 q-30 -10 -40 -30 q30 0 40 20 M-38 -34 q28 -14 34 -36 q-28 4 -34 26" fill="#7CC860" stroke="${INK602}" stroke-width="3"/><path d="M-80 22 H20" stroke="#8A5A36" stroke-width="6"/></g>`;
  s += `<g transform="translate(${bx} ${y2 + 40})">${sunGlow602(0, 0, 28, t, { halo: .3 })}` + [...Array(6)].map((_, i) => `<path d="M${n2(40 * Math.cos(i * Math.PI / 3))} ${n2(40 * Math.sin(i * Math.PI / 3))} L${n2(70 * Math.cos(i * Math.PI / 3))} ${n2(70 * Math.sin(i * Math.PI / 3))}" stroke="#F5B800" stroke-width="6" stroke-linecap="round"/>`).join("")
    + OP(clamp((fx - .3) / .5), `<path d="M90 20 q14 -14 0 -28 q-14 -14 0 -28 M112 20 q14 -14 0 -28 q-14 -14 0 -28" stroke="#FF6A3D" stroke-width="6" fill="none" stroke-linecap="round"/>`) + `</g>`;
  s += `<g transform="translate(${bx} ${y3 + 70})">${sunGlow602(-90, -10, 22, t, { halo: .3 })}<path d="M-62 -10 H-30 M-40 -20 L-28 -10 L-40 0" stroke="#C2410C" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 30 V-30" stroke="#3E8E3A" stroke-width="5"/><path d="M0 -10 q-20 -8 -24 -22 q20 0 24 14" fill="#7CC860" stroke="${INK602}" stroke-width="3"/><path d="M16 -10 H48 M38 -20 L50 -10 L38 0" stroke="#C2410C" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${TF(100, 30, .3, hen602(t, {}))}</g>`;
  const Hh = 590 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK602}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="${-930 + Hh + 30}" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${Hh}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#FFE3C9"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#C2410C", { a: "start", ls: 5 }) + s; }

/* ================================================================ the thumbnail ================================================================ */
function thumbPlate602(t = 0) { return `<radialGradient id="tp602g" cx=".68" cy="0" r=".42" gradientTransform="translate(.68 0) scale(.45 1) translate(-.68 0)"><stop offset="0" stop-color="#FFFBE0"/><stop offset=".3" stop-color="#FFE680" stop-opacity=".95"/><stop offset=".65" stop-color="#FFC23A" stop-opacity=".35"/><stop offset="1" stop-color="#FFB020" stop-opacity="0"/></radialGradient><rect x="-760" y="-370" width="1460" height="660" rx="60" fill="url(#tp602g)"/>` + TF(0, 200, 1.5, plate602(1, { toast: false })) + TF(-130, 110, 1.05, toast602(1), -8) + TF(170, 200, 1.0, egg602(1)); }
