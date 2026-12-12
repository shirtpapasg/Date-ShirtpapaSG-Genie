/* ep24/kit24.js: EP24's own drawings ("Nuclear waste still has most of its energy?! Can we use it again?"). Load after ep24/lib24.js.
   Rule 9 (true to the science and the world): a fuel pellet is a dark grey ceramic cylinder about the size of a pencil eraser; rods are tall
   metal tubes with pellets stacked inside; USED fuel looks like the same solid metal rods (no glow, no goo, ever); the pool is plain deep blue
   water with the rods at the bottom; dry casks are tall steel-and-concrete cylinders on a concrete pad. Atoms (an EXTRA idea) are drawn as
   cores of red and blue balls; a free neutron is a small grey ball. The power station is generic (not a real plant).
   Rule 3 (gentle): no hazard symbol, no green glow, no flash or strobe, no explosion, bomb or accident; workers wear ordinary protective work
   clothes and stand well back with hand-held meters; plutonium is only ever a locked vault door and a guard's cap. No logos, no flags.
   Every frame depends only on t. */

// where each scene sits in a Short (1080 x 1920): the scene point (cx, cy) goes to the box centre at scale k
Object.assign(xFIT, {povDive: [810, 470, .95], povRod: [810, 470, .9], povAtom: [810, 470, .95], povSplit: [810, 470, .9], povPlant: [810, 470, .62],
  povUsed: [810, 470, .78], povChoice: [810, 500, .78], worldFR: [810, 440, .8], worldIN: [810, 470, .78], problems: [810, 470, .8], scale: [810, 470, .72],
  watchS: [810, 480, .9], subx: [810, 330, .74], povPool: [810, 470, .85], povCask: [810, 470, .8]});

const PEL = "#4a4e57", PEL2 = "#6c717c", PEL3 = "#2f3238", MET = "#ced4da", MET2 = "#8d99ae", HEAT = "#ff9f1c", POOL = "#0a6fa8", CON = "#c9c5bb", CON2 = "#a8a397";
const nG = (p, a) => el("g", a || {}, p);

/* a fuel pellet (side view): a dark grey ceramic cylinder, w wide; o.you adds the yellow "you" outline */
function nPellet(p, w = 100, o = {}) { const g = nG(p), h = w * 1.15, ry = w * .17;
  if (o.you) { g.you = el("rect", {x: -w / 2 - 14, y: -h / 2 - ry - 14, width: w + 28, height: h + 2 * ry + 28, rx: w * .3, fill: "none", stroke: xYou, "stroke-width": Math.max(6, w * .09)}, g); }
  el("path", xA({d: `M${-w / 2} ${-h / 2} V${h / 2} A${w / 2} ${ry} 0 0 0 ${w / 2} ${h / 2} V${-h / 2} Z`, fill: xGrad([[0, PEL3], [.35, PEL2], [.7, PEL], [1, PEL3]], "linearGradient", {x1: 0, y1: 0, x2: 1, y2: 0}), "stroke-width": Math.max(3, w * .05)}), g);
  el("ellipse", xA({cx: 0, cy: -h / 2, rx: w / 2, ry, fill: "#80858f", "stroke-width": Math.max(3, w * .05)}), g);
  el("path", {d: `M${-w * .32} ${-h * .3} V${h * .38}`, stroke: "#fff", "stroke-width": w * .05, opacity: .25, "stroke-linecap": "round"}, g);
  g.h = h + 2 * ry; return g; }

/* a fuel rod: a vertical metal tube L long and w wide, centred on (0, 0); o.cut = [ya, yb] opens a window where the stacked pellets show */
function nRod(p, L = 600, w = 70, o = {}) { const g = nG(p);
  el("rect", xA({x: -w / 2, y: -L / 2, width: w, height: L, rx: w / 2, fill: xGrad([[0, "#8d99ae"], [.3, "#f1f3f5"], [.6, "#ced4da"], [1, "#6c757d"]], "linearGradient", {x1: 0, y1: 0, x2: 1, y2: 0}), "stroke-width": Math.max(3, w * .08)}), g);
  if (o.cut) { const [a, b] = o.cut, W2 = w * .72; el("rect", {x: -W2 / 2, y: a, width: W2, height: b - a, rx: 6, fill: "#343a40"}, g);
    for (let y = a + 4; y < b - 4; y += W2 * .95) { const q = nPellet(g, W2 * .82); tf(q, `translate(0 ${y + W2 * .5}) scale(1 .78)`); } }
  return g; }

