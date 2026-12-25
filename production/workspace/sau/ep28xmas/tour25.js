/* ep28xmas/tour25.js: TheOneApp, Explored EP25 v2 (17 Dec 2026): the world tour after the micro-journey, rebuilt for the Socratic script
   (ep28xmas/SCRIPT_v2_socratic.md, handbook Rule 17 Dec 2026). Load after ep28xmas/mx25.js (it uses mx25.js's small tools).
   The teacher's Christmas notes, all kept here: tree decorations animate (chasing lights, swinging baubles, shimmering tinsel, a pulsing
   star: kit_fixes.js g19Fir); the fir keeps its needles and nothing ever falls from the bare tree; every person has natural skin, hands
   and legs; the Christmas tables carry the real Christmas food of the places shown; the Earth looks like the Earth (g19Globe).
   The buddies sit small in the bottom corners of every tour scene (tTrio: the Explained motion of buddy_motion.js, lip-synced from MOUTH),
   so whoever is guessing or realising is on screen while the picture tests the idea.
   NEW scenes: answer (last..last4), circuit (circ1-circ4), fir (fir1-fir5), feast (feast1-feast4), spin (spin0-spin4), think.
   RE-CUED old scenes: india (no Kolkata), reindeer (rein1-rein5), kiribati (kir1, kir2; no American Samoa), turn (momo4, turn, turn2,
   turn3). Scenes the timeline no longer plays are removed at the end (faster frames). Every frame depends only on t. */

const tKill = n => { const s = S[n]; if (s && s.g && s.g.parentNode) s.g.parentNode.removeChild(s.g); };
const tSeg0 = id => { const q = xSeg(id); return q ? q.t0 : 1e9; };

/* the three buddies, small, sitting in the bottom corners (Pip and Momo left, Basil right, facing the middle) */
function tTrio(st, o = {}) { const g = nG(st); g.b = [["pip", -40], ["momo", 108], ["basil", 1662]].map(([w, x]) => { const b = xBud(g, w); b.x = x; return b; });
  g.run = (t, k = 1, P) => { op(g, k); if (k <= .001) return; g.b.forEach((b, i) => { const q = P && P[i] ? P[i] : [b.x, 905]; xShow(b, q[0], q[1], o.h || 230, "sit", t, {flip: q[0] > 810}); }); };
  return g; }

/* ======================================================================================================================
   ANSWER (last, last2, last3, last4): Singapore's sunny Christmas beside New York's snowy one, "WHY?" -> Basil's idea card (distance) ->
   Momo's idea card (how the light lands) -> "LET'S TEST!" (the journey tests both) */
tKill("answer");
S.answer = (() => { const s = scene("answer", "#3a0ca3", "#7209b7"), st = xWhole(s);
  s.Lc = xClip(st, ["rect", {x: -900, y: -1600, width: 1706, height: 4000}]); s.Lw = nG(s.Lc, {transform: "translate(330 470) scale(.7) translate(-700 -480)"});
  s.sgF = mxSGField(s.Lw); s.sgSun = g19Sun(s.Lw, 120); tf(s.sgSun, "translate(300 60)"); s.sgT = g19Fir(s.Lw, 360, {snow: false, gifts: 3, sd: 5}); tf(s.sgT, "translate(700 700)");
  s.Rc = xClip(st, ["rect", {x: 814, y: -1600, width: 2000, height: 4000}]); s.Rw = nG(s.Rc, {transform: "translate(1290 470) scale(.7) translate(-1000 -480)"}); s.nyP = mxNYPark(s.Rw);
  s.sn = dSnow(s.Rc, 44, 71); el("path", {d: "M810 -1600 V2400", stroke: "#fff", "stroke-width": 10}, st);
  s.thL = g19Thermo(st, 260, {min: -10, max: 40, zero: false, readout: true}); s.thR = g19Thermo(st, 260, {min: -10, max: 40, zero: false, readout: true});
  s.cL = chip(st, "🇸🇬 SINGAPORE: HOT ☀️", "#e85d04", {fs: 48}); s.cR = chip(st, "🇺🇸 NEW YORK: SNOW ❄️", "#4361ee", {fs: 48});
  s.last = chip(st, "✅ LAST TIME", "#06d6a0", {fs: 52, ink: INK}); s.why = xWord(st, "WHY?", "#ffd60a", 170);
  s.dim = el("rect", {x: -900, y: -1600, width: 3500, height: 4000, fill: "#10002b", opacity: 0}, st);
  // Basil's idea: New York is further from the Sun?
  s.i1 = mwCard(st, 600, 340, {head: "💡 IDEA 1 · BASIL", hcol: "#2a9d8f"}); { const c = s.i1.c; dB(c, "#03045e", "#240046"); s.i1s = g19Sun(c, 50); tf(s.i1s, "translate(-238 -10)");
    [[-46, 30, "#06d6a0", "Singapore"], [34, 135, "#4cc9f0", "New York"]].forEach(([y, x2, col, n]) => { el("path", {d: `M-178 ${y} L${x2 - 14} ${y}`, stroke: col, "stroke-width": 7, "stroke-dasharray": "16 10"}, c);
      el("circle", xA({cx: x2, cy: y, r: 12, fill: col, "stroke-width": 3}), c); xT(c, x2 + 20, y + 11, n, 30, "#fff", {"text-anchor": "start"}); });
    xT(c, -10, 86, "further?", 36, "#ffd60a"); xT(c, 0, 138, "New York is further from the Sun?", 31, "#fff"); }
  // Momo's idea: the sunlight lands differently?
  s.i2 = mwCard(st, 600, 340, {head: "💡 IDEA 2 · MOMO", hcol: "#f77f00"}); { const c = s.i2.c; dB(c, "#fff8e7", "#ffe8cc");
    [[-140, 65, 1, "#4ea8de", "Singapore"], [140, 26, .45, "#c9d6e3", "New York"]].forEach(([x, e, b, sky, n]) => { const m = mxMini(c, e, b, sky); tf(m, `translate(${x} -24) scale(.72)`); xT(c, x, 92, n, 28, INK); });
    xT(c, 0, 138, "the sunlight lands differently?", 31, INK); }
  s.test = xRubber(st, "LET'S TEST!", "#d62828", 92); s.T = tTrio(st);
  s.run = t => { const a = (w, f) => xW("last", w, f), b2 = w => xW("last2", w), b3 = w => xW("last3", w), b4 = w => xW("last4", w), t0 = SC.answer.t0, tI = tSeg0("last2") - .3;
    s.sgF.run(t, .6, 700, 420); popAt(s.last, 810, 70, t, t0 + .05); op(s.last, on(t, t0, tI, .3));
    tf(s.thL, `translate(700 640) scale(${.9 * Math.max(0, pop(t, a("singapore") + .1))})`); s.thL.at(lerp(26, 31, ramp(t, a("hot"), a("hot") + .8)));
    tf(s.thR, `translate(1690 640) scale(${.9 * Math.max(0, pop(t, a("york") + .1))})`); s.thR.at(0); op(s.thL, 1 - ramp(t, tI, tI + .3)); op(s.thR, 1 - ramp(t, tI, tI + .3));   /* FIX 17 Dec (checker): 0 °C as in the hook; both thermometers leave before the idea cards */ s.sn.run(t, ramp(t, a("new"), a("snows")));
    popAt(s.cL, 330, 830, t, a("hot")); popAt(s.cR, 1290, 830, t, a("snows")); op(s.cL, on(t, a("hot"), tI + .2, .3)); op(s.cR, on(t, a("snows"), tI + .2, .3)); xWordRun(s.why, 810, 260, t, a("why"), 1.6, -6);   /* FIX 17 Dec: above the thermometers */ op(s.why, 1 - ramp(t, tI, tI + .3));
    op(s.dim, .55 * ramp(t, tI, tI + .5)); s.i1.run(t, 470, 450, b2("new") - .2, 1e9); s.i2.run(t, 1150, 450, b3("sunlight") - .3, 1e9);
    xStampRun(s.test, 810, 760, t, b4("test"), -6); s.T.run(t, ramp(t, tI - .2, tI + .3)); };
  return s; })();

/* ======================================================================================================================
   CIRCUIT (circ1-circ4): a string of LED lights in a circuit, lit, the current (yellow dots) flowing round. Heart asks what opening the
   switch does; Basil's guess (only the light next to the switch goes out) appears in his thought bubble; the switch opens: every LED goes
   dark and every dot stops (a GAP); the guess gets a cross; Momo closes it: all glow again, "CLOSED CIRCUIT" (the loop glows green, the
   switch shut). */
tKill("circuit");
S.circuit = (() => { const s = scene("circuit", "#caf0f8", "#ade8f4"), st = xWhole(s);
  s.bg1 = nG(st); dB(s.bg1, "#caf0f8", "#90e0ef"); s.bg2 = nG(st); dB(s.bg2, "#10002b", "#240046");
  const L = 300, R = 1360, T = 230, B = 760, MID = (T + B) / 2, BT = MID - 225, BB = MID + 205, WD = `M${L} ${BT + 4} V${T} H${R} V${B} H${L} V${BB - 4}`;
  s.glw = el("path", {d: WD, fill: "none", stroke: "#06d6a0", "stroke-width": 40, "stroke-linejoin": "round", opacity: 0, filter: "url(#blur)"}, st);
  el("path", {d: WD, fill: "none", stroke: INK, "stroke-width": 16, "stroke-linejoin": "round"}, st); el("path", {d: WD, fill: "none", stroke: "#e76f51", "stroke-width": 8, "stroke-linejoin": "round"}, st);
  s.bat = oBattery(st); tf(s.bat, `translate(${L} ${MID})`); s.sw = oSwitch(st); tf(s.sw, `translate(830 ${B})`);
  s.leds = dLights(st, [[L + 110, T], [R - 110, T]], 9, {r: 22, wire: 1}); s.dots = []; for (let i = 0; i < 28; i++) s.dots.push(el("circle", {r: 13, fill: "#ffd60a", stroke: INK, "stroke-width": 3}, st));
  s.lab = [["battery", L + 175, MID + 15], ["switch", 830, B + 86], ["LED lights", 830, T - 90]].map(([x, X, Y]) => { const g = g19Label(st, x, INK, 40); g.X = X; g.Y = Y; return g; });
  s.q = eQ(st, 150, "#f72585");
  s.th = mwThought(st, 470, 260, 470, 210); { const c = s.th.c; el("path", {d: "M-170 -60 H150 V70 H-170 Z", fill: "none", stroke: INK, "stroke-width": 9, "stroke-linejoin": "round"}, c);
    el("path", {d: "M150 -6 L185 -40", stroke: INK, "stroke-width": 9, "stroke-linecap": "round"}, c); el("rect", {x: 140, y: -14, width: 22, height: 28, fill: "#fffdf5"}, c); el("circle", {cx: 150, cy: -6, r: 7, fill: "#adb5bd", stroke: INK, "stroke-width": 3}, c);
    [-130, -70, -10, 50, 110].forEach((x, i) => { if (i < 4) el("circle", {cx: x, cy: -60, r: 26, fill: "#ffd60a", opacity: .55, filter: "url(#blur)"}, c); el("ellipse", {cx: x, cy: -52, rx: 13, ry: 17, fill: i < 4 ? ["#ff595e", "#ffca3a", "#8ac926", "#1982c4"][i] : "#6c757d", stroke: INK, "stroke-width": 3}, c); });
    xT(c, -10, 40, "only this one out?", 30, INK); }
  s.bx = xCross(st, 80); s.gap = xWord(st, "GAP!", "#ff595e", 100); s.ring = el("circle", {r: 125, fill: "none", stroke: "#ff595e", "stroke-width": 10, "stroke-dasharray": "18 12"}, st);
  s.kw = chip(st, "🔁 CLOSED CIRCUIT", "#2d6a4f", {fs: 56}); s.T = tTrio(st);
  const per = 2 * ((R - L) + (B - T)), at = u => { let d = ((u % 1) + 1) % 1 * per; if (d < R - L) return [L + d, T]; d -= R - L; if (d < B - T) return [R, T + d]; d -= B - T; if (d < R - L) return [R - d, B]; d -= R - L; return [L, B - d]; };
  s.run = t => { const c1 = w => xW("circ1", w), c2 = w => xW("circ2", w), c3 = w => xW("circ3", w), c4 = w => xW("circ4", w), t0 = SC.circuit.t0, tO = c3("look"), tC = c4("close");
    s.sw.set(ease(ramp(t, tO, tO + .45)) * (1 - ease(ramp(t, tC, tC + .4))));
    const lit = t < tC ? 1 - ramp(t, tO + .3, tO + .5) : ramp(t, c4("glow") - .35, c4("glow")); s.leds.glow(lit); s.leds.run(t, lit);
    op(s.bg2, .72 * ramp(t, tO + .3, tO + .6) * (1 - ramp(t, c4("glow") - .35, c4("glow"))));
    const run = Math.min(t, tO + .25) - (t0 - 2) + Math.max(0, t - tC - .35), open = t > tO + .25 && t < tC + .35;
    s.dots.forEach((d, i) => { const q = at(i / 28 + run * .085); set(d, "cx", q[0]); set(d, "cy", q[1]); set(d, "fill", open ? "#adb5bd" : "#ffd60a"); op(d, q[0] === L && q[1] > BT - 6 && q[1] < BB + 6 ? 0 : 1); });
    s.lab.forEach((g, i) => { const ta = [c1("one"), c1("switch"), c1("lights")][i]; popAt(g, g.X, g.Y, t, ta); });
    eQRun(s.q, 830, B - 150, t, c1("open")); op(s.q, on(t, c1("open"), Math.min(tO, c2("only") - .15), .2));
    { const a = c2("only") - .15, k = Math.max(0, pop(t, a)) * (1 - ramp(t, c3("gap") - .2, c3("gap") + .2)); tf(s.th, `translate(1030 ${470 + 6 * Math.sin(t * 1.4)}) scale(${k})`); op(s.th, k > .01 ? 1 : 0); }
    popAt(s.bx, 1030, 450, t, c3("out")); op(s.bx, on(t, c3("out"), c3("gap") + .2, .15));
    xWordRun(s.gap, 830, B - 140, t, c3("gap"), 2.8, -5); popAt(s.ring, 830, B, t, c3("gap")); op(s.ring, on(t, c3("gap"), tC + .3, .2));
    op(s.glw, .7 * ramp(t, c4("closed") - .1, c4("closed") + .3)); if (SHORT) popAt(s.kw, 900, 560, t, c4("closed")); else op(s.kw, 0);   /* FIX 17 Dec (round 2): the KEY WORDS box takes its place */
    s.T.run(t); };
  return s; })();

/* INDIA (in1, in2): the old scene, with the Kolkata panel and pin taken out (the shorter v2 line names only Kerala) */
{ const s = S.india, r0 = s.run; s.run = t => { r0(t); op(s.pC, 0); op(s.lC, 0); const tB = xW("in1", "bright", .45) - .15, tD = tSeg0("in2") - .1; xVis(s.B, xIn(t, tB, tD)); xVis(s.C, false); }; }

/* ======================================================================================================================
   FIR (fir1-fir5): A a New York living room on Christmas Day, the fir tree with every decoration moving, gifts under it; on "Look out of
   the window" the camera flies through the window into the snowy park: a bare tree (not one leaf on it, none falling) beside a snowy fir
   that keeps its needles (Basil: labels on "leaves" and "green") -> C a fir twig close up: thin needles with a waxy shine running along
   them (Pip) -> D the ground cut open in winter: frozen soil, ice round the roots, the thermometer below zero; Heart's question ->
   E one needle, huge: water inside, a shiny wax coat; dry wind blows past, the water bounces back in; Momo's raincoat. */
function tBare(p, h = 600, sd = 3, col = "#5b4636", snow = true) { const g = nG(p), R = mwR(sd);
  const br = (x, y, a, len, w, d) => { const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len, bd = (R() - .5) * len * .3, mx = (x + x2) / 2 - Math.sin(a) * bd, my = (y + y2) / 2 + Math.cos(a) * bd;
    el("path", {d: `M${f1(x)} ${f1(y)} Q${f1(mx)} ${f1(my)} ${f1(x2)} ${f1(y2)}`, stroke: col, "stroke-width": f1(w), fill: "none", "stroke-linecap": "round"}, g);
    if (snow && w > 5 && Math.abs(Math.cos(a)) > .3) el("path", {d: `M${f1(x)} ${f1(y - w * .5)} Q${f1(mx)} ${f1(my - w * .5)} ${f1(x2)} ${f1(y2 - w * .4)}`, stroke: "#fff", "stroke-width": f1(w * .38), fill: "none", "stroke-linecap": "round"}, g);
    if (d <= 0) return; const n = d >= 4 ? 2 : (R() < .55 ? 2 : 3); for (let i = 0; i < n; i++) br(x2, y2, a + (i - (n - 1) / 2) * (.42 + R() * .3) + (R() - .5) * .25, len * (.7 + R() * .1), w * .64, d - 1); };
  el("path", xA({d: `M${-h * .055} 0 Q${-h * .04} ${-h * .22} ${-h * .025} ${-h * .4} H${h * .025} Q${h * .04} ${-h * .22} ${h * .055} 0 Z`, fill: col, "stroke-width": Math.max(2, h * .006)}), g);
  [-.62, -.05, .55].forEach((da, i) => br(0, -h * .38, -Math.PI / 2 + da, h * (i === 1 ? .2 : .17), h * .032, 5)); return g; }
