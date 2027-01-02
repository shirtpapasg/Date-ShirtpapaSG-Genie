/* ep28xmas/scenes2.js: TheOneApp, Explored EP28, the world tour and the ending: Singapore (Orchard Road, the closed circuit), India (Kerala,
   Kolkata, banana and mango trees), the USA (Thanksgiving, past; Pongal), New York (cold, snow rare), the fir and the reindeer (structural
   adaptations), Sydney, the spin (who gets Christmas first: Kiritimati, Singapore +6 h, New York +19 h, American Samoa +25 h), the
   textbook links, try this, think about it, the close, and the Shorts' ending. Load after ep28xmas/scenes.js.
   Rule 3: Christmas is named once, plainly; no religious images; Santa is never drawn (the story is only named). People are many kinds of
   Singaporeans, Indians and Americans, drawn plainly. Rule 9: the maps are Natural Earth's; places at their real positions; the November
   2026 calendar is true (1 Nov 2026 is a Sunday, Thanksgiving 26 Nov); December 2026 starts on a Tuesday (Christmas Day, Fri 25 Dec, a
   public holiday in Singapore, MOM; a gazetted holiday in India). Rule 10: one kind of label per row. House rules as ever. */

// a plain person in a head scarf (g19Person without hair, a scarf drawn over the head)
/* FIX 12 Dec 2026 (teacher: lilac and purple faces): the scarf is a hood that FRAMES the face. It covers the top and back of the head and
   falls to the shoulders; the face (the person faces right) shows through an opening, in the person's own skin tone, eye and smile on top. */
function oScarf(p, o = {}) { return g19Person(p, Object.assign({hair: false}, o, {scarf: o.scarf || "#8e7dbe"})); }   /* the shared kit draws the headscarf around a skin-coloured face */
// Orchard Road at night: tall malls with lit fronts, rain trees, the light-up strung over the road; people of many kinds walking.
// g.L = the light strings (g.L.forEach(l => l.glow(k))); g.ppl = the people; g.run(t, k)
function oRoad(p, o = {}) { const g = el("g", {}, p); dB(g, NIGHT1, "#3c096c");
  [[-180, 330, 620, "#5e548e"], [170, 300, 520, "#3d5a80"], [490, 380, 700, "#6d597a"], [890, 300, 560, "#355070"], [1210, 360, 660, "#5e548e"], [1590, 330, 540, "#3d5a80"]].forEach(([x, w, h, c], i) => {
    el("rect", xA({x, y: 760 - h, width: w, height: h, fill: c, "stroke-width": 5}), g);
    for (let r = 0; r < Math.floor(h / 70) - 1; r++) el("rect", {x: x + 18, y: 790 - h + r * 70, width: w - 36, height: 40, fill: ["#ffd166", "#90e0ef", "#ffafcc"][(r + i) % 3], opacity: .55}, g);
    el("rect", xA({x: x + 30, y: 640, width: w - 60, height: 100, rx: 10, fill: ["#ff006e", "#ffbe0b", "#3a86ff", "#8338ec"][i % 4], "stroke-width": 4}), g); });
  el("rect", {x: -700, y: 760, width: 3300, height: 120, fill: "#adb5bd", stroke: INK, "stroke-width": 5}, g);
  el("rect", {x: -700, y: 880, width: 3300, height: 400, fill: "#343a40"}, g); for (let i = 0; i < 12; i++) el("rect", {x: -150 + i * 180, y: 960, width: 100, height: 14, fill: "#fff", opacity: .7}, g);
  g.trees = [-40, 380, 800, 1220, 1640].map(x => { const t2 = el("g", {transform: `translate(${x} 860)`}, g); el("path", xA({d: "M-16 0 L-10 -300 H10 L16 0 Z", fill: "#6f4e37", "stroke-width": 5}), t2);
    [[0, -380, 200, 110], [-140, -330, 120, 80], [140, -330, 130, 80]].forEach(([cx, cy, rx, ry]) => el("ellipse", xA({cx, cy, rx, ry, fill: "#1b4332", "stroke-width": 5}), t2)); return t2; });
  g.L = []; for (let r = 0; r < 3; r++) { const pts = []; for (let x = -150; x <= 1770; x += 140) pts.push([x, 200 + r * 120 + 50 * Math.sin(x / 140 * Math.PI)]); g.L.push(dLights(g, pts, 26, {r: 11})); }
  if (o.arch) for (let k = 0; k < 6; k++) { const x0 = -150 + k * 340, pts = []; for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push([x0 + 340 * u, 560 - 300 * Math.sin(Math.PI * u)]); } g.L.push(dLights(g, pts, 16, {r: 10, cols: ["#ffd166", "#fff3b0", "#ff8fab"]})); }
  g.tL = [-40, 380, 800, 1220, 1640].map((x, i) => dLights(g, [[x - 190, 500], [x - 100, 430], [x, 470], [x + 110, 430], [x + 190, 500]], 9, {r: 9, cols: ["#ffd166", "#fff3b0"]}));
  const P = [[g19Person, {col: "#e63946", skin: "#8d5524"}], [oScarf, {col: "#2a9d8f", skin: "#c68642", scarf: "#cdb4db"}], [g19Person, {col: "#ffb703", skin: "#f1c27d", kid: 1, h: 220}],
    [g19Person, {col: "#4361ee", skin: "#e0ac69"}], [g19Person, {col: "#f72585", skin: "#ffdbac", hairCol: "#6f4e37"}], [g19Person, {col: "#06d6a0", skin: "#8d5524", h: 240}]];
  g.ppl = P.map(([f, op2], i) => { const q = f(g, Object.assign({h: 290}, op2)); q.x0 = -100 + i * 330; q.v = (i % 2 ? -1 : 1) * (36 + 8 * i); return q; }); g19Lanes(g.ppl, {y0: 820, gap: 14});   /* FIX: each walker on its own lane */
  g.run = (t, k = 1) => { g.L.concat(g.tL).forEach((l, i) => { l.glow(k); if (k > .99) l.run(t + i); });
    g.ppl.forEach((q, i) => { const x = ((q.x0 + q.v * (t + (g.dt || 0))) % 2100 + 2100) % 2100 - 200; q.go(x, q.laneY, {dir: Math.sign(q.v)}); }); };   /* FIX: faces its way, steps tied to the distance walked (no sliding feet) */
  return g; }
// a battery pack (two cells side by side) at (0, 0); and a switch (g.set(k): 0 closed .. 1 open)
/* FIX 12 Dec 2026 (teacher): the two cells are now IN SERIES, stacked along the wire: the top cell's + (its nub) meets the wire at the top
   (y -225), its - end sits on the + nub of the cell below, and the bottom cell's - end meets the wire at the bottom (y 205). No wire is drawn
   over the cells: the circuit's wire stops at each end of the pack. */
function oBattery(p) { const g = el("g", {}, p); [-105, 105].forEach(y => { el("rect", xA({x: -18, y: y - 120, width: 36, height: 22, rx: 6, fill: "#adb5bd", "stroke-width": 4}), g);
  el("rect", xA({x: -60, y: y - 100, width: 120, height: 200, rx: 18, fill: "#264653", "stroke-width": 6}), g); el("rect", {x: -57, y: y - 97, width: 114, height: 64, rx: 16, fill: "#e9c46a"}, g);
  xT(g, 0, y - 48, "+", 54, INK, {class: ""}); xT(g, 0, y + 84, "−", 54, "#fff", {class: ""}); });
  return g; }
function oSwitch(p) { const g = el("g", {}, p); el("rect", xA({x: -110, y: -24, width: 220, height: 48, rx: 14, fill: "#dee2e6", "stroke-width": 5}), g);
  [-80, 80].forEach(x => el("circle", xA({cx: x, r: 14, fill: "#adb5bd", "stroke-width": 4}), g)); g.lever = el("path", {stroke: INK, "stroke-width": 16, "stroke-linecap": "round"}, g);
  g.set = k => { const a = -k * 38 * Math.PI / 180; set(g.lever, "d", `M-80 0 L${-80 + 160 * Math.cos(a)} ${160 * Math.sin(a)}`); }; g.set(0); return g; }
// a world map with every country (Natural Earth, GEO28.GLOBE rings), equirectangular, k px per degree, centred on lon c (scene units)
function oWorld(p, k = 4.4, c = 0, o = {}) { const g = el("g", {}, p); el("rect", {x: -700, y: -900, width: 3300, height: 3000, fill: o.sea || "#48cae4"}, g);
  const X = lon => { let d = lon - c; while (d > 180) d -= 360; while (d < -180) d += 360; return 810 + d * k; }, Y = lat => 480 - lat * k;
  const ring = r => { let s = "", px = null; for (let i = 0; i < r.length; i += 2) { const x = X(r[i]); if (px !== null && Math.abs(x - px) > 180 * k) return ""; s += (i ? "L" : "M") + x.toFixed(1) + " " + Y(r[i + 1]).toFixed(1); px = x; } return s + "Z"; };
  el("path", {d: ["w", "in", "us"].map(key => GEO28.GLOBE[key].map(ring).join("")).join(""), fill: o.land || "#95d5b2", stroke: INK, "stroke-width": 2, "stroke-linejoin": "round"}, g);
  g.X = X; g.Y = Y; return g; }
// a row of the timeline of who gets Christmas Day first: a pin and a label
const oFirst = (p, place, hrs, col, icon) => { const g = el("g", {}, p); el("circle", xA({r: 46, fill: col, "stroke-width": 7}), g); emo(g, 0, SHORT ? -240 : -190, 90, icon);
  place.split("|").forEach((ln, i, A) => xT(g, 0, -80 - (A.length - 1 - i) * (SHORT ? 64 : 54), ln, SHORT ? 62 : 50, INK, {class: ""})); xT(g, 0, 130, hrs, SHORT ? 80 : 70, col, {class: ""}); return g; };   /* FIX: Short labels at least 36 px */

/* ======================================================================================================================
   ORCHARD (sg1, sg2, momo3): A a plain gold card: "CHRISTMAS · 25 DECEMBER", a soft star -> B on "In Singapore" Orchard Road at night:
   the light-up over the road, people of every race and religion walking, chip "ORCHARD ROAD, SINGAPORE" -> C on "Christmas Day is a
   public holiday" the December 2026 calendar, 25 ringed, "PUBLIC HOLIDAY" -> D on "Since 1984" Orchard Road again, closer: the lights
   come on string by string, "SINCE 1984" -> Momo's close-up under the lights. */