/* a used AA battery (no brand): a cylinder lying on its side, about 220 long */
function nBattery(p, s = 1) { const g = nG(p, {}), i = nG(g, {transform: `scale(${s})`});
  el("rect", xA({x: -110, y: -36, width: 220, height: 72, rx: 14, fill: "#2a9d8f"}), i); el("rect", {x: -104, y: -30, width: 70, height: 60, rx: 8, fill: "#e9ecef"}, i);
  el("rect", xA({x: 110, y: -16, width: 18, height: 32, rx: 5, fill: "#adb5bd", "stroke-width": 4}), i); xT(i, 40, 14, "AA", 38, "#fff", {"stroke-width": 0, class: ""});
  return g; }

/* the battery-and-bulb recycling bin (generic: no logo), about 300 wide, its base at (0, 0); g.slot is where a battery goes in */
function nBin(p) { const g = nG(p);
  el("rect", xA({x: -150, y: -470, width: 300, height: 470, rx: 18, fill: "#43aa8b", "stroke-width": 7}), g);
  el("rect", xA({x: -160, y: -500, width: 320, height: 50, rx: 14, fill: "#2d6a4f", "stroke-width": 7}), g);
  el("rect", {x: -70, y: -486, width: 140, height: 20, rx: 10, fill: INK}, g);
  el("rect", xA({x: -122, y: -420, width: 244, height: 170, rx: 14, fill: "#fff", "stroke-width": 5}), g);
  xT(g, 0, -378, "BATTERIES", 40, "#2d6a4f", {class: ""}); xT(g, 0, -336, "& BULBS", 40, "#2d6a4f", {class: ""});
  const b = nBattery(g, .42); tf(b, "translate(-48 -290)"); const bulb = nG(g, {transform: "translate(58 -290)"});
  el("circle", xA({r: 24, cy: -6, fill: "#ffe066", "stroke-width": 4}), bulb); el("rect", xA({x: -11, y: 14, width: 22, height: 16, rx: 3, fill: "#adb5bd", "stroke-width": 4}), bulb);
  el("path", {d: "M-120 -200 H120 M-120 -120 H120", stroke: "#2d6a4f", "stroke-width": 6, opacity: .4}, g);
  g.slot = [0, -476]; return g; }

/* a neighbourhood supermarket entrance (generic sign, no real chain): the floor line at y = 880 */
function nShop(p, o = {}) { const g = nG(p); xBg(g, xGrad([[0, "#f8f9fa"], [1, "#e9ecef"]]));
  el("rect", xA({x: -200, y: -80, width: 2100, height: 200, fill: "#e76f51", "stroke-width": 7}), g); xT(g, 810, 60, "SUPERMARKET", 96, "#fff", {"stroke-width": 16, "letter-spacing": 10});
  // the glass doors with the shelves behind
  el("rect", xA({x: 120, y: 160, width: 1380, height: 720, fill: "#dfe7ec", "stroke-width": 8}), g);
  for (let r = 0; r < 4; r++) { el("rect", {x: 140, y: 250 + r * 150, width: 1340, height: 16, fill: "#adb5bd"}, g);
    for (let c = 0; c < 26; c++) el("rect", {x: 150 + c * 51, y: 250 + r * 150 - 74 + (c * 7 + r * 3) % 14, width: 40, height: 74 - (c * 7 + r * 3) % 14, rx: 6, fill: ["#ffd166", "#06d6a0", "#ef476f", "#118ab2", "#f4a261", "#e9c46a"][(c + r * 2) % 6], opacity: .85}, g); }
  el("rect", {x: 120, y: 160, width: 1380, height: 720, fill: "#bde0fe", opacity: .35}, g);
  [120, 465, 810, 1155, 1500].forEach(x => el("rect", xA({x: x - 8, y: 160, width: 16, height: 720, fill: "#adb5bd", "stroke-width": 4}), g));
  el("path", {d: "M300 200 L360 140 M640 230 L720 150 M1000 200 L1060 140 M1350 230 L1430 150", stroke: "#fff", "stroke-width": 14, opacity: .6}, g);
  // the floor
  el("rect", {x: -200, y: 880, width: 2100, height: 300, fill: "#d6ccc2"}, g); for (let i = 0; i < 16; i++) el("path", {d: `M${-200 + i * 140} 880 L${-420 + i * 170} 1100`, stroke: "#bcb1a5", "stroke-width": 4}, g);
  el("rect", {x: -200, y: 876, width: 2100, height: 10, fill: "#8d8174"}, g);
  return g; }

