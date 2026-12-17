/* ep23/pov.js: TheOneApp, Explored EP23, the BE THE THING journey. You are ONE TINY BIT OF LAKE WATER at the top of Dal Lake, Srinagar,
   as winter comes: you lose heat to the cold air (heat lines with arrowheads pointing OUT, the house style), shrink a little and sink while
   warmer water rises past you; outside, the lake turns over until it is about 4 °C top to bottom; back at the top, colder than 4 °C, you
   spread out and stay on top; at 0 °C you lock into ice's honeycomb rings and take up more space; the ice floats as a lid; below it the
   water stays liquid and carp rest near the bottom; then back to normal size on the shore. Natural sound only, no music.
   Rule 9: cold water above 4 °C is denser and sinks; below 4 °C water expands, so it stays at the top and freezes there; ice is a solid
   with its particles in a regular honeycomb with gaps; the bottom water in a frozen lake is often about 4 °C (said as a rule for freezing
   lakes, never as a measured Dal Lake number, SCRIPT.md 8.5); carp rest with their eyes open. Rule 3: soft blue light under the ice, calm
   fish. Every frame depends only on t. House rules: cut on Heart's words, no picture held over 10 s.
   Load after ep23/lib23.js, ep23/kit23.js and ep23/scenes.js. */

const wTag = p => xYouTag(p, "You: a tiny bit of lake water 💧");
const wTagRun = (g, t, a, b) => { popAt(g, 810, 70, t, a); op(g, on(t, a, b, .3)); };
// the view from the surface (first person, eye at the water line y = SY): far hills and shore, the water surface running away from us,
// and the big water particles right beside us (we are one of them). o.sky, o.snow, o.dark: how wintry.
function wView(p, o = {}) { const g = el("g", {}, p), SY = o.sy || 470;
  xBg(g, xGrad([[0, o.sky1 || "#7d8fa3"], [1, o.sky2 || "#cfd8df"]]));
  const hl = el("g", {transform: `translate(0 ${SY - 520}) scale(1 .8)`}, g); kHills(hl, {snow: o.snow === undefined ? .5 : o.snow}); tf(hl, `translate(0 ${SY - 430}) scale(1 .8)`);
  el("rect", {x: -700, y: SY - 22, width: 3300, height: 24, fill: "#7a8b6f"}, g);
  for (let i = 0; i < 7; i++) { const b = kHouseboat(g, .22, "#8d5a3b"); tf(b, `translate(${-60 + i * 300} ${SY - 4})`); }
  g.water = el("rect", {x: -700, y: SY, width: 3300, height: 1200, fill: xGrad([[0, o.w1 || "#6f9fb8"], [.5, o.w2 || "#2f6c8f"], [1, o.w3 || "#12405e"]])}, g);
  g.waves = []; for (let r = 0; r < 7; r++) { const y = SY + 8 + Math.pow(r / 6, 1.8) * 520, e = el("path", {d: "", stroke: "#e0fbfc", "stroke-width": 2 + r * 1.4, fill: "none", opacity: .5}, g); e.y = y; e.r = r; g.waves.push(e); }
  g.under = el("g", {}, g); g.near = el("g", {}, g);
  g.run = t => g.waves.forEach(e => { let d = ""; const A = 3 + e.r * 3, k = .006 / (1 + e.r * .6); for (let x = -200; x <= 1800; x += 60) d += (x === -200 ? "M" : "L") + x + " " + (e.y + A * Math.sin(x * k + t * (1.2 + e.r * .2))).toFixed(1); set(e, "d", d); });
  g.SY = SY; return g; }
// our neighbours: big water particles near the camera, half under the water line; spread(k) eases them apart (below 4 °C)
function wNeighbours(p, n = 6, col = "#5ab0e0") { const g = el("g", {}, p); g.d = [];
  const P = [[-60, 620, 120], [240, 760, 100], [1400, 640, 130], [1640, 800, 110], [520, 900, 80], [1120, 920, 85], [60, 940, 95], [1300, 980, 90]].slice(0, n);   // in the water, near the camera
  P.forEach(([x, y, r], i) => { const d = kDot(g, r, col); d.x = x; d.y = y; d.ph = i * 1.7; g.d.push(d); });
  g.run = (t, spread = 0, jig = 1) => g.d.forEach(d => { const dx = (d.x - 810) * spread * .25, dy = spread * 30; tf(d, `translate(${d.x + dx + jig * 6 * Math.sin(t * 2.3 + d.ph)} ${d.y + dy + jig * 5 * Math.cos(t * 1.9 + d.ph)})`); });
  return g; }

/* ======================================================================================================================
   1. povDive (j0, silent 3 s): late autumn on Dal Lake: a shikara glides past the houseboats; the buddies (back views) at the edge of the
   water; the camera dives at the lake surface -> splash -> under the water, sparkles: we have shrunk. Tag "You: a tiny bit of lake water". */
