// p6e04art.js: P6 EP4 Explained "Starch and the Iodine Test: Blue-Black, Light | Can a Leaf Prove It Made Food? | P6 EP4" (10 Dec 2026):
// the code art of the episode (no new paintings). It replaces P6 EP3's p6e03art.js in this folder (loaded in its place, after p5e20art.js);
// it reuses P5 EP6's classroom (BG.class56: the wall, the big sunny window, the windowsill, the low cabinet, the tall cupboard; cupboard56;
// table56), P4 EP2's ride ground (rideLeaf02), P5 EP15's water drop (wdrop515), P5 EP18's arrows (arrow518) and P5 EP19's word tags (tag519).
// Every top-level name ends in 604 (EP5 and EP19's lesson: a new name can clash with an older art file).
//   SILL604 / POT604 / PIPS604   the windowsill's top (world y), where the potted plant stands on it and where Pip stands beside it
//   plant604          the potted plant on the windowsill (origin the pot's base): a terracotta pot, a green stem, broad oval leaves; ONE low leaf
//                     held out to the left (LEAFT604, the leaf of the test): o.band 0..1 (Pip's black paper strip over its middle, a little
//                     silver clip on top), o.flip (the pot turned: the test leaf faces right, into the sun), o.sun 0..1 (the leaves sunlit),
//                     o.leafL (its length), o.dim (in the dark cupboard)
//   leaf604           one big leaf (origin its middle, pointing right; o.L its length): o.band 0..1 (the black paper strip over its middle
//                     third, folded over both edges), o.clip (the silver clip), o.glow (sunlit), o.rays 0..1 (light rays from the top left),
//                     o.pale 0..1 (the test leaf, its green taken out: pale cream), o.iod {a 0..1, ends, mid} (iodine solution: the ends and
//                     the middle band each brown or blue-black), o.trace "ends" | "mid" (the red trace round that part)
//   lamp604           a desk lamp (origin its base's middle), its head pointing down to the right (o.ang), o.beam 0..1 (a soft light cone, o.reach)
//   dayClock604       the TWO DAYS counter: a clock whose hand runs round (o.u 0..1) over a DAY 1 / DAY 2 pill
//   sugar604 / starch604   a golden SUGAR chip (a rounded hexagon with the word) and a cream STARCH grain (rings, o.word)
//   tuber604          a potato ("potato": a stem) or a sweet potato ("sweet": a root), cut open (origin its middle): TUBERD604(kind) its outline
//   stall604          the wet-market stall: tiled wall, a steel counter, baskets and a heap of sweet potatoes, a hanging lamp (no signs, no logos)
//   bottle604 / dropper604 / tray604   the brown iodine solution dropper bottle (a plain label: IODINE SOLUTION), the glass dropper (o.drop),
//                     the white lab tray
//   slice604          a slice of sweet potato (origin its middle): o.stain 0..1 (a drop of iodine solution on it), o.bb 0..1 (brown -> blue-black)
//   rideHalf604       the ride's ground inside the half-covered leaf (screen units): P4 EP2's cells; LEFT of SPLIT604 the light streams in
//                     (o.sugar SUGAR chips forming, o.starch STARCH grains piling up), RIGHT of it the black paper above, dim and quiet, empty;
//                     a pale vein along the bottom the riders stand on
//   beakerPlant604    a beaker of water with the same water plant (origin its bottom middle): o.rate bubbles a second rising off the leaves,
//                     o.co (a CARBON DIOXIDE tag sinking into the lower water, below the bubbles), o.count {t0, rate} a bubble counter
//   easelB604         Basil's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 2 (the script's): "The bubbles from the
//                     water plant are carbon dioxide." (o.strike: red through "carbon dioxide."; o.fix: the green rewrite "The bubbles from the
//                     water plant are oxygen." under it, two rows; the line 2 doodle's tag turns from CARBON DIOXIDE to OXYGEN)
//   testLeaf604       the tested leaf on a white tile (o.u 0..1 the colours appear; o.trace "ends" | "mid")
//   cardPic604        the card pictures 1..3 (the test leaf with the part each card names in blue-black, the rest brown) and 0 the lock-in
//                     ring's (the half-covered leaf, a dropper and a "?")
// THE SCIENCE IN THE PICTURES (the script's science checks, P6 words): in light a leaf makes sugar; extra sugar is changed into starch and stored
// in leaves, stems (potato) and roots (sweet potato); iodine solution is brown and turns blue-black where there is starch (never black or
// purple); a plant kept in the dark has no starch to start with; the part of a leaf with no light makes no sugar and no starch and stays brown;
// the bubbles from a water plant are oxygen; a nearer lamp (more light) or more carbon dioxide in the water gives more bubbles (faster
// photosynthesis). Gases are words and tags, never dots; no particles, no molecules. The leaf's colour-removing step is not drawn (FLAG 1).
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e604Leaf", [[0, "#6BCB4E"], [1, "#2F8A2C"]]) + lg("e604Pale", [[0, "#F4F1D2"], [1, "#DCD6A6"]]) + lg("e604Pot", [[0, "#E2875A"], [1, "#B8572E"]], 1, 0)
  + lg("e604Paper", [[0, "#3A3550"], [1, "#16121F"]]) + lg("e604Glass", [[0, "#EAF6FF", .55], [1, "#BFE0F2", .35]], 1, 0) + lg("e604Water", [[0, "#CFEFFF", .85], [1, "#8FCBEA", .9]])
  + lg("e604Amber", [[0, "#B8621E"], [1, "#6A3208"]], 1, 0) + lg("e604Steel", [[0, "#E8EEF3"], [1, "#B9C4CE"]]) + lg("e604Tile", [[0, "#DDF3EE"], [1, "#BFE3DA"]])
  + rg("e604Glow", [[0, "#FFF6A8", .95], [.5, "#FFE97A", .45], [1, "#FFE36E", 0]]) + rg("e604Sun", [[0, "#FFF6B0", .9], [1, "#FFE36E", 0]])
  + rg("e604Beam", [[0, "#FFF4B0", .75], [1, "#FFF4B0", 0]], .5, 0, .9)
  + rg("e604SunBody", [[0, "#FFF8C8"], [.45, "#FFE04A"], [.8, "#FFB81E"], [1, "#F28A12"]]) + rg("e604Gran", [[0, "#FFF6B8", .9], [1, "#FFF6B8", 0]]) + rg("e604Spot", [[0, "#B85A08", .75], [1, "#D9780E", 0]]) + rg("e604Warm", [[0, "#FFE27A", .7], [1, "#FFB020", 0]]))(window.XDEFSE4C);
const INK604 = INK519, FAM604 = "Atkinson Hyperlegible";
/* fix pass (12 Dec, teacher: "the Sun with a glowing, textured surface"; as P6 EP2's sunGlow602): a real-looking Sun, never a face: a disc
   (radius .8 r) with a limb-darkened surface, drifting granules and two small sunspots, a corona, turning shimmering rays, a warm halo */
