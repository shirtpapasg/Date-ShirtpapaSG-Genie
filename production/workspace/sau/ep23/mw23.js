/* ep23/mw23.js: TheOneApp, Explored EP23 v2 (17 Dec 2026), the Socratic micro-journey (ep23/SCRIPT_v2_socratic.md, handbook Rule 17 Dec 2026).
   You and the three buddies shrink and become tiny bits of lake water at the top of Dal Lake as winter comes. Each buddy floats beside you
   inside a glassy droplet (the Explained buddy motion: buddy_motion.js's xShow, lip-synced from MOUTH); Heart only asks, points and names;
   every idea lands on a buddy's line. The tools are the EP21 pilot's and EP22's (ep22/mw22.js), copied and turned to a lake in winter:
     depth   4 layers moving at different rates with the camera: the far hills, houseboats and sky (0.35), the water with its tiny bits and
             the fish (0.7), the buddies' droplets (1), near bubbles, snowflakes and ice crystals drifting past big and soft (1.7); our own
             droplet is the glassy rim round the whole frame;
     light   a low winter Sun and its glitter on the water, shafts of light and ripples of light under water, a glint on every droplet,
             pale light through the ice, the sparkle of frost as it spreads;
     real    Dal Lake (houseboats, hills, chinar trees), carp with scales, barbels and open eyes, ice floating with about nine-tenths under
             water, thermometers that read real values;
     camera  gentle drift and roll; a tip under the surface when we sink; slow motion as the frost spreads and the rings lock (j5);
     motion  every object keeps moving after it appears (labels float, bits jiggle, fish swim the way they face, snow falls, the Sun glitters).
   Scenes: mwTop (j1a-j1e), mwSink (j2a, j2c), mwTurn (j3, j3a, j3b), mwCold (j4a-j4d), mwFreeze (j5, j5a-j5g), mwLid (j6a-j6e), mwUnder
   (j7a-j7f). The dive in (povDive, j0) and the way back (povGrow, jG) are in pov.js. Then, back at normal size: lastQ (last time's answer,
   before the journey), fair and blocks (the buddies' sink/float test). Every frame depends only on t. Load after pov.js.
   Rule 3: gentle (no flash, no strobe, calm fish, no fish in the what-if). Rule 9: ice floats about nine-tenths under; the tiny bits of water
   are the kit's dots and six-sided rings, far bigger than real life (tagged). v2 never says "particles". */

/* ---------- small tools (as ep22/mw22.js) ---------- */
const nG = (p, a) => el("g", a || {}, p);
const mwR = s => { let x = s % 2147483647 || 1; return () => (x = (x * 16807) % 2147483647) / 2147483647; };
const mwN = (t, s = 0) => .5 * Math.sin(t * 1.13 + s * 7.1) + .3 * Math.sin(t * 2.31 + s * 3.7) + .2 * Math.sin(t * 3.97 + s * 1.3);
const mT0 = id => { const s = xSeg(id); return s ? s.t0 : 1e9; };
const mT1 = id => { const s = xSeg(id); return s ? s.t1 : 1e9; };
const mA = (id, w, f = .5) => xW(id, w, f);
const f1 = v => (+v).toFixed(1);
let MWD = null;
function mwDefs() { if (MWD) return MWD; const R = {cx: .5, cy: .5, r: .5};
  MWD = {glass: xGrad([[0, "#ffffff", 0], [.62, "#e0fbfc", .03], [.86, "#bde9f7", .26], [.96, "#ffffff", .6], [1, "#ffffff", .85]], "radialGradient", R),
    tint: xGrad([[0, "#a9def9", .1], [1, "#4cc9f0", .24]], "radialGradient", R),
    frost: xGrad([[0, "#ffffff", .05], [.6, "#e8f7ff", .3], [.9, "#ffffff", .75], [1, "#ffffff", .95]], "radialGradient", R),
    glow: xGrad([[0, "#fffbea", 1], [.25, "#fff3b0", .6], [.6, "#ffe8a3", .18], [1, "#ffe8a3", 0]], "radialGradient", R),
    lens: xGrad([[0, "#ffffff", 0], [.76, "#ffffff", 0], [.91, "#cfefff", .16], [1, "#9fd6f2", .5]], "radialGradient", R),
    lensF: xGrad([[0, "#ffffff", 0], [.66, "#ffffff", 0], [.88, "#eaf8ff", .4], [1, "#ffffff", .85]], "radialGradient", R),
    bok: xGrad([[0, "#ffffff", .3], [.55, "#dff6ff", .14], [1, "#dff6ff", 0]], "radialGradient", R),
    warm: xGrad([[0, "#ffb36b", .55], [.6, "#ff9f1c", .22], [1, "#ff9f1c", 0]], "radialGradient", R),
    ray: xGrad([[0, "#e9fbff", .5], [.6, "#cdf1ff", .14], [1, "#cdf1ff", 0]]),
    uw: xGrad([[0, "#58add0", .93], [.45, "#22678f", .96], [1, "#0b3554", .98]]),
    uwC: xGrad([[0, "#7fb6cf", .93], [.45, "#3b7696", .96], [1, "#123f5e", .98]]),
    ice: xGrad([[0, "#f6fcff", .96], [.5, "#d3eefb", .95], [1, "#a8d8f0", .95]]),
    deep: xGrad([[0, "#0b3554", 0], [1, "#062238", .85]])};
  return MWD; }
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
/* hundreds of tiny dots in three paths (cheap); g.run(t, fn) where fn(q, i, t) -> [x, y, size] or null */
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
/* a floating inset card with its own clip; g.c is the inside; g.run(t, x, y, a, b, s) */
function mwCard(p, w, h, o = {}) { const g = nG(p); g.w = w; g.h = h;
  el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: o.rx || 34, fill: o.fill || "#ffffff", "stroke-width": 7, filter: "url(#sh)"}), g);
  g.c = xClip(g, ["rect", {x: -w / 2 + 4, y: -h / 2 + 4, width: w - 8, height: h - 8, rx: (o.rx || 34) - 3}]);
  if (o.head) { g.hd = chip(g, o.head, o.hcol || "#1b1b3a", {fs: o.hfs || 32}); tf(g.hd, `translate(0 ${-h / 2})`); op(g.hd, 1); }
  g.run = (t, x, y, a, b, s = 1) => { const k = Math.max(0, pop(t, a, .45)) * (1 - ramp(t, b - .25, b)); tf(g, `translate(${f1(x + 5 * Math.sin(t * .9))} ${f1(y + 8 * Math.sin(t * 1.3))}) rotate(${(.8 * Math.sin(t * .7)).toFixed(2)}) scale(${(s * k).toFixed(3)})`); op(g, t > a - .05 && t < b ? 1 : 0); };
  return g; }

/* ---------- a buddy as a tiny bit of water, inside their own glassy droplet. Local: the droplet's centre at (0, 0), radius R.
   g.run(t, x, y, o): o.k (scale: squeezed < 1, spread out > 1), o.op, o.tilt (deg), o.pose, o.frost (0..1: frozen: a frosty rim, six
   little ice arms, the wobble stops) ---------- */
function mwDrop(p, who, R = 105) { const g = nG(p), D = mwDefs(); g.who = who; g.R = R;
  g.arms = nG(g); for (let i = 0; i < 6; i++) { const a = nG(g.arms, {transform: `rotate(${i * 60})`}); el("path", {d: `M0 ${-R * .96} V${-R * 1.3} M${-R * .1} ${-R * 1.16} L0 ${-R * 1.06} L${R * .1} ${-R * 1.16}`, stroke: "#ffffff", "stroke-width": R * .07, "stroke-linecap": "round", fill: "none"}, a);
    el("path", {d: `M0 ${-R * .96} V${-R * 1.3} M${-R * .1} ${-R * 1.16} L0 ${-R * 1.06} L${R * .1} ${-R * 1.16}`, stroke: "#8fd0ee", "stroke-width": R * .025, "stroke-linecap": "round", fill: "none"}, a); }
  g.bub = nG(g); g.inner = xClip(g.bub, ["circle", {r: R - 2}]); el("circle", {r: R, fill: D.tint}, g.inner);
  g.bud = xBud(g.inner, who, false);
  el("circle", {r: R, fill: D.glass}, g.bub); g.fr = el("circle", {r: R, fill: D.frost, opacity: 0}, g.bub);
  g.hex = el("path", {d: [0, 1, 2, 3, 4, 5].map(i => (i ? "L" : "M") + f1(R * .97 * Math.cos(i * Math.PI / 3 + Math.PI / 6)) + " " + f1(R * .97 * Math.sin(i * Math.PI / 3 + Math.PI / 6))).join(" ") + " Z", fill: "none", stroke: "#ffffff", "stroke-width": R * .05, "stroke-linejoin": "round", opacity: 0}, g.bub);
  el("circle", {r: R, fill: "none", stroke: "#ffffff", "stroke-width": Math.max(3, R * .035), opacity: .85}, g.bub);
  el("circle", {r: R + 3, fill: "none", stroke: "#0b4f8a", "stroke-width": 3, opacity: .3}, g.bub);
  el("ellipse", {cx: -R * .4, cy: -R * .52, rx: R * .28, ry: R * .11, fill: "#fff", opacity: .85, transform: `rotate(-38 ${-R * .4} ${-R * .52})`}, g.bub);
  el("circle", {cx: R * .52, cy: R * .5, r: R * .055, fill: "#fff", opacity: .7}, g.bub);
  g.gl = mwGlint(g.bub, R * .28);
  g.run = (t, x, y, o = {}) => { const sp = mwSpk(who, t), fr = clamp(o.frost || 0), k = (o.k || 1) * (1 + .06 * sp), ph = who.length * 1.7;
    tf(g, `translate(${f1(x)} ${f1(y)}) rotate(${f1(o.tilt || 0)}) scale(${k.toFixed(4)})`); op(g, o.op === undefined ? 1 : o.op);
    const w = .022 * (1 - .8 * fr), sx = 1 + w * Math.sin(t * 3.6 + ph), sy = 1 - w * Math.sin(t * 3.6 + ph); tf(g.bub, `scale(${sx.toFixed(4)} ${sy.toFixed(4)})`);
    xShow(g.bud, 0, R * .74, R * 1.32, o.pose || "sit", t, {});
    mwGlintRun(g.gl, -R * .42, -R * .55, t, ph, 1); op(g.fr, .8 * fr); op(g.hex, .55 * fr * (.8 + .2 * Math.sin(t * 2.1 + ph)));
    op(g.arms, fr); tf(g.arms, `rotate(${f1(4 * Math.sin(t * .6 + ph))}) scale(${(.6 + .4 * fr + .03 * Math.sin(t * 2.6 + ph)).toFixed(3)})`); };
  return g; }
function mwDrops(p, R = 105) { return {basil: mwDrop(p, "basil", R), momo: mwDrop(p, "momo", R), pip: mwDrop(p, "pip", R)}; }

/* ---------- our own droplet: the glassy rim round the frame (we look out through it); o.frost: its rim frosts over ---------- */
function mwLens(p) { const g = nG(p), D = mwDefs();
  g.v = el("ellipse", {cx: 810, cy: 480, rx: 1240, ry: 790, fill: D.lens}, g);
  g.f = el("ellipse", {cx: 810, cy: 480, rx: 1240, ry: 790, fill: D.lensF, opacity: 0}, g);
  g.hi = el("path", {d: "M-120 330 Q-20 10 380 -50", fill: "none", stroke: "#fff", "stroke-width": 30, "stroke-linecap": "round", opacity: .26}, g);
  g.hi2 = el("path", {d: "M1560 960 Q1720 820 1760 600", fill: "none", stroke: "#fff", "stroke-width": 12, "stroke-linecap": "round", opacity: .2}, g);
  g.run = (t, o = {}) => { const k = o.op === undefined ? 1 : o.op; op(g.v, k); op(g.hi, .26 * k); op(g.hi2, .2 * k); op(g.f, k * clamp(o.frost || 0) * (.9 + .1 * Math.sin(t * 1.7)));
    tf(g.hi, `translate(${f1(8 * Math.sin(t * .5))} ${f1(5 * Math.sin(t * .7))})`); };
  return g; }
/* near things drifting past, big and out of focus (bubbles under water, snowflakes in the air); g.run(t, ang (deg, the way they move), speed, k) */
function mwNear(p, n = 10, sd = 5, o = {}) { const g = nG(p), D = mwDefs(), R = mwR(sd); g.b = [];
  for (let i = 0; i < n; i++) { const e = nG(g), r = (o.r0 || 26) + R() * (o.r1 || 50); el("circle", {r, fill: D.bok}, e); if (o.ring !== false) el("circle", {r: r * .82, fill: "none", stroke: "#fff", "stroke-width": r * .06, opacity: .22}, e); g.b.push({e, x: R(), y: R(), p: R(), s: .6 + R() * .8}); }
  g.run = (t, ang = 270, sp = .06, k = 1) => { const dx = Math.cos(ang * Math.PI / 180), dy = Math.sin(ang * Math.PI / 180);
    g.b.forEach(q => { const u = ((q.p + t * sp * q.s) % 1 + 1) % 1, L = 2400, x = 810 + (q.x - .5) * 2100 * Math.abs(dy) + dx * (u - .5) * L + (q.x - .5) * 300 + 30 * Math.sin(t * .9 + q.p * 9), y = 480 + (q.y - .5) * 1300 * Math.abs(dx) + dy * (u - .5) * L + (q.y - .5) * 200;
      tf(q.e, `translate(${f1(x)} ${f1(y)}) scale(${(1 + .2 * Math.sin(t * 1.3 + q.p * 9)).toFixed(3)})`); op(q.e, k * Math.sin(u * Math.PI)); }); };
  return g; }
