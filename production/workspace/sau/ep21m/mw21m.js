/* ep21m/mw21m.js: TheOneApp, Explored EP21 v2 (17 Dec 2026), the Socratic micro-journey (ep21m/SCRIPT_v2_socratic.md, handbook Rule 17 Dec 2026).
   You and the three buddies are drops of water. The buddies travel beside you, each inside their own glassy drop (the Explained buddy motion:
   buddy_motion.js's xShow, lip-synced from MOUTH); Heart only asks, points and names; every idea lands on a buddy's line.
   The look of the micro-world (applies to every Explored journey from now on):
     depth   4 layers that move at different rates with the camera: the far scene (0.35), the middle (0.7), the buddies' drops (1), the near spray
             (1.7, big soft out-of-focus drops); our own drop is the glassy rim round the whole frame;
     light   a sun glint twinkling on every drop, the world reflected upside down inside each drop, god-rays in the cloud, caustics on the canal floor,
             glitter on the sea;
     vapour  hundreds of tiny dots dancing apart (never a faint shimmer, never a white puff);
     camera  gentle sway and roll all the time; slow motion on the merge (j6) and the splash (j8); a short shake on the roof;
     motion  every object keeps moving after it appears (labels float, drops bob, water flows); real maps (Natural Earth, URA) stay accurate.
   Scenes: mwSea (j1a-j1f), mwSurge (j2, j3a-j3e), mwRise (j4, j5a-j5e), mwFall (j6, j7a-j7c), mwDrain (j8, j9a-j9d), mwBarrage (j10, j11a-j11f).
   The dive in (povDive, j0) and the pop out (povPop, j12) are in pov.js. Every frame depends only on t. Load after pov.js. */

/* ---------- small tools ---------- */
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

/* ---------- the sea seen from just at its surface: sky, sun, clouds, wave rows, glitter ---------- */
function mwSeaFar(p, o = {}) { const g = nG(p), D = mwDefs(); xBg(g, xGrad(o.sky || [[0, "#5f7f9f"], [.42, "#a9bdd3"], [.62, "#dfe8f1"], [1, "#e9eff5"]]));
  g.sun = nG(g); el("circle", {r: 420, fill: D.glow, opacity: .8}, g.sun); el("circle", {r: 58, fill: "#fffbea", opacity: .95}, g.sun);
  g.rays = mwRays(g, 1260, 60, 6, 3);
  g.cl = nG(g); const R = mwR(o.sd || 17); g.cls = [];
  for (let i = 0; i < 7; i++) { const c = g19Puff(g.cl, 260 + R() * 260, 5 + i, i % 2 ? "#c9d4e0" : "#b6c3d2"); g.cls.push({e: c, x: -400 + i * 420 + R() * 120, y: 150 + R() * 140, s: .5 + R() * .5, v: 8 + R() * 10}); }
  g.hz = el("rect", {x: -700, y: (o.hy || 360) - 10, width: 3300, height: 22, fill: "#dfe8f1", opacity: .8}, g);
  g.wav = pWaves(g, o.hy || 360, 14, o.c1 || "#2f7fb0", o.c2 || "#0b3f6e"); g.gl = mwGlitter(g, 30, 23);
  g.run = (t, sp = .3, amp = 1, hy = o.hy || 360) => { tf(g.sun, `translate(1260 60) scale(${(1 + .03 * Math.sin(t * 1.2)).toFixed(3)})`); g.rays.run(t, .5);
    g.cls.forEach(q => { const x = ((q.x - t * q.v) % 2900 + 2900) % 2900 - 700; tf(q.e, `translate(${f1(x)} ${f1(q.y)}) scale(${q.s})`); });
    g.wav.run(t, sp, amp); g.gl.run(t, 1260, hy, 1, 300, 520); };
  return g; }
/* water vapour rising off the wave tops (dots), k 0..1 */
function mwCrestVap(p, hy = 360) { const g = mwDots(p, 220, {sd: 41, r: 4.5}); g.go = (t, k) => g.run(t, (q) => { if (k <= .01) return null;
    const u = ((q.a + t * (.12 + q.b * .1)) % 1), x0 = -150 + q.c * 1920, y0 = hy + 30 + Math.pow(q.d, 1.5) * 520, j = mwJig(q, t, 10);
    if (q.d > k * 1.1) return null; return [x0 + j[0] + 60 * u, y0 - u * (160 + 260 * q.d) + j[1], Math.sin(u * Math.PI) * (.6 + q.d)]; }); return g; }

/* ======================================================================================================================
   mwSea (j1a-j1f): the South China Sea from the wave tops. The buddies bob beside us in their drops. Basil's drop spins on a gust (his wrong
   guess); Momo's thought: laundry flapping, its drips vanishing; Pip spots the wave tops turning into dots, and so do we (our edge and the
   buddies' drops fizz into hundreds of dancing dots); Momo names it: water vapour, a gas (EVAPORATION). */
S.mwSea = (() => { const s = scene("mwSea", "#8d99ae", "#cbd5e1"), st = xWhole(s);
  s.far = nG(st); s.sea = mwSeaFar(s.far); s.cv = mwCrestVap(s.far); s.mid = nG(st); s.wind = pWind(s.mid, 16, 31);
  s.bl = nG(st); s.B = mwBuds(s.bl, 150); mwRefl(s.B, "#1d6fa3", "#8fb3cf", "#e9eef4");
  s.near = nG(st); s.bk = mwBokeh(s.near, 16, 5); s.lens = mwLens(nG(st));
  s.ui = nG(st); s.card = povCard17(s.ui, "📍 THE SOUTH CHINA SEA"); s.tag = pTag(s.ui);
  s.th = mwThought(s.ui, 430, 290, -150, 330); const L = nG(s.th.c);
  el("path", {d: "M-170 -70 Q0 -40 170 -70", fill: "none", stroke: INK, "stroke-width": 5}, L);
  s.cloth = [["#ff8fb1", -110], ["#3a86ff", 0], ["#ffd166", 110]].map(([c, x]) => { const e = nG(L); e.x = x; e.p = el("path", xA({fill: c, "stroke-width": 4}), e); return e; });
  s.drip = mwDots(L, 40, {sd: 9, r: 4, col: "#48cae4"}); emo(L, -150, 70, 54, "💨"); emo(L, 160, -120, 44, "☀️");
  s.lab = g19Label(s.ui, "water vapour (a gas, can't be seen)", "#118ab2", 44);
  s.run = t => { const t0 = SC.mwSea.t0, tW = mA("j1a", "wind", .4), kw = ramp(t, tW - .4, tW + .8), tSp = mA("j1b", "giant", .6), tL = mA("j1c", "laundry", .3), tLe = mT1("j1c") + .4,
      tP = mT0("j1d"), tSo = mA("j1d", "so", .75), tG = mA("j1f", "gas", .1), tVap = mA("j1f", "vapour", .3);
    const C = mwCam(t, {amp: 1 + .5 * kw, y: 16 * Math.sin(t * 1.05), roll: 1.6 * Math.sin(t * .8) * (.4 + kw)});
    mwLay(s.far, C, .35); mwLay(s.mid, C, .7); mwLay(s.bl, C, 1); mwLay(s.near, C, 1.7);
    s.sea.run(t, .22 + .3 * kw, 1 + .9 * kw); s.wind.run(t, .2 + .8 * kw, 1.3 + .4 * kw);
    const kc = ramp(t, tP, tSo) * .6 + .4 * ramp(t, tSo, mT1("j1f")), kv = ramp(t, tSo - .2, tVap + .6);   // the wave tops go first, then us
    s.cv.go(t, kc);
    const pos = {basil: [180, 560], momo: [640, 690], pip: [1350, 580]};
    Object.entries(s.B).forEach(([w, b], i) => { const [x, y] = pos[w], bob = 26 * Math.sin(t * 1.25 + x * .004) + 8 * Math.sin(t * 2.3 + i);
      const spin = w === "basil" ? 360 * ease(ramp(t, tSp - .5, tSp + .9)) + 14 * Math.sin(t * 1.6) : 10 * Math.sin(t * 1.3 + i), gust = w === "basil" ? 60 * Math.sin(Math.PI * ramp(t, tSp - .5, tSp + .9)) : 0;
      b.run(t, x - gust + 10 * Math.sin(t * .6 + i), y + bob, {vap: kv, spin, dots: kv > 0 ? kv : .12 * kw * (w === "pip" ? 1 : .6)}); });
    s.bk.run(t, 188, .22 + .25 * kw, .35 + .65 * kw);
    s.lens.run(t, {vap: kv * .9, dots: kv});
    pCard(s.card, t, t0 + .3, tW - .2, 190); pTagRun(s.tag, t, t0 + .1, tW + 1);
    // Momo's thought: the laundry flaps, its drips vanish into dots
    const kt = Math.max(0, pop(t, tL - .2)) * (1 - ramp(t, tLe - .3, tLe)); tf(s.th, `translate(${f1(980 + 6 * Math.sin(t))} ${f1(300 + 8 * Math.sin(t * 1.4))}) scale(${kt.toFixed(3)})`); op(s.th, t > tL - .25 && t < tLe ? 1 : 0);
    s.cloth.forEach((e, i) => { const f = Math.sin(t * 7 + i * 1.7) * 18, x = e.x; set(e.p, "d", `M${x - 40} -66 L${x + 40} -66 L${x + 44 + f} 40 Q${x + f * .5} 30 ${x - 36 + f} 44 Z`); });
    s.drip.run(t, (q) => { const u = (q.a + t * .5) % 1, x = -110 + Math.floor(q.b * 3) * 110 + (q.c - .5) * 60; return [x + 20 * u * Math.sin(t * 3 + q.d * 9), 40 + u * 60 - u * u * 160, (1 - u) * 1.2]; });
    mwPop(s.lab, 810, 150, t, tVap + .2); };
  return s; })();

