/* ep27erp/scenes.js: TheOneApp, Explored EP27 "How does ERP work? Cars that pay without stopping!" (the narrated scenes from the cold open
   to last time's answer, and back in the back seat after the journey: the cameras, why ERP, ERP 2; the world, the cousins and the close are in
   ep27erp/scenes2.js, the BE THE THING journey in ep27erp/pov.js). Load after common.js, geo_map.js, ep27erp/geo27erp.js, ep27erp/kid27erp.js,
   ep27erp/spr27erp.js, ep27erp/mouth27erp.js, ep27erp/lib27erp.js (the series helpers) and ep27erp/kit27erp.js (EP27's own drawings).
   Built from ep27erp/SCRIPT.md after the teacher's go of 11 Dec 2026.
   Rule 3: calm road scenes from the pavement or the back seat, every child buckled in the back; no crash, no speeding, no siren, no police;
   the camera's "flash" is a soft warm glow on a number plate. Rule 4: ERP is explained, never judged; no money amounts on screen.
   House rules: cut on Heart's words (never inside a buddy's line); no still picture over 10 s. */

const xHas = (seg, w) => !!(TL.cues[seg] && TL.cues[seg][w] !== undefined);
const eBg = (p, c1, c2) => xBg(p, xGrad([[0, c1], [1, c2]]));
// a second background faded in over a group's first one at a story beat (an eased colour change, never a flash)
const eTint = (p, c1, c2) => { const r = el("rect", {x: -1300, y: -1000, width: 4400, height: 3000, opacity: 0, fill: xGrad([[0, c1], [1, c2]])}); p.insertBefore(r, p.childNodes[1] || null); return r; };
const eQ = (p, fs = 220, col = "#ffd60a") => xT(p, 0, fs * .36, "?", fs, col);
const eQRun = (g, x, y, t, a) => tf(g, `translate(${x} ${y}) scale(${Math.max(0, pop(t, a)) * (1 + .05 * Math.sin(t * 5))})`);
// a slow camera on a group: K = [[time, cx, cy, k], ...]; the scene point (cx, cy) goes to the middle of the screen at zoom k
function eCam(g, t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i], b = K[Math.min(i + 1, K.length - 1)];
  const u = b === a || t < a[0] ? 0 : ease(clamp((t - a[0]) / Math.max(.01, b[0] - a[0]))); const cx = lerp(a[1], b[1], u), cy = lerp(a[2], b[2], u), k = lerp(a[3], b[3], u);
  tf(g, `translate(810 480) scale(${k}) translate(${-cx} ${-cy})`); }
// a white card with a red cross or a green tick in front: "✗ A camera photographs every car" / "✓ Cameras: only the back-up"
function eMark(p, text, good, fs = 58) { const g = nG(p), w = text.length * fs * .55 + 190; el("rect", xA({x: -w / 2, y: -fs * 1.05, width: w, height: fs * 2.1, rx: 30, fill: "#fff", "stroke-width": 7, filter: "url(#sh)"}), g);
  const m = good ? xTick(g, 34) : xCross(g, 30); tf(m, `translate(${-w / 2 + 70} 0)`); xT(g, 45, fs * .36, text, fs, good ? "#2d6a4f" : "#d62828", {class: ""}); g.w = w; return g; }
// a white card with a few centred lines (the first bold in colour, the rest smaller and grey)
function eNote(p, L, col = INK, fs = 46) { const g = nG(p), w = Math.max(...L.map(s => s.length)) * fs * .56 + 90, h = fs * 1.05 + (L.length - 1) * fs * 1.05 + 70;
  el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: 28, fill: "#fff", "stroke-width": 7, filter: "url(#sh)"}), g);
  L.forEach((s, i) => xT(g, 0, -h / 2 + 35 + fs * .85 + i * fs * 1.05, s, i ? fs * .8 : fs, i ? "#495057" : col, {class: ""})); return g; }
// a country's real outline (a path from GEO27) fitted into a box of size `sz` round (0, 0), on a round sea badge with its name under it
function eShape(p, d, col, sz, name) { const g = nG(p); el("circle", xA({r: sz * .66, fill: "#90e0ef", "stroke-width": 7}), g);
  const q = nG(g), e = el("path", {d, fill: col, stroke: INK, "stroke-width": 3, "stroke-linejoin": "round"}, q);
  try { const b = e.getBBox(), k = sz / Math.max(b.width, b.height); tf(q, `scale(${k}) translate(${-b.x - b.width / 2} ${-b.y - b.height / 2})`); set(e, "stroke-width", 3 / k); } catch (err) {}
  if (name) { const l = g19Label(g, name, INK, 46); tf(l, `translate(0 ${sz * .66 + 62})`); } return g; }
