/* ep20/scenes2.js: TheOneApp, Explored EP20, the narrated scenes from the void deck to the end (after ep20/scenes.js).
   Rule 9: steel (the sardine can, the paper clip) is magnetic; aluminium (the drink can) and copper (the wire) are metals but non-magnetic.
   Singapore's highest temperature ever recorded is 37 °C; NEA said in March 2016 that the "equinox heat" message was not true. In May 2025
   PIB Fact Check called the "55 °C alert" posts fake (real forecasts come from IMD). NEA's dengue forecasting tool (from 2013) warns of big
   outbreaks up to about three months ahead; India's AI monsoon forecasts went to about 38 million farmers by text message in 2025 and
   warned of a pause in the rains; NOAA (the US weather agency) began running AI weather models in December 2025, and a mix of AI with the
   older physics models did best in tests; the US National Weather Service says the Empire State Building (drawn to scale: 381 m to the
   roof, 443 m to the tip) is hit about 23 times a year. Real maps (Natural Earth). Rule 3: the lightning glows softly and hurts nobody. */

/* ======================================================================================================================
   THE VOID DECK (pip2, mont silent, pip3, momo3): Sunday at the void deck of Pip's block: Pip with a horseshoe magnet and the new tip, the
   blue recycling bin -> MONTAGE: CLANG! a sardine can jumps to the magnet -> a drink can won't budge -> "3 HOURS LATER" orange light, a
   heap of cans -> Pip's close-up: "My magnet is broken!" -> Momo's close-up: "Or... the tip is wrong!" */
S.voidDeck = (() => { const s = scene("voidDeck", "#a8dadc", "#e9f5db"), st = xWhole(s);
  s.A = el("g", {}, st); s.vd = e20VoidDeck(s.A); s.pip = xBud(s.A, "pip"); s.magA = e20Magnet(s.A, .9); s.ph = e20App(s.A, {tip: ["Magnets attract", "all metals!"], badge: "NEW VIDEO · just now"});
  s.card = povCard17(st, "SUNDAY · THE VOID DECK"); s.recy = g19Label(s.A, "♻️ cans for recycling", "#1d4ed8", 42);
  s.M1 = el("g", {}, st); eBg(s.M1, "#ffd166", "#f4a261"); s.mag1 = e20Magnet(s.M1, 1.6); s.sar = e20Sardine(s.M1); s.clang = xWord(s.M1, "CLANG!", "#fff", 120);
  s.M2 = el("g", {}, st); eBg(s.M2, "#90e0ef", "#48cae4"); s.mag2 = e20Magnet(s.M2, 1.6); s.can2 = e20DrinkCan(s.M2); s.q2 = eQ(s.M2, 180, "#fff");
  s.M3 = el("g", {}, st); s.vd3 = e20VoidDeck(s.M3); op(s.vd3.shade, .28); s.heap = el("g", {}, s.M3); seed = 61; for (let i = 0; i < 14; i++) { const c = e20DrinkCan(s.heap); tf(c, `translate(${-260 + rnd() * 520} ${-rnd() * 120}) rotate(${-70 + rnd() * 140}) scale(.7)`); }
  s.pip3 = xBud(s.M3, "pip"); s.mag3 = e20Magnet(s.M3, .8); s.later = xT(s.M3, 0, 0, "3 HOURS LATER...", 84, "#fff");
  s.cuP = xCU(st, "pip", "#ffd166", "#ff9f1c", d => { const g = el("g", {transform: "translate(1220 420)"}, d); s.magP = e20Magnet(g, 1.5); tf(s.magP, "rotate(150)"); s.crk = el("path", {d: "M-20 -60 L10 -20 L-14 10 L20 50", stroke: INK, "stroke-width": 8, fill: "none"}, g); s.qP = eQ(g, 160); tf(s.qP, "translate(230 -150)"); });
  s.cuM = xCU(st, "momo", "#e0aaff", "#9d4edd", d => { const g = el("g", {transform: "translate(1220 420)"}, d); s.phM = e20App(g, {tip: ["Magnets attract", "all metals!"], badge: "NEW VIDEO · 2 days ago"}); tf(s.phM, "rotate(8) scale(.8)");
    s.mgM = eMag(g, 1.1); });
  s.run = t => { const a = (w, f) => xW("pip2", w, f), t0 = SC.voidDeck.t0, sm = xSeg("mont"), m0 = sm ? sm.t0 - .25 : 1e9, m1 = m0 + 1.05, m2 = m1 + 1.05, m3 = sm ? sm.t1 + .2 : 1e9;
    xVis(s.A, t < m0); xVis(s.M1, xIn(t, m0, m1)); xVis(s.M2, xIn(t, m1, m2)); xVis(s.M3, xIn(t, m2, m3));
    xShow(s.pip, 640, 880, 420, xGest("pip", "pip2", t, "pointing", {post: 1}), t); tf(s.magA, `translate(860 ${600 + 8 * Math.sin(t * 3)}) rotate(-20) scale(.9)`);
    tf(s.ph, `translate(1150 380) rotate(6) scale(${.62 * Math.max(0, pop(t, a("tip", .4)))})`); s.ph.big.run(t); s.ph.mini.run(t); s.ph.glowOn(.5);
    pCard(s.card, t, t0 - .2, t0 + 2.6, 120); popAt(s.recy, 1500, 470, t, a("recycling", .9));
    // the montage
    const u1 = t - m0; tf(s.mag1, "translate(810 260)"); tf(s.sar, `translate(810 ${lerp(820, 470, ease(ramp(u1, .3, .45)))}) rotate(${u1 > .45 ? 4 * Math.sin(u1 * 30) * Math.exp(-u1 * 3) : 0}) scale(1.6)`); xWordRun(s.clang, 1240, 330, t, m0 + .45, .7, -8);
    const u2 = t - m1; tf(s.mag2, `translate(${810 + 30 * Math.sin(u2 * 14)} ${300 + 40 * Math.abs(Math.sin(u2 * 7))})`); tf(s.can2, "translate(810 830) scale(1.6)"); eQRun(s.q2, 1250, 360, t, m1 + .45);
    tf(s.heap, "translate(1120 860)"); xShow(s.pip3, 560, 880, 400, "oops", t); tf(s.mag3, "translate(760 620) rotate(40) scale(.8)"); popAt(s.later, 810, 170, t, m2 + .05);
    xCUrun(s.cuP, "pip3", t, {pose: "oops"}); xCUrun(s.cuM, "momo3", t); if (s.phM) { s.phM.big.run(t); s.phM.mini.run(t); tf(s.mgM, `translate(${-60 + 20 * Math.sin(t * 2)} ${-40 + 14 * Math.cos(t * 2)}) scale(1.1)`); } };
  return s; })();

/* ======================================================================================================================
   THE MAGNET FAIR TEST (h4, tests silent, h5). The board: kept the same: the magnet, how it is held; changed: what the object is made of
   -> on "Change" four things on the table under the same magnet: a sardine can, a paper clip, a drink can, a copper wire -> the test (silent):
   the magnet passes over each: the can and the clip jump up and stick, the drink can and the wire stay put -> rows: thing / material /
   magnetic or non-magnetic -> on "false" the tip card: "Magnets attract all metals" FALSE; the true line: "Magnets attract some metals,
   like iron and steel". */