/* shafts of light from above (under water): soft wedges that sway and breathe; g.run(t, k) */
function mwRays(p, n = 7, sd = 4, o = {}) { const g = nG(p), D = mwDefs(), R = mwR(sd); g.r = [];
  for (let i = 0; i < n; i++) { const x = -150 + (i + R() * .6) * 2100 / n, w = 70 + R() * 130, e = el("path", {d: `M${-w * .35} 0 L${w * .35} 0 L${w * 1.2} ${o.len || 1200} L${-w * 1.2} ${o.len || 1200} Z`, fill: D.ray}, g); g.r.push({e, x, p: R() * 9, s: .6 + R() * .8}); }
  g.run = (t, k = 1, y0 = -80, lean = 9) => g.r.forEach(q => { tf(q.e, `translate(${f1(q.x + 30 * Math.sin(t * .23 * q.s + q.p))} ${y0}) rotate(${f1(lean + 4 * Math.sin(t * .31 * q.s + q.p))})`); op(q.e, k * (.35 + .35 * Math.sin(t * .7 * q.s + q.p) + .15 * Math.sin(t * 1.9 + q.p * 2))); });
  return g; }
/* ripples of light (caustics): wavy bright threads that slide and cross; g.run(t, k, y0, h) */
function mwCaust(p, n = 6) { const g = nG(p); g.L = []; for (let i = 0; i < n; i++) g.L.push(el("path", {fill: "none", stroke: "#eafcff", "stroke-width": 3 + (i % 3) * 2, "stroke-linecap": "round", opacity: .3}, g));
  g.run = (t, k = 1, y0 = 540, h = 150) => g.L.forEach((e, i) => { let d = ""; const y = y0 + (i + .5) * h / n; for (let x = -220; x <= 1840; x += 70) d += (x === -220 ? "M" : "L") + x + " " + f1(y + 12 * Math.sin(x * .011 + t * (1 + i * .17) + i * 2) + 9 * Math.sin(x * .023 - t * 1.3 + i)); set(e, "d", d); op(e, k * (.16 + .14 * Math.sin(t * 1.1 + i * 1.9))); });
  return g; }
/* falling snow: g.run(t, k) */
function mwSnow(p, n = 90, sd = 9, o = {}) { const g = mwDots(p, n, {sd, r: o.r || 5, col: "#ffffff", ops: [.95, .8, .6]});
  g.go = (t, k = 1, yMax = 1100, sp = 60) => g.run(t, q => { if (q.d > k) return null; const u = ((q.a + t * sp * (.5 + q.c) / 1300) % 1 + 1) % 1, y = -120 + u * 1300; if (y > yMax) return null;
    return [-200 + q.b * 2050 + 40 * Math.sin(t * (.6 + q.c) + q.d * 9) - u * 120, y, .6 + .8 * q.c]; }); return g; }
/* a thermometer with a big reading: g.set(v) shows "v °C" (blue below 0), g.lab = the name above; local (0, 0) = the middle */
function mwThermo(p, name, col = "#1b1b3a") { const g = nG(p), H = 190;
  el("rect", xA({x: -150, y: -122, width: 300, height: 244, rx: 30, fill: "#ffffff", "stroke-width": 6, filter: "url(#sh)"}), g);
  if (name) { const c = chip(g, name, col, {fs: 30}); tf(c, "translate(0 -122)"); op(c, 1); }
  el("rect", xA({x: -110, y: -H / 2 + 6, width: 34, height: H - 44, rx: 17, fill: "#f1f3f5", "stroke-width": 5}), g); g.bulb = el("circle", xA({cx: -93, cy: H / 2 - 22, r: 28, fill: "#e63946", "stroke-width": 5}), g);
  g.col = el("rect", {x: -101, y: 0, width: 16, height: 10, rx: 8, fill: "#e63946"}, g);
  for (let i = 0; i <= 5; i++) el("path", {d: `M-72 ${f1(-H / 2 + 20 + i * 24)} h${i % 5 ? 10 : 18}`, stroke: INK, "stroke-width": 3}, g);
  g.txt = tx(g, {x: 44, y: 14, "text-anchor": "middle", "font-size": 62, "font-weight": 700, fill: INK}, ""); g.sub = tx(g, {x: 44, y: 62, "text-anchor": "middle", "font-size": 28, "font-weight": 700, fill: "#6c757d"}, "");
  g.set = (v, t = 0) => { const c = v < 0 ? "#4361ee" : "#e63946", top = lerp(H / 2 - 40, -H / 2 + 20, clamp((v + 12) / 24)) + .8 * Math.sin(t * 5);
    set(g.col, "y", f1(top)); set(g.col, "height", f1(H / 2 - 30 - top)); set(g.col, "fill", c); set(g.bulb, "fill", c);
    const s = (v < 0 ? "−" : "") + Math.abs(Math.round(v)) + " °C"; if (g.txt.textContent !== s) { g.txt.textContent = s; g.sub.textContent = "(" + Math.round(Math.round(v) * 9 / 5 + 32) + " °F)"; } set(g.txt, "fill", c); };
  g.set(10); return g; }
/* a wavy water line across the frame at height y: returns the path string of everything BELOW it (for the under-water panel) */
const mwWaveD = (t, y, A = 9) => { let d = `M-420 ${f1(y)}`; for (let x = -420; x <= 2040; x += 60) d += ` L${x} ${f1(y + A * Math.sin(x * .008 + t * 1.3) + A * .5 * Math.sin(x * .021 - t * 1.9))}`; return d; };
/* the tiny bits of water: dots on a six-sided (honeycomb) pattern. liquid: pulled closer by `sq` (< 1 squeezed, > 1 spread out) and
   jumbled, jiggling; frozen (lock 0..1): each dot goes to its own place in a ring and the links show. g.go(t, o): o.sq, o.lock, o.cx, o.cy,
   o.flow ([dx, dy] px/s drift, wrapped), o.yMin (nothing above the water line), o.k (how many show) */
function mwBits(p, o = {}) { const g = nG(p), a = o.a || 62, R = mwR(o.sd || 17), X0 = -260, X1 = 1880, Y0 = o.y0 === undefined ? 120 : o.y0, Y1 = 1080; g.a = a;
  const V = new Map(), E = [], key = (x, y) => Math.round(x) + "," + Math.round(y), dx = a * Math.sqrt(3), dy = a * 1.5;
  for (let r = 0, y = Y0; y <= Y1; y += dy, r++) for (let x = X0 + (r % 2) * dx / 2; x <= X1; x += dx) { let prev = null, first = null;
    for (let i = 0; i < 6; i++) { const vx = x + a * Math.cos(i * Math.PI / 3 + Math.PI / 6), vy = y + a * Math.sin(i * Math.PI / 3 + Math.PI / 6), k = key(vx, vy);
      if (!V.has(k)) V.set(k, {x: vx, y: vy, a: R(), b: R(), c: R(), d: R()}); if (prev) E.push([prev, k]); else first = k; prev = k; } E.push([prev, first]); }
  g.V = [...V.values()]; const es = new Set(); g.E = []; E.forEach(([p1, p2]) => { const k = p1 < p2 ? p1 + "|" + p2 : p2 + "|" + p1; if (!es.has(k)) { es.add(k); g.E.push([V.get(p1), V.get(p2)]); } });
  g.bond = el("path", {fill: "none", stroke: "#ffffff", "stroke-width": o.bw || 7, "stroke-linecap": "round", opacity: 0}, g);
  g.L = [el("path", {fill: o.col || "#cdefff", stroke: "#1e6a96", "stroke-width": 3}, g), el("path", {fill: "#ffffff", opacity: .75}, g)];
  g.go = (t, q = {}) => { const sq = q.sq === undefined ? 1 : q.sq, lk = clamp(q.lock || 0), cx = q.cx === undefined ? 810 : q.cx, cy = q.cy === undefined ? 620 : q.cy, yMin = q.yMin === undefined ? -1e9 : q.yMin, r = (o.r || 17), fl = q.flow || [0, 0];
    let d = "", h = "", b = ""; const W = X1 - X0, Hh = Y1 - Y0 + 200;
    g.V.forEach(v => { const jig = (1 - lk) * 16 + lk * 1.6, lx = cx + (v.x - cx) * sq + (v.a - .5) * 46 * (1 - lk), ly = cy + (v.y - cy) * sq + (v.b - .5) * 46 * (1 - lk);
      let x = lerp(lx, v.x, lk) + jig * (Math.sin(t * 2.9 + v.a * 40) * .6 + Math.sin(t * 5.3 + v.b * 40) * .4), y = lerp(ly, v.y, lk) + jig * (Math.sin(t * 2.5 + v.c * 40) * .6 + Math.sin(t * 6.1 + v.d * 40) * .4);
      if (fl[0] || fl[1]) { x = ((x + fl[0] * t - X0) % W + W) % W + X0; y = ((y + fl[1] * t - (Y0 - 100)) % Hh + Hh) % Hh + Y0 - 100; }
      v.px = x; v.py = y; v.on = y > yMin + r && (q.k === undefined || v.d <= q.k); if (!v.on) return;
      d += `M${f1(x - r)} ${f1(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`; const hr = r * .3; h += `M${f1(x - r * .32 - hr)} ${f1(y - r * .34)}a${f1(hr)} ${f1(hr)} 0 1 0 ${f1(2 * hr)} 0a${f1(hr)} ${f1(hr)} 0 1 0 ${f1(-2 * hr)} 0`; });
    if (lk > .02) g.E.forEach(([p1, p2]) => { if (p1.on && p2.on) b += `M${f1(p1.px)} ${f1(p1.py)}L${f1(p2.px)} ${f1(p2.py)}`; });
    set(g.L[0], "d", d); set(g.L[1], "d", h); set(g.bond, "d", b); op(g.bond, .85 * lk); };
  return g; }
/* the first-person split view at the top of the lake: above the water line the winter sky, hills, houseboats and far water (pov.js wView);
   below it (near us) the under-water panel with ripples of light. g.set(t, wl, o): wl = the water line's height on screen; o.cold 0..1
   (colder, greyer water), o.ice 0..1 (the panel turns to pale ice) */
function mwSplit(far, mid, o = {}) { const g = {}, D = mwDefs();
  g.view = wView(far, Object.assign({sy: 400}, o.view || {})); g.sun = nG(far); g.glit = nG(far);
  if (o.sun !== false) { g.sunD = kSunA(g.sun, 1180, 215, 54, o.sunCol || "#fff3c4"); g.gl = []; const R = mwR(31);
    for (let i = 0; i < 44; i++) { const u = R(), e = el("ellipse", {cx: f1(1180 + (R() - .5) * (60 + 380 * u)), cy: f1(408 + u * 150), rx: f1(8 + 26 * u), ry: f1(2 + 3 * u), fill: "#fff8d6"}, g.glit); e.p = R() * 9; g.gl.push(e); } }
  g.pan = nG(mid); g.body = el("path", {fill: D.uw}, g.pan); g.cold = el("path", {fill: D.uwC, opacity: 0}, g.pan); g.iceP = el("path", {fill: D.ice, opacity: 0}, g.pan);
  g.ca = mwCaust(g.pan, 6); g.line = el("path", {fill: "none", stroke: "#ffffff", "stroke-width": 7, "stroke-linecap": "round", opacity: .9}, g.pan);
  g.line2 = el("path", {fill: "none", stroke: "#0b4f8a", "stroke-width": 3, opacity: .35}, g.pan);
  g.set = (t, wl, q = {}) => { g.view.run(t); if (g.gl) g.gl.forEach(e => op(e, (q.glit === undefined ? 1 : q.glit) * (.25 + .75 * Math.pow(.5 + .5 * Math.sin(t * 3.1 + e.p * 3), 3))));
    const A = 9 * (1 - clamp(q.ice || 0)), w = mwWaveD(t, wl, A), d = w + " L2040 1500 L-420 1500 Z"; set(g.body, "d", d); set(g.cold, "d", d); set(g.iceP, "d", d); op(g.cold, clamp(q.cold || 0)); op(g.iceP, clamp(q.ice || 0));
    set(g.line, "d", w); set(g.line2, "d", mwWaveD(t, wl + 6, A)); g.ca.run(t, 1 - .7 * clamp(q.ice || 0), wl + 20, 170); };
  return g; }

/* ======================================================================================================================
   mwTop (j1a-j1e): first person at the top of Dal Lake in late autumn, half under the water line: above it the low Sun, the hills and the
   houseboats; below it the tiny bits of water all round us, and the buddies in their droplets. Heat lines leave the water (arrowheads up and
   out); our thermometer falls; Momo: losing heat. Basil sees everyone squeezing closer (the bits ease together, the droplets shrink a
   little). Heart's question with an inset (the same water in less space); Pip: heavier for its size, so we sink: the water line climbs away. */
