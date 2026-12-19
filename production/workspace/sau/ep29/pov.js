/* ep29/pov.js: TheOneApp, Explored EP29, the BE THE FIREWORK STAR journey. You are ONE STAR: a little pellet of chemicals with strontium
   in it, packed with lots of other stars round the bursting charge inside a round paper shell, in a tube on a pontoon in Marina Bay.
   The lift charge launches the shell (chemical potential energy -> kinetic energy); a slow fuse burns to the bursting charge; the shell
   bursts; you fly out, burn, get very hot and glow red (EXTRA: the hot particles take in energy and give it out as light in their own
   colour). Light, heat, sound and kinetic energy. Your light reaches the people at once; the bang's sound ring takes about 3 s for 1 km
   (counted in real seconds: 1, 2, 3, BOOM). POP: back at the promenade.
   Rule 3: the burst opens in warm orange over half a second (never a flash, never white); nobody is ever near the tubes; the bang is a soft
   word, far away. Every frame depends only on t. */

const pTag = p => xYouTag(p, "You: one firework star");
const pId = (a, b) => xSeg(a) ? a : b;                      // a Short can use a cut line with its own id (j1 -> j1s)
const pT0 = (id, d = 1e9) => { const g = xSeg(id); return g ? g.t0 : d; };
// the inside of the shell: you (yellow edge) in the middle of stars packed like marbles, the paper wall curving at one side
function pPack(p, r = 160) { const g = nG(p); g.S = []; for (let j = -3; j <= 3; j++) for (let i = -4; i <= 4; i++) { if (!i && !j) continue; const st = fStar(g, r, {sd: 50 + i * 7 + j});
    const x = 810 + i * r * 2.08 + (j % 2 ? r * 1.04 : 0), y = 480 + j * r * 1.8; tf(st, `translate(${x} ${y})`); g.S.push(st); }
  g.you = fStar(g, r, {you: true, sd: 2}); tf(g.you, "translate(810 480)"); return g; }

/* ======================================================================================================================
   1. povDive (j0, silent): OUTSIDE: the bay at night, a pontoon of tubes far out on the water; the camera dives at one tube -> a cut-away
   of the tube: the shell sitting in it; the camera dives at the shell -> inside, one star: the tag "You: one firework star". */
S.povDive = (() => { const s = scene("povDive", "#0a0f33", "#2a1a6e"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); s.bay = eBay(s.camA, {yP: 2000, sd: 15}); s.pon = fPontoon(s.camA, 900); tf(s.pon, "translate(810 760)");
  s.B = nG(st); s.camB = nG(s.B); eBg(s.camB, "#1b1b3a", "#3c1f7a"); el("rect", xA({x: 560, y: 20, width: 500, height: 1100, rx: 20, fill: "#6c757d", "stroke-width": 9}), s.camB);
  el("rect", {x: 600, y: 0, width: 420, height: 1200, fill: "#343a40"}, s.camB); s.shB = fShell(s.camB, 190); tf(s.shB, "translate(810 640)");
  s.lbB = g19Label(s.B, "a firework shell, in its tube", INK, 42);
  s.C = nG(st); eBg(s.C, "#3d2c1e", "#6f4e37"); s.pk = pPack(s.C, 150);
  s.tag = pTag(st);
  s.run = t => { const t0 = SC.povDive.t0, d = SC.povDive.t1 - t0, k = clamp((t - t0) / d);
    xVis(s.A, k < .42); xVis(s.B, xIn(k, .42, .72)); xVis(s.C, k >= .72); s.bay.water.run(t);
    const ka = ease(k / .42); tf(s.camA, `translate(810 480) scale(${1 + 5 * ka * ka}) translate(${-lerp(810, s.pon.tubes[3][0] + 810, ka)} ${-lerp(480, s.pon.tubes[3][1] + 760, ka)})`);
    const kb = ease((k - .42) / .3); tf(s.camB, `translate(810 480) scale(${1 + 5 * kb * kb}) translate(-810 ${-lerp(480, 640, kb)})`); popAt(s.lbB, 810, 120, t, t0 + d * .45); op(s.lbB, k < .66 ? 1 : 0);
    const kc = ease((k - .72) / .28); tf(s.pk, `translate(810 480) scale(${lerp(2, 1, kc)}) translate(-810 -480)`);
    popAt(s.tag, 810, 70, t, t0 + d * .78); };
  return s; })();

/* ======================================================================================================================
   2. povShell (j1 / j1s): FIRST PERSON among the stars packed like marbles, you in the middle -> on "pellet" the card -> on "shell" OUTSIDE:
   the shell cut open: the stars round the dark bursting charge, the paper wall, the fuse, the lift charge below -> on "inside" back at
   you: "strontium: a metal, inside you". */
