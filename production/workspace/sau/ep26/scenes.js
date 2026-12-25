/* ep26/scenes.js: TheOneApp, Explored EP26 "How does a mosquito find you in the dark?! Be a mosquito!" (the narrated scenes from the cold
   open to last time's answer, back at the corridor, the turn, Singapore's B-L-O-C-K and Project Wolbachia; India, the USA, the textbook
   links and the close are in ep26/scenes2.js, the BE THE THING journey in ep26/pov.js). Load after common.js, geo_map.js, ep26/geo26.js,
   ep26/kid26.js, ep26/spr26.js, ep26/mouth26.js, ep26/lib26.js and ep26/kit26.js. Built from ep26/SCRIPT.md after the go of 11 Dec 2026.
   Rule 3: no bite, no blood, no sick people, no spray; the mosquito is small and friendly. House rules: cut on Heart's words (never inside a
   buddy's line); no still picture over 10 s. */

const xHas = (seg, w) => { const o = XAW[seg + "|" + w]; if (o === null) return false; if (o && TL.cues[o[0]] && TL.cues[o[0]][o[1]] !== undefined) return true; return xAL(seg).some(i => !!(TL.cues[i] && TL.cues[i][w] !== undefined)); };   // EP27 v2: alias-aware
const eBg = (p, c1, c2) => xBg(p, xGrad([[0, c1], [1, c2]]));
const eTint = (p, c1, c2) => { const r = el("rect", {x: -1300, y: -1000, width: 4400, height: 3000, opacity: 0, fill: xGrad([[0, c1], [1, c2]])}); p.insertBefore(r, p.childNodes[1] || null); return r; };
const eQ = (p, fs = 220, col = "#ffd60a") => xT(p, 0, fs * .36, "?", fs, col);
const eQRun = (g, x, y, t, a) => tf(g, `translate(${x} ${y}) scale(${Math.max(0, pop(t, a)) * (1 + .05 * Math.sin(t * 5))})`);
// a slow camera on a group: K = [[time, cx, cy, k], ...]; the scene point (cx, cy) goes to the middle of the screen at zoom k
function eCam(g, t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i], b = K[Math.min(i + 1, K.length - 1)];
  const u = b === a || t < a[0] ? 0 : ease(clamp((t - a[0]) / Math.max(.01, b[0] - a[0]))); const cx = lerp(a[1], b[1], u), cy = lerp(a[2], b[2], u), k = lerp(a[3], b[3], u);
  tf(g, `translate(810 480) scale(${k}) translate(${-cx} ${-cy})`); }
// a white card with a few centred lines (the first line bold in colour, the rest smaller and grey)
function eNote(p, L, col = INK, fs = 46) { const g = nG(p), w = Math.max(...L.map(s => s.length)) * fs * .55 + 90, h = fs * 1.05 + (L.length - 1) * fs * 1.05 + 70;
  el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: 28, fill: "#fff", "stroke-width": 7, filter: "url(#sh)"}), g);
  L.forEach((s, i) => xT(g, 0, -h / 2 + 35 + fs * .85 + i * fs * 1.05, s, i ? fs * .8 : fs, i ? "#495057" : col, {class: ""})); return g; }
// a text card with a red cross or a green tick in front
function eMark(p, text, good, fs = 62) { const g = nG(p), w = text.length * fs * .55 + 190; el("rect", xA({x: -w / 2, y: -62, width: w, height: 124, rx: 30, fill: "#fff", "stroke-width": 7}), g);
  const m = good ? xTick(g, 34) : xCross(g, 30); tf(m, `translate(${-w / 2 + 70} 0)`); xT(g, 40, fs * .36, text, fs, good ? "#2d6a4f" : "#d62828", {class: ""}); return g; }
// a blue curl of breath (carbon dioxide), drawn along +x; g.run(t, k)
function eSwirl(p, col = "#4cc9f0", w = 1) { const g = nG(p); g.c = [0, 1, 2].map(i => el("path", {d: `M0 0 q40 -40 80 0 t80 0 t80 0`, fill: "none", stroke: col, "stroke-width": 14 * w, "stroke-linecap": "round", opacity: .8}, g));
  g.run = (t, k) => g.c.forEach((c, i) => { const u = ((t * .5 + i / 3) % 1); tf(c, `translate(${u * 260} ${-30 + i * 30 + 14 * Math.sin(t * 2 + i)}) scale(${.6 + .6 * u})`); op(c, .85 * k * Math.sin(Math.PI * u)); }); return g; }
// the plate on its own (a dish seen a little from above), held by a hand at its left rim; g.w = the water; g.tip(k)
function ePlate(p, o = {}) { const g = nG(p); g.d = nG(g); el("path", xA({d: "M-200 0 A200 44 0 0 0 200 0 L186 26 A186 38 0 0 1 -186 26 Z", fill: "#b5633b"}), g.d);
  el("ellipse", xA({cx: 0, cy: 0, rx: 200, ry: 44, fill: "#d98a5f"}), g.d); g.w = el("ellipse", {cx: 0, cy: 2, rx: 172, ry: 34, fill: WAT, stroke: WAT2, "stroke-width": 4}, g.d);
  const gx = o.grip || 196, gy = o.grip ? 44 * Math.sqrt(Math.max(0, 1 - (gx / 200) ** 2)) : 8;
  if (o.hands !== false) g.h = [-1, 1].map(sd => { const h = nG(g.d, {transform: `translate(${sd * gx} ${gy})`});
    const fa = nG(h, {transform: `rotate(${sd * -8})`}); el("rect", xA({x: -32, y: 0, width: 64, height: 300, rx: 30, fill: SKN, "stroke-width": 6}), fa); el("rect", xA({x: -44, y: 250, width: 88, height: 1500, rx: 30, fill: "#3a86ff", "stroke-width": 6}), fa);
    el("ellipse", xA({cx: 0, cy: 6, rx: 44, ry: 38, fill: SKN, "stroke-width": 6}), h); el("ellipse", xA({cx: -sd * 18, cy: -26, rx: 24, ry: 14, fill: SKN, "stroke-width": 5}), h); return h; });
  return g; }