const eBeep = p => xWord(p, "BEEP!", "#ffd60a", 120);

/* ======================================================================================================================
   COLD OPEN (c0 silent, the hook, Basil). A: evening on a Singapore expressway seen from the pavement: the family car (a grown-up
   driving, the pupil buckled in the back) glides under the gantry without slowing; soft arcs from the antenna, the unit answers: BEEP!
   Card "📍 AN ERP GANTRY, SINGAPORE" -> on "Beep!" B: the back seat, the gantry sliding overhead through the windscreen, the unit's small
   screen ticks -> on "No toll booth" C: an old toll booth and coins, each crossed -> on "So how?" D: a big "?" and the chips 📡 · 🚗 · ❓,
   then India, the USA and Canada pop up as real outlines -> Basil's close-up: card "✗ A camera photographs every car". */
S.coldOpen = (() => { const s = scene("coldOpen", "#3d3b8e", "#f9a26c"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); s.ch = kChase(s.camA);
  s.cardA = povCard17(st, "📍 AN ERP GANTRY, SINGAPORE");
  s.B = nG(st); s.cab = kCabin(s.B); s.ahead = kRoadAhead(s.cab.win); s.beepB = eBeep(s.B);
  s.chB = [["📡", "the gantry asks"], ["🚗", "the car answers"]].map(([e, l]) => chip(s.B, `${e} ${l}`, "#1b1b3a", {fs: 40}));
  s.C = nG(st); eBg(s.C, "#fdf0d5", "#f6d7a7"); s.booth = nG(s.C); el("rect", xA({x: -150, y: -300, width: 300, height: 300, rx: 16, fill: "#e9ecef", "stroke-width": 8}), s.booth);
  el("rect", {x: -110, y: -260, width: 220, height: 120, rx: 10, fill: K27.glass}, s.booth); el("rect", xA({x: -190, y: -340, width: 380, height: 60, rx: 12, fill: "#e63946", "stroke-width": 7}), s.booth);
  s.arm = nG(s.booth, {transform: "translate(160 -110)"}); el("rect", xA({x: 0, y: -14, width: 330, height: 28, rx: 10, fill: "#fff", "stroke-width": 5}), s.arm); for (let i = 0; i < 4; i++) el("rect", {x: 20 + i * 80, y: -12, width: 36, height: 24, fill: "#e63946"}, s.arm);
  s.coins = [0, 1, 2].map(() => kCoin(s.C, 62)); s.mB = eMark(s.C, "toll booth", false, 60); s.mC = eMark(s.C, "coins", false, 60);
  s.D = nG(st); eBg(s.D, "#3a0ca3", "#7209b7"); s.qD = eQ(s.D, 300); s.chD = ["📡", "🚗", "❓"].map(e => { const g = nG(s.D); el("circle", xA({r: 80, fill: "#fff", "stroke-width": 7}), g); emo(g, 0, 0, 90, e); return g; });
  s.maps = [[GEO27.IN.india, "India"], [GEO27.US.usa, "USA"], [GEO27.US.canada, "Canada"]].map(([d, n]) => eShape(s.D, d, "#ffd166", 250, n));
  s.cuB = xCU(st, "basil", "#2ec4b6", "#cbf3f0", d => { const c = kCamBox(d, 4.2); tf(c, "translate(1230 40)"); s.cuMark = eMark(d, "A camera photographs every car", false, 40); tf(s.cuMark, "translate(1230 600)"); });
  s.run = t => { const a = (w, f) => xW("hook", w, f), t0 = SC.coldOpen.t0, c0 = xSeg("c0"), tb = c0 ? c0.t0 + 2.55 : t0 + 2.55;
    const hS = xSeg("hook"), tB = (hS ? hS.t0 : t0 + 3.9) + .05, tC = a("no", .45) - .1, tD = a("so", .6) - .1;
    const tA = tb - 1.25; xVis(s.A, xIn(t, tA, tB)); xVis(s.B, t < tA || xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    // first, in the back seat: the gantry far ahead; then from just behind the car: it glides under the gantry at a steady speed (the BEEP at tb)
    s.ch.run(t, (t - t0) * .7, .1 + (tb - t) * .22, .1, tb); eCam(s.camA, t, [[tA, 810, 560, 1], [tb + .6, 810, 600, 1.08]]); pCard(s.cardA, t, tA + .1, tB, 960);
    // B: the back seat, the gantry passing overhead through the windscreen; the unit's screen ticks on "paid"
    s.cab.place(t); const kp = clamp((t - (tB - 1.2)) / 2.6); s.ahead.run((t - t0) * .55, t < tA ? lerp(.8, .6, clamp((t - t0) / 1.3)) : lerp(.32, -.05, kp));
    const tp = a("paid", .3); op(s.cab.tick, ramp(t, tp - .2, tp)); set(s.cab.scr, "fill", t > tp - .2 ? "#1b4332" : "#0b3d2e"); set(s.cab.led, "fill", t > tB && t < tB + .6 ? "#5ef2c2" : "#38b000");
    xWordRun(s.beepB, 1210, 400, t, tB + .05, 1.1); s.chB.forEach((c, i) => popAt(c, 560 + i * 520, 90, t, a(["paid", "stopping"][i], .5)));
    // C: no toll booth, no coins
    tf(s.booth, `translate(560 780) scale(${Math.max(0, pop(t, tC))})`); tf(s.arm, `rotate(${-6 * Math.sin(t * 1.5) - 4})`);
    s.coins.forEach((c, i) => tf(c, `translate(${1160 + (i - 1) * 140} ${720 - 30 * Math.abs(Math.sin(t * 3 + i))}) scale(${Math.max(0, pop(t, a("coins", .5) - .3 + i * .1))})`));
    popAt(s.mB, 560, 230, t, a("booth", .5)); popAt(s.mC, 1160, 470, t, a("coins", .5));
    // D: so how? then the same trick in India, the USA and Canada
    eQRun(s.qD, 810, 300, t, tD + .05); const tI = a("india", .7) - .15; s.chD.forEach((c, i) => { popAt(c, 530 + i * 280, 650, t, tD + .25 + i * .15); op(c, (t < tI ? 1 : 0) * ramp(t, tD + .2 + i * .15, tD + .35 + i * .15)); });
    op(s.qD, t < tI ? 1 : 1 - ramp(t, tI, tI + .3));
    s.maps.forEach((m, i) => popAt(m, 330 + i * 480, 470, t, a(["india", "usa", "canada"][i], .7) - .1));
    if (xCUrun(s.cuB, "basil1", t)) { popAt(s.cuMark, 1230, 600, t, xW("basil1", "camera", .4)); } };
  return s; })();

/* ======================================================================================================================
   LAST TIME'S ANSWER (EP26's think question: how does the gantry know?). A: "Not quite, Basil!": the ✗ card shrinks away and the green
   card "✓ Cameras: only the back-up" -> on "Last time" B: the LAST TIME card and EP26's question -> on "It sends" C: the gantry from the
   front over a car coming towards us: soft arcs spread from the antenna; the unit near the windscreen answers with an arc carrying
   "ID ●●●●●●"; a ✓ on the gantry. */
S.answer = (() => { const s = scene("answer", "#e9ecef", "#ced4da"), st = xWhole(s);
  s.A = nG(st); eBg(s.A, "#f8f9fa", "#dee2e6"); s.no = eMark(s.A, "A camera photographs every car", false, 44); s.cam = kCamBox(s.A, 3.2); s.yes = eMark(s.A, "Cameras: only the back-up", true, 60);
  s.B = nG(st); eBg(s.B, "#3a0ca3", "#7209b7"); s.qB = xCard(s.B, "LAST TIME", "#06d6a0", 1360, 400);
  xT(s.qB, 0, 30, "A car drives under an ERP gantry without", 50, INK, {class: ""}); xT(s.qB, 0, 100, "stopping, but it still pays.", 50, INK, {class: ""}); xT(s.qB, 0, 172, "How does the gantry know?", 58, "#7209b7", {class: ""});
  s.C = nG(st); s.camC = nG(s.C); kSky(s.camC, 520); kCity(s.camC, 520, "#6d5a9c"); el("path", {d: "M760 520 L-500 1300 H2100 L860 520 Z", fill: K27.road}, s.camC);
  el("path", {d: "M810 540 L810 1300", stroke: K27.lane, "stroke-width": 16, "stroke-dasharray": "60 50"}, s.camC);
  s.gan = kGantryF(s.camC, 1500, 560, 3); tf(s.gan, "translate(810 900) scale(.9)"); s.car = kCarFront(s.camC, K27.car, "unit"); tf(s.car, "translate(560 1000) scale(1.25)");
  s.wv = kWaves(s.camC); s.ans = kArc(s.camC, K27.ans, 60, ID); s.ok = xTick(s.camC, 50); s.lU = g19Label(s.camC, "the unit", INK, 40);
  s.run = t => { const a = (w, f) => xW("answer", w, f), t0 = SC.answer.t0, tB = a("last", .3) - .1, tC = a("it", .55) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    const ty = a("cameras", .2); tf(s.no, `translate(810 ${lerp(300, 120, ease(ramp(t, ty - .3, ty + .3)))}) scale(${lerp(1.2, .7, ease(ramp(t, ty - .3, ty + .3)))})`); op(s.no, 1 - .6 * ramp(t, ty, ty + .4));
    tf(s.cam, `translate(500 ${500 + 8 * Math.sin(t * 2)}) scale(${3.2 * Math.max(0, pop(t, ty))})`); popAt(s.yes, 1080, 640, t, a("back-up", .3) - .1);
    popAt(s.qB, 810, 480, t, tB + .1, .95);
    // C: the gantry asks, the unit answers
    const A0 = [810 + (-500 - 60) * .9, 900 + (-560 + 76) * .9], U = [560, 1000 - 240 * 1.25], tr = a("radio", .4), tn = a("answers", .4);
    tf(s.wv, `translate(${A0[0]} ${A0[1]})`); s.wv.run(t, a("sends", .3), tn, {dir: 100, spr: 70, R: 520, gap: .5, w: 15});
    s.ans.at(U, A0, clamp((t - tn) / 1.6), 1); op(s.ans, t > tn - .05 ? 1 : 0); popAt(s.lU, 560, 560, t, a("unit", .5)); op(s.lU, t < tn + .3 ? 1 : 0);
    popAt(s.ok, A0[0] + 120, A0[1] - 40, t, tn + 1.6); eCam(s.camC, t, [[tC, 810, 600, 1.05], [tn, 700, 620, 1.18]]); };
  return s; })();

/* the welcome board: a cut to a closer framing on "India" (no picture over 10 s) */
(function () { const W0 = S.welcome.run; S.welcome.run = t => { W0(t);
  /* FIX 12 Dec 2026: the board's first row lands with the board (no empty "TODAY YOU'LL LEARN" card) */
  { const tb = cue("welcome", "today", .25) - .35, r = S.welcome.rows[0]; if (r) { const k = Math.max(0, pop(t, tb + .2)), tw = cue("welcome", r.cw, .5) - .1, bm = .06 * on(t, tw, tw + .5, .15); tf(r.g, `translate(${-60 * (1 - Math.min(1, k))} 0) translate(-450 -120) scale(${1 + bm}) translate(450 120)`); op(r.g, clamp(k)); } } const c2 = cue("welcome", "india", .7) - .1, c3 = cue("welcome", "go", .5) - .1;
  if (xIn(t, c2, c3)) { const b = S.welcome.board; tf(b, b.getAttribute("transform") + " translate(0 12) scale(1.16)"); } }; })();

/* ======================================================================================================================
   BACK OUTSIDE: THE CAMERAS AND WHY (cam, why). A: the gantry from behind a car (its rear and number plate), the camera boxes ringed;
   "✓ Cameras: only the back-up" -> on "no working unit" an inset: a unit with a dark screen; on "not enough money" a card with an empty bar;
   on "photograph" a soft warm glow on the plate, CLICK -> on "owner pays later" B: an envelope drops into an HDB letterbox ->
   on "Why" C: the real Singapore map, the city centre ringed, card "ERP · SINCE 1998" -> on "At the busiest" D: two roads and a clock: the
   road with the gantry jammed at 8:00; on "some drivers" some cars move to the other road and the clock moves on; both roads flow. */
S.gantryOut = (() => { const s = scene("gantryOut", "#3d3b8e", "#f9a26c"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); kSky(s.camA, 560); kCity(s.camA, 560, "#6d5a9c"); el("path", {d: "M700 560 L-600 1300 H2200 L920 560 Z", fill: K27.road}, s.camA);
  s.gan = kGantryF(s.camA, 1500, 560, 3); tf(s.gan, "translate(810 860) scale(.85)"); s.rear = kCarRear(s.camA, "#4361ee"); tf(s.rear, "translate(810 1010) scale(1.15)");
  s.rings = s.gan.cams.map(() => el("circle", {r: 70, fill: "none", stroke: "#ffd60a", "stroke-width": 10}, s.camA));
  s.glow = el("ellipse", {rx: 170, ry: 70, fill: "#ffd166", opacity: 0, filter: "url(#blur)"}, s.camA);
  s.yes = eMark(s.A, "Cameras: only the back-up", true, 50);
  s.inU = nG(s.A); el("rect", xA({x: -250, y: -190, width: 500, height: 380, rx: 30, fill: "#fff", "stroke-width": 7}), s.inU); s.uB = kUnitBig(s.inU); tf(s.uB, "scale(.7) translate(0 -30)"); op(s.uB.card, 0); set(s.uB.led, "fill", "#6c757d");
  s.uX = xCross(s.inU, 40); tf(s.uX, "translate(140 30)"); xT(s.inU, 0, 160, "no working unit", 36, INK, {class: ""});
  s.inM = nG(s.A); el("rect", xA({x: -250, y: -190, width: 500, height: 380, rx: 30, fill: "#fff", "stroke-width": 7}), s.inM); const cd = kSVCard(s.inM); tf(cd, "translate(0 -50)");
  el("rect", xA({x: -150, y: 50, width: 300, height: 40, rx: 14, fill: "#e9ecef", "stroke-width": 5}), s.inM); el("rect", {x: -144, y: 56, width: 14, height: 28, rx: 6, fill: "#e85d04"}, s.inM); xT(s.inM, 0, 160, "not enough on the card", 36, INK, {class: ""});
  s.click = xWord(s.A, "CLICK", "#fff3b0", 70);
  s.B = nG(st); eBg(s.B, "#e9f5db", "#cfe1b9"); s.box = kLetterbox(s.B); s.let = kLetter(s.B); s.lB = g19Label(s.B, "the owner pays later", "#2d6a4f", 52);
  s.C = nG(st); s.camC = nG(s.C); g19Map(s.camC, GEO27.SG, {land: "#b7e4c7"}); s.pin = g19Pin(s.camC, "#e63946", 1.3); s.ring = el("circle", {r: 150, fill: "#ffd166", opacity: .35, stroke: "#e85d04", "stroke-width": 8, "stroke-dasharray": "22 14"}, s.camC);
  s.lC = g19Label(s.camC, "city centre", INK, 44); s.since = chip(s.C, "ERP · SINCE 1998", "#1d4e89", {fs: 56}); s.manage = g19Label(s.C, "to manage traffic", "#e85d04", 56);
  s.D = nG(st); eBg(s.D, "#f1faee", "#d8e2dc"); s.rd = [0, 1].map(i => { const g = nG(s.D); el("rect", xA({x: -820, y: -70, width: 1640, height: 140, rx: 20, fill: K27.road, "stroke-width": 6}), g);
    el("path", {d: "M-800 0 H800", stroke: K27.lane, "stroke-width": 8, "stroke-dasharray": "50 40"}, g); tf(g, `translate(820 ${[380, 760][i]})`); return g; });
  s.mg = nG(s.D, {transform: "translate(900 380) scale(.36)"}); kGantryF(s.mg, 400, 260, 1);
  // FIX 12 Dec 2026: a slip road joins the two roads (the drivers who switch take it; nobody slides across the grass), drawn under the roads
  s.ramp = el("path", xA({d: "M355 440 L505 440 L705 700 L555 700 Z", fill: K27.road, "stroke-width": 6}), s.D); s.D.insertBefore(s.ramp, s.rd[0]);
  s.cars = []; seed = 12; for (let i = 0; i < 9; i++) { const c = kMiniCar(s.D, ["#e63946", "#4361ee", "#2a9d8f", "#f4a261", "#9b5de5"][i % 5]); c.i = i; c.ph = rnd(); s.cars.push(c); }
  s.clk = kClock(s.D, 100); s.lRd = [g19Label(s.D, "road with ERP", INK, 36), g19Label(s.D, "another road", INK, 36)]; s.hi = chip(s.D, "busiest: charge higher", "#e85d04", {fs: 40});
  s.run = t => { const a = (w, f) => xW("cam", w, f), b = (w, f) => xW("why", w, f), t0 = SC.gantryOut.t0, tB = a("owner", .8) - .1, tC = b("why", .02) - .05, tD = b("at#2", .45) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    eCam(s.camA, t, [[t0, 810, 700, 1], [a("photograph", .5) - .4, 810, 760, 1.25]]); const tcm = a("cameras", .3);
    s.rings.forEach((r, i) => { const [x, y] = s.gan.cams[i]; tf(r, `translate(${810 + x * .85} ${860 + y * .85}) scale(${(1 + .08 * Math.sin(t * 5)) * Math.max(0, pop(t, tcm + i * .1))})`); op(r, on(t, tcm, a("if", .3) + .6)); });
    popAt(s.yes, 810, 80, t, tcm + .2); op(s.yes, t < a("if", .3) + .2 ? 1 : 0);
    popAt(s.inU, 420, 300, t, a("unit", .4)); op(s.inU, on(t, a("unit", .4), a("photograph", .4) + .1)); popAt(s.inM, 1200, 300, t, a("money", .4)); op(s.inM, on(t, a("money", .4), a("photograph", .4) + .1));
    const tph = a("photograph", .5); tf(s.glow, `translate(810 ${1010 - 115})`); op(s.glow, .75 * on(t, tph, tph + 1.4, .35)); xWordRun(s.click, 1050, 760, t, tph, 1.1);
    // B: the letter drops in
    tf(s.box, `translate(1000 560) scale(${Math.max(0, pop(t, tB))})`); const kl = ease(ramp(t, tB + .4, tB + 1.4)); tf(s.let, `translate(${lerp(600, 1000, kl)} ${lerp(260, 410, kl)}) rotate(${lerp(-20, 0, kl)}) scale(${1 - .4 * ramp(t, tB + 1.3, tB + 1.6)})`); op(s.let, t < tB + 1.6 ? 1 : 0);
    popAt(s.lB, 620, 840, t, tB + .3);
    // C: the city centre on the real map
    const [px, py] = GEO27.SG.city; eCam(s.camC, t, [[tC, 810, 480, 1], [tD, px, py - 40, 1.45]]); g19PinRun(s.pin, px, py, t, tC + .2, 1.3); tf(s.ring, `translate(${px} ${py}) scale(${Math.max(0, pop(t, b("traffic", .4)))})`);
    popAt(s.lC, px, py - 140, t, tC + .5); popAt(s.since, 810, 800, t, tC + .4); popAt(s.manage, 810, 90, t, b("manage", .3));
    // D: two roads and a clock: jammed, then some cars move to the other road and to a later time; both flow
    const tm = b("some", .4), tf2 = b("keeps", .5), kM = ease(ramp(t, tm, tm + 1.4)); s.clk.set(8, 60 * kM * 1.5);
    tf(s.clk, `translate(1450 ${570}) scale(${.85 * Math.max(0, pop(t, tD))})`); popAt(s.lRd[0], 160, 270, t, tD + .2); popAt(s.lRd[1], 160, 650, t, tD + .3); popAt(s.hi, 900, 120, t, b("higher", .4)); op(s.hi, t < tm + 1 ? 1 : 0);
    // FIX 12 Dec 2026: every car keeps its own place in its lane (one speed for all, so the gaps never close); at "some drivers" the three
    // cars next to reach the slip road turn down it onto the other road; then both roads speed up. Distance = the speed integrated over time.
    const spd = u => lerp(40, 240, ease(ramp(u, tm + .6, tf2))), Dist = u => { let d = 0; for (let v = tD; v < u; v += 1 / 30) d += spd(v) / 30; return d; };
    const RL = 1840, xR = d => ((d % RL) + RL) % RL - 100, dNow = Dist(t), dM = Dist(tm), RX = 430, RLEN = Math.hypot(200, 380);
    const order = s.cars.map(c => ({c, g: ((RX - xR(c.i * 204 + c.ph * 30 + dM)) % RL + RL) % RL})).sort((p, q) => p.g - q.g);
    s.cars.forEach(c => { const b = c.i * 204 + c.ph * 30, mv = order.findIndex(o => o.c === c) < 3 && t > tm, gap = order.find(o => o.c === c).g, P = dNow - dM;
      const fadeEnds = x => ramp(x, -70, 30) * (1 - ramp(x, 1610, 1710));   /* the cars come and go at the road's ends */
      if (!mv || P < gap) { const x = xR(b + dNow); tf(c, `translate(${x} ${380 + 18}) scale(2)`); op(c, fadeEnds(x)); return; } op(c, 1);
      const q = P - gap; if (q < RLEN) { const k = q / RLEN; tf(c, `translate(${lerp(RX, RX + 200, k)} ${lerp(380, 760, k) + 18}) rotate(${Math.atan2(380, 200) * 180 / Math.PI * .5}) scale(2)`); return; }
      const x2 = xR(RX + 200 + 100 + q - RLEN); tf(c, `translate(${x2} ${760 + 18}) scale(2)`); op(c, fadeEnds(x2)); }); };
  return s; })();

/* ======================================================================================================================
   ERP 2 (momo1, erp2, erp2b). Momo's close-up, the gantry above the window -> "Not for long!": A: a calendar page "1 JAN 2027 · ERP 2"
   -> on "A new" B: the sky with small satellites far above (card "NOT TO SCALE"), faint signal lines down to the car, the car passes a
   blue oval painted on the road, the new unit's screen ticks -> on "No big gantries" C: the expressway, the gantry fades away ->
   erp2b D: 100 small vehicles, 99 light up with a new unit, one waits; card "99% · AS OF 1 DEC 2026 · LTA". Music is out here. */
S.erp2 = (() => { const s = scene("erp2", "#4cc9f0", "#caf0f8"), st = xWhole(s);
  s.cuM = xCU(st, "momo", "#ffd6a5", "#fdffb6", d => { const w = nG(d, {transform: "translate(1230 300)"}); el("rect", xA({x: -330, y: -240, width: 660, height: 480, rx: 40, fill: "#a05195", "stroke-width": 9}), w);
    const sk = xClip(w, ["rect", {x: -310, y: -220, width: 620, height: 440, rx: 30}]); el("rect", {x: -400, y: -300, width: 800, height: 600, fill: xGrad([[0, K27.sky1], [1, K27.sky3]])}, sk); const gg = kGantryF(sk, 900, 300, 2); tf(gg, "translate(0 260) scale(.62)"); s.qM = eQ(d, 160); tf(s.qM, "translate(1500 120)"); });
  s.A = nG(st); eBg(s.A, "#caf0f8", "#90e0ef"); s.cal = nG(s.A); el("rect", xA({x: -300, y: -300, width: 600, height: 600, rx: 40, fill: "#fff", "stroke-width": 9}), s.cal);
  el("rect", {x: -296, y: -296, width: 592, height: 150, rx: 36, fill: "#e63946"}, s.cal); el("rect", {x: -296, y: -190, width: 592, height: 44, fill: "#e63946"}, s.cal);
  xT(s.cal, 0, -200, "JANUARY 2027", 62, "#fff"); xT(s.cal, 0, 140, "1", 300, INK, {class: ""}); [-180, 180].forEach(x => el("rect", xA({x: x - 16, y: -330, width: 32, height: 80, rx: 14, fill: "#adb5bd", "stroke-width": 5}), s.cal));
  s.erp2 = chip(s.A, "ERP 2", "#1d4e89", {fs: 90}); s.sw = g19Label(s.A, "Singapore switches", INK, 50);
  s.B = nG(st); s.camB = nG(s.B); eBg(s.camB, "#03045e", "#4cc9f0"); seed = 77; for (let i = 0; i < 40; i++) el("circle", {cx: -100 + rnd() * 1900, cy: -40 + rnd() * 420, r: 2 + rnd() * 3, fill: "#fff", opacity: .7}, s.camB);
  el("rect", {x: -700, y: 700, width: 3300, height: 600, fill: K27.road}, s.camB); el("rect", {x: -700, y: 690, width: 3300, height: 14, fill: "#f4d35e"}, s.camB);
  s.ovals = [0, 1, 2].map(() => { const o = kOval(s.camB, 260); return o; });
  s.sats = [[260, 230], [810, 170], [1330, 250]].map(([x, y]) => { const q = kSat(s.camB, .55); q.x = x; q.y = y; return q; });
  s.lines = s.sats.map(() => el("path", {fill: "none", stroke: "#fff3b0", "stroke-width": 5, "stroke-dasharray": "14 16", opacity: 0}, s.camB));
  s.carB = kCar(s.camB, K27.car); s.nts = povCard17(s.B, "NOT TO SCALE"); s.obu = nG(s.B); el("rect", xA({x: -240, y: -170, width: 480, height: 340, rx: 30, fill: "#fff", "stroke-width": 7}), s.obu); const ob = kOBU(s.obu); s.obuG = ob; xT(s.obu, 0, 150, "new on-board unit", 34, INK, {class: ""}); op(ob.msg, 0);
  s.lW = g19Label(s.B, "where is the car?", "#0077b6", 46);
  s.C = nG(st); s.camCC = nG(s.C); s.chC = kChase(s.camCC); s.noG = chip(s.C, "No big gantries needed!", "#2d6a4f", {fs: 54});
  s.D = nG(st); eBg(s.D, "#f8f9fa", "#e9ecef"); s.mini = []; for (let i = 0; i < 100; i++) { const c = kMiniCar(s.D, ["#e63946", "#4361ee", "#2a9d8f", "#f4a261", "#9b5de5"][i % 5]); tf(c, `translate(${330 + (i % 10) * 112} ${230 + Math.floor(i / 10) * 66}) scale(1.1)`); s.mini.push(c); }
  s.pct = chip(s.D, "99% · AS OF 1 DEC 2026 · LTA", "#1d4e89", {fs: 50}); s.wait = g19Label(s.D, "one waits", "#6c757d", 36);
  s.run = t => { const a = (w, f) => xW("erp2", w, f), t0 = SC.erp2.t0, sg = xSeg("erp2"), tA = sg ? sg.t0 - .1 : t0, tB = a("a", .45) - .1, tC = a("no", .9) - .1, tD = xW("erp2b", "by", .02) - .3;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    if (xCUrun(s.cuM, "momo1", t)) eQRun(s.qM, 1500, 120, t, xW("momo1", "always", .6));
    tf(s.cal, `translate(560 480) rotate(${-4 + 2 * Math.sin(t)}) scale(${Math.max(0, pop(t, tA + .05))})`); /* FIX: the calendar lands with the cut ("Not for long!" no longer shows an empty frame) */ popAt(s.erp2, 1230, 420, t, a("erp", .75)); popAt(s.sw, 1230, 620, t, a("switches", .7));
    // B: satellites, signal lines, the car passes the blue ovals, the new unit works out the charge
    const ks = a("satellites", .6), kc = a("car", .65); eCam(s.camB, t, [[tB, 810, 480, 1], [tC, 860, 520, 1.08]]);
    s.sats.forEach((q, i) => tf(q, `translate(${q.x + 10 * Math.sin(t * .7 + i)} ${q.y}) scale(${.55 * Math.max(0, pop(t, ks - .3 + i * .12))})`));
    const tK = ks + 2.1, cx = t < tK ? lerp(-200, 170, ease(clamp((t - tB) / Math.max(.5, tK - tB)))) : lerp(170, 1500, clamp((t - tK) / Math.max(1, tC - tK)));   /* FIX: the car waits at the left while the SATELLITE key word is in the middle (it covered the car) */ tf(s.carB, `translate(${cx} 860) scale(.7)`); s.carB.spin(cx);
    s.lines.forEach((l, i) => { set(l, "d", `M${s.sats[i].x} ${s.sats[i].y + 30} L${cx + 118} ${860 - 105}`); op(l, .7 * ramp(t, ks, ks + .4)); });
    s.ovals.forEach((o, i) => tf(o, `translate(${300 + i * 560} 900)`)); popAt(s.nts, 810, 470, t, ks + .2); op(s.nts, t < kc ? 1 : 0); popAt(s.lW, cx + 120, 580, t, kc - .1); op(s.lW, on(t, kc - .1, a("works", .3)));
    const tw = a("works", .3); popAt(s.obu, 1150, 420, t, tw); op(s.obuG.msg, ramp(t, a("charge", .5), a("charge", .5) + .3));
    // C: the gantry fades away
    s.chC.run(t, (t - tC) * .7, lerp(.7, .35, clamp((t - tC) / 3)), .1, 1e9); op(s.chC.r.gan, 1 - ease(ramp(t, tC + .5, tC + 1.8))); eCam(s.camCC, t, [[tC, 810, 560, 1], [tD, 810, 520, 1.1]]); popAt(s.noG, 810, 120, t, tC + .2);
    // D: 99 of 100 vehicles light up
    s.mini.forEach((c, i) => { const ti = tD + .3 + ((i * 37) % 100) / 100 * 2.6; op(c.led, i === 99 ? 0 : ramp(t, ti, ti + .15) * (.75 + .25 * Math.sin(t * 5 + i)));
      /* FIX: the grid never stands still: each car hops as its new unit lights, then idles on the spot; the one without waits and fidgets */
      const hp = i === 99 ? 3 * Math.abs(Math.sin(t * 2.4)) : 14 * Math.max(0, Math.sin(Math.PI * clamp((t - ti) / .35))) + 1.5 * Math.sin(t * 3 + i * .7);
      tf(c, `translate(${330 + (i % 10) * 112 + 2 * Math.sin(t * 1.3 + i)} ${230 + Math.floor(i / 10) * 66 - hp}) scale(1.1)`); });
    popAt(s.pct, 810, 130, t, xW("erp2b", "ninety-nine", .6)); popAt(s.wait, 1340, 860, t, xW("erp2b", "need", .7)); };
  return s; })();
