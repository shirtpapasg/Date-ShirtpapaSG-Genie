/* ep24/mw24.js: EP24 v2 (17 Dec 2026): the Socratic micro-journey. The buddies ride beside the fuel in glassy bubbles and work each
   idea out from what they see; Heart only asks, points and names. Scenes: lastQ, mwRod, mwAtom, mwPlant, mwUsed, mwPool, mwCask, think,
   and v1's full-size scenes re-cut for the new lines. Every frame is a pure function of t. The script: SCRIPT_v2_socratic.md. */
Object.assign(xFIT, {lastQ: [810, 480, .7], mwRod: [760, 470, .78], mwAtom: [760, 470, .78], mwPlant: [760, 470, .72], mwUsed: [770, 430, 1.0], mwPool: [740, 330, .9], mwCask: [740, 470, .78], think: [760, 480, .74]});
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
/* 18 Dec 2026 (checker, round 2: the workers stood frozen): a worker (nWorker, h tall) who breathes and sways, every few seconds takes a
   step forward and later steps back, and now and then lifts the meter to read it. Returns how far forward the step has taken them (px,
   along the way they face); put it last in the worker's own transform: translate(x y) scale(+-1 1) translate(dx 0). */
function mwWorkerLife(w, t, ph, h, step = 26) { const s = h / 300, k = t + ph * 2.7, P = 6.4, u = ((k % P) + P) % P;
  const fw = ease(ramp(u, .6, 1.5)) * (1 - ease(ramp(u, 3.6, 4.5))), st = Math.sin(Math.PI * ramp(u, .6, 1.5)) - Math.sin(Math.PI * ramp(u, 3.6, 4.5));
  const sway = 1.6 * Math.sin(k * .8), br = 1 + .012 * Math.sin(k * 2.1);
  tf(w.i, `rotate(${(sway + 2 * st).toFixed(2)}) scale(${s.toFixed(4)} ${(s * br).toFixed(4)})`);
  tf(w.legF, `rotate(${(16 * st + 3 * Math.sin(k * .8)).toFixed(2)} 0 -110)`); tf(w.legB, `rotate(${(-12 * st - 2 * Math.sin(k * .8)).toFixed(2)} 0 -110)`);
  const rd = ease(ramp(u, 2.0, 2.6)) * (1 - ease(ramp(u, 3.2, 3.8)));
  tf(w.arm, `translate(0 -210) rotate(${(-62 + 6 * Math.sin(k * .9) - 38 * rd).toFixed(2)})`); return step * fw; }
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

