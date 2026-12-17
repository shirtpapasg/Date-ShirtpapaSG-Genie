/* ep28xmas/draw28.js: EP28's own drawings ("Why is Christmas hot in Singapore but cold in New York?"). Load after ep28xmas/lib28.js and
   ep28xmas/kit28.js. Rule 9: drawn but true: the Sun's light is a bundle of parallel rays; its footprint on the ground is small when it comes
   straight down and about twice as long at New York's December noon slant (26 degrees above the horizon); the Earth's axis is tilted
   23.4 degrees, and in December the north leans away from the Sun. The fir is a conifer (needle-like leaves, a cone shape), the reindeer
   has antlers, a pale neck mane, thick fur and wide split hooves. The Kerala Christmas star is a paper star lantern with tails.
   Rule 3: gentle; no religious images beyond the plain words of the script; Santa is never drawn (the story is only named).
   Every frame depends only on t. */

const ICE = "#e0fbfc", NIGHT1 = "#0b1d3a", NIGHT2 = "#1b3a6b", GOLD = "#ffd166", LEAF = "#2d6a4f";
const dB = (p, c1, c2) => xBg(p, xGrad([[0, c1], [1, c2]]));
const dW = (seg, w, f) => xW(seg, w, f);
// a snowflake (six arms), radius r
function dFlake(p, r) { const g = el("g", {}, p); let d = "";
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, c = Math.cos(a), s2 = Math.sin(a), P = (u, v) => `${(c * u - s2 * v).toFixed(1)} ${(s2 * u + c * v).toFixed(1)}`;
    d += `M0 0 L${P(r, 0)} M${P(r * .5, 0)} L${P(r * .72, r * .22)} M${P(r * .5, 0)} L${P(r * .72, -r * .22)} `; }
  el("path", {d, stroke: INK, "stroke-width": r * .18, "stroke-linecap": "round", fill: "none"}, g); el("path", {d, stroke: "#fff", "stroke-width": r * .1, "stroke-linecap": "round", fill: "none"}, g); return g; }
// falling snow over the whole screen: n flakes; g.run(t, k) (k = how much snow shows)
function dSnow(p, n = 40, sd = 3, big = 1) { const g = el("g", {}, p); seed = sd; g.f = [];
  for (let i = 0; i < n; i++) { const z = .4 + rnd() * .9; g.f.push({e: dFlake(el("g", {}, g), 14 * z * big), x: -150 + rnd() * 1920, y0: rnd() * 1100, v: 60 + 90 * z, w: rnd() * 6, z}); }
  g.run = (t, k = 1) => { op(g, k); g.f.forEach(o => { const y = ((o.y0 + t * o.v) % 1150) - 80, x = o.x + 30 * Math.sin(t * .8 + o.w); tf(o.e, `translate(${x} ${y}) rotate(${t * 30 * (o.z - .8)})`); }); }; return g; }
// the Sun: a glowing disc with soft rays, radius r; g.run(t) turns the rays slowly
function dSun(p, r = 120) { const g = el("g", {}, p);
  g.glow = el("circle", {r: r * 2.4, fill: xGrad([[0, "#fff3b0", .9], [.4, "#ffd166", .45], [1, "#ffd166", 0]], "radialGradient", {cx: .5, cy: .5, r: .5})}, g);
  g.rays = el("g", {}, g); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; el("path", {d: `M${Math.cos(a - .09) * r * 1.08} ${Math.sin(a - .09) * r * 1.08} L${Math.cos(a) * r * 1.6} ${Math.sin(a) * r * 1.6} L${Math.cos(a + .09) * r * 1.08} ${Math.sin(a + .09) * r * 1.08} Z`, fill: "#ffb703", stroke: INK, "stroke-width": 4, "stroke-linejoin": "round"}, g.rays); }
  el("circle", {r, fill: xGrad([[0, "#fff3b0"], [.6, "#ffd166"], [1, "#fb8500"]], "radialGradient", {cx: .4, cy: .35, r: .8}), stroke: INK, "stroke-width": 6}, g);
  /* FIX 17 Dec (round 2): the Sun always moves, whether or not its scene calls run: the rays turn and breathe, the glow pulses (kit_fixes.js KF) */
  g.run = t => { tf(g.rays, `rotate(${((t * 10) % 360).toFixed(2)}) scale(${(1 + .06 * Math.sin(t * 2.4)).toFixed(4)})`); tf(g.glow, `scale(${(1 + .09 * Math.sin(t * 2.4 + .9)).toFixed(4)})`); };
  g.run(0); return typeof KF !== "undefined" ? KF.add(g, g.run) : g; }
// a sunbeam: a bundle of parallel rays coming down at elevation `elev` (degrees above the ground) onto the ground line y = 0, hitting the
// ground centred on x = 0. W = the beam's width (the same in every place, rule 9). Its footprint on the ground = W / sin(elev).
// g.set(elev, k, hot): k 0..1 = how far down the rays have come; hot 0..1 = the glow of the spot
function dBeam(p, W = 220) { const g = el("g", {}, p); g.W = W;
  g.body = el("path", {fill: "#fff3b0", opacity: .55}, g); g.rays = [0, 1, 2, 3, 4].map(() => el("path", {stroke: "#ffb703", "stroke-width": 7, "stroke-linecap": "round", fill: "none"}, g));
  g.spot = el("ellipse", {fill: xGrad([[0, "#fff3b0", 1], [.6, "#ffd166", .85], [1, "#fb8500", .2]], "radialGradient", {cx: .5, cy: .5, r: .5}), stroke: "#fb8500", "stroke-width": 5}, g);
  g.lab = el("g", {}, g);
  g.set = (elev, k = 1, hot = 1) => { const a = elev * Math.PI / 180, L = 1400, dx = -Math.cos(a), dy = -Math.sin(a), nx = Math.sin(a), ny = -Math.cos(a), F = W / Math.sin(a);
    // the beam's two edges meet the ground at -F/2 and +F/2
    const e1 = [-F / 2, 0], e2 = [F / 2, 0], tip = L * (1 - k), q = (e, s) => [e[0] + dx * s, e[1] + dy * s];
    const A = q(e1, L), B = q(e2, L), C = q(e2, tip), D = q(e1, tip);
    set(g.body, "d", `M${A[0]} ${A[1]} L${B[0]} ${B[1]} L${C[0]} ${C[1]} L${D[0]} ${D[1]} Z`);
    g.rays.forEach((r, i) => { const u = -F / 2 + F * (i + .5) / 5, s0 = [u, 0], a1 = q(s0, L), a2 = q(s0, tip + 30); set(r, "d", `M${a1[0]} ${a1[1]} L${a2[0]} ${a2[1]}`); });
    set(g.spot, "rx", F / 2); set(g.spot, "ry", 22); op(g.spot, k > .97 ? hot : 0); g.F = F; }; g.set(90, 0, 0); return g; }
// a string of LED lights along a polyline of points; g.glow(k) 0 off .. 1 on; g.run(t) twinkles a little (only when on)
function dLights(p, pts, n, o = {}) { const g = el("g", {}, p), C = o.cols || ["#ff595e", "#ffca3a", "#8ac926", "#1982c4", "#ff8fab", "#ffffff"];
  const d = "M" + pts.map(q => q.join(" ")).join(" L"); el("path", {d, stroke: INK, "stroke-width": o.wire || 5, fill: "none"}, g);
  const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(L); tot += L; }
  const at = u => { let s = u * tot; for (let i = 0; i < seg.length; i++) { if (s <= seg[i] || i === seg.length - 1) { const k = s / seg[i]; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; } s -= seg[i]; } };
  const r = o.r || 12; g.b = []; for (let i = 0; i < n; i++) { const [x, y] = at((i + .5) / n), c = C[i % C.length], b = el("g", {transform: `translate(${x} ${y})`}, g);
    const h = el("circle", {r: r * 2.6, fill: c, filter: "url(#blur)", opacity: 0}, b); el("rect", {x: -r * .45, y: -r * 1.1, width: r * .9, height: r * .7, fill: "#495057"}, b);
    const bulb = el("ellipse", {cy: r * .5, rx: r * .75, ry: r, fill: c, stroke: INK, "stroke-width": 3}, b); g.b.push({h, bulb, c, i}); }
  g.glow = k => g.b.forEach(o2 => { op(o2.h, .8 * k); set(o2.bulb, "fill", mix("#6c757d", o2.c, k)); });
  g.run = (t, k = 1) => g.b.forEach(o2 => op(o2.h, k * (.55 + .35 * Math.sin(t * 3 + o2.i * 1.7)))); g.glow(1); return g; }
