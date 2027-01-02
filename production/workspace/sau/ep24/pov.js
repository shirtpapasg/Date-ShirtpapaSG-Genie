/* ep24/pov.js: TheOneApp, Explored EP24, the BE THE THING journey. You are ONE FUEL PELLET, the size of a pencil eraser, stacked inside
   a long metal rod in a (generic) power station by the sea. A neutron splits one of your uranium atoms (an EXTRA idea); a tiny bit of mass
   becomes a lot of heat; a steady, controlled chain reaction; your heat boils water, steam spins a turbine, a generator makes electricity.
   After about five years you are taken out as used fuel, with more than 90% of your energy still inside (DOE). You cool in a deep pool,
   wait in a steel-and-concrete cask, and face a choice: store, or recycle. POP: back at the supermarket's battery bin.
   Natural sound only, no music. Rule 3: the split glows warm orange over about a second (never a flash, never a white screen); used fuel
   is the same solid metal rod; radiation is never drawn as a glow; workers stand well back with meters. Every frame depends only on t. */

const pTag = p => xYouTag(p, "You: one fuel pellet");
const pId = (a, b) => xSeg(a) ? a : b;                      // a Short can use a cut line with its own id (j1 -> j1s)
const pSky = (p, c1 = "#8ecae6", c2 = "#e0fbfc") => xBg(p, xGrad([[0, c1], [1, c2]]));
function pSea(p, y = 760) { const g = nG(p); el("rect", {x: -700, y, width: 3300, height: 900, fill: "#219ebc"}, g);
  for (let i = 0; i < 14; i++) el("path", {d: `M${-160 + i * 150} ${y + 40 + (i % 3) * 60} q25 -14 50 0 t50 0`, fill: "none", stroke: "#fff", "stroke-width": 5, opacity: .5}, g); return g; }

/* ======================================================================================================================
   1. povDive (j0, silent): OUTSIDE: a power station by the sea; the camera dives at the reactor's dome -> the core seen from above,
   packed with fuel rods; the camera dives at one rod -> into its tube, down to one pellet: the tag "You: one fuel pellet". */
S.povDive = (() => { const s = scene("povDive", "#8ecae6", "#e0fbfc"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); pSky(s.camA); el("circle", {cx: 1500, cy: 150, r: 80, fill: "#fff3b0", stroke: INK, "stroke-width": 5}, s.camA);
  el("rect", {x: -700, y: 700, width: 3300, height: 80, fill: "#95d5b2"}, s.camA); pSea(s.camA, 770); s.st = nStation(s.camA); tf(s.st, "translate(760 720)");
  s.B = nG(st); s.camB = nG(s.B); xBg(s.camB, "#343a40"); s.core = nCoreTop(s.camB, 440); tf(s.core, "translate(810 480)");
  s.C = nG(st); xBg(s.C, xGrad([[0, "#495057"], [.5, "#868e96"], [1, "#495057"]], "linearGradient", {x1: 0, y1: 0, x2: 1, y2: 0}));
  s.colC = nG(s.C); for (let i = -3; i <= 3; i++) { const q = nPellet(s.colC, 300); tf(q, `translate(810 ${480 + i * 420})`); }
  s.youC = nPellet(s.C, 300, {you: true}); tf(s.youC, "translate(810 480)");
  s.tag = pTag(st);
  s.run = t => { const t0 = SC.povDive.t0, d = SC.povDive.t1 - t0, k = clamp((t - t0) / d);
    xVis(s.A, k < .42); xVis(s.B, xIn(k, .42, .72)); xVis(s.C, k >= .72);
    const ka = ease(k / .42); tf(s.camA, `translate(810 480) scale(${1 + 5 * ka * ka}) translate(${-lerp(810, 1020, ka)} ${-lerp(480, 520, ka)})`);
    const kb = ease((k - .42) / .3); tf(s.camB, `translate(810 480) scale(${1 + 9 * kb * kb}) translate(${-810 - 23 * kb} ${-480 - 23 * kb})`);
    const kc = ease((k - .72) / .28); tf(s.colC, `translate(0 ${-900 * (1 - kc)})`); tf(s.youC, `translate(810 480) scale(${lerp(2.2, 1, kc)})`); op(s.youC.you, ramp(k, .85, .95));
    popAt(s.tag, 810, 70, t, t0 + d * .78); };
  return s; })();

/* ======================================================================================================================
   2. povRod (j1): FIRST PERSON inside the metal tube: you, the pellet in the middle (yellow edge), pellets stacked above and below like a
   tower between the tube's metal walls -> on "pencil" an inset: a pellet beside a pencil's eraser, the same size -> on "uranium" the card
   "U-235: the kind of uranium that splits easily" -> on "rod" OUTSIDE: the long rod, a window cut in it, "you" among the stacked pellets. */
