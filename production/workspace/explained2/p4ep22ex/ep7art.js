// ep7art.js: P4 EP7 Explained "Digestion Part 2: Small and Large Intestines" (29 Nov 2026): the code art of the episode (no new paintings).
// Loaded after ep6art.js (it uses INK5, bdSkin, bdGlow, bdBlood from ep5art.js; bdSilhouette / bdEyes / BD / smoothD (the front-view
// child of P4 EP5); SAL, bolusE6, biteE6, stomachRoom, bloodWall from ep6art.js).
//   frontE7: the SEE-THROUGH CHILD, FRONT VIEW (a plain outline diagram, never a buddy; two plain eyes and a small mouth, no voice) with the
//            whole digestive system as ONE connected tube: the mouth, the gullet down the neck and chest, the J-shaped STOMACH under the
//            ribs on the body's left (the viewer's right), the SMALL INTESTINE (narrow, long, coiled in the middle of the belly, joined to
//            the stomach's lower end), the LARGE INTESTINE (wide, framing the coils: up the body's right, across, down the body's left) and
//            a short end tube to the bottom of the body (not named: the P4 list of parts stops at the large intestine). Organs pink / red /
//            salmon, never purple; the small intestine joins the large intestine low on the body's right.
//   coilE7 (the small intestine alone, coiled -> partly unwound), the ride sets smallTunnel (a narrow, winding tunnel), largeTunnel (a
//   wide tunnel with pouches; water drops leave through its walls), junctionE7 (the narrow tube opening into the wide one), skinE7 (a piece
//   of leafy-green vegetable skin the trio ride; it gets drier), tinyBit / waterDrop, hookE7 (the tube stretched along the void deck past
//   three pillars), partPic7 (the card pictures).
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + `<radialGradient id="e7Skin" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#9BE06A"/><stop offset=".6" stop-color="#4FA23A"/><stop offset="1" stop-color="#2F6E22"/></radialGradient>`
  + `<radialGradient id="e7SkinDry" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#B8B66A"/><stop offset=".6" stop-color="#8A8A3E"/><stop offset="1" stop-color="#5E5E28"/></radialGradient>`
  + `<radialGradient id="e7Tun" cx=".5" cy=".45" r=".8"><stop offset="0" stop-color="#C85A5A"/><stop offset=".7" stop-color="#8E2E36"/><stop offset="1" stop-color="#4E1220"/></radialGradient>`
  + `<radialGradient id="e7Big" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#F7B0A0"/><stop offset=".7" stop-color="#E08572"/><stop offset="1" stop-color="#B85A4C"/></radialGradient>`)(window.XDEFSE4C);
const SI_COL = { o: "#B5523A", i: "#F7B5A0", hi: "#FFDCCD" }, LI_COL = { o: "#93372C", i: "#E58A78", hi: "#F8BBAA" };
const DROP = { fill: "#BFE6FF", stroke: "#2F7FC0" };   // water: light blue with a darker blue edge

/* ---------------------------------------------------------------- geometry helpers ---------------------------------------------------------------- */
// dense points along a Catmull-Rom curve through P (n points per segment)
function crPts(P, n = 12) { const out = []; for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
  for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u; out.push([0, 1].map((j) => .5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3))); } }
  out.push(P[P.length - 1].slice()); return out; }
const plD = (pts) => pts.map((p, i) => (i ? "L" : "M") + n2(p[0]) + " " + n2(p[1])).join(" ");
// the point at fraction u of a polyline's length, with its direction angle (radians)
function alongPts(pts, u) { if (!pts._len) { let L = 0; pts._cum = [0]; for (let i = 1; i < pts.length; i++) { L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); pts._cum.push(L); } pts._len = L; }
  const d = clamp(u) * pts._len; let i = 1; while (i < pts.length - 1 && pts._cum[i] < d) i++; const a = pts[i - 1], b = pts[i], f = (d - pts._cum[i - 1]) / Math.max(1e-6, pts._cum[i] - pts._cum[i - 1]);
  return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), Math.atan2(b[1] - a[1], b[0] - a[0])]; }
