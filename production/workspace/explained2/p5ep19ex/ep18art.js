// ep18art.js: P4 EP18 Explained "Temperature: Can Your Paws Measure It?" (30 Nov 2026): the code art of the episode (no new paintings).
// Loaded after ep17art.js (it reuses eyeE11, redTrace, partTag, the palette). Everything is a plain object drawn in code (no faces, no
// voices). THE SCIENCE PICTURES (P4, the book's three steps): temperature in degree Celsius read on a LABORATORY THERMOMETER (red liquid,
// never mercury); the bulb fully in the liquid and never touching the container; the scale -10 to 110 °C, a mark every degree, a longer mark
// every 5 and a number every 10, evenly spaced; the red liquid's curved surface dips in the middle (it wets the glass) and the reading is the
// BOTTOM of the curve, at eye level; every level drawn is exactly the reading the words give (5, 30, 40 °C; 37.0 °C on the digital one).
//   thermoE18   a laboratory thermometer (origin = the centre of its bulb; the stem up to y -940): o.T the reading (°C), o.trace {stem, bulb,
//               lvl, scale}, o.lit (the level glows), o.moving (soft motion ticks beside the level: the red liquid still moving), o.k the
//               scale it is drawn at (for the trace widths). thY(T) = the y of T on its scale
//   thClose     the stem close and big around one reading (the curved surface drawn true), for the step 2 / step 3 / eye-level shots
//   bowlE18     a clear glass bowl of water (origin = the middle of its foot on the table): kind "iced" (ice cubes, a cool tint), "tap",
//               "warm" (a faint warm tint, NO steam: 40 °C); returns { back, front }: draw back, then what is IN the water (a paw, a
//               bulb), then front (the water's front and the glass), so things inside are seen through the water. bowlAt(...) does it.
//   standE18    a small retort stand with a clamp that holds a thermometer upright in a bowl (the bulb in the middle of the water)
//   digiE18     a digital (clinical) thermometer, its window reading 37.0 °C (steady: never a made-up flicker)
//   irE18       an infrared thermometer (a handheld gun shape) pointed at a pan's surface: a small red aiming dot on the pan, NOT touching it
//   pawE18      a paw seen from the side (an icon for the diagrams and the cards: a rounded forearm, three toes), o.col
//   feelIcon    WARM (an orange sun) / COOL (a blue snowflake) / SAME (=) chips for the cards and the answer
//   tubeWorld   THE RIDE (screen units): inside the glass tube: the bore's glass walls, the red liquid up to the riders' feet (its curved
//               top), the big scale on the right wall scrolling past (numbers every 5), the water outside the glass tinted warm or iced
//   easel18     Basil's MY NOTES easel (EP17's easel; two lines, a small drawing each; o.lit, o.strike (red through "as soon as the bulb
//               goes in."), o.fix (the green rewrite under it: "when the red liquid stops / rising or falling."))
//   cardPic18   the three card pictures (1 ONE WARM, ONE COOL · 2 BOTH THE SAME · 3 BOTH COLD)
let _e18 = 0; const e18id = (p) => p + (++_e18);
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + `<linearGradient id="e18Red" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B3121B"/><stop offset=".45" stop-color="#F0333C"/><stop offset="1" stop-color="#A80F18"/></linearGradient>`
  + `<radialGradient id="e18Bulb" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#FF6B6B"/><stop offset=".6" stop-color="#E0222C"/><stop offset="1" stop-color="#9C0E16"/></radialGradient>`
  + `<linearGradient id="e18Glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#DDF2FF" stop-opacity=".9"/><stop offset=".3" stop-color="#FFFFFF" stop-opacity=".55"/><stop offset=".75" stop-color="#EAF7FF" stop-opacity=".5"/><stop offset="1" stop-color="#C8E6F8" stop-opacity=".9"/></linearGradient>`
  + `<linearGradient id="e18WatTap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE6FA"/><stop offset="1" stop-color="#7CC3EC"/></linearGradient>`
  + `<linearGradient id="e18WatIce" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9EEFF"/><stop offset="1" stop-color="#6FB6EE"/></linearGradient>`
  + `<linearGradient id="e18WatWarm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE2C4"/><stop offset="1" stop-color="#F6B98A"/></linearGradient>`
  + `<radialGradient id="e18Warm" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#FFB36B"/><stop offset="1" stop-color="#E8642A"/></radialGradient>`
  + `<radialGradient id="e18Cool" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#9FDBFF"/><stop offset="1" stop-color="#2F7FD0"/></radialGradient>`
  + `<linearGradient id="e18Steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E6EBF0"/><stop offset=".5" stop-color="#A9B4BF"/><stop offset="1" stop-color="#6E7A86"/></linearGradient>`)(window.XDEFSE4C);
