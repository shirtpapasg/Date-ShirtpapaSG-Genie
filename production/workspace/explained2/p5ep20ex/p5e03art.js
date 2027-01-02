// p5e03art.js: P5 EP3 Explained "Flower Parts and Pollination: Stamen, Pistil, Stigma | What Job Is This Bee Doing?" (1 Dec 2026): the code
// art of the episode (no new paintings). Loaded after ep02art.js (replaces P5 EP1's p5e01art.js). Every prop and place is code art; the
// buddies are the teacher's plain paintings (noitems.js). The bee, the lilies, the maize, the orchid, the sunbird and the grass are code art,
// not characters (they never speak).
//   maize53         a maize (corn) plant (origin = the stalk's foot; about 1000 tall): a jointed stalk, long strap leaves, the TASSEL at the top
//                   (branches of tiny dull flowers, yellow anthers dangling on thin stalks, swaying), a young COB lower down in its green husk
//                   with long silky threads (the silks); o.breeze (the sway), o.puff (0..1: a puff of pollen drifting from the tassel down to
//                   the silks: the payoff); MAIZE53 holds the tassel and the silks points
//   tasselClose53   the tassel close: tiny dull flowers, the anthers dangling out on long thin stalks, swaying, no petals
//   lily53          a whole lily seen from the front (origin = the flower's centre): six pink-white petals, six stamens (yellow anthers
//                   on thin filaments), the pistil in the middle (a three-lobed sticky stigma); o.dust (pollen on the anthers), o.stem
//   cutLily53       the lily cut in half on a white tile (the AB 1.5A dissection): two petals, four stamens (anther + filament), the pistil
//                   (stigma, style, ovary cut open, ovules inside); o.lit (a part glows, the others fade a little); CL53 + cutPartD53 give
//                   each part's outline for the red traces; tile53 (the white tile, tweezers, a magnifying glass)
//   stamen53        one stamen big (a curved filament, the anther on top); o.grains (pollen grains on the anther)
//   grain53         a pollen grain (a yellow ball with a bumpy surface)
//   bee53           a honeybee, side view (FACES: right; origin = the thorax's centre): head with a big compound eye and two antennae,
//                   a fuzzy thorax, a striped hairy abdomen, TWO PAIRS of wings (beating when o.fly), SIX legs (three a side, the near
//                   three drawn dark, the far three paler), a yellow pollen load on each hind leg; o.dust (pollen grains in its hairs)
//   orchid53        an orchid spray (Singapore Botanic Gardens): colourful petals and a frilled lip; o.scent (wavy scent lines),
//                   o.nectar (a glint of nectar); sunbird53 (an olive-backed sunbird: a curved beak, an olive back, a yellow belly)
//   grass53         flowering grass on the school field: dull spikelets, ANTHERS HANGING OUT on long thin stalks, FEATHERY STIGMAS
//                   (white plumes); o.drift (light pollen drifting)
//   cardPic53       the three card pictures (1 BY BEES · 2 BY WIND · 3 BY BUTTERFLIES); butterfly53
//   bed53           a raised wooden garden bed (origin = its top front centre); dish53 / heldDish53 (Momo's little dish of sugar water,
//                   held in her plain POINTING painting's paw: lib.js buddy0 o.held); sign53 (BEES WELCOME!, hand-written)
//   easelB53        Basil's MY NOTES easel (o.lit, o.strike: red through "move from the stigma to the anther.", o.fix: the green rewrite
//                   "are transferred from the anther to the stigma."; the line-2 doodle's arrow cross-fades from stigma -> anther to
//                   anther -> stigma)
// THE SCIENCE IN THE PICTURES (the script's science checks): the stamen = anther + filament (blue labels), the pistil = stigma + style +
// ovary with ovules (black labels); several stamens round one pistil; the stigma sticky-looking; pollen grains go FROM the anther TO the
// stigma; the bee has 6 legs, 3 body parts, 2 pairs of wings, a hairy body, pollen on its hind legs; maize: tiny dull flowers in the
// tassel, no petals, no scent, no nectar, anthers hanging out, long feathery silks on the cob; grass: anthers hanging out, feathery stigmas;
// the orchid: colourful petals, scent, nectar. No pollen tube, no fertilisation, no "carpel".
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e53Sky", [[0, "#8FD0F5"], [1, "#E4F5FF"]]) + lg("e53Stalk", [[0, "#7CC25A"], [1, "#4E9A35"]], 1, 0) + lg("e53Leaf", [[0, "#8ED36A"], [1, "#4C9B32"]])
  + lg("e53Anth", [[0, "#FFE066"], [1, "#E8A21C"]]) + lg("e53Petal", [[0, "#FFFFFF"], [.6, "#FFE3EE"], [1, "#F7A8C6"]]) + lg("e53Wood", [[0, "#B9824C"], [1, "#8A5A30"]])
  + lg("e53Soil", [[0, "#7A5434"], [1, "#5A3C22"]]) + lg("e53Husk", [[0, "#A8D77A"], [1, "#6AA544"]], 1, 0) + lg("e53Abd", [[0, "#F4B33A"], [1, "#C9801A"]])
  + lg("e53Orch", [[0, "#E879C9"], [1, "#A63FB0"]]) + lg("e53Lip", [[0, "#FFE36A"], [1, "#E35AA8"]]) + lg("e53Stig", [[0, "#C9E87A"], [1, "#86B83E"]])
  + `<radialGradient id="e53Grain" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#FFF6B0"/><stop offset=".55" stop-color="#FFD43A"/><stop offset="1" stop-color="#D99A12"/></radialGradient>`
  + `<radialGradient id="e53Glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF7B0" stop-opacity=".95"/><stop offset="1" stop-color="#FFE36A" stop-opacity="0"/></radialGradient>`
  + `<radialGradient id="e53Fuzz" cx=".45" cy=".4" r=".65"><stop offset="0" stop-color="#E9B25A"/><stop offset="1" stop-color="#8A5A22"/></radialGradient>`)(window.XDEFSE4C);
const INK53 = "#2B2147";
const fx53 = (v) => n2(v);
// a smooth path through points (Catmull-Rom -> cubic Beziers)
function smooth53(pts, closed = false) { const n = pts.length; if (n < 2) return ""; let d = `M${fx53(pts[0][0])} ${fx53(pts[0][1])}`;
  const P_ = (i) => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  for (let i = 0; i < (closed ? n : n - 1); i++) { const p0 = P_(i - 1), p1 = P_(i), p2 = P_(i + 1), p3 = P_(i + 2);
    d += ` C${fx53(p1[0] + (p2[0] - p0[0]) / 6)} ${fx53(p1[1] + (p2[1] - p0[1]) / 6)} ${fx53(p2[0] - (p3[0] - p1[0]) / 6)} ${fx53(p2[1] - (p3[1] - p1[1]) / 6)} ${fx53(p2[0])} ${fx53(p2[1])}`; }
  return d + (closed ? "Z" : ""); }
