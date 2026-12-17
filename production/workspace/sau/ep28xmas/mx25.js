/* ep28xmas/mx25.js: TheOneApp, Explored EP25 v2 (17 Dec 2026), the Socratic micro-journey (ep28xmas/SCRIPT_v2_socratic.md, handbook
   Rule 17 Dec 2026). You and the three buddies are tiny bits of SUNLIGHT. The buddies travel beside you, each inside their own glowing
   golden bubble (the Explained buddy motion: buddy_motion.js's xShow, lip-synced from MOUTH); Heart only asks, points and names; every idea
   lands on a buddy's line.
   Look and sound (as the EP21 pilot, ep21m/mw21m.js, whose small tools are copied below unchanged):
     depth   4 layers move at different rates with the camera: far (stars, sky: 0.35), middle (the Earth, the ground: 0.7), the buddies'
             bubbles (1), near (light streaks and out-of-focus sparkles: 1.7); our own bubble is the warm glassy rim round the frame;
     light   the textured Sun (g19Sun) always animates; god-rays, glowing beams, a patch of light that glows where we land;
     camera  gentle sway and roll all the time; slow motion on the dives; real globes (g19Globe: continents, clouds, ice) at real
             longitudes and latitudes, the Earth's axis at 23.4 degrees (NASA).
   The science on screen (sources in SCRIPT_v2_socratic.md): the beam keeps its width W; its patch on the ground is W / sin(noon Sun height):
   Singapore 65 degrees on 25 Dec (1.10 W), New York 26 degrees (2.28 W, "about twice"); the tilt seen side-on with sunlight from the left
   (noon at the left edge); the orbit seen from above (anticlockwise, the axis always leaning the same way: December on the right, June on
   the left, not to scale); early January closest (about 147 million km), early July farthest (about 152 million km); Singapore's noon Sun
   between 65 and 90 degrees all year (1.35 degrees north).
   Scenes: mxDive (j0), mxSpace (j1a-j1e), mxSG (j2, j3a-j3d), mxNY (j4, j5a-j5d), mxTilt (j6, j7a-j7e), mxOrbit (j8, j9a-j9g),
   mxEq (j10, j11a-j11d), mxPop (j12, pip2, momo2). Every frame depends only on t. Cues use mW([...]) so the Shorts (fewer lines) still
   play every step. Load after ep28xmas/pov.js. */

/* ---------- the EP21 pilot's small tools (ep21m/mw21m.js lines 16-161, unchanged) ---------- */
const nG = (p, a) => el("g", a || {}, p);
const mwR = s => { let x = s % 2147483647 || 1; return () => (x = (x * 16807) % 2147483647) / 2147483647; };
const mwN = (t, s = 0) => .5 * Math.sin(t * 1.13 + s * 7.1) + .3 * Math.sin(t * 2.31 + s * 3.7) + .2 * Math.sin(t * 3.97 + s * 1.3);
const mT0 = id => { const s = xSeg(id); return s ? s.t0 : 1e9; };
const mT1 = id => { const s = xSeg(id); return s ? s.t1 : 1e9; };
const mA = (id, w, f = .5) => xW(id, w, f);
const f1 = v => (+v).toFixed(1);
function mwGradS(stops, kind = "linearGradient", attrs = {x1: 0, y1: 0, x2: 0, y2: 1}) { const id = "mwg" + (++xUid), g = el(kind, Object.assign({id}, attrs), xDefs());
  const st = stops.map(([o, c, a]) => el("stop", {offset: o, "stop-color": c, "stop-opacity": a === undefined ? 1 : a}, g)); return {url: `url(#${id})`, st}; }
let MWD = null;
function mwDefs() { if (MWD) return MWD; const R = {cx: .5, cy: .5, r: .5};
  MWD = {bok: xGrad([[0, "#ffffff", .6], [.5, "#ffffff", .42], [.8, "#ffffff", .2], [1, "#ffffff", 0]], "radialGradient", R),
    bokB: xGrad([[0, "#e0fbfc", .6], [.6, "#90e0ef", .3], [1, "#90e0ef", 0]], "radialGradient", R),
    glass: xGrad([[0, "#ffffff", 0], [.6, "#e0fbfc", .04], [.84, "#bde9f7", .3], [.96, "#ffffff", .62], [1, "#ffffff", .85]], "radialGradient", R),
    glow: xGrad([[0, "#fffbea", 1], [.25, "#fff3b0", .6], [.6, "#ffe8a3", .18], [1, "#ffe8a3", 0]], "radialGradient", R),
    ray: xGrad([[0, "#fffbe6", .5], [.6, "#fffbe6", .14], [1, "#fffbe6", 0]]),
    lens: xGrad([[0, "#ffffff", 0], [.74, "#ffffff", 0], [.9, "#d7f3fb", .2], [1, "#a9dcf0", .55]], "radialGradient", R),
    caus: xGrad([[0, "#ffffff", .75], [1, "#ffffff", 0]], "radialGradient", {cx: .5, cy: .2, r: .6}),
    mist: xGrad([[0, "#ffffff", .8], [.6, "#f1f5f9", .35], [1, "#f1f5f9", 0]], "radialGradient", R)};
  return MWD; }

/* the camera: a gentle sway and roll all the time; o.shake = [[at, amplitude, seconds]] a short shake on an impact */
function mwCam(t, o = {}) { const a = o.amp === undefined ? 1 : o.amp;
  let x = 18 * a * mwN(t * .42, 1) + (o.x || 0), y = 13 * a * mwN(t * .37, 2) + (o.y || 0), r = 1.3 * a * mwN(t * .29, 3) + (o.roll || 0);
  (o.shake || []).forEach(([at, A, d = .7]) => { if (t >= at && t < at + d) { const e = A * Math.exp(-(t - at) * 6.5); x += e * Math.sin((t - at) * 73); y += e * Math.sin((t - at) * 61 + 1.3); r += e * .06 * Math.sin((t - at) * 47); } });
  return {x, y, r, z: o.z || 1, cx: o.cx || 810, cy: o.cy || 480}; }
function mwLay(g, C, f) { tf(g, `translate(${f1(C.cx + C.x * f)} ${f1(C.cy + C.y * f)}) rotate(${(C.r * f).toFixed(2)}) scale(${(1 + (C.z - 1) * f).toFixed(4)}) translate(${-C.cx} ${-C.cy})`); }
/* slow motion: between a and b time runs at rate k (eased in and out over e seconds); returns the shot's own clock */
function mwWarp(t, a, b, k, e = .25) { if (t <= a - e) return t; const n = 48, t1 = Math.min(t, b + e), h = (t1 - (a - e)) / n; let s = a - e;
  for (let i = 0; i < n; i++) { const m = a - e + (i + .5) * h, w = ramp(m, a - e, a + e) * (1 - ramp(m, b - e, b + e)); s += h * (1 - (1 - k) * w); }
  return s + Math.max(0, t - (b + e)); }
/* a label that pops in, then keeps floating */
function mwPop(e, x, y, t, a, s = 1) { const k = Math.max(0, pop(t, a)); tf(e, `translate(${f1(x + 4 * Math.sin(t * 1.1 + x))} ${f1(y + 7 * Math.sin(t * 1.6 + y))}) rotate(${(1.2 * Math.sin(t * .9 + x)).toFixed(2)}) scale(${(s * k).toFixed(3)})`); op(e, ramp(t, a - .05, a + .1)); }
const mwOn = (e, t, a, b, f = .3) => op(e, on(t, a, b, f));
/* is this buddy speaking (0..1, eased in just before the line and out just after) */
function mwSpk(who, t) { let k = 0; for (const id in (window.MOUTH || {})) { if (MOUTH[id].who !== who) continue; const s = xSeg(id); if (!s) continue;
    k = Math.max(k, ramp(t, s.t0 - .4, s.t0 + .05) * (1 - ramp(t, s.t1 + .15, s.t1 + .7))); } return k; }

/* ---------- vapour: hundreds of tiny dots in three paths (cheap); g.run(t, fn) where fn(q, i, t) -> [x, y, size] or null ---------- */
function mwDots(p, n, o = {}) { const g = nG(p), R = mwR(o.sd || 3); g.P = [];
  g.L = [0, 1, 2].map(i => el("path", {fill: o.col || "#ffffff", opacity: [.95, .72, .48][i], stroke: o.edge || "none", "stroke-width": o.edge ? 1.5 : 0}, g));
  for (let i = 0; i < n; i++) g.P.push({a: R(), b: R(), c: R(), d: R(), l: i % 3, r: (o.r || 5) * (.55 + R() * .9)});
  g.run = (t, fn) => { const S = ["", "", ""]; for (let i = 0; i < g.P.length; i++) { const q = g.P[i], v = fn(q, i, t); if (!v) continue; const r = q.r * (v[2] === undefined ? 1 : v[2]); if (r < .4) continue;
      S[q.l] += `M${f1(v[0] - r)} ${f1(v[1])}a${f1(r)} ${f1(r)} 0 1 0 ${f1(2 * r)} 0a${f1(r)} ${f1(r)} 0 1 0 ${f1(-2 * r)} 0`; }
    g.L.forEach((e, i) => set(e, "d", S[i])); };
  return g; }
const mwJig = (q, t, A = 12) => [A * (Math.sin(t * 3.1 + q.a * 40) * .6 + Math.sin(t * 5.7 + q.b * 40) * .4), A * (Math.sin(t * 2.7 + q.c * 40) * .6 + Math.sin(t * 6.3 + q.d * 40) * .4)];

/* ---------- near spray: big soft out-of-focus drops rushing past; g.run(t, ang (deg, the way they move), speed, k) ---------- */
function mwBokeh(p, n, sd = 5, o = {}) { const g = nG(p), D = mwDefs(), R = mwR(sd); g.b = [];
  for (let i = 0; i < n; i++) g.b.push({e: el("circle", {r: (o.r0 || 26) + R() * (o.r1 || 70), fill: i % 3 ? D.bok : D.bokB}, g), x: R(), y: R(), p: R(), s: .6 + R() * .8});
  g.run = (t, ang = 180, sp = .3, k = 1) => { const dx = Math.cos(ang * Math.PI / 180), dy = Math.sin(ang * Math.PI / 180);
    g.b.forEach(q => { const u = ((q.p + t * sp * q.s) % 1 + 1) % 1, L = 2600, x = 810 + (q.x - .5) * 2100 * Math.abs(dy) + dx * (u - .5) * L + (q.x - .5) * 300, y = 480 + (q.y - .5) * 1300 * Math.abs(dx) + dy * (u - .5) * L + (q.y - .5) * 200;
      tf(q.e, `translate(${f1(x)} ${f1(y)}) scale(${(1 + .35 * Math.sin(t * 2 + q.p * 9)).toFixed(3)} ${(1 - .2 * Math.sin(t * 2 + q.p * 9)).toFixed(3)})`); op(q.e, k * Math.sin(u * Math.PI)); }); };
  return g; }

/* ---------- a 4-point sun glint that twinkles ---------- */
function mwGlint(p, r = 34) { const g = nG(p); el("path", {d: `M0 ${-r} Q${r * .12} ${-r * .12} ${r} 0 Q${r * .12} ${r * .12} 0 ${r} Q${-r * .12} ${r * .12} ${-r} 0 Q${-r * .12} ${-r * .12} 0 ${-r} Z`, fill: "#fff"}, g);
  el("circle", {r: r * .28, fill: "#fffbe6"}, g); return g; }
const mwGlintRun = (g, x, y, t, ph = 0, k = 1) => { const w = .5 + .5 * Math.sin(t * 2.3 + ph); tf(g, `translate(${f1(x)} ${f1(y)}) rotate(${f1(t * 25 + ph * 40)}) scale(${(k * (.35 + .75 * w * w)).toFixed(3)})`); op(g, k * (.5 + .5 * w)); };

/* ---------- god-rays from a point (sx, sy) downwards; g.run(t, k) ---------- */
function mwRays(p, sx, sy, n = 7, sd = 11) { const g = nG(p), D = mwDefs(), R = mwR(sd); g.r = [];
  for (let i = 0; i < n; i++) { const w = 60 + R() * 140, L = 1500 + R() * 600; g.r.push({e: el("path", {d: `M-8 0 L8 0 L${w} ${L} L${-w} ${L} Z`, fill: D.ray}, g), a: -48 + i * (70 / (n - 1)) + (R() - .5) * 6, p: R() * 9});
  }
  g.run = (t, k = 1) => { g.r.forEach(q => { tf(q.e, `translate(${sx} ${sy}) rotate(${f1(q.a + 2.5 * Math.sin(t * .23 + q.p))})`); op(q.e, k * (.35 + .3 * Math.sin(t * .6 + q.p))); }); };
  return g; }

/* ---------- glitter: sun sparkles on the sea along the sun's path ---------- */
function mwGlitter(p, n = 26, sd = 21) { const g = nG(p), R = mwR(sd); g.s = [];
  for (let i = 0; i < n; i++) { const e = mwGlint(g, 10 + R() * 14); g.s.push({e, u: R(), v: R(), p: R() * 9}); }
  g.run = (t, cx, hy, k = 1, spread = 260, depth = 560) => g.s.forEach(q => { const yy = hy + 10 + Math.pow(q.v, 1.6) * depth, xx = cx + (q.u - .5) * spread * (.3 + q.v * 1.6) + 30 * Math.sin(t * .7 + q.p);
    mwGlintRun(q.e, xx, yy, t * 2.2, q.p, k * (.4 + .6 * q.v)); }); return g; }

