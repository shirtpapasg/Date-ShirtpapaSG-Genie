// ep19art.js: P4 EP19 Explained "Heat and Temperature: Which Cup Is Hotter?" (30 Nov 2026): the code art of the episode (no new
// paintings). Loaded after ep18art.js (it reuses thermoE18 / thY / thClose / TH, iceCube, redTrace, partTag, the palette).
// Everything is a plain object drawn in code (no faces, no voices). THE SCIENCE PICTURES (P4, the book's Ch 6 Heat): heat is a form of
// energy; temperature is a measure of how hot or cold an object is (in °C, on a laboratory thermometer with red liquid: never mercury); an
// object that gains heat rises in temperature, one that loses heat falls; the hot water loses heat to the cold milk (the wiggly heat lines
// go FROM the water INTO the carton); the hot cocoa loses heat to its surroundings (wiggly lines with arrowheads pointing OUTWARD in all
// directions: the house rule; no flame emojis); the iced drink gains heat from the warmer air (lines pointing INTO the glass); both drinks
// from the same pot read the SAME, 60 °C; the graphs level off at room temperature (30 °C). NO steam is drawn on any drink (the script);
// no particles; every reading drawn is the reading said.
//   mugE19 / cupE19   the big mug (sky blue) and the small cup (coral), cocoa inside (origin: the middle of the base on the table);
//                     each returns { back, front }: draw back, then what is IN the cocoa (a thermometer's bulb), then front
//   thermoIn19        a laboratory thermometer standing in a drink (its bulb in the drink, the stem up), held by a small clamp stand
//                     whose foot is on the table to one side; o.tag a flip tag ("?" -> "60 °C") hanging from the clamp
//   potE19 / adultHand19  the cocoa pot (a steel milk pan with a lip) and a grown-up's hand in a sleeve holding its handle (the pour)
//   cartonE19 / basinE19  a small milk carton (gable top, open) and a wide basin of hot water (back / front, like the bowls)
//   heatLine19        ONE wiggly heat line with an arrowhead (orange, dark outline), its wiggle travelling towards the arrowhead
//   heatOut19         heat lines leaving a hot thing outward in all directions (o.k thins them out); heatIn19 lines going INTO a thing
//   glassE19          a tall glass of iced milo (milky brown) with ice cubes (back / front)
//   graphE19          a line graph TEMPERATURE (°C) against TIME: a line from T0 levelling off at 30 °C (ROOM TEMPERATURE dashed), drawn
//                     as far as o.u, red-traced as far as o.tr
//   easel19           Pip's MY NOTES easel (EP18's easel: two lines and a small drawing each; o.strike (red through "Temperature" in line
//                     2), o.fix (the green "Heat" written under it))
//   cardPic19         the three card pictures (1 THE BIG MUG19 · 2 THE SAME · 3 THE SMALL CUP19)
let _e19 = 0; const e19id = (p) => p + (++_e19);
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + `<linearGradient id="e19Cocoa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5A3218"/><stop offset=".5" stop-color="#8A5530"/><stop offset="1" stop-color="#5A3218"/></linearGradient>`
  + `<radialGradient id="e19CocoaTop" cx=".42" cy=".4" r=".7"><stop offset="0" stop-color="#A9703F"/><stop offset="1" stop-color="#6E401F"/></radialGradient>`
  + `<linearGradient id="e19Mug" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2F7FD0"/><stop offset=".35" stop-color="#6FB6F5"/><stop offset="1" stop-color="#2566B0"/></linearGradient>`
  + `<linearGradient id="e19Cup" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D9485F"/><stop offset=".35" stop-color="#FF8FA0"/><stop offset="1" stop-color="#C23A52"/></linearGradient>`
  + `<linearGradient id="e19Pan" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8F9AA6"/><stop offset=".4" stop-color="#E9EEF3"/><stop offset="1" stop-color="#7E8894"/></linearGradient>`
  + `<linearGradient id="e19Milo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C79A6E"/><stop offset="1" stop-color="#9C6B43"/></linearGradient>`
  + `<linearGradient id="e19Hot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD9B8"/><stop offset="1" stop-color="#F4A774"/></linearGradient>`)(window.XDEFSE4C);