function sunTex604(x, y, r, t = 0, o = {}) { const b = 1 + .02 * Math.sin(t * 1.3), R = r * .8 * b, rot = t * 4, RD = Math.PI / 180;
  let s = `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r * 2.3 * b)}" fill="url(#e604Warm)" opacity="${n2(o.halo === undefined ? .55 : o.halo)}"/>`;
  for (let i = 0; i < 16; i++) { const a = (i * 22.5 + rot) * RD, L = R * ((i % 2 ? 1.34 : 1.55) + .06 * Math.sin(t * 2.2 + i * 1.7)), w = R * (i % 2 ? .09 : .13), c = Math.cos(a), sn = Math.sin(a), px = -sn * w, py = c * w;
    s += `<path d="M${n2(x + c * R * .96 + px)} ${n2(y + sn * R * .96 + py)} L${n2(x + c * L)} ${n2(y + sn * L)} L${n2(x + c * R * .96 - px)} ${n2(y + sn * R * .96 - py)}Z" fill="${i % 2 ? "#FFE680" : "#FFC83A"}" opacity="${n2(.75 + .2 * Math.sin(t * 3 + i))}"/>`; }
  s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(R * 1.1)}" fill="#FFE680" opacity="${n2(.45 + .1 * Math.sin(t * 2.4))}"/><circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(R)}" fill="url(#e604SunBody)"/>`;
  if (R > 18) { for (let i = 0; i < 26; i++) { const a = hash(i, 3) * 6.283 + t * .05 * (i % 2 ? 1 : -1), d = R * .86 * Math.sqrt(hash(i, 7)), gr = R * (.07 + .07 * hash(i, 11));
      s += `<circle cx="${n2(x + Math.cos(a) * d)}" cy="${n2(y + Math.sin(a) * d)}" r="${n2(gr)}" fill="url(#e604Gran)" opacity="${n2(.45 + .35 * Math.sin(t * 1.7 + i * 2.3))}"/>`; }
    for (const [a0, d0, k] of [[.9, .45, .1], [2.2, .6, .07]]) { const a = a0 + t * .03; s += `<ellipse cx="${n2(x + Math.cos(a) * R * d0)}" cy="${n2(y + Math.sin(a) * R * d0)}" rx="${n2(R * k)}" ry="${n2(R * k * .7)}" fill="url(#e604Spot)"/>`; } }
  return s + `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(R)}" fill="none" stroke="#FFF3B0" stroke-width="${n2(Math.max(2, R * .03))}" opacity=".7"/>`; }
let _i604 = 0; const id604 = (p) => p + "604_" + (++_i604);
const h604 = (i, s = 1) => hash(i, s + 604);
const BB604 = "#1E2350", BBD604 = "#0E1130", BROWN604 = "#B0601E", BROWNL604 = "#D08A3A";   // blue-black and the iodine brown

/* ================================================================ the big leaf ================================================================ */
const leafPath604 = (L) => { const W = L * .46, x = -L / 2; return `M${n2(x)} 0 C${n2(x + L * .18)} ${n2(-W * 1.05)} ${n2(x + L * .72)} ${n2(-W * 1.0)} ${n2(x + L)} 0 C${n2(x + L * .74)} ${n2(W * .88)} ${n2(x + L * .2)} ${n2(W * .95)} ${n2(x)} 0Z`; };
const BANDX604 = .17;   // the paper strip covers x in [-.17 L, .17 L] (the middle third)
// the red-trace paths (leaf units): the two uncovered ends, the covered middle
const traceEnds604 = (L) => { const W = L * .46, b = L * BANDX604, x = -L / 2; return `M${n2(-b)} ${n2(-W * .76)} C${n2(x + L * .2)} ${n2(-W * .82)} ${n2(x + L * .06)} ${n2(-W * .33)} ${n2(x)} 0 C${n2(x + L * .1)} ${n2(W * .41)} ${n2(x + L * .2)} ${n2(W * .71)} ${n2(-b)} ${n2(W * .67)}Z M${n2(b)} ${n2(-W * .76)} C${n2(-x - L * .15)} ${n2(-W * .74)} ${n2(-x - L * .05)} ${n2(-W * .33)} ${n2(-x)} 0 C${n2(-x - L * .1)} ${n2(W * .37)} ${n2(-x - L * .2)} ${n2(W * .64)} ${n2(b)} ${n2(W * .66)}Z`; };
const traceMid604 = (L) => { const W = L * .46, b = L * BANDX604; return `M${n2(-b)} ${n2(-W * .8)} H${n2(b)} V${n2(W * .73)} H${n2(-b)}Z`; };
function leaf604(t, o = {}) { const L = o.L || 900, W = L * .46, x0 = -L / 2, id = id604("lf"), band = clamp(o.band || 0), pale = clamp(o.pale || 0), glow = clamp(o.glow || 0), rays = clamp(o.rays || 0), b = L * BANDX604;
  let s = `<path d="M${n2(x0 - L * .16)} ${n2(L * .05)} L${n2(x0 + 6)} 0" stroke="${pale > .5 ? "#CFC79A" : "#2C6A1C"}" stroke-width="${n2(L * .03)}" stroke-linecap="round"/>`;
  s += `<path d="${leafPath604(L)}" fill="url(#e604Leaf)" stroke="#1F5A1A" stroke-width="${n2(L * .01 + 3)}"/>`;
  if (pale > .02) s += OP(pale, `<path d="${leafPath604(L)}" fill="url(#e604Pale)" stroke="#A89C64" stroke-width="${n2(L * .01 + 3)}"/>`);
  s += `<clipPath id="${id}"><path d="${leafPath604(L)}"/></clipPath><g clip-path="url(#${id})">`;
  // iodine solution: the two ends and the middle, each its own colour (o.iod.a fades it in)
  if (o.iod && o.iod.a > .02) { const I = o.iod, cE = I.ends === "bb" ? BB604 : BROWNL604, cM = I.mid === "bb" ? BB604 : BROWNL604;
    s += OP(I.a, `<rect x="${n2(x0)}" y="${n2(-W)}" width="${n2(L / 2 - b + 2)}" height="${n2(2 * W)}" fill="${cE}"/><rect x="${n2(b - 2)}" y="${n2(-W)}" width="${n2(L / 2 - b + 2)}" height="${n2(2 * W)}" fill="${cE}"/><rect x="${n2(-b)}" y="${n2(-W)}" width="${n2(2 * b)}" height="${n2(2 * W)}" fill="${cM}"/>`)
      + OP(I.a * .5, [...Array(10)].map((_, i) => `<circle cx="${n2(x0 + L * (.08 + .84 * h604(i, 7)))}" cy="${n2((h604(i, 8) - .5) * W)}" r="${n2(L * .02)}" fill="#fff" opacity=".18"/>`).join("")); }
  // the veins
  const vc = pale > .5 || (o.iod && o.iod.a > .5) ? "rgba(255,255,255,.35)" : "#A8E07E";
  s += `<path d="M${n2(x0)} 0 Q0 ${n2(-W * .05)} ${n2(-x0 - 10)} 0" stroke="${vc}" stroke-width="${n2(L * .012 + 2)}" fill="none"/>`;
  for (let i = 1; i <= 6; i++) { const x = x0 + L * i / 7.2; s += [-1, 1].map((sd) => `<path d="M${n2(x)} 0 Q${n2(x + L * .06)} ${n2(sd * W * .3)} ${n2(x + L * .12)} ${n2(sd * W * .62)}" stroke="${vc}" stroke-width="${n2(L * .006 + 1.5)}" fill="none" opacity=".85"/>`).join(""); }
  if (glow > .02) s += OP(glow * (.5 + .2 * Math.sin(t * 3)), `<ellipse cx="0" cy="0" rx="${n2(L * .45)}" ry="${n2(W * .6)}" fill="url(#e604Glow)"/>`);
  s += `</g>`;
  if (rays > .02) s += OP(rays, [...Array(5)].map((_, i) => { const u = ((t * .6 + i / 5) % 1), sx = x0 - L * .2 + i * L * .2, sy = -W * 2.4, ex = sx + L * .3, ey = -W * .2 + (i % 2) * W * .2;
    return `<path d="M${n2(sx)} ${n2(sy)} L${n2(ex)} ${n2(ey)}" stroke="#FFE36E" stroke-width="${n2(L * .022)}" stroke-linecap="round" opacity=".75"/><circle cx="${n2(lerp(sx, ex, u))}" cy="${n2(lerp(sy, ey, u))}" r="${n2(L * .016)}" fill="#FFF6B0"/>`; }).join(""));
  // Pip's black paper strip over the middle third, folded over both edges, and a small silver clip on the top fold
  if (band > .02) { const y0 = -W * .87, h = W * 1.66, dy = (1 - band) * -W * 1.6;
    s += OP(Math.min(1, band * 1.6), `<g transform="translate(0 ${n2(dy)})"><rect x="${n2(-b - L * .01)}" y="${n2(y0)}" width="${n2(2 * b + L * .02)}" height="${n2(h)}" rx="${n2(L * .015)}" fill="url(#e604Paper)" stroke="#0C0A12" stroke-width="${n2(L * .006 + 2)}"/>`
      + `<path d="M${n2(-b)} ${n2(-W * .77)} H${n2(b)} M${n2(-b)} ${n2(W * .69)} H${n2(b)}" stroke="#5A5470" stroke-width="${n2(L * .006 + 1)}" opacity=".7"/><path d="M${n2(-b + L * .03)} ${n2(y0 + h * .2)} L${n2(-b + L * .07)} ${n2(y0 + h * .8)}" stroke="#fff" stroke-width="${n2(L * .01)}" opacity=".12" stroke-linecap="round"/>`
      + (o.clip === false ? "" : `<g transform="translate(${n2(-L * .02)} ${n2(y0 + W * .05)})"><rect x="${n2(-L * .035)}" y="${n2(-W * .12)}" width="${n2(L * .07)}" height="${n2(W * .34)}" rx="${n2(L * .012)}" fill="#C9D2DC" stroke="${INK604}" stroke-width="${n2(L * .005 + 1.5)}"/><path d="M${n2(-L * .018)} ${n2(-W * .06)} V${n2(W * .16)}" stroke="#fff" stroke-width="${n2(L * .006)}" opacity=".7"/></g>`) + `</g>`); }
  if (o.trace) { const d = o.trace === "ends" ? traceEnds604(L) : traceMid604(L); s += LABT604(redTrace(d, clamp(o.traceU === undefined ? 1 : o.traceU), Math.max(6, L * .012))); }
  return s; }
