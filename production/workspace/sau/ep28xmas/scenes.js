/* ep28xmas/scenes.js: TheOneApp, Explored EP28 "Why is Christmas hot in Singapore but cold in New York?" (the narrated scenes from the cold
   open to the buddies after the tilt; the world tour is in ep28xmas/scenes2.js, the BE THE THING journey (be a sunbeam) in ep28xmas/pov.js).
   Load after common.js, geo_map.js, ep28xmas/geo28.js, ep28xmas/kid28.js, ep28xmas/spr28.js, ep28xmas/mouth28.js, ep28xmas/lib28.js, ep28xmas/kit28.js and
   ep28xmas/draw28.js. Built from ep28xmas/SCRIPT.md (DRAFT 2) after the teacher's "yes" of 11 Dec 2026.
   Rule 9: the globe is Natural Earth's (GEO28.GLOBE), tilted 23.4 degrees with the north leaning away from the Sun (December), places at
   their real longitude and latitude; the night half is the half turned away from the Sun. Rule 10: one kind of label per row.
   House rules: cut on Heart's words (never inside a buddy's line); no still picture over 10 s. */

// a starry space background (also used by the journey in ep28xmas/pov.js)
const bSpace = (p, sd = 4, c1 = "#03045e", c2 = "#000814") => { xBg(p, xGrad([[0, c1], [1, c2]], "radialGradient", {cx: .5, cy: .45, r: .8})); seed = sd;
  for (let i = 0; i < 110; i++) el("circle", {cx: -150 + rnd() * 1920, cy: -60 + rnd() * 1080, r: .8 + rnd() * 2.6, fill: "#fff", opacity: .3 + rnd() * .6}, p); };
const xHas = (seg, w) => !!(TL.cues[seg] && TL.cues[seg][w] !== undefined);
const eQ = (p, fs = 220, col = "#ffd60a") => xT(p, 0, fs * .36, "?", fs, col);
const eQRun = (g, x, y, t, a) => tf(g, `translate(${x} ${y}) scale(${Math.max(0, pop(t, a)) * (1 + .05 * Math.sin(t * 5))})`);
// a row of HDB blocks along y (the ground line), seen from the street (ep20/scenes.js eBlocks)
function eBlocks(p, y = 880, o = {}) { const g = el("g", {}, p); const L = o.list || [[-120, 230, 520], [160, 200, 600], [420, 240, 470], [720, 210, 640], [990, 230, 540], [1270, 220, 610], [1540, 230, 500]];
  L.forEach(([x, w, h], i) => { const c = (o.cols || ["#f8edeb", "#e9edc9", "#dee2ff", "#ffe5d9"])[i % 4]; el("rect", xA({x, y: y - h, width: w, height: h, fill: c, "stroke-width": 5}), g);
    el("rect", {x, y: y - h, width: w, height: 22, fill: ["#e76f51", "#2a9d8f", "#457b9d", "#bc6c25"][i % 4]}, g);
    for (let r = 0; r < Math.floor((h - 50) / 44); r++) el("rect", {x: x + 14, y: y - h + 40 + r * 44, width: w - 28, height: 16, fill: o.night ? (((r + i) % 3) ? "#ffd166" : "#3d405b") : "#a8dadc", opacity: .8}, g); });
  return g; }

/* ---------- the three "Christmases" (cold open and close): snow (Pip), a sunny beach (Basil), the lights (Momo). Each panel is a third of
   the screen; g.P[i] = the panel group, clipped; g.run(t) moves the snow, the sea and the lights. */
