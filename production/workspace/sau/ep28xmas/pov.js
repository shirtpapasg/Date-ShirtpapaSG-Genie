/* ep28xmas/pov.js: TheOneApp, Explored EP28, the BE THE THING journey: you are a BEAM OF SUNLIGHT on Christmas Day. You leave the Sun, cross
   space in just over 8 minutes, come down high over Singapore (all your light on one small spot: warm), hop east to New York (a low slant:
   the same light spread over about twice the ground: weaker, colder), then Sydney (high again: summer); then you pull back and see the
   Earth is tilted. Natural sound only, no music. Load after ep28xmas/draw28.js and ep28xmas/scenes.js.
   Rule 9: the beam keeps the same width everywhere; its footprint is W / sin(noon elevation): Singapore about 65 degrees (1.10 W), New York
   about 26 degrees (2.28 W, "about twice"), Sydney about 80 degrees. Sunlight takes about 8 min 20 s to reach the Earth (NASA). Places on
   the globe and the map are at their real longitude and latitude. Every frame depends only on t. House rules: cut on Heart's words, no
   picture held over 10 s. */

const PV = [810, 480];                                        // the middle of the screen in scene units (inside xWhole, Short or not)
const bFly = (a, off, spread = 900) => flyField(a, off, spread, (o, x, y) => [x + PV[0] - VP[0], y + PV[1] - VP[1]]);
const bTag = p => xYouTag(p, "You: a beam of sunlight ☀️");
const bTagRun = (g, t, a, b) => { popAt(g, 810, 70, t, a); op(g, on(t, a, b, .3)); };
// a ground-level view: sky, ground line at y = 880, and a beam; o.sky colours, o.ground colour; g.beam
function bGround(p, o = {}) { const g = el("g", {}, p); dB(g, ...(o.sky || ["#4cc9f0", "#caf0f8"])); g.back = el("g", {}, g);
  el("rect", {x: -700, y: 880, width: 3300, height: 400, fill: o.ground || "#95d5b2", stroke: INK, "stroke-width": 6}, g);
  g.beam = dBeam(el("g", {transform: `translate(${o.bx || 980} 880)`}, g), o.W || 240); g.top = el("g", {}, g); return g; }
// New York in December from an open park: a pale sky, the skyline far off (the Empire State Building), bare trees, frosty grass; ground y = 880
function oNYPark(p) { const g = el("g", {}, p); dB(g, "#8ea8c3", "#e9eef3");
  const sk = e28Skyline(g, .7, [[-150, 160, 360], [40, 130, 480], [230, 150, 420], [420, 120, 560], [560, 170, 380], [1180, 150, 470], [1360, 160, 520], [1540, 150, 400], [1700, 140, 460]], "#a3b1c2"); tf(sk, "translate(0 700)");
  const emp = e28Empire(g, .9); tf(emp, "translate(880 700)"); el("rect", {x: -700, y: 690, width: 3300, height: 200, fill: "#7d8f69"}, g);
  [[120, 1], [620, .8], [1500, 1.1]].forEach(([x, k]) => { const tr = el("g", {transform: `translate(${x} 880) scale(${k})`}, g); el("path", xA({d: "M-12 0 L-7 -300 H7 L12 0 Z", fill: "#6f4e37", "stroke-width": 4}), tr);
    [[-90, -380], [80, -360], [-30, -420], [50, -270], [-80, -280]].forEach(([dx, dy]) => el("path", {d: `M0 -220 Q${dx * .4} ${dy * .7} ${dx} ${dy}`, stroke: "#6f4e37", "stroke-width": 9, fill: "none", "stroke-linecap": "round"}, tr)); });
  el("rect", {x: -700, y: 880, width: 3300, height: 400, fill: "#dfe7ec", stroke: INK, "stroke-width": 6}, g); return g; }
// the footprint bar under a beam: a double arrow of length F (scene units) with a label
function bSpan(p, col = "#e63946") { const g = el("g", {}, p); g.l = el("path", {stroke: col, "stroke-width": 8, fill: "none", "stroke-linecap": "round"}, g);
  const FS = SHORT ? 50 : 36; g.lab = g19Label(g, "", INK, FS);   /* FIX: Short labels at least 36 px on screen */ g.set = (F, text) => { set(g.l, "d", `M${-F / 2} 0 H${F / 2} M${-F / 2} -18 V18 M${F / 2} -18 V18`); g.lab.querySelector("text").textContent = text;
    const r = g.lab.querySelector("rect"), w = text.length * FS * .56 + 40; set(r, "x", -w / 2); set(r, "width", w); tf(g.lab, `translate(0 ${SHORT ? -56 : -46})`); }; return g; }

