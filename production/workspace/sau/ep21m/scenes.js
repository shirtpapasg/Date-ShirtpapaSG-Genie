/* ep21m/scenes.js: TheOneApp, Explored EP21 "Monsoon Surge! Why does Singapore get so much rain (and floods) in December?": the narrated
   scenes from the cold open to last time's answer, the void deck, what a monsoon is, the flash flood, the record day and safety, and the
   turn at Marina Reservoir. The world, textbook links, try this, think about it and the close are in ep21m/scenes2.js; the BE THE THING
   journey in ep21m/pov.js. Load after common.js, geo_map.js, ep21m/geo21m.js, ep21m/kid21m.js, ep21m/spr21m.js, ep21m/mouth21m.js,
   ep21m/lib21m.js (the series helpers) and ep21m/kit21m.js (EP21's own drawings). Built from ep21m/SCRIPT.md (11 Dec 2026).
   Rule 3 (gentle): no one is drawn in or near flood water, a drain edge or a canal; the flash flood is shallow water up to the kerb at one
   road corner, people walk past far from it; Basil is stopped by Pip's line before he goes anywhere; rain is cosy. Rule 9: maps are real
   (Natural Earth; Singapore's outline from URA's master plan); the gauge's ruler starts at zero on the cup's floor. House rules: cut on
   Heart's words (never inside a buddy's line); no still picture over 10 s. Every frame depends only on t. */

const xHas = (seg, w) => !!(TL.cues[seg] && TL.cues[seg][w] !== undefined);
const eBg = (p, c1, c2) => xBg(p, xGrad([[0, c1], [1, c2]]));
/* eTint: a second background faded in over a group's first one at a story beat (an eased colour change, never a flash) */
const eTint = (p, c1, c2) => { const r = el("rect", {x: -1300, y: -1000, width: 4400, height: 3000, opacity: 0, fill: xGrad([[0, c1], [1, c2]])}); p.insertBefore(r, p.childNodes[1] || null); return r; };
const eQ = (p, fs = 220, col = "#ffd60a") => xT(p, 0, fs * .36, "?", fs, col);
const eQRun = (g, x, y, t, a) => tf(g, `translate(${x} ${y}) scale(${Math.max(0, pop(t, a)) * (1 + .05 * Math.sin(t * 5))})`);
// a slow camera on a group: K = [[time, cx, cy, k], ...]; the scene point (cx, cy) goes to the middle of the screen at zoom k
function eCam(g, t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i], b = K[Math.min(i + 1, K.length - 1)];
  const u = b === a || t < a[0] ? 0 : ease(clamp((t - a[0]) / Math.max(.01, b[0] - a[0]))); const cx = lerp(a[1], b[1], u), cy = lerp(a[2], b[2], u), k = lerp(a[3], b[3], u);
  tf(g, `translate(810 480) scale(${k}) translate(${-cx} ${-cy})`); }
// a white card with a few centred lines (the first line bold in colour, the rest smaller and grey unless same = true)
function eNote(p, L, col = INK, fs = 46, same = false) { const g = nG(p), w = Math.max(...L.map(s => s.length)) * fs * .55 + 90, h = fs * 1.05 + (L.length - 1) * fs * 1.05 + 70;
  el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: 28, fill: "#fff", "stroke-width": 7, filter: "url(#sh)"}), g);
  L.forEach((s, i) => xT(g, 0, -h / 2 + 35 + fs * .85 + i * fs * 1.05, s, i && !same ? fs * .8 : fs, i && !same ? "#495057" : col, {class: ""})); g.w = w; g.h = h; return g; }
// a card with a red cross or a green tick in front, one or two lines: "✗ Monsoon just means / lots of rain"
function eMark(p, L, good, fs = 54) { const g = nG(p), w = Math.max(...L.map(s => s.length)) * fs * .56 + 200, h = L.length * fs * 1.15 + 70;
  el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: 30, fill: "#fff", "stroke-width": 7, filter: "url(#sh)"}), g);
  const m = good ? xTick(g, 34) : xCross(g, 30); tf(m, `translate(${-w / 2 + 75} 0)`);
  L.forEach((s, i) => xT(g, 50, -h / 2 + 35 + fs * .9 + i * fs * 1.15, s, fs, good ? "#2d6a4f" : "#d62828", {class: ""})); g.w = w; return g; }
// a round icon badge: an emoji in a white circle, a word under it
function eBadge(p, e, word, col = INK, r = 80, fill = "#fff") { const g = nG(p); el("circle", xA({r, fill, "stroke-width": 7}), g); emo(g, 0, 0, r * 1.1, e); if (word) xT(g, 0, r + 62, word, 50, col, {class: ""}); return g; }
// a horizontal bar that fills: g.k(0..1); w x h, its left end at x = -w/2
function eBar(p, w, h, col, text) { const g = nG(p); el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2, fill: "#fff", "stroke-width": 6}), g);
  const c = xClip(g, ["rect", {x: -w / 2 + 5, y: -h / 2 + 5, width: w - 10, height: h - 10, rx: h / 2 - 5}]); g.f = el("rect", {x: -w / 2, y: -h / 2, width: 0, height: h, fill: col}, c);
  if (text) g.tx = xT(g, 0, h * .18, text, h * .5, INK, {class: ""}); g.k = k => set(g.f, "width", w * clamp(k)); g.k(0); return g; }

/* ======================================================================================================================
   COLD OPEN (c0 silent 4.0 s, the hook). An HDB void deck in December: rain blows in sideways in sheets; the series pupil zips up a light
   jacket; a gust skitters a leaf across the floor; card "📍 A VOID DECK, SINGAPORE · DECEMBER" -> chips 🌧 on "rains", 💨 on "wind" (the camera
   pushes in towards the rain), 🌡 on "cool" -> on "Sometimes" a calm road corner: shallow water up to the kerb at the corner; two people under
   umbrellas walk the other way along the footpath, far from it -> on "So why" back at the void deck, closer: a big "?" and the chips
   🌧 · 💨 · ❓. */
