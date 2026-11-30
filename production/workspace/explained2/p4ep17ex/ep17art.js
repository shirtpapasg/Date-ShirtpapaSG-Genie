// ep17art.js: P4 EP17 Explained "Shape of Shadows: Can a Cone Make a Circle?" (30 Nov 2026): the code art of the episode (no new
// paintings). Loaded after ep16art.js (it reuses litWall / SHC / e15Spot from ep15art.js, torchP / e13Warm from ep13art.js, rayP / beamP from
// ep14art.js, torchStand / bar16 / redTraceXY from ep16art.js, redTrace / TRACE_RED from kit/stage.js). Every object is a plain thing drawn
// in code, true to life at P4 level (no faces, no voices).
// The science (the syllabus 2023, P4 Light; Inspiring Science P4 Ch 5, pp. 108-112): the shape of a shadow depends on the part of the object
// that light shines onto. A cone side-on to the light casts a TRIANGULAR shadow; with its tip or its round bottom to the light, a CIRCULAR one
// (the rays all round the tip land on the sloping sides; only the rays past the round rim reach the screen). A ball casts a round shadow
// whichever way it is turned. Outdoors the Sun is the source of light: a shadow always falls on the OPPOSITE side from the Sun; it is long
// when the Sun is low (morning, late afternoon) and shortest around noon, when the Sun is high (no clock times: FLAG 1). A sundial's shadow
// moves round as the Sun moves across the sky. Rays are straight lines.
// THE GEOMETRY IS REAL 3D: the party hat is a cone (apex A, the round bottom's centre C, radius R; FLAG 2: drawn closed, so the bottom
// reads as a disc) in world units (x right, y down, z towards the camera; a wall or screen at z = 0). The camera sees it straight on
// (orthographic, x y); a SHADOW is every point of the cone projected from the bulb S onto the wall plane, the outline = the convex hull of
// the projected apex and rim. So every shadow below is drawn from the rays, never by hand.
//   v3 helpers  V3a/V3s/V3m/V3d/V3n/V3x       hull2(pts)  the 2D convex hull (monotone chain)
//   coneG(M, a, R, H)   a cone: M = the middle of its axis, a = the axis direction (bottom -> tip), R, H
//   coneSil(g)          the outline the camera sees (hull of the apex and the rim)
//   coneShadow(g, S)    the shadow on the wall z = 0 from a bulb S (hull of the projected apex and rim)
//   hatP(t, g, o)       the party hat (pink paper, yellow bands, blue dots; the closed round bottom cream): o.lit (the side the light
//                       shines onto glows), o.baseLit (the bottom glows)
//   clearStand(g, fl)   a clear plastic rod holding the hat at its middle (lets most light through: a very faint shadow)
//   polyD(pts)          a closed path through 2D points
//   rig17(t, o)         THE SIDE VIEW (the light travels to the right): the torch on its stand, the hat, a screen board turned towards
//                       us (o.wall: the void deck wall); straight red rays: o.edge (the two edge rays past the hat to the shadow's top and
//                       bottom), o.fan (rays that land on the hat and stop), o.outer (rays past the hat on to the screen); the shadow on
//                       the board drawn from the projection; o.trace (the shadow's edge in red)
//   sunE17(r)             the Sun (a disc and rays, no face)       dayLawn(t, o)   the void deck lawn by day (sky, an HDB block, grass)
//   figShadow(...)      a buddy's shadow on the grass, its length h / tan(elevation), pointing away from the Sun
//   sundialP(t, o)      a sundial: a marked dial, a rod, its shadow pointing away from the Sun; o.az / o.el the Sun's position
//   easel17(t, o)       Momo's MY NOTES easel (line 1 + a cone, a triangle and a circle; line 2 + a stick figure under a high Sun with a
//                       long shadow; o.strike "the longest." struck in red; o.fix "the shortest." in green, the little shadow shrinks)
//   cardPic17(t, n)     the three card pictures: 1 A TRIANGLE, 2 A CIRCLE, 3 A TINY DOT (a dark shape on a lit wall)
//   ballE17(r)            a beach ball (coloured panels) seen from three sides
let _e17 = 0; const e17id = (p) => p + (++_e17);
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + `<linearGradient id="e17Hat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF8CC0"/><stop offset=".6" stop-color="#FF4F98"/><stop offset="1" stop-color="#D8337A"/></linearGradient>`
  + `<linearGradient id="e17Base" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF6E2"/><stop offset="1" stop-color="#F3DDB0"/></linearGradient>`
  + `<linearGradient id="e17Sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5DB8F2"/><stop offset=".7" stop-color="#A9DDF8"/><stop offset="1" stop-color="#DDF3FF"/></linearGradient>`
  + `<linearGradient id="e17Grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7DC65A"/><stop offset="1" stop-color="#4E9E3A"/></linearGradient>`
  + `<radialGradient id="e17Sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF8C2"/><stop offset=".55" stop-color="#FFE15A"/><stop offset="1" stop-color="#FFC21F"/></radialGradient>`
  + `<radialGradient id="e17Glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6B0" stop-opacity=".85"/><stop offset="1" stop-color="#FFF6B0" stop-opacity="0"/></radialGradient>`
  + `<radialGradient id="e17Ball" cx=".38" cy=".32" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></radialGradient>`)(window.XDEFSE4C);

