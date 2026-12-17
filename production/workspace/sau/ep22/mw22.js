/* ep22/mw22.js: TheOneApp, Explored EP22 v2 (17 Dec 2026), the Socratic micro-journey (ep22/SCRIPT_v2_socratic.md, handbook Rule 17 Dec 2026).
   You and the three buddies shrink and ride grains of space dust. Each buddy rides their own grain beside you, inside a glassy space bubble
   (the Explained buddy motion: buddy_motion.js's xShow, lip-synced from MOUTH); Heart only asks, points and names; every idea lands on a
   buddy's line. The tools are the EP21 pilot's (ep21m/mw21m.js), copied and turned to space:
     depth   4 layers moving at different rates with the camera: the far sky (0.35), the dust river / Phaethon / Earth (0.7), the buddies (1),
             near dust drifting past big and soft (1.7); our own bubble is the glassy rim round the whole frame, our own grain the rock below;
     light   the Sun (the kit Sun, alive) and its glare, a glint on every bubble, sunlit edges on the grains, the night side of Earth with
             its city lights and the thin blue air at its edge, the glow of squashed air in front of each grain (orange to yellow, a slow
             ramp, never a flash), bright gas streaming behind;
     real    the orbits to scale (JPL, kit22 k22Orbits), Earth's real continents, clouds and ice (the kit globe), Singapore's real outline,
             heights to scale in the side view (6.5 px a km);
     camera  gentle drift and roll in space; slow motion when we hit the air (j6); a short shake on the hit; a long pull-back for the streak;
     motion  every object keeps moving after it appears (labels float, grains tumble, dust flows, the Sun shimmers).
   Scenes: mwTrail (j1a-j1f), mwOrbit (j2, j3a-j3e, j4), mwApproach (j5a-j5c), mwEntry (j6, j7a-j7e), mwBurn (j8a-j8d, j9), mwStreak
   (j10, j11a-j11e). The dive in (povDive, j0) and the warp back (povGrow, j12) are in pov.js. Every frame depends only on t. Load after pov.js.
   Rule 3: gentle (no white flash, no strobe). Rule 9: the hiss and roar are only in the first-person shots (amb22.py); the streak is thin and
   yellow; the orbits and the heights are to scale. P6 words: "kinetic energy"; never "particles" (the squashed air is drawn as dots). */

/* ---------- small tools (as ep21m/mw21m.js) ---------- */
const nG = (p, a) => el("g", a || {}, p);
const mwR = s => { let x = s % 2147483647 || 1; return () => (x = (x * 16807) % 2147483647) / 2147483647; };
const mwN = (t, s = 0) => .5 * Math.sin(t * 1.13 + s * 7.1) + .3 * Math.sin(t * 2.31 + s * 3.7) + .2 * Math.sin(t * 3.97 + s * 1.3);
const mId = id => xSeg(id) || !xSeg(id + "s") ? id : id + "s";   // 17 Dec: a Short's own cut of a line ("j7as" for "j7a") stands in for it
const mT0 = id => { const s = xSeg(mId(id)); return s ? s.t0 : 1e9; };
const mT1 = id => { const s = xSeg(mId(id)); return s ? s.t1 : 1e9; };
const mA = (id, w, f = .5) => xW(mId(id), w, f);
const mHas = (id, w) => { const c = TL.cues[mId(id)]; return !!c && c[w] !== undefined; };
// 17 Dec (the teacher: Momo in varied poses through the journey): while the others talk, Momo listens with her whole body. Each sentence
// by someone else gives her a pose from what it says (a question: thinking; look / here / there: pointing; whoa / uh-oh / hey: surprised;
// "so ..." / yes: cheer), held at least 2.2 s; her own lines keep the lip-synced picture and buddy_motion's gestures.
let MWMP = null;
function mwMomoPose(t) { const BM = window.BUDDY_MOTION; if (!BM) return "sit";
  if (!MWMP) { MWMP = []; let cur = "sit", last = -9;
    for (const g of BM.data().sents) { if (g.who === "momo") { MWMP.push({t: g.t - .3, pose: "sit"}); cur = "sit"; last = g.t; continue; }
      const x = g.txt.toLowerCase(), p = /\b(uh-oh|whoa|hey|wow)\b/.test(x) ? "surprised" : /\?["')]*$/.test(x) ? "thinking" : /\b(look|here|there|check)\b/.test(x) ? "pointing"
        : /^(so|yes|right)\b/.test(x) ? "cheer" : ["thinking", "pointing", "surprised"][g.k % 3];
      if (p === cur || (cur !== "sit" && g.t - last < 2.2)) continue; MWMP.push({t: g.t + .35, pose: p}); cur = p; last = g.t; } }
  if (BM.speakerState("momo", t)) return "sit";
  let p = "sit", ta = -99; for (const e of MWMP) { if (e.t > t) break; p = e.pose; ta = e.t; } return t - ta < 6 ? p : "sit"; }
const f1 = v => (+v).toFixed(1);
g19Label.keep = true;   // 17 Dec: the journey's labels keep the sizes given here (Short sizes chosen per label); reset at the end of this file
function mwGradS(stops, kind = "linearGradient", attrs = {x1: 0, y1: 0, x2: 0, y2: 1}) { const id = "mwg" + (++xUid), g = el(kind, Object.assign({id}, attrs), xDefs());
  const st = stops.map(([o, c, a]) => el("stop", {offset: o, "stop-color": c, "stop-opacity": a === undefined ? 1 : a}, g)); return {url: `url(#${id})`, st}; }
let MWD = null;
function mwDefs() { if (MWD) return MWD; const R = {cx: .5, cy: .5, r: .5};
  MWD = {glass: xGrad([[0, "#ffffff", 0], [.62, "#e0fbfc", .03], [.86, "#bde9f7", .26], [.96, "#ffffff", .6], [1, "#ffffff", .85]], "radialGradient", R),
    tint: xGrad([[0, "#a9def9", .05], [1, "#4cc9f0", .16]], "radialGradient", R),
    glow: xGrad([[0, "#fffbea", 1], [.25, "#fff3b0", .6], [.6, "#ffe8a3", .18], [1, "#ffe8a3", 0]], "radialGradient", R),
    hotG: xGrad([[0, "#fff3b0", .95], [.35, "#ffb703", .6], [.7, "#f77f00", .22], [1, "#d00000", 0]], "radialGradient", R),
    cap: xGrad([[0, "#fffbe6", 1], [.45, "#ffd60a", .95], [1, "#ff7b00", .85]], "radialGradient", {cx: .2, cy: .5, r: .9}),
    trail: xGrad([[0, "#ffb703", 0], [.55, "#ff9f1c", .45], [1, "#fff1a8", .9]], "linearGradient", {x1: 0, y1: 0, x2: 1, y2: 0}),
    lens: xGrad([[0, "#ffffff", 0], [.76, "#ffffff", 0], [.91, "#cfefff", .16], [1, "#9fd6f2", .5]], "radialGradient", R),
    lensH: xGrad([[0, "#ff9f1c", 0], [.7, "#ff9f1c", 0], [.9, "#ff7b00", .35], [1, "#ffb703", .75]], "radialGradient", R),
    bok: xGrad([[0, "#e4dcf5", .26], [.55, "#c9bfe6", .13], [1, "#c9bfe6", 0]], "radialGradient", R),
    bokH: xGrad([[0, "#fff1a8", .7], [.5, "#ff9f1c", .35], [1, "#ff6d00", 0]], "radialGradient", R),
    mw: xGrad([[0, "#d8ccff", .32], [.5, "#b8a9ff", .14], [1, "#b8a9ff", 0]], "radialGradient", R),
    city: xGrad([[0, "#fff3b0", .9], [.35, "#ffd166", .5], [1, "#ffb703", 0]], "radialGradient", R),
    rockF: xGrad([[0, "#8b8597"], [.6, "#5c5769"], [1, "#3a3646"]], "radialGradient", {cx: .35, cy: .3, r: .8})};
  return MWD; }
/* the camera: a gentle drift and roll all the time; o.shake = [[at, amplitude, seconds]] a short shake on an impact */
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
/* the same, then gone at b */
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
const mwJig = (q, t, A = 12) => [A * (Math.sin(t * 3.1 + q.a * 40) * .6 + Math.sin(t * 5.7 + q.b * 40) * .4), A * (Math.sin(t * 2.7 + q.c * 40) * .6 + Math.sin(t * 6.3 + q.d * 40) * .4)];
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
/* a thought bubble (cloud outline with a trail of little circles down to (dx, dy)) */
function mwThought(p, w, h, dx, dy) { const g = nG(p); const P = [];
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; P.push([Math.cos(a) * w * .5, Math.sin(a) * h * .5, (i % 2 ? .2 : .26) * Math.min(w, h)]); }
  P.forEach(([x, y, r]) => el("circle", {cx: x, cy: y, r: r + 7, fill: INK}, g)); el("ellipse", {rx: w * .5 + 7, ry: h * .5 + 7, fill: INK}, g);
  P.forEach(([x, y, r]) => el("circle", {cx: x, cy: y, r, fill: "#fffdf5"}, g)); el("ellipse", {rx: w * .5, ry: h * .5, fill: "#fffdf5"}, g);
  g.tr = [0, 1, 2].map(i => el("circle", xA({cx: dx * (.45 + i * .22), cy: h * .5 + (dy - h * .5) * (.3 + i * .3), r: 26 - i * 7, fill: "#fffdf5", "stroke-width": 6}), g));
  g.c = nG(g); return g; }
const mwThRun = (g, x, y, t, a, b) => { const k = Math.max(0, pop(t, a)) * (1 - ramp(t, b - .3, b)); tf(g, `translate(${f1(x + 6 * Math.sin(t))} ${f1(y + 8 * Math.sin(t * 1.4))}) scale(${k.toFixed(3)})`); op(g, t > a - .05 && t < b ? 1 : 0); };