function cPanels(p) { const g = el("g", {}, p); g.P = [];
  const clip = (x, w) => xClip(g, ["rect", {x, y: -100, width: w, height: 1200}]);
  // 1 snow
  const A = clip(-150, 640); g.P.push(A); dB(A, "#a9c6e8", "#e8f1fb"); el("path", {d: "M-200 760 Q150 700 500 740 V1100 H-200 Z", fill: "#fff", stroke: "#bcd4ee", "stroke-width": 6}, A);
  const f1 = dFir(A, 520, {snow: true}); tf(f1, "translate(-10 790)"); const f2 = dFir(A, 380, {snow: true}); tf(f2, "translate(390 760)");
  g.snow = dSnow(A, 26, 5, .9); g.bP = xBud(A, "pip");
  // 2 beach (summer)
  const B = clip(490, 640); g.P.push(B); dB(B, "#4cc9f0", "#bde0fe"); const sun = dSun(B, 70); tf(sun, "translate(930 170)"); g.sun = sun;
  el("rect", {x: 400, y: 560, width: 800, height: 240, fill: xGrad([[0, "#1d6fa3"], [1, "#7fd1e6"]])}, B); g.wave = el("path", {fill: "#fff", opacity: .85}, B);
  el("path", {d: "M400 770 Q700 740 1200 765 V1100 H400 Z", fill: "#e9c98f"}, B); g.bB = xBud(B, "basil");
  // 3 lights (night)
  const C = clip(1130, 640); g.P.push(C); dB(C, NIGHT1, NIGHT2); eBlocks(C, 900, {night: true, list: [[1120, 220, 560], [1360, 200, 640], [1580, 220, 520]]});
  g.L = [0, 1, 2].map(i => dLights(C, [[1120, 150 + i * 150], [1300, 230 + i * 150], [1480, 160 + i * 150], [1680, 240 + i * 150], [1800, 180 + i * 150]], 12, {r: 13}));
  g.bM = xBud(C, "momo");
  // the dividers and the date on every panel
  [490, 1130].forEach(x => el("path", {d: `M${x} -100 V1100`, stroke: INK, "stroke-width": 12}, g));
  g.dates = [170, 810, 1450].map(x => { const c = el("g", {transform: `translate(${x} 60)`}, g); el("rect", xA({x: -120, y: -42, width: 240, height: 84, rx: 18, fill: "#fff", "stroke-width": 6}), c);
    el("rect", {x: -120, y: -42, width: 240, height: 26, rx: 12, fill: "#e63946"}, c); xT(c, 0, 32, "25 DEC", 46, INK, {class: ""}); return c; });
  g.run = (t, o = {}) => { g.snow.run(t); g.sun.run(t); const w = 5 * Math.sin(t * 1.4); set(g.wave, "d", `M400 ${770 + w} Q700 ${745 + w} 1200 ${768 + w} V${782 + w} Q700 ${760 + w} 400 ${784 + w} Z`);
    g.L.forEach((l, i) => l.run(t + i)); };
  return g; }

/* ======================================================================================================================
   COLD OPEN (c0 silent, then Pip, Basil, Momo): three Christmases slide in one by one, each with "25 DEC": Pip in the snow, Basil on a
   sunny beach, Momo under strings of lights in front of HDB blocks at night -> each buddy's line is a CUT to their close-up in their own
   picture. */
S.coldOpen = (() => { const s = scene("coldOpen", "#a9c6e8", "#e8f1fb"), st = xWhole(s);
  s.A = el("g", {}, st); s.pan = cPanels(s.A);
  s.cuP = xCU(st, "pip", "#a9c6e8", "#e8f1fb", d => { el("path", {d: "M-400 760 Q600 700 2000 740 V1300 H-400 Z", fill: "#fff"}, d); const f = dFir(d, 640, {snow: true}); tf(f, "translate(1250 800)"); s.snP = dSnow(d, 30, 9); });
  s.cuB = xCU(st, "basil", "#4cc9f0", "#bde0fe", d => { const su = dSun(d, 110); tf(su, "translate(1280 230)"); s.suB = su; el("rect", {x: -400, y: 560, width: 2400, height: 300, fill: "#2a9dc4"}, d); el("path", {d: "M-400 780 Q600 740 2000 770 V1300 H-400 Z", fill: "#e9c98f"}, d); });
  s.cuM = xCU(st, "momo", NIGHT1, NIGHT2, d => { eBlocks(d, 900, {night: true}); s.lM = [0, 1, 2].map(i => dLights(d, [[-200, 120 + i * 170], [300, 220 + i * 170], [800, 130 + i * 170], [1300, 230 + i * 170], [1900, 140 + i * 170]], 16, {r: 16})); });
  s.run = t => { const t0 = SC.coldOpen.t0; s.pan.run(t);
    s.pan.P.forEach((P, i) => { const a = t0 + [-.3, .1, .5][i], k = ease(ramp(t, a, a + .4)); tf(P, `translate(0 ${lerp(-1150, 0, k)})`); });   /* FIX 17 Dec (checker): the panels arrive at once, no empty frames */
    xShow(s.pan.bP, 170, 900, 330, "surprised", t); xShow(s.pan.bB, 810, 900, 330, "cheer", t); xShow(s.pan.bM, 1450, 900, 330, "pointing", t, {flip: true});
    s.pan.dates.forEach((c, i) => popAt(c, [170, 810, 1450][i], 70, t, t0 + .95 + i * .1));
    if (xCUrun(s.cuP, "pip1", t)) s.snP.run(t); if (xCUrun(s.cuB, "basil1", t)) s.suB.run(t); if (xCUrun(s.cuM, "momo1", t)) s.lM.forEach((l, i) => l.run(t + i)); };
  return s; })();