const LABT604 = (s) => `<g data-lab="1">${s}</g>`;

/* ================================================================ the potted plant on the windowsill ================================================================ */
const SILL604 = 788, POT604 = [1640, 790], PIPS604 = [1130, 792];
const POTH604 = 120;
const LEAFT604 = { x: -10, y: -POTH604 - 40, L: 290, a: 186 };   // the test leaf: from the stem near the pot's rim, held out to the left (angle in degrees)
function plant604(t, o = {}) { const sun = clamp(o.sun || 0), fl = o.flip ? -1 : 1, sw = 2 * Math.sin(t * 1.1), dim = clamp(o.dim || 0);
  let s = `<ellipse cx="0" cy="4" rx="110" ry="12" fill="${INK604}" opacity=".2"/>`;
  s += `<path d="M-66 0 L-84 ${-POTH604} H84 L66 0Z" fill="url(#e604Pot)" stroke="#7A3A1C" stroke-width="6" stroke-linejoin="round"/><rect x="-96" y="${-POTH604 - 24}" width="192" height="30" rx="8" fill="#D97A4C" stroke="#7A3A1C" stroke-width="6"/>`
    + `<ellipse cx="0" cy="${-POTH604 - 12}" rx="82" ry="12" fill="#5E3E26" stroke="#2E1E10" stroke-width="4"/>`;
  const top = -POTH604 - 330, st = (y) => sw * (-POTH604 - y) / 330;
  let g = `<path d="M-7 ${-POTH604 - 12} C-5 ${-POTH604 - 120} ${n2(st(top + 100) - 5)} ${top + 100} ${n2(st(top))} ${top} L${n2(st(top) + 6)} ${top} C${n2(st(top + 100) + 6)} ${top + 100} 6 ${-POTH604 - 120} 8 ${-POTH604 - 12}Z" fill="#4E9A34" stroke="#2C6A1C" stroke-width="4"/>`;
  // the other leaves (smaller), on short stalks up the stem, both sides
  const LV = [[-POTH604 - 120, 1, 170, -28], [-POTH604 - 170, -1, 160, 205], [-POTH604 - 230, 1, 150, -40], [-POTH604 - 270, -1, 140, 215], [-POTH604 - 310, 1, 120, -60], [top + 6, -1, 110, 240]];
  LV.forEach(([y, sd, L, a], i) => { const x = st(y), wob = 3 * Math.sin(t * 1.4 + i);
    g += `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(a + wob)})"><g transform="translate(${n2(L * .62)} 0)">${leaf604(t, { L, glow: sun * .8 })}</g></g>`; });
  // the test leaf, low and held out to one side (to the left: toward Pip; o.flip: turned to the right, into the sun)
  const T = LEAFT604, Lt = o.leafL || T.L;
  g += `<g transform="translate(${T.x} ${T.y}) rotate(${n2(T.a + 2 * Math.sin(t * 1.2))})"><g transform="translate(${n2(Lt * .62)} 0)">${leaf604(t, { L: Lt, band: o.band || 0, clip: o.clip, glow: sun, iod: o.iod, pale: o.pale })}</g></g>`;
  s += `<g transform="scale(${fl} 1)">${g}</g>`;
  if (sun > .02) s += OP(sun * (.45 + .15 * Math.sin(t * 3)), `<ellipse cx="0" cy="${top + 120}" rx="260" ry="200" fill="url(#e604Glow)"/>`);
  if (dim > .02) s = `<g style="filter:brightness(${n2(1 - .6 * dim)})">${s}</g>`;
  return s; }
// where the test leaf's middle (the paper) is, from the pot's base (k the plant's scale; flip)
const leafMid604 = (k = 1, flip = false) => { const T = LEAFT604, a = T.a * Math.PI / 180, d = T.L * .62; return [(T.x + Math.cos(a) * d) * k * (flip ? -1 : 1), (T.y + Math.sin(a) * d) * k]; };