const ell53 = (cx, cy, rx, ry, rot = 0) => { const a = rot * Math.PI / 180, pts = []; for (let i = 0; i < 28; i++) { const u = i / 28 * Math.PI * 2; pts.push([cx + rx * Math.cos(u) * Math.cos(a) - ry * Math.sin(u) * Math.sin(a), cy + rx * Math.cos(u) * Math.sin(a) + ry * Math.sin(u) * Math.cos(a)]); } return smooth53(pts, true); };

/* ================================================================ a pollen grain ================================================================ */
function grain53(r, o = {}) { let s = `<circle r="${fx53(r)}" fill="url(#e53Grain)" stroke="${o.ink || "#9A6A08"}" stroke-width="${fx53(Math.max(1.2, r * .08))}"/>`;
  if (r > 14) { for (let i = 0; i < 9; i++) { const a = i * 2.39 + (o.seed || 0), rr = r * (.25 + .5 * hash(i, 4 + (o.seed || 0))); s += `<circle cx="${fx53(Math.cos(a) * rr)}" cy="${fx53(Math.sin(a) * rr)}" r="${fx53(r * .1)}" fill="#E8A81A" opacity=".75"/>`; }
    s += `<ellipse cx="${fx53(-r * .32)}" cy="${fx53(-r * .38)}" rx="${fx53(r * .24)}" ry="${fx53(r * .15)}" fill="#fff" opacity=".7" transform="rotate(-30 ${fx53(-r * .32)} ${fx53(-r * .38)})"/>`; }
  return s; }

/* ================================================================ the maize plant ================================================================ */
// origin = the foot of the stalk; the tassel's top about y -1080
const MAIZE53 = { tassel: [0, -1000], silk: [150, -610], cob: [52, -520] };
function maize53(t, o = {}) { const br = o.breeze === undefined ? .4 : o.breeze, sw = (h) => br * h * Math.sin(t * 1.6 + h * .002), id = e22id("mz53");
  let s = "";
  // the stalk: jointed, tapering, a slight lean in the breeze
  const top = [sw(900) * .05, -900];
  s += `<path d="M-22 0 Q-14 -450 ${fx53(top[0] - 7)} -905 L${fx53(top[0] + 7)} -905 Q14 -450 22 0Z" fill="url(#e53Stalk)" stroke="#2F6B1C" stroke-width="5"/>`;
  for (const y of [-150, -320, -490, -650, -790]) s += `<path d="M-19 ${y} Q0 ${y + 8} 19 ${y}" stroke="#2F6B1C" stroke-width="5" fill="none"/>`;
  // the leaves: long straps arching out and drooping at the tip, alternate sides
  const LV = [[-150, -1, 420, 0], [-320, 1, 460, 1], [-490, -1, 470, 2], [-650, 1, 420, 3], [-790, -1, 330, 4], [-880, 1, 230, 5]];
  for (const [y, side, L, i] of LV) { const w = sw(L) * .04, p = [[0, y], [side * L * .35, y - L * .28 + w], [side * L * .75, y - L * .22 + w * 2], [side * L, y + L * .08 + w * 3]];
    const n = [[0, y + 26], [side * L * .36, y - L * .2 + w], [side * L * .76, y - L * .14 + w * 2], [side * L, y + L * .08 + w * 3]];
    s += `<path d="${smooth53(p)} ${smooth53(n.slice().reverse()).replace("M", "L")}Z" fill="url(#e53Leaf)" stroke="#2F6B1C" stroke-width="5" stroke-linejoin="round"/>`
      + `<path d="${smooth53(p.map(([x, yy], j) => [x, yy + 13 * (1 - j / 3)]))}" stroke="#C9EFA8" stroke-width="3" fill="none" opacity=".8"/>`; }
  // the young cob in its green husk, the silks hanging out of its tip
  const [cx, cy] = MAIZE53.cob; s += `<g transform="translate(${cx} ${cy}) rotate(28)"><path d="M-20 -6 Q-48 -90 -6 -180 Q30 -90 26 -6Z" fill="url(#e53Husk)" stroke="#2F6B1C" stroke-width="5"/><path d="M-10 -30 Q-18 -100 -3 -168 M8 -30 Q12 -100 2 -168" stroke="#5E9A3A" stroke-width="3" fill="none"/></g>`;
  const sx0 = cx + 170 * Math.sin(28 * Math.PI / 180) * .95, sy0 = cy - 170 * Math.cos(28 * Math.PI / 180) * .95;
  for (let i = 0; i < 11; i++) { const a = (i - 5) * .12, len = 70 + 40 * hash(i, 3), wv = sw(60) * .15 + 6 * Math.sin(t * 2 + i);
    s += `<path d="M${fx53(sx0)} ${fx53(sy0)} q${fx53(30 + 40 * Math.sin(a) + wv)} ${fx53(-20)} ${fx53(50 + 50 * Math.sin(a) + wv)} ${fx53(len * .55)} t${fx53(18 + i * 2)} ${fx53(len * .5)}" stroke="${i % 3 ? "#E9C98A" : "#D79A6A"}" stroke-width="4" fill="none" stroke-linecap="round"/>`; }
  // the tassel: a central spike and drooping branches of tiny dull flowers, the anthers dangling out on thin stalks
  s += `<g transform="translate(${fx53(top[0])} -900) rotate(${fx53(sw(10) * .4)})">${tassel53(t, { br, k: 1 })}</g>`;
  if (o.puff) s += puff53(t, o.puff, [top[0], -960], [sx0 + 40, sy0 + 50]);
  return s; }