// a tube along a path: a dark outer stroke, the light inside, a thin highlight
const tubeD = (d, w, c, o = {}) => `<path d="${d}" stroke="${c.o}" stroke-width="${n2(w + (o.edge || 6))}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${c.i}" stroke-width="${n2(w)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
  + (o.hi === false ? "" : `<path d="${d}" stroke="${c.hi}" stroke-width="${n2(w * .22)}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".7" transform="translate(${n2(-w * .12)} ${n2(-w * .14)})"/>`);

/* ---------------------------------------------------------------- the front view ---------------------------------------------------------------- */
// local units = P4 EP5's child (bodyE5): the origin between the feet, the head centre at (0, -872), the torso -770 .. -372.
// the gullet: from the mouth down the neck and the chest to the top of the stomach
const GUL7 = [[0, -828], [0, -790], [-2, -720], [-3, -664], [2, -644], [14, -634]];
// the stomach (a J-shaped bag on the body's left = the viewer's right; its lower end, the exit, towards the middle)
const STO7_D = "M8 -646 Q20 -676 66 -670 Q118 -662 120 -612 Q120 -570 88 -553 Q54 -540 20 -550 Q0 -556 -14 -552 L-15 -570 Q4 -580 26 -582 Q50 -586 56 -606 Q60 -624 42 -630 Q26 -634 20 -624 Q14 -616 8 -618 Z";
const STO7_TRACE = "M8 -646 Q22 -678 64 -674 Q120 -668 124 -616 Q126 -574 92 -554 Q58 -538 24 -546 Q2 -552 -14 -546";
const STO7_EXIT = [-14, -560];
// the small intestine: from the stomach's exit, down (behind the large intestine's top) into six coiled rows, then to the large intestine
const SI_ROWS = [-506, -490, -474, -458, -442, -426];
const SI7 = (() => { const P = [[-13, -560], [-24, -546], [-38, -530], [-56, -514]];
  SI_ROWS.forEach((y, i) => { const dir = i % 2 ? -1 : 1, xs = [-62, -40, -18, 4, 26, 48, 64]; (dir > 0 ? xs : xs.slice().reverse()).forEach((x, k) => P.push([x, y + 2.6 * Math.sin(x * .09 + i * 1.7)]));
    if (i < SI_ROWS.length - 1) P.push([dir * 72, y + 8]); });
  P.push([-74, -420], [-84, -414]); return crPts(P, 8); })();
const SI7_D = plD(SI7);
// the large intestine: from low on the body's right (the viewer's left: where the small intestine joins), up, across under the stomach,
// down the body's left, then to the middle and the short end tube at the bottom of the body
const LI7 = crPts([[-96, -400], [-98, -440], [-98, -490], [-94, -526], [-70, -540], [-30, -538], [10, -536], [50, -540], [84, -534], [98, -512], [100, -470], [98, -430], [88, -410], [60, -400], [28, -398], [10, -392]], 8);
const LI7_D = plD(LI7);
const END7 = [[10, -392], [6, -382], [4, -372]];
const END7_D = plD(END7);
const MOUTH7 = [0, -832];
// the parts' label points (local)
const FP7 = { mouth: [0, -832], gullet: [-2, -700], stomach: [80, -606], small: [-20, -474], large: [-98, -470], largeTop: [-40, -538], end: [6, -384], belly: [0, -480] };
// the whole food path (for the food dot): mouth -> gullet -> stomach -> small intestine -> large intestine -> the end
const FOOD7 = [...crPts(GUL7, 6), [30, -640], [70, -640], [96, -610], [80, -576], [40, -566], ...SI7, ...LI7, ...END7];
function gutLayers(t, o = {}) { const L = {}, wob = (k) => o.still ? 0 : Math.sin(t * 2.2 + k) * .8;
  L.mouth = `<ellipse cx="0" cy="-832" rx="18" ry="9" fill="#C4475F" stroke="#7E1E36" stroke-width="3"/>`;
  L.gullet = tubeD(plD(crPts(GUL7, 6)), 11, { o: "#B5523A", i: "#F4A07A", hi: "#FFD0B8" }, { edge: 5 });
  L.stomach = `<path d="${STO7_D}" fill="url(#e6Sto)" stroke="#B5523A" stroke-width="5" stroke-linejoin="round"/><path d="M66 -650 Q104 -638 108 -606 M58 -622 Q90 -612 94 -584" stroke="#D0684C" stroke-width="3.5" fill="none" opacity=".7" stroke-linecap="round"/>`;
  L.small = `<g transform="translate(0 ${n2(wob(1))})">${tubeD(SI7_D, 9.5, SI_COL, { edge: 4.5 })}</g>`;
  // the large intestine: a wide tube with pouches (short cross lines), a rounded start where the small intestine joins
  let ha = ""; for (let i = 4; i < LI7.length - 6; i += 5) { const [x, y, a] = alongPts(LI7, i / (LI7.length - 1)), nx = -Math.sin(a), ny = Math.cos(a); ha += `<path d="M${n2(x - nx * 11)} ${n2(y - ny * 11)} L${n2(x + nx * 11)} ${n2(y + ny * 11)}" stroke="${LI_COL.o}" stroke-width="2.6" opacity=".6"/>`; }
  L.large = `<circle cx="-96" cy="-400" r="15" fill="${LI_COL.i}" stroke="${LI_COL.o}" stroke-width="5"/>` + tubeD(LI7_D, 22, LI_COL, { edge: 6 }) + ha;
  L.end = tubeD(END7_D, 12, LI_COL, { edge: 5, hi: false });
  return L; }