/* ======================================================================================================================
   1. povDive (j0, silent): the Sun, close and huge, glowing; the camera dives into its light -> a white flash -> a tunnel of golden light
   rings. The tag "You: a beam of sunlight". */
S.povDive = (() => { const s = scene("povDive", "#fb8500", "#ffb703"), st = xWhole(s);
  s.A = el("g", {}, st); bSpace(s.A, 3); s.sun = dSun(s.A, 200);
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#fff3b0"], [.6, "#ffb703"], [1, "#e85d04"]], "radialGradient", {cx: .5, cy: .5, r: .75}));
  s.tun = tunnelG(s.B, 12, (e, i) => { el("circle", {r: 300, fill: "none", stroke: i % 2 ? "#fff3b0" : "#fb8500", "stroke-width": 18, opacity: .85}, e);
    for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + i; tf(pStar(el("g", {}, e), 18, "#fff"), `translate(${300 * Math.cos(a)} ${300 * Math.sin(a)})`); } });
  s.fl = el("rect", {x: -700, y: -900, width: 3300, height: 3000, fill: "#fff", opacity: 0}, st); s.tag = bTag(st);
  s.run = t => { const t0 = SC.povDive.t0, D = SC.povDive.t1 - t0, u = (t - t0) / D; xVis(s.A, u < .5); xVis(s.B, u >= .5);
    const z = Math.exp(2.6 * ease(clamp(u / .5))); tf(s.sun, `translate(810 480) scale(${z})`); s.sun.run(t * 4);
    tf(s.tun.G, `translate(${PV[0] - VP[0]} ${PV[1] - VP[1]})`); runTunnel(s.tun, (t - t0) * 1.1, 420); op(s.fl, .9 * on(t, t0 + D * .42, t0 + D * .62, .12)); bTagRun(s.tag, t, t0 + D * .55, SC.povDive.t1 + 4); };
  return s; })();

/* ======================================================================================================================
   2. povSpace (j1): FIRST PERSON across space: stars rush past, the Sun shrinks behind us (its glow at the left edge), a timer counts
   up to 8 min 20 s on "eight minutes", a small blue dot grows ahead -> on "the Earth" a CUT to the big real globe (Singapore facing us),
   "EARTH!" -> on "Christmas Day" a red chip "CHRISTMAS DAY · 25 DECEMBER". */
S.povSpace = (() => { const s = scene("povSpace", "#03045e", "#000814"), st = xWhole(s);
  s.A = el("g", {}, st); bSpace(s.A, 8); s.glow = el("g", {}, s.A); el("circle", {r: 560, fill: "#fff3b0", opacity: .9, filter: "url(#blur)"}, s.glow); el("circle", {r: 380, fill: "#ffd166", opacity: .9}, s.glow);
  s.st = field(s.A, 70, 11, e => el("circle", {r: 6, fill: "#fff"}, e), .1); s.dot = el("g", {}, s.A); el("circle", {r: 100, fill: "#4cc9f0", opacity: .4, filter: "url(#blur)"}, s.dot);
  s.dg = g19Globe(s.dot, 60, {sunAng: 180, sunZ: .75}); s.dg.view(60, 8);   /* FIX (teacher): the Earth ahead is the real globe (continents, clouds, ice, lit from the Sun behind us), not a plain blue disc */
  s.tm = el("g", {}, s.A); el("rect", xA({x: -200, y: -62, width: 400, height: 124, rx: 30, fill: "#1b1b3a", stroke: "#ffd60a", "stroke-width": 6}), s.tm);
  s.tmT = xT(s.tm, 0, 30, "0:00", 84, "#ffd60a", {class: ""}); s.tmL = xT(s.tm, 0, -82, "TIME FROM THE SUN", 30, "#fff");
  s.B = el("g", {}, st); bSpace(s.B, 9, "#023e8a", "#03045e"); s.gl = g19Globe(s.B, 360, {sunAng: 180, sunZ: .75}); s.gl.view(103.8, 8); s.earth = xWord(s.B, "EARTH!", "#06d6a0", 110);
  s.xm = chip(s.B, "🎄 CHRISTMAS DAY · 25 DECEMBER", "#e63946", {fs: 54}); s.tag = bTag(st);
  s.run = t => { const t0 = SC.povSpace.t0, a = (w, f) => xW("j1", w, f), tB = a("earth", .7) - .25; xVis(s.A, t < tB); xVis(s.B, t >= tB);
    bFly(s.st, (t - t0) * .5, 900); tf(s.glow, `translate(${-260 - 30 * (t - t0)} 480) scale(${1 - .06 * (t - t0)})`);
    const kd = ramp(t, t0, tB); tf(s.dot, `translate(${lerp(1050, 810, kd)} ${lerp(420, 480, kd)}) scale(${lerp(.12, 3.4, kd * kd * kd)})`); s.dg.view(60 - 6 * (tB - t), 8);   /* slow spin, ending where the big globe starts */
    const secs = 500 * ramp(t, t0 + .5, a("minutes", .5) + .3), mm = Math.floor(secs / 60), ss = Math.floor(secs % 60); s.tmT.textContent = `${mm}:${String(ss).padStart(2, "0")}`;
    popAt(s.tm, 810, 860, t, a("eight", .4) - .8); set(s.tmT, "fill", secs >= 499 ? "#06d6a0" : "#ffd60a");
    tf(s.gl, `translate(810 520) scale(${lerp(.9, 1, ease(ramp(t, tB, tB + 1.5)))})`); s.gl.view(lerp(60, 103.8, ease(ramp(t, tB, tB + 2.5))), 8);
    xWordRun(s.earth, 810, 150, t, tB + .1, 1.4); popAt(s.xm, 810, 120, t, a("christmas", .85) - .15); bTagRun(s.tag, t, t0, t0 + 3); };
  return s; })();