/* ======================================================================================================================
   HOOK: "Same day" a big calendar page, 25 DECEMBER, stamped SAME DAY -> on "winter" three cards pop on Heart's words: NEW YORK winter
   (snow and a cold thermometer), SYDNEY summer (the Sun), SINGAPORE warm all year (a palm and the Sun) -> on "who" the real globe turns and
   a clock spins: "Who gets Christmas FIRST?" */
S.hook = (() => { const s = scene("hook", "#ffd166", "#ef476f"), st = xWhole(s);
  s.A = el("g", {}, st); dB(s.A, "#e63946", "#9d0208"); s.cal = el("g", {}, s.A); el("rect", xA({x: -260, y: -300, width: 520, height: 600, rx: 36, fill: "#fff", "stroke-width": 9, filter: "url(#sh)"}), s.cal);
  el("rect", xA({x: -260, y: -300, width: 520, height: 150, rx: 36, fill: "#2d6a4f", "stroke-width": 9}), s.cal); xT(s.cal, 0, -200, "DECEMBER", 70, "#fff"); xT(s.cal, 0, 130, "25", 300, "#e63946", {class: ""});
  s.same = xRubber(s.A, "SAME DAY!", "#2d6a4f", 90); s.flA = dSnow(s.A, 30, 11, 1.1);
  s.B = el("g", {}, st); dB(s.B, "#caf0f8", "#ffe5b4");
  const card = (title, sub, c1, c2, draw) => { const g = el("g", {}, s.B); el("rect", xA({x: -250, y: -330, width: 500, height: 660, rx: 34, fill: xGrad([[0, c1], [1, c2]]), "stroke-width": 8, filter: "url(#sh)"}), g);
    g.d = el("g", {}, g); draw(g.d); xT(g, 0, 200, title, 58, "#fff"); xT(g, 0, 272, sub, 50, "#ffe14d"); return g; };
  s.cNY = card("NEW YORK", "winter", "#4361ee", "#a9c6e8", d => { const th = g19Thermo(d, 240, {min: -10, max: 40, zero: false, marks: [[0, "0 °C"]], fs: 44});   /* FIX: about 0 °C in New York, labelled on the tube side away from Singapore */ tf(th, "translate(120 40) scale(.8)"); th.at(0);   /* FIX 17 Dec: 0 °C */ s.thNY = th; const f = dFlake(d, 60); tf(f, "translate(-90 -120)"); const f2 = dFlake(d, 36); tf(f2, "translate(-60 20)"); });
  s.cSY = card("SYDNEY", "summer", "#f77f00", "#ffd166", d => { const su = dSun(d, 80); tf(su, "translate(0 -60)"); s.suSY = su; });
  s.cSG = card("SINGAPORE", "warm all year", "#2a9d8f", "#95d5b2", d => { const su = dSun(d, 52); tf(su, "translate(100 -170)"); s.suSG = su; const thS = g19Thermo(d, 240, {min: -10, max: 40, zero: false, marks: [[31, "31 °C"]], fs: 44}); tf(thS, "translate(170 70) scale(.7)"); thS.at(31);   /* FIX: about 31 °C in Singapore */
    const pm = el("g", {transform: "translate(-60 110) scale(.75)"}, d); el("path", xA({d: "M-12 0 Q-22 -160 10 -300 L26 -296 Q0 -160 10 0 Z", fill: "#8d6e63", "stroke-width": 5}), pm);
    for (let k = 0; k < 6; k++) { const a = (-160 + k * 28) * Math.PI / 180; el("path", {d: `M20 -298 Q${20 + 90 * Math.cos(a)} ${-298 + 90 * Math.sin(a) - 30} ${20 + 160 * Math.cos(a)} ${-298 + 160 * Math.sin(a) + 40}`, stroke: "#2d6a4f", "stroke-width": 26, fill: "none", "stroke-linecap": "round"}, pm); } });
  s.C = el("g", {}, st); dB(s.C, "#03045e", "#240046"); seed = 5; for (let i = 0; i < 70; i++) el("circle", {cx: -150 + rnd() * 1920, cy: -60 + rnd() * 1080, r: 1 + rnd() * 3, fill: "#fff", opacity: .4 + rnd() * .5}, s.C);
  s.gl = g19Globe(s.C, 330); s.clk = dClock(s.C, 90); s.qC = chip(s.C, "🌏 Who gets Christmas FIRST?", "#f72585", {fs: 56}); s.qm = eQ(s.C, 200);
  s.run = t => { const a = (w, f) => xW("hook", w, f), t0 = SC.hook.t0, tB = a("winter", .3) - .15, tC = a("who", .8) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    tf(s.cal, `translate(810 ${470}) scale(${Math.max(0, pop(t, t0 - .15)) * .95}) rotate(${-3 + Math.sin(t * 2)})`); xStampRun(s.same, 1180, 760, t, a("same", .05) + .1, -10); s.flA.run(t, .5);
    [[s.cNY, "new", 270], [s.cSY, "sydney", 810], [s.cSG, "singapore", 1350]].forEach(([g, w, x]) => popAt(g, x, 480, t, w === "new" ? tB + .02 : a(w, .5) - .15));   /* FIX: the New York card lands with the cut (no blank frame) */ s.suSY.run(t); s.suSG.run(t);
    s.gl.view(lerp(103.8, -157.4, ease(ramp(t, tC, tC + 2.5))), 5); tf(s.gl, "translate(810 520)"); s.clk.set((t - tC) * 6, ((t - tC) * 360) % 60); tf(s.clk, "translate(1330 290)");
    popAt(s.qC, 810, 120, t, tC + .1); eQRun(s.qm, 320, 330, t, tC + .4); };
  return s; })();

