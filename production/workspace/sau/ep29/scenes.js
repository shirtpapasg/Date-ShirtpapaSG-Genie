/* ep29/scenes.js: TheOneApp, Explored EP29 "Where do firework colours come from? And why is the bang late?" (the narrated scenes from the
   cold open to last time's answer, the welcome board, back at the promenade, and pets at home; the world, the count, the textbook links,
   try this, think about it and the close are in ep29/scenes2.js, the BE THE FIREWORK STAR journey in ep29/pov.js). Load after common.js,
   geo_map.js, ep29/geo29.js, ep29/kid29.js, ep29/spr29.js, ep29/mouth29.js, ep29/lib29.js and ep29/kit29.js. Built from ep29/SCRIPT.md.
   Rule 3: fireworks are only ever far away over the water; the pupil stands at the promenade rail with a grown-up's hand on the shoulder;
   the colours of the metals are shown as calm lights behind glass; pets rest indoors. No white flash anywhere: every burst opens in its
   own colour over about half a second. House rules: cut on Heart's words (never inside a buddy's line); no still picture over 10 s. */

const xHas = (seg, w) => !!(TL.cues[seg] && TL.cues[seg][w] !== undefined);
const nG = (p, a) => el("g", a || {}, p);
const eBg = (p, c1, c2) => xBg(p, xGrad([[0, c1], [1, c2]]));
const eTint = (p, c1, c2) => { const r = el("rect", {x: -1300, y: -1000, width: 4400, height: 3000, opacity: 0, fill: xGrad([[0, c1], [1, c2]])}); p.insertBefore(r, p.childNodes[1] || null); return r; };
const eQ = (p, fs = 220, col = "#ffd60a") => xT(p, 0, fs * .36, "?", fs, col);
const eQRun = (g, x, y, t, a) => tf(g, `translate(${x} ${y}) scale(${Math.max(0, pop(t, a)) * (1 + .05 * Math.sin(t * 5))})`);
// a text card with a red cross or a green tick in front
function eMark(p, text, good) { const g = nG(p), w = text.length * 34 + 190; el("rect", xA({x: -w / 2, y: -62, width: w, height: 124, rx: 30, fill: "#fff", "stroke-width": 7}), g);
  const m = good ? xTick(g, 34) : xCross(g, 30); tf(m, `translate(${-w / 2 + 70} 0)`); xT(g, 40, 22, text, 62, good ? "#2d6a4f" : "#d62828", {class: ""}); return g; }
// a slow camera on a group: K = [[time, cx, cy, k], ...]; the scene point (cx, cy) goes to the middle of the screen at zoom k
function eCam(g, t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i], b = K[Math.min(i + 1, K.length - 1)];
  const u = b === a || t < a[0] ? 0 : ease(clamp((t - a[0]) / Math.max(.01, b[0] - a[0]))); const cx = lerp(a[1], b[1], u), cy = lerp(a[2], b[2], u), k = lerp(a[3], b[3], u);
  tf(g, `translate(810 480) scale(${k}) translate(${-cx} ${-cy})`); }
// a white card with a few centred lines (the first line bold in colour, the rest smaller and grey)
function eNote(p, L, col = INK, fs = 46) { const g = nG(p), w = Math.max(...L.map(s => s.length)) * fs * .55 + 90, h = fs * 1.05 + (L.length - 1) * fs * 1.05 + 70;
  el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: 28, fill: "#fff", "stroke-width": 7, filter: "url(#sh)"}), g);
  L.forEach((s, i) => xT(g, 0, -h / 2 + 35 + fs * .85 + i * fs * 1.05, s, i ? fs * .8 : fs, i ? "#495057" : col, {class: ""})); return g; }
// the night bay set (sky, skyline, water, the far bank's tiny crowd, the promenade rail in front at yP): used by several scenes
function eBay(p, o = {}) { const g = nG(p), yS = o.yS || 600, yP = o.yP || 880; if (!o.noSky) g.sky = fNight(g, o.sd || 3); g.city = fSkyline(g, -300, 1900, {sd: o.sd || 11, h: o.h || 1}); tf(g.city, `translate(0 ${yS})`);
  g.water = fWater(g); tf(g.water, `translate(0 ${yS})`); g.far = fCrowd(g, -200, 1800, .5, 5); tf(g.far, `translate(0 ${yS + 6})`);
  if (o.pontoon) { g.pon = fPontoon(g, 560); tf(g.pon, `translate(${o.pontoon} ${yS + 120}) scale(.6)`); }
  if (yP < 1100) { g.prom = fPromenade(g); tf(g.prom, `translate(0 ${yP})`); } g.yS = yS; return g; }

