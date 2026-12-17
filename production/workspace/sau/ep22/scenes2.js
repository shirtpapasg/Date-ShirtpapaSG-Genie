/* ep22/scenes2.js: TheOneApp, Explored EP22, the world tour (Singapore, India, the USA on real Natural Earth maps), the textbook links,
   Try this, Think about it, the close, the Shorts' "watch the full episode" card, "Now you know!" and the like-and-subscribe beat.
   Load after ep22/scenes.js. Rule 9: places at their real longitude and latitude (East Coast Park, Changi Beach Park, Hanle in Ladakh);
   the 2016 world atlas found Singapore the most light-polluted country; December is Singapore's rainiest month (MSS); NASA: about 50
   meteors an hour under clear, dark skies at the peak, 30 minutes for your eyes, no phone screens; the shower ran until 17 December.
   Rule 10: one kind of label per row. Rule 3: gentle; watch with a grown-up, never alone at night. */

// a row of HDB blocks at night (lit windows), along the ground line y (copied from ep20/scenes.js eBlocks, night windows)
function dBlocks(p, y = 880, o = {}) { const g = el("g", {}, p); g.win = []; const L = o.list || [[-120, 230, 520], [160, 200, 600], [420, 240, 470], [720, 210, 640], [990, 230, 540], [1270, 220, 610], [1540, 230, 500]];
  L.forEach(([x, w, h], i) => { el("rect", xA({x, y: y - h, width: w, height: h, fill: ["#3d405b", "#4a4e69", "#3c3f58", "#454866"][i % 4], "stroke-width": 5}), g);
    for (let r = 0; r < Math.floor((h - 50) / 44); r++) for (let c = 0; c < 4; c++) { const lit = !!((r * 3 + c + i) % 4), e = el("rect", {x: x + 16 + c * (w - 32) / 4, y: y - h + 40 + r * 44, width: (w - 32) / 4 - 10, height: 18, fill: lit ? "#ffd166" : "#22223b", opacity: .9}, g);
      if ((r * 5 + c * 3 + i * 7) % 3 === 0) { e.lit = lit; e.ph = ((r * 7 + c * 13 + i * 5) % 17) / 17; g.win.push(e); } } });
  // 17 Dec: a third of the windows twinkle: lit ones dim and brighten, now and then one goes dark; a dark one lights up for a moment
  g.run = t => g.win.forEach(e => { const u = Math.sin(t * (1.2 + e.ph * 2.5) + e.ph * 40), v = Math.sin(t * (.9 + e.ph * 1.4) + e.ph * 90);
    if (e.lit) op(e, v > .82 ? .14 : .55 + .4 * (.5 + .5 * u)); else { set(e, "fill", v > .78 ? "#ffd166" : "#22223b"); op(e, v > .78 ? .6 + .35 * (.5 + .5 * u) : .9); } });
  return g; }
// a night sky panel (x, y centre; w x h) with n stars and m streaks; tint = the orange city glow (0..1)
function dSky(p, w, h, n, m, tint, sd) { const g = el("g", {}, p); const c = xClip(g, ["rect", {x: -w / 2, y: -h / 2, width: w, height: h, rx: 30}]);
  el("rect", {x: -w / 2, y: -h / 2, width: w, height: h, fill: xGrad([[0, mix("#03071e", "#3d2a4a", tint)], [1, mix("#0b1d3a", "#e07a5f", tint)]])}, c);
  k22Stars(c, n, sd, -w / 2, -h / 2, w, h * .8); g.sk = []; for (let i = 0; i < m; i++) g.sk.push(k22Streak(c));
  if (tint > .3) g.blk = dBlocks(c, h / 2 + 10, {list: [[-w / 2, 120, 200], [-w / 2 + 130, 110, 260], [-w / 2 + 250, 130, 180], [-w / 2 + 390, 120, 240], [-w / 2 + 520, 130, 210]]});
  else { el("path", {d: `M${-w / 2} ${h / 2 - 60} Q0 ${h / 2 - 100} ${w / 2} ${h / 2 - 70} V${h / 2} H${-w / 2} Z`, fill: "#1c2333"}, c); }
  el("rect", {x: -w / 2, y: -h / 2, width: w, height: h, rx: 30, fill: "none", stroke: INK, "stroke-width": 8}, g); return g; }

// 17 Dec: Momo's picture, drawn: a bright room (two lamps glowing, every light on) and a torch switched on: its beam hardly shows
function dRoom(p, w, h) { const g = el("g", {}, p), c = xClip(g, ["rect", {x: -w / 2, y: -h / 2, width: w, height: h, rx: 30}]);
  el("rect", {x: -w / 2, y: -h / 2, width: w, height: h, fill: xGrad([[0, "#fffdf0"], [1, "#ffe8a3"]])}, c); el("rect", {x: -w / 2, y: h * .22, width: w, height: h, fill: "#e9c46a"}, c);
  el("path", {d: `M${-w / 2} ${h * .22} H${w / 2}`, stroke: "#bc8a2c", "stroke-width": 4}, c);
  g.lamps = [-.3, .3].map(f => { const L = el("g", {transform: `translate(${w * f} ${-h / 2})`}, c); el("path", {d: "M0 0 V34", stroke: INK, "stroke-width": 4}, L);
    L.gl = el("circle", {cy: 60, r: 70, fill: "#fff3b0", opacity: .85, filter: "url(#blur)"}, L); el("path", xA({d: "M-30 64 Q0 22 30 64 Z", fill: "#ffd166", "stroke-width": 4}), L); return L; });
  g.tor = el("g", {}, c); g.beam = el("path", {d: "M50 -12 L250 -62 L250 62 L50 12 Z", fill: "#ffffff", opacity: .4}, g.tor);
  el("rect", xA({x: -46, y: -15, width: 84, height: 30, rx: 9, fill: "#495057", "stroke-width": 4}), g.tor); el("rect", xA({x: 34, y: -21, width: 18, height: 42, rx: 6, fill: "#adb5bd", "stroke-width": 4}), g.tor);
  el("rect", {x: -w / 2, y: -h / 2, width: w, height: h, rx: 30, fill: "none", stroke: INK, "stroke-width": 8}, g);
  g.run = t => { g.lamps.forEach((L, i) => op(L.gl, .75 + .2 * Math.sin(t * 2.4 + i * 2))); tf(g.tor, `translate(${-w * .26} ${h * .1}) rotate(${f1(-8 + 4 * Math.sin(t * 1.3))})`); op(g.beam, .3 + .1 * Math.sin(t * 5)); };
  return g; }

/* ======================================================================================================================
   SINGAPORE (sg1, sgB, sgM, sg1b, sg2; v2 Socratic): the real map of Singapore at night, "Yes!" -> on "But" the city at night, its glow
   lighting up the sky, a few faint streaks hard to see; Basil searches it and can't see them (sgB) -> Momo's close-up (sgM): a torch in a
   bright room; two little skies: city sky / a few, dark sky / more -> sg1b: the 2016 world atlas: the whole island glowing, "the most
   light-polluted country" -> sg2: the map with East Coast Park and Changi Beach Park (beach parks) -> on "like a beach park" the family on
   the mat at East Coast Park under a wide open sky -> on "And check" December's page: the rainiest month (MSS). */
