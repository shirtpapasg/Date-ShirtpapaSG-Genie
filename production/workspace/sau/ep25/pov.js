/* ep25/pov.js: TheOneApp, Explored EP25, the BE THE THING journey. You are ONE HYDROGEN ATOM in the core of the Sun, our star: about
   15 million °C, squeezed on every side. Atoms crash so hard they join: in a few steps, four hydrogen atoms become one helium atom (fusion,
   an EXTRA idea). The helium is a tiny bit lighter; that tiny bit of mass becomes a lot of energy. You (the atom) STAY in the core: the
   camera switches to your energy, which bumps and bounces for many thousands of years (NASA: about 170,000 years, on a card), rides a
   rising bubble to the grainy surface, bursts out as sunlight, crosses 150 million km in about 8 minutes 20 seconds, and lands in
   Singapore (warm land and sea, a leaf, a rooftop solar panel). POP: back at the playground.
   Natural sound only, no music. Rule 3: the join glows warm gold over about a second (never a flash, never a white screen); no flames on
   the Sun. Rule 9: four hydrogen -> one helium in three quick steps; the atom never leaves the core; space distances are drawn "not to
   scale" and labelled. Every frame depends only on t. */

const pTag = p => xYouTag(p, "You: one hydrogen atom");
const pTagL = p => xYouTag(p, "You: a bit of light energy");
const pId = (a, b) => xSeg(a) ? a : b;                      // a Short can use a cut line with its own id (j1 -> j1s)
const pCoreBg = p => xBg(p, xGrad([[0, "#fffbe0"], [.45, "#ffd166"], [1, "#f48c06"]], "radialGradient", {cx: .5, cy: .5, r: .75}));
// a crowd of hydrogen atoms (and a few helium) in depth, rushing at the camera
const pCrowd = (p, n, sd, he = .15) => field(p, n, sd, (e, i) => { if (rnd() < he) sHe(e, 60); else sH(e, 70); }, .22);

/* ======================================================================================================================
   1. povDive (j0, silent): OUTSIDE: the Sun in space, calm and golden; the camera dives at it -> the Sun cut open: through the bubbling
   layer and the calm middle layer into the white-gold core (layers in NASA's proportions) -> inside the core: you, one red hydrogen atom
   with a yellow ring, among crowds of others. Tag "You: one hydrogen atom". */
S.povDive = (() => { const s = scene("povDive", "#10002b", "#240046"), st = xWhole(s);
  s.A = sG(st); s.camA = sG(s.A); eBg(s.camA, "#10002b", "#240046"); sStars(s.camA, 90, 5); s.sunA = sSun(s.camA, 260); tf(s.sunA, "translate(810 480)");
  s.B = sG(st); s.camB = sG(s.B); eBg(s.camB, "#10002b", "#240046"); sStars(s.camB, 60, 6); s.cut = sSunCut(s.camB, 420); tf(s.cut, "translate(810 480)");
  s.C = sG(st); pCoreBg(s.C); s.crowd = pCrowd(s.C, 30, 51); s.you = sH(s.C, 120, {you: true}); s.vig = vignette(s.C, "#ffb703", .5);
  s.tag = pTag(st);
  s.run = t => { const t0 = SC.povDive.t0, d = SC.povDive.t1 - t0, k = clamp((t - t0) / d);
    xVis(s.A, k < .34); xVis(s.B, xIn(k, .34, .74)); xVis(s.C, k >= .74);
    const ka = ease(k / .34); tf(s.camA, `translate(810 480) scale(${1 + 1.6 * ka * ka}) translate(-810 -480)`);
    const kb = ease((k - .34) / .4); s.cut.run(t, 1 - kb * 4); tf(s.camB, `translate(810 480) scale(${1 + 9 * kb * kb}) translate(${-810 - 30 * kb} ${-480 + 10 * kb})`);
    const kc = ease((k - .74) / .26); flyField(s.crowd, (t - t0) * .5, 900); tf(s.you, `translate(810 ${520 + 6 * Math.sin(t * 7)}) scale(${lerp(.3, 1, kc)})`); op(s.you.you, ramp(k, .85, .95));
    popAt(s.tag, 810, 70, t, t0 + d * .8); };
  return s; })();

/* ======================================================================================================================
   2. povCore (j1, j2 silent): FIRST PERSON in the core: you in the middle (yellow ring), atoms crowding in from every side, near ones big
   and fast -> on "our star" an inset: the Sun is a star (a calm golden disc with "our star") -> on "fifteen" the card "CORE · about 15
   million °C (27 million °F) · NASA" -> on "squeezed" the crowd closes in from every side (the camera pushes in) -> j2: atoms rush past and
   bump. */
