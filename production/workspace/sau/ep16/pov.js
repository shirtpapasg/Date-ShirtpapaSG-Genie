/* ep16/pov.js: TheOneApp, Explored EP16, the BE THE THING journey. You are a RIPE MANGO on a tree at a pig farm in Malaysia, 1998 (an
   "imagine": the farm stands for the farms of 1998, no real farm named). Natural sound only, no music. Load after ep16/scenes.js.
   Rule 9, TRUE TO SHAPE AND SCALE, NO FACES ON GERMS: the flying fox (Pteropus) and the farm pigs are drawn as they are (friendly, no fangs,
   no animal drawn sick); the Nipah virus is a roundish, slightly uneven particle with a fine fringe of spikes, about 0.3 um across: in the
   "x20,000 CLOSER" view 1 um = 270 px, with a scale bar. The map is Natural Earth (geo_map.js regionMap), places at their real positions.
   Rule 3: gentle. The camera never goes inside the pig (we cut away at "gobbles" to the pens from above at dawn).
   YOU: the mango is the warm dome along the bottom of the first-person views, the buddies (back view) riding on it.
   Camera moves: 1 = the dive into the bitten fruit (povShrink). The Sparkle Warp and the POP! back are not moves (still framings, an iris).
   Every frame depends only on t. */

const pU = (name, t) => t - SC[name].t0;
const RAIN = ["#FFC83A", "#FF6F61", "#FF8FB1", "#9B6BFF", "#3A8DFF", "#2EC4B6", "#43BF6C"];
const pStar = (p, r, col) => el("path", {d: `M0 ${-r} Q${r * .16} ${-r * .16} ${r} 0 Q${r * .16} ${r * .16} 0 ${r} Q${-r * .16} ${r * .16} ${-r} 0 Q${-r * .16} ${-r * .16} 0 ${-r} Z`, fill: col, stroke: INK, "stroke-width": 3}, p);
// a colour shockwave: three rainbow rings; g.at(x, y, r, o)
function pShock(p) { const g = el("g", {}, p); g.c = [["#FFC83A", 0, 1], ["#FF8FB1", -.9, .75], ["#2EC4B6", -1.7, .55]].map(([c, dr, k]) => { const e = el("circle", {fill: "none", stroke: c}, g); e.dr = dr; e.k = k; return e; });
  g.at = (x, y, r, o, w = 26) => { op(g, o); g.c.forEach(e => { set(e, "cx", x); set(e, "cy", y); set(e, "r", Math.max(1, r + e.dr * w)); set(e, "stroke-width", w * e.k); }); }; return g; }
// a scale bar (rule 9) and a plain label (no arrowheads)
function pScale(p, px, label) { const g = el("g", {}, p); el("path", {d: `M0 0 H${px} M0 -14 V14 M${px} -14 V14`, stroke: "#fff", "stroke-width": 14, "stroke-linecap": "round"}, g);
  el("path", {d: `M0 0 H${px} M0 -14 V14 M${px} -14 V14`, stroke: INK, "stroke-width": 6, "stroke-linecap": "round"}, g); xT(g, px / 2, 56, label, 38, "#fff"); return g; }
const pLabRun = (g, x, y, t, a) => { tf(g, `translate(${x} ${y})`); op(g, ramp(t, a - .1, a + .25)); };
function pCloser(p, text) { const g = el("g", {}, p); const w = text.length * 22 + 50; el("rect", {x: 0, y: -34, width: w, height: 68, rx: 20, fill: "#1b1b3a", stroke: "#fff", "stroke-width": 5}, g);
  tx(g, {x: w / 2, y: 13, "text-anchor": "middle", "font-size": 38, "font-weight": 700, fill: "#ffe14d"}, text); return g; }
// two-row label: the thing's name above, what kind of thing below (rule 10: one kind of label per row)
function pRows(p, a, b, ca = INK, cb = "#6d597a") { const g = el("g", {}, p); const w = Math.max(a.length, b.length) * 30 + 70;
  el("rect", {x: -w / 2, y: -86, width: w, height: 172, rx: 26, fill: "#fff", stroke: INK, "stroke-width": 6, filter: "url(#sh)"}, g);
  tx(g, {x: 0, y: -16, "text-anchor": "middle", "font-size": 54, "font-weight": 700, fill: ca}, a); el("path", {d: `M${-w / 2 + 30} 8 H${w / 2 - 30}`, stroke: "#dee2e6", "stroke-width": 4}, g);
  tx(g, {x: 0, y: 62, "text-anchor": "middle", "font-size": 46, "font-weight": 700, fill: cb}, b); return g; }

/* ---------- YOU: the ripe mango, a warm dome across the bottom of the first-person views, the buddies riding on it (back view) ---------- */
function pMango(p) { const g = el("g", {}, p), RX = 680, RY = 500; g.cell = el("g", {}, g);
  el("ellipse", {rx: RX, ry: RY, fill: "none", stroke: xYou, "stroke-width": 34, opacity: .5}, g.cell);
  el("ellipse", {rx: RX, ry: RY, fill: xGrad([[0, "#ffd23f"], [.55, "#ffa62b"], [1, "#e4572e"]], "radialGradient", {cx: .42, cy: .22, r: .8}), stroke: INK, "stroke-width": 10}, g.cell);
  el("ellipse", {cx: -260, cy: -300, rx: 200, ry: 70, fill: "#fff", opacity: .25, transform: "rotate(-12 -260 -300)"}, g.cell);
  seed = 70; for (let i = 0; i < 40; i++) { const a = Math.PI + rnd() * Math.PI, rr = .25 + .7 * rnd(); el("circle", {cx: Math.cos(a) * RX * rr, cy: Math.sin(a) * RY * rr, r: 4 + rnd() * 4, fill: "#fff6c8", opacity: .6}, g.cell); }
  g.bite = el("g", {opacity: 0}, g.cell); el("path", {d: "M300 -440 Q380 -360 470 -380 Q500 -300 560 -300 Q520 -380 470 -400 Q420 -460 300 -440 Z", fill: "#ffcf3f", stroke: "#d98e04", "stroke-width": 6}, g.bite);
  g.buds = ["basil", "pip", "momo"].map(w => xBud(g, w, false)); g.RX = RX; g.RY = RY; return g; }
