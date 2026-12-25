/* ep15/pov.js: TheOneApp, Explored EP15, the BE THE THING journey. You are a WHITE BLOOD CELL (an air-sac defender) in a tiny air sac
   deep in the lungs. Natural sound only, no music. Load after ep15/scenes.js (uses its x helpers).
   Rule 9, TRUE TO SCALE AND SHAPE, NO FACES: you (a white blood cell) are about 21 um across; the TB bacterium is a smooth, slightly curved
   rod about 3 um long (one seventh of your width); a measles virus is a round, spiky-fringed ball about 0.2 um across (more than ten line up
   along one rod). Close views say how much closer they are and carry a scale bar.
   Our own white blood cell is the soft dome along the bottom of the picture, with the buddies (back view) riding on it.
   Camera moves: 1 = the dive in (povShrink), 2 = the zoom back out (povGrow). Everything else changes picture with clean cuts.
   Every frame depends only on t. */

const pU = (name, t) => t - SC[name].t0;
const pBg = (p, stops, cx = 810, cy = 430, r = 1300) => el("rect", {x: -900, y: -1000, width: 3600, height: 3200, fill: xGrad(stops, "radialGradient", {gradientUnits: "userSpaceOnUse", cx, cy, r})}, p);
// a smooth closed outline through n points (for soft, uneven cells)
function pSmooth(P) { const n = P.length; return `M${(P[n - 1][0] + P[0][0]) / 2} ${(P[n - 1][1] + P[0][1]) / 2} ` + P.map((q, k) => { const m = P[(k + 1) % n]; return `Q${q[0]} ${q[1]} ${(q[0] + m[0]) / 2} ${(q[1] + m[1]) / 2}`; }).join(" ") + " Z"; }

/* ---------- inside an air sac: a pink, moist, thin wall, bigger sacs showing through, capillaries with red blood cells on the move ---------- */
function pSac(p, sd, c = ["#fff3f5", "#ffc8d5", "#ee8aa6"]) { const g = el("g", {}, p); pBg(g, [[0, c[0]], [.5, c[1]], [1, c[2]]]);
  seed = sd; for (let i = 0; i < 8; i++) { const x = -100 + rnd() * 1820, y = -100 + rnd() * 1100, r = 260 + rnd() * 420;
    el("circle", {cx: x, cy: y, r, fill: "#fff", opacity: .12}, g); el("circle", {cx: x, cy: y, r, fill: "none", stroke: "#d9607f", "stroke-width": 12, opacity: .35}, g); }
  g.caps = []; for (let i = 0; i < 4; i++) { const y0 = -40 + i * 300 + rnd() * 80, a1 = rnd() * 160 - 80, a2 = rnd() * 160 - 80;
    const d = `M-400 ${y0} C200 ${y0 + a1 * 2} 600 ${y0 - 120 + a2} 1000 ${y0 + a1} S1700 ${y0 + a2} 2200 ${y0 - 40}`;
    el("path", {d, fill: "none", stroke: "#9d0208", "stroke-width": 40, opacity: .55, "stroke-linecap": "round"}, g); const pth = el("path", {d, fill: "none", stroke: "#e5383b", "stroke-width": 28, opacity: .55}, g);
    const r = [0, 1, 2, 3, 4].map(() => el("ellipse", {rx: 16, ry: 11, fill: "#d00000", stroke: "#6a040f", "stroke-width": 3, opacity: .8}, g)); g.caps.push({p: pth, r, o: rnd() * 900}); }
  return g; }
function pSacRun(g, t, sp = 70) { g.caps.forEach(c => { if (!c.L) c.L = c.p.getTotalLength(); c.r.forEach((e, j) => { const q = c.p.getPointAtLength(((t * sp + j * c.L / 5 + c.o) % c.L + c.L) % c.L); tf(e, `translate(${q.x} ${q.y})`); }); }); }

/* ---------- YOU: the white blood cell, a soft dome across the bottom (21 um = 1300 px at 62 px/um), the buddies riding on it (back view) ---------- */
function pMe(p) { const g = el("g", {}, p), RX = 650, RY = 560; seed = 77; const P = [];
  for (let k = 0; k < 44; k++) { const an = k / 44 * Math.PI * 2, rr = 1 + .035 * Math.sin(k * 2.7) + .02 * rnd(); P.push([Math.cos(an) * RX * rr, Math.sin(an) * RY * rr]); }
  const d = pSmooth(P); el("path", {d, fill: "none", stroke: xYou, "stroke-width": 34, opacity: .55}, g);
  el("path", {d, fill: xGrad([[0, "#ffffff"], [.55, "#f4f0ff"], [1, "#d6cbf5"]], "radialGradient", {cx: .45, cy: .3, r: .7}), stroke: INK, "stroke-width": 10}, g);
  el("path", {d: "M-260 -250 Q-120 -360 40 -300 Q200 -380 300 -250 Q340 -140 200 -120 Q40 -170 -80 -110 Q-250 -100 -260 -250 Z", fill: "#c3b4ee", opacity: .45}, g);   // the nucleus, faint inside
  for (let i = 0; i < 26; i++) { const a = Math.PI + rnd() * Math.PI, rr = .3 + .6 * rnd(); el("circle", {cx: Math.cos(a) * RX * rr, cy: Math.sin(a) * RY * rr, r: 7 + rnd() * 6, fill: "#a594db", opacity: .45}, g); }
  g.cell = el("g", {}, p); while (g.firstChild) g.cell.appendChild(g.firstChild); g.appendChild(g.cell);
  g.buds = ["basil", "pip", "momo"].map(w => xBud(g, w, false)); g.RX = RX; g.RY = RY; return g; }
function pMeRun(g, t, o = {}) { const k = o.k || 1, x = o.x === undefined ? 810 : o.x, y = (o.y === undefined ? 1020 + g.RY * k * .5 : o.y) + 5 * Math.sin(t * 1.6);
  tf(g, `translate(${x} ${y})`); tf(g.cell, `scale(${k})`); op(g, o.op === undefined ? 1 : o.op);
  const F = k < .8 ? [-.7, 0, .7] : [-.68, -.46, -.24], h = k < .8 ? 125 : 175;
  F.forEach((f, i) => { const bx = f * g.RX * k, by = -g.RY * k * Math.sqrt(1 - f * f); xShow(g.buds[i], bx, by + 12, h, "back", t, {bob: 2.5}); }); }