S.povDive = (() => { const s = scene("povDive", "#9db4c0", "#e0e1dd"), st = xWhole(s);
  s.A = el("g", {}, st); s.cam = el("g", {}, s.A); s.dal = kDal(s.cam, {sky: ["#f4a261", "#fde2c3"], sun: true, snow: .2, w1: "#6fa3bf", w2: "#3d7896"});
  s.shik = kShikara(s.cam, .8); s.bud = ["pip", "momo", "basil"].map(w => xBud(s.cam, w));
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#7fc8f8"], [1, "#145a8a"]], "radialGradient", {cx: .5, cy: .4, r: .8}));
  s.fld = field(s.B, 26, 11, (e, i) => kDot(e, 60, ["#90e0ef", "#5ab0e0", "#48cae4"][i % 3]), .22); s.sp = tunnelG(s.B, 10, (e, i) => { for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2 + i; tf(pStar(el("g", {}, e), 16, RAIN[(i + k) % 7]), `translate(${300 * Math.cos(a)} ${300 * Math.sin(a)})`); } });
  s.vig = vignette(s.B, "#ffd60a", .4); if (SHORT) op(s.vig, 0); s.splash = el("g", {}, st); for (let i = 0; i < 12; i++) el("ellipse", {cx: 0, cy: 0, rx: 26, ry: 40, fill: "#e0fbfc", stroke: INK, "stroke-width": 4, transform: `rotate(${i * 30}) translate(0 -170)`}, s.splash);
  s.tag = wTag(st);
  s.run = t => { const t0 = SC.povDive.t0, D = SC.povDive.t1 - t0, u = (t - t0) / D; xVis(s.A, u < .5); xVis(s.B, u >= .5);
    tf(s.shik, `translate(${lerp(1500, 900, u)} 700) scale(.8)`); set(s.shik.oar, "transform", `rotate(${12 * Math.sin(t * 3)} 209.5 -51)`);
    s.bud.forEach((b, i) => { const sh = 1 - .85 * ramp(u, .15, .48); xShow(b, 560 + i * 170, 990 + 40 * ramp(u, .2, .48), 260 * sh, "back", t); });
    const e = ease(clamp(u / .5)), z = Math.exp(2.4 * e); tf(s.cam, `translate(810 480) scale(${z}) translate(${-810} ${-lerp(480, 800, e)})`);
    const ks = ramp(u, .42, .62); tf(s.splash, `translate(810 520) scale(${.3 + 2.4 * ks})`); op(s.splash, ks > 0 && ks < 1 ? 1 - ks : 0);
    flyField(s.fld, (t - t0) * .45, 700); op(s.sp.G, 0); wTagRun(s.tag, t, t0 + D * .55, SC.povDive.t1 + 4); };
  return s; })();

/* ======================================================================================================================
   2. povSurface (j1): FIRST PERSON at the very top of Dal Lake: the hills, the houseboats, the water line at eye level, our neighbours
   (big particles) beside us; "📍 DAL LAKE, SRINAGAR, KASHMIR" -> on "Winter" the sky greys, the first snow on the hills -> on "lose" CLOSER:
   wiggly heat lines leave the water upwards (arrowheads pointing OUT into the cold air), a thermometer card drops. */
S.povSurface = (() => { const s = scene("povSurface", "#7d8fa3", "#cfd8df"), st = xWhole(s);
  s.cam = el("g", {}, st); s.v = wView(s.cam, {snow: .3, sky1: "#9fb3c8", sky2: "#e2e8ee"}); s.gr = el("rect", {x: -700, y: -900, width: 3300, height: 1370, fill: "#6c7a89", opacity: 0}, s.cam);
  s.nb = wNeighbours(s.cam, 8); s.heat = kHeat(s.cam, 8, "#ff7b00", 170); s.air = g19Label(s.cam, "❄️ cold air", "#0077b6", 50);
  s.me = el("g", {}, s.cam); el("circle", {r: 150, fill: "#fff3b0", opacity: .35}, s.me); s.meD = kDot(s.me, 112, "#4cc9f0"); el("circle", {r: 150, fill: "none", stroke: xYou, "stroke-width": 10, "stroke-dasharray": "22 14"}, s.me);
  s.vig = vignette(st, "#ffd60a", .35); s.card = povCard17(st, "📍 DAL LAKE, SRINAGAR, KASHMIR");
  s.th = el("g", {}, st); el("rect", xA({x: -120, y: -260, width: 240, height: 520, rx: 30, fill: "#fff", "stroke-width": 7}), s.th); s.thm = g19Thermo(s.th, 330, {min: -10, max: 20, marks: [4]}); tf(s.thm, "translate(-20 160) scale(.9)");
  s.run = t => { const a = (w, f) => xW("j1", w, f), t0 = SC.povSurface.t0, tW = a("winter", .45), tL = a("lose", .75) - .15;
    s.v.run(t); s.nb.run(t, 0, 1); op(s.gr, .35 * ramp(t, tW, tW + 1.2));
    const z = t >= tL ? 1.32 : 1, fy = t >= tL ? 420 : 480; tf(s.cam, `translate(810 480) scale(${z}) translate(-810 ${-fy})`);
    tf(s.me, `translate(810 ${s.v.SY + 170})`); op(s.me, 1); tf(s.meD, `translate(${5 * Math.sin(t * 2.3)} ${4 * Math.cos(t * 1.9)})`);
    s.heat.run(t, ramp(t, tL, tL + .5), [420, 620, 810, 1000, 1200, 520, 1100, 720], s.v.SY - 20, 260);
    popAt(s.air, 810, 120, t, tL + .6); pCard(s.card, t, t0 + .1, tW - .2, 740);
    tf(s.th, `translate(1450 ${lerp(-500, 520, ease(ramp(t, tL + .3, tL + .8)))}) scale(.8)`); s.thm.at(lerp(14, 6, ramp(t, tL + .6, SC.povSurface.t1))); };
  return s; })();

/* ======================================================================================================================
   3. povSink (j2): FIRST PERSON, slowly falling: we shrink a little (the dashed "you" ring tightens, "a little smaller"); warmer bits (tinted
   orange) drift UP past us, cold blue bits sink with us; the light fades above -> on "heavier" a side-by-side: you (cold, a little smaller)
   and a bit of warmer water; "heavier for your size". */
