/* ep23/kit23.js: EP23's own drawings (TheOneApp, Explored EP23 "Why does ice float?"). Load after ep23/lib23.js.
   Rule 9 (true to the science): an ice cube floats with about nine-tenths of it under the surface; the water block on the balance is about
   9 % heavier than the same-size ice block, so the beam tilts only a little; cooking oil floats on water and a metal spoon sinks; the ice
   cube floats in WATER (never in the oil: ice and cooking oil have almost the same density, SCRIPT.md 8.10); in ice, particles sit in
   honeycomb rings with gaps; water is densest at about 4 °C. Rule 3: calm fish, soft light under the ice, every person on the ice an
   adult on a calm ice-fishing day. Every drawing is our own (rule 6): no logo, no real brand, no real face. */

const ICE = "#dff6ff", ICE2 = "#a9def9", LAKE = "#2a7fb8", LAKE2 = "#145a8a", DEEP = "#0b3d63", MILO = "#7a4a26", WARM = "#ff9f1c", COLD = "#4cc9f0";
// where each scene sits in a Short (1080 x 1920): the scene point (cx, cy) goes to the box centre at scale k
Object.assign(xFIT, {coldOpen: [810, 600, 1.3], povDive: [810, 480, .95], povFreeze: [810, 470, .78], lakeLid: [810, 560, .9], underIce: [810, 480, .82],
  shore: [810, 520, .8], density: [720, 520, .85], watchS: [810, 480, .9], subx: [810, 330, .74]});
const kBg = (p, c1, c2) => xBg(p, xGrad([[0, c1], [1, c2]]));

/* ---------- ice cube (front view, side s, centred at 0,0): a rounded block with a bright top edge and two glints */
function kCube(p, s = 80, o = {}) { const g = el("g", {}, p);
  el("rect", xA({x: -s / 2, y: -s / 2, width: s, height: s, rx: s * .16, fill: o.fill || "#e8f8ff", "fill-opacity": o.op || .92, "stroke-width": Math.max(3, s * .06)}), g);
  el("path", {d: `M${-s * .34} ${-s * .3} H${s * .3}`, stroke: "#fff", "stroke-width": s * .1, "stroke-linecap": "round"}, g);
  el("path", {d: `M${-s * .3} ${-s * .1} V${s * .22}`, stroke: "#fff", "stroke-width": s * .07, "stroke-linecap": "round", opacity: .8}, g);
  el("rect", {x: -s * .3, y: s * .02, width: s * .6, height: s * .3, rx: s * .1, fill: ICE2, opacity: .45}, g); return g; }

/* ---------- a tall glass of iced Milo (front view): bottom at y = 0, about 250 wide and 430 tall; the cubes float with about 9/10 of their
   height under the surface (rule 9); the drink is see-through enough to show the parts under it. g.lvl = the surface's y. */
function kGlass(p, o = {}) { const g = el("g", {}, p), W = o.w || 250, Hh = o.h || 430, L = o.level || 340, top = -Hh, lw = W * .5, bw = W * .42;
  const side = y => lw - (lw - bw) * (y - top) / (0 - top);   // the glass tapers a little towards the bottom
  g.back = el("path", {d: `M${-lw} ${top} L${-bw} 0 H${bw} L${lw} ${top} Z`, fill: "#fff", opacity: .25}, g);
  g.cubes = el("g", {}, g); g.lvl = -L;
  const sl = side(-L); g.liq = el("path", {d: `M${-sl} ${-L} L${-bw} -8 Q0 6 ${bw} -8 L${sl} ${-L} Z`, fill: o.liq || MILO, opacity: .62}, g); g.appendChild(g.cubes); op(g.cubes, .78);
  g.surf = el("ellipse", {cx: 0, cy: -L, rx: sl, ry: 12, fill: o.liqTop || "#a0693f", stroke: "#5c3317", "stroke-width": 3, opacity: .85}, g);
  g.front = el("g", {}, g); el("path", {d: `M${-lw} ${top} L${-bw} 0 H${bw} L${lw} ${top}`, fill: "none", stroke: INK, "stroke-width": 7, "stroke-linejoin": "round"}, g.front);
  el("ellipse", {cx: 0, cy: top, rx: lw, ry: 16, fill: "none", stroke: INK, "stroke-width": 6}, g.front);
  el("path", {d: `M${-lw + 26} ${top + 40} L${-bw + 22} -40`, stroke: "#fff", "stroke-width": 12, "stroke-linecap": "round", opacity: .55}, g.front);
  for (let i = 0; i < 7; i++) el("circle", {cx: (i % 2 ? 1 : -1) * (lw - 18 - (i * 13) % 30), cy: top + 70 + i * 44, r: 5 + i % 3, fill: "#fff", opacity: .7}, g.front);   // cold drops
  if (o.straw !== false) { g.straw = el("path", {d: `M${lw * .3} ${top - 110} L${bw * .1} -60`, stroke: INK, "stroke-width": 22, "stroke-linecap": "round"}, el("g", {}, g)); g.insertBefore(g.straw.parentNode, g.liq);
    el("path", {d: `M${lw * .3} ${top - 110} L${bw * .1} -60`, stroke: "#ef476f", "stroke-width": 13, "stroke-linecap": "round"}, g.straw.parentNode); }
  g.c = (o.cubes || [[-55, 82, -8], [45, 76, 10], [0, 70, 4]]).map(([dx, s, r]) => { const c = kCube(g.cubes, s); c.dx = dx; c.s = s; c.r = r; return c; });
  // float(k, t): k 0 = the cubes still above (falling in), 1 = floating; a small bob after they land (the cubes really do this)
  g.float = (k, t, t0 = 0) => g.c.forEach((c, i) => { const yF = -L - c.s * .5 + c.s * .9, yA = top - 160 - i * 50, u = t - t0 - i * .08;   // floating: 9/10 of the cube below the surface
    const bob = k >= 1 ? 7 * Math.exp(-Math.max(0, u) * 2.6) * Math.sin(Math.max(0, u) * 9 + i) : 0;
    tf(c, `translate(${c.dx} ${lerp(yA, yF, k) + bob}) rotate(${c.r})`); });
  g.float(1, 99); return g; }