/* ======================================================================================================================
   LAST TIME (EP28): A a short "LAST TIME" card -> B on "Christmas" the question: "On Christmas Day" with two cards popping on Heart's
   words, SINGAPORE hot (the Sun, a palm) and NEW YORK cold (a thermometer, snow) -> C on "how" a closer framing: "How can the same day be
   so different?" -> D on "sunlight" the tilted Earth in sunlight (the Sun on the left, parallel rays), stamped TILTED on "tilted", and on
   "find" the chip "Let's find out!". No Sure-O-Matic phone (that was EP20's question; EP28 airs after EP27). */
S.answer = (() => { const s = scene("answer", "#3a0ca3", "#7209b7"), st = xWhole(s);
  s.A = el("g", {}, st); dB(s.A, "#3a0ca3", "#7209b7"); s.last = el("g", {}, s.A); el("rect", xA({x: -430, y: -170, width: 860, height: 340, rx: 50, fill: "#fffaf0", "stroke-width": 9, filter: "url(#sh)"}), s.last);
  xT(s.last, 0, -10, "✅ LAST TIME", 110, "#06d6a0"); xT(s.last, 0, 100, "I asked...", 60, INK, {class: ""}); s.lA = dLights(s.A, [[120, 60], [460, 120], [810, 80], [1160, 120], [1500, 60]], 14, {r: 13});
  s.B = el("g", {}, st); dB(s.B, "#caf0f8", "#ffe5b4"); s.chB = chip(s.B, "✅ LAST TIME", "#06d6a0", {fs: 40, ink: INK}); s.qB = chip(s.B, "🎄 On Christmas Day...", "#e63946", {fs: 54});
  const card = (title, sub, c1, c2, draw) => { const g = el("g", {}, s.B); el("rect", xA({x: -270, y: -300, width: 540, height: 600, rx: 34, fill: xGrad([[0, c1], [1, c2]]), "stroke-width": 8, filter: "url(#sh)"}), g);
    g.d = el("g", {}, g); draw(g.d); xT(g, 0, 190, title, 58, "#fff"); xT(g, 0, 262, sub, 64, "#ffe14d"); return g; };
  s.cSG = card("SINGAPORE", "HOT ☀️", "#e85d04", "#ffd166", d => { const su = dSun(d, 60); tf(su, "translate(90 -150)"); s.suSG = su; const thS = g19Thermo(d, 240, {min: -10, max: 40, zero: false, marks: [[31, "31 °C"]], fs: 44}); tf(thS, "translate(180 40) scale(.7)"); thS.at(31);   /* FIX: about 31 °C in Singapore */
    const pm = el("g", {transform: "translate(-80 110) scale(.75)"}, d); el("path", xA({d: "M-12 0 Q-22 -160 10 -300 L26 -296 Q0 -160 10 0 Z", fill: "#8d6e63", "stroke-width": 5}), pm);
    for (let k = 0; k < 6; k++) { const q = (-160 + k * 28) * Math.PI / 180; el("path", {d: `M20 -298 Q${20 + 90 * Math.cos(q)} ${-298 + 90 * Math.sin(q) - 30} ${20 + 160 * Math.cos(q)} ${-298 + 160 * Math.sin(q) + 40}`, stroke: "#2d6a4f", "stroke-width": 26, fill: "none", "stroke-linecap": "round"}, pm); } });
  s.cNY = card("NEW YORK", "COLD ❄️", "#4361ee", "#a9c6e8", d => { const th = g19Thermo(d, 240, {min: -10, max: 40, zero: false, marks: [[0, "0 °C"]], fs: 44});   /* FIX: about 0 °C in New York, labelled on the tube side away from Singapore */ tf(th, "translate(120 20) scale(.8)"); th.at(0); const f = dFlake(d, 60); tf(f, "translate(-90 -120)"); const f2 = dFlake(d, 36); tf(f2, "translate(-60 20)"); });
  s.C = el("g", {}, st); dB(s.C, "#ffbe0b", "#fb5607"); s.qq = el("g", {}, s.C); xT(s.qq, 0, 0, "How can the same day", 100, "#fff"); xT(s.qq, 0, 125, "be so different?", 100, "#fff");
  s.miniSG = card("SINGAPORE", "HOT ☀️", "#e85d04", "#ffd166", d => { const su = dSun(d, 60); tf(su, "translate(0 -60)"); s.suM = su; }); s.C.appendChild(s.miniSG);
  s.miniNY = card("NEW YORK", "COLD ❄️", "#4361ee", "#a9c6e8", d => { const f = dFlake(d, 80); tf(f, "translate(0 -60)"); }); s.C.appendChild(s.miniNY); s.qC = eQ(s.C, 200, "#fff");
  s.D = el("g", {}, st); bSpace(s.D, 27); s.sunD = g19Sun(s.D, 130); s.raysD = cRays(s.D); s.tD = cTilt(s.D, 330); s.stD = xRubber(s.D, "TILTED!", "#e63946", 84); s.fD = chip(s.D, "🔎 Let's find out!", "#f72585", {fs: 56});
  s.run = t => { const a = (w, f) => xW("answer", w, f), t0 = SC.answer.t0, tB = a("christmas", .15) - .15, tC = a("how", .4) - .1, tD = a("sunlight", .7) - .25;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    tf(s.last, `translate(810 ${470 + 6 * Math.sin(t * 2)}) scale(${Math.max(0, pop(t, t0 - .25)) * (1 + .03 * ramp(t, t0, tB))})`); s.lA.run(t);
    popAt(s.chB, 330, 165, t, tB - .1); popAt(s.qB, 1050, 165, t, tB); s.suSG.run(t);
    popAt(s.cSG, 520, 560, t, a("hot", .35) - .15, .92); popAt(s.cNY, 1180, 560, t, a("cold", .5) - .15, .92);
    const z = 1 + .04 * ramp(t, tC, tD); tf(s.qq, `translate(810 ${150}) scale(${Math.max(0, pop(t, tC + .05)) * z})`);
    popAt(s.miniSG, 450, 640, t, tC + .25, .62); popAt(s.miniNY, 1170, 640, t, tC + .35, .62); s.suM.run(t); eQRun(s.qC, 810, 640, t, a("different", .6) - .1);
    tf(s.sunD, "translate(150 480)"); s.sunD.run(t); s.tD.at(1060, 500, 100 + (t - tD) * 14, 0); s.raysD.run(t, 330, 1060, 500, 330);
    xStampRun(s.stD, 1060, 150, t, a("tilted", .8) + .05, -8); popAt(s.fD, 420, 800, t, a("find", .92) - .1); };
  return s; })();

