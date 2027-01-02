/* ep25/v2.js: EP26 "How does the Sun make its energy?", the Socratic rework (script: make_segments.py, SCRIPT_v2_socratic.md).
   Loaded last (build.sh LIBS). It adds the three new scenes (lastQ: last time's question, worked out by the buddies; versus: fission
   next to fusion; lab: fusion on Earth, ITER and NIF) and gives the v1 scenes whose lines changed new run() timings (eyes, worldUS,
   worldIN, turn, recap, try, close). Heart only asks, points and names: every idea on screen pops on a buddy's own word.
   Layout (episode, scene units): the buddy rail stands bottom right (x 1270-1730, y 700-905), so the drawings keep to x < 1250 there;
   the key-word shelf is x > 1500, y < 310; captions are below y 930. Nothing here changes another episode's files. */

const vId = (...ids) => ids.find(i => xSeg(i)) || ids[0];
const vT0 = (...ids) => { const s = xSeg(vId(...ids)); return s ? s.t0 : 1e9; };
const vT1 = (...ids) => { const s = xSeg(vId(...ids)); return s ? s.t1 : 1e9; };

/* ---------- the buddy rail: Basil, Momo and Pip in the Explained style (buddy_motion: gestures from their words, talking bounce,
   listeners lean in), popping in one after another. o.who limits it to some of them (a single speaker's cameo). ---------- */
function vRail(p, o = {}) { const g = nG(p, {opacity: 0}), who = o.who || ["basil", "momo", "pip"]; g.b = who.map(w => xBud(g, w));
  g.run = (t, a, b = 1e9, q = {}) => { const v = t > a - .35 && t < b + .3; op(g, v ? 1 : 0); if (!v) return;
    const X = q.x || o.x || (SHORT ? [300, 600, 900] : [1350, 1505, 1655]), Y = q.y || o.y || (SHORT ? 1010 : 905), H = q.h || o.h || (SHORT ? 250 : 205);
    g.b.forEach((bd, i) => { const k = Math.max(.001, pop(t, a - .3 + i * .07, .4)) * (1 - ramp(t, b + .02, b + .28));
      xShow(bd, X[i], Y, Math.max(.5, H * k), "sit", t, {flip: o.flip ? o.flip[i] : (SHORT ? i === g.b.length - 1 : true)}); }); };
  return g; }

/* ---------- small animated drawings ---------- */
// the power station; white water vapour rises from its cooling tower (never still). FIX 18 Dec 2026 (checker): no grey chimney smoke
function vStn(p) { const g = nG(p); g.s = sStation(g);
  g.pf = [0, 1, 2, 3, 4].map(() => { const c = nG(g, {opacity: 0}); [[-30, 8, 1], [24, 0, .9], [0, -22, .85]].forEach(([x, y, k]) => el("circle", {cx: x, cy: y, r: 34 * k, fill: "#fff"}, c)); return c; });
  g.run = t => g.pf.forEach((c, i) => { const u = ((t * .3) + i / 5) % 1;
    tf(c, `translate(${f1(-480 + 70 * u + 12 * Math.sin(t * .9 + i))} ${f1(-520 - 250 * u)}) scale(${(.8 + 1.3 * u).toFixed(3)})`); op(c, Math.min(1, 5 * u) * (1 - u * u * u)); });   // white water vapour, kept bright so it never reads as grey smoke
  return g; }
// a candle on a saucer; the glass jar comes down (tJar); the flame shrinks and goes out (tOut); a thread of smoke
function vCandle(p) { const g = nG(p);
  el("ellipse", xA({cy: 4, rx: 120, ry: 24, fill: "#adb5bd"}), g);
  el("rect", xA({x: -34, y: -200, width: 68, height: 204, rx: 12, fill: "#fff1e6"}), g); el("path", {d: "M-30 -186 q16 26 34 2 q10 -10 26 0", fill: "none", stroke: "#e9d8c4", "stroke-width": 9, "stroke-linecap": "round"}, g);
  el("path", {d: "M0 -200 V-228", stroke: INK, "stroke-width": 6, "stroke-linecap": "round"}, g);
  g.fl = nG(g); el("circle", {cy: -280, r: 150, fill: xGrad([[0, "#ffd166", .75], [.5, "#ffd166", .25], [1, "#ffd166", 0]], "radialGradient", {cx: .5, cy: .5, r: .5})}, g.fl);
  el("path", {d: "M0 -346 C34 -300 38 -250 0 -226 C-38 -250 -34 -300 0 -346 Z", fill: "#ff9f1c"}, g.fl); el("path", {d: "M0 -310 C18 -284 20 -252 0 -236 C-20 -252 -18 -284 0 -310 Z", fill: "#fff3b0"}, g.fl);
  el("ellipse", {cy: -236, rx: 9, ry: 12, fill: "#4cc9f0", opacity: .8}, g.fl);
  g.sm = [0, 1, 2].map(() => el("path", {d: "M0 -228 q-12 -22 0 -44 t0 -44 t0 -44", fill: "none", stroke: "#ced4da", "stroke-width": 7, "stroke-linecap": "round", opacity: 0}, g));
  g.jar = nG(g); el("path", xA({d: "M-130 4 V-330 Q-130 -392 -70 -392 H70 Q130 -392 130 -330 V4", fill: "#d7ecff", "fill-opacity": .22, stroke: "#8fb8de", "stroke-width": 8}), g.jar);
  el("path", {d: "M-98 -40 V-300", stroke: "#fff", "stroke-width": 12, "stroke-linecap": "round", opacity: .55}, g.jar);
  g.run = (t, tJar, tOut) => { const out = ease(ramp(t, tOut - .9, tOut + .2)), w = 1 + .07 * Math.sin(t * 13) + .05 * Math.sin(t * 7.3), h = 1 + .1 * Math.sin(t * 11.3);
    tf(g.fl, `translate(${f1(2.5 * Math.sin(t * 9))} -228) scale(${((1 - out) * w + .001).toFixed(3)} ${((1 - out) * h + .001).toFixed(3)}) translate(0 228)`);
    const kj = ease(ramp(t, tJar, tJar + .9)); tf(g.jar, `translate(0 ${f1(-560 * (1 - kj))})`); op(g.jar, ramp(t, tJar - .1, tJar + .1));
    g.sm.forEach((s, i) => { const u = ((t - tOut) * .45 + i / 3) % 1; tf(s, `translate(${f1(7 * Math.sin(t * 2 + i))} ${f1(-40 * u)})`); op(s, t > tOut - .2 ? .6 * Math.sin(Math.PI * u) * (1 - ramp(t, tOut + 3.5, tOut + 4.5)) : 0); }); };
  return g; }
// fission: a neutron flies in, the big nucleus wobbles and splits in two, three neutrons fly off, a burst of energy (T = the split)
function vSplit(p, o = {}) { const g = nG(p), r = o.r || 100;
  g.inN = nG(g); suBall(g.inN, r * .2, true); g.n0 = nG(g); sNucleus(g.n0, r, o.sd || 5);
  g.a = nG(g); sNucleus(g.a, r * .74, 7); g.b = nG(g); sNucleus(g.b, r * .7, 9); g.ns = [0, 1, 2].map(() => { const n = nG(g); suBall(n, r * .2, true); return n; });
  g.fl = suFlash(g);
  g.run = (t, T, k = 1) => { const kin = ease(ramp(t, T - 1, T - .08)); tf(g.inN, `translate(${f1(lerp(-r * 3.6, -r * .95, kin))} ${f1(lerp(-r * 1.3, -r * .3, kin))})`); op(g.inN, t < T ? ramp(t, T - 1.1, T - .95) : 0);
    const w = t < T ? .03 * Math.sin(t * 2.1) + .07 * Math.sin(t * 31) * ramp(t, T - .45, T) : 0;
    tf(g.n0, `rotate(${f1(6 * Math.sin(t * .8))}) scale(${(1 + w).toFixed(3)} ${(1 - w).toFixed(3)})`); op(g.n0, t < T ? 1 : 0);
    const u = mOut(ramp(t, T, T + 1.3)), sh = t >= T ? 1 : 0;
    tf(g.a, `translate(${f1(-r * 1.45 * u + 3 * Math.sin(t * 5))} ${f1(-r * .5 * u)}) rotate(${f1(-30 * u)})`); tf(g.b, `translate(${f1(r * 1.45 * u)} ${f1(r * .55 * u + 3 * Math.sin(t * 6))}) rotate(${f1(24 * u)})`); op(g.a, sh); op(g.b, sh);
    g.ns.forEach((n, i) => { const a = [-2.1, .45, 2.5][i]; tf(n, `translate(${f1(Math.cos(a) * r * 3.2 * u)} ${f1(Math.sin(a) * r * 3.2 * u)})`); op(n, sh * (1 - ramp(t, T + 1.8, T + 2.4))); });
    g.fl.run(t, T, 0, 0, k * r / 280); };
  return g; }
// fusion: two hydrogen nuclei jiggle closer, touch and stick (one bigger nucleus), with one warm bloom (T = the touch)
function vJoin(p, r = 40) { const g = nG(p); g.A = suP(g, r); g.B = suP(g, r); g.P = suPair(g, r); g.fl = suFlash(g);
  g.run = (t, T, k = 1) => { const u = ease(ramp(t, T - 1.3, T)), d = lerp(r * 3.1, r * .95, u);
    tf(g.A, `translate(${f1(-d + 7 * Math.sin(t * 6.1) * (1 - u))} ${f1(-d * .3 + 7 * Math.cos(t * 5.3) * (1 - u))})`); tf(g.B, `translate(${f1(d + 7 * Math.sin(t * 5.7 + 1) * (1 - u))} ${f1(d * .3 + 7 * Math.cos(t * 6.6) * (1 - u))})`);
    op(g.A, t < T ? 1 : 0); op(g.B, t < T ? 1 : 0); tf(g.P, `scale(${(t < T ? .001 : Math.max(.001, pop(t, T, .5))).toFixed(3)})`); op(g.P, t >= T ? 1 : 0); suHeRun(g.P, t);
    g.fl.run(t, T, 0, 0, k * r / 120); };
  return g; }
// ITER's tokamak, drawn simply: a steel doughnut with its coils and the pink glowing ring of hot plasma racing round inside
function vTok(p) { const g = nG(p), RX = 330, RY = 120, N = 16;
  const coil = (a, front) => { const x = Math.cos(a) * RX, y = Math.sin(a) * RY, w = 14 + 58 * Math.abs(Math.cos(a));
    el("ellipse", {cx: f1(x), cy: f1(y), rx: f1(w), ry: 118, fill: "none", stroke: front ? "#f4a261" : "#bc6c25", "stroke-width": 20}, g); };
  el("ellipse", {cy: 150, rx: RX + 120, ry: 70, fill: "#000", opacity: .25}, g);
  el("ellipse", {rx: RX + 80, ry: RY + 95, fill: xGrad([[0, "#dee2e6"], [1, "#6c757d"]]), stroke: INK, "stroke-width": 7}, g);
  for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2; if (Math.sin(a) < 0) coil(a, false); }
  el("ellipse", {rx: RX - 150, ry: RY - 72, fill: "#1b1b3a", stroke: INK, "stroke-width": 6}, g);
  g.pl = el("ellipse", {rx: RX - 30, ry: RY - 18, fill: "none", stroke: "#ff4fa3", "stroke-width": 54, opacity: .5, filter: "url(#blur)"}, g);
  g.pl2 = el("ellipse", {rx: RX - 30, ry: RY - 18, fill: "none", stroke: "#ffd6ec", "stroke-width": 12, "stroke-dasharray": "70 50", "stroke-linecap": "round"}, g);
  for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2; if (Math.sin(a) >= 0) coil(a, true); }
  g.run = (t, heat = 0) => { set(g.pl2, "stroke-dashoffset", f1(-t * (260 + 500 * heat))); op(g.pl, .35 + .3 * heat + .1 * Math.sin(t * 5)); set(g.pl, "stroke-width", f1(46 + 30 * heat + 6 * Math.sin(t * 3.3))); op(g.pl2, .7 + .3 * heat); };
  return g; }