/* a shopping trolley (side view) with a grown-up's hand on the handle; wheels at y = 0 */
function nTrolley(p) { const g = nG(p);
  el("path", xA({d: "M-160 -300 L160 -300 L130 -80 L-130 -80 Z", fill: "#dee2e6", "fill-opacity": .6, "stroke-width": 8}), g);
  for (let i = 1; i < 6; i++) el("path", {d: `M${-160 + i * 53} -300 L${-130 + i * 43} -80`, stroke: "#6c757d", "stroke-width": 5}, g);
  el("path", xA({d: "M160 -300 L210 -360 H250", fill: "none", "stroke-width": 9}), g); el("path", xA({d: "M-130 -80 L-150 -20 H150 L130 -80", fill: "none", "stroke-width": 8}), g);
  [-120, 120].forEach(x => el("circle", xA({cx: x, cy: -14, r: 16, fill: "#495057", "stroke-width": 5}), g));
  el("path", xA({d: "M250 -380 Q330 -390 380 -420 L400 -360 Q330 -330 252 -340 Z", fill: "#457b9d", "stroke-width": 6}), g);   // a sleeve
  el("ellipse", xA({cx: 250, cy: -360, rx: 30, ry: 24, fill: "#c68642", "stroke-width": 6}), g);                                // the hand
  return g; }

/* a generic power station by the sea (not a real plant): the reactor building (a dome), the turbine hall, a vent stack; ground line y = 0 */
function nStation(p) { const g = nG(p);
  el("rect", xA({x: -520, y: -250, width: 420, height: 250, fill: "#e9ecef", "stroke-width": 7}), g); for (let i = 0; i < 6; i++) el("rect", {x: -496 + i * 68, y: -200, width: 44, height: 70, rx: 6, fill: "#a8dadc"}, g);
  xT(g, -310, -60, "turbine hall", 30, "#6c757d", {class: ""});
  el("rect", xA({x: -40, y: -560, width: 44, height: 560, fill: "#dee2e6", "stroke-width": 6}), g); el("rect", {x: -40, y: -560, width: 44, height: 36, fill: "#e63946"}, g);
  el("path", xA({d: "M60 0 V-330 A200 200 0 0 1 460 -330 V0 Z", fill: "#f1faee", "stroke-width": 8}), g); el("path", {d: "M60 -330 A200 200 0 0 1 460 -330", fill: "none", stroke: "#ced4da", "stroke-width": 22}, g);
  el("path", {d: "M100 -330 V-20 M420 -330 V-20", stroke: "#dee2e6", "stroke-width": 8}, g); xT(g, 260, -60, "reactor", 30, "#6c757d", {class: ""});
  el("path", xA({d: "M-100 -110 H60", fill: "none", stroke: "#adb5bd", "stroke-width": 26}), g);
  return g; }

/* the reactor core seen from above: a round vessel packed with fuel rods (the tops of the tubes) */
function nCoreTop(p, R = 420) { const g = nG(p); el("circle", xA({r: R + 40, fill: "#495057", "stroke-width": 10}), g); el("circle", {r: R, fill: "#1d3557"}, g);
  g.rods = []; const d = 46; for (let y = -R; y <= R; y += d) for (let x = -R; x <= R; x += d) if (x * x + y * y < (R - 26) ** 2) { const c = el("circle", {cx: x, cy: y, r: 17, fill: "#ced4da", stroke: "#6c757d", "stroke-width": 4}, g); c.x = x; c.y = y; g.rods.push(c); }
  g.water = el("circle", {r: R, fill: "#48cae4", opacity: .25}, g); return g; }

