/* ep23/scenes.js: TheOneApp, Explored EP23 "Why does ice float? Density, and how fish survive a frozen lake" (the narrated scenes from the
   cold open to the turn; the world, the textbook links and the end are in ep23/scenes2.js, the BE THE THING journey in ep23/pov.js).
   Load after common.js, geo_map.js, ep23/geo23.js, ep23/kid23.js, ep23/spr23.js, ep23/mouth23.js, ep23/lib23.js and ep23/kit23.js.
   Built from ep23/SCRIPT.md after the go of 11 Dec 2026.
   Rule 9: ice cubes float with about nine-tenths under the surface; the water block is about 9 % heavier than the same-size ice block (a
   small tilt); oil floats on water, a metal spoon sinks, the ice cube floats in water (never shown in the oil); water is densest at about
   4 °C; the "what if" lake has no fish in it. Rule 10: one kind of label per row. Rule 3: calm and gentle.
   House rules: cut, don't pan (pictures change on Heart's words, never inside a buddy's line); no still picture over 10 s; the wrong idea
   gets a ✗ at the start (never a strikeout) and is replaced within 10 s by "Ice is LESS dense than water, so it floats". */

const f1b = v => (+v).toFixed(1);
const xHas = (seg, w) => !!(TL.cues[seg] && TL.cues[seg][w] !== undefined);
// v2b: a cue from the first of several lines that says the word (the Socratic Shorts split v1's lines between Heart and the buddies)
const xWa = (ids, w, f = .5) => { for (const id of ids) if (xHas(id, w)) return TL.cues[id][w]; return xW(ids.find(id => xSeg(id)) || ids[0], w, f); };
// v2b: in a Short, a buddy who speaks outside a close-up stands at the bottom of the frame, above the caption (stage coordinates)
const xSpkS = (s, who) => { const g = el("g", {}, s.stage); g.b = {}; if (!SHORT) return Object.assign(g, {run: () => 0});
  g.pl = el("ellipse", {cx: 150, cy: 1100, rx: 118, ry: 20, fill: "#14213d", opacity: 0}, g); /* bottom left: clear of the key-word pop (centre) and of the buttons on the right of a Short */ ["basil", "momo", "pip"].forEach(w => g.b[w] = xBud(g, w));
  g.run = t => { let cur = null; Object.keys(who).forEach(id => { const sg = xSeg(id); if (sg && xIn(t, sg.t0 - .2, sg.t1 + .25)) cur = id; });
    Object.entries(g.b).forEach(([w, b]) => { const v = cur && who[cur] === w; xVis(b, !!v); if (v) { const sg = xSeg(cur), k = Math.max(0, pop(t, sg.t0 - .2)); xShow(b, 150, 1104, 232 * k, "sit", t, {}); } }); op(g.pl, cur ? .18 : 0); return cur; };
  return g; };
// v2b: the watching buddies sit in their own little panel (bottom right), never inside the cut-away earth
const xWatch = (p, fill = "#fff8ea") => { const g = el("g", {}, p); el("rect", {x: 1150, y: 668, width: 520, height: 236, rx: 26, fill, stroke: INK, "stroke-width": 6, filter: "url(#sh)"}, g);
  el("rect", {x: 1150, y: 860, width: 520, height: 44, rx: 22, fill: "#e9c9a0", opacity: .9}, g); g.buds = ["basil", "momo", "pip"].map(w => xBud(g, w));
  g.run = (t, poseOf) => g.buds.forEach((b, i) => { const ps = poseOf(i); xShow(b, 1245 + i * 165, 893 - (ps === "cheer" ? 12 * Math.abs(Math.sin(t * 6)) : 0), 150, ps, t, {flip: true}); }); return g; };
const eQ = (p, fs = 220, col = "#ffd60a") => xT(p, 0, fs * .36, "?", fs, col);
const eQRun = (g, x, y, t, a) => tf(g, `translate(${x} ${y}) scale(${Math.max(0, pop(t, a)) * (1 + .05 * Math.sin(t * 5))})`);
// the wrong idea (✗ at the start) and the right one (✓, green)
function eWrong(p) { const g = el("g", {}, p); el("rect", xA({x: -560, y: -70, width: 1120, height: 140, rx: 36, fill: "#fff", stroke: "#e63946", "stroke-width": 10}), g);
  xT(g, 0, 20, "Solids sink, so ice should sink… right?", 50, "#c1121f", {class: ""}); return g; }
function eRight(p) { const g = el("g", {}, p); el("rect", xA({x: -560, y: -70, width: 1120, height: 140, rx: 36, fill: "#e9f5db", stroke: "#2d6a4f", "stroke-width": 10}), g);
  xT(g, 0, 20, "✓ Ice is LESS dense than water, so it floats", 52, "#2d6a4f", {class: ""}); return g; }