/* ======================================================================================================================
   COLD OPEN (c0 silent, the hook, Basil). Night at the Marina Bay promenade: the series pupil at the rail, a grown-up's hand on the
   shoulder; far over the water a red burst opens (c0 +0.3 s) and lights the faces red; the counter 1, 2, 3 (real seconds); only then a
   soft distant BOOM -> on "On New Year's Eve" three windows: night skies in Singapore, India and the USA, each with its own burst ->
   on "where" one big sky of red, green, blue and yellow bursts: "🎨 Where do the colours come from?" -> on "why" a side view: the light
   reaches the pupil at once, the grey sound ring still on its way: "⚡ then 🔊 Why is the bang late?" -> Basil's close-up: a paint pot
   and a brush beside a firework shell ("paint on the outside"). */
S.coldOpen = (() => { const s = scene("coldOpen", "#0a0f33", "#2a1a6e"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); s.bay = eBay(s.camA, {pontoon: 1180}); s.bA = fBurst(s.camA, FW.red, 200); s.bA2 = fBurst(s.camA, FW.red, 170);
  s.glowA = el("rect", {x: -700, y: -900, width: 3300, height: 3000, fill: FW.red, opacity: 0}, s.camA);
  s.adult = fAdult(s.camA); s.kid = xKidN(s.camA);
  s.cnt = [1, 2, 3].map(n => fCount(s.A, n)); s.boom = xWord(s.A, "BOOM!", "#ffb4a2", 130);
  s.cardA = povCard17(st, "📍 MARINA BAY, SINGAPORE · NEW YEAR'S EVE");
  s.B = nG(st); eBg(s.B, "#1b1b3a", "#3a0ca3"); s.win = [["SINGAPORE", FW.red, FW.green], ["INDIA", FW.yellow, FW.violet], ["USA", FW.blue, FW.red]].map(([n, c1, c2], i) => {
    const g = nG(s.B), c = xClip(g, ["rect", {x: -260, y: -220, width: 520, height: 440, rx: 30}]); xBg(c, xGrad([[0, "#0a0f33"], [1, ["#3c1f7a", "#5a189a", "#14213d"][i]]]));
    seed = 30 + i; for (let k = 0; k < 18; k++) el("circle", {cx: -250 + rnd() * 500, cy: -210 + rnd() * 240, r: 1.5 + rnd() * 2, fill: "#fff", opacity: .5}, c);
    const sk = fSkyline(c, -300, 300, {sd: 40 + i, h: .55}); tf(sk, "translate(0 140)"); el("rect", {x: -300, y: 140, width: 600, height: 120, fill: "#14213d"}, c);
    if (i === 1) { const d = fDiya(c, .8); tf(d, "translate(-170 190)"); const d2 = fDiya(c, .8); tf(d2, "translate(-80 190)"); }
    g.b1 = fBurst(c, c1, 110, {n: 20}); g.b2 = fBurst(c, c2, 90, {n: 18});
    el("rect", xA({x: -260, y: -220, width: 520, height: 440, rx: 30, fill: "none", "stroke-width": 9}), g); g.lab = chip(g, n, "#f72585", {fs: 40}); tf(g.lab, "translate(0 230)"); return g; });
  s.wl = chip(s.B, "🎆 NEW YEAR'S EVE, AROUND THE WORLD", "#3a0ca3", {fs: 46});
  s.C = nG(st); s.camC = nG(s.C); s.bayC = eBay(s.camC, {yP: 2000, sd: 8}); s.bC = [FW.red, FW.green, FW.blue, FW.yellow, FW.gold].map((c, i) => fBurst(s.camC, c, [190, 160, 170, 150, 130][i]));
  s.qC = chip(s.C, "🎨 Where do the colours come from?", "#7b2cbf", {fs: 56}); s.qmC = eQ(s.C, 200);
  s.D = nG(st); eBg(s.D, "#0a0f33", "#3c1f7a"); el("rect", {x: -700, y: 760, width: 3300, height: 600, fill: "#14213d"}, s.D); s.lnD = fCrowd(s.D, 1250, 1700, 1.2, 9); tf(s.lnD, "translate(0 760)");
  s.bD = fBurst(s.D, FW.red, 170); s.beam = el("path", {stroke: "#ff8fa3", "stroke-width": 12, "stroke-linecap": "round", opacity: 0}, s.D); s.ringD = fRing(s.D);
  s.kD = xKidN(s.D); s.lab1 = chip(s.D, "⚡ light: here at once", "#e63946", {fs: 40}); s.lab2 = chip(s.D, "🔊 sound: still on its way", "#6c757d", {fs: 40});
  s.qD = chip(s.D, "⚡ then 🔊  Why is the bang late?", "#0077b6", {fs: 54});
  s.cuB = xCU(st, "basil", "#2ec4b6", "#cbf3f0", d => { const g = nG(d, {transform: "translate(1230 420)"}); s.shB = fShell(g, 150); tf(s.shB, "translate(60 40)");
    s.pot = nG(g); el("path", xA({d: "M-90 -60 H90 L76 90 H-76 Z", fill: "#e63946", "stroke-width": 7}), s.pot); el("ellipse", xA({cy: -60, rx: 90, ry: 22, fill: "#ff8fa3", "stroke-width": 6}), s.pot); xT(s.pot, 0, 40, "PAINT", 40, "#fff");
    tf(s.pot, "translate(-230 230)"); s.brush = nG(g); el("rect", xA({x: -12, y: -170, width: 24, height: 170, rx: 10, fill: "#bc6c25", "stroke-width": 5}), s.brush); el("path", xA({d: "M-20 0 H20 L14 60 Q0 76 -14 60 Z", fill: "#e63946", "stroke-width": 5}), s.brush); });
  s.run = t => { const a = (w, f) => xW("hook", w, f), t0 = SC.coldOpen.t0, c0 = xSeg("c0"), tc = c0 ? c0.t0 : t0, tB = a("on", .4) - .1, tC = a("where", .62) - .1, tD = a("why", .78) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    // A: the promenade. c0: the red burst at +0.3 s, counter 1-2-3 (real seconds), BOOM at +3.3 s; the hook's "flash of red" a second burst
    const tf1 = tc + .3, tf2 = a("flash", .1) + .1, tBoom = a("then", .3) + .7;   /* FIX: Heart no longer says "BOOM!"; the boom sound and the word art land in the pause after "then..." */
    eCam(s.camA, t, [[tc, 760, 560, 1.12], [tc + 4, 820, 470, 1], [tB, 860, 430, .96]]); s.bay.water.run(t, FW.red, Math.max(s.bA.run(t, 1150, 230, tf1), s.bA2.run(t, 700, 200, tf2)));
    op(s.glowA, .06 * Math.max(clamp(1 - Math.abs(t - tf1 - .8) / 1.4), clamp(1 - Math.abs(t - tf2 - .8) / 1.4))); s.bay.far.lit(FW.red, clamp(1 - Math.abs(t - tf1 - .8) / 1.6));
    tf(s.adult, "translate(230 1010)"); tf(s.kid, "translate(400 1010) scale(.74)"); xBodyLife(s.kid, t); tf(s.kid.head, `rotate(${-10 * ease(ramp(t, tf1, tf1 + .5))} 0 -380)`);
    s.cnt.forEach((g, i) => { const tk = tc + 1.3 + i; popAt(g, (SHORT ? 1060 : 1270) + i * (SHORT ? 150 : 170), 480, t, tk, .8);   /* FIX: the 3 stays inside the Short frame */ op(g, on(t, tk - .05, tc + 4.6, .2)); });
    xWordRun(s.boom, 1300, 330, t, tc + 3.3, 1.1); if (t > tB - 2) xWordRun(s.boom, 1300, 330, t, tBoom, 1.2);
    pCard(s.cardA, t, tc + .4, tB, 80);
    // B: the three skies
    s.win.forEach((g, i) => { popAt(g, 300 + i * 510, 470, t, tB + .1 + i * .15, .95); const b0 = tB + .5 + i * .35; popAt(g.lab, 0, 230, t, tB + .4 + i * .15); g.b1.run(t, -60 + 30 * i, -60, fEvery(t, b0, 1.6)); g.b2.run(t, 100 - 40 * i, -110, fEvery(t, b0 + .8, 1.6)); });
    popAt(s.wl, 810, 90, t, a("fireworks", .5));
    // C: the colours
    eCam(s.camC, t, [[tC, 810, 420, 1.1], [tD, 810, 460, 1]]); const P = [[560, 230], [1060, 190], [810, 330], [330, 340], [1290, 360]];
    let mx = 0; s.bC.forEach((b, i) => { mx = Math.max(mx, b.run(t, P[i][0], P[i][1], fEvery(t, tC + .2 + i * .45, 2.6))); }); s.bayC.water.run(t, FW.violet, mx * .4);
    popAt(s.qC, 810, 860, t, a("colours", .65)); eQRun(s.qmC, 1500, 600, t, a("come", .7));
    // D: flash first, the sound still on its way
    const tl = tD + .5; s.bD.run(t, 300, 220, tl, {noTrail: true}); const kb = ramp(t, tl, tl + .12); set(s.beam, "d", `M300 220 L${lerp(300, 1390, kb)} ${lerp(220, 560, kb)}`); op(s.beam, on(t, tl, tl + 1.2, .1) * .9);
    s.ringD.at(300, 220, 40 + 230 * ramp(t, tl, tl + 6), on(t, tl, 1e9, .3), .7); tf(s.kD, "translate(1400 900) scale(.62)"); xBodyLife(s.kD, t);
    popAt(s.lab1, 1340, 160, t, a("flash#2", .5)); popAt(s.lab2, 560, 600, t, a("hear", .78)); popAt(s.qD, 810, 820, t, a("bang", .85) - .2);   /* FIX: off the caption row and the frame edge */
    if (xCUrun(s.cuB, "basil1", t)) { const p = xW("basil1", "paint", .5); tf(s.brush, `translate(${60 + 30 * Math.sin(t * 6)} ${-40 + 20 * Math.cos(t * 6)}) rotate(${-30 + 15 * Math.sin(t * 6)})`); popAt(s.pot, -230, 230, t, p - .2); } };
  return s; })();

