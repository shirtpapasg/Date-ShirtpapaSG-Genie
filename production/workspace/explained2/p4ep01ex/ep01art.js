// ep01art.js: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026): the code art of the episode (no new paintings).
// Loaded after ep22art.js. Built on the old P4 EP1's true bike (artp4.js: bikeP4, the chain loop BIKELOOP, gearP4, wheelP4, bellP4, the chain
// world jWorld for the ride, rainTreeP4) and P4 EP5's see-through child (ep5art.js bodyE5).
//   bikeE01        Momo's bike standing, drive side to camera, front at the RIGHT (a blue frame): bikeP4 recoloured
//   bikeUD01       Momo's bike UPSIDE DOWN on its saddle and handlebars (a rotation by 180 degrees: never mirrored), origin = the mat top under
//                  it; o.chain 0 = OFF (hanging loose in a loop over the chain stay, clear of the front gear), 0..1 being hooked back on (from
//                  the back gear along the top run to the front gear), 1 = ON; o.crank (radians: the pedals and the front gear turn with it;
//                  the back gear and the back wheel turn only when the chain is on), o.rw (the back wheel's own angle), o.blur / o.pedalBlur
//   matE01         the rubber mat under the upside-down bike (origin = its top middle)
//   heldClothE01   Momo's polishing cloth, drawn in her POINTING painting at the paw (lib.js buddy0 o.held; it moves with her)
//   cardPicE01     the three card pictures (1 BACK WHEEL SPINS · 2 PEDALS GET STUCK · 3 PEDALS SPIN, WHEEL STILL)
//   easelE01       Pip's MY NOTES easel (o.lit, o.strike (red through "always stops"), o.fix (the green "is likely to be affected"); its line-2
//                  doodle changes with the fix: the bike with its bell gone and a STOP sign -> the same bike still rolling, a small warning)
//   noBellBike01 / noBrakeBike01   the two bikes with no rider (WITHOUT A BELL: the bell gone; WITHOUT BRAKES: the brake cable hanging loose)
// THE SCIENCE IN THE PICTURES (the script's science checks): the pedals turn the FRONT GEAR (fixed to the cranks); the chain joins the front
// gear to the BACK GEAR on the back wheel's hub (never to the front wheel); with the chain off, the pedals and the front gear spin freely and
// the back gear and the back wheel stay still. Rim brakes with levers on the handlebar; the bell on the handlebar.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + `<linearGradient id="e01Frame" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4C9BFF"/><stop offset="1" stop-color="#1F5FD0"/></linearGradient>`
  + `<linearGradient id="e01Mat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4E7A5A"/><stop offset="1" stop-color="#2F5A3E"/></linearGradient>`)(window.XDEFSE4C);
