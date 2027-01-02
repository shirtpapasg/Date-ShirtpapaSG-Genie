// ep11art.js: P4 EP11 Explained "How to Measure Volume" (30 Nov 2026): the code art of the episode (no new paintings).
// Loaded after ep10art.js (it reuses e8Wat, wavyH, the glow e9Glow, redTrace, GLASS). Everything is a plain object drawn in code (no faces,
// no voices; no particles: P4 does not show them):
//   cylE11     a school MEASURING CYLINDER (100 mℓ): a hexagon-ish foot, a tall glass tube with a spout, the scale on the front: a mark every
//              2 mℓ, a longer mark and a number every 10 (10 ... 100), "mℓ" at the top. Marks evenly spaced; the water's level o.v (mℓ)
//              is the BOTTOM of its curved surface (the water climbs a little at the glass: drawn true). o.rock = {y, k, seed} a rock
//              hanging inside on its string (seen through the water); o.trace {side, marks, men, lvl}; cylY(v) = the level's y
//   rockE11    a bumpy grey-brown rock on a thin string (o.seed: its shape; o.rot)
//   cylLevel   the level while a rock goes in: the water rises by the part of the rock under the surface (solved, so the picture is true)
//   standE11   a lab stand (base, rod, boss, arm, a small hook) that holds the rock's string over the cylinder; rigE11 = stand + cylinder + rock
//   handE11    a child's hand from above, pinching the string (the hook)
//   eyeE11     an eye looking right (the reading diagrams)
//   cubeE11    a 1 cm cube (wood, or the same cube of water: 1 mℓ), its edges marked "1 cm" with plain lines (no arrowheads)
//   rulerE11   a 30 cm school ruler (Basil's "I'll measure it with my ruler!")
//   rideWorld  the ride set (screen units): inside the cylinder, the glass walls, the big scale on the right wall, the water, the rock
//   cardPic11  the three card pictures (1 80 mℓ, 2 50 mℓ, 3 30 mℓ): the rock and a small cylinder with the water at that mark
//   easelE11   Momo's MY NOTES easel (two ruled lines, a small drawing each; o.lit, o.strike (red through "top"), o.fix ("bottom" in green above it))
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + `<radialGradient id="e11Rock" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#B8AC9C"/><stop offset=".55" stop-color="#8C7F70"/><stop offset="1" stop-color="#5E5348"/></radialGradient>`
  + `<radialGradient id="e11RockB" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#A39A8E"/><stop offset=".55" stop-color="#7B7064"/><stop offset="1" stop-color="#4F463D"/></radialGradient>`
  + `<linearGradient id="e11Glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#CFEAFA" stop-opacity=".55"/><stop offset=".25" stop-color="#FFFFFF" stop-opacity=".18"/><stop offset=".8" stop-color="#E8F6FF" stop-opacity=".12"/><stop offset="1" stop-color="#BFE0F5" stop-opacity=".5"/></linearGradient>`
  + `<linearGradient id="e11Wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FCBF2"/><stop offset="1" stop-color="#2F86C6"/></linearGradient>`
  + `<linearGradient id="e11Deep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5CB8EA"/><stop offset="1" stop-color="#1D5E93"/></linearGradient>`
  + `<linearGradient id="e11Wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F3C98B"/><stop offset="1" stop-color="#C98B47"/></linearGradient>`)(window.XDEFSE4C);