S.povSink = (() => { const s = scene("povSink", "#2f6c8f", "#0b3d63"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#5c9ec4"], [1, "#0e3f63"]])); s.rays = el("g", {opacity: .25}, s.A); for (let i = 0; i < 7; i++) el("path", {d: `M${200 + i * 220} -100 L${120 + i * 240} 1100 L${180 + i * 240} 1100 Z`, fill: "#e0fbfc"}, s.rays);
  s.up = []; s.dn = []; seed = 41; for (let i = 0; i < 14; i++) { s.up.push({e: kDot(s.A, 34 + rnd() * 26, "#ffb35c"), x: -60 + rnd() * 1740, p: rnd()}); s.dn.push({e: kDot(s.A, 30 + rnd() * 24, "#5ab0e0"), x: -60 + rnd() * 1740, p: rnd()}); }
  // "you" is a bit of water made of many particles; as it cools they pack a little closer, and they never change size (fix 12 Dec)
  const HX = [[0, 0]].concat([0, 1, 2, 3, 4, 5].map(i => [Math.cos(i * Math.PI / 3), Math.sin(i * Math.PI / 3)]));
  const pack = (p, r, col) => { const g = el("g", {}, p); g.ring = el("circle", {r: 100, fill: "#fff", "fill-opacity": .12, stroke: xYou, "stroke-width": 9, "stroke-dasharray": "22 14"}, g);
    g.d = HX.map(() => kDot(g, r, col)); g.set = (sp, t) => { set(g.ring, "r", sp + r + 26); g.d.forEach((d, i) => tf(d, `translate(${HX[i][0] * sp + 3 * Math.sin(t * 3 + i * 1.7)} ${HX[i][1] * sp + 3 * Math.cos(t * 2.6 + i)})`)); }; return g; };
  s.me = pack(s.A, 40, "#4cc9f0");
  s.wL = g19Label(s.A, "⬆ warmer water rises", "#e85d04", 44); s.cL = g19Label(s.A, "⬇ you sink", "#0077b6", 50);
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#caf0f8"], [1, "#90e0ef"]])); s.bMe = pack(s.B, 34, "#4cc9f0"); s.bW = pack(s.B, 34, "#ffb35c"); set(s.bW.ring, "stroke", "#e85d04");
  s.rMe = xRows(s.B, "you", "cold: packed a little closer", INK, "#0077b6", 54, 42); s.rW = xRows(s.B, "warmer water", "a little more spread out", INK, "#e85d04", 54, 42);
  s.hv = chip(s.B, "⬇ heavier for your size, so you sink", "#0077b6", {fs: 46});
  s.vig = vignette(st, "#ffd60a", .35);
  s.run = t => { const a = (w, f) => xW("j2", w, f), t0 = SC.povSink.t0, t1 = SC.povSink.t1, tB = a("heavier", .4) - .2, tD = a("down", .8) - .1;
    xVis(s.A, t < tB || t >= tD); xVis(s.B, xIn(t, tB, tD));
    const sh = ramp(t, t0 + .2, a("little", .3) + .3); tf(s.me, `translate(810 ${430 + 6 * Math.sin(t * 2)})`); s.me.set(lerp(104, 86, sh), t); op(s.rays, .25 * (1 - .6 * ramp(t, t0, t1)));
    s.up.forEach(o => { const q = (t * .22 + o.p) % 1; tf(o.e, `translate(${o.x} ${1100 - q * 1300})`); op(o.e, Math.sin(q * Math.PI)); });
    s.dn.forEach(o => { const q = (t * (t >= tD ? .2 : .08) + o.p) % 1; tf(o.e, `translate(${o.x} ${-100 + q * 1200})`); op(o.e, .8 * Math.sin(q * Math.PI)); });
    tf(s.A, t >= tD ? `translate(0 ${-60 * ramp(t, tD, t1)})` : ""); popAt(s.wL, 1260, 170, t, a("warmer", .55)); popAt(s.cL, 810, 680, t, tD + .2);
    tf(s.bMe, "translate(420 450)"); s.bMe.set(72, t); tf(s.bW, "translate(1200 450)"); s.bW.set(88, t); popAt(s.rMe, 420, 700, t, tB + .2); popAt(s.rW, 1200, 700, t, tB + .4); popAt(s.hv, 810, 150, t, a("size", .6)); };
  return s; })();

/* ======================================================================================================================
   4. lakeSide (j3 silent, j4): OUTSIDE: the lake side-on (a cut through it). Blue arrows down (cold water sinks), orange arrows up (warmer
   water rises), turning over and over; card "COLD WATER SINKS ⬇ · WARMER WATER RISES ⬆" -> on "until" CLOSER, a thermometer at the top and
   one at the bottom come together -> on "four" the lake is one even colour, "4 °C (39 °F) · TOP TO BOTTOM". */
S.lakeSide = (() => { const s = scene("lakeSide", "#8fa9bf", "#d6e2ea"), st = xWhole(s);
  s.cam = el("g", {}, st); s.L = kLakeX(s.cam, {w1: "#7cc6f0", w2: "#1d4e89"});
  s.loop = []; [[480, 1], [810, -1], [1140, 1]].forEach(([x, d], i) => { const g = el("g", {}, s.L.inside); g.dn = kArrow(g, COLD, 220); g.up = kArrow(g, WARM, 220); g.x = x; g.d = d; s.loop.push(g); });
  s.heat = kHeat(s.cam, 6, "#ff7b00", 130);
  s.card = povCard17(st, "COLD WATER SINKS ⬇ · WARMER WATER RISES ⬆");
  s.thT = g19Thermo(s.cam, 220, {min: -10, max: 20, marks: [4]}); s.thB = g19Thermo(s.cam, 220, {min: -10, max: 20, marks: [4]}); s.lT = g19Label(s.cam, "top", INK, 40); s.lB = g19Label(s.cam, "bottom", INK, 40);
  s.c4 = chip(st, "4 °C (39 °F) · TOP TO BOTTOM", "#0077b6", {fs: 56});
  s.run = t => { const a = (w, f) => xW("j4", w, f), t0 = SC.lakeSide.t0, tU = a("until", .55) - .15, t4 = a("four", .75);
    const z = t >= tU ? 1.18 : 1; tf(s.cam, `translate(810 480) scale(${z}) translate(-810 ${t >= tU ? -560 : -480})`);
    const turn = 1 - ramp(t, t4 - .2, t4 + .8);
    s.loop.forEach((g, i) => { const q = (t * .35 + i * .33) % 1; tf(g.dn, `translate(${g.x - 70} ${450 + q * 330})`); tf(g.up, `translate(${g.x + 70} ${780 - q * 330}) rotate(180)`); op(g, turn * Math.sin(q * Math.PI) * 1.2); });
    op(s.L.tint, .85 * ramp(t, t4 - .2, t4 + .8)); s.heat.run(t, .8, [300, 560, 810, 1060, 1320, 680], s.L.SY - 10, 180);
    pCard(s.card, t, t0 + .2, tU, 740);
    const v = lerp(9, 4, ramp(t, tU, t4)), vb = lerp(5.5, 4, ramp(t, tU, t4)); op(s.thT, t >= tU ? 1 : 0); op(s.thB, t >= tU ? 1 : 0); op(s.lT, t >= tU ? 1 : 0); op(s.lB, t >= tU ? 1 : 0);
    tf(s.thT, "translate(560 560) scale(.75)"); tf(s.thB, "translate(1060 900) scale(.75)"); s.thT.at(v); s.thB.at(vb); tf(s.lT, "translate(450 420)"); tf(s.lB, "translate(930 800)");
    popAt(s.c4, 810, 150, t, t4 + .1); };
  return s; })();

/* ======================================================================================================================
   5. povTop (j5): FIRST PERSON back at the top: darker winter sky, snow on the hills; our neighbours ease a little APART -> on "Below"
   a diagram: water warmer than 4 °C (particles close) under us; colder than 4 °C at the top (particles spread out, the same number):
   "below 4 °C: spreads out, stays on top ⬆"; "4 °C water" at the bottom. */
S.povTop = (() => { const s = scene("povTop", "#5c677d", "#adb5bd"), st = xWhole(s);
  s.A = el("g", {}, st); s.v = wView(s.A, {snow: 1, sky1: "#5c677d", sky2: "#c9d1d9", w1: "#8fb9cf", w2: "#3a7ca5", w3: "#0b3d63"}); s.nb = wNeighbours(s.A, 8, "#7cc6f0");
  s.me = el("g", {}, s.A); el("circle", {r: 150, fill: "#fff3b0", opacity: .35}, s.me); s.meD = kDot(s.me, 112, "#7cc6f0"); el("circle", {r: 150, fill: "none", stroke: xYou, "stroke-width": 10, "stroke-dasharray": "22 14"}, s.me); s.cold = g19Label(s.A, "❄️ even colder", "#0077b6", 50);
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#e0fbfc"], [.42, "#a9def9"], [1, "#1d4e89"]])); el("path", {d: "M-700 330 H2600", stroke: "#fff", "stroke-width": 8, "stroke-dasharray": "30 18"}, s.B);
  s.topD = []; s.botD = []; for (let i = 0; i < 6; i++) { s.topD.push(kDot(s.B, 44, "#a9def9")); s.botD.push(kDot(s.B, 44, "#1d84c6")); }
  s.lTop = g19Label(s.B, "colder than 4 °C: spreads out, stays on top ⬆", "#0077b6", 44); s.lBot = g19Label(s.B, "4 °C water: the densest, stays below", "#1d3557", 44);
  s.vig = vignette(st, "#ffd60a", .3);
  s.run = t => { const a = (w, f) => xW("j5", w, f), t0 = SC.povTop.t0, tB = a("below", .55) - .15;
    xVis(s.A, t < tB); xVis(s.B, t >= tB); s.v.run(t); s.nb.run(t, ramp(t, a("don't", .4), a("don't", .4) + 1.6), .7); tf(s.me, `translate(810 ${s.v.SY + 170})`); tf(s.meD, `translate(${5 * Math.sin(t * 2.3)} ${4 * Math.cos(t * 1.9)})`);
    popAt(s.cold, 810, 130, t, a("colder", .3)); tf(s.A, `translate(810 480) scale(${1 + .1 * ramp(t, t0, tB)}) translate(-810 -480)`);
    const sp = ramp(t, tB + .3, a("spreads", .7) + .4);
    s.topD.forEach((d, i) => tf(d, `translate(${810 + (i - 2.5) * lerp(96, 150, sp) + 4 * Math.sin(t * 2 + i)} ${190 + 4 * Math.cos(t * 2.4 + i)})`));
    s.botD.forEach((d, i) => tf(d, `translate(${810 + (i - 2.5) * 94 + 3 * Math.sin(t * 2 + i)} ${700 + 3 * Math.cos(t * 2.1 + i)})`));
    popAt(s.lTop, 810, 330, t, a("spreads", .7)); popAt(s.lBot, 810, 860, t, tB + .4); };
  return s; })();

/* ======================================================================================================================
   6. povFreeze (j6 silent, j7): FIRST PERSON at the surface, 0 °C: frost needles shoot across the water; our neighbours SNAP into
   honeycomb rings around us, CRACKLE-TINK! card "0 °C (32 °F)" -> j7: side by side, one kind of label per row: name ("water" / "ice"),
   state ("liquid" / "solid"); liquid particles close and jumbled, ice in honeycomb rings with gaps -> on "honeycomb" closer on the rings
   -> on "space" the same number of particles: the ice takes up more space. */
S.povFreeze = (() => { const s = scene("povFreeze", "#5c677d", "#adb5bd"), st = xWhole(s);
  s.A = el("g", {}, st); s.v = wView(s.A, {snow: 1, sky1: "#4a5568", sky2: "#b8c4ce", w1: "#9cc6dc", w2: "#4a8ab0", w3: "#123f5e"});
  s.frost = el("g", {}, s.A); seed = 61; s.nd = []; for (let i = 0; i < 26; i++) { const x0 = -150 + rnd() * 1920, y0 = s.v.SY + rnd() * 380, an = (rnd() - .5) * .5 + (rnd() < .5 ? 0 : Math.PI), L = 160 + rnd() * 320;
    const e = el("path", {d: `M0 0 L${L} 0 M${L * .3} 0 l30 -24 M${L * .55} 0 l30 22 M${L * .75} 0 l26 -20`, stroke: "#fff", "stroke-width": 5, fill: "none", "stroke-linecap": "round"}, s.frost); e.x0 = x0; e.y0 = y0; e.an = an; e.L = L; e.d0 = rnd() * .5; s.nd.push(e); }
  s.hx = []; [[810, 640, 150], [360, 560, 120], [1260, 560, 120], [560, 900, 110], [1080, 900, 110]].forEach(([x, y, R], i) => { const h = kHex(s.A, R, R * .3); h.x = x; h.y = y; h.R = R; s.hx.push(h); });
  s.c0 = chip(s.A, "0 °C (32 °F)", "#0077b6", {fs: 64});
  /* 18 Dec (Short 1): a thermometer that drops to 0 °C while Heart asks; Pip says what happens */
  s.th = el("g", {}, s.A); el("rect", xA({x: -150, y: -250, width: 300, height: 500, rx: 34, fill: "#fff", "stroke-width": 7}), s.th); el("rect", xA({x: -96, y: -200, width: 44, height: 330, rx: 22, fill: "#f1f3f5", "stroke-width": 5}), s.th); s.thC = el("rect", {x: -84, y: 0, width: 20, height: 10, rx: 10, fill: "#e63946"}, s.th); el("circle", xA({cx: -74, cy: 160, r: 40, fill: "#e63946", "stroke-width": 5}), s.th);
  [4, 3, 2, 1, 0].forEach(v => { const y = 70 - v * 55; el("path", {d: `M-48 ${y} h${v % 2 ? 14 : 26}`, stroke: INK, "stroke-width": 4}, s.th); if (v % 2 === 0) xT(s.th, 50, y + 16, v + " °C", 46, INK); }); s.spk = xSpkS(s, {j7p: "pip"});
  s.B = el("g", {}, st); kBg(s.B, "#e0fbfc", "#a9def9"); s.dk = el("rect", {x: -4000, y: -4000, width: 9000, height: 9000, fill: "#14213d", opacity: 0}, s.B); s.bL = el("g", {}, s.B); s.bR = el("g", {}, s.B);
  el("rect", xA({x: -330, y: -300, width: 660, height: 560, rx: 40, fill: "#4ea8de", "fill-opacity": .35, "stroke-width": 7}), s.bL); el("rect", xA({x: -330, y: -300, width: 660, height: 560, rx: 40, fill: "#bde0f6", "stroke-width": 7}), s.bR);
  s.liq = []; seed = 71; for (let i = 0; i < 18; i++) { const d = kDot(s.bL, 34, "#1d84c6"); d.x = -240 + (i % 6) * 96 + (rnd() - .5) * 30; d.y = -150 + Math.floor(i / 6) * 96 + (rnd() - .5) * 30; d.p = rnd() * 6; s.liq.push(d); }
  s.ice = []; [[-150, -140], [150, -140], [0, 110]].forEach(([x, y]) => { const h = kHex(s.bR, 92, 28); tf(h, `translate(${x} ${y})`); s.ice.push(h); });
  s.gl = [[-150, -140], [150, -140], [0, 110]].map(([x, y]) => el("circle", {cx: x, cy: y, r: 50, fill: "#ffd60a", opacity: 0}, s.bR));
  s.rowsL = xRows(s.B, "water", "liquid", INK, "#0077b6", 60, 50); s.rowsR = xRows(s.B, "ice", "solid", INK, "#457b9d", 60, 50);
  s.gap = g19Label(s.B, "gaps, like a honeycomb", "#7b2cbf", 44); s.more = chip(s.B, "THE SAME WATER TAKES UP MORE SPACE", "#e85d04", {fs: 44}); s.sf = g19Label(s.B, "⬇ sink… or float ⬆ ?", "#e85d04", 46);
  s.run = t => { const J = ["j7", "j7p", "j7q"], a = (w, f) => xWa(J, w, f), xHasJ = w => J.some(id => xHas(id, w)), t0 = SC.povFreeze.t0, s7 = xSeg("j7"), sP = xSeg("j7p"), tB = sP ? sP.t0 - .15 : s7 ? s7.t0 - .3 : 1e9, NO = 1e9, tH = xHasJ("honeycomb") ? a("honeycomb", .62) - .1 : NO, tS = xHasJ("space") ? a("space", .9) - .25 : NO, tSF = xHasJ("sink") ? a("sink", .75) - .15 : NO;
    const tZ0 = sP && s7 ? a("zero", .75) - .1 : t0 + 1.2, kT = sP ? ease(ramp(t, t0 + .2, tZ0)) : 1, vT = 4 * (1 - kT), yT = 70 - vT * 55; set(s.thC, "y", f1(yT)); set(s.thC, "height", f1(150 - yT)); tf(s.th, `translate(${SHORT ? 1210 : 1380} ${SHORT ? 60 : 420}) scale(${(SHORT ? 1 : .8) * Math.max(0, pop(t, t0 + .1))})`); op(s.th, sP ? 1 : 0); s.spk.run(t);
    xVis(s.A, t < tB); xVis(s.B, t >= tB); s.v.run(t * .3);
    s.nd.forEach(e => { const fz = sP ? tZ0 - .2 : t0, k = ease(ramp(t, fz + .1 + e.d0, fz + .7 + e.d0)); tf(e, `translate(${e.x0} ${e.y0}) rotate(${e.an * 57.3}) scale(${k} 1)`); op(e, k > 0 ? .9 : 0); });
    s.hx.forEach((h, i) => { const fz = sP ? tZ0 - .2 : t0, k = ramp(t, fz + .7 + i * .12, fz + 1.0 + i * .12), j = 1 - k; tf(h, `translate(${h.x} ${h.y}) rotate(${j * 40}) scale(${lerp(1.5, 1, k)})`); op(h, .3 + .7 * k);
      h.d.forEach((d, n) => { const an = n * Math.PI / 3 + Math.PI / 6; tf(d, `translate(${h.R * Math.cos(an) * lerp(1.35, 1, k) + j * 30 * Math.sin(t * 5 + n) + 2 * Math.sin(t * 7 + n)} ${h.R * Math.sin(an) * lerp(1.35, 1, k) + j * 30 * Math.cos(t * 4 + n)})`); }); });
    popAt(s.c0, SHORT ? 745 : 810, SHORT ? -110 : 150, t, tZ0, SHORT ? 1.2 : 1);
    // B: liquid (close, jumbled, moving) beside ice (rings with gaps, held still but jiggling)
    s.gl.forEach(c => op(c, xIn(t, tH, tS + .3) ? .55 + .35 * Math.sin((t - tH) * 6) : 0));
    const tZ = xHas("j7", "lock") ? a("lock", .4) - .1 : NO, z = ease(ramp(t, tZ, tZ + .45)) * (1 - ease(ramp(t, tS - .1, tS + .4))), zs = lerp(.9, SHORT ? 1.5 : 1.1, z); op(s.dk, z); op(s.bL, 1 - z);
    const z2 = ease(ramp(t, tS - .1, tS + .4)), zk = lerp(1, .86, SHORT ? 0 : z2); tf(s.bL, `translate(420 ${lerp(480, 450, SHORT ? 0 : z2)}) scale(${.9 * zk})`); tf(s.bR, `translate(${lerp(1070, 810, z)} ${lerp(480, 540, z) - (t >= tS ? 30 : 0)}) scale(${zs * zk} ${zs * zk * (t >= tS ? lerp(1, 1.12, ramp(t, tS, tS + .5)) : 1)})`);
    s.liq.forEach(d => tf(d, `translate(${d.x + 14 * Math.sin(t * 2.6 + d.p)} ${d.y + 14 * Math.cos(t * 2.2 + d.p * 1.3)})`));
    s.ice.forEach((h, i) => h.d.forEach((d, n) => { const an = n * Math.PI / 3 + Math.PI / 6; tf(d, `translate(${92 * Math.cos(an) + 2.5 * Math.sin(t * 9 + n + i)} ${92 * Math.sin(an) + 2.5 * Math.cos(t * 8 + n)})`); }));
    popAt(s.rowsL, 450, 112, t, tB + .4); if (z > 0) op(s.rowsL, 1 - z); popAt(s.rowsR, lerp(1070, SHORT ? 1070 : 250, z), lerp(112, 540, z), t, a("solid", .3)); if (SHORT && z > 0) op(s.rowsR, 1 - z); popAt(s.gap, 810, SHORT ? -110 : 70, t, tH + .1, SHORT ? 1.6 : 1); popAt(s.more, 810, SHORT ? -110 : 750, t, tS + .3, SHORT ? 1.3 : 1); op(s.gap, t >= tH && t < tS + .2 ? 1 : 0); if (t < tS + .25) op(s.more, 0);
    popAt(s.sf, 810, (SHORT ? -110 : 760) + 5 * Math.sin(t * 2.6), t, tSF, SHORT ? 1.5 : 1); if (t < tSF - .05) op(s.sf, 0); };
  return s; })();

/* ======================================================================================================================
   7. lakeLid (j8): OUTSIDE, the lake side-on: the ice spreads across the top as a white LID (it floats); the cold air's heat lines rise
   from the lid, not from the water; below, the water stays liquid blue; "ICE LID: it floats" -> on "blanket" "water below: liquid". */
S.lakeLid = (() => { const s = scene("lakeLid", "#7d8fa3", "#cfd8df"), st = xWhole(s);
  s.cam = el("g", {}, st); s.L = kLakeX(s.cam, {sky1: "#6c7a89", sky2: "#cfd8df", w1: "#5aa9e6", w2: "#1d4e89", snow: true}); s.heat = kHeat(s.cam, 5, "#ff7b00", 120);
  s.lidL = g19Label(s.cam, "🧊 the ice lid floats ⬆", "#0077b6", 50);
  s.fishL = [[560, 800, .34, 1], [1080, 850, .3, -1], [820, 690, .24, 1]].map(([x, y, k, f]) => { const c = kCarp(s.L.inside, 1); Object.assign(c, {x, y, k, f}); return c; });
  s.shim = [0, 1, 2, 3, 4].map(i => el("path", {d: "M0 0 q40 -10 80 0 t80 0", stroke: "#e0fbfc", "stroke-width": 4, fill: "none", opacity: .5, "stroke-linecap": "round"}, s.L.inside)); s.wL = g19Label(s.cam, "💧 water below: still liquid", "#1d3557", 48); s.bl = chip(s.cam, "like a blanket", "#7b2cbf", {fs: 46});
  s.air = g19Label(s.cam, "❄️ cold air", "#0077b6", 44);
  s.spk = xSpkS(s, {j8: "basil", j8c: "pip"});
  s.run = t => { const a = (w, f) => xWa(["j8", "j8b", "j8c"], w, f), t0 = SC.lakeLid.t0, tB = a("blanket", .45) - .15; s.spk.run(t);
    s.L.lidK(ease(ramp(t, t0 - .2, a(xHas("j8", "float") ? "float" : "floats", .2) + .6))); tf(s.cam, `translate(810 480) scale(${t >= tB ? 1.22 : 1}) translate(-810 ${t >= tB ? -420 : -480})`);
    s.heat.run(t, ramp(t, t0, t0 + .5) * (1 - .6 * ramp(t, tB, tB + 1)), [420, 640, 860, 1080, 1260], s.L.SY - 26, 140);
    popAt(s.air, SHORT ? 810 : 300, SHORT ? 40 : 120, t, t0 + .3); popAt(s.lidL, SHORT ? 810 : 1150, SHORT ? 140 : 292, t, a("lid", .45));
    s.fishL.forEach((c, i) => { tf(c, `translate(${c.x + 30 * Math.sin(t * .3 + i * 2)} ${c.y + 6 * Math.sin(t * .6 + i)}) scale(${c.f * c.k} ${c.k})`); c.swim(t, .3); });
    s.shim.forEach((e, i) => { const q = (t * .12 + i * .2) % 1; tf(e, `translate(${-100 + q * 1800} ${440 + i * 70})`); op(e, .45 * Math.sin(q * Math.PI)); }); popAt(s.wL, 810, 640, t, xHas("j8c", "liquid") ? a("liquid", .9) - .2 : a("below", .8)); popAt(s.bl, SHORT ? 810 : 470, SHORT ? 240 : 250, t, tB + .2); };
  return s; })();

/* ======================================================================================================================
   8. underIce (momo2, j9, j10): Momo's close-up, "Look, fish! Are they frozen?", a round window on the water with carp below -> j9: UNDER
   the ice, soft blue light through the lid, carp resting near the lake bed -> on "bottom" OUTSIDE, the lake side-on with two thermometers:
   under the lid about 0 °C, at the bottom "about 4 °C" -> on "Many" close on the carp resting at the bottom, "carp" -> j10: one carp close
   up on bright water: slow fins, slow gills, eyes open; chips on Heart's words (slow down, move less, need less food) -> on "resting" the
   card "RESTING, NOT ASLEEP". */
S.underIce = (() => { const s = scene("underIce", "#1d4e89", "#0b3d63"), st = xWhole(s);
  const uwBg = (p, c1, c2) => { const g = el("g", {}, p); xBg(g, xGrad([[0, c1], [1, c2]])); const r = el("g", {opacity: .22}, g);
    for (let i = 0; i < 8; i++) el("path", {d: `M${-100 + i * 250} -60 L${-180 + i * 270} 1100 L${-120 + i * 270} 1100 Z`, fill: "#e0fbfc"}, r); g.rays = r; return g; };
  const bed = (p, y, col = "#8d6e4f") => { el("path", xA({d: `M-700 ${y} Q100 ${y - 40} 810 ${y - 10} T2600 ${y} V1300 H-700 Z`, fill: col, "stroke-width": 6}), p);
    for (let i = 0; i < 14; i++) el("ellipse", {cx: -100 + i * 140, cy: y + 40 + (i % 3) * 30, rx: 26, ry: 12, fill: "#6b5440"}, p);
    for (let i = 0; i < 6; i++) el("path", {d: `M${-60 + i * 330} ${y} q-20 -90 10 -170 q20 -60 0 -120`, stroke: "#2d6a4f", "stroke-width": 10, fill: "none", "stroke-linecap": "round"}, p); };
  s.cuM = xCU(st, "momo", "#0077b6", "#48cae4", d => { const g = el("g", {transform: "translate(1060 430) scale(.9)"}, d); const c = xClip(g, ["circle", {r: 330}]);
    xBg(c, xGrad([[0, "#90e0ef"], [1, "#0b3d63"]])); bed(el("g", {transform: "translate(-810 -260) scale(1 .8)"}, c), 700); s.wf = [kCarp(c, .5), kCarp(c, .4)];
    el("circle", xA({r: 330, fill: "none", "stroke-width": 14}), g); el("circle", {r: 316, fill: "none", stroke: "#fff", "stroke-width": 6, opacity: .5}, g); });
  s.B = el("g", {}, st); uwBg(s.B, "#a9def9", "#174a73"); s.lidB = el("rect", {x: -700, y: -80, width: 3300, height: 150, fill: "#eaf8ff", stroke: INK, "stroke-width": 6}, s.B);
  for (let i = 0; i < 10; i++) el("path", {d: `M${-100 + i * 200} 70 l50 -20 l40 16`, stroke: "#a9def9", "stroke-width": 5, fill: "none"}, s.B); bed(s.B, 900);
  s.carpB = [[420, 800, .55, 1], [1000, 830, .6, -1], [1400, 780, .45, 1]].map(([x, y, k, f]) => { const c = kCarp(s.B, k); c.x = x; c.y = y; c.k = k; c.f = f; return c; });
  s.iceL = g19Label(s.B, "🧊 ice", "#0077b6", 46); s.liqL = g19Label(s.B, "💧 liquid water", "#1d3557", 48);
  s.C = el("g", {}, st); s.LC = kLakeX(s.C, {sky1: "#6c7a89", sky2: "#cfd8df", w1: "#5aa9e6", w2: "#1d4e89", snow: true}); s.LC.lidK(1);
  s.cC = [kCarp(s.LC.inside, .28), kCarp(s.LC.inside, .24)]; s.tTop = g19Thermo(s.C, 200, {min: -10, max: 20, marks: [4]}); s.tBot = g19Thermo(s.C, 200, {min: -10, max: 20, marks: [4]});
  s.lTop = g19Label(s.C, "just under the ice: about 0 °C", "#0077b6", 40); s.lBot = g19Label(s.C, "the bottom: often about 4 °C, the warmest", "#e85d04", 40);
  s.D = el("g", {}, st); uwBg(s.D, "#48cae4", "#0f5a7a"); bed(s.D, 820, "#a68a64"); s.carpD = [[520, 690, .9, 1], [1180, 740, .75, -1]].map(([x, y, k, f]) => { const c = kCarp(s.D, k); c.x = x; c.y = y; c.k = k; c.f = f; return c; });
  s.cLab = g19Label(s.D, "carp", INK, 56); s.many = chip(s.D, "👀 watch the carp, near the bottom", "#0077b6", {fs: 46});
  s.E = el("g", {}, st); uwBg(s.E, "#caf0f8", "#48cae4"); s.big = kCarp(s.E, 1.6); s.bub = []; for (let i = 0; i < 5; i++) s.bub.push(el("circle", {r: 10 + i * 3, fill: "#fff", opacity: .6, stroke: "#90e0ef", "stroke-width": 3}, s.E));
  s.chips = [["🐢 slow down", "slow"], ["🐟 move less", "move"], ["🍽️ need less food", "food"]].map(([x, w]) => { const c = chip(s.E, x, "#0077b6", {fs: 46}); c.w = w; return c; });
  s.cb = chip(s.E, "🌡️ cold-blooded: as cold as the water", "#7b2cbf", {fs: 44});
  s.rest = el("g", {}, s.E); el("rect", xA({x: -420, y: -70, width: 840, height: 140, rx: 70, fill: "#ffd60a", "stroke-width": 8}), s.rest); xT(s.rest, 0, 22, "RESTING, NOT ASLEEP 👀", 60, INK, {class: ""});
  s.spk = xSpkS(s, {j9: "basil", j10: "momo", j10b: "pip"});
  s.run = t => { const a = (w, f) => xW("j9", w, f), b = (w, f) => xWa(["j10", "j10b"], w, f), s9 = xSeg("j9"), s10 = xSeg("j10"), t9 = s9 ? s9.t0 - .3 : 1e9, t10 = s10 ? s10.t0 - .3 : 1e9;
    const tC = xHas("j9", "bottom") ? a("bottom", .45) - .15 : 1e9, tD = xHas("j9", "many") ? a("many", .75) - .15 : xSeg("j9b") ? xSeg("j9b").t0 - .2 : a("many", .55) - .15;
    if (xCUrun(s.cuM, "momo2", t)) s.wf.forEach((c, i) => { tf(c, `translate(${[-110, 120][i]} ${[150, 210][i]}) scale(${i ? -.4 : .5} ${i ? .4 : .5})`); c.swim(t, .4); });
    s.spk.run(t); xVis(s.B, xIn(t, t9, tC) && t < tD); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, xIn(t, tD, t10)); xVis(s.E, t >= t10);
    s.carpB.forEach((c, i) => { tf(c, `translate(${c.x + 10 * Math.sin(t * .4 + i)} ${c.y + 6 * Math.sin(t * .7 + i)}) scale(${c.f * c.k} ${c.k})`); c.swim(t, .35); });
    popAt(s.iceL, 330, 135, t, t9 + .4); popAt(s.liqL, 810, 420, t, a("liquid", .3)); tf(s.B, `translate(810 480) scale(${1 + .08 * ramp(t, t9, t9 + 5)}) translate(-810 -480)`);
    tf(s.cC[0], "translate(640 860) scale(.28)"); tf(s.cC[1], "translate(980 880) scale(-.24 .24)"); s.cC.forEach(c => c.swim(t, .3));
    tf(s.tTop, "translate(470 560) scale(.7)"); s.tTop.at(0.5); tf(s.tBot, "translate(1150 860) scale(.7)"); s.tBot.at(4);
    popAt(s.lTop, 900, 470, t, tC + .2); popAt(s.lBot, 760, 690, t, a("four", .62) + .1);
    s.carpD.forEach((c, i) => { tf(c, `translate(${c.x + 8 * Math.sin(t * .35 + i)} ${c.y + 5 * Math.sin(t * .6 + i)}) scale(${c.f * c.k} ${c.k})`); c.swim(t, .3); });
    popAt(s.cLab, 520, 470, t, xHas("j9", "carp") ? a("carp", .95) : tD + .5); popAt(s.many, 810, 120, t, tD + .2);
    tf(s.big, `translate(${(SHORT ? 860 : 700) + 10 * Math.sin(t * .3)} ${500 + 8 * Math.sin(t * .5)}) scale(${SHORT ? 1.1 : 1.6})`); s.big.swim(t, .45);
    s.bub.forEach((e, i) => { const q = (t * .25 + i * .2) % 1; set(e, "cx", 1080 + 20 * Math.sin(q * 6 + i)); set(e, "cy", 440 - q * 500); op(e, .6 * Math.sin(q * Math.PI)); });
    popAt(s.cb, 810, 110, t, b("cold-blooded", .25)); op(s.cb, t < b("slow", .45) - .2 ? 1 : 0);
    s.chips.forEach((c, i) => SHORT ? popAt(c, 810, 820 + i * 100, t, b(c.w, .45 + i * .1) - .05) : popAt(c, 330 + i * 480, 110, t, b(c.w, .45 + i * .1) - .05));
    popAt(s.rest, 810, SHORT ? 130 : 740, t, b("resting", .85) - .05); };
  return s; })();