S.povCore = (() => { const s = scene("povCore", "#ffd166", "#f48c06"), st = xWhole(s);
  s.A = sG(st); s.cam = sG(s.A); pCoreBg(s.cam); s.tint = eTint(s.cam, "#ffe8a3", "#f77f00"); s.crowd = pCrowd(s.cam, 38, 61);
  s.ring = [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const g = sG(s.cam); if (i % 3 === 2) sHe(g, 60); else sH(g, 72); g.a = i * Math.PI / 4 + .3; return g; });
  s.you = sH(s.cam, 110, {you: true}); s.youL = g19Label(s.cam, "you!", "#e85d04", 46); s.vig = vignette(s.A, "#ffb703", .45);
  s.star = sG(st); el("circle", xA({r: 190, fill: "#10002b", "stroke-width": 8}), s.star); sStars(s.star, 0); const ss = sSun(s.star, 95); tf(ss, "translate(0 -20)"); xT(s.star, 0, 130, "the Sun: our star", 34, "#fff");
  s.hot = SHORT ? eNote(st, ["CORE: about 15 million °C", "(27 million °F) · NASA"], "#d00000", 54) : povCard(st, "CORE · about 15 million °C (27 million °F) · NASA"); s.sq = chip(st, "squeezed on every side!", "#d00000", {fs: 50});
  s.tag = pTag(st);
  s.run = t => { const j = pId("j1", "j1s"), a = (w, f) => xW(j, w, f), t0 = SC.povCore.t0, s2 = xSeg("j2"), tq = xHas(j, "squeezed") ? a("squeezed", .85) : 1e9, t2 = s2 ? s2.t0 : 1e9;
    const sp = t < t2 ? .18 : .18 + .9 * ramp(t, t2, t2 + .4); flyField(s.crowd, (t - t0) * .18 + Math.max(0, t - t2) * .7, 950);
    const kq = ease(ramp(t, tq - .3, tq + .6)); s.ring.forEach((g, i) => { const r = lerp(620, 240, kq) + 12 * Math.sin(t * 5 + i); tf(g, `translate(${810 + r * Math.cos(g.a)} ${480 + r * .8 * Math.sin(g.a)}) scale(${1 + .2 * kq})`); op(g, ramp(t, tq - .4, tq)); });
    tf(s.you, `translate(${810 + 5 * Math.sin(t * 9)} ${480 + 5 * Math.cos(t * 8)})`); popAt(s.youL, 810, 300, t, t0 + .5); op(s.youL, 1 - ramp(t, tq - .5, tq - .2));
    eCam(s.cam, t, [[t0, 810, 480, 1], [a("star", .4), 810, 480, 1], [a("star", .4) + 1, 760, 470, 1.18], [tq - .3, 760, 470, 1.18], [tq + .6, 810, 480, 1.3], [t2, 810, 480, 1.3], [t2 + 1.4, 810, 480, .95]]);
    op(s.tint, ease(ramp(t, tq - .2, tq + .6)));
    const ts = xHas(j, "star") ? a("star", .4) : 1e9; popAt(s.star, SHORT ? 810 : 1230, SHORT ? 150 : 330, t, ts); op(s.star, on(t, ts, ts + 3.2, .25));
    if (SHORT) { popAt(s.hot, 810, 790, t, a("fifteen", .6)); op(s.hot, on(t, a("fifteen", .6), t2, .3)); } else showCard(s.hot, t, a("fifteen", .6), t2, 740); popAt(s.sq, 810, 140, t, tq); op(s.sq, on(t, tq, t2 + .2, .2));
    popAt(s.tag, 810, 70, t, t0 - .2); op(s.tag, 1 - on(t, tq, t2 + .2, .1)); };
  return s; })();

/* ======================================================================================================================
   3. povFuse (j3, j4 silent, j5): four hydrogen atoms (one is you) in the core; "hydrogen" under them. On "crash" step 1: you and one other
   crash and join (a pair: one turns blue) -> step 2: the other two join -> on "become" step 3: the two pairs join: ONE helium atom (two
   red, two blue); "helium" under it; card "EXTRA IDEA: not in the primary textbook" -> j4: a warm golden bloom spreads from the new
   helium over about a second (no flash) -> j5: the balance card: "4 hydrogen" / "1 helium", the helium pan a hair higher; on "mass" the
   missing sliver glows and turns to light; on "energy" "a lot of energy!". */