S.mwTop = (() => { const s = scene("mwTop", "#e9a66b", "#fde8cf"), st = xWhole(s);
  s.far = nG(st); s.mid = nG(st); s.sp = mwSplit(s.far, s.mid, {view: {sky1: "#e39a62", sky2: "#fde8cf", snow: .5, w1: "#a9cbd9", w2: "#5d98b5", w3: "#2f6c8f"}});
  s.rays = mwRays(s.sp.pan, 6, 4); s.bits = mwBits(s.mid, {y0: 150}); s.heat = kHeat(s.mid, 7, "#ff7b00", 150);
  s.bl = nG(st); s.B = mwDrops(s.bl, 105);
  s.near = xClip(st, ["rect", {x: -420, y: 560, width: 2500, height: 800}]); s.bk = mwNear(s.near, 9, 5);
  s.lens = mwLens(nG(st));
  s.ui = nG(st); s.card = povCard17(s.ui, "📍 THE TOP OF DAL LAKE, KASHMIR"); s.tag = wTag(s.ui);
  s.th = mwThermo(s.ui, "our water", "#0077b6"); s.lHeat = g19Label(s.ui, "losing heat ⬆", "#e85d04", 40); s.lSq = g19Label(s.ui, "squeezing closer", "#0077b6", 40);
  s.big = g19Label(s.ui, "🔍 tiny bits of water, much bigger than real life", "#6c757d", 30);
  s.ins = mwCard(s.ui, 640, 320, {head: "THE SAME WATER", hcol: "#0077b6", hfs: 30, fill: "#f1fbff"}); { const c = s.ins.c; s.iBox = el("rect", xA({fill: "#bfe6f7", "stroke-width": 6}), c);
    s.iOld = el("rect", {x: -110, y: -110, width: 220, height: 220, rx: 14, fill: "none", stroke: "#6c757d", "stroke-width": 4, "stroke-dasharray": "14 10"}, c); s.iD = []; for (let i = 0; i < 16; i++) s.iD.push(kDot(c, 15, "#4cc9f0"));
    s.iL = xT(c, 190, -20, "less", 44, "#0077b6", {class: ""}); s.iL2 = xT(c, 190, 32, "space", 44, "#0077b6", {class: ""}); s.iQ = xT(c, -210, 30, "?", 130, "#e85d04", {class: ""}); }
  s.run = t => { const t0 = SC.mwTop.t0, t1 = SC.mwTop.t1, tWh = mA("j1a", "which", .8), tUp = mA("j1b", "up", .05), tLo = mA("j1b", "losing", .75), tSq = mA("j1c", "squeezing", .5), tSame = mA("j1d", "same", .1),
      tHv = mA("j1e", "heavier", .05), tSk = mA("j1e", "sink", .9);
    const sk = ease(ramp(t, tSk - 1.1, tSk + .9)), wl = lerp(520, -330, sk), C = mwCam(t, {amp: .8, roll: 1.2 * Math.sin(t * .4) + 3 * Math.sin(sk * Math.PI), y: 0});
    mwLay(s.far, C, .35); mwLay(s.mid, C, .7); mwLay(s.bl, C, 1); mwLay(s.near, C, 1.7);
    tf(s.far.firstChild, `translate(0 ${f1((wl - 520) * .5)})`); tf(s.sp.sun, `translate(0 ${f1((wl - 520) * .5)})`); tf(s.sp.glit, `translate(0 ${f1((wl - 520) * .5)})`);
    const sq = lerp(1, .84, ease(ramp(t, tSq - .5, tSq + 1.8)));
    s.sp.set(t, wl, {cold: .35 * ramp(t, t0, t1)}); s.rays.run(t, .8, wl, 9); s.bits.go(t, {sq, cy: 760, yMin: wl + 6});
    const hk = ramp(t, tWh - 2.2, tWh - 1.2) * (1 - sk); s.heat.run(t, hk, [120, 420, 700, 980, 1250, 1500, 280], wl - 6, 170);
    const pos = {basil: [250, 700], momo: [700, 730], pip: [1170, 700]};
    Object.entries(s.B).forEach(([w, b], i) => { const [x, y] = pos[w]; b.run(t, 810 + (x - 810) * (.9 + .1 * sq / .84 * .84) + 10 * Math.sin(t * .5 + i), y + 16 * Math.sin(t * 1.05 + i * 2) + 5 * Math.sin(t * 2.2 + i) + 30 * Math.sin(sk * Math.PI), {k: lerp(1, .9, (1 - sq) / .16), tilt: 4 * Math.sin(t * .8 + i) + (w === "pip" ? 0 : 0)}); });
    s.bk.run(t, 270, .05, .8); s.lens.run(t);
    tf(s.card, `translate(560 250) scale(${Math.max(0, pop(t, t0 + .3)).toFixed(3)})`); op(s.card, on(t, t0 + .3, tWh - 1.5, .3)); wTagRun(s.tag, t, t0 - .2, tWh - .6);
    tf(s.th, `translate(${f1(1290 + 4 * Math.sin(t * .9))} ${f1(262 + 6 * Math.sin(t * 1.3))}) scale(${(.86 * Math.max(0, pop(t, t0 + 1.2))).toFixed(3)})`); op(s.th, t > t0 + 1.1 ? 1 - sk : 0); s.th.set(lerp(10, 6, ramp(t, t0 + 1.5, tSk)), t);
    mwPopB(s.big, 600, 440, t, t0 + 2.2, tWh - .3); mwPopB(s.lHeat, 640, 330, t, tLo, tSq - .2); mwPopB(s.lSq, 760, 590, t, tSq + .2, tSame - .1);
    // the inset: the same 16 bits in a box that gets smaller
    s.ins.run(t, 660, 250, tSame - .15, tSk + .1); { const k = ease(ramp(t, tSame + .3, tSame + 2.4)), h = lerp(110, 84, k); set(s.iBox, "x", -h); set(s.iBox, "y", -h + 6); set(s.iBox, "width", 2 * h); set(s.iBox, "height", 2 * h); set(s.iBox, "rx", 14);
      s.iD.forEach((d, i) => { const gx = (i % 4 - 1.5) / 2, gy = (Math.floor(i / 4) - 1.5) / 2; tf(d, `translate(${f1(gx * h * 1.05 + 5 * Math.sin(t * 3 + i * 2.1))} ${f1(6 + gy * h * 1.05 + 5 * Math.sin(t * 2.6 + i * 1.3))}) scale(${lerp(1, .92, k).toFixed(3)})`); });
      op(s.iL, k); op(s.iL2, k); tf(s.iQ, `translate(0 ${f1(6 * Math.sin(t * 3))})`); op(s.iQ, ramp(t, mA("j1d", "heavier", .55), mA("j1d", "heavier", .55) + .2) * (1 - ramp(t, tHv, tHv + .3))); } };
  return s; })();

/* ======================================================================================================================
   mwSink (j2a, j2c): we sink through blue water under shafts of light. Our own cold water drifts with us; over on the right a column of
   warmer water (tinted orange, its bits further apart) streams UP. Two thermometers (us 6 °C, them 8 °C); Momo: warmer water is lighter for
   its size, so it rises, and colder water sinks (an orange arrow up, a blue arrow down). */
S.mwSink = (() => { const s = scene("mwSink", "#3f9cc4", "#07263d"), st = xWhole(s), D = mwDefs();
  s.far = nG(st); xBg(s.far, xGrad([[0, "#56b0d6"], [.45, "#17608a"], [1, "#061f33"]])); s.rays = mwRays(s.far, 8, 6); s.ca = mwCaust(s.far, 5);
  s.mid = nG(st); s.snowU = mwDots(s.mid, 70, {sd: 21, r: 3.2, col: "#dff6ff", ops: [.7, .5, .3]});
  s.wb = []; { const R = mwR(8); for (let i = 0; i < 8; i++) s.wb.push({e: el("ellipse", {rx: 170 + R() * 90, ry: 210 + R() * 120, fill: D.warm}, s.mid), a: R(), b: R()}); }
  s.cool = mwBits(s.mid, {a: 60, sd: 5}); s.wd = mwDots(s.mid, 46, {sd: 12, r: 17, col: "#ffcf99", ops: [1, 1, 1]}); s.wd.L.forEach(e => { set(e, "stroke", "#c8641a"); set(e, "stroke-width", 3); });
  s.bl = nG(st); s.B = mwDrops(s.bl, 100);
  s.near = nG(st); s.bk = mwNear(s.near, 10, 7);
  s.lens = mwLens(nG(st));
  s.ui = nG(st); s.thU = mwThermo(s.ui, "us", "#0077b6"); s.thT = mwThermo(s.ui, "that water", "#e85d04");
  s.aD = kArrow(s.ui, "#4cc9f0", 220); s.aU = kArrow(s.ui, "#ff9f1c", 220); s.lC = g19Label(s.ui, "colder: heavier for its size", "#0077b6", 42); s.lW = g19Label(s.ui, "warmer: lighter for its size", "#e85d04", 42);
  s.run = t => { const t0 = SC.mwSink.t0, t1 = SC.mwSink.t1, tLk = mA("j2a", "look", .45), tSix = mA("j2c", "six", .1), tEi = mA("j2c", "eight", .3), tLi = mA("j2c", "warmer", .5), tRi = mA("j2c", "rises", .65), tCo = mA("j2c", "colder", .8);
    const C = mwCam(t, {amp: .9, roll: 1.5 * Math.sin(t * .4), x: 60 * ease(ramp(t, tLk - .3, tLk + 1.2)) * -1});
    mwLay(s.far, C, .35); mwLay(s.mid, C, .7); mwLay(s.bl, C, 1); mwLay(s.near, C, 1.7);
    s.rays.run(t, .9, -120 - 40 * (t - t0), 10); s.ca.run(t, .8 * (1 - ramp(t, t0, t0 + 5)), -40 - 30 * (t - t0), 200);
    s.snowU.run(t, q => { const u = ((q.a - t * .09 * (.6 + q.c)) % 1 + 1) % 1; return [-200 + q.b * 2050 + 12 * Math.sin(t + q.d * 9), -100 + u * 1250, 1]; });
    // our own water sinks with us (it only drifts); the warmer water rises fast on the right, its bits further apart
    s.cool.go(t, {sq: .84, cy: 480, flow: [0, -26], k: .8}); 
    s.cool.L.forEach(e => set(e, "clip-path", "")); 
    s.wb.forEach((q, i) => { const u = ((q.a - t * .13) % 1 + 1) % 1; tf(q.e, `translate(${f1(1130 + (q.b - .5) * 330 + 30 * Math.sin(t * .7 + i))} ${f1(-300 + u * 1650)})`); op(q.e, Math.sin(u * Math.PI)); });
    s.wd.run(t, q => { const u = ((q.a - t * .2 * (.8 + .4 * q.c)) % 1 + 1) % 1; return [1130 + (q.b - .5) * 420 + 16 * Math.sin(t * 1.7 + q.d * 9), -100 + u * 1250, 1]; });
    const pos = {basil: [215, 610], pip: [575, 470], momo: [810, 715]};
    Object.entries(s.B).forEach(([w, b], i) => { const [x, y] = pos[w], whee = w === "basil" ? 360 * ease(ramp(t, t0 - .2, t0 + 1.3)) : 0;
      b.run(t, x + 12 * Math.sin(t * .5 + i), y + 18 * Math.sin(t * 1.05 + i * 2) + 6 * Math.sin(t * 2.2 + i), {k: .9, tilt: whee + 5 * Math.sin(t * .8 + i)}); });
    s.bk.run(t, 270, .11, .85); s.lens.run(t);
    tf(s.thU, `translate(${f1(360 + 4 * Math.sin(t * .9))} ${f1(190 + 6 * Math.sin(t * 1.3))}) scale(${(.8 * Math.max(0, pop(t, tLk + .9))).toFixed(3)})`); op(s.thU, t > tLk + .85 ? 1 : 0); s.thU.set(6, t);
    tf(s.thT, `translate(${f1(1150 + 4 * Math.sin(t * .8 + 1))} ${f1(190 + 6 * Math.sin(t * 1.2 + 2))}) scale(${(.8 * Math.max(0, pop(t, tLk + 1.2))).toFixed(3)})`); op(s.thT, t > tLk + 1.15 ? 1 : 0); s.thT.set(8, t);
    tf(s.aU, `translate(1400 ${f1(560 - 30 * ((t * .8) % 1))}) rotate(180) scale(${Math.max(0, pop(t, tRi - .1)).toFixed(3)})`); op(s.aU, t > tRi - .15 ? .55 + .45 * Math.sin(((t * .8) % 1) * Math.PI) : 0);
    tf(s.aD, `translate(30 ${f1(330 + 30 * ((t * .8) % 1))}) scale(${Math.max(0, pop(t, tCo + .3)).toFixed(3)})`); op(s.aD, t > tCo + .25 ? .55 + .45 * Math.sin(((t * .8) % 1) * Math.PI) : 0);
    mwPopB(s.lW, 1120, 850, t, tLi - .1, t1 + 2); mwPopB(s.lC, 330, 850, t, tCo + .1, t1 + 2); };
  return s; })();

/* ======================================================================================================================
   mwTurn (j3 silent, j3a, j3b): outside: the whole lake cut side-on (kit kLakeX). The colder top water sinks down the middle (blue arrow),
   the warmer water rises at the sides (orange arrows): the water turns over, round and round; three read-outs (top, middle, bottom) creep
   together until all say 4 °C and the lake is one even colour. Pip reads it. The buddies watch from their droplets. */
S.mwTurn = (() => { const s = scene("mwTurn", "#d9a679", "#f3e3d0"), st = xWhole(s);
  s.cam = nG(st); s.L = kLakeX(s.cam, {sky1: "#dba774", sky2: "#f6e7d3", w1: "#3f8fc4", w2: "#e39a55"});
  s.fl = mwDots(s.L.inside, 150, {sd: 13, r: 9, col: "#eaf8ff", ops: [.85, .6, .4]});
  s.aD = kArrow(s.L.inside, "#4cc9f0", 230); s.aU = [kArrow(s.L.inside, "#ff9f1c", 200), kArrow(s.L.inside, "#ff9f1c", 200)];
  s.rd = [[810, 430], [1120, 600], [1060, 800]].map(([x, y]) => { const g = nG(s.cam); el("rect", xA({x: -88, y: -34, width: 176, height: 68, rx: 20, fill: "#fff", "stroke-width": 5, filter: "url(#sh)"}), g); g.t = tx(g, {x: 0, y: 16, "text-anchor": "middle", "font-size": 44, "font-weight": 700, fill: "#e63946"}, ""); g.x = x; g.y = y; return g; });
  s.bl = nG(st); s.B = mwDrops(s.bl, 64);
  s.ui = nG(st); s.lab = g19Label(s.ui, "🔍 the whole lake, cut open from the side", "#6c757d", 32); s.c4 = chip(s.ui, "4 °C (39 °F) · TOP TO BOTTOM", "#0077b6", {fs: 50});
  s.lD = g19Label(s.ui, "colder water sinks", "#0077b6", 34); s.lU = g19Label(s.ui, "warmer water rises", "#e85d04", 34);
  s.run = t => { const t0 = SC.mwTurn.t0, t1 = SC.mwTurn.t1, tEv = mA("j3b", "now", .4), tFo = mA("j3b", "four", .45), ev = ease(ramp(t, tEv - 2.5, tFo + .2));
    tf(s.cam, `translate(810 480) scale(${(1.02 + .05 * ramp(t, t0, t1)).toFixed(4)}) translate(${f1(-810 + 6 * Math.sin(t * .4))} ${f1(-480 + 4 * Math.sin(t * .5))})`);
    op(s.L.tint, ev);
    // two turning cells: down the middle, up at the sides
    s.fl.run(t, (q, i) => { const left = i % 2 === 0, cx = left ? 500 : 1120, th = (left ? 1 : -1) * (t * (.55 + .3 * q.c) * (1 - .45 * ev) + q.a * 6.28) + (left ? 0 : Math.PI), rr = .25 + .75 * q.b; return [cx + 290 * rr * Math.cos(th), 640 + 215 * rr * Math.sin(th), 1]; });
    const ph = (t * .7) % 1, ak = (1 - ev);
    tf(s.aD, `translate(810 ${f1(600 + 50 * ph)})`); op(s.aD, ak * (.5 + .5 * Math.sin(ph * Math.PI)) * ramp(t, t0 + .2, t0 + .6));
    s.aU.forEach((e, i) => { tf(e, `translate(${i ? 1330 : 290} ${f1(640 - 50 * ph)}) rotate(180) scale(.85)`); op(e, ak * (.5 + .5 * Math.sin(ph * Math.PI)) * ramp(t, t0 + .5, t0 + .9)); });
    s.rd.forEach((g, i) => { const v = lerp([6, 7, 8][i], 4, ev), sv = v.toFixed(v > 4.05 ? 1 : 0).replace(".0", "") + " °C"; if (g.t.textContent !== sv) g.t.textContent = sv; set(g.t, "fill", mix("#e63946", "#0077b6", ev));
      tf(g, `translate(${f1(g.x + 3 * Math.sin(t * 1.1 + i))} ${f1(g.y + 5 * Math.sin(t * 1.5 + i * 2))}) scale(${(Math.max(0, pop(t, t0 + .5 + i * .25)) * (1 + .08 * ev * Math.sin(t * 5 + i))).toFixed(3)})`); op(g, t > t0 + .45 + i * .25 ? 1 : 0); });
    Object.entries(s.B).forEach(([w, b], i) => b.run(t, [500, 640, 520][i] + 8 * Math.sin(t * .6 + i), [500, 640, 780][i] + 10 * Math.sin(t * 1.1 + i * 2), {k: .9, tilt: 4 * Math.sin(t * .8 + i)}));
    mwPopB(s.lab, 1090, 300, t, t0 + .4, mT0("j3a") + 2.5); mwPopB(s.lD, 700, 885, t, t0 + 1.0, tEv - 1.2); mwPopB(s.lU, 1330, 470, t, t0 + 1.4, tEv - 1.2);
    mwPop(s.c4, 1060, 200, t, tFo + .05); };
  return s; })();