/* ======================================================================================================================
   LAST TIME'S ANSWER ("Not paint, Basil!"): "✗ paint on the outside" -> on "last" the LAST TIME card and the question -> on "Different"
   four calm coloured lights behind glass (a scientist's demonstration, nobody near): the metals' names in the row above, their colours
   in the row below, each lighting on Heart's word -> on "gold" gold sparks: tiny bits of charcoal or iron, glowing hot. Rule 10. */
S.answer = (() => { const s = scene("answer", "#e9ecef", "#ced4da"), st = xWhole(s);
  s.A = nG(st); eBg(s.A, "#f8f9fa", "#dee2e6"); s.paint = eMark(s.A, "paint on the outside", false); s.shA = fShell(s.A, 170); s.star = fStar(s.A, 90); s.chem = eMark(s.A, "metals inside", true);
  s.strike = el("path", {d: "M-330 0 H330", stroke: "#d62828", "stroke-width": 16, "stroke-linecap": "round"}, s.paint);
  s.B = nG(st); eBg(s.B, "#3a0ca3", "#7209b7"); s.qB = xCard(s.B, "LAST TIME", "#06d6a0", 1300, 360); xT(s.qB, 0, 40, "Where do firework colours come from?", 58, INK, {class: ""});
  s.C = nG(st); s.camC = nG(s.C); eBg(s.camC, "#e2eafc", "#b6ccfe"); el("rect", {x: -700, y: 790, width: 3300, height: 600, fill: "#8d99ae"}, s.camC);
  const M = [["strontium", "red", FW.red], ["barium", "green", FW.green], ["copper", "blue", FW.blue], ["sodium", "yellow", FW.yellow]], X = [270, 630, 990, 1350];
  s.lamps = M.map(([m, c, col], i) => { const L = fLamp(s.camC, col, 190); tf(L, `translate(${X[i]} 780)`); L.m = g19Label(s.camC, m, INK, 46); L.c = xT(s.camC, 0, 0, c, 64, col); L.w = m; return L; });
  s.hot = chip(s.C, "🔥 very hot → each metal glows its own colour", "#e85d04", {fs: 42}); s.glassC = g19Label(s.C, "behind glass, in a science lab", "#495057", 34);
  s.D = nG(st); s.camD = nG(s.D); eBg(s.camD, "#14213d", "#3c1f7a"); s.sp = [0, 1, 2].map(() => fSparks(s.camD, 34)); s.gold = chip(s.D, "✨ GOLD SPARKS", "#b5838d", {fs: 54});
  s.bits = [["charcoal", "#343a40"], ["iron", "#6c757d"]].map(([n, c]) => { const g = nG(s.D); el("circle", {r: 70, fill: "#f6b73c", opacity: .4, filter: "url(#blur)"}, g); el("path", xA({d: "M-40 -20 L-10 -44 L36 -30 L44 14 L10 40 L-36 26 Z", fill: c, "stroke-width": 6}), g);
    el("path", {d: "M-24 -10 L10 -26 L28 6", stroke: "#f6b73c", "stroke-width": 6, fill: "none", "stroke-linecap": "round"}, g); g.l = xT(g, 0, 110, n, 50, "#fff"); return g; });
  s.run = t => { const a = (w, f) => xW("answer", w, f), t0 = SC.answer.t0, tB = a("last", .2) - .1, tC = a("different", .3) - .1, tD = a("gold", .85) - .2;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    popAt(s.paint, 810, 220, t, t0 - .65, 1);   /* FIX: no near-empty frame at the cut */ op(s.strike, 0);   /* house rule: a ✗ card has no strikeout line */ tf(s.shA, `translate(560 ${620}) scale(${Math.max(0, pop(t, t0 - .45))})`);
    tf(s.star, `translate(1060 600) scale(${Math.max(0, pop(t, t0 + .9))})`); s.star.glow(FW.red, ramp(t, t0 + 1.1, t0 + 1.6)); popAt(s.chem, 1060, 830, t, t0 + 1.1, .8);
    popAt(s.qB, 810, 470, t, tB + .1, .95);
    eCam(s.camC, t, [[tC, 450, 600, 1.4], [a("barium", .5), 450, 600, 1.4], [a("copper", .4), 810, 560, 1], [tD, 810, 520, .96]]);
    s.lamps.forEach((L, i) => { const w = a(L.w, .5 + i * .07), k = ease(ramp(t, w, w + .5)); L.on(Math.max(k, .15 * ramp(t, a("hot", .45), a("hot", .45) + .4)), t);
      popAt(L.m, [270, 630, 990, 1350][i], 410, t, w - .15, .9);   /* FIX: clear of the top chip under the zoom */ popAt(L.c, [270, 630, 990, 1350][i], 900, t, w + .35); });
    popAt(s.hot, 810, 120, t, a("hot", .45)); popAt(s.glassC, 810, 830, t, a("hot", .45) + .4); op(s.glassC, Math.min(ramp(t, a("hot", .45) + .35, a("hot", .45) + .5), 1 - ramp(t, a("strontium", .5) - .1, a("strontium", .5) + .1)));   /* FIX: gone before the colour names come in */
    eCam(s.camD, t, [[tD, 810, 480, 1.1], [tD + 5, 810, 480, 1]]); s.sp.forEach((S2, i) => { tf(S2, `translate(${420 + i * 390} ${420 - 60 * (i % 2)})`); S2.run(t + i * .33, ramp(t, tD, tD + .4)); });
    popAt(s.gold, 810, 110, t, tD + .2); s.bits.forEach((g, i) => popAt(g, 560 + i * 500, 800, t, a(i ? "iron" : "charcoal", .6))); };
  return s; })();