// the whole child. o.lit = {mouth, gullet, stomach, small, large, end} (0..1); o.base = the unlit opacity (default .55); o.blink; o.look;
// o.food = the food dot's place along the whole tube (0 mouth .. 1 the end), or o.foods = [u, ...]; o.body = false draws the organs only
const GUT_ORDER = ["small", "large", "end", "gullet", "stomach", "mouth"];   // the small intestine passes BEHIND the large intestine's top
function frontE7(t, o = {}) { const Lt = o.lit || {}, base = o.base === undefined ? .55 : o.base, op = (k) => clamp(base + (1 - base) * (Lt[k] || 0)), gl = (k) => Lt[k] || 0;
  const lay = gutLayers(t, o); let s = o.body === false ? "" : bdSilhouette({});
  const glowC = "#FFE36E";
  for (const k of GUT_ORDER) { const g = gl(k), a = op(k); if (a < .01) continue;
    if (g > .02) s += `<g filter="url(#bdGlow)" opacity="${n2(.85 * g)}">${lay[k].replace(/fill="url\(#[a-zA-Z0-9]+\)"/g, `fill="${glowC}"`).replace(/fill="#[0-9A-Fa-f]{6}"/g, `fill="${glowC}"`).replace(/stroke="#[0-9A-Fa-f]{6}"/g, `stroke="${glowC}"`)}</g>`;
    s += OP(a, lay[k]); }
  for (const u of (o.foods || (o.food !== undefined && o.food >= 0 ? [o.food] : []))) { const [x, y] = alongPts(FOOD7, u); s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="7.5" fill="#FFD24A" stroke="#9C6A2E" stroke-width="2.5"/><circle cx="${n2(x - 2)}" cy="${n2(y - 2)}" r="2" fill="#fff"/>`; }
  if (o.body !== false) s += bdEyes({ blink: o.blink || 0, look: o.look || 0 });
  return s; }
const blinkE7 = (t, ph = 0) => { const u = ((t + ph) % 3.9); return u < .12 ? Math.sin(u / .12 * Math.PI) : 0; };

/* ---------------------------------------------------------------- the small intestine alone: coiled -> partly unwound ---------------------------------------------------------------- */
// u = 0: the coils as in the belly (screen: centred at (cx, cy), scale k); u = 1: the same tube laid out in a long sweeping wave across the frame
const COIL_N = 260;
const COIL_A = (() => { const P = []; for (let i = 0; i < COIL_N; i++) P.push(alongPts(SI7, i / (COIL_N - 1))); return P; })();
function coilE7(t, u, cx, cy, k, o = {}) { const pts = [];
  for (let i = 0; i < COIL_N; i++) { const f = i / (COIL_N - 1), a = COIL_A[i], ax = cx + k * a[0], ay = cy + k * (a[1] + 470), e = eio(clamp((u - (1 - f) * .55) / .45));
    const bx = lerp(cx + 40, 1860, f), by = 560 + 300 * Math.sin(f * Math.PI * 4.5) * Math.min(1, f * 6) + 8 * Math.sin(t * 2 + f * 9);
    pts.push([lerp(ax, bx, e), lerp(ay, by, e)]); }
  const d = plD(crPts(pts.filter((_, i) => i % 2 === 0 || i === COIL_N - 1), 3)), w = 9.5 * k * (o.wk || 1); return { d, svg: tubeD(d, w, SI_COL, { edge: Math.max(5, w * .22) }), pts }; }

/* ---------------------------------------------------------------- food and water ---------------------------------------------------------------- */
const tinyBit = (x, y, k = 1) => `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(k)})"><circle r="11" fill="#FFD24A" stroke="#9C6A2E" stroke-width="3"/><circle cx="-3" cy="-3" r="3" fill="#FFF6C8"/></g>`;
const waterDrop = (x, y, k = 1, op = 1, up = false) => `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(k)})${up ? " rotate(180)" : ""}" opacity="${n2(op)}"><path d="M0 -26 Q18 -2 14 10 Q8 22 0 22 Q-8 22 -14 10 Q-18 -2 0 -26Z" fill="${DROP.fill}" stroke="${DROP.stroke}" stroke-width="4"/><ellipse cx="-5" cy="6" rx="4" ry="6" fill="#fff" opacity=".8"/></g>`;
// a piece of leafy-green vegetable skin the trio ride (x, y = the top surface's centre; r = the half width / 1.2). o.dry 0..1 (duller,
// crinkled, a little smaller), o.cast, o.poses, o.dir (-1: the riders face left), o.h (rider height)
function skinE7(t, x, y, r, cast = ["momo", "basil", "pip"], o = {}) { const dry = clamp(o.dry || 0), k = 1 - .1 * dry, w = r * 1.25 * k, th = r * .32 * k, bob = Math.sin(t * 2.6) * r * .015;
  const yy = y + bob, wav = (i) => Math.sin(i * 1.9 + dry * 3) * th * (.12 + .25 * dry);
  let top = ""; for (let i = 0; i <= 8; i++) { const xx = x - w + i * w / 4; top += (i ? " L" : "M") + n2(xx) + " " + n2(yy + wav(i)); }
  const body = `${top} Q${n2(x + w * 1.12)} ${n2(yy + th * .5)} ${n2(x + w * .9)} ${n2(yy + th)} Q${n2(x)} ${n2(yy + th * 1.5)} ${n2(x - w * .9)} ${n2(yy + th)} Q${n2(x - w * 1.12)} ${n2(yy + th * .5)} ${n2(x - w)} ${n2(yy + wav(0))}Z`;
  let s = `<ellipse cx="${n2(x)}" cy="${n2(yy + th * 1.9)}" rx="${n2(w * .9)}" ry="${n2(th * .25)}" fill="#2A0610" opacity=".25" filter="url(#b4)"/>`;
  s += `<path d="${body}" fill="url(#e7Skin)" stroke="#24561A" stroke-width="${n2(Math.max(3, r * .03))}" stroke-linejoin="round"/>`;
  if (dry > .01) s += `<path d="${body}" fill="url(#e7SkinDry)" opacity="${n2(dry)}"/>`;
  // the leaf veins and a wet shine (fading as it dries); crinkle lines as it dries
  s += `<path d="M${n2(x - w * .85)} ${n2(yy + th * .6)} Q${n2(x)} ${n2(yy + th * .25)} ${n2(x + w * .85)} ${n2(yy + th * .6)}" stroke="${dry > .5 ? "#D8D49A" : "#C9F2A8"}" stroke-width="${n2(r * .04)}" fill="none" stroke-linecap="round"/>`;
  for (const f of [-.55, -.2, .2, .55]) s += `<path d="M${n2(x + f * w)} ${n2(yy + th * .42)} q${n2(w * .12 * Math.sign(f))} ${n2(th * .3)} ${n2(w * .2 * Math.sign(f))} ${n2(th * .55)}" stroke="${dry > .5 ? "#D8D49A" : "#C9F2A8"}" stroke-width="${n2(r * .025)}" fill="none" opacity=".8" stroke-linecap="round"/>`;
  if (dry < .9) s += `<ellipse cx="${n2(x - w * .45)} " cy="${n2(yy + th * .35)}" rx="${n2(w * .16)}" ry="${n2(th * .12)}" fill="#fff" opacity="${n2(.65 * (1 - dry))}"/>`;
  if (dry > .3) for (let i = 0; i < 6; i++) { const xx = x - w * .7 + i * w * .28; s += `<path d="M${n2(xx)} ${n2(yy + th * .2)} l${n2(r * .05)} ${n2(th * .35)} l${n2(-r * .04)} ${n2(th * .3)}" stroke="#4E4E20" stroke-width="${n2(r * .018)}" fill="none" opacity="${n2(clamp((dry - .3) * 1.6) * .7)}"/>`; }
  // the riders sit on the top surface
  const xs = cast.length === 1 ? [0] : cast.length === 2 ? [-.5, .5] : [-.72, 0, .72], h = o.h || r * (cast.length === 1 ? 1.4 : cast.length === 2 ? 1.0 : .82);
  cast.forEach((wh, i) => { s += stageCast(wh, x + xs[i] * w * .95, yy + th * .18, h * (wh === "basil" ? 1.06 : 1), t, { flip: o.dir < 0, poses: o.poses && o.poses[wh] ? o.poses[wh] : [[0, "sit"]], look: (o.look || 3) * (o.dir < 0 ? -1 : 1), shadow: false, achieved: true }); });
  return s; }