/* ======================================================================================================================
   mwCold (j4a-j4d): back at the top, deep winter: grey sky, white hills, falling snow. The thermometer steps 3, 2, 1 on Heart's words.
   Basil braces to sink again (his droplet dips)... and bobs back: a "?". Momo sees the bits spreading OUT this time (they ease apart, the
   droplets swell). Pip: lighter for its size, so the coldest water stays on top; the darker 4 °C water lies below us. */
S.mwCold = (() => { const s = scene("mwCold", "#8794a8", "#dfe6ec"), st = xWhole(s), D = mwDefs();
  s.far = nG(st); s.mid = nG(st); s.sp = mwSplit(s.far, s.mid, {view: {sky1: "#8794a8", sky2: "#dfe6ec", snow: .95, w1: "#a7bccb", w2: "#6d92aa", w3: "#3f6e8a"}, sunCol: "#f4f1de"});
  s.snow = mwSnow(s.far, 110, 9); s.rays = mwRays(s.sp.pan, 5, 9); s.deep = el("rect", {x: -420, y: 700, width: 2500, height: 600, fill: D.deep}, s.mid); s.bits = mwBits(s.mid, {y0: 150});
  s.bl = nG(st); s.B = mwDrops(s.bl, 105); s.q = eQ(s.bl, 150, "#ffd60a");
  s.near = xClip(st, ["rect", {x: -420, y: 560, width: 2500, height: 800}]); s.bk = mwNear(s.near, 8, 11);
  s.lens = mwLens(nG(st));
  s.ui = nG(st); s.th = mwThermo(s.ui, "our water", "#0077b6"); s.card = povCard17(s.ui, "📍 THE TOP OF DAL LAKE · DEEP WINTER");
  s.lSp = g19Label(s.ui, "spreading out", "#7b2cbf", 40); s.lLt = g19Label(s.ui, "below 4 °C: lighter for its size", "#7b2cbf", 38); s.lTop = g19Label(s.ui, "⬆ stays on top", "#2d6a4f", 42);
  s.l4 = g19Label(s.ui, "4 °C water, below us", "#1d3557", 36);
  s.run = t => { const t0 = SC.mwCold.t0, t1 = SC.mwCold.t1, t3 = mA("j4a", "three", .3), t2 = mA("j4a", "two", .55), tOne = mA("j4a", "one", .65), tRd = mA("j4b", "ready", .5), tHuh = mA("j4b", "huh", .65),
      tSp = mA("j4c", "spreading", .8), tLt = mA("j4d", "lighter", .3), tCo = mA("j4d", "coldest", .7), tSt = mA("j4d", "stays", .85);
    const C = mwCam(t, {amp: .8, roll: 1.2 * Math.sin(t * .4)}); mwLay(s.far, C, .35); mwLay(s.mid, C, .7); mwLay(s.bl, C, 1); mwLay(s.near, C, 1.7);
    const sp = ease(ramp(t, tSp - 1.2, tSp + 1.4)), sq = lerp(.84, 1.13, sp), wl = 520;
    s.sp.set(t, wl, {cold: .35 + .5 * ramp(t, t0, t1), glit: .3}); s.snow.go(t, 1, wl - 4, 70); s.rays.run(t, .5, wl, 9); s.bits.go(t, {sq, cy: 700, yMin: wl + 6});
    op(s.deep, ramp(t, t0, t0 + 2));
    const pos = {basil: [250, 700], momo: [700, 730], pip: [1170, 700]}, dip = 70 * ease(ramp(t, tRd - .5, tRd + .3)) * (1 - ease(ramp(t, tHuh - .25, tHuh + .15)));
    Object.entries(s.B).forEach(([w, b], i) => { const [x, y] = pos[w]; b.run(t, 810 + (x - 810) * (.92 + .1 * sp) + 10 * Math.sin(t * .5 + i), y + 16 * Math.sin(t * 1.05 + i * 2) + 5 * Math.sin(t * 2.2 + i) + (w === "basil" ? dip : 0), {k: lerp(.9, 1.07, sp), tilt: 4 * Math.sin(t * .8 + i) + (w === "basil" ? dip * .2 : 0)}); });
    eQRun(s.q, 250, 520, t, tHuh + .1); op(s.q, on(t, tHuh + .05, mT0("j4c") + .4, .2));
    s.bk.run(t, 270, .04, .7); s.lens.run(t, {frost: .5 * ramp(t, t1 - .3, t1 + .9)});
    const v = t < t3 ? 4 : t < t2 ? 3 : t < tOne ? 2 : 1, bump = 1 + .12 * Math.max(on(t, t3, t3 + .4, .12), on(t, t2, t2 + .4, .12), on(t, tOne, tOne + .4, .12));
    tf(s.th, `translate(${f1(1290 + 4 * Math.sin(t * .9))} ${f1(215 + 6 * Math.sin(t * 1.3))}) scale(${(.86 * bump * Math.max(0, pop(t, t0 + .3))).toFixed(3)})`); op(s.th, t > t0 + .25 ? 1 : 0); s.th.set(v, t);
    tf(s.card, `translate(560 250) scale(${Math.max(0, pop(t, t0 + .3)).toFixed(3)})`); op(s.card, on(t, t0 + .3, t3 - .1, .3));
    mwPopB(s.lSp, 760, 590, t, tSp, tLt - .2); mwPopB(s.lLt, 640, 300, t, tLt, t1 + 2); mwPopB(s.lTop, 640, 385, t, tSt, t1 + 2); mwPopB(s.l4, 810, 868, t, tCo, t1 + 2); };
  return s; })();

/* ======================================================================================================================
   mwFreeze (j5 silent, j5a-j5e, j5g): 0 °C. In slow motion frost needles shoot along the water line and the bits of water click into
   six-sided rings; the water turns to pale ice; the droplets frost over. We sink our view into the ice (the water line climbs) so the
   pattern fills the frame. Momo: rings with six sides, a gap in every one (one ring glows). Pip: the gaps take up space: it expands (an
   inset: the same 13 bits as water, close, and as ice, in rings, in a bigger box). Heart's clue: candle wax turning solid (an inset, speeded
   up): its top dips as it shrinks, and a lump of solid wax sinks in melted wax (Basil). Momo: most things shrink, water expands (a stamp). */