/* ---------- deep space: the sky (gradient, the Milky Way, stars that keep a soft pulse), drawn big enough for any camera move ---------- */
function mwSky(p, sd = 5, o = {}) { const g = nG(p), D = mwDefs(), R = mwR(sd);
  xBg(g, xGrad(o.bg || [[0, "#1d1150"], [.5, "#0b0a2c"], [1, "#030310"]], "radialGradient", {cx: .62, cy: .36, r: .85}));
  g.mw = nG(g, {transform: `translate(810 480) rotate(${o.mwAng === undefined ? -24 : o.mwAng})`});
  for (let i = 0; i < 7; i++) el("ellipse", {cx: (i - 3) * 420 + (R() - .5) * 160, cy: (R() - .5) * 120, rx: 380 + R() * 260, ry: 120 + R() * 90, fill: D.mw, opacity: .7}, g.mw);
  const dense = nG(g.mw); for (let i = 0; i < 260; i++) { const x = (R() - .5) * 3200, y = (R() + R() + R() - 1.5) * 150; el("circle", {cx: f1(x), cy: f1(y), r: (.6 + R() * 1.3).toFixed(2), fill: "#fff", opacity: (.25 + .5 * R()).toFixed(2)}, dense); }
  k22Stars(g, o.n || 240, sd + 100, -700, -900, 3300, 3000);
  g.tw = []; for (let i = 0; i < 16; i++) { const e = mwGlint(g, 9 + R() * 10); g.tw.push({e, x: -150 + R() * 1920, y: -60 + R() * 1080, p: R() * 9}); }
  g.run = t => { g.tw.forEach(q => mwGlintRun(q.e, q.x, q.y, t * .5, q.p, .7)); };
  return g; }
/* the dust river: specks drifting along direction (ux, uy) in a band; g.run(t, k, sp) */
function mwRiver(p, n = 320, sd = 7, o = {}) { const g = mwDots(p, n, {sd, r: o.r || 3.2, col: o.col || "#e9dcc0", ops: [.9, .62, .4]});
  const ux = o.ux === undefined ? -.8 : o.ux, uy = o.uy === undefined ? .6 : o.uy, W = o.w || 900, cx = o.cx || 810, cy = o.cy || 480, L = 3200;
  g.go = (t, k = 1, sp = 40) => g.run(t, (q) => { if (q.d > k) return null; const u = ((q.a * L + t * sp * (.6 + .8 * q.c)) % L + L) % L - L / 2, v = (q.b - .5) * W * (1 + .6 * Math.abs(u) / L);
    return [cx + ux * u - uy * v, cy + uy * u + ux * v, .6 + .8 * q.c]; }); return g; }
/* mid grains: small rocks tumbling slowly along the river */
function mwGrains(p, n = 14, sd = 11, o = {}) { const g = nG(p), R = mwR(sd); g.q = [];
  for (let i = 0; i < n; i++) { const e = nG(g), r = (o.r0 || 7) + R() * (o.r1 || 16); k22Grain(e, r, 3 + i); el("path", {d: `M${-r * .8} ${-r * .3} Q${-r * .3} ${-r * .95} ${r * .55} ${-r * .6}`, stroke: "#fff1c4", "stroke-width": Math.max(2, r * .16), fill: "none", "stroke-linecap": "round", opacity: .8}, e); g.q.push({e, a: R(), b: R(), s: .6 + R() * .8, rot: (R() - .5) * 90}); }
  g.go = (t, ux = -.8, uy = .6, sp = 34, W = 1100, cx = 810, cy = 480) => g.q.forEach(q => { const L = 2600, u = ((q.a * L + t * sp * q.s) % L + L) % L - L / 2, v = (q.b - .5) * W;
    tf(q.e, `translate(${f1(cx + ux * u - uy * v)} ${f1(cy + uy * u + ux * v)}) rotate(${f1(t * q.rot)}) scale(${(.7 + .5 * q.s).toFixed(3)})`); }); return g; }
/* near dust: big soft out-of-focus grains drifting past; g.run(t, ang (deg, the way they move), speed, k, hot (0..1: glowing sparks)) */
function mwNear(p, n = 12, sd = 5) { const g = nG(p), D = mwDefs(), R = mwR(sd); g.b = [];
  for (let i = 0; i < n; i++) { const e = nG(g), r = 30 + R() * 60; el("circle", {r, fill: D.bok}, e); const h = el("circle", {r: r * .9, fill: D.bokH, opacity: 0}, e); g.b.push({e, h, x: R(), y: R(), p: R(), s: .6 + R() * .8}); }
  g.run = (t, ang = 200, sp = .08, k = 1, hot = 0) => { const dx = Math.cos(ang * Math.PI / 180), dy = Math.sin(ang * Math.PI / 180);
    g.b.forEach(q => { const u = ((q.p + t * sp * q.s) % 1 + 1) % 1, L = 2600, x = 810 + (q.x - .5) * 2100 * Math.abs(dy) + dx * (u - .5) * L + (q.x - .5) * 300, y = 480 + (q.y - .5) * 1300 * Math.abs(dx) + dy * (u - .5) * L + (q.y - .5) * 200;
      tf(q.e, `translate(${f1(x)} ${f1(y)}) scale(${(1 + .25 * Math.sin(t * 1.3 + q.p * 9)).toFixed(3)})`); op(q.e, k * Math.sin(u * Math.PI)); op(q.h, hot); }); };
  return g; }

/* ---------- a buddy riding a grain of space dust, inside their own glassy bubble. Local: the bubble's centre at (0, 0), radius R; the grain
   below it. g.run(t, x, y, o): o.R, o.k (scale), o.op, o.tilt (deg), o.spin (the grain's tumble, deg), o.pose, o.dir (deg: the way it
   travels, for the glow), o.hot (0..1: the cap of squashed, glowing air in front and the glowing trail behind), o.heat (0..1: the grain
   red-hot), o.melt (0..1: the grain shrinks away; 1 = all gone), o.drops (0..1: drops of melted rock and hot gas streaming off) ---------- */
function mwRider(p, who, R = 120, sd = 3) { const g = nG(p), D = mwDefs(); g.who = who; g.R = R; const GY = R * .98;
  g.hot = nG(g, {transform: `translate(0 ${GY})`});
  g.trail = el("path", {d: `M0 ${-R * .55} L${-R * 7} ${-R * .12} L${-R * 7} ${R * .12} L0 ${R * .55} Z`, fill: D.trail, opacity: 0}, g.hot);
  g.capG = el("ellipse", {cx: R * .45, rx: R * 1.5, ry: R * 1.35, fill: D.hotG, opacity: 0}, g.hot);
  g.cap = el("path", {d: `M${R * .55} ${-R * .9} Q${R * 1.55} 0 ${R * .55} ${R * .9} Q${R * 1.05} 0 ${R * .55} ${-R * .9} Z`, fill: D.cap, opacity: 0}, g.hot);
  g.gas = mwDots(g.hot, 60, {sd: sd * 7 + 3, r: R * .07, col: "#ffd166", ops: [.85, .6, .35]});
  g.rock = nG(g, {transform: `translate(0 ${GY})`}); g.rk = nG(g.rock);
  const b = blob(g.rk, R * .7, "#5f5a6e", sd + 30); set(b, "fill", D.rockF); set(b, "stroke-width", Math.max(3, R * .045)); g.rkD = b.getAttribute("d");
  { const r2 = mwR(sd * 5 + 1); for (let i = 0; i < 6; i++) { const a = r2() * 6.28, d = r2() * R * .42; el("ellipse", {cx: f1(Math.cos(a) * d), cy: f1(Math.sin(a) * d), rx: f1(R * (.05 + .06 * r2())), ry: f1(R * (.035 + .04 * r2())), fill: "#3a3646", opacity: .75}, g.rk); } }
  g.rim = el("path", {d: `M${-R * .55} ${-R * .3} Q${-R * .25} ${-R * .72} ${R * .4} ${-R * .52}`, stroke: "#fff1c4", "stroke-width": R * .07, fill: "none", "stroke-linecap": "round", opacity: .75}, g.rk);
  g.hotR = el("path", {d: g.rkD, fill: "#ff6d00", opacity: 0}, g.rk); g.hotY = el("path", {d: g.rkD, fill: "#ffd60a", opacity: 0, transform: "scale(.6)"}, g.rk);
  g.drp = mwDots(g.rock, 26, {sd: sd * 3 + 9, r: R * .06, col: "#ffb703", ops: [1, .8, .6]});
  g.bub = nG(g); g.inner = xClip(g.bub, ["circle", {r: R - 2}]); el("circle", {r: R, fill: D.tint}, g.inner);
  g.bud = xBud(g.inner, who, false);
  el("circle", {r: R, fill: D.glass}, g.bub);
  g.front = el("circle", {r: R, fill: D.lensH, opacity: 0}, g.bub);
  el("circle", {r: R, fill: "none", stroke: "#ffffff", "stroke-width": Math.max(3, R * .035), opacity: .85}, g.bub);
  el("circle", {r: R + 3, fill: "none", stroke: "#0b4f8a", "stroke-width": 3, opacity: .3}, g.bub);
  el("ellipse", {cx: -R * .4, cy: -R * .52, rx: R * .28, ry: R * .11, fill: "#fff", opacity: .85, transform: `rotate(-38 ${-R * .4} ${-R * .52})`}, g.bub);
  el("circle", {cx: R * .52, cy: R * .5, r: R * .055, fill: "#fff", opacity: .7}, g.bub);
  g.gl = mwGlint(g.bub, R * .28);
  g.run = (t, x, y, o = {}) => { const sp = mwSpk(who, t), r = (o.R || R) / R, k = (o.k || 1) * r * (1 + .06 * sp), ph = who.length * 1.7, dir = o.dir === undefined ? 30 : o.dir;
    const hot = clamp(o.hot || 0), heat = clamp(o.heat || 0), melt = clamp(o.melt || 0), drops = clamp(o.drops || 0);
    tf(g, `translate(${f1(x)} ${f1(y)}) rotate(${f1(o.tilt || 0)}) scale(${k.toFixed(4)})`); op(g, o.op === undefined ? 1 : o.op);
    const sx = 1 + .02 * Math.sin(t * 3.6 + ph), sy = 1 - .02 * Math.sin(t * 3.6 + ph); tf(g.bub, `scale(${sx.toFixed(4)} ${sy.toFixed(4)})`);
    xShow(g.bud, 0, R * .74, R * 1.32, o.pose && o.pose !== "sit" ? o.pose : who === "momo" ? mwMomoPose(t) : "sit", t, {});
    mwGlintRun(g.gl, -R * .42, -R * .55, t, ph, 1 - .6 * hot);
    // the grain: tumbles slowly; glows red, then yellow; shrinks away as it melts
    const ms = Math.max(0, 1 - melt); tf(g.rk, `rotate(${f1((o.spin || 0) + 6 * Math.sin(t * .7 + ph))}) scale(${(ms * (1 + .03 * heat * Math.sin(t * 9 + ph))).toFixed(4)})`); op(g.rock, ms > .01 ? 1 : 0);
    op(g.hotR, .85 * ramp(heat, 0, .55)); op(g.hotY, .8 * ramp(heat, .45, 1) * (.85 + .15 * Math.sin(t * 7 + ph))); op(g.rim, .75 * (1 - heat));
    g.drp.run(t, (q) => { if (drops <= .01 || ms < .02) return null; const u = (q.a + t * (.8 + q.b * .9)) % 1, a = (dir + 180) * Math.PI / 180 + (q.c - .5) * 1.6;
      return [Math.cos(a) * R * (.45 + u * 1.6) * ms + (q.d - .5) * 10, Math.sin(a) * R * (.45 + u * 1.6) * ms + (q.c - .5) * 10, drops * (1 - u) * 1.3]; });
    // squashed air glowing in front, the glowing trail behind (turned to the way it travels)
    tf(g.hot, `translate(0 ${GY}) rotate(${f1(dir)})`); op(g.cap, hot * (.85 + .15 * Math.sin(t * 11 + ph)));
    tf(g.cap, `translate(${f1(R * .2 * (1 - ms))} 0) scale(${(.55 + .45 * hot).toFixed(3)} ${(.6 + .4 * hot).toFixed(3)})`);
    op(g.capG, hot * (.75 + .25 * Math.sin(t * 6 + ph))); tf(g.capG, `scale(${(.7 + .5 * hot).toFixed(3)})`);
    op(g.trail, hot * .85); tf(g.trail, `scale(${(.3 + .7 * hot).toFixed(3)} ${(.7 + .5 * hot).toFixed(3)})`);
    g.gas.run(t, (q) => { if (hot <= .02) return null; const u = (q.a + t * (1.1 + q.b)) % 1; return [-R * (.3 + u * 5.5), (q.c - .5) * R * (.5 + u * .7) + 8 * Math.sin(t * 5 + q.d * 9), hot * (1 - u) * (.6 + q.d)]; });
    op(g.front, .9 * hot); };
  return g; }
