/* ep17/lib17.js: ep16/lib16.js copied for EP17 (drawings from ep09/scenes.js, EP09 "Mosquitoes vs mosquitoes!", renamed m9/e9 -> q9), so EP17
   reuses them without touching ep09/ or ep16/ (EP17 uses the Aedes mosquito in last time's answer and the HDB block at the void deck): the Aedes aegypti mosquito (black, white markings on body and legs, the white lyre on the thorax; a female has
   thin antennae and bites, a male bushy ones), its egg, larva and pupa, a flower pot on its plate, an HDB block and estate, an HDB
   corridor, the Project Wolbachia release box, an NEA officer. Load after common.js, before ep17/scenes.js. */
const q9o = {stroke: INK, "stroke-width": 6, "stroke-linejoin": "round", "stroke-linecap": "round"};
const q9A0 = (a, b) => Object.assign({}, q9o, a, b || {});
const q9defs = () => $("v").querySelector("defs");
let q9uid = 0;
function q9grad(kind, attrs, stops) { const id = "q9g" + (++q9uid); const g = el(kind, Object.assign({id}, attrs), q9defs());
  stops.forEach(([o, c, a]) => el("stop", {offset: o, "stop-color": c, "stop-opacity": a === undefined ? 1 : a}, g)); return `url(#${id})`; }

const q9A = (a, b) => Object.assign({stroke: INK, "stroke-width": 6, "stroke-linejoin": "round", "stroke-linecap": "round"}, a, b || {});
const Q9K = "#17171f";
const q9T = (p, x, y, s, fs = 40, fill = "#fff", o = {}) => tx(p, Object.assign({x, y, "text-anchor": "middle", "font-size": fs, "font-weight": 700, fill, class: fill === INK ? "" : "out", "stroke-width": fs * .2}, o), s);

/* ---- an Aedes mosquito, side view, facing right, about 370 long; the feet stand on y = 120. o.female: thin antennae (a male has
   bushy ones and long palps beside the proboscis). M.fly(k): 1 = wings a blur and legs trailing. M.wol = Wolbachia inside (off). */