/* ---------------------------------------------------------------- the measuring cylinder ---------------------------------------------------------------- */
// cylinder units: origin = the centre of the foot on the table. Inside x -CYL.w .. CYL.w; the scale: v mℓ at y = cylY(v) (4.4 px a mℓ);
// the rim at CYL.rim. MEN = how far the water climbs at the glass (the curved surface; the reading is its bottom, at cylY(v)).
const CYL = { w: 75, ml: 4.4, y0: -64, rim: -566 }, MEN = 15;
const cylY = (v) => CYL.y0 - v * CYL.ml;
const menTop = (Y, w = CYL.w, t = 0) => { const r = 1.2 * Math.sin(t * 2.1); return `L${-w} ${n2(Y - MEN)} C${-w + 12} ${n2(Y - 3)} ${-w + 28} ${n2(Y + r * .3)} ${-w + 46} ${n2(Y)} Q0 ${n2(Y + r)} ${w - 46} ${n2(Y)} C${w - 28} ${n2(Y - r * .3)} ${w - 12} ${n2(Y - 3)} ${w} ${n2(Y - MEN)}`; };
// the curved surface alone (a line), and the bottom of it (for a red trace / an eye line)
const menLine = (Y, w = CYL.w) => `M${-w + 3} ${n2(Y - MEN + 1)} C${-w + 12} ${n2(Y - 3)} ${-w + 28} ${n2(Y)} ${-w + 46} ${n2(Y)} H${w - 46} C${w - 28} ${n2(Y)} ${w - 12} ${n2(Y - 3)} ${w - 3} ${n2(Y - MEN + 1)}`;
const RK = { rx: 52, ry: 64 };
// the level while a rock (centre y, scale k, in cylinder units) goes into water that stood at v0: the water rises by the rock's part below the
// surface (its full volume = add mℓ); solved by iteration (the surface depends on how much of the rock is under it)
function cylLevel(v0, add, ry, k = 1) { let v = v0; const top = ry - RK.ry * k, bot = ry + RK.ry * k;
  for (let i = 0; i < 12; i++) { const Y = cylY(v), f = clamp((bot - Y) / (bot - top)), g = f * f * (3 - 2 * f); v = v0 + add * g; } return v; }
function cylE11(t, o = {}) { const { w, rim } = CYL, k = o.k || 1, v = o.v === undefined ? 50 : o.v, tr = o.trace || {}, fam = "Atkinson Hyperlegible"; let s = "";
  s += `<ellipse cx="0" cy="6" rx="150" ry="14" fill="#2B2147" opacity=".18"/>`;
  // the foot: a wide flat hexagon-ish plate, the tube's thick glass bottom on it
  s += `<path d="M-140 0 L-118 -26 H118 L140 0Z" fill="#CFE7F5" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/><rect x="${-w - 10}" y="${CYL.y0}" width="${2 * w + 20}" height="${-CYL.y0 - 24}" rx="6" fill="#DDF1FB" stroke="${GLASS.edge}" stroke-width="6"/>`;
  // the back of the glass
  s += `<rect x="${-w}" y="${rim}" width="${2 * w}" height="${CYL.y0 - rim}" fill="#EEF8FF" opacity=".55"/>`;
  // a rock hanging inside (seen through the water), its string up and out of the top
  if (o.rock) { const r = o.rock, top = r.y - RK.ry * (r.k || 1) + 6; s += `<path d="M0 ${n2(o.strTop === undefined ? rim - 200 : o.strTop)} V${n2(top)}" stroke="#4A3F2E" stroke-width="3.5"/>` + TF(0, r.y, r.k || 1, rockE11(1, { seed: r.seed, rot: r.rot })); }
  // the water: its curved surface climbs at the glass; the level v is the bottom of the curve
  if (v !== null && v > 0) { const Y = cylY(v);
    s += `<path d="M${-w} ${CYL.y0} ${menTop(Y, w, t)} L${w} ${CYL.y0}Z" fill="url(#e11Wat)" opacity="${o.rock ? .62 : .85}"/>`
      + `<path d="${menLine(Y, w)}" stroke="#1D5E93" stroke-width="4" fill="none"/><path d="${menLine(Y - 5, w - 6)}" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>`;
    if (o.lvlLit) s += `<path d="${menLine(Y, w)}" stroke="${P.sun}" stroke-width="10" fill="none" opacity="${n2(o.lvlLit)}"/>`; }
  // the glass tube (front), a highlight, the spout at the top left
  s += `<path d="M${-w - 8} ${CYL.y0 + 4} V${rim + 14} Q${-w - 8} ${rim} ${-w - 26} ${rim - 6} M${w + 8} ${CYL.y0 + 4} V${rim + 6}" stroke="${GLASS.edge}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<ellipse cx="0" cy="${rim + 2}" rx="${w + 8}" ry="10" fill="none" stroke="${GLASS.edge}" stroke-width="5"/>`
    + `<path d="M${w - 18} ${rim + 40} V${CYL.y0 - 30}" stroke="#fff" stroke-width="9" opacity=".55" stroke-linecap="round"/>`;
  // the scale: a mark every 2 mℓ (a longer one every 10, with its number); "mℓ" at the top
  if (o.scale !== false) { let m = "", nm = ""; for (let q = 2; q <= 100; q += 2) { const y = n2(cylY(q)), L = q % 10 === 0 ? 46 : 24; m += `M${-w + 2} ${y} h${L}`;
      if (q % 10 === 0) nm += `<text x="${-w + 54}" y="${n2(cylY(q) + 9)}" font-family="${fam}" font-weight="700" font-size="26" fill="${P.ink}" stroke="#fff" stroke-width="5" paint-order="stroke">${q}</text>`; }
    s += `<path d="${m}" stroke="${P.ink}" stroke-width="3.2" stroke-linecap="round"/>` + nm
      + `<text x="${w - 8}" y="${n2(cylY(100) - 16)}" font-family="${fam}" font-weight="700" font-size="24" fill="${P.ink}" text-anchor="end">mℓ</text>`; }
  // red traces: up the side (the whole tube), the marks from 50 to 60 one by one (tr.marks 0..1), the bottom of the curved surface, the level
  if (tr.side) s += redTrace(`M${w + 22} ${CYL.y0 - 4} V${rim + 10}`, tr.side, 10, k);
  if (tr.marks) { const n = Math.floor(tr.marks * 5.999); for (let i = 0; i <= Math.min(5, n); i++) s += redTrace(`M${-w + 2} ${n2(cylY(50 + 2 * i))} h${i % 5 === 0 ? 46 : 24}`, 1, 7, k); }
  if (tr.men && v) s += redTrace(`M${-w + 40} ${n2(cylY(v) + 2)} H${w - 40}`, tr.men, 8, k);
  if (tr.lvl && v) s += redTrace(menLine(cylY(v), w), tr.lvl, 8, k);
  return s; }

