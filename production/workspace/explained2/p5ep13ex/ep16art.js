// ep16art.js: P4 EP16 Explained "Size of Shadows: How Do You Make a Shadow Bigger?" (30 Nov 2026): the code art of the episode (no new
// paintings). Loaded after ep15art.js (it reuses litWall, SHC from ep15art.js, torchP / e13Warm from ep13art.js, rayP / beamP from ep14art.js,
// redTrace / TRACE_RED from kit/stage.js). Every object is a plain thing drawn in code, true to life at P4 level (no faces, no voices).
// The science (the syllabus 2023, P4 Light; Inspiring Science P4 Ch 5): the size of a shadow depends on the distance between the object and
// the source of light, and the distance between the object and the screen. Light rays are straight red lines spreading out from the torch's
// bulb (arrowheads the way the light travels); the two EDGE RAYS pass the top and the bottom of the object and go on to the screen; the
// shadow on the screen lies between where they land. EVERY SHADOW IS DRAWN TO THAT GEOMETRY (rig16 / sizeK below): its height on the screen
// = the object's height x (bulb to screen) / (bulb to object), measured along the floor. So the torch closer to the object -> a bigger
// shadow; the torch further -> smaller; the screen further from the object -> bigger; the screen closer -> smaller. The shadow keeps the
// object's outline. Crisp edges (the bulb drawn as a small bright point: the script's FLAG 1). No umbra / penumbra, no angles.
//   DRAGON_D   Basil's two paws held up as a dragon's head (two swept-back horns = two raised fingers, the jaws = the other fingers and the
//              thumb, an eye gap, the two wrists below); its outline (the object, the side-view shadows and the red traces all use this one
//              outline). Height 520 (y -300..220), the top point (the upper horn's tip) at x -170.
//   shDragon   the dragon as a shadow on a lit wall (the jaw opens on ROAR!; the arms run down out of the light as one long neck)
//   pawsP      the object: Basil's grey-teal scaly paws in the dragon shape (claws on the finger tips, the eye gap), outline DRAGON_D
//   sizeK      the shadow's size factor (bulb to screen) / (bulb to object)
//   rig16      the side view: the torch on its little sliding stand, the paws, a white screen board on a stand (or o.wall: the void deck
//              wall); straight red rays (the two edge rays past the top and bottom of the paws on to the screen; o.fan rays stopped by the
//              paws); the dark wedge behind the paws; the shadow on the screen, its height from the edge rays; o.bars: the two red DISTANCE
//              BARS with end ticks under it; o.trace / o.traceScr: the shadow's / the screen's edge traced in red
//   bar16      a red measuring bar with end ticks (not a label pointer), drawn from the left
//   easel16    Pip's MY NOTES easel (line 1: the size of a shadow depends on two distances + a torch, a ball and a screen with two bars;
//              line 2: to make the shadow bigger, move the screen closer to the object + a screen right up against a ball; o.strike: the
//              words "closer to the object." struck in red; o.fix: "further away from the object." in green, the little screen slides away)
//   cardPic16  the three card pictures: 1 TORCH FURTHER AWAY, 2 PAWS CLOSER TO THE WALL, 3 TORCH CLOSER TO THE PAWS (no shadows shown)
let _e16 = 0; const e16id = (p) => p + (++_e16);
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + `<linearGradient id="e16Paw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8DB5A9"/><stop offset=".55" stop-color="#6F9A8F"/><stop offset="1" stop-color="#557E74"/></linearGradient>`
  + `<linearGradient id="e16Scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E9EEF4"/></linearGradient>`
  + `<linearGradient id="e16Cone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF3C0" stop-opacity=".34"/><stop offset="1" stop-color="#FFF3C0" stop-opacity=".1"/></linearGradient>`)(window.XDEFSE4C);