/* ======================================================================================================================
   9. povGrow (j11, silent): sparkle, and we are back to normal size on the shore of Dal Lake on a winter morning: thin ice at the edges,
   houseboats, the hills white; the buddies pop back up, full size. */
S.povGrow = (() => { const s = scene("povGrow", "#9db4c0", "#e0e1dd"), st = xWhole(s);
  s.cam = el("g", {}, st); s.dal = kDal(s.cam, {sky: ["#b8c6d1", "#eef2f5"], snow: 1, ice: 1, w1: "#7fa6bd", w2: "#3f6e8a"});
  el("path", xA({d: "M-700 800 Q300 760 810 780 T2600 790 V1400 H-700 Z", fill: "#f1f3f5", "stroke-width": 6}), s.cam); for (let i = 0; i < 9; i++) el("path", {d: `M${-100 + i * 220} ${860 + (i % 3) * 40} q60 -14 120 0`, stroke: "#ced4da", "stroke-width": 6, fill: "none", "stroke-linecap": "round"}, s.cam);
  s.bud = ["pip", "momo", "basil"].map(w => xBud(s.cam, w)); s.sp = []; for (let i = 0; i < 14; i++) s.sp.push(pStar(el("g", {}, s.cam), 18, RAIN[i % 7]));
  s.card = povCard17(st, "📍 DAL LAKE, SRINAGAR · A WINTER MORNING");
  s.run = t => { const t0 = SC.povGrow.t0, t1 = SC.povGrow.t1, u = (t - t0) / (t1 - t0);
    tf(s.cam, `translate(810 480) scale(${lerp(1.6, 1, ease(clamp(u / .5)))}) translate(-810 -560)`);
    s.bud.forEach((b, i) => xShow(b, 520 + i * 300, 1000, 330 * Math.max(.01, pop(t, t0 + .25 + i * .12, .5)), i === 1 ? "surprised" : "sit", t, {flip: i === 2}));
    s.sp.forEach((e, i) => { const an = i / 14 * Math.PI * 2, r = 120 + 600 * ramp(t, t0, t0 + 1.4); tf(e, `translate(${810 + Math.cos(an) * r} ${700 + Math.sin(an) * r * .6}) scale(${1 - ramp(t, t0 + 1, t0 + 1.6)})`); });
    pCard(s.card, t, t0 + .6, t1 + 2, 130); };
  return s; })();