const MB01 = (s) => s.replace(/url\(#bkFrame\)/g, "url(#e01Frame)").replace(/#7A2214/g, "#143D8A");
function bikeE01(t, o = {}) { return MB01(bikeP4(t, { stand: true, ...o })); }
const UD01 = 386;
const BELL01 = [110, -356];   // the bell on the bar beside the stem (bike units), drawn x1.5 so it reads; upside down it clears the mat   // the saddle's top in bike units: the bike stands on it (and on the grips) when upside down
// a loose chain along a list of points (screen units of the caller), links every p px
function chainAlong(pts, p = 9.4, w = 7.5) { const seg = []; let L = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  const at = (s) => { let i = 0; while (i < seg.length - 1 && s > seg[i]) { s -= seg[i]; i++; } const u = seg[i] ? s / seg[i] : 0; return [lerp(pts[i][0], pts[i + 1][0], u), lerp(pts[i][1], pts[i + 1][1], u)]; };
  const n = Math.floor(L / p), q = []; for (let k = 0; k <= n; k++) q.push(at(k * p)); let s = "";
  for (let k = 0; k < q.length - 1; k++) s += `<path d="M${n2(q[k][0])} ${n2(q[k][1])} L${n2(q[k + 1][0])} ${n2(q[k + 1][1])}" stroke="${k % 2 ? "#4A5058" : "#2E3238"}" stroke-width="${w}" stroke-linecap="round"/>`;
  return s + q.map(([x, y]) => `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(w * .34)}" fill="#AEB6C0"/>`).join(""); }
// the drooping loop of chain (in the upside-down bike's frame: y up is negative, the mat at 0), hanging from the chain stay between x 118 and 232
function chainDrape01(t, op = 1) { if (op <= .01) return ""; const sw = 5 * Math.sin(t * 1.4), stay = (x) => lerp(-294, -268, (x - 40) / 215);
  const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40, x = lerp(118, 232, u) + sw * Math.sin(u * Math.PI), y = lerp(stay(118), stay(232), u) + 7; const sag = Math.sin(u * Math.PI); pts.push([x + 14 * Math.sin(u * Math.PI * 2) * sag, y + 158 * Math.pow(sag, .8)]); }
  return OP(op, chainAlong(pts)); }
function bikeUD01(t, o = {}) { const cr = o.crank || 0, on = clamp(o.chain || 0), full = on >= .999, sh = full ? BK.r1 * cr : 0;
  const inner = MB01(bikeP4(t, { crank: cr, sh, rw: full ? sh / BK.r2 : (o.rw || 0), chain: on > .001 ? on : 0, brakes: o.brakes === undefined ? 1 : o.brakes, bell: 0, stand: false, blur: o.blur || 0, pedalBlur: o.pedalBlur || 0, lit: o.lit || 0 }))
    + (o.bell === 0 ? "" : TF(BELL01[0], BELL01[1], 1.5, bellP4(o.ring || 0)) + (o.shine ? OP(o.shine, `<g transform="translate(${BELL01[0]} ${BELL01[1] - 14})">${[0, 1, 2].map((i) => { const a = t * 2 + i * 2.1, r = 40 + 6 * Math.sin(t * 7 + i); return `<path d="M${n2(r * Math.cos(a))} ${n2(r * Math.sin(a) - 6)} m-7 0 h14 m-7 -7 v14" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`; }).join("")}</g>`) : ""));
  return `<g transform="translate(0 ${-UD01}) rotate(180)">${inner}</g>` + chainDrape01(t, full ? 0 : 1 - on); }
// a point of the upside-down bike in its own frame (bike units in, frame units out): (x, y) -> (-x, -y - UD01)
const udPt = (p) => [-p[0], -p[1] - UD01];
function matE01(w = 980) { return `<ellipse cx="0" cy="34" rx="${w / 2 + 30}" ry="22" fill="${P.ink}" opacity=".18"/><path d="M${-w / 2} 0 L${w / 2} 0 L${w / 2 + 26} 30 L${-w / 2 - 26} 30Z" fill="#2B4A35"/><path d="M${-w / 2 + 6} -16 L${w / 2 - 6} -16 L${w / 2} 0 L${-w / 2} 0Z" fill="url(#e01Mat)"/>`
  + [...Array(9)].map((_, i) => `<path d="M${n2(-w / 2 + 40 + i * (w - 80) / 8)} -14 l-6 14" stroke="#6E9A78" stroke-width="3" opacity=".6"/>`).join(""); }
// Momo's polishing cloth, in her POINTING painting at the paw (sprite px 490, 255); it rubs in a small circle (polishing)
function heldClothE01(o = {}) { return (name, t) => { if (!/^momo_pointing/.test(name)) return ""; const a = o.still ? 0 : t * 11, dx = 6 * Math.cos(a), dy = 5 * Math.sin(a);
  return `<g transform="translate(${n2(486 + dx)} ${n2(262 + dy)}) rotate(${n2(-14 + 6 * Math.sin(a))}) scale(.72)"><path d="M-46 -20 Q-20 -40 18 -30 Q48 -24 52 6 Q40 30 6 34 Q-30 40 -50 18 Q-60 0 -46 -20Z" fill="#FFE066" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round"/>`
    + `<path d="M-30 -18 Q-6 -8 30 -16 M-34 6 Q0 16 36 6" stroke="#E0B400" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-40 22 l-14 18 M-20 30 l-6 20" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/></g>`; }; }

/* ---------------------------------------------------------------- the card pictures ---------------------------------------------------------------- */
// picture box x -220..220, y -180..140: Momo's bike upside down, its chain off (all three), then 1 the back wheel spinning (motion arcs),
// 2 the pedals jammed (a tangle at the front gear, jam marks), 3 the pedals spinning (a blur round the cranks), the back wheel still
function cardPicE01(t, n) { const k = .9, x0 = -150, y0 = 240; let s = `<rect x="-230" y="-200" width="460" height="360" fill="#EAF4FF"/>` + TF(x0, y0, k, matE01(860));
  const cr = n === 3 ? t * 7 : n === 2 ? .6 : 0;
  s += TF(x0, y0, k, bikeUD01(t, { chain: 0, crank: cr, rw: n === 1 ? -t * 6 : 0, blur: n === 1 ? 1 : 0, pedalBlur: n === 3 ? 1 : 0 }));
  const rw = udPt(BK.RA), fg = udPt(BK.BB);
  if (n === 1) s += [0, 1, 2].map((i) => { const a0 = -t * 4 + i * 2.1, R = 150; return `<path d="M${n2(x0 + k * (rw[0] + R * Math.cos(a0)))} ${n2(y0 + k * (rw[1] + R * Math.sin(a0)))} A${R * k} ${R * k} 0 0 0 ${n2(x0 + k * (rw[0] + R * Math.cos(a0 - .9)))} ${n2(y0 + k * (rw[1] + R * Math.sin(a0 - .9)))}" stroke="#1F5FD0" stroke-width="8" fill="none" stroke-linecap="round"/>`; }).join("");
  if (n === 2) { const cx = x0 + k * fg[0], cy = y0 + k * fg[1]; s += `<g transform="translate(${n2(cx)} ${n2(cy)})">${chainAlong([[-40, -20], [-10, -46], [30, -30], [10, 0], [-30, 10], [-10, 40], [34, 30]], 7, 6)}</g>`
    + [[-1, -1], [1, -1], [1, 1]].map(([a, b]) => `<path d="M${n2(cx + a * 62)} ${n2(cy + b * 50)} l${a * 26} ${b * 18}" stroke="#E1251B" stroke-width="9" stroke-linecap="round"/>`).join(""); }
  return s; }

/* ---------------------------------------------------------------- the two bikes with no rider ---------------------------------------------------------------- */
const noBellBike01 = (t, o = {}) => bikeE01(t, { chain: 1, crank: o.crank || 0, sh: o.crank ? BK.r1 * o.crank : 0, bell: 0, brakes: 1, blur: o.blur || 0 }) + `<circle cx="${BK.HT[0] - 24}" cy="${BK.HT[1] - 70}" r="26" fill="none" stroke="${P.ink}" stroke-width="5" stroke-dasharray="8 8" opacity=".55"/>`;
// WITHOUT BRAKES: no calipers; the lever on the handlebar with its cable hanging loose
const noBrakeBike01 = (t, o = {}) => bikeE01(t, { chain: 1, bell: 1, brakes: 0 }) + `<path d="M${BK.HT[0] - 62} ${BK.HT[1] - 48} q-6 22 -26 30" stroke="#59616B" stroke-width="6" fill="none" stroke-linecap="round"/>`
  + `<path d="M${BK.HT[0] - 66} ${BK.HT[1] - 46} C${BK.HT[0] - 70 + 6 * Math.sin(t * 1.6)} ${BK.HT[1] + 30} ${BK.HT[0] - 20} ${BK.HT[1] + 60} ${BK.HT[0] - 40 + 8 * Math.sin(t * 1.6 + 1)} ${BK.HT[1] + 130}" stroke="#2B2F36" stroke-width="4" fill="none"/>`;

/* ---------------------------------------------------------------- Pip's MY NOTES easel ---------------------------------------------------------------- */
const NTS01 = 46, NX01 = -650;
function easelE01(t, o = {}) { const lit = o.lit || [0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = P.ink, z = NTS01) => `<text x="${n2(x)}" y="${y}" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  if (lit[0] > .02) s += `<rect x="-728" y="-800" width="1160" height="150" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[0])}"/>`;
  s += `<circle cx="-694" cy="-762" r="28" fill="#4FA23A"/>` + T(-694, -749, "1", 38, "#fff") + row(NX01, -748, "A system is made up of") + row(NX01, -680, "different parts.") + `<path d="M-720 -644 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  if (lit[1] > .02) s += `<rect x="-728" y="-628" width="1160" height="150" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[1])}"/>`;
  const pre = "the whole system ", w = "always stops.", wp = tw(pre, NTS01, 700, FAM22), ww = tw("always stops", NTS01, 700, FAM22);
  s += `<circle cx="-694" cy="-590" r="28" fill="#4FA23A"/>` + T(-694, -577, "2", 38, "#fff") + row(NX01, -576, "When one part stops working,") + row(NX01, -508, pre) + row(NX01 + wp, -508, w, st > .5 ? "#8E86A8" : P.ink);
  if (st > .02) s += `<path d="M${n2(NX01 + wp - 6)} -524 H${n2(NX01 + wp - 6 + (ww + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const fw = "is likely to be affected.", z = NTS01 + 2, wf = tw(fw, z, 700, FAM22), cid = e22id("nfx01");
    s += `<clipPath id="${cid}"><rect x="${n2(NX01 + wp - 30)}" y="-478" width="${n2(fx * (wf + 60))}" height="84"/></clipPath><g clip-path="url(#${cid})"><text x="${n2(NX01 + wp - 40)}" y="-424" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="#1F8A4C">${fw}</text><path d="M${n2(NX01 + wp - 62)} -468 l14 -16 l14 16" stroke="#1F8A4C" stroke-width="6" fill="none" stroke-linecap="round"/></g>`; }
  s += `<path d="M-720 -380 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  // the doodles: line 1 a bicycle with its parts labelled; line 2 a bicycle with its bell gone: a STOP sign (the mistake) -> rolling on, a small
  // warning sign (the fix), cross-faded
  s += `<g transform="translate(560 -690) scale(.26)">${bikeE01(t, { chain: 1 })}</g>` + [[470, -800, 430, -760], [650, -800, 606, -760], [520, -662, 500, -712]].map(([a, b, c, d]) => `<path d="M${a} ${b} L${c} ${d}" stroke="${P.ink}" stroke-width="3"/><rect x="${a - 26}" y="${b - 12}" width="52" height="14" rx="4" fill="#FFE28A" stroke="${P.ink}" stroke-width="2"/>`).join("");
  const sw = clamp((fx - .3) / .5);
  s += `<g transform="translate(${n2(540 + 26 * sw * Math.sin(t * 2))} -470) scale(.24)">${noBellBike01(t, { crank: sw * t * 3 })}</g>`;
  s += OP(1 - sw, `<g transform="translate(668 -560)"><path d="M-20 -48 H20 L48 -20 V20 L20 48 H-20 L-48 20 V-20Z" fill="#E1251B" stroke="#fff" stroke-width="5"/>${T(0, 10, "STOP", 26, "#fff")}</g>`);
  s += OP(sw, `<path d="M430 -440 h-40 M436 -470 h-50" stroke="${P.ink}" stroke-width="5" stroke-linecap="round" opacity=".5"/><g transform="translate(672 -580)"><path d="M0 -40 L42 34 H-42Z" fill="${P.sun}" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round"/>${T(0, 26, "!", 44, P.ink)}</g>`);
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${P.ink}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="740" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="100" rx="18" fill="#E7E0FF"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -858, "MY NOTES", 58, "#5B3FD6", { a: "start", ls: 5 }) + s; }