/* ---------------------------------------------------------------- 3D helpers ---------------------------------------------------------------- */
const V3a = (p, q) => [p[0] + q[0], p[1] + q[1], p[2] + q[2]], V3s = (p, q) => [p[0] - q[0], p[1] - q[1], p[2] - q[2]], V3m = (p, k) => [p[0] * k, p[1] * k, p[2] * k];
const V3d = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2], V3n = (p) => V3m(p, 1 / Math.hypot(...p)), V3x = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]];
function hull2(P) { const p = P.map((q) => [q[0], q[1]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); if (p.length < 3) return p;
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1)); }
// polyD(pts): ep8art.js (a closed path through 2D points)
// a cone: M the middle of the axis, a the axis direction from the round bottom to the tip, R the bottom's radius, H the height
function coneG(M, a, R = 110, H = 260) { a = V3n(a); const ref = Math.abs(a[1]) < .9 ? [0, 1, 0] : [1, 0, 0], u = V3n(V3x(a, ref)), v = V3x(a, u);
  return { M, a, R, H, A: V3a(M, V3m(a, H / 2)), C: V3a(M, V3m(a, -H / 2)), u, v, al: Math.atan2(R, H) }; }
const conePt = (g, f, ph) => V3a(V3a(g.A, V3m(V3s(g.C, g.A), f)), V3a(V3m(g.u, f * g.R * Math.cos(ph)), V3m(g.v, f * g.R * Math.sin(ph))));
const coneRim = (g, n = 96) => [...Array(n)].map((_, i) => conePt(g, 1, i * 2 * Math.PI / n));
const coneSil = (g) => hull2([g.A, ...coneRim(g)]);
// the shadow on the plane z = zw from a bulb S: each point moves along the straight line from S through it to the wall
const projS = (S, p, zw = 0) => { const k = (zw - S[2]) / (p[2] - S[2]); return [S[0] + (p[0] - S[0]) * k, S[1] + (p[1] - S[1]) * k]; };
const coneShadow = (g, S, zw = 0) => hull2([g.A, ...coneRim(g)].map((p) => projS(S, p, zw)));
// the party hat as the camera sees it (o.k: the scale the caller draws it at, for strokes)
function hatP(t, g, o = {}) { const k = o.k || 1, sw = (w) => n2(w / k), sil = coneSil(g), id = e17id("hc"), ca = Math.cos(g.al), sa = Math.sin(g.al);
  const vis = (ph) => V3d(V3a(V3m(V3a(V3m(g.u, Math.cos(ph)), V3m(g.v, Math.sin(ph))), ca), V3m(g.a, sa)), [0, 0, 1]) > 0;
  const ring = (f, col, w) => { let s = "", seg = []; const N = 96; for (let i = 0; i <= N; i++) { const ph = i * 2 * Math.PI / N, p = conePt(g, f, ph);
      if (vis(ph)) seg.push(p); else { if (seg.length > 1) s += `<path d="M${seg.map((q) => `${n2(q[0])} ${n2(q[1])}`).join(" L")}" stroke="${col}" stroke-width="${sw(w)}" fill="none" stroke-linecap="round"/>`; seg = []; } }
    if (seg.length > 1) s += `<path d="M${seg.map((q) => `${n2(q[0])} ${n2(q[1])}`).join(" L")}" stroke="${col}" stroke-width="${sw(w)}" fill="none" stroke-linecap="round"/>`; return s; };
  const dots = [[.42, .4], [.42, 2.3], [.42, 4.4], [.62, 1.3], [.62, 3.4], [.62, 5.4], [.86, .3], [.86, 2.2], [.86, 4.2]].filter(([f, ph]) => vis(ph)).map(([f, ph]) => { const p = conePt(g, f, ph); return `<circle cx="${n2(p[0])}" cy="${n2(p[1])}" r="${n2(g.R * .075 * (.6 + f * .5))}" fill="#3AA6E8"/>`; }).join("");
  let s = `<path d="${polyD(sil)}" fill="url(#e17Hat)"/>` + `<clipPath id="${id}"><path d="${polyD(sil)}"/></clipPath><g clip-path="url(#${id})">${ring(.3, "#FFD34D", 16)}${ring(.55, "#FFD34D", 22)}${ring(.8, "#FFD34D", 26)}${dots}`;
  if (o.lit) { const L = o.litDir || [-1, 0, 0]; let pts = []; for (let i = 0; i < 64; i++) { const ph = i * 2 * Math.PI / 64, n = V3a(V3m(V3a(V3m(g.u, Math.cos(ph)), V3m(g.v, Math.sin(ph))), ca), V3m(g.a, sa)); if (V3d(n, V3m(L, -1)) > 0) pts.push(conePt(g, 1, ph)); }
    if (pts.length > 2) s += `<path d="${polyD(hull2([g.A, ...pts]))}" fill="#FFF3B0" opacity="${n2(.55 * clamp(o.lit))}"/>`; }
  s += `</g>`;
  if (g.a[2] < -.02) { const rim = coneRim(g, 72); s += `<path d="${polyD(rim)}" fill="url(#e17Base)" stroke="#E04A8C" stroke-width="${sw(10)}"/>` + (o.baseLit ? `<path d="${polyD(rim)}" fill="#FFF3B0" opacity="${n2(.6 * clamp(o.baseLit))}"/>` : ""); }
  else s += ring(1, "#C42B6E", 8);
  if (g.a[2] > .3) s += `<circle cx="${n2(g.A[0])}" cy="${n2(g.A[1])}" r="${n2(g.R * .06)}" fill="#C42B6E"/>`;
  return s + `<path d="${polyD(sil)}" fill="none" stroke="${P.ink}" stroke-width="${sw(7)}" stroke-linejoin="round"/>`; }