/* ======================================================================================================================
   3. povSG (j2): A the globe turns to Singapore, the equator glows (a dashed line), the pin -> B on "You come down" FIRST PERSON down
   through clouds onto the real map of Singapore (Natural Earth coastline) -> C on "All your light" at ground level in an HDB estate:
   the beam comes down steeply (65 degrees, the noon Sun on 25 Dec), one small bright spot, "SMALL SPOT" and on "Warm!" a thermometer
   rises, "WARM!". */
S.povSG = (() => { const s = scene("povSG", "#023e8a", "#03045e"), st = xWhole(s);
  s.A = el("g", {}, st); bSpace(s.A, 12); s.gl = g19Globe(s.A, 380); s.eq = el("path", {fill: "none", stroke: "#ffd60a", "stroke-width": 7, "stroke-dasharray": "16 10"}, s.gl.top);
  s.pin = s.gl.pin(103.82, 1.35, "#e63946", "Singapore", {dx: 120, dy: -100}); s.eqL = g19Label(s.A, "EQUATOR", INK, 40, "#ffd60a");
  s.B = el("g", {}, st); s.cam = el("g", {}, s.B); s.map = g19Map(s.cam, GEO28.SG, {main: "land"}); s.cl = field(s.B, 14, 31, e => { const q = g19Puff(e, 150, 5); tf(q, "scale(1.4)"); }, .25);
  s.B2 = el("g", {}, s.B); s.bl = g19Label(s.B2, "SINGAPORE", INK, 46);
  s.C = el("g", {}, st); s.gC = bGround(s.C, {bx: 980}); eBlocks(s.gC.back, 880); s.sun = dSun(s.gC.back, 70); s.span = bSpan(s.gC.top); s.th = g19Thermo(s.gC.top, 300, {min: -10, max: 40, zero: false, marks: [[30, "30 °C"]], fs: SHORT ? 62 : 38});   /* FIX: no "0 °C" mark beside Singapore */
  s.small = chip(s.C, "☀️ ONE SMALL SPOT", "#f77f00", {fs: 50}); s.warm = xWord(s.C, "WARM!", "#ffd60a", 140); s.tag = bTag(st);
  s.run = t => { const t0 = SC.povSG.t0, a = (w, f) => xW("j2", w, f), tB = a("you", .35) - .15, tC = a("all", .63) - .15;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    // A
    const kA = ease(ramp(t, t0 - .3, t0 + 1.6)); s.gl.view(lerp(40, 103.8, kA), lerp(20, 1.35, kA)); tf(s.gl, `translate(810 500) scale(${lerp(.85, 1.15, ease(ramp(t, t0, tB)))})`);
    let d = "", pen = 0; for (let lo = -180; lo <= 180; lo += 3) { const q = s.gl.P(lo, 0); if (q[2]) { d += (pen ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); pen = 1; } else pen = 0; }
    set(s.eq, "d", d); op(s.eq, ramp(t, a("equator", .3) - .1, a("equator", .3) + .3)); s.gl.pinRun(s.pin, t, a("singapore", .15));
    popAt(s.eqL, 1300, 840, t, a("equator", .3));
    // B: down through the clouds onto the map
    const kB = ease(ramp(t, tB, tC)), z = lerp(.7, 2.6, kB), o = GEO28.SG.orchard; tf(s.cam, `translate(810 480) scale(${z}) translate(${-lerp(810, o[0], kB)} ${-lerp(480, o[1], kB)})`);
    bFly(s.cl, (t - tB) * .35, 1100); popAt(s.bl, 810, 140, t, tB + .3);
    // C: the beam at 65 degrees, one small spot
    tf(s.sun, `translate(${980 - 880 * Math.cos(65 * Math.PI / 180)} ${880 - 880 * Math.sin(65 * Math.PI / 180)})`); s.sun.run(t);
    s.gC.beam.set(65, ease(ramp(t, tC, tC + .9)), on(t, tC + .9, 1e9) * (1 + .15 * Math.sin(t * 5)));
    tf(s.span, "translate(980 905)"); s.span.set(s.gC.beam.F, "SMALL SPOT"); op(s.span, ramp(t, a("small", .55) - .1, a("small", .55) + .2));
    popAt(s.small, SHORT ? 1060 : 1250, 170, t, a("spot", .7) - .5);   /* FIX: inside the Short frame */ tf(s.th, `translate(${SHORT ? 1300 : 1500} 800) scale(.8)`); s.th.at(lerp(20, 32, ease(ramp(t, a("warm", .9) - .3, a("warm", .9) + .6)))); op(s.th, ramp(t, tC + .5, tC + .8));
    xWordRun(s.warm, 560, 300, t, a("warm", .9), 2); bTagRun(s.tag, t, t0, t0 + 1.5); };
  return s; })();