S.mwFreeze = (() => { const s = scene("mwFreeze", "#8794a8", "#dfe6ec"), st = xWhole(s), D = mwDefs();
  s.far = nG(st); s.mid = nG(st); s.sp = mwSplit(s.far, s.mid, {view: {sky1: "#7f8ca1", sky2: "#dfe6ec", snow: 1, w1: "#b9c9d5", w2: "#7b9bb0", w3: "#4a7690"}, sunCol: "#f4f1de"});
  s.snow = mwSnow(s.far, 110, 9); s.bits = mwBits(s.mid, {y0: 120});
  s.ring = nG(s.mid); { const a = 62, P = [0, 1, 2, 3, 4, 5].map(i => f1(a * Math.cos(i * Math.PI / 3 + Math.PI / 6)) + " " + f1(a * Math.sin(i * Math.PI / 3 + Math.PI / 6))).join(" L");
    el("circle", {r: 120, fill: D.glow, opacity: .8}, s.ring); el("path", {d: "M" + P + " Z", fill: "#fff3b0", "fill-opacity": .35, stroke: "#ffb703", "stroke-width": 14, "stroke-linejoin": "round"}, s.ring); }
  s.frost = nG(s.mid); s.fN = []; { const R = mwR(41); for (let i = 0; i < 12; i++) { const L = i % 2 === 0, x0 = L ? -260 : 1880, dir = L ? 1 : -1, len = 620 + R() * 520; let d = `M${x0} 0`, x = x0, y = (R() - .5) * 26;
      for (let k = 0; k < 9; k++) { const nx = x + dir * len / 9, ny = (R() - .5) * 30 + (i % 3 - 1) * 16; d += ` L${f1(nx)} ${f1(ny)} l${f1(dir * 30)} ${f1(-34 - R() * 30)} M${f1(nx)} ${f1(ny)} l${f1(dir * 34)} ${f1(36 + R() * 34)} M${f1(nx)} ${f1(ny)}`; x = nx; y = ny; }
      const e = el("path", {d, fill: "none", stroke: "#ffffff", "stroke-width": 5 + (i % 3) * 2, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1000, "stroke-dasharray": 1000, "stroke-dashoffset": 1000}, s.frost); e.d0 = .2 + i * .14; s.fN.push(e); } }
  s.bl = nG(st); s.B = mwDrops(s.bl, 98);
  s.near = nG(st); s.tw = []; { const R = mwR(77); for (let i = 0; i < 18; i++) s.tw.push({e: mwGlint(s.near, 14 + R() * 20), x: -100 + R() * 1800, y: 150 + R() * 780, p: R() * 9}); }
  s.lens = mwLens(nG(st));
  s.ui = nG(st); s.c0 = chip(s.ui, "0 °C (32 °F)", "#0077b6", {fs: 64}); s.slo = g19Label(s.ui, "🎬 slow motion", "#6c757d", 30);
  s.l6 = g19Label(s.ui, "6 sides", "#e85d04", 40); s.lGap = pLab(s.ui, 170, 120, "a gap", "#e85d04", 42);
  // Pip's inset: the same 13 bits as water (close) and as ice (rings with gaps, a bigger box)
  s.ins = mwCard(s.ui, 700, 350, {head: "THE SAME 13 BITS OF WATER", hcol: "#0077b6", hfs: 28, fill: "#f1fbff"}); { const c = s.ins.c, a = 34;
    s.bW = el("rect", xA({x: -270, y: -75, width: 170, height: 170, rx: 12, fill: "#8fd0ee", "stroke-width": 6}), c); s.bI = el("rect", xA({x: 40, y: -118, width: 250, height: 240, rx: 12, fill: "#eefaff", "stroke-width": 6}), c);
    const cen = [[-a * .866, -a * .75], [a * .866, -a * .75], [0, a * .75]], V = new Map(); cen.forEach(([x, y]) => { for (let i = 0; i < 6; i++) { const vx = x + a * Math.cos(i * Math.PI / 3 + Math.PI / 6), vy = y + a * Math.sin(i * Math.PI / 3 + Math.PI / 6); V.set(Math.round(vx) + "," + Math.round(vy), [vx, vy]); } });
    s.iP = [...V.values()]; let bd = ""; cen.forEach(([x, y]) => { bd += "M" + [0, 1, 2, 3, 4, 5].map(i => f1(165 + (x + a * Math.cos(i * Math.PI / 3 + Math.PI / 6)) * 1.9) + " " + f1(2 + (y + a * Math.sin(i * Math.PI / 3 + Math.PI / 6)) * 1.9)).join(" L") + " Z "; });
    el("path", {d: bd, fill: "none", stroke: "#7fb8de", "stroke-width": 6, "stroke-linejoin": "round"}, c);
    s.iW = s.iP.map(() => kDot(c, 15, "#1d84c6")); s.iI = s.iP.map(([x, y]) => { const d = kDot(c, 15, "#a9def9"); d.x = 165 + x * 1.9; d.y = 2 + y * 1.9; return d; });
    xT(c, -185, 150, "water", 40, "#0077b6", {class: ""}); xT(c, 165, 163, "ice", 36, "#457b9d", {class: ""}); s.iMore = xT(c, -70, -98, "more space ➜", 30, "#e85d04", {class: ""}); }
  // Heart's clue: candle wax turning solid (speeded up), and a lump of solid wax in melted wax
  s.wax = mwCard(s.ui, 820, 450, {head: "🕯️ CANDLE WAX · SPEEDED UP", hcol: "#bc6c25", hfs: 30, fill: "#fff8ea"}); { const c = s.wax.c;
    const jar = x => { const g = nG(c, {transform: `translate(${x} 170)`}); el("rect", {x: -118, y: -270, width: 236, height: 270, rx: 22, fill: "#ffffff", opacity: .55}, g); g.in = xClip(g, ["rect", {x: -110, y: -262, width: 220, height: 254, rx: 16}]); return g; };
    const front = g => { el("rect", xA({x: -118, y: -270, width: 236, height: 270, rx: 22, fill: "none", "stroke-width": 7}), g); el("path", {d: "M-92 -240 V-50", stroke: "#fff", "stroke-width": 12, "stroke-linecap": "round", opacity: .6}, g); };
    s.jA = jar(-205); s.wS = el("path", {fill: "#f3e3bd", stroke: "#c9a66b", "stroke-width": 4}, s.jA.in); s.wL = el("path", {fill: "#f6b93b"}, s.jA.in); s.wSh = el("path", {fill: "none", stroke: "#fff3c4", "stroke-width": 6, "stroke-linecap": "round", opacity: .7}, s.jA.in);
    el("path", {d: "M0 -8 V-250", stroke: "#3d2b1f", "stroke-width": 5}, s.jA.in); front(s.jA);
    s.jB = jar(205); el("rect", {x: -110, y: -205, width: 220, height: 200, fill: "#f6b93b"}, s.jB.in); s.wSh2 = el("path", {fill: "none", stroke: "#fff3c4", "stroke-width": 6, "stroke-linecap": "round", opacity: .7}, s.jB.in);
    s.lump = nG(s.jB); el("rect", xA({x: -42, y: -30, width: 84, height: 60, rx: 16, fill: "#f3e3bd", "stroke-width": 5}), s.lump); el("path", {d: "M-26 -14 H10", stroke: "#fff", "stroke-width": 7, "stroke-linecap": "round"}, s.lump); front(s.jB);
    s.wl1 = xT(c, -205, 205, "melted wax", 32, "#bc6c25", {class: ""}); s.wl2 = xT(c, 205, 205, "a solid lump in melted wax", 30, "#bc6c25", {class: ""});
    s.dipL = pLab(c, 110, -70, "a dip!", "#c1121f", 36); s.skL = g19Label(c, "⬇ it sinks", "#c1121f", 34); }
  s.row = mwCard(s.ui, 760, 250, {fill: "#fffaf0"}); { const c = s.row.c; xT(c, -330, -30, "🕯️ most things", 44, INK, {class: "", "text-anchor": "start"}); xT(c, 330, -30, "shrink", 46, "#c1121f", {class: "", "text-anchor": "end"});
    el("path", {d: "M-340 12 H340", stroke: "#dee2e6", "stroke-width": 4}, c); xT(c, -330, 78, "💧 water", 44, INK, {class: "", "text-anchor": "start"}); xT(c, 330, 78, "expands", 46, "#2d6a4f", {class: "", "text-anchor": "end"}); }
  s.stW = nG(s.ui); s.st = xRubber(s.stW, "WATER IS UNUSUAL!", "#7b2cbf", 62);
  s.run = t => { const t0 = SC.mwFreeze.t0, t1 = SC.mwFreeze.t1, tLook = mA("j5a", "look", .6), tSix = mA("j5b", "six", .2), tGap = mA("j5b", "gap", .8), tGaps = mA("j5c", "gaps", .15), tExp = mA("j5c", "expands", .9),
      tCl = mA("j5d", "clue", .1), tWa = mA("j5d", "watch", .6), tShr = mA("j5e", "shrinks", .1), tDip = mA("j5e", "dip", .4), tSkW = mA("j5e", "sinks", .9), tMost = mA("j5g", "most", .1), tUn = mA("j5g", "unusual", .9);
    const C = mwCam(t, {amp: .6, roll: .8 * Math.sin(t * .4)}); mwLay(s.far, C, .35); mwLay(s.mid, C, .7); mwLay(s.bl, C, 1); mwLay(s.near, C, 1.7);
    const lk = ease(ramp(t, t0 + .8, t0 + 3.0)), ice = ramp(t, t0 + .5, t0 + 3.3), dv = ease(ramp(t, tLook - .5, tLook + 1.6)), wl = lerp(520, 60, dv);
    tf(s.far.firstChild, `translate(0 ${f1((wl - 520) * .5)})`); tf(s.sp.sun, `translate(0 ${f1((wl - 520) * .5)})`); tf(s.sp.glit, `translate(0 ${f1((wl - 520) * .5)})`);
    s.sp.set(t, wl, {cold: .85, ice, glit: .3}); s.snow.go(t, 1, wl - 4, 70); s.bits.go(t, {sq: 1.13, cy: 700, lock: lk, yMin: wl + 6});
    set(s.bits.L[0], "fill", mix("#cdefff", "#6fc0ea", lk)); set(s.bits.bond, "stroke", "#3f93c4"); set(s.bits.bond, "stroke-width", 9);
    tf(s.frost, `translate(0 ${f1(wl)})`); s.fN.forEach(e => { const k = ease(ramp(t, t0 + e.d0, t0 + e.d0 + 1.5)); set(e, "stroke-dashoffset", f1(1000 * (1 - k))); op(e, k > 0 ? .95 - .25 * dv : 0); });
    const pos = {basil: [140, 750], momo: [1030, 795], pip: [1300, 745]};
    Object.entries(s.B).forEach(([w, b], i) => { const [x, y] = pos[w], bob = (1 - lk * .8); b.run(t, x + 10 * bob * Math.sin(t * .5 + i), y + bob * (16 * Math.sin(t * 1.05 + i * 2) + 5 * Math.sin(t * 2.2 + i)) + 3 * Math.sin(t * 1.3 + i), {k: 1.02, tilt: 3 * bob * Math.sin(t * .8 + i), frost: lk * .85}); });
    s.tw.forEach(q => mwGlintRun(q.e, q.x, Math.max(q.y, wl + 30), t * .8, q.p, lk * (q.y > wl ? 1 : 0)));
    s.lens.run(t, {frost: .5 + .5 * lk});
    mwPopB(s.c0, 640, 250, t, t0 + 1.1, tLook - .2); mwPopB(s.slo, 640, 345, t, t0 + .3, t0 + 2.9);
    // Momo's ring: one ring glows, its gap marked
    const rg = on(t, tSix - .2, tCl - .2, .3); tf(s.ring, `translate(1028.8 492) scale(${(1 + .05 * Math.sin(t * 4)).toFixed(3)})`); op(s.ring, rg);
    mwPopB(s.l6, 1029, 378, t, tSix, tGaps - .2); tf(s.lGap, `translate(1028.8 492) scale(${Math.max(0, pop(t, tGap - .1)).toFixed(3)})`); op(s.lGap, on(t, tGap - .15, tCl - .2, .2));
    // Pip's inset
    s.ins.run(t, 420, 330, tGaps - .1, tCl - .15); { const k = ease(ramp(t, tGaps + .5, tExp)); s.iP.forEach(([x, y], i) => { tf(s.iW[i], `translate(${f1(-185 + x * 1.05 + 4 * Math.sin(t * 3.1 + i * 2))} ${f1(10 + y * 1.05 + 4 * Math.sin(t * 2.7 + i))})`);
        const d = s.iI[i]; tf(d, `translate(${f1(d.x + 1.2 * Math.sin(t * 5 + i))} ${f1(d.y + 1.2 * Math.sin(t * 4.3 + i * 2))}) scale(${k.toFixed(3)})`); }); op(s.iMore, ramp(t, tExp - .2, tExp + .1)); tf(s.iMore, `translate(${f1(5 * Math.sin(t * 4))} 0)`); }
    // the wax inset
    s.wax.run(t, 690, 340, tCl - .1, tMost - .2); { const w = ramp(t, tWa, tShr + .9), top = -205 + 14 * w, dip = 46 * w, sh = 6 * Math.sin(t * 2.2);
      const surf = `M-110 ${f1(top)} Q0 ${f1(top + dip * 2)} 110 ${f1(top)}`; set(s.wS, "d", surf + " V0 H-110 Z");
      const lw = 96 * (1 - w); set(s.wL, "d", lw > 3 ? `M${f1(-lw)} ${f1(top + dip * .8)} a${f1(lw)} ${f1(lw * .55 + 6)} 0 1 0 ${f1(2 * lw)} 0 a${f1(lw)} ${f1(lw * .25 + 3)} 0 1 0 ${f1(-2 * lw)} 0 Z` : "");
      set(s.wSh, "d", `M${f1(-60 + sh)} ${f1(top + dip * .9 + 16)} h${f1(50 + 10 * Math.sin(t * 1.7))}`); op(s.wSh, .7);
      set(s.wSh2, "d", `M${f1(-70 - sh)} -190 h${f1(60 + 10 * Math.sin(t * 1.9))}`);
      s.wl1.textContent = w > .6 ? "solid wax" : "melted wax"; s.wl2.textContent = t > tSkW - 1 ? "a solid lump in melted wax" : "melted wax";
      tf(s.dipL, `translate(-205 ${f1(170 + top + dip + 4)}) scale(${Math.max(0, pop(t, tDip - .1)).toFixed(3)})`); op(s.dipL, t > tDip - .15 ? 1 : 0);
      const fk = ramp(t, tSkW - 1.0, tSkW + .3), ly = lerp(-292, -42, fk * fk * (3 - 2 * fk)); tf(s.lump, `translate(${f1(8 * Math.sin(t * 1.4) * (1 - fk) + 2 * Math.sin(t * 2))} ${f1(ly + 5 * Math.sin(t * 2.3) * (1 - fk))}) rotate(${f1(lerp(8 * Math.sin(t * 1.2), 4 + 2 * Math.sin(t * 1.6), fk))})`);
      op(s.lump, t > tSkW - 1.02 ? 1 : 0); popAt(s.skL, 205, -290 + 170, t, tSkW + .3); }
    // Momo's row and the stamp
    s.row.run(t, 640, 300, tMost - .1, t1 + 2); xStampRun(s.st, 0, 0, t, tUn + .1, -5); tf(s.stW, `translate(640 545) scale(${(1 + .03 * Math.sin(t * 5)).toFixed(3)})`); };
  return s; })();

/* ======================================================================================================================
   mwLid (j6a-j6e): outside again: the lake cut side-on in deep winter. Our block of new ice is let go in the middle of the water: sink or
   float? It rises and floats with about nine-tenths of it under the water line (Basil); the lid of ice grows in from both shores and closes.
   Two thermometers (Heart): the air, −10 °C; the water just under the ice: still liquid (Pip). Momo: the ice is like a blanket: the heat
   lines from the water stop under the lid, only a faint few get through. The buddies are a card: "us, inside the ice". */
S.mwLid = (() => { const s = scene("mwLid", "#7f8ca1", "#dfe6ec"), st = xWhole(s);
  s.cam = nG(st); s.L = kLakeX(s.cam, {sky1: "#7f8ca1", sky2: "#dfe6ec", snow: true, lidH: 74, w1: "#6fb3dc", w2: "#1d4e89"});
  s.bub = mwDots(s.L.inside, 30, {sd: 8, r: 5, col: "#eaf8ff", ops: [.7, .5, .35]}); s.heatU = kHeat(s.L.inside, 6, "#ff7b00", 110);
  s.quilt = nG(s.cam); { let d = ""; for (let x = -200; x < 1840; x += 74) d += `M${x} 360 l37 37 l37 -37 M${x} 434 l37 -37 l37 37`; el("rect", {x: -200, y: 356, width: 2030, height: 80, rx: 20, fill: "#ffafcc", opacity: .6}, s.quilt); el("path", {d, stroke: "#c9184a", "stroke-width": 5, fill: "none", "stroke-dasharray": "10 8"}, s.quilt); }
  s.heatA = kHeat(s.cam, 3, "#ff7b00", 90);
  s.blk = nG(s.cam); el("rect", xA({x: -85, y: -60, width: 170, height: 120, rx: 16, fill: "#eefaff", "stroke-width": 7}), s.blk); el("path", {d: "M-60 -36 H30 M-62 -14 V26", stroke: "#fff", "stroke-width": 11, "stroke-linecap": "round"}, s.blk);
  el("path", {d: "M-40 30 l24 -30 l20 16 l26 -34", stroke: "#a9d8f5", "stroke-width": 5, fill: "none", "stroke-linecap": "round"}, s.blk); s.blkL = pLab(s.blk, -150, -120, "us!", "#0077b6", 40);
  s.wline = el("path", {d: "M510 360 H1070", stroke: "#fff", "stroke-width": 5, "stroke-dasharray": "16 12"}, s.cam);
  s.snow = mwSnow(s.cam, 90, 14);
  s.ui = nG(st); s.q = eQ(s.ui, 170, "#ffd60a"); s.lUp = g19Label(s.ui, "⬆ lighter for its size: it floats!", "#2d6a4f", 40); s.lLid = g19Label(s.ui, "a lid of ice", "#0077b6", 44);
  s.thA = mwThermo(s.ui, "the air", "#4361ee"); s.thW = mwThermo(s.ui, "under the ice", "#0077b6"); s.lLiq = g19Label(s.ui, "💧 still liquid water", "#0077b6", 44);
  s.cBl = chip(s.ui, "like a blanket: ice slows the heat getting out", "#c9184a", {fs: 38});
  s.us = mwCard(s.ui, 370, 180, {head: "US, INSIDE THE ICE", hcol: "#457b9d", hfs: 22, fill: "#e8f6fd"}); s.B = mwDrops(s.us.c, 48);
  s.run = t => { const t0 = SC.mwLid.t0, t1 = SC.mwLid.t1, tSk = mA("j6a", "sink", .2), tFl = mA("j6b", "float", .4), tLt = mA("j6b", "lighter", .2), tLid = mA("j6b", "lid", .3), tRead = mA("j6c", "read", .3),
      tAir = mA("j6c", "air", .4), tBel = mA("j6c", "under", .75), tStill = mA("j6d", "still", .3), tBl = mA("j6e", "blanket", .4), tSl = mA("j6e", "slows", .3);
    tf(s.cam, `translate(810 480) scale(${(1.03 + .04 * ramp(t, t0, t1)).toFixed(4)}) translate(${f1(-810 + 6 * Math.sin(t * .4))} ${f1(-480 + 4 * Math.sin(t * .5))})`);
    // our block: held in mid-water, then it rises and floats (bobbing: nine-tenths of it under the line)
    const up = ramp(t, tFl - .9, tFl + .5), e = 1 - Math.pow(1 - up, 3), bobA = 16 * Math.exp(-3 * Math.max(0, t - tFl - .5)) * Math.sin((t - tFl) * 7) * (up >= 1 ? 1 : 0);
    const lk = ease(ramp(t, tLid - .8, tLid + 2.0)), by = lerp(640, 408, e) + bobA + 5 * Math.sin(t * 1.4) * (1 - lk);
    tf(s.blk, `translate(${f1(790 + 14 * Math.sin(t * .8) * (1 - e))} ${f1(by)}) rotate(${f1(7 * Math.sin(t * 1.1) * (1 - e) + 1.5 * Math.sin(t * 1.7) * (1 - lk))})`); op(s.blk, 1 - ramp(lk, .75, 1)); op(s.blkL, 1 - ramp(t, tFl - .6, tFl - .2));
    op(s.wline, on(t, tFl + .4, tLid - .3, .3)); s.L.lidK(lk);
    eQRun(s.q, 990, 560, t, tSk); op(s.q, on(t, tSk - .05, tFl - .7, .2));
    mwPopB(s.lUp, 760, 270, t, tLt - .1, tRead - .3); mwPopB(s.lLid, 1080, 500, t, tLid + .3, tRead - .3);
    s.snow.go(t, 1, 352, 60);
    s.bub.run(t, q => { const u = ((q.a - t * .05 * (.5 + q.c)) % 1 + 1) % 1; return [150 + q.b * 1350 + 10 * Math.sin(t + q.d * 9), 450 + u * 480, .5 + .5 * Math.sin(u * Math.PI)]; });
    const hk = ramp(t, tBl - .4, tBl + .4); s.heatU.run(t, hk, [330, 560, 800, 1040, 1260, 690], 560, 100); s.heatA.run(t, hk * .3, [450, 900, 1230], 340, 90);
    op(s.quilt, hk * (.75 + .2 * Math.sin(t * 3)));
    tf(s.thA, `translate(${f1(1270 + 4 * Math.sin(t * .9))} ${f1(170 + 5 * Math.sin(t * 1.3))}) scale(${(.74 * Math.max(0, pop(t, tAir - .2))).toFixed(3)})`); op(s.thA, t > tAir - .25 ? 1 : 0); s.thA.set(-10, t);
    tf(s.thW, `translate(${f1(1130 + 4 * Math.sin(t * .8 + 1))} ${f1(640 + 5 * Math.sin(t * 1.2 + 2))}) scale(${(.74 * Math.max(0, pop(t, tBel - .2))).toFixed(3)})`); op(s.thW, t > tBel - .25 ? 1 : 0); s.thW.set(1, t);
    mwPopB(s.lLiq, 640, 600, t, tStill - .1, t1 + 2); mwPopB(s.cBl, 590, 285, t, tSl - .2, t1 + 2);
    s.us.run(t, 50, 770, t0 + .3, t1 + 2); Object.entries(s.B).forEach(([w, b], i) => b.run(t, -114 + i * 114, 20 + 3 * Math.sin(t * 1.3 + i), {frost: .85, tilt: 2 * Math.sin(t * .8 + i)})); };
  return s; })();