S.coldOpen = (() => { const s = scene("coldOpen", "#9aa8b8", "#d7dee5"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); s.vd = vVoidDeck(s.camA); s.kid = xKidN(s.vd.near); vJacket(s.kid, "#ffd166"); s.leaf = vLeaf(s.vd.near, 1.3);
  s.cardA = povCard17(st, "📍 A VOID DECK, SINGAPORE · DECEMBER");
  s.ch = [["🌧", "#3a86ff"], ["💨", "#2a9d8f"], ["🌡", "#e85d04"]].map(([e, c]) => eBadge(s.A, e, "", INK, 74, c));
  s.B = nG(st); s.camB = nG(s.B); s.cor = vCorner(s.camB); s.rainB = vRain(s.B, 70, 11, "#eef6fb", 4);
  s.ppl = [["#e63946", "#6a4c93"], ["#3a86ff", "#2a9d8f"]].map(([u, c]) => vUmbPerson(s.camB, {h: 230, umb: u, col: c}));
  s.C = nG(st); s.qC = eQ(s.C, 260); s.chC = [["🌧", "#3a86ff"], ["💨", "#2a9d8f"], ["❓", "#ffd60a"]].map(([e, c]) => eBadge(s.C, e, "", INK, 78, c));
  s.run = t => { const a = (w, f) => xW("hook", w, f), t0 = SC.coldOpen.t0, c0 = xSeg("c0"), tc = c0 ? c0.t0 : t0, tB = a("sometimes", .5) - .1, tC = a("so", .7) - .1;
    xVis(s.A, t < tB || t >= tC); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    // the void deck: the gust at 2.2-3.2 s (the leaf skitters across), the zip from 1.0 to 2.0 s
    const gust = Math.sin(Math.PI * clamp((t - tc - 2.1) / 1.2)); s.vd.run(t, {sl: .55 + .25 * gust, sp: 1.25, gust});
    tf(s.kid, "translate(560 880) scale(.95)"); xBodyLife(s.kid, t); s.kid.jk.zip(ramp(t, tc + 1.0, tc + 2.0));
    tf(s.kid.armN, `translate(10 -300) rotate(${-8 - 60 * Math.sin(Math.PI * clamp((t - tc - .8) / 1.4))})`);
    const kl = clamp((t - tc - 2.1) / 1.3); tf(s.leaf, `translate(${lerp(-200, 1900, kl)} ${905 - 60 * Math.abs(Math.sin(kl * 9))}) rotate(${kl * 900})`); op(s.leaf, kl > 0 && kl < 1 ? 1 : 0);
    const tw = a("wind", .3), tq = a("cool", .4);
    if (t < tB) eCam(s.camA, t, [[tc, 810, 480, 1], [tw - .2, 810, 480, 1], [tw + 1, 880, 430, 1.22], [tB, 900, 430, 1.26]]);
    else eCam(s.camA, t, [[tC, 600, 560, 1.35], [tC + 5, 640, 540, 1.45]]);
    pCard(s.cardA, t, tc + .3, tw, 150);
    [a("rains", .3), tw, tq].forEach((x, i) => { popAt(s.ch[i], 1180 + i * 170, 150, t, x); op(s.ch[i], t < tB ? ramp(t, x - .05, x + .1) : 0); });
    // the road corner: water rises to the kerb at the corner; the people walk away along the footpath on the far left
    s.cor.flood(.72 * ramp(t, tB + .2, a("floods", .5) + .8), t); s.rainB.run(t, .3, 1.4, .8); eCam(s.camB, t, [[tB, 900, 600, 1.08], [tC, 940, 640, 1.16]]);
    s.ppl.forEach((p, i) => { const x = 150 - i * 230 - (t - tB) * 60; tf(p, `translate(${x} ${652 - i * 18}) scale(-1 1)`); p.walk((t - tB) * 7 + i * 2); });
    // back at the void deck, closer
    eQRun(s.qC, 1280, 420, t, a("why", .5)); s.chC.forEach((g, i) => popAt(g, 1100 + i * 180, 760, t, tC + .2 + i * .25)); };
  return s; })();

/* ======================================================================================================================
   LAST TIME'S ANSWER (last). The card "LAST TIME" and EP20's question -> on "There's no one right answer" EP20's three buddy choices, each
   a buddy above a choice card: Basil "UNFOLLOW" · Pip "KEEP WATCHING" · Momo "KEEP WATCHING + CHECK" -> on "check" a three-line checklist,
   ticked on Heart's words: "Who made it?" · "Where's the evidence?" · "Does a fair test agree?" */
S.answer = (() => { const s = scene("answer", "#3a0ca3", "#7209b7"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); eBg(s.camA, "#3a0ca3", "#7209b7"); s.qA = xCard(s.camA, "LAST TIME", "#06d6a0", 1360, 380); xT(s.qA.b, 0, 10, "Would you keep following", 66, INK, {class: ""}); xT(s.qA.b, 0, 100, "Sure-O-Matic?", 72, "#7209b7", {class: ""});
  s.ph = g19Phone(s.camA); xT(s.ph, 0, -60, "🤖", 160, INK, {class: "emo"}); xT(s.ph, 0, 120, "TIP!", 60, "#e85d04", {class: ""});
  s.B = nG(st); eBg(s.B, "#ffd6a5", "#fdffb6"); s.bud = ["basil", "pip", "momo"].map(w => xBud(s.B, w));
  s.cards = [["UNFOLLOW", "#e63946"], ["KEEP WATCHING", "#3a86ff"], ["KEEP WATCHING", "#2d6a4f", "+ CHECK"]].map(([a, c, b]) => { const g = nG(s.B);
    el("rect", xA({x: -250, y: -80, width: 500, height: b ? 200 : 140, rx: 26, fill: "#fff", "stroke-width": 7}), g); xT(g, 0, 18, a, 50, c, {class: ""}); if (b) xT(g, 0, 90, b, 50, c, {class: ""}); return g; });
  s.yours = chip(s.B, "YOUR CHOICE!", "#f72585", {fs: 56});
  s.C = nG(st); s.camC = nG(s.C); eBg(s.camC, "#caffbf", "#9bf6ff"); s.list = xCard(s.camC, "YOU CAN CHECK", "#2d6a4f", 1200, 620);
  s.rows = ["Who made it?", "Where's the evidence?", "Does a fair test agree?"].map((n, i) => { const g = nG(s.list.b); el("rect", xA({x: -500, y: -48, width: 96, height: 96, rx: 18, fill: "#fff", "stroke-width": 6}), g);
    g.tk = xTick(g, 30); tf(g.tk, "translate(-452 0)"); xT(g, 40, 22, n, 64, INK, {class: ""}); tf(g, `translate(0 ${-110 + i * 150})`); return g; });
  s.run = t => { const a = (w, f) => xW("last", w, f), t0 = SC.answer.t0, tB = a("no", .3) - .1, tC = a("check", .6) - .1, tL = tC - .15;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    eCam(s.camA, t, [[t0, 810, 480, 1], [a("following", .5), 810, 480, 1], [tB, 860, 500, 1.1]]); popAt(s.qA, 810, 300, t, t0 + .1, .95);
    tf(s.ph, `translate(810 ${760}) scale(${.55 * Math.max(0, pop(t, a("following", .5)))}) rotate(${4 * Math.sin(t * 3)})`);
    s.bud.forEach((b, i) => { const k = Math.max(0, pop(t, tB + .1 + i * .3)); xShow(b, 290 + i * 520, 560, 330 * k + .01, ["arms_crossed", "pointing", "thinking"][i], t); });
    s.cards.forEach((g, i) => popAt(g, 290 + i * 520, 690, t, tB + .3 + i * .3, .9)); popAt(s.yours, 810, 110, t, a("answer", .5));
    eCam(s.camC, t, [[tC, 810, 480, 1.08], [tC + 4, 810, 470, 1]]); popAt(s.list, 810, 480, t, tL, .95);
    s.rows.forEach((g, i) => { const x = a(["who", "where's", "fair"][i], .55 + i * .15); op(g.tk, ramp(t, x, x + .15)); tf(g.tk, `translate(-452 0) scale(${Math.max(0, pop(t, x))})`); }); };
  return s; })();

/* the welcome board: a closer framing on "then visit rainy places" and back to the wide one on "Let's go" (no picture over 10 s) */
(function () { const W0 = S.welcome.run; S.welcome.run = t => { W0(t); const c2 = cue("welcome", "then", .6) - .1, c3 = cue("welcome", "let's", .9) - .1;
  if (xIn(t, c2, c3)) { const b = S.welcome.board; tf(b, b.getAttribute("transform") + " translate(0 12) scale(1.18)"); } }; })();

/* ======================================================================================================================
   THE VOID DECK (momo1, basil1, pip1). Back at normal size: the pupil and the buddies watch the rain -> Momo's close-up: the sideways rain
   in a window frame, a "?" -> Basil's close-up: a card "✗ Monsoon just means lots of rain" -> Pip's close-up: a calendar page "FEB",
   sunny, wind lines: "dry and windy". */
