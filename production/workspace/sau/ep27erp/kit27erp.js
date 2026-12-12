/* ep27erp/kit27erp.js: EP27's own drawings ("How does ERP work? Cars that pay without stopping!"). Load after ep27erp/lib27erp.js.
   Rule 9 (true to the world and the science): the gantry is a generic Singapore-style overhead frame across the lanes, with antennae,
   detectors and cameras (LTA/PIARC), no real location, no logo and no rate numbers; the unit is a small box near the windscreen with an
   antenna, a circuit board and a wire to the car's battery; radio waves are soft expanding arcs (never balls or bullets), labelled as
   drawn so you can see them; the "number" is a row of dots "ID ●●●●●●" (no real format); number plates carry dots, never a real plate.
   Rule 3 (calm): every child in a car wears a seatbelt and sits in the back; nobody stands near a road or a gantry; no crash, siren,
   police, horn or speeding; a camera "flash" is a soft warm glow on a number plate, never a white flash or strobe.
   Every frame depends only on t. */

const nG = (p, a) => el("g", a || {}, p);
const K27 = {sky1: "#3d3b8e", sky2: "#a05195", sky3: "#f9a26c", road: "#56586d", road2: "#47495c", lane: "#f8f9fa", kerb: "#adb5bd",
  post: "#b8c0c8", beam: "#7d8794", ant: "#f1f3f5", car: "#e63946", car2: "#b5222e", glass: "#a9d6f5", wave: "#ffe066", wave2: "#fff3b0",
  ans: "#5ef2c2", board: "#2d6a4f", copper: "#e0a458", bat: "#343a40", oval: "#1e6fd9"};

// where each scene sits in a Short (1080 x 1920): the scene point (cx, cy) goes to the box centre at scale k
Object.assign(xFIT, {coldOpen: [810, 480, .7], answer: [810, 480, .74], povDive: [810, 470, .9], povLaunch: [810, 470, .86], povRush: [810, 470, .86],
  povCircuit: [810, 470, .8], povAnswer: [810, 520, .85], povPass: [810, 600, 1.05], povPop: [810, 470, .7], gantryOut: [810, 480, .74], erp2: [810, 480, .74],
  worldIN: [810, 520, .95], worldUS: [810, 520, .95], worldCA: [810, 520, .95], cousins: [810, 480, .74], recap: [810, 480, .62], try: [810, 480, .74],
  think: [810, 480, .7], close: [810, 480, .7], watchS: [810, 480, .9], subx: [810, 330, .74]});

/* ---------- sky, road, lamps ---------- */
// the evening sky over an expressway: deep blue at the top, warm orange at the horizon y = hy
function kSky(p, hy = 640) { const g = nG(p); el("rect", {x: -700, y: -900, width: 3300, height: 3000, fill: xGrad([[0, K27.sky1], [.55, K27.sky2], [1, K27.sky3]], "linearGradient", {x1: 0, y1: 0, x2: 0, y2: 1})}, g);
  el("circle", {cx: 1480, cy: hy - 40, r: 140, fill: "#ffd6a5", opacity: .55, filter: "url(#blur)"}, g); el("circle", {cx: 1480, cy: hy - 40, r: 62, fill: "#ffe8c2", stroke: INK, "stroke-width": 4}, g);
  seed = 31; for (let i = 0; i < 18; i++) el("circle", {cx: -100 + rnd() * 1900, cy: -50 + rnd() * 260, r: 2 + rnd() * 3, fill: "#fff", opacity: .55}, g);
  [[260, 150, 1], [1100, 230, .8]].forEach(([x, y, s]) => { const c = nG(g, {transform: `translate(${x} ${y}) scale(${s})`, opacity: .55}); [[-90, 10, 60], [-20, -20, 80], [70, 6, 62], [130, 20, 44]].forEach(([a, b, r]) => el("circle", {cx: a, cy: b, r, fill: "#f7c6d9"}, c)); });
  return g; }
// a skyline of HDB blocks and towers far away on the horizon (flat colour, windows lit)
function kCity(p, hy = 640, col = "#5a4a8a") { const g = nG(p); seed = 44; let x = -300;
  while (x < 1950) { const w = 70 + rnd() * 90, h = 90 + rnd() * 230; el("rect", {x, y: hy - h, width: w, height: h, fill: col}, g);
    for (let yy = hy - h + 16; yy < hy - 12; yy += 26) for (let xx = x + 10; xx < x + w - 14; xx += 22) if (rnd() > .45) el("rect", {x: xx, y: yy, width: 9, height: 12, fill: "#ffe8a3", opacity: .8}, g);
    x += w + 8 + rnd() * 30; } return g; }
// a street lamp (side view), light on; foot at (0, 0), height h
function kLamp(p, h = 420, flip = 1) { const g = nG(p); el("rect", xA({x: -9, y: -h, width: 18, height: h, fill: "#6c757d", "stroke-width": 4}), g);
  el("path", xA({d: `M0 ${-h} Q0 ${-h - 50} ${flip * 60} ${-h - 50} H${flip * 110}`, fill: "none", "stroke-width": 12}), g); el("path", {d: `M0 ${-h} Q0 ${-h - 50} ${flip * 60} ${-h - 50} H${flip * 110}`, fill: "none", stroke: "#6c757d", "stroke-width": 6}, g);
  el("ellipse", {cx: flip * 110, cy: -h - 30, rx: 70, ry: 110, fill: "#ffe8a3", opacity: .22, filter: "url(#blur)"}, g);
  el("rect", xA({x: flip * 110 - 30, y: -h - 60, width: 60, height: 22, rx: 8, fill: "#fff3b0", "stroke-width": 4}), g); return g; }
// an expressway in side view: the road band from y0 down, lane dashes that slide with `off` (scene units moved), a railing behind
function kRoadSide(p, y0 = 760) { const g = nG(p);
  el("rect", {x: -700, y: y0 - 40, width: 3300, height: 40, fill: "#6a994e"}, g);
  g.rail = nG(g); for (let i = 0; i < 40; i++) el("rect", {x: -700 + i * 90, y: y0 - 70, width: 10, height: 34, fill: "#ced4da"}, g.rail); el("rect", {x: -700, y: y0 - 74, width: 3300, height: 12, fill: "#dee2e6", stroke: INK, "stroke-width": 3}, g.rail);
  el("rect", {x: -700, y: y0, width: 3300, height: 900, fill: K27.road}, g); el("rect", {x: -700, y: y0, width: 3300, height: 14, fill: "#f4d35e"}, g);
  g.dash = nG(g); for (let i = 0; i < 26; i++) el("rect", {x: -700 + i * 160, y: y0 + 150, width: 90, height: 12, rx: 4, fill: K27.lane}, g.dash);
  el("rect", {x: -700, y: y0 + 290, width: 3300, height: 900, fill: "#8d99ae"}, g);
  g.run = off => tf(g.dash, `translate(${-((off % 160) + 160) % 160} 0)`); return g; }

/* ---------- the gantry ---------- */
// an antenna box (the gantry's radio unit): a white box with a dark face, hanging under the beam; o.glow -> a soft yellow glow group g.glow
function kAntBox(p, s = 1) { const o = nG(p), g = nG(o, {transform: `scale(${s})`}); el("rect", xA({x: -8, y: 0, width: 16, height: 26, fill: "#868e96", "stroke-width": 3}), g);
  el("rect", xA({x: -46, y: 24, width: 92, height: 62, rx: 10, fill: K27.ant, "stroke-width": 5}), g); el("rect", {x: -32, y: 38, width: 64, height: 34, rx: 6, fill: "#495057"}, g);
  [-18, 0, 18].forEach(x => el("rect", {x: x - 4, y: 44, width: 8, height: 22, rx: 3, fill: "#adb5bd"}, g)); return o; }