S.orchard = (() => { const s = scene("orchard", "#ffd166", "#f77f00"), st = xWhole(s);
  s.A = el("g", {}, st); dB(s.A, "#ffd166", "#f77f00"); s.card = el("g", {}, s.A); el("rect", xA({x: -520, y: -250, width: 1040, height: 500, rx: 50, fill: "#fffaf0", "stroke-width": 9, filter: "url(#sh)"}), s.card);
  const sA = dStar(s.card, 62, "#ffd166"); xT(s.card, 0, 90, "CHRISTMAS", 110, "#d62828", {class: ""}); xT(s.card, 0, 190, "25 December", 70, "#2d6a4f", {class: ""});
  s.B = el("g", {}, st); s.rd = oRoad(s.B); s.cB = chip(s.B, "📍 ORCHARD ROAD, SINGAPORE", "#d62828", {fs: 50});
  s.C = el("g", {}, st); dB(s.C, "#2d6a4f", "#95d5b2"); s.cal = dCal(s.C, "DECEMBER 2026", 2, 31, {col: "#d62828"}); s.ring = dRing(s.cal, 34); s.ph = xRubber(s.C, "PUBLIC HOLIDAY", "#d62828", 62);
  s.D = el("g", {}, st); s.cam = el("g", {}, s.D); s.rd2 = oRoad(s.cam); s.since = el("g", {}, s.D); el("rect", xA({x: -330, y: -95, width: 660, height: 190, rx: 40, fill: "#ffd166", "stroke-width": 8, filter: "url(#sh)"}), s.since); xT(s.since, 0, 40, "SINCE 1984", 104, INK, {class: ""});
  s.cuM = xCU(st, "momo", NIGHT1, "#3c096c", d => { s.lM = [0, 1, 2].map(i => dLights(d, [[-200, 120 + i * 170], [300, 220 + i * 170], [800, 130 + i * 170], [1300, 230 + i * 170], [1900, 140 + i * 170]], 16, {r: 16})); const q = xT(d, 1300, 820, "?", 220, "#ffd60a"); s.qM = q; });
  s.run = t => { const a = (w, f) => xW("sg1", w, f), t0 = SC.orchard.t0, tB = a("singapore", .4) - .1, tC = a("christmas#2", .8) - .1, tD = xW("sg2", "since", .1) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    tf(s.card, `translate(810 470) scale(${Math.max(0, pop(t, t0 - .1))})`); tf(sA, `translate(0 -150) rotate(${4 * Math.sin(t * 2)}) scale(${1 + .06 * Math.sin(t * 3)})`); op(sA.halo, .55 + .3 * Math.sin(t * 3));   /* FIX: the star pulses with its halo */
    s.rd.run(t); popAt(s.cB, 810, 70, t, tB + .2);
    tf(s.cal, `translate(810 ${490}) scale(${1.25 * Math.max(0, pop(t, tC))})`); const c = s.cal.cell(25); tf(s.ring, `translate(${c[0]} ${c[1] - 12}) scale(${Math.max(0, pop(t, a("public", .9)))})`); xStampRun(s.ph, 900, 800, t, a("holiday", .95) + .1, -8);   /* FIX: the stamp stays inside the frame, clear of the caption */
    const kD = ramp(t, tD, tD + 3); tf(s.cam, `translate(810 480) scale(${1.25 + .1 * kD}) translate(-810 -440)`); const kl = clamp((t - xW("sg2", "orchard", .5)) / 1.4); s.rd2.run(t, 0);
    s.rd2.L.concat(s.rd2.tL).forEach((l, i) => { const on1 = kl * 8 > i ? 1 : .03; l.glow(on1); if (on1 > .5) l.run(t + i); });
    tf(s.since, `translate(810 ${160}) scale(${Math.max(0, pop(t, tD + .05))})`);
    if (xCUrun(s.cuM, "momo3", t)) { s.lM.forEach((l, i) => l.run(t + i)); tf(s.qM, `scale(${1 + .05 * Math.sin(t * 5)})`); } };
  return s; })();

/* ======================================================================================================================
   CIRCUIT (circ): A on a bright background a simple circuit: a battery pack, a switch, wires all the way round and a string of LED
   lights; "CLOSED CIRCUIT" on "closed"; on "current" yellow dots flow all the way round; on "glow" the LEDs light -> B on "Open" the
   room goes dark: the switch opens, a GAP, the dots stop, the LEDs go out: "OPEN CIRCUIT: NO CURRENT". */
S.circuit = (() => { const s = scene("circuit", "#caf0f8", "#ade8f4"), st = xWhole(s);
  s.bg1 = el("g", {}, st); dB(s.bg1, "#caf0f8", "#90e0ef"); s.bg2 = el("g", {}, st); dB(s.bg2, "#10002b", "#240046");
  const L = 260, R = 1360, T = 260, B = 800, BT = (T + B) / 2 - 225, BB = (T + B) / 2 + 205, WD = `M${L} ${BT + 4} V${T} H${R} V${B} H${L} V${BB - 4}`;
  s.w = el("path", {d: WD, fill: "none", stroke: INK, "stroke-width": 16, "stroke-linejoin": "round"}, st);
  el("path", {d: WD, fill: "none", stroke: "#e76f51", "stroke-width": 8, "stroke-linejoin": "round"}, st);
  s.gapC = el("rect", {x: 730, y: B - 40, width: 160, height: 80, fill: "none"}, st);
  s.bat = oBattery(st); tf(s.bat, `translate(${L} ${(T + B) / 2})`); s.sw = oSwitch(st); tf(s.sw, `translate(810 ${B})`);
  s.leds = dLights(st, [[L + 120, T], [R - 120, T]], 9, {r: 22, wire: 1}); s.dots = []; for (let i = 0; i < 26; i++) s.dots.push(el("circle", {r: 13, fill: "#ffd60a", stroke: INK, "stroke-width": 3}, st));
  s.kw = chip(st, "🔁 CLOSED CIRCUIT", "#2d6a4f", {fs: 54}); s.kw2 = chip(st, "✋ OPEN CIRCUIT: THE CURRENT STOPS", "#d62828", {fs: 50}); s.gap = xWord(st, "GAP!", "#ff595e", 96);
  s.lab = [["battery", L + 175, (T + B) / 2 + 15], ["switch", 810, B + 90], ["LED lights", 810, T - 90]].map(([x, X, Y]) => { const g = g19Label(st, x, INK, 40); g.X = X; g.Y = Y; return g; });
  const per = 2 * ((R - L) + (B - T)), at = u => { let d = ((u % 1) + 1) % 1 * per; if (d < R - L) return [L + d, T]; d -= R - L; if (d < B - T) return [R, T + d]; d -= B - T; if (d < R - L) return [R - d, B]; d -= R - L; return [L, B - d]; };
  s.run = t => { const a = (w, f) => xW("circ", w, f), tO = a("open", .7) - .1, kOpen = ease(ramp(t, tO + .2, tO + .7)), dark = ramp(t, tO, tO + .25);
    op(s.bg2, dark); s.sw.set(kOpen); const lit = ramp(t, a("glow", .55) - .3, a("glow", .55)) * (1 - ramp(t, tO + .45, tO + .6));
    s.leds.glow(lit); if (lit > .99) s.leds.run(t);
    const flow = on(t, a("current", .35), tO + .6, .15); s.dots.forEach((d, i) => { const q = at(i / 26 + (t - a("current", .35)) * .09); set(d, "cx", q[0]); set(d, "cy", q[1]); op(d, flow * (q[0] === L && q[1] > BT - 6 && q[1] < BB + 6 ? 0 : 1)); });   /* out of + (top), round, back into - (bottom) */
    s.lab.forEach((g, i) => { popAt(g, g.X, g.Y, t, a(["each", "switch", "lights"][i], .3) + .2 + i * .1); op(g, ramp(t, a(["each", "switch", "lights"][i], .3) + .2 + i * .1, a(["each", "switch", "lights"][i], .3) + .35 + i * .1) * (1 - dark * .6)); });
    popAt(s.kw2, 900, 410, t, a("gap", .9) + .2);   /* FIX: clear of the battery label */ xWordRun(s.gap, 810, B - 110, t, a("gap", .9), 2.5, -4); };
  return s; })();

/* ======================================================================================================================
   INDIA (in1, in2): A the real map of India: "INDIA · 25 DEC: A HOLIDAY", pins at Kerala (Kochi) and Kolkata -> B on "a bright Christmas
   star" a Kerala home at dusk with a coconut palm; a paper star lantern glows in front -> C on "Kolkata" Park Street at night under a
   canopy of lights -> D on "In parts of South India" a banana plant and a mango tree, decorations popping on "decorate". */
