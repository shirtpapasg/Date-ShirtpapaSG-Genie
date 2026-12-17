/* ep23/scenes2.js: TheOneApp, Explored EP23: around the world (Kashmir, Minnesota, Singapore), the textbook links, try this, think about
   it, the close, the Shorts' "watch the full episode", and the end beats (Now you know, like and subscribe, copied from ep20/scenes2.js).
   Maps: Natural Earth (public domain) via ep23/geo23.py; no international borders are drawn anywhere near Kashmir (rule 4).
   Rule 3: the adults on the ice are calm and far from the children; the buddies never stand on the ice. */

// a white card with one or more lines of text (centred)
function eCard(p, lines, o = {}) { const g = el("g", {}, p), fs = o.fs || 50, w = o.w || Math.max(...lines.map(l => l.length)) * fs * .55 + 90, h = lines.length * fs * 1.3 + 60;
  el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: 34, fill: o.fill || "#fff", stroke: o.stroke || INK, "stroke-width": 8, filter: "url(#sh)"}), g);
  lines.forEach((l, i) => xT(g, 0, -h / 2 + 30 + fs * 1.3 * (i + .5) + fs * .34, l, (o.fss || [])[i] || fs, (o.cols || [])[i] || INK, {class: ""})); g.w = w; g.h = h; return g; }
const eCam = (g, cx, cy, k) => tf(g, `translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})`);
xFIT.worldIN = [810, 470, .66]; xFIT.worldUS = [810, 470, .66]; xFIT.worldSG = [810, 470, .66];

/* ======================================================================================================================
   AROUND THE WORLD: KASHMIR, INDIA (w1): the real land of South Asia with the Himalaya shaded (no borders), a pin on Dal Lake, Srinagar;
   the camera moves in -> on "Chillai Kalan" Dal Lake in deep winter, thin ice between the houseboats, a shikara pushing through; the card
   "CHILLAI KALAN · FROM 21 DECEMBER · 40 DAYS", then "JANUARY 2024: HOUSEBOATS PUSHED THROUGH THIN ICE" -> on "January" a colder dawn,
   more of the lake frozen: "📅 JANUARY 2026" and "🧊 parts of Dal Lake froze". */