/* ---------------------------------------------------------------- the rock ---------------------------------------------------------------- */
// a bumpy rock (origin its centre; about 104 x 128), a thin string tied round its top (the knot at y -RK.ry + 6). o.seed changes its bumps.
const _RP = {};
function rockShape(sd) { if (_RP[sd]) return _RP[sd]; const N = 15, pts = [];
  for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2 - Math.PI / 2, j = 1 + .2 * (hash(i, sd) - .5); pts.push([Math.cos(a) * RK.rx * j * (1 + .1 * Math.sin(3 * a + sd)), Math.sin(a) * RK.ry * j]); }
  pts[0] = [0, -RK.ry + 4];
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let p0 = mid(pts[N - 1], pts[0]), d = `M${n2(p0[0])} ${n2(p0[1])}`, poly = [];
  for (let i = 0; i < N; i++) { const p = pts[i], q = mid(p, pts[(i + 1) % N]); d += ` Q${n2(p[0])} ${n2(p[1])} ${n2(q[0])} ${n2(q[1])}`;
    for (let u = 0; u < 1; u += .05) poly.push([(1 - u) ** 2 * p0[0] + 2 * u * (1 - u) * p[0] + u * u * q[0], (1 - u) ** 2 * p0[1] + 2 * u * (1 - u) * p[1] + u * u * q[1]]); p0 = q; }
  return (_RP[sd] = { d, poly }); }
