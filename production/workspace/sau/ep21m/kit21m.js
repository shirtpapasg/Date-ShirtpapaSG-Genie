/* ep21m/kit21m.js: EP21's own drawings ("Monsoon Surge! Why does Singapore get so much rain (and floods) in December?"). Load after ep21m/lib21m.js.
   Rule 9 (true to the science and the world): rain falls in slanting streaks when the wind blows; water vapour is never drawn as white puffs
   (dotted outlines and trails only); a cloud is tiny droplets; the rain gauge has straight sides and the ruler's zero at the bottom of the cup;
   Marina Barrage's crest gates are hinged steel flaps that tilt down to let water spill over at low tide, and its pumps push water out at high
   tide; drains are open concrete U-drains beside roads, canals have sloping concrete banks.
   Rule 3 (gentle): rain is cosy, never threatening: no one is drawn in or near flood water, a fast canal or a drain edge; the flash flood is
   shallow water up to the kerb at one road corner while people walk round it; no lightning on anyone, no storm faces, no flashes.
   Every frame depends only on t. */

// where each scene sits in a Short (1080 x 1920): the scene point (cx, cy) goes to the box centre at scale k
Object.assign(xFIT, {povDive: [810, 470, .9], povSea: [810, 470, .9], povSurge: [810, 470, .78], povRise: [810, 470, .8], povFall: [810, 470, .85],
  flood: [810, 470, .74], record: [810, 470, .74], subx: [810, 330, .74]});

const nG = (p, a) => el("g", a || {}, p);
const RAINC = "#cfe8f7", CONC = "#bfc5c9", CONC2 = "#9aa3a8", WATER = "#4ea8de", WATER2 = "#1f78b4", GRASS = "#74c69d", GREY_SKY = [[0, "#8d99ae"], [1, "#cbd5e1"]];

/* ---------- rain: slanting streaks over the whole screen; g.run(t, slant (x per y), speed, opacity) ---------- */
function vRain(p, n = 90, sd = 5, col = RAINC, w = 5) { const g = nG(p); seed = sd; g.r = [];
  for (let i = 0; i < n; i++) g.r.push({e: el("path", {d: "M0 0 L0 70", stroke: col, "stroke-width": w * (.7 + .6 * rnd()), "stroke-linecap": "round", opacity: .75}, g), x: -500 + rnd() * 2700, p: rnd(), s: .8 + .5 * rnd(), l: 50 + 50 * rnd()});
  g.run = (t, sl = .35, sp = 1.3, o = 1) => { g.r.forEach(q => { const u = ((q.p + t * sp * q.s) % 1 + 1) % 1, y = -200 + u * 1400, x = q.x - sl * (y + 200);
    set(q.e, "d", `M0 0 L${(-sl * q.l).toFixed(1)} ${q.l.toFixed(1)}`); tf(q.e, `translate(${x.toFixed(1)} ${y.toFixed(1)})`); }); op(g, o); };
  g.run(0); return g; }
/* little splash rings where rain hits the ground along y = gy (x from x0 to x1) */
function vSplashes(p, n, x0, x1, gy, sd = 9) { const g = nG(p); seed = sd; g.s = [];
  for (let i = 0; i < n; i++) g.s.push({e: el("ellipse", {rx: 10, ry: 3, fill: "none", stroke: "#fff", "stroke-width": 3}, g), x: x0 + rnd() * (x1 - x0), y: gy + (rnd() - .5) * 30, p: rnd()});
  g.run = (t, o = 1) => g.s.forEach(q => { const u = ((q.p + t * 1.6) % 1 + 1) % 1; tf(q.e, `translate(${q.x} ${q.y}) scale(${.3 + 2.2 * u})`); op(q.e, o * (1 - u) * .9); }); return g; }

