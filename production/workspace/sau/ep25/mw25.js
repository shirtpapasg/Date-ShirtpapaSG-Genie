/* ep25/mw25.js: TheOneApp, Explored EP26 "Why does the Sun shine?" v2 (18 Dec 2026): the Socratic micro-journey and the new full-size
   scenes (ep25/SCRIPT_v2_socratic.md; handbook Rule 17 Dec 2026). You and the three buddies shrink and become hydrogen nuclei in the
   core of the Sun. Each buddy floats beside you in a warm glowing bubble (the Explained buddy motion: buddy_motion.js's xShow, lip-synced
   from MOUTH). Heart only asks, points and names; every idea lands on a buddy's line. The tools are the EP21 pilot's (as ep23/mw23.js):
     depth   layers moving at different rates with the camera: the far glow and its specks (0.35), the crowd of nuclei (0.7), the
             buddies' bubbles (1), near blobs rushing past big and soft (1.7); our own bubble is the warm rim round the frame;
     light   the core's white-gold glow, a halo on every nucleus, a glint on every bubble, the bloom of each fusion, sunlight in space;
     real    the Sun with granules, spots, loops of glowing gas and a corona; Mercury, Venus and an Earth with continents and clouds, at
             their real shares of the distance; the clock reads 8:20 at Earth; real numbers on every card (NASA, OpenStax, ITER, LLNL);
     camera  gentle drift and roll; slow motion for the crash (j2); a pull back to the whole Sun; a ride beside the light to Earth;
     motion  every object keeps moving after it appears (labels float, nuclei jiggle, the Sun bubbles, planets turn).
   Scenes: mwCore (j1a-j1d), mwFuse (j2, j2a-j2g), mwMass (j3a-j3e), mwOut (j4a-j4d), mwSurf (j5, j5a, j5b), mwSpace (j6, j6a-j6c),
   mwEarth (j7, j7a-j7d). The dive in (povDive, j0) and the pop back (povPop, jG) are in pov.js. Full size: lastQ (last time's question),
   eyes (the safety rule), versus (fission against fusion), lab (fusion on Earth: ITER and NIF). Every frame depends only on t.
   Rule 3: each fusion blooms once, warm and soft-edged (never a strobe); nobody is drawn looking at the Sun. Rule 9 (true to the
   science): a nucleus is a plain ball (never a little planet with orbit rings); the Sun glows, it does not burn (no flames, no smoke);
   four hydrogen nuclei end as one helium nucleus "in a few steps" (tagged simplified); helium is about 0.7 % lighter; distances in
   space are tagged "not to scale". Load after pov.js. */

/* ---------- small tools (as ep23/mw23.js) ---------- */
const nG = (p, a) => el("g", a || {}, p);
const mwR = s => { let x = s % 2147483647 || 1; return () => (x = (x * 16807) % 2147483647) / 2147483647; };
const mwN = (t, s = 0) => .5 * Math.sin(t * 1.13 + s * 7.1) + .3 * Math.sin(t * 2.31 + s * 3.7) + .2 * Math.sin(t * 3.97 + s * 1.3);
const mT0 = id => { const s = xSeg(id); return s ? s.t0 : 1e9; };
const mT1 = id => { const s = xSeg(id); return s ? s.t1 : 1e9; };
const mA = (id, w, f = .5) => xW(id, w, f);
const f1 = v => (+v).toFixed(1);
/* the camera: a gentle drift and roll all the time */
function mwCam(t, o = {}) { const a = o.amp === undefined ? 1 : o.amp;
  const x = 16 * a * mwN(t * .42, 1) + (o.x || 0), y = 11 * a * mwN(t * .37, 2) + (o.y || 0), r = 1.0 * a * mwN(t * .29, 3) + (o.roll || 0);
  return {x, y, r, z: o.z || 1, cx: o.cx || 810, cy: o.cy || 480}; }
function mwLay(g, C, f) { tf(g, `translate(${f1(C.cx + C.x * f)} ${f1(C.cy + C.y * f)}) rotate(${(C.r * f).toFixed(2)}) scale(${(1 + (C.z - 1) * f).toFixed(4)}) translate(${-C.cx} ${-C.cy})`); }
/* slow motion: between a and b time runs at rate k (eased in and out over e seconds); returns the shot's own clock */
function mwWarp(t, a, b, k, e = .25) { if (t <= a - e) return t; const n = 48, t1 = Math.min(t, b + e), h = (t1 - (a - e)) / n; let s = a - e;
  for (let i = 0; i < n; i++) { const m = a - e + (i + .5) * h, w = ramp(m, a - e, a + e) * (1 - ramp(m, b - e, b + e)); s += h * (1 - (1 - k) * w); }
  return s + Math.max(0, t - (b + e)); }
/* a label that pops in, then keeps floating; and the same, gone at b */
function mwPop(e, x, y, t, a, s = 1) { const k = Math.max(0, pop(t, a)); tf(e, `translate(${f1(x + 4 * Math.sin(t * 1.1 + x))} ${f1(y + 7 * Math.sin(t * 1.6 + y))}) rotate(${(1.2 * Math.sin(t * .9 + x)).toFixed(2)}) scale(${(s * k).toFixed(3)})`); op(e, ramp(t, a - .05, a + .1)); }
function mwPopB(e, x, y, t, a, b, s = 1) { mwPop(e, x, y, t, a, s); if (t > b - .25) op(e, 1 - ramp(t, b - .25, b)); }
/* is this buddy speaking (0..1, eased in just before the line and out just after) */
function mwSpk(who, t) { let k = 0; for (const id in (window.MOUTH || {})) { if (MOUTH[id].who !== who) continue; const s = xSeg(id); if (!s) continue;
    k = Math.max(k, ramp(t, s.t0 - .4, s.t0 + .05) * (1 - ramp(t, s.t1 + .15, s.t1 + .7))); } return k; }
function mwDots(p, n, o = {}) { const g = nG(p), R = mwR(o.sd || 3); g.P = [];
  g.L = [0, 1, 2].map(i => el("path", {fill: o.col || "#ffffff", opacity: (o.ops || [.95, .72, .48])[i]}, g));
  for (let i = 0; i < n; i++) g.P.push({a: R(), b: R(), c: R(), d: R(), l: i % 3, r: (o.r || 5) * (.55 + R() * .9)});
  g.run = (t, fn) => { const S = ["", "", ""]; for (let i = 0; i < g.P.length; i++) { const q = g.P[i], v = fn(q, i, t); if (!v) continue; const r = q.r * (v[2] === undefined ? 1 : v[2]); if (r < .4) continue;
      S[q.l] += `M${f1(v[0] - r)} ${f1(v[1])}a${f1(r)} ${f1(r)} 0 1 0 ${f1(2 * r)} 0a${f1(r)} ${f1(r)} 0 1 0 ${f1(-2 * r)} 0`; }
    g.L.forEach((e, i) => set(e, "d", S[i])); };
  return g; }
/* a 4-point glint that twinkles */
function mwGlint(p, r = 34) { const g = nG(p); el("path", {d: `M0 ${-r} Q${r * .12} ${-r * .12} ${r} 0 Q${r * .12} ${r * .12} 0 ${r} Q${-r * .12} ${r * .12} ${-r} 0 Q${-r * .12} ${-r * .12} 0 ${-r} Z`, fill: "#fff"}, g);
  el("circle", {r: r * .28, fill: "#fffbe6"}, g); return g; }
const mwGlintRun = (g, x, y, t, ph = 0, k = 1) => { const w = .5 + .5 * Math.sin(t * 2.3 + ph); tf(g, `translate(${f1(x)} ${f1(y)}) rotate(${f1(t * 25 + ph * 40)}) scale(${(k * (.35 + .75 * w * w)).toFixed(3)})`); op(g, k * (.5 + .5 * w)); };
function mwCard(p, w, h, o = {}) { const g = nG(p); g.w = w; g.h = h;
  el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: o.rx || 34, fill: o.fill || "#ffffff", "stroke-width": 7, filter: "url(#sh)"}), g);
  g.c = xClip(g, ["rect", {x: -w / 2 + 4, y: -h / 2 + 4, width: w - 8, height: h - 8, rx: (o.rx || 34) - 3}]);
  if (o.head) { g.hd = chip(g, o.head, o.hcol || "#1b1b3a", {fs: o.hfs || 32}); tf(g.hd, `translate(0 ${-h / 2})`); op(g.hd, 1); }
  g.run = (t, x, y, a, b, s = 1) => { const k = Math.max(0, pop(t, a, .45)) * (1 - ramp(t, b - .25, b)); tf(g, `translate(${f1(x + 5 * Math.sin(t * .9))} ${f1(y + 8 * Math.sin(t * 1.3))}) rotate(${(.8 * Math.sin(t * .7)).toFixed(2)}) scale(${(s * k).toFixed(3)})`); op(g, t > a - .05 && t < b ? 1 : 0); };
  return g; }
function mwNear(p, n = 10, sd = 5, o = {}) { const g = nG(p), D = mwDefs(), R = mwR(sd); g.b = [];
  for (let i = 0; i < n; i++) { const e = nG(g), r = (o.r0 || 26) + R() * (o.r1 || 50); el("circle", {r, fill: D.bok}, e); if (o.ring !== false) el("circle", {r: r * .82, fill: "none", stroke: "#fff", "stroke-width": r * .06, opacity: .22}, e); g.b.push({e, x: R(), y: R(), p: R(), s: .6 + R() * .8}); }
  g.run = (t, ang = 270, sp = .06, k = 1) => { const dx = Math.cos(ang * Math.PI / 180), dy = Math.sin(ang * Math.PI / 180);
    g.b.forEach(q => { const u = ((q.p + t * sp * q.s) % 1 + 1) % 1, L = 2400, x = 810 + (q.x - .5) * 2100 * Math.abs(dy) + dx * (u - .5) * L + (q.x - .5) * 300 + 30 * Math.sin(t * .9 + q.p * 9), y = 480 + (q.y - .5) * 1300 * Math.abs(dx) + dy * (u - .5) * L + (q.y - .5) * 200;
      tf(q.e, `translate(${f1(x)} ${f1(y)}) scale(${(1 + .2 * Math.sin(t * 1.3 + q.p * 9)).toFixed(3)})`); op(q.e, k * Math.sin(u * Math.PI)); }); };
  return g; }
/* a word of several lines (a line can be cut differently in a Short): the first of the ids that has the word; else a fraction of the first that exists */
const mAs = (ids, w, f = .5) => { for (const i of ids) { const c = TL.cues[i]; if (c && c[w] !== undefined) return c[w]; } for (const i of ids) { const s = xSeg(i); if (s) return s.t0 + (s.t1 - s.t0) * f; } return 1e9; };
const mJ = (a, b) => xSeg(a) ? a : b;                 // the episode's line id, or the Short's cut of it
const mHasW = (id, w) => !!(TL.cues[id] && TL.cues[id][w] !== undefined);
const mWrap = (v, m) => ((v % m) + m) % m;
const mOut = k => 1 - Math.pow(1 - clamp(k), 3);
let MWD = null;
function mwDefs() { if (MWD) return MWD; const R = {cx: .5, cy: .5, r: .5}, B = {cx: .36, cy: .32, r: .72};
  MWD = {core: xGrad([[0, "#fffdf0"], [.22, "#ffe98a"], [.55, "#ffb62e"], [.82, "#f57c14"], [1, "#c9400a"]], "radialGradient", {cx: .5, cy: .46, r: .62}),
    coreD: xGrad([[0, "#ffd66b"], [.4, "#f79321"], [.8, "#b5390c"], [1, "#6a1b05"]], "radialGradient", {cx: .5, cy: .46, r: .62}),
    swirl: xGrad([[0, "#ffffff", .5], [.5, "#fff3b0", .2], [1, "#fff3b0", 0]], "radialGradient", R),
    bok: xGrad([[0, "#fffbe6", .42], [.55, "#ffe08a", .2], [1, "#ffe08a", 0]], "radialGradient", R),
    prot: xGrad([[0, "#ffe1d6"], [.3, "#ff6b6b"], [.75, "#d7263d"], [1, "#8c0f24"]], "radialGradient", B),
    neut: xGrad([[0, "#e3f2ff"], [.3, "#62a8ff"], [.75, "#2a6fdb"], [1, "#143a86"]], "radialGradient", B),
    pGlow: xGrad([[0, "#fff3b0", .55], [.5, "#ffb347", .22], [1, "#ffb347", 0]], "radialGradient", R),
    glass: xGrad([[0, "#ffffff", 0], [.62, "#fff3d6", .04], [.86, "#ffd9a0", .3], [.96, "#ffffff", .62], [1, "#ffffff", .88]], "radialGradient", R),
    tint: xGrad([[0, "#ffb3a7", .34], [1, "#ff5a5f", .5]], "radialGradient", R),
    halo: xGrad([[0, "#fffbe6", .0], [.55, "#fff3b0", .5], [.78, "#ffc14d", .22], [1, "#ffc14d", 0]], "radialGradient", R),
    flash: xGrad([[0, "#ffffff", 1], [.18, "#fffbe6", .92], [.45, "#ffe98a", .5], [.75, "#ffb62e", .16], [1, "#ffb62e", 0]], "radialGradient", R),
    flashC: xGrad([[0, "#ffffff", 1], [.5, "#ffffff", .85], [1, "#fffbe6", 0]], "radialGradient", R),
    lens: xGrad([[0, "#ffffff", 0], [.74, "#ffffff", 0], [.9, "#ffcf87", .2], [1, "#e85d04", .5]], "radialGradient", R),
    space: xGrad([[0, "#0b0b2b"], [.6, "#090720"], [1, "#03010f"]]),
    light: xGrad([[0, "#ffffff", 1], [.3, "#fffbe6", .8], [.6, "#ffe066", .35], [1, "#ffe066", 0]], "radialGradient", R),
    atmo: xGrad([[0, "#7fd4ff", 0], [.8, "#7fd4ff", 0], [.9, "#7fd4ff", .5], [1, "#7fd4ff", 0]], "radialGradient", R)};
  return MWD; }

