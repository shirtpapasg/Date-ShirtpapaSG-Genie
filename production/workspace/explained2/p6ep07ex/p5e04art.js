// p5e04art.js: P5 EP4 Explained "Fertilisation in Plants: Ovule to Seed, Ovary to Fruit | Where Do Seeds Come From?" (1 Dec 2026): the code
// art of the episode (no new paintings). Loaded after p5e03art.js (its pollen grain, tile, tweezers, magnifier, smooth53 / ell53 are reused) and
// ep02art.js (the HDB corridor BG.cor02, the pot's gradients, the plate). Every prop and place is code art; the buddies are the teacher's plain
// paintings (noitems.js). The chilli plant, its flowers and fruits are code art, not characters (no face, they never speak).
//   chilliPlant54   a potted chilli plant (origin = the pot's base on the floor): a terracotta pot, a woody green stem forking into branches,
//                   pointed oval leaves, and at each flower spot FL54[i] one of: "f" a white chilli flower (nodding down on its stalk), "s" the
//                   bare stalk where a flower was picked, "g" a young green chilli, "r" a ripe red chilli, "w" a withering flower; o.state
//   flowerF54       a white chilli flower seen from below (five pointed white petals, a green calyx, the purple-blue anthers round the style)
//   flowerHang54    a flower hanging from its stalk, side view (o.u: 0 the open flower .. 1 the young green chilli: the petals drop, the OVARY
//                   swells into the fruit below the calyx; never from the petals); chilliFruit54 (a chilli hanging from its calyx; o.red)
//   cutFlower54     the chilli flower cut in half on a white tile (upright): the petals in section, the stamens (purple anthers), the STIGMA with
//                   pollen grains, the long STYLE, the OVARY cut open with the OVULES on its middle column; o.lit (a part glows, the others
//                   fade), o.glow (0..1: a soft glowing dot from a pollen grain on the stigma down the style to one ovule: NO pollen tube drawn);
//                   CF54 + cfPartD54 give each part's outline for the red traces
//   maleCell54 / femaleCell54 / ovuleBig54 / grainBig54   the cells: a pollen grain with its male reproductive cell (blue), an ovule with its
//                   female reproductive cell (orange); fuse54 (0..1: the blue cell moves in and the two become one, a glow ring)
//   chilliCut54     a red chilli cut open lengthwise: the wall, the pale middle, the seeds on it (where the ovules were)
//   seedsBag54      the little paper bag marked SEEDS; heldFlower54 / heldBag54 / heldHalf54 (in Basil's plain paintings: lib.js buddy0 o.held)
//   cardPic54       the three card pictures (1 NO CHILLI: THE FLOWER WITHERS · 2 A CHILLI WITH SEEDS · 3 SEEDS, BUT NO CHILLI)
//   table54         the compare table FLOWERING PLANTS | HUMANS (o.rows: how many rows are built)
//   easelP54        Pip's MY NOTES easel (o.lit, o.strike: red through "develops into a fruit.", o.fix: the green "develops into a seed.")
// THE SCIENCE IN THE PICTURES (the script's science checks): pollen grains on the stigma = pollination (not the end); the male reproductive cell
// (from a pollen grain) travels down the style to an ovule (a soft glow; NO pollen tube drawn or named); it fuses with the female reproductive
// cell inside the ovule = fertilisation; after fertilisation the petals wither and fall, the OVARY develops into the FRUIT (below the calyx,
// behind where the petals were) and each fertilised OVULE into a SEED (the seeds sit inside the chilli, on its pale middle, where the ovules
// were); a pollinated but unfertilised flower withers and drops, with no fruit and no seeds. Never "egg"; no double fertilisation, no seedless
// fruit on screen.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e54Red", [[0, "#FF5A3C"], [.55, "#E0261B"], [1, "#A3150F"]], 1, 0) + lg("e54Green", [[0, "#9BD86A"], [1, "#4E9A35"]], 1, 0) + lg("e54Leaf", [[0, "#5FB847"], [1, "#2E7A28"]])
  + lg("e54Petal", [[0, "#FFFFFF"], [.7, "#F6FAEE"], [1, "#DDEBC4"]]) + lg("e54Anth", [[0, "#8E7BE0"], [1, "#4B3A9E"]]) + lg("e54Wall", [[0, "#F04A2E"], [1, "#B8180F"]])
  + lg("e54Tissue", [[0, "#E3F4C8"], [1, "#BFE09A"]]) + lg("e54Ovary", [[0, "#B5E07E"], [1, "#6FAE45"]])
  + `<radialGradient id="e54Blue" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#BFD8FF"/><stop offset=".6" stop-color="#3A86FF"/><stop offset="1" stop-color="#1F4FB0"/></radialGradient>`
  + `<radialGradient id="e54Orange" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFE0B8"/><stop offset=".6" stop-color="#F77F00"/><stop offset="1" stop-color="#B35A00"/></radialGradient>`
  + `<radialGradient id="e54Fused" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFF4D0"/><stop offset=".6" stop-color="#E0A21C"/><stop offset="1" stop-color="#9A6A08"/></radialGradient>`
  + `<radialGradient id="e54Halo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#E8F2FF" stop-opacity=".95"/><stop offset=".5" stop-color="#8FB8FF" stop-opacity=".5"/><stop offset="1" stop-color="#3A86FF" stop-opacity="0"/></radialGradient>`
  + `<radialGradient id="e54Seed" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFF8D8"/><stop offset="1" stop-color="#E8C878"/></radialGradient>`)(window.XDEFSE4C);
const INK54 = "#2B2147", BLUE54 = "#3A86FF", ORNG54 = "#F77F00";

