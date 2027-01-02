/* ep24/scenes2.js: TheOneApp, Explored EP24, the second half: around the world (the USA, France, India), the problems, Singapore, the open
   question, textbook links, try this, think about it, the close, and the Shorts' "watch the full episode" card; the "Now you know!" buddies
   and the like-and-subscribe beat as EP20. Load after ep24/scenes.js (eBg, eQ, eQRun, eMag, xHas).
   Rule 4: Heart gives no verdict: the scale stays level. Rule 3: plutonium is only ever a locked vault door and a guard's cap; no flags.
   House rule: every panel either cuts or moves the camera at least every 10 s (hold_check). */

// a slow camera on a group: K = [[time, cx, cy, k], ...]; the scene point (cx, cy) goes to the middle of the screen at zoom k
function eCamAt(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i], b = K[Math.min(i + 1, K.length - 1)];   // [cx, cy, k] at t
  const u = b === a || t < a[0] ? 0 : ease(clamp((t - a[0]) / Math.max(.01, b[0] - a[0]))); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u), lerp(a[3], b[3], u)]; }
function eCam(g, t, K) { const [cx, cy, k] = eCamAt(t, K); tf(g, `translate(810 480) scale(${k}) translate(${-cx} ${-cy})`); }
// a white card with a few centred lines (the first line bold in colour, the rest smaller and grey)
function eNote(p, L, col = INK, fs = 46) { const g = nG(p), w = Math.max(...L.map(s => s.length)) * fs * .55 + 90, h = fs * 1.05 + (L.length - 1) * fs * 1.05 + 70;
  el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: 28, fill: "#fff", "stroke-width": 7, filter: "url(#sh)"}), g);
  L.forEach((s, i) => xT(g, 0, -h / 2 + 35 + fs * .85 + i * fs * 1.05, s, i ? fs * .8 : fs, i ? "#495057" : col, {class: ""})); return g; }
// a little heap of rock (uranium or thorium ore), n lumps
function eHeap(p, n, col, sd) { const g = nG(p); seed = sd; const R = Math.sqrt(n) * 30;
  for (let i = 0; i < n; i++) { const a = rnd() * Math.PI, r = rnd() * R; el("circle", xA({cx: Math.cos(a) * r * 1.4, cy: -Math.sin(a) * r * .8 - 20, r: 22 + rnd() * 12, fill: col, "stroke-width": 4}), g); } return g; }
// a stack of coins (h coins high)
function eCoins(p, n) { const g = nG(p); g.c = []; for (let i = 0; i < n; i++) { const c = nG(g); el("ellipse", xA({cx: 0, cy: 0, rx: 90, ry: 26, fill: "#ffd60a", "stroke-width": 5}), c); el("ellipse", {cx: 0, cy: -6, rx: 60, ry: 14, fill: "none", stroke: "#e9b800", "stroke-width": 4}, c); g.c.push(c); }
  g.k = v => g.c.forEach((c, i) => { tf(c, `translate(0 ${-i * 30})`); op(c, i < v * n ? 1 : 0); }); return g; }

/* ======================================================================================================================
   AROUND THE WORLD: THE USA (us1). The real US map; Idaho lit; a pin on the EBR-II site; card "EBR-II TEST REACTOR · IDAHO · 1960s"; the
   camera moves in on Idaho -> on "ran" a small reactor and a recycling building, a rod going round between them -> on "today" dry casks in
   rows on concrete pads; "TODAY: STORED"; on "ninety-five" the card "≈ 95,000 metric tons · in pools and dry casks". */