function tPark(p) { const g = nG(p); mBg(g, xGrad([[0, "#9fb4cc"], [.55, "#d3dde8"], [1, "#eef2f6"]]));
  const sk = e28Skyline(g, .5, [[-150, 150, 330], [30, 120, 430], [190, 150, 380], [600, 140, 470], [780, 160, 360], [1380, 150, 420], [1560, 170, 500], [1720, 150, 390]], "#b9c5d3"); tf(sk, "translate(0 600)");
  [[-60, 170], [130, 150], [700, 160], [900, 140], [1600, 170], [1760, 150]].forEach(([x, h], i) => { const b = tBare(g, h, 40 + i, "#8d99ae", false); tf(b, `translate(${x} 612)`); });
  el("path", {d: "M-900 600 Q300 575 2600 615 V2400 H-900 Z", fill: "#f8fafc", stroke: "#cfdbe8", "stroke-width": 4}, g);
  [[60, 700, 260, 22], [760, 660, 300, 18], [1500, 720, 280, 24], [420, 900, 380, 30], [1180, 940, 360, 28]].forEach(([x, y, rx, ry]) => el("ellipse", {cx: x, cy: y, rx, ry, fill: "#dde7f2", opacity: .8}, g));
  el("path", {d: "M-200 1100 Q600 760 760 640 Q820 610 900 606", stroke: "#e3e9f0", "stroke-width": 70, fill: "none"}, g);
  const lp = nG(g, {transform: "translate(760 690)"}); el("rect", xA({x: -8, y: -300, width: 16, height: 300, fill: "#2b2d42", "stroke-width": 3}), lp); el("path", xA({d: "M-22 -300 H22 L14 -316 H-14 Z", fill: "#2b2d42", "stroke-width": 3}), lp);
  el("circle", xA({cy: -336, r: 22, fill: "#fff3c4", "stroke-width": 3}), lp); el("path", {d: "M-14 -362 Q0 -372 14 -362", stroke: "#fff", "stroke-width": 8, fill: "none", "stroke-linecap": "round"}, lp);
  const bn = nG(g, {transform: "translate(560 720)"}); [-34, -16].forEach(y => el("rect", xA({x: -90, y, width: 180, height: 12, rx: 3, fill: "#2d6a4f", "stroke-width": 3}), bn)); el("rect", xA({x: -96, y: -4, width: 192, height: 12, rx: 3, fill: "#2d6a4f", "stroke-width": 3}), bn);
  [-80, 80].forEach(x => el("rect", xA({x: x - 5, y: 0, width: 10, height: 40, fill: "#2b2d42", "stroke-width": 2}), bn)); el("path", {d: "M-96 -8 H96", stroke: "#fff", "stroke-width": 7, "stroke-linecap": "round"}, bn);
  g.bare = tBare(g, 640, 11); tf(g.bare, "translate(400 770)"); el("ellipse", {cx: 400, cy: 772, rx: 120, ry: 16, fill: "#dde7f2"}, g);
  el("ellipse", {cx: 1130, cy: 792, rx: 230, ry: 22, fill: "#dde7f2"}, g); g.fir = g19Fir(g, 580, {snow: true, deco: false, ground: false, sd: 17}); tf(g.fir, "translate(1130 790)");
  g.sn = dSnow(g, 40, 23); g.run = t => g.sn.run(t, .9); return g; }