// a night sky with stars and a soft meteor streak (EP22, the Geminids, last time)
function eNight(p) { const g = el("g", {}, p); xBg(g, xGrad([[0, "#0b132b"], [1, "#3a506b"]])); seed = 222;
  for (let i = 0; i < 70; i++) el("circle", {cx: -150 + rnd() * 1920, cy: -60 + rnd() * 700, r: 1.5 + rnd() * 3, fill: "#fff", opacity: .5 + rnd() * .5}, g);
  g.m = el("path", {d: "M0 0 L-260 -110", stroke: "#fff", "stroke-width": 7, "stroke-linecap": "round"}, g); el("path", {d: "M-700 760 Q400 700 810 740 T2600 720 V1300 H-700 Z", fill: "#1b263b"}, g); return g; }

/* ======================================================================================================================
   COLD OPEN (c0 silent, the hook): a Singapore hawker centre in the afternoon: a glass of iced Milo is set down, CLINK!, the cubes bob and
   float, most of each cube under the surface; card "📍 A HAWKER CENTRE, SINGAPORE" -> on "winter" Dal Lake at dawn, a thin sheet of ice,
   houseboats ("📍 DAL LAKE, KASHMIR, INDIA") -> on "Minnesota" a frozen lake with small ice-fishing shelters ("📍 MINNESOTA, USA") -> on
   "under" a cut-away: a carp resting under the ice -> on "So" the question, chips 🧊 · ❓ · 🐟. */
S.coldOpen = (() => { const s = scene("coldOpen", "#ffe8c2", "#f7c98b"), st = xWhole(s);
  s.A = el("g", {}, st); s.cam = el("g", {}, s.A); s.hk = kHawker(s.cam); s.gl = kGlass(s.cam);
  s.shd = el("ellipse", {cx: 810, cy: 765, rx: 150, ry: 26, fill: INK, opacity: .18}, s.cam); s.cam.insertBefore(s.shd, s.gl);
  s.fl = g19Label(s.A, "most of each cube is UNDER the surface", "#0077b6", 40); s.card = povCard17(st, "📍 A HAWKER CENTRE, SINGAPORE");
  s.B = el("g", {}, st); s.dal = kDal(s.B, {sky: ["#f4a261", "#fde2c3"], sun: true, ice: .95, snow: 1, w1: "#7fa6bd", w2: "#3f6e8a"}); s.cB = chip(s.B, "📍 DAL LAKE, KASHMIR, INDIA", "#e85d04", {fs: 50});
  s.C = el("g", {}, st); kSnowLake(s.C); s.sh = [[-40, "#e63946"], [380, "#3a86ff"], [1320, "#ffb703"], [1660, "#2a9d8f"]].map(([x, c]) => { const h = kShelter(s.C, c, .7); tf(h, `translate(${x} ${600 + (x % 3) * 10})`); return h; });
  s.fC = [[700, "#e76f51"], [1010, "#457b9d"]].map(([x, c]) => { const f = kFisher(s.C, {col: c, h: 260}); tf(f, `translate(${x} 760)`); return f; }); s.cC = chip(s.C, "📍 A LAKE IN MINNESOTA, USA", "#3a86ff", {fs: 50});
  s.D = el("g", {}, st); xBg(s.D, xGrad([[0, "#a9def9"], [1, "#174a73"]])); el("rect", {x: -700, y: -80, width: 3300, height: 170, fill: "#eaf8ff", stroke: INK, "stroke-width": 6}, s.D);
  el("path", xA({d: "M-700 880 Q100 840 810 870 T2600 880 V1300 H-700 Z", fill: "#8d6e4f", "stroke-width": 6}), s.D); s.cD = kCarp(s.D, 1); s.lD = chip(s.D, "🐟 still alive, under the ice!", "#0077b6", {fs: 50});
  s.E = el("g", {}, st); xBg(s.E, xGrad([[0, "#0077b6"], [1, "#023e8a"]])); s.qE = eQ(s.E, 300, "#ffd60a");
  s.qT = xT(s.E, 0, 0, "Why does ice float?", 96, "#fff"); s.qT2 = xT(s.E, 0, 0, "How do the fish survive?", 80, "#ffd60a");
  s.chips = ["🧊", "❓", "🐟"].map(e => { const g = el("g", {}, s.E); el("circle", xA({r: 90, fill: "#fff", "stroke-width": 8}), g); emo(g, 0, 0, 100, e); return g; });
  s.run = t => { const a = (w, f) => xW("hook", w, f), t0 = SC.coldOpen.t0, tB = a("winter", .14) - .15, tC = a("minnesota", .4) - .15, tD = a("under", .52) - .15, tE = a("so", .7) - .15;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, xIn(t, tD, tE)); xVis(s.E, t >= tE);
    // A: the glass comes down onto the table (CLINK at t0 + .75), the cubes bob and float; the camera pushes in on the glass
    const tK = t0 + .75, dn = ease(ramp(t, t0 + .05, tK)), gy = lerp(420, 760, dn);
    tf(s.gl, `translate(810 ${gy})`); s.gl.float(1, t, tK); op(s.shd, .18 * dn);
    const z = lerp(1, 1.55, ease(ramp(t, tK + .8, a("floats", .2) + .4))); s.hk.zoom(z); tf(s.cam, `translate(810 480) scale(${z}) translate(-810 ${-lerp(480, 560, ramp(t, tK + .8, tK + 3))})`);
    s.hk.fans.forEach((f, i) => tf(f.b, `rotate(${t * 140 + i * 50})`)); popAt(s.fl, 810, 130, t, a("floats", .15) + .2); pCard(s.card, t, t0 + .2, a("ice", .05) + .8, 740);
    // B, C, D: the world
    tf(s.dal, `translate(${-40 * ramp(t, tB, tC)} 0)`); popAt(s.cB, 810, 140, t, a("kashmir", .3));
    tf(s.C, `translate(810 480) scale(${1 + .06 * ramp(t, tC, tD)}) translate(-810 -480)`); popAt(s.cC, 810, 140, t, tC + .2); s.fC.forEach((f, i) => f.run(t, i * 1.3));
    tf(s.cD, `translate(${790 + 10 * Math.sin(t * .4)} ${700 + 6 * Math.sin(t * .7)}) scale(1.05)`); s.cD.swim(t, .35); popAt(s.lD, 810, 300, t, a("alive", .62));
    // E: the question
    eQRun(s.qE, 810, 300, t, tE + .05); popAt(s.qT, 810, 560, t, a("float", .8) - .4); popAt(s.qT2, 810, 680, t, a("survive", .9) - .3);
    s.chips.forEach((c, i) => popAt(c, 470 + i * 340, 860, t, tE + .3 + i * .3)); };
  return s; })();