/* ======================================================================================================================
   mwUnder (j7a-j7f): first person, looking down from inside the ice lid into the dim lake: shafts of pale light through the ice, the lake
   bed and its water plants swaying, and three carp swimming SLOWLY in open, liquid water (never in ice). Momo: are they frozen? Basil: no,
   they're swimming. The thermometer at the bottom (Heart): 4 °C (Pip: the heaviest water sank here: the warmest place in the lake). A
   close-up of a carp (cold-blooded: as cold as the water); Momo: very slowly, less energy, less food: resting until spring. */
S.mwUnder = (() => { const s = scene("mwUnder", "#bfe3f2", "#0b2b40"), st = xWhole(s), D = mwDefs();
  s.far = nG(st); xBg(s.far, xGrad([[0, "#cdeefa"], [.16, "#6fb6d6"], [.55, "#1f6f8f"], [1, "#0a2c3f"]])); s.rays = mwRays(s.far, 9, 12); s.ca = mwCaust(s.far, 5);
  s.bed = nG(s.far); el("path", {d: "M-420 860 Q200 800 700 840 T1500 820 T2100 850 V1300 H-420 Z", fill: "#3b3a30", stroke: INK, "stroke-width": 5}, s.bed);
  { const R = mwR(23); for (let i = 0; i < 16; i++) el("ellipse", {cx: f1(-300 + i * 150 + R() * 60), cy: f1(860 + R() * 40), rx: f1(30 + R() * 40), ry: f1(14 + R() * 12), fill: i % 2 ? "#5b5a4c" : "#4a493d", stroke: INK, "stroke-width": 3}, s.bed); }
  s.pl = []; { const R = mwR(29); for (let i = 0; i < 13; i++) s.pl.push({e: el("path", {fill: "none", stroke: i % 2 ? "#2d6a4f" : "#40916c", "stroke-width": 12 + R() * 8, "stroke-linecap": "round"}, s.bed), x: -260 + i * 172 + R() * 70, h: 90 + R() * 130, p: R() * 9}); }
  s.mid = nG(st); s.sn = mwDots(s.mid, 60, {sd: 33, r: 3, col: "#e8fbff", ops: [.6, .45, .3]});
  s.fish = [[.0, 560, .62, 1, 20], [.45, 720, .5, -1, 14], [.7, 325, .4, 1, 11]].map(([a, y, k, f, v]) => { const c = kCarp(s.mid, 1, k < .45 ? {c1: "#b08d2a", c2: "#7a611a"} : {}); Object.assign(c, {a, y, k, f, v}); return c; });
  s.lidG = nG(st); el("path", {d: "M-420 -200 H2100 V181 Q1700 205 1400 189 T810 197 T220 185 T-420 195 Z", fill: D.ice, stroke: "#ffffff", "stroke-width": 6}, s.lidG);
  { const R = mwR(61); let d = ""; for (let i = 0; i < 22; i++) { const x = -380 + i * 115 + R() * 50; d += `M${f1(x)} ${f1(10 + R() * 60)} l${f1(20 + R() * 40)} ${f1(40 + R() * 30)} l${f1(-30 + R() * 30)} ${f1(30 + R() * 24)}`; } el("path", {d, stroke: "#8ec9e6", "stroke-width": 4, fill: "none", "stroke-linecap": "round", opacity: .8}, s.lidG);
    el("rect", {x: -420, y: 145, width: 2520, height: 130, fill: D.glow, opacity: .25}, s.lidG); }
  s.B = mwDrops(s.lidG, 74);
  s.near = nG(st); s.bk = mwNear(s.near, 8, 19);
  s.lens = mwLens(nG(st));
  s.ui = nG(st); s.lC = pLab(s.ui, 120, -150, "carp", "#bc6c25", 40); s.lLiq = g19Label(s.ui, "💧 liquid water", "#0077b6", 44); s.lIce = g19Label(s.ui, "🧊 the ice lid (we're in it!)", "#457b9d", 34);
  s.thB = mwThermo(s.ui, "at the bottom", "#1d3557"); s.c4 = chip(s.ui, "the bottom: 4 °C · the warmest place in the lake", "#1d3557", {fs: 38});
  s.cu = mwCard(s.ui, 640, 360, {head: "🐟 COLD-BLOODED", hcol: "#bc6c25", hfs: 30, fill: "#2a7fa3"}); s.cuF = kCarp(s.cu.c, 1.05); s.cuB = mwDots(s.cu.c, 10, {sd: 3, r: 5, col: "#eaf8ff", ops: [.7, .5, .4]});
  s.cuL = g19Label(s.cu, "body as cold as the water", "#bc6c25", 34);
  s.ch = [chip(s.ui, "🐢 very slowly", "#2d6a4f", {fs: 44}), chip(s.ui, "less energy", "#2d6a4f", {fs: 44}), chip(s.ui, "less food", "#2d6a4f", {fs: 44})];
  s.rest = eCard(s.ui, ["RESTING, NOT FROZEN", "until spring 🌱"], {fs: 50, fss: [54, 40], cols: ["#0077b6", "#2d6a4f"]});
  s.run = t => { const t0 = SC.mwUnder.t0, t1 = SC.mwUnder.t1, tFish = mA("j7a", "fish", .5), tSw = mA("j7b", "swimming", .3), tLiq = mA("j7b", "liquid", .3), tRead = mA("j7c", "read", .3), tFour = mA("j7d", "four", .2),
      tWarm = mA("j7d", "warmest", .2), tQ = mT0("j7e"), tCb = mA("j7g", "cold-blooded", .4), tSlow = mA("j7f", "slowly", .5), tEn = mA("j7h", "energy", .3), tFood = mA("j7h", "food", .55), tRest = mA("j7h", "resting", .75);
    const C = mwCam(t, {amp: .7, roll: 1 * Math.sin(t * .35), y: 20 * ease(ramp(t, t0, t0 + 3))});
    mwLay(s.far, C, .35); mwLay(s.mid, C, .7); mwLay(s.lidG, C, 1); mwLay(s.near, C, 1.6);
    s.rays.run(t, .9, 150, 8); s.ca.run(t, .6, 200, 130);
    s.pl.forEach(q => { const sw = 26 * Math.sin(t * .7 + q.p), sw2 = 14 * Math.sin(t * 1.1 + q.p * 2); set(q.e, "d", `M${f1(q.x)} 870 q${f1(sw * .4)} ${f1(-q.h * .5)} ${f1(sw)} ${f1(-q.h)} M${f1(q.x + 22)} 872 q${f1(sw2 * .5)} ${f1(-q.h * .35)} ${f1(sw2 + 8)} ${f1(-q.h * .62)}`); });
    s.sn.run(t, q => { const u = ((q.a + t * .012 * (.5 + q.c)) % 1 + 1) % 1; return [-200 + q.b * 2050 + 20 * Math.sin(t * .5 + q.d * 9), 200 + u * 670, 1]; });
    // carp: front first, slowly; the tail and fins keep working
    s.fish.forEach((c, i) => { const W = 2500, u = ((c.a * W + t * c.v) % W + W) % W, x = c.f > 0 ? -340 + u : 2160 - u; tf(c, `translate(${f1(x)} ${f1(c.y + 9 * Math.sin(t * .6 + i * 2))}) scale(${c.f * c.k} ${c.k}) rotate(${f1(2 * Math.sin(t * .5 + i))})`); c.swim(t * 1.2 + i, .7); });
    Object.entries(s.B).forEach(([w, b], i) => b.run(t, 300 + i * 350, 92 + (i === 1 ? 10 : 0) + 2 * Math.sin(t * 1.2 + i), {frost: .8, tilt: 2 * Math.sin(t * .7 + i)}));
    s.bk.run(t, 250, .025, .6); s.lens.run(t, {frost: .35});
    // labels
    { const c = s.fish[0], W = 2500, u = ((c.a * W + t * c.v) % W + W) % W; tf(s.lC, `translate(${f1(-340 + u)} ${f1(c.y - 60)}) scale(${Math.max(0, pop(t, tFish)).toFixed(3)})`); op(s.lC, on(t, tFish - .05, tRead - .2, .2)); }
    mwPopB(s.lIce, 640, 262, t, t0 + .5, tFish + .6); mwPopB(s.lLiq, 700, 400, t, tLiq - .1, tRead - .2);
    tf(s.thB, `translate(${f1(900 + 4 * Math.sin(t * .9))} ${f1(690 + 5 * Math.sin(t * 1.3))}) scale(${(.8 * Math.max(0, pop(t, tRead))).toFixed(3)})`); op(s.thB, t > tRead - .05 ? 1 - ramp(t, tQ - .3, tQ) : 0); s.thB.set(4, t);
    mwPopB(s.c4, 640, 300, t, tWarm - .1, tQ - .2);
    s.cu.run(t, 520, 455, tCb - .2, tRest - .2); tf(s.cuF, `translate(${f1(8 * Math.sin(t * .6))} ${f1(10 + 6 * Math.sin(t * .9))}) scale(1.05)`); s.cuF.swim(t * 1.2, .7);
    s.cuB.run(t, q => { const u = ((q.a - t * .12 * (.5 + q.c)) % 1 + 1) % 1; return [-290 + q.b * 580, -170 + u * 340, 1]; });
    tf(s.cuL, "translate(0 150)"); op(s.cuL, ramp(t, tCb + .4, tCb + .7));
    s.ch.forEach((c, i) => mwPopB(c, 1045, 450 + i * 100, t, [tSlow, tEn, tFood][i], t1 + 2));
    tf(s.rest, `translate(${f1(490 + 4 * Math.sin(t))} ${f1(500 + 6 * Math.sin(t * 1.4))}) scale(${Math.max(0, pop(t, tRest)).toFixed(3)})`); op(s.rest, t > tRest - .05 ? 1 : 0); };
  return s; })();

/* ---------- an iceberg in the sea (side view): local (0, 0) = the water line at its middle; about w wide; most of it is under the water ---------- */
function mwBerg(p, w = 300) { const g = nG(p), k = w / 300;
  el("path", xA({d: "M-150 0 L-176 70 L-150 190 L-80 300 L10 350 L90 290 L150 170 L170 60 L150 0 Z", fill: "#bfe3f5", "fill-opacity": .9, "stroke-width": 6, transform: `scale(${k})`}), g);
  el("path", {d: "M-120 40 L-100 150 M-20 60 L0 250 M90 40 L70 200", stroke: "#8ec9e6", "stroke-width": 5, "stroke-linecap": "round", fill: "none", transform: `scale(${k})`}, g);
  el("path", xA({d: "M-150 0 L-110 -40 L-60 -34 L-20 -62 L40 -46 L90 -52 L150 0 Z", fill: "#ffffff", "stroke-width": 6, transform: `scale(${k})`}), g); return g; }