const FAM19 = "Atkinson Hyperlegible";

/* ---------------------------------------------------------------- the mug and the cup ---------------------------------------------------------------- */
// a drink vessel: width w, height h (the rim at y -h), the opening an ellipse (rx w/2, ry), cocoa a little below the rim; handle on side hs
function vessel19(t, o) { const w = o.w, h = o.h, rx = w / 2, ry = o.ry || w * .11, cy = -h + ry * .9 + (o.fillDrop || 10), crx = rx - 7, cry = ry * .86, r = o.r || 30, hs = o.hs === undefined ? 1 : o.hs;
  const wob = 1.2 * Math.sin(t * 2 + (o.ph || 0)), id = e19id("vc");
  // the back: the inside wall and the cocoa's surface
  const back = `<ellipse cx="0" cy="${-h}" rx="${rx}" ry="${ry}" fill="${o.inner || "#F4F0E6"}" stroke="${P.ink}" stroke-width="6"/>`
    + `<clipPath id="${id}"><ellipse cx="0" cy="${-h}" rx="${rx - 3}" ry="${ry - 3}"/></clipPath><g clip-path="url(#${id})"><ellipse cx="0" cy="${n2(cy + wob * .2)}" rx="${crx}" ry="${cry}" fill="url(#e19CocoaTop)"/>`
    + `<ellipse cx="${n2(-crx * .25)}" cy="${n2(cy - cry * .2)}" rx="${n2(crx * .35)}" ry="${n2(cry * .25)}" fill="#C08A57" opacity=".45"/></g>`;
  // the front: the cocoa's near half (it hides a bulb below the surface), the body, the handle, the rim's front edge, a shine
  const body = `M${-rx} ${-h} A${rx} ${ry} 0 0 0 ${rx} ${-h} V${-r} Q${rx} 0 ${rx - r} 0 H${-rx + r} Q${-rx} 0 ${-rx} ${-r}Z`;
  const hx = hs * rx, hh = o.handle || [h * .22, h * .78, w * .32];
  const handle = `<path d="M${n2(hx)} ${n2(-hh[1])} C${n2(hx + hs * hh[2] * 1.2)} ${n2(-hh[1])} ${n2(hx + hs * hh[2] * 1.2)} ${n2(-hh[0])} ${n2(hx)} ${n2(-hh[0])}" fill="none" stroke="${P.ink}" stroke-width="${n2(w * .11 + 6)}" stroke-linecap="round"/>`
    + `<path d="M${n2(hx)} ${n2(-hh[1])} C${n2(hx + hs * hh[2] * 1.2)} ${n2(-hh[1])} ${n2(hx + hs * hh[2] * 1.2)} ${n2(-hh[0])} ${n2(hx)} ${n2(-hh[0])}" fill="none" stroke="${o.col0 || "#2F7FD0"}" stroke-width="${n2(w * .11)}" stroke-linecap="round"/>`;
  const front = `<g clip-path="url(#${id})"><path d="M${-crx} ${n2(cy)} A${crx} ${cry} 0 0 0 ${crx} ${n2(cy)}Z" fill="url(#e19CocoaTop)"/></g>`
    + handle + `<path d="${body}" fill="${o.fill || "url(#e19Mug)"}" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`
    + (o.deco || "") + `<path d="M${-rx} ${-h} A${rx} ${ry} 0 0 0 ${rx} ${-h}" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>`
    + `<path d="M${n2(-rx * .62)} ${n2(-h + ry + 16)} V${n2(-r - 6)}" stroke="#fff" stroke-width="${n2(w * .05)}" stroke-linecap="round" opacity=".35"/>`;
  return { back, front, cy, rx, ry, h }; }