// a Kerala Christmas star lantern (a paper star with a glow and two paper tails); r = the star's radius
function dStar(p, r = 120, col = "#ff4d6d") { const g = el("g", {}, p);
  g.halo = el("circle", {r: r * 1.9, fill: "#fff3b0", filter: "url(#blur)", opacity: .7}, g);
  [-.35, .35].forEach((x, i) => el("path", xA({d: `M${x * r} ${r * .55} Q${x * r * 1.4} ${r * 1.4} ${x * r * .8} ${r * 2.3} L${x * r * .8 + (i ? 16 : -16)} ${r * 2.2} Q${x * r * 1.2} ${r * 1.4} ${x * r * .6} ${r * .55} Z`, fill: "#ffd166", "stroke-width": 4}), g));
  const P = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; P.push(`${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`); }
  el("path", xA({d: "M" + P.join(" L") + " Z", fill: col, "stroke-width": 7}), g);
  const Q = P.map(s => s.split(" ").map(v => (+v * .55).toFixed(1)).join(" ")); el("path", {d: "M" + Q.join(" L") + " Z", fill: "#fff3b0", opacity: .75}, g);
  el("path", {d: `M0 ${-r * 1.02} V${-r * 1.5}`, stroke: INK, "stroke-width": 4}, g); return g; }
// a Kerala house: white walls, a sloping red-tiled roof, a verandah; a coconut palm beside it
function dKeralaHouse(p) { const g = el("g", {}, p);
  const palm = el("g", {transform: "translate(-470 0)"}, g); el("path", xA({d: "M-14 0 Q-30 -260 20 -520 L36 -516 Q-6 -260 12 0 Z", fill: "#8d6e63", "stroke-width": 5}), palm);
  for (let i = 0; i < 7; i++) { const a = -160 + i * 24; el("path", xA({d: `M28 -518 Q${28 + 150 * Math.cos(a * Math.PI / 180)} ${-518 + 150 * Math.sin(a * Math.PI / 180) - 40} ${28 + 260 * Math.cos(a * Math.PI / 180)} ${-518 + 260 * Math.sin(a * Math.PI / 180) + 60}`, fill: "none", stroke: "#52b788", "stroke-width": 26}), palm); }
  el("rect", xA({x: -340, y: -300, width: 680, height: 300, fill: "#fdf6e3", "stroke-width": 7}), g);
  el("path", xA({d: "M-420 -280 L-250 -470 H250 L420 -280 Z", fill: "#bc4749", "stroke-width": 7}), g);
  for (let i = 1; i < 9; i++) el("path", {d: `M${-420 + i * 19} ${-280 - i * 21} H${420 - i * 19}`, stroke: "#9b2226", "stroke-width": 3}, g);
  el("rect", xA({x: -60, y: -190, width: 120, height: 190, fill: "#7f5539", "stroke-width": 6}), g);
  [-230, 170].forEach(x => { el("rect", xA({x, y: -210, width: 90, height: 90, fill: "#ffd166", "stroke-width": 6}), g); el("path", {d: `M${x + 45} -210 V-120 M${x} -165 H${x + 90}`, stroke: INK, "stroke-width": 4}, g); });
  [-330, -120, 120, 330].forEach(x => el("rect", xA({x: x - 10, y: -300, width: 20, height: 300, fill: "#e9c46a", "stroke-width": 4}), g)); return g; }
// a banana plant (a soft stem and long torn leaves) and a mango tree (a round dark-green crown), each ready to be decorated
function dBanana(p) { const g = el("g", {}, p); el("path", xA({d: "M-34 0 Q-40 -200 -20 -380 H20 Q40 -200 34 0 Z", fill: "#95d5b2", "stroke-width": 6}), g);
  [[-150, -60, 1], [-100, -130, 1], [-40, -170, 1], [40, -165, -1], [100, -120, -1], [150, -50, -1]].forEach(([dx, dy, s], i) => {
    const x2 = dx * 2.2, y2 = -380 + dy * 1.4 + 120; el("path", xA({d: `M0 -370 Q${dx * .9} ${-380 + dy * 1.9} ${x2} ${y2} Q${dx * 1.3} ${-380 + dy * 1.2 + 40} 0 -360 Z`, fill: i % 2 ? "#52b788" : "#40916c", "stroke-width": 5}), g);
    el("path", {d: `M0 -366 Q${dx * 1.1} ${-380 + dy * 1.55 + 20} ${x2} ${y2}`, stroke: "#d8f3dc", "stroke-width": 3, fill: "none"}, g); });
  /* FIX 12 Dec 2026: no stray upright spike; a hanging bunch of bananas and the purple flower bud, so it reads as a banana plant */
  const bn = el("g", {transform: "translate(22 -350)"}, g); el("path", {d: "M0 0 Q30 60 34 150", stroke: "#6a994e", "stroke-width": 10, fill: "none"}, bn);
  for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) el("path", xA({d: `M${20 + r * 4} ${40 + r * 36} q${-30 + k * 18} 6 ${-44 + k * 26} -26`, fill: "none", stroke: "#b5c99a", "stroke-width": 16}), bn);
  el("path", xA({d: "M34 150 Q50 180 34 214 Q16 180 34 150 Z", fill: "#7b2cbf", "stroke-width": 4}), bn); return g; }
function dMango(p) { const g = el("g", {}, p); el("path", xA({d: "M-40 0 Q-30 -150 -60 -260 L-20 -250 Q0 -200 30 -270 L60 -255 Q30 -150 40 0 Z", fill: "#7f5539", "stroke-width": 6}), g);
  [[0, -420, 260, 190], [-190, -340, 150, 120], [190, -340, 160, 120], [-110, -500, 150, 110], [120, -500, 150, 110]].forEach(([x, y, rx, ry]) => el("ellipse", xA({cx: x, cy: y, rx, ry, fill: "#2d6a4f", "stroke-width": 6}), g));
  [[0, -420, 220, 150], [-180, -350, 110, 80], [180, -350, 110, 80]].forEach(([x, y, rx, ry]) => el("ellipse", {cx: x, cy: y - 20, rx: rx * .8, ry: ry * .6, fill: "#40916c"}, g));
  seed = 900; for (let i = 0; i < 26; i++) { const x = -300 + rnd() * 600, y = -560 + rnd() * 300; el("path", {d: `M${x} ${y} q14 -8 28 0 q-14 8 -28 0`, fill: "#52b788", opacity: .8}, g); } return g; }
