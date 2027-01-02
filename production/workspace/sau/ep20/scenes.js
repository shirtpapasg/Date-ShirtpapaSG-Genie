/* ep20/scenes.js: TheOneApp, Explored EP20 "True or fake?! Can you trust an AI science channel?" (the narrated scenes from the cold open
   to the picnic; the rest is in ep20/scenes2.js, the BE THE THING journey in ep20/pov.js). Load after common.js, geo_map.js, ep20/geo20.js,
   ep20/kid20.js, ep20/spr20.js, ep20/mouth20.js, ep20/lib20.js (the series helpers) and ep20/kit20.js (EP20's own drawings).
   Built from ep20/SCRIPT.md after the go of 10 Dec 2026. "Sure-O-Matic Science" is made up for this video: a purple robot of our own,
   no real channel, platform or company look.
   Rule 9: the fair tests are true to life (two cubes the same size in the same room, one wrapped; the same magnet held the same way, only
   the material changes); air is a poor conductor of heat. Rule 10: one kind of label per row. Rule 3: gentle and comic.
   House rules: cut, don't pan (pictures change on Heart's words, never inside a buddy's line); no still picture over 10 s. */

/* ---------- small helpers for EP20's scenes ---------- */
function eFlake(p, r) { const g = el("g", {}, p); let d = "";
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, c = Math.cos(a), s2 = Math.sin(a), P = (u, v) => `${(c * u - s2 * v).toFixed(1)} ${(s2 * u + c * v).toFixed(1)}`;
    d += `M0 0 L${P(r, 0)} M${P(r * .45, 0)} L${P(r * .68, r * .22)} M${P(r * .45, 0)} L${P(r * .68, -r * .22)} M${P(r * .72, 0)} L${P(r * .88, r * .14)} M${P(r * .72, 0)} L${P(r * .88, -r * .14)} `; }
  el("path", {d, stroke: INK, "stroke-width": r * .16, "stroke-linecap": "round", fill: "none"}, g); el("path", {d, stroke: "#ffffff", "stroke-width": r * .09, "stroke-linecap": "round", fill: "none"}, g);
  el("circle", {r: r * .12, fill: "#fff", stroke: INK, "stroke-width": 4}, g); return g; }
const xHas = (seg, w) => !!(TL.cues[seg] && TL.cues[seg][w] !== undefined);
const eBg = (p, c1, c2) => xBg(p, xGrad([[0, c1], [1, c2]]));
// a "?" that pops and breathes at (x, y)
const eQ = (p, fs = 220, col = "#ffd60a") => xT(p, 0, fs * .36, "?", fs, col);
const eQRun = (g, x, y, t, a) => tf(g, `translate(${x} ${y}) scale(${Math.max(0, pop(t, a)) * (1 + .05 * Math.sin(t * 5))})`);
// a row of HDB blocks along y (the ground line), seen from the street
function eBlocks(p, y = 880, o = {}) { const g = el("g", {}, p); const L = o.list || [[-120, 230, 520], [160, 200, 600], [420, 240, 470], [720, 210, 640], [990, 230, 540], [1270, 220, 610], [1540, 230, 500]];
  L.forEach(([x, w, h], i) => { const c = (o.cols || ["#f8edeb", "#e9edc9", "#dee2ff", "#ffe5d9"])[i % 4]; el("rect", xA({x, y: y - h, width: w, height: h, fill: c, "stroke-width": 5}), g);
    el("rect", {x, y: y - h, width: w, height: 22, fill: ["#e76f51", "#2a9d8f", "#457b9d", "#bc6c25"][i % 4]}, g);
    for (let r = 0; r < Math.floor((h - 50) / 44); r++) el("rect", {x: x + 14, y: y - h + 40 + r * 44, width: w - 28, height: 16, fill: o.night ? (((r + i) % 3) ? "#ffd166" : "#3d405b") : "#a8dadc", opacity: .8}, g); });
  return g; }
// a magnifying glass (about 260 long), the lens at (0, 0)
function eMag(p, s = 1) { const g = el("g", {transform: `scale(${s})`}, el("g", {}, p)), o = g.parentNode;
  el("path", {d: "M70 70 L190 190", stroke: INK, "stroke-width": 56, "stroke-linecap": "round"}, g); el("path", {d: "M70 70 L190 190", stroke: "#7f5539", "stroke-width": 34, "stroke-linecap": "round"}, g);
  el("circle", xA({r: 110, fill: "#e0fbfc", "fill-opacity": .45, "stroke-width": 22}), g); el("circle", {r: 110, fill: "none", stroke: "#adb5bd", "stroke-width": 10}, g);
  el("path", {d: "M-60 -40 A72 72 0 0 1 -20 -76", stroke: "#fff", "stroke-width": 12, fill: "none", "stroke-linecap": "round"}, g); return o; }
