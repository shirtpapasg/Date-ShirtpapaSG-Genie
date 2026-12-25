// p5e02art.js: P5 EP2 Explained "Human Reproduction: How Does a Human Life Begin?" (1 Dec 2026): the code art of the episode (no new
// paintings). Loaded after ep5art.js (INK5, the bdSkin / bdGlow defs) and ../kit/stage.js (redTrace, partTag, plainBackdrop).
//
// THE TWO OUTLINE DIAGRAMS (the script's binding rule: simple textbook-style outlines, ONLY the syllabus parts drawn and labelled, no realistic
// body; the teacher approves them before anything else is rendered, P5 open question Q13):
//   trunkP52: a plain see-through ADULT outline, front view, the same look as the series' organ diagrams (P4 EP5-EP7: a pale blue fill inside
//             one dark ink outline), cropped by its board from the chest to the thighs: the trunk, the two arms hanging at the sides, the tops
//             of the legs. No head, no face, no hands drawn in detail, nothing on the outside of the body. The SAME outline for both
//             diagrams (only the parts inside differ), so the picture never becomes a realistic body.
//   male:   the TESTES only: two small oval organs at the base of the trunk, where the legs meet. Nothing else is drawn (no duct, no other organ).
//   female: the WOMB (a pear shape, narrow end down, a paler hollow inside) in the middle of the lower belly, and the two OVARIES (small ovals)
//           one on each side of the womb's top. Nothing else is drawn (no tube joins them: SYL, the location of fertilisation is not
//           required; the script names no tube; Q12).
//   Organs pink / salmon (as P4's organs), never purple; the lit part glows soft yellow and is red-traced (../kit/stage.js redTrace); labels
//   are the kit's part tags (a white card, a coloured border, one plain line ending in a dot: no arrowheads, no numbers).
//   boardP52(t, sex, o): the diagram on its cream board with the heading (MALE / FEMALE REPRODUCTIVE SYSTEM) and the crop; o.lit = {testes,
//   ovaries, womb} (0..1). diagPt52(sex, part) gives a part's screen point on the board for the label lines.
//   spermP52 / eggP52: the two reproductive cells (a sperm: an oval head and a long wavy tail; an egg: large and round, a soft outer layer);
//   cellDisc52: either one big in a circle beside the diagram (shots 18 and 22).