/* ======================================================================================================================
   4. povHop (j3, silent): the real globe turns east from Singapore across the Pacific to New York (night half shaded), a gold trail; card
   "SINGAPORE ➜ NEW YORK". */
S.povHop = (() => { const s = scene("povHop", "#03045e", "#240046"), st = xWhole(s);
  s.A = el("g", {}, st); bSpace(s.A, 15); s.gl = g19Globe(s.A, 400); s.p1 = s.gl.pin(103.82, 1.35, "#06d6a0", "Singapore"); s.p2 = s.gl.pin(-74.0, 40.7, "#e63946", "New York");
  s.card = povCard(st, "SINGAPORE ➜ NEW YORK", "#3a86ff");
  s.run = t => { const t0 = SC.povHop.t0, t1 = SC.povHop.t1, k = ease(ramp(t, t0 - .2, t1 - .2)); s.gl.view(g19Lon(103.8, -74, k, true), lerp(5, 35, k)); tf(s.gl, "translate(810 500)");
    s.gl.pinRun(s.p1, t, t0 - .5); s.gl.pinRun(s.p2, t, t0 + 1.0); showCard(s.card, t, t0 - .1, t1 + .5, 900); };
  return s; })();

/* ======================================================================================================================
   5. povNY (j4): A the globe at New York (40.7 N), pin -> B on "Here you come in" at street level in New York in December (brownstones,
   a bare tree, people in coats): the beam comes in at a low slant (26 degrees), its spot long and pale -> C on "The same light" the two
   side by side with the SAME beam: Singapore (65 degrees, a small spot) and New York (26 degrees, a spot about twice as long), "×2" on
   "twice" -> on "Weaker" both thermometers: warm in Singapore, cold in New York, "COLDER!". */