/* ================================================================ the white chilli flower ================================================================ */
// seen from below / the front: five pointed white petals, a green calyx peeping between them, the purple-blue anthers round the style (origin =
// the flower's centre; about 80 across at k = 1); o.grains (pollen grains on the stigma tip)
function flowerF54(k = 1, o = {}) { let s = "";
  for (let i = 0; i < 5; i++) { const a = (i * 72 - 90 + (o.rot || 0)) * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), px = -uy, py = ux, P_ = (u, v) => [ux * u + px * v, uy * u + py * v];
    s += `<path d="${smooth53([P_(6, 0), P_(18, 13), P_(36, 9), P_(46, 0), P_(36, -9), P_(18, -13)], true)}" fill="url(#e54Petal)" stroke="#A9B98E" stroke-width="2.2" stroke-linejoin="round"/>`; }
  for (let i = 0; i < 5; i++) { const a = (i * 72 - 54 + (o.rot || 0)) * Math.PI / 180; s += `<ellipse cx="${n2(Math.cos(a) * 9)}" cy="${n2(Math.sin(a) * 9)}" rx="4.6" ry="7.5" fill="url(#e54Anth)" stroke="#2E2270" stroke-width="1.4" transform="rotate(${n2(i * 72 + 36)} ${n2(Math.cos(a) * 9)} ${n2(Math.sin(a) * 9)})"/>`; }
  s += `<circle r="4.5" fill="#CFE58A" stroke="#6A8A2A" stroke-width="1.5"/>`;
  if (o.grains) s += [[-3, -2], [3, 1], [0, 4]].slice(0, o.grains).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#FFE04A" stroke="#B7860A" stroke-width="1"/>`).join("");
  return `<g transform="scale(${k})">${s}</g>`; }
// a chilli hanging from its green calyx (origin = the top of the calyx, where the stalk joins; it hangs down +y); L long, a slight curve
function chilliFruit54(L = 150, o = {}) { const W = o.w || L * .22, c = o.curve === undefined ? .18 : o.curve, fill = o.red ? "url(#e54Red)" : "url(#e54Green)", ink = o.red ? "#7A0E08" : "#2F6B1C";
  const d = smooth53([[-W * .5, 10], [-W * .55, L * .3], [-W * .32 + c * L * .3, L * .7], [c * L * .5, L], [W * .3 + c * L * .3, L * .68], [W * .55, L * .3], [W * .5, 10]], false) + "Z";
  return `<path d="${d}" fill="${fill}" stroke="${ink}" stroke-width="${n2(Math.max(2.5, L * .025))}" stroke-linejoin="round"/><path d="M${n2(-W * .22)} ${n2(L * .12)} Q${n2(-W * .26)} ${n2(L * .45)} ${n2(-W * .08 + c * L * .2)} ${n2(L * .7)}" stroke="#fff" stroke-width="${n2(Math.max(2, L * .03))}" fill="none" stroke-linecap="round" opacity=".45"/>`
    + `<path d="M${n2(-W * .62)} 14 Q${n2(-W * .4)} -6 0 -4 Q${n2(W * .4)} -6 ${n2(W * .62)} 14 Q${n2(W * .2)} 24 0 18 Q${n2(-W * .2)} 24 ${n2(-W * .62)} 14Z" fill="#4E9A35" stroke="#2F6B1C" stroke-width="${n2(Math.max(2, L * .02))}"/>`; }
// a flower hanging from its stalk, side view (origin = where the stalk bends over: the calyx's top; it hangs down +y): o.u 0 the open flower ..
// 1 the young chilli. The petals drop away (u .15 - .45), the OVARY (inside, just below the calyx) swells and lengthens into the chilli.
// o.wither (0..1): the petals brown and curl, the whole flower hangs limp (the answer); o.ovaryLit (the ovary drawn see-through and lit)
function flowerHang54(t, o = {}) { const u = clamp(o.u || 0), wi = clamp(o.wither || 0), sw = 2 * Math.sin(t * 1.4 + (o.ph || 0)); let s = "";
  const C = [0, 24], fall = clamp((u - .12) / .35);
  // the ovary / the fruit: just below the calyx, in the middle of the flower; small and green in the flower, growing into the chilli
  const L = lerp(30, 210, eo(clamp((u - .45) / .55))), W = lerp(28, 48, eo(clamp((u - .45) / .55)));
  if (o.fruit !== false) s += chilliFruit54(L, { w: W, curve: lerp(0, .16, clamp((u - .5) / .5)), red: o.red });
  if (o.ovaryLit && u < .2) s += `<ellipse cx="0" cy="22" rx="46" ry="42" fill="url(#e53Glow)"/>`;
  if (fall < 1) {
    const col = wi > .02 ? `rgb(${n2(lerp(255, 176, wi))},${n2(lerp(255, 140, wi))},${n2(lerp(255, 90, wi))})` : "url(#e54Petal)", ink = wi > .3 ? "#7A5A2A" : "#A9B98E";
    // five pointed white petals, spread like a star round the middle (a withering flower's petals curl in and shrink)
    const pet = (ang) => { const a = (90 + ang * (1 - .55 * wi)) * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), px = -uy, py = ux, Lp = 64 * (1 - .3 * wi), Wp = 13 * (1 - .3 * wi), P_ = (uu, vv) => [C[0] + ux * uu + px * vv, C[1] + uy * uu + py * vv];
      return `<path d="${smooth53([P_(4, 0), P_(Lp * .3, Wp), P_(Lp * .75, Wp * .8), P_(Lp, 0), P_(Lp * .75, -Wp * .8), P_(Lp * .3, -Wp)], true)}" fill="${col}" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/><path d="M${n2(P_(8, 0)[0])} ${n2(P_(8, 0)[1])} L${n2(P_(Lp * .7, 0)[0])} ${n2(P_(Lp * .7, 0)[1])}" stroke="${wi > .3 ? "#9A7A4A" : "#DDEBC4"}" stroke-width="2.4"/>`; };
    let fl = [-78, 78, -40, 40, 0].map(pet).join("");
    // the anthers: purple-blue, in a little cone round the style; the stigma just peeps out below them
    fl += [-2, -1, 0, 1, 2].map((j) => `<path d="M${j * 6} 30 L${j * 3.4} 58" stroke="${wi > .3 ? "#7A6A8A" : "#2E2270"}" stroke-width="7.5" stroke-linecap="round"/><path d="M${j * 6} 31 L${j * 3.4} 56" stroke="${wi > .3 ? "#A89AB8" : "#8E7BE0"}" stroke-width="4.5" stroke-linecap="round"/>`).join("")
      + `<path d="M0 54 V66" stroke="#B8DC7A" stroke-width="4"/><circle cx="0" cy="68" r="4.6" fill="#CFE58A" stroke="#6A8A2A" stroke-width="1.8"/>`
      + (o.grains ? [[-4, 71], [3, 72], [0, 65], [5, 66]].slice(0, o.grains).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#FFE04A" stroke="#B7860A" stroke-width="1"/>`).join("") : "");
    s += `<g transform="translate(0 ${n2(fall * 240)}) rotate(${n2(fall * 50)} 0 24)" opacity="${n2(1 - fall)}">${fl}</g>`; }
  // the calyx on top (stays on the chilli as its green cap) and the stalk
  s += `<path d="M-24 16 Q-18 -6 0 -4 Q18 -6 24 16 Q10 26 0 20 Q-10 26 -24 16Z" fill="#4E9A35" stroke="#2F6B1C" stroke-width="3"/>`;
  return `<g transform="rotate(${n2(sw + 20 * wi)})">${s}</g>`; }