S.magnetTest = (() => { const s = scene("magnetTest", "#e9ecef", "#dee2e6"), st = xWhole(s);
  const obj = [["sardine can", "steel", 1, e20Sardine], ["paper clip", "steel", 1, e20Clip], ["drink can", "aluminium", 0, e20DrinkCan], ["copper wire", "copper", 0, e20Wire]];
  s.A = el("g", {}, st); eBg(s.A, "#dee2ff", "#b8c0ff"); s.bd = el("g", {}, s.A); el("rect", xA({x: -560, y: -330, width: 1120, height: 660, rx: 36, fill: "#fff", "stroke-width": 9}), s.bd);
  xT(s.bd, 0, -240, "FAIR TEST 🧲", 72, "#3a0ca3", {class: ""}); s.k1 = el("g", {}, s.bd); xT(s.k1, -480, -120, "KEPT THE SAME:", 50, "#2d6a4f", {class: "", "text-anchor": "start"}); xT(s.k1, -480, -40, "🧲 the magnet   ✋ how it's held", 50, INK, {class: "", "text-anchor": "start"});
  s.k2 = el("g", {}, s.bd); xT(s.k2, -480, 90, "CHANGED:", 50, "#e76f51", {class: "", "text-anchor": "start"}); xT(s.k2, -480, 170, "🔩 what the object is made of", 50, INK, {class: "", "text-anchor": "start"});
  const tab = p => { el("rect", xA({x: -700, y: 700, width: 3300, height: 50, fill: "#ced4da", "stroke-width": 7}), p); el("rect", {x: -700, y: 750, width: 3300, height: SHORT ? 1600 : 600, fill: "#8d99ae"}, p); };
  s.B = el("g", {}, st); eBg(s.B, "#fff3c4", "#ffe8a3"); tab(s.B); s.oB = obj.map(o => o[3](s.B)); s.magB = e20Magnet(s.B, 1.1); s.hand = el("g", {}, s.B);
  s.nB = obj.map(o => xT(s.B, 0, 0, o[0], 44, INK, {class: ""}));
  s.D = el("g", {}, st); eBg(s.D, "#e0fbfc", "#caf0f8"); s.oD = obj.map(o => o[3](s.D)); s.mk = obj.map(o => o[2] ? xTick(s.D, 40) : xCross(s.D, 40));
  s.r1 = obj.map(o => xT(s.D, 0, 0, o[0], 42, INK, {class: ""})); s.r2 = obj.map(o => xT(s.D, 0, 0, o[1], 50, o[2] ? "#457b9d" : "#e85d04", {class: ""})); s.r3 = obj.map(o => g19Label(s.D, o[2] ? "magnetic" : "non-magnetic", o[2] ? "#2d6a4f" : "#7b2cbf", SHORT ? 46 : 38));
  s.lineD = [0, 1].map(i => el("path", {d: `M-100 ${[560, 700][i]} H1720`, stroke: "#adb5bd", "stroke-width": 4, "stroke-dasharray": "14 10"}, s.D));
  s.E = el("g", {}, st); eBg(s.E, "#3c096c", "#7b2cbf"); s.tipE = el("g", {}, s.E); el("rect", xA({x: -500, y: -110, width: 1000, height: 220, rx: 30, fill: "#faf5ff", "stroke-width": 8}), s.tipE);
  const r = e20Robot(s.tipE); tf(r, "translate(-400 0) scale(.42)"); xT(s.tipE, 70, 20, "“Magnets attract all metals!”", 52, INK, {class: ""});
  s.trueE = g19Label(s.E, "✓ Magnets attract iron and steel", "#2d6a4f", 54);
  s.stamp = e20Stamp(s.E, "✗ FALSE", "#d62828");
  s.run = t => { const a = (w, f) => xW("h4", w, f), b = (w, f) => xW("h5", w, f), t0 = SC.magnetTest.t0, tB = a("change", .65) - .1, st0 = xSeg("tests"), tD = xSeg("h5") ? xSeg("h5").t0 - .3 : 1e9, tE = b("but", .75) + .15;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tD)); xVis(s.D, xIn(t, tD, tE)); xVis(s.E, t >= tE);
    tf(s.bd, `translate(810 470) scale(${Math.max(0, pop(t, t0 - .1)) * .95})`); op(s.k1, ramp(t, t0 + .25, t0 + .45)); op(s.k2, 0);   // 12 Dec: the first row lands with the card (it stood blank for 2 s)
    // B: the things on the table; the test passes over them (the steel ones jump up and stick)
    /* 12 Dec: closer together in a Short (the copper wire was cut off) */ const X = SHORT ? [420, 680, 940, 1200] : [330, 650, 970, 1290], T0 = st0 ? st0.t0 : 1e9, D0 = st0 ? (st0.t1 - st0.t0) : 2;
    const mx = t < T0 ? 810 : lerp(250, 1370, clamp((t - T0 + .1) / (D0 + .2))); tf(s.magB, `translate(${mx} ${t < T0 ? 300 + 6 * Math.sin(t * 3) : 380})`); tf(s.hand, `translate(${mx} ${t < T0 ? 300 : 380})`);
    s.oB.forEach((g, i) => { const steel = obj[i][2], tp = T0 + (X[i] - 250) / 1120 * (D0 + .2) - .05, up = steel ? ease(ramp(t, tp, tp + .15)) : 0, x = up ? mx : X[i], y = lerp(700, 380 + 108, up);
      tf(g, `translate(${x} ${y}) scale(${Math.max(0, pop(t, tB + .15 + i * .2)) * (SHORT ? .9 : 1.1)}) rotate(${!steel && xIn(t, tp, tp + .4) ? 3 * Math.sin(t * 40) : 0})`); popAt(s.nB[i], X[i], 830, t, tB + .3 + i * .2); op(s.nB[i], t < T0 ? 1 : 0); });
    // D: rows: thing / material / magnetic or non-magnetic
    s.oD.forEach((g, i) => { tf(g, `translate(${X[i]} 330) scale(${SHORT ? .85 : 1.05})`); popAt(s.mk[i], X[i] + (SHORT ? 75 : 100), 180, t, b(i < 2 ? "sticks" : "don't", .5) + (i % 2) * .15); popAt(s.r1[i], X[i], 430, t, tD + .2 + i * .1);
      popAt(s.r2[i], X[i], 630, t, i < 2 ? b("steel", .1) + i * .15 : b(i === 2 ? "aluminium" : "copper", .3)); popAt(s.r3[i], X[i], 790, t, i < 2 ? b("metals", .65) + i * .1 : b("non-magnetic", .75) + (i - 2) * .15); });
    s.lineD.forEach(e => op(e, .8));
    // E: the tip is false; the true line
    popAt(s.tipE, 810, 330, t, tE + .05); xStampRun(s.stamp, 1100, 440, t, b("false", .95), -10); popAt(s.trueE, 810, 700, t, tE + .9); };
  return s; })();

/* the board's second row lands on "Change only one thing" (the board stays up until then) */
(function () { const M = S.magnetTest, R0 = M.run; M.run = t => { R0(t); const a = (w, f) => xW("h4", w, f); op(M.k2, ramp(t, a("change", .65) - .4, a("change", .65) - .2)); }; })();

/* ======================================================================================================================
   PIP FLOPS (pip4): late afternoon at the void deck, a heap of cans, Pip slumped on the stone bench: "I wasted a whole afternoon!" */
S.voidFlop = (() => { const s = scene("voidFlop", "#ff9f1c", "#ffd166"), st = xWhole(s);
  s.vd = e20VoidDeck(st); op(s.vd.shade, .32); s.heap = el("g", {}, st); seed = 63; for (let i = 0; i < 18; i++) { const c = e20DrinkCan(s.heap); tf(c, `translate(${-300 + rnd() * 600} ${-rnd() * 160}) rotate(${-80 + rnd() * 160}) scale(.75)`); }
  s.pip = xBud(st, "pip"); s.sw = el("g", {}, st); wDrop(s.sw, 26, {col: "#90e0ef"}); s.flop = xWord(st, "FLOP!", "#fff", 110);
  s.run = t => { const t0 = SC.voidFlop.t0; tf(s.heap, "translate(1200 870)"); xShow(s.pip, 760, 760 + 36 * ease(ramp(t, t0 - .3, t0 + .4)), 400, "sit", t, {rot: -8 - 6 * ease(ramp(t, t0 - .3, t0 + .4))});   /* 12 Dec: he slumps down on the bench */ tf(s.sw, `translate(920 ${330 + 30 * ramp(t, t0, t0 + 1.6)})`);
    xWordRun(s.flop, 400, 260, t, t0 - .3, 1.4, -10); };
  return s; })();

/* ======================================================================================================================
   BASIL'S EQUINOX (basil3, hide silent, momo4): Basil's close-up with the channel's new video on his phone ("40 °C on the equinox! Stay
   indoors!") -> mock-epic: black bars, "THE DAY... OF THE EQUINOX." -> the flat by day, curtains shut, three fans running, Basil hiding
   between them -> Momo with the weather service's page on her phone: "Today: 26 °C to 32 °C, a few showers". */
S.flat = (() => { const s = scene("flat", "#f6e8c3", "#e8d5a8"), st = xWhole(s);
  s.cuB = xCU(st, "basil", "#ffadad", "#ffd6a5", d => { const g = el("g", {transform: "translate(1220 420)"}, d); s.phB = e20App(g, {tip: ["EQUINOX ALERT!", "40 °C!", "Stay indoors!"], badge: "NEW VIDEO · just now"}); tf(s.phB, "rotate(8) scale(.85)"); s.phB.glowOn(1);
    s.th = g19Thermo(g, 260, {min: 20, max: 45, step: 5, zero: false, readout: true});   /* 12 Dec: a 20-45 °C scale with a reading (it showed a "0 °C" label) */ tf(s.th, "translate(-300 140) scale(.9)"); });
  s.H = el("g", {}, st); xBg(s.H, "#10002b"); s.hT = [xT(s.H, 0, 0, "THE DAY...", 110, "#fff"), xT(s.H, 0, 0, "OF THE EQUINOX.", 120, "#ffd60a")];
  el("rect", {x: -700, y: -900, width: 3300, height: 1020, fill: "#000"}, s.H); el("rect", {x: -700, y: 860, width: 3300, height: 900, fill: "#000"}, s.H);
  s.R = el("g", {}, st); s.room = e20Living(s.R, {day: true, sofaX: 760}); s.fans = [0, 1, 2].map((_, i) => e20Fan(s.R, ["#90e0ef", "#ffafcc", "#caffbf"][i])); s.bas = xBud(s.R, "basil"); s.curt = el("g", {}, s.R);
  el("rect", xA({x: 1000, y: 70, width: 330, height: 480, fill: "#e5989b", "stroke-width": 6}), s.curt); el("rect", xA({x: 1330, y: 70, width: 330, height: 480, fill: "#e5989b", "stroke-width": 6}), s.curt);
  s.hid = g19Label(s.R, "🙈 hiding from the heat", "#c9184a", 44);
  s.M = el("g", {}, st); s.roomM = e20Living(s.M, {day: true, sofaX: 700}); s.mo = xBud(s.M, "momo"); s.ba = xBud(s.M, "basil"); s.ph = g19Phone(s.M);
  { const S2 = s.ph.scr; el("rect", {x: -150, y: -260, width: 300, height: 520, fill: "#e0fbfc"}, S2); el("rect", {x: -150, y: -260, width: 300, height: 74, fill: "#0077b6"}, S2);
    xT(S2, 0, -212, "🌦️ WEATHER", 34, "#fff", {"stroke-width": 6}); xT(S2, 0, -130, "Singapore · today", 30, INK, {class: ""}); emo(S2, 0, -30, 110, "⛅");
    xT(S2, 0, 90, "26 °C to 32 °C", 40, INK, {class: ""}); xT(S2, 0, 150, "a few showers", 34, "#0077b6", {class: ""}); }
  s.src = g19Label(s.M, "✓ a trusted source", "#2d6a4f", 46);
  s.run = t => { const sh = xSeg("hide"), h0 = sh ? sh.t0 - .3 : 1e9, h1 = h0 + 1.5, m0 = xSeg("momo4") ? xSeg("momo4").t0 - .3 : 1e9;
    if (xCUrun(s.cuB, "basil3", t)) { s.phB.big.run(t); s.phB.mini.run(t); const s3 = xSeg("basil3"); s.th.at(lerp(30, 40, ease(ramp(t, s3.t0 + .4, xW("basil3", "degrees", .7) + .3))) + .4 * Math.sin(t * 6) * ramp(t, xW("basil3", "degrees", .7), xW("basil3", "degrees", .7) + .5)); }   // 12 Dec: the column climbs through the line
    xVis(s.H, xIn(t, h0, h1)); xVis(s.R, xIn(t, h1, m0)); xVis(s.M, t >= m0);
    popAt(s.hT[0], 810, 380, t, h0 + .1); popAt(s.hT[1], 810, 560, t, h0 + .6);
    s.fans.forEach((f, i) => { tf(f, `translate(${[340, 1180, 1440][i]} 900) scale(${[1, .9, 1.05][i]})`); f.spin(t * 900 + i * 40); }); xShow(s.bas, 760, 880, 400, "worried", t);
    popAt(s.hid, 760, 120, t, h1 + .3);
    xShow(s.mo, 560, 880, 430, "sit", t); xShow(s.ba, 1060, 880, 360, "thinking", t, {flip: true}); tf(s.ph, `translate(1380 430) rotate(6) scale(${.9 * Math.max(0, pop(t, xW("momo4", "check", .3)))})`);
    popAt(s.src, 1380, 860, t, xW("momo4", "source", .6)); };
  return s; })();