S.india = (() => { const s = scene("india", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO28.IN;
  s.A = el("g", {}, st); s.map = g19Map(s.A, M, {main: "india", mainCol: "#ffd166"}); s.pK = g19Pin(s.A, "#e63946", 1); s.lK = g19Label(s.A, "Kerala", INK, 44); s.pC = g19Pin(s.A, "#7b2cbf", 1); s.lC = g19Label(s.A, "Kolkata", INK, 44);
  s.cA = chip(s.A, "🇮🇳 INDIA · 25 DEC: A HOLIDAY", "#f77f00", {fs: 52});
  s.B = el("g", {}, st); dB(s.B, "#3c096c", "#f4a261"); el("rect", {x: -700, y: 880, width: 3300, height: 400, fill: "#6a994e"}, s.B); s.hs = dKeralaHouse(s.B); tf(s.hs, "translate(980 880)");
  s.star = dStar(s.B, 110); s.cB = chip(s.B, "⭐ KERALA: A STAR IN FRONT OF THE HOME", "#d62828", {fs: 46});
  s.C = el("g", {}, st); s.ps = oRoad(s.C, {arch: true}); s.cC = chip(s.C, "📍 PARK STREET, KOLKATA", "#7b2cbf", {fs: 50});
  s.D = el("g", {}, st); dB(s.D, "#bde0fe", "#fefae0"); el("rect", {x: -700, y: 880, width: 3300, height: 400, fill: "#a7c957", stroke: INK, "stroke-width": 6}, s.D);
  s.ban = dBanana(s.D); tf(s.ban, "translate(450 880) scale(1.15)"); s.man = dMango(s.D); tf(s.man, "translate(1180 880) scale(1.1)");
  s.bb1 = dBaubles(s.D, [[450, 455], [395, 425], [505, 425], [350, 480], [550, 480]]); s.bb2 = dBaubles(s.D, [[960, 500], [1080, 380], [1180, 470], [1300, 390], [1400, 500], [1120, 300], [1250, 560]]);
  s.l1 = g19Label(s.D, "banana", INK, 50); s.l2 = g19Label(s.D, "mango", INK, 50);
  s.mL = dLights(s.D, [[930, 420], [1060, 470], [1190, 440], [1320, 480], [1440, 430]], 11, {r: 9}); s.mS = dStar(s.D, 46, "#ffd166"); s.bL = dLights(s.D, [[330, 470], [450, 500], [570, 470]], 6, {r: 8});   /* FIX: lights and a star */ s.cD = chip(s.D, "🌴 SOUTH INDIA", "#2d6a4f", {fs: 52});
  s.run = t => { const a = (w, f) => xW("in1", w, f), b = (w, f) => xW("in2", w, f), t0 = SC.india.t0, tB = a("bright", .45) - .15, tC = a("kolkata", .75) - .2, tD = xSeg("in2").t0 - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    const z = lerp(1, 1.08, ramp(t, t0, tB)); tf(s.map, `translate(810 480) scale(${z}) translate(-810 -480)`);
    const P = q => [810 + (q[0] - 810) * z, 480 + (q[1] - 480) * z];
    let q = P(M.kochi); g19PinRun(s.pK, q[0], q[1], t, a("kerala", .3), 1); popAt(s.lK, q[0] - 150, q[1] - 40, t, a("kerala", .3) + .15);
    q = P(M.kolkata); g19PinRun(s.pC, q[0], q[1], t, a("kolkata", .3), 1); popAt(s.lC, q[0] + 170, q[1] - 40, t, a("kolkata", .3) + .15);   /* FIX: Kolkata's pin drops on "Kolkata" */ popAt(s.cA, 810, 70, t, t0 + .1);
    tf(s.star, `translate(${980} ${240 + 8 * Math.sin(t * 1.6)}) rotate(${3 * Math.sin(t * 1.2)}) scale(${Math.max(0, pop(t, a("star", .6) - .2))})`); op(s.star.halo, .5 + .25 * Math.sin(t * 3)); popAt(s.cB, 810, 70, t, tB + .2);
    s.ps.run(t); popAt(s.cC, 810, 70, t, tC + .2);
    s.bb1.pop(t, b("decorate", .5)); s.bb2.pop(t, b("decorate", .5) + .3);
    { const td = b("decorate", .5), kl = ramp(t, td + .6, td + .9); s.mL.glow(kl); s.bL.glow(kl); if (kl > .99) { s.mL.run(t); s.bL.run(t + 1); } op(s.mL, kl > 0 ? 1 : 0); op(s.bL, kl > 0 ? 1 : 0);
      tf(s.mS, `translate(1180 ${880 - 1.1 * 640} ) scale(${Math.max(0, pop(t, td + 1)) * (1 + .06 * Math.sin(t * 3))})`); op(s.mS.halo, .5 + .3 * Math.sin(t * 3)); } popAt(s.l1, 450, 870, t, b("banana", .55)); popAt(s.l2, 1180, 870, t, b("mango", .75));   /* FIX: labels off the caption row */ popAt(s.cD, 810, 70, t, tD + .2); };
  return s; })();

/* MANGO (basil2): Basil's close-up in front of the decorated mango tree */
S.mango = (() => { const s = scene("mango", "#bde0fe", "#fefae0"), st = xWhole(s);
  s.cu = xCU(st, "basil", "#bde0fe", "#fefae0", d => { el("rect", {x: -700, y: 880, width: 3300, height: 400, fill: "#a7c957"}, d); const m = dMango(d); tf(m, "translate(1300 900) scale(1.3)");
    s.bb = dBaubles(d, [[1080, 420], [1240, 280], [1380, 380], [1500, 300], [1560, 470], [1300, 520], [1150, 560]]); });
  s.run = t => { if (xCUrun(s.cu, "basil2", t)) s.bb.pop(t, SC.mango.t0 - 1); };
  return s; })();

/* ======================================================================================================================
   THANKS (us1, us2): A the real map of the USA, "THE USA", New York pinned -> B on "Last month" the November 2026 calendar, Thursdays
   picked out, the fourth (26) ringed: "THANKSGIVING · 26 NOV" -> C on "families" a family table with food from the harvest (corn, a
   pumpkin, bread, a pie): "A HARVEST THANK-YOU" -> D on "In India and Singapore" a Pongal pot boiling over in the sun, sugarcane:
   "PONGAL · JANUARY", "A HARVEST FESTIVAL OF THANKS". */
S.thanks = (() => { const s = scene("thanks", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO28.US;
  s.A = el("g", {}, st); s.map = g19Map(s.A, M, {main: "usa", mainCol: "#ffd166", lines: "states"}); s.pN = g19Pin(s.A, "#e63946", 1); s.lN = g19Label(s.A, "New York", INK, 44); s.cA = chip(s.A, "🇺🇸 THE USA", "#3a86ff", {fs: 56});
  s.B = el("g", {}, st); dB(s.B, "#f4a261", "#e76f51"); s.cal = dCal(s.B, "NOVEMBER 2026", 0, 30, {col: "#bc6c25", thu: true}); s.ring = dRing(s.cal, 34, "#d62828");
  s.thu = el("g", {}, s.cal); [5, 12, 19, 26].forEach((d, i) => { const c = s.cal.cell(d); el("rect", {x: c[0] - 34, y: c[1] - 46, width: 68, height: 60, rx: 12, fill: "#ffd166", opacity: .55}, s.thu); });
  s.cB = chip(s.B, "🦃 THANKSGIVING · 26 NOV", "#bc6c25", {fs: 52}); s.lm = chip(s.B, "⏪ LAST MONTH", "#1b1b3a", {fs: 48});
  s.C = el("g", {}, st); dB(s.C, "#9c6644", "#bc6c25"); el("rect", {x: -700, y: 880, width: 3300, height: 400, fill: "#582f0e"}, s.C);
  /* FIX 12 Dec 2026 (teacher, option 1): a real Thanksgiving dinner (draw28.js dFeast): turkey, mashed potatoes, cranberry sauce, a pumpkin
     pie with a slice cut, corn; everyone seated on chairs with their legs showing, natural skin tones, dishes passed, steam. */
  el("rect", {x: -700, y: 120, width: 3300, height: 26, fill: "#7f4f24", opacity: .5}, s.C); s.win = el("g", {transform: "translate(1480 330)"}, s.C); el("rect", xA({x: -110, y: -130, width: 220, height: 220, rx: 10, fill: "#ffd166", "stroke-width": 7}), s.win); el("path", {d: "M0 -130 V90 M-110 -20 H110", stroke: INK, "stroke-width": 6}, s.win);
  s.tb = dFeast(s.C); s.cC = chip(s.C, "🌽 A HARVEST THANK-YOU", "#bc6c25", {fs: 52});
  s.D = el("g", {}, st); dB(s.D, "#4cc9f0", "#bde0fe"); el("rect", {x: -700, y: 880, width: 3300, height: 400, fill: "#e9c46a", stroke: INK, "stroke-width": 6}, s.D);
  /* FIX 12 Dec 2026 (teacher, option 1): a decorated clay pot with turmeric leaves and kolam marks on a flickering wood fire, milk-rice foam
     bubbling over, jointed sugarcane with long leaves, a kolam on the ground (draw28.js dPongal2, dKolam) */
  s.kolam = dKolam(s.D); tf(s.kolam, "translate(1370 925) scale(.55)"); s.pot = dPongal2(s.D); tf(s.pot, "translate(760 885)"); s.sunD = dSun(s.D, 80); s.cD = chip(s.D, "🌾 PONGAL · JANUARY", "#e85d04", {fs: 54}); s.hD = chip(s.D, "A HARVEST FESTIVAL OF THANKS", "#2d6a4f", {fs: 46});
  s.run = t => { const a = (w, f) => xW("us1", w, f), b = (w, f) => xW("us2", w, f), t0 = SC.thanks.t0, tB = a("last", .3) - .1, tC = a("families", .55) - .1, tD = xSeg("us2").t0 - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    popAt(s.cA, 810, 70, t, t0 + .1); g19PinRun(s.pN, M.ny[0], M.ny[1], t, t0 + .6, 1); popAt(s.lN, M.ny[0] - 40, M.ny[1] - 130, t, t0 + .8);
    tf(s.cal, `translate(560 520) scale(${1.15 * Math.max(0, pop(t, tB))})`); op(s.thu, ramp(t, a("thursday", .5), a("thursday", .5) + .3));
    const c = s.cal.cell(26); tf(s.ring, `translate(${c[0]} ${c[1] - 12}) scale(${Math.max(0, pop(t, a("fourth", .45) + .1))})`); popAt(s.cB, 1260, 520, t, a("november", .55) + .2); popAt(s.lm, 810, 70, t, tB + .1);
    if (t > tC - 1 && t < tD + .5) s.tb.run(t); popAt(s.cC, 810, 70, t, a("harvest", .9) - .1);
    tf(s.sunD, `translate(190 ${250 - 12 * ramp(t, tD, tD + 5)})`);   /* FIX: clear of the KEY WORDS shelf, rising */ s.sunD.run(t); if (t > tD - 1) s.pot.run(t); tf(s.kolam, `translate(1370 925) scale(${.55 * (1 + .03 * Math.sin(t * 2))} .55)`);
    popAt(s.cD, 810, 70, t, b("pongal", .3)); popAt(s.hD, 810, 160, t, b("harvest", .75)); };
  return s; })();

/* ======================================================================================================================
   NEW YORK (ny0, ny1, ny1b, ny1c, pip4): A a New York street at dusk in December (Momo: dark at half past four), people in coats and
   hats; Heart asks how cold it is, the thermometer sinks to 0 °C and Basil reads it: "FREEZING!" -> B Heart asks if it snows every
   Christmas Day: a card of ten Christmas mornings (2015 to 2024), only 2024 white; Pip counts "1 of 10" and says it is rare: RARE! */
S.newYork = (() => { const s = scene("newYork", "#8ea8c3", "#dce3ea"), st = xWhole(s);
  s.A = el("g", {}, st); s.ny = dNYStreet(s.A);
  /* FIX 17 Dec (checker): Momo's line (ny0): a December dusk at half past four. The sky darkens, the street lamp comes on, a sidewalk clock shows 4:30 */
  s.dusk = el("rect", {x: -700, y: -900, width: 3300, height: 1786, fill: "#14213d", opacity: 0}, s.A); s.glow = el("circle", {cx: 260, cy: 478, r: 120, fill: "#ffe8a3", opacity: 0, filter: "url(#blur)"}, s.A);
  s.post = el("g", {transform: "translate(1180 880)"}, s.A); el("rect", xA({x: -11, y: -410, width: 22, height: 410, fill: "#2d6a4f", "stroke-width": 4}), s.post); el("rect", xA({x: -30, y: -26, width: 60, height: 26, rx: 6, fill: "#2d6a4f", "stroke-width": 4}), s.post);
  s.clk = dClock(s.post, 64); el("circle", {r: 64, fill: "none", stroke: "#2d6a4f", "stroke-width": 12}, s.clk); s.clk.set(4, 30);
  /* FIX 17 Dec (checker): every foot on the pavement (lanes 892-919, screen y 952-979), hats that contrast with the faces */
  s.ppl = [[200, "#264653", "#e63946", "#ffb703"], [1100, "#6d597a", "#2a9d8f", "#d62828"], [560, "#3a5a40", "#4cc9f0", "#4361ee"], [1400, "#9d0208", "#fff", "#1d3557"]].map(([x, c, sc, hat], i) => { const q = dCoat(s.A, {col: c, scarf: sc, hat, h: 280 - 20 * (i % 2), skin: ["#8d5524", "#f1c27d", "#e0ac69", "#c68642"][i]}); q.x = x; return q; }); g19Lanes(s.ppl, {y0: 892, gap: 9, order: [3, 0, 1, 2]});   /* walkers that meet are spaced so nobody crosses while the street is shown; own lanes, drawn back to front */
  s.mo = xBud(s.A, "momo"); s.ba = xBud(s.A, "basil");
  /* FIX 17 Dec (round 2, checker): Socratic. Heart only asks ("Look at the thermometer. How cold is it?"): a dashed ring circles it, the
     red column sinks to 0 °C, and Basil reads it off ("Zero degrees! That's freezing!"). The "0 °C" label sits on a light pill (it was
     dark text on the dark dusk wall) */
  s.th = g19Thermo(s.A, 360, {min: -10, max: 30, zero: false, marks: [[0, "0 °C"]]});
  { const mt = [...s.th.querySelectorAll("text")].find(e => e.textContent === "0 °C"), y0 = s.th.Y(0), pl = el("rect", {x: -162, y: (y0 - 25).toFixed(1), width: 106, height: 50, rx: 25, fill: "#fff", stroke: INK, "stroke-width": 3}, s.th); if (mt) s.th.insertBefore(pl, mt); }
  s.ring = el("ellipse", {cx: -20, cy: -160, rx: 150, ry: 260, fill: "none", stroke: "#ffd60a", "stroke-width": 9, "stroke-dasharray": "24 14", "stroke-linecap": "round", opacity: 0}, s.th);
  s.frost = el("rect", {x: -700, y: -900, width: 3300, height: 3000, fill: "#e0fbfc", opacity: 0}, s.A); s.cold = xWord(s.A, "FREEZING!", "#4cc9f0", 120); s.cA = chip(s.A, "📍 NEW YORK · DECEMBER", "#4361ee", {fs: 50});
  /* FIX 17 Dec (round 2, checker): Heart asks "So does New York get snow every Christmas Day?" and shows ten real Christmas mornings
     (Central Park, 2015 to 2024: snow on the ground only in 2024, its first white Christmas since 2009). Pip counts and works it out:
     "Only one had snow?! So a snowy Christmas is rare!" The RARE! stamp lands on the card's corner, clear of the title */
  s.B = el("g", {}, st); dB(s.B, "#4361ee", "#a9c6e8"); s.card = el("g", {}, s.B);
  /* FIX 17 Dec (final polish): the card names what was counted (Central Park, snow on the ground on Christmas morning) on two lines, the
     title sits centred between two turning snowflakes, clear of the subtitle, and the footer reads "1 of 10 had snow on the ground" */
  el("rect", xA({x: -450, y: -360, width: 900, height: 700, rx: 46, fill: "#fff", "stroke-width": 9, filter: "url(#sh)"}), s.card);
  const fl = [dFlake(s.card, 34), dFlake(s.card, 34)]; xT(s.card, 0, -282, "SNOW ON 25 DEC?", 60, "#4361ee", {class: ""});
  xT(s.card, 0, -232, "Central Park, snow on the ground", 30, "#5c677d", {class: ""}); xT(s.card, 0, -196, "on Christmas morning, 2015 to 2024", 30, "#5c677d", {class: ""});
  s.yrs = [...Array(10)].map((_, i) => { const yr = 2015 + i, snow = yr === 2024, g = el("g", {opacity: 0}, s.card); g.cx = -340 + (i % 5) * 170; g.cy = i < 5 ? -62 : 110;
    g.glow = el("rect", {x: -86, y: -96, width: 172, height: 192, rx: 28, fill: "#4cc9f0", opacity: 0, filter: "url(#blur)"}, g);
    el("rect", xA({x: -70, y: -80, width: 140, height: 160, rx: 18, fill: snow ? "#7fa7d9" : "#edf0f2", "stroke-width": 4}), g);
    if (snow) { g.fl = dFlake(g, 24); g.dots = [...Array(7)].map(() => el("circle", {r: 6, fill: "#fff", stroke: "#1d3557", "stroke-width": 1.5}, g)); }
    else [[-20, -38, 17], [2, -46, 21], [24, -38, 16]].forEach(([x, y, r]) => el("circle", {cx: x, cy: y, r, fill: "#ced4da", stroke: "#6c757d", "stroke-width": 2.5}, g));
    el("path", xA({d: "M-66 20 Q0 6 66 20 V44 H-66 Z", fill: snow ? "#ffffff" : "#8d6e63", "stroke-width": 3}), g);
    if (!snow) el("path", {d: "M-50 18 l6 -11 l4 11 M-12 14 l5 -10 l4 10 M28 16 l6 -11 l4 11", stroke: "#52b788", "stroke-width": 4, fill: "none", "stroke-linecap": "round"}, g);
    xT(g, 0, 72, String(yr), 30, INK, {class: ""}); return g; });
  s.tally = el("g", {}, s.card); xT(s.tally, 0, 14, "1 of 10 had snow on the ground", 40, "#4361ee", {class: ""});
  s.rare = xRubber(s.B, "RARE!", "#d62828", 70); s.pB = xBud(s.B, "pip");
  s.run = t => { const a = (w, f) => xW("ny1", w, f), b = (w, f) => xW("ny1b", w, f), c = (w, f) => xW("ny1c", w, f), p = (w, f) => xW("pip4", w, f), m = (w, f) => xW("ny0", w, f),
      t0 = SC.newYork.t0, tA = t0 + .2, tB = xSeg("ny1c").t0 - .1, m1 = xSeg("ny0").t1, gB = xSeg("ny1b"), gP = xSeg("pip4");
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    const k = ease(ramp(t, m("getting", .6) - .4, m("dark", .9) + .8)); op(s.dusk, .4 * k); op(s.glow, .8 * k);
    tf(s.clk, `translate(0 -470) scale(${Math.max(0, pop(t, m("half", .3) - .25)).toFixed(3)})`);
    s.ppl.forEach((q, i) => { const x = q.x + 28 * (t - tA) * (i % 2 ? -1 : 1); q.go(x, q.laneY, {dir: i % 2 ? -1 : 1}); });
    xShow(s.mo, 1660, 985, 250, "sit", t, {flip: true, op: on(t, t0 + .1, m1 + .4, .3)});
    xShow(s.ba, 400, 985, 240, "sit", t, {op: on(t, gB.t0 - .45, gB.t1 + .4, .3)});
    const tTh = a("thermometer", .1), tZ = b("zero", .1); tf(s.th, `translate(1560 760) scale(${Math.max(0, pop(t, tTh))})`); s.th.at(lerp(3, 0, ramp(t, a("how", 0), xSeg("ny1").t1)));   /* 3 °C at noon, about 0 °C at dusk */
    op(s.ring, ramp(t, tTh + .2, tTh + .5) * (1 - ramp(t, tZ + .6, tZ + 1))); set(s.ring, "stroke-dashoffset", f1(-t * 40));
    const tF = b("freezing", .1); op(s.frost, .35 * ramp(t, tF, tF + .8)); xWordRun(s.cold, 810, 300, t, tF, 2.2); popAt(s.cA, 810, 116, t, tA + .1);
    tf(s.card, `translate(810 470) scale(${Math.max(0, pop(t, tB))})`); tf(fl[0], `translate(-322 -302) rotate(${(t * 20).toFixed(1)})`); tf(fl[1], `translate(322 -302) rotate(${(-t * 20).toFixed(1)})`);
    const tT = c("here", 0), t1 = p("one", .1);
    s.yrs.forEach((g, i) => { const a0 = tT + .13 * i, hi = i === 9 ? ramp(t, t1 - .1, t1 + .25) : 0;
      tf(g, `translate(${g.cx} ${g.cy}) scale(${(Math.max(0, pop(t, a0)) * (1 + hi * (.1 + .03 * Math.sin(t * 6)))).toFixed(3)})`);
      op(g, ramp(t, a0 - .05, a0 + .1) * (i < 9 ? 1 - .45 * ramp(t, t1, t1 + .4) : 1)); op(g.glow, hi * (.55 + .3 * Math.sin(t * 5)));
      if (g.fl) tf(g.fl, `translate(0 -36) rotate(${(t * 30).toFixed(1)})`);
      if (g.dots) g.dots.forEach((d, j) => { set(d, "cx", f1(-54 + j * 18 + 4 * Math.sin(t * 2 + j))); set(d, "cy", f1(-72 + ((t * 32 + j * 13) % 88))); }); });
    popAt(s.tally, -140, 262, t, t1 + .25); xStampRun(s.rare, 1145, 770, t, p("rare", 0), -8);   /* the footer, the stamp and Pip's tail each keep a gap */
    xShow(s.pB, 1490, 905, 300, "sit", t, {op: on(t, gP.t0 - .45, gP.t1 + .8, .3)}); };
  return s; })();

/* ======================================================================================================================
   FIR (fir): A a family's fir tree at home, lights and baubles -> B on "Its needle-like leaves" a close-up of needles, a shiny waxy
   coat, water drops kept in: "WAXY COAT: LOSES LITTLE WATER" -> C on "And its cone shape" a fir in a snowy forest; snow slides off its
   sloping branches: "CONE SHAPE: SNOW SLIDES OFF". */
S.fir = (() => { const s = scene("fir", "#2b3a67", "#1c2541"), st = xWhole(s);
  s.A = el("g", {}, st); e28Living(s.A, {day: true, sofaX: 1400}); s.tr = dFir(s.A, 640, {star: true, gifts: true});   /* FIX: a pulsing star on top, gifts under the tree, two tinsel garlands */
  g19Tinsel(s.A, [[300, 720], [800, 650]], {w: 11, sag: 22}); g19Tinsel(s.A, [[760, 560], [380, 490]], {w: 11, sag: 18}); tf(s.tr, "translate(560 880)"); s.lA = dLights(s.A, [[380, 520], [740, 470], [420, 640], [790, 600], [360, 780]], 18, {r: 11});
  s.bA = dBaubles(s.A, [[470, 560], [640, 610], [520, 730], [700, 740], [560, 430]]); s.cA = chip(s.A, "🌲 A FIR TREE", "#2d6a4f", {fs: 54});
  s.B = el("g", {}, st); dB(s.B, "#d8f3dc", "#95d5b2"); s.br = el("g", {}, s.B); el("path", xA({d: "M-700 0 H700", stroke: "#7f5539", "stroke-width": 40}), s.br);
  for (let i = 0; i < 26; i++) { const x = -640 + i * 50, up = i % 2 ? -1 : 1; el("path", xA({d: `M${x} 0 Q${x + 30} ${up * 120} ${x + 60} ${up * 220} Q${x + 44} ${up * 120} ${x + 14} 0 Z`, fill: "#2d6a4f", "stroke-width": 5}), s.br);
    el("path", {d: `M${x + 18} ${up * 30} Q${x + 34} ${up * 120} ${x + 52} ${up * 190}`, stroke: "#d8f3dc", "stroke-width": 6, fill: "none", opacity: .75, "stroke-linecap": "round"}, s.br); }
  s.drops = [[-300, -120], [-100, 150], [120, -140], [330, 130], [500, -120]].map(([x, y]) => { const d = wRain(s.B, 24, "#90e0ef"); d.x = x; d.y = y; return d; });
  s.cB = chip(s.B, "✨ WAXY COAT", "#2d6a4f", {fs: 54}); s.cB2 = chip(s.B, "💧 LOSES LITTLE WATER", "#0077b6", {fs: 50});
  s.C = el("g", {}, st); dB(s.C, "#a9c6e8", "#e8f1fb"); el("path", {d: "M-700 830 Q400 780 2600 840 V1300 H-700 Z", fill: "#fff", stroke: "#bcd4ee", "stroke-width": 6}, s.C);
  [[150, 420], [1450, 460], [1700, 360], [-60, 380]].forEach(([x, h]) => { const f = dFir(s.C, h, {snow: true}); tf(f, `translate(${x} 840)`); });
  s.big = dFir(s.C, 720, {snow: true}); tf(s.big, "translate(810 860)"); s.slide = [0, 1, 2, 3, 4, 5].map(i => el("ellipse", {rx: 40, ry: 18, fill: "#fff", stroke: "#bcd4ee", "stroke-width": 4}, s.C));
  s.snC = dSnow(s.C, 24, 29); s.cC = chip(s.C, "🔺 CONE SHAPE: SNOW SLIDES OFF", "#3a86ff", {fs: 50});
  s.run = t => { const a = (w, f) => xW("fir", w, f), t0 = SC.fir.t0, tB = a("its", .25) - .1, tC = a("and", .7) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    s.lA.run(t); s.bA.pop(t, t0 + .2); popAt(s.cA, 1300, 300, t, a("fir", .3));
    tf(s.br, `translate(810 ${480 + 4 * Math.sin(t)}) rotate(-8) scale(${lerp(1.1, 1.2, ramp(t, tB, tC))})`); s.drops.forEach((d, i) => { tf(d, `translate(${810 + d.x} ${480 + d.y}) scale(${Math.max(0, pop(t, a("water", .65) + i * .1))})`); });
    popAt(s.cB, 810, 90, t, a("waxy", .45)); popAt(s.cB2, 810, 880, t, a("lose", .6));
    s.snC.run(t, .7); const hw = [374, 307, 240, 172, 105]; s.slide.forEach((e, i) => { const lvl = i % 5, y0 = 860 - 720 * .1 - lvl * 720 * .17, side = i % 2 ? 1 : -1, u = clamp((t - a("slide", .85) + .3 - i * .12) / 1.1);
      const x = 810 + side * lerp(hw[lvl] * .3, hw[lvl] + 30, u), y = y0 - 40 + lerp(-40, 30, u) + 300 * Math.max(0, u - .8) ** 2; set(e, "cx", x); set(e, "cy", y); op(e, on(u, .02, .98, .05)); });
    popAt(s.cC, 810, 70, t, a("cone", .5)); };
  return s; })();

/* ======================================================================================================================
   REINDEER (rein): A a storybook, open, with a night sky and stars on its pages: "A STORY MANY CHILDREN LOVE" (the story is only named)
   -> B on "are real animals" the Arctic tundra in winter, a reindeer walking through snow: "REAL ANIMALS OF THE FAR NORTH" -> C on
   "Hollow hairs" a close-up of the fur: hollow hairs, air inside, "TRAPPED AIR KEEPS THEM WARM" -> D on "wide hooves" a hoof spreading on
   the snow, a snowshoe beside it: "LIKE SNOWSHOES" -> on "structural adaptations" the stamp. */
S.reindeer = (() => { const s = scene("reindeer", "#3c096c", "#7209b7"), st = xWhole(s);
  s.A = el("g", {}, st); dB(s.A, "#3c096c", "#7209b7"); s.book = el("g", {}, s.A);
  [-1, 1].forEach(sd => { el("path", xA({d: `M0 -260 Q${sd * 260} -300 ${sd * 560} -250 V280 Q${sd * 260} 230 0 280 Z`, fill: "#fffaf0", "stroke-width": 8}), s.book);
    const c = xClip(s.book, ["path", {d: `M${sd * 40} -220 Q${sd * 260} -250 ${sd * 520} -210 V240 Q${sd * 260} 200 ${sd * 40} 240 Z`}]); dB(c, "#03045e", "#3a0ca3"); seed = 61 + sd;
    for (let i = 0; i < 30; i++) el("circle", {cx: sd * (60 + rnd() * 460), cy: -200 + rnd() * 420, r: 2 + rnd() * 4, fill: "#fff3b0"}, c);
    if (sd > 0) { el("circle", {cx: 380, cy: -110, r: 60, fill: "#fff3b0"}, c); el("circle", {cx: 404, cy: -128, r: 52, fill: "#3a0ca3"}, c); }
    else { const r = dReindeer(c); tf(r, "translate(-300 230) scale(.5)"); } });
  s.cA = chip(s.A, "📖 A STORY MANY CHILDREN LOVE", "#f72585", {fs: 50});
  s.Bg = el("g", {}, st); dB(s.Bg, "#caf0f8", "#f8f9fa"); el("path", {d: "M-700 520 L-100 380 L300 500 L800 340 L1300 480 L1800 360 L2600 520 V1300 H-700 Z", fill: "#e0e1dd", stroke: "#adb5bd", "stroke-width": 6}, s.Bg);
  el("path", {d: "M-700 760 Q600 700 2600 780 V1300 H-700 Z", fill: "#fff", stroke: "#bcd4ee", "stroke-width": 6}, s.Bg); s.rd = dReindeer(s.Bg); s.snB = dSnow(s.Bg, 20, 37); s.cB = chip(s.Bg, "❄️ REAL ANIMALS OF THE FAR NORTH", "#3a86ff", {fs: 50});
  s.C = el("g", {}, st); dB(s.C, "#d4a373", "#faedcd"); s.hairs = el("g", {}, s.C); s.air = [];
  for (let i = 0; i < 7; i++) { const x = 300 + i * 170, h = el("g", {transform: `translate(${x} 480) rotate(${-14 + 4 * (i % 3)})`}, s.hairs);
    el("rect", xA({x: -46, y: -380, width: 92, height: 760, rx: 46, fill: "#8d6e63", "stroke-width": 7}), h); el("rect", {x: -26, y: -350, width: 52, height: 700, rx: 26, fill: "#e0fbfc"}, h);
    for (let k = 0; k < 4; k++) s.air.push({e: el("circle", {r: 16, fill: "#fff", stroke: "#4cc9f0", "stroke-width": 4}, h), y0: -300 + k * 190, i}); }
  s.cC = chip(s.C, "🫧 HOLLOW HAIRS: TRAPPED AIR KEEPS THEM WARM", "#7f5539", {fs: 40});
  s.D = el("g", {}, st); dB(s.D, "#a9c6e8", "#e8f1fb"); el("rect", {x: -700, y: 700, width: 3300, height: 600, fill: "#fff", stroke: "#bcd4ee", "stroke-width": 6}, s.D);
  s.dent = el("ellipse", {cx: 560, cy: 770, rx: 150, ry: 26, fill: "#bcd4ee", opacity: 0}, s.D);   /* FIX: the snow dent under the hoof */
  s.hoof = el("g", {}, s.D); el("rect", xA({x: -70, y: -520, width: 140, height: 420, rx: 50, fill: "#8d6e63", "stroke-width": 7}), s.hoof); s.toe = [-1, 1].map(sd => el("path", xA({d: `M0 -120 Q${sd * 130} -110 ${sd * 150} 0 H${sd * 10} Z`, fill: "#3e2723", "stroke-width": 7}), s.hoof));
  s.shoe = el("g", {}, s.D); el("ellipse", xA({rx: 120, ry: 260, fill: "none", stroke: "#7f5539", "stroke-width": 18}), s.shoe); for (let i = -4; i <= 4; i++) el("path", {d: `M-110 ${i * 50} H110 M${i * 24} -240 V240`, stroke: "#bc6c25", "stroke-width": 4}, s.shoe);
  s.cD = chip(s.D, "🦌 WIDE HOOVES: LIKE SNOWSHOES", "#3a86ff", {fs: 50}); s.st = xRubber(st, "STRUCTURAL ADAPTATIONS", "#2d6a4f", 50); s.st.querySelectorAll("rect").forEach(r => { r.setAttribute("x", +r.getAttribute("x") - 96); r.setAttribute("width", +r.getAttribute("width") + 192); });   /* FIX: the frame fits the whole word */
  s.run = t => { const a = (w, f) => xW("rein", w, f), t0 = SC.reindeer.t0, tB = a("are", .3) - .1, tC = a("hollow", .45) - .1, tD = a("wide", .62) - .1;
    xVis(s.A, t < tB); xVis(s.Bg, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    tf(s.book, `translate(${810 - 30 * ease(ramp(t, t0, tB))} ${520 + 10 * ease(ramp(t, t0, tB))}) scale(${Math.max(0, pop(t, t0 - .1)) * (1 + .07 * ease(ramp(t, t0 + .3, tB)))})`);   /* FIX: a slow push-in on the storybook page */ popAt(s.cA, 810, 110, t, a("story", .3));
    tf(s.rd, `translate(${lerp(300, 900, ramp(t, tB, tC))} 860)`); s.rd.legs.forEach((l, i) => tf(l, `translate(${[-120, -80, 110, 150][i]} -150) rotate(${14 * Math.sin((t - tB) * 7 + i * 1.6)})`)); s.snB.run(t); popAt(s.cB, 810, 70, t, tB + .15);
    tf(s.hairs, `translate(0 0)`); s.air.forEach((o, i) => { tf(o.e, `translate(${6 * Math.sin(t * 2 + i)} ${o.y0 + 10 * Math.sin(t * 1.5 + i)}) scale(${Math.max(0, pop(t, a("air", .45) + o.i * .05))})`); }); popAt(s.cC, SHORT ? 810 : 780, 90, t, a("trap", .4));   /* FIX 17 Dec: clear of the KEY WORDS shelf */
    const sp = ease(ramp(t, a("spread", .6), a("spread", .6) + .6)); const pd = Math.sin(Math.PI * ramp(t, a("spread", .6) - .3, a("spread", .6) + .9)), dn = 30 * ease(ramp(t, a("spread", .6) - .3, a("spread", .6) + .3));
    tf(s.hoof, `translate(560 ${760 + dn - 8 * pd}) scale(${1 + .04 * pd} ${1 - .04 * pd})`); op(s.dent, .8 * ease(ramp(t, a("spread", .6) - .1, a("spread", .6) + .4)));   /* FIX: the hoof presses down into the snow as it spreads */ s.toe.forEach((e, i) => tf(e, `rotate(${(i ? 1 : -1) * 18 * sp} 0 -120)`)); tf(s.shoe, `translate(1200 640) rotate(70) scale(${Math.max(0, pop(t, a("snowshoes", .75)))})`);
    popAt(s.cD, 810, 90, t, a("hooves", .6)); xStampRun(s.st, 1060, 230, t, a("structural", .6), -5);  };   /* FIX: the stamp used to sit unplaced at the top-left corner */
  return s; })();

/* SYDNEY (basil3): Basil's close-up on a sunny beach */
S.sydney = (() => { const s = scene("sydney", "#4cc9f0", "#bde0fe"), st = xWhole(s);
  s.cu = xCU(st, "basil", "#4cc9f0", "#bde0fe", d => { const su = dSun(d, 110); tf(su, "translate(1350 230)"); s.su = su; el("rect", {x: -700, y: 560, width: 3300, height: 300, fill: "#2a9dc4"}, d);
    el("path", {d: "M-700 780 Q600 740 2600 770 V1300 H-700 Z", fill: "#e9c98f"}, d); const um = el("g", {transform: "translate(1350 900)"}, d); el("path", xA({d: "M0 0 V-420", stroke: INK, "stroke-width": 10}), um);
    el("path", xA({d: "M-260 -380 Q0 -560 260 -380 Z", fill: "#f72585", "stroke-width": 7}), um); xT(d, 1000, 200, "SUMMER!", 90, "#ffd60a"); });
  s.run = t => { if (xCUrun(s.cu, "basil3", t)) s.su.run(t); };
  return s; })();

/* ======================================================================================================================
   SPIN (spin0, spin1): A in space the real Earth spins (its axis tilted, the night half dark), a 24-hour clock beside it; "WHO GETS
   CHRISTMAS FIRST?" -> B on "The Earth spins" seen from above the North Pole: the Earth turns (east, anticlockwise) under the Sun's light,
   a ring of 24 hours round it, "1 SPIN = 24 HOURS"; on "sweeps" the midnight line sweeps west and the 25 December part grows (gold). */
S.spin = (() => { const s = scene("spin", "#03045e", "#240046"), st = xWhole(s);
  s.A = el("g", {}, st); bSpace(s.A, 41); s.sunA = g19Sun(s.A, 140); s.rA = cRays(s.A); s.e = cTilt(s.A, 330); s.clk = dClock(s.A, 110); s.q = chip(s.A, "🌏 WHO GETS CHRISTMAS FIRST?", "#f72585", {fs: 54});
  s.B = el("g", {}, st); bSpace(s.B, 43, "#3c096c", "#10002b"); s.sunB = g19Sun(s.B, 110); s.gl = g19Globe(s.B, 340);   /* FIX: the textured Sun (corona, glow) in space views */
  s.nt = el("path", {d: "M0 -340 A340 340 0 0 1 0 340 Z", fill: "#03045e", opacity: .55}, s.B); s.day = el("path", {fill: "#ffd60a", opacity: .45, stroke: "#ffb703", "stroke-width": 4}, s.gl.top);
  s.mid = el("path", {d: "M0 0 H380", stroke: "#f72585", "stroke-width": 10, "stroke-dasharray": "22 12"}, s.B); s.midL = g19Label(s.B, "MIDNIGHT", "#f72585", 36);
  s.ring = el("g", {}, s.B); for (let h = 0; h < 24; h++) { const an = Math.PI - h * Math.PI / 12; el("path", {d: `M${400 * Math.cos(an)} ${400 * Math.sin(an)} L${(h % 6 ? 418 : 436) * Math.cos(an)} ${(h % 6 ? 418 : 436) * Math.sin(an)}`, stroke: "#fff", "stroke-width": h % 6 ? 4 : 8}, s.ring); }
  s.c24 = chip(s.B, "🔄 1 SPIN = 24 HOURS", "#7b2cbf", {fs: 54}); s.c25 = chip(s.B, "25 DECEMBER", "#ffb703", {fs: 46, ink: INK});
  s.run = t => { const a = (w, f) => xW("spin1", w, f), t0 = SC.spin.t0, tB = a("earth", .3) - .2; xVis(s.A, t < tB); xVis(s.B, t >= tB);
    tf(s.sunA, "translate(140 480)"); s.sunA.run(t); s.e.at(1000, 480, -40 + (t - t0) * 60, 0); s.rA.run(t, 310, 1000, 480, 330); tf(s.clk, "translate(1560 800)"); s.clk.set((t - t0) * 4, ((t - t0) * 240) % 60);
    popAt(s.q, 810, 70, t, a("who", .2) - .1);
    // B: from above the North Pole (Sun on the left: noon at the left, midnight at the right). The Earth turns anticlockwise.
    const L0 = 160 - (t - tB) * 70; s.gl.view(L0, 90); tf(s.gl, "translate(1000 500)"); tf(s.nt, "translate(1000 500)"); tf(s.ring, "translate(1000 500)"); tf(s.sunB, "translate(200 500)"); s.sunB.run(t);
    tf(s.mid, "translate(1000 500)"); popAt(s.midL, 1460, 450, t, a("day", .8)); op(s.mid, ramp(t, a("new", .8) - .2, a("new", .8)));
    // the 25 December part: from Kiritimati's meridian (where the day started) westwards to the midnight line (lon at the right = L0 + 90)
    const tS = a("sweeps", .85) - .3, sweep = clamp((t - tS) / 1.6), lonK = -157.4; let d = "";
    if (sweep > 0) { const mlon = L0 + 90, span = ((lonK - mlon) % 360 + 360) % 360, w = Math.min(span, 360 * sweep * .5); d = "M0 0"; for (let k = 0; k <= 24; k++) { const q = s.gl.P(lonK - w * k / 24, 0); d += ` L${q[0].toFixed(1)} ${q[1].toFixed(1)}`; } d += " Z"; }
    set(s.day, "d", d); popAt(s.c24, 810, 70, t, a("spins", .4)); op(s.c24, on(t, a("spins", .4), tS + .3)); popAt(s.c25, 810, 70, t, tS + .3); };
  return s; })();

/* ======================================================================================================================
   KIRIBATI (spin2, spin3): A the real globe turns to Kiritimati in the middle of the Pacific, pinned "Kiritimati, Kiribati": "FIRST!" ->
   B on "on the island" a night atoll, a clock at midnight: "12:00 AM · 25 DEC"; on "Its name" a card "KIRITIMATI = CHRISTMAS" -> C on
   "Singapore" the timeline of who gets Christmas Day: Kiritimati 0 h, Singapore +6 h, New York +19 h, each popping on its word -> D on
   "One of the last" the globe at American Samoa, pinned -> E on "twenty-five" the timeline again with American Samoa +25 h. */
S.kiribati = (() => { const s = scene("kiribati", "#03045e", "#240046"), st = xWhole(s);
  s.A = el("g", {}, st); bSpace(s.A, 47, "#023e8a", "#03045e"); s.gl = g19Globe(s.A, 380); s.pK = s.gl.pin(-157.4, 1.87, "#ffd60a", "Kiritimati, Kiribati", {dy: -110}); s.first = xWord(s.A, "FIRST!", "#ffd60a", 120);
  s.B = el("g", {}, st); dB(s.B, "#023e8a", "#0096c7"); seed = 49; for (let i = 0; i < 60; i++) el("circle", {cx: -150 + rnd() * 1920, cy: -60 + rnd() * 560, r: 1 + rnd() * 3, fill: "#fff", opacity: .4 + rnd() * .5}, s.B);
  el("rect", {x: -700, y: 560, width: 3300, height: 800, fill: "#0b4f8a"}, s.B); s.at = dAtoll(s.B); tf(s.at, "translate(810 740)"); s.ck = dClock(s.B, 120); s.cB = chip(s.B, "🕛 12:00 AM · 25 DEC", "#3a0ca3", {fs: 54});
  s.nm = el("g", {}, s.B); el("rect", xA({x: -470, y: -90, width: 940, height: 180, rx: 40, fill: "#ffd166", "stroke-width": 8, filter: "url(#sh)"}), s.nm); xT(s.nm, 0, 30, "KIRITIMATI = CHRISTMAS", 76, INK, {class: ""});
  const tl = p => { const g = el("g", {}, p); dB(g, "#fff3b0", "#ffd6a5"); if (SHORT) el("rect", {x: -3000, y: -4000, width: 8000, height: 4004, fill: "#240046"}, g);   /* FIX 17 Dec (checker): the Short's white title stays on a dark ground */ el("path", {d: "M120 520 H1560", stroke: INK, "stroke-width": 14, "stroke-linecap": "round"}, g); el("path", {d: "M1540 490 L1600 520 L1540 550 Z", fill: INK}, g);
    xT(g, 840, 760, "hours after Kiritimati ➜", SHORT ? 62 : 44, "#6c757d", {class: ""}); return g; };
  const X = h => 160 + h * 54;
  s.C = el("g", {}, st); tl(s.C); s.cC = chip(s.C, "🎄 WHO GETS CHRISTMAS DAY FIRST?", "#d62828", {fs: SHORT ? 62 : 50});
  s.m = [["Kiritimati", "0 h", 0, "#ffb703", "🏝️"], ["Singapore", "+6 h", 6, "#2d6a4f", "🌴"], ["New York", "+19 h", 19, "#4361ee", "❄️"], ["American|Samoa", "+25 h", 25, "#7b2cbf", "🌙"]].map(([n, h, v, c, ic]) => oFirst(s.C, n, h, c, ic));
  s.D = el("g", {}, st); bSpace(s.D, 53, "#3c096c", "#03045e"); s.gD = g19Globe(s.D, 380); s.pS = s.gD.pin(-170.7, -14.28, "#7b2cbf", "American Samoa", {dy: 110}); s.last = chip(s.D, "🌙 ONE OF THE LAST", "#7b2cbf", {fs: 54});
  s.run = t => { const a = (w, f) => xW("spin2", w, f), b = (w, f) => xW("spin3", w, f), t0 = SC.kiribati.t0, tB = a("on", .4) - .1, tC = a("singapore", .6) - .15, tD = xSeg("spin3").t0 - .1, tE = b("twenty-five", .55) - .15;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD) || t >= tE); xVis(s.D, xIn(t, tD, tE));
    const k = ease(ramp(t, t0 - .4, t0 + 1.2)); s.gl.view(lerp(150, -157.4 + 360, k) - (k > .999 ? 0 : 0), lerp(10, 2, k)); tf(s.gl, `translate(810 500) scale(${lerp(1, 1.12, ramp(t, t0, tB))})`);
    tf(s.gl, `translate(810 ${lerp(500, 600, ease(ramp(t, t0, t0 + 1.2)))}) scale(${lerp(1, 1.55, ease(ramp(t, t0, t0 + 1.2)))})`); s.gl.pinRun(s.pK, t, a("kiribati", .3)); xWordRun(s.first, 1440, 620, t, a("first", .3), 2.5, -10);
    tf(s.ck, "translate(1500 520)"); s.ck.set(12, lerp(-5, 0, ramp(t, tB, tB + 1)) + Math.floor(Math.max(0, t - tB - 1) * 2) * .1);   /* FIX: the minute hand keeps ticking past midnight */ popAt(s.cB, 810, 70, t, tB + .2); popAt(s.nm, 810, 300, t, a("name", .6));
    s.m.forEach((g, i) => { const w = [null, a("six", .65), a("nineteen", .85), b("twenty-five", .55)][i]; const ta = i === 0 ? tC + .1 : w; popAt(g, X([0, 6, 19, 25][i]) + (i === 3 ? 0 : 0), 520, t, ta); });
    popAt(s.cC, 810, 70, t, tC + .1);
    s.gD.view(lerp(-140, -170.7, ease(ramp(t, tD - .2, tD + 1))), -10); tf(s.gD, "translate(810 500)"); s.gD.pinRun(s.pS, t, b("samoa", .35)); popAt(s.last, 810, 70, t, tD + .2); };
  return s; })();

/* ======================================================================================================================
   TURN (momo4, turn): Momo's close-up -> A the three Christmases side by side, the buddies cheering: "YOU ALL WERE RIGHT!" -> B on "Same
   date" left: the tilted Earth "SAME DATE, DIFFERENT WEATHER: THE TILT" -> on "Different times" right: the spinning Earth "DIFFERENT
   TIMES: THE SPIN". */
S.turn = (() => { const s = scene("turn", "#3a0ca3", "#7209b7"), st = xWhole(s);
  s.cuM = xCU(st, "momo", "#3a0ca3", "#7209b7", d => { s.qm = xT(d, 1300, 560, "?", 260, "#ffd60a"); });
  s.A = el("g", {}, st); s.pan = cPanels(s.A); s.right = chip(s.A, "🎉 YOU ALL WERE RIGHT!", "#f72585", {fs: 60});
  s.B = el("g", {}, st); dB(s.B, "#1b1b3a", "#3c096c"); s.L = el("g", {}, s.B); xBg(xClip(s.L, ["rect", {x: -700, y: -900, width: 1510, height: 3000}]), "#3a86ff");
  s.sunL = dSun(s.L, 70); s.eL = cTilt(s.L, 220); s.tL = el("g", {}, s.L); xT(s.tL, 0, 0, "Same date,", 56, "#fff"); xT(s.tL, 0, 70, "different weather:", 56, "#fff"); xT(s.tL, 0, 160, "THE TILT", 84, "#ffd60a");
  s.R = el("g", {}, s.B); xBg(xClip(s.R, ["rect", {x: 810, y: -900, width: 1900, height: 3000}]), "#7b2cbf"); s.eR = g19Globe(s.R, 220); s.tR = el("g", {}, s.R);
  xT(s.tR, 0, 0, "Different times:", 56, "#fff"); xT(s.tR, 0, 160, "THE SPIN", 84, "#ffd60a"); s.arr = el("path", {d: "M-250 -40 A250 250 0 0 0 250 -40", fill: "none", stroke: "#ffd60a", "stroke-width": 12, "marker-end": ""}, s.R);
  s.run = t => { const a = (w, f) => xW("turn", w, f), tA = xSeg("turn").t0 - .1, tB = a("same", .25) - .1, tR = a("different#2", .65) - .1;
    if (xCUrun(s.cuM, "momo4", t)) tf(s.qm, `translate(0 ${10 * Math.sin(t * 3)})`);
    xVis(s.A, xIn(t, tA, tB)); xVis(s.B, t >= tB); s.pan.run(t); s.pan.P.forEach(P => tf(P, "translate(0 0)"));
    xShow(s.pan.bP, 170, 900, 330, "cheer", t); xShow(s.pan.bB, 810, 900, 330, "cheer", t); xShow(s.pan.bM, 1450, 900, 330, "cheer", t, {flip: true}); s.pan.dates.forEach((c, i) => popAt(c, [170, 810, 1248][i], 70, t, -10, i === 2 ? .9 : 1));   /* FIX: the third date sits left of the KEY WORDS shelf */
    popAt(s.right, 810, 480, t, tA + .2);
    tf(s.sunL, "translate(-40 330)"); s.sunL.run(t); s.eL.at(380, 330, (t - tB) * 30, 0); popAt(s.tL, 380, 700, t, a("tilt", .6) - .2);
    op(s.R, ramp(t, tR - .05, tR + .1)); s.eR.view(100 + (t - tR) * 90, 30); tf(s.eR, "translate(1240 330)"); tf(s.arr, `translate(1240 330)`); popAt(s.tR, 1240, 700, t, a("spin", .9) - .2); };
  return s; })();

/* ======================================================================================================================
   RECAP (tb): A "Textbook links!" with three books P3, P5, P6 -> B Primary 3 (on "In Primary Three"): the Earth turning by the Sun, day
   and night: "THE EARTH ROTATES ONCE EVERY 24 HOURS" -> C Primary 5: the closed circuit with its LED lit: "A CLOSED CIRCUIT LETS THE
   CURRENT FLOW" -> D Primary 6: the fir and the reindeer: "STRUCTURAL ADAPTATIONS HELP THEM COPE WITH THE COLD". */
S.recap = (() => { const s = scene("recap", "#caffbf", "#9bf6ff"), st = xWhole(s);
  const bk = (p, txt, col) => { const g = el("g", {}, p); el("rect", xA({x: -150, y: -110, width: 300, height: 220, rx: 18, fill: col, "stroke-width": 7}), g); el("rect", {x: -150, y: -110, width: 34, height: 220, fill: "#000", opacity: .2}, g); xT(g, 16, 22, txt, 64, "#fff"); return g; };
  const line = (p, l1, l2, col) => { const g = el("g", {}, p); el("rect", xA({x: -720, y: -100, width: 1440, height: 200, rx: 30, fill: "#fff", "stroke-width": 7}), g); xT(g, 0, -14, l1, 56, INK, {class: ""}); xT(g, 0, 62, l2, 52, col, {class: ""}); return g; };
  s.A = el("g", {}, st); dB(s.A, "#caffbf", "#9bf6ff"); s.tA = xT(s.A, 0, 0, "📚 Textbook links!", 96, "#3a0ca3", {class: ""}); s.bks = [["P3", "#e76f51"], ["P5", "#2a9d8f"], ["P6", "#7b2cbf"]].map(([x, c]) => bk(s.A, x, c));
  s.B = el("g", {}, st); dB(s.B, "#03045e", "#3a0ca3"); s.cB = chip(s.B, "PRIMARY 3", "#e76f51", {fs: 50}); s.sunB = dSun(s.B, 110); s.eB = cTilt(s.B, 240); s.rB = cRays(s.B, 5);
  s.dn = [g19Label(s.B, "☀️ day", INK, 44, "#ffd166"), g19Label(s.B, "🌙 night", "#fff", 44, "#3a0ca3")]; s.lB = line(s.B, "Day and night: the Earth rotates", "once every 24 hours", "#e76f51");
  s.C = el("g", {}, st); dB(s.C, "#d8f3dc", "#b7e4c7"); s.cC = chip(s.C, "PRIMARY 5", "#2a9d8f", {fs: 50});
  el("path", {d: "M500 236 V220 H1120 V560 H500 V530", fill: "none", stroke: INK, "stroke-width": 14, "stroke-linejoin": "round"}, s.C); s.bt = oBattery(s.C); tf(s.bt, "translate(500 390) scale(.7)");
  s.dC = []; for (let i = 0; i < 14; i++) s.dC.push(el("circle", {r: 10, fill: "#ffd60a", stroke: INK, "stroke-width": 3}, s.C));   /* FIX: the current moves (it was a still picture) */ s.swC = oSwitch(s.C); tf(s.swC, "translate(810 560) scale(.8)");
  s.ld = dLights(s.C, [[640, 220], [980, 220]], 5, {r: 20, wire: 1}); s.lC = line(s.C, "A closed circuit lets", "the current flow", "#2a9d8f");
  s.D = el("g", {}, st); dB(s.D, "#e0fbfc", "#caf0f8"); el("path", {d: "M-700 640 Q600 600 2600 650 V1300 H-700 Z", fill: "#fff", stroke: "#bcd4ee", "stroke-width": 6}, s.D);
  s.cD = chip(s.D, "PRIMARY 6", "#7b2cbf", {fs: 50}); s.fD = dFir(s.D, 420, {snow: true}); tf(s.fD, "translate(480 660)"); s.rD = dReindeer(s.D); tf(s.rD, "translate(1080 660) scale(.85)");
  seed = 31; s.spk = []; for (let i = 0; i < 12; i++) s.spk.push(el("path", {d: "M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z", fill: "#fff", transform: `translate(${480 + (rnd() - .5) * 360} ${660 - 60 - rnd() * 330})`, opacity: 0}, s.D));   /* FIX: snow sparkles on the fir */
  s.lD = line(s.D, "Structural adaptations help them", "cope with the cold", "#7b2cbf");
  s.run = t => { const a = (w, f) => xW("tb", w, f), t0 = SC.recap.t0, T1 = a("in", .2) - .1, T2 = a("in#2", .45) - .1, T3 = a("in#3", .7) - .1;
    xVis(s.A, t < T1); xVis(s.B, xIn(t, T1, T2)); xVis(s.C, xIn(t, T2, T3)); xVis(s.D, t >= T3);
    popAt(s.tA, 810, 260, t, t0 - .1); s.bks.forEach((b, i) => popAt(b, 400 + i * 410, 620, t, t0 + .3 + i * .25));
    popAt(s.cB, 810, 70, t, T1 + .1); tf(s.sunB, "translate(120 400)"); s.sunB.run(t); s.eB.at(1000, 400, (t - T1) * 40, 0); s.rB.run(t, 260, 1000, 400, 240);
    popAt(s.dn[0], 640, 400, t, a("day", .3)); popAt(s.dn[1], 1360, 400, t, a("night", .35)); popAt(s.lB, 810, 770, t, a("rotates", .4));
    popAt(s.cC, 810, 70, t, T2 + .1); const lit = ramp(t, a("closed", .6), a("closed", .6) + .3); s.ld.glow(lit); if (lit > .99) s.ld.run(t); popAt(s.lC, 810, 770, t, a("current", .6) - .2);
    { const per = 2 * (620 + 340); s.dC.forEach((d, i) => { let u = (((i / 14 + (t - T2) * .12) % 1) + 1) % 1 * per, x, y; if (u < 620) { x = 500 + u; y = 220; } else if ((u -= 620) < 340) { x = 1120; y = 220 + u; } else if ((u -= 340) < 620) { x = 1120 - u; y = 560; } else { u -= 620; x = 500; y = 560 - u; }
      set(d, "cx", x); set(d, "cy", y); op(d, lit * (x === 500 && y > 226 && y < 540 ? 0 : 1)); }); }
    popAt(s.cD, 810, 70, t, T3 + .1); /* FIX: the reindeer stands (its legs no longer swing on the spot, which looked like a moonwalk); it breathes and shifts its weight */
    tf(s.rD, `translate(${1080 + 4 * Math.sin(t * .9)} 660) scale(.85) translate(0 -150) scale(${1 + .01 * Math.sin(t * 2.4)}) translate(0 150)`);
    s.spk.forEach((e, i) => { const k = ((t * .6 + i * .29) % 1); op(e, k < .4 ? Math.sin(Math.PI * k / .4) : 0); e.setAttribute("transform", e.getAttribute("transform").replace(/ scale\([^)]*\)/, "") + ` scale(${.5 + .7 * Math.sin(Math.PI * Math.min(1, k / .4))})`); }); popAt(s.lD, 810, 790, t, a("structural", .75)); };
  return s; })();