// baubles (decorations) hung at points: g.pop(t, a) pops them in one by one
function dBaubles(p, pts) { const g = el("g", {}, p), C = ["#e63946", "#ffd166", "#4361ee", "#f72585", "#ffffff"];
  g.b = pts.map(([x, y], i) => { const b = el("g", {}, g); el("path", {d: "M0 -30 V-44", stroke: INK, "stroke-width": 3}, b); el("circle", xA({r: 22, fill: C[i % C.length], "stroke-width": 4}), b); el("circle", {cx: -7, cy: -7, r: 6, fill: "#fff", opacity: .8}, b);
    b.gl = el("path", {d: "M0 -11 L2.5 -2.5 L11 0 L2.5 2.5 L0 11 L-2.5 2.5 L-11 0 L-2.5 -2.5 Z", fill: "#fff", opacity: 0}, b); el("rect", {x: -7, y: -30, width: 14, height: 9, fill: "#adb5bd", stroke: INK, "stroke-width": 2}, b); b.bx = x; b.by = y; return b; });
  /* FIX 12 Dec 2026: the baubles keep moving after they pop in: each swings about its hook (about 4 degrees) and a glint sweeps across it every 2 s */
  g.pop = (t, a, gap = .08) => g.b.forEach((b, i) => { const k = Math.max(0, pop(t, a + i * gap)), w = ((t * .5 + i * .37) % 1);
    tf(b, `translate(${b.bx} ${b.by - 44}) rotate(${4 * Math.sin(t * 2.2 + i * 1.3)}) translate(0 44) scale(${k})`); tf(b.gl, `translate(${-12 + 18 * w} ${-10 + 10 * w}) scale(${.6 + .6 * Math.sin(Math.PI * w)})`); op(b.gl, w < .35 ? Math.sin(Math.PI * w / .35) : 0); }); return g; }
// a fir tree (a conifer): a cone of layered branches, h tall, base at y = 0; o.snow: snow resting on the branch tips
function dFir(p, h = 600, o = {}) { const g = el("g", {}, p), w = h * .52;
  el("rect", xA({x: -h * .045, y: -h * .12, width: h * .09, height: h * .12, fill: "#7f5539", "stroke-width": 5}), g);
  for (let i = 0; i < 5; i++) { const y0 = -h * .1 - i * h * .17, hw = w * (1 - i * .18), top = y0 - h * .3;
    el("path", xA({d: `M${-hw} ${y0} Q${-hw * .5} ${y0 - 22} 0 ${top} Q${hw * .5} ${y0 - 22} ${hw} ${y0} Q${hw * .5} ${y0 + 18} 0 ${y0 + 6} Q${-hw * .5} ${y0 + 18} ${-hw} ${y0} Z`, fill: i % 2 ? "#2d6a4f" : "#1b4332", "stroke-width": 6}), g);
    if (o.snow) el("path", {d: `M${-hw * .9} ${y0 - 6} Q${-hw * .45} ${y0 - 34} ${-hw * .2} ${y0 - 22} Q0 ${y0 - 40} ${hw * .3} ${y0 - 24} Q${hw * .55} ${y0 - 36} ${hw * .9} ${y0 - 6}`, stroke: "#fff", "stroke-width": 14, fill: "none", "stroke-linecap": "round"}, g); }
  g.top = -h * .1 - 4 * h * .17 - h * .3; return g; }
// a reindeer in side view (facing right), feet at y = 0, about 420 tall to the antler tips
function dReindeer(p) { const g = el("g", {}, p), F = "#8d6e63", D = "#5d4037";
  g.legs = [[-120, 1], [-80, -1], [110, 1], [150, -1]].map(([x, s]) => { const l = el("g", {transform: `translate(${x} -150)`}, g); el("path", xA({d: "M-14 0 L-10 120 L10 120 L14 0 Z", fill: s > 0 ? F : D, "stroke-width": 5}), l);
    el("path", xA({d: "M-22 118 L-4 118 L-2 150 L-26 150 Z M2 118 L20 118 L24 150 L0 150 Z", fill: "#3e2723", "stroke-width": 4}), l); return l; });
  el("ellipse", xA({cx: 10, cy: -200, rx: 200, ry: 90, fill: F, "stroke-width": 7}), g);
  el("path", xA({d: "M150 -250 Q190 -330 230 -350 L290 -320 Q250 -280 230 -200 Z", fill: F, "stroke-width": 6}), g);
  el("path", {d: "M150 -170 Q190 -150 205 -210 Q200 -160 165 -140 Z", fill: "#f1e3d3", stroke: INK, "stroke-width": 4}, g);
  el("path", xA({d: "M210 -340 Q260 -380 330 -360 Q360 -340 340 -320 Q300 -310 270 -312 Z", fill: F, "stroke-width": 6}), g);
  el("circle", {cx: 345, cy: -335, r: 12, fill: "#3e2723"}, g); el("circle", {cx: 268, cy: -348, r: 7, fill: INK}, g);
  el("path", xA({d: "M245 -360 Q230 -390 252 -392 Z", fill: D, "stroke-width": 4}), g);
  const ant = (s) => `M240 -365 Q${230 + s * 10} -430 ${200 + s * 30} -480 M${222 + s * 8} -420 Q${190 + s * 10} -440 ${180 + s * 4} -470 M${214 + s * 18} -455 Q${240 + s * 20} -490 ${260 + s * 10} -500`;
  [0, 1].forEach(s => { el("path", {d: ant(s), stroke: INK, "stroke-width": 16, fill: "none", "stroke-linecap": "round"}, g); el("path", {d: ant(s), stroke: "#d4a373", "stroke-width": 9, fill: "none", "stroke-linecap": "round"}, g); });
  el("path", {d: "M-190 -230 Q-215 -235 -205 -205", stroke: INK, "stroke-width": 5, fill: "#f1e3d3"}, g); return g; }
// a person in a winter coat (g19Person with a scarf and a woolly hat)
function dCoat(p, o = {}) { const g = g19Person(p, Object.assign({col: "#264653", legs: "#343a40"}, o, {scarf: undefined}));   /* FIX 17 Dec (checker): no hood over the face; a neck scarf and a woolly hat sized to the head, the head upright */
  const hat = o.hat || "#ffb703"; el("rect", xA({x: -44, y: -242, width: 88, height: 28, rx: 13, fill: o.scarf || "#e63946", "stroke-width": 4}), g.i);
  el("path", xA({d: "M-49 -306 Q-50 -358 0 -356 Q50 -358 49 -306 Z", fill: hat, "stroke-width": 4}), g.i);
  el("rect", xA({x: -53, y: -318, width: 106, height: 20, rx: 9, fill: KF.shade(hat, "#ffffff", .3), "stroke-width": 4}), g.i); el("circle", xA({cy: -360, r: 14, fill: "#fff", "stroke-width": 4}), g.i); return g; }
// a calendar page: month title, weekday heads, 7 x 6 grid; first = weekday of the 1st (0 Sunday); g.cell(d) -> [x, y] of day d
function dCal(p, title, first, days, o = {}) { const g = el("g", {}, p), W = 560, H = 520, cw = W / 7;
  el("rect", xA({x: -W / 2, y: -H / 2, width: W, height: H, rx: 24, fill: "#fff", "stroke-width": 7, filter: "url(#sh)"}), g);
  el("rect", xA({x: -W / 2, y: -H / 2, width: W, height: 92, rx: 24, fill: o.col || "#e76f51", "stroke-width": 7}), g); xT(g, 0, -H / 2 + 64, title, 50, "#fff");
  "SMTWTFS".split("").forEach((d, i) => xT(g, -W / 2 + cw * (i + .5), -H / 2 + 132, d, 30, i === 4 && o.thu ? "#e76f51" : "#6c757d", {class: ""}));
  g.cell = d => { const k = first + d - 1; return [-W / 2 + cw * (k % 7 + .5), -H / 2 + 186 + Math.floor(k / 7) * 64]; };
  for (let d = 1; d <= days; d++) { const [x, y] = g.cell(d); xT(g, x, y, String(d), 32, INK, {class: ""}); } return g; }