/* ======================================================================================================================
   THE EQUINOX (h6): two calendar pages, March and September, each ringed on Heart's word; the Sun right over the equator -> on
   "Singapore's highest" a big thermometer rises to 37 °C ("highest ever"), the 40 °C mark above it crossed out -> on "And in 2016" the old
   chain message on a phone; on "not true" the stamp, the card "NEA: Singapore's National Environment Agency". */
S.equinox = (() => { const s = scene("equinox", "#fff3c4", "#ffd166"), st = xWhole(s);
  s.A = el("g", {}, st); eBg(s.A, "#fff3c4", "#ffd166"); s.cal = ["MARCH", "SEPTEMBER"].map((m, i) => { const g = el("g", {}, s.A); el("rect", xA({x: -230, y: -220, width: 460, height: 440, rx: 26, fill: "#fff", "stroke-width": 8}), g);
      el("rect", {x: -226, y: -216, width: 452, height: 100, rx: 22, fill: i ? "#e76f51" : "#2a9d8f"}, g); xT(g, 0, -148, m, 56, "#fff");
      for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) el("rect", {x: -200 + c * 58, y: -90 + r * 70, width: 44, height: 50, rx: 8, fill: "#e9ecef"}, g);
      g.ring = el("circle", {cx: -200 + 5 * 58 + 22, cy: -90 + 2 * 70 + 25, r: 52, fill: "none", stroke: "#e63946", "stroke-width": 12, "stroke-dasharray": 340, "stroke-dashoffset": 340}, g); return g; });
  /* 12 Dec: the kit Sun and a real turning globe (they were plain discs, the frame still); the Sun beside the Earth, level with the equator, its ray
     straight onto the equator (drawn above the Earth it looked as if the Sun stood over the North Pole) */
  s.sun = el("g", {}, s.A); g19Sun(s.sun, 70);
  s.earth = el("g", {}, s.A); s.globe = g19Globe(s.earth, 120, {sunAng: 180, spin: 8, lon0: 60, lat0: 0}); el("path", {d: "M-120 0 H120", stroke: "#e63946", "stroke-width": 6, "stroke-dasharray": "14 10"}, s.earth);
  s.rayA = g19Head(el("path", {d: "", stroke: "#ffb703", "stroke-width": 10, "stroke-dasharray": "18 12", fill: "none"}, s.A));
  s.eqL = g19Label(s.A, "Sun right above the equator", "#e85d04", 40);
  s.B = el("g", {}, st); eBg(s.B, "#ffd6a5", "#ffadad"); s.thB = el("g", {}, s.B); s.tube = el("rect", xA({x: -50, y: -620, width: 100, height: 620, rx: 50, fill: "#fff", "stroke-width": 9}), s.thB); el("circle", xA({cy: 40, r: 90, fill: "#e63946", "stroke-width": 9}), s.thB);
  s.col = el("rect", {x: -26, y: 0, width: 52, height: 40, rx: 24, fill: "#e63946"}, s.thB); const Y = v => -(v - 20) / 25 * 560;
  [20, 25, 30, 35, 40].forEach(v => { el("path", {d: `M50 ${Y(v)} H90`, stroke: INK, "stroke-width": 6}, s.thB); xT(s.thB, -130, Y(v) + 16, `${v} °C`, 40, INK, {class: ""}); });
  s.l37 = g19Label(s.B, "37 °C: Singapore's highest ever", "#c9184a", 50); s.l40 = el("g", {}, s.B); xT(s.l40, 0, 16, "40 °C", 64, "#adb5bd", {class: ""}); s.x40 = xCross(s.l40, 54); tf(s.x40, "translate(0 -4)");
  s.C = el("g", {}, st); eBg(s.C, "#caf0f8", "#90e0ef"); s.phC = g19Phone(s.C); { const S3 = s.phC.scr; el("rect", {x: -150, y: -260, width: 300, height: 520, fill: "#f1faee"}, S3);
    el("rect", xA({x: -130, y: -200, width: 260, height: 300, rx: 22, fill: "#d8f3dc", "stroke-width": 4}), S3); [["Forwarded ↪", 22, "#6c757d"], ["EQUINOX!", 40, "#e63946"], ["Stay indoors!", 32, INK], ["It will be", 30, INK], ["very hot!!!", 30, INK]].forEach(([w, fs, c], i) => xT(S3, 0, -160 + i * 54, w, fs, c, {class: ""})); }
  s.nea = g19Label(s.C, "NEA: Singapore's National Environment Agency", "#0077b6", 42); s.yr = chip(s.C, "MARCH 2016", "#3a86ff", {fs: 46}); s.stamp = e20Stamp(s.C, "✗ NOT TRUE", "#d62828");
  s.run = t => { const a = (w, f) => xW("h6", w, f), t0 = SC.equinox.t0, tB = a("singapore's", .25) - .1, tC = a("and#2", .62) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    s.cal.forEach((g, i) => { popAt(g, 240 + i * 410, 470, t, t0 - .1 + i * .2, .78); set(g.ring, "stroke-dashoffset", 340 * (1 - ease(ramp(t, a(i ? "september" : "march", .3), a(i ? "september" : "march", .3) + .4)))); });
    tf(s.sun, `translate(960 560)`); tf(s.earth, "translate(1300 560)"); set(s.rayA, "d", "M1045 560 H1150"); popAt(s.eqL, 1130, 770, t, a("september", .3) + .4);
    tf(s.thB, "translate(560 820)"); const v = lerp(20, 37, ease(ramp(t, tB + .2, a("degrees", .5)))); set(s.col, "y", Y(v)); set(s.col, "height", 40 - Y(v));
    popAt(s.l37, 1140, 820 + Y(37), t, a("thirty-seven", .45)); popAt(s.l40, 820, 820 + Y(40) - 42, t, a("degrees", .5) + .3);   // 12 Dec: a little higher: its X covered the "37" label
    popAt(s.yr, 810, 110, t, a("twenty", .65)); tf(s.phC, `translate(810 ${480}) scale(${.92 * Math.max(0, pop(t, tC + .1))})`); popAt(s.nea, 810, 880, t, a("nea", .7));
    xStampRun(s.stamp, 1180, 470, t, a("not", .9), -10); };
  return s; })();

/* ======================================================================================================================
   BASIL, BACK IN THE FLAT (basil4): the curtains open, the three fans off, Basil at the window: "I hid indoors for nothing!" */
S.flatBack = (() => { const s = scene("flatBack", "#f6e8c3", "#e8d5a8"), st = xWhole(s);
  s.room = e20Living(st, {day: true, sofaX: 560}); s.fans = [0, 1, 2].map((_, i) => e20Fan(st, ["#90e0ef", "#ffafcc", "#caffbf"][i])); s.bas = xBud(st, "basil"); s.sun = el("g", {}, st); g19Sun(s.sun, 45);   /* 12 Dec: the kit Sun, animated (was a still emoji) */
  s.run = t => { s.fans.forEach((f, i) => { tf(f, `translate(${[120, 300, 1660][i]} 900) scale(.85)`); f.spin(i * 40); }); xShow(s.bas, 760, 880, 440, xGest("basil", "basil4", t, "thinking", {post: 1}), t); tf(s.sun, `translate(1330 ${250 + 6 * Math.sin(t * 2)})`); };
  return s; })();

