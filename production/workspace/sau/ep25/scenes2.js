/* ep25/scenes2.js: TheOneApp, Explored EP25, the second half: how scientists study the Sun (the USA's Parker Solar Probe, India's Aditya-L1),
   Singapore's floating solar panels at Tengeh, the textbook links, try this, think about it, the close, the Shorts' "watch the full episode"
   card and the NEXT TIME card with EP26's question; the "Now you know!" buddies and the like-and-subscribe beat as EP24. Load after
   ep25/scenes.js (eBg, eQ, eQRun, eCam, eNote, eMark, ePlaySet). Rule 9: maps from Natural Earth with pins at their real places; the
   spacecraft drawn small and plain (no logos), Parker's heat shield facing the Sun; space distances tagged "not to scale". House rule:
   every panel cuts or moves the camera at least every 10 s (hold_check). */

/* ======================================================================================================================
   THE USA: PARKER SOLAR PROBE (us1). The real US map, a pin on Washington, DC (NASA's headquarters), "NASA · USA"; "DECEMBER 2024" -> on
   "flew" space: the Sun's huge golden surface at the left, the probe small, its flat heat shield facing the Sun and the instruments in its
   shadow; "about 6 million km" between them (not to scale); the NASA card -> on "faster" the probe races along its path; "30th close pass" (1 Dec 2026). */