// a ring drawn round a calendar day
function dRing(p, r = 34, col = "#e63946") { const g = el("g", {}, p); el("circle", {r, fill: "none", stroke: col, "stroke-width": 8}, g); return g; }
// a Pongal pot: a clay pot with a turmeric plant tied on, sweet rice foaming over the top; sugarcane beside it
function dPongal(p) { const g = el("g", {}, p);
  [-200, 200].forEach((x, i) => { const s = el("g", {transform: `translate(${x} 0) rotate(${i ? 6 : -6})`}, g); el("rect", xA({x: -16, y: -520, width: 32, height: 520, rx: 10, fill: "#6a994e", "stroke-width": 5}), s);
    for (let k = 1; k < 6; k++) el("path", {d: `M-16 ${-k * 90} H16`, stroke: INK, "stroke-width": 4}, s); el("path", xA({d: "M0 -520 Q-80 -600 -120 -560 M0 -520 Q70 -610 120 -580", fill: "none", stroke: "#52b788", "stroke-width": 14}), s); });
  el("ellipse", {cy: 4, rx: 220, ry: 30, fill: INK, opacity: .15}, g);
  el("path", xA({d: "M-120 -260 Q-200 -160 -150 -50 Q-100 10 0 10 Q100 10 150 -50 Q200 -160 120 -260 Z", fill: "#c1693c", "stroke-width": 7}), g);
  el("path", {d: "M-150 -150 Q0 -120 150 -150", stroke: "#fff", "stroke-width": 10, "stroke-dasharray": "2 22", "stroke-linecap": "round", fill: "none"}, g);
  el("rect", xA({x: -130, y: -300, width: 260, height: 48, rx: 20, fill: "#a4532c", "stroke-width": 6}), g);
  g.foam = el("g", {}, g); [[-90, -310, 50], [-30, -330, 60], [40, -322, 56], [100, -306, 46], [-120, -280, 30], [130, -270, 30]].forEach(([x, y, r]) => el("circle", xA({cx: x, cy: y, r, fill: "#fffdf5", "stroke-width": 5}), g.foam));
  return g; }
// a Thanksgiving table: a long table with food made from plants (corn, a pumpkin, bread, potatoes, a pie, green beans)
function dTable(p) { const g = el("g", {}, p);
  el("rect", xA({x: -560, y: -40, width: 1120, height: 70, rx: 14, fill: "#bc6c25", "stroke-width": 7}), g); [-500, 470].forEach(x => el("rect", xA({x, y: 20, width: 30, height: 220, fill: "#9c6644", "stroke-width": 6}), g));
  el("rect", {x: -560, y: -40, width: 1120, height: 26, fill: "#fefae0", opacity: .9}, g);
  const pumpkin = el("g", {transform: "translate(-380 -110)"}, g); [-50, 0, 50].forEach(x => el("ellipse", xA({cx: x, rx: 62, ry: 70, fill: "#f77f00", "stroke-width": 6}), pumpkin)); el("path", xA({d: "M-6 -70 Q0 -100 16 -104", fill: "none", stroke: "#386641", "stroke-width": 12}), pumpkin);
  const corn = el("g", {transform: "translate(-170 -90)"}, g); [-30, 30].forEach((x, i) => { const c = el("g", {transform: `translate(${x} 0) rotate(${i ? 12 : -12})`}, corn); el("ellipse", xA({rx: 34, ry: 90, fill: "#ffd60a", "stroke-width": 5}), c);
    for (let k = -3; k <= 3; k++) el("path", {d: `M-28 ${k * 22} H28`, stroke: "#e9a800", "stroke-width": 3}, c); el("path", xA({d: "M-34 30 Q-60 -40 -20 -100 Q-30 0 0 80 Z", fill: "#90be6d", "stroke-width": 4}), c); });
  const pie = el("g", {transform: "translate(60 -60)"}, g); el("ellipse", xA({rx: 120, ry: 40, fill: "#dda15e", "stroke-width": 6}), pie); el("ellipse", {cy: -6, rx: 96, ry: 28, fill: "#e76f51"}, pie);
  const bread = el("g", {transform: "translate(270 -80)"}, g); el("path", xA({d: "M-90 30 Q-100 -60 0 -64 Q100 -60 90 30 Z", fill: "#e9c46a", "stroke-width": 6}), bread); [-40, 0, 40].forEach(x => el("path", {d: `M${x - 14} -40 L${x + 14} -10`, stroke: "#bc6c25", "stroke-width": 6}, bread));
  const beans = el("g", {transform: "translate(450 -60)"}, g); el("ellipse", xA({rx: 80, ry: 30, fill: "#fff", "stroke-width": 5}), beans); for (let k = 0; k < 6; k++) el("path", {d: `M${-50 + k * 18} -10 q10 -20 20 0`, stroke: "#55a630", "stroke-width": 8, fill: "none", "stroke-linecap": "round"}, beans);
  return g; }
// a little analog clock, radius r; g.set(h, m)
function dClock(p, r = 60) { const g = el("g", {}, p); el("circle", xA({r, fill: "#fff", "stroke-width": 6}), g);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; el("path", {d: `M${Math.sin(a) * r * .78} ${-Math.cos(a) * r * .78} L${Math.sin(a) * r * .9} ${-Math.cos(a) * r * .9}`, stroke: INK, "stroke-width": 4}, g); }
  g.h = el("path", {stroke: INK, "stroke-width": 8, "stroke-linecap": "round"}, g); g.m = el("path", {stroke: "#e63946", "stroke-width": 5, "stroke-linecap": "round"}, g); el("circle", {r: 6, fill: INK}, g);
  g.set = (h, m) => { const ah = (h % 12 + m / 60) * Math.PI / 6, am = m * Math.PI / 30; set(g.h, "d", `M0 0 L${Math.sin(ah) * r * .5} ${-Math.cos(ah) * r * .5}`); set(g.m, "d", `M0 0 L${Math.sin(am) * r * .75} ${-Math.cos(am) * r * .75}`); }; g.set(12, 0); return g; }
// an atoll island with palm trees and the sea (Kiritimati is a big coral atoll)
function dAtoll(p) { const g = el("g", {}, p);
  el("ellipse", xA({rx: 520, ry: 150, fill: "#f1dca7", "stroke-width": 6}), g); el("ellipse", {rx: 380, ry: 92, fill: "#48cae4"}, g); el("ellipse", {rx: 380, ry: 92, fill: "none", stroke: "#90e0ef", "stroke-width": 8}, g);
  [[-430, -20], [-300, -100], [260, -110], [420, -30], [60, 120]].forEach(([x, y], i) => { const t2 = el("g", {transform: `translate(${x} ${y}) scale(${.5 + .1 * (i % 2)})`}, g);
    el("path", xA({d: "M-8 0 Q-16 -120 10 -230 L22 -226 Q2 -120 8 0 Z", fill: "#8d6e63", "stroke-width": 4}), t2);
    const cr = el("g", {}, t2); cr.ph = i * 1.3; (g.cr = g.cr || []).push(cr);
    for (let k = 0; k < 6; k++) { const a = (-160 + k * 28) * Math.PI / 180; el("path", {d: `M16 -228 Q${16 + 70 * Math.cos(a)} ${-228 + 70 * Math.sin(a) - 20} ${16 + 120 * Math.cos(a)} ${-228 + 120 * Math.sin(a) + 30}`, stroke: "#40916c", "stroke-width": 18, fill: "none", "stroke-linecap": "round"}, cr); } });
  g.run = t => g.cr.forEach(c => tf(c, `rotate(${(5 * Math.sin(t * 1.6 + c.ph)).toFixed(2)} 16 -228)`));   /* FIX: the palms sway in the breeze */
  if (typeof KF !== "undefined") KF.add(g, g.run); return g; }