// a clear plastic rod from the floor (fl) up to the hat's middle, on a small round foot (drawn behind the hat)
const clearStand = (g, fl, k = 1) => `<ellipse cx="${n2(g.M[0])}" cy="${n2(fl - 6)}" rx="${n2(70 * k)}" ry="${n2(14 * k)}" fill="#8E9AA8" stroke="${P.ink}" stroke-width="5"/><rect x="${n2(g.M[0] - 9 * k)}" y="${n2(g.M[1])}" width="${n2(18 * k)}" height="${n2(fl - 6 - g.M[1])}" fill="#DFF3FF" opacity=".55" stroke="#9CC8E0" stroke-width="4"/>`;
// the stand's very faint shadow (clear plastic lets most of the light through) + the hat's shadow, for litWall's o.shadow
const hatShadowSvg = (g, S, fl, o = {}) => { const sh = coneShadow(g, S), a = projS(S, [g.M[0], g.M[1], g.M[2]]), b = projS(S, [g.M[0], fl, g.M[2]]);
  return (o.noStand ? "" : `<path d="M${n2(a[0])} ${n2(a[1])} L${n2(b[0])} ${n2(b[1])}" stroke="${SHC}" stroke-width="16" opacity=".12"/>`) + `<path d="${polyD(sh)}" fill="${SHC}"/>`; };