/* ---------- a buddy in their own glassy drop. g.run(t, x, y, o): o.R (radius), o.vap (0 a drop .. 1 water vapour: a dotted edge and dancing
   dots), o.spin (deg), o.k (scale), o.op, o.mirror (0..1: the buddy's own face reflected upside down inside the drop), o.refl (0..1). The
   reflection: the world upside down (setRefl(top, bottom): the ground or sea shows at the top of the drop, the sky at the bottom). */
function mwBud(p, who, R = 130) { const g = nG(p), D = mwDefs(); g.who = who; g.R = R;
  g.body = nG(g); g.inner = xClip(g.body, ["circle", {r: R - 2}]);
  g.rg = mwGradS([[0, "#2a7fb8", .92], [.46, "#7fb8d6", .8], [.54, "#e9f1f7", .7], [1, "#ffffff", .75]]);
  g.refl = nG(g.inner); el("rect", {x: -R, y: -R, width: 2 * R, height: 2 * R, fill: g.rg.url}, g.refl);
  g.rSun = el("circle", {cx: -R * .35, cy: R * .55, r: R * .2, fill: D.glow}, g.refl);
  g.rObj = nG(g.refl);                                                         /* small upside-down shapes of the place (set by the scene) */
  g.mir = nG(g.inner, {transform: `translate(${R * .4} ${-R * .3}) scale(.56 -.56)`}); g.mb = xBud(g.mir, who, false);
  g.bud = xBud(g.inner, who, false);
  g.glass = el("circle", {r: R, fill: D.glass}, g.body);
  g.caus = el("ellipse", {cx: R * .08, cy: R * .7, rx: R * .45, ry: R * .16, fill: D.caus, opacity: .55}, g.body);
  g.rim = el("circle", {r: R, fill: "none", stroke: "#ffffff", "stroke-width": 4.5, opacity: .85}, g.body);
  g.rimD = el("circle", {r: R + 3, fill: "none", stroke: "#0b4f8a", "stroke-width": 3, opacity: .28}, g.body);
  g.spec = el("ellipse", {cx: -R * .4, cy: -R * .52, rx: R * .28, ry: R * .11, fill: "#fff", opacity: .85, transform: `rotate(-38 ${-R * .4} ${-R * .52})`}, g.body);
  g.spec2 = el("circle", {cx: R * .52, cy: R * .5, r: R * .055, fill: "#fff", opacity: .7}, g.body);
  g.vapE = el("circle", {r: R, fill: "#ffffff", "fill-opacity": .05, stroke: "#ffffff", "stroke-width": 6, "stroke-dasharray": "2 17", "stroke-linecap": "round"}, g);
  g.dots = mwDots(g, 70, {sd: who.length * 31 + 7, r: 4.5});
  g.gl = mwGlint(g, R * .3);
  g.setRefl = (top, mid, bot) => { set(g.rg.st[0], "stop-color", top); set(g.rg.st[1], "stop-color", mid); set(g.rg.st[2], "stop-color", bot); set(g.rg.st[3], "stop-color", bot); };
  g.run = (t, x, y, o = {}) => { const r = (o.R || R) / R, vap = clamp(o.vap || 0), sp = mwSpk(who, t), k = (o.k || 1) * r * (1 + .1 * sp), ph = who.length * 1.7;
    const sx = 1 + .028 * Math.sin(t * 4.6 + ph) + (o.squash || 0), sy = 1 - .028 * Math.sin(t * 4.6 + ph) - (o.squash || 0) * .8;
    tf(g, `translate(${f1(x)} ${f1(y)}) scale(${k.toFixed(4)})`); op(g, o.op === undefined ? 1 : o.op);
    tf(g.body, `rotate(${f1(o.spin || 0)}) scale(${sx.toFixed(4)} ${sy.toFixed(4)})`);
    op(g.glass, 1 - vap); op(g.rim, (.85 + .15 * sp) * (1 - vap)); op(g.rimD, .28 * (1 - vap)); op(g.spec, .85 * (1 - vap)); op(g.spec2, .7 * (1 - vap)); op(g.caus, (.4 + .2 * Math.sin(t * 1.7 + ph)) * (1 - vap));
    op(g.refl, (o.refl === undefined ? 1 : o.refl) * (1 - vap)); tf(g.rSun, `translate(${f1(6 * Math.sin(t * .8 + ph))} 0)`);
    op(g.vapE, vap * .9); set(g.vapE, "stroke-dashoffset", f1(-t * 26));
    const m = clamp(o.mirror || 0); op(g.mir, m * .8); if (m > 0) xShow(g.mb, 0, 0, R * 1.05, "sit", t);
    xShow(g.bud, -R * .3 * m, R * .74, R * 1.36 * (1 - .2 * m), o.pose || "sit", t, {op: 1 - .12 * vap});
    mwGlintRun(g.gl, -R * .42, -R * .55, t, ph, 1 - vap);
    const D2 = o.dots === undefined ? vap : o.dots;
    g.dots.run(t, (q, i) => { if (D2 <= .01) return null; const a = q.a * Math.PI * 2 + t * (.12 + q.c * .2), rr = R * (.8 + q.b * .55 + .25 * D2 * q.d), j = mwJig(q, t, 9);
      const pull = o.pull || 0; return [Math.cos(a) * lerp(rr, R * .98, pull) + j[0] * (1 - pull), Math.sin(a) * lerp(rr, R * .98, pull) + j[1] * (1 - pull), D2]; }); };
  return g; }
function mwBuds(p, R = 130) { return {basil: mwBud(p, "basil", R), momo: mwBud(p, "momo", R), pip: mwBud(p, "pip", R)}; }
const mwRefl = (B, top, mid, bot) => Object.values(B).forEach(b => b.setRefl(top, mid, bot));

/* ---------- our own drop: the glassy rim round the frame (we look out through it); vapour: our edge fizzes into dancing dots; frost: ice
   sparkles on the edge ---------- */
function mwLens(p) { const g = nG(p), D = mwDefs(), R = mwR(91);
  g.v = el("ellipse", {cx: 810, cy: 480, rx: 1240, ry: 790, fill: D.lens}, g);
  g.hi = el("path", {d: "M-120 330 Q-20 10 380 -50", fill: "none", stroke: "#fff", "stroke-width": 30, "stroke-linecap": "round", opacity: .28}, g);
  g.hi2 = el("path", {d: "M1560 960 Q1720 820 1760 600", fill: "none", stroke: "#fff", "stroke-width": 12, "stroke-linecap": "round", opacity: .22}, g);
  g.dots = mwDots(g, 260, {sd: 77, r: 6.5});
  g.frost = nG(g); g.fr = []; for (let i = 0; i < 34; i++) { const a = R() * Math.PI * 2, e = nG(g.frost), s = 10 + R() * 22;
    for (let k = 0; k < 3; k++) el("path", {d: `M${-s} 0 H${s} M${-s * .35} ${-s * .3} L0 0 L${-s * .35} ${s * .3} M${s * .35} ${-s * .3} L0 0 L${s * .35} ${s * .3}`, stroke: "#ffffff", "stroke-width": 3, "stroke-linecap": "round", fill: "none", transform: `rotate(${k * 60})`}, e);
    g.fr.push({e, a, d: R(), p: R() * 9}); }
  g.run = (t, o = {}) => { const vap = clamp(o.vap || 0), k = o.op === undefined ? 1 : o.op;
    op(g.v, k * (1 - .7 * vap)); op(g.hi, .28 * k * (1 - vap)); op(g.hi2, .22 * k * (1 - vap));
    tf(g.hi, `translate(${f1(8 * Math.sin(t * .5))} ${f1(5 * Math.sin(t * .7))})`);
    const dk = o.dots === undefined ? vap : o.dots;
    g.dots.run(t, (q) => { if (dk <= .01) return null; const a = q.a * Math.PI * 2 + t * .05 * (q.c - .5), sp = .93 - q.b * .2 + .06 * dk * q.d, j = mwJig(q, t, 16);
      return [810 + Math.cos(a) * 1000 * sp + j[0], 480 + Math.sin(a) * 600 * sp + j[1], dk * (.7 + .5 * q.c)]; });
    const fk = clamp(o.frost || 0); op(g.frost, fk);
    if (fk > 0) g.fr.forEach(q => { const rr = .9 + .08 * q.d, w = .5 + .5 * Math.sin(t * 2.6 + q.p); tf(q.e, `translate(${f1(810 + Math.cos(q.a) * 980 * rr)} ${f1(480 + Math.sin(q.a) * 560 * rr)}) rotate(${f1(t * 20 + q.p * 30)}) scale(${(fk * (.5 + .7 * w)).toFixed(3)})`); }); };
  return g; }

/* ---------- a floating inset card (a thought, a map) with its own clip; g.c is the inside; g.run(t, x, y, a, b, s) ---------- */
function mwCard(p, w, h, o = {}) { const g = nG(p); g.w = w; g.h = h;
  el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: o.rx || 34, fill: o.fill || "#ffffff", "stroke-width": 7, filter: "url(#sh)"}), g);
  g.c = xClip(g, ["rect", {x: -w / 2 + 4, y: -h / 2 + 4, width: w - 8, height: h - 8, rx: (o.rx || 34) - 3}]);
  if (o.head) { g.hd = chip(g, o.head, o.hcol || "#1b1b3a", {fs: o.hfs || 34}); tf(g.hd, `translate(0 ${-h / 2})`); op(g.hd, 1); }
  g.run = (t, x, y, a, b, s = 1) => { const k = Math.max(0, pop(t, a, .45)) * (1 - ramp(t, b - .25, b)); tf(g, `translate(${f1(x + 5 * Math.sin(t * .9))} ${f1(y + 8 * Math.sin(t * 1.3))}) rotate(${(.8 * Math.sin(t * .7)).toFixed(2)}) scale(${(s * k).toFixed(3)})`); op(g, t > a - .05 && t < b ? 1 : 0); };
  return g; }
/* a thought bubble (cloud outline with a trail of little circles down to (dx, dy)) */
function mwThought(p, w, h, dx, dy) { const g = nG(p); const P = [];
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; P.push([Math.cos(a) * w * .5, Math.sin(a) * h * .5, (i % 2 ? .2 : .26) * Math.min(w, h)]); }
  P.forEach(([x, y, r]) => el("circle", {cx: x, cy: y, r: r + 7, fill: INK}, g)); el("ellipse", {rx: w * .5 + 7, ry: h * .5 + 7, fill: INK}, g);
  P.forEach(([x, y, r]) => el("circle", {cx: x, cy: y, r, fill: "#fffdf5"}, g)); el("ellipse", {rx: w * .5, ry: h * .5, fill: "#fffdf5"}, g);
  g.tr = [0, 1, 2].map(i => { const c = el("circle", xA({cx: dx * (.45 + i * .22), cy: h * .5 + (dy - h * .5) * (.3 + i * .3), r: 26 - i * 7, fill: "#fffdf5", "stroke-width": 6}), g); return c; });
  g.c = nG(g); return g; }


/* ---------- EP25 tools ---------- */
const mD = Math.PI / 180;
const mBg = (p, fill) => el("rect", {x: -900, y: -1600, width: 3500, height: 4000, fill}, p);      // covers the tall Short frame too
/* the first cue whose line is in this video: mW([[id, word, frac], ...]) (the Shorts keep only some lines) */
const mW = L => { for (const q of L) { if (xSeg(q[0])) return xW(q[0], q[1], q[2] === undefined ? .5 : q[2]); } return 1e9; };
const mS0 = L => { for (const id of L) { const s = xSeg(id); if (s) return s.t0; } return 1e9; };
const mS1 = L => { for (const id of L) { const s = xSeg(id); if (s) return s.t1; } return 1e9; };
/* the buddies as bits of sunlight: the pilot's glassy bubble, warmed: a golden halo that breathes, an orange rim, the light inside */
function mxBuds(p, R = 100) { const B = mwBuds(p, R), D = mwDefs();
  Object.values(B).forEach((b, i) => { const h = el("circle", {r: R * 1.62, fill: D.glow, opacity: .5}); b.insertBefore(h, b.firstChild); b.halo = h;
    set(b.rimD, "stroke", "#f48c06"); set(b.rimD, "opacity", .5); set(b.rim, "stroke", "#fffbe6"); b.setRefl("#ff9f1c", "#ffd166", "#fff8e1");
    const r0 = b.run; b.run = (t, x, y, o = {}) => { r0(t, x, y, o); op(b.halo, (o.glow === undefined ? 1 : o.glow) * (.4 + .18 * Math.sin(t * 3.1 + i * 2))); tf(b.halo, `scale(${(1 + .07 * Math.sin(t * 2.3 + i)).toFixed(3)})`); }; });
  return B; }