/* ======================================================================================================================
   mwSurge (j2, j3a-j3e): swept low and fast over the waves with the spray streaking past. Heart: "Look at the map": a map card (a real map,
   Natural Earth) where the wind arrow draws itself BACK from Singapore to its start; Basil: central China (pin "cold air from central China",
   placed clear of the header card); Pip: two days (a day counter ticks 1 -> 2); Heart names it: MONSOON SURGE. */
S.mwSurge = (() => { const s = scene("mwSurge", "#8d99ae", "#cbd5e1"), st = xWhole(s), M = GEO21.EA;
  s.far = nG(st); s.sea = mwSeaFar(s.far, {sky: [[0, "#556f8a"], [.45, "#9fb2c6"], [.62, "#d3dde7"], [1, "#e3e9ef"]], hy: 330, sd: 29}); s.cv = mwCrestVap(s.far, 330);
  s.mid = nG(st); s.spr = pSpray(s.mid, 40, 9); s.wnd = pWind(s.mid, 24, 33);
  s.dim = el("rect", {x: -700, y: -900, width: 3300, height: 3000, fill: "#0b1f33", opacity: 0}, st);
  s.bl = nG(st); s.B = mwBuds(s.bl, 120); mwRefl(s.B, "#1d6fa3", "#8fb3cf", "#e3e9ef");
  s.near = nG(st); s.bk = mwBokeh(s.near, 18, 15, {r0: 20, r1: 60}); s.lens = mwLens(nG(st));
  s.ui = nG(st); s.map = mwCard(s.ui, 780, 720, {fill: "#4ea8de"}); const mg = nG(s.map.c, {transform: "scale(.95) translate(-800 -520)"});
  g19Map(mg, M, {main: "china", mainCol: "#c7f9cc", land: "#d8f3dc", sea: "#4ea8de"}); el("path", {d: `M-700 ${M.eqY} H2600`, stroke: "#fff", "stroke-width": 4, "stroke-dasharray": "16 14", opacity: .8}, mg);
  s.cold = nG(mg); el("ellipse", {cx: M.china_c[0], cy: M.china_c[1], rx: 230, ry: 120, fill: "#4361ee", opacity: .3, filter: "url(#blur)"}, s.cold); emo(s.cold, M.china_c[0], M.china_c[1] + 6, 64, "❄️");
  const P = M.surge, d = "M" + P.map(q => q.join(" ")).join(" L");
  s.arO = el("path", {d, fill: "none", stroke: INK, "stroke-width": 44, "stroke-linecap": "round", "stroke-linejoin": "round"}, mg); s.arI = el("path", {d, fill: "none", stroke: "#90e0ef", "stroke-width": 30, "stroke-linecap": "round", "stroke-linejoin": "round"}, mg);
  s.arF = el("path", {d, fill: "none", stroke: "#ffffff", "stroke-width": 8, "stroke-linecap": "round", "stroke-dasharray": "18 46", opacity: .9}, mg);
  const E = P[P.length - 1], F = P[P.length - 2], an = Math.atan2(E[1] - F[1], E[0] - F[0]) * 180 / Math.PI;
  s.head = nG(mg); el("path", xA({d: "M44 0 L-26 -40 L-14 0 L-26 40 Z", fill: "#90e0ef", "stroke-width": 6}), s.head); s.headT = `translate(${E[0]} ${E[1]}) rotate(${an})`;
  s.sg = g19Pin(mg, "#e63946", .9); tf(s.sg, `translate(${M.sg[0]} ${M.sg[1] + 30})`); s.lsg = g19Label(mg, "Singapore", INK, 38);
  s.lscs = xT(mg, M.scs[0] + 150, M.scs[1] + 10, "South China Sea", 40, "#fff");
  s.pin = g19Pin(mg, "#3a0ca3", .9); s.lC = g19Label(s.map, "cold air from central China", "#3a0ca3", 36);
  s.day = nG(s.map); el("rect", xA({x: -95, y: -58, width: 190, height: 116, rx: 20, fill: "#fff", "stroke-width": 6}), s.day); el("rect", {x: -91, y: -54, width: 182, height: 36, rx: 16, fill: "#e63946"}, s.day);
  xT(s.day, 0, -27, "DAY", 26, "#fff", {class: ""}); s.d1 = xT(s.day, 0, 42, "1", 62, INK, {class: ""}); s.d2 = xT(s.day, 0, 42, "2", 62, "#e63946", {class: ""});
  s.hdr = povCard17(s.ui, "MONSOON SURGE · 2-3 DAYS (MSS)"); s.ne = g19Label(s.map, "from the northeast", "#3a0ca3", 34);
  s.run = t => { const t0 = SC.mwSurge.t0, tM = mA("j3b", "map", .4), tC = mA("j3c", "up", .3), tCh = mA("j3c", "china", .6), tD = mA("j3d", "two", .5), tN = mA("j3e", "northeast", .5), tS = mA("j3e", "surge", .4), tE = SC.mwSurge.t1 + .5;
    const km = ramp(t, tM - .3, tM + .5);
    const C = mwCam(t, {amp: 1.6, roll: 3.5 * Math.sin(t * .9), y: 10 * Math.sin(t * 2.2)});
    mwLay(s.far, C, .35); mwLay(s.mid, C, .75); mwLay(s.bl, C, 1); mwLay(s.near, C, 1.8);
    s.sea.run(t, .95, 1.7, 330); s.cv.go(t, .55); s.spr.run(t, 1); s.wnd.run(t, 1, 2); s.bk.run(t, 182, .8, .9);
    op(s.dim, .25 * km);
    const pos = [[["basil", 260, 420], ["momo", 820, 690], ["pip", 1360, 450]], [["basil", 150, 230], ["pip", 300, 520], ["momo", 150, 790]]];
    pos[0].forEach(([w, x, y], i) => { const q = pos[1].find(z => z[0] === w), X = lerp(x, q[1], ease(km)), Y = lerp(y, q[2], ease(km));
      s.B[w].run(t, X + 14 * Math.sin(t * 1.7 + i), Y + 18 * Math.sin(t * 2.1 + i * 2), {vap: 1, R: lerp(120, 110, km), spin: -8 + 6 * Math.sin(t * 2 + i)}); });
    s.lens.run(t, {vap: 1, dots: 1});
    // the map: the arrow draws itself back from Singapore to its start, then wind flows along it
    s.map.run(t, 1040, 420, tM - .1, tE, 1); let L = 900; try { L = s.arI.getTotalLength(); } catch (x) {}
    const kb = ease(ramp(t, tM + .2, tC + .2)); [s.arO, s.arI].forEach(e => { set(e, "stroke-dasharray", `${f1(L * kb)} ${f1(L + 50)}`); set(e, "stroke-dashoffset", f1(-L * (1 - kb))); });
    op(s.arF, ramp(t, tC + .1, tC + .5)); set(s.arF, "stroke-dashoffset", f1(-t * 160));
    tf(s.head, s.headT + ` scale(${Math.max(0, pop(t, tM + .2)).toFixed(3)})`);
    op(s.cold, ramp(t, tC - .1, tC + .5) * (.75 + .25 * Math.sin(t * 2.4))); g19PinRun(s.pin, M.china_c[0], M.china_c[1] - 70, t, tC, .9);
    /* the label sits left of the cold land, clear of the header card above the map and inside the frame (17 Dec fix) */
    mwPop(s.lC, (M.china_c[0] - 420 - 800) * .95 + 40, (M.china_c[1] + 10 - 520) * .95, t, tCh - .1, .95);
    tf(s.lsg, `translate(${M.sg[0] - 150} ${M.sg[1] + 20})`); op(s.lsg, ramp(t, tM + .3, tM + .6));
    mwPop(s.day, 250, 230, t, mA("j3d", "lasted", .3)); const kd = ramp(t, tD - .15, tD + .25); op(s.d1, 1 - kd); op(s.d2, kd); tf(s.d2, `translate(0 ${f1(30 * (1 - kd))})`); tf(s.d1, `translate(0 ${f1(-30 * kd)})`);
    mwPop(s.ne, 150, -40, t, tN);
    pCard(s.hdr, t, tS - .1, tE, 820); tf(s.hdr, s.hdr.getAttribute("transform").replace("translate(810 820)", "translate(1040 18)")); };
  return s; })();