S.voidDeck = (() => { const s = scene("voidDeck", "#9aa8b8", "#d7dee5"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); s.vd = vVoidDeck(s.camA); s.kid = xKidN(s.vd.near); vJacket(s.kid, "#ffd166"); s.kid.jk.zip(1); s.bud = ["pip", "momo", "basil"].map(w => xBud(s.vd.near, w));
  s.cuM = xCU(st, "momo", "#ffd6a5", "#fdffb6", d => { const g = nG(d, {transform: "translate(1220 420)"}); el("rect", xA({x: -330, y: -260, width: 660, height: 520, rx: 30, fill: "#b8c4d2", "stroke-width": 8}), g);
    const c = xClip(g, ["rect", {x: -326, y: -256, width: 652, height: 512, rx: 26}]); xBg(c, xGrad([[0, "#9aa8b8"], [1, "#d7dee5"]])); s.rM = vRain(nG(c, {transform: "translate(-810 -480) scale(1)"}), 60, 41, "#fff", 6);
    el("rect", {x: -330, y: 180, width: 660, height: 80, fill: "#74c69d"}, c); s.arM = arrowG(g, "#90e0ef"); tf(s.arM, "translate(0 0) rotate(160) scale(1.3)"); s.qM = eQ(g, 200); s.lM = g19Label(g, "from the northeast?", "#3a0ca3", 44); tf(s.lM, "translate(0 330)"); });
  s.cuB = xCU(st, "basil", "#2ec4b6", "#cbf3f0", d => { s.mkB = eMark(d, ["Monsoon just means", "lots of rain"], false, 56); tf(s.mkB, "translate(1220 300)"); s.drB = [0, 1, 2, 3, 4].map(i => wRain(d, 30)); });
  s.cuP = xCU(st, "pip", "#a8dadc", "#e0fbfc", d => { const g = nG(d, {transform: "translate(1220 380)"}); s.cal = vCal(g, "FEB", "☀️", "dry and windy", "#f4a261", 400);
    s.wdP = [0, 1, 2].map(i => el("path", {d: "M0 0 q60 -16 120 0 t120 0", fill: "none", stroke: "#2a9d8f", "stroke-width": 12, "stroke-linecap": "round"}, g)); s.calG = g; });
  s.run = t => { const t0 = SC.voidDeck.t0; s.vd.run(t, {sl: .6, sp: 1.25});
    eCam(s.camA, t, [[t0, 810, 480, 1], [t0 + 8, 760, 520, 1.1]]);
    tf(s.kid, "translate(1020 880) scale(.8)"); xBodyLife(s.kid, t); s.bud.forEach((b, i) => xShow(b, [260, 480, 700][i], 900, 330, "sit", t));
    if (xCUrun(s.cuM, "momo1", t, {pose: "thinking", post: .8})) { const a = (w, f) => xW("momo1", w, f); s.rM.run(t, .7, 1.3); eQRun(s.qM, 200, -170, t, a("why", .2)); op(s.arM, ramp(t, a("northeast", .5), a("northeast", .5) + .2)); popAt(s.lM, 0, 330, t, a("northeast", .55)); }
    if (xCUrun(s.cuB, "m1", t, {pose: "arms_crossed", post: .8})) { const a = (w, f) => xW("m1", w, f); popAt(s.mkB, 1220, 300, t, a("monsoon", .3), .95);
      s.drB.forEach((d, i) => { const u = ((t * .9 + i / 5) % 1); tf(d, `translate(${960 + i * 130} ${520 + u * 380})`); op(d, ramp(t, a("rain", .8), a("rain", .8) + .2) * Math.sin(u * Math.PI)); }); }
    if (xCUrun(s.cuP, "m2", t, {pose: "pointing", post: .8})) { const a = (w, f) => xW("m2", w, f); popAt(s.calG, 1220, 380, t, a("february", .3)); s.wdP.forEach((e, i) => { const u = ((t * .8 + i / 3) % 1); tf(e, `translate(${-330 + u * 300} ${-150 + i * 150})`); op(e, ramp(t, a("windy", .8), a("windy", .8) + .2) * Math.sin(u * Math.PI)); }); } };
  return s; })();

/* ======================================================================================================================
   WHAT A MONSOON IS, v2 (17 Dec 2026, SCRIPT_v2_socratic.md m3-m9; sci3 as before). Heart asks, the buddies work it out; the three buddies sit
   at the bottom left and talk (lip-synced, the Explained motion).
   m3: two real maps (Natural Earth) side by side: DECEMBER, then FEBRUARY, each with the wind arrows over the South China Sea -> m4 (Momo): both
   maps' arrows glow, "from the northeast" -> m5: "Now watch June": the FEBRUARY map becomes JUNE and its arrows swing round -> m6 (Pip): "from the
   southwest"; the green card "A monsoon is a WIND that changes direction with the seasons" (key word MONSOON) -> m7 (Basil) asks why from the cold
   land -> m8: EXTRA: a beach at night, a hand-print on the cool sand, two thermometers (sand cools fast, the sea stays warm) -> m9 (Momo): the sand!
   then the real map: the land far north turns cold blue and the cold, heavy air spreads south over the South China Sea towards us.
   sci3: the MSS card "METEOROLOGICAL SERVICE SINGAPORE · 2 DEC 2026: SEVERAL MONSOON SURGES MAY COME"; three badges; a thermometer to 22 °C. */