// a video card in the made-up app's feed: the robot, a title and how long ago
function eVid(p, title, ago, col) { const g = el("g", {}, p); el("rect", xA({x: -200, y: -150, width: 400, height: 300, rx: 24, fill: "#faf5ff", "stroke-width": 6}), g);
  el("rect", {x: -186, y: -136, width: 372, height: 190, rx: 14, fill: col || PUR}, g); const r = e20Robot(g); tf(r, "translate(-100 -30) scale(.36)");
  xT(g, 70, -56, title[0], 34, "#fff", {"stroke-width": 7}); xT(g, 70, -16, title[1] || "", 34, "#ffd60a", {"stroke-width": 7});
  tx(g, {x: -176, y: 100, "font-size": 30, "font-weight": 700, fill: INK}, "SURE-O-MATIC"); tx(g, {x: -176, y: 134, "font-size": 26, "font-weight": 600, fill: "#6d597a"}, ago); return g; }

/* ======================================================================================================================
   COLD OPEN (c0 silent, the hook, Momo). A Singapore HDB flat at night: Momo on the sofa between Pip and Basil, her phone glowing purple;
   DING, DING, DING: notification banners from "Sure-O-Matic Science" stack up; Pip and Basil lean in -> on "Sure-O-Matic" the channel's
   logo (the purple robot, "100% SURE!") -> on "A new video" its feed, new videos every few minutes -> on "Some" three tips: two get a green
   tick (help), one a red cross (wrong); on "sure" every one gets a "100% SURE!" sticker -> on "So" the three buddies lit purple by the big
   glowing phone, "?" -> Momo's close-up: "Ooh! Another new video!" */