S.povRod = (() => { const s = scene("povRod", "#495057", "#212529"), st = xWhole(s);
  s.A = nG(st); xBg(s.A, "#343a40"); s.walls = nG(s.A);
  [[-1100, 1450], [1120, 1600]].forEach(([x, w]) => el("rect", {x, y: -1400, width: w, height: 3800, fill: xGrad([[0, "#6c757d"], [.5, "#e9ecef"], [1, "#868e96"]], "linearGradient", {x1: 0, y1: 0, x2: 1, y2: 0})}, s.walls));
  el("rect", {x: 350, y: -1400, width: 770, height: 3800, fill: "#212529"}, s.A); s.tower = nG(s.A);
  for (let i = -4; i <= 4; i++) if (i) { const q = nPellet(s.tower, 380); tf(q, `translate(735 ${480 + i * 520})`); }
  s.you = nPellet(s.A, 380, {you: true}); s.youL = g19Label(s.A, "you!", "#e85d04", 46);
  s.ins = nG(st); el("rect", xA({x: -300, y: -370, width: 600, height: 720, rx: 34, fill: "#fffaf0", "stroke-width": 8}), s.ins);
  const pc = nPencil(s.ins, 110, 500); tf(pc, "translate(-110 230)"); const pl = nPellet(s.ins, 96); tf(pl, "translate(110 -220)");
  el("path", {d: "M-50 -276 H60", stroke: "#e85d04", "stroke-width": 6, "stroke-dasharray": "10 8"}, s.ins); el("path", {d: "M-50 -164 H60", stroke: "#e85d04", "stroke-width": 6, "stroke-dasharray": "10 8"}, s.ins);
  const fi = SHORT ? 58 : 44; xT(s.ins, 110, -80, "pellet", fi, INK, {class: ""}); xT(s.ins, 70, 120, "pencil", fi, INK, {class: ""}); xT(s.ins, 0, -300, "the same size!", SHORT ? 58 : 46, "#e85d04", {class: ""});
  s.u235 = povCard(st, "U-235: the kind of uranium that splits easily");
  s.B = nG(st); xBg(s.B, xGrad([[0, "#e0fbfc"], [1, "#a8dadc"]])); s.rod = nRod(s.B, 1100, 110, {cut: [-260, 260]}); s.ar = nG(s.B);
  el("path", xA({d: "M0 0 L-90 -40 L-90 -16 L-220 -16 L-220 16 L-90 16 L-90 40 Z", fill: xYou, "stroke-width": 6}), s.ar);
  s.youB = g19Label(s.B, "you", "#e85d04", 50); s.rodL = g19Label(s.B, "a long metal rod: about 4 m (12 ft)", INK, 42); s.stack = g19Label(s.B, "pellets stacked inside", "#495057", 42);
  s.tag = pTag(st);
  s.run = t => { const j = pId("j1", "j1s"), a = (w, f) => xW(j, w, f), t0 = SC.povRod.t0, tB = xHas(j, "rod") ? a("rod", .9) - .25 : 1e9;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    const dr = (t - t0) * 30; tf(s.tower, `translate(0 ${dr % 520})`); tf(s.you, `translate(735 ${480})`); popAt(s.youL, 330, 300, t, t0 + .6);
    const tp = a("pencil", .45) - .2; popAt(s.ins, SHORT ? 1180 : 1360, SHORT ? 520 : 470, t, tp, SHORT ? .86 : .95); op(s.ins, on(t, tp, xHas(j, "uranium") ? a("uranium", .6) + 2.2 : 1e9, .2));
    showCard(s.u235, t, a("uranium", .6), tB - .1, 740);
    tf(s.rod, `translate(810 480) rotate(-90) scale(${.98})`); const ya = 480; popAt(s.ar, 1000, 330, t, tB + .4); popAt(s.youB, 1010, 250, t, tB + .5);
    popAt(s.rodL, 810, 800, t, tB + .1); popAt(s.stack, 810, 150, t, tB + .3);
    popAt(s.tag, 810, 70, t, t0 - .2); op(s.tag, t < tB ? 1 : 0);
    // on "stacked" the camera pulls back inside the tube: the whole tower of pellets (no picture held over 10 s)
    const ts = xHas(j, "stacked") ? a("stacked", .1) : 1e9, kz = ease(ramp(t, ts, ts + 1)); tf(s.A, `translate(810 480) scale(${1 - .5 * kz}) translate(-810 -480)`); };
  return s; })();

/* ======================================================================================================================
   3. povAtom (j2 silent, j3): diving INTO the pellet: a sea of atoms rushes past (cores of red and blue balls); a tiny grey neutron zips in
   -> j3: one big uranium atom in the middle; the card "EXTRA IDEA: not in the primary textbook" -> on "neutron" the neutron streaks in,
   labelled -> on "hits" it strikes; the atom wobbles and stretches -> on "splits" it splits into two smaller atoms of DIFFERENT sizes. */
S.povAtom = (() => { const s = scene("povAtom", "#3c096c", "#10002b"), st = xWhole(s);
  xBg(st, xGrad([[0, "#5a189a"], [1, "#10002b"]], "radialGradient", {cx: .5, cy: .5, r: .75}));
  s.fly = nG(st); seed = 41; s.F = []; for (let i = 0; i < 26; i++) { const e = nG(s.fly); nNucleus(e, 60, 10 + i, 14); s.F.push({e, x: rnd() * 2 - 1, y: rnd() * 2 - 1, z0: rnd()}); }
  s.bgA = nG(st); seed = 77; s.bgN = []; for (let i = 0; i < 10; i++) { const e = nG(s.bgA); nNucleus(e, 40, 30 + i, 9); s.bgN.push({e, x: 60 + (i % 5) * 380 + rnd() * 80, y: i < 5 ? 130 + rnd() * 60 : 780 + rnd() * 60}); }
  s.big = nG(st); s.whole = nNucleus(s.big, 175, 5, 92); s.halfA = nG(st); nNucleus(s.halfA, 135, 8, 54); s.halfB = nG(st); nNucleus(s.halfB, 108, 9, 36);
  s.neu = nNeutron(st, 26); s.neuL = g19Label(st, "neutron", "#495057", 40); s.atL = g19Label(st, "the centre of a uranium atom", "#e63946", 44);
  s.ex = chip(st, "EXTRA IDEA · not in the primary textbook", "#7b2cbf", {fs: 40}); s.atoms = g19Label(st, "atoms: far too small to see", "#3a0ca3", 44);
  s.tag = pTag(st);
  s.run = t => { const t0 = SC.povAtom.t0, s2 = xSeg("j2"), s3 = xSeg("j3"), tA = s3 ? s3.t0 - .1 : 1e9, a = (w, f) => xW("j3", w, f);
    const th = a("hits", .62), tsp = a("splits", .9);
    // j2: the rush into the pellet
    const off = (t - t0) * .45; xVis(s.fly, t < tA + .3); op(s.fly, 1 - ramp(t, tA - .2, tA + .3));
    s.F.forEach(o => { const z = ((o.z0 - off) % 1 + 1) % 1, zz = .08 + 2.6 * z; tf(o.e, `translate(${810 + o.x * 900 / zz} ${480 + o.y * 600 / zz}) scale(${.6 / zz})`); op(o.e, clamp((1 - z) / .3) * clamp((z - .004) / .05)); });
    s.F.slice().sort((p, q) => (((q.z0 - off) % 1 + 1) % 1) - (((p.z0 - off) % 1 + 1) % 1)).forEach(o => s.fly.appendChild(o.e));
    // j3: one atom; the extra-idea card
    const kin = ramp(t, tA - .2, tA + .4); s.bgN.forEach((o, i) => { tf(o.e, `translate(${o.x + 10 * Math.sin(t * .8 + i)} ${o.y}) scale(${.9})`); op(o.e, kin * .9); });
    popAt(s.ex, 810, 720, t, a("extra", .1)); op(s.ex, on(t, a("extra", .1), a("neutron", .45), .2));
    popAt(s.atoms, 810, 200, t, a("atoms", .3)); op(s.atoms, on(t, a("atoms", .3), a("tiny", .4), .2));
    const wob = t > th ? Math.exp(-(t - th) * 2.2) * Math.sin((t - th) * 22) : 0, stretch = ramp(t, tsp - .55, tsp);
    tf(s.big, `translate(810 480) scale(${(1 + .08 * wob) * (1 + .25 * stretch)} ${(1 - .08 * wob) * (1 - .18 * stretch)}) scale(${kin})`); op(s.big, t < tsp ? kin : 0);
    popAt(s.atL, 1080, 240, t, tA + .6); op(s.atL, on(t, tA + .6, tsp, .2));
    // the two smaller atoms (different sizes) move apart
    const ks = ease(ramp(t, tsp, tsp + 1.2)); tf(s.halfA, `translate(${810 - 40 - 230 * ks} ${480 - 60 * ks})`); tf(s.halfB, `translate(${810 + 50 + 250 * ks} ${480 + 70 * ks})`); op(s.halfA, t >= tsp ? 1 : 0); op(s.halfB, t >= tsp ? 1 : 0);
    // the neutron: zips across in j2, then streaks in on "neutron" and strikes on "hits"
    const tn = a("neutron", .5), q = ramp(t, tn - .1, th), x0 = -260;
    const jx = s2 ? lerp(-200, 1900, clamp((t - s2.t1 + .9) / .9)) : -400;
    if (t < tA) { tf(s.neu, `translate(${jx} ${300})`); op(s.neu, 1); } else { tf(s.neu, `translate(${lerp(x0, 810 - 170, q)} ${lerp(260, 470, q)})`); op(s.neu, t < th + .05 ? ramp(t, tn - .3, tn) : 0); }
    tf(s.neuL, `translate(${lerp(x0, 810 - 170, q)} ${lerp(260, 470, q) - 70})`); op(s.neuL, t >= tn - .1 && t < th ? 1 : 0);
    popAt(s.tag, 810, 70, t, t0 - .2); };
  return s; })();