S.monsoonMap = (() => { const s = scene("monsoonMap", "#caffbf", "#9bf6ff"), st = xWhole(s), M = GEO21.EA;
  s.A = nG(st); s.camA = nG(s.A); eBg(s.camA, "#e9f5db", "#caffbf");
  s.tile = [0, 1].map(i => { const g = nG(s.camA); el("rect", xA({x: -290, y: -330, width: 580, height: 660, rx: 30, fill: "#4ea8de", "stroke-width": 7, filter: "url(#sh)"}), g);
    const c = xClip(g, ["rect", {x: -286, y: -326, width: 572, height: 652, rx: 27}]), mg = nG(c, {transform: "scale(.78) translate(-830 -540)"});
    g19Map(mg, M, {main: "china", mainCol: "#d8f3dc", land: "#d8f3dc", sea: "#4ea8de"}); tf(g19Pin(mg, "#e63946", .9), `translate(${M.sg[0]} ${M.sg[1]})`);
    g.ar = nG(mg); g.glow = []; g.arr = [[[1060, 250], [990, 380], [900, 500]], [[1130, 420], [1050, 540], [960, 650]], [[960, 160], [890, 290], [810, 400]]].map(P => { const h = vFat(g.ar, P, 30, "#90e0ef"); return h; });
    g.halo = el("circle", {cx: 960, cy: 420, r: 260, fill: "#ffffff", opacity: 0, filter: "url(#blur)"}, mg); mg.insertBefore(g.halo, g.ar);
    g.mon = [chip(g, i ? "FEBRUARY" : "DECEMBER", i ? "#7209b7" : "#3a0ca3", {fs: 40}), chip(g, "JUNE", "#e85d04", {fs: 40})]; g.mon.forEach(m => tf(m, "translate(0 -330)"));
    g.cal = vCal(g, i ? "FEB" : "DEC", i ? "☀️" : "🌧", "", i ? "#7209b7" : "#3a0ca3", 120); tf(g.cal, "translate(205 235)"); return g; });
  s.lNE = g19Label(s.camA, "from the northeast, both times!", "#3a0ca3", 44); s.lSW = g19Label(s.camA, "June: from the southwest", "#e85d04", 44);
  s.good = eMark(s.camA, ["A monsoon is a WIND that changes", "direction with the seasons"], true, 58);
  s.B = nG(st); s.camB = nG(s.B); xBg(s.camB, xGrad([[0, "#0b132b"], [.55, "#1c2541"], [1, "#3a506b"]])); seed = 5; s.stars = []; for (let i = 0; i < 40; i++) s.stars.push({e: el("circle", {cx: -150 + rnd() * 1900, cy: -50 + rnd() * 420, r: 2 + rnd() * 3, fill: "#fff"}, s.camB), p: rnd() * 9});
  el("circle", {cx: 1320, cy: 90, r: 60, fill: "#fdf0d5"}, s.camB); el("circle", {cx: 1296, cy: 76, r: 52, fill: "#1c2541"}, s.camB);
  s.seaB = el("path", {d: "M820 430 Q1200 410 1800 420 V1100 H700 Z", fill: xGrad([[0, "#2a6f97"], [1, "#014f86"]])}, s.camB); s.wB = pWaves(nG(s.camB, {transform: "translate(0 0)"}), 440, 6, "#2a6f97", "#014f86");
  s.sand = el("path", {d: "M-700 470 Q300 440 760 470 Q860 520 900 1100 H-700 Z", fill: xGrad([[0, "#e9c46a"], [1, "#c9a227"]]), stroke: INK, "stroke-width": 5}, s.camB);
  s.hand = nG(s.camB, {transform: "translate(380 700) rotate(-12)"}); el("ellipse", {cx: 0, cy: 30, rx: 62, ry: 70, fill: "#b08d22", opacity: .8}, s.hand); [[-58, -40, -30], [-24, -78, -8], [10, -86, 4], [44, -72, 16], [74, -20, 40]].forEach(([x, y, r]) => el("ellipse", {cx: x, cy: y, rx: 16, ry: 34, fill: "#b08d22", opacity: .8, transform: `rotate(${r} ${x} ${y})`}, s.hand));
  s.ex = chip(s.B, "EXTRA IDEA · AT NIGHT", "#7209b7", {fs: 44});
  s.thS = g19Thermo(s.camB, 300, {min: 15, max: 40, step: 5, zero: false, readout: true}); s.thW = g19Thermo(s.camB, 300, {min: 15, max: 40, step: 5, zero: false, readout: true});
  s.lS = g19Label(s.camB, "sand: cools fast", "#4361ee", 42); s.lW = g19Label(s.camB, "sea: stays warm", "#e85d04", 42);
  s.C = nG(st); s.camC = nG(s.C); g19Map(s.camC, M, {main: "china", mainCol: "#d8f3dc", land: "#d8f3dc", sea: "#4ea8de"}); s.coldC = el("path", {d: M.china, fill: "#4361ee", opacity: 0}, s.camC);
  el("path", {d: `M-700 ${M.eqY} H2600`, stroke: "#fff", "stroke-width": 4, "stroke-dasharray": "16 14", opacity: .8}, s.camC); xT(s.camC, 1480, M.eqY - 14, "Equator", 32, "#fff");
  s.blob = nG(s.camC); seed = 17; s.bl = []; for (let i = 0; i < 9; i++) s.bl.push({e: el("ellipse", {rx: 150, ry: 90, fill: "#3a86ff", opacity: .3}, s.blob), k: i / 8, dx: (rnd() - .5) * 160});
  s.arC = [[[760, 250], [830, 370], [860, 520], [800, 690], [730, 800]], [[900, 210], [960, 340], [980, 480]], [[640, 300], [700, 420], [720, 540]]].map((P, i) => vFat(s.camC, P, i ? 30 : 46, "#90e0ef"));
  s.lCold = g19Label(s.camC, "the land far north gets very cold", "#3a0ca3", 38); s.lScs = xT(s.camC, M.scs[0] + 110, M.scs[1] - 10, "South China Sea", 40, "#fff");
  s.pin = g19Pin(s.camC, "#e63946", .8); s.lSg = g19Label(s.camC, "Singapore", INK, 34); s.ne = chip(s.C, "NORTHEAST MONSOON", "#3a0ca3", {fs: 54});
  s.lHv = g19Label(s.camC, "cold, heavy air spreads out", "#3a86ff", 38);
  s.D = nG(st); s.camD = nG(s.D); eBg(s.camD, "#e0fbfc", "#a2d2ff"); s.mss = xCard(s.camD, "METEOROLOGICAL SERVICE SINGAPORE", "#0077b6", 1240, 300);
  xT(s.mss.b, 0, 10, "2 DEC 2026:", 50, "#6c757d", {class: ""}); xT(s.mss.b, 0, 90, "SEVERAL MONSOON SURGES MAY COME", 58, INK, {class: ""});
  s.bdg = [["💨", "strong winds"], ["🌡", "cool days"], ["🌧", "lots of rain"]].map(([e, n], i) => eBadge(s.camD, e, n, INK, 105, ["#bde0fe", "#caf0f8", "#a2d2ff"][i]));
  s.th = g19Thermo(s.camD, 320, {min: 15, max: 40, step: 5, zero: false, readout: true}); s.thL = eNote(s.camD, ["cooler lows of about 22 °C", "on rainy days"], "#4361ee", 40, true);
  s.strip = nG(st); s.sb = nG(s.strip); el("rect", xA({x: -110, y: 720, width: 520, height: 190, rx: 40, fill: "#ffffff", opacity: .55, "stroke-width": 0}), s.sb); s.bud = ["pip", "momo", "basil"].map(w => xBud(s.strip, w));
  s.run = t => { const a = (id, w, f) => xW(id, w, f), t0 = SC.monsoonMap.t0, s3 = xSeg("sci3");
    const tDec = a("m3", "december", .3), tFeb = a("m3", "february", .5), tW = a("m4", "wind", .2), tBo = a("m4", "both", .5), tJ = a("m5", "june", .3), tTu = a("m6", "turned", .3), tSw = a("m6", "southwest", .4), tMo = a("m6", "monsoon", .3),
      tB = mT0("m8") - .15, tSa = a("m8", "sand", .3), tSe = a("m8", "sea", .5), tC = a("m9", "so", .3) - .1, tD = s3 ? s3.t0 - .15 : 1e9;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    // A: December, then February; both from the northeast; June swings round; the green card
    const kg = ramp(t, tMo - .3, tMo + .5);
    s.tile.forEach((g, i) => { const at = i ? tFeb : Math.min(tDec, t0 + .3), x = lerp(i ? 1260 : 660, i ? 1210 : 700, kg), y = lerp(430, 520, kg);
      tf(g, `translate(${(x + 4 * Math.sin(t * .8 + i)).toFixed(1)} ${(y + 6 * Math.sin(t * 1.1 + i)).toFixed(1)}) scale(${(Math.max(0, pop(t, at - .2)) * lerp(.9, .76, kg)).toFixed(3)})`); op(g, t > at - .25 ? 1 : 0);
      g.arr.forEach((h, k) => h.grow(ramp(t, at + k * .15, at + .8 + k * .15), t));
      const sw = i ? ease(ramp(t, tJ, tJ + 1.6)) : 0; tf(g.ar, `rotate(${(180 * sw).toFixed(1)} 960 420) translate(${(8 * Math.sin(t * 2.4 + i)).toFixed(1)} ${(8 * Math.sin(t * 2.4 + i)).toFixed(1)})`);
      op(g.halo, (on(t, tW, tSw + 1.5, .3) * (.35 + .25 * Math.sin(t * 5))) * (i || t < tJ ? 1 : .4));
      op(g.mon[0], i ? 1 - ramp(t, tJ, tJ + .3) : 1); op(g.mon[1], i ? ramp(t, tJ + .2, tJ + .5) : 0); tf(g.mon[1], `translate(0 -330) scale(${Math.max(0, pop(t, tJ + .2)).toFixed(3)})`);
      if (i) { tf(g.cal, `translate(205 235) scale(${(1 - ramp(t, tJ, tJ + .3)).toFixed(3)})`); } });
    mwPop(s.lNE, 960, 860, t, tBo); op(s.lNE, ramp(t, tBo - .05, tBo + .1) * (1 - ramp(t, tJ - .3, tJ)));
    mwPop(s.lSW, 1210, 860, t, tSw); op(s.lSW, ramp(t, tSw - .05, tSw + .1) * (1 - ramp(t, tMo - .3, tMo)));
    mwPop(s.good, 950, 110, t, tMo, .74);
    // B: the beach at night
    popAt(s.ex, 810, 40, t, tB + .1); s.stars.forEach(o => op(o.e, .4 + .6 * Math.abs(Math.sin(t * 1.3 + o.p)))); s.wB.run(t, .08, .6);
    op(s.hand, .5 + .3 * Math.sin(t * 1.5)); tf(s.thS, "translate(460 380) scale(.9)"); tf(s.thW, "translate(1220 380) scale(.9)");
    s.thS.at(lerp(30, 21, ease(ramp(t, tSa, tSa + 3)))); s.thW.at(lerp(30, 28.5, ease(ramp(t, tSe, tSe + 3))));
    mwPop(s.lS, 300, 600, t, tSa + .5); mwPop(s.lW, 1300, 600, t, tSe + .4);
    // C: the cold, heavy air spreads south from the cold land towards us
    const tco = a("m9", "land", .3), tsp = a("m9", "spreads", .4), tus = a("m9", "us", .5);
    op(s.coldC, .45 * ramp(t, tco - .2, tco + .6) * (.85 + .15 * Math.sin(t * 2))); const ks = ramp(t, tsp - .3, tus + .6);
    s.bl.forEach((b, i) => { const k = clamp(ks * 1.25 - b.k * .25), P = M.surge, f = k * (P.length - 1), j = Math.min(P.length - 2, Math.floor(f)), r = f - j;
      tf(b.e, `translate(${lerp(P[j][0], P[j + 1][0], r) + b.dx + 10 * Math.sin(t * 1.3 + i)} ${lerp(P[j][1], P[j + 1][1], r)}) scale(${.4 + .8 * k})`); op(b.e, k > 0 ? .32 : 0); });
    s.arC.forEach((g, i) => g.grow(ramp(t, tsp + i * .3, tus + .8 + i * .3), t));
    mwPop(s.lCold, M.china_c[0], M.china_c[1] - 120, t, tco); op(s.lCold, ramp(t, tco - .05, tco + .1) * (1 - ramp(t, tsp + .2, tsp + .8)));
    tf(s.pin, `translate(${M.sg[0]} ${M.sg[1]}) scale(.8)`); mwPop(s.lSg, M.sg[0] - 40, M.sg[1] + 66, t, tC + .3); mwPop(s.lHv, M.scs[0] + 190, M.scs[1] + 90, t, tsp + .3);
    eCam(s.camC, t, [[tC, M.china_c[0], M.china_c[1] + 120, 1.45], [tsp, M.china_c[0], M.china_c[1] + 150, 1.4], [tus + .5, 800, 600, 1.05], [tD, 790, 590, 1]]);
    popAt(s.ne, 810, 80, t, tus + .6); tf(s.ne, s.ne.getAttribute("transform") + ` translate(0 ${(5 * Math.sin(t * 1.4)).toFixed(1)})`);
    // the buddies talk at the bottom left (A, B, C); D is Heart's
    op(s.strip, 1 - ramp(t, tD - .2, tD + .2)); ["pip", "momo", "basil"].forEach((w, i) => xShow(s.bud[i], [20, 160, 300][i], 900, 190, "sit", t));
    // D: the MSS card, the three badges, the thermometer
    const a3 = (w, f) => xW("sci3", w, f);
    eCam(s.camD, t, [[tD, 810, 480, 1], [tD + 6, 830, 500, 1.1]]); popAt(s.mss, 760, 260, t, tD + .1, .95);
    s.bdg.forEach((g, i) => popAt(g, 230 + i * 380, 640, t, a3(["strong", "cool", "rain"][i], .5 + i * .1))); tf(s.th, `translate(1370 ${740}) scale(${.9 * Math.max(0, pop(t, a3("cool", .6)))})`);
    s.th.at(lerp(31, 22, ease(ramp(t, a3("cool", .6) + .2, a3("cool", .6) + 1.6)))); popAt(s.thL, 1080, 770, t, a3("cool", .6) + .3, .85); };
  return s; })();