S.worldUS = (() => { const s = scene("worldUS", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO25.US;
  s.A = sG(st); s.camA = sG(s.A); g19Map(s.camA, M, {main: "usa", mainCol: "#ffd166", land: "#d8f3dc", lines: "states"}); s.pin = g19Pin(s.camA, "#e63946", .8); s.lDC = g19Label(s.camA, "Washington, DC", INK, 34);
  s.lbl = g19Label(s.A, "📍 USA", "#3a86ff", 54); s.nasa = chip(s.A, "NASA · USA", "#0b3d91", {fs: 52}); s.dec = chip(s.A, "DECEMBER 2024", "#e85d04", {fs: 52});
  s.B = sG(st); s.camB = sG(s.B); eBg(s.camB, "#03001c", "#10002b"); sStars(s.camB, 110, 21); s.sunB = sSun(s.camB, 1100, {halo: true}); tf(s.sunB, "translate(-900 480)");
  s.orb = el("path", {d: "M380 -300 Q900 480 380 1260", fill: "none", stroke: "#adb5bd", "stroke-width": 5, "stroke-dasharray": "16 16", opacity: .6}, s.camB);
  s.speed = [0, 1, 2, 3].map(i => el("path", {d: `M0 ${-60 + i * 40} H-${160 + 60 * (i % 2)}`, stroke: "#fff", "stroke-width": 6, "stroke-linecap": "round", opacity: 0}, s.camB));
  s.probe = sProbe(s.camB, .8); s.lSh = g19Label(s.camB, "heat shield (faces the Sun)", "#495057", 36); s.dArr = el("path", {d: "M210 640 H590", stroke: "#ffe066", "stroke-width": 8, "marker-end": "", "stroke-dasharray": "14 10"}, s.camB);
  s.lD = g19Label(s.camB, "about 6 million km", "#e85d04", 40); s.nts = chip(s.B, "not to scale", "#6c757d", {fs: 32});
  s.card = SHORT ? eNote(s.B, ["PARKER SOLAR PROBE · NASA", "24 Dec 2024", "3.8 million miles (6.1 million km)", "from the surface", "430,000 mph (692,000 km/h)"], "#0b3d91", 60)
    : eNote(s.B, ["PARKER SOLAR PROBE · NASA · 24 DEC 2024", "3.8 million miles (about 6.1 million km) from the surface", "430,000 mph (about 692,000 km/h)"], "#0b3d91", 44);
  s.c29 = SHORT ? eNote(s.B, ["30th close pass", "1 Dec 2026 (NASA)"], "#0b3d91", 56) : povCard17(s.B, "30th close pass: 1 Dec 2026 (NASA)"); s.fast = chip(s.B, "🚀 faster than anything people have built", "#e85d04", {fs: 44});
  s.run = t => { const a = (w, f) => xW("us1", w, f), t0 = SC.worldUS.t0, sg = xSeg("us1"), tB = a("flew", .55) - .15, tn = a("nasa's", .35), tf2 = a("faster", .85);
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    eCam(s.camA, t, [[t0, 810, 480, 1], [Math.min(tn - .2, t0 + 8), 790, 470, 1.1], [tn + 1, M.dc[0] - 160, M.dc[1] + 40, 1.7]]);
    g19PinRun(s.pin, M.dc[0], M.dc[1], t, tn, .8); popAt(s.lDC, M.dc[0] - (SHORT ? 150 : 60), M.dc[1] + 60, t, tn + .3);
    popAt(s.lbl, 800, 160, t, t0 + .1); op(s.lbl, 1 - ramp(t, tn - .2, tn + .2)); popAt(s.nasa, 520, 820, t, tn + .2); popAt(s.dec, SHORT ? 560 : 1150, SHORT ? 240 : 160, t, a("december", .2));
    // B: the probe near the Sun
    const kf = ease(ramp(t, tf2 - .2, tf2 + 1.6)); eCam(s.camB, t, [[tB, 760, 480, 1.25], [tf2 - .3, 760, 480, 1.25], [tf2 + 1.6, 900, 520, 1.05]]);
    const py = lerp(480, 860, kf), px = 640 + 60 * Math.sin(kf * 1.2); tf(s.probe, `translate(${px} ${py}) rotate(${-8 * kf})`); popAt(s.lSh, px - 60, py - 140, t, tB + .5, SHORT ? 1.3 : 1); op(s.lSh, 1 - ramp(t, tf2 - .3, tf2));
    s.speed.forEach((l, i) => { tf(l, `translate(${px + 330} ${py - 120 + 40 * i}) rotate(${-70})`); op(l, kf > 0 && kf < 1 ? .8 : 0); });
    op(s.dArr, ramp(t, tB + .6, tB + .9) * (1 - ramp(t, tf2 - .3, tf2))); popAt(s.lD, 400, 720, t, a("six", .6)); op(s.lD, 1 - ramp(t, tf2 - .3, tf2)); popAt(s.nts, SHORT ? 600 : 1500, SHORT ? 0 : 740, t, a("six", .6), SHORT ? 1.4 : 1);
    popAt(s.card, SHORT ? 600 : 780, SHORT ? 900 : 150, t, a("parker", .45) > tB ? a("parker", .45) : tB + .2, SHORT ? 1 : .84);
    popAt(s.fast, SHORT ? 600 : 1180, SHORT ? 640 : 520, t, tf2); const t29 = tf2 + 1.4, e29 = SC.worldUS.t1 - .5;
    if (SHORT) { popAt(s.c29, 600, 1190, t, t29); op(s.c29, on(t, t29, e29, .25)); } else pCard(s.c29, t, t29, e29, 740); };
  return s; })();

/* ======================================================================================================================
   INDIA: ADITYA-L1 (in1). The real map of India, a pin on Bengaluru (ISRO's headquarters), "ISRO · INDIA" -> on "watches" a diagram: the
   Sun, the Earth and the marked point Sun-Earth L1 with the box-shaped spacecraft facing the Sun, "about 1.5 million km from Earth" (not to
   scale); "ALL DAY, EVERY DAY"; the ISRO card -> on "August" the Sun close up: tiny bright spots flick on and off, then on "bursts" a soft
   arc rises from its edge: "SOLAR FLARE: a sudden burst of energy" -> on "Warnings" a satellite with a tick: "could help keep satellites safe". */
S.worldIN = (() => { const s = scene("worldIN", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO25.IN;
  s.A = sG(st); s.camA = sG(s.A); g19Map(s.camA, M, {main: "india", mainCol: "#ffd166", land: "#d8f3dc"}); s.pin = g19Pin(s.camA, "#e63946", .8); s.lB = g19Label(s.camA, "Bengaluru", INK, 34);
  s.isro = chip(s.A, "ISRO · INDIA", "#e85d04", {fs: 54});
  s.B = sG(st); s.camB = sG(s.B); eBg(s.camB, "#03001c", "#10002b"); sStars(s.camB, 110, 22); s.sunB = sSun(s.camB, 230); tf(s.sunB, "translate(120 480)");
  s.earthB = g19Globe(s.camB, 90); tf(s.earthB, "translate(1500 480)"); s.earthB.view(78, 20); el("path", {d: "M350 480 H1410", stroke: "#adb5bd", "stroke-width": 5, "stroke-dasharray": "14 14"}, s.camB);
  s.l1 = el("circle", {cx: 1220, cy: 480, r: 16, fill: "#ffd60a", stroke: INK, "stroke-width": 4}, s.camB); s.ad = sAditya(s.camB, .5); s.view = el("path", {d: "M1150 480 L360 380 L360 580 Z", fill: "#ffe066", opacity: 0}, s.camB);
  s.lL1 = g19Label(s.camB, "Sun-Earth L1", "#e85d04", 40); s.lKm = g19Label(s.camB, "about 1.5 million km from Earth", "#495057", 36); s.nts = chip(s.B, "not to scale", "#6c757d", {fs: 32});
  s.all = chip(s.B, "👀 ALL DAY, EVERY DAY", "#2d6a4f", {fs: 50}); s.cB = povCard17(s.B, "ADITYA-L1 · ISRO · LAUNCHED 2 SEP 2023 · AT L1 SINCE 6 JAN 2024");
  s.C = sG(st); s.camC = sG(s.C); eBg(s.camC, "#03001c", "#10002b"); sStars(s.camC, 80, 23); s.sunC = sSun(s.camC, 360); tf(s.sunC, "translate(810 500)");
  seed = 33; s.dots = []; for (let i = 0; i < 9; i++) { const a = rnd() * Math.PI * 2, r = 80 + rnd() * 230; s.dots.push({e: el("circle", {cx: 810 + Math.cos(a) * r, cy: 500 + Math.sin(a) * r, r: 26, fill: "#fff", stroke: "#fff3b0", "stroke-width": 10, opacity: 0}, s.camC), p: rnd()}); }
  const FL = "M1036 222 C1090 20 1330 -10 1380 150 C1420 290 1250 330 1150 378";
  s.flareG = el("path", {d: FL, fill: "none", stroke: "#ff7b00", "stroke-width": 70, "stroke-linecap": "round", opacity: 0, filter: "url(#blur)"}, s.camC);
  s.flare = el("path", {d: FL, fill: "none", stroke: "#ff9e00", "stroke-width": 38, "stroke-linecap": "round", opacity: 0}, s.camC);
  s.flare2 = el("path", {d: FL, fill: "none", stroke: "#fff3b0", "stroke-width": 14, "stroke-linecap": "round", opacity: 0}, s.camC);
  s.aug = chip(s.C, "AUGUST 2026 · ISRO", "#e85d04", {fs: 50}); s.lDots = g19Label(s.C, "tiny bright spots", "#e85d04", 40); s.lFl = eNote(s.C, ["SOLAR FLARE", "a sudden burst of energy"], "#d00000", 50);
  s.hrs = g19Label(s.C, "⏱️ hours before", "#495057", 40);   // FIX 18 Dec 2026: fixed on screen (the zoom pushed it under the captions)
  s.D = sG(st); s.camD = sG(s.D); eBg(s.camD, "#03001c", "#240046"); sStars(s.camD, 90, 24); s.earthD = g19Globe(s.camD, 260); tf(s.earthD, "translate(560 700)"); s.earthD.view(78, 10);
  s.sat = sSat(s.camD, 1.1); s.tk = xTick(s.camD, 60); s.safe = chip(s.D, "an early warning for satellites", "#2d6a4f", {fs: 48});
  s.run = t => { const a = (w, f) => xW("in1", w, f), t0 = SC.worldIN.t0, tB = a("watches", .2) - .1, tC = a("august", .45) - .1, tD = a("warnings", .85) - .1, ti = a("isro's", .1);
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    eCam(s.camA, t, [[t0, 760, 480, 1], [ti, 760, 480, 1], [ti + 1.2, M.blr[0] + 40, M.blr[1] - 120, 1.6]]); g19PinRun(s.pin, M.blr[0], M.blr[1], t, ti, .8); popAt(s.lB, M.blr[0] + 140, M.blr[1] + 10, t, ti + .3);
    popAt(s.isro, 810, 140, t, ti + .1);
    eCam(s.camB, t, [[tB, 810, 480, 1], [tB + 2.5, 810, 480, 1], [tB + 3.5, 1150, 480, 1.4], [tC, 1150, 480, 1.4]]);
    tf(s.ad, `translate(1240 ${400}) scale(${Math.max(0, pop(t, tB + .3))})`); op(s.view, .2 * ramp(t, a("sun", .3), a("sun", .3) + .5) * (.75 + .25 * Math.sin(t * 3)));
    popAt(s.lL1, 1220, 560, t, tB + .6); popAt(s.lKm, 1250, 640, t, a("kilometres", .6) - .4); popAt(s.nts, 560, 740, t, tB + .8);
    popAt(s.all, 810, 120, t, a("all", .35)); pCard(s.cB, t, tB + 2.6, tC, 740);
    const tbu = a("bursts", .75); eCam(s.camC, t, [[tC, 810, 480, 1], [tbu - .3, 810, 480, 1.1], [tbu + .8, 960, 330, 1.25]]);
    s.dots.forEach((d, i) => { const ta = a("tiny", .55) + d.p * 1.6, u = t - ta; op(d.e, u > 0 && u < .9 ? Math.sin(Math.PI * u / .9) : 0); });
    popAt(s.lDots, 270, 760, t, a("tiny", .55)); op(s.lDots, 1 - ramp(t, tbu - .2, tbu)); popAt(s.hrs, 1250, 820, t, a("hours", .65)); popAt(s.aug, 810, 90, t, tC + .1);
    const kf = ease(ramp(t, tbu - .1, tbu + 1.1)); [s.flareG, s.flare, s.flare2].forEach((f, i) => { set(f, "stroke-dasharray", `${760 * kf} 800`); op(f, kf > 0 ? [.55, .95, .9][i] * (1 - .15 * Math.sin(t * 6 + i)) : 0); }); popAt(s.lFl, 1350, 640, t, tbu + .3, .85);
    eCam(s.camD, t, [[tD, 810, 480, 1], [tD + 5, 760, 500, 1.1]]); const ang = (t - tD) * .25; tf(s.sat, `translate(${560 + 420 * Math.cos(-1 - ang)} ${700 + 420 * Math.sin(-1 - ang)}) rotate(${-20})`);
    tf(s.tk, `translate(${1300} ${330}) scale(${Math.max(0, pop(t, a("safe", .9)))})`); popAt(s.safe, 1150, 260, t, a("satellites", .85)); };
  return s; })();

/* ======================================================================================================================
   SINGAPORE: TENGEH (sg1). The real map of Singapore, a pin on Tengeh Reservoir in the west, "SINCE 2021"; the camera moves in -> on
   "floated" the reservoir from above: floating islands of solar panels on the water; "TENGEH RESERVOIR · 60 MWp · 45 ha"; on "forty-five"
   a football field "× 45" -> on "enough" a row of HDB blocks whose windows light up: "about 16,000 four-room HDB flats"; the 2030 goal. */
S.worldSG = (() => { const s = scene("worldSG", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO25.SG;
  s.A = sG(st); s.camA = sG(s.A); g19Map(s.camA, M, {land: "#95d5b2"}); s.res = el("ellipse", {cx: M.tengeh[0], cy: M.tengeh[1], rx: 38, ry: 26, fill: "#48cae4", stroke: INK, "stroke-width": 3}, s.camA);
  s.pin = g19Pin(s.camA, "#e63946", .8); s.lT = g19Label(s.camA, "Tengeh Reservoir", INK, 36); s.lbl = g19Label(s.A, "📍 SINGAPORE", "#e63946", 54); s.since = chip(s.A, "SINCE 2021", "#2a9d8f", {fs: 54});
  s.B = sG(st); s.camB = sG(s.B); eBg(s.camB, "#48cae4", "#0096c7"); for (let i = 0; i < 16; i++) el("path", {d: `M${-200 + (i % 4) * 560} ${-40 + Math.floor(i / 4) * 300} q25 -14 50 0 t50 0`, fill: "none", stroke: "#fff", "stroke-width": 5, opacity: .4}, s.camB);
  el("path", xA({d: "M-700 -900 H2600 V-40 Q1800 40 1200 -20 Q600 -60 -700 20 Z", fill: "#95d5b2"}), s.camB); el("path", xA({d: "M-700 1100 Q400 960 1200 1020 Q1900 1060 2600 980 V1800 H-700 Z", fill: "#95d5b2"}), s.camB);
  s.isl = []; for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) { const g = sFloat(s.camB, 240, 150); g.x = 260 + c * 300 + (r % 2) * 120; g.y = 330 + r * 300; s.isl.push(g); }
  s.cardB = povCard17(s.B, "TENGEH RESERVOIR · 60 MWp · 45 ha"); s.fld = sG(s.B); el("rect", xA({x: -150, y: -95, width: 300, height: 190, rx: 10, fill: "#52b788"}), s.fld);
  el("path", {d: "M0 -95 V95 M-150 -50 H-110 V50 H-150 M150 -50 H110 V50 H150", fill: "none", stroke: "#fff", "stroke-width": 5}, s.fld); el("circle", {r: 30, fill: "none", stroke: "#fff", "stroke-width": 5}, s.fld); s.x45 = xT(s.fld, 0, 160, "× 45 football fields", 50, "#fff");
  s.C = sG(st); s.camC = sG(s.C); eBg(s.camC, "#ffd6a5", "#fdffb6"); el("rect", {x: -700, y: 820, width: 3300, height: 400, fill: "#95d5b2"}, s.camC);
  s.blks = [0, 1, 2, 3, 4].map(i => { const b = sHDB(s.camC, 300, 560 + (i % 2) * 80); tf(b, `translate(${170 + i * 330} 830)`); return b; });
  s.flats = eNote(s.C, ["about 16,000 four-room HDB flats", "PM Lee, opening of Tengeh's solar farm, July 2021"], "#e85d04", 44);
  s.run = t => { const a = (w, f) => xW("sg1", w, f), t0 = SC.worldSG.t0, tB = a("floated", .5) - .15, tC = a("enough", .8) - .1, tt = a("tengeh", .55);
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    eCam(s.camA, t, [[t0, 810, 480, 1.0], [a("since", .2), 810, 480, 1.0], [tB, M.tengeh[0] + 140, M.tengeh[1] - 40, 1.9]]);
    g19PinRun(s.pin, M.tengeh[0], M.tengeh[1], t, a("since", .25), .8); popAt(s.lT, M.tengeh[0] + 60, M.tengeh[1] + 70, t, a("since", .25) + .3);
    popAt(s.lbl, 810, 160, t, t0 + .1); op(s.lbl, 1 - ramp(t, a("since", .2) - .2, a("since", .2))); popAt(s.since, 1300, 740, t, a("twenty", .3));
    eCam(s.camB, t, [[tB, 810, 480, 1.25], [tC, 810, 480, 1]]); s.isl.forEach((g, i) => { tf(g, `translate(${g.x} ${g.y + 5 * Math.sin(t * 1.5 + i)}) rotate(${1.2 * Math.sin(t * 1.1 + i)}) scale(${Math.max(0, pop(t, tB - .35 + i * .05))})`); });
    pCard(s.cardB, t, tB + .3, tC, 740); popAt(s.fld, 1180, 560, t, a("forty-five", .7), 1.1);
    eCam(s.camC, t, [[tC, 810, 520, 1.12], [tC + 5, 810, 480, 1]]); s.blks.forEach((b, i) => b.lit(ramp(t, a("sixteen", .85) + i * .15, a("sixteen", .85) + .6 + i * .15)));
    popAt(s.flats, 810, 150, t, a("sixteen", .85), .9); };
  return s; })();

/* ======================================================================================================================
   TEXTBOOK LINKS (tb). "📚 Textbook links!" and the P6 book -> on "In Primary Six" the Sun and the Earth: "The Sun provides the Earth with
   heat and light" -> on "It is" the board, one kind of label per row (rule 10): things (the Sun · leaf · solar panel) and, under them,
   energy (light energy and heat energy · chemical potential energy (in food) · electrical energy), each lighting on Heart's words; a
   "PRIMARY SOURCE OF ENERGY" chip over the Sun; the camera moves along the row. */
S.recap = (() => { const s = scene("recap", "#caffbf", "#9bf6ff"), st = xWhole(s);
  s.A = sG(st); eBg(s.A, "#caffbf", "#9bf6ff"); s.tA = xT(s.A, 0, 0, "📚 Textbook links!", 110, "#3a0ca3", {class: ""}); s.bk = sG(s.A); el("rect", xA({x: -150, y: -110, width: 300, height: 220, rx: 18, fill: "#f4a261", "stroke-width": 7}), s.bk); el("rect", {x: -150, y: -110, width: 34, height: 220, fill: "#000", opacity: .2}, s.bk); xT(s.bk, 16, 22, "P6", 70, "#fff");
  s.B = sG(st); s.camB = sG(s.B); eBg(s.camB, "#1d3557", "#3a0ca3"); sStars(s.camB, 50, 31); s.cB = chip(s.B, "PRIMARY 6", "#f4a261", {fs: 52}); s.def = eNote(s.B, ["The Sun provides the Earth", "with heat and light"], "#e85d04", 66);
  s.sunB = sSun(s.camB, 200); tf(s.sunB, "translate(260 640)"); s.earB = g19Globe(s.camB, 110); tf(s.earB, "translate(1360 640)"); s.arB = [0, 1].map(i => { const q = arrowG(s.camB, i ? "#ffd60a" : "#ff9f1c"); return q; });
  s.lhB = [["heat", "#ff9f1c"], ["light", "#ffd60a"]].map(([n, c]) => chip(s.camB, n, c === "#ffd60a" ? "#e85d04" : "#d00000", {fs: 40}));
  s.C = sG(st); s.cam = sG(s.C); eBg(s.cam, "#fffaf0", "#f1faee"); const X = [260, 760, 1220];
  s.th = X.map((x, i) => { const g = sG(s.cam); const ic = sG(g); if (i === 0) sSun(ic, 110, {halo: false}); if (i === 1) { el("path", xA({d: "M-120 30 Q-40 -110 110 -80 Q160 -20 100 40 Q0 110 -120 30 Z", fill: "#52b788", "stroke-width": 7}), ic); el("path", {d: "M-120 30 Q0 -10 100 -30", fill: "none", stroke: "#2d6a4f", "stroke-width": 6}, ic); }
      if (i === 2) { const p2 = sPanel(ic, 220); tf(p2, "translate(-30 60)"); } tf(ic, "translate(0 -60)"); g.lab = xT(g, 0, 140, ["the Sun", "leaf", "solar panel"][i], 46, INK, {class: ""}); tf(g, `translate(${x} 420)`); return g; });
  s.en = X.map((x, i) => chip(s.cam, ["light energy and heat energy", "chemical potential energy (in food)", "electrical energy"][i], ["#e85d04", "#2d6a4f", "#0077b6"][i], {fs: 32}));
  s.ar = [0, 1].map(i => { const q = arrowG(s.cam, "#adb5bd"); tf(q, `translate(${(X[i] + X[i + 1]) / 2} 760) scale(.5)`); return q; }); s.pri = chip(s.cam, "⭐ PRIMARY SOURCE OF ENERGY", "#f4a261", {fs: 40});
  s.rowT = xT(s.cam, -270, 420, "things", 34, "#6c757d", {class: "", "text-anchor": "start"}); s.rowE = xT(s.cam, -270, 770, "energy", 34, "#6c757d", {class: "", "text-anchor": "start"});
  s.run = t => { const a = (w, f) => xW("tb", w, f), t0 = SC.recap.t0, T1 = a("in", .12) - .1, T2 = a("it", .38) - .1;
    xVis(s.A, t < T1); xVis(s.B, xIn(t, T1, T2)); xVis(s.C, t >= T2);
    popAt(s.tA, 810, 300, t, t0 - .45); popAt(s.bk, 810, 640, t, t0 - .2);
    eCam(s.camB, t, [[T1, 810, 480, 1], [T2, 810, 500, 1.1]]); popAt(s.cB, 810, 90, t, T1 + .1); popAt(s.def, 810, 270, t, a("provides", .25), .95);
    s.arB.forEach((q, i) => { tf(q, `translate(${780 + i * 30} ${600 + i * 90}) scale(${2.2 * ramp(t, a(["heat", "light"][i], .3), a(["heat", "light"][i], .3) + .4)} 1.4)`); });
    s.lhB.forEach((c, i) => popAt(c, 810, 520 + i * 230, t, a(["heat", "light"][i], .3)));
    const tp = a("plants", .6), ts = a("solar", .85); const tel = a("electrical", .95); eCam(s.cam, t, SHORT ? [[T2, 560, 560, 1.12], [tp - .3, 600, 560, 1.12], [tp + .3, 760, 560, 1.12], [ts - .3, 780, 560, 1.12], [ts + .3, 900, 560, 1.12], [tel, 900, 560, 1.12], [tel + .6, 740, 560, .88]] : [[T2, 700, 560, .93], [tp, 710, 560, .93], [ts, 740, 560, .91], [tel + .6, 740, 560, .88]]);
    const W = [["sun", "primary#2"], ["plants", "photosynthesis"], ["solar", "electrical"]];
    s.th.forEach((g, i) => { const x = a(W[i][0], [.45, .6, .85][i]); op(g, i === 0 ? ramp(t, T2, T2 + .3) : .25 + .75 * ramp(t, x - .1, x + .1)); });
    s.en.forEach((c, i) => popAt(c, X[i], i === 1 ? 800 : 740, t, a(W[i][1], [.5, .75, .95][i]))); popAt(s.pri, 260, 645, t, a("primary#2", .5), .9);
    s.ar.forEach((q, i) => op(q, 0)); op(s.rowT, ramp(t, T2, T2 + .3)); op(s.rowE, ramp(t, T2, T2 + .3)); };
  return s; })();

/* ======================================================================================================================
   TRY THIS (try), with a grown-up, at an HDB corridor ledge in the morning: two same cups, the same water -> on "Wrap" a navy cloth and a
   white cloth -> on "Leave" the cups in the morning sunshine on the ledge; the pupil waits in the shade with a water bottle; the clock jumps
   30 minutes -> on "Which" a finger test: the dark one is warmer -> on "Only" the fair test card, one kind of label per row: things (dark
   cloth · white cloth), result (warmer · cooler) -> on "That's why" light-coloured clothes -> on "And from eleven" a clock with 11 am to 3 pm
   shaded and the pupil in the shade; card "UV IS STRONGEST 11 AM - 3 PM (MSE)". Nobody looks at the Sun (it is never in the picture). */
S.try = (() => { const s = scene("try", "#bde0fe", "#fefae0"), st = xWhole(s);
  s.A = sG(st); s.camA = sG(s.A); s.cor = sCorridor(s.camA); s.kid = xKidN(s.camA); s.adult = g19Person(s.camA, {col: "#2a9d8f", h: 430, skin: "#c68642"}); s.cups = [sCup(s.camA, null), sCup(s.camA, null)];
  s.cl = [sCup(s.camA, "#1d3557"), sCup(s.camA, "#f8f9fa")]; s.cA = chip(s.A, "🔍 TRY THIS, WITH A GROWN-UP!", "#e63946", {fs: 54}); s.same = g19Label(s.camA, "same cups · same water", "#0077b6", 44);
  s.B = sG(st); s.camB = sG(s.B); s.corB = sCorridor(s.camB); s.rays = el("g", {opacity: 0}, s.camB); for (let i = 0; i < 5; i++) el("path", {d: `M${2000 + i * 160} -300 L${1060 + i * 120} 640 L${1160 + i * 120} 640 L${2140 + i * 160} -300 Z`, fill: "#fff3b0", opacity: .5}, s.rays);
  s.cupsB = [sCup(s.camB, "#1d3557", .9), sCup(s.camB, "#f8f9fa", .9)]; s.kidB = xKidN(s.camB); s.bot = sBottle(s.camB, .9); s.clock = sG(s.B);
  el("circle", xA({r: 110, fill: "#fff", "stroke-width": 8}), s.clock); s.hand = el("path", {d: "M0 0 V-80", stroke: INK, "stroke-width": 10, "stroke-linecap": "round"}, s.clock); el("path", {d: "M0 0 H50", stroke: INK, "stroke-width": 12, "stroke-linecap": "round"}, s.clock);
  s.plus = xT(s.clock, 0, 170, "+30 minutes", 48, INK, {class: ""}); s.shadeL = g19Label(s.camB, "wait in the shade", "#2d6a4f", 44); s.sunL = g19Label(s.camB, "morning sunshine", "#e85d04", 44);
  s.C = sG(st); s.camC = sG(s.C); eBg(s.camC, "#fff3c4", "#ffe8a3"); s.cupsC = [sCup(s.camC, "#1d3557", 1.6), sCup(s.camC, "#f8f9fa", 1.6)];
  s.fing = sG(s.camC); el("rect", xA({x: -26, y: -170, width: 52, height: 170, rx: 26, fill: "#f1c27d", "stroke-width": 7}), s.fing); el("rect", xA({x: -80, y: -330, width: 150, height: 190, rx: 60, fill: "#f1c27d", "stroke-width": 7}), s.fing); el("rect", xA({x: -100, y: -700, width: 190, height: 400, fill: "#4361ee", "stroke-width": 7}), s.fing);
  s.wv = [0, 1, 2].map(i => el("path", {d: "M0 0 q-14 -30 0 -60 t0 -60", fill: "none", stroke: "#e85d04", "stroke-width": 8, "stroke-linecap": "round"}, s.camC)); s.warm = g19Label(s.camC, "✓ warmer", "#d00000", 54);
  s.D = sG(st); s.camD = sG(s.D); eBg(s.camD, "#e9f5db", "#cfe1b9"); s.fair = xCard(s.camD, "A FAIR TEST", "#2d6a4f", 1200, 600); s.cupsD = [sCup(s.fair, "#1d3557", .9), sCup(s.fair, "#f8f9fa", .9)];
  s.r1 = ["dark cloth", "white cloth"].map(n => xT(s.fair, 0, 0, n, 50, INK, {class: ""})); s.r2 = [["warmer", "#d00000"], ["cooler", "#0077b6"]].map(([n, c]) => xT(s.fair, 0, 0, n, 50, c, {class: ""}));
  s.only = chip(s.D, "Only the colour changed", "#2d6a4f", {fs: 52});
  s.E = sG(st); s.camE = sG(s.E); eBg(s.camE, "#fdf0d5", "#f6d7a7"); const shirt = (c, x) => { const g = sG(s.camE, {transform: `translate(${x} 470)`}); el("path", xA({d: "M-180 -200 L-80 -240 Q0 -200 80 -240 L180 -200 L240 -60 L160 -30 V230 H-160 V-30 L-240 -60 Z", fill: c, "stroke-width": 8}), g); return g; };
  s.shL = shirt("#fefae0", 520); s.shD = shirt("#1d3557", 1100); s.tkE = xTick(s.camE, 50); s.lc = g19Label(s.camE, "light-coloured clothes help on a hot day", "#2d6a4f", 50);
  s.F = sG(st); s.camF = sG(s.F); s.setF = ePlaySet(s.camF); s.kidF = eKidCap(s.camF); s.botF = sBottle(s.camF, .8);
  s.cl3 = sG(s.F); el("circle", xA({r: 170, fill: "#fff", "stroke-width": 9}), s.cl3); const P = (h, r) => [r * Math.sin(h * Math.PI / 6), -r * Math.cos(h * Math.PI / 6)];
  el("path", {d: `M0 0 L${P(11, 160).join(" ")} A160 160 0 0 1 ${P(15, 160).join(" ")} Z`, fill: "#ffd166", opacity: .9}, s.cl3); [12, 3, 6, 9].forEach(h => xT(s.cl3, P(h, 125)[0], P(h, 125)[1] + 16, String(h), 44, INK, {class: ""}));
  xT(s.cl3, P(11, 200)[0] - 30, P(11, 200)[1], "11 am", 40, "#e85d04", {class: ""}); xT(s.cl3, P(15, 200)[0] + 40, P(15, 200)[1] + 10, "3 pm", 40, "#e85d04", {class: ""});
  s.uv = povCard17(s.F, "UV IS STRONGEST 11 AM - 3 PM (MSE) · heat stress advisory: myENV app"); s.shadeF = chip(s.F, "Find some shade!", "#2d6a4f", {fs: 56});
  s.run = t => { const a = (w, f) => xW("try", w, f), t0 = SC.try.t0, tB = a("leave", .32) - .1, tC = a("which", .5) - .1, tD = a("only", .58) - .1, tE = a("that's", .68) - .1, tF = a("and", .85) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, xIn(t, tD, tE)); xVis(s.E, xIn(t, tE, tF)); xVis(s.F, t >= tF);
    const tw = a("wrap", .2); eCam(s.camA, t, [[t0, 810, 480, 1], [tw - .3, 810, 480, 1], [tw + .5, 1000, 520, 1.3]]); popAt(s.cA, 810, 90, t, t0);
    tf(s.kid, "translate(560 900) scale(.9)"); xBodyLife(s.kid, t); s.adult.go(1360, 900, {dir: -1, walk: false});
    const kf = ramp(t, a("fill", .25), a("fill", .25) + 1.2); s.cups.forEach((c, i) => { tf(c, `translate(${900 + i * 200} 640)`); op(c, t < tw ? 1 : 0); tf(c.firstChild.childNodes[1], `scale(1 ${Math.max(.01, kf)})`); });
    s.cl.forEach((c, i) => { tf(c, `translate(${900 + i * 200} 640) scale(${t >= tw ? 1 + .15 * Math.exp(-(t - tw - i * .4) * 5) * (t > tw + i * .4 ? 1 : 0) : 0})`); op(c, t >= tw ? 1 : 0); });
    popAt(s.same, 1000, 300, t, a("same", .3)); op(s.same, 1 - ramp(t, tw - .2, tw));
    eCam(s.camB, t, [[tB, 810, 480, 1], [tC, 860, 500, 1.1]]); op(s.rays, .9 * ramp(t, tB, tB + .6)); s.cupsB.forEach((c, i) => tf(c, `translate(${1150 + i * 190} 640)`));
    tf(s.kidB, "translate(200 900) scale(.85)"); xBodyLife(s.kidB, t); tf(s.bot, "translate(320 900)"); popAt(s.shadeL, 250, 360, t, a("shade", .62)); popAt(s.sunL, 1240, 420, t, a("morning", .4));
    const th = a("half", .5); popAt(s.clock, 760, 300, t, th - .2, 1.05); set(s.hand, "transform", `rotate(${180 * ease(ramp(t, th, th + 1))})`); op(s.plus, ramp(t, th + .3, th + .6));
    eCam(s.camC, t, [[tC, 810, 480, 1], [tD, 860, 520, 1.12]]); s.cupsC.forEach((c, i) => tf(c, `translate(${560 + i * 520} 860)`));
    const kd = Math.sin(Math.PI * ramp(t, tC + .3, tC + 1.3)); tf(s.fing, `translate(${560} ${300 + 230 * kd})`); s.wv.forEach((w, i) => { const u = ((t - tC) * .8 + i * .3) % 1; tf(w, `translate(${500 + i * 60} ${540 - 60 * u})`); op(w, t > tC + .8 ? Math.sin(Math.PI * u) : 0); });
    popAt(s.warm, 560, 330, t, tC + 1.1);
    eCam(s.camD, t, [[tD, 810, 480, 1], [tE, 810, 500, 1.08]]); popAt(s.fair, 810, 580, t, tD + .05, .95); s.cupsD.forEach((c, i) => tf(c, `translate(${(i ? 1 : -1) * 260} 40)`));
    s.r1.forEach((e, i) => { set(e, "x", (i ? 1 : -1) * 260); set(e, "y", 130); }); s.r2.forEach((e, i) => { set(e, "x", (i ? 1 : -1) * 260); set(e, "y", 220); op(e, ramp(t, tD + .6, tD + .9)); }); popAt(s.only, 810, 150, t, a("colour", .6));
    eCam(s.camE, t, [[tE, 810, 480, 1.1], [tF, 810, 480, 1]]); popAt(s.shL, 520, 470, t, tE + .15); popAt(s.shD, 1100, 470, t, tE + .35); op(s.shD, .5);
    tf(s.tkE, `translate(520 180) scale(${Math.max(0, pop(t, a("help", .78)))})`); popAt(s.lc, 810, 880, t, a("help", .78));
    eCam(s.camF, t, [[tF, 600, 560, 1.3], [tF + 4, 560, 600, 1.4]]); tf(s.kidF, "translate(300 880) scale(.85)"); xBodyLife(s.kidF, t); tf(s.kidF.head, "rotate(10 6 -330)"); tf(s.botF, "translate(400 880)");
    popAt(s.cl3, SHORT ? 810 : 1150, SHORT ? 250 : 420, t, a("eleven", .88), .8); pCard(s.uv, t, a("eleven", .88) + .3, 1e9, 740); popAt(s.shadeF, 810, 110, t, a("shade#2", .95)); };
  return s; })();

/* ======================================================================================================================
   THINK ABOUT IT (think): "🤔 Think about it!": a calm dark bedroom at night, a child asleep under a blanket; a small friendly cartoon
   mosquito drifts in (no bite, no itch) -> on "How" close on the mosquito with a big "?" -> "Answer next time!". No answer is given (EP26). */
S.think = (() => { const s = scene("think", "#3a0ca3", "#7209b7"), st = xWhole(s);
  s.A = sG(st); s.camA = sG(s.A); eBg(s.camA, "#240046", "#3c096c"); el("rect", xA({x: 820, y: 150, width: 380, height: 300, rx: 14, fill: "#10002b"}), s.camA); el("circle", {cx: 1090, cy: 240, r: 50, fill: "#fefae0"}, s.camA); sStars(s.camA, 0);
  el("path", {d: "M1010 150 V450 M820 300 H1200", stroke: INK, "stroke-width": 8}, s.camA);
  s.bed = sG(s.camA); el("rect", xA({x: 150, y: 640, width: 900, height: 180, rx: 30, fill: "#8d99ae"}), s.bed); el("ellipse", xA({cx: 280, cy: 620, rx: 120, ry: 50, fill: "#fff"}), s.bed);
  el("circle", xA({cx: 320, cy: 590, r: 64, fill: "#f1c27d"}), s.bed); el("path", xA({d: "M262 560 Q300 500 380 540 Q340 520 300 560 Z", fill: "#3d2c1e"}), s.bed); el("path", {d: "M300 600 q10 8 20 0 M340 596 q10 8 20 0", fill: "none", stroke: INK, "stroke-width": 4}, s.bed);
  el("path", xA({d: "M360 600 Q700 540 1060 620 V800 H360 Z", fill: "#4361ee"}), s.bed); s.zz = xT(s.camA, 420, 470, "z z z", 54, "#cdb4db", {class: ""});
  s.title = xT(s.A, 0, 0, "🤔 Think about it!", 100, "#ffe14d"); s.mq = sMosq(s.camA, 1.2); s.qA = eQ(s.camA, 140, "#ffd60a");
  s.B = sG(st); s.camB = sG(s.B); eBg(s.camB, "#5a189a", "#9d4edd"); s.mqB = sMosq(s.camB, 3.2); s.qB = eQ(s.camB, 300, "#ffd60a"); s.hw = chip(s.B, "How does a mosquito find you?", "#f72585", {fs: 54}); /* FIX 18 Dec 2026: the words Heart says */
  s.ans = chip(st, "Answer next time!", "#f72585", {fs: 60});
  s.run = t => { const a = (w, f) => xW("think", w, f), t0 = SC.think.t0, tB = a("how", .55) - .1;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    eCam(s.camA, t, [[t0, 810, 480, 1], [tB, 760, 560, 1.15]]); popAt(s.title, 810, 110, t, t0 - .2); op(s.title, 1 - ramp(t, a("mosquito", .3), a("mosquito", .3) + .3));
    const u = t - t0; tf(s.mq, `translate(${1350 - 80 * u} ${520 + 60 * Math.sin(u * 2)})`); s.mq.wings.forEach((w, i) => op(w, .5 + .4 * Math.abs(Math.sin(t * 40 + i))));
    eQRun(s.qA, 1350 - 80 * u, 380 + 60 * Math.sin(u * 2), t, a("dark", .45)); set(s.zz, "opacity", .5 + .4 * Math.sin(t * 2));
    eCam(s.camB, t, [[tB, 810, 480, 1], [tB + 5, 810, 480, 1.1]]); tf(s.mqB, `translate(${700 + 30 * Math.sin(t * 2)} ${520 + 20 * Math.cos(t * 2.4)})`); s.mqB.wings.forEach((w, i) => op(w, .5 + .4 * Math.abs(Math.sin(t * 40 + i))));
    eQRun(s.qB, 1250, 400, t, tB + .2); popAt(s.hw, 810, 120, t, tB + .1); popAt(s.ans, 810, 740, t, a("answer", .95)); };
  return s; })();

/* ======================================================================================================================
   CLOSE: "So remember." The CFG.close rows pop on Heart's words, the camera slowly moving in, the card warming on "travels" -> on "Just
   never look" back to the opening: the playground, the pupil in a cap in the shade with a water bottle, the three buddies;
   "Never look straight at the Sun!". */
S.close = (() => { const s = scene("close", "#3a0ca3", "#7209b7"), st = xWhole(s), CL = CFG.close || {rows: []};
  s.A = sG(st); s.camA = sG(s.A); eBg(s.camA, "#3a0ca3", "#7209b7"); s.tint = eTint(s.camA, "#e85d04", "#9d0208"); s.cardA = el("rect", xA({x: 0, y: 250, width: 1250, height: 620, rx: 50, fill: "#fffaf0", "stroke-width": 9}), s.camA);   // 1250 wide: clear of the key-word shelf
  s.rem = chip(s.camA, "🧠 So remember!", "#f72585", {fs: 60}); s.sunA = g19Sun(s.camA, 70); tf(s.sunA, "translate(1130 120)");
  s.rows = CL.rows.map(r => { const g = sG(s.camA); el("circle", xA({r: 70, fill: r[4]}), g); emo(g, 0, 0, 80, r[0]); xT(g, 105, 17, r[1], 46, r[4], {class: "", "text-anchor": "start"}); g.w = r[2]; return g; });
  s.B = sG(st); s.camB = sG(s.B); s.set = ePlaySet(s.camB); s.kid = eKidCap(s.camB); s.bot = sBottle(s.camB, .8); s.bud = ["pip", "momo", "basil"].map(w => xBud(s.camB, w));
  s.nv = chip(s.B, "Never look straight at the Sun!", "#d62828", {fs: 60});
  s.run = t => { const a = (w, f) => xW("close", w, f), t0 = SC.close.t0, tB = a("just", .9) - .1;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    eCam(s.camA, t, [[t0, 810, 480, 1], [tB, 750, 520, 1.06]]); popAt(s.rem, 760, 120, t, t0 - .1); op(s.tint, .8 * ease(ramp(t, a("travels", .7), a("travels", .7) + .8)));
    s.rows.forEach((g, i) => { const w = i ? a(g.w, .3 + i * .2) - .1 : t0 + .15; tf(g, `translate(120 ${360 + i * 200}) scale(${t < w ? 1 : Math.max(1, pop(t, w))})`); op(g, ramp(t, t0, t0 + .3) * (t < w ? .18 : 1)); });
    eCam(s.camB, t, [[tB, 560, 600, 1.2], [tB + 4, 520, 620, 1.3]]); tf(s.kid, "translate(330 880) scale(.85)"); xBodyLife(s.kid, t); tf(s.kid.head, "rotate(10 6 -330)"); tf(s.bot, "translate(430 880)");
    s.bud.forEach((b, i) => xShow(b, [20, 190, 600][i], 900, 300, ["cheer", "sit", "waving"][i], t, {flip: i === 2})); popAt(s.nv, 810, 110, t, tB + .2); };
  return s; })();

/* Shorts: "Watch the full episode": soft golden rays, the Sun, a hydrogen atom (you) beside the helium it becomes, the buddies, the card */
S.watchS = (() => { const s = scene("watchS", "#240046", "#7b2cbf"), st = xWhole(s);
  eBg(st, "#240046", "#7b2cbf"); s.rays = el("g", {opacity: .14}, st); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; el("path", {d: `M0 0 L${1900 * Math.cos(a)} ${1900 * Math.sin(a)} L${1900 * Math.cos(a + .14)} ${1900 * Math.sin(a + .14)} Z`, fill: "#fff"}, s.rays); }
  s.sun = sSun(st, 200); s.h = sH(st, 60, {you: true}); s.he = sHe(st, 60); s.ar = arrowG(st, "#ffd60a"); s.bd = ["pip", "momo", "basil"].map(w => xBud(st, w)); s.c = chip(st, "▶ TheOneApp, Explored · EP 26", "#f72585", {fs: 52});
  s.run = t => { const t0 = SC.watchS.t0; tf(s.rays, `translate(810 330) rotate(${t * 8})`); tf(s.sun, `translate(810 ${300}) scale(${Math.max(0, pop(t, t0 - .1))})`);
    tf(s.h, `translate(560 ${330 + 10 * Math.sin(t * 2)}) scale(${Math.max(0, pop(t, t0))})`); tf(s.he, `translate(1060 ${330}) scale(${Math.max(0, pop(t, t0 + .2))})`); tf(s.ar, `translate(1250 330) scale(${Math.max(0, pop(t, t0 + .3)) * .01})`);
    s.bd.forEach((b, i) => xShow(b, 470 + i * 340, 900, 330, ["thinking", "cheer", "surprised"][i], t, {flip: i === 2})); popAt(s.c, 810, 990, t, t0 + .2); };
  return s; })();