/* ================================================================ the potted chilli plant ================================================================ */
// plant units: origin = the pot's base on the floor; the soil at y -230 (ep02's pot); the stem rises from (0, -232) and forks at y -480
const POT54 = 230;
const BR54 = [ // branches: [x0, y0, x1, y1, width]
  [0, -232, 6, -480, 22], [6, -480, -150, -700, 15], [6, -480, 170, -720, 15], [-80, -590, -230, -640, 10], [90, -600, 250, -650, 10], [-150, -700, -170, -800, 9], [170, -720, 200, -820, 9]];
const LEAF54 = [[-10, -330, -160, 150], [12, -380, -20, 150], [-40, -540, -150, 140], [60, -560, -30, 140], [-110, -640, -110, 130], [130, -660, -70, 130], [-160, -760, -120, 120],
  [190, -790, -60, 120], [-60, -650, -175, 120], [80, -680, -5, 120], [-200, -660, 150, 110], [230, -680, 30, 110], [-10, -450, 175, 130], [10, -470, 5, 120],
  [-150, -700, -60, 100], [170, -720, -120, 100], [-170, -800, -90, 90], [200, -820, -90, 90], [-90, -600, 140, 110], [100, -610, 40, 110]];
// the flower spots: [x, y] where the stalk leaves the branch (each nods down from there)
const FL54 = [[-150, -700], [170, -720], [-230, -640], [250, -650], [-90, -600], [95, -605]];
const leaf54 = (L, lit = 0) => `<path d="M0 0 C${n2(L * .2)} ${n2(-L * .26)} ${n2(L * .7)} ${n2(-L * .24)} ${n2(L)} 0 C${n2(L * .7)} ${n2(L * .24)} ${n2(L * .2)} ${n2(L * .26)} 0 0Z" fill="url(#e54Leaf)" stroke="#1F5A1C" stroke-width="3"/><path d="M4 0 H${n2(L * .9)}" stroke="#9BD86A" stroke-width="2.4" opacity=".8"/>`;
function pot54(t, o = {}) { const sY = -POT54;
  return `<ellipse cx="0" cy="6" rx="150" ry="18" fill="${INK54}" opacity=".2"/><path d="M-142 ${sY + 14} L-106 0 L106 0 L142 ${sY + 14}Z" fill="url(#e02Pot)" stroke="#8A3A1C" stroke-width="6" stroke-linejoin="round"/>`
    + `<ellipse cx="0" cy="${sY}" rx="156" ry="34" fill="url(#e02PotR)" stroke="#8A3A1C" stroke-width="6"/><ellipse cx="0" cy="${sY + 2}" rx="132" ry="23" fill="#5A3D25"/>`
    + [...Array(12)].map((_, i) => `<circle cx="${n2((hash(i, 2) - .5) * 220)}" cy="${n2(sY + 2 + (hash(i, 4) - .5) * 24)}" r="${n2(3 + 3 * hash(i, 6))}" fill="#3A2616" opacity=".7"/>`).join(""); }