/* the welcome board with FOUR goals (common.js lays out three): the rows are drawn again closer together; a cut to a closer framing on
   "how you glow" and back on "Singapore" (no picture over 10 s) */
(function () { const W = S.welcome, I = CFG.intro || {goals: []}; if (!W || !W.rows) return; W.rows.forEach(r => r.g.remove());
  const cols = ["#ff5d73", "#3a86ff", "#06d6a0", "#f4a261"];
  W.rows = I.goals.map(([icon, label, cw], i) => { const g = el("g", {}, W.board), y = -165 + i * 138;
    el("circle", {cx: -450, cy: y, r: 50, fill: cols[i], stroke: INK, "stroke-width": 6}, g);
    tx(g, {x: -450, y: y + 22, "text-anchor": "middle", "font-size": 62, "font-weight": 700, fill: "#fff"}, String(i + 1));
    emo(g, -330, y, 76, icon); tx(g, {x: -260, y: y + 19, "font-size": Math.min(52, 780 / (label.length * .53)), "font-weight": 700, fill: INK}, label); return {g, cw}; });
  const W0 = W.run; W.run = t => { W0(t);
    /* FIX: the first row lands with the board (the board was empty for about a second), with a small bump on its own word */
    { const tb = cue("welcome", "today", .25) - .35, r = W.rows[0]; if (r) { const k = Math.max(0, pop(t, tb + .2)), tw = cue("welcome", r.cw, .5) - .1, bm = .06 * on(t, tw, tw + .5, .15); tf(r.g, `translate(${-60 * (1 - Math.min(1, k))} 0) translate(-450 -165) scale(${1 + bm}) translate(450 165)`); op(r.g, clamp(k)); } }
    const c2 = cue("welcome", "glow", .3) - .1, c3 = cue("welcome", "singapore", .75) - .1;
    if (xIn(t, c2, c3)) { const b = W.board; tf(b, b.getAttribute("transform") + " translate(0 12) scale(1.16)"); } }; })();