S.worldSG = (() => { const s = scene("worldSG", "#0b1d3a", "#13214d"), st = xWhole(s), M = GEO22.SG;
  s.A = el("g", {}, st); g19Map(s.A, M, {land: "#2b3a55", sea: "#0b1d3a"}); s.glA = el("g", {}, s.A); seed = 12;
  for (let i = 0; i < 26; i++) el("circle", {cx: 300 + rnd() * 1050, cy: 330 + rnd() * 280, r: 40 + rnd() * 50, fill: "#ffb703", opacity: .22, filter: "url(#blur)"}, s.glA);
  s.pin = g19Pin(s.A); s.lbl = g19Label(s.A, "📍 SINGAPORE", "#e63946", SHORT ? 58 : 54); s.yes = chip(s.A, "✅ YES! YOU CAN SEE IT", "#2d6a4f", {fs: SHORT ? 58 : 50});
  s.B = el("g", {}, st); s.skyB = el("rect", {x: -900, y: -1700, width: 3600, height: 2600, fill: xGrad([[0, "#1b1b3a"], [.6, "#6d4a6b"], [1, "#f4a261"]])}, s.B);
  s.stB = k22Stars(s.B, 30, 13, -200, -100, 2000, 500); s.glowB = el("ellipse", {cx: 810, cy: 820, rx: 1400, ry: 500, fill: "#ffb703", opacity: .3, filter: "url(#blur)"}, s.B); s.blkB = dBlocks(s.B, 980);
  s.brB = chip(s.B, "💡 A VERY BRIGHT CITY AT NIGHT", "#e85d04", {fs: SHORT ? 58 : 48}); s.fB = [0, 1, 2].map(() => k22Streak(s.B)); s.basB = xBud(s.B, "basil");
  s.cuM = xCU(st, "momo", "#1b1b3a", "#6d4a6b", d => { s.mk1 = dSky(d, SHORT ? 400 : 340, SHORT ? 330 : 280, 14, 2, .9, 5); s.mk2 = dSky(d, SHORT ? 400 : 340, SHORT ? 330 : 280, 180, 6, 0, 6);
    s.mr = [xRows(d, "city sky", "a few", INK, "#e85d04", 44, 38), xRows(d, "dark sky", "more", INK, "#2d6a4f", 44, 38)]; s.room = dRoom(d, SHORT ? 560 : 500, SHORT ? 330 : 280);
    s.torch = chip(d, "🔦 a torch in a bright room", "#3a0ca3", {fs: SHORT ? 46 : 40}); s.hide = chip(d, "💡 city lights hide the faint ones", "#e85d04", {fs: SHORT ? 46 : 36}); });
  s.C = el("g", {}, st); g19Map(s.C, M, {land: "#ffd166", sea: "#0b1d3a"}); s.glC = el("g", {}, s.C); seed = 14;
  for (let i = 0; i < 40; i++) el("circle", {cx: 120 + rnd() * 1300, cy: 300 + rnd() * 360, r: 50 + rnd() * 60, fill: "#fff3b0", opacity: .3, filter: "url(#blur)"}, s.glC);
  s.atl = xCard(s.C, "A WORLD ATLAS OF NIGHT SKIES · 2016", "#e85d04", 1180, 250); xT(s.atl, 0, 60, "the most light-polluted country", 60, INK, {class: ""});
  s.D = el("g", {}, st); cBg(s.D, "#e9ecef", "#ced4da"); s.sky1 = dSky(s.D, 680, 560, 18, 2, .9, 3); s.sky2 = dSky(s.D, 680, 560, 260, 7, 0, 4);
  s.rD = [xRows(s.D, "city sky", "a few", INK, "#e85d04", SHORT ? 66 : 54, SHORT ? 58 : 44), xRows(s.D, "dark sky", "more", INK, "#2d6a4f", SHORT ? 66 : 54, SHORT ? 58 : 44)];
  s.E = el("g", {}, st); g19Map(s.E, M, {land: "#95d5b2", sea: "#48cae4"}); s.pE = [g19Pin(s.E), g19Pin(s.E)]; s.lE = [g19Label(s.E, "East Coast Park", INK, SHORT ? 58 : 42), g19Label(s.E, "Changi Beach Park", INK, SHORT ? 58 : 42)];
  s.gu = chip(s.E, "👨‍👧 WITH A GROWN-UP", "#3a86ff", {fs: SHORT ? 58 : 48});
  s.F = el("g", {}, st); s.bF = k22Beach(s.F); s.fF = cFamily(s.F); s.lateF = chip(s.F, "🌙 LATE AT NIGHT", "#3a0ca3", {fs: SHORT ? 58 : 46});
  s.G = el("g", {}, st); cBg(s.G, "#caf0f8", "#90e0ef"); s.cal = k22Cal(s.G, "DECEMBER", "", 2, 31, "#0077b6"); s.cloud = el("g", {}, s.G); g19Puff(s.cloud, 300, 7, "#dee2e6");
  s.rn = []; for (let i = 0; i < 9; i++) s.rn.push(wRain(s.cloud, 12)); s.rainL = g19Label(s.G, "🌧️ the rainiest month (MSS)", "#0077b6", SHORT ? 58 : 46); s.clr = chip(s.G, "☁️ CHECK FOR CLEAR SKIES", "#2d6a4f", {fs: SHORT ? 58 : 46});
  s.run = t => { const a = (w, f) => xW("sg1", w, f), b = (w, f) => xW("sg2", w, f), s1 = xSeg("sg1"), s2 = xSeg("sg2");
    const sM = xSeg("sgM"), s1b = xSeg("sg1b"), sB = xSeg("sgB"), c1 = (w, f) => xW("sg1b", w, f);
    const tB = a("but", .15) - .1, tM = sM ? sM.t0 - .3 : 1e9, tM1 = sM ? sM.t1 + .3 : 1e9, tC = s1b ? s1b.t0 - .1 : 1e9, tE = s2 ? s2.t0 - .1 : 1e9, tF = b("like", .45) - .1, tG = b("and", .6) - .1;
    const tA = s1 ? s1.t0 - .5 : -1e9, inM = xIn(t, tM, tM1);
    // v2: Momo's close-up covers her line; the shots are picked in time order (the episode and Short 2 have different orders)
    xPick(t, [[s.A, TL.cues.sg1 && TL.cues.sg1.yes !== undefined ? -1e9 : 1e9], [s.B, tB], [s.C, tC], [s.D, 1e9], [s.E, tE], [s.F, tF], [s.G, tG]].sort((p, q) => p[1] - q[1]));
    if (inM) [s.A, s.B, s.C, s.D, s.E, s.F, s.G].forEach(g => xVis(g, false));
    if (xCUrun(s.cuM, "sgM", t, {pose: ["thinking", "pointing"], pre: .2, post: .6, x: 380})) { const m = (w, f) => xW("sgM", w, f);
      // places in the close-up's own frame (a Short's decor layer is scaled .8 about (1220, 400) -> (600, 170), then the box: frame y = 713 + .72 (y - 400))
      // 17 Dec: on "torch" the picture of a torch in a bright room (chip and picture agree); on "all the lights on" the two skies, the dark one about
      // 2 s earlier than before, and the chip turns to what they show; in a Short all of it sits higher, clear of Momo's ears
      const P = SHORT ? {s1: [832.5, 410], s2: [1457.5, 410], r: 680, to: [1137.5, 167], rm: [1145, 410]} : {s1: [870, 390], s2: [1235, 390], r: 720, to: [1050, 150], rm: [1050, 390]};
      const tT = m("torch", .3), tP = m("lights", .5) - .2, tR = Math.min(tT, xSeg("sgM").t0 + .15);   /* the room is up from her first word */
      tf(s.room, `translate(${P.rm[0]} ${P.rm[1]}) scale(${(Math.max(0, pop(t, tR)) * (1 - ease(ramp(t, tP - .35, tP)))).toFixed(3)})`); op(s.room, t > tR - .05 && t < tP ? 1 : 0); s.room.run(t);
      popAt(s.torch, P.to[0], P.to[1], t, tT); op(s.torch, ramp(t, tT - .05, tT + .1) * (1 - ramp(t, tP - .25, tP))); popAt(s.hide, P.to[0], P.to[1], t, tP + .6);
      tf(s.mk1, `translate(${P.s1[0]} ${P.s1[1]}) scale(${Math.max(0, pop(t, tP))})`); tf(s.mk2, `translate(${P.s2[0]} ${P.s2[1]}) scale(${Math.max(0, pop(t, tP + .35))})`); s.mk1.blk && s.mk1.blk.run(t);
      popAt(s.mr[0], P.s1[0], P.r, t, tP + .15); popAt(s.mr[1], P.s2[0], P.r, t, tP + .5);
      [s.mk1, s.mk2].forEach((g, k) => g.sk.forEach((sk, i) => { const per = g.sk.length * (k ? .45 : 1.6) + .5; let st0 = tM + .3 + i * (k ? .45 : 1.6); if (t > st0 + per) st0 += per * Math.floor((t - st0) / per); k22StreakRun(sk, t, st0, .6, 120 - i * 30, -140 + (i % 3) * 50, -40 - i * 30, -20 + (i % 3) * 50, 130, 4, .9); })); }
    g19PinRun(s.pin, 810, 470, t, tA + .5); popAt(s.lbl, 810, 300, t, a("singapore", .1) + .1); popAt(s.yes, 810, 830, t, a("yes", .2));
    s.blkB.run(t); const tBr = xW("sgB", "bright", .8); op(s.glowB, .2 + .3 * ramp(t, tBr, tBr + .8)); popAt(s.brB, 810, 120, t, tBr);
    s.fB.forEach((g, i) => { const per = 3.3; let st0 = tB + .6 + i * 1.1; if (t > st0 + per) st0 += per * Math.floor((t - st0) / per); k22StreakRun(g, t, st0, .6, 420 + i * 420, 120 + (i % 2) * 90, 220 + i * 420, 250 + (i % 2) * 90, 200, 4, .8); op(g, .28 * +g.getAttribute("opacity")); });
    xShow(s.basB, 1420, 1000, 400, sB && xIn(t, sB.t0, sB.t1 + .6) ? xGest("basil", "sgB", t, ["thinking", "oops"], {post: .6}) : (t > a("spot", .5) - .3 ? "thinking" : "sit"), t, {flip: true}); op(s.basB, ramp(t, tB + .2, tB + .5));
    op(s.glC, ramp(t, tC + .1, tC + 1)); popAt(s.atl, 810, 150, t, c1("light-polluted", .8) - .2, SHORT ? 1.25 : .9);
    const PS = SHORT ? [[810, 0], [810, 330, 810, 690], [810, 1020]] : [[380, 420], [380, 830, 1090, 420], [1090, 830]];   /* 12 Dec: clear of the KEY WORDS shelf */
    const sk = SHORT ? .85 : .95; tf(s.sky1, `translate(${PS[0][0]} ${PS[0][1]}) scale(${sk})`); tf(s.sky2, `translate(${PS[1][2]} ${PS[1][3]}) scale(${sk})`); popAt(s.rD[0], PS[1][0], PS[1][1], t, 1e9); popAt(s.rD[1], PS[2][0], PS[2][1], t, 1e9);   /* v2: shown in Momo's close-up instead */
    [s.sky1, s.sky2].forEach((g, k) => g.sk.forEach((sk, i) => { const per = g.sk.length * (k ? .45 : 1.6) + .5; let st0 = tM + .3 + i * (k ? .45 : 1.6); if (t > st0 + per) st0 += per * Math.floor((t - st0) / per);   /* 12 Dec: they keep coming (v2: this shot is no longer used) */ k22StreakRun(sk, t, st0, .6, 200 - i * 50, -220 + (i % 3) * 80, -60 - i * 50, -40 + (i % 3) * 80, 200, 5, .9); }));
    // sg2
    g19PinRun(s.pE[0], M.ecp[0], M.ecp[1], t, tE + .2); g19PinRun(s.pE[1], M.changi[0], M.changi[1], t, tE + .5);
    popAt(s.lE[0], M.ecp[0] - 60, M.ecp[1] + 70, t, tE + .4); popAt(s.lE[1], M.changi[0] - 300, M.changi[1] - 140, t, tE + .7);   /* 12 Dec: clear of the shelf and inside a Short */ popAt(s.gu, 640, 880, t, b("grown-up", .2));
    s.bF.run(t); cFamilyRun(s.fF, t, {point: b("night", .5), look: true, adPoint: true, poses: ["sit", "pointing", "sit"]}); popAt(s.lateF, 810, 110, t, b("late", .5));
    tf(s.cal, SHORT ? "translate(810 640) scale(1.45)" : "translate(560 520) scale(.85)"); tf(s.cloud, `translate(${SHORT ? 1420 : 1260} ${SHORT ? 250 : 420}) scale(${Math.max(0, pop(t, b("december", .8) - .1))})`);
    s.rn.forEach((r, i) => { const q = (t * 1.3 + i * .37) % 1; tf(r, `translate(${-110 + i * 28} ${30 + q * 220})`); op(r, Math.sin(q * Math.PI)); });
    popAt(s.clr, 810, 110, t, b("clear", .7)); popAt(s.rainL, SHORT ? 810 : 1260, SHORT ? 1180 : 780, t, b("rainiest", .9) - .2); };
  return s; })();

