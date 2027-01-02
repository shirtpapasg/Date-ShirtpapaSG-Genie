// p6e10art.js: the code art of P6 EP10 Explained "How High Can the Skateboarder Go? Energy on a Ramp" (2 Jan 2027). Loaded after p6e09art.js;
// every top-level name ends in 910. EP9's art style: flat shapes, a dark ink outline, soft drop shadows, plain label lines (no arrowheads on
// labels), the red trace for a comparison. THE SCIENCE (kept by every state function here): at the top of the ramp she is still and has the
// MOST gravitational potential energy; going down it is converted to kinetic energy; she is fastest at the bottom; going up kinetic energy is
// converted back to gravitational potential energy; some is converted to heat and sound on the way, so with no push she stops LOWER (180 cm)
// than she began (200 cm). Energy is converted: never "lost", "used up" or "made".
// DRAWING RULES (teacher, 23 Dec 2026): no stretched arms (every arm here has one fixed upper-arm and forearm length and bends only at the
// elbow); a person who moves faces the way they go (the skateboarder is drawn side-on and flips with her direction; the girl slides feet
// first, facing down the slide); nobody stands in the path of a marble, a car or the board. SAFETY: the skateboarder wears a helmet, knee pads
// and elbow pads in every drawing.
const INK910 = "#2B2147", SKIN910 = "#F2C49B", RED910 = "#E1251B", GPE910 = "#1F8A4C", KE910 = "#2F6FD6", HEAT910 = "#E8473B", SND910 = "#8B5CF6";
const h910 = (i, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const lab910 = (x, y, txt, size = 40, fill = "#fff", ink = INK910) => `<g data-lab="1">${tpill(x, y, txt, size, fill, ink, { w: 700 })}</g>`;
// a plain label line (no arrowhead) from a label to the thing it names
const lead910 = (x0, y0, x1, y1) => `<path d="M${n2(x0)} ${n2(y0)} L${n2(x1)} ${n2(y1)}" stroke="${INK910}" stroke-width="5" stroke-linecap="round"/><circle cx="${n2(x1)}" cy="${n2(y1)}" r="8" fill="${INK910}"/>`;

/* ---------------------------------------------------------------- people (code art, side-on) ---------------------------------------------------------------- */
// a two-bone limb with FIXED lengths (so it can never stretch): from (x,y), upper length a at angle A (deg, 0 = straight down, + = forwards),
// lower length b at angle B. Returns the svg and the joint and end points.
function limb910(x, y, a, A, b, B, col, w) { const r = Math.PI / 180, jx = x + a * Math.sin(A * r), jy = y + a * Math.cos(A * r), ex = jx + b * Math.sin(B * r), ey = jy + b * Math.cos(B * r);
  return { s: `<path d="M${n2(x)} ${n2(y)} L${n2(jx)} ${n2(jy)} L${n2(ex)} ${n2(ey)}" stroke="${INK910}" stroke-width="${w + 8}" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M${n2(x)} ${n2(y)} L${n2(jx)} ${n2(jy)} L${n2(ex)} ${n2(ey)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`, j: [jx, jy], e: [ex, ey] }; }
const pad910 = (p, r = 15) => `<circle cx="${n2(p[0])}" cy="${n2(p[1])}" r="${r}" fill="${P.sun}" stroke="${INK910}" stroke-width="5"/><circle cx="${n2(p[0])}" cy="${n2(p[1])}" r="${n2(r * .4)}" fill="#fff" opacity=".7"/>`;
// THE SKATEBOARDER: side-on, facing RIGHT (the caller mirrors her to face left). Origin: the middle of the board, on the ground. About 280
// tall. o.c 0..1 her crouch (0 standing on the deck, 1 riding low); o.rot the wheels' turn (deg); o.lean the arms' balance sway (deg).
// A helmet, two knee pads and two elbow pads, always.
function skater910(t, o = {}) { const c = clamp(o.c === undefined ? .6 : o.c), rot = o.rot || 0, sw = o.lean || 0;
  const wheel = (x) => `<circle cx="${x}" cy="-13" r="13" fill="#FFE27A" stroke="${INK910}" stroke-width="5"/><path d="M${x} -13 l${n2(9 * Math.cos(rot * Math.PI / 180))} ${n2(9 * Math.sin(rot * Math.PI / 180))}" stroke="${INK910}" stroke-width="4" stroke-linecap="round"/>`;
  const hipY = -150 + 34 * c, hip = [-4, hipY], shY = hipY - 86 + 8 * c, sh = [10 + 16 * c, shY];
  // legs: thigh 62, shin 62; the feet stay on the board (the knee angle follows the crouch)
  const legAng = (fx) => { const dx = fx - hip[0], dy = -34 - hip[1], d = Math.min(123.9, Math.hypot(dx, dy)), base = Math.atan2(dx, dy), k = Math.acos(d / 124); return [(base + k) * 180 / Math.PI, (base - k) * 180 / Math.PI]; };
  const [a1, b1] = legAng(-46), [a2, b2] = legAng(48);
  const L1 = limb910(hip[0], hip[1], 62, a1, 62, b1, "#33508C", 24), L2 = limb910(hip[0], hip[1], 62, a2, 62, b2, "#3A5FA8", 24);
  const A1 = limb910(sh[0], sh[1], 46, -38 - sw, 40, -78 - sw, "#E96A8C", 17), A2 = limb910(sh[0], sh[1], 46, 40 + sw, 40, 82 + sw, "#F07A9A", 17);
  const hd = [sh[0] + 12, sh[1] - 44];
  return `<ellipse cx="0" cy="2" rx="120" ry="9" fill="${INK910}" opacity=".16"/>`
    + `<path d="M-108 -42 Q-96 -30 -76 -30 H76 Q96 -30 108 -42" stroke="${INK910}" stroke-width="18" stroke-linecap="round" fill="none"/><path d="M-108 -42 Q-96 -30 -76 -30 H76 Q96 -30 108 -42" stroke="#18B5A6" stroke-width="10" stroke-linecap="round" fill="none"/>`
    + `<rect x="-66" y="-26" width="22" height="10" fill="#9AA6B4" stroke="${INK910}" stroke-width="3"/><rect x="44" y="-26" width="22" height="10" fill="#9AA6B4" stroke="${INK910}" stroke-width="3"/>` + wheel(-55) + wheel(55)
    + A1.s + L1.s + `<ellipse cx="${n2(L1.e[0] + 6)}" cy="${n2(L1.e[1] - 2)}" rx="24" ry="11" fill="#fff" stroke="${INK910}" stroke-width="5"/>` + pad910(L1.j, 16)
    + `<path d="M${n2(hip[0])} ${n2(hip[1])} L${n2(sh[0])} ${n2(sh[1])}" stroke="${INK910}" stroke-width="58" stroke-linecap="round"/><path d="M${n2(hip[0])} ${n2(hip[1])} L${n2(sh[0])} ${n2(sh[1])}" stroke="#F07A9A" stroke-width="50" stroke-linecap="round"/>`
    + L2.s + `<ellipse cx="${n2(L2.e[0] + 6)}" cy="${n2(L2.e[1] - 2)}" rx="24" ry="11" fill="#fff" stroke="${INK910}" stroke-width="5"/>` + pad910(L2.j, 16)
    + `<path d="M${n2(hd[0] - 22)} ${n2(hd[1] + 4)} q-34 6 -38 40" stroke="${INK910}" stroke-width="20" stroke-linecap="round" fill="none"/><path d="M${n2(hd[0] - 22)} ${n2(hd[1] + 4)} q-34 6 -38 40" stroke="#5A3A22" stroke-width="12" stroke-linecap="round" fill="none"/>`
    + `<circle cx="${n2(hd[0])}" cy="${n2(hd[1])}" r="30" fill="${SKIN910}" stroke="${INK910}" stroke-width="5"/>`
    + `<circle cx="${n2(hd[0] + 15)}" cy="${n2(hd[1] + 2)}" r="4.5" fill="${INK910}"/><path d="M${n2(hd[0] + 8)} ${n2(hd[1] + 16)} q9 6 17 -2" stroke="${INK910}" stroke-width="4" stroke-linecap="round" fill="none"/>`
    + `<path d="M${n2(hd[0] - 34)} ${n2(hd[1] - 2)} a34 34 0 0 1 68 0 q-34 -10 -68 0Z" fill="#2F6FD6" stroke="${INK910}" stroke-width="5" stroke-linejoin="round"/><path d="M${n2(hd[0] - 30)} ${n2(hd[1] - 2)} q6 24 22 30" stroke="${INK910}" stroke-width="4" fill="none"/><path d="M${n2(hd[0] - 14)} ${n2(hd[1] - 26)} q14 -8 30 0" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/>`
    + A2.s + pad910(A1.j, 12) + pad910(A2.j, 12) + `<circle cx="${n2(A1.e[0])}" cy="${n2(A1.e[1])}" r="9" fill="${SKIN910}" stroke="${INK910}" stroke-width="4"/><circle cx="${n2(A2.e[0])}" cy="${n2(A2.e[1])}" r="9" fill="${SKIN910}" stroke="${INK910}" stroke-width="4"/>`; }
// the same skateboard, parked (nobody on it): origin the middle, on the ground
const board910 = (rot = 0) => `<ellipse cx="0" cy="2" rx="120" ry="9" fill="${INK910}" opacity=".16"/><path d="M-108 -42 Q-96 -30 -76 -30 H76 Q96 -30 108 -42" stroke="${INK910}" stroke-width="18" stroke-linecap="round" fill="none"/><path d="M-108 -42 Q-96 -30 -76 -30 H76 Q96 -30 108 -42" stroke="#18B5A6" stroke-width="10" stroke-linecap="round" fill="none"/>`
  + [-55, 55].map((x) => `<rect x="${x - 11}" y="-26" width="22" height="10" fill="#9AA6B4" stroke="${INK910}" stroke-width="3"/><circle cx="${x}" cy="-13" r="13" fill="#FFE27A" stroke="${INK910}" stroke-width="5"/><path d="M${x} -13 l${n2(9 * Math.cos(rot))} ${n2(9 * Math.sin(rot))}" stroke="${INK910}" stroke-width="4" stroke-linecap="round"/>`).join("");
// THE GIRL ON THE SLIDE: sitting, feet first, facing RIGHT (down the slide). Origin: where she sits. About 170 tall.
function girl910(t, o = {}) { const hip = [0, -16], sh = [-14, -92], hd = [-10, -128], sa = o.a || 0;
  const L1 = limb910(hip[0], hip[1], 50, 80 - sa, 50, 96 - sa, "#3A8DFF", 22), L2 = limb910(hip[0], hip[1], 50, 74 - sa, 50, 92 - sa, "#4C9BFF", 22), A = limb910(sh[0], sh[1], 38, 8, 34, 40, "#FFD34D", 15);
  return L1.s + `<ellipse cx="${n2(L1.e[0] + 8)}" cy="${n2(L1.e[1])}" rx="19" ry="10" fill="#fff" stroke="${INK910}" stroke-width="4"/>`
    + `<path d="M${hip[0]} ${hip[1]} L${sh[0]} ${sh[1]}" stroke="${INK910}" stroke-width="50" stroke-linecap="round"/><path d="M${hip[0]} ${hip[1]} L${sh[0]} ${sh[1]}" stroke="#FFD34D" stroke-width="42" stroke-linecap="round"/>`
    + L2.s + `<ellipse cx="${n2(L2.e[0] + 8)}" cy="${n2(L2.e[1])}" rx="19" ry="10" fill="#fff" stroke="${INK910}" stroke-width="4"/>`
    + `<circle cx="${hd[0] - 26}" cy="${hd[1] - 4}" r="15" fill="#3A2A1E" stroke="${INK910}" stroke-width="4"/><circle cx="${hd[0]}" cy="${hd[1]}" r="27" fill="${SKIN910}" stroke="${INK910}" stroke-width="5"/><path d="M${hd[0] - 27} ${hd[1] - 2} a27 27 0 0 1 50 -12 q-26 -6 -50 12Z" fill="#3A2A1E" stroke="${INK910}" stroke-width="4" stroke-linejoin="round"/>`
    + `<circle cx="${hd[0] + 14}" cy="${hd[1] + 2}" r="4" fill="${INK910}"/><path d="M${hd[0] + 6} ${hd[1] + 14} q9 7 16 -1" stroke="${INK910}" stroke-width="4" stroke-linecap="round" fill="none"/>`
    + A.s + `<circle cx="${n2(A.e[0])}" cy="${n2(A.e[1])}" r="8" fill="${SKIN910}" stroke="${INK910}" stroke-width="4"/>`; }
// HER DAD: standing still, watching, side-on facing RIGHT (the caller mirrors him). Origin: his feet. About 330 tall. Arms at his sides.
function dad910(t, o = {}) { const hip = [0, -150], sh = [2, -262], hd = [6, -304];
  const L1 = limb910(-6, hip[1], 74, 2, 74, 0, "#4A4466", 26), L2 = limb910(8, hip[1], 74, -2, 74, 0, "#5A5478", 26), A = limb910(sh[0], sh[1] + 6, 56, 4, 50, 12, "#3FA66A", 18);
  return `<ellipse cx="0" cy="2" rx="60" ry="8" fill="${INK910}" opacity=".16"/>` + L1.s + L2.s + `<ellipse cx="2" cy="-4" rx="26" ry="11" fill="#6A4A2E" stroke="${INK910}" stroke-width="5"/><ellipse cx="18" cy="-4" rx="26" ry="11" fill="#7A583A" stroke="${INK910}" stroke-width="5"/>`
    + `<path d="M0 ${hip[1]} L${sh[0]} ${sh[1]}" stroke="${INK910}" stroke-width="66" stroke-linecap="round"/><path d="M0 ${hip[1]} L${sh[0]} ${sh[1]}" stroke="#3FA66A" stroke-width="58" stroke-linecap="round"/>`
    + `<circle cx="${hd[0]}" cy="${hd[1]}" r="31" fill="${SKIN910}" stroke="${INK910}" stroke-width="5"/><path d="M${hd[0] - 31} ${hd[1] - 4} a31 31 0 0 1 58 -12 q-30 -8 -58 12Z" fill="#2B2A33" stroke="${INK910}" stroke-width="4" stroke-linejoin="round"/>`
    + `<circle cx="${hd[0] + 16}" cy="${hd[1] + 2}" r="4.5" fill="${INK910}"/><path d="M${hd[0] + 8} ${hd[1] + 16} q9 6 17 -2" stroke="${INK910}" stroke-width="4" stroke-linecap="round" fill="none"/>`
    + A.s + `<circle cx="${n2(A.e[0])}" cy="${n2(A.e[1])}" r="10" fill="${SKIN910}" stroke="${INK910}" stroke-width="4"/>`; }

/* ---------------------------------------------------------------- energy bars, readings, heat and sound ---------------------------------------------------------------- */
// an upright energy bar (origin: bottom centre): v 0..1, its label in one or two rows below (lines), its colour
function ebar910(x, y, v, lines, col, o = {}) { const W = o.W || 96, H = o.H || 300; v = clamp(v);
  return `<g filter="url(#dropS)"><rect x="${x - W / 2 - 12}" y="${y - H - 12}" width="${W + 24}" height="${H + 24}" rx="20" fill="#FFFDF6" stroke="${INK910}" stroke-width="6"/></g>`
    + (v > .004 ? `<rect x="${x - W / 2}" y="${n2(y - H * v)}" width="${W}" height="${n2(H * v)}" rx="10" fill="${col}"/><rect x="${x - W / 2 + 10}" y="${n2(y - H * v + 8)}" width="14" height="${n2(Math.max(0, H * v - 16))}" rx="7" fill="#fff" opacity=".35"/>` : "")
    + [.25, .5, .75].map((q) => `<path d="M${x + W / 2 - 18} ${y - H * q} h18" stroke="${INK910}" stroke-width="3" opacity=".45"/>`).join("")
    + lines.map((l, i) => `<g data-lab="1">${T(x, y + 52 + i * 36, l, o.z || 30, o.ink || INK910, { ls: 1, x: `stroke="#FFFDF6" stroke-width="9" stroke-linejoin="round" paint-order="stroke"` })}</g>`).join(""); }
// a speed reading chip (origin: its middle)
const speed910 = (x, y, txt, k = 1) => TF(x, y, k, `<g data-lab="1"><g filter="url(#dropS)"><rect x="-150" y="-44" width="300" height="88" rx="44" fill="#FFFDF6" stroke="${INK910}" stroke-width="5"/></g><circle cx="-104" cy="0" r="28" fill="#fff" stroke="${INK910}" stroke-width="5"/><path d="M-104 0 l18 -16" stroke="${RED910}" stroke-width="6" stroke-linecap="round"/>` + T(-62, -8, "SPEED", 22, "#5A5470", { a: "start", ls: 2 }) + T(-62, 28, txt, 36, INK910, { a: "start" }) + `</g>`);
// sound: rings moving outwards from a point (u their strength)
function rings910(t, x, y, u = 1, R = 260, n = 4) { let s = ""; for (let i = 0; i < n; i++) { const q = (t * .8 + i / n) % 1; s += `<circle cx="${x}" cy="${y}" r="${n2(40 + R * q)}" fill="none" stroke="${SND910}" stroke-width="${n2(9 * (1 - q) + 2)}" opacity="${n2((1 - q) * .9)}"/>`; } return OP(u, s); }
// heat: wiggly lines with arrowheads pointing OUTWARDS, all round a point (EP9's heatAll909)
const heat910 = (t, x, y, u = 1, R = 150, n = 8) => heatAll909(t, x, y, u, R, n);

/* ---------------------------------------------------------------- THE SKATE PARK U-RAMP ---------------------------------------------------------------- */
// side view. The ground y 900; the decks y 470 (200 cm: 2.15 px a cm); the left curve x 330..810, the flat bottom 810..1110, the right curve
// 1110..1590. The surface height above the ground at x:
const RP910 = { g: 900, H: 430, x0: 330, x1: 810, x2: 1110, x3: 1590 };
const rampH910 = (x) => { const R = RP910; return x <= R.x0 || x >= R.x3 ? R.H : x < R.x1 ? R.H * Math.pow((R.x1 - x) / (R.x1 - R.x0), 2) : x <= R.x2 ? 0 : R.H * Math.pow((x - R.x2) / (R.x3 - R.x2), 2); };
const rampA910 = (x) => Math.atan2(-(rampH910(x + 2) - rampH910(x - 2)), 4) * 180 / Math.PI;
const rampX910 = (h, right = 1) => { const R = RP910, u = Math.sqrt(clamp(h / R.H)); return right ? R.x2 + u * (R.x3 - R.x2) : R.x1 - u * (R.x1 - R.x0); };
function rampShape910() { const R = RP910; let d = `M${R.x0 - 170} ${R.g} V${R.g - R.H} H${R.x0}`; for (let x = R.x0; x <= R.x3; x += 12) d += ` L${x} ${n2(R.g - rampH910(x))}`; d += ` L${R.x3} ${R.g - R.H} H${R.x3 + 170} V${R.g}Z`; return d; }
function rampTop910() { const R = RP910; let d = `M${R.x0 - 170} ${R.g - R.H} H${R.x0}`; for (let x = R.x0; x <= R.x3; x += 12) d += ` L${x} ${n2(R.g - rampH910(x))}`; return d + ` L${R.x3} ${R.g - R.H} H${R.x3 + 170}`; }
// the park behind: sky, far flats, trees, a fence, the concrete floor
function park910(t, o = {}) { const R = RP910;
  let s = `<rect width="1920" height="1080" fill="url(#e910Sky)"/>`;
  [[60, 300, 210, "#F1D9C4"], [300, 380, 170, "#DCE6F2"], [1440, 340, 200, "#E8DDF2"], [1680, 280, 220, "#F1E6C4"]].forEach(([x, y, w, c], i) => { s += `<rect x="${x}" y="${y}" width="${w}" height="${R.g - y}" fill="${c}" opacity=".8"/>`;
    for (let r = 0; r < 9; r++) for (let q = 0; q < 4; q++) s += `<rect x="${x + 18 + q * (w - 36) / 4}" y="${y + 24 + r * 46}" width="${(w - 36) / 4 - 12}" height="22" fill="#fff" opacity=".55"/>`; });
  [[520, 640], [1240, 620], [960, 660]].forEach(([x, y], i) => { s += `<rect x="${x - 10}" y="${y}" width="20" height="${R.g - y - 60}" fill="#8A6A48"/><circle cx="${x}" cy="${y - 20}" r="74" fill="#6DBB5A"/><circle cx="${x - 50}" cy="${y + 14}" r="50" fill="#5CAB4C"/><circle cx="${x + 52}" cy="${y + 10}" r="54" fill="#7CC868"/>`; });
  s += `<rect x="0" y="${R.g - 90}" width="1920" height="90" fill="#9CCB7A"/>`;
  for (let x = 20; x < 1920; x += 58) s += `<path d="M${x} ${R.g - 150} V${R.g - 8}" stroke="#B8C2CE" stroke-width="7"/>`;
  s += `<path d="M0 ${R.g - 150} H1920 M0 ${R.g - 70} H1920" stroke="#9AA6B4" stroke-width="8"/>`;
  s += `<rect x="0" y="${R.g}" width="1920" height="${1080 - R.g}" fill="url(#e910Floor)"/><path d="M0 ${R.g} H1920" stroke="#8E8A96" stroke-width="5"/>`;
  for (let i = 0; i < 9; i++) s += `<path d="M${i * 240 + 60} ${R.g + 8} l-70 172" stroke="#B9B5C0" stroke-width="4"/>`;
  return s; }
// THE RAMP: o.x her place along it (screen x), o.dir 1 she faces right, -1 left; o.c her crouch; o.spin the wheels; o.skater false: no rider.
// o.bars { g, k, kq (true: the second bar's label is "?"), show 0..1 }: the two energy bars in the bowl.
// o.line 0..1: the red height line at the left (200 cm). o.dot 0..1: the dotted start line right across. o.stop 0..1: the 180 cm mark and
// the red-traced gap. o.speeds [u0,u1,u2]: the three speed readings. o.hs 0..1: HEAT and SOUND on the flat. o.ghost [x...] faint earlier places.
function ramp910(t, o = {}) { const R = RP910; let s = park910(t, o);
  s += `<path d="${rampShape910()}" fill="url(#e910Ramp)" stroke="${INK910}" stroke-width="8" stroke-linejoin="round"/><path d="${rampTop910()}" fill="none" stroke="#FFF2D6" stroke-width="5" opacity=".7" transform="translate(0 7)"/>`;
  for (let x = R.x0 - 130; x <= R.x3 + 130; x += 90) s += `<path d="M${x} ${n2(R.g - rampH910(x) + 30)} V${R.g - 8}" stroke="#A8743E" stroke-width="4" opacity=".5"/>`;
  [[R.x0 - 168, 1], [R.x3 + 168, -1]].forEach(([x, d]) => { s += `<path d="M${x} ${R.g - R.H} v-120 h${d * 90} M${x} ${R.g - R.H - 60} h${d * 90} M${x + d * 90} ${R.g - R.H} v-120" stroke="${INK910}" stroke-width="9" stroke-linecap="round" fill="none"/>`; });
  if (o.dot) { const u = clamp(o.dot); s += `<path d="M${R.x0 - 160} ${R.g - R.H} H${n2(lerp(R.x0 - 160, R.x3 + 160, u))}" stroke="${INK910}" stroke-width="7" stroke-dasharray="4 22" stroke-linecap="round"/>`; }
  if (o.line) { const u = clamp(o.line), x = 96; s += redTrace(`M${x} ${R.g} V${R.g - R.H}`, u, 12) + (u > .05 ? `<path d="M${x - 26} ${R.g} h52" stroke="${RED910}" stroke-width="10" stroke-linecap="round"/>` : "") + (u >= 1 ? `<path d="M${x - 26} ${R.g - R.H} h52" stroke="${RED910}" stroke-width="10" stroke-linecap="round"/><path d="M${x + 30} ${R.g - R.H} H${R.x0 - 176}" stroke="${RED910}" stroke-width="5" stroke-dasharray="10 12"/>` : ""); }
  if (o.ghost) o.ghost.forEach((gx) => { s += OP(.28, TF(gx, R.g - rampH910(gx), .8, skater910(t, { c: .7 }), rampA910(gx))); });
  if (o.skater !== false) { const x = o.x === undefined ? R.x0 - 80 : o.x, d = o.dir || 1; s += `<g transform="translate(${n2(x)} ${n2(R.g - rampH910(x))}) rotate(${n2(rampA910(x))}) scale(${d * .8} .8)">${skater910(t, { c: o.c, rot: (o.spin || 0) * d, lean: o.lean })}</g>`; }
  if (o.stop) { const u = clamp(o.stop), y1 = R.g - R.H * .9, x = R.x3 + 120; s += `<path d="M${R.x3 - 60} ${y1} H${x + 40}" stroke="${RED910}" stroke-width="7" stroke-linecap="round" opacity="${n2(u)}"/>` + redTrace(`M${x} ${R.g - R.H} V${y1}`, u, 14); }
  if (o.speeds) [[R.x0 - 6, 0, "0 m/s", 560, 380], [rampX910(R.H * .5, 0), 1, "4 m/s", 250, 790], [R.x1 + 60, 2, "6 m/s", 560, 1000]].forEach(([px, i, txt, lx, ly]) => { const u = clamp(o.speeds[i] || 0); if (u <= 0) return;
    s += OP(u, lead910(lx + (i === 0 ? -120 : 120), ly + (i === 0 ? 30 : -30), px, R.g - rampH910(px) - 6)) + TF(lx, ly, 1, OP(u, speed910(0, 0, txt))); });
  if (o.hs) { const u = clamp(o.hs); s += rings910(t, 900, R.g - 14, u, 150, 3) + heat910(t, 1030, R.g - 20, u, 70, 7); }
  if (o.bars) { const b = o.bars, u = b.show === undefined ? 1 : clamp(b.show), cx = 960, by = 600 + (b.dy || 0);
    s += OP(u, ebar910(cx - 150, by, b.g, ["GRAVITATIONAL", "POTENTIAL ENERGY"], GPE910, { z: 27 }) + (b.k2 === false ? "" : ebar910(cx + 150, by, b.k, b.kq ? ["?"] : ["KINETIC", "ENERGY"], KE910, { z: b.kq ? 44 : 27 }))); }
  return s; }

/* ---------------------------------------------------------------- THE TWO MARBLES AND THE SAND ---------------------------------------------------------------- */
// a table, a tray of sand seen from the side (cut away), two release stands (a catch holds each marble: no hand), a ruler on each.
// 8 px a cm: the marbles hang 10 cm and 40 cm above the sand. o.fall seconds since the catches open (undefined: held); o.labels.
const SD910 = { top: 700, xs: [600, 1320], hs: [80, 320], dent: [12, 46] };
function sand910(t, o = {}) { const S = SD910, f = o.fall; let s = `<rect width="1920" height="1080" fill="url(#e910Room)"/><rect x="0" y="880" width="1920" height="200" fill="url(#e910Table)"/><path d="M0 880 H1920" stroke="${INK910}" stroke-width="6"/>`;
  const land = S.hs.map((h) => Math.sqrt(h / 320) * .55), dep = S.xs.map((x, i) => f === undefined ? 0 : clamp((f - land[i]) / .12));
  // the sand, with the two dents
  let d = `M300 ${S.top}`; S.xs.forEach((x, i) => { const dd = S.dent[i] * dep[i], w = 46 + 10 * i; d += ` H${x - w} Q${x} ${n2(S.top + 2.2 * dd)} ${x + w} ${S.top}`; }); d += ` H1620 V850 H300Z`;
  s += `<path d="${d}" fill="url(#e707Sand)" stroke="${INK910}" stroke-width="6" stroke-linejoin="round"/>` + [...Array(40)].map((_, j) => `<circle cx="${n2(320 + h910(j, 3) * 1280)}" cy="${n2(S.top + 70 + h910(j, 7) * 70)}" r="3.5" fill="#C9A35E"/>`).join("");
  s += `<path d="M280 ${S.top - 30} V860 H1640 V${S.top - 30}" fill="none" stroke="${INK910}" stroke-width="10" stroke-linejoin="round"/><path d="M280 860 H1640" stroke="#6A5A8A" stroke-width="16"/>`;
  S.xs.forEach((x, i) => { const h = S.hs[i], my = S.top - h - 24, px = x + 150;
    // the stand (a post behind, an arm, a catch that swings open) and its ruler
    s += `<rect x="${px - 9}" y="${S.top - 420}" width="18" height="${420 + 150}" fill="#9AA6B4" stroke="${INK910}" stroke-width="5"/><rect x="${px - 50}" y="850" width="100" height="26" rx="8" fill="#6A7686" stroke="${INK910}" stroke-width="5"/>`
      + `<path d="M${px} ${my - 30} H${x + 26}" stroke="${INK910}" stroke-width="16" stroke-linecap="round"/><path d="M${px} ${my - 30} H${x + 26}" stroke="#C9D2DC" stroke-width="8" stroke-linecap="round"/>`
      + `<path d="M${x + 26} ${my - 30} ${f === undefined ? `v58 h-52` : `l40 40`}" stroke="${INK910}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    const rx = x - 150; s += `<rect x="${rx - 16}" y="${S.top - 360}" width="32" height="360" fill="#FFF3C4" stroke="${INK910}" stroke-width="4"/>` + [...Array(9)].map((_, k) => `<path d="M${rx - 16} ${S.top - k * 40} h${k % 2 ? 12 : 20}" stroke="${INK910}" stroke-width="3"/>`).join("");
    if (o.labels !== false) s += `<path d="M${rx + 16} ${S.top - h} H${x - 30}" stroke="${RED910}" stroke-width="5" stroke-dasharray="10 10"/>`;
    if (o.hl && o.hl[i]) s += OP(clamp(o.hl[i]), lab910(rx, S.top - 410, i ? "40 cm" : "10 cm", 44, "#fff", RED910));
    const fy = f === undefined ? 0 : Math.min(h + S.dent[i] * dep[i] * .9, 320 * Math.pow(Math.max(0, f) / .55, 2));
    s += `<circle cx="${x}" cy="${n2(my + fy)}" r="24" fill="url(#e910Marble)" stroke="${INK910}" stroke-width="5"/><circle cx="${x - 8}" cy="${n2(my + fy - 8)}" r="6" fill="#fff" opacity=".8"/>`;
    if (f !== undefined && f > land[i] && f < land[i] + .5) { const q = (f - land[i]) / .5; for (let j = 0; j < 6 + 6 * i; j++) { const a = -Math.PI * (.15 + .7 * h910(j, 11 + i)), v = (60 + 90 * i) * (0.5 + h910(j, 13)); s += `<circle cx="${n2(x + Math.cos(a) * v * q)}" cy="${n2(S.top + Math.sin(a) * v * q + 120 * q * q)}" r="5" fill="#D9B56E" opacity="${n2(1 - q)}"/>`; } } });
  return s; }

/* ---------------------------------------------------------------- THE RIDE ON A WHEEL ---------------------------------------------------------------- */
// very close: the ramp's flat part, one wheel of her skateboard rolling along it to the RIGHT, the board's underside above. The tiny trio
// stand on the level wheel housing (the truck), which does not turn. o.roll false: a parked board (the wheel still).
// o.rings / o.heat 0..1 (from the wheel on the floor); o.ke the kinetic energy bar's value (undefined: no bar).
const WH910 = { x: 1130, y: 560, R: 250, fy: 812, trio: [560, 500] };
function wheel910(t, o = {}) { const W = WH910, roll = o.roll !== false, ph = roll ? t * 520 : 0;
  let s = `<rect width="1920" height="1080" fill="${o.sky || "url(#e910Sky)"}"/><rect x="0" y="${W.fy}" width="1920" height="${1080 - W.fy}" fill="url(#e910Ramp)"/><path d="M0 ${W.fy} H1920" stroke="${INK910}" stroke-width="8"/>`;
  for (let i = 0; i < 9; i++) { const x = ((i * 260 - ph * 2.2) % 2340 + 2340) % 2340 - 200; s += `<path d="M${n2(x)} ${W.fy + 50} h120 M${n2(x + 90)} ${W.fy + 130} h160 M${n2(x - 40)} ${W.fy + 210} h90" stroke="#A8743E" stroke-width="7" stroke-linecap="round" opacity=".55"/>`; }
  // the deck's underside, the truck (the level housing) and the axle
  s += `<path d="M-40 210 H1960 V120 H-40Z" fill="#18B5A6" stroke="${INK910}" stroke-width="8"/><path d="M-40 228 H1960" stroke="#0E8A7E" stroke-width="10"/>`
    + `<path d="M760 214 H1040 L1000 330 H800Z" fill="#8E97A4" stroke="${INK910}" stroke-width="8" stroke-linejoin="round"/>`
    + `<rect x="330" y="${W.trio[1]}" width="800" height="70" rx="26" fill="#B8C2CE" stroke="${INK910}" stroke-width="8"/><rect x="350" y="${W.trio[1] + 10}" width="760" height="14" rx="7" fill="#fff" opacity=".5"/><path d="M830 330 V${W.trio[1]} M970 330 V${W.trio[1]}" stroke="${INK910}" stroke-width="30" stroke-linecap="round"/><path d="M830 330 V${W.trio[1]} M970 330 V${W.trio[1]}" stroke="#8E97A4" stroke-width="18" stroke-linecap="round"/>`;
  // the wheel
  s += `<ellipse cx="${W.x}" cy="${W.fy + 6}" rx="${W.R * .9}" ry="16" fill="${INK910}" opacity=".2"/>` + `<g transform="translate(${W.x} ${W.y})"><circle r="${W.R}" fill="#FFE27A" stroke="${INK910}" stroke-width="10"/><circle r="${W.R - 34}" fill="none" stroke="#F2B233" stroke-width="16"/><g transform="rotate(${n2(ph % 360)})">`
    + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M${n2(60 * Math.cos(i * Math.PI / 3))} ${n2(60 * Math.sin(i * Math.PI / 3))} L${n2((W.R - 50) * Math.cos(i * Math.PI / 3))} ${n2((W.R - 50) * Math.sin(i * Math.PI / 3))}" stroke="#E0A800" stroke-width="20" stroke-linecap="round"/>`).join("") + `<circle cx="${W.R - 90}" cy="0" r="16" fill="#fff" opacity=".8"/></g><circle r="62" fill="#9AA6B4" stroke="${INK910}" stroke-width="8"/><circle r="22" fill="${INK910}"/></g>`;
  if (roll) for (let i = 0; i < 7; i++) { const q = (t * 1.6 + i / 7) % 1; s += `<circle cx="${n2(W.x - W.R * .5 - 260 * q)}" cy="${n2(W.fy - 12 - 70 * q * (1 - q) * 3 * h910(i, 5))}" r="${n2(8 + 10 * q)}" fill="#E8D6B8" opacity="${n2(.8 * (1 - q))}"/>`; }
  if (o.rings) s += rings910(t, W.x, W.fy - 6, o.rings, 330, 4);
  if (o.heat) s += heat910(t, W.x, W.fy - 10, o.heat, 170, 9);
  if (o.ke !== undefined) s += ebar910(1660, 640, o.ke, ["KINETIC", "ENERGY"], KE910, { z: 27, H: 280 });
  return s; }
// the parked skateboard in the same sun (a small picture): its wheels still
function parked910(t, o = {}) { return (o.nobg ? "" : `<rect x="-330" y="-220" width="660" height="440" fill="url(#e910Sky)"/><rect x="-330" y="90" width="660" height="130" fill="url(#e910Floor)"/><path d="M-330 90 H330" stroke="#8E8A96" stroke-width="5"/>`)
  + `<circle cx="230" cy="-140" r="44" fill="#FFE27A"/>` + [...Array(8)].map((_, i) => `<path d="M${n2(230 + 58 * Math.cos(i * Math.PI / 4))} ${n2(-140 + 58 * Math.sin(i * Math.PI / 4))} l${n2(18 * Math.cos(i * Math.PI / 4))} ${n2(18 * Math.sin(i * Math.PI / 4))}" stroke="#FFD34D" stroke-width="8" stroke-linecap="round"/>`).join("")
  + TF(-20, 90, 2.1, board910(0)); }

/* ---------------------------------------------------------------- THE TWO CARS, SIDE BY SIDE ---------------------------------------------------------------- */
// two lanes, one above the other, seen from the side: a LOW ramp (10 cm) and a HIGH ramp (40 cm) onto the same floor; 6 px a cm. A gate
// holds each car (no hand) and lifts at o.go (seconds since the gates lift; undefined: held). The cars reach 1 and 2 m/s at the bottom and
// roll 50 cm and 200 cm (300 and 1200 px). o.h / o.sp / o.dist: the height labels, the speed readings, the red distance lines (0..1 each).
const CR910 = [{ fy: 470, h: 60, rl: 250, x0: 90, d: 300, v: 1, hl: "10 cm", sl: "1 m/s", dl: "50 cm", td: .7 }, { fy: 940, h: 240, rl: 400, x0: 90, d: 1200, v: 2, hl: "40 cm", sl: "2 m/s", dl: "200 cm", td: .8 }];
function carAt910(L, go) { const T1 = L.td, T2 = 2.2 * L.v; if (go === undefined || go <= 0) return { u: 0, x: L.x0 + 40, h: L.h * (1 - 40 / L.rl), rot: 0, done: 0 };
  if (go < T1) { const q = go / T1, p = 40 + (L.rl - 40) * q * q; return { u: p, x: L.x0 + p, h: L.h * (1 - p / L.rl), rot: p * 3, done: 0 }; }
  const q = clamp((go - T1) / T2), p = L.d * (1 - (1 - q) * (1 - q)); return { u: L.rl + p, x: L.x0 + L.rl + p, h: 0, rot: (L.rl + p) * 3, done: q >= 1 ? 1 : 0 }; }
function cars910(t, o = {}) { let s = `<rect width="1920" height="1080" fill="url(#e910Room)"/>`;
  CR910.forEach((L, i) => { const c = carAt910(L, o.go), bx = L.x0 + L.rl, ang = Math.atan2(L.h, L.rl) * 180 / Math.PI;
    s += `<rect x="0" y="${L.fy}" width="1920" height="70" fill="url(#e910Table)"/><path d="M0 ${L.fy} H1920" stroke="${INK910}" stroke-width="6"/>`
      + `<path d="M${L.x0} ${L.fy} V${L.fy - L.h} L${bx} ${L.fy}Z" fill="url(#e910Ramp)" stroke="${INK910}" stroke-width="7" stroke-linejoin="round"/>`;
    if (o.go === undefined || o.go <= 0) s += `<path d="M${L.x0 + 86} ${n2(L.fy - L.h * (1 - 86 / L.rl) - 2)} l${n2(-34 * Math.sin(ang * Math.PI / 180) * -1)} -34" stroke="${INK910}" stroke-width="10" stroke-linecap="round"/>`;
    s += `<g transform="translate(${n2(c.x)} ${n2(L.fy - c.h)}) rotate(${n2(c.h > 0 ? ang : 0)}) translate(0 -37) scale(.32)">${car707(t, { rot: c.rot })}</g>`;
    if (o.h) s += OP(clamp(o.h), `<path d="M${L.x0 - 34} ${L.fy} V${L.fy - L.h} M${L.x0 - 50} ${L.fy} h32 M${L.x0 - 50} ${L.fy - L.h} h32" stroke="${INK910}" stroke-width="6" stroke-linecap="round"/>` + lab910(L.x0 + 110, L.fy - L.h - 64, (i ? "HIGH RAMP: " : "LOW RAMP: ") + L.hl, 34));
    if (o.sp) s += TF(bx + 210, L.fy - 150 - (i ? 40 : 0), .9, OP(clamp(o.sp[i] || 0), speed910(0, 0, L.sl))) + OP(clamp(o.sp[i] || 0), lead910(bx + 130, L.fy - 110 - (i ? 40 : 0), bx + 10, L.fy - 8));
    if (o.dist) { const u = clamp(o.dist[i] || 0); s += redTrace(`M${bx} ${L.fy + 34} H${bx + L.d}`, u, 14) + (u >= 1 ? `<path d="M${bx} ${L.fy + 14} v40 M${bx + L.d} ${L.fy + 14} v40" stroke="${RED910}" stroke-width="9" stroke-linecap="round"/>` + lab910(bx + L.d / 2, L.fy + 96, L.dl, 40, "#fff", RED910) : ""); } });
  return s; }

/* ---------------------------------------------------------------- THE PLAYGROUND: A SHORT SLIDE AND A TALL SLIDE ---------------------------------------------------------------- */
// side view. Each slide: a ladder, a platform, a chute down to the RIGHT and a short level run-out. o.a / o.b 0..1: how far the SAME girl has
// slid down the short / the tall slide (undefined: she is not on that slide). Her dad stands still at the side, watching, out of her way.
const SL910 = [{ x: 120, h: 230, len: 330, run: 120, sl: "2 m/s", cp: [640, 600] }, { x: 960, h: 450, len: 560, run: 140, sl: "3 m/s", cp: [1730, 560] }], SLG910 = 930;
function slidePt910(L, u) { const c = L.len + L.run, p = u * c; return p < L.len ? { x: L.x + 90 + p, y: SLG910 - 60 - L.h * (1 - p / L.len), a: Math.atan2(L.h, L.len) * 180 / Math.PI } : { x: L.x + 90 + p, y: SLG910 - 60, a: 0 }; }
function slides910(t, o = {}) { let s = `<rect width="1920" height="1080" fill="url(#e910Sky)"/>`;
  [[40, 330, 200, "#F1D9C4"], [1500, 300, 230, "#E8DDF2"], [1740, 380, 180, "#DCE6F2"]].forEach(([x, y, w, c]) => { s += `<rect x="${x}" y="${y}" width="${w}" height="${SLG910 - y}" fill="${c}" opacity=".8"/>`; for (let r = 0; r < 9; r++) for (let q = 0; q < 4; q++) s += `<rect x="${x + 18 + q * (w - 36) / 4}" y="${y + 24 + r * 46}" width="${(w - 36) / 4 - 12}" height="22" fill="#fff" opacity=".55"/>`; });
  s += `<rect x="0" y="${SLG910 - 110}" width="1920" height="110" fill="#9CCB7A"/><rect x="0" y="${SLG910}" width="1920" height="${1080 - SLG910}" fill="#E9A06A"/><path d="M0 ${SLG910} H1920" stroke="${INK910}" stroke-width="6"/>` + [...Array(12)].map((_, i) => `<circle cx="${100 + i * 160}" cy="${SLG910 + 60 + 30 * (i % 2)}" r="26" fill="#D98A54" opacity=".6"/>`).join("");
  SL910.forEach((L, i) => { const tx = L.x + 90, ty = SLG910 - 60 - L.h, col = i ? "#8B5CF6" : "#FF8A3D";
    s += `<path d="M${L.x} ${SLG910} V${ty} M${L.x + 70} ${SLG910} V${ty}" stroke="${INK910}" stroke-width="14" stroke-linecap="round"/>` + [...Array(Math.round(L.h / 60) + 1)].map((_, k) => `<path d="M${L.x} ${SLG910 - 40 - k * 60} h70" stroke="${INK910}" stroke-width="10"/>`).join("")
      + `<path d="M${L.x - 14} ${ty} H${tx + 10} M${L.x - 6} ${ty} v-90 h96 v90" stroke="${INK910}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
      + `<path d="M${tx} ${ty} L${tx + L.len} ${SLG910 - 60} H${tx + L.len + L.run}" stroke="${INK910}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M${tx} ${ty} L${tx + L.len} ${SLG910 - 60} H${tx + L.len + L.run}" stroke="${col}" stroke-width="28" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
      + `<path d="M${tx + L.len + L.run - 20} ${SLG910 - 44} V${SLG910} M${tx + L.len * .5} ${SLG910 - 44 - L.h * .5} V${SLG910}" stroke="${INK910}" stroke-width="12" stroke-linecap="round"/>`;
    if (o.names !== false) s += lab910(L.x + (i ? 210 : 40), ty - 215, i ? "TALL SLIDE" : "SHORT SLIDE", 36);
    const u = i ? o.b : o.a; if (u !== undefined) { const p = slidePt910(L, clamp(u)); s += `<g transform="translate(${n2(p.x)} ${n2(p.y - 16)})">${girl910(t, { a: p.a })}</g>`; }
    if (o.sp && o.sp[i]) s += TF(L.cp[0], L.cp[1], .9, OP(clamp(o.sp[i]), speed910(0, 0, L.sl))) + OP(clamp(o.sp[i]), lead910(L.cp[0] - 20, L.cp[1] + 40, tx + L.len + 10, SLG910 - 84)); });
  const dx = o.dadx === undefined ? 850 : o.dadx; s += `<g transform="translate(${dx} ${SLG910 + 135}) scale(${(o.dadDir || -1) * 1.15} 1.15)">${dad910(t)}</g>`;
  return s; }

/* ---------------------------------------------------------------- THE TOY U-RAMP AND THE MARBLE (the cold open, the payoff) ---------------------------------------------------------------- */
// a curved wooden toy U-track on a low bench: origin the middle of its base; 760 wide, 300 tall. o.u the marble's place 0 (the top of the left
// side) .. 1 (the same height on the right side); o.dot the dotted same-height line; o.cup the height (0..1 of the track) of the catching cup
// on the right side (undefined: none); o.gate true: a peg holds the marble at the top.
const TY910 = { W: 340, H: 270 };
const toyH910 = (x) => TY910.H * Math.pow(Math.abs(x) / TY910.W, 2.2);
function toy910(t, o = {}) { const Y = TY910, u = clamp(o.u === undefined ? 0 : o.u), mx = lerp(-Y.W + 18, Y.W - 18, u), my = -40 - toyH910(mx) - 24;
  let d = `M${-Y.W - 40} -10 V${-40 - Y.H - 10} H${-Y.W}`; for (let x = -Y.W; x <= Y.W; x += 10) d += ` L${x} ${n2(-40 - toyH910(x))}`; d += ` H${Y.W + 40} V-10Z`;
  let s = `<ellipse cx="0" cy="0" rx="${Y.W + 80}" ry="14" fill="${INK910}" opacity=".16"/><path d="${d}" fill="url(#e910Ramp)" stroke="${INK910}" stroke-width="8" stroke-linejoin="round"/>`
    + [-220, -110, 0, 110, 220].map((x) => `<path d="M${x} ${n2(-14 - toyH910(x) * .2)} v-14" stroke="#A8743E" stroke-width="5" opacity=".5"/>`).join("");
  if (o.dot) s += `<path d="M${-Y.W - 70} ${-40 - Y.H - 24} H${n2(lerp(-Y.W - 70, Y.W + 70, clamp(o.dot)))}" stroke="${INK910}" stroke-width="7" stroke-dasharray="4 22" stroke-linecap="round"/>`;
  if (o.cup !== undefined) { const cx = Y.W * Math.pow(o.cup, 1 / 2.2) + 6, cy = -40 - Y.H * o.cup; s += `<path d="M${n2(cx - 10)} ${n2(cy - 58)} v50 q0 14 14 14 h40 q14 0 14 -14 v-50" fill="#FFF3C4" stroke="${INK910}" stroke-width="7" stroke-linejoin="round"/>`; }
  if (o.gate) s += `<path d="M${-Y.W + 50} ${n2(-40 - toyH910(-Y.W + 50) - 2)} v-44" stroke="${INK910}" stroke-width="10" stroke-linecap="round"/>`;
  s += `<circle cx="${n2(mx)}" cy="${n2(my)}" r="24" fill="url(#e910Marble)" stroke="${INK910}" stroke-width="5"/><circle cx="${n2(mx - 8)}" cy="${n2(my - 8)}" r="6" fill="#fff" opacity=".8"/>`;
  return s; }
// the low bench the toy ramp stands on (origin: the middle of its top)
const bench910 = (w = 1100) => `<rect x="${-w / 2}" y="0" width="${w}" height="46" rx="12" fill="url(#e910Table)" stroke="${INK910}" stroke-width="7"/><path d="M${-w / 2 + 90} 46 v150 M${w / 2 - 90} 46 v150" stroke="${INK910}" stroke-width="30" stroke-linecap="round"/><path d="M${-w / 2 + 90} 46 v150 M${w / 2 - 90} 46 v150" stroke="#8A6A48" stroke-width="18" stroke-linecap="round"/>`;

/* ---------------------------------------------------------------- THE PICK CARDS ---------------------------------------------------------------- */
const CARDC910 = ["#D9452B", "#6A4FB8", "#1F7FB0"], CARDT910 = ["HIGHER THAN THE START", "NOT AS HIGH", "EXACTLY AS HIGH"];
// origin the middle, 1500 x 190: the number, the words, a small U with the dotted start line and where she gets to. o.glow, o.x (a ✗ tag's words)
function card910(t, n, o = {}) { const col = CARDC910[n - 1], W = 1500, H = 190, ey = [-62, -8, -38][n - 1];
  let s = (o.glow ? `<rect x="${-W / 2 - 22}" y="${-H / 2 - 22}" width="${W + 44}" height="${H + 44}" rx="50" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` : "")
    + `<g filter="url(#drop)"><rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" rx="36" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g>`
    + `<rect x="${-W / 2}" y="${-H / 2}" width="150" height="${H}" rx="36" fill="${col}"/><rect x="${-W / 2 + 100}" y="${-H / 2}" width="50" height="${H}" fill="${col}"/>`
    + `<g transform="translate(${-W / 2 + 75} 0)" filter="url(#dropS)"><circle r="54" fill="${P.sun}" stroke="${P.ink}" stroke-width="7"/></g>` + T(-W / 2 + 75, 26, String(n), 70, P.ink)
    + T(-40, 24, CARDT910[n - 1], 66, INK910, { ls: 2 })
    + `<g transform="translate(580 26)"><path d="M-110 -64 Q-110 40 0 40 Q110 40 110 -64" fill="none" stroke="${INK910}" stroke-width="10" stroke-linecap="round"/><path d="M-140 -38 H140" stroke="${INK910}" stroke-width="5" stroke-dasharray="3 14" stroke-linecap="round"/><circle cx="-104" cy="-38" r="13" fill="#9AA6B4" stroke="${INK910}" stroke-width="4"/><circle cx="${n === 2 ? 100 : 106}" cy="${ey}" r="15" fill="${col}" stroke="${INK910}" stroke-width="5"/></g>`;
  if (o.x) s += TF(-W / 2 + 160, -H / 2 - 6, 1, `<g filter="url(#dropS)"><rect x="0" y="-36" width="${n2(tw("✗ " + o.x, 34, 700) + 50)}" height="72" rx="36" fill="${RED910}"/></g>` + T(25, 12, "✗ " + esc(o.x), 34, "#fff", { a: "start" }));
  return s; }

/* ---------------------------------------------------------------- BASIL'S NOTES (the spot the mistake: three statements) ---------------------------------------------------------------- */
const N910 = [["At the top of the ramp, she has", "gravitational potential energy."], ["The rolling ball stops because", "its energy is used up."], ["A car from a higher start", "travels further."]];
const NFIX910 = ["Its kinetic energy is converted to", "heat energy and sound energy."];
// origin: the bottom centre of the easel; about 1520 wide, 1010 tall. o.lit [a,b,c] the line being read; o.wrong 0..1: a red ✗ at the START
// of line 2 (a wrong statement is marked with a ✗, never struck out); o.fix 0..1: the right sentence written in green under it.
function easelB910(t, o = {}) { const lit = o.lit || [0, 0, 0], wr = clamp(o.wrong || 0), fx = clamp(o.fix || 0), Z = 46, X = -640;
  const row = (x, y, txt, col = INK910) => `<text x="${x}" y="${y}" font-family="Fredoka" font-weight="700" font-size="${Z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-700" cy="${y}" r="28" fill="#2F6FD6"/>` + T(-700, y + 13, String(n), 38, "#fff");
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-742" y="${y}" width="1240" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  const y1 = -830, y2 = y1 + 170, y3 = y2 + 300;
  let s = `<path d="M-620 -40 L-700 0 M620 -40 L700 0 M0 -60 V0" stroke="${INK910}" stroke-width="22" stroke-linecap="round"/><path d="M-620 -40 L-700 0 M620 -40 L700 0 M0 -60 V0" stroke="#8A6A48" stroke-width="12" stroke-linecap="round"/>`
    + `<g filter="url(#drop)"><rect x="-770" y="-990" width="1540" height="950" rx="30" fill="#FFFDF6" stroke="#8A6A48" stroke-width="16"/></g>` + T(-730, -900, "BASIL'S NOTES", 52, "#2F6FD6", { a: "start", ls: 4 });
  s += band(0, y1 - 6, 140) + num(1, y1 + 48) + row(X, y1 + 50, N910[0][0]) + row(X, y1 + 106, N910[0][1]);
  s += `<path d="M-736 ${y2 - 10} H736" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 2, 140) + (wr > 0 ? "" : num(2, y2 + 52)) + row(X, y2 + 54, N910[1][0]) + row(X, y2 + 110, N910[1][1]);
  if (wr > 0) s += TF(-700, y2 + 52, lerp(2.2, 1, eo(wr)), `<circle r="34" fill="${RED910}" stroke="#fff" stroke-width="5"/><path d="M-14 -14 L14 14 M14 -14 L-14 14" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`);
  if (fx > 0) s += `<clipPath id="e910Fx"><rect x="-742" y="${y2 + 130}" width="${n2(1240 * fx)}" height="140"/></clipPath><g clip-path="url(#e910Fx)"><circle cx="-700" cy="${y2 + 176}" r="28" fill="${GPE910}"/><path d="M-714 ${y2 + 176} l10 11 l18 -22" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` + row(X, y2 + 178, NFIX910[0], GPE910) + row(X, y2 + 234, NFIX910[1], GPE910) + `</g>`;
  s += `<path d="M-736 ${y3 - 10} H736" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 2, 140) + num(3, y3 + 52) + row(X, y3 + 54, N910[2][0]) + row(X, y3 + 110, N910[2][1]);
  // the three small drawings at the right: she at the top of a ramp; a ball stopped on the floor; a car on a high ramp
  s += TF(610, y1 + 70, 1, `<path d="M-90 -40 Q-90 50 0 50 Q90 50 90 -40" fill="none" stroke="${INK910}" stroke-width="8" stroke-linecap="round"/><circle cx="-92" cy="-62" r="15" fill="#F07A9A" stroke="${INK910}" stroke-width="5"/>`)
    + TF(610, y2 + 80, 1, `<path d="M-110 40 H110" stroke="${INK910}" stroke-width="8" stroke-linecap="round"/><circle cx="30" cy="12" r="26" fill="#3A8DFF" stroke="${INK910}" stroke-width="6"/><path d="M-90 10 h40 M-76 -12 h30" stroke="#9AA6B4" stroke-width="7" stroke-linecap="round"/>`)
    + TF(610, y3 + 80, 1, `<path d="M-110 44 H110 M-100 44 V-50 L30 44" fill="none" stroke="${INK910}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><g transform="translate(-66 -34) rotate(36) scale(.16)">${car707(0, {})}</g>`);
  return s; }

window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e910Sky", [[0, "#BFE6FF"], [1, "#EAF7FF"]]) + lg("e910Floor", [[0, "#D9D5DE"], [1, "#BDB8C6"]]) + lg("e910Ramp", [[0, "#E9B77A"], [1, "#C98A50"]])
  + lg("e910Room", [[0, "#FFF6E6"], [1, "#F6E4C8"]]) + lg("e910Table", [[0, "#C98A50"], [1, "#9A6232"]])
  + `<radialGradient id="e910Marble" cx=".35" cy=".35" r=".8"><stop offset="0" stop-color="#8FD0FF"/><stop offset="1" stop-color="#2F6FD6"/></radialGradient>`)(window.XDEFSE4C);