// NIF: the target chamber, 24 drawn beams (of the 192) closing on a tiny fuel pellet; it is squeezed, then one fusion burst
function vNif(p) { const g = nG(p); g.B = []; g.ports = [];
  g.ring = el("circle", {r: 300, fill: "none", stroke: "#7ad7ff", "stroke-width": 7, "stroke-dasharray": "46 34", "stroke-linecap": "round", opacity: 0}, g);   // 18 Dec 2026: idle "warming up" ring
  el("circle", {r: 250, fill: xGrad([[0, "#e9ecef"], [1, "#868e96"]], "radialGradient", {cx: .4, cy: .35, r: .75}), stroke: INK, "stroke-width": 8}, g);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.ports.push(el("circle", {cx: f1(Math.cos(a) * 222), cy: f1(Math.sin(a) * 222), r: 15, fill: "#495057", stroke: INK, "stroke-width": 3}, g)); }
  el("circle", {r: 190, fill: "#0b0b2b", stroke: INK, "stroke-width": 6}, g);
  g.bm = nG(g); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2 + .13, R = i % 2 ? 560 : 640;
    const L = el("path", {d: `M${f1(Math.cos(a) * R)} ${f1(Math.sin(a) * R * .72)} L0 0`, stroke: "#7ad7ff", "stroke-width": 6, "stroke-linecap": "round", opacity: 0}, g.bm);
    const Pk = el("path", {d: `M${f1(Math.cos(a) * R)} ${f1(Math.sin(a) * R * .72)} L0 0`, stroke: "#e0fbff", "stroke-width": 12, "stroke-linecap": "round", "stroke-dasharray": "36 2000", opacity: 0}, g.bm); g.B.push([L, Pk, Math.hypot(Math.cos(a) * R, Math.sin(a) * R * .72)]); }
  g.pg = el("circle", {r: 60, fill: xGrad([[0, "#ffd166", .9], [1, "#ffd166", 0]], "radialGradient", {cx: .5, cy: .5, r: .5}), opacity: 0}, g);
  g.pel = el("circle", {r: 22, fill: xGrad([[0, "#fff3b0"], [1, "#e9c46a"]], "radialGradient", {cx: .4, cy: .35, r: .75}), stroke: INK, "stroke-width": 4}, g);
  g.fl = suFlash(g);
  g.run = (t, tB, tS, tF) => { const kb = ramp(t, tB, tB + .5);
    /* 18 Dec 2026: before the shot the chamber is never still: lights chase round its ports, a dashed ring turns, the pellet glows */
    g.ports.forEach((c, i) => { const ph = (((t * 1.3 - i / 12) % 1) + 1) % 1; set(c, "fill", kb > .5 || ph < .22 ? "#7ad7ff" : "#495057"); });
    set(g.ring, "stroke-dashoffset", f1(-t * 70)); op(g.ring, .55 * (1 - kb) * (.75 + .25 * Math.sin(t * 4)));
    g.B.forEach(([L, Pk, d], i) => { op(L, .55 * kb * (t < tF + .3 ? 1 : 1 - ramp(t, tF + .3, tF + 1))); op(Pk, kb * (t < tF ? 1 : 0)); set(Pk, "stroke-dashoffset", f1(-mWrap((t - tB) * 900 + i * 37, d + 40))); });
    const sq = ease(ramp(t, tS, tF)); set(g.pel, "r", f1(22 - 12 * sq + (t < tS ? .8 * Math.sin(t * 3) : 0))); op(g.pg, Math.max(sq, t < tB ? .35 + .25 * Math.sin(t * 3.4) : 0) * (t < tF + .4 ? 1 : 0)); op(g.pel, t < tF + .1 ? 1 : 0);
    g.fl.run(t, tF, 0, 0, .55); };
  return g; }
// a growing bar with its label above it (W = full length; g.set(k) 0..1)
function vBar(p, label, col, W = 1000, fs = 34) { const g = nG(p, {opacity: 0}); g.W = W;
  el("rect", {x: 0, y: -26, width: W, height: 52, rx: 26, fill: "#fff", opacity: .18}, g); g.f = el("rect", {x: 0, y: -26, width: 52, height: 52, rx: 26, fill: col, stroke: INK, "stroke-width": 4}, g);
  g.t = xT(g, 4, -44, label, fs, "#fff", {"text-anchor": "start"});
  g.set = k => set(g.f, "width", f1(Math.max(52, W * k))); return g; }
// a wall socket and a plug that comes up to it (and stops: not yet)
function vPlug(p) { const g = nG(p); g.so = nG(g); el("rect", xA({x: 170, y: -150, width: 260, height: 300, rx: 34, fill: "#fff"}), g.so); [-40, 40].forEach(y => el("rect", {x: 270, y: y - 14, width: 60, height: 28, rx: 10, fill: INK}, g.so));
  g.pl = nG(g); el("path", {d: "M-700 0 C-500 0 -420 60 -260 0", fill: "none", stroke: INK, "stroke-width": 18, "stroke-linecap": "round"}, g.pl);
  el("rect", xA({x: -270, y: -80, width: 170, height: 160, rx: 30, fill: "#3a86ff"}), g.pl); [-40, 40].forEach(y => el("rect", xA({x: -100, y: y - 12, width: 90, height: 24, rx: 8, fill: "#ced4da", "stroke-width": 4}), g.pl));
  g.run = (t, a) => { const k = ease(ramp(t, a, a + 1)); tf(g.pl, `translate(${f1(-200 + 290 * k + 6 * Math.sin(t * 3))} ${f1(4 * Math.sin(t * 2.3))})`); };
  return g; }
// a zoom bubble (round window) with a cone down to what it magnifies
function vBubble(p, r, bgc) { const g = nG(p); g.cone = el("path", {fill: "#fff", opacity: .13}, g); g.w = nG(g); g.c = xClip(g.w, ["circle", {r}]); el("circle", {r, fill: bgc}, g.c);
  g.rim = el("circle", {r, fill: "none", stroke: "#fff", "stroke-width": 8}, g.w); g.r = r;
  g.at = (x, y, tx2, ty2, k = 1) => { tf(g.w, `translate(${f1(x)} ${f1(y)}) scale(${k.toFixed(3)})`); const a = Math.atan2(ty2 - y, tx2 - x), R = r * k;
    set(g.cone, "d", `M${f1(x + Math.cos(a + 1.35) * R)} ${f1(y + Math.sin(a + 1.35) * R)} L${f1(tx2)} ${f1(ty2)} L${f1(x + Math.cos(a - 1.35) * R)} ${f1(y + Math.sin(a - 1.35) * R)} Z`); op(g.cone, k > .05 ? .13 : 0); };
  return g; }
// inward squeeze arrows around a centre (the Sun's weight)
function vSqueeze(p, n = 8, R = 300) { const g = nG(p); g.a = []; for (let i = 0; i < n; i++) { const e = nG(g); el("path", {d: "M-70 -22 H10 V-50 L66 0 L10 50 V22 H-70 Z", fill: "#fff", stroke: "#7b2cbf", "stroke-width": 7, "stroke-linejoin": "round"}, e); g.a.push(e); }
  g.run = (t, k) => g.a.forEach((e, i) => { const a = i / n * Math.PI * 2 + .2, d = R + 26 * Math.sin(t * 5 + i * .7); tf(e, `translate(${f1(Math.cos(a) * d)} ${f1(Math.sin(a) * d)}) rotate(${f1(a * 180 / Math.PI + 180)}) scale(${(.85 * k).toFixed(3)})`); op(e, k > .01 ? 1 : 0); });
  return g; }
// a small drawn eye (for "it could burn your eyes")
function vEye(p) { const g = nG(p); el("path", xA({d: "M-200 0 Q0 -150 200 0 Q0 150 -200 0 Z", fill: "#fff", "stroke-width": 9}), g); g.ir = nG(g); el("circle", xA({r: 76, fill: "#6f4e37", "stroke-width": 6}), g.ir);
  el("circle", {r: 34, fill: INK}, g.ir); el("circle", {cx: -22, cy: -24, r: 14, fill: "#fff"}, g.ir); return g; }

/* ======================================================================================================================
   lastQ (last, pipA, lastQ2, basilB, heartB, momoA, go): Basil's guess tested, then last time's question, worked out by the buddies.
   FIX 18 Dec 2026 (checker): the order follows the new script (no empty cards; nothing overlaps the join bubble):
   PA (Heart: "A fire? Pip, what does a fire need?"; Pip): Basil's guess "a giant fire?"; a candle; "a fire needs air" on Pip's "Air!";
   the jar comes down on "cover", the flame goes "out!"; a window on space: no air there, and the Sun shines on -> the guess is crossed.
   PB (Heart: last time's question; asks Basil): the question chip and card at once; the Sun; "?"; the power station, a zoom bubble on
   its big atom. PC (Basil, Heart, Momo, go): the big atom splits on Basil's "splits" ("two smaller atoms"); "the opposite?" on Heart's
   word; two small ones join in a bubble on Momo's "Joining!" (a bloom), the Sun on "Sun", "Momo's idea" on "Maybe"; on "shrink" the
   camera dives into the Sun. The buddy rail stays on (bottom right) the whole scene. */