/* ================================================================ the desk lamp, the two-day clock ================================================================ */
function lamp604(t, o = {}) { const beam = clamp(o.beam === undefined ? 1 : o.beam), ang = o.ang === undefined ? 35 : o.ang, reach = o.reach || 420, H = o.h || 330;
  let s = `<ellipse cx="0" cy="4" rx="120" ry="14" fill="${INK604}" opacity=".2"/><path d="M-100 0 Q-100 -40 0 -44 Q100 -40 100 0Z" fill="#3E4A5A" stroke="${INK604}" stroke-width="6"/>`
    + `<path d="M0 -40 L-30 ${-H * .55} L${n2(H * .45)} ${-H}" stroke="#5A6878" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-30" cy="${n2(-H * .55)}" r="16" fill="#9AA6B4" stroke="${INK604}" stroke-width="5"/>`;
  const hx = H * .45, hy = -H, a = ang * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
  if (beam > .02) { const mx = hx + ca * 90, my = hy + sa * 90, ex = mx + ca * reach, ey = my + sa * reach, px = -sa, py = ca, w0 = 60, w1 = reach * .55;
    s += OP(beam, `<path d="M${n2(mx + px * w0)} ${n2(my + py * w0)} L${n2(ex + px * w1)} ${n2(ey + py * w1)} L${n2(ex - px * w1)} ${n2(ey - py * w1)} L${n2(mx - px * w0)} ${n2(my - py * w0)}Z" fill="#FFF2A0" opacity="${n2(.32 + .04 * Math.sin(t * 5))}"/>`); }
  s += `<g transform="translate(${n2(hx)} ${n2(hy)}) rotate(${n2(ang)})"><path d="M-10 -34 L90 -70 L90 70 L-10 34Z" fill="#F2B21D" stroke="${INK604}" stroke-width="6" stroke-linejoin="round"/><ellipse cx="90" cy="0" rx="18" ry="70" fill="${beam > .5 ? "#FFF6B8" : "#D9D2B0"}" stroke="${INK604}" stroke-width="5"/><circle cx="-12" cy="0" r="22" fill="#5A6878" stroke="${INK604}" stroke-width="5"/></g>`;
  return s; }
/* fix pass 12 Dec (audit: "DAY 1 -> DAY 2" but the hands turned only 2 hours): the hour hand (black) now turns FOUR times (48 hours = two
   days on a 12-hour face), the minute hand spins too fast to see as a hand, so while the clock runs it is a soft spinning blur, crisp again
   once the two days are done (o.after s: it then ticks on gently); the face tints day / night as the hours pass (o.u 0..1) */
function dayClock604(t, o = {}) { const u = clamp(o.u === undefined ? 1 : o.u), H = u * 8 * Math.PI, run = u > .002 && u < .998, d = u < .5 ? 1 : 2,
    a = H * 12 + (o.after || 0) * 1.2, night = .5 - .5 * Math.cos(H / 2), face = run ? `rgb(${Math.round(lerp(255, 150, night))},${Math.round(lerp(255, 160, night))},${Math.round(lerp(255, 215, night))})` : "#fff";
  let s = `<g filter="url(#dropS)"><rect x="-190" y="-230" width="380" height="460" rx="40" fill="#FFF8EA"/></g><circle cx="0" cy="-50" r="130" fill="${face}" stroke="${INK604}" stroke-width="10"/>`
    + [...Array(12)].map((_, i) => { const b = i * Math.PI / 6; return `<path d="M${n2(108 * Math.sin(b))} ${n2(-50 - 108 * Math.cos(b))} L${n2(122 * Math.sin(b))} ${n2(-50 - 122 * Math.cos(b))}" stroke="${INK604}" stroke-width="${i % 3 ? 4 : 8}" stroke-linecap="round"/>`; }).join("")
    + (run ? `<circle cx="0" cy="-50" r="96" fill="#E1251B" opacity=".13"/><path d="M0 -50 L${n2(96 * Math.sin(t * 9))} ${n2(-50 - 96 * Math.cos(t * 9))} A96 96 0 0 0 ${n2(96 * Math.sin(t * 9 - 1.1))} ${n2(-50 - 96 * Math.cos(t * 9 - 1.1))}Z" fill="#E1251B" opacity=".3"/>`
      : `<path d="M0 -50 L${n2(96 * Math.sin(a))} ${n2(-50 - 96 * Math.cos(a))}" stroke="#E1251B" stroke-width="7" stroke-linecap="round"/>`)
    + `<path d="M0 -50 L${n2(64 * Math.sin(H))} ${n2(-50 - 64 * Math.cos(H))}" stroke="${INK604}" stroke-width="13" stroke-linecap="round"/><circle cx="0" cy="-50" r="12" fill="${INK604}"/>`
    + TF(-118, -168, .55, night > .5 && run ? `<path d="M10 -26 A28 28 0 1 0 10 26 A22 22 0 1 1 10 -26Z" fill="#F4E9B0" stroke="${INK604}" stroke-width="5"/>` : sunTex604(0, 0, 30, t, { halo: .3 }));
  s += `<rect x="-150" y="112" width="300" height="84" rx="42" fill="${P.sun}" stroke="${INK604}" stroke-width="6"/>` + T(0, 170, `DAY ${d}`, 50, INK604, { ls: 3 });
  return s; }

/* fix pass 12 Dec (audit: the iodine test skipped the step that takes the green out): how the leaf is made ready for the test, three small
   step tiles (origin the middle tile's centre, 250 px apart): 1 BOIL IN WATER (a beaker on a flame, bubbles rising, the leaf in it),
   2 ALCOHOL: GREEN OUT (the leaf in a tube of alcohol standing in the hot water; the alcohol turns green as the leaf goes pale),
   3 ADD IODINE (the pale leaf, a brown drop). o.k [k1, k2, k3] 0..1 each tile in, o.on 1 | 2 | 3 the tile lit now, o.g 0..1 the green out */
