/* ep19/pov.js: TheOneApp, Explored EP19, the BE THE THING journey. You are a TINY BIT OF WATER in the sea off East Coast Park,
   Singapore: you evaporate (gas), rise in warm air, condense into a cloud droplet (liquid), freeze high in a giant thunderstorm cloud
   (solid), help build the charge that makes lightning and thunder, grow into a hailstone, fall and melt into a raindrop, splash back into
   the sea and watch a waterspout. Natural sound only, no music. Load after ep19/lib19.js and ep19/scenes.js.
   Rule 9: water vapour is never drawn as white puffs (a dotted outline or dotted trails only: you cannot see it); a cloud is droplets;
   the storm cloud and Mount Everest to true scale (km); the waterspout's funnel is droplets, the spray ring at its foot is sea water.
   Rule 3: gentle. The lightning flash is soft (a glow, never a full white screen, at most one flash a second).
   YOU: the dome along the bottom of the first-person views shows your state (g19You); the buddies ride on it in back view. Every frame
   depends only on t. House rules: cut on Heart's words, no picture held over 10 s. */

const pTag = p => xYouTag(p, "You: a tiny bit of water 💧");
const pTagRun = (g, t, a, b) => { popAt(g, 810, 70, t, a); op(g, on(t, a, b, .3)); };
// a mist field inside a cloud: soft white blobs that rush past (dir +1: we rise, so the mist falls past us)
function pMist(p, n = 26, col = "#ffffff") { const g = el("g", {}, p); seed = 51; g.b = [];
  for (let i = 0; i < n; i++) g.b.push({e: el("ellipse", {rx: 120 + rnd() * 200, ry: 60 + rnd() * 90, fill: col, opacity: .35 + rnd() * .35}, g), x: -250 + rnd() * 2100, p: rnd(), s: .6 + rnd() * .8});
  g.run = (t, v = 1) => g.b.forEach(o => { const y = ((o.p + t * .35 * v * o.s) % 1 + 1) % 1; tf(o.e, `translate(${o.x} ${-300 + y * 1500}) scale(${o.s})`); }); return g; }
// rising dotted vapour trails (never white puffs)
function pVap(p, n = 12, sd = 61, col = "#ffffff") { const g = el("g", {}, p); seed = sd; g.v = [];
  for (let i = 0; i < n; i++) g.v.push({e: el("path", {d: "M0 0 q22 -60 0 -120 q-22 -60 0 -120", fill: "none", stroke: col, "stroke-width": 9, "stroke-dasharray": "3 22", "stroke-linecap": "round"}, g), x: -100 + rnd() * 1800, y: 300 + rnd() * 600, p: rnd()});
  g.run = (t, k = 1, sp = .45) => g.v.forEach(o => { const q = (t * sp + o.p) % 1; tf(o.e, `translate(${o.x} ${o.y - q * 320})`); op(o.e, k * Math.sin(q * Math.PI) * .9); }); return g; }

/* ======================================================================================================================
   1. povShrink (silent, 3.0 s): East Coast Park, the camera dives towards the sea; the buddies shrink with us (back view) -> the Sparkle
   Warp -> a splash, and the view opens under the bright water. */
// 12 Dec: the buddies' reactions on the ride (lib19.js g19YouRun): [segment, word (or seconds after its start), seconds, pose]
window.YOU_REACT = [["j2", "rises", 1.4, "cheer"], ["j3", "cloud", 1.5, "cheer"], ["j4", "everest", 1.6, "surprised"], ["j5", "rub", 1.4, "surprised"],
  ["j8", "hit", 1.4, "surprised"], ["j8", "hailstone", 1.8, "cheer"], ["j10", "fall", 1.5, "surprised"], ["j12", 0.15, 1.6, "cheer"]];
S.povShrink = (() => { const s = scene("povShrink", "#8ecae6", "#fefae0"), st = xWhole(s);
  s.A = el("g", {}, st); s.cam = el("g", {}, s.A); s.park = g19Park(s.cam); s.bud = el("g", {}, s.A); s.bb = ["basil", "pip", "momo"].map(w => xBud(s.bud, w, false));
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#ffffff"], [.3, "#90e0ef"], [1, "#023e8a"]], "radialGradient", {cx: .5, cy: .5, r: .7}));
  s.sh = [0, 1, 2].map(() => pShock(s.B)); seed = 33; s.stars = []; for (let i = 0; i < 46; i++) { const e = el("g", {}, s.B); pStar(e, 10 + rnd() * 16, RAIN[i % 7]); s.stars.push({e, a: rnd() * Math.PI * 2, p: rnd()}); }
  s.bw = el("g", {}, s.B); s.bw.b = ["basil", "pip", "momo"].map(w => xBud(s.bw, w, false));
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#caf0f8"], [.4, "#48cae4"], [1, "#0077b6"]])); s.splash = xWord(s.C, "SPLASH!", "#90e0ef", 120); s.shC = pShock(st);
  s.tag = pTag(st);
  s.run = t => { const t0 = SC.povShrink.t0, D = SC.povShrink.t1 - t0, u = (t - t0) / D;
    xVis(s.A, u < .45); xVis(s.B, xIn(u, .45, .78)); xVis(s.C, u >= .78);
    const e = ease(clamp((u - .02) / .43)), z = Math.exp(2.6 * e); s.park.run(t);
    tf(s.cam, `translate(810 480) scale(${z}) translate(${-lerp(810, 900, e)} ${-lerp(480, 640, e)})`);
    const kb = 1 - e; s.bb.forEach((b, i) => xShow(b, lerp(430 + i * 170, 900, e), lerp(1010, 640, e), 280 * kb + 4, "back", t, {op: kb > .05 ? 1 : 0}));
    const w = (u - .45) / .33; s.sh.forEach((g, i) => { const q = (w * 1.6 + i / 3) % 1; g.at(810, 480, q * 1300, (1 - q) * .9); });
    s.stars.forEach(o => { const q = (w * 1.4 + o.p) % 1, r = 60 + q * q * 1300; tf(o.e, `translate(${810 + Math.cos(o.a + w) * r} ${480 + Math.sin(o.a + w) * r}) rotate(${q * 360}) scale(${.4 + q * 1.8})`); op(o.e, Math.sin(q * Math.PI)); });
    s.bw.b.forEach((b, i) => { const an = i / 3 * Math.PI * 2 + w * 5, rr = 150 * (1 - w * .6); xShow(b, 810 + Math.cos(an) * rr, 480 + Math.sin(an) * rr + 60, lerp(150, 60, w), "back", t, {rot: Math.sin(w * 9 + i) * 20}); });
    xWordRun(s.splash, 810, 420, t, t0 + D * .79, 1.0, -6); s.shC.at(810, 480, ramp(u, .78, 1) * 1400, u >= .78 ? 1 - ramp(u, .78, 1) : 0, 40);
    pTagRun(s.tag, t, t0 + .2, SC.povShrink.t1 + .4); };
  return s; })();

/* ======================================================================================================================
   2. povSea (j1): FIRST PERSON under the bright sea off East Coast Park: sun shafts through the water, bubbles; you are a clear water dome
   -> on "Sun" OUTSIDE, a cut-away of the sea surface: the Sun's light warms the top of the water, one tiny bit (you, in a yellow ring)
   gains heat -> on "evaporate" FIRST PERSON again: you rise through the shining surface and become water vapour: the dome is only a
   dotted outline (a gas nobody can see), dotted trails rise round you. */