// a scale bar (rule 9): a plain bar with its length written under it
function pScale(p, px, label) { const g = el("g", {}, p); el("path", {d: `M0 0 H${px} M0 -14 V14 M${px} -14 V14`, stroke: "#fff", "stroke-width": 14, "stroke-linecap": "round"}, g);
  el("path", {d: `M0 0 H${px} M0 -14 V14 M${px} -14 V14`, stroke: INK, "stroke-width": 6, "stroke-linecap": "round"}, g); xT(g, px / 2, 56, label, 36, "#fff"); return g; }
// a plain label: a thin line from the thing to its words (rule: no arrowheads)
function pLab(p, dx, dy, text, col = INK, fs = 40) { const g = el("g", {}, p); el("path", {d: `M0 0 L${dx} ${dy}`, stroke: "#fff", "stroke-width": 10, "stroke-linecap": "round"}, g);
  el("path", {d: `M0 0 L${dx} ${dy}`, stroke: INK, "stroke-width": 4.5, "stroke-linecap": "round"}, g);
  const w = text.length * fs * .56 + 36; el("rect", {x: dx - w / 2, y: dy - fs * 1.1, width: w, height: fs * 1.25, rx: 14, fill: "#fff", stroke: INK, "stroke-width": 4}, g);
  tx(g, {x: dx, y: dy - fs * .25, "text-anchor": "middle", "font-size": fs, "font-weight": 700, fill: col}, text); return g; }
const pLabRun = (g, x, y, t, a) => { tf(g, `translate(${x} ${y})`); op(g, ramp(t, a - .1, a + .25)); };
// a "how much closer" tag (top left of a close view; in a Short, top left of the fitted view, below the header question)
const pClPos = SHORT ? "translate(230 -250)" : "translate(-110 60)";
function pCloser(p, text) { const g = el("g", {}, p); const w = text.length * 22 + 50; el("rect", {x: 0, y: -34, width: w, height: 68, rx: 20, fill: "#1b1b3a", stroke: "#fff", "stroke-width": 5}, g);
  tx(g, {x: w / 2, y: 13, "text-anchor": "middle", "font-size": 38, "font-weight": 700, fill: "#ffe14d"}, text); return g; }
// a droplet: a clear, wobbling ball of water (optionally with what it carries inside)
function pDrop(p, r, tint = "#bde0fe") { const g = el("g", {}, p); g.b = el("ellipse", {rx: r, ry: r, fill: tint, "fill-opacity": .45, stroke: "#4895ef", "stroke-width": 8}, g);
  g.in = el("g", {}, g); g.hl = el("ellipse", {cx: -r * .35, cy: -r * .4, rx: r * .28, ry: r * .16, fill: "#fff", opacity: .8, transform: "rotate(-30)"}, g); g.r = r; return g; }
function pDropRun(g, x, y, t, sq = 0) { const w = 1 + .04 * Math.sin(t * 7) + .45 * sq, h = 1 - .04 * Math.sin(t * 7) - .55 * sq;
  set(g.b, "rx", g.r * w); set(g.b, "ry", g.r * h); tf(g.b, `translate(0 ${g.r * (1 - h)})`); tf(g.hl, `translate(0 ${g.r * (1 - h) * 1.2}) rotate(-30)`); tf(g, `translate(${x} ${y})`); }

/* ======================================================================================================================
   1. povShrink (silent): the pupil breathes in on the field; CAMERA MOVE 1, the dive: into the nose, down the windpipe (C-shaped rings),
   a fork, then the grape-like air sacs, a flash. The buddies (back view) shrink with us. */
function pRing(e) { const C = 2 * Math.PI * 300; el("circle", {r: 300, fill: "none", stroke: INK, "stroke-width": 20}, e); el("circle", {r: 300, fill: "none", stroke: "#d9667f", "stroke-width": 11}, e);
  const a = {r: 291, fill: "none", "stroke-dasharray": `${C * .78} ${C * .22}`, transform: "rotate(130)", "stroke-linecap": "round"};
  el("circle", Object.assign({stroke: INK, "stroke-width": 52}, a), e); el("circle", Object.assign({stroke: "#f6efe2", "stroke-width": 38}, a), e); }
function pTube(a, off, cx = 810, cy = 480, R = 420) { a.forEach(o => { const z = ((o.z0 - off) % 1 + 1) % 1, zz = .12 + 8 * z; o.z = z;
    tf(o.e, `translate(${cx} ${cy}) scale(${R / 300 / zz})`); op(o.e, clamp((1 - z) / .3)); }); a.slice().sort((p, q) => q.z - p.z).forEach(o => a.G.appendChild(o.e)); }
function pGrapes(p) { const g = el("g", {}, p); el("path", {d: "M0 -700 V-260", stroke: INK, "stroke-width": 120, "stroke-linecap": "round"}, g); el("path", {d: "M0 -700 V-260", stroke: "#f4a3b5", "stroke-width": 100, "stroke-linecap": "round"}, g);
  seed = 9; const C = [[0, 0]]; for (let i = 0; i < 13; i++) { const a = i / 13 * Math.PI * 2, r = i % 2 ? 210 : 330; C.push([Math.cos(a) * r, Math.sin(a) * r * .9 + 40]); }
  C.forEach(([x, y], i) => { el("circle", {cx: x, cy: y, r: 150, fill: i ? "#ffb3c6" : "#ff8fab", stroke: INK, "stroke-width": 9}, g); el("circle", {cx: x - 45, cy: y - 50, r: 38, fill: "#fff", opacity: .45}, g); });
  for (let i = 0; i < 9; i++) { const a = rnd() * 6.28, b = a + 1 + rnd(); el("path", {d: `M${Math.cos(a) * 420} ${Math.sin(a) * 380} Q${rnd() * 200 - 100} ${rnd() * 200 - 100} ${Math.cos(b) * 420} ${Math.sin(b) * 380}`, fill: "none", stroke: i % 2 ? "#4895ef" : "#e5383b", "stroke-width": 12, opacity: .8}, g); }
  return g; }