S.coldOpen = (() => { const s = scene("coldOpen", "#2b3a67", "#1c2541"), st = xWhole(s);
  s.A = el("g", {}, st); s.roomA = e20Living(s.A, {sofaX: 810}); s.bA = ["pip", "momo", "basil"].map(w => xBud(s.A, w)); s.glA = e20Glow(s.A, 620, 420);
  s.phA = e20App(s.A, {tip: ["Wrap your ice", "in a cloth!"], badge: "NEW VIDEO · just now"});
  s.nA = ["NEW VIDEO · just now", "NEW VIDEO · 2 min ago", "NEW VIDEO · 5 min ago"].map(x => e20Notif(s.A, x, 600));
  s.cardA = povCard17(st, "📍 AN HDB FLAT, SINGAPORE");
  s.B = el("g", {}, st); eBg(s.B, "#240046", "#7b2cbf"); s.rays = el("g", {opacity: .16}, s.B); for (let i = 0; i < 18; i++) { const a = i * Math.PI / 9; el("path", {d: `M0 0 L${1900 * Math.cos(a)} ${1900 * Math.sin(a)} L${1900 * Math.cos(a + .12)} ${1900 * Math.sin(a + .12)} Z`, fill: "#fff"}, s.rays); }
  s.logo = e20Logo(s.B); s.spB = []; for (let i = 0; i < 12; i++) s.spB.push(pStar(el("g", {}, s.B), 20, ["#ffd60a", "#e0aaff", "#fff"][i % 3]));
  s.C = el("g", {}, st); eBg(s.C, "#f3e8ff", "#e0aaff"); s.feed = el("g", {}, s.C);
  const T = [["MAGNET", "TIP!"], ["ICE", "HACK!"], ["HOT DAY", "ALERT!"], ["RAIN", "SECRET!"], ["MOON", "FACT!"], ["TOP 5", "TIPS!"], ["SPACE", "FACT!"], ["SNACK", "SCIENCE!"], ["FAN", "TRICK!"], ["CLOUD", "FACT!"], ["SHOCKING", "TRUTH!"], ["SUN", "TIP!"]];
  s.cards = T.map((ti, i) => { const g = eVid(s.feed, ti, ["just now", "1 min ago", "3 min ago", "4 min ago", "6 min ago", "7 min ago", "9 min ago", "10 min ago", "12 min ago", "13 min ago", "15 min ago", "16 min ago"][i], [PUR, PUR2, PUR3, "#3c096c"][i % 4]);
    g.x = 330 + (i % 3) * 480; g.y = 230 + Math.floor(i / 3) * 360; return g; });
  s.newC = chip(s.C, "🔔 A NEW VIDEO EVERY FEW MINUTES", PUR2, {fs: 46});
  s.D = el("g", {}, st); eBg(s.D, "#3c096c", "#10002b"); s.tips = [0, 1, 2].map(i => { const g = el("g", {}, s.D); el("rect", xA({x: -210, y: -250, width: 420, height: 500, rx: 30, fill: "#faf5ff", "stroke-width": 8}), g);
      el("rect", {x: -190, y: -230, width: 380, height: 200, rx: 16, fill: [PUR, PUR3, PUR2][i]}, g); const r = e20Robot(g); tf(r, "translate(0 -128) scale(.42)");
      xT(g, 0, 30, `TIP #${i + 1}`, 58, INK); [80, 130, 180].forEach((y, k) => el("rect", {x: -150, y, width: [300, 250, 280][k], height: 22, rx: 11, fill: "#d0bfe8"}, g));
      g.m = i === 1 ? xCross(g, 70) : xTick(g, 70); g.sure = el("g", {}, g); el("rect", xA({x: -140, y: -40, width: 280, height: 80, rx: 40, fill: "#ffd60a", "stroke-width": 6}), g.sure); xT(g.sure, 0, 17, "100% SURE!", 44, INK); return g; });
  s.E = el("g", {}, st); s.roomE = e20Living(s.E, {sofaX: 560}); op(s.roomE.dark, .62); s.bE = ["pip", "momo", "basil"].map(w => xBud(s.E, w)); s.glE = e20Glow(s.E, 900, 560);
  s.phE = e20App(s.E, {tip: ["Magnets attract", "all metals!"], badge: "NEW VIDEO · just now"}); s.qE = eQ(s.E, 200);
  s.cuM = xCU(st, "momo", "#3c096c", "#7b2cbf", d => { const g = el("g", {transform: "translate(1250 420)"}, d); el("ellipse", {rx: 420, ry: 460, fill: "#c77dff", opacity: .35, filter: "url(#blur)"}, g);
    s.phM = e20App(g, {tip: ["On the equinox,", "Singapore hits", "40 °C!"], badge: "NEW VIDEO · just now"});   /* 12 Dec: a tip the episode checks (the fan tip was false and never checked) */ tf(s.phM, "rotate(8) scale(.95)"); s.phM.glowOn(1); });
  s.run = t => { const a = (w, f) => xW("hook", w, f), t0 = SC.coldOpen.t0, tB = a("sure-o-matic", .2) - .1, tC = a("a#2", .32) - .1, tD = a("some", .5) - .1, tE = a("so", .9) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, xIn(t, tD, tE)); xVis(s.E, t >= tE);
    // A: the flat at night; three DINGs; Pip and Basil lean in towards Momo's phone
    const lean = ease(ramp(t, t0 + 2.4, t0 + 3.2)); xShow(s.bA[0], lerp(360, 520, lean), 880, 400, "sit", t, {rot: 6 * lean}); xShow(s.bA[1], 810, 880, 400, "sit", t); xShow(s.bA[2], lerp(1260, 1110, lean), 880, 400, "sit", t, {rot: -6 * lean, flip: true});
    tf(s.glA, "translate(900 620)"); op(s.glA, .9); tf(s.phA, "translate(1000 700) rotate(8) scale(.44)"); s.phA.glowOn(1); s.phA.big.run(t); s.phA.mini.run(t);
    s.nA.forEach((n, i) => { const ti = t0 + .5 + i * .9; tf(n, `translate(${1310} ${lerp(-100, 120 + i * 135, ease(ramp(t, ti, ti + .3)))}) scale(.9)`); op(n, t > ti ? 1 : 0); });
    pCard(s.cardA, t, t0 + .2, a("pip", .1) + .6, 860);
    // B: the logo
    tf(s.rays, `translate(810 430) rotate(${t * 8})`); tf(s.logo, `translate(810 ${400}) scale(${.92 * Math.max(0, pop(t, tB + .05, .5))})`); s.logo.r.run(t);
    s.spB.forEach((e, i) => { const an = i / 12 * Math.PI * 2 + t * .3, r = 430 + 30 * Math.sin(t * 2 + i); tf(e, `translate(${810 + Math.cos(an) * r * 1.25} ${430 + Math.sin(an) * r * .8}) scale(${.6 + .4 * Math.abs(Math.sin(t * 3 + i))})`); });
    // C: the feed scrolls up; new cards keep arriving
    const sc = (t - tC) * 120; tf(s.feed, `translate(0 ${-sc})`); s.cards.forEach((g, i) => tf(g, `translate(${g.x} ${g.y}) scale(${Math.max(0, pop(t, tC + .05 + i * .12, .35)) * .95})`));
    popAt(s.newC, 810, 860, t, a("every", .45));
    // D: three tips; ticks on "help", a cross on "wrong", "100% SURE!" on every one on "sure"
    s.tips.forEach((g, i) => { popAt(g, 330 + i * 480, 450, t, tD + .05 + i * .15); const tm = i === 1 ? a("wrong", .6) : a("help", .5) + i * .1; tf(g.m, `translate(150 -200) scale(${Math.max(0, pop(t, tm))})`);
      tf(g.sure, `translate(0 210) rotate(${-8 + i * 6}) scale(${Math.max(0, pop(t, a("sure", .7) - .1 + i * .12))})`); });
    // E: lit purple by the big glowing phone, "?"
    const kE = ramp(t, tE, tE + .4); xShow(s.bE[0], 250, 900, 470, "sit", t, {rot: 4}); xShow(s.bE[1], 600, 900, 470, "sit", t); xShow(s.bE[2], 950, 900, 470, "surprised", t, {flip: true});
    tf(s.glE, "translate(900 560)"); op(s.glE, .6 + .4 * kE); tf(s.phE, "translate(1390 470) rotate(-5) scale(1.12)"); s.phE.glowOn(1); s.phE.big.run(t); s.phE.mini.run(t);
    eQRun(s.qE, 600, 190, t, tE + .25);
    if (xCUrun(s.cuM, "momo1", t)) { s.phM.big.run(t); s.phM.mini.run(t); } };
  return s; })();