function q9Moz(p, o = {}) { const M = el("g", {}, p), fem = !!o.female || !!o.plain, K = o.plain ? "#6b4f36" : Q9K;   // EP16: o.plain = a Culex mosquito (plain brown, no white markings)
  const leg = (pts, far) => { const d = "M" + pts.map(q => q.join(" ")).join(" L"), g = el("g", {}, M.legs);
    el("path", {d, fill: "none", stroke: far ? "#3a3a52" : K, "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round"}, g);
    if (!o.plain) el("path", {d, fill: "none", stroke: "#fff", "stroke-width": 9, "stroke-dasharray": "9 19", "stroke-dashoffset": -12}, g); return g; };
  M.legs = el("g", {}, M);
  leg([[52, 4], [104, 50], [124, 120]], 1); leg([[30, 8], [18, 66], [10, 120]], 1); leg([[6, 6], [-50, 54], [-112, 120]], 1);
  // wings: at rest (folded back over the body) and in flight (a blur)
  M.wf = el("g", {opacity: 0}, M); [[-32, -128, 66], [-58, -96, 40], [-74, -58, 16]].forEach(([x, y, r], i) => el("ellipse", {cx: x, cy: y, rx: 104, ry: 26, fill: "#e8f7ff", opacity: i === 1 ? .6 : .32, stroke: "#9fc6dc", "stroke-width": 3, transform: `rotate(${r} ${x} ${y})`}, M.wf));
  el("path", q9A({d: "M-8 -24 Q-92 -36 -180 -2 Q-190 8 -178 14 Q-92 32 -8 22 Z", fill: K, "stroke-width": 5}), M);
  if (!o.plain) [-40, -68, -96, -124, -150].forEach((x, i) => { const h = 23 - i * 3.3; el("line", {x1: x, y1: -h, x2: x - 3, y2: h + 1, stroke: "#fff", "stroke-width": 9, "stroke-linecap": "round"}, M); });
  M.wol = el("g", {opacity: 0}, M); el("ellipse", {cx: -86, cy: 0, rx: 96, ry: 44, fill: "#c77dff", filter: "url(#blur)", opacity: .9}, M.wol);
  [[-34, -4], [-62, 8], [-88, -6], [-112, 6], [-138, 0], [-54, -10]].forEach(([x, y]) => el("circle", {cx: x, cy: y, r: 8, fill: "#c77dff", stroke: "#fff", "stroke-width": 3}, M.wol));
  el("ellipse", q9A({cx: 24, cy: -14, rx: 52, ry: 42, fill: K, "stroke-width": 5}), M);
  if (!o.plain) { el("path", {d: "M-6 -36 Q24 -56 54 -36 M2 -12 Q24 -26 48 -12", fill: "none", stroke: "#fff", "stroke-width": 7, "stroke-linecap": "round"}, M);
  [[6, 10], [30, 14], [52, 6]].forEach(([x, y]) => el("circle", {cx: x, cy: y, r: 6, fill: "#fff"}, M)); }
  M.wr = el("ellipse", {cx: -74, cy: -40, rx: 112, ry: 22, fill: "#e8f7ff", opacity: .62, stroke: INK, "stroke-width": 3, transform: "rotate(-7 -74 -40)"}, M);
  leg([[40, 8], [92, 52], [112, 120]], 0); leg([[18, 12], [2, 68], [-8, 120]], 0); leg([[-6, 10], [-64, 58], [-130, 120]], 0);
  // head: proboscis, palps (long in a male), antennae, eye
  el("line", {x1: 102, y1: 4, x2: fem ? 184 : 176, y2: fem ? 58 : 52, stroke: K, "stroke-width": 7, "stroke-linecap": "round"}, M);
  if (!fem) { el("line", {x1: 104, y1: -4, x2: 178, y2: 34, stroke: K, "stroke-width": 6, "stroke-linecap": "round"}, M); el("line", {x1: 104, y1: -4, x2: 178, y2: 34, stroke: "#fff", "stroke-width": 6, "stroke-dasharray": "7 16", "stroke-dashoffset": -10}, M); }
  M.ant = el("g", {}, M);
  [[172, -78], [186, -40]].forEach(([ex, ey]) => { const bx = 98, by = -24, dx = ex - bx, dy = ey - by, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
    el("line", {x1: bx, y1: by, x2: ex, y2: ey, stroke: K, "stroke-width": fem ? 4 : 5, "stroke-linecap": "round"}, M.ant);
    const n = fem ? 4 : 11; for (let i = 1; i <= n; i++) { const k = i / (n + .6), x = bx + dx * k, y = by + dy * k, h = fem ? 7 : 26 * (1 - .55 * k);
      el("path", {d: `M${x + nx * h - dx / L * h * .5} ${y + ny * h - dy / L * h * .5} L${x} ${y} L${x - nx * h - dx / L * h * .5} ${y - ny * h - dy / L * h * .5}`, fill: "none", stroke: K, "stroke-width": fem ? 2.5 : 3.2, "stroke-linecap": "round"}, M.ant); } });
  el("circle", q9A({cx: 86, cy: -6, r: 25, fill: K, "stroke-width": 5}), M);
  el("circle", {cx: 94, cy: -10, r: 13, fill: "#fff"}, M); el("circle", {cx: 98, cy: -9, r: 7, fill: INK}, M); el("circle", {cx: 100, cy: -12, r: 2.4, fill: "#fff"}, M);
  M.fly = k => { op(M.wr, .62 * (1 - k)); op(M.wf, k); tf(M.legs, `rotate(${16 * k} 20 0)`); };
  return M; }