/* the welcome board: a cut to a closer framing on "how Singapore" and back to the wide one on "who" (no picture over 10 s) */
(function () { const W0 = S.welcome.run; S.welcome.run = t => { W0(t);
  /* FIX 12 Dec 2026: the board's first row lands with the board (no empty "TODAY YOU'LL LEARN" card) */
  { const tb = cue("welcome", "today", .25) - .35, r = S.welcome.rows[0]; if (r) { const k = Math.max(0, pop(t, tb + .2)), tw = cue("welcome", r.cw, .5) - .1, bm = .06 * on(t, tw, tw + .5, .15); tf(r.g, `translate(${-60 * (1 - Math.min(1, k))} 0) translate(-450 -120) scale(${1 + bm}) translate(450 120)`); op(r.g, clamp(k)); } } const c2 = cue("welcome", "singapore", .45) - .4, c3 = cue("welcome", "who", .8) - .1;
  if (xIn(t, c2, c3)) { const b = S.welcome.board; tf(b, b.getAttribute("transform") + " translate(0 12) scale(1.18)"); } }; })();

/* ---------- the tilted globe, seen from the side, the Sun far off to the LEFT (December): the axis leans 23.4 degrees, its north end
   AWAY from the Sun. The night half (away from the Sun) is shaded. g.at(x, y, R, lon) places and turns it; g.P(lon, lat) -> screen point
   [x, y, front] after the tilt. Places are pinned at their real longitude and latitude. */