/* ---------------------------------------------------------------- the side view ---------------------------------------------------------------- */
// world units = frame px. The bulb B = (bx, by, 0); the hat g; the screen plane x = sx, seen turned towards us: a point (y, z) on it is drawn
// at (sx + z * SWk, y - z * SSk) (SWk / SSk: the board's turn). The shadow = the hat's points projected from B on to x = sx.
function rig17(t, o = {}) { const k = o.k || 1, bx = o.bx, by = o.by || 500, g = o.g, sx = o.sx, fl = o.fl || 880, SW = o.scrW || 170, SS = o.scrS || 60, SH = o.scrH || 680, WZ = o.wz || 360;
  const SWk = SW / WZ, SSk = SS / (2 * WZ), sy0 = o.scrY || (by - SH / 2), sw = (w) => n2(w / k), id = e17id("r17");
  const onScr = (p) => { const f = (sx - bx) / (p[0] - bx), y = by + (p[1] - by) * f, z = p[2] * f; return [sx + z * SWk, y - z * SSk]; };
  const X0 = o.bx0 || 0, BW = o.bw || 1920;
  let s = o.nobg ? "" : `<rect x="${X0}" y="-400" width="${BW}" height="1900" fill="${o.bgc || "#232A5C"}"/><rect x="${X0}" y="${fl}" width="${BW}" height="${1500 - fl}" fill="#181D46"/><path d="M${X0} ${fl} H${X0 + BW}" stroke="#10143A" stroke-width="${sw(6)}"/>`;
  const scr = `M${n2(sx - SW)} ${n2(sy0 + SS / 2)} L${n2(sx + SW)} ${n2(sy0 - SS / 2)} L${n2(sx + SW)} ${n2(sy0 + SH - SS / 2)} L${n2(sx - SW)} ${n2(sy0 + SH + SS / 2)}Z`;
  // the shadow on the board (the hat's apex and rim projected from the bulb), and the dark wedge behind the hat (between the edge rays)
  const shP = hull2([g.A, ...coneRim(g)].map(onScr)), ys = [g.A, ...coneRim(g)].map((p) => by + (p[1] - by) * (sx - bx) / (p[0] - bx));
  const sil = coneSil(g), top = sil.reduce((m, q) => (q[1] - by) / (q[0] - bx) < (m[1] - by) / (m[0] - bx) ? q : m), bot = sil.reduce((m, q) => (q[1] - by) / (q[0] - bx) > (m[1] - by) / (m[0] - bx) ? q : m);
  const yT = Math.min(...ys), yB = Math.max(...ys);
  s += `<path d="M${n2(bx)} ${n2(by - 8)} L${n2(sx)} ${n2(sy0 + 10)} L${n2(sx)} ${n2(sy0 + SH - 10)} L${n2(bx)} ${n2(by + 8)}Z" fill="url(#e16Cone)"/>`;
  if (o.wedge !== false) s += `<path d="M${n2(top[0])} ${n2(top[1])} L${n2(sx)} ${n2(yT)} L${n2(sx)} ${n2(yB)} L${n2(bot[0])} ${n2(bot[1])}Z" fill="#0B0D26" opacity="${o.wedgeOp || .3}"/>`;
  if (o.wall) s += `<rect x="${n2(sx)}" y="-400" width="${n2(1920 - sx + 400)}" height="${fl + 400}" fill="#2B3368"/><path d="${scr}" fill="#F4E3B4" stroke="${P.ink}" stroke-width="${sw(6)}" stroke-linejoin="round"/>`
    + [1, 2, 3, 4, 5].map((i) => `<path d="M${n2(sx - SW)} ${n2(sy0 + SS / 2 + i * SH / 6)} L${n2(sx + SW)} ${n2(sy0 - SS / 2 + i * SH / 6)}" stroke="#C9AE72" stroke-width="${sw(3)}" opacity=".6"/>`).join("");
  else s += `<path d="M${n2(sx)} ${n2(sy0 + SH - 40)} V${n2(fl - 6)}" stroke="#5B4A3A" stroke-width="${sw(20)}"/><ellipse cx="${n2(sx)}" cy="${n2(fl - 4)}" rx="100" ry="16" fill="#5B4A3A"/>`
    + `<path d="${scr}" fill="url(#e16Scr)" stroke="${P.ink}" stroke-width="${sw(8)}" stroke-linejoin="round"/>`;
  s += `<clipPath id="${id}"><path d="${scr}"/></clipPath><g clip-path="url(#${id})"><path d="${polyD(shP)}" fill="${SHC}" opacity=".9"/></g>`;
  if (o.trace) s += redTrace(polyD(shP), clamp(o.trace), 9, k);
  // the torch and the hat (on its clear stand)
  s += torchStand(t, bx, by, fl, o.tk || 1, k) + (o.noStand ? "" : clearStand(g, fl)) + hatP(t, g, { k, lit: o.lit, litDir: [1, 0, 0] });
  if (o.hatTrace) s += redTrace(polyD(sil), clamp(o.hatTrace), 9, k);
  // the rays
  const u = o.rays === undefined ? 1 : o.rays, R = (pts, uu, w = 9) => rayP(pts, uu, { w: w / k, hk: .9 / k });
  let r = "";
  if (o.edge !== false) r += R([[bx, by], [sx, yT - 2]], u) + R([[bx, by], [sx, yB + 2]], u);
  for (const f of o.fan || []) { const q = [lerp(top[0], bot[0], .5), lerp(top[1], bot[1], f)], y = by + (q[1] - by) * 1, hit = hitCone(sil, [bx, by], q); if (hit) r += R([[bx, by], hit], clamp(u * 1.15 - .1)) + (o.sparks ? `<circle cx="${n2(hit[0])}" cy="${n2(hit[1])}" r="${n2(20 + 5 * Math.sin(t * 9 + f * 7))}" fill="#FFF3B0" stroke="#FFD34D" stroke-width="4" opacity=".9"/>` : ""); }
  for (const f of o.outer || []) { const y = sy0 + f * SH; r += R([[bx, by], [sx, y]], clamp(u * 1.1 - .1), 7); }
  s += r;
  return s; }
// where the straight line from b towards q first meets the outline sil (a convex polygon), or null
function hitCone(sil, b, q) { const d = [q[0] - b[0], q[1] - b[1]]; let best = null;
  for (let i = 0; i < sil.length; i++) { const p0 = sil[i], p1 = sil[(i + 1) % sil.length], e = [p1[0] - p0[0], p1[1] - p0[1]], den = d[0] * e[1] - d[1] * e[0]; if (Math.abs(den) < 1e-9) continue;
    const w = [p0[0] - b[0], p0[1] - b[1]], s = (w[0] * e[1] - w[1] * e[0]) / den, u = (w[0] * d[1] - w[1] * d[0]) / den; if (s > 0 && u >= 0 && u <= 1 && (!best || s < best)) best = s; }
  return best ? [b[0] + d[0] * best, b[1] + d[1] * best] : null; }