/* ---------- a hawker centre in Singapore, afternoon: the roof, ceiling fans, stalls with plain signs, round tables; the table top at y = 760 */
function kHawker(p, o = {}) { const g = el("g", {}, p); g.names = []; g.zoom = z => g.names.forEach(e => op(e, 1 - ramp(z, 1.15, 1.22)));   // the stall names go before a push-in carries them out of frame xBg(g, xGrad([[0, "#ffe8c2"], [1, "#f7c98b"]]));
  el("rect", {x: -700, y: -900, width: 3300, height: 1040, fill: "#e9c46a", opacity: .25}, g);
  for (let i = 0; i < 9; i++) el("rect", {x: -200 + i * 240, y: -80, width: 30, height: 700, fill: "#cfa66b", stroke: INK, "stroke-width": 4}, g);   // pillars
  el("rect", xA({x: -700, y: -90, width: 3300, height: 70, fill: "#2a9d8f", "stroke-width": 5}), g);
  g.fans = [260, 1360].map(x => { const f = el("g", {transform: `translate(${x} 40)`}, g); el("path", {d: "M0 -60 V-6", stroke: INK, "stroke-width": 6}, f);
    const b = el("g", {}, f); for (let k = 0; k < 3; k++) el("ellipse", {cx: 70, cy: 0, rx: 70, ry: 12, fill: "#f8f9fa", stroke: INK, "stroke-width": 4, transform: `rotate(${k * 120})`}, b); el("circle", {r: 14, fill: INK}, b); f.b = b; return f; });
  const ST = [["DRINKS", "#e76f51"], ["CHICKEN RICE", "#f4a261"], ["NOODLES", "#2a9d8f"], ["PRATA", "#e9c46a"], ["FRUIT", "#90be6d"]];
  ST.forEach(([n, c], i) => { const x = -120 + i * 390, s = el("g", {transform: `translate(${x} 150)`}, g);
    el("rect", xA({x: 0, y: 0, width: 360, height: 330, fill: "#fffaf0", "stroke-width": 5}), s); el("rect", xA({x: -6, y: -10, width: 372, height: 84, rx: 10, fill: c, "stroke-width": 5}), s);
    if (i === 2 || (!SHORT && i % 4)) g.names.push(xT(s, 180, 47, n, 40, "#fff")); /* fix 12 Dec: only the stalls that sit fully in frame carry a name */ el("rect", {x: 20, y: 100, width: 320, height: 150, fill: "#ffd7a8", opacity: .6}, s); el("rect", xA({x: 0, y: 250, width: 360, height: 80, fill: "#adb5bd", "stroke-width": 5}), s);
    for (let k = 0; k < 3; k++) el("circle", {cx: 70 + k * 110, cy: 180, r: 30, fill: ["#ffb4a2", "#fcbf49", "#a8dadc"][(i + k) % 3], stroke: INK, "stroke-width": 3}, s); });
  el("rect", {x: -700, y: 480, width: 3300, height: 600, fill: "#d9c7a7"}, g); for (let i = 0; i < 14; i++) el("path", {d: `M${-300 + i * 170} 480 L${-600 + i * 260} 1100`, stroke: "#c2ae8c", "stroke-width": 4}, g);
  [[-20, 560, .7], [1600, 560, .7]].forEach(([x, y, k]) => { const t = el("g", {transform: `translate(${x} ${y}) scale(${k})`}, g); el("ellipse", xA({rx: 260, ry: 60, fill: "#f1faee", "stroke-width": 6}), t); el("rect", xA({x: -24, y: 10, width: 48, height: 220, fill: "#adb5bd", "stroke-width": 5}), t); });
  g.table = el("g", {transform: "translate(810 760)"}, g); el("ellipse", xA({cx: 0, cy: 30, rx: 900, ry: 150, fill: "#e5e5e5", "stroke-width": 8}), g.table); el("ellipse", {cx: 0, cy: 10, rx: 860, ry: 120, fill: "#f8f9fa"}, g.table);
  return g; }

/* ---------- Dal Lake, Srinagar (drawn, not a photo): the hills behind (snow on the tops in winter), the far shore with bare chinar trees
   and houses, houseboats moored along it, the lake; o.ice 0..1 thin ice patches; o.sky colours; the water line at y = o.wy (520) */
function kHouseboat(p, s = 1, col = "#8d5a3b") { const g = el("g", {transform: `scale(${s})`}, el("g", {}, p)), o = g.parentNode;
  el("path", xA({d: "M-240 0 L-210 46 H210 L250 0 Z", fill: "#5e3a22", "stroke-width": 5}), g);
  el("rect", xA({x: -200, y: -96, width: 400, height: 96, fill: col, "stroke-width": 5}), g);
  for (let i = 0; i < 6; i++) el("rect", {x: -180 + i * 64, y: -78, width: 40, height: 48, rx: 6, fill: "#ffe8a3", stroke: INK, "stroke-width": 3}, g);
  el("path", xA({d: "M-220 -96 L-170 -146 H170 L220 -96 Z", fill: "#6b4226", "stroke-width": 5}), g);
  for (let i = 0; i < 9; i++) el("path", {d: `M${-160 + i * 40} -140 V-102`, stroke: "#d4a373", "stroke-width": 4}, g);   // the carved trim
  el("rect", {x: -200, y: -10, width: 400, height: 10, fill: "#d4a373"}, g); return o; }
