/* ep27erp/pov.js: TheOneApp, Explored EP27, the BE THE THING journey. You are A TINY RADIO MESSAGE, sent by the antenna of an ERP gantry
   over a Singapore expressway. You spread out as an arc (drawn so you can see it: radio waves are invisible, an EXTRA idea), travel as fast
   as light, reach the family car, and the small unit near the windscreen catches you with its antenna. Inside, current flows through a closed
   circuit with the car's battery as the energy source; the unit answers with a new radio message, its own number; the charge is paid from a
   card in the unit or the family's account: BEEP! The car never slowed down. Spark Zap in (the shrink) and POP back to the back seat.
   Natural sound only, no music. Rule 3: the car glides at a steady speed, the children buckled in the back; the zap is warm yellow bolts
   and a ring (no white flash). Every frame depends only on t. */

const pTag = p => xYouTag(p, "You: a tiny radio message 📡");
const pId = (a, b) => xSeg(a) ? a : b;                      // a Short can use a cut line with its own id (j1 -> j1s)
// a jagged ring (the Spark Zap reveal): g.run(r, o) draws it at radius r with a crackle that moves with t
function pJag(p, col = "#ffd60a") { const g = nG(p); g.e = el("path", {fill: "none", stroke: col, "stroke-width": 26, "stroke-linejoin": "round"}, g); g.i = el("path", {fill: "none", stroke: "#fff8d6", "stroke-width": 9, "stroke-linejoin": "round"}, g);
  seed = 21; g.o = []; for (let k = 0; k < 28; k++) g.o.push(rnd());
  g.run = (r, t, o = 1) => { let d = ""; for (let k = 0; k <= 28; k++) { const a = k / 28 * Math.PI * 2, rr = r * (1 + (k % 2 ? .1 : -.06) + .08 * Math.sin(t * 23 + g.o[k % 28] * 9)); d += (k ? "L" : "M") + (Math.cos(a) * rr).toFixed(0) + " " + (Math.sin(a) * rr).toFixed(0); }
    set(g.e, "d", d + "Z"); set(g.i, "d", d + "Z"); op(g, o); }; return g; }
// the "you" arc in the middle of a first-person shot: a big glowing arc just in front of the camera, breathing
function pYou(p, col = K27.wave) { const g = nG(p); [[300, 60, .18], [300, 26, .9], [230, 14, .6]].forEach(([r, w, o]) => el("path", {d: `M${-r * .9} ${-r * .44} A${r} ${r} 0 0 0 ${r * .9} ${-r * .44}`, transform: "rotate(180)", fill: "none", stroke: col, "stroke-width": w, opacity: o, "stroke-linecap": "round"}, g)); return g; }
const pZapWord = p => xWord(p, "ZAP!", "#ffd60a", 140);

/* ======================================================================================================================
   1. povDive (j0, silent): OUTSIDE: the gantry from below against the evening sky; the camera rushes up at one antenna box -> Spark Zap:
   warm bolts and a jagged ring, "ZAP!" -> inside the antenna: copper coils rush past; the tag "You: a tiny radio message 📡". */
