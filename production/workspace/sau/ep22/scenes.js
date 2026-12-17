/* ep22/scenes.js: TheOneApp, Explored EP22 "Geminids! How does a speck of dust become a shooting star?" (the narrated scenes from the
   cold open to the news; the world tour and the end are in ep22/scenes2.js, the BE THE THING journey in ep22/pov.js). Load after
   common.js, geo_map.js, ep22/geo22.js, ep22/kid22.js, ep22/spr22.js, ep22/mouth22.js, ep22/lib22.js and ep22/kit22.js.
   Built from ep22/SCRIPT.md after the go of 11 Dec 2026. Rule 9: the streak is thin, yellow and silent from the ground; a real star is a
   giant hot glowing ball like our Sun, far away; Gemini is its real star pattern; the crescent Moon of 13 December 2026 is thin (about 15%
   lit) and set before midnight. Rule 10: one kind of label per row. Rule 3: gentle (wonder, never an impact or a fireball).
   House rules: cut on Heart's words, never inside a buddy's line; no picture held over 10 s.
   17 Dec 2026 (v2, the Socratic rewrite, ep22/SCRIPT_v2_socratic.md): the cold open asks; last time's answer is worked out by the buddies
   (Momo: the Sun is a star; Pip: the stars are suns, much bigger than Earth; Basil: so it cannot be a star); the energy board fills on the
   buddies' own words; every buddy is on screen while speaking. */

/* ---------- small helpers for EP22's scenes ---------- */
const cBg = (p, c1, c2) => xBg(p, xGrad([[0, c1], [1, c2]]));
const cQ = (p, fs = 220, col = "#ffd60a") => xT(p, 0, fs * .36, "?", fs, col);
const cQRun = (g, x, y, t, a) => tf(g, `translate(${x} ${y}) scale(${Math.max(0, pop(t, a)) * (1 + .05 * Math.sin(t * 5))})`);
// the family and the three buddies on the mat at East Coast Park (the cold open, the close, the Shorts' end card)
function cFamily(p) { const f = {}; f.ad = k22Adult(p); f.kid = k22Kid(p); f.bud = ["pip", "momo", "basil"].map(w => xBud(p, w)); return f; }
function cFamilyRun(f, t, o = {}) { const pt = o.point || 0, X = o.X || [370, 560, 830, 990, 1150], Y = o.Y || 905;
  tf(f.ad, `translate(${X[0]} ${Y})`); k22AdultPose(f.ad, true, t > pt && o.adPoint, t);
  tf(f.kid, `translate(${X[1]} ${Y}) scale(.52)`); k22KidPose(f.kid, t > pt ? "sitPoint" : "sit", t, {look: o.look, gasp: o.gasp && xIn(t, o.gasp, o.gasp + 1.4)});
  f.bud.forEach((b, i) => xShow(b, X[2 + i], Y + 10, o.H || 210, (o.poses || ["sit", "sit", "sit"])[i], t, {flip: i === 2})); }
// a ruler in millimetres, L mm long, k px per mm
function cRulerMM(p, L, k) { const g = el("g", {}, p); el("rect", xA({x: -24, y: -10, width: L * k + 48, height: 120, rx: 10, fill: "#ffe8a3", "stroke-width": 5}), g);
  for (let i = 0; i <= L * 10; i++) { const x = i * k / 10; el("path", {d: `M${x} -10 V${i % 10 === 0 ? 50 : i % 5 === 0 ? 30 : 18}`, stroke: INK, "stroke-width": i % 10 === 0 ? 4 : 2}, g); if (i % 10 === 0) xT(g, x, 92, String(i / 10), 30, INK, {class: ""}); }
  xT(g, L * k + 90, 92, "mm", 30, INK, {class: ""}); return g; }

/* ======================================================================================================================
   COLD OPEN (c0 silent, the hook, Basil). East Coast Park at night: the pupil and a grown-up on a mat with Pip, Momo and Basil; waves,
   crickets, the orange city glow on the horizon. A thin yellow streak slides silently across the stars and is gone; the pupil gasps and
   points. Card "EAST COAST PARK, SINGAPORE · DECEMBER 2026" -> on "A shooting star!" the sky, closer: the streak replays slowly ->
   on "What was it?" back on the mat, everyone looking up, "?" -> Basil's close-up: bucket, spade, "A star fell down! I'm going to find
   it!" (v2: the zoom into the tip and the ruler were cut: the buddies find the grain themselves on the journey) */