// tip a held plate clockwise by th degrees about its centre (cx, cy): the RIGHT rim goes down, the pool runs to that low side,
// and the stream leaves the LOWEST point of the rim and falls into (x2, y2). dr = how much has drained (0..1), fl = flow (0..1)
function ePlateTip(pl, str, cx, cy, th, dr, x2, y2, t, fl) { tf(pl, `translate(${cx} ${cy}) rotate(${th})`); const e = clamp(th / 35);
  tf(pl.w, `translate(${95 * e + 40 * dr} ${2 * e}) scale(${Math.max(.05, 1 - .5 * e - .4 * dr)} ${Math.max(.05, 1 - .25 * e - .5 * dr)})`); op(pl.w, 1 - ramp(dr, .85, 1));
  const r = th * Math.PI / 180, ph = Math.atan2(44 * Math.cos(r), 200 * Math.sin(r)), px = 200 * Math.cos(ph), py = 44 * Math.sin(ph);
  str.pour(cx + px * Math.cos(r) - py * Math.sin(r) + 3, cy + px * Math.sin(r) + py * Math.cos(r), x2, y2, t, fl * (1 - ramp(dr, .9, 1)), th); }

/* ======================================================================================================================
   COLD OPEN (c0 silent, the hook, Basil). An HDB corridor in late-afternoon light: the series pupil waters a potted plant by the door; water
   trickles through the pot into the flowerpot plate below; a faint bzzz, the pupil waves a hand by the ear; card "📍 AN HDB CORRIDOR,
   SINGAPORE" -> on "water" the camera moves in on the plate -> on "nursery" the plate cut open: wrigglers and a pupa in its little water ->
   on "grows" an adult flies up out of it -> on "breath" close on the pupil's face: a blue curl of breath, the small mosquito following it ->
   on "So" a big "?" -> Basil's close-up: "only at night"; a moon and a sun. */
S.coldOpen = (() => { const s = scene("coldOpen", "#f3ead2", "#e2d8bd"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); s.cor = cCorr(s.camA); s.kid = cKidCan(s.camA); s.str = cStream(s.camA); s.drips = [0, 1, 2].map(() => el("circle", {r: 8, fill: WAT, stroke: WAT2, "stroke-width": 3}, s.camA));
  s.mz = cMoz(s.camA, {female: true}); s.cardA = povCard17(st, "📍 AN HDB CORRIDOR, SINGAPORE");
  s.B = nG(st); eBg(s.B, "#e0fbfc", "#bde0fe"); s.cut = q9PlateCut(s.B); s.lv = [[-470, -105], [380, -105], [470, -105]].map(([x, y], i) => { const L = q9Larva(s.cut.wat, .6); tf(L, `translate(${x} ${y})`); L.ph = i; return L; });
  s.pu = q9Pupa(s.cut.wat, .42); tf(s.pu, "translate(-360 -104) scale(.42)"); /* v2: small enough to hang from the surface inside the shallow plate (tf replaces the scale, so it is set again here) */ s.lB = g19Label(s.B, "a mosquito nursery!", "#2a9d8f", 56); s.mzB = cMoz(s.B, {female: true});
  s.C = nG(st); s.camC = nG(s.C); eBg(s.camC, "#ffe8c2", "#f3ead2"); s.kC = xKidN(s.camC); s.sw = eSwirl(s.camC); s.mzC = cMoz(s.camC, {female: true}); s.lC = g19Label(s.C, "your breath", "#0077b6", 50);
  s.qC = eQ(s.C, 260);
  s.cuB = xCU(st, "basil", "#2ec4b6", "#cbf3f0", d => { s.nt = nG(d); el("rect", xA({x: -260, y: -170, width: 520, height: 340, rx: 36, fill: "#1d3557", "stroke-width": 8}), s.nt); emo(s.nt, -120, 0, 150, "🌙");
      s.ntM = cMoz(s.nt, {female: true}); tf(s.ntM, "translate(130 0) scale(.4)"); xT(s.nt, 0, 140, "night", 50, "#ffe14d"); tf(s.nt, "translate(1230 260)");
      s.dy = nG(d); el("rect", xA({x: -260, y: -170, width: 520, height: 340, rx: 36, fill: "#ffe8a3", "stroke-width": 8}), s.dy); s.dySun = emo(s.dy, -110, -10, 150, "☀️"); xT(s.dy, 100, 20, "safe?", 64, "#e85d04", {class: ""}); tf(s.dy, "translate(1230 660)"); });
  s.run = t => { const a = (w, f) => xW("hook", w, f), t0 = SC.coldOpen.t0, c0 = xSeg("c0"), tw = c0 ? c0.t0 : t0, tB = a("nursery", .3) - .15, tC = a("breath", .7) - .2;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    // A: watering; the plate fills; the bzzz; the wave
    const pour = ramp(t, tw + .3, tw + .9) * (1 - ramp(t, tw + 3.2, tw + 3.6)), A = -8 - 62 * ramp(t, tw, tw + .6), R = 50 + 65 * pour;
    const tip = cKidCanRun(s.kid, 800, 800, .95, A, R); xBodyLife(s.kid, t); s.str.pour(tip[0], tip[1], tip[0] + 40, Math.max(tip[1] + 60, 655), t, pour, A + R - 28);
    s.drips.forEach((d, i) => { const u = ((t - tw - 1.2) * 1.6 + i / 3) % 1; set(d, "cx", 1080 + (i - 1) * 30); set(d, "cy", 800 - 20 + 26 * u); op(d, t > tw + 1.2 ? .9 : 0); });
    op(s.cor.pot.water, .35 + .65 * ramp(t, tw + 1, tw + 3.5));
    const fa = ramp(t, tw + 2.1, tw + 2.4), wv = on(t, tw + 2.9, tw + 4.2, .2); tf(s.kid.armF, `translate(-6 -300) rotate(${8 - 150 * wv + 25 * wv * Math.sin(t * 14)})`);
    const hx = 800 + 40, hy = 800 - .95 * 400, an = (t - tw) * 2.6; const kp = ease(ramp(t, tw + 3.4, tw + 5.3)), cx0 = hx + 160 * Math.cos(an) + 60 * (1 - fa) * 6, cy0 = hy - 40 + 60 * Math.sin(an * 1.3);
    cMozRun(s.mz, lerp(cx0, 1900, kp), lerp(cy0, 230, kp), .1 + .12 * Math.sin(Math.PI * kp), t, {flip: kp < .02 ? Math.sin(an) > 0 : false}); op(s.mz, fa * (1 - ramp(t, tw + 5.3, tw + 5.5)));
    pCard(s.cardA, t, t0 + .2, a("water", .2), 740);
    const twa = a("water", .2); eCam(s.camA, t, [[t0, 810, 480, 1], [twa - .1, 810, 480, 1], [twa + .9, 1080, 720, 2.3]]);
    // B: the nursery
    tf(s.cut, `translate(810 ${880}) scale(.95)`); s.lv.forEach((L, i) => L.run(t * 5 + i * 2)); popAt(s.lB, 810, 140, t, tB + .2);
    const tg = a("grows", .4); cMozRun(s.mzB, lerp(700, 1100, ramp(t, tg, tg + 2)), lerp(700, 260, ease(ramp(t, tg, tg + 2))), .45, t); op(s.mzB, ramp(t, tg - .1, tg + .2));
    // C: the breath
    tf(s.kC, "translate(330 1280) scale(1.9)"); xBodyLife(s.kC, t); s.sw.run(t, ramp(t, tC, tC + .4)); tf(s.sw, "translate(560 530) scale(1.6)");
    cMozRun(s.mzC, lerp(1650, 1300, ramp(t, tC, tC + 3)) + 30 * Math.sin(t * 2), 500, .32, t, {flip: true}); popAt(s.lC, 820, 360, t, tC + .3);
    eCam(s.camC, t, [[tC, 810, 480, 1], [tC + 4, 860, 480, 1.1]]);
    eQRun(s.qC, 1550, 230, t, a("so", .8) - .1);
    if (xCUrun(s.cuB, "basil1", t)) { const b = (w, f) => xW("basil1", w, f); popAt(s.nt, 1230, 260, t, b("night", .5) - .1); popAt(s.dy, 1230, 660, t, b("daytime", .7) - .1); tf(s.dySun, `rotate(${(t * 25) % 360} -110 -10)`); cMozRun(s.ntM, 130, 0, .4, t); } };
  return s; })();