/* ======================================================================================================================
   4. povSplit (j4 silent, j5): the two smaller atoms fly apart and two or three new neutrons shoot out; a warm orange glow spreads over about a
   second (no flash) -> j5: "a tiny bit of mass -> a lot of heat" -> on "More" a field of atoms where one split starts the next, at a STEADY
   pace (never growing wildly) -> on "kept" OUTSIDE: the reactor core cut open, a control rod sliding in and out to keep it steady. */
S.povSplit = (() => { const s = scene("povSplit", "#3c096c", "#10002b"), st = xWhole(s);
  s.A = nG(st); xBg(s.A, xGrad([[0, "#5a189a"], [1, "#240046"]], "radialGradient", {cx: .5, cy: .5, r: .75})); s.warmA = nWarm(s.A, 900); tf(s.warmA, "translate(810 480)");
  s.hA = nG(s.A); nNucleus(s.hA, 135, 8, 54); s.hB = nG(s.A); nNucleus(s.hB, 108, 9, 36); s.nA = [0, 1, 2].map(() => nNeutron(s.A, 24));
  s.heatL = g19Label(s.A, "🔥 a tiny bit of mass → a lot of heat", "#e85d04", 50);
  s.B = nG(st); xBg(s.B, xGrad([[0, "#ffd6a5"], [1, "#ffadad"]])); s.grid = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) { const g = nG(s.B); g.w = nNucleus(g, 62, 50 + r * 7 + c, 20); g.a = nG(g); nNucleus(g.a, 46, 70 + c, 12); g.b = nG(g); nNucleus(g.b, 38, 80 + r, 9); g.glow = nWarm(g, 120); s.B.insertBefore(g.glow, g);
      g.x = 120 + c * 230 + (r % 2) * 110; g.y = 250 + r * 200; g.n = [0, 1].map(() => nNeutron(s.B, 14)); s.grid.push(g); }
  s.order = s.grid.map((g, i) => i).sort((i, j) => Math.hypot(s.grid[i].x - 810, s.grid[i].y - 480) - Math.hypot(s.grid[j].x - 810, s.grid[j].y - 480));
  s.steady = chip(s.B, "one split starts the next, at a steady pace", "#e85d04", {fs: 40});
  s.C = nG(st); xBg(s.C, xGrad([[0, "#e0fbfc"], [1, "#caf0f8"]])); s.vessel = nG(s.C); el("rect", xA({x: 460, y: 160, width: 700, height: 640, rx: 60, fill: "#495057", "stroke-width": 9}), s.vessel);
  el("rect", {x: 500, y: 200, width: 620, height: 560, rx: 40, fill: "#48cae4"}, s.vessel); s.warmC = nWarm(s.vessel, 300); tf(s.warmC, "translate(810 520)");
  for (let i = 0; i < 9; i++) if (i !== 2 && i !== 6) el("rect", xA({x: 540 + i * 64, y: 330, width: 34, height: 400, rx: 17, fill: MET, "stroke-width": 4}), s.vessel);
  s.ctrl = [2, 6].map(i => { const g = nG(s.vessel); el("rect", xA({x: 540 + i * 64, y: -300, width: 34, height: 640, rx: 8, fill: "#212529", "stroke-width": 4}), g); return g; });
  s.ctrlL = g19Label(s.C, "control rods slide in and out", "#212529", 44); s.fuelL = g19Label(s.C, "fuel rods", "#495057", 40); s.keep = chip(s.C, "KEPT STEADY AND UNDER CONTROL", "#2d6a4f", {fs: 44});
  s.tag = pTag(st);
  s.run = t => { const t0 = SC.povSplit.t0, a = (w, f) => xW("j5", w, f), tB = xHas("j5", "more") ? a("more", .45) - .15 : 1e9, tC = xHas("j5", "kept") ? a("kept", .8) - .15 : 1e9;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    const ks = ease(ramp(t, t0 - .4, t0 + 1.4)); const sp = SHORT ? .45 : 1; tf(s.hA, `translate(${810 - (270 + 260 * ks) * sp} ${420 - 80 * ks})`); tf(s.hB, `translate(${810 + (300 + 260 * ks) * sp} ${550 + 90 * ks})`);
    s.nA.forEach((n, i) => { const an = [-1.1, .35, 1.9][i], d = 120 + 820 * ease(ramp(t, t0 + .1 + i * .18, t0 + 1.6 + i * .18)); tf(n, `translate(${810 + Math.cos(an) * d} ${480 + Math.sin(an) * d})`); });
    op(s.warmA, .55 * ramp(t, t0 - .2, t0 + 1.0)); tf(s.warmA, `translate(810 480) scale(${.5 + .7 * ramp(t, t0 - .2, t0 + 1.6)})`);
    popAt(s.heatL, 810, SHORT ? 860 : 760, t, a("mass", .3), SHORT ? 1.12 : 1); op(s.heatL, on(t, a("mass", .3), tB, .2));
    // a steady chain: one split every 0.42 s, spreading outward from the middle
    s.order.forEach((gi, k) => { const g = s.grid[gi], ts = tB + .35 + k * .42, u = t - ts;
      tf(g, `translate(${g.x} ${g.y})`); op(g.w, u < 0 ? 1 : 0); op(g.a, u >= 0 ? 1 : 0); op(g.b, u >= 0 ? 1 : 0);
      const sp = ease(clamp(u / .6)); tf(g.a, `translate(${-36 * sp} ${-22 * sp})`); tf(g.b, `translate(${36 * sp} ${24 * sp})`);
      tf(g.glow, `translate(${g.x} ${g.y})`); op(g.glow, u >= 0 ? .55 * Math.min(1, u / .5) * (1 - .4 * ramp(u, 1, 3)) : 0);
      g.n.forEach((n, i) => { const an = i ? .6 + gi : 2.6 + gi, d = 30 + 200 * clamp(u / .8); tf(n, `translate(${g.x + Math.cos(an) * d} ${g.y + Math.sin(an) * d})`); op(n, u > 0 && u < .8 ? 1 : 0); }); });
    popAt(s.steady, 810, 150, t, a("chain", .7) - .1);
    const ins = 60 + 60 * Math.sin((t - tC) * 1.8); s.ctrl.forEach(g => tf(g, `translate(0 ${ins + 200})`)); op(s.warmC, .45 + .05 * Math.sin((t - tC) * 1.8));
    popAt(s.ctrlL, 810, 100, t, tC + .3); popAt(s.fuelL, 280, 560, t, tC + .5); popAt(s.keep, 810, SHORT ? 860 : 760, t, a("control", .9) - .1);
    popAt(s.tag, 810, 70, t, t0 - .2); op(s.tag, t < tC ? 1 : 0); };
  return s; })();