/* ---------- our own droplet: the glassy rim round the frame (we look out through it); o.frost: its rim frosts over ---------- */
function mwLens(p) { const g = nG(p), D = mwDefs();
  g.v = el("ellipse", {cx: 810, cy: 480, rx: 1240, ry: 790, fill: D.lens}, g);
  g.f = el("ellipse", {cx: 810, cy: 480, rx: 1240, ry: 790, fill: D.lensF, opacity: 0}, g);
  g.hi = el("path", {d: "M-120 330 Q-20 10 380 -50", fill: "none", stroke: "#fff", "stroke-width": 30, "stroke-linecap": "round", opacity: .26}, g);
  g.hi2 = el("path", {d: "M1560 960 Q1720 820 1760 600", fill: "none", stroke: "#fff", "stroke-width": 12, "stroke-linecap": "round", opacity: .2}, g);
  g.run = (t, o = {}) => { const k = SHORT ? 0 : o.op === undefined ? 1 : o.op; op(g.v, k); op(g.hi, .26 * k); op(g.hi2, .2 * k); op(g.f, k * clamp(o.frost || 0) * (.9 + .1 * Math.sin(t * 1.7)));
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


/* ---------- EP24's own micro-journey tools ---------- */
let MWD = null;
function mwDefs() { if (MWD) return MWD; const R = {cx: .5, cy: .5, r: .5};
  MWD = {glass: xGrad([[0, "#ffffff", 0], [.62, "#e0fbfc", .03], [.86, "#bde9f7", .26], [.96, "#ffffff", .6], [1, "#ffffff", .85]], "radialGradient", R),
    tint: xGrad([[0, "#a9def9", .12], [1, "#4cc9f0", .26]], "radialGradient", R),
    lens: xGrad([[0, "#ffffff", 0], [.76, "#ffffff", 0], [.91, "#cfefff", .14], [1, "#9fd6f2", .45]], "radialGradient", R),
    lensF: xGrad([[0, "#ffffff", 0], [1, "#ffffff", 0]], "radialGradient", R),
    bok: xGrad([[0, "#ffffff", .3], [.55, "#dff6ff", .14], [1, "#dff6ff", 0]], "radialGradient", R),
    ray: xGrad([[0, "#e9fbff", .5], [.6, "#cdf1ff", .14], [1, "#cdf1ff", 0]]),
    warm: xGrad([[0, "#ffd166", .8], [.45, "#ff9f1c", .35], [1, "#ff9f1c", 0]], "radialGradient", R),
    blue: xGrad([[0, "#c8f4ff", .95], [.25, "#56cfff", .7], [.6, "#1e90ff", .3], [1, "#1e6fff", 0]], "radialGradient", R),
    blue2: xGrad([[0, "#7fe0ff", .75], [.5, "#2aa5ff", .3], [1, "#2aa5ff", 0]], "radialGradient", R),
    blueRay: xGrad([[0, "#5cc8ff", 0], [.5, "#5cc8ff", .22], [1, "#aee9ff", .55]]),
    cher: xGrad([[0, "#ffffff", .95], [.3, "#a8f2ff", .8], [.7, "#2bb8ff", .32], [1, "#1e90ff", 0]], "radialGradient", R),
    sun: xGrad([[0, "#fffbe0", 1], [.3, "#fff3b0", .6], [.65, "#ffe28a", .18], [1, "#ffe28a", 0]], "radialGradient", R),
    steel: xGrad([[0, "#6c757d"], [.3, "#e9ecef"], [.6, "#ced4da"], [1, "#5c636a"]], "linearGradient", {x1: 0, y1: 0, x2: 1, y2: 0}),
    conc: xGrad([[0, "#b9b3a5"], [.5, "#e2ddd0"], [1, "#a9a394"]], "linearGradient", {x1: 0, y1: 0, x2: 1, y2: 0}),
    purple: xGrad([[0, "#5a189a"], [.6, "#3c096c"], [1, "#10002b"]], "radialGradient", {cx: .5, cy: .45, r: .75})};
  return MWD; }
/* a buddy inside their own glassy bubble (we all shrank; the bubbles keep us safe and dry). Local: the bubble's centre at (0, 0),
   radius R. g.run(t, x, y, o): o.k (scale), o.op, o.tilt (deg), o.pose. The buddy inside uses the Explained motion (buddy_motion.js). */
function mwBub(p, who, R = 100) { const g = nG(p), D = mwDefs(); g.who = who; g.R = R;
  g.bub = nG(g); g.inner = xClip(g.bub, ["circle", {r: R - 2}]); el("circle", {r: R, fill: D.tint}, g.inner); g.bud = xBud(g.inner, who, false);
  el("circle", {r: R, fill: D.glass}, g.bub); el("circle", {r: R, fill: "none", stroke: "#ffffff", "stroke-width": Math.max(3, R * .035), opacity: .85}, g.bub);
  el("circle", {r: R + 3, fill: "none", stroke: "#0b4f8a", "stroke-width": 3, opacity: .3}, g.bub);
  el("ellipse", {cx: -R * .4, cy: -R * .52, rx: R * .28, ry: R * .11, fill: "#fff", opacity: .85, transform: `rotate(-38 ${-R * .4} ${-R * .52})`}, g.bub);
  el("circle", {cx: R * .52, cy: R * .5, r: R * .055, fill: "#fff", opacity: .7}, g.bub); g.gl = mwGlint(g.bub, R * .28);
  g.run = (t, x, y, o = {}) => { const sp = mwSpk(who, t), k = (o.k || 1) * (1 + .07 * sp), ph = who.length * 1.7;
    tf(g, `translate(${f1(x)} ${f1(y)}) rotate(${f1(o.tilt || 0)}) scale(${k.toFixed(4)})`); op(g, o.op === undefined ? 1 : o.op);
    const w = .022, sx = 1 + w * Math.sin(t * 3.6 + ph), sy = 1 - w * Math.sin(t * 3.6 + ph); tf(g.bub, `scale(${sx.toFixed(4)} ${sy.toFixed(4)})`);
    xShow(g.bud, 0, R * .74, R * 1.32, o.pose || "sit", t, {}); mwGlintRun(g.gl, -R * .42, -R * .55, t, ph, 1); };
  return g; }
function mwBubs(p, R = 100) { return {basil: mwBub(p, "basil", R), momo: mwBub(p, "momo", R), pip: mwBub(p, "pip", R)}; }
/* the three bubbles at their places, bobbing and tilting all the time: P = {who: [x, y]} */
function mwBubRun(B, t, P, o = {}) { Object.entries(B).forEach(([w, b], i) => { const [x, y] = P[w];
  b.run(t, x + 11 * Math.sin(t * .5 + i * 2.1), y + 15 * Math.sin(t * 1.05 + i * 2) + 5 * Math.sin(t * 2.2 + i), {k: o.k || 1, tilt: 4 * Math.sin(t * .8 + i), op: o.op}); }); }
/* the Sun in a sky: a soft glow that breathes, long rays that turn slowly, short rays that turn the other way, a bright disc */
function mwSun(p, r = 60) { const g = nG(p), D = mwDefs(); g.glow = el("circle", {r: r * 3.4, fill: D.sun}, g); g.r1 = nG(g); g.r2 = nG(g);
  for (let i = 0; i < 12; i++) { el("path", {d: `M${r * 1.25} ${-r * .11} L${r * 2.05} 0 L${r * 1.25} ${r * .11} Z`, fill: "#ffd60a", opacity: .9, transform: `rotate(${i * 30})`}, g.r1);
    el("path", {d: `M${r * 1.2} ${-r * .07} L${r * 1.6} 0 L${r * 1.2} ${r * .07} Z`, fill: "#ffb703", opacity: .85, transform: `rotate(${i * 30 + 15})`}, g.r2); }
  el("circle", {r, fill: xGrad([[0, "#fffbe0"], [.6, "#ffe066"], [1, "#ffb52e"]], "radialGradient", {cx: .42, cy: .4, r: .7}), stroke: "#e09f1f", "stroke-width": 4}, g);
  g.run = (t, x, y, k = 1) => { tf(g, `translate(${f1(x)} ${f1(y)}) scale(${k})`); tf(g.r1, `rotate(${f1(t * 9)}) scale(${(1 + .07 * Math.sin(t * 2.1)).toFixed(3)})`); tf(g.r2, `rotate(${f1(-t * 13)}) scale(${(1 + .09 * Math.sin(t * 2.9 + 1)).toFixed(3)})`);
    tf(g.glow, `scale(${(1 + .08 * Math.sin(t * 1.3)).toFixed(3)})`); }; return g; }
/* clouds that drift across a sky and wrap round: g.run(t) */
function mwClouds(p, n = 4, sd = 7, o = {}) { const g = nG(p), R = mwR(sd); g.c = [];
  for (let i = 0; i < n; i++) { const e = nG(g), s = .7 + R() * .8; [[0, 0, 70], [70, 14, 52], [-66, 16, 48], [26, -30, 50], [-30, -22, 42]].forEach(([x, y, r]) => el("ellipse", {cx: x, cy: y, rx: r * 1.25, ry: r * .78, fill: "#ffffff", opacity: .92}, e));
    g.c.push({e, s, x: R(), y: (o.y0 || -20) + R() * (o.h || 220), v: 10 + R() * 14}); }
  g.run = t => g.c.forEach(q => { const x = ((q.x * 2600 + t * q.v) % 2600) - 500; tf(q.e, `translate(${f1(x)} ${f1(q.y + 5 * Math.sin(t * .4 + q.x * 9))}) scale(${q.s})`); }); return g; }
/* dots that run along a bent pipe (a list of points): steam, water, electricity. g.go(t, speed (px/s), k (how many show), jig) */
function mwFlow(p, pts, n, o = {}) { const g = mwDots(p, n, {sd: o.sd || 5, r: o.r || 7, col: o.col || "#ffffff", ops: o.ops || [.95, .8, .6]}); const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const T = L[L.length - 1]; g.T = T;
  g.at = d => { let i = 1; while (i < pts.length - 1 && L[i] < d) i++; const k = (d - L[i - 1]) / Math.max(1, L[i] - L[i - 1]); return [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)]; };
  g.go = (t, sp = 120, k = 1, jig = 5) => g.run(t, q => { if (q.d > k) return null; const d = ((q.a * T + t * sp * (.85 + .3 * q.c)) % T + T) % T, [x, y] = g.at(d), e = Math.min(1, d / 30, (T - d) / 30);
    return [x + jig * Math.sin(t * 5 + q.b * 40), y + jig * Math.cos(t * 4.3 + q.d * 40), e]; }); return g; }
/* a hand-held radiation meter: a yellow box with a dial; g.set(t, v): v 0..1 where the needle sits (it trembles), and little click
   marks fly off its speaker faster the higher v is */
function mwMeter(p, name) { const g = nG(p); el("rect", xA({x: -120, y: -90, width: 240, height: 190, rx: 26, fill: "#ffd166", "stroke-width": 6, filter: "url(#sh)"}), g);
  el("path", xA({d: "M-92 28 A92 92 0 0 1 92 28 Z", fill: "#ffffff", "stroke-width": 5}), g);
  el("path", {d: "M-80 26 A80 80 0 0 1 -30 -48", fill: "none", stroke: "#2dc653", "stroke-width": 12}, g); el("path", {d: "M-30 -48 A80 80 0 0 1 40 -43", fill: "none", stroke: "#ffb703", "stroke-width": 12}, g); el("path", {d: "M40 -43 A80 80 0 0 1 80 26", fill: "none", stroke: "#e63946", "stroke-width": 12}, g);
  g.nd = el("path", {d: "M0 22 L0 -66", stroke: INK, "stroke-width": 7, "stroke-linecap": "round"}, g); el("circle", {cx: 0, cy: 24, r: 11, fill: INK}, g);
  for (let i = 0; i < 3; i++) el("circle", {cx: -30 + i * 30, cy: 66, r: 7, fill: "#6c757d"}, g);
  if (name) { g.nm = chip(g, name, "#1b1b3a", {fs: 28}); tf(g.nm, "translate(0 -92)"); op(g.nm, 1); }
  g.ck = []; for (let i = 0; i < 6; i++) g.ck.push(el("path", {d: "M0 0 l18 -7 M0 0 l20 4 M0 0 l12 15", fill: "none", stroke: "#e85d04", "stroke-width": 5, "stroke-linecap": "round"}, g));
  g.set = (t, v) => { const a = -78 + 156 * clamp(v) + (3 + 9 * v) * Math.sin(t * (9 + 30 * v)) * (.6 + .4 * Math.sin(t * 3.1)); tf(g.nd, `rotate(${f1(a)} 0 24)`);
    const rate = .5 + 9 * v; g.ck.forEach((e, i) => { const u = ((t * rate + i * .37) % 1 + 1) % 1, on_ = i < 1 + Math.round(5 * v) && Math.sin(Math.floor(t * rate + i * .37) * 12.9898 + i) > (v > .5 ? -1 : .2);
      tf(e, `translate(${f1(126 + 34 * u)} ${f1(-40 + i * 26)}) scale(${(.6 + .8 * u).toFixed(2)})`); op(e, on_ ? 1 - u : 0); }); };
  return g; }
/* a fuel assembly in the pool: a square bundle of thin rods in a frame with a lifting handle; top at (0, 0), h tall */
function mwAsm(p, h = 330, w = 96) { const g = nG(p); el("rect", {x: -w / 2, y: 0, width: w, height: h, rx: 6, fill: "#1b2a3a", opacity: .55}, g);
  for (let i = 0; i < 6; i++) el("rect", {x: -w / 2 + 6 + i * (w - 12) / 6, y: 8, width: (w - 12) / 6 - 4, height: h - 14, rx: 4, fill: mwDefs().steel, stroke: "#2b3440", "stroke-width": 1.5}, g);
  { const n = Math.max(3, Math.round(h / 95)); for (let i = 0; i <= n; i++) el("rect", {x: -w / 2 - 3, y: i / n * (h - 16), width: w + 6, height: 16, rx: 4, fill: "#8d99ae", stroke: "#2b3440", "stroke-width": 2.5}, g); }   // spacer grids all the way down
  el("path", {d: `M${-w * .22} 0 V-26 H${w * .22} V0`, fill: "none", stroke: "#8d99ae", "stroke-width": 9, "stroke-linejoin": "round"}, g); return g; }
/* wavy heat lines rising from a row of places: g.run(t, k, X (list of x), y0, h) */
function mwHeat(p, n = 7, col = "#ffb36b") { const g = nG(p); g.L = []; for (let i = 0; i < n; i++) g.L.push(el("path", {fill: "none", stroke: col, "stroke-width": 7, "stroke-linecap": "round"}, g));
  g.run = (t, k, X, y0, h = 150) => g.L.forEach((e, i) => { const u = ((t * .45 + i * .37) % 1 + 1) % 1, x = X[i % X.length], yb = y0 - u * h; let d = "";
    for (let j = 0; j <= 8; j++) d += (j ? "L" : "M") + f1(x + 12 * Math.sin(j * 1.1 + t * 4 + i)) + " " + f1(yb - j * 11); set(e, "d", d); op(e, k * .75 * Math.sin(u * Math.PI)); }); return g; }
const mwLab = (p, s, col, fs = 38) => g19Label(p, s, col, SHORT ? Math.round(fs * 1.35) : fs);   // bigger words in a Short

/* the dive in (pov.js povDive, v1's picture): v2 has no "You" tag (we ride beside the fuel in our bubbles), and its Sun turns */
(function () { const s = S.povDive; if (!s) return; const R0 = s.run; s.sun2 = mwSun(s.camA, 62); s.stT = [...s.st.querySelectorAll("text")];
  s.run = t => { R0(t); op(s.tag, 0); if (s.youC.you) op(s.youC.you, 0); s.sun2.run(t, 1500, 150);
    const k = clamp((t - SC.povDive.t0) / (SC.povDive.t1 - SC.povDive.t0)); s.stT.forEach(e => op(e, 1 - ramp(k, .05, .14))); }; })();   // v3: the station's names go before the dive flings them past the frame edge

/* ======================================================================================================================
   mwRod (j1a-j1d): we have shrunk, and float in our bubbles under the water of the reactor, right beside the fuel: tall metal rods; the
   nearest one is cut open so the stacked pellets show. Basil looks for his green goo and finds small, solid, dark grey pellets, no bigger
   than a pencil eraser (an inset: one pellet beside a pencil). Momo: stacked in long metal rods (the camera pulls back and tilts along
   the rods). Heart names it: uranium; the camera moves in on one pellet. No goo is ever drawn. */
S.mwRod = (() => { const s = scene("mwRod", "#0d4468", "#04202f"), st = xWhole(s), D = mwDefs();
  s.far = nG(st); xBg(s.far, xGrad([[0, "#2180aa"], [.5, "#0d4468"], [1, "#04202f"]])); s.fr = nG(s.far);
  for (let i = 0; i < 17; i++) el("rect", {x: -260 + i * 132, y: -700, width: 34, height: 2400, rx: 17, fill: D.steel, opacity: .3}, s.fr);
  for (let k = 0; k < 4; k++) el("rect", {x: -700, y: -420 + k * 420, width: 3300, height: 26, fill: "#8d99ae", opacity: .22}, s.fr);
  s.rays = mwRays(s.far, 7, 4); s.ca = mwCaust(s.far, 5);
  s.mid = nG(st); s.rg = nG(s.mid);
  s.rods = [-90, 360, 810, 1260, 1710].map((x, i) => { const r = nRod(s.rg, 2600, 170, i === 2 ? {cut: [-330, 330]} : {}); tf(r, `translate(${x} 480)`); return r; });
  [-560, 60, 880].forEach(y => { el("rect", xA({x: -500, y: y + 480 - 22, width: 2700, height: 44, rx: 10, fill: "#8d99ae", "stroke-width": 5}), s.rg); for (let x = -400; x < 2200; x += 90) el("circle", {cx: x, cy: y + 480, r: 7, fill: "#495057"}, s.rg); });
  s.rg.appendChild(s.rods[2]);
  s.hi = el("rect", {x: 810 - 74, y: 480 - 60, width: 148, height: 118, rx: 22, fill: "none", stroke: "#ffe14d", "stroke-width": 8}, s.rg);
  s.sh = mwHeat(s.mid, 6, "#bfe9ff");
  s.bl = nG(st); s.B = mwBubs(s.bl, 100); s.near = nG(st); s.bk = mwNear(s.near, 10, 5); s.lens = mwLens(nG(st));
  s.ui = nG(st); s.card = povCard17(s.ui, "📍 INSIDE A NUCLEAR POWER STATION"); s.tag = mwLab(s.ui, "🔍 we are tiny: everything looks huge", "#6c757d", 30);
  s.goo = eMark(s.ui, "green goo", false); s.lSol = pLab(s.ui, -190, -120, "solid · dark grey", "#343a40", 40);   /* 18 Dec: up-left, clear of the REAL SIZE card */
  s.ins = mwCard(s.ui, 520, 330, {head: "REAL SIZE", hcol: "#e85d04", hfs: 30, fill: "#fff8ec"}); { const c = s.ins.c; s.pc = nPencil(c, 64, 330); s.pp = nPellet(c, 62);
    s.iL = nG(c); xT(s.iL, 95, 66, "about the size of", 31, INK, {class: ""}); xT(s.iL, 95, 106, "a pencil eraser", 31, INK, {class: ""}); /* 18 Dec (checker): two lines, inside the card */ s.br = el("path", {d: "M-40 -122 h70 M-40 -52 h70", stroke: "#e85d04", "stroke-width": 5, "stroke-dasharray": "9 7"}, c); }
  s.lRod = mwLab(s.ui, "long metal rods · about 4 m (12 ft) tall", "#0077b6", 36); s.lHun = mwLab(s.ui, "hundreds of pellets in each rod", "#495057", 34); s.lU = chip(s.ui, "made of URANIUM", "#3a86ff", {fs: 46});
  s.run = t => { const t0 = SC.mwRod.t0, t1 = SC.mwRod.t1, tGoo = mA("j1a", "goo", .9), tNo = mA("j1b", "no", .03), tSol = mA("j1b", "solid", .2), tPen = mA("j1b", "pencil", .7), tSt = mA("j1c", "stacked", .15), tHun = mA("j1c", "hundreds", .6),
      tU = mA("j1d", "uranium", .35), tAt = mA("j1d", "atoms", .85);
    const back = ease(ramp(t, tSt - .4, tSt + 1.2)) * (1 - ease(ramp(t, tU - .6, tU + .5))), zin = ease(ramp(t, tAt - .5, t1 + .5));
    const C = mwCam(t, {amp: .7, z: 1.12 - .42 * back + 3.2 * zin * zin, y: -150 * back * Math.sin((t - tSt) * .5), cx: 810, cy: 480});
    mwLay(s.far, C, .35); mwLay(s.mid, C, .85); mwLay(s.bl, C, 1 - .9 * zin); mwLay(s.near, C, 1.7);
    tf(s.fr, `translate(${f1(20 * Math.sin(t * .2))} ${f1(-40 * back)})`); s.rays.run(t, .8, -200, 8); s.ca.run(t, .7, 60, 700);
    op(s.hi, (.55 + .45 * Math.sin(t * 4)) * ramp(t, tSol - .2, tSol + .2) * (1 - back)); s.sh.run(t, .5, [640, 980, 300, 1320, 700, 1100], 200 + 60 * Math.sin(t * .3), 260);
    mwBubRun(s.B, t, {basil: [230, 560], momo: [1300, 700], pip: [330, 820]}, {op: 1 - zin});
    s.bk.run(t, 270, .07, .85); s.lens.run(t, {op: 1 - zin});
    op(s.ui, 1 - ramp(t, tAt, tAt + .5));
    tf(s.card, `translate(780 75) scale(${Math.max(0, pop(t, t0 + .3)).toFixed(3)})`); op(s.card, on(t, t0 + .3, tGoo - .6, .3)); mwPopB(s.tag, 780, 160, t, t0 + 1.2, tGoo - .3);
    { const k = Math.max(0, pop(t, tGoo - .25)); tf(s.goo, `translate(${f1(520 + 4 * Math.sin(t))} ${f1(80 + 6 * Math.sin(t * 1.4))}) scale(${(.8 * k).toFixed(3)})`); op(s.goo, on(t, tGoo - .25, tSt - .2, .25)); }
    tf(s.lSol, `translate(${f1(880)} ${f1(455 + 3 * Math.sin(t * 2))})`); op(s.lSol, on(t, tSol, tSt - .3, .25));
    s.ins.run(t, 1180, 250, tPen - .3, Math.min(tU - .4, Math.max(tSt - .1, tPen + 3.6)));   /* 18 Dec (checker): held 3.5 s or more */ tf(s.pc, `translate(-150 ${f1(128 + 3 * Math.sin(t * 2))})`); tf(s.pp, `translate(-15 ${f1(-86 + 3 * Math.sin(t * 2 + 1))})`); op(s.br, .6 + .4 * Math.sin(t * 5));
    /* 18 Dec (checker, round 2): the rod labels sit low on the right, clear of the top-left pill, the REAL SIZE card and the bubbles */
    mwPopB(s.lRod, 1030, 780, t, tSt + .3, tU - .3); mwPopB(s.lHun, 1030, 862, t, tHun, tU - .3); mwPopB(s.lU, 810, 250, t, tU, tAt + .6); };
  return s; })();

/* ======================================================================================================================
   mwAtom (j2 silent, j2a-j2e): deep inside one pellet: a model of its uranium atoms (the kit's clusters of red and blue balls; tagged:
   far too small to see). One tiny grey neutron drifts in and hits an atom: it wobbles and, in slow motion, splits in two; a warm glow
   spreads (Pip: warmer); two neutrons fly on (Momo) and split two more atoms, and those four more: Heart names it, fission. Basil: like
   dominoes (an inset of dominoes falling): a chain. Rule 3: soft glows only, no flash, no bang. */
S.mwAtom = (() => { const s = scene("mwAtom", "#3c096c", "#10002b"), st = xWhole(s), D = mwDefs();
  s.far = nG(st); xBg(s.far, D.purple); s.fd = mwDots(s.far, 150, {sd: 9, r: 7, col: "#c8b6ff", ops: [.5, .34, .2]});
  s.fw = []; { const R = mwR(12); for (let i = 0; i < 9; i++) s.fw.push({e: el("circle", {r: 90 + R() * 60, fill: D.warm}, s.far), x: R() * 1900 - 150, y: R() * 1000, p: R() * 5, per: 3.4 + R() * 3}); }
  s.heat = el("rect", {x: -1300, y: -1000, width: 4400, height: 3000, fill: xGrad([[0, "#ff9f1c", .5], [1, "#ff9f1c", .0]], "radialGradient", {cx: .5, cy: .5, r: .6}), opacity: 0}, s.far);
  s.mid = nG(st);
  const P = [[440, 450, -1], [770, 250, 0], [770, 660, 0], [1100, 120, 1], [1100, 370, 1], [1100, 560, 2], [1100, 810, 2]];
  s.N = P.map(([x, y, par], i) => { const g = nG(s.mid), q = {g, x, y, par, i}; q.glow = el("circle", {r: 210, fill: D.warm, opacity: 0}, g); q.ring = el("circle", {r: 10, fill: "none", stroke: "#ffe9b8", "stroke-width": 8, opacity: 0}, g);
    q.f1 = nNucleus(g, 46, 30 + i); q.f2 = nNucleus(g, 38, 50 + i); q.big = nNucleus(g, 64, 5 + i); return q; });
  s.ng = nG(s.mid); s.n0 = nNeutron(s.ng, 17); s.nn = P.slice(1).map(() => nNeutron(s.ng, 15)); s.nx = [0, 1, 2, 3, 4, 5, 6].map(() => nNeutron(s.ng, 13));
  s.tr = el("path", {fill: "none", stroke: "#dee2e6", "stroke-width": 6, "stroke-linecap": "round", "stroke-dasharray": "4 14", opacity: .7}, s.ng);
  s.bl = nG(st); s.B = mwBubs(s.bl, 95); s.near = nG(st); s.bk = mwNear(s.near, 8, 11, {ring: false}); s.lens = mwLens(nG(st));
  s.ui = nG(st); s.ui2 = nG(st); s.tag = mwLab(s.ui2, "🔍 a model: atoms are far too small to see", "#6c757d", 30); s.lU = pLab(s.ui, 75, -100, "uranium atom", "#3a0ca3", 36); s.lN = pLab(s.ui, 110, -60, "neutron", "#495057", 36);
  s.lSp = mwLab(s.ui2, "it splits in two!", "#e85d04", 40); s.lHt = mwLab(s.ui, "🌡 heat", "#e85d04", 42); s.lMore = pLab(s.ui, 150, 80, "more neutrons", "#495057", 34); s.lNext = mwLab(s.ui, "one split starts the next…", "#d00000", 38);
  s.ins = mwCard(s.ui, 600, 250, {head: "LIKE DOMINOES", hcol: "#e85d04", hfs: 30, fill: "#fff8ec"}); s.dm = []; for (let i = 0; i < 7; i++) { const d = nDomino(s.ins.c, 120); tf(d, `translate(${-225 + i * 72} 84)`); s.dm.push(d); }
  s.run = t => { const t0 = SC.mwAtom.t0, t1 = SC.mwAtom.t1, tW = mA("j2a", "watch", .5), tHit = mA("j2a", "hits", .96), tSp = mA("j2b", "splits", .4), tWm = mA("j2b", "warmer", .85), tC = mA("j2c", "splitting", .6),
      tD = mA("j2d", "another", .6), tDom = mA("j2e", "dominoes", .05), tCh = mA("j2e", "chain", .9);
    const TS = [tSp, tC, tC + .15, tD, tD + .25, tD + .12, tD + .4];
    const zi = 1 - ease(ramp(t, tSp + .6, tSp + 2.2)), C = mwCam(t, {amp: .8, z: 1 + .55 * zi + 1.6 * (1 - ease(ramp(t, t0 - .3, t0 + 1.6))), cx: lerp(810, 470, zi), cy: lerp(480, 450, zi)});
    mwLay(s.far, C, .35); mwLay(s.mid, C, 1); mwLay(s.near, C, 1.7); tf(s.ui, s.mid.getAttribute("transform"));
    s.fd.run(t, q => [-200 + q.a * 2050 + 30 * Math.sin(t * (.3 + q.c) + q.b * 9), -100 + q.b * 1200 + 24 * Math.cos(t * (.25 + q.d) + q.a * 9), 1 + .3 * Math.sin(t * 2 + q.c * 9)]);
    const hot = ramp(t, tSp, tWm + .5); op(s.heat, .5 * hot + .08 * hot * Math.sin(t * 2.2));
    s.fw.forEach(q => { const u = ((t + q.p) % q.per) / q.per, a = t > tD + .6 ? Math.sin(u * Math.PI) ** 6 : 0; tf(q.e, `translate(${f1(q.x)} ${f1(q.y)}) scale(${(.5 + .7 * u).toFixed(3)})`); op(q.e, .55 * a); });
    s.N.forEach((q, i) => { const ts = TS[i], k = ease(ramp(t, ts, ts + 1.7)), d = t - ts, jx = 5 * Math.sin(t * 2.3 + i * 2), jy = 5 * Math.cos(t * 1.9 + i * 1.3);
      const wob = ramp(t, ts - (i ? .5 : Math.max(.5, tSp - tHit)), ts) * (1 - ramp(t, ts, ts + .15)), st_ = 1 + .16 * wob * Math.sin(t * 16), ang = [20, -35, 40, -15, 30, -30, 15][i];
      tf(q.g, `translate(${f1(q.x + jx)} ${f1(q.y + jy)})`); tf(q.big, `rotate(${ang}) scale(${(st_ * (1 + .25 * ramp(t, ts - .25, ts))).toFixed(3)} ${(1 / st_).toFixed(3)}) rotate(${f1(t * 14 + i * 40)})`); op(q.big, t < ts ? 1 : 0);
      const dr = 96 * k + 9 * Math.max(0, d) ** .7, a = ang * Math.PI / 180; tf(q.f1, `translate(${f1(-Math.cos(a) * dr)} ${f1(-Math.sin(a) * dr)}) rotate(${f1(t * 22)})`); tf(q.f2, `translate(${f1(Math.cos(a) * dr * 1.2)} ${f1(Math.sin(a) * dr * 1.2)}) rotate(${f1(-t * 26)})`);
      op(q.f1, t >= ts ? 1 : 0); op(q.f2, t >= ts ? 1 : 0);
      op(q.glow, t >= ts ? .85 * Math.exp(-d * .7) + .2 + .08 * Math.sin(t * 3 + i) : .9 * wob * .3); tf(q.glow, `scale(${(.6 + .5 * ramp(t, ts, ts + 1.2)).toFixed(3)})`);
      set(q.ring, "r", f1(20 + 300 * ramp(t, ts, ts + 1.5))); op(q.ring, d > 0 ? .7 * (1 - ramp(t, ts, ts + 1.5)) : 0); });
    // the first neutron drifts in from the left; each split sends one neutron to each child atom, and one that flies off
    { const a = tW - .8, k = clamp((t - a) / (tHit - a)), x = lerp(-260, 440 - 62, k * k * (3 - 2 * k) * .35 + k * .65), y = 450 + 26 * Math.sin(k * 5) * (1 - k); tf(s.n0, `translate(${f1(x)} ${f1(y)})`); op(s.n0, t > a && t < tHit ? 1 : 0);
      set(s.tr, "d", `M${f1(x - 30)} ${f1(y)} L${f1(Math.max(-300, x - 170))} ${f1(y + 4)}`); op(s.tr, t > a && t < tHit ? .7 : 0); s.nx0 = [x, y]; }
    s.nn.forEach((n, j) => { const c = s.N[j + 1], pa = s.N[c.par], a = TS[c.par], b = TS[j + 1], k = clamp((t - a) / (b - a)), e = k * (.55 + .45 * k); tf(n, `translate(${f1(lerp(pa.x, c.x - 40, e))} ${f1(lerp(pa.y, c.y, e) + 18 * Math.sin(k * Math.PI))})`); op(n, t > a + .05 && t < b ? 1 : 0); });
    s.nx.forEach((n, i) => { const d = t - TS[i], a = (i * 97 + 200) * Math.PI / 180; tf(n, `translate(${f1(s.N[i].x + Math.cos(a) * 150 * d)} ${f1(s.N[i].y + Math.sin(a) * 150 * d)})`); op(n, d > .05 ? 1 - ramp(d, 2.5, 4) : 0); });
    mwBubRun(s.B, t, {pip: [150, 170], basil: [130, 760], momo: [420, 830]});
    s.bk.run(t, 200, .03, .5); s.lens.run(t);
    mwPopB(s.tag, 810, 74, t, t0 + 1.4, tSp + 2.5); tf(s.lU, "translate(475 395)"); op(s.lU, on(t, t0 + 1.6, tW, .25));   /* 18 Dec (round 2): up-right of the atom, off Pip's bubble */
    tf(s.lN, `translate(${f1(s.nx0[0] + 12)} ${f1(s.nx0[1] - 16)})`); op(s.lN, on(t, tW - .2, tHit - .15, .2) * ramp(s.nx0[0], 130, 190));   // only once the neutron is well inside the frame
    mwPopB(s.lSp, 505, 172, t, tSp + .2, tC - .6); mwPopB(s.lHt, 440, 690, t, tWm - .1, tD - .2);
    { const c = s.N[1], pa = s.N[0], k = clamp((t - tSp) / (tC - tSp)), e = k * (.55 + .45 * k); tf(s.lMore, `translate(${f1(lerp(pa.x, c.x - 40, e) + 14)} ${f1(lerp(pa.y, c.y, e) + 14)})`); op(s.lMore, on(t, mA("j2c", "more", .25), tC - .1, .2)); }
    mwPopB(s.lNext, 620, 460, t, tD - .3, tDom - .2);
    s.ins.run(t, 420, 420, tDom, t1 + .2); { const u = ((t - tDom) % 2.6 + 2.6) % 2.6; s.dm.forEach((d, i) => d.fall(ramp(u, .3 + i * .22, .55 + i * .22) * (1 - ramp(u, 2.3, 2.55)))); } };
  return s; })();

/* ======================================================================================================================
   mwPlant (j3 silent, j3a-j3d): outside again, the power station cut open (a generic boiling-water station, not a real plant). In the
   reactor the hot fuel boils the water; the steam runs along the pipe and pushes the turbine round; the turbine's shaft spins the
   generator; electricity runs along the wires to homes, whose windows light up; the steam is cooled back to water and pumped round
   again. Everything runs all the time; each part gets its ring and label when a buddy says it. The Sun turns, clouds drift, waves roll. */
S.mwPlant = (() => { const s = scene("mwPlant", "#8ecae6", "#e0fbfc"), st = xWhole(s), D = mwDefs();
  s.far = nG(st); xBg(s.far, xGrad([[0, "#7cc4ea"], [.7, "#d6f1fb"], [1, "#eefaff"]])); s.sun = mwSun(s.far, 58); s.cl = mwClouds(s.far, 5, 7, {y0: -40, h: 190});
  s.sea = nG(s.far); el("rect", {x: -700, y: 690, width: 3300, height: 140, fill: "#219ebc"}, s.sea); s.wv = [0, 1, 2].map(i => el("path", {fill: "none", stroke: "#ffffff", "stroke-width": 5, "stroke-linecap": "round", opacity: .5}, s.sea));
  s.cam = nG(st); const c = s.cam; el("rect", {x: -900, y: 800, width: 3700, height: 700, fill: "#8fcf9f"}, c); el("rect", {x: -900, y: 800, width: 3700, height: 16, fill: "#5fa873"}, c);
  // the reactor building (a dome), cut open
  el("path", xA({d: "M70 800 V420 A220 220 0 0 1 510 420 V800 Z", fill: "#f4f1ea", "stroke-width": 8}), c); el("path", {d: "M100 800 V424 A190 190 0 0 1 480 424 V800 Z", fill: "#dfe7ee"}, c);
  s.vg = nG(c); el("rect", xA({x: 190, y: 400, width: 200, height: 360, rx: 70, fill: "#5c677d", "stroke-width": 8}), s.vg); s.vin = xClip(s.vg, ["rect", {x: 204, y: 414, width: 172, height: 332, rx: 58}]);
  el("rect", {x: 204, y: 414, width: 172, height: 332, fill: "#bfe9ff"}, s.vin); s.wat = el("path", {fill: "#48b9e6"}, s.vin); s.core = el("circle", {cx: 290, cy: 650, r: 150, fill: D.warm}, s.vin);
  s.fuel = []; for (let i = 0; i < 6; i++) s.fuel.push(el("rect", {x: 222 + i * 24, y: 580, width: 15, height: 140, rx: 6, fill: "#6c757d", stroke: INK, "stroke-width": 2.5}, s.vin));
  s.ctl = [0, 1, 2].map(i => el("rect", {x: 240 + i * 48, y: 380, width: 10, height: 190, rx: 4, fill: "#343a40"}, s.vin)); s.bub = mwDots(s.vin, 26, {sd: 4, r: 6, col: "#ffffff", ops: [.9, .7, .5]});
  s.st1 = mwDots(s.vin, 16, {sd: 14, r: 8, col: "#ffffff", ops: [.85, .65, .45]});
  // pipes: steam (pale) from the top of the reactor to the turbine; water (blue) back from the condenser
  const SP = [[290, 404], [290, 340], [800, 340], [800, 492]], WP = [[800, 716], [800, 772], [450, 772], [450, 700], [390, 700]];
  const pipe = (pts, col) => { const d = pts.map((q, i) => (i ? "L" : "M") + q[0] + " " + q[1]).join(" "); el("path", {d, fill: "none", stroke: INK, "stroke-width": 40, "stroke-linejoin": "round"}, c); el("path", {d, fill: "none", stroke: col, "stroke-width": 28, "stroke-linejoin": "round"}, c); };
  // the turbine hall, cut open
  el("rect", xA({x: 620, y: 440, width: 700, height: 360, fill: "#f4f1ea", "stroke-width": 8}), c); el("rect", {x: 644, y: 464, width: 652, height: 336, fill: "#e3ebf2"}, c); el("path", xA({d: "M600 440 L640 396 H1300 L1340 440 Z", fill: "#adb5bd", "stroke-width": 8}), c);
  pipe(SP, "#e9f6fb"); pipe(WP, "#8fd3f4"); s.stm = mwFlow(c, SP, 30, {r: 8, col: "#ffffff"}); s.wtr = mwFlow(c, WP, 20, {r: 7, col: "#2a9fd6", sd: 8});
  s.cbx = el("rect", xA({x: 720, y: 690, width: 170, height: 60, rx: 14, fill: "#a8dadc", "stroke-width": 6}), c); s.cdn = xT(c, 805, 741, "cooling", 26, INK, {class: ""});
  el("rect", xA({x: 880, y: 588, width: 130, height: 24, fill: "#6c757d", "stroke-width": 5}), c); s.tb = nTurbine(c, 100); tf(s.tb, "translate(800 600)"); s.gen = nGenerator(c); tf(s.gen, "translate(1110 600)"); c.appendChild(s.cdn); /* "cooling" in front of the turbine */
  s.gsp = el("circle", {cx: 1110, cy: 600, r: 30, fill: "none", stroke: "#ffe14d", "stroke-width": 9, "stroke-dasharray": "30 22"}, c);
  s.puf = mwDots(c, 14, {sd: 21, r: 10, col: "#ffffff", ops: [.7, .5, .35]});
  // pylons and wires to the homes
  const EP = [[1110, 510], [1110, 400], [1390, 300], [1660, 400], [1660, 560]]; el("path", {d: "M1110 510 V400 L1390 300 L1660 400 V560", fill: "none", stroke: INK, "stroke-width": 6}, c);
  [[1390, 300]].forEach(([x, y]) => { el("path", {d: `M${x - 40} 800 L${x} ${y} L${x + 40} 800 M${x - 30} 650 H${x + 30} M${x - 20} 500 H${x + 20} M${x - 46} ${y + 30} H${x + 46}`, fill: "none", stroke: "#495057", "stroke-width": 8, "stroke-linejoin": "round"}, c); });
  s.el = mwFlow(c, EP, 12, {r: 8, col: "#ffe14d", sd: 15, ops: [1, .9, .8]}); s.hm = nHomes(c); tf(s.hm, "translate(1640 800) scale(1.05)");
  s.rg = [0, 1, 2, 3].map(() => el("circle", {r: 120, fill: "none", stroke: "#ffe14d", "stroke-width": 10, "stroke-dasharray": "34 20", opacity: 0}, c));
  c.insertBefore(s.rg[1], s.cbx);   /* 18 Dec 2026 (round 2 re-check): the turbine's ring passes behind the "cooling" box, not across its word */
  s.lHeat = mwLab(c, "🔥 heat", "#e85d04", 38); s.lCt = pLab(c, -150, -70, "control rods keep it steady", "#343a40", 26); s.lBoil = mwLab(c, "water boils into steam", "#0077b6", 36); s.lTb = mwLab(c, "turbine", INK, 38); s.lGen = mwLab(c, "generator", INK, 38);
  s.lEl = mwLab(c, "⚡ electricity", "#b08900", 38); s.lHm = mwLab(c, "homes", INK, 34);
  s.bl = nG(st); s.B = mwBubs(s.bl, 88); s.lens = mwLens(nG(st)); s.ui = nG(st); s.card = povCard17(s.ui, "📍 A NUCLEAR POWER STATION, CUT OPEN (A MODEL)");
  s.run = t => { const t0 = SC.mwPlant.t0, t1 = SC.mwPlant.t1, tH = mA("j3a", "heat", .45), tWa = mA("j3b", "water", .1), tBo = mA("j3b", "boils", .7), tTu = mA("j3c", "turbine", .4), tGe = mA("j3d", "generator", .3), tEl = mA("j3d", "electricity", .55), tHo = mA("j3d", "homes", .7), tEnd = mA("j3d", "heat", .9);
    s.sun.run(t, 1240, 70); s.cl.run(t); s.wv.forEach((e, i) => { let d = ""; for (let x = -200; x <= 1900; x += 50) d += (x === -200 ? "M" : "L") + x + " " + f1(712 + i * 34 + 5 * Math.sin(x * .02 + t * (1.2 + i * .3) + i)); set(e, "d", d); });
    // the camera follows the heat: the reactor, the pipe and the turbine, the generator and the homes, then all of it
    const K = [[t0 - .5, 760, 500, .8], [t0 + 1.4, 330, 560, 1.3], [tBo - .2, 330, 560, 1.3], [tTu - .5, 680, 540, 1.22], [tGe - .5, 680, 540, 1.22], [tGe + .7, 1130, 520, 1.12], [tHo + .2, 1330, 520, 1.05], [tEnd - .3, 1330, 520, 1.05], [tEnd + 1.2, 800, 500, .82]];
    let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i], b = K[Math.min(i + 1, K.length - 1)], k = b === a ? 0 : ease(clamp((t - a[0]) / (b[0] - a[0]))), cx = lerp(a[1], b[1], k), cy = lerp(a[2], b[2], k), z = lerp(a[3], b[3], k);
    const dx = 8 * mwN(t * .4, 1), dy = 6 * mwN(t * .35, 2); tf(s.cam, `translate(${f1(810 + dx)} ${f1(480 + dy)}) scale(${z.toFixed(4)}) translate(${f1(-cx)} ${f1(-cy)})`);
    tf(s.far, `translate(${f1(-(cx - 800) * .25 + dx * .3)} ${f1(-(cy - 500) * .25)}) translate(810 480) scale(${(1 + (z - 1) * .3).toFixed(4)}) translate(-810 -480)`);
    // the reactor: the water's top rolls, bubbles rise from the hot fuel, steam gathers above the water
    { let d = "M204 760 V" + f1(520); for (let x = 204; x <= 376; x += 14) d += ` L${x} ${f1(520 + 5 * Math.sin(x * .09 + t * 3) + 3 * Math.sin(x * .2 - t * 4.1))}`; set(s.wat, "d", d + " V760 Z"); }
    op(s.core, .65 + .2 * Math.sin(t * 2.4)); tf(s.core, `translate(290 650) scale(${(1 + .06 * Math.sin(t * 2.4)).toFixed(3)}) translate(-290 -650)`); s.fuel.forEach((e, i) => set(e, "fill", mix("#8d6a55", "#ff9f1c", .5 + .4 * Math.sin(t * 3 + i))));
    s.ctl.forEach((e, i) => set(e, "y", f1(372 + 14 * Math.sin(t * .7 + i * .6)))); s.bub.run(t, q => { const u = ((q.a + t * (.5 + .5 * q.c)) % 1 + 1) % 1; return [216 + q.b * 150 + 5 * Math.sin(t * 5 + q.d * 9), 720 - u * 195, .5 + u * .7]; });
    s.st1.run(t, q => { const u = ((q.a + t * (.4 + .4 * q.c)) % 1 + 1) % 1; return [lerp(216 + q.b * 150, 290, u), 510 - u * 95, .7 + .5 * Math.sin(u * Math.PI)]; });
    s.stm.go(t, 170, 1, 6); s.wtr.go(t, 110, 1, 4); s.tb.spin(t * 300); set(s.gsp, "stroke-dashoffset", f1(-t * 190)); s.el.go(t, 330, 1, 3);
    s.puf.run(t, q => { const u = ((q.a + t * .5) % 1 + 1) % 1; return [800 + (q.b - .5) * 150 * u, 640 + u * 60, 1.2 - u]; });
    s.hm.lit(ramp(t, tHo - .3, tHo + 1.2) * (1 + .0 * t)); tf(s.cdn, `translate(0 ${f1(1.5 * Math.sin(t * 3))})`);
    [[290, 610, tH, tWa + .2, 150], [800, 600, tTu, tGe - .3, 140], [1110, 600, tGe, tEl + .2, 150], [1640, 700, tHo, tEnd, 175]].forEach(([x, y, a0, b0, r], i) => { const e = s.rg[i]; set(e, "cx", x); set(e, "cy", y); set(e, "r", f1(r + 6 * Math.sin(t * 5))); set(e, "stroke-dashoffset", f1(-t * 60)); op(e, on(t, a0 - .1, b0, .25)); });
    mwPopB(s.lHeat, 290, 470, t, tH, tBo - .3); tf(s.lCt, `translate(254 ${f1(430 + 2 * Math.sin(t * 2))})`); op(s.lCt, on(t, tH + .9, tBo - .3, .3)); mwPopB(s.lBoil, 260, 280, t, tBo - .2, tGe - .4);   /* 18 Dec (round 2): inside the dome, clear of Pip's bubble */ mwPopB(s.lTb, 800, 440, t, tTu, tHo + 1e3); mwPopB(s.lGen, 1110, 470, t, tGe, 1e9);
    mwPopB(s.lEl, 1390, 240, t, tEl, 1e9); mwPopB(s.lHm, 1640, 520, t, tHo, 1e9);
    const z2 = ease(ramp(t, tEnd - .3, tEnd + 1.2)); mwBubRun(s.B, t, {momo: [150, 800], basil: [1290, 800], pip: [lerp(1290, 370, 0), lerp(240, 240, z2)]}, {});
    s.B.pip.run(t, lerp(1180, 1265, z2) + 10 * Math.sin(t * .5), 150 + 14 * Math.sin(t * 1.05), {tilt: 4 * Math.sin(t * .8)});
    s.lens.run(t, {op: .7}); tf(s.card, `translate(560 75) scale(${Math.max(0, pop(t, t0 + .3)).toFixed(3)})`); op(s.card, on(t, t0 + .3, tH + 1.5, .3)); /* 18 Dec (checker): card left of Pip, clear of his face */ };
  return s; })();


