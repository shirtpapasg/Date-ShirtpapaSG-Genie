/* ep21m/pov.js: TheOneApp, Explored EP21, the BE THE THING journey. You are ONE DROP OF WATER in the South China Sea. A strong monsoon-surge
   wind helps you evaporate (P5: "When there is wind, the rate of evaporation is higher"); you are water vapour, a gas nobody can see (a dotted
   outline, never a white puff); the surge's north-easterly winds push you to Singapore; where winds meet over Singapore the air is pushed up;
   you lose heat and condense into a tiny droplet in a cloud; droplets join, grow heavy and fall as rain on a rooftop in Bidadari; a drain carries
   you to Pelton Canal, the Kallang River and Marina Reservoir (PUB's Alkaff Lake factsheet; the line on a real map); Marina Barrage lets extra
   water out to sea, through its crest gates at low tide or with giant pumps at high tide (PUB); you stay in the reservoir. POP: back at the void deck.
   Natural sound only, no music. Rule 3: the rain is cosy; no one is near the drain or the canal (we are the drop, inside the water). Every frame
   depends only on t. Load after ep21m/lib21m.js, ep21m/kit21m.js, ep21m/scenes.js (eCam is in scenes.js). */

const pTag = p => xYouTag(p, "You: a drop of water 💧");
const pTagRun = (g, t, a, b) => { popAt(g, 810, 70, t, a); op(g, on(t, a, b, .3)); };
const pId = (a, b) => xSeg(a) ? a : b;                      // a Short can use a cut line with its own id (j1 -> j1s)
// rising dotted vapour trails (never white puffs) (EP19)
function pVap(p, n = 12, sd = 61, col = "#ffffff") { const g = el("g", {}, p); seed = sd; g.v = [];
  for (let i = 0; i < n; i++) g.v.push({e: el("path", {d: "M0 0 q22 -60 0 -120 q-22 -60 0 -120", fill: "none", stroke: col, "stroke-width": 9, "stroke-dasharray": "3 22", "stroke-linecap": "round"}, g), x: -100 + rnd() * 1800, y: 300 + rnd() * 600, p: rnd()});
  g.run = (t, k = 1, sp = .45, dx = 0) => g.v.forEach(o => { const q = (t * sp + o.p) % 1; tf(o.e, `translate(${o.x + dx * q} ${o.y - q * 320})`); op(o.e, k * Math.sin(q * Math.PI) * .9); }); return g; }
// a mist field inside a cloud: soft blobs that rush past (dir +1: we rise, so the mist falls past us) (EP19)
function pMist(p, n = 26, col = "#ffffff", sd = 51) { const g = el("g", {}, p); seed = sd; g.b = [];
  for (let i = 0; i < n; i++) g.b.push({e: el("ellipse", {rx: 120 + rnd() * 200, ry: 60 + rnd() * 90, fill: col, opacity: .35 + rnd() * .35}, g), x: -250 + rnd() * 2100, p: rnd(), s: .6 + rnd() * .8});
  g.run = (t, v = 1) => g.b.forEach(o => { const y = ((o.p + t * .35 * v * o.s) % 1 + 1) % 1; tf(o.e, `translate(${o.x} ${-300 + y * 1500}) scale(${o.s})`); }); return g; }
// wind streaks rushing across the frame (dx per second), thick enough to read
function pWind(p, n = 16, sd = 31, col = "#ffffff") { const g = el("g", {}, p); seed = sd; g.w = [];
  for (let i = 0; i < n; i++) g.w.push({e: el("path", {d: "M0 0 q120 -26 240 0 t240 0", fill: "none", stroke: col, "stroke-width": 8 + rnd() * 6, "stroke-linecap": "round", opacity: .8}, g), y: -40 + rnd() * 900, p: rnd(), s: .7 + rnd() * .6});
  g.run = (t, k = 1, sp = 1.2, dir = -1) => g.w.forEach(o => { const u = ((o.p + t * sp * o.s) % 1 + 1) % 1, x = dir < 0 ? 2000 - u * 2600 : -600 + u * 2600; tf(o.e, `translate(${x} ${o.y}) scale(${dir < 0 ? -1 : 1} 1)`); op(o.e, k * Math.sin(u * Math.PI) * .85); }); return g; }
// rows of waves seen from just above the water, rushing towards us (horizon at hy); g.run(t, speed)
function pWaves(p, hy = 380, n = 12, c1 = "#1d6fa3", c2 = "#0b4f8a") { const g = nG(p); el("rect", {x: -700, y: hy, width: 3300, height: 1600, fill: xGrad([[0, c1], [1, c2]])}, g); g.w = [];
  for (let i = 0; i < n; i++) g.w.push({e: el("path", {fill: "none", stroke: "#e0fbfc", "stroke-linecap": "round"}, g), z0: i / n, ph: i * 1.7});
  g.run = (t, sp = .35, amp = 1) => g.w.forEach(o => { const z = ((o.z0 + t * sp) % 1), y = hy + 8 + Math.pow(z, 2.2) * 900, s = .2 + z * 2.2, w = 4 + 12 * z;
    let d = ""; for (let x = -800; x < 2700; x += 260 * s) { const yy = y + 14 * s * amp * Math.sin(x * .004 / s + o.ph + t * 2); d += `M${x.toFixed(0)} ${yy.toFixed(0)} q${(60 * s).toFixed(0)} ${(-22 * s * amp).toFixed(0)} ${(130 * s).toFixed(0)} 0 `; }
    set(o.e, "d", d); set(o.e, "stroke-width", w); op(o.e, clamp(z * 3) * .9); }); return g; }
// sea spray: small white drops thrown past us
function pSpray(p, n = 30, sd = 7) { const g = nG(p); seed = sd; g.d = []; for (let i = 0; i < n; i++) g.d.push({e: el("circle", {r: 5 + rnd() * 9, fill: "#fff", stroke: "#90e0ef", "stroke-width": 2}, g), x: rnd() * 1800 - 100, y: 500 + rnd() * 500, p: rnd(), s: .6 + rnd()});
  g.run = (t, k = 1) => g.d.forEach(o => { const u = ((o.p + t * 1.1 * o.s) % 1); tf(o.e, `translate(${o.x - u * 900} ${o.y - Math.sin(u * Math.PI) * 300}) scale(${.6 + u})`); op(o.e, k * Math.sin(u * Math.PI)); }); return g; }

/* ======================================================================================================================
   1. povDive (j0, silent): OUTSIDE: the real map (Natural Earth): the South China Sea with Singapore at its southern end, big wind arrows
   from the northeast; the camera dives at the sea, the buddies shrink with us (back view) -> the Sparkle Warp -> SPLASH into the waves. */
/* 12 Dec: the buddies' reactions on the ride (lib21m.js g19YouRun): [segment, word (or seconds after its start), seconds, pose] */
window.YOU_REACT = [["j1", "wind", 1.3, "surprised"], ["j1", "gas", 1.3, "cheer"], ["j2", 0.4, 1.3, "surprised"], ["j3", "push", 1.4, "cheer"], ["j5", "cloud", 1.4, "cheer"],
  ["j7", "fall", 1.5, "surprised"], ["j9", "drain", 1.3, "surprised"], ["j11", "stay", 1.8, "cheer"]];