/* our own bubble: a warm glassy rim round the frame */
function mxLens(p) { const g = nG(p), gr = xGrad([[0, "#ffffff", 0], [.72, "#ffffff", 0], [.9, "#ffe8a3", .2], [1, "#ffb703", .5]], "radialGradient", {cx: .5, cy: .5, r: .5});
  g.v = el("ellipse", {cx: 810, cy: 470, rx: 1240, ry: 790, fill: gr}, g);
  g.hi = el("path", {d: "M-120 330 Q-20 10 380 -50", fill: "none", stroke: "#fffbe6", "stroke-width": 26, "stroke-linecap": "round", opacity: .25}, g);
  g.hi2 = el("path", {d: "M1560 960 Q1720 820 1760 600", fill: "none", stroke: "#fffbe6", "stroke-width": 10, "stroke-linecap": "round", opacity: .2}, g);
  g.run = (t, k = 1) => { op(g, k); tf(g.hi, `translate(${f1(8 * Math.sin(t * .5))} ${f1(5 * Math.sin(t * .7))})`); }; return g; }
/* first-person flight: golden light streaks rushing out from the middle; g.run(t, speed, k, cx, cy) */
function mxStreaks(p, n = 70, sd = 7) { const g = nG(p), R = mwR(sd); g.q = [];
  g.L = ["#fff3b0", "#ffd166", "#ffffff"].map((c, i) => el("path", {stroke: c, "stroke-width": [5, 8, 3][i], "stroke-linecap": "round", fill: "none", opacity: [.85, .55, .9][i]}, g));
  for (let i = 0; i < n; i++) g.q.push({a: R() * Math.PI * 2, r: .2 + R() * .8, z: R(), l: i % 3});
  g.run = (t, sp = .5, k = 1, cx = 810, cy = 470) => { const S = ["", "", ""];
    if (k > .01) g.q.forEach(q => { const z = ((q.z - t * sp) % 1 + 1) % 1, zz = .07 + z * 1.6, a = 1 / zz, b = 1 / (zz + .04 + .1 * sp);
      const x1 = cx + Math.cos(q.a) * q.r * 300 * a, y1 = cy + Math.sin(q.a) * q.r * 220 * a, x2 = cx + Math.cos(q.a) * q.r * 300 * b, y2 = cy + Math.sin(q.a) * q.r * 220 * b;
      if (Math.abs(x2 - cx) > 2000 || Math.abs(y2 - cy) > 1700) return; S[q.l] += `M${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}`; });
    g.L.forEach((e, i) => set(e, "d", S[i])); op(g, k); };
  return g; }
/* clouds rushing past as we dive (k 0..1 through the cloud layer) */
function mxClouds(p, n = 22, sd = 13) { const g = nG(p), R = mwR(sd); g.c = [];
  for (let i = 0; i < n; i++) g.c.push({e: el("ellipse", {rx: 120, ry: 70, fill: "#ffffff"}, g), a: R() * Math.PI * 2, p: R() * .55, s: .7 + R() * .7});
  g.run = (k, cx = 810, cy = 470) => g.c.forEach(c => { const u = clamp((k - c.p) / .45); if (u <= 0 || u >= 1) { op(c.e, 0); return; }
    const r = 60 + 1500 * u * u; tf(c.e, `translate(${f1(cx + Math.cos(c.a) * r * 1.3)} ${f1(cy + Math.sin(c.a) * r * .8)}) scale(${(c.s * (.4 + 5 * u * u)).toFixed(3)})`); op(c.e, .92 * Math.sin(Math.PI * u)); });
  return g; }
/* the Earth seen whole for a dive in or a pull back: g.run(t, lon, lat, zoom) (zoom 1 = R) */
function mxDiveGlobe(p, R = 280) { const g = nG(p); g.halo = el("circle", {r: R * 1.18, fill: "#4cc9f0", opacity: .3, filter: "url(#blur)"}, g); g.gl = g19Globe(g, R, {sunAng: 200, sunZ: .82}); g.R = R;
  g.run = (t, lon, lat, z = 1, x = 810, y = 470) => { g.gl.view(lon, lat); tf(g, `translate(${f1(x)} ${f1(y)}) scale(${z.toFixed(4)})`); }; return g; }
/* a beam of sunlight landing on flat ground: o.elev (deg), o.W (the beam's width), o.x, o.gy (where its middle lands), o.bright, o.L
   (how far back it is drawn). The patch on the ground is W / sin(elev) long (rule 9). g.P(u, s): a point u (0..1) across the patch,
   s back up the beam. g.run(t, k beam, kp patch, ke patch outline) */
function mxBeam(p, o) { const g = nG(p), e = o.elev * mD, d = [Math.cos(e), Math.sin(e)], F = o.W / Math.sin(e), X = o.x, GY = o.gy, L = o.L || 1400;
  g.F = F; g.d = d; g.X = X; g.GY = GY; g.L = L; const P = (u, s) => [X + (u - .5) * F - d[0] * s, GY - d[1] * s]; g.P = P;
  const poly = k => { const a = P(.5 - k / 2, 0), b = P(.5 + k / 2, 0), c = P(.5 + k / 2, L), q = P(.5 - k / 2, L); return `M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}L${f1(c[0])} ${f1(c[1])}L${f1(q[0])} ${f1(q[1])}Z`; };
  g.glow = el("path", {d: poly(1.6), fill: "#fff3b0", opacity: .12}, g); g.band = el("path", {d: poly(1), fill: "#ffe8a3", opacity: .3}, g); g.core = el("path", {d: poly(.42), fill: "#fffbe6", opacity: .2}, g);
  [0, 1].forEach(u => { const a = P(u, 0), b = P(u, L); el("path", {d: `M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}`, stroke: "#fff3b0", "stroke-width": 4, opacity: .75}, g); });
  g.patchG = el("ellipse", {cx: X, cy: GY, rx: F * .64, ry: 36, fill: "#fff3b0", opacity: 0, filter: "url(#blur)"}, g);
  g.patch = el("ellipse", {cx: X, cy: GY, rx: F / 2, ry: 21, fill: o.patchCol || "#ffe066", opacity: 0}, g);
  g.edge = el("ellipse", {cx: X, cy: GY, rx: F / 2 + 4, ry: 24, fill: "none", stroke: "#e85d04", "stroke-width": 6, "stroke-dasharray": "18 12", opacity: 0}, g);
  g.ph = mwDots(g, o.n || 56, {sd: o.sd || 5, r: 6.5, col: "#fffbe6"}); g.land = mwDots(g, 40, {sd: (o.sd || 5) + 9, r: 6, col: "#fff8b0", edge: "#f48c06"});
  g.run = (t, k = 1, kp = 0, ke = 0) => { op(g.band, .3 * k); op(g.glow, .12 * k * (1 + .25 * Math.sin(t * 2))); op(g.core, .2 * k * (1 + .35 * Math.sin(t * 3.3)));
    op(g.patch, kp * o.bright); op(g.patchG, kp * o.bright * .85); op(g.edge, ke); set(g.edge, "stroke-dashoffset", f1(-t * 30));
    g.ph.run(t, q => { if (k < .02) return null; const u = (q.a + t * .4 * (.8 + q.c * .4)) % 1, s = (1 - u) * L, [x, y] = P(.03 + q.b * .94, s); return [x, y, k * Math.min(1, (1 - u) * 12) * (.7 + .4 * q.d)]; });
    g.land.run(t, q => { if (kp < .02) return null; const [x] = P(.05 + q.b * .9, 0); return [x + 3 * Math.sin(t * 2 + q.c * 9), GY + (q.d - .5) * 24, kp * (.55 + .45 * Math.sin(t * 3 + q.a * 20))]; }); };
  return g; }
/* an angle mark where the beam meets the ground: arc + "65°" */
function mxAngle(p, B, text) { const g = nG(p), r = 120, e = Math.atan2(B.d[1], B.d[0]), x0 = B.X - B.F / 2, y0 = B.GY;
  el("path", {d: `M${f1(x0 - r)} ${y0} A${r} ${r} 0 0 1 ${f1(x0 - r * Math.cos(e))} ${f1(y0 - r * Math.sin(e))}`, fill: "none", stroke: "#fff", "stroke-width": 7}, g);
  el("path", {d: `M${f1(x0 - 230)} ${y0} H${x0}`, stroke: "#fff", "stroke-width": 5, "stroke-dasharray": "12 9"}, g);
  g.l = g19Label(g, text, INK, 36); tf(g.l, `translate(${f1(x0 - r - 70)} ${f1(y0 - 55)})`); return g; }
/* the ground at noon in Singapore: a school field, HDB blocks and rain trees behind, a deep blue sky */
function mxSGField(p) { const g = nG(p); mBg(g, xGrad([[0, "#1e6fd9"], [.5, "#4ea8de"], [1, "#bde0fe"]]));
  eBlocks(g, 650, {list: [[-160, 210, 330], [90, 190, 390], [330, 220, 300], [1090, 200, 360], [1330, 220, 320], [1580, 210, 380]]});
  [[-60, .8], [590, .7], [880, .75], [1490, .8]].forEach(([x, k]) => { const t2 = nG(g, {transform: `translate(${x} 660) scale(${k})`}); el("path", xA({d: "M-14 0 L-9 -250 H9 L14 0 Z", fill: "#6f4e37", "stroke-width": 5}), t2);
    [[0, -320, 190, 95], [-130, -270, 110, 70], [130, -275, 120, 72]].forEach(([cx, cy, rx, ry]) => el("ellipse", xA({cx, cy, rx, ry, fill: "#2d6a4f", "stroke-width": 5}), t2)); });
  el("rect", {x: -900, y: 640, width: 3500, height: 2400, fill: "#52b788"}, g);
  for (let i = 0; i < 7; i++) { const y = 640 + 18 * i * i * .55 + 22 * i; el("rect", {x: -900, y, width: 3500, height: 14 + i * 8, fill: "#74c69d", opacity: .55}, g); }
  el("ellipse", {cx: 810, cy: 845, rx: 1100, ry: 210, fill: "none", stroke: "#fff", "stroke-width": 7, opacity: .8}, g);
  el("ellipse", {cx: 810, cy: 845, rx: 1170, ry: 240, fill: "none", stroke: "#fff", "stroke-width": 7, opacity: .8}, g);
  const gp = nG(g, {transform: "translate(1500 700)"}); el("path", {d: "M-90 0 V-120 H90 V0", stroke: "#fff", "stroke-width": 10, fill: "none"}, gp); el("path", {d: "M-90 -120 L-60 -95 V10 M90 -120 L60 -95 V10", stroke: "#e9ecef", "stroke-width": 5, fill: "none"}, gp);
  g.shim = [0, 1, 2, 3, 4, 5].map(i => el("path", {fill: "none", stroke: "#fff8e1", "stroke-width": 5, "stroke-linecap": "round", opacity: 0}, g));
  g.run = (t, kh, X, F) => g.shim.forEach((e, i) => { const x0 = X - F / 2 + F * (i + .5) / 6, u = ((t * .6 + i * .37) % 1); let d = ""; for (let k = 0; k <= 8; k++) { const y = 770 - k * 22 - u * 60; d += (k ? "L" : "M") + f1(x0 + 9 * Math.sin(k * 1.3 + t * 5 + i)) + " " + f1(y); }
    set(e, "d", d); op(e, kh * .7 * Math.sin(Math.PI * u)); });
  return g; }
/* a December noon in a New York park: a pale sky, the skyline and the Empire State Building far off, bare trees (no leaves at all, and
   none falling), a snowy fir that keeps its needles, frosty grass with old snow */
function mxNYPark(p) { const g = nG(p); mBg(g, xGrad([[0, "#7d9bbd"], [.6, "#c9d6e3"], [1, "#eef2f6"]]));
  const sk = e28Skyline(g, .62, [[-150, 160, 360], [40, 130, 480], [230, 150, 420], [420, 120, 560], [560, 170, 380], [1180, 150, 470], [1360, 160, 520], [1540, 150, 400], [1700, 140, 460]], "#9aa8b8"); tf(sk, "translate(0 650)");
  const emp = e28Empire(g, .78); tf(emp, "translate(930 650)");
  el("rect", {x: -900, y: 640, width: 3500, height: 2400, fill: "#a7b49a"}, g);
  [[-200, 760, 260, 30], [300, 700, 200, 22], [1200, 720, 260, 26], [1500, 840, 300, 34], [100, 900, 340, 40], [700, 950, 300, 30]].forEach(([x, y, rx, ry]) => el("ellipse", {cx: x, cy: y, rx, ry, fill: "#f1f5f9", opacity: .95}, g));
  [[40, .9], [380, .7], [1280, .78]].forEach(([x, k]) => { const tr = nG(g, {transform: `translate(${x} 690) scale(${k})`}); el("path", xA({d: "M-12 0 L-7 -300 H7 L12 0 Z", fill: "#6f4e37", "stroke-width": 4}), tr);
    [[-90, -380], [80, -360], [-30, -420], [50, -270], [-80, -280], [120, -300]].forEach(([dx, dy]) => el("path", {d: `M0 -200 Q${dx * .4} ${dy * .7} ${dx} ${dy}`, stroke: "#6f4e37", "stroke-width": 9, fill: "none", "stroke-linecap": "round"}, tr));
    [[-90, -380], [80, -360], [-30, -420], [120, -300]].forEach(([dx, dy]) => el("path", {d: `M${dx} ${dy} q${dx * .15} -30 ${dx * .3} -40`, stroke: "#6f4e37", "stroke-width": 5, fill: "none", "stroke-linecap": "round"}, tr)); });
  const fr = g19Fir(g, 420, {deco: false, snow: true, sd: 7}); tf(fr, "translate(1540 700)"); g.fir = fr;
  g.frost = el("rect", {x: -900, y: -1600, width: 3500, height: 4000, fill: "#e0fbfc", opacity: 0}, g); return g; }