S.lastQ = (() => { const s = scene("lastQ", "#10002b", "#3c096c"), st = xWhole(s);
  s.P1 = nG(st); s.c1 = nG(s.P1); eBg(s.c1, "#10002b", "#3c096c"); s.st1 = suStars(s.c1, 90, 13); el("rect", {x: -700, y: 790, width: 3300, height: 600, fill: "#1b1035"}, s.c1);
  s.stn = vStn(s.c1); s.bub = vBubble(s.c1, 125, "#240046"); s.sp = vSplit(s.bub.c, {r: 52}); s.lStn = g19Label(s.c1, "nuclear power station", "#7b2cbf", 36);
  s.sun = sSun(s.c1, 150, {prom: 3}); s.q = eQ(s.c1, 150, "#ffd60a"); s.qn = eNote(s.c1, ["What happens to the atoms", "inside the Sun?"], "#e85d04", 44);
  s.lq = chip(s.P1, "❓ LAST TIME'S QUESTION", "#7b2cbf", {fs: 40});
  s.P2 = nG(st); s.c2 = nG(s.P2); eBg(s.c2, "#1b1035", "#3c096c"); el("rect", xA({x: -700, y: 820, width: 3300, height: 600, fill: "#7f5539", "stroke-width": 0}), s.c2); el("rect", {x: -700, y: 820, width: 3300, height: 16, fill: "#9c6644"}, s.c2);
  s.cand = vCandle(s.c2); s.guess = eNote(s.c2, ["Basil's guess:", "a giant fire?"], "#e85d04", 46); s.fire = eMark(s.c2, "a giant fire", false, 50); s.needs = g19Label(s.c2, "a fire needs air", "#e85d04", 44); s.lOut = g19Label(s.c2, "out!", "#6c757d", 40);
  s.ins = nG(s.c2); s.insC = xClip(s.ins, ["circle", {r: 230}]); eBg(s.insC, "#03001c", "#10002b"); s.insSt = suStars(s.insC, 50, 17); s.insSun = sSun(s.insC, 100, {prom: 2});
  el("circle", {r: 230, fill: "none", stroke: "#fff", "stroke-width": 9}, s.ins); s.noAir = g19Label(s.c2, "space: no air", "#0077b6", 44);
  s.P3 = nG(st); s.c3 = nG(s.P3); eBg(s.c3, "#10002b", "#3c096c"); s.st3 = suStars(s.c3, 70, 19);
  s.big = vSplit(s.c3, {r: 95, sd: 11}); s.lBig = g19Label(s.c3, "a big atom", "#7b2cbf", 40); s.two = g19Label(s.c3, "two smaller atoms", "#3a86ff", 40);
  s.opp = nG(s.c3); el("path", {d: "M-120 0 H120 M-80 -40 L-124 0 L-80 40 M80 -40 L124 0 L80 40", fill: "none", stroke: "#ffd60a", "stroke-width": 12, "stroke-linecap": "round", "stroke-linejoin": "round"}, s.opp); s.lOpp = g19Label(s.c3, "the opposite?", "#7b2cbf", 40);
  s.sun3 = sSun(s.c3, 80, {halo: false}); s.bub3 = vBubble(s.c3, 160, "#9d0208"); s.jn = vJoin(s.bub3.c, 44); s.lJn = g19Label(s.c3, "joining!", "#e85d04", 40);
  s.idea = eNote(s.c3, ["💡 Momo's idea:", "in the Sun, small atoms join?"], "#2d6a4f", 46);
  s.P2.appendChild(s.guess); s.P2.appendChild(s.fire); s.P2.appendChild(s.needs);   // the guess and "a fire needs air" stay put while the camera moves in
  s.rail = vRail(s.stage);
  s.run = t => { const t0 = SC.lastQ.t0, TB = vT0("lastQ2") - .2, TC = vT0("basilB") - .2;
    xVis(s.P2, t < TB); xVis(s.P1, xIn(t, TB, TC)); xVis(s.P3, t >= TC);
    // PA: the candle (Heart asks Pip; Pip shows it)
    if (t < TB) { const tA = xW("pipA", "air", .05), tCv = xW("pipA", "cover", .3), tO = xW("pipA", "out", .55), tS = xW("pipA", "space", .92), tX = tS + .8;
      eCam(s.c2, t, [[t0, 560, 520, 1.05], [tCv - .3, 560, 520, 1.05], [tCv + .7, 520, 560, 1.22], [tS - .3, 520, 560, 1.22], [tS + .7, 780, 500, 1]]);
      tf(s.cand, "translate(440 820)"); s.cand.run(t, tCv, tO + .1); popAt(s.guess, 440, 130, t, t0 + .25); op(s.guess, 1 - ramp(t, tX - .15, tX)); popAt(s.fire, 440, 125, t, tX); popAt(s.needs, 440, 260, t, tA);
      popAt(s.lOut, 640, 560, t, tO + .35); op(s.lOut, ramp(t, tO + .3, tO + .45) * (1 - ramp(t, tS - .2, tS + .1)));
      s.insSt.go(t, t * 5); tf(s.insSun, "translate(0 10)"); popAt(s.ins, 1010, 470, t, tS - .1); popAt(s.noAir, 1010, 190, t, tS + .2); }
    // PB: last time's question
    if (xIn(t, TB, TC)) { const tL = xW("lastQ2", "last", .1), tWh = xW("lastQ2", "what", .22), tSun = xW("lastQ2", "sun", .42), tStn = xW("lastQ2", "station", .78), tBg = xW("lastQ2", "big", .88);
      s.st1.go(t, t * 6); s.stn.run(t); eCam(s.c1, t, [[TB, 760, 470, 1.06], [tSun, 760, 470, 1.02], [tStn, 700, 480, 1], [TC, 700, 480, 1]]);
      popAt(s.lq, 640, 70, t, tL - .1); popAt(s.qn, 1000, 195, t, tWh, .95);
      tf(s.sun, `translate(1080 500) scale(${Math.max(0, pop(t, tSun - .1)).toFixed(3)})`); eQRun(s.q, 760, 480, t, tSun + .5);
      tf(s.stn, `translate(330 800) scale(${(.6 * Math.max(0, pop(t, tStn - .25))).toFixed(3)})`); popAt(s.lStn, 330, 862, t, tStn + .1);
      const kb = Math.max(0, pop(t, tBg - .25)); s.bub.at(380, 270, 486, 480, kb); s.sp.run(t, 1e9, 1); }
    // PC: Basil, the opposite, Momo's idea; the dive
    if (t >= TC) { const tSp = xW("basilB", "splits", .2), tSm = xW("basilB", "smaller", .7), tOp = xW("heartB", "opposite", .7),
        tJ = xW("momoA", "joining", .05), tSu = xW("momoA", "sun", .5), tMb = xW("momoA", "maybe", .3), tJ2 = xW("momoA", "join", .8), tGo = xW("go", "shrink", .3);
      s.st3.go(t, t * 6); eCam(s.c3, t, [[TC, 640, 470, 1.08], [tSp + .6, 640, 470, 1.04], [tJ, 700, 470, 1], [tGo - .1, 740, 480, 1], [tGo + 1.4, 1110, 715, 2.4]]);
      tf(s.big, `translate(300 420) scale(${Math.max(0, pop(t, TC + .1)).toFixed(3)})`); s.big.run(t, tSp + .3, 1);
      popAt(s.lBig, 300, 235, t, TC + .3); op(s.lBig, ramp(t, TC + .25, TC + .4) * (1 - ramp(t, tSp + .2, tSp + .5)));
      popAt(s.two, 300, 650, t, tSm); tf(s.opp, `translate(640 420) scale(${Math.max(0, pop(t, tOp - .1)).toFixed(3)})`); popAt(s.lOpp, 640, 305, t, tOp);
      const kb = Math.max(0, pop(t, tJ - .2)); s.bub3.at(1000, 370, 1110, 715, kb); s.jn.run(t, t < tJ2 - .4 ? tJ + 1.1 : tJ2 + .5, 1); popAt(s.lJn, 1000, 585, t, tJ + 1.1);
      tf(s.sun3, `translate(1110 715) scale(${Math.max(0, pop(t, tSu - .1)).toFixed(3)})`); popAt(s.idea, 540, 800, t, tMb, .95);
      // 18 Dec 2026: the notes fade as the camera dives into the Sun, so nothing big and white slides under the caption
      const kG = 1 - ramp(t, tGo - .1, tGo + .45); [s.idea, s.two, s.lOpp, s.lJn].forEach(e => op(e, (+e.getAttribute("opacity") || 0) * kG)); op(s.opp, kG); op(s.big, kG); op(s.bub3, kG); }
    s.rail.run(t, t0 + .2, SC.lastQ.t1); };
  return s; })();

/* ======================================================================================================================
   versus (vs1, vs2, vs5): FISSION next to FUSION. Left (violet): the power station, a zoom bubble on a big atom (uranium) splitting.
   Right (orange): the Sun, a zoom bubble on two hydrogen nuclei joining. Heart names "fission" and asks "what's different?" (a "?");
   Pip says it (the camera goes to each side on his words); Basil: "a tiny bit of mass ... becomes lots of energy" (both bloom). */
S.versus = (() => { const s = scene("versus", "#240046", "#3c096c"), st = xWhole(s);
  s.cam = nG(st); el("rect", {x: -900, y: -900, width: 1710, height: 3000, fill: xGrad([[0, "#3c096c"], [1, "#10002b"]])}, s.cam); el("rect", {x: 810, y: -900, width: 1900, height: 3000, fill: xGrad([[0, "#e85d04"], [1, "#9d0208"]])}, s.cam);
  s.stF = suStars(s.cam, 60, 23); el("rect", {x: -900, y: 830, width: 1710, height: 600, fill: "#1b1035"}, s.cam);
  el("path", {d: "M810 -300 V1300", stroke: "#fff", "stroke-width": 8, "stroke-dasharray": "34 22", opacity: .55}, s.cam);
  s.stn = vStn(s.cam); s.sun = sSun(s.cam, 125, {prom: 3});
  s.bF = vBubble(s.cam, 150, "#10002b"); s.sp = vSplit(s.bF.c, {r: 60, sd: 13}); s.bU = vBubble(s.cam, 150, "#9d0208"); s.jn = vJoin(s.bU.c, 38);
  s.lU = g19Label(s.cam, "big atoms: uranium", "#7b2cbf", 38); s.lH = g19Label(s.cam, "smallest atoms: hydrogen", "#e85d04", 38);
  s.hF = chip(st, "FISSION: splitting", "#7b2cbf", {fs: 46}); s.hU = chip(st, "FUSION: joining", "#e85d04", {fs: 46});
  s.q = eQ(st, 170, "#ffd60a"); s.mass = chip(st, "a tiny bit of mass → lots of energy", "#2d6a4f", {fs: 38});
  s.rail = vRail(s.stage, {x: [650, 810, 970], h: 190});
  s.run = t => { const t0 = SC.versus.t0, tSt = xW("vs1", "nuclear", .15) /* FIX 18 Dec 2026: the station lands on "nuclear", just after the cut (the split was empty for 1.3 s) */, tSu = xW("vs1", "sun", .45), tFi = xW("vs1", "fission", .7), tDf = xW("vs1", "different", .9),
      tSp = xW("vs2", "splits", .2), tUr = xW("vs2", "uranium", .4), tFu = xW("vs2", "fusion", .55), tJo = xW("vs2", "joins", .65), tHy = xW("vs2", "hydrogen", .9),
      t5 = vT0("vs5"), tS2 = xW("vs5", "split", .1), tJ2 = xW("vs5", "join", .2), tMa = xW("vs5", "mass", .45), tEn = xW("vs5", "energy", .9);
    s.stF.go(t, t * 5); s.stn.run(t);
    eCam(s.cam, t, [[t0, 810, 480, 1], [t5 - .2, 810, 480, 1], [t5 + 1.2, 810, 470, 1.04]]);
    tf(s.stn, `translate(330 830) scale(${(.5 * Math.max(0, pop(t, tSt - .3))).toFixed(3)})`); tf(s.sun, `translate(1300 650) scale(${Math.max(0, pop(t, tSu - .2)).toFixed(3)})`);
    s.bF.at(330, 290, 470, 575, Math.max(0, pop(t, tFi - .3))); s.bU.at(1250, 300, 1300, 560, Math.max(0, pop(t, tFu - .3)));
    s.sp.run(t, t < tS2 ? tSp + .5 : tS2 + .4, 1); s.jn.run(t, t < tJ2 ? tJo + .6 : tJ2 + .6, 1);
    if (t > tEn - .1) { s.sp.fl.run(t, tEn, 0, 0, .3); s.jn.fl.run(t, tEn, 0, 0, .3); }
    popAt(s.lU, 520, 470, t, tUr);   /* 18 Dec 2026: clear of the cooling tower's vapour */ popAt(s.lH, 1250, 490, t, tHy); [s.lU, s.lH].forEach(e => op(e, (e === s.lU ? ramp(t, tUr - .05, tUr + .1) : ramp(t, tHy - .05, tHy + .1)) * (1 - ramp(t, t5 - .1, t5 + .2))));
    popAt(s.hF, 360, 80, t, tFi); popAt(s.hU, 1180, 80, t, tFu); eQRun(s.q, 810, 470, t, tDf); op(s.q, ramp(t, tDf - .05, tDf + .1) * (1 - ramp(t, tSp - .3, tSp)));
    popAt(s.mass, 810, 500, t, tMa);
    s.rail.run(t, xSeg("vs2").t0 - .2, SC.versus.t1); };
  return s; })();

/* ======================================================================================================================
   lab (lab1 Momo, lab4 Heart, lab5 Pip, labQ Heart, labB Basil, lab6 Heart, lab7 Momo, lab8 Heart, lab9 Pip): fusion on Earth.
   L1 Earth and the Sun, "fusion on Earth?". L2 ITER (a tokamak drawn simply), its card read by Pip (7 members: India and the USA light
   up), bars: the Sun's core 15 vs ITER's plan 150 million °C (x10); Heart's "why?". L3 Basil: the Sun's weight squeezes its core
   (arrows); a machine on Earth can't (a cross), so: more heat. L4 NIF: 24 drawn beams of the 192 close on a tiny pellet; squeezed;
   one burst; bars 2.05 MJ in, 3.15 MJ out. L5 a plug and a socket: "?". L6 Pip: about 300 MJ of electricity for the lasers vs 3.15 MJ;
   still experiments; ITER's plan (2034, 2039); a power station: many years away. The rail throughout. */