/* ---------- an HDB block (the side facing us): w wide, h tall, base at y = 0, centred on x = 0; col the walls ---------- */
function vBlock(p, w = 300, h = 600, col = "#f1e3c8", trim = "#e07a5f", o = {}) { const g = nG(p);
  el("rect", xA({x: -w / 2, y: -h, width: w, height: h, fill: col, "stroke-width": o.sw || 5}), g);
  el("rect", {x: -w / 2, y: -h, width: w, height: 22, fill: trim}, g); const fl = Math.floor((h - 90) / 46), cols = Math.max(2, Math.floor(w / 46));
  for (let r = 0; r < fl; r++) for (let c = 0; c < cols; c++) el("rect", {x: -w / 2 + 14 + c * (w - 28) / cols, y: -h + 40 + r * 46, width: (w - 28) / cols - 12, height: 24, rx: 3, fill: o.win || "#5c7080", opacity: .85}, g);
  if (o.void !== false) { el("rect", {x: -w / 2 + 6, y: -60, width: w - 12, height: 60, fill: "#6c757d", opacity: .55}, g); for (let i = 0; i <= 4; i++) el("rect", {x: -w / 2 + 6 + i * (w - 26) / 4, y: -60, width: 12, height: 60, fill: col}, g); }
  return g; }

/* ---------- the void deck (an HDB block's open ground floor), looking out between square pillars at the rain:
   the far side: a lawn, a footpath, a tree and the next block in grey rain; the deck: a tiled floor, the ceiling slab, three pillars,
   a stone table with four stools. g.far (behind the rain), g.rain (vRain), g.near (the pillars, in front of the rain). Floor at y = 860. */
function vVoidDeck(p, o = {}) { const g = nG(p);
  g.far = nG(g); xBg(g.far, xGrad([[0, "#9aa8b8"], [.6, "#c3ccd6"], [1, "#d7dee5"]]));
  g.blk = vBlock(g.far, 760, 700, "#d9d2c4", "#b5838d", {win: "#7d8b99", sw: 4}); tf(g.blk, "translate(1250 640)"); op(g.blk, .55);
  g.tree = nG(g.far, {transform: "translate(380 700)"}); el("path", xA({d: "M-14 0 L-10 -240 H10 L14 0 Z", fill: "#7f5539", "stroke-width": 5}), g.tree);
  g.crown = nG(g.tree, {transform: "translate(0 -260)"}); [[0, -40, 130], [-90, 20, 95], [90, 20, 100], [0, 50, 110]].forEach(([x, y, r]) => el("circle", xA({cx: x, cy: y, r, fill: "#40916c", "stroke-width": 5}), g.crown));
  el("rect", {x: -700, y: 690, width: 3300, height: 120, fill: xGrad([[0, "#52b788"], [1, "#40916c"]])}, g.far); el("rect", {x: -700, y: 760, width: 3300, height: 30, fill: "#adb5bd"}, g.far);
  g.mist = el("rect", {x: -700, y: -900, width: 3300, height: 2000, fill: "#dfe6ee", opacity: .35}, g.far);
  g.rain = vRain(g, 110, 5, "#eef6fb", 5); g.spl = vSplashes(g, 26, -150, 1770, 800, 3);
  g.near = nG(g);
  el("path", {d: "M-700 860 H2600 V1500 H-700 Z", fill: xGrad([[0, "#d8cfc0"], [1, "#b9ad9a"]])}, g.near);
  for (let i = -6; i < 30; i++) el("path", {d: `M${-150 + i * 110} 860 L${-480 + i * 190} 1100`, stroke: "#a99c88", "stroke-width": 3}, g.near);
  [900, 960, 1035].forEach(y => el("path", {d: `M-700 ${y} H2600`, stroke: "#a99c88", "stroke-width": 3}, g.near));
  g.wet = el("path", {d: "M-700 860 H2600 V905 Q1600 925 800 900 T-700 915 Z", fill: "#7f8c99", opacity: .35}, g.near);
  el("rect", {x: -700, y: -400, width: 3300, height: 470, fill: xGrad([[0, "#e9e4da"], [1, "#cfc6b6"]])}, g.near); el("rect", {x: -700, y: 60, width: 3300, height: 14, fill: "#a99c88"}, g.near);
  [-90, 790, 1680].forEach(x => { el("rect", xA({x: x - 60, y: 70, width: 120, height: 790, fill: "#ece5d8", "stroke-width": 6}), g.near); el("rect", {x: x - 60, y: 70, width: 26, height: 790, fill: "#000", opacity: .08}, g.near);
    el("rect", {x: x - 60, y: 760, width: 120, height: 100, fill: "#c9b79c", stroke: INK, "stroke-width": 5}, g.near); });
  g.table = nG(g.near, {transform: o.table || "translate(1240 980)"}); el("ellipse", xA({cx: 0, cy: -120, rx: 140, ry: 34, fill: "#adb5bd"}), g.table); el("rect", xA({x: -30, y: -120, width: 60, height: 120, fill: "#ced4da"}), g.table);
  [[-200, 0], [200, 0]].forEach(([x]) => { el("rect", xA({x: x - 32, y: -70, width: 64, height: 70, rx: 12, fill: "#ced4da"}), g.table); el("ellipse", xA({cx: x, cy: -70, rx: 40, ry: 12, fill: "#adb5bd", "stroke-width": 5}), g.table); });
  g.run = (t, o2 = {}) => { const sl = o2.sl === undefined ? .55 : o2.sl; g.rain.run(t, sl, o2.sp || 1.25, o2.rain === undefined ? 1 : o2.rain); g.spl.run(t, o2.rain === undefined ? 1 : o2.rain);
    tf(g.crown, `translate(0 -260) skewX(${-(o2.gust || 0) * 9 - 3 * Math.sin(t * 1.7) * (o2.rain === undefined ? 1 : o2.rain)})`); };
  return g; }