function pMangoRun(g, t, o = {}) { const k = o.k || 1, x = o.x === undefined ? 810 : o.x, y = (o.y === undefined ? 1020 + g.RY * k * .5 : o.y) + 5 * Math.sin(t * 1.6);
  tf(g, `translate(${x} ${y}) rotate(${o.rot || 0})`); tf(g.cell, `scale(${k})`); op(g, o.op === undefined ? 1 : o.op); op(g.bite, o.bite ? 1 : 0);
  const F = [-.6, -.4, -.2], h = o.h || 175, pose = o.pose || "back";
  F.forEach((f, i) => { const bx = f * g.RX * k, by = -g.RY * k * Math.sqrt(1 - f * f); xShow(g.buds[i], bx, by + 12, h, typeof pose === "string" ? pose : pose[i], t, {bob: 2.5}); }); }
// leaves framing the first-person view (a branch above and at the sides), night colours
function pLeafFrame(p, sd = 3) { const g = el("g", {}, p); seed = sd;
  [[-150, -60, 30], [-150, 200, -10], [1770, -60, 150], [1770, 260, 190], [300, -80, 70], [1300, -80, 110]].forEach(([x, y, a], i) => { const br = el("g", {transform: `translate(${x} ${y}) rotate(${a})`}, g);
    el("path", {d: "M0 0 L420 0", stroke: "#2b1d16", "stroke-width": 26, "stroke-linecap": "round"}, br); for (let k = 0; k < 6; k++) tf(xLeaf(br, 220 + rnd() * 80, k % 2 ? "#123d33" : "#1b5044", "#0b2b20"), `translate(${60 + k * 60} 0) rotate(${(k % 2 ? 1 : -1) * (30 + rnd() * 30)})`); });
  return g; }
// the farm at night, side view: oil palms far off, open-sided pig sheds (zinc roofs on posts), pigs asleep in rows; ground y = 780
function pFarm(p, o = {}) { const g = el("g", {}, p); xNight(g, 5, [1350, 130]); xPalms(g, 520, "#0c1f3b");
  el("rect", {x: -700, y: 700, width: 3300, height: 1700, fill: "#1f3a2c"}, g);
  g.pigs = []; [[520, 1, 1], [1300, .9, 0]].forEach(([x, k, t2]) => { const sh = el("g", {transform: `translate(${x} 780) scale(${k})`}, g);
    el("path", xA({d: "M-460 -330 L460 -330 L520 -270 L-520 -270 Z", fill: "#6c7a8f", "stroke-width": 6}), sh); [-440, -150, 150, 440].forEach(px => el("rect", xA({x: px - 12, y: -270, width: 24, height: 270, fill: "#5c677d", "stroke-width": 4}), sh));
    el("rect", xA({x: -470, y: -10, width: 940, height: 26, fill: "#5d6473", "stroke-width": 5}), sh);
    for (let i = 0; i < 4; i++) { const pg = el("g", {}, sh); tf(xPig(pg, {lie: true}), "scale(.26)"); pg.x = -330 + i * 220; pg.y = -6; g.pigs.push(pg); }
    [-90, -60].forEach(y => el("path", {d: `M-470 ${y} H470`, stroke: "#adb5bd", "stroke-width": 7}, sh)); });
  g.tree = xMangoTree(g, {night: true, fruit: [[-200, -330], [150, -360]]}); tf(g.tree, "translate(-40 800) scale(.95)");
  g.me = xMango(g, 34); g.ring = el("circle", {r: 58, fill: "none", stroke: xYou, "stroke-width": 7, "stroke-dasharray": "14 9"}, g); return g; }

/* ======================================================================================================================
   1. povShrink (silent): CAMERA MOVE 1, the dive: at the pupil's feet, the bitten fruit; we dive into it, the buddies shrink with us ->
   the SPARKLE WARP (rainbow rings, sparkle trails, the buddies spinning small) -> a shockwave opens on night: a ripe mango on a tree. */
S.povShrink = (() => { const s = scene("povShrink", "#3d3b7a", "#ffd8a1"), st = xWhole(s);
  s.A = el("g", {}, st); s.cam = el("g", {}, s.A); xBg(s.cam, xGrad([[0, "#c76b8f"], [1, "#f6b17a"]])); el("rect", {x: -700, y: 520, width: 3300, height: 2000, fill: "#e8dcc4"}, s.cam);
  el("rect", {x: -700, y: 380, width: 3300, height: 140, fill: "#8fce7e"}, s.cam); s.kidG = el("g", {transform: "translate(320 1000) scale(2)"}, s.cam); s.kid = xKidN(s.kidG);
  s.fr = xCiku(s.cam, 120, {bite: true}); tf(s.fr, "translate(980 760) rotate(-10)");
  s.bud = el("g", {}, s.A); s.bb = ["basil", "pip", "momo"].map(w => xBud(s.bud, w, false));
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#ffffff"], [.25, "#c8b6ff"], [1, "#3c096c"]], "radialGradient", {cx: .5, cy: .5, r: .7}));
  s.sh = [0, 1, 2].map(() => pShock(s.B)); seed = 33; s.stars = []; for (let i = 0; i < 46; i++) { const e = el("g", {}, s.B); pStar(e, 10 + rnd() * 16, RAIN[i % 7]); s.stars.push({e, a: rnd() * Math.PI * 2, p: rnd()}); }
  s.bw = el("g", {}, s.B); s.bw.b = ["basil", "pip", "momo"].map(w => xBud(s.bw, w, false));
  s.C = el("g", {}, st); xNight(s.C, 7, [1350, 150]); s.cTree = el("g", {}, s.C); el("path", {d: "M-200 120 Q500 60 1100 160", stroke: "#2b1d16", "stroke-width": 40, fill: "none", "stroke-linecap": "round"}, s.cTree);
  s.cMango = xMango(s.cTree, 200); s.iris = el("circle", {cx: 810, cy: 480, r: 0}, el("clipPath", {id: "pIrisIn"}, xDefs())); set(s.C, "clip-path", "url(#pIrisIn)"); s.shC = pShock(st);
  s.flash = el("rect", {x: -900, y: -1000, width: 3600, height: 3200, fill: "#fff", opacity: 0}, st);
  s.run = t => { const t0 = SC.povShrink.t0, D = SC.povShrink.t1 - t0, u = (t - t0) / D;
    xVis(s.A, u < .36); xVis(s.B, xIn(u, .36, .8)); xVis(s.C, u >= .8);
    // A: the dive into the bitten fruit (camera move 1); the buddies shrink and fly in with us
    const fx = 980, fy = 760, e = ease(clamp((u - .05) / .31)), z = Math.exp(3.4 * e); xBodyLife(s.kid, t);
    tf(s.cam, `translate(810 480) scale(${z}) translate(${-lerp(810, fx, e)} ${-lerp(480, fy, e)})`);
    const kb = 1 - e; s.bb.forEach((b, i) => xShow(b, lerp(1250 + i * 170, 810, e), lerp(1000, 480, e), 290 * kb + 4, "back", t, {op: kb > .05 ? 1 : 0}));
    // B: the Sparkle Warp
    const w = (u - .36) / .44; s.sh.forEach((g, i) => { const q = (w * 1.6 + i / 3) % 1; g.at(810, 480, q * 1300, (1 - q) * .9); });
    s.stars.forEach(o => { const q = (w * 1.4 + o.p) % 1, r = 60 + q * q * 1300; tf(o.e, `translate(${810 + Math.cos(o.a + w) * r} ${480 + Math.sin(o.a + w) * r}) rotate(${q * 360}) scale(${.4 + q * 1.8})`); op(o.e, Math.sin(q * Math.PI)); });
    s.bw.b.forEach((b, i) => { const an = i / 3 * Math.PI * 2 + w * 5, rr = 150 * (1 - w * .6); xShow(b, 810 + Math.cos(an) * rr, 480 + Math.sin(an) * rr + 60, lerp(150, 60, w), "back", t, {rot: Math.sin(w * 9 + i) * 20}); });
    // C: a shockwave opens on the night: the ripe mango on its branch
    const ir = ease(clamp((u - .8) / .18)); set(s.iris, "r", ir * 1500); s.shC.at(810, 480, ir * 1500, u >= .8 ? 1 - ir : 0, 40);
    tf(s.cMango, `translate(820 ${380 + 6 * Math.sin(t * 2)}) rotate(${4 * Math.sin(t * 1.5)})`);
    op(s.flash, (u > .34 && u < .38 ? .7 : 0) + ramp(u, .76, .8) * (1 - ramp(u, .8, .86)) * .8); };
  return s; })();