/* ======================================================================================================================
   LAST TIME'S ANSWER (EP22's think question: "Why does ice float?"): EP22's night sky with a meteor; LAST TIME; the question -> on "Water"
   the lake side-on: a block of ice rises and floats at the top, most of it under the water line; "lighter for its size". */
S.answer = (() => { const s = scene("answer", "#0b132b", "#3a506b"), st = xWhole(s);
  s.A = el("g", {}, st); s.nt = eNight(s.A); s.lake = el("g", {}, s.A); el("path", xA({d: "M-700 820 Q810 780 2600 820 V1300 H-700 Z", fill: "#dbe9f4", "stroke-width": 5}), s.lake);
  s.cq = chip(s.A, "🧊 Why does ice float?", "#0077b6", {fs: 60});
  s.B = el("g", {}, st); s.L = kLakeX(s.B, {w1: "#5aa9e6", w2: "#1d4e89"}); s.blk = el("g", {}, s.B);
  el("rect", xA({x: -260, y: -80, width: 520, height: 160, rx: 16, fill: "#eefaff", "stroke-width": 7}), s.blk); el("path", {d: "M-210 -40 H120", stroke: "#fff", "stroke-width": 12, "stroke-linecap": "round"}, s.blk);
  s.wl = el("path", {d: "M-200 360 H1820", stroke: "#fff", "stroke-width": 5, "stroke-dasharray": "20 14"}, s.B);
  s.lt = g19Label(s.B, "⬆ lighter for its size: it floats!", "#0077b6", 50); s.sp = chip(s.B, "water spreads out when it freezes", "#7b2cbf", {fs: 46});
  s.last = chip(st, "✅ LAST TIME", "#06d6a0", {fs: 44, ink: INK});
  s.run = t => { const a = (w, f) => xW("answer", w, f), t0 = SC.answer.t0, tB = a("water", .35) - .15;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    const mq = ((t - t0) * .5) % 1; tf(s.nt.m, `translate(${1500 - mq * 600} ${100 + mq * 250})`); op(s.nt.m, Math.sin(mq * Math.PI));
    popAt(s.cq, 810, 400, t, a("why", .3) - .1);
    const k = ease(ramp(t, tB + .3, a("floats", .85) + .2)); tf(s.blk, `translate(810 ${lerp(760, 360 + 80 - 160 * .1, k)})`);   // at rest, 9/10 of the block's height is below the water line
    popAt(s.sp, 810, 130, t, a("spreads", .45)); popAt(s.lt, 810, 250, t, a("lighter", .7));
    popAt(s.last, 810, 70, t, t0 - .2); op(s.last, on(t, t0 - .2, tB, .2)); };
  return s; })();