/* ======================================================================================================================
   LAST TIME'S ANSWER (EP25's Think-about-it). "Not quite, Basil!": the card "✗ only at night" -> an HDB estate in the sun, a small Aedes;
   "Aedes: mostly daytime" (NEA, WHO); "a disease called dengue" said calmly -> LAST TIME: "How can a mosquito find you, even in the dark?"
   -> an HDB bedroom at dusk: the pupil breathes out blue curls of carbon dioxide; far away a mosquito; "more than 9 m" -> on
   "Closer" one row of cues lights in turn: carbon dioxide · smell · warmth. Key word CARBON DIOXIDE. */
S.answer = (() => { const s = scene("answer", "#58b4ee", "#dff4ff"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); s.est = q9Estate(s.camA, {num: "226"}); s.sun = emo(s.camA, 0, 0, 180, "☀️"); s.mzA = cMoz(s.camA, {female: true});
  s.night = eMark(s.A, "only at night", false);
  s.day = eNote(s.A, ["Aedes: mostly in the daytime", "NEA · WHO"], "#e85d04", 60); s.den = chip(s.A, "Aedes can spread a disease called dengue", "#3a0ca3", {fs: 40});
  s.B = nG(st); eBg(s.B, "#3a0ca3", "#7209b7"); s.moonB = emo(s.B, 0, 0, 150, "🌙"); s.qB = xCard(s.B, "LAST TIME", "#06d6a0", 1380, 360); xT(s.qB, 0, 40, "How can a mosquito find you, even in the dark?", 56, INK, {class: ""});
  s.C = nG(st); s.camC = nG(s.C); eBg(s.camC, "#4a5f8a", "#6b7fa8"); el("rect", {x: -700, y: 820, width: 3300, height: 600, fill: "#8a6f5a"}, s.camC);
  el("rect", xA({x: 1180, y: 250, width: 380, height: 250, fill: "#1d2b53", "stroke-width": 10}), s.camC); emo(s.camC, 1290, 330, 70, "🌙");
  s.kC = xKidN(s.camC); s.sw = [0, 1, 2].map(() => eSwirl(s.camC)); s.mzC = cMoz(s.camC, {female: true});
  s.dist = nG(s.camC); el("path", {d: "M560 760 H1480", stroke: "#fff", "stroke-width": 8, "stroke-dasharray": "22 14"}, s.dist); [560, 1480].forEach(x => el("path", {d: `M${x} 730 V790`, stroke: "#fff", "stroke-width": 8}, s.dist));
  s.dl = chip(s.camC, "more than 9 m", "#0077b6", {fs: 46}); s.green = nG(s.camC); seed = 12; for (let i = 0; i < 6; i++) el("path", {d: `M${560 + i * 30} ${560 + (i % 3) * 30} q30 -24 60 0 t60 0`, fill: "none", stroke: "#80ed99", "stroke-width": 10, "stroke-linecap": "round"}, s.green);
  s.warm = el("circle", {cx: 470, cy: 520, r: 200, fill: "#ff9f1c", opacity: 0, filter: "url(#blur)"}, s.camC);
  s.row = nG(s.C); el("rect", xA({x: -720, y: -90, width: 1440, height: 180, rx: 40, fill: "#fff", "stroke-width": 8}), s.row);
  s.cues = [["💨", "carbon dioxide"], ["👃", "smell"], ["🌡️", "warmth"]].map(([e, n], i) => { const g = nG(s.row, {transform: `translate(${-470 + i * 470} 0)`}); g.bg = el("rect", {x: -210, y: -70, width: 420, height: 140, rx: 30, fill: "#ffd166", opacity: 0}, g); emo(g, -140, 0, 80, e); xT(g, 40, 18, n, 50, INK, {class: ""}); return g; });
  s.run = t => { const a = (w, f) => xW("answer", w, f), t0 = SC.answer.t0, tB = a("question", .3) - .4, tC = a("breathe", .55) - .2;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    // A
    const td = a("daytime", .3); tf(s.night, `translate(810 ${lerp(430, 140, ease(ramp(t, a("aedes", .1) - .3, a("aedes", .1) + .2)))}) scale(${lerp(1.3, .8, ease(ramp(t, a("aedes", .1) - .3, a("aedes", .1) + .2)))})`);
    op(s.night, ramp(t, t0 - .1, t0 + .1));
    eCam(s.camA, t, [[t0, 810, 480, 1], [a("aedes", .1), 810, 480, 1], [tB, 1000, 520, 1.2]]); cMozRun(s.mzA, 1200 + 90 * Math.sin(t * .9), 520 + 40 * Math.sin(t * 1.3), .3, t, {flip: Math.cos(t * .9) < 0}); op(s.mzA, ramp(t, a("aedes", .1), a("aedes", .1) + .3));
    tf(s.sun, `translate(1480 230) scale(${Math.max(0, pop(t, td - .2))}) rotate(${t * 6})`); popAt(s.day, 810, 380, t, td); op(s.day, ramp(t, td - .05, td + .1) * (1 - ramp(t, tB - .5, tB - .2)));
    popAt(s.den, 810, 740, t, a("dengue", .3));
    // B
    popAt(s.qB, 810, 520, t, tB + .1, .95 + .08 * ease(ramp(t, tB + .6, tC))); tf(s.moonB, `translate(810 170) scale(${Math.max(0, pop(t, tB + .3))})`);
    // C
    const tcl = a("closer", .75) - .1, kc = ease(ramp(t, tcl, tcl + 2.2)); eCam(s.camC, t, [[tC, 810, 480, 1], [tcl, 840, 480, 1.05], [tcl + 2.5, 760, 470, 1.18]]);
    tf(s.kC, "translate(300 1180) scale(1.7)"); xBodyLife(s.kC, t); s.sw.forEach((w, i) => { tf(w, `translate(${560 + i * 300} ${520 + 20 * i}) scale(${1.1 + .3 * i})`); w.run(t + i * .7, ramp(t, tC + .2 + i * .4, tC + .8 + i * .4)); });
    cMozRun(s.mzC, lerp(1500, 760, kc), lerp(470, 480, kc), .3, t, {flip: true}); op(s.dist, on(t, a("nine", .3), tcl + .3)); popAt(s.dl, 1020, 690, t, a("nine", .3)); op(s.dl, 1 - ramp(t, tcl, tcl + .3));
    op(s.green, ramp(t, a("smells", .5), a("smells", .5) + .5) * (.6 + .3 * Math.sin(t * 3))); op(s.warm, .55 * ramp(t, a("warmth", .4), a("warmth", .4) + .6));
    popAt(s.row, 810, 150, t, a("carbon", .4) - .1, .8);
    s.cues.forEach((g, i) => op(g.bg, ramp(t, a(["carbon", "smells", "warmth"][i], .4 + i * .2) - .1, a(["carbon", "smells", "warmth"][i], .4 + i * .2) + .2))); };
  return s; })();