// a torch (side view, pointing right; the lens at (0, 0))
function dTorch(p) { const g = el("g", {}, p); el("rect", xA({x: -260, y: -34, width: 200, height: 68, rx: 20, fill: "#4361ee", "stroke-width": 6}), g);
  el("path", xA({d: "M-70 -34 L0 -56 V56 L-70 34 Z", fill: "#adb5bd", "stroke-width": 6}), g); el("rect", xA({x: -190, y: -46, width: 44, height: 16, rx: 6, fill: "#e63946", "stroke-width": 4}), g); return g; }
// a city street in New York in December (brownstones, a bare tree, a lamp post); ground line y = 880
function dNYStreet(p) { const g = el("g", {}, p); dB(g, "#8ea8c3", "#dce3ea");
  const sk = e28Skyline(g, .55, [[-150, 160, 300], [40, 130, 420], [400, 150, 360], [940, 120, 500], [1100, 170, 280], [1450, 160, 420], [1620, 150, 330]], "#a3b1c2"); tf(sk, "translate(0 640)");
  const emp = e28Empire(g, .85); tf(emp, "translate(700 640)");
  [-150, 290, 730, 1170, 1610].forEach((x, i) => { el("rect", xA({x, y: 360, width: 440, height: 520, fill: ["#9c6644", "#7f5539", "#b08968", "#8d6e63", "#a0522d"][i], "stroke-width": 6}), g);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) el("rect", xA({x: x + 50 + c * 130, y: 400 + r * 110, width: 80, height: 76, fill: (r + c + i) % 3 ? "#ffe8a3" : "#6c757d", "stroke-width": 4}), g);
    el("rect", xA({x: x - 8, y: 350, width: 456, height: 24, fill: "#6c584c", "stroke-width": 4}), g); });
  el("rect", {x: -700, y: 880, width: 3300, height: 300, fill: "#adb5bd"}, g); el("rect", {x: -700, y: 870, width: 3300, height: 16, fill: "#6c757d"}, g);
  const tree = el("g", {transform: "translate(60 880)"}, g);   /* FIX 17 Dec: the bare tree stands clear of the walkers */ el("path", xA({d: "M-10 0 L-6 -260 L6 -260 L10 0 Z", fill: "#6f4e37", "stroke-width": 4}), tree);
  [[-60, -330, -2], [70, -310, 1], [-20, -380, 0], [40, -240, 1], [-70, -250, -1]].forEach(([x, y]) => el("path", {d: `M0 -200 Q${x * .4} ${y * .7} ${x} ${y}`, stroke: "#6f4e37", "stroke-width": 8, fill: "none", "stroke-linecap": "round"}, tree));
  const lamp = el("g", {transform: "translate(260 880)"}, g); el("rect", xA({x: -8, y: -380, width: 16, height: 380, fill: "#343a40", "stroke-width": 3}), lamp); el("rect", xA({x: -28, y: -430, width: 56, height: 56, rx: 10, fill: "#ffe8a3", "stroke-width": 5}), lamp);
  return g; }

/* ======================================================================================================================
   FIX 12 Dec 2026 (teacher, option 1: redrawn, not cut). A real Thanksgiving table and a real Pongal pot, both animated.
   dFeast(p): the family's Thanksgiving dinner, front view, floor at y = 880 (scene units, the table centred on x = 810): a roast turkey on a
   platter, mashed potatoes with gravy, cranberry sauce, a pumpkin pie with one slice cut (the slice on a plate), corn on the cob, candles.
   Three people sit behind the table on chairs (their legs, shoes and the chair legs show under the table) and one at each end, side on, on
   a chair with all its legs. Natural skin tones, hands the same tone as the face. g.run(t): steam curls up, the candles flicker, the potatoes
   are passed along, heads nod. */
function dSeatFace(g, x, y, sk, hair, dir = 0, o = {}) {   // a head at (x, y) r 36: skin, hair, eyes, smile; dir -1/0/1 = looking left/front/right
  const h = el("g", {transform: `translate(${x} ${y})`}, g);
  if (o.longHair) el("path", xA({d: "M-40 -6 Q-46 50 -30 70 H30 Q46 50 40 -6 Z", fill: hair, "stroke-width": 4}), h);
  el("circle", xA({r: 36, fill: sk, "stroke-width": 5}), h);
  el("path", xA({d: o.bald ? "M-30 -22 Q0 -40 30 -22" : "M-37 -6 Q-40 -44 0 -44 Q40 -44 37 -6 Q24 -26 0 -24 Q-22 -26 -37 -6 Z", fill: o.bald ? "none" : hair, stroke: o.bald ? hair : INK, "stroke-width": o.bald ? 8 : 4}), h);
  [-12, 12].forEach(ex => el("circle", {cx: ex + dir * 8, cy: 2, r: 4.5, fill: INK}, h));
  el("path", {d: `M${-10 + dir * 8} 16 Q${dir * 8} 25 ${10 + dir * 8} 16`, stroke: INK, "stroke-width": 4, fill: "none", "stroke-linecap": "round"}, h); return h; }