/* ======================================================================================================================
   2. povTree: A you, the ripe mango, seen whole on its branch in the moonlight (the you-tag; card IMAGINE... MALAYSIA, 1998) -> on "pig
   farm" the farm at night, wide: the mango tree beside the open-sided pig sheds, oil palms far off -> on "Below" FIRST PERSON from the
   branch: the pens right below, pigs asleep in rows; you are the dome along the bottom -> on "pens" one pig's ear twitches in its sleep. */
S.povTree = (() => { const s = scene("povTree", "#08142c", "#27457a"), st = xWhole(s);
  s.A = el("g", {}, st); xNight(s.A, 3, [1450, 120]); s.lfA = pLeafFrame(s.A, 4); s.brA = el("path", {d: "M-300 60 Q500 0 1200 120", stroke: "#2b1d16", "stroke-width": 44, fill: "none", "stroke-linecap": "round"}, s.A);
  s.meA = xMango(s.A, 230, {sd: 9}); s.glow = el("circle", {r: 300, fill: "none", stroke: xYou, "stroke-width": 14, "stroke-dasharray": "30 18"}, s.A);
  s.B = el("g", {}, st); s.farm = pFarm(s.B);
  s.C = el("g", {}, st); xBg(s.C, "#1f3a2c"); s.pens = xPens(s.C, {cols: 4, rows: 3}); tf(s.pens, "translate(810 380) scale(1)"); s.lfC = pLeafFrame(s.C, 8); s.me = pMango(s.C);
  s.D = el("g", {}, st); xBg(s.D, xGrad([[0, "#2c3e50"], [1, "#4a5d73"]])); el("rect", {x: -900, y: 760, width: 3600, height: 1700, fill: "#5d6473"}, s.D);
  seed = 14; for (let i = 0; i < 40; i++) el("path", {d: `M${-150 + rnd() * 1920} ${780 + rnd() * 300} l${30 - rnd() * 60} ${8 - rnd() * 16}`, stroke: "#9c8a4e", "stroke-width": 6, "stroke-linecap": "round"}, s.D);
  [200, 1420].forEach(x => el("rect", {x: x - 14, y: 200, width: 28, height: 600, fill: "#8a95a8", stroke: INK, "stroke-width": 4}, s.D)); [380, 520].forEach(y => el("path", {d: `M-200 ${y} H1820`, stroke: "#8a95a8", "stroke-width": 16}, s.D));
  s.pigD = xPig(s.D, {lie: true}); s.zz = xT(s.D, 0, 0, "z z z", 60, "#bde0fe");
  s.tag = xYouTag(st, "You: a ripe mango 🥭"); s.card = povCard(st, "IMAGINE… MALAYSIA, 1998");
  s.run = t => { const a = (w, f) => xW("j1", w, f), t0 = SC.povTree.t0, tP = a("pig", .3) - .1, tBe = a("below", .8) - .1, tPe = a("pens", .95) - .1;
    xVis(s.A, t < tP); xVis(s.B, xIn(t, tP, tBe)); xVis(s.C, xIn(t, tBe, tPe)); xVis(s.D, t >= tPe);
    tf(s.meA, `translate(${820 + 10 * Math.sin(t * 1.3)} ${420 + 5 * Math.sin(t * 2)}) rotate(${3 * Math.sin(t * 1.3)})`); tf(s.glow, `translate(${820 + 10 * Math.sin(t * 1.3)} ${420 + 5 * Math.sin(t * 2)}) rotate(${-t * 12})`);
    tf(s.lfA, `rotate(${.6 * Math.sin(t * .8)} 810 480)`);
    // B: the farm; the pigs breathe in their sleep; our mango glows on the tree
    s.farm.pigs.forEach((pg, i) => tf(pg, `translate(${pg.x} ${pg.y}) scale(1 ${1 + .03 * Math.sin(t * 2.2 + i)})`));
    const mx = -40 + 150 * .95, my = 800 - 360 * .95; tf(s.farm.me, `translate(${mx} ${my + 3 * Math.sin(t * 1.4)})`); tf(s.farm.ring, `translate(${mx} ${my}) rotate(${t * 20})`);
    // C: first person from the branch
    tf(s.pens, `translate(810 ${360 + 4 * Math.sin(t * .7)})`); tf(s.lfC, `rotate(${.5 * Math.sin(t * .8)} 810 480)`); pMangoRun(s.me, t, {});
    // D: one pig asleep, its ear twitches
    tf(s.pigD, "translate(700 800) scale(1.25)"); tf(s.pigD.ear, `translate(10 -66) rotate(${t > tPe + .4 && t < tPe + .7 ? -18 * Math.sin((t - tPe - .4) * 20) : 0})`);
    tf(s.zz, `translate(${1260 + 10 * Math.sin(t * 2)} ${380 - 20 * ((t * .7) % 1)})`); op(s.zz, .8);
    popAt(s.tag, 810, 70, t, t0 + .15); op(s.tag, on(t, t0 + .15, tP, .2) + (xIn(t, tBe, tPe) ? 1 : 0)); showCard(s.card, t, t0 + .4, a("night", .7)); };
  return s; })();