const FAM18 = "Atkinson Hyperlegible";

/* ---------------------------------------------------------------- the laboratory thermometer ---------------------------------------------------------------- */
// units: the bulb's centre at (0, 0); the stem x -40..40 from y -34 up to the round top at y -940; the bore (the thin tube the red liquid
// climbs) at x -22, 10 wide, on a white enamel strip; the scale: -10 °C at y -120, 6.5 px a degree (110 °C at y -900); a mark every degree
// to the right of the bore (longer every 5 and 10), the numbers every 10 beside them, "°C" above 110
const TH = { y10: -120, dg: 6.5, bx: -22, bw: 10, top: -940, sw: 40 };
const thY = (T) => TH.y10 - (T + 10) * TH.dg;
// the red liquid's top in the bore: the curved surface dips in the middle (it wets the glass); Y = the BOTTOM of the curve (the reading)
const thTop = (Y, x0, w, m) => `M${n2(x0)} ${n2(Y - m)} Q${n2(x0 + w / 2)} ${n2(Y + m * .9)} ${n2(x0 + w)} ${n2(Y - m)}`;
function thermoE18(t, o = {}) { const T = o.T === undefined ? 30 : o.T, k = o.k || 1, tr = o.trace || {}, Y = thY(T), id = e18id("th"); let s = "";
  // the glass stem and the bulb (back), the white enamel strip behind the bore
  s += `<path d="M-40 -30 V${TH.top + 40} Q-40 ${TH.top} 0 ${TH.top} Q40 ${TH.top} 40 ${TH.top + 40} V-30 Q30 -40 26 -34 A27 40 0 1 1 -26 -34 Q-30 -40 -40 -30Z" fill="url(#e18Glass)" stroke="#5E95B8" stroke-width="6" stroke-linejoin="round"/>`
    + `<rect x="${TH.bx - 13}" y="${TH.top + 30}" width="26" height="${-TH.top - 70}" rx="6" fill="#FFFFFF" opacity=".92"/>`;
  // the bulb full of red liquid, the bore red up to the level (the curved top)
  s += `<ellipse cx="0" cy="0" rx="20" ry="31" fill="url(#e18Bulb)"/><path d="M-6 -26 Q${TH.bx} -36 ${TH.bx - 5} -48 V${n2(Y - 2.5)} ${thTop(Y, TH.bx - 5, TH.bw, 2.5).replace(/^M\S+ \S+ /, "")} V-48 Q${TH.bx + 9} -38 6 -26Z" fill="#E0222C"/>`
    + `<path d="M${TH.bx - 5} -40 V${TH.top + 40} M${TH.bx + 5} -40 V${TH.top + 40}" stroke="#8FB9D3" stroke-width="2" opacity=".8"/>`;
  if (o.lit) s += `<path d="${thTop(Y, TH.bx - 7, TH.bw + 4, 3)}" stroke="${P.sun}" stroke-width="12" fill="none" opacity="${n2(o.lit)}" stroke-linecap="round"/>`;
  // the scale
  if (o.scale !== false) { let m = "", nm = ""; for (let q = -10; q <= 110; q++) { const y = n2(thY(q)), L = q % 10 === 0 ? 20 : q % 5 === 0 ? 14 : 8; m += `M${TH.bx + 8} ${y} h${L}`;
      if (q % 10 === 0) nm += `<text x="${TH.bx + 32}" y="${n2(thY(q) + 7)}" font-family="${FAM18}" font-weight="700" font-size="${o.numSize || 19}" fill="${P.ink}">${q}</text>`; }
    s += `<path d="${m}" stroke="${P.ink}" stroke-width="2.2"/>` + nm + `<text x="${TH.bx + 30}" y="${thY(110) - 22}" font-family="${FAM18}" font-weight="700" font-size="22" fill="${P.ink}">°C</text>`; }
  // the moving liquid: small ticks beside the level (it is still rising or falling)
  if (o.moving) { const a = o.moving; for (let i = 0; i < 3; i++) { const yy = Y - 6 - ((t * 60 + i * 14) % 42); s += `<path d="M${TH.bx - 30} ${n2(yy)} h-14" stroke="#E0222C" stroke-width="4" stroke-linecap="round" opacity="${n2(a * (1 - ((t * 60 + i * 14) % 42) / 42))}"/>`; } }
  // the glass front: a shine down the stem and on the bulb
  s += `<path d="M28 -60 V${TH.top + 60}" stroke="#fff" stroke-width="7" opacity=".6" stroke-linecap="round"/><ellipse cx="9" cy="-10" rx="5" ry="12" fill="#fff" opacity=".55"/>`;
  // red traces: the whole stem, round the bulb, along the level, the °C
  if (tr.stem) s += redTrace(`M48 -20 V${TH.top + 30} Q48 ${TH.top - 14} 0 ${TH.top - 14} Q-48 ${TH.top - 14} -48 ${TH.top + 30} V-20 A36 52 0 1 0 48 -20`, tr.stem, 8, k);
  if (tr.bulb) s += redTrace(`M0 -50 A36 52 0 1 1 -.1 -50`, tr.bulb, 8, k);
  if (tr.lvl) s += redTrace(`M${TH.bx - 18} ${n2(Y)} H${TH.bx + 30}`, tr.lvl, 7, k);
  if (tr.scale) s += redTrace(`M${TH.bx + 26} ${n2(thY(110) - 46)} V${n2(thY(-10) + 10)}`, tr.scale, 7, k);
  return s; }