S.povDive = (() => { const s = scene("povDive", "#3d3b8e", "#f9a26c"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); kSky(s.camA, 1200); s.gan = kGantryF(s.camA, 1700, 700, 3); tf(s.gan, "translate(810 1120)");
  s.bolts = [[-260, -200, 4], [280, -160, 5], [-220, 240, 6], [260, 220, 7]].map(([dx, dy, sd]) => g19Bolt(s.A, dx, dy, sd, .5)); s.jag = pJag(s.A); s.zap = pZapWord(s.A);
  s.B = nG(st); xBg(s.B, xGrad([[0, "#1b1b3a"], [1, "#3c096c"]], "radialGradient", {cx: .5, cy: .5, r: .7})); s.coils = tunnelG(s.B, 9, e => el("circle", {r: 300, fill: "none", stroke: K27.copper, "stroke-width": 22, opacity: .85}, e)); s.you = pYou(s.B);
  s.tag = pTag(st);
  s.run = t => { const t0 = SC.povDive.t0, d = SC.povDive.t1 - t0, k = clamp((t - t0) / d), tz = t0 + d * .5;
    xVis(s.A, k < .62); xVis(s.B, k >= .62);
    const A0 = [810 - 567 - 60, 1120 - 700 + 76]; const ka = ease(clamp(k / .55)); tf(s.camA, `translate(810 480) scale(${1 + 6 * ka * ka}) translate(${-lerp(810, A0[0], ka)} ${-lerp(560, A0[1], ka)})`);
    s.bolts.forEach((b, i) => { tf(b, `translate(810 480) rotate(${i * 7})`); b.show(xIn(t, tz - .05 + i * .03, tz + .35) ? 1 : 0); }); s.jag.run(60 + 900 * ease(ramp(t, tz, tz + .6)), t, on(t, tz, tz + .7, .1)); tf(s.jag, "translate(810 480)");
    xWordRun(s.zap, 810, 300, t, tz, .9); runTunnel(s.coils, (t - t0) * .9); tf(s.you, `translate(810 ${560 + 10 * Math.sin(t * 3)}) scale(${Math.max(0, pop(t, t0 + d * .66))})`);
    popAt(s.tag, 810, 70, t, t0 + d * .7); };
  return s; })();

/* ======================================================================================================================
   2. povLaunch (j1): FIRST PERSON: we burst out of the antenna as a widening arc; far below, the road and car roofs, coming closer ->
   on "Here's an extra idea" the card "EXTRA IDEA · we draw radio waves so you can see them": our arc turns to a faint dotted outline (in real
   life you can't see it) -> on "as fast as light" two streaks race side by side, "radio waves" and "light", neck and neck. */