// the shadow's top and bottom on the screen for a rig17 set-up (frame units)
const rig17Hits = (o) => { const ys = [o.g.A, ...coneRim(o.g)].map((p) => o.by + (p[1] - o.by) * (o.sx - o.bx) / (p[0] - o.bx)); return [Math.min(...ys), Math.max(...ys)]; };

/* ---------------------------------------------------------------- the Sun, the lawn, the shadows by day ---------------------------------------------------------------- */
const sunE17 = (t, r = 70) => `<circle r="${n2(r * 2.2)}" fill="url(#e17Glow)"/>` + `<g transform="rotate(${n2(t * 12)})">${[...Array(12)].map((_, i) => `<path d="M0 ${n2(-r * 1.25)} L${n2(r * .14)} ${n2(-r * 1.62)} L${n2(-r * .14)} ${n2(-r * 1.62)}Z" fill="#FFC21F" transform="rotate(${i * 30})"/>`).join("")}</g><circle r="${r}" fill="url(#e17Sun)" stroke="#F0A500" stroke-width="5"/>`;
// the void deck lawn by day: the sky, an HDB block behind (its void deck pillars), a hedge, the grass from y = gy
function dayLawn(t, o = {}) { const gy = o.gy || 760, bc = o.blockX === undefined ? 1240 : o.blockX, sid = e17id("sk");
  let s = o.sky ? `<linearGradient id="${sid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.sky[0]}"/><stop offset="1" stop-color="${o.sky[1]}"/></linearGradient><rect width="1920" height="1080" fill="url(#${sid})"/>` : `<rect width="1920" height="1080" fill="url(#e17Sky)"/>`;
  s += [[200, 160, 1.0], [880, 110, .8], [1500, 190, .9]].map(([x, y, k], i) => { const xx = ((x + t * 8 * (i + 1)) % 2200) - 140; return `<g transform="translate(${n2(xx)} ${y}) scale(${k})" opacity=".9"><ellipse cx="0" cy="0" rx="110" ry="38" fill="#fff"/><ellipse cx="-60" cy="10" rx="70" ry="30" fill="#fff"/><ellipse cx="70" cy="8" rx="80" ry="30" fill="#fff"/></g>`; }).join("");
  if (!o.noBlock) { s += `<rect x="${bc - 420}" y="${gy - 470}" width="840" height="470" fill="#F2E6D0" stroke="#C9B898" stroke-width="5"/><rect x="${bc - 420}" y="${gy - 470}" width="840" height="34" fill="#D9C7A6"/>`;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) s += `<rect x="${bc - 390 + c * 100}" y="${gy - 420 + r * 78}" width="58" height="44" rx="4" fill="#8FC3E6" stroke="#B9A684" stroke-width="3"/>`;
    s += `<rect x="${bc - 420}" y="${gy - 110}" width="840" height="110" fill="#5B5466" opacity=".55"/>` + [0, 1, 2, 3, 4].map((i) => `<rect x="${bc - 400 + i * 190}" y="${gy - 110}" width="34" height="110" fill="#E9DCC2" stroke="#B9A684" stroke-width="3"/>`).join(""); }
  s += `<path d="M0 ${gy - 30} Q120 ${gy - 70} 240 ${gy - 30} Q360 ${gy - 75} 480 ${gy - 30} Q600 ${gy - 68} 720 ${gy - 30} Q840 ${gy - 72} 960 ${gy - 30} Q1080 ${gy - 70} 1200 ${gy - 30} Q1320 ${gy - 74} 1440 ${gy - 30} Q1560 ${gy - 68} 1680 ${gy - 30} Q1800 ${gy - 72} 1920 ${gy - 30} V${gy} H0Z" fill="#3E8A3A"/>`;
  if (o.pave) { s += `<rect x="0" y="${gy}" width="1920" height="${1080 - gy}" fill="#C9C2B6"/>`; for (let y = gy + 40; y < 1080; y += 70) s += `<path d="M0 ${y} H1920" stroke="#A8A094" stroke-width="4"/>`; for (let x = -40; x < 2000; x += 160) s += `<path d="M${x} ${gy} L${n2(960 + (x - 960) * 1.9)} 1080" stroke="#A8A094" stroke-width="4"/>`; return s; }
  s += `<rect x="0" y="${gy}" width="1920" height="${1080 - gy}" fill="url(#e17Grass)"/>`
    + [...Array(40)].map((_, i) => { const x = hash(i, 31) * 1920, y = gy + 20 + hash(i, 33) * (1060 - gy); return `<path d="M${n2(x)} ${n2(y)} l-6 -16 M${n2(x)} ${n2(y)} l0 -20 M${n2(x)} ${n2(y)} l6 -16" stroke="#3F8A30" stroke-width="4" stroke-linecap="round" opacity=".6"/>`; }).join("");
  return s; }