/* ---------- a light jacket on the pupil (side view, facing right): K.jk.zip(k): 0 open (the blue shirt shows down the front), 1 zipped ---------- */
function vJacket(K, col = "#ffd166") { const t = K.torso, before = t.childNodes[3] || null, g = el("g", {}); t.insertBefore(g, before);
  el("path", xA({d: "M-58 -330 H40 Q60 -330 60 -300 L58 -168 H-58 Z", fill: col}), g); g.gap = el("path", {fill: "#3a86ff", stroke: INK, "stroke-width": 4}, g);
  g.pull = el("g", {}, g); el("rect", xA({x: -6, y: -8, width: 16, height: 22, rx: 4, fill: "#adb5bd", "stroke-width": 4}), g.pull);
  el("path", xA({d: "M-26 -336 Q4 -350 40 -334 L44 -318 Q6 -330 -30 -318 Z", fill: mix(col, "#000000", .12), "stroke-width": 5}), g);   // collar
  [K.armN, K.armF].forEach(a => { const s = el("rect", xA({x: -21, y: -12, width: 42, height: 86, rx: 18, fill: a === K.armN ? col : mix(col, "#000000", .15)}), a); });
  K.jk = g; g.zip = k => { const top = lerp(-176, -318, clamp(k)), w = 22 * (1 - clamp(k));
    set(g.gap, "d", w < .5 ? "" : `M${50 - w} ${top} L${50} ${top} L${54} -326 L${54 - w * 1.4} -326 Z`); tf(g.pull, `translate(48 ${top})`); };
  g.zip(0); return g; }
/* a leaf (side view) */
function vLeaf(p, s = 1) { const g = nG(p, {}); const i = nG(g, {transform: `scale(${s})`}); el("path", xA({d: "M-40 0 Q0 -30 40 0 Q0 30 -40 0 Z", fill: "#95d5b2", "stroke-width": 4}), i); el("path", {d: "M-36 0 H34", stroke: "#2d6a4f", "stroke-width": 3}, i); return g; }

/* ---------- an umbrella held over a plain person (g19Person), facing right; col the canopy ---------- */
function vUmbPerson(p, o = {}) { const g = nG(p); g.p = g19Person(g, o); const u = nG(g, {transform: `scale(${(o.h || 300) / 300})`});
  el("path", {d: "M16 -150 V-420", stroke: INK, "stroke-width": 6}, u); el("path", xA({d: "M-130 -400 Q16 -560 162 -400 Q124 -418 92 -400 Q54 -420 16 -400 Q-22 -420 -60 -400 Q-96 -418 -130 -400 Z", fill: o.umb || "#e63946"}), u);
  tf(g.p.arm, "translate(0 -210) rotate(-160)"); g.walk = ph => { g.p.walk(ph); tf(g.p.arm, "translate(0 -210) rotate(-160)"); }; return g; }