/* a little side-by-side card picture: a beam at height elev landing on the ground (no labels): for comparing two places */
function mxMini(p, elev, bright, sky) { const g = nG(p), e = elev * mD, W = 70, F = W / Math.sin(e), d = [Math.cos(e), Math.sin(e)], L = 330, gy = 90;
  el("rect", {x: -170, y: -160, width: 340, height: 250, fill: sky}, g); el("rect", {x: -170, y: gy, width: 340, height: 70, fill: "#95a88a"}, g);
  const P = (u, s) => [(u - .5) * F - d[0] * s, gy - d[1] * s]; const a = P(0, 0), b = P(1, 0), c = P(1, L), q = P(0, L);
  el("path", {d: `M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}L${f1(c[0])} ${f1(c[1])}L${f1(q[0])} ${f1(q[1])}Z`, fill: "#ffd166", opacity: .55}, g);
  g.patch = el("ellipse", {cx: 0, cy: gy, rx: F / 2, ry: 9, fill: "#ffe066", opacity: bright, stroke: "#e85d04", "stroke-width": 3}, g); g.F = F; g.gy = gy; return g; }
/* kaya on toast: the same spoonful spread on a small slice (thick) and on a big slice (thin) */
function mxToast(p, w, h, kCol) { const g = nG(p); el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: "#c68642", "stroke-width": 5}), g);
  el("rect", {x: -w / 2 + 14, y: -h / 2 + 14, width: w - 28, height: h - 28, rx: 14, fill: "#f6d7a7"}, g);
  g.k = el("rect", {x: -w / 2 + 16, y: -h / 2 + 16, width: 0, height: h - 32, rx: 12, fill: kCol}, g); g.w = w; g.h = h; return g; }

/* ======================================================================================================================
   mxDive (j0, silent): the Sun, huge and boiling; the camera dives into its light, a white flash, then we race out in a tunnel of
   golden streaks; the three buddies pop up in their glowing bubbles (on the three pops); "You: a tiny bit of sunlight". */
S.mxDive = (() => { const s = scene("mxDive", "#ff9f1c", "#ffd166"), st = xWhole(s);
  s.A = nG(st); bSpace(s.A, 5, "#3c096c", "#10002b"); s.sunG = nG(s.A); s.sun = g19Sun(s.sunG, 230); s.rays = mwRays(s.A, 810, 470, 9, 17);
  s.B = nG(st); mBg(s.B, xGrad([[0, "#fff3b0"], [.55, "#ffb703"], [1, "#e85d04"]], "radialGradient", {cx: .5, cy: .5, r: .75})); s.str = mxStreaks(s.B, 90, 3);
  s.bl = nG(st); s.Bd = mxBuds(s.bl, 105); s.lens = mxLens(nG(st)); s.fl = el("rect", {x: -900, y: -1600, width: 3500, height: 4000, fill: "#fffbe6", opacity: 0}, st); s.tag = xYouTag(st, "You: a tiny bit of sunlight ☀️");
  s.run = t => { const t0 = SC.mxDive.t0, D = SC.mxDive.t1 - t0, u = (t - t0) / D, tB = t0 + D * .5;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    const z = Math.exp(2.4 * Math.pow(ease(clamp(u / .5)), 1.6)); tf(s.sunG, `translate(810 470) scale(${z.toFixed(3)}) rotate(${f1(8 * u)})`); s.rays.run(t, .6 * (1 - ramp(t, t0, tB))); tf(s.rays, `translate(0 ${f1(-60 * u)})`);
    op(s.fl, .95 * on(t, tB - .3, tB + .35, .2));
    const C = mwCam(t, {amp: 1.2}); s.str.run(t, .9, 1, 810 + C.x, 470 + C.y);
    [["basil", 330, 640, 1.7], ["momo", 820, 760, 2.0], ["pip", 1300, 620, 2.3]].forEach(([w, x, y, a], i) => { const k = Math.max(0, pop(t, t0 + a - .05, .5));
      s.Bd[w].run(t, x + 14 * Math.sin(t * 1.4 + i), y + 18 * Math.sin(t * 1.9 + i * 2), {k, op: t > t0 + a - .1 ? 1 : 0, spin: 8 * Math.sin(t * 2 + i)}); });
    s.lens.run(t, ramp(t, tB, tB + .4)); popAt(s.tag, 330, 150, t, t0 + 2.5); };
  return s; })();

/* ======================================================================================================================
   mxSpace (j1a-j1e): racing through space away from the Sun (its glow and god-rays behind us at the left), stars at three depths, golden
   streaks rushing past. "Look ahead": a tiny blue dot ahead (a pulsing ring) -> Pip: "The Earth!": it grows into the real globe ->
   "Find Singapore and New York": the globe turns east from Singapore (pin) round to New York (pin) -> Momo: the pull back: the Sun at the
   left, the little Earth at the right, "about 150 million km" along the dashed line, "the whole Earth: about 12,700 km across": both
   cities about the same distance -> Basil's thought: his idea card "further from the Sun?" with a question mark that dims. */
S.mxSpace = (() => { const s = scene("mxSpace", "#03045e", "#000814"), st = xWhole(s);
  s.far = nG(st); bSpace(s.far, 8); s.sunL = nG(s.far); s.sunG = g19Sun(s.sunL, 300); s.rays = mwRays(s.far, -120, 470, 9, 23);
  s.mid = nG(st); s.dust = mwDots(s.mid, 160, {sd: 31, r: 3.2, col: "#e9ecef"}); s.E = nG(s.mid); s.dot = el("circle", {r: 16, fill: "#4cc9f0", stroke: "#caf0f8", "stroke-width": 3}, s.E);
  s.ring = el("circle", {r: 40, fill: "none", stroke: "#caf0f8", "stroke-width": 5}, s.E); s.G = mxDiveGlobe(s.E, 260);
  s.pS = s.G.gl.pin(103.8, 1.35, "#e63946", "Singapore", {fs: 40}); s.pN = s.G.gl.pin(-74, 40.7, "#4361ee", "New York", {fs: 40});
  s.bar = nG(s.mid); s.barL = el("path", {d: "M150 470 H1330", stroke: "#fff", "stroke-width": 7, "stroke-dasharray": "22 16"}, s.bar); s.barT = g19Label(s.bar, "about 150 million km", "#3a0ca3", 42);
  s.wide = g19Label(s.bar, "the whole Earth: about 12,700 km across", "#2d6a4f", 34); s.same = g19Label(s.bar, "Singapore and New York: about the same distance", "#e63946", 36);
  s.bl = nG(st); s.B = mxBuds(s.bl, 100); mwRefl(s.B, "#1d2d6b", "#ffb703", "#fff3b0");
  s.near = nG(st); s.str = mxStreaks(s.near, 60, 9); s.bk = mwBokeh(s.near, 12, 7, {r0: 18, r1: 50}); s.lens = mxLens(nG(st));
  s.ui = nG(st); s.tag = xYouTag(s.ui, "You: a tiny bit of sunlight ☀️"); s.lE = g19Label(s.ui, "Earth", "#0077b6", 46);
  s.th = mwThought(s.ui, 460, 250, -160, 300); const L = s.th.c; emo(L, -150, 10, 70, "☀️"); el("path", {d: "M-100 10 H100", stroke: INK, "stroke-width": 5, "stroke-dasharray": "14 10"}, L);
  emo(L, 150, 10, 56, "🌍"); xT(L, 0, -55, "further away?", 40, INK, {class: ""}); s.thQ = xT(L, 0, 95, "?", 70, "#e63946", {class: ""});
  s.run = t => { const t0 = SC.mxSpace.t0, tLook = mW([["j1a", "ahead", .6]]), tE = mS0(["j1b"]), tEw = mW([["j1b", "earth", .1]]), tF = mS0(["j1c"]), tSg = mW([["j1c", "singapore", .45]]), tNy = mW([["j1c", "york", .8]]),
      tM = mS0(["j1d"]), tSame = mW([["j1d", "same", .3]]), tDist = mW([["j1d", "distance", .8]]), tB = mS0(["j1e"]), tCant = mW([["j1e", "can't", .5]]);
    const C = mwCam(t, {amp: .9}); mwLay(s.far, C, .35); mwLay(s.mid, C, .7); mwLay(s.bl, C, 1); mwLay(s.near, C, 1.7);
    // the Sun behind us: big at the start, shrinking away; back in view on the pull back
    const kBack = ramp(t, tM - .2, tM + 1.2); tf(s.sunL, `translate(${f1(lerp(-260 - 40 * (t - t0), 20, kBack))} 470) scale(${f1(lerp(1 - .025 * (t - t0), .42, kBack))})`); s.rays.run(t, .5 * (1 - .6 * ramp(t, t0, tE)));
    s.dust.run(t, q => { const z = ((q.a - t * .08 * (1 - kBack)) % 1 + 1) % 1, f = 1 / (.15 + z * 1.4); return [810 + (q.b - .5) * 1400 * f * .5, 470 + (q.c - .5) * 900 * f * .5, Math.min(1.6, f * .4)]; });
    // ahead: the dot -> the globe -> the turn -> the pull back
    const kG = ease(ramp(t, tE - .1, tEw + 1)), kF = ease(ramp(t, tF - .2, tF + .8)), lon = 103.8 + 182 * ease(ramp(t, tSg + .3, tNy + .1)) + 4 * (t - t0);
    const x = lerp(lerp(1080, 1040, kG), 810, kF), y = lerp(lerp(400, 420, kG), 450, kF); let z = lerp(lerp(.06, .5, kG), 1, kF); z = lerp(z, .2, kBack);
    const X = lerp(x, 1340, kBack), Y = lerp(y, 470, kBack);
    xVis(s.dot, t < tE + .2 && t >= tLook - .3); tf(s.dot, `translate(${X} ${Y})`); op(s.dot, ramp(t, tLook - .3, tLook) * (1 - ramp(t, tE, tE + .3)));
    tf(s.ring, `translate(${X} ${Y}) scale(${f1(1 + .8 * ((t * 1.2) % 1))})`); op(s.ring, ramp(t, tLook - .3, tLook) * (1 - ((t * 1.2) % 1)) * (1 - ramp(t, tE, tE + .3)));
    s.G.run(t, lon, lerp(8, 25, kF * (1 - kBack)), z, X, Y); op(s.G, ramp(t, tE - .1, tE + .3));
    s.G.gl.pinRun(s.pS, t, tSg, {lab: 1 - kBack}); s.G.gl.pinRun(s.pN, t, tNy, {lab: 1 - kBack});
    popAt(s.lE, X, Y - 260 * z - 50, t, tEw + .2); op(s.lE, ramp(t, tEw + .1, tEw + .3) * (1 - ramp(t, tF, tF + .3)) + ramp(t, tM + .9, tM + 1.2) * 0);
    op(s.bar, ramp(t, tM + .6, tM + 1.1)); set(s.barL, "stroke-dashoffset", f1(-t * 40)); popAt(s.barT, 740, 522, t, tM + .9); popAt(s.wide, 1200, 372, t, tSame); popAt(s.same, 830, 588, t, tDist - .2);
    // the buddies race along beside us
    const pos = {basil: [260, 690], momo: [620, 800], pip: [1330, 740]};
    Object.entries(s.B).forEach(([w, b], i) => { const [bx, by] = pos[w]; b.run(t, bx + 16 * Math.sin(t * .9 + i), by + 22 * Math.sin(t * 1.4 + i * 2) - (w === "pip" ? 40 * kBack : 0), {spin: 7 * Math.sin(t * 1.7 + i)}); });
    s.str.run(t, .55 * (1 - .7 * kBack), 1 - .6 * kBack); s.bk.run(t, 200, .25, .5); s.lens.run(t);
    popAt(s.tag, 330, 150, t, t0 + .1); op(s.tag, on(t, t0 + .1, tLook + .2, .3));
    const kt = Math.max(0, pop(t, tB - .15)) * (1 - ramp(t, SC.mxSpace.t1 + .1, SC.mxSpace.t1 + .4)); tf(s.th, `translate(${f1(560 + 6 * Math.sin(t))} ${f1(190 + 8 * Math.sin(t * 1.4))}) scale(${kt.toFixed(3)})`); op(s.th, t > tB - .2 ? 1 : 0);
    op(s.thQ, 1 - .7 * ramp(t, tCant, tCant + .4)); };
  return s; })();

/* ======================================================================================================================
   mxSG (j2 silent, j3a-j3d): the dive: the globe rushes up at Singapore, clouds burst past, a bright flash -> noon over a Singapore school
   field: the Sun high (65 degrees), our beam comes down steeply, the buddies ride down it ("almost straight!") -> "Look at the patch":
   the patch where we land glows, its outline draws -> Pip: small and bright: the landed light packed tight, "small" under it -> Basil:
   hot: heat shimmer, the thermometer at about 31 degrees C. */
