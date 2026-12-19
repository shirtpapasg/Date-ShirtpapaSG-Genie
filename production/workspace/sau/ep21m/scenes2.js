/* ep21m/scenes2.js: TheOneApp, Explored EP21, the second half: around the world (India, the USA), textbook links, try this, think about it,
   the close; the "Now you know!" buddies and the like-and-subscribe beat as EP24. Load after ep21m/scenes.js (eBg, eCam, eNote, eBar, eBadge).
   Rule 9: the maps are real (Natural Earth 1:50m countries and US states); places sit at their real longitude and latitude (Chennai, Hawaii,
   the Sierra Nevada, Arizona); an atmospheric river is drawn as a map ribbon, never as a white puff. Rule 10: one kind of label per row.
   House rule: every panel either cuts or moves the camera at least every 10 s (hold_check). Every frame depends only on t. */

/* ======================================================================================================================
   INDIA (in1). The real India map; "📍 INDIA"; a bar "INDIA · JUNE-SEPTEMBER ≈ 3/4 of the year's rain" fills to three-quarters -> on "But
   Tamil Nadu" the camera moves in on Tamil Nadu (lit); a pin on Chennai on "Chennai"; a second bar "TAMIL NADU · OCTOBER-DECEMBER ≈ 1/2" fills
   to half on "half"; on "winds" arrows from the northeast over the Bay of Bengal -> on "twenty twenty-six" a calendar "OCT 15" and the card
   "2026: BEGAN 15 OCTOBER (India Meteorological Department)". */
