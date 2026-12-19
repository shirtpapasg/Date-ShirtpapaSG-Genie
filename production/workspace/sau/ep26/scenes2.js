/* ep26/scenes2.js: TheOneApp, Explored EP26, the second half: India, the USA (the Florida Keys), textbook links, try this, think about it,
   the close, the Shorts' "watch the full episode" card, the end card's ERP question; the "Now you know!" buddies and the like-and-subscribe
   beat as EP24. Load after ep26/scenes.js (eBg, eQ, eQRun, eCam, eNote, eMark, ePlate, eSwirl, xHas).
   Rule 3: tipping out and scrubbing only, at ground level, with a grown-up; grown-ups do anything up high; no spray, no repellent.
   Rule 9: real Natural Earth maps; the pin on Marathon, Florida Keys at its real place; India has no pin (the advice is national).
   House rule: every panel either cuts or moves the camera at least every 10 s (hold_check). */

/* ======================================================================================================================
   INDIA (in1): the real map of India (no pin), "📍 INDIA" -> on "coolers" a family courtyard: a desert cooler and a water tank -> NCVBDC:
   "ONCE A WEEK"; on "empty" the cooler's tray drains; on "scrub" a brush scrubs it; on "dry" it is dry; on "cover" the tank's lid closes
   (18 Dec: the card "16 MAY · NATIONAL DENGUE DAY · 2026: 'Check, Clean and Cover'" was dropped: never said, and it only flashed inside the cut). */