/* ---------------------------------------------------------------- the plain adult outline ---------------------------------------------------------------- */
// local units: x = 0 the body's middle; the legs meet at y 148 (a smooth arch). Visible on the board: about y -360 .. 230.
// The right half of the trunk + leg (x > 0), top to bottom; mirrored for the left half.
const TRUNK52 = [[150, -620], [160, -470], [154, -330], [146, -250], [150, -170], [172, -80], [186, 0], [186, 90], [178, 200], [170, 320], [164, 440]];
const LEGIN52 = [[44, 440], [36, 320], [28, 230], [17, 178], [0, 158], [-17, 178], [-28, 230], [-36, 320], [-44, 440]];   // the inner legs: one smooth arch where the legs meet (no point)
// the arm (the body's left = the viewer's right; mirrored): a long rounded band hanging at the side, a gap under the armpit
const ARM52 = { top: -640, bot: 70, xo: [224, 240, 248, 252, 246], xi: [178, 190, 202, 212, 210] };
const ARM52Y = [-640, -420, -200, -20, 70];
function curveThrough52(pts) { // a smooth path through the points (Catmull-Rom as cubic Beziers); pts [[x, y], ...]
  let d = `M${n2(pts[0][0])} ${n2(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    d += ` C${n2(p1[0] + (p2[0] - p0[0]) / 6)} ${n2(p1[1] + (p2[1] - p0[1]) / 6)} ${n2(p2[0] - (p3[0] - p1[0]) / 6)} ${n2(p2[1] - (p3[1] - p1[1]) / 6)} ${n2(p2[0])} ${n2(p2[1])}`; }
  return d; }
const mirror52 = (pts) => pts.map(([x, y]) => [-x, y]);
// the trunk + legs as one closed outline: down the right side, up the right inner leg to the crotch, down the left inner leg, up the left side
const TRUNK52_D = (() => { const R = TRUNK52, Li = LEGIN52, Lo = mirror52(TRUNK52).reverse();
  return curveThrough52(R) + " L" + n2(Li[0][0]) + " " + n2(Li[0][1]) + curveThrough52(Li).replace(/^M[^C]*/, " ")
    + " L" + n2(Lo[0][0]) + " " + n2(Lo[0][1]) + curveThrough52(Lo).replace(/^M[^C]*/, " ") + " Z"; })();
const ARM52_D = (side) => { const o = ARM52Y.map((y, i) => [side * ARM52.xo[i], y]), inn = ARM52Y.map((y, i) => [side * ARM52.xi[i], y]).reverse();
  const bx = side * (ARM52.xo[4] + ARM52.xi[4]) / 2;   // the rounded end (the hand, plain)
  return curveThrough52(o) + ` Q${n2(side * (ARM52.xo[4] + 6))} 118 ${n2(bx)} 120 Q${n2(side * (ARM52.xi[4] - 6))} 118 ${n2(inn[0][0])} ${n2(inn[0][1])}` + curveThrough52(inn).replace(/^M[^C]*/, " ") + " Z"; };
// one merged outline: every part stroked wide in ink, then filled in the pale see-through colour (as ep5art.js bdSilhouette)
function trunkP52() { const parts = (pad, col, fill) => `<path d="${TRUNK52_D}" fill="${fill}" stroke="${col}" stroke-width="${pad * 2}" stroke-linejoin="round"/>`
  + [-1, 1].map((s) => `<path d="${ARM52_D(s)}" fill="${fill}" stroke="${col}" stroke-width="${pad * 2}" stroke-linejoin="round"/>`).join("");
  return `<g>${parts(5, INK5, INK5)}</g><g>${parts(0, "url(#bdSkin)", "url(#bdSkin)")}</g>`
; }

/* ---------------------------------------------------------------- the parts (local units) ---------------------------------------------------------------- */
const ORG52 = { fill: "#F6A9A0", deep: "#E07F74", stroke: "#B5523A", hi: "#FFD9D2" };
// the TESTES: two small ovals at the base of the trunk, side by side, a little apart
const TESTIS52 = [{ x: -21, y: 120, rx: 17, ry: 25, r: 8 }, { x: 21, y: 120, rx: 17, ry: 25, r: -8 }];   // just above where the legs meet
// (teacher 1 Dec: "shift the ovaries and womb lower, closer to the bottom. testes shift down by a little too": the womb and ovaries drawn
// WOMB52_DY lower than first drawn, the testes 14 lower, the legs' arch 10 lower)
const WOMB52_DY = 100;
// the WOMB: a pear shape, the wide part up, the narrow end down; a paler hollow inside
const WOMB52_D = "M0 -58 Q-17 -60 -20 -82 Q-24 -110 -46 -138 Q-66 -164 -56 -186 Q-44 -206 0 -204 Q44 -206 56 -186 Q66 -164 46 -138 Q24 -110 20 -82 Q17 -60 0 -58Z";
const WOMB52_IN = "M0 -92 Q-6 -112 -24 -148 Q-34 -170 -20 -178 Q0 -184 20 -178 Q34 -170 24 -148 Q6 -112 0 -92Z";
// the OVARIES: two small ovals, one each side of the womb's top (not joined to it: no tube is drawn)
const OVARY52 = [{ x: -108, y: -176 + WOMB52_DY, rx: 28, ry: 18, r: 18 }, { x: 108, y: -176 + WOMB52_DY, rx: 28, ry: 18, r: -18 }];
const ellPath52 = (e, pad = 0) => { const a = e.r * Math.PI / 180, rx = e.rx + pad, ry = e.ry + pad, P = (u) => [e.x + rx * Math.cos(u) * Math.cos(a) - ry * Math.sin(u) * Math.sin(a), e.y + rx * Math.cos(u) * Math.sin(a) + ry * Math.sin(u) * Math.cos(a)];
  let d = ""; for (let i = 0; i <= 36; i++) { const [x, y] = P(i / 36 * Math.PI * 2); d += (i ? " L" : "M") + n2(x) + " " + n2(y); } return d + " Z"; };
const ovalOrgan52 = (e) => `<ellipse cx="${e.x}" cy="${e.y}" rx="${e.rx}" ry="${e.ry}" transform="rotate(${e.r} ${e.x} ${e.y})" fill="${ORG52.fill}" stroke="${ORG52.stroke}" stroke-width="5"/>`
  + `<ellipse cx="${n2(e.x - e.rx * .25)}" cy="${n2(e.y - e.ry * .35)}" rx="${n2(e.rx * .35)}" ry="${n2(e.ry * .22)}" transform="rotate(${e.r} ${e.x} ${e.y})" fill="${ORG52.hi}" opacity=".85"/>`;
function partsP52(sex) { const L = {};
  if (sex === "male") L.testes = TESTIS52.map(ovalOrgan52).join("");
  else { L.womb = `<g transform="translate(0 ${WOMB52_DY})"><path d="${WOMB52_D}" fill="${ORG52.fill}" stroke="${ORG52.stroke}" stroke-width="5" stroke-linejoin="round"/><path d="${WOMB52_IN}" fill="${ORG52.hi}" stroke="${ORG52.deep}" stroke-width="3"/></g>`;
    L.ovaries = OVARY52.map(ovalOrgan52).join(""); }
  return L; }
// the red-trace outlines (just outside each part)
const TRACE52 = { testes: TESTIS52.map((e) => ellPath52(e, 7)).join(" "), ovaries: OVARY52.map((e) => ellPath52(e, 7)).join(" "),
  womb: "M0 50 Q-22 48 -27 20 Q-31 -6 -53 -34 Q-76 -64 -63 -91 Q-48 -114 0 -112 Q48 -114 63 -91 Q76 -64 53 -34 Q31 -6 27 20 Q22 48 0 50 Z " };
// a part's label point (local): where its plain label line ends (on the body's left = the viewer's right, towards the labels)
const PARTPT52 = { testes: [34, 134], ovaries: [132, -72], womb: [28, 6] };

/* ---------------------------------------------------------------- the board ---------------------------------------------------------------- */
// the board on screen (the ZOOM IN! science board): x 70..990, y 190..1040; the body drawn at scale 1.55 with local y -60 at the board's middle
const BOARD52 = { x: 70, y: 190, w: 920, h: 850, k: 1.55, cy: -60 };
const boardMap52 = ([x, y]) => [BOARD52.x + BOARD52.w / 2 + BOARD52.k * x, BOARD52.y + BOARD52.h / 2 + BOARD52.k * (y - BOARD52.cy)];
const diagPt52 = (part) => boardMap52(PARTPT52[part]);
// o.lit = {testes, ovaries, womb} 0..1 (a soft yellow glow, breathing a little: nothing frozen); o.trace = {part: u 0..1} the red traces;
// o.head = false hides the heading; o.base the unlit parts' opacity (default 1)
function boardP52(t, sex, o = {}) { const B = BOARD52, Lt = o.lit || {}, Tr = o.trace || {}, lay = partsP52(sex), cx = B.x + B.w / 2, cy = B.y + B.h / 2;
  const clip = `<clipPath id="bdClip52${sex[0]}"><rect x="${B.x}" y="${B.y}" width="${B.w}" height="${B.h}" rx="34"/></clipPath>`;
  let body = trunkP52();
  for (const k of Object.keys(lay)) { const g = Lt[k] || 0;
    if (g > .02) body += `<g filter="url(#bdGlow)" opacity="${n2(g * (.75 + .2 * Math.sin(t * 3.1)))}">${lay[k].replace(/fill="#[0-9A-Fa-f]{6}"/g, 'fill="#FFE36E"').replace(/stroke="#[0-9A-Fa-f]{6}"/g, 'stroke="#FFE36E"')}</g>`;
    body += OP(o.base === undefined ? 1 : (g > .02 ? 1 : o.base), lay[k]); }
  let tr = ""; for (const k of Object.keys(Tr)) if (Tr[k] > 0 && TRACE52[k]) tr += redTrace(TRACE52[k], Tr[k], 7, B.k);
  const inner = `<g transform="translate(${n2(cx)} ${n2(cy)}) scale(${B.k}) translate(0 ${-B.cy})">${body}${tr}</g>`;
  const head = o.head === false ? "" : TF(cx, B.y - 62, 1, tpill(0, 0, sex === "male" ? "MALE REPRODUCTIVE SYSTEM" : "FEMALE REPRODUCTIVE SYSTEM", 40, "#fff", P.ink, { w: 900 }));
  return `<defs>${clip}</defs><g filter="url(#dropS)"><rect x="${B.x}" y="${B.y}" width="${B.w}" height="${B.h}" rx="34" fill="#FFFDF6"/></g>`
    + `<g clip-path="url(#bdClip52${sex[0]})"><rect x="${B.x}" y="${B.y}" width="${B.w}" height="${B.h}" fill="#F3F8FD"/>${inner}</g>`
    + `<rect x="${B.x}" y="${B.y}" width="${B.w}" height="${B.h}" rx="34" fill="none" stroke="${P.ink}" stroke-width="6"/>` + head; }

/* ---------------------------------------------------------------- the two reproductive cells ---------------------------------------------------------------- */
// a SPERM at (x, y) (the head's centre), scale k, swimming towards angle ang (degrees; 0 = to the right): an oval head, a short neck, a
// long tail that waves (t); col the head colour
function spermP52(t, x, y, k = 1, ang = 0, o = {}) { const ph = (o.ph || 0) + t * 9, n = 26, L = 230; let pts = [];
  for (let i = 0; i <= n; i++) { const u = i / n, xx = -40 - u * L, yy = Math.sin(ph - u * 7) * 16 * Math.min(1, u * 2.2); pts.push([xx, yy]); }
  const tail = curveThrough52(pts);
  return `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(ang)}) scale(${n2(k)})">`
    + `<path d="${tail}" stroke="${INK5}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="${tail}" stroke="${o.tail || "#BFE3FF"}" stroke-width="6" fill="none" stroke-linecap="round"/>`
    + `<path d="M-30 -9 L-46 -5 L-46 5 L-30 9Z" fill="${o.tail || "#BFE3FF"}" stroke="${INK5}" stroke-width="4" stroke-linejoin="round"/>`
    + `<ellipse cx="0" cy="0" rx="34" ry="24" fill="${o.col || "#E8F4FF"}" stroke="${INK5}" stroke-width="5"/><ellipse cx="-8" cy="-8" rx="12" ry="7" fill="#fff" opacity=".9"/></g>`; }
