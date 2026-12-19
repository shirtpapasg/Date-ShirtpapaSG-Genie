/* ep17/pov.js: TheOneApp, Explored EP17, the BE THE THING journey. You are a WATER BEAR in the moss on a void-deck wall after the rain.
   Natural sound only, no music. Load after ep17/scenes.js.
   Rule 9, TRUE TO SHAPE AND SCALE: the water bear has four pairs of stubby legs with claws and lives in the thin film of water on the moss
   leaves; it is "no bigger than a full stop", so a moss leaf (a few times longer than the bear) towers over it and a water drop is bigger
   than it is. The tun is the same animal dried into a wrinkled barrel, legs pulled in. Water vapour is never drawn as white puffs: only
   faint dotted trails rising (as EP13). Rule 3: gentle (the rain is shimmering, not scary).
   YOU: the water bear's own back is the warm dome along the bottom of the first-person views, its two front legs reaching ahead; the
   buddies ride on it in back view. Every frame depends only on t. */

const RAIN = ["#FFC83A", "#FF6F61", "#FF8FB1", "#9B6BFF", "#3A8DFF", "#2EC4B6", "#43BF6C"];
const pStar = (p, r, col) => el("path", {d: `M0 ${-r} Q${r * .16} ${-r * .16} ${r} 0 Q${r * .16} ${r * .16} 0 ${r} Q${-r * .16} ${r * .16} ${-r} 0 Q${-r * .16} ${-r * .16} 0 ${-r} Z`, fill: col, stroke: INK, "stroke-width": 3}, p);
function pShock(p) { const g = el("g", {}, p); g.c = [["#FFC83A", 0, 1], ["#FF8FB1", -.9, .75], ["#2EC4B6", -1.7, .55]].map(([c, dr, k]) => { const e = el("circle", {fill: "none", stroke: c}, g); e.dr = dr; e.k = k; return e; });
  g.at = (x, y, r, o, w = 26) => { op(g, o); g.c.forEach(e => { set(e, "cx", x); set(e, "cy", y); set(e, "r", Math.max(1, r + e.dr * w)); set(e, "stroke-width", w * e.k); }); }; return g; }
const pLabRun = (g, x, y, t, a) => { tf(g, `translate(${x} ${y})`); op(g, ramp(t, a - .1, a + .25)); };
const povCard17 = (p, text) => chip(p, text, "#1b1b3a", {fs: 36});
const pCard = (c, t, a, b, y = 820) => { tf(c, `translate(810 ${y}) scale(${Math.max(0, pop(t, a))})`); op(c, on(t, a, b, .3)); };

/* ---------- the moss forest at water-bear size: shoots like trees (three depths), drops like glass balls, the leaf we stand on ---------- */
function pForest(p, o = {}) { const g = el("g", {}, p); seed = o.sd || 3; g.sh = []; g.drops = [];
  xBg(g, xGrad(o.sky || [[0, "#fef9e7"], [.5, "#d8f3dc"], [1, "#95d5b2"]]));
  g.light = el("g", {opacity: 0}, g); [0, 1, 2, 3].forEach(i => el("path", {d: `M${300 + i * 330} -200 L${120 + i * 380} 1200 L${380 + i * 380} 1200 L${420 + i * 330} -200 Z`, fill: "#fff8c4", opacity: .35}, g.light));
  [[.42, 11, 520, "#a3c9a8", 1], [.7, 8, 820, "#52b788", .9], [1.15, 6, 1250, "#2d6a4f", 1]].forEach(([k, n, h, col, o2], L) => {
    for (let i = 0; i < n; i++) { const x = -200 + (i + rnd() * .6) * 2000 / n, hh = h * (.8 + .4 * rnd()), m = wMoss(g, hh, {leaf: hh * .22, n: Math.round(8 + 4 * k), bend: (rnd() - .5) * .35, col: L === 2 ? (i % 2 ? "#40916c" : "#2d6a4f") : col});
      tf(m, `translate(${x} ${1060 + L * 60})`); op(m, o2); g.sh.push(m); }
    if (L === 1) for (let i = 0; i < 5; i++) { const d = wDrop(g, 70 + rnd() * 70); d.x = -60 + i * 400 + rnd() * 120; d.y = 120 + rnd() * 380; d.r0 = 1; g.drops.push(d); } });
  g.leaf = el("g", {}, g); el("path", xA({d: "M-700 1400 Q810 520 2600 1400 Z", fill: "#55a630", "stroke-width": 8}), g.leaf); el("path", {d: "M810 1400 Q790 900 810 700", stroke: "#2b7a0b", "stroke-width": 16, fill: "none"}, g.leaf);
  g.film = el("path", {d: "M-700 1400 Q810 560 2600 1400 Z", fill: "#90e0ef", opacity: .45}, g.leaf);
  g.dry = k => { g.sh.forEach(m => m.dry(k)); set(g.leaf.firstChild, "fill", mix("#55a630", "#9a9150", k)); };
  g.runDrops = (t, sh = 0) => g.drops.forEach((d, i) => { const s = Math.max(0, 1 - sh); tf(d, `translate(${d.x + 6 * Math.sin(t * .7 + i)} ${d.y + 5 * Math.sin(t * 1.3 + i)}) scale(${s})`); op(d, s > .03 ? 1 : 0); });
  return g; }
/* YOU: the water bear's own back seen from behind (a warm, clear dome with its segment folds), the two front legs reaching ahead onto
   the leaf, claws out; g.walk(ph, amp) steps them; the buddies ride on the back (back view). */
function pYou(p) { const g = el("g", {}, p), RX = 640, RY = 380; g.legs = [-1, 1].map(s => { const L = el("g", {}, g); L.s = s; const inner = el("g", {}, L); L.inner = inner;
    el("path", xA({d: "M-60 0 Q-70 -150 -40 -230 Q0 -262 40 -230 Q70 -150 60 0 Z", fill: "#e2ad72", "stroke-width": 8}), inner);
    [-24, 0, 24].forEach(cx => el("path", {d: `M${cx} -238 q${cx / 2} -40 ${cx} -60`, stroke: "#4a2f17", "stroke-width": 9, fill: "none", "stroke-linecap": "round"}, inner)); return L; });
  g.cell = el("g", {}, g); el("ellipse", {rx: RX, ry: RY, fill: "none", stroke: xYou, "stroke-width": 30, opacity: .5}, g.cell);
  el("ellipse", {rx: RX, ry: RY, fill: xGrad([[0, "#fff1dc"], [.5, "#f0c995"], [1, "#cf9a5e"]], "radialGradient", {cx: .45, cy: .2, r: .8}), stroke: INK, "stroke-width": 10}, g.cell);
  [.82, .6, .38].forEach(f => el("ellipse", {cy: RY * (1 - f) * .9, rx: RX * f, ry: RY * f, fill: "none", stroke: "#a8743f", "stroke-width": 6, opacity: .6}, g.cell));
  seed = 77; for (let i = 0; i < 14; i++) { const a = Math.PI + .3 + rnd() * (Math.PI - .6), rr = .3 + .55 * rnd(); el("ellipse", {cx: Math.cos(a) * RX * rr, cy: Math.sin(a) * RY * rr, rx: 16, ry: 10, fill: "#7fae55", opacity: .55}, g.cell); }
  el("ellipse", {cx: -180, cy: -280, rx: 180, ry: 40, fill: "#fff", opacity: .3, transform: "rotate(-8 -180 -280)"}, g.cell);
  g.buds = ["basil", "pip", "momo"].map(w => xBud(g, w, false)); g.RX = RX; g.RY = RY; return g; }