function mwRiders(p, R = 120) { return {basil: mwRider(p, "basil", R, 3), momo: mwRider(p, "momo", R, 5), pip: mwRider(p, "pip", R, 8)}; }

/* ---------- our own bubble: the glassy rim round the frame (we look out through it); o.hot: its front glows orange ---------- */
function mwLens(p) { const g = nG(p), D = mwDefs();
  g.v = el("ellipse", {cx: 810, cy: 480, rx: 1240, ry: 790, fill: D.lens}, g);
  g.h = el("ellipse", {cx: 810, cy: 480, rx: 1240, ry: 790, fill: D.lensH, opacity: 0}, g);
  g.hi = el("path", {d: "M-120 330 Q-20 10 380 -50", fill: "none", stroke: "#fff", "stroke-width": 30, "stroke-linecap": "round", opacity: .26}, g);
  g.hi2 = el("path", {d: "M1560 960 Q1720 820 1760 600", fill: "none", stroke: "#fff", "stroke-width": 12, "stroke-linecap": "round", opacity: .2}, g);
  g.run = (t, o = {}) => { const k = o.op === undefined ? 1 : o.op, hot = clamp(o.hot || 0); op(g.v, k); op(g.hi, .26 * k * (1 - .5 * hot)); op(g.hi2, .2 * k);
    op(g.h, k * hot * (.85 + .15 * Math.sin(t * 7))); tf(g.hi, `translate(${f1(8 * Math.sin(t * .5))} ${f1(5 * Math.sin(t * .7))})`); };
  return g; }