/* ======================================================================================================================
   TRY THIS (try): A the series pupil in a dim room, a torch in hand: "TRY THIS WITH A GROWN-UP" -> B on "shine a torch" from above
   the table: straight down a round bright spot; on "slant" the torch tilts, the spot stretches long and dimmer; on "Trace" pencil lines
   go round both; on "Which" a big "?" and "bigger? dimmer?". */
S.try = (() => { const s = scene("try", "#22223b", "#4a4e69"), st = xWhole(s);
  s.A = el("g", {}, st); dB(s.A, "#22223b", "#4a4e69"); el("rect", {x: -700, y: 860, width: 3300, height: 400, fill: "#6d597a"}, s.A);
  s.ad = g19Person(s.A, {h: 520, col: "#2a9d8f", legs: "#264653", skin: "#c68642", hairCol: "#1b1b1b", face: 1});   /* FIX 17 Dec (checker): the grown-up beside the pupil */
  s.kA = xKidN(s.A);
  /* FIX 17 Dec (round 2, checker): the pupil really holds the torch: the near arm is raised from the shoulder and the fist closes round the
     handle. The torch and its beam ride on that arm (drawn under the hand), so they move with the pupil */
  tf(s.kA.armN, "translate(10 -300) rotate(-80)"); op(s.kA.finger, 0);
  s.tA = el("g", {transform: "translate(0 126) rotate(70) scale(.632) translate(170 0)"}); s.kA.armN.insertBefore(s.tA, s.kA.armN.firstChild);
  s.glA = el("path", {d: "M0 0 L1033 -267 L1033 267 Z", fill: "#ffe066", opacity: .6}, s.tA); dTorch(s.tA);
  { const fist = el("g", {}, s.kA.armN); el("circle", xA({cy: 126, r: 19, fill: "#f1c27d", "stroke-width": 5}), fist);
    [-8, 0, 8].forEach(dy => el("path", {d: `M-15 ${126 + dy} Q-4 ${122 + dy} 6 ${126 + dy}`, fill: "none", stroke: INK, "stroke-width": 3.5, "stroke-linecap": "round"}, fist));
    el("path", xA({d: "M10 112 Q24 116 20 130 Q14 132 10 126 Z", fill: "#f1c27d", "stroke-width": 4}), fist); }   // the thumb over the top of the handle
  s.cA = chip(s.A, "🔦 TRY THIS WITH A GROWN-UP", "#e63946", {fs: 50});
  s.B = el("g", {}, st); dB(s.B, "#2b2d42", "#3d405b"); el("rect", xA({x: 120, y: 260, width: 1380, height: 640, rx: 10, fill: "#f8f9fa", "stroke-width": 8}), s.B);
  s.p1 = el("g", {}, s.B); s.p2 = el("g", {}, s.B);
  const spot = (g, rx, ry, k) => { g.e = el("ellipse", {rx, ry, fill: "#fff3b0", stroke: "#ffb703", "stroke-width": 4, opacity: k}, g); g.tr = el("ellipse", {rx, ry, fill: "none", stroke: INK, "stroke-width": 6, "stroke-dasharray": "2000", "stroke-dashoffset": 2000}, g); g.L = 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2); };
  spot(s.p1, 150, 150, 1); spot(s.p2, 330, 150, .55); s.t1 = dTorch(s.B); s.t2 = dTorch(s.B);
  s.l1 = g19Label(s.B, "straight down", INK, 40); s.l2 = g19Label(s.B, "at a slant", INK, 40); s.qB = eQ(s.B, 200, "#ffd60a"); s.cB = chip(s.B, "Which is bigger, and dimmer?", "#3a0ca3", {fs: 50});
  s.run = t => { const a = (w, f) => xW("try", w, f), t0 = SC.try.t0, tB = a("shine", .3) - .1; xVis(s.A, t < tB); xVis(s.B, t >= tB);
    tf(s.ad, `translate(330 895) rotate(${(1.2 * Math.sin(t * 1.1)).toFixed(2)} 0 -260)`); tf(s.kA, "translate(600 895) scale(.95)"); xBodyLife(s.kA, t); op(s.glA, .55 + .1 * Math.sin(t * 3));   /* FIX 17 Dec (round 2): both stand higher, feet clear of the captions */ popAt(s.cA, 810, 90, t, t0 + .1);
    tf(s.p1, "translate(480 600)"); op(s.p1.e, ramp(t, a("down", .4), a("down", .4) + .3)); tf(s.t1, `translate(480 ${300}) rotate(90) scale(.7)`); op(s.t1, ramp(t, tB, tB + .2) * (1 - ramp(t, a("trace", .7), a("trace", .7) + .3) * .7));
    tf(s.p2, "translate(1120 600)"); op(s.p2.e, .55 * ramp(t, a("slant", .5), a("slant", .5) + .3)); tf(s.t2, `translate(${1120 - 260} ${330}) rotate(35) scale(.7)`); op(s.t2, ramp(t, a("then", .4), a("then", .4) + .2) * (1 - ramp(t, a("trace", .7), a("trace", .7) + .3) * .7));
    [s.p1, s.p2].forEach((g, i) => set(g.tr, "stroke-dashoffset", 2000 - g.L * ramp(t, a("trace", .7) + i * .4, a("trace", .7) + 1 + i * .4)));
    popAt(s.l1, 480, 830, t, a("down", .4) + .2); popAt(s.l2, 1120, 830, t, a("slant", .5) + .2); eQRun(s.qB, 810, 560, t, a("which", .85)); popAt(s.cB, 810, 70, t, a("which", .85) + .2); };
  return s; })();