/* ======================================================================================================================
   5. povPlant (j6 silent, j7): OUTSIDE, a cutaway of the power station, one row of things: reactor -> hot water and steam -> turbine ->
   generator -> a cable to homes far away. j6: the heat glows, water bubbles, steam puffs, the turbine spins up, the homes light up.
   j7: the camera moves along the chain as Heart names each part (rule 10: the THING's name only, in one row). */
S.povPlant = (() => { const s = scene("povPlant", "#e0fbfc", "#bde0fe"), st = xWhole(s);
  s.cam = nG(st); xBg(s.cam, xGrad([[0, "#e0fbfc"], [1, "#bde0fe"]])); el("rect", {x: -700, y: 700, width: 3300, height: 600, fill: "#d8e2dc"}, s.cam);
  // reactor
  s.rx = nG(s.cam, {transform: "translate(40 700)"}); el("rect", xA({x: -150, y: -460, width: 300, height: 460, rx: 40, fill: "#6c757d", "stroke-width": 8}), s.rx);
  el("rect", {x: -120, y: -430, width: 240, height: 400, rx: 30, fill: "#48cae4"}, s.rx); s.heat = nWarm(s.rx, 200); tf(s.heat, "translate(0 -230)");
  for (let i = 0; i < 5; i++) el("rect", xA({x: -96 + i * 44, y: -360, width: 24, height: 300, rx: 12, fill: MET, "stroke-width": 3}), s.rx);
  // the hot water pipe to the boiler, the boiler (water and steam)
  el("path", {d: "M190 420 H300", stroke: "#e85d04", "stroke-width": 30}, s.cam); el("path", {d: "M190 560 H300", stroke: "#0096c7", "stroke-width": 30}, s.cam);
  s.bx = nG(s.cam, {transform: "translate(420 700)"}); el("rect", xA({x: -130, y: -520, width: 260, height: 520, rx: 70, fill: "#e9ecef", "stroke-width": 8}), s.bx);
  el("rect", {x: -110, y: -260, width: 220, height: 240, rx: 30, fill: "#48cae4"}, s.bx); s.bub = []; for (let i = 0; i < 9; i++) s.bub.push(el("circle", {r: 9 + (i % 3) * 4, fill: "#fff", opacity: .8}, s.bx));
  s.steam = []; for (let i = 0; i < 6; i++) s.steam.push(el("circle", {r: 30, fill: "#fff", stroke: "#adb5bd", "stroke-width": 4}, s.cam));
  el("path", {d: "M420 180 V120 H700", fill: "none", stroke: "#adb5bd", "stroke-width": 44}, s.cam); el("path", {d: "M420 180 V120 H700", fill: "none", stroke: "#f8f9fa", "stroke-width": 30}, s.cam);
  // turbine, generator, cable, homes
  s.tb = nTurbine(s.cam, 130); s.sh = el("path", {d: "M760 330 H930", stroke: "#495057", "stroke-width": 20}, s.cam); s.gen = nGenerator(s.cam);
  s.cable = el("path", {d: "M1150 330 H1260 Q1330 330 1360 420 L1460 560", fill: "none", stroke: INK, "stroke-width": 12}, s.cam);
  s.dots = []; for (let i = 0; i < 7; i++) s.dots.push(el("circle", {r: 11, fill: "#ffd60a", stroke: INK, "stroke-width": 3}, s.cam));
  s.homes = nHomes(s.cam); tf(s.homes, "translate(1600 700) scale(1.05)");
  s.L = [["reactor", 40], ["hot water and steam", 400], ["turbine", 730], ["generator", 1040], ["homes far away", 1540]].map(([n, x]) => { const g = g19Label(s.cam, n, INK, 36); g.x = x; return g; });
  s.ring = el("circle", {r: 190, fill: "none", stroke: "#ffd60a", "stroke-width": 16, opacity: 0}, s.cam);
  s.card = povCard(st, "your heat → steam → spinning → electricity");
  s.tag = pTag(st);
  s.run = t => { const t0 = SC.povPlant.t0, a = (w, f) => xW("j7", w, f), s7 = xSeg("j7"), k6 = ramp(t, t0, t0 + 1.8);
    op(s.heat, .5 + .15 * Math.sin(t * 3)); s.bub.forEach((b, i) => { const q = (t * .9 + i / 9) % 1; set(b, "cx", -80 + (i * 37) % 160); set(b, "cy", -40 - q * 200); op(b, k6 * Math.sin(q * Math.PI)); });
    s.steam.forEach((e, i) => { const q = (t * .6 + i / 6) % 1; set(e, "cx", lerp(420, 690, q)); set(e, "cy", 120 + 10 * Math.sin(q * 9)); set(e, "r", 22 + 16 * q); op(e, k6 * Math.sin(q * Math.PI) * .9); });
    const spin = 400 * Math.pow(Math.max(0, t - t0 - .6), 1.5) + 260 * Math.max(0, t - t0 - 2.4); tf(s.tb, "translate(690 330)"); s.tb.spin(spin); tf(s.gen, "translate(1040 330)");
    s.dots.forEach((e, i) => { const q = (t * .7 + i / 7) % 1, L = s.cable.getTotalLength(), P = s.cable.getPointAtLength(q * L); set(e, "cx", P.x); set(e, "cy", P.y); op(e, ramp(t, t0 + 1.4, t0 + 1.8)); });
    s.homes.lit(ramp(t, t0 + 1.6, t0 + 2.2) + (s7 ? ramp(t, a("homes", .9) - .2, a("homes", .9) + .4) : 0) * 0);
    s.L.forEach((g, i) => popAt(g, g.x, 790, t, t0 + .2 + i * .25));
    // j7: the camera follows the chain, part by part
    const P = [[t0, 1, 810, 470], [a("water", .15) - .2, 1.55, 300, 420], [a("turbine", .45) - .2, 1.7, 720, 420], [a("generator", .65) - .2, 1.7, 1030, 420], [a("homes", .9) - .3, 1.55, 1450, 480], [s7 ? s7.t1 + .1 : 1e9, 1, 810, 470]];
    let z = 1, cx = 810, cy = 470; P.forEach(([tt, z1, x1, y1]) => { const k = ramp(t, tt - .15, tt + .55); z = lerp(z, z1, k); cx = lerp(cx, x1, k); cy = lerp(cy, y1, k); });
    tf(s.cam, `translate(810 470) scale(${z}) translate(${-cx} ${-cy})`); s.L.forEach(g => op(g, Math.min(+g.getAttribute("opacity") || 0, clamp(1 - (z - 1) / .2))));
    const hot = [[a("water", .15), 420, 420], [a("turbine", .45), 690, 330], [a("generator", .65), 1040, 330], [a("homes", .9), 1640, 560]].filter(([tt]) => t >= tt - .1).pop();
    if (hot && s7 && t < s7.t1 + .3) { set(s.ring, "cx", hot[1]); set(s.ring, "cy", hot[2]); op(s.ring, .9 * on(t, hot[0] - .1, s7.t1 + .3, .2)); } else op(s.ring, 0);
    showCard(s.card, t, t0 + 1.0, s7 ? s7.t0 + .3 : 1e9, 880); popAt(s.tag, 810, 70, t, t0 - .2); op(s.tag, s7 && t > s7.t0 ? 0 : 1); };
  return s; })();

