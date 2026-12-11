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
  el("circle", {r: r * 2.4, fill: xGrad([[0, "#fff3b0", .9], [.4, "#ffd166", .45], [1, "#ffd166", 0]], "radialGradient", {cx: .5, cy: .5, r: .5})}, g);
  g.rays = el("g", {}, g); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; el("path", {d: `M${Math.cos(a - .09) * r * 1.08} ${Math.sin(a - .09) * r * 1.08} L${Math.cos(a) * r * 1.6} ${Math.sin(a) * r * 1.6} L${Math.cos(a + .09) * r * 1.08} ${Math.sin(a + .09) * r * 1.08} Z`, fill: "#ffb703", stroke: INK, "stroke-width": 4, "stroke-linejoin": "round"}, g.rays); }
  el("circle", {r, fill: xGrad([[0, "#fff3b0"], [.6, "#ffd166"], [1, "#fb8500"]], "radialGradient", {cx: .4, cy: .35, r: .8}), stroke: INK, "stroke-width": 6}, g);
  g.run = t => tf(g.rays, `rotate(${t * 6})`); return g; }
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
  [[-150, -60, 1], [-100, -130, 1], [-40, -170, 1], [40, -165, -1], [100, -120, -1], [150, -50, -1], [0, -190, 1]].forEach(([dx, dy, s], i) => {
    const x2 = dx * 2.2, y2 = -380 + dy * 1.4 + 120; el("path", xA({d: `M0 -370 Q${dx * .9} ${-380 + dy * 1.9} ${x2} ${y2} Q${dx * 1.3} ${-380 + dy * 1.2 + 40} 0 -360 Z`, fill: i % 2 ? "#52b788" : "#40916c", "stroke-width": 5}), g);
    el("path", {d: `M0 -366 Q${dx * 1.1} ${-380 + dy * 1.55 + 20} ${x2} ${y2}`, stroke: "#d8f3dc", "stroke-width": 3, fill: "none"}, g); }); return g; }
function dMango(p) { const g = el("g", {}, p); el("path", xA({d: "M-40 0 Q-30 -150 -60 -260 L-20 -250 Q0 -200 30 -270 L60 -255 Q30 -150 40 0 Z", fill: "#7f5539", "stroke-width": 6}), g);
  [[0, -420, 260, 190], [-190, -340, 150, 120], [190, -340, 160, 120], [-110, -500, 150, 110], [120, -500, 150, 110]].forEach(([x, y, rx, ry]) => el("ellipse", xA({cx: x, cy: y, rx, ry, fill: "#2d6a4f", "stroke-width": 6}), g));
  [[0, -420, 220, 150], [-180, -350, 110, 80], [180, -350, 110, 80]].forEach(([x, y, rx, ry]) => el("ellipse", {cx: x, cy: y - 20, rx: rx * .8, ry: ry * .6, fill: "#40916c"}, g));
  for (let i = 0; i < 26; i++) { seed = 900 + i; const x = -300 + rnd() * 600, y = -560 + rnd() * 300; el("path", {d: `M${x} ${y} q14 -8 28 0 q-14 8 -28 0`, fill: "#52b788", opacity: .8}, g); } return g; }
// baubles (decorations) hung at points: g.pop(t, a) pops them in one by one
function dBaubles(p, pts) { const g = el("g", {}, p), C = ["#e63946", "#ffd166", "#4361ee", "#f72585", "#ffffff"];
  g.b = pts.map(([x, y], i) => { const b = el("g", {}, g); el("circle", xA({r: 22, fill: C[i % C.length], "stroke-width": 4}), b); el("circle", {cx: -7, cy: -7, r: 6, fill: "#fff", opacity: .8}, b); el("rect", {x: -7, y: -30, width: 14, height: 9, fill: "#adb5bd", stroke: INK, "stroke-width": 2}, b); b.x = x; b.y = y; return b; });
  g.pop = (t, a, gap = .08) => g.b.forEach((b, i) => tf(b, `translate(${b.x} ${b.y}) scale(${Math.max(0, pop(t, a + i * gap))})`)); return g; }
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
function dCoat(p, o = {}) { const g = g19Person(p, Object.assign({col: "#264653", legs: "#343a40"}, o));
  el("rect", xA({x: -44, y: -236, width: 88, height: 26, rx: 12, fill: o.scarf || "#e63946", "stroke-width": 4}), g.i);
  el("path", xA({d: "M-50 -300 Q-48 -352 0 -350 Q48 -352 50 -300 Z", fill: o.hat || "#ffb703", "stroke-width": 4}), g.i); el("circle", xA({cy: -354, r: 14, fill: "#fff", "stroke-width": 4}), g.i); return g; }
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
    for (let k = 0; k < 6; k++) { const a = (-160 + k * 28) * Math.PI / 180; el("path", {d: `M16 -228 Q${16 + 70 * Math.cos(a)} ${-228 + 70 * Math.sin(a) - 20} ${16 + 120 * Math.cos(a)} ${-228 + 120 * Math.sin(a) + 30}`, stroke: "#40916c", "stroke-width": 18, fill: "none", "stroke-linecap": "round"}, t2); } });
  return g; }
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
  const tree = el("g", {transform: "translate(1360 880)"}, g); el("path", xA({d: "M-10 0 L-6 -260 L6 -260 L10 0 Z", fill: "#6f4e37", "stroke-width": 4}), tree);
  [[-60, -330, -2], [70, -310, 1], [-20, -380, 0], [40, -240, 1], [-70, -250, -1]].forEach(([x, y]) => el("path", {d: `M0 -200 Q${x * .4} ${y * .7} ${x} ${y}`, stroke: "#6f4e37", "stroke-width": 8, fill: "none", "stroke-linecap": "round"}, tree));
  const lamp = el("g", {transform: "translate(260 880)"}, g); el("rect", xA({x: -8, y: -380, width: 16, height: 380, fill: "#343a40", "stroke-width": 3}), lamp); el("rect", xA({x: -28, y: -430, width: 56, height: 56, rx: 10, fill: "#ffe8a3", "stroke-width": 5}), lamp);
  return g; }