// a soft ball of food round the skin (the bit): it fizzes away (u 0..1) into tiny digested bits that fly out
function bitAround(t, x, y, r, u) { if (u >= 1) return ""; const k = lerp(1, .55, eio(u)), a = 1 - eio(u);
  let s = `<g opacity="${n2(a * .92)}"><ellipse cx="${n2(x)}" cy="${n2(y + r * .2)}" rx="${n2(r * 1.5 * k)}" ry="${n2(r * .55 * k)}" fill="#FFF3D6" stroke="#B9874A" stroke-width="${n2(r * .03)}"/>`;
  for (let i = 0; i < 18; i++) { const aa = hash(i, 3) * Math.PI * 2, d = Math.sqrt(hash(i, 5)) * .9, gx = x + Math.cos(aa) * r * 1.35 * k * d, gy = y + r * .2 + Math.sin(aa) * r * .45 * k * d; s += `<ellipse cx="${n2(gx)}" cy="${n2(gy)}" rx="${n2(r * .09)}" ry="${n2(r * .04)}" fill="#FFFDF4" stroke="#D8C39C" stroke-width="2" transform="rotate(${n2(hash(i, 7) * 180)} ${n2(gx)} ${n2(gy)})"/>`; }
  return s + `</g>`; }
function bitsOut(t, x, y, r, u, n = 22) { if (u <= 0) return ""; let s = ""; for (let i = 0; i < n; i++) { const a = hash(i, 11) * Math.PI * 2, d = r * (.3 + 1.8 * eo(clamp(u * (.7 + .5 * hash(i, 13))))), bx = x + Math.cos(a) * d * 1.4, by = y + r * .2 + Math.sin(a) * d * .7;
  s += tinyBit(bx + 4 * Math.sin(t * 6 + i), by, r / 160 * (.7 + .4 * hash(i, 17))); } return s; }