S.povShrink = (() => { const s = scene("povShrink", "#7cc6fe", "#e9f7ff"), st = xWhole(s);
  s.A = el("g", {}, st); s.cam = el("g", {}, s.A); xField(s.cam); s.kidG = el("g", {transform: "translate(560 960) scale(1.5)"}, s.cam); s.kid = xKidN(s.kidG);
  s.air = [0, 1, 2, 3].map(i => el("path", {d: "M0 0 q-40 -20 -80 0 t-80 0", fill: "none", stroke: "#fff", "stroke-width": 9, "stroke-linecap": "round", opacity: 0}, s.cam));
  s.bud = el("g", {}, s.A); s.bb = ["basil", "pip", "momo"].map(w => xBud(s.bud, w, false));
  s.B = el("g", {}, st); xBg(s.B, "#3d0a18"); s.rings = tunnelG(s.B, 9, e => pRing(e));
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#5a0f24"], [1, "#2b0510"]])); s.gr = pGrapes(s.C);
  s.flash = el("rect", {x: -900, y: -1000, width: 3600, height: 3200, fill: "#fff", opacity: 0}, st);
  s.run = t => { const t0 = SC.povShrink.t0, D = SC.povShrink.t1 - t0, u = (t - t0) / D;
    xVis(s.A, u < .34); xVis(s.B, xIn(u, .34, .64)); xVis(s.C, u >= .64);
    // A: breathing in through the nose (air swirls in), then the dive at the nose
    xBodyLife(s.kid, t); const nx = 560 + 86 * 1.5, ny = 960 - 392 * 1.5, e = ease(clamp((u - .08) / .26)), z = Math.exp(3.2 * e);
    tf(s.cam, `translate(${lerp(810, nx, e) * 0 + 810} ${480}) scale(${z}) translate(${-lerp(810, nx, e)} ${-lerp(480, ny, e)})`);
    s.air.forEach((a, i) => { const q = ((u * 3 + i / 4) % 1); tf(a, `translate(${nx + 230 - q * 200} ${ny - 30 + i * 18 - q * 10})`); op(a, Math.sin(q * Math.PI) * .9); });
    const kb = 1 - ease(clamp((u - .05) / .28)); s.bb.forEach((b, i) => xShow(b, 1080 + i * 150 - (1 - kb) * (i * 150 - 150) + (1 - kb) * (nx - 1080), 1010 - (1 - kb) * (1010 - ny), 300 * kb + 6, "back", t, {op: kb > .05 ? 1 : 0}));
    // B: down the windpipe
    pTube(s.rings, (u - .34) * 3.2);
    // C: a fork of tubes, then the air sacs rush up at us; a white flash at the end
    const gz = Math.exp(3.4 * clamp((u - .64) / .36)) * .35; tf(s.gr, `translate(810 ${480 + 120 * (1 - clamp((u - .64) / .36))}) scale(${gz})`);
    op(s.flash, ramp(u, .86, .97) * (1 - ramp(u, .985, 1.05)) + (u < .345 && u > .33 ? .6 : 0)); };
  return s; })();

/* ======================================================================================================================
   2. povSac: A "you": a white blood cell, seen whole for a moment (no face: it is a cell), on the air-sac wall -> on "patrol" FIRST PERSON:
   inside the air sac, you are the dome along the bottom, the buddies ride on you. The you-tag at the top. */
S.povSac = (() => { const s = scene("povSac", "#fff3f5", "#ee8aa6"), st = xWhole(s);
  s.A = el("g", {}, st); s.sacA = pSac(s.A, 31, ["#ffe5ec", "#f7a1b5", "#b5446e"]); s.wbc = xWBC(s.A, 300, 3);
  s.glow = el("circle", {r: 340, fill: "none", stroke: xYou, "stroke-width": 16, "stroke-dasharray": "30 18", opacity: .9}, s.A);
  s.B = el("g", {}, st); s.sac = pSac(s.B, 12); s.me = pMe(s.B);
  s.tag = xYouTag(st, "You: a white blood cell 🛡️"); s.vig = xVig(st, xYou, .45);
  s.run = t => { const a = (w, f) => cue("povSac", w, f), t0 = SC.povSac.t0, tP = a("patrol", .55);
    xVis(s.A, t < tP - .1); xVis(s.B, t >= tP - .1);
    pSacRun(s.sacA, t); tf(s.wbc, `translate(810 ${470 + 10 * Math.sin(t * 1.4)}) rotate(${t * 4}) scale(${1 + .02 * Math.sin(t * 2.1)})`); tf(s.glow, `translate(810 ${470 + 10 * Math.sin(t * 1.4)}) rotate(${-t * 10})`);
    pSacRun(s.sac, t); pMeRun(s.me, t); popAt(s.tag, 810, 70, t, t0 + .15); op(s.vig, t >= tP - .1 ? 1 : 0); };
  return s; })();

/* 3. povBreath (silent): the pupil breathes in: the air sac swells round us, and fresh air rushes in from the airway above. */
S.povBreath = (() => { const s = scene("povBreath", "#fff3f5", "#ee8aa6"), st = xWhole(s);
  s.cam = el("g", {}, st); s.sac = pSac(s.cam, 44, ["#fff8fa", "#ffd6e0", "#f08fab"]);
  s.hole = el("g", {transform: "translate(810 -40)"}, s.cam); el("ellipse", {rx: 260, ry: 130, fill: "#7a1f3d", stroke: INK, "stroke-width": 10}, s.hole); el("ellipse", {rx: 200, ry: 92, fill: "#4a0d24"}, s.hole);
  s.str = []; seed = 52; for (let i = 0; i < 26; i++) s.str.push({e: el("path", {d: "M0 0 V-90", stroke: "#fff", "stroke-width": 12, "stroke-linecap": "round"}, s.cam), x: rnd() * 2 - 1, p: rnd()});
  s.me = pMe(st); s.vig = xVig(st, xYou, .45);
  s.run = t => { const u = pU("povBreath", t), sw = .5 - .5 * Math.cos(Math.min(u, 2.6) / 2.6 * Math.PI * 2 * .5);
    tf(s.cam, `translate(810 480) scale(${1 + .16 * sw}) translate(-810 -480)`); pSacRun(s.sac, t);
    s.str.forEach(o => { const q = ((u * .9 + o.p) % 1); const x = 810 + o.x * (60 + q * 900), y = -20 + q * 760; tf(o.e, `translate(${x} ${y}) rotate(${-o.x * 50 * q})`); op(o.e, Math.sin(q * Math.PI) * .85 * ramp(u, 0, .5)); });
    pMeRun(s.me, t, {y: 1330 + 30 * sw}); };
  return s; })();

/* 4. povDrop: A (outside) someone nearby coughs; tiny droplets drift on the air (no one in pain; the person looks fine) -> on "droplet"
   inside the air sac again: ONE droplet drifts down to us, wobbling, and lands on the wall (plip) [j4, silent]. A tiny rod shows inside. */