/* ======================================================================================================================
   THE SINK TEST, v2 (f1-f4): Heart asks about a tap faster than the plughole; Basil: the sink overflows (the water spills over the basin's rim,
   its lowest edge, and runs down the front); Pip: the same with rain and a roadside drain (it fills); Momo: the water spills onto the road, a
   flash flood (key word FLASH FLOOD); the clock: "MOST GO DOWN WITHIN AN HOUR (PUB)". Rule 3: nobody near the water. The buddies talk at the
   bottom left. */
S.sinkTest = (() => { const s = scene("sinkTest", "#fdf0d5", "#f6d7a7"), st = xWhole(s);
  s.B = nG(st); s.camB = nG(s.B); s.sink = vSink(s.camB); s.lIn = pLab(s.camB, -340, -40, "tap: water in fast", "#e85d04", 48); s.lOut = pLab(s.camB, 420, -90, "plughole: water out slowly", "#0077b6", 46);
  s.spill = [-1, 1].map(sd => el("path", {fill: WATER, opacity: .8}, s.camB)); s.splash = xWord(s.B, "SPLASH!", "#48cae4", 110);
  s.C = nG(st); s.camC = nG(s.C); s.cor = vCorner(s.camC); s.rainC = vRain(s.C, 80, 13, "#eef6fb", 4); s.lC = g19Label(s.camC, "rain in faster than the drain carries it away", "#0077b6", 40);
  s.lF = g19Label(s.camC, "the drain spills over: a flash flood", "#d62828", 42);
  s.clk = vClock(s.C, 150); s.dc = eNote(s.C, ["MOST GO DOWN", "WITHIN AN HOUR (PUB)"], "#2d6a4f", 46, true);
  s.strip = nG(st); el("rect", xA({x: -110, y: 720, width: 520, height: 190, rx: 40, fill: "#ffffff", opacity: .55, "stroke-width": 0}), s.strip); s.bud = ["pip", "momo", "basil"].map(w => xBud(s.strip, w));
  s.run = t => { const a = (id, w, f) => xW(id, w, f), t0 = SC.sinkTest.t0, tT = a("f1", "tap", .3), tO = a("f2", "overflows", .3), tSp = a("f2", "splash", .3), tC = mT0("f3") - .15, tDr = a("f3", "drains", .3),
      tSl = a("f4", "spills", .3), tFl = a("f4", "flash", .4), tE = SC.sinkTest.t1;
    xVis(s.B, t < tC); xVis(s.C, t >= tC);
    // the sink: the tap full on, the water rises faster than the plughole drains, then spills over the rim and down the front
    const kf = ramp(t, tT - .3, tT + .3), lev = clamp((t - tT) / Math.max(1, tO - tT)), kS = ramp(t, tO - .2, tO + .5);
    s.sink.set(kf, Math.min(1, .98 * lev + .02), t); eCam(s.camB, t, [[t0, 810, 560, 1.12], [tO, 810, 620, 1.05], [tC, 810, 650, 1.1]]);
    s.spill.forEach((e, i) => { const sd = i ? 1 : -1, x0 = 810 + sd * 420, len = 360 * kS, w = 18 + 6 * Math.sin(t * 9 + i); set(e, "d", kS < .02 ? "" : `M${x0 - sd * 30} 638 Q${x0 + sd * 10} 630 ${x0 + sd * 26} 650 L${x0 + sd * (26 + w * .3)} ${650 + len} L${x0 + sd * (26 - w)} ${650 + len} Q${x0 + sd * (10 - w * .5)} 660 ${x0 - sd * 30} 652 Z`); });
    xWordRun(s.splash, 330, 250, t, tSp, 1.2, -6); pLabRun2(s.lIn, 940, 420, t, tT + .3); pLabRun2(s.lOut, 810, 940, t, a("f1", "plughole", .6));
    // the roadside drain fills, then spills onto one road corner (shallow, calm; nobody near)
    s.cor.flood(ramp(t, tDr - .2, tDr + 1.4) * .55 + .45 * ramp(t, tSl - .2, tSl + 1.4), t); s.rainC.run(t, .3, 1.5, .9);
    eCam(s.camC, t, [[tC, 1000, 700, 1.3], [tSl, 1000, 700, 1.25], [tE, 980, 640, 1.12]]); mwPop(s.lC, 1000, 470, t, tDr + .2); op(s.lC, ramp(t, tDr + .15, tDr + .3) * (1 - ramp(t, tSl - .3, tSl)));
    mwPop(s.lF, 1000, 470, t, tSl + .2); mwPop(s.clk, 1290, 250, t, tFl + 1.2, .9); s.clk.at(60 * ease(ramp(t, tFl + 1.5, tFl + 3.2))); mwPop(s.dc, 1240, 470, t, tFl + 1.6, .8);
    op(s.lF, ramp(t, tSl + .15, tSl + .3) * (1 - ramp(t, tFl + 1.4, tFl + 1.6)));
    ["pip", "momo", "basil"].forEach((w, i) => xShow(s.bud[i], [20, 160, 300][i], 900, 190, "sit", t)); };
  return s; })();