function prepSteps604(t, o = {}) { const k = o.k || [1, 1, 1], g = clamp(o.g === undefined ? 1 : o.g);
  const glass = (w, h, water) => `<path d="M${-w / 2} ${-h} V-8 Q${-w / 2} 0 ${-w / 2 + 10} 0 H${w / 2 - 10} Q${w / 2} 0 ${w / 2} -8 V${-h}" fill="url(#e604Glass)" stroke="${INK604}" stroke-width="5"/>`
      + `<path d="M${-w / 2 + 5} ${-h * water} H${w / 2 - 5} V-8 Q${w / 2 - 5} -4 ${w / 2 - 14} -4 H${-w / 2 + 14} Q${-w / 2 + 5} -4 ${-w / 2 + 5} -8Z" fill="url(#e604Water)"/>`;
  const bub = (w, h, n, sp, seed) => [...Array(n)].map((_, i) => { const q = (t * sp + h604(i, seed)) % 1; return `<circle cx="${n2((h604(i, seed + 1) - .5) * (w - 24))}" cy="${n2(-8 - q * (h - 14))}" r="${n2(3 + 4 * h604(i, seed + 2))}" fill="#fff" stroke="#6AA8C8" stroke-width="2" opacity="${n2(1 - q * .7)}"/>`; }).join("");
  const flame = (x, y) => `<path d="M${x - 22} ${y} Q${x - 24} ${n2(y - 26 - 6 * Math.sin(t * 13))} ${x} ${n2(y - 46 - 8 * Math.sin(t * 9))} Q${x + 24} ${n2(y - 26 - 6 * Math.sin(t * 11))} ${x + 22} ${y}Z" fill="#FF8A1E"/><path d="M${x - 10} ${y} Q${x - 10} ${n2(y - 14)} ${x} ${n2(y - 26 - 5 * Math.sin(t * 12))} Q${x + 10} ${y - 14} ${x + 10} ${y}Z" fill="#FFE04A"/>`;
  const lf = (L, pale, rot) => `<g transform="rotate(${n2(rot)})">${leaf604(t, { L, pale })}</g>`;
  const tile = (i, inner, lab) => { const kk = clamp(k[i - 1]); if (kk < .02) return ""; const lit = o.on === i;
    return TF(0, (i - 2) * 250, spring(kk, 0, .5) * (lit ? 1.04 : 1), `<g filter="url(#dropS)"><rect x="-150" y="-112" width="300" height="224" rx="26" fill="#FFFFFF" stroke="${lit ? P.sun : "#B9C4CE"}" stroke-width="${lit ? 9 : 5}"/></g>`
      + inner + `<circle cx="-118" cy="-80" r="24" fill="${P.sun}" stroke="${INK604}" stroke-width="4"/>` + T(-118, -70, String(i), 30, INK604) + T(0, 96, lab, 25, INK604)); };
  let s = "";
  for (const yy of [125, 375]) if (k[yy < 200 ? 1 : 2] > .3) s += `<path d="M0 ${yy - 250 + 20} V${yy - 250 + 34}" stroke="${INK604}" stroke-width="6" stroke-linecap="round"/><path d="M-12 ${yy - 250 + 30} L0 ${yy - 250 + 44} L12 ${yy - 250 + 30}" fill="none" stroke="${INK604}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += tile(1, `<g transform="translate(0 62)"><rect x="-58" y="0" width="116" height="10" rx="5" fill="#5E6A78"/>${flame(-18, 0)}${flame(20, 0)}<g transform="translate(0 -6)">${glass(110, 120, .8)}${TF(0, -46, 1, lf(64, 0, 20 + 8 * Math.sin(t * 3)))}${bub(110, 96, 9, .9, 11)}</g></g>`, "BOIL IN WATER")
    + tile(2, `<g transform="translate(0 64)">${glass(130, 110, .72)}${bub(130, 80, 5, .6, 21)}<g transform="translate(14 -14) rotate(8)"><rect x="-17" y="-128" width="34" height="122" rx="17" fill="url(#e604Glass)" stroke="${INK604}" stroke-width="4"/><rect x="-13" y="-92" width="26" height="82" rx="13" fill="rgb(${Math.round(lerp(236, 120, g))},${Math.round(lerp(246, 196, g))},${Math.round(lerp(250, 90, g))})" opacity=".9"/>${TF(0, -54, 1, lf(48, g, 90))}</g></g>`, "ALCOHOL: GREEN OUT")
    + tile(3, `<g transform="translate(0 -14)">${lf(150, 1, 0)}${dropper604(t, { drop: 0 }).replace(/^/, `<g transform="translate(40 -26) scale(.22)">`) + "</g>"}<path d="M40 -14 C33 -4 35 4 40 4 C45 4 47 -4 40 -14Z" fill="${BROWN604}" opacity="${n2(.6 + .4 * Math.sin(t * 4))}"/></g>`, "ADD IODINE");
  return s; }

/* ================================================================ sugar, starch ================================================================ */
const sugar604 = (k = 1, word = true) => `<g transform="scale(${n2(k)})"><path d="M-78 0 L-44 -44 H44 L78 0 L44 44 H-44Z" fill="#FFC83A" stroke="#8A5A00" stroke-width="6" stroke-linejoin="round"/><path d="M-50 -30 H30" stroke="#FFF0B0" stroke-width="7" stroke-linecap="round" opacity=".8"/>${word ? T(0, 12, "SUGAR", 32, "#5A3A00") : ""}</g>`;
const starch604 = (k = 1, word = true) => `<g transform="scale(${n2(k)})"><ellipse cx="0" cy="0" rx="96" ry="74" fill="#FFFBEA" stroke="#8A7A4A" stroke-width="6"/><ellipse cx="-8" cy="-6" rx="70" ry="52" fill="none" stroke="#D8CC9A" stroke-width="5"/><ellipse cx="-14" cy="-10" rx="44" ry="32" fill="none" stroke="#D8CC9A" stroke-width="5"/><circle cx="-18" cy="-12" r="10" fill="#D8CC9A"/>${word ? T(0, 98 + 14, "STARCH", 34, "#6A5A20") : ""}</g>`;

/* ================================================================ the potato and the sweet potato ================================================================ */
const TUBERD604 = (kind) => kind === "sweet" ? "M-260 0 C-200 -110 140 -130 250 -30 C280 0 280 20 250 40 C140 130 -200 110 -260 0Z" : "M-200 -10 C-190 -140 150 -150 200 -40 C230 40 170 140 0 140 C-160 140 -210 90 -200 -10Z";
function tuber604(kind, o = {}) { const sweet = kind === "sweet", d = TUBERD604(kind), skin = sweet ? "#A33A5A" : "#B8864E", dk = sweet ? "#5E1A30" : "#6A4824", flesh = sweet ? "#FFC27A" : "#FFF2C4";
  let s = `<path d="${d}" fill="${skin}" stroke="${dk}" stroke-width="8"/>`;
  // the cut face: an inner oval of flesh (the tuber cut lengthwise), starch specks, a faint ring
  const cf = sweet ? `M-220 0 C-170 -86 120 -100 220 -22 C240 0 240 14 220 30 C120 100 -170 86 -220 0Z` : `M-168 -6 C-160 -112 130 -120 170 -34 C194 30 146 112 0 112 C-134 112 -176 72 -168 -6Z`;
  s += `<path d="${cf}" fill="${flesh}" stroke="${dk}" stroke-width="4" opacity=".98"/><path d="${cf}" fill="none" stroke="${sweet ? "#F2A050" : "#EAD9A0"}" stroke-width="6" transform="scale(.82)"/>`;
  s += [...Array(22)].map((_, i) => `<circle cx="${n2((h604(i, sweet ? 61 : 71) - .5) * (sweet ? 380 : 280))}" cy="${n2((h604(i, sweet ? 62 : 72) - .5) * (sweet ? 120 : 170))}" r="${n2(4 + 4 * h604(i, 63))}" fill="#fff" opacity=".7"/>`).join("");
  if (!sweet) s += [[-150, -90], [150, -100], [180, 60]].map(([x, y]) => `<path d="M${x - 10} ${y} q10 -8 20 0" stroke="${dk}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("");
  else s += `<path d="M250 10 Q300 14 330 30" stroke="#C99A6A" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-260 0 Q-300 -8 -330 6" stroke="#C99A6A" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  return s; }
// a whole sweet potato (no cut), for the market heap
const sweetWhole604 = (k = 1, r = 0) => `<g transform="scale(${n2(k)}) rotate(${n2(r)})"><path d="M-130 0 C-100 -56 70 -66 125 -16 C140 0 140 10 125 20 C70 66 -100 56 -130 0Z" fill="#A33A5A" stroke="#5E1A30" stroke-width="7"/><path d="M-80 -24 Q0 -40 70 -26" stroke="#C85A7A" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/><path d="M125 4 Q150 6 166 14" stroke="#C99A6A" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;

/* ================================================================ the wet-market stall ================================================================ */
function stall604(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#CDEBE4"/>`;
  for (let y = 0; y < 640; y += 80) for (let x = (y / 80 % 2) * 40 - 40; x < 1960; x += 80) s += `<rect x="${x}" y="${y}" width="76" height="76" fill="url(#e604Tile)" stroke="#A9D4C8" stroke-width="3"/>`;
  // the hanging lamps, the steel counter
  // fix pass 12 Dec (audit: the stall was still): the hanging lamps swing a little on their cords, their glow breathing
  s += [520, 1400].map((x, i) => `<g transform="rotate(${n2(3.2 * Math.sin(t * 1.3 + i * 2.1))} ${x} -10)"><path d="M${x} -10 V120" stroke="${INK604}" stroke-width="5"/><path d="M${x - 90} 200 Q${x} 90 ${x + 90} 200Z" fill="#E03A2E" stroke="${INK604}" stroke-width="6"/><ellipse cx="${x}" cy="208" rx="60" ry="14" fill="#FFF4B0"/><ellipse cx="${x}" cy="260" rx="240" ry="90" fill="url(#e604Sun)" opacity="${n2(.45 + .1 * Math.sin(t * 2.3 + i))}"/></g>`).join("");
  s += `<rect x="-20" y="640" width="1960" height="460" fill="#9AA8B4"/><rect x="-20" y="620" width="1960" height="40" fill="url(#e604Steel)" stroke="#7A8896" stroke-width="5"/><path d="M-20 700 H1940" stroke="#B9C4CE" stroke-width="6"/>`;
  // the baskets: a big round basket heaped with sweet potatoes, a second one behind
  const basket = (x, y, k) => TF(x, y, k, `<path d="M-300 -40 L-250 150 H250 L300 -40Z" fill="#E7B65A" stroke="#8A5A1E" stroke-width="8" stroke-linejoin="round"/>` + [...Array(5)].map((_, i) => `<path d="M-290 ${-10 + i * 34} H290" stroke="#C08A34" stroke-width="5"/>`).join("") + `<rect x="-310" y="-56" width="620" height="30" rx="14" fill="#D9A04A" stroke="#8A5A1E" stroke-width="7"/>`);
  const heap = (x, y, k, n, s0) => [...Array(n)].map((_, i) => { const row = Math.floor(Math.sqrt(i * 2)), j = i - row * (row + 1) / 2; return TF(x + (j - row / 2) * 150 * k + 30 * (h604(i, s0) - .5) * k, y - (4 - row) * 0 - 60 * k * (3 - row), 1, sweetWhole604(.9 * k, (h604(i, s0 + 1) - .5) * 40)); }).reverse().join("");
  s += basket(1350, 560, .8) + heap(1350, 470, .8, 6, 81) + basket(640, 620, 1.05) + heap(640, 520, 1.05, 10, 91);
  s += TF(1050, 760, 1, sweetWhole604(.9, 14)) + TF(1240, 790, 1, sweetWhole604(.8, -10 + 4 * Math.sin(t * 2.2)));
  return o.still ? s : `<g transform="translate(${n2(960 - 14 * Math.sin(t * .35))} 540) scale(1.035) translate(-960 -540)">${s}</g>`; }   /* a slow drift along the stall */

/* ================================================================ iodine solution: the bottle, the dropper, the tray, the slice ================================================================ */
function tray604(w = 900, h = 120) { return `<ellipse cx="0" cy="${h / 2 + 18}" rx="${w * .55}" ry="24" fill="${INK604}" opacity=".18"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="#FFFFFF" stroke="#9AA6B4" stroke-width="7"/><rect x="${-w / 2 + 22}" y="${-h / 2 + 18}" width="${w - 44}" height="${h - 36}" rx="16" fill="#EEF2F6"/>`; }
function bottle604(o = {}) { // origin its foot's middle; about 360 tall
  return `<ellipse cx="0" cy="6" rx="92" ry="12" fill="${INK604}" opacity=".2"/><path d="M-80 0 V-200 Q-80 -240 -40 -250 H40 Q80 -240 80 -200 V0Z" fill="url(#e604Amber)" stroke="#3A1A04" stroke-width="6"/>`
    + `<rect x="-62" y="-190" width="124" height="130" rx="12" fill="#FFF8EA" stroke="#3A1A04" stroke-width="4"/>` + T(0, -146, "IODINE", 28, INK604) + T(0, -110, "SOLUTION", 24, INK604) + `<path d="M-40 -88 H40" stroke="#B0601E" stroke-width="5"/>`
    + `<rect x="-36" y="-290" width="72" height="44" rx="8" fill="#2A2A33" stroke="${INK604}" stroke-width="5"/><path d="M-22 -290 Q-26 -350 0 -356 Q26 -350 22 -290Z" fill="#3A3A46" stroke="${INK604}" stroke-width="5"/>`
    + `<path d="M-56 -230 V-30" stroke="#fff" stroke-width="8" opacity=".3" stroke-linecap="round"/>`; }
// the glass dropper (origin its tip; pointing down), brown iodine solution inside; o.drop 0..1 a drop forming and falling o.fall px
function dropper604(t, o = {}) { const d = clamp(o.drop || 0), fall = o.fall || 160, col = o.col || BROWN604;
  let s = `<path d="M-14 -40 L-6 0 H6 L14 -40Z" fill="url(#e604Glass)" stroke="${INK604}" stroke-width="4"/><rect x="-20" y="-250" width="40" height="214" rx="8" fill="url(#e604Glass)" stroke="${INK604}" stroke-width="5"/>`
    + `<rect x="-14" y="-150" width="28" height="110" fill="${col}" opacity=".85"/><path d="M-10 -40 L-4 -4 H4 L10 -40Z" fill="${col}" opacity=".85"/>`
    + `<path d="M-30 -250 Q-34 -330 0 -340 Q34 -330 30 -250Z" fill="#E03A2E" stroke="${INK604}" stroke-width="5"/><rect x="-28" y="-262" width="56" height="18" rx="6" fill="#B82A20" stroke="${INK604}" stroke-width="4"/><path d="M-12 -238 V-60" stroke="#fff" stroke-width="5" opacity=".5"/>`;
  if (d > .02) { const k = clamp(d * 2.5), y = d < .4 ? 0 : (d - .4) / .6 * fall; s += `<path d="M0 ${n2(y + 2)} C${n2(-14 * k)} ${n2(y + 22 * k)} ${n2(-10 * k)} ${n2(y + 34 * k)} 0 ${n2(y + 34 * k)} C${n2(10 * k)} ${n2(y + 34 * k)} ${n2(14 * k)} ${n2(y + 22 * k)} 0 ${n2(y + 2)}Z" fill="${col}" stroke="${INK604}" stroke-width="3"/>`; }
  return s; }
// a slice of sweet potato (origin its middle; r its radius): o.stain 0..1 the drop on it spreads; o.bb 0..1 brown -> blue-black
function slice604(t, o = {}) { const r = o.r || 220, st = clamp(o.stain || 0), bb = clamp(o.bb || 0);
  let s = `<ellipse cx="0" cy="${n2(r * .14)}" rx="${r}" ry="${n2(r * .62)}" fill="#7A2440" stroke="${INK604}" stroke-width="7"/><ellipse cx="0" cy="0" rx="${r}" ry="${n2(r * .62)}" fill="#A33A5A" stroke="${INK604}" stroke-width="7"/><ellipse cx="0" cy="0" rx="${n2(r * .9)}" ry="${n2(r * .55)}" fill="#FFD9A0"/>`
    + [...Array(16)].map((_, i) => `<circle cx="${n2((h604(i, 41) - .5) * r * 1.4)}" cy="${n2((h604(i, 42) - .5) * r * .8)}" r="${n2(r * .02 + 2)}" fill="#fff" opacity=".6"/>`).join("");
  if (st > .02) { const rr = r * (.12 + .3 * eo(st)), col = bb > .02 ? `rgb(${Math.round(lerp(176, 30, bb))},${Math.round(lerp(96, 35, bb))},${Math.round(lerp(30, 80, bb))})` : BROWN604;
    s += `<path d="M${n2(-rr)} 0 C${n2(-rr)} ${n2(-rr * .7)} ${n2(-rr * .3)} ${n2(-rr * .62)} 0 ${n2(-rr * .6)} C${n2(rr * .5)} ${n2(-rr * .66)} ${n2(rr * 1.05)} ${n2(-rr * .5)} ${n2(rr)} 0 C${n2(rr * 1.0)} ${n2(rr * .5)} ${n2(rr * .3)} ${n2(rr * .62)} 0 ${n2(rr * .58)} C${n2(-rr * .5)} ${n2(rr * .6)} ${n2(-rr * 1.02)} ${n2(rr * .4)} ${n2(-rr)} 0Z" fill="${col}" opacity=".95"/><ellipse cx="${n2(-rr * .3)}" cy="${n2(-rr * .25)}" rx="${n2(rr * .3)}" ry="${n2(rr * .12)}" fill="#fff" opacity=".25"/>`; }
  return s; }

/* ================================================================ the ride: inside the half-covered leaf ================================================================ */
const SPLIT604 = 1060;
function rideHalf604(t, o = {}) { const sg = clamp(o.sugar || 0), sc = clamp(o.starch || 0), X = SPLIT604;
  let s = rideLeaf02(t, {});
  // the bright side: light streaming in from the top left
  s += [...Array(6)].map((_, i) => { const x = -120 + i * 190, u = (t * .5 + i * .17) % 1; return `<path d="M${x} -20 L${x + 160} -20 L${x + 360} 1100 L${x + 260} 1100Z" fill="#FFF6B0" opacity="${n2(.18 + .06 * Math.sin(t * 2 + i))}"/><circle cx="${n2(x + 80 + 240 * u)}" cy="${n2(-20 + 1100 * u)}" r="10" fill="#FFF6B0" opacity=".8"/>`; }).join("");
  // the covered side: the black paper above, dim, quiet
  s += `<rect x="${X}" y="0" width="${1920 - X + 20}" height="1080" fill="#0E1626" opacity=".62"/>`
    + `<path d="M${X - 30} 0 H1940 V150 H${X - 30}Z" fill="url(#e604Paper)"/><path d="M${X - 30} 150 H1940" stroke="#0C0A12" stroke-width="10"/><path d="M${X - 30} 0 V150" stroke="#0C0A12" stroke-width="10"/>`
    + `<path d="M${X} 150 V1080" stroke="#FFF6B0" stroke-width="6" stroke-dasharray="18 16" opacity=".55"/>`;
  // the vein floor the riders stand on (both sides)
  s += `<path d="M-40 985 C500 955 1300 1000 1960 975 V1120 H-40Z" fill="#D8F2C0" stroke="#8ACB6A" stroke-width="8"/><path d="M${X} 960 V1120" stroke="#0E1626" stroke-width="0"/><rect x="${X}" y="950" width="${1920 - X + 20}" height="170" fill="#0E1626" opacity=".55"/>`;
  // sugar chips forming on the bright side, starch grains piling up
  if (sg > .02) (o.spots || [[260, 360], [560, 250], [820, 420], [420, 620]]).forEach(([x, y], i) => { const k = clamp(sg * 4 - i); if (k > .02) s += TF(x, y + 8 * Math.sin(t * 2 + i), spring(k, 0, .5) * .75, sugar604(1)); });
  if (sc > .02) [[220, 860], [430, 870], [640, 850], [330, 770], [540, 760]].forEach(([x, y], i) => { const k = clamp(sc * 5 - i); if (k > .02) s += TF(x, y, spring(k, 0, .5) * .62, starch604(1, false)); });
  return s; }

/* ================================================================ the side by side: a water plant, a lamp near and a lamp far ================================================================ */
// a water plant (origin its foot): a stem with whorls of narrow leaves
function waterWeed604(t, k = 1) { let s = `<path d="M0 0 C-10 -120 12 -240 -4 -360" stroke="#2E7A22" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M0 -30 C30 -150 60 -220 70 -300" stroke="#2E7A22" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  const whorl = (x, y, i) => [-60, -25, 25, 60, 0].map((a, j) => `<ellipse cx="${n2(x + 22 * Math.sin((a + 4 * Math.sin(t * 1.3 + i)) * Math.PI / 180))}" cy="${n2(y - 12)}" rx="7" ry="26" transform="rotate(${n2(a + 4 * Math.sin(t * 1.3 + i))} ${n2(x)} ${n2(y)})" fill="#5FAE40" stroke="#2E7A22" stroke-width="2.5"/>`).join("");
  for (let i = 0; i < 7; i++) { const u = i / 7, y = -40 - 300 * u, x = Math.sin(u * 3) * 8; s += whorl(x, y, i); }
  for (let i = 0; i < 5; i++) { const u = i / 5, y = -70 - 220 * u, x = 30 + 40 * u; s += whorl(x, y, i + 9); }
  return `<g transform="scale(${n2(k)})">${s}</g>`; }
// the beaker (origin its bottom middle; about 300 x 420) with the water plant; bubbles rise from the leaves (o.rate a second)
const BEAKW604 = 300, BEAKH604 = 420;
function beakerPlant604(t, o = {}) { const w = BEAKW604, h = BEAKH604, wl = -h * .86, rate = o.rate || 0, id = id604("bk");
  let s = `<ellipse cx="0" cy="8" rx="${w * .62}" ry="16" fill="${INK604}" opacity=".18"/><path d="M${-w / 2} ${n2(wl)} V-24 Q${-w / 2} 0 ${-w / 2 + 24} 0 H${w / 2 - 24} Q${w / 2} 0 ${w / 2} -24 V${n2(wl)}Z" fill="url(#e604Water)"/>`;
  s += `<path d="M${-w / 2 + 20} -10 H${w / 2 - 20} V-40 H${-w / 2 + 20}Z" fill="#C9B48E" opacity=".9"/>` + TF(-20, -30, .95, waterWeed604(t));
  if (o.co > .02) { const u = (t * .4) % 1; s += OP(o.co * Math.min(1, 3 * Math.sin(Math.PI * u)), TF(0, lerp(-200, -80, u), .66, tag519("CARBON DIOXIDE", 34))); }
  // the bubbles: each rises from a leaf tip near the top of the plant to the surface
  /* fix pass 12 Dec (audit: the near and far beakers showed the same bubbles): the number of bubbles rising at once now follows the rate
     (each source used to get the full count, so a slow beaker still showed 16); each bubble keeps its own phase (golden-ratio spaced), so
     a rising rate adds bubbles without the others jumping */
  if (rate > 0) { const life = 1.6, n = Math.max(1, Math.round(rate * life * 2.2)), src = [[-24, -330], [40, -300], [-10, -250], [60, -230]];
    s += `<clipPath id="${id}"><rect x="${-w / 2}" y="${n2(wl)}" width="${w}" height="${n2(-wl)}"/></clipPath><g clip-path="url(#${id})">`;
    for (let i = 0; i < n; i++) { const ph = (t / life + i * .618034) % 1;
      const [sx, sy] = src[i % 4], y = lerp(sy, wl + 10, ph), x = sx + 8 * Math.sin(ph * 9 + i), r = 7 + 4 * h604(i, 51);
      s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="#F4FCFF" stroke="#5A9AC0" stroke-width="3"/>`; }
    s += `</g>`; }
  s += `<path d="M${-w / 2} -${h} V-24 Q${-w / 2} 0 ${-w / 2 + 24} 0 H${w / 2 - 24} Q${w / 2} 0 ${w / 2} -24 V-${h} L${w / 2 + 18} -${h + 16}" fill="url(#e604Glass)" stroke="#5A8AA8" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M${-w / 2 + 26} ${-h + 40} V-40" stroke="#fff" stroke-width="10" opacity=".45" stroke-linecap="round"/><path d="M${-w / 2} ${n2(wl)} H${w / 2}" stroke="#5A9AC0" stroke-width="5"/>`;
  return s; }