function pYouRun(g, t, o = {}) { const k = o.k || 1, x = o.x === undefined ? 810 : o.x, y = (o.y === undefined ? 1040 + g.RY * k * .45 : o.y) + (SHORT ? 240 : 0) + 4 * Math.sin(t * 1.6);   // in a Short the dome sits lower, clear of the captions
  tf(g, `translate(${x} ${y}) rotate(${o.rot || 0})`); tf(g.cell, `scale(${k})`); op(g, o.op === undefined ? 1 : o.op);
  const amp = o.amp === undefined ? 1 : o.amp, tuck = o.tuck || 0;
  g.legs.forEach((L, i) => { const ph = (o.ph || 0) + i * Math.PI, st = amp * Math.sin(ph); tf(L, `translate(${L.s * 470 * k} ${-RYk(g, k) * .55}) rotate(${L.s * 22 + 10 * st})`);
    tf(L.inner, `translate(0 ${-20 * amp * Math.max(0, Math.cos(ph))}) scale(${k} ${k * (1 - .9 * tuck)})`); op(L.inner, 1 - ramp(tuck, .6, .9)); });
  const F = [-.55, -.25, .05], h = o.h || 170, pose = o.pose || "back";
  F.forEach((f, i) => { const bx = f * g.RX * k, by = -g.RY * k * Math.sqrt(1 - f * f); xShow(g.buds[i], bx, by + 10, h, typeof pose === "string" ? pose : pose[i], t, {bob: 2.5, op: o.budOp === undefined ? 1 : o.budOp}); }); }
const RYk = (g, k) => g.RY * k;
// a full-screen dark iris closing in from the edges (the view curling in): k 0 open .. 1 almost shut
function pIris(p) { const g = el("g", {}, p), id = "pir" + (++xUid), m = el("mask", {id}, xDefs()); el("rect", {x: -900, y: -1000, width: 3600, height: 3200, fill: "#fff"}, m);
  g.hole = el("ellipse", {cx: 810, cy: 470, rx: 1400, ry: 900, fill: "#000"}, m); el("rect", {x: -900, y: -1000, width: 3600, height: 3200, fill: "#3b2a1a", mask: `url(#${id})`}, g);
  g.k = k => { set(g.hole, "rx", lerp(1400, 160, k)); set(g.hole, "ry", lerp(900, 110, k)); }; g.k(0); return g; }
// dotted vapour trails rising (never white puffs): g.run(t, k) k = how many
function pVapour(p, n = 10) { const g = el("g", {}, p); seed = 61; g.v = []; for (let i = 0; i < n; i++) g.v.push({e: el("path", {d: "M0 0 q20 -60 0 -120 q-20 -60 0 -120", fill: "none", stroke: "#e0f7ff", "stroke-width": 9, "stroke-dasharray": "3 22", "stroke-linecap": "round"}, g), x: -100 + rnd() * 1800, y: 500 + rnd() * 450, p: rnd()});
  g.run = (t, k) => g.v.forEach((o, i) => { const q = (t * .45 + o.p) % 1; tf(o.e, `translate(${o.x} ${o.y - q * 260})`); op(o.e, k * Math.sin(q * Math.PI) * .9); }); return g; }

/* ======================================================================================================================
   1. povShrink (silent): at the void-deck pillar, the camera dives through the hand lens into the moss; the buddies shrink and fly in with
   us (back view) -> the Sparkle Warp -> a shockwave opens on the moss forest at water-bear size. */
S.povShrink = (() => { const s = scene("povShrink", "#9fb4c7", "#eef3f5"), st = xWhole(s);
  s.A = el("g", {}, st); s.cam = el("g", {}, s.A); s.vd = wVoidDeck(s.cam, {mx: 1395}); s.lens = wLens(s.cam, 70); tf(s.lens, "translate(1370 760) rotate(-10)");
  s.bud = el("g", {}, s.A); s.bb = ["basil", "pip", "momo"].map(w => xBud(s.bud, w, false));
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#ffffff"], [.25, "#b7e4c7"], [1, "#1b4332"]], "radialGradient", {cx: .5, cy: .5, r: .7}));
  s.sh = [0, 1, 2].map(() => pShock(s.B)); seed = 33; s.stars = []; for (let i = 0; i < 46; i++) { const e = el("g", {}, s.B); pStar(e, 10 + rnd() * 16, RAIN[i % 7]); s.stars.push({e, a: rnd() * Math.PI * 2, p: rnd()}); }
  s.bw = el("g", {}, s.B); s.bw.b = ["basil", "pip", "momo"].map(w => xBud(s.bw, w, false));
  s.C = el("g", {}, st); s.fC = pForest(s.C, {sd: 5}); s.iris = el("circle", {cx: 810, cy: 480, r: 0}, el("clipPath", {id: "pIrisIn"}, xDefs())); set(s.C, "clip-path", "url(#pIrisIn)"); s.shC = pShock(st);
  s.flash = el("rect", {x: -900, y: -1000, width: 3600, height: 3200, fill: "#fff", opacity: 0}, st);
  s.run = t => { const t0 = SC.povShrink.t0, D = SC.povShrink.t1 - t0, u = (t - t0) / D;
    xVis(s.A, u < .4); xVis(s.B, xIn(u, .4, .8)); xVis(s.C, u >= .8);
    const fx = 1395, fy = 800, e = ease(clamp((u - .04) / .36)), z = Math.exp(3.6 * e); s.vd.runDrips(t);
    tf(s.cam, `translate(810 480) scale(${z}) translate(${-lerp(810, fx, e)} ${-lerp(480, fy, e)})`);
    const kb = 1 - e; s.bb.forEach((b, i) => xShow(b, lerp(420 + i * 170, 810, e), lerp(1000, 480, e), 290 * kb + 4, "back", t, {op: kb > .05 ? 1 : 0}));
    const w = (u - .4) / .4; s.sh.forEach((g, i) => { const q = (w * 1.6 + i / 3) % 1; g.at(810, 480, q * 1300, (1 - q) * .9); });
    s.stars.forEach(o => { const q = (w * 1.4 + o.p) % 1, r = 60 + q * q * 1300; tf(o.e, `translate(${810 + Math.cos(o.a + w) * r} ${480 + Math.sin(o.a + w) * r}) rotate(${q * 360}) scale(${.4 + q * 1.8})`); op(o.e, Math.sin(q * Math.PI)); });
    s.bw.b.forEach((b, i) => { const an = i / 3 * Math.PI * 2 + w * 5, rr = 150 * (1 - w * .6); xShow(b, 810 + Math.cos(an) * rr, 480 + Math.sin(an) * rr + 60, lerp(150, 60, w), "back", t, {rot: Math.sin(w * 9 + i) * 20}); });
    const ir = ease(clamp((u - .8) / .18)); set(s.iris, "r", ir * 1500); s.shC.at(810, 480, ir * 1500, u >= .8 ? 1 - ir : 0, 40); s.fC.runDrops(t); s.fC.dry(0);
    op(s.flash, (u > .38 && u < .42 ? .7 : 0) + ramp(u, .76, .8) * (1 - ramp(u, .8, .86)) * .8); };
  return s; })();