function tNeedles(p, n = 54, L = 150, sd = 21) { const g = nG(p), R = mwR(sd); g.gl = [];
  const tw = x => { const u = (x + 900) / 1800; return (1 - u) * (1 - u) * 30 + 2 * u * (1 - u) * -10 + u * u * -40; }, back = nG(g), twig = nG(g), front = nG(g);
  const G1 = xGrad([[0, "#1b4332"], [.5, "#2d6a4f"], [1, "#1b4332"]]), G2 = xGrad([[0, "#2d6a4f"], [.5, "#52b788"], [1, "#2d6a4f"]]);
  const ndl = (par, x, y, ang, len, fill, glint) => { const q = nG(par, {transform: `translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})`}), c = 3 + R() * 5;
    el("path", xA({d: `M0 -6 Q${f1(len * .5)} ${f1(-6 - c)} ${f1(len)} ${f1(-3 - c * .4)} Q${f1(len + 9)} ${f1(-c * .4)} ${f1(len)} ${f1(3 - c * .4)} Q${f1(len * .5)} ${f1(6 - c)} 0 6 Z`, fill, "stroke-width": 3}), q);
    el("path", {d: `M8 ${f1(-c * .3)} Q${f1(len * .5)} ${f1(-c * .85)} ${f1(len - 10)} ${f1(-c * .4)}`, stroke: "#95d5b2", "stroke-width": 2.5, fill: "none", opacity: .7}, q);
    if (glint) g.gl.push({e: el("path", {d: "M0 -3 L30 -4", stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round", opacity: 0}, q), L: len, ph: R()}); };
  for (let i = 0; i < n; i++) { const x = -880 + i * (1760 / n) + R() * 8, y = tw(x), len = L * (.88 + R() * .24) * Math.min(1, .55 + (900 - x) / 500);
    for (const sg of [-1, 1]) ndl(back, x, y + sg * 4, -2 + sg * (56 + R() * 16), len, G1, sg < 0 && i % 4 === 1);
    if (i % 2 === 0) ndl(front, x + 10, y - 4, -2 + (i % 4 ? 1 : -1) * (24 + R() * 22), len * .5, G2, i % 8 === 0); }
  const D = "M-900 30 Q0 -10 900 -40"; el("path", {d: D, fill: "none", stroke: INK, "stroke-width": 34, "stroke-linecap": "round"}, twig);
  el("path", {d: D, fill: "none", stroke: "#8b5e3c", "stroke-width": 26, "stroke-linecap": "round"}, twig); el("path", {d: "M-900 24 Q0 -16 900 -46", fill: "none", stroke: "#b08968", "stroke-width": 6, opacity: .8}, twig);
  g.run = (t, k = 1) => g.gl.forEach(o => { const u = (t * .45 + o.ph) % 1; tf(o.e, `translate(${f1(u * (o.L - 40))} 0)`); op(o.e, k * .85 * Math.sin(Math.PI * u)); }); return g; }
/* A reindeer (caribou), side view facing right, hooves at y 0: a deep chest, a pale shaggy mane under the neck, a pale rump and tail,
   dark legs with pale "socks" above wide cloven hooves, big branching antlers with a brow tine. g.legs[i] turn at the hip (x, -150).
   It replaces the plainer draw28.js dReindeer: function declarations are hoisted in the one page script, so the storybook, the
   tundra and the Primary 6 card all use this one. */
function dReindeer(p) { const g = el("g", {}, p), F = "#8b5e3c", D = "#5c3d24", L = "#efe3cf", H = "#2b1d14", A = "#e3cba4";
  g.legs = [[-120, 1, 1], [-80, -1, 1], [110, 1, 0], [150, -1, 0]].map(([x, s, hind]) => { const l = el("g", {transform: `translate(${x} -150)`}, g), c = s > 0 ? D : "#3f2a19";
    el("path", xA({d: hind ? "M-26 -20 Q-34 40 -8 74 L-11 124 L8 124 L13 74 Q26 34 24 -20 Z" : "M-22 -20 Q-24 40 -12 74 L-10 124 L9 124 L12 74 Q22 40 20 -20 Z", fill: c, "stroke-width": 5}), l);
    el("path", {d: "M-11 100 L-12 126 L10 126 L10 100 Q0 94 -11 100 Z", fill: L, opacity: s > 0 ? 1 : .7}, l);
    el("path", xA({d: "M-22 124 Q-26 146 -2 150 L-1 126 Z M1 126 L2 150 Q26 146 22 124 Z", fill: H, "stroke-width": 4}), l); return l; });
  el("path", xA({d: "M-196 -196 Q-208 -262 -130 -284 Q10 -304 150 -284 Q214 -270 224 -214 Q230 -150 176 -122 Q60 -100 -60 -112 Q-170 -118 -196 -196 Z", fill: F, "stroke-width": 7}), g);
  el("path", {d: "M-150 -126 Q20 -102 172 -128 Q120 -110 -60 -110 Q-130 -112 -150 -126 Z", fill: D, opacity: .55}, g);
  el("path", {d: "M-120 -272 Q20 -292 140 -276", stroke: "#a9784f", "stroke-width": 10, fill: "none", "stroke-linecap": "round", opacity: .7}, g);
  el("path", xA({d: "M-192 -196 Q-204 -250 -160 -272 Q-146 -226 -168 -150 Q-186 -164 -192 -196 Z", fill: L, "stroke-width": 0}), g);
  el("path", xA({d: "M-196 -258 Q-226 -256 -222 -226 Q-204 -232 -192 -246 Z", fill: L, "stroke-width": 4}), g);
  el("path", xA({d: "M110 -262 Q150 -330 212 -376 L270 -352 Q246 -300 240 -232 Q206 -150 150 -140 Z", fill: F, "stroke-width": 6}), g);
  el("path", xA({d: "M256 -330 Q266 -262 246 -206 Q252 -170 232 -138 l-10 -14 l-10 16 l-8 -18 l-12 12 Q196 -200 206 -246 Q222 -300 256 -330 Z", fill: L, "stroke-width": 5}), g);
  el("path", xA({d: "M212 -376 Q238 -404 280 -396 Q330 -384 362 -354 Q376 -336 358 -322 Q322 -314 290 -320 Q262 -326 248 -340 Z", fill: F, "stroke-width": 6}), g);
  el("path", {d: "M326 -366 Q366 -352 364 -332 Q352 -320 326 -322 Q316 -344 326 -366 Z", fill: "#c9a27a"}, g);
  el("ellipse", {cx: 360, cy: -342, rx: 10, ry: 8, fill: H}, g); el("path", {d: "M346 -326 Q336 -322 326 -326", stroke: INK, "stroke-width": 3, fill: "none", "stroke-linecap": "round"}, g);
  el("circle", {cx: 284, cy: -370, r: 8, fill: INK}, g); el("circle", {cx: 287, cy: -373, r: 2.6, fill: "#fff"}, g);
  el("path", xA({d: "M236 -384 Q214 -408 230 -420 Q252 -404 254 -384 Z", fill: D, "stroke-width": 4}), g);
  const ant = (dx, dy) => [`M${246 + dx} ${-392 + dy} Q${212 + dx} ${-462 + dy} ${226 + dx} ${-532 + dy} Q${242 + dx} ${-592 + dy} ${302 + dx} ${-612 + dy}`,
    `M${223 + dx} ${-474 + dy} Q${190 + dx} ${-492 + dy} ${180 + dx} ${-524 + dy}`, `M${229 + dx} ${-536 + dy} Q${204 + dx} ${-566 + dy} ${200 + dx} ${-596 + dy}`,
    `M${266 + dx} ${-600 + dy} Q${272 + dx} ${-632 + dy} ${262 + dx} ${-652 + dy}`, `M${302 + dx} ${-612 + dy} Q${332 + dx} ${-614 + dy} ${348 + dx} ${-634 + dy}`,
    `M${240 + dx} ${-412 + dy} Q${270 + dx} ${-424 + dy} ${292 + dx} ${-410 + dy}`].join(" ");
  [[-26, 8, "#c4ab84"], [0, 0, A]].forEach(([dx, dy, c]) => { el("path", {d: ant(dx, dy), stroke: INK, "stroke-width": 17, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round"}, g);
    el("path", {d: ant(dx, dy), stroke: c, "stroke-width": 9, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round"}, g);
    el("path", xA({d: `M${286 + dx} ${-416 + dy} q20 -10 28 6 q-14 8 -28 -6 Z`, fill: c, "stroke-width": 4}), g); });
  return g; }
S.orchard.rd.dt = -1.5;   // walkers spread out (no three people on one spot) while Orchard Road is on screen
tKill("fir");
S.fir = (() => { const s = scene("fir", "#f3e3c3", "#e6cfa0"), st = xWhole(s), WX = 1120, WY = 410, WW = 600, WH = 440, KZ = .41;
  s.cam = nG(st); const R = s.cam; el("rect", {x: -900, y: -1600, width: 3500, height: 4000, fill: xGrad([[0, "#f6e6c4"], [1, "#e2c48f"]])}, R);
  for (let i = 0; i < 26; i++) el("rect", {x: -150 + i * 80, y: -1600, width: 30, height: 2480, fill: "#fff", opacity: .13}, R);
  el("rect", {x: -900, y: 880, width: 3500, height: 1500, fill: "#9c6b43"}, R); for (let i = 0; i < 16; i++) el("path", {d: `M${-200 + i * 140} 880 L${-420 + i * 180} 1100`, stroke: "#835531", "stroke-width": 4}, R);
  el("rect", {x: -900, y: 858, width: 3500, height: 24, fill: "#fdf6ec", stroke: INK, "stroke-width": 4}, R);
  s.wv = xClip(R, ["rect", {x: WX - WW / 2, y: WY - WH / 2, width: WW, height: WH}]); s.out = nG(s.wv, {transform: `translate(${WX} ${WY}) scale(${KZ}) translate(-810 -480)`}); s.park = tPark(s.out);
  el("rect", {x: WX - WW / 2 - 14, y: WY - WH / 2 - 14, width: WW + 28, height: WH + 28, rx: 6, fill: "none", stroke: INK, "stroke-width": 34}, R); el("rect", {x: WX - WW / 2 - 14, y: WY - WH / 2 - 14, width: WW + 28, height: WH + 28, rx: 6, fill: "none", stroke: "#fdf6ec", "stroke-width": 24}, R);
  el("rect", xA({x: WX - WW / 2 - 50, y: WY + WH / 2 + 18, width: WW + 100, height: 26, rx: 6, fill: "#fdf6ec", "stroke-width": 6}), R);
  [-1, 1].forEach(sd => { const x0 = WX + sd * (WW / 2 + 40); el("path", xA({d: `M${x0 - sd * 70} ${WY - WH / 2 - 60} Q${x0 + sd * 20} ${WY} ${x0 - sd * 10} ${WY + WH / 2 + 80} H${x0 + sd * 60} Q${x0 + sd * 80} ${WY} ${x0 + sd * 60} ${WY - WH / 2 - 60} Z`, fill: "#9d0208", "stroke-width": 6}), R);
    el("path", {d: `M${x0 + sd * 8} ${WY - WH / 2} Q${x0 + sd * 26} ${WY + 40} ${x0 + sd * 12} ${WY + WH / 2 + 60}`, stroke: "#c1121f", "stroke-width": 10, fill: "none", opacity: .8}, R); });
  el("rect", xA({x: WX - WW / 2 - 130, y: WY - WH / 2 - 76, width: WW + 260, height: 20, rx: 10, fill: "#6f4e37", "stroke-width": 5}), R);
  s.wl = g19Lights(R, [[WX - WW / 2 - 110, WY - WH / 2 - 52], [WX - 150, WY - WH / 2 - 22], [WX + 150, WY - WH / 2 - 22], [WX + WW / 2 + 110, WY - WH / 2 - 52]], 16, {r: 9});
  el("ellipse", {cx: 470, cy: 905, rx: 380, ry: 42, fill: "#9d0208", opacity: .55}, R); s.tree = g19Fir(R, 640, {snow: false, gifts: 4, sd: 9}); tf(s.tree, "translate(470 882)");
  /* FIX 17 Dec (round 2, checker): the baubles swing in a wide arc from their hooks and glint in turn (the lights chase, the star pulses) */
  s.tree.bb.forEach((b, j) => { const hy = -Math.max(8, 640 * .028) - 16; b.kfRun = t => { tf(b.sw, `rotate(${(13 * Math.sin(t * 2.2 + j * 1.7)).toFixed(2)} 0 ${hy.toFixed(1)})`);
    op(b.gl, .4 + .6 * Math.max(0, Math.sin(((t * .9 + j * .37) % 1) * Math.PI * 2)) ** 2); }; });
  s.cA = chip(st, "🌲 A FIR TREE", "#2d6a4f", {fs: 54}); s.cB = chip(st, "❄️ OUTSIDE IN WINTER", "#4361ee", {fs: 50});
  s.lBare = g19Label(st, "no leaves at all", INK, 44); s.lFir = g19Label(st, "still green ✓", "#2d6a4f", 44);
  // C: a twig, close up
  s.C = nG(st); dB(s.C, "#cfe1f2", "#f1f6fb"); seed = 81; for (let i = 0; i < 18; i++) el("circle", {cx: -150 + rnd() * 1920, cy: -60 + rnd() * 1080, r: 30 + rnd() * 70, fill: i % 3 ? "#ffffff" : "#95d5b2", opacity: .35, filter: "url(#blur)"}, s.C);
  s.tw = tNeedles(s.C); tf(s.tw, "translate(810 540) rotate(-4)"); s.lN = g19Label(s.C, "thin, like needles", INK, 44); s.lW = g19Label(s.C, "shiny, like wax ✨", "#2d6a4f", 44);
  // D: the ground in winter, cut open
  s.D = nG(st); dB(s.D, "#b8c8da", "#e9eef4"); s.Df = g19Fir(s.D, 280, {snow: true, deco: false, ground: false, sd: 27}); tf(s.Df, "translate(700 420)");
  el("rect", xA({x: -900, y: 420, width: 3500, height: 2000, fill: xGrad([[0, "#7f5539"], [1, "#3e2a1c"]]), "stroke-width": 0}), s.D); el("path", {d: "M-900 410 Q700 396 2600 414 V430 H-900 Z", fill: "#f8fafc", stroke: "#cfdbe8", "stroke-width": 4}, s.D);
  s.roots = nG(s.D); { const RR = mwR(33), rt = (x, y, a, len, w, d) => { const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len; el("path", {d: `M${f1(x)} ${f1(y)} Q${f1((x + x2) / 2 + 12)} ${f1((y + y2) / 2)} ${f1(x2)} ${f1(y2)}`, stroke: "#c9a27a", "stroke-width": f1(w), fill: "none", "stroke-linecap": "round"}, s.roots);
      if (d > 0) [-1, 1].forEach(sg => rt(x2, y2, a + sg * (.35 + RR() * .3), len * .72, w * .62, d - 1)); };
    [[-.5, 1], [.0, 1.1], [.55, 1]].forEach(([da, k]) => rt(700, 430, Math.PI / 2 + da, 130 * k, 22, 3)); }
  s.water = []; { const RR = mwR(35); for (let i = 0; i < 18; i++) { const x = 380 + RR() * 640, y = 520 + RR() * 330, e = nG(s.D, {transform: `translate(${f1(x)} ${f1(y)})`}); s.water.push({e, d: wRain(e, 13, "#48cae4"), c: g19Crystal(e, 18, "#e0fbfc"), i}); } }
  s.frz = el("rect", {x: -900, y: 430, width: 3500, height: 2000, fill: "#caf0f8", opacity: 0}, s.D); s.DT = g19Thermo(s.D, 300, {min: -20, max: 20, zero: true, readout: true});
  s.lG = g19Label(s.D, "frozen ground", "#0077b6", 44); s.lR = g19Label(s.D, "roots: hardly any water", INK, 40); s.qD = chip(s.D, "❓ HOW DO WAXY NEEDLES HELP?", "#7b2cbf", {fs: 48});
  // E: one needle, huge: water inside, a wax coat outside
  s.E = nG(st); dB(s.E, "#d8f3dc", "#b7e4c7"); s.wind = [0, 1, 2, 3, 4, 5].map(i => el("path", {d: "M0 0 q60 -16 120 0 t120 0", stroke: "#fff", "stroke-width": 7, fill: "none", "stroke-linecap": "round", opacity: 0}, s.E));
  const ND = "M-560 -110 H520 Q640 -110 640 0 Q640 110 520 110 H-560 Q-620 110 -620 0 Q-620 -110 -560 -110 Z";
  el("path", {d: ND, fill: "none", stroke: "#fdfcdc", "stroke-width": 44, opacity: .75, transform: "translate(810 400)"}, s.E); s.wax = el("path", {d: ND, fill: "none", stroke: "#ffffff", "stroke-width": 12, "stroke-dasharray": "60 260", opacity: .9, transform: "translate(810 400)"}, s.E);
  el("path", xA({d: ND, fill: xGrad([[0, "#40916c"], [.5, "#2d6a4f"], [1, "#1b4332"]]), "stroke-width": 7, transform: "translate(810 400)"}), s.E);
  s.drops = []; { const RR = mwR(44); for (let i = 0; i < 14; i++) { const e = nG(s.E); wRain(e, 18, "#48cae4"); s.drops.push({e, x: -480 + RR() * 960, y: -60 + RR() * 120, ph: RR() * 6, w: .6 + RR() * .8}); } }
  s.lWax = g19Label(s.E, "wax coat", "#2d6a4f", 44); s.lIn = g19Label(s.E, "water stays inside 💧", "#0077b6", 44);
  s.coat = nG(s.E); el("path", xA({d: "M-70 -80 Q0 -110 70 -80 L95 70 Q0 92 -95 70 Z", fill: "#ffd60a", "stroke-width": 6}), s.coat); el("path", xA({d: "M-70 -80 Q-110 -20 -120 50 L-96 56 Q-90 0 -60 -40", fill: "#ffd60a", "stroke-width": 5}), s.coat);
  el("path", xA({d: "M70 -80 Q110 -20 120 50 L96 56 Q90 0 60 -40", fill: "#ffd60a", "stroke-width": 5}), s.coat); el("path", xA({d: "M-40 -96 Q0 -150 40 -96 Q0 -84 -40 -96 Z", fill: "#ffd60a", "stroke-width": 5}), s.coat);
  [[0, -50], [0, -10], [0, 30]].forEach(([x, y]) => el("circle", xA({cx: x, cy: y, r: 7, fill: "#f8f9fa", "stroke-width": 3}), s.coat)); s.rain = [0, 1, 2, 3].map(i => { const e = nG(s.coat); wRain(e, 12, "#90e0ef"); return e; });
  s.kE = chip(s.E, "✨ THE WAX KEEPS THE WATER IN", "#2d6a4f", {fs: 52}); s.tick = xTick(s.E, 50);
  s.T = tTrio(st);
  s.run = t => { const a = w => xW("fir1", w), b = w => xW("fir2", w), c = w => xW("fir3", w), d = w => xW("fir4", w), e = w => xW("fir5", w), t0 = SC.fir.t0, tZ = a("look"), tC = tSeg0("fir3") - .15, tD = tSeg0("fir4") - .15, tE = tSeg0("fir5") - .15;
    xVis(s.cam, t < tC); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, xIn(t, tD, tE)); xVis(s.E, t >= tE);
    const k = ease(ramp(t, tZ, tZ + 1.5)), z = Math.pow(1 / KZ, k); tf(s.cam, `translate(${f1(lerp(WX, 810, k))} ${f1(lerp(WY, 480, k))}) scale(${z.toFixed(4)}) translate(${-WX} ${-WY})`); s.park.run(t);
    popAt(s.cA, 470, 64, t, a("fir")); op(s.cA, on(t, a("fir"), tZ + .3, .25)); popAt(s.cB, 810, 70, t, tZ + 1.3); op(s.cB, on(t, tZ + 1.3, tC, .25));
    popAt(s.lBare, 400, 850, t, b("leaves")); op(s.lBare, on(t, b("leaves"), tC, .2)); popAt(s.lFir, 1130, 850, t, b("green")); op(s.lFir, on(t, b("green"), tC, .2));
    s.tw.run(t, ramp(t, c("shiny") - .3, c("shiny"))); tf(s.tw, `translate(810 ${540 + 6 * Math.sin(t * 1.1)}) rotate(${-4 + 1.5 * Math.sin(t * .8)}) scale(${lerp(1, 1.12, ramp(t, tC, tD))})`);
    popAt(s.lN, 560, 180, t, c("needles")); popAt(s.lW, 1060, 820, t, c("wax"));
    { const fz = ramp(t, d("freezes") - 1.1, d("freezes") - .1);   /* FIX 17 Dec (checker): the ground freezes and the labels show first; Basil reads them */ op(s.frz, .32 * fz); s.water.forEach(o => { const f = ramp(t, d("freezes") - .9 + o.i * .05, d("freezes") - .4 + o.i * .05); op(o.d, 1 - f); op(o.c, f); tf(o.c, `rotate(${10 * o.i})`); });
      tf(s.DT, `translate(1420 760) scale(${.9 * Math.max(0, pop(t, d("winter")))})`); s.DT.at(lerp(0, -8, ramp(t, d("winter"), d("freezes") + .8)));
      popAt(s.lG, 330, 640, t, d("freezes") - .55); popAt(s.lR, 700, 838, t, d("water") - .75); popAt(s.qD, 810, 70, t, xW("fir4b", "how") - .1); }
    s.wind.forEach((w, i) => { const u = ((t * .5 + i / 6) % 1); tf(w, `translate(${f1(-200 + 2000 * u)} ${[140, 660, 210, 600, 90, 700][i]})`); op(w, .6 * Math.sin(Math.PI * u)); });
    set(s.wax, "stroke-dashoffset", f1(-t * 140));
    s.drops.forEach((o, i) => { const x = o.x + 30 * Math.sin(t * o.w + o.ph), yy = o.y + 70 * Math.sin(t * o.w * 1.3 + o.ph * 2), y = Math.max(-80, Math.min(80, yy)); tf(o.e, `translate(${f1(810 + x)} ${f1(400 + y)}) scale(${Math.max(0, pop(t, tE + .1 + i * .04))})`); });
    popAt(s.lWax, 810, 210, t, e("wax")); popAt(s.lIn, 810, 610, t, e("keeps")); popAt(s.kE, 810, 70, t, e("keeps") + .1);
    tf(s.coat, `translate(1430 ${740 + 4 * Math.sin(t * 2)}) scale(${.9 * Math.max(0, pop(t, e("raincoat")))})`); s.rain.forEach((r, i) => { const u = ((t * .8 + i * .25) % 1); tf(r, `translate(${-70 + i * 46} ${-140 + 260 * u})`); op(r, Math.sin(Math.PI * u)); });
    popAt(s.tick, 1430, 560, t, e("dry")); s.T.run(t); };
  return s; })();

/* REINDEER (rein1-rein5): the old pictures, re-cued: A the storybook ("Santa story") -> B the tundra on "real", a magnifier finds the
   fur on "Look closely" -> C one hollow hair: air inside (Momo), warmth arrows bounce back (Pip) -> D the hooves spread like snowshoes
   (Basil) -> the stamp on "structural adaptations". */
{ const s = S.reindeer, st = s.A.parentNode; s.mag = nG(st); el("circle", {r: 150, fill: "#fff", opacity: .18}, s.mag); el("circle", {r: 150, fill: "none", stroke: INK, "stroke-width": 16}, s.mag); el("circle", {r: 150, fill: "none", stroke: "#adb5bd", "stroke-width": 8}, s.mag);
  el("path", {d: "M106 106 L220 220", stroke: INK, "stroke-width": 34, "stroke-linecap": "round"}, s.mag); el("path", {d: "M110 110 L214 214", stroke: "#6f4e37", "stroke-width": 22, "stroke-linecap": "round"}, s.mag);
  s.warm = [0, 1, 2, 3].map(i => el("path", {d: "M0 0 q20 -30 0 -60 q-20 -30 0 -60", stroke: "#f77f00", "stroke-width": 12, fill: "none", "stroke-linecap": "round", "marker-end": g19ArrowHead("#f77f00", 30)}, s.C));
  while (s.hoof.firstChild) s.hoof.firstChild.remove();
  el("path", xA({d: "M-58 -600 Q-70 -330 -52 -190 Q-58 -140 -62 -112 L62 -112 Q58 -140 52 -190 Q70 -330 58 -600 Z", fill: "#6f4a2c", "stroke-width": 7}), s.hoof);
  el("path", {d: "M-30 -560 Q-40 -360 -26 -220", stroke: "#8b5e3c", "stroke-width": 16, fill: "none", "stroke-linecap": "round"}, s.hoof);
  [[-1, 0], [1, 0]].forEach(([sd]) => el("ellipse", xA({cx: sd * 86, cy: -128, rx: 20, ry: 13, fill: "#2b1d14", "stroke-width": 4}), s.hoof));
  s.toe = [-1, 1].map(sd => { const q = nG(s.hoof); el("path", xA({d: `M${sd * 4} -128 Q${sd * 118} -124 ${sd * 156} -12 Q${sd * 158} 6 ${sd * 140} 8 L${sd * 12} 8 Q${sd * 2} -60 ${sd * 4} -128 Z`, fill: "#4a3426", "stroke-width": 7}), q);
    el("path", {d: `M${sd * 30} -110 Q${sd * 100} -100 ${sd * 128} -20`, stroke: "#6b5444", "stroke-width": 7, fill: "none", "stroke-linecap": "round"}, q); return q; });
  el("path", xA({d: "M-74 -262 Q0 -282 74 -262 L90 -126 l-14 14 l-10 -12 l-12 16 l-12 -14 l-12 16 l-12 -16 l-12 16 l-12 -14 l-12 16 l-10 -14 l-12 12 L-90 -126 Z", fill: "#efe3cf", "stroke-width": 5}), s.hoof);
  for (let i = 0; i < 9; i++) el("path", {d: `M${-62 + i * 15} ${-240 + (i % 2) * 14} l${(i % 3) - 1} 60`, stroke: "#cbb89a", "stroke-width": 4, "stroke-linecap": "round"}, s.hoof);
  s.T = tTrio(st);
  s.run = t => { const a = (w, f) => xW("rein1", w, f), r2 = w => xW("rein2", w), r3 = w => xW("rein3", w), r4 = w => xW("rein4", w), t0 = SC.reindeer.t0, tB = a("are") - .1, tC = a("hair") - .1, tD = r4("wide") - .15;
    xVis(s.A, t < tB); xVis(s.Bg, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    tf(s.book, `translate(${810 - 30 * ease(ramp(t, t0, tB))} ${520 + 10 * ease(ramp(t, t0, tB))}) scale(${Math.max(0, pop(t, t0 - .1)) * (1 + .07 * ease(ramp(t, t0 + .3, tB)))})`); popAt(s.cA, 810, 110, t, a("story"));
    const rx = lerp(300, 900, ramp(t, tB, tC)); tf(s.rd, `translate(${rx} 860)`); s.rd.legs.forEach((l, i) => tf(l, `translate(${[-120, -80, 110, 150][i]} -150) rotate(${14 * Math.sin((t - tB) * 7 + i * 1.6)})`)); s.snB.run(t); popAt(s.cB, 810, 70, t, tB + .15);
    popAt(s.mag, rx - 20, 650, t, a("look")); op(s.mag, xIn(t, a("look") - .05, tC) ? 1 : 0);
    s.air.forEach((o, i) => tf(o.e, `translate(${6 * Math.sin(t * 2 + i)} ${o.y0 + 10 * Math.sin(t * 1.5 + i)}) scale(${Math.max(0, pop(t, r2("air") + o.i * .05))})`)); popAt(s.cC, 810, 90, t, r3("trapped"));
    s.warm.forEach((w, i) => { const u = (((t - r3("warmth")) * .6 + i * .25) % 1 + 1) % 1, up = u < .5, x = 385 + i * 340; tf(w, `translate(${x} ${f1(up ? 760 - 300 * u * 2 : 460 + 300 * (u - .5) * 2)}) rotate(${up ? 0 : 180})`); op(w, t > r3("warmth") - .1 ? .9 : 0); });
    const sp0 = r4("spread"), sp = ease(ramp(t, sp0, sp0 + .6)), pd = Math.sin(Math.PI * ramp(t, sp0 - .3, sp0 + .9)), dn = 30 * ease(ramp(t, sp0 - .3, sp0 + .3));
    tf(s.hoof, `translate(560 ${760 + dn - 8 * pd}) scale(${1 + .04 * pd} ${1 - .04 * pd})`); op(s.dent, .8 * ease(ramp(t, sp0 - .1, sp0 + .4))); s.toe.forEach((e, i) => tf(e, `rotate(${(i ? -1 : 1) * 20 * sp} 0 -120)`));
    tf(s.shoe, `translate(1200 640) rotate(70) scale(${Math.max(0, pop(t, r4("snowshoes")))})`); op(s.shoe, 1 - ramp(t, xW("rein5", "structural") - .4, xW("rein5", "structural"))); popAt(s.cD, 810, 90, t, r4("hooves")); xStampRun(s.st, 1080, 450, t, xW("rein5", "structural"), -5);
    s.T.run(t, ramp(t, tSeg0("rein2") - .6, tSeg0("rein2") - .2)); }; }

/* ======================================================================================================================
   FEAST (feast1-feast4): four Christmas tables, 2 x 2, the camera visiting each on its words: Singapore (a log cake, a roast turkey),
   Kerala in India (a rich plum cake), the USA (a glazed roast ham, a roast turkey, gingerbread cookies), Sydney (cold prawns on ice, a
   pavlova, mangoes) -- the real Christmas favourites named in NPR, SBS, Kerala Tourism, Outlook Traveller, Time Out, the MICHELIN Guide and
   WTOP (sources in SCRIPT_v2_socratic.md). Families of every skin tone sit at the tables (heads, hands on the table, legs and shoes under
   it), chatting; candles flicker, steam rises from the hot food, cold mist sinks from the prawns' ice, the fairy lights chase. */
function fTurkey(p, k = .8) { const tk = nG(p, {transform: `scale(${k})`}); el("ellipse", xA({cy: 18, rx: 150, ry: 34, fill: "#e9ecef", "stroke-width": 5}), tk);
  el("path", xA({d: "M-110 10 Q-120 -78 -20 -88 Q90 -92 112 -20 Q118 8 96 14 Z", fill: xGrad([[0, "#d4823c"], [.6, "#a0522d"], [1, "#7a3b17"]]), "stroke-width": 6}), tk);
  el("path", {d: "M-80 -40 Q-20 -76 60 -62", stroke: "#f2c17d", "stroke-width": 12, fill: "none", "stroke-linecap": "round", opacity: .75}, tk);
  [[-1, -96], [1, 98]].forEach(([s2, x]) => { el("path", xA({d: `M${x - s2 * 30} -8 Q${x + s2 * 4} -46 ${x + s2 * 30} -36 Q${x + s2 * 40} -10 ${x + s2 * 8} 6 Z`, fill: "#8b4513", "stroke-width": 5}), tk);
    el("rect", xA({x: x + s2 * 28 - 6, y: -50, width: 12, height: 22, rx: 4, fill: "#fff", "stroke-width": 3}), tk); });
  [[-130, 14], [130, 14], [-60, 30], [70, 30]].forEach(([x, y]) => el("circle", {cx: x, cy: y, r: 9, fill: "#52b788", stroke: INK, "stroke-width": 2}, tk)); return tk; }
function fLog(p) { const g = nG(p), R = mwR(5); el("path", xA({d: "M-180 2 Q-186 -22 -156 -26 H156 Q186 -22 180 2 Q176 16 156 18 H-156 Q-176 16 -180 2 Z", fill: "#f8f9fa", "stroke-width": 5}), g);
  el("path", xA({d: "M-124 -98 H108 V-16 H-124 A22 41 0 0 1 -124 -98 Z", fill: xGrad([[0, "#7b4a2d"], [1, "#4a2a18"]]), "stroke-width": 6}), g);
  [-86, -72, -58, -44, -30].forEach((y, i) => el("path", {d: `M${-128 + (i % 2) * 10} ${y} Q-70 ${y - 7} -10 ${y + 2} Q50 ${y + 8} 104 ${y - 2}`, stroke: "#3b2314", "stroke-width": 4, fill: "none", opacity: .8}, g));
  el("ellipse", xA({cx: -40, cy: -60, rx: 12, ry: 8, fill: "#5a341f", "stroke-width": 3}), g);
  const E = nG(g, {transform: "translate(108 -57)"}); [[24, 41, "#3b2314"], [20, 35, "#f6e7cf"], [16, 28, "#8b5a3c"], [12, 21, "#f6e7cf"], [8, 14, "#8b5a3c"], [4, 7, "#f6e7cf"]].forEach(([rx, ry, f], i) => el("ellipse", i ? {rx, ry, fill: f} : xA({rx, ry, fill: f, "stroke-width": 5}), E));
  el("path", xA({d: "M-72 -94 V-124 H-28 V-96 Z", fill: "#6b3e26", "stroke-width": 5}), g); el("ellipse", xA({cx: -50, cy: -124, rx: 22, ry: 8, fill: "#f6e7cf", "stroke-width": 4}), g); el("ellipse", {cx: -50, cy: -124, rx: 10, ry: 3.5, fill: "#8b5a3c"}, g);
  for (let i = 0; i < 30; i++) el("circle", {cx: f1(-118 + R() * 220), cy: f1(-100 + R() * 16), r: f1(1.8 + R() * 2.4), fill: "#fff", opacity: .9}, g);
  const H = nG(g, {transform: "translate(34 -102)"}); [-1, 1].forEach(s => el("path", xA({d: `M0 0 Q${s * 18} -16 ${s * 40} -10 Q${s * 34} -2 ${s * 38} 6 Q${s * 26} 2 ${s * 20} 10 Q${s * 14} 2 0 0 Z`, fill: "#2d6a4f", "stroke-width": 3}), H));
  [[-7, -5], [7, -7], [0, 5]].forEach(([x, y]) => el("circle", xA({cx: x, cy: y, r: 7, fill: "#d00000", "stroke-width": 2.5}), H)); return g; }
function fPlum(p) { const g = nG(p), R = mwR(9), fr = () => ["#c1121f", "#c1121f", "#52b788", "#e9c46a", "#1b0d04", "#f1e3c3"][Math.floor(R() * 6)];
  el("ellipse", xA({cy: 2, rx: 205, ry: 28, fill: "#fdf0d5", "stroke-width": 5}), g); el("ellipse", {cy: 0, rx: 170, ry: 19, fill: "none", stroke: "#e9c46a", "stroke-width": 4}, g);
  el("path", xA({d: "M-176 -4 L-156 -20 H56 L36 -4 Z", fill: "#f1e3c3", "stroke-width": 3}), g);
  el("path", xA({d: "M-160 -14 V-86 H40 V-14 Z", fill: "#5a2d0c", "stroke-width": 5}), g); el("path", xA({d: "M-160 -86 L-136 -106 H64 L40 -86 Z", fill: "#7a3e12", "stroke-width": 5}), g);
  el("path", xA({d: "M40 -86 L64 -106 V-34 L40 -14 Z", fill: "#3b1a07", "stroke-width": 5}), g); for (let i = 0; i < 9; i++) el("circle", {cx: f1(45 + R() * 15), cy: f1(-84 + R() * 62), r: f1(2 + R() * 2.5), fill: fr()}, g);
  for (let i = 0; i < 12; i++) el("circle", {cx: f1(-150 + R() * 185), cy: f1(-80 + R() * 60), r: f1(2 + R() * 2), fill: "#3b1a07", opacity: .7}, g);
  [[110, -8, 8], [176, -6, 16]].forEach(([x, y, r]) => { const q = nG(g, {transform: `translate(${x} ${y}) rotate(${r})`});
    el("path", xA({d: "M-30 0 V-74 Q-30 -84 -20 -84 H20 Q30 -84 30 -74 V0 Z", fill: "#4a230e", "stroke-width": 5}), q); el("path", {d: "M-30 -74 Q-30 -84 -20 -84 H20 Q30 -84 30 -74", stroke: "#7a3e12", "stroke-width": 8, fill: "none"}, q);
    for (let i = 0; i < 24; i++) el("ellipse", {cx: f1(-24 + R() * 48), cy: f1(-76 + R() * 70), rx: f1(3 + R() * 4), ry: f1(2.5 + R() * 3), fill: fr()}, q); }); return g; }
function fHam(p) { const g = nG(p), H = "M-150 -6 Q-168 -70 -110 -112 Q-20 -150 80 -124 Q150 -100 150 -6 Z";
  el("ellipse", xA({cy: 4, rx: 190, ry: 32, fill: "#dee2e6", "stroke-width": 5}), g); el("ellipse", {cy: 0, rx: 160, ry: 22, fill: "#f8f9fa"}, g);
  el("path", xA({d: "M138 -40 Q170 -54 184 -42 Q198 -42 198 -29 Q198 -16 184 -18 Q170 -6 140 -16 Z", fill: "#fdf6ec", "stroke-width": 4}), g);
  el("path", xA({d: H, fill: xGrad([[0, "#ec8b45"], [.55, "#c1541b"], [1, "#923610"]]), "stroke-width": 6}), g); const c = xClip(g, ["path", {d: H}]);
  for (let i = -6; i <= 6; i++) { el("path", {d: `M${i * 40 - 120} 0 L${i * 40 + 20} -160`, stroke: "#7f2d0a", "stroke-width": 4, opacity: .7}, c); el("path", {d: `M${i * 40 + 120} 0 L${i * 40 - 20} -160`, stroke: "#7f2d0a", "stroke-width": 4, opacity: .7}, c); }
  for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) { const y = (40 * (i - j) - 240) / 1.75, x = 40 * i - 120 - .875 * y; if (y < -128 || y > -14 || Math.abs(x) > 140) continue; el("circle", {cx: f1(x), cy: f1(y), r: 4.5, fill: "#3b1f0e"}, c); }
  el("ellipse", {cx: -30, cy: -112, rx: 70, ry: 13, fill: "#fff", opacity: .3}, c);
  [[-70, -62], [10, -88], [88, -54]].forEach(([x, y]) => { el("ellipse", xA({cx: x, cy: y, rx: 24, ry: 18, fill: "#ffd60a", "stroke-width": 3.5}), g); el("ellipse", {cx: x, cy: y, rx: 9, ry: 7, fill: "#d00000", stroke: INK, "stroke-width": 2}, g); }); return g; }
function fGinger(p) { const g = nG(p); el("ellipse", xA({cy: 2, rx: 128, ry: 26, fill: "#fff", "stroke-width": 4}), g); el("ellipse", {cy: 0, rx: 100, ry: 17, fill: "none", stroke: "#dee2e6", "stroke-width": 3}, g);
  [[-66, -36, -10], [0, -48, 3], [66, -34, 12]].forEach(([x, y, r]) => { const m = nG(g, {transform: `translate(${x} ${y}) rotate(${r})`});
    el("path", xA({d: "M-11 -26 A15 15 0 1 1 11 -26 L30 -18 Q38 -12 30 -4 L13 -8 L20 26 Q20 34 11 33 L0 18 L-11 33 Q-20 34 -20 26 L-13 -8 L-30 -4 Q-38 -12 -30 -18 Z", fill: "#b5651d", "stroke-width": 3.5}), m);
    el("path", {d: "M-27 -16 q3 4 0 8 M27 -16 q-3 4 0 8 M-17 22 q4 3 8 0 M9 22 q4 3 8 0", stroke: "#fff", "stroke-width": 3, fill: "none", "stroke-linecap": "round"}, m);
    [-5, 5].forEach(ex => el("circle", {cx: ex, cy: -40, r: 2.6, fill: "#fff"}, m)); el("path", {d: "M-5 -33 Q0 -29 5 -33", stroke: "#fff", "stroke-width": 2.4, fill: "none"}, m);
    [[-12, "#e63946"], [0, "#2d6a4f"], [12, "#ffd60a"]].forEach(([by, c]) => el("circle", {cx: 0, cy: by, r: 3.6, fill: c, stroke: INK, "stroke-width": 1.5}, m)); }); return g; }
function fPrawns(p) { const g = nG(p), R = mwR(13); el("ellipse", xA({cy: 6, rx: 160, ry: 24, fill: "#e9ecef", "stroke-width": 4}), g);
  el("path", xA({d: "M-130 -50 Q-124 10 0 14 Q124 10 130 -50 Z", fill: xGrad([[0, "#f1f3f5"], [1, "#adb5bd"]]), "stroke-width": 5}), g); el("ellipse", xA({cy: -50, rx: 130, ry: 24, fill: "#e0fbfc", "stroke-width": 5}), g);
  for (let i = 0; i < 14; i++) { const x = -105 + R() * 210, y = -62 + R() * 20; el("rect", {x: f1(x - 12), y: f1(y - 10), width: 24, height: 20, rx: 5, fill: "#fff", stroke: "#90e0ef", "stroke-width": 2.5, transform: `rotate(${f1((R() - .5) * 40)} ${f1(x)} ${f1(y)})`}, g); }
  const prawn = (x, y, r, s) => { const q = nG(g, {transform: `translate(${x} ${y}) rotate(${r}) scale(${s})`});
    for (let k = 0; k < 6; k++) { const a = (200 + k * 42) * mD, cx = Math.cos(a) * 24, cy = Math.sin(a) * 24, w = 17 - k * 1.8, rot = `rotate(${f1(a / mD + 90)} ${f1(cx)} ${f1(cy)})`;
      el("ellipse", {cx: f1(cx), cy: f1(cy), rx: f1(w), ry: f1(w * .8), fill: k % 2 ? "#ff8c69" : "#ff7f50", stroke: INK, "stroke-width": 2.5, transform: rot}, q);
      el("path", {d: `M${f1(cx - w * .55)} ${f1(cy)} H${f1(cx + w * .55)}`, stroke: "#fff1e6", "stroke-width": 2.5, transform: rot, opacity: .9}, q); }
    const ae = (200 + 6 * 42) * mD, tx2 = Math.cos(ae) * 24, ty2 = Math.sin(ae) * 24; el("path", xA({d: `M${f1(tx2)} ${f1(ty2)} l-12 14 l10 2 l2 -12 l12 10 l2 -12 Z`, fill: "#e85d04", "stroke-width": 2.5}), q);
    el("circle", {cx: -30, cy: -12, r: 3, fill: INK}, q); el("path", {d: "M-34 -14 Q-60 -40 -80 -30 M-34 -12 Q-62 -20 -84 -6", stroke: "#e85d04", "stroke-width": 2, fill: "none"}, q); };
  [[-80, -66, -15, 1], [-24, -78, 12, 1.05], [34, -70, -4, 1], [88, -64, 22, .95], [118, -40, 70, .9], [-118, -36, -70, .9]].forEach(q => prawn(...q));
  [[-140, -38, -24], [138, -38, 26]].forEach(([x, y, r]) => { const w = nG(g, {transform: `translate(${x} ${y}) rotate(${r})`}); el("path", xA({d: "M-22 0 A22 22 0 0 1 22 0 Z", fill: "#ffd60a", "stroke-width": 3}), w); el("path", {d: "M0 0 V-17 M0 0 L-13 -11 M0 0 L13 -11", stroke: "#fff8c2", "stroke-width": 3}, w); });
  g.mist = [0, 1, 2].map(() => el("path", {d: "M0 0 q-14 10 0 22 q14 10 0 22", stroke: "#e0fbfc", "stroke-width": 8, fill: "none", "stroke-linecap": "round", opacity: 0}, g));
  g.run = t => g.mist.forEach((m, i) => { const k = (t * .35 + i * .33) % 1; tf(m, `translate(${f1(-70 + i * 70 + 10 * Math.sin(t + i))} ${f1(-40 + 40 * k)})`); op(m, .5 * Math.sin(Math.PI * k)); }); return g; }
function fPavlova(p) { const g = nG(p); el("ellipse", xA({cy: 4, rx: 175, ry: 28, fill: "#fff", "stroke-width": 5}), g);
  el("path", xA({d: "M-145 -8 Q-158 -40 -140 -76 Q-70 -92 0 -90 Q70 -92 140 -76 Q158 -40 145 -8 Q70 8 0 6 Q-70 8 -145 -8 Z", fill: xGrad([[0, "#fffaf2"], [1, "#f0dcbc"]]), "stroke-width": 5}), g);
  for (let i = 0; i < 9; i++) { const x = -125 + i * 31; el("path", {d: `M${x} -70 Q${x + 6} -40 ${x - 2} -10`, stroke: "#e6cfa8", "stroke-width": 4, fill: "none", opacity: .8}, g); }
  el("path", xA({d: "M-132 -78 Q-122 -112 -90 -100 Q-72 -126 -40 -108 Q-14 -132 16 -110 Q44 -130 70 -106 Q100 -124 118 -98 Q140 -96 132 -76 Q0 -64 -132 -78 Z", fill: "#fffdf7", "stroke-width": 4}), g);
  [[-82, -98], [42, -106]].forEach(([x, y]) => { el("circle", xA({cx: x, cy: y, r: 20, fill: "#7cb518", "stroke-width": 3}), g); el("circle", {cx: x, cy: y, r: 13, fill: "#b5e48c"}, g); for (let k = 0; k < 8; k++) el("circle", {cx: f1(x + 9 * Math.cos(k * .785)), cy: f1(y + 9 * Math.sin(k * .785)), r: 1.8, fill: INK}, g); el("circle", {cx: x, cy: y, r: 4, fill: "#f8f9fa"}, g); });
  [[-40, -112], [88, -100], [0, -98], [-110, -86]].forEach(([x, y]) => { const s2 = nG(g, {transform: `translate(${x} ${y})`}); el("path", xA({d: "M0 14 Q-18 0 -14 -10 Q-8 -18 0 -12 Q8 -18 14 -10 Q18 0 0 14 Z", fill: "#e63946", "stroke-width": 2.5}), s2);
    [[-6, -4], [5, -3], [0, 4], [-3, -9]].forEach(([sx, sy]) => el("circle", {cx: sx, cy: sy, r: 1.4, fill: "#ffe066"}, s2)); el("path", {d: "M-7 -13 L0 -19 L7 -13", stroke: "#2d6a4f", "stroke-width": 4, fill: "none", "stroke-linecap": "round"}, s2); });
  [[-60, -90], [-18, -92], [60, -88], [112, -92], [20, -118]].forEach(([x, y]) => { el("circle", {cx: x, cy: y, r: 7, fill: "#3d348b", stroke: INK, "stroke-width": 2}, g); el("circle", {cx: x - 2, cy: y - 2, r: 2, fill: "#fff", opacity: .7}, g); });
  [[-12, -84], [104, -108]].forEach(([x, y]) => { el("ellipse", {cx: x, cy: y, rx: 16, ry: 8, fill: "#f9c74f", stroke: "#e85d04", "stroke-width": 2}, g); [[-6, -1], [0, 2], [6, -2], [2, -4]].forEach(([sx, sy]) => el("circle", {cx: x + sx, cy: y + sy, r: 1.8, fill: INK}, g)); });
  return g; }
function fMangoes(p) { const g = nG(p); el("ellipse", xA({cy: 2, rx: 150, ry: 26, fill: "#fff", "stroke-width": 4}), g);
  const mango = (x, y, r, s) => { const m = nG(g, {transform: `translate(${x} ${y}) rotate(${r}) scale(${s})`});
    el("path", xA({d: "M-58 0 Q-74 -40 -46 -66 Q-10 -90 30 -70 Q62 -50 50 -14 Q38 14 -10 14 Q-44 14 -58 0 Z", fill: xGrad([[0, "#90be6d"], [.35, "#f9c74f"], [.75, "#f8961e"], [1, "#e63946"]], "linearGradient", {x1: 0, y1: 0, x2: 1, y2: 1}), "stroke-width": 4}), m);
    el("ellipse", {cx: -18, cy: -50, rx: 18, ry: 8, fill: "#fff", opacity: .35, transform: "rotate(-25 -18 -50)"}, m); el("path", {d: "M-46 -64 q-4 -12 4 -18", stroke: INK, "stroke-width": 4, fill: "none"}, m);
    el("path", xA({d: "M-44 -78 Q-20 -104 6 -92 Q-16 -78 -44 -78 Z", fill: "#2d6a4f", "stroke-width": 3}), m); };
  mango(-70, -12, -8, 1); mango(14, -8, 6, .95);
  const h = nG(g, {transform: "translate(100 -16)"}); el("path", xA({d: "M-44 10 Q-50 -30 -20 -44 Q20 -54 44 -24 Q54 4 30 14 Q-10 22 -44 10 Z", fill: "#90be6d", "stroke-width": 4}), h);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) el("rect", {x: -38 + c * 19 + (r % 2) * 4, y: -40 + r * 16, width: 16, height: 14, rx: 3, fill: "#ffb703", stroke: "#e85d04", "stroke-width": 2}, h); return g; }
/* a table with its family: o.people [[x, skin, hair, top, {longHair, hat, legs, shoe, knit}]], o.cloth [top, front, trim], o.dish(g),
   o.candles [x], o.steam [[x, y]]; g.run(t) */
function tTable(p, o) { const g = nG(p), FL = 880, hand = (q, x, y, sk) => el("circle", xA({cx: x, cy: y, r: 15, fill: sk, "stroke-width": 4}), q);
  el("ellipse", {cx: 810, cy: FL + 12, rx: 780, ry: 42, fill: "#000", opacity: .12}, g);
  g.pp = o.people.map(([x, sk, hair, col, ho], i) => { const q = nG(g); ho = ho || {};
    el("rect", xA({x: x - 62, y: 470, width: 124, height: 240, rx: 18, fill: o.chair || "#9c6644", "stroke-width": 6}), q); el("rect", {x: x - 46, y: 490, width: 92, height: 26, rx: 8, fill: "#fff", opacity: .18}, q);
    [-56, 50].forEach(dx => el("rect", xA({x: x + dx, y: 760, width: 12, height: FL - 760, fill: "#7f5539", "stroke-width": 4}), q));
    [-24, 10].forEach(dx => { el("rect", xA({x: x + dx, y: 756, width: 16, height: FL - 768, fill: ho.legs || "#343a40", "stroke-width": 4}), q);
      el("path", xA({d: `M${x + dx - 6} ${FL - 2} Q${x + dx - 6} ${FL - 20} ${x + dx + 8} ${FL - 20} Q${x + dx + 30} ${FL - 18} ${x + dx + 30} ${FL - 2} Z`, fill: ho.shoe || "#212529", "stroke-width": 4}), q); });
    q.body = nG(q); el("path", xA({d: `M${x - 70} 700 Q${x - 74} 600 ${x - 46} 586 Q${x} 572 ${x + 46} 586 Q${x + 74} 600 ${x + 70} 700 Z`, fill: col, "stroke-width": 6}), q.body);
    if (ho.knit) el("path", {d: `M${x - 62} 640 l16 -12 l16 12 l16 -12 l16 12 l16 -12 l16 12 l16 -12 l14 10`, stroke: ho.knit, "stroke-width": 6, fill: "none", "stroke-linejoin": "round"}, q.body);
    el("path", {d: `M${x - 18} 584 L${x} 604 L${x + 18} 584`, stroke: INK, "stroke-width": 4, fill: "none"}, q.body);
    q.head = dSeatFace(q.body, x, 530, sk, hair, [1, 0, -1][i % 3], ho);
    if (ho.hat) { el("path", xA({d: "M-36 -26 Q-30 -72 10 -88 Q46 -94 64 -58 L52 -50 Q38 -70 16 -64 Q34 -42 36 -26 Z", fill: "#d62828", "stroke-width": 4}), q.head);
      el("rect", xA({x: -42, y: -34, width: 84, height: 18, rx: 9, fill: "#fff", "stroke-width": 4}), q.head); el("circle", xA({cx: 60, cy: -52, r: 11, fill: "#fff", "stroke-width": 3}), q.head); }
    q.x = x; q.sk = sk; q.col = col; q.i = i; return q; });
  const C = o.cloth || ["#fefae0", "#fffaf0", "#e9c46a"];
  el("path", xA({d: "M300 650 H1320 L1370 706 H250 Z", fill: C[0], "stroke-width": 6}), g); if (C[2]) el("path", {d: "M272 694 H1348", stroke: C[2], "stroke-width": 6, opacity: .85}, g);
  el("path", xA({d: "M250 706 H1370 V742 Q1340 760 1310 742 Q1280 760 1250 742 H370 Q340 760 310 742 Q280 760 250 742 Z", fill: C[1], "stroke-width": 6}), g); if (C[2]) el("path", {d: "M253 728 H1367", stroke: C[2], "stroke-width": 9}, g);
  [280, 1330].forEach(x => el("rect", xA({x: x - 12, y: 750, width: 24, height: FL - 750, fill: o.legCol || "#9c6644", "stroke-width": 5}), g));
  g.pp.forEach(q => { q.armL = nG(g); q.armR = nG(g);
    el("path", xA({d: `M${q.x - 60} 610 Q${q.x - 90} 660 ${q.x - 70} 672`, fill: "none", stroke: q.col, "stroke-width": 26}), q.armL); hand(q.armL, q.x - 68, 676, q.sk);
    el("path", xA({d: `M${q.x + 60} 610 Q${q.x + 90} 660 ${q.x + 70} 672`, fill: "none", stroke: q.col, "stroke-width": 26}), q.armR); hand(q.armR, q.x + 68, 676, q.sk); });
  g.fl = (o.candles || []).map(x => { el("rect", xA({x: x - 9, y: 598, width: 18, height: 58, rx: 4, fill: "#fff3b0", "stroke-width": 4}), g); el("ellipse", xA({cx: x, cy: 658, rx: 22, ry: 7, fill: "#ffd166", "stroke-width": 3}), g);
    const f = nG(g); f.x = x; el("ellipse", {cy: -10, rx: 26, ry: 32, fill: "#ffd166", opacity: .4, filter: "url(#blur)"}, f); el("path", xA({d: "M0 -30 Q12 -10 0 2 Q-12 -10 0 -30 Z", fill: "#ff9f1c", "stroke-width": 3}), f); return f; });
  g.dishes = o.dish ? o.dish(g) : [];
  g.steam = (o.steam || []).map(([x, y], i) => { const e = el("path", {d: "M0 0 q-12 -18 0 -36 q12 -18 0 -36", stroke: "#fff", "stroke-width": 7, fill: "none", "stroke-linecap": "round", opacity: 0}, g); e.x = x; e.y = y; e.i = i; return e; });
  g.run = t => { g.pp.forEach((q, i) => { tf(q.body, `translate(${q.x} 700) rotate(${f1(1.5 * Math.sin(t * 1.3 + i * 2))}) translate(${-q.x} -700)`); tf(q.head, `translate(${q.x} ${f1(530 + 2 * Math.sin(t * 2.6 + i))}) rotate(${f1(5 * Math.sin(t * 1.1 + i * 1.7))})`);
      tf(q.armL, `rotate(${f1(-4 * Math.max(0, Math.sin(t * .9 + i * 2.3)))} ${q.x - 60} 610)`); tf(q.armR, `rotate(${f1(5 * Math.max(0, Math.sin(t * 1.2 + i * 1.1)))} ${q.x + 60} 610)`); });
    g.fl.forEach((f, i) => tf(f, `translate(${f.x} 594) scale(${(1 + .12 * Math.sin(t * 13 + i * 2) + .06 * Math.sin(t * 23 + i)).toFixed(3)} ${(1 + .18 * Math.sin(t * 11 + i)).toFixed(3)}) rotate(${f1(5 * Math.sin(t * 7 + i))})`));
    g.steam.forEach(s2 => { const k = ((t * .55 + s2.i * .23) % 1); tf(s2, `translate(${f1(s2.x + 8 * Math.sin(t * 2 + s2.i))} ${f1(s2.y - 70 * k)}) scale(${(.7 + .5 * k).toFixed(3)})`); op(s2, .7 * Math.sin(Math.PI * k)); });
    g.dishes.forEach(d => d.run && d.run(t)); };
  return g; }
function tPalm(p, x, y, h, lean = 1) { const g = nG(p, {transform: `translate(${x} ${y})`}); el("path", xA({d: `M-9 0 Q${lean * h * .12} ${-h * .5} ${lean * h * .2} ${-h} L${lean * h * .2 + 10} ${-h + 4} Q${lean * h * .12 + 14} ${-h * .5} 9 0 Z`, fill: "#8d6e63", "stroke-width": 4}), g);
  for (let i = 0; i < 7; i++) { const a = (-170 + i * 27) * mD, tx = lean * h * .2 + 5, ty = -h, ex = tx + Math.cos(a) * h * .42, ey = ty + Math.sin(a) * h * .3 + h * .12;
    el("path", xA({d: `M${f1(tx)} ${f1(ty)} Q${f1((tx + ex) / 2)} ${f1(ty - h * .12)} ${f1(ex)} ${f1(ey)} Q${f1((tx + ex) / 2)} ${f1(ty - h * .04)} ${f1(tx)} ${f1(ty)} Z`, fill: i % 2 ? "#2d6a4f" : "#40916c", "stroke-width": 3}), g); }
  [[-8, 6], [8, 8], [0, 14]].forEach(([dx, dy]) => el("circle", xA({cx: lean * h * .2 + 5 + dx, cy: -h + dy, r: 7, fill: "#6f4e37", "stroke-width": 2}), g)); return g; }
function tWin(p, x, y, w, h, view, o = {}) { const g = nG(p, {transform: `translate(${x} ${y})`}), fc = o.frame || "#f8f9fa";
  el("rect", xA({x: -w / 2 - 16, y: -h / 2 - 16, width: w + 32, height: h + 32, rx: 8, fill: fc, "stroke-width": 7}), g);
  const c = xClip(g, ["rect", {x: -w / 2, y: -h / 2, width: w, height: h}]); view(c, w, h);
  el("path", {d: `M0 ${-h / 2} V${h / 2} M${-w / 2} ${-h / 6} H${w / 2}`, stroke: fc, "stroke-width": 12}, g);
  el("rect", xA({x: -w / 2 - 30, y: h / 2 + 10, width: w + 60, height: 22, rx: 6, fill: fc, "stroke-width": 6}), g); return g; }
tKill("feast");
S.feast = (() => { const s = scene("feast", "#240046", "#3c096c"), st = xWhole(s); s.W = nG(st); s.sec = [];
  const SEC = (i, name, col) => { const ox = (i % 2) * 2000, oy = Math.floor(i / 2) * 1180, g = nG(s.W, {transform: `translate(${ox} ${oy})`}); g.c = xClip(g, ["rect", {x: -150, y: -60, width: 1920, height: 1080, rx: 26}]);
    g.ox = ox; g.oy = oy; g.name = name; g.col = col; s.sec.push(g); return g; };
  const hdb = (c, w, h) => { el("rect", {x: -w, y: -h, width: 2 * w, height: 2 * h, fill: xGrad([[0, "#4ea8de"], [1, "#caf0f8"]])}, c); el("circle", {cx: -w * .55, cy: -h * .45, r: 60, fill: "#fff3b0", filter: "url(#blur)", opacity: .9}, c);
    [[-260, 60, 120, 230, "#f1faee", "#e76f51"], [-90, 90, 110, 200, "#e5e5e5", "#2a9d8f"], [70, 40, 130, 260, "#ffe5d9", "#457b9d"], [230, 80, 110, 220, "#fefae0", "#e9c46a"]].forEach(([x, y, bw, bh, f, r]) => {
      el("rect", {x, y: y - bh / 2, width: bw, height: bh + 200, fill: f}, c); el("rect", {x, y: y - bh / 2 - 10, width: bw, height: 12, fill: r}, c);
      for (let rr = 0; rr < 9; rr++) for (let k = 0; k < 3; k++) el("rect", {x: x + 10 + k * bw / 3.2, y: y - bh / 2 + 10 + rr * 26, width: bw / 5, height: 12, fill: "#a8dadc", opacity: .85}, c); }); tPalm(c, 220, h / 2 + 40, 300, -1); };
  // 0 SINGAPORE: warm walls, a window onto HDB blocks in the sun, a decorated fir, fairy lights; a log cake and a roast turkey
  { const g = SEC(0, "🇸🇬 SINGAPORE", "#d62828"), c = g.c; el("rect", {x: -150, y: -60, width: 1920, height: 1080, fill: xGrad([[0, "#ffe8d6"], [1, "#f6c7a0"]])}, c);
    el("rect", {x: -150, y: 880, width: 1920, height: 200, fill: "#b5835a"}, c); for (let i = 0; i < 12; i++) el("path", {d: `M${-150 + i * 170} 880 V1020`, stroke: "#9c6b43", "stroke-width": 4}, c);
    tWin(c, 810, 250, 620, 320, hdb); g.L = g19Lights(c, [[-150, 30], [300, 84], [810, 46], [1320, 84], [1770, 30]], 22, {r: 9});
    const tr = g19Fir(c, 420, {snow: false, gifts: 3, sd: 3}); tf(tr, "translate(1375 880) scale(.84)");   /* FIX 17 Dec (round 2, final polish): the tree stands right of the table; a little smaller and further left, so it and its gifts stay clear of Basil */
    g.t = tTable(c, {people: [[430, "#f1c27d", "#d9d9d9", "#e63946", {longHair: true}], [810, "#8d5524", "#1b1b1b", "#06d6a0", {}], [1190, "#c68642", "#2b2b2b", "#ffb703", {longHair: true}]],
      cloth: ["#e63946", "#c1121f", "#ffd166"], candles: [300, 1320], steam: [[1010, 590], [1070, 584], [1120, 592]],
      dish: t => { const a = fLog(t); tf(a, "translate(560 690)"); const b = fTurkey(t, .82); tf(b, "translate(1070 676)"); return []; }});
    g.lab = [["log cake", 560, 820, ["feast2", "log"]], ["roast turkey", 1070, 820, ["feast2", "turkey"]]]; }
  // 1 KERALA, INDIA: lime-washed walls, a wooden window onto coconut palms and paddy fields, a paper star lantern, a cream-and-gold
  //   (kasavu) cloth; a rich plum cake, cut
  { const g = SEC(1, "🇮🇳 KERALA, INDIA", "#f77f00"), c = g.c; el("rect", {x: -150, y: -60, width: 1920, height: 1080, fill: xGrad([[0, "#fefae0"], [1, "#efe3c2"]])}, c);
    el("rect", {x: -150, y: 880, width: 1920, height: 200, fill: "#9c4f2e"}, c); for (let i = 0; i < 24; i++) el("rect", {x: -150 + i * 84, y: 880, width: 80, height: 140, fill: i % 2 ? "#a65a36" : "#8f4527", opacity: .9}, c);
    tWin(c, 810, 250, 620, 320, (v, w, h) => { el("rect", {x: -w, y: -h, width: 2 * w, height: 2 * h, fill: xGrad([[0, "#90e0ef"], [1, "#fff1d0"]])}, v); el("rect", {x: -w, y: 60, width: 2 * w, height: h, fill: "#80b918"}, v);
      for (let i = 0; i < 6; i++) el("path", {d: `M${-w} ${80 + i * 16} H${w}`, stroke: "#55a630", "stroke-width": 4}, v); tPalm(v, -200, 90, 230, 1); tPalm(v, 40, 80, 260, -1); tPalm(v, 230, 96, 210, 1); }, {frame: "#7f5539"});
    g.L = g19Lights(c, [[-150, 40], [300, 90], [810, 52], [1320, 90], [1770, 40]], 22, {r: 9, cols: ["#ffd60a", "#ff595e", "#ffffff", "#8ac926"]});
    g.star = dStar(c, 78, "#ff4d6d"); g.star2 = dStar(c, 54, "#ffd60a");
    g.t = tTable(c, {people: [[430, "#8d5524", "#1b1b1b", "#e9c46a", {longHair: true}], [810, "#6f4518", "#1b1b1b", "#ffffff", {}], [1190, "#a0662f", "#1b1b1b", "#f72585", {longHair: true}]],
      cloth: ["#fffaf0", "#fffaf0", "#d4a017"], candles: [300, 1320], dish: t => { const a = fPlum(t); tf(a, "translate(790 690)"); return []; }});
    g.lab = [["plum cake", 790, 820, ["feast2", "plum"]]]; }
  // 2 THE USA: a cosy room at night, snow falling outside the window, a wreath; a glazed roast ham, a roast turkey, gingerbread cookies
  { const g = SEC(2, "🇺🇸 THE USA", "#4361ee"), c = g.c; el("rect", {x: -150, y: -60, width: 1920, height: 1080, fill: xGrad([[0, "#2d6a4f"], [1, "#1b4332"]])}, c);
    for (let i = 0; i < 24; i++) el("rect", {x: -150 + i * 80, y: -60, width: 6, height: 940, fill: "#ffd166", opacity: .16}, c);
    el("rect", {x: -150, y: 880, width: 1920, height: 200, fill: "#7f4f24"}, c); el("rect", {x: -150, y: 860, width: 1920, height: 22, fill: "#f8f9fa", stroke: INK, "stroke-width": 4}, c);
    tWin(c, 810, 250, 620, 320, (v, w, h) => { el("rect", {x: -w, y: -h, width: 2 * w, height: 2 * h, fill: xGrad([[0, "#0b1d3a"], [1, "#274c77"]])}, v);
      [[-300, 40, 150, 200], [-130, 20, 140, 230], [30, 50, 160, 190], [210, 10, 150, 240]].forEach(([x, y, bw, bh], i) => { el("rect", {x, y, width: bw, height: bh, fill: "#3c3c5a"}, v); el("rect", {x: x - 6, y: y - 10, width: bw + 12, height: 16, rx: 6, fill: "#f8f9fa"}, v);
        for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) el("rect", {x: x + 14 + k * bw / 3.2, y: y + 24 + r * 40, width: bw / 5, height: 22, fill: (r + k + i) % 3 ? "#ffd166" : "#22223b"}, v); });
      el("rect", {x: -w, y: 136, width: 2 * w, height: 40, fill: "#f8fafc"}, v); g.sn = dSnow(nG(v, {transform: "scale(.36) translate(-810 -480)"}), 30, 19, 1.4); }, {frame: "#f8f9fa"});
    { const wr = nG(c, {transform: "translate(810 250)"}); el("circle", {r: 66, fill: "none", stroke: INK, "stroke-width": 36}, wr); el("circle", {r: 66, fill: "none", stroke: "#2d6a4f", "stroke-width": 28}, wr);
      for (let i = 0; i < 10; i++) el("circle", xA({cx: f1(66 * Math.cos(i * .628)), cy: f1(66 * Math.sin(i * .628)), r: 7, fill: "#d00000", "stroke-width": 2}), wr);
      el("path", xA({d: "M0 62 L-34 92 L-20 98 L0 76 L20 98 L34 92 Z", fill: "#d62828", "stroke-width": 3}), wr); g.wr = wr; }
    g.L = g19Lights(c, [[-150, 36], [300, 86], [810, 48], [1320, 86], [1770, 36]], 22, {r: 9});
    g.t = tTable(c, {people: [[430, "#5c3a21", "#1b1b1b", "#c1121f", {knit: "#ffffff"}], [810, "#ffdbac", "#b5651d", "#2d6a4f", {longHair: true, knit: "#ffd166"}], [1190, "#d8a06a", "#3b2a20", "#4361ee", {hat: true}]],
      cloth: ["#f1faee", "#c1121f", "#2d6a4f"], candles: [826], steam: [[520, 560], [580, 552], [640, 560], [990, 596], [1040, 590]],
      dish: t => { const a = fHam(t); tf(a, "translate(570 690)"); const b = fTurkey(t, .55); tf(b, "translate(1020 680)"); const d = fGinger(t); tf(d, "translate(1225 694)"); return []; }});
    g.lab = [["roast ham", 570, 820, ["feast3", "ham"]], ["or turkey", 990, 820, ["feast3", "turkey"]], ["gingerbread", 1330, 820, ["feast3", "gingerbread"]]]; }
  // 3 SYDNEY, AUSTRALIA: lunch outdoors in the summer sun, the harbour and the Opera House behind; summer clothes, Santa hats, sandals;
  //   cold prawns on ice, a pavlova, mangoes
  { const g = SEC(3, "🇦🇺 SYDNEY, AUSTRALIA", "#0096c7"), c = g.c; el("rect", {x: -150, y: -60, width: 1920, height: 1080, fill: xGrad([[0, "#48cae4"], [.5, "#ade8f4"], [1, "#caf0f8"]])}, c);
    g.sun = g19Sun(c, 70); tf(g.sun, "translate(80 70)");
    el("rect", {x: -150, y: 420, width: 1920, height: 140, fill: xGrad([[0, "#0077b6"], [1, "#00b4d8"]])}, c);
    { const oh = nG(c, {transform: "translate(1180 424)"}); [[-120, 60, 70], [-60, 80, 96], [10, 70, 84], [70, 56, 62]].forEach(([x, w, h]) => el("path", xA({d: `M${x} 0 Q${x + w * .1} ${-h} ${x + w} ${-h * 1.05} Q${x + w * .55} ${-h * .5} ${x + w * .6} 0 Z`, fill: "#fdfdfd", "stroke-width": 3}), oh)); el("rect", {x: -140, y: -4, width: 230, height: 10, fill: "#e9c46a"}, oh); }
    g.gl = [0, 1, 2, 3, 4, 5, 6].map(i => el("path", {d: "M0 0 H40", stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round", opacity: 0}, c));
    el("rect", {x: -150, y: 556, width: 1920, height: 330, fill: "#f4d58d"}, c); el("rect", {x: -150, y: 880, width: 1920, height: 200, fill: "#c8a27a"}, c); for (let i = 0; i < 9; i++) el("path", {d: `M-150 ${892 + i * 16} H1770`, stroke: "#a98467", "stroke-width": 3}, c);
    const tr = g19Fir(c, 330, {snow: false, gifts: 2, sd: 6}); tf(tr, "translate(1405 880) scale(.86)");   /* FIX 17 Dec (round 2, final polish): a little smaller and further left, clear of Basil */
    g.t = tTable(c, {people: [[430, "#e0ac69", "#1b1b1b", "#48cae4", {hat: true, legs: "#e0ac69", shoe: "#b08968"}], [810, "#f1c27d", "#e9c46a", "#ffffff", {longHair: true, hat: true, legs: "#f1c27d", shoe: "#b08968"}], [1190, "#8d5524", "#2b2b2b", "#f77f00", {legs: "#8d5524", shoe: "#495057"}]],
      cloth: ["#caf0f8", "#a2d2ff", "#ffffff"], legCol: "#e9ecef", chair: "#e9ecef",
      dish: t => { const a = fPrawns(t); tf(a, "translate(500 690)"); const b = fPavlova(t); tf(b, "translate(830 690)"); const d = fMangoes(t); tf(d, "translate(1150 694)"); return [a]; }});
    g.lab = [["cold prawns", 490, 820, ["feast4", "prawns"]], ["pavlova", 830, 820, ["feast4", "pavlova"]], ["mangoes", 1160, 820, ["feast4", "mangoes"]]]; }
  s.sec.forEach((g, j) => { el("rect", {x: -150, y: -60, width: 1920, height: 1080, rx: 26, fill: "none", stroke: "#fff", "stroke-width": 14}, g); g.big = chip(g, g.name, g.col, {fs: 104}); tf(g.big, `translate(810 ${j < 2 ? 930 : 60})`);
    g.labs = g.lab.map(([txt, x, y, cue]) => { const e = g19Label(st, txt, INK, 46); e.x = x; e.y = y; e.cue = cue; return e; }); });
  s.cc = s.sec.map(g => chip(st, g.name, g.col, {fs: 50})); s.T = tTrio(st);
  s.run = t => { const t0 = SC.feast.t0, tS = xW("feast2", "singapore") - .45, tK = xW("feast2", "kerala") - .45, tU = xW("feast3", "usa") - .55, tY = xW("feast4", "sydney") - .55, tO = xW("feast4", "summer") - .1;
    const OV = [1810, 1070, .45], P = i => [810 + s.sec[i].ox, 480 + s.sec[i].oy, 1], mid = (i, j) => [(P(i)[0] + P(j)[0]) / 2, (P(i)[1] + P(j)[1]) / 2, .62];
    const K = [[t0 - 1, ...OV], [tS, ...OV], [tS + .9, ...P(0)], [tK, ...P(0)], [tK + .45, ...mid(0, 1)], [tK + .9, ...P(1)], [tU, ...P(1)], [tU + .45, ...mid(1, 2)], [tU + .9, ...P(2)], [tY, ...P(2)], [tY + .45, ...mid(2, 3)], [tY + .9, ...P(3)], [tO, ...P(3)], [tO + 1.2, ...OV]];
    let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const A = K[i], B = K[i + 1], u = ease(clamp((t - A[0]) / Math.max(.01, B[0] - A[0]))), cx = lerp(A[1], B[1], u), cy = lerp(A[2], B[2], u), k = Math.exp(lerp(Math.log(A[3]), Math.log(B[3]), u));
    tf(s.W, `translate(810 480) scale(${k.toFixed(4)}) translate(${f1(-cx)} ${f1(-cy)})`); const ov = clamp((.6 - k) / .12);   /* FIX 17 Dec: the big table names only in the overview, not while the camera moves between tables */
    const at = [tS + .6, tK + .6, tU + .6, tY + .6], end = [tK, tU, tY, tO];
    s.sec.forEach((g, j) => { op(g.big, ov); g.t.run(t);
      g.labs.forEach(e => { popAt(e, e.x, e.y, t, Math.max(at[j], xW(e.cue[0], e.cue[1]))); op(e, on(t, Math.max(at[j], xW(e.cue[0], e.cue[1])), end[j] + .1, .2)); });
      popAt(s.cc[j], 810, 70, t, at[j] - .2); op(s.cc[j], on(t, at[j] - .2, end[j] + .1, .2)); });
    { const g = s.sec[1]; tf(g.star, `translate(1300 ${f1(230 + 6 * Math.sin(t * 1.4))}) rotate(${f1(5 * Math.sin(t * 1.1))})`); op(g.star.halo, .5 + .3 * Math.sin(t * 3)); tf(g.star2, `translate(70 ${f1(190 + 5 * Math.sin(t * 1.6 + 1))}) rotate(${f1(-5 * Math.sin(t * 1.2))})`); op(g.star2.halo, .5 + .3 * Math.sin(t * 3 + 1)); }
    s.sec[2].sn.run(t, 1); s.sec[3].gl.forEach((e, j) => { const u2 = (t * .4 + j / 7) % 1; tf(e, `translate(${f1(-100 + j * 260 + 30 * Math.sin(t + j))} ${f1(440 + (j % 3) * 36)})`); op(e, .8 * Math.sin(Math.PI * u2)); });
    s.T.run(t, 1 - ov); };   /* FIX 17 Dec (round 2): the buddies step out while all four tables show (they hid the USA diner and Sydney's tree) */
  return s; })();

/* ======================================================================================================================
   SPIN (spin0-spin4): A the tilted Earth turning by the Sun, a fast clock: "WHO GETS CHRISTMAS DAY FIRST?"; Momo's guess in her bubble
   (three clocks, all at midnight together) -> B (on "No, look!") the Earth seen from above the North Pole, the Sun on the left: day on
   the left half, night on the right, a fixed MIDNIGHT line on the right. The Earth turns anticlockwise (time-lapse): Kiritimati reaches
   the midnight line first and turns gold ("25 Dec!"), then Singapore, then New York; the gold "already 25 December" part grows behind the
   line. On "day" / "night" the halves are named; on "twenty-four" "1 SPIN = 24 HOURS". Works without spin1 (Short 2). */
tKill("spin");
/* FIX 17 Dec (checker): in Short 2 the whole spin picture is bigger (the globe fills the width; the Sun moves in from the left edge), so its
   names and badges read on a phone without crowding the globe */
if (SHORT) xFIT.spin = [1000, 500, .95];
S.spin = (() => { const s = scene("spin", "#03045e", "#240046"), st = xWhole(s), GX = 1000, GY = 500, GR = 340, SX = SHORT ? 470 : 180;
  s.A = nG(st); bSpace(s.A, 41); s.sunA = g19Sun(s.A, 140); s.rA = cRays(s.A); s.e = cTilt(s.A, 330); s.clk = dClock(s.A, 96); s.q = chip(st, "🌏 WHO GETS CHRISTMAS DAY FIRST?", "#f72585", {fs: 52});
  s.th = mwThought(st, 560, 280, -330, 210); { const c = s.th.c; s.thC = [["Kiritimati", -175], ["Singapore", 0], ["New York", 175]].map(([n, x]) => { const k = dClock(c, 52); tf(k, `translate(${x} -30)`); xT(c, x, 64, n, 28, INK); return k; }); xT(c, 0, 116, "everyone at once?", 30, "#7b2cbf"); }
  s.thX = xCross(st, 80);
  s.B = nG(st); bSpace(s.B, 43, "#3c096c", "#10002b"); s.sunB = g19Sun(s.B, 110); s.halo = el("circle", {r: GR * 1.12, fill: "#4cc9f0", opacity: .22, filter: "url(#blur)"}, s.B);
  s.gl = g19Globe(s.B, GR, {sunAng: 180, sunZ: 0}); s.nite = el("path", {d: `M${GX} ${GY - GR} A${GR} ${GR} 0 0 1 ${GX} ${GY + GR} Z`, fill: "#03045e", opacity: .45}, s.B);   /* FIX 17 Dec (checker): the night half stays dark blue */
  s.gold = el("path", {fill: "#ffd60a", opacity: .38, stroke: "#ffb703", "stroke-width": 4}, s.B);
  s.ring = nG(s.B); for (let h = 0; h < 24; h++) { const an = h * Math.PI / 12; el("path", {d: `M${f1(378 * Math.cos(an))} ${f1(378 * Math.sin(an))} L${f1((h % 6 ? 396 : 414) * Math.cos(an))} ${f1((h % 6 ? 396 : 414) * Math.sin(an))}`, stroke: "#fff", "stroke-width": h % 6 ? 4 : 8, opacity: .8}, s.ring); }
  s.mid = el("path", {d: `M0 0 H${GR + 90}`, stroke: "#f72585", "stroke-width": 10, "stroke-dasharray": "22 12"}, s.B); s.midL = g19Label(s.B, "MIDNIGHT", "#f72585", 38);
  s.dayL = g19Label(s.B, "☀️ DAY", "#e85d04", 44); s.ngtL = g19Label(s.B, "🌙 NIGHT", "#3a0ca3", 44); s.c24 = chip(st, "🔄 1 SPIN = 24 HOURS", "#7b2cbf", {fs: 54});
  const PL = [["Kiritimati", -157.4, 1.87, "#ffd60a"], ["Singapore", 103.8, 1.35, "#06d6a0"], ["New York", -74, 40.7, "#4cc9f0"]];
  s.pl = PL.map(([n, lon, lat, col]) => { const g = nG(s.B); g.dot = el("circle", xA({r: 15, fill: col, "stroke-width": 4}), g); g.lab = g19Label(g, n, INK, 34); g.badge = chip(g, "🎄 25 Dec!", "#d62828", {fs: 30}); g.lon = lon; g.lat = lat; g.D = ((-157.4 - lon) % 360 + 360) % 360; return g; });
  s.T = tTrio(st);
  const K0 = -157.4, cues = () => { const tB = mW([["spin3", "look"]]) - .2, tK = mW([["spin3", "midnight"]]), tN = mW([["spin3", "another"]]); return [tB, tK, Math.max(tK + 1, tN)]; };
  const Dt = t => { const [tB, tK, tN] = cues(); if (t < tK) return -40 * (1 - ease(clamp((t - tB) / (tK - tB)))); if (t < tN) return 276.6 * ease((t - tK) / (tN - tK)); return 276.6 + 70 * (1 - Math.exp(-(t - tN) / 10)); };   /* FIX 17 Dec (round 2): stays below 360, so Kiritimati never crosses midnight a second time */
  const cross = D => { const [tB, , tN] = cues(); let lo = tB, hi = tN + 6; if (Dt(hi) < D) return 1e9; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (Dt(m) >= D) hi = m; else lo = m; } return hi; };
  s.run = t => { const t0 = SC.spin.t0, tQ = xSeg("spin1") ? xW("spin1", "who") - .1 : tSeg0("spin0") + .4, [tB] = cues(), m2 = w => xW("spin2", w), m3 = w => xW("spin3", w), m4 = w => xW("spin4", w);
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    tf(s.sunA, `translate(${SHORT ? SX : 120} 480)`); s.e.at(1000, 480, -40 + (t - t0) * 60, 0); s.rA.run(t, SHORT ? 560 : 250, 1000, 480, 330); tf(s.clk, SHORT ? "translate(1290 830)" : "translate(1420 760)"); s.clk.set((t - t0) * 4, ((t - t0) * 240) % 60);
    popAt(s.q, SHORT ? 1000 : 810, SHORT ? -67 : 60, t, tQ); op(s.q, on(t, tQ, tB + .2, .25));
    { const a = m2("everyone") - .1, k = Math.max(0, pop(t, a)) * (1 - ramp(t, m3("look"), m3("look") + .3)); tf(s.th, `translate(${SHORT ? 760 : 500} ${f1(470 + 6 * Math.sin(t * 1.3))}) scale(${k.toFixed(3)})`); op(s.th, k > .01 ? 1 : 0); s.thC.forEach(c => c.set(12, 0)); }
    popAt(s.thX, SHORT ? 760 : 500, 450, t, m3("no")); op(s.thX, on(t, m3("no"), m3("look") + .3, .1));
    const D = Dt(t), M = K0 - D; s.gl.view(M - 90, 90); tf(s.gl, `translate(${GX} ${GY})`); tf(s.halo, `translate(${GX} ${GY})`); tf(s.ring, `translate(${GX} ${GY})`); tf(s.mid, `translate(${GX} ${GY})`); tf(s.sunB, `translate(${SX} ${GY})`);
    popAt(s.midL, GX + GR + (SHORT ? 122 : 165), GY - 44, t, tB + .3);
    /* FIX 17 Dec (checker): no gold over the whole Earth (day and night looked alike). A short gold sweep just past the midnight line glows as
       each place reaches it, then fades; the night half stays dark blue */
    { const bw = Math.min(clamp(D, 0, 359), 34), pu = Math.max(0, ...s.pl.map(g => { const tc = cross(g.D); return tc > 1e8 ? 0 : on(t, tc - .45, tc + .9, .35); })); let d = "";
      if (bw > .5 && pu > .01) { d = `M${GX} ${GY}`; for (let k2 = 0; k2 <= 12; k2++) { const q = s.gl.P(M + bw * k2 / 12, 0); d += ` L${f1(GX + q[0])} ${f1(GY + q[1])}`; } d += " Z"; } set(s.gold, "d", d); op(s.gold, .42 * pu); }
    /* FIX 17 Dec (checker): each place's name sits just above its dot with its "25 Dec!" badge above the name; near the left and right
       edges the pair slides inwards (its outer edge stays over the dot), so nothing crosses the MIDNIGHT label, the captions or the buddies */
    s.pl.forEach((g, i) => { const q = s.gl.P(g.lon, g.lat), x = GX + q[0], y = GY + q[1], tc = cross(g.D); tf(g, `translate(${f1(x)} ${f1(y)})`); op(g, ramp(t, tB + .2 + i * .15, tB + .5 + i * .15));
      const LS = SHORT ? 1.2 : 1, BS = SHORT ? 1.15 : 1, wL = +g.lab.querySelector("rect").getAttribute("width") * LS, hL = 34 * 1.35 * LS, wB = +g.badge.querySelector("rect").getAttribute("width") * BS, hB = 56 * BS,
        W = Math.max(wL, wB), H = hL + hB + 8, r = Math.hypot(q[0], q[1]) || 1, sm = clamp((Math.abs(q[0]) / r - .4) / .6), cx = -Math.sign(q[0]) * sm * sm * (3 - 2 * sm) * W / 2, cy = -22 - H / 2;
      tf(g.lab, `translate(${f1(cx)} ${f1(cy + H / 2 - hL / 2 + .275 * 34 * LS)})`); op(g.lab, 1); set(g.dot, "fill", t >= tc ? "#ffd60a" : ["#ffd60a", "#06d6a0", "#4cc9f0"][i]);
      tf(g.badge, `translate(${f1(cx)} ${f1(cy - H / 2 + hB / 2)}) scale(${Math.max(0, pop(t, tc))})`); op(g.badge, t >= tc - .02 ? 1 : 0); });
    /* FIX 17 Dec (checker): DAY (beside the Sun) and NIGHT (under MIDNIGHT) sit outside the globe's sides, where no place label passes;
       in Short 2 the buddies step down below the globe once it appears, and the two chips sit above it */
    popAt(s.dayL, SHORT ? 535 : 440, SHORT ? 693 : 590, t, m4("day")); popAt(s.ngtL, SHORT ? 1452 : 1505, SHORT ? 675 : 590, t, m4("night")); popAt(s.c24, SHORT ? 1000 : 810, SHORT ? -67 : 60, t, m4("twenty-four") - .1);
    { const yS = 905 + 225 * ease(ramp(t, tB - .1, tB + .5)); s.T.run(t, 1, SHORT ? [[475, yS], [615, yS], [1490, yS]] : null); } };
  return s; })();

/* KIRIBATI (kir1, kir1b, kir1c, kir2, kir3, kir4). FIX 17 Dec (round 2, checker): Socratic. Heart only asks; the buddies read the answers
   off the globe and the clocks and work out the gaps themselves:
   A Heart: "So, which place did midnight reach first?" the globe turns to the middle of the Pacific -> Momo names it (the pin on
     "Kiritimati", FIRST! on "Kiribati") -> B Heart: "It is! Its name means Christmas." the atoll at midnight, the name card on "means"
   -> C Heart: "At that moment, what time is it in Singapore and New York?" three clock cards: Kiritimati 12:00 AM 25 DEC; Singapore and
     New York with their hands at 6:00 and 5:00 and a "?" -> Pip reads Singapore's ("6:00 PM", 24 DEC) and counts on: the hands sweep six
     hours to midnight, a live count "+1 h ... +6 h", a shaded wedge of the hours, the date turns to 25 DEC -> Basil reads New York's
     ("5:00 AM", 24 DEC): seven hours to noon (the wedge), then twelve more (a ring round the rim): +19 h. In Short 2 the cards stack
     down the whole tall frame (the old timeline filled only its middle third); American Samoa dropped */
{ const s = S.kiribati, RW = SHORT, E = el("g", {opacity: 0}, s.stage), EM = el("g", {}, s.stage);
  const fmt = h => { const H = ((Math.floor(h + 1e-6) % 24) + 24) % 24, m = Math.floor((h - Math.floor(h + 1e-6)) * 6) * 10; return `${H % 12 === 0 ? 12 : H % 12}:${String(Math.max(0, m)).padStart(2, "0")} ${H < 12 ? "AM" : "PM"}`; };
  const wedge = (r, h0, h1) => { const A = h => (h % 12) * Math.PI / 6, sw = (h1 - h0) * Math.PI / 6; if (sw <= .001) return "";
    if (sw >= 2 * Math.PI - .001) return `M0 ${-r} A${r} ${r} 0 1 1 0 ${r} A${r} ${r} 0 1 1 0 ${-r} Z`;
    const a0 = A(h0), a1 = a0 + sw; return `M0 0 L${(r * Math.sin(a0)).toFixed(1)} ${(-r * Math.cos(a0)).toFixed(1)} A${r} ${r} 0 ${sw > Math.PI ? 1 : 0} 1 ${(r * Math.sin(a1)).toFixed(1)} ${(-r * Math.cos(a1)).toFixed(1)} Z`; };
  const arc = (r, h0, h1) => { const sw = Math.min(2 * Math.PI - .002, (h1 - h0) * Math.PI / 6); if (sw <= .001) return ""; const a0 = (h0 % 12) * Math.PI / 6, a1 = a0 + sw;
    return `M${(r * Math.sin(a0)).toFixed(1)} ${(-r * Math.cos(a0)).toFixed(1)} A${r} ${r} 0 ${sw > Math.PI ? 1 : 0} 1 ${(r * Math.sin(a1)).toFixed(1)} ${(-r * Math.cos(a1)).toFixed(1)}`; };
  const card = (name, icon, col) => { const g = el("g", {opacity: 0}, E), w = RW ? 1060 : 410, h = RW ? 400 : 600; g.w = w; g.h = h;
    g.hl = el("rect", {x: -w / 2 - 16, y: -h / 2 - 16, width: w + 32, height: h + 32, rx: 56, fill: col, opacity: 0, filter: "url(#blur)"}, g);
    el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: 40, fill: "#fff", "stroke-width": 7, filter: "url(#sh)"}), g);
    el("path", xA({d: `M${-w / 2} ${-h / 2 + 40} A40 40 0 0 1 ${-w / 2 + 40} ${-h / 2} H${w / 2 - 40} A40 40 0 0 1 ${w / 2} ${-h / 2 + 40} V${-h / 2 + (RW ? 88 : 80)} H${-w / 2} Z`, fill: col, "stroke-width": 7}), g);
    xT(g, 0, -h / 2 + (RW ? 64 : 56), name, RW ? 60 : 42, "#fff"); emo(g, RW ? -w / 2 + 70 : -w / 2 + 46, -h / 2 + (RW ? 44 : 40), RW ? 64 : 48, icon);
    const r = RW ? 125 : 112; g.r = r; g.ck = dClock(g, r); tf(g.ck, RW ? `translate(${-w / 2 + 190} 55)` : "translate(0 -82)");
    g.sec = el("path", {fill: col, opacity: .34}, g.ck); g.ck.insertBefore(g.sec, g.ck.childNodes[1]);
    g.ring = el("path", {fill: "none", stroke: col, "stroke-width": r * .13, "stroke-linecap": "round", opacity: .9}, g.ck);
    g.dn = emo(g.ck, 0, r * .45, r * .36, "🌙"); g.ck.appendChild(g.ck.childNodes[g.ck.childNodes.length - 1]);
    const X0 = RW ? 40 : 0, Y0 = RW ? 30 : 108; g.tm = xT(g, X0, Y0, "?", RW ? 96 : 62, INK, {class: ""}); g.dt = xT(g, X0, Y0 + (RW ? 92 : 64), "", RW ? 60 : 42, "#6c757d", {class: ""});
    g.tag = el("g", {opacity: 0}, g); const tw = RW ? 240 : 200, th = RW ? 96 : 72; g.tx = RW ? 385 : 0; g.ty = RW ? 55 : 238;
    el("rect", {x: -tw / 2, y: -th / 2, width: tw, height: th, rx: th / 2, fill: col, stroke: INK, "stroke-width": 5, filter: "url(#sh)"}, g.tag);
    g.tagT = tx(g.tag, {x: 0, y: (RW ? 60 : 44) * .36, "text-anchor": "middle", "font-size": RW ? 60 : 44, "font-weight": 700, fill: "#fff", class: "out", "stroke-width": 8}, "");
    g.put = (hNow, h0, hA, showT, showD, tagOn) => { const H = ((Math.floor(hNow + 1e-6) % 24) + 24) % 24; g.ck.set(Math.floor(hNow + 1e-6), (hNow - Math.floor(hNow + 1e-6)) * 60);
      set(g.sec, "d", wedge(r, h0, Math.min(hNow, hA))); set(g.ring, "d", hNow > hA ? arc(r * 1.12, hA, hNow) : "");
      const dn = H >= 6 && H < 18 ? "☀️" : "🌙"; if (g.dn.textContent !== dn) g.dn.textContent = dn;
      const tm = showT ? fmt(hNow) : "?"; if (g.tm.textContent !== tm) g.tm.textContent = tm;
      const dt = showD ? (hNow >= 24 - 1e-6 ? "25 DEC 🎄" : "24 DEC") : ""; if (g.dt.textContent !== dt) { g.dt.textContent = dt; set(g.dt, "fill", dt.startsWith("25") ? "#d62828" : "#6c757d"); }
      const n = Math.round(hNow - h0), tg = tagOn === true ? `+${n} h` : tagOn; if (tg && g.tagT.textContent !== tg) g.tagT.textContent = tg; }; return g; };
  const K = [card("KIRITIMATI", "🏝️", "#f4a261"), card("SINGAPORE", "🌴", "#2d6a4f"), card("NEW YORK", "❄️", "#4361ee")];
  const pos = RW ? [[600, 15], [600, 432], [600, 849]] : [[255, 450], [690, 450], [1125, 450]];   /* the episode's cards stay left of the KEY WORDS shelf; the buddy who reads a clock sits at the right. FIX 17 Dec (final polish): Short 2's cards sit lower, a clear gap below the title */
  K[0].put(24, 24, 24, true, true, "FIRST!");
  s.qC = RW ? null : chip(E, "🕛 AT THE SAME MOMENT…", "#3a0ca3", {fs: 46});
  s.moK = xBud(EM, "momo"); s.piK = xBud(E, "pip"); s.baK = xBud(E, "basil");
  s.run = t => { const b = w => mW([["kir1b", w]]), c = w => mW([["kir1c", w]]), d = w => mW([["kir2", w]]), e = w => mW([["kir3", w]]), f = w => mW([["kir4", w]]),
      t0 = SC.kiribati.t0, tB = tSeg0("kir1c") - .15, tC = tSeg0("kir2") - .1, g1b = xSeg("kir1b"), g3 = xSeg("kir3"), g4 = xSeg("kir4");
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, false); xVis(s.D, false); op(E, ramp(t, tC - .1, tC + .15));
    const k = ease(ramp(t, t0 - .4, b("kiritimati") + .2)); s.gl.view(lerp(150, 202.6, k), lerp(10, 2, k)); tf(s.gl, `translate(810 ${f1(lerp(500, 600, k))}) scale(${lerp(1, 1.55, k).toFixed(3)})`);
    s.gl.pinRun(s.pK, t, b("kiritimati")); xWordRun(s.first, 1440, 620, t, b("kiribati") + .25, 2.5, -10);
    xShow(s.moK, RW ? 1000 : -10, RW ? 1085 : 905, RW ? 290 : 280, "sit", t, {op: on(t, g1b.t0 - .45, Math.min(tB, g1b.t1 + .5), .3)});
    if (RW) tf(s.B, "translate(810 560) scale(1.5) translate(-810 -560)");   /* Short 2: the atoll, its clock and its name fill the tall frame */
    tf(s.ck, RW ? "translate(810 1050)" : "translate(1500 520)");   /* Short 2: the clock sits in the sea below the atoll, clear of the palms */ s.ck.set(12, lerp(-5, 0, ramp(t, tB, tB + 1)) + Math.floor(Math.max(0, t - tB - 1) * 2) * .1); popAt(s.cB, 810, 70, t, tB + .2); popAt(s.nm, 810, 300, t, c("means"));
    // C: the clock cards pop as Heart names them
    const tK = tC + .15, tS = d("singapore"), tN = d("york");
    K.forEach((g, i) => { const [x, y] = pos[i], ta = [tK, tS, tN][i], hi = [on(t, tK, tS - .1, .25), on(t, g3.t0 - .25, g3.t1 + .3, .25), on(t, g4.t0 - .25, g4.t1 + .6, .25)][i];
      tf(g, `translate(${x} ${y}) scale(${(Math.max(0, pop(t, ta)) * (1 + .03 * hi)).toFixed(3)})`); op(g, ramp(t, ta - .05, ta + .1)); op(g.hl, hi * (.55 + .25 * Math.sin(t * 4.5))); });
    if (s.qC) popAt(s.qC, 690, 70, t, tK);
    // Kiritimati: the FIRST! tag sways
    tf(K[0].tag, `translate(${K[0].tx} ${K[0].ty}) rotate(${(4 * Math.sin(t * 3)).toFixed(2)}) scale(${Math.max(0, pop(t, tK + .4)).toFixed(3)})`); op(K[0].tag, ramp(t, tK + .35, tK + .5));
    // Singapore: Pip reads 6:00 PM, 24 DEC, then counts on six hours to midnight
    const hS = 18 + 6 * ease(ramp(t, e("six#2"), e("midnight") + .25)); K[1].put(hS, 18, 24, t >= e("six") - .05, t >= e("evening") - .05, hS - 18 >= .5);
    tf(K[1].tag, `translate(${K[1].tx} ${K[1].ty}) scale(${(hS - 18 >= .5 ? 1 + .12 * Math.max(0, 1 - 3 * ((hS * 1) % 1)) * (hS < 24 ? 1 : 0) + .1 * Math.max(0, pop(t, e("midnight") + .25) - 1) : 0).toFixed(3)})`); op(K[1].tag, hS - 18 >= .5 ? 1 : 0);
    // New York: Basil reads 5:00 AM, 24 DEC, then seven hours to noon and twelve more
    const hN = 5 + 7 * ease(ramp(t, f("seven"), f("noon") + .25)) + 12 * ease(ramp(t, f("twelve"), f("nineteen") + .1)); K[2].put(hN, 5, 12, t >= f("five") - .05, t >= f("morning") - .05, hN - 5 >= .5);
    tf(K[2].tag, `translate(${K[2].tx} ${K[2].ty}) scale(${(hN - 5 >= .5 ? 1 + .12 * Math.max(0, 1 - 3 * (hN % 1)) * (hN < 24 ? 1 : 0) + .25 * Math.max(0, pop(t, f("nineteen") + .1) - 1) : 0).toFixed(3)})`); op(K[2].tag, hN - 5 >= .5 ? 1 : 0);
    // the buddies who read the clocks (the episode only: in Short 2 the cards fill the frame)
    if (!RW) { xShow(s.piK, 1480, 905, 260, "sit", t, {flip: true, op: on(t, g3.t0 - .45, g3.t1 + .2, .25)}); xShow(s.baK, 1665, 905, 250, "sit", t, {flip: true, op: on(t, g4.t0 - .2, g4.t1 + .8, .25)}); } else { op(s.piK, 0); op(s.baK, 0); } }; }

/* TURN (momo4, turn, turn2, turn3): the old pictures re-cued to the new lines; Pip (the tilt) and Basil (the spin) say the two ideas */
{ const s = S.turn, st = s.A.parentNode; s.T = tTrio(st); s.run = t => { const tA = tSeg0("turn") - .1, tB = xW("turn2", "same") - .1, tR = xW("turn3", "different") - .1;
    if (xCUrun(s.cuM, "momo4", t)) tf(s.qm, `translate(0 ${10 * Math.sin(t * 3)})`);
    xVis(s.A, xIn(t, tA, tB)); xVis(s.B, t >= tB); s.pan.run(t); s.pan.P.forEach(P => tf(P, "translate(0 0)"));
    xShow(s.pan.bP, 170, 900, 330, "cheer", t); xShow(s.pan.bB, 810, 900, 330, "cheer", t); xShow(s.pan.bM, 1450, 900, 330, "cheer", t, {flip: true}); s.pan.dates.forEach((c, i) => popAt(c, [170, 810, 1248][i], 70, t, -10, i === 2 ? .9 : 1));
    popAt(s.right, 810, 480, t, tA + .2);
    tf(s.sunL, "translate(-40 330)"); s.sunL.run(t); s.eL.at(380, 330, (t - tB) * 30, 0); popAt(s.tL, 380, 640, t, xW("turn2", "tilt") - .2);
    op(s.R, ramp(t, tR - .05, tR + .1)); s.eR.view(100 + (t - tR) * 90, 30); tf(s.eR, "translate(1120 330)"); tf(s.arr, "translate(1120 330)"); popAt(s.tR, 1120, 640, t, xW("turn3", "spin") - .2);   /* FIX 17 Dec (round 2): clear of the KEY WORDS shelf */
    s.T.run(t, ramp(t, tB - .2, tB + .2), [[-50, 905], [5000, 905], [1680, 905]]); }; }

/* ======================================================================================================================
   THINK (think): EP24's teaser picture, cued to this line: "🤔 Think about it!", a nuclear power station, an atom's centre splitting (neutrons
   flying) on "splits" -> on "The Sun" the Sun, an inset with two small atom centres drifting together and a "?" on "What", "inside the
   Sun" on "inside", "Answer next time!" */
function tStation(p) { const g = nG(p);
  el("rect", xA({x: -520, y: -250, width: 420, height: 250, fill: "#e9ecef", "stroke-width": 7}), g); for (let i = 0; i < 6; i++) el("rect", {x: -496 + i * 68, y: -200, width: 44, height: 70, rx: 6, fill: "#a8dadc"}, g);
  xT(g, -310, -60, "turbine hall", 30, "#6c757d", {class: ""}); el("rect", xA({x: -40, y: -560, width: 44, height: 560, fill: "#dee2e6", "stroke-width": 6}), g); el("rect", {x: -40, y: -560, width: 44, height: 36, fill: "#e63946"}, g);
  el("path", xA({d: "M60 0 V-330 A200 200 0 0 1 460 -330 V0 Z", fill: "#f1faee", "stroke-width": 8}), g); el("path", {d: "M60 -330 A200 200 0 0 1 460 -330", fill: "none", stroke: "#ced4da", "stroke-width": 22}, g);
  el("path", {d: "M100 -330 V-20 M420 -330 V-20", stroke: "#dee2e6", "stroke-width": 8}, g); xT(g, 260, -60, "reactor", 30, "#6c757d", {class: ""}); el("path", xA({d: "M-100 -110 H60", fill: "none", stroke: "#adb5bd", "stroke-width": 26}), g); return g; }
function tNucleus(p, r = 80, sd = 3, n) { const g = nG(p); seed = sd; n = n || Math.max(7, Math.round(r * r / 220)); const b = r / Math.sqrt(n) * .95, P = [];
  for (let i = 0; i < n; i++) { const a = i * 2.39996, rr = (r - b) * Math.sqrt((i + .5) / n); P.push([Math.cos(a) * rr, Math.sin(a) * rr, rnd()]); }
  P.sort((a, b2) => a[1] - b2[1]).forEach(([x, y, q]) => { el("circle", {cx: f1(x), cy: f1(y), r: f1(b * 1.12), fill: q < .5 ? "#e63946" : "#3a86ff", stroke: INK, "stroke-width": f1(Math.max(2, b * .14))}, g); el("circle", {cx: f1(x - b * .35), cy: f1(y - b * .38), r: f1(b * .3), fill: "#fff", opacity: .45}, g); }); return g; }
function tNeutron(p, r = 18) { const g = nG(p); el("circle", {r, fill: "#adb5bd", stroke: INK, "stroke-width": Math.max(3, r * .2)}, g); el("circle", {cx: -r * .35, cy: -r * .38, r: r * .32, fill: "#fff", opacity: .7}, g); return g; }
tKill("think");
S.think = (() => { const s = scene("think", "#3a0ca3", "#7209b7"), st = xWhole(s);
  s.A = nG(st); dB(s.A, "#3a0ca3", "#7209b7"); el("rect", {x: -900, y: 820, width: 3500, height: 1600, fill: "#2d6a4f"}, s.A); s.title = xT(s.A, 0, 0, "🤔 Think about it!", 100, "#ffe14d"); s.stn = tStation(s.A);
  s.smoke = [0, 1, 2].map(i => el("circle", {r: 40, fill: "#f8f9fa", opacity: 0}, s.A));
  s.inA = nG(s.A); el("circle", xA({r: 230, fill: "#fffaf0", "stroke-width": 8}), s.inA); s.big = tNucleus(s.inA, 80, 5); s.f1 = tNucleus(s.inA, 56, 6); s.f2 = tNucleus(s.inA, 48, 7); s.nn = [0, 1, 2].map(() => tNeutron(s.inA, 14));
  s.lA = g19Label(s.A, "splitting atoms", "#3a0ca3", 46);
  s.B = nG(st); s.camB = nG(s.B); dB(s.camB, "#03045e", "#3a0ca3"); seed = 5; for (let i = 0; i < 40; i++) el("circle", {cx: -100 + rnd() * 1900, cy: -40 + rnd() * 1000, r: 2 + rnd() * 4, fill: "#fff", opacity: .7}, s.camB);
  s.sun = g19Sun(s.camB, 240); s.inB = nG(s.camB); el("circle", xA({r: 230, fill: "#fffaf0", "stroke-width": 8}), s.inB); s.t1 = tNucleus(s.inB, 34, 8, 2); s.t2 = tNucleus(s.inB, 34, 9, 2); s.qB = eQ(s.inB, 130, "#e85d04");
  s.lB = g19Label(s.camB, "inside the Sun", "#e85d04", 44); s.ans = chip(s.B, "Answer next time!", "#f72585", {fs: 60});
  s.run = t => { const a = (w, f) => xW("think", w, f), t0 = SC.think.t0, tB = a("sun") - .15;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    popAt(s.title, 880, 120, t, t0 - .2, .84);   /* FIX 17 Dec (checker): the title sits right of the chimney and left of the KEY WORDS shelf; the smoke drifts left, clear of it */ tf(s.stn, `translate(560 820) scale(${(.95 * Math.max(0, pop(t, a("nuclear") - .1))).toFixed(3)})`);   /* FIX 17 Dec (final polish): "A nuclear power station": the station pops on "nuclear" */
    s.smoke.forEach((e, i) => { const u = ((t * .3 + i / 3) % 1); tf(e, `translate(${f1(540 - 220 * u + 8 * Math.sin(t + i))} ${f1(240 - 100 * u)}) scale(${(.6 + 1.0 * u).toFixed(3)})`); op(e, t > a("power") ? .55 * Math.sin(Math.PI * u) : 0); });
    popAt(s.inA, 1260, 520, t, a("station")); const sp = a("splits"), k = ramp(t, sp, sp + .6), w = Math.sin(t * 22) * 4 * ramp(t, sp - .6, sp);
    tf(s.big, `translate(${f1(w)} 0) scale(${(1 - k).toFixed(3)})`); op(s.big, k < 1 ? 1 : 0); tf(s.f1, `translate(${f1(-110 * k)} ${f1(-50 * k)}) scale(${k.toFixed(3)})`); tf(s.f2, `translate(${f1(110 * k)} ${f1(60 * k)}) scale(${k.toFixed(3)})`);
    s.nn.forEach((n, i) => { tf(n, `translate(${f1([-1, 1, .2][i] * 190 * k)} ${f1([1, -1, -1.1][i] * 160 * k)})`); op(n, k > 0 ? 1 : 0); }); popAt(s.lA, 1260, 820, t, a("atoms"));
    { const u = ease(clamp((t - tB) / 8)); tf(s.camB, `translate(810 480) scale(${lerp(1, 1.12, u).toFixed(4)}) translate(${f1(-lerp(810, 760, u))} -480)`); } tf(s.sun, `translate(560 500) scale(${Math.max(0, pop(t, tB + .1)).toFixed(3)})`);
    popAt(s.inB, 1250, 540, t, a("atoms#2")); const j = .5 + .5 * Math.sin(t * 2); tf(s.t1, `translate(${f1(-90 + 20 * j)} 0)`); tf(s.t2, `translate(${f1(90 - 20 * j)} 0)`); tf(s.qB, `translate(0 -150) scale(${Math.max(0, pop(t, a("what"))).toFixed(3)})`);
    popAt(s.lB, 1250, 820, t, a("inside")); popAt(s.ans, 810, 110, t, a("answer") - .2); };
  return s; })();

/* FIX 17 Dec (checker): in the Shorts the in-scene labels (place banners, the angles, small / long, the pins, the spin's names) are scaled
   up to read on a phone. Each label's own contents go into a scale, so the scenes' popAt / tf on the label itself keep working */
function xBigS(g, k) { if (!SHORT || !g || k === 1) return g; const inn = el("g", {transform: `scale(${k})`}, g); [...g.childNodes].forEach(c => { if (c !== inn) inn.appendChild(c); }); return g; }
if (SHORT) { const L = (n, f) => { if (S[n] && TL.scenes.some(q => q.scene === n)) f(S[n]); };
  L("mxSG", s => { xBigS(s.card, 1.35); xBigS(s.ang.l, 1.6); xBigS(s.span.lab, 1.15); xBigS(s.lab, 1.35); xBigS(s.th, 1.15); });
  L("mxNY", s => { xBigS(s.card, 1.35); xBigS(s.ang.l, 1.6); xBigS(s.span.lab, 1.15); [s.pS, s.pN].forEach(q => q.l && xBigS(q.l, 1.3)); xBigS(s.th, 1.15); });
  L("mxTilt", s => { xBigS(s.deg, 1.5); xBigS(s.awayL, 1.5); s.mk.forEach(g => { xBigS(g.l, 1.5); tf(g.l, "translate(-165 -58)"); }); xBigS(s.sum, 1.4); });
  L("spin", s => { xBigS(s.midL, 1.05); xBigS(s.dayL, 1); xBigS(s.ngtL, 1); s.pl.forEach(g => { xBigS(g.lab, 1.2); xBigS(g.badge, 1.15); }); });
  L("kiribati", s => { if (s.pK && s.pK.l) xBigS(s.pK.l, 1.3); }); }

/* FIX 17 Dec (checker): touches made after the engine's own render(t), every frame (the engine's frame code comes after this file):
   - the food tables: the header tag, the KEY WORDS shelf and its boxes step aside once STRUCTURAL ADAPTATION has landed (they covered the
     Kerala window, the star lantern and the Singapore panel), and come back for the spin;
   - ROTATION: its big box waits top left, off the globe, then flies to the shelf as the others do;
   - the end: LIKE, the bell and SUBSCRIBED clear away before the NEXT TIME card comes in, so the card stands alone (4 s and more) */
const tPost = [];
/* FIX 17 Dec (round 2): this hook now chains to the one already there (kit_fixes.js KF: it moves every textured Sun, the tree lights,
   baubles, tinsel and stars, the globes' clouds). Replacing it had frozen them all */
{ const d0 = Object.getOwnPropertyDescriptor(window, "render"); let R;
  Object.defineProperty(window, "render", {configurable: true, enumerable: true, get: () => R, set: f => { const g = typeof f === "function" ? t => { f(t); tPost.forEach(h => h(t)); } : f;
    if (d0 && d0.set) { d0.set.call(window, g); R = d0.get.call(window); } else R = g; }}); }
if (!SHORT && SC.feast) { const nx = TL.scenes.map(q => q.t0).filter(x => x > SC.feast.t0).sort((a, b) => a - b)[0] || TL.END;
  let fA = SC.feast.t0 - .2; TL.kws.forEach(k => { if (k.t < SC.feast.t0 + 1) fA = Math.max(fA, k.t + 2.55); });
  const fB = nx - .4;
  tPost.push(t => { const kT = on(t, SC.feast.t0 - .3, fB, .3), k = on(t, fA, fB, .25); if (kT <= 0 && k <= 0) return;   /* FIX 17 Dec: the tag goes as the tables come in */
    [["tag", kT], ["shelf", k], ["kwFly", k]].forEach(([id, q]) => { const e = $(id), v = e.getAttribute("opacity"); op(e, (v === null ? 1 : +v) * (1 - q)); }); }); }
if (!SHORT) tPost.push(t => { const K = KW.find(q => q.k.label.includes("ROTATION")); if (!K) return; const t0 = K.k.t, tf0 = t0 + 1.9;
  if (t < t0 - .05 || t > tf0 + .7) return; const fly = ramp(t, tf0, tf0 + .6), sx = 1880 - K.sw / 2, sy = 124 + K.i * 56;
  tf(K.g, `translate(${lerp(430, sx, fly)} ${lerp(250, sy, fly) - Math.sin(fly * Math.PI) * 40})`); });
/* FIX 17 Dec (round 2, checker): CLOSED CIRCUIT's box no longer covers the switch: it pops smaller in the empty middle of the loop on
   "closed" and lands on the shelf about 1.7 s later, a second before the dissolve */
if (!SHORT) tPost.push(t => { const K = KW.find(q => q.k.label.includes("CLOSED CIRCUIT")); if (!K) return; const t0 = K.k.t, tf0 = t0 + 1.15, tfly = .6;
  if (t < t0 - .05 || t > t0 + 2.6) return; const fly = ramp(t, tf0, tf0 + tfly), sx = 1880 - K.sw / 2, sy = 124 + K.i * 56;
  tf(K.g, `translate(${f1(lerp(1050, sx, fly))} ${f1(lerp(610, sy, fly) - Math.sin(fly * Math.PI) * 60)})`); tf(K.big, `scale(${(Math.max(0, pop(t, t0, .5)) * lerp(.72, .46, fly)).toFixed(4)})`);
  op(K.big, 1 - ramp(t, tf0 + tfly * .6, tf0 + tfly)); op(K.small, ramp(t, tf0 + tfly * .5, tf0 + tfly)); });
/* the engine's cinema line turns a hidden shelf back on (0 || 1): after "Now you know!" the KEY WORDS heading stays away */
if (!SHORT && SC.nyk) tPost.push(t => { if (t > SC.nyk.t0 - .5) op($("shelf"), Math.min(+$("shelf").getAttribute("opacity"), 1 - ramp(t, SC.nyk.t0 - .5, SC.nyk.t0))); });
if (!SHORT && S.subx) { const r0 = S.subx.run; S.subx.run = t => { r0(t); op(S.subx.stage, 1 - ramp(t, ENDT - .8, ENDT - .3)); }; }

/* scenes the timeline no longer plays (EP28's first cut, the old POV journey, the Thanksgiving and Sydney stops): removed, faster frames */
(() => { const used = new Set(TL.scenes.map(q => q.scene)); Object.keys(S).forEach(n => { if (n !== "end" && !used.has(n)) { tKill(n); delete S[n]; } });
  KF.items = KF.items.filter(g => g.isConnected); })();
/* FIX 17 Dec (round 2, checker): Sydney's table Sun is small and sits on a pale sky, where its corona barely shows: it gets a warm sunburst
   behind it that turns and pulses */
if (S.feast && S.feast.sec && S.feast.sec[3] && S.feast.sec[3].sun) { const sn = S.feast.sec[3].sun, R = 70, ry = el("g", {}, sn); sn.insertBefore(ry, sn.glow);
  for (let i = 0; i < 12; i++) el("path", {d: `M${-R * .17} ${-R * 1.04} L0 ${-R * (i % 2 ? 1.42 : 1.62)} L${R * .17} ${-R * 1.04} Z`, fill: i % 2 ? "#ffb703" : "#ffd166", stroke: "#f48c06", "stroke-width": 3, "stroke-linejoin": "round", transform: `rotate(${i * 30})`}, ry);
  const f0 = sn.kfRun; sn.kfRun = t => { f0(t); tf(ry, `rotate(${((t * 18) % 360).toFixed(2)}) scale(${(1 + .09 * Math.sin(t * 3)).toFixed(4)})`); op(ry, .8 + .2 * Math.sin(t * 3)); }; }
/* FIX 17 Dec (round 2, checker): every textured Sun is visibly alive wherever it appears: on top of its own slow motion the corona turns
   and breathes, and the glow pulses */
KF.items.forEach(g => { if (!(g.cor && g.glow && g.gr && g.prom)) return; const f = g.kfRun;
  g.kfRun = t => { f(t); const w = Math.sin(t * 2.3), w2 = Math.sin(t * 2.3 + .8); tf(g.cor, `rotate(${((t * 12) % 360).toFixed(2)}) scale(${(1 + .1 * w).toFixed(4)})`); op(g.cor, .55 + .3 * w);
    tf(g.glow, `scale(${(1 + .14 * w2).toFixed(4)})`); op(g.glow, .8 + .2 * w2); }; });   /* stronger, so even a small Sun on a pale sky (Sydney's table) visibly glows and turns */