S.worldIN = (() => { const s = scene("worldIN", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO21.IN;
  s.cam = nG(st); g19Map(s.cam, M, {main: "india", mainCol: "#ffd166", land: "#d8f3dc", sea: "#4ea8de"}); s.tn = el("path", {d: M.tn, fill: "#f4a261", stroke: INK, "stroke-width": 4, "stroke-linejoin": "round", opacity: 0}, s.cam);
  xT(s.cam, M.bay[0] + 130, M.bay[1] + 150, "Bay of Bengal", 34, "#fff"); s.pin = g19Pin(s.cam, "#e63946", .7); s.lCh = g19Label(s.cam, "Chennai", INK, 32); s.lTn = g19Label(s.cam, "Tamil Nadu", "#e85d04", 30);
  s.ne = [[[1120, 420], [1040, 510], [940, 600], [800, 690]], [[1220, 520], [1130, 600], [1020, 680], [880, 760]]].map(P => vFat(s.cam, P, 26, "#e0fbfc"));
  s.lbl = g19Label(st, "📍 INDIA", "#3a86ff", 54);
  s.b1 = nG(st); el("rect", xA({x: -480, y: -120, width: 960, height: 240, rx: 30, fill: "#fff", "stroke-width": 7, filter: "url(#sh)"}), s.b1); xT(s.b1, 0, -44, "INDIA · JUNE-SEPTEMBER", 50, "#3a86ff", {class: ""}); s.bar1 = eBar(s.b1, 860, 84, "#3a86ff", "≈ 3/4 of the year's rain"); tf(s.bar1, "translate(0 50)");
  s.b2 = nG(st); el("rect", xA({x: -480, y: -120, width: 960, height: 240, rx: 30, fill: "#fff", "stroke-width": 7, filter: "url(#sh)"}), s.b2); xT(s.b2, 0, -44, "TAMIL NADU · OCTOBER-DECEMBER", 50, "#e85d04", {class: ""}); s.bar2 = eBar(s.b2, 860, 84, "#f4a261", "≈ 1/2 of the year's rain"); tf(s.bar2, "translate(0 50)");
  s.cal = vCal(st, "OCT", "", "", "#e85d04", 260); xT(s.cal, 0, 70, "15", 110, INK, {class: ""}); s.card = eNote(st, ["2026: BEGAN 15 OCTOBER", "(India Meteorological Department)"], "#e85d04", 46);
  s.run = t => { const a = (w, f) => xW("in1", w, f), t0 = SC.worldIN.t0, tB = a("but", .3) - .1, tch = a("chennai", .35), th = a("half", .45), tw = a("winds", .75), t26 = xHas("in1", "twenty") ? a("twenty", .85) - .1 : 1e9;
    eCam(s.cam, t, [[t0, 820, 520, 1], [tB, 830, 560, 1.05], [tB + 1.6, M.chennai[0] + 40, M.chennai[1] - 20, 1.75], [tw - .6, M.chennai[0] + 60, M.chennai[1] - 30, 1.7], [tw + .5, 880, 600, 1.02], [t26 - .1, 880, 600, 1.02], [t26 + .7, M.chennai[0] + 160, M.chennai[1] - 10, 1.45]]);
    popAt(s.lbl, 300, 90, t, t0 + .1); op(s.lbl, ramp(t, t0 + .05, t0 + .2) * (1 - ramp(t, tB, tB + .3)));
    pCard(s.b1, t, a("three-quarters", .3) - .1, tB + .2, 810); s.bar1.k(.75 * ease(ramp(t, a("three-quarters", .3), a("three-quarters", .3) + 1.4)));
    op(s.tn, ramp(t, tB + .2, tB + .8)); g19PinRun(s.pin, M.chennai[0], M.chennai[1], t, tch, .7); popAt(s.lCh, M.chennai[0] + 90, M.chennai[1] + 6, t, tch + .15, .8); popAt(s.lTn, M.tnLab[0] - 60, M.tnLab[1] + 30, t, tB + .4, .8);
    pCard(s.b2, t, th - .3, tw + .1, 810); s.bar2.k(.5 * ease(ramp(t, th, th + 1.2))); s.ne.forEach((g, i) => g.grow(ramp(t, tw - .2 + i * .25, tw + .8 + i * .25), t));
    popAt(s.cal, 230, 330, t, t26 + .2, .8); pCard(s.card, t, t26 + .4, SC.worldIN.t1 + .5, 810); };
  return s; })();

/* ======================================================================================================================
   THE USA (us1, us2). The real map of the western USA and the Pacific: California lit; on "atmospheric rivers" a long ribbon of water vapour
   grows from the tropics near Hawaii to California; key word ATMOSPHERIC RIVER · EXTRA; the card "30-50% OF THE WEST COAST'S YEARLY RAIN AND
   SNOW (NOAA)" -> on "At the mountains" a side view: the ribbon's moist air reaches the Sierra Nevada, rises up the slope, cools (a cloud
   builds), rain on the lower slope and snow on the top -> us2: Arizona (the real outline) in summer heat, a tall storm cloud far off; the card
   "ARIZONA'S MONSOON: 15 JUNE-30 SEPTEMBER (National Weather Service)". */
S.worldUS = (() => { const s = scene("worldUS", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO21.USW, Z = GEO21.AZ;
  s.A = nG(st); s.cam = nG(s.A); g19Map(s.cam, M, {main: "usa", mainCol: "#d8f3dc", land: "#e9f5db", sea: "#4ea8de", lines: "states"}); el("path", {d: M.ca, fill: "#ffd166", stroke: INK, "stroke-width": 4, "stroke-linejoin": "round"}, s.cam);
  el("path", {d: M.hawaii, fill: "#d8f3dc", stroke: INK, "stroke-width": 3}, s.cam);
  s.ar = vFat(s.cam, M.ar, 70, "#90e0ef"); set(s.ar.f, "stroke-opacity", .85); s.lAr = g19Label(s.cam, "a long river of water vapour in the sky", "#0077b6", 46); s.lHi = g19Label(s.cam, "Hawaii", INK, 40); s.lCa = g19Label(s.cam, "California", INK, 40);
  s.kw = chip(s.A, "ATMOSPHERIC RIVER · EXTRA", "#7209b7", {fs: 50}); s.lbl = g19Label(s.A, "📍 USA", "#3a86ff", 54); s.noaa = eNote(s.A, ["30-50% OF THE WEST COAST'S", "YEARLY RAIN AND SNOW (NOAA)"], "#0077b6", 44);
  s.B = nG(st); s.camB = nG(s.B); eBg(s.camB, "#a2d2ff", "#e3f2fd"); el("rect", {x: -700, y: 820, width: 900, height: 800, fill: xGrad([[0, "#48cae4"], [1, "#0077b6"]])}, s.camB);
  el("path", xA({d: "M150 840 Q400 800 600 700 L900 360 L1020 300 L1120 360 L1400 640 L1800 760 V1500 H150 Z", fill: "#95d5b2", "stroke-width": 7}), s.camB);
  el("path", xA({d: "M880 380 L1020 300 L1150 390 Q1080 400 1020 370 Q950 400 880 380 Z", fill: "#fff", "stroke-width": 5}), s.camB); s.lSn = g19Label(s.camB, "Sierra Nevada", INK, 40);
  s.cl = g19Puff(s.camB, 520, 7, "#dfe6ee"); s.cl2 = g19Base(s.camB, 520, "#8d99ae", 9); s.up = vFat(s.camB, [[-150, 720], [300, 700], [620, 600], [800, 420], [880, 230]], 40, "#90e0ef");
  s.rainB = vRain(xClip(s.camB, ["rect", {x: 480, y: 330, width: 470, height: 560}]), 30, 61, "#4361ee", 5); s.rainB.r.forEach(q => { q.x = 560 + (q.x + 500) / 2700 * 560; }); s.snow = []; seed = 8; for (let i = 0; i < 22; i++) s.snow.push({e: xT(s.camB, 0, 0, "❄", 46, "#fff", {class: "emo"}), x: 880 + rnd() * 280, p: rnd()});
  s.lB = [["rises", 520, 520], ["cools", 760, 170], ["rain", 560, 900], ["snow", 1260, 260]].map(([n, x, y]) => { const g = g19Label(s.camB, n, n === "rain" || n === "snow" ? "#0077b6" : "#e85d04", 44); g.xy = [x, y]; return g; });
  s.C = nG(st); s.camC = nG(s.C); g19Map(s.camC, Z, {land: "#f6e7c1", sea: "#4ea8de", lines: "states"}); el("path", {d: Z.az, fill: "#f4a261", stroke: INK, "stroke-width": 5, "stroke-linejoin": "round"}, s.camC);
  s.sun = nG(s.camC, {transform: `translate(${Z.phx[0] - 300} ${Z.phx[1] - 300})`}); g19Sun(s.sun, 60);   /* 12 Dec: the kit Sun, animated (was a still emoji) */ s.stm = nG(s.camC);   /* 12 Dec: a towering storm cloud (cumulonimbus) with a rain shaft and a gentle flash inside, not a small puff */
  s.stmR = el("path", {d: "M-120 0 L-170 330 H130 L110 0 Z", fill: "#6c8ebf", opacity: .45}, s.stm); s.stmT = g19Tower(s.stm); s.stmT.grow(1); op(s.stmT.glow, 0);
  s.lAz = g19Label(s.camC, "Arizona", INK, 44); s.az = eNote(s.C, ["ARIZONA'S MONSOON: 15 JUNE-30 SEPTEMBER", "(National Weather Service)"], "#e85d04", 44); s.sum = chip(s.C, "☀️ SUMMER", "#e85d04", {fs: 50});
  s.run = t => { const a = (w, f) => xW("us1", w, f), b = (w, f) => xW("us2", w, f), t0 = SC.worldUS.t0, tB = a("at", .6) - .1, u2 = xSeg("us2"), tC = u2 ? u2.t0 - .15 : 1e9, tat = a("atmospheric", .4);
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    eCam(s.cam, t, [[t0, M.caLab[0] - 100, M.caLab[1] + 120, 1.2], [tat - .3, M.caLab[0] - 150, M.caLab[1] + 150, 1.1], [tat + 2, 700, 560, .95], [tB, 680, 560, .92]]);
    popAt(s.lbl, 300, 90, t, t0 + .1); op(s.lbl, ramp(t, t0 + .05, t0 + .2) * (1 - ramp(t, tat, tat + .3))); popAt(s.lCa, M.caLab[0] + 40, M.caLab[1] - 40, t, a("california's", .4), .8);
    popAt(s.lHi, M.hi[0] + 30, M.hi[1] + 110, t, tat + .4, .9); s.ar.grow(ramp(t, tat - .1, tat + 1.6), t); popAt(s.kw, 810, 80, t, tat + .1); popAt(s.lAr, 560, 430, t, a("long", .5), .9);
    pCard(s.noaa, t, a("vapour", .6) + .3, tB + .3, 820);
    // B: the mountains
    eCam(s.camB, t, [[tB, 700, 520, 1.12], [tB + 5, 810, 480, 1]]); popAt(s.lSn, 1020, 210, t, tB + .2, .85); s.up.grow(ramp(t, tB + .1, a("rises", .6) + .5), t);
    const kc = ease(ramp(t, a("cools", .4) - .3, a("cools", .4) + .8)); tf(s.cl, `translate(900 280) scale(${kc})`); tf(s.cl2, `translate(900 282) scale(${kc})`);
    s.rainB.run(t, .1, 1.4, ramp(t, a("pours", .4), a("pours", .4) + .3));
    const ks = ramp(t, a("snow", .5), a("snow", .5) + .3); s.snow.forEach(o => { const u = ((o.p + t * .25) % 1); tf(o.e, `translate(${o.x + 20 * Math.sin(t + o.p * 6)} ${240 + u * 140})`); op(o.e, ks * Math.sin(u * Math.PI)); });
    s.lB.forEach((g, i) => { const x = a(["rises", "cools", "pours", "snow"][i], .5); popAt(g, g.xy[0], g.xy[1], t, x, .9); });
    // C: Arizona's monsoon
    eCam(s.camC, t, [[tC, Z.phx[0], Z.phx[1] - 60, 1.15], [tC + 4, Z.phx[0] + 60, Z.phx[1] - 80, 1.05]]); popAt(s.lAz, Z.phx[0] - 40, Z.phx[1] + 120, t, b("arizona", .8), .9);
    tf(s.stm, `translate(${Z.phx[0] + 120} ${Z.phx[1] - 40}) scale(${.28 * Math.max(0, pop(t, tC + .4)) * (1 + .02 * Math.sin(t))})`);
    { const fl = (t - tC) % 2.6; op(s.stmT.glow, fl > 1.6 && fl < 2.1 ? Math.sin((fl - 1.6) / .5 * Math.PI) * .8 : 0); set(s.stmR, "opacity", .35 + .1 * Math.sin(t * 3)); } popAt(s.sum, 810, 90, t, b("summer", .4)); pCard(s.az, t, b("summer", .4) + .3, SC.worldUS.t1 + .5, 820); };
  return s; })();

/* ======================================================================================================================
   TEXTBOOK LINKS (tb). "📚 Textbook links!" -> on "In Primary Five" the chip PRIMARY 5 and the definition "The continuous movement of water
   from the Earth to the sky and back to the Earth again is called the water cycle." -> on "Evaporation" the board: things in one row (sea ·
   water vapour · cloud · rain), processes in the row under it (evaporation · rises, loses heat · condensation · falls); evaporation and
   condensation light up on her words -> on "wind" the camera moves in on evaporation; wind streaks; "WIND: WATER EVAPORATES FASTER". */
S.recap = (() => { const s = scene("recap", "#caffbf", "#9bf6ff"), st = xWhole(s);
  s.A = nG(st); eBg(s.A, "#caffbf", "#9bf6ff"); s.tA = xT(s.A, 0, 0, "📚 Textbook links!", 110, "#3a0ca3", {class: ""}); s.bk = nG(s.A); el("rect", xA({x: -150, y: -110, width: 300, height: 220, rx: 18, fill: "#4cc9f0", "stroke-width": 7}), s.bk);
  el("rect", {x: -150, y: -110, width: 34, height: 220, fill: "#000", opacity: .2}, s.bk); xT(s.bk, 16, 22, "P5", 70, "#fff");
  s.B = nG(st); eBg(s.B, "#a2d2ff", "#6fa8dc"); s.cB = chip(s.B, "PRIMARY 5", "#4cc9f0", {fs: 52});
  s.def = eNote(s.B, ["The continuous movement of water from the Earth", "to the sky and back to the Earth again", "is called the water cycle."], "#3a0ca3", 52, true);
  s.C = nG(st); s.cam = nG(s.C); eBg(s.cam, "#fffaf0", "#f1faee"); const X = [220, 580, 940, 1300];   /* 12 Dec: closer together, clear of the KEY WORDS shelf */
  s.wC = pWind(s.cam, 8, 71, "#2a9d8f");   /* 12 Dec: the wind drawn behind the chips (it struck through "rises, loses heat") */
  s.th = X.map((x, i) => { const g = nG(s.cam), ic = nG(g, {transform: "translate(0 -60)"});
    if (i === 0) { el("rect", xA({x: -150, y: -20, width: 300, height: 120, rx: 20, fill: "#48cae4", "stroke-width": 6}), ic); el("path", {d: "M-130 10 q30 -16 60 0 t60 0 t60 0 t60 0", fill: "none", stroke: "#fff", "stroke-width": 6}, ic); }
    if (i === 1) { for (let k = 0; k < 3; k++) el("path", {d: `M${-70 + k * 70} 80 q22 -50 0 -100 q-22 -50 0 -100`, fill: "none", stroke: "#4cc9f0", "stroke-width": 9, "stroke-dasharray": "3 20", "stroke-linecap": "round"}, ic); }
    if (i === 2) { el("ellipse", xA({cx: 0, cy: 0, rx: 150, ry: 85, fill: "#fff", "stroke-width": 6}), ic); seed = 4; for (let k = 0; k < 14; k++) tf(wDrop(ic, 11), `translate(${(rnd() - .5) * 220} ${(rnd() - .5) * 100})`); }
    if (i === 3) { for (let k = 0; k < 5; k++) tf(wRain(ic, 20), `translate(${-100 + k * 50} ${-40 + (k % 2) * 60})`); }
    g.lab = xT(g, 0, 120, ["sea", "water vapour", "cloud", "rain"][i], 46, INK, {class: ""}); tf(g, `translate(${x} 360)`); return g; });
  s.pr = X.map((x, i) => { const g = chip(s.cam, ["evaporation", "rises, loses heat", "condensation", "falls"][i], ["#e85d04", "#6c757d", "#0077b6", "#6c757d"][i], {fs: 36}); return g; });
  s.ar = [0, 1, 2].map(i => { const q = arrowG(s.cam, "#adb5bd"); tf(q, `translate(${(X[i] + X[i + 1]) / 2 + (i === 1 ? 20 : 0)} 300) scale(.5)`); return q; });
  s.rl = [xT(s.cam, -40, 480, "", 30, "#6c757d", {class: ""})];
  s.back = g19Head(el("path", {d: `M${X[3]} 700 Q${(X[0] + X[3]) / 2} 830 ${X[0] + 20} 712`, fill: "none", stroke: "#adb5bd", "stroke-width": 12, "stroke-dasharray": "4 22", "stroke-linecap": "round"}, s.cam));   /* 12 Dec: the rain goes back to the sea: the cycle closes */ s.fast = chip(s.C, "WIND: WATER EVAPORATES FASTER", "#e85d04", {fs: 48}); s.tintC = eTint(s.cam, "#e0fbfc", "#caf0f8");
  s.run = t => { const a = (w, f) => xW("tb", w, f), t0 = SC.recap.t0, T1 = a("in", .2) - .1, T2 = a("evaporation", .5) - .1, Tw = a("wind", .8) - .1;
    xVis(s.A, t < T1); xVis(s.B, xIn(t, T1, T2)); xVis(s.C, t >= T2);
    popAt(s.tA, 810, 300, t, t0 - .1); popAt(s.bk, 810, 640, t, t0 + .3); popAt(s.cB, 810, 110, t, T1 + .1); popAt(s.def, 810, 470, t, T1 + .4, .95);
    eCam(s.cam, t, [[T2, 880, 500, 1], [Tw, 880, 490, 1], [Tw + .8, 370, 470, 1.5]]);   /* 12 Dec: the rain clear of the KEY WORDS shelf */ op(s.tintC, ease(ramp(t, Tw, Tw + .8)));
    const W = ["evaporation", "", "condensation", ""]; s.th.forEach((g, i) => popAt(g, X[i], 360, t, T2 + .1 + i * .2));
    s.pr.forEach((c, i) => { const x = W[i] ? a(W[i], .5) : T2 + .5 + i * .2; tf(c, `translate(${X[i]} 640) scale(${Math.max(0, pop(t, x)) * (W[i] ? 1 : .85)})`); op(c, ramp(t, x - .05, x + .1) * (W[i] ? 1 : .7)); });
    s.ar.forEach((q, i) => op(q, ramp(t, T2 + .4 + i * .2, T2 + .6 + i * .2))); op(s.back, ramp(t, T2 + 1.2, T2 + 1.5)); set(s.back, "stroke-dashoffset", -t * 40); s.wC.run(t, ramp(t, Tw, Tw + .5), 1.2, 1); popAt(s.fast, 810, 600, t, a("faster", .5));
    const fo = 1 - ramp(t, Tw, Tw + .5); [s.th[2], s.th[3], s.pr[2], s.pr[3], s.ar[1], s.ar[2], s.back].forEach(e => op(e, +(e.getAttribute("opacity") ?? 1) * fo));   /* 12 Dec: on the zoom only sea and vapour stay (the cloud was cut by the edge, under the shelf) */   /* 12 Dec: above the caption, clear of the chips */ };
  return s; })();

/* ======================================================================================================================
   TRY THIS (try). "🔍 TRY THIS!" A kitchen table: a grown-up and the pupil; a ruler is taped to a clear straight-sided plastic cup, zero at the
   bottom: "a rain gauge!" -> on "open ground" the cup on open grass in a garden, far from a drain and off any ledge; rain falls -> on "After" the
   sky clears; the grown-up and the pupil read "12 mm"; card "NEVER ON A LEDGE · NEVER NEAR A DRAIN · CHECK AFTER THE RAIN, NOT IN A STORM". */
S.try = (() => { const s = scene("try", "#fdf0d5", "#f6d7a7"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); eBg(s.camA, "#fdf0d5", "#f6d7a7"); for (let i = 0; i < 9; i++) el("rect", {x: -200 + i * 240, y: 120, width: 200, height: 200, rx: 10, fill: "#fff", opacity: .4}, s.camA);
  el("rect", xA({x: 300, y: 780, width: 1300, height: 56, rx: 12, fill: "#bc6c25", "stroke-width": 7}), s.camA); el("rect", {x: 340, y: 836, width: 40, height: 300, fill: "#99582a"}, s.camA); el("rect", {x: 1520, y: 836, width: 40, height: 300, fill: "#99582a"}, s.camA);
  s.adA = vAdult(s.camA, "#2a9d8f"); s.kA = xKidN(s.camA); s.cupA = vGauge(s.camA, 12, 30, 200); s.rulA = vRulerV(s.camA, 15, 30, {w: 90, col: "#ffd166"}); s.tape = el("rect", xA({x: -40, y: -14, width: 80, height: 28, rx: 4, fill: "#f8f9fa", "stroke-width": 3}), s.camA);
  s.zero = pLab(s.camA, -220, 40, "0 at the bottom", "#e85d04", 40); s.cA = chip(s.A, "🔍 TRY THIS! (with a grown-up)", "#e63946", {fs: 54}); s.gL = g19Label(s.camA, "a rain gauge!", "#0077b6", 50);
  s.B = nG(st); s.camB = nG(s.B); s.sky = xBg(s.camB, xGrad([[0, "#9aa8b8"], [1, "#d7dee5"]])); s.skyC = eTint(s.camB, "#90e0ef", "#e0fbfc"); el("rect", {x: -700, y: 700, width: 3300, height: 900, fill: xGrad([[0, "#74c69d"], [1, "#40916c"]])}, s.camB);
  tf(vBlock(s.camB, 520, 420, "#f1e3c8", "#e07a5f", {void: false, sw: 4}), "translate(1500 700)"); s.tree = nG(s.camB, {transform: "translate(260 720)"}); el("path", xA({d: "M-14 0 L-10 -220 H10 L14 0 Z", fill: "#7f5539", "stroke-width": 5}), s.tree);
  [[0, -260, 120], [-80, -200, 90], [80, -200, 95]].forEach(([x, y, r]) => el("circle", xA({cx: x, cy: y, r, fill: "#40916c", "stroke-width": 5}), s.tree));
  s.cupB = vGauge(s.camB, 12, 22, 150); s.rainB = vRain(s.camB, 70, 71, "#fff", 4); s.adB = vAdult(s.camB, "#2a9d8f"); s.kB = xKidN(s.camB); s.mm = xWord(s.B, "12 mm", "#ffd60a", 130);
  s.lOpen = g19Label(s.camB, "open ground", "#2d6a4f", 44); s.card = eNote(s.B, ["NEVER ON A LEDGE · NEVER NEAR A DRAIN", "CHECK AFTER THE RAIN, NOT IN A STORM"], "#d62828", 42, true);
  s.run = t => { const a = (w, f) => xW("try", w, f), t0 = SC.try.t0, tB = a("open", .45) - .1, tAf = a("after", .5);
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    popAt(s.cA, 810, 90, t, t0); tf(s.adA, "translate(1450 1000) scale(-.9 .9)"); tf(s.kA, "translate(420 1010) scale(.95)"); xBodyLife(s.kA, t);
    const tr = a("ruler", .5), tt = Math.max(a("tape", .5), a("cup", .5) + .3);   /* 12 Dec: the ruler and tape go on once the cup is there */ tf(s.cupA, `translate(880 780) scale(${Math.max(0, pop(t, a("cup", .5)))})`); s.cupA.fill(0); op(s.cupA.ruler, ramp(t, tt, tt + .2));
    tf(s.rulA, `translate(${lerp(1130, 990, ease(ramp(t, tt - .2, tt + .4)))} ${lerp(600, 780, ease(ramp(t, tt - .2, tt + .4)))}) scale(${Math.max(0, pop(t, tr))})`); op(s.rulA, 1 - ramp(t, tt + .4, tt + .6));
    popAt(s.tape, 1020, 600, t, tt + .2, .9); pLabRun2(s.zero, 1010, 780, t, tt + .6); popAt(s.gL, 880, 320, t, a("gauge", .5));
    eCam(s.camA, t, [[t0, 810, 480, 1], [tr, 810, 480, 1], [tt + .4, 900, 560, 1.25], [tB, 900, 560, 1.28]]);
    // B: the garden
    op(s.skyC, ramp(t, tAf - .2, tAf + .8)); s.rainB.run(t, .2, 1.4, 1 - ramp(t, tAf - .3, tAf + .3)); tf(s.cupB, "translate(810 760) scale(.72)"); s.cupB.fill(1.2 * ease(ramp(t, tB + .3, tAf)));
    tf(s.adB, `translate(1150 ${1000}) scale(-.75 .75)`); tf(s.kB, "translate(560 1000) scale(.62)"); xBodyLife(s.kB, t); op(s.adB, ramp(t, tAf, tAf + .3)); op(s.kB, ramp(t, tAf, tAf + .3));
    popAt(s.lOpen, 810, 390, t, tB + .3, .9); op(s.lOpen, ramp(t, tB + .25, tB + .4) * (1 - ramp(t, tAf, tAf + .3))); xWordRun(s.mm, 1110, 330, t, a("read", .6), 9, -5);
    eCam(s.camB, t, [[tB, 810, 520, .95], [tAf, 810, 560, 1.05], [tAf + 1, 810, 640, 1.35]]); pCard(s.card, t, a("drains", .5), SC.try.t1 + .5, 140); };
  return s; })();

/* ======================================================================================================================
   THINK ABOUT IT (think): "🤔 Think about it!"; a night sky over HDB blocks; on "shooting" a shooting-star streak; "?" on "really"; chip
   "Answer next time!". No answer is given (EP22). */
S.think = (() => { const s = scene("think", "#03045e", "#3a0ca3"), st = xWhole(s);
  s.cam = nG(st); eBg(s.cam, "#03045e", "#3a0ca3"); seed = 5; s.stars = []; for (let i = 0; i < 60; i++) s.stars.push({e: el("circle", {cx: -150 + rnd() * 1900, cy: -60 + rnd() * 760, r: 2 + rnd() * 4, fill: "#fff"}, s.cam), p: rnd()});
  [[100, 240, 360], [380, 200, 300], [1240, 260, 380], [1540, 220, 320]].forEach(([x, w, h]) => tf(vBlock(s.cam, w, h, "#2b2d42", "#3a0ca3", {void: false, win: "#ffd166", sw: 3}), `translate(${x} 1000)`));
  s.met = vMeteor(s.cam, 560); s.title = xT(st, 0, 0, "🤔 Think about it!", 100, "#ffe14d"); s.q = eQ(st, 260, "#ffe14d"); s.ans = chip(st, "Answer next time!", "#f72585", {fs: 60});
  s.lab = g19Label(st, "a shooting star", "#3a0ca3", 46);
  s.run = t => { const a = (w, f) => xW("think", w, f), t0 = SC.think.t0, ts = a("shooting", .3); eCam(s.cam, t, [[t0, 810, 480, 1], [t0 + 7, 760, 440, 1.12]]);
    s.stars.forEach(o => op(o.e, .5 + .5 * Math.sin(t * 2 + o.p * 9)));
    const km = clamp((t - ts) / 1.4); tf(s.met, `translate(${lerp(400, 1400, km)} ${lerp(80, 480, km)})`); op(s.met, km > 0 ? 1 - ramp(km, .85, 1) + (km >= 1 ? .0 : 0) : 0);
    popAt(s.title, 810, 120, t, t0 - .2); popAt(s.lab, 1200, 600, t, ts + .4, .9); op(s.lab, ramp(t, ts + .35, ts + .5) * (1 - ramp(t, ts + 2.4, ts + 2.7)));
    eQRun(s.q, 810, 520, t, a("really", .5)); popAt(s.ans, 810, 860, t, a("answer", .95)); };
  return s; })();

/* ======================================================================================================================
   CLOSE: "So remember." The CFG.close rows pop on Heart's words, the camera slowly moving in -> on "Drains" back to the void deck: the rain
   easing, the pupil and the three buddies watching. */
S.close = (() => { const s = scene("close", "#3a0ca3", "#7209b7"), st = xWhole(s), CL = CFG.close || {rows: []};
  s.A = nG(st); s.camA = nG(s.A); eBg(s.camA, "#3a0ca3", "#7209b7"); el("rect", xA({x: -40, y: 180, width: 1420, height: 700, rx: 50, fill: "#fffaf0", "stroke-width": 9}), s.camA);   /* 12 Dec: narrower, clear of the KEY WORDS shelf */
  s.rem = chip(s.camA, "🧠 So remember!", "#f72585", {fs: 60});
  s.rows = CL.rows.map(r => { const g = nG(s.camA), fs = Math.min(64, 1110 / (r[1].length * .56)); el("circle", xA({r: 70, fill: r[4]}), g); emo(g, 0, 0, 80, r[0]); xT(g, 110, fs * .34, r[1], fs, r[4], {class: "", "text-anchor": "start"}); g.w = r[2]; return g; });
  s.B = nG(st); s.vd = vVoidDeck(s.B); s.kid = xKidN(s.vd.near); vJacket(s.kid, "#ffd166"); s.kid.jk.zip(1); s.bud = ["pip", "momo", "basil"].map(w => xBud(s.vd.near, w));
  s.run = t => { const a = (w, f) => xW("close", w, f), t0 = SC.close.t0, tB = a("away", .9) + .3;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    eCam(s.camA, t, [[t0, 810, 480, 1], [tB, 810, 500, 1.06]]); popAt(s.rem, 670, 150, t, t0 - .1);
    s.rows.forEach((g, i) => popAt(g, 120, 340 + i * 210, t, i ? a(g.w, .3 + i * .25) - .1 : t0 + .15));   /* 12 Dec: row 1 lands with the card (no blank card) */
    const ke = ramp(t, tB, tB + 4); s.vd.run(t, {sl: lerp(.5, .2, ke), sp: lerp(1.25, .9, ke), rain: lerp(.9, .35, ke)}); op(s.vd.mist, lerp(.35, .1, ke));
    tf(s.kid, "translate(1020 880) scale(.8)"); xBodyLife(s.kid, t); s.bud.forEach((b, i) => { const c0 = tB + .3 + i * .2, on = xIn(t, c0, c0 + 1.3);   /* 12 Dec: a cheer and a little hop at the end, one after another */
      xShow(b, [260, 480, 700][i], 900 - (on ? 22 * Math.abs(Math.sin((t - c0) * 5)) : 0), 330, on ? "cheer" : "sit", t); }); };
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