/* ======================================================================================================================
   3. povBat: [j2, silent] FIRST PERSON, night sky: a flying fox swoops at us, wings fill the screen (WHOOSH!) -> the branch: it hooks on
   and hangs upside down beside us, the branch dips -> on "big" close on its fox-like face, big dark eyes; the label rows "flying fox" /
   "fruit bat" -> on "nibbles" the bat and our skin: NOM! (a neat bite) -> on "drop" our stalk lets go -> Momo (cut). */
S.povBat = (() => { const s = scene("povBat", "#08142c", "#27457a"), st = xWhole(s);
  s.A = el("g", {}, st); xNight(s.A, 11, [1250, 160]); s.lfA = pLeafFrame(s.A, 12); s.fly = xBatFly(s.A, {kind: "fox"}); s.meA = pMango(s.A); s.wh = xWord(s.A, "WHOOSH!", "#ffd60a", 120);
  s.B = el("g", {}, st); xNight(s.B, 4, [1450, 140]); s.brB = el("g", {}, s.B); el("path", {d: "M-300 140 Q600 60 1900 160", stroke: "#2b1d16", "stroke-width": 46, fill: "none", "stroke-linecap": "round"}, s.brB);
  seed = 2; for (let k = 0; k < 9; k++) tf(xLeaf(s.brB, 200, k % 2 ? "#123d33" : "#1b5044", "#0b2b20"), `translate(${-100 + k * 230} ${110 + 10 * (k % 3)}) rotate(${(k % 2 ? 1 : -1) * 40 - 90 * (k % 2)})`);
  s.batB = xBat(s.brB, {kind: "fox"}); s.meB = xMango(s.brB, 150, {sd: 9}); s.ringB = el("circle", {r: 200, fill: "none", stroke: xYou, "stroke-width": 10, "stroke-dasharray": "24 14"}, s.brB);
  s.C = el("g", {}, st); xNight(s.C, 6, null); s.batC = xBat(s.C, {kind: "fox"}); s.rows = pRows(s.C, "flying fox", "fruit bat");
  s.D = el("g", {}, st); xNight(s.D, 6, null); s.batD = xBat(s.D, {kind: "fox"}); s.meD = xMango(s.D, 330, {sd: 9}); s.nom = xWord(s.D, "NOM!", "#ffd60a", 130);
  s.E = el("g", {}, st); xNight(s.E, 4, [1450, 140]); s.brE = el("g", {}, s.E); el("path", {d: "M-300 140 Q600 60 1900 160", stroke: "#2b1d16", "stroke-width": 46, fill: "none", "stroke-linecap": "round"}, s.brE);
  s.batE = xBat(s.brE, {kind: "fox"}); s.meE = xMango(s.E, 150, {sd: 9, bite: true}); s.ringE = el("circle", {r: 200, fill: "none", stroke: xYou, "stroke-width": 10, "stroke-dasharray": "24 14"}, s.E);
  s.cu = xCU(st, "momo", "#08142c", "#27457a", d => { const tr = el("g", {transform: "translate(1250 200)"}, d); el("path", {d: "M-400 0 Q0 -40 400 10", stroke: "#2b1d16", "stroke-width": 34, fill: "none", "stroke-linecap": "round"}, tr);
    tf(xBat(tr, {kind: "fox"}), "translate(-40 0) rotate(180) scale(.9)"); });
  s.run = t => { const j3 = xSeg("j3"), a = (w, f) => xW("j3", w, f), t0 = SC.povBat.t0, tB = (j3 ? j3.t0 : t0 + 2.6) - .55, tBig = a("big", .4) - .1, tN = a("nibbles", .75) - .1, tDr = a("drop", .92) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tBig)); xVis(s.C, xIn(t, tBig, tN)); xVis(s.D, xIn(t, tN, tDr)); xVis(s.E, t >= tDr);
    // A: the swoop at the camera
    const u = clamp((t - t0) / (tB - t0)), z = .04 + 2.6 * u ** 2.4; tf(s.fly, `translate(${lerp(1250, 830, u)} ${lerp(160, 520, u)}) scale(${z})`); s.fly.flap(Math.sin(t * 13));
    pMangoRun(s.meA, t, {pose: ["back", "back", "back"]}); xWordRun(s.wh, 1200, 780, t, t0 + 1.35, 1.2, -8);
    // B: it lands and hangs upside down beside us; the branch dips
    const tl = a("lands", .1), dl = ramp(t, tl - .5, tl), dip = Math.sin(clamp((t - tl) / 1.2) * Math.PI * 3) * Math.exp(-(t - tl) * 2) * (t > tl ? 1 : 0);
    tf(s.brB, `rotate(${3 * dip} 300 140)`); tf(s.batB, `translate(560 ${lerp(-500, 160, dl) + 4 * Math.sin(t * 1.5)}) rotate(${180 + 3 * Math.sin(t * 1.2)}) scale(.95)`);
    tf(s.meB, `translate(1080 ${330 + 4 * Math.sin(t * 1.6)}) rotate(${3 * Math.sin(t * 1.3)})`); tf(s.ringB, `translate(1080 330) rotate(${t * 16})`);
    // C: close on the face; the label rows
    tf(s.batC, `translate(780 ${-420 + 6 * Math.sin(t * 1.5)}) rotate(180) scale(2.6)`); tf(s.batC.head, `translate(0 -332) rotate(${5 * Math.sin(t * 1.1)})`); popAt(s.rows, 1360, 780, t, a("fox", .55));
    // D: NOM! the bite
    const tb = a("nibbles", .75) + .05, pull = ease(ramp(t, tb + .15, tb + .5)); tf(s.batD, `translate(${1000 + 110 * pull} ${-200 + 4 * Math.sin(t * 2)}) rotate(180) scale(2)`); s.batD.chew(t > tb ? .5 + .5 * Math.sin(t * 16) : 0);
    tf(s.meD, `translate(700 ${540 + (t > tb && t < tb + .25 ? 12 : 0)})`); op(s.meD.bite, t > tb + .05 ? 1 : 0); xWordRun(s.nom, 1420, 820, t, tb, 1.2, 8);
    // E: our stalk lets go; we drop
    tf(s.batE, `translate(560 ${160 + 4 * Math.sin(t * 1.5)}) rotate(${180 + 3 * Math.sin(t * 1.2)}) scale(.95)`); const fd = clamp((t - tDr - .15) / .7);
    tf(s.meE, `translate(1080 ${330 + 900 * fd * fd}) rotate(${fd * 120})`); tf(s.ringE, `translate(1080 ${330 + 900 * fd * fd}) rotate(${t * 16})`);
    xCUrun(s.cu, "momo1", t, {x: 520, h: 640}); };
  return s; })();