// the rock's top edge at x (rock units): the highest outline point near x
const rockTopAt = (x, sd = 3) => { let y = 1e9; for (const p of rockShape(sd).poly) if (Math.abs(p[0] - x) < 6 && p[1] < y) y = p[1]; return y < 1e8 ? y : 0; };
function rockE11(k = 1, o = {}) { const sd = o.seed || 3, d = rockShape(sd).d;
  const spots = [...Array(9)].map((_, i) => { const a = hash(i, sd + 7) * 6.283, r = Math.sqrt(hash(i, sd + 2)) * .7; return `<circle cx="${n2(Math.cos(a) * RK.rx * r)}" cy="${n2(Math.sin(a) * RK.ry * r)}" r="${n2(4 + 4 * hash(i, sd + 5))}" fill="#4F463D" opacity=".35"/>`; }).join("");
  const dents = [...Array(4)].map((_, i) => { const a = hash(i, sd + 11) * 6.283, r = .45 * Math.sqrt(hash(i, sd + 13)), x = Math.cos(a) * RK.rx * r, y = Math.sin(a) * RK.ry * r; return `<path d="M${n2(x - 12)} ${n2(y)} q12 -9 24 0" stroke="#4F463D" stroke-width="3" fill="none" opacity=".5"/>`; }).join("");
  return TF(0, 0, k, `<g transform="rotate(${n2(o.rot || 0)})"><path d="${d}" fill="url(#${o.wet ? "e11RockB" : "e11Rock"})" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>${spots}${dents}`
    + `<ellipse cx="${-RK.rx * .38}" cy="${-RK.ry * .42}" rx="14" ry="9" fill="#fff" opacity=".35" transform="rotate(-30 ${-RK.rx * .38} ${-RK.ry * .42})"/></g>`
    + `<path d="M-14 ${-RK.ry + 10} Q0 ${-RK.ry + 18} 14 ${-RK.ry + 10}" stroke="#4A3F2E" stroke-width="4" fill="none"/><circle cx="0" cy="${-RK.ry + 9}" r="5" fill="#4A3F2E"/>`); }