S.povShell = (() => { const s = scene("povShell", "#3d2c1e", "#6f4e37"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); eBg(s.camA, "#3d2c1e", "#6f4e37"); s.pk = pPack(s.camA, 150); s.youL = g19Label(s.A, "you!", "#e85d04", 50);
  s.card = povCard(st, "STAR: a little pellet of chemicals");
  s.B = nG(st); eBg(s.B, "#e0fbfc", "#a8dadc"); s.sh = fShell(s.B, 300); s.labs = [["stars", 1300, 300], ["round paper shell", 1330, 700], ["bursting charge", 330, 420], ["slow fuse", 330, 160], ["lift charge", 330, 880]].map(([n, x, y]) => { const g = g19Label(s.B, n, INK, 44); g.x = x; g.y = y; return g; });
  s.lines = [[1300, 330, 990, 380], [1330, 670, 1090, 620], [330, 450, 760, 480], [330, 190, 800, 200], [330, 850, 700, 850]].map(([a, b, c, d]) => el("path", {d: `M${a} ${b} L${c} ${d}`, stroke: INK, "stroke-width": 5, "stroke-dasharray": "12 9", opacity: 0}, s.B));
  s.C = nG(st); eBg(s.C, "#3d2c1e", "#6f4e37"); s.youC = fStar(s.C, 260, {you: true, sd: 2}); s.sr = g19Label(s.C, "strontium: a metal, inside you", "#c1121f", 52);
  s.dots = []; seed = 9; for (let i = 0; i < 10; i++) s.dots.push({e: el("circle", {r: 16, fill: "#ff8fa3", stroke: INK, "stroke-width": 4}, s.C), a: rnd() * 6.28, r: 60 + rnd() * 160});
  s.tag = pTag(st);
  s.run = t => { const j = pId("j1", "j1s"), a = (w, f) => xW(j, w, f), t0 = SC.povShell.t0, tB = xHas(j, "shell") ? a("shell", .7) - .2 : 1e9, tC = a(xHas(j, "inside#2") ? "inside#2" : "inside", .82) - .15;
    xVis(s.A, t < Math.min(tB, tC)); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    eCam(s.camA, t, [[t0, 810, 480, 1.2], [Math.min(tB, tC), 840, 500, .92]]); s.pk.S.forEach((q, i) => tf(q.ball, `translate(${3 * Math.sin(t * 2 + i)} ${3 * Math.cos(t * 1.7 + i)})`));
    popAt(s.youL, 810, 260, t, t0 + .4, .9); showCard(s.card, t, a("pellet", .4) - .1, Math.min(tB, tC) - .1, 880);
    tf(s.sh, `translate(810 ${520}) scale(${Math.max(0, pop(t, tB)) * .95})`); s.sh.fuse(0); op(s.sh.spark, 0);
    s.labs.forEach((g, i) => { const w = [a("stars#2", .6), a("shell", .7) + .2, tB + 1.2, tB + 1.6, tB + 2]; popAt(g, g.x, g.y, t, w[i] + .1, .95); op(s.lines[i], ramp(t, w[i] + .1, w[i] + .3)); });
    const kc = ease(ramp(t, tC, tC + .6)); tf(s.youC, `translate(810 ${430}) scale(${lerp(.5, 1, kc)})`); popAt(s.sr, 810, 850, t, a("strontium", .5));
    s.dots.forEach((d, i) => { const k = ramp(t, a("metal", .5), a("metal", .5) + .5 + i * .05); tf(d.e, `translate(${810 + Math.cos(d.a + t * .4) * d.r} ${430 + Math.sin(d.a + t * .4) * d.r}) scale(${k})`); });
    popAt(s.tag, 810, 70, t, t0 - .2); op(s.tag, t < tB || t >= tC ? 1 : 0); };
  return s; })();

/* ======================================================================================================================
   3. povLaunch (j2 silent, j3): OUTSIDE: a tube cut open on the pontoon, the shell in it, the lift charge below; nobody near -> on "Whoosh"
   the lift charge burns (a warm orange glow) and the shell leaves the tube -> FIRST PERSON: the tube's walls rush past -> OUT over the bay:
   the city lights shrink far below, speed lines: "chemical potential energy → kinetic energy". */