/* ---------------------------------------------------------------- the ride sets ---------------------------------------------------------------- */
// the small intestine from inside, seen cut away from the side: a narrow tunnel winding across the frame (its folds drift by); dark around it
const TUN_P = crPts([[-200, 330], [200, 250], [560, 420], [900, 560], [1240, 430], [1560, 560], [1900, 760], [2140, 820]], 14);
function smallTunnel(t, o = {}) { const d = plD(TUN_P), w = o.w || 300, off = -(t * (o.speed === undefined ? 120 : o.speed)) % 64;
  let s = `<rect width="1920" height="1080" fill="url(#e7Tun)"/>`;
  for (let i = 0; i < 6; i++) s += `<path d="M-40 ${120 + i * 190} Q480 ${n2(80 + i * 190 + 30 * Math.sin(t * 1.4 + i))} 960 ${120 + i * 190} T1960 ${120 + i * 190}" stroke="#7A2430" stroke-width="40" fill="none" opacity=".35"/>`;
  s += `<path d="${d}" stroke="#5A1520" stroke-width="${w + 46}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${SI_COL.o}" stroke-width="${w + 22}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<path d="${d}" stroke="#F2A090" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<path d="${d}" stroke="#E07F70" stroke-width="${w - 30}" fill="none" stroke-dasharray="10 54" stroke-dashoffset="${n2(off)}" opacity=".75"/>`;
  s += `<path d="${d}" stroke="#FFD8CC" stroke-width="${n2(w * .12)}" fill="none" opacity=".55" transform="translate(0 ${n2(-w * .3)})"/>`;
  if (o.juice) for (let i = 0; i < 14; i++) { const v = ((t * .45 + hash(i, 3)) % 1), [x, y, a] = alongPts(TUN_P, .08 + .84 * hash(i, 5)), side = i % 2 ? 1 : -1, nx = -Math.sin(a), ny = Math.cos(a), dd = side * w * .5 * (1 - v * .9);
    s += `<circle cx="${n2(x + nx * dd)}" cy="${n2(y + ny * dd)}" r="${n2(9 + 5 * Math.sin(v * Math.PI))}" fill="${SAL.fill}" stroke="${SAL.stroke}" stroke-width="3" opacity="${n2(o.juice * .9 * Math.sin(v * Math.PI))}"/>`; }
  return s; }