/* ======================================================================================================================
   mwRise (j4, j5a-j5e): Singapore's coast ahead; two wind streams meet and turn upward and carry us up; frost sparkles on our edge (Basil:
   cold). Heart: a cold can on a hot day (an inset); Momo: drops appear on the can; Pip: our dots pull together into round drops again, and
   Pip sees his own face reflected upside down; Momo names it: CONDENSATION; the pull back: we are one sparkle in a towering cloud. */
S.mwRise = (() => { const s = scene("mwRise", "#8d99ae", "#cbd5e1"), st = xWhole(s), D = mwDefs();
  s.far = nG(st); s.fw = nG(s.far); xBg(s.fw, xGrad([[0, "#4f6680"], [.35, "#8da2b8"], [.6, "#c9d4df"], [1, "#e6ecf1"]]));
  s.sun = nG(s.fw); el("circle", {r: 360, fill: D.glow, opacity: .7}, s.sun); el("circle", {r: 50, fill: "#fffbea", opacity: .9}, s.sun);
  s.ground = nG(s.fw); el("rect", {x: -700, y: 600, width: 3300, height: 1200, fill: xGrad([[0, "#2a9dc4"], [1, "#0b4f8a"]])}, s.ground);
  el("path", {d: "M-700 590 Q200 560 700 575 T1500 570 T2600 585 V640 H-700 Z", fill: "#74c69d", stroke: INK, "stroke-width": 4}, s.ground);
  const R = mwR(5); for (let i = 0; i < 18; i++) { const w = 60 + R() * 60, h = 140 + R() * 170; tf(vBlock(s.ground, w, h * .55, i % 2 ? "#f1e3c8" : "#e9edc9", i % 3 ? "#e07a5f" : "#3d5a80", {void: false, sw: 3}), `translate(${-300 + i * 125 + R() * 30} 585)`); }
  s.cb = nG(s.fw); [[-200, 60, 900], [700, 20, 1100], [1500, 70, 900]].forEach(([x, y, w], i) => tf(g19Base(s.cb, w, "#8593a6", 30 + i), `translate(${x} ${y})`));
  s.streams = nG(s.far); s.st = [];
  [[[-260, 720], [300, 700], [700, 640], [790, 400], [800, -100]], [[1880, 720], [1320, 700], [920, 640], [830, 400], [820, -100]]].forEach((P, side) => { for (let i = 0; i < 6; i++) {
    const o = (i - 2.5) * 34, d = `M${P[0][0]} ${P[0][1] + o} C${P[1][0]} ${P[1][1] + o} ${P[2][0] + (side ? -o : o)} ${P[2][1]} ${P[3][0] + (side ? -o : o) * .6} ${P[3][1]} S${P[4][0] + (side ? -o : o) * .5} ${P[4][1] + 200} ${P[4][0] + (side ? -o : o) * .5} ${P[4][1]}`;
    s.st.push(el("path", {d, fill: "none", stroke: side ? "#caf0f8" : "#e0fbfc", "stroke-width": 9, "stroke-linecap": "round", "stroke-dasharray": "60 120", opacity: .8}, s.streams)); } });
  s.lw = [g19Label(s.far, "wind", INK, 38), g19Label(s.far, "wind", INK, 38)]; s.up = g19Label(s.far, "the winds meet: the air goes up", "#3a0ca3", 40);
  s.mist = pMist(s.far, 22, "#eef2f6", 63);
  s.field = mwDots(s.far, 300, {sd: 55, r: 7, col: "#e9f7fd", edge: "#7fb3cf"});   // thousands of tiny drops (j5e)
  s.bl = nG(st); s.B = mwBuds(s.bl, 125); mwRefl(s.B, "#7d8ea3", "#aab8c7", "#e6ecf1");
  s.near = nG(st); s.bk = mwBokeh(s.near, 14, 25); s.lens = mwLens(nG(st));
  s.ui = nG(st); s.can = mwCard(s.ui, 520, 460, {head: "A COLD CAN ON A HOT DAY", hcol: "#e85d04", hfs: 30}); xBg(s.can.c, xGrad([[0, "#ffe8a3"], [1, "#fff6d6"]]));
  const cs = nG(s.can.c, {transform: "translate(0 40)"}); g19Sun(nG(s.can.c, {transform: "translate(-170 -110)"}), 40);
  el("rect", xA({x: -80, y: -140, width: 160, height: 250, rx: 22, fill: xGrad([[0, "#48cae4"], [.5, "#90e0ef"], [1, "#0096c7"]], "linearGradient", {x1: 0, y1: 0, x2: 1, y2: 0}), "stroke-width": 6}), cs);
  el("ellipse", xA({cx: 0, cy: -140, rx: 80, ry: 18, fill: "#ced4da", "stroke-width": 5}), cs); el("rect", {x: -76, y: -60, width: 152, height: 70, fill: "#fff", opacity: .85}, cs); xT(cs, 0, -12, "COLD", 34, "#0077b6", {class: ""});
  s.beads = mwDots(cs, 46, {sd: 7, r: 7, col: "#e0fbfc", edge: "#0077b6"}); emo(s.can.c, 175, -100, 50, "🌡️");
  s.canL = g19Label(s.can, "water droplets appear!", "#0077b6", 34);
  s.cloud = nG(st); s.cloudIn = nG(s.cloud); xBg(s.cloudIn, xGrad([[0, "#5f87b0"], [.7, "#b7cde0"], [1, "#e6ecf1"]]));   // OUTSIDE: the towering cloud over Singapore
  el("rect", {x: -700, y: 820, width: 3300, height: 400, fill: "#74c69d"}, s.cloudIn); const R2 = mwR(31); for (let i = 0; i < 22; i++) tf(vBlock(s.cloudIn, 40 + R2() * 30, 80 + R2() * 90, "#f1e3c8", "#e07a5f", {void: false, sw: 2}), `translate(${-200 + i * 95} 830)`);
  s.tower = nG(s.cloudIn); s.tw = []; const R3 = mwR(13);   // a towering cumulus: lumps in an envelope that narrows upwards, grey undersides
  el("ellipse", {cx: 760, cy: 770, rx: 560, ry: 70, fill: "#b9c6d3"}, s.tower);
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i < 46; i++) { const h = R3(), y = 760 - h * 700, half = 470 * (1 - .62 * h) * (.75 + .25 * Math.sin(h * 9)), x = 760 + (R3() - .5) * 2 * half * .8, r = (150 - 70 * h) * (.7 + .5 * R3());
    const e = nG(s.tower); el("circle", {r, fill: pass ? (y > 600 ? "#eef2f6" : "#ffffff") : "#b8c5d3", transform: pass ? "" : `translate(${r * .12} ${r * .18})`}, e); e.x = x; e.y = y; s.tw.push(e); }
  s.us = mwGlint(s.cloudIn, 46); s.usL = g19Label(s.cloudIn, "you are here", "#e85d04", 36); s.cl2 = g19Label(s.cloudIn, "a cloud: millions of tiny water droplets", "#0077b6", 38);
  s.run = t => { const t0 = SC.mwRise.t0, tA = mT0("j5a"), tUp = mA("j5a", "up", .3), tCo = mA("j5a", "cold", .3), tB = mA("j5b", "think", .4), tCa = mA("j5c", "drops", .3), tPd = mA("j5d", "drops", .2), tRe = mA("j5d", "reflection", .3),
      tCn = mA("j5e", "condensation", .3), tTh = mA("j5e", "thousands", .3), tCl = mA("j5e", "cloud", .5);
    const rise = ease(ramp(t, t0 + 1.0, tUp + 1.5)), up = Math.max(0, t - tUp) * 140;   // we climb: the coast slides down, then cloud wisps stream down past us
    const C = mwCam(t, {amp: 1.2, roll: 1.8 * Math.sin(t * .7), z: 1});
    mwLay(s.far, C, .35); mwLay(s.bl, C, 1); mwLay(s.near, C, 1.7);
    tf(s.fw, `translate(0 ${f1(lerp(-40, 520, rise))}) translate(810 480) scale(${(lerp(1, 1.25, ease(ramp(t, t0, tA)))).toFixed(3)}) translate(-810 -480)`); tf(s.sun, "translate(1300 -60)");
    op(s.fw, 1 - ramp(t, tB, tB + 2.5) * .35);
    const ks = ramp(t, t0 + .6, tUp) * (1 - ramp(t, tPd, tPd + 1.2)); op(s.streams, ks); s.st.forEach((e, i) => set(e, "stroke-dashoffset", f1(-t * (260 + i * 9))));
    mwPop(s.lw[0], 120, 620, t, t0 + .9); mwPop(s.lw[1], 1500, 620, t, t0 + 1.1); s.lw.forEach(e => op(e, ramp(t, t0 + .9, t0 + 1.2) * (1 - ramp(t, tUp + .4, tUp + .9))));
    mwPop(s.up, 810, 120, t, tA + .1); op(s.up, ramp(t, tA, tA + .2) * (1 - ramp(t, tB - .3, tB)));
    op(s.mist, ramp(t, tUp, tUp + 1.5) * (1 - .5 * ramp(t, tTh, tTh + 1))); s.mist.run(t, 1.1 * (1 - .8 * ramp(t, tPd, tPd + 2)));
    // the buddies: water vapour (dotted drops) until Pip's line, then their dots pull together into round drops again
    const kc = ease(ramp(t, tPd - .5, tPd + 1.0)), kz = ease(ramp(t, tRe - .3, tRe + .6)) * (1 - ease(ramp(t, tCn - .4, tCn + .4)));
    const pos = {basil: [200, 520], momo: [620, 740], pip: [1340, 560]}, back = ease(ramp(t, tTh, tCl + .3));
    Object.entries(s.B).forEach(([w, b], i) => { let [x, y] = pos[w]; if (w === "pip") { x = lerp(x, 1180, kz); y = lerp(y, 470, kz); }
      x = lerp(x, 810 + (x - 810) * .15, back); y = lerp(y, 480 + (y - 480) * .15, back);
      b.run(t, x + 12 * Math.sin(t * .9 + i), y + 16 * Math.sin(t * 1.3 + i * 2) - 20 * ramp(t, tUp, tUp + 1), {vap: 1 - kc, dots: (1 - kc) + .7 * Math.sin(Math.PI * kc), pull: kc, k: (w === "pip" ? 1 + .45 * kz : 1) * (1 - .82 * back), mirror: w === "pip" ? kz : 0}); });
    s.bk.run(t, 270, .35, .6 * (1 - back));
    s.lens.run(t, {vap: 1 - kc, dots: (1 - kc) + .6 * Math.sin(Math.PI * kc), frost: ramp(t, tCo - .2, tCo + .8) * (1 - .6 * ramp(t, tTh, tCl)), op: 1 - back});
    // the cold can
    s.can.run(t, 900, 300, mA("j5b", "cold", .3) - .1, mT1("j5c") + .6, .95);
    s.beads.run(t, (q) => { const at = tCa - 1.2 + q.a * 1.6, k = ramp(t, at, at + .5); if (k <= 0) return null; const tr = q.b > .7 ? Math.max(0, t - at - .6) * 40 * q.c : 0;
      return [-64 + q.c * 128, -120 + q.d * 210 + Math.min(tr, 60), k * (.6 + .6 * q.b)]; });
    mwPop(s.canL, 0, 280, t, tCa + .2, 1);
    // thousands of tiny drops fill the air (the cloud from inside), then the pull back: we are one sparkle in a towering cloud
    const kf = ramp(t, tTh - .2, tTh + .8);
    s.field.run(t, (q) => { if (kf <= .01) return null; const j = mwJig(q, t, 6); return [-150 + q.a * 1920 + j[0], -60 + q.b * 1080 + j[1] + ((t * 20 * q.c) % 40), kf * (.5 + q.d) * (1 - .5 * back)]; });
    const zo = ease(ramp(t, tTh + .2, tCl + .6)); op(s.cloud, ramp(t, tTh + .1, tTh + .6));
    const zs = lerp(2.6, 1, zo); tf(s.cloudIn, `translate(810 480) scale(${zs.toFixed(3)}) translate(-760 -420)`); op(s.cloudIn, ramp(zo, 0, .35)); s.tw.forEach((e, i) => tf(e, `translate(${(e.x + 8 * Math.sin(t * .5 + i)).toFixed(1)} ${e.y}) scale(${(1 + .03 * Math.sin(t * .7 + i)).toFixed(3)})`));
    mwGlintRun(s.us, 760, 430, t, 1, 1.5); mwPop(s.usL, 760, 345, t, tCl + .2, .9); mwPop(s.cl2, 810, 900 - 60, t, tCl + .6, .9); };
  return s; })();