/* ======================================================================================================================
   THINK ABOUT IT (think, EP28: New Year fireworks): A "Think about it!" over a night sky -> B on "New Year" the three buddies seen from
   behind on an HDB rooftop garden, looking up; FAR AWAY over the city, gentle firework bursts open on Heart's words, one per colour (red,
   green, gold, blue), then keep blooming softly (small, high, far from people; soft distant pops only, no bangs) -> C on "Where" the question
   big, "Where do the colours come from?", the bursts still blooming behind it, and on "Answer" the chip "Answer next time!". */
// a far-away firework burst: rays and sparks of one colour opening from a point, drifting down a little and fading (radius R)
function fwBurst(p, col, R = 130) { const g = el("g", {opacity: 0}, p); g.in = el("g", {}, g); const n = 22;
  el("circle", {r: R * .9, fill: col, opacity: .18, filter: "url(#blur)"}, g.in);
  for (let i = 0; i < n; i++) { const q = i * 2 * Math.PI / n; el("path", {d: `M${Math.cos(q) * R * .25} ${Math.sin(q) * R * .25} L${Math.cos(q) * R * .85} ${Math.sin(q) * R * .85}`, stroke: col, "stroke-width": 6, "stroke-linecap": "round", opacity: .85}, g.in);
    el("circle", {cx: Math.cos(q) * R, cy: Math.sin(q) * R, r: 7, fill: "#fff"}, g.in); el("circle", {cx: Math.cos(q) * R, cy: Math.sin(q) * R, r: 5, fill: col}, g.in); }
  g.trail = el("path", {stroke: "#fff3b0", "stroke-width": 4, "stroke-linecap": "round", opacity: 0}, p);
  // run(t, x, y, ts): the shell rises for .5 s from below, bursts at ts, opens and fades over 1.8 s
  g.run = (t, x, y, ts) => { const u = (t - ts) / 1.8, r = (t - ts + .5) / .5;
    if (r > 0 && r < 1) { set(g.trail, "d", `M${x} ${y + 260 * (1 - r) + 60} L${x} ${y + 260 * (1 - r)}`); op(g.trail, .8); } else op(g.trail, 0);
    if (u < 0 || u > 1) { op(g, 0); return; } const k = 1 - Math.pow(1 - clamp(u * 2.2), 3);
    tf(g, `translate(${x} ${y + 40 * u})`); tf(g.in, `scale(${.2 + .8 * k})`); op(g, 1 - ramp(u, .5, 1)); };
  return g; }