const potLip54 = () => `<path d="M-156 ${-POT54} A156 34 0 0 0 156 ${-POT54} L156 ${-POT54 + 18} A156 34 0 0 1 -156 ${-POT54 + 18}Z" fill="url(#e02PotR)" stroke="#8A3A1C" stroke-width="6" stroke-linejoin="round"/>`;
// the plant; o.state: a string of FL54 states (default "ffffff"), o.k (each flower/fruit's size), o.hide (a spot drawn by the shot itself)
function chilliPlant54(t, o = {}) { const st = o.state || "ffffff", sw = (y) => (o.still ? 0 : 3) * Math.sin(t * 1.3) * (-y - 230) / 600; let s = pot54(t, o) + `<path d="M-30 ${-POT54 - 2} Q0 ${-POT54 - 12} 30 ${-POT54 - 2}" stroke="#3A2616" stroke-width="6" fill="none"/>`;
  for (const [x0, y0, x1, y1, w] of BR54) s += `<path d="M${n2(x0 + sw(y0))} ${y0} Q${n2((x0 + x1) / 2 + sw((y0 + y1) / 2) + (x1 - x0) * .08)} ${n2((y0 + y1) / 2 - 10)} ${n2(x1 + sw(y1))} ${y1}" stroke="#3E7A2A" stroke-width="${w + 5}" fill="none" stroke-linecap="round"/><path d="M${n2(x0 + sw(y0))} ${y0} Q${n2((x0 + x1) / 2 + sw((y0 + y1) / 2) + (x1 - x0) * .08)} ${n2((y0 + y1) / 2 - 10)} ${n2(x1 + sw(y1))} ${y1}" stroke="#6FB04A" stroke-width="${w - 3}" fill="none" stroke-linecap="round"/>`;
  for (const [x, y, a, L] of LEAF54) s += TF(x + sw(y), y, 1, leaf54(L), a + 4 * Math.sin(t * 1.5 + x));
  FL54.forEach(([x, y], i) => { const c = st[i] || "f", X = x + sw(y), k = o.k || 1; if (o.hide === i) return;
    const stalk = `<path d="M${n2(X)} ${y} Q${n2(X + 16)} ${y + 10} ${n2(X + 12)} ${y + 40}" stroke="#4E8A35" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    if (c === "s") { s += `<path d="M${n2(X)} ${y} Q${n2(X + 14)} ${y + 8} ${n2(X + 12)} ${y + 24}" stroke="#4E8A35" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="${n2(X + 12)}" cy="${y + 25}" r="4" fill="#B8DC7A" stroke="#2F6B1C" stroke-width="2"/>`; return; }
    s += stalk;
    if (c === "f") s += TF(X + 12, y + 40, .95 * k, flowerHang54(t, { ph: i }));
    else if (c === "w") s += TF(X + 12, y + 40, .95 * k, flowerHang54(t, { ph: i, wither: 1, fruit: false }));
    else if (c === "g") s += TF(X + 12, y + 40, .8 * k, flowerHang54(t, { ph: i, u: 1 }));
    else if (c === "r") s += TF(X + 12, y + 40, .8 * k, flowerHang54(t, { ph: i, u: 1, red: 1 })); });
  return s + potLip54(); }

/* ================================================================ the chilli flower cut in half (upright, on a white tile) ================================================================ */
// origin = the top of the flower stalk (the base of the flower); about 900 tall (y -620 .. 260). The AB 1.5A style dissection.
const CF54 = { stig: [0, -560], styleTop: -530, styleBot: -175, ovC: [0, -95], ovR: [78, 88], ovPath: [[-14, -560], [0, -520], [0, -190], [26, -150], [30, -112]],
  ovules: (() => { const L = []; for (let j = 0; j < 5; j++) for (const sd of [-1, 1]) for (const c of [0, 1]) if (!(c === 1 && (j === 0 || j === 4))) L.push([sd * (24 + c * 24), -150 + j * 26]); return L; })(),
  target: [30, -112], grains: [[-30, -584], [4, -594], [32, -578], [-8, -572]] };
// each part's outline (for the red traces)
function cfPartD54(part) {
  if (part === "stigma") return ell53(CF54.stig[0], CF54.stig[1], 52, 36);
  if (part === "style") return `M-12 ${CF54.styleTop} V${CF54.styleBot} M12 ${CF54.styleTop} V${CF54.styleBot}`;
  if (part === "ovary") return ell53(CF54.ovC[0], CF54.ovC[1], CF54.ovR[0] + 8, CF54.ovR[1] + 8);
  if (part === "ovules") return CF54.ovules.map(([x, y]) => ell53(x, y, 13, 11)).join(" ");
  if (part === "ovule1") return ell53(CF54.target[0], CF54.target[1], 22, 20);
  return ""; }
function cutFlower54(t, o = {}) { const lit = o.lit || "", dim = (g) => lit && lit !== g && !(lit === "pistil" && ["stigma", "style", "ovary"].includes(g)) ? .4 : 1, sw = 1.2 * Math.sin(t * 1.3);
  let s = `<path d="M-18 0 Q-14 130 -22 260 H22 Q14 130 18 0Z" fill="#6DB04A" stroke="#2F6B1C" stroke-width="5"/>`;
  // the calyx (a green cup) round the ovary's foot
  s += OP(dim("calyx"), `<path d="M-120 -40 Q-110 20 -40 30 Q0 36 40 30 Q110 20 120 -40 Q100 -10 0 -8 Q-100 -10 -120 -40Z" fill="#5FAE45" stroke="#2F6B1C" stroke-width="5"/>`);
  // the petals in section: white, spreading out to each side from the base
  const pet = (sd) => `<path d="M${sd * 60} -40 Q${sd * 170} -120 ${sd * 300} -250 Q${sd * 380} -320 ${sd * 450} -330 Q${sd * 400} -280 ${sd * 350} -200 Q${sd * 220} -60 ${sd * 90} -10Z" fill="url(#e54Petal)" stroke="#9AAE7E" stroke-width="5" stroke-linejoin="round"/><path d="M${sd * 90} -50 Q${sd * 200} -150 ${sd * 330} -270" stroke="#DDEBC4" stroke-width="5" fill="none"/>`;
  s += OP(.5 * dim("petal"), `<path d="M-70 -40 Q-180 -230 -110 -330 Q0 -380 110 -330 Q180 -230 70 -40Z" fill="#F4F8EC" stroke="#9AAE7E" stroke-width="4"/>`) + OP(dim("petal"), pet(-1) + pet(1));
  // the stamens: short filaments from the base, purple-blue anthers round the style
  const ST = [[-1, 150, -330, -12], [-1, 90, -360, -6], [1, 90, -360, 6], [1, 150, -330, 12]];
  s += OP(dim("stamen"), ST.map(([sd, dx, ay, tl]) => `<path d="M${sd * 56} -30 Q${sd * (dx - 20)} -150 ${sd * dx} ${ay + 40}" stroke="#7FA24A" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M${sd * 56} -30 Q${sd * (dx - 20)} -150 ${sd * dx} ${ay + 40}" stroke="#E4F2B0" stroke-width="7" fill="none" stroke-linecap="round"/>`
    + `<g transform="rotate(${tl + sw} ${sd * dx} ${ay})"><ellipse cx="${sd * dx}" cy="${ay}" rx="20" ry="48" fill="url(#e54Anth)" stroke="#2E2270" stroke-width="4"/><path d="M${sd * dx} ${ay - 40} V${ay + 40}" stroke="#2E2270" stroke-width="2.5" opacity=".7"/></g>`).join(""));
  // the pistil: the ovary cut open (its middle column, the ovules on it), the long style, the stigma on top with pollen grains on it
  const pg = o.glowPart || "";
  s += OP(dim("ovary"), (pg === "ovary" || lit === "ovary" ? `<ellipse cx="0" cy="-95" rx="150" ry="150" fill="url(#e53Glow)"/>` : "")
    + `<path d="${ell53(CF54.ovC[0], CF54.ovC[1], CF54.ovR[0], CF54.ovR[1])}" fill="url(#e54Ovary)" stroke="#3E7A1C" stroke-width="6"/><path d="${ell53(0, -95, 58, 70)}" fill="#F1F9E0" stroke="#8AB45A" stroke-width="3"/><rect x="-9" y="-160" width="18" height="130" rx="8" fill="#CFE6A0" stroke="#8AB45A" stroke-width="2.5"/>`
    + CF54.ovules.map(([x, y], i) => `<path d="M${x > 0 ? 8 : -8} ${y} L${x} ${y}" stroke="#B7C98A" stroke-width="3"/><ellipse cx="${x}" cy="${y}" rx="11" ry="9.5" fill="${o.fertOv && o.fertOv(i) ? "url(#e54Fused)" : "#FFFBEA"}" stroke="#A89A5A" stroke-width="2.5"/>`).join(""));
  s += OP(dim("style"), (pg === "style" ? `<ellipse cx="0" cy="-360" rx="70" ry="220" fill="url(#e53Glow)"/>` : "") + `<path d="M-12 ${CF54.styleBot} V${CF54.styleTop} H12 V${CF54.styleBot}Z" fill="#B8DC7A" stroke="#4E7A1C" stroke-width="5"/><path d="M0 ${CF54.styleTop + 10} V${CF54.styleBot - 6}" stroke="#E3F4B8" stroke-width="4" opacity=".8"/>`);
  s += OP(dim("stigma"), (pg === "stigma" ? `<ellipse cx="0" cy="-560" rx="110" ry="90" fill="url(#e53Glow)"/>` : "") + `<path d="${ell53(CF54.stig[0], CF54.stig[1], 52, 32)}" fill="url(#e53Stig)" stroke="#4E7A1C" stroke-width="5"/><circle cx="-18" cy="-566" r="4" fill="#fff" opacity=".85"/><circle cx="14" cy="-570" r="3" fill="#fff" opacity=".8"/>`
    + (o.grains === false ? "" : CF54.grains.map(([x, y], i) => TF(x, y, 1, grain53(15, { seed: i }))).join("")));
  // the glowing dot (the male reproductive cell's path): from a pollen grain on the stigma, down the style, to one ovule (no tube drawn)
  if (o.glow > 0) { const P_ = CF54.ovPath, g = clamp(o.glow), seg = (P_.length - 1) * g, i = Math.min(P_.length - 2, Math.floor(seg)), f = seg - i, p = [lerp(P_[i][0], P_[i + 1][0], f), lerp(P_[i][1], P_[i + 1][1], f)];
    let trail = ""; for (let j = 0; j < 14; j++) { const gg = g - j * .02; if (gg <= 0) break; const sg = (P_.length - 1) * gg, ii = Math.min(P_.length - 2, Math.floor(sg)), ff = sg - ii; trail += `<circle cx="${n2(lerp(P_[ii][0], P_[ii + 1][0], ff))}" cy="${n2(lerp(P_[ii][1], P_[ii + 1][1], ff))}" r="${n2(9 - j * .5)}" fill="#BFD8FF" opacity="${n2(.6 - j * .04)}"/>`; }
    s += trail + `<circle cx="${n2(p[0])}" cy="${n2(p[1])}" r="34" fill="url(#e54Halo)"/><circle cx="${n2(p[0])}" cy="${n2(p[1])}" r="10" fill="url(#e54Blue)" stroke="#1F4FB0" stroke-width="2.5"/>`; }
  if (o.fuse > 0) { const [x, y] = CF54.target, f = clamp(o.fuse); s += `<circle cx="${x}" cy="${y}" r="${n2(20 + 60 * f)}" fill="none" stroke="#FFE36A" stroke-width="${n2(6 * (1 - f) + 1)}" opacity="${n2(1 - f)}"/><circle cx="${x}" cy="${y}" r="30" fill="url(#e53Glow)" opacity="${n2(1 - .5 * f)}"/>`; }
  return s; }