/* an atom's centre: a tight cluster of red and blue balls (radius r); sd picks the packing */
function nNucleus(p, r = 80, sd = 3, n) { const g = nG(p); seed = sd; n = n || Math.max(7, Math.round(r * r / 220)); const b = r / Math.sqrt(n) * .95;
  const P = []; for (let i = 0; i < n; i++) { const a = i * 2.39996, rr = (r - b) * Math.sqrt((i + .5) / n); P.push([Math.cos(a) * rr, Math.sin(a) * rr, rnd()]); }
  P.sort((a, b2) => a[1] - b2[1]).forEach(([x, y, q], i) => { el("circle", {cx: x, cy: y, r: b * 1.12, fill: q < .5 ? "#e63946" : "#3a86ff", stroke: INK, "stroke-width": Math.max(2, b * .14)}, g);
    el("circle", {cx: x - b * .35, cy: y - b * .38, r: b * .3, fill: "#fff", opacity: .45}, g); });
  return g; }
/* a free neutron: a small grey ball */
function nNeutron(p, r = 18) { const g = nG(p); el("circle", {r, fill: "#adb5bd", stroke: INK, "stroke-width": Math.max(3, r * .2)}, g); el("circle", {cx: -r * .35, cy: -r * .38, r: r * .32, fill: "#fff", opacity: .7}, g); return g; }
/* a soft warm glow (heat): a radial gradient; set its opacity */
function nWarm(p, r = 400, col = HEAT) { return el("circle", {r, fill: xGrad([[0, col, .85], [.5, col, .35], [1, col, 0]], "radialGradient", {cx: .5, cy: .5, r: .5})}, p); }

/* a turbine seen end-on (blades on a shaft), radius r; g.spin(deg) */
function nTurbine(p, r = 110) { const g = nG(p); el("circle", xA({r: r + 18, fill: "#dee2e6", "stroke-width": 7}), g); g.rot = nG(g);
  for (let i = 0; i < 10; i++) el("path", xA({d: `M0 0 L${r * .3} ${-r * .2} L${r * .96} ${-r * .12} L${r * .96} ${r * .1} Z`, fill: "#4cc9f0", "stroke-width": 4, transform: `rotate(${i * 36})`}), g.rot);
  el("circle", xA({r: r * .24, fill: "#6c757d", "stroke-width": 5}), g); g.spin = a => tf(g.rot, `rotate(${a})`); return g; }
/* a generator: a drum with copper coils */
function nGenerator(p) { const g = nG(p); el("rect", xA({x: -120, y: -90, width: 240, height: 180, rx: 34, fill: "#e9ecef", "stroke-width": 7}), g);
  for (let i = 0; i < 6; i++) el("rect", {x: -96 + i * 34, y: -76, width: 22, height: 152, rx: 8, fill: "#e07a2f", stroke: "#9c4a1a", "stroke-width": 3}, g);
  el("rect", xA({x: -140, y: -18, width: 20, height: 36, rx: 6, fill: "#6c757d", "stroke-width": 4}), g); return g; }
/* homes far away: a small row of houses and low blocks whose windows light up (g.lit(k)) */
function nHomes(p) { const g = nG(p); g.win = [];
  [[-160, 120, 150], [-20, 100, 220], [100, 130, 130]].forEach(([x, w, h], i) => { el("rect", xA({x, y: -h, width: w, height: h, fill: ["#ffe5d9", "#dee2ff", "#e9edc9"][i], "stroke-width": 5}), g);
    if (i !== 1) el("path", xA({d: `M${x - 10} ${-h} L${x + w / 2} ${-h - 60} L${x + w + 10} ${-h} Z`, fill: "#bc6c25", "stroke-width": 5}), g);
    for (let r = 0; r < Math.floor((h - 30) / 46); r++) for (let c = 0; c < 2; c++) g.win.push(el("rect", {x: x + 16 + c * (w / 2 - 6), y: -h + 22 + r * 46, width: w / 2 - 28, height: 26, rx: 4, fill: "#495057"}, g)); });
  g.lit = k => g.win.forEach((e, i) => set(e, "fill", k > (i % 5) / 6 ? "#ffd166" : "#495057")); return g; }