S.povDrop = (() => { const s = scene("povDrop", "#e0fbfc", "#bde0fe"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#e0f2fe"], [1, "#bfdbfe"]])); el("rect", {x: -900, y: 840, width: 3600, height: 1500, fill: "#94a3b8"}, s.A);
  for (let i = 0; i < 6; i++) el("rect", {x: -150 + i * 340, y: 80, width: 220, height: 380, rx: 12, fill: "#fff", opacity: .55}, s.A);
  s.man = xPerson(s.A, {shirt: "#2a9d8f", hair: "#3d2c1e", skin: "#c68642"}); tf(s.man, "translate(430 700) scale(1.3)");
  s.kidG = el("g", {transform: "translate(1330 780) scale(-1.05 1.05)"}, s.A); s.kid = xKidN(s.kidG);
  s.dots = []; seed = 61; for (let i = 0; i < 26; i++) s.dots.push({e: el("circle", {r: 4 + rnd() * 6, fill: "#90e0ef", stroke: "#2b6cb0", "stroke-width": 2}, s.A), a: rnd() * 1.2 - .6, v: .6 + rnd() * .5, p: rnd()});
  s.path = el("path", {d: "M500 390 Q900 250 1250 350", fill: "none", stroke: "#2b6cb0", "stroke-width": 6, "stroke-dasharray": "4 16", "stroke-linecap": "round"}, s.A);
  s.B = el("g", {}, st); s.sac = pSac(s.B, 73, ["#fff1f4", "#ffc0d0", "#e17899"]); s.dr = pDrop(s.B, 140); s.rod = xRod(s.dr.in, 93);
  s.wet = el("ellipse", {rx: 1, ry: 1, fill: "#bde0fe", opacity: 0, stroke: "#4895ef", "stroke-width": 5}, s.B); s.rod2 = xRod(s.B, 93); s.me = pMe(s.B); s.vig = xVig(s.B, xYou, .45);
  s.run = t => { const a = (w, f) => cue("povDrop", w, f), t0 = SC.povDrop.t0, tC = a("cough", .4), tD = a("droplet", .6), j4 = xSeg("j4"), tL = j4 ? j4.t0 + .2 : tD + 4;
    xVis(s.A, t < tD - .1); xVis(s.B, t >= tD - .1);
    xBodyLife(s.kid, t); s.dots.forEach(o => { const q = clamp((t - tC + .1) * o.v * .45 - o.p * .15); const x = lerp(500, 1250, q) + o.a * 120 * Math.sin(q * 3), y = lerp(390, 350, q) - Math.sin(q * Math.PI) * 120 + o.a * 60 * q;
      tf(o.e, `translate(${x} ${y})`); op(o.e, ramp(q, 0, .05) * (1 - ramp(q, .9, 1)) * (t > tC - .1 ? 1 : 0)); });
    op(s.path, ramp(t, tC + .3, tC + .8)); set(s.path, "stroke-dashoffset", -t * 30);
    pSacRun(s.sac, t); const q = clamp((t - tD + .1) / (tL - tD + .1)), dx = lerp(1300, 1080, q) + 40 * Math.sin(q * 7), dy = lerp(-160, 560, ease(q)), sq = ramp(t, tL, tL + .35);
    pDropRun(s.dr, dx, dy + 60 * sq, t, sq); tf(s.rod, `rotate(${20 + 30 * Math.sin(t)})`); op(s.dr, 1 - ramp(t, tL + .3, tL + .9));
    set(s.wet, "rx", 220 * ramp(t, tL, tL + .5)); set(s.wet, "ry", 60 * ramp(t, tL, tL + .5)); tf(s.wet, "translate(1080 690)"); op(s.wet, .55 * ramp(t, tL, tL + .3) * (1 - ramp(t, tL + 1.3, tL + 2.2)));
    tf(s.rod2, "translate(1080 680) rotate(-8)"); op(s.rod2, ramp(t, tL + .6, tL + 1)); pMeRun(s.me, t, {k: .46, x: 560}); };
  return s; })();

/* 5. povRod: closer. Us (21 um) and the TB bacterium (3 um, one seventh of our width) on the moist wall, at ONE scale (62 px = 1 um). */
S.povRod = (() => { const s = scene("povRod", "#fde2e4", "#f5b6c4"), st = xWhole(s);
  s.cam = el("g", {}, st); pBg(s.cam, [[0, "#b5446e"], [.6, "#7b2d43"], [1, "#3d0f1f"]], 810, 500, 1200);
  seed = 88; for (let i = 0; i < 9; i++) { const c = blob(s.cam, 260 + rnd() * 120, "#9b3a5c", 200 + i); set(c, "stroke", "#d9668f"); set(c, "stroke-width", 8); set(c, "opacity", .55);
    tf(c, `translate(${-100 + (i % 3) * 700 + rnd() * 200} ${(Math.floor(i / 3)) * 420 + rnd() * 100 - 60})`); }
  s.rod = xRod(s.cam, 186); s.me = pMe(st); s.lab = pLab(st, 120, -170, "TB bacterium", "#2a9d8f"); s.one = chip(st, "one cell", "#2a9d8f", {fs: 42});
  s.bar = pScale(st, 62, "1 µm"); s.vig = xVig(st, xYou, .4);
  s.run = t => { const a = (w, f) => cue("povRod", w, f), tB = a("bacterium", .4), tO = a("one", .8);
    tf(s.rod, `translate(${810 + 8 * Math.sin(t * .9)} ${520 + 5 * Math.sin(t * 1.3)}) rotate(${-10 + 3 * Math.sin(t * .7)})`);
    pMeRun(s.me, t); pLabRun(s.lab, 810, 500, t, tB); popAt(s.one, 1060, 620, t, tO); tf(s.bar, "translate(1260 760)"); };
  return s; })();

/* 6. povSplit: ×3 closer (186 px = 1 um). The rod grows longer (tick, tick, tick), pinches in the middle and SPLITS into two
   -> on "bacterium" a row: one rod -> two rods (grow, reproduce) -> Basil's line (cut to Basil). */
S.povSplit = (() => { const s = scene("povSplit", "#7b2d43", "#3d0f1f"), st = xWhole(s);
  s.A = el("g", {}, st); pBg(s.A, [[0, "#fffaf0"], [.5, "#f3e3f7"], [1, "#c9a3d9"]], 810, 470, 1100);
  seed = 5; for (let i = 0; i < 18; i++) el("circle", {cx: rnd() * 1920 - 150, cy: rnd() * 1080 - 60, r: 20 + rnd() * 50, fill: "#fff", opacity: .12}, s.A);
  s.rA = xRod(s.A, 560); s.rB = xRod(s.A, 280); s.pinch = el("ellipse", {rx: 0, ry: 0, fill: "#b5446e", opacity: .6}, s.A);
  s.split = xWord(s.A, "SPLIT!", "#ffd60a", 150); s.cl = pCloser(st, "×3 closer"); s.bar = pScale(s.A, 186, "1 µm");
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#264653"], [1, "#2a9d8f"]])); el("rect", xA({x: 160, y: 150, width: 1300, height: 560, rx: 50, fill: "#fffaf0", "stroke-width": 9}), s.B);
  s.b1 = xRod(s.B, 230); tf(s.b1, "translate(420 400) rotate(-6)"); s.b2 = xRod(s.B, 230); s.b3 = xRod(s.B, 230);
  el("path", {d: "M650 400 H760", stroke: INK, "stroke-width": 12, "stroke-linecap": "round"}, s.B); el("path", {d: "M745 370 L790 400 L745 430", fill: "none", stroke: INK, "stroke-width": 12, "stroke-linecap": "round", "stroke-linejoin": "round"}, s.B);
  s.c1 = chip(s.B, "grow", "#06d6a0", {fs: 50, ink: INK}); s.c2 = chip(s.B, "reproduce", "#3a86ff", {fs: 50});
  s.cu = xCU(st, "basil", "#2a9d8f", "#264653", d => { const pn = el("g", {transform: "translate(1200 400)"}, d); el("rect", xA({x: -300, y: -200, width: 600, height: 400, rx: 40, fill: "#fffaf0", "stroke-width": 8}), pn);
    tf(xRod(pn, 220), "translate(-20 -70) rotate(-6)"); tf(xRod(pn, 220), "translate(20 70) rotate(-6)"); });
  s.run = t => { const a = (w, f) => cue("povSplit", w, f), t0 = SC.povSplit.t0, tG = a("grows", .15), tS = a("splits", .35), tB = a("bacterium", .6), b2 = xSeg("basil2");
    xVis(s.A, t < tB - .1); xVis(s.B, t >= tB - .1 && !(b2 && t >= b2.t0 - .3));
    const g = ramp(t, tG - .2, tS - .3), pk = ramp(t, tS - .3, tS + .05), sp = ramp(t, tS + .05, tS + .9), L = lerp(560, 1000, ease(g));
    if (sp <= 0) { s.rA.set(L, .04); tf(s.rA, `translate(810 470) rotate(-4)`); op(s.rB, 0); set(s.pinch, "rx", 30 * pk); set(s.pinch, "ry", 60 * pk); tf(s.pinch, "translate(810 450)"); op(s.pinch, pk * .6); }
    else { op(s.pinch, 0); s.rA.set(500, .06); s.rB.set(500, .06); op(s.rB, 1);
      tf(s.rA, `translate(${810 - 250 - 50 * ease(sp)} ${470 - 60 * ease(sp)}) rotate(${-4 - 8 * sp})`); tf(s.rB, `translate(${810 + 250 + 50 * ease(sp)} ${470 + 60 * ease(sp)}) rotate(${-4 + 6 * sp})`); }
    xWordRun(s.split, 810, 160, t, tS + .05, 1.5, -5); popAt(s.cl, 0, 0, t, t0); tf(s.cl, pClPos); op(s.cl, t < tB - .1 ? 1 : 0); tf(s.bar, SHORT ? "translate(1150 800)" : "translate(1330 800)");
    const k = ramp(t, tB + .2, tB + .8); s.b2.set(230); s.b3.set(230); tf(s.b2, `translate(1080 ${400 - 70 * k}) rotate(-6)`); tf(s.b3, `translate(1080 ${400 + 70 * k}) rotate(-6)`);
    popAt(s.c1, 420, 600, t, a("grow", .7)); popAt(s.c2, 1080, 620, t, a("reproduce", .8));
    xCUrun(s.cu, "basil2", t, {x: 480, h: 640}); };
  return s; })();

/* 7. povAsleep: A the body's defenders (white blood cells, 7 times the rod's length) gather round the two rods and hold them still
   -> on "most" (outside) a grown-up out and about, well; a small window into the lung shows the rods asleep, ringed by defenders. */
S.povAsleep = (() => { const s = scene("povAsleep", "#fff3f5", "#ee8aa6"), st = xWhole(s);
  s.A = el("g", {}, st); s.sac = pSac(s.A, 19, ["#fff3f5", "#f9c0cf", "#d46a8c"]);
  s.rods = el("g", {transform: "translate(860 440)"}, s.A); tf(xRod(s.rods, 93), "translate(-30 -20) rotate(-12)"); tf(xRod(s.rods, 93), "translate(40 24) rotate(8)");
  s.wb = [[-1, -.2, 2], [1, -.35, 4], [-.6, -1, 6], [.7, -.95, 8]].map(([x, y, sd]) => ({g: xWBC(s.A, 300, sd), x, y}));
  s.zz = xT(s.A, 950, 300, "z z z", 54, "#7b2cbf"); s.me = pMe(s.A); s.vig = xVig(s.A, xYou, .4);
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#90e0ef"], [1, "#caf0f8"]])); el("rect", {x: -900, y: 820, width: 3600, height: 1500, fill: "#95d5b2"}, s.B);
  [[150, 1.1], [1500, 1.3]].forEach(([x, k]) => { const tr = el("g", {transform: `translate(${x} 830) scale(${k})`}, s.B); el("rect", xA({x: -16, y: -120, width: 32, height: 120, fill: "#8d5a3b", "stroke-width": 4}), tr); el("circle", xA({cx: 0, cy: -170, r: 90, fill: "#52b788", "stroke-width": 5}), tr); });
  s.man = xPerson(s.B, {shirt: "#3a86ff", hair: "#6c757d", skin: "#e0ac69"});
  s.win = el("g", {}, s.B); const wc = xClip(s.win, ["circle", {r: 190}]); el("circle", {r: 200, fill: "#f9c0cf"}, wc);
  tf(xRod(wc, 50), "translate(-14 -8) rotate(-12)"); tf(xRod(wc, 50), "translate(18 14) rotate(8)"); [[-150, -20], [140, -40], [0, -150], [10, 150]].forEach(([x, y], i) => tf(xWBC(wc, 120, 30 + i), `translate(${x} ${y})`));
  el("circle", {r: 190, fill: "none", stroke: INK, "stroke-width": 10}, s.win); xT(s.win, 70, -60, "z z", 36, "#7b2cbf");
  s.lnk = el("path", {d: "M0 0 L0 0", stroke: INK, "stroke-width": 5}, s.B); s.ok = chip(s.B, "✓ stays well", "#06a77d", {fs: 48});
  s.run = t => { const a = (w, f) => cue("povAsleep", w, f), t0 = SC.povAsleep.t0, tG = a("gather", .1), tM = a("most", .45);
    xVis(s.A, t < tM - .1); xVis(s.B, t >= tM - .1);
    pSacRun(s.sac, t, 40); const k = ease(ramp(t, tG - .2, tG + 1.6));
    s.wb.forEach(o => { const R = lerp(1100, 430, k); tf(o.g, `translate(${860 + o.x * R} ${440 + o.y * R * .75 + 300 * (1 - k) * 0}) rotate(${t * 6 * o.x})`); });
    op(s.zz, ramp(t, a("still", .4), a("still", .4) + .4)); tf(s.zz, `translate(0 ${-6 * Math.sin(t * 2)})`); pMeRun(s.me, t, {k: .46, x: 480});
    const w = ((t - tM) * 70); tf(s.man, `translate(${300 + w} ${760 + Math.abs(Math.sin(t * 5)) * -8}) scale(1.3)`);
    tf(s.win, `translate(1220 380) scale(${Math.max(0, pop(t, tM + .4))})`); set(s.lnk, "d", `M${300 + w + 10} ${760 - 220 * 1.3} L1100 470`); op(s.lnk, ramp(t, tM + .4, tM + .7));
    popAt(s.ok, 1220, 680, t, a("sick", .9)); };
  return s; })();

/* 8. povDrop2 (silent): a wide view (31 px = 1 um). The sleeping rods, ringed by defenders, small on the left; a different droplet drifts
   in from the right and lands; in it, specks too small to make out. */
S.povDrop2 = (() => { const s = scene("povDrop2", "#ffe5ec", "#c77dff"), st = xWhole(s);
  s.sac = pSac(st, 101, ["#fdf0ff", "#e7c6ff", "#b07cc6"]);
  s.rods = el("g", {transform: "translate(330 520)"}, st); tf(xRod(s.rods, 93), "translate(-30 -20) rotate(-12)"); tf(xRod(s.rods, 93), "translate(40 24) rotate(8)");
  [[-330, -40], [330, -60], [0, -280]].forEach(([x, y], i) => tf(xWBC(s.rods, 300, 40 + i), `translate(${x} ${y})`));
  s.dr = pDrop(st, 140, "#e0c3fc"); seed = 3; for (let i = 0; i < 26; i++) el("circle", {cx: rnd() * 180 - 90, cy: rnd() * 180 - 90, r: 3.2, fill: "#5a189a"}, s.dr.in);
  s.me = pMe(st); s.vig = xVig(st, xYou, .4);
  s.run = t => { const u = pU("povDrop2", t), q = clamp(u / 1.6), sq = ramp(u, 1.6, 2);
    pSacRun(s.sac, t, 40); pDropRun(s.dr, lerp(1600, 1150, ease(q)), lerp(-120, 520, ease(q)) + 50 * sq, t, sq * .6); pMeRun(s.me, t, {k: .46, x: 760}); };
  return s; })();

/* 9. povVirus: A the landed droplet (31 px = 1 um): specks -> on "measles" ×10 CLOSER (310 px = 1 um): measles viruses, round with a fine
   fringe, 62 px across; on "line" one TB rod (930 px) slides in and 15 of them line up along it -> j9: one virus drifting, it cannot grow
   or copy itself -> on "drifts" it reaches a body cell's surface and gets inside. */
S.povVirus = (() => { const s = scene("povVirus", "#f3e8ff", "#c77dff"), st = xWhole(s);
  s.A = el("g", {}, st); s.sac = pSac(s.A, 101, ["#fdf0ff", "#e7c6ff", "#b07cc6"]); s.pud = el("ellipse", {cx: 1150, cy: 600, rx: 300, ry: 90, fill: "#e0c3fc", opacity: .6, stroke: "#9d4edd", "stroke-width": 5}, s.A);
  seed = 7; s.sp = []; for (let i = 0; i < 30; i++) s.sp.push({e: el("circle", {r: 3.2, fill: "#5a189a"}, s.A), x: 1150 + rnd() * 500 - 250, y: 600 + rnd() * 120 - 60, p: rnd() * 6});
  s.lA = pLab(s.A, -160, -170, "measles viruses", "#7209b7", 36); s.me = pMe(s.A);
  s.B = el("g", {}, st); pBg(s.B, [[0, "#fbf5ff"], [.6, "#e4c1f9"], [1, "#a86cc1"]], 810, 450, 1100);
  s.vs = []; seed = 17; for (let i = 0; i < 15; i++) s.vs.push({g: xVirus(s.B, 31, i + 1), x: 200 + rnd() * 1250, y: 120 + rnd() * 700, p: rnd() * 6});
  s.rod = xRod(s.B, 930); s.lB = pLab(s.B, 0, -150, "TB bacterium", "#2a9d8f"); s.bB = pScale(s.B, 310, "1 µm"); s.clB = pCloser(s.B, "×10 closer");
  s.C = el("g", {}, st); pBg(s.C, [[0, "#e0aaff"], [.6, "#7b2cbf"], [1, "#3c096c"]], 810, 450, 1100);
  s.oneG = el("g", {}, s.C); s.one = xVirus(s.oneG, 31, 9); el("circle", {r: 75, fill: "none", stroke: "#fff", "stroke-width": 6, "stroke-dasharray": "14 10"}, s.oneG); s.oneL = pLab(s.C, 160, -150, "one measles virus", "#7209b7", 38); s.no1 = chip(s.C, "can't grow", "#495057", {fs: 46}); s.no2 = chip(s.C, "can't copy itself", "#495057", {fs: 46}); s.clC = pCloser(s.C, "×10 closer");
  s.D = el("g", {}, st); pBg(s.D, [[0, "#f3e8ff"], [1, "#c77dff"]]);
  s.cell = el("g", {transform: "translate(1300 1900)"}, s.D); el("circle", {r: 1700, fill: "#ffd5c2", stroke: INK, "stroke-width": 14}, s.cell); el("circle", {r: 1660, fill: "none", stroke: "#f4a38c", "stroke-width": 26, opacity: .6}, s.cell);
  el("ellipse", {cx: -150, cy: -1250, rx: 420, ry: 200, fill: "#e8a393", stroke: "#b5654f", "stroke-width": 8}, s.cell);
  s.lD = pLab(s.D, 150, -160, "body cell", "#e76f51"); s.v2 = xVirus(s.D, 31, 12); s.dent = el("ellipse", {cx: 640, cy: 540, rx: 1, ry: 1, fill: "none", stroke: "#e76f51", "stroke-width": 6}, s.D); s.clD = pCloser(s.D, "×10 closer");
  s.run = t => { const a = (w, f) => cue("povVirus", w, f), t0 = SC.povVirus.t0, tM = a("measles", .2), tL = a("line", .4), j9 = xSeg("j9"), t9 = j9 ? j9.t0 - .1 : a("virus", .55), tD = a("drifts", .8);
    xVis(s.A, t < tM - .1); xVis(s.B, xIn(t, tM - .1, t9)); xVis(s.C, xIn(t, t9, tD - .1)); xVis(s.D, t >= tD - .1);
    pSacRun(s.sac, t, 40); s.sp.forEach(o => tf(o.e, `translate(${o.x + 12 * Math.sin(t + o.p)} ${o.y + 6 * Math.cos(t * 1.3 + o.p)})`)); pLabRun(s.lA, 1150, 580, t, t0 + .8); pMeRun(s.me, t, {k: .46, x: 560});
    // B: drift; then the rod slides in and the balls line up along it (true scale: 15 x 0.2 um = 3 um)
    const k = ease(ramp(t, tL - .1, tL + 1.6)); tf(s.rod, `translate(${lerp(-700, 810, ease(ramp(t, tL - .4, tL + .6)))} 380)`); s.rod.set(930, .02);
    s.vs.forEach((o, i) => { const fx = o.x + 30 * Math.sin(t * .8 + o.p), fy = o.y + 24 * Math.cos(t * .7 + o.p); tf(o.g, `translate(${lerp(fx, 810 - 434 + i * 62, k)} ${lerp(fy, 500, k)}) rotate(${t * 20 + i * 24})`); });
    pLabRun(s.lB, 810, 350, t, tL + .6); tf(s.bB, "translate(650 700)"); op(s.bB, ramp(t, tL + .6, tL + 1)); tf(s.clB, pClPos);
    // C: one virus drifting
    const ox = 810 + 60 * Math.sin(t * .6), oy = 430 + 30 * Math.sin(t * .9); tf(s.oneG, `translate(${ox} ${oy})`); tf(s.one, `rotate(${t * 15})`); pLabRun(s.oneL, ox + 50, oy - 60, t, t9 + .3); popAt(s.no1, 560, 700, t, a("grow", .6)); popAt(s.no2, 1100, 700, t, a("copies", .7)); tf(s.clC, pClPos);
    // D: to the body cell's surface, and in
    const q = clamp((t - tD) / 1.8), inn = ramp(t, tD + 1.8, tD + 3.2); tf(s.v2, `translate(${lerp(200, 640, ease(q))} ${lerp(150, 500, ease(q)) + 60 * inn}) rotate(${t * 15}) scale(${1 - .3 * inn})`); op(s.v2, 1 - ramp(t, tD + 2.4, tD + 3.2));
    const rp = ramp(t, tD + 2.4, tD + 3.6); set(s.dent, "rx", 30 + 120 * rp); set(s.dent, "ry", 10 + 30 * rp); op(s.dent, rp > 0 ? 1 - rp : 0); pLabRun(s.lD, 1150, 700, t, tD + .3); tf(s.clD, pClPos); };
  return s; })();

/* 10. povCopy: A inside the body cell (its nucleus, its parts): the virus opens, and the cell's own parts are used to build new viruses,
   one by one -> on "come" outside again: the new viruses bud out through the surface (plop, plop, plop) -> Momo's line (cut to Momo). */
S.povCopy = (() => { const s = scene("povCopy", "#ffd5c2", "#e76f51"), st = xWhole(s);
  s.A = el("g", {}, st); pBg(s.A, [[0, "#fff1e6"], [.6, "#ffd5c2"], [1, "#e29578"]], 810, 450, 1200);
  const nu = blob(s.A, 330, "#e8a393", 61); tf(nu, "translate(150 560)"); set(nu, "stroke", "#b5654f"); xT(s.A, 150, 560, "nucleus", 40, "#7f3b2b", {class: ""});
  seed = 23; for (let i = 0; i < 5; i++) el("path", {d: `M${520 + i * 40} ${120 + i * 150} q120 -60 240 0 t240 0 t240 0`, fill: "none", stroke: "#f4a38c", "stroke-width": 22, "stroke-linecap": "round", opacity: .8}, s.A);
  for (let i = 0; i < 70; i++) el("circle", {cx: 450 + rnd() * 1250, cy: 60 + rnd() * 820, r: 7, fill: "#c1583c", opacity: .6}, s.A);
  s.inv = xVirus(s.A, 31, 4); s.strand = el("path", {d: "M-60 0 q15 -20 30 0 t30 0 t30 0 t30 0", fill: "none", stroke: "#7209b7", "stroke-width": 8, "stroke-linecap": "round"}, s.A);
  s.new = []; seed = 29; for (let i = 0; i < 12; i++) s.new.push({g: xVirus(s.A, 31, 20 + i), x: 1000 + Math.cos(i * 2.4) * (120 + (i % 4) * 70), y: 470 + Math.sin(i * 2.4) * (90 + (i % 4) * 55)});
  s.cl = pCloser(st, "×10 closer"); s.lA = chip(s.A, "inside a body cell", "#e76f51", {fs: 42});
  s.B = el("g", {}, st); pBg(s.B, [[0, "#f3e8ff"], [1, "#c77dff"]]);
  const cellB = el("g", {transform: "translate(810 2350)"}, s.B); el("circle", {r: 1700, fill: "#ffd5c2", stroke: INK, "stroke-width": 14}, cellB);
  s.bud = [0, 1, 2, 3, 4, 5].map(i => ({g: xVirus(s.B, 31, 40 + i), x: 360 + i * 180})); s.lB = chip(s.B, "new viruses", "#7209b7", {fs: 46});
  s.cu = xCU(st, "momo", "#ffd5c2", "#e29578", d => { const c = el("g", {transform: "translate(1220 420)"}, d); el("circle", {r: 230, fill: "#ffd5c2", stroke: INK, "stroke-width": 10}, c);
    el("circle", {cx: -40, cy: 20, r: 80, fill: "#e8a393", stroke: "#b5654f", "stroke-width": 6}, c); for (let i = 0; i < 9; i++) tf(xVirus(c, 22, 60 + i), `translate(${Math.cos(i * .7) * (i < 5 ? 150 : 270)} ${Math.sin(i * .7) * (i < 5 ? 150 : 270)})`); });
  s.run = t => { const a = (w, f) => cue("povCopy", w, f), t0 = SC.povCopy.t0, tP = a("parts", .3), tC = a("come", .7), m1 = xSeg("momo1"), j10 = xSeg("j10"), tE = j10 ? j10.t1 + .3 : 1e9;
    xVis(s.A, t < tC - .1); xVis(s.B, xIn(t, tC - .1, m1 ? m1.t0 - .3 : 1e9)); op(s.cl, t < tC - .1 ? 1 : 0); tf(s.cl, pClPos);
    const e = ease(clamp((t - t0) / 1.2)), open = ramp(t, t0 + 1.2, t0 + 1.8); tf(s.inv, `translate(${lerp(820, 820, e)} ${lerp(-80, 330, e)}) rotate(${t * 20}) scale(${1 + .3 * open})`); op(s.inv, 1 - open);
    tf(s.strand, `translate(820 330) rotate(${t * 30})`); op(s.strand, open * (1 - ramp(t, tC - 1, tC - .5)));
    s.new.forEach((o, i) => { const ta = tP + i * Math.max(.12, (tC - tP - .6) / 12); tf(o.g, `translate(${o.x + 6 * Math.sin(t * 2 + i)} ${o.y + 6 * Math.cos(t * 2 + i)}) scale(${Math.max(0, pop(t, ta, .3))}) rotate(${i * 30})`); });
    popAt(s.lA, 1050, 150, t, t0 + .3);
    s.bud.forEach((o, i) => { const ta = tC + .2 + i * .45, q = clamp((t - ta) / 1.2), y = 650 - 30 - 300 * ease(q), bulge = Math.sin(clamp((t - ta) / .5) * Math.PI);
      tf(o.g, `translate(${o.x} ${q <= 0 ? 700 : y}) scale(${1 + .15 * bulge})`); op(o.g, ramp(t, ta - .05, ta)); });
    popAt(s.lB, 810, 180, t, tC + 1.2);
    xCUrun(s.cu, "momo1", t, {x: 480, h: 640}); };
  return s; })();

/* 11. povTrain: A back with us in the air sac: a vaccine has trained us, and we carry its picture of the germs (a card) -> on "know" the
   defenders close round the germs fast and stop them early (chime). */
S.povTrain = (() => { const s = scene("povTrain", "#fff3f5", "#ee8aa6"), st = xWhole(s);
  s.A = el("g", {}, st); s.sac = pSac(s.A, 12); s.card = el("g", {}, s.A);
  el("rect", xA({x: -380, y: -190, width: 760, height: 380, rx: 36, fill: "#fffaf0", "stroke-width": 9}), s.card); xT(s.card, 0, -120, "💉 trained by a vaccine", 46, "#06a77d", {class: ""});
  tf(xRod(s.card, 220), "translate(-180 20) rotate(-6)"); tf(xVirus(s.card, 34, 5), "translate(170 20)"); tf(xTick(s.card, 34), "translate(-180 120)"); tf(xTick(s.card, 34), "translate(170 120)");
  s.me = pMe(s.A); s.tag = xYouTag(s.A, "You: a white blood cell 🛡️"); s.vig = xVig(s.A, xYou, .45);
  s.B = el("g", {}, st); s.sacB = pSac(s.B, 57, ["#fff3f5", "#f7b2c4", "#c45478"]);
  s.germs = el("g", {transform: "translate(810 430)"}, s.B); seed = 66; for (let i = 0; i < 14; i++) tf(xVirus(s.germs, 3, i), `translate(${rnd() * 90 - 45} ${rnd() * 70 - 50})`); tf(xRod(s.germs, 74), "translate(-10 50) rotate(10)");
  s.wb = [0, 1, 2, 3, 4, 5].map(i => ({g: xWBC(s.B, 260, 70 + i), a: i / 6 * Math.PI * 2}));
  s.ok = chip(s.B, "✓ stopped early", "#06a77d", {fs: 48}); s.me2 = pMe(s.B);
  s.run = t => { const a = (w, f) => cue("povTrain", w, f), t0 = SC.povTrain.t0, tK = a("know", .45), tS = a("stop", .7);
    xVis(s.A, t < tK - .1); xVis(s.B, t >= tK - .1); pSacRun(s.sac, t); pSacRun(s.sacB, t);
    tf(s.card, `translate(810 400) scale(${Math.max(0, pop(t, a("trained", .2) - .1)) * (1 + .02 * Math.sin(t * 3))})`); pMeRun(s.me, t); popAt(s.tag, 810, 70, t, t0 + .1);
    const k = ease(ramp(t, tK, tK + 1.4)); s.wb.forEach(o => { const R = lerp(1200, 300, k); tf(o.g, `translate(${810 + Math.cos(o.a + t * .2) * R} ${430 + Math.sin(o.a + t * .2) * R * .7})`); });
    op(s.germs, 1 - .5 * ramp(t, tS, tS + 1)); popAt(s.ok, 810, 150, t, tS + .1); pMeRun(s.me2, t, {k: .4, x: 360}); };
  return s; })();

/* 12. povGrow (silent): CAMERA MOVE 2: a flash, and we zoom back out (the airway rings, quickly) to the school field: the pupil, well. */
S.povGrow = (() => { const s = scene("povGrow", "#7cc6fe", "#e9f7ff"), st = xWhole(s);
  s.B = el("g", {}, st); xBg(s.B, "#3d0a18"); s.rings = tunnelG(s.B, 9, e => pRing(e));
  s.A = el("g", {}, st); s.cam = el("g", {}, s.A); xField(s.cam); s.kidG = el("g", {transform: "translate(700 960) scale(1.3)"}, s.cam); s.kid = xKidN(s.kidG);
  s.bud = el("g", {}, s.A); s.bb = ["basil", "pip", "momo"].map(w => xBud(s.bud, w));
  s.flash = el("rect", {x: -900, y: -1000, width: 3600, height: 3200, fill: "#fff", opacity: 0}, st);
  s.run = t => { const u = pU("povGrow", t); xVis(s.B, u < .8); xVis(s.A, u >= .8);
    pTube(s.rings, 2 - u * 2.4); const e = ease(clamp((u - .8) / 1.1)), z = Math.exp(2.6 * (1 - e));
    const nx = 700 + 86 * 1.3, ny = 960 - 392 * 1.3; tf(s.cam, `translate(810 480) scale(${z}) translate(${-lerp(nx, 810, e)} ${-lerp(ny, 480, e)})`); xBodyLife(s.kid, t);
    s.bb.forEach((b, i) => xShow(b, 1060 + i * 190, 1000, 280, ["cheer", "waving", "cheer"][i], t, {op: ramp(u, 1.6, 1.9), k: Math.max(.01, pop(t, SC.povGrow.t0 + 1.6 + i * .12))}));
    op(s.flash, 1 - ramp(u, 0, .35) + ramp(u, .7, .8) * (1 - ramp(u, .8, 1.1))); };
  return s; })();