// a camera box (enforcement camera): small dark box with a lens
function kCamBox(p, s = 1) { const o = nG(p), g = nG(o, {transform: `scale(${s})`}); el("rect", xA({x: -6, y: 0, width: 12, height: 24, fill: "#868e96", "stroke-width": 3}), g);
  el("rect", xA({x: -40, y: 20, width: 80, height: 46, rx: 8, fill: "#343a40", "stroke-width": 5}), g); el("circle", {cx: 16, cy: 43, r: 13, fill: "#1d3557", stroke: "#adb5bd", "stroke-width": 4}, g); el("circle", {cx: 12, cy: 39, r: 4, fill: "#fff", opacity: .8}, g); return o; }
// the gantry in FRONT view (as seen from the road, looking along it): two posts at x = +-w/2, the beam at the top, an ERP panel, an
// antenna and a camera over each lane; ground y = 0. g.ants = the antenna boxes (for waves), g.cams = the cameras
function kGantryF(p, w = 1200, H = 520, lanes = 3) { const g = nG(p);
  [-1, 1].forEach(sx => { el("rect", xA({x: sx * w / 2 - 22, y: -H, width: 44, height: H, fill: K27.post, "stroke-width": 6}), g); el("rect", xA({x: sx * w / 2 - 40, y: -16, width: 80, height: 22, rx: 6, fill: "#868e96", "stroke-width": 5}), g); });
  el("rect", xA({x: -w / 2 - 50, y: -H - 70, width: w + 100, height: 76, rx: 10, fill: K27.beam, "stroke-width": 7}), g);
  for (let i = 0; i < 14; i++) el("path", {d: `M${-w / 2 - 30 + i * (w + 60) / 14} ${-H - 58} l${(w + 60) / 28} 52 l${(w + 60) / 28} -52`, fill: "none", stroke: "#adb5bd", "stroke-width": 5}, g);
  const pn = nG(g); el("rect", xA({x: -110, y: -H - 140, width: 220, height: 80, rx: 12, fill: "#1d4e89", "stroke-width": 6}), pn); tx(pn, {x: 0, y: -H - 82, "text-anchor": "middle", "font-size": 50, "font-weight": 700, fill: "#fff", "letter-spacing": 6}, "ERP");
  g.ants = []; g.cams = [];
  for (let i = 0; i < lanes; i++) { const x = -w / 2 + w * (i + .5) / lanes; const a = kAntBox(g, 1); tf(a, `translate(${x - 60} ${-H + 6})`); g.ants.push([x - 60, -H + 6 + 70]);
    const c = kCamBox(g, .9); tf(c, `translate(${x + 70} ${-H + 6})`); g.cams.push([x + 70, -H + 6 + 40]); }
  return g; }
/* ---------- radio waves ---------- */
// soft expanding arcs from (0, 0) towards angle `dir` (degrees, 90 = down), spread `spr` degrees; g.run(t, t0, t1, o): arcs leave every
// `gap` s from t0 to t1, grow to R; o.col, o.w. Drawn so you can see them (rule 9): never a ball or a bullet.
function kWaves(p, n = 5, col = K27.wave) { const g = nG(p); g.a = [];
  for (let i = 0; i < n; i++) { const q = nG(g); q.glow = el("path", {fill: "none", stroke: col, "stroke-width": 26, "stroke-linecap": "round", opacity: .25}, q); q.core = el("path", {fill: "none", stroke: col, "stroke-width": 9, "stroke-linecap": "round"}, q); g.a.push(q); }
  g.run = (t, t0, t1, o = {}) => { const gap = o.gap || .45, life = o.life || 1.3, R = o.R || 600, dir = (o.dir === undefined ? 90 : o.dir) * Math.PI / 180, spr = (o.spr || 70) * Math.PI / 180;
    g.a.forEach((q, i) => { let best = -1; for (let k = Math.floor((t - t0) / gap); k >= 0 && k >= Math.floor((t - t0) / gap) - n; k--) { const ts = t0 + k * gap; if (ts > t1) continue; if (k % n === i && t - ts < life) { best = ts; break; } }
      if (best < 0 || t < t0) { op(q, 0); return; } const u = (t - best) / life, r = 30 + R * u, a0 = dir - spr / 2, a1 = dir + spr / 2;
      const d = `M${r * Math.cos(a0)} ${r * Math.sin(a0)} A${r} ${r} 0 0 1 ${r * Math.cos(a1)} ${r * Math.sin(a1)}`; set(q.glow, "d", d); set(q.core, "d", d);
      set(q.core, "stroke-width", (o.w || 9) * (1 - .5 * u)); op(q, (o.op === undefined ? 1 : o.op) * Math.min(1, u * 6) * (1 - u)); }); };
  return g; }
// one arc travelling from A to B (an answer, or "you"), facing along the way; g.at(k) puts it k of the way; g.lab: optional text on it
function kArc(p, col = K27.ans, r = 70, label) { const g = nG(p); g.i = nG(g);
  el("path", {d: `M${-r * .3} ${-r} A${r} ${r} 0 0 1 ${-r * .3} ${r}`, fill: "none", stroke: col, "stroke-width": 34, opacity: .3, "stroke-linecap": "round"}, g.i);
  el("path", {d: `M${-r * .3} ${-r} A${r} ${r} 0 0 1 ${-r * .3} ${r}`, fill: "none", stroke: col, "stroke-width": 13, "stroke-linecap": "round"}, g.i);
  el("path", {d: `M${-r * .7} ${-r * .62} A${r * .72} ${r * .72} 0 0 1 ${-r * .7} ${r * .62}`, fill: "none", stroke: col, "stroke-width": 8, opacity: .6, "stroke-linecap": "round"}, g.i);
  if (label) { g.lab = nG(g); const w = label.length * 26 + 40; el("rect", xA({x: -w / 2, y: -r - 86, width: w, height: 60, rx: 30, fill: "#fff", "stroke-width": 5}), g.lab); tx(g.lab, {x: 0, y: -r - 44, "text-anchor": "middle", "font-size": 40, "font-weight": 700, fill: INK}, label); }
  g.at = (A, B, k, s = 1) => { const x = lerp(A[0], B[0], k), y = lerp(A[1], B[1], k), an = Math.atan2(B[1] - A[1], B[0] - A[0]) * 180 / Math.PI; tf(g, `translate(${x} ${y}) scale(${s})`); tf(g.i, `rotate(${an})`); }; return g; }
const ID = "ID ●●●●●●";

/* ---------- the family car ---------- */
// a grown-up's head and shoulders (side view, facing right) and the pupil (side view, facing right, seatbelt on): drawn inside the car
function kDriver(p) { const g = nG(p); el("path", xA({d: "M-50 40 Q-48 -10 0 -16 Q46 -10 50 40 Z", fill: "#2a9d8f", "stroke-width": 5}), g);
  el("circle", xA({cx: 4, cy: -52, r: 34, fill: "#c68642", "stroke-width": 5}), g); el("path", xA({d: "M-30 -60 Q-30 -96 6 -94 Q38 -94 38 -66 Q20 -78 0 -76 Q-14 -70 -30 -60 Z", fill: "#2b2118", "stroke-width": 4}), g);
  el("circle", {cx: 22, cy: -54, r: 4, fill: INK}, g); return g; }