// an EGG at (x, y), radius r: a large round cell, a soft clear outer layer, a faint inner glow (no cell parts named or drawn in detail)
function eggP52(t, x, y, r, o = {}) { const b = 1 + .012 * Math.sin(t * 2.2 + (o.ph || 0));
  return `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(b)})"><circle r="${n2(r * 1.12)}" fill="#FFF4D8" opacity=".75" stroke="#E9C77A" stroke-width="${n2(Math.max(3, r * .03))}"/>`
    + `<circle r="${n2(r)}" fill="url(#egg52)" stroke="${INK5}" stroke-width="${n2(Math.max(4, r * .045))}"/><ellipse cx="${n2(-r * .32)}" cy="${n2(-r * .36)}" rx="${n2(r * .24)}" ry="${n2(r * .14)}" fill="#fff" opacity=".8"/></g>`; }
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + `<radialGradient id="egg52" cx=".42" cy=".38" r=".75"><stop offset="0" stop-color="#FFF3C4"/><stop offset=".7" stop-color="#FFD98A"/><stop offset="1" stop-color="#F2B85A"/></radialGradient>`)(window.XDEFSE4C);
// one cell big in a circle beside the diagram (shots 18 and 22): a white disc with an ink ring
function cellDisc52(t, kind, x, y, r) { const inner = kind === "sperm" ? spermP52(t, x + r * .4, y + 4, r / 230 * 1.4, 0) : eggP52(t, x, y, r * .62);
  const id = `cd52${kind}`;
  return `<defs><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath></defs><g filter="url(#dropS)"><circle cx="${x}" cy="${y}" r="${r + 8}" fill="${P.ink}"/></g>`
    + `<circle cx="${x}" cy="${y}" r="${r}" fill="#EEF7FF"/><g clip-path="url(#${id})">${inner}</g>`; }

/* ================================================================ THE REST OF THE EPISODE'S CODE ART (1 Dec, after the teacher's OK) ================================================================
   kitchen52 (BG): a home kitchen by day (a tiled wall, a window with HDB blocks, cabinets, the counter top at y 740, the fridge at the left);
   tray52: a pulp tray of ten shop eggs, a small blue-check towel tucked round them; lamp52: a desk lamp, its warm light on the tray (o.on 0..1);
   note52: Pip's notebook with a chick doodle; fridgeOpen52: the fridge open, an egg shelf (o.tray 0..1 slides the tray in);
   henHouse52: the farm (BG farm) with brown hens and a tray of eggs on straw; rooster52: a plain dashed rooster outline (NO ROOSTER);
   heatLamp52: a hanging warm lamp over a tray; cardPic52: the three card pictures; cellsBoard52: the two labelled circles;
   microBG52: the plain soft micro-world (no body drawn); swimSperms52: many sperms swimming to the egg, one fuses (a gentle glow ring);
   timeStrip52: WEEKS -> ABOUT 9 MONTHS (no picture of a baby); easelM52: Momo's MY NOTES easel; sciBoard52: the small science board at the farm. */