/* ======================================================================================================================
   2. povMoss: OUTSIDE, close: you, the water bear, on a moss leaf (the you-ring, the tag "You: a water bear 🐻") -> on "no" a book page
   ("... no bigger than the full stop at the end of this sentence.") and the camera dives onto its full stop, where a water bear of the
   same size walks (card NO BIGGER THAN A FULL STOP •) -> on "This" FIRST PERSON in the moss forest: shoots tower like trees, drops hang
   like giant glass balls with the void deck's light inside; you are the dome along the bottom, the buddies on your back. */
S.povMoss = (() => { const s = scene("povMoss", "#d8f3dc", "#95d5b2"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#e9f5db"], [1, "#b5e48c"]])); seed = 4; for (let i = 0; i < 6; i++) { const m = wMoss(s.A, 900 + rnd() * 300, {leaf: 170, n: 8, bend: (rnd() - .5) * .3, col: "#74c69d"}); tf(m, `translate(${-200 + i * 380} 1200)`); op(m, .6); }
  el("path", xA({d: "M-300 1100 Q600 560 1900 820 L1900 1300 H-300 Z", fill: "#52b788", "stroke-width": 8}), s.A); el("path", {d: "M-300 1100 Q600 560 1900 820", stroke: "#90e0ef", "stroke-width": 26, fill: "none", opacity: .6}, s.A);
  s.wbA = wBear(s.A, {sd: 2}); s.ringA = el("ellipse", {rx: 380, ry: 220, fill: "none", stroke: xYou, "stroke-width": 12, "stroke-dasharray": "28 16"}, s.A); s.dropA = wDrop(s.A, 150);
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#fdf6e3"], [1, "#f1e3c6"]])); s.pg = el("g", {}, s.B);
  el("rect", xA({x: 160, y: 120, width: 1300, height: 760, rx: 14, fill: "#fffdf6", "stroke-width": 8}), s.pg);
  ["A stubby creature", "no bigger than the full stop", "at the end of this sentence"].forEach((l, i) => tx(s.pg, {x: 1300, y: 320 + i * 150, "text-anchor": "end", "font-size": SHORT ? 66 : 84, "font-weight": 600, fill: INK}, l));
  s.dot = el("circle", {cx: 1318, cy: 612, r: 10, fill: INK}, s.pg); s.wbB = wBear(s.pg, {sd: 6}); s.ringB = el("circle", {r: 44, fill: "none", stroke: "#e63946", "stroke-width": 5}, s.pg);
  s.cardB = povCard17(st, "NO BIGGER THAN A FULL STOP •");
  s.C = el("g", {}, st); s.fC = pForest(s.C, {sd: 9}); s.me = pYou(s.C); s.labD = pLab(s.C, -90, -150, "a water drop", "#118ab2", 40);
  s.tag = xYouTag(st, "You: a water bear 🐻");
  s.run = t => { const a = (w, f) => xW("j1", w, f), t0 = SC.povMoss.t0, tN = a("no", .25) - .1, tT = a("this", .55) - .1;
    xVis(s.A, t < tN); xVis(s.B, xIn(t, tN, tT)); xVis(s.C, t >= tT);
    tf(s.wbA, `translate(${700 + 30 * Math.sin(t * .6)} ${800 - 40 * Math.sin(t * .6) * .3}) rotate(-12) scale(.9)`); s.wbA.walk(t * 5, 1); tf(s.ringA, `translate(${720 + 30 * Math.sin(t * .6)} 650) rotate(${t * 10})`);
    tf(s.dropA, `translate(1320 ${300 + 6 * Math.sin(t * 1.5)})`);
    // B: the camera dives onto the full stop; a water bear the same size beside it
    const kz = ease(ramp(t, tN + .4, tN + 1.8)), z = Math.exp(1.7 * kz); tf(s.pg, `translate(810 480) scale(${z}) translate(${-lerp(810, 1345, kz)} ${-lerp(480, 600, kz)})`);
    tf(s.wbB, `translate(${1372 + 3 * Math.sin(t)} 618) scale(.05)`); s.wbB.walk(t * 6, 1); tf(s.ringB, "translate(1345 606)"); op(s.ringB, ramp(t, a("stop", .4), a("stop", .4) + .3)); pCard(s.cardB, t, a("full", .38), tT);
    // C: first person in the forest
    s.fC.runDrops(t); s.fC.dry(0); pYouRun(s.me, t, {ph: t * 3, amp: .3}); pLabRun(s.labD, s.fC.drops[2].x + 6 * Math.sin(t * .7 + 2), s.fC.drops[2].y + 5 * Math.sin(t * 1.3 + 2) - 60, t, a("drop", .85));
    popAt(s.tag, 810, 70, t, t0 + .15); op(s.tag, on(t, t0 + .15, tN, .2) + (t >= tT ? 1 : 0) * (1 - ramp(t, SC.povMoss.t1, SC.povMoss.t1 + .3))); };
  return s; })();

/* ======================================================================================================================
   3. povWalk: FIRST PERSON, looking down at your own two front legs, claws gripping the moss leaf, stepping (label "claws") -> on "through"
   OUTSIDE, low and close: the water bear walking in the thin, shining film of water between two leaves, the buddies following (back view). */
S.povWalk = (() => { const s = scene("povWalk", "#d8f3dc", "#95d5b2"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, "#40916c"); el("path", xA({d: "M-400 -200 Q810 -100 2000 -200 L2100 1300 H-500 Z", fill: "#55a630", "stroke-width": 0}), s.A);
  for (let i = 0; i < 12; i++) el("path", {d: `M${-300 + i * 190} 1300 Q${700 + i * 10} 400 810 -200`, stroke: "#4a9a2a", "stroke-width": 10, fill: "none", opacity: .7}, s.A);
  el("path", {d: "M810 1300 Q800 500 810 -200", stroke: "#2b7a0b", "stroke-width": 30, fill: "none"}, s.A); s.filmA = el("rect", {x: -500, y: -300, width: 2700, height: 1700, fill: "#90e0ef", opacity: .3}, s.A);
  s.glint = [0, 1, 2, 3, 4, 5].map(i => el("ellipse", {rx: 70, ry: 10, fill: "#fff", opacity: .6}, s.A));
  s.legs = [-1, 1].map(sd => { const L = el("g", {}, s.A); const inner = el("g", {}, L);
    el("path", xA({d: "M-110 400 Q-130 60 -80 -120 Q0 -190 80 -120 Q130 60 110 400 Z", fill: "#e2ad72", "stroke-width": 10}), inner); el("path", {d: "M-40 300 Q-60 60 -30 -80", stroke: "#fff", "stroke-width": 14, opacity: .35, fill: "none", "stroke-linecap": "round"}, inner);
    [-50, 0, 50].forEach(cx => { el("path", {d: `M${cx} -140 q${cx * .5} -80 ${cx * .8} -120`, stroke: "#4a2f17", "stroke-width": 16, fill: "none", "stroke-linecap": "round"}, inner); });
    L.inner = inner; L.s = sd; return L; });
  s.labA = pLab(s.A, 120, -150, "claws", "#7f5539", 44);
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#e9f5db"], [1, "#b5e48c"]])); el("path", xA({d: "M-600 -200 Q300 300 -600 1200 Z", fill: "#40916c", "stroke-width": 8}), s.B); el("path", xA({d: "M2300 -200 Q1400 260 2300 1200 Z", fill: "#2d6a4f", "stroke-width": 8}), s.B);
  el("path", xA({d: "M-300 760 Q810 680 1900 760 V1300 H-300 Z", fill: "#55a630", "stroke-width": 8}), s.B); s.film = el("path", {d: "M-300 700 Q810 620 1900 700 L1900 770 Q810 690 -300 770 Z", fill: "#90e0ef", opacity: .65, stroke: "#48cae4", "stroke-width": 4}, s.B);
  s.wbB = wBear(s.B, {sd: 4}); s.bfl = ["momo", "pip", "basil"].map(w => xBud(s.B, w, false)); s.labB = pLab(s.B, 0, -120, "a thin layer of water", "#118ab2", 42);
  s.run = t => { const a = (w, f) => xW("j2", w, f), t0 = SC.povWalk.t0, tTh = a("through", .6) - .1; xVis(s.A, t < tTh); xVis(s.B, t >= tTh);
    s.legs.forEach((L, i) => { const ph = t * 4 + i * Math.PI, st2 = Math.sin(ph); tf(L, `translate(${810 + L.s * 360} ${900 - 60 * Math.max(0, Math.cos(ph))}) rotate(${L.s * 14 + 8 * st2})`); });
    s.glint.forEach((e, i) => { const q = (t * .3 + i / 6) % 1; tf(e, `translate(${200 + i * 260 + 40 * Math.sin(t + i)} ${lerp(-100, 900, q)})`); op(e, Math.sin(q * Math.PI) * .6); });
    pLabRun(s.labA, 810 + 360 + 40, 900 - 520, t, a("claws", .45));
    const wx = lerp(560, 980, clamp((t - tTh) / 3)); tf(s.wbB, `translate(${wx} 760) scale(.55)`); s.wbB.walk(t * 6, 1);
    s.bfl.forEach((b, i) => xShow(b, wx - 330 - i * 120, 740, 120, "back", t, {bob: 3})); pLabRun(s.labB, 1240, 640, t, a("layer", .75)); };
  return s; })();

/* ======================================================================================================================
   4. povSun (silent): FIRST PERSON: the Sun breaks through above the moss: light shafts sweep in, shadows shorten, the drops shrink and
   faint dotted vapour trails rise; card THE SUN COMES OUT ☀️. */
S.povSun = (() => { const s = scene("povSun", "#fef9e7", "#95d5b2"), st = xWhole(s);
  s.A = el("g", {}, st); s.f = pForest(s.A, {sd: 9, sky: [[0, "#fff3b0"], [.5, "#d8f3dc"], [1, "#95d5b2"]]}); s.sun = el("g", {}, s.A); el("circle", {r: 200, fill: "#fff3b0", opacity: .5}, s.sun); el("circle", {r: 130, fill: "#ffe14d", stroke: INK, "stroke-width": 7}, s.sun);
  s.vap = pVapour(s.A, 12); s.me = pYou(s.A); s.card = povCard17(st, "THE SUN COMES OUT ☀️"); s.warm = el("rect", {x: -900, y: -1000, width: 3600, height: 3200, fill: "#ffbe0b", opacity: 0}, st);
  s.run = t => { const t0 = SC.povSun.t0, u = t - t0, k = ramp(u, .2, 2.2);
    op(s.f.light, k); tf(s.sun, `translate(${lerp(1500, 1250, k)} ${lerp(-260, 60, k)}) rotate(${t * 10})`); s.f.runDrops(t, ramp(u, 1.2, 3.8) * .6); s.f.dry(ramp(u, 1.5, 4) * .15); s.vap.run(t, ramp(u, 1, 2));
    pYouRun(s.me, t, {amp: 0, pose: ["surprised", "back", "back"]}); op(s.warm, .14 * k); pCard(s.card, t, t0 + .4, SC.povSun.t1 + .2, 150); };
  return s; })();

/* ======================================================================================================================
   5. povDry: FIRST PERSON under the hot Sun, DAY 1 / DAY 2 / DAY 3 cards flip -> on "water" close on your own front legs: the film of water
   round them thins away, dotted vapour trails rise (the key word EVAPORATION) -> on "moss" (the second time) OUTSIDE, the whole moss cushion on
   the wall under the Sun (you, tiny, in a ring): its leaves fold in and fade from green to dull olive -> Momo (cut, fanning herself). */
S.povDry = (() => { const s = scene("povDry", "#fff3b0", "#d4a373"), st = xWhole(s);
  s.A = el("g", {}, st); s.fA = pForest(s.A, {sd: 13, sky: [[0, "#fff3b0"], [.6, "#e9edc9"], [1, "#ccd5ae"]]}); op(s.fA.light, 1); s.meA = pYou(s.A);
  s.days = [0, 1, 2].map(i => wCal(s.A, "DAY", String(i + 1), 220));
  s.B = el("g", {}, st); xBg(s.B, "#55a630"); s.leafB = el("rect", {x: -900, y: -1000, width: 3600, height: 3200, fill: "#55a630"}, s.B);
  for (let i = 0; i < 12; i++) el("path", {d: `M${-300 + i * 190} 1300 Q${700 + i * 10} 400 810 -200`, stroke: "#4a9a2a", "stroke-width": 10, fill: "none", opacity: .7}, s.B);
  s.filmB = el("ellipse", {cx: 810, cy: 620, rx: 900, ry: 500, fill: "#90e0ef", opacity: .5, stroke: "#48cae4", "stroke-width": 8}, s.B); s.vapB = pVapour(s.B, 14);
  s.legsB = [-1, 1].map(sd => { const L = el("g", {transform: `translate(${810 + sd * 330} 860) rotate(${sd * 12})`}, s.B);
    el("path", xA({d: "M-110 400 Q-130 60 -80 -120 Q0 -190 80 -120 Q130 60 110 400 Z", fill: "#e2ad72", "stroke-width": 10}), L);
    [-50, 0, 50].forEach(cx => el("path", {d: `M${cx} -140 q${cx * .5} -80 ${cx * .8} -120`, stroke: "#4a2f17", "stroke-width": 16, fill: "none", "stroke-linecap": "round"}, L)); return L; });
  s.labB = pLab(s.B, 0, -110, "water vapour", "#118ab2", 40);
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#ffe8a3"], [1, "#f6bd60"]])); el("circle", {cx: 1420, cy: 120, r: 120, fill: "#ffe14d", stroke: INK, "stroke-width": 7}, s.C);
  el("rect", xA({x: -300, y: 760, width: 2200, height: 400, fill: "#adb5bd", "stroke-width": 8}), s.C); s.cushC = wCushion(s.C, 1300, 560, {sd: 21, n: 46}); tf(s.cushC, "translate(760 860)");
  s.wbC = wBear(s.C, {sd: 7}); s.ringC = el("circle", {r: 70, fill: "none", stroke: xYou, "stroke-width": 8, "stroke-dasharray": "20 12"}, s.C); s.vapC = pVapour(s.C, 10);
  s.labC = pLab(s.C, 0, -100, "moss leaves curl up", "#606c38", 40);
  s.cu = xCU(st, "momo", "#ffe8a3", "#f4a259", d => { const g = el("g", {transform: "translate(1250 420)"}, d); const c = wCushion(g, 600, 260, {sd: 8, n: 40}); tf(c, "translate(0 300)"); c.dry(.8);
    el("circle", {cx: 200, cy: -260, r: 110, fill: "#ffe14d", stroke: INK, "stroke-width": 6}, g); });
  s.run = t => { const a = (w, f) => xW("j4", w, f), t0 = SC.povDry.t0, tW = a("water", .4) - .1, tM = a("moss", .7) - .1; xVis(s.A, t < tW); xVis(s.B, xIn(t, tW, tM)); xVis(s.C, t >= tM);
    s.fA.runDrops(t, .7); s.fA.dry(.2); pYouRun(s.meA, t, {amp: 0}); const D = [a("day", .05), a("after", .12), a("day#2", .2)];
    s.days.forEach((c, i) => { const k = Math.max(0, pop(t, D[i] - .05)); tf(c, `translate(${450 + i * 360} ${260 - (i % 2) * 20}) rotate(${(i - 1) * 6}) scale(${k})`); });
    const ke = ramp(t, a("evaporates", .5) - .4, tM); set(s.filmB, "rx", lerp(900, 220, ke)); set(s.filmB, "ry", lerp(500, 90, ke)); op(s.filmB, .5 * (1 - ke * .9)); s.vapB.run(t, 1); set(s.leafB, "fill", mix("#55a630", "#8a9a40", ke));
    pLabRun(s.labB, 1180, 360, t, a("evaporates", .5) + .3);
    const kd = ramp(t, tM + .2, a("dry", .95) + .3); s.cushC.dry(.15 + .85 * kd); s.vapC.run(t, 1 - kd * .6); tf(s.wbC, "translate(820 560) scale(.1)"); s.wbC.walk(t * 4, .3); tf(s.ringC, `translate(822 548) rotate(${t * 14})`);
    tf(s.C.firstChild, `translate(0 0)`); pLabRun(s.labC, 400, 300, t, a("curl", .2));
    xCUrun(s.cu, "momo2", t, {x: 520, h: 640}); };
  return s; })();

/* ======================================================================================================================
   6. povTun: FIRST PERSON: on "pull" the legs pull in and the view curls in at the edges -> on "curl" OUTSIDE, a cut-out side view on the
   dry leaf: the water bear pulls in its legs and shrinks into a wrinkled barrel, the tun (the key word TUN) -> j6: the tun, still, with a
   dial "body activity" sinking almost to zero (no heartbeat: water bears have no heart) -> on "You" (can wait) the tun among the dry moss,
   far below the towering dry shoots, "for years" -> Pip (cut, curled up). Short 2 ("When its moss dries out ... it curls into a tun"):
   the drying forest, then the tuck on "curls". */
S.povTun = (() => { const s = scene("povTun", "#e9edc9", "#ccd5ae"), st = xWhole(s);
  s.A = el("g", {}, st); s.fA = pForest(s.A, {sd: 21, sky: [[0, "#fff3b0"], [.6, "#e9edc9"], [1, "#ccd5ae"]]}); op(s.fA.film, 0); s.fA.dry(1); s.meA = pYou(s.A); s.irA = pIris(s.A);
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#f1e3c6"], [1, "#d6c39a"]])); seed = 6; for (let i = 0; i < 5; i++) { const m = wMoss(s.B, 900 + rnd() * 300, {leaf: 160, n: 8, bend: (rnd() - .5) * .3, dry: 1}); tf(m, `translate(${-160 + i * 440} 1200)`); op(m, .55); }
  el("path", xA({d: "M-300 900 Q810 700 1900 900 V1300 H-300 Z", fill: "#9a9150", "stroke-width": 8}), s.B); s.wbB = wBear(s.B, {sd: 3, c1: "#e6c08f", c2: "#c08a52"}); s.sq = xWord(s.B, "SQUEEZE!", "#ffd60a", 96);
  s.cut = el("g", {}, s.B); el("rect", xA({x: -200, y: -60, width: 400, height: 120, rx: 30, fill: "#fff", "stroke-width": 6}), s.cut); xT(s.cut, 0, 18, "cut-out view", 44, INK, {class: ""});
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#e9edc9"], [1, "#d6c39a"]])); el("path", xA({d: "M-300 860 Q810 760 1900 860 V1300 H-300 Z", fill: "#9a9150", "stroke-width": 8}), s.C);
  s.tunC = wTun(s.C, {alone: true}); s.dial = el("g", {transform: "translate(1330 380)"}, s.C); el("rect", xA({x: -230, y: -230, width: 460, height: 400, rx: 40, fill: "#fff", "stroke-width": 8}), s.dial);
  el("path", {d: "M-150 60 A150 150 0 0 1 150 60", stroke: "#dee2e6", "stroke-width": 40, fill: "none"}, s.dial); s.arc = el("path", {d: "M-150 60 A150 150 0 0 1 150 60", stroke: "#06d6a0", "stroke-width": 40, fill: "none", "stroke-dasharray": "472"}, s.dial);
  s.ndl = el("path", {d: "M0 60 L0 -80", stroke: INK, "stroke-width": 12, "stroke-linecap": "round"}, s.dial); xT(s.dial, 0, 140, "body activity", 40, INK, {class: ""}); xT(s.dial, -150, 110, "stop", 28, "#6c757d", {class: ""});
  s.D = el("g", {}, st); s.fD = pForest(s.D, {sd: 17, sky: [[0, "#fff3b0"], [.6, "#e9edc9"], [1, "#ccd5ae"]]}); op(s.fD.film, 0); s.fD.dry(1); s.tunD = wTun(s.D, {alone: true});
  s.ringD = el("circle", {r: 120, fill: "none", stroke: xYou, "stroke-width": 10, "stroke-dasharray": "24 14"}, s.D); s.yrs = chip(s.D, "for years ⏳", "#bc6c25", {fs: 50});
  s.tag = xYouTag(st, "You: a tun");
  s.cu = xCU(st, "pip", "#e9edc9", "#ccd5ae", d => { const g = el("g", {transform: "translate(1250 430)"}, d); tf(wTun(g, {alone: true}), "scale(1.2)"); xT(g, 0, -200, "z z z", 70, "#6c757d", {class: ""}); });
  s.run = t => { const s5 = xSeg("j5"), s6 = xSeg("j6"), sc0 = xSeg("sci1"), sc = sc0 && sc0.scene === "povTun" ? sc0 : null, a = (w, f) => xW("j5", w, f), b = (w, f) => xW("j6", w, f), t0 = SC.povTun.t0;
    let tCu, tC, tD;
    if (sc) { const c = (w, f) => xW("sci1", w, f); tCu = c("responds", .55) - .1; tC = tD = 1e9; var tTk0 = c("curls", .7) - .2, tTk1 = c("tun", .95) + .2; }
    else { tCu = a("curl", .38) - .1; tC = s6 ? s6.t0 - .3 : 1e9; tD = b("can", .6) - .1; var tTk0 = a("curl", .38) + .1, tTk1 = a("out", .6) + .3; }
    xVis(s.A, t < tCu); xVis(s.B, xIn(t, tCu, Math.min(tC, tD))); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    // A: first person; the legs pull in and the view curls in at the edges
    const kp = sc ? 0 : ramp(t, a("pull", .2), a("legs", .3) + .4); s.fA.runDrops(t, 1); pYouRun(s.meA, t, {amp: 0, tuck: kp}); s.irA.k(kp * .55); if (sc) s.fA.dry(ramp(t, t0, tCu));
    // B: the tuck (cut-out side view)
    const kt = ramp(t, tTk0, tTk1); tf(s.wbB, `translate(800 ${820}) scale(.95)`); s.wbB.tuck(kt); s.wbB.walk(t * 4, (1 - kt) * .5); xWordRun(s.sq, SHORT ? 1080 : 1340, SHORT ? 420 : 300, t, tTk0 + .3, 1.2, 6); popAt(s.cut, 400, 140, t, tCu + .2);
    // C: the tun, still: body activity sinks almost to a stop
    tf(s.tunC, `translate(600 ${720}) scale(1.3)`); const ks = ramp(t, b("slows", .2), b("stop", .45) + .4); set(s.arc, "stroke-dashoffset", 472 * lerp(.25, .96, ks)); tf(s.ndl, `rotate(${lerp(-30, -84, ks)} 0 60)`);
    // D: the tun far below the dry shoots, waiting
    tf(s.fD, "translate(0 -150)"); tf(s.tunD, "translate(810 720) scale(.6)"); tf(s.ringD, `translate(820 712) rotate(${t * 14})`); popAt(s.yrs, 810, 250, t, b("years", .9) - .2);
    popAt(s.tag, 810, 70, t, a("tun", .97) + .1); op(s.tag, (t > a("tun", .97) ? 1 : 0) * (1 - ramp(t, SC.povTun.t1 - .2, SC.povTun.t1)) * (s.cu.getAttribute("opacity") === "1" ? 0 : 1));
    xCUrun(s.cu, "pip3", t, {x: 520, h: 640}); };
  return s; })();

/* ======================================================================================================================
   7. povWait (silent): time-lapse through the dry moss: the Sun and the Moon cross the sky again and again, the sky goes day-night-day,
   calendar pages flip; card DAYS… WEEKS…. */
S.povWait = (() => { const s = scene("povWait", "#e9edc9", "#ccd5ae"), st = xWhole(s);
  s.A = el("g", {}, st); s.sky = el("rect", {x: -900, y: -1000, width: 3600, height: 3200, fill: "#fff3b0"}, s.A); s.sun = el("circle", {r: 90, fill: "#ffe14d", stroke: INK, "stroke-width": 6}, s.A);
  s.moon = el("g", {}, s.A); el("circle", {r: 70, fill: "#fff3c4", stroke: INK, "stroke-width": 5}, s.moon); s.f = pForest(s.A, {sd: 25}); s.f.dry(1); op(s.f.film, 0); s.f.drops.forEach(d => op(d, 0));
  s.f.firstChild.setAttribute("opacity", 0); s.tun = wTun(s.A, {alone: true}); s.pages = [0, 1, 2, 3, 4, 5].map(i => wCal(s.A, ["MON", "TUE", "WED", "THU", "FRI", "SAT"][i], String(3 + i * 4), 230));
  s.card = povCard17(st, "DAYS… WEEKS…");
  s.run = t => { const t0 = SC.povWait.t0, u = t - t0, ph = (u * 1.3) % 1, day = ph < .5;
    set(s.sky, "fill", day ? mix("#9ad1ff", "#fff3b0", Math.sin(ph * 2 * Math.PI)) : mix("#14213d", "#3a0ca3", .3)); s.f.runDrops(t, 1);
    tf(s.sun, `translate(${lerp(-100, 1700, ph * 2)} ${300 - 260 * Math.sin(ph * 2 * Math.PI)})`); op(s.sun, day ? 1 : 0);
    tf(s.moon, `translate(${lerp(-100, 1700, ph * 2 - 1)} ${300 - 260 * Math.sin((ph * 2 - 1) * Math.PI)})`); op(s.moon, day ? 0 : 1);
    tf(s.tun, "translate(810 900) scale(.5)"); const pi = Math.min(5, Math.floor(u / .45)); s.pages.forEach((c, i) => { tf(c, `translate(1360 220) rotate(${(i % 2) * 4 - 2})`); op(c, i === pi ? 1 : 0); });
    pCard(s.card, t, t0 + .2, SC.povWait.t1 + .1, 640); };
  return s; })();

/* ======================================================================================================================
   8. povRain (silent): FIRST PERSON: soft thunder, a giant raindrop falls straight at us, SPLASH! (a flash of white and a ring of drops),
   then water rushes in between the leaves, shimmering (gentle, not scary). */
S.povRain = (() => { const s = scene("povRain", "#adb5bd", "#6c757d"), st = xWhole(s);
  s.A = el("g", {}, st); s.f = pForest(s.A, {sd: 25, sky: [[0, "#8d99ae"], [.6, "#adb5bd"], [1, "#ccd5ae"]]}); s.f.dry(1); op(s.f.film, 0); s.f.drops.forEach(d => op(d, 0)); s.me = pYou(s.A);
  s.rains = []; seed = 91; for (let i = 0; i < 20; i++) s.rains.push({e: wRain(s.A, 10 + rnd() * 10), x: -100 + rnd() * 1800, p: rnd()});
  s.big = wRain(st, 120); s.flash = el("rect", {x: -900, y: -1000, width: 3600, height: 3200, fill: "#fff", opacity: 0}, st);
  s.B = el("g", {}, st); s.fB = pForest(s.B, {sd: 25, sky: [[0, "#caf0f8"], [.6, "#90e0ef"], [1, "#b7e4c7"]]}); s.water = el("g", {}, s.B);
  el("rect", {x: -900, y: 0, width: 3600, height: 2000, fill: "#48cae4", opacity: .45}, s.water); s.waves = [0, 1, 2].map(i => el("path", {d: "", stroke: "#fff", "stroke-width": 10, fill: "none", opacity: .7, "stroke-linecap": "round"}, s.water));
  s.ring = [0, 1, 2, 3, 4, 5, 6, 7].map(() => wRain(s.B, 26)); s.meB = pYou(s.B); s.spl = xWord(st, "SPLASH!", "#ffd60a", 140);
  s.run = t => { const t0 = SC.povRain.t0, u = t - t0, tS = SHORT ? 1.55 : 1.95; xVis(s.A, u < tS); xVis(s.B, u >= tS);
    s.rains.forEach((o, i) => { const q = (u * 1.4 + o.p) % 1; tf(o.e, `translate(${o.x} ${-200 + q * 1300})`); op(o.e, ramp(u, .3, .8)); }); pYouRun(s.me, t, {amp: 0, tuck: 1, pose: ["surprised", "surprised", "surprised"]});
    const q = clamp((u - .5) / (tS - .5)); tf(s.big, `translate(${810 + 40 * (1 - q)} ${lerp(-120, 520, q)}) scale(${lerp(.3, 6.5, q * q)})`); op(s.big, u > .5 && u < tS ? 1 : 0);
    op(s.flash, ramp(u, tS - .12, tS) * (1 - ramp(u, tS, tS + .45)) * .85);
    const w = ramp(u, tS, tS + 1.6), y0 = lerp(1100, 560, w); tf(s.water, `translate(0 ${y0})`); s.fB.dry(1 - .6 * w); s.fB.runDrops(t, 1 - w);
    s.waves.forEach((e, i) => set(e, "d", `M-300 ${20 + i * 70} ` + Array.from({length: 14}, (_, k) => `Q${-300 + k * 160 + 80} ${20 + i * 70 + 24 * Math.sin(t * 4 + k + i)} ${-300 + (k + 1) * 160} ${20 + i * 70}`).join(" ")));
    s.ring.forEach((d, i) => { const r = clamp((u - tS) / .8), an = -Math.PI + i / 7 * Math.PI; tf(d, `translate(${810 + Math.cos(an) * 700 * r} ${560 + Math.sin(an) * 420 * r + 500 * r * r})`); op(d, r > 0 && r < 1 ? 1 : 0); });
    pYouRun(s.meB, t, {amp: 0, tuck: 1, y: 1040 + 380 * .45 + 20 * Math.sin(t * 3), pose: ["surprised", "cheer", "surprised"]}); xWordRun(s.spl, 1250, 260, t, t0 + tS + .05, 1.4, -8); };
  return s; })();

/* ======================================================================================================================
   9. povWake: rain on the moss: the drops soak in and the leaves turn green again ("into you": a glow round the dome) -> on "In" (a few
   hours) OUTSIDE, side view beside a giant raindrop: the tun swells and uncurls, the four pairs of legs unfold pair by pair; the clock runs
   "a few hours" -> on "walk" FIRST PERSON again, striding through the green moss; card AWAKE! 💧 -> Basil (cut, stretching). */
S.povWake = (() => { const s = scene("povWake", "#caf0f8", "#b7e4c7"), st = xWhole(s);
  s.A = el("g", {}, st); s.fA = pForest(s.A, {sd: 25, sky: [[0, "#caf0f8"], [.6, "#90e0ef"], [1, "#b7e4c7"]]}); s.meA = pYou(s.A); s.glow = el("ellipse", {cx: 810, cy: 1100, rx: 760, ry: 420, fill: "#90e0ef", opacity: 0}, s.A);
  s.rains = []; seed = 19; for (let i = 0; i < 16; i++) s.rains.push({e: wRain(s.A, 12 + rnd() * 8), x: -100 + rnd() * 1800, p: rnd()});
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#e0fbfc"], [1, "#b7e4c7"]])); seed = 8; for (let i = 0; i < 5; i++) { const m = wMoss(s.B, 900 + rnd() * 300, {leaf: 160, n: 8, bend: (rnd() - .5) * .3}); tf(m, `translate(${-160 + i * 440} 1200)`); op(m, .5); }
  el("path", xA({d: "M-300 880 Q810 720 1900 880 V1300 H-300 Z", fill: "#55a630", "stroke-width": 8}), s.B); el("path", {d: "M-300 860 Q810 700 1900 860", stroke: "#90e0ef", "stroke-width": 26, fill: "none", opacity: .7}, s.B);
  s.dropB = wDrop(s.B, 230); s.wbB = wBear(s.B, {sd: 3}); s.clk = wClock(s.B, 90); s.hrs = chip(s.B, "a few hours", "#3a0ca3", {fs: 40});
  s.C = el("g", {}, st); s.fC = pForest(s.C, {sd: 9}); s.meC = pYou(s.C); s.aw = povCard17(st, "AWAKE! 💧");
  s.cu = xCU(st, "basil", "#caf0f8", "#b7e4c7", d => { const g = el("g", {transform: "translate(1250 430)"}, d); tf(wBear(g, {sd: 5}), "translate(0 120) scale(.6)"); tf(wDrop(g, 110), "translate(160 -200)"); });
  s.run = t => { const a = (w, f) => xW("j9", w, f), t0 = SC.povWake.t0, tIn = a("in#2", .4) - .1, tWk = a("walk", .92) - .1; xVis(s.A, t < tIn); xVis(s.B, xIn(t, tIn, tWk)); xVis(s.C, t >= tWk);
    const ks = ramp(t, a("soaks", .15), a("you", .3) + .5); s.fA.dry(1 - ks); s.fA.runDrops(t, 1 - ks); s.rains.forEach((o, i) => { const q = (t * 1.2 + o.p) % 1; tf(o.e, `translate(${o.x} ${-200 + q * 1300})`); });
    op(s.glow, .35 * ramp(t, a("you", .3) - .2, a("you", .3) + .4) * (.7 + .3 * Math.sin(t * 5))); pYouRun(s.meA, t, {amp: 0, tuck: 1 - ramp(t, a("you", .3), tIn), pose: ["surprised", "cheer", "back"]});
    const ku = ramp(t, a("swell", .55) - .3, a("legs", .85) + .2); tf(s.wbB, `translate(${720 + 40 * clamp((t - a("legs", .85)) / 1.5)} 830) scale(${.95 * (1 + .06 * Math.sin(Math.PI * ramp(t, a("swell", .55) - .3, a("swell", .55) + .5)))})`); s.wbB.tuck(1 - ku); s.wbB.walk(t * 5, ramp(t, a("stretch", .78), a("legs", .85) + .3));
    tf(s.dropB, `translate(1360 ${520 + 6 * Math.sin(t * 1.4)})`); tf(s.clk, "translate(300 200)"); s.clk.at(ramp(t, tIn + .1, tIn + 2.2)); popAt(s.hrs, 300, 340, t, a("hours", .45));
    s.fC.runDrops(t); s.fC.dry(0); pYouRun(s.meC, t, {ph: t * 5, amp: 1, pose: ["cheer", "back", "waving"]}); pCard(s.aw, t, tWk + .2, SC.povWake.t1 + .5, 140);
    xCUrun(s.cu, "basil2", t, {x: 520, h: 640}); };
  return s; })();

/* ======================================================================================================================
   10. povGrow (silent): POP! a rainbow shockwave opens back on the void deck (an iris, not a camera move): the buddies burst out of the moss
   at full size, confetti stars; the pupil lowers the hand lens and looks at the moss, then up. */
S.povGrow = (() => { const s = scene("povGrow", "#9fb4c7", "#eef3f5"), st = xWhole(s);
  s.N = el("g", {}, st); pForest(s.N, {sd: 9});
  s.A = el("g", {}, st); s.vd = wVoidDeck(s.A, {mx: 1395}); s.kidG = el("g", {transform: "translate(1120 980) scale(.78)"}, s.A); s.kid = xKidN(s.kidG); s.lensK = wLens(s.kid.armN, 30); tf(s.lensK, "translate(0 178) rotate(-90)");
  s.irisC = el("circle", {cx: 1395, cy: 800, r: 0}, el("clipPath", {id: "pIrisOut"}, xDefs())); set(s.A, "clip-path", "url(#pIrisOut)");
  s.shk = pShock(st); s.conf = []; seed = 55; for (let i = 0; i < 30; i++) { const e = el("g", {}, st); pStar(e, 12 + rnd() * 12, RAIN[i % 7]); s.conf.push({e, a: -Math.PI / 2 + (rnd() - .5) * 2.8, v: 600 + rnd() * 700, r: rnd() * 360}); }
  s.bud = el("g", {}, st); s.bb = ["basil", "pip", "momo"].map(w => xBud(s.bud, w)); s.pw = xWord(st, "POP!", "#ffd60a", 150);
  s.run = t => { const t0 = SC.povGrow.t0, u = t - t0, fx = 1395, fy = 800;
    const ir = ease(clamp(u / .45)); set(s.irisC, "r", ir * 2400); s.shk.at(fx, fy, ir * 1600, u < 0 ? 0 : 1 - ir, 46); s.vd.runDrips(t);
    s.conf.forEach((c, i) => { const d = u - .1; tf(c.e, `translate(${fx + Math.cos(c.a) * c.v * d} ${fy + Math.sin(c.a) * c.v * d + 700 * d * d}) rotate(${c.r + d * 300})`); op(c.e, d > 0 ? 1 - ramp(d, .9, 1.4) : 0); });
    xWordRun(s.pw, 900, 260, t, t0 + .08, 1.3, -8);
    xBodyLife(s.kid, t); const lw = ease(ramp(u, .9, 1.6)); tf(s.kid.body, `translate(0 ${60 * (1 - lw)}) rotate(${14 * (1 - lw)} 0 -120)`); tf(s.kid.armN, `translate(10 -300) rotate(${lerp(-58, -8, lw)})`); tf(s.kid.head, `rotate(${lerp(10, -18, lw)} 0 -330)`);
    const X = [250, 470, 690]; s.bb.forEach((b, i) => { const k = clamp(pop(t, t0 + .05 + i * .08, .5)), fly = ease(clamp((u - .05 - i * .08) / .5));
      xShow(b, lerp(fx, X[i], fly), lerp(fy, 1000, fly) - 160 * Math.sin(fly * Math.PI), 280 * Math.max(.02, k), u < 1.4 ? ["cheer", "waving", "cheer"][i] : ["waving", "cheer", "pointing"][i], t, {rot: (1 - fly) * 30 * (i - 1), flip: true}); }); };
  return s; })();