/* ---------------------------------------------------------------- the paw dragon ---------------------------------------------------------------- */
const DRAGON_D = "M-200 220 L-180 120 C-215 70 -225 0 -205 -50 L-250 -70 L-200 -90 L-245 -120 L-185 -130 L-300 -215 L-140 -160 L-170 -300 L-60 -150"
  + " C-10 -175 40 -150 70 -130 L120 -118 L140 -135 L160 -112 L200 -104 L220 -120 L240 -98 L290 -86 C320 -80 332 -60 316 -44"
  + " L300 -38 L290 -20 L276 -36 L262 -18 L248 -34 L234 -16 L220 -32 L150 -26 L110 -14"
  + " L250 28 C282 36 288 56 264 66 L236 48 L224 30 L212 52 L200 36 L188 58 C150 76 110 90 70 100 C50 120 40 150 40 170 L40 220 L-50 220 L-56 150 L-112 146 L-116 220 Z";
const DR = { top: -300, bot: 220, h: 520, topX: -170, cy: -40, eye: [40, -100, 16], nose: [300, -66, 6] };
// the head (the mouth's corner joined straight down to the throat) and the lower jaw (rotated about the mouth's corner): the animated wall shadow
const DR_HEAD = "M-200 220 L-180 120 C-215 70 -225 0 -205 -50 L-250 -70 L-200 -90 L-245 -120 L-185 -130 L-300 -215 L-140 -160 L-170 -300 L-60 -150"
  + " C-10 -175 40 -150 70 -130 L120 -118 L140 -135 L160 -112 L200 -104 L220 -120 L240 -98 L290 -86 C320 -80 332 -60 316 -44"
  + " L300 -38 L290 -20 L276 -36 L262 -18 L248 -34 L234 -16 L220 -32 L150 -26 L110 -14"
  + " L100 50 C90 80 80 92 70 100 C50 120 40 150 40 170 L40 220 L-50 220 L-56 150 L-112 146 L-116 220 Z";
const DR_JAW = "M104 -18 L250 28 C282 36 288 56 264 66 L236 48 L224 30 L212 52 L200 36 L188 58 C150 76 110 90 70 100 L92 40Z";
// on a lit wall: the arms run on down out of the light as one long neck (o.arms false: only the paws, as in the side view)
function shDragon(t, f = SHC, roar = 0, o = {}) { const jaw = 1 + 22 * clamp(roar) + 1.5 * Math.sin(t * 2.3), sh = 3 * clamp(roar) * Math.sin(t * 40);
  return `<g transform="translate(${n2(sh)} 0)"><g fill="${f}"><path d="${DR_HEAD}"/><g transform="rotate(${n2(jaw)} 108 -16)"><path d="${DR_JAW}"/></g>`
    + (o.arms === false ? "" : `<path d="M-205 110 C-250 600 -360 1400 -480 3400 L300 3400 C160 1400 60 600 40 130Z"/>`) + `</g>`
    + `<circle cx="${DR.eye[0]}" cy="${DR.eye[1]}" r="${DR.eye[2]}" fill="#FCE6A6"/><circle cx="${DR.nose[0]}" cy="${DR.nose[1]}" r="${DR.nose[2]}" fill="#FCE6A6"/></g>`; }