// the stem CLOSE around reading T (screen units: the stem's middle at x, the reading T at y; px a degree D): the glass, the white strip, the
// bore and the red liquid with its curved surface drawn true, the marks every degree and the numbers every 5; o.span: how many degrees show
// above and below; o.circle: the magnified circle of the curved surface (cx, cy, r, zoom)
function thClose(t, x, y, D, T, o = {}) { const span = o.span || 9, bw = D * 1.6, sw = D * 4.2, top = y - span * D - 60, bot = y + span * D + 60, m = Math.min(D * .55, 26), Y = y + (o.level === undefined ? 0 : (T - o.level) * D);
  let s = `<rect x="${n2(x - sw)}" y="${n2(top)}" width="${n2(2 * sw)}" height="${n2(bot - top)}" fill="url(#e18Glass)" stroke="#5E95B8" stroke-width="7"/>`
    + `<rect x="${n2(x - sw * .62 - bw)}" y="${n2(top)}" width="${n2(bw * 2.2)}" height="${n2(bot - top)}" fill="#fff" opacity=".95"/>`;
  const bx = x - sw * .62 - bw * .5;
  s += `<path d="M${n2(bx)} ${n2(bot)} V${n2(Y - m)} Q${n2(bx + bw / 2)} ${n2(Y + m * .9)} ${n2(bx + bw)} ${n2(Y - m)} V${n2(bot)}Z" fill="url(#e18Red)"/>`
    + `<path d="M${n2(bx)} ${n2(top)} V${n2(bot)} M${n2(bx + bw)} ${n2(top)} V${n2(bot)}" stroke="#7FA9C4" stroke-width="3"/>`;
  let mk = "", nm = ""; for (let q = Math.ceil(T - span); q <= Math.floor(T + span); q++) { const yy = y - (q - T) * D, L = q % 10 === 0 ? D * 1.9 : q % 5 === 0 ? D * 1.35 : D * .8;
    mk += `M${n2(bx + bw + 10)} ${n2(yy)} h${n2(L)}`; if (q % 5 === 0) nm += `<text x="${n2(bx + bw + 22 + D * 1.9)}" y="${n2(yy + D * .45)}" font-family="${FAM18}" font-weight="700" font-size="${n2(Math.min(64, D * 1.3))}" fill="${P.ink}">${q}</text>`; }
  s += `<path d="${mk}" stroke="${P.ink}" stroke-width="${n2(Math.max(3, D * .1))}" stroke-linecap="round"/>` + nm
    + `<path d="M${n2(x + sw * .7)} ${n2(top + 30)} V${n2(bot - 30)}" stroke="#fff" stroke-width="${n2(D * .4)}" opacity=".5" stroke-linecap="round"/>`;
  if (o.lit) s += `<path d="M${n2(bx - 6)} ${n2(Y)} H${n2(bx + bw + 6)}" stroke="${P.sun}" stroke-width="10" opacity="${n2(o.lit)}"/>`;
  if (o.moving) { for (let i = 0; i < 3; i++) { const ph = (t * 1.6 + i / 3) % 1, yy = Y - m - 10 - ph * D * 3; s += `<path d="M${n2(bx - 40)} ${n2(yy + 22)} V${n2(yy)} M${n2(bx - 52)} ${n2(yy + 12)} L${n2(bx - 40)} ${n2(yy)} L${n2(bx - 28)} ${n2(yy + 12)}" stroke="#E0222C" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${n2(o.moving * (1 - ph))}"/>`; } }
  return { svg: s, bx, bw, Y, m, top, bot }; }