/* ======================================================================================================================
   LAST TIME'S ANSWER (EP19's think question: why don't we get snow in Singapore?): HDB blocks under a tall storm cloud, LAST TIME, the
   question -> on "Snow" INSIDE the cloud, cut open: snowflakes high up, above a dashed 0 °C line ("high up: below 0 °C") -> on "falls" the
   flakes fall through the warm air below the line, a thermometer climbs, and each flake melts into a raindrop -> rain over the HDB blocks. */
S.answer = (() => { const s = scene("answer", "#8ecae6", "#fefae0"), st = xWhole(s);
  s.A = el("g", {}, st); eBg(s.A, "#5c677d", "#e9ecef"); s.twA = g19Tower(s.A, {sd: 23, dark: "#6c757d"}); eBlocks(s.A, 900, {list: [[-120, 230, 300], [160, 200, 360], [420, 240, 280], [720, 210, 380], [990, 230, 320], [1270, 220, 360], [1540, 230, 300]]}); s.qA = eQ(s.A, 220);
  s.cqA = chip(s.A, "❄️ Why don't we get snow in Singapore?", "#e63946", {fs: 44});
  s.B = el("g", {}, st); eBg(s.B, "#adb5bd", "#e9ecef"); s.cloudB = el("g", {}, s.B); el("path", xA({d: "M-300 640 Q-330 380 -140 300 Q-120 60 160 40 Q260 -120 640 -60 Q960 -140 1180 60 Q1520 80 1560 320 Q1760 420 1720 640 Z", fill: "#dfe3e8", "stroke-width": 8}), s.cloudB);
  s.line = el("path", {d: "M-300 330 H1760", stroke: "#4361ee", "stroke-width": 8, "stroke-dasharray": "26 16"}, s.B); s.lineL = g19Label(s.B, "0 °C", "#4361ee", 48);
  s.cold = g19Label(s.B, "❄️ high up: below 0 °C", "#4361ee", 44); s.warm = g19Label(s.B, "☀️ lower down: warm air", "#e85d04", 46);
  s.fl = []; seed = 7; for (let i = 0; i < 9; i++) { const g = el("g", {}, s.B); g.f = eFlake(g, 40); g.r = wRain(g, 26); g.x = -60 + i * 135 + rnd() * 30; g.y0 = 120 + rnd() * 130; g.p = rnd(); s.fl.push(g); }
  s.th = g19Thermo(s.B, 300);
  s.C = el("g", {}, st); eBg(s.C, "#6c757d", "#ced4da"); eBlocks(s.C, 900); s.rC = []; seed = 19; for (let i = 0; i < 30; i++) s.rC.push({e: wRain(s.C, 16), x: -120 + rnd() * 1860, p: rnd()}); s.lC = g19Label(s.C, "🌧️ so we get rain!", "#0077b6", 56);
  s.last = chip(st, "✅ LAST TIME", "#06d6a0", {fs: 44, ink: INK});
  s.run = t => { const a = (w, f) => xW("answer", w, f), t0 = SC.answer.t0, tB = a("snow#2", .38) - .1, tC = a("melts", .92) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    s.twA.grow(1); tf(s.twA, "translate(760 560) scale(.5)"); popAt(s.cqA, 810, 200, t, a("why", .2)); eQRun(s.qA, 1380, 420, t, a("singapore", .3));
    popAt(s.lineL, 1500, 300, t, tB + .2); popAt(s.cold, 1320, 190, t, a("high", .5)); popAt(s.warm, 560, 560, t, a("warm", .7));
    const kF = ramp(t, a("falls", .6), a("melts", .92) - .2);
    s.fl.forEach((g, i) => { const q = clamp(kF * 1.3 - g.p * .3), y = lerp(g.y0, 760, q), melt = ramp(y, 360, 470); tf(g, `translate(${g.x} ${y + (kF ? 0 : 8 * Math.sin(t * 2 + i))}) rotate(${(1 - melt) * t * 20})`);
      op(g.f, 1 - melt); op(g.r, melt); });
    tf(s.th, "translate(1600 820) scale(.9)"); s.th.at(lerp(-15, 28, ramp(t, a("falls", .6), a("heat", .88))));
    s.rC.forEach(r => { const q = (t * 1.2 + r.p) % 1; tf(r.e, `translate(${r.x} ${-40 + q * 900})`); op(r.e, Math.sin(q * Math.PI)); }); popAt(s.lC, 810, 150, t, tC + .1);
    popAt(s.last, 810, 70, t, t0 - .2); op(s.last, on(t, t0 - .2, tB, .2)); };
  return s; })();

/* the welcome board: a cut to a closer framing on "how scientists check" and back to the wide one on "Singapore" (no picture over 10 s) */
(function () { const W0 = S.welcome.run; S.welcome.run = t => { W0(t); const c2 = cue("welcome", "check", .55) - .1, c3 = cue("welcome", "singapore", .75) - .1;
  if (xIn(t, c2, c3)) { const b = S.welcome.board; tf(b, b.getAttribute("transform") + " translate(0 12) scale(1.18)"); } }; })();