/* our own grain: the bumpy rock we sit on, along the bottom of the frame, its top edge lit by the Sun; o.heat glows red */
function mwOurRock(p, sd = 13) { const g = nG(p), D = mwDefs(), R = mwR(sd); let d = "M-400 1300 L-400 930"; const top = [];
  for (let i = 0; i <= 24; i++) { const x = -400 + i * 110, y = 925 - 40 * Math.sin(i * .9 + 1) - 26 * R() - (i > 6 && i < 17 ? 22 : 0); top.push([x, y]); d += ` Q${f1(x - 55)} ${f1(y - 18 - 20 * R())} ${f1(x)} ${f1(y)}`; }
  d += " L2300 1300 Z"; g.b = el("path", {d, fill: D.rockF, stroke: INK, "stroke-width": 6}, g);
  let rd = ""; top.forEach(([x, y], i) => { rd += (i ? " L" : "M") + f1(x) + " " + f1(y + 8); }); g.rim = el("path", {d: rd, stroke: "#fff1c4", "stroke-width": 9, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", opacity: .55}, g);
  for (let i = 0; i < 9; i++) el("ellipse", {cx: f1(-200 + R() * 2200), cy: f1(990 + R() * 70), rx: f1(30 + R() * 50), ry: f1(10 + R() * 14), fill: "#2f2b3a", opacity: .7}, g);
  g.hotR = el("path", {d, fill: "#ff6d00", opacity: 0}, g);
  g.run = (t, o = {}) => { tf(g, `translate(${f1(6 * Math.sin(t * .5))} ${f1(10 * Math.sin(t * .8) + (o.dy || 0))}) rotate(${(.6 * Math.sin(t * .4)).toFixed(2)} 810 1000)`); op(g.hotR, .7 * clamp(o.heat || 0)); op(g.rim, .55 * (1 - clamp(o.heat || 0))); op(g, o.op === undefined ? 1 : o.op); };
  return g; }
/* the real Earth from space, night side towards us (the Sun beyond it, to the upper left): the kit globe (continents, clouds, ice), a deeper
   night, city lights where people live, the thin blue air round the edge, the Sun's glow behind the rim. g.run(t) keeps the lights and
   clouds alive. */
const MW_CITIES = [[103.8, 1.35, 1], [101.7, 3.1, .8], [100.5, 13.75, .9], [106.8, -6.2, .9], [121, 14.6, .8], [114.2, 22.3, .9], [113.3, 23.1, .8], [121.5, 31.2, 1], [116.4, 39.9, .9],
  [139.7, 35.7, 1], [135.5, 34.7, .8], [127, 37.5, .9], [77.2, 28.6, .9], [72.9, 19.1, .9], [88.4, 22.6, .8], [80.3, 13.1, .7], [77.6, 13, .7], [106.7, 10.8, .8], [105.8, 21, .7],
  [121.5, 25, .7], [104.1, 30.7, .7], [108.9, 34.3, .6], [114.3, 30.6, .7], [112.6, -7.3, .6], [110.4, -7, .5], [98.7, 3.6, .5], [96.2, 16.8, .5], [90.4, 23.8, .8], [67, 24.9, .7],
  [74.3, 31.5, .6], [115.9, -31.9, .4], [151.2, -33.9, .5], [125.8, 39, .4], [104.9, 11.6, .4], [117.2, 39.1, .6], [118.8, 32.1, .6], [120.2, 30.3, .6], [126.6, 45.8, .5]];
function mwEarth(p, R = 360, o = {}) { const g = nG(p), Gg = nG(g), D = mwDefs(); g.R = R;
  const a = (o.sunAng === undefined ? 215 : o.sunAng) * Math.PI / 180, z = o.sunZ === undefined ? -.55 : o.sunZ, s = Math.sqrt(1 - z * z);
  // the Sun's glow round the far edge (on the Sun's side only: the ring sits a little towards the Sun, so the other side hides behind Earth)
  g.halo = o.halo === false ? nG(Gg) : el("circle", {cx: f1(Math.cos(a) * R * .09), cy: f1(Math.sin(a) * R * .09), r: R * 1.32, fill: xGrad([[0, "#fff1c4", 0], [.72, "#fff1c4", 0], [.79, "#ffe8a3", .6], [.88, "#ffd166", .18], [1, "#ffd166", 0]], "radialGradient", {cx: .5, cy: .5, r: .5})}, Gg);
  g.G = g19Globe(Gg, R, {sunAng: a * 180 / Math.PI, sunZ: z}); g.G.view(o.lon === undefined ? 108 : o.lon, o.lat === undefined ? 12 : o.lat);
  const id = "mwe" + (++xUid), cp = el("clipPath", {id}, xDefs()); el("circle", {r: R}, cp); g.nt = el("g", {"clip-path": `url(#${id})`}, Gg);
  g.dark = el("path", {d: KF.nightD(R, Math.cos(a), Math.sin(a), z), fill: "#020617", opacity: .62}, g.nt);
  // city lights where people live (only on the night side)
  const cs = o.city || 1; g.lights = nG(g.nt); g.L = MW_CITIES.map(([lo, la, w]) => { const e = nG(g.lights); el("circle", {r: f1(Math.max(5, R * .03) * w * cs), fill: D.city}, e); el("circle", {r: f1(Math.max(1.6, R * .006) * (1 + w) * cs), fill: "#fff3b0"}, e); e.ll = [lo, la]; return e; });
  // the thin blue air round the edge
  g.air = el("circle", {r: R * 1.05, fill: xGrad([[0, "#7fdbff", 0], [.925, "#7fdbff", 0], [.945, "#bde9ff", .95], [.965, "#7fdbff", .55], [1, "#4cc9f0", 0]], "radialGradient", {cx: .5, cy: .5, r: .5})}, Gg);
  g.run = t => { g.L.forEach((e, i) => { const q = g.G.P(e.ll[0], e.ll[1]); if (!q[2] || q[3] < .03) { op(e, 0); return; }
      const lit = (q[0] * Math.cos(a) + q[1] * Math.sin(a)) / R * s + q[3] * z; op(e, ramp(-lit, -.05, .2) * ramp(q[3], .03, .2) * (.78 + .22 * Math.sin(t * 2.3 + i)));
      tf(e, `translate(${f1(q[0])} ${f1(q[1])}) scale(${Math.max(.25, Math.sqrt(q[3])).toFixed(3)} 1)`); });
    op(g.halo, (o.haloK || 1) * (.82 + .15 * Math.sin(t * .9))); op(g.air, .8 + .15 * Math.sin(t * 1.7)); };
  g.run(0); return g; }

/* ======================================================================================================================
   mwTrail (j1a-j1f): first person in deep space, in a river of dust. Each buddy floats beside us in a glassy bubble, riding a grain; our own
   grain is the rock along the bottom. Basil's wrong guess (a thought: a glowing star, crossed out on Momo's "But"); Momo's test: dark, bumpy,
   tiny (an inset: a grain beside a grain of sand on a millimetre ruler); Pip spots the river and, far ahead, a giant cratered rock;
   Heart names it (card: ASTEROID 3200 PHAETHON); Momo works out where the dust came from (a crumb breaks off its edge). */
S.mwTrail = (() => { const s = scene("mwTrail", "#0b0a2c", "#1d1150"), st = xWhole(s), D = mwDefs();
  s.far = nG(st); s.sky = mwSky(s.far, 5); s.sun = nG(s.far); s.sunK = g19Sun(s.sun, 70, {spots: 0, prom: 0, ink: false});
  s.flare = nG(s.far); [[.35, 90, "#fff3b0", .12], [.6, 40, "#ffd166", .14], [.85, 70, "#bde0fe", .08]].forEach(([u, r, c, a]) => { const e = el("circle", {r, fill: c, opacity: a}, s.flare); e.u = u; });
  s.mid = nG(st); s.ph = nG(s.mid); s.phH = el("ellipse", {rx: 260, ry: 200, fill: D.mw, opacity: .9}, s.ph); s.phR = nG(s.ph); k22Rock(s.phR, 150, 9);
  s.crumb = nG(s.mid); k22Grain(s.crumb, 16, 21);
  s.riv = mwRiver(s.mid, 380, 7, {cx: 900, cy: 430, w: 1000}); s.gr = mwGrains(s.mid, 16, 11);
  s.bl = nG(st); s.B = mwRiders(s.bl, 112);
  s.near = nG(st); s.bk = mwNear(s.near, 10, 5); s.rock = mwOurRock(s.near);
  s.lens = mwLens(nG(st));
  s.ui = nG(st); s.card = povCard17(s.ui, "📍 DEEP SPACE"); s.tag = xYouTag(s.ui, "You: tiny, in deep space ✨");
  s.th = mwThought(s.ui, 330, 250, -130, 250); { const L = s.th.c; el("circle", {r: 92, fill: D.glow}, L); el("path", xA({d: "M0 -60 L16 -18 L60 -16 L26 10 L38 54 L0 30 L-38 54 L-26 10 L-60 -16 L-16 -18 Z", fill: "#ffd60a", "stroke-width": 5}), L); s.thX = xCross(L, 74); }
  s.ins = mwCard(s.ui, 640, 380, {head: "🔍 MUCH BIGGER THAN REAL LIFE", hcol: "#6c757d", hfs: 30, fill: "#fdf0d5"}); { const c = s.ins.c;
    s.rul = cRulerMM(c, 3, 140); tf(s.rul, "translate(-262 70)"); s.gI = nG(c); k22Grain(s.gI, 34, 4); s.sI = nG(c); k22Sand(s.sI, 36);
    s.lI = [g19Label(c, "our grain", "#7b2cbf", SHORT ? 34 : 30), g19Label(c, "a grain of sand", "#bc6c25", SHORT ? 34 : 30)]; }
  s.lRiv = g19Label(s.ui, "a river of dust", "#3a0ca3", 38); s.lRock = g19Label(s.ui, "a giant rock", "#3a0ca3", 38);
  s.phC = mwCard(s.ui, 600, 150, {head: "ASTEROID 3200 PHAETHON", hcol: "#6c757d", hfs: 32, fill: "#fffaf0"}); xT(s.phC.c, 0, 44, "more than 5 km (3 miles) wide", 40, INK, {class: ""});
  s.lCr = g19Label(s.ui, "a crumb of Phaethon", "#7b2cbf", 34);
  s.run = t => { const t0 = SC.mwTrail.t0, t1 = SC.mwTrail.t1, tR = mA("j1a", "riding", .8), tSt = mA("j1b", "star", .2), tBut = mA("j1c", "but", .05), tTi = mA("j1c", "tiny", .6), tE1c = mT1("j1c"),
      tMil = mA("j1d", "millions", .2), tRiv = mA("j1d", "river", .5), tLook = mA("j1d", "look", .62), tGi = mA("j1d", "giant", .7), tAst = mA("j1e", "asteroid", .3), tWh = mA("j1e", "where", .7),
      tFr = mA("j1f", "from", .05), tBr = mA("j1f", "broke", .5);
    // the camera turns towards the giant rock when Pip points, and drifts back a little for the river
    const kL = ease(ramp(t, tLook - .2, tLook + 1.6)), kRv = ease(ramp(t, tMil, tRiv + .6)) * (1 - .5 * kL);
    const C = mwCam(t, {amp: .9, x: -170 * kL, y: 70 * kL, roll: 1.2 * Math.sin(t * .45), z: 1 - .08 * kRv + .06 * kL});
    mwLay(s.far, C, .35); mwLay(s.mid, C, .7); mwLay(s.bl, C, 1); mwLay(s.near, C, 1.7);
    s.sky.run(t); tf(s.sun, "translate(-30 150)"); s.flare.childNodes.forEach(e => tf(e, `translate(${f1(-30 + (850 - -30) * e.u)} ${f1(150 + (560 - 150) * e.u)}) scale(${(1 + .08 * Math.sin(t * 1.3 + e.u * 9)).toFixed(3)})`));
    // Phaethon, far ahead, at the head of the river: small, then nearer when Pip points
    const kP = ease(ramp(t, tLook, tGi + 1.4)); tf(s.ph, `translate(${f1(lerp(1500, 1460, kP))} ${f1(lerp(170, 200, kP))}) scale(${(lerp(.32, .9, kP) * (1 + .01 * Math.sin(t))).toFixed(4)})`);
    tf(s.phR, `rotate(${f1(t * 3)})`); op(s.ph, .55 + .45 * ramp(t, t0, t0 + 1.5));
    const cu = ramp(t, tBr - .3, tBr + 3.2); tf(s.crumb, `translate(${f1(lerp(1370, 1180, cu) + 10 * Math.sin(t))} ${f1(lerp(280, 420, cu))}) rotate(${f1(t * 40)}) scale(${(.6 + .5 * kP).toFixed(3)})`); op(s.crumb, t > tBr - .3 ? ramp(t, tBr - .3, tBr) : 0);
    s.riv.go(t, .55 + .45 * ramp(t, t0, t0 + 2), 46); s.gr.go(t, -.8, .6, 30, 1300, 900, 430);
    // the buddies, each riding a grain: bob and tumble; Basil's grain tumbles over on "a baby star"
    const pos = {basil: [210, 470], momo: [690, 610], pip: [1250, 560]};
    Object.entries(s.B).forEach(([w, b], i) => { const [x, y] = pos[w], bob = 20 * Math.sin(t * 1.05 + i * 2) + 6 * Math.sin(t * 2.2 + i);
      const spin = (w === "basil" ? 360 * ease(ramp(t, tSt - .3, tSt + 1.4)) : 0) + 14 * Math.sin(t * .6 + i);
      b.run(t, x + 12 * Math.sin(t * .5 + i), y + bob, {spin, tilt: 4 * Math.sin(t * .8 + i), dir: 140}); });
    s.bk.run(t, 215, .05, .9); s.rock.run(t);
    s.lens.run(t);
    pCard(s.card, t, t0 + .2, tR - .3, 190); popAt(s.tag, 810, 60, t, t0 - .3); op(s.tag, on(t, t0 - .3, tR, .3));
    // Basil's thought: a glowing star, crossed out on Momo's "But"
    mwThRun(s.th, 520, 210, t, tSt - .15, tBut + 1.2); s.th.c.childNodes[1] && tf(s.th.c.childNodes[1], `rotate(${f1(8 * Math.sin(t * 2))}) scale(${(1 + .06 * Math.sin(t * 4)).toFixed(3)})`);
    tf(s.thX, `scale(${Math.max(0, pop(t, tBut + .05)).toFixed(3)})`); op(s.thX, t > tBut ? 1 : 0);
    // Momo's test: tiny, like a grain of sand (the inset)
    s.ins.run(t, 1060, SHORT ? 210 : 230, tTi - .15, tE1c + .6, SHORT ? 1.2 : 1); tf(s.gI, `translate(-120 -40) rotate(${f1(t * 12)})`); tf(s.sI, `translate(150 -40) rotate(${f1(-t * 9)})`);
    popAt(s.lI[0], SHORT ? -150 : -120, -122 + 4 * Math.sin(t * 2), t, tTi); popAt(s.lI[1], 150, -122 + 4 * Math.sin(t * 2 + 1), t, mA("j1c", "sand", .9));
    // Pip: the river; the giant rock up ahead
    mwPopB(s.lRiv, 560, 300, t, tRiv, tLook + .2); mwPopB(s.lRock, 1260, 400, t, tGi + .2, tAst - .1);
    s.phC.run(t, 880, 330, tAst - .1, tFr + .2, .95);
    mwPopB(s.lCr, 1150, 520, t, tBr + .2, t1 + 1); };
  return s; })();

/* ======================================================================================================================
   mwOrbit (j2 silent, j3a-j3e, j4): pull far back to the orbits TO SCALE (k22Orbits: JPL's Phaethon, Earth's path 1 AU): our dust trail all
   round Phaethon's long oval; Earth's blue path with the months round it (mid-month places, Earth's heliocentric longitude = the Sun's + 180).
   Pip finds where they meet (a ring pulses there); Earth runs once round in a year; Momo reads the month at the crossing (DEC lights up);
   Basil: every December; Pip: Earth is coming (the camera dives into the crossing as Earth arrives). The buddies float in the corner,
   watching, smaller. */
const MW_MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const mwLonE = d => 100.46 + .9856 * d;   // Earth's heliocentric longitude (deg) on day d of the year (d = 0: 1 January)
S.mwOrbit = (() => { const s = scene("mwOrbit", "#060a24", "#1b2a5c"), st = xWhole(s);
  s.far = nG(st); s.sky = mwSky(s.far, 15, {n: 200, mwAng: 18}); s.cam = nG(st); s.orb = k22Orbits(s.cam, 380, 470, 480, {n: 1000, spread: 26});
  const O = s.orb, cx = O.cx, cy = O.cy, E82 = O.E(82);
  // where the dust trail meets Earth's path (near Earth's mid-December place): the point of Phaethon's path nearest the 1 AU circle there
  let best = [1e9, 0]; for (let nu = -180; nu <= 180; nu += .25) { const q = O.P(nu), d = Math.hypot(q[0] - E82[0], q[1] - E82[1]); if (d < best[0]) best = [d, nu]; } s.X = O.P(best[1]);
  s.sunK = nG(s.cam); tf(s.sunK, `translate(${cx} ${cy})`); g19Sun(s.sunK, 34, {spots: 0, prom: 0}); op(O.sun, 0);
  s.mon = MW_MON.map((m, i) => { const lon = mwLonE(15 + i * 30.44), q = O.E(lon), e = nG(s.cam); const R = i === 11 ? 1.28 : 1.12; e.p = [cx + (q[0] - cx) * R, cy + (q[1] - cy) * R];   /* 17 Dec: DEC further out, clear of the ring */ e.c = chip(e, m, i === 11 ? "#e63946" : "#3a0ca3", {fs: 28}); op(e.c, 1); return e; });
  s.ring = nG(s.cam); el("circle", {r: 30, fill: "none", stroke: "#ffd60a", "stroke-width": 6}, s.ring); el("circle", {r: 46, fill: "none", stroke: "#ffd60a", "stroke-width": 3, opacity: .6}, s.ring);
  s.lSun = g19Label(s.cam, "the Sun", INK, 30, "#ffd166"); s.lE = g19Label(s.cam, "Earth's path", INK, 30, "#4cc9f0"); s.lT = g19Label(s.cam, "our dust trail", INK, 30, "#ffd166"); s.lEa = g19Label(s.cam, "Earth", INK, 28, "#4cc9f0");
  s.yr = chip(s.cam, "🌍 1 lap = 1 year", "#0077b6", {fs: 30}); s.ev = chip(s.cam, "🌠 EVERY DECEMBER", "#e63946", {fs: 34});
  s.sc = chip(st, "📏 DRAWN TO SCALE (NASA JPL)", "#2d6a4f", {fs: 30});
  s.bl = nG(st); s.B = mwRiders(s.bl, 84);
  s.lens = mwLens(nG(st));
  s.run = t => { const t0 = SC.mwOrbit.t0, t1 = SC.mwOrbit.t1, tMeet = mA("j3a", "meet", .8), tPath = mA("j3a", "blue", .45), tTr = mA("j3a", "trail", .25), tRt = mA("j3b", "right", .05), tGo = mA("j3b", "goes", .4), tYr = mA("j3b", "year", .9),
      tSo = mT0("j3c"), tMo = mA("j3d", "months", .2), tDec = mA("j3d", "december", .45), tEv = mA("j3e", "every", .6), tUh = mT0("j4"), tE4 = mT1("j4");
    // the camera: out from the crossing to the whole map (j2), then gently; on j4 back into the crossing as Earth arrives
    const kOut = ease(ramp(t, t0, t0 + 2.6)), kIn = ease(ramp(t, tUh + .3, tE4 + .2)), z = Math.exp(lerp(Math.log(4.2), Math.log(.93), kOut) + Math.log(3.4 / .93) * kIn);
    const fx = lerp(lerp(s.X[0], 760, kOut), s.X[0], kIn), fy = lerp(lerp(s.X[1], 470, kOut), s.X[1], kIn); tf(s.cam, `translate(810 480) scale(${z.toFixed(4)}) translate(${f1(-fx)} ${f1(-fy)})`);
    const C = mwCam(t, {amp: .5}); mwLay(s.far, C, .35); s.sky.run(t);
    // Earth: at its mid-December place at the start (we came from there); round once on "goes round ... once every year"; then on to the crossing
    // 17 Dec: one slow lap, December to December, ending at the crossing as Pip calls "Here comes Earth" (no jump back)
    const lon = 82 + 360 * ease(ramp(t, tGo, tE4 + .1));
    const E = O.E(lon); tf(O.earth, `translate(${f1(E[0])} ${f1(E[1])}) scale(${(1.3 / Math.sqrt(z)).toFixed(3)})`);
    { const ux = cx - E[0], uy = cy - E[1], ul = Math.hypot(ux, uy) || 1;   // its label rides on the inside of the path, clear of the month chips
      tf(s.lEa, `translate(${f1(E[0] + ux / ul * 125 / z)} ${f1(E[1] + uy / ul * 125 / z)}) scale(${(Math.max(0, pop(t, tPath)) / z).toFixed(4)})`); op(s.lEa, ramp(t, tPath, tPath + .1) * (1 - kIn)); }
    // the trail's crumbs shimmer; those Earth sweeps into glow orange
    if (!O.crumbs[0].x0) O.crumbs.forEach(e => { e.x0 = +e.getAttribute("cx"); e.y0 = +e.getAttribute("cy"); e.f0 = e.getAttribute("fill"); e.o0 = +e.getAttribute("opacity"); });
    O.crumbs.forEach((e, i) => { const hit = t > tUh && Math.hypot(e.x0 - E[0], e.y0 - E[1]) < 36; set(e, "fill", hit ? "#ff9f1c" : e.f0); op(e, hit ? 1 : e.o0 * (.75 + .25 * Math.sin(t * 2 + i))); });
    op(O.path, .35 + .25 * ramp(t, tTr - .2, tTr + .4)); set(O.earthPath, "stroke-width", f1(5 * (1 + .6 * ramp(t, tPath - .1, tPath + .3) * (1 - ramp(t, tPath + 2, tPath + 3)))));
    // the labels (sized against the camera's zoom so they stay readable)
    const L = (e, x, y, a, b) => { tf(e, `translate(${f1(x)} ${f1(y)}) scale(${(Math.max(0, pop(t, a)) * (1 + .03 * Math.sin(t * 2 + x)) / z).toFixed(4)})`); op(e, ramp(t, a - .05, a + .1) * (1 - ramp(t, b - .3, b))); };
    L(s.lSun, cx, cy + 80, t0 + 1.6, tUh + .4); L(s.lE, cx - 330, cy - 270, tPath, tUh + .4); L(s.lT, 1300, cy - 150, tTr, Math.min(tUh + .4, tEv - .05));
    s.mon.forEach((e, i) => { const a = tMo - 1.6 + i * .08, k = i === 11 ? 1 + .45 * ramp(t, tDec - .2, tDec + .3) * (1 + .1 * Math.sin(t * 5)) : 1; tf(e, `translate(${f1(e.p[0])} ${f1(e.p[1])}) scale(${(Math.max(0, pop(t, Math.min(a, tPath + .8 + i * .06))) * k / Math.sqrt(z) * .9).toFixed(4)})`); op(e, (1 - kIn) * (i === 11 ? 1 : 1 - .45 * ramp(t, tDec, tDec + .4))); });
    tf(s.ring, `translate(${f1(s.X[0])} ${f1(s.X[1])}) scale(${(Math.max(0, pop(t, tMeet - .1)) * (1 + .15 * Math.sin(t * 5)) / Math.sqrt(z)).toFixed(4)})`); op(s.ring, ramp(t, tMeet - .15, tMeet));
    L(s.yr, cx, cy + 250, tYr - .3, tSo + .5); L(s.ev, s.X[0] + (250 + 60 * Math.sqrt(z)) / z, s.X[1] + 28 / z, tEv - .1, tE4);   /* 17 Dec: clear of the month chips; stays beside the crossing as the camera zooms in */
    popAt(s.sc, 1400, 965, t, t0 + 1.2); op(s.sc, on(t, t0 + 1.2, tUh, .3));
    // the buddies watch from the corner (smaller); Pip points at the crossing
    const pos = {pip: [1330, 690], momo: [1500, 620], basil: [1650, 720]};
    Object.entries(s.B).forEach(([w, b], i) => { const [x, y] = pos[w]; b.run(t, x + 8 * Math.sin(t * .7 + i), y + 14 * Math.sin(t * 1.1 + i * 2), {spin: 10 * Math.sin(t * .5 + i), tilt: 3 * Math.sin(t * .9 + i), op: 1 - ramp(t, t1 - .1, t1 + .3)}); });
    s.lens.run(t); };
  return s; })();

/* ======================================================================================================================
   mwApproach (j5a-j5c): first person, the buddies' bubbles flying beside us towards Earth: its night side towards us (city lights), the
   Sun beyond it (a bright glow round its far edge), the thin blue air. Card "35 km a second"; Heart's sum: an inset with Singapore's real
   outline (about 50 km across: SingStat, 49 km) -> Basil's answer: a dash from Tuas to the east tip in 1.4 s of real time, with a timer;
   Pip spots the air (label). Earth grows all through the scene. */
S.mwApproach = (() => { const s = scene("mwApproach", "#03071e", "#14213d"), st = xWhole(s), M = GEO22.SG;
  s.far = nG(st); s.sky = mwSky(s.far, 25, {n: 220, mwAng: -8, bg: [[0, "#14163f"], [.55, "#070823"], [1, "#02030d"]]});
  s.mid = nG(st); s.earth = mwEarth(s.mid, 360, {sunAng: 205, sunZ: -.5, lon: 106, lat: 8}); s.gr = mwGrains(s.mid, 10, 31, {r0: 5, r1: 10});
  s.bl = nG(st); s.B = mwRiders(s.bl, 100);
  s.near = nG(st); s.bk = mwNear(s.near, 9, 15); s.rock = mwOurRock(s.near, 17);
  s.lens = mwLens(nG(st));
  s.ui = nG(st); s.card = p22Card(s.ui, "35 km a second · 22 miles a second");
  s.sgC = mwCard(s.ui, 640, 420, {head: "📍 SINGAPORE", hcol: "#2d6a4f", fill: "#48cae4"}); s.sgM = nG(s.sgC.c, {transform: "scale(.42) translate(-777 -500)"});
  g19Map(s.sgM, M, {land: "#95d5b2", sea: "#48cae4"}); s.dash = el("path", {fill: "none", stroke: "#e85d04", "stroke-width": 26, "stroke-linecap": "round", "stroke-dasharray": "3 40"}, s.sgM);
  s.gB = nG(s.sgM); el("circle", {r: 70, fill: "#ffd60a", opacity: .5, filter: "url(#blur)"}, s.gB); k22Grain(s.gB, 34, 4);
  s.km = g19Label(s.sgC.c, "↔ about 50 km", INK, 34); s.tm = nG(s.ui); el("rect", xA({x: -130, y: -58, width: 260, height: 116, rx: 26, fill: "#fffaf0", "stroke-width": 7}), s.tm); s.tmT = xT(s.tm, 0, 22, "0.0 s", 64, "#e85d04", {class: ""});
  s.lAir = g19Label(s.ui, "the air: a thin blue layer", INK, 36, "#a9def9");
  s.run = t => { const t0 = SC.mwApproach.t0, t1 = SC.mwApproach.t1, t35 = mA("j5a", "thirty-five", .3), tSg = mA("j5a", "singapore", .45), tHow = mA("j5a", "how", .75), tTwo = mA("j5b", "two", .25),
      tE5b = mT1("j5b"), tLk = mA("j5c", "look", .05), tAir = mA("j5c", "air", .85);
    const kE = ease(ramp(t, t0 - .3, t1 + .6)), C = mwCam(t, {amp: .8, y: -30 * kE, z: 1 + .05 * kE}); mwLay(s.far, C, .35); mwLay(s.mid, C, .7); mwLay(s.bl, C, 1); mwLay(s.near, C, 1.7);
    s.sky.run(t); s.earth.run(t);
    // Earth grows as we fall towards it (the edge of the air shows clearly at the end)
    const ke = Math.exp(lerp(Math.log(.55), Math.log(1.35), kE)); tf(s.earth, `translate(${f1(lerp(980, 900, kE))} ${f1(lerp(430, 700, kE))}) scale(${ke.toFixed(4)}) rotate(${f1(3 * kE)})`);
    s.gr.go(t, -.6, -.8, 220, 1300, 900, 480);
    const pos = {basil: [300, 380], momo: [760, 250], pip: [1330, 360]};
    Object.entries(s.B).forEach(([w, b], i) => { const [x, y] = pos[w]; b.run(t, x + 14 * Math.sin(t * .9 + i), y + 16 * Math.sin(t * 1.3 + i * 2), {spin: 8 * Math.sin(t * .8 + i), tilt: -6 + 4 * Math.sin(t + i), dir: 60}); });
    s.bk.run(t, 250, .22, .9); s.rock.run(t); s.lens.run(t);
    pCard(s.card, t, t35 - .1, tSg + 1.2, 120);
    // the sum: Singapore, about 50 km across; Basil's answer: 1.4 s of real time
    s.sgC.run(t, 1290, 380, tSg - .1, tE5b + .9, .95);   /* 17 Dec: lower, clear of the key-word shelf */ const T = M.tuas, Ee = M.east, ts = tTwo - .1, u = clamp((t - ts) / 1.4), x = lerp(T[0], Ee[0], u), y = lerp(T[1], Ee[1], u);
    set(s.dash, "d", `M${T[0]} ${T[1]} L${f1(x)} ${f1(y)}`); tf(s.gB, `translate(${f1(x)} ${f1(y)})`); op(s.gB, t > ts ? 1 : 0);
    popAt(s.km, 0, 150, t, tSg + .5); s.tmT.textContent = `${(1.4 * u).toFixed(1)} s`; popAt(s.tm, 1290, 690, t, tHow); op(s.tm, on(t, tHow, tE5b + .9, .3));
    mwPop(s.lAir, 700, 470, t, tAir - .1); op(s.lAir, ramp(t, tAir - .1, tAir + .1)); };
  return s; })();

/* ======================================================================================================================
   mwEntry (j6 silent, j7a-j7e): we hit the top of the air. Earth's night side fills the bottom of the frame, curved, city lights below, the
   thin air glowing blue; the view tilts and we plunge (slow motion on the hit, a short shake). The air streams past; in front of every grain
   a cap of squashed air builds and glows, orange then yellow; glowing trails behind. Basil's wrong guess (the Sun?) -> Momo: a small card,
   the Sun beyond Earth; the heat is in front -> Heart's clue: an inset, a bicycle pump; its air squeezed into less space as the handle goes
   down (dots crowding), the pump's end warm (red heat lines, arrowheads pointing outward) -> Pip names it -> Momo: the row
   squashed air -> hot air -> glowing air; the glow swells slowly (no flash). */
S.mwEntry = (() => { const s = scene("mwEntry", "#0d1b4a", "#1d3e7a"), st = xWhole(s), D = mwDefs();
  s.far = nG(st); s.sky = mwSky(s.far, 35, {n: 180, bg: [[0, "#1b2a6b"], [.5, "#0b1240"], [1, "#030716"]]});
  s.limbG = nG(s.far); s.earth = mwEarth(s.limbG, 2400, {sunAng: 200, sunZ: -.62, lon: 104, lat: -70, city: 2.2, haloK: .45});
  s.warm = xBg(nG(st), xGrad([[0, "#3d0e0e", .0], [.55, "#9d0208", .25], [1, "#ff7b00", .55]], "radialGradient", {cx: .7, cy: .78, r: .9}));
  s.mid = nG(st); s.flow = []; { const R = mwR(81); for (let i = 0; i < 44; i++) s.flow.push({e: el("path", {d: "M0 0 H-340", stroke: i % 3 ? "#bde0fe" : "#ffe8a3", "stroke-width": 3 + R() * 5, opacity: .6, "stroke-linecap": "round"}, s.mid), y: (R() - .5) * 2000, p: R(), s: .7 + R() * .6}); }
  s.sq = mwDots(nG(st), 150, {sd: 71, r: 4.2, col: "#e0fbfc", ops: [.95, .75, .5]});
  s.bl = nG(st); s.B = mwRiders(s.bl, 104);
  s.near = nG(st); s.bk = mwNear(s.near, 10, 25); s.rock = mwOurRock(s.near, 19);
  s.lens = mwLens(nG(st));
  s.ui = nG(st);
  s.sunC = mwCard(s.ui, 520, 300, {head: "☀️ WHERE IS THE SUN?", hcol: "#e85d04", fill: "#0b1240"}); { const c = s.sunC.c;
    /* 17 Dec: seen from above: the Sun up to the right; its light falls on the half of Earth that faces it (sunbeams); our side is night */
    for (let i = 0; i < 3; i++) el("path", {d: `M${130 - 4 * i} ${-56 + 18 * i} L${58 - 2 * i} ${-26 + 16 * i}`, stroke: "#ffd166", "stroke-width": 5, "stroke-linecap": "round", "stroke-dasharray": "12 10", opacity: .85}, c);
    const sg = nG(c, {transform: "translate(175 -52)"}); g19Sun(sg, 40, {spots: 0, prom: 0}); const eg = nG(c, {transform: "translate(-20 10)"}); el("circle", {r: 66, fill: "#3a86ff"}, eg);
    el("path", {d: "M0 -66 A66 66 0 0 0 0 66 Z", fill: "#081c45", transform: "rotate(-17)"}, eg); el("circle", xA({r: 66, fill: "none", "stroke-width": 5}), eg); xT(c, -20, 112, "Earth", 28, "#fff");
    const us = nG(c, {transform: "translate(-190 10)"}); el("circle", {r: 12, fill: "#ffd60a"}, us); el("path", {d: "M18 0 H60", stroke: "#ffd60a", "stroke-width": 6, "stroke-dasharray": "8 8"}, us); xT(c, -190, 62, "us", 28, "#ffd60a"); xT(c, 175, 26, "the Sun", 28, "#ffd166"); xT(c, -150, 112, "(night side)", 24, "#bde0fe"); }
  s.lHeat = g19Label(s.ui, "the heat: in front, where we hit the air", "#9d0208", 34, "#ffe8a3");
  s.pump = mwCard(s.ui, 560, 430, {head: "🔍 A CLUE: A BICYCLE PUMP", hcol: "#3a0ca3", fill: "#fdf0d5"}); { const c = s.pump.c;
    s.wheel = nG(c, {transform: "translate(130 40)"}); el("circle", xA({r: 118, fill: "none", stroke: "#22223b", "stroke-width": 26}), s.wheel); el("circle", {r: 104, fill: "none", stroke: "#6c757d", "stroke-width": 3}, s.wheel);
    for (let i = 0; i < 12; i++) el("path", {d: `M0 0 L${f1(100 * Math.cos(i * Math.PI / 6))} ${f1(100 * Math.sin(i * Math.PI / 6))}`, stroke: "#adb5bd", "stroke-width": 3}, s.wheel); el("circle", xA({r: 14, fill: "#adb5bd", "stroke-width": 4}), s.wheel);
    el("path", {d: "M-150 150 Q-60 170 40 150", stroke: "#22223b", "stroke-width": 8, fill: "none"}, c);
    s.barrel = nG(c, {transform: "translate(-150 40)"}); el("rect", xA({x: -38, y: -100, width: 76, height: 200, rx: 10, fill: "#e9ecef", "stroke-width": 6}), s.barrel);
    s.hotB = el("rect", {x: -34, y: 20, width: 68, height: 76, rx: 8, fill: "#ff6d00", opacity: 0}, s.barrel);
    s.air = mwDots(s.barrel, 34, {sd: 19, r: 4.5, col: "#3a86ff", ops: [1, .85, .7]}); s.rod = nG(s.barrel); el("rect", xA({x: -6, y: -240, width: 12, height: 150, fill: "#adb5bd", "stroke-width": 4}), s.rod);
    el("rect", xA({x: -70, y: -262, width: 140, height: 30, rx: 12, fill: "#e63946", "stroke-width": 5}), s.rod); el("rect", {x: -34, y: -96, width: 68, height: 14, rx: 4, fill: "#495057"}, s.rod);
    s.hand = nG(s.rod); el("path", xA({d: "M-46 -270 Q-50 -300 -20 -302 Q10 -304 40 -300 Q52 -290 46 -268 Z", fill: "#c68642", "stroke-width": 5}), s.hand);
    el("path", {d: "M-30 -300 V-284 M-10 -302 V-284 M10 -302 V-284 M28 -300 V-284", stroke: INK, "stroke-width": 3}, s.hand);
    s.heatP = k22Heat(c, 3, 50, 100); s.lSq = g19Label(c, "squashed air → warm", "#e85d04", SHORT ? 30 : 28); }
  s.row = nG(s.ui); s.items = [["squashed air", "#3a86ff", "squashing"], ["hot air", "#e85d04", "heats"], ["glowing air", "#f4a261", "glows"]].map(([n, c, w]) => { const g = chip(s.row, n, c, {fs: 40}); g.w = w; return g; });
  s.arr = [0, 1].map(() => p22Arrow(nG(s.row)));
  s.lSqA = g19Label(s.ui, "squashed air", "#3a86ff", SHORT ? 44 : 34, "#e0fbfc");
  s.run = t => { const t0 = SC.mwEntry.t0, t1 = SC.mwEntry.t1, tHit = t0 + .9, tWh = mA("j7a", "hot", .3), tNo = mT0("j7b"), tFr = xSeg("j7b") ? mA("j7b", "front", .6) : tWh + 2.5, tE7b = mT1("j7b"), tGo = Math.min(tNo, mT0("j7c")), tClue = mT0("j7c"), tPu = mA("j7c", "pump", .4),
      tWarm = mA("j7d", "warm", .3), tSqd = mA("j7d", "squashed", .8), tE7d = mT1("j7d"), tSqg = mA("j7e", "squashing", .3), tHe = mA("j7e", "heats", .6), tGl = mA("j7e", "glows", .9);
    const T = mwWarp(t, t0 + .5, t0 + 2.1, .3);   // slow motion on the hit (the shot's own clock)
    const hot = clamp(.25 * ramp(t, tHit, tHit + 2.2) + .3 * ramp(t, tWh - .5, tFr) + .2 * ramp(t, tSqg - .3, tHe) + .25 * ramp(t, tGl - .4, tGl + 1.6));
    const C = mwCam(t, {amp: 1 + .8 * hot, roll: -8 * ease(ramp(t, t0, tHit + 1)) + 1.5 * Math.sin(t * .9), shake: [[tHit, 26, .9]], y: 10 * Math.sin(t * 2.4) * hot});
    mwLay(s.far, C, .35); mwLay(s.mid, C, .75); mwLay(s.bl, C, 1); mwLay(s.near, C, 1.7); mwLay(s.sq, C, 1);
    s.sky.run(t); s.earth.run(t);
    // the curved night side rises into the bottom of the frame; the air band thickens as we go in
    const ki = ease(ramp(t, t0 - .2, tHit + 1.2)); tf(s.limbG, `translate(${f1(840)} ${f1(lerp(3700, 3150, ki))}) rotate(${f1(-6 + 2 * Math.sin(t * .2))})`);
    tf(s.earth.air, `scale(${(1 + .03 * ki).toFixed(4)})`); op(s.warm, hot * .95);
    s.flow.forEach(o => { const q = (T * 1.7 * o.s + o.p) % 1; tf(o.e, `translate(${f1(1500 - 2700 * q)} ${f1(o.y + (1500 - 2700 * q) * -.55)}) rotate(-29)`); op(o.e, (.25 + .55 * ki) * Math.sin(q * Math.PI)); });
    // the buddies plunge down to the right; each grain's cap of squashed air glows
    const pos = {basil: [235, 245], momo: [860, 560], pip: [1340, 300]};   /* 17 Dec: Basil higher, clear of the pump card */
    Object.entries(s.B).forEach(([w, b], i) => { const [x, y] = pos[w], j = hot * 4;
      b.run(t, x + 10 * Math.sin(t * 1.3 + i) + j * Math.sin(t * 31 + i), y + 12 * Math.sin(t * 1.7 + i * 2) + j * Math.sin(t * 27 + i), {spin: 4 * Math.sin(t + i), tilt: -8, dir: 32, hot, heat: .45 * hot, pose: w === "basil" && xIn(t, tWh - .2, tGo) ? "surprised" : "sit"}); });
    // the squashed air: dots crowding into the space in front of Momo's grain (on Momo's "squashing"), then glowing
    const kS = ramp(t, tSqg - .3, tSqg + .8) * (1 - ramp(t, t1 - .2, t1 + .4)), mx = pos.momo[0] + 66, my = pos.momo[1] + 128;   // just in front of Momo's grain
    s.sq.run(t, (q) => { if (kS <= .01) return null; const u = (q.a + t * .9) % 1, a = (q.b - .5) * 2.2, d = lerp(520, 150, Math.pow(u, .7)) * (1 + .15 * q.c);
      return [mx + 40 + Math.cos(.56 + a) * d, my + 40 + Math.sin(.56 + a) * d, kS * (.6 + .6 * u)]; });
    for (const e of s.sq.L) set(e, "fill", mix("#e0fbfc", "#ffb703", ramp(t, tHe - .2, tGl + .5)));
    mwPopB(s.lSqA, mx + 360, my + 120, t, tSqg + .2, tHe + 1.6);   /* 17 Dec: above the caption, beside the crowding dots */
    s.bk.run(t, 205, .18 + .5 * hot, .9, hot); s.rock.run(t, {heat: hot * .9}); s.lens.run(t, {hot: hot * .9});
    // Momo: the Sun is beyond Earth; the heat is in front
    s.sunC.run(t, 720, 190, tNo + .1, xSeg("j7b") ? tFr + .3 : 0, .95); mwPopB(s.lHeat, 1020, 830, t, xSeg("j7b") ? tFr : 1e9, tE7b + .9);   /* only where Heart's "in front" line is (not in Short 1) */
    // the clue: a bicycle pump (the handle goes down, the air inside is squeezed into less space, the end gets warm)
    s.pump.run(t, SHORT ? 470 : 430, SHORT ? 1050 : 690, tPu - .2, tE7d + .9, SHORT ? 1.12 : .76);   /* 17 Dec: smaller, lower: clear of Basil */
    const cyc = ((t - tPu) * 1.2 % 1 + 1) % 1, dn = t > tPu ? Math.sin(cyc * Math.PI) : 0; tf(s.rod, `translate(0 ${f1(150 * dn)})`); tf(s.hand, "");
    s.air.run(t, (q) => { const top = -82 + 150 * dn, h = 96 - top; return [-28 + q.a * 56, top + 6 + q.b * (h - 12) + 3 * Math.sin(t * 9 + q.c * 9), 1]; });
    const kw = ramp(t, tWarm - .2, tWarm + .5); op(s.hotB, .7 * kw * (.8 + .2 * dn)); tf(s.heatP, `translate(-150 70) rotate(90) scale(${(.75 * Math.max(0, pop(t, tWarm))).toFixed(3)})`); s.heatP.L.forEach((l, i) => op(l, .8 + .2 * Math.sin(t * 6 + i)));
    popAt(s.lSq, 95, -150 + 4 * Math.sin(t * 2), t, tSqd);   /* 17 Dec: over the wheel, clear of the card's title */
    // Momo's row: squashed air -> hot air -> glowing air
    tf(s.row, "translate(810 80)"); const X = [-430, 0, 430]; s.items.forEach((g, i) => popAt(g, X[i], 0, t, mA("j7e", g.w, .4 + .2 * i) - .05)); s.arr.forEach((g, i) => popAt(g, (X[i] + X[i + 1]) / 2, 0, t, mA("j7e", s.items[i + 1].w, .5) - .2, .8));
    op(s.row, 1 - ramp(t, t1 + .1, t1 + .4)); };
  return s; })();

/* ======================================================================================================================
   mwBurn (j8a-j8d, j9 silent): deep in the air, everything glowing. Basil's grain glows red, then yellow, and shrinks; drops of melted rock
   and hot gas stream off it (Heart: "Look closely": slow motion and the camera moves in on it); Pip: melting, hot gas, burning up (chips);
   Basil: all gone (the grains are gone; the bubbles float on, safe). j9: the glow fades over 2 s to a calm dark blue (no flash). */
S.mwBurn = (() => { const s = scene("mwBurn", "#3d0e0e", "#c44512"), st = xWhole(s);
  s.far = nG(st); s.bgH = xBg(s.far, xGrad([[0, "#ffb703"], [.45, "#e85d04"], [1, "#6a040f"]], "radialGradient", {cx: .62, cy: .62, r: .85})); s.bgD = xBg(s.far, xGrad([[0, "#1b2a6b"], [1, "#03071e"]], "radialGradient", {cx: .5, cy: .5, r: .8}));
  s.stars = nG(s.far); k22Stars(s.stars, 120, 151, -700, -900, 3300, 3000);
  s.mid = nG(st); s.flow = []; { const R = mwR(91); for (let i = 0; i < 40; i++) s.flow.push({e: el("path", {d: "M0 0 H-300", stroke: i % 2 ? "#ffe8a3" : "#ffd166", "stroke-width": 3 + R() * 5, opacity: .5, "stroke-linecap": "round"}, s.mid), y: (R() - .5) * 2000, p: R(), s: .7 + R() * .6}); }
  s.bl = nG(st); s.B = mwRiders(s.bl, 112);
  s.near = nG(st); s.bk = mwNear(s.near, 10, 35);
  s.lens = mwLens(nG(st));
  s.ui = nG(st); s.cM = chip(s.ui, "🔥 melting", "#e85d04", {fs: 42}); s.cG = chip(s.ui, "💨 turning into hot gas", "#9d0208", {fs: 42}); s.cB = chip(s.ui, "✨ burning up, bit by bit", "#7b2cbf", {fs: 42});
  s.cGo = chip(s.ui, "😅 all gone: nothing left to find!", "#2d6a4f", {fs: 44});
  s.run = t => { const t0 = SC.mwBurn.t0, t1 = SC.mwBurn.t1, tSm = mA("j8a", "smaller", .7), tLk = mT0("j8b"), tE8b = mT1("j8b"), tMe = mA("j8c", "melting", .45), tGas = mA("j8c", "gas", .6), tBu = mA("j8c", "burning", .85),
      tGo = mA("j8d", "gone", .25), tCou = mA("j8d", "couldn't", .6), s9 = xSeg("j9"), tq = s9 ? s9.t0 : t1 - 2, fade = ease(ramp(t, tq - .2, tq + 2));
    const kz = ease(ramp(t, tLk - .2, tLk + 1.4)) * (1 - ease(ramp(t, tGo - .3, tGo + 1.2)));
    const C = mwCam(t, {amp: 1.2 - .8 * fade, x: 160 * kz, y: 100 * kz, z: 1 + .28 * kz, roll: -6 + 3 * fade + 1.2 * Math.sin(t * .8)}); mwLay(s.far, C, .35); mwLay(s.mid, C, .75); mwLay(s.bl, C, 1); mwLay(s.near, C, 1.7);
    op(s.bgH, 1 - fade * .9); op(s.bgD, fade * .9); op(s.stars, fade * .8);
    const T = mwWarp(t, tLk, tE8b + .4, .4);
    s.flow.forEach(o => { const q = (T * 1.5 * o.s + o.p) % 1; tf(o.e, `translate(${f1(1500 - 2700 * q)} ${f1(o.y + (1500 - 2700 * q) * -.55)}) rotate(-29)`); op(o.e, .6 * Math.sin(q * Math.PI) * (1 - fade)); });
    // each grain melts away (Basil's first); the bubbles stay
    const mB = ramp(t, t0 + .2, tGo - .1), mO = ramp(t, tMe - .5, tGo + .4), hot = 1 - fade;
    const pos = {basil: [470, 420], momo: [930, 600], pip: [1250, 360]};
    Object.entries(s.B).forEach(([w, b], i) => { const [x, y] = pos[w], m = w === "basil" ? mB : mO, j = 3 * hot * (1 - fade);
      b.run(t, x + 10 * Math.sin(t * 1.2 + i) + j * Math.sin(t * 29 + i), y + 12 * Math.sin(t * 1.5 + i * 2) + 30 * fade * Math.sin(t * .6 + i), {spin: 6 * Math.sin(t + i), tilt: -8 * (1 - fade), dir: 32, hot: hot * (1 - .7 * m * m) * (m < 1 ? 1 : .25),
        heat: .55 + .45 * ramp(m, 0, .4), melt: m, drops: ramp(m, .05, .2) * (1 - ramp(m, .9, 1)), pose: w === "basil" && xIn(t, tGo - .3, tCou + .4) ? "surprised" : (t > tq + .4 ? "cheer" : "sit")}); });
    s.bk.run(t, 205, .5 * (1 - fade) + .04, .9, hot); s.lens.run(t, {hot: hot * .75});
    mwPopB(s.cM, 560, 760, t, tMe, tGo); mwPopB(s.cG, 570, 850, t, tGas, tGo); mwPopB(s.cB, 810, 110, t, tBu, tGo + 1.2); mwPopB(s.cGo, 810, 110, t, tGo + 1.25, t1 + 1); };
  return s; })();

/* ======================================================================================================================
   mwStreak (j10 silent, j11a-j11e): OUTSIDE and far away: the night sky above Earth's curved horizon (city lights), our long thin yellow
   streak across it; a magnifier at its head: the tiny grain inside a much bigger glow; a bracket: kilometres long; Pip: the row the streak /
   glowing hot air; Heart names it (METEOR) and asks how high -> a SIDE VIEW TO SCALE (6.5 px a km): the ground at y 900, a ruler 0-120 km,
   the meteor band 80-120 km, the streak at about 100 km, a jet at 11 km far below; Basil reads it off. The buddies float in the corner,
   watching. Quiet (rule 9: from far away, a meteor is silent). */
S.mwStreak = (() => { const s = scene("mwStreak", "#03071e", "#1b263b"), st = xWhole(s), PX = 6.5, GY = 900;
  s.A = nG(st); s.camA = nG(s.A); xBg(s.camA, xGrad([[0, "#020414"], [.62, "#0d1b3d"], [.86, "#1f3a73"], [1, "#2a4d8f"]])); k22Stars(s.camA, 240, 121, -700, -900, 3300, 3000);
  s.hz = nG(s.camA); s.earth = mwEarth(s.hz, 3000, {sunAng: 250, sunZ: -.7, lon: 104, lat: -71, city: 2.4, halo: false});
  s.sk = k22Streak(s.camA); s.brk = nG(s.camA); s.mag = nG(s.camA); el("circle", xA({r: 170, fill: "#0d1b3d", "stroke-width": 10, stroke: "#fff"}), s.mag);
  { const mc = xClip(s.mag, ["circle", {r: 165}]); el("ellipse", {cx: 60, cy: -26, rx: 240, ry: 100, fill: "#ff9f1c", opacity: .8, filter: "url(#blur)", transform: "rotate(-14)"}, mc);
    el("ellipse", {cx: 30, cy: -10, rx: 180, ry: 62, fill: "#ffd60a", opacity: .85, transform: "rotate(-14)"}, mc); s.mg = nG(mc, {transform: "translate(-70 24)"}); k22Grain(s.mg, 13, 3); }
  el("path", xA({d: "M120 120 L230 230", "stroke-width": 24, stroke: "#fff"}), s.mag); s.mgL = g19Label(s.mag, "the grain", INK, SHORT ? 28 : 25, xYou); s.mgA = g19Label(s.mag, "glowing hot air", "#9d0208", SHORT ? 28 : 25, "#ffe8a3");
  s.brkP = el("path", {fill: "none", stroke: "#e0fbfc", "stroke-width": 5, "stroke-linecap": "round"}, s.brk); s.brkW = nG(s.brk); s.brkL = g19Label(nG(s.brkW, {transform: "rotate(-20)"}), "kilometres long", INK, 34, "#e0fbfc");
  s.rowA = xRows(s.A, "the streak", "glowing hot air", INK, "#e85d04", 54, 44);
  s.B = nG(st); xBg(s.B, xGrad([[0, "#0d1b3d"], [.5, "#2a4d8f"], [.85, "#5fa8d3"], [1, "#bde0fe"]])); k22Stars(s.B, 90, 102, -700, -900, 3300, 900);
  s.band = el("rect", {x: -700, y: GY - 120 * PX, width: 3300, height: 40 * PX, fill: "#ffd166", opacity: .14}, s.B); s.bandL = xT(s.B, 300, GY - 112 * PX + 14, "where meteors glow", 30, "#ffd166", {"text-anchor": "start"});
  [0, 20, 40, 60, 80, 100, 120].forEach(h => { el("path", {d: `M-120 ${GY - h * PX} H-60`, stroke: "#e0fbfc", "stroke-width": 4}, s.B); xT(s.B, -20, GY - h * PX + (h ? 12 : -12), `${h} km`, 32, "#fff", {"text-anchor": "start"}); });
  el("path", {d: `M-90 ${GY} V${GY - 120 * PX}`, stroke: "#e0fbfc", "stroke-width": 4}, s.B);
  el("rect", {x: -700, y: GY, width: 3300, height: 1200, fill: "#2d6a4f"}, s.B); el("path", {d: `M-700 ${GY} H2600`, stroke: INK, "stroke-width": 6}, s.B);
  dBlocks(s.B, GY, {list: [[700, 30, 3], [740, 24, 4], [770, 30, 3], [810, 26, 4]]});
  s.skB = k22Streak(s.B); s.jet = nG(s.B); k22Jet(s.jet); s.jetL = g19Label(s.B, "a jet: about 11 km up", INK, 34, "#e0fbfc"); s.skL = g19Label(s.B, "the streak: about 100 km up", INK, 36, "#ffd166");
  s.card = p22Card(st, "80-120 km up · 50-75 miles"); s.sc = chip(s.B, "📏 HEIGHTS DRAWN TO SCALE", "#2d6a4f", {fs: 32});
  s.bl = nG(st); s.Bd = mwRiders(s.bl, 72);
  s.run = t => { const t0 = SC.mwStreak.t0, t1 = SC.mwStreak.t1, tLong = mA("j11a", "long", .45), tGr = mHas("j11a", "grains") ? mA("j11a", "grains", .9) : mA("j11a", "grain", .9), tKm = mA("j11b", "kilometres", .45), tTi = xSeg("j11b") ? mA("j11b", "tiny", .7) : tGr + .4,
      tAir = mA("j11c", "air", .85), tMet = mA("j11d", "meteor", .35), tHow = mA("j11d", "how", .5), tRul = mA("j11d", "ruler", .85), tHun = mA("j11e", "hundred", .3), tPl = mA("j11e", "plane", .8);
    const tB = tHow - .1; xVis(s.A, t < tB); xVis(s.B, t >= tB);
    // A: the long pull-back from our streak (j10), then a slow drift
    const HX = 520, HY = 600, SL = 1350, dx = Math.cos(160 * Math.PI / 180), dy = Math.sin(160 * Math.PI / 180), TX = HX - SL * dx, TY = HY - SL * dy, nx = dy * 60, ny = -dx * 60;   // n: 60 px below the streak, at right angles to it
    const kO = ease(ramp(t, t0, t0 + 2.4)), zA = Math.exp(lerp(Math.log(2.4), 0, kO)); tf(s.camA, `translate(810 480) scale(${zA.toFixed(4)}) translate(${f1(-lerp(HX, 810, kO) - 12 * Math.sin(t * .3))} ${f1(-lerp(HY, 480, kO))})`);
    tf(s.hz, `translate(820 ${3000 + 780}) rotate(${f1(-4 + .5 * Math.sin(t * .2))})`); s.earth.run(t);
    s.sk.set(HX + 6 * Math.sin(t * 3), HY, 160, SL * (.9 + .1 * kO), 30, 1); op(s.sk.glow, .5 + .1 * Math.sin(t * 9));
    tf(s.mag, `translate(${HX} ${HY}) scale(${Math.max(0, pop(t, tGr - .5)).toFixed(3)})`); tf(s.mg, `translate(-70 24) rotate(${f1(t * 30)})`);
    popAt(s.mgL, -55, -28, t, tTi - .1); popAt(s.mgA, 15, 72, t, tAir - .1);   // inside the lens, clear of the grain
    // "kilometres long": a bracket beside the whole streak, drawn from its head to its tail
    const kb = ease(ramp(t, tKm - .3, tKm + .9)), bx = lerp(HX, TX, kb), by = lerp(HY, TY, kb), tk = (x, y) => `M${f1(x - nx * .3)} ${f1(y - ny * .3)} L${f1(x + nx * .3)} ${f1(y + ny * .3)}`;
    set(s.brkP, "d", `M${f1(HX + nx)} ${f1(HY + ny)} L${f1(bx + nx)} ${f1(by + ny)} ${tk(HX + nx, HY + ny)} ${kb > .98 ? tk(TX + nx, TY + ny) : ""}`); op(s.brkP, ramp(t, tKm - .3, tKm));
    mwPop(s.brkW, (HX + TX) / 2 + nx * 1.67, (HY + TY) / 2 + ny * 1.67, t, tKm + .2);   // along the bracket, just below it
    popAt(s.rowA, 1180, 650, t, tAir);
    // B: the side view, to scale
    const yS = GY - 100 * PX; k22StreakRun(s.skB, t, tB + .1, 4.5, 1500, yS - 40, 600, yS + 25, 600, 14, 9);
    const jx = 260 + 70 * (t - tB); tf(s.jet, `translate(${f1(jx)} ${GY - 11 * PX}) scale(.5)`); popAt(s.jetL, jx + 20, GY - 11 * PX - 60, t, tPl - .1);
    popAt(s.skL, 1050, yS - 90, t, tHun); pCard(s.card, t, tHun + .6, t1 + 1, 470); popAt(s.sc, 470, 660, t, tB + .4);   /* 17 Dec: in the open sky, clear of the buddies */
    // the buddies watch from the corner, in their bubbles (the grains are gone)
    const pos = SHORT ? {momo: [1130, 850], pip: [1290, 880], basil: [1450, 820]} : {momo: [1330, 840], pip: [1490, 880], basil: [1640, 810]};
    Object.entries(s.Bd).forEach(([w, b], i) => { const [x, y] = pos[w]; b.run(t, x + 6 * Math.sin(t * .7 + i), y + 10 * Math.sin(t * 1.1 + i * 2), {melt: 1, pose: w === "basil" && t > tPl ? "pointing" : "sit"}); }); };
  return s; })();
g19Label.keep = false;