/* ---------------------------------------------------------------- the bowls of water ---------------------------------------------------------------- */
// units: the middle of the bowl's foot on the table at (0, 0); the rim at y -210 (rx 190), the foot (rx 128), the water's surface at y -150
const BWL = { rim: -210, rx: 190, ry: 26, fx: 128, wy: -150 };
const bowlRx = (y) => lerp(BWL.fx + 8, BWL.rx, Math.pow(clamp((-y - 8) / (-BWL.rim - 8)), .7));
const WTINT = { tap: "url(#e18WatTap)", iced: "url(#e18WatIce)", warm: "url(#e18WatWarm)" };
// an ice cube floating at the surface (x, its tilt)
const iceCube = (x, y, s, rot) => TF(x, y, s, `<g transform="rotate(${n2(rot)})"><rect x="-26" y="-24" width="52" height="48" rx="10" fill="#F4FCFF" opacity=".88" stroke="#7FB6DA" stroke-width="4"/><path d="M-14 -12 L8 -12" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M-26 6 H26" stroke="#9FD0EE" stroke-width="3" opacity=".7"/></g>`);
function bowlE18(t, o = {}) { const kind = o.kind || "tap", wy = o.wy || BWL.wy, wrx = bowlRx(wy), wob = 1.6 * Math.sin(t * 2.2 + (o.ph || 0)), side = (y) => bowlRx(y);
  const body = (y0) => { let d = `M${n2(-side(y0))} ${n2(y0)}`; for (let y = y0; y <= -14; y += 14) d += ` L${n2(-side(y))} ${n2(y)}`; d += ` Q0 ${n2(4)} ${n2(side(-14))} -14`; for (let y = -14; y >= y0; y -= 14) d += ` L${n2(side(y))} ${n2(y)}`; return d + "Z"; };
  let back = `<ellipse cx="0" cy="6" rx="${BWL.rx + 10}" ry="18" fill="${P.ink}" opacity=".16"/>`
    + `<path d="${body(BWL.rim)}" fill="#EAF6FD" opacity=".5"/>` + `<path d="M${-BWL.rx} ${BWL.rim} A${BWL.rx} ${BWL.ry} 0 0 1 ${BWL.rx} ${BWL.rim}" fill="none" stroke="#7FB0CF" stroke-width="5"/>`
    + `<path d="${body(wy)}" fill="${WTINT[kind]}" opacity=".55"/>` + `<ellipse cx="0" cy="${n2(wy + wob * .3)}" rx="${n2(wrx)}" ry="${n2(BWL.ry * .8)}" fill="${WTINT[kind]}" opacity=".9"/>`;
  let front = `<path d="${body(wy)}" fill="${WTINT[kind]}" opacity=".42"/>`
    + `<path d="M${n2(-wrx)} ${n2(wy)} A${n2(wrx)} ${n2(BWL.ry * .8)} 0 0 0 ${n2(wrx)} ${n2(wy)}" fill="none" stroke="#fff" stroke-width="5" opacity=".9"/>`
    + `<path d="M${n2(-wrx + 20)} ${n2(wy + 14)} Q0 ${n2(wy + 26 + wob)} ${n2(wrx - 20)} ${n2(wy + 14)}" fill="none" stroke="#fff" stroke-width="3" opacity=".45"/>`;
  if (kind === "iced") front += iceCube(-70, wy - 6 + 2 * Math.sin(t * 1.7), 1, -12) + iceCube(55, wy - 4 + 2 * Math.sin(t * 1.4 + 1), .9, 18) + iceCube(-8, wy + 2 + 2 * Math.sin(t * 1.9 + 2), .8, 6);
  front += `<path d="${body(BWL.rim)}" fill="none" stroke="#5E95B8" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M${-BWL.rx} ${BWL.rim} A${BWL.rx} ${BWL.ry} 0 0 0 ${BWL.rx} ${BWL.rim}" fill="none" stroke="#5E95B8" stroke-width="7"/>`
    + `<path d="M${n2(-BWL.rx + 26)} ${BWL.rim + 30} Q${n2(-BWL.rx + 18)} -110 ${n2(-BWL.fx + 10)} -40" stroke="#fff" stroke-width="9" fill="none" opacity=".6" stroke-linecap="round"/>`;
  if (o.tag) { const w = tw(o.tag, 34, 700, FAM18) + 40; front += `<g transform="translate(${n2(o.tagX === undefined ? -100 : o.tagX)} ${o.tagY || -44}) rotate(${o.tagRot === undefined ? -3 : o.tagRot})"><rect x="${n2(-w / 2)}" y="-28" width="${n2(w)}" height="56" rx="8" fill="#FFFDF4" stroke="${P.ink}" stroke-width="4"/>${T(0, 12, o.tag, 34, o.tagCol || P.ink, { read: 1 })}</g>`; }
  return { back, front }; }