/* ======================================================================================================================
   INDIA (in1): the real map of India (Natural Earth); the best nights 13 and 14 December; city lights glow at Delhi and Mumbai ->
   on "One of India's darkest" the map turns to Ladakh: a pin on Hanle (32.78 N, 78.96 E) -> on "In twenty twenty-two" a dark mountain
   sky full of stars, the observatory's white dome, a family wrapped up warm; card "HANLE DARK SKY RESERVE · LADAKH · 2022"; lights kept low. */
/* 17 Dec 2026: the Himalaya as a snowy mountain band over the top of the India map. Natural Earth draws the de-facto line through Kashmir
   and Ladakh (a narrow "horn"), which is sensitive for Indian viewers: the band covers everything north of the foothills (from Kashmir to
   Arunachal, Nepal's and Bhutan's northern edges and Kalapani included), so no border line shows up there; Hanle's pin sits on the snow.
   Map units: x = 810 + (lon - 84) * 30, y = 480 - (lat - 21.5) * 30. Clouds drift across it, so it is never still. */
function wHimal(p) { const g = el("g", {}, p), K = [[-700, 210], [90, 216], [570, 228], [660, 234], [720, 252], [810, 276], [900, 294], [960, 310],
    [1050, 306], [1140, 304], [1200, 314], [1290, 308], [1500, 290], [2600, 270]];   /* 17 Dec: lower in the east, over Arunachal's tip too */
  const edge = x => { let i = 0; while (i < K.length - 2 && x > K[i + 1][0]) i++; const [x0, y0] = K[i], [x1, y1] = K[i + 1], u = Math.max(0, Math.min(1, (x - x0) / (x1 - x0)));
    return y0 + (y1 - y0) * u + 5 * Math.sin(x / 37) + 3 * Math.sin(x / 13); };
  let d = "M-700 -900 L2600 -900"; for (let x = 2600; x >= -700; x -= 20) d += ` L${x} ${edge(x).toFixed(1)}`; d += " Z";
  el("path", {d, fill: "#dfe7ef"}, g);
  seed = 91; const back = el("g", {}, g); for (let x = -680; x < 2600; x += 70 + rnd() * 40) { const e = edge(x) - 70 - rnd() * 90, w = 50 + rnd() * 40, h = 55 + rnd() * 50;
    el("path", {d: `M${(x - w).toFixed(0)} ${(e + 30).toFixed(0)} L${x.toFixed(0)} ${(e - h).toFixed(0)} L${(x + w).toFixed(0)} ${(e + 30).toFixed(0)} Z`, fill: "#c3cfdc"}, back);
    el("path", {d: `M${(x - w * .34).toFixed(0)} ${(e - h * .62).toFixed(0)} L${x.toFixed(0)} ${(e - h).toFixed(0)} L${(x + w * .34).toFixed(0)} ${(e - h * .62).toFixed(0)} L${(x + w * .12).toFixed(0)} ${(e - h * .54).toFixed(0)} L${(x - w * .1).toFixed(0)} ${(e - h * .6).toFixed(0)} Z`, fill: "#fff"}, back); }
  el("path", {d: d.replace("M-700 -900 L2600 -900", "M2600 -900").replace(" Z", ""), fill: "none", stroke: "#64748b", "stroke-width": 3, "stroke-linejoin": "round"}, g);
  const front = el("g", {}, g); for (let x = -690; x < 2600; x += 42 + rnd() * 26) { const e = edge(x), w = 30 + rnd() * 22, h = 40 + rnd() * 36, c = rnd() < .5 ? "#8d99ae" : "#7d8597";
    el("path", xA({d: `M${(x - w).toFixed(0)} ${(e + 7).toFixed(0)} L${x.toFixed(0)} ${(e - h).toFixed(0)} L${(x + w).toFixed(0)} ${(e + 7).toFixed(0)} Z`, fill: c, "stroke-width": 3}), front);
    el("path", {d: `M${(x - w * .36).toFixed(0)} ${(e - h * .64).toFixed(0)} L${x.toFixed(0)} ${(e - h).toFixed(0)} L${(x + w * .36).toFixed(0)} ${(e - h * .64).toFixed(0)} L${(x + w * .14).toFixed(0)} ${(e - h * .56).toFixed(0)} L${(x - w * .1).toFixed(0)} ${(e - h * .62).toFixed(0)} Z`, fill: "#fff"}, front); }
  g.cl = [[300, 120, 1], [980, 70, .8], [1500, 150, 1.1], [-200, 60, .9]].map(([x, y, k]) => { const c = el("g", {opacity: .85}, g);
    [[-60, 8, 60, 26], [0, -6, 72, 34], [64, 6, 56, 24]].forEach(([cx, cy, rx, ry]) => el("ellipse", {cx: cx * k, cy: cy * k, rx: rx * k, ry: ry * k, fill: "#fff"}, c)); c.x0 = x; c.y0 = y; return c; });
  g.run = t => g.cl.forEach((c, i) => tf(c, `translate(${(((c.x0 + 14 * t + 300) % 2400) - 300).toFixed(1)} ${(c.y0 + 4 * Math.sin(t * .5 + i)).toFixed(1)})`));
  g.edge = edge; return g; }