/* ---------------------------------------------------------------- the stand, the rig, the hand ---------------------------------------------------------------- */
// a lab stand (origin: the base's centre on the table): the base plate, the rod at x -110 up to y -1000, a boss and an arm reaching to
// x o.armX at y o.armY with a small hook under its end (the string hangs from the hook)
function standE11(t, o = {}) { const ax = o.armX === undefined ? 110 : o.armX, ay = o.armY === undefined ? -900 : o.armY;
  return `<ellipse cx="-60" cy="4" rx="170" ry="12" fill="#2B2147" opacity=".16"/><rect x="-200" y="-26" width="280" height="26" rx="8" fill="#3D4450" stroke="${P.ink}" stroke-width="6"/>`
    + `<rect x="-122" y="-1000" width="22" height="976" rx="8" fill="#B7C0CA" stroke="${P.ink}" stroke-width="5"/><path d="M-115 -980 V-40" stroke="#fff" stroke-width="4" opacity=".5"/>`
    + `<rect x="-138" y="${ay - 26}" width="54" height="52" rx="8" fill="#5E6874" stroke="${P.ink}" stroke-width="5"/><rect x="-90" y="${ay - 9}" width="${ax + 90}" height="18" rx="7" fill="#B7C0CA" stroke="${P.ink}" stroke-width="5"/>`
    + `<path d="M${ax - 8} ${ay + 8} v16 q0 12 10 12" stroke="${P.ink}" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
// the rig: the cylinder (origin its foot), the stand at its left holding the rock on its string over (or in) it. o.v (the water; default
// 50, or the level the rock's depth gives with o.auto), o.ry (the rock's centre, cylinder units; default -700: above the rim)
function rigE11(t, o = {}) { const ry = o.ry === undefined ? -700 : o.ry, v = o.auto ? cylLevel(50, 30, ry) : (o.v === undefined ? 50 : o.v);
  return TF(-240, 0, 1, standE11(t, { armX: 240, armY: -900 })) + cylE11(t, { v, rock: { y: ry, seed: o.seed }, strTop: -864, trace: o.trace, lvlLit: o.lvlLit, k: o.k }); }
// a child's hand from above (origin: where the string leaves the pinch), a sleeve up out of the frame
function handE11(k = 1) { const sk = "#F2C39B", ln = "#9C6A4A";
  return TF(0, 0, k, `<path d="M-80 -900 H70 V-200 Q70 -170 40 -170 H-50 Q-80 -170 -80 -200Z" fill="#5AA0E8" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M-56 -870 V-210" stroke="#fff" stroke-width="12" opacity=".25" stroke-linecap="round"/>`
    + `<path d="M-74 -176 Q-96 -90 -54 -40 Q-20 -10 22 -18 Q78 -30 80 -96 Q84 -160 54 -178 H-60Z" fill="${sk}" stroke="${ln}" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M-16 -40 Q-22 -14 -8 -2 Q6 8 16 -6 Q24 -22 14 -44" fill="${sk}" stroke="${ln}" stroke-width="6" stroke-linejoin="round"/>`
    + [-30, 2, 34].map((x) => `<path d="M${x} -150 q10 -26 0 -52" stroke="${ln}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("")); }

/* ---------------------------------------------------------------- the eye, the cube, the ruler ---------------------------------------------------------------- */
// an eye looking right (origin its centre; about 120 x 70); it blinks now and then (o.t0 shifts the blink)
function eyeE11(t, k = 1, o = {}) { const bl = ((t + (o.t0 || 0)) % 3.7) < .12 ? .15 : 1, lk = o.look === undefined ? 14 : o.look;
  return TF(0, 0, k, `<g transform="scale(1 ${bl})"><path d="M-62 0 Q0 -56 62 0 Q0 56 -62 0Z" fill="#fff" stroke="${P.ink}" stroke-width="6"/><circle cx="${lk}" cy="0" r="25" fill="#3A8DFF" stroke="${P.ink}" stroke-width="4"/><circle cx="${lk + 3}" cy="0" r="12" fill="#1E1638"/><circle cx="${lk - 6}" cy="-8" r="6" fill="#fff"/></g>`
    + `<path d="M-62 0 Q0 -56 62 0" stroke="${P.ink}" stroke-width="8" fill="none" stroke-linecap="round"/>` + [-28, 0, 28].map((x) => `<path d="M${x} ${n2(-28 - Math.abs(x) * .1)} l${x / 6} -16" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>`).join("")); }
// a 1 cm cube drawn big (origin: the front bottom corner of its front face; the front face s x s): wood, or water (o.water)
function cubeE11(k = 1, o = {}) { const s = 180, d = 70, f = o.water ? ["#8FD3F5", "#5CB8EA", "#3C97D3"] : ["#F6CF96", "#E2A862", "#C98B47"], ed = o.water ? "#1D5E93" : P.ink;
  let g = `<path d="M0 0 V${-s} H${s} V0Z" fill="${f[0]}" stroke="${ed}" stroke-width="6" stroke-linejoin="round"/><path d="M0 ${-s} L${d} ${-s - d} H${s + d} L${s} ${-s}Z" fill="${f[1]}" stroke="${ed}" stroke-width="6" stroke-linejoin="round"/><path d="M${s} 0 V${-s} L${s + d} ${-s - d} V${-d}Z" fill="${f[2]}" stroke="${ed}" stroke-width="6" stroke-linejoin="round"/>`;
  if (o.water) g += `<path d="M16 -24 V${-s + 30}" stroke="#fff" stroke-width="9" opacity=".6" stroke-linecap="round"/>`;
  else g += [40, 90, 140].map((y) => `<path d="M10 ${-y} q${s / 2} -8 ${s - 20} 0" stroke="#B57A3C" stroke-width="3" fill="none" opacity=".55"/>`).join("");
  if (o.dims) { const dl = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${P.ink}" stroke-width="4"/>`;
    g += dl(0, 26, s, 26) + dl(0, 16, 0, 36) + dl(s, 16, s, 36) + T(s / 2, 76, "1 cm", 40, P.ink) + dl(-26, 0, -26, -s) + dl(-36, 0, -16, 0) + dl(-36, -s, -16, -s) + T(-86, -s / 2 + 14, "1 cm", 40, P.ink)
      + dl(s + 26, -4, s + d + 26, -d - 4) + T(s + d + 70, -d / 2 + 20, "1 cm", 40, P.ink); }
  return TF(0, 0, k, g); }