/* the welcome board: a cut to a closer framing on "grown-up" and back to the wide one on "Singapore" (no picture over 10 s) */
(function () { const W0 = S.welcome.run; S.welcome.run = t => { W0(t); const c2 = cue("welcome", "grown-up", .45) - .1, c3 = cue("welcome", "singapore", .75) - .1;
  if (xIn(t, c2, c3)) { const b = S.welcome.board; tf(b, b.getAttribute("transform") + " translate(0 12) scale(1.18)"); } }; })();

/* ======================================================================================================================
   BACK AT THE CORRIDOR (pip1, momo1): the pupil and the buddies by the plant; Pip's close-up: "no bite!", the flowerpot plate with the whole
   life cycle above it -> Momo's close-up: she peers into the plate: "Then why don't we just stop the water?" */
S.corridor = (() => { const s = scene("corridor", "#f3ead2", "#e2d8bd"), st = xWhole(s);
  s.A = nG(st); s.cor = cCorr(s.A); s.kid = cKidCan(s.A); s.bud = ["pip", "momo", "basil"].map(w => xBud(s.A, w));
  s.cuP = xCU(st, "pip", "#a8dadc", "#e0fbfc", d => { const g = nG(d, {transform: "translate(1230 470)"}); s.okP = eMark(g, "no bite!", true, 56); tf(s.okP, "translate(-90 -330)");
    s.potP = q9Pot(g); tf(s.potP, "translate(0 380) scale(.75)"); s.loopP = cLoop(g, 200, {k: .5}); tf(s.loopP, "translate(0 -60) scale(.62)"); });
  s.cuM = xCU(st, "momo", "#ffd6a5", "#fdffb6", d => { const g = nG(d, {transform: "translate(1230 470)"}); s.potM = q9Pot(g, {plant: false}); tf(s.potM, "translate(0 260) scale(1.4)");
    s.qM = eQ(g, 200); tf(s.qM, "translate(0 -250)"); s.noW = eMark(g, "stop the water?", true, 50); tf(s.noW, "translate(0 -40)"); });
  s.run = t => { const t0 = SC.corridor.t0; cKidCanRun(s.kid, 760, 800, .9, -8, 50); xBodyLife(s.kid, t);
    s.bud.forEach((b, i) => xShow(b, [180, 400, 1500][i], 820, 300, "sit", t, {flip: i === 2}));
    if (xCUrun(s.cuP, "pip1", t)) { const a = (w, f) => xW("pip1", w, f); popAt(s.okP, -90, -330, t, a("bite", .3)); popAt(s.loopP, 0, -70, t, a("started", .6), .62); }
    if (xCUrun(s.cuM, "momo1", t)) { eQRun(s.qM, 0, -250, t, xW("momo1", "why", .3)); popAt(s.noW, 0, -40, t, xW("momo1", "stop", .7)); } };
  return s; })();

/* ======================================================================================================================
   THE TURN (turn): the flowerpot plate, the life-cycle loop above it (egg · larva · pupa · adult, arrows round, no numbers) -> on "even" a
   20-cent coin beside a coin-sized drop of water: that is enough -> on "No water" the drop of water on the floor is crossed out; the
   loop's larva and pupa turn grey and the arrows stop (the egg card stays). Key word STAGNANT WATER. 18 Dec (the checker: the plate tip
   was shown four times): the plate tip stays only in the B-L-O-C-K "L" and at the close. */