/* ================================================================ the cells (big, each in its own circle) ================================================================ */
// a pollen grain big with its male reproductive cell (blue) inside, drawn see-through; origin = the grain's centre (r = R)
function grainBig54(R = 150, o = {}) { return grain53(R, { seed: 3 }) + `<circle r="${n2(R * .92)}" fill="#FFF6C8" opacity=".55"/>` + (o.cell === false ? "" : maleCell54(R * .34, o)); }
const maleCell54 = (r = 50, o = {}) => `<circle r="${n2(r * 1.8)}" fill="url(#e54Halo)" opacity="${n2(o.halo === undefined ? .8 : o.halo)}"/><circle r="${n2(r)}" fill="url(#e54Blue)" stroke="#1F4FB0" stroke-width="${n2(Math.max(2, r * .07))}"/><circle cx="${n2(-r * .2)}" cy="${n2(-r * .1)}" r="${n2(r * .38)}" fill="#1F3F90" opacity=".75"/><ellipse cx="${n2(-r * .4)}" cy="${n2(-r * .5)}" rx="${n2(r * .22)}" ry="${n2(r * .13)}" fill="#fff" opacity=".7"/>`;
const femaleCell54 = (r = 60, o = {}) => `<circle r="${n2(r)}" fill="url(#e54Orange)" stroke="#9A4A00" stroke-width="${n2(Math.max(2, r * .07))}"/><circle cx="${n2(r * .15)}" cy="${n2(r * .05)}" r="${n2(r * .4)}" fill="#8A3A00" opacity=".7"/><ellipse cx="${n2(-r * .4)}" cy="${n2(-r * .5)}" rx="${n2(r * .22)}" ry="${n2(r * .13)}" fill="#fff" opacity=".7"/>`;
// an ovule big (origin = its centre; about 2R tall): a cream oval on a short stalk at the bottom, a small opening at the top, the female cell inside
function ovuleBig54(R = 170, o = {}) { const f = clamp(o.fuse || 0); let s = `<path d="M-14 ${n2(R * .95)} Q-10 ${n2(R * 1.3)} -18 ${n2(R * 1.55)} H18 Q10 ${n2(R * 1.3)} 14 ${n2(R * .95)}Z" fill="#CFE6A0" stroke="#7FA24A" stroke-width="5"/>`
    + `<path d="${ell53(0, 0, R * .82, R)}" fill="#FFF7DE" stroke="#A89A5A" stroke-width="${n2(R * .04)}"/><path d="${ell53(0, R * .08, R * .62, R * .78)}" fill="#FFFDF2" stroke="#D8CC98" stroke-width="${n2(R * .02)}"/><path d="M-10 ${n2(-R * .99)} Q0 ${n2(-R * .86)} 10 ${n2(-R * .99)}" stroke="#A89A5A" stroke-width="5" fill="none"/>`;
  if (f < .6) s += OP(1 - clamp((f - .4) / .2), femaleCell54(R * .34));
  if (o.male !== undefined && o.male < 1 && f < .6) { const y = lerp(-R * 1.9, 0, eo(clamp(o.male))); s += TF(0, y, 1, maleCell54(R * .2)); }
  if (f > .3) s += OP(clamp((f - .3) / .3), `<circle r="${n2(R * .4)}" fill="url(#e54Fused)" stroke="#9A6A08" stroke-width="5"/><circle cx="${n2(R * .05)}" r="${n2(R * .16)}" fill="#8A5A08" opacity=".7"/>`);
  if (f > .35 && f < 1) s += `<circle r="${n2(R * (.45 + .9 * (f - .35)))}" fill="none" stroke="#FFE36A" stroke-width="${n2(10 * (1 - f) + 2)}" opacity="${n2(1 - f)}"/>`;
  return s; }