function kPupilSeat(p) { const g = nG(p); el("path", xA({d: "M-44 50 Q-42 -6 0 -12 Q40 -6 44 50 Z", fill: "#3a86ff", "stroke-width": 5}), g);
  el("path", {d: "M-30 -8 L36 46", stroke: INK, "stroke-width": 15, "stroke-linecap": "round"}, g); el("path", {d: "M-30 -8 L36 46", stroke: "#6c757d", "stroke-width": 9, "stroke-linecap": "round"}, g);   // seatbelt
  el("circle", xA({cx: 4, cy: -44, r: 30, fill: "#f1c27d", "stroke-width": 5}), g); el("path", xA({d: "M-26 -48 Q-30 -82 4 -80 Q32 -80 34 -58 Q18 -68 0 -66 Q-12 -62 -26 -48 Z", fill: "#3d2c1e", "stroke-width": 4}), g);
  el("circle", {cx: 20, cy: -46, r: 4, fill: INK}, g); el("path", {d: "M16 -32 Q24 -26 30 -32", stroke: INK, "stroke-width": 3, fill: "none", "stroke-linecap": "round"}, g); return g; }
// the family car, side view facing right, about 560 long, wheels on y = 0: the grown-up driving, the pupil buckled in the back seat,
// the small unit near the windscreen (g.unit, a scene point for waves: g.unitP), g.spin(a) turns the wheels
function kCar(p, col = K27.car, o = {}) { const g = nG(p);
  const body = "M-270 -46 Q-276 -120 -214 -130 L-150 -136 L-86 -214 Q-74 -226 -54 -226 H96 Q118 -226 132 -212 L196 -140 L246 -130 Q282 -118 278 -50 L270 -30 H-262 Z";
  if (o.people !== false) { const dr = kDriver(g); tf(dr, "translate(110 -150) scale(.86)"); const pu = kPupilSeat(g); tf(pu, "translate(-40 -148) scale(.86)"); g.pupil = pu; }
  el("path", xA({d: body, fill: col, "stroke-width": 8}), g);
  // windows (cut out: glass over the people) and the pillars
  el("path", {d: "M-64 -204 H24 V-138 H-122 Z M40 -204 H100 Q110 -204 118 -196 L176 -138 H40 Z", fill: K27.glass, opacity: .42, stroke: INK, "stroke-width": 5}, g);
  if (o.people === false) el("path", {d: "M-64 -204 H24 V-138 H-122 Z M40 -204 H100 Q110 -204 118 -196 L176 -138 H40 Z", fill: K27.glass, opacity: .6}, g);
  el("path", {d: "M-40 -196 L-6 -150", stroke: "#fff", "stroke-width": 8, opacity: .5, "stroke-linecap": "round"}, g);
  // the unit near the windscreen: a small dark box on the dashboard at the foot of the windscreen, a green light
  g.unit = nG(g, {transform: "translate(168 -146)"}); el("rect", xA({x: -20, y: -14, width: 40, height: 22, rx: 5, fill: "#212529", "stroke-width": 4}), g.unit); g.led = el("circle", {cx: 8, cy: -3, r: 5, fill: "#38b000"}, g.unit); g.unitP = [168, -150];
  el("path", {d: "M-262 -84 H270", stroke: col === K27.car ? K27.car2 : "#00000033", "stroke-width": 6}, g);
  el("rect", xA({x: 230, y: -110, width: 40, height: 22, rx: 8, fill: "#fff3b0", "stroke-width": 4}), g); el("rect", xA({x: -272, y: -106, width: 26, height: 22, rx: 6, fill: "#ff6b6b", "stroke-width": 4}), g);
  el("path", xA({d: "M-20 -132 V-58", fill: "none", "stroke-width": 4}), g);
  g.wh = [-170, 172].map(x => { const w = nG(g, {transform: `translate(${x} -30)`}); el("circle", xA({r: 50, fill: "#212529", "stroke-width": 6}), w); const hub = nG(w); el("circle", {r: 24, fill: "#ced4da"}, hub);
    for (let i = 0; i < 5; i++) el("rect", {x: -4, y: -22, width: 8, height: 18, fill: "#868e96", transform: `rotate(${i * 72})`}, hub); w.hub = hub; return w; });
  g.spin = a => g.wh.forEach(w => tf(w.hub, `rotate(${a})`)); return g; }
// the car from behind (the rear view, for the number plate): body, rear window, lights, a plate with dots; g.plate (a scene point g.plateP)
function kCarRear(p, col = "#4361ee", people = false) { const g = nG(p);
  el("path", xA({d: "M-210 -20 Q-226 -150 -170 -170 L-130 -280 Q-120 -300 -96 -300 H96 Q120 -300 130 -280 L170 -170 Q226 -150 210 -20 Z", fill: col, "stroke-width": 8}), g);
  el("path", {d: "M-112 -282 H112 L148 -186 H-148 Z", fill: K27.glass, opacity: .7, stroke: INK, "stroke-width": 5}, g);
  if (people) { const w = xClip(g, ["path", {d: "M-112 -282 H112 L148 -186 H-148 Z"}]); el("circle", xA({cx: 62, cy: -232, r: 30, fill: "#2b2118", "stroke-width": 4}), w); el("rect", xA({x: 30, y: -210, width: 64, height: 40, rx: 12, fill: "#2a9d8f", "stroke-width": 4}), w);
    el("circle", xA({cx: -56, cy: -214, r: 38, fill: "#3d2c1e", "stroke-width": 4}), w); el("path", {d: "M-110 -190 L-20 -180", stroke: "#6c757d", "stroke-width": 9}, w); el("path", {d: "M-130 -196 L-70 -170", stroke: "#6c757d", "stroke-width": 10, "stroke-linecap": "round"}, w);
    el("path", {d: "M-112 -282 H112 L148 -186 H-148 Z", fill: "#fff", opacity: .18}, w); }
  [-1, 1].forEach(s => el("rect", xA({x: s * 150 - 36, y: -150, width: 72, height: 34, rx: 10, fill: "#ff6b6b", "stroke-width": 5}), g));
  g.plate = nG(g, {transform: "translate(0 -100)"}); el("rect", xA({x: -96, y: -28, width: 192, height: 56, rx: 8, fill: "#212529", "stroke-width": 5}), g.plate); tx(g.plate, {x: 0, y: 14, "text-anchor": "middle", "font-size": 38, "font-weight": 700, fill: "#fff", "letter-spacing": 4}, "●●● ●●●●");
  g.plateP = [0, -100]; [-150, 150].forEach(x => el("rect", xA({x: x - 34, y: -40, width: 68, height: 60, rx: 14, fill: "#212529", "stroke-width": 6}), g)); return g; }
// a car's roof seen from above (for the radio message's view down on the road): o.col, length about 300 (pointing up the screen)
function kCarTop(p, col = "#e63946") { const g = nG(p); el("rect", xA({x: -70, y: -150, width: 140, height: 300, rx: 46, fill: col, "stroke-width": 6}), g);
  el("rect", {x: -54, y: -96, width: 108, height: 50, rx: 14, fill: K27.glass, stroke: INK, "stroke-width": 4}, g); el("rect", {x: -54, y: 64, width: 108, height: 40, rx: 12, fill: K27.glass, stroke: INK, "stroke-width": 4}, g);
  el("rect", {x: -50, y: -44, width: 100, height: 106, rx: 16, fill: "#000", opacity: .12}, g); return g; }