S.povNY = (() => { const s = scene("povNY", "#03045e", "#240046"), st = xWhole(s);
  s.A = el("g", {}, st); bSpace(s.A, 19); s.gl = g19Globe(s.A, 380); s.pin = s.gl.pin(-74.0, 40.7, "#e63946", "New York", {dx: 0, dy: -110});
  s.B = el("g", {}, st); oNYPark(s.B); s.ppl = [[280, "#264653", "#e63946"], [820, "#6d597a", "#ffd166"], [1130, "#3a5a40", "#4cc9f0"]].map(([x, c, sc], i) => { const q = dCoat(s.B, {col: c, scarf: sc, h: 260 + 30 * (i % 2)}); q.x = x; return q; }); g19Lanes(s.ppl, {y0: 856, gap: 14});   /* FIX: own lanes */
  s.bmB = dBeam(el("g", {transform: "translate(900 880)"}, s.B), 240); s.sunB = dSun(s.B, 60); s.slant = chip(s.B, "↘ A LOW SLANT", "#4361ee", {fs: 50});
  s.C = el("g", {}, st); dB(s.C, "#e9f5ff", "#fdf0d5");
  const panel = (x, title, col, elev, gcol) => { const g = el("g", {transform: SHORT ? `translate(810 ${x < 800 ? 110 : 730}) scale(.75) translate(0 -530)` : `translate(${x} 0)`}, s.C), c = xClip(g, ["rect", {x: -470, y: 150, width: 940, height: 760, rx: 34}]);
    dB(c, ...(elev > 45 ? ["#4cc9f0", "#caf0f8"] : ["#8ea8c3", "#dce3ea"])); el("rect", {x: -700, y: 760, width: 1400, height: 300, fill: gcol, stroke: INK, "stroke-width": 6}, c);
    g.beam = dBeam(el("g", {transform: "translate(120 760)"}, c), 200); g.elev = elev; g.span = bSpan(el("g", {transform: "translate(120 800)"}, c));
    el("rect", {x: -470, y: 150, width: 940, height: 760, rx: 34, fill: "none", stroke: INK, "stroke-width": 8}, g);
    g.t = chip(g, title, col, {fs: 46}); tf(g.t, "translate(0 150)"); op(g.t, 1); g.th = g19Thermo(c, 260, {min: -10, max: 40, zero: false, marks: [elev > 45 ? [30, "30 °C"] : [0, "0 °C"]], fs: SHORT ? 72 : 46}); return g; };
  s.pS = panel(330, "☀️ SINGAPORE", "#f77f00", 65, "#95d5b2"); s.pN = panel(1290, "❄️ NEW YORK", "#4361ee", 26, "#ced4da");
  s.x2 = xWord(s.C, "×2", "#e63946", 150); s.cold = xWord(s.C, "WEAKER, SO COLDER!", "#4cc9f0", 84); s.same = chip(s.C, "THE SAME BEAM", "#1b1b3a", {fs: 48}); s.tag = bTag(st);
  s.run = t => { const t0 = SC.povNY.t0, a = (w, f) => xW("j4", w, f), tB = a("here", .2) - .15, tC = a("the", .45) - .15;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    const kA = ease(ramp(t, t0 - .4, t0 + 1.2)); s.gl.view(lerp(-60, -74, kA), lerp(30, 40.7, kA)); tf(s.gl, `translate(810 500) scale(${lerp(1, 1.3, ease(ramp(t, t0, tB)))})`); s.gl.pinRun(s.pin, t, a("new", .1));
    s.ppl.forEach((q, i) => { const x = q.x + 30 * (t - tB) * (i % 2 ? -1 : 1); q.go(x, q.laneY, {dir: i % 2 ? -1 : 1}); });   /* FIX: each walker faces its way (the middle one walked backwards); steps follow the distance */
    const kb = ease(ramp(t, tB + .1, tB + 1.1)); s.bmB.set(26, kb, on(t, tB + 1.1, 1e9) * .55); tf(s.sunB, `translate(${900 - 1000 * Math.cos(26 * Math.PI / 180)} ${880 - 1000 * Math.sin(26 * Math.PI / 180)})`); s.sunB.run(t);
    popAt(s.slant, 810, 70, t, a("slant", .4) - .1);
    [s.pS, s.pN].forEach((g, i) => { const k = ease(ramp(t, tC + .1 + i * .35, tC + 1 + i * .35)); g.beam.set(g.elev, k, on(t, tC + 1 + i * .35, 1e9) * (i ? .55 : 1));
      g.span.set(g.beam.F, i ? "about twice as long" : "small"); op(g.span, ramp(t, a("spreads", .55) + i * .3, a("spreads", .55) + .3 + i * .3));
      tf(g.th, `translate(${SHORT ? -250 : -320} 700) scale(.62)`);   /* FIX: the mark text sits inside the panel */ g.th.at(i ? lerp(10, 0, ramp(t, a("weaker", .85), a("weaker", .85) + .8)) : 31); op(g.th, ramp(t, a("weaker", .85) - .2, a("weaker", .85) + .1)); });
    popAt(s.same, 810, SHORT ? -262 : 70, t, tC + .1);   /* FIX: in the Short it sat on the SINGAPORE title */ xWordRun(s.x2, ...(SHORT ? [1300, 420] : [1500, 330]), t, a("twice", .6), 2.2, 8); xWordRun(s.cold, 810, SHORT ? 1050 : 430, t, a("weaker", .85) + .1, 3, -3); bTagRun(s.tag, t, t0, t0 + 1.5); };
  return s; })();