/* ======================================================================================================================
   BACK AT THE PROMENADE (momo0, blue, pip1, momo1). Momo's close-up: four bursts, "?" -> Heart: a big blue burst far over the bay; then
   a copper light behind glass glows blue; a thermometer rises, "too hot": the blue fades to a pale lilac (never white); "BLUE: the
   hardest colour to make" -> Pip's close-up: the pontoon far out on the water with a trained grown-up in a hard hat, and families far
   back on the promenade: "trained grown-ups only" / "we watch from far away" -> Momo's close-up: soft sound rings and a small ear. */
S.promenade = (() => { const s = scene("promenade", "#0a0f33", "#2a1a6e"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); s.bay = eBay(s.camA, {pontoon: 900, yP: 920, sd: 12}); s.bb = [0, 1].map(i => fBurst(s.camA, FW.blue, [210, 150][i]));
  s.bud = ["pip", "momo", "basil"].map(w => xBud(s.camA, w)); s.blueA = chip(s.A, "🔵 BLUE: the hardest colour to make", "#0077b6", {fs: 50});
  s.B = nG(st); s.camB = nG(s.B); eBg(s.camB, "#1b1b3a", "#3c1f7a"); el("rect", {x: -700, y: 820, width: 3300, height: 600, fill: "#2b2d42"}, s.camB);
  s.lamp = fLamp(s.camB, FW.blue, 300); tf(s.lamp, "translate(700 810)"); s.lCu = g19Label(s.camB, "copper", INK, 52); s.th = fThermo(s.camB, 420); s.tooHot = chip(s.B, "🔥 too hot → the blue fades", "#e85d04", {fs: 48});
  s.care = chip(s.B, "🔬 very careful work", "#2d6a4f", {fs: 48});
  s.cuP = xCU(st, "pip", "#a8dadc", "#e0fbfc", d => { const g = nG(d, {transform: "translate(1130 560)"}); const c = xClip(g, ["rect", {x: -350, y: -250, width: 700, height: 500, rx: 30}]);
    xBg(c, xGrad([[0, "#0a0f33"], [1, "#3c1f7a"]])); el("rect", {x: -400, y: 40, width: 800, height: 300, fill: "#1b2a6b"}, c); s.ponP = fPontoon(c, 420); tf(s.ponP, "translate(-60 70) scale(.7)");
    s.proP = g19Person(c, {col: "#f77f00", h: 110, skin: "#8d5524"}); tf(s.proP, "translate(120 52)"); el("path", xA({d: "M96 -61 Q120 -84 144 -61 Z", fill: "#ffd60a", "stroke-width": 3}), c);
    el("rect", {x: -400, y: 210, width: 800, height: 100, fill: "#4a4e69"}, c); s.famP = fCrowd(c, -340, 340, 1.6, 4); tf(s.famP, "translate(0 290)"); s.bP = fBurst(c, FW.green, 90); s.bP2 = fBurst(c, FW.yellow, 70);
    el("rect", xA({x: -350, y: -250, width: 700, height: 500, rx: 30, fill: "none", "stroke-width": 9}), g);
    s.trP = g19Label(g, "trained grown-ups only", "#e85d04", 40); tf(s.trP, "translate(0 -300)"); s.farP = g19Label(g, "we watch from far away", "#2d6a4f", 40); tf(s.farP, "translate(0 200)"); });
  s.cuM0 = xCU(st, "momo", "#ffd6a5", "#fdffb6", d => { const g = nG(d, {transform: "translate(1150 520)"}); const c = xClip(g, ["circle", {r: 280}]); xBg(c, xGrad([[0, "#0a0f33"], [1, "#3c1f7a"]]));
    s.mB = [FW.red, FW.green, FW.blue, FW.yellow].map((col, i) => fBurst(c, col, 90, {n: 18})); el("circle", xA({r: 280, fill: "none", "stroke-width": 9}), g); s.qM0 = eQ(g, 150); tf(s.qM0, "translate(-250 -230)"); });
  s.cuM1 = xCU(st, "momo", "#ffd6a5", "#fdffb6", d => { const g = nG(d, {transform: "translate(1150 540)"}); s.earM = fEar(g); tf(s.earM, "translate(160 0) scale(1.3)"); s.rM = fRing(g, "#9d8189");
    s.wM = xWord(g, "boom", "#9d8189", 80); tf(s.wM, "translate(-160 -220) rotate(-8)"); });
  s.run = t => { const a = (w, f) => xW("blue", w, f), sb = xSeg("blue"), t0 = sb ? sb.t0 : 1e9, tB = a("copper", .2) - .15, tE = sb ? sb.t1 + .3 : 1e9;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tE));
    eCam(s.camA, t, [[SC.promenade.t0, 810, 520, 1.12], [tB, 810, 470, 1]]); const k = Math.max(s.bb[0].run(t, 820, 250, fEvery(t, t0 - .1, 2.6)), s.bb[1].run(t, 1280, 330, fEvery(t, t0 + 1.1, 2.6))); s.bay.water.run(t, FW.blue, k * .5);
    s.bud.forEach((b, i) => xShow(b, [380, 640, 900][i], 1010, 300, "back", t)); popAt(s.blueA, 810, 110, t, t0 + .2);
    const hot = a("hot", .5), fade = ease(ramp(t, hot, hot + 1.2)); eCam(s.camB, t, [[tB, 700, 560, 1.12], [hot - .3, 760, 520, 1], [tE, 760, 500, .98]]);
    set(s.lamp.flame, "fill", mix(FW.blue, "#d9c8ff", fade)); set(s.lamp.glow, "fill", mix(FW.blue, "#d9c8ff", fade)); set(s.lamp.core, "fill", mix("#a7d3ff", "#efe6ff", fade)); s.lamp.on(ramp(t, tB, tB + .5) * (1 - .45 * fade), t);
    popAt(s.lCu, 700, 360, t, tB + .2); tf(s.th, `translate(1180 820) scale(${Math.max(0, pop(t, hot - .5))})`); s.th.k(lerp(.35, .95, ease(ramp(t, hot - .4, hot + .8))));
    popAt(s.tooHot, 760, 120, t, hot + .2); op(s.tooHot, on(t, hot + .1, a("careful", .7) - .1)); popAt(s.care, 760, 120, t, a("careful", .7));
    if (xCUrun(s.cuM0, "momo0", t)) { const t1 = xSeg("momo0").t0; s.mB.forEach((b, i) => b.run(t, [-120, 130, -40, 150][i], [-90, -40, 120, 140][i], fEvery(t, t1 + i * .4, 1.8))); eQRun(s.qM0, -250, -230, t, xW("momo0", "which", .5)); }
    if (xCUrun(s.cuP, "pip1", t)) { const t1 = xSeg("pip1").t0; s.bP.run(t, -60, -160, fEvery(t, t1, 2.2), {noTrail: true}); s.bP2.run(t, 180, -110, fEvery(t, t1 + 1.1, 2.2), {noTrail: true});
      popAt(s.trP, 0, -300, t, xW("pip1", "trained", .4)); popAt(s.farP, 0, 200, t, xW("pip1", "watch", .6)); }
    if (xCUrun(s.cuM1, "momo1", t)) { const t1 = xSeg("momo1").t0, u = ((t - t1) % 1.6) / 1.6; s.rM.at(-120, 0, 60 + 260 * u, 1 - u, 1); xWordRun(s.wM, -160, -220, t, xW("momo1", "bangs", .5), 2); } };
  return s; })();