S.coldOpen = (() => { const s = scene("coldOpen", NIGHT1, NIGHT2), st = xWhole(s);
  s.A = el("g", {}, st); s.bA = k22Beach(s.A); s.skA = k22Streak(s.A); s.fA = cFamily(s.A); s.cardA = povCard17(st, SHORT ? "📍 EAST COAST PARK · DECEMBER 2026" : "📍 EAST COAST PARK, SINGAPORE · DECEMBER 2026");   /* 12 Dec: shorter in a Short, so it can be big enough to read */
  s.B = el("g", {}, st); s.camB = el("g", {}, s.B); s.bB = k22Beach(s.camB); s.skB = k22Streak(s.camB); s.repB = chip(s.B, "⏪ SLOW REPLAY", "#3a0ca3", {fs: 44});
  s.C = el("g", {}, st); cBg(s.C, "#02010f", "#0b1036"); k22Stars(s.C, 160, 31, -200, -100, 2000, 1200); s.skC = k22Streak(s.C);
  s.lens = el("g", {}, s.C); el("circle", {r: 330, fill: "#120c2e"}, s.lens); el("circle", {r: 300, fill: "#ffd60a", opacity: .35, filter: "url(#blur)"}, s.lens);
  el("circle", {r: 210, fill: "#fff1a8", opacity: .45, filter: "url(#blur)"}, s.lens); s.grC = k22Grain(s.lens, 46, 4); el("circle", {r: 330, fill: "none", stroke: "#fff", "stroke-width": 14}, s.lens);
  s.lC = g19Label(s.C, "a speck of space dust", "#7b2cbf", 46);
  s.D = el("g", {}, st); cBg(s.D, "#fdf0d5", "#f6d7a7"); s.rul = cRulerMM(s.D, 3, 300); s.gD = k22Grain(s.D, 72, 4); s.sD = k22Sand(s.D, 76);
  s.lD = [g19Label(s.D, "a speck of space dust", "#7b2cbf", 44), g19Label(s.D, "a grain of sand", "#bc6c25", 44)]; s.mag = chip(s.D, "🔍 MUCH BIGGER THAN REAL LIFE", "#6c757d", {fs: 34});
  s.E = el("g", {}, st); s.bE = k22Beach(s.E); s.fE = cFamily(s.E); s.qE = cQ(s.E, 260);
  s.cuB = xCU(st, "basil", "#0c1a44", "#2b2a5e", d => { k22Stars(d, 90, 8, 700, -300, 1300, 900); });
  s.spade = el("g", {}, s.cuB); el("rect", xA({x: -10, y: -200, width: 20, height: 190, rx: 8, fill: "#bc6c25", "stroke-width": 5}), s.spade); el("path", xA({d: "M-46 -10 H46 L34 80 Q0 112 -34 80 Z", fill: "#e63946", "stroke-width": 6}), s.spade);
  s.bucket = el("g", {}, s.cuB); el("path", xA({d: "M-80 -110 H80 L60 0 H-60 Z", fill: "#ffd166", "stroke-width": 6}), s.bucket); el("path", {d: "M-70 -110 Q0 -200 70 -110", stroke: INK, "stroke-width": 6, fill: "none"}, s.bucket);
  s.run = t => { const a = (w, f) => xW("hook", w, f), t0 = SC.coldOpen.t0, hk = xSeg("hook"), tB = hk ? hk.t0 - .1 : 1e9, tE = a("what", .1) - .1, tC = tE, tD = tE;   /* v2: no zoom or ruler here (the buddies find out on the journey) */
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, xIn(t, tD, tE)); xVis(s.E, t >= tE);
    // A: the wide beach; the streak at t0 + 1.2 (silent), the gasp and the point
    s.bA.run(t); k22StreakRun(s.skA, t, t0 + 1.15, .85, 1420, 90, 760, 330, 420, 7, 1.0);
    cFamilyRun(s.fA, t, {point: t0 + 2.3, gasp: t0 + 2.1, look: t > t0 + 1.4, adPoint: true, poses: t > t0 + 2.6 ? ["pointing", "surprised", "surprised"] : ["sit", "sit", "sit"]});
    pCard(s.cardA, t, t0 + .25, tB + .1, 70); if (window.THUMB) op(s.cardA, 0);
    // B: the sky, closer; the same streak again, slowly
    s.bB.run(t); tf(s.camB, "translate(810 480) scale(1.65) translate(-990 -230)"); k22StreakRun(s.skB, t, tB + .35, 2.6, 1420, 90, 760, 330, 420, 7, 1.2); popAt(s.repB, 810, 900, t, tB + .2);
    // C: into the tip of the streak: the speck of dust inside the glow
    const kz = ease(ramp(t, tC + .1, tC + .9)); s.skC.set(lerp(1180, 980, kz), lerp(300, 380, kz), 160, lerp(700, 1300, kz), lerp(16, 40, kz), 1 - .6 * kz);
    tf(s.lens, `translate(980 400) scale(${Math.max(0, pop(t, tC + .5, .5))})`); tf(s.grC, `rotate(${(t - tC) * 20})`); popAt(s.lC, 980, 830, t, a("space", .55));
    // D: the speck beside a grain of sand (both about a millimetre), drawn much bigger than real life
    tf(s.rul, "translate(360 640)"); popAt(s.gD, 500, 460, t, tD + .1); popAt(s.sD, 1120, 460, t, a("grain", .3)); popAt(s.lD[0], 500, 300, t, tD + .2); popAt(s.lD[1], 1120, 300, t, a("grain", .3) + .1);   /* 12 Dec: on "grain", so the label is seen full size before the cut */ popAt(s.mag, 810, 120, t, tD + .4);
    // E: back on the mat, everyone looking up; "?"
    s.bE.run(t); cFamilyRun(s.fE, t, {point: 1e9, look: true, poses: ["thinking", "thinking", "surprised"]}); cQRun(s.qE, 1100, 260, t, tE + .2);
    // Basil's close-up: he leaps up with his spade (two swings, then down)
    const sg = xSeg("basil1"), v = sg && xIn(t, sg.t0 - .3, sg.t1 + .3); xVis(s.cuB, v);
    if (v) { const u = t - sg.t0, hop = 60 * Math.abs(Math.sin(clamp(u / 1.3) * Math.PI * 2)), sw = 26 * Math.sin(u * 7) * (1 - ramp(u, 1.6, 2.2));
      xShow(s.cuB.b, SHORT ? 600 : 620, (SHORT ? 1060 : 1000) - hop, SHORT ? 560 : 600, xGest("basil", "basil1", t, ["surprised", "cheer"], {pre: .25, post: .8}), t);   /* 12 Dec: surprised, then a cheer */
      tf(s.spade, `translate(${(SHORT ? 600 + 300 : 620 + 520)} ${(SHORT ? 1060 : 1000) - 105}) rotate(${10 + .4 * sw})`);   /* 12 Dec: stuck in the sand beside him (it floated in the air, held by no one) */ tf(s.bucket, `translate(${(SHORT ? 600 : 620) - 330} ${SHORT ? 1060 : 1000})`); } };
  return s; })();