/* ======================================================================================================================
   PICNIC PACKING (momo2, basil1): Saturday morning in the kitchen of the flat: a blue cool box on the counter, Momo with the new tip on her
   phone ("Wrap your ice in a cloth!"), Pip beside the box -> Basil's close-up, doubtful: "But cloths keep things warm!" (a cloth bundle and a
   "?" beside him). */
S.picnic = (() => { const s = scene("picnic", "#fdf0d5", "#f6d7a7"), st = xWhole(s);
  s.A = el("g", {}, st); e20Kitchen(s.A); s.cool = e20Cooler(s.A); s.ice = [0, 1, 2].map(() => e20Ice(s.A, 70)); s.pip = xBud(s.A, "pip"); s.momo = xBud(s.A, "momo");
  s.ph = e20App(s.A, {tip: ["Wrap your ice", "in a cloth!"], badge: "NEW VIDEO · just now"});
  s.card = chip(st, "SATURDAY · PACKING FOR EAST COAST PARK 🧺", "#e76f51", {fs: SHORT ? 48 : 40});
  s.cuB = xCU(st, "basil", "#2ec4b6", "#cbf3f0", d => { const g = el("g", {transform: "translate(1220 420)"}, d); const c = e20Cloth(g, 130); tf(c, "translate(-90 150)");
    s.qB = eQ(g, 220); tf(s.qB, "translate(190 -30)"); const w = el("g", {transform: "translate(150 -240)"}, g); emo(w, -60, 0, 90, "🧣"); emo(w, 60, 0, 90, "🔥"); });
  s.run = t => { const t0 = SC.picnic.t0, a = (w, f) => xW("momo2", w, f);
    tf(s.cool, "translate(980 700) scale(.9)"); s.ice.forEach((g, i) => { tf(g, `translate(${1250 + i * 90} 700)`); g.melt(0); });
    xShow(s.momo, 500, 900, 430, xGest("momo", "momo2", t, "thinking"), t);   /* 12 Dec: report poses in her pauses */ xShow(s.pip, 1220, 900, 320, "pointing", t, {flip: true});
    tf(s.ph, `translate(760 470) rotate(-8) scale(${.62 * Math.max(0, pop(t, a("tip", .3)))})`); s.ph.glowOn(.6); s.ph.big.run(t); s.ph.mini.run(t);
    pCard(s.card, t, t0 - .1, xSeg("basil1") ? xSeg("basil1").t0 - .3 : 1e9, 120);
    xCUrun(s.cuB, "basil1", t, {pose: "arms_crossed"}); if (s.qB) tf(s.qB, `translate(190 -30) scale(${1 + .06 * Math.sin(t * 5)})`); };
  return s; })();

/* ======================================================================================================================
   THE ICE FAIR TEST (h1, tl silent, h2). A table: two ice cubes the same size on the same plates, cube A and cube B; the card "kept the
   same: size, plate, room" -> on "Change only one thing" CLOSER: a cloth folds round cube B (rows: cube A / cube B over no cloth / in a
   cloth) -> "30 MINUTES LATER": a clock face spins round -> the bare cube is a puddle with a sliver, the cloth comes off cube B: still ice
   -> on "We repeat it" three tries, the same result each time -> on "true" the stamp TRUE. (In Short 2 the repeat is cut: the stamp lands
   on the results.) */