S.povDive = (() => { const s = scene("povDive", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO21.EA;
  s.A = nG(st); s.cam = nG(s.A); g19Map(s.cam, M, {main: "china", mainCol: "#c7f9cc", land: "#d8f3dc", sea: "#4ea8de"});
  s.sg = g19Pin(s.cam, "#e63946", .8); tf(s.sg, `translate(${M.sg[0]} ${M.sg[1]})`); s.lsg = g19Label(s.cam, "Singapore", INK, 34); tf(s.lsg, `translate(${M.sg[0] - 30} ${M.sg[1] + 60})`);
  s.lscs = xT(s.cam, M.scs[0], M.scs[1], "South China Sea", SHORT ? 52 : 40, "#fff");
  s.arr = [[1100, 170], [1230, 330], [1290, 500]].map(([x, y]) => { const a = vFat(s.cam, [[x, y], [x - 90, y + 80], [x - 190, y + 150]], 30, "#e0fbfc"); return a; });
  s.bud = nG(s.A); s.bb = ["basil", "pip", "momo"].map(w => xBud(s.bud, w, false));
  s.B = nG(st); xBg(s.B, xGrad([[0, "#ffffff"], [.3, "#90e0ef"], [1, "#023e8a"]], "radialGradient", {cx: .5, cy: .5, r: .7}));
  s.sh = [0, 1, 2].map(() => pShock(s.B)); seed = 33; s.stars = []; for (let i = 0; i < 46; i++) { const e = el("g", {}, s.B); pStar(e, 10 + rnd() * 16, RAIN[i % 7]); s.stars.push({e, a: rnd() * Math.PI * 2, p: rnd()}); }
  s.bw = nG(s.B); s.bw.b = ["basil", "pip", "momo"].map(w => xBud(s.bw, w, false));
  s.C = nG(st); xBg(s.C, xGrad([[0, "#a9bcd0"], [.35, "#2a9dc4"], [1, "#0b4f8a"]])); s.wavC = pWaves(s.C, 300); s.splash = xWord(s.C, "SPLASH!", "#90e0ef", 120); s.shC = pShock(st);
  s.tag = pTag(st);
  s.run = t => { const t0 = SC.povDive.t0, D = SC.povDive.t1 - t0, u = (t - t0) / D;
    xVis(s.A, u < .45); xVis(s.B, xIn(u, .45, .78)); xVis(s.C, u >= .78);
    const e = ease(clamp((u - .02) / .43)), z = Math.exp(2.4 * e); tf(s.cam, `translate(810 480) scale(${z}) translate(${-lerp(810, 900, e)} ${-lerp(480, 560, e)})`);
    s.arr.forEach((a, i) => { a.grow(ramp(u, -.2 + i * .05, .12 + i * .05), t); op(a, ramp(u, -.2 + i * .05, -.18 + i * .05) * (1 - ramp(e, .12, .3))); }); op(s.lscs, 1 - ramp(e, .15, .3)); op(s.lsg, 1 - ramp(e, .15, .3)); op(s.sg, 1 - ramp(e, .2, .35));
    const kb = 1 - e; s.bb.forEach((b, i) => xShow(b, lerp(430 + i * 170, 900, e), lerp(1010, 640, e), 280 * kb + 4, "back", t, {op: kb > .05 ? 1 : 0}));
    const w = (u - .45) / .33; s.sh.forEach((g, i) => { const q = (w * 1.6 + i / 3) % 1; g.at(810, 480, q * 1300, (1 - q) * .9); });
    s.stars.forEach(o => { const q = (w * 1.4 + o.p) % 1, r = 60 + q * q * 1300; tf(o.e, `translate(${810 + Math.cos(o.a + w) * r} ${480 + Math.sin(o.a + w) * r}) rotate(${q * 360}) scale(${.4 + q * 1.8})`); op(o.e, Math.sin(q * Math.PI)); });
    s.bw.b.forEach((b, i) => { const an = i / 3 * Math.PI * 2 + w * 5, rr = 150 * (1 - w * .6); xShow(b, 810 + Math.cos(an) * rr, 480 + Math.sin(an) * rr + 60, lerp(150, 60, w), "back", t, {rot: Math.sin(w * 9 + i) * 20}); });
    s.wavC.run(t, .4, 1.3); xWordRun(s.splash, 810, 420, t, t0 + D * .79, 1.0, -6); s.shC.at(810, 480, ramp(u, .78, 1) * 1400, u >= .78 ? 1 - ramp(u, .78, 1) : 0, 40);
    pTagRun(s.tag, t, t0 + .2, SC.povDive.t1 + .4); };
  return s; })();

/* ======================================================================================================================
   2. povSea (j1): FIRST PERSON at the wavy surface of the South China Sea under a grey sky; you are a clear water dome -> on "wind" wind
   streaks rush across, the waves get choppy, spray flies -> on "evaporate" OUTSIDE, a cut-away of the sea's surface: two panels, (thing)
   "still air" / "wind" and (how fast water evaporates) "slower" / "faster" (rule 10) -> on "Now" FIRST PERSON again: you lift off as water vapour,
   a dotted outline nobody can see; label "water vapour (a gas, can't be seen)". */
S.povSea = (() => { const s = scene("povSea", "#8d99ae", "#cbd5e1"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); xBg(s.camA, xGrad([[0, "#7d8da1"], [.35, "#b8c4d2"], [1, "#dfe6ee"]]));
  [[200, 120, 700], [1100, 60, 900], [1600, 170, 600]].forEach(([x, y, w], i) => tf(g19Base(s.camA, w, "#a3b1c2", 4 + i), `translate(${x} ${y})`));
  s.wav = pWaves(s.camA, 380); s.windA = pWind(s.A, 14, 31); s.spray = pSpray(s.A, 26); s.meA = g19You(s.A); s.cardA = povCard17(st, "📍 THE SOUTH CHINA SEA");
  s.B = nG(st); xBg(s.B, xGrad([[0, "#e0e7ef"], [1, "#f8f9fa"]]));
  s.pan = [0, 1].map(i => { const g = nG(s.B); el("rect", xA({x: -380, y: -300, width: 760, height: 600, rx: 30, fill: "#fff", "stroke-width": 7}), g);
    const c = xClip(g, ["rect", {x: -376, y: -296, width: 752, height: 592, rx: 28}]); xBg(c, xGrad([[0, "#cfe2f3"], [1, "#eef5fb"]]));
    el("rect", {x: -400, y: 60, width: 800, height: 300, fill: xGrad([[0, "#48cae4"], [1, "#0077b6"]])}, c); el("path", {d: "M-400 60 Q-200 48 0 60 T400 60", fill: "none", stroke: "#fff", "stroke-width": 6}, c);
    g.dots = []; seed = 40 + i; for (let j = 0; j < 14; j++) g.dots.push({e: el("circle", {r: 9, fill: "#90e0ef", stroke: "#023e8a", "stroke-width": 3}, c), x: -340 + rnd() * 680, p: rnd()});
    g.wind = i ? pWind(c, 6, 55 + i, "#4361ee") : null; g.row1 = xT(g, 0, SHORT ? 380 : -210, i ? "wind" : "still air", SHORT ? 84 : 54, INK, {class: ""}); g.row2 = xT(g, 0, SHORT ? 470 : -145, i ? "faster" : "slower", SHORT ? 78 : 50, i ? "#e85d04" : "#6c757d", {class: ""}); return g; });
  s.hdr = chip(s.B, "WIND: WATER EVAPORATES FASTER", "#e85d04", {fs: 46});
  s.C = nG(st); s.camC = nG(s.C); xBg(s.camC, xGrad([[0, "#8d9db4"], [.6, "#c3cedb"], [1, "#e3e9f0"]])); s.seaC = nG(s.camC); s.wavC = pWaves(s.seaC, 640);
  s.vapC = pVap(s.C, 14, 61, "#ffffff"); s.windC = pWind(s.C, 10, 37); s.meC = g19You(s.C); s.labC = g19Label(s.C, "water vapour (a gas, can't be seen)", "#118ab2", 44);
  s.tag = pTag(st);
  s.run = t => { const id = pId("j1", "j1s"), a = (w, f) => xW(id, w, f), t0 = SC.povSea.t0, tW = a("wind", .3), tE = a("makes", .5) - .1, tN = a("now", .8) - .1;
    xVis(s.A, t < tE); xVis(s.B, xIn(t, tE, tN)); xVis(s.C, t >= tN);
    const kw = ramp(t, tW - .2, tW + .6); s.wav.run(t, .25 + .25 * kw, 1 + .8 * kw); s.windA.run(t, kw, 1.4); s.spray.run(t, kw);
    eCam(s.camA, t, [[t0, 810, 480, 1], [tW, 810, 480, 1], [tW + .8, 790, 520, 1.12]]); g19YouRun(s.meA, t, "drop", {rot: 3 * kw * Math.sin(t * 3)}); pCard(s.cardA, t, t0 + .2, tW + .5, 190);
    s.pan.forEach((g, i) => { popAt(g, SHORT ? 480 + i * 660 : 400 + i * 820, 470, t, tE + .1 + i * .35, SHORT ? .78 : .9);
      g.dots.forEach(d => { const sp = i ? 1.1 : .35, u = ((d.p + t * sp) % 1); tf(d.e, `translate(${d.x + (i ? u * 260 : 0)} ${80 - u * (i ? 330 : 160)})`); op(d.e, Math.sin(u * Math.PI)); }); if (g.wind) g.wind.run(t, 1, 1.6, 1); });
    popAt(s.hdr, 810, 70, t, a("faster", .6));
    const kc = ease(ramp(t, tN, tN + 2.2)); tf(s.seaC, `translate(0 ${lerp(-300, 420, kc)})`); s.wavC.run(t, .3, 1.4); s.vapC.run(t, ramp(t, tN + .3, tN + 1), .45, 160); s.windC.run(t, .8, 1.3);
    g19YouRun(s.meC, t, ["drop", "vapour", ramp(t, tN + .1, tN + 1.3)]); popAt(s.labC, 810, 300, t, a("vapour", .9) + .1);
    pTagRun(s.tag, t, t0 - .1, tW); };
  return s; })();

/* ======================================================================================================================
   3. povSurge (j2 silent, j3): FIRST PERSON, swept up and along low over the waves at speed: crests rush under us, spray and wind streaks fly
   past -> on Heart's first word OUTSIDE: the real map: one fat arrow from "cold air from central China" across "South China Sea" to "Singapore";
   the card "MONSOON SURGE · 2-3 DAYS · STRONG NORTHEAST WINDS (MSS)"; on "push" you (a small yellow ring) ride the arrow to Singapore. */
S.povSurge = (() => { const s = scene("povSurge", "#8d99ae", "#cbd5e1"), st = xWhole(s), M = GEO21.EA;
  s.A = nG(st); xBg(s.A, xGrad([[0, "#6c7a8d"], [.4, "#a9b6c5"], [1, "#cfd8e2"]])); s.cl = nG(s.A); [[0, 150, 900], [900, 90, 1100], [1700, 160, 800]].forEach(([x, y, w], i) => tf(g19Base(s.cl, w, "#94a3b5", 8 + i), `translate(${x} ${y})`));
  s.wav = pWaves(s.A, 420, 14); s.spr = pSpray(s.A, 40, 9); s.wnd = pWind(s.A, 22, 33); s.me = g19You(s.A);
  s.B = nG(st); s.cam = nG(s.B); g19Map(s.cam, M, {main: "china", mainCol: "#c7f9cc", land: "#d8f3dc", sea: "#4ea8de"}); el("path", {d: `M-700 ${M.eqY} H2600`, stroke: "#fff", "stroke-width": 4, "stroke-dasharray": "16 14", opacity: .8}, s.cam);
  xT(s.cam, SHORT ? 1230 : 1500, M.eqY - 14, "Equator", SHORT ? 50 : 30, "#fff");
  s.cold = nG(s.cam); el("ellipse", {cx: M.china_c[0], cy: M.china_c[1], rx: 230, ry: 120, fill: "#4361ee", opacity: .28, filter: "url(#blur)"}, s.cold); emo(s.cold, M.china_c[0] - 60, M.china_c[1], 70, "❄️");
  s.fat = vFat(s.cam, M.surge, 52, "#90e0ef"); s.you = nG(s.cam); el("circle", {r: 24, fill: "none", stroke: xYou, "stroke-width": 9}, s.you); el("circle", {r: 10, fill: "#fff", "fill-opacity": .2, stroke: "#fff", "stroke-width": 3, "stroke-dasharray": "3 6"}, s.you);
  s.pin = g19Pin(s.cam, "#e63946", .8); s.lC = SHORT ? (() => { const g = el("g", {}, s.cam), fs = 54, w = 14 * fs * .56 + 40;   /* 17 Dec: two lines in a Short, so it fits beside the arrow */
    el("rect", {x: -w / 2, y: -fs * 1.5, width: w, height: fs * 2.45, rx: fs * .4, fill: "#fff", stroke: INK, "stroke-width": 4, filter: "url(#sh)"}, g);
    ["cold air from", "central China"].forEach((q, i) => tx(g, {x: 0, y: -fs * .45 + i * fs * 1.1, "text-anchor": "middle", "font-size": fs, "font-weight": 700, fill: "#3a0ca3"}, q)); return g; })() : g19Label(s.cam, "cold air from central China", "#3a0ca3", 36); s.lS = xT(s.cam, M.scs[0] + 150, M.scs[1] + 20, "South China Sea", SHORT ? 54 : 42, "#fff"); s.lSG = g19Label(s.cam, "Singapore", INK, 36);
  s.card = povCard17(s.B, "MONSOON SURGE · 2-3 DAYS (MSS)"); s.days = [1, 2, 3].map(i => { const g = nG(s.cam); el("rect", xA(SHORT ? {x: -80, y: -46, width: 160, height: 92, rx: 16, fill: "#fff", "stroke-width": 6} : {x: -46, y: -46, width: 92, height: 92, rx: 16, fill: "#fff", "stroke-width": 6}), g); xT(g, 0, SHORT ? 18 : 22, "DAY " + i, SHORT ? 50 : 26, INK, {class: ""}); return g; });
  s.tag = pTag(st);
  s.run = t => { const t0 = SC.povSurge.t0, j3 = xSeg("j3"), tB = j3 ? j3.t0 - .1 : t0 - 1, a = (w, f) => xW("j3", w, f);
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    s.wav.run(t, .9, 1.6); s.spr.run(t, 1); s.wnd.run(t, 1, 1.8); tf(s.cl, `translate(${-((t * 80) % 900)} 0)`); g19YouRun(s.me, t, "vapour", {rot: 4 * Math.sin(t * 2.6), y: 1080 + 20 * Math.sin(t * 5), lean: -10});
    const tp = a("push", .7); eCam(s.cam, t, [[tB, M.china_c[0] + 60, M.china_c[1] + 160, 1.15], [a("northeast", .3), M.china_c[0] + 60, M.china_c[1] + 200, 1.15], [tp + .2, 780, 560, 1.05]]);
    s.fat.grow(ramp(t, tB + .1, a("northeast", .3) + .6), t); op(s.cold, ramp(t, tB, tB + .4));
    const ku = ease(ramp(t, tp - .2, tp + 2.4)), n = M.surge.length - 1, f = ku * n, i = Math.min(n - 1, Math.floor(f)), r = f - i, P = M.surge[i], Q = M.surge[i + 1];
    tf(s.you, `translate(${lerp(P[0], Q[0], r)} ${lerp(P[1], Q[1], r)}) scale(${Math.max(0, pop(t, tp - .2))})`);
    tf(s.pin, `translate(${M.sg[0]} ${M.sg[1]}) scale(.8)`); popAt(s.lC, SHORT ? M.china_c[0] - 250 : M.china_c[0] - 420, M.china_c[1] + (SHORT ? 40 : 10), t, tB + .2)   /* 17 Dec: left of the cold land, clear of the MONSOON SURGE card (re-applied) */; popAt(s.lSG, M.sg[0] - 40, M.sg[1] + 70, t, a("singapore", .9));
    pCard(s.card, t, a("surge", .35), SC.povSurge.t1 + .5, 820); tf(s.card, s.card.getAttribute("transform").replace("translate(810 820)", SHORT ? "translate(810 -190) scale(1.35)" : "translate(940 4)"));
    /* the DAY chips sit along the surge arrow (left of it, over the land), not over India */
    s.days.forEach((g, k) => { const P = M.surge[Math.round((k + 1) * (M.surge.length - 1) / 4)]; popAt(g, P[0] - 120, P[1], t, a(["two", "or", "three"][k], .5 + k * .05)); });
    pTagRun(s.tag, t, t0 - .1, tB); };
  return s; })();

/* ======================================================================================================================
   4. povRise (j4 silent, j5): FIRST PERSON: Singapore's coast and HDB blocks loom ahead under piling grey clouds -> on Heart's first word
   OUTSIDE, side view: two wind streams meet over Singapore and turn upward (MSS: "a confluence of winds"); "you" rise with the air -> on "rise"
   FIRST PERSON climbing through grey air, a thermometer drops ("you lose heat") -> on "condense" your dotted outline becomes a clear droplet,
   droplets pop round you -> on "cloud" a zoom circle: a cloud is made of tiny droplets. */
S.povRise = (() => { const s = scene("povRise", "#8d99ae", "#cbd5e1"), st = xWhole(s);
  s.A = nG(st); xBg(s.A, xGrad([[0, "#6b7a8f"], [.5, "#a6b3c3"], [1, "#d3dbe4"]])); s.clA = nG(s.A); [[300, 170, 900], [1300, 110, 1100], [800, 60, 1300]].forEach(([x, y, w], i) => tf(g19Base(s.clA, w, "#8593a6", 12 + i), `translate(${x} ${y})`));
  s.coast = nG(s.A); el("path", {d: "M-700 470 Q300 455 900 466 T2600 468 V520 H-700 Z", fill: "#74c69d", stroke: INK, "stroke-width": 4}, s.coast);
  [[-80, 120, 230], [90, 90, 300], [250, 120, 260], [460, 100, 330], [640, 130, 280], [840, 110, 350], [1040, 120, 290], [1230, 100, 320], [1420, 120, 260], [1600, 110, 300]].forEach(([x, w, h], i) => { const b = vBlock(s.coast, w, h * .5, i % 2 ? "#f1e3c8" : "#e9edc9", i % 3 ? "#e07a5f" : "#3d5a80", {void: false, sw: 3}); tf(b, `translate(${x} 470)`); });
  s.wavA = pWaves(s.A, 520, 10); s.meA = g19You(s.A); s.cardA = povCard17(st, "📍 SINGAPORE AHEAD");
  s.B = nG(st); xBg(s.B, xGrad([[0, "#b8c4d2"], [1, "#e9eef3"]])); el("rect", {x: -700, y: 760, width: 3300, height: 900, fill: xGrad([[0, "#2a9dc4"], [1, "#0b4f8a"]])}, s.B);
  el("path", xA({d: "M380 762 Q600 720 810 716 Q1020 720 1240 762 Z", fill: "#74c69d", "stroke-width": 5}), s.B); [[560, 70, 150], [680, 80, 190], [810, 70, 170], [930, 80, 200], [1060, 70, 150]].forEach(([x, w, h]) => tf(vBlock(s.B, w, h, "#f1e3c8", "#e07a5f", {void: false, sw: 3}), `translate(${x} ${745})`));
  xT(s.B, 810, 840, "Singapore", 46, "#fff"); s.clB = g19Base(s.B, 900, "#8d99ae", 21); s.wL = vFat(s.B, [[-120, 620], [300, 620], [640, 600], [780, 420], [790, 230]], 46, "#90e0ef"); s.wR = vFat(s.B, [[1740, 620], [1320, 620], [980, 600], [840, 420], [830, 230]], 46, "#90e0ef");
  s.lL = g19Label(s.B, "wind", INK, 40); s.lR = g19Label(s.B, "wind", INK, 40); s.meet = g19Label(s.B, "the winds meet: the air is pushed up", "#3a0ca3", 42); s.vapB = pVap(s.B, 8, 71, "#ffffff");
  s.C = nG(st); xBg(s.C, xGrad([[0, "#7f8ea3"], [1, "#c9d3de"]])); s.mist = pMist(s.C, 26, "#e9eef3"); s.vapC = pVap(s.C, 14, 67, "#ffffff");
  seed = 3; s.drops = []; for (let i = 0; i < 40; i++) { const d = wDrop(s.C, 12 + rnd() * 20); s.drops.push({e: d, x: -120 + rnd() * 1860, y: 20 + rnd() * 700, p: rnd()}); }
  s.th = g19Thermo(s.C, 320, SHORT ? {fs: 54} : {}); s.thL = g19Label(s.C, "you lose heat", "#4361ee", 42); s.meC = g19You(s.C); s.labC = g19Label(s.C, "condensation: vapour → water droplet", "#0077b6", 42);
  s.zoom = nG(s.C); el("circle", {r: 250, fill: "#fff", stroke: INK, "stroke-width": 10}, s.zoom); const zc = xClip(s.zoom, ["circle", {r: 242}]); xBg(zc, "#eef5fb");
  seed = 20; for (let i = 0; i < 46; i++) tf(wDrop(zc, 10 + rnd() * 9), `translate(${(rnd() - .5) * 460} ${(rnd() - .5) * 460})`); s.zlab = g19Label(s.C, "a cloud: tiny water droplets (a liquid)", "#118ab2", 40);
  s.tag = pTag(st);
  s.run = t => { const t0 = SC.povRise.t0, id = pId("j5", "j5s"), j5 = xSeg(id), full = id === "j5", tB = full && j5 ? j5.t0 - .1 : -1, a = (w, f) => xW(id, w, f), tC = full ? a("as", .35) - .1 : -1, tK = a("condense", .55), tZ = a("cloud", .9) - .3;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    const ka = ease(ramp(t, t0 - .2, tB > 0 ? tB : t0 + 2)); tf(s.coast, `translate(810 470) scale(${lerp(.75, 1.6, ka)}) translate(-810 -470) translate(0 ${lerp(0, 120, ka)})`); tf(s.clA, `translate(${-60 * ka} ${-40 * ka})`);
    s.wavA.run(t, .8, 1.2); g19YouRun(s.meA, t, "vapour", {rot: 3 * Math.sin(t * 2.2)}); pCard(s.cardA, t, t0 + .2, tB + .3, 190);
    const kb = ramp(t, tB, tB + 1.6); s.wL.grow(kb, t); s.wR.grow(kb, t); popAt(s.lL, 120, 560, t, tB + .2); popAt(s.lR, 1500, 560, t, tB + .3); popAt(s.meet, 810, 110, t, a("pushed", .5)); tf(s.clB, "translate(810 200)"); s.vapB.run(t, ramp(t, tB + 1, tB + 1.6), .6);
    s.mist.run(t, 1.2); const kd = ramp(t, tK - .1, tK + 1); s.vapC.run(t, 1 - kd);
    s.drops.forEach(d => { const k = ramp(t, tK + d.p * .9, tK + .3 + d.p * .9); tf(d.e, `translate(${d.x + 8 * Math.sin(t + d.p * 9)} ${d.y + 10 * Math.sin(t * .8 + d.p * 5)}) scale(${Math.max(0, pop(t, tK + d.p * .9, .3))})`); op(d.e, k); });
    tf(s.th, SHORT ? "translate(1180 480)" : "translate(1350 480)"); s.th.at(lerp(30, 12, ramp(t, a("lose", .4), a("lose", .4) + 2))); popAt(s.thL, SHORT ? 1180 : 1350, 620, t, a("heat", .45)); op(s.th, 1 - ramp(t, tZ, tZ + .3)); op(s.thL, ramp(t, a("heat", .45), a("heat", .45) + .2) * (1 - ramp(t, tZ, tZ + .3)));
    g19YouRun(s.meC, t, ["vapour", "drop", kd]); popAt(s.labC, 810, 120, t, tK + .2); op(s.labC, ramp(t, tK + .15, tK + .3) * (1 - ramp(t, tZ, tZ + .3)));
    const zk = Math.max(0, pop(t, tZ)); tf(s.zoom, `translate(560 400) scale(${zk})`); popAt(s.zlab, SHORT ? 810 : 560, 720, t, tZ + .3);
    pTagRun(s.tag, t, t0 - .1, tB > 0 ? tB : t0 + 2); };
  return s; })();

/* ======================================================================================================================
   5. povFall (j6 silent, j7): FIRST PERSON in the cloud: droplets drift in, bump and join you; you grow heavier -> the cloud floor drops away:
   we look down at the city through the rain -> on "Down" falling with the rain towards an HDB roof (top-down) -> on "Bidadari" a real map of
   Singapore with Bidadari pinned; the card "BIDADARI". (Short 1 stays here for its "watch" line: the rain keeps falling on the roofs.) */
S.povFall = (() => { const s = scene("povFall", "#8d99ae", "#cbd5e1"), st = xWhole(s), M = GEO21.SG;
  s.A = nG(st); xBg(s.A, xGrad([[0, "#8593a6"], [1, "#c9d3de"]])); s.mistA = pMist(s.A, 22, "#eef2f6", 57);
  seed = 13; s.jd = []; for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; s.jd.push({e: wDrop(s.A, 40 + rnd() * 20), a, r: 700 + rnd() * 300, p: rnd() * .3}); } s.meA = g19You(s.A);
  s.B = nG(st); s.camB = nG(s.B); xBg(s.camB, xGrad([[0, "#9aa8b8"], [1, "#c3ccd6"]])); s.roofs = nG(s.camB);
  seed = 77; for (let i = 0; i < 26; i++) { const g = nG(s.roofs), x = -400 + (i % 7) * 380 + rnd() * 60, y = -300 + Math.floor(i / 7) * 420 + rnd() * 60, w = 220 + rnd() * 80, h = 110 + rnd() * 40;
    el("rect", xA({x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 6, fill: ["#e9edc9", "#f1e3c8", "#dde5b6"][i % 3], "stroke-width": 4}), g); el("rect", {x: x - w / 2 + 12, y: y - h / 2 + 12, width: w - 24, height: h - 24, fill: "#adb5bd", opacity: .5}, g);
    el("rect", xA({x: x - 30, y: y - 25, width: 60, height: 50, rx: 4, fill: "#ced4da", "stroke-width": 3}), g); }
  for (let i = 0; i < 8; i++) el("rect", {x: -600, y: -90 + i * 420, width: 3000, height: 46, fill: "#6c757d", opacity: .5}, s.roofs);
  s.rainB = vRain(s.B, 120, 15, "#e0fbfc", 6); s.meB = g19You(s.B);
  s.map = nG(s.B); el("rect", xA({x: -360, y: -230, width: 720, height: 460, rx: 30, fill: "#4ea8de", "stroke-width": 7}), s.map); const mc = xClip(s.map, ["rect", {x: -356, y: -226, width: 712, height: 452, rx: 26}]);
  const mg = nG(mc, {transform: `scale(.42) translate(${-810} ${-480})`}); el("path", {d: M.land, fill: "#b7e4c7", stroke: INK, "stroke-width": 5}, mg); el("path", {d: M.tekong, fill: "#b7e4c7", stroke: INK, "stroke-width": 5}, mg);
  s.mpin = g19Pin(mg, "#e63946", 2.2); tf(s.mpin, `translate(${M.bidadari[0]} ${M.bidadari[1]})`); s.mlab = g19Label(s.map, "Bidadari", INK, 40);
  s.card = povCard17(st, "📍 BIDADARI, SINGAPORE"); s.watch = chip(st, "▶ TheOneApp, Explored · EP 21", "#f72585", {fs: 56});
  s.tag = pTag(st);
  s.run = t => { const t0 = SC.povFall.t0, id = pId("j7", "j7s"), a = (w, f) => xW(id, w, f), j6 = xSeg("j6"), tB = j6 ? j6.t1 - .2 : t0 - 1, tD = a("down", .5) - .1, tBi = xHas(id, "bidadari") ? a("bidadari", .9) : 1e9;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    s.mistA.run(t, .6); s.jd.forEach((d, i) => { const k = ease(ramp(t, t0 + d.p + i * .1, t0 + d.p + i * .1 + 1.1)); tf(d.e, `translate(${810 + Math.cos(d.a) * d.r * (1 - k)} ${900 + Math.sin(d.a) * d.r * .6 * (1 - k)}) scale(${1 - .6 * k})`); op(d.e, 1 - ramp(k, .85, 1)); });
    g19YouRun(s.meA, t, "drop", {k: lerp(1, 1.18, ramp(t, t0 + .4, tB))});
    const kf = ease(ramp(t, tD - .3, tD + 3.2)); eCam(s.camB, t, [[tB, 810, 480, .55], [tD - .3, 810, 480, .6], [tD + 3.2, 820, 460, 1.9]]); s.rainB.run(t, 0, 2.4);
    g19YouRun(s.meB, t, "rain", {k: 1.1}); popAt(s.map, 1320, 300, t, tBi - .1, .9); popAt(s.mlab, 1320, 520, t, tBi + .1); pCard(s.card, t, tBi, SC.povFall.t1 + .5, 190);
    const w1 = xSeg("watch1"); popAt(s.watch, 810, 860, t, w1 ? w1.t0 : 1e9); pTagRun(s.tag, t, t0 - .1, tB + .5); };
  return s; })();