/* ======================================================================================================================
   LAST TIME'S ANSWER (EP21's think question: "Is a shooting star really a star?"), v2: worked out by the buddies. last (Heart): the night
   sky, LAST TIME'S QUESTION, the three buddies below, thinking -> momoA: the kit Sun, big and alive, "the Sun / a star", "a giant, hot,
   glowing ball", Momo beside it -> pipA: the camera pulls back to the night sky, each star a sun far away; on "Each one" a card: the Sun's
   edge and Earth TO SCALE (109 times wider), Pip beside it -> basilA: Basil's close-up: "NOT A STAR!" on "isn't", "?" on "what". */
S.answer = (() => { const s = scene("answer", NIGHT1, NIGHT2), st = xWhole(s);
  s.A = el("g", {}, st); cBg(s.A, "#0c1a44", "#3a0ca3"); k22Stars(s.A, 160, 44, -200, -100, 2000, 1200); s.skA = k22Streak(s.A);
  s.qA = xCard(s.A, "❓ LAST TIME'S QUESTION", "#7b2cbf", 1180, 300); xT(s.qA, 0, 70, "Is a shooting star really a star?", 66, INK, {class: ""});
  s.budA = ["pip", "momo", "basil"].map(w => xBud(s.A, w));
  s.B = el("g", {}, st); cBg(s.B, "#03071e", "#1b263b"); s.fieldB = k22Stars(s.B, 260, 52, -200, -100, 2000, 1200, 1.2);
  s.sun = el("g", {}, s.B); g19Sun(s.sun, 250);
  s.rSun = xRows(s.B, "the Sun", "a star", INK, "#e85d04"); s.ball = g19Label(s.B, "a giant, hot, glowing ball", "#e85d04", 42); s.far = g19Label(s.B, "⭐ each star: a sun, very far away", "#3a0ca3", 42);
  s.cmp = xCard(s.B, "SIZES TO SCALE", "#e85d04", 820, 360); { const c = xClip(s.cmp, ["rect", {x: -406, y: -82, width: 812, height: 238, rx: 26}]);
    el("rect", {x: -410, y: -90, width: 820, height: 250, fill: "#03071e"}, c); s.cmpG = el("circle", {cx: -1300, cy: 40, r: 1160, fill: xGrad([[0, "#ffd166", .5], [.93, "#ffb703", .35], [1, "#ff9f1c", 0]], "radialGradient", {cx: .5, cy: .5, r: .5})}, c);
    el("circle", {cx: -1300, cy: 40, r: 1090, fill: xGrad([[0, "#fffbe0"], [.85, "#ffd166"], [.97, "#f8961e"], [1, "#e85d04"]], "radialGradient", {cx: .5, cy: .5, r: .5})}, c);   /* the Sun's edge: 109 Earths wide */
    s.cmpP = [-6, 0, 5].map(a => { const r = a * Math.PI / 180, g = el("g", {transform: `translate(${(-1300 + 1088 * Math.cos(r)).toFixed(1)} ${(40 + 1088 * Math.sin(r)).toFixed(1)}) rotate(${a})`}, c);
      el("path", {d: "M0 -16 Q30 -4 0 12", fill: "none", stroke: "#ff9f1c", "stroke-width": 6, "stroke-linecap": "round"}, g); return g; });   /* 17 Dec: the Sun's edge is alive: glow and small prominences flicker */
    s.cmpE = el("g", {transform: "translate(230 40)"}, c); el("circle", {r: 10, fill: "#4361ee", stroke: "#bde0fe", "stroke-width": 2}, s.cmpE);
    xT(c, -260, 140, "the Sun's edge", 34, "#fff"); xT(c, 230, 110, "Earth", 34, "#bde0fe"); el("path", {d: "M230 82 V58", stroke: "#bde0fe", "stroke-width": 4}, c); }
  s.mB = xBud(s.B, "momo"); s.pB = xBud(s.B, "pip");
  s.cuB = xCU(st, "basil", "#0c1a44", "#2b2a5e", d => { k22Stars(d, 90, 8, 700, -300, 1300, 900); }); s.stB = xRubber(s.cuB, "NOT A STAR!", "#e63946", 92); s.qD = cQ(s.cuB, 220);
  s.last = chip(st, "✅ LAST TIME", "#06d6a0", {fs: 44, ink: INK});
  s.run = t => { const a = (w, f) => xW("last", w, f), m = (w, f) => xW("momoA", w, f), p = (w, f) => xW("pipA", w, f), b = (w, f) => xW("basilA", w, f), t0 = SC.answer.t0;
    const sm = xSeg("momoA"), sp = xSeg("pipA"), sb = xSeg("basilA"), tB = sm ? sm.t0 - .1 : 1e9, tD = sb ? sb.t0 - .3 : 1e9;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tD)); xCUrun(s.cuB, "basilA", t, {pose: ["surprised", "thinking"], pre: .2, post: .8});
    // A: the question; the buddies below it think (Basil stopped mid-hop on "Hold on")
    k22StreakRun(s.skA, t, t0 + .2, 1.1, 1500, 60, 900, 260, 380, 6, 1.2); popAt(s.qA, 810, 400, t, a("is", .1) - .1, .95);
    const th = t > a("think", .6) - .4; s.budA.forEach((g, i) => xShow(g, 520 + i * 290, 1000, 300, th ? "thinking" : (i === 2 && t < a("question", .4) ? "oops" : "sit"), t, {flip: i === 2}));
    // B: the Sun, alive; then the pull-back to the stars (pipA); Momo and Pip stay beside it
    const kz = ease(ramp(t, p("far", .5), p("away", .6) + .6)); tf(s.sun, `translate(${lerp(560, 300, kz)} 450) scale(${lerp(1, .55, kz) * Math.max(0, pop(t, tB - .2, .5))})`);
    tf(s.fieldB, `translate(810 480) scale(${lerp(1.6, 1, kz)}) translate(-810 -480)`); popAt(s.rSun, lerp(1150, 300, kz), lerp(330, 760, kz), t, m("star", .4));
    popAt(s.ball, 560, 810, t, m("giant", .45)); op(s.ball, ramp(t, m("giant", .45) - .05, m("giant", .45) + .1) * (1 - ramp(t, p("far", .5) - .2, p("far", .5) + .2)));
    popAt(s.far, 1000, 150, t, p("far", .5) + .2);
    popAt(s.cmp, 1000, 420, t, p("each", .7) - .1); tf(s.cmpE, `translate(230 ${(40 + 3 * Math.sin(t * 2)).toFixed(1)})`); op(s.cmpG, .75 + .25 * Math.sin(t * 3)); s.cmpP.forEach((g, i) => op(g, .45 + .45 * Math.sin(t * (2.3 + i * .7) + i * 2)));
    xShow(s.mB, 1260, 1000, 380, sm && xIn(t, sm.t0, sm.t1 + .6) ? xGest("momo", "momoA", t, ["thinking", "cheer"], {post: .6}) : "sit", t);
    xShow(s.pB, 1560, 1000, 380, sp && xIn(t, sp.t0, sp.t1 + .6) ? xGest("pip", "pipA", t, ["pointing", "surprised"], {post: .6}) : "sit", t, {flip: true});
    op(s.mB, ramp(t, tB, tB + .3)); op(s.pB, ramp(t, tB + .2, tB + .5));
    // the close-up: Basil works it out
    xStampRun(s.stB, 1180, 380, t, b("isn't", .3), -8); cQRun(s.qD, 1230, 760, t, b("what", .6));
    popAt(s.last, 810, 70, t, t0 - .2); op(s.last, on(t, t0 - .2, tB, .2)); };
  return s; })();