S.think = (() => { const s = scene("think", "#03045e", "#240046"), st = xWhole(s);
  const sky = (p, sd, c1 = "#03045e", c2 = "#3c096c") => { dB(p, c1, c2); seed = sd; for (let i = 0; i < 90; i++) el("circle", {cx: -150 + rnd() * 1920, cy: -60 + rnd() * 900, r: .8 + rnd() * 2.6, fill: "#fff", opacity: .3 + rnd() * .6}, p); };
  const COL = [["red", "#ff4d6d"], ["green", "#70e000"], ["gold", "#ffd60a"], ["blue", "#4cc9f0"]];
  s.A = el("g", {}, st); sky(s.A, 71, "#9d4edd", "#5a189a"); s.title = xT(s.A, 0, 0, "🤔 Think about it!", 100, "#ffe14d");
  s.B = el("g", {}, st); sky(s.B, 73); s.fwB = COL.map(([w, c]) => fwBurst(s.B, c, 120)); s.city = e28Skyline(s.B, 1, [[60, 120, 260], [200, 90, 340], [310, 140, 220], [1180, 110, 300], [1310, 150, 380], [1480, 120, 250]], "#3c096c"); tf(s.city, "translate(0 880)");
  eBlocks(s.B, 1000, {night: true, list: [[-150, 300, 260], [1500, 300, 300]]}); el("rect", {x: -700, y: 880, width: 3300, height: 400, fill: "#344e41"}, s.B);
  s.bud = ["pip", "momo", "basil"].map(w => xBud(s.B, w)); s.yB = chip(s.B, "🎆 Happy New Year!", "#7209b7", {fs: 46});
  s.lab = COL.map(([w, c]) => { const g = el("g", {}, s.B); xT(g, 0, 0, w.toUpperCase(), 54, c); return g; });
  s.C = el("g", {}, st); sky(s.C, 79, "#240046", "#5a189a"); s.fwC = COL.map(([w, c]) => fwBurst(s.C, c, 110)); s.qq = el("g", {}, s.C); xT(s.qq, 0, 0, "Where do the colours", 104, "#fff"); xT(s.qq, 0, 130, "come from?", 104, "#ffe14d");
  s.nx = chip(s.C, "Answer next time!", "#f72585", {fs: 60}); s.qC = eQ(s.C, 200, "#fff");
  const PB = [[330, 320], [640, 250], [940, 330], [1220, 260]], PC = [[200, 170], [1120, 150], [300, 700], [1300, 700]];
  s.run = t => { const a = (w, f) => xW("think", w, f), t0 = SC.think.t0, tB = a("new", .2) - .15, tC = a("where", .65) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC); popAt(s.title, 810, 480, t, t0 - .2);
    // each colour bursts on its word, then blooms again every 2.6 s (a gentle show, far away)
    const T = COL.map(([w], i) => a(w, .3 + .12 * i) - .1), every = (ts, i) => { const k = Math.floor((t - ts + .5) / 2.6); return t < ts - .5 ? ts : ts + Math.max(0, k) * 2.6; };
    s.fwB.forEach((g, i) => g.run(t, PB[i][0], PB[i][1], every(T[i], i)));
    s.lab.forEach((g, i) => { popAt(g, PB[i][0], PB[i][1] + 175, t, T[i] + .1); op(g, ramp(t, T[i] + .05, T[i] + .2) * (1 - ramp(t, T[i] + 1.6, T[i] + 2))); });
    s.bud.forEach((b, i) => xShow(b, 500 + i * 310, 980, 330, "back", t)); popAt(s.yB, 810, 70, t, tB + .15);
    s.fwC.forEach((g, i) => g.run(t, PC[i][0], PC[i][1], every(tC + .2 + i * .55, i)));
    tf(s.qq, `translate(810 ${400}) scale(${Math.max(0, pop(t, tC - .05)) * (1 + .03 * Math.sin(t * 2))})`); popAt(s.nx, 810, 820, t, a("answer", .85) - .05); eQRun(s.qC, 1480, 420, t, tC + .5); };
  return s; })();