/* ======================================================================================================================
   INDIA (h7): the real map of India, "May 2025", chat bubbles spreading from phone to phone across the country -> on "posts" one post:
   "ALERT: 55 °C!", forwarded again and again -> on "PIB" the fact-check card; on "fake" the stamp; a second row: real forecasts come from IMD. */
S.indiaFake = (() => { const s = scene("indiaFake", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO20.IN;
  s.A = el("g", {}, st); s.map = g19Map(s.A, M, {main: "india", mainCol: "#ffd166", land: "#d8f3dc"}); s.lbl = g19Label(s.A, "📍 INDIA", "#e85d04", 50); s.may = chip(s.A, "MAY 2025", "#e85d04", {fs: 46});
  s.bub = []; seed = 77; const P = [M.delhi, M.mid, M.kerala, M.north, [520, 420], [700, 430], [560, 640], [690, 360], [610, 560], [740, 520]];
  P.forEach((q, i) => { const g = el("g", {}, s.A); el("path", xA({d: "M-46 -40 H46 Q60 -40 60 -26 V8 Q60 22 46 22 H-10 L-26 40 L-22 22 H-46 Q-60 22 -60 8 V-26 Q-60 -40 -46 -40 Z", fill: "#fff", "stroke-width": 5}), g); emo(g, 0, -4, 36, "🔥"); g.q = q; g.d = i * .25; s.bub.push(g); });
  s.B = el("g", {}, st); eBg(s.B, "#ffe5d9", "#ffcad4"); s.post = g19Phone(s.B); { const S4 = s.post.scr; el("rect", {x: -150, y: -260, width: 300, height: 520, fill: "#fff"}, S4);
    el("rect", {x: -150, y: -200, width: 300, height: 220, fill: "#e63946"}, S4); xT(S4, 0, -130, "⚠️ ALERT!", 46, "#fff", {"stroke-width": 8}); xT(S4, 0, -50, "55 °C!", 72, "#ffd60a", {"stroke-width": 10});
    xT(S4, 0, 70, "Forward to", 32, INK, {class: ""}); xT(S4, 0, 112, "everyone!!!", 32, INK, {class: ""}); xT(S4, 0, 190, "↪ forwarded many times", 22, "#6c757d", {class: ""}); }
  s.copies = [0, 1, 2, 3].map(() => { const g = el("g", {}, s.B); el("rect", xA({x: -90, y: -130, width: 180, height: 260, rx: 18, fill: "#fff", "stroke-width": 5}), g); el("rect", {x: -78, y: -110, width: 156, height: 100, rx: 8, fill: "#e63946"}, g); xT(g, 0, -42, "55 °C!", 40, "#ffd60a", {"stroke-width": 6}); return g; });
  s.C = el("g", {}, st); eBg(s.C, "#d8f3dc", "#b7e4c7"); s.card = xCard(s.C, "PIB FACT CHECK", "#2d6a4f", 1080, 420);
  xT(s.card, 0, 30, "the Indian government's fact-check team", 46, INK, {class: ""}); s.imd = g19Label(s.C, "🌦️ real forecasts: IMD, India's weather department", "#0077b6", 40);
  s.mini = el("g", {}, s.C); el("rect", xA({x: -110, y: -150, width: 220, height: 300, rx: 22, fill: "#fff", "stroke-width": 6}), s.mini); el("rect", {x: -92, y: -126, width: 184, height: 110, rx: 10, fill: "#e63946"}, s.mini); xT(s.mini, 0, -52, "55 °C!", 46, "#ffd60a", {"stroke-width": 7});
  s.stamp = e20Stamp(s.C, "FAKE", "#d62828");
  s.run = t => { const a = (w, f) => xW("h7", w, f), t0 = SC.indiaFake.t0, tB = a("posts", .5) - .1, tC = a("pib", .85) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    popAt(s.lbl, 1100, 200, t, a("india", .1)); popAt(s.may, 1100, 330, t, a("may", .4));
    s.bub.forEach(g => { const ti = a("spread", .15) + g.d * .8; tf(g, `translate(${g.q[0]} ${g.q[1] - 10 * Math.sin(t * 3 + g.d * 4)}) scale(${Math.max(0, pop(t, ti)) * 1.2})`); op(g, t > ti - .05 ? 1 : 0); });
    tf(s.post, `translate(810 470) scale(${.95 * Math.max(0, pop(t, tB + .1))})`);
    s.copies.forEach((g, i) => { const ti = a("claimed", .55) + i * .3, k = ease(ramp(t, ti, ti + .4)); tf(g, `translate(${lerp(810, [330, 1290, 420, 1200][i], k)} ${lerp(470, [280, 280, 690, 690][i], k)}) rotate(${[-10, 8, 6, -8][i] * k + 2.5 * Math.sin(t * 2.2 + i * 1.7) * k}) scale(${(.6 + .4 * k) * (1 + .035 * Math.sin(t * 3.1 + i * 2.3) * k)})`); op(g, t > ti ? 1 : 0); });   /* 12 Dec: the forwarded copies keep jiggling */
    popAt(s.card, 810, 330, t, tC + .1, .95); tf(s.mini, `translate(1380 640) rotate(6)`); xStampRun(s.stamp, 1380, 620, t, a("fake", .95), -12); popAt(s.imd, 700, 770, t, a("fake", .95) + .4); };
  return s; })();

/* ======================================================================================================================
   THE TURN (basil5, pip5, h8): Basil's close-up beside a tally (one tick, two crosses) and a big grey UNFOLLOW button -> Pip's close-up
   hugging his phone ("the ice tip was great! And it's so fast!") -> the robot, very sure: "100% SURE!" -> on "They guess" guess bars and
   the empty "checked?" box -> on "But when people check" the three buddies with a magnifying glass next to the robot: checked, a big tick. */
S.turn = (() => { const s = scene("turn", "#3c096c", "#7b2cbf"), st = xWhole(s);
  s.cuB = xCU(st, "basil", "#e9ecef", "#adb5bd", d => { const g = el("g", {transform: "translate(1220 400)"}, d); s.tal = [xTick(g, 60), xCross(g, 60), xCross(g, 60)]; s.tal.forEach((e, i) => tf(e, `translate(${-250 + i * 170} -120)`));
    s.unf = el("g", {}, g); el("rect", xA({x: -230, y: -60, width: 460, height: 120, rx: 60, fill: "#6c757d", "stroke-width": 7}), s.unf); xT(s.unf, 0, 20, "UNFOLLOW", 56, "#fff", {"stroke-width": 0}); tf(s.unf, "translate(0 80)"); });
  s.cuP = xCU(st, "pip", "#ffd6ff", "#c77dff", d => { const g = el("g", {transform: "translate(1220 420)"}, d); s.phP = e20App(g, {tip: ["Wrap your ice", "in a cloth!"], badge: "NEW VIDEO · just now"}); tf(s.phP, "rotate(-6) scale(.85)"); s.phP.glowOn(1);
    s.hrt = [0, 1, 2].map(i => { const h = emo(g, 0, 0, 70, "💜"); return h; }); });
  s.A = el("g", {}, st); eBg(s.A, "#240046", "#7b2cbf"); s.rob = e20Robot(s.A); s.sure = el("g", {}, s.A); el("rect", xA({x: -200, y: -56, width: 400, height: 112, rx: 56, fill: "#ffd60a", "stroke-width": 8}), s.sure); xT(s.sure, 0, 22, "100% SURE!", 62, INK);
  s.wrong = g19Label(s.A, "...and still wrong sometimes", "#d62828", 50);
  s.B = el("g", {}, st); eBg(s.B, "#10002b", "#3c096c"); s.barB = e20Bars(s.B, [["word?", .9, "#ffd60a"], ["word?", .5, "#9d4edd"], ["word?", .3, "#7b2cbf"]], 300); s.gB = g19Label(s.B, "🎲 it guesses", PUR, 50);
  s.boxB = e20CheckBox(s.B, "CHECKED?"); s.dB = g19Label(s.B, "it doesn't check", "#d62828", 48);
  s.C = el("g", {}, st); eBg(s.C, "#d8f3dc", "#95d5b2"); s.robC = e20Robot(s.C); s.bC = ["pip", "momo", "basil"].map(w => xBud(s.C, w)); s.magC = eMag(s.C, 1.2); s.tkC = xTick(s.C, 90);
  s.hC = g19Label(s.C, "👀 people check + AI = really helpful", "#2d6a4f", 48);
  s.run = t => { const a = (w, f) => xW("h8", w, f), s8 = xSeg("h8"), tA = s8 ? s8.t0 - .3 : 1e9, tB = a("they", .45) - .1, tC = a("but", .7) - .1;
    if (xCUrun(s.cuB, "basil5", t)) { const b = (w, f) => xW("basil5", w, f); s.tal.forEach((e, i) => tf(e, `translate(${-250 + i * 170} -120) scale(${Math.max(0, pop(t, i ? b("wrong", .4) + (i - 1) * .2 : b("right", .2)))})`));
      tf(s.unf, `translate(0 80) scale(${Math.max(0, pop(t, b("unfollowing", .8))) * (1 + .04 * Math.sin(t * 6))})`); }
    if (xCUrun(s.cuP, "pip5", t)) { s.phP.big.run(t); s.phP.mini.run(t); s.hrt.forEach((h, i) => { const q = ((t * .6 + i / 3) % 1); tf(h, `translate(${-220 + i * 200} ${-200 - q * 160})`); op(h, Math.sin(q * Math.PI)); }); }
    xVis(s.A, xIn(t, tA, tB)); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    tf(s.rob, `translate(810 ${450 + 8 * Math.sin(t * 2)}) scale(1.25)`); s.rob.run(t); tf(s.sure, `translate(1240 200) rotate(10) scale(${Math.max(0, pop(t, a("sure", .2)))})`); popAt(s.wrong, 810, 860, t, a("wrong", .35));
    tf(s.barB, "translate(560 650) scale(1.3)"); s.barB.k(.4 + .6 * Math.abs(Math.sin((t - tB) * 2.4))); popAt(s.gB, 560, 170, t, a("guess", .45)); popAt(s.boxB, 1240, 420, t, a("check", .5)); popAt(s.dB, 1240, 640, t, a("check", .5) + .2);
    tf(s.robC, "translate(1260 470) scale(.95)"); s.robC.run(t); ["pip", "momo", "basil"].forEach((w, i) => xShow(s.bC[i], 240 + i * 290, 900, 340, i === 1 ? "pointing" : "thinking", t, {}));
    tf(s.magC, `translate(${960 + 20 * Math.sin(t * 2)} ${430 + 10 * Math.cos(t * 2)}) scale(1.2)`); tf(s.tkC, `translate(1460 220) scale(${Math.max(0, pop(t, a("help", .9) - .2))})`); popAt(s.hC, 810, 120, t, a("help", .9)); };
  return s; })();

/* ======================================================================================================================
   AROUND THE WORLD: SINGAPORE (w1): the real map of Singapore, the year 2013 -> on "computer" NEA's computer program learning from past
   data (years of charts flowing into it) -> on "It warned" the chart: the program's forecast rises weeks before the real outbreak
   ("more than 10 weeks early") -> on "So" acting sooner: an NEA officer checks a flowerpot plate for still water, a family turns a pail over. */
S.worldSG = (() => { const s = scene("worldSG", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO20.SG;
  s.A = el("g", {}, st); g19Map(s.A, M, {land: "#95d5b2"}); s.pin = g19Pin(s.A); s.lbl = g19Label(s.A, "📍 SINGAPORE", "#e63946", 54); s.yr = chip(s.A, "2013", "#2a9d8f", {fs: 54});
  s.B = el("g", {}, st); eBg(s.B, "#e0fbfc", "#a8dadc"); s.lap = el("g", {}, s.B); el("rect", xA({x: -300, y: -200, width: 600, height: 380, rx: 24, fill: "#22223b", "stroke-width": 8}), s.lap); el("rect", {x: -272, y: -172, width: 544, height: 324, rx: 12, fill: "#caf0f8"}, s.lap);
  el("path", xA({d: "M-360 180 H360 L320 230 H-320 Z", fill: "#adb5bd", "stroke-width": 7}), s.lap); s.brain = el("g", {}, s.lap); emo(s.brain, 0, -10, 150, "🧠"); s.gears = [0, 1].map(i => { const e = emo(s.lap, i ? 170 : -170, 70, 70, "⚙️"); return e; });
  s.docs = [0, 1, 2, 3, 4].map(i => { const g = el("g", {}, s.B); el("rect", xA({x: -80, y: -60, width: 160, height: 120, rx: 12, fill: "#fff", "stroke-width": 5}), g); [0, 1, 2, 3].forEach(k => el("rect", {x: -60 + k * 32, y: 40 - (12 + ((i * 7 + k * 5) % 6) * 12), width: 22, height: 12 + ((i * 7 + k * 5) % 6) * 12, fill: "#e85d04"}, g));
    xT(g, 0, -30, ["2008", "2009", "2010", "2011", "2012"][i], 28, INK, {class: ""}); return g; });
  s.lB = g19Label(s.B, "learns from past data", "#0077b6", 46); s.nea = chip(s.B, "NEA", "#0077b6", {fs: 50});
  s.C = el("g", {}, st); eBg(s.C, "#fff3c4", "#ffe8a3"); s.ch = e20Chart(s.C, 980, 440); s.ch.fcPath(.2); s.early = g19Label(s.C, "⏰ more than 10 weeks early", "#7b2cbf", 46);
  s.key = [g19Label(s.C, "the program's warning", PUR, 36), g19Label(s.C, "real cases", "#e85d04", 36)]; s.arr = el("path", {d: "", stroke: "#7b2cbf", "stroke-width": 10, "stroke-linecap": "round", fill: "none"}, s.C);
  s.D = el("g", {}, st); eBg(s.D, "#d8f3dc", "#95d5b2"); el("rect", {x: -700, y: 820, width: 3300, height: SHORT ? 1600 : 600, fill: "#b7b7a4"}, s.D);
  s.off = g19Person(s.D, {col: "#2a9d8f", h: 340, hairCol: "#3d2b1f"}); s.pot = el("g", {}, s.D); el("ellipse", xA({cx: 0, cy: 0, rx: 110, ry: 26, fill: "#bc6c25", "stroke-width": 5}), s.pot); el("path", xA({d: "M-70 0 L-90 -150 H90 L70 0 Z", fill: "#dda15e", "stroke-width": 6}), s.pot); el("path", xA({d: "M0 -150 Q-40 -260 -70 -300 M0 -150 Q30 -280 70 -290", fill: "none", stroke: "#2d6a4f", "stroke-width": 12}), s.pot);
  s.dad = g19Person(s.D, {col: "#e76f51", h: 330, skin: "#c68642"}); s.kid = g19Person(s.D, {col: "#ffd166", h: 220, skin: "#c68642"}); s.pail = el("g", {}, s.D); el("path", xA({d: "M-60 -90 H60 L46 0 H-46 Z", fill: "#3a86ff", "stroke-width": 6}), s.pail);
  s.drop = [0, 1, 2].map(() => wRain(s.D, 14)); s.act = chip(s.D, "✅ ACTING SOONER", "#2d6a4f", {fs: 46});
  s.run = t => { const a = (w, f) => xW("w1", w, f), t0 = SC.worldSG.t0, tB = a("computer", .3) - .1, tC = a("warned", .55) - .1, tD = a("so", .88) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    g19PinRun(s.pin, 810, 470, t, t0 + .1, 1.2); popAt(s.lbl, 810, 300, t, a("singapore", .1) + .1); popAt(s.yr, 810, 820, t, a("thirteen", .15)); popAt(s.nea, 810, 90, t, tB + .1);
    tf(s.lap, "translate(1060 470)"); tf(s.brain, `scale(${1 + .06 * Math.sin(t * 4)})`); s.gears.forEach((e, i) => tf(e, `rotate(${(i ? -1 : 1) * t * 90} ${i ? 170 : -170} 70)`));
    s.docs.forEach((g, i) => { const q = ((t - tB) * .5 + i / 5) % 1; tf(g, `translate(${lerp(120, 760, q)} ${300 + i * 60 - 80 * Math.sin(q * Math.PI)}) scale(${(1.6 - q * .8) * (t > tB ? 1 : 0)})`); op(g, Math.sin(q * Math.PI)); });
    popAt(s.lB, 1060, 820, t, a("learns", .4));
    tf(s.ch, "translate(330 690)"); s.ch.k(ease(ramp(t, tC + .1, tD - .3)), 1); set(s.ch.fc, "stroke-dasharray", `${2400 * ease(ramp(t, tC + .1, tC + 1.2))} 3000`);
    popAt(s.key[0], 560, 400, t, tC + .2); popAt(s.key[1], 1170, 400, t, tC + .4); popAt(s.early, 820, 160, t, a("weeks", .7)); set(s.arr, "d", "M925 262 H770 M800 240 L770 262 L800 284"); op(s.arr, ramp(t, a("weeks", .7), a("weeks", .7) + .3));
    tf(s.off, "translate(420 900) scale(-1 1)"); tf(s.pot, "translate(250 900)"); s.off.walk(0); tf(s.dad, "translate(1030 900)"); tf(s.kid, "translate(1250 900) scale(-1 1)");
    const kp = ease(ramp(t, tD + .3, tD + 1)); tf(s.pail, `translate(1140 ${760}) rotate(${150 * kp})`); s.drop.forEach((d, i) => { const q = clamp((t - tD - .8 - i * .12) / .5); tf(d, `translate(${1180 + i * 20} ${760 + q * 140})`); op(d, q > 0 && q < 1 ? 1 : 0); });
    popAt(s.act, 810, 130, t, tD + .15); };
  return s; })();

/* ======================================================================================================================
   AROUND THE WORLD: INDIA (w2): the real map of India, 2025 -> on "told" a farmer in a field with a basic phone, a text message about the
   monsoon ("38 million farmers") -> on "the monsoon" the rains spread up India from Kerala ("up to 4 weeks ahead") -> on "They even warned"
   the rain front stops: PAUSE ... and they did. */
S.worldIN = (() => { const s = scene("worldIN", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO20.IN;
  s.A = el("g", {}, st); g19Map(s.A, M, {main: "india", mainCol: "#ffd166", land: "#d8f3dc"}); s.lbl = g19Label(s.A, "📍 INDIA", "#e85d04", 54); s.yr = chip(s.A, "2025", "#e85d04", {fs: 54});
  s.B = el("g", {}, st); eBg(s.B, "#bde0fe", "#fefae0"); el("rect", {x: -700, y: 640, width: 3300, height: 900, fill: "#80b918"}, s.B); for (let i = 0; i < 12; i++) el("path", {d: `M${-300 + i * 180} 1000 L${520 + i * 30} 640`, stroke: "#55a630", "stroke-width": 10}, s.B);
  s.far = g19Person(s.B, {col: "#fefae0", h: 400, skin: "#a0522d", legs: "#e9d8a6", hairCol: "#1b1b1b"}); s.turb = el("g", {}, s.B);
  s.fph = el("g", {}, s.B); el("rect", xA({x: -70, y: -130, width: 140, height: 260, rx: 18, fill: "#495057", "stroke-width": 6}), s.fph); el("rect", {x: -54, y: -110, width: 108, height: 100, fill: "#caf0f8"}, s.fph); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) el("rect", {x: -50 + c * 36, y: 10 + r * 34, width: 28, height: 24, rx: 6, fill: "#adb5bd"}, s.fph);
  s.sms = el("g", {}, s.B); el("path", xA({d: "M-300 -110 H300 Q330 -110 330 -80 V80 Q330 110 300 110 H-200 L-260 160 L-250 110 H-300 Q-330 110 -330 80 V-80 Q-330 -110 -300 -110 Z", fill: "#fff", "stroke-width": 7}), s.sms);
  xT(s.sms, 0, -36, "💬 Monsoon rains will", 42, INK, {class: ""}); xT(s.sms, 0, 24, "start in your area", 42, INK, {class: ""}); xT(s.sms, 0, 84, "in about 2 weeks.", 42, "#0077b6", {class: ""});
  s.n38 = chip(s.B, "📱 38 MILLION FARMERS", "#2d6a4f", {fs: 48});
  s.C = el("g", {}, st); g19Map(s.C, M, {main: "india", mainCol: "#ffd166", land: "#d8f3dc"}); s.rain = el("g", {}, s.C); s.cl = []; for (let i = 0; i < 7; i++) { const g = el("g", {}, s.rain); g19Puff(g, 120, 50 + i, "#fff"); g.dr = [0, 1].map(k => { const r = el("path", {d: "M0 0 l-6 28", stroke: "#0077b6", "stroke-width": 5, "stroke-linecap": "round"}, g); return r; }); s.cl.push(g); }
  s.ker = g19Label(s.C, "Kerala", INK, 40); s.ahead = g19Label(s.C, "⏰ up to 4 weeks ahead", "#0077b6", 48); s.monL = chip(s.C, "🌧️ THE MONSOON", "#0077b6", {fs: 48});
  s.pause = el("g", {}, s.C); el("rect", xA({x: -120, y: -120, width: 240, height: 240, rx: 50, fill: "#fff", "stroke-width": 8}), s.pause); el("rect", {x: -60, y: -66, width: 40, height: 132, rx: 10, fill: "#e85d04"}, s.pause); el("rect", {x: 20, y: -66, width: 40, height: 132, rx: 10, fill: "#e85d04"}, s.pause);
  s.pL = g19Label(s.C, "a pause in the rains... ✓ and it came!", "#e85d04", 44);
  s.run = t => { const a = (w, f) => xW("w2", w, f), t0 = SC.worldIN.t0, tB = a("told", .3) - .1, tC = a("monsoon", .5) - .1, tP = a("they", .8) - .1, tE = SC.worldIN.t1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    popAt(s.lbl, 1100, 300, t, a("india", .05) + .1); popAt(s.yr, 1100, 430, t, a("twenty-five", .15));
    tf(s.far, "translate(420 900)"); s.far.walk(0); tf(s.turb, "translate(420 900)"); tf(s.fph, `translate(560 ${640 + 4 * Math.sin(t * 3)}) rotate(-10) scale(.8)`);
    popAt(s.sms, 1080, 400, t, tB + .3); popAt(s.n38, 1080, 760, t, a("million", .2));
    // the rain front moves north from Kerala, then pauses
    const fy = lerp(M.kerala[1] + 40, M.north[1] + 60, ease(ramp(t, tC + .2, tP))), wob = t > tP ? 0 : 6 * Math.sin(t * 3);
    s.cl.forEach((g, i) => { tf(g, `translate(${M.kerala[0] - 160 + i * 60 + 14 * Math.sin(t * .7 + i * 1.3)} ${fy + (i % 2) * 30 + wob + 5 * Math.sin(t * 1.1 + i)}) scale(${1 + .04 * Math.sin(t * 1.4 + i * 2)})`);   /* 12 Dec: the clouds drift and breathe */ g.dr.forEach((r, k) => { const q = (t * 1.5 + k * .5 + i * .2) % 1; tf(r, `translate(${-20 + k * 40} ${20 + q * 60})`); op(r, t > tP + .2 && t < tP + 1.4 ? 0 : Math.sin(q * Math.PI)); }); });
    popAt(s.ker, M.kerala[0] - 150, M.kerala[1] + 30, t, tC + .2); popAt(s.monL, 280, 170, t, tC + .1); popAt(s.ahead, 300, 290, t, a("weeks", .45));
    popAt(s.pause, 1080, 600, t, a("pause", .7)); op(s.pause, t < tE - .2 ? 1 : 0); popAt(s.pL, 1050, 760, t, a("did", .9) - .2); };
  return s; })();

/* ======================================================================================================================
   AROUND THE WORLD: THE USA (w3, w4): the real map of the USA, December 2025 -> on "NOAA" the label "NOAA: the US weather agency" and a
   weather map of the USA drawn by an AI model -> on "mixing" three bars: AI alone, the older way alone, the mix (best) -> w4: the myth card
   "Lightning never strikes the same place twice" -> on "False" the stamp -> on "the US National Weather Service" the map, a pin on New York
   -> on "Empire State" the Empire State Building to scale among its neighbours, a soft bolt at the mast; "about 23 times a year". */
S.worldUS = (() => { const s = scene("worldUS", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO20.US;
  s.A = el("g", {}, st); g19Map(s.A, M, {main: "usa", mainCol: "#ffd166", land: "#d8f3dc", lines: "states"}); s.lbl = g19Label(s.A, "📍 USA", "#3a86ff", 54); s.yr = chip(s.A, "DECEMBER 2025", "#3a86ff", {fs: 48});
  s.B = el("g", {}, st); g19Map(s.B, M, {main: "usa", mainCol: "#e9ecef", land: "#f8f9fa", sea: "#bde0fe", lines: "states"}); s.wx = el("g", {}, s.B); seed = 88;
  for (let i = 0; i < 9; i++) { const e = el("ellipse", {cx: 300 + rnd() * 1100, cy: 260 + rnd() * 420, rx: 90 + rnd() * 110, ry: 50 + rnd() * 60, fill: ["#4cc9f0", "#4361ee", "#90e0ef"][i % 3], opacity: .55}, s.wx); e.p = rnd(); }
  s.noaa = g19Label(s.B, "NOAA: the US weather agency", "#3a0ca3", 50); s.aiL = chip(s.B, "🤖 AI WEATHER MODELS", PUR, {fs: 46});
  s.C = el("g", {}, st); eBg(s.C, "#e0fbfc", "#caf0f8"); s.bars = [["AI alone", .78, "#9d4edd"], ["older way alone", .76, "#457b9d"], ["the two mixed", .88, "#2d6a4f"]].map(([n, v, c], i) => { const g = el("g", {}, s.C); g.bar = el("rect", xA({x: -110, y: 0, width: 220, height: 0, rx: 18, fill: c, "stroke-width": 7}), g); g.v = v; g.n = xT(g, 0, 60, n, 44, INK, {class: ""}); return g; });
  s.cC = chip(s.C, "IN TESTS: HOW GOOD THE FORECASTS WERE", "#3a0ca3", {fs: 42}); s.best = xT(s.C, 0, 0, "🏆", 90, INK);
  // 12 Dec: an axis from zero (the bars stood on nothing and made the gain look huge); no numbers (none published to quote), "better" upwards
  s.axC = el("g", {}, s.C); el("path", {d: "M150 820 V300 M120 336 L150 296 L180 336 M150 820 H1500", fill: "none", stroke: INK, "stroke-width": 8, "stroke-linecap": "round", "stroke-linejoin": "round"}, s.axC);
  xT(s.axC, 110, 834, "0", 40, INK, {class: ""}); xT(s.axC, 150, 270, "better", 38, INK, {class: ""});
  s.D = el("g", {}, st); eBg(s.D, "#1b263b", "#415a77"); s.myth = xCard(s.D, "A FAMOUS MYTH", "#e85d04", 1200, 440); xT(s.myth, 0, 20, "“Lightning never strikes", 64, INK, {class: ""}); xT(s.myth, 0, 100, "the same place twice.”", 64, INK, {class: ""});
  s.bD = g19Bolt(s.D, 30, 300, 5, .7); s.stamp = e20Stamp(s.D, "✗ FALSE", "#d62828");
  s.E = el("g", {}, st); g19Map(s.E, M, {main: "usa", mainCol: "#ffd166", land: "#d8f3dc", lines: "states"}); s.pNY = g19Pin(s.E); s.lNY = g19Label(s.E, "New York", INK, 44); if (!SHORT) tf(s.E, "translate(-190 50)");   /* 12 Dec: the map slides left so New York's pin is clear of the KEY WORDS shelf */ s.nws = g19Label(s.E, "the US National Weather Service", "#3a0ca3", 46);
  s.F = el("g", {}, st); eBg(s.F, "#2b2d42", "#8d99ae"); const K = 1.45; s.sky = e20Skyline(s.F, K, [[-120, 160, 180], [60, 130, 120], [600, 120, 140], [930, 150, 210], [1100, 120, 160], [1260, 170, 260], [1450, 140, 130]], "#4a4e69");
  s.esb = e20Empire(s.F, K); s.boltF = g19Bolt(s.F, -20, 0, 9, .7); el("rect", {x: -700, y: 880, width: 3300, height: SHORT ? 1600 : 400, fill: "#22223b"}, s.F);
  s.n23 = g19Label(s.F, "⚡ about 23 times a year", "#7b2cbf", 50); s.esL = g19Label(s.F, "the Empire State Building", INK, 42); s.hL = [g19Label(s.F, "443 m to the tip", INK, 34)];
  s.run = t => { const a = (w, f) => xW("w3", w, f), b = (w, f) => xW("w4", w, f), t0 = SC.worldUS.t0, tB = a("noaa", .3) - .1, tC = a("mixing", .72) - .1, s4 = xSeg("w4"), tD = s4 ? s4.t0 - .3 : 1e9,
      tE = b("the#2", .45) - .1, tF = b("empire", .62) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, xIn(t, tD, tE)); xVis(s.E, xIn(t, tE, tF)); xVis(s.F, t >= tF);
    popAt(s.lbl, 760, 470, t, a("usa", .05) + .1); popAt(s.yr, 760, 820, t, a("december", .1));
    popAt(s.noaa, 760, 120, t, a("noaa", .3)); s.wx.childNodes.forEach((e, i) => { tf(e, `translate(${60 * Math.sin(t * .6 + e.p * 6)} ${20 * Math.cos(t * .5 + i)})`); op(e, .55 * ramp(t, a("models", .55) - .6, a("models", .55))); }); popAt(s.aiL, 760, 860, t, a("models", .55));
    s.bars.forEach((g, i) => { const x = 380 + i * 430, h = 470 * g.v * ease(ramp(t, tC + .2 + i * .25, a("better", .85) + (i === 2 ? .2 : 0))); tf(g, `translate(${x} 820)`); set(g.bar, "y", -h); set(g.bar, "height", Math.max(.1, h)); op(g.n, ramp(t, tC + .1 + i * .25, tC + .3 + i * .25)); });
    popAt(s.cC, 810, 110, t, tC + .1); popAt(s.best, 1240, 330, t, a("better", .85) + .4); op(s.axC, ramp(t, tC + .05, tC + .3));
    popAt(s.myth, 810, 420, t, tD + .2, .95); s.bD.show(t > b("lightning", .2) ? .5 + .3 * Math.max(0, Math.sin((t - tD) * 2)) : 0); tf(s.bD, "translate(1420 -60) scale(.6)"); xStampRun(s.stamp, 1080, 560, t, b("false", .4), -10);
    g19PinRun(s.pNY, M.ny[0], M.ny[1], t, tE + .2, 1.2); popAt(s.lNY, M.ny[0] - 230, M.ny[1] - 40, t, tE + .4);   /* 12 Dec: left of the pin, clear of the KEY WORDS shelf */ popAt(s.nws, SHORT ? 760 : 950, SHORT ? 860 : 790, t, b("national", .5));
    tf(s.sky, "translate(0 880)"); tf(s.esb, "translate(810 880)"); const tip = 880 - 443 * K, th = b("hit", .9);
    tf(s.boltF, `translate(${810 + 20} ${-60}) scale(1 ${(tip + 60) / 1})`); s.boltF.show(0);
    if (!s.boltF2) { s.boltF2 = g19Bolt(s.F, -20, tip + 60, 9, .7); s.F.insertBefore(s.boltF2, s.n23); } tf(s.boltF2, "translate(830 -60)");
    const t23 = b("twenty-three", .9), fl = Math.max(0, 1 - Math.abs(t - th - .1) / .45, 1 - Math.abs(t - t23 - .1) / .45); const rp = ((t - th) % 2.6 + 2.6) % 2.6, fr = Math.max(0, 1 - Math.abs(rp - .15) / .3) * .6; s.boltF2.show(t > th - .3 ? .25 + .75 * Math.max(fl, fr) : 0);   // 12 Dec: a soft flash again every 2.6 s
    popAt(s.esL, 470, 560, t, tF + .2); popAt(s.hL[0], 1110, tip + 20, t, tF + .5); popAt(s.n23, 1180, 560, t, b("twenty-three", .9)); };
  return s; })();

/* ======================================================================================================================
   TEXTBOOK LINKS (tb): the title and the book chips P3 and P4 -> on "In Primary Three" two rows on one card: the fair test (change one
   thing, keep the rest the same) and the magnets row: things (sardine can, paper clip) over their material (steel) -> on "In Primary Four"
   the cloth's trapped air: air, a poor conductor of heat; the wrapped ice. */
S.recap = (() => { const s = scene("recap", "#caffbf", "#9bf6ff"), st = xWhole(s);
  const bk = (p, txt, col) => { const g = el("g", {}, p); el("rect", xA({x: -150, y: -110, width: 300, height: 220, rx: 18, fill: col, "stroke-width": 7}), g); el("rect", {x: -150, y: -110, width: 34, height: 220, fill: "#000", opacity: .2}, g); xT(g, 16, 22, txt, 64, "#fff"); return g; };
  s.A = el("g", {}, st); eBg(s.A, "#caffbf", "#9bf6ff"); s.tA = xT(s.A, 0, 0, "📚 Textbook links!", 96, "#3a0ca3", {class: ""}); s.bks = [["P3", "#e76f51"], ["P4", "#f4a261"]].map(([x, c]) => bk(s.A, x, c));
  s.B = el("g", {}, st); eBg(s.B, "#a2d2ff", "#6fa8dc"); s.cB = chip(s.B, "PRIMARY 3", "#e76f51", {fs: 48});
  s.ft = el("g", {}, s.B); el("rect", xA({x: -640, y: -90, width: 1280, height: 180, rx: 28, fill: "#fff", "stroke-width": 7}), s.ft); xT(s.ft, 0, -14, "🔬 A fair test: change ONE thing,", 52, INK, {class: ""}); xT(s.ft, 0, 52, "keep everything else the same", 46, "#2d6a4f", {class: ""});
  s.mg = el("g", {}, s.B); el("rect", xA({x: -640, y: -170, width: 1280, height: 340, rx: 28, fill: "#fff", "stroke-width": 7}), s.mg); const m = e20Magnet(s.mg, .8); tf(m, "translate(-520 0)");
  [["sardine can", e20Sardine], ["paper clip", e20Clip]].forEach(([n, f], i) => { const g = f(s.mg); tf(g, `translate(${-190 + i * 330} ${-20}) scale(.8)`); xT(s.mg, -190 + i * 330, 60, n, 40, INK, {class: ""}); xT(s.mg, -190 + i * 330, 130, "steel", 50, "#457b9d", {class: ""}); });
  xT(s.mg, 430, -10, "🧲 attract", 46, "#2d6a4f", {class: ""}); xT(s.mg, 430, 60, "iron and steel", 46, "#2d6a4f", {class: ""});
  s.C = el("g", {}, st); eBg(s.C, "#ffd6a5", "#fdffb6"); s.cC = chip(s.C, "PRIMARY 4", "#f4a261", {fs: 48}); s.clC = e20Cloth(s.C, 150); s.icC = e20Ice(s.C, 110);
  s.airC = []; for (let i = 0; i < 8; i++) s.airC.push(el("circle", {r: 18, fill: "#fff", stroke: "#4cc9f0", "stroke-width": 5}, s.C)); s.rC = xRows(s.C, "air", "a poor conductor of heat", "#0077b6", "#e85d04", 60, 50);
  s.run = t => { const a = (w, f) => xW("tb", w, f), t0 = SC.recap.t0, T1 = a("in", .25) - .1, T2 = a("in#2", .7) - .1;
    xVis(s.A, t < T1); xVis(s.B, xIn(t, T1, T2)); xVis(s.C, t >= T2);
    popAt(s.tA, 810, 260, t, t0 - .1); s.bks.forEach((b, i) => popAt(b, 600 + i * 420, 620, t, t0 + .3 + i * .25));
    popAt(s.cB, 810, 90, t, T1 + .1); popAt(s.ft, 810, 280, t, a("fair", .4), .95); popAt(s.mg, 810, 640, t, a("magnets", .45), .95);
    popAt(s.cC, 810, 90, t, T2 + .1); tf(s.clC, "translate(500 680) scale(1.1)"); tf(s.icC, `translate(500 ${560}) scale(.9)`); op(s.icC, 0); popAt(s.rC, 1120, 480, t, a("poor", .85));
    s.airC.forEach((e, i) => { const an = i / 8 * Math.PI * 2; set(e, "cx", 500 + 200 * Math.cos(an + t * .3)); set(e, "cy", 520 + 150 * Math.sin(an + t * .3)); op(e, ramp(t, a("air", .8) + i * .05, a("air", .8) + .2 + i * .05)); }); };
  return s; })();

/* ======================================================================================================================
   TRY THIS (try): the series pupil at the kitchen table with a grown-up's help: "TRY THIS WITH A GROWN-UP" -> the four things pop on
   Heart's words: a fridge magnet, a paper clip, some foil, a pencil -> on "Guess" each gets a "?" card, the pupil thinks: guess, then test. */
S.try = (() => { const s = scene("try", "#fdf0d5", "#f6d7a7"), st = xWhole(s);
  s.A = el("g", {}, st); e20Kitchen(s.A); s.kA = xKidN(s.A); s.cA = chip(s.A, "🔍 TRY THIS WITH A GROWN-UP", "#e63946", {fs: 48});
  s.B = el("g", {}, st); eBg(s.B, "#e9f5db", "#cfe1b9"); el("rect", xA({x: -700, y: 660, width: 3300, height: SHORT ? 1600 : 600, fill: "#dda15e", "stroke-width": 7}), s.B);
  s.it = [["fridge magnet", e20FridgeMag, "magnet"], ["paper clip", e20Clip, "clip"], ["foil", e20Foil, "foil"], ["pencil", e20Pencil, "pencil"]].map(([n, f, w], i) => { const g = el("g", {}, s.B); const d = f(g); tf(d, i === 0 ? "translate(0 -60)" : "scale(1.15)"); xT(g, 0, 110, n, 42, INK, {class: ""}); g.w = w; g.q = el("g", {}, g); el("rect", xA({x: -60, y: -60, width: 120, height: 120, rx: 22, fill: "#ffd60a", "stroke-width": 6}), g.q); xT(g.q, 0, 30, "?", 90, INK, {class: ""}); return g; });
  s.kB = xKidN(s.B); s.gB = chip(s.B, "1. GUESS   2. TEST!", "#3a0ca3", {fs: 50});
  s.run = t => { const a = (w, f) => xW("try", w, f), t0 = SC.try.t0, tB = a("fridge", .25) - .1;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    tf(s.kA, "translate(760 1000) scale(.95)"); xBodyLife(s.kA, t); popAt(s.cA, 810, 120, t, t0 + .1);
    s.it.forEach((g, i) => { const x = 230 + i * 330; popAt(g, x, 560, t, a(g.w, .4 + i * .1) - .15); tf(g.q, `translate(0 -190) scale(${Math.max(0, pop(t, a("guess", .82) + i * .12))})`); });
    tf(s.kB, "translate(1470 1020) scale(.8)"); xBodyLife(s.kB, t); popAt(s.gB, 810, 120, t, a("guess", .82) + .1); };
  return s; })();

/* ======================================================================================================================
   THINK ABOUT IT: the title over the made-up app -> on "Basil" the three buddies, each card popping on their name: UNFOLLOW / KEEP WATCHING
   / KEEP WATCHING + CHECK EVERY TIP -> on "What" "What would YOU do?" and "Talk about it at home or in class!". */
S.think = (() => { const s = scene("think", "#3a0ca3", "#7209b7"), st = xWhole(s);
  s.A = el("g", {}, st); eBg(s.A, "#3a0ca3", "#7209b7"); s.title = xT(s.A, 0, 0, "🤔 Think about it!", 96, "#ffe14d"); s.phA = e20App(s.A, {tip: ["Another new", "video!"], badge: "NEW VIDEO · just now"});
  s.B = el("g", {}, st); eBg(s.B, "#f72585", "#7209b7"); s.bud = ["basil", "pip", "momo"].map(w => xBud(s.B, w));
  s.cards = [["❌ UNFOLLOW", "#6c757d"], ["▶ KEEP WATCHING", PUR], ["▶ KEEP WATCHING", "#2d6a4f"]].map(([x, c]) => chip(s.B, x, c, {fs: 42})); s.chk = chip(s.B, "🔎 + CHECK EVERY TIP", "#2d6a4f", {fs: 40});
  s.C = el("g", {}, st); eBg(s.C, "#ffbe0b", "#fb5607"); s.you = xT(s.C, 0, 0, "What would YOU do?", 104, "#fff"); s.talk = chip(s.C, "💬 Talk about it at home or in class!", "#3a0ca3", {fs: 48}); s.qC = eQ(s.C, 200, "#fff");
  s.run = t => { const a = (w, f) => xW("think", w, f), t0 = SC.think.t0, tB = a("basil", .2) - .1, tC = a("what", .9) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    popAt(s.title, 810, 160, t, t0 - .2); tf(s.phA, `translate(810 560) scale(${.75 * Math.max(0, pop(t, t0 + .3))})`); s.phA.glowOn(1); s.phA.big.run(t); s.phA.mini.run(t);
    const W = ["basil", "pip", "momo"], P = ["arms_crossed", "cheer", "thinking"]; s.bud.forEach((b, i) => { const x = 300 + i * 420; xShow(b, x, 900, 400, t > a(W[i], .3 + i * .2) ? P[i] : "sit", t, {flip: i === 0}); popAt(s.cards[i], x, 330, t, a(W[i], .3 + i * .2) + .1); });
    popAt(s.chk, 1140, 410, t, a("check", .85));
    popAt(s.you, 810, 380, t, tC + .1); popAt(s.talk, 810, 620, t, tC + .4); eQRun(s.qC, 250, 220, t, tC + .2); };
  return s; })();

/* ======================================================================================================================
   CLOSE: "So remember." The flat at night: DING, a new video; the three buddies lean in, Momo with a magnifying glass -> on "who" one card,
   three questions popping on Heart's words: Who made it? Where's the evidence? Does a fair test agree? */
S.close = (() => { const s = scene("close", "#2b3a67", "#1c2541"), st = xWhole(s), CL = CFG.close || {rows: []};
  s.A = el("g", {}, st); e20Living(s.A, {sofaX: 810}); s.bA = ["pip", "momo", "basil"].map(w => xBud(s.A, w)); s.glA = e20Glow(s.A, 620, 420); s.phA = e20App(s.A, {tip: ["Lightning never", "strikes the same", "place twice!"], badge: "NEW VIDEO · just now"});   // 12 Dec: a myth the episode checks (the fan tip was false and never checked)
  s.magA = eMag(s.A, .7); s.ding = e20Notif(s.A, "NEW VIDEO · just now", 600); s.rem = chip(s.A, "🧠 So remember!", "#3a0ca3", {fs: 64});
  s.C = el("g", {}, st); eBg(s.C, "#3a0ca3", "#7209b7"); el("rect", xA({x: -60, y: 160, width: 1500, height: 680, rx: 50, fill: "#fffaf0", "stroke-width": 9}), s.C);
  s.rows = (CL.rows.length ? CL.rows : [["🤖", "Who made it?", "who", 0, "#7b2cbf"], ["🔎", "Where's the evidence?", "where's", 0, "#3a86ff"], ["🧪", "Does a fair test agree?", "fair", 0, "#2d6a4f"]]).map(r => { const g = el("g", {}, s.C);
    el("circle", xA({r: 70, fill: r[4]}), g); emo(g, 0, 0, 80, r[0]); xT(g, 110, 22, r[1], 72, r[4], {class: "", "text-anchor": "start"}); g.w = r[2]; return g; });
  s.run = t => { const a = (w, f) => xW("close", w, f), t0 = SC.close.t0, tC = a("who", .6) - .1;
    xVis(s.A, t < tC); xVis(s.C, t >= tC);
    const lean = ease(ramp(t, a("video", .2), a("video", .2) + .6)); xShow(s.bA[0], lerp(360, 520, lean), 880, 400, "thinking", t); xShow(s.bA[1], 810, 880, 400, "sit", t); xShow(s.bA[2], lerp(1260, 1110, lean), 880, 400, "thinking", t, {flip: true});
    tf(s.glA, "translate(810 640)"); op(s.glA, .9); tf(s.phA, "translate(810 760) rotate(-6) scale(.55)"); s.phA.glowOn(1); s.phA.big.run(t); s.phA.mini.run(t);
    tf(s.magA, `translate(${1000 + 10 * Math.sin(t * 2)} ${640}) rotate(-20) scale(${.7 * Math.max(0, pop(t, a("ask", .5)))})`);
    tf(s.ding, `translate(1060 ${lerp(-100, 150, ease(ramp(t, t0 + .2, t0 + .5)))}) scale(.9)`); popAt(s.rem, 470, 160, t, t0 + .1);
    s.rows.forEach((g, i) => popAt(g, 280, 300 + i * 220, t, a(g.w, .6 + i * .12) - .1)); };
  return s; })();

/* Shorts: "Watch the full episode": the made-up channel's logo, the buddies lit purple, the episode card */
S.watchS = (() => { const s = scene("watchS", "#240046", "#7b2cbf"), st = xWhole(s);
  eBg(st, "#240046", "#7b2cbf"); s.rays = el("g", {opacity: .14}, st); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; el("path", {d: `M0 0 L${1900 * Math.cos(a)} ${1900 * Math.sin(a)} L${1900 * Math.cos(a + .14)} ${1900 * Math.sin(a + .14)} Z`, fill: "#fff"}, s.rays); }
  s.logo = e20Logo(st); s.bd = ["pip", "momo", "basil"].map(w => xBud(st, w)); s.mag = eMag(st, 1); s.c = chip(st, "▶ TheOneApp, Explored · EP 20", "#f72585", {fs: 52});
  s.run = t => { const t0 = SC.watchS.t0; tf(s.rays, `translate(810 330) rotate(${t * 8})`); tf(s.logo, `translate(810 300) scale(${.62 * Math.max(0, pop(t, t0 - .1))})`); s.logo.r.run(t);
    s.bd.forEach((b, i) => xShow(b, 470 + i * 340, 900, 330, ["thinking", "pointing", "arms_crossed"][i], t, {flip: i === 2}));
    tf(s.mag, `translate(1200 ${330 + 10 * Math.sin(t * 2)}) rotate(-15) scale(.8)`); popAt(s.c, 810, 990, t, t0 + .2); };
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