/* the welcome board: a cut to a closer framing on "find out why it glows" and back to the wide one on "Singapore" (no picture over 10 s) */
(function () { const W0 = S.welcome.run; S.welcome.run = t => { W0(t); const c2 = cue("welcome", "find", .5) - .1, c3 = cue("welcome", "singapore", .75) - .1;
  if (xIn(t, c2, c3)) { const b = S.welcome.board; if (b) tf(b, b.getAttribute("transform") + " translate(0 12) scale(1.18)"); } }; })();

/* ======================================================================================================================
   BACK ON THE BEACH (e1a, Heart): back at normal size on the mat at East Coast Park; "WELCOME BACK!"; a streak overhead on "moving";
   "⚡ ENERGY" on "energy"; on "What energy" everyone thinks. */
S.beach = (() => { const s = scene("beach", NIGHT1, NIGHT2), st = xWhole(s);
  s.bch = k22Beach(st); s.sk = k22Streak(st); s.f = cFamily(st); s.wb = chip(st, "👋 WELCOME BACK!", "#2d6a4f", {fs: 50}); s.en = chip(st, "⚡ ENERGY", "#3a0ca3", {fs: 56});
  s.run = t => { const a = (w, f) => xW("e1a", w, f), t0 = SC.beach.t0, tE = a("energy", .25); s.bch.run(t);
    cFamilyRun(s.f, t, {point: a("moving", .3) + .3, look: true, adPoint: true, poses: t > a("what", .7) - .2 ? ["thinking", "thinking", "thinking"] : ["sit", "sit", "sit"]});
    k22StreakRun(s.sk, t, a("moving", .3), 1.0, 1650, 120, 1050, 420, 380, 6, 1.2);
    popAt(s.wb, 810, 110, t, t0 - .2); op(s.wb, on(t, t0 - .2, tE - .1, .2)); popAt(s.en, 810, 110, t, tE); };
  return s; })();