/* ================================================================ the chilli cut open; the seeds ================================================================ */
// a red chilli cut in half lengthwise, lying flat (origin = its middle; L long, pointing right): the red wall, the pale flesh, the pale middle
// running from the calyx end, the seeds on it; o.lit (the seeds glow), seedPts54 (the seeds' centres for the traces)
const seedPts54 = (L = 600) => { const P_ = []; for (let i = 0; i < 9; i++) { const x = -L * .36 + i * L * .055; P_.push([x, -L * .05 - (i % 2) * L * .028], [x + L * .02, L * .04 + (i % 2) * L * .02]); } return P_; };
function chilliCut54(L = 600, o = {}) { const W = L * .26, outer = smooth53([[-L * .5, -W * .42], [-L * .1, -W * .5], [L * .25, -W * .32], [L * .5, 0], [L * .25, W * .32], [-L * .1, W * .5], [-L * .5, W * .42]], true),
    inner = smooth53([[-L * .46, -W * .3], [-L * .1, -W * .36], [L * .22, -W * .2], [L * .44, 0], [L * .22, W * .2], [-L * .1, W * .36], [-L * .46, W * .3]], true);
  let s = `<path d="${outer}" fill="url(#e54Wall)" stroke="#7A0E08" stroke-width="${n2(L * .012)}"/><path d="${inner}" fill="#FFE9D2" stroke="#E07A4A" stroke-width="${n2(L * .006)}"/>`
    + `<path d="M${n2(-L * .46)} 0 Q${n2(-L * .2)} ${n2(-L * .01)} ${n2(L * .12)} 0" stroke="#FFF6E0" stroke-width="${n2(L * .05)}" fill="none" stroke-linecap="round"/>`;
  s += seedPts54(L).map(([x, y], i) => `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(-20 + 40 * hash(i, 3))})">${o.lit ? `<ellipse rx="${n2(L * .04)}" ry="${n2(L * .032)}" fill="url(#e53Glow)"/>` : ""}<ellipse rx="${n2(L * .024)}" ry="${n2(L * .018)}" fill="url(#e54Seed)" stroke="#A8862A" stroke-width="${n2(L * .004)}"/></g>`).join("");
  return s + `<g transform="translate(${n2(-L * .5)} 0) rotate(-90)">${`<path d="M${n2(-W * .56)} 14 Q${n2(-W * .4)} -8 0 -6 Q${n2(W * .4)} -8 ${n2(W * .56)} 14 Q${n2(W * .2)} 26 0 20 Q${n2(-W * .2)} 26 ${n2(-W * .56)} 14Z" fill="#4E9A35" stroke="#2F6B1C" stroke-width="5"/><path d="M0 -4 Q6 -40 -4 -70" stroke="#4E8A35" stroke-width="12" fill="none" stroke-linecap="round"/>`}</g>`; }