function kShikara(p, s = 1) { const g = el("g", {transform: `scale(${s})`}, el("g", {}, p)), o = g.parentNode;
  el("path", xA({d: "M-260 -10 Q-200 30 0 30 Q200 30 270 -24 L250 -6 Q180 10 0 10 Q-190 10 -250 -14 Z", fill: "#7b2cbf", "stroke-width": 5}), g);
  el("path", xA({d: "M-120 -110 H120 L130 -94 H-130 Z", fill: "#e63946", "stroke-width": 5}), g); for (let i = 0; i < 6; i++) el("path", {d: `M${-110 + i * 44} -94 v8`, stroke: "#ffd166", "stroke-width": 6}, g);
  [-110, 110].forEach(x => el("path", {d: `M${x} -94 V8`, stroke: INK, "stroke-width": 6}, g));
  el("rect", xA({x: -90, y: -40, width: 180, height: 40, rx: 12, fill: "#ffd166", "stroke-width": 4}), g);
  const r = el("g", {transform: "translate(210 4) scale(-1 1)"}, g); o.man = r; g19Person(r, {h: 150, col: "#6c757d", skin: "#c68642", legs: "#495057"});   // the boatman at the stern, facing the bow
  o.oar = el("path", {d: "M198 -72 L258 38", stroke: "#6b4226", "stroke-width": 10, "stroke-linecap": "round"}, g);   // fix 12 Dec: the oar runs through the boatman's hand (209.5, -51), and the hand closes over it
  el("ellipse", xA({cx: 209.5, cy: -51, rx: 7.5, ry: 8.5, fill: "#c68642", "stroke-width": 2.5}), g); el("ellipse", xA({cx: 204, cy: -54, rx: 3.2, ry: 4.2, fill: "#c68642", "stroke-width": 2}), g);
  return o; }
function kChinar(p, h = 220) { const g = el("g", {}, p); el("path", xA({d: `M-10 0 L-8 ${-h * .55} L10 ${-h * .55} L12 0 Z`, fill: "#5c4033", "stroke-width": 4}), g);
  [[-60, -.9, 6], [50, -.95, 6], [0, -1.05, 7], [-30, -.75, 5], [35, -.72, 5]].forEach(([dx, dy, w]) => el("path", {d: `M0 ${-h * .5} Q${dx * .6} ${h * dy * .7} ${dx} ${h * dy}`, stroke: "#5c4033", "stroke-width": w, fill: "none", "stroke-linecap": "round"}, g)); return g; }
function kHills(p, o = {}) { const g = el("g", {}, p), sn = o.snow === undefined ? .6 : o.snow;
  el("path", xA({d: "M-700 520 L-380 220 L-160 330 L120 150 L380 300 L640 170 L900 320 L1180 140 L1480 300 L1760 200 L2600 520 Z", fill: o.far || "#8d99ae", "stroke-width": 5}), g);
  if (sn) el("path", {d: "M-480 314 L-380 220 L-300 282 Z M60 196 L120 150 L190 204 Z M580 214 L640 170 L700 220 Z M1110 194 L1180 140 L1250 196 Z M1700 240 L1760 200 L1820 246 Z", fill: "#fff", opacity: sn}, g);
  el("path", xA({d: "M-700 520 L-300 360 L100 430 L520 340 L980 440 L1380 350 L1900 450 L2600 520 Z", fill: o.near || "#6d7f8f", "stroke-width": 5}), g); return g; }
/* a pale winter Sun that is never still (fix 12 Dec): a pulsing glow and slowly turning rays */
function kSunA(p, x, y, r, col) { const sn = el("g", {transform: `translate(${x} ${y})`}, p), gl = el("circle", {r: r * 2.1, fill: col, opacity: .45, filter: "url(#blur)"}, sn), ry = el("g", {opacity: .8}, sn);
  for (let i = 0; i < 12; i++) el("path", {d: `M0 ${-r * 1.25} V${-r * 1.68}`, stroke: col, "stroke-width": Math.max(5, r * .13), "stroke-linecap": "round", transform: `rotate(${i * 30})`}, ry);
  el("circle", {r, fill: col, opacity: .95}, sn);
  if (typeof KF !== "undefined") KF.add(sn, t => { tf(gl, `scale(${1 + .12 * Math.sin(t * 2.2)})`); tf(ry, `rotate(${(t * 12) % 360}) scale(${1 + .05 * Math.sin(t * 3)})`); });
  return sn; }
function kDal(p, o = {}) { const g = el("g", {}, p), wy = o.wy || 520;
  xBg(g, xGrad([[0, (o.sky || ["#9db4c0", "#e0e1dd"])[0]], [1, (o.sky || ["#9db4c0", "#e0e1dd"])[1]]]));
  if (o.sun) g.sun = kSunA(g, 1300, 170, 70, "#fff3c4");
  kHills(g, o); el("rect", {x: -700, y: wy - 40, width: 3300, height: 44, fill: "#a3b18a", stroke: INK, "stroke-width": 4}, g);
  for (let i = 0; i < 10; i++) { const c = kChinar(g, 120 + (i % 3) * 30); tf(c, `translate(${-140 + i * 210} ${wy - 34})`); }
  for (let i = 0; i < 6; i++) el("rect", xA({x: -60 + i * 330, y: wy - 90, width: 80, height: 56, fill: ["#f8edeb", "#e9edc9", "#ffe5d9"][i % 3], "stroke-width": 3}), g);
  g.water = el("rect", {x: -700, y: wy, width: 3300, height: 1300, fill: xGrad([[0, o.w1 || "#5f8fa8"], [1, o.w2 || "#2c5f7c"]])}, g);
  for (let i = 0; i < 12; i++) el("path", {d: `M${-100 + (i * 157) % 1800} ${wy + 40 + (i * 53) % 400} h70`, stroke: "#fff", "stroke-width": 4, opacity: .25, "stroke-linecap": "round"}, g);
  g.boats = [[-20, .55], [400, .5], [820, .55], [1250, .5], [1640, .55]].map(([x, s], i) => { const b = kHouseboat(g, s, ["#8d5a3b", "#a0522d", "#7f5539"][i % 3]); tf(b, `translate(${x} ${wy + 12})`); return b; });
  g.ice = el("g", {opacity: o.ice || 0}, g); seed = 23;
  for (let i = 0; i < 9; i++) { const x = -200 + i * 230 + rnd() * 60, y = wy + 60 + rnd() * 380, w = 180 + rnd() * 200;
    el("path", {d: `M${x - w / 2} ${y} q${w * .2} -${18 + rnd() * 10} ${w * .5} -6 t${w * .5} 4 q-${w * .3} ${20} -${w} 2 Z`, fill: "#f1faff", opacity: .85, stroke: "#bde0fe", "stroke-width": 3}, g.ice); }
  el("rect", {x: -700, y: wy, width: 3300, height: 60, fill: "#e9f5ff", opacity: .55}, g.ice);   // thin ice along the edge
  return g; }