/* the NEXT TIME card shows EP26's question (the Think-about-it, word for word), smaller so all three lines fit, with the friendly mosquito.
   18 Dec 2026 (round 2): the lines are picked by their class (common.js gives them "nextLn"), not as the first four texts: with three lines
   the fourth text was the end chip's label, which was moved off the frame and left an empty pink bar. */
(function () { const E = S.end; if (!E) return; const T = Array.from(E.stage.querySelectorAll("text.nextLn"));
  T.forEach((e, i) => { if (i) { set(e, "font-size", 64); set(e, "y", 210 + i * 105); } else set(e, "y", 160); });
  const m = sMosq(E.stage, 1.4); tf(m, "translate(1080 120)"); })();


/* "NOW YOU KNOW!": Pip, Momo and Basil say it with Heart (their mouths move with her line), then cheer as the confetti flies. */
(function () { const N = S.nyk; if (!N) return; const g = el("g", {}, N.stage); N.buds = ["pip", "momo", "basil"].map(w => xBud(g, w));
  const R0 = N.run; N.run = t => { R0(t); const sg = xSeg("nyk"); if (!sg) return; const t1 = sg.t1 + .1;
    xTalk.all = true; const X = SHORT ? [250, 600, 950] : [140, 600, 1060], Y = SHORT ? 1150 : 1000, H = SHORT ? 330 : 300;
    N.buds.forEach((b, i) => { const k = Math.max(0, pop(t, sg.t0 - .5 + i * .06, .4)); xShow(b, X[i], Y + (t > t1 ? -30 * Math.abs(Math.sin((t - t1) * 6 + i)) : 0), H * k + .01, t <= t1 ? "sit" : "cheer", t, {}); });
    xTalk.all = false; }; })();