// a buddy's shadow on the grass: from the feet (x, y) along the ground, away from the Sun (dir +1 = to the right), length h / tan(el);
// the shape a flattened body then a round head (the ground seen from a little above); o.trace (0..1) its outline in red
function figShadow(x, y, h, el, dir, o = {}) { const L = h / Math.tan(el), th = o.th || h * .2, d = dir;
  const pts = [[0, -th * .7], [L * .18, -th], [L * .62, -th * .85], [L * .7, -th * .55], [L * .74, -th * .75], [L * .86, -th * .95], [L * .98, -th * .55], [L, 0], [L * .98, th * .55], [L * .86, th * .95], [L * .74, th * .75], [L * .7, th * .55], [L * .62, th * .85], [L * .18, th], [0, th * .7]];
  const P2 = pts.map(([a, b]) => [x + d * a, y + b * .55]), D = "M" + P2.map((q) => `${n2(q[0])} ${n2(q[1])}`).join(" L") + "Z";
  return `<path d="${D}" fill="#16301A" opacity="${o.op || .62}"/>` + (o.trace ? redTrace(D, clamp(o.trace), 9) : ""); }
// the Sun's straight ray past a head top to the shadow's tip: returns [the Sun's place (dist px from the head), the tip]
const sunFor = (x, y, h, el, dir, dist) => { const L = h / Math.tan(el), tip = [x + dir * L, y], head = [x, y - h], ux = (head[0] - tip[0]) / Math.hypot(head[0] - tip[0], head[1] - tip[1]), uy = (head[1] - tip[1]) / Math.hypot(head[0] - tip[0], head[1] - tip[1]);
  return { sun: [head[0] + ux * dist, head[1] + uy * dist], tip, head }; };

/* ---------------------------------------------------------------- the sundial ---------------------------------------------------------------- */
// a round stone dial (seen from a little above), hour marks on its rim (no numbers), a rod in the middle; the rod's shadow points away
// from the Sun, h / tan(el) long. o.az: the Sun's direction round the sky (-1.2 = low in the east, at the left; 0 = high, behind; 1.2 = low
// in the west); o.el its height. Returns the drawing and the Sun's place (on the straight line from the shadow's tip past the rod's top).
function sundialP(t, o = {}) { const cx = o.cx || 960, cy = o.cy || 760, rx = o.rx || 420, ry = o.ry || 140, hg = o.hg || 190, az = o.az || 0, el = o.el || .9, sq = ry / rx;
  const L = Math.min(rx * .95, hg / Math.tan(el)), tip = [cx - Math.sin(az) * L, cy + Math.cos(az) * L * sq], top = [cx, cy - hg];
  const ux = top[0] - tip[0], uy = top[1] - tip[1], ul = Math.hypot(ux, uy), sun = [top[0] + ux / ul * (o.sunDist || 560), top[1] + uy / ul * (o.sunDist || 560)];
  let s = `<ellipse cx="${cx}" cy="${cy + 40}" rx="${rx + 20}" ry="${ry + 20}" fill="#8C8A84"/><rect x="${cx - rx - 20}" y="${cy}" width="${2 * rx + 40}" height="40" fill="#8C8A84"/><ellipse cx="${cx}" cy="${cy}" rx="${rx + 20}" ry="${ry + 20}" fill="#B8B4AA" stroke="${P.ink}" stroke-width="6"/>`
    + `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#EDE6D2" stroke="#8C8A84" stroke-width="4"/>`;
  for (let i = 0; i <= 12; i++) { const a = -Math.PI / 2 + (i - 6) * Math.PI / 12 * 1.5, c = Math.cos(a + Math.PI / 2), sn = Math.sin(a + Math.PI / 2), x0 = cx - Math.sin(a + Math.PI) * 0, p0 = [cx + Math.sin((i - 6) * Math.PI / 8) * rx * .78, cy + Math.cos((i - 6) * Math.PI / 8) * ry * .78], p1 = [cx + Math.sin((i - 6) * Math.PI / 8) * rx * .95, cy + Math.cos((i - 6) * Math.PI / 8) * ry * .95];
    s += `<path d="M${n2(p0[0])} ${n2(p0[1])} L${n2(p1[0])} ${n2(p1[1])}" stroke="${P.ink}" stroke-width="${i % 3 === 0 ? 8 : 5}" stroke-linecap="round"/>`; }
  const sw = 44, nx = -(tip[1] - cy), ny = tip[0] - cx, nl = Math.hypot(nx, ny) || 1;
  const shD = `M${n2(cx + nx / nl * sw * .5)} ${n2(cy + ny / nl * sw * .5 * sq)} L${n2(tip[0])} ${n2(tip[1])} L${n2(cx - nx / nl * sw * .5)} ${n2(cy - ny / nl * sw * .5 * sq)}Z`;
  s += `<path d="${shD}" fill="#2E2A44" opacity=".85"/>` + (o.trace ? redTrace(`M${cx} ${cy} L${n2(tip[0])} ${n2(tip[1])}`, clamp(o.trace), 6) : "");
  s += `<rect x="${cx - 9}" y="${cy - hg}" width="18" height="${hg}" rx="6" fill="#6B6F7E" stroke="${P.ink}" stroke-width="5"/><ellipse cx="${cx}" cy="${cy}" rx="26" ry="10" fill="#6B6F7E" stroke="${P.ink}" stroke-width="4"/><circle cx="${cx}" cy="${cy - hg}" r="11" fill="#6B6F7E" stroke="${P.ink}" stroke-width="4"/>`;
  return { s, sun, tip, top }; }