function dFeast(p) { const g = el("g", {}, p), SK = ["#8d5524", "#f1c27d", "#c68642", "#e0ac69", "#ffdbac"], FL = 880;
  const hand = (q, x, y, sk) => el("circle", xA({cx: x, cy: y, r: 15, fill: sk, "stroke-width": 4}), q);
  // the floor rug, then the chairs behind the table (backs) and their legs under it
  el("ellipse", {cx: 810, cy: FL + 10, rx: 760, ry: 40, fill: "#7f4f24", opacity: .35}, g);
  const BACK = [[520, SK[1], "#6f4e37", "#3a86ff", {longHair: true}], [810, SK[0], "#1b1b1b", "#e63946", {}], [1100, SK[4], "#a0522d", "#06d6a0", {longHair: true}]];
  g.back = BACK.map(([x, sk, hair, col, ho], i) => { const q = el("g", {}, g);
    el("rect", xA({x: x - 62, y: 470, width: 124, height: 240, rx: 18, fill: "#9c6644", "stroke-width": 6}), q); el("rect", {x: x - 46, y: 490, width: 92, height: 26, rx: 8, fill: "#b07d56"}, q);
    [-56, 50].forEach(dx => el("rect", xA({x: x + dx, y: 760, width: 12, height: FL - 760, fill: "#7f5539", "stroke-width": 4}), q));            // chair legs under the table
    [-24, 10].forEach(dx => { el("rect", xA({x: x + dx, y: 760, width: 16, height: FL - 772, fill: "#343a40", "stroke-width": 4}), q);            // the person's shins
      el("path", xA({d: `M${x + dx - 6} ${FL - 2} Q${x + dx - 6} ${FL - 20} ${x + dx + 8} ${FL - 20} Q${x + dx + 30} ${FL - 18} ${x + dx + 30} ${FL - 2} Z`, fill: "#212529", "stroke-width": 4}), q); });
    q.body = el("g", {}, q); el("path", xA({d: `M${x - 70} 700 Q${x - 74} 600 ${x - 46} 586 Q${x} 572 ${x + 46} 586 Q${x + 74} 600 ${x + 70} 700 Z`, fill: col, "stroke-width": 6}), q.body);
    el("path", {d: `M${x - 18} 584 L${x} 604 L${x + 18} 584`, stroke: INK, "stroke-width": 4, fill: "none"}, q.body);
    q.head = dSeatFace(q.body, x, 530, sk, hair, [1, 0, -1][i], ho); q.x = x; q.sk = sk; q.col = col; return q; });
  // the table: a top seen from just above (dishes sit on it), a white cloth, two legs
  el("path", xA({d: "M300 650 H1320 L1370 706 H250 Z", fill: "#fefae0", "stroke-width": 6}), g); el("path", {d: "M270 690 H1350", stroke: "#e9c46a", "stroke-width": 6, opacity: .7}, g);
  el("path", xA({d: "M250 706 H1370 V742 Q1340 760 1310 742 Q1280 760 1250 742 H370 Q340 760 310 742 Q280 760 250 742 Z", fill: "#fffaf0", "stroke-width": 6}), g);
  [[280, 1], [1330, 1]].forEach(([x]) => el("rect", xA({x: x - 12, y: 748, width: 24, height: FL - 748, fill: "#9c6644", "stroke-width": 5}), g));
  // the people's arms on the table top (drawn over the cloth edge); the middle one passes the potatoes along
  g.back.forEach((q, i) => { q.armL = el("g", {}, g); q.armR = el("g", {}, g);
    el("path", xA({d: `M${q.x - 60} 610 Q${q.x - 90} 660 ${q.x - 70} 672`, fill: "none", stroke: q.col, "stroke-width": 26}), q.armL); hand(q.armL, q.x - 68, 676, q.sk);
    el("path", xA({d: `M${q.x + 60} 610 Q${q.x + 90} 660 ${q.x + 70} 672`, fill: "none", stroke: q.col, "stroke-width": 26}), q.armR); hand(q.armR, q.x + 68, 676, q.sk); });
  // the food
  const plate = (x, y, rx = 58) => { el("ellipse", xA({cx: x, cy: y, rx, ry: rx * .3, fill: "#fff", "stroke-width": 4}), g); el("ellipse", {cx: x, cy: y - 2, rx: rx * .7, ry: rx * .18, fill: "none", stroke: "#dee2e6", "stroke-width": 3}, g); };
  [400, 655, 965, 1220].forEach(x => plate(x, 690, 52));
  // roast turkey on a platter (centre)
  const tk = el("g", {transform: "translate(810 668) scale(.78)"}, g); el("ellipse", xA({cy: 18, rx: 150, ry: 34, fill: "#e9ecef", "stroke-width": 5}), tk);
  el("path", xA({d: "M-110 10 Q-120 -78 -20 -88 Q90 -92 112 -20 Q118 8 96 14 Z", fill: "#a0522d", "stroke-width": 6}), tk);
  el("path", {d: "M-80 -40 Q-20 -76 60 -62", stroke: "#d4a373", "stroke-width": 10, fill: "none", "stroke-linecap": "round", opacity: .8}, tk);
  [[-1, -96], [1, 98]].forEach(([s2, x]) => { el("path", xA({d: `M${x - s2 * 30} -8 Q${x + s2 * 4} -46 ${x + s2 * 30} -36 Q${x + s2 * 40} -10 ${x + s2 * 8} 6 Z`, fill: "#8b4513", "stroke-width": 5}), tk);
    el("rect", xA({x: x + s2 * 28 - 6, y: -50, width: 12, height: 22, rx: 4, fill: "#fff", "stroke-width": 3}), tk); });
  [[-130, 14], [130, 14], [-60, 30], [70, 30]].forEach(([x, y]) => el("circle", {cx: x, cy: y, r: 9, fill: "#52b788", stroke: INK, "stroke-width": 2}, tk));
  // mashed potatoes with gravy
  const mp = el("g", {transform: "translate(560 672)"}, g); el("path", xA({d: "M-60 -6 H60 Q56 30 0 32 Q-56 30 -60 -6 Z", fill: "#4361ee", "stroke-width": 5}), mp);
  el("path", xA({d: "M-56 -6 Q-50 -44 -20 -40 Q0 -62 24 -42 Q52 -44 56 -6 Z", fill: "#fff8e1", "stroke-width": 4}), mp); el("path", {d: "M-14 -32 Q4 -40 18 -30 Q10 -20 -4 -22 Z", fill: "#9c6644"}, mp);
  g.mp = mp; g.insertBefore(mp, g.back[0].armL);
  // cranberry sauce
  const cr = el("g", {transform: "translate(1060 676)"}, g); el("path", xA({d: "M-50 -4 H50 Q46 26 0 28 Q-46 26 -50 -4 Z", fill: "#e9ecef", "stroke-width": 5}), cr);
  el("ellipse", xA({cy: -6, rx: 46, ry: 13, fill: "#9d0208", "stroke-width": 3}), cr); [[-18, -9], [8, -4], [26, -10]].forEach(([x, y]) => el("circle", {cx: x, cy: y, r: 5, fill: "#d00000", opacity: .9}, cr)); el("ellipse", {cx: -12, cy: -10, rx: 12, ry: 3, fill: "#fff", opacity: .55}, cr);
  // pumpkin pie with a slice cut out, and the slice on a plate beside it
  const pie = el("g", {transform: "translate(1250 672)"}, g); const pr = 62, a0 = -.35 * Math.PI, a1 = -.1 * Math.PI, ry = .32;
  el("path", xA({d: `M0 0 L${pr * Math.cos(a1)} ${pr * ry * Math.sin(a1)} A${pr} ${pr * ry} 0 1 1 ${pr * Math.cos(a0)} ${pr * ry * Math.sin(a0)} Z`, fill: "#d4a373", "stroke-width": 5}), pie);
  el("path", {d: `M0 0 L${.8 * pr * Math.cos(a1)} ${.8 * pr * ry * Math.sin(a1)} A${pr * .8} ${pr * ry * .8} 0 1 1 ${.8 * pr * Math.cos(a0)} ${.8 * pr * ry * Math.sin(a0)} Z`, fill: "#e76f51"}, pie);
  el("path", xA({d: `M-${pr} 0 V10 A${pr} ${pr * ry} 0 0 0 ${pr} 10 V0`, fill: "#bc6c25", "stroke-width": 4}), pie);
  const sl = el("g", {transform: "translate(1335 690)"}, g); el("ellipse", xA({rx: 34, ry: 10, fill: "#fff", "stroke-width": 3}), sl); el("path", xA({d: "M-22 -4 L24 -14 L20 -2 Z", fill: "#e76f51", "stroke-width": 3}), sl); el("path", {d: "M24 -14 L20 -2", stroke: "#d4a373", "stroke-width": 6}, sl);
  // corn on the cob
  const cn = el("g", {transform: "translate(380 676)"}, g); el("ellipse", xA({cy: 8, rx: 64, ry: 16, fill: "#fff", "stroke-width": 4}), cn);
  [-14, 16].forEach((y, i) => { const c = el("g", {transform: `translate(${i ? 6 : -6} ${y - 14}) rotate(${i ? -8 : 6})`}, cn); el("rect", xA({x: -46, y: -12, width: 92, height: 24, rx: 12, fill: "#ffd60a", "stroke-width": 4}), c);
    for (let k = -3; k <= 3; k++) el("path", {d: `M${k * 12} -10 V10`, stroke: "#e9a800", "stroke-width": 3}, c); el("ellipse", {cx: -6, cy: -4, rx: 16, ry: 3, fill: "#fff", opacity: .7}, c); });
  // candles
  g.fl = [700, 920].map(x => { el("rect", xA({x: x - 9, y: 600, width: 18, height: 56, rx: 4, fill: "#fff3b0", "stroke-width": 4}), g); el("ellipse", xA({cx: x, cy: 658, rx: 22, ry: 7, fill: "#ffd166", "stroke-width": 3}), g);
    const f = el("g", {transform: `translate(${x} 596)`}, g); el("ellipse", {cy: -10, rx: 24, ry: 30, fill: "#ffd166", opacity: .35, filter: "url(#blur)"}, f); el("path", xA({d: "M0 -30 Q12 -10 0 2 Q-12 -10 0 -30 Z", fill: "#ff9f1c", "stroke-width": 3}), f); return f; });
  // steam over the turkey and the potatoes
  g.steam = [[770, 600], [835, 596], [880, 604], [545, 612], [580, 606]].map(([x, y], i) => { const s2 = el("path", {d: "M0 0 q-12 -18 0 -36 q12 -18 0 -36", stroke: "#fff", "stroke-width": 7, fill: "none", "stroke-linecap": "round", opacity: 0}, g); s2.x = x; s2.y = y; s2.i = i; return s2; });
  // the two people at the ends: side on, each on a whole chair
  g.ends = [[150, 1, SK[2], "#2b2d42", "#ffb703"], [1470, -1, SK[3], "#5e3023", "#8338ec"]].map(([x, d, sk, hair, col]) => { const q = el("g", {transform: `translate(${x} 0) scale(${d} 1)`}, g);
    el("rect", xA({x: -70, y: 520, width: 18, height: FL - 520, fill: "#9c6644", "stroke-width": 5}), q); el("rect", xA({x: -70, y: 742, width: 120, height: 18, rx: 4, fill: "#b07d56", "stroke-width": 5}), q);
    el("rect", xA({x: 34, y: 756, width: 14, height: FL - 756, fill: "#9c6644", "stroke-width": 4}), q); el("rect", xA({x: -66, y: 756, width: 14, height: FL - 756, fill: "#9c6644", "stroke-width": 4}), q);
    el("path", xA({d: "M-30 744 H90 V770 H-30 Z", fill: "#343a40", "stroke-width": 5}), q);                       // thigh on the seat
    el("rect", xA({x: 66, y: 760, width: 24, height: FL - 772, fill: "#343a40", "stroke-width": 5}), q);          // shin down to the floor
    el("path", xA({d: `M62 ${FL - 2} Q62 ${FL - 22} 84 ${FL - 22} Q114 ${FL - 20} 116 ${FL - 2} Z`, fill: "#212529", "stroke-width": 4}), q);
    el("path", xA({d: "M-44 748 Q-50 640 -20 596 Q10 580 34 600 Q52 660 44 748 Z", fill: col, "stroke-width": 6}), q);   // body
    q.arm = el("g", {}, q); el("path", xA({d: "M0 620 Q40 680 100 668", fill: "none", stroke: col, "stroke-width": 26}), q.arm); hand(q.arm, 104, 668, sk);
    q.head = el("g", {}, q); dSeatFace(q.head, 4, 548, sk, hair, 1); q.x = x; return q; });
  g.run = t => {
    g.back.forEach((q, i) => { tf(q.body, `translate(${q.x} 700) rotate(${1.5 * Math.sin(t * 1.3 + i * 2)}) translate(${-q.x} -700)`); tf(q.head, `translate(${q.x} ${530 + 2 * Math.sin(t * 2.6 + i)}) rotate(${4 * Math.sin(t * 1.7 + i * 1.3)})`); });
    // passing the potatoes: the bowl goes from the left person's hands to the middle person's and back, the arms follow
    const u = .5 - .5 * Math.cos(t * 1.4), bx = lerp(560, 680, u), by = 672 - 26 * Math.sin(Math.PI * u);
    tf(g.mp, `translate(${bx} ${by})`); const L0 = g.back[0], M0 = g.back[1];
    tf(L0.armR, `translate(${(bx - 560) * .7} ${(by - 672) * .8})`); tf(M0.armL, `translate(${(bx - 680) * .7} ${(by - 672) * .8})`);
    g.ends.forEach((q, i) => { tf(q.arm, `rotate(${-6 * Math.max(0, Math.sin(t * 1.1 + i * 2))} 0 620)`); tf(q.head, `rotate(${3 * Math.sin(t * 1.5 + i)} 4 600)`); });
    g.fl.forEach((f, i) => tf(f, `translate(${[700, 920][i]} 596) scale(${1 + .12 * Math.sin(t * 13 + i * 2) + .06 * Math.sin(t * 23 + i)} ${1 + .18 * Math.sin(t * 11 + i)}) rotate(${5 * Math.sin(t * 7 + i)})`));
    g.steam.forEach(s2 => { const k = ((t * .55 + s2.i * .23) % 1); tf(s2, `translate(${s2.x + 8 * Math.sin(t * 2 + s2.i)} ${s2.y - 70 * k}) scale(${.7 + .5 * k})`); op(s2, .75 * Math.sin(Math.PI * k)); }); };
  g.run(0); return g; }