/* ======================================================================================================================
   CLOSE (close): A "So remember!" over the three Christmases -> on "same date" the stamp SAME DATE EVERYWHERE -> B on "The Earth's tilt"
   the card of three rows popping on Heart's words; the whole background behind the card changes with each row (blue: the tilt, purple:
   the spin, orange: warm all year near the equator), a picture beside each. */
S.close = (() => { const s = scene("close", "#2b3a67", "#1c2541"), st = xWhole(s), CL = CFG.close || {rows: []};
  s.A = el("g", {}, st); s.pan = cPanels(s.A); s.rem = chip(s.A, "🧠 So remember!", "#3a0ca3", {fs: 64}); s.same = xRubber(s.A, "SAME DATE EVERYWHERE", "#d62828", 72);
  s.bgs = ["#3a86ff", "#7b2cbf", "#e85d04"].map(c => { const g = el("g", {}, st); dB(g, c, mix(c, "#000000", .35)); return g; });
  s.C = el("g", {}, st); el("rect", xA({x: -100, y: 170, width: 1260, height: 660, rx: 50, fill: "#fffaf0", "stroke-width": 9}), s.C);
  s.rows = CL.rows.map(r => { const g = el("g", {}, s.C); el("circle", xA({r: 70, fill: r[4]}), g); emo(g, 0, 0, 80, r[0]); xT(g, 100, 22, r[1], Math.min(66, 1000 / (r[1].length * .55)), r[4], {class: "", "text-anchor": "start"}); g.w = r[2]; return g; });
  s.pic = el("g", {}, st); s.pT = cTilt(s.pic, 190); s.pS = g19Globe(s.pic, 190); s.pE = el("g", {}, s.pic); const sE = dSun(s.pE, 90); s.sE = sE;
  s.run = t => { const a = (w, f) => xW("close", w, f), t0 = SC.close.t0, tB = a("the", .2) - .1, T = s.rows.map((g, i) => a(g.w, .3 + .25 * i) - .1);
    xVis(s.A, t < tB); [0, 1, 2].forEach(i => xVis(s.bgs[i], t >= tB && (i === 2 ? t >= T[2] : xIn(t, i ? T[1] : tB, i ? T[2] : T[1])))); xVis(s.C, t >= tB); xVis(s.pic, t >= tB);
    s.pan.run(t); s.pan.P.forEach(P => tf(P, "translate(0 0)")); xShow(s.pan.bP, 170, 900, 330, "sit", t); xShow(s.pan.bB, 810, 900, 330, "sit", t); xShow(s.pan.bM, 1450, 900, 330, "sit", t, {flip: true});
    s.pan.dates.forEach((c, i) => popAt(c, [170, 810, 1248][i], 70, t, -10, i === 2 ? .9 : 1));   /* FIX: the third date sits left of the KEY WORDS shelf */ popAt(s.rem, 810, 480, t, t0 + .05); op(s.rem, 1 - ramp(t, a("same", .45) - .1, a("same", .45) + .1)); xStampRun(s.same, 810, 480, t, a("same", .45) + .1, -6);
    s.rows.forEach((g, i) => popAt(g, 30, 300 + i * 210, t, i ? T[i] + .1 : Math.min(T[0] + .1, tB + .05)));   /* FIX: the first row lands with the card */
    const k = t < T[1] ? 0 : t < T[2] ? 1 : 2; xVis(s.pT, k === 0); xVis(s.pS, k === 1); xVis(s.pE, k === 2);
    s.pT.at(1450, 500, (t - tB) * 30, 0); s.pS.view(100 - (t - T[1]) * 90, 60); tf(s.pS, "translate(1450 500)"); tf(s.pE, "translate(1450 500)"); s.sE.run(t); };
  return s; })();