/* ---------- heat lines (the house style: wiggly lines with an arrowhead pointing OUT, away from the water): g.run(t, k) */
function kHeat(p, n = 6, col = "#ff7b00", len = 150) { const g = el("g", {}, p); g.L = [];
  for (let i = 0; i < n; i++) { const e = el("g", {}, g), d = `M0 0 q12 -${len / 6} 0 -${len / 3} t0 -${len / 3} t0 -${len / 3}`;
    el("path", {d, stroke: INK, "stroke-width": 15, fill: "none", "stroke-linecap": "round"}, e); el("path", {d, stroke: col, "stroke-width": 8, fill: "none", "stroke-linecap": "round"}, e);
    el("path", xA({d: `M-22 ${-len + 6} L0 ${-len - 26} L22 ${-len + 6} Z`, fill: col, "stroke-width": 5}), e); g.L.push(e); }
  g.run = (t, k, xs, y0, rise = 160) => g.L.forEach((e, i) => { const q = (t * .45 + i / n) % 1; tf(e, `translate(${xs[i % xs.length]} ${y0 - q * rise}) scale(${.8 + .2 * (i % 2)})`); op(e, k * Math.sin(q * Math.PI)); });
  return g; }

/* ---------- a common carp (side view, facing right, about 420 long at s = 1, centred): golden-olive, big scales, barbels, eye OPEN (resting,
   not asleep: fish have no eyelids). g.swim(t, a) moves the tail, fins and gill cover slowly (a = 0..1 how much). */
function kCarp(p, s = 1, o = {}) { const g = el("g", {transform: `scale(${s})`}, el("g", {}, p)), O = g.parentNode, C1 = o.c1 || "#c9a227", C2 = o.c2 || "#8a6d1d";
  O.tail = el("g", {transform: "translate(-170 0)"}, g); el("path", xA({d: "M10 0 L-90 -80 Q-70 0 -90 80 Z", fill: C2, "stroke-width": 6}), O.tail);
  O.dors = el("path", xA({d: "M-110 -70 Q-30 -150 90 -88 Z", fill: C2, "stroke-width": 6}), g);
  el("path", xA({d: "M-180 0 Q-120 -96 40 -96 Q190 -90 220 -10 Q200 60 60 82 Q-110 92 -180 0 Z", fill: xGrad([[0, C1], [1, "#e9d8a6"]]), "stroke-width": 7}), g);
  seed = 5; for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) el("path", {d: `M${-110 + c * 46 + (r % 2) * 22} ${-50 + r * 34} q16 14 0 28`, fill: "none", stroke: C2, "stroke-width": 4, opacity: .55}, g);
  O.gill = el("path", {d: "M120 -60 Q96 0 124 56", fill: "none", stroke: C2, "stroke-width": 7, "stroke-linecap": "round"}, g);
  O.pec = el("g", {transform: "translate(80 40)"}, g); el("path", xA({d: "M0 0 Q-60 30 -50 70 Q-10 50 0 0 Z", fill: C2, "stroke-width": 5}), O.pec);
  el("path", xA({d: "M-60 70 Q-40 120 0 96 Z", fill: C2, "stroke-width": 5}), g);
  el("circle", {cx: 168, cy: -34, r: 20, fill: "#fff", stroke: INK, "stroke-width": 5}, g); el("circle", {cx: 174, cy: -34, r: 10, fill: INK}, g); el("circle", {cx: 178, cy: -39, r: 4, fill: "#fff"}, g);
  el("path", {d: "M214 10 Q232 22 216 30", stroke: INK, "stroke-width": 5, fill: "none", "stroke-linecap": "round"}, g);
  el("path", {d: "M206 22 Q230 50 214 70", stroke: C2, "stroke-width": 4, fill: "none", "stroke-linecap": "round"}, g);   // a barbel (carp have them)
  O.swim = (t, a = 1) => { tf(O.tail, `translate(-170 0) rotate(${10 * a * Math.sin(t * 1.6)})`); tf(O.pec, `translate(80 40) rotate(${14 * a * Math.sin(t * 1.3 + 1)})`);
    set(O.gill, "d", `M120 -60 Q${96 - 8 * a * (.5 + .5 * Math.sin(t * 1.1))} 0 124 56`); };
  O.swim(0, 0); return O; }

/* ---------- a lake side-on (a cut through it): the sky, banks of earth, the water in a bowl; the surface at y = 360; the bed down to about y = 900.
   g.w (water), g.lid (the ice lid, g.lidK(k)), g.top/g.bot for the temperature tint; g.clip for things inside the water. */