/* a vertical energy bar: 0 % at the bottom, 100 % at the top (height H), a dashed mark at 90 %; g.k(v) fills it to v (0..1) */
function nBar(p, H = 480, w = 120) { const g = nG(p);
  el("rect", xA({x: -w / 2, y: -H, width: w, height: H, rx: 20, fill: "#fff", "stroke-width": 8}), g);
  g.f = el("rect", {x: -w / 2 + 8, y: -8, width: w - 16, height: 0, rx: 12, fill: xGrad([[0, "#ffe14d"], [1, "#ff9f1c"]])}, g);
  el("path", {d: `M${-w / 2 - 26} ${-H * .9} H${w / 2 + 26}`, stroke: "#e63946", "stroke-width": 7, "stroke-dasharray": "14 9"}, g);
  g.l90 = xT(g, -w / 2 - 80, -H * .9 + 16, "90%", 44, "#e63946"); xT(g, -w / 2 - 72, 0, "0%", 36, INK, {class: ""}); xT(g, -w / 2 - 86, -H + 14, "100%", 36, INK, {class: ""});
  emo(g, 0, -H - 60, 70, "⚡");
  g.k = v => { const h = (H - 16) * clamp(v); set(g.f, "y", -8 - h); set(g.f, "height", Math.max(.1, h)); }; g.k(0); return g; }

/* a pencil standing up, its pink eraser on top: the eraser is about the same size as a pellet of width e */
function nPencil(p, e = 100, L = 620) { const g = nG(p);
  el("path", xA({d: `M${-e * .5} 0 V${-L + e * 1.3} H${e * .5} V0 L0 ${e * .9} Z`, fill: "#ffd60a", "stroke-width": 6}), g);
  el("path", {d: `M${-e * .17} ${-L + e * 1.3} V0 M${e * .17} ${-L + e * 1.3} V0`, stroke: "#e9b800", "stroke-width": 5}, g);
  el("path", xA({d: `M${-e * .5} 0 L0 ${e * .9} L${e * .5} 0 Z`, fill: "#f4d6a0", "stroke-width": 6}), g); el("path", {d: `M${-e * .14} ${e * .65} L0 ${e * .9} L${e * .14} ${e * .65} Z`, fill: INK}, g);
  el("rect", xA({x: -e * .54, y: -L + e * .9, width: e * 1.08, height: e * .42, fill: "#adb5bd", "stroke-width": 6}), g);
  el("rect", xA({x: -e * .5, y: -L, width: e, height: e * .92, rx: e * .16, fill: "#ff8fab", "stroke-width": 6}), g); return g; }

/* a wall calendar page: g.set("YEAR 3") */
function nCalendar(p) { const g = nG(p); el("rect", xA({x: -170, y: -200, width: 340, height: 400, rx: 20, fill: "#fff", "stroke-width": 8}), g);
  el("rect", xA({x: -170, y: -200, width: 340, height: 110, rx: 20, fill: "#e63946", "stroke-width": 8}), g); [-90, 90].forEach(x => el("rect", xA({x: x - 10, y: -226, width: 20, height: 56, rx: 10, fill: "#adb5bd", "stroke-width": 4}), g));
  g.t = xT(g, 0, -125, "YEAR 1", 62, "#fff"); for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) el("rect", {x: -140 + c * 48, y: -60 + r * 62, width: 36, height: 40, rx: 6, fill: "#e9ecef"}, g);
  g.set = s => { g.t.textContent = s; }; return g; }

/* a crane hook on a cable from far above; the hook's bottom at (0, 0) */
function nHook(p) { const g = nG(p); el("path", {d: "M0 -1400 V-60", stroke: INK, "stroke-width": 10}, g); el("rect", xA({x: -40, y: -90, width: 80, height: 50, rx: 10, fill: "#ffd60a", "stroke-width": 6}), g);
  el("path", {d: "M0 -40 V-10 Q0 20 -24 16", fill: "none", stroke: INK, "stroke-width": 12, "stroke-linecap": "round"}, g); return g; }