/* ======================================================================================================================
   FLASH FLOODS (flood1; Short 2's flood1s from "But"). Drains, rivers and canals as three pictures on her words; the card "ABOUT 8,000 KM OF
   DRAINS, RIVERS AND CANALS (NCCS)" -> on "But" a kitchen sink: the tap runs faster than the plughole can drain, the sink fills; labels
   "rain in: faster" / "water out: slower" -> on "flash" the same idea outside: the roadside drain fills and spills onto one road corner (shallow,
   calm, up to the kerb; nobody near) -> on "Most" a clock sweeps round: "MOST GO DOWN WITHIN AN HOUR (PUB)", the corner drying in an inset. */
S.flood = (() => { const s = scene("flood", "#fdf0d5", "#f6d7a7"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); eBg(s.camA, "#e0fbfc", "#caf0f8");
  s.pic = ["drains", "rivers", "canals"].map((n, i) => { const g = nG(s.camA); el("rect", xA({x: -230, y: -190, width: 460, height: 380, rx: 30, fill: "#fff", "stroke-width": 7}), g);
    const c = xClip(g, ["rect", {x: -226, y: -186, width: 452, height: 372, rx: 28}]); xBg(c, xGrad([[0, "#dfe6ee"], [1, "#f8f9fa"]]));
    if (i === 0) { el("rect", {x: -300, y: 40, width: 600, height: 200, fill: "#adb5bd"}, c); el("path", xA({d: "M-110 40 V150 H110 V40", fill: "#bfc5c9", "stroke-width": 6}), c); el("rect", {x: -104, y: 110, width: 208, height: 40, fill: WATER}, c); el("rect", {x: -300, y: 20, width: 600, height: 22, fill: "#74c69d"}, c); }
    if (i === 1) { el("path", {d: "M-300 -40 Q-100 -10 0 60 T300 120 V300 H-300 Z", fill: "#74c69d"}, c); el("path", {d: "M-300 20 Q-100 40 0 110 T300 170 V200 Q100 160 0 150 T-300 70 Z", fill: WATER, stroke: INK, "stroke-width": 4}, c); }
    if (i === 2) { el("rect", {x: -300, y: -20, width: 600, height: 60, fill: "#74c69d"}, c); el("path", xA({d: "M-230 40 L-120 160 H120 L230 40", fill: CONC, "stroke-width": 6}), c); el("path", {d: "M-150 110 L-120 160 H120 L150 110 Z", fill: WATER}, c);
      tf(vBlock(c, 120, 160, "#f1e3c8", "#e07a5f", {void: false, sw: 3}), "translate(150 -20)"); }
    xT(g, 0, 250, n, 52, INK, {class: ""}); return g; });
  s.km = eNote(s.camA, ["ABOUT 8,000 KM", "OF DRAINS, RIVERS AND CANALS (NCCS)"], "#0077b6", 60);
  s.B = nG(st); s.camB = nG(s.B); s.sink = vSink(s.camB); s.lIn = pLab(s.camB, -340, -40, "rain in: faster", "#e85d04", 48); s.lOut = pLab(s.camB, 420, -90, "water out: slower", "#0077b6", 48);
  s.C = nG(st); s.camC = nG(s.C); s.cor = vCorner(s.camC); s.rainC = vRain(s.C, 80, 13, "#eef6fb", 4); s.lC = g19Label(s.camC, "the drain is full: water spills over", "#0077b6", 42);
  s.D = nG(st); eBg(s.D, "#e9f5db", "#caffbf"); s.clk = vClock(s.D, 220); s.dc = eNote(s.D, ["MOST GO DOWN", "WITHIN AN HOUR (PUB)"], "#2d6a4f", 60, true);
  s.ins = nG(s.D); el("rect", xA({x: -330, y: -200, width: 660, height: 400, rx: 30, fill: "#fff", "stroke-width": 7}), s.ins); const ic = xClip(s.ins, ["rect", {x: -326, y: -196, width: 652, height: 392, rx: 26}]); s.corD = vCorner(nG(ic, {transform: "scale(.42) translate(-1000 -700)"}));
  s.run = t => { const id = pId("flood1", "flood1s"), a = (w, f) => xW(id, w, f), t0 = SC.flood.t0, full = id === "flood1", tB = full ? a("but", .3) - .1 : t0 - 1, tC = a("flash", .6) - .1, tD = a("most", .85) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    s.pic.forEach((g, i) => popAt(g, 180 + i * 480, 330, t, a(["drains", "rivers", "canals"][i], .1 + i * .05), .88));   /* 12 Dec: "canals" clear of the KEY WORDS shelf */ popAt(s.km, 810, 800, t, a("eight", .3), .95);
    eCam(s.camA, t, [[t0, 810, 480, 1], [a("eight", .3), 810, 480, 1], [tB, 810, 560, 1.1]]);
    // B: the sink fills because the tap runs faster than the plughole drains
    const kf = ramp(t, tB + .2, tB + .9), kl = clamp((t - tB - .6) / Math.max(1, tC - tB)); s.sink.set(kf, .9 * kl, t);
    pLabRun2(s.lIn, 940, 420, t, a("faster", .5)); pLabRun2(s.lOut, 810, 940, t, a("carry", .7)); eCam(s.camB, t, [[tB, 810, 520, 1.15], [tC, 810, 560, 1.02]]);
    // C: the roadside drain fills and spills onto the corner
    s.cor.flood(ramp(t, tC - .1, tC + 1.6), t); s.rainC.run(t, .3, 1.5, .9); eCam(s.camC, t, [[tC, 1000, 700, 1.3], [tD, 980, 650, 1.15]]); popAt(s.lC, 1000, 470, t, a("spills", .6) > tC ? a("spills", .6) : tC + .3);
    // D: the clock; the corner drains away again in the inset
    popAt(s.clk, 470, 480, t, tD + .05); s.clk.at(60 * ease(ramp(t, tD + .4, tD + 2.6))); popAt(s.dc, 1040, 260, t, a("within", .6), .9);   /* 12 Dec: "(PUB)" clear of the KEY WORDS shelf */
    popAt(s.ins, 1180, 680, t, tD + .5, .95); s.corD.flood(1 - ease(ramp(t, tD + .6, tD + 2.8)), t); };
  return s; })();

/* ======================================================================================================================
   THE RECORD DAY AND SAFETY (rec1, basil2, pip2, safe1; Short 2: rec1, pip2s, safe1s, watch2).
   rec1: the real map of Singapore (URA outline, Pulau Tekong in the north-east); a calendar "JAN 2025" on "January"; on "Pulau Tekong" a pin
   and the camera moves in; the card "241.8 mm · PULAU TEKONG · 10 JAN 2025 / WETTEST JANUARY DAY ON RECORD (MSS)" -> on "That's" a straight-
   sided rain gauge in the rain beside a 30 cm school ruler; the water climbs to 24 cm on "ruler"; "24 cm!".
   basil2: Basil's close-up: rain and a big "!" -> pip2: Pip's close-up: a stop hand and the card "STAY AWAY FROM DRAINS, CANALS AND FLOODED
   ROADS" (Basil goes nowhere) -> safe1: an empty canal (nobody there) filling fast -> on "Never" a sign: a shoe over water in a red ring,
   "NEVER WALK THROUGH FLOOD WATER" -> on "ask" indoors, a grown-up and the pupil look at a phone; the card "Flood alerts: myENV app · PUB
   Flood Alerts on Telegram". watch2 (Short 2): the gauge at 24 cm with the buddies and "▶ TheOneApp, Explored · EP 21". */