S.povFuse = (() => { const s = scene("povFuse", "#ffd166", "#f48c06"), st = xWhole(s);
  s.cam = sG(st); pCoreBg(s.cam); s.bg = pCrowd(s.cam, 22, 71, .3); op(s.bg.G, .45);
  s.bloom = sGlow(s.cam, 700, "#fff3b0", .95); s.bloom2 = sGlow(s.cam, 380, "#ffe066", 1);
  s.h = [0, 1, 2, 3].map(i => { const g = sG(s.cam); sH(g, 70, {you: i === 0}); return g; }); s.p = [0, 1].map(i => { const g = sG(s.cam); sPair(g, 70); return g; }); s.he = sHe(s.cam, 72);
  s.youRing = el("circle", {r: 130, fill: "none", stroke: xYou, "stroke-width": 15}, s.cam);
  s.steps = [1, 2, 3].map(i => chip(s.cam, `step ${i}`, "#7b2cbf", {fs: 40})); s.lH = g19Label(st, "hydrogen ×4", PROT, 50); s.lHe = g19Label(s.cam, "helium ×1", NEUT, 54);
  s.ex = chip(st, "EXTRA IDEA · not in the primary textbook", "#7b2cbf", {fs: 40}); s.fz = xWord(st, "FUSION!", "#fff3b0", 120);
  s.dim = el("rect", {x: -2000, y: -2000, width: 6000, height: 6000, fill: "#3a0ca3", opacity: 0}, st);   // a Short only: the balance on a deep purple, so the picture changes (hold rule)
  s.bal = sG(st); el("rect", xA({x: -560, y: -360, width: 1120, height: 760, rx: 40, fill: "#fffaf0", "stroke-width": 8, filter: "url(#sh)"}), s.bal); s.sc = sBalance(s.bal, .8); tf(s.sc, "translate(0 -150)");
  s.hair = g19Label(s.bal, "a tiny bit lighter", "#3a86ff", 40); s.sliv = sLight(s.bal, 18); s.lot = g19Label(s.bal, "→ a lot of energy!", "#e85d04", 52);
  s.tag = pTag(st);
  s.run = t => { const a = (w, f) => xW("j3", w, f), b = (w, f) => xW("j5", w, f), t0 = SC.povFuse.t0, s4 = xSeg("j4"), s5 = xSeg("j5");
    const T1 = a("crash", .15) + .3, T2 = a("steps", .3) + .1, T3 = a("become", .55) + .1, tex = a("extra", .9), t4 = s4 ? s4.t0 : T3 + 3, t5 = s5 ? s5.t0 - .2 : 1e9;
    flyField(s.bg, (t - t0) * .1, 900);
    const X = [[560, 360], [1060, 380], [600, 640], [1040, 620]], k1 = ease(ramp(t, T1 - .5, T1)), k2 = ease(ramp(t, T2 - .5, T2)), k3 = ease(ramp(t, T3 - .5, T3));
    const P1 = [lerp(560, 690, k3), lerp(370, 470, k3)], P2 = [lerp(1050, 930, k3), lerp(630, 490, k3)];
    // the four atoms drift (bumping), then meet in pairs
    s.h.forEach((g, i) => { const [x, y] = X[i], pr = i < 2 ? 0 : 1, kk = pr ? k2 : k1, tgt = pr ? [1050, 630] : [560, 370], side = i % 2 ? 1 : -1;
      const jx = 8 * Math.sin(t * 6 + i * 2), x1 = lerp(x, tgt[0] + side * 50, kk), y1 = lerp(y, tgt[1], kk);
      tf(g, `translate(${x1 + jx} ${y1 + 8 * Math.cos(t * 5 + i)})`); op(g, (pr ? t < T2 : t < T1) ? 1 : 0); });
    tf(s.p[0], `translate(${P1[0]} ${P1[1]})`); op(s.p[0], xIn(t, T1, T3) ? 1 : 0); tf(s.p[1], `translate(${P2[0]} ${P2[1]})`); op(s.p[1], xIn(t, T2, T3) ? 1 : 0);
    tf(s.he, `translate(810 480) scale(${t >= T3 ? 1 + .25 * Math.exp(-(t - T3) * 4) : 0})`);
    const yr = t < T1 ? [X[0][0] + 8 * Math.sin(t * 6), X[0][1] + 8 * Math.cos(t * 5)] : t < T3 ? P1 : [810, 480]; tf(s.youRing, `translate(${yr[0]} ${yr[1]}) scale(${t < T1 ? .78 : t < T3 ? 1.25 : 1.45})`);
    [T1, T2, T3].forEach((x, i) => { const pos = [[560, 270], [1050, 500], [810, 250]][i]; popAt(s.steps[i], pos[0], pos[1], t, x - .1); op(s.steps[i], on(t, x - .1, i === 0 ? T2 - .35 : i < 2 ? T3 : t4, .15)); /* fix 12 Dec: step 1 goes before the camera pans it off the frame */ });
    popAt(s.lH, 810, 790, t, a("four", .3)); op(s.lH, on(t, a("four", .3), T3, .2)); popAt(s.lHe, 1100, 480, t, a("helium", .65)); op(s.lHe, on(t, a("helium", .65), t5, .2));
    popAt(s.ex, 810, 720, t, tex); op(s.ex, on(t, tex, t5, .2)); xWordRun(s.fz, 810, 150, t, a("fusion", .8), Math.max(1.3, t4 - a("fusion", .8) + 1.2), -5);
    // j4: the warm golden bloom (no flash: slow, never white, never full-screen)
    const kb = ramp(t, t4, t4 + 1.2); op(s.bloom, .7 * Math.sin(Math.PI * Math.min(1, kb * .9)) * (t < t5 + .5 ? 1 : 0)); tf(s.bloom, `translate(810 480) scale(${.4 + .9 * kb})`);
    op(s.bloom2, t > T3 ? .55 * (1 - ramp(t, t4 + 1.4, t4 + 2.2)) * ramp(t, T3, T3 + .4) : 0); tf(s.bloom2, `translate(810 480) scale(${.7 + .1 * Math.sin(t * 3)})`);
    eCam(s.cam, t, [[t0, 810, 480, 1], [T1 - .4, 810, 480, 1.05], [T1 + .3, 640, 420, 1.75], [T2 - .4, 660, 430, 1.75], [T2 + .3, 1000, 590, 1.75], [T3 - .5, 980, 570, 1.75], [T3 + .4, 810, 470, 1.2], [tex - .2, 810, 480, 1.25], [tex + .5, 810, 470, 1.6], [t4 + 1.5, 810, 480, 1.05]]);
    // j5: the balance
    const tl = b("lighter", .35), tm = b("mass", .55), te = b("energy", .9); const bs = SHORT ? 1.1 : .95; popAt(s.bal, 810, 500, t, t5 + .2, bs); if (SHORT) op(s.dim, .9 * ramp(t, t5, t5 + .4)); { const kz = ease(ramp(t, tm - .2, tm + .8)) * (1 - ease(ramp(t, te - .1, te + .6))); if (kz > 0) tf(s.bal, SHORT ? `translate(810 500) scale(${bs + .05 * kz})` : `translate(${810 + 130 * kz} ${500 + 95 * kz}) scale(${bs + .3 * kz})`); }
    s.sc.tilt(1.6 * ease(ramp(t, tl, tl + .6))); popAt(s.hair, 300, -245, t, tl + .3);
    const km = ease(ramp(t, tm, tm + 1.4)); tf(s.sliv, `translate(${lerp(-288, 0, km)} ${lerp(-110, -300, km)}) scale(${(t > tm - .1 ? 1 : 0) * (1 + 3.4 * ramp(t, te - .2, te + .5))})`);
    popAt(s.lot, 260, 330, t, te);
    popAt(s.tag, 810, 70, t, t0 - .2); op(s.tag, t < t5 ? 1 : 0); };
  return s; })();