S.lab = (() => { const s = scene("lab", "#10002b", "#240046"), st = xWhole(s);
  s.L1 = nG(st); s.c1 = nG(s.L1); eBg(s.c1, "#03001c", "#10002b"); s.s1 = suStars(s.c1, 90, 31); s.sun1 = sSun(s.c1, 115, {prom: 2}); s.e1 = g19Globe(s.c1, 200); s.e1.view(78, 15);
  s.q1 = eQ(s.c1, 170, "#ffd60a"); s.l1 = g19Label(s.c1, "fusion on Earth?", "#e85d04", 50); s.nts1 = g19Label(s.L1, "sizes not to scale", "#adb5bd", 30);
  s.L2 = nG(st); s.c2 = nG(s.L2); eBg(s.c2, "#0b132b", "#1c2541"); s.s2 = suStars(s.c2, 50, 33); s.tok = vTok(s.c2);
  s.iter = chip(s.L2, "ITER · FRANCE", "#3a86ff", {fs: 48}); s.bld = g19Label(s.c2, "being built", "#6c757d", 34);
  s.mem = mwCard(s.L2, 500, 330, {head: "ITER: THE PLAN", hcol: "#3a86ff", hfs: 30, fill: "#fffaf0"});
  xT(s.mem.c, 0, -30, "heat hydrogen to", 40, INK); xT(s.mem.c, 0, 50, "150 million °C", 58, "#ff4fa3"); xT(s.mem.c, 0, 115, "(in a ring of magnets)", 32, "#495057", {class: ""});
  s.memC = [["China", 0], ["EU", 0], ["India", "india"], ["Japan", 0], ["Korea", 0], ["Russia", 0], ["USA", "usa"]].map(([n, w], i) => { const g = nG(s.mem.c); const c = chip(g, n, w ? "#e85d04" : "#6c757d", {fs: 34}); op(c, 1); g.w = w; op(g, 0);   // 18 Dec 2026: the members list is no longer read, so it is hidden
    g.x = i < 4 ? -115 : 115; g.y = -95 + (i % 4) * 66; tf(g, `translate(${g.x} ${g.y})`); return g; });
  s.bS = vBar(s.L2, "the Sun's core: about 15 million °C", "#ff9f1c", 1000); s.bI = vBar(s.L2, "ITER's plan: 150 million °C", "#ff4fa3", 1000);
  s.x10 = xT(s.L2, 0, 0, "×10", 80, "#ffd60a"); s.qW = eQ(s.L2, 190, "#ffd60a");
  s.L3 = nG(st); s.c3 = nG(s.L3); eBg(s.c3, "#10002b", "#3c096c"); s.s3 = suStars(s.c3, 60, 35); s.sun3 = sSun(s.c3, 175, {prom: 3}); s.sq = vSqueeze(s.c3, 8, 300);
  s.lSq = g19Label(s.c3, "huge weight squeezes the core", "#7b2cbf", 38); s.tok3 = vTok(s.c3); s.no3 = xCross(s.c3, 52); s.lNo = g19Label(s.c3, "can't squeeze that hard", "#d62828", 38); s.lHt = g19Label(s.c3, "🌡️ so: more heat!", "#ff4fa3", 42);
  s.L4 = nG(st); s.c4 = nG(s.L4); eBg(s.c4, "#03001c", "#10002b"); s.s4 = suStars(s.c4, 70, 37); s.nif = vNif(s.c4);
  s.nifC = chip(s.L4, "NIF · CALIFORNIA, USA", "#3a86ff", {fs: 46}); s.dec = chip(s.L4, "DECEMBER 2022", "#e85d04", {fs: 46}); s.l192 = g19Label(s.L4, "192 laser beams (24 drawn)", "#0077b6", 36); s.lPel = g19Label(s.L4, "a tiny pellet of hydrogen fuel", "#6c757d", 34);
  s.bIn = vBar(s.L4, "laser light in: 2.05 MJ", "#7ad7ff", 560); s.bOut = vBar(s.L4, "fusion energy out: 3.15 MJ", "#ffd166", 560); s.src4 = povCard17(s.L4, "5 Dec 2022 · LLNL, US Department of Energy");
  s.L5 = nG(st); s.c5 = nG(s.L5); eBg(s.c5, "#fff3c4", "#ffe8a3"); s.plug = vPlug(s.c5); s.q5 = eQ(s.c5, 200, "#e85d04"); s.l5 = g19Label(s.c5, "fusion power now?", "#7b2cbf", 50);
  s.L6 = nG(st); s.c6 = nG(s.L6); eBg(s.c6, "#0b132b", "#1c2541"); s.s6 = suStars(s.c6, 50, 39);
  s.bE = vBar(s.L6, "electricity for the lasers: about 300 MJ", "#adb5bd", 1000); s.bF = vBar(s.L6, "fusion energy out: 3.15 MJ", "#ffd166", 1000);
  s.exp = chip(s.L6, "🔬 still experiments", "#2d6a4f", {fs: 48}); s.plan = eNote(s.L6, ["ITER's plan (ITER, 2024)", "research from 2034 · fusion fuel from 2039"], "#3a86ff", 40);
  s.far = chip(s.L6, "a fusion power station: many years away", "#7b2cbf", {fs: 40}); s.nif6 = vNif(s.c6);
  s.rail = vRail(s.stage);
  s.run = t => { const t0 = SC.lab.t0, T2 = vT0("lab4") - .15, T3 = vT0("labB") - .15, T4 = vT0("lab6") - .15, T5 = vT0("lab8") - .15, T6 = vT0("lab9") - .15;
    xVis(s.L1, t < T2); xVis(s.L2, xIn(t, T2, T3)); xVis(s.L3, xIn(t, T3, T4)); xVis(s.L4, xIn(t, T4, T5)); xVis(s.L5, xIn(t, T5, T6)); xVis(s.L6, t >= T6);
    if (t < T2) { s.s1.go(t, t * 6); eCam(s.c1, t, [[t0, 700, 480, 1.05], [T2, 640, 500, 1.15]]); s.e1.view(78 + (t - t0) * 9, 15); tf(s.e1, "translate(700 520) scale(.55)"); tf(s.sun1, "translate(-120 330) scale(3.1)");   // 18 Dec 2026: the Sun is far bigger than the Earth (it was drawn smaller)
      eQRun(s.q1, 990, 300, t, xW("lab1", "people", .5)); popAt(s.l1, 700, 760, t, xW("lab1", "fusion", .7)); popAt(s.nts1, 1000, 880, t, t0 + .4); }
    if (xIn(t, T2, T3)) { const tI = xW("lab4", "iter", .35), tCd = xW("lab4", "card", .85), tPl = xW("lab5", "plan", .45), tHu = xW("lab5", "hundred", .6), tTen = xW("lab5", "ten", .8), tCo = xW("lab5", "core", .95), tWhy = xW("labQ", "why", .6);
      s.s2.go(t, t * 4); s.tok.run(t, ramp(t, tHu, tHu + 1.5)); eCam(s.c2, t, [[T2, 620, 500, 1.15], [tCd, 560, 470, 1], [tPl, 560, 470, 1], [tPl + 1, 640, 600, .8]]); tf(s.tok, "translate(560 440) scale(.92)");
      popAt(s.iter, 520, 70, t, tI); popAt(s.bld, 560, 720, t, xW("lab4", "built", .5)); op(s.bld, ramp(t, xW("lab4", "built", .5) - .05, xW("lab4", "built", .5) + .1) * (1 - ramp(t, tPl - .3, tPl)));
      s.mem.run(t, 1470, 472, tCd, tTen + .2, 1);   /* 18 Dec 2026: right of the machine, under the key words (it covered the ring) */ s.memC.forEach(g => { const tw = g.w ? xW("lab5", g.w, .3) : 1e9, b = Math.sin(Math.PI * ramp(t, tw, tw + .7)); tf(g, `translate(${g.x} ${g.y}) scale(${(1 + .3 * b + (t > tw ? .08 : 0)).toFixed(3)})`); });
      const kb = ramp(t, tPl + .4, tPl + .8); op(s.bS, kb); op(s.bI, kb); tf(s.bS, "translate(120 700)"); tf(s.bI, "translate(120 840)"); s.bS.set(.1 * ease(ramp(t, tPl + .5, tPl + 1.2))); s.bI.set(.1 + .9 * ease(ramp(t, tHu, tHu + 2.2)));
      tf(s.x10, `translate(1190 ${830}) scale(${Math.max(0, pop(t, tTen)).toFixed(3)})`); op(s.x10, t > tTen - .05 ? 1 : 0); eQRun(s.qW, 1200, 330, t, tWhy); op(s.qW, ramp(t, tWhy - .05, tWhy + .1)); }
    if (xIn(t, T3, T4)) { const tH = xW("labB", "huge", .1), tSq = xW("labB", "squeezes", .25), tC = xW("labB", "can't", .55), tMo = xW("labB", "more", .85);
      s.s3.go(t, t * 5); eCam(s.c3, t, [[T3, 520, 470, 1.08], [tC - .3, 520, 470, 1.08], [tC + .7, 700, 470, 1]]); tf(s.sun3, "translate(330 430)"); tf(s.sq, "translate(330 430)"); s.sq.run(t, ramp(t, tH, tSq + .2));
      popAt(s.lSq, 330, 800, t, tSq); tf(s.tok3, `translate(900 420) scale(${(.5 * Math.max(0, pop(t, tC - .4))).toFixed(3)})`); s.tok3.run(t, ramp(t, tMo, tMo + 1));
      tf(s.no3, `translate(1090 300) scale(${Math.max(0, pop(t, tC + .2)).toFixed(3)})`); popAt(s.lNo, 900, 620, t, tC + .1); popAt(s.lHt, 900, 720, t, tMo); }
    if (xIn(t, T4, T5)) { const tN = xW("lab6", "national", .2), tD = xW("lab6", "twenty", .85), tL = xW("lab7", "lasers", .2), tS = xW("lab7", "squeezed", .3), tP = xW("lab7", "pellet", .45), tF = xW("lab7", "first", .55), tCa = xW("lab7", "came", .75), tPu = xW("lab7", "put", .95);
      s.s4.go(t, t * 4); eCam(s.c4, t, [[T4, 560, 470, 1.15], [tL - .3, 560, 470, 1.05], [tS, 560, 470, 1.2], [tF + .5, 560, 450, 1.2], [tCa, 480, 420, 1]]); tf(s.nif, "translate(560 440)"); s.nif.run(t, tL, tS + .2, tF);
      popAt(s.nifC, 560, 70, t, tN); popAt(s.dec, 180, 420, t, tD);   /* 18 Dec 2026 (round 2): left of the chamber (it sat on the ring), above the bars */ popAt(s.l192, 810, 860, t, tL + .3); op(s.l192, ramp(t, tL + .25, tL + .4) * (1 - ramp(t, tP - .2, tP)));
      popAt(s.lPel, 810, 860, t, tP); op(s.lPel, ramp(t, tP - .05, tP + .1) * (1 - ramp(t, tCa - .5, tCa - .2)));
      /* FIX 18 Dec 2026: the bars come in as the pellet label goes; "in" fills first, "out" grows past it on "came out" and is full
         well before the cut (it was still growing at the cut). The source card sits top left, clear of the chamber, for 1.6 s. */
      const kb = ramp(t, tCa - .5, tCa - .2); op(s.bIn, kb); op(s.bOut, kb); tf(s.bIn, "translate(120 730)"); tf(s.bOut, "translate(120 850)"); s.bIn.set(2.05 / 3.15 * ease(ramp(t, tCa - .4, tCa + .2))); s.bOut.set(ease(ramp(t, tCa + .1, tCa + 1)));
      { const a = tCa + .4; tf(s.src4, `translate(280 200) scale(${(.75 * Math.max(0, pop(t, a))).toFixed(3)})`); op(s.src4, on(t, a, T5, .3)); } }
    if (xIn(t, T5, T6)) { eCam(s.c5, t, [[T5, 700, 480, 1], [T6, 760, 480, 1.08]]); tf(s.plug, "translate(560 470)"); s.plug.run(t, T5 + .1); eQRun(s.q5, 1060, 300, t, xW("lab8", "plug", .5)); popAt(s.l5, 560, 760, t, xW("lab8", "fusion", .7)); }
    if (t >= T6) { const tHd = xW("lab9", "electricity", .35), tEx = 1e9, tMa = xW("lab9", "many", .85);   // 18 Dec 2026: cues follow Pip's shorter line
      s.s6.go(t, t * 4); eCam(s.c6, t, [[T6, 810, 480, 1], [T6 + 12, 790, 470, 1.05]]); tf(s.nif6, "translate(1300 480) scale(.36)"); s.nif6.run(t, xW("lab9", "lasers", .15) - .2, xW("lab9", "electricity", .35), xW("lab9", "fusion", .5)); /* FIX 18 Dec 2026: the small chamber replays the shot with Pip's words (lasers on, squeeze, a small flash on "fusion"); it sat empty and still. It sits lower, so its beams stay clear of the key words */
      const kb = ramp(t, T6 + .3, T6 + .7); op(s.bE, kb); op(s.bF, kb); tf(s.bE, "translate(110 330)"); tf(s.bF, "translate(110 470)"); s.bE.set(ease(ramp(t, T6 + .5, tHd + .4))); s.bF.set(.0105);
      popAt(s.exp, 520, 600, t, tEx); popAt(s.plan, 600, 790, t, tMa + .5, .95); popAt(s.far, 520, 90, t, tMa); }
    s.rail.run(t, t0, SC.lab.t1); };
  return s; })();