/* a tall dry cask: steel and concrete, height H, its base at (0, 0); g.lid moves */
function nCask(p, H = 520, w = 220) { const g = nG(p);
  el("rect", xA({x: -w / 2, y: -H, width: w, height: H, rx: 26, fill: xGrad([[0, "#a8a397"], [.4, "#ece8df"], [1, "#8f8a7e"]], "linearGradient", {x1: 0, y1: 0, x2: 1, y2: 0}), "stroke-width": 8}), g);
  [.2, .55, .85].forEach(k => el("rect", {x: -w / 2 + 4, y: -H * k - 10, width: w - 8, height: 20, fill: "#6c757d", opacity: .55}, g));
  g.lid = nG(g); el("rect", xA({x: -w / 2 - 10, y: -H - 40, width: w + 20, height: 50, rx: 16, fill: "#8d99ae", "stroke-width": 7}), g.lid);
  el("rect", xA({x: -30, y: -H - 66, width: 60, height: 30, rx: 8, fill: "#6c757d", "stroke-width": 5}), g.lid); return g; }
/* a concrete pad */
function nPad(p, w = 1800) { const g = nG(p); el("path", xA({d: `M${-w / 2} 0 L${-w / 2 + 80} -70 H${w / 2 - 80} L${w / 2} 0 V40 H${-w / 2} Z`, fill: CON, "stroke-width": 6}), g);
  for (let i = 1; i < 8; i++) el("path", {d: `M${-w / 2 + i * w / 8} -70 L${-w / 2 + i * w / 8 + (i - 4) * 12} 0`, stroke: CON2, "stroke-width": 4}, g); return g; }

/* a trained worker in ordinary protective work clothes: a hard hat, a hi-vis vest, gloves, a hand-held meter held out; feet at (0, 0) */
function nWorker(p, h = 320, o = {}) { const g = g19Person(p, {col: o.col || "#4895ef", h, skin: o.skin || "#c68642", legs: "#1d3557", hairCol: "#2b2118"}), i = g.i;
  el("rect", xA({x: -42, y: -232, width: 84, height: 110, rx: 22, fill: "#ff9f1c", "stroke-width": 5}), i);
  el("path", {d: "M-40 -170 H40 M-40 -142 H40", stroke: "#e9ecef", "stroke-width": 9}, i);
  el("path", xA({d: "M-54 -292 Q-54 -346 0 -348 Q54 -346 54 -292 Z", fill: "#ffd60a", "stroke-width": 5}), i); el("rect", xA({x: -62, y: -298, width: 132, height: 16, rx: 8, fill: "#ffd60a", "stroke-width": 5}), i);
  i.appendChild(g.arm); tf(g.arm, "translate(0 -210) rotate(-62)"); g.walk = () => {};
  const m = nG(g.arm, {transform: "translate(0 100) rotate(62)"}); el("rect", xA({x: -6, y: -34, width: 60, height: 70, rx: 10, fill: "#ffd166", "stroke-width": 5}), m); el("rect", {x: 4, y: -24, width: 40, height: 24, rx: 4, fill: "#caf0f8"}, m);
  el("ellipse", xA({cx: 0, cy: 6, rx: 13, ry: 15, fill: o.skin || "#c68642", "stroke-width": 4.5}), m); el("ellipse", xA({cx: 10, cy: -6, rx: 6, ry: 8, fill: o.skin || "#c68642", "stroke-width": 3.5}), m);   // fix 12 Dec: the hand closes over the meter (no loose white ball at the shoulder)
  return g; }