/* ---------- inside the car: the back seat, looking forward through the windscreen ---------- */
// The view from just behind the back seat: the windscreen (g.win: a clipped group to draw the road in, in scene units), the dashboard with
// the unit at the foot of the windscreen (g.unit, g.unitP), the driver's head and headrest, the front passenger's empty headrest, and the
// back seat with the three buddies (their back paintings) and the pupil (the back of his head, a seatbelt over his shoulder), all buckled.
function kCabin(p) { const g = nG(p);
  g.win = xClip(g, ["path", {d: "M150 170 Q810 120 1470 170 L1600 560 Q810 590 20 560 Z"}]);
  // the car's body round the windscreen: roof, pillars, dashboard
  el("path", {d: "M-300 -200 H1920 V1300 H-300 Z M150 170 Q810 120 1470 170 L1600 560 Q810 590 20 560 Z", fill: "#3c3f58", "fill-rule": "evenodd"}, g);
  el("path", {d: "M150 170 Q810 120 1470 170 L1600 560 Q810 590 20 560 Z", fill: "none", stroke: INK, "stroke-width": 10}, g);
  el("path", xA({d: "M-200 560 Q810 600 1820 560 L1820 760 Q810 700 -200 760 Z", fill: "#2b2d42", "stroke-width": 8}), g);
  el("path", {d: "M760 90 h100 v40 h-100 z", fill: "#212529", stroke: INK, "stroke-width": 5}, g);   // the mirror
  g.unit = nG(g, {transform: "translate(990 548)"}); el("rect", xA({x: -54, y: -40, width: 108, height: 56, rx: 10, fill: "#212529", "stroke-width": 5}), g.unit);
  g.scr = el("rect", {x: -38, y: -30, width: 50, height: 34, rx: 5, fill: "#0b3d2e"}, g.unit); g.led = el("circle", {cx: 34, cy: -13, r: 8, fill: "#38b000"}, g.unit); g.unitP = [990, 520];
  g.tick = nG(g.unit, {opacity: 0}); el("path", {d: "M-28 -14 L-16 -2 L2 -24", stroke: "#5ef2c2", "stroke-width": 6, fill: "none", "stroke-linecap": "round"}, g.tick);
  // front seats: the driver (right-hand drive: on the right) and the empty passenger seat
  const seat = (x, who) => { const s = nG(g); el("rect", xA({x: x - 150, y: 610, width: 300, height: 420, rx: 60, fill: "#4a4e69", "stroke-width": 8}), s); el("rect", xA({x: x - 80, y: 530, width: 160, height: 100, rx: 34, fill: "#5c6079", "stroke-width": 7}), s);
    if (who) { el("path", xA({d: `M${x - 120} 700 Q${x - 110} 620 ${x} 612 Q${x + 110} 620 ${x + 120} 700 Z`, fill: "#2a9d8f", "stroke-width": 6}), s); el("circle", xA({cx: x, cy: 560, r: 62, fill: "#2b2118", "stroke-width": 6}), s); el("rect", xA({x: x - 80, y: 590, width: 160, height: 60, rx: 24, fill: "#5c6079", "stroke-width": 6}), s); }
    return s; };
  g.drv = seat(1180, true); seat(440, false);
  // the back seat across the bottom, the buddies and the pupil sitting on it
  g.back = nG(g); el("rect", xA({x: -200, y: 900, width: 2020, height: 300, rx: 40, fill: "#6d6875", "stroke-width": 8}), g.back);
  g.ride = nG(g); g.bud = ["pip", "momo", "basil"].map(w => xBud(g.ride, w, false));
  g.kid = nG(g.ride); el("path", xA({d: "M-120 140 Q-118 20 0 6 Q118 20 120 140 Z", fill: "#3a86ff", "stroke-width": 7}), g.kid); el("circle", xA({cy: -60, r: 86, fill: "#3d2c1e", "stroke-width": 7}), g.kid);
  el("ellipse", xA({cx: -84, cy: -50, rx: 14, ry: 22, fill: "#f1c27d", "stroke-width": 5}), g.kid); el("ellipse", xA({cx: 84, cy: -50, rx: 14, ry: 22, fill: "#f1c27d", "stroke-width": 5}), g.kid);
  el("path", {d: "M-80 30 L70 140", stroke: INK, "stroke-width": 24, "stroke-linecap": "round"}, g.kid); el("path", {d: "M-80 30 L70 140", stroke: "#6c757d", "stroke-width": 16, "stroke-linecap": "round"}, g.kid);
  g.bag = nG(g.ride); el("rect", xA({x: -70, y: -90, width: 140, height: 150, rx: 26, fill: "#e63946", "stroke-width": 7}), g.bag); el("path", xA({d: "M-40 -90 Q0 -150 40 -90", fill: "none", "stroke-width": 12}), g.bag); el("rect", {x: -46, y: -20, width: 92, height: 50, rx: 12, fill: "#c1121f"}, g.bag);
  g.belts = [0, 1, 2].map(() => { const b = nG(g.ride); el("path", {d: "M-48 -70 L52 60", stroke: INK, "stroke-width": 20, "stroke-linecap": "round"}, b); el("path", {d: "M-48 -70 L52 60", stroke: "#6c757d", "stroke-width": 12, "stroke-linecap": "round"}, b); return b; });
  g.place = (t, o = {}) => { const X = o.X || [230, 560, 1390], H = o.H || 300; ["pip", "momo", "basil"].forEach((w, i) => { xShow(g.bud[i], X[i], 1040, H, "back", t); tf(g.belts[i], `translate(${X[i] + (i === 2 ? -10 : 0)} ${1040 - H * .3}) scale(${H / 300})`); });
    tf(g.kid, `translate(${o.kx || 960} 960)`); tf(g.bag, `translate(${(o.kx || 960) + 190} 1000)`); };
  return g; }
// the road ahead in the windscreen (perspective): sky, city, lanes converging to (VX, HY), dashes rushing at the camera with `off`, and the
// gantry at distance d (1 = far on the horizon, 0 = overhead); g.run(off, d)
function kRoadAhead(p, o = {}) { const g = nG(p); const VX = 810, HY = 330; kSky(g, HY); kCity(g, HY, "#6d5a9c");
  el("path", {d: `M${VX - 40} ${HY} L-600 1200 H2200 L${VX + 40} ${HY} Z`, fill: K27.road}, g);
  el("path", {d: `M${VX - 40} ${HY} L-600 1200 M${VX + 40} ${HY} L2200 1200`, stroke: "#f4d35e", "stroke-width": 10}, g);
  g.dash = [0, 1].map(sx => { const q = nG(g); q.d = []; for (let i = 0; i < 8; i++) q.d.push(el("path", {fill: K27.lane}, q)); q.sx = sx ? .19 : -.19; return q; });
  g.lamps = []; for (let i = 0; i < 6; i++) { const l = nG(g); el("rect", {x: -6, y: -300, width: 12, height: 300, fill: "#6c757d"}, l); el("rect", {x: -50, y: -310, width: 56, height: 14, rx: 6, fill: "#fff3b0"}, l); el("circle", {cx: -22, cy: -300, r: 40, fill: "#ffe8a3", opacity: .25}, l); g.lamps.push(l); }
  g.behind = nG(g); g.gan = kGantryF(g, 1100, 560, 3); g.front = nG(g);
  // the family car seen from behind (a chase view, or driving away), in the middle lane
  if (o.car) { g.car = kCarRear(g.front, K27.car, true); }
  const P = z => 1 / (.12 + 2.2 * z);   // z: 0 = at the camera, 1 = far
  g.S = z => P(z) * .35; g.at = (z, x, y) => { const s = g.S(z); return [VX + x * s, HY + 330 * s + y * s]; };   // a point (x, y) in gantry units at depth z
  g.antAt = () => g.at(g.d, -60, -484); g.carTop = () => { const s = g.S(g.zc); return [VX, HY + 330 * s - 300 * .63 * s]; };
  g.run = (off, d, zc) => { g.d = d; g.zc = zc; g.dash.forEach(q => q.d.forEach((e, i) => { const z0 = ((i / 8 - off) % 1 + 1) % 1, z1 = Math.min(1, z0 + .05), s0 = P(z0), s1 = P(z1);
      const x0 = VX + q.sx * 900 * s0 * .35, y0 = HY + 330 * s0 * .35, x1 = VX + q.sx * 900 * s1 * .35, y1 = HY + 330 * s1 * .35, w0 = 14 * s0 * .35, w1 = 14 * s1 * .35;
      set(e, "d", `M${x0 - w0} ${y0} L${x1 - w1} ${y1} L${x1 + w1} ${y1} L${x0 + w0} ${y0} Z`); op(e, clamp((1 - z0) * 3)); }));
    g.lamps.forEach((l, i) => { const z = (((i / 6) - off * .5) % 1 + 1) % 1, s = P(z) * .35; tf(l, `translate(${VX + (i % 2 ? 1 : -1) * 1500 * s} ${HY + 330 * s}) scale(${s * 2.2})`); op(l, clamp((1 - z) * 4) * clamp(z * 8)); });
    const s = g.S(d); tf(g.gan, `translate(${VX} ${HY + 330 * s}) scale(${s})`); op(g.gan, d < -.02 ? 0 : clamp((1.05 - d) * 5));
    if (g.car) { const sc = g.S(zc); tf(g.car, `translate(${VX} ${HY + 330 * sc}) scale(${.63 * sc})`); (zc < d ? g.front : g.behind).appendChild(g.car); } };
  return g; }