/* ======================================================================================================================
   eyes (safeQ / Short: sQs, safeM, momo1, usA). A: the playground; a thought bubble of our trip (light leaving the Sun for Earth); Heart's
   "?" on "energy". M (Momo): the Sun's light warming the whole Earth; an eye ("it could burn your eyes", a cross); binoculars gathering
   light into one bright spot. Momo's close-up (v1). U (Basil): HOW CAN WE STUDY THE SUN? ✗ sunglasses · ✓ special Sun filters (for
   scientists) · ✓ a spacecraft. The rail on Momo's and Basil's lines (not in the close-up). */
(function () { const s = S.eyes; if (!s) return; const st = s.A.parentNode; tf(s.set.sun, SHORT ? "translate(1380 0)" : "translate(1240 130)");   /* in a Short: left of the right-hand button zone */
  s.th = nG(s.camA); el("ellipse", xA({rx: 300, ry: 160, fill: "#fff"}), s.th); [[-130, 200, 30], [-190, 262, 18]].forEach(([x, y, r]) => el("circle", xA({cx: x, cy: y, r, fill: "#fff"}), s.th));
  s.thSun = sSun(s.th, 62, {halo: false, prom: 1}); tf(s.thSun, "translate(-170 0)"); s.thE = g19Globe(s.th, 52); s.thE.view(100, 10); tf(s.thE, "translate(185 0)"); s.thL = suLight(s.th, 15);
  s.qA = eQ(s.camA, 170, "#e85d04");
  s.M = nG(st); s.camM = nG(s.M); eBg(s.camM, "#03001c", "#10002b"); s.stM = suStars(s.camM, 70, 41);
  s.m1 = nG(s.camM); s.sunM = sSun(s.m1, 150, {prom: 2}); tf(s.sunM, "translate(330 480)"); s.earM = g19Globe(s.m1, 150); tf(s.earM, "translate(1180 480)"); s.earM.view(100, 10);
  s.rayM = el("path", {d: "M520 420 H990 M520 480 H990 M520 540 H990", stroke: "#ffe066", "stroke-width": 10, "stroke-dasharray": "30 26", "stroke-linecap": "round"}, s.m1);
  s.warmM = el("circle", {r: 165, fill: xGrad([[0, "#ff9f1c", 0], [.7, "#ff9f1c", .22], [1, "#ff7b00", .6]], "radialGradient", {cx: .5, cy: .5, r: .5}), opacity: 0}, s.m1); tf(s.warmM, "translate(1180 480)");
  s.lWarm = g19Label(s.m1, "enough to warm the whole Earth", "#e85d04", 42);
  s.m2 = nG(s.camM); s.beam = el("path", {d: "M-560 -420 L-40 -60 L40 -10 L-470 -520 Z", fill: "#fff3b0", opacity: .55}, s.m2); s.eye = vEye(s.m2); s.xE = xCross(s.m2, 70); s.lEye = g19Label(s.m2, "it could burn your eyes", "#d62828", 46);
  s.m3 = nG(s.camM); s.rays3 = [-150, -100, -50, 0, 50, 100, 150].map(y => el("path", {d: `M-640 ${y} L-150 ${f1(y * .22)}`, stroke: "#ffe066", "stroke-width": 9, "stroke-dasharray": "26 22", "stroke-linecap": "round"}, s.m3));
  s.bin = sBinoc(s.m3, 1.7); tf(s.bin, "rotate(90)"); s.spot = el("circle", {cx: 200, r: 70, fill: xGrad([[0, "#fffbe6", 1], [.4, "#ffe066", .8], [1, "#ffe066", 0]], "radialGradient", {cx: .5, cy: .5, r: .5})}, s.m3);
  s.lBin = g19Label(s.m3, "binoculars gather even more light", "#d62828", 42);
  s.U = nG(st); s.camU = nG(s.U); eBg(s.camU, "#fff3c4", "#ffe8a3"); s.cardU = xCard(s.camU, "HOW CAN WE STUDY THE SUN?", "#3a86ff", 1240, 560);
  s.rowsU = [["sunglasses", false], ["special Sun filters (for scientists)", true], ["a spacecraft", true]].map(([n, ok], i) => { const g = nG(s.cardU); const m = ok ? xTick(g, 34) : xCross(g, 30); tf(m, "translate(-545 0)");
    const ic = nG(g, {transform: "translate(-430 0)"}); if (i === 0) emo(ic, 0, 0, 84, "🕶️"); if (i === 1) { el("circle", xA({r: 44, fill: "#212529"}), ic); el("circle", {r: 28, fill: "#ffb703", opacity: .6}, ic); } if (i === 2) tf(sProbe(ic, .3), "translate(-55 0)");
    xT(g, -350, 17, n, 46, ok ? "#2d6a4f" : "#d62828", {class: "", "text-anchor": "start"}); g.y = -110 + i * 135; return g; });
  s.rail = vRail(s.stage);
  s.run = t => { const t0 = SC.eyes.t0, q = vId("safeQ", "sQs"), tM = vT0("safeM") - .15, m1 = xSeg("momo1"), tMe = m1 ? m1.t0 - .3 : vT0("usA") - .2, tU = vT0("usA") - .2;
    const cu = xCUrun(s.cuM, "momo1", t); if (cu) eQRun(s.qM, 1230, 200, t, xW("momo1", "how", .3));
    xVis(s.A, t < tM); xVis(s.B, false); op(s.down, 0); op(s.nvS, 0); op(s.eyeC, 0); xVis(s.M, xIn(t, tM, tMe)); xVis(s.U, t >= tU);
    if (t < tM) { const tTr = xW(q, "trip", .35), tEn = xW(q, "energy", .7); eCam(s.camA, t, [[t0 - .5, 900, 540, 1.05], [tM, 920, 520, 1.12]]);
      s.bud.forEach((b, i) => xShow(b, [700, 900, 1100][i], 900, 300, "sit", t, {flip: i === 2})); op(s.set.patch, .55 + .25 * Math.sin(t * 2));
      tf(s.th, `translate(900 330) scale(${Math.max(0, pop(t, tTr - .1)).toFixed(3)})`); op(s.th, t > tTr - .15 ? 1 : 0); s.thL.run(t, lerp(-105, 130, ((t - tTr) * .55) % 1), 0, 1);
      eQRun(s.qA, 1230, 300, t, tEn); }
    if (xIn(t, tM, tMe)) { const id = "safeM", tW = xW(id, "warm", .15), tBu = xW(id, "burn", .45), tBi = xW(id, "binoculars", .7);
      s.stM.go(t, t * 5); xVis(s.m1, t < tBu - .2); xVis(s.m2, xIn(t, tBu - .2, tBi - .15)); xVis(s.m3, t >= tBi - .15);
      eCam(s.camM, t, [[tM, 760, 480, 1], [tBu - .2, 800, 480, 1.05], [tBu - .19, 810, 480, 1], [tBi - .15, 810, 480, 1], [tMe, 830, 480, 1.06]]);
      set(s.rayM, "stroke-dashoffset", f1(-t * 110)); op(s.warmM, ramp(t, tW, tW + 1) * (.8 + .2 * Math.sin(t * 3))); popAt(s.lWarm, 760, 180, t, tW + .1);
      tf(s.m2, "translate(810 520)"); tf(s.eye.ir, `translate(${f1(8 * Math.sin(t * .9))} ${f1(4 * Math.sin(t * 1.3))})`); op(s.beam, .45 + .15 * Math.sin(t * 6));
      tf(s.xE, `translate(0 0) scale(${Math.max(0, pop(t, xW(id, "eyes", .55))).toFixed(3)})`); popAt(s.lEye, 0, -300, t, tBu);
      tf(s.m3, "translate(860 520)"); s.rays3.forEach(r => set(r, "stroke-dashoffset", f1(-t * 140))); set(s.spot, "r", f1(60 + 14 * Math.sin(t * 7))); op(s.spot, ramp(t, xW(id, "gather", .8), xW(id, "gather", .8) + .4));
      popAt(s.lBin, -50, -300, t, xW(id, "gather", .8)); }
    if (t >= tU) { const id = "usA"; eCam(s.camU, t, [[tU, 760, 470, 1.04], [tU + 6, 760, 480, 1]]); popAt(s.cardU, SHORT ? 810 : 720, 450, t, tU, .95);
      s.rowsU.forEach((g, i) => { const x = xW(id, ["sunglasses", "filters", "spacecraft"][i], .25 + i * .3); op(g, ramp(t, x - .1, x + .1)); tf(g, `translate(${f1(-40 * (1 - ramp(t, x - .1, x + .2)))} ${g.y})`); }); }
    s.rail.run(t, tM + .15, SC.eyes.t1); if (cu) op(s.rail, 0); };
})();

/* worldUS (us1 / Short us1s: Heart; us2 / Short us2s: Pip). A: the USA; NASA's pin on "NASA's"; on "Parker" the probe itself in a
   window. B (Pip reads its record): the probe swoops in close to the Sun; DECEMBER 2024; "about 6 million km" from the surface; faster
   than anything people have built; NASA's card; its 30th close pass (1 Dec 2026). Pip's cameo, bottom right (episode). */