S.iceTest = (() => { const s = scene("iceTest", "#fff3c4", "#ffd166"), st = xWhole(s);
  const table = (p, c1, c2) => { eBg(p, c1, c2); el("rect", xA({x: -700, y: 640, width: 3300, height: 60, fill: "#dda15e", "stroke-width": 7}), p); el("rect", {x: -700, y: 700, width: 3300, height: SHORT ? 1600 : 600, fill: "#bc6c25"}, p); };
  s.A = el("g", {}, st); table(s.A, "#fff3c4", "#ffe8a3"); s.plA = [0, 1].map(() => e20Plate(s.A, 330)); s.icA = [0, 1].map(() => e20Ice(s.A, 130));
  s.nmA = [xT(s.A, 0, 0, "cube A", 60, INK, {class: ""}), xT(s.A, 0, 0, "cube B", 60, INK, {class: ""})];
  s.same = xCard(s.A, "KEPT THE SAME", "#2d6a4f", 1000, 190); s.sameT = xT(s.same, 0, 50, "📏 size  ·  🍽️ plate  ·  🏠 room", 52, INK, {class: ""});
  s.B = el("g", {}, st); table(s.B, "#d8f3dc", "#b7e4c7"); s.plB = [0, 1].map(() => e20Plate(s.B, 420)); s.icB = [0, 1].map(() => e20Ice(s.B, 160)); s.clB = e20Cloth(s.B, 160);
  s.rB = [xRows(s.B, "cube A", "no cloth", INK, "#6d597a", 58, 48), xRows(s.B, "cube B", "in a cloth", INK, "#2a9d8f", 58, 48)];
  s.chg = chip(s.B, "CHANGE ONLY ONE THING", "#e76f51", {fs: 46});
  s.C = el("g", {}, st); eBg(s.C, "#3a0ca3", "#7209b7"); s.clk = el("g", {}, s.C); el("circle", xA({r: 230, fill: "#fff", "stroke-width": 12}), s.clk);
  for (let i = 0; i < 12; i++) el("path", {d: `M${200 * Math.cos(i * Math.PI / 6)} ${200 * Math.sin(i * Math.PI / 6)} L${176 * Math.cos(i * Math.PI / 6)} ${176 * Math.sin(i * Math.PI / 6)}`, stroke: INK, "stroke-width": 9, "stroke-linecap": "round"}, s.clk);
  s.hand = el("path", {d: "M0 0 V-160", stroke: "#e63946", "stroke-width": 16, "stroke-linecap": "round"}, s.clk); s.hr = el("path", {d: "M0 0 V-100", stroke: INK, "stroke-width": 18, "stroke-linecap": "round"}, s.clk); el("circle", {r: 18, fill: INK}, s.clk);
  s.later = xT(s.C, 0, 0, "30 MINUTES LATER...", 92, "#ffd60a");
  s.D = el("g", {}, st); table(s.D, "#caf0f8", "#90e0ef"); s.plD = [0, 1].map(() => e20Plate(s.D, 420)); s.icD = [0, 1].map(() => e20Ice(s.D, 160)); s.clD = e20Cloth(s.D, 160);
  s.nmD = [xT(s.D, 0, 0, "cube A", 58, INK, {class: ""}), xT(s.D, 0, 0, "cube B", 58, INK, {class: ""})];
  s.resD = [g19Label(s.D, "💧 nearly all water", "#0077b6", 50), g19Label(s.D, "🧊 still ice!", "#2d6a4f", 50)];
  s.E = el("g", {}, st); eBg(s.E, "#ffe5ec", "#ffc2d1"); s.tries = [0, 1, 2].map(i => { const g = el("g", {}, s.E); el("rect", xA({x: -220, y: -230, width: 440, height: 460, rx: 30, fill: "#fff", "stroke-width": 7}), g);
      xT(g, 0, -170, `TRY ${i + 1}`, 56, INK, {class: ""}); const p1 = e20Plate(g, 160), p2 = e20Plate(g, 160); tf(p1, "translate(-95 40)"); tf(p2, "translate(95 40)"); const i1 = e20Ice(g, 70), i2 = e20Ice(g, 70); tf(i1, "translate(-95 40)"); tf(i2, "translate(95 40)"); i1.melt(.9); i2.melt(.3);
      xT(g, -95, 130, "A", 44, INK, {class: ""}); xT(g, 95, 130, "B", 44, INK, {class: ""}); g.tk = xTick(g, 46); tf(g.tk, "translate(0 190)"); return g; });
  s.sameE = chip(s.E, "THE SAME RESULT EVERY TIME", "#c9184a", {fs: 46});
  s.stamp = e20Stamp(st, "✓ TRUE", "#2d6a4f");
  s.run = t => { const a = (w, f) => xW("h1", w, f), b = (w, f) => xW("h2", w, f), t0 = SC.iceTest.t0, tB = a("change", .65) - .1, sTL = xSeg("tl"), tC = sTL ? sTL.t0 - .3 : 1e9, tD = xSeg("h2") ? xSeg("h2").t0 - .3 : 1e9,
      tE = xHas("h2", "repeat") ? b("repeat", .55) - .2 : 1e9, tT = b("true", .95);
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, xIn(t, tD, tE)); xVis(s.E, t >= tE);
    // A: two cubes, the same size, the same plates, the same room
    [480, 1140].forEach((x, i) => { tf(s.plA[i], `translate(${x} 640)`); tf(s.icA[i], `translate(${x} 640) scale(${Math.max(0, pop(t, a("two", .25) + i * .25))})`); s.icA[i].melt(.05 * ramp(t, t0, tB + 6)); popAt(s.nmA[i], x, 400, t, a("cubes", .3) + .2 + i * .2); });   // 12 Dec: the cubes start to melt (a puddle grows)
    popAt(s.same, 810, 200, t, a("same", .4)); op(s.sameT, 1);
    // B: closer; the cloth folds round cube B on "wrap"
    const XX = SHORT ? [500, 1120] : [440, 1180];   /* 12 Dec: closer in a Short (labels and the cloth were cut at the edges) */
    const tw = a("wrap", .85), kw = ease(ramp(t, tw - .1, tw + .5)); XX.forEach((x, i) => { tf(s.plB[i], `translate(${x} 660)`); tf(s.icB[i], `translate(${x} 660)`); s.icB[i].melt(.04 + .05 * ramp(t, tB, tC)); });
    tf(s.clB, `translate(${XX[1]} ${lerp(SHORT ? 420 : 250, 668, kw)}) scale(${lerp(SHORT ? 1.1 : 1.3, 1, kw)})`); op(s.clB, t > tw - .15 ? 1 : 0); op(s.icB[1], 1 - ramp(t, tw + .3, tw + .5));
    popAt(s.rB[0], XX[0], 330, t, tB + .3); popAt(s.rB[1], XX[1], 330, t, tw); popAt(s.chg, 810, 120, t, tB + .1);
    // C: thirty minutes later
    const kc = clamp((t - tC) / 2.2); tf(s.clk, `translate(810 430) scale(${Math.max(0, pop(t, tC + .25)) * .9})`); tf(s.hand, `rotate(${kc * 360 * 2})`); tf(s.hr, `rotate(${kc * 90})`); popAt(s.later, 810, 820, t, tC + .5);
    // D: the bare one nearly all water; unwrapped, B is still ice
    const uw = ease(ramp(t, b("wrapped", .2), b("wrapped", .2) + .6)); XX.forEach((x, i) => { tf(s.plD[i], `translate(${x} 660)`); tf(s.icD[i], `translate(${x} 660)`); });
    s.icD[0].melt(lerp(.7, .92, ease(ramp(t, tD + .2, tD + 3)))); s.icD[1].melt(lerp(.2, .3, ease(ramp(t, tD + .2, tD + 3)))); op(s.icD[1], uw);   /* 12 Dec: a time-lapse: the bare cube melts on; the wrapped one is a little smaller, a small puddle */ tf(s.clD, `translate(${XX[1]} ${lerp(668, -400, uw)})`); op(s.clD, 1 - ramp(uw, .8, 1));
    popAt(s.nmD[0], XX[0], 300, t, tD + .3); popAt(s.nmD[1], XX[1], 300, t, tD + .5); popAt(s.resD[0], XX[0], 800, t, b("water", .3)); popAt(s.resD[1], XX[1], 800, t, b("ice", .5));
    // E: three tries, the same result
    s.tries.forEach((g, i) => { popAt(g, 330 + i * 480, 450, t, tE + .1 + i * .3, .95); tf(g.tk, `translate(0 190) scale(${Math.max(0, pop(t, b("result", .75) - .2 + i * .15))})`); }); popAt(s.sameE, 810, 860, t, b("result", .75));
    xStampRun(s.stamp, 810, 470, t, tT, -8); op(s.stamp, t > tT - .05 && t < SC.iceTest.t1 + .4 ? 1 : 0); };
  return s; })();