// the object: Basil's paws (his painted colours: grey-teal scales, cream claws), held as the dragon; o.k = the scale it is drawn at (strokes)
function pawsP(t, o = {}) { const k = o.k || 1, sw = 7 / k, tw3 = o.still ? 0 : 1.5 * Math.sin(t * 2.1);
  const claw = (x, y, a) => `<path d="M${x} ${y} l${n2(-12 * Math.cos(a) + 10 * Math.sin(a))} ${n2(-12 * Math.sin(a) - 10 * Math.cos(a))} l${n2(30 * Math.cos(a))} ${n2(30 * Math.sin(a))}Z" fill="#FFF3D6" stroke="${P.ink}" stroke-width="${n2(sw * .6)}" stroke-linejoin="round"/>`;
  return `<g transform="rotate(${n2(tw3)} -80 220)"><path d="${DRAGON_D}" fill="url(#e16Paw)" stroke="${P.ink}" stroke-width="${n2(sw)}" stroke-linejoin="round"/>`
    + [[-150, 20], [-110, 70], [-80, 110]].map(([x, y]) => `<path d="M${x} ${y} q20 -12 40 0" stroke="#4E756B" stroke-width="${n2(sw * .8)}" fill="none" stroke-linecap="round"/>`).join("")
    + [[0, -120], [60, -116], [130, -96], [190, -84], [60, 40], [120, 54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#4E756B" opacity=".55"/>`).join("")
    + `<path d="M-120 -60 q60 -30 120 -10 M-150 40 q60 -20 110 10 M-40 -20 q40 20 80 10" stroke="#4E756B" stroke-width="${n2(sw * .7)}" fill="none" stroke-linecap="round" opacity=".7"/>`
    + claw(-300, -215, -2.4) + claw(-170, -300, -2.0) + claw(316, -44, .3) + claw(264, 66, .5)
    + `<circle cx="${DR.eye[0]}" cy="${DR.eye[1]}" r="${DR.eye[2]}" fill="${o.gap || "#FFF3C0"}" stroke="${P.ink}" stroke-width="${n2(sw * .6)}"/>`
    + `<path d="M-200 220 H-116 M-50 220 H40" stroke="#4E756B" stroke-width="${n2(sw * 1.4)}"/></g>`; }

/* ---------------------------------------------------------------- the geometry ---------------------------------------------------------------- */
// the shadow's size factor: (bulb to screen) / (bulb to object), the two distances along the floor
const sizeK = (bx, ox, sx) => (sx - bx) / (ox - bx);
// a red measuring bar from x0 to x1 at y, with end ticks; u 0..1 drawn from the left; hi: a glow (being traced); k: the drawing scale
function bar16(x0, x1, y, u, o = {}) { if (u <= 0) return ""; const k = o.k || 1, w = (o.w || 10) / k, tk = (o.tick || 26) / k, xe = x0 + (x1 - x0) * clamp(u), col = o.col || TRACE_RED;
  let s = `<path d="M${n2(x0)} ${n2(y)} H${n2(xe)}" stroke="#fff" stroke-width="${n2(w + 8 / k)}" stroke-linecap="round"/>`
    + `<path d="M${n2(x0)} ${n2(y - tk)} V${n2(y + tk)}" stroke="#fff" stroke-width="${n2(w + 6 / k)}" stroke-linecap="round"/>`
    + (u >= 1 ? `<path d="M${n2(x1)} ${n2(y - tk)} V${n2(y + tk)}" stroke="#fff" stroke-width="${n2(w + 6 / k)}" stroke-linecap="round"/>` : "");
  s += `<path d="M${n2(x0)} ${n2(y)} H${n2(xe)}" stroke="${col}" stroke-width="${n2(w)}" stroke-linecap="round"/><path d="M${n2(x0)} ${n2(y - tk)} V${n2(y + tk)}" stroke="${col}" stroke-width="${n2(w * .8)}" stroke-linecap="round"/>`
    + (u >= 1 ? `<path d="M${n2(x1)} ${n2(y - tk)} V${n2(y + tk)}" stroke="${col}" stroke-width="${n2(w * .8)}" stroke-linecap="round"/>` : "");
  if (o.hi > .02) s = `<path d="M${n2(x0)} ${n2(y)} H${n2(xe)}" stroke="${P.sun}" stroke-width="${n2((w + 26 / k))}" stroke-linecap="round" opacity="${n2(.55 * clamp(o.hi))}"/>` + s;
  return s; }
// the torch on its little sliding stand (the bulb at (bx, by)); the stand stands on the floor fl; k: the drawing scale
function torchStand(t, bx, by, fl, tk = 1, k = 1) { const x = bx - 146 * tk;
  return `<path d="M${n2(x - 20 * tk)} ${n2(by + 26 * tk)} V${n2(fl - 30)}" stroke="#6B4A2E" stroke-width="${n2(16 / k)}"/><rect x="${n2(x - 90 * tk)}" y="${n2(fl - 40)}" width="${n2(140 * tk)}" height="26" rx="8" fill="#8E5A2E" stroke="${P.ink}" stroke-width="${n2(5 / k)}"/>`
    + `<circle cx="${n2(x - 60 * tk)}" cy="${n2(fl - 10)}" r="12" fill="#3B3F5C" stroke="${P.ink}" stroke-width="${n2(4 / k)}"/><circle cx="${n2(x + 20 * tk)}" cy="${n2(fl - 10)}" r="12" fill="#3B3F5C" stroke="${P.ink}" stroke-width="${n2(4 / k)}"/>`
    + TF(x, by, tk, torchP(t, { on: 1 })); }
// THE SIDE VIEW. Frame units (1920 x 1080 unless the caller scales it). o: bx (the bulb x), by (the bulb's and the paws' middle height), ox
// (the paws' x: their top point and bottom edge are at ox), oh (the paws' height), sx (the screen's middle x), fl (the floor), k (the scale
// the caller draws this at: strokes stay the same on screen), rays (0..1), trace (0..1, the shadow's edge in red), traceScr (the screen's edge),
// bars {u1, u2, hi1, hi2}, bgc, fan (rays stopped by the paws), outer (rays past the edges on to the screen), wedge, scrH / scrW / scrS, wall.
// The screen is a board turned a little towards the torch (a parallelogram): its face is drawn sheared about its middle line, so a point on
// the middle line sits exactly where the edge ray lands (no offset).
function rig16(t, o = {}) { const k = o.k || 1, bx = o.bx, by = o.by || 500, ox = o.ox, oh = o.oh || 230, sx = o.sx, fl = o.fl || 900, SW = o.scrW || 120, SS = o.scrS || 70, SH = o.scrH || 700, sy0 = o.scrY || (by - SH / 2);
  const ok = oh / DR.h, K = sizeK(bx, ox, sx), top = by - oh / 2, bot = by + oh / 2, slope = -SS / (2 * SW), id = e16id("rg"), sw = (w) => n2(w / k);
  const atX = (x, y) => by + (y - by) * (x - bx) / (ox - bx);   // the straight line from the bulb through (ox, y), at x
  const X0 = o.bx0 || 0, BW = o.bw || 1920;
  let s = o.nobg ? "" : `<rect x="${X0}" y="-400" width="${BW}" height="1900" fill="${o.bgc || "#232A5C"}"/><rect x="${X0}" y="${fl}" width="${BW}" height="${1500 - fl}" fill="#181D46"/><path d="M${X0} ${fl} H${X0 + BW}" stroke="#10143A" stroke-width="${sw(6)}"/>`;
  const scr = `M${n2(sx - SW)} ${n2(sy0 + SS / 2)} L${n2(sx + SW)} ${n2(sy0 - SS / 2)} L${n2(sx + SW)} ${n2(sy0 + SH - SS / 2)} L${n2(sx - SW)} ${n2(sy0 + SH + SS / 2)}Z`;
  // the screen on its stand (o.wall: the void deck wall itself, its face lit by the torch, no stand)
  if (o.wall) s += `<rect x="${n2(sx)}" y="-400" width="${n2(1920 - sx + 400)}" height="${fl + 400}" fill="#2B3368"/><path d="${scr}" fill="#F4E3B4" stroke="${P.ink}" stroke-width="${sw(6)}" stroke-linejoin="round"/>`
    + [1, 2, 3, 4, 5].map((i) => `<path d="M${n2(sx - SW)} ${n2(sy0 + SS / 2 + i * SH / 6)} L${n2(sx + SW)} ${n2(sy0 - SS / 2 + i * SH / 6)}" stroke="#C9AE72" stroke-width="${sw(3)}" opacity=".6"/>`).join("");
  else s += `<path d="M${n2(sx)} ${n2(sy0 + SH - 40)} V${n2(fl - 6)}" stroke="#5B4A3A" stroke-width="${sw(20)}"/><ellipse cx="${n2(sx)}" cy="${n2(fl - 4)}" rx="100" ry="16" fill="#5B4A3A"/>`
    + `<path d="${scr}" fill="url(#e16Scr)" stroke="${P.ink}" stroke-width="${sw(8)}" stroke-linejoin="round"/>`;
  if (o.traceScr) s += redTrace(scr, clamp(o.traceScr), 10, k);
  // the light from the bulb (faint) on to the screen, and behind the paws the wedge the light cannot reach
  s += `<path d="M${n2(bx)} ${n2(by - 8)} L${n2(sx)} ${n2(sy0 + 10)} L${n2(sx)} ${n2(sy0 + SH - 10)} L${n2(bx)} ${n2(by + 8)}Z" fill="url(#e16Cone)"/>`;
  // the shadow on the screen: the paws' outline, its height oh x K (from the edge rays), squashed across the turned board (centred on it),
  // sheared with the face; the two edge rays end at its top point (the horn's tip) and at the middle of its bottom edge
  const sc = ok * K, Q = o.Q || Math.min(.42, .85 * 2 * SW / (632 * sc)), map = `matrix(1 ${n2(slope)} 0 1 0 ${n2(-slope * sx)})`, ax = sx - 16 * sc * Q;
  const at0 = `translate(${n2(ax)} ${n2(by - DR.cy * sc)})`, inner = `${at0} scale(${n2(sc * Q)} ${n2(sc)})`;
  const face = (lx, ly) => { const x = ax + lx * sc * Q; return [x, by + (ly - DR.cy) * sc + slope * (x - sx)]; }, tP = face(DR.topX, DR.top), bP = face(-80, DR.bot);
  if (o.wedge !== false) s += `<path d="M${n2(ox)} ${n2(top)} L${n2(tP[0])} ${n2(tP[1])} L${n2(bP[0])} ${n2(bP[1])} L${n2(ox)} ${n2(bot)}Z" fill="#0B0D26" opacity="${o.wedgeOp || .32}"/>`;
  s += `<clipPath id="${id}"><path d="${scr}"/></clipPath><g clip-path="url(#${id})"><g transform="${map}"><g transform="${inner}"><path d="${DRAGON_D}" fill="${SHC}" opacity="${o.shadeOp || .9}"/></g></g></g>`;
  if (o.trace) s += `<g transform="${map}"><g transform="${at0}">${redTraceXY(DRAGON_D, clamp(o.trace), 9, sc * Q, sc, k)}</g></g>`;
  // the torch and the paws
  s += torchStand(t, bx, by, fl, o.tk || 1, k) + TF(ox - DR.topX * ok, by - DR.cy * ok, ok, pawsP(t, { k: k * ok, gap: "#2E3566" }));
  // the rays: the two edge rays (just past the top and the bottom of the paws, on to the screen); fan rays stopped by the paws
  const u = o.rays === undefined ? 1 : o.rays, R = (pts, uu, w = 9) => rayP(pts, uu, { w: w / k, hk: .9 / k });
  let r = R([[bx, by], [tP[0], tP[1] - 3]], u) + R([[bx, by], [bP[0], bP[1] + 3]], u);
  for (const f of o.fan || []) { const y = by + f * oh; r += R([[bx, by], [ox - 60 * ok, atX(ox - 60 * ok, y)]], clamp(u * 1.15 - .1)); }
  for (const f of o.outer || []) { const y = sy0 + f * SH; r += R([[bx, by], [sx, y]], clamp(u * 1.1 - .1), 7); }
  s += r;
  // the two distance bars (object to source of light, object to screen) under the rig, with dashed drops to the floor
  if (o.bars) { const yb = o.barY || (fl + 60), b = o.bars;
    s += `<path d="M${n2(bx)} ${n2(by + 40)} V${n2(yb)} M${n2(ox)} ${n2(bot + 6)} V${n2(yb)} M${n2(sx)} ${n2(sy0 + SH + 40)} V${n2(yb)}" stroke="#fff" stroke-width="${sw(3)}" stroke-dasharray="${sw(8)} ${sw(10)}" opacity=".55"/>`
      + bar16(bx, ox, yb, b.u1 || 0, { k, hi: b.hi1 }) + bar16(ox, sx, yb, b.u2 || 0, { k, hi: b.hi2, col: b.col2 }); }
  return s; }
// a red trace drawn at the scale (kx, ky) (strokes about w px on screen; ks = the scale the whole drawing is drawn at)
const redTraceXY = (d, u, w, kx, ky, ks = 1) => `<g transform="scale(${n2(kx)} ${n2(ky)})">${redTrace(d, u, w, Math.sqrt(kx * ky) * ks)}</g>`;
// the shadow's top and bottom on the screen (frame units) for a rig: where the edge rays land
const rigHits = (o) => { const by = o.by || 500, oh = o.oh || 230, K = sizeK(o.bx, o.ox, o.sx); return [by - oh * K / 2, by + oh * K / 2]; };

/* ---------------------------------------------------------------- Pip's notes ---------------------------------------------------------------- */
// a wooden easel (origin = the middle of its feet), the cream MY NOTES sheet (x -760..760, y -930..-190), Pip's two lines with a small drawing
const NTS16 = 46, NX16 = -650, FAM16 = "Atkinson Hyperlegible";
const miniRig = (t, x, y, k, gap, o = {}) => { const bx = x - 150 * k, ox = x, sxx = x + gap * k, K = sizeK(bx, ox, sxx), r = 26 * k, sh = r * K;
  return `<path d="M${n2(bx)} ${n2(y)} L${n2(sxx)} ${n2(y - sh)} M${n2(bx)} ${n2(y)} L${n2(sxx)} ${n2(y + sh)}" stroke="#E0A800" stroke-width="4" opacity=".8"/>`
    + `<rect x="${n2(sxx - 6)}" y="${n2(y - 90 * k)}" width="14" height="${n2(180 * k)}" rx="4" fill="#fff" stroke="${P.ink}" stroke-width="4"/><rect x="${n2(sxx - 4)}" y="${n2(y - sh)}" width="10" height="${n2(2 * sh)}" fill="#3A3360"/>`
    + `<circle cx="${n2(ox)}" cy="${n2(y)}" r="${n2(r)}" fill="#FF8A3D" stroke="${P.ink}" stroke-width="4"/>` + TF(bx - 146 * .22 * k, y, .22 * k, torchP(t, { on: 1 }))
    + (o.bars ? `<path d="M${n2(bx)} ${n2(y + 70 * k)} H${n2(ox)}" stroke="${TRACE_RED}" stroke-width="5"/><path d="M${n2(ox)} ${n2(y + 70 * k)} H${n2(sxx)}" stroke="${TRACE_RED}" stroke-width="5"/>`
      + [bx, ox, sxx].map((xx) => `<path d="M${n2(xx)} ${n2(y + 58 * k)} V${n2(y + 82 * k)}" stroke="${TRACE_RED}" stroke-width="5"/>`).join("") : ""); };
function easel16(t, o = {}) { const lit = o.lit || [0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = P.ink) => `<text x="${n2(x)}" y="${y}" font-family="${FAM16}" font-weight="700" font-size="${NTS16}" fill="${col}">${esc(txt)}</text>`;
  // line 1 (two rows)
  if (lit[0] > .02) s += `<rect x="-728" y="-800" width="1060" height="150" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[0])}"/>`;
  s += `<circle cx="-694" cy="-762" r="28" fill="#4FA23A"/>` + T(-694, -749, "1", 38, "#fff") + row(NX16, -748, "The size of a shadow depends") + row(NX16, -680, "on two distances.") + `<path d="M-720 -644 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  // line 2: "To make the shadow bigger," / "move the screen" / "closer to the object." (struck) / "further away from the object." (green)
  if (lit[1] > .02) s += `<rect x="-728" y="-628" width="1060" height="220" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[1])}"/>`;
  const w2 = tw("closer to the object.", NTS16, 700, FAM16);
  s += `<circle cx="-694" cy="-590" r="28" fill="#4FA23A"/>` + T(-694, -577, "2", 38, "#fff") + row(NX16, -576, "To make the shadow bigger,") + row(NX16, -508, "move the screen")
    + row(NX16, -440, "closer to the object.", st > .5 ? "#8E86A8" : P.ink);
  if (st > .02) s += `<path d="M${NX16 - 6} -456 H${n2(NX16 - 6 + (w2 + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const wf = tw("further away from the object.", NTS16, 700, FAM16), cid = e16id("nfx");
    s += `<clipPath id="${cid}"><rect x="${NX16 - 10}" y="-412" width="${n2(fx * (wf + 30))}" height="80"/></clipPath><g clip-path="url(#${cid})">${row(NX16, -362, "further away from the object.", "#1F8A4C")}</g>`; }
  else s += `<path d="M-720 -400 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  // the small drawings: line 1 a torch, a ball and a screen with two distance bars; line 2 a screen right up against a ball (slides away when fixed)
  s += miniRig(t, 520, -740, 1, 150, { bars: 1 }) + miniRig(t, 520, -520, 1, lerp(44, 170, eo(fx)));
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${P.ink}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="740" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="100" rx="18" fill="#E5DDFB"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -858, "MY NOTES", 58, "#5B34C9", { a: "start", ls: 5 }) + s; }