// a bowl at (x, y) scale k with `mid` (screen units) between its back and its front
const bowlAt = (t, x, y, k, o = {}, mid = "") => { const b = bowlE18(t, o); return TF(x, y, k, b.back) + mid + TF(x, y, k, b.front); };
// screen point of a point (u, v) of a bowl drawn at (x, y, k)
const bowlPt = (x, y, k, u, v) => [x + u * k, y + v * k];

/* ---------------------------------------------------------------- the stand that holds a thermometer in a bowl ---------------------------------------------------------------- */
// screen units: the bowl at (bx, by) scale k; the thermometer upright at the bowl's middle, its bulb's centre at bowl y -70 (the middle of
// the water: clear of the bottom and the sides), drawn at scale k * tk; the stand's foot on the table to the right (or o.left)
function thermoInBowl(t, bx, by, k, o = {}) { const tk = o.tk || .62, kk = k * tk, cx = bx + (o.dx || 0) * k, cy = by + (o.bulbY === undefined ? -70 : o.bulbY) * k, dir = o.left ? -1 : 1;
  const clampY = cy + thY(o.clampAt === undefined ? 95 : o.clampAt) * kk, sx = bx + dir * (BWL.rx + 70) * k, top = clampY - 90 * k;
  const stand = o.stand === false ? "" : `<rect x="${n2(sx - 70 * k)}" y="${n2(by - 16 * k)}" width="${n2(140 * k)}" height="${n2(18 * k)}" rx="${n2(6 * k)}" fill="#59616B" stroke="${P.ink}" stroke-width="${n2(3 * k + 1)}"/>`
    + `<path d="M${n2(sx)} ${n2(by - 14 * k)} V${n2(top)}" stroke="url(#e18Steel)" stroke-width="${n2(13 * k)}" stroke-linecap="round"/><path d="M${n2(sx)} ${n2(by - 14 * k)} V${n2(top)}" stroke="${P.ink}" stroke-width="${n2(2 * k)}" fill="none" opacity=".4"/>`
    + `<path d="M${n2(sx)} ${n2(clampY)} H${n2(cx + dir * 30 * kk)}" stroke="#7E8894" stroke-width="${n2(10 * k)}" stroke-linecap="round"/>`
    + `<rect x="${n2(cx - 50 * kk)}" y="${n2(clampY - 22 * kk)}" width="${n2(100 * kk)}" height="${n2(44 * kk)}" rx="${n2(10 * kk)}" fill="#B23A3A" stroke="${P.ink}" stroke-width="${n2(3 * k)}"/>`
    + `<rect x="${n2(sx - 16 * k)}" y="${n2(clampY - 16 * k)}" width="${n2(32 * k)}" height="${n2(32 * k)}" rx="${n2(5 * k)}" fill="#59616B"/>`;
  return { stand, th: TF(cx, cy, kk, thermoE18(t, { ...o.th, k: kk })), cx, cy, kk, levelY: cy + thY(o.th && o.th.T !== undefined ? o.th.T : 30) * kk }; }
// a whole bowl with its thermometer on the stand (the bulb seen through the water): returns svg
function bowlTh(t, x, y, k, bo = {}, to = {}) { const r = thermoInBowl(t, x, y, k, to), b = bowlE18(t, bo);
  return TF(x, y, k, b.back) + r.th + TF(x, y, k, b.front) + r.stand; }

/* ---------------------------------------------------------------- the digital and the infrared thermometers ---------------------------------------------------------------- */
// a digital clinical thermometer, lying across (origin its middle, about 560 x 90): the steel tip at the right, a white body, a grey
// window reading 37.0 °C (steady), one button
function digiE18(t, o = {}) { return `<path d="M-270 -34 Q-290 0 -270 34 H180 L240 12 V-12 L180 -34Z" fill="#FFFFFF" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`
  + `<path d="M240 -12 H292 Q306 0 292 12 H240Z" fill="url(#e18Steel)" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round"/>`
  + `<rect x="-200" y="-24" width="200" height="48" rx="8" fill="#BFD8C2" stroke="${P.ink}" stroke-width="4"/>` + `<text x="-100" y="13" font-family="${FAM18}" font-weight="700" font-size="36" fill="${P.ink}" text-anchor="middle">37.0 °C</text>`
  + `<circle cx="-238" cy="0" r="14" fill="#3A8DFF" stroke="${P.ink}" stroke-width="4"/><path d="M-250 -22 H160" stroke="#E8EEF5" stroke-width="5" opacity=".9"/>`; }