/* ======================================================================================================================
   mwUsed (j4 silent, j4a-j4f). A: five years pass (the calendar flips), the rod is lifted out by a crane hook, and our pellet is drawn as
   one hundred squares: Pip counts the four that turned into leftover bits (one more turned into plutonium); Momo: so nearly all the fuel
   is still here, and the meter says more than 90 % of its energy is left (US Department of Energy). B (Heart: then why can't the reactor
   keep using it?): the model again: a neutron drifts into a grey leftover bit and is swallowed: no split (Basil); another, and another
   (Pip: they get in the way, like ash in a campfire: an inset, a small fire choked with ash). Shares by mass: CRS R48364 (2025).
   C (j4g, j4h; 18 Dec 2026, the checker: the main reason is that the easy-to-split U-235 runs low): two pellets as 100 squares, NEW FUEL
   and USED FUEL, the uranium kinds coloured: yellow U-235 (splits easily: about 4 in 100 in new fuel, about 1 in 100 after five years),
   blue U-238 (most of the rest: only fast reactors can use it). Momo counts the yellow ones, Basil works out what that means.
   World Nuclear Association (fuel enriched to about 3-5 % U-235; used fuel about 1 %). */
function mwBit(p, r = 34, sd = 3) { const g = nG(p), R = mwR(sd), n = 6; for (let i = 0; i < n; i++) { const a = i * 2.4 + R(), rr = r * .55 * Math.sqrt((i + .5) / n);
    el("circle", {cx: f1(Math.cos(a) * rr), cy: f1(Math.sin(a) * rr), r: f1(r * .42), fill: i % 2 ? "#8d99ae" : "#6c757d", stroke: INK, "stroke-width": 3}, g); } return g; }
function mwFire(p) { const g = nG(p); el("ellipse", {cx: 0, cy: 78, rx: 190, ry: 26, fill: "#000", opacity: .12}, g);
  [[-70, 14], [70, -14], [0, 6]].forEach(([x, r]) => el("rect", xA({x: x - 100, y: 44, width: 200, height: 34, rx: 16, fill: "#8a5a33", "stroke-width": 5, transform: `rotate(${r} ${x} 60)`}), g));
  g.fl = [0, 1, 2].map(i => el("path", {fill: ["#ff9f1c", "#ffd60a", "#fff3b0"][i], stroke: i ? "none" : INK, "stroke-width": 4, "stroke-linejoin": "round"}, g));
  g.ash = el("path", xA({d: "M-170 80 Q-150 20 -90 34 Q-60 -6 0 22 Q50 -10 96 30 Q150 16 172 80 Z", fill: "#adb5bd", "stroke-width": 5}), g);
  for (let i = 0; i < 9; i++) el("circle", {cx: -130 + i * 33, cy: 52 + (i % 3) * 8, r: 5, fill: "#6c757d"}, g);
  g.run = t => g.fl.forEach((e, i) => { const h = (70 - i * 20) * (.75 + .25 * Math.sin(t * 9 + i * 2)), w = 44 - i * 12, sx = 10 * Math.sin(t * 6 + i);
    set(e, "d", `M${-w} 30 Q${-w * 1.1} ${-h * .3} ${f1(sx)} ${f1(-h)} Q${w * 1.1} ${-h * .3} ${w} 30 Z`); }); return g; }