/* ---------- a road corner seen from the footpath: the road, the kerb, an open roadside drain with a grating, a puddle at the corner up to the
   kerb (calm, shallow); people walk round it on the footpath. g.flood(k): 0 dry, 1 water up to the kerb at the corner. Kerb top at y = 700. */
function vCorner(p) { const g = nG(p); xBg(g, xGrad([[0, "#a9b4c2"], [1, "#d4dbe3"]]));
  g.blocks = nG(g); [[-20, 520, 300, 420], [380, 560, 260, 480], [1300, 540, 320, 460], [1700, 520, 260, 400]].forEach(([x, y, w, h]) => { const b = vBlock(g.blocks, w, h, "#e9e1d3", "#90a4ae", {void: false, win: "#8796a5", sw: 3}); tf(b, `translate(${x} ${y})`); });
  op(g.blocks, .6); el("rect", {x: -700, y: 520, width: 3300, height: 60, fill: "#74c69d"}, g);
  el("path", {d: "M-700 580 H2600 V700 H-700 Z", fill: "#ced4da"}, g); for (let i = 0; i < 30; i++) el("path", {d: `M${-160 + i * 90} 580 V700`, stroke: "#adb5bd", "stroke-width": 3}, g);   // footpath
  g.drain = nG(g); el("rect", xA({x: -700, y: 700, width: 3300, height: 44, fill: "#6c757d", "stroke-width": 5}), g.drain);           // the open drain along the kerb
  g.dW = el("rect", {x: -700, y: 722, width: 3300, height: 22, fill: WATER}, g.drain);
  el("rect", xA({x: -700, y: 690, width: 3300, height: 16, fill: "#e9ecef", "stroke-width": 4}), g);                                   // the kerb
  el("path", {d: "M-700 744 H2600 V1500 H-700 Z", fill: "#495057"}, g); for (let i = 0; i < 9; i++) el("rect", {x: -100 + i * 260, y: 900, width: 140, height: 16, fill: "#f8f9fa", opacity: .85}, g);   // the road
  g.pool = el("path", {fill: WATER, "fill-opacity": .55, stroke: "#90e0ef", "stroke-width": 5}, g); g.rip = [0, 1, 2].map(() => el("ellipse", {rx: 60, ry: 10, fill: "none", stroke: "#fff", "stroke-width": 3}, g));
  g.flood = (k, t = 0) => { k = clamp(k); set(g.dW, "y", lerp(728, 700, k)); set(g.dW, "height", lerp(16, 44, k));
    set(g.pool, "d", k < .02 ? "" : `M${1000 - 700 * k} 744 Q${1000} ${744 - 4 * k} ${1000 + 760 * k} 744 Q${1000 + 820 * k} ${790 + 130 * k} ${1000 + 300 * k} ${800 + 150 * k} Q${1000 - 400 * k} ${820 + 120 * k} ${1000 - 700 * k} 744 Z`);
    g.rip.forEach((r, i) => { const u = ((t * .5 + i / 3) % 1); tf(r, `translate(${1000 + (i - 1) * 260 * k} ${800 + 50 * k}) scale(${(.4 + u) * k})`); op(r, (1 - u) * k); }); };
  g.flood(0); return g; }