S.turn = (() => { const s = scene("turn", "#caf0f8", "#ade8f4"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); eBg(s.camA, "#caf0f8", "#ade8f4"); el("rect", {x: -700, y: 820, width: 3300, height: 600, fill: "#c9c2b2"}, s.camA);
  s.pot = q9Pot(s.camA, {plant: false}); s.loop = cLoop(s.camA, 330, {k: .7}); s.lA = g19Label(s.A, "clean, stagnant water", "#2a9d8f", 52);
  s.B = nG(st); eBg(s.B, "#fff3c4", "#ffe8a3"); s.coin = cCoin(s.B, 150); s.drop = cDrop(s.B, 150); s.eq = xT(s.B, 0, 0, "=", 140, "#6c757d", {class: ""}); s.lB = g19Label(s.B, "as little as a 20-cent coin", "#e85d04", 54);
  s.C = nG(st); s.camC = nG(s.C); eBg(s.camC, "#caf0f8", "#ade8f4"); el("rect", {x: -700, y: 820, width: 3300, height: 1800, fill: "#c9c2b2"}, s.camC);
  s.dropC = cDrop(s.camC, 170); s.xC = xCross(s.camC, 120); s.loopC = cLoop(s.camC, 330, {k: .7}); s.stamp = xRubber(s.C, "NO WATER, NO NEW MOSQUITOES!", "#2d6a4f", 64);
  s.run = t => { const a = (w, f) => xW("turn", w, f), t0 = SC.turn.t0, tB = a("even", .5) - .1, tC = a("no", .8) - .15;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    eCam(s.camA, t, [[t0, 810, 480, 1], [tB, 700, 560, 1.12]]); tf(s.pot, "translate(420 830) scale(1.3)"); tf(s.loop, `translate(1080 470) scale(${Math.max(0, pop(t, t0 + .2)) * .8})`);
    s.loop.ar.forEach((q, i) => op(q, .4 + .6 * on(t, t0 + .6 + i * .5, 1e9, .2))); popAt(s.lA, 420, 230, t, a("stagnant", .5));
    const kS = SHORT ? 1.5 : 1; popAt(s.coin, SHORT ? 560 : 500, 460, t, tB + .1, kS); popAt(s.drop, SHORT ? 1190 : 1120, 480, t, tB + .5, kS); popAt(s.eq, SHORT ? 875 : 810, 500, t, tB + .4, kS); popAt(s.lB, SHORT ? 870 : 810, SHORT ? 760 : 800, t, a("coin", .7) - .2, SHORT ? 1.4 : 1);
    // "No water": the little drop of water on the floor, crossed out; then no larva and no pupa
    popAt(s.dropC, 600, 840, t, tC + .05); popAt(s.xC, 600, 800, t, tC + .4);
    tf(s.loopC, "translate(1260 430) scale(.85)"); const g = ramp(t, tC + .9, tC + 1.7); s.loopC.st.forEach((q, i) => op(q, i === 0 ? 1 : 1 - .72 * g)); s.loopC.ar.forEach(q => op(q, 1 - .8 * g));
    eCam(s.camC, t, [[tC, 810, 480, 1], [tC + 4, 900, 500, 1.08]]); xStampRun(s.stamp, SHORT ? 870 : 650, SHORT ? 90 : 125, t, a("mosquitoes#2", .9) - .1, -4); };
  return s; })();

/* ======================================================================================================================
   SINGAPORE: THE MOZZIE WIPEOUT, B-L-O-C-K (sg1; no music). Title: an HDB block; "MOZZIE WIPEOUT · B-L-O-C-K"; NEA; "AT LEAST ONCE A
   WEEK" -> five letter tiles across the top; for each letter, as Heart says it, the action in an HDB flat: B a trowel breaks up hardened
   soil in a plant pot; L a plate is lifted, emptied into the floor trap and scrubbed; O a pail is turned upside down; C the vase water is
   changed ("every other day"); K (a landed house) a grown-up on a ladder clears the roof gutter. One row of actions. */