/* ======================================================================================================================
   6. povDrain (j8 silent, j9): SPLAT on the roof (top-down, a splash ring), down a rainwater pipe (rings rush past), SPLOOSH into a roadside
   drain -> j9: FIRST PERSON racing along a concrete U-drain -> on "Pelton" out into a wide canal with sloping concrete banks, HDB blocks
   beyond -> the inset: a real map of central Singapore, the line Bidadari -> Pelton Canal -> Kallang River -> Marina Reservoir, each named on
   Heart's words (rule 10: the line starts and ends somewhere named). */
S.povDrain = (() => { const s = scene("povDrain", "#6c757d", "#adb5bd"), st = xWhole(s), Z = GEO21.SGZ;
  s.A = nG(st); xBg(s.A, "#c9c2b3"); for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) el("rect", {x: -200 + i * 170, y: -80 + j * 150, width: 160, height: 140, rx: 6, fill: (i + j) % 2 ? "#bfb7a6" : "#d3ccbd"}, s.A);
  s.ringA = pShock(s.A); s.splat = xWord(s.A, "SPLAT!", "#90e0ef", 110);
  s.P = nG(st); xBg(s.P, "#343a40"); s.pipe = tunnelG(s.P, 10, (e, i) => { el("circle", {r: 300, fill: "none", stroke: i % 2 ? "#6c757d" : "#868e96", "stroke-width": 70}, e); el("circle", {r: 335, fill: "none", stroke: INK, "stroke-width": 6}, e); });
  s.pw = el("circle", {cx: 810, cy: 480, r: 60, fill: "#90e0ef", opacity: .9}, s.P);
  s.C = nG(st); xBg(s.C, xGrad([[0, "#caf0f8"], [1, "#48cae4"]])); s.sploosh = xWord(s.C, "SPLOOSH!", "#fff", 120); s.shC = pShock(s.C);
  // the U-drain in perspective: vanishing point (810, 300); walls, floor water, seams rushing past
  s.D = nG(st); xBg(s.D, xGrad([[0, "#9aa8b8"], [1, "#c3ccd6"]])); s.dr = nG(s.D);
  el("path", {d: "M810 300 L-500 -200 L-500 1300 Z", fill: CONC}, s.dr); el("path", {d: "M810 300 L2100 -200 L2100 1300 Z", fill: CONC2}, s.dr); el("path", {d: "M810 300 L-500 1300 H2100 Z", fill: xGrad([[0, "#48cae4"], [1, "#0077b6"]])}, s.dr);
  s.seam = []; for (let i = 0; i < 9; i++) s.seam.push(el("path", {fill: "none", stroke: "#6c757d", "stroke-width": 6}, s.dr)); s.flow = []; for (let i = 0; i < 18; i++) s.flow.push(el("path", {stroke: "#e0fbfc", "stroke-width": 6, "stroke-linecap": "round", opacity: .8}, s.dr));
  el("path", {d: "M-500 -200 L810 300 L2100 -200", fill: "none", stroke: INK, "stroke-width": 6}, s.dr);
  // the canal: wider, sloping banks, grass on top, HDB blocks beyond, the sky
  s.E = nG(st); xBg(s.E, xGrad([[0, "#a9b6c5"], [1, "#dfe6ee"]])); s.cn = nG(s.E); [[-60, 260, 380], [300, 220, 320], [1320, 260, 360], [1640, 220, 300]].forEach(([x, w, h]) => tf(vBlock(s.cn, w, h, "#f1e3c8", "#e07a5f", {void: false, sw: 3}), `translate(${x} 330)`));
  el("path", {d: "M-700 320 H2600 V360 H-700 Z", fill: GRASS}, s.cn); el("path", {d: "M810 340 L-700 560 V1300 H-700 Z M810 340 L2600 560 V1300 Z", fill: CONC}, s.cn);
  el("path", {d: "M810 340 L-300 1300 H1920 Z", fill: xGrad([[0, "#48cae4"], [1, "#0077b6"]])}, s.cn); s.cflow = []; for (let i = 0; i < 16; i++) s.cflow.push(el("path", {stroke: "#e0fbfc", "stroke-width": 7, "stroke-linecap": "round", opacity: .8}, s.cn));
  s.meD = g19You(s.D); s.meE = g19You(s.E, {}); s.cardE = povCard17(st, "📍 PELTON CANAL");
  // the inset map (real positions, SGZ)
  s.map = nG(st); el("rect", xA({x: -300, y: -440, width: 600, height: 880, rx: 30, fill: "#4ea8de", "stroke-width": 7, filter: "url(#sh)"}), s.map); const mc = xClip(s.map, ["rect", {x: -296, y: -436, width: 592, height: 872, rx: 26}]);
  s.mg = nG(mc); el("path", {d: Z.land, fill: "#d8f3dc", stroke: INK, "stroke-width": 4}, s.mg); el("path", {d: Z.lakes, fill: "#4ea8de", stroke: INK, "stroke-width": 4}, s.mg);
  const line = (P, w, c) => el("path", {d: "M" + P.map(q => q.join(" ")).join(" L"), fill: "none", stroke: c, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round"}, s.mg);
  s.lp = [line(Z.pelton, 22, INK), line(Z.pelton, 14, "#48cae4")]; s.lk = [line(Z.kallang.slice(2), 28, INK), line(Z.kallang.slice(2), 20, "#48cae4")];
  el("circle", xA({cx: Z.lake[0], cy: Z.lake[1], r: 18, fill: "#48cae4", "stroke-width": 4}), s.mg);
  s.mYou = nG(s.mg); el("circle", {r: 22, fill: "none", stroke: xYou, "stroke-width": 9}, s.mYou); el("circle", {r: 9, fill: "#90e0ef", stroke: "#023e8a", "stroke-width": 3}, s.mYou);
  s.ml = [["Bidadari", Z.lake, 0, -50], ["Pelton Canal", Z.pelton[3], 150, 0], ["Kallang River", Z.kallang[5], 150, 40], ["Marina Reservoir", Z.marina, 10, 60]].map(([n, q, dx, dy]) => { const g = g19Label(s.mg, n, INK, 46); g.q = [q[0] + dx, q[1] + dy]; return g; });
  s.mhd = chip(s.map, "A REAL MAP", "#3a86ff", {fs: 30});
  s.run = t => { const t0 = SC.povDrain.t0, j8 = xSeg("j8"), a = (w, f) => xW("j9", w, f), u = j8 ? (t - j8.t0) / (j8.t1 - j8.t0) : 2, tP = a("pelton", .3) - .15;
    xVis(s.A, u < .32); xVis(s.P, xIn(u, .32, .74)); xVis(s.C, xIn(u, .74, 1.12)); xVis(s.D, u >= 1.12 && t < tP); xVis(s.E, t >= tP);
    s.ringA.at(810, 480, ramp(u, .03, .3) * 900, 1 - ramp(u, .03, .3), 36); xWordRun(s.splat, 810, 420, t, j8 ? j8.t0 + .05 : -9, .55, -6);
    runTunnel(s.pipe, (u - .32) * 2.4, 420); s.pipe.forEach(o => tf(o.e, o.e.getAttribute("transform").replace(/translate\([^)]*\)/, "translate(810 480)")));
    xWordRun(s.sploosh, 810, 440, t, j8 ? j8.t0 + (j8.t1 - j8.t0) * .76 : -9, .8, -6); s.shC.at(810, 480, ramp(u, .74, 1.1) * 1200, u >= .74 ? 1 - ramp(u, .74, 1.1) : 0, 40);
    g19YouRun(s.meD, t, "drop", {rot: 3 * Math.sin(t * 4)}); const sp = 1.6; s.seam.forEach((e, i) => { const z = ((i / 9 + t * sp * .5) % 1), k = Math.pow(z, 2.4) * 2.2; set(e, "d", `M${810 - 1310 * k} ${300 - 500 * k} L${810 - 1310 * k} ${300 + 1000 * k} M${810 + 1290 * k} ${300 - 500 * k} L${810 + 1290 * k} ${300 + 1000 * k}`); op(e, clamp(z * 4)); });
    s.flow.forEach((e, i) => { const z = ((i / 18 + t * sp * .6) % 1), k = Math.pow(z, 2), x = 810 + ((i * 97) % 600 - 300) * k * 2.6, y = 300 + 1000 * k; set(e, "d", `M${x} ${y} L${x + (x - 810) * .08} ${y + 60 * k + 8}`); op(e, clamp(z * 3) * .8); });
    s.cflow.forEach((e, i) => { const z = ((i / 16 + t * .8) % 1), k = Math.pow(z, 2), x = 810 + ((i * 131) % 1600 - 800) * k * 1.4, y = 340 + 960 * k; set(e, "d", `M${x} ${y} L${x + (x - 810) * .06} ${y + 50 * k + 6}`); op(e, clamp(z * 3) * .8); });
    tf(s.cn, `translate(810 340) scale(${lerp(1.25, 1, ease(ramp(t, tP, tP + 1.5)))}) translate(-810 -340)`); g19YouRun(s.meE, t, "drop", {rot: 2 * Math.sin(t * 3)}); pCard(s.cardE, t, tP + .3, a("kallang", .5), 190);
    // the inset: Bidadari at once, the line grows Pelton Canal -> Kallang River -> Marina Reservoir on her words
    const tm = tP + .1, kp = ramp(t, tm + .2, a("kallang", .5)), kk = ramp(t, a("kallang", .5), a("marina", .75) + .3);
    tf(s.map, `translate(${SHORT ? 810 : 1370} ${SHORT ? 520 : 545}) scale(${Math.max(0, pop(t, tm)) * (SHORT ? .8 : .9)})`); op(s.map, t > tm - .05 ? 1 : 0);
    const cz = Z.lake, cw = [lerp(cz[0], 820, ease(kk)), lerp(cz[1] + 260, 520, ease(kk))]; tf(s.mg, `translate(0 0) scale(.62) translate(${-cw[0]} ${-cw[1]})`);
    [s.lp, s.lk].forEach((L, i) => L.forEach(e => { let len = 1500; try { len = e.getTotalLength(); } catch (x) {} set(e, "stroke-dasharray", `${len * (i ? kk : kp)} ${len + 9}`); }));
    const route = Z.pelton.concat(Z.kallang.slice(3)), kr = (kp + kk) / 2, f = kr * (route.length - 1), ii = Math.min(route.length - 2, Math.floor(f)), r = f - ii;
    tf(s.mYou, `translate(${lerp(route[ii][0], route[ii + 1][0], r)} ${lerp(route[ii][1], route[ii + 1][1], r)})`);
    s.ml.forEach((g, i) => { const at = [tm + .2, a("pelton", .35), a("kallang", .55), a("marina", .75)][i]; tf(g, `translate(${g.q[0]} ${g.q[1]}) scale(${1.4 * Math.max(0, pop(t, at))})`); op(g, ramp(t, at - .05, at + .1)); });
    popAt(s.mhd, 0, 395, t, tm + .3); };
  return s; })();