/* ---------- nuclei (rule 9: plain glowing balls, never little planets with orbit rings). Hydrogen: one red ball (a proton). A pair on the
   way: one red, one blue. Helium: two red and two blue. suHeRun makes a cluster jiggle. ---------- */
function suBall(p, r, blue) { const g = nG(p), D = mwDefs(); el("circle", {r, fill: blue ? D.neut : D.prot}, g);
  el("ellipse", {cx: -r * .34, cy: -r * .4, rx: r * .3, ry: r * .18, fill: "#fff", opacity: .75, transform: `rotate(-32 ${f1(-r * .34)} ${f1(-r * .4)})`}, g); return g; }
function suP(p, r = 40, o = {}) { const g = nG(p), D = mwDefs(); if (o.glow !== false) g.gl = el("circle", {r: r * 2.1, fill: D.pGlow}, g); g.b = suBall(g, r, o.blue); return g; }
function suPair(p, r = 40) { const g = nG(p), D = mwDefs(); g.gl = el("circle", {r: r * 2.6, fill: D.pGlow}, g); g.k = [suBall(g, r, true), suBall(g, r, false)]; g.P = [[.62, .1], [-.62, -.1]]; g.r = r; suHeRun(g, 0); return g; }
function suHe(p, r = 40, o = {}) { const g = nG(p), D = mwDefs(); if (o.glow !== false) g.gl = el("circle", {r: r * 3, fill: D.pGlow}, g);
  g.k = [suBall(g, r, true), suBall(g, r, false), suBall(g, r, true), suBall(g, r, false)]; g.P = [[.6, .55], [-.6, .5], [-.55, -.55], [.58, -.6]]; g.r = r; suHeRun(g, 0); return g; }
function suHeRun(g, t, a = 1) { g.k.forEach((b, i) => tf(b, `translate(${f1(g.P[i][0] * g.r + a * g.r * .07 * Math.sin(t * 9 + i * 2.1))} ${f1(g.P[i][1] * g.r + a * g.r * .07 * Math.cos(t * 8 + i * 1.7))})`)); }
/* a bit of light: a white-gold star with a soft glow that twinkles (g.run(t, x, y, k)) */
function suLight(p, r = 40) { const g = nG(p), D = mwDefs(); g.gl = el("circle", {r: r * 3.4, fill: D.light}, g); g.s = mwGlint(g, r * 1.5); g.c = el("circle", {r: r * .45, fill: "#fff"}, g);
  g.run = (t, x, y, k = 1) => { tf(g, `translate(${f1(x)} ${f1(y)}) scale(${k.toFixed(3)})`); tf(g.gl, `scale(${(1 + .14 * Math.sin(t * 7)).toFixed(3)})`); tf(g.s, `rotate(${f1(t * 60)}) scale(${(.85 + .2 * Math.sin(t * 9)).toFixed(3)})`); };
  return g; }
/* one fusion's bloom (rule 3: once, warm, soft-edged, about 1.5 s; never a strobe): a white-gold bloom, a bright heart, two rings, rays.
   g.run(t, T, x, y, k): T = the moment the nuclei touch; k = its size */
function suFlash(p) { const g = nG(p, {opacity: 0}), D = mwDefs(); g.bloom = el("circle", {r: 900, fill: D.flash}, g); g.rays = nG(g);
  for (let i = 0; i < 18; i++) { const L = 520 + (i * 97) % 300, w = 10 + (i * 37) % 16; el("path", {d: `M${-w} 0 L0 ${-L} L${w} 0 Z`, fill: "#fffbe6", opacity: .5 + .3 * (i % 2), transform: `rotate(${i * 20 + (i % 3) * 5})`}, g.rays); }
  g.ring = el("circle", {r: 100, fill: "none", stroke: "#fffbe6"}, g); g.ring2 = el("circle", {r: 100, fill: "none", stroke: "#ffd166"}, g); g.core = el("circle", {r: 300, fill: D.flashC}, g);
  g.run = (t, T, x, y, k = 1) => { const u = t - T; if (u < -.06 || u > 2.2) { op(g, 0); return 0; } op(g, 1); tf(g, `translate(${f1(x)} ${f1(y)}) scale(${k})`);
    const a = ramp(u, -.06, .1) * (1 - ramp(u, .2, 1.6)); op(g.bloom, .9 * a); tf(g.bloom, `scale(${(.35 + .95 * mOut(u / 1.2)).toFixed(3)})`);
    op(g.core, ramp(u, -.06, .05) * (1 - ramp(u, .12, .75))); tf(g.core, `scale(${(.5 + .8 * mOut(u / .6)).toFixed(3)})`);
    const e = mOut(u / 1.2); set(g.ring, "r", f1(60 + 980 * e)); set(g.ring, "stroke-width", f1(34 * (1 - e) + .5)); op(g.ring, u > 0 ? .9 * (1 - e) : 0);
    const e2 = mOut((u - .18) / 1.3); set(g.ring2, "r", f1(40 + 760 * e2)); set(g.ring2, "stroke-width", f1(22 * (1 - e2) + .5)); op(g.ring2, u > .18 ? .7 * (1 - e2) : 0);
    tf(g.rays, `rotate(${f1(u * 14)}) scale(${(.25 + 1.1 * mOut(u / .9)).toFixed(3)})`); op(g.rays, .75 * ramp(u, -.02, .1) * (1 - ramp(u, .3, 1.3))); return a; };
  return g; }

/* ---------- a buddy as a hydrogen nucleus, inside their own warm glowing bubble. Local: the bubble's centre at (0, 0), radius R.
   g.run(t, x, y, o): o.k scale, o.op, o.tilt, o.pose, o.hot (0..1: how hard it jiggles) ---------- */
function suDrop(p, who, R = 105) { const g = nG(p), D = mwDefs(); g.who = who; g.R = R;
  g.gl = el("circle", {r: R * 1.6, fill: D.halo}, g);
  g.bub = nG(g); g.inner = xClip(g.bub, ["circle", {r: R - 2}]); el("circle", {r: R, fill: "#fff1e0"}, g.inner); el("circle", {r: R, fill: D.tint}, g.inner);
  g.bud = xBud(g.inner, who, false);
  el("circle", {r: R, fill: D.glass}, g.bub);
  el("circle", {r: R, fill: "none", stroke: "#ffffff", "stroke-width": Math.max(3, R * .04), opacity: .9}, g.bub);
  el("circle", {r: R + 3, fill: "none", stroke: "#c1121f", "stroke-width": 3.5, opacity: .5}, g.bub);
  el("ellipse", {cx: -R * .4, cy: -R * .52, rx: R * .28, ry: R * .11, fill: "#fff", opacity: .85, transform: `rotate(-38 ${-R * .4} ${-R * .52})`}, g.bub);
  el("circle", {cx: R * .52, cy: R * .5, r: R * .055, fill: "#fff", opacity: .7}, g.bub);
  g.glint = mwGlint(g.bub, R * .26);
  g.run = (t, x, y, o = {}) => { const sp = mwSpk(who, t), k = (o.k || 1) * (1 + .07 * sp), ph = who.length * 1.7, hot = o.hot === undefined ? 1 : o.hot;
    tf(g, `translate(${f1(x + hot * 3.5 * Math.sin(t * 17 + ph))} ${f1(y + hot * 3.5 * Math.cos(t * 15 + ph * 2))}) rotate(${f1(o.tilt || 0)}) scale(${k.toFixed(4)})`); op(g, o.op === undefined ? 1 : o.op);
    const w = .025, sx = 1 + w * Math.sin(t * 4.6 + ph), sy = 1 - w * Math.sin(t * 4.6 + ph); tf(g.bub, `scale(${sx.toFixed(4)} ${sy.toFixed(4)})`);
    tf(g.gl, `scale(${(1 + .08 * Math.sin(t * 3.1 + ph) + .25 * sp).toFixed(3)})`);
    xShow(g.bud, 0, R * .74, R * 1.32, o.pose || "sit", t, {}); mwGlintRun(g.glint, -R * .42, -R * .55, t, ph, 1); };
  return g; }
function suDrops(p, R = 105) { return {basil: suDrop(p, "basil", R), momo: suDrop(p, "momo", R), pip: suDrop(p, "pip", R)}; }
/* the three buddies riding along at the bottom of the frame (the shots where we follow the light); g.run(t, o) */
function suRow(p, R = 82) { const g = nG(p); g.B = suDrops(g, R);
  g.run = (t, o = {}) => { const X = o.x || [150, 345, 540], y = o.y || 795; ["pip", "momo", "basil"].forEach((w, i) => g.B[w].run(t, X[i] + 6 * Math.sin(t * .7 + i * 2), y + 10 * Math.sin(t * 1.1 + i * 1.9), {hot: o.hot === undefined ? .4 : o.hot, tilt: 3 * Math.sin(t * .8 + i), op: o.op})); };
  return g; }
/* our own bubble: the warm rim round the frame (we look out through it) */
function suLens(p) { const g = nG(p), D = mwDefs();
  g.v = el("ellipse", SHORT ? {cx: 810, cy: 480, rx: 1150, ry: 1900, fill: D.lens} : {cx: 810, cy: 480, rx: 1240, ry: 790, fill: D.lens}, g);
  g.hi = el("path", {d: "M-120 330 Q-20 10 380 -50", fill: "none", stroke: "#fff", "stroke-width": 30, "stroke-linecap": "round", opacity: SHORT ? 0 : .22}, g);
  g.hi2 = el("path", {d: "M1560 960 Q1720 820 1760 600", fill: "none", stroke: "#fff", "stroke-width": 12, "stroke-linecap": "round", opacity: SHORT ? 0 : .18}, g);
  g.run = (t, k = 1) => { op(g, k); tf(g.hi, `translate(${f1(8 * Math.sin(t * .5))} ${f1(5 * Math.sin(t * .7))})`); tf(g.hi2, `translate(${f1(6 * Math.sin(t * .6 + 1))} ${f1(5 * Math.sin(t * .8))})`); };
  return g; }

/* ---------- the core of the Sun around us, in depth. g.bg (the white-gold glow), g.far (slow swirls of glow, hundreds of specks racing every
   way), g.mid (the crowd of nuclei: red hydrogen, a few helium), g.near (big soft blobs rushing past). g.run(t, C, {sp: speed, sq: 0..1
   squeezed in, dim: 0..1}) ---------- */
function suCore(p, o = {}) { const g = {}, D = mwDefs(), R = mwR(o.sd || 3);
  g.bg = nG(p); xBg(g.bg, D.core); g.dimR = el("rect", {x: -700, y: -900, width: 3300, height: 3000, fill: D.coreD, opacity: 0}, g.bg);
  g.far = nG(p); g.sw = []; for (let i = 0; i < 7; i++) { const e = el("ellipse", {rx: 420 + R() * 380, ry: 200 + R() * 200, fill: D.swirl}, g.far); g.sw.push({e, x: -200 + R() * 2000, y: -100 + R() * 1200, w: .2 + R() * .3, ph: R() * 6, r: R() * 60}); }
  g.dots = mwDots(g.far, o.dots || 230, {sd: 7, r: 4.6, col: "#fffbe6", ops: [.9, .65, .42]});
  g.mid = nG(p); g.N = []; const n = o.n || 34;
  for (let i = 0; i < n; i++) { const e = nG(g.mid), he = R() < .14, r = 15 + R() * 24; const q = he ? suHe(e, r * .62) : suP(e, r); g.N.push({e, q, he, x: R(), y: R(), a: R() * 6.283, v: .45 + R() * .9, ph: R() * 6, extra: i >= n * .6}); }
  g.near = nG(p); g.nb = mwNear(g.near, o.near || 7, 5, {r0: 46, r1: 80, ring: false});
  g.run = (t, C, q = {}) => { const sp = q.sp === undefined ? 1 : q.sp, sq = q.sq || 0, tt = q.tt === undefined ? t : q.tt;
    mwLay(g.far, C, .35); mwLay(g.mid, C, .7); mwLay(g.near, C, 1.7); op(g.dimR, q.dim || 0);
    g.sw.forEach(s => tf(s.e, `translate(${f1(s.x + 120 * Math.sin(t * s.w + s.ph))} ${f1(s.y + 70 * Math.cos(t * s.w * .8 + s.ph))}) rotate(${f1(s.r + 12 * Math.sin(t * s.w * .5))}) scale(${(1 + .12 * Math.sin(t * s.w * 1.7 + s.ph)).toFixed(3)})`));
    g.dots.run(tt, (d, i) => { const an = d.c * 6.283, v = (70 + 260 * d.d) * sp; return [mWrap(d.a * 2500 + Math.cos(an) * v * tt, 2500) - 440, mWrap(d.b * 1600 + Math.sin(an) * v * tt, 1600) - 320, 1]; });
    g.N.forEach((n2, i) => { const v = n2.v * 230 * sp; let x = mWrap(n2.x * 2400 + Math.cos(n2.a) * v * tt, 2400) - 390, y = mWrap(n2.y * 1500 + Math.sin(n2.a) * v * tt, 1500) - 270;
      x = 810 + (x - 810) * (1 - .3 * sq) + 5 * Math.sin(t * 13 + n2.ph); y = 480 + (y - 480) * (1 - .3 * sq) + 5 * Math.cos(t * 11 + n2.ph);
      tf(n2.e, `translate(${f1(x)} ${f1(y)})`); if (n2.extra) op(n2.e, q.all ? 1 : sq); if (n2.he) suHeRun(n2.q, t); });
    g.nb.run(tt, 200 + 30 * Math.sin(t * .2), .16 * sp, q.nearK === undefined ? .75 : q.nearK); };
  return g; }