/* the welcome board: a cut to a closer framing on "density" and back (no picture over 10 s) */
(function () { const W0 = S.welcome.run; S.welcome.run = t => { W0(t); const c2 = cue("welcome", "bonus", .7) - .15;
  if (t >= c2) { const b = S.welcome.board; if (b) tf(b, b.getAttribute("transform") + " translate(0 12) scale(1.15)"); } }; })();

/* ======================================================================================================================
   THE SHORE (basil1, pip1): Basil's close-up on the snowy shore of Dal Lake: "Wait! Solids are heavier than liquids. Ice should sink!", the
   card "✗ Solids are always denser, so ice should sink" -> Pip's close-up with the iced Milo from the cold open, the cubes floating. */
S.shore = (() => { const s = scene("shore", "#b8c6d1", "#eef2f5"), st = xWhole(s);
  s.cuB = xCU(st, "basil", "#c9d6df", "#f0f4f8", d => { const g = el("g", {}, d); const dl = kDal(g, {sky: ["#b8c6d1", "#eef2f5"], snow: 1, ice: 1, w1: "#7fa6bd", w2: "#3f6e8a"}); op(dl, .55);
    s.wr = eWrong(g); tf(s.wr, SHORT ? "translate(1220 230) scale(1.05)" : "translate(960 220) scale(.75)"); s.sink = el("g", {transform: SHORT ? "translate(1220 560)" : "translate(1080 500)"}, g); el("rect", xA({x: -150, y: -150, width: 300, height: 300, rx: 30, fill: "#7cc6f0", "fill-opacity": .6}), s.sink);
    s.sk = kCube(s.sink, 110); xT(s.sink, 0, 210, "⬇ sink?", 56, "#c1121f"); });
  s.cuP = xCU(st, "pip", "#ffe8c2", "#f7c98b", d => { const g = el("g", {}, d); s.gP = kGlass(g, {w: 260, h: 420, level: 330}); tf(s.gP, `translate(${SHORT ? 1220 : 1080} 720)`);
    s.flP = g19Label(g, "⬆ it floats!", "#0077b6", 56); tf(s.flP, `translate(${SHORT ? 1220 : 1080} 190)`); s.qP = eQ(g, 160, "#ffd60a"); });
  s.run = t => { const t0 = SC.shore.t0;
    if (xCUrun(s.cuB, "basil1", t)) { const tw = xW("basil1", "solids", .25) - .1; op(s.wr, t >= tw ? 1 : 0); tf(s.wr, `translate(${SHORT ? 1220 : 960} ${SHORT ? 230 : 220}) scale(${(SHORT ? 1.05 : .75) * Math.max(0, pop(t, tw))})`);
      tf(s.sk, `translate(0 ${Math.max(-40, -40 + 120 * ramp(t, xW("basil1", "sink", .8), xW("basil1", "sink", .8) + .6))})`); }
    if (xCUrun(s.cuP, "pip1", t)) { s.gP.float(1, t, xSeg("pip1").t0 + .3); op(s.flP, t > xW("pip1", "float", .55) - .1 ? 1 : 0); eQRun(s.qP, 800, 260, t, xW("pip1", "milo", .9)); } };
  return s; })();

/* ======================================================================================================================
   DENSITY (d1 to d4): the ✗ card turns into the green "Ice is LESS dense than water, so it floats" -> on "density" the word, with its
   BONUS WORD tag; on "mass" two same-size boxes: particles packed close, particles spread out -> d2 the pan balance: two same-size clear
   boxes, water and ice; on "more" the water side dips a LITTLE (about 9 % more mass); label rows "water" / "ice" and "denser" / "less
   dense" -> d3 two glasses: cooking oil floats on water and a metal spoon sinks; the ice cube floats in plain water -> d4 "For most
   things, Basil's right" (most solids are denser than their liquid) -> on "But" the green card -> on "densest" the density ladder, one
   kind of label per row: ice · water at 0 °C · water at 4 °C / solid · liquid · liquid / least dense · less dense · most dense. */