S.mwUsed = (() => { const s = scene("mwUsed", "#cfe3f1", "#eef5fa"), st = xWhole(s), D = mwDefs();
  s.A = nG(st); s.farA = nG(s.A); xBg(s.farA, xGrad([[0, "#b9d6ea"], [1, "#eaf3f9"]])); for (let i = 0; i < 9; i++) el("rect", {x: -400 + i * 300, y: -900, width: 16, height: 2900, fill: "#9fbdd3", opacity: .5}, s.farA);
  el("rect", {x: -700, y: 110, width: 3300, height: 40, fill: "#f4a261", opacity: .8}, s.farA); s.trol = nG(s.farA); el("rect", xA({x: -90, y: 96, width: 180, height: 70, rx: 12, fill: "#e9c46a", "stroke-width": 6}), s.trol);
  s.lamps = [0, 1, 2, 3].map(i => el("circle", {cx: 100 + i * 480, cy: -10, r: 120, fill: D.sun}, s.farA));
  s.midA = nG(s.A); s.hang = nG(s.midA); s.hook = nHook(s.hang); s.rod = nRod(s.hang, 760, 120, {cut: [-150, 190]}); tf(s.rod, "translate(0 396)");
  s.hiP = el("rect", {x: -52, y: 396 - 44, width: 104, height: 84, rx: 16, fill: "none", stroke: "#ffe14d", "stroke-width": 7}, s.hang);
  s.cal = nCalendar(s.midA); s.zl = el("path", {fill: "#ffe14d", opacity: .35}, s.midA);
  s.grid = nG(s.midA); el("rect", xA({x: -292, y: -292, width: 584, height: 584, rx: 26, fill: "#ffffff", "stroke-width": 7, filter: "url(#sh)"}), s.grid);
  const LO = [13, 37, 58, 82], PU = 65; s.cells = []; for (let i = 0; i < 100; i++) { const x = -261 + (i % 10) * 58, y = -261 + Math.floor(i / 10) * 58, g = nG(s.grid, {transform: `translate(${x} ${y})`});
    g.u = el("rect", {x: -25, y: -25, width: 50, height: 50, rx: 9, fill: "#3a86ff", stroke: "#1d4f9c", "stroke-width": 2.5}, g);
    if (LO.includes(i) || i === PU) { g.v = nG(g); el("rect", {x: -25, y: -25, width: 50, height: 50, rx: 9, fill: i === PU ? "#9d4edd" : "#8d99ae", stroke: INK, "stroke-width": 3.5}, g.v); if (i !== PU) [[-9, -8], [9, -3], [-3, 10]].forEach(([a, b]) => el("circle", {cx: a, cy: b, r: 5.5, fill: "#495057"}, g.v)); }
    g.x = x; g.y = y; s.cells.push(g); }
  s.sheen = el("rect", {x: -40, y: -292, width: 80, height: 584, fill: "#ffffff", opacity: .25, transform: "skewX(-18)"}, xClip(s.grid, ["rect", {x: -288, y: -288, width: 576, height: 576, rx: 22}]));
  s.cnt = LO.map((i, k) => { const g = nG(s.grid); el("circle", {r: 40, fill: "none", stroke: "#ffbe0b", "stroke-width": 8}, g); const c = nG(g, {transform: "translate(34 -34)"}); el("circle", xA({r: 23, fill: "#ffbe0b", "stroke-width": 4}), c); xT(c, 0, 11, String(k + 1), 32, INK, {class: ""}); g.i = i; return g; });
  s.gh = chip(s.midA, "OUR PELLET, AS 100 SQUARES", "#1d3557", {fs: 32});
  s.leg = nG(s.midA); el("rect", xA({x: -500, y: -46, width: 1000, height: 110, rx: 22, fill: "#ffffff", "stroke-width": 5, filter: "url(#sh)"}), s.leg);
  [["#3a86ff", "uranium: about 95", -470], ["#9d4edd", "plutonium: about 1", -150], ["#8d99ae", "leftover bits: about 4", 170]].forEach(([c, n, x]) => { el("rect", {x, y: -30, width: 30, height: 30, rx: 6, fill: c, stroke: INK, "stroke-width": 3}, s.leg); tx(s.leg, {x: x + 40, y: -5, "font-size": 26, "font-weight": 700, fill: INK}, n); });
  tx(s.leg, {x: 0, y: 44, "text-anchor": "middle", "font-size": 24, "font-weight": 600, fill: "#6c757d"}, "out of every 100, by mass · Congressional Research Service, 2025");
  s.bar = nBar(s.midA, 400, 100); s.note = eNote(s.midA, ["more than 90% of its", "energy is still inside", "US Department of Energy"], "#e85d04", 34);
  s.B2 = nG(st); s.farB = nG(s.B2); xBg(s.farB, D.purple); s.fd = mwDots(s.farB, 110, {sd: 19, r: 7, col: "#c8b6ff", ops: [.5, .34, .2]});
  s.midB = nG(s.B2); s.U = [[330, 250], [1150, 330], [560, 700], [1230, 760]].map(([x, y], i) => { const g = nNucleus(s.midB, 58, 11 + i); g.x = x; g.y = y; return g; });
  s.L = [[760, 430], [960, 640], [620, 250], [960, 190], [420, 520], [1110, 540]].map(([x, y], i) => { const g = nG(s.midB); g.ring = el("circle", {r: 30, fill: "none", stroke: "#dee2e6", "stroke-width": 7, opacity: 0}, g); g.b = mwBit(g, 36, 5 + i); g.x = x; g.y = y; return g; });
  s.ne = [0, 1, 2, 3, 4].map(() => nNeutron(s.midB, 15)); s.tr = s.ne.map(() => el("path", {fill: "none", stroke: "#dee2e6", "stroke-width": 5, "stroke-linecap": "round", "stroke-dasharray": "4 13", opacity: 0}, s.midB));
  s.lL = pLab(s.midB, 150, -110, "a leftover bit", "#495057", 34); s.lSw = mwLab(s.midB, "swallowed: no split", "#d00000", 40); s.lWay = mwLab(s.midB, "the leftover bits get in the way", "#3a0ca3", 38); s.tagB = mwLab(s.midB, "🔍 a model: atoms are far too small to see", "#6c757d", 28);
  s.ins = mwCard(s.midB, 470, 300, {head: "LIKE ASH IN A CAMPFIRE", hcol: "#e85d04", hfs: 28, fill: "#fff8ec"}); s.fire = mwFire(s.ins.c); tf(s.fire, "translate(0 40) scale(.9)");
  // C: new fuel and used fuel, side by side (yellow U-235, blue U-238; the used one also has its grey leftover bits and purple plutonium)
  s.C3 = nG(st); s.farC = nG(s.C3); xBg(s.farC, xGrad([[0, "#b9d6ea"], [1, "#eaf3f9"]])); for (let i = 0; i < 9; i++) el("rect", {x: -400 + i * 300, y: -900, width: 16, height: 2900, fill: "#9fbdd3", opacity: .5}, s.farC);
  s.lampsC = [0, 1, 2, 3].map(i => el("circle", {cx: 100 + i * 480, cy: -10, r: 120, fill: D.sun}, s.farC)); s.midC = nG(s.C3); const Y4 = [13, 37, 58, 44];
  const mkG = used => { const g = nG(s.midC); el("rect", xA({x: -292, y: -292, width: 584, height: 584, rx: 26, fill: "#ffffff", "stroke-width": 7, filter: "url(#sh)"}), g); g.c = [];
    for (let i = 0; i < 100; i++) { const x = -261 + (i % 10) * 58, y = -261 + Math.floor(i / 10) * 58, gr = used && LO.includes(i), pu = used && i === PU, ye = used ? i === 44 : Y4.includes(i), c = nG(g, {transform: `translate(${x} ${y})`});
      el("rect", {x: -25, y: -25, width: 50, height: 50, rx: 9, fill: gr ? "#8d99ae" : pu ? "#9d4edd" : ye ? "#ffbe0b" : "#3a86ff", stroke: gr || pu ? INK : ye ? "#9a6b00" : "#1d4f9c", "stroke-width": gr || pu || ye ? 3.5 : 2.5}, c);
      if (gr) [[-9, -8], [9, -3], [-3, 10]].forEach(([a, b]) => el("circle", {cx: a, cy: b, r: 5.5, fill: "#495057"}, c));
      c.x = x; c.y = y; c.k = gr ? "g" : pu ? "p" : ye ? "y" : "b"; c.d = (i % 10 + Math.floor(i / 10)) * .06; g.c.push(c); }
    g.sheen = el("rect", {x: -40, y: -292, width: 80, height: 584, fill: "#ffffff", opacity: .25, transform: "skewX(-18)"}, xClip(g, ["rect", {x: -288, y: -288, width: 576, height: 576, rx: 22}])); g.top = nG(g); return g; };
  s.gN = mkG(false); s.gU = mkG(true); const ring = (p, n) => { const g = nG(p); el("circle", {r: 40, fill: "none", stroke: "#e85d04", "stroke-width": 8}, g); const c = nG(g, {transform: "translate(34 -34)"});
    el("circle", xA({r: 23, fill: "#e85d04", "stroke-width": 4}), c); xT(c, 0, 11, String(n), 32, "#ffffff", {class: ""}); return g; };
  s.rN = Y4.map((i, k) => { const g = ring(s.gN.top, k + 1); g.i = i; return g; }); s.rU = ring(s.gU.top, 1);
  s.ghost = [13, 37, 58].map(i => { const g = el("rect", {x: -31, y: -31, width: 62, height: 62, rx: 12, fill: "none", stroke: "#ffbe0b", "stroke-width": 6, "stroke-dasharray": "10 7"}, s.gU.top); g.i = i; return g; });
  s.hN = chip(s.midC, "NEW FUEL", "#1d3557", {fs: SHORT ? 40 : 34}); s.hU = chip(s.midC, "USED FUEL", "#1d3557", {fs: SHORT ? 40 : 34});
  s.arr = nG(s.midC); el("path", xA({d: "M-46 -16 H14 V-40 L56 0 L14 40 V16 H-46 Z", fill: "#ffd166", "stroke-width": 5}), s.arr); xT(s.arr, 4, -62, "5 years", SHORT ? 30 : 28, INK, {class: ""});
  s.cN = mwLab(s.midC, "about 4 in 100", "#9a6b00", 32); s.cU = mwLab(s.midC, "about 1 in 100", "#9a6b00", 32); s.cR = mwLab(s.midC, SHORT ? "running out!" : "about 1 in 100: running out!", "#d00000", 32);
  { const LF = SHORT ? 40 : 34, LH = SHORT ? 70 : 58, w = LF * .56 * 36 + 50; s.lgC = nG(s.midC);
    el("rect", xA({x: -44, y: -44, width: w + 70, height: LH + 88 + (SHORT ? 0 : 34), rx: 24, fill: "#ffffff", "stroke-width": 5, filter: "url(#sh)"}), s.lgC);
    s.lg = [["#ffbe0b", "#9a6b00", "U-235: splits easily"], ["#3a86ff", "#1d4f9c", "U-238: only fast reactors can use it"]].map(([c, sc, txt], i) => { const g = nG(s.lgC);
      el("rect", {x: -17, y: -17, width: 34, height: 34, rx: 7, fill: c, stroke: sc, "stroke-width": 3}, g); tx(g, {x: 32, y: LF * .36, "font-size": LF, "font-weight": 700, fill: INK}, txt); g.y = i * LH; return g; });
    if (!SHORT) tx(s.lgC, {x: (w + 70) / 2 - 44, y: LH + 62, "text-anchor": "middle", "font-size": 22, "font-weight": 600, fill: "#6c757d"}, "by mass · World Nuclear Association"); }
  s.bl = nG(st); s.B = mwBubs(s.bl, 86); s.lens = mwLens(nG(st));
  s.run = t => { const t0 = SC.mwUsed.t0, t1 = SC.mwUsed.t1, j4 = xSeg("j4"), ta = j4 ? j4.t0 : t0, tb = mT0("j4a"), tSq = mA("j4a", "squares", .55), tTu = mA("j4a", "turned", .8), tOne = mA("j4b", "one", .05),
      tC = ["one", "two", "three", "four"].map((w, i) => mA("j4b", w, .05 + i * .12)), tNr = mA("j4c", "nearly", .1), tMe = mA("j4c", "meter", .45), tNi = mA("j4c", "ninety", .6), tD = mT0("j4d") - .35, tWa = mA("j4d", "watch", .55),
      tG = mA("j4e", "gulp", .35), tSw = mA("j4e", "swallowed", .6), tWy = mA("j4f", "way", .3), tAsh = mA("j4f", "ash", .45), tCh = mA("j4f", "chain", .6);
    const tPc = mT0("j4g") - .35, inC = t >= tPc, inB = t >= tD && !inC; xVis(s.A, t < tD); xVis(s.B2, inB); xVis(s.C3, inC); const C = mwCam(t, {amp: .6});
    if (inC) { mwLay(s.farC, C, .35); mwLay(s.midC, C, .8); s.lampsC.forEach((e, i) => op(e, .5 + .2 * Math.sin(t * 1.3 + i * 2)));
      const tYs = mA("j4g", "squares", .3), tEz = mA("j4g", "easy-to-split", .4), tNw = mA("j4g", "new", .6), tFr = mA("j4g", "four", .72), tNo = mA("j4g", "now", .85), tLf = mA("j4g", "left", .95),
        tRn = mA("j4h", "running", .15), tMo = mA("j4h", "most", .35), t38 = (TL.cues.j4h || {})["thirty-eight"] !== undefined ? TL.cues.j4h["thirty-eight"] : mA("j4h", "rest", .5), tFa = mA("j4h", "fast", .8);
      const G = SHORT ? {n: [440, 295], u: [950, 295], k: .66, lg: [293, 625]} : {n: [360, 420], u: [860, 420], k: .62, lg: [250, 738]}, hk = 292 * G.k;
      [[s.gN, G.n, tPc + .1], [s.gU, G.u, tPc + .35]].forEach(([g, [x, y], a], j) => { tf(g, `translate(${f1(x + 3 * Math.sin(t * .8 + j))} ${f1(y + 4 * Math.sin(t * 1.1 + j))}) scale(${(G.k * Math.max(0, pop(t, a, .5))).toFixed(3)})`); op(g, t > a - .05 ? 1 : 0);
        const u = ((t * .22 + j * .4) % 1); set(g.sheen, "x", f1(-420 + 900 * u));
        g.c.forEach(c => { let k = 1; if (c.k === "y") k += .16 * Math.max(0, Math.sin(clamp((t - tYs + .2) / 2.2) * Math.PI)) * (.6 + .4 * Math.sin(t * 9));
          if (c.k === "b" && j === 1) k += .2 * Math.max(0, Math.sin(clamp((t - tMo - c.d) / .5) * Math.PI));
          tf(c, `translate(${c.x} ${c.y}) scale(${k.toFixed(3)})`); }); });
      mwPop(s.hN, G.n[0], G.n[1] - hk - 36, t, tPc + .2); mwPop(s.hU, G.u[0], G.u[1] - hk - 36, t, tPc + .45);
      tf(s.arr, `translate(${f1((G.n[0] + G.u[0]) / 2 + 6 * Math.sin(t * 2.4))} ${G.n[1] - hk * .45}) scale(${Math.max(0, pop(t, tPc + .7)).toFixed(3)})`); op(s.arr, t > tPc + .65 ? 1 : 0);
      s.rN.forEach((g, k) => { const c = s.gN.c[g.i], a = tFr - .55 + k * .16, h = Math.max(0, Math.sin(clamp((t - a) / .45) * Math.PI)); tf(g, `translate(${c.x} ${f1(c.y - 10 * h)}) scale(${Math.max(0, pop(t, a)).toFixed(3)})`); op(g, t > a - .05 ? 1 : 0); });
      { const c = s.gU.c[44]; tf(s.rU, `translate(${c.x} ${c.y}) scale(${(Math.max(0, pop(t, tLf - .25)) * (1 + .06 * Math.sin(t * 5))).toFixed(3)})`); op(s.rU, t > tLf - .3 ? 1 : 0); }
      s.ghost.forEach((e, k) => { const c = s.gU.c[e.i], a = tNo + k * .15; set(e, "transform", `translate(${c.x} ${c.y}) scale(${Math.max(0, pop(t, a)).toFixed(3)})`); op(e, t > a - .05 ? .5 + .5 * Math.sin(t * 6 + k) : 0); });
      const ly = hk + 44; mwPop(s.cN, G.n[0], G.n[1] + ly, t, tFr); mwPopB(s.cU, G.u[0], G.u[1] + ly, t, tLf, tRn + .1); mwPop(s.cR, G.u[0], G.u[1] + ly, t, tRn + .1);
      tf(s.lgC, `translate(${G.lg[0]} ${f1(G.lg[1] + 3 * Math.sin(t * 1.2))}) scale(${Math.max(0, pop(t, tEz - .2)).toFixed(3)})`); op(s.lgC, t > tEz - .25 ? 1 : 0);
      s.lg.forEach((g, i) => { const a = i ? t38 - .1 : tEz - .1; tf(g, `translate(0 ${g.y}) scale(${Math.max(0, pop(t, a)).toFixed(3)})`); op(g, t > a - .05 ? 1 : 0); });
      if (t > tFa - .1) tf(s.lg[1], `translate(${f1(6 * Math.sin(clamp((t - tFa) / .6) * Math.PI * 3) * (1 - ramp(t, tFa, tFa + .8)))} ${s.lg[1].y}) scale(1)`); }
    else if (!inB) { mwLay(s.farA, C, .35); mwLay(s.midA, C, .8); tf(s.trol, `translate(${f1(310 + 30 * Math.sin(t * .5))} 0)`); s.lamps.forEach((e, i) => op(e, .5 + .2 * Math.sin(t * 1.3 + i * 2)));
      // the rod is lifted out on the hook (it swings a little); the calendar flips YEAR 1 -> YEAR 5
      const up = ease(ramp(t, ta - .2, tb + .3)), sw = 2.2 * Math.sin(t * 1.5) * (1 - .5 * up); tf(s.hang, `translate(310 ${f1(lerp(760, 150, up))}) rotate(${f1(sw)} 0 -400)`); op(s.hiP, (.6 + .4 * Math.sin(t * 4)) * ramp(t, tb, tb + .4));
      const yr = clamp(1 + Math.floor(5 * clamp((t - ta) / Math.max(.5, tb - ta - .1))), 1, 5), fl = ((5 * clamp((t - ta) / Math.max(.5, tb - ta - .1))) % 1); s.cal.set("YEAR " + yr);
      tf(s.cal, `translate(${f1(560 + 3 * Math.sin(t))} ${f1(360 + 5 * Math.sin(t * 1.3))}) rotate(${f1(-4 + 1.5 * Math.sin(t * .9))}) scale(.62 ${(.62 * (yr < 5 && fl > .8 ? 1 - 2.5 * (fl - .8) : 1)).toFixed(3)})`); op(s.cal, on(t, ta + .1, tSq + .4, .3));
      // the hundred squares
      const mv = SHORT ? ease(ramp(t, tMe - .6, tMe + .2)) : 0, gx = 760 - 160 * mv, gy = 400, gk0 = .92 - .18 * mv, gk = gk0 * Math.max(0, pop(t, tSq - .3, .5)); /* 18 Dec: in a Short the squares step left for the meter */ tf(s.grid, `translate(${f1(gx + 3 * Math.sin(t * .8))} ${f1(gy + 4 * Math.sin(t * 1.1))}) scale(${gk.toFixed(3)})`); op(s.grid, t > tSq - .35 ? 1 : 0);
      set(s.zl, "d", `M362 ${f1(lerp(760, 150, up) + 352)} L${f1(gx - 292 * gk0)} ${f1(gy - 292 * gk0)} L${f1(gx - 292 * gk0)} ${f1(gy + 292 * gk0)} L362 ${f1(lerp(760, 150, up) + 436)} Z`); op(s.zl, .35 * ramp(t, tSq - .2, tSq + .3));
      mwPopB(s.gh, Math.max(gx, 700), 78, t, tSq, tD + 1);
      s.cells.forEach((g, i) => { if (!g.v) return; const k = ease(ramp(t, tTu - .2 + (i % 7) * .05, tTu + .35 + (i % 7) * .05)); tf(g.v, `scale(${f1(Math.abs(Math.cos((1 - k) * Math.PI / 2 * 1)) * (k > 0 ? 1 : 0))} 1)`); op(g.v, k > .02 ? 1 : 0);
        const ci = LO.indexOf(i), hop_ = ci >= 0 ? Math.max(0, Math.sin(clamp((t - tC[ci]) / .45) * Math.PI)) : 0; tf(g, `translate(${g.x} ${f1(g.y - 12 * hop_)}) scale(${(1 + .18 * hop_ + (k > .9 ? .04 * Math.sin(t * 3 + i) : 0)).toFixed(3)})`); });
      s.cnt.forEach((g, k) => { const c = s.cells[g.i]; tf(g, `translate(${c.x} ${c.y}) scale(${Math.max(0, pop(t, tC[k])).toFixed(3)})`); op(g, t > tC[k] - .05 ? 1 : 0); });
      { const u = ((t * .22) % 1); set(s.sheen, "x", f1(-420 + 900 * u)); }
      tf(s.leg, `translate(${SHORT ? 710 : 640} ${f1(752 - 80 * mv + 3 * Math.sin(t * 1.2))}) scale(${(.8 * Math.max(0, pop(t, tNr))).toFixed(3)})`); op(s.leg, t > tNr - .05 ? 1 : 0);
      tf(s.bar, `translate(${f1((SHORT ? 1000 : 1250) + 3 * Math.sin(t))} ${f1(650 - 30 * mv + 4 * Math.sin(t * 1.2))}) scale(${(.9 * Math.max(0, pop(t, tMe - .2))).toFixed(3)})`); op(s.bar, t > tMe - .25 ? 1 : 0); s.bar.k(.93 * ease(ramp(t, tMe, tMe + 1.3)) + .012 * Math.sin(t * 4));
      tf(s.note, `translate(${f1((SHORT ? 900 : 1225) + 3 * Math.sin(t * .9))} ${f1((SHORT ? 880 - 80 * mv : 800) + 3 * Math.sin(t * 1.3))}) scale(${(.7 * Math.max(0, pop(t, tNi))).toFixed(3)})`); op(s.note, t > tNi - .05 ? 1 : 0); }
    else { mwLay(s.farB, C, .35); mwLay(s.midB, C, 1); s.fd.run(t, q => [-200 + q.a * 2050 + 30 * Math.sin(t * (.3 + q.c) + q.b * 9), -100 + q.b * 1200 + 24 * Math.cos(t * (.25 + q.d) + q.a * 9), 1]);
      s.U.forEach((g, i) => tf(g, `translate(${f1(g.x + 5 * Math.sin(t * 2.1 + i * 2))} ${f1(g.y + 5 * Math.cos(t * 1.8 + i))}) rotate(${f1(t * 12 + i * 50)})`));
      // five neutrons, one after another, each drifting into a leftover bit and swallowed there (the bit swells, a soft ring, no split)
      const SCH = [[0, tG, -260, 470], [1, tWy, 1700, 820], [2, tAsh + .6, -260, 120], [3, tCh, 1700, 60], [4, tCh + 1.4, -260, 640]], sw = s.L.map(() => 0);
      SCH.forEach(([li, te, x0, y0], j) => { const b = s.L[li], a = j ? te - 2.2 : tWa - .6, k = clamp((t - a) / (te - a)), e = k * (.6 + .4 * k), x = lerp(x0, b.x, e), y = lerp(y0, b.y, e) + 20 * Math.sin(k * 6) * (1 - k);
        tf(s.ne[j], `translate(${f1(x)} ${f1(y)}) scale(${(1 - ramp(t, te - .12, te + .1)).toFixed(3)})`); op(s.ne[j], t > a && t < te + .1 ? 1 : 0);
        const dx = b.x - x0, dy = b.y - y0, n = Math.hypot(dx, dy); set(s.tr[j], "d", `M${f1(x - dx / n * 30)} ${f1(y - dy / n * 30)} L${f1(x - dx / n * 150)} ${f1(y - dy / n * 150)}`); op(s.tr[j], t > a && t < te - .1 ? .7 : 0);
        sw[li] = Math.max(sw[li], Math.sin(clamp((t - te) / .7) * Math.PI)); const r = b.ring; if (t >= te && t < te + 1.3) { set(r, "r", f1(30 + 110 * ramp(t, te, te + 1.3))); op(r, .7 * (1 - ramp(t, te, te + 1.3))); } else if (j === SCH.findIndex(q => q[0] === li)) op(r, 0); });
      s.L.forEach((b, i) => { tf(b, `translate(${f1(b.x + 4 * Math.sin(t * 1.7 + i * 2))} ${f1(b.y + 4 * Math.cos(t * 2.2 + i))})`); tf(b.b, `scale(${(1 + .32 * sw[i] + .03 * Math.sin(t * 3 + i)).toFixed(3)}) rotate(${f1(-t * 9 + i * 30)})`); });
      tf(s.lL, `translate(${f1(s.L[0].x + 26)} ${f1(s.L[0].y - 26)})`); const tSwL = Math.max(tSw - .2, tG - .05); /* "swallowed: no split" waits for the gulp itself (the Short says "swallowed" first) */ op(s.lL, on(t, tWa + .4, Math.min(tG - .1, tSwL - .1), .25)); mwPopB(s.lSw, 760, 270, t, tSwL, tWy - .4); mwPopB(s.lWay, SHORT ? 701 : 720, 80, t, tWy, 1e9, SHORT ? .9 : 1); mwPopB(s.tagB, SHORT ? 702 : 800, 70, t, tD + .5, tG, SHORT ? .92 : 1);   /* a Short: the legend and these wide labels are centred in the safe area and a little smaller, so even their pop-in bounce stays 40 px from the left edge and out of the right-hand 160 px */
      s.ins.run(t, SHORT ? 690 : 1100, SHORT ? 610 : 330, tAsh - .1, Math.min(t1, mT0("j4g") - .35) + .3, .95); s.fire.run(t); }
    // 18 Dec: in a Short the bubbles keep out of the right-hand 160 px (YouTube's buttons); round 2: smaller and lower, under the title
    // (which came down below y 220), and in a Short the legend, the bar and the note step up as the captions did
    mwBubRun(s.B, t, SHORT ? (inB || inC ? {basil: [360, -52], pip: [680, -52], momo: [1000, -52]} : {momo: [360, -52], basil: [680, -52], pip: [1000, -52]}) : inC ? {pip: [1250, 130], momo: [1360, 420], basil: [1360, 720]} : inB ? {basil: [130, 760], pip: [150, 200], momo: [360, 830]} : {pip: [1250, 130], momo: [110, 300], basil: [110, 570]}, {k: SHORT ? .8 : 1}); s.lens.run(t, {op: inB ? 1 : .6}); };
  return s; })();

/* ======================================================================================================================
   mwPool (j5 silent, j5a-j5f): THE POOL. We are used fuel now, at the bottom of a deep pool of clear water. The racks of fuel
   assemblies glow blue: real Cherenkov light, made in the water (drawn as a soft blue-white glow round the fuel and blue shafts rising,
   never green, never a goo). j5: one more assembly is lowered in on the crane. The thermometer still reads hot and heat lines rise (Basil:
   the water cools us). Heart names the glow; the meter clicks fast down here; the camera rises about 6 m to the top, where the workers
   stand on the bridge and their meter is almost quiet (Pip: something comes off us and the water blocks it). Heart names it: radiation;
   the sign (Momo reads it). Sources: NRC (about 20 feet of water above the fuel; pools cool and shield); DOE / IAEA on Cherenkov light. */