(function () { const s = S.worldUS; if (!s) return; const M = GEO25.US;
  s.win = mwCard(s.A, 400, 300, {head: "PARKER SOLAR PROBE", hcol: "#0b3d91", hfs: 30, fill: "#10002b"}); s.winSun = sSun(s.win.c, 150, {halo: false}); tf(s.winSun, "translate(-260 40)"); s.winP = sProbe(s.win.c, .42); tf(s.winP, "translate(20 30)");
  s.dec2 = chip(s.B, "DECEMBER 2024", "#e85d04", {fs: 50}); s.pip = vRail(s.stage, {who: ["pip"], x: [1630], h: 210});
  s.run = t => { const u1 = vId("us1", "us1s"), u2 = vId("us2", "us2s"), a = (w, f) => xW(u1, w, f), b = (w, f) => xW(u2, w, f), t0 = SC.worldUS.t0, tB = vT0(u2) - .2,
      tn = a("nasa's", .3), tp = a("parker", .45), tD = b("december", .05), tFl = b("flew", .3), tSix = b("six", .45), tSu = b("surface", .75), tFa = xHas(u2, "faster") ? b("faster", .8) : 1e9, tEnd = SC.worldUS.t1;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    eCam(s.camA, t, [[t0, 810, 480, 1], [tn - .2, 790, 470, 1.1], [tn + 1, M.dc[0] - 160, M.dc[1] + 40, 1.6]]);
    g19PinRun(s.pin, M.dc[0], M.dc[1], t, tn, .8); popAt(s.lDC, M.dc[0] - (SHORT ? 150 : 60), M.dc[1] + 60, t, tn + (SHORT ? 1 : .3));
    popAt(s.lbl, 800, 160, t, t0 + .1); op(s.lbl, ramp(t, t0, t0 + .2) * (1 - ramp(t, tn - .2, tn + .2))); popAt(s.nasa, SHORT ? 600 : 520, SHORT ? 760 : 820, t, tn + .2); op(s.dec, 0);
    s.win.run(t, SHORT ? 600 : 1150, SHORT ? 210 : 280, tp, 1e9, SHORT ? 1.1 : 1); s.winP.firstChild && tf(s.winP, `translate(${f1(20 + 10 * Math.sin(t * 1.4))} ${f1(30 + 6 * Math.sin(t * 2))})`);
    // B: the probe near the Sun
    const kf = ease(ramp(t, tFl - .2, tSix + .6)), kq = ease(ramp(t, tFa - .2, tFa + 1.2));
    eCam(s.camB, t, [[tB, 900, 520, 1.05], [tFl - .2, 900, 520, 1.05], [tSix + .6, 760, 480, 1.2], [tFa - .2, 760, 480, 1.2], [tFa + 1.2, 860, 500, 1.06]]);
    const px = lerp(980, 560, kf) + 80 * kq, py = lerp(300, 470, kf) + (SHORT ? 300 : 150) * kq; tf(s.probe, `translate(${f1(px)} ${f1(py + 6 * Math.sin(t * 1.7))}) rotate(${f1(-8 * kq)})`);   // 18 Dec 2026: the probe stays above the 30th-pass card
    popAt(s.lSh, px - 40, py - 150, t, tB + .5, SHORT ? 1.3 : 1); op(s.lSh, ramp(t, tB + .45, tB + .6) * (1 - ramp(t, tSix - .3, tSix)));
    s.speed.forEach((l, i) => { tf(l, `translate(${f1(px + 330)} ${f1(py - 120 + 40 * i)}) rotate(-70)`); op(l, (kf > 0 && kf < 1) || (kq > 0 && kq < 1) ? .8 : 0); });
    op(s.dArr, ramp(t, tSix - .2, tSix + .1) * (1 - ramp(t, tSu + .6, tSu + .9))); popAt(s.lD, 400, 720, t, tSix); op(s.lD, ramp(t, tSix - .05, tSix + .1) * (1 - ramp(t, tSu + .6, tSu + .9)));
    popAt(s.nts, SHORT ? 600 : 1340, SHORT ? 0 : 880, t, tSix, SHORT ? 1.4 : 1); popAt(s.dec2, SHORT ? 560 : 330, SHORT ? 240 : 200, t, tD);
    op(s.dec2, ramp(t, tD - .05, tD + .1) * (1 - ramp(t, tSu, tSu + .3)));
    popAt(s.card, SHORT ? 600 : 780, SHORT ? 900 : 150, t, tSu + .2, SHORT ? 1 : .84); popAt(s.fast, SHORT ? 600 : 1000, SHORT ? 640 : 320, t, tFa);
    if (SHORT) op(s.c29, 0); else pCard(s.c29, t, tSu + .3, tEnd, 880);
    s.pip.run(t, SHORT ? 1e9 : tB + .1, tEnd); };
})();

/* worldIN (in1 Heart; in2 Momo). A: India; on "Aditya" the spacecraft in a window; ISRO's pin (Bengaluru). B (Momo): at L1,
   watching the Sun all day, every day. C: AUGUST 2026 · ISRO: tiny bright spots, hours before a big burst (a flare). D (Momo's "an early
   warning for satellites"; 18 Dec 2026: Basil's in3 folded into her line). Momo's cameo, bottom right. */
(function () { const s = S.worldIN; if (!s) return; const M = GEO25.IN;
  s.win = mwCard(s.A, 400, 300, {head: "ADITYA-L1", hcol: "#e85d04", hfs: 30, fill: "#10002b"}); s.winA = sAditya(s.win.c, .5); s.winSt = suStars(s.win.c, 25, 43);
  s.mo = vRail(s.stage, {who: ["momo"], x: [1630], h: 200}); s.ba = vRail(s.stage, {who: ["basil"], x: [1630], h: 210});
  s.run = t => { const t0 = SC.worldIN.t0, a = (w, f) => xW("in1", w, f), m = (w, f) => xW("in2", w, f), c = (w, f) => xW("in2", w, f),
      tB = vT0("in2") - .15, tC = m("august", .4) - .1, tD = m("warning", .86) - .15, ti = a("isro", .45), tAd = a("aditya", .2);
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    /* 18 Dec 2026 (round 2): nothing sits on Indian land. The ADITYA-L1 window and the ISRO chip are over the Arabian Sea (bottom left
       and top left), the Bengaluru label over the Bay of Bengal; the key-word shelf and the brand tag step aside (the map hook below). */
    eCam(s.camA, t, [[t0, 760, 505, 1], [ti, 760, 505, 1], [ti + 1.2, M.blr[0] + 40, M.blr[1] - 105, 1.6]]);   /* India's tip stays above the captions */ g19PinRun(s.pin, M.blr[0], M.blr[1], t, ti, .8); popAt(s.lB, M.blr[0] + 215, M.blr[1] + 10, t, ti + .3);
    popAt(s.isro, SHORT ? 810 : 100, SHORT ? 140 : 300, t, ti + .1); s.win.run(t, SHORT ? 1090 : 240, SHORT ? 330 : 740, tAd, 1e9, 1); s.winSt.go(t, t * 8); tf(s.winA, `translate(${f1(8 * Math.sin(t * 1.2))} ${f1(10 + 6 * Math.sin(t * 1.7))}) rotate(${f1(4 * Math.sin(t * .8))})`);
    eCam(s.camB, t, [[tB, 810, 480, 1], [tB + 2.5, 810, 480, 1], [tB + 3.5, 1150, 480, 1.4], [tC, 1150, 480, 1.4]]);
    tf(s.ad, `translate(1240 400) scale(${Math.max(0, pop(t, tB + .3)).toFixed(3)})`); op(s.view, .2 * ramp(t, m("watches", .1), m("watches", .1) + .5) * (.75 + .25 * Math.sin(t * 3)));
    popAt(s.lL1, 1220, 560, t, tB + .6); popAt(s.lKm, 1250, 640, t, tB + 1.4); popAt(s.nts, 560, 740, t, tB + .8);
    popAt(s.all, 810, 120, t, m("all", .3)); pCard(s.cB, t, tB + 2.6, tC, 740);
    const tbu = m("bursts", .85); eCam(s.camC, t, [[tC, 810, 480, 1], [tbu - .3, 810, 480, 1.1], [tbu + .8, 960, 330, 1.25]]);
    s.dots.forEach((d, i) => { const ta = m("tiny", .65) + d.p * 1.6, u = t - ta; op(d.e, u > 0 && u < .9 ? Math.sin(Math.PI * u / .9) : 0); });
    popAt(s.lDots, 270, 760, t, m("tiny", .65)); op(s.lDots, ramp(t, m("tiny", .65) - .05, m("tiny", .65) + .1) * (1 - ramp(t, tbu - .2, tbu))); popAt(s.hrs, 300, 850, t, m("hours", .62)); popAt(s.aug, 810, 90, t, tC + .1);
    const kf = ease(ramp(t, tbu - .1, tbu + 1.1)); [s.flareG, s.flare, s.flare2].forEach((f, i) => { set(f, "stroke-dasharray", `${f1(760 * kf)} 800`); op(f, kf > 0 ? [.55, .95, .9][i] * (1 - .15 * Math.sin(t * 6 + i)) : 0); }); popAt(s.lFl, 1230, 590, t, tbu + .3, .85);
    eCam(s.camD, t, [[tD, 810, 480, 1], [tD + 5, 760, 500, 1.1]]); const ang = (t - tD) * .25; tf(s.sat, `translate(${f1(560 + 420 * Math.cos(-1 - ang))} ${f1(700 + 420 * Math.sin(-1 - ang))}) rotate(-20)`);
    tf(s.tk, `translate(1300 330) scale(${Math.max(0, pop(t, c("satellites", .95) + .3)).toFixed(3)})`); popAt(s.safe, SHORT ? 1080 : 800, SHORT ? 260 : 90, t, c("satellites", .95), SHORT ? 1 : .92);
    s.mo.run(t, tB + .1, SC.worldIN.t1); };
})();

/* turn (momo2 Momo's close-up; turnP Pip; turnB Basil). A: from Momo's face a line of light runs back across space to the Sun's surface
   (8 minutes 20 seconds), then zigzags in to the core (many thousands of years, bouncing). P (Basil): the Great Pyramid; bars: the
   pyramid about 4,500 years, this sunshine's energy many thousands of years. The rail on Pip's and Basil's lines. */