function cTilt(p, R = 330) { const g = el("g", {}, p); g.rot = el("g", {}, g); g.G = g19Globe(g.rot, R); g.R = R; const TILT = 23.4;
  g.axis = el("path", {d: `M0 ${-R * 1.32} V${R * 1.32}`, stroke: INK, "stroke-width": 7, "stroke-dasharray": "18 12"}, g.rot);
  g.eq = el("path", {fill: "none", stroke: "#ffd60a", "stroke-width": 6, "stroke-dasharray": "14 10"}, g.rot);
  const id = "ct" + (++xUid), cp = el("clipPath", {id}, xDefs()); el("circle", {r: R}, cp); g.night = el("g", {"clip-path": `url(#${id})`}, g);
  el("rect", {x: 0, y: -R, width: R, height: 2 * R, fill: "#03045e", opacity: .5}, g.night); el("rect", {x: -R * .12, y: -R, width: R * .12, height: 2 * R, fill: xGrad([[0, "#03045e", 0], [1, "#03045e", .5]], "linearGradient", {x1: 0, y1: 0, x2: 1, y2: 0})}, g.night);
  g.top = el("g", {}, g); g.x = 0; g.y = 0;
  g.at = (x, y, lon, lat = 0) => { g.x = x; g.y = y; g.G.view(lon, lat); tf(g.rot, `translate(${x} ${y}) rotate(${TILT})`); tf(g.night, `translate(${x} ${y})`);
    let d = "", pen = 0; for (let lo = -180; lo <= 180; lo += 4) { const q = g.G.P(lo, 0); if (q[2]) { d += (pen ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); pen = 1; } else pen = 0; } set(g.eq, "d", d); };
  g.P = (lon, lat) => { const [x, y, f] = g.G.P(lon, lat), a = TILT * Math.PI / 180; return [g.x + x * Math.cos(a) - y * Math.sin(a), g.y + x * Math.sin(a) + y * Math.cos(a), f]; };
  return g; }
// parallel sunlight arriving from the left (horizontal rays), from x0 to the globe's lit edge
function cRays(p, n = 7) { const g = el("g", {}, p); g.r = []; for (let i = 0; i < n; i++) g.r.push(el("path", {stroke: "#ffb703", "stroke-width": 8, "stroke-linecap": "round", "stroke-dasharray": "40 26", fill: "none"}, g));
  g.run = (t, x0, cx, cy, R) => g.r.forEach((e, i) => { const y = cy - R * .9 + i * (R * 1.8) / (n - 1), dx = Math.sqrt(Math.max(0, R * R - (y - cy) ** 2)); set(e, "d", `M${x0} ${y} L${cx - dx - 8} ${y}`); set(e, "stroke-dashoffset", -t * 160); }); return g; }

/* ======================================================================================================================
   THE TILT (tilt, Heart's normal voice; outside the journey): A "Why? The Earth is tilted.": the Sun on the left, the real globe tilted
   23.4 degrees, its axis dashed, the angle marked, stamp TILTED -> B on "northern": a cold blue picture: the globe turned to New York,
   the north half lit blue "WINTER", New York pinned, a winter street inset -> C on "southern": a warm picture: the globe turned to
   Sydney, the south half "SUMMER", a beach inset -> D on "Singapore": green: the globe turned to Singapore, the equator glowing,
   "WARM ALL YEAR", the Sun high over an HDB estate inset. */