S.povLaunch = (() => { const s = scene("povLaunch", "#0a0f33", "#2a1a6e"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); eBg(s.camA, "#0a0f33", "#3c1f7a"); el("rect", {x: -700, y: 900, width: 3300, height: 500, fill: "#1b2a6b"}, s.camA);
  s.tube = nG(s.camA); el("rect", xA({x: -150, y: -620, width: 300, height: 640, rx: 12, fill: "#6c757d", "stroke-width": 9}), s.tube); el("rect", {x: -116, y: -620, width: 232, height: 610, fill: "#2b2d42"}, s.tube); tf(s.tube, "translate(810 900)");
  s.shA = fShell(s.camA, 100); s.glowA = el("ellipse", {rx: 160, ry: 90, fill: "#ff9f1c", opacity: 0, filter: "url(#blur)"}, s.camA); s.lift = g19Label(s.A, "lift charge", "#e85d04", 44); s.away = g19Label(s.A, "launched from far away: nobody near", "#2d6a4f", 36);
  s.whoosh = xWord(s.A, "WHOOSH!", "#ffd166", 120);
  s.B = nG(st); xBg(s.B, "#212529"); s.tin = fTubeIn(s.B); s.sky = el("circle", {cx: 810, cy: 480, r: 60, fill: "#3c1f7a"}, s.B);
  s.C = nG(st); eBg(s.C, "#0a0f33", "#3c1f7a"); s.tintC = eTint(s.C, "#5a4fb0", "#9d8fd0"); s.down = nG(s.C); const by = eBay(s.down, {yP: 2000, sd: 21, noSky: true}); s.downW = by.water; s.spd = []; for (let i = 0; i < 14; i++) s.spd.push(el("path", {stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round", opacity: .5}, s.C));
  s.shC = fShell(s.C, 70); s.youC = xYouTag(s.C, "you're in here!"); s.fast = xWord(s.C, "FAST!", "#ffd166", 90);
  s.e1 = chip(s.C, "chemical potential energy", "#7b2cbf", {fs: 40}); s.e2 = chip(s.C, "kinetic energy", "#0077b6", {fs: 40}); s.ar = arrowG(s.C, "#ffd166");
  s.tag = pTag(st);
  s.run = t => { const j3 = xSeg("j3"), a = (w, f) => xW("j3", w, f), t0 = SC.povLaunch.t0, tW = j3 ? j3.t0 + .08 : pT0("j2") + 1.1   /* FIX: Heart no longer says "Whoosh!"; the launch sound opens j3 */, tB = tW + .5, tC = tW + 1.3;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    eCam(s.camA, t, [[t0, 810, 600, 1.1], [tW, 810, 560, 1], [tB, 810, 300, 1]]); const up = ease(ramp(t, tW, tB));
    tf(s.shA, `translate(810 ${790 - 900 * up})`); s.shA.fuse(.05); op(s.shA.spark, 0); tf(s.glowA, "translate(810 860)"); op(s.glowA, .7 * on(t, tW - .15, tW + .6, .15));
    popAt(s.lift, 1180, 780, t, t0 + .3); popAt(s.away, 810, 120, t, t0 + .6); xWordRun(s.whoosh, 1260, 360, t, tW, 1);
    s.tin.run((t - tB) * 1.6); set(s.sky, "r", 60 + 900 * ease(ramp(t, tB, tC)));
    const kc = ramp(t, tC, tC + 6); tf(s.down, `translate(810 ${1000 + 260 * kc}) scale(${lerp(.9, .35, ease(kc))}) translate(-810 -700)`); s.downW.run(t);
    s.spd.forEach((e, i) => { const x = (i * 137) % 1900 - 150, y = ((i * 97 + (t - tC) * 1400) % 1300) - 150; set(e, "d", `M${x} ${y} L${x} ${y + 120}`); });
    const tz = j3 ? a("fast", .7) - .3 : 1e9; op(s.tintC, ease(ramp(t, j3 ? a("chemical", .4) - .3 : 1e9, j3 ? a("chemical", .4) + .5 : 1e9))); tf(s.shC, `translate(${810 + 20 * Math.sin(t * 3)} 460) rotate(${t * 40}) scale(${1 + 1.6 * ease(ramp(t, tz, tz + .6))})`); popAt(s.youC, 810, 330, t, tC + .2, .8);
    if (j3) { popAt(s.e1, 450, 190, t, a("chemical", .4)); popAt(s.ar, 820, 190, t, a("kinetic", .6) - .2, .8); popAt(s.e2, 1120, 190, t, a("kinetic", .6)); xWordRun(s.fast, 1350, 520, t, a("fast", .9), 1.6); }
    else { op(s.e1, 0); op(s.e2, 0); op(s.ar, 0); op(s.fast, 0); }
    popAt(s.tag, 810, 70, t, t0 - .2); op(s.tag, t >= tB ? 1 : 0); };
  return s; })();

/* ======================================================================================================================
   4. povFuse (j4 silent, j5): INSIDE THE SHELL (cut open): the slow fuse burns down from the top, a little timer beside it -> on "High"
   OUTSIDE: the shell high over the bay, the city tiny below -> on "reaches" back inside: the fuse reaches the bursting charge. */
S.povFuse = (() => { const s = scene("povFuse", "#e0fbfc", "#a8dadc"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); eBg(s.camA, "#e0fbfc", "#a8dadc"); s.sh = fShell(s.camA, 330); tf(s.sh, "translate(760 520)"); s.youA = xYouTag(s.camA, "you"); s.fl = g19Label(s.A, "slow fuse: like a timer", "#e85d04", 46);
  s.clk = nG(s.A); el("circle", xA({r: 110, fill: "#fff", "stroke-width": 8}), s.clk); for (let i = 0; i < 12; i++) el("path", {d: `M0 -92 V-78`, stroke: INK, "stroke-width": 5, transform: `rotate(${i * 30})`}, s.clk);
  s.hand = el("path", {d: "M0 0 V-80", stroke: "#e63946", "stroke-width": 9, "stroke-linecap": "round"}, s.clk); el("circle", {r: 12, fill: INK}, s.clk);
  s.bc = g19Label(s.A, "the bursting charge, in the middle", "#3a0ca3", 44); s.glow = el("circle", {cx: 760, cy: 520, r: 120, fill: "#ff9f1c", opacity: 0, filter: "url(#blur)"}, s.camA);
  s.B = nG(st); s.camB = nG(s.B); s.bay = eBay(s.camB, {yP: 2000, sd: 31, h: .7}); s.shB = fShell(s.camB, 46); s.hi = g19Label(s.B, "high above the bay", "#3a0ca3", 46);
  s.tag = pTag(st);
  s.run = t => { const a = (w, f) => xW("j5", w, f), t0 = SC.povFuse.t0, t1 = SC.povFuse.t1, tB = a("high", .25) - .1, tC = a("reaches", .55) - .2;
    xVis(s.A, t < tB || t >= tC); xVis(s.B, xIn(t, tB, tC));
    const k = t < tC ? .62 * ramp(t, t0, tC) : lerp(.62, 1, ease(ramp(t, tC, tC + 1.2))); s.sh.fuse(k);
    eCam(s.camA, t, [[t0, 760, 300, 1.25], [tB, 760, 420, 1.05], [tC, 760, 520, 1], [t1, 760, 520, 1.12]]); tf(s.youA, "translate(1000 240) scale(.7)");
    popAt(s.fl, 330, 200, t, a("fuse", .3)); op(s.fl, t < tB ? 1 : 0); popAt(s.clk, 1380, 500, t, a("timer", .4), .9); op(s.clk, t < tB ? 1 : 0); tf(s.hand, `rotate(${(t - t0) * 60})`);
    popAt(s.bc, 1220, 800, t, a("bursting", .8)); op(s.glow, .5 * ramp(t, tC + 1, tC + 1.6));
    eCam(s.camB, t, [[tB, 810, 420, 1.3], [tC, 810, 520, .9]]); s.bay.water.run(t); tf(s.shB, `translate(810 ${200 + 10 * Math.sin(t * 2)})`); s.shB.fuse(k); popAt(s.hi, 810, 900, t, a("bay", .6));
    popAt(s.tag, 810, 70, t, t0 - .2); };
  return s; })();

/* ======================================================================================================================
   5. povBurst (j6, silent): FIRST PERSON: the bursting charge fires: a warm orange glow opens over half a second (never white) and the
   stars fly outward all round; you fly out too (the camera with you). */
S.povBurst = (() => { const s = scene("povBurst", "#2b1d0e", "#5c3d2e"), st = xWhole(s);
  eBg(st, "#14213d", "#3c1f7a"); s.glow = el("circle", {cx: 810, cy: 480, r: 500, fill: xGrad([[0, "#ffb347", 1], [.6, "#ff7b00", .6], [1, "#ff7b00", 0]], "radialGradient"), opacity: 0}, st);
  s.S = []; seed = 77; for (let i = 0; i < 36; i++) { const q = fStar(st, 46 + rnd() * 30, {sd: i}); q.a = rnd() * 6.28; q.v = 500 + rnd() * 700; s.S.push(q); }
  s.you = fStar(st, 140, {you: true, sd: 2}); s.word = xWord(st, "BURST!", "#ffd166", 130);
  s.tag = pTag(st);
  s.run = t => { const t0 = SC.povBurst.t0, u = t - t0 - .3, k = 1 - Math.pow(1 - clamp(u / .5), 3);
    op(s.glow, .55 * ease(clamp(u / .5)) * (1 - .4 * ramp(u, .8, 1.7))); set(s.glow, "r", 200 + 700 * k);
    s.S.forEach(q => { const d = u < 0 ? 0 : q.v * (1 - Math.exp(-u * 1.6)); tf(q, `translate(${810 + Math.cos(q.a) * (60 + d)} ${480 + Math.sin(q.a) * (60 + d)})`); q.glow(FW.orange, ramp(u, .2, .8) * .6); });
    tf(s.you, `translate(${810 - 140 * k} ${480 + 90 * k}) scale(${1 + .3 * k})`); s.you.glow(FW.orange, ramp(u, .3, 1) * .5);
    xWordRun(s.word, 1250, 250, t, t0 + .4, 1.3); popAt(s.tag, 810, 70, t, t0 - .2); };
  return s; })();

/* ======================================================================================================================
   6. povGlow (j7): FIRST PERSON: you fly through the night, burning: dull -> warm -> very hot -> RED, a soft red trail behind you; other stars
   far around glow green, blue and yellow; a thermometer rises -> on "strontium" the card "STRONTIUM → RED". */
S.povGlow = (() => { const s = scene("povGlow", "#0a0f33", "#2a1a6e"), st = xWhole(s);
  s.cam = nG(st); s.sky = fNight(s.cam, 41, {n: 90}); s.tH = eTint(s.cam, "#8a3b12", "#c8641e"); s.tR = eTint(s.cam, "#6e0f2a", "#b0203f"); s.tr = el("path", {fill: "none", stroke: FW.red, "stroke-width": 90, "stroke-linecap": "round", opacity: 0, filter: "url(#blur)"}, s.cam);
  s.far = [[FW.green, 260, 230], [FW.blue, 1400, 200], [FW.yellow, 1450, 760], [FW.green, 200, 800], [FW.blue, 560, 120]].map(([c, x, y], i) => { const q = fStar(s.cam, 66, {sd: 60 + i}); q.c = c; q.x = x; q.y = y; return q; });
  s.you = fStar(s.cam, 170, {you: true, sd: 2}); s.th = fThermo(st, 360); s.card = povCard(st, "STRONTIUM → RED");
  s.hot = xWord(st, "very, very hot!", "#ff9f1c", 70); s.red = xWord(st, "RED!", FW.red, 140);
  s.tag = pTag(st);
  s.run = t => { const a = (w, f) => xW("j7", w, f), t0 = SC.povGlow.t0, t1 = SC.povGlow.t1, tb = a("burn", .3), th = a("hot", .4), tr = a("red", .4);
    eCam(s.cam, t, [[t0, 810, 480, 1.15], [tr, 830, 470, 1], [t1, 860, 450, 1.1]]); const x = 810 + 30 * Math.sin(t * 1.3), y = 480 + 20 * Math.cos(t * 1.7);
    tf(s.you, `translate(${x} ${y})`); const kw = ramp(t, tb, tb + .8), kh = ramp(t, th, th + .8), kr = ease(ramp(t, tr - .2, tr + .4)); op(s.tH, .6 * kh * (1 - kr)); op(s.tR, .6 * kr);
    s.you.glow(kr > 0 ? mix("#ff9f1c", FW.red, kr) : "#ff9f1c", Math.max(.35 * kw, .75 * kh, kr)); set(s.tr, "d", `M${x - 60} ${y + 60} Q${x - 300} ${y + 260} ${x - 700} ${y + 360}`); op(s.tr, .45 * Math.max(.5 * kh, kr));
    set(s.tr, "stroke", kr > .5 ? FW.red : "#ff9f1c");
    s.far.forEach((q, i) => { tf(q, `translate(${q.x + 40 * Math.sin(t * .8 + i)} ${q.y + 30 * Math.cos(t + i)})`); q.glow(q.c, ramp(t, t0 + .5 + i * .3, t0 + 1 + i * .3)); });
    tf(s.th, `translate(1600 ${880}) scale(${.8 * Math.max(0, pop(t, th - .4))})`); s.th.k(lerp(.2, .95, ease(ramp(t, tb, th + .6))));
    xWordRun(s.hot, SHORT ? 810 : 400, SHORT ? 760 : 880, t, th, 1.8, -4);   /* FIX: inside the Short frame */ xWordRun(s.red, 1240, 260, t, tr, 2.2); showCard(s.card, t, a("strontium", .5), 1e9, 880);
    popAt(s.tag, 810, 70, t, t0 - .2); };
  return s; })();

/* ======================================================================================================================
   7. povAtom (j8; and cols in Short 1): "EXTRA" card; the camera dives into you: tiny particles (atoms) in rows -> on "hot" heat arrows come
   IN and the particles jiggle -> on "light" red light rays go OUT -> on "red" they all glow red. Short 1, cols: four particles in a row,
   names in the row above, colours in the row below, each on Heart's word (rule 10). */
S.povAtom = (() => { const s = scene("povAtom", "#2b1d0e", "#5c3d2e"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); eBg(s.camA, "#3c1f2f", "#6a2c3f"); s.tA = eTint(s.camA, "#c0394f", "#e8798a"); s.P = []; for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { const q = fParticle(s.camA, 78, "#d8a7b1"); q.x = 410 + i * 200; q.y = 230 + j * 190; s.P.push(q); }
  s.heat = [200, 160, 20, -20].map(a => fWiggle(s.camA, a, 240)); s.rays = [-30, 30, 150, 210, 90, -90].map(a => fRay(s.camA, a, 300, FW.red));
  s.lP = g19Label(s.A, "tiny particles called atoms", INK, 46); s.lIn = g19Label(s.A, "take in energy (heat)", "#e85d04", 42); s.lOut = g19Label(s.A, "give it out as light", FW.red, 42);
  s.ex = povCard(st, "EXTRA: not in the primary textbook"); s.red = xWord(s.A, "RED!", FW.red, 130);
  s.B = nG(st); eBg(s.B, "#1b1b3a", "#3c1f7a"); const M = [["strontium", "red", FW.red], ["barium", "green", FW.green], ["copper", "blue", FW.blue], ["sodium", "yellow", FW.yellow]];
  s.cols = M.map(([m, c, col], i) => { const g = nG(s.B); g.p = fParticle(g, 110, col); g.m = g19Label(g, m, INK, 44); tf(g.m, "translate(0 -200)"); g.c = xT(g, 0, 230, c, 70, col); g.w = m; return g; });
  s.lB = xT(s.B, 0, 0, "metal", 40, "#ced4da"); s.lB2 = xT(s.B, 0, 0, "colour", 40, "#ced4da");
  s.tag = pTag(st);
  s.run = t => { const a = (w, f) => xW("j8", w, f), t0 = SC.povAtom.t0, cs = xSeg("cols"), tB = cs ? cs.t0 - .1 : 1e9, ti = a("hot", .4), tl = a("light", .3), tr = a("red", .5); op(s.tA, .8 * ease(ramp(t, tl, tl + .6)));
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    eCam(s.camA, t, [[t0, 810, 480, 2.6], [a("particles", .4) - .3, 810, 480, 2.6], [a("particles", .4) + .5, 810, 480, 1], [ti, 810, 480, 1], [ti + .8, 810, 480, 1.35], [tr, 810, 480, 1.35], [tr + 1.5, 810, 480, 1]]);
    const jig = 10 * ramp(t, ti, ti + .5); s.P.forEach((q, i) => { tf(q, `translate(${q.x + jig * Math.sin(t * 17 + i * 2)} ${q.y + jig * Math.cos(t * 15 + i)})`); op(q.glow, .55 * ease(ramp(t, tr - .3, tr + .3)));
      if (t > tl) set(q.glow, "fill", FW.red); });
    s.heat.forEach((h, i) => { tf(h, `translate(810 480) rotate(${[200, 160, 20, -20][i]}) translate(${-50 + 40 * ((t * 1.2 + i * .25) % 1)} 0)`); op(h, on(t, ti + i * .1, tl + .6, .3)); });
    s.rays.forEach((r, i) => { const k = ease(ramp(t, tl + i * .08, tl + .4 + i * .08)); tf(r, `translate(810 480) rotate(${[-30, 30, 150, 210, 90, -90][i]}) scale(${k} 1)`); op(r, k > 0 ? 1 : 0); });
    popAt(s.lP, 810, 820, t, a("atoms", .4)); op(s.lP, t < ti ? 1 : 0); popAt(s.lIn, 400, 820, t, a("take", .5)); popAt(s.lOut, 1220, 820, t, tl);
    showCard(s.ex, t, a("extra", .3) - .1, a("atoms", .4) + 2, 120); xWordRun(s.red, 810, 160, t, tr, 2.5);
    s.cols.forEach((g, i) => { const w = cs ? xW("cols", g.w, .2 + i * .2) : 1e9; tf(g, SHORT ? `translate(${810 + (i % 2 ? 300 : -300)} ${i < 2 ? 200 : 860})` : `translate(${330 + i * 380} 480)`); popAt(g.p, 4 * Math.sin(t * 9 + i * 2), 4 * Math.cos(t * 7.5 + i), t, w - .2);   /* FIX: the hot atoms jiggle */ popAt(g.m, 0, -200, t, w - .2, .95);
      const cw = cs ? xW("cols", ["red", "green", "blue", "yellow"][i], .3 + i * .2) : 1e9; popAt(g.c, 0, SHORT ? 20 : 230, t, cw); op(g.p.glow, .7 * ramp(t, cw, cw + .3)); });
    popAt(s.tag, 810, 70, t, t0 - .2); op(s.tag, (t < a("extra", .3) - .1 || t > a("atoms", .4) + 2.2) && t < tB ? 1 : 0); op(s.lB, 0); op(s.lB2, 0); };
  return s; })();

/* ======================================================================================================================
   8. povWide (j9 silent; Short 1 watch): OUTSIDE: your red flower opens over the bay; tiny crowds on the far promenade, their faces lit red.
   In Short 1: "▶ Watch the full episode". */
S.povWide = (() => { const s = scene("povWide", "#0a0f33", "#2a1a6e"), st = xWhole(s);
  s.cam = nG(st); s.bay = eBay(s.cam, {yP: 2000, sd: 51, pontoon: 820}); s.fb = fBurst(s.cam, FW.red, 300, {n: 32}); s.b2 = fBurst(s.cam, FW.green, 170); s.b3 = fBurst(s.cam, FW.yellow, 150);
  s.you = xYouTag(s.cam, "you're one of these!"); s.w = chip(st, "▶ Watch the full episode", "#f72585", {fs: 56}); s.ep = chip(st, "TheOneApp, Explored · EP 29", "#3a0ca3", {fs: 44});
  s.run = t => { const t0 = SC.povWide.t0, t1 = SC.povWide.t1, sw = xSeg("watch"); eCam(s.cam, t, [[t0, 810, 380, 1.3], [t0 + 1.6, 810, 460, 1], [t1, 810, 460, .95]]);
    const k = s.fb.run(t, 810, 260, t0 - .25, {noTrail: true}); s.bay.water.run(t, FW.red, k); s.bay.far.lit(FW.red, k);
    if (sw) { s.b2.run(t, 330, 300, fEvery(t, t0 + 1.4, 2.2)); s.b3.run(t, 1300, 240, fEvery(t, t0 + 2.2, 2.2)); }
    popAt(s.you, 1210, 560, t, t0 + .3, .8); popAt(s.w, 810, 840, t, sw ? sw.t0 : 1e9); popAt(s.ep, 810, 950, t, sw ? sw.t0 + .4 : 1e9); };
  return s; })();

/* ======================================================================================================================
   9. povEnergy (j10): the burst over the bay; at the top "chemical potential energy", arrows down to a row of energy forms: light, heat,
   sound, kinetic (rule 10: one row, energy only); "BANG!" a soft word far away -> on "flying" FIRST PERSON: you fly, speed lines: kinetic. */
S.povEnergy = (() => { const s = scene("povEnergy", "#0a0f33", "#2a1a6e"), st = xWhole(s);
  s.A = nG(st); s.cam = nG(s.A); s.bay = eBay(s.cam, {yP: 2000, sd: 61}); s.fb = fBurst(s.cam, FW.red, 220);
  s.src = chip(s.A, "chemical potential energy", "#7b2cbf", {fs: 46}); const E = [["💡", "light energy", "#e63946"], ["🔥", "heat energy", "#e85d04"], ["🔊", "sound energy", "#0077b6"], ["🏃", "kinetic energy", "#2d6a4f"]];
  s.en = E.map(([e, n, c]) => { const g = nG(s.A); el("rect", xA({x: -170, y: -65, width: 340, height: 130, rx: 28, fill: "#fff", "stroke-width": 7}), g); emo(g, -112, 0, 60, e); xT(g, 42, 14, n, 36, c, {class: ""}); return g; });
  s.ars = [0, 1, 2, 3].map(() => el("path", {stroke: "#ffd166", "stroke-width": 10, "stroke-linecap": "round", fill: "none", opacity: 0}, s.A));
  s.bang = xWord(s.A, "BANG!", "#ffb4a2", 110);
  s.B = nG(st); eBg(s.B, "#0a0f33", "#3c1f7a"); s.spd = []; for (let i = 0; i < 18; i++) s.spd.push(el("path", {stroke: "#fff", "stroke-width": 6, "stroke-linecap": "round", opacity: .45}, s.B));
  s.youB = fStar(s.B, 160, {you: true, sd: 2}); s.trB = el("path", {fill: "none", stroke: FW.red, "stroke-width": 80, "stroke-linecap": "round", opacity: .45, filter: "url(#blur)"}, s.B); s.kin = chip(s.B, "🏃 kinetic energy: you're flying!", "#2d6a4f", {fs: 48});
  s.tag = pTag(st);
  s.run = t => { const a = (w, f) => xW("j10", w, f), t0 = SC.povEnergy.t0, tB = a("flying", .3) - .15;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    eCam(s.cam, t, [[t0, 810, 380, 1.2], [a("light", .3), 810, 480, 1]]); const k = s.fb.run(t, 810, 300, fEvery(t, t0 + .2, 2.4)); s.bay.water.run(t, FW.red, k);
    popAt(s.src, 810, 110, t, a("chemical", .4)); const W = ["light", "heat", "sound", "kinetic"];
    s.en.forEach((g, i) => { const w = a(W[i], .4 + i * .1); popAt(g, 240 + i * 380, 640, t, w); const kk = ease(ramp(t, w - .3, w));
      set(s.ars[i], "d", `M810 160 Q${lerp(810, 240 + i * 380, .5)} 380 ${lerp(810, 240 + i * 380, kk)} ${lerp(160, 560, kk)}`); op(s.ars[i], kk > 0 ? .8 : 0); });
    xWordRun(s.bang, 1400, 360, t, a("energy#4", .5) + .8, 1.4);   /* FIX: on the fw_boom_near sound (Heart no longer says "BANG!") */
    s.spd.forEach((e, i) => { const y = (i * 61) % 1100 - 60, x = 1800 - (((i * 173) + (t - tB) * 1500) % 2100); set(e, "d", `M${x} ${y} L${x + 160} ${y}`); });
    const yy = 480 + 15 * Math.sin(t * 2); tf(s.youB, `translate(700 ${yy})`); s.youB.glow(FW.red, 1); set(s.trB, "d", `M640 ${yy} L120 ${yy + 40}`); popAt(s.kin, 810, 860, t, tB + .2);
    popAt(s.tag, 810, 70, t, t0 - .2); op(s.tag, t >= tB ? 1 : 0); };
  return s; })();

/* ======================================================================================================================
   10. povRace (j11, j12): you high over the bay, glowing red; the promenade far away at the bottom right. On "zooms" your red light
   reaches the people in a blink (their faces turn red); on "bang" a grey sound ring sets off, slowly. j12 (silent, 3.4 s): a new flash at
   its start; RIDE THE RING: the counter 1, 2, 3 in real seconds; the ring reaches the people at 3.0 s: a soft BOOM. */
S.povRace = (() => { const s = scene("povRace", "#0a0f33", "#2a1a6e"), st = xWhole(s);
  s.cam = nG(st); s.sky = fNight(s.cam, 71); s.tL = eTint(s.cam, "#7a3b6e", "#c06c84"); s.tS = eTint(s.cam, "#2e3a66", "#46557f"); el("rect", {x: -700, y: 640, width: 3300, height: 900, fill: "#1b2a6b"}, s.cam); s.city = fSkyline(s.cam, 1100, 2400, {sd: 72, h: .7}); tf(s.city, "translate(0 760)");
  el("rect", {x: 1080, y: 760, width: 1600, height: 400, fill: "#4a4e69"}, s.cam); s.crowd = fCrowd(s.cam, 1150, 1900, 1.6, 73); tf(s.crowd, "translate(0 880)");
  s.you = fStar(s.cam, 70, {you: true, sd: 2}); s.beam = el("path", {stroke: "#ff8fa3", "stroke-width": 16, "stroke-linecap": "round", opacity: 0}, s.cam); s.ring = fRing(s.cam);
  s.lL = chip(st, "⚡ light: almost at once", "#e63946", {fs: 44}); s.lS = chip(st, "🐌 sound: much, much slower", "#6c757d", {fs: 44});
  s.cnt = [1, 2, 3].map(n => fCount(st, n)); s.boom = xWord(st, "BOOM!", "#ffb4a2", 120); s.ride = xYouTag(st, "ride the sound!");
  s.tag = pTag(st);
  s.run = t => { const a = (w, f) => xW("j11", w, f), j12 = xSeg("j12"), t0 = SC.povRace.t0, tz = a("zooms", .3), tb = a("bang", .35), T = j12 ? j12.t0 : 1e9;
    const X0 = 300, Y0 = 200, X1 = 1500, Y1 = 820, D = Math.hypot(X1 - X0, Y1 - Y0);
    // the camera: wide while Heart talks; in j12 it rides the ring's front toward the people
    const kr = clamp((t - T) / 3); const fx = lerp(X0, X1, kr), fy = lerp(Y0, Y1, kr);
    if (t < T) eCam(s.cam, t, [[t0, 500, 380, 1.3], [tz, 810, 480, 1], [tb + 2, 860, 500, 1.05]]); else tf(s.cam, `translate(810 480) scale(${lerp(1.05, 1.4, ease(clamp((t - T) / .6)))}) translate(${-lerp(860, fx, ease(clamp((t - T) / .6)))} ${-lerp(500, fy, ease(clamp((t - T) / .6)))})`);
    tf(s.you, `translate(${X0} ${Y0})`); s.you.glow(FW.red, 1); op(s.tL, .7 * on(t, tz + .1, tb - .1, .5)); op(s.tS, .7 * ramp(t, tb - .1, tb + .5));
    const bl = t < T ? ramp(t, tz, tz + .15) : ramp(t, T, T + .1), bt = t < T ? tz : T; set(s.beam, "d", `M${X0} ${Y0} L${lerp(X0, X1, bl)} ${lerp(Y0, Y1 - 40, bl)}`); op(s.beam, on(t, bt, bt + 1.4, .1) * .9);
    s.crowd.lit(FW.red, Math.max(on(t, tz + .15, T - .2, .3), on(t, T + .1, T + 4, .3)));
    if (t < T) { const r = 20 + (t - tb) * 90; s.ring.at(X0, Y0, Math.max(1, r), t > tb ? 1 : 0, .8); } else { const r = D * kr; s.ring.at(X0, Y0, Math.max(1, r), t < T + 3.2 ? 1 : 1 - ramp(t, T + 3.2, T + 3.4), .8); }
    popAt(s.lL, 960, 330, t, tz + .2); op(s.lL, t < T ? 1 : 0); popAt(s.lS, 560, 620, t, a("slower", .5)); op(s.lS, t < T ? 1 : 0);
    s.cnt.forEach((g, i) => { popAt(g, 520 + i * 290, 160, t, T + 1 + i, .9); op(g, t >= T + 1 + i - .02 && t < T + 4 ? 1 : 0); });
    xWordRun(s.boom, 1180, 420, t, T + 3, 1.2); popAt(s.ride, 810, 900, t, T + .15, .8); op(s.ride, xIn(t, T + .1, T + 3) ? 1 : 0);
    popAt(s.tag, 810, 70, t, t0 - .2); op(s.tag, t < T ? 1 : 0); };
  return s; })();

/* ======================================================================================================================
   11. bayRace (j13): a side view across the bay with a scale: the firework high on the left, the people 1 km away on the right.
   "at once": the light arrives in a blink -> "three seconds": the sound ring crosses in 3 s while a timer counts 0 -> 3 s; the card
   "SOUND: about 3 seconds for 1 km" -> "Flash first, then bang!". Rows: one kind each. */
S.bayRace = (() => { const s = scene("bayRace", "#3a4a8c", "#7b6cb0"), st = xWhole(s);
  s.cam = nG(st); eBg(s.cam, "#2b3a7a", "#8e7cc3"); s.tint = eTint(s.cam, "#9d8fd0", "#e3d9ff"); el("rect", {x: -700, y: 720, width: 3300, height: 700, fill: "#264b8c"}, s.cam); for (let i = 0; i < 10; i++) el("path", {d: `M${-100 + i * 200} ${780 + (i % 3) * 50} q20 -10 40 0 t40 0`, fill: "none", stroke: "#a8dadc", "stroke-width": 4, opacity: .5}, s.cam);
  el("rect", {x: 1330, y: 700, width: 900, height: 700, fill: "#4a4e69"}, s.cam); s.pp = fCrowd(s.cam, 1380, 1760, 2.2, 81); tf(s.pp, "translate(0 760)");
  s.pon = fPontoon(s.cam, 300, {n: 4}); tf(s.pon, "translate(260 730) scale(.7)"); s.fb = fBurst(s.cam, FW.red, 150);
  s.ruler = nG(s.cam); el("path", {d: "M260 860 H1500", stroke: "#fff", "stroke-width": 8}, s.ruler); el("path", {d: "M260 830 V890 M1500 830 V890", stroke: "#fff", "stroke-width": 8}, s.ruler); s.km = xT(s.ruler, 880, 840, "about 1 km", SHORT ? 84 : 52, "#fff");
  s.beam = el("path", {stroke: "#ff8fa3", "stroke-width": 14, "stroke-linecap": "round", opacity: 0}, s.cam); s.ring = fRing(s.cam, "#e9ecef");
  s.l1 = chip(st, "⚡ light: at once", "#e63946", {fs: SHORT ? 84 : 46});   /* FIX: Short text at least 36 px */ s.clk = nG(st); el("rect", xA({x: -150, y: -70, width: 300, height: 140, rx: 30, fill: "#fff", "stroke-width": 7}), s.clk); s.ct = xT(s.clk, 0, 22, "0 s", 70, INK, {class: ""});
  s.card = povCard(st, "SOUND: about 3 seconds for 1 km"); s.ff = chip(st, "⚡ Flash first, then 🔊 bang!", "#f72585", {fs: SHORT ? 84 : 56});
  s.boom = xWord(st, "boom", "#ffb4a2", 90);
  s.run = t => { const a = (w, f) => xW("j13", w, f), t0 = SC.bayRace.t0, t1 = SC.bayRace.t1, tf0 = t0 + .3, ts = a("takes", .3), tF = a("flash", .3);
    const to = a("once", .4); op(s.tint, on(t, ts - .2, tF - .1, .4) * .9); eCam(s.cam, t, [[t0, 520, 400, 1.35], [to - .3, 520, 400, 1.35], [to + .5, 810, 480, 1], [ts, 810, 480, 1], [ts + 3, 1050, 580, 1.3], [tF - .2, 1050, 580, 1.3], [tF + .6, 810, 480, 1]]);
    const k = s.fb.run(t, 260, 230, fEvery(t, tf0, 4), {noTrail: true}); s.pp.lit(FW.red, k);
    const bl = ramp(t, tf0, tf0 + .12); set(s.beam, "d", `M260 230 L${lerp(260, 1560, bl)} ${lerp(230, 680, bl)}`); op(s.beam, on(t, tf0, tf0 + 1.3, .1) * .9);
    const kr = clamp((t - ts) / 3); s.ring.at(260, 230, 20 + 1380 * kr, t > ts ? 1 - ramp(t, ts + 3.1, ts + 3.4) : 0, .45);
    popAt(s.l1, 1000, 330, t, a("once", .4)); popAt(s.clk, 810, 450, t, ts - .1, .9); op(s.clk, on(t, ts - .1, tF - .1)); s.ct.textContent = `${Math.min(3, Math.floor(Math.max(0, t - ts)))} s`;
    xWordRun(s.boom, SHORT ? 1280 : 1600, 520, t, ts + 3, 1.2);   /* FIX: inside the Short frame */ if (SHORT) op(s.card, 0); else showCard(s.card, t, a("three", .5), tF - .1, 120);   /* FIX: in the Short the big SOUND pill already says this; the small card sat cut off at the left */ popAt(s.ff, 810, 450, t, tF); };
  return s; })();

/* ======================================================================================================================
   12. povPop (j14, silent): POP! The camera pulls back from your red flower to the promenade: the pupil with a grown-up, and Pip, Momo
   and Basil watching from the rail (back views). */
S.povPop = (() => { const s = scene("povPop", "#0a0f33", "#2a1a6e"), st = xWhole(s);
  s.cam = nG(st); s.bay = eBay(s.cam, {pontoon: 1250, sd: 91}); s.fb = fBurst(s.cam, FW.red, 210); s.adult = fAdult(s.cam); s.kid = xKidN(s.cam);
  s.bud = ["pip", "momo", "basil"].map(w => xBud(s.cam, w)); s.pop = xWord(st, "POP!", "#ffd166", 150);
  s.run = t => { const t0 = SC.povPop.t0, k = ease(ramp(t, t0, t0 + 1.2)); tf(s.cam, `translate(810 480) scale(${lerp(3.2, 1, k)}) translate(${-lerp(820, 810, k)} ${-lerp(250, 480, k)})`);
    const kb = s.fb.run(t, 820, 250, t0 - 1.2, {noTrail: true}); s.bay.water.run(t, FW.red, kb); s.bay.far.lit(FW.red, kb);
    tf(s.adult, "translate(220 1010)"); tf(s.kid, "translate(390 1010) scale(.74)"); xBodyLife(s.kid, t); s.bud.forEach((b, i) => xShow(b, [760, 1010, 1260][i], 1010, 300, "back", t));
    xWordRun(s.pop, 810, 300, t, t0 + .1, 1.2); };
  return s; })();