S.mwPool = (() => { const s = scene("mwPool", "#0a4d8c", "#031a33"), st = xWhole(s), D = mwDefs();
  s.far = nG(st); xBg(s.far, xGrad([[0, "#0e5a9c"], [.4, "#06305f"], [1, "#010a1c"]])); s.tile = nG(s.far);
  for (let i = 0; i < 26; i++) el("path", {d: `M${-600 + i * 130} -1400 V1500`, stroke: "#7cc4f0", "stroke-width": 3, opacity: .14}, s.tile); for (let i = 0; i < 24; i++) el("path", {d: `M-700 ${-1400 + i * 130} H2600`, stroke: "#7cc4f0", "stroke-width": 3, opacity: .14}, s.tile);
  s.rays = mwRays(s.far, 8, 6, {len: 1500}); s.w = nG(st);   // the world: it slides down as the camera rises
  /* 18 Dec 2026 (checker, round 2): true scale at 164 px per metre (the ruler: 6 m of water above the fuel): the fuel assemblies are
     about 4 m tall (656 px), the workers about 1.75 m (285 px). The Cherenkov light hugs the fuel (no tall beams rising from it). */
  s.glow = el("ellipse", {cx: 705, cy: 890, rx: 760, ry: 400, fill: D.blue2}, s.w); s.up = [];
  el("rect", {x: -900, y: 1216, width: 3700, height: 700, fill: "#06223f"}, s.w); el("rect", {x: -900, y: 1212, width: 3700, height: 14, fill: "#2f6ea5", opacity: .7}, s.w);
  s.asm = []; for (let i = 0; i < 10; i++) { const g = nG(s.w); g.gl = el("ellipse", {cx: 0, cy: 328, rx: 100, ry: 370, fill: D.blue}, g); g.a = mwAsm(g, 656, 96); g.gl2 = el("ellipse", {cx: 0, cy: 330, rx: 70, ry: 345, fill: D.blue}, g); g.gl3 = el("ellipse", {cx: 0, cy: 330, rx: 58, ry: 340, fill: D.cher}, g); g.x = 130 + i * 128; s.asm.push(g); }
  el("rect", xA({x: 40, y: 1162, width: 1330, height: 54, rx: 8, fill: "#5c677d", "stroke-width": 5}), s.w); for (let i = 0; i < 11; i++) el("rect", {x: 62 + i * 128, y: 600, width: 8, height: 562, fill: "#8d99ae", opacity: .8}, s.w);
  s.hook = nHook(s.w); s.heat = mwHeat(s.w, 8, "#ffd9a8"); s.pt = mwDots(s.w, 60, {sd: 5, r: 4, col: "#bfe9ff", ops: [.7, .5, .3]});
  /* 18 Dec (checker): the cooling loop Momo points at (j5g, the episode): warm water leaves the pool by the top pipe, goes through a
     cooler (its fan turns) and comes back cool by the lower pipe. Behind the pool's right-hand wall, so it never sits on the fuel. */
  if (!SHORT) { const c = s.cool = nG(s.w); el("rect", {x: 1540, y: -420, width: 1400, height: 2100, fill: "#dfe6ee"}, c); for (let i = 0; i < 9; i++) el("rect", {x: 1600 + i * 150, y: -420, width: 8, height: 2100, fill: "#c3cfdb"}, c);
    el("rect", xA({x: 1500, y: -420, width: 44, height: 2100, fill: "#8d99ae", "stroke-width": 5}), c);
    const pipe = (pts, col) => { const d = pts.map((q, i) => (i ? "L" : "M") + q[0] + " " + q[1]).join(" "); el("path", {d, fill: "none", stroke: INK, "stroke-width": 38, "stroke-linejoin": "round"}, c); return el("path", {d, fill: "none", stroke: col, "stroke-width": 26, "stroke-linejoin": "round"}, c); };
    c.pW = pipe([[1400, 340], [1600, 340]], "#ffc49b"); c.pC = pipe([[1600, 510], [1400, 510]], "#a9def9");
    [[1400, 340], [1400, 510]].forEach(([x, y]) => el("rect", xA({x: x - 14, y: y - 30, width: 20, height: 60, rx: 6, fill: "#adb5bd", "stroke-width": 5}), c));   // the open ends, in the water
    el("rect", xA({x: 1562, y: 300, width: 86, height: 250, rx: 14, fill: "#f1f7fb", "stroke-width": 6}), c); for (let i = 0; i < 5; i++) el("path", {d: `M1576 ${440 + i * 20} H1634`, stroke: "#90a4ae", "stroke-width": 5, "stroke-linecap": "round"}, c);
    el("circle", xA({cx: 1605, cy: 372, r: 34, fill: "#d8f3ff", "stroke-width": 5}), c); c.fan = nG(c); for (let i = 0; i < 3; i++) el("path", {d: "M0 0 C10 -10 12 -26 0 -30 C-12 -26 -10 -10 0 0 Z", fill: "#4895ef", stroke: INK, "stroke-width": 3, transform: `rotate(${i * 120})`}, c.fan); el("circle", {cx: 0, cy: 0, r: 6, fill: INK}, c.fan);
    c.nm = xT(c, 1605, 286, "cooler", 28, INK, {class: ""});
    c.fW = mwFlow(c, [[1392, 340], [1605, 340], [1605, 425]], 12, {r: 7, col: "#ff8c42", sd: 31}); c.fC = mwFlow(c, [[1605, 425], [1605, 510], [1384, 510]], 12, {r: 7, col: "#1e90ff", sd: 32});
    c.hi = [c.pW, c.pC].map(e => { const h = e.cloneNode(); set(h, "stroke", "#ffe66d"); set(h, "stroke-width", 54); op(h, 0); c.insertBefore(h, e.nextSibling); return h; }); }
  // the top: the water's surface about 6 m above the fuel, the bridge and the workers
  s.top = nG(s.w); el("rect", {x: -900, y: -1700, width: 3700, height: 1272, fill: "#dfe9f0"}, s.top); for (let i = 0; i < 12; i++) el("rect", {x: -700 + i * 300, y: -1700, width: 14, height: 1272, fill: "#b9c9d6"}, s.top);
  s.lmp = [0, 1, 2].map(i => el("circle", {cx: 200 + i * 520, cy: -900, r: 150, fill: D.sun}, s.top));
  el("rect", xA({x: -900, y: -560, width: 3700, height: 34, fill: "#f4a261", "stroke-width": 5}), s.top); for (let i = 0; i < 30; i++) el("rect", {x: -880 + i * 120, y: -735, width: 10, height: 175, fill: "#495057"}, s.top); el("rect", {x: -900, y: -745, width: 3700, height: 14, rx: 6, fill: "#495057"}, s.top);   // a rail about 1.1 m high
  s.wk = [nWorker(s.top, 285, {col: "#4895ef", skin: "#8d5524"}), nWorker(s.top, 272, {col: "#2a9d8f", skin: "#e0ac69"})];
  s.surf = el("path", {fill: "#bfe9ff", opacity: .55}, s.w); s.sl = el("path", {fill: "none", stroke: "#ffffff", "stroke-width": 7, "stroke-linecap": "round", opacity: .9}, s.w);
  s.rul = nG(s.w); el("path", {d: "M1450 -428 V556 M1420 -428 H1480 M1420 556 H1480", fill: "none", stroke: "#ffffff", "stroke-width": 7, "stroke-linecap": "round"}, s.rul); for (let i = 1; i < 6; i++) el("path", {d: `M1436 ${-428 + i * 164} H1464`, stroke: "#ffffff", "stroke-width": 5}, s.rul);
  if (SHORT) tf(s.rul, "translate(-300 0)");   /* 18 Dec (checker): in a Short the ruler, its label and the meters keep out of the right-hand 160 px */ s.rulL = mwLab(s.rul, "about 6 m (20 ft) of water", "#0077b6", 36); s.mLo = mwMeter(s.w, "down here"); s.mHi = mwMeter(s.w, "up at the top");
  { s.lCh = nG(s.w); tf(mwLab(s.lCh, "Cherenkov light:", "#0a5fb8", 32), "translate(0 -34)"); tf(mwLab(s.lCh, "real blue light, made in the water", "#0a5fb8", 32), "translate(0 32)"); }   // two lines: the narrow Short frame; in the episode it keeps clear of the "down here" meter
  s.lHot = mwLab(s.w, "heat still coming off", "#e85d04", 36); s.lQt = mwLab(s.w, "almost quiet", "#2d6a4f", 38); s.lFast = mwLab(s.w, "click-click-click!", "#d00000", 36);
  s.lWk = mwLab(s.w, "the workers stay up here", INK, 32); if (s.cool) { s.lWo = mwLab(s.w, "warm water out", "#e85d04", 30); s.lCb = mwLab(s.w, "cool water back in", "#0077b6", 30); }
  s.bl = nG(st); s.B = mwBubs(s.bl, 92); s.near = nG(st); s.bk = mwNear(s.near, 11, 3); s.lens = mwLens(nG(st));
  s.ui = nG(st); s.card = povCard17(s.ui, "📍 THE USED-FUEL POOL"); s.th = nG(s.ui); el("rect", xA({x: -150, y: -100, width: 300, height: 200, rx: 30, fill: "#ffffff", "stroke-width": 6, filter: "url(#sh)"}), s.th);
  { const c = chip(s.th, "used fuel", "#e85d04", {fs: 30}); tf(c, "translate(0 -100)"); op(c, 1); el("rect", xA({x: -110, y: -64, width: 32, height: 130, rx: 16, fill: "#f1f3f5", "stroke-width": 5}), s.th); el("circle", xA({cx: -94, cy: 62, r: 26, fill: "#e63946", "stroke-width": 5}), s.th);
    s.thc = el("rect", {x: -101, y: -40, width: 14, height: 100, rx: 7, fill: "#e63946"}, s.th); xT(s.th, 46, 4, "still", 40, INK, {class: ""}); xT(s.th, 46, 58, "HOT", 60, "#e63946", {class: ""}); }
  s.sign = mwCard(s.ui, 700, 330, {fill: "#fff8d6", rx: 18}); { const c = s.sign.c; el("rect", {x: -350, y: -165, width: 700, height: 80, fill: "#e85d04"}, c); xT(c, 0, -108, "RADIATION", 54, "#fff", {class: "", "letter-spacing": 4});
    xT(c, 0, -30, "can harm living things", 38, INK, {class: ""}); xT(c, 0, 26, "You cannot see it or feel it.", 34, INK, {class: ""}); xT(c, 0, 96, "KEEP 6 m OF WATER ABOVE THE FUEL", 31, "#0077b6", {class: ""});
    [[-325, -140], [325, -140], [-325, 140], [325, 140]].forEach(([x, y]) => el("circle", {cx: x, cy: y, r: 8, fill: "#6c757d", stroke: INK, "stroke-width": 2}, c)); }
  s.run = t => { const t0 = SC.mwPool.t0, t1 = SC.mwPool.t1, j5 = xSeg("j5"), ta = j5 ? j5.t0 : t0, tb = mT0("j5a"), tTh = mA("j5a", "thermometer", .65), tHot = mA("j5b", "hot", .15), tHe = mA("j5b", "heat", .4), tCo = xSeg("j5g") ? mT0("j5g") : mA("j5b", "cool", .85),
      tBl = xSeg("j5h") ? mA("j5h", "glowing", .5) : mA("j5c", "blue", .05), tBu = xSeg("j5h") ? mA("j5h", "blue", .7) : tBl + .8, tChe = mA("j5c", "cherenkov", .3), tMe = mA("j5c", "meter", .5), tUp = mA("j5c", "up", .72), tNo = mA("j5c", "notice", .95), tD1 = mA("j5d", "down", .02), tU2 = mA("j5d", "up", .35), tQt = mA("j5d", "quiet", .55), tSo = mA("j5d", "something", .65),
      tRa = mA("j5e", "radiation", .2), tSi = mA("j5e", "sign", .45), tWo = mA("j5e", "workers", .7), tSix = mA("j5f", "six", .6), tSafe = mA("j5f", "safe", .95);
    // the camera: py = how far it has risen (0 at the pool floor, 900 at the top); zo = pulled back to show the whole depth of water
    const rise = (a, b_) => ease(ramp(t, a - .5, a + 1.1)) * (1 - ease(ramp(t, b_ - .5, b_ + 1.0)));
    const zo = ease(ramp(t, tSo - .3, tSo + 1.2)) * (1 - ease(ramp(t, tRa - .6, tRa + .4))) + ease(ramp(t, tSix - .6, tSix + .8));
    const PT = SHORT ? 900 : 1013;   // 18 Dec (round 2): the workers are taller now (true scale), so the episode's camera rises a little further to keep their hard hats in the frame
    const py = PT * Math.max(rise(tUp, tNo + .1), rise(tU2, tSo)) * (1 - zo) + PT * ease(ramp(t, tWo - .2, tWo + 1.2)) * (1 - ease(ramp(t, tSix - .6, tSix + .5))) + (SHORT ? 900 : 500) * (1 - ease(ramp(t, ta - .2, tb + .2)));
    // v3, a Short: the tall frame shows more of the world above, so the world sits a little higher (all water under the header when the camera is down) and the camera goes all the way up for the workers
    const z = 1.08 - (SHORT ? .538 : .66) * Math.min(1, zo), C = mwCam(t, {amp: .7, z, roll: 1.1 * Math.sin(t * .4)}), wy = py * (1 - zo) + (SHORT ? 97 : 208) * Math.min(1, zo);   // pulled back: the whole depth, from the workers' hard hats down to the floor of the pool (true scale, 18 Dec round 2)
    mwLay(s.far, C, .35); tf(s.tile, `translate(0 ${f1(wy * .35)})`); s.rays.run(t, .75 * (1 - .5 * Math.min(1, zo)), -500 + wy * .5, 7);
    tf(s.w, `translate(${f1(C.cx + C.x * .8)} ${f1(C.cy + C.y * .8)}) rotate(${(C.r * .8).toFixed(2)}) scale(${z.toFixed(4)}) translate(${-C.cx} ${f1(-C.cy + wy - (SHORT ? 130 : 0))})`);
    mwLay(s.bl, C, 0); mwLay(s.near, C, 1.7);
    // the fuel and its blue light; pk: the glow swells when Basil sees it ("glowing") and again on "blue" (18 Dec)
    const pk = Math.min(1, ramp(t, tBl - .35, tBl + .25) * Math.exp(-Math.max(0, t - tBl - .25) * .7) + .8 * ramp(t, tBu - .3, tBu + .2) * Math.exp(-Math.max(0, t - tBu - .2) * .6));
    const drop = ease(ramp(t, ta, tb - .1)); s.asm.forEach((g, i) => { const dy = i === 5 ? lerp(-760, 0, drop) : 0; tf(g, `translate(${g.x} ${f1(560 + dy)})`); op(g.gl, (.62 + .2 * Math.sin(t * 1.7 + i * 1.3) + .1 * Math.sin(t * 4.3 + i)) * (i === 5 ? drop : 1)); tf(g.gl, `translate(0 328) scale(${(1 + .07 * Math.sin(t * 1.3 + i)).toFixed(3)} ${(1 + .025 * Math.sin(t * 1.3 + i)).toFixed(3)}) translate(0 -328)`); op(g.gl2, (.42 + .14 * Math.sin(t * 2.1 + i * 1.7)) * (i === 5 ? drop : 1));
      op(g.gl3, Math.min(1, .5 + .1 * Math.sin(t * 2.6 + i * 2.1) + .45 * pk) * (i === 5 ? drop : 1)); tf(g.gl3, `translate(0 330) scale(${(1 + .2 * pk + .04 * Math.sin(t * 1.9 + i)).toFixed(3)} ${(1 + .05 * pk + .015 * Math.sin(t * 1.9 + i)).toFixed(3)}) translate(0 -330)`); });   // the glow swells sideways round the fuel, never up into beams
    tf(s.hook, `translate(${s.asm[5].x} ${f1(lerp(560 - 760 - 24, -900, ramp(t, tb - .1, tb + 1.6)))})`); op(s.hook, 1);
    op(s.glow, Math.min(1, .55 + .1 * Math.sin(t * 1.1) + .25 * pk)); tf(s.glow, `translate(705 890) scale(${(1 + .04 * Math.sin(t * .9)).toFixed(3)}) translate(-705 -890)`);
    s.heat.run(t, ramp(t, tHot - .3, tHot + .4), s.asm.map(g => g.x), 545, 190);
    s.pt.run(t, q => { const u = ((q.a + t * .03 * (.5 + q.c)) % 1 + 1) % 1; return [-150 + q.b * 1900 + 20 * Math.sin(t * .6 + q.d * 9), 1200 - u * 1620, .7 + .6 * q.c]; });
    // the top of the pool
    { let d = "M-900 -428"; for (let x = -900; x <= 2800; x += 70) d += ` L${x} ${f1(-428 + 7 * Math.sin(x * .01 + t * 1.4) + 4 * Math.sin(x * .023 - t * 2))}`; set(s.sl, "d", d); set(s.surf, "d", d + " V-470 H-900 Z"); }
    s.lmp.forEach((e, i) => op(e, .55 + .15 * Math.sin(t * 1.1 + i * 2)));
    s.wk.forEach((w, i) => { const dx = mwWorkerLife(w, t, i, i ? 272 : 285); tf(w, `translate(${i ? 1040 : 660} -560) scale(${i ? -1 : 1} 1) translate(${f1(dx)} 0)`); });   // 18 Dec (round 2): they breathe, shift, step and read their meters
    if (SHORT) s.wk.forEach(w => op(w, ramp(w.getBoundingClientRect().top, 430, 470)));   // a Short: as the camera dives or rises, the workers fade out before the header could cover their faces (round 2: the title sits lower now, its last line ends near y 437)
    tf(s.mLo, `translate(${f1((SHORT ? 960 : 1210) + 4 * Math.sin(t))} ${f1(430 + 5 * Math.sin(t * 1.3))}) scale(${(.95 * Math.max(0, pop(t, tMe - .15))).toFixed(3)})`); op(s.mLo, t > tMe - .2 ? 1 : 0); s.mLo.set(t, .9);
    tf(s.mHi, `translate(${f1((SHORT ? 960 : 1210) + 4 * Math.sin(t + 1))} ${f1(-250 + 5 * Math.sin(t * 1.2))}) scale(.95)`); op(s.mHi, t > tMe ? 1 : 0); s.mHi.set(t, .06);
    if (!SHORT) op(s.mHi.nm, ramp(480 + z * (wy - 840), 0, 40)); if (!SHORT) op(s.mLo.nm, 1 - ramp(480 + z * (wy - 124), 900, 940));
    // a Short: each meter shows only while it is clear of the header (top) and of the captions (bottom), measured where it is drawn
    if (SHORT) { const fH = (s.mHi.getCTM() || {f: 0}).f, fL = (s.mLo.getCTM() || {f: 0}).f; const sg = 1 - on(t, tSi - .3, tSix - .5, .3); op(s.mHi, (t > tMe ? 1 : 0) * ramp(fH, 520, 580) * sg); op(s.mLo, (t > tMe - .2 ? 1 : 0) * (1 - ramp(fL, 1230, 1290)) * sg); }   // round 2: the header and the captions sit lower / higher now   // 18 Dec: they step aside while the sign is up   // its name only once the rising camera has brought it well inside the frame
    mwPopB(s.lCh, SHORT ? 678 : 700, SHORT ? 160 : 330, t, tChe - .2, tUp - .6);   /* 18 Dec (checker): clear of Momo's bubble */
    if (s.cool) { const c = s.cool, tPi = mA("j5g", "pipes", .3), tWa = mA("j5g", "warm", .3), tBk = mA("j5g", "back", .4), tEn = mT0("j5h") - .2; c.fW.go(t, 95, 1, 2); c.fC.go(t, 95, 1, 2); op(c.nm, 1 - ramp(zo, .2, .6)); tf(c.fan, `translate(1605 372) rotate(${f1(t * 260)})`);
      c.hi.forEach((h, i) => op(h, .55 * on(t, (i ? tBk : tPi) - .1, (i ? tBk : tPi) + 1.4, .3) * (.6 + .4 * Math.sin(t * 9))));
      mwPopB(s.lWo, 1265, 340, t, tWa - .1, tEn); mwPopB(s.lCb, 1240, 505, t, tBk - .2, tEn); } mwPopB(s.lHot, SHORT ? 740 : 640, SHORT ? 190 : 330, t, tHe, tCo + 1.2); mwPopB(s.lFast, SHORT ? 860 : 1180, SHORT ? 250 : 270, t, tD1 + .2, tU2 - .4); mwPopB(s.lQt, SHORT ? 900 : 1180, -400, t, tQt - .2, tSo + .2, 1);
    tf(s.lWk, `translate(850 ${f1(-955 + 3 * Math.sin(t * 2))}) scale(${(1 + .9 * Math.min(1, zo)).toFixed(3)})`); op(s.lWk, SHORT ? 0 : ramp(t, tWo - .2, tWo + .2) * (1 - ramp(t, tSix - .6, tSix - .2)) * ramp((s.lWk.getCTM() || {f: 0}).f, 55, 72));   // shown once the rising camera has brought it inside the frame (above the taller workers' hard hats)
    op(s.rul, Math.max(ramp(t, tSo - .2, tSo + .4) * (1 - ramp(t, tRa - .5, tRa)), ramp(t, tSix - .4, tSix))); tf(s.rulL, `translate(1100 ${f1(60 + 5 * Math.sin(t * 1.4))}) scale(${((SHORT ? .9 : 1) * (1 + (SHORT ? .8 : 1.3) * Math.min(1, zo))).toFixed(3)})`);
    mwBubRun(s.B, t, SHORT ? {basil: [250, 720], momo: [250, 230], pip: [500, 610]} : {basil: [140, 720], momo: [150, 230], pip: [400, 830]}); s.bk.run(t, 270, .05, .8); s.lens.run(t);   // a Short: Pip sits higher, above the captions and the key-word box
    tf(s.card, `translate(780 75) scale(${Math.max(0, pop(t, tb - .2)).toFixed(3)})`); op(s.card, on(t, tb - .2, tTh - .3, .3));
    tf(s.th, `translate(${f1((SHORT ? 1036 : 1180) + 4 * Math.sin(t * .9))} ${f1((SHORT ? 210 : 190) + 6 * Math.sin(t * 1.3))}) scale(${(.9 * Math.max(0, pop(t, tTh - .2))).toFixed(3)})`); op(s.th, on(t, tTh - .25, tBl - .2, .25)); set(s.thc, "y", f1(-44 + 3 * Math.sin(t * 5))); set(s.thc, "height", f1(104 - 3 * Math.sin(t * 5)));
    s.sign.run(t, SHORT ? 735 : 760, SHORT ? 300 : 300 + 340 * ease(ramp(t, tWo - .2, tWo + 1.2)), tSi - .3, tSix - .5, .95); };   // in the episode it slides down as the camera rises to the workers
  return s; })();

/* ======================================================================================================================
   mwCask (j6 silent, j6a-j6e): the dry cask, on a concrete pad under the open sky (the Sun turns, clouds drift, grass sways). j6: the
   gantry crane lowers a sealed steel canister of fuel into the open cask, and the lid comes down. The cask is cut open: thick steel, thick
   concrete (Basil); cool air goes in at the bottom, warm air comes out at the top (Pip); the worker's meter is almost quiet. Momo: most of
   our energy is still inside: could someone use us again one day? No glow. Sources: NRC (dry cask storage; air cooling; licences). */