function kLakeX(p, o = {}) { const g = el("g", {}, p), SY = 360;
  xBg(g, xGrad([[0, o.sky1 || "#8fa9bf"], [.4, o.sky2 || "#d6e2ea"], [1, "#d6e2ea"]]));
  kHills(el("g", {transform: "translate(0 -140) scale(1 .7)"}, g), {snow: .7});
  const bowl = `M-700 ${SY} H-200 Q60 ${SY + 20} 220 760 Q420 930 810 940 Q1200 930 1400 760 Q1560 ${SY + 20} 1820 ${SY} H2600 V1300 H-700 Z`;
  el("path", {d: bowl, fill: "#7f5539", stroke: INK, "stroke-width": 7}, g);
  el("path", {d: `M-700 ${SY} H-200 Q60 ${SY + 20} 220 760 Q420 930 810 940 Q1200 930 1400 760 Q1560 ${SY + 20} 1820 ${SY} H2600 V${SY - 26} H-700 Z`, fill: "#e9ecef", opacity: o.snow ? 1 : 0}, g);
  const wpath = `M-200 ${SY} Q60 ${SY + 20} 220 760 Q420 930 810 940 Q1200 930 1400 760 Q1560 ${SY + 20} 1820 ${SY} Z`;
  g.clip = xClip(g, ["path", {d: wpath}]); g.w = el("rect", {x: -300, y: SY, width: 2200, height: 700, fill: xGrad([[0, o.w1 || "#4ea8de"], [1, o.w2 || "#1d4e89"]])}, g.clip);
  g.tint = el("rect", {x: -300, y: SY, width: 2200, height: 700, fill: "#5aa9e6", opacity: 0}, g.clip);   // one even colour: 4 °C top to bottom
  g.inside = el("g", {}, g.clip);
  // the ice lid (fix 12 Dec: a real slab, not a hair-thin strip): bluish ice with an outline, o.lidH thick (default 56), most of it under the
  // water line; g.lidK(k) grows it in from both shores (ice forms at the edges first) until it meets in the middle
  const LH = o.lidH || 56, lcid = "xc" + (++xUid), lcp = el("clipPath", {id: lcid}, xDefs()); g.lcL = el("rect", {x: -300, y: SY - 40, width: 0, height: LH + 80}, lcp); g.lcR = el("rect", {x: 1920, y: SY - 40, width: 0, height: LH + 80}, lcp);
  g.lid = el("g", {"clip-path": `url(#${lcid})`}, g.clip); g.lidR = el("rect", {x: -300, y: SY - 2, width: 2200, height: LH, fill: xGrad([[0, "#f4fbff"], [1, "#a9d8f5"]]), stroke: INK, "stroke-width": 6}, g.lid);
  el("rect", {x: -300, y: SY + 2, width: 2200, height: 8, fill: "#fff", opacity: .8}, g.lid);
  for (let i = 0; i < 14; i++) el("path", {d: `M${-120 + i * 140} ${SY + 14} l30 ${LH * .35} l26 ${-LH * .18} l22 ${LH * .3}`, stroke: "#7fb8de", "stroke-width": 3, fill: "none", "stroke-linecap": "round"}, g.lid);
  g.lidH = LH;
  g.lidK = k => { k = clamp(k); set(g.lcL, "width", 1112 * k); set(g.lcR, "x", 1920 - 1112 * k); set(g.lcR, "width", 1112 * k); op(g.lid, k > .01 ? 1 : 0); };
  el("path", {d: `M-200 ${SY} Q60 ${SY + 20} 220 760 Q420 930 810 940 Q1200 930 1400 760 Q1560 ${SY + 20} 1820 ${SY}`, fill: "none", stroke: INK, "stroke-width": 7}, g);
  g.SY = SY; g.lidK(0); return g; }
// a thick arrow (cold sinking: blue, down; warm rising: orange, up), length L, pointing down at rot 0
function kArrow(p, col, L = 200) { const g = el("g", {}, p); el("path", xA({d: `M-22 ${-L / 2} H22 V${L / 2 - 40} H48 L0 ${L / 2 + 20} L-48 ${L / 2 - 40} H-22 Z`, fill: col, "stroke-width": 6}), g); return g; }

/* ---------- particles: a water particle (a ball), and ice's honeycomb ring (six particles held in a hexagon with a gap in the middle) */
function kDot(p, r = 30, col = "#4cc9f0") { const g = el("g", {}, p); el("circle", xA({r, fill: col, "stroke-width": Math.max(3, r * .14)}), g); el("circle", {cx: -r * .32, cy: -r * .34, r: r * .28, fill: "#fff", opacity: .7}, g); return g; }
function kHex(p, R = 90, r = 26, col = "#a9def9") { const g = el("g", {}, p); g.d = [];
  const P = [0, 1, 2, 3, 4, 5].map(i => [R * Math.cos(i * Math.PI / 3 + Math.PI / 6), R * Math.sin(i * Math.PI / 3 + Math.PI / 6)]);
  g.bonds = el("path", {d: "M" + P.map(q => q.join(" ")).join(" L") + " Z", fill: "none", stroke: "#fff", "stroke-width": 8, opacity: .9}, g);
  P.forEach(q => { const d = kDot(g, r, col); tf(d, `translate(${q[0]} ${q[1]})`); g.d.push(d); }); return g; }

/* ---------- the pan balance: a post, a beam that tilts g.tilt(deg) (positive: the LEFT pan goes down), two pans that hang level; g.L / g.R hold things */
function kBalance(p, o = {}) { const g = el("g", {}, p), A = o.arm || 380, Hh = o.h || 420;
  el("path", xA({d: `M-170 0 H170 L130 -40 H-130 Z`, fill: "#495057", "stroke-width": 6}), g); el("rect", xA({x: -20, y: -Hh, width: 40, height: Hh - 30, fill: "#6c757d", "stroke-width": 6}), g);
  g.beam = el("g", {transform: `translate(0 ${-Hh})`}, g); el("rect", xA({x: -A - 20, y: -14, width: 2 * A + 40, height: 28, rx: 14, fill: "#adb5bd", "stroke-width": 6}), g.beam);
  el("circle", xA({r: 26, fill: "#ffd166", "stroke-width": 6}), g.beam);
  g.needle = el("path", {d: "M0 0 V-120", stroke: "#e63946", "stroke-width": 9, "stroke-linecap": "round"}, g.beam);
  const pan = x => { const q = el("g", {}, g); el("path", {d: "M0 0 L-150 230 M0 0 L150 230", stroke: INK, "stroke-width": 5}, q);
    el("path", xA({d: "M-170 230 H170 Q160 270 0 270 Q-160 270 -170 230 Z", fill: "#ced4da", "stroke-width": 6}), q); q.in = el("g", {transform: "translate(0 230)"}, q); return q; };
  g.Lp = pan(-A); g.Rp = pan(A); g.L = g.Lp.in; g.R = g.Rp.in;
  g.tilt = d => { const a = d * Math.PI / 180; tf(g.beam, `translate(0 ${-Hh}) rotate(${-d})`);
    tf(g.Lp, `translate(${-A * Math.cos(a)} ${-Hh + A * Math.sin(a)})`); tf(g.Rp, `translate(${A * Math.cos(a)} ${-Hh - A * Math.sin(a)})`); };
  g.tilt(0); return g; }