/* ======================================================================================================================
   4. povBounce (j6, j7 silent, j8): "You stay in the core": the helium (you) stays below, the camera lifts off it and follows a glowing bit
   of light energy (tag: "You: a bit of light energy") -> j7: FIRST PERSON zig-zag through the calm middle layer: bounce, bounce off the
   crowded particles -> j8: the Sun cut open: your zig-zag path out from the core; a calendar spins ("YEAR 1,000 ... 170,000") -> then a big
   rising bubble carries you up through the bubbling layer to the grainy surface. Card "NASA: about 170,000 years from the core to the
   top of the bubbling layer". */
S.povBounce = (() => { const s = scene("povBounce", "#ffd166", "#f48c06"), st = xWhole(s);
  s.A = sG(st); s.camA = sG(s.A); pCoreBg(s.camA); s.heA = sHe(s.camA, 72); s.heRing = el("circle", {r: 150, fill: "none", stroke: "#adb5bd", "stroke-width": 12, "stroke-dasharray": "20 14"}, s.camA);
  s.stay = g19Label(s.camA, "the atom stays in the core", "#3a86ff", 46); s.ltA = sLight(s.camA, 46, {you: true});
  s.B = sG(st); s.camB = sG(s.B); xBg(s.camB, xGrad([[0, "#ffe066"], [1, "#ffb703"]])); seed = 81; s.bump = [];
  for (let i = 0; i < 44; i++) { const g = sG(s.camB); sBall(g, 34 + rnd() * 20, rnd() < .5 ? "#f4a261" : "#e9c46a"); g.x = -400 + rnd() * 2600; g.y = -200 + rnd() * 1400; s.bump.push(g); }
  s.ltB = sLight(s.camB, 46, {you: true}); s.trail = el("path", {fill: "none", stroke: "#fff", "stroke-width": 8, "stroke-linejoin": "round", opacity: .8}, s.camB);
  s.C = sG(st); s.camC = sG(s.C); eBg(s.camC, "#10002b", "#240046"); sStars(s.camC, 60, 8); s.cut = sSunCut(s.camC, 430); tf(s.cut, "translate(560 560)");
  s.zz = el("path", {fill: "none", stroke: "#fff", "stroke-width": 7, "stroke-linejoin": "round"}, s.camC); s.ltC = sLight(s.camC, 22, {you: true});
  s.bub = el("circle", {r: 40, fill: "#ffd166", stroke: "#fff", "stroke-width": 5, opacity: 0}, s.camC);
  s.cal = sCalendar(st); s.nasa = povCard(st, "NASA: about 170,000 years from the core to the top of the bubbling layer");
  s.tagA = pTag(st); s.tagL = pTagL(st);
  // the zig-zag path in the cut-open Sun: from the core (0.15R) out through the calm middle layer to 0.7R, then up with a bubble to the surface
  const R = 430, C0 = [560, 560], ang = -40 * Math.PI / 180; seed = 4; const ZZ = [[C0[0] + R * .15 * Math.cos(ang), C0[1] + R * .15 * Math.sin(ang)]];
  for (let i = 1; i <= 16; i++) { const r = R * (.15 + .55 * i / 16), a2 = ang + (rnd() - .5) * .5; ZZ.push([C0[0] + r * Math.cos(a2), C0[1] + r * Math.sin(a2)]); }
  const ZE = [C0[0] + R * Math.cos(ang), C0[1] + R * Math.sin(ang)];
  s.run = t => { const t0 = SC.povBounce.t0, s7 = xSeg("j7"), s8 = xSeg("j8"), a = (w, f) => xW("j6", w, f), b = (w, f) => xW("j8", w, f);
    const tB = s7 ? s7.t0 - .1 : 1e9, tC = s8 ? b("getting", .45) - .15 : 1e9;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    // A: the helium stays; the light lifts off
    const tl = a("energy", .45), kl = ease(ramp(t, tl - .3, tl + 1.6)); eCam(s.camA, t, [[t0, 810, 480, 1.15], [tl - .3, 810, 500, 1.2], [tl + 1.8, 810, 380, .95]]);
    tf(s.heA, "translate(810 560)"); tf(s.heRing, "translate(810 560)"); popAt(s.stay, 810, 750, t, a("stay", .2)); tf(s.ltA, `translate(${810 + 30 * Math.sin(t * 4)} ${lerp(560, 40, kl)}) scale(${Math.max(0, pop(t, tl - .4))})`);
    popAt(s.tagA, 810, 70, t, t0 - .2); op(s.tagA, t < tl ? 1 : 0); popAt(s.tagL, 810, 70, t, tl); op(s.tagL, t >= tl - .05 ? 1 : 0);
    // B: first person zig-zag: the camera follows you; bumpers rush past; each bounce turns you
    const u = Math.max(0, t - tB), seg = Math.floor(u / .42), f = (u % .42) / .42; seed = 17; let px = 810, py = 480, pts = [];
    for (let i = 0; i <= seg + 1; i++) { const dx = 120 + rnd() * 60, dy = (i % 2 ? 1 : -1) * (90 + rnd() * 70); pts.push([px, py]); px += dx; py += dy * .8 - 30; }
    const cur = pts[Math.min(seg, pts.length - 2)], nx = pts[Math.min(seg + 1, pts.length - 1)], me = [lerp(cur[0], nx[0], f), lerp(cur[1], nx[1], f)];
    tf(s.camB, `translate(810 480) scale(1.2) translate(${-me[0]} ${-me[1]})`); tf(s.ltB, `translate(${me[0]} ${me[1]})`);
    set(s.trail, "d", "M" + pts.slice(Math.max(0, seg - 6), seg + 1).concat([me]).map(q => q[0].toFixed(0) + " " + q[1].toFixed(0)).join(" L"));
    s.bump.forEach(g => { const wx = ((g.x - me[0] * .2) % 2600 + 2600) % 2600 - 400 + me[0] * 1, wy = g.y + me[1] - 480; tf(g, `translate(${wx - 1000} ${wy})`); });
    // C: the cut-open Sun, the long zig-zag, the calendar, then the bubble
    s.cut.run(t, ramp(t, tC, tC + .6)); const kz = ease(ramp(t, tC + .2, b("years", .95) - .3)), n = Math.max(1, Math.round(kz * (ZZ.length - 1)));
    const zz = ZZ.slice(0, n + 1), tbub = b("years", .95) - .2, kb2 = ease(ramp(t, tbub, tbub + 1.3)); set(s.zz, "d", "M" + zz.map(q => q[0].toFixed(0) + " " + q[1].toFixed(0)).join(" L"));
    const last = zz[zz.length - 1], pos = t < tbub ? last : [lerp(ZZ[16][0], ZE[0], kb2), lerp(ZZ[16][1], ZE[1], kb2)]; tf(s.ltC, `translate(${pos[0]} ${pos[1]})`);
    tf(s.bub, `translate(${pos[0]} ${pos[1]}) scale(${1 + .2 * Math.sin(t * 4)})`); op(s.bub, t > tbub ? .8 * (1 - ramp(kb2, .9, 1)) : 0);
    eCam(s.camC, t, [[tC, 810, 480, 1], [tbub, 810, 480, 1], [tbub + 1.3, ZE[0] + 60, ZE[1] + 40, 1.45]]);
    const kc = ramp(t, tC + .3, tbub - .2), yrs = ["1,000", "10,000", "50,000", "100,000", "170,000"][Math.min(4, Math.floor(kc * 4.999))]; s.cal.set(`YEAR ${yrs}`);
    tf(s.cal, `translate(${SHORT ? 1000 : 1420} ${SHORT ? 1000 : 330}) scale(${(SHORT ? .7 : .78) * Math.max(0, pop(t, tC + .3))}) rotate(${4 * Math.sin(t * 20) * (kc < 1 ? 1 : 0)})`); op(s.cal, t >= tC + .3 ? 1 : 0);
    showCard(s.nasa, t, b("thousands", .8), 1e9, 830); popAt(s.tagL, 810, 70, t, tl); };
  return s; })();