// loose chilli seeds (the card's "seeds, but no chilli")
const seeds54 = (n = 7, sp = 46) => [...Array(n)].map((_, i) => `<g transform="translate(${n2((i - (n - 1) / 2) * sp + 10 * Math.sin(i * 2))} ${n2(12 * Math.cos(i * 1.7))}) rotate(${n2(i * 40)})"><ellipse rx="16" ry="12" fill="url(#e54Seed)" stroke="#A8862A" stroke-width="3"/></g>`).join("");

/* ================================================================ the SEEDS bag, the held props ================================================================ */
// a little brown paper bag, its top folded over, SEEDS hand-written on it (origin = the fold's middle; it hangs down +y)
const seedsBag54 = () => `<path d="M-56 0 L-62 150 Q0 162 62 150 L56 0Z" fill="#D9B07A" stroke="#7A5428" stroke-width="5" stroke-linejoin="round"/><path d="M-60 -6 H60 L56 26 H-56Z" fill="#C99A62" stroke="#7A5428" stroke-width="5" stroke-linejoin="round"/>`
  + `<text x="0" y="98" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="34" fill="#5A3416" transform="rotate(-4 0 98)">SEEDS</text>`;
// Basil's POINTING painting: the picked flower pinched in the curled fingers (sprite px 575, 262), its stalk up; the bag in the lower paw (px 368, 425)
const heldFlower54 = (o = {}) => (name, t) => { if (!/^basil_(pointing|thinking)/.test(name)) return ""; let s = "";
  if (/pointing/.test(name)) s += `<g transform="translate(588 258) rotate(${n2(-10 + 3 * Math.sin(t * 2))})"><path d="M0 0 Q6 -24 -4 -46" stroke="#4E8A35" stroke-width="7" fill="none" stroke-linecap="round"/><g transform="translate(2 4) scale(1.1)">${flowerHang54(t, { ph: 2 })}</g></g>`;
  else s += `<g transform="translate(436 238) rotate(${n2(150 + 3 * Math.sin(t * 2))})"><path d="M0 0 Q6 -20 -2 -40" stroke="#4E8A35" stroke-width="7" fill="none" stroke-linecap="round"/></g><g transform="translate(452 218) rotate(${n2(-25 + 3 * Math.sin(t * 2))})">${flowerF54(.9, { grains: 3 })}</g>`;
  if (o.bag !== false) s += `<g transform="translate(${/pointing/.test(name) ? "370 418" : "452 398"}) rotate(${n2(4 * Math.sin(t * 1.7))})">${seedsBag54()}</g>`;
  return s; };
// the payoff: Basil's POINTING painting holds up half of the cut chilli in his curled fingers, the seeds facing us
const heldHalf54 = () => (name, t) => /^basil_pointing/.test(name) ? `<g transform="translate(600 236) rotate(${n2(-58 + 2 * Math.sin(t * 2))})">${chilliCut54(330)}</g>` : "";

/* ================================================================ the three card pictures ================================================================ */
function cardPic54(t, n) { let s = `<rect x="-230" y="-200" width="460" height="360" fill="${["#F6EFE2", "#FFF1E8", "#EEF6E4"][n - 1]}"/><rect x="-230" y="100" width="460" height="60" fill="#E2D3B8"/>`;
  const branch = `<path d="M-200 -170 Q-60 -150 40 -175" stroke="#3E7A2A" stroke-width="14" fill="none" stroke-linecap="round"/>` + TF(-150, -168, 1, leaf54(70), 30) + TF(60, -176, 1, leaf54(60), -20);
  if (n === 1) s += branch + `<path d="M-40 -160 Q-30 -150 -32 -132" stroke="#7A6A3A" stroke-width="5" fill="none"/>` + TF(-32, -132, 3.0, flowerHang54(t, { wither: 1, fruit: false }), 10) + `<ellipse cx="10" cy="104" rx="80" ry="10" fill="${INK54}" opacity=".15"/>`;
  if (n === 2) s += TF(0, -10, 1, chilliCut54(380));
  if (n === 3) s += branch + `<path d="M-40 -160 Q-30 -150 -32 -132" stroke="#4E8A35" stroke-width="5" fill="none"/><circle cx="-32" cy="-130" r="5" fill="#B8DC7A"/>` + TF(0, 60, 1.25, seeds54(6, 50));
  return s; }