/* ======================================================================================================================
   7. povBarrage (j10 silent, j11): OUTSIDE: Marina Barrage across the mouth of Marina Channel, the city behind, the sea in front, the tide
   high against the dam -> on Heart's first word the card "MARINA BARRAGE · 9 CREST GATES (PUB)", extra rain raises the reservoir -> on "gates"
   the split: LOW TIDE (the crest gate tilts down, water spills to the sea) | HIGH TIDE (the gate stays up, the pumps push water out); two rows,
   one kind of label each (rule 10): (thing) "crest gates" · "giant pumps" / (when) "low tide" · "high tide" -> on "But" FIRST PERSON: you rest
   in the calm reservoir, the city skyline across the water. */
S.povBarrage = (() => { const s = scene("povBarrage", "#a9bcd0", "#e0e7ef"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); s.bA = vBarrage(s.camA); s.rainA = vRain(s.A, 60, 21, "#e0fbfc", 4); s.cardA = povCard17(st, "MARINA BARRAGE · 9 CREST GATES (PUB)");
  s.lRes = g19Label(s.camA, "Marina Reservoir", "#0077b6", 40); s.lSea = g19Label(s.camA, "the sea", "#023e8a", 40);
  s.B = nG(st); xBg(s.B, xGrad([[0, "#e0e7ef"], [1, "#f8f9fa"]]));
  s.half = [0, 1].map(i => { const g = nG(s.B); el("rect", xA({x: -420, y: -300, width: 840, height: 520, rx: 30, fill: "#fff", "stroke-width": 7}), g); const c = xClip(g, ["rect", {x: -416, y: -296, width: 832, height: 512, rx: 28}]);
    g.b = vBarrage(nG(c, {transform: "scale(.62) translate(-960 -520)"})); g.hd = chip(g, i ? "HIGH TIDE" : "LOW TIDE", i ? "#3a0ca3" : "#0077b6", {fs: 40}); tf(g.hd, "translate(0 -250)"); return g; });
  s.rows = [["crest gates", "giant pumps", INK], ["low tide", "high tide", "#6d597a"]].map(([x, y, c], r) => [x, y].map((n, i) => { const g = xT(s.B, 0, 0, n, r ? 46 : 54, c, {class: ""}); return g; }));
  s.rowL = [xT(s.B, 0, 0, "", 34, "#adb5bd", {class: ""}), xT(s.B, 0, 0, "", 34, "#adb5bd", {class: ""})];   /* 12 Dec: the stray "thing:" / "when:" headers removed */
  s.C = nG(st); s.camC = nG(s.C); xBg(s.camC, xGrad([[0, "#b0c4d8"], [1, "#e3eaf1"]])); s.skyC = nG(s.camC); skyline(s.skyC, 100, 520, "#7d8fa3"); skyline(s.skyC, 700, 530, "#95a7bb");
  el("rect", {x: -700, y: 520, width: 3300, height: 1200, fill: xGrad([[0, "#48cae4"], [1, "#0077b6"]])}, s.camC); s.ripC = pWaves(s.camC, 520, 8, "#48cae4", "#0077b6"); s.meC = g19You(s.C); s.labC = g19Label(s.C, "you: safe in Marina Reservoir", "#0077b6", 44);
  s.tag = pTag(st);
  s.run = t => { const t0 = SC.povBarrage.t0, j11 = xSeg("j11"), a = (w, f) => xW("j11", w, f), tB = a("gates", .35) - .3, tC = a("but", .8) - .15;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    const r1 = j11 ? j11.t0 : t0 + 2; s.bA.set(t, {res: 520 - 40 * ramp(t, r1 + .5, tB), sea: 470}); s.rainA.run(t, .15, 1.5, ramp(t, r1, r1 + .6) * .9);
    eCam(s.camA, t, [[t0, 810, 480, 1], [r1, 860, 500, 1.12], [tB, 860, 500, 1.12]]); popAt(s.lRes, 200, 700, t, t0 + .3); popAt(s.lSea, 1450, 760, t, t0 + .5); pCard(s.cardA, t, r1 + .1, tB, 820);
    s.half.forEach((g, i) => { popAt(g, i ? 1250 : 370, 380, t, tB + .1 + i * .35, .95);
      if (i === 0) { const k = ramp(t, tB + .4, tB + 1.4); g.b.set(t, {res: 500, sea: 680, gate: k, spill: ramp(t, tB + 1.1, tB + 1.6)}); }
      else { const k = ramp(t, a("pumps", .6), a("pumps", .6) + 1); g.b.set(t, {res: 500, sea: 470, gate: 0, pump: k}); } });
    const X = [370, 1250], at = [[a("gates", .35), a("pumps", .6)], [a("low", .45), a("high", .75)]];
    s.rows.forEach((R, r) => R.forEach((e, i) => { tf(e, `translate(${X[i]} ${r ? 800 : 720}) scale(${Math.max(0, pop(t, at[r][i]))})`); op(e, ramp(t, at[r][i] - .05, at[r][i] + .1)); }));
    s.rowL.forEach((e, r) => { tf(e, `translate(${810} ${r ? 800 : 720})`); op(e, ramp(t, at[r][0], at[r][0] + .3)); });
    eCam(s.camC, t, [[tC, 810, 480, 1], [tC + 4, 790, 470, 1.1]]); s.ripC.run(t, .06, .4); g19YouRun(s.meC, t, "drop", {rot: 2 * Math.sin(t * 1.3)}); popAt(s.labC, 810, 200, t, a("reservoir", .9));
    pTagRun(s.tag, t, t0 - .1, r1); };
  return s; })();