/* ======================================================================================================================
   4. povFall (silent): FIRST PERSON, tumbling: leaves rush up past us, then the pen's rails and straw rush up; THUD! into the straw. */
S.povFall = (() => { const s = scene("povFall", "#08142c", "#27457a"), st = xWhole(s);
  s.A = el("g", {}, st); xNight(s.A, 9, [1400, 100]); seed = 19; s.lv = []; for (let i = 0; i < 18; i++) { const e = el("g", {}, s.A); xLeaf(e, 160 + rnd() * 120, i % 2 ? "#123d33" : "#1b5044", "#0b2b20"); s.lv.push({e, x: -150 + rnd() * 1920, p: rnd(), r: rnd() * 360}); }
  s.B = el("g", {}, st); xBg(s.B, "#1f3a2c"); s.pB = xPens(s.B, {cols: 3, rows: 2});
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#2c3e50"], [1, "#5d6473"]])); seed = 4; s.str = []; for (let i = 0; i < 60; i++) s.str.push({e: el("path", {d: `M0 0 l${40 - rnd() * 80} ${10 - rnd() * 20}`, stroke: "#c9a227", "stroke-width": 8, "stroke-linecap": "round"}, s.C), x: -150 + rnd() * 1920, y: 500 + rnd() * 600, a: rnd() * 6.28});
  [300, 1320].forEach(x => el("rect", {x: x - 18, y: -100, width: 36, height: 700, fill: "#8a95a8", stroke: INK, "stroke-width": 5}, s.C)); el("path", {d: "M-200 140 H1820 M-200 300 H1820", stroke: "#8a95a8", "stroke-width": 18}, s.C);
  s.th = xWord(s.C, "THUD!", "#ffd60a", 140); s.me = pMango(st);
  s.run = t => { const t0 = SC.povFall.t0, u = t - t0, tT = t0 + 1.6;
    xVis(s.A, u < 1.0); xVis(s.B, xIn(u, 1.0, 1.6)); xVis(s.C, u >= 1.6);
    s.lv.forEach((o, i) => { const q = (u * 1.6 + o.p) % 1; tf(o.e, `translate(${o.x} ${1300 - q * 1800}) rotate(${o.r + u * 90})`); });
    tf(s.pB, `translate(810 480) scale(${.5 + 3 * ramp(u, 1.0, 1.6) ** 2})`);
    s.str.forEach((o, i) => { const k = clamp((t - tT) / 1); tf(o.e, `translate(${o.x + Math.cos(o.a) * 200 * k} ${o.y - Math.sin(o.a) * 260 * k + 300 * k * k}) rotate(${o.a * 57 + k * 200})`); });
    xWordRun(s.th, 1300, 220, t, tT, 1.2, -8);
    const sq = t > tT && t < tT + .25 ? 1 : 0; pMangoRun(s.me, t, {rot: u < 1.6 ? 8 * Math.sin(u * 7) : 0, y: 1300 + (u < 1.6 ? 20 * Math.sin(u * 9) : 0) + sq * 30, pose: u < 1.6 ? ["surprised", "surprised", "surprised"] : "back"}); };
  return s; })();

/* ======================================================================================================================
   5. povLook: the mango in the straw, the bite facing us -> on "Where" close on the bite: the wet, shining spit -> on "tiny" the inset
   "x20,000 CLOSER" with a 1 um scale bar: a few Nipah virus particles (0.3 um, fringe of spikes, no faces) on the wet fruit; TRUE TO
   SCALE -> on "far" back to the bite: nothing to see -> Pip (cut). */
const pClPos = SHORT ? "translate(240 -260)" : "translate(-110 60)";
function pFlesh(p, sd = 1) { const g = el("g", {}, p); xBg(g, xGrad([[0, "#ffe17a"], [.6, "#ffcf3f"], [1, "#f4a259"]], "radialGradient", {cx: .5, cy: .45, r: .8}));
  seed = sd; for (let i = 0; i < 26; i++) el("path", {d: `M${-150 + rnd() * 1920} ${-60 + rnd() * 1080} q${60 + rnd() * 80} ${-20 + rnd() * 40} ${140 + rnd() * 120} ${-10 + rnd() * 20}`, stroke: "#f0b429", "stroke-width": 6, fill: "none", opacity: .7}, g); return g; }