/* ---------------------------------------------------------------- a ball ---------------------------------------------------------------- */
// a beach ball (r) turned by ang: coloured panels meeting at a pole that moves as it turns (it stays round from every side)
function ballE17(t, r, ang = 0) { const cols = ["#FF5A5A", "#FFD34D", "#3AA6E8", "#4FC16B", "#FF9A3D", "#9B6BFF"], id = e17id("bl"); let s = `<circle r="${r}" fill="#fff"/><clipPath id="${id}"><circle r="${r}"/></clipPath><g clip-path="url(#${id})">`;
  const px = r * .55 * Math.sin(ang), py = -r * .55 * Math.cos(ang * .7);
  for (let i = 0; i < 6; i++) { const a0 = i * Math.PI / 3 + ang, a1 = a0 + Math.PI / 6; s += `<path d="M${n2(px)} ${n2(py)} L${n2(px + 3 * r * Math.cos(a0))} ${n2(py + 3 * r * Math.sin(a0))} L${n2(px + 3 * r * Math.cos(a1))} ${n2(py + 3 * r * Math.sin(a1))}Z" fill="${cols[i]}"/>`; }
  return s + `<circle cx="${n2(px)}" cy="${n2(py)}" r="${n2(r * .12)}" fill="#fff" stroke="${P.ink}" stroke-width="4"/></g><circle r="${r}" fill="url(#e17Ball)"/><circle r="${r}" fill="none" stroke="${P.ink}" stroke-width="7"/>`; }

/* ---------------------------------------------------------------- Momo's notes ---------------------------------------------------------------- */
// a wooden easel (origin = the middle of its feet), the cream MY NOTES sheet (x -760..760, y -930..-190), Momo's two lines with a small drawing
const NTS17 = 46, NX17 = -650, FAM17 = "Atkinson Hyperlegible";
const miniCone = (x, y, k) => `<path d="M${x} ${n2(y - 60 * k)} L${n2(x + 34 * k)} ${n2(y + 40 * k)} Q${x} ${n2(y + 56 * k)} ${n2(x - 34 * k)} ${n2(y + 40 * k)}Z" fill="#FF6FA8" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/><path d="M${n2(x - 22 * k)} ${n2(y + 6 * k)} Q${x} ${n2(y + 16 * k)} ${n2(x + 22 * k)} ${n2(y + 6 * k)}" stroke="#FFD34D" stroke-width="7" fill="none"/>`;
const miniFig = (x, y, k) => `<circle cx="${x}" cy="${n2(y - 70 * k)}" r="${n2(14 * k)}" fill="none" stroke="${P.ink}" stroke-width="5"/><path d="M${x} ${n2(y - 56 * k)} V${n2(y - 18 * k)} M${x} ${n2(y - 18 * k)} l-14 18 M${x} ${n2(y - 18 * k)} l14 18 M${n2(x - 18 * k)} ${n2(y - 44 * k)} H${n2(x + 18 * k)}" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>`;
function easel17(t, o = {}) { const lit = o.lit || [0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = P.ink) => `<text x="${n2(x)}" y="${y}" font-family="${FAM17}" font-weight="700" font-size="${NTS17}" fill="${col}">${esc(txt)}</text>`;
  if (lit[0] > .02) s += `<rect x="-728" y="-800" width="1060" height="150" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[0])}"/>`;
  s += `<circle cx="-694" cy="-762" r="28" fill="#4FA23A"/>` + T(-694, -749, "1", 38, "#fff") + row(NX17, -748, "A cone can make a triangular") + row(NX17, -680, "or a circular shadow.") + `<path d="M-720 -644 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  if (lit[1] > .02) s += `<rect x="-728" y="-628" width="1060" height="220" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[1])}"/>`;
  const w2 = tw("the longest.", NTS17, 700, FAM17), x2 = NX17 + tw("is ", NTS17, 700, FAM17);
  s += `<circle cx="-694" cy="-590" r="28" fill="#4FA23A"/>` + T(-694, -577, "2", 38, "#fff") + row(NX17, -576, "Around noon, my shadow") + row(NX17, -508, "is ") + row(x2, -508, "the longest.", st > .5 ? "#8E86A8" : P.ink);
  if (st > .02) s += `<path d="M${n2(x2 - 6)} -524 H${n2(x2 - 6 + (w2 + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const wf = tw("the shortest.", NTS17, 700, FAM17), cid = e17id("nfx");
    s += `<clipPath id="${cid}"><rect x="${n2(x2 - 10)}" y="-480" width="${n2(fx * (wf + 30))}" height="80"/></clipPath><g clip-path="url(#${cid})">${row(x2, -430, "the shortest.", "#1F8A4C")}</g>`; }
  s += `<path d="M-720 -400 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  // the drawings: line 1 a cone, then a triangle and a circle; line 2 a stick figure under a high Sun, its shadow (long; shrinks when fixed)
  s += miniCone(400, -740, 1) + `<path d="M480 -700 L520 -790 L560 -700Z" fill="#3A3360"/><circle cx="640" cy="-745" r="44" fill="#3A3360"/>`;
  const shL = lerp(230, 46, eo(fx));
  s += `<g transform="translate(420 -628) scale(.75)">${sunE17(0, 34)}</g>` + `<path d="M${470} -452 L${470 + shL} -452" stroke="#3A3360" stroke-width="16" stroke-linecap="round" opacity=".8"/>` + miniFig(470, -452, 1.1);
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${P.ink}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="740" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="100" rx="18" fill="#FFE1D2"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -858, "MY NOTES", 58, "#C2410C", { a: "start", ls: 5 }) + s; }