/* ---------- a kitchen sink (front view): the tap, a basin with a small plughole; g.set(flow 0..1, level 0..1) ---------- */
function vSink(p) { const g = nG(p); el("rect", {x: -700, y: -900, width: 3300, height: 3000, fill: xGrad([[0, "#fdf0d5"], [1, "#f6d7a7"]])}, g);
  for (let i = 0; i < 10; i++) for (let j = 0; j < 4; j++) el("rect", {x: -150 + i * 200, y: 40 + j * 140, width: 190, height: 130, rx: 8, fill: "#fff", opacity: .45}, g);
  el("rect", xA({x: -700, y: 640, width: 3300, height: 60, fill: "#adb5bd"}), g); el("rect", {x: -700, y: 700, width: 3300, height: 600, fill: "#d4a373"}, g);
  g.tap = nG(g, {transform: "translate(810 300)"}); el("rect", xA({x: -24, y: -60, width: 48, height: 120, rx: 14, fill: "#ced4da"}), g.tap); el("path", xA({d: "M-14 -50 Q-14 -120 70 -120 Q150 -120 150 -40 V-10 H110 V-40 Q110 -84 70 -84 Q24 -84 24 -50 Z", fill: "#dee2e6"}), g.tap);
  el("rect", xA({x: -70, y: -100, width: 50, height: 22, rx: 10, fill: "#e63946", "stroke-width": 4}), g.tap);
  g.basin = nG(g, {transform: "translate(810 660)"}); el("path", xA({d: "M-420 -20 H420 L380 260 Q376 300 336 300 H-336 Q-376 300 -380 260 Z", fill: "#e9ecef", "stroke-width": 8}), g.basin);
  const id = "vsk" + (++xUid), cp = el("clipPath", {id}, xDefs()); el("path", {d: "M-420 -20 H420 L380 260 Q376 300 336 300 H-336 Q-376 300 -380 260 Z"}, cp);
  g.wat = el("rect", {x: -440, y: 300, width: 880, height: 0, fill: WATER, opacity: .8, "clip-path": `url(#${id})`}, g.basin);
  g.hole = el("ellipse", xA({cx: 0, cy: 286, rx: 30, ry: 9, fill: "#343a40", "stroke-width": 4}), g.basin);
  g.stream = el("rect", {x: 0, y: -350, width: 0, height: 0, fill: WATER, opacity: .85}, g); g.drops = [0, 1, 2, 3].map(() => el("circle", {r: 6, fill: "#fff", opacity: .8}, g));
  g.set = (flow, lev, t = 0) => { const w = 10 + 46 * flow, y0 = 300 - 10, y1 = 660 + 300 - 320 * lev; set(g.stream, "x", 810 + 130 - w / 2); set(g.stream, "width", flow > .01 ? w : 0); set(g.stream, "y", y0); set(g.stream, "height", Math.max(0, y1 - y0));
    const h = 320 * lev; set(g.wat, "y", 300 - h); set(g.wat, "height", h); g.drops.forEach((d, i) => { const u = ((t * 2.4 + i / 4) % 1); set(d, "cx", 810 + 130 + (i - 1.5) * 10); set(d, "cy", y0 + u * (y1 - y0)); op(d, flow > .05 ? .8 : 0); }); };
  g.set(0, 0); return g; }

/* ---------- a clock face (r) with one hand; g.at(minutes 0..60) ---------- */
function vClock(p, r = 120) { const g = nG(p); el("circle", xA({r, fill: "#fff", "stroke-width": 8}), g); for (let i = 0; i < 12; i++) el("path", {d: `M0 ${-r + 10} V${-r + (i % 3 ? 22 : 34)}`, stroke: INK, "stroke-width": i % 3 ? 4 : 7, transform: `rotate(${i * 30})`}, g);
  g.sw = el("path", {fill: "#06d6a0", opacity: .45}, g); g.hand = el("path", {d: `M0 0 V${-r * .78}`, stroke: INK, "stroke-width": 9, "stroke-linecap": "round"}, g); el("circle", {r: 10, fill: INK}, g);
  g.at = m => { const a = m / 60 * Math.PI * 2; tf(g.hand, `rotate(${m * 6})`); set(g.sw, "d", m < .3 ? "" : `M0 0 L0 ${-r * .9} A${r * .9} ${r * .9} 0 ${m > 30 ? 1 : 0} 1 ${r * .9 * Math.sin(a)} ${-r * .9 * Math.cos(a)} Z`); }; g.at(0); return g; }

/* ---------- a school ruler standing up, zero at the bottom (y = 0), L cm tall, k px per cm; tall marks every 5 cm, numbers every 5 ---------- */
function vRulerV(p, L = 30, k = 20, o = {}) { const g = nG(p); el("rect", xA({x: 0, y: -L * k - 24, width: o.w || 86, height: L * k + 40, rx: 8, fill: o.col || "#ffe8a3", "stroke-width": 5}), g);
  for (let c = 0; c <= L; c++) { el("path", {d: `M0 ${-c * k} H${c % 5 === 0 ? 34 : c % 1 === 0 ? 20 : 12}`, stroke: INK, "stroke-width": c % 5 === 0 ? 4 : 2.5}, g); if (c % 5 === 0) xT(g, o.nx || 58, -c * k + (SHORT ? (o.fs || 26) * .35 : 9), String(c), o.fs || 26, INK, {class: ""}); }
  xT(g, (o.w || 86) / 2, 46 + ((o.cf || 26) - 26) * .6, "cm", o.cf || 26, INK, {class: ""}); return g; }