S.povLook = (() => { const s = scene("povLook", "#2c3e50", "#5d6473"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#24324a"], [1, "#4a5d73"]])); el("rect", {x: -900, y: 560, width: 3600, height: 1800, fill: "#6a5f3c"}, s.A);
  [250, 1370].forEach(x => el("rect", {x: x - 16, y: -200, width: 32, height: 780, fill: "#8a95a8", stroke: INK, "stroke-width": 5}, s.A)); el("path", {d: "M-200 250 H1820 M-200 400 H1820", stroke: "#8a95a8", "stroke-width": 16}, s.A);
  seed = 6; for (let i = 0; i < 70; i++) el("path", {d: `M${-150 + rnd() * 1920} ${560 + rnd() * 700} l${40 - rnd() * 80} ${10 - rnd() * 20}`, stroke: "#c9a227", "stroke-width": 8, "stroke-linecap": "round"}, s.A);
  s.meA = xMango(s.A, 220, {bite: true, stalk: false, sd: 9}); s.ringA = el("circle", {r: 290, fill: "none", stroke: xYou, "stroke-width": 12, "stroke-dasharray": "28 16"}, s.A);
  s.B = el("g", {}, st); pFlesh(s.B, 3); s.edge = el("path", {d: "M-200 -100 Q300 120 560 -100 Q700 160 1100 -60 Q1300 180 1820 -80 V-900 H-200 Z", fill: "#ff8c42", stroke: INK, "stroke-width": 12}, s.B);
  seed = 18; s.wet = []; for (let i = 0; i < 16; i++) { const e = el("ellipse", {cx: 100 + rnd() * 1400, cy: 260 + rnd() * 600, rx: 30 + rnd() * 50, ry: 14 + rnd() * 20, fill: "#fff", opacity: .5}, s.B); s.wet.push(e); }
  s.spit = pLab(s.B, 120, -170, "bat spit", "#6d597a"); s.spk = []; for (let i = 0; i < 8; i++) { const e = el("g", {}, s.B); pStar(e, 18, "#fff"); s.spk.push(e); }
  s.C = el("g", {}, st); pFlesh(s.C, 3); el("rect", {x: -900, y: -1000, width: 3600, height: 3200, fill: INK, opacity: .45}, s.C);
  s.in = el("g", {}, s.C); const cp = xClip(s.in, ["circle", {r: 370}]); el("circle", {r: 380, fill: "#ffe8a3"}, cp);
  seed = 27; for (let i = 0; i < 9; i++) el("ellipse", {cx: -330 + rnd() * 660, cy: -330 + rnd() * 660, rx: 90 + rnd() * 80, ry: 40 + rnd() * 30, fill: "#fff", opacity: .3}, cp);
  for (let i = 0; i < 6; i++) el("path", {d: `M${-380 + rnd() * 100} ${-300 + i * 120} q300 ${-40 + rnd() * 80} 760 0`, stroke: "#f6c453", "stroke-width": 26, fill: "none", opacity: .6}, cp);
  s.vir = [[-140, -90, 1], [90, -170, 2], [180, 60, 3], [-60, 140, 4], [-230, 70, 5]].map(([x, y, sd]) => { const v = xNipah(cp, 40, sd); v.x = x; v.y = y; return v; });
  el("circle", {r: 370, fill: "none", stroke: "#fff", "stroke-width": 16}, s.in); el("circle", {r: 370, fill: "none", stroke: INK, "stroke-width": 7}, s.in);
  s.bar = pScale(s.C, 270, "1 µm"); s.cl = pCloser(s.C, "×20,000 CLOSER"); s.ts = chip(s.C, "TRUE TO SCALE ✓", "#06a77d", {fs: 40}); s.lab = pLab(s.C, 230, -140, "Nipah virus", "#6d597a");
  s.D = el("g", {}, st); pFlesh(s.D, 3); el("path", {d: "M-200 -100 Q300 120 560 -100 Q700 160 1100 -60 Q1300 180 1820 -80 V-900 H-200 Z", fill: "#ff8c42", stroke: INK, "stroke-width": 12}, s.D);
  s.mg = el("g", {}, s.D); el("circle", {r: 200, fill: "#caf0f8", "fill-opacity": .3, stroke: INK, "stroke-width": 18}, s.mg); el("path", {d: "M140 140 L300 300", stroke: INK, "stroke-width": 50, "stroke-linecap": "round"}, s.mg); el("path", {d: "M140 140 L300 300", stroke: "#8d5a3b", "stroke-width": 32, "stroke-linecap": "round"}, s.mg);
  s.tq = chip(s.D, "far too small to see", "#3a0ca3", {fs: 48});
  s.cu = xCU(st, "pip", "#2c3e50", "#5d6473", d => { const g = el("g", {transform: "translate(1250 430)"}, d); el("circle", {r: 300, fill: "#ffe8a3", stroke: INK, "stroke-width": 10}, g);
    [[-110, -70, 1], [80, -130, 2], [140, 70, 3], [-40, 120, 4]].forEach(([x, y, sd]) => tf(xNipah(g, 34, sd), `translate(${x} ${y})`)); });
  s.run = t => { const a = (w, f) => xW("j5", w, f), t0 = SC.povLook.t0, tWh = a("where", .18) - .1, tTi = a("tiny", .42) - .1, tF = a("far", .86) - .1;
    xVis(s.A, t < tWh); xVis(s.B, xIn(t, tWh, tTi)); xVis(s.C, xIn(t, tTi, tF)); xVis(s.D, t >= tF);
    tf(s.meA, `translate(840 ${640 + 3 * Math.sin(t * 1.4)}) rotate(70)`); tf(s.ringA, `translate(840 640) rotate(${t * 14})`);
    s.wet.forEach((e, i) => op(e, .35 + .3 * Math.sin(t * 3 + i))); pLabRun(s.spit, 760, 560, t, a("spit", .35));
    s.spk.forEach((e, i) => { const q = (t * .8 + i / 8) % 1; tf(e, `translate(${200 + i * 170} ${380 + (i % 3) * 170}) scale(${Math.sin(q * Math.PI)}) rotate(${q * 90})`); op(e, t > a("nibbled", .23) ? 1 : 0); });
    tf(s.in, `translate(810 ${430})`); s.vir.forEach((v, i) => tf(v, `translate(${v.x + 8 * Math.sin(t * .8 + i)} ${v.y + 8 * Math.cos(t * .7 + i)}) rotate(${t * 8 + i * 40})`));
    tf(s.bar, "translate(1130 800)"); tf(s.cl, pClPos); op(s.cl, 1); popAt(s.ts, 1265, 700, t, a("nipah", .65) + .3); pLabRun(s.lab, 860, 300, t, a("nipah", .65));
    tf(s.mg, `translate(${810 + 200 * Math.sin(t * .9)} ${560 + 60 * Math.cos(t * 1.1)})`); popAt(s.tq, 810, 160, t, tF + .2);
    xCUrun(s.cu, "pip1", t, {x: 520, h: 640}); };
  return s; })();

/* ======================================================================================================================
   6. povPig: [j6, silent] a pig wakes and gets up, trots over -> FIRST PERSON: its huge pink snout comes down at us, nostrils flaring
   (SNIFF SNIFF!) -> on "gobbles" CUT AWAY (never inside the pig): the pens from above at dawn, CHOMP!, card PIG TO PIG; a soft glow on one
   pen -> on "Pigs" closer: neighbouring pens, a dotted glow passes from pen to pen on "spreads" (no pig drawn sick) -> Basil (cut). */
S.povPig = (() => { const s = scene("povPig", "#2c3e50", "#5d6473"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#24324a"], [1, "#4a5d73"]])); el("rect", {x: -900, y: 700, width: 3600, height: 1800, fill: "#6a5f3c"}, s.A);
  [150, 1470].forEach(x => el("rect", {x: x - 16, y: -200, width: 32, height: 920, fill: "#8a95a8", stroke: INK, "stroke-width": 5}, s.A)); el("path", {d: "M-200 380 H1820 M-200 540 H1820", stroke: "#8a95a8", "stroke-width": 16}, s.A);
  seed = 9; for (let i = 0; i < 50; i++) el("path", {d: `M${-150 + rnd() * 1920} ${700 + rnd() * 500} l${40 - rnd() * 80} ${10 - rnd() * 20}`, stroke: "#c9a227", "stroke-width": 8, "stroke-linecap": "round"}, s.A);
  s.lie = xPig(s.A, {lie: true}); s.stand = xPig(s.A); s.mA = xMango(s.A, 50, {bite: true, stalk: false});
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#24324a"], [1, "#4a5d73"]])); s.snout = xSnout(s.B); s.meB = pMango(s.B); s.sn = xWord(s.B, "SNIFF SNIFF!", "#ffd60a", 104);
  s.C = el("g", {}, st); xBg(s.C, "#9c8b6a"); s.pC = xPens(s.C, {dawn: true, cols: 5, rows: 3}); tf(s.pC, "translate(810 480) scale(.9)");
  s.sun = el("rect", {x: -900, y: -1000, width: 3600, height: 3200, fill: xGrad([[0, "#ffb703", .35], [1, "#ffb703", 0]], "linearGradient", {x1: 1, y1: 0, x2: 0, y2: 1})}, s.C);
  s.glowC = el("circle", {r: 120, fill: "#ffd60a", opacity: .4}, s.C); s.ch = xWord(s.C, "CHOMP!", "#ffd60a", 120); s.card = povCard(st, "PIG TO PIG");
  s.D = el("g", {}, st); xBg(s.D, "#9c8b6a"); s.pD = xPens(s.D, {dawn: true, cols: 3, rows: 1, pw: 420, ph: 300}); tf(s.pD, "translate(810 520) scale(1.35)");
  s.dots = el("path", {d: "M330 520 Q560 380 810 520 Q1060 380 1290 520", fill: "none", stroke: "#ffd60a", "stroke-width": 16, "stroke-dasharray": "4 30", "stroke-linecap": "round"}, s.D);
  s.gD = [330, 810, 1290].map(x => el("circle", {cx: x, cy: 520, r: 150, fill: "#ffd60a", opacity: 0}, s.D));
  s.cu = xCU(st, "basil", "#9c8b6a", "#c8c2b6", d => { const p = xPens(d, {dawn: true, cols: 3, rows: 2}); tf(p, "translate(1250 430) scale(.6)"); });
  s.run = t => { const j7 = xSeg("j7"), a = (w, f) => xW("j7", w, f), t0 = SC.povPig.t0, tB = t0 + 1.25, tG = a("gobbles", .14) - .1, tPs = a("pigs", .63) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tG)); xVis(s.C, xIn(t, tG, tPs)); xVis(s.D, t >= tPs);
    // A: wakes, gets up, trots toward us (the mango in the straw at the right)
    const up = t > t0 + .45, tr = clamp((t - t0 - .45) / .8); xVis(s.lie, !up); xVis(s.stand, up); tf(s.lie, "translate(420 780) scale(.85)");
    tf(s.stand, `translate(${lerp(420, 900, tr)} ${780 - 8 * Math.abs(Math.sin(t * 14)) * (tr < 1 ? 1 : 0)}) scale(.85)`); tf(s.stand.ear, `translate(10 -66) rotate(${8 * Math.sin(t * 14)})`);
    tf(s.mA, `translate(1430 860) rotate(60)`);
    // B: the snout comes down at us; nostrils flare on each sniff
    const sk = ease(clamp((t - tB) / .9)), fl = [t0 + 1.9, a("sniffs", .03)].reduce((m, x) => Math.max(m, Math.exp(-Math.abs(t - x - .1) * 10)), 0);
    tf(s.snout, `translate(810 ${lerp(-500, 250, sk) + 6 * Math.sin(t * 5)}) scale(${lerp(.7, 1.15, sk)})`); s.snout.nl.forEach((n, i) => set(n, "rx", 54 + 22 * fl));
    pMangoRun(s.meB, t, {pose: ["surprised", "surprised", "surprised"]}); xWordRun(s.sn, 600, 170, t, t0 + 1.85, 1.6, 6);
    // C: cut away: the pens from above at dawn, a soft glow on the one pen
    tf(s.glowC, `translate(${810 + (-1) * (330 + 30) * .9} ${480})`); op(s.glowC, ramp(t, a("virus", .4), a("virus", .4) + .5) * (.3 + .15 * Math.sin(t * 4))); xWordRun(s.ch, 1300, 170, t, tG + .2, 1.3, -6);
    showCard(s.card, t, tG + .4, 1e9);
    // D: from pen to pen
    const ts = a("spreads", .86); set(s.dots, "stroke-dasharray", "4 30"); set(s.dots, "stroke-dashoffset", -t * 60); op(s.dots, ramp(t, ts - .4, ts));
    s.gD.forEach((c, i) => op(c, (i === 0 ? .35 : ramp(t, ts + i * .5, ts + i * .5 + .4) * .35) * (.7 + .3 * Math.sin(t * 4 + i))));
    xCUrun(s.cu, "basil2", t, {x: 520, h: 640}); };
  return s; })();