/* a vault door, round and locked (for "plutonium must be guarded"), with a guard's peaked cap on a hook beside it */
function nVault(p) { const g = nG(p); el("rect", xA({x: -300, y: -300, width: 600, height: 600, rx: 30, fill: "#6c757d", "stroke-width": 8}), g);
  el("circle", xA({r: 250, fill: xGrad([[0, "#e9ecef"], [1, "#adb5bd"]]), "stroke-width": 10}), g); el("circle", {r: 215, fill: "none", stroke: "#8d99ae", "stroke-width": 8}, g);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; el("circle", xA({cx: 232 * Math.cos(a), cy: 232 * Math.sin(a), r: 11, fill: "#8d99ae", "stroke-width": 4}), g); }
  g.wheel = nG(g); el("circle", xA({r: 80, fill: "none", "stroke-width": 16}), g.wheel); for (let i = 0; i < 3; i++) el("path", {d: "M-80 0 H80", stroke: INK, "stroke-width": 16, transform: `rotate(${i * 60})`, "stroke-linecap": "round"}, g.wheel);
  el("circle", xA({r: 26, fill: "#495057", "stroke-width": 6}), g.wheel);
  g.lock = nG(g, {transform: "translate(150 120)"}); el("path", {d: "M-30 -10 V-40 A30 30 0 0 1 30 -40 V-10", fill: "none", stroke: INK, "stroke-width": 14}, g.lock);
  el("rect", xA({x: -46, y: -14, width: 92, height: 76, rx: 12, fill: "#ffd60a", "stroke-width": 7}), g.lock); el("circle", {cy: 18, r: 9, fill: INK}, g.lock);
  g.cap = nG(g, {transform: "translate(420 -120)"}); el("path", {d: "M0 -120 V-60", stroke: "#6c757d", "stroke-width": 8}, g.cap);
  el("path", xA({d: "M-80 0 Q-90 -60 0 -70 Q90 -60 80 0 Z", fill: "#1d3557", "stroke-width": 6}), g.cap); el("path", xA({d: "M-86 0 H86 Q60 34 -10 30 Q-70 26 -86 0 Z", fill: "#14213d", "stroke-width": 6}), g.cap);
  el("rect", {x: -20, y: -40, width: 40, height: 22, rx: 5, fill: "#ffd60a"}, g.cap);
  return g; }

/* a sealed container for the leftover waste (a closed steel drum on a concrete pad) */
function nDrum(p) { const g = nG(p); el("rect", xA({x: -130, y: -320, width: 260, height: 320, rx: 20, fill: xGrad([[0, "#6c757d"], [.4, "#dee2e6"], [1, "#6c757d"]], "linearGradient", {x1: 0, y1: 0, x2: 1, y2: 0}), "stroke-width": 8}), g);
  [-260, -160, -60].forEach(y => el("rect", {x: -128, y, width: 256, height: 16, fill: "#495057", opacity: .6}, g)); el("ellipse", xA({cy: -320, rx: 130, ry: 26, fill: "#adb5bd", "stroke-width": 7}), g);
  el("rect", xA({x: -60, y: -230, width: 120, height: 60, rx: 10, fill: "#fff", "stroke-width": 5}), g); xT(g, 0, -190, "SEALED", 26, INK, {class: ""}); return g; }

/* a balance scale: g.tilt(deg); the pans hang at g.L and g.R (group children); the pivot at (0, 0) */
function nScale(p) { const g = nG(p); el("path", xA({d: "M-120 520 H120 L60 470 H-60 Z", fill: "#bc6c25", "stroke-width": 7}), g); el("rect", xA({x: -16, y: 0, width: 32, height: 480, fill: "#dda15e", "stroke-width": 6}), g);
  g.beam = nG(g); el("rect", xA({x: -440, y: -16, width: 880, height: 32, rx: 16, fill: "#dda15e", "stroke-width": 7}), g.beam); el("circle", xA({r: 30, fill: "#ffd60a", "stroke-width": 6}), g);
  const pan = x => { const q = nG(g); el("path", {d: "M0 0 L-150 230 M0 0 L150 230", stroke: INK, "stroke-width": 5}, q); el("path", xA({d: "M-190 230 H190 Q170 300 0 300 Q-170 300 -190 230 Z", fill: "#e9c46a", "stroke-width": 7}), q); q.x = x; return q; };
  g.L = pan(-420); g.R = pan(420);
  g.tilt = a => { tf(g.beam, `rotate(${a})`); const r = a * Math.PI / 180; [g.L, g.R].forEach(q => tf(q, `translate(${q.x * Math.cos(r)} ${q.x * Math.sin(r)})`)); }; g.tilt(0); return g; }