/* ======================================================================================================================
   6. povUsed (j9): back in the core: a wall calendar flips YEAR 1 ... YEAR 5 -> on "taken" a crane lifts the rod out: "USED FUEL", the same
   solid metal rod -> on "surprise" the turn: you, the pellet, beside a pencil's eraser, and a big energy bar filling past the 90% mark;
   the card "MORE THAN 90% OF ITS ENERGY IS STILL INSIDE · US Department of Energy". */
S.povUsed = (() => { const s = scene("povUsed", "#caf0f8", "#90e0ef"), st = xWhole(s);
  s.A = nG(st); xBg(s.A, xGrad([[0, "#e0fbfc"], [1, "#a8dadc"]])); el("rect", {x: -700, y: 820, width: 3300, height: 400, fill: "#adb5bd"}, s.A);
  el("rect", xA({x: 160, y: 440, width: 760, height: 400, rx: 30, fill: "#495057", "stroke-width": 8}), s.A); el("rect", {x: 190, y: 470, width: 700, height: 350, rx: 20, fill: "#48cae4"}, s.A);
  s.rods = []; for (let i = 0; i < 9; i++) { const r = nRod(s.A, 520, 46); s.rods.push(r); }
  s.hook = nHook(s.A); s.cal = nCalendar(s.A); s.used = g19Label(s.A, "USED FUEL: the same solid metal rod", INK, 44);
  s.B = nG(st); xBg(s.B, xGrad([[0, "#3a0ca3"], [1, "#7209b7"]])); s.rays = nG(s.B, {opacity: .14}); for (let i = 0; i < 16; i++) { const an = i * Math.PI / 8; el("path", {d: `M0 0 L${1900 * Math.cos(an)} ${1900 * Math.sin(an)} L${1900 * Math.cos(an + .14)} ${1900 * Math.sin(an + .14)} Z`, fill: "#fff"}, s.rays); }
  s.pen = nPencil(s.B, 170, 760); s.pel = nPellet(s.B, 170, {you: true}); s.bar = nBar(s.B, 600, 150); s.still = g19Label(s.B, "still inside!", "#e85d04", 50);
  s.card = chip(st, "MORE THAN 90% OF ITS ENERGY IS STILL INSIDE · US Department of Energy", "#e85d04", {fs: 32});
  s.tag = pTag(st);
  s.run = t => { const t0 = SC.povUsed.t0, a = (w, f) => xW("j9", w, f), tL = a("taken", .25) - .1, tB = a("surprise", .55) - .2;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    const yr = 1 + Math.min(4, Math.floor(4 * ramp(t, t0 + .1, a("five", .2) + .1))); s.cal.set("YEAR " + yr); tf(s.cal, `translate(1310 ${360}) rotate(${4 * Math.sin(yr * 2)}) scale(.9)`);
    const lift = ease(ramp(t, tL, tL + 1.6)); s.rods.forEach((r, i) => tf(r, `translate(${250 + i * 72} ${600 - (i === 4 ? 420 * lift : 0)})`)); tf(s.hook, `translate(${250 + 4 * 72} ${600 - 260 - 420 * lift})`);
    popAt(s.used, SHORT ? 1060 : 1180, 760, t, a("used", .4));
    tf(s.rays, `translate(760 470) rotate(${t * 6})`); tf(s.pen, "translate(380 860)"); tf(s.pel, `translate(700 ${560}) scale(${Math.max(0, pop(t, tB + .1))})`);
    tf(s.bar, "translate(1180 840)"); s.bar.k(.95 * ease(ramp(t, a("more", .7) - .1, a("ninety", .78) + .6)));
    popAt(s.still, SHORT ? 1180 : 1480, SHORT ? 150 : 520, t, a("inside", .95) - .2); popAt(s.card, 810, 80, t, a("ninety", .78) + .2, .98);
    popAt(s.tag, 810, 70, t, t0 - .2); op(s.tag, t < tB ? 1 : 0); };
  return s; })();