/* FIX 17 Dec (checker): in Short 1 the journey scenes sat small in the middle of the frame (labels too small to read on a phone): framed
   closer, the thermometers and Pip moved inside the narrower frame, the labels scaled up (xBigS, tour25.js) */
Object.assign(xFIT, {mxSG: [810, 430, .8], mxNY: [810, 430, .8], mxTilt: [700, 470, .74]});
S.mxSG = (() => { const s = scene("mxSG", "#4ea8de", "#bde0fe"), st = xWhole(s);
  s.A = nG(st); bSpace(s.A, 12, "#023e8a", "#03045e"); s.G = mxDiveGlobe(s.A, 280); s.cl = mxClouds(s.A, 24, 5);
  s.Bg = nG(st); s.far = nG(s.Bg); s.field = mxSGField(s.far); s.sunG = nG(s.far); s.sun = g19Sun(s.sunG, 95);
  s.mid = nG(s.Bg); s.beam = mxBeam(s.mid, {elev: 65.3, W: 250, x: 810, gy: 790, bright: 1, L: 1150, sd: 5}); s.ang = mxAngle(s.mid, s.beam, "65°");
  s.span = bSpan(s.mid, "#e85d04"); s.th = g19Thermo(s.mid, 300, {min: -10, max: 40, readout: true}); s.lab = g19Label(s.mid, "all our light on one small spot", "#e85d04", 38);
  s.bl = nG(s.Bg); s.B = mxBuds(s.bl, 92); mwRefl(s.B, "#52b788", "#4ea8de", "#bde0fe"); s.near = nG(s.Bg); s.bk = mwBokeh(s.near, 10, 21, {r0: 16, r1: 46}); s.lens = mxLens(nG(st));
  s.fl = el("rect", {x: -900, y: -1600, width: 3500, height: 4000, fill: "#ffffff", opacity: 0}, st);
  s.ui = nG(st); s.card = chip(s.ui, "📍 SINGAPORE · 25 DECEMBER, NOON", "#e63946", {fs: 44}); s.tag = xYouTag(s.ui, "You: a tiny bit of sunlight ☀️");
  s.run = t => { const t0 = SC.mxSG.t0, tG = t0 + 2.15, tA = mS0(["j3a"]), tA1 = mS1(["j3a"]), tP = mW([["j3b", "patch", .4], ["j3c", "small", .1]]), tSm = mW([["j3c", "small", .15]]),
      tSq = mW([["j3c", "squeezed", .7]]), tH = mW([["j3d", "hot", .3]]);
    xVis(s.A, t < tG); xVis(s.Bg, t >= tG - .05);
    const kd = ease(ramp(t, t0, tG)); s.G.run(t, 103.8, 1.35, Math.exp(3.2 * kd * kd), 810, 470); s.cl.run(ramp(t, t0 + .9, tG + .1)); op(s.fl, .9 * on(t, tG - .35, tG + .3, .2));
    const C = mwCam(t, {amp: .8}); mwLay(s.far, C, .35); mwLay(s.mid, C, .7); mwLay(s.bl, C, 1); mwLay(s.near, C, 1.7);
    const sp = s.beam.P(.5, 1050); tf(s.sunG, `translate(${f1(sp[0])} ${f1(sp[1])})`);
    const kp = ramp(t, tP - .1, tP + .5), kh = ramp(t, tH - .2, tH + .8); s.beam.run(t, 1, kp, ramp(t, tP + .1, tP + .5) * (1 - ramp(t, tSq + 1.5, tSq + 2))); s.field.run(t, kh, s.beam.X, s.beam.F);
    op(s.ang, ramp(t, tA + .6, tA + 1)); tf(s.span, `translate(${s.beam.X} ${s.beam.GY + 75})`); s.span.set(s.beam.F, "small"); op(s.span, ramp(t, tSm - .1, tSm + .2));
    tf(s.th, `translate(${SHORT ? 1290 : 1420} 820) scale(${Math.max(0, pop(t, tH - .1)).toFixed(3)})`); s.th.at(lerp(24, 31, ramp(t, tH, tH + 1.2))); popAt(s.lab, 810, 655, t, tSq);
    // the buddies ride down the beam (almost straight), then float just above our patch
    const kr = ease(ramp(t, tA - .2, tA1 + .4)); [["basil", .14, 0], ["momo", .5, .25], ["pip", .86, .5]].forEach(([w, u, dl], i) => { const sd = lerp(1050, 300 + 60 * i, clamp(kr * 1.15 - dl * .2));
      const q = s.beam.P(u, sd); s.B[w].run(t, q[0] + 10 * Math.sin(t * 1.3 + i), q[1] + 12 * Math.sin(t * 1.8 + i), {spin: 6 * Math.sin(t * 2 + i), squash: .04 * Math.sin(t * 4 + i)}); });
    s.bk.run(t, 245, .3, .6); s.lens.run(t, ramp(t, tG, tG + .4));
    popAt(s.card, 810, 75, t, tG + .25); op(s.card, on(t, tG + .25, tP - .2, .3)); popAt(s.tag, 330, 150, t, tG + .1); op(s.tag, on(t, tG + .1, tA + .4, .3)); };
  return s; })();

/* ======================================================================================================================
   mxNY (j4 silent, j5a-j5d): up and away: the globe turns east from Singapore round to New York (pins), we dive through the clouds ->
   noon in a New York park in December: the Sun low (26 degrees), bare trees, a snowy fir; our beam comes in sideways, the buddies slide
   down it -> Basil: "stretched out": the long, dim patch, "long" under it -> Heart: the same light: a card: Singapore's short bright patch
   beside New York's long dim one, "same light" on both; the thermometer: about 3 degrees C, frost -> Momo: kaya on toast (a thought: the
   same spoonful on a small slice, thick, and on a big slice, thin) -> Pip: "about twice as much ground": 1x and about 2x, "colder". */
S.mxNY = (() => { const s = scene("mxNY", "#8ea8c3", "#dce3ea"), st = xWhole(s);
  s.A = nG(st); bSpace(s.A, 14, "#023e8a", "#03045e"); s.G = mxDiveGlobe(s.A, 280); s.pS = s.G.gl.pin(103.8, 1.35, "#e63946", "Singapore", {fs: 40}); s.pN = s.G.gl.pin(-74, 40.7, "#4361ee", "New York", {fs: 40}); s.cl = mxClouds(s.A, 24, 9);
  s.Bg = nG(st); s.far = nG(s.Bg); s.park = mxNYPark(s.far); s.sunG = nG(s.far); s.sun = g19Sun(s.sunG, 80);
  s.mid = nG(s.Bg); s.beam = mxBeam(s.mid, {elev: 25.9, W: 250, x: 880, gy: 800, bright: .45, L: 1250, sd: 8}); s.ang = mxAngle(s.mid, s.beam, "26°"); s.span = bSpan(s.mid, "#4361ee");
  s.th = g19Thermo(s.mid, 300, {min: -10, max: 40, readout: true});
  s.bl = nG(s.Bg); s.B = mxBuds(s.bl, 90); mwRefl(s.B, "#a7b49a", "#c9d6e3", "#eef2f6"); s.near = nG(s.Bg); s.bk = mwBokeh(s.near, 10, 25, {r0: 16, r1: 46}); s.lens = mxLens(nG(st));
  s.fl = el("rect", {x: -900, y: -1600, width: 3500, height: 4000, fill: "#ffffff", opacity: 0}, st);
  s.ui = nG(st); s.card = chip(s.ui, "📍 NEW YORK · 25 DECEMBER, NOON", "#4361ee", {fs: 44});
  s.cmp = mwCard(s.ui, 820, 340, {fill: "#fffaf0", head: "THE SAME LIGHT?", hcol: "#e85d04"}); s.mS = mxMini(s.cmp.c, 65.3, 1, "#7cc0ef"); tf(s.mS, "translate(-205 30)"); s.mN = mxMini(s.cmp.c, 25.9, .45, "#c9d6e3"); tf(s.mN, "translate(205 30)");
  xT(s.cmp.c, -205, -95, "Singapore", 34, INK, {class: ""}); xT(s.cmp.c, 205, -95, "New York", 34, INK, {class: ""});
  s.sS = bSpan(s.cmp.c, "#e85d04"); s.sN = bSpan(s.cmp.c, "#4361ee");
  s.th2 = mwThought(s.ui, 620, 300, 160, 330); const K = s.th2.c; s.tS = mxToast(K, 150, 150, "#b5762a"); tf(s.tS, "translate(-150 -10)"); s.tB = mxToast(K, 250, 200, "#e0b16a"); tf(s.tB, "translate(130 0)");
  xT(K, -150, 110, "thick", 32, INK, {class: ""}); xT(K, 130, 135, "thin", 32, INK, {class: ""}); s.knife = nG(K); el("path", xA({d: "M0 0 L90 -14 L96 -2 L0 10 Z", fill: "#ced4da", "stroke-width": 4}), s.knife); el("rect", xA({x: -70, y: -6, width: 72, height: 18, rx: 8, fill: "#6f4e37", "stroke-width": 4}), s.knife);
  s.cold = xWord(s.ui, "COLDER", "#4cc9f0", 110);
  s.run = t => { const t0 = SC.mxNY.t0, tG = t0 + 2.1, tA = mS0(["j5a"]), tA1 = mS1(["j5a"]), tSt = mW([["j5a", "stretched", .6]]), tSame = mW([["j5b", "same", .3]]), tCold = mW([["j5b", "cold", .8]]),
      tK = mW([["j5c", "kaya", .4]]), tK1 = mS1(["j5c"]), tTw = mW([["j5d", "twice", .45]]), tLess = mW([["j5d", "less", .5]]), tCo = mW([["j5d", "colder", .7]]), tE = SC.mxNY.t1;
    xVis(s.A, t < tG); xVis(s.Bg, t >= tG - .05);
    const kz = ease(ramp(t, t0, t0 + .5)), ks = ease(ramp(t, t0 + .35, t0 + 1.35)), kd = ease(ramp(t, t0 + 1.3, tG));
    const lon = lerp(103.8, 286, ks), lat = lerp(1.35, 40.7, ks); s.G.run(t, lon, lat, lerp(lerp(3.2, 1, kz), 1, 0) * Math.exp(3 * kd * kd), 810, 470); s.G.gl.pinRun(s.pS, t, t0 + .2); s.G.gl.pinRun(s.pN, t, t0 + 1.0);
    s.cl.run(ramp(t, t0 + 1.4, tG + .1)); op(s.fl, .9 * on(t, tG - .3, tG + .3, .2));
    const C = mwCam(t, {amp: .8}); mwLay(s.far, C, .35); mwLay(s.mid, C, .7); mwLay(s.bl, C, 1); mwLay(s.near, C, 1.7);
    const sp = s.beam.P(.5, 900); tf(s.sunG, `translate(${f1(sp[0])} ${f1(sp[1])})`);
    const kp = ramp(t, tA + .8, tA + 1.4); s.beam.run(t, 1, kp, ramp(t, tSt - .1, tSt + .3) * (1 - ramp(t, tE - .6, tE))); op(s.ang, ramp(t, tA + .4, tA + .8));
    tf(s.span, `translate(${s.beam.X} ${s.beam.GY + 75})`); s.span.set(s.beam.F, "long"); op(s.span, ramp(t, tSt - .1, tSt + .2) * (1 - ramp(t, tSame - .3, tSame)));
    tf(s.th, `translate(${SHORT ? 1290 : 1440} 830) scale(${Math.max(0, pop(t, tCold - .2)).toFixed(3)})`); s.th.at(3);   /* FIX 17 Dec (checker): 3 °C at noon, no sweep through 4 °C */ op(s.park.frost, .3 * ramp(t, tCold, tCold + .8));
    const kr = ease(ramp(t, tA - .2, tA1 + .2)); [["basil", .12, 0], ["momo", .5, .25], ["pip", .88, .5]].forEach(([w, u, dl], i) => { const sd = lerp(1000, 290 + 50 * i, clamp(kr * 1.15 - dl * .2));
      const q = s.beam.P(u, sd); s.B[w].run(t, q[0] + 10 * Math.sin(t * 1.3 + i), q[1] + 12 * Math.sin(t * 1.8 + i), {spin: -10 + 6 * Math.sin(t * 2 + i)}); });
    s.bk.run(t, 205, .3, .5); s.lens.run(t, ramp(t, tG, tG + .4)); popAt(s.card, 810, 75, t, tG + .25); op(s.card, on(t, tG + .25, tSame - .3, .3));
    // the comparison card (Heart), then the kaya thought (Momo), then the card again with 1x / about 2x (Pip)
    { const h = s.cmp.hd && s.cmp.hd.querySelector("text"); if (h) h.textContent = t < tTw - .2 ? "THE SAME LIGHT?" : "THE SAME LIGHT"; }   /* FIX 17 Dec: Heart's question, then Pip's answer */
    const cardOn = on(t, tSame - .2, tK - .1, .25) + on(t, tK1, tE + 1, .25); op(s.cmp, cardOn > 0 ? 1 : 0); tf(s.cmp, `translate(${f1(810 + 5 * Math.sin(t * .9))} ${f1(215 + 8 * Math.sin(t * 1.3))}) scale(${(Math.max(0, pop(t, tSame - .2, .45)) * (t < tK1 ? 1 : 1)).toFixed(3)})`);
    op(s.mS.patch, .55 + .45 * Math.sin(t * 3)); s.sS.set(s.mS.F, "1×"); tf(s.sS, `translate(-205 ${30 + s.mS.gy + 40})`); s.sN.set(s.mN.F, "about 2×"); tf(s.sN, `translate(205 ${30 + s.mN.gy + 40})`); op(s.sS, ramp(t, tTw - .4, tTw)); op(s.sN, ramp(t, tTw - .1, tTw + .2));
    const kt = Math.max(0, pop(t, tK - .25)) * (1 - ramp(t, tK1 - .1, tK1 + .2)); tf(s.th2, `translate(${f1(810 + 6 * Math.sin(t))} ${f1(250 + 8 * Math.sin(t * 1.4))}) scale(${kt.toFixed(3)})`); op(s.th2, t > tK - .3 && t < tK1 + .25 ? 1 : 0);
    const kS = ramp(t, tK + .3, tK + 1.3), kB = ramp(t, tK + 1.6, tK + 3.2); set(s.tS.k, "width", f1((s.tS.w - 32) * kS)); set(s.tB.k, "width", f1((s.tB.w - 32) * kB));
    const kn = kB > 0 ? [lerp(10, 230, kB), -40 + 10 * Math.sin(t * 9)] : [lerp(-210, -90, kS), -50 + 10 * Math.sin(t * 9)]; tf(s.knife, `translate(${f1(kn[0])} ${f1(kn[1])}) rotate(-12)`);
    xWordRun(s.cold, 810, 470, t, tCo, 1.8, -6); };
  return s; })();