// the large intestine from inside: a WIDE tunnel across the frame, its walls in pouches; o.drops: water drops leaving through the walls
function largeTunnel(t, o = {}) { const off = (t * (o.speed === undefined ? 60 : o.speed)) % 360, y0 = 150, y1 = 930;
  let s = `<rect width="1920" height="1080" fill="#5E1A1A"/><rect x="0" y="${y0}" width="1920" height="${y1 - y0}" fill="url(#e7Big)"/>`;
  // the pouches: big soft bulges along the top and bottom walls (they drift by)
  for (const [yy, sg] of [[y0, -1], [y1, 1]]) { let dpath = `M-400 ${yy}`; for (let x = -400 - off; x < 2400; x += 360) dpath += ` Q${n2(x + 180)} ${n2(yy + sg * 120)} ${n2(x + 360)} ${yy}`;
    s += `<path d="${dpath} L2400 ${sg < 0 ? -40 : 1120} L-400 ${sg < 0 ? -40 : 1120}Z" fill="${LI_COL.o}"/><path d="${dpath}" stroke="#F8BBAA" stroke-width="10" fill="none" opacity=".6"/>`;
    for (let x = -400 - off; x < 2400; x += 360) s += `<path d="M${n2(x)} ${yy} q${n2(sg * -8)} ${n2(-sg * 120)} 0 ${n2(-sg * 260)}" stroke="#C96A5C" stroke-width="12" fill="none" opacity=".55" stroke-linecap="round"/>`; }
  s += `<path d="M0 ${y0 + 160} Q960 ${y0 + 110} 1920 ${y0 + 160}" stroke="#FFD6C8" stroke-width="16" fill="none" opacity=".35"/>`;
  if (o.drops) for (let i = 0; i < 16; i++) { const v = ((t * .5 + hash(i, 7)) % 1), x = 120 + hash(i, 9) * 1680, up = i % 2 === 0, ya = up ? lerp(y0 + 170, y0 - 60, v) : lerp(y1 - 170, y1 + 60, v);
    s += waterDrop(x, ya, .9 + .4 * hash(i, 4), o.drops * Math.sin(v * Math.PI) * .95, up); }
  return s; }
// the narrow tube opening into the wide one (the rider moves from left to right across the join)
function junctionE7(t, o = {}) { let s = largeTunnel(t, { speed: 40 }); const off = -(t * 120) % 64;
  const mouth = `M-60 400 L640 400 Q780 400 860 150 L900 150 L900 930 L860 930 Q780 680 640 680 L-60 680Z`;
  s += `<path d="${mouth}" fill="#F2A090" stroke="${LI_COL.o}" stroke-width="22" stroke-linejoin="round"/><path d="M-60 400 L640 400 M-60 680 L640 680" stroke="#5A1520" stroke-width="30"/>`
    + `<clipPath id="jnC"><rect x="-60" y="410" width="700" height="260"/></clipPath><g clip-path="url(#jnC)"><path d="M-60 540 L700 540" stroke="#E07F70" stroke-width="240" fill="none" stroke-dasharray="10 54" stroke-dashoffset="${n2(off)}" opacity=".75"/></g>`
    + `<path d="M-60 450 L640 450" stroke="#FFD8CC" stroke-width="22" opacity=".5"/>`;
  return s; }