/* ======================================================================================================================
   5. povSpace (j9 silent, j10): WHOOSH: you burst out through the grainy surface (it falls away behind) into black space -> j10, OUTSIDE:
   the Sun at the left, a small blue Earth at the right, a straight path between them; you race along it as a timer counts 0:00 -> 8:20;
   card "about 150 million km · 93 million miles"; tag "not to scale". The camera rides with you, then pulls back to the whole trip. */
S.povSpace = (() => { const s = scene("povSpace", "#10002b", "#000"), st = xWhole(s);
  s.A = sG(st); s.camA = sG(s.A); eBg(s.camA, "#10002b", "#000"); sStars(s.camA, 120, 12); s.surf = sSun(s.camA, 1500, {halo: false}); s.ltA = sLight(s.camA, 60, {you: true});
  s.B = sG(st); s.camB = sG(s.B); eBg(s.camB, "#03001c", "#10002b"); sStars(s.camB, 140, 13); s.sunB = sSun(s.camB, 300); tf(s.sunB, "translate(-60 480)");
  s.earth = g19Globe(s.camB, 70); tf(s.earth, "translate(1600 480)"); s.earth.view(103.8, 1.35);
  s.path = el("path", {d: "M250 480 H1520", stroke: "#ffe066", "stroke-width": 8, "stroke-dasharray": "22 18", opacity: .7}, s.camB); s.lt = sLight(s.camB, 30, {you: true});
  s.timer = sG(st); el("rect", xA({x: -170, y: -70, width: 340, height: 140, rx: 28, fill: "#fff", "stroke-width": 7}), s.timer); s.tt = xT(s.timer, 0, 30, "0:00", 86, INK, {class: ""}); emo(s.timer, -210, 0, 70, "⏱️");
  s.dist = povCard(st, "about 150 million km · 93 million miles"); s.nts = chip(st, "not to scale", "#6c757d", {fs: 34}); s.lE = g19Label(s.camB, "Earth", "#0077b6", 40); s.lS = g19Label(s.camB, "the Sun", "#e85d04", 44);
  s.tag = pTagL(st);
  s.run = t => { const t0 = SC.povSpace.t0, s10 = xSeg(pId("j10", "j10s")), id = pId("j10", "j10s"), a = (w, f) => xW(id, w, f), tB = s10 ? s10.t0 - .2 : 1e9;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    const ka = ease(ramp(t, t0 - .3, tB)); tf(s.surf, `translate(810 ${lerp(1500 + 420, 1500 + 1800, ka)}) scale(${lerp(1, .55, ka)})`); tf(s.ltA, `translate(810 ${lerp(560, 380, ka)}) scale(${1 + .1 * Math.sin(t * 8)})`);
    tf(s.camA, `translate(810 480) scale(${1 + .3 * ka}) translate(-810 -480)`);
    // B: the race across space
    const ts = a("sunlight", .35), te = s10 ? s10.t1 - .3 : ts + 8, k = ease(ramp(t, ts, te)), x = lerp(250, 1510, k);
    tf(s.lt, `translate(${x} 480)`); const sec = Math.round(500 * k); s.tt.textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
    const tw = a("eight", .75), fol = tt => Math.min(1250, lerp(250, 1510, ease(ramp(tt, ts, te))) + 100), cx = tt => tt < ts ? 300 : lerp(300, fol(tt), ease(ramp(tt, ts, ts + 1.2)));
    const kw = ease(ramp(t, tw - 1.2, tw)), c0 = cx(Math.min(t, tw - 1.2)); tf(s.camB, `translate(810 480) scale(${lerp(1.4, SHORT ? .72 : .92, kw)}) translate(${-lerp(c0, 810, kw)} -480)`);
    popAt(s.timer, 810, 160, t, ts - .1); popAt(s.lE, 1600, SHORT ? 620 : 590, t, tw - .2, SHORT ? 2 : 1); popAt(s.lS, SHORT ? 170 : -60, SHORT ? 130 : 840, t, tw - .2, SHORT ? 2 : 1);
    showCard(s.dist, t, a("fifty", .5), 1e9, 830); if (SHORT) tf(s.dist, `translate(${VP[0]} 800) scale(${1.5 * Math.max(0, pop(t, a("fifty", .5)))})`); popAt(s.nts, SHORT ? 810 : 1540, SHORT ? 290 : 160, t, a("fifty", .5) + .3, SHORT ? 1.6 : 1);
    popAt(s.tag, 810, 70, t, t0 - .2); op(s.tag, t < ts + .5 ? 1 : 0); };
  return s; })();