// a mosquito flying away from us (seen from behind), about 110 wide: for the swarm we fly out with
function q9Back(p) { const g = el("g", {}, p);
  [-1, 1].forEach(s => [14, 30].forEach(a => el("ellipse", {cx: s * 52, cy: -22, rx: 50, ry: 13, fill: "#e8f7ff", opacity: .45, stroke: "#9fc6dc", "stroke-width": 2, transform: `rotate(${-s * a} ${s * 8} -18)`}, g)));
  [[-26, 40], [-10, 54], [10, 54], [26, 40]].forEach(([x, y]) => { el("line", {x1: x * .3, y1: 0, x2: x, y2: y, stroke: Q9K, "stroke-width": 5, "stroke-linecap": "round"}, g); el("line", {x1: x * .3, y1: 0, x2: x, y2: y, stroke: "#fff", "stroke-width": 5, "stroke-dasharray": "6 10", "stroke-dashoffset": -6}, g); });
  el("circle", {cx: 0, cy: -20, r: 16, fill: Q9K, stroke: INK, "stroke-width": 4}, g); el("ellipse", {cx: 0, cy: 6, rx: 12, ry: 24, fill: Q9K, stroke: INK, "stroke-width": 4}, g);
  [-4, 6, 16].forEach(y => el("line", {x1: -9, y1: y, x2: 9, y2: y, stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round"}, g)); return g; }

/* ---- the three stages that live in water. The water surface is y = 0 for the larva and the pupa. */
function q9Egg(p, k = 1) { const g = el("g", {}, p); el("ellipse", {rx: 19 * k, ry: 7.5 * k, fill: "#111118", stroke: "#aab4c8", "stroke-width": 2.5}, g); el("path", {d: `M${-10 * k} ${-2.5 * k} Q0 ${-5.5 * k} ${9 * k} ${-3 * k}`, fill: "none", stroke: "#fff", "stroke-width": 2.5 * k, "stroke-linecap": "round", opacity: .7}, g); return g; }
// the larva (a "wriggler") hangs head down from the surface; its breathing tube touches the surface at (0, 0). L.run(ph) wriggles it.
function q9Larva(p, k = 1) { const L = el("g", {}, p), C = "#b89068"; L.seg = [];
  L.tube = el("line", {stroke: INK, "stroke-width": 13 * k, "stroke-linecap": "round"}, L); L.tube2 = el("line", {stroke: "#8a6a4a", "stroke-width": 7 * k, "stroke-linecap": "round"}, L);
  L.hair = el("path", {fill: "none", stroke: INK, "stroke-width": 2.5 * k, "stroke-linecap": "round"}, L);
  for (let i = 0; i < 9; i++) L.seg.push(el("circle", {r: (i === 7 ? 19 : i === 8 ? 15 : 10 + i * .5) * k, fill: i === 8 ? "#6b4a2e" : i === 7 ? "#a37a52" : C, stroke: INK, "stroke-width": 4 * k}, L));
  L.eye = el("circle", {r: 3.2 * k, fill: INK}, L);
  L.run = ph => { let x = 26 * k, y = 34 * k, a = 62 * Math.PI / 180; set(L.tube, "x1", 0); set(L.tube, "y1", 2 * k); set(L.tube, "x2", x); set(L.tube, "y2", y); ["x1", "y1", "x2", "y2"].forEach(q => set(L.tube2, q, L.tube.getAttribute(q)));
    let d = ""; L.seg.forEach((c, i) => { set(c, "cx", x); set(c, "cy", y); if (i > 0 && i < 7) d += `M${x - 16 * k} ${y - 9 * k} L${x + 14 * k} ${y + 9 * k} `; if (i === 8) { set(L.eye, "cx", x + 5 * k); set(L.eye, "cy", y + 5 * k); }
      a += .2 * Math.sin(ph - i * .75); const st = (i >= 6 ? 21 : 15) * k; x += Math.cos(a) * st; y += Math.sin(a) * st; }); set(L.hair, "d", d); };
  L.run(0); return L; }
// the pupa: comma-shaped, floats just under the surface and breathes through two little trumpets
function q9Pupa(p, k = 1) { const g = el("g", {transform: `scale(${k})`}, p), C = "#7a5a3c";
  [[-14, -4], [10, -4]].forEach(([x, y]) => { el("line", {x1: x, y1: 26, x2: x + (x < 0 ? -4 : 4), y2: y + 4, stroke: INK, "stroke-width": 11, "stroke-linecap": "round"}, g); el("line", {x1: x, y1: 26, x2: x + (x < 0 ? -4 : 4), y2: y + 4, stroke: "#b89068", "stroke-width": 5, "stroke-linecap": "round"}, g); });
  el("path", q9A({d: "M22 62 Q62 96 40 132 Q26 152 4 140", fill: "none", stroke: INK, "stroke-width": 24}), g); el("path", {d: "M22 62 Q62 96 40 132 Q26 152 4 140", fill: "none", stroke: "#a37a52", "stroke-width": 15, "stroke-linecap": "round"}, g);
  [[46, 92], [44, 116], [28, 138]].forEach(([x, y]) => el("line", {x1: x - 9, y1: y - 3, x2: x + 9, y2: y + 3, stroke: INK, "stroke-width": 2.5}, g));
  el("ellipse", q9A({cx: 0, cy: 50, rx: 40, ry: 34, fill: C, "stroke-width": 5}), g); el("circle", {cx: -16, cy: 54, r: 6, fill: INK}, g);
  el("path", {d: "M-22 34 Q0 22 24 36", fill: "none", stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round", opacity: .35}, g); return g; }

/* ---- a flower pot standing on its plate, seen a little from above; the plate's middle is (0, 0); about 300 wide, 430 tall.
   g.water = the water in the plate (set its opacity to empty it). */
function q9Pot(p, o = {}) { const g = el("g", {}, p);
  el("ellipse", {cx: 0, cy: 14, rx: 168, ry: 30, fill: INK, opacity: .16}, g);
  el("ellipse", q9A({cx: 0, cy: 0, rx: 150, ry: 34, fill: "#c9764a"})); el("path", q9A({d: "M-150 -2 A150 34 0 0 0 150 -2 L142 16 A142 30 0 0 1 -142 16 Z", fill: "#b5633b"}), g);
  el("ellipse", q9A({cx: 0, cy: -4, rx: 150, ry: 32, fill: "#d98a5f"}), g);
  g.water = el("ellipse", {cx: 0, cy: -2, rx: 130, ry: 25, fill: "#7fd4ff", stroke: "#3a86ff", "stroke-width": 4}, g);
  g.shine = el("path", {d: "M-104 2 Q-60 16 -10 18", fill: "none", stroke: "#fff", "stroke-width": 6, "stroke-linecap": "round", opacity: .8}, g);
  g.pot = el("g", {}, g);
  el("path", q9A({d: "M-86 -6 A86 16 0 0 0 86 -6 L112 -168 H-112 Z", fill: "#d2693c"}), g.pot); el("rect", q9A({x: -126, y: -206, width: 252, height: 44, rx: 12, fill: "#e07a4a"}), g.pot);
  el("path", {d: "M-72 -150 L-58 -30", stroke: "#fff", "stroke-width": 9, "stroke-linecap": "round", opacity: .25}, g.pot);
  if (o.plant !== false) { const pl = el("g", {}, g.pot); el("ellipse", {cx: 0, cy: -204, rx: 112, ry: 14, fill: "#5b3a22"}, pl);
    [[-70, -286, -50], [70, -290, 50], [-34, -330, -22], [38, -334, 24], [0, -360, 0], [-96, -244, -76], [96, -246, 76]].forEach(([x, y, r], i) => el("path", q9A({d: "M0 0 Q-34 -50 0 -104 Q34 -50 0 0 Z", fill: i % 2 ? "#2f9e5b" : "#46b874", "stroke-width": 5, transform: `translate(${x * .35} -204) rotate(${r})`}), pl));
    [[-58, -300], [52, -310], [0, -344]].forEach(([x, y]) => { for (let i = 0; i < 5; i++) el("circle", {cx: x + 15 * Math.cos(i * 1.257), cy: y + 15 * Math.sin(i * 1.257), r: 12, fill: "#ff7aa8", stroke: INK, "stroke-width": 3}, pl); el("circle", {cx: x, cy: y, r: 9, fill: "#ffe14d", stroke: INK, "stroke-width": 3}, pl); }); }
  return g; }
/* ---- the plate cut open, close up: plate wall left and right, the pot's base standing in it, water with its surface at y = -105
   (plate floor y = 0). g.wat = the water group (things that live in the water go in here, drawn in front of the water). */
function q9PlateCut(p) { const g = el("g", {}, p), W = 640;
  el("path", q9A({d: `M-250 -18 L-330 -760 H330 L250 -18 Z`, fill: "#d2693c"}), g); el("path", {d: "M-286 -700 L-222 -60", stroke: "#fff", "stroke-width": 16, "stroke-linecap": "round", opacity: .2}, g);
  g.wat = el("g", {}, g); el("path", {d: `M${-W + 34} -105 H-262 L-250 -18 H${-W + 60} Z M262 -105 H${W - 34} L${W - 60} -18 H250 Z`, fill: "#7fd4ff"}, g.wat);
  el("path", {d: `M${-W + 34} -105 H-262 M262 -105 H${W - 34}`, stroke: "#3a86ff", "stroke-width": 7, "stroke-linecap": "round"}, g.wat);
  el("path", {d: `M${-W + 60} -92 h120 M330 -92 h150`, stroke: "#fff", "stroke-width": 6, "stroke-linecap": "round", opacity: .7}, g.wat);
  el("path", q9A({d: `M${-W} -190 L${-W + 60} 0 H${W - 60} L${W} -190 L${W - 44} -190 L${W - 84} -30 H${-W + 84} L${-W + 44} -190 Z`, fill: "#c9764a", "stroke-width": 7}), g);
  return g; }

/* ---- an HDB slab block seen from the front: the ground is y = 0 and the block is centred on x = 0. Common corridors with doors
   and windows behind a parapet on every floor, the void deck underneath. o.fl floors, o.un units, o.col the block's colour band. */
function q9Block(p, o = {}) { const g = el("g", {}, p), fl = o.fl || 10, un = o.un || 8, UW = 124, FH = 84, VD = 124, W = un * UW, col = o.col || "#f77f00", top = -VD - fl * FH;
  el("rect", q9A({x: -W / 2 - 16, y: top - 20, width: W + 32, height: 24, fill: "#e9dfc8", "stroke-width": 5}), g);
  el("rect", q9A({x: -W / 2 + 180, y: top - 74, width: 150, height: 56, rx: 6, fill: "#cfd6dd", "stroke-width": 5}), g);          // water tank
  el("rect", q9A({x: -W / 2, y: top, width: W, height: fl * FH + VD, fill: "#fbf4e2"}), g);
  el("rect", {x: -W / 2 + 3, y: -VD, width: W - 6, height: VD, fill: "#a9a08c"}, g); el("rect", {x: -W / 2 + 3, y: -22, width: W - 6, height: 22, fill: "#cfc7b4"}, g);
  seed = o.sd || 17; const DC = ["#8d5b3a", "#2a9d8f", "#3a86ff", "#c1121f", "#6d597a"];
  for (let f = 0; f < fl; f++) { const y = -VD - (f + 1) * FH;
    el("rect", {x: -W / 2 + 3, y: y + 8, width: W - 6, height: FH - 8, fill: "#d8cdb2"}, g);
    for (let u = 0; u < un; u++) { const x = -W / 2 + u * UW; el("rect", {x: x + 20, y: y + 20, width: 30, height: FH - 20, fill: DC[Math.floor(rnd() * 5)], stroke: INK, "stroke-width": 3}, g);
      el("rect", {x: x + 64, y: y + 22, width: 44, height: 24, fill: rnd() < .5 ? "#9bd0e8" : "#bfe6ff", stroke: INK, "stroke-width": 3}, g); }
    el("rect", {x: -W / 2, y: y + FH * .56, width: W, height: FH * .44, fill: "#fffaf0", stroke: INK, "stroke-width": 4}, g);
    el("rect", {x: -W / 2 + 2, y: y + FH * .56 + 12, width: W - 4, height: 10, fill: col}, g); }
  for (let u = 0; u <= un; u++) el("rect", {x: -W / 2 + u * UW - 7, y: top, width: 14, height: fl * FH, fill: "#fbf4e2", stroke: INK, "stroke-width": 3}, g);
  for (let u = 0; u <= un; u += 2) el("rect", q9A({x: -W / 2 + u * UW - 15, y: -VD, width: 30, height: VD, fill: "#efe6cf", "stroke-width": 4}), g);
  el("rect", q9A({x: -W / 2 - 4, y: top, width: 92, height: fl * FH, fill: col, "stroke-width": 5}), g);
  tx(g, {x: -W / 2 + 42, y: top + 96, "text-anchor": "middle", "font-size": 54, "font-weight": 700, fill: "#fff"}, o.num || "909");
  el("rect", q9A({x: -W / 2 + 290, y: -52, width: 150, height: 14, rx: 5, fill: "#8d99ae", "stroke-width": 4}), g); [300, 420].forEach(x => el("rect", {x: -W / 2 + x, y: -40, width: 10, height: 40, fill: INK}, g));   // a void-deck table
  g.W = W; g.top = top; return g; }
// the estate: sky, far blocks, grass, a path, trees, and one block in front (g.block). The ground line is y = 800.
function q9Estate(p, o = {}) { const g = el("g", {}, p);
  fullRect(g, q9grad("linearGradient", {x1: 0, y1: 0, x2: 0, y2: 1}, o.dawn ? [[0, "#5a6bb0"], [.4, "#f4a9a0"], [.72, "#ffe2a8"]] : [[0, "#58b4ee"], [.75, "#dff4ff"]]));
  [[-120, 560, 300], [230, 470, 260], [1270, 520, 300], [1590, 450, 260]].forEach(([x, h, w]) => { el("rect", {x, y: 800 - h, width: w, height: h, fill: o.dawn ? "#c9a5b4" : "#bcdff2"}, g);
    for (let r = 0; r < h / 46 - 1; r++) el("rect", {x: x + 12, y: 800 - h + 20 + r * 46, width: w - 24, height: 12, fill: "#fff", opacity: .35}, g); });
  el("rect", {x: -170, y: 800, width: 1960, height: 240, fill: "#8fce7e"}, g); el("path", {d: "M-170 870 H1790 V940 H-170 Z", fill: "#e8dcc4"}, g); el("line", {x1: -170, y1: 800, x2: 1790, y2: 800, stroke: INK, "stroke-width": 5}, g);
  g.block = q9Block(g, o); tf(g.block, `translate(${o.x === undefined ? 810 : o.x} 800) scale(${o.k || .78})`);
  (o.trees || [[80, 1.1], [1560, 1.2]]).forEach(([x, k]) => { const t = el("g", {transform: `translate(${x} 806) scale(${k})`}, g); el("rect", q9A({x: -13, y: -150, width: 26, height: 150, fill: "#8a6548", "stroke-width": 5}), t);
    [[0, -230, 110], [-70, -170, 74], [70, -176, 78]].forEach(([cx, cy, r]) => el("circle", q9A({cx, cy, r, fill: "#3f9a5f", "stroke-width": 5}), t)); });
  return g; }

/* ---- one HDB corridor seen from outside the block, close up (full screen): the floor slab above, flats' doors and windows,
   columns, the parapet in front. Corridor floor y = 862; ceiling y = 160; parapet top y = 582. */
function q9Corridor(p) { const g = el("g", {}, p);
  el("rect", {x: -170, y: -80, width: 1960, height: 1120, fill: "#e6dcc2"}, g);
  el("rect", {x: -170, y: 160, width: 1960, height: 702, fill: "#f3ead2"}, g); el("rect", {x: -170, y: 160, width: 1960, height: 70, fill: INK, opacity: .1}, g);
  [[90, "#2a9d8f", "#07-117"], [730, "#8d5b3a", "#07-119"], [1370, "#3a86ff", "#07-121"]].forEach(([x, c, n]) => {
    el("rect", q9A({x, y: 250, width: 200, height: 620, fill: c})); el("rect", q9A({x, y: 250, width: 200, height: 620, fill: c}), g);
    for (let i = 1; i < 6; i++) el("line", {x1: x + i * 33.3, y1: 254, x2: x + i * 33.3, y2: 866, stroke: INK, "stroke-width": 4, opacity: .55}, g);        // the gate
    el("rect", q9A({x: x + 226, y: 262, width: 124, height: 52, rx: 8, fill: "#fff", "stroke-width": 4}), g); tx(g, {x: x + 288, y: 300, "text-anchor": "middle", "font-size": 30, "font-weight": 700, fill: INK}, n);
    el("rect", q9A({x: x + 250, y: 350, width: 250, height: 190, fill: "#9bd0e8"}), g); for (let i = 1; i < 6; i++) el("line", {x1: x + 250, y1: 350 + i * 31.6, x2: x + 500, y2: 350 + i * 31.6, stroke: INK, "stroke-width": 4}, g); });
  g.mid = el("g", {}, g);                                                       // things standing in the corridor go here (behind the parapet)
  g.front = el("g", {}, g);
  el("rect", q9A({x: -180, y: 582, width: 1980, height: 300, fill: "#fffaf0"}), g.front); el("rect", {x: -180, y: 640, width: 1980, height: 34, fill: "#f77f00"}, g.front);
  el("rect", q9A({x: -180, y: 566, width: 1980, height: 26, rx: 6, fill: "#e9dfc8", "stroke-width": 5}), g.front);
  [600, 1240].forEach(x => el("rect", q9A({x, y: 160, width: 64, height: 720, fill: "#fbf4e2"}), g.front));
  el("rect", q9A({x: -180, y: 96, width: 1980, height: 70, fill: "#d9cfb6"}), g.front); el("rect", q9A({x: -180, y: 876, width: 1980, height: 70, fill: "#d9cfb6"}), g.front);
  el("rect", {x: -180, y: 946, width: 1980, height: 100, fill: "#b9ae94"}, g.front); el("rect", {x: -180, y: -80, width: 1980, height: 176, fill: "#fffaf0", stroke: INK, "stroke-width": 6}, g.front); el("rect", {x: -180, y: -22, width: 1980, height: 34, fill: "#f77f00"}, g.front);
  return g; }
/* ---- the release device: a small box on the corridor wall; D.lid swings up (D.open(k)); about 150 wide, 190 tall, centred */
function q9Device(p) { const D = el("g", {}, p);
  el("rect", q9A({x: -70, y: -80, width: 140, height: 176, rx: 14, fill: "#f8f9fa"}), D); el("rect", {x: -67, y: 20, width: 134, height: 46, fill: "#2a9d8f"}, D);
  tx(D, {x: 0, y: 40, "text-anchor": "middle", "font-size": 17, "font-weight": 700, fill: "#fff"}, "PROJECT"); tx(D, {x: 0, y: 59, "text-anchor": "middle", "font-size": 17, "font-weight": 700, fill: "#fff"}, "WOLBACHIA");
  D.hole = el("rect", {x: -52, y: -66, width: 104, height: 72, rx: 8, fill: "#2b2f45", stroke: INK, "stroke-width": 4}, D);
  D.lid = el("g", {}, D); el("rect", q9A({x: -58, y: 0, width: 116, height: 80, rx: 8, fill: "#dee2e6", "stroke-width": 5}), D.lid); el("circle", {cx: 0, cy: 62, r: 7, fill: INK}, D.lid);
  D.open = k => tf(D.lid, `translate(0 -70) scale(1 ${1 - 1.9 * k})`); D.open(0); return D; }
/* ---- an NEA officer, front view, feet at (0, 0), about 560 tall: polo shirt, vest marked NEA, cap, clipboard */
function q9Officer(p) { const g = el("g", {}, p), SK = "#e0ac69";
  el("rect", q9A({x: -62, y: -250, width: 56, height: 232, rx: 14, fill: "#1d3557"}), g); el("rect", q9A({x: 6, y: -250, width: 56, height: 232, rx: 14, fill: "#1d3557"}), g);
  [-66, 4].forEach(x => el("rect", q9A({x, y: -26, width: 66, height: 28, rx: 12, fill: "#33334f"}), g));
  g.armL = el("g", {transform: "translate(-76 -398)"}, g); el("rect", q9A({x: -18, y: 0, width: 36, height: 150, rx: 16, fill: SK}), g.armL); el("rect", q9A({x: -22, y: -8, width: 44, height: 74, rx: 16, fill: "#fff"}), g.armL);
  el("rect", q9A({x: -84, y: -420, width: 168, height: 190, rx: 30, fill: "#fff"}), g);
  el("path", q9A({d: "M-84 -400 Q-84 -420 -60 -420 H-26 L-10 -330 V-236 H-84 Z M84 -400 Q84 -420 60 -420 H26 L10 -330 V-236 H84 Z", fill: "#b5e48c"}), g);
  el("rect", {x: -76, y: -300, width: 58, height: 12, fill: "#fff"}, g); el("rect", {x: 18, y: -300, width: 58, height: 12, fill: "#fff"}, g);
  tx(g, {x: 47, y: -330, "text-anchor": "middle", "font-size": 30, "font-weight": 700, fill: INK}, "NEA");
  el("rect", q9A({x: -20, y: -446, width: 40, height: 36, fill: SK, "stroke-width": 5}), g);
  el("circle", q9A({cx: 0, cy: -500, r: 70, fill: SK}), g);
  el("path", q9A({d: "M-72 -516 Q-70 -584 0 -584 Q70 -584 72 -516 Z", fill: "#1d3557"}), g); el("path", q9A({d: "M-80 -518 H96 Q104 -506 92 -500 H-80 Z", fill: "#1d3557"}), g);
  [-26, 26].forEach(x => { el("ellipse", {cx: x, cy: -486, rx: 9, ry: 12, fill: INK}, g); el("circle", {cx: x + 3, cy: -490, r: 3.4, fill: "#fff"}, g); });
  el("path", {d: "M-22 -458 Q0 -440 22 -458", fill: "none", stroke: INK, "stroke-width": 5.5, "stroke-linecap": "round"}, g);
  g.armR = el("g", {transform: "translate(76 -398)"}, g); el("rect", q9A({x: -18, y: 0, width: 36, height: 150, rx: 16, fill: SK}), g.armR); el("rect", q9A({x: -22, y: -8, width: 44, height: 74, rx: 16, fill: "#fff"}), g.armR);
  g.clip = el("g", {transform: "translate(-104 -300) rotate(-8)"}, g); el("rect", q9A({x: -50, y: -66, width: 100, height: 132, rx: 8, fill: "#bc8a5f"}), g.clip); el("rect", {x: -40, y: -50, width: 80, height: 106, fill: "#fff", stroke: INK, "stroke-width": 3}, g.clip);
  [-30, -10, 10, 30].forEach(y => el("line", {x1: -30, y1: y, x2: 30, y2: y, stroke: "#8d99ae", "stroke-width": 4}, g.clip)); el("rect", {x: -18, y: -76, width: 36, height: 18, rx: 5, fill: "#8d99ae", stroke: INK, "stroke-width": 3}, g.clip);
  return g; }
// a white disc (radius 120) with a picture inside, for diagrams. kind: "eggs", "larva", "pupa", "adultF", "adultM"; the first
// three show water. g.pic holds the drawing; g.larva is the larva (call g.larva.run(ph)).
function q9Disc(p, kind, ring = INK) { const g = el("g", {}, p), id = "q9c" + (q9Disc.n = (q9Disc.n || 0) + 1); const cp = el("clipPath", {id}, q9defs()); el("circle", {r: 116}, cp);
  el("circle", {r: 120, fill: "#fff", stroke: ring, "stroke-width": 8}, g); const q = g.pic = el("g", {"clip-path": `url(#${id})`}, g);
  if (kind === "eggs" || kind === "larva" || kind === "pupa") { el("rect", {x: -130, y: -130, width: 260, height: 260, fill: "#eaf7ff"}, q); el("rect", {x: -130, y: -42, width: 260, height: 180, fill: "#7fd4ff"}, q); el("line", {x1: -130, y1: -42, x2: 130, y2: -42, stroke: "#3a86ff", "stroke-width": 6}, q); }
  if (kind === "eggs") { el("path", q9A({d: "M84 -130 L104 130 H140 V-130 Z", fill: "#d98a5f", "stroke-width": 5}), q); [[74, -62, -80], [70, -92, -80]].forEach(([x, y, r]) => tf(q9Egg(q, 1.7), `translate(${x} ${y}) rotate(${r})`)); [[26, -46, 4], [-26, -45, -8], [-78, -46, 6]].forEach(([x, y, r]) => tf(q9Egg(q, 1.7), `translate(${x} ${y}) rotate(${r})`)); }
  if (kind === "larva") { g.larva = q9Larva(q, 1.05); tf(g.larva, "translate(-58 -42)"); }
  if (kind === "pupa") tf(q9Pupa(q, .95), "translate(-6 -42)");
  if (kind === "adultF" || kind === "adultM") { el("rect", {x: -130, y: -130, width: 260, height: 260, fill: "#fff8e1"}, q); g.moz = q9Moz(q, {female: kind === "adultF"}); tf(g.moz, "translate(-2 -6) scale(.56)"); }
  el("circle", {r: 120, fill: "none", stroke: ring, "stroke-width": 8}, g); return g; }
// narrated scenes after the first key word: the picture fills the screen left of the key-word shelf
const q9W = s => el("g", {transform: "translate(650 432) scale(1.12) translate(-600 -450)"}, s.stage);
// a red "no" cross and a green tick
const q9X = (p, r = 60) => { const g = el("g", {}, p); [[-1, 1], [1, 1]].forEach(([a]) => { el("line", {x1: -r * a, y1: -r, x2: r * a, y2: r, stroke: INK, "stroke-width": r * .52, "stroke-linecap": "round"}, g); }); [[-1], [1]].forEach(([a]) => el("line", {x1: -r * a, y1: -r, x2: r * a, y2: r, stroke: "#e63946", "stroke-width": r * .32, "stroke-linecap": "round"}, g)); return g; };
const q9Tick = (p, r = 60) => { const g = el("g", {}, p), d = `M${-r} ${r * .1} L${-r * .3} ${r * .8} L${r} ${-r * .8}`; el("path", {d, fill: "none", stroke: INK, "stroke-width": r * .52, "stroke-linecap": "round", "stroke-linejoin": "round"}, g); el("path", {d, fill: "none", stroke: "#06d6a0", "stroke-width": r * .32, "stroke-linecap": "round", "stroke-linejoin": "round"}, g); return g; };

// ============================================================ NARRATED SCENES ============================================================