S.wipeout = (() => { const s = scene("wipeout", "#ffd6a5", "#fdffb6"), st = xWhole(s);
  s.T = nG(st); s.camT = nG(s.T); s.est = q9Estate(s.camT, {num: "514", col: "#e63946"}); s.title = eNote(s.T, ["MOZZIE WIPEOUT", "NEA, the National Environment Agency"], "#d62828", 84);
  s.week = chip(s.T, "📅 AT LEAST ONCE A WEEK", "#2d6a4f", {fs: 52}); s.walk = [["#3a86ff", 1, "#1d3557"], ["#e76f51", -1, "#6a040f"], ["#2a9d8f", 1, "#ffb703"]].map(([c, d, cp]) => { const q = g19Person(s.camT, {col: c, h: 150, skin: d > 0 ? SKN : SKN2, face: d}); q.d = d;
    /* 18 Dec (the checker read the left-walker as facing right): a nose and a cap's peak on the side each one faces (g19Person's inner group
       flips with its direction), so at this size the way they face is plain */
    el("path", xA({d: "M-50 -292 Q-54 -352 0 -346 Q52 -350 52 -298 Z", fill: cp, "stroke-width": 5}), q.i); el("path", xA({d: "M38 -306 Q86 -312 104 -296 Q86 -284 40 -292 Z", fill: cp, "stroke-width": 5}), q.i);
    el("path", xA({d: "M45 -284 Q70 -272 46 -260", fill: d > 0 ? SKN : SKN2, "stroke-width": 5}), q.i); return q; });
  const room = (p, c1 = "#fdf0d5") => { const g = nG(p); eBg(g, c1, "#f6d7a7"); el("rect", xA({x: 1240, y: 200, width: 420, height: 380, fill: "#9bd0e8"}), g);
    [[1300, 330, 90, 250], [1430, 280, 110, 300], [1570, 360, 80, 220]].forEach(([x, y, w, h]) => { el("rect", {x, y, width: w, height: h, fill: "#fbf4e2", stroke: INK, "stroke-width": 3}, g); for (let r = 0; r < h / 30 - 1; r++) el("rect", {x: x + 8, y: y + 12 + r * 30, width: w - 16, height: 8, fill: "#f77f00", opacity: .6}, g); });
    el("rect", {x: 1240, y: 200, width: 420, height: 380, fill: "none", stroke: INK, "stroke-width": 10}, g); el("line", {x1: 1450, y1: 200, x2: 1450, y2: 580, stroke: "#fbf4e2", "stroke-width": 14}, g); el("line", {x1: 1240, y1: 380, x2: 1660, y2: 380, stroke: "#fbf4e2", "stroke-width": 12}, g);
    el("line", {x1: 1450, y1: 200, x2: 1450, y2: 580, stroke: INK, "stroke-width": 3}, g); el("rect", xA({x: 1220, y: 580, width: 460, height: 26, rx: 6, fill: "#fbf4e2", "stroke-width": 5}), g); el("rect", {x: -700, y: 820, width: 3300, height: 600, fill: "#d4a373"}, g); el("line", {x1: -700, y1: 820, x2: 2600, y2: 820, stroke: INK, "stroke-width": 6}, g); return g; };
  s.P = [0, 1, 2, 3, 4].map(() => nG(st));
  // B
  room(s.P[0]); s.hp = cHardPot(s.P[0]); s.trw = cTrowel(s.P[0]); s.hB = cHand(s.P[0], "#3a86ff", SKN);
  // L
  room(s.P[1]); s.trL = nG(s.P[1]); el("ellipse", xA({cx: 0, cy: 0, rx: 110, ry: 28, fill: "#8d99ae", "stroke-width": 5}), s.trL); for (let i = -3; i <= 3; i++) el("line", {x1: i * 26, y1: -18, x2: i * 26, y2: 18, stroke: INK, "stroke-width": 3}, s.trL);
  s.potL = q9Pot(s.P[1], {plant: true}); s.plL = ePlate(s.P[1], {grip: 110}); s.strL = cStream(s.P[1]); s.brL = cBrush(s.P[1]);
  // O
  room(s.P[2]); s.pail = cPail(s.P[2]); s.strO = cStream(s.P[2]);
  // C
  room(s.P[3]); s.vase = cVase(s.P[3]); s.eod = chip(s.P[3], "every other day", "#3a86ff", {fs: 48}); s.jug = nG(s.P[3]); el("path", xA({d: "M-60 -90 H60 L70 60 H-70 Z", fill: "#bde0fe", "fill-opacity": .7, "stroke-width": 6}), s.jug); el("path", xA({d: "M-60 -90 L-110 -120", "stroke-width": 10}), s.jug); s.strC = cStream(s.P[3]);
  // K
  eBg(s.P[4], "#8ecae6", "#e0fbfc"); s.gut = cGutter(s.P[4]); s.lad = cLadder(s.P[4], 560); s.gu = cAdult(s.P[4], 400); s.land = chip(s.P[4], "landed homes", "#bc4749", {fs: 44});
  // the letter tiles
  s.tiles = nG(st); s.L = ["B", "L", "O", "C", "K"].map((c, i) => { const g = nG(s.tiles, {transform: `translate(${(i - 2) * 150} 0)`}); g.bg = el("rect", xA({x: -60, y: -60, width: 120, height: 120, rx: 22, fill: "#fff", "stroke-width": 7}), g); xT(g, 0, 26, c, 82, "#d62828", {class: ""}); return g; });
  s.acts = ["Break up hardened soil", "Lift and empty flowerpot plates", "Overturn pails", "Change the water in vases", "Keep roof gutters clear"].map(n => chip(st, n, "#d62828", {fs: 50}));
  s.run = t => { const a = (w, f) => xW("sg1", w, f), t0 = SC.wipeout.t0, W = ["break", "lift", "overturn", "change", "keep"], T = W.map((w, i) => a(w, .3 + i * .15) - .55), END = SC.wipeout.t1;
    xVis(s.T, t < T[0]); s.P.forEach((p, i) => xVis(p, xIn(t, T[i], i < 4 ? T[i + 1] : 1e9)));
    eCam(s.camT, t, [[t0, 810, 480, 1], [T[0], 810, 560, 1.15]]); s.walk.forEach((q, i) => q.go((i === 1 ? 1260 : 120 + i * 260) + q.d * 70 * (t - t0), 830 + i * 10, {dir: q.d})); popAt(s.title, SHORT ? 810 : 660, 230, t, a("mozzie", .4) - .2, SHORT ? 1 : .8); popAt(s.week, 810, 870, t, a("week", .5) - .1);
    tf(s.tiles, `translate(810 100) scale(${Math.max(0, pop(t, T[0] - .2)) * .85})`); const cur = T.filter(x => t >= x).length - 1;
    s.L.forEach((g, i) => { set(g.bg, "fill", i === cur ? "#ffd60a" : i < cur ? "#d8f3dc" : "#fff"); tf(g, `translate(${(i - 2) * 150} 0) scale(${i === cur ? 1.18 : 1})`); });
    s.acts.forEach((c, i) => { popAt(c, i === 4 ? 560 : 810, 220, t, T[i]); if (i !== cur) op(c, 0); });   /* K: left, clear of the grown-up's head */
    // B: the trowel breaks the crust
    let u = t - T[0]; tf(s.hp, "translate(700 820) scale(1.3)"); const jab = Math.max(0, Math.sin(u * 7)); tf(s.trw, `translate(${720 + 30 * Math.sin(u * 2)} ${460 + 50 * jab}) rotate(-20)`); tf(s.hB, `translate(${700 + 30 * Math.sin(u * 2)} ${300 + 50 * jab}) rotate(-60) scale(.7)`);
    op(s.hp.cr, 1 - ramp(u, .8, 1.6)); s.hp.bits.forEach((b, i) => { const k = ramp(u, .5 + i * .08, .9 + i * .08); tf(b, `translate(${(i - 6) * 6 * k} ${-30 * Math.sin(Math.PI * clamp(k)) })`); op(b, ramp(u, .4, .6)); });
    // L: lift, tip into the floor trap, then scrub
    u = t - T[1]; tf(s.potL, "translate(1000 820) scale(1.1)"); op(s.potL.water, 0); tf(s.trL, "translate(560 900)"); const kl = ease(ramp(u, .1, .9));
    const thL = 46 * ease(ramp(u, .55, 1.9)) * (1 - ramp(u, 2.25, 2.6)); ePlateTip(s.plL, s.strL, lerp(1000, 360, kl), lerp(820, 580, kl), thL, ramp(u, 1, 2.15), 568, 892, t, clamp((thL - 16) / 8));
    tf(s.brL, `translate(${360 + 60 * Math.sin(u * 9)} 540)`); op(s.brL, ramp(u, 2.5, 2.7));
    // O: the pail turns upside down
    u = t - T[2]; const ko = ease(ramp(u, .2, 1.8)), yo = 820 - 110 * Math.sin(Math.PI * ko); tf(s.pail, `translate(810 ${yo}) rotate(${180 * ko} 0 -110)`); cPailPour(s.strO, s.pail, 810, yo, 180 * ko, 1, 835, t);
    // C: the old water goes, fresh water in
    u = t - T[3]; tf(s.vase, "translate(760 820) scale(1.3)"); const kd = ramp(u, .3, 1), kf = ramp(u, 1.4, 2.4); { const kw = clamp(kd - kf); set(s.vase.w, "y", f1(-110 + 120 * kw)); set(s.vase.w, "height", f1(Math.max(0, 120 * (1 - kw)))); }   /* 18 Dec: the level drops inside the vase (a transform moved the clip too: the water showed under the vase) */ set(s.vase.w, "fill", u > 1.2 ? "#a2e4ff" : WAT);
    { const yj = lerp(420, 330, ramp(u, 1, 1.3)), aj = -(36 * ease(ramp(u, 1.05, 1.4)) + 22 * ramp(u, 1.4, 2.4)) * (1 - ramp(u, 2.45, 2.8)), [sx, sy] = cRot(-110, -120, aj), [ex, ey] = cRot(-50, -30, aj);
      tf(s.jug, `translate(1120 ${yj}) rotate(${aj})`); op(s.jug, ramp(u, .9, 1.1)); s.strC.pour(1120 + sx, yj + sy, 782, 575, t, on(u, 1.4, 2.4, .15), Math.atan2(ey, Math.abs(ex)) * 180 / Math.PI); } popAt(s.eod, SHORT ? 1150 : 400, SHORT ? 720 : 470, t, T[3] + .5); /* 18 Dec: left of the vase, clear of the jug (and of the buddies) */
    // K: a grown-up on a ladder clears the gutter
    u = t - T[4]; tf(s.gut, "translate(810 160)"); tf(s.lad, "translate(1150 900)"); tf(s.gu, `translate(1160 ${lerp(900, 650, ease(ramp(u, 0, .8)))})`); s.gu.walk(u < .8 ? u * 10 : 0);
    tf(s.gu.arm, `translate(0 -210) rotate(${-122 + 12 * Math.sin(u * 6) * ramp(u, .8, 1)})`); /* v2: the hand reaches the gutter beside the head, not hidden behind it */ op(s.gut.leaves, 1 - ramp(u, 1, 2.4)); popAt(s.land, 400, 820, t, T[4] + .3);
    eCam(s.P[4], t, [[T[4], 810, 480, 1], [T[4] + 4, 900, 420, 1.1]]); };
  return s; })();