/* ---------- a merge: a small drop flies in and joins a big one (a bridge forms, the small one is swallowed, the big one wobbles) ---------- */
function mwSmall(p, r) { const g = nG(p), D = mwDefs(); g.r = r; g.br = el("path", {fill: "#d7f3fb", opacity: .7}, p);
  el("circle", {r, fill: "#bde9f7", "fill-opacity": .45}, g); el("circle", {r, fill: D.glass}, g); el("circle", {r, fill: "none", stroke: "#fff", "stroke-width": 3, opacity: .9}, g);
  el("ellipse", {cx: -r * .38, cy: -r * .45, rx: r * .28, ry: r * .12, fill: "#fff", opacity: .9, transform: `rotate(-35 ${-r * .38} ${-r * .45})`}, g); return g; }
/* the small drop at local time u (-1.. 0 flying in, 0..1 joining) next to a big drop at (X, Y) of radius RB, coming from angle a */
function mwSmallRun(g, u, X, Y, RB, a, t) { if (u < -1 || u > 1) { op(g, 0); set(g.br, "d", ""); return; }
  const r = g.r, dd = RB + r * .9, far = dd + 700;
  if (u < 0) { const k = 1 + u, e = 1 - Math.pow(1 - k, 2), dist = lerp(far, dd, e), aa = a + .6 * (1 - k); tf(g, `translate(${f1(X + Math.cos(aa) * dist)} ${f1(Y + Math.sin(aa) * dist)})`); op(g, ramp(k, 0, .2)); set(g.br, "d", ""); return; }
  const k = ease(u), dist = lerp(dd, RB * .4, k), rr = r * (1 - k), cx = X + Math.cos(a) * dist, cy = Y + Math.sin(a) * dist;
  tf(g, `translate(${f1(cx)} ${f1(cy)}) scale(${(1 - k).toFixed(3)})`); op(g, 1);
  const nx = -Math.sin(a), ny = Math.cos(a), w = Math.min(rr, RB) * .9 * Math.sin(Math.PI * Math.min(1, u * 1.4)), bx = X + Math.cos(a) * (RB * .85), by = Y + Math.sin(a) * (RB * .85);
  set(g.br, "d", u > .95 ? "" : `M${f1(bx + nx * w * 1.6)} ${f1(by + ny * w * 1.6)} Q${f1((bx + cx) / 2 + nx * w * .6)} ${f1((by + cy) / 2 + ny * w * .6)} ${f1(cx + nx * rr)} ${f1(cy + ny * rr)} L${f1(cx - nx * rr)} ${f1(cy - ny * rr)} Q${f1((bx + cx) / 2 - nx * w * .6)} ${f1((by + cy) / 2 - ny * w * .6)} ${f1(bx - nx * w * 1.6)} ${f1(by - ny * w * 1.6)} Z`); }

/* ======================================================================================================================
   mwFall (j6, j7a-j7c): inside the cloud: misty light, god-rays, droplets drifting. Small drops bump into the buddies' drops and stick (the first
   merge in slow motion; a soft plink each time); the drops swell and sag (Basil: heavier). Heart: too heavy to float? Pip: we fall! The cloud
   floor drops away and we fall with the rain towards an HDB roof in Bidadari (a real map, URA outline). */