S.mwCask = (() => { const s = scene("mwCask", "#9fd3f0", "#e6f6fd"), st = xWhole(s), D = mwDefs();
  s.far = nG(st); xBg(s.far, xGrad([[0, "#7cc4ea"], [.75, "#dff3fb"], [1, "#eefaff"]])); s.sun = mwSun(s.far, 60); s.cl = mwClouds(s.far, 5, 23, {y0: -30, h: 200});
  el("path", {d: "M-700 640 Q-200 520 300 600 T1100 560 T2600 620 V1300 H-700 Z", fill: "#a9d6a0"}, s.far); s.stn = nStation(s.far); tf(s.stn, "translate(1330 640) scale(.42)"); op(s.stn, .8);
  s.mid = nG(st); el("rect", {x: -900, y: 800, width: 3700, height: 700, fill: "#8fcf9f"}, s.mid); s.grass = el("path", {fill: "none", stroke: "#4f9d69", "stroke-width": 5, "stroke-linecap": "round"}, s.mid);
  s.pad = nPad(s.mid, 2300); tf(s.pad, "translate(810 880)"); s.row = [-60, 1330, 1560].map((x, i) => { const c = nCask(s.mid, 430, 190); tf(c, `translate(${x} 830)`); return c; });
  // the gantry crane
  s.gan = nG(s.mid); el("path", xA({d: "M250 830 V70 H1010 V830 H960 V120 H300 V830 Z", fill: "#f4a261", "stroke-width": 7}), s.gan); el("path", {d: "M300 120 L400 220 M960 120 L860 220 M300 500 H250 M1010 500 H960", stroke: INK, "stroke-width": 6}, s.gan);
  s.trol = nG(s.mid); el("rect", xA({x: -70, y: 100, width: 140, height: 56, rx: 12, fill: "#e9c46a", "stroke-width": 6}), s.trol); s.cab = el("path", {stroke: INK, "stroke-width": 8}, s.trol);
  // our cask, cut open: the outer steel shell, the thick concrete, the gap for the air, the sealed steel canister with the fuel inside
  s.ck = nG(s.mid, {transform: "translate(630 830)"}); const H = 560;
  el("rect", xA({x: -200, y: -H, width: 400, height: H, rx: 22, fill: D.steel, "stroke-width": 8}), s.ck); el("rect", {x: -184, y: -H + 16, width: 368, height: H - 32, rx: 12, fill: D.conc, stroke: INK, "stroke-width": 4}, s.ck);
  { const R = mwR(8); for (let i = 0; i < 70; i++) { const side = i % 2 ? 1 : -1; el("circle", {cx: f1(side * (112 + R() * 62)), cy: f1(-H + 30 + R() * (H - 60)), r: f1(2 + R() * 4), fill: "#8f8a7e", opacity: .7}, s.ck); } }
  el("rect", {x: -104, y: -H + 40, width: 208, height: H - 70, rx: 8, fill: "#eaf6fb", stroke: INK, "stroke-width": 4}, s.ck);
  [-1, 1].forEach(sd => { el("rect", {x: sd * 150 - 46, y: -52, width: 92, height: 26, fill: "#eaf6fb", stroke: INK, "stroke-width": 3}, s.ck); el("rect", {x: sd * 150 - 46, y: -H + 44, width: 92, height: 26, fill: "#eaf6fb", stroke: INK, "stroke-width": 3}, s.ck); });
  s.can = nG(s.ck); el("rect", xA({x: -80, y: -430, width: 160, height: 430, rx: 14, fill: D.steel, "stroke-width": 6}), s.can); s.cin = xClip(s.can, ["rect", {x: -62, y: -400, width: 124, height: 370, rx: 8}]); el("rect", {x: -62, y: -400, width: 124, height: 370, fill: "#27323f"}, s.cin);
  for (let i = 0; i < 7; i++) el("rect", {x: -56 + i * 16.5, y: -392, width: 11, height: 354, rx: 4, fill: D.steel, stroke: "#1b2330", "stroke-width": 1.5}, s.cin); [0, .5, 1].forEach(k => el("rect", {x: -62, y: -396 + k * 344, width: 124, height: 12, fill: "#8d99ae"}, s.cin));
  el("rect", xA({x: -86, y: -446, width: 172, height: 26, rx: 8, fill: "#8d99ae", "stroke-width": 5}), s.can);
  s.lid = nG(s.ck); el("rect", xA({x: -214, y: -H - 44, width: 428, height: 56, rx: 16, fill: "#8d99ae", "stroke-width": 7}), s.lid); for (let i = 0; i < 6; i++) el("circle", {cx: -175 + i * 70, cy: -H - 16, r: 9, fill: "#495057", stroke: INK, "stroke-width": 2.5}, s.lid);
  s.air = [0, 1].map(i => ({c: el("path", {fill: "none", stroke: "#4cc9f0", "stroke-width": 9, "stroke-linecap": "round", "stroke-dasharray": "22 18"}, s.ck), w: el("path", {fill: "none", stroke: "#ff9f1c", "stroke-width": 9, "stroke-linecap": "round", "stroke-dasharray": "22 18"}, s.ck),
    h1: el("path", {d: "M-16 -10 L0 8 L16 -10", fill: "none", stroke: "#ff9f1c", "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round"}, s.ck), h0: el("path", {d: "M-10 -16 L8 0 L-10 16", fill: "none", stroke: "#4cc9f0", "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round"}, s.ck)}));
  s.lSt = pLab(s.ck, -260, -60, "thick steel", "#495057", 36); s.lCo = pLab(s.ck, 290, -40, "thick concrete", "#7a7466", 36); s.lCan = pLab(s.ck, -300, 40, "sealed steel canister", "#495057", 30);
  s.lCool = mwLab(s.ck, "cool air in", "#0077b6", 30); s.lWarm = mwLab(s.ck, "warm air out", "#e85d04", 30);
  s.wk = nWorker(s.mid, 290, {col: "#4895ef", skin: "#8d5524"}); s.me = mwMeter(s.mid, "the worker's meter"); s.lQt = mwLab(s.mid, "almost quiet", "#2d6a4f", 36);
  s.q = eQ(s.mid, 130, "#e85d04"); s.en = mwLab(s.mid, "⚡ most of the energy is still inside", "#b08900", 34); s.dry = chip(s.mid, "A DRY CASK", "#1d3557", {fs: 46});
  s.bl = nG(st); s.B = mwBubs(s.bl, 90); s.near = nG(st); s.mo = mwDots(s.near, 26, {sd: 4, r: 5, col: "#fffbe0", ops: [.6, .45, .3]}); s.lens = mwLens(nG(st));
  s.ui = nG(st); s.card = povCard17(s.ui, "📍 THE STORAGE PAD, YEARS LATER");
  s.run = t => { const t0 = SC.mwCask.t0, t1 = SC.mwCask.t1, j6 = xSeg("j6"), ta = j6 ? j6.t0 : t0, tb = mT0("j6a"), tDry = mA("j6a", "dry", .7), tSt = mA("j6b", "steel", .15), tCo = mA("j6b", "concrete", .4), tBk = mA("j6b", "block", .6),
      tAir = mA("j6c", "air", .08), tHe = mA("j6c", "heat", .45), tMe = mA("j6c", "meter", .8), tEn = mA("j6e", "energy", .3), tAg = mA("j6e", "again", .8);
    s.sun.run(t, 150, 60); s.cl.run(t); { let d = ""; for (let i = 0; i < 46; i++) { const x = -160 + i * 44, w = 9 * Math.sin(t * 1.6 + i * .7); d += `M${x} 802 q${f1(w * .5)} -14 ${f1(w)} -26 `; } set(s.grass, "d", d); }
    const wide = ease(ramp(t, tAir - 1.0, tAir + .5)), C = mwCam(t, {amp: .6, z: 1.16 - .22 * wide + .12 * ease(ramp(t, tEn - .3, tEn + 1.5)), cx: lerp(640, 780, wide), cy: lerp(470, 480, wide)});
    mwLay(s.far, C, .3); mwLay(s.mid, C, 1); mwLay(s.near, C, 1.6);
    // the crane: the trolley rolls over our cask, lowers the canister in, lets go; the lid comes down
    const lower = ease(ramp(t, ta + .1, tb - .5)), tx_ = 630, cy = lerp(-640, 0, lower), rel = ramp(t, tb - .4, tb + .8), lid = ease(ramp(t, tb - .2, tb + 1.3));
    tf(s.trol, `translate(${tx_} 0)`); const hk = lerp(830 - 446 + cy - 20, 200, ease(rel)); set(s.cab, "d", `M0 150 V${f1(hk)} M-18 ${f1(hk)} H18`); tf(s.can, `translate(0 ${f1(-26 + cy)})`);
    tf(s.lid, `translate(0 ${f1(lerp(-360, 0, lid) + (lid > .99 ? 0 : 3 * Math.sin(t * 5)))})`); op(s.lid, ramp(t, tb - .4, tb - .1));
    // the air: cool air in at the bottom vents, warm air up the gap and out at the top
    s.air.forEach((a, i) => { const sd = i ? 1 : -1; set(a.c, "d", `M${sd * 330} -39 H${sd * 124}`); set(a.c, "stroke-dashoffset", f1(sd * -t * 70 * (i ? -1 : 1) * -1)); set(a.w, "d", `M${sd * 118} -60 V${-H + 60} H${sd * 250} V${-H - 30}`); set(a.w, "stroke-dashoffset", f1(-t * 90));
      tf(a.h1, `translate(${sd * 250} ${f1(-H - 44 - 6 * Math.sin(t * 5))}) rotate(180)`); tf(a.h0, `translate(${f1(sd * (232 - 8 * Math.sin(t * 5)))} -39) rotate(${i ? 180 : 0})`); const k = ramp(t, tAir - .1, tAir + .4); [a.c, a.w, a.h1, a.h0].forEach(e => op(e, k)); });
    tf(s.lSt, `translate(-192 ${f1(-250 + 2 * Math.sin(t * 2))})`); op(s.lSt, on(t, tSt, tAir - .4, .25)); tf(s.lCo, `translate(150 ${f1(-330 + 2 * Math.sin(t * 2 + 1))})`); op(s.lCo, on(t, tCo, tAir - .4, .25)); tf(s.lCan, `translate(-70 ${f1(-120 + 2 * Math.sin(t * 2 + 2))})`); op(s.lCan, on(t, tb + .6, tSt - .2, .25));
    mwPopB(s.lCool, -310, -110, t, tAir + .2, tEn - .3); mwPopB(s.lWarm, 330, -H - 110, t, tHe - .2, tEn - .3);
    tf(s.wk, `translate(1130 ${f1(832 - 1.5 * Math.abs(Math.sin(t * 1.1)))}) scale(-1 1)`); tf(s.wk.arm, `translate(0 -210) rotate(${f1(-62 + 5 * Math.sin(t * .9))})`);
    tf(s.me, `translate(${f1(1130 + 4 * Math.sin(t))} ${f1(330 + 5 * Math.sin(t * 1.3))}) scale(${(.85 * Math.max(0, pop(t, tMe - .5))).toFixed(3)})`); op(s.me, t > tMe - .55 ? 1 : 0); s.me.set(t, .07); mwPopB(s.lQt, 1370, 360, t, tMe + .5, tEn - .2);
    eQRun(s.q, 365, 330, t, tAg - .2); op(s.q, t > tAg - .25 ? 1 : 0); mwPopB(s.en, 630, 150, t, tEn, 1e9); mwPopB(s.dry, 630, 150, t, tDry, tSt - .3);
    s.mo.run(t, q => { const u = ((q.a + t * .02 * (.5 + q.c)) % 1 + 1) % 1; return [-150 + u * 1950, 100 + q.b * 800 + 30 * Math.sin(t * .7 + q.d * 9), .8 + q.c]; });
    mwBubRun(s.B, t, {basil: [120, 640], momo: [140, 250], pip: [1400, 570]}); s.lens.run(t, {op: .6});
    tf(s.card, `translate(780 75) scale(${Math.max(0, pop(t, ta + .3)).toFixed(3)})`); op(s.card, on(t, ta + .3, tDry - .5, .3)); };
  return s; })();

/* ======================================================================================================================
   lastQ (last, basilA, pipA, momoA): last time's question (EP23's Think about it), at full size. Heart asks it beside a used fuel rod and
   a gauge that says lots of energy is left. Basil's guess: all used up, like a dead battery. Pip tests the guess against the question
   itself: lots of energy is still inside, so it can't be empty. Momo: then maybe something gets in the way, so the reactor can't use it:
   and what we can't use, we call waste. (The journey tests her idea; Pip gives the full answer back at the bin.) */
S.lastQ = (() => { const s = scene("lastQ", "#3a0ca3", "#7209b7"), st = xWhole(s);
  s.A = nG(st); xBg(s.A, xGrad([[0, "#3a0ca3"], [1, "#7209b7"]])); s.st = mwDots(s.A, 50, {sd: 3, r: 5, col: "#ffffff", ops: [.5, .35, .2]});
  s.c1 = chip(s.A, "⏪ LAST TIME'S QUESTION", "#06d6a0", {fs: 44, ink: INK}); s.c2 = chip(s.A, "Why do we call used fuel “waste”?", "#f72585", {fs: 54});
  s.rod = nRod(s.A, 560, 96, {cut: [-150, 150]}); s.ga = nG(s.A); el("rect", xA({x: -60, y: -330, width: 120, height: 330, rx: 22, fill: "#ffffff", "stroke-width": 7}), s.ga); el("rect", xA({x: -24, y: -350, width: 48, height: 24, rx: 8, fill: "#adb5bd", "stroke-width": 5}), s.ga);
  s.gf = el("rect", {x: -48, y: -300, width: 96, height: 288, rx: 14, fill: xGrad([[0, "#ffe14d"], [1, "#ff9f1c"]])}, s.ga); s.lE = mwLab(s.A, "⚡ lots of energy left inside", "#b08900", 38); s.lR = mwLab(s.A, "used fuel", INK, 38);
  const batt = (d, k) => { const g = nG(d); el("rect", xA({x: -70, y: -150, width: 140, height: 300, rx: 22, fill: "#ffffff", "stroke-width": 7}), g); el("rect", xA({x: -26, y: -172, width: 52, height: 26, rx: 8, fill: "#adb5bd", "stroke-width": 5}), g);
    g.f = el("rect", {x: -56, y: 136 - 272 * k, width: 112, height: 272 * k, rx: 12, fill: k > .5 ? "#ffbe0b" : "#e63946"}, g); return g; };
  s.cuB = xCU(st, "basil", "#ffe8c2", "#ffd6a5", d => { s.bb = batt(d, .04); s.lb = mwLab(d, "all used up?", "#e85d04", 46); s.lb2 = mwLab(d, "empty, like a dead battery", "#495057", 36); });
  s.cuP = xCU(st, "pip", "#cfe8f7", "#e8f4fb", d => { s.pb = batt(d, .9); s.qc = eNote(d, ["“…still has LOTS of", "energy left inside.”"], "#3a0ca3", 44); s.stW = nG(d); s.stp = xRubber(s.stW, "NOT EMPTY!", "#2d6a4f", 60); });
  s.cuM = xCU(st, "momo", "#e9f5db", "#d8f3dc", d => { s.mp = nPellet(d, 170); s.mq = eQ(d, 150, "#e85d04"); s.lm = mwLab(d, "something in the way?", "#7b2cbf", 44); s.lm2 = mwLab(d, "can't use it → “waste”?", "#d00000", 42); s.lm3 = chip(d, "🔍 LET'S TEST IT!", "#2d6a4f", {fs: 44}); });
  s.run = t => { const t0 = SC.lastQ.t0, tA1 = mT1("last") + .3, tEn = mA("last", "energy", .4), tWhy = mA("last", "why", .6);
    xVis(s.A, t < tA1); if (t < tA1) { s.st.run(t, q => [-150 + q.a * 1900, -60 + q.b * 1080, .6 + .5 * Math.sin(t * 2 + q.c * 9)]);
      mwPop(s.c1, 620, 70, t, t0 + .2); mwPop(s.c2, 620, 180, t, tWhy - .1); tf(s.rod, `translate(${f1(430 + 4 * Math.sin(t * .8))} ${f1(580 + 6 * Math.sin(t * 1.2))}) rotate(${f1(1.5 * Math.sin(t * .9))}) scale(${Math.max(0, pop(t, t0 + .5)).toFixed(3)})`);
      tf(s.ga, `translate(${f1(900 + 3 * Math.sin(t))} ${f1(800 + 4 * Math.sin(t * 1.3))}) scale(${Math.max(0, pop(t, tEn - .3)).toFixed(3)})`); const k = .88 * ease(ramp(t, tEn, tEn + 1.2)) + .015 * Math.sin(t * 5); set(s.gf, "y", f1(-12 - 300 * k)); set(s.gf, "height", f1(Math.max(1, 300 * k)));
      mwPop(s.lE, 1020, 420, t, tEn + .4); mwPop(s.lR, 430, 880, t, t0 + .9); }
    if (xCUrun(s.cuB, "basilA", t)) { const a = mA("basilA", "used", .3), b = mA("basilA", "empty", .55); tf(s.bb, `translate(${f1(1180 + 4 * Math.sin(t))} ${f1(560 + 6 * Math.sin(t * 1.5))}) rotate(${f1(-8 + 3 * Math.sin(t * 1.2))})`); set(s.bb.f, "opacity", .5 + .5 * Math.sin(t * 6));
      tf(s.lb, `translate(1180 ${f1(250 + 3 * Math.sin(t * 2))}) scale(${Math.max(0, pop(t, a)).toFixed(3)})`); op(s.lb, t > a - .05 ? 1 : 0); tf(s.lb2, `translate(1180 ${f1(860 + 3 * Math.sin(t * 2 + 1))}) scale(${Math.max(0, pop(t, b)).toFixed(3)})`); op(s.lb2, t > b - .05 ? 1 : 0); }
    if (xCUrun(s.cuP, "pipA", t)) { const a = mA("pipA", "lots", .3), b = mA("pipA", "can't", .75); tf(s.pb, `translate(${f1(960 + 4 * Math.sin(t))} ${f1(640 + 6 * Math.sin(t * 1.5))}) scale(.9)`); set(s.pb.f, "opacity", .85 + .15 * Math.sin(t * 5));
      tf(s.qc, `translate(${f1(1180 + 3 * Math.sin(t * .9))} ${f1(280 + 5 * Math.sin(t * 1.3))}) scale(${(.95 * Math.max(0, pop(t, a - .3))).toFixed(3)})`); op(s.qc, t > a - .35 ? 1 : 0); tf(s.stW, `translate(1280 660) scale(${(1 + .03 * Math.sin(t * 5)).toFixed(3)})`); xStampRun(s.stp, 0, 0, t, b, -6); }
    if (xCUrun(s.cuM, "momoA", t)) { const a = mA("momoA", "way", .3), b = mA("momoA", "waste", .9), c = mA("momoA", "use", .55); tf(s.mp, `translate(${f1(1180 + 4 * Math.sin(t))} ${f1(560 + 7 * Math.sin(t * 1.4))}) rotate(${f1(3 * Math.sin(t))})`); eQRun(s.mq, 1380, 470, t, a - .5);
      tf(s.lm, `translate(1180 ${f1(300 + 3 * Math.sin(t * 2))}) scale(${Math.max(0, pop(t, a)).toFixed(3)})`); op(s.lm, t > a - .05 ? 1 : 0); tf(s.lm2, `translate(1180 ${f1(800 + 3 * Math.sin(t * 2 + 1))}) scale(${Math.max(0, pop(t, c)).toFixed(3)})`); op(s.lm2, t > c - .05 ? 1 : 0);
      tf(s.lm3, `translate(1180 ${f1(180 + 3 * Math.sin(t * 2.4))}) scale(${Math.max(0, pop(t, b)).toFixed(3)})`); op(s.lm3, t > b - .05 ? 1 : 0); } };
  return s; })();

/* ======================================================================================================================
   THINK ABOUT IT (think), v2: the question EP25 (Christmas) answers. Two windows on the same day, 25 December: Singapore (a turning Sun, a
   swaying palm, heat lines) and New York (a grey sky, the city's towers with lit windows, falling snow). No answer is given.
   18 Dec 2026 (the checker): "it's cold, and it can even snow": a few light flakes drifting down and a bare grey street, no snow on the
   ground (NOAA: a white Christmas in New York City is about 1 year in 10). */