// an infrared thermometer (a handheld gun shape facing right; origin its middle), its window reading o.read; its aiming dot is drawn by the
// caller on the surface
function irE18(t, o = {}) { return `<path d="M-150 -70 H130 Q160 -70 160 -40 V-10 Q160 14 130 14 H-20 L-40 130 Q-44 150 -66 150 H-96 Q-118 150 -114 128 L-96 14 H-150 Q-176 14 -176 -28 Q-176 -70 -150 -70Z" fill="#3A8DFF" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`
  + `<rect x="160" y="-54" width="26" height="52" rx="6" fill="#59616B" stroke="${P.ink}" stroke-width="5"/><circle cx="173" cy="-28" r="9" fill="#FF4040"/>`
  + `<rect x="-140" y="-56" width="150" height="56" rx="8" fill="#BFD8C2" stroke="${P.ink}" stroke-width="4"/>` + `<text x="-65" y="-15" font-family="${FAM18}" font-weight="700" font-size="34" fill="${P.ink}" text-anchor="middle">${o.read || "45 °C"}</text>`
  + `<path d="M-60 14 L-72 64" stroke="#1F5FD0" stroke-width="12" stroke-linecap="round"/><path d="M-130 -62 H120" stroke="#fff" stroke-width="6" opacity=".35" stroke-linecap="round"/>`; }
// a frying pan seen from the side (origin: the middle of its base), handle to the right
const panE18 = () => `<ellipse cx="0" cy="-70" rx="240" ry="44" fill="#3E4450" stroke="${P.ink}" stroke-width="7"/><ellipse cx="0" cy="-66" rx="214" ry="34" fill="#5B6270"/>`
  + `<path d="M-240 -70 Q-232 0 -150 0 H150 Q232 0 240 -70" fill="#2F343E" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M236 -56 L470 -86 Q492 -88 490 -66 Q488 -46 466 -44 L232 -30Z" fill="#6B4A2E" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`;

/* ---------------------------------------------------------------- paws and feelings (icons) ---------------------------------------------------------------- */
// a paw coming down into the water, seen from the side (origin: the toe tips; the forearm rises to y -L): o.col fur, o.dark outline
function pawE18(o = {}) { const L = o.L || 260, c = o.col || "#6E9C97", d = o.dark || "#2F5853";
  const toe = (x, a) => `<g transform="translate(${x} -16) rotate(${a})"><path d="M-9 0 Q-11 30 0 40 Q11 30 9 0Z" fill="${c}" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M-3 40 L0 52 L3 40" fill="#F4EFD8" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/></g>`;
  return toe(-30, 18) + toe(-10, 6) + toe(10, -6) + toe(30, -18)
    + `<path d="M-38 ${-L} V-50 Q-42 -6 0 -6 Q42 -6 38 -50 V${-L}" fill="${c}" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`
    + [...Array(Math.floor((L - 70) / 34))].map((_, i) => `<path d="M-18 ${-70 - i * 34} q9 -10 18 0 q9 -10 18 0" stroke="${d}" stroke-width="4" fill="none" opacity=".55"/>`).join("")
    + `<path d="M-26 ${-L + 20} V-60" stroke="#fff" stroke-width="7" opacity=".22" stroke-linecap="round"/>`; }
// WARM (a small orange sun), COOL (a blue snowflake), SAME (an equals sign), in a disc (r 52 at k 1)
function feelIcon(kind, k = 1) { let s;
  if (kind === "warm") { s = `<circle r="56" fill="url(#e18Warm)" stroke="${P.ink}" stroke-width="6"/><circle r="20" fill="#FFE27A"/>` + [...Array(8)].map((_, i) => { const a = i * Math.PI / 4; return `<path d="M${n2(28 * Math.cos(a))} ${n2(28 * Math.sin(a))} L${n2(42 * Math.cos(a))} ${n2(42 * Math.sin(a))}" stroke="#FFE27A" stroke-width="7" stroke-linecap="round"/>`; }).join(""); }
  else if (kind === "cool") { s = `<circle r="56" fill="url(#e18Cool)" stroke="${P.ink}" stroke-width="6"/>` + [0, 1, 2].map((i) => `<g transform="rotate(${i * 60})"><path d="M0 -38 V38 M-10 -28 L0 -18 L10 -28 M-10 28 L0 18 L10 28" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`).join(""); }
  else s = `<circle r="56" fill="#B9A6FF" stroke="${P.ink}" stroke-width="6"/><path d="M-26 -12 H26 M-26 12 H26" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`;
  return TF(0, 0, k, s); }