/* ======================================================================================================================
   7. povPool (j10 silent, j11): a crane lowers the rods into a deep pool of plain blue water; a splash, bubbles -> j11 FIRST PERSON from the
   pool floor looking up through blue water, the bright surface far above -> on "radiation" the calm card -> on "cool" the pool cut open:
   "about 6 m (20 ft) of water above the fuel", a worker well back at the edge -> on "blocks" the water blocks it. No glow, no symbols. */
S.povPool = (() => { const s = scene("povPool", "#0077b6", "#023e8a"), st = xWhole(s);
  const pool = (p, o = {}) => { const g = nG(p); xBg(g, xGrad([[0, "#f1faee"], [1, "#dee2e6"]])); el("rect", {x: -700, y: 250, width: 3300, height: 30, fill: "#adb5bd"}, g);
    el("rect", xA({x: 240, y: 260, width: 1140, height: 760, fill: "#b8b8b0", "stroke-width": 8}), g); g.w = el("rect", {x: 270, y: 300, width: 1080, height: 700, fill: xGrad([[0, "#48cae4"], [1, "#023e8a"]])}, g);
    g.rack = nG(g); for (let i = 0; i < 10; i++) { const r = nRod(g.rack, 230, 34); tf(r, `translate(${420 + i * 80} 880)`); } return g; };
  s.A = pool(st); s.hookA = nHook(s.A); s.bund = nG(s.A); for (let i = 0; i < 4; i++) { const r = nRod(s.bund, 230, 34); tf(r, `translate(${-60 + i * 40} 120)`); }
  s.spl = []; for (let i = 0; i < 8; i++) s.spl.push(el("circle", {r: 10, fill: "#fff", stroke: "#48cae4", "stroke-width": 3}, s.A));
  s.B = nG(st); xBg(s.B, xGrad([[0, "#90e0ef"], [.25, "#0096c7"], [1, "#03045e"]])); s.surf = el("ellipse", {cx: 810, cy: -40, rx: 900, ry: 140, fill: "#caf0f8", opacity: .8}, s.B);
  s.rays = nG(s.B, {opacity: .18}); for (let i = 0; i < 7; i++) el("path", {d: `M${300 + i * 180} -60 L${200 + i * 200} 1100 L${260 + i * 200} 1100 Z`, fill: "#fff"}, s.rays);
  s.near = [-1, 1].map(sg => { const r = nRod(s.B, 1500, 150); tf(r, `translate(${810 + sg * 640} 700)`); return r; }); s.mid = [-1, 1].map(sg => { const r = nRod(s.B, 1100, 80); tf(r, `translate(${810 + sg * 340} 720)`); return r; });
  s.bubB = []; for (let i = 0; i < 14; i++) s.bubB.push(el("circle", {r: 8 + (i % 4) * 5, fill: "#fff", opacity: .7}, s.B));
  s.rad = xCard(s.B, "RADIATION", "#7b2cbf", 1180, 300); xT(s.rad, 0, 30, "invisible energy that can", 54, INK, {class: ""}); xT(s.rad, 0, 100, "harm living things", 54, INK, {class: ""});
  s.C = pool(st); s.dep = nG(s.C); el("path", {d: "M1420 310 V820 M1395 340 L1420 310 L1445 340 M1395 790 L1420 820 L1445 790", fill: "none", stroke: INK, "stroke-width": 8}, s.dep);
  s.depL = g19Label(s.C, "about 6 m (20 ft) of water above the fuel", "#0077b6", 42); s.wk = nWorker(s.C, 170);
  s.waves = []; for (let i = 0; i < 6; i++) s.waves.push(el("path", {d: "M-60 0 Q-30 -16 0 0 T60 0", fill: "none", stroke: "#e0aaff", "stroke-width": 7, "stroke-linecap": "round"}, s.C));
  s.blk = chip(s.C, "💧 THE WATER BLOCKS IT", "#0077b6", {fs: 44});
  s.tag = pTag(st);
  s.run = t => { const t0 = SC.povPool.t0, s11 = xSeg("j11"), a = (w, f) => xW("j11", w, f), tB = s11 ? s11.t0 - .1 : 1e9, tC = xHas("j11", "cool") ? a("cool", .5) - .2 : 1e9;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    const dn = ease(ramp(t, t0, t0 + 1.8)), by = lerp(-140, 640, dn); tf(s.bund, `translate(810 ${by})`); tf(s.hookA, `translate(810 ${by + 6})`);
    s.spl.forEach((e, i) => { const u = t - t0 - .65, an = Math.PI + (i + .5) / 8 * Math.PI; set(e, "cx", 810 + Math.cos(an) * 160 * clamp(u / .5)); set(e, "cy", 300 + Math.sin(an) * 120 * clamp(u / .5) + 200 * Math.max(0, u - .3) ** 2); op(e, u > 0 && u < .9 ? 1 : 0); });
    s.bubB.forEach((e, i) => { const q = (t * .25 + i / 14) % 1; set(e, "cx", 380 + (i * 97) % 860 + 20 * Math.sin(t + i)); set(e, "cy", 1000 - q * 1100); });
    set(s.surf, "ry", 140 + 12 * Math.sin(t * 1.3)); tf(s.rays, `translate(${30 * Math.sin(t * .5)} 0)`);
    popAt(s.rad, 810, 440, t, a("radiation", .3), .95); op(s.rad, on(t, a("radiation", .3), tC, .25));
    tf(s.wk, "translate(130 252) scale(-1 1)"); popAt(s.depL, 880, 215, t, tC + .3);
    s.waves.forEach((e, i) => { const q = ((t - tC) * .5 + i / 6) % 1; tf(e, `translate(${560 + (i % 3) * 240} ${820 - q * 260}) scale(${1 - .3 * q})`); op(e, t > a("blocks", .9) - .6 ? (1 - q) * .9 : 0); });
    popAt(s.blk, 810, 120, t, a("blocks", .9) - .1);
    popAt(s.tag, 810, 70, t, t0 - .2); op(s.tag, t < tC ? 1 : 0); };
  return s; })();

/* ======================================================================================================================
   8. povCask (j12 silent, j13): years later: the rods go down into a tall cask; the heavy lid closes, THUNK -> j13 OUTSIDE under open sky:
   tall casks of steel and concrete on a concrete pad; a worker in a hard hat well back with a hand-held meter; the licence card. */