xFIT.density = [760, 480, .86]; const SF = SHORT ? 1.15 : 1;   // fix 12 Dec: in a Short the density labels were too small to read
S.density = (() => { const s = scene("density", "#e0aaff", "#7b2cbf"), st = xWhole(s);
  s.A = el("g", {}, st); kBg(s.A, "#3c096c", "#7b2cbf"); s.wrA = eWrong(s.A); s.okA = eRight(s.A);
  s.word = xWord(s.A, "DENSITY", "#ffd60a", 170); s.bonus = chip(s.A, "⭐ BONUS WORD", "#f72585", {fs: 44 * SF});
  s.def = el("g", {}, s.A); el("rect", xA({x: -640, y: -60, width: 1280, height: 120, rx: 30, fill: "#fff", "stroke-width": 6}), s.def); xT(s.def, 0, 18, "how much MASS is packed into a SPACE", 54, "#3c096c", {class: ""});
  s.bx = [kBox(s.A, "water", 260), el("g", {}, s.A)]; const sp = s.bx[1]; el("rect", xA({x: -130, y: -260, width: 260, height: 260, rx: 14, fill: "#cdeffd", "stroke-width": 7}), sp);
  seed = 9; for (let i = 0; i < 9; i++) { const d = kDot(sp, 13, "#1d84c6"); tf(d, `translate(${-80 + (i % 3) * 80 + (rnd() - .5) * 20} ${-200 + Math.floor(i / 3) * 75 + (rnd() - .5) * 20})`); }
  s.rA = [xRows(s.A, "packed close", "more mass", INK, "#7b2cbf", 44 * SF, 40 * SF), xRows(s.A, "spread out", "less mass", INK, "#7b2cbf", 44 * SF, 40 * SF)];
  s.B = el("g", {}, st); kBg(s.B, "#fff3c4", "#ffd6a5"); el("rect", {x: -700, y: 870, width: 3300, height: 400, fill: "#dda15e"}, s.B); s.bal = kBalance(s.B, {arm: 380, h: 520});
  s.bW = kBox(s.bal.L, "water", 210); s.bI = kBox(s.bal.R, "ice", 210); s.same = chip(s.B, "THE SAME SIZE", "#3a86ff", {fs: 44});
  s.nW = xRows(s.B, "water", "denser", "#0077b6", "#2d6a4f", 56 * SF, 46 * SF); s.nI = xRows(s.B, "ice", "less dense", "#457b9d", "#7b2cbf", 56 * SF, 46 * SF);
  s.ninep = g19Label(s.B, "only a little heavier: about 9 % more mass", "#6d597a", 36 * SF);
  s.C = el("g", {}, st); kBg(s.C, "#e0fbfc", "#a9def9"); el("rect", {x: -700, y: 860, width: 3300, height: 400, fill: "#bc6c25"}, s.C);
  s.g1 = kTumbler(s.C, {w: 320, h: 480, level: 300}); s.oil = el("rect", {x: -152, y: -390, width: 304, height: 90, fill: "#ffd166", stroke: "#e09f3e", "stroke-width": 4, opacity: .92}, s.g1.mid);
  s.spoon = kSpoon(s.g1.mid, .9); s.g1.insertBefore(s.g1.water, s.g1.mid);
  s.g2 = kTumbler(s.C, {w: 300, h: 420, level: 320}); s.ic = kCube(s.g2.mid, 110); s.g2.insertBefore(s.g2.mid, s.g2.water);
  s.rO = xRows(s.C, "cooking oil", "floats", INK, "#2d6a4f", 46 * SF, 42 * SF); s.rS = xRows(s.C, "metal spoon", "⬇ sinks", INK, "#c1121f", 46 * SF, 42 * SF); s.rI = xRows(s.C, "ice", "floats", INK, "#2d6a4f", 46 * SF, 42 * SF);
  s.D = el("g", {}, st); kBg(s.D, "#caffbf", "#9bf6ff"); s.bD = xBud(s.D, "basil"); s.most = SHORT ? eCard(s.D, ["most things: the solid", "is denser than the liquid ✓"], {fs: 56, cols: ["#2d6a4f", "#2d6a4f"]}) : chip(s.D, "most things: the solid is denser than the liquid ✓", "#2d6a4f", {fs: 42}); s.okD = eRight(s.D);
  s.lad = el("g", {}, s.D); s.cols = [["ice", "solid", "least dense"], ["water at 0 °C", "liquid", "less dense"], ["water at 4 °C", "liquid", "most dense"]].map(([n, st2, dn], i) => { const g = el("g", {}, s.lad);
      if (i === 0) kBox(g, "ice", 200); else { const b = el("g", {}, g); el("rect", xA({x: -100, y: -200, width: 200, height: 200, rx: 14, fill: "#7cc6f0", "stroke-width": 7}), b); seed = 13 + i;
        const gp = i === 1 ? 48 : 42; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const d = kDot(b, 12, "#1d84c6"); tf(d, `translate(${-72 + c * gp + (rnd() - .5) * 6 + (i === 2 ? 8 : 0)} ${-170 + r * gp + (rnd() - .5) * 6 + (i === 2 ? 8 : 0)})`); } }
      g.n = xT(g, 0, 70 * SF, n, 46 * SF, INK, {class: ""}); g.s = xT(g, 0, 130 * SF, st2, 42 * SF, "#457b9d", {class: ""}); g.d = xT(g, 0, 190 * SF, dn, 44 * SF, ["#7b2cbf", "#3a86ff", "#e85d04"][i], {class: ""}); return g; });
  s.sinkL = g19Label(s.D, "⬇ sinks to the bottom", "#e85d04", 40 * SF);
  // v2b (the Socratic Short): Heart sets the test and asks; Momo reads the balance; Heart names density and asks; Basil and Pip say the rest
  s.qM = g19Label(s.B, "which has more mass?", "#7b2cbf", 44 * SF); s.mM = g19Label(s.B, "the same size, but about 9 % more mass", "#2d6a4f", 36 * SF);
  s.qI = g19Label(s.A, "so… what about ice? 🧊", "#7b2cbf", 48 * SF); s.nW.lastChild.textContent = "more mass"; s.nI.lastChild.textContent = "less mass"; [s.nW, s.nI].forEach(r => set(r.lastChild, "font-size", 33 * SF));
  s.D.appendChild(s.g2); s.flo = g19Label(s.D, "⬆ it floats", "#0077b6", 46 * SF);
  s.wj = el("g", {}, s.D); el("rect", {x: -150, y: -330, width: 300, height: 330, rx: 24, fill: "#fff", opacity: .55}, s.wj); el("rect", {x: -140, y: -250, width: 280, height: 242, rx: 16, fill: "#f6b93b"}, s.wj);
  s.wsh = el("path", {fill: "none", stroke: "#fff3c4", "stroke-width": 7, "stroke-linecap": "round", opacity: .8}, s.wj); s.wlu = el("g", {}, s.wj); el("rect", xA({x: -52, y: -38, width: 104, height: 76, rx: 18, fill: "#f3e3bd", "stroke-width": 6}), s.wlu); el("path", {d: "M-32 -18 H14", stroke: "#fff", "stroke-width": 8, "stroke-linecap": "round"}, s.wlu);
  el("rect", xA({x: -150, y: -330, width: 300, height: 330, rx: 24, fill: "none", "stroke-width": 8}), s.wj); s.wjL = g19Label(s.D, "🕯️ candle wax: the solid lump sinks ⬇", "#bc6c25", 38 * SF);
  s.unu = chip(s.D, "💧 WATER IS UNUSUAL!", "#7b2cbf", {fs: 54 * SF});
  s.spk = xSpkS(s, {d2b: "momo", d4: "basil", d4b: "pip"});
  s.run = t => { const t0 = SC.density.t0, T = id => { const g = xSeg(id); return g ? g.t0 : 1e9; }, b = (w, f) => xW("d2", w, f), m = (w, f) => xW("d2b", w, f), a = (w, f) => xW("d1", w, f);
    const tA = T("d1") - .3, tD = T("d4") - .3, tP = T("d4b") - .25;
    xVis(s.B, t < tA); xVis(s.A, xIn(t, tA, tD)); xVis(s.C, false); xVis(s.D, t >= tD); s.spk.run(t);
    // B: the fair test on a pan balance: two boxes of the same size; on Momo's "water" its side dips a little
    const tT = m("water", .15) + .15, tQ = b("which", .75) - .1, tM = m("more", .6) - .1, tk = ease(ramp(t, tT, tT + .8));
    tf(s.bal, "translate(790 860)"); s.bal.tilt(4 * tk + .6 * Math.sin(t * 2.4) * (t < tT ? 1 : Math.exp(-1.5 * (t - tT))) + .25 * Math.sin(t * 1.3));
    tf(s.bW, `scale(${Math.max(0, pop(t, b("water", .55) - .1))})`); tf(s.bI, `scale(${Math.max(0, pop(t, b("ice", .65) - .1))})`);
    popAt(s.nW, SHORT ? 380 : 360, 200, t, b("water", .55)); popAt(s.nI, SHORT ? 1190 : 1220, 200, t, b("ice", .65)); [s.nW, s.nI].forEach(r => op(r.lastChild, t >= tM ? 1 : 0));
    popAt(s.same, 790, 20, t, b("same", .4)); op(s.same, t < tQ ? ramp(t, b("same", .4) - .05, b("same", .4) + .1) : 0);
    popAt(s.qM, 790, 20, t, tQ + .1); op(s.qM, t > tQ && t < tM ? 1 : 0); popAt(s.mM, 790, 20, t, tM + .1); op(s.ninep, 0);
    // A: Heart names it
    const tW = a("density", .3) - .05, tI = a("ice", .9) - .2;
    op(s.wrA, 0); op(s.okA, 0); s.bx.forEach(e => op(e, 0)); s.rA.forEach(e => op(e, 0));
    op(s.word, t >= tW ? 1 : 0); tf(s.word, `translate(700 ${f1b(170 + 5 * Math.sin(t * 2))}) scale(${(Math.max(0, pop(t, tW)) * .8).toFixed(3)})`); popAt(s.bonus, 700, 310, t, tW + .3);
    popAt(s.def, 700, 470, t, tW + .7, .95); popAt(s.qI, 700, 680 + 5 * Math.sin(t * 2.4), t, tI);
    // D: Basil: ice is less dense, so it floats (a cube bobbing in a glass); Pip: for most things the solid is denser and sinks (wax)
    const tL = xW("d4", "less", .25) - .2, tF = xW("d4", "floats", .85) - .1, pOn = t >= tP, cx = SHORT ? 760 : 800;
    op(s.bD, 0); op(s.lad, 0); op(s.sinkL, 0);
    tf(s.okD, `translate(${cx} 60) scale(${((SHORT ? 1 : 1.05) * Math.max(0, pop(t, tL))).toFixed(3)})`); op(s.okD, t >= tL && !pOn ? 1 : 0);
    tf(s.g2, `translate(${cx} 800) scale(${pOn ? 0 : Math.max(0, pop(t, tD + .25)).toFixed(3)})`); const fy = -320 - 55 + 99; tf(s.ic, `translate(${f1b(14 * Math.sin(t * 1.3))} ${f1b(fy + 9 * Math.sin(t * 2))}) rotate(${f1b(5 * Math.sin(t * 1.6))})`);
    popAt(s.flo, cx, 250, t, tF); if (pOn) op(s.flo, 0);
    const tMo = xW("d4b", "most", .1) - .1, tSk = xW("d4b", "sinks", .6) - .5, tU = xW("d4b", "unusual", .95) - .25, fk = ease(ramp(t, tSk, tSk + 1.1));
    popAt(s.most, cx, SHORT ? 40 : 100, t, tMo); if (!pOn) op(s.most, 0);
    tf(s.wj, `translate(${cx} 640) scale(${pOn ? Math.max(0, pop(t, tP + .1)).toFixed(3) : 0})`); set(s.wsh, "d", `M${f1b(-90 + 8 * Math.sin(t * 2.2))} -228 h${f1b(70 + 12 * Math.sin(t * 1.7))}`);
    tf(s.wlu, `translate(${f1b(6 * Math.sin(t * 1.4) * (1 - fk))} ${f1b(lerp(-420, -52, fk) + 3 * Math.sin(t * 2.3))}) rotate(${f1b(lerp(10 * Math.sin(t * 1.2), 3 * Math.sin(t * 1.6), fk))})`); op(s.wlu, t > tSk - .02 ? 1 : 0);
    popAt(s.wjL, cx, 730, t, tSk + .9); if (!pOn) op(s.wjL, 0); popAt(s.unu, cx, 850 + 4 * Math.sin(t * 3), t, tU); if (!pOn) op(s.unu, 0); };
  return s; })();