/* the family car on the expressway seen from just behind it (or from a still camera as it drives away), the gantry ahead in front view:
   g.run(t, off, d, zc, tb): off moves the road, d = the gantry's depth, zc = the car's depth; at tb the gantry asks and the unit answers
   (soft arcs from the antenna down to the car, an answer arc back up, BEEP!). o.slow: the replay's slower arcs. */
function kChase(p) { const g = nG(p); g.r = kRoadAhead(g, {car: true}); tf(g.r, "translate(0 300)"); g.waves = kWaves(g, 4); g.ans = kArc(g, K27.ans, 44); g.beep = xWord(g, "BEEP!", "#ffd60a", 120);
  g.run = (t, off, d, zc, tb, o = {}) => { g.r.run(off, d, zc); const A = g.r.antAt(), C = g.r.carTop(); A[1] += 300; C[1] += 300; const sl = o.slow || 1;
    const dir = Math.atan2(C[1] - A[1], C[0] - A[0]) * 180 / Math.PI, R = Math.max(120, Math.hypot(C[0] - A[0], C[1] - A[1]) * 1.1);
    tf(g.waves, `translate(${A[0]} ${A[1]})`); g.waves.run(t, tb - 1.3 * sl, tb - .25 * sl, {dir, spr: 56, R, gap: .4 * sl, life: 1.1 * sl, w: 12});
    const ka = clamp((t - (tb - .3 * sl)) / (.5 * sl)); g.ans.at(C, A, ka, .9); op(g.ans, xIn(t, tb - .3 * sl, tb + .2 * sl) ? 1 : 0);
    xWordRun(g.beep, C[0] + 260, C[1] - 120, t, tb + .2 * sl, 1.2); };
  return g; }

/* ---------- the unit, inside and out ---------- */
// the unit, big (a close-up through the windscreen): a dark box with a small screen and a card slot; g.card slides in the slot; g.scr screen
function kUnitBig(p) { const g = nG(p); el("rect", xA({x: -260, y: -150, width: 520, height: 300, rx: 40, fill: "#212529", "stroke-width": 9}), g);
  el("rect", {x: -230, y: -120, width: 300, height: 170, rx: 20, fill: "#0b3d2e", stroke: "#495057", "stroke-width": 6}, g); g.scr = nG(g, {transform: "translate(-80 -35)"});
  el("rect", xA({x: 110, y: -40, width: 120, height: 22, rx: 8, fill: "#495057", "stroke-width": 4}), g); g.card = nG(g, {transform: "translate(170 -28)"}); el("rect", xA({x: -55, y: -90, width: 110, height: 80, rx: 10, fill: "#ffd166", "stroke-width": 5}), g.card); el("rect", {x: -30, y: -70, width: 30, height: 22, rx: 4, fill: "#e9c46a", stroke: INK, "stroke-width": 3}, g.card);
  el("rect", xA({x: 110, y: -40, width: 120, height: 22, rx: 8, fill: "#495057", "stroke-width": 4}), g);
  g.led = el("circle", {cx: 200, cy: -100, r: 14, fill: "#38b000", stroke: INK, "stroke-width": 4}, g); g.lbl = xT(g, 0, 120, "", 30, "#adb5bd", {class: ""}); return g; }
// a circuit board (top view): green board, copper tracks, chips; w x h centred
function kBoard(p, w = 900, h = 560) { const g = nG(p); el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: 24, fill: K27.board, "stroke-width": 8}), g);
  seed = 9; for (let i = 0; i < 12; i++) { const y = -h / 2 + 40 + rnd() * (h - 80), x = -w / 2 + 30, j = h * .07; el("path", {d: `M${x} ${y} H${x + w * (.13 + rnd() * .33)} l${j} ${rnd() > .5 ? j : -j} H${w / 2 - 30}`, fill: "none", stroke: K27.copper, "stroke-width": 8, opacity: .8}, g); }
  const kx = w / 900, ky = h / 560; [[-200, -80, 160, 110], [150, 60, 130, 130], [-40, 140, 90, 60]].map(([x, y, a, b]) => [x * kx, y * ky, a * kx, b * ky]).forEach(([x, y, a, b]) => { el("rect", xA({x: x - a / 2, y: y - b / 2, width: a, height: b, rx: 8, fill: "#212529", "stroke-width": 5}), g); for (let i = 0; i < 5; i++) { el("rect", {x: x - a / 2 + 10 + i * (a - 20) / 4 - 4, y: y - b / 2 - 12, width: 8, height: 12, fill: "#ced4da"}, g); el("rect", {x: x - a / 2 + 10 + i * (a - 20) / 4 - 4, y: y + b / 2, width: 8, height: 12, fill: "#ced4da"}, g); } });
  return g; }
// a car battery (side view): a black box with two terminals (+ red, - black); bottom at y = 0
function kCarBattery(p, s = 1) { const o = nG(p), g = nG(o, {transform: `scale(${s})`}); el("rect", xA({x: -150, y: -200, width: 300, height: 200, rx: 18, fill: K27.bat, "stroke-width": 8}), g);
  el("rect", {x: -150, y: -200, width: 300, height: 46, rx: 18, fill: "#495057"}, g); el("rect", xA({x: -110, y: -232, width: 44, height: 34, rx: 6, fill: "#e63946", "stroke-width": 5}), g); el("rect", xA({x: 66, y: -232, width: 44, height: 34, rx: 6, fill: "#6c757d", "stroke-width": 5}), g);
  xT(g, -88, -244, "+", 40, "#e63946"); xT(g, 88, -244, "−", 40, "#fff"); xT(g, 0, -80, "car battery", 36, "#fff", {class: ""}); return o; }
// a coin, a stored-value card, a phone with a bank card (the account) and a speedometer
function kCoin(p, r = 44) { const g = nG(p); el("circle", xA({r, fill: "#ffd60a", "stroke-width": 6}), g); el("circle", {r: r * .68, fill: "none", stroke: "#e9b800", "stroke-width": 5}, g); xT(g, 0, r * .3, "¢", r * .9, "#b08900", {class: ""}); return g; }
function kSVCard(p) { const g = nG(p); el("rect", xA({x: -120, y: -76, width: 240, height: 152, rx: 18, fill: "#ffd166", "stroke-width": 6}), g); el("rect", {x: -90, y: -40, width: 52, height: 40, rx: 6, fill: "#e9c46a", stroke: INK, "stroke-width": 3}, g); el("path", {d: "M-90 40 H80", stroke: "#bc6c25", "stroke-width": 8, "stroke-linecap": "round"}, g); return g; }
function kAccount(p) { const g = nG(p); el("rect", xA({x: -80, y: -140, width: 160, height: 280, rx: 26, fill: "#22223b", "stroke-width": 6}), g); el("rect", {x: -64, y: -114, width: 128, height: 220, rx: 12, fill: "#e0fbfc"}, g);
  el("rect", xA({x: -46, y: -80, width: 92, height: 60, rx: 8, fill: "#4361ee", "stroke-width": 4}), g); g.tick = xTick(g, 30); tf(g.tick, "translate(0 40)"); return g; }