S.povSea = (() => { const s = scene("povSea", "#48cae4", "#0077b6"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#caf0f8"], [.35, "#48cae4"], [1, "#03045e"]]));
  s.shafts = el("g", {}, s.A); [0, 1, 2, 3, 4].forEach(i => el("path", {d: `M${200 + i * 340} -200 L${60 + i * 360} 1200 L${200 + i * 360} 1200 L${300 + i * 340} -200 Z`, fill: "#fffbe0", opacity: .22}, s.shafts));
  s.surfA = el("path", {d: "M-700 -30 Q-300 -50 100 -30 T900 -30 T1700 -30 T2600 -30", fill: "none", stroke: "#fff", "stroke-width": 10, opacity: .8}, s.A);
  seed = 12; s.bub = []; for (let i = 0; i < 22; i++) s.bub.push({e: el("circle", {r: 6 + rnd() * 16, fill: "#fff", "fill-opacity": .25, stroke: "#fff", "stroke-width": 3}, s.A), x: -100 + rnd() * 1800, p: rnd()});
  s.fish = el("g", {}, s.A); [[0, 0], [70, 40], [-60, 50]].forEach(([x, y]) => el("path", {d: `M${x} ${y} q30 -16 60 0 q-30 16 -60 0 Z M${x} ${y} l-18 -12 v24 Z`, fill: "#023e8a", opacity: .5}, s.fish));
  s.meA = g19You(s.A); s.cardA = povCard17(st, "📍 THE SEA OFF EAST COAST PARK");
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#8ecae6"], [1, "#fefae0"]])); el("rect", {x: -700, y: 520, width: 3300, height: 1600, fill: xGrad([[0, "#2a9dc4"], [1, "#03045e"]])}, s.B);
  el("path", {d: "M-700 520 Q-300 505 100 520 T900 520 T1700 520 T2600 520", fill: "none", stroke: "#fff", "stroke-width": 8}, s.B);
  s.sunB = el("g", {transform: "translate(300 170)"}, s.B); g19Sun(s.sunB, 95);   /* 12 Dec: the kit Sun */
  s.raysB = [0, 1, 2, 3].map(i => el("path", {d: "M0 0 L-300 0", stroke: "#ffbe0b", "stroke-width": 16, "stroke-linecap": "round", "stroke-dasharray": "36 26", fill: "none"}, s.B));
  seed = 4; s.mol = []; for (let i = 0; i < 40; i++) s.mol.push({e: el("circle", {r: 12, fill: "#90e0ef", stroke: "#023e8a", "stroke-width": 3}, s.B), x: -100 + (i % 10) * 200 + rnd() * 80, y: 560 + Math.floor(i / 10) * 110 + rnd() * 40, p: rnd() * 6});
  s.youB = el("g", {}, s.B); el("circle", {r: 34, fill: "none", stroke: xYou, "stroke-width": 10}, s.youB); el("circle", {r: 15, fill: "#90e0ef", stroke: "#023e8a", "stroke-width": 3}, s.youB);
  s.labB = pLab(s.B, 120, -150, "gains heat", "#e85d04", 44); s.labY = pLab(s.B, -150, -120, "you", INK, 40);
  s.C = el("g", {}, st); s.camC = el("g", {}, s.C); xBg(s.camC, xGrad([[0, "#8ecae6"], [.5, "#caf0f8"], [1, "#fefae0"]]));
  s.seaC = el("g", {}, s.camC); el("rect", {x: -700, y: 640, width: 3300, height: 2000, fill: xGrad([[0, "#48cae4"], [1, "#03045e"]])}, s.seaC);
  el("path", {d: "M-700 640 Q-300 620 100 640 T900 640 T1700 640 T2600 640", fill: "none", stroke: "#fff", "stroke-width": 12}, s.seaC);
  s.glint = el("g", {}, s.seaC); seed = 70; for (let i = 0; i < 30; i++) el("path", {d: `M${-150 + rnd() * 1920} ${650 + rnd() * 80} h${20 + rnd() * 30}`, stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round"}, s.glint);
  s.vapC = pVap(s.C, 14, 61, "#ffffff"); s.meC = g19You(s.C); s.labC = g19Label(s.C, "water vapour: a gas you can't see", "#118ab2", 42);
  s.tag = pTag(st);
  s.run = t => { const a = (w, f) => xW("j1", w, f), t0 = SC.povSea.t0, tS = a("sun", .4) - .1, tE = a("evaporate", .65) - .1;
    xVis(s.A, t < tS); xVis(s.B, xIn(t, tS, tE)); xVis(s.C, t >= tE);
    // A: under water
    tf(s.shafts, `translate(${20 * Math.sin(t * .4)} 0)`); s.bub.forEach(b => { const q = (t * .25 + b.p) % 1; tf(b.e, `translate(${b.x + 14 * Math.sin(t + b.p * 9)} ${1000 - q * 1100})`); op(b.e, Math.sin(q * Math.PI)); });
    tf(s.fish, `translate(${1500 - ((t - t0) * 60) % 2200} 300)`); g19YouRun(s.meA, t, "drop"); pCard(s.cardA, t, t0 + .3, tS, 190);
    // B: the cut-away: the Sun warms the top of the sea
    s.raysB.forEach((r, i) => { const x1 = 380 + i * 60, y1 = 240 + i * 20, x2 = 520 + i * 260, y2 = 500; set(r, "d", `M${x1} ${y1} L${x2} ${y2}`); set(r, "stroke-dashoffset", -t * 80); op(r, ramp(t, tS, tS + .4)); });
    s.mol.forEach((m, i) => { const top = m.y < 600, hot = top ? ramp(t, tS + .3, tS + 1.2) : 0, j = 3 + 9 * hot; tf(m.e, `translate(${m.x + j * Math.sin(t * 9 + m.p)} ${m.y + j * Math.cos(t * 7 + m.p)})`); set(m.e, "fill", mix("#90e0ef", "#ffb703", hot * .8)); });
    const yb = 560 - 60 * ramp(t, tE - .9, tE); tf(s.youB, `translate(900 ${yb + 4 * Math.sin(t * 9)})`); pLabRun2(s.labB, 900, yb, t, tS + .8); pLabRun2(s.labY, 900, yb, t, tS + .2);
    // C: up through the surface: the sea drops away below; you are now a gas (a dotted outline)
    const kc = ease(ramp(t, tE, tE + 2.2)); tf(s.seaC, `translate(0 ${lerp(-500, 420, kc)})`); s.vapC.run(t, ramp(t, tE + .4, tE + 1.2));
    g19YouRun(s.meC, t, ["drop", "vapour", ramp(t, tE + .2, tE + 1.4)]); popAt(s.labC, 810, 300, t, a("vapour", .8) + .3);
    pTagRun(s.tag, t, t0 - .1, tS); };
  return s; })();

/* ======================================================================================================================
   3. povRise (j2): FIRST PERSON looking down: the real east coast of Singapore (Natural Earth, geo19 SG) drops away below as we rise;
   shimmer lines over the warm sea -> on "expands" OUTSIDE: a bubble of air over the warm sea gains heat, grows (expands) and rises
   (card WARM AIR RISES) -> on "like" a hot-air balloon rises beside us against the morning sky, the coast far below. */
S.povRise = (() => { const s = scene("povRise", "#8ecae6", "#fefae0"), st = xWhole(s);
  s.A = el("g", {}, st); s.mapA = el("g", {}, s.A); g19Map(s.mapA, GEO19.SG, {sea: "#2a9dc4", land: "#95d5b2"}); s.ecpA = g19Pin(s.mapA, "#e63946", 1.1); tf(s.ecpA, `translate(${GEO19.SG.ecp[0]} ${GEO19.SG.ecp[1]})`);
  s.lecp = g19Label(s.mapA, "East Coast Park", INK, 40); tf(s.lecp, `translate(${GEO19.SG.ecp[0] + 40} ${GEO19.SG.ecp[1] + 90})`);
  s.shim = el("g", {}, s.A); for (let i = 0; i < 9; i++) el("path", {d: "M0 0 q20 -30 0 -60 q-20 -30 0 -60", fill: "none", stroke: "#fff", "stroke-width": 6, opacity: .5, transform: `translate(${-50 + i * 220} ${640 + (i % 3) * 90})`}, s.shim);
  s.cloudsA = el("g", {}, s.A); [[200, 200], [1300, 120], [700, 60]].forEach(([x, y], i) => tf(g19Puff(s.cloudsA, 360, i + 2), `translate(${x} ${y})`)); op(s.cloudsA, .55);
  s.vapA = pVap(s.A, 10, 64); s.meA = g19You(s.A);
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#bde0fe"], [1, "#fefae0"]])); el("rect", {x: -700, y: 760, width: 3300, height: 1400, fill: xGrad([[0, "#2a9dc4"], [1, "#023e8a"]])}, s.B);
  el("path", {d: "M-700 760 Q-300 745 100 760 T900 760 T1700 760 T2600 760", fill: "none", stroke: "#fff", "stroke-width": 8}, s.B);
  s.heatB = el("g", {}, s.B); for (let i = 0; i < 7; i++) el("path", {d: "M0 0 q16 -24 0 -48 q-16 -24 0 -48", fill: "none", stroke: "#ff9f1c", "stroke-width": 7, "stroke-linecap": "round", transform: `translate(${200 + i * 200} 750)`}, s.heatB);
  s.parcel = el("g", {}, s.B); el("circle", {r: 120, fill: "#ffd6a5", "fill-opacity": .5, stroke: "#e85d04", "stroke-width": 7, "stroke-dasharray": "18 12"}, s.parcel);
  seed = 7; s.dots = []; for (let i = 0; i < 18; i++) s.dots.push({e: el("circle", {r: 7, fill: "#e85d04"}, s.parcel), a: rnd() * 6.28, r: rnd() * .8});
  s.upB = el("g", {}, s.B); [0, 1, 2].forEach(i => el("path", xA({d: "M0 40 V-40 L-30 -10 M0 -40 L30 -10", fill: "none", stroke: "#e85d04", "stroke-width": 12, transform: `translate(${-90 + i * 90} 0)`}), s.upB));
  s.cardB = povCard17(st, "WARM AIR RISES ⬆"); s.rowB = xRows(s.B, "warm air", "expands and rises", INK, "#e85d04", 48, 40);
  s.C = el("g", {}, st); s.camC = el("g", {}, s.C); xBg(s.camC, xGrad([[0, "#a2d2ff"], [.6, "#cdeafe"], [1, "#fefae0"]]));
  s.farC = el("g", {}, s.camC); el("rect", {x: -700, y: 900, width: 3300, height: 1400, fill: "#2a9dc4"}, s.farC); el("path", {d: "M-700 905 Q300 880 900 896 T2600 900 V960 H-700 Z", fill: "#95d5b2", stroke: INK, "stroke-width": 4}, s.farC);
  for (let i = 0; i < 12; i++) el("rect", {x: -100 + i * 160, y: 870 - (i % 3) * 16, width: 40, height: 30 + (i % 3) * 16, fill: "#adb5bd", stroke: INK, "stroke-width": 2}, s.farC);
  [[150, 300], [1400, 240]].forEach(([x, y], i) => tf(g19Puff(s.camC, 300, 9 + i), `translate(${x} ${y})`));
  s.bal = el("g", {}, s.C); el("path", xA({d: "M0 -260 C150 -260 180 -110 110 -20 L40 60 H-40 L-110 -20 C-180 -110 -150 -260 0 -260 Z", fill: "#e63946"}), s.bal);
  el("path", {d: "M0 -260 C60 -200 60 -60 30 60 M0 -260 C-60 -200 -60 -60 -30 60", stroke: "#ffd166", "stroke-width": 16, fill: "none"}, s.bal); el("path", xA({d: "M0 -260 C150 -260 180 -110 110 -20 L40 60 H-40 L-110 -20 C-180 -110 -150 -260 0 -260 Z", fill: "none"}), s.bal);
  el("path", {d: "M-36 60 L-30 110 M36 60 L30 110", stroke: INK, "stroke-width": 4}, s.bal); el("rect", xA({x: -34, y: 108, width: 68, height: 50, rx: 8, fill: "#a0522d", "stroke-width": 5}), s.bal);
  s.flame = el("path", {d: "M0 70 Q-14 40 0 18 Q14 40 0 70 Z", fill: "#ffbe0b", stroke: "#e85d04", "stroke-width": 3}, s.bal);
  s.vapC = pVap(s.C, 10, 66); s.meC = g19You(s.C);
  s.tag = pTag(st);
  s.run = t => { const a = (w, f) => xW("j2", w, f), t0 = SC.povRise.t0, tX = a("expands", .3) - .15, tL = a("like", .55) - .1;
    xVis(s.A, t < tX); xVis(s.B, xIn(t, tX, tL)); xVis(s.C, t >= tL);
    // A: looking down, the coast drops away (we rise)
    const ka = ease(ramp(t, t0 - .3, tX)), z = lerp(1.6, .75, ka); tf(s.mapA, `translate(810 480) scale(${z}) translate(${-GEO19.SG.ecp[0] + 60} ${-GEO19.SG.ecp[1] + 40})`);
    s.shim.querySelectorAll("path").forEach((e, i) => op(e, .5 * Math.max(0, Math.sin(t * 3 + i)))); s.vapA.run(t, 1); g19YouRun(s.meA, t, "vapour");
    // B: the bubble of warm air expands and rises
    const kb = ramp(t, tX + .1, tL - .2); tf(s.parcel, `translate(810 ${lerp(640, 300, ease(kb))}) scale(${lerp(.8, 1.35, ease(ramp(t, tX + .1, tX + 1.2)))})`);
    s.dots.forEach((d, i) => { const r = 100 * d.r, j = 10; tf(d.e, `translate(${Math.cos(d.a + t * 3) * r + j * Math.sin(t * 11 + i)} ${Math.sin(d.a + t * 3) * r + j * Math.cos(t * 9 + i)})`); });
    tf(s.upB, `translate(810 ${lerp(860, 520, ease(kb))})`); op(s.upB, ramp(t, tX + .5, tX + .8)); pCard(s.cardB, t, a("rises", .45), tL, 820); popAt(s.rowB, 1250, 260, t, tX + .2, .9);
    s.heatB.querySelectorAll("path").forEach((e, i) => op(e, .3 + .7 * Math.max(0, Math.sin(t * 4 + i))));
    // C: the hot-air balloon rises with us; the coast far below
    const kc = ease(ramp(t, tL, SC.povRise.t1 + .4)); tf(s.camC, `translate(0 ${lerp(0, 360, kc)})`); tf(s.bal, `translate(${1240 + 10 * Math.sin(t)} ${lerp(820, 380, kc)}) scale(1.05)`);
    tf(s.flame, `scale(1 ${1 + .25 * Math.sin(t * 17)})`); s.vapC.run(t, 1); g19YouRun(s.meC, t, "vapour");
    pTagRun(s.tag, t, t0 - .1, tX); };
  return s; })();

/* ======================================================================================================================
   4. povCondense (j3): FIRST PERSON high up: cooler, paler sky; a thermometer drops -> on "lose" the dotted trails snap into round water
   droplets all round you, and your dome turns into clear water (vapour -> droplet) -> on "Millions" OUTSIDE: a white cloud forms over
   the sea off East Coast; a zoom circle shows it is made of millions of tiny droplets. */
S.povCondense = (() => { const s = scene("povCondense", "#a2d2ff", "#e0fbfc"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#90b8e0"], [1, "#e0fbfc"]])); s.vapA = pVap(s.A, 16, 67, "#ffffff");
  seed = 3; s.dropsA = []; for (let i = 0; i < 34; i++) { const d = wDrop(s.A, 14 + rnd() * 22); s.dropsA.push({e: d, x: -120 + rnd() * 1860, y: 40 + rnd() * 640, p: rnd()}); }
  s.th = g19Thermo(s.A, 360); s.thL = g19Label(s.A, "cooler", "#4361ee", 44); s.meA = g19You(s.A);
  s.C = el("g", {}, st); s.park = g19Park(s.C); s.cl = g19Puff(s.park.cloud, 520, 4); s.zoom = el("g", {}, s.C);
  el("circle", {r: 230, fill: "#fff", stroke: INK, "stroke-width": 10}, s.zoom); const zc = xClip(s.zoom, ["circle", {r: 222}]); xBg(zc, "#f1faff");
  seed = 20; for (let i = 0; i < 40; i++) tf(wDrop(zc, 12 + rnd() * 10), `translate(${(rnd() - .5) * 420} ${(rnd() - .5) * 420})`);
  s.zl = el("path", {d: "", stroke: INK, "stroke-width": 6, fill: "none", "stroke-dasharray": "14 10"}, s.C); s.zlab = g19Label(s.C, "tiny droplets", "#118ab2", 40);
  s.cardC = povCard17(st, "MILLIONS OF DROPLETS = A CLOUD ☁️");
  s.tag = pTag(st);
  s.run = t => { const a = (w, f) => xW("j3", w, f), t0 = SC.povCondense.t0, tL = a("lose", .35) - .1, tM = a("millions", .7) - .1;
    xVis(s.A, t < tM); xVis(s.C, t >= tM);
    const kd = ramp(t, tL + .2, a("droplet", .55) + .2); s.vapA.run(t, 1 - kd);
    s.dropsA.forEach(d => { const k = ramp(t, tL + .2 + d.p * .8, tL + .5 + d.p * .8); tf(d.e, `translate(${d.x + 8 * Math.sin(t + d.p * 9)} ${d.y + 10 * Math.sin(t * .8 + d.p * 5)}) scale(${Math.max(0, pop(t, tL + .2 + d.p * .8, .3))})`); op(d.e, k); });
    tf(s.th, "translate(1250 520)"); s.th.at(lerp(28, 8, ramp(t, t0, tL))); popAt(s.thL, 1250, 640, t, a("cooler", .2));
    g19YouRun(s.meA, t, ["vapour", "drop", kd]);
    // C: the cloud forms over the sea
    s.park.run(t); const kc = ease(ramp(t, tM - .2, tM + 1.6)); tf(s.cl, `scale(${lerp(.2, 1.1, kc)})`); op(s.cl, ramp(t, tM - .2, tM + .4));
    const zk = Math.max(0, pop(t, a("cloud", .9) - .3)); tf(s.zoom, `translate(560 260) scale(${zk * .9})`); op(s.zl, ramp(t, a("cloud", .9) - .3, a("cloud", .9))); set(s.zl, "d", "M1060 250 L760 260");
    popAt(s.zlab, 560, 520, t, a("cloud", .9)); pCard(s.cardC, t, tM + .3, SC.povCondense.t1 + .6, 840);
    pTagRun(s.tag, t, t0 - .1, tL); };
  return s; })();

/* ======================================================================================================================
   5. povTower (j4): FIRST PERSON inside the growing cloud: mist rushes down past us, up-arrows of warm, wet air (we rise) -> on "cloud"
   OUTSIDE, wide and TO TRUE SCALE: a kilometre scale, the cloud grows into a thunderstorm cloud with a flat anvil top (about 14 km)
   beside Mount Everest (8.8 km) -> on "Near" the anvil top, close: a thermometer falls below 0 °C while sunny Singapore lies far below
   -> on "lose" FIRST PERSON: your droplet freezes into ice (the dome frosts over), six-sided crystals form round you. */
S.povTower = (() => { const s = scene("povTower", "#adb5bd", "#e9ecef"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#ced4da"], [1, "#f8f9fa"]])); s.mistA = pMist(s.A, 30);
  s.upA = []; for (let i = 0; i < 6; i++) { const g = el("g", {}, s.A); el("path", {d: "M0 60 V-60 M-30 -26 L0 -60 L30 -26", stroke: "#ffffff", "stroke-width": 16, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round"}, g); el("path", {d: "M0 60 V-60 M-30 -26 L0 -60 L30 -26", stroke: "#ff9f1c", "stroke-width": 8, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round"}, g); s.upA.push({g, x: 60 + i * 300, p: i / 6}); }
  s.meA = g19You(s.A); s.cardA = povCard17(st, "WARM, WET AIR RUSHES UP ⬆");
  // B: true scale. 1 km = 52 px; sea level at y = 900; the cloud top about 14 km (y = 172); Everest 8.85 km (y = 440)
  const KM = 52, Y0 = 900;
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#5fa8d3"], [.7, "#bde0fe"], [1, "#fefae0"]])); el("rect", {x: -700, y: Y0, width: 3300, height: 1300, fill: "#2a9dc4"}, s.B);
  const sc = el("g", {}, s.B); el("path", {d: `M-40 ${Y0} V${Y0 - 15 * KM}`, stroke: INK, "stroke-width": 6}, sc);
  [0, 5, 10, 15].forEach(k => { el("path", {d: `M-40 ${Y0 - k * KM} H-10`, stroke: INK, "stroke-width": 6}, sc); xT(sc, -110, Y0 - k * KM + 14, k + " km", 36, INK); });
  for (let k = 1; k < 15; k++) if (k % 5) el("path", {d: `M-40 ${Y0 - k * KM} H-24`, stroke: INK, "stroke-width": 3}, sc);
  s.ev = el("g", {transform: `translate(260 ${Y0})`}, s.B); const eh = 8.85 * KM;
  el("path", xA({d: `M-300 0 L-120 ${-eh * .55} L-60 ${-eh * .7} L0 ${-eh} L70 ${-eh * .74} L140 ${-eh * .52} L330 0 Z`, fill: "#8d99ae"}), s.ev);
  el("path", {d: `M-60 ${-eh * .7} L0 ${-eh} L70 ${-eh * .74} L40 ${-eh * .66} L10 ${-eh * .76} L-20 ${-eh * .64} Z`, fill: "#fff", stroke: INK, "stroke-width": 4}, s.ev);
  s.evL = xRows(s.B, "Mount Everest", "8.8 km tall", INK, "#6d597a", 44, 36);
  s.tw = g19Tower(s.B, {sd: 23}); s.twL = xRows(s.B, "thunderstorm cloud", "about 14 km tall", INK, "#6d597a", 40, 34);
  s.topLine = el("path", {d: "", stroke: INK, "stroke-width": 4, "stroke-dasharray": "12 10"}, s.B);
  // C: the anvil top, close: a wide flat floor of cloud in the high, dark-blue sky; ice sparkles; a window down to sunny Singapore
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#03045e"], [.6, "#0077b6"], [1, "#90e0ef"]]));
  s.topC = el("path", xA({d: "M-700 660 Q-500 610 -300 650 Q-100 618 100 655 Q300 612 520 650 Q760 608 980 648 Q1200 614 1420 650 Q1640 616 1900 652 L2600 660 V1500 H-700 Z", fill: xGrad([[0, "#ffffff"], [1, "#dfe7fd"]]), "stroke-width": 7}), s.C);
  seed = 29; s.spk = []; for (let i = 0; i < 18; i++) s.spk.push({e: g19Crystal(s.C, 10 + rnd() * 12, "#ffffff"), x: -100 + rnd() * 1700, y: 300 + rnd() * 330, p: rnd()});
  s.thC = g19Thermo(s.C, 380); s.thCL = g19Label(s.C, "below 0 °C", "#4361ee", 48);
  s.peek = el("g", {}, s.C); el("circle", {r: 190, fill: "#fff", stroke: INK, "stroke-width": 10}, s.peek); const pk = xClip(s.peek, ["circle", {r: 182}]);
  const pg = el("g", {transform: "scale(.42) translate(-810 -600)"}, pk); s.pkPark = g19Park(pg); s.sgL = g19Label(s.C, "sunny Singapore, far below", INK, 38);
  // D: you freeze
  s.D = el("g", {}, st); xBg(s.D, xGrad([[0, "#e0fbfc"], [1, "#bde0fe"]])); s.mistD = pMist(s.D, 18, "#ffffff");
  seed = 31; s.crD = []; for (let i = 0; i < 22; i++) { const c = g19Crystal(s.D, 18 + rnd() * 26); s.crD.push({e: c, x: -100 + rnd() * 1800, y: 40 + rnd() * 640, p: rnd(), r: rnd() * 360}); }
  s.meD = g19You(s.D); s.labD = xRows(s.D, "ice", "a solid", "#118ab2", "#6d597a", 56, 46);
  s.tag = pTag(st);
  s.run = t => { const a = (w, f) => xW("j4", w, f), t0 = SC.povTower.t0, tC = a("cloud", .12) - .1, tN = a("near", .45) - .1, tL = a("lose", .74) - .1;
    xVis(s.A, t < tC); xVis(s.B, xIn(t, tC, tN)); xVis(s.C, xIn(t, tN, tL)); xVis(s.D, t >= tL);
    s.mistA.run(t, 1.4); s.upA.forEach(u => { const q = (t * .6 + u.p) % 1; tf(u.g, `translate(${u.x} ${1000 - q * 1100})`); op(u.g, Math.sin(q * Math.PI)); }); g19YouRun(s.meA, t, "drop"); pCard(s.cardA, t, t0 + .2, tC, 190);
    // B: the cloud grows to true scale beside Everest
    const kg = ease(ramp(t, tC + .1, a("everest", .35) + .2)); s.tw.grow(kg); const sk = 14 * KM / 900; tf(s.tw, `translate(950 ${Y0}) scale(${sk})`);
    popAt(s.evL, 260, Y0 - eh - 110, t, a("everest", .35)); popAt(s.twL, 1490, 440, t, a("everest", .35) + .5);   // 12 Dec: beside the tower, under the anvil (the dashed cloud-top line ran through it)
    set(s.topLine, "d", `M-40 ${Y0 - s.tw.h * sk} H1500`); op(s.topLine, ramp(t, a("everest", .35) + .4, a("everest", .35) + .8));
    // C: below zero at the top
    tf(s.thC, "translate(1300 470)"); s.thC.at(lerp(5, -30, ramp(t, tN + .2, a("zero", .52) + .3))); popAt(s.thCL, 1300, 590, t, a("zero", .52));
    s.spk.forEach(c => { tf(c.e, `translate(${c.x + 8 * Math.sin(t + c.p * 7)} ${c.y + 10 * Math.sin(t * .6 + c.p * 5)}) rotate(${t * 25 + c.p * 300})`); op(c.e, .4 + .6 * Math.abs(Math.sin(t * 1.5 + c.p * 9))); });
    s.pkPark.run(t); popAt(s.peek, 470, 760, t, a("sunny", .6) - .3); popAt(s.sgL, 470, 520, t, a("sunny", .6));
    // D: freeze
    const kf = ramp(t, a("freeze", .82) - .2, a("freeze", .82) + .8); s.mistD.run(t, .5);
    s.crD.forEach(c => { tf(c.e, `translate(${c.x + 10 * Math.sin(t + c.p * 6)} ${c.y + 12 * Math.sin(t * .7 + c.p * 4)}) rotate(${c.r + t * 20}) scale(${Math.max(0, pop(t, tL + .4 + c.p, .4))})`); });
    g19YouRun(s.meD, t, ["drop", "ice", kf]); popAt(s.labD, 1250, 220, t, a("solid", .95) - .1);
    pTagRun(s.tag, t, t0 - .1, tC); };
  return s; })();

/* ======================================================================================================================
   6. povBump (j5): FIRST PERSON in the storm cloud: ice crystals rush UP past us, soft hail pellets (graupel) fall DOWN; where they
   bump and rub, tiny sparks of light; labels "ice crystal" and "soft hail" (one row of names) -> on "bumps" OUTSIDE, a cut-away of the
   storm cloud: small + charges gather high up, small - charges lower down -> on "like" a balloon rubbed on Pip's fur: the fur stands up
   towards it (the same push and pull of charge). */
S.povBump = (() => { const s = scene("povBump", "#6c757d", "#adb5bd"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#495057"], [1, "#adb5bd"]])); s.mistA = pMist(s.A, 22, "#dee2e6");
  seed = 8; s.ic = []; for (let i = 0; i < 18; i++) s.ic.push({e: g19Crystal(s.A, 20 + rnd() * 18), x: -100 + rnd() * 1800, p: rnd(), r: rnd() * 360});
  s.gr = []; for (let i = 0; i < 14; i++) s.gr.push({e: g19Graupel(s.A, 26 + rnd() * 16, i), x: -100 + rnd() * 1800, p: rnd()});
  seed = 9; s.zap = []; for (let i = 0; i < 6; i++) { const z = el("g", {}, s.A); pStar(z, 26, "#ffd60a"); s.zap.push({e: z, x: 100 + rnd() * 1400, y: 150 + rnd() * 450, p: rnd()}); }
  s.lI = g19Label(s.A, "ice crystal ⬆", "#118ab2", 40); s.lG = g19Label(s.A, "soft hail ⬇", "#5a189a", 40); s.meA = g19You(s.A);
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#3a86ff"], [1, "#bde0fe"]])); el("rect", {x: -700, y: 900, width: 3300, height: 1300, fill: "#2a9dc4"}, s.B);
  s.twB = g19Tower(s.B, {sd: 23, k: 1, dark: "#5c677d"}); tf(s.twB, "translate(810 900) scale(.9)");
  s.plus = []; s.minus = []; seed = 13;
  for (let i = 0; i < 12; i++) { const g = el("g", {}, s.B); el("circle", {r: 24, fill: "#e63946", stroke: INK, "stroke-width": 4}, g); el("path", {d: "M-12 0 H12 M0 -12 V12", stroke: "#fff", "stroke-width": 6, "stroke-linecap": "round"}, g); s.plus.push({e: g, x: 560 + rnd() * 500, y: 140 + rnd() * 150, p: rnd()}); }
  for (let i = 0; i < 12; i++) { const g = el("g", {}, s.B); el("circle", {r: 24, fill: "#3a86ff", stroke: INK, "stroke-width": 4}, g); el("path", {d: "M-12 0 H12", stroke: "#fff", "stroke-width": 6, "stroke-linecap": "round"}, g); s.minus.push({e: g, x: 600 + rnd() * 420, y: 600 + rnd() * 150, p: rnd()}); }
  s.lP = pLab(s.B, 260, 40, "+ charge, high up", "#e63946", 38); s.lM = pLab(s.B, 280, 60, "− charge, lower down", "#3a86ff", 38);
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#fff0f3"], [1, "#ffc2d1"]])); s.pipC = xBud(s.C, "pip"); s.fur = el("g", {}, s.C);
  for (let i = 0; i < 9; i++) el("path", {d: `M${-80 + i * 20} 0 q${-6 + i * 1.5} -40 ${-10 + i * 2.5} -80`, stroke: "#8d99ae", "stroke-width": 7, fill: "none", "stroke-linecap": "round"}, s.fur);
  s.balC = el("g", {}, s.C); el("ellipse", xA({rx: 120, ry: 145, fill: "#ff006e"}), s.balC); el("path", xA({d: "M-14 145 L0 128 L14 145 Z", fill: "#ff006e", "stroke-width": 4}), s.balC);
  el("path", {d: "M0 150 Q20 220 -10 300", stroke: INK, "stroke-width": 4, fill: "none"}, s.balC); el("ellipse", {cx: -50, cy: -70, rx: 30, ry: 18, fill: "#fff", opacity: .6, transform: "rotate(-30 -50 -70)"}, s.balC);
  s.cardC = povCard17(st, "RUB, RUB... CHARGE! ⚡");
  s.tag = pTag(st);
  s.run = t => { const a = (w, f) => xW("j5", w, f), t0 = SC.povBump.t0, tB = a("bumps", .45) - .1, tL = a("like", .72) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tL)); xVis(s.C, t >= tL);
    s.mistA.run(t, .8); s.ic.forEach(c => { const q = (t * .45 + c.p) % 1; tf(c.e, `translate(${c.x + 20 * Math.sin(t + c.p * 7)} ${1050 - q * 1250}) rotate(${c.r + t * 60})`); });
    s.gr.forEach(c => { const q = (t * .3 + c.p) % 1; tf(c.e, `translate(${c.x + 16 * Math.sin(t * .8 + c.p * 5)} ${-150 + q * 1200}) rotate(${t * 30})`); });
    s.zap.forEach(z => { const q = (t * .9 + z.p) % 1; tf(z.e, `translate(${z.x} ${z.y}) scale(${q < .25 ? Math.sin(q / .25 * Math.PI) : 0})`); });
    popAt(s.lI, 1180, 250, t, a("ice", .1)); popAt(s.lG, 430, 520, t, a("hail", .2)); g19YouRun(s.meA, t, "ice", {y: 1100 + 340 * .42});
    // B: the charges gather
    s.plus.forEach(c => { tf(c.e, `translate(${c.x + 8 * Math.sin(t * 2 + c.p * 6)} ${c.y + 6 * Math.cos(t * 2 + c.p * 6)}) scale(${Math.max(0, pop(t, tB + .3 + c.p * 1.2, .3))})`); });
    s.minus.forEach(c => { tf(c.e, `translate(${c.x + 8 * Math.sin(t * 2 + c.p * 6)} ${c.y + 6 * Math.cos(t * 2 + c.p * 6)}) scale(${Math.max(0, pop(t, tB + .5 + c.p * 1.2, .3))})`); });
    pLabRun2(s.lP, 1060, 200, t, tB + 1.0); pLabRun2(s.lM, 1020, 700, t, tB + 1.5);
    // C: the balloon and Pip's fur
    const kr = Math.sin((t - tL) * 9) * (1 - ramp(t, tL + 1.4, tL + 1.8)), up = ramp(t, a("hair", .95) - .4, a("hair", .95) + .3);
    xShow(s.pipC, 700, 960, 520, "surprised", t); tf(s.balC, `translate(${lerp(820 + 60 * kr, 980, up)} ${lerp(470, 330, up)}) rotate(${-15 + 8 * kr})`);
    tf(s.fur, `translate(700 ${600}) rotate(${lerp(0, 25, up)}) scale(${lerp(.6, 1.2, up)})`); op(s.fur, up); pCard(s.cardC, t, tL + .2, SC.povBump.t1 + .5, 150);
    pTagRun(s.tag, t, t0 - .1, tB); };
  return s; })();

/* ======================================================================================================================
   7. povFlash (silent, 2.6 s): inside the dark cloud the charge builds, a soft glow swells (no strobe) -> OUTSIDE: one bolt from the cloud
   to the sea, one soft flash (never a full white screen), the comic word KRAKA-BOOM! */
S.povFlash = (() => { const s = scene("povFlash", "#343a40", "#6c757d"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#212529"], [1, "#495057"]])); s.mistA = pMist(s.A, 26, "#6c757d"); s.glA = g19Glow(s.A, 520, "#e0aaff");
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#2b2d42"], [.7, "#5c677d"], [1, "#8d99ae"]])); el("rect", {x: -700, y: 820, width: 3300, height: 1300, fill: "#264653"}, s.B);
  s.baseB = g19Base(s.B, 2400, "#495057", 7); tf(s.baseB, "translate(810 260)"); s.bolt = g19Bolt(s.B, 120, 570, 5, 1.2); tf(s.bolt, "translate(760 250)");
  s.glB = g19Glow(s.B, 600, "#e0aaff"); tf(s.glB, "translate(810 300)"); s.boom = xWord(s.B, "KRAKA-BOOM!", "#ffd60a", 130); s.fl = el("rect", {x: -900, y: -1000, width: 3600, height: 3200, fill: "#fff", opacity: 0}, st);
  s.run = t => { const t0 = SC.povFlash.t0, D = SC.povFlash.t1 - t0, u = (t - t0) / D, tb = t0 + D * .38;
    xVis(s.A, u < .38); xVis(s.B, u >= .38); s.mistA.run(t, .3); tf(s.glA, "translate(810 450) scale(.75)"); op(s.glA, .12 + .33 * ramp(u, 0, .36));
    s.bolt.show(1 - ramp(t, tb + .5, tb + 1.3)); op(s.glB, .55 * (1 - ramp(t, tb, tb + 1.1))); op(s.fl, g19Flash(t, tb, .5, .38)); xWordRun(s.boom, 1150, 470, t, tb + .2, 1.5, -8); };
  return s; })();

/* ======================================================================================================================
   8. povLightning (j7): OUTSIDE: the bolt from the cloud to the sea, glowing softly ("a giant electric spark") -> on "heats" CLOSE on the
   channel: wiggly heat lines; two bars: the surface of the Sun / lightning (lightning hotter) -> on "hot air" the air round the channel
   pushes out in rings, BOOM! -> on "That's" WIDE: the sound rings spread over the sea to East Coast Park: thunder. */
S.povLightning = (() => { const s = scene("povLightning", "#2b2d42", "#5c677d"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#2b2d42"], [.7, "#5c677d"], [1, "#8d99ae"]])); el("rect", {x: -700, y: 820, width: 3300, height: 1300, fill: "#264653"}, s.A);
  s.baseA = g19Base(s.A, 2400, "#495057", 7); tf(s.baseA, "translate(810 260)"); s.boltA = g19Bolt(s.A, 120, 570, 5, 1.2); tf(s.boltA, "translate(760 250)");
  s.labA = g19Label(s.A, "a giant electric spark ⚡", "#7b2cbf", 46);
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#10002b"], [1, "#3c096c"]])); s.boltB = g19Bolt(s.B, 40, 1300, 11, 2.2); tf(s.boltB, "translate(420 -250)");
  s.heat = []; for (let i = 0; i < 10; i++) { const e = el("path", {fill: "none", stroke: "#ff9e00", "stroke-width": 7, "stroke-linecap": "round"}, s.B); s.heat.push({e, y: -40 + i * 100, s: i % 2 ? 1 : -1}); }
  s.bars = el("g", {transform: "translate(900 820) scale(.9)"}, s.B); s.barS = el("rect", xA({x: 0, y: -360, width: 170, height: 360, rx: 12, fill: "#ffb703"}), s.bars); s.barL = el("rect", xA({x: 300, y: -680, width: 170, height: 680, rx: 12, fill: "#c77dff"}), s.bars);
  const sunI = el("g", {transform: "translate(85 -440)"}, s.bars); el("circle", xA({r: 48, fill: "#ffd166"}), sunI); const bi = el("g", {transform: "translate(385 -760) scale(.5)"}, s.bars); g19Bolt(bi, 20, 120, 2, 1).show(1);
  s.lS = g19Label(s.B, "surface of the Sun", INK, 34); s.lL = g19Label(s.B, "lightning", "#7b2cbf", 34); s.hot = g19Label(s.B, "HOTTER! 🔥", "#e85d04", 46);
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#240046"], [1, "#5a189a"]])); s.chC = el("path", {d: "M810 -100 L770 200 L850 420 L790 700 L830 1100", fill: "none", stroke: "#fff3b0", "stroke-width": 26, "stroke-linejoin": "round"}, s.C);
  s.ringC = [0, 1, 2, 3].map(i => el("ellipse", {cx: 810, cy: 480, fill: "none", stroke: ["#ffd60a", "#ff8fb1", "#90e0ef", "#fff"][i], "stroke-width": 16}, s.C)); s.boomC = xWord(s.C, "BOOM!", "#ffd60a", 170);
  s.D = el("g", {}, st); s.parkD = g19Park(s.D, {sky: [[0, "#495057"], [.6, "#8d99ae"], [1, "#ced4da"]]}); s.twD = g19Tower(s.parkD.cloud, {sd: 23, k: 1, dark: "#5c677d"}); tf(s.twD, "translate(180 190) scale(.62)");
  s.ringsD = [0, 1, 2, 3, 4].map(i => el("circle", {fill: "none", stroke: "#ffd60a", "stroke-width": 10, opacity: .8}, s.D)); s.thD = xWord(s.D, "RUMBLE...", "#ffd60a", 90);
  s.kid = xKidN(s.D); s.fl = el("rect", {x: -900, y: -1000, width: 3600, height: 3200, fill: "#fff", opacity: 0}, st);
  s.run = t => { const a = (w, f) => xW("j7", w, f), t0 = SC.povLightning.t0, tH = a("heats", .25) - .1, tX = a("hot", .55) - .1, tT = a("that's", .85) - .1;
    xVis(s.A, t < tH); xVis(s.B, xIn(t, tH, tX)); xVis(s.C, xIn(t, tX, tT)); xVis(s.D, t >= tT);
    s.boltA.show(.75 + .25 * Math.sin(t * 2)); popAt(s.labA, 810, 120, t, a("spark", .15));
    s.boltB.show(1); s.heat.forEach((h, i) => { const ph = t * 5 + i, x0 = 470, L = 160 + 120 * ramp(t, tH, tH + 1); let d = `M${x0 + h.s * 50} ${h.y}`; for (let k = 1; k <= 8; k++) d += ` L${x0 + h.s * (50 + k * L / 8)} ${h.y + 14 * Math.sin(ph + k * 1.6)}`; set(h.e, "d", h.s > 0 ? d : d.replace(/M(\S+)/, (m, x) => "M" + x)); op(h.e, ramp(t, tH + .1, tH + .5)); });
    s.heat.forEach(h => { if (h.s < 0) set(h.e, "transform", "translate(-60 0) scale(-1 1) translate(-940 0)"); });
    const ks = ramp(t, a("surface", .42) - .2, a("surface", .42) + .5), kl = ramp(t, a("hotter", .35) - .1, a("hotter", .35) + .8);
    set(s.barS, "y", -360 * ks); set(s.barS, "height", 360 * ks + .1); set(s.barL, "y", -680 * kl); set(s.barL, "height", 680 * kl + .1);
    popAt(s.lS, 976, 880, t, a("surface", .42) - .2, .85); popAt(s.lL, 1246, 880, t, a("hotter", .35), .85); popAt(s.hot, 1285, 120, t, a("sun", .5) + .1);
    s.ringC.forEach((r, i) => { const q = (((t - tX) * .6 + i / 4) % 1 + 1) % 1; set(r, "rx", 60 + q * 900); set(r, "ry", 40 + q * 600); op(r, t > tX ? (1 - q) * .9 : 0); });
    xWordRun(s.boomC, 1180, 300, t, a("boom", .78), 1.6, -8);
    s.parkD.run(t); s.ringsD.forEach((r, i) => { const q = (((t - tT) * .35 + i / 5) % 1 + 1) % 1; set(r, "cx", 1340); set(r, "cy", 560); set(r, "r", 40 + q * 1500); op(r, t > tT ? (1 - q) * .8 : 0); });
    xWordRun(s.thD, 1100, 330, t, tT + .4, 2.4, -5); tf(s.kid.g || s.kid, "translate(420 990) scale(.62)"); xBodyLife(s.kid, t);
    op(s.fl, g19Flash(t, t0 - .05, .45, .3)); };
  return s; })();

/* ======================================================================================================================
   9. povHail (j8): FIRST PERSON, an ice bit again: rising air carries you UP, you drop, you are carried UP again (cards UP! DOWN! UP!)
   -> on "Ice-cold" ice-cold droplets fly at you, SPLAT, and freeze on (your dome turns white and layered: a hailstone growing)
   -> on "You're growing" a hailstone cut in half: clear and cloudy layers like an onion. */
S.povHail = (() => { const s = scene("povHail", "#adb5bd", "#e9ecef"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#adb5bd"], [1, "#f8f9fa"]])); s.mistA = pMist(s.A, 28, "#ffffff"); s.meA = g19You(s.A);
  s.loop = el("g", {transform: SHORT ? "translate(420 330)" : "translate(250 330)"}, s.A); el("rect", xA({x: -150, y: -200, width: 300, height: 400, rx: 30, fill: "#fff", "fill-opacity": .85, "stroke-width": 5}), s.loop);
  s.loopP = el("path", {d: "M-40 150 C-90 60 -90 -120 -20 -150 C40 -170 60 -60 20 0 C-10 40 -60 0 -40 -90 C-20 -160 80 -170 70 -170", fill: "none", stroke: "#3a86ff", "stroke-width": 9, "stroke-dasharray": "14 10", "stroke-linecap": "round"}, s.loop);
  s.loopDot = el("circle", {r: 16, fill: "#fff", stroke: INK, "stroke-width": 5}, s.loop);
  s.cU = xWord(s.A, "UP!", "#ffd60a", 140); s.cD = xWord(s.A, "DOWN!", "#90e0ef", 140); s.cU2 = xWord(s.A, "UP!", "#ffd60a", 140);
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#ced4da"], [1, "#f8f9fa"]])); s.mistB = pMist(s.B, 16, "#ffffff");
  seed = 14; s.dr = []; for (let i = 0; i < 16; i++) s.dr.push({e: wDrop(s.B, 26 + rnd() * 18), x: -50 + rnd() * 1700, y: -100 + rnd() * 500, p: rnd()});
  s.splat = []; for (let i = 0; i < 6; i++) { const w = xWord(s.B, i % 2 ? "FREEZE!" : "SPLAT!", i % 2 ? "#caf0f8" : "#90e0ef", 70); s.splat.push(w); }
  s.meB = g19You(s.B); s.lB = g19Label(s.B, "ice-cold droplets", "#118ab2", 40);
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#caf0f8"], [1, "#90e0ef"]])); s.cut = g19HailCut(s.C, 270, 7);
  s.lc1 = pLab(s.C, 330, -230, "clear ice", "#0077b6", 42); s.lc2 = pLab(s.C, 360, 120, "cloudy ice", "#6c757d", 42);
  s.run = t => { const a = (w, f) => xW("j8", w, f), t0 = SC.povHail.t0, tI = a("ice-cold", .38) - .1, tY = a("you're", .78) - .1;
    xVis(s.A, t < tI); xVis(s.B, xIn(t, tI, tY)); xVis(s.C, t >= tY);
    const tu = a("up", .25), ph = t < tu ? 0 : (t - tu) / Math.max(.8, tI - tu), dir = ph < .33 ? 1 : ph < .66 ? -1.4 : 1.2;
    s.mistA.run(t, dir * 1.6); g19YouRun(s.meA, t, "ice", {rot: 4 * Math.sin(t * 2)}); xWordRun(s.cU, 900, 330, t, tu, (tI - tu) * .33, -8); xWordRun(s.cD, 900, 330, t, tu + (tI - tu) * .36, (tI - tu) * .3, 6); xWordRun(s.cU2, 900, 330, t, tu + (tI - tu) * .68, (tI - tu) * .4, -8);
    const L = s.loopP.getTotalLength ? s.loopP.getTotalLength() : 600, pt = s.loopP.getPointAtLength(L * clamp((t - t0) / Math.max(1, tI - t0))); set(s.loopDot, "cx", pt.x); set(s.loopDot, "cy", pt.y);
    s.mistB.run(t, .8); const kh = ramp(t, tI + .3, tY - .2);
    s.dr.forEach((d, i) => { const q = ((t - tI) * .55 + d.p) % 1; const x = lerp(d.x, 810 + (d.x - 810) * .2, q), y = lerp(d.y, 800, q * q); tf(d.e, `translate(${x} ${y}) scale(${1 - .6 * q})`); op(d.e, t > tI ? (q < .92 ? 1 : 0) : 0); });
    s.splat.forEach((w, i) => xWordRun(w, 400 + (i % 3) * 420, 560 + (i % 2) * 60, t, tI + .5 + i * .6, .6, i % 2 ? 6 : -6));
    g19YouRun(s.meB, t, ["ice", "hail", kh]); popAt(s.lB, 1030, 150, t, tI + .2);   /* 12 Dec: clear of the KEY WORDS shelf */
    tf(s.cut, `translate(700 470) scale(${Math.max(0, pop(t, tY + .05))})`); s.cut.layers(ramp(t, tY, tY + 1.6)); pLabRun2(s.lc1, 700, 470, t, tY + 1.2); pLabRun2(s.lc2, 700, 470, t, tY + 1.5); };
  return s; })();

/* ======================================================================================================================
   10. povFall (j10): OUTSIDE: the hailstone in the rising air: the up arrows can't hold it ("TOO HEAVY!") -> on "fall" FIRST PERSON falling:
   the cloud base rushes up past us, the sea and the coast come up below (card DOWN!) -> on "In" the warm air below: a thermometer climbs
   above 0 °C and your hailstone dome melts into a clear raindrop -> on "Most" OUTSIDE: many hailstones falling, melting into raindrops in
   the warm layer, only rain reaching Singapore's ground. */
S.povFall = (() => { const s = scene("povFall", "#adb5bd", "#e9ecef"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#6c757d"], [1, "#ced4da"]])); s.hA = g19BigHail(s.A, 110);
  s.upA = [0, 1, 2].map(i => { const g = el("g", {}, s.A); el("path", {d: "M0 140 V-60 M-40 -14 L0 -60 L40 -14", stroke: "#ff9f1c", "stroke-width": 20, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round"}, g); return g; });
  s.wt = el("g", {}, s.A); el("path", {d: "M0 0 V160 M-40 114 L0 160 L40 114", stroke: "#3a0ca3", "stroke-width": 22, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round"}, s.wt);
  s.lU = g19Label(s.A, "rising air", "#e85d04", 40); s.lW = g19Label(s.A, "its weight", "#3a0ca3", 40); s.heavy = xWord(s.A, "TOO HEAVY!", "#ffd60a", 110);
  s.B = el("g", {}, st); s.camB = el("g", {}, s.B); xBg(s.camB, xGrad([[0, "#8d99ae"], [1, "#ced4da"]])); s.baseB = g19Base(s.camB, 2600, "#6c757d", 11); tf(s.baseB, "translate(810 200)");
  el("rect", {x: -700, y: 980, width: 3300, height: 1600, fill: "#2a9dc4"}, s.camB); el("path", {d: "M-700 1000 Q300 975 900 990 T2600 995 V1200 H-700 Z", fill: "#95d5b2", stroke: INK, "stroke-width": 4}, s.camB);
  s.streak = el("g", {}, s.B); seed = 22; for (let i = 0; i < 24; i++) el("path", {d: `M${-100 + rnd() * 1800} ${rnd() * 1000} v-120`, stroke: "#fff", "stroke-width": 5, opacity: .5, "stroke-linecap": "round"}, s.streak);
  s.meB = g19You(s.B); s.cD = xWord(s.B, "DOWN!", "#90e0ef", 140);
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#bde0fe"], [1, "#ffe8d6"]])); seed = 24; s.rainC = []; for (let i = 0; i < 26; i++) { const r = wRain(s.C, 14); s.rainC.push({e: r, x: -100 + rnd() * 1800, p: rnd()}); }
  s.thC = g19Thermo(s.C, 360); s.lC = g19Label(s.C, "warm air: gain heat", "#e85d04", 42); s.meC = g19You(s.C);
  s.D = el("g", {}, st); xBg(s.D, xGrad([[0, "#adb5bd"], [1, "#e9ecef"]])); s.baseD = g19Base(s.D, 2600, "#6c757d", 12); tf(s.baseD, "translate(810 120)");
  el("rect", {x: -700, y: 470, width: 3300, height: 430, fill: "#ffd6a5", opacity: .5}, s.D); s.lWarm = g19Label(s.D, "warm air", "#e85d04", 40);
  el("rect", {x: -700, y: 900, width: 3300, height: 1300, fill: "#95d5b2"}, s.D); el("path", {d: "M-700 900 H2600", stroke: INK, "stroke-width": 5}, s.D);
  const bl = el("g", {transform: "translate(1180 900) scale(.55)"}, s.D); [[0, 380], [180, 300], [360, 420]].forEach(([x, h]) => { el("rect", xA({x: x - 70, y: -h, width: 140, height: h, fill: "#f4f1de", "stroke-width": 6}), bl); for (let r = 1; r < h / 50; r++) el("path", {d: `M${x - 60} ${-r * 50} H${x + 60}`, stroke: "#adb5bd", "stroke-width": 5}, bl); });
  s.lSG = g19Label(s.D, "Singapore's ground", INK, 36);
  seed = 26; s.fallD = []; for (let i = 0; i < 18; i++) { const g = el("g", {}, s.D); g.h = g19Graupel(g, 16, i); g.r = wRain(g, 12); s.fallD.push({g, x: -100 + rnd() * 1800, p: rnd()}); }
  s.run = t => { const a = (w, f) => xW("j10", w, f), t0 = SC.povFall.t0, tF = a("fall", .3) - .15, tIn = a("in", 1.4) - .1, tM = a("most", 1.6) - .1;
    xVis(s.A, t < tF); xVis(s.B, xIn(t, tF, tIn)); xVis(s.C, xIn(t, tIn, tM)); xVis(s.D, t >= tM);
    const g = ramp(t, t0, tF - .2); tf(s.hA, `translate(810 ${430 + 40 * g}) scale(${lerp(.8, 1.3, g)})`); s.upA.forEach((u, i) => { tf(u, `translate(${620 + i * 190} ${740 - 30 * Math.sin(t * 3 + i)}) scale(${lerp(1, .7, g)})`); });
    tf(s.wt, `translate(810 520) scale(${lerp(.4, 1.3, g)})`); popAt(s.lU, 430, 880, t, t0 + .3); popAt(s.lW, 1190, 640, t, a("heavy", .2)); xWordRun(s.heavy, 810, 180, t, a("heavy", .2) + .2, tF - a("heavy", .2), -5);
    const kb = ease(ramp(t, tF, tIn === 1e9 ? SC.povFall.t1 : Math.min(tIn, SC.povFall.t1))); tf(s.camB, `translate(0 ${lerp(500, -480, kb)})`); tf(s.streak, `translate(0 ${-((t * 1600) % 1000)})`);
    g19YouRun(s.meB, t, "hail", {rot: 6 * Math.sin(t * 3)}); xWordRun(s.cD, 520, 330, t, tF + .1, 1.6, 6);
    s.rainC.forEach(r => { const q = (t * .8 + r.p) % 1; tf(r.e, `translate(${r.x} ${-100 + q * 1100})`); op(r.e, ramp(t, tIn + .8, tIn + 1.4) * .7); });
    tf(s.thC, "translate(1300 520)"); s.thC.at(lerp(-5, 26, ramp(t, tIn + .2, a("melt", 1.5) + .4))); popAt(s.lC, 1150, 130, t, a("heat", 1.45));
    g19YouRun(s.meC, t, ["hail", "rain", ramp(t, a("melt", 1.5) - .2, a("melt", 1.5) + .9)]);
    s.fallD.forEach(f => { const q = (t * .5 + f.p) % 1, y = 140 + q * 760, m = ramp(y, 470, 650); tf(f.g, `translate(${f.x} ${y})`); op(f.g.h, 1 - m); op(f.g.r, m); op(f.g, y < 890 ? 1 : 0); });
    popAt(s.lWarm, 200, 560, t, tM + .3); popAt(s.lSG, 1180, 960, t, a("ground", 1.7)); };
  return s; })();

/* ======================================================================================================================
   11. povSplash (silent, 2.0 s): the raindrop (you) falls into the sea: SPLASH!, a crown of water, rain rings all over the surface. */
S.povSplash = (() => { const s = scene("povSplash", "#8d99ae", "#ced4da"), st = xWhole(s);
  xBg(st, xGrad([[0, "#8d99ae"], [1, "#ced4da"]])); el("rect", {x: -700, y: 640, width: 3300, height: 1500, fill: xGrad([[0, "#2a9dc4"], [1, "#023e8a"]])}, st);
  seed = 30; s.rings = []; for (let i = 0; i < 16; i++) s.rings.push({e: el("ellipse", {fill: "none", stroke: "#fff", "stroke-width": 4}, st), x: -100 + rnd() * 1800, y: 680 + rnd() * 300, p: rnd()});
  s.rain = []; for (let i = 0; i < 30; i++) s.rain.push({e: el("path", {d: "M0 0 v60", stroke: "#e0fbfc", "stroke-width": 5, "stroke-linecap": "round"}, st), x: -100 + rnd() * 1800, p: rnd()});
  s.drop = wRain(st, 60); s.crown = el("g", {}, st); for (let i = 0; i < 9; i++) { const a = -Math.PI + i * Math.PI / 8; el("circle", {cx: Math.cos(a) * 120, cy: -Math.abs(Math.sin(a)) * 120 - 20, r: 14, fill: "#90e0ef", stroke: "#023e8a", "stroke-width": 3}, s.crown); }
  el("ellipse", {rx: 150, ry: 30, fill: "none", stroke: "#fff", "stroke-width": 8}, s.crown); s.sp = xWord(st, "SPLASH!", "#90e0ef", 150);
  s.run = t => { const t0 = SC.povSplash.t0, D = SC.povSplash.t1 - t0, u = (t - t0) / D, ts = t0 + .35;
    tf(s.drop, `translate(810 ${lerp(-200, 650, ease(clamp((t - t0) / .35)))}) scale(1.4)`); op(s.drop, t < ts ? 1 : 0);
    tf(s.crown, `translate(810 660) scale(${ramp(t, ts, ts + .35)})`); op(s.crown, 1 - ramp(t, ts + .6, ts + 1.2)); xWordRun(s.sp, 810, 330, t, ts, 1.4, -6);
    s.rings.forEach(r => { const q = (t * .7 + r.p) % 1; set(r.e, "cx", r.x); set(r.e, "cy", r.y); set(r.e, "rx", 10 + q * 90); set(r.e, "ry", 3 + q * 22); op(r.e, 1 - q); });
    s.rain.forEach(r => { const q = (t * 1.4 + r.p) % 1; tf(r.e, `translate(${r.x - q * 60} ${-100 + q * 900})`); op(r.e, .7); }); };
  return s; })();

/* ======================================================================================================================
   12. povSpin (j12): FIRST PERSON just under the sea surface, rain rings above -> on "look" we bob up to the surface and look up: the flat
   dark cloud base over the sea -> on "Under" OUTSIDE from the sea surface: under the cloud base a dark spot and a spiral pattern on the
   water, the air above it turning (round arrows). */
S.povSpin = (() => { const s = scene("povSpin", "#48cae4", "#0077b6"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#90e0ef"], [.3, "#48cae4"], [1, "#023e8a"]])); el("path", {d: "M-700 120 Q0 100 600 120 T1900 118 T2600 120", fill: "none", stroke: "#fff", "stroke-width": 10}, s.A);
  seed = 35; s.rA = []; for (let i = 0; i < 14; i++) s.rA.push({e: el("ellipse", {fill: "none", stroke: "#fff", "stroke-width": 4}, s.A), x: -100 + rnd() * 1800, p: rnd()}); s.meA = g19You(s.A);
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#495057"], [.5, "#8d99ae"], [1, "#adb5bd"]])); s.baseB = g19Base(s.B, 3000, "#495057", 15); tf(s.baseB, "translate(810 360)");
  el("rect", {x: -700, y: 760, width: 3300, height: 1400, fill: xGrad([[0, "#264653"], [1, "#023e8a"]])}, s.B); seed = 37; s.rnB = []; for (let i = 0; i < 30; i++) s.rnB.push({e: el("path", {d: "M0 0 l-10 70", stroke: "#e0fbfc", "stroke-width": 4, "stroke-linecap": "round", opacity: .7}, s.B), x: -100 + rnd() * 1800, p: rnd()});
  s.meB = g19You(s.B); s.lB = g19Label(s.B, "the storm cloud's flat base", INK, 40);
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#6c757d"], [1, "#adb5bd"]])); s.baseC = g19Base(s.C, 3000, "#495057", 16); tf(s.baseC, "translate(810 240)");
  el("rect", {x: -700, y: 620, width: 3300, height: 1500, fill: xGrad([[0, "#457b9d"], [1, "#1d3557"]])}, s.C);
  s.spC = g19Spout(s.C, 380); tf(s.spC, "translate(810 240)"); set(s.spC.spot, "transform", "translate(0 380) scale(2.4)"); s.turn = el("g", {}, s.C);
  s.turnIn = el("g", {}, s.turn); [0, 1].forEach(i => { const q = el("g", {transform: `rotate(${i * 180})`}, s.turnIn); el("path", {d: "M-160 0 A160 160 0 0 1 120 -106", fill: "none", stroke: "#ffd60a", "stroke-width": 14, "stroke-linecap": "round"}, q); el("path", {d: "M100 -140 L150 -96 L92 -82 Z", fill: "#ffd60a", stroke: INK, "stroke-width": 3}, q); });
  s.lSpot = pLab(s.C, 260, 120, "a dark spot", INK, 40); s.cardC = povCard17(st, "THE RISING AIR STARTS TO SPIN 🌀");
  s.run = t => { const a = (w, f) => xW("j12", w, f), t0 = SC.povSpin.t0, tL = a("look", .45) - .1, tU = a("under", .62) - .1;
    xVis(s.A, t < tL); xVis(s.B, xIn(t, tL, tU)); xVis(s.C, t >= tU);
    s.rA.forEach(r => { const q = (t * .7 + r.p) % 1; set(r.e, "cx", r.x); set(r.e, "cy", 116); set(r.e, "rx", 10 + q * 80); set(r.e, "ry", 2 + q * 8); op(r.e, 1 - q); }); g19YouRun(s.meA, t, "rain", {sy: 100});   /* 12 Dec: in Short 2 the buddies sit above the caption */
    tf(s.baseB, `translate(810 ${360 - 60 * ease(ramp(t, tL, tL + 1.2))})`); s.rnB.forEach(r => { const q = (t * 1.2 + r.p) % 1; tf(r.e, `translate(${r.x + 40 * q} ${380 + q * 500})`); }); g19YouRun(s.meB, t, "rain", {y: 1180 + 340 * .42}); popAt(s.lB, 810, 470, t, a("cloud", .7));
    s.spC.set(t, .1 * ramp(t, a("spin", .9) - .4, a("spin", .9) + .8), {spot: ramp(t, tU + .2, tU + .8), bend: 0}); tf(s.turn, "translate(810 470) scale(1.3 .3)"); tf(s.turnIn, `rotate(${-t * 140})`); op(s.turn, ramp(t, tU + .5, tU + .9));
    pLabRun2(s.lSpot, 810, 620, t, tU + .8); pCard(s.cardC, t, a("spin", .9), SC.povSpin.t1 + .6, 860); };
  return s; })();

/* ======================================================================================================================
   13. povSpout (j13 silent; j14; basil3; pip3; momo2): THE TURN, picture only first: from the sea surface the grey funnel lowers from the
   cloud base to meet a ring of spray, WHOOOSH! -> j14: "A waterspout!" the full funnel, spinning -> on "like" a skater pulls in her arms
   and spins faster beside the narrowing column -> on "Inside" a cut-away of the funnel: dotted water vapour turning into tiny droplets
   (rows: water vapour / gas, tiny droplets / liquid) -> Basil's close-up (the spout far behind), Pip's close-up (a small boat turns away at
   a right angle), Momo's close-up (looking up at the funnel). */
S.povSpout = (() => { const s = scene("povSpout", "#6c757d", "#adb5bd"), st = xWhole(s);
  s.A = el("g", {}, st); s.wA = pSpoutWide(s.A); s.whoosh = xWord(s.A, "WHOOOSH!", "#e0fbfc", 130); s.fA = g19YouRun;
  s.B = el("g", {}, st); s.camB = el("g", {}, s.B); s.wB = pSpoutWide(s.camB, {x: 700}); s.lB = g19Label(s.B, "a waterspout 🌀", "#2d6a4f", 46);   // camB: a close shot of the funnel first, then wide for the skater
  s.sk = el("g", {}, s.B); el("circle", {r: 230, fill: "#fff", stroke: INK, "stroke-width": 8}, s.sk); const skc = xClip(s.sk, ["circle", {r: 222}]); xBg(skc, xGrad([[0, "#e0fbfc"], [1, "#bde0fe"]]));
  el("ellipse", {cy: 150, rx: 200, ry: 40, fill: "#fff", stroke: "#90e0ef", "stroke-width": 4}, skc); s.skater = el("g", {}, skc);
  s.skBody = el("g", {}, s.skater); el("circle", xA({cy: -150, r: 34, fill: "#f1c27d", "stroke-width": 5}), s.skBody); el("path", xA({d: "M-30 -110 H30 L44 40 H-44 Z", fill: "#9b5de5", "stroke-width": 5}), s.skBody);
  el("path", xA({d: "M-14 40 V140 M14 40 V140", fill: "none", "stroke-width": 12}), s.skBody); el("path", xA({d: "M-30 -180 Q0 -210 30 -180 Q20 -196 0 -196 Q-20 -196 -30 -180 Z", fill: "#3d2c1e", "stroke-width": 4}), s.skBody);
  s.armL = el("path", xA({d: "", fill: "none", stroke: "#f1c27d", "stroke-width": 14}), s.skater); s.armL2 = el("path", {d: "", fill: "none", stroke: INK, "stroke-width": 4}, s.skater);
  s.skL = g19Label(s.B, "arms in: spins faster", "#9b5de5", 36); s.skR = el("g", {}, s.sk); [0, 1].forEach(i => el("path", {d: "M-120 170 A120 30 0 0 0 120 170", fill: "none", stroke: "#9b5de5", "stroke-width": 8, "stroke-dasharray": "16 10", transform: `rotate(${i * 180} 0 170)`}, s.skR));
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#495057"], [1, "#ced4da"]])); s.cut = el("g", {}, s.C);
  el("path", xA({d: "M-150 -330 L150 -330 L50 330 L-50 330 Z", fill: "#e9ecef", "fill-opacity": .5, "stroke-dasharray": "20 12"}), s.cut);
  s.vapC = pVap(s.cut, 10, 71, "#3a86ff"); s.dC = []; seed = 72; for (let i = 0; i < 30; i++) s.dC.push({e: wDrop(s.cut, 10 + rnd() * 8), a: rnd() * 6.28, y: -300 + rnd() * 600, p: rnd()});
  s.r1 = xRows(s.C, "water vapour", "gas", "#3a86ff", "#6d597a", 46, 40); s.r2 = xRows(s.C, "tiny droplets", "liquid", "#118ab2", "#6d597a", 46, 40); s.arrC = el("path", {d: "M-80 0 H80 M50 -30 L80 0 L50 30", stroke: INK, "stroke-width": 10, fill: "none", "stroke-linecap": "round"}, s.C);
  s.lC = g19Label(s.C, "it cools: we can see it", INK, 40);
  // the buddies' close-ups
  const panel = (d, x, y) => { const g = el("g", {transform: `translate(${x} ${y})`}, d), c = xClip(g, ["rect", {x: -330, y: -330, width: 660, height: 660, rx: 40}]);
    xBg(c, xGrad([[0, "#6c757d"], [1, "#ced4da"]])); el("rect", {x: -400, y: 170, width: 800, height: 300, fill: "#457b9d"}, c); tf(g19Base(c, 1400, "#495057", 18), "translate(0 -200)");
    const sp = g19Spout(el("g", {transform: "translate(-40 -200) scale(.72)"}, c), 515); el("rect", xA({x: -330, y: -330, width: 660, height: 660, rx: 40, fill: "none", "stroke-width": 10}), g); return sp; };
  s.cuB = xCU(st, "basil", "#8d99ae", "#ced4da", d => { s.spB = panel(d, 1110, 380); });
  s.cuP = xCU(st, "pip", "#a8dadc", "#457b9d", d => { const g = el("g", {transform: "translate(1110 380)"}, d); el("rect", xA({x: -330, y: -330, width: 660, height: 660, rx: 40, fill: "#457b9d"}), g);
    s.spP = g19Spout(el("g", {transform: "translate(-150 -330) scale(.6)"}, g), 520); s.boatP = g19Boat(g); s.trailP = el("path", {d: "", stroke: "#fff", "stroke-width": 8, fill: "none", "stroke-dasharray": "14 12"}, g);
    s.r90 = el("path", {d: "M60 120 h40 v-40", fill: "none", stroke: "#ffd60a", "stroke-width": 7}, g); });
  s.cuM = xCU(st, "momo", "#6c757d", "#adb5bd", d => { s.spM = panel(d, 1110, 380); xT(d, 1110, 840, "?", 150, "#ffd60a"); });
  s.run = t => { const a = (w, f) => xW("j14", w, f), t0 = SC.povSpout.t0, sg13 = xSeg("j13"), tW = sg13 ? sg13.t1 + .1 : t0, tLk = a("like", 1.5) - .1, tIn = a("inside", .6) - .1, sgE = xSeg("j14"), tE = sgE ? sgE.t1 + .7 : 1e9;
    xVis(s.A, t < tW); xVis(s.B, xIn(t, tW, tIn)); xVis(s.C, t >= tIn);
    // A: the funnel comes down (picture only)
    const kA = sg13 ? ease(ramp(t, sg13.t0 + .2, sg13.t0 + 2.4)) : 1; s.wA.sp.set(t, kA, {spot: 1 - ramp(kA, .7, 1) * .5, spray: ramp(t, (sg13 ? sg13.t0 : t0) + 2.0, (sg13 ? sg13.t0 : t0) + 2.8)});
    xWordRun(s.whoosh, SHORT ? 880 : 1180, 420, t, (sg13 ? sg13.t0 : t0) + 1.4, 1.8, -6);
    // B: the full spout; then the skater inset
    tf(s.camB, t < tLk ? `translate(700 600) scale(${1.6 + .1 * ramp(t, tW, tLk)}) translate(-700 -600)` : ""); s.wB.sp.set(t, 1, {spray: 1, bend: 30}); popAt(s.lB, 700, 120, t, tW + .2); const ks = Math.max(0, pop(t, tLk)); tf(s.sk, `translate(1220 470) scale(${ks})`);
    const ai = ramp(t, a("pulling", 1.5) - .2, a("pulling", 1.5) + .6), sp = lerp(2, 9, ai); tf(s.skater, `translate(0 20) scale(${Math.cos(t * sp) >= 0 ? 1 : -1} 1)`);
    const ax = lerp(150, 30, ai), ay = lerp(-110, -40, ai); set(s.armL, "d", `M${-ax} ${ay} Q0 -150 ${ax} ${ay}`); set(s.armL2, "d", ""); tf(s.skR, `rotate(${t * sp * 20} 0 170)`);
    popAt(s.skL, 1220, 760, t, Math.max(a("faster", 1.5), tLk + .5));   /* 12 Dec: only once the skater is there */ s.wB.sp.set(t, 1, {spray: 1, thin: .35 * ai});
    // C: the cut-away: vapour -> droplets as the air cools
    tf(s.cut, "translate(560 480)"); s.vapC.run(t, 1 - ramp(t, a("condenses", .8) - .2, a("condenses", .8) + 1)); const kc = ramp(t, a("condenses", .8) - .2, a("condenses", .8) + 1.2);
    s.dC.forEach(d => { const r = 40 + 60 * (1 - (d.y + 300) / 600 * .7); tf(d.e, `translate(${Math.cos(d.a + t * 3) * r} ${d.y}) scale(${kc})`); op(d.e, kc > .05 && d.p < kc ? 1 : 0); });
    popAt(s.r1, 1150, 300, t, a("vapour", .7)); popAt(s.r2, 1150, 660, t, a("droplets", .85)); tf(s.arrC, "translate(1150 480) rotate(90)"); op(s.arrC, ramp(t, a("droplets", .85) - .2, a("droplets", .85)));
    popAt(s.lC, 560, 900, t, a("see", .95) - .3);
    // the close-ups
    if (s.spB) s.spB.set(t, 1, {spray: 1}); if (s.spM) s.spM.set(t, 1, {spray: 1}); if (s.spP) s.spP.set(t, 1, {spray: 1});
    xCUrun(s.cuB, "basil3", t, {x: 520, h: 640}); xCUrun(s.cuM, "momo2", t, {x: 520, h: 640});
    if (xCUrun(s.cuP, "pip3", t, {x: 520, h: 640})) { const p3 = xSeg("pip3"), k = ease(ramp(t, p3.t0 + .3, p3.t1 - .3));
      // the boat heads towards the spout, then turns 90 degrees away from its path
      const ang = lerp(-35, 55, ramp(k, .25, .6)), x = k < .4 ? lerp(240, 140, k / .4) : 140 + (k - .4) * 200, y = k < .4 ? lerp(220, 120, k / .4) : 120 + (k - .4) * 260;
      tf(s.boatP, `translate(${x} ${y}) rotate(${ang}) scale(.7)`); set(s.trailP, "d", `M240 220 L140 120 L${x} ${y}`); op(s.r90, ramp(k, .55, .7)); } };
  return s; })();

/* ======================================================================================================================
   14. spoutCut (j15): "No!" -> a cut-away of the waterspout: the spray ring at its foot lit (rows: spray ring / sea water) -> on "tall" the
   funnel lit, a zoom circle into it: tiny droplets (rows: funnel / tiny droplets) -> on "Minutes" WIDE: the spout reaches the coast at
   East Coast Park, thins, lifts and fades away; the Sun comes out. */
S.spoutCut = (() => { const s = scene("spoutCut", "#adb5bd", "#e9ecef"), st = xWhole(s);
  s.A = el("g", {}, st); s.camA = el("g", {}, s.A); s.wA = pSpoutWide(s.camA, {x: 600}); s.ringA = el("ellipse", {cx: 626, cy: 760, rx: 190, ry: 50, fill: "none", stroke: "#ffd60a", "stroke-width": 12, "stroke-dasharray": "22 14"}, s.camA);
  s.rA = xRows(s.A, "spray ring", "sea water", INK, "#1d6fa3", 48, 42); s.no = xRubber(s.A, "NO!", "#e63946", 110); s.cross = xCross(s.A, 46);
  s.suck = g19Label(s.A, "sucking up the sea?", "#e63946", 38);
  s.fun = el("path", {d: "M560 240 L670 240 L640 740 L600 740 Z", fill: "none", stroke: "#ffd60a", "stroke-width": 12, "stroke-dasharray": "22 14"}, s.camA);
  s.zoom = el("g", {}, s.A); el("circle", {r: 200, fill: "#fff", stroke: INK, "stroke-width": 10}, s.zoom); const zc = xClip(s.zoom, ["circle", {r: 192}]); xBg(zc, "#dee2e6");
  seed = 44; s.zd = []; for (let i = 0; i < 34; i++) s.zd.push({e: wDrop(zc, 10 + rnd() * 9), x: (rnd() - .5) * 380, y: (rnd() - .5) * 380, p: rnd()});
  s.zl = el("path", {d: "M630 450 L1000 330", stroke: INK, "stroke-width": 6, "stroke-dasharray": "14 10"}, s.A); s.rF = xRows(s.A, "funnel", "tiny droplets", INK, "#118ab2", 48, 42);
  s.C = el("g", {}, st); s.cam = el("g", {}, s.C); s.park = g19Park(s.cam, {sky: [[0, "#8d99ae"], [.6, "#ced4da"], [1, "#fefae0"]]}); s.baseC = g19Base(s.cam, 2400, "#6c757d", 21); tf(s.baseC, "translate(1100 230)");
  s.spC = g19Spout(s.cam, 520); s.sunC = el("g", {}, s.C); g19Sun(s.sunC, 70);   /* 12 Dec: the kit Sun */
  s.lC = g19Label(s.C, "it reaches the coast and fades away", INK, 40);
  s.run = t => { const a = (w, f) => xW("j15", w, f), t0 = SC.spoutCut.t0, tT = a("tall", .45) - .1, tM = a("minutes", 1.3) - .1;
    xVis(s.A, t < tM); xVis(s.C, t >= tM);
    s.wA.sp.set(t, 1, {spray: 1}); const r1 = t < tT; tf(s.camA, t < tT ? "" : "translate(560 480) scale(1.7) translate(-620 -470)"); op(s.ringA, r1 ? ramp(t, a("spray", .15), a("spray", .15) + .3) : .25); set(s.ringA, "stroke-dashoffset", -t * 40);
    popAt(s.rA, 1180, 640, t, a("sea", .3)); op(s.rA, r1 || t < tT + 99 ? 1 : 0); xStampRun(s.no, 1000, 190, t, t0 + .05); op(s.no, (t < t0 + .05 ? 0 : 1) * (1 - ramp(t, tT - .3, tT)));
    popAt(s.suck, 1000, 350, t, t0 + .1); op(s.suck, 1 - ramp(t, tT - .3, tT)); tf(s.cross, `translate(1210 335) scale(${Math.max(0, pop(t, t0 + .4))})`); op(s.cross, 1 - ramp(t, tT - .3, tT));
    op(s.fun, ramp(t, tT, tT + .3)); set(s.fun, "stroke-dashoffset", -t * 40); tf(s.zoom, `translate(1160 330) scale(${Math.max(0, pop(t, a("droplets", .65) - .4))})`); op(s.zl, ramp(t, a("droplets", .65) - .4, a("droplets", .65))); set(s.zl, "d", "M640 420 L980 330");
    s.zd.forEach(d => tf(d.e, `translate(${d.x + 10 * Math.sin(t * 2 + d.p * 9)} ${d.y + 10 * Math.cos(t * 1.7 + d.p * 7)})`)); popAt(s.rF, 1160, 690, t, a("droplets", .65) + .1);
    if (t >= tT) { op(s.rA, 0); }
    // C: to the coast, and away
    s.park.run(t); const kc = ease(ramp(t, tM, a("fades", 1.6) + .8)); tf(s.spC, `translate(${lerp(1250, 700, kc)} 230)`); s.spC.set(t, 1 - .2 * ramp(kc, .5, 1), {spray: 1 - ramp(kc, .4, .8), thin: ramp(kc, .45, 1), bend: lerp(26, 90, kc)});
    op(s.spC, 1 - ramp(t, a("fades", 1.6), a("fades", 1.6) + 1)); op(s.baseC, 1 - .7 * ramp(t, a("fades", 1.6), a("fades", 1.6) + 1.2)); tf(s.sunC, "translate(260 300)"); op(s.sunC, ramp(t, a("fades", 1.6), a("fades", 1.6) + 1.2));
    popAt(s.lC, 810, 120, t, a("coast", 1.45)); };
  return s; })();

/* ======================================================================================================================
   15. povGrow (silent, 2.2 s): the Sparkle Warp the other way: back to normal size at East Coast Park; the buddies grow back. */
S.povGrow = (() => { const s = scene("povGrow", "#8ecae6", "#fefae0"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#ffffff"], [.3, "#90e0ef"], [1, "#023e8a"]], "radialGradient", {cx: .5, cy: .5, r: .7}));
  seed = 36; s.stars = []; for (let i = 0; i < 40; i++) { const e = el("g", {}, s.A); pStar(e, 10 + rnd() * 16, RAIN[i % 7]); s.stars.push({e, a: rnd() * Math.PI * 2, p: rnd()}); }
  s.B = el("g", {}, st); s.park = g19Park(s.B); s.kid = xKidN(s.B); s.bud = ["pip", "momo", "basil"].map(w => xBud(s.B, w)); s.sh = pShock(st);
  s.card = povCard17(st, "BACK TO NORMAL SIZE! ✨");
  s.run = t => { const t0 = SC.povGrow.t0, D = SC.povGrow.t1 - t0, u = (t - t0) / D;
    xVis(s.A, u < .4); xVis(s.B, u >= .4);
    const w = 1 - u / .4; s.stars.forEach(o => { const q = ((w * 1.4 + o.p) % 1 + 1) % 1, r = 60 + q * q * 1300; tf(o.e, `translate(${810 + Math.cos(o.a + w) * r} ${480 + Math.sin(o.a + w) * r}) rotate(${q * 360}) scale(${.4 + q * 1.8})`); op(o.e, Math.sin(q * Math.PI)); });
    s.park.run(t); tf(s.kid, "translate(330 1000) scale(.7)"); xBodyLife(s.kid, t);
    s.bud.forEach((b, i) => { const k = ramp(u, .42 + i * .08, .7 + i * .08); xShow(b, 620 + i * 210, 1000, 250 * Math.max(.02, k), "waving", t, {}); });
    s.sh.at(810, 600, ramp(u, .38, .7) * 1500, u > .38 ? 1 - ramp(u, .38, .7) : 0, 40); pCard(s.card, t, t0 + D * .45, SC.povGrow.t1 + .5, 150); };
  return s; })();