S.povLaunch = (() => { const s = scene("povLaunch", "#3d3b8e", "#f9a26c"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); el("rect", {x: -700, y: -900, width: 3300, height: 3000, fill: "#6a994e"}, s.camA); el("rect", {x: 300, y: -900, width: 1020, height: 3000, fill: K27.road}, s.camA);
  [300, 1320].forEach(x => el("rect", {x: x - 10, y: -900, width: 20, height: 3000, fill: "#f4d35e"}, s.camA)); s.dash = nG(s.camA); [640, 980].forEach(x => { for (let i = 0; i < 30; i++) el("rect", {x: x - 8, y: -900 + i * 120, width: 16, height: 70, fill: K27.lane}, s.dash); });
  s.roofs = [[470, 200, "#e63946"], [810, -200, "#4361ee"], [1150, 420, "#2a9d8f"], [470, -500, "#f4a261"], [1150, -300, "#9b5de5"]].map(([x, y, c]) => { const r = kCarTop(s.camA, c); r.x = x; r.y = y; return r; });
  for (let i = 0; i < 8; i++) { const tr = nG(s.camA, {transform: `translate(${i % 2 ? 160 : 1460} ${-700 + i * 260})`}); el("circle", {r: 90, fill: "#2d6a4f", stroke: INK, "stroke-width": 5}, tr); }
  s.youA = nG(s.A); s.rings = [0, 1, 2].map(() => el("path", {fill: "none", stroke: K27.wave, "stroke-linecap": "round"}, s.youA)); s.dots = el("path", {fill: "none", stroke: "#fff", "stroke-width": 6, "stroke-dasharray": "4 22", "stroke-linecap": "round", opacity: 0}, s.youA);
  s.card = eNote(s.A, ["EXTRA IDEA", "we draw radio waves so you can see them"], "#7209b7", 52); s.eye = chip(s.A, "in real life: invisible", "#1b1b3a", {fs: 40});
  s.C = nG(st); eBg(s.C, "#03045e", "#0077b6"); s.race = [["radio waves", K27.wave, 330], ["light", "#fff", 630]].map(([n, c, y]) => { const g = nG(s.C); g.tr = el("rect", {x: -1800, y: -20, width: 1800, height: 40, rx: 20, fill: c, opacity: .45}, g); el("circle", {r: 46, fill: c, stroke: INK, "stroke-width": 6}, g); g.l = g19Label(g, n, INK, 44); tf(g.l, "translate(-150 -80)"); g.y = y; return g; });
  s.fast = chip(s.C, "as fast as light!", "#f72585", {fs: 60});
  s.tag = pTag(st);
  s.run = t => { const id = pId("j1", "j1s"), a = (w, f) => xW(id, w, f), t0 = SC.povLaunch.t0, tB = a("here's", .3) - .1, tC = xHas(id, "as") ? a("as", .65) - .1 : 1e9;
    xVis(s.A, t < tC); xVis(s.C, t >= tC);
    // falling towards the road: the view zooms in slowly and the cars drive on
    const kz = clamp((t - t0) / 9); tf(s.camA, `translate(810 480) scale(${.55 + .5 * kz}) translate(-810 -480)`); tf(s.dash, `translate(0 ${(t * 140) % 120})`);
    s.roofs.forEach((r, i) => tf(r, `translate(${r.x} ${((r.y - (t - t0) * 90 + 1400) % 2200) - 900})`));
    const vis = 1 - ramp(t, a("invisible", .3), a("invisible", .3) + .6);
    s.rings.forEach((r, i) => { const R = 340 + 60 * i + 40 * Math.sin(t * 3 - i), d = `M${810 - R} ${520 + R * .2} A${R} ${R * .7} 0 0 1 ${810 + R} ${520 + R * .2}`; set(r, "d", d); set(r, "stroke-width", [60, 24, 12][i]); op(r, [.25, .95, .6][i] * Math.max(.15, vis)); });
    const R = 364; set(s.dots, "d", `M${810 - R} ${520 + R * .2} A${R} ${R * .7} 0 0 1 ${810 + R} ${520 + R * .2}`); op(s.dots, 1 - vis);
    popAt(s.card, 810, 820, t, tB + .1, .9); popAt(s.eye, 810, 960, t, a("invisible", .4)); op(s.eye, t > tB ? 1 : 0);
    s.race.forEach((g, i) => { const x = 300 + ((t - tC) * 900) % 1500; tf(g, `translate(${x} ${g.y})`); }); popAt(s.fast, 810, 860, t, a("light", .3));
    popAt(s.tag, 810, 70, t, t0 - .1); op(s.tag, t < tC ? 1 : 0); };
  return s; })();

/* ======================================================================================================================
   3. povRush (j2 silent, j3): FIRST PERSON: the family car's windscreen rushes up; the small unit behind the glass looms -> on "A small
   unit" CLOSE: inside the unit, a small metal antenna glows as it catches us; labels "antenna" and "a metal part: sends and receives"
   (EXTRA IDEA tag). */