/* the rain gauge: a clear straight-sided plastic cup with a ruler taped to its side (zero at the cup's floor). k px per cm, H cm tall.
   g.fill(cm) sets the water height; the cup's floor is at y = 0. */
function vGauge(p, H = 30, k = 20, w = 220, o = {}) { const g = nG(p);
  g.ruler = vRulerV(g, H, k, SHORT ? {w: 124, fs: 56, nx: 82, cf: 56} : {w: 70, fs: 22}); tf(g.ruler, `translate(${w / 2 + 6} 0)`);
  const id = "vga" + (++xUid), cp = el("clipPath", {id}, xDefs()); el("rect", {x: -w / 2, y: -H * k - 20, width: w, height: H * k + 20}, cp);
  g.wat = el("rect", {x: -w / 2, y: 0, width: w, height: 0, fill: xGrad([[0, "#90e0ef", .85], [1, "#48cae4", .9]]), "clip-path": `url(#${id})`}, g);
  g.top = el("ellipse", {cx: 0, cy: 0, rx: w / 2 - 4, ry: 8, fill: "#caf0f8", stroke: "#48cae4", "stroke-width": 3}, g);
  el("rect", {x: -w / 2, y: -H * k - 20, width: w, height: H * k + 20, fill: "#e0fbfc", opacity: .25, stroke: INK, "stroke-width": 7}, g);
  el("rect", {x: -w / 2 + 18, y: -H * k, width: 18, height: H * k - 20, rx: 9, fill: "#fff", opacity: .55}, g);
  [[-H * k * .35], [-H * k * .75]].forEach(([y]) => el("rect", {x: w / 2 - 10, y: y - 16, width: 60, height: 32, fill: "#f8f9fa", opacity: .85, stroke: "#adb5bd", "stroke-width": 2}, g));   // tape
  g.fill = cm => { const h = Math.max(0, cm * k); set(g.wat, "y", -h); set(g.wat, "height", h); set(g.top, "cy", -h); op(g.top, cm > .05 ? 1 : 0); }; g.fill(0); return g; }

/* ---------- a calendar page: month name on top, an icon and a line under it ---------- */
function vCal(p, month, icon, line, col = "#e63946", w = 300, lf = .1) { const g = nG(p); el("rect", xA({x: -w / 2, y: -w * .6, width: w, height: w * 1.2, rx: 22, fill: "#fff", "stroke-width": 7}), g);
  el("rect", {x: -w / 2 + 4, y: -w * .6 + 4, width: w - 8, height: w * .3, rx: 18, fill: col}, g); el("rect", {x: -w / 2 + 4, y: -w * .6 + w * .16, width: w - 8, height: w * .14, fill: col}, g);
  xT(g, 0, -w * .6 + w * .23, month, w * .18, "#fff"); g.ic = emo(g, 0, w * .08, w * .38, icon); if (line) xT(g, 0, w * .48, line, w * lf, INK, {class: ""}); return g; }

/* ---------- Marina Barrage, side elevation (looking along the barrage): the reservoir on the left, the sea on the right, a crest gate (a hinged
   steel flap on top of the dam), the pump house with an outlet pipe into the sea. g.set(t, {gate: 0 up .. 1 down, res: reservoir level,
   sea: sea level, pump: 0..1, spill: 0..1}). Dam top at y = 520, its foot at 820, x = 700..900. */