/* ======================================================================================================================
   7. povTruck: [j8, silent] OUTSIDE: a lorry of pigs leaves the farm at dawn -> the real map of the Malay Peninsula (Natural Earth,
   regionMap): a dotted line from "pig farms, Malaysia" to Singapore (both named), the lorry along it; card SINGAPORE, 1999. */
S.povTruck = (() => { const s = scene("povTruck", "#ffcdb2", "#ffb4a2"), st = xWhole(s), P = GEO16.PEN;
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#5a6bb0"], [.5, "#f4a9a0"], [1, "#ffe2a8"]])); xPalms(s.A, 560, "#7d6b91", 8); el("rect", {x: -900, y: 700, width: 3600, height: 1800, fill: "#a68a64"}, s.A);
  el("rect", {x: -900, y: 760, width: 3600, height: 160, fill: "#6c757d"}, s.A); s.dash = el("path", {d: "M-900 840 H2700", stroke: "#fff", "stroke-width": 10, "stroke-dasharray": "60 50"}, s.A);
  const gate = el("g", {transform: "translate(200 760)"}, s.A); el("rect", xA({x: -10, y: -260, width: 20, height: 260, fill: "#8d99ae"}), gate); el("rect", xA({x: -160, y: -280, width: 320, height: 70, rx: 10, fill: "#fff", "stroke-width": 5}), gate); xT(gate, 0, -232, "PIG FARM", 40, INK, {class: ""});
  s.lorry = xLorry(s.A); s.dust = [0, 1, 2, 3].map(() => el("circle", {r: 30, fill: "#e9d8a6", opacity: .5}, s.A));
  s.B = el("g", {}, st); xBg(s.B, "#48cae4"); s.map = xPen(s.B, 3.6); const M = s.map.M, k = s.map.k;
  const pts = [P.farm].concat(P.road, [P.sg]); s.line = el("path", {d: "M" + pts.map(q => q.join(" ")).join(" L"), fill: "none", stroke: "#e63946", "stroke-width": 10 / k, "stroke-dasharray": `${4 / k} ${22 / k}`, "stroke-linecap": "round"}, M);
  s.farmDot = el("g", {transform: `translate(${P.farm[0]} ${P.farm[1]}) scale(${1 / k})`}, M); el("circle", {r: 18, fill: "#ffd60a", stroke: INK, "stroke-width": 6}, s.farmDot); xT(s.farmDot, -20, -34, "pig farms, Malaysia", 44, "#fff", {"text-anchor": "end"});
  s.lic = el("g", {}, M); tf(xLorry(s.lic), "scale(.11)"); s.card = povCard(st, "SINGAPORE, 1999");
  s.run = t => { const j9 = xSeg("j9"), a = (w, f) => xW("j9", w, f), t0 = SC.povTruck.t0, tM = t0 + 1.4; xVis(s.A, t < tM); xVis(s.B, t >= tM);
    const lu = (t - t0) / 1.4; tf(s.lorry, `translate(${lerp(300, 1300, lu)} 800) scale(.8)`); s.lorry.wheels.forEach(w => tf(w.sp, `rotate(${t * 500})`)); set(s.dash, "stroke-dashoffset", 0);
    s.dust.forEach((d, i) => { const q = (t * 2 + i / 4) % 1; tf(d, `translate(${lerp(300, 1300, lu) - 360 - q * 200} ${780 - q * 60})`); set(d, "r", 20 + q * 40); op(d, (1 - q) * .5); });
    const tS = a("singapore", .9), kL = ease(ramp(t, tM + .3, tS)); if (!s.L) s.L = s.line.getTotalLength(); set(s.line, "stroke-dasharray", `${s.L * kL} ${s.L}`);
    const q = s.line.getPointAtLength(s.L * kL); tf(s.lic, `translate(${q.x} ${q.y - 4}) scale(${1 / k * 1.5})`); op(s.lic, kL < .97 ? 1 : 0);
    showCard(s.card, t, tS, 1e9); };
  return s; })();