/* Shorts: "Watch the full episode": the real globe turning, the three buddies, the episode card */
S.watchS = (() => { const s = scene("watchS", "#240046", "#7b2cbf"), st = xWhole(s);
  dB(st, "#240046", "#7b2cbf"); s.rays = el("g", {opacity: .14}, st); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; el("path", {d: `M0 0 L${1900 * Math.cos(a)} ${1900 * Math.sin(a)} L${1900 * Math.cos(a + .14)} ${1900 * Math.sin(a + .14)} Z`, fill: "#fff"}, s.rays); }
  s.gl = g19Globe(st, 250); s.lt = dLights(st, [[300, 120], [560, 180], [810, 140], [1060, 180], [1320, 120]], 14, {r: 13}); s.bd = ["pip", "momo", "basil"].map(w => xBud(st, w)); s.c = chip(st, "▶ TheOneApp, Explored · EP 25", "#f72585", {fs: 52});
  s.run = t => { const t0 = SC.watchS.t0; tf(s.rays, `translate(810 360) rotate(${t * 8})`); s.gl.view(103.8 - (t - t0) * 30, 15); tf(s.gl, `translate(810 380) scale(${Math.max(0, pop(t, t0 - .1))})`); s.lt.run(t);
    s.bd.forEach((b, i) => xShow(b, 470 + i * 340, 900, 330, ["pointing", "cheer", "waving"][i], t, {flip: i === 2})); popAt(s.c, 810, 990, t, t0 + .2); };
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

/* where each scene sits in a Short (1080 x 1920): the scene point (cx, cy) goes to the box centre at scale k */
Object.assign(xFIT, {povDive: [810, 480, .95], povSpace: [810, 480, .95], povSG: [810, 480, .9], povHop: [810, 500, .95], povNY: [810, 430, .9], povSYD: [810, 480, .9],
  tilt: [810, 600, .95], spin: [900, 500, .8], kiribati: [870, 480, .95], watchS: [810, 480, .9], subx: [810, 330, .74]});

/* FIX (teacher, 12 Dec 2026): every chip keeps 40 px or more from the frame edge. The engine parks the key-word shelf flush at x 1880 (the
   pill outline reaches 1882); this nudges every parked pill 12 px further in (right edge 1868, outline 1870: a 50 px margin). It runs
   just after the engine's own fonts-ready pass that measures the pills. */
document.fonts.ready.then(() => Promise.resolve().then(() => { if (typeof KW !== "undefined") KW.forEach(K => { K.sw += 24; }); }));