/* ======================================================================================================================
   LIKE AND SUBSCRIBE (the teacher, 5 Dec 2026: "for ALL videos, add in the 'click like and subscribe' word at the end of the video"):
   the Explained series' end beat (explained2/subscribe_end.js, SUBSCRIBE.md) drawn again in this engine, after "Now you know!" and the
   cheer, before the end card. Heart, to the grown-ups (the channel is Made for Kids). One staged wide, three beats, one per buddy:
   1 LIKE: a giant thumbs-up button bounces in above Pip; Pip hops and boops it (pointing): it squashes, turns blue LIKED!, a sparkle ring.
   2 THE BELL: a gold bell drops in above Momo; Momo hops and taps it: it swings and rings, music notes float up.
   3 SUBSCRIBE: a red button pops in above Basil; Basil hops and pushes it: it squashes and turns grey SUBSCRIBED ✓, confetti stars.
   Then the three cheer and wave. The icons sit above the heads (faces never covered); the burst behind turns, the buttons breathe. */
const xStar = (p, r, col) => el("path", {d: `M0 ${-r} Q${r * .16} ${-r * .16} ${r} 0 Q${r * .16} ${r * .16} 0 ${r} Q${-r * .16} ${r * .16} ${-r} 0 Q${-r * .16} ${-r * .16} 0 ${-r} Z`, fill: col, stroke: INK, "stroke-width": 3}, p);
S.subx = (() => { const s = scene("subx", "#0F6E8C", "#0F6E8C"), st = xWhole(s);
  xBg(st, "#0F6E8C"); s.rays = el("g", {opacity: .28}, st); for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7; el("path", {d: `M0 0 L${1900 * Math.cos(a)} ${1900 * Math.sin(a)} L${1900 * Math.cos(a + .14)} ${1900 * Math.sin(a + .14)} Z`, fill: "#ffd34d"}, s.rays); }
  /* 18 Dec 2026 (round 2): in the episode the buddies stand higher and a little smaller (feet at y 885, not 1000), so the captions
     (y 975-1045 on screen) no longer cover their feet; the icons still clear their heads, hop included. */
  const X = [330, 810, 1290], IY = 280, FY = SHORT ? 1000 : 885, BH = SHORT ? 440 : 340;
  const ring = (x, y, col) => { const g = el("g", {opacity: 0}, st); g.c = el("circle", {cx: x, cy: y, r: 90, fill: "none", stroke: col}, g); g.st = [];
    for (let i = 0; i < 10; i++) g.st.push(xStar(el("g", {}, g), 16, "#FFF6B0")); g.x = x; g.y = y; return g; };
  const ringRun = (g, t, a) => { const u = t - a; if (u < 0 || u > .6) { op(g, 0); return; } const e = 1 - Math.pow(1 - u / .6, 3); op(g, 1 - e);
    set(g.c, "r", 90 + 170 * e); set(g.c, "stroke-width", 14 * (1 - e) + .1); g.st.forEach((p, i) => { const an = i * Math.PI / 5 + .3, r = 110 + 160 * e; tf(p, `translate(${g.x + Math.cos(an) * r} ${g.y + Math.sin(an) * r}) scale(${1.3 - e}) rotate(${u * 300})`); }); };
  // the pop-in: a spring from a0, a squash when booped at b, then a slow breathing pulse
  const popK = (t, a0, b) => { if (t < a0 - .02) return [0, 0]; const k = Math.max(0, pop(t, a0, .45)) * (1 + .02 * Math.sin((t - a0) * 4.1)); let sx = k, sy = k;
    if (t >= b) { const u = t - b, w = Math.exp(-u * 7) * Math.cos(u * 26); sx *= 1 + .16 * w; sy *= 1 - .2 * w; } return [sx, sy]; };
  // 1 LIKE
  s.like = el("g", {}, st); s.likeC = el("circle", {r: 112, stroke: INK, "stroke-width": 10}, s.like); s.thumb = el("g", {}, s.like);
  el("path", {d: "M-46 -6 H-22 V58 H-46Z"}, s.thumb); el("path", {d: "M-14 -6 L10 -52 Q16 -64 28 -58 Q38 -52 34 -36 L26 -8 H56 Q72 -8 70 8 L60 48 Q56 60 42 60 H-14Z"}, s.thumb);
  s.likeL = el("g", {}, st); s.likeT = tx(s.likeL, {x: 0, y: 18, "text-anchor": "middle", "font-size": 58, "font-weight": 700, fill: "#fff", class: "out", "stroke-width": 12, "letter-spacing": 3}, "LIKE");
  s.ring1 = ring(X[0], IY, "#7FC4FF");
  // 2 THE BELL
  s.notes = [0, 1, 2, 3, 4].map(() => { const g = el("g", {}, st); el("ellipse", xA({cx: 0, cy: 22, rx: 17, ry: 12, fill: "#fff", "stroke-width": 5, transform: "rotate(-20 0 22)"}), g);
    el("path", {d: "M14 18 V-28 Q28 -20 34 -6", stroke: INK, "stroke-width": 7, fill: "none", "stroke-linecap": "round"}, g); return g; });
  s.bell = el("g", {}, st); s.bellIn = el("g", {}, s.bell);
  el("path", xA({d: "M0 -110 Q-14 -110 -14 -96 L-12 -88 Q-78 -70 -84 4 L-92 60 Q-112 72 -112 88 H112 Q112 72 92 60 L84 4 Q78 -70 12 -88 L14 -96 Q14 -110 0 -110Z", fill: "#FFC83A", "stroke-width": 9, "stroke-linejoin": "round"}), s.bellIn);
  el("path", {d: "M-56 -20 Q-50 -56 -18 -66", stroke: "#FFF1B8", "stroke-width": 12, fill: "none", "stroke-linecap": "round"}, s.bellIn); s.clap = el("circle", xA({cy: 104, r: 20, fill: "#E09A00", "stroke-width": 7}), s.bellIn);
  s.ring2 = ring(X[1], IY - 10, "#FFE27A");
  // 3 SUBSCRIBE
  const SW = 470; s.sub = el("g", {}, st); s.subR = el("rect", {x: -SW / 2, y: -60, width: SW, height: 120, rx: 60, stroke: "#fff", "stroke-width": 6}, s.sub);
  s.subOff = el("g", {}, s.sub); const bl = el("g", {transform: `translate(${-SW / 2 + 62} 0)`}, s.subOff); el("path", {d: "M-22 12 Q-22 -26 0 -28 Q22 -26 22 12 L28 20 H-28Z", fill: "#fff"}, bl); el("circle", {cy: 27, r: 7, fill: "#fff"}, bl);
  tx(s.subOff, {x: 36, y: 21, "text-anchor": "middle", "font-size": 58, "font-weight": 700, fill: "#fff", "letter-spacing": 3}, "SUBSCRIBE");
  s.subOn = tx(s.sub, {x: 0, y: 20, "text-anchor": "middle", "font-size": 52, "font-weight": 700, fill: "#fff", "letter-spacing": 2}, "SUBSCRIBED ✓");
  s.ring3 = ring(X[2], IY, "#FFB4AE"); seed = 404; s.conf = []; for (let i = 0; i < 26; i++) { const g = el("g", {}, st); xStar(g, 14, ["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]); s.conf.push({g, a: rnd() * Math.PI * 2, v: 380 + 520 * rnd()}); }
  s.buds = ["pip", "momo", "basil"].map(w => xBud(st, w));
  s.times = () => { const sg = xSeg("sub"), c = TL.cues.sub || {}; if (!sg) return {like: 1e9, bell: 1e9, sub: 1e9};
    const like = (c.like !== undefined ? c.like : sg.t0 + .4) - .55, sub = Math.max((c.subscribe !== undefined ? c.subscribe : sg.t1 - .3) - .55, like + 1.2); return {like, bell: (like + sub) / 2, sub}; };
  s.run = t => { const {like, bell, sub} = s.times(), B = .55; tf(s.rays, `translate(810 480) rotate(${t * 7})`);
    // LIKE
    let [sx, sy] = popK(t, like - .1, like + B); const lon = t >= like + B + .05; tf(s.like, `translate(${X[0]} ${IY}) scale(${sx} ${sy})`);
    set(s.likeC, "fill", lon ? "#2F7BF5" : "#fff"); set(s.likeC, "stroke", lon ? "#fff" : INK); s.thumb.querySelectorAll("path").forEach(p => set(p, "fill", lon ? "#fff" : INK));
    const kl = t >= like + .05 ? Math.min(1, Math.max(0, pop(t, like + .05, .4))) : 0; tf(s.likeL, `translate(${X[0]} ${IY + 175}) scale(${kl})`); s.likeT.textContent = lon ? "LIKED!" : "LIKE"; set(s.likeT, "fill", lon ? "#9FD3FF" : "#fff");
    ringRun(s.ring1, t, like + B + .05);
    // THE BELL
    const [bx] = popK(t, bell - .1, 1e9), u = t - bell - B, sw = u > 0 ? 24 * Math.exp(-u * 1.6) * Math.sin(u * 13) : 3 * Math.sin(t * 2.2), drop = t < bell + .3 ? -160 * (1 - ramp(t, bell - .1, bell + .3)) : 0;
    tf(s.bell, `translate(${X[1]} ${IY - 10 + drop}) scale(${bx})`); tf(s.bellIn, `rotate(${sw} 0 -100)`); set(s.clap, "cx", 8 * Math.sin(u > 0 ? u * 13 + 1 : 0)); ringRun(s.ring2, t, bell + B + .05);
    s.notes.forEach((g, i) => { const v = u - i * .28; if (v < 0 || v > 1.6) { op(g, 0); return; } op(g, 1 - ramp(v, 1.1, 1.6));
      tf(g, `translate(${X[1] + (i % 2 ? 1 : -1) * (130 + 40 * v) + 18 * Math.sin(v * 6)} ${IY - 50 - 170 * v}) rotate(${12 * Math.sin(v * 5)})`); });
    // SUBSCRIBE
    [sx, sy] = popK(t, sub - .1, sub + B); const son = t >= sub + B + .05; tf(s.sub, `translate(${X[2]} ${IY}) scale(${sx} ${sy})`);
    set(s.subR, "fill", son ? "#5E6B7A" : "#E1251B"); op(s.subOff, son ? 0 : 1); op(s.subOn, son ? 1 : 0); ringRun(s.ring3, t, sub + B + .05);
    const uc = t - sub - B - .05; s.conf.forEach((c, i) => { if (uc < 0 || uc > 1.6) { op(c.g, 0); return; } op(c.g, 1 - ramp(uc, 1.1, 1.6));
      tf(c.g, `translate(${X[2] + Math.cos(c.a) * c.v * uc} ${IY + Math.sin(c.a) * c.v * uc * .8 + 420 * uc * uc}) rotate(${uc * 360 + i * 25})`); });
    // the buddies: each hops and points as its beat lands, then all three cheer and wave (short bursts, never a held raised arm)
    const end = sub + B + .5;
    [like, bell, sub].forEach((tb, i) => { const b = s.buds[i], hop = 46 * Math.max(0, Math.sin(Math.PI * clamp((t - (tb + B - .25)) / .5))), ce = end + i * .2;
      const pose = t < tb + B - .3 ? "sit" : t < tb + B + .45 ? "pointing" : t < ce ? "sit" : t < ce + 1.4 ? "cheer" : t < ce + 1.9 ? "sit" : t < ce + 3.1 ? "waving" : "sit";
      const k = Math.max(0, pop(t, SC.subx.t0 - .35 + i * .08, .4)); xShow(b, X[i], FY - hop - (pose === "cheer" ? 24 * Math.abs(Math.sin((t - ce) * 6)) : 0), BH * k + .01, pose, t, {flip: i === 2}); }); };
  return s; })();