S.record = (() => { const s = scene("record", "#4ea8de", "#90e0ef"), st = xWhole(s), M = GEO21.SG;
  s.A = nG(st); s.camA = nG(s.A); s.mapA = g19Map(s.camA, M, {land: "#b7e4c7", sea: "#4ea8de"}); s.tintA = eTint(s.mapA, "#2f6f9f", "#3d86b8"); el("path", {d: M.tekong, fill: "#ffd166", stroke: INK, "stroke-width": 4}, s.camA); el("path", {d: M.lakes, fill: "#4ea8de", stroke: INK, "stroke-width": 2}, s.camA);
  s.lSg = xT(s.camA, 800, 560, "SINGAPORE", 60, "#2d6a4f", {class: ""}); s.pin = g19Pin(s.camA, "#e63946", 1); s.lTk = g19Label(s.camA, "Pulau Tekong", INK, 40); s.rainA = vRain(s.A, 60, 23, "#e0fbfc", 4);
  s.cal = vCal(s.A, "JAN 2025", "🌧", "10 January", "#3a0ca3", SHORT ? 560 : 300, SHORT ? .17 : .1); s.cardA = eNote(s.A, ["241.8 mm · PULAU TEKONG · 10 JAN 2025", "WETTEST JANUARY DAY ON RECORD (MSS)"], "#0077b6", SHORT ? 68 : 44);
  s.B = nG(st); s.camB = nG(s.B); eBg(s.camB, "#a9b6c5", "#dfe6ee"); el("rect", {x: -700, y: 860, width: 3300, height: SHORT ? 1400 : 600, fill: GRASS}, s.camB); s.rainB = vRain(s.camB, 80, 29, "#fff", 5);
  s.gau = vGauge(s.camB, 30, 22, 250); s.rul = vRulerV(s.camB, 30, 22, SHORT ? {w: 170, fs: 72, nx: 102, cf: 60, col: "#ffd166"} : {w: 100, fs: 30, col: "#ffd166"}); s.lRul = g19Label(s.camB, "a 30 cm ruler", INK, SHORT ? 68 : 40); s.big = xWord(s.camB, "24 cm!", "#ffd60a", 140);
  s.mark = el("path", {d: "M-20 0 H360", stroke: "#e63946", "stroke-width": 8, "stroke-dasharray": "18 12"}, s.camB);
  s.cuB = xCU(st, "basil", "#2ec4b6", "#cbf3f0", d => { s.exB = xT(d, 0, 108, "!", 300, "#ffd60a"); s.rB = vRain(nG(d, {transform: "translate(500 -300)"}), 40, 51, "#fff", 6); });
  s.cuP = xCU(st, "pip", "#a8dadc", "#e0fbfc", d => { s.hand = eBadge(d, "✋", "", INK, 120); tf(s.hand, "translate(1220 170)"); s.stay = eNote(d, ["STAY AWAY FROM DRAINS,", "CANALS AND FLOODED ROADS"], "#d62828", SHORT ? 64 : 54, true); tf(s.stay, "translate(1220 500)"); });
  s.C = nG(st); s.camC = nG(s.C); eBg(s.camC, "#a9b6c5", "#dfe6ee"); s.cnl = nG(s.camC); el("rect", {x: -700, y: 360, width: 3300, height: 80, fill: GRASS}, s.cnl);
  el("path", xA({d: "M-200 440 L300 900 H1320 L1820 440 Z", fill: CONC, "stroke-width": 7}), s.cnl); const cc = xClip(s.cnl, ["path", {d: "M-200 440 L300 900 H1320 L1820 440 Z"}]);
  s.cw = el("rect", {x: -300, y: 880, width: 2300, height: 600, fill: xGrad([[0, "#48cae4"], [1, "#0077b6"]])}, cc); s.cwl = el("path", {fill: "none", stroke: "#fff", "stroke-width": 6, opacity: .7}, cc);
  [[-60, 240, 340], [300, 200, 290], [1320, 240, 320], [1640, 200, 270]].forEach(([x, w, h]) => tf(vBlock(s.cnl, w, h, "#f1e3c8", "#e07a5f", {void: false, sw: 3}), `translate(${x} 365)`));
  s.rainC = vRain(s.C, 80, 33, "#eef6fb", 4); s.lCn = g19Label(s.camC, "a canal can fill up very fast", "#0077b6", SHORT ? 64 : 46);
  s.sign = nG(s.C); el("circle", xA({r: 230, fill: "#fff", "stroke-width": 8}), s.sign); el("path", {d: "M-160 60 Q-80 30 0 60 T160 60 V140 H-160 Z", fill: WATER}, s.sign); emo(s.sign, 0, -30, 170, "👟");
  el("circle", {r: 214, fill: "none", stroke: "#d62828", "stroke-width": 34}, s.sign); el("path", {d: "M-150 -150 L150 150", stroke: "#d62828", "stroke-width": 34, "stroke-linecap": "round"}, s.sign);
  s.never = chip(s.C, "NEVER WALK THROUGH FLOOD WATER", "#d62828", {fs: SHORT ? 72 : 54}); s.tintS = eTint(s.C, "#fff3c4", "#ffe8a3");
  s.D = nG(st); s.camD = nG(s.D); eBg(s.camD, "#fdf0d5", "#f6d7a7"); s.win = nG(s.camD); el("rect", xA({x: -260, y: -220, width: 520, height: 440, rx: 20, fill: "#9aa8b8", "stroke-width": 10}), s.win);
  const wc = xClip(s.win, ["rect", {x: -255, y: -215, width: 510, height: 430, rx: 18}]); s.rainD = vRain(nG(wc, {transform: "translate(-810 -480)"}), 50, 37, "#fff", 5); el("path", {d: "M0 -220 V220 M-260 0 H260", stroke: INK, "stroke-width": 10}, s.win);
  s.adD = vAdult(s.camD); el("rect", xA({x: 300, y: 760, width: 1100, height: 50, rx: 12, fill: "#bc6c25"}), s.camD); el("rect", xA({x: 340, y: 810, width: 1020, height: 300, fill: "#99582a"}), s.camD);   /* 12 Dec: a solid table front (the grown-up stands behind it) */
  s.kidD = xKidN(s.camD); s.phD = g19Phone(s.camD); emo(s.phD, 0, -40, 200, "🌧"); xT(s.phD, 0, 160, "ALERT", SHORT ? 100 : 60, "#e63946", {class: ""}); (SHORT ? [230, 290] : [70, 140]).forEach(y => el("ellipse", xA({cx: 178, cy: y, rx: 34, ry: 26, fill: "#c68642", "stroke-width": 9}), s.phD));   /* 12 Dec: the grown-up's fingers round the phone's edge (a grip, not a hand hidden behind it) */ s.alert = eNote(s.camD, ["Flood alerts: myENV app", "PUB Flood Alerts on Telegram"], "#0077b6", SHORT ? 60 : 46, true);
  s.W = nG(st); eBg(s.W, "#240046", "#7b2cbf"); s.rays = el("g", {opacity: .14}, s.W); for (let i = 0; i < 16; i++) { const an = i * Math.PI / 8; el("path", {d: `M0 0 L${1900 * Math.cos(an)} ${1900 * Math.sin(an)} L${1900 * Math.cos(an + .14)} ${1900 * Math.sin(an + .14)} Z`, fill: "#fff"}, s.rays); }
  s.gW = vGauge(s.W, 30, 16, 190); s.bW = ["pip", "momo", "basil"].map(w => xBud(s.W, w)); s.cW = chip(s.W, "▶ TheOneApp, Explored · EP 21", "#f72585", {fs: SHORT ? 62 : 52});
  s.run = t => { const a = (w, f) => xW("rec1", w, f), t0 = SC.record.t0, tB = a("that's", .7) - .1, sf = xSeg("safe1") || xSeg("safe1s"), sid = sf ? sf.id : "safe1", as = (w, f) => xW(sid, w, f);
    const tC = sf ? sf.t0 - .15 : 1e9, tCs = as("never", .7) - .1, tD = as("ask", .8) - .1, w2 = xSeg("watch2"), tW = w2 ? w2.t0 - .15 : 1e9;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, xIn(t, tD, tW)); xVis(s.W, t >= tW);
    // A: the map, the pin on Pulau Tekong, the card
    const tp = a("pulau", .55); s.rainA.run(t, .2, 1.3, .6); popAt(s.cal, SHORT ? 400 : 230, SHORT ? 140 : 250, t, a("january", .2), .8); const tcx = SHORT ? Math.min(tp, a("millimetres", .5) - .3) : tp; op(s.cal, ramp(t, a("january", .2), a("january", .2) + .1) * (1 - ramp(t, tcx, tcx + .3)));   /* 12 Dec: in a Short the calendar goes before the card covers it */
    const tab = a("about", .6); op(s.tintA, ramp(t, a("wettest", .1), a("wettest", .1) + 1.2)); const sx = SHORT ? 170 : 0;   /* 12 Dec: a Short frames Pulau Tekong from the start */
    eCam(s.camA, t, [[t0, 900 + sx, 480, 1.05], [a("surge", .3), 900 + sx, 480, 1.05], [a("record", .4), 880 + sx, 490, 1.45], [tab - .2, 880 + sx, 490, 1.45], [tp + .3, M.tekongPt[0] - 160, M.tekongPt[1] + 130, 1.8]]);
    g19PinRun(s.pin, M.tekongPt[0], M.tekongPt[1], t, tp, .7); popAt(s.lTk, M.tekongPt[0] - 20, M.tekongPt[1] + 60, t, tp + .2, .6); op(s.lSg, 1 - ramp(t, tab, tab + .4));
    pCard(s.cardA, t, a("millimetres", .5), tB + .3, 820);
    // B: the gauge fills to 24 cm beside the ruler
    s.rainB.run(t, .15, 1.5, .8); const tr = a("ruler", .5); tf(s.gau, SHORT ? "translate(560 850)" : "translate(640 850)"); tf(s.rul, SHORT ? "translate(890 850)" : "translate(900 850)"); popAt(s.lRul, SHORT ? 860 : 960, SHORT ? 80 : 140, t, tB + .3, .9);
    const kg = ease(ramp(t, tB + .2, tr)); s.gau.fill(24 * kg); tf(s.mark, `translate(530 ${850 - 24 * 22})`); op(s.mark, ramp(t, tr - .1, tr + .2));
    xWordRun(s.big, SHORT ? 810 : 1320, SHORT ? 1000 : 400, t, a("twenty-four", .6) < 1e8 ? a("twenty-four", .6) : tr - .6, 3.5, -6); eCam(s.camB, t, [[tB, 810, 520, 1.12], [tr, 800, 500, 1], [tC, 800, 500, 1]]);
    // the close-ups (Basil, then Pip)
    if (xCUrun(s.cuB, "basil2", t, {pose: ["surprised", "pointing"], pre: .25, post: .8})) { const sg = xSeg("basil2"); eQRun(s.exB, 1220, 420, t, sg.t0 + .1); s.rB.run(t, .2, 1.4); }
    const pid = pId("pip2", "pip2s"); if (xCUrun(s.cuP, pid, t, {pose: "arms_crossed", post: .8})) { const sg = xSeg(pid); popAt(s.hand, 1220, 170, t, sg.t0 + .05); popAt(s.stay, 1220, 500, t, xW(pid, "drains", .5) - .1, .85); }
    // C: the empty canal fills fast; then the sign
    const kc = ease(ramp(t, tC + .3, as("fast", .7) + .5)); set(s.cw, "y", lerp(880, 560, kc)); set(s.cwl, "d", `M-300 ${lerp(880, 560, kc) + 4} Q300 ${lerp(880, 560, kc) - 6 + 4 * Math.sin(t * 3)} 810 ${lerp(880, 560, kc) + 4} T1920 ${lerp(880, 560, kc) + 4}`);
    s.rainC.run(t, .25, 1.5, 1 - ramp(t, tCs, tCs + .3)); popAt(s.lCn, 810, 180, t, as("fill", .4)); xVis(s.cnl, t < tCs); op(s.lCn, ramp(t, as("fill", .4), as("fill", .4) + .1) * (t < tCs ? 1 : 0));
    eCam(s.camC, t, [[tC, 810, 560, 1.15], [tCs, 810, 520, 1]]); op(s.tintS, t >= tCs ? 1 : 0); popAt(s.sign, 810, 420, t, tCs + .1); popAt(s.never, 810, 820, t, as("walk", .7));
    // D: indoors, the grown-up and the pupil look at a phone; the alert card
    tf(s.win, "translate(1050 290)");   /* 12 Dec: clear of the KEY WORDS shelf */ s.rainD.run(t, .3, 1.3); tf(s.adD, "translate(1040 1000) scale(-1.05 1.05)"); tf(s.adD.arm, `translate(0 -210) rotate(${-78 + 3 * Math.sin(t * 1.3)})`);   /* 12 Dec: behind the table (he stood ON it), his arm up holding the phone */ tf(s.kidD, "translate(700 1010) scale(.75)"); xBodyLife(s.kidD, t);
    tf(s.phD, `translate(${900 - 3 * Math.sin(t * 1.3)} ${640}) scale(.4) rotate(${-8})`);   /* 12 Dec: in the grown-up's hand, at the pupil's eye level (it floated) */ eCam(s.camD, t, SHORT ? [[tD, 850, 560, 1.35], [tD + 5, 860, 580, 1.42]] : [[tD, 810, 480, 1], [tD + 5, 860, 520, 1.12]]); popAt(s.alert, SHORT ? 850 : 520, SHORT ? 25 : 200, t, as("check", .5), .9);   /* 12 Dec: closer in a Short, the card big enough to read */
    // W (Short 2): watch the full episode
    tf(s.rays, `translate(810 330) rotate(${t * 8})`); tf(s.gW, `translate(810 ${560}) scale(${Math.max(0, pop(t, tW))})`); s.gW.fill(24);
    s.bW.forEach((b, i) => xShow(b, 330 + i * 480, 900 - 20 * Math.abs(Math.sin((t - tW) * 3.2 + i * 1.1)), 300, ["thinking", "cheer", "surprised"][i], t, {flip: i === 2}));   /* 12 Dec: a small bounce */ popAt(s.cW, 810, 1000, t, tW + .2); };
  return s; })();