S.povRush = (() => { const s = scene("povRush", "#3d3b8e", "#f9a26c"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); kSky(s.camA, 900); el("rect", {x: -700, y: 900, width: 3300, height: 900, fill: K27.road}, s.camA); s.car = kCarFront(s.camA, K27.car, "none"); tf(s.car, "translate(810 1060) scale(2.2)");
  s.unA = nG(s.camA); tf(s.unA, `translate(810 ${1060 - 250 * 2.2}) scale(.5)`); el("rect", xA({x: -60, y: -26, width: 120, height: 52, rx: 10, fill: "#212529", "stroke-width": 5}), s.unA); el("circle", {cx: 36, cy: 0, r: 9, fill: "#38b000"}, s.unA);
  s.youA = pYou(s.A); s.whoosh = el("g", {}, s.A); for (let i = 0; i < 10; i++) el("path", {d: `M${810 + Math.cos(i * .63) * 600} ${480 + Math.sin(i * .63) * 420} L${810 + Math.cos(i * .63) * 900} ${480 + Math.sin(i * .63) * 640}`, stroke: "#fff", "stroke-width": 8, opacity: .45, "stroke-linecap": "round"}, s.whoosh);
  s.B = nG(st); s.camB = nG(s.B); eBg(s.camB, "#1b263b", "#415a77"); s.bd = kBoard(s.camB, 1500, 800); tf(s.bd, "translate(810 560)");
  s.ant = nG(s.camB, {transform: "translate(810 330)"}); s.antGlow = el("rect", {x: -470, y: -80, width: 940, height: 160, rx: 70, fill: K27.wave, opacity: 0, filter: "url(#blur)"}, s.ant);
  el("path", xA({d: "M-420 0 h60 v-50 h80 v100 h80 v-100 h80 v100 h80 v-100 h80 v100 h80 v-100 h80 v50 h60", fill: "none", stroke: INK, "stroke-width": 26}), s.ant); s.antM = el("path", {d: "M-420 0 h60 v-50 h80 v100 h80 v-100 h80 v100 h80 v-100 h80 v100 h80 v-100 h80 v50 h60", fill: "none", stroke: "#ced4da", "stroke-width": 14, "stroke-linejoin": "round"}, s.ant);
  s.inArc = kArc(s.camB, K27.wave, 80); s.lAnt = pLab(s.camB, 140, 230, "antenna", "#7b2cbf", 50); s.lSR = eNote(s.B, ["a metal part", "sends and receives radio waves"], "#7b2cbf", 46); s.ex = chip(s.B, "EXTRA IDEA", "#7209b7", {fs: 36});
  s.tag = pTag(st);
  s.run = t => { const a = (w, f) => xW("j3", w, f), t0 = SC.povRush.t0, tB = a("a", .4) - .1, tc = a("catches", .4);
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    // the windscreen rushes up: zoom in on the unit behind the glass
    const kz = ease(clamp((t - t0) / Math.max(1, tB - t0))), U = [810, 1060 - 250 * 2.2]; tf(s.camA, `translate(810 480) scale(${1 + 3.5 * kz * kz}) translate(${-810} ${-lerp(560, U[1], kz)})`);
    tf(s.youA, `translate(810 ${640}) scale(${.8 + .1 * Math.sin(t * 4)})`); op(s.youA, 1 - ramp(kz, .7, 1)); op(s.whoosh, (1 - kz) * .9); tf(s.whoosh, `translate(810 480) scale(${1 + ((t * 2) % 1) * .2}) translate(-810 -480)`);
    // B: the antenna catches us and glows
    const ka = clamp((t - tB) / Math.max(.5, tc - tB)); s.inArc.at([810, 1100], [810, 380], ka, 1.2); op(s.inArc, t < tc + .1 ? 1 : 0);
    op(s.antGlow, .9 * on(t, tc, SC.povRush.t1 + 1, .3)); set(s.antM, "stroke", t > tc ? "#ffe066" : "#ced4da");
    pLabRun(s.lAnt, 810 + 380, 330 + 30, t, a("antenna", .3)); popAt(s.lSR, 810, SHORT ? 880 : 860, t, a("metal", .3), SHORT ? 1.4 : .95); popAt(s.ex, SHORT ? 810 : 240, SHORT ? 180 : 160, t, a("antenna", .3), SHORT ? 1.5 : 1);   /* FIX: Short text >= 36 px; the note sits below the antenna */
    const tm = a("metal", .3); eCam(s.camB, t, SHORT ? [[tB, 810, 480, 1.08], [tm - .3, 810, 470, 1.12], [tm + .5, 990, 420, 1.22], [SC.povRush.t1, 990, 410, 1.26]] : [[tB, 810, 480, 1.08], [tm - .3, 810, 470, 1.12], [tm + .5, 960, 400, 1.45], [SC.povRush.t1, 960, 390, 1.5]]); popAt(s.tag, 810, 70, t, t0 - .1); };
  return s; })();

/* ======================================================================================================================
   4. povCircuit (j4 silent, j5): FIRST PERSON: we zip along a copper track on a green circuit board, chips looming past -> on "The energy"
   OUTSIDE CUT-AWAY: the car drawn see-through, the battery under the bonnet, a wire to the unit near the windscreen and back: the whole
   loop lights up, current going round with no gap; "energy source" on the battery; on "answer" the unit's light turns green. */