function kSpeedo(p) { const g = nG(p); el("circle", xA({r: 130, fill: "#fffaf0", "stroke-width": 8}), g); el("path", {d: "M-96 60 A112 112 0 1 1 96 60", fill: "none", stroke: "#dee2e6", "stroke-width": 18}, g);
  for (let i = 0; i <= 8; i++) { const a = (150 + i * 30) * Math.PI / 180; el("path", {d: `M${Math.cos(a) * 92} ${Math.sin(a) * 92} L${Math.cos(a) * 112} ${Math.sin(a) * 112}`, stroke: INK, "stroke-width": 5}, g); }
  g.ndl = nG(g); el("path", {d: "M0 0 L0 -100", stroke: "#e63946", "stroke-width": 10, "stroke-linecap": "round"}, g.ndl); el("circle", {r: 16, fill: INK}, g); xT(g, 0, 90, "steady", 30, "#2d6a4f", {class: ""}); tf(g.ndl, "rotate(10)"); return g; }
// an HDB letterbox (one door) and a letter
function kLetterbox(p) { const g = nG(p); el("rect", xA({x: -150, y: -200, width: 300, height: 400, rx: 14, fill: "#ced4da", "stroke-width": 8}), g); el("rect", {x: -100, y: -150, width: 200, height: 20, rx: 8, fill: INK}, g); el("circle", {cx: 100, cy: 40, r: 14, fill: "#6c757d"}, g); xT(g, 0, 140, "#●●-●●●", 34, "#495057", {class: ""}); return g; }
function kLetter(p) { const g = nG(p); el("rect", xA({x: -90, y: -56, width: 180, height: 112, rx: 8, fill: "#fff", "stroke-width": 6}), g); el("path", {d: "M-90 -56 L0 10 L90 -56", fill: "none", stroke: INK, "stroke-width": 5}, g); return g; }
// a clock face showing h:m
function kClock(p, r = 110) { const g = nG(p); el("circle", xA({r, fill: "#fff", "stroke-width": 8}), g); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; el("circle", {cx: Math.cos(a) * r * .8, cy: Math.sin(a) * r * .8, r: 5, fill: INK}, g); }
  g.h = el("path", {d: `M0 0 L0 ${-r * .48}`, stroke: INK, "stroke-width": 10, "stroke-linecap": "round"}, g); g.m = el("path", {d: `M0 0 L0 ${-r * .72}`, stroke: "#e63946", "stroke-width": 7, "stroke-linecap": "round"}, g); el("circle", {r: 10, fill: INK}, g);
  g.set = (hh, mm) => { tf(g.h, `rotate(${(hh % 12) * 30 + mm * .5})`); tf(g.m, `rotate(${mm * 6})`); }; g.set(8, 0); return g; }
// a satellite, small (solar panels and a dish)
function kSat(p, s = 1) { const o = nG(p), g = nG(o, {transform: `scale(${s})`}); [-1, 1].forEach(d => { el("rect", xA({x: d > 0 ? 50 : -170, y: -30, width: 120, height: 60, fill: "#4361ee", "stroke-width": 5}), g); for (let i = 1; i < 4; i++) el("path", {d: `M${(d > 0 ? 50 : -170) + i * 30} -30 V30`, stroke: "#a2d2ff", "stroke-width": 3}, g); });
  el("rect", xA({x: -46, y: -46, width: 92, height: 92, rx: 10, fill: "#ffd166", "stroke-width": 6}), g); el("path", xA({d: "M-20 46 Q0 86 20 46", fill: "#dee2e6", "stroke-width": 5}), g); return o; }
// the new on-board unit (front view: a touchscreen) with a message
function kOBU(p) { const g = nG(p); el("rect", xA({x: -170, y: -110, width: 340, height: 220, rx: 30, fill: "#212529", "stroke-width": 8}), g); el("rect", {x: -146, y: -86, width: 292, height: 172, rx: 16, fill: "#e0fbfc"}, g);
  g.msg = nG(g); xT(g.msg, 0, -10, "ERP", 54, "#1d4e89", {class: ""}); const tk = xTick(g.msg, 26); tf(tk, "translate(0 44)"); return g; }
// a blue oval painted on the road (an ERP 2 charging-location marking), seen in perspective
function kOval(p, w = 300) { const g = nG(p); el("ellipse", {rx: w / 2, ry: w * .16, fill: "none", stroke: "#fff", "stroke-width": 22}, g); el("ellipse", {rx: w / 2, ry: w * .16, fill: "none", stroke: K27.oval, "stroke-width": 14}, g); return g; }
// a small car icon (side view) for the row of 100; g.on(k) lights its new unit
function kMiniCar(p, col) { const g = nG(p); el("path", xA({d: "M-38 -6 Q-40 -20 -28 -22 L-16 -24 L-6 -38 H14 L26 -24 L36 -22 Q42 -18 40 -6 Z", fill: col, "stroke-width": 3}), g);
  [-22, 24].forEach(x => el("circle", {cx: x, cy: -4, r: 7, fill: INK}, g)); g.led = el("circle", {cx: 20, cy: -27, r: 6, fill: "#5ef2c2", stroke: INK, "stroke-width": 2, opacity: 0}, g); return g; }

/* ---------- the world: toll plazas, transponders, a fare gate, a vet ---------- */
// a toll plaza (front view, generic: no logo): a canopy over 4 lanes with booths; a barrier in lane i (g.bar(k) lifts it); a reader over lane 1
function kPlaza(p) { const g = nG(p); el("rect", {x: -900, y: 0, width: 1800, height: 600, fill: K27.road}, g);
  el("rect", xA({x: -860, y: -560, width: 1720, height: 110, rx: 12, fill: "#f8f9fa", "stroke-width": 8}), g); el("rect", {x: -860, y: -470, width: 1720, height: 20, fill: "#2a9d8f"}, g);
  xT(g, 0, -486, "TOLL PLAZA", 56, "#1d3557", {class: ""});
  [-640, -213, 213, 640].forEach((x, i) => { el("rect", xA({x: x + 140, y: -450, width: 40, height: 450, fill: "#dee2e6", "stroke-width": 5}), g); el("rect", xA({x: x + 110, y: -260, width: 100, height: 260, rx: 10, fill: "#e9ecef", "stroke-width": 6}), g); el("rect", {x: x + 124, y: -230, width: 72, height: 60, rx: 6, fill: K27.glass}, g); });
  g.rd = nG(g, {transform: "translate(-213 -440)"}); el("rect", xA({x: -16, y: 0, width: 32, height: 40, fill: "#868e96", "stroke-width": 4}), g.rd); el("rect", xA({x: -70, y: 36, width: 140, height: 70, rx: 12, fill: "#fff", "stroke-width": 6}), g.rd); el("rect", {x: -50, y: 52, width: 100, height: 36, rx: 6, fill: "#495057"}, g.rd); g.rdP = [-213, -340];
  g.barG = nG(g, {transform: "translate(-80 -120)"}); el("rect", xA({x: -20, y: -10, width: 40, height: 130, fill: "#ffd60a", "stroke-width": 5}), g.barG);
  g.arm = nG(g.barG); el("rect", xA({x: -260, y: -14, width: 260, height: 28, rx: 10, fill: "#fff", "stroke-width": 5}), g.arm); for (let i = 0; i < 4; i++) el("rect", {x: -250 + i * 64, y: -12, width: 30, height: 24, fill: "#e63946"}, g.arm);
  g.bar = k => tf(g.arm, `rotate(${80 * k})`);
  for (let i = 0; i < 5; i++) el("rect", {x: -880 + i * 427, y: 40, width: 16, height: 560, fill: K27.lane, opacity: .7}, g); return g; }