// a 30 cm school ruler, lying flat (origin: its left end, middle), length 600 at k = 1, cm marks; o.rot
function rulerE11(k = 1, o = {}) { let m = ""; for (let i = 0; i <= 30; i++) { const x = 20 + i * 18.6; m += `<path d="M${n2(x)} -36 v${i % 5 === 0 ? 30 : 16}" stroke="${P.ink}" stroke-width="3"/>`; if (i % 5 === 0 && i) m += T(x, 22, String(i), 22, P.ink); }
  return TF(0, 0, k, `<g transform="rotate(${o.rot || 0})"><rect x="0" y="-38" width="600" height="76" rx="10" fill="#FFE27A" stroke="${P.ink}" stroke-width="6"/>${m}<rect x="8" y="-34" width="584" height="10" rx="5" fill="#fff" opacity=".35"/></g>`); }

/* ---------------------------------------------------------------- the ride set (screen units) ---------------------------------------------------------------- */
// inside the cylinder: the glass walls at x RW.l and RW.r (the thick glass, its shine), the scale's big marks and numbers on the right
// wall (a mark every 2 mℓ, numbers every 10; v mℓ at y rideY(v): 10 px a mℓ, 50 at y 760, 80 at 460), the water up to the level o.v (its
// curved surface climbing the glass), light rays and a few bubbles under it; o.flow 0..1: water streaming UP the gaps between the rock and
// the glass (arrows pointing up). The rock and the trio are drawn by the shots.
const RW = { l: 560, r: 1360 }, rideY = (v) => 760 - (v - 50) * 10;
// the ride rock (screen units): 600 wide, 480 tall, centre (960, cy); its top (where the trio stand) at rideTop(cy, x)
const RRK = 4.4, RR = { rx: RK.rx * RRK, ry: RK.ry * RRK }, rideTop = (cy, x = 960) => cy + RRK * rockTopAt((x - 960) / RRK) + 10;
// the level (mℓ) when the ride rock's centre is at cy: the water rises by the part under the surface (30 mℓ for the whole rock)
function rideLevel(cy) { let v = 50; for (let i = 0; i < 14; i++) { const Y = rideY(v), f = clamp((cy + RR.ry - Y) / (2 * RR.ry)), g = f * f * (3 - 2 * f); v = 50 + 30 * g; } return v; }
function rideRock(cy, t, o = {}) { return `<path d="M960 ${n2(cy - RR.ry + 30)} V-200" stroke="#4A3F2E" stroke-width="12"/>` + TF(960, cy, RRK, rockE11(1, { seed: 3, wet: o.wet })); }
function rideWorld(t, o = {}) { const v = o.v === undefined ? 50 : o.v, Y = rideY(v), { l, r } = RW, fam = "Atkinson Hyperlegible";
  let s = `<rect x="-400" y="-800" width="2720" height="2600" fill="#1B3F7A"/><rect x="${l}" y="-800" width="${r - l}" height="2600" fill="#EAF6FF"/>`;
  // the scale's marks on the right wall (numbers on the glass itself, below; readable, never mirrored)
  let m = "", nm = ""; for (let q = 10; q <= 100; q += 2) { const y = rideY(q); if (y < -400 || y > 1500) continue; m += `<path d="M${r - (q % 10 ? 50 : 100)} ${n2(y)} H${r - 4}" stroke="${P.ink}" stroke-width="${q % 10 ? 6 : 9}" stroke-linecap="round"/>`;
    if (q % 10 === 0) nm += `<text x="${r + 14}" y="${n2(y + 22)}" font-family="${fam}" font-weight="700" font-size="62" fill="${P.ink}" stroke="#fff" stroke-width="10" paint-order="stroke">${q}</text>`; }
  s += m;
  if (o.rock !== undefined) s += rideRock(o.rock, t);
  // the water: the level's curved surface climbs the glass
  if (Y < 1100) { const wv = (x) => Y + 4 * Math.sin(x * .012 + t * 2.2), ml = 50; let d = `M${l} 1800 L${l} ${n2(Y - ml)} C${l + 30} ${n2(Y - 6)} ${l + 70} ${n2(wv(l + 110))} ${l + 110} ${n2(wv(l + 110))}`;
    for (let x = l + 130; x <= r - 110; x += 20) d += ` L${x} ${n2(wv(x))}`; d += ` C${r - 70} ${n2(wv(r - 110))} ${r - 30} ${n2(Y - 6)} ${r} ${n2(Y - ml)} L${r} 1800Z`;
    s += `<path d="${d}" fill="url(#e11Deep)" opacity="${o.rock !== undefined ? .7 : .9}"/>` + `<path d="${d.split(" L" + r + " 1800Z")[0].replace(/^M\S+ \S+ L/, "M")}" stroke="#fff" stroke-width="8" fill="none" opacity=".8"/>`
      + [...Array(5)].map((_, i) => { const x = l + 80 + i * 150 + 30 * Math.sin(t * .7 + i); return `<path d="M${n2(x)} ${n2(Y + 20)} L${n2(x + 120)} 1800 H${n2(x + 40)}Z" fill="#fff" opacity=".07"/>`; }).join("")
      + [...Array(10)].map((_, i) => { const x = l + 60 + hash(i, 4) * (r - l - 120), sp = 60 + 50 * hash(i, 6), y = 1100 - ((t * sp + hash(i, 9) * 900) % Math.max(60, 1100 - Y - 30)); return y > Y + 16 ? `<circle cx="${n2(x + 8 * Math.sin(t * 3 + i))}" cy="${n2(y)}" r="${n2(7 + 6 * hash(i, 2))}" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>` : ""; }).join("");
    if (o.flow) [l + 85, r - 85].forEach((x) => { for (let j = 0; j < 3; j++) { const y = 940 - ((t * 160 + j * 170) % 520); if (y < Y + 40) continue; s += OP(o.flow, `<path d="M${x} ${n2(y + 70)} V${n2(y)} M${x - 22} ${n2(y + 24)} L${x} ${n2(y)} L${x + 22} ${n2(y + 24)}" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`); } }); }
  // the thick glass walls and their shine
  s += `<rect x="${l - 90}" y="-800" width="90" height="2600" fill="#9FD0EE" opacity=".85"/><rect x="${r}" y="-800" width="90" height="2600" fill="#9FD0EE" opacity=".85"/>`
    + `<path d="M${l} -800 V1800 M${r} -800 V1800" stroke="${P.ink}" stroke-width="8"/><path d="M${l - 50} 40 V1040 M${r + 76} 40 V1040" stroke="#fff" stroke-width="14" opacity=".45" stroke-linecap="round"/>` + nm;
  return s; }