S.povCircuit = (() => { const s = scene("povCircuit", "#081c15", "#1b4332"), st = xWhole(s);
  s.A = nG(st); xBg(s.A, "#1b4332"); s.trk = nG(s.A); s.tracks = []; for (let i = 0; i < 5; i++) { const q = el("path", {fill: "none", stroke: K27.copper, "stroke-width": [40, 18, 18, 12, 12][i]}, s.trk); q.i = i; s.tracks.push(q); }
  s.chips = field(s.A, 16, 31, (e, i) => { el("rect", xA({x: -110, y: -80, width: 220, height: 160, rx: 12, fill: "#212529", "stroke-width": 6}), e); for (let k = 0; k < 5; k++) el("rect", {x: -96 + k * 44, y: -100, width: 14, height: 20, fill: "#ced4da"}, e); }, .3);
  s.sparks = []; for (let i = 0; i < 12; i++) s.sparks.push(el("circle", {r: 12, fill: "#ffd60a", stroke: INK, "stroke-width": 3}, s.A)); s.youA = pYou(s.A); s.cardA = povCard17(s.A, "a closed circuit: no gaps");
  s.B = nG(st); s.camB = nG(s.B); eBg(s.camB, "#e0fbfc", "#bde0fe"); el("rect", {x: -700, y: 940, width: 3300, height: 400, fill: K27.road}, s.camB);
  s.ghost = kCar(s.camB, "#e63946", {people: false}); tf(s.ghost, "translate(810 940) scale(2.6)"); op(s.ghost, .3);
  // the loop: out of the unit, along a wire to the battery's + terminal, through the battery, out of its - terminal, back to the unit
  // FIX 12 Dec 2026 (teacher): no wire across the battery top (that was a short circuit). Two wires only: + terminal -> unit (right side),
  // unit (top) -> - terminal. The current (conventional) leaves +, goes through the wire and the unit, and comes back into -; the dots are
  // hidden inside the unit and inside the battery (the path through them is not drawn).
  const WIRES = "M1347 626 V560 H1270 M1200 520 V480 H1453 V626";
  s.L = [[1347, 626, 1], [1347, 560, 1], [1270, 560, 0], [1200, 560, 0], [1200, 520, 1], [1200, 480, 1], [1453, 480, 1], [1453, 626, 0], [1453, 700, 0], [1347, 700, 0], [1347, 626, 0]];
  s.wire = el("path", {d: WIRES, fill: "none", stroke: INK, "stroke-width": 22, "stroke-linejoin": "round"}, s.camB); s.wire2 = el("path", {d: WIRES, fill: "none", stroke: K27.copper, "stroke-width": 11, "stroke-linejoin": "round"}, s.camB);
  s.cur = []; for (let i = 0; i < 14; i++) s.cur.push(el("circle", {r: 9, fill: "#ffd60a", stroke: INK, "stroke-width": 2.5}, s.camB));
  s.batB = kCarBattery(s.camB, .6); tf(s.batB, "translate(1400 765)");
  s.unB = nG(s.camB, {transform: "translate(1200 560)"}); el("rect", xA({x: -70, y: -40, width: 140, height: 80, rx: 12, fill: "#212529", "stroke-width": 6}), s.unB); s.ledB = el("circle", {cx: 40, cy: 0, r: 13, fill: "#6c757d"}, s.unB);
  s.lUn = g19Label(s.camB, "the unit", INK, 30); s.lWire = g19Label(s.camB, "wire", INK, 28);
  s.lSrc = g19Label(s.camB, "energy source", "#e85d04", 30); s.lCC = eMark(s.B, "CLOSED CIRCUIT", true, 50); s.lBat = g19Label(s.camB, "the car's battery", INK, 28);
  s.tag = pTag(st);
  s.run = t => { const a = (w, f) => xW("j5", w, f), t0 = SC.povCircuit.t0, tB = a("the", .3) - .1;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    // A: zipping along a copper track: the tracks sweep past, the chips rush up
    const off = (t - t0) * .45; s.tracks.forEach(q => { const y = 480 + [0, -260, 260, -420, 420][q.i], w = 120 * Math.sin(off * 3 + q.i); set(q, "d", `M-300 ${y + w} C300 ${y - w} 1300 ${y + w} 1900 ${y - w}`); });
    flyField(s.chips, off, 1100); s.sparks.forEach((e, i) => { const u = ((t * 1.4 + i / 12) % 1); tf(e, `translate(${lerp(-200, 1800, u)} ${480 + 120 * Math.sin(off * 3) * (1 - 2 * u)})`); });
    tf(s.youA, `translate(810 ${560 + 8 * Math.sin(t * 4)}) scale(.7)`); pCard(s.cardA, t, a("closed", .3), tB, 900);
    // B: the cut-away: the loop lights up, current all the way round
    eCam(s.camB, t, [[tB, 1300, 620, 1.75], [a("answer", .2), 1300, 610, 1.9], [SC.povCircuit.t1, 1050, 640, 1.2]]);
    const Ls = []; let tot = 0; for (let i = 0; i < s.L.length - 1; i++) { const d = Math.hypot(s.L[i + 1][0] - s.L[i][0], s.L[i + 1][1] - s.L[i][1]); Ls.push(d); tot += d; }
    s.cur.forEach((c, j) => { let u = (((t - tB) * 150 + j * tot / 14) % tot + tot) % tot, i = 0; while (u > Ls[i]) { u -= Ls[i]; i++; } const p = s.L[i], q = s.L[i + 1]; tf(c, `translate(${lerp(p[0], q[0], u / Ls[i])} ${lerp(p[1], q[1], u / Ls[i])})`); op(c, p[2] ? ramp(t, tB + .2, tB + .5) : 0); });
    set(s.wire2, "stroke", t > tB + .3 ? "#ffd166" : K27.copper);
    popAt(s.lSrc, 1185, 818, t, a("battery", .4), 1); popAt(s.lBat, 1185, 768, t, a("car's", .4), 1); popAt(s.lCC, 810, 120, t, tB + .3); popAt(s.lUn, 1200, 650, t, tB + .2); popAt(s.lWire, 1530, 545, t, tB + .4);
    const tL = a("now", .3); set(s.ledB, "fill", t > tL ? "#38b000" : "#6c757d"); tf(s.ledB, `translate(40 0) scale(${t > tL ? 1 + .25 * Math.max(0, Math.sin((t - tL) * 6)) : 1}) translate(-40 0)`);   /* FIX: the light turns green on "Now" (it was on "answer", after the cut) */ popAt(s.tag, 810, 70, t, t0 - .1); op(s.tag, t < tB ? 1 : 0); };
  return s; })();