S.mwFall = (() => { const s = scene("mwFall", "#8d99ae", "#cbd5e1"), st = xWhole(s), M = GEO21.SG, D = mwDefs();
  s.far = nG(st); s.cin = nG(s.far); xBg(s.cin, xGrad([[0, "#9db0c4"], [.5, "#d5dee8"], [1, "#b4c3d3"]])); s.rays = mwRays(s.cin, -60, -260, 8, 41);
  s.mist = pMist(s.cin, 24, "#f4f7fa", 71); s.fd = mwDots(s.cin, 160, {sd: 13, r: 8, col: "#eef9fd", edge: "#7fb3cf"});
  s.down = nG(s.far); xBg(s.down, xGrad([[0, "#a3b2c2"], [1, "#c9d3dd"]])); s.roofs = nG(s.down); const R = mwR(77);
  for (let i = 0; i < 30; i++) { const g = nG(s.roofs), x = -500 + (i % 6) * 420 + R() * 60, y = -420 + Math.floor(i / 6) * 420 + R() * 60, w = 230 + R() * 90, h = 120 + R() * 40;
    el("rect", xA({x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 6, fill: ["#e9edc9", "#f1e3c8", "#dde5b6"][i % 3], "stroke-width": 4}), g); el("rect", {x: x - w / 2 + 12, y: y - h / 2 + 12, width: w - 24, height: h - 24, fill: "#adb5bd", opacity: .5}, g);
    el("rect", xA({x: x - 30, y: y - 25, width: 60, height: 50, rx: 4, fill: "#ced4da", "stroke-width": 3}), g); }
  for (let i = 0; i < 7; i++) el("rect", {x: -700, y: -210 + i * 420, width: 3300, height: 50, fill: "#6c757d", opacity: .5}, s.roofs);
  for (let i = 0; i < 6; i++) el("circle", {cx: -280 + i * 420, cy: 0 + (i % 2) * 420, r: 70, fill: "#52b788", stroke: INK, "stroke-width": 4}, s.roofs);
  s.cfloor = nG(s.far); for (let i = 0; i < 14; i++) el("ellipse", {cx: -300 + i * 160, cy: 1060 + (i % 3) * 50, rx: 300, ry: 170, fill: D.mist}, s.cfloor);
  s.rain = vRain(s.far, 110, 15, "#e0fbfc", 6);
  s.bl = nG(st); s.sm = []; s.B = mwBuds(s.bl, 118); mwRefl(s.B, "#c6d2de", "#dde6ee", "#f4f7fa");
  s.near = nG(st); s.bk = mwBokeh(s.near, 16, 45); s.lens = mwLens(nG(st)); s.ui = nG(st);
  for (let i = 0; i < 9; i++) s.sm.push(mwSmall(s.bl, 34 + (i % 3) * 8));
  s.map = mwCard(s.ui, 600, 400, {fill: "#4ea8de", head: "📍 BIDADARI · A REAL MAP", hcol: "#3a86ff", hfs: 28}); const mg = nG(s.map.c, {transform: "scale(.36) translate(-940 -470)"});
  el("path", {d: M.land, fill: "#b7e4c7", stroke: INK, "stroke-width": 5}, mg); el("path", {d: M.tekong, fill: "#b7e4c7", stroke: INK, "stroke-width": 5}, mg);
  s.mpin = g19Pin(mg, "#e63946", 2.4); tf(s.mpin, `translate(${M.bidadari[0]} ${M.bidadari[1]})`); s.mlab = g19Label(s.map, "Bidadari", INK, 38);
    s.run = t => { const t0 = SC.mwFall.t0, tA = mT0("j7a"), tH = mA("j7a", "heavier", .4), tQ = mT0("j7b"), tF = mA("j7c", "fall", .3), tRn = mA("j7c", "rain#2", .6), tE = SC.mwFall.t1;
    const sm1 = t0 + .7, sm2 = t0 + 2.2, T = mwWarp(t, sm1, sm2, .3);      // the first merge in slow motion
    const fall = ease(ramp(t, tF - .2, tF + 1.4));
    const C = mwCam(T, {amp: 1.1, roll: 1.4 * Math.sin(T * .6), shake: [[tF, 10, .5]]});
    mwLay(s.far, C, .35); mwLay(s.bl, C, 1); mwLay(s.near, C, 1.7);
    // inside the cloud; on "fall" the cloud rushes up and away and the city opens below
    tf(s.cin, `translate(0 ${f1(-1400 * fall)})`); op(s.cin, 1 - ramp(t, tF + .6, tF + 1.4)); s.rays.run(T, .9); s.mist.run(T, .25 - 3.5 * fall);
    s.fd.run(T, (q) => { const j = mwJig(q, T, 8); return [-150 + q.a * 1920 + j[0] + 20 * Math.sin(T * .3 + q.b * 9), -60 + ((q.b * 1080 + T * 12 * q.c) % 1080) + j[1], .5 + q.d]; });
    tf(s.cfloor, `translate(0 ${f1(lerp(0, -1700, fall))})`); op(s.cfloor, 1 - ramp(t, tF + .8, tF + 1.6));
    const zr = lerp(.45, 1.5, ease(ramp(t, tF, tE + .6))); tf(s.down, `translate(810 480) scale(${zr.toFixed(3)}) rotate(${f1(4 * Math.sin(t * .4))}) translate(-810 -480)`); op(s.down, ramp(t, tF - .1, tF + .5));
    s.rain.run(t, .05, .35 + .2 * fall, fall * .9);
    // the merges: plinks at these times (amb21m.py uses the same rule: the first one is at sm1 + .45 s of the slow clock)
    const pos = {basil: [230, 520], momo: [700, 700], pip: [1330, 520]}, who = ["basil", "momo", "pip"];
    const MG = [[sm1 + .45, 0, -2.4], [tA + .3, 1, -.6], [tA + 1.3, 2, 3.6], [tA + 2.2, 0, -.3], [tH - .2, 1, -2.6], [tQ + .1, 2, -1.9], [tQ + 1.0, 0, 3.4], [tQ + 1.8, 1, .5], [tQ + 2.4, 2, -2.9]];
    const grow = {basil: 0, momo: 0, pip: 0}, kick = {basil: 0, momo: 0, pip: 0};
    MG.forEach(([at, b, a]) => { const w = who[b]; grow[w] += ramp(t, at, at + .5); if (t > at) kick[w] += Math.exp(-(t - at) * 4) * Math.sin((t - at) * 18); });
    const P = {};
    who.forEach((w, i) => { const [x, y] = pos[w], g = grow[w], Rn = 118 * (1 + .09 * g), sag = 10 * g + 26 * ramp(t, tQ, tF);
      const X = x + 14 * Math.sin(T * .8 + i) + (fall ? (810 - x) * .12 * fall : 0), Y = y + 14 * Math.sin(T * 1.1 + i) + sag - 40 * fall;
      P[w] = [X, Y, Rn]; s.B[w].run(T, X, Y, {R: Rn, squash: .06 * kick[w] + .05 * fall, refl: 1}); });
    MG.forEach(([at, b, a], i) => { const w = who[b], [X, Y, Rn] = P[w], d = i === 0 ? (T - mwWarp(at, sm1, sm2, .3)) / .9 : (t - at) / .55; mwSmallRun(s.sm[i], d, X, Y, Rn, a, t); });
    s.bk.run(T, fall > .5 ? 270 : 300, .15 + .9 * fall, .5 + .4 * fall);
    s.lens.run(T, {}); mwRefl(s.B, mix("#c6d2de", "#6c7a89", fall), mix("#dde6ee", "#a3b2c2", fall), "#f4f7fa");
    s.map.run(t, 1160, 240, mA("j7c", "raining", .3), tE + .6, .8); mwPop(s.mlab, 0, 140, t, mA("j7c", "raining", .3) + .3, .9); };
  return s; })();

/* ---------- the crown splash on the roof, seen from low down (u 0..1 of the splash's own clock) ---------- */
function mwCrown(p) { const g = nG(p); g.back = el("path", {fill: "#bde9f7", opacity: .75, stroke: "#ffffff", "stroke-width": 4}, g); g.pool = el("ellipse", {fill: "#90e0ef", opacity: .55}, g);
  g.front = el("path", {fill: "#caf0f8", opacity: .8, stroke: "#ffffff", "stroke-width": 5}, g); g.jet = el("path", {fill: "#caf0f8", stroke: "#fff", "stroke-width": 4, opacity: .9}, g);
  g.dr = mwDots(g, 48, {sd: 61, r: 10, col: "#e0fbfc", edge: "#48cae4"}); g.ring = el("ellipse", {fill: "none", stroke: "#fff", "stroke-width": 6}, g);
  g.run = (u, X, Y) => { if (u <= 0 || u > 1.6) { op(g, 0); return; } op(g, 1 - ramp(u, 1.3, 1.6)); const r = 60 + 340 * Math.pow(Math.min(u, 1), .6), h = 300 * Math.sin(Math.PI * Math.min(1, u * 1.05)) ** .8, n = 16;
    const edge = (a0, a1) => { let d = ""; for (let i = 0; i <= 32; i++) { const a = a0 + (a1 - a0) * i / 32, sp = 1 + .22 * Math.max(0, Math.sin(a * n)) ** 3; const x = X + Math.cos(a) * r * (1 + .08 * sp), y = Y + .3 * Math.sin(a) * r - h * sp; d += (i ? " L" : "M") + f1(x) + " " + f1(y); }
      for (let i = 32; i >= 0; i--) { const a = a0 + (a1 - a0) * i / 32; d += ` L${f1(X + Math.cos(a) * r * .92)} ${f1(Y + .3 * Math.sin(a) * r * .92)}`; } return d + " Z"; };
    set(g.back, "d", edge(Math.PI, 2 * Math.PI)); set(g.front, "d", edge(0, Math.PI)); set(g.pool, "cx", X); set(g.pool, "cy", Y); set(g.pool, "rx", r * .95); set(g.pool, "ry", r * .29);
    const ku = ramp(u, .45, .7) * (1 - ramp(u, 1.05, 1.35)), jh = 320 * ku; set(g.jet, "d", ku < .02 ? "" : `M${X - 26} ${Y} Q${X - 14} ${Y - jh * .6} ${X} ${Y - jh} Q${X + 14} ${Y - jh * .6} ${X + 26} ${Y} Z`);
    set(g.ring, "cx", X); set(g.ring, "cy", Y); set(g.ring, "rx", r * 1.5 * u); set(g.ring, "ry", r * .45 * u); op(g.ring, .8 * (1 - ramp(u, .3, 1.2)));
    g.dr.run(u, (q) => { const a = q.a * Math.PI * 2, v0 = .5 + q.b * .7, uu = u - .15 - q.c * .15; if (uu < 0) return null;
      return [X + Math.cos(a) * (r * .9 + uu * 420 * v0), Y + .3 * Math.sin(a) * r - h * 1.15 - uu * 700 * v0 + uu * uu * 1300, 1 - ramp(u, 1.2, 1.5)]; }); };
  return g; }