/* ---------- a thermometer for a place hotter than any thermometer: a glass tube that glows white-hot, and a read-out that counts up.
   g.set(v, t): v in °C ---------- */
function suThermo(p) { const g = nG(p), H = 300;
  el("rect", xA({x: -150, y: -H / 2 - 70, width: 300, height: H + 190, rx: 30, fill: "#fffaf0", "stroke-width": 7, filter: "url(#sh)"}), g);
  el("rect", xA({x: -22, y: -H / 2, width: 44, height: H, rx: 22, fill: "#fff", "stroke-width": 6}), g); g.liq = el("rect", {x: -13, y: 0, width: 26, height: 10, rx: 10, fill: "#e63946"}, g);
  g.hot = el("circle", {cy: -H / 2, r: 60, fill: mwDefs().flash, opacity: 0}, g);
  el("circle", xA({cy: H / 2 + 12, r: 34, fill: "#e63946", "stroke-width": 6}), g); el("circle", {cx: -10, cy: H / 2 + 2, r: 9, fill: "#fff", opacity: .7}, g);
  for (let i = 0; i <= 5; i++) el("path", {d: `M30 ${H / 2 - 20 - i * (H - 40) / 5} h22`, stroke: INK, "stroke-width": 4, "stroke-linecap": "round"}, g);
  xT(g, 0, -H / 2 - 28, "OUR TEMPERATURE", 26, "#6c757d", {class: ""}); g.tx = xT(g, 0, H / 2 + 88, "0 °C", 40, "#d00000", {class: ""});
  g.set = (v, t) => { const k = clamp(Math.log10(Math.max(1, v)) / Math.log10(15e6)), h = 20 + (H - 20) * k; set(g.liq, "y", f1(H / 2 - h)); set(g.liq, "height", f1(h + 14));
    g.tx.textContent = (v >= 14.9e6 ? "15,000,000" : Math.round(v).toLocaleString("en-US")) + " °C"; op(g.hot, k > .97 ? .5 + .3 * Math.sin(t * 7) : 0); set(g.liq, "fill", mix("#e63946", "#ffb703", ramp(k, .7, 1))); };
  return g; }
/* a floating two-line note (a white card): the first line bold in colour, the second smaller and grey */
function suNote(p, L, col = INK, fs = 44) { const g = nG(p), w = Math.max(...L.map((s, i) => s.length * (i ? fs * .8 : fs))) * .56 + 80, h = fs * 1.05 + (L.length - 1) * fs * .98 + 56;
  el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: 26, fill: "#fff", "stroke-width": 6, filter: "url(#sh)"}), g);
  L.forEach((s, i) => xT(g, 0, -h / 2 + 28 + fs * .85 + i * fs * .98, s, i ? fs * .8 : fs, i ? "#495057" : col, {class: ""})); g.w = w; g.h = h; return g; }
/* a tick or a cross that pops on a thing */
const suMark = (p, good, r = 44) => good ? xTick(p, r) : xCross(p, r);

/* ======================================================================================================================
   povDive (j0): the whole Sun in black space (bubbling, with its corona); we fly at it, through the cut-open layers, into the white-gold
   core, where the three buddies pop up beside us as hydrogen nuclei in their bubbles. */
S.povDive = (() => { const s = scene("povDive", "#0b0b2b", "#03010f"), st = xWhole(s), D = mwDefs();
  s.A = nG(st); s.camA = nG(s.A); xBg(s.camA, D.space); s.stA = sStars(s.camA, 110, 5); s.sunA = sSun(s.camA, 250, {prom: 4}); tf(s.sunA, "translate(810 480)");
  s.B = nG(st); s.camB = nG(s.B); xBg(s.camB, D.space); s.cut = sSunCut(s.camB, 420); tf(s.cut, "translate(810 480)");
  s.C = nG(st); s.core = suCore(s.C, {n: 30, sd: 21}); s.bl = nG(s.C); s.Bd = suDrops(s.bl, 105); s.lens = suLens(nG(s.C));
  s.wh = el("rect", {x: -700, y: -900, width: 3300, height: 3000, fill: "#fffbe6", opacity: 0}, st);
  s.run = t => { const t0 = SC.povDive.t0, d = SC.povDive.t1 - t0, k = clamp((t - t0) / d);
    xVis(s.A, k < .36); xVis(s.B, xIn(k, .36, .72)); xVis(s.C, k >= .72);
    const ka = ease(k / .36); tf(s.camA, `translate(810 480) rotate(${f1(-6 * ka)}) scale(${(1 + 1.9 * ka * ka).toFixed(3)}) translate(-810 -480)`);
    const kb = ease((k - .36) / .36); s.cut.run(t, 0); tf(s.camB, `translate(810 480) rotate(${f1(8 * kb)}) scale(${(1 + 11 * kb * kb).toFixed(3)}) translate(${f1(-810 - 20 * kb)} ${f1(-480 + 8 * kb)})`);
    const kc = ease((k - .72) / .28), C = mwCam(t, {amp: 1, z: lerp(1.5, 1, kc)}); s.core.run(t, C, {sp: lerp(2.4, 1, kc)}); mwLay(s.bl, C, 1);
    const pos = {basil: [430, 640], momo: [850, 700], pip: [1250, 640]}; Object.entries(s.Bd).forEach(([w, b], i) => b.run(t, pos[w][0], pos[w][1] + 12 * Math.sin(t * 1.1 + i * 2), {k: Math.max(.001, pop(t, t0 + d * (.78 + i * .05), .4)), pose: "surprised"}));
    s.lens.run(t, kc);
    op(s.wh, Math.max(.8 * (1 - Math.abs(k - .36) / .05), .9 * (1 - Math.abs(k - .72) / .06), 0)); };
  return s; })();

/* ======================================================================================================================
   mwCore (j1a-j1d): deep in the core. Nuclei race every way. Heart names us (a hydrogen NUCLEUS) and asks Pip to read the thermometer:
   it climbs to 15,000,000 °C (so we zoom about). "How much room?": the crowd closes in (Momo: squeezed on every side). */