/* ======================================================================================================================
   mxTilt (j6 silent, j7a-j7e): we fly up and back: the Sun at the left, the whole Earth at the right, seen side-on, sunlight arriving
   level from the left (noon is the Earth's left edge, night its right half). It spins slowly. Pip: "It's leaning!": a straight-up line,
   the axis drawn at 23.4 degrees, the angle -> Basil: the top half (New York's half) shaded, an arrow: "leans away from the Sun"; New York
   turns to the left edge -> Momo: New York's beam meets the ground at a low slant (its patch long, red); then the Earth turns Sydney to the
   left edge: its beam meets the ground almost straight (patch short): "Sydney: summer" -> Heart: "the Earth's tilt". */
S.mxTilt = (() => { const s = scene("mxTilt", "#03045e", "#000814"), st = xWhole(s), R = 300, EC = [1010, 470], TL0 = 23.4;
  s.far = nG(st); bSpace(s.far, 17); s.sunG = nG(s.far); s.sun = g19Sun(s.sunG, 330);
  s.mid = nG(st); s.rays = nG(s.mid); s.ry = []; for (let i = 0; i < 9; i++) { const y = -380 + i * 95; s.ry.push({e: el("path", {stroke: "#ffe8a3", "stroke-width": 5, "stroke-linecap": "round", opacity: .5}, s.rays), y, p: i * .37}); }
  s.bands = [["#e63946", 40.7], ["#f77f00", -33.87]].map(([c, la]) => { const g = nG(s.mid); g.b = el("path", {fill: "#ffd166", opacity: .55, stroke: "#fff3b0", "stroke-width": 3}, g); g.f = el("path", {fill: "none", stroke: c, "stroke-width": 16, "stroke-linecap": "round"}, g); g.la = la; return g; });
  s.E = nG(s.mid); s.rot = nG(s.E, {transform: `rotate(${TL0})`}); s.gl = g19Globe(s.rot, R, {sunAng: 180 - TL0, sunZ: 0});
  s.cap = el("path", {d: `M${-R} 0 A${R} ${R} 0 0 1 ${R} 0 Z`, fill: "#4361ee", opacity: 0}, xClip(s.rot, ["circle", {r: R}]));
  s.eq = el("path", {fill: "none", stroke: "#ffd60a", "stroke-width": 5, "stroke-dasharray": "14 10", opacity: .9}, s.rot);
  s.ax = el("path", {d: `M0 ${-R * 1.36} V${R * 1.36}`, stroke: "#ffffff", "stroke-width": 9, "stroke-dasharray": "24 14", "stroke-linecap": "round"}, s.rot);
  s.np = nG(s.rot, {transform: `translate(0 ${-R * 1.36})`}); el("circle", xA({r: 30, fill: "#ffd60a", "stroke-width": 5}), s.np); xT(s.np, 0, 13, "N", 36, INK, {class: ""});
  s.up = el("path", {d: `M0 ${-R * 1.05} V${-R * 1.5}`, stroke: "#caf0f8", "stroke-width": 6, "stroke-dasharray": "10 10", opacity: 0}, s.E);
  s.arc = el("path", {d: `M0 ${-R * 1.25} A${R * 1.25} ${R * 1.25} 0 0 1 ${f1(R * 1.25 * Math.sin(TL0 * mD))} ${f1(-R * 1.25 * Math.cos(TL0 * mD))}`, fill: "none", stroke: "#ffd60a", "stroke-width": 7}, s.E);
  s.deg = g19Label(s.E, "23.4°", INK, 38); s.away = nG(s.E); g19Arrow(s.away, -60, -R - 60, 170, -R - 10, {col: "#4cc9f0", w: 14, bend: -.25}); s.awayL = g19Label(s.E, "leans away from the Sun", "#4361ee", 34);
  s.mid.appendChild(s.bands[1]);   /* FIX 17 Dec (round 2): Sydney's beam is drawn over the globe, so it lands on Sydney on the sunny face */
  s.mk = [["New York", "#e63946", -74, 40.7], ["Sydney", "#f77f00", 151.2, -33.87]].map(([n, c, lo, la]) => { const g = nG(s.mid); el("circle", xA({r: 14, fill: c, "stroke-width": 4}), g); g.l = g19Label(g, n, c, 36); tf(g.l, "translate(-120 -40)"); g.lo = lo; g.la = la; return g; });
  s.sum = g19Label(s.mid, "Sydney: summer ☀️", "#f77f00", 38);
  s.bl = nG(st); s.B = mxBuds(s.bl, 88); mwRefl(s.B, "#1d2d6b", "#4ea8de", "#fff3b0"); s.near = nG(st); s.bk = mwBokeh(s.near, 10, 33, {r0: 14, r1: 40}); s.lens = mxLens(nG(st));
  s.pb = nG(st); s.park = mxNYPark(s.pb);
  s.ui = nG(st); s.lean = xWord(s.ui, "LEANING!", "#ffd60a", 90); s.tiltW = chip(s.ui, "🌍 THE EARTH'S TILT", "#3a86ff", {fs: 50});
  /* where a latitude on the Earth's left edge (noon) sits on screen: the tilted globe's outline point */
  const limb = la => { const x = -R * Math.cos(la * mD), y = -R * Math.sin(la * mD), c = Math.cos(TL0 * mD), sn = Math.sin(TL0 * mD); return [EC[0] + x * c - y * sn, EC[1] + x * sn + y * c]; };
  s.run = t => { const t0 = SC.mxTilt.t0, tS = t0 + 1.6, tLk = mW([["j7a", "whole", .6]]), tLe = mW([["j7b", "leaning", .3]]), tTop = mW([["j7c", "top", .3]]), tAw = mW([["j7c", "away", .5]]),
      tSl = mW([["j7d", "slant", .3]]), tBut = mW([["j7d", "but", .45]]), tSy = mW([["j7d", "sydney", .5]]), tSu = mW([["j7d", "summer", .9]]), tTi = mW([["j7e", "tilt", .9]]);
    // the pull back: the park sinks away, the Earth and the Sun come into view
    const kO = ease(ramp(t, t0, tS)); op(s.pb, 1 - ramp(t, t0 + .3, t0 + 1.0)); tf(s.pb, `translate(810 470) scale(${f1(lerp(1, .2, kO))}) translate(-810 -470)`);
    const C = mwCam(t, {amp: .7}); mwLay(s.far, C, .35); mwLay(s.mid, C, .7); mwLay(s.bl, C, 1); mwLay(s.near, C, 1.7);
    tf(s.sunG, `translate(${f1(lerp(-700, -200, kO))} 470)`);
    // spin: east (the view's centre longitude goes down); New York reaches the noon edge on "top", Sydney after "But"
    /* FIX 17 Dec (checker): the Earth holds still through j7c and "the light reaches New York at a low slant", New York on the noon edge
       under its beam. FIX 17 Dec (round 2, checker): then, on "But Sydney, down south", it spins on eastwards until Sydney (151.2 E) is on
       the noon edge (New York turns into the night half), so Sydney's beam and label land on Australia, never on South America */
    const tD1 = mS1(["j7d"]), tT0 = tBut - .2, tT1 = Math.max(tT0 + 1.2, mW([["j7d", "south", .9]])), LS = 151.2 + 90 - (window.SYO ?? 60) - 360,
      L0 = t < tTop ? 6 + 22 * (tTop - t) : t < tT0 ? 6 : t < tT1 ? lerp(6, LS, ease(ramp(t, tT0, tT1))) : LS - 2 * Math.max(0, t - tD1 - .3);
    s.gl.view(L0, 0); tf(s.E, `translate(${EC[0]} ${EC[1]}) scale(${f1(lerp(.3, 1, kO))})`); op(s.E, ramp(t, t0 + .2, t0 + .8));
    let d = "", pen = 0; for (let lo = -180; lo <= 180; lo += 4) { const q = s.gl.P(lo, 0); if (q[2]) { d += (pen ? "L" : "M") + f1(q[0]) + " " + f1(q[1]); pen = 1; } else pen = 0; } set(s.eq, "d", d);
    // the level rays from the Sun
    const kR = ramp(t, tS - .3, tLk); s.ry.forEach(r => { const y = EC[1] + r.y, dy = y - EC[1], xe = Math.abs(dy) < R ? EC[0] - Math.sqrt(R * R - dy * dy) : EC[0] + 40; set(r.e, "d", `M140 ${f1(y)} H${f1(xe - 8)}`); op(r.e, kR * (.35 + .25 * Math.sin(t * 2 + r.p * 5))); });
    // the beams at New York (from "slant") and Sydney (from "Sydney"): their patches on the curved ground
    const scr = (lo, la) => { const q = s.gl.P(lo, la), c = Math.cos(TL0 * mD), sn = Math.sin(TL0 * mD); return [EC[0] + q[0] * c - q[1] * sn, EC[1] + q[0] * sn + q[1] * c, q[2], q[3]]; }, [xS, yS] = scr(151.2, -33.87);
    s.bands.forEach((g, i) => { const [, ly] = limb(g.la), w = 46, y1 = ly - w / 2, y2 = ly + w / 2, X = y => EC[0] - Math.sqrt(Math.max(0, R * R - (y - EC[1]) ** 2));
      if (i) { const v1 = yS - w / 2, v2 = yS + w / 2; set(g.b, "d", `M140 ${f1(v1)} H${f1(xS - 4)} A${f1(w * .2)} ${f1(w / 2)} 0 0 1 ${f1(xS - 4)} ${f1(v2)} H140 Z`); set(g.f, "d", `M${f1(xS - 6)} ${f1(v1 + 4)} A${f1(w * .2)} ${f1(w / 2 - 4)} 0 0 1 ${f1(xS - 6)} ${f1(v2 - 4)}`); }   /* the light lands almost straight on Sydney: a short patch */
      else { set(g.b, "d", `M140 ${f1(y1)} H${f1(X(y1))} A${R} ${R} 0 0 0 ${f1(X(y2))} ${f1(y2)} H140 Z`); set(g.f, "d", `M${f1(X(y1))} ${f1(y1)} A${R} ${R} 0 0 0 ${f1(X(y2))} ${f1(y2)}`); }
      const a = i ? tT1 - .25 : mW([["j7d", "light", .2]]); op(g, ramp(t, a - .2, a + .3) * (i ? 1 : 1 - ramp(t, tT0, tT0 + .4))); });   /* New York's beam: from "the light reaches New York" until the Earth turns. Sydney's: once Australia is on the noon edge (its beam lands on its south-west coast, Sydney itself is on the sunny face) */
    s.mk.forEach((g, i) => { const q = s.gl.P(g.lo, g.la), c = Math.cos(TL0 * mD), sn = Math.sin(TL0 * mD), x = EC[0] + q[0] * c - q[1] * sn, y = EC[1] + q[0] * sn + q[1] * c;
      tf(g, `translate(${f1(x)} ${f1(y)}) scale(${Math.max(0, pop(t, i ? tT1 - .35 : tTop + .3)).toFixed(3)})`); op(g, q[2] && t > (i ? tT1 - .35 : tTop + .3) - .05 ? ramp(q[3], .02, .12) : 0); });
    popAt(s.sum, SHORT ? 400 : 470, yS - (SHORT ? 80 : 62), t, tSu - .2); op(s.mk[1].l, 0);   /* the label rides on the beam that lands on Sydney */
    // Pip: the lean (straight-up line, the axis, the angle); Basil: the top half leans away
    const kL = ramp(t, tLe - .2, tLe + .4); op(s.up, kL); op(s.arc, kL); popAt(s.deg, R * .42, -R * 1.42, t, tLe + .3); op(s.ax, .35 + .65 * kL); op(s.np, .35 + .65 * kL);
    op(s.cap, .28 * ramp(t, tTop - .1, tTop + .4) * (1 - .6 * ramp(t, tSy, tSy + .6))); op(s.away, ramp(t, tAw - .2, tAw + .2) * (1 - ramp(t, tSl - .3, tSl))); popAt(s.awayL, SHORT ? -360 : -300, -R - (SHORT ? 160 : 70), t, tAw);   /* FIX 17 Dec: in Short 1 it sits above the New York label */ op(s.awayL, ramp(t, tAw, tAw + .2) * (1 - ramp(t, tSl - .3, tSl)));
    xWordRun(s.lean, 600, 150, t, tLe, 1.6, -6); popAt(s.tiltW, 520, 860, t, tTi - .1); if (!SHORT) op(s.tiltW, 0);   /* FIX 17 Dec: in the episode the TILT key word names it there */
    const pos = {basil: [240, 820], momo: [560, 830], pip: SHORT ? [1240, 880] : [1520, 820]}; Object.entries(s.B).forEach(([w, b], i) => { const [bx, by] = pos[w]; b.run(t, bx + 14 * Math.sin(t * .9 + i), by - 20 + 16 * Math.sin(t * 1.4 + i * 2), {spin: 6 * Math.sin(t * 1.5 + i), op: ramp(t, t0 + .6, t0 + 1.2)}); });
    s.bk.run(t, 190, .2, .5); s.lens.run(t); };
  return s; })();