/* ======================================================================================================================
   5. povAnswer (j6 silent, j7): we are the answer now: from the windscreen a new arc rides up to the gantry overhead, "ID ●●●●●●" on it;
   a ✓ on the gantry -> on "Then the charge is paid" the unit, close: a coin leaves the card slot -> on "or from the family's account" a phone
   with a bank card ticks -> on "Beep!" BEEP!, the light turns green. No amounts. */
S.povAnswer = (() => { const s = scene("povAnswer", "#3d3b8e", "#f9a26c"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); kSky(s.camA, 1300); s.gan = kGantryF(s.camA, 1700, 700, 3); tf(s.gan, "translate(810 1180) scale(1)"); s.arc = kArc(s.camA, K27.ans, 120, ID); s.ok = xTick(s.camA, 60);
  s.B = nG(st); s.camB = nG(s.B); eBg(s.camB, "#e0fbfc", "#bde0fe"); s.un = kUnitBig(s.camB); tf(s.un, "translate(700 520) scale(1.4)"); s.coin = kCoin(s.camB, 60); s.lCard = g19Label(s.camB, "a card in the unit", INK, 46);
  s.acct = kAccount(s.camB); s.lAcc = g19Label(s.camB, "the family's account", INK, 46); s.orC = xT(s.camB, 0, 0, "or", 70, "#6c757d", {class: ""}); s.beep = eBeep(s.B); s.paid = chip(s.B, "paid ✓", "#2d6a4f", {fs: 56});
  // FIX 12 Dec 2026: the unit's screen shows the payment on "paid" (a coin and a tick, no amount: rule 4)
  s.scrPay = nG(s.un.scr); s.scrCoin = kCoin(s.scrPay, 42); tf(s.scrCoin, "translate(-50 0)"); s.scrTick = xTick(s.scrPay, 30); tf(s.scrTick, "translate(55 0)");
  s.tag = pTag(st);
  s.run = t => { const id = "j7", a = (w, f) => xW(id, w, f), t0 = SC.povAnswer.t0, tB = a("then", .4) - .1, j7s = xSeg(id), tbp = j7s ? j7s.t1 + .25 : a("account", .9);   // FIX 12 Dec 2026: no spoken "Beep!": the BEEP and erp_beep 0.25 s after the line
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    // A: the arc rides up to the antenna (the first ~2 s silent, then "its own number")
    const AP = [810 - 60, 1180 - 700 + 76], k = ease(clamp((t - t0) / Math.max(1, a("number", .6) - t0))); s.arc.at([810, 1060], AP, k, lerp(1.4, .7, k)); op(s.arc, k < 1 ? 1 : 0);
    eCam(s.camA, t, [[t0, 810, 620, 1], [a("number", .6), 520, 520, 1.15]]); popAt(s.ok, AP[0] + 160, AP[1] - 60, t, a("number", .6) + .1);
    // B: paid from the card, or from the account; BEEP!
    const tpd = a("paid", .3); tf(s.scrCoin, `translate(-50 ${-6 * Math.abs(Math.sin((t - tpd) * 4))}) scale(${Math.max(0, pop(t, tpd))})`); tf(s.scrTick, `translate(55 0) scale(${Math.max(0, pop(t, tpd + .35))})`);
    const tc = a("card", .4); tf(s.coin, `translate(${(SHORT ? 810 : 700) + 170 * 1.4} ${lerp(SHORT ? 140 : 330, SHORT ? 20 : 220, ease(ramp(t, tc - .15, tc + .7)))}) scale(${Math.max(0, pop(t, tc - .15))})`); op(s.coin, 1 - ramp(t, tc + .9, tc + 1.3));   // FIX: the coin leaves the card slot on "card", below the tag
    popAt(s.lCard, SHORT ? 810 : 700, SHORT ? 600 : 830, t, tc); if (SHORT) tf(s.un, "translate(810 330) scale(1.4)"); const ta = a("account", .4); popAt(s.acct, SHORT ? 810 : 1450, SHORT ? 920 : 440, t, ta - .2, 1.1); op(s.acct.tick, ramp(t, ta, ta + .2)); popAt(s.lAcc, SHORT ? 810 : 1450, SHORT ? 1180 : 700, t, ta); popAt(s.orC, SHORT ? 810 : 1130, SHORT ? 720 : 470, t, a("or", .3));
    set(s.un.led, "fill", t > tbp ? "#5ef2c2" : "#38b000"); xWordRun(s.beep, SHORT ? 560 : 700, SHORT ? 880 : 200, t, tbp, SHORT ? 1.2 : 1.6); popAt(s.paid, SHORT ? 1070 : 700, SHORT ? 960 : 940, t, tbp + .1);
    eCam(s.camB, t, SHORT ? [[tB, 810, 520, 1], [SC.povAnswer.t1, 810, 540, 1.08]] : [[tB, 810, 480, 1], [SC.povAnswer.t1, 900, 500, 1.1]]); popAt(s.tag, 810, SHORT && t > tB ? -50 : 70, t, t0 - .1); op(s.tag, t < tB ? 1 : 1 - ramp(t, tB, tB + .3)); };   // FIX: the tag leaves with the cut to the unit (it hid the coin)
  return s; })();