function mwSea(p, x, y, w, h, wl) { const g = nG(p, {transform: `translate(${x} ${y})`}); el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: 30, fill: "#dff3ff", "stroke-width": 7, filter: "url(#sh)"}), g);
  g.c = xClip(g, ["rect", {x: -w / 2 + 4, y: -h / 2 + 4, width: w - 8, height: h - 8, rx: 27}]); g.w = el("path", {fill: xGrad([[0, "#4ea8de"], [1, "#1d4e89"]]), opacity: .92}, g.c); g.in = nG(g.c); g.wl = wl; g.W = w; g.H = h;
  g.wave = t => { let d = `M${-w / 2} ${f1(wl)}`; for (let xx = -w / 2; xx <= w / 2; xx += 40) d += ` L${xx} ${f1(wl + 5 * Math.sin(xx * .02 + t * 1.6))}`; set(g.w, "d", d + ` V${h / 2} H${-w / 2} Z`); }; return g; }
const mwPebble = (p, r = 16) => { const g = nG(p); el("ellipse", xA({rx: r * 1.2, ry: r * .85, fill: "#6c757d", "stroke-width": 4}), g); el("ellipse", {cx: -r * .3, cy: -r * .3, rx: r * .4, ry: r * .2, fill: "#ced4da"}, g); return g; };

/* ======================================================================================================================
   lastQ (last, basilA, pipA, momoA): last time's question. Heart asks it over the frozen lake (ice on top, carp swimming in the liquid
   water below). Basil's guess: ice is light (a little cube bobbing in a glass). Pip's counter: an iceberg as big as a building floats, and a
   tiny pebble sinks. Momo: so it isn't how heavy the whole thing is: lighter than water FOR ITS SIZE (a balance: ice and same-size water). */
S.lastQ = (() => { const s = scene("lastQ", "#8fa9bf", "#d6e2ea"), st = xWhole(s);
  s.A = nG(st); s.cam = nG(s.A); s.L = kLakeX(s.cam, {sky1: "#8fa9bf", sky2: "#e6eef4", snow: true, lidH: 70}); s.L.lidK(1);
  s.fish = [[520, 640, .42, 1], [1000, 760, .36, -1], [760, 850, .3, 1]].map(([x, y, k, f]) => { const c = kCarp(s.L.inside, 1); Object.assign(c, {x, y, k, f}); return c; }); s.snow = mwSnow(s.cam, 70, 4);
  s.c1 = chip(s.A, "⏪ LAST TIME'S QUESTION", "#6d597a", {fs: 44}); s.c2 = chip(s.A, "🧊 Why does ice float?", "#0077b6", {fs: 62}); s.lI = pLab(s.A, 110, -100, "ice on top", "#0077b6", 40); s.lF = pLab(s.A, 110, -120, "fish swimming below", "#bc6c25", 32);
  s.cuB = xCU(st, "basil", "#ffe8c2", "#ffd6a5", d => { s.tb = kTumbler(d, {w: 320, h: 430, level: 330}); tf(s.tb, "translate(1180 800)"); s.cb = kCube(s.tb.mid, 90); s.lb = g19Label(d, "it's light?", "#e85d04", 46); s.qb = eQ(d, 120, "#ffd60a"); });
  s.cuP = xCU(st, "pip", "#cfe8f7", "#e8f4fb", d => { s.sea = mwSea(d, 1150, 500, 620, 700, -150); s.bg = mwBerg(s.sea.in, 330); s.ship = nG(s.sea.in); emo(s.ship, 0, 0, 54, "🚢"); s.pb = mwPebble(s.sea.in, 15);
    s.l1 = g19Label(d, "as big as a building: floats", "#0077b6", 34); s.l2 = g19Label(d, "tiny pebble: sinks", "#6c757d", 34); });
  s.cuM = xCU(st, "momo", "#e9f5db", "#d8f3dc", d => { s.bal = kBalance(d, {arm: 230, h: 380}); tf(s.bal, "translate(1150 860)"); const a = nG(s.bal.L), b = nG(s.bal.R); tf(kCube(a, 130), "translate(0 -65)"); kBox(b, "water", 130, {dots: false});
    s.lm1 = g19Label(d, "ice", "#457b9d", 36); s.lm2 = g19Label(d, "same-size water", "#0077b6", 36); s.stW = nG(d); s.stm = xRubber(s.stW, "LIGHTER FOR ITS SIZE?", "#7b2cbf", 46); });
  s.run = t => { const t0 = SC.lastQ.t0, tA1 = mT1("last") + .3, tTop = mA("last", "top", .2), tWhy = mA("last", "why", .1);
    xVis(s.A, t < tA1); if (t < tA1) { tf(s.cam, `translate(810 480) scale(${(1.03 + .05 * ramp(t, t0, tA1)).toFixed(4)}) translate(-810 -480)`); s.snow.go(t, 1, 352, 60);
      s.fish.forEach((c, i) => { tf(c, `translate(${f1(c.x + c.f * 16 * (t - t0))} ${f1(c.y + 8 * Math.sin(t * .7 + i * 2))}) scale(${c.f * c.k} ${c.k})`); c.swim(t * 1.2 + i, .8); });
      mwPop(s.c1, 640, 110, t, t0 + .2); mwPopB(s.lI, 1130, 372, t, tTop - .2, tA1 + 1); mwPopB(s.lF, 1000, 720, t, tTop + .5, tA1 + 1); mwPop(s.c2, 640, 230, t, tWhy - .1); }
    if (xCUrun(s.cuB, "basilA", t)) { const a = mA("basilA", "light", .3); tf(s.cb, `translate(${f1(20 * Math.sin(t * .9))} ${f1(-330 + 37 + 6 * Math.sin(t * 2.2))}) rotate(${f1(6 * Math.sin(t * 1.3))})`);
      tf(s.lb, `translate(1180 250) scale(${Math.max(0, pop(t, a)).toFixed(3)})`); op(s.lb, t > a - .05 ? 1 : 0); eQRun(s.qb, 1400, 240, t, a + .3); op(s.qb, 0); }
    if (xCUrun(s.cuP, "pipA", t)) { const a = mA("pipA", "iceberg", .3), b = mA("pipA", "floats", .3), c = mA("pipA", "pebble", .3); s.sea.wave(t);
      tf(s.bg, `translate(${f1(40 + 6 * Math.sin(t * .5))} ${f1(-150 + 5 * Math.sin(t * 1.1))}) rotate(${f1(1.2 * Math.sin(t * .8))}) scale(${Math.max(0.01, pop(t, a - .2)).toFixed(3)})`);
      tf(s.ship, `translate(${f1(-210 + 8 * Math.sin(t * .4))} ${f1(-164 + 4 * Math.sin(t * 1.6))}) rotate(${f1(3 * Math.sin(t * 1.3))})`);
      const f = ramp(t, c, c + 2.4), py = lerp(-200, 318, 1 - Math.pow(1 - f, 2)); tf(s.pb, `translate(${f1(-225 + 10 * Math.sin(f * 9))} ${f1(py)}) rotate(${f1(f * 200)})`); op(s.pb, t > c ? 1 : 0);
      tf(s.l1, `translate(1150 110) scale(${Math.max(0, pop(t, b)).toFixed(3)})`); op(s.l1, t > b - .05 ? 1 : 0); tf(s.l2, `translate(1150 900) scale(${Math.max(0, pop(t, c + .5)).toFixed(3)})`); op(s.l2, t > c + .45 ? 1 : 0); }
    if (xCUrun(s.cuM, "momoA", t)) { const a = mA("momoA", "heavy", .2), b = mA("momoA", "lighter", .2), k = ease(ramp(t, a, a + 1.2)); s.bal.tilt(-7 * k + .8 * Math.sin(t * 2.4) * k);
      tf(s.lm1, `translate(920 330)`); tf(s.lm2, `translate(1330 330)`); tf(s.stW, `translate(1150 200) scale(${(1 + .03 * Math.sin(t * 5)).toFixed(3)})`); xStampRun(s.stm, 0, 0, t, b + .2, -4); } };
  return s; })();

/* ======================================================================================================================
   fair (k0, k4): back to full size. Basil's worry: a big block of ice is heavy, and heavy things sink, don't they? Momo: not always: the
   heavy iceberg floated, the tiny pebble sank: we need a fair test with blocks of the same size. */
S.fair = (() => { const s = scene("fair", "#ffe8c2", "#ffd6a5"), st = xWhole(s);
  s.cuB = xCU(st, "basil", "#ffe8c2", "#ffd6a5", d => { s.ice = nG(d); kCube(s.ice, 300); s.kg = g19Label(d, "a BIG block of ice: heavy!", "#457b9d", 36); s.hq = eCard(d, ["Heavy things sink…", "don't they?"], {fs: 46, w: 520, cols: ["#c1121f", INK]}); s.q = eQ(d, 130, "#ffd60a"); });
  s.cuM = xCU(st, "momo", "#cfe8f7", "#e8f4fb", d => { el("rect", xA({x: 800, y: 700, width: 660, height: 40, rx: 12, fill: "#b08968", "stroke-width": 6}), d);
    s.fb = ["wood", "ice", "water", "steel"].map(k => mwBlock(d, k, 120)); s.br = el("path", {d: "M830 540 v-26 h600 v26", fill: "none", stroke: "#7b2cbf", "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round"}, d);
    s.l1 = g19Label(d, "📏 all the same size", "#7b2cbf", 38); s.ft = chip(d, "⚖️ FAIR TEST", "#7b2cbf", {fs: 56}); });
  s.run = t => {
    if (xCUrun(s.cuB, "k0", t)) { const a = mA("k0", "heavy", .2), b = mA("k0", "sink", .3); tf(s.ice, `translate(1130 ${f1(640 + 4 * Math.sin(t * 1.6))}) rotate(${f1(1.5 * Math.sin(t * 1.1))})`);
      tf(s.kg, `translate(1130 870) scale(${Math.max(0, pop(t, a)).toFixed(3)})`); op(s.kg, t > a - .05 ? 1 : 0); tf(s.hq, `translate(${f1(1110 + 4 * Math.sin(t))} ${f1(290 + 6 * Math.sin(t * 1.4))}) scale(${Math.max(0, pop(t, b)).toFixed(3)})`); op(s.hq, t > b - .05 ? 1 : 0); op(s.q, 0); }
    if (xCUrun(s.cuM, "k4", t)) { const e = mA("k4", "fair", .3), c = mA("k4", "blocks", .7), m = mA("k4", "same", .85);
      s.fb.forEach((g, i) => { const k = Math.max(0, pop(t, c - .25 + i * .13)), land = ramp(t, c - .25 + i * .13, c + .2 + i * .13); tf(g, `translate(${890 + i * 160} ${f1(640 - 150 * (1 - land) * (1 - land) - 7 * Math.abs(Math.sin(t * 2.6 + i * 1.3)))}) rotate(${f1(2 * Math.sin(t * 1.7 + i * 2))}) scale(${k.toFixed(3)})`); });
      op(s.br, ramp(t, m - .1, m + .15)); tf(s.l1, `translate(1130 ${f1(465 + 3 * Math.sin(t * 2))}) scale(${Math.max(0, pop(t, m)).toFixed(3)})`); op(s.l1, t > m - .05 ? 1 : 0);
      tf(s.ft, `translate(${f1(1130 + 4 * Math.sin(t))} ${f1(255 + 5 * Math.sin(t * 1.5))}) scale(${Math.max(0, pop(t, e)).toFixed(3)})`); op(s.ft, t > e - .05 ? 1 : 0); } };
  return s; })();

/* ======================================================================================================================
   blocks (k5-k11): the buddies' fair test. Four blocks of the same size (wood, ice, water in a thin clear box, steel) go on the scale one by
   one: 50 g, 92 g, 100 g, 780 g (Pip reads). Then wood, ice and steel are dropped into a tank: wood floats high, ice floats with about
   nine-tenths under, steel sinks (Momo: floaters are lighter than the same-size water, the sinker heavier). Heart names it: density. Basil:
   ice is less dense than water, even an iceberg. Pip: 4 °C water is the densest water: a column like the lake (ice, 0 °C water, 4 °C water). */
function mwBlock(p, kind, s = 110) { const g = nG(p), h = s / 2;
  if (kind === "ice") kCube(g, s);
  else if (kind === "wood") { el("rect", xA({x: -h, y: -h, width: s, height: s, rx: 8, fill: "#c68b59", "stroke-width": 6}), g); el("path", {d: `M${-h + 10} ${-h * .5} q${h} -14 ${s - 20} 0 M${-h + 10} 0 q${h} 14 ${s - 20} 0 M${-h + 10} ${h * .5} q${h} -12 ${s - 20} 0`, stroke: "#8a5a33", "stroke-width": 4, fill: "none", "stroke-linecap": "round"}, g); el("ellipse", {cx: h * .3, cy: -h * .2, rx: 9, ry: 6, fill: "none", stroke: "#8a5a33", "stroke-width": 3}, g); }
  else if (kind === "steel") { el("rect", xA({x: -h, y: -h, width: s, height: s, rx: 8, fill: xGrad([[0, "#dfe4ea"], [.5, "#8d99ae"], [1, "#5c677d"]]), "stroke-width": 6}), g); el("path", {d: `M${-h + 14} ${-h + 16} H${h * .4}`, stroke: "#fff", "stroke-width": 9, "stroke-linecap": "round"}, g); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => el("circle", {cx: a * h * .72, cy: b * h * .72, r: 5, fill: "#495057"}, g)); }
  else { el("rect", xA({x: -h, y: -h, width: s, height: s, rx: 8, fill: "#7cc6f0", "fill-opacity": .85, "stroke-width": 4}), g); el("path", {d: `M${-h + 6} ${-h + 16} q${h * .5} -8 ${h} 0 t${h - 12} 0`, stroke: "#fff", "stroke-width": 5, fill: "none", opacity: .8}, g); el("path", {d: `M${-h + 14} ${-h + 30} V${h - 16}`, stroke: "#fff", "stroke-width": 8, "stroke-linecap": "round", opacity: .6}, g); }
  return g; }