S.tilt = (() => { const s = scene("tilt", "#03045e", "#240046"), st = xWhole(s), SX = SHORT ? 270 : 130, RX = SHORT ? 400 : 290;
  const space = (p, c1, c2) => { dB(p, c1, c2); seed = 21; for (let i = 0; i < 60; i++) el("circle", {cx: -150 + rnd() * 1920, cy: -60 + rnd() * 1080, r: 1 + rnd() * 2.5, fill: "#fff", opacity: .35 + rnd() * .5}, p); };
  s.A = el("g", {}, st); space(s.A, "#03045e", "#240046"); s.sunA = g19Sun(s.A, 150); s.raysA = cRays(s.A); s.tA = cTilt(s.A, 340);
  s.arc = el("path", {fill: "none", stroke: "#ffd60a", "stroke-width": 8}, s.A); s.vert = el("path", {stroke: "#fff", "stroke-width": 5, "stroke-dasharray": "10 10", opacity: .7}, s.A);
  s.deg = g19Label(s.A, "23.4°", INK, 52, "#ffd60a"); s.stA = xRubber(s.A, "TILTED!", "#e63946", 84);
  const half = (p, col, up) => { const id = "hh" + (++xUid), cp = el("clipPath", {id}, xDefs()); el("rect", {x: -2000, y: up ? -2000 : 0, width: 4000, height: 2000}, cp); return el("circle", {r: 340, fill: col, opacity: .35, "clip-path": `url(#${id})`}, p); };
  s.B = el("g", {}, st); space(s.B, "#90e0ef", "#caf0f8"); s.sunB = dSun(s.B, 120); s.raysB = cRays(s.B); s.tB = cTilt(s.B, 330); s.hB = half(s.tB.rot, "#4cc9f0", true);
  s.pinB = g19Pin(s.B, "#e63946", .8); s.labB = g19Label(s.B, "New York", INK, 38); s.wB = chip(s.B, "❄️ WINTER in the north", "#4361ee", {fs: 50});
  s.inB = el("g", {}, s.B); const iB = xClip(s.inB, ["rect", {x: -260, y: -200, width: 520, height: 400, rx: 30}]); const ny = dNYStreet(el("g", {transform: "scale(.36) translate(-810 -620)"}, iB)); s.snB = dSnow(el("g", {transform: "scale(.4) translate(-810 -480)"}, iB), 20, 4);
  el("rect", {x: -260, y: -200, width: 520, height: 400, rx: 30, fill: "none", stroke: INK, "stroke-width": 8}, s.inB);
  s.C = el("g", {}, st); space(s.C, "#370617", "#9d0208"); s.sunC = dSun(s.C, 120); s.raysC = cRays(s.C); s.tC = cTilt(s.C, 330); s.hC = half(s.tC.rot, "#ffb703", false);
  s.pinC = g19Pin(s.C, "#e63946", .8); s.labC = g19Label(s.C, "Sydney", INK, 38); s.wC = chip(s.C, "☀️ SUMMER in the south", "#e85d04", {fs: 50});
  s.inC = el("g", {}, s.C); const iC = xClip(s.inC, ["rect", {x: -260, y: -200, width: 520, height: 400, rx: 30}]); s.parkC = g19Park(el("g", {transform: "scale(.3) translate(-810 -560)"}, iC));
  el("rect", {x: -260, y: -200, width: 520, height: 400, rx: 30, fill: "none", stroke: INK, "stroke-width": 8}, s.inC);
  s.D = el("g", {}, st); space(s.D, "#1b4332", "#40916c"); s.sunD = dSun(s.D, 120); s.raysD = cRays(s.D); s.tD = cTilt(s.D, 330);
  s.pinD = g19Pin(s.D, "#e63946", .8); s.labD = g19Label(s.D, "Singapore", INK, 38); s.wD = chip(s.D, "🌴 WARM ALL YEAR near the equator", "#2d6a4f", {fs: 46});
  s.inD = el("g", {}, s.D); const iD = xClip(s.inD, ["rect", {x: -260, y: -200, width: 520, height: 400, rx: 30}]); dB(iD, "#4cc9f0", "#caf0f8"); const sD = dSun(iD, 60); tf(sD, "translate(0 -130)"); s.sD = sD;
  eBlocks(el("g", {transform: "scale(.36) translate(-810 -700)"}, iD)); el("rect", {x: -260, y: -200, width: 520, height: 400, rx: 30, fill: "none", stroke: INK, "stroke-width": 8}, s.inD);
  s.run = t => { const a = (w, f) => xW("tilt", w, f), t0 = SC.tilt.t0, tB = a("northern", .2) - .2, tC = a("southern", .5) - .2, tD = xHas("tilt", "singapore") ? a("singapore", .75) - .2 : 1e9;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    // A: the whole picture
    tf(s.sunA, `translate(${SX + 20} 480)`); s.sunA.run(t); s.tA.at(1080, 480, 20 + (t - t0) * 12, 0); s.raysA.run(t, RX + 40, 1080, 480, 340);
    const R = 340, ang = 23.4 * Math.PI / 180, k = ramp(t, a("tilted", .2), a("tilted", .2) + .6);
    set(s.vert, "d", `M1080 ${480 - R * 1.3} V${480 + R * 1.3}`); op(s.vert, k);
    set(s.arc, "d", `M1080 ${480 - R * 1.2} A${R * 1.2} ${R * 1.2} 0 0 1 ${1080 + R * 1.2 * Math.sin(ang * k)} ${480 - R * 1.2 * Math.cos(ang * k)}`); op(s.arc, k);
    popAt(s.deg, 1250, 70, t, a("tilted", .2) + .4); xStampRun(s.stA, 1290, 790, t, a("tilted", .2) + .15, -8);   /* FIX: the stamp stays inside the frame */
    // B: New York (the north leans away)
    const lb = lerp(20, -74, ease(ramp(t, tB, tB + 1.4))); tf(s.sunB, `translate(${SX} 480)`); s.sunB.run(t); s.tB.at(800, 500, lb, 0); s.raysB.run(t, RX, 800, 500, 330);
    let q = s.tB.P(-74.0, 40.7); g19PinRun(s.pinB, q[0], q[1], t, tB + 1.2, .8); popAt(s.labB, q[0] + 20, q[1] - 110, t, a("new", .6)); popAt(s.wB, 800, 70, t, a("winter", .7) - .2);
    popAt(s.inB, ...(SHORT ? [810, 1000] : [1440, 640]), t, a("winter", .7) - .1, SHORT ? .8 : 1);
    // C: Sydney (the south leans towards the Sun)
    const lc = lerp(-74, 151.2, ease(ramp(t, tC, tC + 1.2))); tf(s.sunC, `translate(${SX} 480)`); s.sunC.run(t); const zC = SHORT ? 1 : 1.3; tf(s.tC, `translate(${SHORT ? 0 : 1000 - 800 * zC} ${SHORT ? 0 : 330 - 500 * zC}) scale(${zC})`); s.tC.at(800, 500, lc, 0); s.raysC.run(t, RX, 800, 500, 330); tf(s.raysC, s.tC.getAttribute("transform"));
    q = s.tC.P(151.2, -33.9); if (!SHORT) q = [1000 - 800 * zC + q[0] * zC, 330 - 500 * zC + q[1] * zC]; g19PinRun(s.pinC, q[0], q[1], t, tC + 1.0, .8); popAt(s.labC, q[0] + 40, q[1] + 70, t, tC + 1.2); popAt(s.wC, 800, 70, t, a("summer", .8) - .3);
    popAt(s.inC, ...(SHORT ? [810, 1000] : [1450, 730]), t, a("summer", .8) - .1, SHORT ? .8 : .85);   /* FIX: the inset stays inside the frame */ s.parkC.run(t);
    // D: Singapore (near the equator)
    const ld = lerp(151.2, 103.8, ease(ramp(t, tD, tD + 1.0))); tf(s.sunD, `translate(${SX} 480)`); s.sunD.run(t); s.tD.at(800, 500, ld, 0); s.raysD.run(t, RX, 800, 500, 330);
    q = s.tD.P(103.82, 1.35); g19PinRun(s.pinD, q[0], q[1], t, tD + .8, .8); popAt(s.labD, q[0] - 10, q[1] - 110, t, tD + 1.0); popAt(s.wD, 800, 70, t, a("equator", .6));
    set(s.tD.eq, "stroke-width", 6 + 6 * on(t, a("equator", .6), 1e9)); popAt(s.inD, ...(SHORT ? [810, 1000] : [1450, 690]), t, a("sky", .7) - .1, SHORT ? .8 : .85);   /* FIX: the inset stays clear of the KEY WORDS shelf */ s.sD.run(t); };
  return s; })();