/* caustics: the bright net of light on a floor under moving water, in perspective (vanishing point VPX, VPY; floor from y0 down) */
function mwCaustic(p, n = 13) { const g = nG(p); g.L = []; for (let i = 0; i < 2 * n; i++) g.L.push(el("path", {fill: "none", stroke: "#e9fbff", "stroke-width": 5, "stroke-linecap": "round", opacity: .5}, g));
  g.run = (t, vx, vy, w0, y0, y1, sp = 1, k = 1) => { const proj = (u, z) => { const y = vy + (y1 - vy) / z; return [vx + u * w0 * (y - vy) / (y1 - vy), y]; };
    g.L.forEach((e, i) => { let d = ""; if (i < n) { const u0 = (i / (n - 1) - .5) * 2.2; for (let j = 0; j <= 18; j++) { const z = 1 + j * .45, zz = z + ((t * sp) % .9), u = u0 + .09 * Math.sin(zz * 3.1 + i * 1.7 + t * 1.6); const [x, y] = proj(u, z); if (y < y0) break; d += (d ? " L" : "M") + f1(x) + " " + f1(y); } }
      else { const zi = 1 + ((i - n) * .62 + t * sp * .9) % (n * .62); for (let j = 0; j <= 16; j++) { const u = (j / 16 - .5) * 2.4, zz = zi + .12 * Math.sin(u * 5 + t * 2.1 + i); const [x, y] = proj(u, zz); if (y < y0) continue; d += (d ? " L" : "M") + f1(x) + " " + f1(y); } }
      set(e, "d", d); op(e, k * (.35 + .25 * Math.sin(t * 2.3 + i))); }); };
  return g; }

/* ======================================================================================================================
   mwDrain (j8, j9a-j9d): SPLAT on the roof (a short shake; the crown splash in slow motion, the buddies' drops thrown up out of it), down the
   rainwater pipe, into the roadside drain. Racing along: caustic light rippling on the floor under us; Heart: read the signs; Basil reads them
   as they flash past (PELTON CANAL, KALLANG RIVER) and the channel widens; a map card draws the real route (URA outline); Pip: downhill, to
   Marina Reservoir, which opens out calm. */