S.worldIN = (() => { const s = scene("worldIN", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO23.IN;
  s.A = el("g", {}, st); s.cam = el("g", {}, s.A); g19Map(s.cam, M, {land: "#d8f3dc", sea: "#48cae4"}); el("path", {d: M.hills, fill: "#b08968", opacity: .55, stroke: "#7f5539", "stroke-width": 2}, s.cam);
  s.pin = g19Pin(s.cam); s.hl = g19Label(s.cam, "⛰️ the Himalaya", "#7f5539", 34); s.lbl = g19Label(s.A, "📍 DAL LAKE, SRINAGAR, KASHMIR", "#e85d04", 46); s.cI = chip(s.A, "INDIA", "#e85d04", {fs: 50});
  s.B = el("g", {}, st); s.dB = kDal(s.B, {sky: ["#adb5bd", "#e9ecef"], snow: 1, ice: .75, w1: "#7fa6bd", w2: "#3f6e8a"});
  // fix 12 Dec: the "houseboats pushed through thin ice" card sat over open water: a thin, cracked sheet of ice now covers the lake
  s.sheet = el("g", {}, s.dB); el("rect", {x: -700, y: 560, width: 3300, height: 800, fill: "#eef7ff", opacity: .55}, s.sheet); seed = 31;
  for (let i = 0; i < 16; i++) { let x = -150 + rnd() * 1900, y = 580 + rnd() * 380, d = `M${x.toFixed(0)} ${y.toFixed(0)}`; for (let k = 0; k < 4; k++) { x += 40 + rnd() * 70; y += (rnd() - .5) * 50; d += ` L${x.toFixed(0)} ${y.toFixed(0)}`; }
    el("path", {d, stroke: "#9fbfd3", "stroke-width": 3, fill: "none", "stroke-linecap": "round"}, s.sheet); }
  s.chan = el("rect", {x: -700, y: 682, height: 50, width: 0, fill: "#3f6e8a", opacity: .9}, s.dB); s.chunks = [];
  for (let i = 0; i < 12; i++) s.chunks.push(el("path", {d: `M0 0 l${18 + (i % 3) * 8} -6 l10 12 l-${20 + (i % 2) * 8} 8 Z`, fill: "#f1faff", stroke: "#9fbfd3", "stroke-width": 2}, s.dB));
  s.shB = kShikara(s.B, .9);
  s.ck = eCard(s.B, ["❄️ CHILLAI KALAN", "from 21 December · 40 days"], {fs: 48, cols: ["#0077b6", INK]}); s.c24 = chip(s.B, "THE HARSHEST 40 DAYS OF WINTER", "#6d597a", {fs: 40});
  s.C = el("g", {}, st); s.dC = kDal(s.C, {sky: ["#f4a261", "#fde2c3"], sun: true, snow: 1, ice: 1, w1: "#a9c7d8", w2: "#6b93ab"}); s.iceC = el("rect", {x: -700, y: 520, width: 3300, height: 900, fill: "#eef7ff", opacity: .45}, s.C);
  s.c26 = chip(s.C, "❄️ JANUARY 2026", "#e85d04", {fs: 56}); s.frz = g19Label(s.C, "🧊 parts of Dal Lake froze", "#0077b6", 50);
  s.run = t => { const a = (w, f) => xW("w1", w, f), t0 = SC.worldIN.t0, tB = a("chillai", .2) - .1, tC = a("january", .6) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    const z = lerp(1, 2.1, ease(ramp(t, t0 + .4, tB))); eCam(s.cam, M.dal[0], M.dal[1], z); tf(s.cam, `translate(${(810 - M.dal[0]) * ease(ramp(t, t0 + .4, tB))} ${(470 - M.dal[1]) * ease(ramp(t, t0 + .4, tB))}) ` + s.cam.getAttribute("transform"));
    g19PinRun(s.pin, M.dal[0], M.dal[1], t, t0 + .1, 1.1 / z); popAt(s.hl, M.himal[0], M.himal[1], t, t0 + .4, 1 / z); op(s.hl, t < t0 + 1.2 ? 1 : 0);
    popAt(s.cI, 810, 740, t, a("india", .15)); popAt(s.lbl, 810, 150, t, a("kashmir", .1) + .1);
    const bx = lerp(420, 700, ramp(t, tB, tC)), dx = -30 * ramp(t, tB, tC); tf(s.dB, `translate(${dx} 0)`); tf(s.shB, `translate(${bx} 700) scale(-1 1)`); if (s.shB.oar) tf(s.shB.oar, `rotate(${22 * Math.sin(t * 2.2)} 209.5 -51)`);
    set(s.chan, "width", Math.max(0, bx - dx + 700 + 230)); s.chunks.forEach((e, i) => { const cx = (i < 6 ? -260 + i * ((bx - dx + 40) / 6) : bx - dx + 236 + (i - 6) * 12), up = i % 2 ? -1 : 1;
      tf(e, `translate(${cx} ${707 + up * 22 + 3 * Math.sin(t * 2 + i)}) rotate(${10 * Math.sin(t * 1.3 + i)})`); });
    popAt(s.ck, 810, 190, t, tB + .15, .95); popAt(s.c24, 810, 345, t, a("harshest", .3));
    eCam(s.dC, 810, 600, 1 + .05 * ramp(t, tC, tC + 4)); popAt(s.c26, 810, 160, t, tC + .1); popAt(s.frz, 810, 760, t, a("parts", .85)); };
  return s; })();

/* ======================================================================================================================
   AROUND THE WORLD: MINNESOTA, USA (w2, basil3, pip2, w3): the US map, Minnesota lit, its lakes; the camera moves in; the tally "10,000
   lakes?" -> "11,842 ✓ (lakes of 10+ acres)" -> on "winter" a frozen lake with small shelters and adults fishing at small holes -> on
   "holes" a cut-away: the ice lid, a hole, the fish resting near the bottom -> Basil's close-up (skates) -> Pip's close-up with the safety card
   -> w3 the Minnesota DNR card. */
S.worldUS = (() => { const s = scene("worldUS", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO23.US;
  s.A = el("g", {}, st); s.cam = el("g", {}, s.A); g19Map(s.cam, M, {main: "mn", mainCol: "#ffd166", land: "#d8f3dc", lines: "states"}); el("path", {d: M.mnLakes, fill: "#0077b6", stroke: INK, "stroke-width": .8}, s.cam);
  s.pin = g19Pin(s.cam); s.lbl = g19Label(s.A, "📍 MINNESOTA, USA", "#3a86ff", 54);
  s.t1 = chip(s.A, "“Land of 10,000 Lakes”?", "#6d597a", {fs: 48}); s.t2 = eCard(s.A, ["11,842 lakes ✓", "(lakes bigger than 10 acres)"], {fs: 52, fss: [64, 36], cols: ["#2d6a4f", "#6d597a"]});
  s.B = el("g", {}, st); kSnowLake(s.B); s.sh = [[-20, "#e63946"], [360, "#3a86ff"], [1320, "#ffb703"], [1640, "#2a9d8f"]].map(([x, c], i) => { const h = kShelter(s.B, c, .7); tf(h, `translate(${x} ${610 + (i % 2) * 20})`); return h; });
  s.fB = [[640, "#e76f51"], [980, "#457b9d"]].map(([x, c]) => { const f = kFisher(s.B, {col: c, h: 280}); f.x = x; return f; }); s.cB = chip(s.B, "❄️ FROZEN OVER", "#0077b6", {fs: 50});
  s.C = el("g", {}, st); s.L = kLakeX(s.C, {sky1: "#a2d2ff", sky2: "#e0f2ff", snow: true, lidH: 90}); s.L.lidK(1); s.fC = kFisher(s.C, {col: "#e76f51", h: 220, hole: false, depth: 160});
  s.hole = el("rect", {x: 0, y: 358, width: 50, height: 88, fill: "#3f6e8a", stroke: INK, "stroke-width": 4}, s.L.clip); el("ellipse", {cx: 870, cy: 360, rx: 36, ry: 9, fill: "#14213d", stroke: INK, "stroke-width": 3}, s.C);
  s.thk = el("g", {}, s.C); el("path", {d: "M1190 358 H1215 V446 H1190", stroke: INK, "stroke-width": 7, fill: "none", "stroke-linejoin": "round"}, s.thk); s.thkL = g19Label(s.thk, "THICK ICE", "#0077b6", 44); tf(s.thkL, "translate(1345 418)");
  s.augL = g19Label(s.C, "a hole drilled through", INK, 36);
  s.fish = [[700, 860, .34, 1], [1000, 880, .3, -1]].map(([x, y, k, f]) => { const c = kCarp(s.L.inside, 1, {c1: "#8d99ae", c2: "#4a5759"}); Object.assign(c, {x, y, k, f}); return c; });
  s.rest = g19Label(s.C, "🐟 resting near the bottom", "#0077b6", 44);
  s.cuB = xCU(st, "basil", "#a2d2ff", "#e0f2ff", d => { const g = el("g", {}, d); kSnowLake(g); s.sk = el("g", {}, g); emo(s.sk, 0, 0, 200, "⛸️"); });
  s.cuP = xCU(st, "pip", "#ffe8c2", "#ffd6a5", d => { const g = el("g", {}, d); s.safe = eCard(g, ["⚠️ Never go on ice", "without a grown-up", "who has checked it."], {fs: 54, w: 760, stroke: "#e63946", cols: ["#c1121f", INK, INK]}); tf(s.safe, SHORT ? "translate(1220 400)" : "translate(1030 560)"); });
  s.D = el("g", {}, st); s.dD = el("g", {}, s.D); kSnowLake(s.dD); s.fD = kFisher(s.dD, {col: "#2a9d8f", h: 300}); tf(s.fD, "translate(1500 760) scale(-1 1)");
  s.dnr = eCard(s.D, ["“There is no such thing as", "100 percent safe ice.”", "Minnesota DNR"], {fs: 60, fss: [60, 60, 40], cols: [INK, "#c1121f", "#457b9d"]});
  s.run = t => { const a = (w, f) => xW("w2", w, f), d = (w, f) => xW("w3", w, f), t0 = SC.worldUS.t0, tB = a("winter", .7) - .1, tC = a("holes", .9) - .1, sb = xSeg("basil3"), s3 = xSeg("w3"),
      tE = sb ? sb.t0 - .3 : 1e9, tD = s3 ? s3.t0 - .3 : 1e9;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tE)); xVis(s.D, t >= tD);
    const tZ = xHas("w2", "land") ? a("land", .3) : a("usa", .25) + .2, zk = ease(ramp(t, tZ, tZ + 1.4)); eCam(s.cam, M.mnc[0], M.mnc[1], lerp(1, 2.4, zk)); tf(s.cam, `translate(${(980 - M.mnc[0]) * zk} ${(560 - M.mnc[1]) * zk}) ` + s.cam.getAttribute("transform"));
    g19PinRun(s.pin, M.mnc[0], M.mnc[1], t, a("minnesota", .2), 1 / lerp(1, 2.4, zk)); popAt(s.lbl, 810, 110, t, a("minnesota", .2) + .1);
    if (xHas("w2", "ten")) { popAt(s.t1, 330, 330, t, a("ten", .4)); op(s.t1, t < a("eleven", .6) ? ramp(t, a("ten", .4), a("ten", .4) + .1) : .35); } else op(s.t1, 0); popAt(s.t2, 330, xHas("w2", "ten") ? 560 : 450, t, a("eleven", .6), .85);
    s.fB.forEach((f, i) => { tf(f, `translate(${f.x} ${780 + i * 30})`); f.run(t, i * 1.7); }); popAt(s.cB, 810, 120, t, tB + .1); eCam(s.B, 810, 700, 1 + .05 * ramp(t, tB, tC));
    tf(s.fC, "translate(700 358)"); s.fC.run(t, .5); set(s.hole, "x", 845); popAt(s.thk, 0, 0, t, tC + .3); popAt(s.augL, 590, 505, t, tC + .7); s.fish.forEach((c, i) => { tf(c, `translate(${c.x + 8 * Math.sin(t * .4 + i)} ${c.y + 4 * Math.sin(t * .5 + i)}) scale(${c.f * c.k} ${c.k})`); c.swim(t, .25); }); popAt(s.rest, 850, 620, t, tC + .5);
    if (xCUrun(s.cuB, "basil3", t)) tf(s.sk, `translate(1250 ${420 + 20 * Math.sin(t * 5)}) rotate(${10 * Math.sin(t * 4)})`);
    if (xCUrun(s.cuP, "pip2", t)) tf(s.safe, `translate(${SHORT ? 1220 : 1030} ${SHORT ? 400 : 560}) scale(${.9 * Math.max(0, pop(t, xW("pip2", "only", .4) - .1))})`);
    eCam(s.dD, 810, 600, 1 + .06 * ramp(t, tD, tD + 7)); s.fD.run(t, 2.2); popAt(s.dnr, 810, 380, t, (xHas("w3", "says") ? d("says", .55) : d("no", .3)) - .1, .95); };
  return s; })();