/* ======================================================================================================================
   PETS AT HOME (pets). A Singapore flat at night: far fireworks through the window -> on "keep" the curtains close; the cat sleeps curled
   on a cushion, a radio plays soft music; three ticks: indoors, a quiet room, soft music. */
S.petsHome = (() => { const s = scene("petsHome", "#ffe8d6", "#ffd6a5"), st = xWhole(s);
  s.cam = nG(st); eBg(s.cam, "#ffe8d6", "#f8c8b8"); el("rect", {x: -700, y: 820, width: 3300, height: 600, fill: "#ddb892"}, s.cam); for (let i = 0; i < 20; i++) el("path", {d: `M${-600 + i * 160} 820 L${-700 + i * 200} 1300`, stroke: "#c9a27e", "stroke-width": 4}, s.cam);
  s.win = nG(s.cam, {transform: "translate(1060 400)"}); const c = xClip(s.win, ["rect", {x: -300, y: -230, width: 600, height: 460}]); xBg(c, xGrad([[0, "#0a0f33"], [1, "#3c1f7a"]]));
  const sk = fSkyline(c, -320, 320, {sd: 61, h: .5}); tf(sk, "translate(0 170)"); s.wb = [FW.green, FW.red].map(col => fBurst(c, col, 80, {n: 18}));
  el("rect", xA({x: -300, y: -230, width: 600, height: 460, fill: "none", "stroke-width": 14}), s.win); el("path", {d: "M0 -230 V230", stroke: INK, "stroke-width": 10}, s.win);
  s.cur = [-1, 1].map(d => { const g = nG(s.win); el("path", xA({d: `M0 -260 H${d * 330} V250 H0 Q${d * 40} 0 0 -260 Z`, fill: "#7b2cbf", "stroke-width": 6}), g);
    for (let i = 1; i < 4; i++) el("path", {d: `M${d * i * 80} -250 V240`, stroke: "#5a189a", "stroke-width": 6}, g); return g; });
  el("rect", xA({x: -340, y: -280, width: 680, height: 24, rx: 10, fill: "#6c757d", "stroke-width": 5}), s.win);
  s.cat = fCat(s.cam); tf(s.cat, "translate(560 800)"); s.radio = fRadio(s.cam); el("rect", xA({x: -600, y: 600, width: 420, height: 220, fill: "#b08968", "stroke-width": 6}), s.cam); tf(s.radio, "translate(-390 530)");
  s.ticks = [["🏠", "indoors"], ["🤫", "a quiet room"], ["🎵", "soft music"]].map(([e, n]) => { const g = nG(st); el("rect", xA({x: -200, y: -50, width: 400, height: 100, rx: 50, fill: "#fff", "stroke-width": 6}), g); emo(g, -140, 0, 56, e); xT(g, 40, 16, n, 42, INK, {class: ""}); return g; });
  s.scared = g19Label(st, "lots of pets are scared of the bangs", "#9d0208", 44);
  s.run = t => { const a = (w, f) => xW("pets", w, f), t0 = SC.petsHome.t0, tk = a("keep", .3);
    eCam(s.cam, t, [[t0, 1000, 450, 1.25], [tk, 1000, 450, 1.25], [tk + 1.2, 760, 500, 1], [tk + 8, 720, 520, 1.06]]);
    const cl = ease(ramp(t, tk, tk + 1)); s.cur.forEach((g, i) => tf(g, `translate(${(i ? 1 : -1) * 300 * (1 - cl)} 0) scale(${.12 + .88 * cl} 1)`));
    s.wb[0].run(t, -100, -80, fEvery(t, t0, 2), {noTrail: true}); s.wb[1].run(t, 120, -40, fEvery(t, t0 + 1, 2), {noTrail: true});
    s.cat.run(t); s.radio.run(t); popAt(s.scared, 810, 800, t, t0 + .2); op(s.scared, 1 - ramp(t, tk - .2, tk + .1));
    s.ticks.forEach((g, i) => popAt(g, 220 + i * 430, 120, t, a(["indoors", "quiet", "music"][i], .5))); };
  return s; })();