function vBarrage(p, o = {}) { const g = nG(p); xBg(g, xGrad(o.sky || [[0, "#a9bcd0"], [1, "#e0e7ef"]]));
  g.city = nG(g); skyline(g.city, -220, 470, "#7d8fa3"); skyline(g.city, -720, 480, "#94a6ba"); op(g.city, .9);
  g.res = el("rect", {x: -700, y: 500, width: 1420, height: 1000, fill: xGrad([[0, "#48cae4"], [1, "#0077b6"]])}, g);
  g.sea = el("rect", {x: 880, y: 560, width: 2000, height: 1000, fill: xGrad([[0, "#2a9dc4"], [1, "#023e8a"]])}, g);
  g.seaW = el("path", {fill: "none", stroke: "#fff", "stroke-width": 6, opacity: .7}, g); g.resW = el("path", {fill: "none", stroke: "#fff", "stroke-width": 5, opacity: .6}, g);
  [1010, 1170].forEach(x => el("rect", xA({x: x - 12, y: 515, width: 24, height: 1000, fill: "#adb5bd", "stroke-width": 5}), g));   /* 12 Dec: the pump house stands on legs, not on the water */
  g.dam = nG(g); el("path", xA({d: "M685 540 L685 1120 H1010 L925 540 Z", fill: "#ced4da", "stroke-width": 7}), g.dam);   /* 12 Dec: a solid dam wall (straight face to the reservoir, sloping face to the sea) between two water levels */
  [760, 840].forEach(x => el("path", {d: `M${x} 600 V1100`, stroke: "#adb5bd", "stroke-width": 4}, g.dam)); xT(g.dam, 810, 720, "DAM", 46, "#6c757d", {class: ""});
  el("rect", {x: 685, y: 1110, width: 325, height: 500, fill: "#adb5bd"}, g.dam);
  el("rect", xA({x: 650, y: 380, width: 330, height: 60, rx: 10, fill: "#e9ecef"}), g.dam); [690, 935].forEach(x => el("rect", xA({x: x - 18, y: 430, width: 36, height: 120, fill: "#dee2e6"}), g.dam));   // the bridge deck on piers
  g.gate = nG(g, {transform: "translate(892 540)"}); el("rect", xA({x: -16, y: -110, width: 32, height: 112, rx: 8, fill: "#6c757d"}), g.gate); el("circle", xA({r: 14, fill: "#495057", "stroke-width": 5}), g.gate);
  g.spill = el("path", {fill: "#90e0ef", stroke: "#48cae4", "stroke-width": 4, opacity: .9}, g);
  g.ph = nG(g, {transform: "translate(1060 520)"}); el("rect", xA({x: -70, y: -150, width: 220, height: 150, rx: 10, fill: "#f1faee"}), g.ph); el("path", xA({d: "M-90 -150 L40 -210 L170 -150 Z", fill: "#457b9d"}), g.ph);
  xT(g.ph, 40, -60, "PUMPS", 34, INK, {class: ""}); g.pipe = el("path", {d: "M150 -40 Q240 -40 240 60", fill: "none", stroke: INK, "stroke-width": 46, "stroke-linecap": "round"}, g.ph);
  el("path", {d: "M150 -40 Q240 -40 240 60", fill: "none", stroke: "#adb5bd", "stroke-width": 32, "stroke-linecap": "round"}, g.ph);
  g.jet = el("path", {fill: "#caf0f8", stroke: "#48cae4", "stroke-width": 4}, g); g.pd = [0, 1, 2, 3, 4].map(() => el("circle", {r: 9, fill: "#fff", stroke: "#48cae4", "stroke-width": 3}, g));
  g.set = (t, q = {}) => { const gate = q.gate || 0, R = q.res === undefined ? 520 : q.res, Sl = q.sea === undefined ? 600 : q.sea;
    set(g.res, "y", R); set(g.sea, "y", Sl); set(g.seaW, "d", `M930 ${Sl + 4} Q1100 ${Sl - 8 + 6 * Math.sin(t * 2)} 1300 ${Sl + 4} T1700 ${Sl + 4} T2100 ${Sl + 4}`);
    set(g.resW, "d", `M-600 ${R + 4} Q-300 ${R - 3} 0 ${R + 4} T690 ${R + 4}`);
    tf(g.gate, `translate(892 540) rotate(${90 * gate})`);
    const sp = q.spill || 0; set(g.spill, "d", sp < .02 ? "" : `M900 ${R + 2} Q980 ${R + 10} ${1000 + 40 * sp} ${Sl + 2} L${1040 + 60 * sp} ${Sl + 2} Q${990} ${R + 40} 900 ${R + 26} Z`);
    const pm = q.pump || 0, wob = 6 * Math.sin(t * 5);   /* 12 Dec: an outlet under the sea pushes a plume out sideways and down (it used to rise up to the surface) */
    set(g.jet, "d", pm < .02 ? "" : Sl < 596 ? `M1268 590 Q${1330 + 40 * pm} ${600 + wob} ${1330 + 150 * pm} ${640 + 30 * pm + wob} L${1300 + 140 * pm} ${690 + 40 * pm} Q${1300 + 30 * pm} ${640} 1294 600 Z`
      : `M1286 584 Q${1300 + 60 * pm} ${600 + 20 * pm} ${1320 + 90 * pm} ${Sl + 2} L${1280 + 60 * pm} ${Sl + 2} Q1290 ${610} 1278 584 Z`); op(g.jet, Sl < 596 ? .6 : 1);
    g.pd.forEach((d, i) => { const u = ((t * 1.5 + i / 5) % 1); set(d, "cx", lerp(-60, 330, u) + 1060 - 60); set(d, "cy", 520 - 40 + (u > .55 ? (u - .55) * 220 : 0)); op(d, pm * Math.sin(u * Math.PI)); }); };
  g.set(0); return g; }