/* ======================================================================================================================
   THE TURN (t1, t2 silent): no music. A dashed "WHAT IF?" frame around a side-on lake with NO fish in it; ice sinks and piles up on the
   bottom, winter after winter (WINTER 1, 2, 3...) -> the whole lake is a solid block; a soft buzzer; the frame cracks away. */
S.whatIf = (() => { const s = scene("whatIf", "#2b2d42", "#5c677d"), st = xWhole(s);
  s.bg = kBg(st, "#2b2d42", "#5c677d"); s.cam = el("g", {}, st); s.L = kLakeX(s.cam, {sky1: "#6c757d", sky2: "#adb5bd", w1: "#7cc6f0", w2: "#1d4e89"});
  s.lay = []; for (let i = 0; i < 6; i++) { const r = el("rect", {x: -300, y: 0, width: 2200, height: 100, fill: i % 2 ? "#e3f4fd" : "#d0ecfa", stroke: "#a9def9", "stroke-width": 4}, s.L.inside); s.lay.push(r); }
  s.sinkC = kCube(s.L.inside, 90); s.win = chip(s.cam, "WINTER 1", "#495057", {fs: 50});
  s.frame = el("g", {}, st); el("rect", {x: -110, y: -40, width: 1840, height: 1040, rx: 40, fill: "none", stroke: "#ffd60a", "stroke-width": 14, "stroke-dasharray": "50 30"}, s.frame);
  s.wi = chip(s.frame, "🤔 WHAT IF ICE WAS DENSER?", "#e85d04", {fs: 56}); s.solid = chip(s.cam, "FROZEN SOLID", "#1d3557", {fs: 64});
  s.wt = xWatch(st, "#dfe3ea");   // v2b: the buddies watch from their own panel; Pip answers Heart's question (t1b)
  s.run = t => { const TB = xSeg("t1b") ? "t1b" : "t1", a = (w, f) => xW(TB, w, f), t0 = SC.whatIf.t0, t1e = xSeg(TB) ? xSeg(TB).t1 : t0 + 6, s2 = xSeg("t2"), tEnd = s2 ? s2.t1 : t1e + 2;
    const tP = a("each", .3) - .1, n = 6, step = (t1e + .6 - tP) / n;
    s.lay.forEach((r, i) => { const ti = tP + i * step, k = ease(ramp(t, ti, ti + step * .8)); set(r, "y", lerp(300, 940 - (i + 1) * 100, k)); set(r, "height", 100); op(r, t >= ti ? 1 : 0); });
    const ci = Math.floor(clamp((t - tP) / step, 0, n - .01)), cq = ((t - tP) / step) % 1; tf(s.sinkC, `translate(${810 + 200 * Math.sin(ci * 2)} ${lerp(300, 890 - ci * 100, ease(clamp(cq * 1.2)))})`); op(s.sinkC, t >= tP && t < t1e + .6 ? 1 : 0);
    if (TB === "t1b" && t < tP) { const ts = a("sink", .3), k = ease(ramp(t, ts, tP)); tf(s.sinkC, `translate(${810 + 12 * Math.sin(t * .9)} ${lerp(352 + 5 * Math.sin(t * 2), 890, k)}) rotate(${4 * Math.sin(t * 1.3)})`); op(s.sinkC, 1); }
    s.wt.run(t, i => t > a("solid", .5) ? (i === 2 ? "worried" : "surprised") : "sit");
    s.win.querySelector("text").textContent = "WINTER " + (ci + 1); popAt(s.win, 260, 250, t, tP); op(s.win, t >= tP && t < t1e + .8 ? 1 : 0);
    popAt(s.wi, 810, 85, t, t0 - .1); popAt(s.solid, 810, 640, t, a("solid", .85)); op(s.solid, t < tEnd - .5 ? 1 : 0);
    const cr = ramp(t, tEnd - .7, tEnd - .1); tf(s.frame, `translate(810 480) scale(${1 + .3 * cr}) rotate(${4 * cr}) translate(-810 -480)`); op(s.frame, 1 - cr);
    tf(s.cam, `translate(810 480) scale(${1 + .06 * ramp(t, t0, tEnd)}) translate(-810 -480)`); };
  return s; })();