/* ======================================================================================================================
   mxOrbit (j8 silent, j9a-j9g): we rise above it all: the Sun in the middle, the Earth's path round it (an oval: we look at a flat circle
   from above, NOT TO SCALE), the Earth at December (right). Heart: the Earth goes round once, a month tag riding with it; its axis always
   leans the same way (to the right) -> Basil: four ghost Earths (DEC, MAR, JUN, SEP) with parallel axes -> Momo: June (left): the top
   half leans towards the Sun (a close-up card, the top half lit) -> Pip: the seasons swap: tags under December and June -> Heart: early
   January: the Earth at its closest, "about 147 million km" (and July, farthest, about 152 million km) -> Basil: New York's coldest month
   there; his idea card gets a cross -> Pip: Sydney's summer at the same time. */
S.mxOrbit = (() => { const s = scene("mxOrbit", "#03045e", "#000814"), st = xWhole(s), OC = [810, 470], OA = 560, OB = 190, EL = 19.8, TV = 24;
  const oP = ph => [OC[0] + OA * Math.cos(ph * mD), OC[1] - OB * Math.sin(ph * mD), 1 - .14 * Math.sin(ph * mD)];
  const sunAng = ph => [Math.atan2(Math.sin(ph * mD) * Math.sin(EL * mD), -Math.cos(ph * mD)) / mD, Math.sin(ph * mD) * Math.cos(EL * mD)];
  const tEarth = (p, R) => { const g = nG(p); g.rot = nG(g, {transform: `rotate(${TV})`}); g.gl = g19Globe(g.rot, R, {sunAng: 180, sunZ: 0, clouds: R >= 60});
    g.ax = el("path", {d: `M0 ${-R * 1.75} V${R * 1.75}`, stroke: "#ffffff", "stroke-width": Math.max(3, R * .08), "stroke-dasharray": `${f1(R * .24)} ${f1(R * .15)}`, opacity: .95}, g.rot);
    g.np = el("circle", {cy: -R * 1.75, r: Math.max(5, R * .12), fill: "#ffd60a", stroke: INK, "stroke-width": 2}, g.rot);
    g.set = (ph, lon, k = 1) => { const [x, y, z] = oP(ph), [a, sz] = sunAng(ph); tf(g, `translate(${f1(x)} ${f1(y)}) scale(${(z * k).toFixed(3)})`); g.gl.view(lon, 18); g.gl.sunAt(a - TV, sz); }; return g; };
  s.far = nG(st); bSpace(s.far, 19); s.mid = nG(st); s.back = nG(s.mid); s.orbB = el("path", {d: `M${OC[0] + OA} ${OC[1]} A${OA} ${OB} 0 0 0 ${OC[0] - OA} ${OC[1]}`, fill: "none", stroke: "#caf0f8", "stroke-width": 6, opacity: .7, pathLength: 100}, s.back);
  s.sunG = nG(s.mid); s.sun = g19Sun(s.sunG, 110); s.front = nG(s.mid); s.orbF = el("path", {d: `M${OC[0] - OA} ${OC[1]} A${OA} ${OB} 0 0 0 ${OC[0] + OA} ${OC[1]}`, fill: "none", stroke: "#caf0f8", "stroke-width": 6, opacity: .7, pathLength: 100}, s.front);
  s.flow = el("ellipse", {cx: OC[0], cy: OC[1], rx: OA, ry: OB, fill: "none", stroke: "#ffffff", "stroke-width": 3, "stroke-dasharray": "6 40", opacity: 0}, s.front);
  s.gh = [[0, "DEC"], [90, "MAR"], [180, "JUN"], [270, "SEP"]].map(([ph, m]) => { const g = tEarth(ph === 90 ? s.back : s.front, 44); g.set(ph, 20, 1); g.ph = ph; g.lab = chip(s.front, m, "#3a0ca3", {fs: 30}); return g; });
  s.E = tEarth(s.front, 62); s.mTag = chip(s.front, "DEC", "#f72585", {fs: 34});
  s.ui = nG(st); s.nts = chip(s.ui, "NOT TO SCALE", "#6c757d", {fs: 28}); s.same = g19Label(s.ui, "always leaning the same way", "#3a86ff", 38);
  s.jun = mwCard(s.ui, 380, 330, {fill: "#03045e", head: "JUNE", hcol: "#f77f00"}); s.jE = nG(s.jun.c); s.jR = nG(s.jE, {transform: `rotate(${TV})`}); s.jG = g19Globe(s.jR, 110, {sunAng: -TV, sunZ: 0});
  el("path", {d: "M0 -150 V150", stroke: "#fff", "stroke-width": 6, "stroke-dasharray": "16 10"}, s.jR); s.jA = nG(s.jun.c); g19Arrow(s.jA, 175, -40, 120, -40, {col: "#ffd60a", w: 10}); emo(s.jun.c, 150, -95, 40, "☀️");
  s.jL = g19Label(s.jun.c, "top half towards the Sun", "#f77f00", 26);
  s.sw = [["New York: ❄️ winter", "Sydney: ☀️ summer", 0], ["New York: ☀️ summer", "Sydney: ❄️ winter", 180]].map(([a, b, ph]) => { const g = nG(s.ui); g.a = g19Label(g, a, "#4361ee", 30); g.b = g19Label(g, b, "#f77f00", 30); tf(g.b, "translate(0 52)"); g.ph = ph; return g; });
  s.dl = el("path", {stroke: "#06d6a0", "stroke-width": 7, "stroke-dasharray": "16 10"}, s.mid); s.dJ = g19Label(s.ui, "early January: closest · about 147 million km", "#06a77d", 32);
  s.dl2 = el("path", {stroke: "#adb5bd", "stroke-width": 5, "stroke-dasharray": "10 12", opacity: 0}, s.mid); s.dJy = g19Label(s.ui, "early July: farthest · about 152 million km", "#6c757d", 28);
  s.idea = nG(s.ui); el("rect", xA({x: -330, y: -58, width: 660, height: 116, rx: 30, fill: "#fffaf0", "stroke-width": 7, filter: "url(#sh)"}), s.idea); xT(s.idea, 0, 14, "Idea: further from the Sun = winter?", 36, INK, {class: ""});
  s.x = xRubber(s.ui, "✗", "#d62828", 130); s.nyC = g19Label(s.ui, "New York: ❄️ coldest", "#4361ee", 34); s.syS = g19Label(s.ui, "Sydney: ☀️ summer · same time!", "#f77f00", 34);
  s.bl = nG(st); s.B = mxBuds(s.bl, 80); mwRefl(s.B, "#1d2d6b", "#ffb703", "#fff3b0"); s.near = nG(st); s.bk = mwBokeh(s.near, 9, 41, {r0: 14, r1: 40}); s.lens = mxLens(nG(st));
  const MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  s.run = t => { const t0 = SC.mxOrbit.t0, tR = t0 + 1.9, tTr = mW([["j9a", "travels", .4]]), tY = mS1(["j9a"]), tW = mW([["j9a", "watch", .6]]), tKe = mW([["j9b", "keeps", .3]]),
      tJu = mW([["j9c", "june", .2]]), tTo = mW([["j9c", "towards", .6]]), tSw = mW([["j9d", "summer", .3]]), tJa = mW([["j9e", "january", .5]]), tCl = mW([["j9e", "closest", .8]]),
      tCo = mW([["j9f", "coldest", .5]]), tRe = mW([["j9f", "reason", .9]]), tSy = mW([["j9g", "sydney", .2]]), tE = SC.mxOrbit.t1;
    const C = mwCam(t, {amp: .6}); mwLay(s.far, C, .35); mwLay(s.mid, C, .7); mwLay(s.bl, C, 1); mwLay(s.near, C, 1.7);
    // the rise: the Sun shrinks into the middle, the path draws itself
    const kR = ease(ramp(t, t0, tR)); tf(s.sunG, `translate(${f1(lerp(-200, OC[0], kR))} ${OC[1]}) scale(${f1(lerp(2.6, 1, kR))})`);
    const kO = ramp(t, t0 + .6, tR + .3); set(s.orbB, "stroke-dasharray", `${f1(100 * kO)} 100`); set(s.orbF, "stroke-dasharray", `${f1(100 * kO)} 100`); op(s.flow, .6 * ramp(t, tTr, tTr + .5)); set(s.flow, "stroke-dashoffset", f1(t * 30));
    // the Earth's angle: December, once round (j9a), then on to early January (j9e)
    const ph = 360 * ease(ramp(t, tTr + .2, tY + .6)) + 14 * ease(ramp(t, tJa - .3, tJa + 1.4)), ph0 = ((ph % 360) + 360) % 360;
    const far = Math.sin(ph0 * mD) > .02; if (far && s.E.parentNode !== s.back) s.back.appendChild(s.E); if (!far && s.E.parentNode !== s.front) s.front.insertBefore(s.E, s.mTag);
    s.E.set(ph0, 60 + (t - t0) * 40, lerp(4.2, 1, kR)); if (kR < 1) { const [x, y] = oP(0); tf(s.E, `translate(${f1(lerp(1010, x, kR))} ${f1(y)}) scale(${f1(lerp(4.8, 1, kR))})`); }
    const [ex, ey] = oP(ph0); s.mTag.querySelector("text").textContent = MON[Math.floor(ph0 / 30 + 11.67) % 12]; popAt(s.mTag, ex, ey - 120, t, tTr); op(s.mTag, on(t, tTr, tJa + 2, .3));
    // Basil: the ghosts and their parallel axes; month labels
    s.gh.forEach((g, i) => { const k = Math.max(0, pop(t, tKe - .2 + i * .12)); const [x, y, z] = oP(g.ph); tf(g, `translate(${f1(x)} ${f1(y)}) scale(${(z * k).toFixed(3)})`); op(g, t > tKe - .25 + i * .12 ? .85 : 0);
      const ly = [0, 1, 0, 1][i] ? (i === 1 ? y - 118 : y + 118) : y + 105; popAt(g.lab, x, ly, t, tKe + .1 + i * .12); op(g.lab, ramp(t, tKe + .1 + i * .12, tKe + .3 + i * .12) * (1 - ramp(t, tJa - .4, tJa))); });
    popAt(s.same, 810, 118, t, tKe + .4); op(s.same, on(t, tKe + .4, tJu + .1, .3));
    // Momo: June close-up card; Pip: the swap tags
    s.jun.run(t, 330, 230, tJu - .1, tSw + .1, 1); s.jG.view(100 + t * 25, 18); op(s.jL, ramp(t, tTo - .2, tTo + .2)); tf(s.jL, "translate(0 128)");
    s.sw.forEach((g, i) => { const [x, y] = oP(g.ph); popAt(g, i ? x + 40 : x - 20, y + 175, t, tSw + .2 + i * .5); op(g, on(t, tSw + .2 + i * .5, tJa - .3, .3)); });
    // Heart: closest in early January; Basil: coldest there, his idea crossed; Pip: Sydney's summer at the same time
    const kd = ramp(t, tCl - .2, tCl + .3); set(s.dl, "d", `M${OC[0]} ${OC[1]} L${f1(ex)} ${f1(ey)}`); op(s.dl, kd * (1 - ramp(t, tE - .4, tE))); set(s.dl, "stroke-dashoffset", f1(-t * 30)); popAt(s.dJ, 760, 160, t, tCl);
    const [jx, jy] = oP(194); set(s.dl2, "d", `M${OC[0]} ${OC[1]} L${f1(jx)} ${f1(jy)}`); op(s.dl2, .8 * ramp(t, tCl + .6, tCl + 1)); popAt(s.dJy, 520, 700, t, tCl + .7);
    popAt(s.nyC, ex - 60, ey + 120, t, tCo - .1); popAt(s.idea, 810, 840, t, mS0(["j9f"]) + .1); op(s.idea, on(t, mS0(["j9f"]) + .1, tE + 1, .3)); xStampRun(s.x, 1185, 775, t, tRe, -8);   /* FIX 17 Dec: on the card's end, so the idea stays readable, and clear of the caption */ popAt(s.syS, ex - 120, ey + 175, t, tSy);
    popAt(s.nts, 170, 100, t, tR); op(s.nts, ramp(t, tR - .05, tR + .1) * (1 - on(t, tJu - .3, tSw + .1, .2))); const pos = {basil: [200, 830], momo: [1620, 470], pip: [1460, 820]};
    Object.entries(s.B).forEach(([w, b], i) => { const [bx, by] = pos[w]; b.run(t, bx + 12 * Math.sin(t * .9 + i), by - 16 + 14 * Math.sin(t * 1.4 + i * 2), {spin: 6 * Math.sin(t * 1.5 + i), op: ramp(t, t0 + .4, t0 + 1)}); });
    s.bk.run(t, 180, .18, .45); s.lens.run(t); };
  return s; })();