const INK52 = "#2B2147";
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + `<linearGradient id="k52Wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF7E8"/><stop offset="1" stop-color="#F6E7CC"/></linearGradient>`
  + `<linearGradient id="k52Sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8CCBFF"/><stop offset=".7" stop-color="#D2EDFF"/><stop offset="1" stop-color="#FFF4DA"/></linearGradient>`
  + `<linearGradient id="k52Top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9E4DC"/><stop offset="1" stop-color="#CFC7BA"/></linearGradient>`
  + `<linearGradient id="k52Cab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FCFC2"/><stop offset="1" stop-color="#58AFA2"/></linearGradient>`
  + `<linearGradient id="k52Fr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FDFEFF"/><stop offset=".6" stop-color="#E8EEF5"/><stop offset="1" stop-color="#CDD6E2"/></linearGradient>`
  + `<radialGradient id="k52Glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE7A0" stop-opacity=".85"/><stop offset=".55" stop-color="#FFD36B" stop-opacity=".35"/><stop offset="1" stop-color="#FFC24A" stop-opacity="0"/></radialGradient>`
  + `<linearGradient id="k52Pulp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9CBB2"/><stop offset="1" stop-color="#B8A88C"/></linearGradient>`
  + `<linearGradient id="k52Shop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6DEC0"/><stop offset="1" stop-color="#D9AE80"/></linearGradient>`
  + `<radialGradient id="m52Bg" cx=".5" cy=".45" r=".8"><stop offset="0" stop-color="#FFF1E6"/><stop offset=".55" stop-color="#F7D4DD"/><stop offset="1" stop-color="#C9B6E4"/></radialGradient>`
  + `<radialGradient id="m52Deep" cx=".62" cy=".5" r=".85"><stop offset="0" stop-color="#7A5BC4"/><stop offset=".55" stop-color="#43307E"/><stop offset="1" stop-color="#21184A"/></radialGradient>`
  + `<radialGradient id="m52Floor" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".75"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>`)(window.XDEFSE4C);