/* ======================================================================================================================
   6. povPass (j8 silent, j9): OUTSIDE wide: the car rolls on under the gantry and away; an inset speedometer stays steady -> on "It was all
   over" a slow-motion replay: wave out, answer back, coin, BEEP, all while the car is still under the gantry; card "NO STOPPING". */
S.povPass = (() => { const s = scene("povPass", "#3d3b8e", "#f9a26c"), st = xWhole(s);
  s.cam = nG(st); s.ch = kChase(s.cam); s.spd = kSpeedo(st); s.rep = chip(st, "▶ REPLAY · SLOW MOTION", "#1b1b3a", {fs: 40}); s.coin = kCoin(st, 40);
  s.no = xRubber(st, "NO STOPPING", "#2d6a4f", 90);
  s.run = t => { const a = (w, f) => xW("j9", w, f), t0 = SC.povPass.t0, tR = a("it", .3) - .1, t1 = SC.povPass.t1, D = .3;
    // a still camera: the car rolls on under the gantry (depth D) and away, at a steady speed; then the same moment again, slowly
    const zc = t < tR ? .1 + .11 * (t - t0) : .16 + .045 * (t - tR), tb = t < tR ? t0 + (D - .1) / .11 : tR + (D - .16) / .045;
    s.ch.run(t, 0, D, zc, t < tR ? 1e9 : tb, {slow: 2.2}); eCam(s.cam, t, t < tR ? [[t0, 810, 560, 1]] : [[tR, 810, 600, 1.1], [t1, 810, 600, 1.16]]);
    tf(s.spd, `translate(300 230) scale(${.75 * Math.max(0, pop(t, t0 + .3))})`); tf(s.spd.ndl, `rotate(${10 + 4 * Math.sin(t * 3) + 2 * Math.sin(t * 7.3)})`); op(s.spd, t < tR - .1 ? 1 : 0);
    popAt(s.rep, 810, 120, t, tR + .05); op(s.rep, t > tR ? 1 : 0); const tcn = tb + .1; tf(s.coin, `translate(1180 ${520 - 80 * ramp(t, tcn, tcn + .9)}) scale(${Math.max(0, pop(t, tcn))})`); op(s.coin, (t > tR ? 1 : 0) * (1 - ramp(t, tcn + .9, tcn + 1.2)));
    xStampRun(s.no, 810, 880, t, a("gantry", .4) - .2); };
  return s; })();