/* ======================================================================================================================
   PROJECT WOLBACHIA (sg2, basil2, sg3; a soft music bed). A release box at the foot of an HDB block: "Singapore's second trick" -> Basil's
   close-up: a little swarm, "?!" -> "Not these!": males fly out of the box (bushy antennae, NEA's male Wolbachia-Aedes); an inset: tiny dots
   inside one male, "Wolbachia (a natural bacterium)"; "males don't bite" -> a male meets a wild female; her eggs stay closed, a small ✗
   under them -> a row of HDB blocks, just over half lit: "53% OF HOMES · OCT 2026 (NEA)" -> "MORE THAN 70% LOWER DENGUE RISK IN RELEASE
   AREAS". Chip "Explored EP09 ▶". */
const INS_S = [330, 300, .72];   /* a Short: the Wolbachia inset (x, y, scale) */
S.wolbachia = (() => { const s = scene("wolbachia", "#58b4ee", "#dff4ff"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); s.est = q9Estate(s.camA, {num: " ", col: "#2a9d8f"}); if (SHORT) el("rect", {x: -2000, y: 1030, width: 6000, height: 3000, fill: "#8fce7e"}, s.camA);   /* a Short: the grass reaches the bottom */ s.box = cRelease(s.camA); s.males = []; seed = 3;
  for (let i = 0; i < 14; i++) { const m = cMoz(s.camA, {}); m.a = rnd() * 6.28; m.r = 80 + rnd() * 260; m.v = .5 + rnd(); s.males.push(m); }
  s.trick = chip(s.A, "Singapore's second trick", "#2a9d8f", {fs: 52}); s.ep9 = chip(st, "Explored EP09 ▶", "#f72585", {fs: 36});
  s.ins = nG(s.A); el("circle", xA({r: 260, fill: "#fff", "stroke-width": 9}), s.ins); s.bigM = q9Moz(s.ins, {}); tf(s.bigM, "translate(-10 -20) scale(.95)"); op(s.bigM.wol, 1);
  s.wl = g19Label(s.ins, "Wolbachia (a natural bacterium)", "#7b2cbf", 40); tf(s.wl, "translate(0 210)"); s.nb = eMark(s.A, "males don't bite", true, 54);
  s.B = nG(st); eBg(s.B, "#e9f5db", "#cfe1b9"); s.mB = q9Moz(s.B, {}); s.fB = q9Moz(s.B, {female: true}); s.heart = emo(s.B, 0, 0, 80, "💞");
  s.eggs = nG(s.B); for (let i = 0; i < 7; i++) { const e = q9Egg(s.eggs, 3); tf(e, `translate(${(i - 3) * 130} 0) rotate(${(i % 2 ? 1 : -1) * 8})`); }
  s.xE = xCross(s.B, 40); s.lE = g19Label(s.B, "the eggs don't hatch", "#d62828", 52); s.lM = g19Label(s.B, "male with Wolbachia", INK, 38); s.lF = g19Label(s.B, "wild female", INK, 38);
  s.C = nG(st); s.camC = nG(s.C); eBg(s.camC, "#7fb6e0", "#dff4ff"); el("rect", {x: -700, y: 760, width: 3300, height: SHORT ? 3000 : 600, fill: "#8fce7e"}, s.camC);
  s.blk = []; for (let i = 0; i < 15; i++) { const b = nG(s.camC, {transform: `translate(${-60 + (i % 15) * 128} 760)`}); el("rect", xA({x: -52, y: -360 + (i % 3) * 40, width: 104, height: 360 - (i % 3) * 40, fill: "#fbf4e2", "stroke-width": 5}), b);
    b.w = []; for (let r = 0; r < 7 - (i % 3); r++) for (let c = 0; c < 2; c++) b.w.push(el("rect", {x: -36 + c * 40, y: -330 + (i % 3) * 40 + r * 44, width: 30, height: 24, fill: "#adb5bd", stroke: INK, "stroke-width": 2}, b)); s.blk.push(b); }
  s.pc = eNote(s.C, ["53% OF HOMES · OCT 2026", "more than 840,000 households · NEA"], "#2a9d8f", 66); s.r70 = eNote(s.C, ["MORE THAN 70% LOWER DENGUE RISK", "in release areas · NEA, NEJM 2026"], "#e85d04", 60);
  s.D = nG(st); s.camD = nG(s.D); eBg(s.camD, "#ffe1a8", "#ffb37a"); el("rect", {x: -700, y: 820, width: 3300, height: SHORT ? 3000 : 600, fill: "#8fce7e"}, s.camD);
  s.blkD = q9Block(s.camD, {fl: 8, un: 5, num: "412"}); tf(s.blkD, "translate(430 820) scale(.7)"); s.big = nG(s.camD);
  el("path", xA({d: "M-70 -220 H70 V40 H150 L0 220 L-150 40 H-70 Z", fill: "#06d6a0", "stroke-width": 9}), s.big); s.pct = xT(s.camD, 0, 0, "70%", 230, "#e85d04"); s.D.appendChild(s.r70);
  s.cuB = xCU(st, "basil", "#ffadad", "#ffd6a5", d => { s.sw = nG(d, {transform: "translate(1230 400)"}); seed = 8; s.swm = []; for (let i = 0; i < 9; i++) { const m = cMoz(s.sw, {}); m.a = rnd() * 6.28; m.r = 60 + rnd() * 200; s.swm.push(m); } s.qx = xT(s.sw, 0, 330, "?!", 200, "#d62828"); });
  s.run = t => { const a = (w, f) => xW(xSeg("sg3") ? "sg3" : "sg3s", w, f), sgA = xSeg("sg2"), t0 = SC.wolbachia.t0, tB = a("when", .45) - .1, tC = xHas("sg3", "october") ? a("october", .6) - .2 : 1e9, tD = xHas("sg3", "release") ? a("release", .6) - .4 : 1e9;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    eCam(s.camD, t, [[tD, 810, 480, 1.08], [tD + 4.5, 860, 470, 1]]); popAt(s.big, 960, SHORT ? 520 : 600, t, tD + .1, SHORT ? .8 : 1);   /* a Short: smaller and higher, so its tip stays above the buddies' heads */ popAt(s.pct, SHORT ? 645 : 1400, SHORT ? 546 : 680, t, a("seventy", .5) - .3, SHORT ? .75 : 1);   /* a Short: left of the arrow, inside the frame */ popAt(s.r70, SHORT ? 790 : 810, 170, t, tD + .2, .82);   /* a Short: centred, so its right end stays out of the right 160 px */
    const tr = xHas("sg3", "these") ? a("these", .05) : a("project", .05) - .2, kz = ease(ramp(t, tr, tr + 1));
    eCam(s.camA, t, [[t0, 810, 480, 1], [t0 + 2, 900, 560, 1.15], [tr, 900, 560, 1.15], [tr + 1.2, 1150, 600, 1.4]]);
    const BX = SHORT ? 1000 : 1200; tf(s.box, `translate(${BX} 800) scale(.8)`); const to = sgA ? xW("sg2", "coming", .8) : tr; s.box.open(ease(ramp(t, to - .2, to + .3)));
    s.males.forEach((m, i) => { const u = t - to - i * .12; const k = clamp(u / 1.5); const x = BX + Math.cos(m.a + u * m.v) * m.r * k, y = 600 - 120 * k + Math.sin(m.a * 2 + u * m.v * 1.3) * m.r * .5 * k; cMozRun(m, x, y, .12, t, {flip: BX + Math.cos(m.a + (u + .04) * m.v) * m.r * clamp((u + .04) / 1.5) < x}); /* v2: faces the way it moves */ op(m, u > 0 ? 1 : 0); });
    if (sgA) popAt(s.trick, 810, 120, t, xW("sg2", "second", .4)); else op(s.trick, 0);
    const tw = a("bacterium", .5) - .3; popAt(s.ins, SHORT ? INS_S[0] : 340, SHORT ? INS_S[1] : 440, t, tw, SHORT ? INS_S[2] : .7);   /* 18 Dec: smaller and further left, clear of the box and its "MALES" label */ op(s.ins, on(t, tw, tB - .05, .2)); popAt(s.nb, SHORT ? 790 : 520, SHORT ? 0 : 830, t, a("and", .5) - .1);   /* 18 Dec: up on "And males don't bite!" (on "bite" it showed for 1.1 s), 20 higher, off the caption; a Short: in the sky above the inset (at 850 it fell behind the buddies) */
    popAt(s.ep9, SHORT ? 470 : 220, 190, t, a("project", .1) + .3, SHORT ? 1.3 : 1);
    // B: a male meets a wild female; her eggs stay closed
    // a Short: the whole meeting sits 180 higher, so the eggs' label clears the buddies (who stand above the captions)
    const km = ease(ramp(t, tB, tB + 1.4)), mk = SHORT ? 1.15 : .7, dY = SHORT ? -180 : 0; tf(s.mB, `translate(${lerp(SHORT ? 300 : 200, SHORT ? 520 : 560, km)} ${SHORT ? 360 + dY : 330}) scale(${mk})`); tf(s.fB, `translate(${lerp(SHORT ? 1280 : 1420, 1060, km)} ${SHORT ? 360 + dY : 330}) scale(${-mk} ${mk})`); s.mB.fly(1 - km); s.fB.fly(1 - km);
    tf(s.heart, `translate(810 ${260 + dY}) scale(${Math.max(0, pop(t, tB + 1.3)) * (1 - ramp(t, tB + 2.6, tB + 3))})`); popAt(s.lM, SHORT ? 520 : 520, SHORT ? 150 + dY : 180, t, tB + .2, SHORT ? 1.5 : 1); popAt(s.lF, SHORT ? 1080 : 1100, SHORT ? 150 + dY : 180, t, tB + .4, SHORT ? 1.5 : 1);
    const th = a("hatch", .6) - .3; popAt(s.eggs, 790, 640 + dY, t, th - .7, SHORT ? 1.15 : 1); popAt(s.xE, 790, 640 + dY, t, th, SHORT ? 2 : 1.6); popAt(s.lE, 790, SHORT ? 820 + dY : 790, t, th + .1, SHORT ? 1.4 : 1);
    // C: just over half of homes
    eCam(s.camC, t, [[tC, 810, 480, 1], [tC + 6, 860, 480, 1.08]]); const kh = ramp(t, a("half", .4) - .4, a("half", .4) + .8);
    s.blk.forEach((b, i) => { const lit = i < 8 && kh * 8 > i; b.w.forEach(w => set(w, "fill", lit ? "#ffd166" : "#adb5bd")); });
    popAt(s.pc, SHORT ? 725 : 760, 200, t, a("half", .4), .82);   /* a Short: a little left, out of the right 160 px */ op(s.pc, ramp(t, a("half", .4) - .05, a("half", .4) + .1) * (1 - ramp(t, a("risk", .5) - .3, a("risk", .5))));
    if (xCUrun(s.cuB, "basil2", t)) s.swm.forEach((m, i) => cMozRun(m, Math.cos(m.a + t * 1.3) * m.r, Math.sin(m.a + t * 1.7) * m.r * .6, .14, t, {flip: Math.sin(m.a + t * 1.3) > 0})); };
  return s; })();