/* ---------------------------------------------------------------- THE RIDE (screen units) ---------------------------------------------------------------- */
// inside the bore of the thermometer: the glass walls at x RT.l and RT.r, the red liquid up to the riders' feet at y o.Y (its curved top,
// lower in the middle), the scale's marks on the right wall: T (°C) at y o.Y - (T - o.T) * o.D (o.T = the reading at the liquid's top
// now; o.D px a degree); numbers every 5 (big; on the glass, readable, never mirrored); outside the glass: the bowl's water, tinted o.out
// ("warm" orange, "iced" blue, "tap" pale); o.l / o.r move the walls
function tubeWorld(t, o = {}) { const l = o.l || 650, r = o.r || 1270, Y = o.Y || 780, D = o.D || 64, Tn = o.T, out = o.out || "tap", m = 46;
  const OUT = { warm: ["#F7A35C", "#FFD8A8"], iced: ["#2F7FD0", "#A9DBFF"], tap: ["#5FA8D8", "#CDEBFB"] }[out];
  let s = `<defs><linearGradient id="trOut${out}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${OUT[0]}"/><stop offset=".5" stop-color="${OUT[1]}"/><stop offset="1" stop-color="${OUT[0]}"/></linearGradient></defs>`
    + `<rect width="1920" height="1080" fill="url(#trOut${out})"/>`;
  if (out === "iced") s += [...Array(5)].map((_, i) => iceCube(150 + i * 420 + 40 * Math.sin(t * .6 + i), 120 + 60 * hash(i, 3) + 10 * Math.sin(t + i), 2.2, 10 * Math.sin(i * 2)) ).join("");
  // the white enamel strip behind the bore (we stand in front of it), the bore inside
  s += `<rect x="${l}" y="-20" width="${r - l}" height="1120" fill="#F7FBFF"/>`;
  // the red liquid: its top a curve, lower in the middle (it wets the glass); a few slow highlights
  s += `<path d="M${l} 1100 V${Y - m} Q${(l + r) / 2} ${Y + m * .9} ${r} ${Y - m} V1100Z" fill="url(#e18Red)"/>`
    + `<path d="M${l + 30} ${Y - m + 10} Q${(l + r) / 2} ${Y + m * .7} ${r - 30} ${Y - m + 10}" stroke="#FF8A8A" stroke-width="8" fill="none" opacity=".8"/>`
    + [0, 1, 2].map((i) => `<path d="M${n2(l + 90 + i * 190 + 20 * Math.sin(t + i))} ${Y + 80} V1100" stroke="#fff" stroke-width="14" opacity=".08"/>`).join("");
  // the scale on the right wall: a mark every degree, longer every 5 with its number
  let mk = "", nm = ""; for (let q = Math.floor(Tn - (1100 - Y) / D) - 1; q <= Math.ceil(Tn + Y / D) + 1; q++) { const y = Y - (q - Tn) * D; if (y < -40 || y > 1120) continue;
    mk += `M${r + 4} ${n2(y)} h${q % 5 === 0 ? 120 : 60}`; if (q % 5 === 0 && y > 150) nm += `<text x="${r + 140}" y="${n2(y + 24)}" font-family="${FAM18}" font-weight="700" font-size="70" fill="${P.ink}" stroke="#fff" stroke-width="10" paint-order="stroke">${q}</text>`; }
  // the thick glass walls, their shine
  s += `<rect x="${l - 120}" y="-20" width="120" height="1120" fill="#BFE3F7" opacity=".82"/><rect x="${r}" y="-20" width="120" height="1120" fill="#BFE3F7" opacity=".82"/>`
    + `<path d="M${l} -20 V1100 M${r} -20 V1100" stroke="${P.ink}" stroke-width="8"/><path d="M${l - 70} 30 V1050 M${r + 90} 30 V1050" stroke="#fff" stroke-width="16" opacity=".45" stroke-linecap="round"/>`
    + `<path d="${mk}" stroke="${P.ink}" stroke-width="9" stroke-linecap="round"/>` + nm;
  return s; }