/* ---------------------------------------------------------------- the hook: the tube along the void deck ---------------------------------------------------------------- */
// three void deck pillars across the frame; the food tube after the stomach lies along the floor and weaves round them (in front of the
// first, behind the second, in front of the third), narrow for most of the way, then wide at the far right; a glowing bit at its start
const HOOK_P = crPts([[-90, 990], [120, 975], [330, 990], [560, 975], [760, 900], [900, 800], [1040, 730], [1190, 740], [1320, 800], [1450, 850], [1580, 820]], 14);
const HOOK_L = crPts([[1580, 820], [1690, 755], [1790, 705], [1890, 675], [2020, 650]], 10);
// a void deck pillar (x = its centre, yb = its foot on the floor, w = width, h = height): cream with a darker side and a skirting band
const pillarE7 = (x, yb, w, h) => `<ellipse cx="${x}" cy="${yb + 4}" rx="${w * .8}" ry="${w * .12}" fill="#3A2E5C" opacity=".16"/><rect x="${x - w / 2}" y="${yb - h}" width="${w}" height="${h}" fill="#EDE6D6" stroke="#9E937C" stroke-width="5"/><rect x="${x - w / 2}" y="${yb - h}" width="${w * .24}" height="${h}" fill="#D9D0BC"/><rect x="${x - w / 2 - 6}" y="${yb - w * .32}" width="${w + 12}" height="${w * .32}" fill="#C9BFA8" stroke="#9E937C" stroke-width="5"/>`;
function hookE7(t) {
  let s = stageBG("vd3", [960, 820], 1.35, [960, 470], { blur: 6 }) + `<rect width="1920" height="1080" fill="#1A1440" opacity=".2"/>`
    + `<path d="M0 640 L1920 600 V1080 H0Z" fill="#DCD3C3" opacity=".75"/>` + [...Array(9)].map((_, i) => `<path d="M${-300 + i * 300} 1080 L${n2(560 + i * 110)} 620" stroke="#C4B9A6" stroke-width="3" opacity=".6"/>`).join("");
  s += pillarE7(440, 920, 210, 1000) + pillarE7(1470, 790, 130, 800);               // the first and third pillars: the tube passes IN FRONT of them
  s += tubeD(plD(HOOK_P), 74, SI_COL, { edge: 12 }) + tubeD(plD(HOOK_L), 150, LI_COL, { edge: 14 });
  s += pillarE7(1060, 760, 150, 780);                                                // the middle pillar: the tube passes BEHIND it
  const g = .6 + .4 * Math.sin(t * 4), [bx, by] = alongPts(HOOK_P, .15 + .03 * clamp(t / 5));
  s += `<circle cx="${n2(bx)}" cy="${n2(by)}" r="${n2(90 + 16 * g)}" fill="#FFF1A0" opacity="${n2(.7 * g)}" filter="url(#bdGlow)"/>` + tinyBit(bx, by - 6, 3.4);
  return s; }

/* ---------------------------------------------------------------- the card pictures ---------------------------------------------------------------- */
// 1 STOMACH, 2 SMALL INTESTINE, 3 LARGE INTESTINE: the belly of the front view with that part lit (each about 440 x 320)
function partPic7(t, kind, o = {}) { const lit = o.lit === undefined ? .5 + .4 * Math.sin(t * 2.4) : o.lit, L = {}; L[kind] = lit;
  const [cx, cy, k] = { stomach: [52, -606, 1.95], small: [0, -474, 1.5], large: [0, -468, 1.3] }[kind] || [0, -480, 1.4];
  return TF(-cx * k, -cy * k, k, frontE7(t, { lit: L, base: .35, still: true })); }