// a car from the front (for the toll lanes): body, windscreen with a sticker or a transponder (g.tag), headlights
function kCarFront(p, col = "#f4a261", tag = "sticker", o = {}) { const g = nG(p);
  el("path", xA({d: "M-230 -30 Q-240 -150 -180 -160 L-140 -260 Q-130 -280 -100 -280 H100 Q130 -280 140 -260 L180 -160 Q240 -150 230 -30 Z", fill: col, "stroke-width": 8}), g);
  el("path", {d: "M-118 -262 H118 L152 -170 H-152 Z", fill: K27.glass, opacity: .85, stroke: INK, "stroke-width": 5}, g);
  if (o.people !== false) { const w = xClip(g, ["path", {d: "M-118 -262 H118 L152 -170 H-152 Z"}]); el("circle", xA({cx: 20, cy: -214, r: 22, fill: "#f1c27d", "stroke-width": 3}), w); el("path", {d: "M-2 -222 Q20 -250 42 -222 Q20 -236 -2 -222 Z", fill: "#3d2c1e"}, w);
    el("circle", xA({cx: -66, cy: -200, r: 30, fill: "#c68642", "stroke-width": 4}), w); el("path", {d: "M-96 -206 Q-66 -246 -36 -206 Q-66 -222 -96 -206 Z", fill: "#2b2118"}, w); el("rect", xA({x: -100, y: -172, width: 68, height: 30, rx: 10, fill: "#2a9d8f", "stroke-width": 3}), w);
    el("path", {d: "M-118 -262 H118 L152 -170 H-152 Z", fill: "#fff", opacity: .2}, w); }
  [-1, 1].forEach(s => el("ellipse", xA({cx: s * 160, cy: -110, rx: 34, ry: 24, fill: "#fff3b0", "stroke-width": 5}), g)); g.plate = nG(g, {transform: "translate(0 -80)"}); el("rect", xA({x: -96, y: -24, width: 192, height: 48, rx: 8, fill: "#212529", "stroke-width": 5}), g.plate); tx(g.plate, {x: 0, y: 12, "text-anchor": "middle", "font-size": 32, "font-weight": 700, fill: "#fff", "letter-spacing": 3}, "●●● ●●●●");
  [-150, 150].forEach(x => el("rect", xA({x: x - 34, y: -40, width: 68, height: 60, rx: 14, fill: "#212529", "stroke-width": 6}), g));
  g.tag = nG(g, {transform: tag === "sticker" ? "translate(80 -236)" : "translate(0 -240)"});
  if (tag === "sticker") { el("rect", xA({x: -24, y: -14, width: 48, height: 28, rx: 5, fill: "#fff", "stroke-width": 3}), g.tag); el("rect", {x: -18, y: -8, width: 22, height: 16, fill: "#2a9d8f"}, g.tag); }
  else if (tag !== "none") { el("rect", xA({x: -30, y: -12, width: 60, height: 30, rx: 8, fill: "#f8f9fa", "stroke-width": 3}), g.tag); el("circle", {cx: 16, cy: 3, r: 5, fill: "#38b000"}, g.tag); }
  return g; }
// a big FASTag-style sticker (generic: no logo), and a big E-ZPass-style transponder (generic: no logo), for close-ups
function kSticker(p) { const g = nG(p); el("rect", xA({x: -200, y: -120, width: 400, height: 240, rx: 20, fill: "#fff", "stroke-width": 7}), g); el("rect", {x: -170, y: -90, width: 170, height: 180, rx: 12, fill: "#2a9d8f"}, g);
  el("path", {d: "M30 -70 H160 M30 -30 H160 M30 10 H130", stroke: "#adb5bd", "stroke-width": 14, "stroke-linecap": "round"}, g); g.coil = el("path", {d: "M-108 -8 H-150 V-70 H-20 V70 H-150 V8 H-108", fill: "none", stroke: K27.copper, "stroke-width": 7, "stroke-linejoin": "round"}, g); el("rect", {x: -110, y: -16, width: 34, height: 32, rx: 4, fill: "#212529", stroke: INK, "stroke-width": 3}, g);   /* FIX 12 Dec 2026: the coil's two ends run into the chip */
  xT(g, 50, 80, "RFID tag", 34, "#495057", {class: ""}); return g; }
function kTransponder(p) { const g = nG(p); el("rect", xA({x: -160, y: -90, width: 320, height: 180, rx: 36, fill: "#f8f9fa", "stroke-width": 7}), g); el("rect", {x: -120, y: -54, width: 240, height: 108, rx: 18, fill: "#dee2e6"}, g);
  g.led = el("circle", {cx: 110, cy: -56, r: 14, fill: "#38b000", stroke: INK, "stroke-width": 4}, g); xT(g, 0, 16, "transponder", 34, "#495057", {class: ""}); return g; }
// an overhead toll antenna on a simple frame across one lane (front view), ground y = 0; g.antP = the antenna point
function kTollFrame(p, w = 900, H = 560, label) { const g = nG(p); [-1, 1].forEach(s => el("rect", xA({x: s * w / 2 - 20, y: -H, width: 40, height: H, fill: "#ced4da", "stroke-width": 6}), g));
  el("rect", xA({x: -w / 2 - 40, y: -H - 50, width: w + 80, height: 56, rx: 10, fill: "#6c757d", "stroke-width": 7}), g);
  const a = kAntBox(g, 1.1); tf(a, `translate(-80 ${-H})`); g.antP = [-80, -H + 85]; const c = kCamBox(g, 1); tf(c, `translate(120 ${-H})`); g.camP = [120, -H + 50];
  if (label) { const q = nG(g); el("rect", xA({x: -150, y: -H - 130, width: 300, height: 70, rx: 12, fill: "#1d3557", "stroke-width": 5}), q); tx(q, {x: 0, y: -H - 82, "text-anchor": "middle", "font-size": 40, "font-weight": 700, fill: "#fff"}, label); }
  el("rect", {x: -900, y: 0, width: 1800, height: 500, fill: K27.road}, g); [-1, 1].forEach(s => el("rect", {x: s * w / 2 - 8, y: 0, width: 16, height: 500, fill: "#f4d35e"}, g)); return g; }
// an MRT fare gate (side view, generic: no logo): a cabinet with a card reader on top, two low paddles; g.rd = the reader point
function kGate(p) { const g = nG(p); el("rect", xA({x: -110, y: -380, width: 220, height: 380, rx: 30, fill: "#dee2e6", "stroke-width": 8}), g); el("rect", {x: -110, y: -380, width: 220, height: 60, rx: 30, fill: "#adb5bd"}, g);
  g.rdr = nG(g, {transform: "translate(0 -400)"}); el("rect", xA({x: -80, y: -24, width: 160, height: 48, rx: 14, fill: "#ffd166", "stroke-width": 6}), g.rdr); el("circle", {r: 14, fill: "none", stroke: "#bc6c25", "stroke-width": 5}, g.rdr);
  g.pad = nG(g, {transform: "translate(110 -240)"}); el("path", xA({d: "M0 -60 Q150 -70 170 0 Q150 70 0 60 Z", fill: "#e63946", "fill-opacity": .75, "stroke-width": 6}), g.pad);
  g.light = el("circle", {cx: -60, cy: -300, r: 16, fill: "#adb5bd", stroke: INK, "stroke-width": 4}, g); return g; }