/* ======================================================================================================================
   6. povEarth (j11 silent, j12): Earth looms, turned so Singapore faces you; down through the clouds to Singapore's real map (geo_map) ->
   j12: three quick shots, one row of THINGS (rule 10): "land and sea" (the warm ground at the playground and the sea in the Singapore
   Strait, warm air rising) · "leaf" (a chye sim leaf in a community garden catching the light) · "solar panel" (panels on an HDB rooftop,
   a cable down to a flat whose lights come on). The row along the bottom lights up as each is named. */
S.povEarth = (() => { const s = scene("povEarth", "#03001c", "#10002b"), st = xWhole(s);
  s.A = sG(st); s.camA = sG(s.A); eBg(s.camA, "#03001c", "#10002b"); sStars(s.camA, 100, 14); s.gl = g19Globe(s.camA, 300); tf(s.gl, "translate(810 480)"); s.gl.view(103.8, 1.35);
  s.pinA = s.gl.pin(103.8, 1.35, "#e63946", "Singapore", {fs: 40}); s.ltA = sLight(st, 40, {you: true}); s.sunF = null;
  s.M = sG(st); s.camM = sG(s.M); g19Map(s.camM, GEO25.SG, {land: "#95d5b2"}); s.pinM = g19Pin(s.camM, "#e63946", .45); s.clouds = [0, 1, 2, 3, 4, 5].map(i => { const g = sG(s.M); el("ellipse", {rx: 360, ry: 120, fill: "#fff", opacity: .9}, g); return g; });
  s.L = sG(st); eBg(s.L, "#8ecae6", "#e0fbfc"); el("rect", {x: -700, y: 560, width: 3300, height: 600, fill: "#219ebc"}, s.L);
  for (let i = 0; i < 12; i++) el("path", {d: `M${-100 + i * 170} ${640 + (i % 3) * 70} q25 -14 50 0 t50 0`, fill: "none", stroke: "#fff", "stroke-width": 5, opacity: .5}, s.L);
  el("path", xA({d: "M-700 560 L300 560 Q500 600 700 1200 H-700 Z", fill: "#f4a261"}), s.L); s.hL = [0, 1, 2, 3, 4, 5].map(i => el("path", {d: "M0 0 q-14 -30 0 -60 t0 -60", fill: "none", stroke: "#ff9f1c", "stroke-width": 7, "stroke-linecap": "round"}, s.L));
  s.ltL = sLight(s.L, 34, {you: true}); s.wL = sGlow(s.L, 500, "#ffd166", .5);
  s.F = sG(st); eBg(s.F, "#caffbf", "#e9f5db"); s.leaf = sG(s.F); el("path", xA({d: "M-420 60 Q-200 -330 260 -260 Q420 -120 300 80 Q20 300 -420 60 Z", fill: "#52b788", "stroke-width": 9}), s.leaf);
  el("path", {d: "M-420 60 Q0 -60 300 -150", fill: "none", stroke: "#2d6a4f", "stroke-width": 9}, s.leaf); [[-250, -20], [-80, -70], [90, -110]].forEach(([x, y]) => el("path", {d: `M${x} ${y} q40 -80 100 -110 M${x} ${y} q60 60 120 70`, fill: "none", stroke: "#2d6a4f", "stroke-width": 5}, s.leaf));
  el("rect", xA({x: -480, y: 60, width: 40, height: 400, fill: "#b7e4c7", "stroke-width": 6}), s.leaf); s.ltF = sLight(s.F, 34, {you: true}); s.food = g19Label(s.F, "makes food", "#2d6a4f", 50); s.rayF = g19Arrow(s.F, 1480, 40, 1020, 330, {col: "#ffb703", w: 14, dash: "30 18"});
  s.P = sG(st); eBg(s.P, "#8ecae6", "#e0fbfc"); s.blk = sHDB(s.P, 700, 900, {col: "#fefae0"}); s.pan = [0, 1, 2].map(i => sPanel(s.P, 200)); s.cab = el("path", {d: "M1080 120 V300 H940 V560", fill: "none", stroke: INK, "stroke-width": 10, "stroke-dasharray": "600", "stroke-dashoffset": 600}, s.P);
  s.ltP = sLight(s.P, 34, {you: true}); s.elec = g19Label(s.P, "⚡ electricity", "#0077b6", 50);
  s.row = [["land and sea", "🌊"], ["leaf", "🍃"], ["solar panel", "🔆"]].map(([n, e], i) => { const g = sG(st); el("rect", xA({x: -200, y: -44, width: 400, height: 88, rx: 44, fill: "#fff", "stroke-width": 6}), g); emo(g, -140, 0, 50, e); xT(g, 30, 16, n, 44, INK, {class: ""}); return g; });
  s.sgCard = povCard(st, "📍 SINGAPORE"); s.tag = pTagL(st);
  s.run = t => { const t0 = SC.povEarth.t0, s12 = xSeg("j12"), a = (w, f) => xW("j12", w, f), tM = t0 + .75, tL = s12 ? (xHas("j12", "singapore") ? a("singapore", .5) + .7 : s12.t0 - .1) : 1e9, tF = a("leaf", .5) - .3, tP = a("solar", .75) - .3;
    xVis(s.A, t < tM); xVis(s.M, xIn(t, tM, tL)); xVis(s.L, xIn(t, tL, tF)); xVis(s.F, xIn(t, tF, tP)); xVis(s.P, t >= tP);
    const ka = ease(ramp(t, t0 - .2, tM)); tf(s.camA, `translate(810 480) scale(${lerp(.35, 2.6, ka)}) translate(-810 -480)`); s.gl.pinRun(s.pinA, t, t0 + .1); tf(s.ltA, `translate(810 ${lerp(120, 470, ka)})`); op(s.ltA, t < tM ? 1 : 0);
    const km = ease(ramp(t, tM, tL)), [hx, hy] = GEO25.SG.home; tf(s.camM, `translate(810 480) scale(${lerp(.6, 2.2, km)}) translate(${-lerp(810, hx, km)} ${-lerp(480, hy, km)})`); g19PinRun(s.pinM, hx, hy, t, tM + .4, .45);
    s.clouds.forEach((c, i) => { const z = clamp(km * 1.3 - i * .1); tf(c, `translate(${810 + (i % 2 ? 1 : -1) * (200 + 900 * z) + i * 40} ${200 + i * 140}) scale(${1 + 2 * z})`); op(c, .9 * (1 - z)); });
    showCard(s.sgCard, t, tM, tL + .6, 140);
    // land and sea
    const kL = ramp(t, tL, tL + 1.2); tf(s.ltL, `translate(${lerp(1300, 360, kL)} ${lerp(-60, 620, kL)})`); op(s.ltL, kL < 1 ? 1 : 0); tf(s.wL, "translate(500 700)"); op(s.wL, ramp(t, a("warm", .3), a("warm", .3) + .6));
    s.hL.forEach((h, i) => { const u = ((t - tL) * .7 + i * .17) % 1; tf(h, `translate(${-60 + i * 110} ${720 - 40 * u})`); op(h, t > a("warm", .3) ? .8 * Math.sin(Math.PI * u) : 0); });
    // leaf
    const kF = ramp(t, tF, tF + .8); tf(s.leaf, `translate(800 520) scale(${1 + .06 * kF}) rotate(${-8 + 3 * Math.sin(t * 1.4)} -440 260)`); set(s.rayF, "stroke-dashoffset", -t * 80); op(s.rayF, ramp(t, tF + .6, tF + 1)); tf(s.ltF, `translate(${lerp(1400, 820, kF)} ${lerp(-60, 400, kF)})`); op(s.ltF, kF < 1 ? 1 : 0); popAt(s.food, 1290, 640, t, a("food", .65));
    // solar panel
    tf(s.blk, "translate(940 1100)"); s.pan.forEach((g, i) => { tf(g, `translate(${760 + i * 210} 220)`); g.shine(ramp(t, tP + .6 + i * .1, tP + 1.2 + i * .1)); });
    const kP = ramp(t, tP, tP + .7); tf(s.ltP, `translate(${lerp(1500, 980, kP)} ${lerp(-60, 160, kP)})`); op(s.ltP, kP < 1 ? 1 : 0); set(s.cab, "stroke-dashoffset", 600 * (1 - ramp(t, a("electricity", .9) - .3, a("electricity", .9) + .4)));
    s.blk.lit(ramp(t, a("electricity", .9) + .3, a("electricity", .9) + 1)); popAt(s.elec, 1300, 480, t, a("electricity", .9));
    const rk = [xHas("j12", "land#2") ? a("land#2", .3) : a("land", .3), a("leaf", .5), a("solar", .75)]; s.row.forEach((g, i) => { popAt(g, 360 + i * 450, 750, t, Math.max(tL, rk[i] - .1)); set(g.firstChild, "fill", t > rk[i] && (i === 2 || t < rk[i + 1]) ? "#ffe066" : "#fff"); op(g, t >= tL ? 1 : 0); });
    popAt(s.tag, 810, 70, t, t0 - .2); };
  return s; })();