/* ---------------------------------------------------------------- the card pictures ---------------------------------------------------------------- */
// 1 A TRIANGLE · 2 A CIRCLE · 3 A TINY DOT: a dark shape in the middle of a lit patch of wall. Picture box x -220..220, y -180..140.
function cardPic17(t, n) { let s = `<rect x="-230" y="-200" width="460" height="360" fill="#2B3368"/><ellipse cx="0" cy="-30" rx="230" ry="190" fill="url(#e15Spot)"/>`;
  if (n === 1) s += `<path d="M0 -150 L95 70 L-95 70Z" fill="${SHC}"/>`;
  else if (n === 2) s += `<circle cx="0" cy="-30" r="100" fill="${SHC}"/>`;
  else s += `<circle cx="0" cy="-30" r="13" fill="${SHC}"/>`;
  return s; }

/* ---------------------------------------------------------------- standard set-ups ---------------------------------------------------------------- */
// the hat's axis: "up" (side-on to a light in front: tip up), "tip" (tip to the light S), "bottom" (the round bottom to the light), or a
// number th (radians): tipped from upright (0) towards the light in front (PI/2: tip on) through to bottom on (-PI/2)
const hatAxis = (kind, M, S) => kind === "up" ? [0, -1, 0] : kind === "tip" ? V3n(V3s(S, M)) : kind === "bottom" ? V3n(V3s(M, S)) : [0, -Math.cos(kind), Math.sin(kind)];
// turning: the axis eased from one way to another (a straight blend of the two directions, normalised)
const axisTurn = (a0, a1, u) => { const e = eio(clamp(u)); return V3n([lerp(a0[0], a1[0], e), lerp(a0[1], a1[1], e), lerp(a0[2], a1[2], e) + 1e-4]); };
// a hat's shadow on a lit wall with the light almost straight in front (a torch beside the camera, a little low and to the right), drawn
// so that the shadow's middle (the projection of the hat's middle) lands at (x, y), at scale k: the TRUE projection, only placed
const STD_S = [150, 130, 1700];   // level with the round bottom of an upright hat (H 260): side-on, a clean triangle
function stdShadow(kind, x, y, k = 1, o = {}) { const S = o.S || STD_S, M = [0, 0, 300], g = coneG(M, Array.isArray(kind) ? kind : hatAxis(kind, M, S), o.R || 110, o.H || 260), c = projS(S, M);
  const d = polyD(coneShadow(g, S));
  return { svg: `<g transform="translate(${n2(x - c[0] * k)} ${n2(y - c[1] * k)}) scale(${n2(k)})"><path d="${d}" fill="${o.fill || SHC}"/></g>`,
    trace: (u, w = 10) => `<g transform="translate(${n2(x - c[0] * k)} ${n2(y - c[1] * k)}) scale(${n2(k)})">${redTrace(d, u, w, k)}</g>`, d, g }; }
// the hat as that light (and so the camera beside it) sees it, its middle at (x, y), scale k
function stdHat(t, kind, x, y, k = 1, o = {}) { const S = o.S || STD_S, M = [0, 0, 300], g = coneG(M, o.view || (Array.isArray(kind) ? kind : hatAxis(kind, M, S)), o.R || 110, o.H || 260), sil = polyD(coneSil(g));
  return { svg: `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(k)})">${hatP(t, g, { k, lit: o.lit, litDir: [0, 0, -1], baseLit: o.baseLit })}</g>`,
    trace: (u, w = 10) => `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(k)})">${redTrace(o.rim ? polyD(coneRim(g, 72)) : sil, u, w, k)}</g>`, g }; }