(function () { const s = S.turn; if (!s) return; const st = s.A.parentNode;
  s.t820 = chip(st, "8 minutes 20 seconds", "#0077b6", {fs: 50}); s.lSp = g19Label(s.cam, "through space", "#0077b6", 38); s.lBo = g19Label(s.cam, "bouncing inside the Sun", "#d00000", 38);
  s.P = nG(st); s.camP = nG(s.P); eBg(s.camP, "#ffd6a5", "#fdffb6"); el("path", {d: "M-700 770 Q200 700 900 770 T2600 760 V1500 H-700 Z", fill: "#e9c46a"}, s.camP);
  s.pyr = nG(s.camP, {transform: "translate(520 780)"}); el("path", xA({d: "M-330 0 L0 -360 L330 0 Z", fill: "#f4d58d"}), s.pyr); el("path", {d: "M0 -360 L330 0 L70 0 Z", fill: "#d4a373", opacity: .8}, s.pyr);
  for (let i = 1; i < 6; i++) el("path", {d: `M${-330 + i * 55} ${-i * 60} H${330 - i * 55}`, stroke: "#bc6c25", "stroke-width": 3, opacity: .5}, s.pyr);
  s.heatP = [0, 1, 2].map(i => el("path", {d: "M0 0 q-12 -26 0 -52 t0 -52", fill: "none", stroke: "#ffffff", "stroke-width": 6, "stroke-linecap": "round", opacity: 0}, s.camP));
  s.bP = vBar(s.P, "Great Pyramid: about 4,500 years old", "#bc6c25", 1000, 36); s.bS = vBar(s.P, "this sunshine's energy: many thousands of years", "#e85d04", 1000, 36); s.arS = arrowG(s.P, "#e85d04");
  s.rail = vRail(s.stage);
  s.run = t => { const t0 = SC.turn.t0, tA = vT0("turnP") - .3, p = (w, f) => xW("turnP", w, f), tP = vT0("turnB") - .2, tb = p("but", .45), tBo = p("bouncing", .8), tSu = p("sun", .95);
    if (xCUrun(s.cuM, "momo2", t)) { eQRun(s.qM, 1120, 250, t, xW("momo2", "how", .7)); tf(s.clk, `translate(1230 470) rotate(${f1(Math.sin(t * 3) * 8)})`); }   // 18 Dec 2026: "?" clear of the key-word shelf
    xVis(s.A, xIn(t, tA, tP)); xVis(s.P, t >= tP); s.cut.run(t, 0); op(s.mo, 0); op(s.t8, 0); op(s.tK, 0);
    eCam(s.cam, t, [[tA, 1350, 480, 1.5], [tA + .4, 1350, 480, 1.5], [p("minutes", .3), 900, 480, 1], [tb, 900, 480, 1], [tb + 1.2, 380, 480, 1.55]]);
    tf(s.earth, "translate(1480 500)"); s.earth.view && s.earth.view(100 + (t - t0) * 6, 10);
    set(s.l1, "stroke-dashoffset", f1(940 * (1 - ease(ramp(t, tA + .4, p("seconds", .45)))))); set(s.l2, "stroke-dashoffset", f1(700 * (1 - ease(ramp(t, tb + .3, tBo + .4)))));
    popAt(s.t820, 900, 240, t, p("eight", .2)); op(s.t820, ramp(t, p("eight", .2) - .05, p("eight", .2) + .1) * (1 - ramp(t, tb + .5, tb + .8)));
    popAt(s.lSp, 1000, 560, t, p("space", .4)); op(s.lSp, ramp(t, p("space", .4) - .05, p("space", .4) + .1) * (1 - ramp(t, tb + .5, tb + .8)));
    popAt(s.lBo, 330, 300, t, tBo); tf(s.core, "translate(120 480)"); op(s.core, .9 * Math.max(0, Math.sin(Math.PI * ramp(t, tSu - .3, tSu + 1.6)))); tf(s.he, `translate(120 480) scale(${Math.max(0, pop(t, tSu)).toFixed(3)})`);
    showCard(s.nts, t, tA + .5, tBo - .25, 130);
    if (t >= tP) { const tOl = xW("turnB", "older", .35), tPy = xW("turnB", "pyramids", .6); eCam(s.camP, t, [[tP, 700, 520, 1.08], [tP + 4, 640, 500, 1]]);
      s.heatP.forEach((h, i) => { const u = ((t - tP) * .5 + i * .33) % 1; tf(h, `translate(${200 + i * 300} ${760 - 50 * u})`); op(h, .5 * Math.sin(Math.PI * u)); });
      const kb = ramp(t, tP + .2, tP + .5); op(s.bP, kb * ramp(t, tPy - .3, tPy)); op(s.bS, kb); tf(s.bP, "translate(100 330)"); tf(s.bS, "translate(100 200)");
      s.bS.set(ease(ramp(t, tOl - .3, tOl + 1.2))); s.bP.set(.05); tf(s.arS, `translate(1140 200) scale(${(.7 * ramp(t, tOl + 1, tOl + 1.3)).toFixed(3)})`); }
    s.rail.run(t, tA + .3, SC.turn.t1); };
})();

/* recap (tb Heart; tbB Basil; tbM Momo; tbP Pip). A: Textbook links and the P6 book. B (Heart asks; Basil): PRIMARY 6, the Sun and
   the Earth, "?" on "what"; on Basil's "heat" and "light" the two arrows; the definition card. C: the board (things: the Sun, leaf, solar
   panel; energy rows) lights on Basil's, Momo's and Pip's words. The rail throughout. */
(function () { const s = S.recap; if (!s) return; const st = s.A.parentNode; s.qR = eQ(s.camB, 160, "#ffd60a");
  s.rail = vRail(s.stage, {x: [1400, 1540, 1675]});
  s.run = t => { const a = (w, f) => xW("tb", w, f), t0 = SC.recap.t0, T1 = a("primary", .2) - .1, T2 = vT0("tbM") - .2, tH = xW("tbB", "heat", .5), tL = xW("tbB", "light", .8);
    xVis(s.A, t < T1); xVis(s.B, xIn(t, T1, T2)); xVis(s.C, t >= T2);
    popAt(s.tA, 760, 300, t, t0 - .45); popAt(s.bk, 760, 640, t, t0 - .2); 
    eCam(s.camB, t, [[T1, 860, 520, .9], [T2, 860, 530, .96]]); popAt(s.cB, 760, 90, t, T1 + .1); popAt(s.def, 700, 250, t, tL + .4, .9);
    eQRun(s.qR, 810, 640, t, a("what", .7)); op(s.qR, ramp(t, a("what", .7) - .05, a("what", .7) + .1) * (1 - ramp(t, tH - .3, tH)));
    s.arB.forEach((q, i) => { const w = i ? tL : tH; tf(q, `translate(${780 + i * 30} ${600 + i * 90}) scale(${(2.2 * ramp(t, w, w + .4)).toFixed(3)} 1.4)`); });
    s.lhB.forEach((c, i) => popAt(c, 810, 520 + i * 230, t, i ? tL : tH));
    const tp = xW("tbM", "plants", .2), tf2 = xW("tbM", "food", .6), tph = xW("tbM", "photosynthesis", .85), ts = xW("tbP", "solar", .2), tel = xW("tbP", "electrical", .8);
    eCam(s.cam, t, [[T2, 760, 560, .82], [tp, 760, 560, .82], [tel + .6, 780, 560, .8]]);
    s.th.forEach((g, i) => { const x = [T2, tp, ts][i]; op(g, i === 0 ? ramp(t, T2, T2 + .3) : .25 + .75 * ramp(t, x - .1, x + .1)); });
    s.en.forEach((c, i) => popAt(c, [260, 760, 1220][i], i === 1 ? 870 : 750, t, [T2 + .3, tf2, tel][i], .9)); popAt(s.pri, 260, 640, t, T2 + .5, .85);   // 18 Dec 2026: no pill touches another
    s.ar.forEach(q => op(q, 0)); op(s.rowT, ramp(t, T2, T2 + .3)); op(s.rowE, ramp(t, T2, T2 + .3));
    s.rail.run(t, t0 + .2, SC.recap.t1); };
})();

/* try (try Heart; tryB Basil; tryP Pip; tryM Momo). A: two same cups, the same water; wrapped dark and white. B: in the morning sunshine
   on the ledge, the pupil and the grown-up wait in the shade; the clock goes from 9:00 to 9:30 (+30 minutes); Heart's "Which?"; Basil:
   "the same?". C (Pip): a thermometer in each cup (touch is not a fair way to judge warmth, P4): the dark one reads higher. D (Momo):
   A FAIR TEST card (only the colour changed). G: the light goes INTO the dark cloth and turns to heat (a warm glow); it bounces off the
   white cloth's surface. E: light colours on a hot day. No steam lines anywhere. Nobody looks at the Sun (it is never in the picture).
   The rail from Basil's line. (18 Dec 2026 fixes: thermometers, the grown-up stays, morning clock, rays bounce off the white cloth.) */
// a cup thermometer: a glass tube with a red column (g.set(k), k 0..1 of the scale) and ticks; its bulb at (0, 0)
function vCupTherm(p, h = 330) { const g = nG(p); g.h = h;
  el("rect", xA({x: -20, y: -h, width: 40, height: h, rx: 20, fill: "#ffffff", "stroke-width": 6}), g); el("circle", xA({r: 30, fill: "#e63946", "stroke-width": 6}), g);
  for (let i = 1; i < 6; i++) el("path", {d: `M20 ${f1(-h * i / 6 - 20)} H38`, stroke: INK, "stroke-width": 4}, g);
  g.col = el("rect", {x: -9, y: -60, width: 18, height: 70, rx: 9, fill: "#e63946"}, g);
  g.set = k => { const top = -40 - (h - 70) * clamp(k); set(g.col, "y", f1(top)); set(g.col, "height", f1(10 - top)); }; g.set(.3); return g; }