/* ---------------------------------------------------------------- the card pictures ---------------------------------------------------------------- */
// 1 TORCH FURTHER AWAY · 2 PAWS CLOSER TO THE WALL · 3 TORCH CLOSER TO THE PAWS: the torch, Basil's paws and the lit wall from the side, a faded
// ghost where the thing was and a short arrow the way it moves (no shadow drawn: nothing of the answer). Picture box x -220..220, y -180..140.
function cardPic16(t, n) { const wall = `<rect x="172" y="-200" width="70" height="360" fill="#46509A"/><rect x="172" y="-200" width="16" height="360" fill="#FCE6A6"/>`;
  const TK = .32, PK = .24, torch = (x, op = 1) => OP(op, TF(x - 146 * TK, -30, TK, torchP(t, { on: op > .9 ? 1 : 0 }))), paws = (x, op = 1) => OP(op, TF(x - DR.topX * PK, -30 - DR.cy * PK, PK, pawsP(t, { k: PK, gap: "#33407E", still: 1 })));
  const arrow = (x0, x1, y) => { const d = Math.sign(x1 - x0); return `<path d="M${x0} ${y} H${x1}" stroke="#fff" stroke-width="16" stroke-linecap="round"/><path d="M${x0} ${y} H${x1}" stroke="${P.ink}" stroke-width="9" stroke-linecap="round"/><path d="M${x1 + d * 16} ${y} L${x1 - d * 10} ${y - 18} L${x1 - d * 10} ${y + 18}Z" fill="${P.ink}" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`; };
  const beam = (bx) => `<path d="M${bx} -40 L172 -150 L172 90 L${bx} -20Z" fill="#FFF3C0" opacity=".22"/>`;
  let s = `<rect x="-230" y="-200" width="460" height="360" fill="#33407E"/>` + wall + `<rect x="-230" y="92" width="460" height="70" fill="#1F2656"/>`;
  if (n === 1) s += beam(-120) + torch(-30, .3) + torch(-120) + paws(50) + arrow(-60, -160, 125);
  else if (n === 2) s += beam(-120) + torch(-120) + paws(-50, .3) + paws(50) + arrow(-20, 70, 125);
  else s += beam(-20) + torch(-120, .3) + torch(-20) + paws(50) + arrow(-150, -60, 125);
  return s; }