/* ======================================================================================================================
   AFTER THE TILT (pip2, momo2): Pip's close-up at a rainy HDB window (no snow), then Momo's close-up as the void deck's Christmas lights
   switch on. Cuts on the buddies' lines. */
S.tiltBuds = (() => { const s = scene("tiltBuds", "#5c677d", "#adb5bd"), st = xWhole(s);
  s.cuP = xCU(st, "pip", "#5c677d", "#adb5bd", d => { eBlocks(d, 900); seed = 13; s.rP = []; for (let i = 0; i < 40; i++) s.rP.push({e: wRain(d, 14), x: -200 + rnd() * 2200, p: rnd()}); });
  s.cuM = xCU(st, "momo", NIGHT1, NIGHT2, d => { eBlocks(d, 900, {night: true}); s.lM = [0, 1, 2].map(i => dLights(d, [[-200, 140 + i * 160], [300, 240 + i * 160], [800, 150 + i * 160], [1300, 250 + i * 160], [1900, 160 + i * 160]], 16, {r: 16})); });
  s.run = t => { if (xCUrun(s.cuP, "pip2", t)) s.rP.forEach(r => { const q = (t * 1.1 + r.p) % 1; tf(r.e, `translate(${r.x} ${-60 + q * 1100})`); op(r.e, Math.sin(q * Math.PI)); });
    if (xCUrun(s.cuM, "momo2", t)) { const on1 = t > xW("momo2", "lights", .7) - .05; s.lM.forEach((l, i) => { l.glow(on1 ? 1 : .05); if (on1) l.run(t + i); }); } };
  return s; })();