/* ======================================================================================================================
   ENERGY (e1b-e1e): one board, rule 10: the THINGS above (moving dust, hot air, glowing streak), the ENERGY below (kinetic, heat,
   light); v2: each pops on the buddy's own word (Pip: kinetic; Momo: heat, light), Basil's "source of light"; the buddies below. */
S.energy = (() => { const s = scene("energy", "#caf0f8", "#ade8f4"), st = xWhole(s);
  s.A = el("g", {}, st); cBg(s.A, "#e0fbfc", "#a9def9"); s.title = chip(s.A, "⚡ ENERGY CHANGING", "#3a0ca3", {fs: 54});
  s.pics = [0, 1, 2].map(i => el("g", {}, s.A));
  { const g = s.pics[0]; [0, 1, 2].forEach(k => el("path", {d: `M${-150 - k * 10} ${-30 + k * 30} H${-60}`, stroke: "#4361ee", "stroke-width": 8, "stroke-linecap": "round"}, g)); s.gr0 = el("g", {}, g); k22Grain(s.gr0, 44, 4); }
  { const g = s.pics[1]; s.hg1 = el("ellipse", {rx: 120, ry: 90, fill: "#f77f00", opacity: .6, filter: "url(#blur)"}, g); el("path", xA({d: "M-90 40 Q-100 -70 0 -80 Q100 -70 90 40 Q0 0 -90 40 Z", fill: "#ff9f1c", "stroke-width": 6}), g); xT(g, 0, -2, "hot!", 40, INK, {class: ""}); }
  { const g = s.pics[2]; el("rect", {x: -100, y: -55, width: 200, height: 110, rx: 18, fill: xGrad([[0, "#03071e"], [1, "#1b2a6b"]])}, g); const c = xClip(g, ["rect", {x: -100, y: -55, width: 200, height: 110, rx: 18}]);
    k22Stars(c, 16, 33, -95, -50, 190, 100); s.sk3 = k22Streak(c); s.sk3.set(-62, 26, 160, 150, 10, 1); el("rect", xA({x: -100, y: -55, width: 200, height: 110, rx: 18, fill: "none", "stroke-width": 6}), g); }   /* 17 Dec: a small night-sky panel, clear of the key-word boxes */
  s.rows = [["moving dust", "kinetic energy", "#3a86ff", "moving"], ["hot air", "heat energy", "#e85d04", "heat"], ["glowing streak", "light energy", "#f4a261", "light"]].map(([a, b, c, w]) => { const g = xRows(s.A, a, b, INK, c, 50, 44); g.w = w; return g; });
  s.arr = [0, 1].map(() => { const g = el("g", {}, s.A); el("path", xA({d: "M-40 -18 H10 V-40 L50 0 L10 40 V18 H-40 Z", fill: "#ffd60a", "stroke-width": 6}), g); return g; });
  s.bud = ["pip", "momo", "basil"].map(w => xBud(s.A, w)); s.src = chip(s.A, "💡 A SOURCE OF LIGHT", "#f4a261", {fs: 46, ink: INK});
  s.run = t => { const t0 = SC.energy.t0; popAt(s.title, 810, 90, t, t0 - .55);
    const T = [Math.min(xW("e1b", "kinetic", .3), t0 + .3), xW("e1d", "heat#2", .6), xW("e1d", "light#2", .85)];   /* v2: on the buddies' own words */
    const X = [230, 770, 1310]; s.rows.forEach((g, i) => { popAt(s.pics[i], X[i], 260, t, T[i] - .25); popAt(g, X[i], 500, t, T[i] - .1); });
    op(s.sk3.glow, .55 + .25 * Math.sin(t * 9)); tf(s.gr0, `translate(${(5 * Math.sin(t * 4)).toFixed(1)} 0) rotate(${(t * 40 % 360).toFixed(1)})`); op(s.hg1, .45 + .2 * Math.sin(t * 6));   /* nothing frozen */
    s.arr.forEach((g, i) => popAt(g, [518, 1010][i], 460, t, T[i + 1] - .3)); popAt(s.src, 1310, 640, t, xW("e1e", "source", .8));
    [["pip", "e1b", "cheer"], ["momo", "e1d", "pointing"], ["basil", "e1e", "cheer"]].forEach(([w, id, ps], i) => xShow(s.bud[i], [380, 640, 900][i], 900, 250, xGest(w, id, t, ps, {post: .6}), t, {flip: i === 2})); };   /* 17 Dec: the buddies stand above the captions */   /* 12 Dec: no blank board (title and first row pop during the cross-fade in); clear of the key-word boxes */
  return s; })();