/* dPongal2(p): the Pongal pot on its fire, ground at y = 0: a decorated clay pot (kolam patterns painted on it, turmeric leaves and a
   turmeric root tied round its neck) on three stones over a wood fire with flickering flames; the milk and rice boil and foam spills over
   the rim and runs down, with steam; jointed sugarcane with long leaves on both sides. g.run(t). dKolam(p): a colourful kolam on the ground. */
function dPongal2(p) { const g = el("g", {}, p);
  // sugarcane: jointed stalks with long arching leaves, two on each side
  g.cane = [[-330, -8, "#7b2cbf"], [-260, -2, "#6a994e"], [260, 3, "#7b2cbf"], [330, 9, "#6a994e"]].map(([x, r, c]) => { const s2 = el("g", {transform: `translate(${x} 0) rotate(${r})`}, g);
    el("rect", xA({x: -15, y: -560, width: 30, height: 560, rx: 10, fill: c, "stroke-width": 5}), s2);
    for (let k = 1; k < 8; k++) { el("path", {d: `M-15 ${-k * 70} H15`, stroke: INK, "stroke-width": 5}, s2); el("ellipse", {cy: -k * 70, rx: 17, ry: 6, fill: "#000", opacity: .18}, s2); }
    s2.lv = el("g", {transform: "translate(0 -560)"}, s2); [[-1, 1], [1, 1], [-1, .7], [1, .6], [0, .9]].forEach(([d, k], i) => el("path", xA({d: `M0 0 Q${d * 90 * k + (d ? 0 : 20)} ${-120 * k} ${d * 200 * k + (d ? 0 : 30)} ${-40 * k + 60} Q${d * 80 * k} ${-90 * k} 0 6 Z`, fill: i % 2 ? "#52b788" : "#40916c", "stroke-width": 4}), s2.lv));
    return s2; });
  // three stones and the wood fire
  [-120, 0, 120].forEach(x => el("ellipse", xA({cx: x, cy: -34, rx: 46, ry: 36, fill: "#9a8c98", "stroke-width": 5}), g));
  [[-150, 40, -14], [-40, 70, 8], [60, -60, -10]].forEach(([x, w, r]) => { const l = el("g", {transform: `translate(${x + w / 2} -12) rotate(${r})`}, g); el("rect", xA({x: -110, y: -14, width: 220, height: 28, rx: 14, fill: "#7f5539", "stroke-width": 5}), l); el("circle", {cx: 104, r: 10, fill: "#d4a373", stroke: INK, "stroke-width": 3}, l); });
  g.fire = [-70, -20, 30, 80].map((x, i) => { const f = el("g", {transform: `translate(${x} -30)`}, g); el("path", xA({d: "M0 -110 Q34 -50 26 -14 Q14 10 0 10 Q-14 10 -26 -14 Q-34 -50 0 -110 Z", fill: "#ff6d00", "stroke-width": 4}), f);
    el("path", {d: "M0 -70 Q16 -34 12 -12 Q6 2 0 2 Q-6 2 -12 -12 Q-16 -34 0 -70 Z", fill: "#ffd60a"}, f); f.x = x; f.i = i; return f; });
  g.glow = el("ellipse", {cx: 0, cy: -60, rx: 200, ry: 90, fill: "#ffb703", opacity: .35, filter: "url(#blur)"}, g); g.insertBefore(g.glow, g.fire[0]);
  // the clay pot (sits on the stones), painted kolam bands, turmeric tied round the neck
  const pot = el("g", {transform: "translate(0 -60)"}, g); g.pot = pot;
  el("path", xA({d: "M-120 -260 Q-210 -170 -165 -60 Q-110 10 0 10 Q110 10 165 -60 Q210 -170 120 -260 Z", fill: "#c1693c", "stroke-width": 7}), pot);
  el("path", {d: "M-120 -260 Q-210 -170 -165 -60 Q-150 -40 -130 -28", fill: "none", stroke: "#e0905e", "stroke-width": 12, opacity: .6}, pot);
  el("path", {d: "M-186 -140 Q0 -100 186 -140", stroke: "#fff", "stroke-width": 8, fill: "none"}, pot); el("path", {d: "M-178 -96 Q0 -58 178 -96", stroke: "#fff", "stroke-width": 8, fill: "none"}, pot);
  for (let i = 0; i < 9; i++) { const x = -150 + i * 37.5, y = -118 + 18 * (1 - Math.pow((x / 180), 2)) * .9; el("circle", {cx: x, cy: y + 4, r: 6, fill: "#fff"}, pot); if (i % 2) el("path", {d: `M${x - 14} ${y + 2} q14 -18 28 0 q-14 18 -28 0`, stroke: "#ffd60a", "stroke-width": 4, fill: "none"}, pot); }
  [-90, 0, 90].forEach(x => el("circle", {cx: x, cy: -186, r: 11, fill: "#d00000", stroke: "#fff", "stroke-width": 4}, pot));   // kumkum dots
  el("rect", xA({x: -132, y: -300, width: 264, height: 46, rx: 20, fill: "#a4532c", "stroke-width": 6}), pot);
  // turmeric: long broad leaves and a yellow root tied at the neck
  g.leaves = [[-1, -30], [1, 30], [-1, -60], [1, 60]].map(([d, r], i) => { const l = el("g", {transform: `translate(${d * 70} -262) rotate(${r})`}, pot);
    el("path", xA({d: `M0 0 Q${d * 30} -110 ${d * 10} -230 Q${d * -24} -110 0 0 Z`, fill: i < 2 ? "#2d6a4f" : "#40916c", "stroke-width": 4}), l); el("path", {d: `M0 0 Q${d * 6} -110 ${d * 10} -220`, stroke: "#95d5b2", "stroke-width": 3, fill: "none"}, l); return l; });
  el("path", {d: "M-130 -262 Q0 -246 130 -262", stroke: "#ffd60a", "stroke-width": 9, fill: "none"}, pot);
  el("path", xA({d: "M90 -262 q30 6 40 26 q-10 10 -24 4 q-4 -16 -16 -30 Z", fill: "#e9c46a", "stroke-width": 4}), pot);
  // the foam: milk-rice bubbling up and spilling over the rim, drips running down the sides
  g.foam = el("g", {}, pot); g.bub = [[-100, -312, 40], [-48, -330, 52], [10, -336, 56], [66, -326, 50], [112, -308, 36], [-20, -360, 30], [40, -362, 28]].map(([x, y, r], i) => { const b = el("circle", xA({cx: x, cy: y, r, fill: "#fffdf5", "stroke-width": 5}), g.foam); b.bx = x; b.by = y; b.br = r; b.i = i; return b; });
  el("path", xA({d: "M-140 -300 Q-150 -270 -128 -262 Q-110 -250 -90 -266 Q-60 -248 -30 -262 Q0 -246 30 -262 Q60 -248 90 -266 Q112 -250 130 -262 Q150 -270 140 -300 Z", fill: "#fffdf5", "stroke-width": 4}), g.foam);   /* foam over the rim */
  g.rice = []; for (let i = 0; i < 10; i++) g.rice.push(el("ellipse", {rx: 6, ry: 3, fill: "#f8f1df", stroke: "#adb5bd", "stroke-width": 1}, g.foam));
  g.drips = [[-128, -280], [-60, -276], [60, -276], [126, -280]].map(([x, y], i) => { const d = el("path", xA({fill: "#fffdf5", "stroke-width": 4}), pot); d.x = x; d.y = y; d.i = i; return d; });
  g.steam = [-80, -10, 60, 110].map((x, i) => { const s2 = el("path", {d: "M0 0 q-14 -22 0 -44 q14 -22 0 -44", stroke: "#fff", "stroke-width": 9, fill: "none", "stroke-linecap": "round", opacity: 0}, pot); s2.x = x; s2.i = i; return s2; });
  g.run = t => {
    g.fire.forEach(f => tf(f, `translate(${f.x} -30) scale(${1 + .14 * Math.sin(t * 11 + f.i * 1.9) + .07 * Math.sin(t * 23 + f.i)} ${1 + .22 * Math.sin(t * 9 + f.i * 2.3)}) rotate(${6 * Math.sin(t * 6 + f.i)})`));
    op(g.glow, .3 + .1 * Math.sin(t * 9));
    g.bub.forEach(b => { const k = Math.sin(t * 3.2 + b.i * 1.3); set(b, "cy", b.by - 8 - 8 * k); set(b, "r", b.br * (1 + .08 * k)); });
    g.rice.forEach((r, i) => { const u = (t * .7 + i * .37) % 1, x = -110 + (i * 53) % 220; tf(r, `translate(${x + 6 * Math.sin(t * 3 + i)} ${-318 - 50 * Math.sin(Math.PI * u)}) rotate(${i * 40 + t * 90})`); op(r, Math.sin(Math.PI * u)); });
    g.drips.forEach(d => { const L = 30 + 70 * (.5 + .5 * Math.sin(t * .9 + d.i * 1.7)), s2 = d.x < 0 ? -1 : 1, x = d.x, y = d.y; const c = x + s2 * L * (Math.abs(x) > 100 ? .42 : .12);   /* FIX (teacher pour rule): the foam leaves over the rim and runs down, curving out with the pot's shoulder */
      set(d, "d", `M${x - 17} ${y} Q${x - 17} ${y + L * .6} ${c - 17} ${y + L - 16} Q${c - 17} ${y + L} ${c} ${y + L} Q${c + 17} ${y + L} ${c + 17} ${y + L - 16} Q${x + 17} ${y + L * .6} ${x + 17} ${y} Z`); });
    g.steam.forEach(s2 => { const k = ((t * .5 + s2.i * .27) % 1); tf(s2, `translate(${s2.x + 10 * Math.sin(t * 2 + s2.i)} ${-370 - 110 * k}) scale(${.7 + .6 * k})`); op(s2, .7 * Math.sin(Math.PI * k)); });
    g.leaves.forEach((l, i) => { const d = i % 2 ? 1 : -1; tf(l, `translate(${d * 70} -262) rotate(${[-30, 30, -60, 60][i] + 3 * Math.sin(t * 1.6 + i)})`); });
    g.cane.forEach((c, i) => tf(c.lv, `translate(0 -560) rotate(${3 * Math.sin(t * 1.2 + i)})`)); };
  g.run(0); return g; }
function dKolam(p) { const g = el("g", {}, p), C = ["#ff006e", "#ffbe0b", "#3a86ff", "#06d6a0"];
  const sq = (r) => `M0 ${-r} L${r * 2} 0 L0 ${r} L${-r * 2} 0 Z`;   // a squashed square (the ground seen at a slant)
  el("path", {d: sq(58), fill: "#fff", opacity: .9}, g); [52, 40, 28, 16].forEach((r, i) => el("path", {d: sq(r), fill: C[i]}, g));
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; const pet = el("g", {transform: `translate(${170 * Math.cos(a)} ${42 * Math.sin(a)})`}, g); el("ellipse", {rx: 46, ry: 14, fill: C[i % 4], stroke: "#fff", "stroke-width": 5}, pet); }
  el("ellipse", {rx: 250, ry: 64, fill: "none", stroke: "#fff", "stroke-width": 7, "stroke-dasharray": "2 20", "stroke-linecap": "round"}, g);
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; el("circle", {cx: 300 * Math.cos(a), cy: 78 * Math.sin(a), r: 8, fill: "#fff"}, g); }
  return g; }