/* ======================================================================================================================
   7. povPop (j13, silent): POP! Rings rush out; back to normal size at the playground: the pupil (cap on) and the three buddies in the
   void deck's shade. */
S.povPop = (() => { const s = scene("povPop", "#ffd60a", "#ffbe0b"), st = xWhole(s);
  s.A = sG(st); xBg(s.A, xGrad([[0, "#ffe14d"], [1, "#ff9f1c"]], "radialGradient", {cx: .5, cy: .5, r: .7})); s.rings = [0, 1, 2, 3].map(i => el("circle", {cx: 810, cy: 480, r: 10, fill: "none", stroke: ["#fff", "#ff6f61", "#3a86ff", "#06d6a0"][i], "stroke-width": 30}, s.A));
  s.B = sG(st); s.set = ePlaySet(s.B); s.kid = eKidCap(s.B); s.bud = ["pip", "momo", "basil"].map(w => xBud(s.B, w));
  s.card = povCard(st, "POP! Back to normal size!");
  s.run = t => { const t0 = SC.povPop.t0, tB = t0 + .6; xVis(s.A, t < tB); xVis(s.B, t >= tB);
    s.rings.forEach((r, i) => { const u = (t - t0 + .3 - i * .1) / .7; set(r, "r", 20 + 1200 * clamp(u) ** 1.4); op(r, u > 0 && u < 1 ? 1 : 0); });
    tf(s.kid, "translate(330 880) scale(.85)"); xBodyLife(s.kid, t); tf(s.kid.head, "rotate(10 6 -330)");
    ["pip", "momo", "basil"].forEach((w, i) => { const k = Math.max(0, pop(t, tB + i * .12)); xShow(s.bud[i], [90, 590, 800][i], 900, 300 * k + .01, i === 1 ? "surprised" : "sit", t); });
    showCard(s.card, t, tB, SC.povPop.t1 + .5, 140); };
  return s; })();