/* ================================================================ the compare table: flowering plants and humans ================================================================ */
// origin = the table's top-left; 1460 wide; o.rows (0..5: the header, FERTILISATION, POLLINATION, SEED DISPERSAL, PARTS) appear in turn (o.ru: 0..1 each)
const TK54 = (x, y, c = "#1F8A4C", k = 1) => `<path d="M${x - 22 * k} ${y} l${16 * k} ${18 * k} l${30 * k} ${-36 * k}" stroke="${c}" stroke-width="${10 * k}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
function table54(t, o = {}) { const rows = o.rows || [0, 0, 0, 0, 0], X0 = 0, C1 = 470, C2 = 965, W = 1460, RH = [120, 150, 120, 120, 130], f = "Atkinson Hyperlegible"; let s = "", y = 0;
  const tx = (x, yy, str, z, col = INK54, a = "middle") => `<text x="${x}" y="${yy}" text-anchor="${a}" font-family="${f}" font-weight="700" font-size="${z}" fill="${col}">${esc(str)}</text>`;
  const R = [
    (h) => `<rect x="${C1}" y="0" width="${C2 - C1}" height="${h}" fill="#3E8E3A"/><rect x="${C2}" y="0" width="${W - C2}" height="${h}" fill="#C2410C"/>` + T((C1 + C2) / 2, 76, "FLOWERING PLANTS", 46, "#fff") + T((C2 + W) / 2, 76, "HUMANS", 50, "#fff"),
    (h) => `<rect x="0" y="0" width="${W}" height="${h}" fill="#DDF5D8"/>` + tx(24, 60, "FERTILISATION", 40, "#1F6B2A", "start") + tx(24, 112, "(the same!)", 32, "#1F6B2A", "start") + tx((C1 + C2) / 2, 64, "male and female", 34) + tx((C1 + C2) / 2, 108, "reproductive cells fuse", 34) + TK54(C2 - 50, 110) + tx((C2 + W) / 2, 64, "male and female", 34) + tx((C2 + W) / 2, 108, "reproductive cells fuse", 34) + TK54(W - 40, 110),
    (h) => tx(24, 76, "POLLINATION", 40, INK54, "start") + tx((C1 + C2) / 2, 78, "YES", 46, "#1F6B2A") + tx((C2 + W) / 2, 78, "NO", 46, "#B3261E"),
    (h) => tx(24, 76, "SEED DISPERSAL", 40, INK54, "start") + tx((C1 + C2) / 2, 78, "YES", 46, "#1F6B2A") + tx((C2 + W) / 2, 78, "NO", 46, "#B3261E"),
    (h) => tx(24, 82, "PARTS", 40, INK54, "start") + tx((C1 + C2) / 2, 82, "anther, ovary", 40) + tx((C2 + W) / 2, 82, "testes, ovaries", 40)];
  let body = "";
  R.forEach((fn, i) => { const u = clamp(rows[i]), h = RH[i]; if (u > 0) body += OP(u, `<g transform="translate(${n2(-40 * (1 - eo(u)))} ${y})">${fn(h)}<path d="M0 ${h} H${W}" stroke="#C9BCA0" stroke-width="3"/></g>`); y += h; });
  return `<g filter="url(#drop)"><rect x="-16" y="-16" width="${W + 32}" height="${y + 32}" rx="26" fill="#FFFDF6"/></g>` + body + (rows[0] > 0 ? `<path d="M${C1} 0 V${y} M${C2} 0 V${y}" stroke="#C9BCA0" stroke-width="3"/>` : ""); }

/* ================================================================ Pip's MY NOTES easel ================================================================ */
const NTS54 = 46, NX54 = -650;
function easelP54(t, o = {}) { const lit = o.lit || [0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK54, z = NTS54) => `<text x="${n2(x)}" y="${y}" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  if (lit[0] > .02) s += `<rect x="-728" y="-808" width="1180" height="136" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[0])}"/>`;
  s += `<circle cx="-694" cy="-764" r="28" fill="#4FA23A"/>` + T(-694, -751, "1", 38, "#fff") + row(NX54, -748, "Fertilisation occurs when the male and") + row(NX54, -690, "female reproductive cells fuse.") + `<path d="M-720 -662 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  if (lit[1] > .02) s += `<rect x="-728" y="-648" width="1180" height="136" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[1])}"/>`;
  const wrong = "develops into a fruit.", ww = tw(wrong, NTS54, 700, FAM22);
  s += `<circle cx="-694" cy="-604" r="28" fill="#4FA23A"/>` + T(-694, -591, "2", 38, "#fff") + row(NX54, -588, "After fertilisation, the ovule") + row(NX54, -530, wrong, st > .5 ? "#8E86A8" : INK54);
  if (st > .02) s += `<path d="M${NX54 - 6} -546 H${n2(NX54 - 6 + (ww + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const z = NTS54, f1 = "develops into a seed.", w1 = tw(f1, z, 700, FAM22), cid = e22id("nfx54");
    s += `<clipPath id="${cid}"><rect x="${NX54 - 40}" y="-500" width="${n2(clamp(fx * 1.2) * (w1 + 60))}" height="80"/></clipPath>`
      + `<g clip-path="url(#${cid})"><text x="${NX54}" y="-446" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="#1F8A4C">${esc(f1)}</text><path d="M${NX54 - 30} -488 l14 -16 l14 16" stroke="#1F8A4C" stroke-width="6" fill="none" stroke-linecap="round"/></g>`; }
  s += `<path d="M-720 -400 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  // the doodles: line 1 two small cells fusing (blue + orange); line 2 an ovule -> a small chilli (the mistake), cross-fading to an ovule -> a seed
  s += `<g transform="translate(520 -730)">${TF(-40, 0, 1, maleCell54(18, { halo: 0 }))}${TF(40, 0, 1, femaleCell54(22))}<path d="M-12 -30 L12 -30" stroke="${INK54}" stroke-width="4"/><path d="M-6 -36 L-12 -30 L-6 -24 M6 -36 L12 -30 L6 -24" stroke="${INK54}" stroke-width="4" fill="none"/></g>`;
  const sw = clamp((fx - .3) / .5), arr = `<path d="M470 -560 H540" stroke="${INK54}" stroke-width="6"/><path d="M528 -572 L542 -560 L528 -548" stroke="${INK54}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  s += `<g transform="translate(430 -560)">${ovuleBig54(28)}</g>` + arr + `<text x="430" y="-478" text-anchor="middle" font-family="${FAM22}" font-weight="700" font-size="24" fill="${INK54}">ovule</text>`
    + OP(1 - sw, `<g transform="translate(600 -620) rotate(-30)">${chilliFruit54(110, { red: 1 })}</g>`) + OP(sw, `<g transform="translate(610 -560) scale(1.6)"><ellipse rx="16" ry="12" fill="url(#e54Seed)" stroke="#A8862A" stroke-width="3"/></g><text x="610" y="-478" text-anchor="middle" font-family="${FAM22}" font-weight="700" font-size="24" fill="#1F8A4C">seed</text>`);
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK54}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="740" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="100" rx="18" fill="#DCEBFF"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -858, "MY NOTES", 58, "#5B3FD6", { a: "start", ls: 5 }) + s; }