/* ---- the kitchen (world coordinates = screen coordinates, the bake margin -192..2112 x -108..1188) ---- */
const K52 = { top: 740, fr: [-150, 380], win: [820, 150, 700, 380] };
BG.kitchen52 = () => { let tiles = ""; for (let x = 400; x <= 2112; x += 80) tiles += `<path d="M${x} 520 V700" stroke="#E9DCC4" stroke-width="3"/>`; for (let y = 540; y < 700; y += 60) tiles += `<path d="M400 ${y} H2112" stroke="#E9DCC4" stroke-width="3"/>`;
  const [wx, wy, ww, wh] = K52.win;
  let s = `<rect x="-192" y="-108" width="2304" height="1296" fill="url(#k52Wall)"/><rect x="400" y="520" width="1712" height="190" fill="#FBF3E2"/>${tiles}`;
  s += `<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="url(#k52Sky)"/><g fill="#fff" opacity=".85"><ellipse cx="${wx + 170}" cy="${wy + 70}" rx="110" ry="22"/><ellipse cx="${wx + 520}" cy="${wy + 50}" rx="120" ry="24"/></g>`
    + `<g opacity=".75">${[[wx + 40, 210, "#EDE4F4"], [wx + 250, 170, "#E4EEF6"], [wx + 470, 230, "#F4EBDD"]].map(([x, h, c]) => `<rect x="${x}" y="${wy + wh - h}" width="170" height="${h}" fill="${c}" stroke="#B9AFC8" stroke-width="3"/>` + [...Array(Math.floor(h / 40))].map((_, j) => `<path d="M${x + 14} ${wy + wh - h + 26 + j * 40} H${x + 156}" stroke="#B9AFC8" stroke-width="5" stroke-dasharray="22 12"/>`).join("")).join("")}</g>`
    + `<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="none" stroke="#FFFFFF" stroke-width="22"/><path d="M${wx + ww / 2} ${wy} V${wy + wh}" stroke="#fff" stroke-width="16"/><rect x="${wx - 30}" y="${wy + wh + 6}" width="${ww + 60}" height="22" rx="8" fill="#EFE6D6"/>`;
  s += `<rect x="440" y="40" width="330" height="330" rx="12" fill="url(#k52Cab)" stroke="#3F8F84" stroke-width="5"/><path d="M605 48 V362" stroke="#3F8F84" stroke-width="5"/><rect x="580" y="250" width="12" height="60" rx="6" fill="#E8EEF3"/><rect x="618" y="250" width="12" height="60" rx="6" fill="#E8EEF3"/>`
    + `<rect x="1580" y="40" width="540" height="330" rx="12" fill="url(#k52Cab)" stroke="#3F8F84" stroke-width="5"/><path d="M1850 48 V362" stroke="#3F8F84" stroke-width="5"/><rect x="1826" y="250" width="12" height="60" rx="6" fill="#E8EEF3"/><rect x="1862" y="250" width="12" height="60" rx="6" fill="#E8EEF3"/>`;
  // the counter: the top (back edge 700, front lip 740-772), the base cabinets below
  s += `<path d="M380 700 H2112 V740 H380Z" fill="#DCD5C9"/><rect x="380" y="740" width="1732" height="34" fill="url(#k52Top)" stroke="#A39B8C" stroke-width="4"/>`
    + `<rect x="390" y="774" width="1722" height="240" fill="url(#k52Cab)"/>` + [600, 860, 1120, 1380, 1640, 1900].map((x) => `<rect x="${x - 120}" y="792" width="236" height="200" rx="10" fill="none" stroke="#3F8F84" stroke-width="5"/><rect x="${x - 50}" y="812" width="100" height="12" rx="6" fill="#E8EEF3"/>`).join("")
    + `<rect x="-192" y="1010" width="2304" height="178" fill="#D8C2A0"/><path d="M-192 1010 H2112" stroke="#A88E6A" stroke-width="6"/>` + [1060, 1120].map((y) => `<path d="M-192 ${y} H2112" stroke="#B9A07C" stroke-width="3" opacity=".6"/>`).join("") + [...Array(13)].map((_, i) => `<path d="M${-192 + i * 200} 1010 L${-292 + i * 220} 1188" stroke="#B9A07C" stroke-width="3" opacity=".5"/>`).join("");
  // the fridge at the left (two doors, magnets)
  const [f0, f1] = K52.fr;
  s += `<rect x="${f0}" y="110" width="${f1 - f0}" height="900" rx="26" fill="url(#k52Fr)" stroke="#9AA6B6" stroke-width="6"/><path d="M${f0} 430 H${f1}" stroke="#9AA6B6" stroke-width="6"/>`
    + `<rect x="${f1 - 50}" y="250" width="16" height="130" rx="8" fill="#B8C3D0"/><rect x="${f1 - 50}" y="480" width="16" height="200" rx="8" fill="#B8C3D0"/>`
    + [[80, 520, "#FF6F61"], [170, 560, "#FFC83A"], [110, 640, "#3A8DFF"], [230, 610, "#43BF6C"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="22" fill="${c}"/><circle cx="${x - 7}" cy="${y - 7}" r="7" fill="#fff" opacity=".5"/>`).join("");
  return s; };

/* ---- the egg tray (origin = the tray's bottom centre on the counter; 2 rows x 5 eggs; k scale) ---- */
// o.towel 0..1 (the small blue-check towel tucked round), o.warm 0..1 (a warm tint on the eggs)
function shopEgg52(x, y, r = 30, warm = 0) { return `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(r)}" ry="${n2(r * 1.25)}" fill="url(#k52Shop)" stroke="#9C7448" stroke-width="4"/>`
  + `<ellipse cx="${n2(x - r * .32)}" cy="${n2(y - r * .45)}" rx="${n2(r * .24)}" ry="${n2(r * .36)}" fill="#fff" opacity=".6"/>` + (warm > .02 ? `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(r)}" ry="${n2(r * 1.25)}" fill="#FFB84A" opacity="${n2(.18 * warm)}"/>` : ""); }
function tray52(t, o = {}) { const warm = o.warm || 0, tw_ = 380; let s = "";
  s += `<ellipse cx="0" cy="4" rx="210" ry="16" fill="${INK52}" opacity=".18"/>`;
  s += `<path d="M-190 0 L-200 -54 Q-200 -64 -188 -64 H188 Q200 -64 200 -54 L190 0Z" fill="url(#k52Pulp)" stroke="#8F7E62" stroke-width="5" stroke-linejoin="round"/>`;
  const xs = [-152, -76, 0, 76, 152];
  for (const x of xs) s += shopEgg52(x, -92, 30, warm);           // the back row (higher)
  s += `<path d="M-196 -40 Q-150 -66 -114 -40 Q-76 -66 -38 -40 Q0 -66 38 -40 Q76 -66 114 -40 Q150 -66 196 -40 L190 0 H-190Z" fill="url(#k52Pulp)" stroke="#8F7E62" stroke-width="4" stroke-linejoin="round"/>`;
  for (const x of xs) s += shopEgg52(x, -58, 31, warm);           // the front row
  s += `<path d="M-200 -30 Q-150 -8 -114 -30 Q-76 -8 -38 -30 Q0 -8 38 -30 Q76 -8 114 -30 Q150 -8 200 -30 L192 0 H-192Z" fill="url(#k52Pulp)" stroke="#8F7E62" stroke-width="4" stroke-linejoin="round"/>`;
  if ((o.towel === undefined ? 1 : o.towel) > .02) { const id = e22id("tw52");
    s += `<pattern id="${id}" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="#F4FAFF"/><rect width="14" height="28" fill="#8EC3EE" opacity=".55"/><rect width="28" height="14" fill="#8EC3EE" opacity=".55"/></pattern>`
      + `<path d="M-232 4 Q-240 -60 -206 -96 Q-196 -60 -184 -30 Q-120 -18 -60 -20 Q0 -16 60 -20 Q120 -18 184 -30 Q196 -60 206 -96 Q240 -60 232 4 Q0 22 -232 4Z" fill="url(#${id})" stroke="#4F86B8" stroke-width="5" stroke-linejoin="round"/>`
      + `<path d="M-206 -96 Q-196 -60 -184 -30 M206 -96 Q196 -60 184 -30" stroke="#4F86B8" stroke-width="4" fill="none"/>`; }
  return s; }

/* ---- the desk lamp (origin = the base's centre on the counter; it shines down to its right at about (+250, -10)) ---- */
function lamp52(t, o = {}) { const on = o.on === undefined ? 1 : o.on, fl = 1 + .03 * Math.sin(t * 7) * on;
  let s = "";
  if (on > .02) s += `<g opacity="${n2(on * fl)}"><path d="M196 -330 L60 -20 Q240 30 470 -20 L300 -330Z" fill="#FFE29A" opacity=".35"/><ellipse cx="260" cy="-30" rx="250" ry="70" fill="url(#k52Glow)"/></g>`;
  s += `<ellipse cx="0" cy="0" rx="92" ry="20" fill="#3D3A52"/><rect x="-92" y="-22" width="184" height="22" rx="10" fill="#4C4866"/><circle cx="56" cy="-12" r="11" fill="${on > .5 ? "#FFC83A" : "#9A97AE"}" stroke="#2B2147" stroke-width="3"/>`
    + `<path d="M0 -20 L-40 -250 L200 -330" stroke="#4C4866" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-40" cy="-250" r="16" fill="#3D3A52"/>`
    + `<g transform="translate(220 -336) rotate(28)"><path d="M-60 -10 L60 -10 L96 90 L-96 90Z" fill="#E8556B" stroke="#A8304A" stroke-width="6" stroke-linejoin="round"/><ellipse cx="0" cy="90" rx="96" ry="18" fill="${on > .5 ? "#FFF3C4" : "#C9C2D6"}" stroke="#A8304A" stroke-width="5"/><rect x="-30" y="-36" width="60" height="30" rx="10" fill="#C23B55"/></g>`;
  return s; }
// Pip's notebook with a chick doodle (origin = its bottom centre)
const note52 = () => `<ellipse cx="0" cy="4" rx="150" ry="12" fill="${INK52}" opacity=".15"/><path d="M-150 0 L-130 -90 L130 -90 L150 0Z" fill="#FFFDF6" stroke="#8E86A8" stroke-width="4" stroke-linejoin="round"/><path d="M0 -90 V0" stroke="#C9C2D6" stroke-width="4"/>`
  + `<g transform="translate(66 -16) scale(.62)">${chick({ wet: 0 })}</g><path d="M-120 -66 H-24 M-124 -48 H-28 M-128 -30 H-32" stroke="#B9B3CC" stroke-width="4"/>` + `<text x="-118" y="-12" font-family="Fredoka" font-weight="700" font-size="22" fill="#E36A12">10 DAYS?</text>`;

/* ---- the fridge open (a screen-space panel: the fridge's inside at x0..x1, y0..y1); o.tray 0..1 slides the egg tray onto the middle shelf ---- */
function fridgeOpen52(t, x0, y0, w, h, o = {}) { let s = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="24" fill="#EAF4FB" stroke="#9AA6B6" stroke-width="7"/><rect x="${x0 + 18}" y="${y0 + 18}" width="${w - 36}" height="${h - 36}" rx="14" fill="#F8FCFF"/>`;
  s += `<rect x="${x0 + 18}" y="${y0 + 18}" width="${w - 36}" height="40" fill="#FFFBE0" opacity=".8"/>`;
  for (const f of [.36, .66]) s += `<rect x="${x0 + 18}" y="${n2(y0 + h * f)}" width="${w - 36}" height="14" fill="#CFE6F5" stroke="#9AB8CC" stroke-width="3"/>`;
  s += `<g transform="translate(${x0 + w * .3} ${n2(y0 + h * .36)}) scale(.55)"><rect x="-60" y="-150" width="120" height="150" rx="16" fill="#FFFFFF" stroke="#9AA6B6" stroke-width="5"/><rect x="-60" y="-110" width="120" height="50" fill="#3A8DFF"/></g>`
    + `<g transform="translate(${x0 + w * .72} ${n2(y0 + h * .36)}) scale(.55)"><ellipse cx="0" cy="-60" rx="80" ry="60" fill="#FF8FB1" stroke="#C2185B" stroke-width="5"/></g>`
    + `<g transform="translate(${x0 + w * .5} ${n2(y0 + h * .94)}) scale(.6)"><rect x="-180" y="-120" width="360" height="120" rx="20" fill="#C9F0D2" stroke="#4FA23A" stroke-width="5"/></g>`;
  const u = eio(clamp(o.tray === undefined ? 1 : o.tray)), tx = x0 + w * .5 + (1 - u) * 520, ty = y0 + h * .66;
  s += `<g transform="translate(${n2(tx)} ${n2(ty)}) scale(${n2(w / 520)})">${tray52(t, { towel: 0 })}</g>`;
  return s; }

/* ---- the farm: hens and a tray of eggs on straw; a plain dashed rooster outline for NO ROOSTER ---- */
function rooster52() { return `<g fill="none" stroke="#6E6688" stroke-width="7" stroke-dasharray="16 10" stroke-linejoin="round" stroke-linecap="round">`
  + `<path d="M-110 -110 Q-200 -260 -150 -300 Q-120 -250 -96 -200 Q-140 -330 -70 -330 Q-80 -260 -60 -190"/>`
  + `<path d="M-100 -90 Q-100 -20 -10 -20 H40 Q110 -26 110 -120 Q110 -170 70 -190 Q40 -150 -20 -150 Q-90 -150 -100 -90Z"/>`
  + `<circle cx="86" cy="-226" r="42"/><path d="M60 -264 q4 -36 20 -12 q8 -36 24 -6 q18 -24 18 12"/><path d="M124 -230 l36 10 l-36 12"/><path d="M90 -184 q4 26 -8 40"/>`
  + `<path d="M-14 -20 V24 l-16 8 M-14 24 l14 8 M34 -20 V24 l-16 8 M34 24 l14 8"/></g>`; }
function strawBed52(w = 520) { const r = rndm(9); let s = `<ellipse cx="0" cy="0" rx="${w / 2}" ry="44" fill="#E2BD5C"/>`;
  for (let i = 0; i < 70; i++) { const x = (r() - .5) * w, a = -50 + r() * 100, h = 20 + r() * 40; s += `<path d="M${n2(x)} ${n2(10 - r() * 30)} l${n2(a * .4)} ${n2(-h)}" stroke="${i % 3 ? "#C9A040" : "#F7E3A0"}" stroke-width="4" stroke-linecap="round"/>`; }
  return s; }
// a hanging warm lamp (origin = the cord's top) over a tray of eggs (the farm); on 0..1
function heatLamp52(t, len = 300, on = 1) { const fl = 1 + .04 * Math.sin(t * 6);
  return (on > .02 ? `<g opacity="${n2(on * fl)}"><path d="M-40 ${len + 60} L-260 ${len + 470} Q0 ${len + 520} 260 ${len + 470} L40 ${len + 60}Z" fill="#FFD27A" opacity=".28"/><ellipse cx="0" cy="${len + 470}" rx="300" ry="60" fill="url(#k52Glow)"/></g>` : "")
    + `<path d="M0 0 V${len}" stroke="#3D3A52" stroke-width="6"/><path d="M-70 ${len + 70} Q-70 ${len} 0 ${len} Q70 ${len} 70 ${len + 70}Z" fill="#B23A48" stroke="#7E2232" stroke-width="5"/><ellipse cx="0" cy="${len + 70}" rx="54" ry="16" fill="${on > .5 ? "#FFE9A8" : "#C9C2D6"}"/>`; }
// the hen house insert: the farm set (BG farm), brown hens, a tray of eggs on straw
function henHouse52(t, o = {}) { let s = bg("farm");
  s += TF(960, 900, 1.1, strawBed52(760));
  s += TF(760, 905, 1.15, tray52(t, { towel: 0 }));
  const hp = [[330, 960, .95, 0], [1250, 930, .85, 1.3], [1600, 990, 1.0, 2.1]];
  for (const [x, y, k, ph] of hp) { const pk = Math.max(0, Math.sin(t * 1.6 + ph)) ** 6; s += TF(x, y, x > 960 ? -k : k, hen({ bob: pk }), 0, k); }   // the hens peck now and then (nothing frozen); the right two face left
  return s; }

/* ---- the three card pictures (a 440 x 320 window centred at 0, 0) ---- */
function cardPic52(t, n) { let s = `<rect x="-220" y="-160" width="440" height="320" fill="${["#FFF3D8", "#FFE9C2", "#EAF3FF"][n - 1]}"/>` + TF(0, 150, .8, strawBed52(560));
  if (n === 1) { s += TF(0, 120, .78, tray52(t, { towel: 0 })); }
  if (n === 2) { s += TF(-30, -150, .5, heatLamp52(t, 60, 1)) + TF(-40, 112, .62, tray52(t, { towel: 0, warm: 1 })) + TF(140, 120, .8, chick({ wet: 0 })) + TF(-180, 124, .7, chick({ wet: 0 })); }
  if (n === 3) { s += TF(-120, 96, .9, `<ellipse cx="0" cy="0" rx="30" ry="39" fill="url(#k52Shop)" stroke="#9C7448" stroke-width="4"/>`) + TF(-50, 104, .9, `<ellipse cx="0" cy="0" rx="30" ry="39" fill="url(#k52Shop)" stroke="#9C7448" stroke-width="4"/>`)
      + TF(80, 50, 2.0, hatching(.9)) ; }
  return s; }

/* ---- the two special cells: two labelled circles (x positions, y, radius) ---- */
function cellsBoard52(t, o = {}) { const y = o.y || 600, R = o.R || 230, xs = o.xs || [560, 1360], lab = o.lab === undefined ? 1 : o.lab;
  let s = "";
  xs.forEach((x, i) => { s += `<g filter="url(#dropS)"><circle cx="${x}" cy="${y}" r="${R + 8}" fill="${INK52}"/></g><circle cx="${x}" cy="${y}" r="${R}" fill="${i ? "#FFF6E6" : "#EEF7FF"}"/>`;
    const id = e22id("cb52"); s += `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${R}"/></clipPath><g clip-path="url(#${id})">` + (i ? eggP52(t, x, y, R * .6) : spermP52(t, x + R * .38, y, R / 230 * 1.2, 0)) + `</g>`; });
  if (lab) s += partTag(t, o.l0 === undefined ? -9 : o.l0, xs[0], y + R + 90, "MALE REPRODUCTIVE CELL", "", "#1F5FD0", undefined, undefined, { size: 40 })
    + partTag(t, o.l1 === undefined ? -9 : o.l1, xs[1], y + R + 90, "FEMALE REPRODUCTIVE CELL", "", "#B0306A", undefined, undefined, { size: 40 });
  return s; }
// the small science board at the farm (origin = its feet): a whiteboard on a stand with the two circles drawn small
function sciBoard52(t) { return `<ellipse cx="0" cy="4" rx="200" ry="14" fill="${INK52}" opacity=".2"/><path d="M-150 0 L-110 -420 M150 0 L110 -420" stroke="#8A5A36" stroke-width="14" stroke-linecap="round"/>`
  + `<g filter="url(#drop)"><rect x="-230" y="-600" width="460" height="330" rx="16" fill="#FFFFFF" stroke="#7E8AA0" stroke-width="10"/></g>`
  + `<circle cx="-100" cy="-440" r="80" fill="#EEF7FF" stroke="${INK52}" stroke-width="6"/><circle cx="100" cy="-440" r="80" fill="#FFF6E6" stroke="${INK52}" stroke-width="6"/>`
  + `<g transform="translate(-100 -440)">${spermP52(t, 26, 0, .28, 0)}</g>` + eggP52(t, 100, -440, 46) + `<path d="M-200 -300 H200" stroke="#C9C2D6" stroke-width="5"/>`; }
const SCIB_SCREEN = (x, y, k) => [x, y - 440 * k];   // the board's middle on screen (the dive's point)

/* ---- the plain soft micro-world (no body drawn): a soft glow, floating soft dots, a pale glowing floor to stand on ---- */
// o.tone "deep" (a deep violet field: two neighbouring ride shots must not read as one picture, the hold check) or the default soft pink
function microBG52(t, o = {}) { let s = o.tone === "deep" ? `<rect width="1920" height="1080" fill="url(#m52Deep)"/>` : `<rect width="1920" height="1080" fill="url(#m52Bg)"/>`;
  for (let i = 0; i < 26; i++) { const x = (hash(i, 3) * 2200 - 140 + t * (8 + 10 * hash(i, 4))) % 2200 - 140, y = 60 + hash(i, 5) * 760 + 14 * Math.sin(t * .8 + i), r = 10 + 38 * hash(i, 6);
    s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="#fff" opacity="${n2(.12 + .2 * hash(i, 7))}"/>`; }
  if (o.floor !== false) s += `<ellipse cx="960" cy="${o.fy || 1010}" rx="1200" ry="150" fill="url(#m52Floor)"/>`;
  return s; }
// sperms swimming in from the left towards the egg at (ex, ey) radius er. u = 0..1 (their swim); join = the time the one sperm fuses (seconds,
// -1 = not yet); n sperms. They never cross the egg: each stops at the egg's edge; after join the others slow, turn and fade away.
function swimSperms52(t, ex, ey, er, o = {}) { const n = o.n || 14, u = clamp(o.u || 0), j = o.join === undefined ? -1 : o.join, k = o.k || .5; let s = "";
  for (let i = 0; i < n; i++) { const one = i === 0, a0 = (-.55 + 1.1 * hash(i, 21)) * (one ? 0 : 1), sx = -300 - 900 * hash(i, 22), sy = ey + (hash(i, 23) - .5) * 900;
    const tx = ex - Math.cos(a0) * (er + 60 * k * 4.2), ty = ey - Math.sin(a0) * (er + 60 * k * 4.2), ui = eio(clamp(u * (1.1 + .5 * hash(i, 24)) - .1 * hash(i, 25)));
    let x = lerp(sx, tx, ui), y = lerp(sy, ty, ui) + 26 * Math.sin(t * 2.2 + i) * (1 - ui), ang = Math.atan2(ty - sy, tx - sx) * 180 / Math.PI, op = 1;
    if (j >= 0 && t > j) { if (one) { const v = clamp((t - j) / .7); x = lerp(tx, ex - Math.cos(a0) * er * .98, v); y = lerp(ty, ey - Math.sin(a0) * er * .98, v); op = 1 - clamp((t - j - .8) / .6); }
      else { const v = clamp((t - j) / 1.4); op = 1 - v; x -= 120 * v; } }
    if (op > .01) s += OP(op, spermP52(t, x, y, k, ang, { ph: i })); }
  return s; }
// the gentle glow ring when the one sperm fuses (seconds since)
const fuseRing52 = (t, t0, x, y, r) => { if (t < t0) return ""; const u = t - t0, k = clamp(u / 1.4);
  return `<circle cx="${x}" cy="${y}" r="${n2(r * (1.02 + .3 * k))}" fill="none" stroke="#FFF6C8" stroke-width="${n2(18 * (1 - k) + 4)}" opacity="${n2(.9 * (1 - k) + .25)}"/>`
    + `<circle cx="${x}" cy="${y}" r="${n2(r * 1.04)}" fill="none" stroke="#FFD36B" stroke-width="8" opacity="${n2(.5 + .3 * Math.sin(u * 3))}"/>`; };

/* ---- the time strip: WEEKS -> ABOUT 9 MONTHS (a ribbon with nine month marks filling; no picture of a baby) ---- */
function timeStrip52(t, x, y, w, u) { const e = clamp(u); let s = `<g filter="url(#dropS)"><rect x="${x}" y="${y - 40}" width="${w}" height="80" rx="40" fill="#FFFDF6" stroke="${INK52}" stroke-width="6"/></g>`;
  s += `<rect x="${x + 10}" y="${y - 30}" width="${n2((w - 20) * e)}" height="60" rx="30" fill="#F9A8C0"/>`;
  for (let i = 1; i <= 9; i++) { const xx = x + 10 + (w - 20) * i / 9; s += `<circle cx="${n2(xx - (w - 20) / 18)}" cy="${y}" r="10" fill="${e >= i / 9 - .02 ? "#B0306A" : "#D9D2E6"}"/>`; }
  return s + T(x + 40, y - 70, "WEEKS", 40, INK52, { a: "start" }) + T(x + w - 20, y - 70, "ABOUT 9 MONTHS", 40, "#B0306A", { a: "end" }) + `<path d="M${x + 210} ${y - 82} H${x + w - 380}" stroke="${INK52}" stroke-width="6" stroke-linecap="round"/><path d="M${x + w - 396} ${y - 96} l18 14 l-18 14" stroke="${INK52}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; }

/* ---- Momo's MY NOTES easel (as easelP51; origin = the easel's feet): line 1 a small sperm and a small egg, line 2 the mistake (a small
   stomach) cross-fading to the fix (the small female outline's womb ringed) ---- */
function easelM52(t, o = {}) { const lit = o.lit || [0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK51, z = NTS51) => `<text x="${n2(x)}" y="${y}" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  if (lit[0] > .02) s += `<rect x="-728" y="-800" width="1180" height="150" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[0])}"/>`;
  s += `<circle cx="-694" cy="-746" r="28" fill="#4FA23A"/>` + T(-694, -733, "1", 38, "#fff") + row(NX51, -730, "Testes produce sperms, and") + row(NX51, -668, "ovaries produce eggs.") + `<path d="M-720 -636 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  if (lit[1] > .02) s += `<rect x="-728" y="-622" width="1180" height="150" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[1])}"/>`;
  const pre = "The fertilised egg develops", wrong = "in the mother's stomach.", ww = tw(wrong, NTS51, 700, FAM22);
  s += `<circle cx="-694" cy="-570" r="28" fill="#4FA23A"/>` + T(-694, -557, "2", 38, "#fff") + row(NX51, -554, pre) + row(NX51, -492, wrong, st > .5 ? "#8E86A8" : INK51);
  if (st > .02) s += `<path d="M${NX51 - 6} -508 H${n2(NX51 - 6 + (ww + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const z = NTS51 - 2, f1 = "The fertilised egg develops", f2 = "in the womb.", w1 = tw(f1, z, 700, FAM22), w2 = tw(f2, z, 700, FAM22), cid = e22id("nfx52"), u1 = clamp(fx * 1.9), u2 = clamp(fx * 1.9 - .9);
    s += `<clipPath id="${cid}a"><rect x="${NX51 - 40}" y="-466" width="${n2(u1 * (w1 + 60))}" height="70"/></clipPath><clipPath id="${cid}b"><rect x="${NX51 - 40}" y="-402" width="${n2(u2 * (w2 + 60))}" height="70"/></clipPath>`
      + `<g clip-path="url(#${cid}a)"><text x="${NX51}" y="-418" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="#1F8A4C">${esc(f1)}</text><path d="M${NX51 - 30} -460 l14 -16 l14 16" stroke="#1F8A4C" stroke-width="6" fill="none" stroke-linecap="round"/></g>`
      + `<g clip-path="url(#${cid}b)"><text x="${NX51}" y="-356" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="#1F8A4C">${esc(f2)}</text></g>`; }
  s += `<path d="M-720 -330 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  // the doodles: line 1 a small sperm and a small egg; line 2 a small stomach (the mistake) -> the small female outline, the womb ringed (the fix)
  s += `<g transform="translate(560 -720)">${spermP52(t, -40, 0, .26, 0)}${eggP52(t, 90, 0, 44)}</g>`;
  const sw = clamp((fx - .3) / .5);
  s += OP(1 - sw, T(540, -370, "stomach", 30, "#B5523A")) + OP(sw, T(540, -330, "womb", 30, "#1F8A4C"));
  s += OP(1 - sw, `<g transform="translate(540 -470) scale(1.1)"><path d="M-40 -60 Q-20 -90 30 -80 Q90 -66 96 -10 Q100 46 50 60 Q10 70 -14 44 Q-26 30 -18 14 Q-6 -2 18 -6 Q30 -20 20 -36 Q8 -52 -16 -48 Q-34 -44 -40 -60Z" fill="#F6B39A" stroke="#B5523A" stroke-width="6"/></g>`);
  s += OP(sw, `<g transform="translate(540 -410) scale(.42)"><path d="${TRUNK52_D}" fill="#EAF2FB" stroke="${INK52}" stroke-width="10" transform="translate(0 0)" clip-path="none"/><g transform="translate(0 ${WOMB52_DY})"><path d="${WOMB52_D}" fill="${ORG52.fill}" stroke="${ORG52.stroke}" stroke-width="8"/></g>${OVARY52.map(ovalOrgan52).join("")}<path d="${TRACE52.womb}" fill="none" stroke="#1F8A4C" stroke-width="12"/></g>`);
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK51}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="740" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="100" rx="18" fill="#DCEBFF"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -858, "MY NOTES", 58, "#FF7A2F", { a: "start", ls: 5 }) + s; }