/* a domino standing on its narrow end (bottom at (0, 0)); g.fall(k) tips it over its front edge */
function nDomino(p, h = 180) { const g = nG(p), i = nG(g); el("rect", xA({x: -h * .25, y: -h, width: h * .5, height: h, rx: 10, fill: "#fffaf0", "stroke-width": 6}), i);
  el("path", {d: `M${-h * .2} ${-h / 2} H${h * .2}`, stroke: INK, "stroke-width": 5}, i); [[-.1, -.78], [.1, -.66], [0, -.3], [-.1, -.18], [.1, -.18]].forEach(([x, y]) => el("circle", {cx: x * h, cy: y * h, r: h * .045, fill: INK}, i));
  g.fall = k => tf(i, `rotate(${72 * ease(k)} ${h * .25} 0)`); return g; }

/* the Sun (calm, for the think scene) */
function nSun(p, r = 220) { const g = nG(p); g.rays = nG(g); for (let i = 0; i < 16; i++) el("path", {d: `M${r * 1.08} -16 L${r * 1.45} 0 L${r * 1.08} 16 Z`, fill: "#ffd60a", stroke: INK, "stroke-width": 4, transform: `rotate(${i * 22.5})`}, g.rays);
  el("circle", xA({r, fill: xGrad([[0, "#fff3b0"], [.6, "#ffd60a"], [1, "#ff9f1c"]], "radialGradient", {cx: .45, cy: .4, r: .7}), "stroke-width": 8}), g); return g; }

/* a small reactor building (generic), base at (0, 0), about 300 wide; o.col the dome; o.label under it */
function nReactor(p, o = {}) { const g = nG(p); el("rect", xA({x: -150, y: -160, width: 300, height: 160, fill: o.wall || "#f1faee", "stroke-width": 6}), g);
  el("path", xA({d: "M-110 -160 A110 110 0 0 1 110 -160 Z", fill: o.col || "#dee2e6", "stroke-width": 6}), g); el("rect", xA({x: -30, y: -70, width: 60, height: 70, fill: "#adb5bd", "stroke-width": 5}), g); return g; }
/* a fuel recycling building (generic): a long low plant with a "used fuel in / new fuel out" sign */
function nRecycler(p) { const g = nG(p); el("rect", xA({x: -200, y: -170, width: 400, height: 170, fill: "#e9f5db", "stroke-width": 6}), g);
  el("path", xA({d: "M-200 -170 L-140 -220 H140 L200 -170 Z", fill: "#95d5b2", "stroke-width": 6}), g); for (let i = 0; i < 4; i++) el("rect", {x: -170 + i * 90, y: -130, width: 60, height: 50, rx: 6, fill: "#a8dadc"}, g);
  emo(g, 0, -280, 90, "♻️"); return g; }

/* the used-fuel bar that splits into what it is made of (rule 9: the real shares, CRS 2025; rule 10: names in one row, shares in another) */
function nFuelSplit(p, W = 1100) { const g = nG(p), P = [[.95, "#3a86ff", "uranium", "about 95%"], [.01, "#7b2cbf", "plutonium", "about 1%"], [.04, "#8d99ae", "leftover bits", "about 4%"]];
  let x = -W / 2; g.parts = P.map(([f, c, n, pc], i) => { const q = nG(g); const w = Math.max(10, W * f); el("rect", xA({x: 0, y: -60, width: w, height: 120, rx: 8, fill: c, "stroke-width": 6}), q); q.x0 = x; q.w = w; x += W * f; q.n = n; q.pc = pc; q.c = c; return q; });
  g.lab = g.parts.map((q, i) => { const L = nG(g); xT(L, 0, 0, q.n, 46, q.c === "#8d99ae" ? "#495057" : q.c, {class: ""}); xT(L, 0, 54, q.pc, 40, INK, {class: ""}); return L; });
  g.run = k => { const gap = [0, 140, 260]; g.parts.forEach((q, i) => tf(q, `translate(${q.x0 + (i ? gap[i] * k : 0) - 200 * k} 0)`)); }; g.run(0); return g; }