/* ======================================================================================================================
   AROUND THE WORLD: SINGAPORE (w4): the map of Singapore, pins on Paya Lebar and MacRitchie Reservoir -> on "coldest" a thermometer: the
   lowest ever, 19.0 °C, with 0 °C far below -> on "reservoirs" MacRitchie in the sun -> on "Here" back to the iced Milo at the hawker centre. */
S.worldSG = (() => { const s = scene("worldSG", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO23.SG;
  s.A = el("g", {}, st); g19Map(s.A, M, {land: "#95d5b2"}); s.pP = g19Pin(s.A); s.pM = g19Pin(s.A, "#3a86ff"); s.lP = g19Label(s.A, "Paya Lebar", INK, 40); s.lM = g19Label(s.A, "MacRitchie Reservoir", INK, 40);
  s.lbl = g19Label(s.A, "📍 SINGAPORE", "#e63946", 56);
  s.B = el("g", {}, st); kBg(s.B, "#fff3c4", "#ffd6a5"); s.th = g19Thermo(s.B, 640); s.th.at(19);
  s.low = eCard(s.B, ["LOWEST EVER: 19.0 °C", "Paya Lebar · 14 Feb 1989 (MSS)"], {fs: 56, fss: [64, 40], cols: ["#e63946", "#457b9d"]}); s.zero = g19Label(s.B, "❄️ water freezes at 0 °C: far below!", "#0077b6", 40);
  s.C = el("g", {}, st); s.rv = kReservoir(s.C); s.cC = chip(s.C, "☀️ MACRITCHIE RESERVOIR", "#2d6a4f", {fs: 50}); s.nf = g19Label(s.C, "never frozen", "#e85d04", 50);
  s.D = el("g", {}, st); s.cam = el("g", {}, s.D); s.hk = kHawker(s.cam); s.gl = kGlass(s.cam); tf(s.gl, "translate(810 760)"); s.dr = g19Label(s.D, "🧊 the ice that floats: in your drink!", "#0077b6", 48);
  s.run = t => { const a = (w, f) => xW("w4", w, f), t0 = SC.worldSG.t0, tB = a("coldest", .3) - .1, tC = a("reservoirs", .55) - .1, tD = a("here#2", .8) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    popAt(s.lbl, 810, 140, t, t0 + .1); g19PinRun(s.pP, M.pl[0], M.pl[1], t, t0 + .4); g19PinRun(s.pM, M.mac[0], M.mac[1], t, t0 + .7);
    popAt(s.lP, M.pl[0] + 60, M.pl[1] - 120, t, t0 + .5); popAt(s.lM, M.mac[0] - 60, M.mac[1] + 70, t, t0 + .8);
    tf(s.th, "translate(420 850)"); s.th.at(19 * ease(ramp(t, tB + .2, a("nineteen", .5) + .3)) + 30 * (1 - ease(ramp(t, tB + .2, a("nineteen", .5) + .3))));
    popAt(s.low, 1050, 330, t, a("nineteen", .5), .95); popAt(s.zero, 1000, 560 + 0, t, a("degrees", .6) + .3);
    tf(s.rv.sun, `translate(1180 320) rotate(${t * 12})`); popAt(s.cC, 810, 110, t, tC + .1); popAt(s.nf, 810, 640, t, a("never", .7));
    eCam(s.cam, 810, 560, lerp(1.2, 1.6, ease(ramp(t, tD, tD + 2)))); s.hk.zoom(lerp(1.2, 1.6, ease(ramp(t, tD, tD + 2))) - .05); s.gl.float(1, t, 1e9); popAt(s.dr, 810, 140, t, a("drink", .95) - .4); };
  return s; })();

/* ======================================================================================================================
   TEXTBOOK LINKS (tb): the title with P3, P4, P5 and a separate "⭐ BONUS: DENSITY" chip -> P3 (float or sink): wooden spoon · metal spoon
   · ice cube / float · sink · float -> P4 (states): ice · water · water vapour / solid · liquid · gas; matter has mass and occupies space ->
   P4 (heat): metal ball · water / contracts · expands when it freezes -> P5: water -> ice at 0 °C. Each row holds one kind of label. */
S.recap = (() => { const s = scene("recap", "#caffbf", "#9bf6ff"), st = xWhole(s);
  const bk = (p, txt, col) => { const g = el("g", {}, p); el("rect", xA({x: -150, y: -110, width: 300, height: 220, rx: 18, fill: col, "stroke-width": 7}), g); el("rect", {x: -150, y: -110, width: 34, height: 220, fill: "#000", opacity: .2}, g); xT(g, 16, 22, txt, 64, "#fff"); return g; };
  const board = (p) => { el("rect", xA({x: 60, y: 200, width: 1300, height: 720, rx: 40, fill: "#fffaf0", "stroke-width": 9}), p); };
  const wSpoon = p => { const g = el("g", {}, p); el("path", xA({d: "M-150 -8 L60 -6 Q90 -26 130 -22 Q170 -16 168 0 Q170 16 130 22 Q90 26 60 6 L-150 8 Q-160 0 -150 -8 Z", fill: "#c68b59", "stroke-width": 5}), g); return g; };
  const drop = (p, col = "#4cc9f0") => { const g = el("g", {}, p); el("path", xA({d: "M0 -90 Q60 -10 60 20 A60 60 0 0 1 -60 20 Q-60 -10 0 -90 Z", fill: col, "stroke-width": 6}), g); el("circle", {cx: -22, cy: 10, r: 12, fill: "#fff", opacity: .7}, g); return g; };
  const vap = p => { const g = el("g", {}, p); [-50, 0, 50].forEach(x => el("path", {d: `M${x} 60 q-30 -30 0 -60 t0 -60`, stroke: "#8d99ae", "stroke-width": 14, fill: "none", "stroke-linecap": "round"}, g)); return g; };
  const ball = p => { const g = el("g", {}, p); el("circle", xA({r: 70, fill: xGrad([[0, "#dee2e6"], [1, "#6c757d"]]), "stroke-width": 6}), g); el("circle", {cx: -24, cy: -24, r: 16, fill: "#fff", opacity: .7}, g); return g; };
  const col3 = (p, pics, r1, r2, c2) => pics.map((f, i) => { const g = el("g", {}, p), x = 310 + i * 400; const pic = f(g); tf(pic, `translate(${x} 400)`);
    g.n = xT(g, x, 580, r1[i], 50, INK, {class: ""}); g.v = xT(g, x, 690, r2[i], 54, c2[i], {class: ""}); return g; });
  s.A = el("g", {}, st); kBg(s.A, "#caffbf", "#9bf6ff"); s.tA = xT(s.A, 0, 0, "📚 Textbook links!", 96, "#3a0ca3", {class: ""});
  s.bks = [["P3", "#e76f51"], ["P4", "#f4a261"], ["P5", "#2a9d8f"]].map(([x, c]) => bk(s.A, x, c)); s.bon = chip(s.A, "⭐ BONUS: DENSITY", "#7b2cbf", {fs: 50});
  s.B = el("g", {}, st); kBg(s.B, "#a2d2ff", "#6fa8dc"); board(s.B); s.cB = chip(s.B, "PRIMARY 3", "#e76f51", {fs: 48});
  s.rB = col3(s.B, [wSpoon, p => kSpoon(p, 1), p => kCube(p, 130)], ["wooden spoon", "metal spoon", "ice cube"], ["float", "sink", "float"], ["#2d6a4f", "#c1121f", "#2d6a4f"]);
  s.C = el("g", {}, st); kBg(s.C, "#ffd6a5", "#fdffb6"); board(s.C); s.cC = chip(s.C, "PRIMARY 4", "#f4a261", {fs: 48});
  s.rC = col3(s.C, [p => kCube(p, 130), p => drop(p), vap], ["ice", "water", "water vapour"], ["solid", "liquid", "gas"], ["#457b9d", "#0077b6", "#6c757d"]);
  s.mass = chip(s.C, "matter: has MASS · occupies SPACE", "#3a0ca3", {fs: 44});
  s.D = el("g", {}, st); kBg(s.D, "#ffd6a5", "#ffadad"); board(s.D); s.cD = chip(s.D, "PRIMARY 4 · HEAT", "#f4a261", {fs: 48});
  s.rD = [[ball, "metal ball", "contracts when it loses heat", "#457b9d"], [p => drop(p), "water", "expands when it freezes!", "#e85d04"]].map(([f, n, v, c], i) => { const g = el("g", {}, s.D), x = 410 + i * 600;
    tf(f(g), `translate(${x} 400)`); g.n = xT(g, x, 580, n, 50, INK, {class: ""}); g.v = xT(g, x, 690, v, 46, c, {class: ""}); return g; });
  s.E = el("g", {}, st); kBg(s.E, "#b5e48c", "#76c893"); board(s.E); s.cE = chip(s.E, "PRIMARY 5", "#2a9d8f", {fs: 48});
  s.eW = drop(s.E); s.eI = kCube(s.E, 150); s.eA = kArrow(s.E, "#ffd166", 220); s.eL = [xT(s.E, 380, 640, "water", 56, INK, {class: ""}), xT(s.E, 1040, 640, "ice", 56, INK, {class: ""})]; s.e0 = chip(s.E, "❄️ freezes at 0 °C", "#0077b6", {fs: 56});
  s.mo = xBud(s.D, "momo"); s.qH = xT(s.D, 710, 560, "?", 200, "#e85d04", {class: ""});
  s.run = t => { const a = (w, f) => xHas("tb", w) ? xW("tb", w, f) : xWa(["tbM", "tb5"], w, f), t0 = SC.recap.t0, T1 = a("in", .2) - .1, T2 = a("in#2", .25) - .1, T3 = xW("tb", "when", .88) - .15, T4 = xW("tb5", "in", .1) - .15;
    xShow(s.mo, 1540, 905, 240, "sit", t, {flip: true}); op(s.mo, ramp(t, xSeg("tbM").t0 - .25, xSeg("tbM").t0 - .05)); op(s.qH, on(t, xW("tb", "what", .95), xSeg("tbM").t0 + .2, .15)); tf(s.qH, `translate(0 ${(8 * Math.sin(t * 3)).toFixed(1)})`);
    xVis(s.A, t < T1); xVis(s.B, xIn(t, T1, T2)); xVis(s.C, xIn(t, T2, T3)); xVis(s.D, xIn(t, T3, T4)); xVis(s.E, t >= T4);
    popAt(s.tA, 810, 230, t, t0 - .1); s.bks.forEach((b, i) => popAt(b, 310 + i * 400, 560, t, t0 + .3 + i * .2)); popAt(s.bon, 810, 830, t, t0 + 1);
    popAt(s.cB, 710, 140, t, T1 + .1); s.rB.forEach((g, i) => { op(g.n, ramp(t, T1 + .2 + i * .3, T1 + .4 + i * .3)); op(g, 1); op(g.v, ramp(t, a(i === 1 ? "sink" : "float", .6) + (i === 2 ? .4 : 0), a(i === 1 ? "sink" : "float", .6) + .2 + (i === 2 ? .4 : 0))); });
    s.rB.forEach((g, i) => op(g.firstChild, ramp(t, T1 + .2 + i * .3, T1 + .4 + i * .3)));
    popAt(s.cC, 710, 140, t, T2 + .1); const W = ["solid", "liquid", "gas"]; s.rC.forEach((g, i) => { op(g.firstChild, ramp(t, T2 + .3 + i * .25, T2 + .5 + i * .25)); op(g.n, ramp(t, T2 + .3 + i * .25, T2 + .5 + i * .25)); op(g.v, ramp(t, a(W[i], .5) - .05, a(W[i], .5) + .15)); });
    popAt(s.mass, 710, 840, t, a("mass", .6)); tf(s.rC[2].firstChild, `translate(1110 ${400 - 8 * Math.sin(t * 2)})`);
    popAt(s.cD, 710, 140, t, T3 + .1); s.rD.forEach((g, i) => { op(g.firstChild, ramp(t, T3 + .2 + i * .3, T3 + .4 + i * .3)); op(g.n, ramp(t, T3 + .2 + i * .3, T3 + .4 + i * .3)); op(g.v, ramp(t, a(i ? "expands" : "contract", .7) - .05, a(i ? "expands" : "contract", .7) + .15)); });
    tf(s.rD[0].firstChild, `translate(410 400) scale(${1 - .12 * ramp(t, a("contract", .7), a("contract", .7) + .8)})`); tf(s.rD[1].firstChild, `translate(1010 400) scale(${1 + .12 * ramp(t, a("expands", .7), a("expands", .7) + .8)})`);
    popAt(s.cE, 710, 140, t, T4 + .1); tf(s.eW, "translate(380 450)"); tf(s.eA, "translate(710 450) rotate(-90)"); popAt(s.eI, 1040, 450, t, xW("tb5", "freezes", .6)); op(s.eL[1], ramp(t, xW("tb5", "freezes", .6), xW("tb5", "freezes", .6) + .2));
    popAt(s.e0, 710, 800, t, xW("tb5", "zero", .8)); };
  return s; })();

/* ======================================================================================================================
   TRY THIS (try): a kitchen table, the series pupil and two PLASTIC cups; the water poured to the same level, a red marker line -> on
   "Weigh" the kitchen scale "152 g", then into the freezer; the other cup stays on the table -> on "Next day" the frozen cup's ice sits
   above its line, the scale still "152 g", the other cup at its line -> on "Same mass" the fair-test board -> on "Plastic cups only" the
   safety card. */
S.try = (() => { const s = scene("try", "#fdf0d5", "#f6d7a7"), st = xWhole(s);
  const kitchen = (p, c1 = "#fdf0d5", c2 = "#f6d7a7", ct = "#dda15e", ln = "#e9c46a") => { kBg(p, c1, c2); for (let i = 0; i < 7; i++) el("rect", {x: -150 + i * 300, y: -60, width: 290, height: 400, fill: "#fff", opacity: .25, stroke: ln, "stroke-width": 4}, p);
    el("rect", xA({x: -700, y: 820, width: 3300, height: 600, fill: ct, "stroke-width": 7}), p); };
  s.A = el("g", {}, st); kitchen(s.A); s.kA = xKidN(s.A); s.cups = [0, 1].map(() => kCup(s.A)); s.cA = chip(s.A, "🔍 TRY THIS WITH A GROWN-UP", "#e63946", {fs: 48}); s.pl = chip(s.A, "PLASTIC CUPS", "#2d6a4f", {fs: 40});
  // the jug: handle on the left, a pouring lip on the right, so it tips clockwise and pours from the right (low) side into the cup
  s.jug = el("g", {}, s.A); { const cp = el("clipPath", {id: "ep23jugclip"}, s.jug); el("path", {d: "M-64 -156 H64 L57 -4 H-57 Z"}, cp); }
  s.jugW = el("g", {"clip-path": "url(#ep23jugclip)"}, s.jug); s.jugWr = el("rect", {x: -300, y: 0, width: 600, height: 400, fill: "#7cc6f0", opacity: .8}, s.jugW); el("path", xA({d: "M-70 -160 H70 L60 0 H-60 Z", fill: "#caf0f8", "fill-opacity": .55, "stroke-width": 6}), s.jug);
  el("path", xA({d: "M-70 -130 Q-120 -110 -64 -50", fill: "none", "stroke-width": 10}), s.jug); el("path", xA({d: "M62 -160 L100 -178", "stroke-width": 9, "stroke-linecap": "round"}), s.jug);
  // the stream: leaves the lip heading down the slope of the jug, then falls under gravity (a vertical-axis parabola) into the cup
  s.jst = el("g", {}, s.A); s.jstA = el("path", {fill: "none", stroke: "#4ea8de", "stroke-width": 18, "stroke-linecap": "round"}, s.jst); s.jstB = el("path", {fill: "none", stroke: "#a9def9", "stroke-width": 8, "stroke-linecap": "round", "stroke-dasharray": "26 16"}, s.jst);
  s.mk = g19Label(s.A, "mark the level", "#e63946", 40);
  s.B = el("g", {}, st); kitchen(s.B, "#8ecae6", "#219ebc", "#6c757d", "#caf0f8"); s.fr = kFridge(s.B); s.sc = kScale(s.B); s.cB = kCup(s.B); s.cB.setLevel(1); s.cB2 = kCup(s.B); s.cB2.setLevel(1); s.out = g19Label(s.B, "stays on the table", "#457b9d", 38);
  s.C = el("g", {}, st); kitchen(s.C, "#fff3b0", "#ffd166", "#95d5b2", "#ffb703"); s.nd = chip(s.C, "☀️ NEXT DAY", "#ffb703", {fs: 52, ink: INK}); s.sc2 = kScale(s.C); s.sc2.set("152 g"); s.cC1 = kCup(s.C); s.cC1.setLevel(1); s.cC2 = kCup(s.C); s.cC2.setLevel(1);
  s.lC = [g19Label(s.C, "from the freezer", "#0077b6", 38), g19Label(s.C, "from the table", "#457b9d", 38)]; s.ab = g19Label(s.C, "⬆ above the line!", "#e63946", 40); s.sm = chip(s.C, "same mass ✓", "#2d6a4f", {fs: 48});
  s.D = el("g", {}, st); kBg(s.D, "#e9f5db", "#cfe1b9"); s.ft = el("g", {}, s.D); el("rect", xA({x: -600, y: -250, width: 1200, height: 500, rx: 34, fill: "#fff", "stroke-width": 8}), s.ft);
  s.ftR = [["🔄 changed:", "freezer or table", "#e85d04"], ["🟰 kept the same:", "the cup, the amount of water", "#2d6a4f"], ["📏 measured:", "the level and the mass", "#3a86ff"]].map(([h, v, c], i) => { const g = el("g", {}, s.ft);
    xT(g, -560, -140 + i * 140, h, 46, c, {class: "", "text-anchor": "start"}); xT(g, -560 + h.length * 26 + 30, -140 + i * 140, v, 48, INK, {class: "", "text-anchor": "start"}); return g; });
  s.eq = ["same mass", "more space", "less dense"].map((x, i) => chip(s.D, x, ["#2d6a4f", "#3a86ff", "#7b2cbf"][i], {fs: 46}));
  s.E = el("g", {}, st); kBg(s.E, "#fff0f3", "#ffccd5"); s.safe = eCard(s.E, ["PLASTIC CUPS ONLY", "NEVER GLASS"], {fs: 72, stroke: "#e63946", cols: ["#2d6a4f", "#c1121f"]}); s.eCup = kCup(s.E); s.eCup.setLevel(1); s.ok = xTick(s.E, 50);
  s.gl = kTumbler(s.E, {w: 200, h: 300, level: 200}); s.no = xCross(s.E, 50); s.tP = g19Label(s.E, "plastic", "#2d6a4f", 40); s.tG = g19Label(s.E, "glass", "#c1121f", 40);
  s.mist = [0, 1, 2, 3, 4, 5].map(() => el("circle", {r: 16, fill: "#ffffff"}, s.C)); s.gli = [0, 1, 2].map(() => el("path", {d: "M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4 Z", fill: "#fff", stroke: "#a9def9", "stroke-width": 2}, s.C));
  s.ptr = [kArrow(s.C, "#e63946", 90), kArrow(s.C, "#e63946", 90)];
  s.budC = ["basil", "pip", "momo"].map(w => xBud(s.C, w)); s.budD = ["basil", "pip", "momo"].map(w => xBud(s.D, w));
  // v2 (17 Dec): Heart only sets the test up and asks; the buddies say what they see (tryB above the line, tryP the same mass, tryM the idea).
  // Order: A pour and mark, B weigh / freeze / leave out, E plastic only, C the next day (the buddies read it), D the sentence.
  s.run = t => { const a = (w, f) => xW("try", w, f), t0 = SC.try.t0, tB = a("weigh", .35) - .1, tE = a("plastic#2", .1) - .15, tC = a("what", .1) - .15, tD = xSeg("tryM").t0 - .2;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tE)); xVis(s.E, xIn(t, tE, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    s.budC.forEach((b, i) => xShow(b, 1290 + i * 172, 905, 172, (i === 0 && xIn(t, xSeg("tryB").t0, xSeg("tryB").t1)) || (i === 1 && xIn(t, xSeg("tryP").t0, xSeg("tryP").t1)) ? "pointing" : "sit", t, {flip: true}));
    s.budD.forEach((b, i) => xShow(b, 1290 + i * 172, 905, 172, i === 2 && t > xW("tryM", "less", .5) ? "cheer" : "sit", t, {flip: true}));
    tf(s.kA, "translate(330 1000) scale(.95)"); xBodyLife(s.kA, t); popAt(s.cA, 810, 110, t, t0 + .1); popAt(s.pl, 1140, 300, t, a("plastic", .4));
    const tp = a("pour", .3); s.cups.forEach((c, i) => { tf(c, `translate(${900 + i * 360} 820)`); c.setLevel(ease(ramp(t, tp + i * 1.1, tp + i * 1.1 + 1))); op(c.mark, t > a("mark", .5) ? 1 : 0); });
    { const mv = ramp(t, tp + .9, tp + 1.2), cx = lerp(900, 1260, ease(mv)), X = cx - 255, Y = 480;
      const th = (t < tp + .9 ? 42 * ease(ramp(t, tp - .35, tp)) + 12 * ramp(t, tp, tp + .9) : lerp(54, 46, mv) - 22 * Math.sin(Math.PI * mv) + 12 * ramp(t, tp + 1.2, tp + 2.1)) * (1 - ease(ramp(t, tp + 2.15, tp + 2.5)));
      tf(s.jug, `translate(${X} ${Y}) rotate(${th})`); op(s.jug, on(t, tp - .3, a("mark", .5) - .2, .2)); 
      const r = th * Math.PI / 180, sx = X + 100 * Math.cos(r) + 178 * Math.sin(r), sy = Y + 100 * Math.sin(r) - 178 * Math.cos(r), fl = on(t, tp, tp + .9, .1) + on(t, tp + 1.2, tp + 2.1, .1);
      const lv = i => ease(ramp(t, tp + i * 1.1, tp + i * 1.1 + 1)), x2 = cx - 20, y2 = 810 - 140 * lv(mv > .5 ? 1 : 0), dx = x2 - sx, sl = Math.min(Math.tan(r * .9), .8 * (y2 - sy) / Math.max(dx, 1)), qx = sx + dx / 2, qy = sy + sl * dx / 2;
      [s.jstA, s.jstB].forEach(e => { set(e, "d", `M${sx} ${sy} Q${qx} ${qy} ${x2} ${y2}`); set(e, "stroke-dashoffset", -t * 320); set(e, "stroke-width", e === s.jstA ? 18 * clamp(fl) : 8 * clamp(fl)); }); op(s.jst, fl > .02 ? 1 : 0);
      // the water surface stays level: at the lip while it pours, lower and lower at rest as the jug empties
      const lip = 100 * Math.sin(r) - 178 * Math.cos(r) - 3; tf(s.jugWr, `rotate(${-th}) translate(0 ${lerp(Math.max(lerp(-100, -30, ramp(t, tp, tp + 2.1)), lip), lip, clamp(fl))})`); } popAt(s.mk, 1080, 420, t, a("mark", .5));
    // B: weigh one, freeze it; leave the other out
    tf(s.fr, "translate(1130 900)"); const tf1 = a("freeze", .5), mv = ease(ramp(t, tf1, tf1 + .8)); tf(s.sc, `translate(420 ${900 + (t > tB + .5 && mv < .04 ? 3 : 0)})`); s.sc.set(t > tB + .5 && mv < .04 ? "152 g" : "0 g");
    tf(s.fr.door, `translate(0 0)`); op(s.fr.door, mv > .05 && mv < .95 ? .4 : 1); tf(s.cB, `translate(${lerp(420, 1130, mv)} ${lerp(805, 580, mv)}) scale(${lerp(1, .6, mv)})`); op(s.cB, mv < 1 ? 1 : 0);
    tf(s.cB2, "translate(760 900) scale(.9)"); op(s.cB2, ramp(t, a("leave", .8), a("leave", .8) + .2)); popAt(s.out, 760, 520, t, a("out", .85));
    // C: next day
    { const X1 = 520, X2 = 960, land = (a0) => { const k = ramp(t, a0, a0 + .45); return -70 * (1 - k) * (1 - k) + 10 * Math.exp(-5 * Math.max(0, t - a0 - .45)) * Math.sin((t - a0 - .45) * 16) * (k >= 1 ? 1 : 0); };
      const tAb = xW("tryB", "above", .3), tSm = xW("tryP", "same", .3), tSc = xW("tryP", "scale", .2), blink = t > tSc && t < tSc + 1.6 ? 1 + .07 * Math.abs(Math.sin((t - tSc) * 7)) : 1;
      popAt(s.nd, 760, 110, t, tC + .1); tf(s.sc2, `translate(${X1} 900) scale(${blink.toFixed(3)})`); tf(s.cC1, `translate(${X1} ${(805 + land(tC + .15)).toFixed(1)}) rotate(${(.8 * Math.sin(t * 1.7)).toFixed(2)})`); s.cC1.iceUp(1);
      tf(s.cC2, `translate(${X2} ${(900 + land(tC + .35)).toFixed(1)}) rotate(${(.8 * Math.sin(t * 1.5 + 1)).toFixed(2)})`); s.cC2.setLevel(1 + .012 * Math.sin(t * 2.6));
      s.mist.forEach((e, i) => { const q = ((t * .28 + i / 6) % 1); set(e, "cx", (X1 - 70 + i * 28 + 16 * Math.sin(q * 5 + i)).toFixed(1)); set(e, "cy", (805 - 300 - 6 - q * 70).toFixed(1)); set(e, "r", (10 + 16 * q).toFixed(1)); op(e, .55 * Math.sin(q * Math.PI)); });
      s.gli.forEach((e, i) => { const q = (t * .9 + i * .37) % 1; tf(e, `translate(${X1 - 50 + i * 50} ${805 - 120 - i * 22}) scale(${(1.1 * Math.sin(q * Math.PI)).toFixed(2)}) rotate(${(q * 90).toFixed(0)})`); });
      s.ptr.forEach((e, i) => { const x = (i ? X2 * 1 : X1) - (i ? .9 : 1) * 150 - 64, y = (i ? 900 - 150 * .9 : 805 - 150), bo = 9 * Math.sin(t * 5 + i); tf(e, `translate(${(x + bo).toFixed(1)} ${y}) rotate(-90) scale(${(.8 * Math.max(0, pop(t, tAb + i * .2))).toFixed(3)})`); op(e, t > tAb + i * .2 - .05 ? 1 : 0); });
      popAt(s.lC[0], X1, 345, t, tC + .3); popAt(s.lC[1], X2, 470, t, tC + .5); popAt(s.ab, 150, 520 + 4 * Math.sin(t * 3), t, tAb); popAt(s.sm, 1000, 270, t, tSm); }
    // D: the fair test, then the sentence on Heart's words
    popAt(s.ft, 700, 380, t, tD + .05, .95); ["same", "more", "less"].forEach((w, i) => popAt(s.eq[i], 250 + i * 370, 820, t, xW("tryM", w, .3) - .05));
    // E: plastic only
    popAt(s.safe, 810, 220, t, tE + .05); tf(s.eCup, "translate(560 880)"); tf(s.ok, "translate(560 420)"); popAt(s.tP, 560, 530, t, a("plastic#2", .3)); popAt(s.tG, 1080, 530, t, a("glass", .3) - .1); op(s.ok, ramp(t, a("only", .5), a("only", .5) + .1));
    tf(s.gl, "translate(1080 880)"); tf(s.no, "translate(1080 420)"); op(s.no, ramp(t, a("glass", .5), a("glass", .5) + .1)); };
  return s; })();

/* ======================================================================================================================
   THINK ABOUT IT (think): a calm power station far off over fields (drawn, no logo, no warning signs, no smoke) -> on "Used fuel" a plain
   fuel bundle with a soft glow; the "energy left" meter fills most of the way -> on "So why" "Why do we call it WASTE?", a "?", and
   "Answer next time!". (The question as asked; no fact about nuclear fuel is stated.) */
S.think = (() => { const s = scene("think", "#3a0ca3", "#7209b7"), st = xWhole(s);
  s.A = el("g", {}, st); kBg(s.A, "#a2d2ff", "#e0fbfc"); el("path", xA({d: "M-700 760 Q400 700 810 730 T2600 720 V1300 H-700 Z", fill: "#95d5b2", "stroke-width": 6}), s.A);
  s.stA = kStation(s.A); tf(s.stA, "translate(1150 735) scale(.7)"); s.title = xT(s.A, 0, 0, "🤔 Think about it!", 100, "#3a0ca3", {class: ""});
  s.B = el("g", {}, st); kBg(s.B, "#1b263b", "#415a77"); s.fu = kFuel(s.B); s.me = kMeter(s.B); s.mL = g19Label(s.B, "energy left", "#2d6a4f", 46); s.fL = g19Label(s.B, "used fuel", INK, 46);
  s.C = el("g", {}, st); kBg(s.C, "#ffbe0b", "#fb5607"); s.wy = eCard(s.C, ["So why do we call it", "WASTE?"], {fs: 70, fss: [70, 110], cols: [INK, "#7209b7"]}); s.qC = eQ(s.C, 220, "#fff"); s.ans = chip(s.C, "Answer next time!", "#3a0ca3", {fs: 56});
  s.run = t => { const a = (w, f) => xW("think", w, f), t0 = SC.think.t0, tB = a("used", .15) - .1, tC = a("so", .7) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    popAt(s.title, 810, 250, t, t0 - .2);
    eCam(s.B, 810, 480, 1 + .06 * ramp(t, tB, tC)); tf(s.fu, "translate(500 455)"); popAt(s.fL, 500, 760, t, tB + .2); tf(s.me, `translate(1150 480) scale(${1.3 * Math.max(0, pop(t, tB + .4))})`); s.me.k(.8 * ease(ramp(t, tB + .6, a("left", .5) + .2)));
    popAt(s.mL, 1150, 660, t, a("left", .5)); popAt(s.wy, 810, 400, t, tC + .1); eQRun(s.qC, 180, 330, t, a("waste", .75)); popAt(s.ans, 810, 740, t, a("answer", .85)); };
  return s; })();

/* ======================================================================================================================
   CLOSE: "So remember." The iced Milo at the hawker centre, the cubes floating -> on "spreads" the board, one row per idea on Heart's words
   -> on "below" one last cut-away of the frozen lake, the lid on top, a carp resting below; the last row. */
S.close = (() => { const s = scene("close", "#2b3a67", "#1c2541"), st = xWhole(s), CL = CFG.close || {rows: []};
  s.A = el("g", {}, st); s.cam = el("g", {}, s.A); s.hk = kHawker(s.cam); s.gl = kGlass(s.cam); tf(s.gl, "translate(810 760)"); s.rem = chip(s.A, "🧠 So remember!", "#3a0ca3", {fs: 64});
  s.B = el("g", {}, st); kBg(s.B, "#3a0ca3", "#7209b7"); el("rect", xA({x: -40, y: 200, width: 1400, height: 600, rx: 50, fill: "#fffaf0", "stroke-width": 9}), s.B);
  s.rows = CL.rows.slice(0, 2).map(r => { const g = el("g", {}, s.B); el("circle", xA({r: 70, fill: r[4]}), g); emo(g, 0, 0, 80, r[0]); xT(g, 100, 20, r[1], 56, r[4], {class: "", "text-anchor": "start"}); g.w = r[2]; return g; });
  s.C = el("g", {}, st); s.L = kLakeX(s.C, {sky1: "#a2d2ff", sky2: "#e0f2ff", snow: true}); s.L.lidK(1); s.carp = kCarp(s.L.inside, 1); const r3 = CL.rows[2] || ["🐟", "A lid on the lake; fish rest below", "fish", 0, "#2d6a4f"];
  s.r3 = chip(s.C, r3[0] + " " + r3[1], r3[4], {fs: 54}); s.r3w = r3[2];
  s.run = t => { const a = (w, f) => xW("close", w, f), t0 = SC.close.t0, tB = a("spreads", .3) - .1, tC = a("below", .85) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    eCam(s.cam, 810, 560, lerp(1.1, 1.5, ease(ramp(t, t0, tB)))); s.hk.zoom(lerp(1.1, 1.5, ease(ramp(t, t0, tB)))); s.gl.float(1, t, 1e9); popAt(s.rem, 350, 430, t, t0 + .1);
    s.rows.forEach((g, i) => popAt(g, 90, 360 + i * 280, t, i ? a(g.w, .3 + i * .3) - .1 : tB - .15));
    tf(s.carp, `translate(${820 + 10 * Math.sin(t * .4)} ${840}) scale(.42)`); s.carp.swim(t, .25); popAt(s.r3, 700, 160, t, a(s.r3w, .9) - .1, .9); };
  return s; })();

/* Shorts: "Watch the full episode": Dal Lake in winter, the buddies on the snowy shore (never on the ice), the episode card */
xFIT.watchS = [810, 480, .9];
S.watchS = (() => { const s = scene("watchS", "#adb5bd", "#e9ecef"), st = xWhole(s);
  s.dl = kDal(st, {sky: ["#f4a261", "#fde2c3"], sun: true, snow: 1, ice: .9, w1: "#a9c7d8", w2: "#6b93ab"}); el("path", xA({d: "M-700 820 Q810 760 2600 820 V1400 H-700 Z", fill: "#f8f9fa", "stroke-width": 6}), st);
  s.bd = ["pip", "momo", "basil"].map(w => xBud(st, w)); s.c = chip(st, "▶ TheOneApp, Explored · EP 23", "#f72585", {fs: 52}); s.q = chip(st, "🧊 Why does ice float?", "#0077b6", {fs: 52});
  s.run = t => { const t0 = SC.watchS.t0; eCam(s.dl, 810, 520, 1 + .04 * Math.sin(t * .5));
    s.bd.forEach((b, i) => xShow(b, 500 + i * 310, 960, 330, ["pointing", "waving", "cheer"][i], t, {flip: i === 2})); popAt(s.c, 810, 200, t, t0 + .2); popAt(s.q, 810, 340, t, t0 + .5); };
  return s; })();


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

/* a Short whose question needs three lines: the header moves down clear of the "TheOneApp, Explored" tag (fix 12 Dec, EP23 Short 1) */
if (SHORT && (CFG.headLines || []).length > 2) tf($("head"), "translate(540 72) scale(.9) translate(-540 0)");