// a clear box (s wide, sitting on y = 0) full of water (kind "water") or ice (kind "ice"), with its particles inside (packed close or spread out)
function kBox(p, kind, s = 220, o = {}) { const g = el("g", {}, p), ice = kind === "ice";
  el("rect", xA({x: -s / 2, y: -s, width: s, height: s, rx: 14, fill: ice ? "#eefaff" : "#7cc6f0", "stroke-width": 7}), g);
  g.dots = el("g", {}, g);
  if (o.dots !== false) { if (ice) { for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) { const h = kHex(g.dots, s * .17, s * .045, "#a9def9"); tf(h, `translate(${-s * .22 + c * s * .44} ${-s * .72 + r * s * .44})`); } }
    else { seed = 31; for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) { const d = kDot(g.dots, s * .05, "#1d84c6"); tf(d, `translate(${-s * .38 + c * s * .19 + (r % 2) * s * .05 + (rnd() - .5) * 8} ${-s * .86 + r * s * .18 + (rnd() - .5) * 8})`); } } }
  el("path", {d: `M${-s * .38} ${-s * .86} V${-s * .5}`, stroke: "#fff", "stroke-width": 10, "stroke-linecap": "round", opacity: .6}, g); return g; }

/* ---------- a metal spoon (lying, about 300 long), cooking oil and a glass with layers (side view): oil floats on water, the spoon sinks */
function kSpoon(p, s = 1) { const g = el("g", {transform: `scale(${s})`}, el("g", {}, p)), o = g.parentNode;
  el("path", xA({d: "M-150 -8 L60 -6 Q90 -26 130 -22 Q170 -16 168 0 Q170 16 130 22 Q90 26 60 6 L-150 8 Q-160 0 -150 -8 Z", fill: "#ced4da", "stroke-width": 5}), g);
  el("path", {d: "M-130 -2 H40", stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round"}, g); return o; }
function kTumbler(p, o = {}) { const g = el("g", {}, p), W = o.w || 300, Hh = o.h || 420, lv = o.level || 330;
  g.back = el("rect", {x: -W / 2, y: -Hh, width: W, height: Hh, rx: 20, fill: "#fff", opacity: .3}, g); g.mid = el("g", {}, g);
  g.water = el("rect", {x: -W / 2 + 8, y: -lv, width: W - 16, height: lv - 8, rx: 10, fill: "#7cc6f0", opacity: .7}, g);
  g.front = el("g", {}, g); el("path", {d: `M${-W / 2} ${-Hh} V-20 Q${-W / 2} 0 ${-W / 2 + 20} 0 H${W / 2 - 20} Q${W / 2} 0 ${W / 2} -20 V${-Hh}`, fill: "none", stroke: INK, "stroke-width": 7}, g.front);
  el("path", {d: `M${-W / 2 + 26} ${-Hh + 30} V-40`, stroke: "#fff", "stroke-width": 12, "stroke-linecap": "round", opacity: .55}, g.front); g.lv = lv; g.W = W; return g; }

/* ---------- Minnesota in winter: a frozen lake under snow, pines, small ice-fishing shelters, adults in warm coats by small holes (rule 3) */
function kPine(p, h = 200, col = "#2d6a4f", snow = true) { const g = el("g", {}, p); el("rect", {x: -8, y: -30, width: 16, height: 30, fill: "#5c4033"}, g);
  for (let k = 0; k < 3; k++) { const y = -30 - k * h * .26, w = h * (.42 - k * .1); el("path", xA({d: `M${-w} ${y} L0 ${y - h * .42} L${w} ${y} Z`, fill: col, "stroke-width": 4}), g);
    if (snow) el("path", {d: `M${-w * .45} ${y - h * .22} L0 ${y - h * .42} L${w * .45} ${y - h * .22} Q0 ${y - h * .3} ${-w * .45} ${y - h * .22} Z`, fill: "#fff"}, g); } return g; }
function kShelter(p, col = "#e63946", s = 1) { const g = el("g", {transform: `scale(${s})`}, el("g", {}, p)), o = g.parentNode;
  el("rect", xA({x: -110, y: -150, width: 220, height: 150, fill: col, "stroke-width": 6}), g); el("path", xA({d: "M-126 -146 L0 -210 L126 -146 Z", fill: "#f8f9fa", "stroke-width": 6}), g);
  el("rect", xA({x: -34, y: -110, width: 68, height: 110, rx: 8, fill: "#fff3c4", "stroke-width": 5}), g); el("rect", {x: 50, y: -120, width: 40, height: 34, fill: "#caf0f8", stroke: INK, "stroke-width": 4}, g); return o; }
function kFisher(p, o = {}) { const g = el("g", {}, p), K = (o.h || 230) / 300; const P = g19Person(g, {h: o.h || 230, col: o.col || "#3a86ff", skin: o.skin || "#e0ac69", legs: "#343a40", hairCol: "#343a40"});
  { const hg = el("g", {transform: `scale(${K})`}, g); /* 18 Dec: a beanie that sits above the eyes */ el("circle", xA({cy: -356, r: 11, fill: "#fff", "stroke-width": 4}), hg); el("path", xA({d: "M-50 -304 Q-52 -350 0 -352 Q52 -350 50 -304 Z", fill: o.hat || "#e63946", "stroke-width": 5}), hg); el("rect", xA({x: -53, y: -312, width: 106, height: 16, rx: 8, fill: "#fff", "stroke-width": 4}), hg); }   // a warm hat
  const HX = K, HY = -110 * K;   // fix 12 Dec: the rod's butt sits in the front hand, and the hand closes over it (a grip)
  g.rod = el("path", {d: `M${HX} ${HY} L150 -190`, stroke: "#6b4226", "stroke-width": 7, "stroke-linecap": "round"}, g);
  g.grip = el("g", {}, g); el("ellipse", xA({cx: HX, cy: HY, rx: 14 * K, ry: 16 * K, fill: o.skin || "#e0ac69", "stroke-width": 4.5 * K}), g.grip); el("ellipse", xA({cx: HX + 11 * K, cy: HY - 6 * K, rx: 6 * K, ry: 8 * K, fill: o.skin || "#e0ac69", "stroke-width": 3.5 * K}), g.grip); g.line = el("path", {d: "M150 -190 L160 10", stroke: INK, "stroke-width": 2.5, fill: "none"}, g);
  g.holeE = el("ellipse", xA({cx: 165, cy: 14, rx: 40, ry: 12, fill: "#14213d", "stroke-width": 4}), g);   // the small hole (o.hole false: the scene draws it)
  if (o.hole === false) op(g.holeE, 0);
  g.bob = el("circle", {r: 7, fill: "#e63946", stroke: INK, "stroke-width": 2}, g); g.depth = o.depth || 10;
  g.puff = [0, 1, 2].map(() => el("circle", {r: 10, fill: "#fff", stroke: "#adb5bd", "stroke-width": 2, opacity: 0}, g));
  // g.run(t): the rod jigs a little, the line and its bob follow, a breath puff now and then (cold air)
  g.run = (t, ph = 0) => { const j = 4 * Math.sin(t * 2.1 + ph) + 2.5 * Math.max(0, Math.sin(t * 5.3 + ph * 2)), a = -30.3 + j, L = 165;
    const tx2 = HX + L * Math.cos(a * Math.PI / 180), ty2 = HY + L * Math.sin(a * Math.PI / 180); set(g.rod, "d", `M${HX} ${HY} L${tx2.toFixed(1)} ${ty2.toFixed(1)}`);
    const by = g.depth + 6 * Math.sin(t * 2.1 + ph - .6); set(g.line, "d", `M${tx2.toFixed(1)} ${ty2.toFixed(1)} Q${tx2 + 6} ${(ty2 + by) / 2} 163 ${by.toFixed(1)}`); tf(g.bob, `translate(163 ${by.toFixed(1)})`); op(g.bob, g.depth > 16 ? 1 : 0);
    g.puff.forEach((e, i) => { const q = ((t + ph) / 3.2 + i * .12) % 1, v = q < .5 ? q / .5 : 0; tf(e, `translate(${K * 60 + 70 * v} ${K * -262 - 30 * v}) scale(${.5 + v})`); op(e, v > 0 ? .75 * (1 - v) : 0); }); };
  g.run(0); return g; }
function kSnowLake(p, o = {}) { const g = el("g", {}, p); xBg(g, xGrad([[0, "#a2d2ff"], [1, "#e0f2ff"]]));
  kSunA(g, 1350, 150, 64, "#fff8d6");
  for (let i = 0; i < 16; i++) { const t = kPine(g, 140 + (i % 4) * 30); tf(t, `translate(${-150 + i * 125} ${470 - (i % 3) * 8})`); }
  el("path", xA({d: "M-700 470 Q810 440 2600 470 V1300 H-700 Z", fill: "#f8f9fa", "stroke-width": 5}), g);
  for (let i = 0; i < 6; i++) el("path", {d: `M${-100 + i * 330} ${560 + (i % 2) * 120} q120 -10 240 0`, stroke: "#dee2e6", "stroke-width": 6, fill: "none", "stroke-linecap": "round"}, g);
  return g; }

/* ---------- MacRitchie Reservoir in the sun (drawn): rainforest edge, the water, a boardwalk */
function kReservoir(p) { const g = el("g", {}, p); xBg(g, xGrad([[0, "#48cae4"], [1, "#caf0f8"]]));
  const sun = el("g", {transform: "translate(1180 320)"}, g); for (let i = 0; i < 12; i++) el("path", {d: "M0 -110 V-150", stroke: "#ffd60a", "stroke-width": 12, "stroke-linecap": "round", transform: `rotate(${i * 30})`}, sun); el("circle", xA({r: 90, fill: "#ffd60a"}), sun); g.sun = sun;
  { const gl = el("circle", {r: 170, fill: "#fff3b0", opacity: .45, filter: "url(#blur)"}); sun.insertBefore(gl, sun.firstChild); const ry = [...sun.querySelectorAll("path")]; const rg = el("g", {}, sun); ry.forEach(e => rg.appendChild(e)); sun.insertBefore(rg, sun.lastChild);
    if (typeof KF !== "undefined") KF.add(sun, t => { tf(gl, `scale(${1 + .12 * Math.sin(t * 2.2)})`); tf(rg, `rotate(${(t * 12) % 360}) scale(${1 + .05 * Math.sin(t * 3)})`); }); }
  for (let i = 0; i < 14; i++) { const x = -150 + i * 140, r = 90 + (i % 3) * 25; el("circle", xA({cx: x, cy: 430 - (i % 2) * 30, r, fill: ["#2d6a4f", "#40916c", "#52b788"][i % 3], "stroke-width": 5}), g); }
  el("rect", {x: -700, y: 470, width: 3300, height: 900, fill: xGrad([[0, "#3a9bd5"], [1, "#1d6fa3"]])}, g);
  for (let i = 0; i < 10; i++) el("path", {d: `M${-80 + i * 190} ${540 + (i % 3) * 90} h80`, stroke: "#fff", "stroke-width": 5, opacity: .4, "stroke-linecap": "round"}, g);
  el("path", xA({d: "M-200 760 L700 700 L1900 780 V820 L700 740 L-200 800 Z", fill: "#bc6c25", "stroke-width": 5}), g);
  for (let i = 0; i < 18; i++) el("path", {d: `M${-180 + i * 115} ${800 - (i < 8 ? i * 7.5 : 60 - (i - 8) * 8)} v120`, stroke: "#7f5539", "stroke-width": 10}, g);
  return g; }

/* ---------- Try this: a clear plastic cup (o.level 0..1 of its height; g.setLevel(k), the marker line at the start level; g.iceUp(k): the ice
   rises above the line, a domed top), a kitchen scale (g.set("152 g")), a fridge-freezer */
function kCup(p, o = {}) { const g = el("g", {}, p), Hh = 300, tw = 120, bw = 90;
  g.back = el("path", {d: `M${-tw} ${-Hh} L${-bw} 0 H${bw} L${tw} ${-Hh} Z`, fill: o.tint || "#ffafcc", opacity: .45}, g);
  g.fill = el("path", {d: "", fill: "#7cc6f0", opacity: .8}, g); g.ice = el("path", {d: "", fill: "#eefaff", stroke: "#a9def9", "stroke-width": 4, opacity: 0}, g);
  const L0 = Hh * (o.level || .5), side = y => bw + (tw - bw) * (-y) / Hh;
  g.mark = el("path", {d: `M${-side(-L0) - 14} ${-L0} H${-side(-L0) + 30}`, stroke: "#e63946", "stroke-width": 9, "stroke-linecap": "round"}, g);
  el("path", {d: `M${-tw} ${-Hh} L${-bw} 0 H${bw} L${tw} ${-Hh}`, fill: "none", stroke: INK, "stroke-width": 7, "stroke-linejoin": "round"}, g);
  el("ellipse", {cx: 0, cy: -Hh, rx: tw, ry: 12, fill: "none", stroke: INK, "stroke-width": 5}, g);
  for (let i = 1; i < 8; i++) { const f = i / 8; el("path", {d: `M${-tw + 2 * tw * f} ${-Hh + 16} L${-bw + 2 * bw * f} -8`, stroke: "#ff8fab", "stroke-width": 4, opacity: .55}, g); }   // the ribs of a plastic cup
  el("rect", {x: -tw - 8, y: -Hh - 10, width: 2 * tw + 16, height: 20, rx: 10, fill: o.tint || "#ffafcc", stroke: INK, "stroke-width": 5}, g);   // the rolled plastic rim
  el("path", {d: `M${-tw + 22} ${-Hh + 30} L${-bw + 18} -30`, stroke: "#fff", "stroke-width": 10, "stroke-linecap": "round", opacity: .6}, g);
  g.setLevel = k => { const y = -L0 * k, s = side(y); set(g.fill, "d", `M${-s} ${y} L${-bw + 4} -6 H${bw - 4} L${s} ${y} Z`); op(g.fill, k > 0 ? .8 : 0); };
  g.iceUp = k => { const y = -L0 - 20 * k, s = side(y); set(g.ice, "d", `M${-s} ${y} Q0 ${y - 40 * k} ${s} ${y} L${bw - 4} -6 H${-bw + 4} Z`); op(g.ice, k > 0 ? 1 : 0); op(g.fill, k > 0 ? 0 : .8); };
  g.setLevel(0); g.L0 = L0; return g; }
function kScale(p) { const g = el("g", {}, p); el("rect", xA({x: -170, y: -70, width: 340, height: 70, rx: 18, fill: "#f8f9fa", "stroke-width": 6}), g);
  el("rect", xA({x: -150, y: -96, width: 300, height: 30, rx: 12, fill: "#dee2e6", "stroke-width": 5}), g);
  el("rect", xA({x: -80, y: -56, width: 160, height: 44, rx: 8, fill: "#1b4332", "stroke-width": 4}), g); g.txt = tx(g, {x: 0, y: -22, "text-anchor": "middle", "font-size": 34, "font-weight": 700, fill: "#80ffdb"}, "0 g");
  g.set = s => { g.txt.textContent = s; }; return g; }
function kFridge(p) { const g = el("g", {}, p); el("rect", xA({x: -200, y: -760, width: 400, height: 760, rx: 26, fill: "#f1faee", "stroke-width": 7}), g);
  el("path", {d: "M-200 -480 H200", stroke: INK, "stroke-width": 6}, g); [-620, -300].forEach(y => el("rect", xA({x: 140, y, width: 22, height: 110, rx: 10, fill: "#adb5bd", "stroke-width": 4}), g));
  g.door = el("g", {}, g); el("rect", xA({x: -200, y: -760, width: 400, height: 280, rx: 26, fill: "#e9f5f9", "stroke-width": 7}), g.door); xT(g.door, 0, -600, "❄️ FREEZER", 46, "#0077b6", {class: ""});
  return g; }

/* ---------- the think scene: a calm, drawn power station far away (no logo, no warning signs, no smoke), a plain fuel bundle with a soft
   glow, and a battery-style "energy left" meter (g.k(k) fills it) */
function kStation(p) { const g = el("g", {}, p);
  el("path", xA({d: "M-160 0 V-170 Q-160 -300 0 -300 Q160 -300 160 -170 V0 Z", fill: "#e9ecef", "stroke-width": 6}), g);
  el("rect", xA({x: 160, y: -150, width: 360, height: 150, fill: "#ced4da", "stroke-width": 6}), g); for (let i = 0; i < 5; i++) el("rect", {x: 190 + i * 64, y: -110, width: 40, height: 40, fill: "#a8dadc", stroke: INK, "stroke-width": 3}, g);
  el("path", xA({d: "M-520 0 Q-470 -170 -500 -330 H-300 Q-330 -170 -280 0 Z", fill: "#dee2e6", "stroke-width": 6}), g); return g; }
function kFuel(p) { const g = el("g", {}, p); g.glow = el("g", {}, g);   // no glow (house rule: radiation is never a glow)
  el("rect", xA({x: -110, y: -240, width: 220, height: 480, rx: 12, fill: "#adb5bd", "stroke-width": 7}), g);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) el("rect", {x: -92 + c * 48, y: -220, width: 36, height: 440, rx: 16, fill: "#dee2e6", stroke: INK, "stroke-width": 3}, g);
  [-200, 0, 200].forEach(y => el("rect", xA({x: -118, y: y - 12, width: 236, height: 24, rx: 6, fill: "#6c757d", "stroke-width": 4}), g)); return g; }
function kMeter(p) { const g = el("g", {}, p); el("rect", xA({x: -170, y: -70, width: 340, height: 140, rx: 24, fill: "#fff", "stroke-width": 8}), g); el("rect", xA({x: 170, y: -30, width: 30, height: 60, rx: 8, fill: "#fff", "stroke-width": 6}), g);
  g.bar = el("rect", {x: -150, y: -50, width: 0, height: 100, rx: 14, fill: "#06d6a0"}, g); g.k = k => set(g.bar, "width", 300 * clamp(k)); g.k(0); return g; }