S.mwCore = (() => { const s = scene("mwCore", "#ffb62e", "#f57c14"), st = xWhole(s);
  s.core = suCore(st, {n: 46, sd: 5}); s.bl = nG(st); s.B = suDrops(s.bl, 105);
  s.arr = nG(st); s.A = [[190, 0], [1500, 180], [520, 62], [1180, 118]].map(([x, a]) => { const g = nG(s.arr); el("path", {d: "M-120 -26 H10 V-62 L110 0 L10 62 V26 H-120 Z", fill: "#fff", stroke: "#7b2cbf", "stroke-width": 8, "stroke-linejoin": "round"}, g); g.x = x; g.a = a; return g; });
  s.lens = suLens(nG(st));
  s.ui = nG(st); s.card = povCard17(s.ui, "📍 THE CORE OF THE SUN");
  s.ins = mwCard(s.ui, 430, 330, {head: "WE ARE HERE", hcol: "#e85d04", hfs: 28, fill: "#150c2e"}); s.cut = sSunCut(s.ins.c, 125, {halo: false}); tf(s.cut, "translate(-50 30)");
  s.pin = nG(s.ins.c, {transform: "translate(-50 30)"}); s.pr = el("circle", {r: 20, fill: "none", stroke: "#fff", "stroke-width": 6}, s.pin); s.pl = g19Label(s.ins.c, "the core", "#e85d04", 30); tf(s.pl, "translate(110 -70)"); el("path", {d: "M-30 14 L62 -52", stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round"}, s.ins.c);
  s.th = suThermo(s.ui); s.nuc = g19Label(s.ui, "each of us: the centre of a hydrogen atom", "#c1121f", 38); s.fast = g19Label(s.ui, "so hot: we zoom about!", "#d00000", 40);
  s.lSq = g19Label(s.ui, "squeezed on every side", "#7b2cbf", 46); s.src = g19Label(s.ui, "NASA: the Sun's core is about 15 million °C", "#6c757d", 28);
  s.run = t => { const t0 = SC.mwCore.t0, tNuc = mA("j1a", "label", .75), tTh = mA("j1t", "thermometer", .6) - .3,   /* FIX 18 Dec 2026: Momo reads the label, Pip the thermometer */
       tDeg = mA("j1b", "fifteen", .05), tFast = mA("j1b", "zooming", .7), tRoom = mT0("j1c"), tSq = mA("j1d", "squeezed", .45);
    const sq = ease(ramp(t, tRoom + .3, tSq + .8)), C = mwCam(t, {amp: 1, z: 1 + .05 * sq}); s.core.run(t, C, {sp: 1 + .5 * ramp(t, tDeg, tFast), sq}); mwLay(s.bl, C, 1);
    const pos = {basil: [430, 640], momo: [850, 700], pip: [1250, 640]};
    Object.entries(s.B).forEach(([w, b], i) => { const [x, y] = pos[w]; b.run(t, 850 + (x - 850) * (1 - .2 * sq) + 14 * Math.sin(t * .9 + i * 2), y + 14 * Math.sin(t * 1.3 + i * 2) + 6 * Math.sin(t * 3.1 + i), {tilt: 5 * Math.sin(t * 1.1 + i), hot: 1 + .6 * ramp(t, tDeg, tFast), pose: w === "momo" && t > tSq - .4 ? "surprised" : "sit"}); });
    s.A.forEach((g, i) => { const k = ramp(t, tSq - .5 + i * .08, tSq - .1 + i * .08), r = g.a * Math.PI / 180, d = 46 * (.5 + .5 * Math.sin(t * 5 + i)), y = [650, 650, 330, 330][i];
      tf(g, `translate(${f1(g.x + Math.cos(r) * d)} ${f1(y + Math.sin(r) * d)}) rotate(${g.a}) scale(${(.8 * k).toFixed(3)})`); op(g, k); });
    s.lens.run(t);
    tf(s.card, `translate(520 130) scale(${Math.max(0, pop(t, t0 + .2)).toFixed(3)})`); op(s.card, on(t, t0 + .2, tTh, .3));
    s.ins.run(t, 1130, 300, t0 + .9, tTh + .1); s.cut.run(t, 0); set(s.pr, "r", f1(16 + 14 * (.5 + .5 * Math.sin(t * 4)))); op(s.pr, .5 + .5 * Math.cos(t * 4));
    mwPopB(s.nuc, SHORT ? 640 : 480, 430, t, tNuc, tTh + .2, SHORT ? 1 : .9);
    tf(s.th, `translate(${f1(150 + 4 * Math.sin(t * .9))} ${f1(330 + 6 * Math.sin(t * 1.3))}) rotate(${(1.2 * Math.sin(t * .8)).toFixed(2)}) scale(${(.78 * Math.max(0, pop(t, tTh))).toFixed(3)})`);   op(s.th, t > tTh - .05 ? 1 : 0);   // FIX 18 Dec 2026: clear of Basil's bubble
    s.th.set(Math.pow(10, lerp(1.3, 7.1761, ease(ramp(t, tTh + .4, tDeg + .5)))), t);
    mwPopB(s.src, 330, SHORT ? 665 : 880, t, tDeg + .6, 1e9); mwPopB(s.fast, 880, 300, t, tFast - .3, tRoom + .2); mwPopB(s.lSq, 850, 420, t, tSq, 1e9); };
  return s; })();

/* ======================================================================================================================
   mwFuse (j2 silent, j2a-j2g; in Short 1: j2, s2a, s2b, s2e, j2f, s2g): SLOW MOTION. Two hydrogen nuclei race together, crash and stick:
   one warm bloom. Basil says what he saw; Momo works out why (so hot: fast; so squeezed: no dodging). Heart names it: FUSION. Then the
   count (j2f): two more join in turn, a second bloom, and one bigger nucleus is left: 4 in, 1 out ("in a few steps", shown simply; two of
   the four change on the way: the blue ones). */
S.mwFuse = (() => { const s = scene("mwFuse", "#ffb62e", "#f57c14"), st = xWhole(s);
  s.core = suCore(st, {n: 30, sd: 11}); s.act = nG(st); s.tr = [0, 1].map(() => el("path", {fill: "none", stroke: "#fffbe6", "stroke-width": 26, "stroke-linecap": "round", opacity: 0}, s.act));
  s.hA = suP(s.act, 62); s.hB = suP(s.act, 62); s.hC = suP(s.act, 56); s.hD = suP(s.act, 56); s.pair = suPair(s.act, 58); s.trip = nG(s.act); suPair(s.trip, 56); tf(suBall(s.trip, 56, false), "translate(6 -78)"); s.he = suHe(s.act, 60);
  s.rg = el("circle", {r: 100, fill: "none", stroke: "#fffbe6", "stroke-width": 12, opacity: 0}, s.act);
  s.bl = nG(st); s.B = suDrops(s.bl, 95); s.fl = suFlash(st); s.fl2 = suFlash(st); s.lens = suLens(nG(st));
  s.ui = nG(st); s.slow = chip(s.ui, "🎬 SLOW MOTION", "#1b1b3a", {fs: 36}); s.watch = g19Label(s.ui, "watch these two!", "#c1121f", 40);
  s.stuck = g19Label(s.ui, "crashed, and stuck together!", "#c1121f", 42); s.nHot = suNote(s.ui, ["SO HOT", "we zoom super fast"], "#d00000"); s.nSq = suNote(s.ui, ["SO SQUEEZED", "we can't dodge"], "#7b2cbf");
  s.join = xRubber(s.ui, "NUCLEI JOIN ✓", "#2a9d8f", 64);   /* 18 Dec 2026 (round 2): nuclei, not atoms, join */ s.wF = xWord(s.ui, "FUSION", "#ffd60a", 160); s.fSub = g19Label(s.ui, "fusion = small nuclei join into a bigger one", "#e85d04", 36);
  s.tal = mwCard(s.ui, 560, 250, {head: "COUNT", hcol: "#e85d04", hfs: 28, fill: "#fffaf0"}); { const c = s.tal.c; xT(c, -215, -30, "IN", 40, INK, {class: ""}); xT(c, -215, 78, "OUT", 40, INK, {class: ""});
    s.slot = [0, 1, 2, 3].map(i => { const g = nG(c, {transform: `translate(${-110 + i * 78} -44)`}); el("circle", {r: 28, fill: "#fff", stroke: "#adb5bd", "stroke-width": 4, "stroke-dasharray": "9 7"}, g); g.b = suBall(g, 27, false); return g; });
    s.inT = xT(c, 235, -28, "0", 60, "#c1121f", {class: ""}); s.oSl = nG(c, {transform: "translate(-72 62)"}); el("circle", {r: 44, fill: "#fff", stroke: "#adb5bd", "stroke-width": 4, "stroke-dasharray": "9 7"}, s.oSl); s.oHe = suHe(s.oSl, 19, {glow: false}); s.outT = xT(c, 235, 80, "0", 60, "#1d4ed8", {class: ""}); s.oLab = xT(c, 78, 76, "bigger nucleus", 28, "#495057", {class: ""}); }
  s.simp = g19Label(s.ui, "it takes a few steps (shown simply)", "#6c757d", 28); s.blue = g19Label(s.ui, "on the way, 2 of the 4 change: the blue ones", "#1d4ed8", 28);
  s.run = t => { const t0 = SC.mwFuse.t0, a = mJ("j2a", "s2a"), b = mJ("j2b", "s2b"), e = mJ("j2e", "s2e"), g = mJ("j2g", "s2g"), sj = xSeg("j2"), sf = xSeg("j2f");
    const T1 = sj ? sj.t0 + (sj.t1 - sj.t0) * .6 : 1e9, f0 = sf ? sf.t0 : 1e9, fd = sf ? sf.t1 - sf.t0 : 1, T2 = f0 + fd * .2, T3 = f0 + fd * .46, T4 = f0 + fd * .72;
    const tWhy = mT0("j2c"), tHot = mA("j2d", "hot", .1), tSq = mA("j2d", "squeezed", .45), tJoin = mA("j2d", "join", .92), tFus = mA(e, "fusion", .35), tCnt = mA(e, "count", .55), tFour = mA(g, "four", .05), tOne = mA(g, "one", .55);
    const slowK = ramp(t, t0 + .5, t0 + .9) * (1 - ramp(t, tWhy - .3, tWhy + .3)) + ramp(t, f0 - .4, f0) * (1 - ramp(t, tFour - .2, tFour + .3)), tt = mwWarp(mwWarp(t, t0 + .7, Math.min(tWhy, f0 - .5), .16), f0 - .2, tFour, .2);
    const C = mwCam(t, {amp: .8, z: 1 + .07 * ramp(t, t0 + .4, T1) - .04 * ramp(t, T1 + .4, T1 + 2)}); s.core.run(t, C, {sp: 1, tt, sq: .5, nearK: .5}); mwLay(s.act, C, 1); mwLay(s.bl, C, 1);
    const cx = 810 + 10 * Math.sin(t * .5), cy = 360 + 10 * Math.sin(t * .7);
    // the first crash
    const k1 = clamp((t - (t0 + .25)) / (T1 - t0 - .25)), e1 = k1 * k1 * (1.6 - .6 * k1), jig = (i) => 4 * Math.sin(t * 15 + i * 2);
    const ax = lerp(60, cx - 36, e1), ay = lerp(cy - 150, cy - 6, e1) + 40 * Math.sin(e1 * Math.PI), bx = lerp(1560, cx + 36, e1), by = lerp(cy + 130, cy + 6, e1) - 40 * Math.sin(e1 * Math.PI);
    tf(s.hA, `translate(${f1(ax + jig(0))} ${f1(ay + jig(1))})`); tf(s.hB, `translate(${f1(bx + jig(2))} ${f1(by + jig(3))})`); op(s.hA, t < T1 ? ramp(t, t0, t0 + .3) : 0); op(s.hB, t < T1 ? ramp(t, t0, t0 + .3) : 0);
    s.tr.forEach((p, i) => { const x = i ? bx : ax, y = i ? by : ay, x0 = lerp(i ? 1560 : 60, x, .55), y0 = lerp(i ? cy + 130 : cy - 150, y, .55); set(p, "d", `M${f1(x0)} ${f1(y0)} L${f1(x)} ${f1(y)}`); op(p, t < T1 ? .35 * k1 : 0); });
    const kick = (T, d = 1) => t > T ? 1 + .3 * d * Math.exp(-(t - T) * 3) * Math.cos((t - T) * 16) : 1;
    tf(s.pair, `translate(${f1(cx)} ${f1(cy)}) rotate(${f1(8 * Math.sin(t * .8))}) scale(${kick(T1).toFixed(3)})`); op(s.pair, t >= T1 && t < T2 ? 1 : 0); suHeRun(s.pair, t);
    // the count: a third and a fourth come in, then the second bloom
    const fly = (h, Ta, x0, y0) => { const k = clamp((t - (Ta - fd * .2)) / (fd * .2)), q = k * k; tf(h, `translate(${f1(lerp(x0, cx, q) + jig(4))} ${f1(lerp(y0, cy, q) + jig(5))})`); op(h, t < Ta && k > 0 ? 1 : 0); };
    fly(s.hC, T2, 160, 80); fly(s.hD, T3, 1500, 130);
    tf(s.trip, `translate(${f1(cx)} ${f1(cy)}) rotate(${f1(8 * Math.sin(t * .8))}) scale(${kick(T2, .7).toFixed(3)})`); op(s.trip, t >= T2 && t < T4 ? 1 : 0);
    if (t >= T3 && t < T4) tf(s.hD, `translate(${f1(cx + 74)} ${f1(cy + 60)})`), op(s.hD, 1);
    tf(s.he, `translate(${f1(cx)} ${f1(cy)}) rotate(${f1(6 * Math.sin(t * .8))}) scale(${kick(T4).toFixed(3)})`); op(s.he, t >= T4 ? 1 : 0); suHeRun(s.he, t);
    [T2, T3].forEach(T => { if (t >= T && t < T + .6) { const u = (t - T) / .6; set(s.rg, "r", f1(60 + 200 * mOut(u))); op(s.rg, .8 * (1 - u)); tf(s.rg, `translate(${f1(cx)} ${f1(cy)})`); } }); if (!((t >= T2 && t < T2 + .6) || (t >= T3 && t < T3 + .6))) op(s.rg, 0);
    s.fl.run(t, T1, cx, cy, SHORT ? .8 : .95); s.fl2.run(t, T4, cx, cy, SHORT ? .8 : .95);
    const pos = {pip: [330, 700], momo: [810, 745], basil: [1290, 700]}, look = t > T1 - .3 && t < T1 + 1.5 || t > T4 - .2 && t < T4 + 1.2;
    Object.entries(s.B).forEach(([w, bb], i) => bb.run(t, pos[w][0] + 10 * Math.sin(t * .6 + i * 2), pos[w][1] + 12 * Math.sin(t * 1.1 + i * 2), {tilt: 4 * Math.sin(t * .9 + i), hot: 1 - .7 * clamp(slowK), pose: look ? "surprised" : (w === "momo" && t > tJoin - .2 && t < tJoin + 2 ? "cheer" : "sit")}));
    s.lens.run(t);
    { const kc = ease(ramp(t, tCnt - .5, tCnt + .1)), hw = ramp(t, tFus - .15, tFus) * (1 - ramp(t, tFus + 2.3, tFus + 2.6));
      tf(s.slow, `translate(${f1(SHORT ? lerp(810, 990, kc) : lerp(430, 930, kc))} ${SHORT ? 60 : 128}) scale(${(clamp(slowK) * (1 + .04 * Math.sin(t * 6))).toFixed(3)})`); op(s.slow, clamp(slowK) * (1 - hw)); }
    mwPopB(s.watch, SHORT ? 810 : 870, 150 + (SHORT ? 60 : 0), t, t0 + .5, T1 - .1); mwPopB(s.stuck, 810, 540, t, mA(b, "stuck", .75), Math.min(tWhy, tFus) - .1);
    mwPopB(s.nHot, 330, 300, t, tHot, tFus - .3); mwPopB(s.nSq, 1210, 300, t, tSq, tFus - .3); xStampRun(s.join, 810, 560, t, tJoin + .1, -5); if (t > tFus - .5 && tJoin < 1e8) op(s.join, 1 - ramp(t, tFus - .5, tFus - .2)); /* FIX 18 Dec 2026: Short 1 has no j2d (Momo's "atoms join"), so no stamp there (it flashed at 2.4x for 0.3 s) */
    xWordRun(s.wF, f1(lerp(810, SHORT ? 1080 : 1030, ease(ramp(t, tCnt - .45, tCnt + .05)))), 170, t, tFus, 2.4, -4); mwPopB(s.fSub, 810, 560, t, tFus + .5, tCnt + .6);
    const nIn = t < tCnt ? 0 : (t < T2 ? 2 : t < T3 ? 3 : 4), nOut = t >= T4 ? 1 : 0;
    s.tal.run(t, SHORT ? 520 : 380, SHORT ? 110 : 230, tCnt - .1, 1e9, SHORT ? .92 : 1); s.slot.forEach((q, i) => { const on2 = i < nIn; tf(q.b, `scale(${(on2 ? 1 + .12 * Math.sin(t * 5 + i) * (t > tFour && t < tFour + 1.2 ? 1 : .2) : .001).toFixed(3)})`); });
    s.inT.textContent = String(nIn); s.outT.textContent = String(nOut); op(s.oHe, nOut); suHeRun(s.oHe, t); set(s.inT, "font-size", t > tFour && t < tFour + 1 ? 76 : 60); set(s.outT, "font-size", t > tOne && t < tOne + 1 ? 76 : 60);
    mwPopB(s.simp, 810, 545, t, T4 + .5, 1e9); mwPopB(s.blue, 810, 600, t, T4 + 1.1, 1e9); };
  return s; })();

/* a pan balance drawn for the core: pivot at (0, 0); g.tilt(a): a > 0 puts the left pan (four hydrogen) down */
function suScale(p) { const g = nG(p);
  el("path", xA({d: "M-130 400 H130 L80 360 H-80 Z", fill: "#8d6e63"}), g); el("rect", xA({x: -14, y: 0, width: 28, height: 366, fill: "#d7ccc8"}), g);
  el("path", {d: "M-70 -112 A132 132 0 0 1 70 -112", fill: "none", stroke: INK, "stroke-width": 5, "stroke-linecap": "round"}, g); for (let i = -2; i <= 2; i++) el("path", {d: "M0 -132 V-116", stroke: INK, "stroke-width": i ? 4 : 7, "stroke-linecap": "round", transform: `rotate(${i * 14})`}, g);
  g.beam = nG(g); el("rect", xA({x: -350, y: -12, width: 700, height: 24, rx: 12, fill: "#90a4ae"}), g.beam); el("path", xA({d: "M-9 0 L0 -108 L9 0 Z", fill: "#e63946", "stroke-width": 3}), g.beam); el("circle", xA({r: 22, fill: "#ffd60a"}), g);
  const pan = draw => { const q = nG(g); el("path", {d: "M-110 200 L0 0 L110 200", fill: "none", stroke: INK, "stroke-width": 4}, q); el("path", xA({d: "M-150 200 Q0 264 150 200 Z", fill: "#eceff1"}), q); draw(nG(q, {transform: "translate(0 170)"})); return q; };
  g.H = []; g.L = pan(d => [-81, -27, 27, 81].forEach(x => { const h = suP(d, 25, {glow: false}); h.x = x; g.H.push(h); })); g.R = pan(d => { g.he = suHe(d, 25, {glow: false}); });
  g.tilt = (a, t = 0) => { tf(g.beam, `rotate(${(-a).toFixed(2)})`); const r = a * Math.PI / 180; tf(g.L, `translate(${f1(-330 * Math.cos(r))} ${f1(330 * Math.sin(r))})`); tf(g.R, `translate(${f1(330 * Math.cos(r))} ${f1(-330 * Math.sin(r))})`);
    g.H.forEach((h, i) => tf(h, `translate(${f1(h.x + 2 * Math.sin(t * 9 + i * 2))} ${f1(2 * Math.cos(t * 8 + i))})`)); suHeRun(g.he, t); tf(g.he, "translate(0 -8)"); };
  return g; }
const suRead = (p, col) => { const g = nG(p); el("rect", xA({x: -105, y: -38, width: 210, height: 76, rx: 16, fill: "#1b1b3a", "stroke-width": 5}), g); g.t = xT(g, 0, 18, "", 50, col, {class: "", "font-family": "monospace"}); return g; };

/* ======================================================================================================================
   mwMass (j3a-j3e; in Short 1: s3a, s3c, s3d, s3e): Heart names the new nucleus (HELIUM) and asks which is heavier. Basil guesses "the
   same"; Pip reads the scale: the helium is a tiny bit lighter (if the four hydrogen were 1,000 g, the helium would be 993 g: about 0.7 %,
   OpenStax). Heart: where did it go? Momo: it became energy (the missing bit bursts into light). */
S.mwMass = (() => { const s = scene("mwMass", "#ffb62e", "#f57c14"), st = xWhole(s), D = mwDefs();
  s.core = suCore(st, {n: 22, sd: 17}); s.burst = mwDots(st, 90, {sd: 13, r: 9, col: "#fffbe6", ops: [.95, .8, .6]});
  s.pad = el("circle", {cx: 810, cy: 430, r: 560, fill: xGrad([[0, "#ffffff", .8], [.7, "#fffbe6", .5], [1, "#fffbe6", 0]], "radialGradient", {cx: .5, cy: .5, r: .5})}, st);
  s.sc = suScale(st); s.rL = suRead(st, "#ff8fa3"); s.rR = suRead(st, "#8ecbff"); s.lL = g19Label(st, "4 hydrogen", "#c1121f", 40); s.lR = g19Label(st, "1 helium", "#1d4ed8", 40);
  s.bl = nG(st); s.B = suDrops(s.bl, 84); s.lt = suLight(st, 30); s.fl = suFlash(st); s.lens = suLens(nG(st));
  s.ui = nG(st); s.wHe = xWord(s.ui, "HELIUM", "#8ecbff", 130); s.q = eQ(s.ui, 150, "#ffd60a"); s.same = g19Label(s.ui, "the same?", "#6c757d", 44);
  s.mag = nG(s.ui); el("circle", {r: 92, fill: "#ffffff", "fill-opacity": .18, stroke: INK, "stroke-width": 12}, s.mag); el("path", {d: "M66 66 L150 150", stroke: INK, "stroke-width": 22, "stroke-linecap": "round"}, s.mag); el("path", {d: "M-56 -30 A64 64 0 0 1 -10 -62", fill: "none", stroke: "#fff", "stroke-width": 9, "stroke-linecap": "round"}, s.mag);
  s.lite = suNote(s.ui, ["a tiny bit lighter", "about 0.7 % of the mass is missing"], "#1d4ed8", 42); s.miss = chip(s.ui, "7 g missing!", "#d00000", {fs: 38}); s.where = g19Label(s.ui, "where did it go?", "#d00000", 44);
  s.en = suNote(s.ui, ["a tiny bit of MASS", "became a LOT of ENERGY: light and heat"], "#e85d04", 46); s.shine = g19Label(s.ui, "that is why the Sun shines ☀️", "#e85d04", 46); s.if = g19Label(s.ui, "if the four hydrogen were 1,000 g…", "#6c757d", 28);
  s.run = t => { const t0 = SC.mwMass.t0, a = mJ("j3a", "s3a"), c = mJ("j3c", "s3c"), d = mJ("j3d", "s3d"), e = mJ("j3e", "s3e");
    const tHe = mA("j3a", "helium", .12), tW = mA(a, "weigh", .3), tQ = mA(a, "heavier", .9), tSame = mA("j3b", "same", .3), tLook = mT0(c), tLt = mA(c, "lighter", .5), tMiss = mA(c, "missing", .85), tWh = mA(d, "where", .2), tFl = mA("j3d", "flash", .85), tEn = mA(e, "energy", .3), tSh = mA(e, "shines", .85);
    const C = mwCam(t, {amp: .5}); s.core.run(t, C, {sp: .45, sq: .3, dim: .25, nearK: .4});
    const tIn = SHORT ? tW - .2 : Math.max(tW - .2, tHe + 2.35);   /* 18 Dec 2026: in the episode the balance comes in once the HELIUM word and pill have gone */
    const sx = 810, sy = 250 + 5 * Math.sin(t * .8), kIn = Math.max(0, pop(t, tIn, .5)), sk = .86;
    const til = (t < tLook ? 2.2 * Math.exp(-(t - tIn - .2) * .9) * Math.sin((t - tIn - .2) * 4.2) + (t > tSame ? 0 : 0) : lerp(0, 3.4, ease(ramp(t, tLook + .3, tLt))) + .5 * Math.exp(-(t - tLt) * 1.5) * Math.sin((t - tLt) * 6) * (t > tLt ? 1 : 0));
    tf(s.sc, `translate(${sx} ${f1(sy)}) scale(${(sk * kIn).toFixed(3)})`); s.sc.tilt(til, t); op(s.sc, kIn > 0 ? 1 : 0); op(s.pad, .9 * ramp(t, tIn - .1, tIn + .5));
    const r = til * Math.PI / 180, lx = sx - 330 * sk * Math.cos(r), ly = sy + sk * (330 * Math.sin(r)), rx = sx + 330 * sk * Math.cos(r), ry = sy - sk * 330 * Math.sin(r);
    mwPop(s.lL, lx, ly + 268, t, tIn + .4); mwPop(s.lR, rx, ry + 268, t, tIn + .55);
    const rk = ramp(t, tLt - .5, tLt - .1); tf(s.rL, `translate(${f1(lx)} ${f1(ly + 340)}) scale(${rk.toFixed(3)})`); tf(s.rR, `translate(${f1(rx)} ${f1(ry + 340)}) scale(${rk.toFixed(3)})`); op(s.rL, rk); op(s.rR, rk);
    s.rL.t.textContent = "1,000 g"; s.rR.t.textContent = Math.round(lerp(1000, 993, ramp(t, tLt - .1, tLt + .5))) + " g"; mwPopB(s.if, sx, sy + 470, t, tLt - .2, tEn);
    xWordRun(s.wHe, 810, 150, t, tHe, 2.2, -4); tf(s.q, `translate(${sx} ${f1(sy - 190 + 8 * Math.sin(t * 3))}) scale(${Math.max(0, pop(t, tQ - .2)).toFixed(3)})`); op(s.q, on(t, tQ - .2, tLook, .2)); mwPopB(s.same, 1210, 190, t, tSame, tLook);
    const mk = ramp(t, tLook, tLook + .6) * (1 - ramp(t, tMiss + .2, tMiss + .6)); tf(s.mag, `translate(${f1(lerp(1300, sx + 16, ease(mk)))} ${f1(lerp(60, sy - 76, ease(mk)))}) scale(${(.5 + .5 * mk).toFixed(3)})`); op(s.mag, mk);
    /* 18 Dec 2026 (round 2): every note, chip and card sits in empty space, so the beam, the pivot, the strings and both pans stay in full
       view: "a tiny bit lighter" top left (episode), "where did it go?" and "7 g missing!" to the right of the helium pan (episode; in
       the Short, above the beam), "a tiny bit of MASS..." above the beam. The missing bit pops beside the helium pan and bursts into
       light out there. "that is why the Sun shines" is gone: the caption says it. */
    mwPopB(s.lite, SHORT ? 810 : 185, SHORT ? 20 : 130, t, tLt, tWh, SHORT ? 1 : .85);
    const [mx, my] = SHORT ? [1270, -180] : [1500, 390], up = ease(ramp(t, tMiss, tMiss + 1)), bx = SHORT ? mx : lerp(rx + 310, mx, up), by = (SHORT ? my : lerp(ry + 250, my, up)) + 8 * Math.sin(t * 2.2), kb = Math.max(0, pop(t, tMiss)) * (1 - ramp(t, tEn - .25, tEn));
    tf(s.miss, `translate(${f1(bx)} ${f1(by)}) scale(${kb.toFixed(3)})`); op(s.miss, kb > 0 ? 1 : 0); mwPopB(s.where, SHORT ? 749 : 1490, SHORT ? -12 : 290, t, tWh, tEn - .1);
    s.fl.run(t, tEn, mx, my, .7); const lk = t > tEn ? 1 : 0; s.lt.run(t, mx, my + 8 * Math.sin(t * 2), lk * (1.2 + .25 * Math.sin(t * 5))); op(s.lt, lk);
    s.burst.run(t, (q, i) => { if (t < tEn) return null; const u = ((t - tEn) * (.25 + .3 * q.d) + q.a) % 1, an = q.b * 6.283, R = 60 + 1500 * u; return [mx + Math.cos(an) * R, my + Math.sin(an) * R, 1.3 * (1 - u)]; });
    mwPopB(s.en, SHORT ? 810 : 830, SHORT ? 20 : 45, t, tEn + .2, 1e9, SHORT ? 1 : .9); op(s.shine, 0);
    const X = SHORT ? [420, 810, 1200] : [360, 810, 1260], Y = SHORT ? 860 : 790; ["basil", "momo", "pip"].forEach((w, i) => s.B[w].run(t, X[i] + 8 * Math.sin(t * .6 + i * 2), Y + (i === 1 && !SHORT ? 30 : 0) + 9 * Math.sin(t * 1.1 + i * 2), {hot: .5, tilt: 3 * Math.sin(t * .9 + i), pose: (w === "basil" && t > tLt && t < tWh) || (t > tEn && t < tEn + 1.5) ? "surprised" : (w === "momo" && t > tSh - .3 ? "cheer" : "sit")}));
    s.lens.run(t); };
  return s; })();

/* stars that twinkle and drift (never a frozen sky) */
function suStars(p, n = 110, sd = 7) { const g = mwDots(p, n, {sd, r: 3.4, col: "#ffffff", ops: [.95, .7, .45]});
  g.go = (t, dx = 0) => g.run(t, (q, i) => [mWrap(q.a * 2600 - dx * (.3 + q.d), 2600) - 420, q.b * 1700 - 340, .55 + .5 * Math.sin(t * (1 + 2 * q.c) + i)]); return g; }

/* ======================================================================================================================
   mwOut (j4a-j4d): the light from our fusion tries to leave, and cannot fly straight: it bumps from nucleus to nucleus (a trail behind
   it). Basil: a maze. Pip reads a calendar in time-lapse: 1,000... 10,000... 100,000 years (NASA: about 170,000 to climb out of the deep
   Sun). A bar shows how far it has got from the core to the surface. */
S.mwOut = (() => { const s = scene("mwOut", "#ffb62e", "#f57c14"), st = xWhole(s), R = mwR(41);
  s.core = suCore(st, {n: 22, sd: 23}); s.mz = nG(st); s.tr = [0, 1, 2, 3, 4, 5, 6].map(i => el("path", {fill: "none", stroke: "#fffbe6", "stroke-width": 16 - i * 1.6, "stroke-linecap": "round", opacity: .75 - i * .1}, s.mz));
  s.P = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { const x = 370 + c * 180 + (R() - .5) * 70 + (r % 2) * 50, y = 235 + r * 185 + (R() - .5) * 60, he = R() < .2, g = nG(s.mz); g.q = he ? suHe(g, 22) : suP(g, 34); g.he = he; s.P.push({g, x, y, ph: R() * 6}); }
  s.seq = [7]; for (let i = 0; i < 400; i++) { const a = s.seq[i], c = a % 5, r = Math.floor(a / 5); let b; do { const nc = clamp(c + Math.floor(R() * 3) - 1, 0, 4), nr = clamp(r + Math.floor(R() * 3) - 1, 0, 2); b = nr * 5 + nc; } while (b === a || (i > 0 && b === s.seq[i - 1])); s.seq.push(b); }
  s.hit = el("circle", {r: 40, fill: "none", stroke: "#fffbe6", "stroke-width": 8, opacity: 0}, s.mz); s.lt = suLight(s.mz, 26);
  s.str = g19Arrow(st, 760, 420, 1200, 150, {col: "#ffffff", w: 12, dash: "26 18"}); s.strX = xCross(st, 44);
  s.row = suRow(st, 80); s.lens = suLens(nG(st));
  s.ui = nG(st); s.qS = g19Label(s.ui, "straight out?", "#495057", 40); s.bump = [0, 1, 2].map(i => xWord(s.ui, ["BUMP!", "BOUNCE!", "BUMP!"][i], ["#ffd60a", "#ff8fa3", "#8ecbff"][i], 64));
  s.maze = g19Label(s.ui, "it is like a maze!", "#c1121f", 42); s.lapse = chip(s.ui, "⏩ TIME-LAPSE", "#1b1b3a", {fs: 34});
  s.cal = sCalendar(s.ui); s.yr = xT(s.cal, 0, 60, "years", 44, "#495057", {class: ""}); s.flip = el("rect", {x: -160, y: -86, width: 320, height: 280, rx: 14, fill: "#f8f9fa", stroke: "#ced4da", "stroke-width": 3}, s.cal); s.cal.appendChild(s.yr);
  s.bar = nG(s.ui); el("rect", xA({x: -330, y: -15, width: 660, height: 30, rx: 15, fill: "#fff", "stroke-width": 5}), s.bar); s.fill = el("rect", {x: -326, y: -11, width: 10, height: 22, rx: 11, fill: "#ffb703"}, s.bar); s.dot = el("circle", {r: 17, fill: "#fffbe6", stroke: "#e85d04", "stroke-width": 5}, s.bar);
  xT(s.bar, -330, -30, "core", 30, INK, {class: ""}); xT(s.bar, 330, -30, "surface", 30, INK, {class: ""});
  s.nasa = suNote(s.ui, ["about 170,000 years", "to climb out of the deep Sun (NASA)"], "#e85d04", 42);
  s.run = t => { const t0 = SC.mwOut.t0, t1 = SC.mwOut.t1, tNo = mA("j4b", "no", .02), tB = [mA("j4b", "bump", .15), mA("j4b", "bounce", .25), mA("j4b", "crashing", .5)], tMz = mA("j4b", "maze", .9), tCal = mT0("j4c") + .3, tK = mA("j4d", "thousand", .1), tT = mA("j4d", "ten", .3), tH = mA("j4d", "hundred", .55), tAg = mA("j4d", "ages", .9);
    const C = mwCam(t, {amp: .6}); s.core.run(t, C, {sp: .7, sq: .5, nearK: .5}); mwLay(s.mz, C, 1);
    s.P.forEach((p, i) => { p.cx = p.x + 7 * Math.sin(t * 2.1 + p.ph); p.cy = p.y + 7 * Math.cos(t * 1.7 + p.ph); });
    // the light's clock runs faster in the time-lapse
    const rate = u => 2.4 + 5 * ramp(u, tCal, tK), n = 60, h = Math.max(0, t - t0) / n; let ph = 0; for (let i = 0; i < n; i++) ph += h * rate(t0 + (i + .5) * h);
    const i0 = Math.floor(ph) % 399, u = ph - Math.floor(ph), A = s.P[s.seq[i0]], B = s.P[s.seq[i0 + 1]], lx = lerp(A.cx, B.cx, u), ly = lerp(A.cy, B.cy, u);
    s.lt.run(t, lx, ly, 1); s.tr.forEach((p, k) => { const j = i0 - k; if (j < 0) { op(p, 0); return; } const a = s.P[s.seq[j]], b = k ? s.P[s.seq[j + 1]] : {cx: lx, cy: ly}; set(p, "d", `M${f1(a.cx)} ${f1(a.cy)} L${f1(b.cx)} ${f1(b.cy)}`); op(p, (.7 - k * .1) * (k === 6 ? 1 - u : 1)); });
    s.P.forEach((p, i) => { const k = i === s.seq[i0] ? 1 + .35 * (1 - u) : 1; tf(p.g, `translate(${f1(p.cx)} ${f1(p.cy)}) scale(${k.toFixed(3)})`); if (p.g.he) suHeRun(p.g.q, t); });
    tf(s.hit, `translate(${f1(A.cx)} ${f1(A.cy)})`); set(s.hit, "r", f1(36 + 70 * u)); op(s.hit, .8 * (1 - u));
    const kS = on(t, t0 + .9, tNo + .9, .25); op(s.str, kS * .9); set(s.str, "stroke-dashoffset", f1(-t * 60)); mwPopB(s.qS, 1190, 120, t, t0 + 1.2, tNo + .9); tf(s.strX, `translate(980 285) scale(${Math.max(0, pop(t, tNo)).toFixed(3)})`); op(s.strX, on(t, tNo, tNo + .9, .15));
    s.bump.forEach((w, i) => xWordRun(w, [520, 930, 700][i], [150, 180, 690][i], t, tB[i], .8, [-8, 6, -4][i])); mwPopB(s.maze, 760, 118, t, tMz, tCal);
    s.row.run(t, {}); s.lens.run(t);
    // the calendar
    // FIX 18 Dec 2026 (checker): the calendar holds each number while Pip says it (1,000 on "A thousand years", 10,000 on "Ten
    // thousand", 100,000 on "A hundred thousand"), and turns on to NASA's 170,000 only on "Getting out takes ages"; pages flip only while it climbs
    const L = v => Math.log10(v), Y = u => u < tK ? lerp(0, 3, ease(ramp(u, tCal + .3, tK))) : u < tT ? lerp(3, 4, ease(ramp(u, tT - .45, tT - .05))) : u < tH ? lerp(4, 5, ease(ramp(u, tH - .45, tH - .05))) : lerp(5, L(170000), ease(ramp(u, tAg - .3, Math.max(tAg + .5, t1 - .6))));
    const yl = Y(t), moving = Math.abs(Y(t + .04) - yl) > 1e-4 || Math.abs(yl - Y(t - .04)) > 1e-4, yrs = Math.pow(10, yl);
    const snap = v => v >= 169000 ? 170000 : v < 10 ? Math.round(v) : +v.toPrecision(v < 1000 ? 1 : 2);
    s.cal.set(snap(yrs).toLocaleString("en-US")); set(s.cal.t, "font-size", 56); tf(s.cal, `translate(${f1(1300 + 4 * Math.sin(t))} ${f1(610 + 6 * Math.sin(t * 1.3))}) rotate(${(1.5 * Math.sin(t * .8)).toFixed(2)}) scale(${(.72 * Math.max(0, pop(t, tCal))).toFixed(3)})`); op(s.cal, t > tCal - .05 ? 1 : 0);
    const fu = (t * (2 + 6 * ramp(t, tCal, tK))) % 1; tf(s.flip, `translate(0 -86) scale(1 ${(1 - fu).toFixed(3)}) translate(0 86)`); op(s.flip, t > tCal + .3 && moving ? .9 * (1 - fu) : 0);
    const lk = ramp(t, tCal - .2, tCal + .2); tf(s.lapse, `translate(1300 420) scale(${(lk * (1 + .04 * Math.sin(t * 6))).toFixed(3)})`); op(s.lapse, lk);
    const pr = clamp(yrs / 170000); tf(s.bar, `translate(1290 ${f1(842 + 3 * Math.sin(t * 1.2))}) scale(${(.75 * Math.max(0, pop(t, tCal + .2))).toFixed(3)})`);   /* FIX 18 Dec 2026: off Basil's face */ op(s.bar, t > tCal + .15 ? 1 : 0); set(s.fill, "width", f1(10 + 642 * pr)); tf(s.dot, `translate(${f1(-320 + 642 * pr)} 0) scale(${(1 + .15 * Math.sin(t * 8)).toFixed(3)})`);
    mwPopB(s.nasa, 760, 130, t, tAg - .3, 1e9); };
  return s; })();

/* ======================================================================================================================
   mwSurf (j5 silent, j5a, j5b): the light breaks out of the surface. The Sun's limb fills the bottom of the frame: boiling grains, loops of
   glowing gas, the corona; black space above. Heart asks Basil what he sees: no flames, no smoke; it bubbles like hot porridge, and it
   glows because it is so hot (about 5,500 °C at the surface, NASA), like a red-hot stove ring, with no fire. */
S.mwSurf = (() => { const s = scene("mwSurf", "#0b0b2b", "#03010f"), st = xWhole(s), D = mwDefs();
  xBg(st, D.space); s.stars = suStars(st, 120, 9); s.cam = nG(st); s.sun = sSun(s.cam, 1500, {sd: 77, prom: 5, spots: 2}); tf(s.sun, "translate(810 2090)");
  s.gr = nG(s.cam); s.G = []; { const R = mwR(61); for (let i = 0; i < 46; i++) { const a = (-90 + (R() - .5) * 62) * Math.PI / 180, rr = 1500 - 30 - R() * 330, e = el("ellipse", {rx: 46 + R() * 50, ry: 20 + R() * 16, fill: "#fff7c2", opacity: .5}, s.gr); s.G.push({e, x: 810 + Math.cos(a) * rr, y: 2090 + Math.sin(a) * rr, ph: R() * 6, w: .8 + R() * 1.4, rot: a * 180 / Math.PI + 90}); } }
  s.out = mwDots(st, 70, {sd: 5, r: 6, col: "#fff3b0", ops: [.9, .65, .4]}); s.ring = el("ellipse", {rx: 60, ry: 18, fill: "none", stroke: "#fffbe6", "stroke-width": 10, opacity: 0}, st); s.lt = suLight(st, 34);
  s.inn = el("rect", {x: -700, y: -900, width: 3300, height: 3000, fill: D.core, opacity: 0}, st); s.row = suRow(st, 80);
  s.ui = nG(st); s.card = povCard17(s.ui, "📍 THE SURFACE OF THE SUN");
  s.cF = nG(s.ui); s.cFl = g19Label(s.cF, "🔥 flames?", INK, 46); s.xF = xCross(s.cF, 46); s.cS = nG(s.ui); s.cSl = g19Label(s.cS, "💨 smoke?", INK, 46); s.xS = xCross(s.cS, 46);
  s.por = g19Label(s.ui, "bubbling, like hot porridge", "#e85d04", 42); s.glow = suNote(s.ui, ["GLOWING HOT, not burning", "about 5,500 °C at the surface (NASA)"], "#d00000", 44);
  s.ins = mwCard(s.ui, 400, 290, {head: "LIKE A RED-HOT STOVE RING", hcol: "#d00000", hfs: 24, fill: "#22223b"}); { const c = s.ins.c; s.coilG = el("path", {fill: "none", stroke: "#ff9f1c", "stroke-width": 34, "stroke-linecap": "round", opacity: .4, filter: "url(#blur)"}, c); s.coil = el("path", {fill: "none", stroke: "#ff4d00", "stroke-width": 16, "stroke-linecap": "round"}, c); s.coilH = el("path", {fill: "none", stroke: "#ffe08a", "stroke-width": 5, "stroke-linecap": "round"}, c);
    let d = ""; for (let i = 0; i <= 140; i++) { const a = i * .19, r = 12 + i * .62; d += (i ? "L" : "M") + f1(Math.cos(a) * r) + " " + f1(18 + Math.sin(a) * r * .5); } [s.coilG, s.coil, s.coilH].forEach(e => set(e, "d", d)); xT(c, 0, 126, "it glows: no fire, no smoke", 26, "#fff", {class: ""}); }
  s.run = t => { const t0 = SC.mwSurf.t0, sj = xSeg("j5"), d0 = sj ? sj.t1 - sj.t0 : 2, tOut = t0 + d0 * .55, tQ = mA("j5a", "flames", .6), tQ2 = mA("j5a", "smoke", .9), tNF = mA("j5b", "flames", .05), tNS = mA("j5b", "smoke", .2), tPor = mA("j5b", "bubbling", .4), tGl = mA("j5b", "glows", .8);
    const rise = ease(ramp(t, t0 - .2, tOut + .5)), C = mwCam(t, {amp: .7}); s.stars.go(t, t * 6); mwLay(s.cam, C, 1); tf(s.cam, `translate(${f1(C.x)} ${f1(C.y + lerp(-760, 0, rise))}) rotate(${(C.r * .4).toFixed(2)} 810 2090)`);
    s.G.forEach(g => { const u = .5 + .5 * Math.sin(t * g.w + g.ph); tf(g.e, `translate(${f1(g.x)} ${f1(g.y)}) rotate(${f1(g.rot)}) scale(${(.6 + .6 * u).toFixed(3)})`); op(g.e, .12 + .5 * u); });
    op(s.inn, 1 - ramp(t, t0 + .1, tOut)); const ly = lerp(700, 300, ease(ramp(t, t0, tOut + 1))) + 10 * Math.sin(t * 1.4); s.lt.run(t, 810 + 8 * Math.sin(t), ly, 1.1);
    const ru = (t - tOut) / .9; set(s.ring, "rx", f1(60 + 520 * mOut(ru))); set(s.ring, "ry", f1(18 + 120 * mOut(ru))); tf(s.ring, "translate(810 600)"); op(s.ring, ru > 0 && ru < 1 ? .8 * (1 - ru) : 0);
    s.out.run(t, (q, i) => { if (t < tOut) return null; const u = ((t - tOut) * (.12 + .2 * q.d) + q.a) % 1; if ((t - tOut) * (.12 + .2 * q.d) + q.a < 1 && q.a > (t - tOut) * .3) return null; const x = 810 + (q.b - .5) * 2200; return [x + (x - 810) * u * .6, 610 - 760 * u - 60 * Math.abs(q.b - .5), 1.2 * (1 - u * .7)]; });
    s.row.run(t, {hot: .3}); 
    tf(s.card, `translate(560 128) scale(${Math.max(0, pop(t, tOut + .3)).toFixed(3)})`); op(s.card, on(t, tOut + .3, tQ - .2, .3));
    [[s.cF, s.xF, tQ, tNF, 520], [s.cS, s.xS, tQ2, tNS, 1010]].forEach(([g, x, a, b, px]) => { mwPopB(g, px, 150, t, a - .2, tPor + .2); tf(x, `scale(${Math.max(0, pop(t, b, .3)).toFixed(3)})`); op(x, t > b - .02 ? 1 : 0); });
    mwPopB(s.por, 700, 500, t, tPor, tGl - .1); mwPopB(s.glow, 620, 160, t, tGl, 1e9); s.ins.run(t, 1190, 560, tGl + .5, 1e9);
    const pu = .5 + .5 * Math.sin(t * 2.2); op(s.coilG, .35 + .4 * pu); set(s.coil, "stroke", mix("#e63900", "#ff7b00", pu)); op(s.coilH, .5 + .5 * pu); set(s.coilH, "stroke-dasharray", "30 22"); set(s.coilH, "stroke-dashoffset", f1(-t * 50)); };
  return s; })();

/* a small planet (not to scale): a shaded ball with its own look, turning */
function suPlanet(p, r, kind) { const g = nG(p), c = xClip(g, ["circle", {r}]), col = kind === "venus" ? ["#fff1c9", "#e9b872"] : ["#cfd2d6", "#7d8590"];
  el("circle", {r: r * 1.5, fill: xGrad([[0, col[0], .35], [1, col[0], 0]], "radialGradient", {cx: .5, cy: .5, r: .5})}, g).parentNode.insertBefore(g.lastChild, c);
  el("circle", {r, fill: xGrad([[0, col[0]], [1, col[1]]], "radialGradient", {cx: .3, cy: .4, r: .8})}, c); g.m = nG(c);
  for (let k = -1; k <= 2; k++) { if (kind === "venus") [-.5, 0, .5].forEach((y, i) => el("path", {d: `M${-r + k * 2 * r} ${y * r} q${r * .5} ${-r * .16} ${r} 0 t${r} 0`, fill: "none", stroke: "#d9a05b", "stroke-width": r * .16, opacity: .55}, g.m));
    else [[-.4, -.3, .22], [.3, .25, .3], [.5, -.45, .14], [-.2, .5, .16]].forEach(([x, y, q]) => el("circle", {cx: x * r + k * 2 * r, cy: y * r, r: q * r, fill: "#6c757d", opacity: .55}, g.m)); }
  el("circle", {r, fill: xGrad([[0, "#000", .55], [.5, "#000", .12], [1, "#000", 0]], "linearGradient", {x1: 1, y1: 0, x2: 0, y2: 0})}, c);
  g.run = t => tf(g.m, `translate(${f1(-mWrap(t * r * .25, 2 * r))} 0)`); return g; }

/* ======================================================================================================================
   mwSpace (j6 silent, j6a-j6c): the light is free. The Sun on the left (bubbling, corona), Earth on the right, Mercury and Venus at their
   real shares of the way (0.39 and 0.72); sizes not to scale. A stopwatch starts on "start"; the light passes Mercury and Venus as Momo
   names them, and reaches Earth as Pip stops the clock on 8:20 (150 million km; NASA). */
S.mwSpace = (() => { const s = scene("mwSpace", "#0b0b2b", "#03010f"), st = xWhole(s), D = mwDefs(), SX = 10, SY = 330, EX = 1500, EY = 610;
  xBg(st, D.space); s.stars = suStars(st, 150, 3); s.w = nG(st); s.sun = sSun(s.w, 200, {sd: 12, prom: 3}); tf(s.sun, `translate(${SX} ${SY})`);
  s.path = el("path", {d: `M${SX} ${SY} L${EX} ${EY}`, fill: "none", stroke: "#fff", "stroke-width": 4, "stroke-dasharray": "4 20", "stroke-linecap": "round", opacity: .5}, s.w);
  s.beam = el("path", {fill: "none", stroke: xGrad([[0, "#fff3b0", 0], [1, "#fffbe6", .95]], "linearGradient", {x1: 0, y1: 0, x2: 1, y2: 0}), "stroke-width": 16, "stroke-linecap": "round"}, s.w);
  s.wave = el("path", {fill: "none", stroke: "#fffbe6", "stroke-width": 5, "stroke-linecap": "round", opacity: .8}, s.w);
  const at = f => [lerp(SX, EX, f), lerp(SY, EY, f)];
  s.me = suPlanet(s.w, 20, "mercury"); s.ve = suPlanet(s.w, 32, "venus"); s.eaG = nG(s.w); s.ea = g19Globe(s.eaG, 92); s.day = el("circle", {r: 150, fill: D.light, opacity: 0}, s.eaG);
  s.lMe = g19Label(s.w, "Mercury", INK, 30); s.lVe = g19Label(s.w, "Venus", INK, 30); s.lEa = g19Label(s.w, "Earth", INK, 34); s.lSu = g19Label(s.w, "the Sun", INK, 34);
  s.arr = el("circle", {r: 60, fill: "none", stroke: "#fffbe6", "stroke-width": 10, opacity: 0}, s.w); s.lt = suLight(s.w, 26); s.row = suRow(st, 80);
  s.ui = nG(st); s.ck = nG(s.ui); el("rect", xA({x: -230, y: -100, width: 460, height: 200, rx: 36, fill: "#10131f", stroke: "#fff", "stroke-width": 7, filter: "url(#sh)"}), s.ck); s.ckR = el("rect", {x: -214, y: -84, width: 428, height: 168, rx: 26, fill: "none", stroke: "#06d6a0", "stroke-width": 8, opacity: 0}, s.ck);
  emo(s.ck, -160, -12, 66, "⏱"); s.ckT = xT(s.ck, 50, 12, "0:00", 110, "#fffbe6", {class: "", "font-family": "monospace"}); s.ckS = xT(s.ck, 30, 70, "minutes : seconds", 26, "#adb5bd", {class: ""});
  s.km = g19Label(s.ui, "000,000,000 km from the Sun", "#0077b6", 34); s.kmT = s.km.querySelector("text");
  s.nts = g19Label(s.ui, "sizes and distances: not to scale", "#6c757d", 26); s.fin = suNote(s.ui, ["8 minutes 20 seconds", "150 million km, at the speed of light"], "#e85d04", 44);
  s.run = t => { const t0 = SC.mwSpace.t0, tSt = mA("j6a", "start", .3), tMe = mA("j6b", "mercury", .7), tVe = mA("j6b", "venus", .95), tEa = mA("j6c", "stop", .25), tFin = mA("j6c", "eight", .5);
    const K = [[tSt, 0], [tMe, 193.5], [tVe, 361.5], [tEa, 500]]; let sec = 0; if (t >= tEa) sec = 500; else for (let i = 0; i < 3; i++) if (t >= K[i][0] && t < K[i + 1][0]) sec = lerp(K[i][1], K[i + 1][1], (t - K[i][0]) / (K[i + 1][0] - K[i][0]));
    const f = t < tSt ? .135 : lerp(.135, .94, sec / 500), fr = sec / 500, C = mwCam(t, {amp: .6, x: -30 * (fr - .5)}); s.stars.go(t, t * 5 + fr * 120); mwLay(s.w, C, 1);
    const [lx, ly] = at(f), pre = ramp(t, t0, t0 + .8); s.lt.run(t, lx + (t < tSt ? 6 * Math.sin(t * 5) : 0), ly, .5 + .7 * pre);
    const [bx, by] = at(Math.max(.135, f - .22)); set(s.beam, "d", `M${f1(bx)} ${f1(by)} L${f1(lx)} ${f1(ly)}`); op(s.beam, t > tSt ? 1 : 0);
    { const ang = Math.atan2(EY - SY, EX - SX), ca = Math.cos(ang), sa = Math.sin(ang); let d = ""; for (let i = 0; i <= 40; i++) { const u = i / 40, L = -260 * u * clamp((f - .135) * 8), o = 13 * Math.sin(u * 22 - t * 26) * (1 - u); d += (i ? "L" : "M") + f1(lx + L * ca - o * sa) + " " + f1(ly + L * sa + o * ca); } set(s.wave, "d", d); op(s.wave, t > tSt && t < tEa + .3 ? .8 : 0); }
    const [mx, my] = at(.135 + .805 * .387), [vx, vy] = at(.135 + .805 * .723), ex = EX, ey = EY;
    tf(s.me, `translate(${f1(mx)} ${f1(my - 2 + 4 * Math.sin(t * 1.3))})`); s.me.run(t); tf(s.ve, `translate(${f1(vx)} ${f1(vy + 4 * Math.sin(t * 1.1 + 1))})`); s.ve.run(t); tf(s.eaG, `translate(${ex} ${f1(ey + 5 * Math.sin(t * .9))})`); s.ea.view(70 + t * 9, 8);
    const pass = (T) => 1 + .35 * Math.exp(-Math.pow((t - T) * 2.2, 2)); tf(s.lMe, `translate(${f1(mx)} ${f1(my + 66)}) scale(${pass(tMe).toFixed(3)})`); tf(s.lVe, `translate(${f1(vx)} ${f1(vy + 80)}) scale(${pass(tVe).toFixed(3)})`); tf(s.lEa, `translate(${ex} ${ey - 135})`); tf(s.lSu, `translate(150 ${f1(600 + 4 * Math.sin(t))})`);
    [s.lMe, s.lVe, s.lEa, s.lSu].forEach((l, i) => op(l, ramp(t, t0 + .5 + i * .15, t0 + .9 + i * .15)));
    const au = (t - tEa) / 1.1; set(s.arr, "r", f1(92 + 180 * mOut(au))); tf(s.arr, `translate(${ex} ${ey})`); op(s.arr, au > 0 && au < 1 ? .9 * (1 - au) : 0); op(s.day, .55 * ramp(t, tEa - .1, tEa + .4) * (.8 + .2 * Math.sin(t * 4)));
    s.row.run(t, {hot: .25});
    const m = Math.floor(sec / 60), sc = Math.floor(sec % 60); s.ckT.textContent = m + ":" + String(sc).padStart(2, "0"); set(s.ckT, "fill", t >= tEa ? "#06d6a0" : "#fffbe6"); op(s.ckR, t >= tEa ? 1 : 0);
    tf(s.ck, `translate(${f1(700 + 4 * Math.sin(t * .8))} ${f1(160 + 5 * Math.sin(t * 1.2))}) scale(${(Math.max(0, pop(t, t0 + .5)) * (t >= tEa ? 1 + .12 * Math.exp(-(t - tEa) * 4) : 1) * (t > tSt && t < tEa ? 1 + .012 * Math.sin(t * 25) : 1)).toFixed(3)})`); op(s.ck, t > t0 + .45 ? 1 : 0);
    s.kmT.textContent = Math.round(fr * 150).toLocaleString("en-US") + ",000,000 km from the Sun"; if (fr === 0) s.kmT.textContent = "0 km from the Sun"; mwPopB(s.km, 700, 318, t, tSt + .2, tFin); mwPopB(s.nts, 1010, 800, t, t0 + 1.2, 1e9); mwPopB(s.fin, 700, 330, t, tFin, 1e9); };
  return s; })();

/* ======================================================================================================================
   mwEarth (j7 silent, j7a, j7b): the globe turns to Singapore and we drop through the clouds onto the map (Heart asks what our light does
   here). Momo, standing on the sand, answers: it warms the land and the sea. (18 Dec 2026: the leaf and the solar panel answers, j7c and
   j7d, were cut, as they are said in the Textbook links; their drawing stays but never shows.) */
S.mwEarth = (() => { const s = scene("mwEarth", "#03001c", "#10002b"), st = xWhole(s), D = mwDefs();
  s.A = sG(st); xBg(s.A, D.space); s.camA = sG(s.A);   /* 18 Dec 2026: the sky is full-frame, outside the zoom, so its edge never shows */ s.stars = suStars(s.camA, 100, 14); s.gl = g19Globe(s.camA, 300); tf(s.gl, "translate(810 480)"); s.gl.view(103.8, 1.35);
  s.pinA = s.gl.pin(103.8, 1.35, "#e63946", "Singapore", {fs: 40}); s.ltA = suLight(st, 30);
  s.M = sG(st); s.camM = sG(s.M); /* 18 Dec 2026 (round 2): the detailed map (ep25/geo25_sg.py): Singapore yellow, Johor and the Riau Islands pale green, as in EP24, and its four big islands named */ g19Map(s.camM, GEO25.SG, {main: "sg", mainCol: "#ffd166", land: "#d8f3dc"}); s.isl = [["Jurong Island", 189, 71], ["Sentosa", 165, 10], ["Pulau Ubin", 0, -75], ["Pulau Tekong", 128, 266]].map(([n, dx, dy]) => { const g = pLab(s.camM, dx, dy, n, "#495057", 36); g.p = GEO25.SG.isl[n]; return g; }); s.pinM = g19Pin(s.camM, "#e63946", .45); s.pr = el("circle", {r: 10, fill: "none", stroke: "#e63946", "stroke-width": 3}, s.camM); s.clouds = [0, 1, 2, 3, 4, 5].map(i => { const g = sG(s.M); el("ellipse", {rx: 360, ry: 120, fill: "#fff", opacity: .9}, g); return g; }); s.ltM = suLight(s.M, 30);
  s.L = sG(st); eBg(s.L, "#8ecae6", "#e0fbfc"); s.sunL = sSkySun(s.L, 70); tf(s.sunL, "translate(1250 40)"); s.sea = el("rect", {x: -700, y: 560, width: 3300, height: 600, fill: "#219ebc"}, s.L);
  s.wv = []; for (let i = 0; i < 12; i++) s.wv.push(el("path", {d: "M0 0 q25 -14 50 0 t50 0", fill: "none", stroke: "#fff", "stroke-width": 5, opacity: .5}, s.L));
  el("path", xA({d: "M-700 560 L300 560 Q500 600 700 1200 H-700 Z", fill: "#f4a261"}), s.L); s.hL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => el("path", {d: "M0 0 q-14 -30 0 -60 t0 -60", fill: "none", stroke: "#ff9f1c", "stroke-width": 7, "stroke-linecap": "round"}, s.L));
  s.rayL = [0, 1, 2, 3].map(i => g19Arrow(s.L, 1180 - i * 20, 110 + i * 10, 260 + i * 330, 600, {col: "#ffd60a", w: 12, dash: "30 18"})); s.ltL = suLight(s.L, 28); s.wL = sGlow(s.L, 520, "#ffd166", .5); s.wL2 = sGlow(s.L, 520, "#ffd166", .4); s.warm = g19Label(s.L, "warms the land and the sea", "#e85d04", 46);
  s.F = sG(st); eBg(s.F, "#caffbf", "#e9f5db"); s.leaf = sG(s.F); el("path", xA({d: "M-420 60 Q-200 -330 260 -260 Q420 -120 300 80 Q20 300 -420 60 Z", fill: "#52b788", "stroke-width": 9}), s.leaf);
  el("path", {d: "M-420 60 Q0 -60 300 -150", fill: "none", stroke: "#2d6a4f", "stroke-width": 9}, s.leaf); [[-250, -20], [-80, -70], [90, -110]].forEach(([x, y]) => el("path", {d: `M${x} ${y} q40 -80 100 -110 M${x} ${y} q60 60 120 70`, fill: "none", stroke: "#2d6a4f", "stroke-width": 5}, s.leaf));
  el("rect", xA({x: -480, y: 60, width: 40, height: 400, fill: "#b7e4c7", "stroke-width": 6}), s.leaf); s.lGl = sGlow(s.leaf, 300, "#fff3b0", .7); s.ltF = suLight(s.F, 28); s.food = g19Label(s.F, "the leaf makes food", "#2d6a4f", 46); s.rayF = g19Arrow(s.F, 1380, 60, 1000, 330, {col: "#ffb703", w: 14, dash: "30 18"});
  s.sug = [0, 1, 2, 3, 4].map(i => { const g = sG(s.F); el("path", {d: "M0 -16 L14 -8 V8 L0 16 L-14 8 V-8 Z", fill: "#fff", stroke: "#2d6a4f", "stroke-width": 4, "stroke-linejoin": "round"}, g); return g; });
  s.P = sG(st); eBg(s.P, "#8ecae6", "#e0fbfc"); s.sunP = sSkySun(s.P, 70); tf(s.sunP, "translate(380 60)"); s.blk = sHDB(s.P, 700, 900, {col: "#fefae0"}); s.pan = [0, 1, 2].map(i => sPanel(s.P, 200)); s.cab = el("path", {d: "M1080 120 V300 H940 V560", fill: "none", stroke: INK, "stroke-width": 10, "stroke-dasharray": "600", "stroke-dashoffset": 600}, s.P);
  s.spk = el("circle", {r: 12, fill: "#ffd60a", stroke: "#fff", "stroke-width": 4}, s.P); s.rayP = g19Arrow(s.P, 470, 90, 880, 190, {col: "#ffb703", w: 14, dash: "30 18"}); s.ltP = suLight(s.P, 28); s.elec = g19Label(s.P, "⚡ electricity", "#0077b6", 50);
  s.row = [["land and sea", "🌊"], ["leaf", "🍃"], ["solar panel", "🔆"]].map(([n, e], i) => { const g = sG(st); el("rect", xA({x: -200, y: -44, width: 400, height: 88, rx: 44, fill: "#fff", "stroke-width": 6}), g); emo(g, -140, 0, 50, e); xT(g, 30, 16, n, 44, INK, {class: ""}); return g; });
  s.bd = ["momo", "basil", "pip"].map(w => xBud(st, w)); s.sgCard = povCard(st, "📍 SINGAPORE");
  s.run = t => { const t0 = SC.mwEarth.t0, tM = Math.min(mT0("j7a") - .1, t0 + 1.5), tL = mT0("j7b") - .25, tF = mT0("j7c") - .25, tP = mT0("j7d") - .25, tW = mA("j7b", "warms", .25), tFd = mA("j7c", "food", .85), tEl = mA("j7d", "electricity", .85);
    xVis(s.A, t < tM); xVis(s.M, xIn(t, tM, tL)); xVis(s.L, xIn(t, tL, tF)); xVis(s.F, xIn(t, tF, tP)); xVis(s.P, t >= tP);
    const ka = ease(ramp(t, t0 - .2, tM)); s.stars.go(t, t * 8); s.gl.view(lerp(70, 103.8, ka), 1.35); tf(s.camA, `translate(810 480) scale(${lerp(.35, 2.6, ka).toFixed(3)}) translate(-810 -480)`); s.gl.pinRun(s.pinA, t, t0 + .5); s.ltA.run(t, 810, lerp(60, 470, ka), 1); op(s.ltA, t < tM ? 1 : 0);
    /* 18 Dec 2026 (round 2): the clouds part over the whole of Singapore and the camera only eases in a little, so the four big islands stay in view and
       named to the cut (it used to dive to the pin at 2.2x, so the islands never showed). The pin and its ring keep their size on screen, and the light
       lands on the pin. From .78: the map's edges stay off the frame. */
    const km = ease(ramp(t, tM, tM + 1.3)), kz = ease(ramp(t, tM, tL)), [hx, hy] = GEO25.SG.home, zz = lerp(.78, .95, kz) * (1 + .03 * Math.sin(t * .8)), cx = lerp(810, 825, kz), cy = lerp(480, 475, kz);
    tf(s.camM, `translate(810 480) scale(${zz.toFixed(3)}) translate(${f1(-cx)} ${f1(-cy)})`); g19PinRun(s.pinM, hx, hy, t, tM + .4, .85 / zz);
    const tI = Math.max(tM + .9, mA("j7a", "singapore", .3) - .1); s.isl.forEach((g, i) => popAt(g, g.p[0], g.p[1], t, tI + .2 * i));
    const pu = (t * .9) % 1, kl = ease(ramp(t, tM, tM + 2.4)); tf(s.pr, `translate(${hx} ${hy}) scale(${(2 / zz).toFixed(3)})`); set(s.pr, "r", f1(8 + 40 * pu)); op(s.pr, t > tM + .6 ? 1 - pu : 0);
    s.ltM.run(t, lerp(810, 810 + (hx - cx) * zz, kl) + 10 * Math.sin(t * 2), lerp(-80, 480 + (hy - cy) * zz - 40, kl) + 8 * Math.sin(t * 3), 1 - .5 * ramp(t, tM + 2, tM + 2.6));
    s.clouds.forEach((c, i) => { const z = clamp(km * 1.3 - i * .1); tf(c, `translate(${f1(810 + (i % 2 ? 1 : -1) * (200 + 900 * z) + i * 40 + 30 * Math.sin(t * .5 + i))} ${200 + i * 140}) scale(${(1 + 2 * z).toFixed(3)})`); op(c, .9 * (1 - z)); });
    showCard(s.sgCard, t, tM, tL + .2, 140);
    // land and sea
    const kL = ramp(t, tL, tL + 1.2); s.ltL.run(t, lerp(1180, 420, kL), lerp(100, 600, kL), 1); op(s.ltL, kL < 1 ? 1 : 0); tf(s.wL, "translate(300 720)"); tf(s.wL2, "translate(1150 760)"); const wk = ramp(t, tW, tW + .6) * (.8 + .2 * Math.sin(t * 3)); op(s.wL, wk); op(s.wL2, wk);
    s.rayL.forEach((r, i) => { set(r, "stroke-dashoffset", f1(-t * 90)); op(r, .7 * ramp(t, tL + .2 + i * .1, tL + .6 + i * .1)); });
    s.wv.forEach((w, i) => tf(w, `translate(${f1(-100 + i * 170 + 40 * Math.sin(t * .8 + i))} ${f1(640 + (i % 3) * 70 + 6 * Math.sin(t * 1.5 + i))})`));
    s.hL.forEach((h, i) => { const u = ((t - tL) * .7 + i * .17) % 1; tf(h, `translate(${-80 + i * 160} ${f1((i % 2 ? 760 : 700) - 50 * u)})`); op(h, t > tW && (i < 1 || i > 2) ? .8 * Math.sin(Math.PI * u) : 0); }); mwPopB(s.warm, 760, 400, t, tW + .2, 1e9);
    // leaf
    const kF = ramp(t, tF, tF + .8); tf(s.leaf, `translate(800 520) scale(${(1 + .06 * kF).toFixed(3)}) rotate(${f1(-8 + 3 * Math.sin(t * 1.4))} -440 260)`); set(s.rayF, "stroke-dashoffset", f1(-t * 80)); op(s.rayF, ramp(t, tF + .3, tF + .7)); s.ltF.run(t, lerp(1400, 820, kF), lerp(-60, 400, kF), 1); op(s.ltF, kF < 1 ? 1 : 0);
    tf(s.lGl, "translate(0 -60)"); op(s.lGl, kF * (.5 + .3 * Math.sin(t * 4))); mwPopB(s.food, 1230, 560, t, tFd, 1e9);
    s.sug.forEach((g, i) => { const u = ((t - tFd) * .45 + i * .2) % 1; tf(g, `translate(${f1(lerp(820, 340, u))} ${f1(lerp(430, 640, u) + 14 * Math.sin(u * 9 + i))}) scale(${(.7 + .5 * Math.sin(Math.PI * u)).toFixed(3)})`); op(g, t > tFd ? Math.sin(Math.PI * u) : 0); });
    // solar panel
    tf(s.blk, "translate(940 1100)"); s.pan.forEach((g, i) => { tf(g, `translate(${760 + i * 210} 220)`); g.shine(ramp(t, tP + .6 + i * .1, tP + 1.2 + i * .1) * (.8 + .2 * Math.sin(t * 3 + i))); });
    const kP = ramp(t, tP, tP + .7); s.ltP.run(t, lerp(420, 900, kP), lerp(80, 160, kP), 1); op(s.ltP, kP < 1 ? 1 : 0); set(s.rayP, "stroke-dashoffset", f1(-t * 80)); op(s.rayP, ramp(t, tP + .3, tP + .7)); set(s.cab, "stroke-dashoffset", 600 * (1 - ramp(t, tEl - .5, tEl + .2)));
    { const u = ((t - tEl) * .9) % 1, L = u * 600, x = L < 180 ? 1080 : L < 320 ? 1080 - (L - 180) : 940, y = L < 180 ? 120 + L : L < 320 ? 300 : 300 + (L - 320); tf(s.spk, `translate(${f1(x)} ${f1(y)})`); op(s.spk, t > tEl + .2 ? 1 : 0); }
    s.blk.lit(ramp(t, tEl + .2, tEl + .9)); mwPopB(s.elec, 1330, 500, t, tEl, 1e9);
    // 18 Dec 2026: the leaf and the solar panel are said once now (Textbook links), so the row of three chips is gone, and Momo stands on the sand, not on the sea.
    const rk = [tW, mA("j7c", "leaf", .15), mA("j7d", "solar", .3)], row = tF < 1e8; s.row.forEach((g, i) => { popAt(g, 330 + i * 400, 110, t, Math.max(tL, rk[i] - .1)); set(g.firstChild, "fill", t > rk[i] && (i === 2 || t < rk[i + 1]) ? "#ffe066" : "#fff"); op(g, row && t >= tL ? 1 : 0); });
    const W = ["momo", "basil", "pip"], tt = [tL, tF, tP, 1e9]; s.bd.forEach((b, i) => { const v = t >= tt[i] && t < tt[i + 1]; op(b, v ? 1 : 0); if (v) xShow(b, [150, 180, 200][i], 900, 300 * Math.max(.01, pop(t, tt[i] + .1)), "sit", t, {flip: false}); }); };
  return s; })();