S.worldIN = (() => { const s = scene("worldIN", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO26.IN;
  s.A = nG(st); s.camA = nG(s.A); g19Map(s.camA, M, {main: "india", mainCol: "#ffd166", land: "#d8f3dc"}); s.lbl = g19Label(s.A, "📍 INDIA", "#e85d04", 60);
  s.B = nG(st); s.camB = nG(s.B); eBg(s.camB, "#ffe8c2", "#ffd6a5"); el("rect", {x: -700, y: 820, width: 3300, height: 600, fill: "#e9c46a"}, s.camB); for (let i = 0; i < 14; i++) el("line", {x1: -200 + i * 160, y1: 820, x2: -300 + i * 180, y2: 1100, stroke: INK, "stroke-width": 3, opacity: .25}, s.camB);
  el("rect", xA({x: -700, y: 120, width: 3300, height: 40, fill: "#e76f51", "stroke-width": 5}), s.camB); el("rect", {x: -700, y: 160, width: 3300, height: 660, fill: "#f4e1c1"}, s.camB);
  el("path", xA({d: "M150 820 V420 Q150 300 270 300 Q390 300 390 420 V820 Z", fill: "#8d5b3a", "stroke-width": 6}), s.camB);
  s.stand = nG(s.camB); el("rect", xA({x: -170, y: -150, width: 340, height: 22, rx: 6, fill: "#8d5b3a", "stroke-width": 5}), s.stand); [-150, 130].forEach(x => el("rect", xA({x, y: -128, width: 20, height: 128, fill: "#8d5b3a", "stroke-width": 5}), s.stand));
  s.cool = cCooler(s.camB); s.tap = nG(s.cool); el("rect", xA({x: 176, y: -44, width: 30, height: 18, rx: 5, fill: "#adb5bd", "stroke-width": 4}), s.tap); el("rect", xA({x: 194, y: -28, width: 12, height: 16, fill: "#adb5bd", "stroke-width": 4}), s.tap); s.tank = cTank(s.camB); s.brush = cBrush(s.camB); s.str = cStream(s.camB); s.bk = cPail(s.camB, "#2a9d8f");
  s.org = eNote(s.B, ["ONCE A WEEK", "India's National Center for Vector Borne Diseases Control"], "#e85d04", 62); s.day = povCard17(s.B, "16 MAY · NATIONAL DENGUE DAY · 2026: “Check, Clean and Cover”");
  s.lc = g19Label(s.camB, "water cooler", INK, 42); s.lt = g19Label(s.camB, "water tank", INK, 42);
  s.run = t => { const a = (w, f) => xW("in1", w, f), t0 = SC.worldIN.t0, t1 = SC.worldIN.t1, tB = a("coolers", .3) - .2;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    eCam(s.camA, t, [[t0, 800, 470, .95], [tB, 790, 456, 1]]); popAt(s.lbl, 390, 690, t, t0 + .2);   /* 18 Dec (2): label in the Arabian Sea, off Indian land. 18 Dec: India's top stays below y 110 (the series chip ends at 92) */
    eCam(s.camB, t, [[tB, 810, 480, 1], [a("once", .6), 860, 496, 1.08], [t1, 760, 496, 1.12]]);   /* 18 Dec: 24 lower, so the cooler's top clears the ONCE A WEEK card */
    tf(s.stand, "translate(620 820)"); tf(s.cool, "translate(620 670) scale(1)"); tf(s.cool.fan, `translate(0 -305) rotate(${t * 200 * (1 - ramp(t, a("empty", .6) - .5, a("empty", .6)))})`);
    tf(s.tank, "translate(1300 820) scale(1.05)"); tf(s.bk, "translate(905 820) scale(.42)"); popAt(s.lc, 620, 150, t, tB + .2); popAt(s.lt, 1300, 360, t, tB + .4); const tn = a("once", .6) - .3; op(s.lc, on(t, tB + .2, tn, .2)); op(s.lt, on(t, tB + .4, tn, .2));
    const te = a("empty", .6), ts = a("scrub", .65), td = a("dry", .7), tc = a("cover", .9);
    { const kd = ramp(t, te, te + 1.2); set(s.cool.w, "y", -100 + 82 * kd); set(s.cool.w, "height", 82 * (1 - kd)); } s.str.pour(824, 660, 898, 738, t, on(t, te, te + 1.3, .15), 10);
    tf(s.brush, `translate(${620 + 110 * Math.sin(t * 10)} ${595}) scale(.8)`); op(s.brush, on(t, ts - .1, td + .2, .15)); op(s.cool.dry, ramp(t, td, td + .5));
    s.tank.close(ease(ramp(t, tc - .2, tc + .6))); popAt(s.org, 700, 134, t, a("once", .6) - .2, .7);
    op(s.day, 0); };   /* 18 Dec: no "National Dengue Day" card (never said; it only flashed, for 0.3 s inside the cut to the USA) */
  return s; })();

/* ======================================================================================================================
   THE USA (us1, pipU; 18 Dec: the CDC backyard (us2) and Pip's "three countries" (pip2) are cut, so panel C and the close-up never show).
   The real US map, Florida lit, "📍 USA" -> on "Keys" Florida close up: a pin on Marathon, Florida Keys; card
   "FLORIDA KEYS MOSQUITO CONTROL DISTRICT · MARATHON · JUNE 2025"; males fly out of a release box -> on "CDC" a US backyard: a bucket
   turned over, a birdbath scrubbed, a toy tipped empty; "ONCE A WEEK (CDC)" -> Pip: "Three countries, one rule": the plate, the cooler and
   the bucket tip out together. */
S.worldUS = (() => { const s = scene("worldUS", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO26.US, F = GEO26.FL;
  s.A = nG(st); s.camA = nG(s.A); g19Map(s.camA, M, {main: "usa", mainCol: "#d8f3dc", land: "#e9f5db", lines: "states"}); el("path", {d: M.fl, fill: "#ffd166", stroke: INK, "stroke-width": 4, "stroke-linejoin": "round"}, s.camA);
  s.lbl = g19Label(s.A, "📍 USA", "#3a86ff", 60); s.lFl = g19Label(s.camA, "Florida", INK, 40);
  s.A2 = nG(st); s.camA2 = nG(s.A2); g19Map(s.camA2, F, {main: "fl", mainCol: "#ffd166", land: "#e9f5db"}); s.pin = g19Pin(s.camA2, "#e63946", .9); s.lM = g19Label(s.camA2, "Marathon, Florida Keys", INK, 40);
  s.box = cRelease(s.camA2); s.ms = []; seed = 15; for (let i = 0; i < 8; i++) { const m = cMoz(s.camA2, {}); m.a = rnd() * 6.28; m.r = 60 + rnd() * 150; s.ms.push(m); }
  s.card = SHORT ? eNote(s.A2, ["Florida Keys Mosquito Control District", "Marathon · June 2025"], "#3a0ca3", 56) : povCard17(s.A2, "FLORIDA KEYS MOSQUITO CONTROL DISTRICT · MARATHON · JUNE 2025");
  s.C = nG(st); s.camC = nG(s.C); eBg(s.camC, "#8ecae6", "#e0fbfc"); el("rect", {x: -700, y: 700, width: 3300, height: 700, fill: "#95d5b2"}, s.camC);
  for (let i = 0; i < 22; i++) el("rect", xA({x: -300 + i * 110, y: 380, width: 90, height: 340, rx: 10, fill: "#ddb892", "stroke-width": 5}), s.camC);
  s.bkt = cPail(s.camC, "#f77f00"); s.bb = cBirdbath(s.camC); s.toy = cToy(s.camC); s.br = cBrush(s.camC); s.cdc = eNote(s.C, ["ONCE A WEEK", "the US CDC"], "#3a86ff", 66);
  s.vb = ["empty and scrub", "turn over", "cover", "throw out"].map(n => chip(s.C, n, "#2d6a4f", {fs: 40}));
  s.cuP = xCU(st, "pip", "#a8dadc", "#e0fbfc", d => { const g = nG(d, {transform: "translate(1230 470)"}); s.three = [0, 1, 2].map(i => { const q = nG(g); if (i === 0) { const p = ePlate(q, {hands: false}); tf(p, "scale(.7)"); q.w = p.w; } if (i === 1) { const c = cCooler(q); tf(c, "translate(0 120) scale(.45)"); q.w = c.w; } if (i === 2) { const b = cPail(q, "#f77f00"); tf(b, "translate(0 110) scale(.6)"); q.w = b.w; } return q; });
    s.rule = chip(g, "stop the water, every week!", "#2d6a4f", {fs: 46}); });
  s.run = t => { const a = (w, f) => xW(xSeg("us1") ? "us1" : "us1s", w, f), t0 = SC.worldUS.t0, full = !!xSeg("us1"), tk = a("keys", .4), tA2 = full ? tk + .7 : t0 - 1, tC = full && xSeg("us2") ? a("cdc", .5) - .3 : 1e9;
    xVis(s.A, t < tA2); xVis(s.A2, xIn(t, tA2, tC)); xVis(s.C, t >= tC);
    eCam(s.camA, t, [[t0, 810, 480, 1], [tk - .3, 810, 480, 1], [tA2, M.marathon[0] - 40, M.marathon[1] - 100, 2.4]]); popAt(s.lbl, 700, 300, t, t0 + .1); op(s.lFl, 0);   /* 18 Dec: no "Florida" label (it stood behind the buddies for its 0.9 s); the map lights Florida and the close-up names Marathon */
    const tj = full ? a("june", .2) : t0 + .2; eCam(s.camA2, t, full ? [[Math.min(tA2, tj), 810, 480, 1], [tj + 3, F.marathon[0], F.marathon[1] - 120, 1.3]] : [[t0, 810, 480, 1], [t0 + 2.5, F.marathon[0] - 60, F.marathon[1] - 140, 1.25], [SC.worldUS.t1, F.marathon[0] - 120, F.marathon[1] - 160, 1.55]]);
    g19PinRun(s.pin, F.marathon[0], F.marathon[1], t, full ? tA2 + .2 : tj + .3, .9); popAt(s.lM, F.marathon[0] + (SHORT ? 0 : 60), F.marathon[1] - (SHORT ? 150 : 215), t, full ? tA2 + .4 : tj + .5, SHORT ? 1.5 : 1.15);
    const tr = a("released", .5) - .3, BY = SHORT ? F.marathon[1] + 150 : F.marathon[1] + 34, BXO = SHORT ? 300 : 105;   /* 18 Dec: beside the Marathon pin, on the Keys (it stood in the Gulf of Mexico) */ tf(s.box, `translate(${F.marathon[0] - BXO} ${BY}) scale(.5)`); op(s.box, ramp(t, tr - .4, tr - .2)); s.box.open(ease(ramp(t, tr, tr + .4)));
    s.ms.forEach((m, i) => { const u = t - tr - i * .1, k = clamp(u / 1.2), X = v => F.marathon[0] - BXO + Math.cos(m.a + v) * m.r * clamp(v / 1.2), x = X(u); cMozRun(m, x, BY - 100 - 80 * k + Math.sin(m.a + u * 1.4) * m.r * .5 * k, .09, t, {flip: X(u + .04) < x}); op(m, u > 0 ? 1 : 0); });
    if (SHORT) popAt(s.card, 810, 900, t, tj + .1); else { tf(s.card, `translate(700 760) scale(${.86 * Math.max(0, pop(t, tj + .1))})`); op(s.card, on(t, tj + .1, tC, .3)); } /* v2: clear of the buddies */
    // C: the backyard
    eCam(s.camC, t, [[tC, 810, 480, 1], [tC + 8, 860, 500, 1.1]]); const te = a("empty", .55) - .2, tt = a("turn", .65) - .1, tcv = a("cover", .7), tth = a("throw", .8);
    const ko = ease(ramp(t, tt, tt + .8)); tf(s.bkt, `translate(380 ${800 - 110 * Math.sin(Math.PI * ko)}) rotate(${180 * ko} 0 -110)`); op(s.bkt.w, 1 - ramp(t, tt + .2, tt + .5));
    tf(s.bb, "translate(860 800)"); op(s.bb.w, 1 - ramp(t, te, te + .6)); tf(s.br, `translate(${860 + 90 * Math.sin(t * 10)} 500) scale(.7)`); op(s.br, on(t, te + .3, tt + .5, .15));
    const kt = ease(ramp(t, tth - .3, tth + .5)); tf(s.toy, `translate(1320 ${800}) rotate(${-60 * kt * (1 - ramp(t, tth + 1.4, tth + 2))} 60 -40)`); op(s.toy.w, 1 - ramp(t, tth, tth + .4));
    popAt(s.cdc, 810, 150, t, tC + .4, .9); s.vb.forEach((c, i) => { popAt(c, 220 + i * 390, 300, t, [te, tt, tcv, tth][i]); });
    if (xSeg("pip2") && xCUrun(s.cuP, "pip2", t)) { const b = (w, f) => xW("pip2", w, f), ts = b("stop", .55) - .2; s.three.forEach((q, i) => { const k = ease(ramp(t, ts, ts + .6)), x = (i - 1) * 300; popAt(q, x, -60, t, xSeg("pip2").t0 + i * .15); tf(q, q.getAttribute("transform") + ` rotate(${-50 * k})`); op(q.w, 1 - ramp(t, ts + .3, ts + .7)); });
      popAt(s.rule, 0, 300, t, b("every", .8) - .2); } };
  return s; })();

/* ======================================================================================================================
   TEXTBOOK LINKS (tb). "📚 Textbook links!" -> PRIMARY 3: the life-cycle loop (one row of names: egg · larva · pupa · adult; arrows round;
   no numbers), each stage lighting as Heart names it; key word LIFE CYCLE -> PRIMARY 6: an HDB block and the mosquitoes around it; eggs
   that stay closed (✗); the count drops, some are still left: "population: gets smaller". Key word POPULATION. */
S.recap = (() => { const s = scene("recap", "#caffbf", "#9bf6ff"), st = xWhole(s);
  s.A = nG(st); eBg(s.A, "#caffbf", "#9bf6ff"); s.tA = xT(s.A, 0, 0, "📚 Textbook links!", 110, "#3a0ca3", {class: ""}); s.bk = nG(s.A); el("rect", xA({x: -150, y: -110, width: 300, height: 220, rx: 18, fill: "#2a9d8f", "stroke-width": 7}), s.bk); el("rect", {x: -150, y: -110, width: 34, height: 220, fill: "#000", opacity: .2}, s.bk); xT(s.bk, 16, 22, "P3", 70, "#fff");
  s.B = nG(st); s.camB = nG(s.B); eBg(s.camB, "#fffaf0", "#f1faee"); s.loop = cLoop(s.camB, 380, {k: .85}); s.cB = chip(s.B, "PRIMARY 3 · Life cycles of animals", "#2a9d8f", {fs: 48});
  s.C = nG(st); s.camC = nG(s.C); eBg(s.camC, "#e0c3fc", "#c8b6ff"); el("rect", {x: -700, y: 800, width: 3300, height: 600, fill: "#8fce7e"}, s.camC); s.blk = q9Block(s.camC, {fl: 7, un: 5, num: "308"}); tf(s.blk, "translate(560 800) scale(.62)");
  s.mz = []; seed = 41; for (let i = 0; i < 24; i++) { const m = cMoz(s.camC, {female: i % 2 === 0}); m.x = 180 + rnd() * 820; m.y = 160 + rnd() * 520; m.o = rnd() * 6; s.mz.push(m); }
  s.eggs = nG(s.camC); for (let i = 0; i < 5; i++) { const e = q9Egg(s.eggs, 2.8); tf(e, `translate(${(i - 2) * 90} 0)`); } s.xE = xCross(s.camC, 34); s.lE = g19Label(s.camC, "fewer eggs hatch", "#d62828", 44);
  s.cnt = nG(s.camC); el("rect", xA({x: -230, y: -110, width: 460, height: 220, rx: 30, fill: "#fff", "stroke-width": 7}), s.cnt); xT(s.cnt, 0, -40, "population", 44, "#7b2cbf", {class: ""}); s.num = xT(s.cnt, 0, 70, "24", 100, INK, {class: ""});
  s.lS = g19Label(s.camC, "gets smaller", "#7b2cbf", 50); s.cC = chip(s.C, "PRIMARY 6 · Interactions within the environment", "#7b2cbf", {fs: 44});
  s.run = t => { const a = (w, f) => xW("tb", w, f), t0 = SC.recap.t0, t1 = SC.recap.t1, T1 = a("in", .12) - .1, T2 = a("six", .62) - .5;
    xVis(s.A, t < T1); xVis(s.B, xIn(t, T1, T2)); xVis(s.C, t >= T2);
    popAt(s.tA, 810, 300, t, t0 - .5); popAt(s.bk, 810, 640, t, t0 - .25);
    eCam(s.camB, t, [[T1, 810, 520, 1], [T2, 810, 500, 1.1]]); popAt(s.cB, 810, 70, t, T1 + .1); tf(s.loop, "translate(1000 455) scale(.78)");
    const W = ["egg", "larva", "pupa", "adult"]; s.loop.st.forEach((q, i) => { const x = a(W[i], .55 + i * .08); op(q, .3 + .7 * ramp(t, x - .15, x + .1)); tf(q.d, `scale(${.85 * (1 + .12 * on(t, x - .1, x + .7, .2))})`); });
    s.loop.ar.forEach((q, i) => op(q, ramp(t, a(W[(i + 1) % 4], .6 + i * .08) - .1, a(W[(i + 1) % 4], .6 + i * .08) + .2) * (i === 3 ? ramp(t, a("adult", .7) + .4, a("adult", .7) + .7) : 1)));
    eCam(s.camC, t, [[T2, 810, 480, 1], [t1, 850, 470, 1.08]]); popAt(s.cC, 810, 70, t, T2 + .1);
    const tf0 = a("fewer", .7) - .1, kd = ramp(t, tf0 + .3, a("smaller", .95) + .3), n = Math.round(24 - 15 * kd);
    s.mz.forEach((m, i) => { cMozRun(m, m.x + 30 * Math.sin(t + m.o), m.y + 20 * Math.sin(t * 1.3 + m.o), .1, t, {flip: Math.cos(t + m.o) < 0}); op(m, i < n ? ramp(t, T2 + .2 + i * .03, T2 + .4 + i * .03) : 0); });
    popAt(s.eggs, 1130, 330, t, tf0 - .3); popAt(s.xE, 1130, 410, t, tf0); popAt(s.lE, 1130, 500, t, tf0 + .1);
    popAt(s.cnt, SHORT ? 1130 : 1020, 690, t, a("population", .8) - .4, .95); s.num.textContent = String(n); popAt(s.lS, SHORT ? 1130 : 1020, 850, t, a("smaller", .95) - .2); /* v2: off Basil's head */ };
  return s; })();

/* ======================================================================================================================
   TRY THIS (try), with a grown-up: the pupil and a grown-up in the corridor, "🔍 TRY THIS! · WITH A GROWN-UP" -> close at floor level: a
   flowerpot plate tipped into the floor trap, a pail turned over, the vase water changed; a checklist ticks; "scrub the sides, where eggs
   stick": a brush on the plate's wall -> "Leave anything up high to grown-ups": the grown-up checks a high ledge; "WITH A GROWN-UP · EVERY
   WEEK". Ground level only; no sprays. */
S.try = (() => { const s = scene("try", "#fdf0d5", "#f6d7a7"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); s.cor = cCorr(s.camA, {px: 1180, trap: 1450}); s.kid = xKidN(s.camA); s.ad = cAdult(s.camA, 470); s.cA = chip(s.A, "🔍 TRY THIS! · WITH A GROWN-UP", "#e63946", {fs: 56});
  s.mag = nG(s.camA); el("circle", xA({r: 60, fill: "#e0fbfc", "fill-opacity": .5, "stroke-width": 12}), s.mag); el("path", {d: "M42 42 L110 110", stroke: INK, "stroke-width": 22, "stroke-linecap": "round"}, s.mag);
  s.B = nG(st); s.camB = nG(s.B); eBg(s.camB, "#fdf0d5", "#f6d7a7"); el("rect", {x: -700, y: 820, width: 3300, height: 600, fill: "#c9c2b2"}, s.camB);
  s.trap = nG(s.camB); el("ellipse", xA({cx: 0, cy: 0, rx: 110, ry: 28, fill: "#8d99ae", "stroke-width": 5}), s.trap); for (let i = -3; i <= 3; i++) el("line", {x1: i * 26, y1: -18, x2: i * 26, y2: 18, stroke: INK, "stroke-width": 3}, s.trap);
  s.pl = ePlate(s.camB, {grip: 110}); s.str = cStream(s.camB); s.pail = cPail(s.camB); s.strP = cStream(s.camB); s.vase = cVase(s.camB); s.br = cBrush(s.camB); s.stick = g19Label(s.camB, "eggs stick here", "#d62828", 40);
  s.list = nG(s.B); el("rect", xA({x: -300, y: -300, width: 600, height: 600, rx: 30, fill: "#fff", "stroke-width": 8}), s.list); xT(s.list, 0, -230, "WATER HUNT", 54, "#e63946", {class: ""});
  s.items = ["flowerpot plates", "pails", "vases", "scrub the sides"].map((n, i) => { const g = nG(s.list, {transform: `translate(-240 ${-120 + i * 110})`}); el("rect", xA({x: -30, y: -30, width: 60, height: 60, rx: 10, fill: "#fff", "stroke-width": 5}), g); g.tk = xTick(g, 26); xT(g, 60, 16, n, 44, INK, {class: "", "text-anchor": "start"}); return g; });
  s.C = nG(st); s.camC = nG(s.C); s.corC = cCorr(s.camC, {px: 1500}); s.ledge = nG(s.camC); el("rect", xA({x: -200, y: -20, width: 400, height: 40, fill: "#d8cdb2", "stroke-width": 6}), s.ledge); s.hp = q9Pot(s.ledge, {}); tf(s.hp, "translate(0 -20) scale(.4)");
  s.adC = cAdult(s.camC, 600); s.kidC = xKidN(s.camC); s.ok = povCard17(s.C, "WITH A GROWN-UP · EVERY WEEK");
  s.run = t => { const a = (w, f) => xW("try", w, f), t0 = SC.try.t0, t1 = SC.try.t1, tB = a("tip", .3) - .3, tC = a("leave", .75) - .15;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    eCam(s.camA, t, [[t0, 810, 480, 1], [tB, 820, 515, 1.03]]); /* v2: a gentle push-in that barely lifts the faces, so the cards above stay off them */ tf(s.kid, "translate(620 800) scale(.85)"); xBodyLife(s.kid, t); s.ad.go(lerp(1120, 880, ease(ramp(t, t0, t0 + 1.8))), 800, {dir: -1}); popAt(s.cA, 760, 80, t, t0 - .3);
    tf(s.mag, `translate(${1100 + 60 * Math.sin(t * 1.5)} ${620}) scale(${Math.max(0, pop(t, a("hunt", .5) - .2))})`); if (t > t0 + 1.8) tf(s.ad.arm, `translate(0 -210) rotate(${-60 + 10 * Math.sin(t * 2.2)})`);
    // B: the hunt at floor level. 18 Dec (the checker): the plate tip is kept for the B-L-O-C-K "L" and the close only, and nothing is
    // ticked before it is done. Pip has named all three before Heart's "tip": the pail turns over (its water falls into the floor trap; it
    // lands on its rim), then the vase: its flowers are lifted out and it is tipped out over the trap, then stood up again, empty. On
    // "sides" the brush scrubs the wall of the dry, lifted plate, where eggs stick. Ticks: pails, vases, then plates and sides together.
    eCam(s.camB, t, [[tB, 810, 480, 1], [tC, 760, 500, 1.08]]); tf(s.trap, "translate(905 905)"); const tp = tB + .3, tsc = Math.max(a("sides", .75) - .15, tB + 1.6), D = Math.max(1.8, tsc - tB);
    const kt = ease(ramp(t, tB + .05, tB + .6));
    ePlateTip(s.pl, s.str, lerp(300, 365, kt), lerp(820, 600, kt), 0, 1, 568, 892, t, 0); tf(s.br, `translate(${375 + 80 * Math.sin(t * 10)} 580) scale(.7)`); op(s.br, on(t, tsc, tC, .15)); popAt(s.stick, 420, 480, t, a("sides", .5) - .1);   /* 18 Dec: up as the brush starts on "sides" (on "stick" it showed for 0.7 s) */
    // the pail turns over about its own middle, so it comes down on its rim (not floating above the floor); the water leaves its low lip
    const ko = ease(ramp(t, tp, tp + 1)), al = 180 * ko, yp = 820 - 110 * Math.sin(Math.PI * ko); tf(s.pail, `translate(700 ${f1(yp)}) scale(.8) rotate(${f1(al)} 0 -110)`);
    const L = [-1, 1].map(q => { const [u, v] = cRot(q * 110, -110, al); return [700 + .8 * u, yp - 88 + .8 * v]; }).sort((p, q) => q[1] - p[1])[0];
    op(s.pail.w, 1 - clamp((al - 70) / 70)); s.strP.pour(L[0], L[1], 880, 898, t, clamp((al - 72) / 14) * (1 - clamp((al - 130) / 25)), Math.max(5, al - 90));
    // the vase: flowers out, then tipped left about its foot over the trap, its water pouring from the low lip; then upright, empty
    const v0 = tB + .45 * D, kv = ease(ramp(t, v0 + .25, v0 + .75)) * (1 - ease(ramp(t, v0 + 1.25, v0 + 1.6))), av = -96 * kv;
    tf(s.vase, `translate(1150 ${f1(820 - 40 * Math.sin(Math.PI * kv))}) scale(.8) rotate(${f1(av)} -70 0)`); tf(s.vase.fl, `translate(0 ${f1(-160 * ease(ramp(t, v0 - .1, v0 + .25)))})`); op(s.vase.fl, 1 - ramp(t, v0, v0 + .25));
    { const yv = 820 - 40 * Math.sin(Math.PI * kv), [u, v] = cRot(-50 + 70, -200, av), lx = 1150 + .8 * (u - 70), ly = yv + .8 * v; { const kw = ramp(t, v0 + .55, v0 + 1.15); set(s.vase.w, "y", f1(-110 + 120 * kw)); set(s.vase.w, "height", f1(Math.max(0, 120 * (1 - kw)))); }
      s.str.pour(lx, ly, 930, 898, t, clamp((-av - 60) / 20) * (1 - ramp(t, v0 + 1.1, v0 + 1.25)), Math.max(5, -av - 70)); }
    popAt(s.list, 1170, 330, t, tB + .2, .66); const TK = [tsc + .3, tp + 1.05, v0 + 1.65, tsc + .6]; s.items.forEach((g, i) => op(g.tk, ramp(t, TK[i], TK[i] + .2)));
    // C: up high is for grown-ups
    eCam(s.camC, t, [[tC, 810, 480, 1], [t1, 740, 440, 1.12]]); tf(s.ledge, "translate(700 262)"); tf(s.adC, "translate(1000 800) scale(-1 1)"); tf(s.adC.arm, `translate(0 -210) rotate(${-125 + 6 * Math.sin(t * 3)})`);
    tf(s.kidC, "translate(380 800) scale(.85)"); xBodyLife(s.kidC, t); pCard(s.ok, t, a("every", .9) - .3, t1 + .8, 740); };
  return s; })();

/* ======================================================================================================================
   THINK ABOUT IT (think): "🤔 Think about it!"; a Singapore road at the pupil's eye level; a car glides under an ERP gantry (blue ERP
   signs, the charge on its LED panel) without slowing -> on "How does the gantry know?" a big "?" over the gantry -> "Answer next time!".
   Nothing inside the car is shown. 18 Dec (the checker): the street sits 80 higher, so the buddies stand on the pavement (not in the
   traffic lane); the gantry is narrower and left of centre, clear of the Key Words panel. */
S.think = (() => { const s = scene("think", "#3a0ca3", "#7209b7"), st = xWhole(s);
  s.cam = nG(st); eBg(s.cam, "#8ecae6", "#e0fbfc"); [[-100, 420, 260], [250, 360, 220], [1320, 400, 260], [1640, 340, 220]].forEach(([x, h, w]) => { el("rect", {x, y: 560 - h, width: w, height: h, fill: "#bcdff2", stroke: INK, "stroke-width": 3}, s.cam); for (let r = 0; r < h / 46 - 1; r++) el("rect", {x: x + 12, y: 580 - h + r * 46, width: w - 24, height: 12, fill: "#fff", opacity: .4}, s.cam); });
  el("rect", {x: -700, y: 540, width: 3300, height: 60, fill: "#95d5b2"}, s.cam); el("rect", {x: -700, y: 600, width: 3300, height: 300, fill: "#6c757d"}, s.cam);
  s.lines = nG(s.cam); for (let i = 0; i < 16; i++) el("rect", {x: -600 + i * 220, y: 740, width: 120, height: 14, fill: "#fff"}, s.lines); el("rect", {x: -700, y: 900, width: 3300, height: 400, fill: "#adb5bd"}, s.cam);
  el("rect", {x: -700, y: 900, width: 3300, height: 18, fill: "#ced4da", stroke: INK, "stroke-width": 3}, s.cam);   /* the kerb */
  s.gan = cGantry(s.cam, 1000); s.car = cCar(s.cam, "#e63946"); s.q = eQ(s.cam, 240); s.title = xT(st, 0, 0, "🤔 Think about it!", 96, "#ffe14d"); s.ans = chip(st, "Answer next time!", "#f72585", {fs: 60});
  s.lab = g19Label(s.cam, "an ERP gantry", INK, 42);
  s.run = t => { const a = (w, f) => xW("think", w, f), t0 = SC.think.t0, t1 = SC.think.t1; eCam(s.cam, t, [[t0, 810, 500, 1], [a("know", .6), 810, 470, 1.08], [t1, 810, 470, 1.08]]);
    tf(s.gan, "translate(700 850)"); const u = clamp((t - a("drives", .2) + .6) / 5.5); const x = lerp(-500, 2100, u); tf(s.car, `translate(${x} 872)`); s.car.wh.forEach((w, i) => tf(w, `translate(${i ? 140 : -140} -40) rotate(${x * .6})`));
    eQRun(s.q, 700, 450, t, a("know", .6) - .2); popAt(s.title, 810, 125, t, t0 - .2); popAt(s.lab, 700, 410, t, a("gantry", .3)); op(s.lab, 1 - ramp(t, a("know", .6) - .4, a("know", .6) - .2)); popAt(s.ans, 810, 640, t, a("answer", .95) - .1); };
  return s; })();

/* ======================================================================================================================
   CLOSE: "So remember." The CFG.close rows pop on Heart's words, the camera moving in -> on "From one flowerpot plate" back to the opening
   corridor: the pupil lifts the flowerpot plate and empties it into the floor trap; the buddies cheer. */
S.close = (() => { const s = scene("close", "#3a0ca3", "#7209b7"), st = xWhole(s), CL = CFG.close || {rows: []};
  s.A = nG(st); s.camA = nG(s.A); eBg(s.camA, "#3a0ca3", "#7209b7"); el("rect", xA({x: 20, y: 200, width: 1240, height: 620, rx: 50, fill: "#fffaf0", "stroke-width": 9}), s.camA);
  s.rem = chip(s.camA, "🧠 So remember!", "#f72585", {fs: 60});
  const FSr = 54;
  s.rows = CL.rows.map(r => { const g = nG(s.camA); el("circle", xA({r: 64, fill: r[4]}), g); emo(g, 0, 0, 74, r[0]);
    let L = [r[1]]; if (r[1].length * FSr * .52 > 1040) { const W = r[1].split(" "); let best = 1, bd = 1e9; for (let k = 1; k < W.length; k++) { const d = Math.abs(W.slice(0, k).join(" ").length - W.slice(k).join(" ").length); if (d < bd) { bd = d; best = k; } } L = [W.slice(0, best).join(" "), W.slice(best).join(" ")]; }
    L.forEach((s2, j) => xT(g, 100, FSr * .35 + (j - (L.length - 1) / 2) * FSr * 1.1, s2, FSr, "#1d3557", {class: "", "text-anchor": "start"})); g.w = r[2]; return g; });
  s.B = nG(st); s.cor = cCorr(s.B, {px: 1450, trap: 1200}); s.kid = xKidN(s.B); s.pl = ePlate(s.B, {hands: false}); s.str = cStream(s.B); s.bud = ["pip", "momo", "basil"].map(w => xBud(s.B, w));
  s.ch = chip(s.B, "Every week, stop the water! 💧", "#2d6a4f", {fs: 60});
  s.run = t => { const a = (w, f) => xW("close", w, f), t0 = SC.close.t0, tB = a("from", .75) - .15;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    eCam(s.camA, t, [[t0, 700, 500, 1], [tB, 690, 510, 1.06]]); popAt(s.rem, 640, 200, t, t0 - .45);
    s.rows.forEach((g, i) => popAt(g, 110, 330 + i * 190, t, a(g.w, .3 + i * .25) - .1)); /* v2: each row comes in on the buddy's answer, not before */
    op(s.cor.pot.water, 0); tf(s.kid, "translate(820 800) scale(.9)"); xBodyLife(s.kid, t); tf(s.kid.armN, "translate(10 -300) rotate(-70)");
    const r = 35 * ease(ramp(t, tB + .6, tB + 1.2)), rr = r * Math.PI / 180; tf(s.pl, `translate(936 569) rotate(${r}) translate(160 0) scale(.8)`); op(s.pl.w, 1 - ramp(t, tB + 1.1, tB + 2.3));
    s.str.set(936 + 320 * Math.cos(rr), 569 + 320 * Math.sin(rr), 1200, 950, t, on(t, tB + 1.1, tB + 2.4, .15));
    s.bud.forEach((b, i) => xShow(b, [110, 350, 590][i], 820, 280, t > tB + 2.2 ? "cheer" : "sit", t, {flip: i === 2})); popAt(s.ch, 810, 120, t, tB + .4); };
  return s; })();

/* Shorts: "Watch the full episode": soft rays, a small Aedes (you) on its trail of breath, the buddies, the episode card */
S.watchS = (() => { const s = scene("watchS", "#240046", "#7b2cbf"), st = xWhole(s);
  eBg(st, "#240046", "#7b2cbf"); s.rays = el("g", {opacity: .14}, st); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; el("path", {d: `M0 0 L${1900 * Math.cos(a)} ${1900 * Math.sin(a)} L${1900 * Math.cos(a + .14)} ${1900 * Math.sin(a + .14)} Z`, fill: "#fff"}, s.rays); }
  s.sw = eSwirl(st, "#4cc9f0", 1.4); s.mz = cMoz(st, {female: true}); s.bd = ["pip", "momo", "basil"].map(w => xBud(st, w)); s.c = chip(st, "▶ TheOneApp, Explored · EP 27", "#f72585", {fs: 52});
  s.run = t => { const t0 = SC.watchS.t0; tf(s.rays, `translate(810 330) rotate(${t * 8})`); tf(s.sw, "translate(420 360) scale(1.4)"); s.sw.run(t, 1);
    cMozRun(s.mz, 1100 - 18 * Math.max(0, t - t0), 330 + 14 * Math.sin(t * 2.1), .6 * Math.max(0, pop(t, t0 - .1)), t, {flip: true}); /* v2: drifts left along the breath, the way she faces */
    s.bd.forEach((b, i) => xShow(b, 500 + i * 300, 900, 330, ["thinking", "cheer", "surprised"][i], t, {flip: i === 2})); popAt(s.c, 810, 990, t, t0 + .2); };   /* 18 Dec: closer together, so Basil ends left of YouTube's right 160 px (his tail reached x 955) */
  return s; })();

/* the END card shows this episode's Think-about-it (the ERP question), in a size that fits */
(function () { const E = S.end; if (!E) return; const T = Array.from(E.stage.querySelectorAll("text")).filter(e => (CFG.next || []).includes(e.textContent));
  T.forEach((e, i) => { set(e, "y", 200 + i * 112); if (i) { set(e, "font-size", 70); set(e, "stroke-width", 9); } }); })();

/* "NOW YOU KNOW!": Pip, Momo and Basil say it with Heart (their mouths move with her line), then cheer as the confetti flies. */
(function () { const N = S.nyk; if (!N) return; const g = el("g", {}, N.stage); N.buds = ["pip", "momo", "basil"].map(w => xBud(g, w));
  const R0 = N.run; N.run = t => { R0(t); const sg = xSeg("nyk"); if (!sg) return; const t1 = sg.t1 + .1;
    xTalk.all = true; const X = SHORT ? [200, 555, 861] : [140, 600, 1060], Y = SHORT ? 1020 : 1000, H = SHORT ? 290 : 300;   /* 18 Dec, a Short: smaller and higher, so their feet stay above YouTube's bottom 420 px and Basil's cheer ends left of its right 160 px */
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