S.worldIN = (() => { const s = scene("worldIN", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO22.IN;
  s.A = el("g", {}, st); s.camA = el("g", {}, s.A); g19Map(s.camA, M, {main: "india", mainCol: "#ffd166", land: "#d8f3dc"}); s.him = wHimal(s.camA); s.cityA = [M.delhi, M.mumbai].map(q => { const g = el("g", {transform: `translate(${q[0]} ${q[1]})`}, s.camA);
    el("circle", {r: 60, fill: "#ff9f1c", opacity: .55, filter: "url(#blur)"}, g); el("circle", {r: 10, fill: "#fff3b0", stroke: INK, "stroke-width": 3}, g); return g; });
  s.lCity = g19Label(s.camA, "💡 city lights", "#e85d04", SHORT ? 58 : 34); s.lbl = g19Label(s.A, "📍 INDIA", "#e85d04", SHORT ? 58 : 54); s.lHim = g19Label(s.camA, "🏔️ the Himalaya mountains", "#3a506b", SHORT ? 58 : 34); s.nt = chip(s.A, "✨ BEST NIGHTS: 13 AND 14 DECEMBER", "#7b2cbf", {fs: SHORT ? 58 : 44});
  s.pin = g19Pin(s.camA, "#7b2cbf"); s.lH = g19Label(s.camA, "Hanle, Ladakh", "#7b2cbf", SHORT ? 58 : 40);
  s.C = el("g", {}, st); s.hC = k22Hanle(s.C); s.fam = [g19Person(s.C, {col: "#9d0208", h: 330, skin: "#c68642", legs: "#22223b"}), g19Person(s.C, {col: "#ffb703", h: 220, skin: "#c68642", legs: "#22223b"})];
  // 17 Dec 2026: no blanket over their legs (the whole family shows, feet on the ground); woolly hats and scarves for a cold night at Hanle
  s.fam.forEach((f, i) => { const [hc, bc] = [["#264653", "#e9c46a"], ["#e76f51", "#fff"]][i];
    el("rect", xA({x: -46, y: -244, width: 92, height: 22, rx: 11, fill: hc, "stroke-width": 4}), f.i); el("rect", xA({x: 4, y: -236, width: 22, height: 62, rx: 8, fill: hc, "stroke-width": 4}), f.i);
    el("path", xA({d: "M-50 -298 Q-52 -362 0 -364 Q52 -362 50 -298 Z", fill: hc, "stroke-width": 5}), f.i); el("rect", xA({x: -54, y: -310, width: 108, height: 20, rx: 10, fill: bc, "stroke-width": 4}), f.i);
    el("circle", xA({cy: -368, r: 15, fill: bc, "stroke-width": 4}), f.i); });
  s.lamp = el("g", {}, s.C); el("rect", {x: -6, y: -150, width: 12, height: 150, fill: "#495057"}, s.lamp); el("path", xA({d: "M-40 -150 H40 L26 -128 H-26 Z", fill: "#343a40", "stroke-width": 4}), s.lamp);
  el("path", {d: "M-24 -126 L-70 0 H70 L24 -126 Z", fill: "#ffe8a3", opacity: .25}, s.lamp); s.lowL = g19Label(s.C, "💡 lights kept low", "#3a0ca3", SHORT ? 58 : 40);
  s.card = povCard17(st, "HANLE DARK SKY RESERVE · LADAKH · 2022");
  /* 12 Dec: the stars twinkle, a meteor now and then, and the family points up */
  s.twH = []; seed = 61; for (let i = 0; i < 34; i++) { const e = el("g", {}, s.hC); el("circle", {r: 9, fill: "#fff", opacity: .35, filter: "url(#blur)"}, e); el("circle", {r: 3.2, fill: "#fff"}, e); tf(e, `translate(${(-150 + rnd() * 1900).toFixed(0)} ${(-40 + rnd() * 470).toFixed(0)})`); s.twH.push({e, w: 1.5 + rnd() * 2.5, p: rnd() * 6}); }
  s.skH = k22Streak(s.hC);
  s.run = t => { const a = (w, f) => xW("in1", w, f), sg = xSeg("in1"), t0 = sg ? sg.t0 : 0, tB = a("one", .4) - .1, tC = a("twenty", .7) - .1;
    xVis(s.A, t < tC); xVis(s.C, t >= tC);
    const kz = ease(ramp(t, tB, tB + 1.2)), H = M.hanle; tf(s.camA, `translate(${lerp(810, 810, kz)} ${lerp(480, 520, kz)}) scale(${lerp(1, 2.3, kz)}) translate(${-lerp(810, H[0], kz)} ${-lerp(480, H[1], kz)})`);
    s.him.run(t); { const th = a("india", .05) + .5; popAt(s.lHim, 1120, 150, t, th); op(s.lHim, ramp(t, th - .05, th + .1) * (1 - ramp(t, tB, tB + .3))); } popAt(s.lbl, 800, 430, t, a("india", .05) + .1); op(s.lbl, 1 - ramp(t, tB, tB + .3)); popAt(s.nt, 810, 830, t, a("thirteenth", .2)); op(s.nt, 1 - ramp(t, tB, tB + .3));
    popAt(s.lCity, (M.delhi[0] + M.mumbai[0]) / 2 - 220, (M.delhi[1] + M.mumbai[1]) / 2 + 40, t, a("city", .3)); op(s.lCity, ramp(t, a("city", .3), a("city", .3) + .2) * (1 - ramp(t, tB, tB + .3)));
    g19PinRun(s.pin, H[0], H[1], t, a("hanle", .5) - .15, .45); popAt(s.lH, H[0] + 10, H[1] - 40, t, a("hanle", .5), .45);
    tf(s.fam[0], "translate(480 900) scale(-1 1)"); tf(s.fam[1], "translate(620 900) scale(-1 1)"); s.fam.forEach((f, i) => { f.walk(0); const up = ramp(t, tC + .8 + i * .3, tC + 1.2 + i * .3); tf(f.arm, `translate(0 -210) rotate(${-128 * up + 6 * up * Math.sin(t * 2 + i)})`); });
    s.twH.forEach(q => op(q.e, .35 + .65 * Math.abs(Math.sin(t * q.w + q.p)))); { const n = Math.floor(Math.max(0, t - tC - .6) / 2.6), a0 = tC + .6 + n * 2.6, x0 = 300 + (n * 530) % 1100; k22StreakRun(s.skH, t, a0, .6, x0 + 260, 40 + (n % 3) * 70, x0 - 40, 220 + (n % 3) * 70, 260, 6, .8); }
    tf(s.lamp, "translate(220 900)"); popAt(s.lowL, 230, 650, t, a("low", .85) - .1); pCard(s.card, t, tC + .2, (sg ? sg.t1 : 0) + 1, 90); };
  return s; })();

/* ======================================================================================================================
   THE USA (us1, pip1, safe): the real map of the USA; NASA -> on "under clear, dark skies" a dark sky and a counter: about 50 shooting
   stars an hour -> on "NASA's tips" a frosty backyard far from town lights, a family in coats under blankets: 30 MIN for your eyes, the
   phone face-down, wrap up warm -> Pip's close-up, a grown-up's hand in his paw -> "Watching the sky is safe": eyes only -> on "Missed it
   this year?" December 2026 with the peak nights (13, 14) circled -> on "The Geminids come back" next December, mid-December starred.
   (v2: EP22 airs on 19 December, after the shower: no "until 17 December".) */
S.worldUS = (() => { const s = scene("worldUS", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO22.US;
  s.A = el("g", {}, st); g19Map(s.A, M, {main: "usa", mainCol: "#ffd166", land: "#d8f3dc", lines: "states"}); s.lbl = g19Label(s.A, "📍 USA", "#3a86ff", SHORT ? 58 : 54); s.nasa = chip(s.A, "NASA · 8 DECEMBER 2026", "#0b3d91", {fs: SHORT ? 58 : 46});
  s.B = el("g", {}, st); cBg(s.B, "#03071e", "#0b1d3a"); k22Stars(s.B, 260, 91, -200, -100, 2000, 900); s.skB = []; for (let i = 0; i < 12; i++) s.skB.push(k22Streak(s.B));
  el("path", {d: "M-900 860 Q200 820 900 850 T2700 840 V2400 H-900 Z", fill: "#14182b"}, s.B); s.cnt = xT(s.B, 0, 0, "0", 200, "#ffd60a"); s.cntL = chip(s.B, "⏱ shooting stars in an hour", "#3a0ca3", {fs: SHORT ? 58 : 44});
  s.C = el("g", {}, st); k22Frost(s.C); s.skC = k22Streak(s.C); s.Cg = el("g", {}, s.C);   /* 12 Dec: lying back on a mat, looking up (NASA's tip); bigger in a Short */
  s.blk = el("rect", xA({x: -330, y: -34, width: 660, height: 46, rx: 18, fill: "#457b9d", "stroke-width": 6}), s.Cg);
  s.fam = [g19Person(s.Cg, {col: "#3a86ff", h: 380, skin: "#e0ac69", legs: "#22223b"}), g19Person(s.Cg, {col: "#e63946", h: 250, skin: "#e0ac69", legs: "#22223b"})];
  s.br = [0, 1, 2, 3, 4, 5].map(() => el("circle", {r: 12, fill: "#e0fbfc", opacity: 0}, s.Cg));
  s.hat = [0, 1].map(() => { const g = el("g", {}, s.Cg); el("path", xA({d: "M-48 0 Q-50 -60 0 -62 Q50 -60 48 0 Z", fill: "#ffb703", "stroke-width": 5}), g); el("circle", xA({cy: -66, r: 14, fill: "#fff", "stroke-width": 4}), g); return g; });
  s.clock = el("g", {}, s.C); el("circle", xA({r: 110, fill: "#fff", "stroke-width": 8}), s.clock); s.hand = el("path", {d: "M0 0 V-80", stroke: INK, "stroke-width": 10, "stroke-linecap": "round"}, s.clock);
  s.arc = el("path", {fill: "#90e0ef", opacity: .8}, s.clock); xT(s.clock, 0, 170, "30 MIN", 56, "#fff");
  s.ph = el("g", {}, s.C); el("rect", xA({x: -70, y: -24, width: 140, height: 48, rx: 14, fill: "#495057", "stroke-width": 6}), s.ph); xT(s.ph, 0, -50, "📵 face down", SHORT ? 58 : 36, "#fff");
  s.warm = chip(s.C, "🧣 WRAP UP WARM", "#e63946", {fs: SHORT ? 58 : 46}); s.tips = chip(s.C, "NASA'S TIPS", "#0b3d91", {fs: SHORT ? 58 : 50});
  s.cuP = xCU(st, "pip", "#0c1a44", "#3b2f5c", d => { k22Stars(d, 120, 20, 600, -300, 1400, 1000); });
  s.gHand = el("g", {}, s.cuP); el("path", xA({d: "M-700 -46 H-120 V46 H-700 Z", fill: "#6d597a", "stroke-width": 7}), s.gHand);   /* 12 Dec: was s.hand, which overwrote the clock's hand */
  el("path", xA({d: "M-130 -40 Q-40 -52 20 -30 Q50 -18 44 2 Q36 18 6 14 L-20 12 Q20 30 14 44 Q4 58 -40 48 Q-100 44 -130 40 Z", fill: "#e0ac69", "stroke-width": 7}), s.gHand);
  [[-6, -18], [0, 0], [-6, 18]].forEach(([x, y]) => el("path", {d: `M${x - 30} ${y} Q${x} ${y - 4} ${x + 14} ${y + 8}`, stroke: INK, "stroke-width": 4, fill: "none", "stroke-linecap": "round"}, s.gHand));   /* fingers round the paw */
  s.D = el("g", {}, st); s.bD = k22Beach(s.D); s.fD = cFamily(s.D); s.eye = chip(s.D, "👀 ONLY YOUR EYES", "#2d6a4f", {fs: SHORT ? 58 : 54}); s.safeC = chip(s.D, "✅ WATCHING THE SKY IS SAFE", "#2d6a4f", {fs: SHORT ? 58 : 46});
  s.E = el("g", {}, st); cBg(s.E, "#e0fbfc", "#a9def9"); s.cal = k22Cal(s.E); s.r13 = s.cal.ring(13); s.r14 = s.cal.ring(14); s.mis = chip(s.E, "⏰ MISSED IT THIS YEAR?", "#e85d04", {fs: SHORT ? 58 : 50}); s.l17 = g19Label(s.E, "the peak: the nights of 13 and 14 December 2026", "#7b2cbf", SHORT ? 58 : 40);
  s.F = el("g", {}, st); cBg(s.F, "#fff3c4", "#ffd166"); s.cal2 = k22Cal(s.F, "DECEMBER", "2027", 3, 31, "#7b2cbf"); s.st2 = [13, 14].map(d => { const g = el("g", {}, s.cal2); g.c = s.cal2.cells[d]; el("circle", {r: 38, fill: "#ffd60a", opacity: .6}, g); return g; });
  s.ev = chip(s.F, "🔁 BACK EVERY DECEMBER!", "#7b2cbf", {fs: SHORT ? 58 : 52});
  s.run = t => { const a = (w, f) => xW("us1", w, f), c = (w, f) => xW("safe", w, f), s1 = xSeg("us1"), sf = xSeg("safe"), bk = xSeg("back");
    const tB = a("under", .3) - .1, tC = a("nasa's", .55) - .1, tD = sf ? sf.t0 - .1 : 1e9, tE = c("missed", .45) - .1, tF = bk ? bk.t0 - .1 : c("geminids", .75) - .1;
    const tA0 = s1 ? s1.t0 : -1e9, tC0 = s1 ? tC : (xSeg("pip1") ? -1e9 : 1e9);
    xPick(t, [[s.A, TL.cues.us1 && TL.cues.us1.usa !== undefined ? -1e9 : 1e9], [s.B, tB], [s.C, tC], [s.D, tD], [s.E, tE], [s.F, tF]]);
    popAt(s.lbl, 760, 470, t, a("usa", .05) + .1); popAt(s.nasa, 760, 820, t, a("nasa", .12));
    const n = Math.round(50 * ease(ramp(t, tB + .2, a("hour", .5) + .2))); s.cnt.textContent = n < 50 ? String(n) : "about 50"; tf(s.cnt, `translate(810 ${n < 50 ? 420 : 430}) scale(${n < 50 ? 1 : .7})`);
    popAt(s.cntL, 810, 600, t, tB + .3); s.skB.forEach((g, i) => { const st0 = tB + .2 + i * .42, x0 = 100 + (i * 397) % 1500; k22StreakRun(g, t, st0, .55, x0 + 200, 0 + (i % 4) * 120, x0 - 40, 120 + (i % 4) * 120, 220, 5, .7); });
    // the backyard
    tf(s.Cg, SHORT ? "translate(760 860) scale(1.45) translate(-760 -860)" : ""); tf(s.blk, "translate(740 872)");
    [0, 1].forEach(i => { const k = (i ? 250 : 380) / 300, fx = i ? 1010 : 930, fy = 846 + i * 14, th = -78, S = Math.sin(th * Math.PI / 180), Cs = Math.cos(th * Math.PI / 180), d = 318 * k;
      tf(s.fam[i], `translate(${fx} ${fy}) rotate(${th})`); s.fam[i].walk(0); tf(s.fam[i].arm, "translate(0 -210) rotate(-20)");
      tf(s.hat[i], `translate(${fx + d * S} ${fy - d * Cs}) rotate(${th}) scale(${k})`);
      const hx = fx + 280 * k * S, hy = fy - 280 * k * Cs; [0, 1, 2].forEach(j => { const e = s.br[i * 3 + j], q = (t * .55 + j / 3 + i * .17) % 1; tf(e, `translate(${hx + 20 * k + 14 * q} ${hy - 60 * k - 90 * q}) scale(${.6 + q})`); op(e, .5 * Math.sin(q * Math.PI) * ramp(t, tC, tC + .5)); }); });
    { const n = Math.floor(Math.max(0, t - tC - .5) / 2.8), a0 = tC + .5 + n * 2.8, x0 = 200 + (n * 610) % 1200; k22StreakRun(s.skC, t, a0, .6, x0 + 240, 60 + (n % 3) * 90, x0 - 50, 220 + (n % 3) * 90, 240, 6, .8); }
    popAt(s.tips, 810, 90, t, tC + .1); const k30 = ramp(t, a("thirty", .7), a("thirty", .7) + 2.2); tf(s.clock, `translate(${SHORT ? 1180 : 1300} 330) scale(${(SHORT ? 1.25 : .8) * Math.max(0, pop(t, a("thirty", .7) - .1))})`);   /* 12 Dec: bigger in a Short */
    tf(s.hand, `rotate(${180 * k30})`); const an = Math.PI * k30, x = 80 * Math.sin(an), y = -80 * Math.cos(an); set(s.arc, "d", k30 > .001 ? `M0 0 V-80 A80 80 0 ${k30 > 1 ? 1 : 0} 1 ${x.toFixed(1)} ${y.toFixed(1)} Z` : "");
    popAt(s.ph, 1200, 760, t, a("phone", .82)); popAt(s.warm, 380, 320, t, a("warm", .95));
    // Pip's close-up, a grown-up's hand in his paw
    if (xCUrun(s.cuP, "pip1", t)) { const sg = xSeg("pip1"); tf(s.gHand, `translate(${(SHORT ? 600 : 560) - 39} ${(SHORT ? 1060 : 1000) - (SHORT ? 232 : 249)}) rotate(-8) translate(${-260 * (1 - ramp(t, sg.t0 - .3, sg.t0 + .4))} 0)`); }   /* 12 Dec: down at Pip's paw, not his cheek */
    // safe: eyes only; missed the peak; next December
    s.bD.run(t); cFamilyRun(s.fD, t, {point: tD + .4, look: true, adPoint: true, poses: ["pointing", "sit", "pointing"]}); popAt(s.safeC, 810, 110, t, c("safe", .3) - .1); popAt(s.eye, 810, 250, t, c("eyes", .6));
    popAt(s.cal, 810, 540, t, tE - .02, .82); s.cal.ringRun(s.r13, t, tE + .35); s.cal.ringRun(s.r14, t, tE + .55); popAt(s.mis, 810, 110, t, tE + .06); popAt(s.l17, 810, 848, t, tE + .7);   /* 17 Dec: clear of the captions */
    popAt(s.cal2, 810, SHORT ? 640 : 540, t, tF - .02, SHORT ? 1.45 : .82); s.st2.forEach((g, i) => tf(g, `translate(${g.c[0]} ${g.c[1]}) scale(${Math.max(0, pop(t, tF + .4 + i * .15))})`)); popAt(s.ev, 810, 110, t, tF + .2); };
  return s; })();

/* ======================================================================================================================
   TEXTBOOK LINKS (tb): the title and the book chips P4, P6 -> on "In Primary Four" one row of THINGS (the Sun, a star, a shooting star),
   each labelled the same way below: natural source of light -> on "In Primary Six" the energy row: moving dust / kinetic energy ->
   hot air / heat energy -> glowing streak / light energy. */
S.recap = (() => { const s = scene("recap", "#caffbf", "#9bf6ff"), st = xWhole(s);
  const bk = (p, txt, col) => { const g = el("g", {}, p); el("rect", xA({x: -150, y: -110, width: 300, height: 220, rx: 18, fill: col, "stroke-width": 7}), g); el("rect", {x: -150, y: -110, width: 34, height: 220, fill: "#000", opacity: .2}, g); xT(g, 16, 22, txt, 64, "#fff"); return g; };
  s.A = el("g", {}, st); cBg(s.A, "#caffbf", "#9bf6ff"); s.tA = xT(s.A, 0, 0, "📚 Textbook links!", 96, "#3a0ca3", {class: ""}); s.bks = [["P4", "#f4a261"], ["P6", "#3a86ff"]].map(([x, c]) => bk(s.A, x, c));
  s.B = el("g", {}, st); cBg(s.B, "#03071e", "#1b263b"); k22Stars(s.B, 140, 33, -200, -100, 2000, 1200); s.cB = chip(s.B, "PRIMARY 4 · LIGHT", "#f4a261", {fs: 48});
  s.pB = [el("g", {}, s.B), el("g", {}, s.B), el("g", {}, s.B)];
  g19Sun(s.pB[0], 105);   /* 12 Dec: the kit Sun (it shimmers and turns) */
  el("circle", {r: 60, fill: "#fff", opacity: .35, filter: "url(#blur)"}, s.pB[1]); k22Spark(s.pB[1], 70); el("circle", {r: 16, fill: "#fff"}, s.pB[1]);
  { const sk = k22Streak(s.pB[2]); sk.set(-200, 60, 155, 280, 12, 1); }   /* 17 Dec: the whole streak left of the key-word shelf (head at 1300, tail at 1554) */
  s.rB = [["the Sun", "sun"], ["a star", "stars"], ["a shooting star", "shooting"]].map(([n, w]) => { const g = xRows(s.B, n, "natural source of light", INK, "#e85d04", 48, 32); g.w = w; return g; });
  s.C = el("g", {}, st); cBg(s.C, "#a2d2ff", "#cdb4db"); s.cC = chip(s.C, "PRIMARY 6 · ENERGY CONVERSION", "#3a86ff", {fs: 48});
  s.rC = [["moving dust", "kinetic energy", "#3a86ff", "kinetic"], ["hot air", "heat energy", "#e85d04", "heat"], ["glowing streak", "light energy", "#f4a261", "light#3"]].map(([a, b, c, w]) => { const g = xRows(s.C, a, b, INK, c, 48, 42); g.w = w; return g; });
  s.aC = [0, 1].map(() => { const g = el("g", {}, s.C); el("path", xA({d: "M-40 -18 H10 V-40 L50 0 L10 40 V18 H-40 Z", fill: "#ffd60a", "stroke-width": 6}), g); return g; });
  s.run = t => { const a = (w, f) => xW("tb", w, f), t0 = SC.recap.t0, T1 = a("in", .2) - .1, T2 = a("in#2", .62) - .1;
    xVis(s.A, t < T1); xVis(s.B, xIn(t, T1, T2)); xVis(s.C, t >= T2);
    popAt(s.tA, 810, 260, t, t0 - .1); s.bks.forEach((b, i) => popAt(b, 600 + i * 420, 620, t, t0 + .3 + i * .25));
    popAt(s.cB, 810, 90, t, T1 + .1); const X = [270, 810, 1350];
    s.rB.forEach((g, i) => { const tw = i ? a(g.w, .3 + i * .15) : Math.min(a(g.w, .3), T1 + .35); popAt(s.pB[i], X[i], 360, t, tw - .2); popAt(g, X[i], 680, t, tw); });
    popAt(s.cC, 810, 90, t, T2 + .1); s.rC.forEach((g, i) => popAt(g, X[i], 560, t, i ? a(g.w, .7 + i * .1) - .15 : T2 + .2));   /* 12 Dec: no blank board */ s.aC.forEach((g, i) => popAt(g, (X[i] + X[i + 1]) / 2, 560, t, a(s.rC[i + 1].w, .8) - .3)); };
  return s; })();

/* ======================================================================================================================
   TRY THIS (try, tryB, tryP, tryM, try2; v2 Socratic): the kitchen; the series pupil rubs both hands fast; a clock counts 10; Basil rubs
   his paws: on "warm" red wiggly heat lines, arrowheads pointing outward -> Pip (tryP): friction: moving hands / kinetic energy -> warm
   hands / heat energy -> Momo (tryM): your hands / rubbing beside space dust / mostly squashing the air -> try2: MORE IN PRIMARY 6. */
S.try = (() => { const s = scene("try", "#fdf0d5", "#f6d7a7"), st = xWhole(s);
  s.A = el("g", {}, st); k22Kitchen(s.A); s.kA = k22Kid(s.A); s.hA = el("g", {}, s.A); s.hands = [0, 1].map(i => { const g = el("g", {}, s.hA); el("ellipse", xA({rx: 46, ry: 30, fill: "#f1c27d", "stroke-width": 6}), g); return g; });
  s.heat = k22Heat(s.A, 5, 70, 150); s.cA = chip(s.A, "🔍 TRY THIS!", "#e63946", {fs: 54}); s.clk = el("g", {}, s.A); el("circle", xA({r: 90, fill: "#fff", "stroke-width": 8}), s.clk); s.cn = xT(s.clk, 0, 30, "0", 90, "#e63946", {class: ""}); s.cs = xT(s.clk, 0, 150, "seconds", 40, INK, {class: ""});
  s.B = el("g", {}, st); cBg(s.B, "#ffd6a5", "#fdffb6"); s.cB = chip(s.B, "PRIMARY 6 · FRICTION", "#3a86ff", {fs: 50});
  s.rB = [xRows(s.B, "moving hands", "kinetic energy", INK, "#3a86ff"), xRows(s.B, "warm hands", "heat energy", INK, "#e85d04")]; s.arB = el("g", {}, s.B); el("path", xA({d: "M-60 -22 H20 V-48 L70 0 L20 48 V22 H-60 Z", fill: "#ffd60a", "stroke-width": 6}), s.arB);
  s.fr = g19Label(s.B, "friction", "#7b2cbf", 44);
  s.C = el("g", {}, st); cBg(s.C, "#e0fbfc", "#cdb4db"); s.hC = el("g", {}, s.C); [0, 1].forEach(i => el("ellipse", xA({cx: i ? 40 : -40, rx: 70, ry: 44, fill: "#f1c27d", "stroke-width": 6}), s.hC)); s.heatC = k22Heat(s.hC, 4, 70, 130);
  s.dC = el("g", {}, s.C); el("rect", {x: -260, y: -200, width: 520, height: 400, rx: 30, fill: "#03071e"}, s.dC); el("ellipse", {cx: -10, cy: 50, rx: 150, ry: 110, fill: "#f77f00", opacity: .6, filter: "url(#blur)"}, s.dC);
  el("path", {d: "M-120 90 Q-10 -30 100 90 Q-10 40 -120 90 Z", fill: "#ffd60a", opacity: .9}, s.dC); k22Grain(s.dC, 34, 4); s.rC = [xRows(s.C, "your hands", "rubbing", INK, "#e85d04"), xRows(s.C, "space dust", "mostly squashing the air", INK, "#7b2cbf")];
  s.pz = el("g", {}, s.A); el("path", xA({d: "M-40 70 L30 150 L40 60 Z", fill: "#fff", "stroke-width": 6}), s.pz); el("circle", xA({r: 118, fill: "#fff", "stroke-width": 7}), s.pz);   /* 17 Dec: Basil's paws, zoomed */
  { const c = xClip(s.pz, ["circle", {r: 112}]); el("rect", {x: -120, y: -120, width: 240, height: 240, fill: "#e0fbfc"}, c); s.pzP = [0, 1].map(i => { const g = el("g", {}, c);
      el("ellipse", xA({rx: 58, ry: 36, fill: i ? "#2a9d8f" : "#40b3a2", "stroke-width": 6}), g); [-30, -10, 10, 30].forEach(x => el("circle", {cx: x, cy: i ? 30 : -30, r: 7, fill: "#e9f5db", stroke: INK, "stroke-width": 3}, g));
      el("ellipse", {cx: -14, cy: i ? 6 : -6, rx: 16, ry: 9, fill: "#1d7a6e", opacity: .7}, g); return g; });
    s.pzM = [-1, 1].map(k => el("path", {d: `M${k * 96} -30 Q${k * 108} 0 ${k * 96} 30`, stroke: INK, "stroke-width": 5, fill: "none", "stroke-linecap": "round"}, c)); s.pzH = k22Heat(c, 3, 40, 70); }
  s.pzL = g19Label(s.A, "🦎 Basil's paws", "#2a9d8f", 30);
  s.bA = xBud(s.A, "basil"); s.pB2 = xBud(s.B, "pip"); s.mC = xBud(s.C, "momo"); s.p6 = chip(s.C, "📚 MORE IN PRIMARY 6", "#3a86ff", {fs: 46});
  s.run = t => { const a = (w, f) => xW("try", w, f), t0 = SC.try.t0, sP = xSeg("tryP"), sM = xSeg("tryM"), tB = sP ? sP.t0 - .1 : 1e9, tC = sM ? sM.t0 - .1 : 1e9;
    const p = (w, f) => xW("tryP", w, f), m = (w, f) => xW("tryM", w, f), tW = xW("tryB", "warm", .7);
    const tRb = a("rub", .1), rbOn = ramp(t, tRb, tRb + .3) * (1 - ramp(t, tB - .4, tB)), rb = Math.sin(t * 22);   /* 17 Dec: Basil rubs his paws too (his body shakes with it) */
    xShow(s.bA, 1060, 1000, 380, xGest("basil", "tryB", t, ["surprised", "cheer"], {pre: .2, post: .6}), t, {flip: true, rot: 2.2 * rb * rbOn}); op(s.bA, ramp(t, t0 + .3, t0 + .6));
    popAt(s.pz, 1010, 500, t, tRb + .2); op(s.pz, ramp(t, tRb + .15, tRb + .3) * (1 - ramp(t, tB - .4, tB))); s.pzP.forEach((g, i) => tf(g, `translate(${f1((i ? -1 : 1) * 16 * rb)} ${i ? 22 : -22}) rotate(${i ? 6 : -6})`));
    s.pzM.forEach((e, i) => op(e, .3 + .7 * Math.abs(Math.sin(t * 11 + i)))); tf(s.pzH, `translate(0 -70) scale(${(.5 * Math.max(0, pop(t, tW))).toFixed(3)})`); s.pzH.L.forEach((l, i) => op(l, .8 + .2 * Math.sin(t * 6 + i)));
    popAt(s.pzL, 715, 440, t, tRb + .5); op(s.pzL, ramp(t, tRb + .45, tRb + .6) * (1 - ramp(t, tB - .4, tB)));
    xShow(s.pB2, 1570, 990, 320, xGest("pip", "tryP", t, "pointing", {post: .6}), t, {flip: true}); xShow(s.mC, 1570, 990, 300, xGest("momo", "tryM", t, "pointing", {post: .6}), t, {flip: true});   /* 17 Dec: beside the cards, clear of the captions */
    popAt(s.p6, 810, 110, t, xW("try2", "six", .75));
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    tf(s.kA, "translate(700 1000) scale(1.0)"); k22KidPose(s.kA, "stand", t); const rub = t > a("rub", .1) ? Math.sin(t * 22) : 0;   /* 12 Dec: both arms bent forward, the hands meet in front of the chest and rub */
    const up = ramp(t, a("rub", .1) - .2, a("rub", .1) + .2); tf(s.kA.K.armN, `translate(10 -300) rotate(${-(58 + 8 * rub) * up})`); tf(s.kA.K.armF, `translate(-6 -300) rotate(${-(50 - 8 * rub) * up})`); op(s.hA, 0);
    tf(s.heat, `translate(815 760) scale(${.6 * Math.max(0, pop(t, tW))})`); popAt(s.cA, 810, 110, t, t0 + .05);
    const n = Math.min(10, Math.floor(10 * ramp(t, a("ten", .3), tB - .3) + .001)); s.cn.textContent = String(n); s.cs.textContent = n === 1 ? "second" : "seconds"; popAt(s.clk, 1330, 520, t, a("ten", .3) - .1);
    popAt(s.cB, 810, 110, t, tB + .1); popAt(s.rB[0], 440, 500, t, p("kinetic", .6)); popAt(s.arB, 810, 500, t, p("heat", .85)); popAt(s.rB[1], 1180, 500, t, p("heat", .85) + .15); popAt(s.fr, 810, 380, t, p("friction", .2) + .2);
    tf(s.hC, `translate(420 380) scale(${Math.max(0, pop(t, tC + .05))})`); tf(s.hC.childNodes[0], `translate(${10 * Math.sin(t * 22)} 0)`); popAt(s.dC, 1100, 380, t, m("space", .2), .85); op(s.dC.childNodes[1], .5 + .15 * Math.sin(t * 7)); op(s.dC.childNodes[2], .8 + .15 * Math.sin(t * 11));
    popAt(s.rC[0], 420, 740, t, tC + .2); popAt(s.rC[1], 1100, 740, t, m("squashing", .6) - .3); };
  return s; })();

/* ======================================================================================================================
   THINK ABOUT IT (think): the title over a snowy lake -> on "lakes freeze" the frozen lake from the side: the ice on top, the water below
   -> on "fish" a fish swimming under the ice -> on "Why does ice float?" "?" and "Answer next time!". */
S.think = (() => { const s = scene("think", "#3a0ca3", "#7209b7"), st = xWhole(s);
  s.A = el("g", {}, st); cBg(s.A, "#3a0ca3", "#7209b7"); s.title = xT(s.A, 0, 0, "🤔 Think about it!", 110, "#ffe14d"); s.snow = []; seed = 3; for (let i = 0; i < 40; i++) s.snow.push({e: el("circle", {r: 4 + rnd() * 6, fill: "#fff", opacity: .8}, s.A), x: -150 + rnd() * 1900, p: rnd()});
  s.B = el("g", {}, st); s.camB = el("g", {}, s.B); s.lake = k22Lake(s.camB); s.lI = g19Label(s.camB, "ice", "#0077b6", 46); s.lW = g19Label(s.camB, "water", "#0077b6", 46);
  s.snB = []; seed = 4; for (let i = 0; i < 36; i++) s.snB.push({e: el("circle", {r: 4 + rnd() * 6, fill: "#fff", opacity: .85}, s.B), x: -150 + rnd() * 1900, p: rnd()});   /* 12 Dec: snow keeps falling */
  s.q = cQ(s.B, 220); s.ans = chip(s.B, "💡 Answer next time!", "#f72585", {fs: 52}); s.ql = chip(s.B, "🧊 Why does ice float?", "#3a0ca3", {fs: 56});
  s.run = t => { const a = (w, f) => xW("think", w, f), t0 = SC.think.t0, tB = a("lakes", .25) - .1;
    xVis(s.A, t < tB); xVis(s.B, t >= tB); popAt(s.title, 810, 480, t, t0 - .2);
    s.snow.forEach(o => { const q = (t * .25 + o.p) % 1; tf(o.e, `translate(${o.x + 30 * Math.sin(t + o.p * 6)} ${-80 + q * 1150})`); });
    popAt(s.lI, 430, 400, t, a("ice", .45)); popAt(s.lW, 1180, 640, t, a("fish", .55) - .3);   /* 12 Dec: inside the frame when the camera moves in; "ice" clear of the KEY WORDS shelf */
    s.snB.forEach(o => { const q = (t * .2 + o.p) % 1; tf(o.e, `translate(${o.x + 30 * Math.sin(t + o.p * 6)} ${-80 + q * 1150})`); });
    { const k = .45 + .55 * ease(ramp(t, tB, tB + 7)); tf(s.lake.ice, `translate(0 440) scale(1 ${k.toFixed(3)}) translate(0 -440)`); }
    const fx = 500 + ((t - tB) * 90) % 700; tf(s.lake.fish, `translate(${fx} ${700 + 20 * Math.sin(t * 2)}) scale(${Math.max(0, pop(t, a("fish", .55) - .1))})`);
    const kz = ease(ramp(t, a("why", .7) - .2, a("why", .7) + .8)); tf(s.camB, `translate(810 470) scale(${lerp(1, 1.5, kz)}) translate(${-lerp(810, 810, kz)} ${-lerp(470, 560, kz)})`); cQRun(s.q, 1180, 300, t, a("why", .7)); popAt(s.ql, 810, 120, t, a("why", .7)); op(s.ql, 1 - ramp(t, a("answer", .9) - .1, a("answer", .9) + .2)); popAt(s.ans, 810, 120, t, a("answer", .9)); };
  return s; })();

/* ======================================================================================================================
   CLOSE: "So remember." Back to the opening image: East Coast Park at night, the family and the three buddies on the mat; one silent
   yellow streak; everyone points -> on "It's a speck" the three rows (CFG.close) pop on Heart's words. */
S.close = (() => { const s = scene("close", NIGHT1, NIGHT2), st = xWhole(s), CL = CFG.close || {rows: []};
  s.A = el("g", {}, st); s.bA = k22Beach(s.A); s.skA = k22Streak(s.A); s.fA = cFamily(s.A); s.rem = chip(s.A, "🧠 So remember!", "#3a0ca3", {fs: 60});
  s.C = el("g", {}, st); cBg(s.C, "#0c1a44", "#3a0ca3"); k22Stars(s.C, 160, 34, -200, -100, 2000, 1200); el("rect", xA({x: -60, y: 160, width: 1420, height: 680, rx: 50, fill: "#fffaf0", "stroke-width": 9}), s.C);   /* 17 Dec: ends 70 px left of the key-word shelf */
  s.rows = CL.rows.map(r => { const g = el("g", {}, s.C); el("circle", xA({r: 70, fill: r[4]}), g); emo(g, 0, 0, 80, r[0]); xT(g, 110, 22, r[1], 72, r[4], {class: "", "text-anchor": "start"}); g.w = r[2]; return g; });
  s.run = t => { const a = (w, f) => xW("close", w, f), t0 = SC.close.t0, tC = a("it's", .4) - .1;
    xVis(s.A, t < tC); xVis(s.C, t >= tC);
    s.bA.run(t); k22StreakRun(s.skA, t, t0 + .5, 1.0, 1500, 80, 820, 330, 460, 8, 1.2);
    cFamilyRun(s.fA, t, {point: t0 + 1.0, look: true, adPoint: true, poses: t > t0 + 1.0 ? ["surprised", "surprised", "pointing"] : ["sit", "sit", "sit"]}); popAt(s.rem, 810, 110, t, t0 + .1);
    s.rows.forEach((g, i) => popAt(g, 210, 300 + i * 220, t, i ? a(g.w, .5 + i * .15) - .1 : tC + .15)); };   /* 12 Dec: no blank card */
  return s; })();

/* Shorts: "Watch the full episode": the night beach, the buddies pointing at a streak, the episode card */
S.watchS = (() => { const s = scene("watchS", NIGHT1, NIGHT2), st = xWhole(s);
  s.bch = k22Beach(st); s.sk = k22Streak(st); s.f = cFamily(st); s.c = chip(st, "▶ TheOneApp, Explored · EP 22", "#f72585", {fs: SHORT ? 60 : 52});
  s.run = t => { const t0 = SC.watchS.t0; s.bch.run(t); k22StreakRun(s.sk, t, t0 + .1, 1.0, 1400, -200, 800, 200, 460, 8, 1.2);
    cFamilyRun(s.f, t, {point: t0 + .4, look: true, adPoint: true, poses: ["pointing", "cheer", "pointing"]}); popAt(s.c, 760, SHORT ? 200 : 120, t, t0 + .2); };
  return s; })();

/* "NOW YOU KNOW!": Pip, Momo and Basil say it with Heart (their mouths move with her line), then cheer as the confetti flies (as EP20). */
(function () { const N = S.nyk; if (!N) return; const g = el("g", {}, N.stage); N.buds = ["pip", "momo", "basil"].map(w => xBud(g, w));
  const R0 = N.run; N.run = t => { R0(t); const sg = xSeg("nyk"); if (!sg) return; const t1 = sg.t1 + .1;
    xTalk.all = true; const X = SHORT ? [250, 600, 950] : [140, 600, 1060], Y = SHORT ? 1150 : 1000, H = SHORT ? 330 : 300;
    N.buds.forEach((b, i) => { const k = Math.max(0, pop(t, sg.t0 - .5 + i * .06, .4)); xShow(b, X[i], Y + (t > t1 ? -30 * Math.abs(Math.sin((t - t1) * 6 + i)) : 0), H * k + .01, t <= t1 ? "sit" : "cheer", t, {}); });
    xTalk.all = false; }; })();

/* LIKE AND SUBSCRIBE: copied unchanged from ep20/scenes2.js (the series' end beat: LIKE above Pip, the bell above Momo, SUBSCRIBE above Basil). */
const xStar = (p, r, col) => el("path", {d: `M0 ${-r} Q${r * .16} ${-r * .16} ${r} 0 Q${r * .16} ${r * .16} 0 ${r} Q${-r * .16} ${r * .16} ${-r} 0 Q${-r * .16} ${-r * .16} 0 ${-r} Z`, fill: col, stroke: INK, "stroke-width": 3}, p);
S.subx = (() => { const s = scene("subx", "#0F6E8C", "#0F6E8C"), st = xWhole(s);
  xBg(st, "#0F6E8C"); s.rays = el("g", {opacity: .28}, st); for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7; el("path", {d: `M0 0 L${1900 * Math.cos(a)} ${1900 * Math.sin(a)} L${1900 * Math.cos(a + .14)} ${1900 * Math.sin(a + .14)} Z`, fill: "#ffd34d"}, s.rays); }
  const X = [330, 810, 1290], IY = 280, FY = 1000, BH = SHORT ? 440 : 360;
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