(function () { const s = S.try; if (!s) return; const st = s.A.parentNode;
  s.qT = eQ(s.camB, 150, "#e85d04"); s.same2 = g19Label(s.camB, "the same?", "#0077b6", 44);
  // B: the grown-up stays with the pupil in the shade (drawn just after the pupil); the clock reads 9:00 -> 9:30 in the morning
  s.adultB = g19Person(s.camB, {col: "#2a9d8f", h: 430, skin: "#c68642"}); s.camB.insertBefore(s.adultB, s.bot);
  s.hourH = [...s.clock.childNodes].find(e => e.getAttribute && e.getAttribute("d") === "M0 0 H50"); if (s.hourH) set(s.hourH, "d", "M0 0 H-52");
  [0, 3, 6, 9].forEach(h => { const a = h * Math.PI / 6; el("path", {d: `M${f1(88 * Math.sin(a))} ${f1(-88 * Math.cos(a))} L${f1(102 * Math.sin(a))} ${f1(-102 * Math.cos(a))}`, stroke: INK, "stroke-width": 8, "stroke-linecap": "round"}, s.clock); });
  s.am = xT(s.clock, 0, 50, "am", 30, "#6c757d", {class: ""});
  // C: thermometers, not a finger (touch can't judge warmth fairly); no steam lines
  s.thC = [vCupTherm(s.camC), vCupTherm(s.camC)]; op(s.fing, 0); s.wv.forEach(w => op(w, 0));
  s.lTh = g19Label(s.camC, "🌡️ thermometers", "#0077b6", 40);
  s.G = nG(st); s.camG = nG(s.G); eBg(s.camG, "#fff3c4", "#ffe8a3"); s.cupG = [sCup(s.camG, "#1d3557", 1.5), sCup(s.camG, "#f8f9fa", 1.5)];
  s.inR = [0, 1, 2].map(i => el("path", {d: `M${-260 + i * 70} -420 L${-40 + i * 40} -40`, stroke: "#ffd60a", "stroke-width": 12, "stroke-linecap": "round", "stroke-dasharray": "34 24"}, s.camG));
  s.outR = [0, 1, 2].map(i => el("path", {d: `M${300 + i * 70} -420 L${520 + i * 40} -40 L${700 + i * 70} -420`, fill: "none", stroke: "#ffd60a", "stroke-width": 12, "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-dasharray": "34 24"}, s.camG));
  s.hw = [0, 1, 2].map(i => el("path", {d: "M0 0 q-14 -30 0 -60 t0 -60", fill: "none", stroke: "#d00000", "stroke-width": 8, "stroke-linecap": "round", opacity: 0}, s.camG));
  /* 18 Dec 2026: the light comes from the upper left onto both cloths. Into the dark cloth: it stops at the cloth and the cloth glows warm
     (no steam lines). The white cloth: each ray meets the cloth's surface and bounces back off it (it never crosses the cloth). */
  { const P = (cx, ly) => [cx + 1.5 * (-74 + 12 * (ly + 140) / 110), 700 + 1.5 * ly];
    s.inR.forEach((r, i) => { const [x, y] = P(300, -120 + i * 30); set(r, "d", `M${f1(x - 240)} ${f1(y - 330)} L${f1(x + 4)} ${f1(y)}`); });
    s.outR.forEach((r, i) => { const [x, y] = P(900, -120 + i * 30); set(r, "d", `M${f1(x - 240)} ${f1(y - 330)} L${f1(x - 2)} ${f1(y)} L${f1(x - 330)} ${f1(y - 90)}`); });
    s.hitG = [0, 1, 2].map(i => { const [x, y] = P(900, -120 + i * 30); return el("circle", {cx: f1(x - 2), cy: f1(y), r: 14, fill: "#fff3b0", stroke: "#ffd60a", "stroke-width": 4}, s.camG); }); }
  s.glowG = sGlow(s.camG, 190, "#ff7b00", .75); s.lTake = g19Label(s.camG, "dark: takes in more light", "#1d3557", 40); s.lHeat = g19Label(s.camG, "→ heat", "#d00000", 44);
  s.lBounce = g19Label(s.camG, "white: bounces more light off", "#6c757d", 40);
  s.wear = g19Label(s.camE, "wear light colours on a hot day", "#2d6a4f", 46);
  s.rail = vRail(s.stage);
  s.run = t => { const a = (w, f) => xW("try", w, f), t0 = SC.try.t0, tB = a("leave", .32) - .1, tC = vT0("tryP") - .2, tD = vT0("tryM") - .2, m = (w, f) => xW("tryM", w, f),
      tG = m("take", .55) - .2, tE = m("wear", .8) - .15;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, xIn(t, tD, tG)); xVis(s.G, xIn(t, tG, tE)); xVis(s.E, t >= tE); xVis(s.F, false);
    const tw = a("wrap", .2); eCam(s.camA, t, [[t0, 810, 480, 1], [tw - .3, 810, 480, 1], [tw + .5, 1000, 520, 1.3]]); popAt(s.cA, 810, 90, t, t0);
    tf(s.kid, "translate(560 900) scale(.9)"); xBodyLife(s.kid, t); s.adult.go(1360, 900, {dir: -1, walk: false});
    const kf = ramp(t, a("fill", .25), a("fill", .25) + 1.2); s.cups.forEach((c, i) => { tf(c, `translate(${900 + i * 200} 640)`); op(c, t < tw ? 1 : 0); tf(c.firstChild.childNodes[1], `scale(1 ${Math.max(.01, kf).toFixed(3)})`); });
    s.cl.forEach((c, i) => { tf(c, `translate(${900 + i * 200} 640) scale(${t >= tw ? (1 + .15 * Math.exp(-(t - tw - i * .4) * 5) * (t > tw + i * .4 ? 1 : 0)).toFixed(3) : 0})`); op(c, t >= tw ? 1 : 0); });
    popAt(s.same, 1000, 300, t, a("same", .3)); op(s.same, ramp(t, a("same", .3) - .05, a("same", .3) + .1) * (1 - ramp(t, tw - .2, tw)));
    eCam(s.camB, t, [[tB, 860, 480, 1], [tC, 900, 500, 1.08]]); op(s.rays, .9 * ramp(t, tB, tB + .6)); s.cupsB.forEach((c, i) => tf(c, `translate(${1060 + i * 190} 640)`));
    tf(s.kidB, "translate(200 900) scale(.85)"); xBodyLife(s.kidB, t); tf(s.bot, "translate(80 900)"); s.adultB.go(370, 900, {dir: 1, walk: false}); popAt(s.shadeL, 330, 330, t, a("shade", .62)); popAt(s.sunL, 1150, 420, t, a("morning", .4));
    const th = a("half", .5), kh = ease(ramp(t, th, th + 1)); popAt(s.clock, 700, 260, t, th - .2, 1.05); set(s.hand, "transform", `rotate(${f1(180 * kh)})`); if (s.hourH) set(s.hourH, "transform", `rotate(${f1(15 * kh)})`); op(s.plus, ramp(t, th + .3, th + .6));
    eQRun(s.qT, 1155, 250, t, a("which", .85)); popAt(s.same2, 1155, 250, t, xW("tryB", "same", .2)); op(s.qT, ramp(t, a("which", .85) - .05, a("which", .85) + .1) * (1 - ramp(t, xW("tryB", "same", .2) - .2, xW("tryB", "same", .2))));
    eCam(s.camC, t, [[tC, 900, 480, 1], [tD, 920, 500, 1.06]]); s.cupsC.forEach((c, i) => tf(c, `translate(${560 + i * 520} 860)`));
    const tCh = xW("tryP", "check", .2), tWa = xW("tryP", "warmer", .8), kIn = ease(ramp(t, tCh - .1, tCh + .5)), kUp = ease(ramp(t, tCh + .7, tWa + .2));
    s.thC.forEach((g, i) => { tf(g, `translate(${560 + i * 520 + 40} ${f1(780 - 380 * (1 - kIn))})`); op(g, ramp(t, tCh - .15, tCh)); g.set(.3 + (i ? .2 : .5) * kUp); });
    popAt(s.lTh, 820, 200, t, tCh + .2); op(s.lTh, ramp(t, tCh + .15, tCh + .3) * (1 - ramp(t, tWa - .3, tWa))); popAt(s.warm, 600, 300, t, tWa);
    eCam(s.camD, t, [[tD, 900, 480, 1], [tG, 900, 500, 1.05]]); popAt(s.fair, 700, 560, t, tD + .05, .95); s.cupsD.forEach((c, i) => tf(c, `translate(${(i ? 1 : -1) * 260} 40)`));
    s.r1.forEach((e, i) => { set(e, "x", (i ? 1 : -1) * 260); set(e, "y", 130); }); s.r2.forEach((e, i) => { set(e, "x", (i ? 1 : -1) * 260); set(e, "y", 220); op(e, ramp(t, tD + .6, tD + .9)); });
    popAt(s.only, 700, 150, t, m("colour", .2));
    eCam(s.camG, t, [[tG, 900, 420, 1], [tE, 920, 420, 1.05]]); tf(s.cupG[0], "translate(300 700)"); tf(s.cupG[1], "translate(900 700)");
    s.inR.forEach(r => set(r, "stroke-dashoffset", f1(-t * 120))); s.outR.forEach(r => set(r, "stroke-dashoffset", f1(-t * 120)));
    const tTu = m("turns", .7); s.hw.forEach(w => op(w, 0)); tf(s.glowG, "translate(300 580)"); op(s.glowG, ramp(t, tTu - .2, tTu + .5) * (.75 + .25 * Math.sin(t * 3)));
    s.hitG.forEach((c, i) => set(c, "r", f1(12 + 4 * Math.sin(t * 6 + i)))); popAt(s.lBounce, 960, 790, t, tG + .6, .9);   /* beside the dark label, above the captions */
    popAt(s.lTake, 320, 790, t, m("take", .55)); popAt(s.lHeat, 330, 300, t, tTu);
    eCam(s.camE, t, [[tE, 900, 480, 1.1], [tE + 5, 880, 480, 1]]); popAt(s.shL, 520, 470, t, tE + .02); popAt(s.shD, 1100, 470, t, tE + .2); op(s.shD, .5);
    tf(s.tkE, `translate(520 180) scale(${Math.max(0, pop(t, m("light#2", .85))).toFixed(3)})`); op(s.lc, 0); popAt(s.wear, 700, 800, t, m("wear", .8));
    s.rail.run(t, vT0("tryB") - .1, SC.try.t1); };
})();

/* close (close Heart; closeB Basil; closeM Momo; closeP Pip). The three rows pop on the buddies' own words (anywhere in the scene);
   the card warms on "travels"; on "Just never look" the playground and the safety line. The rail on the card. */
(function () { const s = S.close; if (!s) return;
  s.rail = vRail(s.stage);
  s.run = t => { const t0 = SC.close.t0, tB = xW("closeP", "just", .9) - .1, w = (x, f) => cue("close", x, f);
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    eCam(s.camA, t, [[t0, 810, 480, 1], [tB, 760, 510, 1.05]]); popAt(s.rem, 700, 120, t, t0 - .1); op(s.tint, .8 * ease(ramp(t, w("travels", .7), w("travels", .7) + .8)));
    s.rows.forEach((g, i) => { const x = w(g.w, .3 + i * .2) - .1; tf(g, `translate(120 ${360 + i * 200}) scale(${(t < x ? 1 : Math.max(1, pop(t, x))).toFixed(3)})`); op(g, ramp(t, t0, t0 + .3) * (t < x ? .18 : 1)); });
    eCam(s.camB, t, [[tB, 560, 600, 1.2], [tB + 4, 520, 620, 1.3]]); tf(s.kid, "translate(330 880) scale(.85)"); xBodyLife(s.kid, t); tf(s.kid.head, "rotate(10 6 -330)"); tf(s.bot, "translate(430 880)");
    s.bud.forEach((b, i) => xShow(b, [20, 190, 600][i], 900, 300, ["cheer", "sit", "waving"][i], t, {flip: i === 2})); popAt(s.nv, 810, 110, t, tB + .2);
    s.rail.run(t, t0 + .2, tB); };
})();

/* ======================================================================================================================
   18 Dec 2026 checker fixes that act on the whole frame (after the engine has drawn it; see KF in kit_fixes.js).
   Episode: each key-word box pops where it covers no face (it used to pop at the bottom centre, over a buddy), then flies to the
   shelf as before; the shelf (and its "KEY WORDS" header) fades out for good at "Now you know!" (the engine's cinema line turned an
   opacity of 0 back into 1, so the header came back on the end cards).
   Shorts: YouTube's buttons and text cover the top 220 px, the bottom 420 px and the right 160 px, so the picture is drawn into
   x 0-920, y 600-1290; the question header sits lower and narrower; the captions sit above the bottom zone; the key-word box pops
   just under the header. */
/* 18 Dec 2026 (round 2): FUSION pops at the right (it used to pop under the COUNT card and fly across it at 96.0-96.5) and climbs to the
   shelf with no arc, rising late, so it passes right of the big FUSION word; a third value of 1 marks that path. */
const V2KW = {NUCLEUS: [1180, 300], FUSION: [1580, 480, 1], HELIUM: [960, 470], FISSION: [960, 300], "PRIMARY SOURCE OF ENERGY": [960, 300], PHOTOSYNTHESIS: [960, 205]};
if (SHORT) {
  Object.values(S).forEach(s => { if (s && s.stage) set(s.stage, "transform", "translate(0 600) scale(.7667)"); });
  tf($("head"), "translate(460 362) scale(.92) translate(-540 -205)"); tf($("caps"), "translate(460 1452) scale(.88) translate(-540 -1620)"); tf($("kwFly"), "translate(-80 -915)");
  // the brand tag sits just under the top zone, centred over the picture (the engine puts it at y 74-132, under YouTube's top bar)
  KF.add(el("g", {}, $("v")), () => { const w = +$("tag").querySelector("rect").getAttribute("width") || 345; tf($("tag"), `translate(${f1(420 - w / 2)} 192)`); });
} else KF.add(el("g", {}, $("v")), t => {
  KW.forEach(K => { const p = V2KW[K.k.label]; if (!p) return; const t0 = K.k.t, tfly = .6, tf0 = t0 + 1.9, sx = 1880 - K.sw / 2, sy = 124 + K.i * 56;
    if (t < t0 - .05) return; const fly = ramp(t, tf0, tf0 + tfly), x = lerp(p[0], sx, fly), y = p[2] ? lerp(p[1], sy, fly * fly) : lerp(p[1], sy, fly) - Math.sin(fly * Math.PI) * 120;
    tf(K.g, `translate(${f1(x)} ${f1(y)})`); });
  if (SC.nyk && t > SC.nyk.t0 - .5) op($("shelf"), (1 - ramp(t, SC.nyk.t0 - .5, SC.nyk.t0)) * (1 - CINEMA)); });

/* 18 Dec 2026 (round 2): on the maps (Singapore in mwEarth, the USA in worldUS, India in worldIN) the key-word shelf and its boxes step
   aside, as in cinema mode, so nothing sits on the land; on the India map the brand tag steps aside too while the camera closes in on
   Bengaluru (zoomed in, India runs under the top-left corner). Runs after the hooks above, so it scales what they set. */
KF.add(el("g", {}, $("v")), t => { const win = (a, b) => ramp(t, a - .4, a) * (1 - ramp(t, b, b + .4)); let k = 0, kt = 0;
  if (SC.mwEarth) k = Math.max(k, win(Math.min(mT0("j7a") - .1, SC.mwEarth.t0 + 1.5), mT0("j7b") - .25));
  if (SC.worldUS) k = Math.max(k, win(SC.worldUS.t0 - .6, vT0("us2", "us2s") - .2));
  if (SC.worldIN) { const tB = vT0("in2") - .15; k = Math.max(k, win(SC.worldIN.t0 - .6, tB)); kt = win(xW("in1", "isro", .45), tB); }
  if (k > 0) { op($("shelf"), (+$("shelf").getAttribute("opacity") || 0) * (1 - k)); op($("kwFly"), (+$("kwFly").getAttribute("opacity") || 0) * (1 - k)); }
  if (kt > 0) op($("tag"), (+$("tag").getAttribute("opacity") || 0) * (1 - kt)); });