/* ---------------------------------------------------------------- Basil's notes ---------------------------------------------------------------- */
// EP17's easel (origin = the middle of its feet; the cream sheet x -760..760, y -930..-190), Basil's two lines with a small drawing each:
// 1 "Temperature is measured / in degree Celsius." (a thermometer with its °C marks) · 2 "Read the thermometer / as soon as the bulb goes
// in." (a thermometer just dipped into a beaker, the red liquid still moving). o.strike: red through "as soon as the bulb goes in." ·
// o.fix: "when the red liquid stops / rising or falling." written in green under it (wipes in from the left)
const NTS18 = 46, NX18 = -650;
function miniBeaker(x, y, k, mv) { return TF(x, y, k, `<path d="M-60 -120 V-10 Q-60 0 -50 0 H50 Q60 0 60 -10 V-120" fill="#EAF6FD" stroke="#5E95B8" stroke-width="6"/><path d="M-56 -70 H56 V-10 Q56 -4 50 -4 H-50 Q-56 -4 -56 -10Z" fill="#9FD3F2" opacity=".8"/>`)
  + TF(x, y - 40 * k, k * .26, thermoE18(0, { T: 22, scale: false, moving: mv })); }
function easel18(t, o = {}) { const lit = o.lit || [0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = P.ink) => `<text x="${n2(x)}" y="${y}" font-family="${FAM18}" font-weight="700" font-size="${NTS18}" fill="${col}">${esc(txt)}</text>`;
  if (lit[0] > .02) s += `<rect x="-728" y="-800" width="1100" height="150" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[0])}"/>`;
  s += `<circle cx="-694" cy="-762" r="28" fill="#4FA23A"/>` + T(-694, -749, "1", 38, "#fff") + row(NX18, -748, "Temperature is measured") + row(NX18, -680, "in degree Celsius.") + `<path d="M-720 -644 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  if (lit[1] > .02) s += `<rect x="-728" y="-628" width="1100" height="150" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[1])}"/>`;
  const w2 = tw("as soon as the bulb goes in.", NTS18, 700, FAM18);
  s += `<circle cx="-694" cy="-590" r="28" fill="#4FA23A"/>` + T(-694, -577, "2", 38, "#fff") + row(NX18, -576, "Read the thermometer") + row(NX18, -508, "as soon as the bulb goes in.", st > .5 ? "#8E86A8" : P.ink);
  if (st > .02) s += `<path d="M${NX18 - 6} -524 H${n2(NX18 - 6 + (w2 + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const wf = Math.max(tw("when the red liquid stops", NTS18, 700, FAM18), tw("rising or falling.", NTS18, 700, FAM18)), cid = e18id("nfx");
    s += `<clipPath id="${cid}"><rect x="${NX18 - 10}" y="-480" width="${n2(fx * (wf + 30))}" height="150"/></clipPath><g clip-path="url(#${cid})">${row(NX18, -440, "when the red liquid stops", "#1F8A4C")}${row(NX18, -376, "rising or falling.", "#1F8A4C")}</g>`; }
  s += `<path d="M-720 -340 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  // the drawings: line 1 a thermometer (°C); line 2 a thermometer just dipped into a beaker (still moving; still once fixed)
  s += TF(560, -660, .2, thermoE18(0, { T: 25 })) + T(640, -720, "°C", 44, "#C2410C");
  s += miniBeaker(560, -380, 1, 1 - fx);
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${P.ink}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="740" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="100" rx="18" fill="#DDF3E8"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -858, "MY NOTES", 58, "#1F7A5A", { a: "start", ls: 5 }) + s; }

/* ---------------------------------------------------------------- the card pictures ---------------------------------------------------------------- */
// the middle bowl (tap water) with two paws in it; above each paw what it feels: 1 WARM | COOL · 2 the same | the same · 3 COOL | COOL.
// Picture box x -220..220, y -180..140.
function cardPic18(t, n) { const L = [["warm", "cool"], ["same", "same"], ["cool", "cool"]][n - 1];
  let s = `<rect x="-230" y="-200" width="460" height="360" fill="#E4F1FA"/>`;
  const pw = (x) => TF(x, -30, .5, pawE18({ L: 260 }));
  s += bowlAt(t, 0, 130, .82, { kind: "tap", ph: n }, pw(-62) + pw(62));
  s += TF(-125, -118, .62, feelIcon(L[0])) + TF(125, -118, .62, feelIcon(L[1]));
  if (n === 2) s += `<path d="M-24 -126 H24 M-24 -108 H24" stroke="${P.ink}" stroke-width="8" stroke-linecap="round"/>`;
  return s; }