/* ======================================================================================================================
   BACK TO THE REAL LAKE (t3): a clean cut: the lid floats on top, the carp rest in the liquid water below; one soft chime. */
S.lakeBack = (() => { const s = scene("lakeBack", "#8fa9bf", "#d6e2ea"), st = xWhole(s);
  s.L = kLakeX(st, {sky1: "#8ecae6", sky2: "#e0fbfc", w1: "#5aa9e6", w2: "#1d4e89", snow: true}); s.L.lidK(1);
  s.f = [[620, 820, .42, 1], [1000, 860, .36, -1], [820, 740, .3, 1]].map(([x, y, k, f]) => { const c = kCarp(s.L.inside, 1); c.x = x; c.y = y; c.k = k; c.f = f; return c; });
  s.lid = g19Label(st, "✓ the lid stays on top", "#2d6a4f", 54); s.fish = g19Label(st, "🐟 the fish rest safely below", "#0077b6", 50);
  s.wt = xWatch(st);
  s.run = t => { const a = (w, f) => xW("t3", w, f), t0 = SC.lakeBack.t0;
    s.f.forEach((c, i) => { tf(c, `translate(${c.x + c.f * 14 * (t - t0)} ${c.y + 5 * Math.sin(t * .6 + i)}) scale(${c.f * c.k} ${c.k})`); c.swim(t * 1.2, .7); });   // v2: front first, slowly
    s.wt.run(t, i => i === 0 && t > t0 + .2 && t < t0 + 1.6 ? "cheer" : "sit");
    popAt(s.lid, 810, 200, t, a("lid", .4)); popAt(s.fish, 700, 600, t, a("fish", .7)); };
  return s; })();