/* ---------------------------------------------------------------- the card pictures (centre 0, 0; about 400 x 300) ---------------------------------------------------------------- */
// the rock at the left, a small measuring cylinder at the right with its water at the card's number (80, 50 or 30 mℓ), that mark lit
function cardPic11(t, n) { const v = [80, 50, 30][n - 1];
  return TF(-90, -10, 1.05, rockE11(1, { seed: 3 })) + `<path d="M-90 -80 V-160" stroke="#4A3F2E" stroke-width="4"/>` + TF(100, 150, .54, cylE11(t, { v, lvlLit: .8 })); }

/* ---------------------------------------------------------------- Momo's MY NOTES easel ---------------------------------------------------------------- */
// origin = between the easel's feet on the floor (EP10's easel, Momo's notes). Two ruled lines in her hand, each with a small drawing:
// a measuring cylinder marked mℓ · an eye beside a cylinder (the water's curved surface). Line 2 is the mistake: "at the TOP of the curved
// surface". o.lit [2] (the line she reads glows), o.strike 0..1 (a red line through "top" only), o.fix 0..1 (the green "bottom" written
// above it, as if by hand: it wipes in from the left)
const NOTES11 = [["Volume is measured in millilitres.", "", ""], ["Read at eye level, at the ", "top", " of the curved surface."]], NOTE_FIX11 = "bottom";
const NTS11 = 42, NX11 = -590, NY11 = -600, NDY11 = 180;
const noteFixX = () => NX11 + tw(NOTES11[1][0], NTS11, 700, "Atkinson Hyperlegible");
function easelE11(t, o = {}) { const lit = o.lit || [0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0), fam = "Atkinson Hyperlegible"; let s = "";
  NOTES11.forEach(([a, b, c], i) => { const y = NY11 + i * NDY11, wa = tw(a, NTS11, 700, fam), wb = tw(b, NTS11, 700, fam);
    if (lit[i] > .02) s += `<rect x="-672" y="${y - 58}" width="1236" height="100" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>`;
    s += `<path d="M-650 ${y + 44} H560" stroke="#D9C9A8" stroke-width="3"/><circle cx="-636" cy="${y - 12}" r="30" fill="${P.momo}"/>` + T(-636, y + 3, String(i + 1), 40, "#fff")
      + `<text x="${NX11}" y="${y + 3}" font-family="${fam}" font-weight="700" font-size="${NTS11}" fill="${P.ink}">${esc(a)}</text>`;
    if (b) { const bx = NX11 + wa; s += `<text x="${n2(bx)}" y="${y + 3}" font-family="${fam}" font-weight="700" font-size="${NTS11}" fill="${st > .5 ? "#8E86A8" : P.ink}">${esc(b)}</text>`
        + `<text x="${n2(bx + wb + tw(" ", NTS11, 700, fam))}" y="${y + 3}" font-family="${fam}" font-weight="700" font-size="${NTS11}" fill="${P.ink}">${esc(c.trim())}</text>`;
      if (st > .02) s += `<path d="M${n2(bx - 6)} ${y - 12} H${n2(bx - 6 + (wb + 12) * st)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`;
      if (fx > .02) { const fw = tw(NOTE_FIX11, NTS11 + 4, 700, fam), fx0 = bx + wb / 2 - fw / 2; s += `<defs><clipPath id="nfx11"><rect x="${n2(fx0 - 10)}" y="${y - 120}" width="${n2((fw + 30) * fx)}" height="80"/></clipPath></defs><g clip-path="url(#nfx11)"><text x="${n2(fx0)}" y="${y - 54}" font-family="${fam}" font-weight="700" font-size="${NTS11 + 4}" fill="#1F8A4C">${esc(NOTE_FIX11)}</text>`
        + `<path d="M${n2(fx0 - 4)} ${y - 44} q${n2(fw / 2)} 8 ${n2(fw + 8)} 0" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/></g>`; } }
    // the small drawings: a cylinder marked mℓ · an eye beside a cylinder
    if (i === 0) s += TF(640, y + 50, .19, cylE11(t, { v: 60 }));
    else s += TF(668, y + 56, .19, cylE11(t, { v: 50 })) + TF(608, y - 30, .3, eyeE11(t, 1)); });
  return `<ellipse cx="0" cy="2" rx="470" ry="18" fill="${P.ink}" opacity=".22"/><path d="M-280 -740 L-440 0 M280 -740 L440 0 M0 -760 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-470" y="-196" width="940" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-710" y="-820" width="1420" height="630" rx="18" fill="#FFFDF6"/></g><rect x="-710" y="-820" width="1420" height="100" rx="18" fill="#FFE6D6"/><circle cx="-650" cy="-806" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="650" cy="-806" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-650, -746, "MY NOTES", 58, "#C2410C", { a: "start", ls: 5 }) + s; }
