/* ep29/scenes2.js: TheOneApp, Explored EP29, the second half: around the world (Singapore, India, the USA), counting from the flash to the
   bang, the textbook links, try this, think about it, the close, and the Shorts' "watch the full episode" card; the "Now you know!" buddies
   and the like-and-subscribe beat as EP24. Load after ep29/scenes.js (nG, eBg, eQ, eQRun, eCam, eNote, eBay, xHas).
   Rule 3: shows are always far away; families watch from a distance; the cracker box and the diyas are calm pictures (nobody holds a
   firework); the try-this is in a big open field with a grown-up, far from roads. Rule 9: real maps (SG, India, the USA), places at their
   real positions. House rule: every panel either cuts or moves the camera at least every 10 s (hold_check). */

/* ======================================================================================================================
   AROUND THE WORLD: SINGAPORE (sg1, sg2). The real map of Singapore (URA-based outline), a pin at Marina Bay's real place; the camera
   moves in -> on "thirty-first" "31 DECEMBER 2026" -> on "light" the bay at night, the show's four parts (1 2 3 4, each its own colour),
   "from 10.30 pm" -> "into 2027" -> sg2: a licence card with a police cap: "LICENCE FROM THE POLICE" -> on "families" families watching from
   far back on the promenade. */
S.worldSG = (() => { const s = scene("worldSG", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO29.SG;
  s.A = nG(st); s.camA = nG(s.A); g19Map(s.camA, M, {land: "#95d5b2"}); el("path", {d: M.lakes, fill: "#48cae4", stroke: INK, "stroke-width": 2}, s.camA); s.pin = g19Pin(s.camA);
  s.lbl = g19Label(s.A, "📍 MARINA BAY, SINGAPORE", "#e63946", 50); s.sgL = g19Label(s.A, "SINGAPORE", INK, 46); s.date = chip(s.A, "📅 31 DECEMBER 2026", "#3a0ca3", {fs: 54});
  s.B = nG(st); s.camB = nG(s.B); s.bay = eBay(s.camB, {sd: 101, pontoon: 820, yP: 960}); s.bB = [FW.red, FW.green, FW.blue, FW.gold].map(c => fBurst(s.camB, c, 160));
  s.parts = [FW.red, FW.green, FW.blue, FW.gold].map((c, i) => { const g = nG(s.B); el("rect", xA({x: -120, y: -52, width: 240, height: 104, rx: 24, fill: c, "stroke-width": 7}), g); xT(g, 0, 18, `PART ${i + 1}`, 44, "#fff"); return g; });
  s.from = chip(s.B, "🕥 from 10.30 pm", "#3a0ca3", {fs: 50}); s.y27 = chip(s.B, "→ the first minutes of 2027 🎉", "#f72585", {fs: 50}); s.cd = g19Label(s.B, "MARINA BAY SINGAPORE COUNTDOWN", "#3a0ca3", 44); { const r = s.cd.firstChild, w = 31 * 44 * .7 + 60; set(r, "x", -w / 2); set(r, "width", w); }   /* FIX: the pill fits its words */
  s.C = nG(st); s.camC = nG(s.C); eBg(s.camC, "#caf0f8", "#90e0ef"); s.lic = xCard(s.camC, "LICENCE", "#1d3557", 900, 560); s.cap = fCap(s.camC); s.tk = xTick(s.camC, 60);
  xT(s.lic, 0, 30, "fireworks need a licence", 54, INK, {class: ""}); xT(s.lic, 0, 120, "from the police", 54, "#1d3557", {class: ""});
  s.D = nG(st); s.camD = nG(s.D); s.bayD = eBay(s.camD, {sd: 103, pontoon: 900, yP: 860}); s.bD = [FW.violet, FW.green].map(c => fBurst(s.camD, c, 150)); s.fam = fCrowd(s.camD, 100, 1700, 2.6, 104);
  s.safe = chip(s.D, "👨‍👩‍👧 families watch from far back", "#2d6a4f", {fs: 48});
  s.run = t => { const a = (w, f) => xW("sg1", w, f), b = (w, f) => xW("sg2", w, f), t0 = SC.worldSG.t0, tB = a("light", .45) - .1, s2 = xSeg("sg2"), tC = s2 ? s2.t0 - .2 : 1e9, tD = b("families", .65) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    const mb = M.mb; eCam(s.camA, t, [[t0, 810, 560, .78], [t0 + 1.2, 810, 560, .78], [tB - .3, mb[0], mb[1] - 40, 1.6]]); g19PinRun(s.pin, mb[0], mb[1], t, t0 + .5, 1.1);
    popAt(s.sgL, 500, 120, t, t0 + .1); op(s.sgL, 1 - ramp(t, a("thirty-first", .3) - .4, a("thirty-first", .3) - .1)); popAt(s.lbl, 810, 800, t, a("marina", .55)); popAt(s.date, 810, 120, t, a("thirty-first", .3));
    eCam(s.camB, t, [[tB, 810, 420, 1.12], [a("four", .6), 810, 480, 1], [tC, 840, 470, 1.05]]); let mx = 0;
    s.bB.forEach((q, i) => { mx = Math.max(mx, q.run(t, 330 + i * 330, 230 + 60 * (i % 2), fEvery(t, a("parts", .6) + i * .45, 3))); }); s.bay.water.run(t, FW.violet, mx * .4);
    s.parts.forEach((g, i) => popAt(g, 260 + i * 290, 130, t, a("parts", .62) + i * .3, .85)); popAt(s.cd, 810, 560, t, tB + .2, .9); op(s.cd, 1 - ramp(t, a("parts", .6) - .3, a("parts", .6)));
    popAt(s.from, 420, 790, t, a("ten", .7)); popAt(s.y27, 1150, 790, t, a("minutes", .85));
    eCam(s.camC, t, [[tC, 810, 480, 1.1], [tD, 810, 480, 1]]); popAt(s.lic, 810, 520, t, tC + .1, .95); tf(s.cap, `translate(810 ${190}) scale(${Math.max(0, pop(t, b("police", .4)))})`); popAt(s.tk, 1190, 330, t, b("licence", .3) + .3);
    eCam(s.camD, t, [[tD, 810, 480, 1.1], [tD + 6, 810, 470, 1]]); mx = Math.max(s.bD[0].run(t, 600, 250, fEvery(t, tD + .1, 2.4)), s.bD[1].run(t, 1100, 200, fEvery(t, tD + 1.3, 2.4)));
    s.bayD.water.run(t, FW.violet, mx * .4); tf(s.fam, "translate(0 1000)"); s.fam.lit(FW.violet, mx); popAt(s.safe, 720, 110, t, b("watch", .7)); };
  return s; })();

/* ======================================================================================================================
   AROUND THE WORLD: INDIA (in1). The real map of India (lit) -> on "Diwali" a balcony with calm diyas and a show far away over the city
   -> on "green crackers" a box with a plain green leaf: "less dust and smoke" (a big grey puff shrinks to a small one) -> on "law" a sound
   meter: the needle rises and stops below the red LIMIT line. */
S.worldIN = (() => { const s = scene("worldIN", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO29.IN;
  s.A = nG(st); s.camA = nG(s.A); g19Map(s.camA, M, {main: "india", mainCol: "#ffb703"}); s.lA = g19Label(s.A, "📍 INDIA", "#e85d04", 56);
  s.B = nG(st); s.camB = nG(s.B); eBg(s.camB, "#0a0f33", "#5a189a"); const sk = fSkyline(s.camB, -300, 1900, {sd: 111, h: .8}); tf(sk, "translate(0 640)"); el("rect", {x: -700, y: 640, width: 3300, height: 900, fill: "#14213d"}, s.camB);
  s.bal = nG(s.camB); el("rect", xA({x: -500, y: 0, width: 1400, height: 40, rx: 10, fill: "#bc6c25", "stroke-width": 6}), s.bal); for (let i = 0; i < 12; i++) el("rect", xA({x: -480 + i * 115, y: 40, width: 22, height: 200, fill: "#dda15e", "stroke-width": 4}), s.bal);
  tf(s.bal, "translate(-150 820)"); s.diyas = [0, 1, 2, 3, 4].map(i => { const d = fDiya(s.camB, 1.1); tf(d, `translate(${-40 + i * 150} 820)`); return d; });
  s.bB = [FW.yellow, FW.violet, FW.green].map(c => fBurst(s.camB, c, 140)); s.diw = chip(s.B, "🪔 DIWALI: the festival of lights", "#e85d04", {fs: 52});
  s.C = nG(st); eBg(s.C, "#f1faee", "#d8f3dc"); s.box = fBox(s.C); s.puff = nG(s.C); g19Puff(s.puff, 300, 3, "#ced4da");
  s.green = chip(s.C, "🌿 GREEN CRACKERS", "#2d6a4f", {fs: 54}); s.less = g19Label(s.C, "less dust and smoke", "#2d6a4f", 44); s.sci = g19Label(s.C, "made by Indian scientists", "#495057", 42);
  s.D = nG(st); eBg(s.D, "#fff3c4", "#ffe8a3"); s.met = fMeter(s.D); s.law = chip(s.D, "⚖️ a law limits how loud crackers can be", "#9d0208", {fs: 48});
  s.run = t => { const a = (w, f) => xW("in1", w, f), t0 = SC.worldIN.t0, tB = a("diwali", .3) - .2, tC = a("green", .45) - .15, tD = a("law", .7) - .2;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    eCam(s.camA, t, [[t0, 810, 480, 1.3], [tB, 760, 500, 1]]); popAt(s.lA, 420, 170, t, a("india", .1) + .2);
    eCam(s.camB, t, [[tB, 810, 600, 1.15], [tC, 810, 480, 1]]); s.diyas.forEach((d, i) => { const f = 1 + .08 * Math.sin(t * 7 + i * 1.7); tf(d.f, `translate(0 -16) scale(${1 / f} ${f}) translate(0 16)`); op(d.gl, .3 + .08 * Math.sin(t * 5 + i)); });
    s.bB.forEach((q, i) => q.run(t, 500 + i * 400, 200 + 50 * (i % 2), fEvery(t, tB + .3 + i * .6, 2.4))); popAt(s.diw, 690, 100, t, tB + .3);   /* FIX: clear of the KEY WORDS shelf */
    tf(s.box, `translate(560 560) scale(${1.3 * Math.max(0, pop(t, tC + .1))})`); const kp = ease(ramp(t, a("less", .5), a("less", .5) + 1));
    tf(s.puff, `translate(1250 ${520}) scale(${lerp(2, .7, kp)})`); op(s.puff, ramp(t, tC + .2, tC + .5) * lerp(.85, .5, kp)); popAt(s.green, 700, 120, t, a("crackers", .5)); popAt(s.less, 1250, 820, t, a("less", .5)); popAt(s.sci, 560, 820, t, a("scientists", .4));
    tf(s.met, `translate(810 ${500}) scale(${1.3 * Math.max(0, pop(t, tD + .1))})`); s.met.at(.15 + .55 * ease(ramp(t, tD + .4, tD + 1.8)) + .02 * Math.sin(t * 9)); popAt(s.law, 700, 120, t, a("limits", .6));   /* FIX: clear of the KEY WORDS shelf */ };
  return s; })();

/* ======================================================================================================================
   AROUND THE WORLD: THE USA (us1, us2). The real map of the lower 48 states, a pin at Philadelphia (Pennsylvania lit) -> on "Fourth"
   "4 JULY · INDEPENDENCE DAY" -> on "seventeen" the camera moves in: "4 JULY 1777 · PHILADELPHIA" -> on "fiftieth" a night show over a
   river: "2026: the 250th Independence Day" -> us2: a family on a picnic blanket far back from a public show: "Leave fireworks to the
   professionals · CPSC". */
S.worldUS = (() => { const s = scene("worldUS", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO29.US;
  s.A = nG(st); s.camA = nG(s.A); g19Map(s.camA, M, {main: "usa", mainCol: "#bde0fe", lines: "states"}); el("path", {d: M.pa, fill: "#ffb703", stroke: INK, "stroke-width": 3}, s.camA); s.pin = g19Pin(s.camA);
  /* FIX (static map): small bursts pop over big cities (New York, Washington, Boston, Chicago, Los Angeles, Seattle) */
  { const P = KF.usProj(M), C = [[-74.0, 40.7], [-77.04, 38.9], [-71.06, 42.36], [-87.63, 41.88], [-118.24, 34.05], [-122.33, 47.6]], cols = [FW.red, FW.blue, FW.gold, FW.green, FW.violet, FW.red];
    s.cityB = C.map(([lo, la], i) => { const q = P(lo, la), b = fBurst(s.camA, cols[i], 46); b.x = q[0]; b.y = q[1] - 50; b.d = el("circle", {cx: q[0], cy: q[1], r: 7, fill: "#fff", stroke: INK, "stroke-width": 3}, s.camA); return b; }); }
  s.lA = g19Label(s.A, "📍 USA", "#3a0ca3", 56); s.jul = chip(s.A, "🎆 4 JULY · INDEPENDENCE DAY", "#e63946", {fs: 52}); s.phl = xCard(s.A, "SINCE 1777", "#3a0ca3", 900, 280); xT(s.phl, 0, 50, "4 July 1777 · Philadelphia", 52, INK, {class: ""});
  s.B = nG(st); s.camB = nG(s.B); s.bayB = eBay(s.camB, {sd: 121, yP: 2000, h: .8}); s.bB = [FW.red, FW.blue, FW.yellow].map(c => fBurst(s.camB, c, 170)); s.n250 = chip(s.B, "2026: the 250th Independence Day!", "#3a0ca3", {fs: 54});
  s.C = nG(st); s.camC = nG(s.C); eBg(s.camC, "#0a0f33", "#3c1f7a"); el("rect", {x: -700, y: 560, width: 3300, height: 140, fill: "#1b2a6b"}, s.camC); el("rect", {x: -700, y: 690, width: 3300, height: 700, fill: "#2d6a4f"}, s.camC);
  const skC = fSkyline(s.camC, -300, 1900, {sd: 122, h: .6}); tf(skC, "translate(0 560)"); s.pic = fPicnic(s.camC); s.bC = [FW.green, FW.red].map(c => fBurst(s.camC, c, 140));
  s.pro = chip(s.C, "🎇 Leave fireworks to the professionals", "#e63946", {fs: 50}); s.cpsc = g19Label(s.C, "US Consumer Product Safety Commission", "#495057", 36); s.pub = chip(s.C, "enjoy a public show", "#2d6a4f", {fs: 46});
  s.run = t => { const a = (w, f) => xW("us1", w, f), b = (w, f) => xW("us2", w, f), t0 = SC.worldUS.t0, tB = a("fiftieth", .82) - .6, s2 = xSeg("us2"), tC = s2 ? s2.t0 - .2 : 1e9, ts = a("seventeen", .6) - .2, P = M.phila;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    eCam(s.camA, t, [[t0, 960, 520, .92], [ts, 960, 520, .92], [ts + 1.2, P[0] - 150, P[1] + 60, 2]]); g19PinRun(s.pin, P[0], P[1], t, a("fourth", .3), t > ts ? .7 : 1.1);
    s.cityB.forEach((b, i) => { b.run(t, b.x, b.y, fEvery(t, t0 + .6 + i * .55, 3.3), {noTrail: true}); tf(b.d, `translate(${b.x} ${b.y + 50}) scale(${Math.max(0, pop(t, t0 + .4 + i * .55))}) translate(${-b.x} ${-b.y - 50})`); });
    popAt(s.lA, 400, 140, t, t0 + .2); op(s.lA, t < ts ? 1 : 0); popAt(s.jul, 810, 780, t, a("independence", .35)); op(s.jul, t < ts ? 1 : 0); popAt(s.phl, 810, 720, t, ts + .4, .9);
    eCam(s.camB, t, [[tB, 810, 420, 1.15], [tC, 810, 470, 1]]); let mx = 0; s.bB.forEach((q, i) => { mx = Math.max(mx, q.run(t, 450 + i * 360, 220 + 60 * (i % 2), fEvery(t, tB + .2 + i * .5, 2.4))); }); s.bayB.water.run(t, FW.red, mx * .4);
    popAt(s.n250, 810, 860, t, a("fiftieth", .82) - .3);
    eCam(s.camC, t, [[tC, 810, 480, 1.1], [tC + 7, 810, 480, 1]]); tf(s.pic, "translate(810 900) scale(1.4)"); s.bC[0].run(t, 560, 230, fEvery(t, tC + .1, 2.6)); s.bC[1].run(t, 1100, 180, fEvery(t, tC + 1.4, 2.6));
    popAt(s.pro, 760, 100, t, b("professionals", .6) - .2); popAt(s.cpsc, 760, 190, t, b("commission", .3)); popAt(s.pub, 810, 420, t, b("public", .9)); };
  return s; })();

/* ======================================================================================================================
   COUNT THE SECONDS (basil2, count; Short 2: count2). Basil's close-up: a storm window, 1, 2 -> Heart: "Remember our wild weather
   episode?": the storm window again, a soft far flash and "rumble" -> on "Count" a firework far over the bay, the counter 1, 2, 3 (real
   seconds), then BOOM -> on "divide" the card: seconds ÷ 3 ≈ kilometres -> on "USA" seconds ÷ 5 ≈ miles. */
S.count = (() => { const s = scene("count", "#14213d", "#3c1f7a"), st = xWhole(s);
  s.A = nG(st); eBg(s.A, "#2b2d42", "#5c677d"); s.win = fStormWin(s.A); s.ww = chip(s.A, "🌩️ our wild weather episode", "#3a0ca3", {fs: 50}); s.rum = xWord(s.A, "rumble...", "#ced4da", 70);
  s.B = nG(st); s.camB = nG(s.B); s.bay = eBay(s.camB, {sd: 131, pontoon: 400}); s.bB = fBurst(s.camB, FW.green, 180); s.kid = xKidN(s.camB); s.adult = fAdult(s.camB);
  s.cnt = [1, 2, 3].map(n => fCount(s.B, n)); s.boom = xWord(s.B, "BOOM!", "#ffb4a2", 110); s.cf = chip(s.B, "⚡ count from the flash to the bang 🔊", "#2d6a4f", {fs: 46});
  s.C = nG(st); eBg(s.C, "#caffbf", "#9bf6ff"); s.r1 = nG(s.C); s.r2 = nG(s.C);
  [[s.r1, "seconds ÷ 3", "≈ kilometres", "#2d6a4f"], [s.r2, "seconds ÷ 5", "≈ miles (USA)", "#3a0ca3"]].forEach(([g, l, r, c]) => { el("rect", xA({x: -560, y: -105, width: 1120, height: 210, rx: 40, fill: "#fff", "stroke-width": 8}), g);
    xT(g, -230, 28, l, 76, INK, {class: ""}); xT(g, 280, 28, r, 66, c, {class: ""}); });
  s.ex = g19Label(s.C, "3 seconds → about 1 km away", "#495057", 44);
  s.cuB = xCU(st, "basil", "#2ec4b6", "#cbf3f0", d => { s.wB = fStormWin(d); tf(s.wB, "translate(1150 560) scale(.8)"); s.cB = [1, 2].map(n => { const g = fCount(d, n); return g; }); });
  s.run = t => { const id = pId("count", "count2"), a = (w, f) => xW(id, w, f), sg = xSeg(id), t0 = sg ? sg.t0 : 1e9, hasA = xHas(id, "remember"), tB = hasA ? a("count", .3) - .15 : t0 - .4, tC = a("divide", .45) - .15;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    tf(s.win, `translate(810 ${470}) scale(${1.25 + .1 * ramp(t, t0, tB)})`); const fl = a("weather", .6); op(s.win.bolt, .2 + .8 * on(t, fl - .1, fl + .6, .15)); popAt(s.ww, 810, 110, t, a("weather", .3)); xWordRun(s.rum, 1300, 820, t, fl + 1, 1.2);
    const tf1 = tB + .4; eCam(s.camB, t, [[tB, 700, 480, 1.08], [tC, 810, 480, 1]]); const k = s.bB.run(t, 520, 230, tf1, {noTrail: true}); s.bay.water.run(t, FW.green, k); s.bay.far.lit(FW.green, k);
    tf(s.adult, "translate(1250 1010) scale(-1 1)"); tf(s.kid, "translate(1080 1010) scale(-.74 .74)"); xBodyLife(s.kid, t);
    s.cnt.forEach((g, i) => { popAt(g, 1000 + i * 190, 520, t, tf1 + 1 + i, .8); op(g, t >= tf1 + .98 + i && t < tC ? 1 : 0); }); xWordRun(s.boom, 1190, 330, t, tf1 + 3, 1.3); popAt(s.cf, 810, 100, t, tB + .2);
    const pu = i => .95 * (1 + .025 * Math.sin(t * 3 + i * 1.5)); popAt(s.r1, 700, 330, t, tC + .1, pu(0)); popAt(s.ex, 700, SHORT ? 540 : 520, t, a("kilometres", .7), SHORT ? 1.8 : 1); popAt(s.r2, 700, 720, t, a("usa", .85), pu(1));   /* FIX: the cards breathe; in the Short the example label is bigger */
    if (xCUrun(s.cuB, "basil2", t)) { const t1 = xSeg("basil2").t0; op(s.wB.bolt, on(t, t1 + .3, t1 + 1, .15)); s.cB.forEach((g, i) => popAt(g, 1050 + i * 200, 240, t, xW("basil2", "count", .7) + i)); } };
  return s; })();

/* ======================================================================================================================
   TEXTBOOK LINKS (tb). "📚 Textbook links!" -> PRIMARY 6: "Energy can be converted from one form to another" -> on "A firework's" the energy
   board: chemical potential energy at the top, the four forms in one row under it -> PRIMARY 4: "We see an object when light from it
   enters our eyes": a red light ray from a far firework into an eye -> on "long before" an ear: the grey sound ring arrives later. */
S.recap = (() => { const s = scene("recap", "#caffbf", "#9bf6ff"), st = xWhole(s);
  s.A = nG(st); eBg(s.A, "#caffbf", "#9bf6ff"); s.tA = xT(s.A, 0, 0, "📚 Textbook links!", 110, "#3a0ca3", {class: ""}); s.bk = nG(s.A); el("rect", xA({x: -150, y: -110, width: 300, height: 220, rx: 18, fill: "#f4a261", "stroke-width": 7}), s.bk); el("rect", {x: -150, y: -110, width: 34, height: 220, fill: "#000", opacity: .2}, s.bk); xT(s.bk, 16, 22, "P6 · P4", 56, "#fff");
  s.B = nG(st); eBg(s.B, "#a2d2ff", "#6fa8dc"); s.cB = chip(s.B, "PRIMARY 6", "#f4a261", {fs: 52}); s.def = eNote(s.B, ["Energy can be converted", "from one form to another"], "#3a0ca3", 72);
  s.cyc = ["🎆", "💡", "🔥", "🔊"].map(e => emo(s.B, 0, 0, 110, e));
  s.C = nG(st); s.camC = nG(s.C); eBg(s.camC, "#fffaf0", "#f1faee"); s.src = chip(s.camC, "chemical potential energy", "#7b2cbf", {fs: 50}); s.fw = fBurst(s.camC, FW.red, 120);
  const E = [["💡", "light energy", "#e63946"], ["🔥", "heat energy", "#e85d04"], ["🔊", "sound energy", "#0077b6"], ["🏃", "kinetic energy", "#2d6a4f"]];
  s.en = E.map(([e, n, c]) => { const g = nG(s.camC); el("rect", xA({x: -180, y: -70, width: 360, height: 140, rx: 28, fill: "#fff", "stroke-width": 7}), g); emo(g, -120, 0, 64, e); xT(g, 45, 15, n, 38, c, {class: ""}); return g; });
  s.ars = [0, 1, 2, 3].map(i => { const q = arrowG(s.camC, "#adb5bd"); return q; });
  s.D = nG(st); s.camD = nG(s.D); eBg(s.camD, "#1b1b3a", "#3c1f7a"); s.tintD = eTint(s.camD, "#4a4e8c", "#8e7cc3"); s.cD = chip(s.D, "PRIMARY 4", "#f4a261", {fs: 52}); s.see = eNote(s.D, ["We see an object when", "light from it enters our eyes"], "#3a0ca3", 56);
  s.fwD = fBurst(s.camD, FW.red, 130); s.eye = fEye(s.camD); s.ear = fEar(s.camD); s.ray = el("path", {stroke: FW.red, "stroke-width": 14, "stroke-linecap": "round", opacity: 0}, s.camD); s.ringD = fRing(s.camD);
  s.lEye = g19Label(s.camD, "light: first", FW.red, 42); s.lEar = g19Label(s.camD, "sound: later", "#495057", 42);
  s.run = t => { const a = (w, f) => xW("tb", w, f), t0 = SC.recap.t0, T1 = a("six", .2) - .5, T2 = a("firework's", .32) - .15, T3 = a("four", .62) - .5, tl = a("long", .82);
    xVis(s.A, t < T1); xVis(s.B, xIn(t, T1, T2)); xVis(s.C, xIn(t, T2, T3)); xVis(s.D, t >= T3);
    popAt(s.tA, 810, 300, t, t0 - .1); popAt(s.bk, 810, 640, t, t0 + .3);
    popAt(s.cB, 810, 100, t, T1 + .1); popAt(s.def, 810, 360, t, a("energy", .4), .95); s.cyc.forEach((e, i) => { const hop = Math.max(0, Math.sin(Math.PI * clamp((t - a("converted", .5) - 1 - i * .45) % 2.2 / .5))); tf(e, `translate(${360 + i * 300} ${700 - 26 * hop}) scale(${Math.max(0, pop(t, a("converted", .5) + i * .25)) * (1 + .05 * Math.sin(t * 3 + i))})`); });   /* FIX: the forms hop in turn, one form becoming the next */
    eCam(s.camC, t, [[T2, 810, 300, 1.25], [a("light", .5), 810, 480, 1], [T3, 810, 500, 1.04]]); popAt(s.src, 810, 330, t, a("chemical", .35)); s.fw.run(t, 810, 140, fEvery(t, T2 + .1, 2.4), {noTrail: true});
    const W = ["light", "heat", "sound", "kinetic"]; s.en.forEach((g, i) => { const w = a(W[i], .4 + i * .05); popAt(g, 240 + i * 380, 760 + 5 * Math.sin(t * 2.2 + i * 1.3), t, w, 1 + .03 * on(t, w + .3, 1e9) * Math.sin(t * 4 - i)); popAt(s.ars[i], lerp(810, 240 + i * 380, .55), 560, t, w - .15, .6);
      tf(s.ars[i], `translate(${lerp(810, 240 + i * 380, .55)} 560) rotate(${Math.atan2(380, (240 + i * 380) - 810) * 180 / Math.PI}) scale(${.6 * Math.max(0, pop(t, w - .15)) * (1 + .1 * on(t, w + .3, 1e9) * Math.max(0, Math.sin(t * 4 - i * .8)))})`); });   /* FIX: the arrows pulse, energy flowing out */
    eCam(s.camD, t, [[T3, 810, 480, 1], [tl - .2, 810, 500, 1.05], [tl + .8, 1100, 650, 1.35]]); popAt(s.cD, 810, 90, t, T3 + .1); popAt(s.see, 810, 230, t, a("object", .7), .85);
    const tf1 = a("light#2", .72); s.fwD.run(t, 260, 560, fEvery(t, T3 + .4, 3), {noTrail: true}); tf(s.eye, "translate(1300 560) scale(.9)"); tf(s.ear, "translate(1330 820) scale(.6)"); op(s.ear, ramp(t, tl - .2, tl + .2)); op(s.tintD, ramp(t, tl - .2, tl + .4));
    const kr = ramp(t, tf1, tf1 + .3); set(s.ray, "d", `M330 560 L${lerp(330, 1160, kr)} 560`); op(s.ray, kr > 0 ? .9 : 0); popAt(s.lEye, 700, 640, t, tf1 + .3);
    s.ringD.at(260, 560, 30 + 1050 * ramp(t, tl, tl + 3), on(t, tl, 1e9, .2), .9); popAt(s.lEar, 1000, 930, t, tl + 2.5); };
  return s; })();

/* ======================================================================================================================
   TRY THIS (try): a big open school field by day, far from any road: the pupil on the left, a grown-up far away on the right holding two
   pot lids at arm's length; "about 200 big steps" between them; on "bangs" the lids meet once, and only a moment later "clang!" reaches
   the pupil -> on "Watch" two close windows side by side: the lids meeting (👀 see) and the pupil hearing it a moment later (👂 hear)
   -> on "Light" the card "Light is faster than sound!". */
S.try = (() => { const s = scene("try", "#bde0fe", "#e0fbfc"), st = xWhole(s);
  const field = (p, trees) => { eBg(p, "#8ecae6", "#e0fbfc"); el("rect", {x: -700, y: 620, width: 3300, height: 800, fill: "#95d5b2"}, p); for (let i = 0; i < 9; i++) el("path", {d: `M${-300 + i * 280} 1100 L${-100 + i * 240} 620`, stroke: "#b7e4c7", "stroke-width": 8}, p);
    trees.forEach(([x, y]) => { const tr = nG(p, {transform: `translate(${x} ${y})`}); el("rect", xA({x: -16, y: -120, width: 32, height: 120, fill: "#7f5539", "stroke-width": 5}), tr); el("circle", xA({cy: -160, r: 80, fill: "#52b788", "stroke-width": 6}), tr); }); };
  s.A = nG(st); s.cam = nG(s.A); field(s.cam, [[-60, 600], [1700, 600], [820, 560]]);
  el("path", {d: "M360 990 H1200", stroke: "#fff", "stroke-width": 8, "stroke-dasharray": "26 22"}, s.cam); s.steps = g19Label(s.cam, "about 200 big steps", INK, 44);
  s.kid = xKidN(s.cam); s.ad = fAdult(s.cam, {h: 380, col: "#e76f51"}); s.hl = fHeldLids(s.ad); s.clang = xWord(s.cam, "clang!", "#e85d04", 80);
  s.tag = chip(s.A, "🔍 TRY THIS, with a grown-up!", "#e63946", {fs: 54}); s.field = g19Label(s.A, "🌳 a big, open field, far from roads", "#2d6a4f", 40); s.once = g19Label(s.A, "just once", "#e85d04", 40);
  s.S = nG(st); eBg(s.S, "#fdf0d5", "#f6d7a7"); const win = (x0) => { const g = nG(s.S), c = xClip(g, ["rect", {x: x0, y: 280, width: 540, height: 580, rx: 30}]); field(c, [[x0 + 90, 600]]); el("rect", xA({x: x0, y: 280, width: 540, height: 580, rx: 30, fill: "none", "stroke-width": 9}), g); g.c = c; return g; };
  s.wL = win(160); s.wR = win(780); s.adS = fAdult(s.wL.c, {h: 450, col: "#e76f51"});   /* FIX: the head sits inside the panel */ tf(s.adS, "translate(600 860) scale(-1 1)"); s.hlS = fHeldLids(s.adS);
  s.kS = xKidN(s.wR.c); tf(s.kS, "translate(1120 860) scale(-1.05 1.05)"); s.clS = xWord(s.wR.c, "clang!", "#e85d04", 90);
  s.eyeC = g19Label(s.S, "👀 see the lids meet", "#3a0ca3", 42); s.earC = g19Label(s.S, "👂 hear it a moment later", "#3a0ca3", 40);
  s.B = nG(st); eBg(s.B, "#fff3c4", "#ffe8a3"); s.card = eNote(s.B, ["Light is faster than sound!", "⚡ first, then 🔊"], "#e63946", 66);
  s.run = t => { const a = (w, f) => xW("try", w, f), t0 = SC.try.t0, tb = a("bangs", .5), tW = a("watch", .45) - .15, tm = a("meet", .4), tc = tm + .8, tL = a("light", .2) - .1;
    xVis(s.A, t < tW); xVis(s.S, xIn(t, tW, tL)); xVis(s.B, t >= tL);
    eCam(s.cam, t, [[t0, 810, 600, 1], [a("steps", .6), 810, 640, .95], [tb - .3, 1150, 700, 1.3], [tb + .5, 1150, 700, 1.3], [tb + 1.1, 560, 700, 1.2]]);
    tf(s.kid, "translate(300 1000) scale(.62)"); xBodyLife(s.kid, t); tf(s.ad, "translate(1250 1000) scale(-1 1)"); /* FIX: the lids are in the grown-up's hands */
    const kb = ease(ramp(t, tb, tb + .3)) * (1 - ramp(t, tb + .45, tb + .9)); s.hl.set(-78, kb, on(t, tb + .28, tb + .5, .06));
    popAt(s.steps, 800, 860, t, a("steps", .6)); popAt(s.tag, 810, 90, t, t0); popAt(s.field, 810, 190, t, a("field", .5)); op(s.field, t < tb - .3 ? 1 : 0);
    popAt(s.once, 1100, 560, t, a("once", .5)); xWordRun(s.clang, 560, 600, t, tb + 1.15, 1.4);
    const km = ease(ramp(t, tm - .3, tm)) * (1 - ramp(t, tm + .2, tm + .7)); s.hlS.set(-78, km, on(t, tm - .02, tm + .25, .06));   /* the lids meet ON "meet", with a flash; the clang comes 0.85 s later */ xBodyLife(s.kS, t);
    xWordRun(s.clS, 940, 330, t, tm + .85, 1.8);   /* FIX: beside the pupil's head, not over the face */ popAt(s.eyeC, 420, 230, t, tW + .2); popAt(s.earC, 1050, 230, t, a("hear", .5));
    popAt(s.card, 810, 470, t, tL + .1, .9); };
  return s; })();

/* ======================================================================================================================
   THINK ABOUT IT (think): "🤔 Think about it!"; sunlight: a warm pale beam from the Sun (never a flash) -> on "after" an HDB block after
   the rain, puddles, and a rainbow: each colour pops on Heart's word -> on "where" the question card -> "Answer next time!". No answer. */
S.think = (() => { const s = scene("think", "#3a0ca3", "#7209b7"), st = xWhole(s);
  s.A = nG(st); eBg(s.A, "#8ecae6", "#fefae0"); s.title = xT(s.A, 0, 0, "🤔 Think about it!", 100, "#3a0ca3", {class: ""}); s.sun = nG(s.A); s.sunG = g19Sun(s.sun, 130, {spots: 0});   /* FIX (teacher): a living Sun: glow pulse, turning corona, shimmering surface */
  s.beam = el("path", {d: "M0 0 L1100 300 L1100 520 Z", fill: "#fffbe6", opacity: 0}, s.A); s.shim = [330, 410, 490].map((y, i) => el("path", {d: `M150 ${(y * 150 / 1100).toFixed(1)} L1100 ${y}`, stroke: "#fff", "stroke-width": 10, "stroke-linecap": "round", "stroke-dasharray": "70 190", fill: "none", opacity: 0}, s.A)); s.white = g19Label(s.A, "sunlight looks white", INK, 50);
  s.B = nG(st); s.camB = nG(s.B); eBg(s.camB, "#a9d6e5", "#e0fbfc"); el("rect", {x: -700, y: 820, width: 3300, height: 600, fill: "#74c69d"}, s.camB);
  s.rb = fRainbow(s.camB, 760); tf(s.rb, "translate(810 820)"); s.hdb = [fHDB(s.camB, 380, 600), fHDB(s.camB, 340, 520, {trim: "#457b9d"})]; tf(s.hdb[0], "translate(260 840)"); tf(s.hdb[1], "translate(1380 840)");
  s.pud = [0, 1, 2].map(i => el("ellipse", {cx: 500 + i * 330, cy: 920 + (i % 2) * 30, rx: 120, ry: 22, fill: "#a8dadc", opacity: .8}, s.camB)); s.rain = g19Label(s.camB, "after the rain", "#457b9d", 44);
  s.cw = ["red", "orange", "yellow", "green", "blue", "indigo", "violet"].map((w, i) => xT(s.camB, 0, 0, w, 50, ["#e63946", "#f77f00", "#e9a800", "#2d6a4f", "#3a86ff", "#3d348b", "#7b2cbf"][i]));
  s.C = nG(st); eBg(s.C, "#3a0ca3", "#7209b7"); s.rbC = fRainbow(s.C, 420); s.q = xCard(s.C, "THINK ABOUT IT", "#f72585", 1150, 300); xT(s.q, 0, 40, "Where do a rainbow's colours come from?", 50, INK, {class: ""}); s.qm = eQ(s.C, 160);
  s.ans = chip(s.C, "Answer next time!", "#f72585", {fs: 60});
  s.run = t => { const a = (w, f) => xW("think", w, f), t0 = SC.think.t0, tB = a("after", .3) - .15, tC = a("where", .62) - .15;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    popAt(s.title, 810, 120, t, t0 - .6); tf(s.sun, `translate(260 380) scale(${Math.max(0, pop(t, t0 - .45))})`);   /* FIX: no empty frame at the cut */ tf(s.beam, "translate(260 380)"); const kbm = ease(ramp(t, a("sunlight", .3), a("sunlight", .3) + .8)); op(s.beam, kbm * (.62 + .08 * Math.sin(t * 2.3) + .04 * Math.sin(t * 5.1)));
    s.shim.forEach((e, i) => { tf(e, "translate(260 380)"); set(e, "stroke-dashoffset", (-(t * 160 + i * 90)).toFixed(1)); op(e, kbm * (.35 + .15 * Math.sin(t * 3 + i * 2))); });   /* the beam shimmers: soft light moving out along it */
    popAt(s.white, 1100, 640, t, a("white", .4));
    eCam(s.camB, t, [[tB, 810, 600, 1.15], [a("red", .5), 810, 520, 1], [tC, 810, 500, .98]]); popAt(s.rain, 810, 830, t, tB + .2);
    const W = ["red", "orange", "yellow", "green", "blue", "indigo", "violet"]; let n = 0; W.forEach((w, i) => { const x = a(w, .45 + i * .05); n += ramp(t, x - .1, x + .2); popAt(s.cw[i], 150 + i * 180, 130, t, x); }); s.rb.show(n);
    tf(s.rbC, "translate(810 1000)"); s.rbC.show(6 * ramp(t, tC, tC + .6)); popAt(s.q, 760, 470, t, tC + .1, .95); eQRun(s.qm, 1500, 620, t, tC + .5); popAt(s.ans, 810, 780, t, a("answer", .95)); };
  return s; })();

/* ======================================================================================================================
   CLOSE: "So remember." The CFG.close rows pop on Heart's words, the camera slowly moving in -> on "Happy New Year!" back at the
   promenade: a green and a gold burst far over the bay; the pupil with a grown-up, and the buddies cheering: "🎆 Happy New Year!". */
S.close = (() => { const s = scene("close", "#3a0ca3", "#7209b7"), st = xWhole(s), CL = CFG.close || {rows: []};
  s.A = nG(st); s.camA = nG(s.A); eBg(s.camA, "#3a0ca3", "#7209b7"); s.cardA = el("rect", xA({x: -100, y: 200, width: 1400, height: 680, rx: 50, fill: "#fffaf0", "stroke-width": 9}), s.camA);
  s.rem = chip(s.camA, "🧠 So remember!", "#f72585", {fs: 60});
  s.rows = CL.rows.map(r => { const g = nG(s.camA); el("circle", xA({r: 66, fill: r[4]}), g); emo(g, 0, 0, 76, r[0]); const L = r[1].split(" → ");
    if (L.length > 1) { xT(g, 100, -8, L[0] + " →", 56, r[4], {class: "", "text-anchor": "start"}); xT(g, 100, 52, L[1], 48, r[4], {class: "", "text-anchor": "start"}); } else xT(g, 100, 20, r[1], 56, r[4], {class: "", "text-anchor": "start"}); g.w = r[2]; return g; });
  s.B = nG(st); s.camB = nG(s.B); s.bay = eBay(s.camB, {sd: 141, pontoon: 900}); s.bB = [FW.green, FW.gold, FW.red].map(c => fBurst(s.camB, c, 170)); s.kid = xKidN(s.camB); s.ad = fAdult(s.camB);
  s.bud = ["pip", "momo", "basil"].map(w => xBud(s.camB, w)); s.hny = chip(s.B, "🎆 Happy New Year!", "#f72585", {fs: 70});
  s.run = t => { const a = (w, f) => xW("close", w, f), t0 = SC.close.t0, tB = a("happy", .9) - .15;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    eCam(s.camA, t, [[t0, 810, 480, 1], [tB, 700, 520, 1.1]]); popAt(s.rem, 600, 120, t, t0 - .1);
    s.rows.forEach((g, i) => popAt(g, 30, 320 + i * 220, t, i ? a(g.w, .3 + i * .25) - .1 : Math.min(a(g.w, .3) - .1, t0 + .05)));   /* FIX: the first row lands with the card */
    eCam(s.camB, t, [[tB, 810, 420, 1.1], [tB + 4, 810, 480, 1]]); let mx = 0; s.bB.forEach((q, i) => { mx = Math.max(mx, q.run(t, 520 + i * 330, 220 + 40 * (i % 2), fEvery(t, tB + .1 + i * .5, 2.2))); }); s.bay.water.run(t, FW.green, mx * .4);
    tf(s.ad, "translate(200 1010)"); tf(s.kid, "translate(370 1010) scale(.74)"); xBodyLife(s.kid, t);
    s.bud.forEach((b, i) => xShow(b, [800, 1060, 1320][i], 1010 - 20 * Math.abs(Math.sin((t - tB) * 5 + i)), 300, "cheer", t, {flip: i === 2})); popAt(s.hny, 810, 560, t, tB + .2); };
  return s; })();

/* Shorts: "Watch the full episode": a night bay with gentle bursts, the episode card, the buddies */
S.watchS = (() => { const s = scene("watchS", "#0a0f33", "#2a1a6e"), st = xWhole(s);
  s.cam = nG(st); s.bay = eBay(s.cam, {sd: 151, pontoon: 820, yP: 2000}); s.bB = [FW.red, FW.blue, FW.yellow].map(c => fBurst(s.cam, c, 170));
  s.bd = ["pip", "momo", "basil"].map(w => xBud(st, w)); s.c = chip(st, "▶ TheOneApp, Explored · EP 29", "#f72585", {fs: 52});
  s.run = t => { const t0 = SC.watchS.t0; eCam(s.cam, t, [[t0, 810, 420, 1.1], [t0 + 4, 810, 480, 1]]);
    s.bB.forEach((q, i) => q.run(t, 450 + i * 360, 230 + 50 * (i % 2), fEvery(t, t0 - .4 + i * .5, 2)));
    s.bd.forEach((b, i) => xShow(b, 470 + i * 340, 900, 330, ["thinking", "cheer", "surprised"][i], t, {flip: i === 2})); popAt(s.c, 810, 990, t, t0 + .2); };
  return s; })();

/* "NOW YOU KNOW!": Pip, Momo and Basil say it with Heart (their mouths move with her line), then cheer as the confetti flies. */
(function () { const N = S.nyk; if (!N) return; const g = el("g", {}, N.stage); N.buds = ["pip", "momo", "basil"].map(w => xBud(g, w));
  const R0 = N.run; N.run = t => { R0(t); const sg = xSeg("nyk"); if (!sg) return; const t1 = sg.t1 + .1;
    xTalk.all = true; const X = SHORT ? [250, 600, 950] : [140, 600, 1060], Y = SHORT ? 1150 : 1000, H = SHORT ? 330 : 300;
    N.buds.forEach((b, i) => { const k = Math.max(0, pop(t, sg.t0 - .5 + i * .06, .4)); xShow(b, X[i], Y + (t > t1 ? -30 * Math.abs(Math.sin((t - t1) * 6 + i)) : 0), H * k + .01, t <= t1 ? "sit" : "cheer", t, {}); });
    xTalk.all = false; }; })();
/* ======================================================================================================================
   LIKE AND SUBSCRIBE (the teacher, 5 Dec 2026: "for ALL videos, add in the 'click like and subscribe' word at the end of the video"):
   as EP24 (ep24/scenes2.js S.subx), drawn again here: LIKE above Pip, THE BELL above Momo, SUBSCRIBE above Basil; then they cheer and wave. */
const xStar = (p, r, col) => el("path", {d: `M0 ${-r} Q${r * .16} ${-r * .16} ${r} 0 Q${r * .16} ${r * .16} 0 ${r} Q${-r * .16} ${r * .16} ${-r} 0 Q${-r * .16} ${-r * .16} 0 ${-r} Z`, fill: col, stroke: INK, "stroke-width": 3}, p);
S.subx = (() => { const s = scene("subx", "#0F6E8C", "#0F6E8C"), st = xWhole(s);
  xBg(st, "#0F6E8C"); s.rays = el("g", {opacity: .28}, st); for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7; el("path", {d: `M0 0 L${1900 * Math.cos(a)} ${1900 * Math.sin(a)} L${1900 * Math.cos(a + .14)} ${1900 * Math.sin(a + .14)} Z`, fill: "#ffd34d"}, s.rays); }
  const X = [330, 810, 1290], IY = 280, FY = 1000, BH = SHORT ? 440 : 360;
  const ring = (x, y, col) => { const g = el("g", {opacity: 0}, st); g.c = el("circle", {cx: x, cy: y, r: 90, fill: "none", stroke: col}, g); g.st = [];
    for (let i = 0; i < 10; i++) g.st.push(xStar(el("g", {}, g), 16, "#FFF6B0")); g.x = x; g.y = y; return g; };
  const ringRun = (g, t, a) => { const u = t - a; if (u < 0 || u > .6) { op(g, 0); return; } const e = 1 - Math.pow(1 - u / .6, 3); op(g, 1 - e);
    set(g.c, "r", 90 + 170 * e); set(g.c, "stroke-width", 14 * (1 - e) + .1); g.st.forEach((p, i) => { const an = i * Math.PI / 5 + .3, r = 110 + 160 * e; tf(p, `translate(${g.x + Math.cos(an) * r} ${g.y + Math.sin(an) * r}) scale(${1.3 - e}) rotate(${u * 300})`); }); };
  const popK = (t, a0, b) => { if (t < a0 - .02) return [0, 0]; const k = Math.max(0, pop(t, a0, .45)) * (1 + .02 * Math.sin((t - a0) * 4.1)); let sx = k, sy = k;
    if (t >= b) { const u = t - b, w = Math.exp(-u * 7) * Math.cos(u * 26); sx *= 1 + .16 * w; sy *= 1 - .2 * w; } return [sx, sy]; };
  s.like = el("g", {}, st); s.likeC = el("circle", {r: 112, stroke: INK, "stroke-width": 10}, s.like); s.thumb = el("g", {}, s.like);
  el("path", {d: "M-46 -6 H-22 V58 H-46Z"}, s.thumb); el("path", {d: "M-14 -6 L10 -52 Q16 -64 28 -58 Q38 -52 34 -36 L26 -8 H56 Q72 -8 70 8 L60 48 Q56 60 42 60 H-14Z"}, s.thumb);
  s.likeL = el("g", {}, st); s.likeT = tx(s.likeL, {x: 0, y: 18, "text-anchor": "middle", "font-size": 58, "font-weight": 700, fill: "#fff", class: "out", "stroke-width": 12, "letter-spacing": 3}, "LIKE");
  s.ring1 = ring(X[0], IY, "#7FC4FF");
  s.notes = [0, 1, 2, 3, 4].map(() => { const g = el("g", {}, st); el("ellipse", xA({cx: 0, cy: 22, rx: 17, ry: 12, fill: "#fff", "stroke-width": 5, transform: "rotate(-20 0 22)"}), g);
    el("path", {d: "M14 18 V-28 Q28 -20 34 -6", stroke: INK, "stroke-width": 7, fill: "none", "stroke-linecap": "round"}, g); return g; });
  s.bell = el("g", {}, st); s.bellIn = el("g", {}, s.bell);
  el("path", xA({d: "M0 -110 Q-14 -110 -14 -96 L-12 -88 Q-78 -70 -84 4 L-92 60 Q-112 72 -112 88 H112 Q112 72 92 60 L84 4 Q78 -70 12 -88 L14 -96 Q14 -110 0 -110Z", fill: "#FFC83A", "stroke-width": 9, "stroke-linejoin": "round"}), s.bellIn);
  el("path", {d: "M-56 -20 Q-50 -56 -18 -66", stroke: "#FFF1B8", "stroke-width": 12, fill: "none", "stroke-linecap": "round"}, s.bellIn); s.clap = el("circle", xA({cy: 104, r: 20, fill: "#E09A00", "stroke-width": 7}), s.bellIn);
  s.ring2 = ring(X[1], IY - 10, "#FFE27A");
  const SW = 470; s.sub = el("g", {}, st); s.subR = el("rect", {x: -SW / 2, y: -60, width: SW, height: 120, rx: 60, stroke: "#fff", "stroke-width": 6}, s.sub);
  s.subOff = el("g", {}, s.sub); const bl = el("g", {transform: `translate(${-SW / 2 + 62} 0)`}, s.subOff); el("path", {d: "M-22 12 Q-22 -26 0 -28 Q22 -26 22 12 L28 20 H-28Z", fill: "#fff"}, bl); el("circle", {cy: 27, r: 7, fill: "#fff"}, bl);
  tx(s.subOff, {x: 36, y: 21, "text-anchor": "middle", "font-size": 58, "font-weight": 700, fill: "#fff", "letter-spacing": 3}, "SUBSCRIBE");
  s.subOn = tx(s.sub, {x: 0, y: 20, "text-anchor": "middle", "font-size": 52, "font-weight": 700, fill: "#fff", "letter-spacing": 2}, "SUBSCRIBED ✓");
  s.ring3 = ring(X[2], IY, "#FFB4AE"); seed = 404; s.conf = []; for (let i = 0; i < 26; i++) { const g = el("g", {}, st); xStar(g, 14, ["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]); s.conf.push({g, a: rnd() * Math.PI * 2, v: 380 + 520 * rnd()}); }
  s.buds = ["pip", "momo", "basil"].map(w => xBud(st, w));
  s.times = () => { const sg = xSeg("sub"), c = TL.cues.sub || {}; if (!sg) return {like: 1e9, bell: 1e9, sub: 1e9};
    const like = (c.like !== undefined ? c.like : sg.t0 + .4) - .55, sub = Math.max((c.subscribe !== undefined ? c.subscribe : sg.t1 - .3) - .55, like + 1.2); return {like, bell: (like + sub) / 2, sub}; };
  s.run = t => { const {like, bell, sub} = s.times(), B = .55; tf(s.rays, `translate(810 480) rotate(${t * 7})`);
    let [sx, sy] = popK(t, like - .1, like + B); const lon = t >= like + B + .05; tf(s.like, `translate(${X[0]} ${IY}) scale(${sx} ${sy})`);
    set(s.likeC, "fill", lon ? "#2F7BF5" : "#fff"); set(s.likeC, "stroke", lon ? "#fff" : INK); s.thumb.querySelectorAll("path").forEach(p => set(p, "fill", lon ? "#fff" : INK));
    const kl = t >= like + .05 ? Math.min(1, Math.max(0, pop(t, like + .05, .4))) : 0; tf(s.likeL, `translate(${X[0]} ${IY + 175}) scale(${kl})`); s.likeT.textContent = lon ? "LIKED!" : "LIKE"; set(s.likeT, "fill", lon ? "#9FD3FF" : "#fff");
    ringRun(s.ring1, t, like + B + .05);
    const [bx] = popK(t, bell - .1, 1e9), u = t - bell - B, sw = u > 0 ? 24 * Math.exp(-u * 1.6) * Math.sin(u * 13) : 3 * Math.sin(t * 2.2), drop = t < bell + .3 ? -160 * (1 - ramp(t, bell - .1, bell + .3)) : 0;
    tf(s.bell, `translate(${X[1]} ${IY - 10 + drop}) scale(${bx})`); tf(s.bellIn, `rotate(${sw} 0 -100)`); set(s.clap, "cx", 8 * Math.sin(u > 0 ? u * 13 + 1 : 0)); ringRun(s.ring2, t, bell + B + .05);
    s.notes.forEach((g, i) => { const v = u - i * .28; if (v < 0 || v > 1.6) { op(g, 0); return; } op(g, 1 - ramp(v, 1.1, 1.6));
      tf(g, `translate(${X[1] + (i % 2 ? 1 : -1) * (130 + 40 * v) + 18 * Math.sin(v * 6)} ${IY - 50 - 170 * v}) rotate(${12 * Math.sin(v * 5)})`); });
    [sx, sy] = popK(t, sub - .1, sub + B); const son = t >= sub + B + .05; tf(s.sub, `translate(${X[2]} ${IY}) scale(${sx} ${sy})`);
    set(s.subR, "fill", son ? "#5E6B7A" : "#E1251B"); op(s.subOff, son ? 0 : 1); op(s.subOn, son ? 1 : 0); ringRun(s.ring3, t, sub + B + .05);
    const uc = t - sub - B - .05; s.conf.forEach((c, i) => { if (uc < 0 || uc > 1.6) { op(c.g, 0); return; } op(c.g, 1 - ramp(uc, 1.1, 1.6));
      tf(c.g, `translate(${X[2] + Math.cos(c.a) * c.v * uc} ${IY + Math.sin(c.a) * c.v * uc * .8 + 420 * uc * uc}) rotate(${uc * 360 + i * 25})`); });
    const end = sub + B + .5;
    [like, bell, sub].forEach((tb, i) => { const b = s.buds[i], hop = 46 * Math.max(0, Math.sin(Math.PI * clamp((t - (tb + B - .25)) / .5))), ce = end + i * .2;
      const pose = t < tb + B - .3 ? "sit" : t < tb + B + .45 ? "pointing" : t < ce ? "sit" : t < ce + 1.4 ? "cheer" : t < ce + 1.9 ? "sit" : t < ce + 3.1 ? "waving" : "sit";
      const k = Math.max(0, pop(t, SC.subx.t0 - .35 + i * .08, .4)); xShow(b, X[i], FY - hop - (pose === "cheer" ? 24 * Math.abs(Math.sin((t - ce) * 6)) : 0), BH * k + .01, pose, t, {flip: i === 2}); }); };
  return s; })();

/* FIX (teacher, 12 Dec 2026): every chip keeps 40 px or more from the frame edge. The engine parks the key-word shelf flush at x 1880 (the
   pill outline reaches 1882); this nudges every parked pill 12 px further in (right edge 1868, outline 1870: a 50 px margin). It runs
   just after the engine's own fonts-ready pass that measures the pills. */
document.fonts.ready.then(() => Promise.resolve().then(() => { if (typeof KW !== "undefined") KW.forEach(K => { K.sw += 24; }); }));