/* ======================================================================================================================
   8. povGrow (silent; in the Shorts it carries the "watch" line): POP! a rainbow shockwave opens back on the HDB estate at dusk (an iris,
   not a camera move): the buddies burst out of the bitten fruit at full size, confetti stars; the pupil looks at the fruit, then up. */
S.povGrow = (() => { const s = scene("povGrow", "#3d3b7a", "#ffd8a1"), st = xWhole(s);
  s.N = el("g", {}, st); xNight(s.N, 2, [1350, 140]);
  s.A = el("g", {}, st); xDusk(s.A, {bx: 520, tx: 1420}); s.kidG = el("g", {transform: "translate(720 930) scale(.9)"}, s.A); s.kid = xKidN(s.kidG); s.fr = xCiku(s.A, 26, {bite: true});
  s.irisC = el("circle", {cx: 900, cy: 920, r: 0}, el("clipPath", {id: "pIrisOut"}, xDefs())); set(s.A, "clip-path", "url(#pIrisOut)");
  s.shk = pShock(st); s.conf = []; seed = 55; for (let i = 0; i < 30; i++) { const e = el("g", {}, st); pStar(e, 12 + rnd() * 12, RAIN[i % 7]); s.conf.push({e, a: -Math.PI / 2 + (rnd() - .5) * 2.8, v: 600 + rnd() * 700, r: rnd() * 360}); }
  s.bud = el("g", {}, st); s.bb = ["basil", "pip", "momo"].map(w => xBud(s.bud, w)); s.pw = xWord(st, "POP!", "#ffd60a", 150);
  s.run = t => { const t0 = SC.povGrow.t0, u = t - t0, fx = 900, fy = 920;
    const ir = ease(clamp(u / .45)); set(s.irisC, "r", ir * 2200); s.shk.at(fx, fy, ir * 1600, u < 0 ? 0 : 1 - ir, 46);
    s.conf.forEach((c, i) => { const d = u - .1; tf(c.e, `translate(${fx + Math.cos(c.a) * c.v * d} ${fy + Math.sin(c.a) * c.v * d + 700 * d * d}) rotate(${c.r + d * 300})`); op(c.e, d > 0 ? 1 - ramp(d, .9, 1.4) : 0); });
    xWordRun(s.pw, 1350, 260, t, t0 + .08, 1.3, -8);
    xBodyLife(s.kid, t); const look = u < 1.1 ? 14 : lerp(14, -22, ramp(u, 1.1, 1.5)); tf(s.kid.head, `rotate(${look} 0 -330)`); tf(s.fr, `translate(${fx} ${fy}) rotate(-10)`);
    const X = [1080, 1270, 1460]; s.bb.forEach((b, i) => { const k = clamp(pop(t, t0 + .05 + i * .08, .5)), fly = ease(clamp((u - .05 - i * .08) / .5));
      xShow(b, lerp(fx, X[i], fly), lerp(fy, 1000, fly) - 160 * Math.sin(fly * Math.PI), 280 * Math.max(.02, k), u < 1.4 ? ["cheer", "waving", "cheer"][i] : ["waving", "cheer", "pointing"][i], t, {rot: (1 - fly) * 30 * (i - 1)}); }); };
  return s; })();