/* ======================================================================================================================
   8. povPop (j12, silent): POP! Rings rush out; back to normal size at the void deck: the pupil and the three buddies watching the rain. */
S.povPop = (() => { const s = scene("povPop", "#ffd60a", "#ffbe0b"), st = xWhole(s);
  s.A = nG(st); xBg(s.A, xGrad([[0, "#ffe14d"], [1, "#ff9f1c"]], "radialGradient", {cx: .5, cy: .5, r: .7})); s.rings = [0, 1, 2, 3].map(i => el("circle", {cx: 810, cy: 480, r: 10, fill: "none", stroke: ["#fff", "#ff6f61", "#3a86ff", "#06d6a0"][i], "stroke-width": 30}, s.A));
  s.B = nG(st); s.vd = vVoidDeck(s.B); s.kid = xKidN(s.vd.near); vJacket(s.kid); s.kid.jk.zip(1); s.bud = ["pip", "momo", "basil"].map(w => xBud(s.vd.near, w));
  s.card = povCard(st, "POP! Back to normal size!");
  s.run = t => { const t0 = SC.povPop.t0, tB = t0 + .6; xVis(s.A, t < tB); xVis(s.B, t >= tB); s.vd.run(t);
    s.rings.forEach((r, i) => { const u = (t - t0 + .3 - i * .1) / .7; set(r, "r", 20 + 1200 * clamp(u) ** 1.4); op(r, u > 0 && u < 1 ? 1 : 0); });
    tf(s.kid, "translate(1020 880) scale(.8)"); xBodyLife(s.kid, t);
    ["pip", "momo", "basil"].forEach((w, i) => { const k = Math.max(0, pop(t, tB + i * .12)); xShow(s.bud[i], [260, 480, 700][i], 900, 330 * k + .01, i === 1 ? "surprised" : "sit", t); });
    showCard(s.card, t, tB, SC.povPop.t1 + .5, 140); };
  return s; })();