// a contactless card cut open: a tiny chip and a loop antenna round the edge
function kCardCut(p) { const g = nG(p); el("rect", xA({x: -260, y: -165, width: 520, height: 330, rx: 34, fill: "#e0fbfc", "stroke-width": 8}), g);
  /* FIX 12 Dec 2026: the antenna's turns end in the chip (they were closed loops that never touched it) */
  g.loop = el("g", {fill: "none", stroke: K27.copper, "stroke-width": 10, "stroke-linejoin": "round"}, g); el("path", {d: "M-150 -30 H-220 V-125 H220 V125 H-220 V10 H-150"}, g.loop); el("path", {d: "M-100 20 V105 H200 V-105 H-200 V-60 H-130 V-40", "stroke-width": 8}, g.loop);
  g.chip = nG(g, {transform: "translate(-120 -10)"}); el("rect", xA({x: -42, y: -34, width: 84, height: 68, rx: 10, fill: "#ffd166", "stroke-width": 5}), g.chip); el("path", {d: "M-42 0 H42 M0 -34 V34", stroke: "#bc6c25", "stroke-width": 4}, g.chip); return g; }
// a calm cat lying down (side view, facing right) with a vet's hand-held scanner above it
function kCat(p) { const g = nG(p); el("path", xA({d: "M-200 0 Q-230 -90 -150 -120 Q-40 -150 80 -120 Q140 -110 150 -60 L170 0 Z", fill: "#f4a261", "stroke-width": 7}), g);
  [-160, -90, -20].forEach(x => el("path", {d: `M${x} -118 q10 30 0 60`, stroke: "#d4823c", "stroke-width": 10, fill: "none", "stroke-linecap": "round"}, g));
  el("path", xA({d: "M-200 -20 Q-290 -30 -300 -110 Q-296 -130 -280 -120 Q-270 -60 -200 -50 Z", fill: "#f4a261", "stroke-width": 6}), g);
  const h = nG(g, {transform: "translate(170 -120)"}); el("circle", xA({r: 74, fill: "#f4a261", "stroke-width": 7}), h); el("path", xA({d: "M-56 -40 L-50 -110 L-6 -66 Z M56 -40 L50 -110 L6 -66 Z", fill: "#f4a261", "stroke-width": 6}), h);
  el("path", {d: "M-34 -6 Q-22 4 -10 -6 M10 -6 Q22 4 34 -6", stroke: INK, "stroke-width": 5, fill: "none", "stroke-linecap": "round"}, h); el("path", {d: "M-8 16 L8 16 L0 26 Z", fill: "#e5989b"}, h); g.spot = [-60, -110]; return g; }
function kScanner(p) { const g = nG(p); el("rect", xA({x: -24, y: 0, width: 48, height: 150, rx: 18, fill: "#495057", "stroke-width": 6}), g); el("rect", xA({x: -130, y: -150, width: 260, height: 160, rx: 40, fill: "#f8f9fa", "stroke-width": 7}), g);
  g.scr = nG(g); el("rect", {x: -100, y: -124, width: 200, height: 76, rx: 10, fill: "#0b3d2e"}, g.scr); g.txt = tx(g.scr, {x: 0, y: -74, "text-anchor": "middle", "font-size": 30, "font-weight": 700, fill: "#5ef2c2"}, ""); return g; }
// the microchip capsule (glass, the size of a grain of rice) beside a grain of rice, drawn big
function kCapsule(p) { const g = nG(p); el("rect", xA({x: -120, y: -36, width: 240, height: 72, rx: 36, fill: "#e0fbfc", "fill-opacity": .7, "stroke-width": 6}), g);
  el("path", {d: "M-80 0 c10 -20 20 20 30 0 s20 -20 30 0 s20 20 30 0 s20 -20 30 0 H52", fill: "none", stroke: K27.copper, "stroke-width": 7}, g);   /* FIX: the coil runs into the chip */ el("rect", {x: 50, y: -16, width: 40, height: 32, rx: 4, fill: "#495057"}, g);
  el("path", {d: "M-90 -20 H60", stroke: "#fff", "stroke-width": 8, opacity: .8, "stroke-linecap": "round"}, g); return g; }
function kRice(p) { const g = nG(p); el("ellipse", xA({rx: 120, ry: 38, fill: "#fffcf2", "stroke-width": 6}), g); el("path", {d: "M-80 -10 Q0 -30 80 -10", stroke: "#e9ecef", "stroke-width": 8, fill: "none"}, g); return g; }
// a green man (pedestrian crossing light) and a closed gadget with a crossed-out screwdriver
function kGreenMan(p) { const g = nG(p); el("rect", xA({x: -90, y: -150, width: 180, height: 300, rx: 24, fill: "#212529", "stroke-width": 7}), g); el("circle", {cy: -70, r: 56, fill: "#343a40"}, g); el("circle", {cy: 70, r: 56, fill: "#0b3d2e"}, g);
  const m = nG(g, {transform: "translate(0 70)"}); el("circle", {cy: -34, r: 10, fill: "#38f07a"}, m); el("path", {d: "M0 -22 L-4 10 M-4 10 L-20 36 M-4 10 L14 36 M0 -14 L-20 2 M0 -14 L18 0", stroke: "#38f07a", "stroke-width": 9, "stroke-linecap": "round", fill: "none"}, m); return g; }
function kGadget(p) { const g = nG(p); el("rect", xA({x: -130, y: -90, width: 260, height: 180, rx: 30, fill: "#90e0ef", "stroke-width": 7}), g); [-90, 90].forEach(x => [-50, 50].forEach(y => el("circle", {cx: x, cy: y, r: 8, fill: "#495057"}, g)));
  const s = nG(g, {transform: "translate(90 -110) rotate(35)"}); el("rect", xA({x: -12, y: -110, width: 24, height: 110, rx: 6, fill: "#ffd166", "stroke-width": 5}), s); el("rect", xA({x: -6, y: 0, width: 12, height: 90, fill: "#adb5bd", "stroke-width": 4}), s);
  const c = xCross(g, 60); tf(c, "translate(90 -40)"); return g; }
// a Christmas tree (Singapore street) and a palm tree; snowflakes; a snowman-free snowy street lamp in New York
function kXTree(p, h = 360) { const g = nG(p); el("rect", xA({x: -20, y: -60, width: 40, height: 60, fill: "#7f5539", "stroke-width": 5}), g);
  [[0, h * .42, .5], [1, h * .3, .75], [2, h * .2, 1]].forEach(([i, w, k]) => el("path", xA({d: `M0 ${-h + i * h * .22} L${w} ${-h * .3 + i * h * .12} H${-w} Z`, fill: "#2d6a4f", "stroke-width": 6}), g));
  seed = 5; for (let i = 0; i < 9; i++) el("circle", {cx: (rnd() - .5) * h * .5, cy: -h * .3 - rnd() * h * .55, r: 10, fill: ["#e63946", "#ffd60a", "#4cc9f0"][i % 3], stroke: INK, "stroke-width": 2}, g);
  pStar(nG(g, {transform: `translate(0 ${-h})`}), 30, "#ffd60a"); return g; }
function kPalm(p, h = 420) { const g = nG(p); el("path", xA({d: `M-14 0 Q-30 ${-h * .5} 0 ${-h} L18 ${-h} Q-4 ${-h * .5} 14 0 Z`, fill: "#bc6c25", "stroke-width": 5}), g);
  for (let i = 0; i < 6; i++) { const a = -150 + i * 30; el("path", xA({d: `M0 ${-h} q${Math.cos(a * Math.PI / 180) * 120} ${Math.sin(a * Math.PI / 180) * 60 - 20} ${Math.cos(a * Math.PI / 180) * 200} ${Math.sin(a * Math.PI / 180) * 120 + 40}`, fill: "none", stroke: "#2d6a4f", "stroke-width": 26}), g); } return g; }