// the tassel drawn from its foot (0, 0) upward: o.k scale of the flowers
function tassel53(t, o = {}) { const br = o.br === undefined ? .4 : o.br, B = [[0, -180, 0], [-90, -120, -1], [90, -125, 1], [-140, -60, -1], [140, -70, 1], [-60, -150, -1], [70, -150, 1]];
  let s = `<path d="M0 0 V-190" stroke="#8FA24A" stroke-width="9" stroke-linecap="round"/>`;
  B.forEach(([ex, ey, side], i) => { const w = br * 10 * Math.sin(t * 1.8 + i), c = side === 0 ? [0, -95] : [ex * .4, ey * .4 - 70], end = [ex + w, ey + (side ? 40 : 0)];
    const d = `M0 ${side === 0 ? -40 : -60} Q${fx53(c[0])} ${fx53(c[1])} ${fx53(end[0])} ${fx53(end[1])}`; s += `<path d="${d}" stroke="#9AAE52" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    for (let j = 0; j < 6; j++) { const u = .25 + j * .14, x = (1 - u) * (1 - u) * 0 + 2 * (1 - u) * u * c[0] + u * u * end[0], y = (1 - u) * (1 - u) * (side === 0 ? -40 : -60) + 2 * (1 - u) * u * c[1] + u * u * end[1];
      s += `<ellipse cx="${fx53(x)}" cy="${fx53(y)}" rx="9" ry="13" fill="#C7C98A" stroke="#7E8440" stroke-width="2.5"/>`;
      const dl = 26 + 10 * hash(i * 7 + j, 2), dx = 5 * Math.sin(t * 2.4 + i + j * .7) + br * 6;
      s += `<path d="M${fx53(x)} ${fx53(y + 10)} q${fx53(dx * .5)} ${fx53(dl * .5)} ${fx53(dx)} ${fx53(dl)}" stroke="#D8C68A" stroke-width="2" fill="none"/><ellipse cx="${fx53(x + dx)}" cy="${fx53(y + 10 + dl + 7)}" rx="4.5" ry="9" fill="#F2D23A" stroke="#A8840E" stroke-width="2"/>`; } });
  return s; }
// a drifting puff of pollen from a to b (u 0..1)
function puff53(t, u, a, b) { let s = ""; for (let i = 0; i < 60; i++) { const d = clamp(u * 1.4 - hash(i, 9) * .4), x = lerp(a[0], b[0], d) + 50 * Math.sin(i + t * 2) * (1 - d) + (hash(i, 3) - .5) * 90 * Math.sin(Math.PI * d),
  y = lerp(a[1], b[1], d) + (hash(i, 5) - .5) * 70 * Math.sin(Math.PI * d); if (d <= 0) continue; s += `<circle cx="${fx53(x)}" cy="${fx53(y)}" r="${fx53(8 + 5 * hash(i, 7))}" fill="#FFE04A" stroke="#C9940E" stroke-width="1.5" opacity="${fx53(.9 * (1 - .4 * (d > .97 ? 1 : 0)))}"/>`; }
  return s; }
// the tassel close: big branches of tiny dull flowers, the anthers dangling on long thin stalks, swaying (no petals); origin = the centre
function tasselClose53(t, o = {}) { let s = ""; const br = o.br === undefined ? .6 : o.br;
  const BR = [[-700, -330, 700, -200], [-760, -60, 760, 40], [-720, 220, 640, 330]];
  BR.forEach(([x0, y0, x1, y1], i) => { const wv = (u) => 16 * br * Math.sin(t * 1.5 + u * 3 + i); s += `<path d="M${x0} ${y0} Q0 ${fx53((y0 + y1) / 2 - 70 + wv(.5))} ${x1} ${y1}" stroke="#9AAE52" stroke-width="18" fill="none" stroke-linecap="round"/>`;
    for (let j = 0; j < 9; j++) { const u = .06 + j * .11, x = lerp(x0, x1, u), y = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * ((y0 + y1) / 2 - 70 + wv(.5)) + u * u * y1;
      s += `<ellipse cx="${fx53(x - 10)}" cy="${fx53(y - 4)}" rx="24" ry="34" fill="#CACB8C" stroke="#7E8440" stroke-width="4" transform="rotate(-20 ${fx53(x - 10)} ${fx53(y - 4)})"/><ellipse cx="${fx53(x + 16)}" cy="${fx53(y)}" rx="22" ry="32" fill="#BDBE7E" stroke="#7E8440" stroke-width="4" transform="rotate(15 ${fx53(x + 16)} ${fx53(y)})"/>`;
      for (let a = 0; a < 3; a++) { const dl = 70 + 30 * hash(i * 31 + j * 3 + a, 2), dx = (a - 1) * 22 + 14 * Math.sin(t * 2.2 + i + j * .6 + a) + 10 * br, ax = x + (a - 1) * 10, ay = y + 26;
        s += `<path d="M${fx53(ax)} ${fx53(ay)} q${fx53(dx * .4)} ${fx53(dl * .55)} ${fx53(dx)} ${fx53(dl)}" stroke="#D9C890" stroke-width="3.5" fill="none"/><ellipse cx="${fx53(ax + dx)}" cy="${fx53(ay + dl + 16)}" rx="9" ry="20" fill="url(#e53Anth)" stroke="#9A740C" stroke-width="3"/>`; } } });
  return s; }

/* ================================================================ the lily (whole, front view) ================================================================ */
// six stamens round the pistil; origin = the flower's centre. LILY53.anth(i) and LILY53.stig give the points (unscaled)
const LILY53 = { anth: (i) => { const a = (-90 + 25 + i * 60) * Math.PI / 180; return [Math.cos(a) * 165, Math.sin(a) * 150 - 30]; }, stig: [10, -70] };
function lily53(t, o = {}) { const sw = 3 * Math.sin(t * 1.3 + (o.ph || 0)); let s = "";
  if (o.stem !== false) s += `<path d="M0 60 Q${fx53(30 + sw)} 320 10 ${o.stemL || 700}" stroke="#4E9A35" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M14 330 Q120 300 190 360 Q110 380 14 360Z" fill="url(#e53Leaf)" stroke="#2F6B1C" stroke-width="5"/>`;
  // the six petals (three behind, three in front), pink-white with a blush and freckles
  const petal = (a, L, w) => { const r = a * Math.PI / 180, ux = Math.cos(r), uy = Math.sin(r), px = -uy, py = ux, P_ = (u, v) => [ux * u + px * v, uy * u + py * v];
    const pts = [P_(0, 0), P_(L * .3, w * .9), P_(L * .7, w * .7), P_(L * 1.02, w * .1), P_(L, -w * .1), P_(L * .7, -w * .7), P_(L * .3, -w * .9)];
    return `<path d="${smooth53(pts, true)}" fill="url(#e53Petal)" stroke="#C25A86" stroke-width="5" stroke-linejoin="round"/><path d="M${fx53(P_(30, 0)[0])} ${fx53(P_(30, 0)[1])} L${fx53(P_(L * .8, 0)[0])} ${fx53(P_(L * .8, 0)[1])}" stroke="#E98DB4" stroke-width="5" opacity=".7"/>`
      + [.35, .45, .55].map((u, j) => `<circle cx="${fx53(P_(L * u, (j - 1) * 14)[0])}" cy="${fx53(P_(L * u, (j - 1) * 14)[1])}" r="4" fill="#B0407A" opacity=".7"/>`).join(""); };
  for (const a of [-60, 60, 180]) s += petal(a + sw * .3, 300, 95);
  for (const a of [0, 120, 240]) s += petal(a + sw * .3, 320, 105);
  s += `<circle r="40" fill="#D8F0A0" opacity=".9"/>`;
  // the stamens: thin filaments out to the anthers (yellow-orange, pollen-dusted)
  for (let i = 0; i < 6; i++) { const [ax, ay] = LILY53.anth(i); s += `<path d="M0 0 Q${fx53(ax * .45)} ${fx53(ay * .45 - 40)} ${fx53(ax)} ${fx53(ay)}" stroke="#D9E8A0" stroke-width="7" fill="none" stroke-linecap="round"/>`
    + `<ellipse cx="${fx53(ax)}" cy="${fx53(ay)}" rx="34" ry="13" fill="url(#e53Anth)" stroke="#8A5A08" stroke-width="4" transform="rotate(${fx53(i * 60 + 10)} ${fx53(ax)} ${fx53(ay)})"/>`
    + (o.dust ? [0, 1, 2].map((j) => `<circle cx="${fx53(ax + (j - 1) * 12)}" cy="${fx53(ay + 6 + 4 * j)}" r="5" fill="#FFD43A" stroke="#B7860A" stroke-width="1.5"/>`).join("") : ""); }
  // the pistil: the style up the middle, the sticky three-lobed stigma
  const [gx, gy] = LILY53.stig; s += `<path d="M0 0 Q6 -30 ${gx} ${gy + 20}" stroke="#A9D06A" stroke-width="12" fill="none"/>` + stigmaHead53(gx, gy, 1, o.grainsOn);
  return s; }
// the sticky three-lobed stigma head (glistening drops); n grains stuck on it
function stigmaHead53(x, y, k = 1, n = 0) { let s = `<g transform="translate(${fx53(x)} ${fx53(y)}) scale(${k})">` + [-1, 0, 1].map((j) => `<circle cx="${j * 15}" cy="${-Math.abs(j) * -4}" r="17" fill="url(#e53Stig)" stroke="#4E7A1C" stroke-width="4"/>`).join("")
  + `<circle cx="-14" cy="-6" r="4" fill="#fff" opacity=".9"/><circle cx="9" cy="-9" r="3.2" fill="#fff" opacity=".9"/><circle cx="18" cy="2" r="2.6" fill="#fff" opacity=".8"/>`;
  for (let i = 0; i < n; i++) s += `<g transform="translate(${-18 + i * 13} ${-10 + 6 * (i % 2)})">${grain53(6)}</g>`;
  return s + "</g>"; }

/* ================================================================ the lily cut in half (on a white tile) ================================================================ */
// the AB 1.5A dissection, drawn upright; origin = the base of the flower (the top of the stalk). Units: about 900 tall (y -720 .. 200)
const CL53 = { stig: [0, -585], styleTop: -560, styleBot: -205, ovC: [0, -120], ovR: [62, 95],
  stamens: [[-32, -190, -190, -470, -24], [-18, -195, -95, -540, -10], [18, -195, 100, -530, 12], [32, -190, 200, -460, 26]] };   // [foot x, foot y, anther x, anther y, tilt]
const stamenPath53 = ([fx, fy, ax, ay]) => `M${fx} ${fy} Q${fx53(fx + (ax - fx) * .15)} ${fx53((fy + ay) / 2)} ${ax} ${ay + 22}`;
// each part's outline in the cut lily's units (for the red traces)
function cutPartD53(part, i = 1) { const S = CL53.stamens[i], [ax, ay] = [S[2], S[3]];
  if (part === "anther") return ell53(ax, ay, 22, 46, S[4]);
  if (part === "filament") return stamenPath53(S);
  if (part === "stamen") return stamenPath53(S) + " " + ell53(ax, ay, 22, 46, S[4]);
  if (part === "stigma") return ell53(CL53.stig[0], CL53.stig[1], 46, 28);
  if (part === "style") return `M-9 ${CL53.styleTop} V${CL53.styleBot} M9 ${CL53.styleTop} V${CL53.styleBot}`;
  if (part === "ovary") return ell53(CL53.ovC[0], CL53.ovC[1], CL53.ovR[0], CL53.ovR[1]);
  if (part === "ovules") return ell53(0, -120, 30, 66);
  if (part === "pistil") return smooth53([[0, -618], [40, -600], [44, -570], [14, -548], [12, -220], [58, -190], [64, -110], [44, -40], [0, -24], [-44, -40], [-64, -110], [-58, -190], [-12, -220], [-14, -548], [-44, -570], [-40, -600]], true);
  return ""; }
function cutLily53(t, o = {}) { const lit = o.lit || "", GRP = { stamen: ["stamen", "anther", "filament"], pistil: ["pistil", "stigma", "style", "ovary", "ovules"], petal: [], stamenX: [] }, dim = (g) => lit && !GRP[g].includes(lit) ? .45 : 1, sw = 1.5 * Math.sin(t * 1.4);
  let s = `<path d="M-20 0 Q-16 120 -24 230 H24 Q16 120 20 0Z" fill="#6DB04A" stroke="#2F6B1C" stroke-width="5"/>`;
  // the petals in section: two curving out to each side (cut faces paler), a back petal's outline behind
  const pet = (sd) => `<path d="M${sd * 40} -150 Q${sd * 150} -260 ${sd * 260} -470 Q${sd * 330} -600 ${sd * 420} -640 Q${sd * 340} -560 ${sd * 300} -440 Q${sd * 200} -250 ${sd * 66} -100Z" fill="url(#e53Petal)" stroke="#C25A86" stroke-width="5" stroke-linejoin="round"/><path d="M${sd * 70} -170 Q${sd * 180} -320 ${sd * 300} -520" stroke="#E98DB4" stroke-width="5" fill="none" opacity=".7"/>`;
  s += OP(.5 * dim("petal"), `<path d="M-60 -160 Q-110 -460 -40 -690 Q0 -720 40 -690 Q110 -460 60 -160Z" fill="#FBE3EC" stroke="#C25A86" stroke-width="4"/>`) + OP(dim("petal"), pet(-1) + pet(1));
  // the receptacle
  s += `<path d="M-70 -40 Q0 -10 70 -40 Q60 10 0 14 Q-60 10 -70 -40Z" fill="#8CC85E" stroke="#2F6B1C" stroke-width="5"/>`;
  // the stamens: filaments (pale) and the anthers (yellow, pollen grains on them)
  CL53.stamens.forEach((S, i) => { const [, , ax, ay, tl] = S, g = o.glow && (lit === "stamen" || lit === "anther" || lit === "filament") && i === (o.si === undefined ? 1 : o.si);
    s += OP(dim(i === (o.si === undefined ? 1 : o.si) ? "stamen" : "stamenX"), (g ? `<ellipse cx="${ax}" cy="${ay}" rx="80" ry="100" fill="url(#e53Glow)"/>` : "")
      + `<path d="${stamenPath53(S)}" stroke="#7FA24A" stroke-width="15" fill="none" stroke-linecap="round"/><path d="${stamenPath53(S)}" stroke="#E4F2B0" stroke-width="9" fill="none" stroke-linecap="round"/>`
      + `<g transform="rotate(${tl + sw} ${ax} ${ay})"><ellipse cx="${ax}" cy="${ay}" rx="22" ry="46" fill="url(#e53Anth)" stroke="#8A5A08" stroke-width="5"/><path d="M${ax} ${ay - 38} V${ay + 38}" stroke="#B8800E" stroke-width="3"/>`
      + [0, 1, 2, 3, 4].map((j) => `<circle cx="${fx53(ax + (j % 2 ? 12 : -10))}" cy="${fx53(ay - 30 + j * 15)}" r="5.5" fill="#FFE04A" stroke="#B7860A" stroke-width="1.5"/>`).join("") + `</g>`); });
  // the pistil: the ovary cut open (ovules inside), the style, the sticky stigma
  const pg = o.glow && ["pistil", "stigma", "style", "ovary", "ovules"].includes(lit);
  s += OP(dim("pistil"), (pg ? `<ellipse cx="0" cy="-320" rx="120" ry="330" fill="url(#e53Glow)"/>` : "")
    + `<path d="M-12 ${CL53.styleBot - 15} V${CL53.styleTop} H12 V${CL53.styleBot - 15}Z" fill="#B8DC7A" stroke="#4E7A1C" stroke-width="5"/><path d="M0 ${CL53.styleTop + 10} V${CL53.styleBot - 20}" stroke="#E3F4B8" stroke-width="4" opacity=".8"/>`
    + `<path d="${ell53(0, -120, 62, 95)}" fill="#9ED06A" stroke="#4E7A1C" stroke-width="6"/><path d="${ell53(0, -120, 40, 74)}" fill="#EAF7D2" stroke="#7FA24A" stroke-width="3"/><path d="M0 -190 V-50" stroke="#9ED06A" stroke-width="6"/>`
    + [...Array(6)].map((_, j) => [-1, 1].map((sd) => `<ellipse cx="${sd * 16}" cy="${-170 + j * 22}" rx="11" ry="9" fill="#FFFBEA" stroke="#B7A86A" stroke-width="2.5"/>`).join("")).join("")
    + stigmaHead53(0, CL53.stig[1], 2.0, o.stigGrains || 0));
  return s; }
// the white tile with grout lines, the tweezers and a magnifying glass (origin = the tile's centre; 1100 x 1000)
function tile53(t, o = {}) { const W = o.w || 1100, H = o.h || 1000;
  return `<g filter="url(#drop)"><rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" rx="14" fill="#FAFBFC"/></g><rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" rx="14" fill="none" stroke="#D5DCE4" stroke-width="6"/>`
    + `<path d="M${-W / 2 + 20} ${-H / 2 + 20} L${-W / 2 + 120} ${-H / 2 + 80}" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8"/>`; }
const tweezers53 = () => `<g><path d="M0 0 L260 -18 L262 -4 L10 6Z" fill="#C9D2DC" stroke="#6E7A88" stroke-width="4"/><path d="M0 0 L260 22 L262 8 L10 -6Z" fill="#B7C2CE" stroke="#6E7A88" stroke-width="4"/><circle cx="4" cy="0" r="9" fill="#8E9AA8"/></g>`;
const magnifier53 = () => `<g><rect x="70" y="-14" width="200" height="28" rx="12" fill="#3A3550" transform="rotate(30)"/><circle r="80" fill="#DDF2FF" opacity=".55" stroke="#2B2147" stroke-width="14"/><path d="M-40 -34 Q-20 -54 6 -56" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/></g>`;

/* ================================================================ one stamen big ================================================================ */
// origin = the filament's foot; the anther at (0, -680); o.grains (pollen grains on the anther), o.lit ("anther" / "filament")
const ST53 = { anther: [40, -690], foot: [0, 0] };
const stFilD53 = () => `M0 0 Q-40 -360 ${ST53.anther[0]} ${ST53.anther[1] + 110}`;
const stAntD53 = () => ell53(ST53.anther[0], ST53.anther[1], 62, 130, 8);
function stamen53(t, o = {}) { const sw = 2 * Math.sin(t * 1.3), [ax, ay] = ST53.anther; let s = "";
  if (o.lit === "anther") s += `<ellipse cx="${ax}" cy="${ay}" rx="190" ry="240" fill="url(#e53Glow)"/>`;
  s += `<g transform="rotate(${fx53(sw * .4)})"><path d="${stFilD53()}" stroke="#7FA24A" stroke-width="40" fill="none" stroke-linecap="round"/><path d="${stFilD53()}" stroke="#E4F2B0" stroke-width="28" fill="none" stroke-linecap="round"/><path d="M-6 -40 Q-36 -360 30 -600" stroke="#fff" stroke-width="6" fill="none" opacity=".6"/>`
    + `<g transform="rotate(8 ${ax} ${ay})"><ellipse cx="${ax}" cy="${ay}" rx="62" ry="130" fill="url(#e53Anth)" stroke="#8A5A08" stroke-width="8"/><path d="M${ax} ${ay - 112} V${ay + 112}" stroke="#B8800E" stroke-width="6"/><ellipse cx="${ax - 26}" cy="${ay - 50}" rx="12" ry="40" fill="#FFF3A0" opacity=".7"/></g>`;
  if (o.grains) for (let i = 0; i < o.grains; i++) { const a = hash(i, 3) * Math.PI * 2, r = .35 + .65 * Math.sqrt(hash(i, 5)), gx = ax + Math.cos(a) * 52 * r, gy = ay + Math.sin(a) * 118 * r; s += `<g transform="translate(${fx53(gx)} ${fx53(gy)})">${grain53(10 + 4 * hash(i, 8), { seed: i })}</g>`; }
  return s + "</g>"; }

/* ================================================================ the honeybee ================================================================ */
// side view, FACES: right; origin = the thorax's centre; body length about 420 (abdomen tip x -260, head x +170). o.fly (wings a blur of
// beats), o.dust (pollen grains caught in its hairs), o.legs ("land": legs hanging down to land; default tucked under)
function bee53(t, o = {}) { const beat = o.fly ? Math.sin(t * 60) : 0, wo = o.fly ? .55 : .8; let s = "";
  const hairs = (cx, cy, rx, ry, n, col) => { let h = ""; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a); h += `<path d="M${fx53(x)} ${fx53(y)} l${fx53(Math.cos(a) * 12)} ${fx53(Math.sin(a) * 12)}" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`; } return h; };
  // the far legs (paler), then the far wings
  const leg = (x, y, k, far) => { const c = far ? "#7A6A5A" : "#2E2420", land = o.legs === "land"; const kx = x + (land ? 20 * k : 30 * k), ky = y + (land ? 70 : 50), fx = kx + (land ? 10 : 50) * k, fy = ky + (land ? 80 : 40);
    return `<path d="M${x} ${y} L${fx53(kx)} ${fx53(ky)} L${fx53(fx)} ${fx53(fy)}" stroke="${c}" stroke-width="${far ? 9 : 11}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${fx53(fx)} ${fx53(fy)} l${fx53(16 * k)} 6" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`; };
  s += leg(70, 40, 1, 1) + leg(10, 50, -.4, 1) + leg(-50, 45, -1, 1);
  // the wings: two pairs (forewing large, hindwing smaller), see-through with veins
  const wing = (cx, cy, rx, ry, rot, op) => `<g transform="rotate(${fx53(rot)} ${cx} ${cy})"><ellipse cx="${fx53(cx - rx * .8)}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#CFE6F5" opacity="${op}" stroke="#4E7A9A" stroke-width="4"/><path d="M${cx} ${cy} L${fx53(cx - rx * 1.6)} ${fx53(cy - ry * .2)} M${cx} ${cy} L${fx53(cx - rx * 1.3)} ${fx53(cy + ry * .5)}" stroke="#9FBCD0" stroke-width="2.5"/></g>`;
  // the abdomen: striped amber and dark brown, hairy, the sting tip
  s += `<g transform="rotate(10 -60 10)">${hairs(-150, 20, 115, 78, 30, "#B07A2A")}<ellipse cx="-150" cy="20" rx="115" ry="78" fill="url(#e53Abd)" stroke="#5A3A10" stroke-width="5"/>`
    + [-90, -140, -190].map((x, i) => `<path d="M${x} ${-50 + i * 4} Q${x - 22} 20 ${x} ${88 - i * 6}" stroke="#3A2610" stroke-width="22" fill="none" stroke-linecap="round"/>`).join("")
    + `<path d="M-262 22 L-290 30 L-262 36Z" fill="#3A2610"/></g>`;
  // the thorax: fuzzy golden brown
  s += hairs(0, 0, 70, 62, 34, "#C98A3A") + `<ellipse cx="0" cy="0" rx="70" ry="62" fill="url(#e53Fuzz)" stroke="#5A3A10" stroke-width="5"/>` + [...Array(14)].map((_, i) => `<path d="M${fx53(-45 + 90 * hash(i, 2))} ${fx53(-40 + 80 * hash(i, 4))} l${fx53(6 - 12 * hash(i, 6))} -10" stroke="#F4D08A" stroke-width="3" stroke-linecap="round"/>`).join("");
  // the two pairs of wings lie over the body (side view)
  s += wing(10, -60, 120, 42, -28 + 30 * beat, wo) + wing(-20, -55, 80, 30, -12 + 26 * beat, wo);
  // the head: a big compound eye, the antennae, the mouthparts
  s += `<ellipse cx="108" cy="8" rx="48" ry="52" fill="#3A2A18" stroke="#1E140A" stroke-width="5"/><ellipse cx="112" cy="-4" rx="24" ry="34" fill="#1E140A"/><ellipse cx="104" cy="-14" rx="8" ry="12" fill="#6A5A48" opacity=".8"/>`
    + `<path d="M126 -36 Q150 -96 186 -104 M120 -40 Q132 -100 160 -118" stroke="#1E140A" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M136 50 L146 82" stroke="#5A3A10" stroke-width="7" stroke-linecap="round"/>`;
  // the near legs, the yellow pollen load on the hind leg
  s += leg(70, 40, 1, 0) + leg(10, 50, -.4, 0) + leg(-50, 45, -1, 0);
  const hk = o.legs === "land" ? [-46, 180] : [-6, 132]; s += `<ellipse cx="${hk[0] - 18}" cy="${hk[1] - 34}" rx="24" ry="17" fill="#FFC21A" stroke="#B7860A" stroke-width="3"/>`;
  if (o.dust) for (let i = 0; i < o.dust; i++) { const a = hash(i, 13) * Math.PI * 2, r = .7 + .35 * hash(i, 17), onA = i % 2, cx = onA ? -150 : 0, cy = onA ? 20 : 0, rx = onA ? 120 : 74, ry = onA ? 82 : 66;
    s += `<g transform="translate(${fx53(cx + Math.cos(a) * rx * r)} ${fx53(cy + Math.sin(a) * ry * r)})">${grain53(o.dustR || 7)}</g>`; }
  return s; }

/* ================================================================ the orchid and the sunbird ================================================================ */
// an orchid flower, front view (origin = its centre, about 300 across): sepals and petals in pinks and purples, a frilled golden lip
function orchidFlower53(t, k = 1, ph = 0) { const sw = 2 * Math.sin(t * 1.2 + ph); const pet = (a, L, w, fill) => { const r = a * Math.PI / 180, ux = Math.cos(r), uy = Math.sin(r), px = -uy, py = ux, P_ = (u, v) => [ux * u + px * v, uy * u + py * v];
  return `<path d="${smooth53([P_(0, 0), P_(L * .4, w), P_(L, w * .3), P_(L * 1.04, 0), P_(L, -w * .3), P_(L * .4, -w)], true)}" fill="${fill}" stroke="#7A2A86" stroke-width="5"/>`; };
  return `<g transform="scale(${k}) rotate(${fx53(sw)})">` + pet(-90, 150, 46, "url(#e53Orch)") + pet(150, 140, 42, "url(#e53Orch)") + pet(30, 140, 42, "url(#e53Orch)") + pet(-20, 140, 66, "#F2A4DC") + pet(200, 140, 66, "#F2A4DC")
    + `<path d="M-50 20 Q-70 110 0 130 Q70 110 50 20 Q0 40 -50 20Z" fill="url(#e53Lip)" stroke="#8A2A6A" stroke-width="5"/><path d="M-34 60 Q0 80 34 60 M-26 90 Q0 108 26 90" stroke="#C0307A" stroke-width="4" fill="none"/><ellipse cx="0" cy="8" rx="20" ry="26" fill="#FFF3C8" stroke="#8A2A6A" stroke-width="4"/></g>`; }
function orchid53(t, o = {}) { let s = `<path d="M-40 520 Q-60 200 60 -40 Q160 -220 360 -260" stroke="#4E8A35" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-40 520 Q-180 430 -300 470 Q-150 520 -40 540Z M-40 520 Q100 400 240 430 Q110 500 -40 540Z" fill="url(#e53Leaf)" stroke="#2F6B1C" stroke-width="5"/>`;
  const F = [[60, 20, 1.15, 0], [230, -170, 1.0, 1.3], [-120, 260, .95, 2.1], [380, -270, .6, .7]];
  for (const [x, y, k, ph] of F) s += `<path d="M${x} ${y} l-20 30" stroke="#4E8A35" stroke-width="8"/>` + TF(x, y, 1, orchidFlower53(t, k, ph));
  if (o.scent) for (let i = 0; i < 3; i++) { const u = ((t * .5 + i / 3) % 1); s += `<path d="M${fx53(140 + i * 50)} ${fx53(-20 - u * 160)} q20 -20 0 -40 t0 -40" stroke="#C04AA8" stroke-width="6" fill="none" stroke-linecap="round" opacity="${fx53(Math.sin(Math.PI * u) * .9)}"/>`; }
  if (o.nectar) s += `<circle cx="60" cy="40" r="${fx53(14 + 3 * Math.sin(t * 4))}" fill="#FFE88A" opacity=".95" stroke="#E0A800" stroke-width="3"/><circle cx="55" cy="34" r="4" fill="#fff"/>`;
  return s; }
// an olive-backed sunbird hovering (FACES: left, its long curved beak at the origin side): origin = its body centre
function sunbird53(t, o = {}) { const beat = Math.sin(t * 28);
  return `<g transform="translate(0 ${fx53(6 * Math.sin(t * 3))})"><path d="M30 -20 Q90 ${fx53(-90 - 40 * beat)} 150 ${fx53(-70 - 50 * beat)} Q110 -20 40 0Z" fill="#7A8A3A" stroke="#3E4A1A" stroke-width="4"/>`
    + `<path d="M60 10 L130 40 L120 20 L140 22Z" fill="#5E6A2A" stroke="#3E4A1A" stroke-width="3"/><ellipse cx="20" cy="5" rx="62" ry="36" fill="#F2D230" stroke="#3E4A1A" stroke-width="4"/><path d="M-20 -24 Q30 -40 76 -10 Q40 -20 -10 -8Z" fill="#7A8A3A"/>`
    + `<circle cx="-40" cy="-12" r="30" fill="#7A8A3A" stroke="#3E4A1A" stroke-width="4"/><path d="M-60 2 Q-50 22 -20 22" fill="#3A5AC0" opacity=".9"/><circle cx="-50" cy="-18" r="6" fill="#1E140A"/><circle cx="-52" cy="-20" r="2" fill="#fff"/>`
    + `<path d="M-66 -10 Q-120 0 -150 40" stroke="#2E2420" stroke-width="8" fill="none" stroke-linecap="round"/></g>`; }

/* ================================================================ flowering grass ================================================================ */
// one grass stem with a flower spike (origin = its foot; the spike about y -700 .. -420): dull green spikelets, the anthers hanging out on
// long thin stalks, white feathery stigmas; GR53 points for the traces
const GR53 = { anth: [[60, -560], [-50, -500], [70, -440]], stig: [[-44, -620], [48, -660]] };
function grass53(t, o = {}) { const br = o.br === undefined ? .6 : o.br, sw = 10 * br * Math.sin(t * 1.4 + (o.ph || 0)); let s = `<path d="M0 0 Q${fx53(10 + sw * .3)} -350 ${fx53(sw)} -700" stroke="#7E9A4A" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M0 -80 Q-90 -260 -160 -300 Q-70 -230 4 -120Z M0 -160 Q80 -330 150 -370 Q70 -290 4 -200Z" fill="#8DBB5A" stroke="#4E7A2A" stroke-width="4"/>`;
  for (let j = 0; j < 7; j++) { const y = -700 + j * 44, x = sw * (1 - j / 10), sd = j % 2 ? 1 : -1;
    s += `<ellipse cx="${fx53(x + sd * 18)}" cy="${y}" rx="15" ry="26" fill="#A7B27A" stroke="#5E6A3A" stroke-width="3" transform="rotate(${sd * 25} ${fx53(x + sd * 18)} ${y})"/>`; }
  // the feathery stigmas (white plumes) and the dangling anthers
  for (const [gx, gy] of GR53.stig) { const sd = gx < 0 ? -1 : 1, x0 = gx * .3 + sw * .8, y0 = gy + 40, x1 = gx + sw * .8 + sd * 20, y1 = gy - 40;
    s += `<path d="M${fx53(x0)} ${y0} L${fx53(x1)} ${y1}" stroke="#E8E4D4" stroke-width="5" stroke-linecap="round"/>`;
    for (let k = 1; k < 9; k++) { const u = k / 9, px = lerp(x0, x1, u), py = lerp(y0, y1, u), L = 14 + 10 * Math.sin(Math.PI * u), wv = 2 * Math.sin(t * 3 + k);
      s += `<path d="M${fx53(px)} ${fx53(py)} q${fx53(-8 + wv)} ${fx53(-L * .4)} ${fx53(-L)} ${fx53(-L * .5)} M${fx53(px)} ${fx53(py)} q${fx53(8 + wv)} ${fx53(-L * .4)} ${fx53(L)} ${fx53(-L * .5)}" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"/>`; } }
  for (const [ax, ay] of GR53.anth) { const x = ax + sw * .8 + 6 * Math.sin(t * 2.6 + ax), top = ay - 60; s += `<path d="M${fx53(ax * .3 + sw * .8)} ${top} Q${fx53(x)} ${ay - 30} ${fx53(x)} ${ay}" stroke="#D9D2A8" stroke-width="3" fill="none"/><ellipse cx="${fx53(x)}" cy="${ay + 18}" rx="9" ry="22" fill="#E6C84A" stroke="#8A6A10" stroke-width="3"/>`; }
  if (o.drift) for (let i = 0; i < 14; i++) { const u = (t * .25 + hash(i, 4)) % 1; s += `<circle cx="${fx53(-200 + 600 * u + 40 * Math.sin(i + t))}" cy="${fx53(-760 + 380 * hash(i, 9) + 30 * Math.sin(t * 1.3 + i))}" r="${fx53(4 + 2 * hash(i, 2))}" fill="#F4E06A" opacity="${fx53(.85 * Math.sin(Math.PI * u))}"/>`; }
  return s; }
// a little patch of school-field grass blades (origin = the ground line's centre, width w)
const turf53 = (t, w = 1920, n = 80, h = 90, col = "#6BB348") => [...Array(n)].map((_, i) => { const x = -w / 2 + (i + hash(i, 3)) * w / n, hh = h * (.6 + .5 * hash(i, 5)), b = 6 * Math.sin(t * 1.5 + i);
  return `<path d="M${fx53(x - 7)} 0 Q${fx53(x + b * .3)} ${fx53(-hh * .5)} ${fx53(x + b)} ${fx53(-hh)} Q${fx53(x + 4)} ${fx53(-hh * .5)} ${fx53(x + 7)} 0Z" fill="${col}"/>`; }).join("");

/* ================================================================ the card pictures ================================================================ */
// a butterfly (wings open, FACES: up), origin = its body
function butterfly53(t, k = 1) { const f = .75 + .25 * Math.cos(t * 8); return `<g transform="scale(${k})"><g transform="scale(${fx53(f)} 1)"><path d="M0 -10 Q-90 -110 -120 -40 Q-110 10 0 5Z M0 -10 Q90 -110 120 -40 Q110 10 0 5Z" fill="#FF8A3A" stroke="#3A2010" stroke-width="5"/>`
  + `<path d="M0 5 Q-80 20 -80 70 Q-30 80 0 15Z M0 5 Q80 20 80 70 Q30 80 0 15Z" fill="#FFB04A" stroke="#3A2010" stroke-width="5"/><circle cx="-80" cy="-50" r="12" fill="#fff"/><circle cx="80" cy="-50" r="12" fill="#fff"/></g>`
  + `<ellipse cx="0" cy="10" rx="9" ry="46" fill="#3A2010"/><path d="M-4 -34 Q-20 -70 -30 -76 M4 -34 Q20 -70 30 -76" stroke="#3A2010" stroke-width="4" fill="none"/></g>`; }
function cardPic53(t, n) { let s = `<rect x="-230" y="-200" width="460" height="360" fill="#D8F0FF"/><rect x="-230" y="60" width="460" height="100" fill="#9FD27A"/>`;
  if (n === 1) s += TF(-60, 120, .42, lily53(t, { stem: false, dust: 1 })) + TF(90, -40, .42, bee53(t, { fly: 1 }), -10);
  if (n === 2) { s += [-120, -40, 40].map((y, i) => `<path d="M-200 ${y} Q-60 ${y - 40} 40 ${y} T200 ${y - 10}" stroke="#5AA0D8" stroke-width="14" fill="none" stroke-linecap="round" opacity=".85"/>`).join("") + TF(120, 160, .2, maize53(t, { breeze: 1 }))
    + [...Array(10)].map((_, i) => `<circle cx="${fx53(-180 + i * 34 + 10 * Math.sin(t * 2 + i))}" cy="${fx53(-60 + 30 * Math.sin(i * 1.7))}" r="7" fill="#FFE04A" stroke="#B7860A" stroke-width="2"/>`).join(""); }
  if (n === 3) s += TF(-80, 120, .34, lily53(t, { stem: false })) + TF(90, -60, .8, butterfly53(t), 15);
  return s; }

/* ================================================================ the garden bed, the dish, the sign ================================================================ */
// a raised wooden bed, front view (origin = the top front edge's centre; w wide, 170 tall); the soil heaped on top
function bed53(w = 1000, o = {}) { const h = o.h || 170;
  return `<path d="M${-w / 2 + 10} -10 Q0 -34 ${w / 2 - 10} -10 L${w / 2} 0 H${-w / 2}Z" fill="url(#e53Soil)"/>` + [...Array(18)].map((_, i) => `<circle cx="${fx53(-w / 2 + 30 + i * (w - 60) / 17)}" cy="${fx53(-12 - 6 * hash(i, 3))}" r="${fx53(5 + 4 * hash(i, 4))}" fill="#4A2E18" opacity=".6"/>`).join("")
    + `<rect x="${-w / 2}" y="0" width="${w}" height="${h}" fill="url(#e53Wood)" stroke="#5A3A1E" stroke-width="6"/>` + [1, 2].map((i) => `<path d="M${-w / 2} ${i * h / 3} H${w / 2}" stroke="#6E4A28" stroke-width="5"/>`).join("")
    + `<rect x="${-w / 2 - 14}" y="-6" width="36" height="${h + 6}" fill="#9A6838" stroke="#5A3A1E" stroke-width="5"/><rect x="${w / 2 - 22}" y="-6" width="36" height="${h + 6}" fill="#9A6838" stroke="#5A3A1E" stroke-width="5"/>`; }
// the little dish of sugar water (origin = its rim's centre, about 120 wide)
const dish53 = (t = 0) => `<path d="M-60 0 Q-50 34 0 36 Q50 34 60 0Z" fill="#FFFFFF" stroke="#2B6FB0" stroke-width="6"/><path d="M-60 0 Q0 -8 60 0" stroke="#2B6FB0" stroke-width="6" fill="none"/><ellipse cx="0" cy="2" rx="50" ry="7" fill="#BFE8FF" opacity=".9"/><path d="M-40 14 H40" stroke="#7FB8E6" stroke-width="5"/><ellipse cx="${fx53(-14 + 4 * Math.sin(t * 2))}" cy="1" rx="10" ry="2.5" fill="#fff" opacity=".9"/>`;
// held in Momo's plain POINTING painting: the dish hangs level under her curled paw (sprite px 478, 292 of spr/momo_pointing.png)
const DISHPAW53 = [474, 296];
const heldDish53 = (o = {}) => (name, t) => { if (!/^momo_pointing/.test(name)) return ""; const [px, py] = DISHPAW53;
  return `<g transform="translate(${px} ${py + 34}) rotate(${fx53(-(o.lean || 0))}) scale(.95)">${dish53(t)}</g><path d="M${px - 18} ${py + 8} q18 20 36 0" fill="#FBE6D2" stroke="#2B2147" stroke-width="4"/>`; };
// the hand-written BEES WELCOME! sign on a stake (origin = the stake's foot in the soil)
const sign53 = (t) => `<path d="M0 0 V-260" stroke="#8A5A30" stroke-width="16" stroke-linecap="round"/><g transform="translate(0 -330) rotate(${fx53(-4 + .8 * Math.sin(t * 1.2))})"><rect x="-160" y="-70" width="320" height="140" rx="14" fill="#FFF6D8" stroke="#8A5A30" stroke-width="8"/>`
  + `<text x="0" y="-12" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="50" fill="#E0661A" transform="rotate(-3)">BEES</text><text x="0" y="48" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="46" fill="#2B6FB0" transform="rotate(2)">WELCOME!</text>`
  + `<circle cx="132" cy="-48" r="12" fill="#F4B33A" stroke="#3A2610" stroke-width="3"/><path d="M126 -54 V-42 M136 -54 V-42" stroke="#3A2610" stroke-width="3"/></g>`;

/* ================================================================ Basil's MY NOTES easel ================================================================ */
const NTS53 = 46, NX53 = -650;
function easelB53(t, o = {}) { const lit = o.lit || [0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK53, z = NTS53) => `<text x="${n2(x)}" y="${y}" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  if (lit[0] > .02) s += `<rect x="-728" y="-800" width="1180" height="110" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[0])}"/>`;
  s += `<circle cx="-694" cy="-746" r="28" fill="#4FA23A"/>` + T(-694, -733, "1", 38, "#fff") + row(NX53, -730, "The stamen is the male part of a flower.") + `<path d="M-720 -672 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  if (lit[1] > .02) s += `<rect x="-728" y="-656" width="1180" height="150" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[1])}"/>`;
  const pre = "Pollination is when pollen grains", wrong = "move from the stigma to the anther.", ww = tw(wrong, NTS53, 700, FAM22);
  s += `<circle cx="-694" cy="-604" r="28" fill="#4FA23A"/>` + T(-694, -591, "2", 38, "#fff") + row(NX53, -588, pre) + row(NX53, -526, wrong, st > .5 ? "#8E86A8" : INK53);
  if (st > .02) s += `<path d="M${NX53 - 6} -542 H${n2(NX53 - 6 + (ww + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const z = NTS53 - 4, f1 = "Pollination is when pollen grains are", f2 = "transferred from the anther to the stigma.", w1 = tw(f1, z, 700, FAM22), w2 = tw(f2, z, 700, FAM22), cid = e22id("nfx53"), u1 = clamp(fx * 1.9), u2 = clamp(fx * 1.9 - .9);
    s += `<clipPath id="${cid}a"><rect x="${NX53 - 40}" y="-500" width="${n2(u1 * (w1 + 60))}" height="70"/></clipPath><clipPath id="${cid}b"><rect x="${NX53 - 40}" y="-436" width="${n2(u2 * (w2 + 60))}" height="70"/></clipPath>`
      + `<g clip-path="url(#${cid}a)"><text x="${NX53}" y="-452" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="#1F8A4C">${esc(f1)}</text><path d="M${NX53 - 30} -494 l14 -16 l14 16" stroke="#1F8A4C" stroke-width="6" fill="none" stroke-linecap="round"/></g>`
      + `<g clip-path="url(#${cid}b)"><text x="${NX53}" y="-390" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="#1F8A4C">${esc(f2)}</text></g>`; }
  s += `<path d="M-720 -360 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  // the doodles: line 1 a small stamen; line 2 a small bee between two flowers: the arrow from the stigma to the anther (the mistake) cross-fades
  // to the arrow from the anther to the stigma (the fix)
  s += `<g transform="translate(580 -720) scale(.17)">${stamen53(t)}</g>`;
  const sw = clamp((fx - .3) / .5), arr = (rev, col) => `<path d="M${rev ? 420 : 640} -430 Q530 ${rev ? -520 : -520} ${rev ? 640 : 420} -430" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${rev ? 640 : 420} -430 l${rev ? -20 : 20} -4 m${rev ? 20 : -20} 4 l${rev ? -6 : 6} -20" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  s += `<g transform="translate(420 -390) scale(.18)">${lily53(t, { stem: false })}</g><g transform="translate(640 -390) scale(.18)">${lily53(t, { stem: false })}</g>`
    + `<text x="420" y="-322" text-anchor="middle" font-family="${FAM22}" font-weight="700" font-size="22" fill="${INK53}">anther</text><text x="640" y="-322" text-anchor="middle" font-family="${FAM22}" font-weight="700" font-size="22" fill="${INK53}">stigma</text>`
    + OP(1 - sw, arr(0, "#8E86A8")) + OP(sw, arr(1, "#1F8A4C")) + `<g transform="translate(530 -505) scale(.13)">${bee53(t, { fly: 1 })}</g>`;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK53}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="740" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="100" rx="18" fill="#DCEBFF"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -858, "MY NOTES", 58, "#5B3FD6", { a: "start", ls: 5 }) + s; }