/* ======================================================================================================================
   mxEq (j10 silent, j11a-j11d): down again to Singapore -> the sky over Singapore as a dome (south at the left, north at the right): the
   noon Sun of every day of one year (a month tag riding with it) swings between 65 degrees (December) and overhead, never low: a band
   "the noon Sun, all year" -> Momo: a card: the globe, the equator, Singapore's pin just north of it -> Pip: the beam from the noon Sun
   lands nearly straight, its patch always small; the thermometer stays about 31 degrees C -> Basil: the answer card: not the distance
   (crossed) / the tilt (ticked). */
S.mxEq = (() => { const s = scene("mxEq", "#4ea8de", "#bde0fe"), st = xWhole(s), CX = 810, GY = 790, RD = 560;
  s.A = nG(st); bSpace(s.A, 21, "#023e8a", "#03045e"); s.G = mxDiveGlobe(s.A, 280); s.cl = mxClouds(s.A, 22, 17);
  s.Bg = nG(st); s.far = nG(s.Bg); mBg(s.far, xGrad([[0, "#1e6fd9"], [.6, "#4ea8de"], [1, "#caf0f8"]]));
  eBlocks(s.far, GY - 10, {list: [[-160, 200, 240], [70, 180, 300], [280, 200, 220], [1150, 200, 280], [1380, 190, 240], [1600, 200, 300]]});
  el("rect", {x: -900, y: GY - 12, width: 3500, height: 2400, fill: "#52b788"}, s.far);
  s.mid = nG(s.Bg); el("path", {d: `M${CX - RD} ${GY} A${RD} ${RD} 0 0 1 ${CX + RD} ${GY}`, fill: "#ffffff", "fill-opacity": .08, stroke: "#ffffff", "stroke-width": 5, "stroke-dasharray": "16 12"}, s.mid);
  const P = a => [CX - RD * Math.cos(a * mD), GY - RD * Math.sin(a * mD)];
  s.band = el("path", {d: `M${CX} ${GY} L${f1(P(65.25)[0])} ${f1(P(65.25)[1])} A${RD} ${RD} 0 0 1 ${f1(P(112.1)[0])} ${f1(P(112.1)[1])} Z`, fill: "#ffd166", opacity: 0}, s.mid);
  s.lab = [["south", CX - RD - 20, GY - 40], ["north", CX + RD + 20, GY - 40]].map(([w, x, y]) => { const g = g19Label(s.mid, w, INK, 34); tf(g, `translate(${x} ${y})`); return g; });
  s.bandL = g19Label(s.mid, "the noon Sun, all year", "#e85d04", 38); s.beam = el("path", {fill: "#ffe8a3", opacity: .45}, s.mid); s.patch = el("ellipse", {cy: GY, ry: 18, fill: "#ffe066", stroke: "#e85d04", "stroke-width": 5}, s.mid);
  s.sunG = nG(s.mid); s.sun = g19Sun(s.sunG, 62); s.mTag = chip(s.mid, "DEC", "#f72585", {fs: 34});
  s.th = g19Thermo(s.mid, 300, {min: -10, max: 40, readout: true});
  s.bl = nG(s.Bg); s.B = mxBuds(s.bl, 84); mwRefl(s.B, "#52b788", "#4ea8de", "#caf0f8"); s.near = nG(s.Bg); s.bk = mwBokeh(s.near, 9, 45, {r0: 14, r1: 40}); s.lens = mxLens(nG(st));
  s.fl = el("rect", {x: -900, y: -1600, width: 3500, height: 4000, fill: "#ffffff", opacity: 0}, st);
  s.ui = nG(st); s.eqc = mwCard(s.ui, 400, 360, {fill: "#03045e", head: "THE EQUATOR", hcol: "#2d6a4f"}); s.eg = g19Globe(s.eqc.c, 140, {sunAng: 200, sunZ: .8}); s.eg.view(103.8, 10);
  s.eqL = el("path", {fill: "none", stroke: "#ffd60a", "stroke-width": 5, "stroke-dasharray": "12 8"}, s.eqc.c); s.ep = s.eg.pin(103.8, 1.35, "#e63946", "Singapore", {fs: 30, dy: -80});
  s.ans = nG(s.ui); el("rect", xA({x: -470, y: -120, width: 940, height: 240, rx: 44, fill: "#fffaf0", "stroke-width": 8, filter: "url(#sh)"}), s.ans);
  xT(s.ans, 0, -40, "✗ The distance", 58, "#6c757d", {class: ""}); el("path", {d: "M-205 -58 H205", stroke: "#d62828", "stroke-width": 8}, s.ans);   /* FIX 17 Dec (round 2): the struck-out idea is "The distance" (striking "Not the distance" read as a double negative) */ xT(s.ans, 0, 70, "✓ The tilt!", 76, "#2d6a4f", {class: ""});
  const MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  s.run = t => { const t0 = SC.mxEq.t0, tG = t0 + 1.75, tW = mW([["j11a", "watch", .3]]), tY1 = mS1(["j11b"]), tHi = mW([["j11b", "high", .3]]), tEq = mW([["j11b", "equator", .5]]),
      tSt = mW([["j11c", "straight", .5]]), tWa = mW([["j11c", "warm", .6]]), tAn = mS0(["j11d"]), tNo = mW([["j11d", "not", .5]]), tTi = mW([["j11d", "tilt", .9]]);
    xVis(s.A, t < tG); xVis(s.Bg, t >= tG - .05);
    const kd = ease(ramp(t, t0 + .2, tG)); s.G.run(t, 103.8 + 30 * (1 - kd), lerp(18, 1.35, kd), Math.exp(3.2 * kd * kd), 810, 470); s.cl.run(ramp(t, t0 + .8, tG + .1)); op(s.fl, .9 * on(t, tG - .3, tG + .3, .2));
    const C = mwCam(t, {amp: .6}); mwLay(s.far, C, .35); mwLay(s.mid, C, .7); mwLay(s.bl, C, 1); mwLay(s.near, C, 1.7);
    // one year of noon Suns: declination -23.44 cos(2 pi (day + 10) / 365); noon height from the south horizon = 90 - 1.35 + declination
    const u = ramp(t, tW, tY1 + .3), day = 355 + 365 * u, dec = -23.44 * Math.cos(2 * Math.PI * (day + 10) / 365), al = 88.65 + dec, [sx, sy] = P(al);
    tf(s.sunG, `translate(${f1(sx)} ${f1(sy)})`); s.mTag.querySelector("text").textContent = MON[Math.floor(((day % 365) / 365) * 12 + .05) % 12]; popAt(s.mTag, sx + (al > 90 ? -150 : 150), sy - 10, t, tW); op(s.mTag, on(t, tW, tY1 + .6, .3));
    op(s.band, .35 * ramp(t, tHi - .3, tHi + .3)); popAt(s.bandL, CX, GY - RD - 70, t, tHi); op(s.bandL, ramp(t, tHi - .05, tHi + .1) * (1 - ramp(t, tAn - .05, tAn + .2)));   /* FIX 17 Dec: steps aside for the answer card */ s.lab.forEach((g, i) => op(g, ramp(t, tW - .5, tW)));
    // the beam from the noon Sun to the middle of the ground; its patch stays small all year
    const el2 = Math.min(al, 180 - al) * mD, Wb = 150, F = Wb / Math.sin(el2), dx = Math.cos(al * mD), dy = Math.sin(al * mD), kb = ramp(t, tSt - .4, tSt + .2);
    set(s.beam, "d", `M${f1(CX - F / 2)} ${GY} L${f1(CX + F / 2)} ${GY} L${f1(CX + F / 2 - dx * RD * .97)} ${f1(GY - dy * RD * .97)} L${f1(CX - F / 2 - dx * RD * .97)} ${f1(GY - dy * RD * .97)} Z`); op(s.beam, .5 * kb); set(s.patch, "cx", CX); set(s.patch, "rx", f1(F / 2)); op(s.patch, kb * (.75 + .25 * Math.sin(t * 3)));
    tf(s.th, `translate(1525 800) scale(${Math.max(0, pop(t, tWa - .2)).toFixed(3)})`); s.th.at(31 + .4 * Math.sin(t * 1.3));
    s.eqc.run(t, 300, 250, tEq - .35, tAn, 1); let d = "", pen = 0; for (let lo = -180; lo <= 180; lo += 4) { const q = s.eg.P(lo, 0); if (q[2]) { d += (pen ? "L" : "M") + f1(q[0]) + " " + f1(q[1]); pen = 1; } else pen = 0; } set(s.eqL, "d", d); s.eg.pinRun(s.ep, t, tEq - .1);
    const ka = Math.max(0, pop(t, tAn + .1)); tf(s.ans, `translate(${f1(810 + 4 * Math.sin(t))} ${f1(210 + 6 * Math.sin(t * 1.3))}) scale(${ka.toFixed(3)})`); op(s.ans, t > tAn ? 1 : 0);
    op(s.ans.children[2], ramp(t, tNo - .2, tNo + .2)); op(s.ans.children[3], ramp(t, tTi - .4, tTi));
    const pos = {basil: [230, 560], momo: [470, 640], pip: [1130, 560]};   /* FIX 17 Dec (round 2): the thermometer stands clear of "north"; Pip's bubble clear of its readout */ Object.entries(s.B).forEach(([w, b], i) => { const [bx, by] = pos[w]; b.run(t, bx + 12 * Math.sin(t * .9 + i), by + 14 * Math.sin(t * 1.4 + i * 2), {spin: 6 * Math.sin(t * 1.5 + i), op: ramp(t, tG, tG + .4)}); });
    s.bk.run(t, 250, .2, .5); s.lens.run(t, ramp(t, tG, tG + .4)); };
  return s; })();

/* ======================================================================================================================
   mxPop (j12 silent, pip2, momo2): our bubbles burst in a ring of golden sparkles and we are ourselves again, standing on Orchard Road at
   night, the light-up still dark -> Momo: "We have lights!": the strings come on one by one, people of many kinds walking past. */
S.mxPop = (() => { const s = scene("mxPop", "#240046", "#3c096c"), st = xWhole(s);
  s.rd = oRoad(st); s.rd.dt = 23.5; s.bl = nG(st); s.B = mxBuds(s.bl, 120); s.bP = xBud(st, "pip"); s.bM = xBud(st, "momo"); s.bB = xBud(st, "basil");
  s.gl = mwDots(st, 120, {sd: 57, r: 7, col: "#ffd166", edge: "#f48c06"}); s.fl = el("rect", {x: -900, y: -1600, width: 3500, height: 4000, fill: "#fffbe6", opacity: 0}, st);
  s.run = t => { const t0 = SC.mxPop.t0, tP = t0 + .45, tL = mW([["momo2", "lights", .6]]); const kl = clamp((t - tL + .1) / 1.2);
    s.rd.run(t, 0); s.rd.L.concat(s.rd.tL).forEach((l, i) => { const k = kl * 8 > i ? 1 : .05; l.glow(k); if (k > .5) l.run(t + i); });
    const P = {pip: [470, 900], momo: [810, 900], basil: [1150, 900]};
    Object.entries(s.B).forEach(([w, b], i) => { const [x, y] = P[w]; b.run(t, x, y - 170, {k: 1 + .3 * ramp(t, t0, tP), op: 1 - ramp(t, tP - .05, tP + .05)}); });
    op(s.fl, .8 * on(t, tP - .15, tP + .35, .15));
    s.gl.run(t, (q, i) => { const u = clamp((t - tP) / 1.3); if (u <= 0 || u >= 1) return null; const c = Object.values(P)[i % 3], a = q.a * Math.PI * 2, r = 40 + 260 * Math.sqrt(u) * (.5 + q.b);
      return [c[0] + Math.cos(a) * r, c[1] - 170 + Math.sin(a) * r + 160 * u * u, (1 - u) * 1.3]; });
    [[s.bP, "pip"], [s.bM, "momo"], [s.bB, "basil"]].forEach(([b, w]) => { op(b, ramp(t, tP - .05, tP + .1)); xShow(b, P[w][0], P[w][1], 300, "sit", t, {flip: w === "basil"}); }); };
  return s; })();