// the big mug (sky blue, white dots): 250 wide, 240 tall; the small cup (coral, a thin gold line): 150 wide, 120 tall
const MUG19 = { w: 250, h: 240 }, CUP19 = { w: 150, h: 122 };
const mugE19 = (t, o = {}) => vessel19(t, { ...MUG19, ph: 0, col0: "#2F7FD0", fill: "url(#e19Mug)", deco: [[-60, -150], [10, -100], [70, -170], [-30, -60], [55, -60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#fff" opacity=".8"/>`).join(""), ...o });
const cupE19 = (t, o = {}) => vessel19(t, { ...CUP19, ph: 1.3, col0: "#D9485F", fill: "url(#e19Cup)", ry: 17, r: 34, handle: [CUP19.h * .3, CUP19.h * .78, 46], deco: `<path d="M-75 ${-CUP19.h + 34} A75 12 0 0 0 75 ${-CUP19.h + 34}" fill="none" stroke="#FFD34D" stroke-width="5"/>`, ...o });
// draw a vessel at (x, y) scale k with `mid` between its back and front
const vesAt = (v, x, y, k, mid = "") => TF(x, y, k, v.back) + mid + TF(x, y, k, v.front);

/* ---------------------------------------------------------------- a thermometer standing in a drink ---------------------------------------------------------------- */
// screen units: the drink's base at (x, y), drawn at scale k; the bulb at drink y bulbY (inside the drink), the thermometer at scale k * tk;
// the clamp stand's foot on the table at x + dir * foot * k. o.T the reading; o.tag ["?", flipAt, "60 °C"] a cream tag hanging from the
// clamp arm that flips from "?" to the reading; o.trace (thermoE18's trace)
function thermoIn19(t, x, y, k, o = {}) { const tk = o.tk || .5, kk = k * tk, cx = x + (o.dx || 0) * k, cy = y + (o.bulbY === undefined ? -70 : o.bulbY) * k, dir = o.dir || 1;
  const clampY = cy + thY(o.clampAt === undefined ? 85 : o.clampAt) * kk, sx = x + dir * (o.foot || 230) * k, top = clampY - 70 * k, lvl = cy + thY(o.T) * kk;
  const stand = o.stand === false ? "" : `<rect x="${n2(sx - 60 * k)}" y="${n2(y - 16 * k)}" width="${n2(120 * k)}" height="${n2(18 * k)}" rx="${n2(6 * k)}" fill="#59616B" stroke="${P.ink}" stroke-width="${n2(3 * k + 1)}"/>`
    + `<path d="M${n2(sx)} ${n2(y - 14 * k)} V${n2(top)}" stroke="#A9B4BF" stroke-width="${n2(12 * k)}" stroke-linecap="round"/><path d="M${n2(sx + 3 * k)} ${n2(y - 14 * k)} V${n2(top)}" stroke="#6E7A86" stroke-width="${n2(3 * k)}"/>`
    + `<path d="M${n2(sx)} ${n2(clampY)} H${n2(cx + dir * 26 * kk)}" stroke="#7E8894" stroke-width="${n2(9 * k)}" stroke-linecap="round"/>`
    + `<rect x="${n2(cx - 50 * kk)}" y="${n2(clampY - 22 * kk)}" width="${n2(100 * kk)}" height="${n2(44 * kk)}" rx="${n2(10 * kk)}" fill="#B23A3A" stroke="${P.ink}" stroke-width="${n2(3 * k)}"/>`
    + `<rect x="${n2(sx - 15 * k)}" y="${n2(clampY - 15 * k)}" width="${n2(30 * k)}" height="${n2(30 * k)}" rx="${n2(5 * k)}" fill="#59616B"/>`;
  let tag = "";
  if (o.tag) { const [q, fAt, ans] = o.tag, f = clamp((t - fAt) / .35), sxk = Math.abs(Math.cos(Math.PI * f)), txt = f < .5 ? q : ans, tx = (sx + cx) / 2, ty = clampY + 24 * k + 70 * (o.tagK || 1);
    const w = (f < .5 ? 110 : Math.max(200, tw(ans, 56, 700, FAM19) + 50)) * (o.tagK || 1), hh = 92 * (o.tagK || 1);
    tag = `<path d="M${n2(tx)} ${n2(clampY + 4 * k)} V${n2(ty - hh / 2)}" stroke="${P.ink}" stroke-width="4"/>` + TF(tx, ty, 1, `<g transform="scale(${n2(Math.max(.04, sxk))} 1)"><rect x="${n2(-w / 2)}" y="${n2(-hh / 2)}" width="${n2(w)}" height="${n2(hh)}" rx="16" fill="${f < .5 ? "#FFFDF4" : P.sun}" stroke="${P.ink}" stroke-width="6"/>${T(0, 20 * (o.tagK || 1), txt, 58 * (o.tagK || 1), P.ink, { read: 1 })}</g>`); }
  return { stand, tag, th: TF(cx, cy, kk, thermoE18(t, { T: o.T, k: kk, numSize: o.numSize || 22, trace: o.trace || {}, lit: o.lit, moving: o.moving })), cx, cy, kk, levelY: lvl, levelX: cx + (TH.bx - 6) * kk }; }
// a whole drink with its thermometer: v = mugE19(...) / cupE19(...); returns { svg, r }
function drinkTh(t, v, x, y, k, to = {}) { const r = thermoIn19(t, x, y, k, to); return { svg: TF(x, y, k, v.back) + r.th + TF(x, y, k, v.front) + r.stand + r.tag, r }; }

/* ---------------------------------------------------------------- the pot and the grown-up's hand ---------------------------------------------------------------- */
// a steel milk pan seen from the side (origin: the middle of its base; 300 wide, 190 tall, a lip at the left, the long handle to the right)
const potE19 = () => `<path d="M-150 -190 L-176 -200 Q-182 -186 -164 -178 L-150 -172 V-24 Q-150 0 -126 0 H126 Q150 0 150 -24 V-190Z" fill="url(#e19Pan)" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`
  + `<ellipse cx="0" cy="-190" rx="150" ry="18" fill="#6E7A86" stroke="${P.ink}" stroke-width="6"/><path d="M146 -150 L360 -190 Q384 -192 384 -172 Q384 -154 362 -152 L146 -118Z" fill="#3E4450" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`
  + `<path d="M-110 -160 V-40" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".5"/>`;
// a grown-up's hand in a sleeve (origin: the palm round the handle; the sleeve goes off up-right at angle a, in degrees)
const adultHand19 = (a = -30) => `<g transform="rotate(${a})"><rect x="40" y="-60" width="900" height="120" rx="40" fill="#3B5BA8" stroke="${P.ink}" stroke-width="7"/><path d="M60 -60 V60" stroke="#2C4687" stroke-width="10"/></g>`
  + `<ellipse cx="0" cy="0" rx="70" ry="52" fill="#E8B48A" stroke="${P.ink}" stroke-width="7"/><path d="M-40 -30 Q-58 0 -40 30 M-14 -40 Q-34 0 -14 40" stroke="#B9835C" stroke-width="5" fill="none"/>`;
// the cocoa stream from the pot's lip (x0, y0) down to (x1, y1) (a gentle curve, a ripple of thickness)
const stream19 = (t, x0, y0, x1, y1, u = 1) => u <= 0 ? "" : `<path d="M${n2(x0)} ${n2(y0)} Q${n2(x0 - 30)} ${n2(lerp(y0, y1, .3))} ${n2(x1)} ${n2(lerp(y0, y1, u))}" stroke="#7A4A2A" stroke-width="${n2(20 + 3 * Math.sin(t * 20))}" fill="none" stroke-linecap="round"/><path d="M${n2(x0 - 4)} ${n2(y0 + 10)} Q${n2(x0 - 32)} ${n2(lerp(y0, y1, .3))} ${n2(x1 - 4)} ${n2(lerp(y0, y1, u))}" stroke="#B07A4E" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>`;

/* ---------------------------------------------------------------- the milk carton in the basin of hot water ---------------------------------------------------------------- */
// a small milk carton (origin: the middle of its base): 150 wide, 250 tall to the gable's top; the gable open (the thermometer goes in)
const cartonE19 = () => `<path d="M-75 0 V-170 L-75 -200 L0 -250 L75 -200 V0Z" fill="#FFFFFF" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`
  + `<path d="M-75 -170 H75 V-200 L0 -250 L-75 -200Z" fill="#E6F2FB" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/><path d="M-20 -238 L20 -238 L10 -214 H-10Z" fill="#7FB6DA" stroke="${P.ink}" stroke-width="4"/>`
  + `<rect x="-75" y="-169" width="150" height="46" fill="#2F7FD0"/><text x="0" y="-132" font-family="${FAM19}" font-weight="700" font-size="36" fill="#fff" text-anchor="middle">MILK</text>`
  + `<path d="M-55 -98 V-20" stroke="#EAF4FB" stroke-width="10" stroke-linecap="round"/>`;
// a wide basin of hot water (origin: the middle of its foot; rim at y -170, rx 330; the water at y -110); { back, front } as the bowls
function basinE19(t, o = {}) { const rx = 330, rim = -170, wy = -110, fx = 250, wob = 1.4 * Math.sin(t * 2.1);
  const side = (y) => lerp(fx, rx, Math.pow(clamp(-y / -rim), .8)), body = (y0) => `M${n2(-side(y0))} ${y0} L${-fx} -14 Q0 6 ${fx} -14 L${n2(side(y0))} ${y0}Z`;
  const back = `<ellipse cx="0" cy="6" rx="${rx + 10}" ry="18" fill="${P.ink}" opacity=".16"/><path d="${body(rim)}" fill="#EAF6FD" opacity=".5"/><path d="M${-rx} ${rim} A${rx} 34 0 0 1 ${rx} ${rim}" fill="none" stroke="#7FB0CF" stroke-width="5"/>`
    + `<path d="${body(wy)}" fill="url(#e19Hot)" opacity=".6"/><ellipse cx="0" cy="${n2(wy + wob * .3)}" rx="${n2(side(wy))}" ry="28" fill="url(#e19Hot)" opacity=".92"/>`;
  const front = `<path d="${body(wy)}" fill="url(#e19Hot)" opacity=".45"/><path d="M${n2(-side(wy))} ${wy} A${n2(side(wy))} 28 0 0 0 ${n2(side(wy))} ${wy}" fill="none" stroke="#fff" stroke-width="5" opacity=".9"/>`
    + `<path d="${body(rim)}" fill="none" stroke="#5E95B8" stroke-width="7" stroke-linejoin="round"/><path d="M${-rx} ${rim} A${rx} 34 0 0 0 ${rx} ${rim}" fill="none" stroke="#5E95B8" stroke-width="7"/>`
    + (o.tag ? `<g transform="translate(-215 22) rotate(-3)"><rect x="${n2(-(tw(o.tag, 34, 700, FAM19) + 40) / 2)}" y="-28" width="${n2(tw(o.tag, 34, 700, FAM19) + 40)}" height="56" rx="8" fill="#FFFDF4" stroke="${P.ink}" stroke-width="4"/>${T(0, 12, o.tag, 34, "#C2410C", { read: 1 })}</g>` : "");
  return { back, front }; }

/* ---------------------------------------------------------------- the heat lines ---------------------------------------------------------------- */
// one wiggly heat line from (x0, y0) to (x1, y1) with an arrowhead at the end; its wiggle travels towards the arrowhead (nothing moves
// backwards); o.w width, o.amp wiggle, o.col; o.u how much of it is drawn (it grows out from the start)
function heatLine19(t, x0, y0, x1, y1, o = {}) { const u = clamp(o.u === undefined ? 1 : o.u); if (u <= .02) return "";
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) * u, ux = dx / Math.hypot(dx, dy), uy = dy / Math.hypot(dx, dy), nx = -uy, ny = ux, amp = o.amp || 16, wl = o.wl || 70, w = o.w || 12, ph = (o.ph || 0) - t * 7;
  let d = ""; const N = Math.max(8, Math.round(L / 10));
  for (let i = 0; i <= N; i++) { const s = L * i / N, taper = Math.min(1, (L - s) / 40), off = amp * taper * Math.sin(s / wl * Math.PI * 2 + ph); d += (i ? " L" : "M") + `${n2(x0 + ux * s + nx * off)} ${n2(y0 + uy * s + ny * off)}`; }
  const ex = x0 + ux * L, ey = y0 + uy * L, ah = w * 2.6, a1 = [ex - ux * ah + nx * ah * .7, ey - uy * ah + ny * ah * .7], a2 = [ex - ux * ah - nx * ah * .7, ey - uy * ah - ny * ah * .7];
  const head = `M${n2(a1[0])} ${n2(a1[1])} L${n2(ex + ux * 4)} ${n2(ey + uy * 4)} L${n2(a2[0])} ${n2(a2[1])}`;
  const col = o.col || "#FF7A1A", op = o.op === undefined ? 1 : o.op;
  return `<g opacity="${n2(op)}"><path d="${d}" stroke="${P.ink}" stroke-width="${n2(w + 7)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${head}" stroke="${P.ink}" stroke-width="${n2(w + 7)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="${d}" stroke="${col}" stroke-width="${n2(w)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${head}" stroke="${col}" stroke-width="${n2(w)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; }
// heat lines leaving a hot thing at (cx, cy) outward in all directions (angles in degrees, 0 = right, -90 = up), from radius r0 to r1;
// o.u grows them, o.op fades them (thinning out)
function heatOut19(t, cx, cy, angs, r0, r1, o = {}) { return angs.map((a, i) => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), rr0 = Array.isArray(r0) ? r0[i] : r0, rr1 = Array.isArray(r1) ? r1[i] : r1;
  return heatLine19(t, cx + c * rr0, cy + s * rr0, cx + c * rr1, cy + s * rr1, { ...o, ph: i * 1.7, u: o.u === undefined ? 1 : clamp(o.u * 1.4 - i * .05) }); }).join(""); }
// heat lines going INTO a thing at (cx, cy) from all round (the iced drink gains heat from the warmer air)
function heatIn19(t, cx, cy, angs, r0, r1, o = {}) { return angs.map((a, i) => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180);
  return heatLine19(t, cx + c * r1, cy + s * r1, cx + c * r0, cy + s * r0, { ...o, ph: i * 1.3, u: o.u === undefined ? 1 : clamp(o.u * 1.4 - i * .05) }); }).join(""); }

/* ---------------------------------------------------------------- the iced milo ---------------------------------------------------------------- */
// a tall glass (origin: the middle of its base): 170 wide at the top, 140 at the foot, 300 tall; milky brown milo up to y -250, three ice
// cubes bobbing at the top; { back, front }
function glassE19(t, o = {}) { const top = -300, ly = -250, side = (y) => lerp(70, 85, -y / -top);
  const back = `<ellipse cx="0" cy="4" rx="96" ry="12" fill="${P.ink}" opacity=".16"/><path d="M-70 0 L${-side(top)} ${top} H${side(top)} L70 0Z" fill="#EAF6FD" opacity=".45"/>`
    + `<path d="M-70 -6 L${n2(-side(ly))} ${ly} H${n2(side(ly))} L70 -6Z" fill="url(#e19Milo)" opacity=".9"/><ellipse cx="0" cy="${ly}" rx="${n2(side(ly))}" ry="12" fill="#D9B48C"/>`;
  const front = iceCube(-30, ly - 4 + 2 * Math.sin(t * 1.7), .95, -14) + iceCube(34, ly - 2 + 2 * Math.sin(t * 1.4 + 1), .85, 16) + iceCube(4, ly + 18 + 2 * Math.sin(t * 1.9 + 2), .75, 4)
    + `<path d="M-70 0 L${-side(top)} ${top} M70 0 L${side(top)} ${top}" stroke="#5E95B8" stroke-width="7" stroke-linecap="round"/><ellipse cx="0" cy="${top}" rx="${side(top)}" ry="13" fill="none" stroke="#5E95B8" stroke-width="6"/><path d="M-70 0 Q0 10 70 0" fill="none" stroke="#5E95B8" stroke-width="7"/>`
    + `<path d="M-52 -40 L-62 -260" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".55"/>`;
  return { back, front }; }

/* ---------------------------------------------------------------- the line graph ---------------------------------------------------------------- */
// origin: the top-left of the plot area, W x H; temperature 0..70 °C up the side, time across; the line from T0 levels off at 30 °C
// (ROOM TEMPERATURE, dashed); drawn as far as o.u (0..1 of the time), red-traced as far as o.tr; o.col the line's colour
function graphE19(t, o = {}) { const W = o.W || 700, H = o.H || 460, T0 = o.T0, u = clamp(o.u === undefined ? 1 : o.u), tr = clamp(o.tr || 0), Tr = 30, Y = (T) => H - T / 70 * H, Tf = (s) => Tr + (T0 - Tr) * Math.exp(-s * 4.2);
  let s = `<rect x="-130" y="-70" width="${W + 190}" height="${H + 190}" rx="26" fill="#FFFDF6" stroke="${P.ink}" stroke-width="6"/>`;
  for (let q = 0; q <= 70; q += 10) s += `<path d="M0 ${n2(Y(q))} H${W}" stroke="#E2D8C2" stroke-width="2"/>` + `<text x="-18" y="${n2(Y(q) + 11)}" font-family="${FAM19}" font-weight="700" font-size="30" fill="${P.ink}" text-anchor="end">${q}</text>`;
  s += `<path d="M0 -20 V${H} H${W + 20}" fill="none" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`
    + `<path d="M0 ${n2(Y(Tr))} H${W}" stroke="#7A6CF0" stroke-width="5" stroke-dasharray="16 12"/>`
    + `<text x="${W - 10}" y="${n2(Y(Tr) + (T0 > Tr ? 40 : -16))}" font-family="${FAM19}" font-weight="700" font-size="30" fill="#4B3FC0" text-anchor="end">ROOM TEMPERATURE 30 °C</text>`
    + `<text x="${W / 2}" y="${H + 70}" font-family="${FAM19}" font-weight="700" font-size="34" fill="${P.ink}" text-anchor="middle">TIME</text>`
    + `<text transform="translate(-92 ${H / 2}) rotate(-90)" font-family="${FAM19}" font-weight="700" font-size="32" fill="${P.ink}" text-anchor="middle">TEMPERATURE (°C)</text>`;
  const pts = (a, b) => { let d = ""; const N = 60; for (let i = 0; i <= N; i++) { const q = lerp(a, b, i / N); d += (i ? " L" : "M") + `${n2(q * W)} ${n2(Y(Tf(q)))}`; } return d; };
  if (u > .01) s += `<path d="${pts(0, u)}" stroke="${o.col || "#C2410C"}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + `<circle cx="${n2(u * W)}" cy="${n2(Y(Tf(u)))}" r="12" fill="${o.col || "#C2410C"}" stroke="${P.ink}" stroke-width="4"/>`;
  if (tr > .01) s += redTrace(pts(0, tr), 1, 8);
  if (o.start) s += `<text x="${T0 > Tr ? 24 : 60}" y="${n2(Y(T0) + (T0 > Tr ? -18 : 6))}" font-family="${FAM19}" font-weight="700" font-size="34" fill="${o.col || "#C2410C"}">${T0} °C</text>`;
  return s; }

/* ---------------------------------------------------------------- Pip's notes ---------------------------------------------------------------- */
// EP18's easel (origin = the middle of its feet; the cream sheet x -760..760, y -930..-190), Pip's two lines with a small drawing each:
// 1 "Temperature is a measure of how / hot or cold something is." (a thermometer) · 2 "Temperature is a form of energy." (a mug with
// wiggly heat lines). o.strike: red through "Temperature" in line 2 · o.fix: the green "Heat" written under it (wipes in from the left)
const NTS19 = 46, NX19 = -650, W2W = () => tw("Temperature", NTS19, 700, FAM19);
function easel19(t, o = {}) { const lit = o.lit || [0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = P.ink) => `<text x="${n2(x)}" y="${y}" font-family="${FAM19}" font-weight="700" font-size="${NTS19}" fill="${col}">${esc(txt)}</text>`;
  if (lit[0] > .02) s += `<rect x="-728" y="-800" width="1180" height="150" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[0])}"/>`;
  s += `<circle cx="-694" cy="-762" r="28" fill="#4FA23A"/>` + T(-694, -749, "1", 38, "#fff") + row(NX19, -748, "Temperature is a measure of how") + row(NX19, -680, "hot or cold something is.") + `<path d="M-720 -644 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  if (lit[1] > .02) s += `<rect x="-728" y="-628" width="1180" height="110" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[1])}"/>`;
  const w2 = W2W(), rest = " is a form of energy.";
  s += `<circle cx="-694" cy="-590" r="28" fill="#4FA23A"/>` + T(-694, -577, "2", 38, "#fff") + row(NX19, -576, "Temperature", st > .5 ? "#8E86A8" : P.ink) + row(NX19 + w2 + tw(" ", NTS19, 700, FAM19), -576, rest.trim());
  if (st > .02) s += `<path d="M${NX19 - 6} -592 H${n2(NX19 - 6 + (w2 + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const wf = tw("Heat", NTS19 + 8, 700, FAM19), cid = e19id("nfx");
    s += `<clipPath id="${cid}"><rect x="${NX19 - 10}" y="-560" width="${n2(fx * (wf + 90))}" height="90"/></clipPath><g clip-path="url(#${cid})"><text x="${NX19 + 40}" y="-500" font-family="${FAM19}" font-weight="700" font-size="${NTS19 + 8}" fill="#1F8A4C">Heat</text><path d="M${NX19 + 20} -545 l14 -16 l14 16" stroke="#1F8A4C" stroke-width="6" fill="none" stroke-linecap="round"/></g>`; }
  s += `<path d="M-720 -440 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  // the drawings: line 1 a thermometer (°C); line 2 a mug with wiggly heat lines
  s += TF(600, -660, .19, thermoE18(0, { T: 25 })) + T(670, -720, "°C", 44, "#C2410C");
  const m = mugE19(0); s += TF(560, -350, .42, m.back + m.front) + heatOut19(t, 560, -470, [-125, -90, -55], 30, 110, { w: 7, amp: 7, wl: 26 });
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${P.ink}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="740" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="100" rx="18" fill="#E8E0FF"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -858, "MY NOTES", 58, "#5B3FC0", { a: "start", ls: 5 }) + s; }

/* ---------------------------------------------------------------- the card pictures ---------------------------------------------------------------- */
// the big mug and the small cup side by side; card 1: the big mug lit, a big "HOTTER?" glow behind it; card 2: both, an equals sign;
// card 3: the small cup lit. Picture box x -220..220, y -180..140.
function cardPic19(t, n) { let s = `<rect x="-230" y="-200" width="460" height="360" fill="#E4F1FA"/><rect x="-230" y="80" width="460" height="80" fill="#D3B48C"/>`;
  const m = mugE19(t), c = cupE19(t), lit = (on, x, y, r) => on ? `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFE27A" opacity=".75"/>` : "";
  s += lit(n === 1, -80, -10, 130) + lit(n === 3, 110, 30, 95) + lit(n === 2, -80, -10, 115) + lit(n === 2, 110, 30, 85);
  s += OP(n === 3 ? .45 : 1, TF(-80, 110, .72, m.back + m.front)) + OP(n === 1 ? .45 : 1, TF(115, 110, .78, c.back + c.front));
  if (n === 2) s += `<path d="M2 -6 H46 M2 14 H46" stroke="${P.ink}" stroke-width="9" stroke-linecap="round"/>`;
  return s; }