// a bubble counter (origin its middle): o.n the count shown
const counter604 = (n, col = "#1F6FB0") => `<g filter="url(#dropS)"><rect x="-130" y="-70" width="260" height="140" rx="26" fill="#FFFDF6" stroke="${INK604}" stroke-width="6"/></g>` + T(0, -26, "BUBBLES", 28, "#5A5470", { ls: 2 }) + T(0, 46, String(n), 66, col);

/* ================================================================ Basil's MY NOTES easel ================================================================ */
// THREE statements; the mistake is LINE 2 (the script's): "The bubbles from the water plant are carbon dioxide."; "carbon dioxide." struck
// through in red, the green rewrite under it ("The bubbles from the water plant / are oxygen.", two rows); lines 1 and 3 correct. Line 3 moves
// down when the rewrite opens under line 2.
const NTS604 = 46, NX604 = -650;
function easelB604(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK604, z = NTS604) => `<text x="${n2(x)}" y="${y}" font-family="${FAM604}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#2F6FD6"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = fx > .02 ? 120 : 0, X = (str) => NX604 + tw(str, NTS604, 700, FAM604);
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  const y1 = -826;
  s += band(0, y1, 150) + num(1, y1 + 46) + row(NX604, y1 + 62, "Iodine solution turns blue-black") + row(NX604, y1 + 120, "where there is starch.");
  const y2 = y1 + 164, a0 = "The bubbles from the water plant", b0 = "are ", b1 = "carbon dioxide.", xb = X(b0), xc = X(b0 + b1);
  const gone = st > .5 ? "#8E86A8" : INK604;
  s += `<path d="M-720 ${y2 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 4, 150 + g) + num(2, y2 + 44) + row(NX604, y2 + 60, a0) + row(NX604, y2 + 118, b0) + row(xb, y2 + 118, b1, gone);
  if (st > .02) s += `<path d="M${n2(xb - 8)} ${y2 + 102} H${n2(xb - 8 + (xc - xb + 16) * clamp(st))}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const f1 = "The bubbles from the water plant", f2 = "are oxygen.", fz = 42, w = tw(f1, fz, 700, FAM604), cid = id604("bfx"), u1 = clamp(fx * 1.6), u2 = clamp((fx - .6) / .4);
    s += `<clipPath id="${cid}a"><rect x="${NX604 - 40}" y="${y2 + 136}" width="${n2(u1 * (w + 120))}" height="62"/></clipPath><clipPath id="${cid}b"><rect x="${NX604 - 40}" y="${y2 + 194}" width="${n2(u2 * (w + 120))}" height="62"/></clipPath>`
      + `<g clip-path="url(#${cid}a)"><path d="M${NX604 + 4} ${y2 + 154} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX604 + 40}" y="${y2 + 184}" font-family="${FAM604}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text></g>`
      + `<g clip-path="url(#${cid}b)"><text x="${NX604 + 40}" y="${y2 + 242}" font-family="${FAM604}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f2)}</text></g>`; }
  const y3 = y2 + 164 + g;
  s += `<path d="M-720 ${y3 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 150) + num(3, y3 + 44) + row(NX604, y3 + 60, "Plants store starch in their leaves,") + row(NX604, y3 + 118, "stems and roots.");
  // the doodles (right column): 1 a leaf with a blue-black drop; 2 a sprig of water plant with bubbles and its tag (CARBON DIOXIDE, after the
  // fix OXYGEN); 3 a sweet potato
  const bx = 520, sw = clamp((fx - .3) / .5);
  s += `<g transform="translate(${bx} ${y1 + 76})">` + TF(0, 6, 1, leaf604(t, { L: 160, pale: 1 })) + `<ellipse cx="-30" cy="0" rx="30" ry="20" fill="${BB604}"/><ellipse cx="34" cy="4" rx="26" ry="18" fill="${BB604}"/></g>`;
  s += `<g transform="translate(${bx - 60} ${y2 + 130})">` + TF(0, 0, .3, waterWeed604(t)) + [0, 1, 2].map((i) => `<circle cx="${-10 + 14 * i}" cy="${-130 - 26 * i}" r="8" fill="#F4FCFF" stroke="#5A9AC0" stroke-width="3"/>`).join("")
    + OP(1 - sw, TF(120, -100, .62, tag519("CARBON DIOXIDE", 34))) + OP(sw, TF(110, -100, .7, tag519("OXYGEN", 34))) + `</g>`;
  s += `<g transform="translate(${bx} ${y3 + 70})">` + sweetWhole604(.62, -8) + `</g>`;
  const Hh = 790 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK604}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="${-930 + Hh + 30}" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${Hh}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#DCEBFF"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#2F6FD6", { a: "start", ls: 5 }) + s; }

/* ================================================================ the tested leaf, the card pictures ================================================================ */
// the tested leaf on a white tile (origin the tile's middle): pale (its green taken out: not shown), then iodine solution: the uncovered ends
// blue-black, the covered middle brown (o.u 0..1); o.trace "ends" | "mid" (o.tu 0..1)
function testLeaf604(t, o = {}) { const u = clamp(o.u === undefined ? 1 : o.u), L = o.L || 760;
  return `<rect x="-470" y="-280" width="940" height="560" rx="30" fill="#FFFFFF" stroke="#B9C4CE" stroke-width="8"/>` + leaf604(t, { L, pale: 1, iod: { a: u, ends: "bb", mid: "brown" }, trace: o.trace, traceU: o.tu }); }
function cardPic604(t, n) { if (n === 0) return `<rect x="-300" y="-300" width="600" height="600" fill="#E6F2FF"/>` + TF(-20, 60, 1, leaf604(t, { L: 420, band: 1 })) + TF(150, -150, .7, dropper604(t, { drop: 0 }), 20) + TF(-170, -150, 1, `<circle r="70" fill="${P.sun}" stroke="${INK604}" stroke-width="8"/>` + T(0, 32, "?", 96, INK604));
  const parts = [{ ends: "brown", mid: "bb" }, { ends: "bb", mid: "bb" }, { ends: "bb", mid: "brown" }][n - 1];
  return `<rect x="-230" y="-200" width="460" height="360" fill="${["#FFF4E0", "#EAF3FF", "#EAF8E4"][n - 1]}"/>` + TF(0, -10, 1, leaf604(t, { L: 380, pale: 1, iod: { a: 1, ...parts } })); }