S.think = (() => { const s = scene("think", "#3a0ca3", "#7209b7"), st = xWhole(s), D = mwDefs();
  s.A = nG(st); xBg(s.A, xGrad([[0, "#3a0ca3"], [1, "#7209b7"]])); s.title = xT(s.A, 0, 0, "🤔 Think about it!", 92, "#ffe14d");
  const win = (x, c1, c2) => { const g = nG(s.A, {transform: `translate(${x} 500)`}); el("rect", xA({x: -330, y: -290, width: 660, height: 580, rx: 34, fill: "#fff", "stroke-width": 9, filter: "url(#sh)"}), g); const c = xClip(g, ["rect", {x: -316, y: -276, width: 632, height: 552, rx: 24}]);
    el("rect", {x: -316, y: -276, width: 632, height: 552, fill: xGrad([[0, c1], [1, c2]])}, c); g.c = c; return g; };
  s.sg = win(410, "#56c1f0", "#fdf3c4"); { const c = s.sg.c; s.sun = mwSun(c, 54); el("rect", {x: -316, y: 150, width: 632, height: 130, fill: "#f4d58d"}, c); el("rect", {x: -316, y: 110, width: 632, height: 50, fill: "#2a9fd6"}, c); s.wv = el("path", {fill: "none", stroke: "#fff", "stroke-width": 5, opacity: .7}, c);
    s.palm = nG(c, {transform: "translate(150 190)"}); el("path", {d: "M0 0 Q-24 -150 14 -300", fill: "none", stroke: "#8a5a33", "stroke-width": 26, "stroke-linecap": "round"}, s.palm); s.fr = [-150, -110, -60, -10, 40, 80].map(a => { const f = nG(s.palm, {}); el("path", {d: "M0 0 Q90 -50 190 10 Q90 -10 0 0 Z", fill: "#2d9d5c", stroke: "#1b6b3c", "stroke-width": 4, "stroke-linejoin": "round"}, f); f.a = a; return f; });
    s.ht = mwHeat(c, 4, "#ff9f1c"); }
  s.ny = win(1110, "#6c7a89", "#cfd8e3"); { const c = s.ny.c; s.tw = []; [[-290, 300, 110], [-170, 420, 130], [-30, 350, 100], [80, 480, 120], [210, 330, 110]].forEach(([x, h, w], i) => { el("rect", {x, y: 276 - h, width: w, height: h, fill: ["#3d4a5c", "#2f3b4c", "#46546a", "#27313f", "#3a4657"][i], stroke: INK, "stroke-width": 4}, c);
      if (i === 3) el("path", {d: `M${x + w / 2 - 14} ${276 - h} L${x + w / 2} ${276 - h - 80} L${x + w / 2 + 14} ${276 - h} Z`, fill: "#27313f", stroke: INK, "stroke-width": 4}, c);
      for (let r = 0; r < Math.floor(h / 44) - 1; r++) for (let q = 0; q < 3; q++) s.tw.push(el("rect", {x: x + 14 + q * (w - 28) / 3, y: 276 - h + 22 + r * 44, width: (w - 28) / 3 - 10, height: 22, rx: 3, fill: "#ffd166"}, c)); });
    el("path", {d: "M-316 250 Q-100 244 60 248 T316 246 V280 H-316 Z", fill: "#8d99ae"}, c); el("path", {d: "M-316 258 H316", stroke: "#adb5bd", "stroke-width": 3, "stroke-dasharray": "40 30"}, c);
    s.snow = mwDots(c, 26, {sd: 6, r: 3.4, col: "#ffffff", ops: [.95, .8, .6]}); }
  s.lS = chip(s.A, "🇸🇬 SINGAPORE · 25 DECEMBER: HOT", "#e85d04", {fs: 34}); s.lN = chip(s.A, "🇺🇸 NEW YORK · 25 DECEMBER: COLD", "#1d3557", {fs: 34}); s.why = eQ(s.A, 190, "#ffd60a"); s.ans = chip(s.A, "Answer next time!", "#f72585", {fs: 54});
  s.run = t => { const a = (w, f) => xW("think", w, f), t0 = SC.think.t0, tS = a("singapore", .3), tN = a("new", .55), tW = a("why", .75), tA = a("answer", .85);
    xVis(s.A, true); popAt(s.title, 760, 90, t, t0 - .2);
    tf(s.sg, `translate(${f1(410 + 3 * Math.sin(t * .8))} ${f1(500 + 4 * Math.sin(t * 1.1))}) scale(${(.95 * Math.max(0, pop(t, tS - .5))).toFixed(3)})`); tf(s.ny, `translate(${f1(1110 + 3 * Math.sin(t * .8 + 2))} ${f1(500 + 4 * Math.sin(t * 1.1 + 1))}) scale(${(.95 * Math.max(0, pop(t, tN - .4))).toFixed(3)})`);
    s.sun.run(t, -170, -150); { let d = ""; for (let x = -316; x <= 316; x += 40) d += (x === -316 ? "M" : "L") + x + " " + f1(128 + 5 * Math.sin(x * .03 + t * 2)); set(s.wv, "d", d); }
    s.fr.forEach((f, i) => tf(f, `translate(14 -300) rotate(${f1(f.a + 5 * Math.sin(t * 1.3 + i))})`)); s.ht.run(t, .7, [-250, -120, -20, 60], 150, 120);
    s.tw.forEach((e, i) => op(e, Math.sin(i * 12.9898) * 43758.5453 % 1 > -.4 ? .55 + .45 * Math.sin(t * (.6 + (i % 5) * .2) + i) : .15));
    s.snow.run(t, q => { const u = ((q.a + t * .06 * (.5 + q.c)) % 1 + 1) % 1; return [-316 + q.b * 660 + 26 * Math.sin(t * (.5 + q.c) + q.d * 9) - u * 30, -290 + u * 560, (.6 + .7 * q.c) * Math.min(1, (1 - u) * 8)]; });
    mwPop(s.lS, 410, 850, t, a("hot", .4)); mwPop(s.lN, 1110, 850, t, a("cold", .65)); eQRun(s.why, 760, 430, t, tW); op(s.why, t > tW - .05 ? 1 : 0); mwPop(s.ans, 760, 190, t, tA - .2); };
  return s; })();

/* ======================================================================================================================
   v1's full-size scenes, re-cut for the v2 script (their drawings are kept; who says what, and when each thing shows, is new). */
/* coldOpen: no energy bar (the buddies find that out themselves), and Basil's guess is not crossed out yet: he checks it himself in the rod */
(function () { const s = S.coldOpen, R0 = s.run; s.guess = null;
  s.run = t => { R0(t); op(s.bar, 0); op(s.goo, 0); if (!s.guess) { s.guess = nG(s.goo.parentNode); s.gl = mwLab(s.guess, "glowing green goo?", "#6c757d", 50); s.gq = eQ(s.guess, 170, "#e85d04"); }
    const sg = xSeg("basil1"); if (sg) { const a = xW("basil1", "goo", .5); tf(s.gl, `translate(1230 ${f1(300 + 5 * Math.sin(t * 2))}) scale(${Math.max(0, pop(t, a)).toFixed(3)})`); op(s.gl, t > a - .05 ? 1 : 0); eQRun(s.gq, 1230, 520, t, a + .4); op(s.gq, t > a + .35 ? 1 : 0); } }; })();

/* bin (pip1, momo1): back at full size. Pip gives the answer to last time's question in his own words (the pellet, clogged with leftover
   bits; a sealed cask); Momo sees what is still inside it (the energy bar, more than 90 %) and asks the next question: recycle it? */
S.bin = (() => { const s = scene("bin", "#f8f9fa", "#e9ecef"), st = xWhole(s);
  s.A = nG(st); nShop(s.A); s.binA = nBin(s.A); s.kid = xKidN(s.A); s.bud = ["pip", "momo", "basil"].map(w => xBud(s.A, w));
  s.cuP = xCU(st, "pip", "#a8dadc", "#e0fbfc", d => { s.pp = nPellet(d, 150); s.bits = [0, 1, 2, 3].map(i => mwBit(d, 22, 30 + i)); s.l1 = mwLab(d, "the reactor can't use it any more", "#d00000", 38);
    s.ck = nCask(d, 300, 130); s.l2 = mwLab(d, "locked away safely", "#2d6a4f", 40); s.w = xT(d, 0, 0, "“waste”", 84, "#7b2cbf"); });
  s.cuM = xCU(st, "momo", "#ffd6a5", "#fdffb6", d => { s.rodM = nRod(d, 420, 64, {cut: [-120, 120]}); s.barM = nBar(d, 360, 90); s.l3 = mwLab(d, "most of its energy is still inside", "#b08900", 36); s.rec = emo(d, 0, 0, 170, "♻️"); s.qM = eQ(d, 170, "#e85d04"); });
  s.run = t => { tf(s.binA, "translate(1180 880) scale(.95)"); tf(s.kid, "translate(880 880) scale(.8)"); xBodyLife(s.kid, t); s.bud.forEach((b, i) => xShow(b, [200, 420, 640][i], 900, 330, "sit", t));
    if (xCUrun(s.cuP, "pip1", t)) { const a = (w, f) => xW("pip1", w, f), tW = a("waste", .3), tU = a("use", .5), tL = a("locked", .8);
      tf(s.w, `translate(1200 ${f1(170 + 4 * Math.sin(t * 2))}) scale(${Math.max(0, pop(t, tW)).toFixed(3)})`); op(s.w, t > tW - .05 ? 1 : 0);
      tf(s.pp, `translate(${f1(1010 + 4 * Math.sin(t))} ${f1(470 + 6 * Math.sin(t * 1.4))}) rotate(${f1(3 * Math.sin(t * .9))})`); s.bits.forEach((b, i) => { const an = t * (.8 + i * .2) + i * 1.6; tf(b, `translate(${f1(1010 + 120 * Math.cos(an))} ${f1(470 + 110 * Math.sin(an))}) rotate(${f1(t * 40)}) scale(${Math.max(0, pop(t, tU - .2 + i * .1)).toFixed(3)})`); op(b, t > tU - .25 ? 1 : 0); });
      tf(s.l1, `translate(1100 ${f1(690 + 3 * Math.sin(t * 2.2))}) scale(${Math.max(0, pop(t, tU)).toFixed(3)})`); op(s.l1, t > tU - .05 ? 1 : 0);
      tf(s.ck, `translate(1400 ${f1(620 + 3 * Math.sin(t * 1.3))}) scale(${Math.max(0, pop(t, tL - .2)).toFixed(3)})`); tf(s.ck.lid, `translate(0 ${f1(-60 * (1 - ease(ramp(t, tL, tL + .6))))})`); tf(s.l2, `translate(1300 ${f1(800 + 3 * Math.sin(t * 2))}) scale(${Math.max(0, pop(t, tL + .3)).toFixed(3)})`); op(s.l2, t > tL + .25 ? 1 : 0); }
    if (xCUrun(s.cuM, "momo1", t)) { const a = (w, f) => xW("momo1", w, f), tE = a("energy", .3), tR = a("recycle", .8);
      tf(s.rodM, `translate(${f1(1010 + 4 * Math.sin(t))} ${f1(430 + 6 * Math.sin(t * 1.3))}) rotate(${f1(2 * Math.sin(t))})`); tf(s.barM, `translate(1240 ${f1(620 + 4 * Math.sin(t * 1.5))}) scale(${Math.max(0, pop(t, tE - .3)).toFixed(3)})`); s.barM.k(.93 * ease(ramp(t, tE - .2, tE + .9)) + .01 * Math.sin(t * 5));
      tf(s.l3, `translate(1130 ${f1(760 + 3 * Math.sin(t * 2))}) scale(${Math.max(0, pop(t, tE)).toFixed(3)})`); op(s.l3, t > tE - .05 ? 1 : 0);
      tf(s.rec, `translate(1440 330) rotate(${f1(t * 60)}) scale(${Math.max(0, pop(t, tR - .2)).toFixed(3)})`); eQRun(s.qM, 1440, 130, t, tR + .2); op(s.qM, t > tR + .15 ? 1 : 0); } };
  return s; })();

/* worldUS (us1): the real US map ("no recycling for power stations today") -> on "stores" rows of dry casks on their pads under a
   turning Sun and drifting clouds, a worker with a quiet meter: "more than 90,000 tonnes" (US Department of Energy, 2022). */
S.worldUS = (() => { const s = scene("worldUS", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO24.US;
  s.A = nG(st); s.camA = nG(s.A); g19Map(s.camA, M, {main: "usa", mainCol: "#ffd166", land: "#d8f3dc", lines: "states"}); s.lbl = g19Label(s.A, "📍 USA", "#3a86ff", 54);
  s.no = nG(s.A); el("rect", xA({x: -250, y: -120, width: 500, height: 240, rx: 30, fill: "#fff", "stroke-width": 7, filter: "url(#sh)"}), s.no); s.rc = emo(s.no, -120, 0, 130, "♻️"); s.cross = el("path", {d: "M-190 -70 L-50 70 M-50 -70 L-190 70", stroke: "#d62828", "stroke-width": 16, "stroke-linecap": "round"}, s.no); xT(s.no, 100, -6, "not today", 44, "#d62828", {class: ""}); xT(s.no, 100, 44, "(power stations)", 26, "#6c757d", {class: ""});
  s.C = nG(st); s.camC = nG(s.C); eBg(s.camC, "#bde0fe", "#e0fbfc"); s.sun = mwSun(s.camC, 56); s.cl = mwClouds(s.camC, 4, 9, {y0: 0, h: 160}); el("rect", {x: -700, y: 640, width: 3300, height: 900, fill: "#b7e4c7"}, s.camC);
  s.stn = nStation(s.camC); tf(s.stn, "translate(1350 640) scale(.4)");
  s.pads = [1, 0].map(i => { const g = nG(s.camC); nPad(g, 1500); g.i = i; g.cks = []; for (let k = 0; k < 8; k++) { const c = nCask(g, 300 - i * 60, 120 - i * 20); tf(c, `translate(${-610 + k * 175} -20)`); g.cks.push(c); } return g; });
  /* 18 Dec 2026 (checker, round 2): the card is three short lines (it ran under the key-word shelf); the second US visit is folded in
     here: Basil's "It stopped in the 1970s and early 1980s" stamps STOPPED by the sign (usB), and Momo reads the 2026 news on the map,
     the places being explored outlined, each with a "?" (usM: panel F, as the cut con3 had it) */
  s.wk = nWorker(s.camC, 230); s.me = mwMeter(s.camC, ""); s.today = chip(s.C, "TODAY: STORED", "#3a86ff", {fs: 52}); s.n90 = eNote(s.C, ["more than 90,000 tonnes", "mostly at the power stations", "US Department of Energy"], "#3a86ff", 50);
  s.stop = xRubber(s.A, "STOPPED", "#d62828", 64); s.spL = g19Label(s.A, "1970s–early 1980s", "#d62828", 40);
  s.F = nG(st); s.camF = nG(s.F); g19Map(s.camF, M, {main: "usa", mainCol: "#e9ecef", land: "#f8f9fa", lines: "states"});
  s.mou = el("path", {d: M.mou, fill: "#ffd166", stroke: "#e85d04", "stroke-width": 6, "stroke-linejoin": "round"}, s.camF); s.qs = M.mouLab.map(() => eQ(s.camF, 90, "#e85d04"));
  s.cardF = povCard17(s.F, "US DEPARTMENT OF ENERGY · 2026"); s.y26 = chip(s.F, "2026: EXPLORING PLACES", "#3a86ff", {fs: 50});
  s.bB = xBud(s.A, "basil"); s.bP = xBud(s.C, "pip"); s.bM = xBud(s.F, "momo");
  // v3: Heart asks and points at the sign (us1); Basil reads it and sees the casks (usB); Pip reads the card (usP); Momo reads the news (usM)
  s.run = t => { const a = (w, f) => xW("us1", w, f), b = (w, f) => xW("usB", w, f), p = (w, f) => xW("usP", w, f), m = (w, f) => xW("usM", w, f), t0 = SC.worldUS.t0, tC = b("stays", .5) - .2, tN = a("sign", .4), tF = mT0("usM") - .15;
    xVis(s.A, t < tC); xVis(s.C, t >= tC && t < tF); xVis(s.F, t >= tF); eCam(s.camA, t, [[t0, 810, 480, 1], [tC, 780, 470, 1.12]]); popAt(s.lbl, 1100, 420, t, t0 + .1);
    tf(s.no, `translate(${f1(420 + 4 * Math.sin(t))} ${f1(780 + 5 * Math.sin(t * 1.4))}) scale(${Math.max(0, pop(t, tN)).toFixed(3)})`); op(s.no, t > tN - .05 ? 1 : 0); tf(s.rc, `rotate(${f1(8 * Math.sin(t * 2))} -120 0)`); op(s.cross, ramp(t, tN + .3, tN + .5));
    xStampRun(s.stop, 900, 640, t, b("stopped", .3), -6); popAt(s.spL, 900, 750, t, b("nineteen", .5));
    eCam(s.camC, t, [[tC, 810, 480, 1.14], [tC + 7, 810, 520, 1]]); s.sun.run(t, 220, 130); s.cl.run(t);
    s.pads.forEach(g => { tf(g, `translate(880 ${g.i ? 700 : 900}) scale(${g.i ? .8 : .92})`); g.cks.forEach((c, k) => { const x = tC + .1 + k * .08 + g.i * .3; tf(c, `translate(${-610 + k * 175} ${f1(-20 - 40 * (1 - ease(ramp(t, x, x + .35))))})`); op(c, ramp(t, x, x + .15)); }); });
    { const dx = mwWorkerLife(s.wk, t, 3, 230, 16), mv = ramp(t, tC + .5, tC + .8) * (1 - ramp(t, tC + 2.7, tC + 3)), ph = Math.sin((t - tC) * 9);   // walks in (legs swing), then breathes, steps and reads the meter
      if (mv > 0) { tf(s.wk.legF, `rotate(${(20 * ph * mv).toFixed(2)} 0 -110)`); tf(s.wk.legB, `rotate(${(-20 * ph * mv).toFixed(2)} 0 -110)`); }
      tf(s.wk, `translate(${f1(1440 - 60 * ease(ramp(t, tC + .5, tC + 3)))} ${f1(905 - 5 * mv * Math.abs(ph))}) scale(-1 1) translate(${f1(dx)} 0)`); }
    tf(s.me, `translate(1420 ${f1(560 + 4 * Math.sin(t * 1.3))}) scale(.6)`); s.me.set(t, .07);
    popAt(s.today, 810, 110, t, tC + .1); popAt(s.n90, 700, 290, t, p("card", .4) - .1, .82);
    eCam(s.camF, t, [[tF, 810, 480, 1], [tF + 7, 810, 500, 1.1]]); op(s.mou, ramp(t, tF + .3, tF + .8) * (.8 + .2 * Math.sin(t * 3)));
    s.qs.forEach((q, i) => eQRun(q, M.mouLab[i][0], M.mouLab[i][1] + 30, t, m("places", .5) + i * .15)); popAt(s.y26, 810, 110, t, m("exploring", .4)); pCard(s.cardF, t, m("department", .4), 1e9, 200);
    xShow(s.bB, 1470, 945, 290 * Math.max(0, pop(t, t0 + .4)) + .01, xPz("usB", t), t, {flip: true}); xShow(s.bP, 130, 950, 270 * Math.max(0, pop(t, tC + .3)) + .01, xPz("usP", t), t, {});
    xShow(s.bM, 150, 950, 280 * Math.max(0, pop(t, tF + .2)) + .01, xPz("usM", t), t, {}); };
  return s; })();

/* problems (con1; conB, conP, conM; con2): Heart shows three clues and asks; each buddy reads one. Basil: the taller stack of coins
   (recycled fuel costs more). Pip: the label on the vault says PLUTONIUM (fuel, but could also be used for weapons: guarded). Momo: a
   sealed drum of leftover bits is still there. Each heading shows only after its buddy has said it. con2: v1's timeline and map. */
(function () { const s = S.problems, M = GEO24.US, st = s.A.parentNode;
  s.I = nG(st); eBg(s.I, "#fff3c4", "#ffe8a3"); s.ih = chip(s.I, "🔎 THREE CLUES", "#3a0ca3", {fs: 56});
  s.ic = [["💰", "#ffe8a3"], ["🏷️", "#cfe2f3"], ["🛢️", "#d8f3dc"]].map(([e, c], i) => { const g = nG(s.I); el("rect", xA({x: -180, y: -220, width: 360, height: 440, rx: 34, fill: c, "stroke-width": 7, filter: "url(#sh)"}), g); emo(g, 0, -20, 190, e); xT(g, 0, 170, "clue " + (i + 1), 46, INK, {class: ""});
    /* 18 Dec (checker: blank frame before "three"): the clues wait face down from the start, then turn over on "three" */
    g.bk = nG(g); el("rect", xA({x: -180, y: -220, width: 360, height: 440, rx: 34, fill: "#5a189a", "stroke-width": 7}), g.bk); el("rect", {x: -148, y: -188, width: 296, height: 376, rx: 22, fill: "none", stroke: "#c77dff", "stroke-width": 6, "stroke-dasharray": "18 12"}, g.bk); xT(g.bk, 0, 70, "?", 210, "#fff", {class: ""});
    g.q = eQ(g, 90, "#e85d04"); return g; });
  s.plate = nG(s.camB); el("rect", xA({x: -210, y: -70, width: 420, height: 140, rx: 16, fill: "#ffd60a", "stroke-width": 7, filter: "url(#sh)"}), s.plate); xT(s.plate, 0, -6, "PLUTONIUM", 54, INK, {class: ""}); xT(s.plate, 0, 44, "can make new fuel", 30, "#495057", {class: ""});
  s.lW = mwLab(s.camB, "could also be used for weapons → guarded", "#d00000", 34); s.lN.textContent; s.bB = xBud(s.A, "basil"); s.bP = xBud(s.B, "pip"); s.bM = xBud(s.C, "momo");
  s.gB = mwGlint(s.camA, 40); s.hz = mwHeat(s.camC, 3, "#adb5bd");
  s.bB2 = xBud(s.E, "basil"); s.bP2 = xBud(s.F, "pip"); s.bPI = xBud(s.I, "pip");   // v3: Pip waits beside the clues while Heart praises his question
  // v3: Heart points at the timeline and asks why (con2); Basil uses the clues and reads the dates (con2B); Heart points at the card (con3); Pip reads it (con3P)
  s.run = t => { const b = (w, f) => xW("con2", w, f), c = (w, f) => xW("con2B", w, f), d = (w, f) => xW("con3", w, f), e = (w, f) => xW("con3P", w, f),
      t0 = SC.problems.t0, tA = mT0("conB") - .3, tB = mT0("conP") - .3, tC = mT0("conM") - .3, tE = mT0("con2") - .4, tF = mT0("con3") - .15;
    xVis(s.I, t < tA); if (t < tA) xShow(s.bPI, 1500, 945, 270 * Math.max(0, pop(t, t0 - .7)) + .01, t < xW("con1", "three", .45) ? "cheer" : "thinking", t, {flip: true});
    xVis(s.A, xIn(t, tA, tB)); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tE)); xVis(s.E, xIn(t, tE, tF)); xVis(s.F, t >= tF);
    if (t < tA) { popAt(s.ih, 810, 110, t, t0 - .75); s.ic.forEach((g, i) => { const a = xW("con1", "three", .45) + i * .25, a0 = t0 - .7 + i * .08,   /* the title, clues and Pip are in place as the scene fades in (no empty frame) */ u = ramp(t, a - .22, a + .22), k = Math.max(0, pop(t, a0)), sx = Math.max(.02, Math.abs(Math.cos(Math.PI * u)));
      tf(g, `translate(${290 + i * 440} ${f1(520 + 8 * Math.sin(t * 1.6 + i * 2))}) rotate(${f1(2 * Math.sin(t * 1.1 + i))}) scale(${(k * sx).toFixed(3)} ${k.toFixed(3)})`); op(g, t > a0 - .05 ? 1 : 0); op(g.bk, u < .5 ? 1 : 0); eQRun(g.q, 120, -160, t, xW("con1", "what", .8) + i * .1); op(g.q, t > xW("con1", "what", .8) + i * .1 - .05 ? 1 : 0); }); }
    const aB = (w, f) => xW("conB", w, f), aP = (w, f) => xW("conP", w, f), aM = (w, f) => xW("conM", w, f);
    eCam(s.camA, t, [[tA, 810, 480, 1], [tB, 860, 520, 1.1]]); tf(s.coN, "translate(520 800)"); tf(s.coR, "translate(1150 800)"); s.coN.k(ramp(t, tA + .2, tA + .7)); s.coR.k(ramp(t, tA + .3, aB("taller", .3) + .6));
    popAt(s.lN, 520, 900, t, tA + .3); popAt(s.lR, 1150, 900, t, tA + .4); op(s.gq, 0); popAt(s.hA, 810, 120, t, aB("costs", .65)); mwGlintRun(s.gB, 1150, 800 - 330 + 10 * Math.sin(t * 2), t, 0, ramp(t, tA + 1, tA + 1.3)); xShow(s.bB, 130, 900, 300, "sit", t, {});
    eCam(s.camB, t, [[tB, 760, 500, 1], [tC, 800, 500, 1.1]]); tf(s.vault, "translate(560 540) scale(.9)"); tf(s.vault.wheel, `rotate(${f1((t - tB) * 30)})`); set(s.lamp, "fill", (t * 1.2) % 1 < .5 ? "#2dc653" : "#1b4332");
    tf(s.plate, `translate(${f1(1130 + 3 * Math.sin(t))} ${f1(330 + 5 * Math.sin(t * 1.5))}) rotate(${f1(-3 + 1.5 * Math.sin(t * 1.2))}) scale(${Math.max(0, pop(t, tB + .2)).toFixed(3)})`); mwPop(s.lW, 1090, 560, t, aP("weapons", .7)); popAt(s.hB, 810, 110, t, aP("guarded", .92)); xShow(s.bP, 1260, 930, 290, "sit", t, {flip: true});
    eCam(s.camC, t, [[tC, 810, 480, 1], [tE, 810, 540, 1.1]]); tf(s.padC, "translate(810 820)"); tf(s.drum, `translate(810 ${f1(800 - 2 * Math.abs(Math.sin(t * 2)))}) scale(${(1.25 * Math.max(0, pop(t, tC + .2))).toFixed(3)})`); popAt(s.hC, 810, 120, t, aM("all", .75)); popAt(s.lC, 810, 920, t, aM("away", .95)); s.hz.run(t, .5, [760, 810, 860], 390, 90); xShow(s.bM, 300, 900, 300, "sit", t, {});
    eCam(s.camE, t, [[tE, 700, 520, 1], [tF, 1000, 520, 1]]); { const cxE = lerp(700, 1000, ease(clamp((t - tE) / Math.max(.01, tF - tE)))); op(s.ticks[3], SHORT ? 1 : clamp((cxE - 945) / 25)); } tf(s.recE, `translate(950 ${f1(560 + 4 * Math.sin(t * 2))}) scale(${Math.max(0, pop(t, tE + .2)).toFixed(3)})`); xStampRun(s.stop, 1000, 380, t, b("stopped", .3), -8); op(s.tintE, ease(ramp(t, b("stopped", .3), b("stopped", .3) + .8)));
    set(s.span, "width", 650 * ease(ramp(t, c("nineteen", .5), c("eighties", .75)))); op(s.span, ramp(t, c("nineteen", .5) - .1, c("nineteen", .5)));
    s.why.forEach((g, i) => popAt(g, 520 + i * 520, 140, t, c(["cost", "plutonium"][i], .3 + i * .1))); popAt(s.spL, 1050, 820, t, c("early", .7));
    xShow(s.bB2, 1500, 950, 270 * Math.max(0, pop(t, tE + .3)) + .01, xPz("con2B", t), t, {flip: true}); xShow(s.bP2, 120, 955, 270 * Math.max(0, pop(t, tF + .3)) + .01, xPz("con3P", t), t, {});
    eCam(s.camF, t, [[tF, 810, 480, 1], [tF + 7, 810, 500, 1.1]]); op(s.mou, ramp(t, tF + .3, tF + .8) * (.8 + .2 * Math.sin(t * 3)));
    s.qs.forEach((q, i) => eQRun(q, M.mouLab[i][0], M.mouLab[i][1] + 30, t, e("places", .5) + i * .15)); popAt(s.y26, 810, 110, t, e("exploring", .4)); pCard(s.cardF, t, d("card", .4), 1e9, 740); }; })();