S.mwDrain = (() => { const s = scene("mwDrain", "#6c757d", "#adb5bd"), st = xWhole(s), Z = GEO21.SGZ;
  s.far = nG(st);
  s.roof = nG(s.far); xBg(s.roof, xGrad([[0, "#9aa8b8"], [.34, "#c3ccd6"], [.36, "#bfb7a6"], [1, "#8d8574"]])); s.tiles = nG(s.roof);
  for (let j = 0; j < 9; j++) { const y = 360 + Math.pow(j / 8, 1.8) * 700; el("path", {d: `M-700 ${f1(y)} H2600`, stroke: "#7d7565", "stroke-width": 2 + j * .6}, s.tiles); }
  for (let i = -12; i <= 12; i++) el("path", {d: `M${810 + i * 30} 350 L${810 + i * 260} 1100`, stroke: "#7d7565", "stroke-width": 3}, s.tiles);
  s.rainR = vRain(s.roof, 80, 23, "#e0fbfc", 5); s.crown = mwCrown(s.roof);
  s.pipe = nG(s.far); xBg(s.pipe, "#343a40"); s.tun = tunnelG(s.pipe, 10, (e, i) => { el("circle", {r: 300, fill: "none", stroke: i % 2 ? "#6c757d" : "#868e96", "stroke-width": 70}, e); el("circle", {r: 335, fill: "none", stroke: INK, "stroke-width": 6}, e); });
  s.pw = el("circle", {cx: 810, cy: 480, r: 70, fill: "#90e0ef", opacity: .9}, s.pipe);
  // the channel: a U-drain that widens into a canal, then a river: walls from the vanishing point; the floor seen through clear water
  s.ch = nG(s.far); s.sky = xBg(s.ch, xGrad([[0, "#9aa8b8"], [1, "#dfe6ee"]])); s.blocks = nG(s.ch); const R = mwR(8);
  for (let i = 0; i < 10; i++) { const b = vBlock(s.blocks, 120 + R() * 80, 200 + R() * 160, i % 2 ? "#f1e3c8" : "#e9edc9", i % 3 ? "#e07a5f" : "#3d5a80", {void: false, sw: 3}); tf(b, `translate(${(i < 5 ? -200 + i * 170 : 1180 + (i - 5) * 170)} 330)`); }
  s.grassL = el("path", {fill: "#74c69d"}, s.ch); s.grassR = el("path", {fill: "#74c69d"}, s.ch);
  s.wallL = el("path", {fill: "#bfc5c9", stroke: INK, "stroke-width": 4}, s.ch); s.wallR = el("path", {fill: "#9aa3a8", stroke: INK, "stroke-width": 4}, s.ch);
  s.seams = []; for (let i = 0; i < 10; i++) s.seams.push(el("path", {fill: "none", stroke: "#6c757d", "stroke-width": 5}, s.ch));
  s.floor = el("path", {fill: "#8fa9a3"}, s.ch); s.caus = mwCaustic(s.ch, 12); s.water = el("path", {fill: xGrad([[0, "#48cae4", .55], [1, "#0096c7", .35]])}, s.ch);
  s.flow = []; for (let i = 0; i < 22; i++) s.flow.push(el("path", {stroke: "#e0fbfc", "stroke-width": 6, "stroke-linecap": "round", opacity: .8}, s.ch));
  s.signs = [["PELTON CANAL", -1], ["KALLANG RIVER", -1]].map(([n, side]) => { const g = nG(s.ch); el("rect", xA({x: -220, y: -64, width: 440, height: 128, rx: 14, fill: "#1d3557", "stroke-width": 6}), g); el("rect", {x: -206, y: -50, width: 412, height: 100, rx: 8, fill: "none", stroke: "#fff", "stroke-width": 3}, g);
    xT(g, 0, 17, n, 50, "#fff", {class: ""}); el("rect", {x: -10, y: 64, width: 20, height: 140, fill: "#495057"}, g); g.side = side; return g; });
  s.res = nG(s.far); xBg(s.res, xGrad([[0, "#9fb7cf"], [.45, "#dfe8f1"], [.47, "#48cae4"], [1, "#0b6fa8"]])); skyline(s.res, 200, 450, "#7d8fa3"); skyline(s.res, 800, 455, "#94a6ba");
  s.resW = pWaves(s.res, 452, 8, "#48cae4", "#0b6fa8"); s.resG = mwGlitter(s.res, 18, 7);
  s.bl = nG(st); s.B = mwBuds(s.bl, 112); s.near = nG(st); s.bk = mwBokeh(s.near, 16, 35); s.lens = mwLens(nG(st));
  s.ui = nG(st); s.splat = xWord(s.ui, "SPLAT!", "#90e0ef", 120);
  s.map = mwCard(s.ui, 470, 720, {fill: "#4ea8de", head: "A REAL MAP", hcol: "#3a86ff", hfs: 28}); s.mg = nG(s.map.c);
  el("path", {d: Z.land, fill: "#d8f3dc", stroke: INK, "stroke-width": 4}, s.mg); el("path", {d: Z.lakes, fill: "#4ea8de", stroke: INK, "stroke-width": 4}, s.mg);
  const line = (P, w, c) => el("path", {d: "M" + P.map(q => q.join(" ")).join(" L"), fill: "none", stroke: c, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round"}, s.mg);
  s.lp = [line(Z.pelton, 22, INK), line(Z.pelton, 14, "#48cae4")]; s.lk = [line(Z.kallang.slice(2), 28, INK), line(Z.kallang.slice(2), 20, "#48cae4")];
  s.mYou = nG(s.mg); el("circle", {r: 22, fill: "none", stroke: xYou, "stroke-width": 9}, s.mYou); el("circle", {r: 9, fill: "#90e0ef", stroke: "#023e8a", "stroke-width": 3}, s.mYou);
  s.ml = [["Bidadari", Z.lake, 0, -50], ["Pelton Canal", Z.pelton[3], 150, 0], ["Kallang River", Z.kallang[5], 150, 40], ["Marina Reservoir", Z.marina, 10, 60]].map(([n, q, dx, dy]) => { const g = g19Label(s.mg, n, INK, 46); g.q = [q[0] + dx, q[1] + dy]; return g; });
  s.card = povCard17(s.ui, "📍 MARINA RESERVOIR");
  s.run = t => { const t0 = SC.mwDrain.t0, j8 = xSeg("j8"), a8 = j8 ? j8.t0 : t0, tI = a8 + .35, tS0 = tI, tS1 = a8 + 2.0, T = mwWarp(t, tS0, tS1, .28);
    const tPipe = a8 + 2.25, tDr = a8 + 2.95, tP = mA("j9c", "pelton", .3), tK = mA("j9c", "kallang", .3), tWd = mA("j9c", "wider", .3), tSig = mT0("j9b"), tR = mA("j9d", "downhill", .2), tM = mA("j9d", "marina", .4), tE = SC.mwDrain.t1;
    xVis(s.roof, t < tPipe); xVis(s.pipe, xIn(t, tPipe, tDr)); xVis(s.ch, xIn(t, tDr, tR + .6)); op(s.res, ramp(t, tR - .2, tR + .6)); xVis(s.res, t > tR - .2);
    const C = mwCam(T, {amp: 1.3, roll: 2 * Math.sin(t * .9), shake: [[tI, 26, .8]]});
    mwLay(s.far, C, .35); mwLay(s.bl, C, 1); mwLay(s.near, C, 1.7);
    // the roof rushes up, then the crown splash in slow motion
    const zr = lerp(.6, 1, ease(ramp(t, t0 - .6, tI))); tf(s.tiles, `translate(810 600) scale(${zr.toFixed(3)}) translate(-810 -600)`); s.rainR.run(T, .05, 1.4, .8);
    s.crown.run((T - tS0) / 1.2, 810, 640); xWordRun(s.splat, 810, 200, t, tI, 1.4, -6);
    runTunnel(s.tun, (t - tPipe) * 2.4, 420); s.tun.forEach(o => tf(o.e, o.e.getAttribute("transform").replace(/translate\([^)]*\)/, "translate(810 480)")));
    // the channel widens: drain (w 0) -> canal (1) -> river (2)
    const wv = ease(ramp(t, tP - .3, tP + 1.2)) + ease(ramp(t, tK - .2, tWd + .8)), VX = 810, VY = 300, hw = lerp(300, 1100, wv / 2), wallH = lerp(500, 90, Math.min(1, wv)), yb = 1100;
    const bank = lerp(0, 600, Math.min(1, wv)) + 500 * Math.max(0, wv - 1);
    set(s.wallL, "d", `M${VX} ${VY} L${VX - hw - bank} ${yb} L${-900} ${yb} L${-900} ${f1(VY - wallH)} Z`); set(s.wallR, "d", `M${VX} ${VY} L${VX + hw + bank} ${yb} L2600 ${yb} L2600 ${f1(VY - wallH)} Z`);
    set(s.grassL, "d", `M-900 ${f1(VY - wallH - 20)} L${VX} ${VY - 4} L-900 ${f1(VY + 60)} Z`); set(s.grassR, "d", `M2600 ${f1(VY - wallH - 20)} L${VX} ${VY - 4} L2600 ${f1(VY + 60)} Z`);
    op(s.blocks, ramp(wv, .3, 1)); set(s.floor, "d", `M${VX} ${VY} L${VX - hw} ${yb} H${VX + hw} Z`); set(s.water, "d", `M${VX} ${VY} L${VX - hw} ${yb} H${VX + hw} Z`);
    s.caus.run(t, VX, VY, hw, VY + 6, yb, 1.1, .9); const sp = 1.5 - .4 * wv;
    s.seams.forEach((e, i) => { const z = ((i / 10 + t * sp * .45) % 1), k = Math.pow(z, 2.4) * 2.2; set(e, "d", `M${f1(VX - (hw + bank) * k * 1.2)} ${f1(VY + (yb - VY) * k * .3 - 300 * k)} L${f1(VX - (hw + bank) * k)} ${f1(VY + (yb - VY) * k)} M${f1(VX + (hw + bank) * k * 1.2)} ${f1(VY + (yb - VY) * k * .3 - 300 * k)} L${f1(VX + (hw + bank) * k)} ${f1(VY + (yb - VY) * k)}`); op(e, clamp(z * 4) * (1 - ramp(wv, .8, 1.4))); });
    s.flow.forEach((e, i) => { const z = ((i / 22 + t * sp * .6) % 1), k = Math.pow(z, 2), x = VX + ((i * 97) % 600 - 300) / 300 * hw * k, y = VY + (yb - VY) * k; set(e, "d", `M${f1(x)} ${f1(y)} L${f1(x + (x - VX) * .08)} ${f1(y + 60 * k + 8)}`); op(e, clamp(z * 3) * .8); });
    // the signs flash past on Basil's words
    s.signs.forEach((g, i) => { const at = i ? tK - 1.2 : tP - 1.2, z = (t - at) / 2.0; if (z < 0 || z > 1 || t < tSig) { op(g, 0); return; } const k = .35 + 1.3 * Math.pow(z, 1.5), x = VX + g.side * (160 + 700 * z * z), y = VY - 60 - 140 * z;   /* slower, bigger: readable */
      tf(g, `translate(${f1(x)} ${f1(y)}) scale(${k.toFixed(3)})`); op(g, ramp(z, 0, .15) * (1 - ramp(z, .85, 1)) * (i ? 1 : 1 - ramp(t, tK - 1.3, tK - .9))); });
    s.resW.run(t, .05, .5); s.resG.run(t, 1100, 452, .9, 400, 500);
    // the buddies ride the flow beside us (thrown up out of the crown first)
    const pos = {basil: [170, 560], momo: [450, 760], pip: [760, 780]}, ord = ["basil", "momo", "pip"];
    ord.forEach((w, i) => { let [x, y] = pos[w]; const u = (T - tS0) / 1.2, ax = [-1, -.3, 1][i];
      if (t < tPipe) { if (u < .2) { op(s.B[w], 0); return; } const uu = Math.max(0, u - .2); x = 810 + ax * 520 * uu + (x - 810) * 0; y = 560 - 900 * uu + 1100 * uu * uu; x = lerp(810 + ax * 520 * uu, x, 0); }
      else if (t < tDr) { op(s.B[w], 0); return; }
      const bob = 12 * Math.sin(t * 2.2 + i), cal = ramp(t, tR, tR + 1.5);
      s.B[w].run(T, x + 10 * Math.sin(t * 1.3 + i), y + bob + (t >= tDr ? 0 : 0), {R: 106, spin: t < tPipe ? 300 * (u - .2) * ax : 6 * Math.sin(t * 3 + i) * (1 - cal), k: t < tPipe ? .8 : 1, op: t < tPipe ? ramp(u, .2, .4) : ramp(t, tDr, tDr + .3)}); });
    mwRefl(s.B, t < tPipe ? "#8d8574" : "#5f9fb8", "#a9c1cf", "#dfe6ee");
    s.bk.run(T, t < tDr ? 90 : 105, t < tDr ? .4 : .5 * (1 - ramp(t, tR, tR + 1)), t < tPipe ? .5 : .8);
    s.lens.run(T, {op: t < tPipe ? .8 : 1});
    // the map: the line grows Pelton Canal -> Kallang River -> Marina Reservoir on Basil's and Pip's words
    const tm = tSig, kp = ramp(t, tP - .2, tP + .8), kk = ramp(t, tK - .2, tM + .3);
    s.map.run(t, 1180, 440, tm, tE + .6, .93); const cz = Z.lake, cw = [lerp(cz[0], 820, ease(kk)), lerp(cz[1] + 260, 520, ease(kk))]; tf(s.mg, `scale(.52) translate(${f1(-cw[0])} ${f1(-cw[1])})`);
    [s.lp, s.lk].forEach((L2, i) => L2.forEach(e => { let len = 1500; try { len = e.getTotalLength(); } catch (x) {} set(e, "stroke-dasharray", `${f1(len * (i ? kk : kp))} ${f1(len + 9)}`); }));
    const route = Z.pelton.concat(Z.kallang.slice(3)), kr = (kp + kk) / 2, f = kr * (route.length - 1), ii = Math.min(route.length - 2, Math.floor(f)), r = f - ii;
    tf(s.mYou, `translate(${f1(lerp(route[ii][0], route[ii + 1][0], r))} ${f1(lerp(route[ii][1], route[ii + 1][1], r))}) scale(${(1 + .15 * Math.sin(t * 5)).toFixed(3)})`);
    s.ml.forEach((g, i) => { const at = [tm + .3, tP, tK, tM][i]; tf(g, `translate(${g.q[0]} ${g.q[1]}) scale(${(1.3 * Math.max(0, pop(t, at))).toFixed(3)})`); op(g, ramp(t, at - .05, at + .1)); });
    pCard(s.card, t, tM + .2, tE + .6, 190); };
  return s; })();

/* ======================================================================================================================
   mwBarrage (j10, j11a-j11f): resting on Marina Reservoir; the barrage wall ahead. Basil: a wall, the sea higher (OUTSIDE: Marina Barrage, the
   tide high against the gates); Heart: how can the extra water get out?; Pip: water can't flow uphill by itself: giant pumps (they start, a
   deep hum); Momo: at low tide the crest gates tilt down and the water spills over to the sea; Heart names it; Momo: we stay in the
   reservoir, one day someone's drinking water (our drop resting in the calm reservoir, the city reflected). */
S.mwBarrage = (() => { const s = scene("mwBarrage", "#a9bcd0", "#e0e7ef"), st = xWhole(s);
  s.far = nG(st); s.A = nG(s.far); xBg(s.A, xGrad([[0, "#8fb0cf"], [.42, "#e3eaf1"], [.44, "#48cae4"], [1, "#0b6fa8"]])); s.skyA = nG(s.A); skyline(s.skyA, 150, 430, "#7d8fa3"); skyline(s.skyA, 760, 436, "#94a6ba");
  s.refl = nG(s.A, {transform: "translate(0 872) scale(1 -1)", opacity: .25}); skyline(s.refl, 150, 430, "#0b4f8a"); skyline(s.refl, 760, 436, "#0b4f8a");
  s.wall = nG(s.A); el("rect", xA({x: -700, y: 400, width: 3300, height: 40, fill: "#ced4da", "stroke-width": 4}), s.wall); for (let i = 0; i < 9; i++) el("rect", xA({x: 80 + i * 170, y: 386, width: 110, height: 22, rx: 4, fill: "#6c757d", "stroke-width": 3}), s.wall);
  s.wA = pWaves(s.A, 440, 9, "#48cae4", "#0b6fa8"); s.gA = mwGlitter(s.A, 22, 9);
  s.O = nG(s.far); s.bar = vBarrage(s.O); s.rain = vRain(s.O, 60, 21, "#e0fbfc", 4);
  s.lRes = g19Label(s.O, "Marina Reservoir", "#0077b6", 38); s.lSea = g19Label(s.O, "the sea", "#023e8a", 38); s.lHi = g19Label(s.O, "high tide", "#3a0ca3", 36); s.lLo = g19Label(s.O, "low tide", "#0077b6", 36);
  s.lP = g19Label(s.O, "giant pumps push the water out", "#e85d04", 36); s.lG = g19Label(s.O, "crest gates tilt down: water flows out", "#0077b6", 36);
  s.bl = nG(st); s.B = mwBuds(s.bl, 112); mwRefl(s.B, "#0b6fa8", "#7fb3cf", "#e3eaf1"); s.near = nG(st); s.bk = mwBokeh(s.near, 12, 55); s.lens = mwLens(nG(st));
  s.ui = nG(st); s.card = povCard17(s.ui, "MARINA BARRAGE · 9 CREST GATES (PUB)");
  s.th = mwThought(s.ui, 300, 240, -170, 240); const gl = nG(s.th.c); el("path", xA({d: "M-55 -80 L55 -80 L42 80 Q0 92 -42 80 Z", fill: "#e0fbfc", "stroke-width": 5}), gl);
  s.gw = el("path", {d: "M-48 -20 L48 -20 L42 78 Q0 88 -42 78 Z", fill: "#90e0ef"}, gl); el("path", {d: "M-30 -64 L-36 60", stroke: "#fff", "stroke-width": 8, "stroke-linecap": "round", opacity: .8}, gl);
  s.run = t => { const t0 = SC.mwBarrage.t0, tW = mA("j11a", "wall", .2) - .2, tB = mT0("j11b"), tPu = mA("j11c", "pumps", .4), tLo = mA("j11d", "low", .4), tGt = mA("j11d", "gates", .4), tFl = mA("j11d", "flow", .4), tN = mA("j11e", "barrage", .3),
      tBk = mT0("j11f") - .2, tDw = mA("j11f", "drinking", .3), tE = SC.mwBarrage.t1;
    const out = t >= tW && t < tBk, C = mwCam(t, {amp: out ? .5 : 1, roll: out ? 0 : 1.2 * Math.sin(t * .7)});
    xVis(s.A, !out); xVis(s.O, out); mwLay(s.far, C, .35); mwLay(s.bl, C, 1); mwLay(s.near, C, 1.7);
    // first person on the reservoir: the wall comes closer; later, resting calm with the city reflected
    const kA = ease(ramp(t, t0, tW)), calm = ramp(t, tBk, tBk + 1.5); tf(s.wall, `translate(810 410) scale(${(lerp(.6, 1.3, kA) * (1 - calm) + .5 * calm).toFixed(3)}) translate(-810 -410)`); op(s.wall, 1 - calm);
    s.wA.run(t, .12 - .08 * calm, 1 - .6 * calm); s.gA.run(t, 1150, 440, 1, 360, 480);
    // outside: the barrage, the tide high; rain keeps the reservoir filling; pumps; then low tide and the gates
    const kR = ramp(t, tB, tPu), kLo = ease(ramp(t, tLo - .2, tLo + 1.4)), kG = ease(ramp(t, tGt - .2, tGt + 1.2)), kPu = ramp(t, tPu - .3, tPu + .8) * (1 - ramp(t, tLo - .3, tLo + .3));
    s.bar.set(t, {res: 520 - 30 * kR + 26 * ramp(t, tFl, tFl + 2.5), sea: lerp(470, 690, kLo), pump: kPu, gate: kG, spill: ramp(t, tGt + .5, tFl + .3)});
    tf(s.bar, `translate(810 480) scale(${(lerp(1.04, 1.12, ramp(t, tW, tBk))).toFixed(3)}) translate(-810 -480)`); s.rain.run(t, .15, 1.5, .8 * ramp(t, tB, tB + .6) * (1 - ramp(t, tGt, tGt + 1)));
    mwPop(s.lRes, 480, 650, t, tW + .3); mwPop(s.lSea, 1450, 820, t, tW + .5); mwPop(s.lHi, 1350, 430, t, mA("j11a", "higher", .3)); op(s.lHi, ramp(t, mA("j11a", "higher", .3) - .05, mA("j11a", "higher", .3) + .1) * (1 - ramp(t, tLo - .3, tLo)));
    mwPop(s.lLo, 1250, 640, t, tLo + .4); mwPop(s.lP, 1080, 150, t, tPu + .2); op(s.lP, ramp(t, tPu + .15, tPu + .3) * (1 - ramp(t, tLo - .4, tLo - .1)));
    mwPop(s.lG, 860, 150, t, tFl); pCard(s.card, t, tN - .2, tBk, 820);
    // the buddies: beside us in their drops (small, to the left, while we look at the barrage)
    const pos = out ? {basil: [120, 300], momo: [120, 560], pip: [300, 800]} : {basil: [230, 560], momo: [700, 720], pip: [1330, 580]};
    Object.entries(s.B).forEach(([w, b], i) => { const [x, y] = pos[w]; b.run(t, x + 10 * Math.sin(t * .8 + i), y + 12 * Math.sin(t * 1.2 + i * 2), {R: out ? 92 : 112, spin: 5 * Math.sin(t * .9 + i)}); });
    s.bk.run(t, 200, .1, out ? .3 : .55 * (1 - .5 * calm)); s.lens.run(t, {op: out ? .6 : 1});
    // Momo's thought: a glass of drinking water
    const kt = Math.max(0, pop(t, tDw - .3)) * (1 - ramp(t, tE + .3, tE + .6)); tf(s.th, `translate(${f1(1080 + 5 * Math.sin(t))} ${f1(300 + 7 * Math.sin(t * 1.3))}) scale(${kt.toFixed(3)})`); op(s.th, t > tDw - .35 ? 1 : 0);
    set(s.gw, "d", `M-48 ${f1(-20 + 4 * Math.sin(t * 3))} Q0 ${f1(-26 - 4 * Math.sin(t * 3))} 48 ${f1(-20 + 4 * Math.sin(t * 3 + 1))} L42 78 Q0 88 -42 78 Z`); };
  return s; })();