S.blocks = (() => { const s = scene("blocks", "#fff1d6", "#ffe0b5"), st = xWhole(s), KN = ["wood", "ice", "water", "steel"], NM = ["wood", "ice", "water", "steel"], MS = ["50 g", "92 g", "100 g", "780 g"], HX = [180, 340, 500, 660], TY = 690, SX = 960, TX = 560;
  s.bg = nG(st); el("rect", {x: -420, y: 760, width: 2520, height: 500, fill: "#e9c9a0"}, s.bg); el("path", {d: "M-420 760 H2100", stroke: INK, "stroke-width": 5}, s.bg);
  { const w = nG(s.bg, {transform: "translate(1180 235)"}); el("rect", xA({x: -150, y: -130, width: 300, height: 260, rx: 16, fill: "#bde0fe", "stroke-width": 7}), w); el("path", {d: "M0 -130 V130 M-150 0 H150", stroke: INK, "stroke-width": 6}, w); s.cl = [emo(w, -70, -60, 70, "☁️"), emo(w, 60, 60, 56, "☁️")]; }
  s.buds = ["basil", "momo", "pip"].map(w => xBud(s.bg, w));
  // stage A: the table, the four blocks, the scale
  s.A = nG(st); el("rect", xA({x: 60, y: TY, width: 1120, height: 44, rx: 12, fill: "#b08968", "stroke-width": 6}), s.A); [84, 1156].forEach(x => el("rect", xA({x: x - 18, y: TY + 44, width: 36, height: 190, fill: "#7f5539", "stroke-width": 5}), s.A));
  s.sc = kScale(s.A); tf(s.sc, `translate(${SX} ${TY})`); s.nm = NM.map(n => g19Label(s.A, n, INK, 36)); s.ms = MS.map(m => g19Label(s.A, m, "#c1121f", 40)); s.blk = KN.map(k => mwBlock(s.A, k, 110));
  s.same = chip(s.A, "📏 all the SAME SIZE", "#7b2cbf", {fs: 44}); s.diff = chip(s.A, "same size, different mass", "#c1121f", {fs: 44}); s.wNote = g19Label(s.A, "(water in a thin, clear box)", "#6c757d", 26);
  // stage B: the tank
  s.B = nG(st); s.tk = nG(s.B, {transform: `translate(${TX} 720)`}); el("rect", {x: -330, y: -440, width: 660, height: 440, rx: 16, fill: "#ffffff", opacity: .35}, s.tk);
  s.tw = el("path", {fill: xGrad([[0, "#6fc3ef"], [1, "#2a7fb8"]]), opacity: .85}, s.tk); s.tin = nG(s.tk); s.tb = KN.filter(k => k !== "water").map(k => mwBlock(s.tin, k, 110)); s.tsh = el("path", {fill: "#6fc3ef", opacity: .38}, s.tk);
  s.rip = [0, 1, 2].map(() => el("ellipse", {fill: "none", stroke: "#fff", "stroke-width": 5}, s.tk)); s.spl = mwDots(s.tk, 24, {sd: 6, r: 7, col: "#cfeeff", ops: [.95, .8, .7]});
  el("path", {d: "M-330 -440 V-16 Q-330 0 -314 0 H314 Q330 0 330 -16 V-440", fill: "none", stroke: INK, "stroke-width": 8}, s.tk); el("path", {d: "M-304 -410 V-40", stroke: "#fff", "stroke-width": 12, "stroke-linecap": "round", opacity: .55}, s.tk);
  el("rect", xA({x: 60, y: 720, width: 1120, height: 40, rx: 12, fill: "#b08968", "stroke-width": 6}), s.B);
  s.tg = ["50 g", "92 g", "780 g"].map(m => g19Label(s.B, m, "#c1121f", 32)); s.fl = [g19Label(s.B, "floats ⬆", "#2d6a4f", 32), g19Label(s.B, "floats ⬆", "#2d6a4f", 32), g19Label(s.B, "sinks ⬇", "#c1121f", 36)];
  s.ref = nG(s.B); mwBlock(s.ref, "water", 110); s.refL = g19Label(s.B, "water: 100 g", "#0077b6", 32);
  s.r1 = chip(s.B, "lighter than 100 g ➜ floats", "#2d6a4f", {fs: 40}); s.r2 = chip(s.B, "heavier than 100 g ➜ sinks", "#c1121f", {fs: 40});
  s.den = eCard(s.B, ["DENSITY", "how much mass is packed", "into a space"], {fs: 44, fss: [64, 40, 40], w: 640, cols: ["#7b2cbf", INK, INK]});
  s.ok = nG(s.B); { const c = eCard(s.ok, ["Ice is LESS DENSE than water,", "so it floats. Even an iceberg!"], {fs: 40, w: 720, stroke: "#2d6a4f", cols: ["#2d6a4f", INK]}); s.okT = xTick(s.ok, 30); tf(s.okT, "translate(-390 -10)"); }
  s.sea = mwSea(s.B, 1360, 560, 280, 360, -90); s.bg2 = mwBerg(s.sea.in, 170);
  // k11: a column like the lake
  s.col = mwCard(s.B, 720, 470, {head: "THE LAKE, TOP TO BOTTOM", hcol: "#1d3557", hfs: 28}); { const c = s.col.c; [["#eefaff", "🧊 ice", "least dense", INK], ["#8fd0ee", "💧 water at 0 °C", "denser", INK], ["#1d6fa5", "💧 water at 4 °C", "DENSEST ⬇", "#ffffff"]].forEach(([f, a, b, tc], i) => {
      el("rect", {x: -360, y: -200 + i * 145, width: 720, height: 145, fill: f, stroke: INK, "stroke-width": 3}, c); xT(c, -320, -110 + i * 145, a, 42, tc, {class: "", "text-anchor": "start"}); xT(c, 320, -110 + i * 145, b, 40, i === 2 ? "#ffd166" : "#c1121f", {class: "", "text-anchor": "end"}); });
    s.colF = kCarp(c, .3); }
  s.run = t => { const t0 = SC.blocks.t0, t1 = SC.blocks.t1, tK7 = mT0("k7"), tw = ["wood", "ice", "water", "steel"].map((w, i) => mA("k6", w, .1)), tSame = mA("k5", "same", .2), tDiff = mA("k6", "different", .2);
    s.cl.forEach((c, i) => tf(c, `translate(${f1((i ? 60 : -70) + 14 * Math.sin(t * .3 + i * 2))} 0)`));
    const sp = ["basil", "momo", "pip"]; s.buds.forEach((b, i) => { const talk = mwSpk(sp[i], t) > 0 || xTalk(sp[i], t) > 0, pose = t > tK7 && t < mT0("k9") && i === 1 ? "pointing" : t > mT0("k10") + .3 && t < mT1("k10") && i === 0 ? "cheer" : t < tK7 && i === 2 ? "pointing" : "sit";
      xShow(b, 1300 + i * 172, 905 - (pose === "cheer" ? 18 * Math.abs(Math.sin(t * 6)) : 0), 172, pose, t, {flip: true}); });
    const A = t < tK7 + .3; xVis(s.A, A); xVis(s.B, !A);
    if (A) { const out = 1 - ramp(t, tK7 - .1, tK7 + .3); op(s.A, out);
      s.blk.forEach((b, i) => { const a = tw[i], nx = i < 3 ? tw[i + 1] : a + 2.2, go = ease(ramp(t, a - .1, a + .45)) * (1 - ease(ramp(t, nx - .55, nx - .1))), x = lerp(HX[i], SX, go), hop = Math.sin(go * Math.PI) * 190 + 26 * Math.abs(Math.sin(Math.min(1, ramp(t, t0 + .2 + i * .15, t0 + .9 + i * .15)) * Math.PI));
        const y = lerp(TY - 55, TY - 96 - 55, go) - hop; tf(b, `translate(${f1(x)} ${f1(y)}) rotate(${f1(go * (1 - go) * 40 + 1.2 * Math.sin(t * 2 + i))}) scale(${Math.max(0, pop(t, t0 + .2 + i * .15)).toFixed(3)})`);
        tf(s.nm[i], `translate(${HX[i]} ${TY - 190}) scale(${Math.max(0, pop(t, mA("k5", NM[i], .1))).toFixed(3)})`); op(s.nm[i], t > mA("k5", NM[i], .1) - .05 ? 1 : 0);
        tf(s.ms[i], `translate(${HX[i]} ${TY + 105 + 3 * Math.sin(t * 2 + i)}) scale(${Math.max(0, pop(t, a + .55)).toFixed(3)})`); op(s.ms[i], t > a + .5 ? 1 : 0); });
      let rd = "0 g"; tw.forEach((a, i) => { const nx = i < 3 ? tw[i + 1] : a + 2.2; if (t > a + .4 && t < nx - .35) rd = MS[i]; }); s.sc.set(rd); tf(s.sc, `translate(${SX} ${TY + ((rd !== "0 g") ? 3 : 0)})`);
      mwPopB(s.same, 500, 330, t, tSame, tw[0] - .2); mwPopB(s.diff, 500, 330, t, tDiff, tK7 + 2); tf(s.wNote, `translate(${HX[2]} ${TY + 160})`); op(s.wNote, on(t, tw[2] + .5, tK7, .2)); }
    else { op(s.B, ramp(t, tK7 + .3, tK7 + .6)); const tDrop = mA("k7", "drop", .2), WL = -340, lv = WL + 5 * Math.sin(t * 1.5);
      let d = `M-322 ${f1(lv)}`; for (let x = -322; x <= 322; x += 46) d += ` L${x} ${f1(WL + 4 * Math.sin(x * .03 + t * 2) + 3 * Math.sin(x * .05 - t * 1.4))}`; d += " V-8 H-322 Z"; set(s.tw, "d", d); set(s.tsh, "d", d);
      const X = [-200, 0, 200], rest = [WL, WL + 46, -55 - 8], frac = [.5, .92, 1]; let anyT = 1e9;
      s.tb.forEach((b, i) => { const a = tDrop + i * .55, f = t - a; let y, rot = 0;
        if (f < 0) { y = -640 + 8 * Math.sin(t * 2 + i); } else { const fall = Math.min(1, f / .42), yIn = lerp(-640, WL - 55, fall * fall);
          if (fall < 1) y = yIn; else { const g2 = f - .42;
            if (i === 2) { const k = Math.min(1, g2 / 1.5); y = lerp(WL - 55, rest[2], 1 - Math.pow(1 - k, 2)); rot = 8 * Math.sin(g2 * 3) * (1 - k); }
            else { const eq = WL + 55 - 110 * (1 - frac[i]) ; y = eq + (WL - 55 - eq) * 0 + 70 * Math.exp(-2.2 * g2) * Math.cos(g2 * 6) + 3 * Math.sin(t * 1.8 + i * 2); rot = 6 * Math.exp(-1.5 * g2) * Math.sin(g2 * 5) + 1.5 * Math.sin(t * 1.3 + i); } } }
        tf(b, `translate(${X[i]} ${f1(y)}) rotate(${f1(rot)})`);
        const r = s.rip[i], g2 = f - .42; set(r, "cx", X[i]); set(r, "cy", WL); set(r, "rx", f1(60 + 150 * clamp(g2 / 1.2))); set(r, "ry", f1(8 + 14 * clamp(g2 / 1.2))); op(r, g2 > 0 ? .9 * (1 - clamp(g2 / 1.2)) : 0);
        const tg = s.tg[i]; tf(tg, `translate(${TX + X[i]} ${f1(720 + y - 0)})`); op(tg, ramp(t, a + 1.6, a + 1.9) * (1 - ramp(t, mT0("k11") - .3, mT0("k11"))));
        const fa = mA("k8", i === 2 ? "sinks" : "float", .2) + (i === 1 ? .25 : 0); tf(s.fl[i], `translate(${TX + X[i] + [-16, 16, 0][i]} ${i === 2 ? 560 : 318}) scale(${Math.max(0, pop(t, fa)).toFixed(3)})`); op(s.fl[i], t > fa - .05 ? 1 - ramp(t, mT0("k9") - .3, mT0("k9")) : 0); });
      s.spl.run(t, (q, i) => { const j = i % 3, a = tDrop + j * .55 + .42, f = t - a; if (f < 0 || f > .9) return null; const vx = (q.a - .5) * 300, vy = -260 - q.b * 220; return [X[j] + vx * f, WL + vy * f + 620 * f * f, 1 - f / .9]; });
      const tRef = mT0("k8") + .2, tK9 = mT0("k9"), tK10 = mT0("k10"), tK11 = mT0("k11");
      tf(s.ref, `translate(1050 665) rotate(${f1(1.5 * Math.sin(t * 2.2))}) scale(${Math.max(0, pop(t, tRef)).toFixed(3)})`); op(s.ref, on(t, tRef - .05, tK10 - .1, .2)); mwPopB(s.refL, 1050, 578, t, tRef + .2, tK10 - .1);
      mwPopB(s.r1, TX, 105, t, mA("k8", "lighter", .2), tK9 - .1); mwPopB(s.r2, TX, 195, t, mA("k8", "heavier", .2), tK9 - .1);
      const tD = mA("k9", "density", .1); tf(s.den, `translate(${f1(TX + 4 * Math.sin(t))} ${f1(150 + 5 * Math.sin(t * 1.4))}) scale(${(.9 * Math.max(0, pop(t, tD - .6))).toFixed(3)})`); op(s.den, on(t, tD - .65, tK10 - .1, .2));
      const tL = mA("k10", "less", .1); tf(s.ok, `translate(${f1(TX + 4 * Math.sin(t))} ${f1(140 + 5 * Math.sin(t * 1.4))}) scale(${(.92 * Math.max(0, pop(t, tL - .3))).toFixed(3)})`); op(s.ok, on(t, tL - .35, tK11 - .1, .2));
      const tIb = mA("k10", "iceberg", .1); s.sea.wave(t); tf(s.sea, `translate(1062 562) scale(${(.85 * Math.max(0, pop(t, tIb - .2))).toFixed(3)})`); op(s.sea, on(t, tIb - .25, tK11 - .1, .2)); tf(s.bg2, `translate(${f1(4 * Math.sin(t * .5))} ${f1(-90 + 3 * Math.sin(t * 1.1))})`);
      s.col.run(t, TX, 420, tK11 + .2, t1 + 2); op(s.tk, 1 - ramp(t, tK11 - .1, tK11 + .2)); tf(s.colF, `translate(${f1(-60 + 12 * (t - tK11))} ${f1(214 + 2 * Math.sin(t))}) scale(.42)`); s.colF.swim(t, .7); } };
  return s; })();