/* ======================================================================================================================
   THE TURN (turn): the calm Marina Reservoir with the city across the water; rain easing; the card "Rain from about two-thirds of Singapore's
   land is collected (PUB)"; the camera pans slowly along the water. */
S.reservoir = (() => { const s = scene("reservoir", "#b0c4d8", "#e3eaf1"), st = xWhole(s);
  s.cam = nG(st); xBg(s.cam, xGrad([[0, "#a2d2ff"], [1, "#e3f2fd"]])); skyline(s.cam, -100, 520, "#7d8fa3"); skyline(s.cam, 700, 530, "#95a7bb");
  el("rect", {x: -700, y: 520, width: 3300, height: 1200, fill: xGrad([[0, "#48cae4"], [1, "#0077b6"]])}, s.cam); s.rip = pWaves(s.cam, 520, 8, "#48cae4", "#0077b6");
  s.drop = wDrop(s.cam, 50); s.rain = vRain(st, 50, 43, "#fff", 4); s.lab = g19Label(s.cam, "Marina Reservoir", "#0077b6", 46);
  s.card = eNote(st, ["Rain from about two-thirds of", "Singapore's land is collected (PUB)"], "#0077b6", 48, true); s.tw = chip(st, "THE TWIST!", "#f72585", {fs: 56});
  s.run = t => { const a = (w, f) => xW("turn", w, f), t0 = SC.reservoir.t0; eCam(s.cam, t, [[t0, 700, 520, 1.2], [t0 + 6, 900, 500, 1]]); s.rip.run(t, .06, .5);
    s.rain.run(t, .2, 1.3, .6 * (1 - ramp(t, t0, t0 + 3))); tf(s.drop, `translate(820 ${640 + 8 * Math.sin(t * 1.6)})`); popAt(s.lab, 820, 545, t, t0 + .3);   /* 12 Dec: above the drop (the PUB card covered it) */
    popAt(s.tw, 810, 90, t, a("twist", .5)); pCard(s.card, t, a("fills", .3), SC.reservoir.t1 + .5, 830); };
  return s; })();