/* ======================================================================================================================
   THE NEWS (momo2, n1a-n1e, n2): Momo's close-up "Ooh! Does this December shower have a name?" -> Heart, over Gemini's stars with streaks
   shooting across them: "Where do the streaks seem to come from?" -> Pip (on screen, pointing up): "They all seem to come from the stars
   of Gemini!": dashed lines trace every streak back to one spot, GEMINI, Castor, Pollux -> Heart names it (THE GEMINID METEOR SHOWER) and
   asks where it comes from, if most showers come from comets -> a comet beside an asteroid; Basil (on screen): "From an asteroid!
   Phaethon..." -> the American Meteor Society: usually the strongest shower of the year -> n2: December 2026, the 13th and 14th ringed ->
   on "And the Moon" a thin crescent sinking into the sea before midnight; the sky stays dark. (17 Dec 2026: Heart asks, the buddies say it.) */
S.news = (() => { const s = scene("news", NIGHT1, NIGHT2), st = xWhole(s);
  s.B = el("g", {}, st); cBg(s.B, "#02010f", "#10002b"); k22Stars(s.B, 200, 72, -200, -100, 2000, 1200); s.gem = k22Gemini(s.B, 30, 700, 470); s.gem.lines.setAttribute("pathLength", "1"); s.mB = [];
  const R = k22GemXY("radiant", 30, 700, 470); s.R = R; for (let i = 0; i < 9; i++) { const an = -2.6 + i * .72, g = el("g", {}, s.B); g.an = an; g.sk = k22Streak(g);
    g.d = el("path", {d: `M${R[0] + Math.cos(an) * 90} ${R[1] + Math.sin(an) * 90} L${R[0] + Math.cos(an) * 700} ${R[1] + Math.sin(an) * 700}`, stroke: "#ffd60a", "stroke-width": 4, "stroke-dasharray": "14 14", opacity: .5}, g); s.mB.push(g); }
  s.lB = [g19Label(s.B, "Castor", INK, 36), g19Label(s.B, "Pollux", INK, 36)]; s.gemL = chip(s.B, "♊ GEMINI", "#3a86ff", {fs: 56});
  s.rad = el("g", {}, s.B); el("circle", {r: 70, fill: "#ffd60a", opacity: .3, filter: "url(#blur)"}, s.rad); el("circle", {r: 26, fill: "none", stroke: "#ffd60a", "stroke-width": 5, "stroke-dasharray": "10 8"}, s.rad);
  s.nmB = chip(s.B, "✨ THE GEMINID METEOR SHOWER", "#7b2cbf", {fs: 52}); s.pipB = xBud(s.B, "pip");
  s.C = el("g", {}, st); cBg(s.C, "#0b1d3a", "#3a0ca3"); k22Stars(s.C, 120, 73, -200, -100, 2000, 1200);
  s.comet = el("g", {}, s.C); el("path", {d: "M0 0 L560 -160 L600 -40 Z", fill: xGrad([[0, "#caf0f8", .9], [1, "#caf0f8", 0]], "linearGradient", {x1: 0, y1: 0, x2: 1, y2: 0}), filter: "url(#blur)"}, s.comet);
  el("path", {d: "M0 0 L520 -60 L540 20 Z", fill: xGrad([[0, "#90e0ef", .8], [1, "#90e0ef", 0]], "linearGradient", {x1: 0, y1: 0, x2: 1, y2: 0})}, s.comet);
  el("circle", {r: 60, fill: "#e0fbfc", opacity: .7, filter: "url(#blur)"}, s.comet); blob(s.comet, 34, "#adb5bd", 21);
  s.ast = k22Rock(s.C, 110, 9); s.rC = [xRows(s.C, "a comet", "most showers", INK, "#0077b6"), xRows(s.C, "an asteroid", "the Geminids", INK, "#7b2cbf")]; s.phL = g19Label(s.C, "3200 Phaethon", "#6c757d", 40);
  s.qC = emo(s.C, 0, 0, 170, "❓"); s.basC = xBud(s.C, "basil");
  s.D = el("g", {}, st); cBg(s.D, "#03071e", "#3c096c"); k22Stars(s.D, 200, 74, -200, -100, 2000, 1200); s.skD = [0, 1, 2, 3, 4, 5, 6, 7].map(() => k22Streak(s.D));
  s.ams = xCard(s.D, "AMERICAN METEOR SOCIETY", "#3a86ff", 1100, 330); xT(s.ams, 0, 40, "“usually the strongest", 60, INK, {class: ""}); xT(s.ams, 0, 116, "meteor shower of the year”", 60, INK, {class: ""}); s.tro = emo(s.D, 0, 0, 120, "🏆");
  s.E = el("g", {}, st); cBg(s.E, "#e0fbfc", "#a9def9"); s.cal = k22Cal(s.E); s.r13 = s.cal.ring(13); s.r14 = s.cal.ring(14); s.pk = chip(s.E, "✨ PEAK: THE NIGHTS OF 13 AND 14 DECEMBER", "#7b2cbf", {fs: 42});
  s.F = el("g", {}, st); s.sea = el("g", {}, s.F); el("rect", {x: -900, y: -1700, width: 3600, height: 2400, fill: xGrad([[0, NIGHT1], [.75, "#13214d"], [.93, "#4a3d6e"], [1, "#4a3d6e"]])}, s.sea);
  s.stF = k22Stars(s.sea, 200, 75, -900, -1600, 3500, 2100); s.moon = k22Crescent(s.F, 70); s.seaF = el("rect", {x: -900, y: 600, width: 3600, height: 1800, fill: xGrad([[0, "#1d2f5a"], [1, "#0a1a38"]])}, s.F);
  s.wav = []; seed = 12; for (let i = 0; i < 34; i++) s.wav.push({e: el("path", {d: `M-${20 + rnd() * 30} 0 H${20 + rnd() * 30}`, stroke: "#9fb6e6", "stroke-width": 3, "stroke-linecap": "round", opacity: 0}, s.F), x: -150 + rnd() * 1900, y: 630 + rnd() * 330, p: rnd()});   /* 17 Dec: the sea moves */
  s.mC = g19Label(s.F, "🌙 a thin crescent Moon", "#3a0ca3", 44); s.clk = chip(s.F, "🕘 set before midnight", "#3a0ca3", {fs: 44}); s.dk = chip(s.F, "✨ a nice dark sky", "#2d6a4f", {fs: 48});
  s.cuM = xCU(st, "momo", "#0c1a44", "#3b2f5c", d => { k22Stars(d, 120, 19, 600, -300, 1400, 1000); });
  s.run = t => { const a = (w, f) => xW("n1a", w, f), p = (w, f) => xW("n1b", w, f), c = (w, f) => xW("n1c", w, f), d = (w, f) => xW("n1d", w, f), b = (w, f) => xW("n2", w, f),
      sa = xSeg("n1a"), se = xSeg("n1e"), s2 = xSeg("n2"), tB = sa ? sa.t0 - .1 : 1e9, tC = c("most", .45) - .1, tD = se ? se.t0 - .1 : 1e9, tE = s2 ? s2.t0 - .1 : 1e9, tF = b("and#2", .55) - .1;
    xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, xIn(t, tD, tE)); xVis(s.E, xIn(t, tE, tF)); xVis(s.F, t >= tF);
    xCUrun(s.cuM, "momo2", t, {pose: ["surprised", "thinking"], pre: .2, post: .6});   /* 17 Dec: not a still pose */
    // B: Gemini's stars, streaks shooting across them; Heart asks where they seem to come from; Pip traces them back: the radiant in Gemini
    const tS = p("seem", .3), tG = p("gemini", .4);
    popAt(s.gemL, 1100, 140, t, tG);
    set(s.gem.lines, "stroke-dasharray", `${ease(ramp(t, tB + .1, tB + 2.2)).toFixed(3)} 1`); Object.values(s.gem.st).forEach((e, i) => op(e, .62 + .38 * Math.sin(t * (2.2 + (i % 4) * .6) + i * 1.7)));   /* 12 Dec: twinkle; the stick figure drawn line by line */
    s.mB.forEach((g, i) => { op(g.d, .55 * ramp(t, tS + i * .08, tS + .3 + i * .08)); let st0 = tB + .3 + i * .6; const an = g.an; if (t > st0 + 5.4) st0 += 5.4 * Math.floor((t - st0) / 5.4);   /* they keep coming */
      k22StreakRun(g.sk, t, st0, .6, s.R[0] + Math.cos(an) * 150, s.R[1] + Math.sin(an) * 150, s.R[0] + Math.cos(an) * 560, s.R[1] + Math.sin(an) * 560, 260, 6, .8); });
    tf(s.rad, `translate(${s.R[0]} ${s.R[1]}) scale(${(Math.max(0, pop(t, tS + .6)) * (1 + .08 * Math.sin(t * 4))).toFixed(3)})`); op(s.rad, ramp(t, tS + .5, tS + .7));
    const pc = s.gem.P("castor"), pp = s.gem.P("pollux"); popAt(s.lB[0], pc[0] + 20, pc[1] - 50, t, tG + .3); popAt(s.lB[1], pp[0] - 40, pp[1] + 80, t, tG + .45);
    popAt(s.nmB, 810, 845, t, c("geminid", .2));
    xShow(s.pipB, 230, 905, 270, xGest("pip", "n1b", t, "pointing", {pre: .25, post: 1.2}), t, {});
    // C: a comet (most showers) and, on Basil's answer, an asteroid (the Geminids): 3200 Phaethon
    tf(s.comet, `translate(${380 - 14 * (t - tC)} ${380 + 5 * (t - tC)}) scale(${Math.max(0, pop(t, tC - .1))})`); op(s.comet.childNodes[0], .7 + .3 * Math.sin(t * 7)); op(s.comet.childNodes[1], .78 + .22 * Math.sin(t * 11 + 1));
    tf(s.ast, `translate(${1240 + 6 * (t - tC)} ${380 + 8 * Math.sin(t * .9)}) rotate(${(t - tC) * 30}) scale(${Math.max(0, pop(t, d("asteroid", .3) - .1))})`);   /* 12 Dec: drift, flicker, tumble */
    popAt(s.rC[0], 380, 720, t, c("comets", .5)); popAt(s.rC[1], 1240, 720, t, d("asteroid", .3)); popAt(s.phL, 1240, 200, t, d("phaethon", .45));
    { const tq = c("where", .8) - .1; popAt(s.qC, 1240, 380 + 10 * Math.sin(t * 3), t, tq); op(s.qC, ramp(t, tq - .05, tq + .1) * (1 - ramp(t, d("asteroid", .3) - .25, d("asteroid", .3) - .05))); }
    xShow(s.basC, 810, 905, 290, xGest("basil", "n1d", t, "pointing", {pre: .25, post: 1.2}), t, {});
    // D: the American Meteor Society
    s.skD.forEach((g, i) => { const st0 = tD + .1 + i * .5, x0 = 100 + (i * 233) % 1500; k22StreakRun(g, t, st0, .6, x0 + 240, 40 + (i % 3) * 300, x0 - 60, 160 + (i % 3) * 300, 240, 5, .8); });
    popAt(s.ams, 810, 480, t, tD + .15, .95 + .05 * ease(ramp(t, tD + .6, tE)));   /* a gentle push */ popAt(s.tro, 1300, 230, t, xW("n1e", "strongest", .9));
    // E: the calendar: the nights of the 13th and 14th
    popAt(s.cal, 810, 520, t, tE + .05, .9); s.cal.ringRun(s.r13, t, b("thirteenth", .4)); s.cal.ringRun(s.r14, t, b("fourteenth", .5)); popAt(s.pk, 810, 120, t, b("fourteenth", .5) + .3);
    // F: the thin crescent sinks into the sea before midnight; then a dark sky
    const ks = ease(ramp(t, b("set", .75) - .3, b("set", .75) + 2.2)); tf(s.moon, `translate(${lerp(1000, 1180, ks)} ${lerp(360, 680, ks)}) rotate(${lerp(-10, 10, ks)})`);
    op(s.stF, .55 + .45 * ks); s.wav.forEach(w => { const q = (t * .18 + w.p) % 1; tf(w.e, `translate(${f1(w.x + 40 * Math.sin(t * .5 + w.p * 9))} ${f1(w.y)}) scale(${(.6 + .6 * Math.sin(q * Math.PI)).toFixed(3)} 1)`); op(w.e, .45 * Math.sin(q * Math.PI) * (.4 + .6 * (w.y - 600) / 360)); }); popAt(s.mC, 960, 180, t, b("moon", .6) + .1); popAt(s.clk, 520, 860, t, b("set", .75)); popAt(s.dk, 810, 420, t, b("dark", .95) - .2); };
  return s; })();
