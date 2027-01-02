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