/* ======================================================================================================================
   WHY (h3): CLOSE on the cloth: its threads, with little pockets of trapped air between them -> on "so" side by side, cut open: the warm
   room around a bare cube and a wrapped cube; heat arrows flow in, fast and many to the bare cube, few and slow through the cloth's air. */
S.iceWhy = (() => { const s = scene("iceWhy", "#cbf3f0", "#2ec4b6"), st = xWhole(s);
  s.A = el("g", {}, st); eBg(s.A, "#e0f7f4", "#9be3dc"); s.weave = el("g", {}, s.A);
  for (let i = 0; i < 9; i++) { el("path", {d: `M${-200} ${80 + i * 100} Q${400} ${60 + i * 100 + (i % 2 ? 30 : -30)} ${1800} ${80 + i * 100}`, stroke: INK, "stroke-width": 50, fill: "none"}, s.weave);
    el("path", {d: `M${-200} ${80 + i * 100} Q${400} ${60 + i * 100 + (i % 2 ? 30 : -30)} ${1800} ${80 + i * 100}`, stroke: "#2ec4b6", "stroke-width": 38, fill: "none"}, s.weave); }
  for (let j = 0; j < 10; j++) { el("path", {d: `M${-80 + j * 190} -100 V1100`, stroke: INK, "stroke-width": 40, fill: "none", "stroke-dasharray": "100 100", "stroke-dashoffset": j % 2 ? 0 : 100}, s.weave);
    el("path", {d: `M${-80 + j * 190} -100 V1100`, stroke: "#e0f7f4", "stroke-width": 28, fill: "none", "stroke-dasharray": "100 100", "stroke-dashoffset": j % 2 ? 0 : 100}, s.weave); }
  s.air = []; seed = 31; for (let i = 0; i < 16; i++) { const e = el("circle", {r: 36 + rnd() * 8, fill: "#e0fbfc", stroke: "#0096c7", "stroke-width": 7, opacity: .95}, s.A); e.x = 15 + (i % 8) * 190 + 95 * (Math.floor(i / 8) % 2); e.y = 230 + Math.floor(i / 8) * 300 + rnd() * 30; e.p = rnd(); s.air.push(e); }
  s.lA = g19Label(s.A, "💨 trapped air", "#0077b6", 60); s.lA2 = g19Label(s.A, "air: a poor conductor of heat", "#e85d04", 54);
  s.B = el("g", {}, st); eBg(s.B, "#ffd6a5", "#ffadad"); s.warm = g19Label(s.B, "🏠 the warm room", "#e85d04", 48);
  s.cB = [0, 1].map(i => { const g = el("g", {}, s.B); el("circle", {r: 250, fill: "#fff", opacity: .25}, g); const ic = e20Ice(g, 150); tf(ic, "translate(0 75)"); ic.melt(0);
    if (i) { el("circle", {r: 175, fill: "none", stroke: "#2ec4b6", "stroke-width": 64, opacity: .9}, g); for (let k = 0; k < 12; k++) el("circle", {cx: 175 * Math.cos(k * Math.PI / 6), cy: 175 * Math.sin(k * Math.PI / 6), r: 15, fill: "#fff", stroke: "#4cc9f0", "stroke-width": 4}, g); }
    g.ar = []; const n = i ? 4 : 10; for (let k = 0; k < n; k++) { const e = el("path", {d: "M0 0 L-46 -20 L-46 -8 L-90 -8 L-90 8 L-46 8 L-46 20 Z", fill: "#e63946", stroke: INK, "stroke-width": 4}, g); e.an = k / n * Math.PI * 2 + .3; g.ar.push(e); } g.slow = i; return g; });
  s.nB = [xT(s.B, 0, 0, "bare cube", 54, INK, {class: ""}), xT(s.B, 0, 0, "wrapped cube", 54, INK, {class: ""})];
  s.rB = [g19Label(s.B, "heat flows in fast", "#e63946", 44), g19Label(s.B, "heat flows in slowly", "#2a9d8f", 44)];
  s.run = t => { const a = (w, f) => xW("h3", w, f), t0 = SC.iceWhy.t0, tB = a("so", .45) - .1;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    tf(s.weave, `translate(${-20 * (t - t0)} 0) scale(${1 + .01 * (t - t0)})`);
    s.air.forEach((e, i) => { set(e, "cx", e.x - 20 * (t - t0) + 6 * Math.sin(t * 2 + i)); set(e, "cy", e.y + 6 * Math.cos(t * 2.4 + i)); tf(e, `scale(1)`); op(e, ramp(t, a("air", .2) + e.p * .4, a("air", .2) + e.p * .4 + .2)); });
    popAt(s.lA, 810, 130, t, a("air", .2) + .2); op(s.lA2, 0);
    popAt(s.warm, 810, 110, t, a("warm", .6));
    s.cB.forEach((g, i) => { const x = SHORT ? 500 + i * 580 : 440 + i * 740;   /* 12 Dec: in a Short the wrapped cube and its label stay inside the frame */ tf(g, `translate(${x} 500)`); g.ar.forEach((e, k) => { const sp = g.slow ? .25 : 1, q = ((t - tB) * sp * .9 + k / g.ar.length) % 1, r = lerp(g.slow ? 330 : 380, g.slow ? 220 : 120, q);
        tf(e, `translate(${r * Math.cos(e.an)} ${r * Math.sin(e.an)}) rotate(${e.an * 180 / Math.PI + 180})`); op(e, (t > tB ? 1 : 0) * Math.sin(q * Math.PI)); });
      popAt(s.nB[i], x, 830, t, tB + .2 + i * .2); popAt(s.rB[i], x, 245, t, a(i ? "slowly" : "flows", .6) - (i ? .1 : 0)); }); };
  return s; })();