/* ======================================================================================================================
   6. povSYD: j5 (silent) the globe turns from New York to Sydney (33.9 S, the southern half) -> j6 A the pin "Sydney, Australia" ->
   B on "High in the sky" on Bondi-style sand: the beam comes down steeply (80 degrees), a small hot spot, "SUMMER!" on "summer". */
S.povSYD = (() => { const s = scene("povSYD", "#03045e", "#240046"), st = xWhole(s);
  s.A = el("g", {}, st); bSpace(s.A, 23); s.gl = g19Globe(s.A, 400); s.pin = s.gl.pin(151.21, -33.87, "#e63946", "Sydney, Australia", {dy: 100});
  s.card = povCard(st, "NEW YORK ➜ SYDNEY", "#f77f00");
  s.B = el("g", {}, st); s.pk = g19Park(s.B); op(s.pk.sun, 0); s.bm = dBeam(el("g", {transform: "translate(960 900)"}, s.B), 240); s.sum = xWord(s.B, "SUMMER!", "#ffd60a", 140); s.hi = chip(s.B, "☀️ HIGH IN THE SKY", "#f77f00", {fs: 50});
  s.bB = xBud(s.B, "basil"); s.tag = bTag(st);
  s.run = t => { const t0 = SC.povSYD.t0, a = (w, f) => xW("j6", w, f), tB = a("high", .45) - .15, j6 = xSeg("j6").t0; xVis(s.A, t < tB); xVis(s.B, t >= tB);
    const k = ease(ramp(t, t0, j6 + .3)); s.gl.view(g19Lon(-74, 151.2, k), lerp(40, -25, k)); tf(s.gl, `translate(810 500) scale(${lerp(1, 1.15, ease(ramp(t, j6, tB)))})`);
    s.gl.pinRun(s.pin, t, a("sydney", .2)); showCard(s.card, t, t0, j6 + .2, 900);
    s.pk.run(t); s.bm.set(80, ease(ramp(t, tB + .1, tB + .9)), on(t, tB + .9, 1e9) * (1 + .15 * Math.sin(t * 5))); popAt(s.hi, 810, 70, t, tB + .2);
    xWordRun(s.sum, 810, 330, t, a("summer", .9), 2.5); xShow(s.bB, SHORT ? 1250 : 1450, 960, 300, t > a("summer", .9) ? "cheer" : "waving", t); bTagRun(s.tag, t, t0, t0 + 1.5); };
  return s; })();

/* ======================================================================================================================
   7. povTilt (j7, silent): pull right back from Sydney: the whole Earth in space beside the Sun, its axis tilted; "Why?" */
S.povTilt = (() => { const s = scene("povTilt", "#03045e", "#240046"), st = xWhole(s);
  s.A = el("g", {}, st); bSpace(s.A, 27); s.sun = g19Sun(s.A, 150); s.rays = cRays(s.A); s.e = cTilt(s.A, 330); s.why = xWord(s.A, "WHY?", "#ffd60a", 130); s.tag = bTag(st);
  s.run = t => { const t0 = SC.povTilt.t0, t1 = SC.povTilt.t1, k = ease(ramp(t, t0, t1 - .6));
    tf(s.A, `translate(810 480) scale(${lerp(2.6, 1, k)}) translate(${-lerp(1080, 810, k)} ${-480})`); s.e.at(1080, 480, 151.2 + 45 + (t - t0) * 10, 0);
    tf(s.sun, "translate(150 480)"); s.sun.run(t); s.rays.run(t, 330, 1080, 480, 330); xWordRun(s.why, 810, 120, t, t0 + 1.2, 3); bTagRun(s.tag, t, t0 - 1, t0 + 1); };
  return s; })();