/* ---------- a fat arrow along a smooth line through points (for maps); g.grow(k) draws it from its start; the head shows at the end ---------- */
function vFat(p, pts, w = 40, col = "#4cc9f0") { const g = nG(p); let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) { const m = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2]; d += ` Q${pts[i][0]} ${pts[i][1]} ${m[0]} ${m[1]}`; }
  const L = pts[pts.length - 1], P = pts[pts.length - 2]; d += ` L${L[0]} ${L[1]}`;
  g.o = el("path", {d, fill: "none", stroke: INK, "stroke-width": w + 12, "stroke-linecap": "round", "stroke-linejoin": "round"}, g);
  g.f = el("path", {d, fill: "none", stroke: col, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round"}, g);
  g.dash = el("path", {d, fill: "none", stroke: "#fff", "stroke-width": w * .18, "stroke-dasharray": `${w * .5} ${w * 1.1}`, "stroke-linecap": "round", opacity: .8}, g);
  const a = Math.atan2(L[1] - P[1], L[0] - P[0]) * 180 / Math.PI; g.head = nG(g); el("path", {d: `M${w * 1.5} 0 L${-w * .4} ${-w * 1.25} L${-w * .4} ${w * 1.25} Z`, fill: col, stroke: INK, "stroke-width": 6, "stroke-linejoin": "round"}, g.head);
  tf(g.head, `translate(${L[0]} ${L[1]}) rotate(${a})`); g.L = null;
  g.grow = (k, t = 0) => { if (g.L === null) { try { g.L = g.f.getTotalLength(); } catch (e) { g.L = 2000; } } const s = `${g.L * clamp(k)} ${g.L + 10}`;
    set(g.o, "stroke-dasharray", s); set(g.f, "stroke-dasharray", s); op(g.dash, k > .99 ? 1 : 0); set(g.dash, "stroke-dashoffset", -t * w * 2.4); op(g.head, k > .97 ? 1 : 0); op(g, k > .01 ? 1 : 0); }; return g; }

/* ---------- a shooting star (a meteor streak) in a night sky; g.at(k) 0..1 along its path ---------- */
function vMeteor(p, L = 520) { const g = nG(p); g.tail = el("path", {d: `M0 0 L${-L} ${-L * .45}`, stroke: xGrad([[0, "#fff", 1], [1, "#fff", 0]], "linearGradient", {x1: 0, y1: 0, x2: 1, y2: .45}), "stroke-width": 14, "stroke-linecap": "round"}, g);
  el("circle", {r: 30, fill: "#fff3b0", opacity: .6, filter: "url(#blur)"}, g); el("circle", {r: 12, fill: "#fff"}, g); return g; }

/* ---------- a plain grown-up and child for the try-this and safety scenes ---------- */
const vAdult = (p, col = "#2a9d8f") => g19Person(p, {h: 400, col, skin: "#c68642", hairCol: "#1b1b1b"});