S.povCask = (() => { const s = scene("povCask", "#dee2e6", "#adb5bd"), st = xWhole(s);
  s.A = nG(st); xBg(s.A, xGrad([[0, "#e9ecef"], [1, "#ced4da"]])); el("rect", {x: -700, y: 860, width: 3300, height: 300, fill: "#adb5bd"}, s.A);
  s.ck = nCask(s.A, 620, 340); s.inside = nG(s.A); el("rect", {x: -130, y: -580, width: 260, height: 520, rx: 16, fill: "#343a40"}, s.inside);
  s.bund = nG(s.A); for (let i = 0; i < 4; i++) { const r = nRod(s.bund, 440, 40); tf(r, `translate(${-75 + i * 50} 0)`); } s.hook = nHook(s.A);
  s.yrs = povCard(s.A, "YEARS LATER...");
  s.B = nG(st); pSky(s.B, "#90e0ef", "#e0fbfc"); el("rect", {x: -700, y: 780, width: 3300, height: 500, fill: "#b7e4c7"}, s.B); s.pad = nPad(s.B, 1700);
  s.casks = [0, 1, 2, 3, 4].map(() => nCask(s.B, 470, 190)); s.wk = nWorker(s.B, 300);
  s.gan = nG(s.B); [1120, 1460].forEach(x => el("rect", xA({x: x - 14, y: 190, width: 28, height: 660, rx: 6, fill: "#ffb703", "stroke-width": 6}), s.gan));
  el("rect", xA({x: 1090, y: 176, width: 400, height: 40, rx: 8, fill: "#ffb703", "stroke-width": 6}), s.gan);
  for (let i = 0; i < 7; i++) el("path", {d: `M${1110 + i * 54} 180 l27 32 l27 -32`, stroke: INK, "stroke-width": 3, fill: "none", opacity: .5}, s.gan);
  s.cable = el("path", {stroke: INK, "stroke-width": 7}, s.gan); s.trol = el("rect", xA({x: 1250, y: 210, width: 80, height: 34, rx: 6, fill: "#6c757d", "stroke-width": 5}), s.gan);
  s.hk = nG(s.gan); el("rect", xA({x: -50, y: -16, width: 100, height: 22, rx: 6, fill: "#495057", "stroke-width": 5}), s.hk); s.mL = g19Label(s.B, "a hand-held meter", "#e85d04", 38);
  s.lic = chip(s.B, "LICENSED FOR UP TO 40 YEARS AT A TIME · CAN BE RENEWED", "#2d6a4f", {fs: 36}); s.sc = g19Label(s.B, "steel and concrete", INK, 44);
  s.tag = pTag(st);
  s.run = t => { const t0 = SC.povCask.t0, s13 = xSeg("j13"), a = (w, f) => xW("j13", w, f), tB = s13 ? s13.t0 - .1 : 1e9;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    tf(s.ck, "translate(810 860)"); tf(s.inside, "translate(810 860)"); const dn = ease(ramp(t, t0 - .2, t0 + .9)); tf(s.bund, `translate(810 ${lerp(-120, 560, dn)})`); tf(s.hook, `translate(810 ${lerp(-340, 340, dn)})`);
    op(s.hook, 1 - ramp(t, t0 + .9, t0 + 1.0)); const ld = ease(ramp(t, t0 + .9, t0 + 1.3)); tf(s.ck.lid, `translate(0 ${-260 * (1 - ld)})`); op(s.ck.lid, ramp(t, t0 + .7, t0 + .9));
    showCard(s.yrs, t, t0 - .2, tB, 196);
    tf(s.pad, "translate(810 860)"); const kc = ease(ramp(t, tB + .2, tB + 2.4)), yc = lerp(690, 830, kc), up = ease(ramp(t, tB + 2.6, tB + 3.6)), yh = yc - 470 - 70 - 300 * up;
    s.casks.forEach((c, i) => tf(c, `translate(${330 + i * 240} ${i === 4 ? yc : 830})`)); set(s.cable, "d", `M1290 244 V${yh - 14}`); tf(s.hk, `translate(1290 ${yh})`);
    const kw = ease(ramp(t, tB + .6, tB + 3.2)), wx = lerp(1830, 1640, kw); s.wk.go(wx, 900, {dir: -1, ph: 2 * Math.PI * 1640 / s.wk.stride}); tf(s.wk.arm, `translate(0 -210) rotate(${lerp(-10 * Math.sin(2 * Math.PI * wx / s.wk.stride), -62 + 5 * Math.sin(t * 2), kw)})`);
    popAt(s.mL, 1530, 470, t, a("check", .7)); popAt(s.sc, 810, 230, t, a("steel", .5)); popAt(s.lic, 810, 120, t, tB + .3, .95);
    popAt(s.tag, 810, 70, t, t0 - .2); op(s.tag, t < tB ? 1 : 0); };
  return s; })();

/* ======================================================================================================================
   9. povChoice (j14): the path forks: left STORE (the casks, kept safely for a very long time), right RECYCLE -> on "recycle" the bar of used
   fuel splits into what it is made of, one label kind per row: uranium / plutonium / leftover bits (names), about 95% / 1% / 4% (shares);
   arrows: the first two to "new fuel", the last to "waste, stored safely". */