/* scale (momo2; open, openB, openP, openM): the buddies weigh it themselves. Basil's side: use it (so much energy inside). Pip's side:
   store it (cost; plutonium guarded). Momo: both have good reasons: the scale wobbles and settles level. No verdict. */
/* 18 Dec 2026 (checker, round 2): "Store it" gets its downside too. Basil (openB2): stored fuel stays dangerous for thousands of years,
   and the USA still has no permanent place to keep it. The camera goes wide again, an hourglass joins the use-it pan, the note says it
   and the beam swings back part of the way; then Momo (openM) and the scale settles level. */
(function () { const s = S.scale; s.bB = xBud(s.cam, "basil"); s.bP = xBud(s.cam, "pip"); s.bM = xBud(s.cam, "momo"); s.uB = chip(s.dis.parentNode, "USE IT!", "#2d6a4f", {fs: 46}); s.uP = chip(s.dis.parentNode, "STORE IT!", "#e85d04", {fs: 46});   // v3: out of the zooming camera, so they stay clear of the top edge
  s.hg = nG(s.sc.L); emo(s.hg, 0, 0, 70, "⏳"); s.dn = eNote(s.dis.parentNode, ["⏳ dangerous for thousands of years", "USA: still no permanent place to keep it"], "#d00000", 44);
  s.run = t => { const t0 = mT0("open"), tS = mT0("openB") - .2, tO = mT0("openP") - .2, tB2 = mT0("openB2") - .2, tW = mT0("openM") - .2, zk = SHORT ? 1.0 : 1.25, xl = SHORT ? 810 : 430, xr = SHORT ? 810 : 1190;
    eCam(s.cam, t, [[t0 - .3, 810, 480, 1], [tS, 810, 480, 1], [tS + .8, xl, 520, zk], [tO, xl, 520, zk], [tO + .8, xr, 520, zk], [tB2 - .1, xr, 520, zk], [tB2 + .6, 810, 480, 1]]);
    op(s.tint, ease(ramp(t, tO, tO + .8))); tf(s.sc, "translate(810 300)"); const tilt = t < tS ? 3 * Math.sin(t * 2) : t < tO ? -9 * ease(ramp(t, tS, tS + .6)) + .8 * Math.sin(t * 3) : t < tB2 ? lerp(-9, 9, ease(ramp(t, tO, tO + .8))) + .8 * Math.sin(t * 3)
      : t < tW ? lerp(9, -4, ease(ramp(t, xW("openB2", "dangerous", .3), xW("openB2", "dangerous", .3) + .8))) + .8 * Math.sin(t * 3) : -4 * Math.exp(-(t - tW) * 1.2) * Math.cos((t - tW) * 6) + .8 * Math.sin(t * 3) * (1 - ramp(t, tW, tW + 1.5));
    { const a = xW("openB2", "dangerous", .3); tf(s.hg, `translate(150 205) rotate(${f1(6 * Math.sin(t * 2.4))}) scale(${Math.max(0, pop(t, a + .25)).toFixed(3)})`); mwPopB(s.dn, 810, 140, t, a, xW("openM", "deciding", .9) - .45); }   /* 18 Dec (re-check): higher, clear of the beam's rising end */
    s.sc.tilt(tilt); const aL = xW("openB", "energy", .6), aR = xW("openP", "costs", .4); popAt(s.cL, 0, 380, t, aL); popAt(s.cR, -45, 380, t, aR);
    if (!SHORT) { // v3: the far pan's words are gone before the camera leaves for the other side, and come back only once it is wide again
      const onL = ramp(t, tS - .15, tS + .15) * (1 - ramp(t, tO + .5, tO + .8)), onR = ramp(t, tO - .35, tO - .05) * (1 - ramp(t, tB2 + .3, tB2 + .5));
      op(s.cR, ramp(t, aR - .05, aR + .1) * (1 - onL)); op(s.cR.ic, 1 - onL); op(s.cL, ramp(t, aL - .05, aL + .1) * (1 - onR)); op(s.cL.ic, 1 - onR); }
    popAt(s.uB, 810, 100, t, xW("openB", "use", .05)); op(s.uB, ramp(t, tS, tS + .2) * (1 - ramp(t, tO, tO + .3))); popAt(s.uP, 810, 100, t, xW("openP", "store", .05)); op(s.uP, ramp(t, tO, tO + .2) * (1 - ramp(t, tB2 - .2, tB2 + .1)));
    xShow(s.bB, 50, 930, 260, "sit", t, {}); xShow(s.bP, 1590, 930, 260, "sit", t, {flip: true}); const wide = 1 - ramp(t, tS, tS + .5) * (1 - ramp(t, tB2, tB2 + .6)); xShow(s.bM, 810, 930, 250 * wide + .01, "sit", t, {});
    popAt(s.dis, 810, 100, t, t0 + .1); op(s.dis, 1 - ramp(t, tS - .2, tS)); popAt(s.you, 810, 110, t, xW("openM", "deciding", .9) - .2);
    if (xCUrun(s.cuM, "momo2", t)) { s.scM.tilt(8 * Math.sin(t * 3)); eQRun(s.qM, 1240, 130, t, xW("momo2", "good", .5)); } }; })();

/* recap (tb, tbP): Heart reads the textbook line and asks; Pip names each energy form on the board, from what he saw on the journey */
/* v3: Heart names the topic (Primary 6: energy) and asks; Pip names the forms; Momo says the textbook rule herself, in her close-up (tbM) */
(function () { const s = S.recap, X = [110, 510, 910, 1310]; s.bP = xBud(s.C, "pip"); s.ask = chip(s.B, "So what happens to the energy in a nuclear power station?", "#3a0ca3", {fs: 40});
  s.eW = eNote(s.B, ["Energy"], "#3a0ca3", 84);
  s.cuM = xCU(s.A.parentNode, "momo", "#ffd6a5", "#fdffb6", d => { s.defM = eNote(d, ["Energy can be converted", "from one form to another!"], "#3a0ca3", 54);
    s.cyM = ["⚛️", "🔥", "🌀", "💡"].map(e => emo(d, 0, 0, 96, e)); s.arM = [0, 1, 2].map(() => xT(d, 0, 0, "→", 64, "#6c757d", {class: ""})); });
  s.run = t => { const a = (w, f) => xW("tb", w, f), p = (w, f) => xW("tbP", w, f), t0 = SC.recap.t0, T1 = a("this", .25) - .1, T2 = mT0("tbP") - .3, Tz = p("the#2", .4) - .2;
    xVis(s.A, t < T1); xVis(s.B, xIn(t, T1, T2)); xVis(s.C, t >= T2);
    popAt(s.tA, 810, 300, t, t0 - .1); popAt(s.bk, 810, 640, t, t0 + .3); tf(s.bk, `translate(810 ${f1(640 + 6 * Math.sin(t * 2))}) rotate(${f1(3 * Math.sin(t * 1.3))}) scale(${Math.max(0, pop(t, t0 + .3)).toFixed(3)})`);
    popAt(s.cB, 810, 100, t, T1 + .1); op(s.def, 0); popAt(s.eW, 810, 330, t, a("energy", .4)); s.cyc.forEach((e, i) => tf(e, `translate(${360 + i * 300} ${f1(600 + 10 * Math.sin(t * 2 + i))}) scale(${Math.max(0, pop(t, a("energy", .5) + .2 + i * .2)).toFixed(3)})`)); popAt(s.ask, 810, 820, t, a("so", .8));
    if (xCUrun(s.cuM, "tbM", t)) { const tc = xW("tbM", "converted", .5), tf_ = xW("tbM", "another", .8); mwPop(s.defM, 1150, 470, t, tc - .15);   // v3: below the key-word shelf
      s.cyM.forEach((e, i) => tf(e, `translate(${960 + i * 170} ${f1(620 + 8 * Math.sin(t * 2 + i))}) scale(${Math.max(0, pop(t, tc + .1 + i * .18)).toFixed(3)})`));
      s.arM.forEach((e, i) => { tf(e, `translate(${1045 + i * 170} 640)`); op(e, ramp(t, tc + .25 + i * .18, tc + .45 + i * .18)); }); }
    eCam(s.cam, t, [[T2, 360, 600, 1.35], [Tz, 360, 600, 1.35], [Tz + .7, 760, 600, .84]]); op(s.tintC, ease(ramp(t, Tz, Tz + .7)));
    const W = [["fuel", "nuclear"], ["heat", "heat"], ["turbine", "kinetic"], ["generator", "electrical"]], F = [.1, .3, .5, .8];
    s.th.forEach((g, i) => { const x = p(W[i][0], F[i]); op(g, (i < 2 || t > Tz + .5 ? .25 : 0) + (i < 2 || t > Tz + .5 ? .75 : 1) * ramp(t, x - .1, x + .1)); if (g.tb) g.tb.spin(t * 300); tf(g, `translate(${X[i]} ${f1(470 + 5 * Math.sin(t * 1.8 + i))})`); });
    s.en.forEach((c, i) => popAt(c, X[i], 800, t, p(W[i][1], F[i] + .05) - .1)); s.ar.forEach((q, i) => op(q, ramp(t, p(W[i + 1][1], F[i + 1]), p(W[i + 1][1], F[i + 1]) + .2)));
    xShow(s.bP, 1290, 925, lerp(300, 200, ease(ramp(t, Tz, Tz + .7))), "sit", t, {flip: true}); }; })();

/* try (try, tryB): Heart sets the task and asks; Basil says what happens, and what it is like */
/* 18 Dec 2026 (checker, round 2): the dominoes branch as the atoms do: one knocks two, each of those knocks two more (the same tree as
   the atoms below it, with dashed lines for who knocks whom), falling level by level, again and again */
(function () { const s = S.try; s.bB = xBud(s.A, "basil"); s.q = eQ(s.A, 160, "#e85d04");
  s.md.forEach(d => op(d, 0)); s.d1.textContent = "one knocks two more"; s.d2.textContent = "one split starts two more";
  [[-320, 0, -150, -80], [-320, 0, -150, 80], [-150, -80, 20, -120], [-150, -80, 20, -40], [-150, 80, 20, 40], [-150, 80, 20, 120]].forEach(([x1, y1, x2, y2]) => el("path", {d: `M${x1 + 34} ${y1} L${x2 - 26} ${y2}`, stroke: "#adb5bd", "stroke-width": 4, "stroke-dasharray": "8 8", fill: "none", "stroke-linecap": "round"}, s.r1));
  s.mt = [[0, -320, 0], [1, -150, -80], [1, -150, 80], [2, 20, -120], [2, 20, -40], [2, 20, 40], [2, 20, 120]].map(([lv, x, y]) => { const d = nDomino(s.r1, 64); d.lv = lv; tf(d, `translate(${x} ${y + 32})`); return d; });
  s.run = t => { const a = (w, f) => xW("try", w, f), b = (w, f) => xW("tryB", w, f), t0 = SC.try.t0, tB = b("just", .35) - .15, tp = a("push", .6);
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    eCam(s.camA, t, [[t0, 810, 480, 1], [a("dominoes", .3), 810, 480, 1], [tp - .2, 900, 600, 1.2], [tB, 980, 600, 1.2]]);
    tf(s.kA, "translate(420 1010)"); xBodyLife(s.kA, t); tf(s.kA.armN, `translate(10 -300) rotate(${f1(-8 - 80 * ramp(t, tp - .5, tp - .1))})`);
    s.dom.forEach((d, i) => { op(d, ramp(t, a("dominoes", .3) + i * .06, a("dominoes", .3) + .1 + i * .06)); d.fall(ramp(t, tp + i * .3, tp + .3 + i * .3)); }); popAt(s.cA, 810, 110, t, t0);
    eQRun(s.q, 1250, 330, t, a("what", .85)); op(s.q, t > a("what", .85) - .05 && t < mT0("tryB") + .3 ? 1 : 0); xShow(s.bB, 1290, 925, 280, "sit", t, {flip: true});
    popAt(s.r1, 770, 290, t, tB + .1, .95); popAt(s.r2, 770, 700, t, b("one", .6) - .1, .95); op(s.d1, ramp(t, tB + .4, tB + .6)); op(s.d2, ramp(t, b("split", .65), b("split", .65) + .2));
    const loop = t2 => ((t2 % 2.4) + 2.4) % 2.4; s.mt.forEach(d => d.fall(ramp(loop(t - tB), .2 + d.lv * .3, .45 + d.lv * .3)));
    const ts = b("split", .65) - .3, k1 = ramp(t, ts, ts + .4), k2 = ramp(t, b("neutrons", .8) - .1, b("neutrons", .8) + .3), k3 = ramp(t, b("more", .93) - .1, b("more", .93) + .4);
    s.at.forEach((g, i) => { const v = g.lv === 0 ? 1 : g.lv === 1 ? k2 : k3; tf(g, `translate(${f1(g.x + 2 * Math.sin(t * 5 + i))} ${f1(g.y + 2 * Math.cos(t * 4 + i))}) scale(${(v * (g.lv === 0 ? 1 - .3 * k1 : 1)).toFixed(3)})`); });
    s.nl.forEach(n => { const k = n.lv === 0 ? ramp(t, ts + .2, ts + .8) : ramp(t, b("more", .93) - .5, b("more", .93)); const [x1, y1, x2, y2] = n.p; tf(n, `translate(${f1(lerp(x1, x2, k))} ${f1(lerp(y1, y2, k))})`); op(n, k > 0 && k < 1 ? 1 : 0); }); }; })();

/* ======================================================================================================================
   18 Dec 2026 (the checker): the key-word boxes pop where they cover no face (the episode's FISSION and RADIATION, beside the
   buddies), the empty "KEY WORDS" heading stays away after "Now you know!" (the engine's shelf line turned an opacity of 0 into 1),
   and in a Short the captions and the key-word box sit above YouTube's buttons (out of the bottom 320 px); a wide caption steps left
   (and shrinks if it must) so it stays out of the right-hand 160 px. */
/* 18 Dec 2026 (checker, round 2): NUCLEAR ENERGY pops beside the fuel pellet, not on Pip's "nuclear energy" tag; in a Short the captions
   rise 90 px more (their pill now 1402-1480, above y 1500), the key-word box sits above them, and the title's first line comes down
   below y 220 (baselines 300 and 410) */
(function () { let capFit = 0, headFit = 0; const AT = {NEUTRON: [1100, 520, .78], FISSION: [1620, 560, .78], RADIATION: [1100, 700, .78], "NUCLEAR ENERGY": [1050, 690, .78]};
  KF.add({isConnected: true, kfScene: {getAttribute: () => null}}, t => {
    if (SHORT) { tf($("caps"), "translate(0 -162)"); if (!headFit) { headFit = 1; [...$("head").querySelectorAll("text")].forEach((e, i) => set(e, "y", 300 + i * 110)); }
      if (!capFit) { capFit = 1; CAPS.forEach(({g}) => { const r = g.querySelector("rect"), w = +r.getAttribute("width"), k = Math.min(1, 872 / w), cx = Math.min(W / 2, 916 - k * w / 2), cy = +r.getAttribute("y") + +r.getAttribute("height") / 2;
        if (k < 1 || cx < W / 2) tf(g, `translate(${f1(cx)} ${f1(cy)}) scale(${k.toFixed(3)}) translate(${-W / 2} ${f1(-cy)})`); }); } KW.forEach(K => { tf(K.g, `translate(${W / 2} 1340)`); tf(K.big, `scale(${(.72 * Math.max(0, pop(t, K.k.t, .5))).toFixed(3)})`); }); return; }
    if (SC.nyk) op($("shelf"), (1 - ramp(t, SC.nyk.t0 - .5, SC.nyk.t0)) * (1 - CINEMA));
    KW.forEach(K => { const P = AT[K.k.label]; if (!P) return; const t0 = K.k.t, f0 = t0 + 1.9; if (t < t0 - .05 || t > f0 + .7) return;
      const fly = ramp(t, f0, f0 + .6), x = lerp(P[0], 1880 - K.sw / 2, fly), y = lerp(P[1], 124 + K.i * 56, fly) - Math.sin(fly * Math.PI) * 60;
      tf(K.g, `translate(${f1(x)} ${f1(y)})`); tf(K.big, `scale(${(Math.max(0, pop(t, t0, .5)) * lerp(P[2], .46, fly)).toFixed(3)})`); }); }); })();