/* ======================================================================================================================
   EAST COAST PARK (pip1): the picnic on the sand: the cool box open, the wrapped ice still frozen, cold drinks; Pip toasts the channel. */
S.ecp = (() => { const s = scene("ecp", "#8ecae6", "#fefae0"), st = xWhole(s);
  s.park = g19Park(st); el("path", xA({d: "M260 900 L420 760 H1260 L1400 900 Z", fill: "#ff8fab", "stroke-width": 7}), st); for (let i = 0; i < 7; i++) el("path", {d: `M${330 + i * 150} 900 L${440 + i * 120} 760`, stroke: "#fff", "stroke-width": 14, opacity: .6}, st);
  s.cool = e20Cooler(st, {towel: true}); s.cans = [0, 1].map(() => e20DrinkCan(st)); s.mo = xBud(st, "momo"); s.pi = xBud(st, "pip"); s.ba = xBud(st, "basil");
  s.card = povCard17(st, "📍 EAST COAST PARK, SINGAPORE"); s.cold = g19Label(st, "🧊 still frozen!", "#0077b6", 46);
  s.run = t => { const t0 = SC.ecp.t0; s.park.run(t); tf(s.cool, "translate(1300 850) scale(.75)"); s.cans.forEach((c, i) => tf(c, `translate(${560 + i * 520} 860) scale(.6) rotate(${i ? 8 : -6})`));
    xShow(s.mo, 420, 880, 330, "sit", t); xShow(s.pi, 810, 880, 400, xGest("pip", "pip1", t, "cheer", {post: 1}), t); xShow(s.ba, 1080, 880, 330, "sit", t, {flip: true});
    pCard(s.card, t, t0 - .2, t0 + 1.8, 120); popAt(s.cold, 1300, 560, t, t0 + 1.4); };
  return s; })();