S.povChoice = (() => { const s = scene("povChoice", "#cdb4db", "#ffc8dd"), st = xWhole(s);
  s.A = nG(st); pSky(s.A, "#a2d2ff", "#ffc8dd"); el("rect", {x: -700, y: 520, width: 3300, height: 800, fill: "#95d5b2"}, s.A);
  el("path", xA({d: "M640 1100 L760 640 L500 380 L600 360 L810 560 L1020 360 L1120 380 L860 640 L980 1100 Z", fill: "#e9c46a", "stroke-width": 7}), s.A);
  s.youA = nPellet(s.A, 130, {you: true}); s.lS = nG(s.A); el("rect", xA({x: -6, y: -60, width: 12, height: 160, fill: "#7f5539", "stroke-width": 4}), s.lS); el("rect", xA({x: -150, y: -130, width: 300, height: 90, rx: 14, fill: "#495057", "stroke-width": 6}), s.lS); xT(s.lS, 0, -70, "STORE", 58, "#fff");
  s.rS = nG(s.A); el("rect", xA({x: -6, y: -60, width: 12, height: 160, fill: "#7f5539", "stroke-width": 4}), s.rS); el("rect", xA({x: -170, y: -130, width: 340, height: 90, rx: 14, fill: "#2d6a4f", "stroke-width": 6}), s.rS); xT(s.rS, 0, -70, "RECYCLE", 58, "#fff");
  s.cks = [0, 1, 2].map(() => nCask(s.A, 200, 80)); s.long = g19Label(s.A, "⏳ for a very long time", INK, 38); s.rec = nRecycler(s.A);
  s.B = nG(st); xBg(s.B, xGrad([[0, "#d8f3dc"], [1, "#b7e4c7"]])); s.bar = nFuelSplit(s.B, SHORT ? 980 : 1100); s.barL = xT(s.B, 0, 0, "used fuel", 52, INK, {class: ""});
  s.arr = nG(s.B); s.dst = [g19Label(s.B, "♻️ new fuel", "#2d6a4f", 46), g19Label(s.B, "📦 waste, stored safely", "#495057", 42)];
  s.tag = pTag(st);
  s.run = t => { const t0 = SC.povChoice.t0, a = (w, f) => xW("j14", w, f), tB = a("recycle", .7) - .15;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    tf(s.A, `translate(810 560) scale(${1 + .08 * ease(ramp(t, t0 + 1, tB))}) translate(-810 -560)`);
    tf(s.youA, `translate(810 ${lerp(900, 700, ease(ramp(t, t0, t0 + 1.2)))}) scale(.9)`); popAt(s.lS, 470, 330, t, a("choice", .2)); popAt(s.rS, 1150, 330, t, a("choice", .2) + .2);
    s.cks.forEach((c, i) => { const k = Math.max(0, pop(t, a("stored", .45) + i * .1)); tf(c, `translate(${300 + i * 110} ${560}) scale(${k})`); }); popAt(s.long, 430, 640, t, a("long", .6));
    tf(s.rec, `translate(1400 ${330}) scale(${.7 * Math.max(0, pop(t, a("recycle", .7) - .5))})`);
    // B: the split, in place
    const ks = ease(ramp(t, tB + .4, tB + 1.4)); tf(s.bar, `translate(${810} 330)`); s.bar.run(ks); popAt(s.barL, 810 - 200 * ks, 230, t, tB + .1); op(s.barL, 1 - ks);
    const X = s.bar.parts.map((q, i) => 810 + q.x0 + ([0, 140, 260][i]) * ks - 200 * ks + q.w / 2), LX = SHORT ? [X[0], X[1], X[2]] : [X[0], X[1] + 40, X[2] + 190];
    s.bar.lab.forEach((L, i) => popAt(L, LX[i] - 810, SHORT && i === 1 ? -170 : 140, t, tB + 1.3 + i * .25, SHORT ? 1.35 : 1));
    s.arr.innerHTML = ""; const ka = ramp(t, tB + 2.2, tB + 2.7);
    if (ka > 0) { const ar = (x1, y1, x2, y2, c) => { el("path", {d: `M${x1} ${y1} L${lerp(x1, x2, ka)} ${lerp(y1, y2, ka)}`, stroke: c, "stroke-width": 12, "stroke-linecap": "round"}, s.arr); };
      ar(LX[0] - 40, 560, 520, 720, "#2d6a4f"); ar(LX[1], 560, 560, 720, "#2d6a4f"); ar(LX[2], 560, LX[2] - 60, 720, "#495057"); }
    popAt(s.dst[0], 520, SHORT ? 800 : 780, t, tB + 2.6, SHORT ? 1.35 : 1); popAt(s.dst[1], Math.min(SHORT ? 1300 : 1420, LX[2] - 60), SHORT ? 900 : 780, t, tB + 2.8, SHORT ? 1.35 : 1);
    popAt(s.tag, 810, 70, t, t0 - .2); op(s.tag, t < tB ? 1 : 0); };
  return s; })();

/* ======================================================================================================================
   10. povPop (j15, silent): POP! Rings rush out; back to normal size at the supermarket's battery bin: the pupil and the three buddies. */
S.povPop = (() => { const s = scene("povPop", "#ffd60a", "#ffbe0b"), st = xWhole(s);
  s.A = nG(st); xBg(s.A, xGrad([[0, "#ffe14d"], [1, "#ff9f1c"]], "radialGradient", {cx: .5, cy: .5, r: .7})); s.rings = [0, 1, 2, 3].map(i => el("circle", {cx: 810, cy: 480, r: 10, fill: "none", stroke: ["#fff", "#ff6f61", "#3a86ff", "#06d6a0"][i], "stroke-width": 30}, s.A));
  s.B = nG(st); s.shop = nShop(s.B); s.bin = nBin(s.B); s.kid = xKidN(s.B); s.bud = ["pip", "momo", "basil"].map(w => xBud(s.B, w));
  s.card = povCard(st, "POP! Back to normal size!");
  s.run = t => { const t0 = SC.povPop.t0, tB = t0 + .6; xVis(s.A, t < tB); xVis(s.B, t >= tB);
    s.rings.forEach((r, i) => { const u = (t - t0 + .3 - i * .1) / .7; set(r, "r", 20 + 1200 * clamp(u) ** 1.4); op(r, u > 0 && u < 1 ? 1 : 0); });
    tf(s.bin, "translate(1180 880) scale(.95)"); tf(s.kid, "translate(880 880) scale(.8)"); xBodyLife(s.kid, t);
    ["pip", "momo", "basil"].forEach((w, i) => { const k = Math.max(0, pop(t, tB + i * .12)); xShow(s.bud[i], [200, 420, 640][i], 900, 330 * k + .01, i === 1 ? "surprised" : "sit", t); });
    showCard(s.card, t, tB, SC.povPop.t1 + .5, 140); };
  return s; })();

/* the atom scene is long (j3, about 12 s): the camera moves in on "neutron" and back out after the split (no picture held over 10 s) */
(function () { const A = S.povAtom, st = A.tag.parentNode, g = el("g", {}, st); st.insertBefore(g, st.firstChild);
  Array.from(st.childNodes).forEach(c => { if (c !== g && c !== A.tag) g.appendChild(c); });
  const R0 = A.run; A.run = t => { R0(t); const a = (w, f) => xW("j3", w, f), tn = a("neutron", .5), ts = a("splits", .9);
    eCam(g, t, [[tn - .3, 810, 480, 1], [tn + .6, 760, 470, 1.25], [ts - .2, 760, 470, 1.25], [ts + .7, 810, 480, 1]]);
    op(L, ease(ramp(t, a("tiny", .1) - .5, a("tiny", .1) + .3))); };
  // on "a tiny bit called a neutron" the space round the atom slowly brightens to a lighter violet (eased, no flash)
  const L = el("rect", {x: -1200, y: -900, width: 3400, height: 2600, opacity: 0, fill: xGrad([[0, "#9d4edd"], [1, "#5a189a"]], "radialGradient", {cx: .5, cy: .5, r: .75})});
  g.insertBefore(L, g.childNodes[1]); })();