/* ======================================================================================================================
   7. povPop (j10, silent): Spark Zap POP: a jagged ring and bolts, "POP!" -> back to normal size in the back seat: the pupil and the three
   buddies, all buckled in, the expressway ahead through the windscreen. */
S.povPop = (() => { const s = scene("povPop", "#ffd60a", "#ffbe0b"), st = xWhole(s);
  s.A = nG(st); xBg(s.A, xGrad([[0, "#ffe14d"], [1, "#ff9f1c"]], "radialGradient", {cx: .5, cy: .5, r: .7})); s.jag = pJag(s.A, "#e85d04"); s.jag2 = pJag(s.A, "#3a86ff"); s.pop = xWord(s.A, "POP!", "#fff", 160);
  s.B = nG(st); s.cab = kCabin(s.B); s.ahead = kRoadAhead(s.cab.win);
  s.card = povCard(st, "POP! Back to normal size!");
  s.run = t => { const t0 = SC.povPop.t0, tB = t0 + .6; xVis(s.A, t < tB); xVis(s.B, t >= tB);
    s.jag.run(40 + 1100 * ease(ramp(t, t0 - .2, t0 + .5)), t); tf(s.jag, "translate(810 480)"); s.jag2.run(20 + 900 * ease(ramp(t, t0 - .05, t0 + .55)), t + 1); tf(s.jag2, "translate(810 480)"); xWordRun(s.pop, 810, 480, t, t0 - .1, .8);
    s.cab.place(t); s.ahead.run((t - tB) * .5, -1);
    showCard(s.card, t, tB, SC.povPop.t1 + .5, 140); };
  return s; })();