S.worldUS = (() => { const s = scene("worldUS", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO24.US;
  s.A = nG(st); s.camA = nG(s.A); g19Map(s.camA, M, {main: "usa", mainCol: "#ffd166", land: "#d8f3dc", lines: "states"});
  el("path", {d: M.idaho, fill: "#f4a261", stroke: INK, "stroke-width": 4, "stroke-linejoin": "round"}, s.camA); s.pin = g19Pin(s.camA, "#e63946", .8); s.lId = g19Label(s.camA, "Idaho", INK, 38);
  s.lbl = g19Label(s.A, "📍 USA", "#3a86ff", 54); s.yr = chip(s.A, "1960s", "#3a86ff", {fs: 54}); s.cardA = povCard17(s.A, "EBR-II TEST REACTOR · IDAHO · 1960s");
  s.B = nG(st); eBg(s.B, "#e0fbfc", "#caf0f8"); el("rect", {x: -700, y: 800, width: 3300, height: 600, fill: "#b7e4c7"}, s.B);
  s.rB = nReactor(s.B); s.yB = nRecycler(s.B); s.loop = el("ellipse", {cx: 810, cy: 380, rx: 360, ry: 150, fill: "none", stroke: "#3a86ff", "stroke-width": 12, "stroke-dasharray": "26 18", "stroke-linecap": "round"}, s.B);
  s.rodB = nRod(s.B, 170, 36); s.lB = g19Label(s.B, "ran on its own recycled fuel", "#2d6a4f", 48); s.cB = chip(s.B, "EBR-II · IDAHO · 1960s", "#3a86ff", {fs: 44});
  s.lR = g19Label(s.B, "test reactor", INK, 36); s.lY = g19Label(s.B, "recycling", INK, 36);
  s.C = nG(st); s.camC = nG(s.C); eBg(s.camC, "#bde0fe", "#e0fbfc"); el("rect", {x: -700, y: 640, width: 3300, height: 900, fill: "#b7e4c7"}, s.camC);
  s.pads = [0, 1].map(i => { const g = nG(s.camC); const p = nPad(g, 1500); g.cks = []; for (let k = 0; k < 8; k++) { const c = nCask(g, 300 - i * 60, 120 - i * 20); tf(c, `translate(${-610 + k * 175} -20)`); g.cks.push(c); } return g; });
  s.today = chip(s.C, "TODAY: STORED", "#3a86ff", {fs: 52}); s.n95 = eNote(s.C, ["≈ 95,000 metric tons", "in pools and dry casks · US Department of Energy, 2025"], "#3a86ff", 56);
  s.run = t => { const a = (w, f) => xW("us1", w, f), t0 = SC.worldUS.t0, tB = a("ran", .5) - .1, tC = a("today", .6) - .1, ti = a("idaho", .3);
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    eCam(s.camA, t, [[t0, 810, 480, 1], [ti - .2, 810, 480, 1], [ti + 1, M.ebr[0] + 120, M.ebr[1] + 60, 1.8]]);
    g19PinRun(s.pin, M.ebr[0], M.ebr[1], t, ti, .8); popAt(s.lId, M.ebr[0] + 10, M.ebr[1] + 70, t, ti + .3);
    popAt(s.lbl, 1100, 420, t, t0 + .1); op(s.lbl, 1 - ramp(t, ti - .2, ti + .2)); popAt(s.yr, 1220, 760, t, a("sixties", .2)); pCard(s.cardA, t, a("test", .3), tB, 740);
    tf(s.rB, "translate(450 800) scale(1.3)"); tf(s.yB, "translate(1170 800) scale(1.1)"); popAt(s.lR, 450, 880, t, tB + .2); popAt(s.lY, 1170, 880, t, tB + .3);
    const th = (t - tB) * 2.2 + Math.PI; tf(s.rodB, `translate(${810 + 360 * Math.cos(th)} ${380 + 150 * Math.sin(th)}) rotate(${Math.cos(th) * 20})`); set(s.loop, "stroke-dashoffset", -t * 60);
    popAt(s.lB, 810, 120, t, a("recycled", .7)); popAt(s.cB, 810, 215, t, tB + .1);
    eCam(s.camC, t, [[tC, 810, 480, 1.12], [tC + 6, 810, 520, 1]]); s.pads.forEach((g, i) => { tf(g, `translate(810 ${i ? 700 : 900}) scale(${i ? .85 : 1})`); g.cks.forEach((c, k) => op(c, ramp(t, tC + .1 + k * .08 + i * .3, tC + .2 + k * .08 + i * .3))); });
    s.camC.insertBefore(s.pads[1], s.pads[0]);
    popAt(s.today, 810, 110, t, tC + .1); popAt(s.n95, 810, 330, t, a("stores", .2) - .1, .95); };
  return s; })();

/* AROUND THE WORLD: FRANCE (fr1). The real map of France, a pin on La Hague (label "LA HAGUE, FRANCE"); beside it a used rod goes in and a
   new rod comes out; "♻️ FOR 50+ YEARS". No flags. */
S.worldFR = (() => { const s = scene("worldFR", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO24.FR;
  s.cam = nG(st); g19Map(s.cam, M, {main: "france", mainCol: "#cdb4db", land: "#e9ecef"}); s.pin = g19Pin(s.cam, "#7b2cbf", 1); s.lbl = g19Label(s.cam, "LA HAGUE, FRANCE", "#7b2cbf", 44);
  s.box = nG(st); el("rect", xA({x: -290, y: -260, width: 580, height: 520, rx: 30, fill: "#fff", "stroke-width": 7, filter: "url(#sh)"}), s.box);
  s.rU = nRod(s.box, 300, 52); s.rN = nRod(s.box, 300, 52); s.arr = arrowG(s.box, "#7b2cbf"); s.lU = xT(s.box, -170, 230, "used fuel", 38, INK, {class: ""}); s.lN = xT(s.box, 170, 230, "new fuel", 38, "#2d6a4f", {class: ""});
  s.shine = el("path", {d: "M-10 -120 V100", stroke: "#fff", "stroke-width": 10, "stroke-linecap": "round", opacity: .8}, s.box);
  s.y50 = chip(st, "♻️ RECYCLING SINCE THE 1970s", "#7b2cbf", {fs: 50}); s.bP = xBud(st, "pip");
  /* View B (18 Dec, checker: recycling is once only, and small): Momo follows the whole journey (used fuel -> recycling plant -> new fuel ->
     reactor, used once -> stored; the way back round is crossed out); Basil reads the chart: recycled fuel makes about 1 in 10 of France's
     nuclear power (Orano; World Nuclear Association), the other 9 come from new uranium. */
  s.pB = nG(st); s.pBr = el("rect", xA({x: -490, y: -330, width: 980, height: 530, rx: 34, fill: "#fff", "stroke-width": 7, filter: "url(#sh)"}), s.pB);
  { const P = s.pB, fx = [-400, -200, 0, 200, 400], fy = -70; s.fx = fx; s.fy = fy;
    s.fRg = el("circle", {cx: fx[3], cy: fy - 75, r: 95, fill: "#ffe14d", opacity: 0}, P);
    s.f0 = nRod(P, 150, 34); tf(s.f0, `translate(${fx[0]} ${fy - 80})`); el("rect", {x: -15, y: -73, width: 30, height: 146, rx: 15, fill: "#495057", opacity: .45}, s.f0);
    s.fP = nRecycler(P); tf(s.fP, `translate(${fx[1]} ${fy}) scale(.42)`); s.f2 = nRod(P, 150, 34); tf(s.f2, `translate(${fx[2]} ${fy - 80})`);
    s.fR = nReactor(P, {col: "#ffd166"}); tf(s.fR, `translate(${fx[3]} ${fy}) scale(.45)`); s.ax = [-333, -66, 75, 313]; s.fC = nCask(P, 120, 84); tf(s.fC, `translate(${fx[4]} ${fy})`);
    s.fA = [0, 1, 2, 3].map(i => { const g = arrowG(P, "#7b2cbf"); tf(g, `translate(${s.ax[i]} ${fy - 80}) scale(.4)`); return g; });
    ["used fuel", "recycling plant", "new fuel", "reactor", "stored"].forEach((n, i) => xT(P, fx[i], fy + 44, n, 28, i === 2 ? "#2d6a4f" : INK, {class: ""}));
    const bz = u => { const v = 1 - u; return [v * v * v * 400 + 3 * v * v * u * 400 + 3 * v * u * u * -200 + u * u * u * -200, v * v * v * -2 + 3 * v * v * u * 112 + 3 * v * u * u * 112 + u * u * u * -2]; };
    s.back = [...Array(17)].map((_, i) => { const [x, y] = bz((i + .5) / 17); return el("circle", {cx: x.toFixed(1), cy: y.toFixed(1), r: 7, fill: "#adb5bd", opacity: 0}, P); });
    s.backH = el("path", {d: "M-216 14 L-200 -12 L-184 14 Z", fill: "#adb5bd", opacity: 0}, P);
    s.noX = xCross(P, 30); s.noL = nG(P); xT(s.noL, 0, 0, "doesn't go round again", 30, "#d00000", {class: ""});
    s.tok = nRod(P, 110, 26); s.tokD = el("rect", {x: -11, y: -53, width: 22, height: 106, rx: 11, fill: "#495057", opacity: 0}, s.tok);
    s.cOnce = chip(P, "⚡ used once", "#e85d04", {fs: 26}); s.cRec = chip(P, "♻️ recycled once", "#7b2cbf", {fs: 26});
    s.cht = nG(P); s.chT = chip(s.cht, "FRANCE'S NUCLEAR POWER, AS 10 SQUARES", "#1d3557", {fs: 24}); tf(s.chT, "translate(0 200)");
    s.sq = [...Array(10)].map((_, i) => el("rect", xA({x: -344 + i * 70, y: 232, width: 58, height: 58, rx: 10, fill: "#fff", "stroke-width": 5}), s.cht));
    s.lg = [["#7b2cbf", "recycled fuel: about 1 in 10", -450], ["#52b788", "new uranium: about 9 in 10", 40]].map(([c, n, x]) => { const g = nG(s.cht);
      el("rect", xA({x, y: 310, width: 28, height: 28, rx: 6, fill: c, "stroke-width": 3}), g); xT(g, x + 40, 333, n, 26, INK, {class: "", "text-anchor": "start"}); return g; });
    s.src = xT(s.cht, 0, 366, "Orano; World Nuclear Association", 20, "#6c757d", {class: ""}); }
  s.bM = xBud(st, "momo"); s.bB = xBud(st, "basil");
  // v3: Heart points at France and asks (fr1); Pip says what goes in and comes out, and reads the sign (frP)
  s.run = t => { const a = (w, f) => xW("fr1", w, f), p = (w, f) => xW("frP", w, f), t0 = SC.worldFR.t0, t1 = SC.worldFR.t1;
    eCam(s.cam, t, [[t0, 760, 480, 1], [t1 + .5, M.hague[0] + 160, M.hague[1] + 120, 1.3]]);
    g19PinRun(s.pin, M.hague[0], M.hague[1], t, t0 + .1, 1); popAt(s.lbl, M.hague[0] + 20, M.hague[1] - 140, t, t0 + .3);
    const tB2 = xW("frM", "but", .05) - .35, bo = 1 - ramp(t, tB2 - .25, tB2 + .1); popAt(s.box, SHORT ? 1000 : 1210, SHORT ? 980 : 530, t, a("plant", .3), SHORT ? .85 : 1); op(s.box, ramp(t, a("plant", .3) - .05, a("plant", .3) + .1) * bo); const k = ease(ramp(t, p("used", .45), p("new", .7)));
    tf(s.rU, `translate(${lerp(-260, -170, k)} -10)`); tf(s.arr, `translate(0 -10) scale(${k})`); tf(s.rN, `translate(170 -10) scale(${Math.max(0, pop(t, p("new", .7)))})`);
    tf(s.shine, `translate(${170 - 12} -10) scale(${ramp(t, p("new", .7) + .2, p("new", .7) + .5)} 1)`); op(s.shine, .7 * ramp(t, p("new", .7) + .2, p("new", .7) + .5));
    popAt(s.y50, 760, SHORT ? -180 : 840, t, p("sign", .6)); op(s.y50, ramp(t, p("sign", .6) - .05, p("sign", .6) + .1) * bo); op(s.lbl, ramp(t, t0 + .25, t0 + .4) * bo);
    const m = (w, f) => xW("frM", w, f), b = (w, f) => xW("frB", w, f), sM = xSeg("frM"), sB = xSeg("frB"), out = ease(ramp(t, tB2 - .3, tB2 + .05));
    xShow(s.bP, 140, 945, 290 * Math.max(0, pop(t, t0 + .4)) * (1 - out) + .01, xPz("frP", t, "thinking", "pointing"), t, {op: out < .99 ? 1 : 0});
    if (!sM) { op(s.pB, 0); op(s.bM, 0); op(s.bB, 0); return; }
    popAt(s.pB, 800, 440, t, tB2); const inB = ease(ramp(t, sB.t0 - .6, sB.t0 - .1));
    xShow(s.bM, 140, 945, 290 * Math.max(0, pop(t, tB2 + .1)) + .01, t < sM.t0 - .25 ? "thinking" : t <= sM.t1 + .15 ? "sit" : t < sB.t0 + 1 ? "pointing" : "thinking", t, {op: t > tB2 + .1 ? 1 : 0});
    xShow(s.bB, lerp(1900, 1500, inB), 945, 290, t < sB.t0 - .25 ? "thinking" : t <= sB.t1 + .15 ? "sit" : "pointing", t, {op: inB > .01 ? 1 : 0});
    const tAr = m("arrow", .3), tRo = m("round", .4), tNe = m("new", .45), tUs = m("used", .55), tOn = m("once", .6), tSt = m("stored", .6), tRc = m("recycled", .7);
    s.fA.forEach((g, i) => { const k = Math.exp(-Math.pow((t - tAr - i * .22) / .18, 2)); tf(g, `translate(${s.ax[i]} ${s.fy - 80}) scale(${(.4 * (1 + .35 * k)).toFixed(3)})`); });
    s.back.forEach((e, i) => op(e, ramp(t, tRo - .3 + i * .04, tRo - .2 + i * .04))); op(s.backH, ramp(t, tRo + .4, tRo + .5));
    popAt(s.noX, 100, 81, t, tRo + .55); popAt(s.noL, 100, 150, t, tRo + .75);
    /* the new rod goes into the reactor (used once), comes out dark, and goes into the cask (stored) */
    const k1 = ease(ramp(t, tNe, tUs + .1)), k2 = ease(ramp(t, tOn + .35, tSt - .1)), k3 = ease(ramp(t, tSt - .1, tSt + .3));
    const tx0 = k2 > 0 ? lerp(s.fx[3], s.fx[4], k2) : lerp(s.fx[2], s.fx[3], k1), ty0 = s.fy - 80 + (k2 > 0 ? -60 * Math.sin(Math.PI * k2) + 40 * k3 : -50 * Math.sin(Math.PI * k1));
    tf(s.tok, `translate(${f1(tx0)} ${f1(ty0)}) scale(${(1 - .6 * k3).toFixed(3)})`); op(s.tok, ramp(t, tNe - .1, tNe + .05) * (1 - ramp(t, tSt + .2, tSt + .35))); op(s.tokD, .55 * ramp(t, tOn, tOn + .35));
    op(s.fRg, .7 * on(t, tUs - .1, tOn + .6, .2) * (.8 + .2 * Math.sin(t * 14))); tf(s.fC.lid, `translate(0 ${f1(-14 * Math.max(0, Math.sin(Math.PI * ramp(t, tSt - .25, tSt + .25))))})`);
    popAt(s.cOnce, s.fx[3], -268, t, tOn); popAt(s.cRec, s.fx[1], -268, t, tRc);
    /* Basil's chart */
    const tCh = b("chart", .3), tRf = b("recycled", .3), tTe = b("tenth", .45), tMo = b("most", .3), tNu = b("uranium", .5);
    op(s.cht, ramp(t, tCh - .1, tCh + .2)); op(s.chT, 1); set(s.pBr, "height", f1(lerp(530, 710, ease(ramp(t, tCh - .45, tCh + .05))))); tf(s.cht, `translate(0 ${f1(30 * (1 - ease(ramp(t, tCh - .1, tCh + .35))))})`);
    s.sq.forEach((e, i) => { const on1 = i === 0 ? ramp(t, tRf, tRf + .2) : ramp(t, tMo + (i - 1) * .1, tMo + (i - 1) * .1 + .15); set(e, "fill", on1 > .5 ? (i ? "#52b788" : "#7b2cbf") : "#fff");
      const bp = i === 0 ? Math.exp(-Math.pow((t - tTe) / .2, 2)) : 0; tf(e, `translate(${-315 + i * 70} 261) scale(${(1 + .25 * bp).toFixed(3)}) translate(${315 - i * 70} -261)`); });
    op(s.lg[0], ramp(t, tTe - .1, tTe + .1)); op(s.lg[1], ramp(t, tNu - .3, tNu - .1)); op(s.src, ramp(t, tCh, tCh + .3)); };
  return s; })();

/* AROUND THE WORLD: INDIA (in1; basil2, pip2). The real map of India: "a little uranium" (a small heap), "lots of thorium" (a big heap)
   -> on "three" three stages as steps, lighting up in turn -> on "April" the map again, Tamil Nadu lit, a pin on Kalpakkam, the camera
   moves in; card "PROTOTYPE FAST BREEDER REACTOR · KALPAKKAM · APRIL 2026"; "✓ FIRST CHAIN REACTION" -> on "uses" used fuel -> plutonium
   recovered -> stage 2 glowing. Then Basil's close-up ("Then let's recycle all of it! Easy!") and Pip's ("Is it really that easy?"). */
S.worldIN = (() => { const s = scene("worldIN", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO24.IN;
  const stages = (p, w) => { const g = nG(p); g.st = [0, 1, 2].map(i => { const q = nG(g); q.box = el("rect", xA({x: -w / 2, y: -i * w * .35 - w * .55, width: w, height: w * .55 + i * w * .35, rx: 22, fill: "#e9ecef", "stroke-width": 6}), q);
      const r = nReactor(q); tf(r, `translate(0 ${-i * w * .35 - w * .55 - 4}) scale(${w / 420})`); q.lab = xT(q, 0, -w * .2, `STAGE ${i + 1}`, w * .14, INK, {class: ""}); tf(q, `translate(${(i - 1) * (w + 60)} 0)`); return q; });
    g.ar = [0, 1].map(i => { const q = arrowG(g, "#e85d04"); tf(q, `translate(${(i - .5) * (w + 60)} ${-w * .9 - i * w * .35}) scale(.7)`); return q; });
    g.lit = (i, k) => set(g.st[i].box, "fill", k > .5 ? "#ffd166" : "#e9ecef"); return g; };
  s.A = nG(st); s.camA = nG(s.A); g19Map(s.camA, M, {main: "india", mainCol: "#ffd166", land: "#d8f3dc"}); s.lbl = g19Label(s.A, "📍 INDIA", "#e85d04", 54);
  s.panel = nG(s.A); el("rect", xA({x: -260, y: -330, width: 520, height: 660, rx: 34, fill: "#fff", "stroke-width": 7, filter: "url(#sh)"}), s.panel);
  s.hU = eHeap(s.panel, 3, "#e9c46a", 11); s.hT = eHeap(s.panel, 26, "#adb5bd", 12); s.lU = xT(s.panel, 0, -40, "a little uranium", 44, "#bc6c25", {class: ""}); s.lT = xT(s.panel, 0, 290, "lots of thorium", 44, "#495057", {class: ""});
  s.B = nG(st); eBg(s.B, "#fefae0", "#ffe8a3"); s.stB = stages(s.B, 300); s.cB = chip(s.B, "INDIA'S PLAN: 3 STAGES", "#e85d04", {fs: 50}); s.fB = g19Label(s.B, "each uses fuel from the one before", "#e85d04", 44);
  s.C = nG(st); s.camC = nG(s.C); g19Map(s.camC, M, {main: "india", mainCol: "#ffd166", land: "#d8f3dc"}); el("path", {d: M.tn, fill: "#f4a261", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round"}, s.camC);
  s.pin = g19Pin(s.camC, "#e63946", .6); s.lK = g19Label(s.camC, "Kalpakkam", INK, 26); s.lTN = g19Label(s.camC, "Tamil Nadu", "#bc6c25", 22);
  s.apr = chip(s.C, "APRIL 2026", "#e85d04", {fs: 52}); s.cardC = SHORT ? eNote(s.C, ["PROTOTYPE FAST BREEDER REACTOR", "Kalpakkam · April 2026"], "#3a0ca3", 60) : povCard17(s.C, "PROTOTYPE FAST BREEDER REACTOR · KALPAKKAM · APRIL 2026"); s.first = g19Label(s.C, "✓ FIRST CHAIN REACTION", "#2d6a4f", 46);
  s.D = nG(st); eBg(s.D, "#fff3c4", "#ffd6a5"); s.stD = stages(s.D, 240); s.wD = nWarm(s.D, 260, HEAT); s.D.insertBefore(s.wD, s.stD); s.rodD = nRod(s.D, 360, 60); s.arD = arrowG(s.D, "#495057"); s.arU = arrowG(s.D, "#495057"); s.puL = g19Label(s.D, "plutonium", "#6c757d", 36);
  s.lD = eNote(s.D, ["plutonium recovered", "from India's used fuel"], "#6c757d", 44); s.lUD = g19Label(s.D, "used fuel", INK, 38);
  s.cuB = xCU(st, "basil", "#2ec4b6", "#cbf3f0", d => { s.recB = emo(d, 1230, 300, 260, "♻️"); s.allB = xT(d, 1230, 620, "ALL OF IT?!", 90, "#2d6a4f"); });
  s.cuP = xCU(st, "pip", "#a8dadc", "#e0fbfc", d => { s.qP = eQ(d, 240, "#e85d04"); tf(s.qP, "translate(1230 380)"); s.eP = xT(d, 1230, 680, "that easy?", 80, "#e85d04"); });
  s.fl = [["uranium", "#bc6c25"], ["fuel made in stage 1", "#e85d04"], ["thorium", "#495057"]].map(([n, c]) => g19Label(s.B, n, c, 34));
  s.bM = xBud(s.A, "momo"); s.bB = xBud(s.B, "basil"); s.bPC = xBud(s.C, "pip"); s.bPD = xBud(s.D, "pip");
  /* v3: Heart asks and points (in1, in2, in3); Momo reads the two heaps (inM), Basil follows the arrows of the three stages (inB), Pip
     reads the Kalpakkam card (inP). Each picture pops on the words that point at it, each label on the buddy's words that read it. */
  s.run = t => { const h1 = (w, f) => xW("in1", w, f), mM = (w, f) => xW("inM", w, f), h2 = (w, f) => xW("in2", w, f), bB = (w, f) => xW("inB", w, f), h3 = (w, f) => xW("in3", w, f), pP = (w, f) => xW("inP", w, f),
      a = pP, t0 = SC.worldIN.t0, full = !!xSeg("in2"), tB = full ? h2("here", .1) - .1 : -1, tC = full ? h3("this", .05) - .1 : -1, tD = pP("uses", .85) - .4;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, Math.max(tC, -1e9), tD)); xVis(s.D, t >= tD);
    if (full) { eCam(s.camA, t, [[t0, 560, 480, 1], [tB, 600, 470, 1.08]]); popAt(s.lbl, 1050, 160, t, t0 + .1); const tg = h1("ground", .5) - .1; popAt(s.panel, 260, 480, t, tg);
      tf(s.hU, `translate(0 ${-130}) scale(${Math.max(0, pop(t, tg + .2))})`); tf(s.hT, `translate(0 ${210}) scale(${Math.max(0, pop(t, tg + .45))})`);
      op(s.lU, ramp(t, mM("little", .15), mM("little", .15) + .2)); op(s.lT, ramp(t, mM("thorium", .7) - .2, mM("thorium", .7)));
      tf(s.stB, "translate(810 740)"); [bB("uranium", .2), bB("two", .3), bB("three", .5)].forEach((x, i) => { s.stB.lit(i, ramp(t, x, x + .1)); tf(s.stB.st[i], `translate(${(i - 1) * 360} 0) scale(${Math.max(0, pop(t, h2("three", .3) + .1 + i * .15))})`); });
      s.stB.ar.forEach((q, i) => op(q, ramp(t, [h2("arrows", .3), h2("arrows", .3) + .3][i], [h2("arrows", .3), h2("arrows", .3) + .3][i] + .2)));
      s.fl.forEach((g, i) => popAt(g, 810 + (i - 1) * 360, 800, t, [bB("uranium", .3), bB("made", .5), bB("thorium", .6)][i])); op(s.fB, 0);
      popAt(s.cB, 810, 110, t, tB + .1);
      xShow(s.bM, 1480, 945, 290 * Math.max(0, pop(t, t0 + .4)) + .01, xPz("inM", t), t, {flip: true}); xShow(s.bB, 1480, 945, 290 * Math.max(0, pop(t, tB + .2)) + .01, xPz("inB", t, "thinking", "pointing"), t, {flip: true}); }
    const tc0 = full ? tC : SC.worldIN.t0 - .2, tk = full ? h3("kalpakkam", .55) : a("kalpakkam", .55);
    eCam(s.camC, t, [[tc0, 810, 480, 1], [tk - .2, 800, 500, 1.1], [tk + 1, M.kalpakkam[0] - 40, M.kalpakkam[1] - 120, 2.1]]);
    g19PinRun(s.pin, M.kalpakkam[0], M.kalpakkam[1], t, tk, .6); popAt(s.lK, M.kalpakkam[0] + 110, M.kalpakkam[1] - 40, t, tk + .2); popAt(s.lTN, M.tnLab[0] - 170, M.tnLab[1] - 30, t, h3("tamil", .65)); { const tn = h3("tamil", .65), tc = h3("card", .5); op(s.lTN, ramp(t, tn - .05, tn + .1) * (1 - ramp(t, tc - .3, tc))); }   // v3: gone before the card slides over it
    popAt(s.apr, 1190, 170, t, h3("april", .45)); if (SHORT) { popAt(s.cardC, 810, 900, t, h3("card", .5)); op(s.cardC, 1 - ramp(t, tD - .3, tD)); } else pCard(s.cardC, t, h3("card", .5), tD, 740); popAt(s.first, SHORT ? 1150 : 1250, 330, t, a("chain", .75));
    if (full) { xShow(s.bPC, 100, 950, 270 * Math.max(0, pop(t, tC + .3)) + .01, xPz("inP", t), t, {}); xShow(s.bPD, 100, 950, 270, xPz("inP", t), t, {}); }
    if (SHORT) tf(s.D, "translate(810 700) scale(1.45) translate(-810 -700)");
    const SH = SHORT, X0 = SH ? 810 : 1180, Y0 = SH ? 1000 : 720, ku = ease(ramp(t, tD - .3, tD + .5)), kp = ease(ramp(t, a("plutonium", .9) - .2, a("plutonium", .9) + .6));
    tf(s.stD, `translate(${X0} ${Y0})`); [0, 1, 2].forEach(i => s.stD.lit(i, i === 1 ? 1 : 0)); op(s.stD.ar[0], 0); tf(s.wD, `translate(${X0} ${Y0 - 200}) scale(${1 + .06 * Math.sin(t * 3)})`); op(s.wD, .55 * ramp(t, tD + .4, tD + 1));
    tf(s.rodD, `translate(${X0 - 300} ${Y0 - 300 - 100 * ku}) rotate(-90) scale(${.55 * Math.max(0, pop(t, tD - .3))})`); popAt(s.lUD, X0 - 330, Y0 - 470, t, tD - .1);
    tf(s.arU, `translate(${X0 - 300} ${Y0 - 335}) rotate(-90) scale(.45)`); op(s.arU, ramp(t, tD - .1, tD + .1));
    tf(s.arD, `translate(${X0 - 130} ${Y0 - 390 + 12 * kp}) rotate(${25 * kp}) scale(${.7 * kp})`); op(s.arD, kp); popAt(s.puL, X0 - 70, Y0 - 455, t, a("plutonium", .9));
    popAt(s.lD, SH ? 810 : 450, SH ? 180 : 330, t, a("plutonium", .9), .9);
    if (xCUrun(s.cuB, "basil2", t)) { const e = xW("basil2", "easy", .8); tf(s.recB, `rotate(${(t - SC.worldIN.t0) * 40} 1230 300)`); op(s.allB, ramp(t, xW("basil2", "all", .5), xW("basil2", "all", .5) + .2)); }
    if (xCUrun(s.cuP, "pip2", t, {hold: 1})) { tf(s.qP, `translate(1230 380) scale(${Math.max(0, pop(t, xW("pip2", "really", .4)))})`); op(s.eP, ramp(t, xW("pip2", "easy", .8) - .2, xW("pip2", "easy", .8))); } };
  return s; })();

/* ======================================================================================================================
   THE PROBLEMS (con1, con2). Three cards, one at a time: 💰 COSTS MORE (two stacks of coins: new uranium fuel, recycled fuel) -> on
   "separates" 🔒 PLUTONIUM MUST BE GUARDED (a locked vault door and a guard's cap, nothing else) -> on "And some waste" 📦 SOME WASTE STILL
   LEFT (a sealed drum on a concrete pad) -> con2: a timeline, "1970s–early 1980s · STOPPED" -> on "In twenty twenty-six" the US map, six
   states outlined, a "?" over each; card "US DEPARTMENT OF ENERGY · 2026". */
S.problems = (() => { const s = scene("problems", "#fff3c4", "#ffe8a3"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); eBg(s.camA, "#fff3c4", "#ffe8a3"); el("rect", xA({x: -700, y: 820, width: 3300, height: 600, fill: "#dda15e"}), s.camA);
  s.coN = eCoins(s.camA, 4); s.coR = eCoins(s.camA, 11); s.lN = g19Label(s.camA, "fuel from new uranium", INK, SHORT ? 54 : 40); s.lR = g19Label(s.camA, "recycled fuel", "#e85d04", SHORT ? 54 : 40);
  s.hA = chip(s.A, "💰 COSTS MORE", "#e85d04", {fs: 64}); s.gq = chip(s.A, "THE PROBLEMS", "#3a0ca3", {fs: 50});
  s.B = nG(st); s.camB = nG(s.B); eBg(s.camB, "#9fb8d0", "#cfe2f3"); s.vault = nVault(s.camB); el("rect", xA({x: 205, y: -290, width: 70, height: 44, rx: 10, fill: "#343a40", "stroke-width": 5}), s.vault); s.lamp = el("circle", {cx: 240, cy: -268, r: 14, stroke: INK, "stroke-width": 4}, s.vault); s.hB = chip(s.B, "🔒 PLUTONIUM MUST BE GUARDED", "#1d3557", {fs: 58});
  s.C = nG(st); s.camC = nG(s.C); eBg(s.camC, "#d8f3dc", "#95d5b2"); s.padC = nPad(s.camC, 1100); s.drum = nDrum(s.camC); s.hC = chip(s.C, "📦 SOME WASTE STILL LEFT", "#2d6a4f", {fs: 60});
  s.lC = g19Label(s.camC, "stored safely for a very long time", "#2d6a4f", 44);
  s.E = nG(st); s.camE = nG(s.E); eBg(s.camE, "#ffd6a5", "#fdffb6"); s.tintE = eTint(s.camE, "#f4b183", "#f6d27a"); s.line = el("path", {d: "M-200 620 H2200", stroke: INK, "stroke-width": 12, "stroke-linecap": "round"}, s.camE);
  s.ticks = [["1960s", 200], ["1970s", 700], ["1980s", 1200], ["2026", 1800]].map(([n, x]) => { const g = nG(s.camE); el("path", {d: "M0 -26 V26", stroke: INK, "stroke-width": 10}, g); xT(g, 0, 100, n, 56, INK, {class: ""}); tf(g, `translate(${x} 620)`); return g; });
  s.span = el("rect", {x: 700, y: 600, width: 650, height: 40, rx: 20, fill: "#e63946", opacity: .8}, s.camE); s.recE = nRecycler(s.camE); s.stop = xRubber(s.camE, "STOPPED", "#d62828", 80);
  s.why = [["💰", "cost"], ["🔒", "plutonium worries"]].map(([e, n]) => g19Label(s.camE, `${e} ${n}`, INK, 44)); s.spL = g19Label(s.camE, "1970s–early 1980s · STOPPED", "#d62828", 44);
  s.F = nG(st); s.camF = nG(s.F); const M = GEO24.US; g19Map(s.camF, M, {main: "usa", mainCol: "#e9ecef", land: "#f8f9fa", lines: "states"});
  s.mou = el("path", {d: M.mou, fill: "#ffd166", stroke: "#e85d04", "stroke-width": 6, "stroke-linejoin": "round"}, s.camF); s.qs = M.mouLab.map(() => { const q = eQ(s.camF, 90, "#e85d04"); return q; });
  s.cardF = povCard17(s.F, "US DEPARTMENT OF ENERGY · 2026"); s.y26 = chip(s.F, "2026: EXPLORING PLACES", "#3a86ff", {fs: 50});
  s.run = t => { const a = (w, f) => xW("con1", w, f), b = (w, f) => xW("con2", w, f), t0 = SC.problems.t0, tB = a("separates", .3) - .15, tC = a("some", .75) - .15, tE = xSeg("con2") ? xSeg("con2").t0 - .4 : 1e9, tF = b("in#2", .6) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tE)); xVis(s.E, xIn(t, tE, tF)); xVis(s.F, t >= tF);
    eCam(s.camA, t, [[t0, 810, 480, 1], [tB, 860, 520, 1.12]]); tf(s.coN, "translate(470 800)"); tf(s.coR, "translate(1150 800)");
    s.coN.k(ramp(t, t0 + .5, t0 + 1.1)); s.coR.k(ramp(t, t0 + .7, a("more", .45) + 1.2)); popAt(s.lN, SHORT ? 520 : 470, 900, t, t0 + .4); popAt(s.lR, 1150, 900, t, t0 + .6);
    popAt(s.gq, 810, 100, t, t0); op(s.gq, 1 - ramp(t, a("cost", .4) - .3, a("cost", .4))); popAt(s.hA, 810, 120, t, a("cost", .4));
    eCam(s.camB, t, [[tB, 810, 500, 1], [tC, 810, 500, 1.14]]); tf(s.vault, "translate(700 540) scale(.95)"); tf(s.vault.wheel, `rotate(${(t - tB) * 30})`); set(s.lamp, "fill", (t * 1.2) % 1 < .5 ? "#2dc653" : "#1b4332"); popAt(s.hB, 810, 110, t, tB + .1);
    eCam(s.camC, t, [[tC, 810, 480, 1], [tE, 810, 560, 1.12]]); tf(s.padC, "translate(810 820)"); tf(s.drum, `translate(810 ${800}) scale(${1.25 * Math.max(0, pop(t, tC + .2))})`); popAt(s.hC, 810, 120, t, tC + .1); popAt(s.lC, 810, 920, t, a("stored", .85));
    eCam(s.camE, t, [[tE, 700, 520, 1], [tF, 1000, 520, 1]]); { const cxE = lerp(700, 1000, ease(clamp((t - tE) / Math.max(.01, tF - tE)))); op(s.ticks[3], SHORT ? 1 : clamp((cxE - 945) / 25)); } /* fix 12 Dec: "2026" shows once it is wholly in frame */ tf(s.recE, `translate(950 ${560}) scale(${Math.max(0, pop(t, tE + .2))})`); xStampRun(s.stop, 1000, 380, t, b("stopped", .3), -8); op(s.tintE, ease(ramp(t, b("stopped", .3), b("stopped", .3) + .8)));
    set(s.span, "width", 650 * ease(ramp(t, b("nineteen", .5), b("eighties", .75)))); op(s.span, ramp(t, b("nineteen", .5) - .1, b("nineteen", .5)));
    s.why.forEach((g, i) => popAt(g, 520 + i * 520, 140, t, b(["cost", "plutonium"][i], .1 + i * .1))); popAt(s.spL, 1050, 820, t, b("early", .7));
    eCam(s.camF, t, [[tF, 810, 480, 1], [tF + 7, 810, 500, 1.1]]); op(s.mou, ramp(t, tF + .3, tF + .8));
    s.qs.forEach((q, i) => eQRun(q, M.mouLab[i][0], M.mouLab[i][1] + 30, t, b("exploring", .7) + i * .15)); popAt(s.y26, 810, 110, t, tF + .1); pCard(s.cardF, t, b("department", .75), 1e9, 740); };
  return s; })();

/* ======================================================================================================================
   AROUND THE WORLD: SINGAPORE (sg1). The real map, "no nuclear power station" -> on "In twenty twenty-six" a magnifying glass over a small
   reactor drawing, "small modular reactor", "2026: STUDYING" -> on "but" "Use nuclear energy?" with "STUDYING · NOT DECIDED" -> on "From"
   the checklist "2027: INTERNATIONAL EXPERTS CHECK": safety, radioactive waste, people's views (three of the 19 areas). */
S.worldSG = (() => { const s = scene("worldSG", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO24.SG;
  /* 18 Dec 2026 (the checker): the detailed outline (sau/geo_shared/singapore_detailed.json via ep24/geo24_sg.py: URA MP2019 subzones,
     data.gov.sg; the land around it from the OpenStreetMap coastline), Singapore highlighted as France and India are, its four big
     islands named. The 2027 checklist (panel D: sg3, sgP) is cut: D never shows. The camera eases right and out as the islands are
     named, so Pulau Tekong is not under the key-word shelf; the SINGAPORE label follows the pin. */
  s.A = nG(st); s.camA = nG(s.A); g19Map(s.camA, M, {main: "sg", mainCol: "#ffd166", land: "#d8f3dc"}); s.pin = g19Pin(s.camA); s.lbl = g19Label(s.A, "📍 SINGAPORE", "#e63946", 54); s.noA = g19Label(s.A, "no nuclear power station", INK, 50);
  s.isl = [["Jurong Island", -30, 115], ["Sentosa", 150, 10], ["Pulau Ubin", 0, -75], ["Pulau Tekong", -40, 140]].map(([n, dx, dy]) => { const g = pLab(s.camA, dx, dy, n, "#495057", 36); g.p = M.isl[n]; return g; });   // 36: about 30 px once the camera eases out
  s.B = nG(st); eBg(s.B, "#e0fbfc", "#a8dadc"); el("rect", {x: -700, y: 800, width: 3300, height: 600, fill: "#b7e4c7"}, s.B); s.smr = nReactor(s.B, {col: "#bde0fe"}); s.mag = eMag(s.B, 1.3);
  s.lSmr = g19Label(s.B, "small modular reactor", "#0077b6", 50); s.stu = chip(s.B, "2026: STUDYING", "#2a9d8f", {fs: 54}); s.small = g19Label(s.B, "smaller than a big power station", "#495057", 36);
  s.C = nG(st); eBg(s.C, "#ffd6a5", "#fdffb6"); s.qCard = xCard(s.C, "SINGAPORE, 2026", "#2a9d8f", 1100, 460); xT(s.qCard, 0, 40, "Use nuclear energy?", 80, INK, {class: ""}); s.nd = chip(s.C, "STUDYING · NOT DECIDED", "#e85d04", {fs: 54}); s.qC = eQ(s.C, 200, "#e85d04");
  s.D = nG(st); s.camD = nG(s.D); eBg(s.camD, "#caffbf", "#9bf6ff"); s.ck = xCard(s.camD, "2027: INTERNATIONAL EXPERTS CHECK", "#3a0ca3", 1160, 620);
  s.rows = [["🛡️", "safety"], ["📦", "radioactive waste"], ["👥", "people's views"]].map(([e, n], i) => { const g = nG(s.ck); g.hl = el("rect", {x: -84, y: -56, width: 900, height: 112, rx: 22, fill: "#ffe66d", opacity: 0}, g); el("rect", xA({x: -60, y: -40, width: 80, height: 80, rx: 14, fill: "#fff", "stroke-width": 5}), g);
    g.tk = nG(g); emo(g.tk, 0, 2, 52, "🔍"); tf(g.tk, "translate(-20 0)");   /* 18 Dec (checker): a magnifier, not a tick: these are still to be checked in 2027 */
    emo(g, 90, 0, 60, e); xT(g, 150, 22, n, 60, INK, {class: "", "text-anchor": "start"}); tf(g, `translate(-380 ${-90 + i * 130})`); return g; });
  s.exp = [0, 1, 2].map(i => g19Person(s.camD, {col: ["#4361ee", "#2a9d8f", "#e76f51"][i], h: 260, skin: ["#e0ac69", "#8d5524", "#f1c27d"][i]}));
  s.bB = xBud(s.A, "basil"); s.bMB = xBud(s.B, "momo"); s.bMC = xBud(s.C, "momo"); s.bP = xBud(s.D, "pip");
  /* v3: Heart points and asks (sg1, sg2, sg3); Basil finds no power station on the map (sgB); Momo reads the 2026 news (sgM); Pip reads
     the 2027 checklist (sgP), each box ticked as he reads it */
  s.run = t => { const a = (w, f) => xW("sg1", w, f), b = (w, f) => xW("sgB", w, f), h2 = (w, f) => xW("sg2", w, f), m = (w, f) => xW("sgM", w, f), p = (w, f) => xW("sgP", w, f),
      t0 = SC.worldSG.t0, tB = mT0("sg2") - .1, tC = m("but", .6) - .1, tD = mT0("sg3") - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    const KA = [[t0, 810, 480, 1.15], [a("map", .5), 935, 470, .85], [tB, 945, 474, .83]], [cxA, , kA] = eCamAt(t, KA);   // eases right and out: Pulau Tekong clear of the key-word shelf
    eCam(s.camA, t, KA); g19PinRun(s.pin, 810, 470, t, t0 + .1, 1.2); popAt(s.lbl, Math.round(810 + (810 - cxA) * kA), 300, t, a("singapore", .05) + .1); popAt(s.noA, 760, 130, t, b("nope", .3));
    s.isl.forEach((g, i) => popAt(g, g.p[0], g.p[1], t, a("map", .5) + .3 * i));
    tf(s.smr, `translate(810 800) scale(${1.6 * Math.max(0, pop(t, tB + .1))})`); const mx = 810 + 260 * Math.sin((t - tB) * 1.1); tf(s.mag, `translate(${mx} ${520 + 40 * Math.cos((t - tB) * 1.3)}) rotate(-20)`);
    popAt(s.lSmr, 810, 140, t, m("modular", .55)); popAt(s.stu, 440, 300, t, h2("news", .5)); popAt(s.small, 810, 222, t, m("small", .5) + .5);
    eCam(s.C, t, [[tC, 810, 480, 1], [tD, 810, 470, 1.1]]); popAt(s.qCard, 810, 420, t, tC + .1, .95); popAt(s.nd, 810, 740, t, m("decided", .62)); eQRun(s.qC, 1440, 610, t, m("whether", .65));
    eCam(s.camD, t, [[tD, 810, 480, 1], [tD + 8, 780, 490, 1.06]]); popAt(s.ck, 700, 430, t, tD + .1, .88);
    s.rows.forEach((g, i) => { const X = [p("safety", .8), p("waste", .9), p("think", .9)], x = X[i], nx = i < 2 ? X[i + 1] : x + 1.6; op(g.tk, ramp(t, x, x + .2)); tf(g.tk, `translate(-20 0) scale(${Math.max(0, pop(t, x))})`); op(g.hl, .65 * on(t, x - .15, nx - .15, .2)); });
    s.exp.forEach((q, i) => { q.go(1320 + i * 120, 880, {dir: -1, walk: false}); op(q, ramp(t, tD + .3 + i * .15, tD + .5 + i * .15)); });
    xShow(s.bB, 1480, 945, 290 * Math.max(0, pop(t, t0 + .4)) + .01, xPz("sgB", t), t, {flip: true}); xShow(s.bMB, 130, 950, 280 * Math.max(0, pop(t, tB + .2)) + .01, xPz("sgM", t), t, {});
    xShow(s.bMC, 130, 950, 280, "sit", t, {}); xShow(s.bP, 100, 955, 250 * Math.max(0, pop(t, tD + .3)) + .01, xPz("sgP", t), t, {}); };
  return s; })();

/* ======================================================================================================================
   THE OPEN QUESTION (momo2, open). Momo's close-up -> a balance scale: "LOTS OF ENERGY LEFT" on one pan, "COST · PLUTONIUM · WASTE LEFT" on
   the other; the camera goes to each side as Heart says it; the scale wobbles and stays level; "What do YOU think?". Rule 4: no verdict. */
S.scale = (() => { const s = scene("scale", "#e0c3fc", "#c8b6ff"), st = xWhole(s);
  s.cam = nG(st); eBg(s.cam, "#e0c3fc", "#c8b6ff"); s.tint = eTint(s.cam, "#b8a6e8", "#a08ad6"); s.sc = nScale(s.cam);
  const pan = (q, icons, text, col, fs = 40) => { const ic = emo(q, 0, 200, 90, icons); const c = chip(q, text, col, {fs}); tf(c, "translate(0 380)"); c.ic = ic; return c; };
  s.cL = pan(s.sc.L, "🔋⚡", "LOTS OF ENERGY LEFT", "#2d6a4f"); s.cR = pan(s.sc.R, "💰🔒📦", "COST · PLUTONIUM · WASTE", "#e85d04", 36);
  s.dis = chip(st, "⚖️ A GOOD IDEA, OR NOT?", "#3a0ca3", {fs: 54}); s.you = chip(st, "What do YOU think?", "#f72585", {fs: 66});
  s.cuM = xCU(st, "momo", "#ffd6a5", "#fdffb6", d => { s.scM = nScale(d); tf(s.scM, "translate(1240 330) scale(.55)"); s.qM = eQ(d, 180); tf(s.qM, "translate(1240 130)"); });
  s.run = t => { const id = "open", a = (w, f) => xW(id, w, f), sg = xSeg(id), t0 = sg ? sg.t0 : 1e9, tS = a("some", .3), tO = a("others", .6), tW = a("what", .9);
    const zk = SHORT ? 1.0 : 1.3, xl = SHORT ? 810 : 400, xr = SHORT ? 810 : 1220;
    eCam(s.cam, t, [[t0 - .3, 810, 480, 1], [tS, 810, 480, 1], [tS + .8, xl, 520, zk], [tO, xl, 520, zk], [tO + .8, xr, 520, zk], [tW - .2, xr, 520, zk], [tW + .6, 810, 480, 1]]);
    op(s.tint, ease(ramp(t, tO, tO + .8))); tf(s.sc, "translate(810 300)"); const tilt = t < tS ? 3 * Math.sin(t * 2) : t < tO ? -9 * ease(ramp(t, tS, tS + .6)) : t < tW ? lerp(-9, 9, ease(ramp(t, tO, tO + .8))) : 9 * Math.exp(-(t - tW) * 1.5) * Math.cos((t - tW) * 6);
    s.sc.tilt(tilt); popAt(s.cL, 0, 380, t, a("energy", .45)); popAt(s.cR, 0, 380, t, a("costs", .7));
    if (!SHORT) { const onL = ramp(t, tS + .1, tS + .6) * (1 - ramp(t, tO + .1, tO + .5)), onR = ramp(t, tO - .1, tO + .3) * (1 - ramp(t, tW - .2, tW + .3));   // fix 12 Dec: the far pan's words would sit cut at the frame edge while the camera is on the other side
      const aL = a("energy", .45), aR = a("costs", .7); op(s.cR, ramp(t, aR - .05, aR + .1) * (1 - onL)); op(s.cR.ic, 1 - onL); op(s.cL, ramp(t, aL - .05, aL + .1) * (1 - onR)); op(s.cL.ic, 1 - onR); }
    popAt(s.dis, 810, 100, t, t0 + .1); op(s.dis, 1 - ramp(t, tS - .2, tS)); popAt(s.you, 810, 110, t, tW);
    if (xCUrun(s.cuM, "momo2", t)) { s.scM.tilt(8 * Math.sin(t * 3)); eQRun(s.qM, 1240, 130, t, xW("momo2", "good", .5)); } };
  return s; })();

/* ======================================================================================================================
   TEXTBOOK LINKS (tb). "📚 Textbook links!" and PRIMARY 6 -> "Energy can be converted from one form to another" -> on "In a nuclear power
   station" the board: things in one row (fuel pellet · hot water and steam · turbine · generator), energy in the row under it (nuclear
   energy · heat energy · kinetic energy · electrical energy), each lighting up on Heart's words; the camera starts close on the first two
   and pulls back on "The steam". Rule 10: one kind of label per row. */
S.recap = (() => { const s = scene("recap", "#caffbf", "#9bf6ff"), st = xWhole(s);
  s.A = nG(st); eBg(s.A, "#caffbf", "#9bf6ff"); s.tA = xT(s.A, 0, 0, "📚 Textbook links!", 110, "#3a0ca3", {class: ""}); s.bk = nG(s.A); el("rect", xA({x: -150, y: -110, width: 300, height: 220, rx: 18, fill: "#f4a261", "stroke-width": 7}), s.bk); el("rect", {x: -150, y: -110, width: 34, height: 220, fill: "#000", opacity: .2}, s.bk); xT(s.bk, 16, 22, "P6", 70, "#fff");
  s.B = nG(st); eBg(s.B, "#a2d2ff", "#6fa8dc"); s.cB = chip(s.B, "PRIMARY 6", "#f4a261", {fs: 52}); s.def = eNote(s.B, ["Energy can be converted", "from one form to another"], "#3a0ca3", 72);
  s.cyc = ["⚡", "🔥", "🌀", "💡"].map(e => emo(s.B, 0, 0, 110, e));
  s.C = nG(st); s.cam = nG(s.C); eBg(s.cam, "#fffaf0", "#f1faee"); const X = [110, 510, 910, 1310], col = ["#7b2cbf", "#e85d04", "#0077b6", "#2d6a4f"];
  s.th = X.map((x, i) => { const g = nG(s.cam); const ic = nG(g); if (i === 0) { const q = nPellet(ic, 110); tf(q, "translate(0 -40)"); } if (i === 1) { emo(ic, 0, -40, 150, "♨️"); } if (i === 2) { g.tb = nTurbine(ic, 100); tf(g.tb, "translate(0 -40)"); } if (i === 3) { const q = nGenerator(ic); tf(q, "translate(0 -40) scale(.85)"); }
    g.lab = xT(g, 0, 150, ["fuel pellet", "hot water and steam", "turbine", "generator"][i], 36, INK, {class: ""}); tf(g, `translate(${x} 470)`); return g; });
  s.en = X.map((x, i) => { const g = chip(s.cam, ["nuclear energy", "heat energy", "kinetic energy", "electrical energy"][i], col[i], {fs: 32}); return g; });
  s.ar = [0, 1, 2].map(i => { const q = arrowG(s.cam, "#adb5bd"); tf(q, `translate(${(X[i] + X[i + 1]) / 2} 800) scale(.42)`); return q; }); s.tintC = eTint(s.cam, "#d0e2f2", "#b8d0e6");
  s.run = t => { const a = (w, f) => xW("tb", w, f), t0 = SC.recap.t0, T1 = a("in", .25) - .1, T2 = a("in#2", .5) - .1, Tz = a("the#2", .75) - .1;
    xVis(s.A, t < T1); xVis(s.B, xIn(t, T1, T2)); xVis(s.C, t >= T2);
    popAt(s.tA, 810, 300, t, t0 - .1); popAt(s.bk, 810, 640, t, t0 + .3);
    popAt(s.cB, 810, 100, t, T1 + .1); popAt(s.def, 810, 360, t, a("energy", .4), .95);
    s.cyc.forEach((e, i) => { tf(e, `translate(${360 + i * 300} 700) scale(${Math.max(0, pop(t, a("converted", .5) + i * .25))})`); });
    eCam(s.cam, t, [[T2, 360, 600, 1.35], [Tz, 360, 600, 1.35], [Tz + .7, 760, 600, .84]]); op(s.tintC, ease(ramp(t, Tz, Tz + .7)));
    const W = [["fuel", "nuclear#2"], ["steam", "heat"], ["turbine", "kinetic"], ["generator", "electrical"]];
    s.th.forEach((g, i) => { const x = a(W[i][0], .5 + i * .1); op(g, (i < 2 || t > Tz + .5 ? .25 : 0) + (i < 2 || t > Tz + .5 ? .75 : 1) * ramp(t, x - .1, x + .1)); if (g.tb) g.tb.spin(t > x ? (t - x) * 300 : 0); });
    s.en.forEach((c, i) => { const x = a(W[i][1], .55 + i * .1) - .2; popAt(c, X[i], 800, t, x); });
    s.ar.forEach((q, i) => op(q, ramp(t, a(W[i + 1][1], .6), a(W[i + 1][1], .6) + .2))); };
  return s; })();

/* ======================================================================================================================
   TRY THIS (try): a kitchen table; the pupil lines up dominoes and pushes the first; they fall one by one -> on "That's like" two rows:
   dominoes / "one knocks the next" · atoms / "one split starts the next" (one split atom sends out neutrons that split more atoms). */
S.try = (() => { const s = scene("try", "#fdf0d5", "#f6d7a7"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); eBg(s.camA, "#fdf0d5", "#f6d7a7"); for (let i = 0; i < 9; i++) el("rect", {x: -200 + i * 240, y: 120, width: 200, height: 200, rx: 10, fill: "#fff", opacity: .4}, s.camA);
  s.kA = xKidN(s.camA); el("rect", xA({x: 560, y: 780, width: 1240, height: 56, rx: 12, fill: "#bc6c25", "stroke-width": 7}), s.camA); el("rect", {x: 600, y: 836, width: 40, height: 300, fill: "#99582a"}, s.camA); el("rect", {x: 1720, y: 836, width: 40, height: 300, fill: "#99582a"}, s.camA);
  s.dom = []; for (let i = 0; i < 9; i++) { const d = nDomino(s.camA, 170); tf(d, `translate(${700 + i * 110} 780)`); s.dom.push(d); }
  s.cA = chip(s.A, "🔍 TRY THIS!", "#e63946", {fs: 58});
  s.B = nG(st); eBg(s.B, "#e9f5db", "#cfe1b9"); s.r1 = nG(s.B); s.r2 = nG(s.B);
  el("rect", xA({x: -720, y: -170, width: 1400, height: 340, rx: 30, fill: "#fff", "stroke-width": 7}), s.r1); el("rect", xA({x: -720, y: -170, width: 1400, height: 340, rx: 30, fill: "#fff", "stroke-width": 7}), s.r2);
  xT(s.r1, -560, 20, "dominoes", 54, INK, {class: ""}); xT(s.r2, -560, 20, "atoms", 54, INK, {class: ""}); s.d1 = xT(s.r1, 410, 20, "one knocks the next", 46, "#e85d04", {class: ""}); s.d2 = xT(s.r2, 380, 20, "one split starts the next", 46, "#3a0ca3", {class: ""});
  s.md = []; for (let i = 0; i < 6; i++) { const d = nDomino(s.r1, 120); tf(d, `translate(${-375 + i * 70} 80)`); s.md.push(d); }   /* 18 Dec (checker): the last one falls clear of "one knocks the next" */
  s.at = []; [[0, 1, -320, 0], [1, 2, -150, -80], [1, 2, -150, 80], [2, 4, 20, -120], [2, 4, 20, -40], [2, 4, 20, 40], [2, 4, 20, 120]].forEach(([lv, n, x, y], i) => { const g = nG(s.r2); g.a = nNucleus(g, lv ? 30 : 36, 20 + i); g.lv = lv; g.x = x; g.y = y; s.at.push(g); });
  s.nl = []; [[-320, 0, -150, -80], [-320, 0, -150, 80], [-150, -80, 20, -120], [-150, -80, 20, -40], [-150, 80, 20, 40], [-150, 80, 20, 120]].forEach(([x1, y1, x2, y2], i) => { const n = nNeutron(s.r2, 10); n.p = [x1, y1, x2, y2]; n.lv = i < 2 ? 0 : 1; s.nl.push(n); });
  s.run = t => { const a = (w, f) => xW("try", w, f), t0 = SC.try.t0, tB = a("that's", .6) - .1, tp = a("push", .45);
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    eCam(s.camA, t, [[t0, 810, 480, 1], [a("dominoes", .3), 810, 480, 1], [tp - .2, 900, 600, 1.2], [tB, 980, 600, 1.2]]);
    tf(s.kA, "translate(420 1010)"); xBodyLife(s.kA, t); tf(s.kA.armN, `translate(10 -300) rotate(${-8 - 80 * ramp(t, tp - .5, tp - .1)})`);
    s.dom.forEach((d, i) => { op(d, ramp(t, a("dominoes", .3) + i * .06, a("dominoes", .3) + .1 + i * .06)); d.fall(ramp(t, tp + i * .32, tp + .3 + i * .32)); }); popAt(s.cA, 810, 110, t, t0);
    popAt(s.r1, 770, 290, t, tB + .1, .95); popAt(s.r2, 770, 700, t, a("one#2", .8) - .1, .95); op(s.d1, ramp(t, tB + .4, tB + .6)); op(s.d2, ramp(t, a("split", .85), a("split", .85) + .2));
    const loop = t2 => ((t2 % 2.4) + 2.4) % 2.4; s.md.forEach((d, i) => d.fall(ramp(loop(t - tB), .2 + i * .25, .45 + i * .25)));
    const ts = a("split", .85) - .3, k1 = ramp(t, ts, ts + .4), k2 = ramp(t, a("neutrons", .9) - .1, a("neutrons", .9) + .3), k3 = ramp(t, a("split#2", .93) - .1, a("split#2", .93) + .4);
    s.at.forEach(g => { const v = g.lv === 0 ? 1 : g.lv === 1 ? k2 : k3; tf(g, `translate(${g.x} ${g.y}) scale(${v * (g.lv === 0 ? 1 - .3 * k1 : 1)})`); });
    s.nl.forEach(n => { const k = n.lv === 0 ? ramp(t, ts + .2, ts + .2 + .6) : ramp(t, a("split#2", .93) - .5, a("split#2", .93)); const [x1, y1, x2, y2] = n.p; tf(n, `translate(${lerp(x1, x2, k)} ${lerp(y1, y2, k)})`); op(n, k > 0 && k < 1 ? 1 : 0); }); };
  return s; })();

/* ======================================================================================================================
   THINK ABOUT IT (think): "🤔 Think about it!"; a power station and, beside it, an atom splitting -> on "The Sun" the Sun, and an inset of two
   tiny atoms with a "?" between them -> "Answer next time!". No answer is given (EP25). */
S.think = (() => { const s = scene("think", "#3a0ca3", "#7209b7"), st = xWhole(s);
  s.A = nG(st); eBg(s.A, "#3a0ca3", "#7209b7"); el("rect", {x: -700, y: 820, width: 3300, height: 600, fill: "#2d6a4f"}, s.A); s.title = xT(s.A, 0, 0, "🤔 Think about it!", 100, "#ffe14d"); s.stn = nStation(s.A);
  s.inA = nG(s.A); el("circle", xA({r: 230, fill: "#fffaf0", "stroke-width": 8}), s.inA); s.big = nNucleus(s.inA, 80, 5); s.f1 = nNucleus(s.inA, 56, 6); s.f2 = nNucleus(s.inA, 48, 7); s.nn = [0, 1].map(() => nNeutron(s.inA, 14));
  s.lA = g19Label(s.A, "splitting atoms", "#3a0ca3", 46);
  s.B = nG(st); s.camB = nG(s.B); eBg(s.camB, "#03045e", "#3a0ca3"); seed = 5; for (let i = 0; i < 40; i++) el("circle", {cx: -100 + rnd() * 1900, cy: -40 + rnd() * 1000, r: 2 + rnd() * 4, fill: "#fff", opacity: .7}, s.camB);
  s.sun = g19Sun(s.camB, 240); s.inB = nG(s.camB); el("circle", xA({r: 230, fill: "#fffaf0", "stroke-width": 8}), s.inB); s.t1 = nNucleus(s.inB, 34, 8, 2); s.t2 = nNucleus(s.inB, 34, 9, 2); s.qB = eQ(s.inB, 130, "#e85d04");
  s.lB = g19Label(s.camB, "inside the Sun", "#e85d04", 44); s.ans = chip(s.B, "Answer next time!", "#f72585", {fs: 60});
  s.run = t => { const a = (w, f) => xW("think", w, f), t0 = SC.think.t0, tB = a("the", .45) - .1;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    popAt(s.title, 810, 120, t, t0 - .2); tf(s.stn, `translate(560 820) scale(${.95 * Math.max(0, pop(t, a("nuclear", .3)))})`);
    popAt(s.inA, 1260, 540, t, a("energy", .4)); const k = ramp(t, a("splitting", .55), a("splitting", .55) + .6), w = Math.sin(t * 22) * 4 * ramp(t, a("splitting", .55) - .6, a("splitting", .55));
    tf(s.big, `translate(${w} 0) scale(${1 - k})`); op(s.big, k < 1 ? 1 : 0); tf(s.f1, `translate(${-110 * k} ${-50 * k}) scale(${k})`); tf(s.f2, `translate(${110 * k} ${60 * k}) scale(${k})`);
    s.nn.forEach((n, i) => { tf(n, `translate(${(i ? 1 : -1) * 190 * k} ${(i ? -1 : 1) * 160 * k})`); op(n, k > 0 ? 1 : 0); }); popAt(s.lA, 1260, 830, t, a("splitting", .55));
    eCam(s.camB, t, [[tB, 810, 480, 1], [tB + 8, 760, 480, 1.12]]); tf(s.sun, `translate(560 500) scale(${Math.max(0, pop(t, tB + .1))})`);
    popAt(s.inB, 1250, 560, t, a("atoms#2", .55)); const j = .5 + .5 * Math.sin(t * 2); tf(s.t1, `translate(${-90 + 20 * j} 0)`); tf(s.t2, `translate(${90 - 20 * j} 0)`); tf(s.qB, `translate(0 ${-150}) scale(${Math.max(0, pop(t, a("what", .9)))})`);
    popAt(s.lB, 1250, 840, t, a("inside", .9)); popAt(s.ans, 810, 110, t, a("answer", .95) - .2); };
  return s; })();

/* ======================================================================================================================
   CLOSE: "So remember." The CFG.close rows pop on Heart's words, the camera slowly moving in -> on "What would you choose?" back to the
   supermarket bin: the pupil and the three buddies look at a drawing of a fuel rod with two arrows, STORE / RECYCLE. */
S.close = (() => { const s = scene("close", "#3a0ca3", "#7209b7"), st = xWhole(s), CL = CFG.close || {rows: []};
  s.A = nG(st); s.camA = nG(s.A); s.bgA = eBg(s.camA, "#3a0ca3", "#7209b7"); s.cardA = el("rect", xA({x: 250, y: 160, width: 1150, height: 680, rx: 50, fill: "#fffaf0", "stroke-width": 9}), s.camA);
  s.rem = chip(s.camA, "🧠 What do we remember?", "#f72585", {fs: 56});
  s.rows = CL.rows.map(r => { const g = nG(s.camA); el("circle", xA({r: 66, fill: r[4]}), g); emo(g, 0, 0, 76, r[0]); xT(g, 98, 20, r[1], 54, r[4], {class: "", "text-anchor": "start"}); g.w = r[2]; return g; });
  s.rb = ["momo", "pip", "basil"].map(w => xBud(s.A, w));   // v3: each buddy gives its own row
  s.B = nG(st); nShop(s.B); s.binB = nBin(s.B); s.kid = xKidN(s.B); s.bud = ["pip", "momo", "basil"].map(w => xBud(s.B, w));
  s.sign = nG(s.B); el("rect", xA({x: -330, y: -230, width: 660, height: 460, rx: 30, fill: "#fff", "stroke-width": 8}), s.sign); const r = nRod(s.sign, 300, 54); tf(r, "translate(0 -10)");
  [["STORE", -1, "#3a86ff"], ["RECYCLE", 1, "#2d6a4f"]].forEach(([n, d, c]) => { const q = arrowG(s.sign, c); tf(q, `translate(${d * 140} -40) scale(${d * .8} .8)`); xT(s.sign, d * 200, 120, n, 50, c, {class: ""}); });
  s.ch = chip(s.B, "What would YOU choose?", "#f72585", {fs: 64});
  s.run = t => { const R = ["closeM", "closeP", "closeB"], t0 = SC.close.t0, tB = xSeg("close2") ? xW("close2", "what", .1) - .1 : SC.close.t1 - 2;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    eCam(s.camA, t, [[t0, 810, 480, 1], [tB, 800, 490, 1.03]]); popAt(s.rem, 825, 130, t, t0 - .1); set(s.cardA, "fill", t > xW("closeB", "but", .1) - .1 ? "#ffe5c2" : "#fffaf0");
    s.rows.forEach((g, i) => popAt(g, 345, 310 + i * 220, t, xW(R[i], g.w, .3 + i * .1) - .15));
    s.rb.forEach((b, i) => xShow(b, 125, 410 + i * 220, 200 * Math.max(0, pop(t, t0 + .15 + i * .12)) + .01, xPz(R[i], t), t, {}));
    tf(s.binB, "translate(1420 880) scale(.85)"); tf(s.kid, "translate(1150 880) scale(.75)"); xBodyLife(s.kid, t);
    s.bud.forEach((b, i) => xShow(b, [170, 400, 630][i], 900, 330, "thinking", t, {flip: i === 2}));
    popAt(s.sign, 820, 440, t, tB + .1, .62); popAt(s.ch, 810, 205, t, tB + .3); /* 18 Dec (checker): the sign sits above the buddies, clear of Basil's face */ };
  return s; })();

/* Shorts: "Watch the full episode": soft rays, the pellet (you) beside its energy bar past 90 %, the buddies, the episode card */
S.watchS = (() => { const s = scene("watchS", "#240046", "#7b2cbf"), st = xWhole(s);
  eBg(st, "#240046", "#7b2cbf"); s.rays = el("g", {opacity: .14}, st); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; el("path", {d: `M0 0 L${1900 * Math.cos(a)} ${1900 * Math.sin(a)} L${1900 * Math.cos(a + .14)} ${1900 * Math.sin(a + .14)} Z`, fill: "#fff"}, s.rays); }
  s.pel = nPellet(st, 170, {you: true}); s.bar = nBar(st, 440, 110); s.bar.querySelectorAll("text").forEach(e => { if (e.textContent === "0%" || e.textContent === "100%") { e.setAttribute("fill", "#fff"); e.setAttribute("class", "out"); } });   /* white on the dark card */ s.bd = ["pip", "momo", "basil"].map(w => xBud(st, w)); s.c = chip(st, "▶ TheOneApp, Explored · EP 24", "#f72585", {fs: SHORT ? 46 : 52});
  s.run = t => { const t0 = SC.watchS.t0; tf(s.rays, `translate(810 330) rotate(${t * 8})`);
    tf(s.pel, `translate(620 ${330 + 10 * Math.sin(t * 2)}) scale(${Math.max(0, pop(t, t0 - .1))})`); tf(s.bar, `translate(1000 ${560}) scale(${Math.max(0, pop(t, t0))})`); s.bar.k(.95 * ease(ramp(t, t0, t0 + 1)));
    s.bd.forEach((b, i) => xShow(b, SHORT ? 520 + i * 270 : 470 + i * 340, SHORT ? 930 : 900, SHORT ? 300 : 330, ["thinking", "cheer", "surprised"][i], t, {flip: i === 2}));   /* 18 Dec: clear of YouTube's buttons and of "0%" */ popAt(s.c, 810, 990, t, t0 + .2); };
  return s; })();

/* "NOW YOU KNOW!": Pip, Momo and Basil say it with Heart (their mouths move with her line), then cheer as the confetti flies. */
(function () { const N = S.nyk; if (!N) return; const g = el("g", {}, N.stage); N.buds = ["pip", "momo", "basil"].map(w => xBud(g, w));
  const R0 = N.run; N.run = t => { R0(t); const sg = xSeg("nyk"); if (!sg) return; const t1 = sg.t1 + .1;
    xTalk.all = true; const X = SHORT ? [250, 540, 830] : [140, 600, 1060], Y = SHORT ? 1090 : 1000, H = SHORT ? 290 : 300;   /* 18 Dec: in a Short, clear of YouTube's buttons (right 160 px, bottom 320 px) */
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
  const X = SHORT ? [400, 760, 1120] : [330, 810, 1290], IY = 280, FY = 1000, BH = SHORT ? 400 : 360, SK = SHORT ? .86 : 1;   /* 18 Dec: in a Short, SUBSCRIBE and Basil keep out of the right 160 px */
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
    [sx, sy] = popK(t, sub - .1, sub + B); const son = t >= sub + B + .05; tf(s.sub, `translate(${X[2]} ${IY}) scale(${sx * SK} ${sy * SK})`);
    set(s.subR, "fill", son ? "#5E6B7A" : "#E1251B"); op(s.subOff, son ? 0 : 1); op(s.subOn, son ? 1 : 0); ringRun(s.ring3, t, sub + B + .05);
    const uc = t - sub - B - .05; s.conf.forEach((c, i) => { if (uc < 0 || uc > 1.6) { op(c.g, 0); return; } op(c.g, 1 - ramp(uc, 1.1, 1.6));
      tf(c.g, `translate(${X[2] + Math.cos(c.a) * c.v * uc} ${IY + Math.sin(c.a) * c.v * uc * .8 + 420 * uc * uc}) rotate(${uc * 360 + i * 25})`); });
    // the buddies: each hops and points as its beat lands, then all three cheer and wave (short bursts, never a held raised arm)
    const end = sub + B + .5;
    [like, bell, sub].forEach((tb, i) => { const b = s.buds[i], hop = 46 * Math.max(0, Math.sin(Math.PI * clamp((t - (tb + B - .25)) / .5))), ce = end + i * .2;
      const pose = t < tb + B - .3 ? "sit" : t < tb + B + .45 ? "pointing" : t < ce ? "sit" : t < ce + 1.4 ? "cheer" : t < ce + 1.9 ? "sit" : t < ce + 3.1 ? "waving" : "sit";
      const k = Math.max(0, pop(t, SC.subx.t0 - .35 + i * .08, .4)); xShow(b, X[i], FY - hop - (pose === "cheer" ? 24 * Math.abs(Math.sin((t - ce) * 6)) : 0), BH * k + .01, pose, t, {flip: i === 2}); }); };
  return s; })();
