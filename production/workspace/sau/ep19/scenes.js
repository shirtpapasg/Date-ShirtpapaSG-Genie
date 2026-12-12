/* ep19/scenes.js: TheOneApp, Explored EP19 "Wild weather: lightning, hail, waterspouts and tornadoes" (the narrated scenes outside the
   journey; the BE THE THING journey is in ep19/pov.js). Load after common.js, geo_map.js, ep19/geo19.js (real maps and a real globe from
   Natural Earth: Singapore, India with West Bengal, the USA with its states), ep19/kid19.js (the series pupil), ep19/spr19.js (buddy
   pictures), ep19/mouth19.js (lip-sync), ep19/lib19.js (the series helpers and EP19's drawings). Built from ep19/SCRIPT.md (DRAFT 2) after
   the go of 10 Dec 2026 ("go for EP19, globe with US inset").
   Rule 9: every place at its real longitude and latitude (East Coast Park, Changi, Bukit Batok, Kolkata, Vivian, the Florida Keys, the
   Great Plains, Oklahoma, Kansas); the hailstone and the volleyball drawn to the same true scale with a ruler in inches and centimetres.
   Rule 10: one kind of label per row. Rule 3: gentle. Storms are seen from safe places; no damage, nobody hurt; the tornado is far off
   over an empty field; lightning glows softly (never a full white screen, never more than one flash a second).
   House rules: cut, don't pan (pictures change on Heart's words, never inside a buddy's line); no still picture over 10 s. */

/* ---------- small helpers for this file ---------- */
function g19Flake(p, r) { const g = el("g", {}, p); let d = "";
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, c = Math.cos(a), s2 = Math.sin(a), P = (u, v) => `${(c * u - s2 * v).toFixed(1)} ${(s2 * u + c * v).toFixed(1)}`;
    d += `M0 0 L${P(r, 0)} M${P(r * .45, 0)} L${P(r * .68, r * .22)} M${P(r * .45, 0)} L${P(r * .68, -r * .22)} M${P(r * .72, 0)} L${P(r * .88, r * .14)} M${P(r * .72, 0)} L${P(r * .88, -r * .14)} `; }
  el("path", {d, stroke: INK, "stroke-width": r * .16, "stroke-linecap": "round", fill: "none"}, g); el("path", {d, stroke: "#ffffff", "stroke-width": r * .09, "stroke-linecap": "round", fill: "none"}, g);
  el("circle", {r: r * .12, fill: "#fff", stroke: INK, "stroke-width": 4}, g); return g; }
// 12 Dec: a walker's leg phase from the distance walked (d of D px): about one stride per 105 px, ending with the feet together (no sliding)
/* 12 Dec: walking on the kit's jointed person: legs phased by the distance walked (feet stay planted, no moonwalk), feet together at the end D; facing dir */
const xWalk = (p, x, y, dir, d, D) => { tf(p, `translate(${x} ${y})`); p.face(dir); p.walk(2 * Math.PI * (d - D) / p.stride); };
const xHas = (seg, w) => !!(TL.cues[seg] && TL.cues[seg][w] !== undefined);
function g19Cal(p, top, big, w = 220, col = "#e63946") { const g = el("g", {}, p); el("rect", xA({x: -w / 2, y: -w / 2, width: w, height: w, rx: 20, fill: "#fff", "stroke-width": 6}), g);
  el("rect", xA({x: -w / 2, y: -w / 2, width: w, height: w * .3, rx: 20, fill: col, "stroke-width": 6}), g); xT(g, 0, -w / 2 + w * .22, top, w * .17, "#fff");
  xT(g, 0, w * .3, big, w * .36, INK); return g; }
// a waterspout seen from the sea surface: a dark cloud base across the top, rain curtains far right, the funnel at x
function pSpoutWide(p, o = {}) { const g = el("g", {}, p); xBg(g, xGrad([[0, "#495057"], [.45, "#8d99ae"], [1, "#ced4da"]]));
  seed = 40; g.curt = el("g", {opacity: .35}, g); for (let i = 0; i < 18; i++) el("path", {d: `M${1300 + i * 30} 240 l-40 600`, stroke: "#6c757d", "stroke-width": 8}, g.curt);
  el("rect", {x: -700, y: 760, width: 3300, height: 1400, fill: xGrad([[0, "#457b9d"], [1, "#1d3557"]])}, g);
  g.base = g19Base(g, 3000, "#495057", 17); tf(g.base, "translate(810 230)"); g.sp = g19Spout(g, 530); tf(g.sp, `translate(${o.x || 810} 230)`);
  g.waves = el("g", {}, g); for (let i = 0; i < 10; i++) el("path", {d: `M${-100 + i * 200} ${800 + (i % 3) * 60} q20 -10 40 0 t40 0`, stroke: "#a8dadc", "stroke-width": 5, fill: "none"}, g.waves); return g; }
// a small waterspout icon (for maps): a grey funnel under a little cloud
function g19SpoutIcon(p, s = 1) { const g = el("g", {transform: `scale(${s})`}, el("g", {}, p)); const o = g.parentNode;
  el("path", xA({d: "M-46 -96 Q-50 -126 -20 -128 Q-10 -150 16 -140 Q44 -146 48 -118 Q62 -100 40 -92 H-40 Q-56 -92 -46 -96 Z", fill: "#6c757d", "stroke-width": 4}), g);
  el("path", xA({d: "M-14 -92 Q-6 -46 -2 -8 H4 Q10 -46 16 -92 Z", fill: "#adb5bd", "stroke-width": 4}), g); el("ellipse", {cy: -2, rx: 22, ry: 6, fill: "#fff", stroke: "#90e0ef", "stroke-width": 3}, g); return o; }
// a small bolt icon / hail icon for maps
function g19BoltIcon(p, s = 1) { const g = el("g", {}, p); el("path", xA({d: "M8 -60 L-22 0 H0 L-10 46 L26 -12 H4 L16 -60 Z", fill: "#ffd60a", "stroke-width": 4, transform: `scale(${s})`}), g); return g; }
// a tornado far off: a thin grey funnel from a dark cloud base (y = 0) to the ground (y = H), dust round its foot; g.run(t)
function g19Tornado(p, H = 300) { const g = el("g", {}, p);
  g.body = el("path", {fill: "#8d99ae", stroke: "#495057", "stroke-width": 3}, g); g.dust = el("g", {transform: `translate(0 ${H})`}, g);
  seed = 61; g.d = []; for (let i = 0; i < 9; i++) g.d.push({e: el("circle", {r: 10 + rnd() * 14, fill: "#c9a66b", opacity: .55}, g.dust), a: rnd() * 6.28, p: rnd()});
  g.run = t => { const n = 14, L = [], R = []; for (let i = 0; i <= n; i++) { const v = i / n, y = v * H, x = 22 * Math.sin(v * 2.6 + t * .8) * v, w = lerp(46, 6, Math.pow(v, .6)); L.push(`${(x - w).toFixed(1)} ${y.toFixed(1)}`); R.push(`${(x + w).toFixed(1)} ${y.toFixed(1)}`); }
    set(g.body, "d", "M" + L.join(" L") + " L" + R.reverse().join(" L") + " Z"); const xb = 22 * Math.sin(2.6 + t * .8); tf(g.dust, `translate(${xb} ${H})`);
    g.d.forEach(d => { const q = (t * .6 + d.p) % 1; tf(d.e, `translate(${Math.cos(d.a + t) * (20 + 50 * q)} ${-q * 30})`); op(d.e, .6 * (1 - q)); }); };
  g.run(0); return g; }
// a wheat field under a big sky (the Great Plains), no buildings; o.cloud: a dark storm-cloud base far off at (x, y)
function g19Plains(p, o = {}) { const g = el("g", {}, p); xBg(g, xGrad(o.sky || [[0, "#6c757d"], [.5, "#adb5bd"], [1, "#fff1d0"]]));
  g.far = el("g", {}, g); el("rect", {x: -700, y: 640, width: 3300, height: 1600, fill: xGrad([[0, "#d4a373"], [.2, "#e9c46a"], [1, "#dda15e"]])}, g);
  for (let i = 0; i < 14; i++) el("path", {d: `M810 640 L${-1400 + i * 300} 1200`, stroke: "#bc8a3f", "stroke-width": 3, opacity: .45}, g);
  el("path", {d: "M-700 640 H2600", stroke: "#8a6a3a", "stroke-width": 4}, g);
  g.fence = el("g", {}, g); for (let i = 0; i < 12; i++) el("rect", xA({x: -150 + i * 170, y: 860, width: 16, height: 120, fill: "#7f5539", "stroke-width": 3}), g.fence);
  el("path", {d: "M-160 890 H1800 M-160 940 H1800", stroke: "#7f5539", "stroke-width": 5}, g.fence); return g; }
// a Kolkata street in the afternoon: old houses with balconies and shutters, a shop awning, a yellow taxi, the road; g.run(t, k storm 0..1)
function g19Street(p) { const g = el("g", {}, p); g.sky = el("rect", {x: -700, y: -900, width: 3300, height: 3000, fill: "#9ecbe8"}, g);
  g.dark = el("rect", {x: -700, y: -900, width: 3300, height: 3000, fill: "#3d405b", opacity: 0}, g);
  g.cl = g19Base(g, 2600, "#5c677d", 33); tf(g.cl, "translate(810 120)");
  const H = [["#f4a261", 520], ["#e9c46a", 600], ["#a8dadc", 480], ["#f6bd60", 640], ["#cdb4db", 540], ["#e5989b", 580]];
  H.forEach(([c, h], i) => { const x = -220 + i * 340, b = el("g", {transform: `translate(${x} 800)`}, g); el("rect", xA({x: 0, y: -h, width: 320, height: h, fill: c, "stroke-width": 5}), b);
    for (let r = 0; r < Math.floor(h / 150); r++) { const y = -h + 50 + r * 150; [40, 190].forEach(wx => { el("rect", xA({x: wx, y, width: 90, height: 90, rx: 4, fill: "#5a7d7c", "stroke-width": 4}), b); el("path", {d: `M${wx + 45} ${y} V${y + 90}`, stroke: INK, "stroke-width": 3}, b); });
      el("rect", xA({x: 20, y: y + 92, width: 280, height: 12, fill: "#fff", "stroke-width": 3}), b); for (let k = 0; k < 9; k++) el("path", {d: `M${30 + k * 32} ${y + 92} V${y + 66}`, stroke: INK, "stroke-width": 3}, b); } });
  g.aw = el("g", {transform: "translate(430 490)"}, g); el("rect", xA({x: 40, y: 0, width: 300, height: 310, fill: "#6d4c41", "stroke-width": 5}), g.aw); for (let i = 0; i < 6; i++) el("path", xA({d: `M${i * 60} 0 H${i * 60 + 60} L${i * 60 + 70} 60 H${i * 60 + 10} Z`, fill: i % 2 ? "#fff" : "#e63946", "stroke-width": 4}), g.aw);
  el("rect", {x: -700, y: 800, width: 3300, height: 1400, fill: "#6c757d"}, g); el("rect", {x: -700, y: 800, width: 3300, height: 40, fill: "#adb5bd"}, g);
  for (let i = 0; i < 9; i++) el("rect", {x: -100 + i * 230, y: 930, width: 110, height: 14, fill: "#f8f9fa", opacity: .8}, g);
  g.taxi = el("g", {}, g); el("path", xA({d: "M-150 0 V-60 Q-150 -76 -130 -78 L-80 -82 L-50 -130 H60 L96 -82 L140 -76 Q156 -72 156 -54 V0 Z", fill: "#ffd60a", "stroke-width": 5}), g.taxi);
  el("path", xA({d: "M-38 -122 H52 L80 -86 H-62 Z", fill: "#bde0fe", "stroke-width": 4}), g.taxi); el("path", {d: "M6 -122 V-86", stroke: INK, "stroke-width": 4}, g.taxi);
  [-90, 96].forEach(x => el("circle", xA({cx: x, cy: 0, r: 30, fill: "#343a40", "stroke-width": 5}), g.taxi));
  g.ppl = [["#2a9d8f", 0], ["#e76f51", 1], ["#6a4c93", 2]].map(([c, i]) => g19Person(g, {col: c, h: 230, skin: "#a8744f", legs: "#264653", auto: false}));
  g.rain = el("g", {}, g); seed = 77; g.rd = []; for (let i = 0; i < 46; i++) g.rd.push({e: el("path", {d: "M0 0 l-14 60", stroke: "#e0fbfc", "stroke-width": 4, "stroke-linecap": "round"}, g.rain), x: -150 + rnd() * 2000, p: rnd()});
  g.hail = el("g", {}, g); g.hd = []; for (let i = 0; i < 8; i++) g.hd.push({e: el("circle", {r: 9, fill: "#fff", stroke: "#adb5bd", "stroke-width": 3}, g.hail), x: rnd() * 1500, p: rnd()});
  g.run = (t, k, hk = 0) => { op(g.dark, .55 * k); tf(g.cl, `translate(${lerp(1900, 810, ease(clamp(k * 1.4)))} 120)`); op(g.rain, ramp(k, .45, .7));
    g.rd.forEach(r => { const q = (t * 1.3 + r.p) % 1; tf(r.e, `translate(${r.x + q * 60} ${-100 + q * 1000})`); });
    g.hd.forEach(h => { const q = (t * .8 + h.p) % 1, y = q < .8 ? -50 + q / .8 * 850 : 800 - 60 * Math.sin((q - .8) / .2 * Math.PI); tf(h.e, `translate(${h.x + 100 * q} ${y})`); }); op(g.hail, hk);
    tf(g.taxi, `translate(${lerp(-500, 2150, ((t * .085) % 1))} 905)`);   // 12 Dec: wraps off-screen at both ends (it popped out at x 1500)
    // 12 Dec: walkers 1 and 2 go LEFT, so they face left (they moonwalked); the legs step with the distance walked (no sliding)
    g.ppl.forEach((pp, i) => { const x0 = [150, 1000, 1350][i], go = ease(ramp(k, .3 + i * .08, .6 + i * .08)), x = lerp(x0, [520, 640, 760][i], go); xWalk(pp, x, 800, i ? -1 : 1, Math.abs(x - x0), Math.abs([520, 640, 760][i] - x0)); }); };
  return g; }

/* ======================================================================================================================
   COLD OPEN (c0 silent, then the hook). East Coast Park, Singapore, the sea to the south-east: a storm cloud grows over the sea and a
   grey funnel comes down to meet a ring of spray -> on "spinning" CLOSE from the sea surface: the funnel spinning (the label waterspout)
   -> on "They" a globe: a pin off Singapore, then the globe turns to Florida in the USA (a pin, the Florida Keys) -> on "And storms" the
   globe turns back west to India: lightning off Singapore, lightning and hail over India -> on "So" the same beach on a sunny morning, a
   small white cloud, "?" -> Pip's close-up under the park shelter. */
S.coldOpen = (() => { const s = scene("coldOpen", "#8ecae6", "#fefae0"), st = xWhole(s);
  s.A = el("g", {}, st); s.park = g19Park(s.A, {sky: [[0, "#6c757d"], [.6, "#adb5bd"], [1, "#e9ecef"]]}); s.tw = g19Tower(s.park.cloud, {sd: 23, dark: "#5c677d"}); s.baseA = g19Base(s.park.cloud, 760, "#6c757d", 24);
  s.spA = g19Spout(s.park.cloud, 170); s.cardA = povCard17(st, "📍 OFF EAST COAST PARK, SINGAPORE");
  s.B = el("g", {}, st); s.wB = pSpoutWide(s.B, {x: 760}); s.lB = g19Label(s.B, "a waterspout 🌀", "#2d6a4f", 52);
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#03045e"], [1, "#3a0ca3"]])); seed = 5; for (let i = 0; i < 70; i++) el("circle", {cx: -150 + rnd() * 1920, cy: -60 + rnd() * 1080, r: 1.5 + rnd() * 2.5, fill: "#fff", opacity: .3 + rnd() * .5}, s.C);
  s.gl = g19Globe(s.C, 400); tf(s.gl, "translate(810 470)"); s.pSG = s.gl.pin(103.9, 1.3, "#e63946", "Singapore"); s.pFL = s.gl.pin(-81.4, 24.7, "#e63946", "Florida Keys, USA");
  s.pIN = s.gl.pin(88.4, 22.6, "#ff9f1c", "India"); s.iSG = el("g", {}, s.gl.top); g19SpoutIcon(s.iSG, .7); s.iFL = el("g", {}, s.gl.top); g19SpoutIcon(s.iFL, .7);
  s.bSG = g19BoltIcon(s.gl.top, 1.1); s.bIN = g19BoltIcon(s.gl.top, 1.1); s.hIN = el("g", {}, s.gl.top); [[0, 0], [26, 8], [12, 30]].forEach(([x, y]) => el("circle", {cx: x, cy: y, r: 12, fill: "#fff", stroke: "#5390d9", "stroke-width": 4}, s.hIN));
  s.rowC = chip(s.C, "⚡ lightning      🧊 hail", "#1b1b3a", {fs: 44});
  s.E = el("g", {}, st); s.parkE = g19Park(s.E); s.puE = g19Puff(s.parkE.cloud, 300, 6); s.qE = xT(s.E, 1180, 200, "?", 230, "#ffd60a");
  s.cuP = xCU(st, "pip", "#bde0fe", "#e9ecef", d => { const g = el("g", {transform: "translate(1210 560)"}, d); el("path", xA({d: "M-330 -300 L0 -470 L330 -300 Z", fill: "#bc4749", "stroke-width": 8}), g);
    [-260, 260].forEach(x => el("rect", xA({x: x - 14, y: -300, width: 28, height: 600, fill: "#8d6e63", "stroke-width": 6}), g)); seed = 3;
    for (let i = 0; i < 26; i++) el("path", {d: `M${-500 + rnd() * 1000} ${-440 + rnd() * 900} l-10 50`, stroke: "#90e0ef", "stroke-width": 5, "stroke-linecap": "round"}, g); });
  s.run = t => { const a = (w, f) => xW("hook", w, f), t0 = SC.coldOpen.t0, tS = a("spinning", .02) - .1, tTh = a("they", .3) - .1, tA = a("and#2", .5) - .1, tSo = a("so", .72) - .1;
    xVis(s.A, t < tS); xVis(s.B, xIn(t, tS, tTh)); xVis(s.C, xIn(t, tTh, tSo)); xVis(s.E, t >= tSo);
    // A: the cloud grows over the sea and the funnel comes down (picture only)
    s.park.run(t); s.tw.grow(lerp(.55, 1, ease(ramp(t, t0 - .4, t0 + 3)))); tf(s.tw, "scale(.44)"); tf(s.park.cloud, "translate(1000 380)"); tf(s.baseA, "translate(60 0)");
    s.spA.set(t, ease(ramp(t, t0 + 1.2, t0 + 3.6)), {spray: ramp(t, t0 + 3.0, t0 + 3.8), spot: 1 - ramp(t, t0 + 3, t0 + 4), bend: 10}); tf(s.spA, "translate(140 0) scale(.5 1)");
    pCard(s.cardA, t, t0 + .4, tS, 860);
    // B: close from the sea surface
    s.wB.sp.set(t, 1, {spray: 1, bend: 30}); popAt(s.lB, 760, 120, t, a("waterspout", .25));
    // C: the globe: Singapore, then the long way east across the Pacific to Florida, then back west to India
    const kF = ease(ramp(t, a("florida", .35) - .7, a("florida", .35) + .3)), kI = ease(ramp(t, tA, tA + 1.1));
    let lon = g19Lon(103.8, -81.4, kF, true); if (t > tA) lon = g19Lon(-81.4 + 360, 95, kI); const lat = lerp(lerp(4, 24, kF), 14, kI);
    s.gl.view(lon, lat); s.gl.lit(0, 0); s.gl.pinRun(s.pSG, t, a("singapore", .3)); s.gl.pinRun(s.pFL, t, a("florida", .35) + .15); s.gl.pinRun(s.pIN, t, a("india", .5) - .2);
    const P = (q, ll, dx, dy, k) => { const [x, y, f, cc] = s.gl.P(ll[0], ll[1]); tf(q, `translate(${x + dx} ${y + dy}) scale(${k})`); op(q, f ? ramp(cc, .05, .25) * (k > 0 ? 1 : 0) : 0); };
    P(s.iSG, [103.9, 1.3], 60, 20, Math.max(0, pop(t, a("singapore", .3) + .2)) * (t < tA ? 1 : 0)); P(s.iFL, [-81.4, 24.7], 70, 20, Math.max(0, pop(t, a("florida", .35) + .4)));
    P(s.bSG, [103.9, 1.3], 60, 0, Math.max(0, pop(t, a("lightning", .55))) * (t > tA ? 1 : 0)); P(s.bIN, [88.4, 22.6], -60, -95, Math.max(0, pop(t, a("india", .5))));   // 12 Dec: over eastern India, clear of the Singapore label
    P(s.hIN, [88.4, 22.6], -105, -10, Math.max(0, pop(t, a("hail", .6) + .1)) * (t > tA ? 1 : 0));
    popAt(s.rowC, 810, 40, t, a("lightning", .55)); op(s.rowC, t > tA ? ramp(t, a("lightning", .55), a("lightning", .55) + .2) : 0);   // 12 Dec: above the globe (it was under the captions)
    // E: a sunny morning, a small cloud: "?"
    s.parkE.run(t); tf(s.puE, `scale(${.8 + .06 * Math.sin(t)})`); tf(s.qE, `translate(1180 200) scale(${Math.max(0, pop(t, a("wild", .97) - .3)) * (1 + .05 * Math.sin(t * 5))}) translate(-1180 -200)`);
    xCUrun(s.cuP, "pip1", t); };
  return s; })();

/* ======================================================================================================================
   LAST TIME'S ANSWER (EP17's think question: why can't a water bear stay a tun forever?): a tun on dry moss, the card LAST TIME and
   the question -> on "As" three icons in one row (eat, grow, have young), each crossed -> on "So" rain falls on the moss and the water
   bear wakes up and walks -> on "Today" a storm cloud raining over the sea, "?" (the bridge to today). */
S.answer = (() => { const s = scene("answer", "#fff3c4", "#ffd166"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#ffd166"], [1, "#f4a259"]])); el("rect", {x: -700, y: 700, width: 3300, height: 1700, fill: "#b9c7d6"}, s.A);
  s.cuA = wCushion(s.A, 900, 380, {sd: 12, n: 50}); tf(s.cuA, "translate(810 760)"); s.cuA.dry(1); s.tunA = wTun(s.A, {alone: true}); s.qA = xT(s.A, 1320, 420, "?", 220, "#fff");
  s.cqA = chip(s.A, "Why can't a water bear stay a tun forever?", "#e63946", {fs: 42});
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#caffbf"], [1, "#9bf6ff"]])); s.tunB = wTun(s.B, {alone: true});
  s.ic = [["🍃", "eat"], ["📏", "grow"], ["🥚", "have young"]].map(([e, l], i) => { const g = el("g", {}, s.B); el("circle", xA({r: 120, fill: "#fff"}), g); emo(g, 0, -10, 130, e); g.x = xCross(g, 80); xT(g, 0, 190, l, 50, INK); return g; });
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#8d99ae"], [1, "#ced4da"]])); el("rect", {x: -700, y: 700, width: 3300, height: 1700, fill: "#b9c7d6"}, s.C);
  s.cuC = wCushion(s.C, 900, 380, {sd: 12, n: 50}); tf(s.cuC, "translate(810 760)"); s.wbC = wBear(s.C, {sd: 3}); s.drops = [0, 1, 2, 3, 4, 5, 6].map(() => wRain(s.C, 22));
  s.D = el("g", {}, st); xBg(s.D, xGrad([[0, "#5fa8d3"], [1, "#fefae0"]])); el("rect", {x: -700, y: 780, width: 3300, height: 1400, fill: "#2a9dc4"}, s.D);
  s.twD = g19Tower(s.D, {sd: 23, k: .9, dark: "#6c757d"}); tf(s.twD, "translate(700 780) scale(.66)"); s.rD = []; seed = 9; for (let i = 0; i < 18; i++) s.rD.push({e: el("path", {d: "M0 0 l-8 46", stroke: "#e0fbfc", "stroke-width": 5, "stroke-linecap": "round"}, s.D), x: 560 + rnd() * 420, p: rnd()});
  s.qD = xT(s.D, 1300, 600, "?", 260, "#ffd60a");
  s.last = chip(st, "✅ LAST TIME", "#06d6a0", {fs: 44, ink: INK});
  s.run = t => { const a = (w, f) => xW("answer", w, f), t0 = SC.answer.t0, tAs = a("as", .4) - .1, tSo = a("so", .65) - .1, tT = a("today", .85) - .1;
    xVis(s.A, t < tAs); xVis(s.B, xIn(t, tAs, tSo)); xVis(s.C, xIn(t, tSo, tT)); xVis(s.D, t >= tT);
    tf(s.tunA, `translate(700 ${640 + 4 * Math.sin(t * 1.4)}) scale(1.1)`); tf(s.qA, `translate(1320 420) scale(${Math.max(0, pop(t, a("why", .2))) * (1 + .05 * Math.sin(t * 5))}) translate(-1320 -420)`);
    popAt(s.cqA, 810, 200, t, a("why", .2) + .1);
    tf(s.tunB, "translate(810 260) scale(.8)"); const W = ["eat", "grow", "young"]; s.ic.forEach((g, i) => { const tw = a(W[i], .45 + i * .05); popAt(g, 380 + i * 430, 640, t, tw - .2); tf(g.x, `scale(${Math.max(0, pop(t, tw + .2))})`); });
    tf(s.wbC, "translate(810 690) scale(.8)"); const kw = ramp(t, a("wakes", .7) - .4, a("wakes", .7) + .6); s.wbC.tuck(1 - kw); s.wbC.walk(t * 5, kw);
    s.drops.forEach((d, i) => { const q = ((t * .9 + i * .17) % 1); tf(d, `translate(${300 + i * 170} ${120 + q * 560})`); op(d, q < .92 ? 1 : 0); });
    s.rD.forEach(r => { const q = (t * 1.1 + r.p) % 1; tf(r.e, `translate(${r.x} ${800 - 140 + q * 140})`); op(r.e, .9 * Math.sin(q * Math.PI)); });
    tf(s.qD, `translate(1300 600) scale(${Math.max(0, pop(t, a("rain#2", .93) - .2)) * (1 + .05 * Math.sin(t * 5))}) translate(-1300 -600)`);
    popAt(s.last, 810, 70, t, t0 - .2); op(s.last, on(t, t0 - .2, tAs, .2)); };
  return s; })();

/* the welcome board: a cut to a closer framing on "Second" and back to the wide one on "third" (house rule: no picture holds over 10 s) */
(function () { const W0 = S.welcome.run; S.welcome.run = t => { W0(t); const c2 = cue("welcome", "second", .55) - .1, c3 = cue("welcome", "third", .8) - .1;
  if (xIn(t, c2, c3)) { const b = S.welcome.board; tf(b, b.getAttribute("transform") + " translate(0 12) scale(1.18)"); } }; })();

/* ======================================================================================================================
   AROUND THE WORLD (f1): the globe turning, the chip WILD WEATHER AROUND THE WORLD -> on "Singapore" a year of 365 days, lightning on
   about every other day (176 days, counted up) -> on "And in India" the globe turns to India -> on "Kolkata" the real map of India,
   West Bengal lit, Kolkata pinned -> on "April" April and May -> on "sudden" a Kolkata street one afternoon: the sky darkens, a storm line
   arrives, people step under an awning, rain, a soft far glow of lightning, a few hail pellets bounce. */
S.globeTour = (() => { const s = scene("globeTour", "#03045e", "#3a0ca3"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#03045e"], [1, "#3a0ca3"]])); seed = 15; for (let i = 0; i < 70; i++) el("circle", {cx: -150 + rnd() * 1920, cy: -60 + rnd() * 1080, r: 1.5 + rnd() * 2.5, fill: "#fff", opacity: .3 + rnd() * .5}, s.A);
  s.gl = g19Globe(s.A, 400); tf(s.gl, "translate(810 500)"); s.pSG = s.gl.pin(103.82, 1.35, "#e63946", "Singapore"); s.pK = s.gl.pin(88.36, 22.57, "#ff9f1c", "India");
  s.tA = chip(s.A, "🌏 WILD WEATHER AROUND THE WORLD", "#f72585", {fs: 46});
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#e0fbfc"], [1, "#bde0fe"]])); s.days = [];
  s.gB = el("g", {transform: "translate(801 210) scale(.94) translate(-801 -210)"}, s.B);   // 12 Dec: shrunk so the last column clears the KEY WORDS shelf (was 10 px under it)
  for (let i = 0; i < 365; i++) { const c = i % 28, r = Math.floor(i / 28), e = el("rect", {x: 160 + c * 46, y: 210 + r * 46, width: 40, height: 40, rx: 8, fill: "#fff", stroke: "#adb5bd", "stroke-width": 2}, s.gB); s.days.push(e); }
  s.bolts = []; for (let i = 0; i < 365; i++) if (i % 2 === 0 && s.bolts.length < 176) { const c = i % 28, r = Math.floor(i / 28); s.bolts.push(el("path", {d: `M${160 + c * 46 + 24} ${210 + r * 46 + 6} L${160 + c * 46 + 12} ${210 + r * 46 + 22} H${160 + c * 46 + 20} L${160 + c * 46 + 16} ${210 + r * 46 + 34} L${160 + c * 46 + 30} ${210 + r * 46 + 16} H${160 + c * 46 + 22} Z`, fill: "#ffd60a", stroke: INK, "stroke-width": 2}, s.gB)); }
  s.cntB = xT(s.B, 810, 900, "", 64, INK); s.hB = chip(s.B, "📍 SINGAPORE: ONE YEAR", "#3a86ff", {fs: 44});
  s.D = el("g", {}, st); s.mapD = g19Map(s.D, GEO19.IN, {main: "india", sea: "#90e0ef"}); s.wb = el("path", {d: GEO19.IN.wb, fill: "#ffd166", stroke: INK, "stroke-width": 4, opacity: 0}, s.D);
  s.kPin = g19Pin(s.D, "#e63946", 1.2); s.kLab = g19Label(s.D, "Kolkata", INK, 44); s.wbLab = g19Label(s.D, "West Bengal", "#9c6644", 40); s.inLab = g19Label(s.D, "INDIA", "#386641", 52);
  s.E = el("g", {}, st); xBg(s.E, xGrad([[0, "#ffe5d9"], [1, "#ffcad4"]])); s.cA = g19Cal(s.E, "APRIL", "4", 300, "#e76f51"); s.cM = g19Cal(s.E, "MAY", "5", 300, "#e76f51");
  s.kb = chip(s.E, "⛈️ Kal Baisakhi", "#6a040f", {fs: 44});
  s.F = el("g", {}, st); s.str = g19Street(s.F); s.glF = g19Glow(s.F, 420, "#e0aaff"); tf(s.glF, "translate(1500 150)"); s.cardF = povCard17(st, "📍 KOLKATA, WEST BENGAL · AN APRIL AFTERNOON");
  s.run = t => { const a = (w, f) => xW("f1", w, f), t0 = SC.globeTour.t0, tS = a("singapore", .15) - .1, tA = a("and#2", .46) - .1, tK = a("kolkata", .52) - .1, tAp = a("april", .64) - .1, tSu = a("sudden", .78) - .1;
    xVis(s.A, t < tS || xIn(t, tA, tK)); xVis(s.B, xIn(t, tS, tA)); xVis(s.D, xIn(t, tK, tAp)); xVis(s.E, xIn(t, tAp, tSu)); xVis(s.F, t >= tSu);
    // A: the globe (on Singapore first; then it turns to India)
    const kI = ease(ramp(t, tA, tK - .1)); s.gl.view(lerp(t < tA ? 103.8 - 8 * Math.sin((t - t0) * .4) : 103.8, 88, kI), lerp(4, 20, kI)); s.gl.lit(kI, 0);
    s.gl.pinRun(s.pSG, t, t0 + .4); s.gl.pinRun(s.pK, t, tA + .5); popAt(s.tA, 810, 70, t, t0 + .1); op(s.tA, t < tS ? 1 : 0);
    // B: lightning on about every other day
    const kc = ramp(t, a("about", .3) - .3, a("year", .4) + .4), n = Math.round(176 * kc); s.bolts.forEach((b, i) => op(b, i < n ? 1 : 0)); s.days.forEach((d, i) => set(d, "fill", i % 2 === 0 && i / 2 < n ? "#fff3b0" : "#fff"));
    s.cntB.textContent = n ? `⚡ ${n} days a year: about every other day` : ""; popAt(s.hB, 810, 120, t, tS + .1);
    // D: India, West Bengal, Kolkata
    op(s.wb, ramp(t, a("bengal", .58) - .3, a("bengal", .58))); g19PinRun(s.kPin, GEO19.IN.kolkata[0], GEO19.IN.kolkata[1], t, tK + .1); popAt(s.kLab, GEO19.IN.kolkata[0] + 170, GEO19.IN.kolkata[1] + 30, t, tK + .3);
    popAt(s.wbLab, GEO19.IN.wbLab[0] - 190, GEO19.IN.wbLab[1] - 90, t, a("bengal", .58)); popAt(s.inLab, 560, 420, t, tK + .1);
    // E: April and May, the Kal Baisakhi
    popAt(s.cA, 560, 420, t, tAp + .05); popAt(s.cM, 1060, 420, t, a("may", .66)); popAt(s.kb, 810, 760, t, a("kal", .7) - .1);
    // F: the storm arrives over a Kolkata street (soft far lightning, a few hail pellets)
    s.str.run(t, ramp(t, tSu - .2, tSu + 2.2), ramp(t, a("hail", .95) - .5, a("hail", .95))); const tl = a("lightning#2", .9);
    op(s.glF, .55 * Math.pow(Math.max(0, 1 - Math.abs(t - tl - .2) / .5), 2)); pCard(s.cardF, t, tSu + .1, SC.globeTour.t1 + .5, 120); };
  return s; })();

/* Pip's line (pip4): his close-up under a shop awning, the rain behind him (Short 1: after the hailstone) */
S.inKolkata = (() => { const s = scene("inKolkata", "#8d99ae", "#ced4da"), st = xWhole(s);
  xBg(st, xGrad([[0, "#8d99ae"], [1, "#ced4da"]]));
  // 12 Dec: "I go indoors!": Pip is INSIDE a room (warm wall, floor), the storm only through the window (he stood in the rain under a floating awning strip)
  s.cu = xCU(st, "pip", "#ffe8d6", "#ddbea9", d => { el("rect", {x: -700, y: 1010, width: 3300, height: 1200, fill: "#b08968"}, d); el("rect", {x: -700, y: 990, width: 3300, height: 24, fill: "#7f5539"}, d);
    const g = el("g", {transform: "translate(1070 470) scale(.85)"}, d);   /* 12 Dec: clear of the KEY WORDS shelf */ el("rect", xA({x: -330, y: -250, width: 660, height: 500, fill: "#22223b", "stroke-width": 10}), g);
    const c = xClip(g, ["rect", {x: -320, y: -240, width: 640, height: 480}]); xBg(c, xGrad([[0, "#495057"], [1, "#8d99ae"]])); s.wBolt = g19Bolt(c, 20, 300, 6, .5); tf(s.wBolt, "translate(140 -230)");
    s.wRain = []; seed = 8; for (let i = 0; i < 30; i++) s.wRain.push({e: el("path", {d: "M0 0 l-10 46", stroke: "#e0fbfc", "stroke-width": 5, "stroke-linecap": "round"}, c), x: -320 + rnd() * 660, p: rnd()});
    el("path", {d: "M0 -250 V250 M-330 0 H330", stroke: "#f8f9fa", "stroke-width": 12}, g); el("rect", xA({x: -360, y: 250, width: 720, height: 26, fill: "#f8f9fa"}), g); });
  s.run = t => { xCUrun(s.cu, "pip4", t, {x: 560, h: 640}); const sg = xSeg("pip4"); if (sg && t > sg.t1 + .3) xVis(s.cu, 1);
    s.wRain.forEach(r => { const q = (t * 1.4 + r.p) % 1; tf(r.e, `translate(${r.x - 120 * q} ${-280 + q * 560})`); }); s.wBolt.show(sg ? .9 * Math.max(0, 1 - Math.abs(t - sg.t0 - .5) / .25) : 0); };
  return s; })();

/* ======================================================================================================================
   STAY SAFE (f2): a storm cloud over a park: a lone tree and the sea, each crossed -> on "In many Singapore schools" a school field: a
   lightning warning light on its pole glows and turns, pupils walk to the covered walkway -> on "In India" a phone with a lightning map
   (strikes nearby, a blue dot: you), the label Damini app (no logo). */
S.safeLightning = (() => { const s = scene("safeLightning", "#6c757d", "#adb5bd"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#495057"], [1, "#ced4da"]])); s.baseA = g19Base(s.A, 2600, "#5c677d", 27); tf(s.baseA, "translate(810 160)");
  el("rect", {x: -700, y: 700, width: 3300, height: 1600, fill: "#74c69d"}, s.A); el("rect", {x: 900, y: 700, width: 2000, height: 1600, fill: "#2a9dc4"}, s.A); el("path", {d: "M900 700 V2000", stroke: INK, "stroke-width": 5}, s.A);
  const tr = el("g", {transform: "translate(430 720)"}, s.A); el("path", xA({d: "M-24 0 L-14 -300 H14 L24 0 Z", fill: "#7f5539"}), tr); [[0, -380, 170], [-110, -280, 120], [110, -280, 120]].forEach(([x, y, r]) => el("circle", xA({cx: x, cy: y, r, fill: "#40916c"}), tr));
  s.xT1 = xCross(s.A, 70); s.xT2 = xCross(s.A, 70); s.lT = g19Label(s.A, "trees", INK, 48); s.lW = g19Label(s.A, "water", INK, 48);
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#6c757d"], [1, "#ced4da"]])); el("rect", {x: -700, y: 640, width: 3300, height: 1600, fill: "#52b788"}, s.B);
  const sch = el("g", {transform: "translate(1180 640)"}, s.B); el("rect", xA({x: -420, y: -380, width: 840, height: 380, fill: "#f8f9fa"}), sch); for (let r = 0; r < 3; r++) el("rect", {x: -420, y: -370 + r * 120, width: 840, height: 30, fill: "#4361ee"}, sch);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) el("rect", xA({x: -390 + c * 115, y: -330 + r * 120, width: 70, height: 50, fill: "#bde0fe", "stroke-width": 3}), sch);
  // 12 Dec: the covered walkway stands on the field in front (its feet at y 880), so the pupils really end UNDER its roof (they ended on the open field)
  s.walk = el("g", {transform: "translate(0 880)"}, s.B); el("rect", {x: 380, y: -6, width: 760, height: 16, fill: "#adb5bd", opacity: .8}, s.walk);
  [400, 640, 880, 1120].forEach(x => el("rect", xA({x: x - 10, y: -268, width: 20, height: 268, fill: "#6c757d", "stroke-width": 4}), s.walk));
  el("path", xA({d: "M360 -268 L380 -310 H1140 L1160 -268 Z", fill: "#8d99ae"}), s.walk); el("rect", xA({x: 360, y: -272, width: 800, height: 26, fill: "#adb5bd"}), s.walk);
  s.pole = el("g", {transform: "translate(-20 760)"}, s.B); el("rect", xA({x: -10, y: -560, width: 20, height: 560, fill: "#adb5bd"}), s.pole); el("rect", xA({x: -34, y: -640, width: 68, height: 86, rx: 18, fill: "#ffb703"}), s.pole);
  s.beam = el("path", {d: "M0 -598 L420 -680 L420 -516 Z", fill: "#ffd60a", opacity: .6}, s.pole); s.glowB = g19Glow(s.pole, 90, "#ffd60a"); tf(s.glowB, "translate(0 -598)");
  s.lB = pLab(s.B, 220, -40, "lightning warning light", INK, 40);
  s.kids = [0, 1, 2, 3].map(i => g19Person(s.B, {col: "#3a86ff", legs: "#1d3557", h: 200, skin: ["#f1c27d", "#c68642", "#e0ac69", "#8d5524"][i], auto: false}));
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#ffe8d6"], [1, "#ddbea9"]])); const win = el("g", {transform: "translate(1130 400)"}, s.C);   /* 12 Dec: clear of the KEY WORDS shelf */ el("rect", xA({x: -240, y: -200, width: 480, height: 400, fill: "#5c677d", "stroke-width": 8}), win);
  seed = 21; for (let i = 0; i < 16; i++) el("path", {d: `M${-220 + rnd() * 440} ${-180 + rnd() * 320} l-8 40`, stroke: "#e0fbfc", "stroke-width": 4}, win); el("path", {d: "M0 -200 V200 M-240 0 H240", stroke: INK, "stroke-width": 8}, win);
  s.ph = g19Phone(s.C); tf(s.ph, "translate(620 500) scale(1.25)"); const sc = s.ph.scr; el("rect", {x: -150, y: -260, width: 300, height: 70, fill: "#3a0ca3"}, sc); xT(sc, 0, -214, "⚡ Lightning nearby", 26, "#fff");
  el("rect", {x: -150, y: -190, width: 300, height: 450, fill: "#e9f5db"}, sc); el("path", {d: "M-150 40 Q-40 0 40 80 T150 60", stroke: "#90e0ef", "stroke-width": 16, fill: "none"}, sc);
  for (let i = 0; i < 4; i++) el("path", {d: `M${-130 + i * 30} ${-170 + i * 70} H${130 - i * 20}`, stroke: "#adb5bd", "stroke-width": 6}, sc);
  s.sb = [[-80, -100], [70, -40], [-40, 160], [90, 190]].map(([x, y]) => { const g = el("g", {transform: `translate(${x} ${y})`}, sc); el("circle", {r: 30, fill: "#ffd60a", opacity: .35}, g); g19BoltIcon(g, .6); return g; });
  s.me = el("circle", {cx: 10, cy: 60, r: 16, fill: "#3a86ff", stroke: "#fff", "stroke-width": 6}, sc); s.meR = el("circle", {cx: 10, cy: 60, r: 16, fill: "none", stroke: "#3a86ff", "stroke-width": 4}, sc);
  s.lC = g19Label(s.C, "the Damini app", "#3a0ca3", 46); s.lY = pLab(s.C, 230, 120, "you", "#3a86ff", 40);
  s.run = t => { const a = (w, f) => xW("f2", w, f), tI = a("in", .26) - .1, tI2 = a("in#2", .7) - .1;
    xVis(s.A, t < tI); xVis(s.B, xIn(t, tI, tI2)); xVis(s.C, t >= tI2);
    tf(s.xT1, `translate(430 470) scale(${Math.max(0, pop(t, a("trees", .13) + .1))})`); tf(s.xT2, `translate(1350 860) scale(${Math.max(0, pop(t, a("water", .18) + .1))})`);
    popAt(s.lT, 430, 760, t, a("trees", .13)); popAt(s.lW, 1350, 760, t, a("water", .18));
    // B: the warning light glows and turns (slow, steady; no strobe), the pupils walk under the covered walkway
    const rot = (t * 120) % 360; tf(s.beam, `translate(0 0) rotate(${rot} 0 -598) scale(1 1)`); op(s.beam, .75 * (.55 + .45 * Math.cos(rot * Math.PI / 180))); op(s.glowB, .8 + .2 * Math.sin(t * 2));   // 12 Dec: brighter beam
    pLabRun2(s.lB, -20, 130, t, a("warning", .45)); const kg = ease(ramp(t, tI + .5, a("shelter", .6) + .7));
    // 12 Dec: the pupils walk in a line (110 px apart, never through each other) from the open field to under the walkway roof, legs stepping with the distance
    s.kids.forEach((k, i) => { const x = lerp(120 - i * 110, 1010 - i * 180, kg), D = 890 - i * 70; xWalk(k, x, 878, 1, x - (120 - i * 110), D); });
    // C: the phone's lightning map
    s.sb.forEach((b, i) => { const q = (t * .5 + i * .27) % 1; op(b, q < .6 ? 1 : .3); }); const q = (t * .8) % 1; set(s.meR, "r", 16 + 40 * q); op(s.meR, 1 - q);
    popAt(s.lC, 1150, 760, t, a("damini", .78)); pLabRun2(s.lY, 620 + 10 * 1.25, 500 + 60 * 1.25, t, a("shows", .82)); };
  return s; })();

/* ======================================================================================================================
   HAIL (f3): the real map of Singapore, Bukit Batok pinned, hail falling there, the date June 2013 -> on "USA" the globe turns the long
   way east across the Pacific to the USA, July 2010 -> on "hailstone" the hailstone at TRUE SIZE beside a ruler: 8 inches / 20 cm ->
   on "fell" (in Vivian) the real map of the USA: South Dakota lit, Vivian pinned -> on "As big as" the hailstone beside a volleyball to the
   same scale, BIGGEST EVER IN THE USA! */
S.hailWorld = (() => { const s = scene("hailWorld", "#90e0ef", "#caf0f8"), st = xWhole(s), KCM = 27;
  s.A = el("g", {}, st); s.mapA = g19Map(s.A, GEO19.SG, {sea: "#48cae4", land: "#b7e4c7"}); s.pinA = g19Pin(s.A, "#e63946", 1.2); s.labA = g19Label(s.A, "Bukit Batok", INK, 46);
  s.hA = []; seed = 18; for (let i = 0; i < 14; i++) s.hA.push({e: el("circle", {r: 8, fill: "#fff", stroke: "#5390d9", "stroke-width": 3}, s.A), x: (rnd() - .5) * 220, p: rnd()});
  s.dA = chip(s.A, "🧊 hail · 25 June 2013", "#118ab2", {fs: SHORT ? 56 : 44}); s.rare = chip(s.A, "Hail is rare in Singapore", "#1b1b3a", {fs: SHORT ? 56 : 42});
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#03045e"], [1, "#3a0ca3"]])); seed = 19; for (let i = 0; i < 70; i++) el("circle", {cx: -150 + rnd() * 1920, cy: -60 + rnd() * 1080, r: 1.5 + rnd() * 2.5, fill: "#fff", opacity: .3 + rnd() * .5}, s.B);
  s.gl = g19Globe(s.B, 400); tf(s.gl, "translate(810 480)"); s.gV = s.gl.pin(-100.28, 43.89, "#e63946", "USA"); s.dB = chip(s.B, "🧊 July 2010", "#118ab2", {fs: SHORT ? 56 : 44});
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#e0fbfc"], [1, "#a2d2ff"]])); s.hC = g19BigHail(s.C, 10.2 * KCM); s.ruC = g19Ruler(s.C, 8, KCM); s.lC = chip(s.C, "8 inches = 20 cm across", "#3a0ca3", {fs: SHORT ? 56 : 46});
  s.D = el("g", {}, st); s.mapD = el("g", {}, s.D); g19Map(s.mapD, GEO19.US, {main: "usa", lines: "states", sea: "#90e0ef", land: "#e9edc9", mainCol: "#b7e4c7"});
  s.sdD = el("path", {d: GEO19.US.sd, fill: "#ffd166", stroke: INK, "stroke-width": 4}, s.mapD); s.pinD = g19Pin(s.mapD, "#e63946", 1.3); s.labD = g19Label(s.mapD, "Vivian, South Dakota", INK, 46); s.usD = g19Label(s.mapD, "USA", "#386641", 52);
  s.E = el("g", {}, st); xBg(s.E, xGrad([[0, "#fff1e6"], [1, "#ffd6a5"]])); s.hE = g19BigHail(s.E, 10.2 * KCM * .8); s.vbE = g19Volleyball(s.E, 10.5 * KCM * .8); s.ruE = g19Ruler(s.E, 8, KCM * .8);
  s.rE = [g19Label(s.E, "hailstone", INK, 44), g19Label(s.E, "volleyball", INK, 44)]; s.big = xRubber(s.E, "BIGGEST EVER IN THE USA!", "#d62828", 64);
  s.run = t => { const a = (w, f) => xW("f3", w, f), hasA = xHas("f3", "bukit"), tU = a("usa", .3) - .45, tH = a("hailstone", .5) - .1, tV = (xHas("f3", "fell#2") ? a("fell#2", .62) : a("fell", .62)) - .1, tAs = a("as", .75) - .1;
    xVis(s.A, hasA && t < tU); xVis(s.B, xIn(t, hasA ? tU : -1e9, tH)); xVis(s.C, xIn(t, tH, tV)); xVis(s.D, xIn(t, tV, tAs)); xVis(s.E, t >= tAs);
    // A: Bukit Batok
    const [bx, by] = GEO19.SG.bb; tf(s.mapA, `translate(810 520) scale(1.25) translate(${-bx - 120} ${-by})`); const X = 810 + (-120) * 1.25, Y = 520;
    g19PinRun(s.pinA, X, Y, t, a("bukit", .3)); popAt(s.labA, X, Y + 70, t, a("batok", .32)); popAt(s.rare, 810, 110, t, SC.hailWorld.t0 + .1); op(s.rare, t < a("bukit", .3) + 1.5 ? 1 : 0);
    s.hA.forEach(h => { const q = (t * .8 + h.p) % 1; tf(h.e, `translate(${X + h.x} ${Y - 300 + q * 290})`); op(h.e, ramp(t, a("fell", .28), a("fell", .28) + .3) * (1 - q)); });
    popAt(s.dA, 810, 880, t, a("june", .36));
    // B: the globe turns east across the Pacific to the USA
    const kU = ease(ramp(t, tU + .1, tU + 1.6)); s.gl.view(g19Lon(103.8, -98, kU, true), lerp(5, 38, kU)); s.gl.lit(0, ramp(kU, .7, 1)); s.gl.pinRun(s.gV, t, tU + 1.5); popAt(s.dB, 810, 960, t, a("july", .45));
    // C: true size (KCM px per cm; drawn at scale it fits the screen)
    tf(s.hC, `translate(640 440) scale(${Math.max(0, pop(t, tH + .05))}) rotate(${4 * Math.sin(t)})`); tf(s.ruC, `translate(${640 - 4 * 2.54 * KCM} 790)`); op(s.ruC, ramp(t, a("eight", .55) - .2, a("eight", .55) + .1));
    popAt(s.lC, SHORT ? 810 : 1150, 200, t, a("inches", .58));   // 12 Dec: centred in the Short (it ran off the right edge)
    op(s.lC, ramp(t, a("inches", .58) - .05, a("inches", .58) + .1));
    // D: Vivian, South Dakota
    const [vx, vy] = GEO19.US.vivian; tf(s.mapD, `translate(810 520) scale(1.5) translate(${-vx} ${-vy})`); op(s.sdD, ramp(t, a("south", .67) - .2, a("south", .67) + .2));
    g19PinRun(s.pinD, vx, vy, t, tV + .2, .8); popAt(s.labD, vx, vy + 56, t, a("vivian", .64), .7); popAt(s.usD, vx + 260, vy + 220, t, tV + .1, .7);
    // E: the hailstone and a volleyball to the same scale
    tf(s.hE, `translate(520 420) rotate(${3 * Math.sin(t)})`); popAt(s.vbE, 1110, 420, t, a("volleyball", .8) - .1); tf(s.ruE, `translate(${520 - 4 * 2.54 * KCM * .8} 720)`);
    popAt(s.rE[0], 520, 880, t, tAs + .1); popAt(s.rE[1], 1110, 880, t, a("volleyball", .8)); xStampRun(s.big, 810, 90, t, a("biggest", .87));
  };
  return s; })();

/* ======================================================================================================================
   WATERSPOUTS (f4): the real map of Singapore with three small waterspouts in the sea round it (about 3 a year) -> on "like" off East
   Coast, July 2021 (a pin off East Coast Park) -> on "The Florida Keys" the real map of Florida, the Keys pinned, many small spouts
   round them -> on "mostly" a gentle fair-weather waterspout over turquoise water, flat cloud bases, the Sun out, a boat far away. */
S.spoutWorld = (() => { const s = scene("spoutWorld", "#90e0ef", "#caf0f8"), st = xWhole(s);
  s.A = el("g", {}, st); s.mapA = el("g", {}, s.A); g19Map(s.mapA, GEO19.SG, {sea: "#48cae4", land: "#b7e4c7"});
  s.icA = [[-520, 330], [560, 360], [380, -260]].map(([x, y]) => { const g = g19SpoutIcon(s.A, 1.1); g.xy = [810 + x * .9, 480 + y * .9]; return g; }); s.cA = chip(s.A, "🌀 about 3 waterspouts a year", "#2d6a4f", {fs: SHORT ? 56 : 46});
  s.B = el("g", {}, st); s.mapB = el("g", {}, s.B); g19Map(s.mapB, GEO19.SG, {sea: "#48cae4", land: "#b7e4c7"}); s.pinB = g19Pin(s.B, "#e63946", 1.2); s.icB = g19SpoutIcon(s.B, 1.3);
  s.labB = g19Label(s.B, "East Coast", INK, 46); s.dB = chip(s.B, "🌀 10 July 2021", "#2d6a4f", {fs: SHORT ? 56 : 46});
  s.C = el("g", {}, st); s.mapC = el("g", {}, s.C); g19Map(s.mapC, GEO19.US, {main: "usa", lines: "states", sea: "#90e0ef", land: "#e9edc9", mainCol: "#b7e4c7"}); el("path", {d: GEO19.US.fl, fill: "#ffd166", stroke: INK, "stroke-width": 3}, s.mapC);
  // 12 Dec: the Florida Keys drawn (1:10m islands, they were missing), the map zoomed in on them, strokes kept thin; the pin on the Keys, a ring round the chain
  el("path", {d: GEO19.US.keys, fill: "#ffd166", stroke: INK, "stroke-width": 2}, s.mapC); s.mapC.querySelectorAll("path").forEach(e => e.setAttribute("vector-effect", "non-scaling-stroke"));
  s.ringC = el("ellipse", {rx: 230, ry: 92, fill: "none", stroke: "#e63946", "stroke-width": 7, "stroke-dasharray": "18 12"}, s.C);
  s.pinC = g19Pin(s.C, "#e63946", 1.2); s.labC = g19Label(s.C, "Florida Keys, USA", INK, 46); s.icC = [];
  [[-450, -210], [-300, -110], [-470, 20], [350, -10], [500, 120], [-350, 190], [330, 230], [-560, -60], [560, -150]].forEach(([x, y], i) => s.icC.push({e: g19SpoutIcon(s.C, .7), x, y, p: i}));
  s.D = el("g", {}, st); xBg(s.D, xGrad([[0, "#48cae4"], [.6, "#caf0f8"], [1, "#fefae0"]])); el("rect", {x: -700, y: 700, width: 3300, height: 1600, fill: xGrad([[0, "#2ec4b6"], [1, "#00b4d8"]])}, s.D);
  s.sunD = el("g", {transform: "translate(150 150)"}, s.D); g19Sun(s.sunD, 70);   /* 12 Dec: the kit Sun */
  s.bD = g19Base(s.D, 900, "#ced4da", 44); tf(s.bD, "translate(1000 250)"); const b2 = g19Base(s.D, 700, "#dee2e6", 45); tf(b2, "translate(300 330) scale(.7)");
  s.spD = g19Spout(s.D, 450); tf(s.spD, "translate(1080 250)"); s.boat = g19Boat(s.D); s.lD = g19Label(s.D, "a gentler, fair-weather waterspout", "#2d6a4f", 42);
  s.run = t => { const a = (w, f) => xW("f4", w, f), tL = a("like", -5) - .1, tF = a("florida", .5) - .3, tM = a("mostly", 1.5) - .1;
    xVis(s.A, t < tL); xVis(s.B, xIn(t, tL, tF)); xVis(s.C, xIn(t, tF, tM)); xVis(s.D, t >= tM);
    tf(s.mapA, "translate(810 480) scale(.9) translate(-810 -480)"); s.icA.forEach((g, i) => { const ta = a("three", .03) + i * .35, k = Math.max(0, pop(t, ta)); tf(g, `translate(${g.xy[0]} ${g.xy[1]}) rotate(${4 * Math.sin(t * 1.3 + i)}) scale(${k * (1 + .1 * Math.sin(t * 5 + i))} ${k})`); op(g, ramp(t, ta - .05, ta + .1)); });   /* 12 Dec: sway and spin */ popAt(s.cA, 810, 110, t, a("waterspouts", .06));
    const [ex, ey] = GEO19.SG.ecp; tf(s.mapB, `translate(700 440) scale(1.6) translate(${-ex} ${-ey})`); const px = 700, py = 440;
    g19PinRun(s.pinB, px, py, t, a("east", .3)); { const ta = a("off", .29), k = Math.max(0, pop(t, ta)); tf(s.icB, `translate(${px + 190} ${py + 230}) rotate(${4 * Math.sin(t * 1.3)}) scale(${k * (1 + .1 * Math.sin(t * 5))} ${k})`); op(s.icB, ramp(t, ta - .05, ta + .1)); } popAt(s.labB, px - 60, py + 60, t, a("coast", .31)); popAt(s.dB, 810, 120, t, a("july", .36));
    const [kx, ky] = GEO19.US.keysMid, zC = 6; tf(s.mapC, `translate(810 470) scale(${zC}) translate(${-kx} ${-ky})`); g19PinRun(s.pinC, 810, 470, t, tF + .3); popAt(s.labC, 810, 590, t, a("keys", .53));
    tf(s.ringC, `translate(840 440) rotate(-24) scale(${Math.max(0, pop(t, a("keys", .53) - .1)) * (1 + .04 * Math.sin(t * 4))})`); set(s.ringC, "stroke-dashoffset", -t * 30);
    // the waterspouts in the sea round the Keys (none on the label), each swaying and spinning slowly
    s.icC.forEach(c => { const k = Math.max(0, pop(t, a("more", .63) + c.p * .15)); tf(c.e, `translate(${810 + c.x} ${470 + c.y}) rotate(${4 * Math.sin(t * 1.3 + c.p)}) scale(${k * (1 + .1 * Math.sin(t * 5 + c.p))} ${k})`); });
    s.spD.set(t, 1, {thin: .55, spray: .5, bend: 10}); tf(s.boat, `translate(${200 + ((t * 20) % 300)} 830) scale(.7)`); popAt(s.lD, 810, 120, t, a("gentler", 1.6) - .2); };
  return s; })();

/* ======================================================================================================================
   TORNADOES (momo3, f5): Momo's close-up (a waterspout behind her, "?") -> "Almost!" far off over an empty wheat field on the Great Plains, a
   thin grey tornado from the storm cloud down to the ground (rows tornado / over land) -> on "waterspout" side by side: a waterspout over
   water and a tornado over land (rows) -> on "The USA" the real map of the USA: about 1,200 a year -> on "many" the Great Plains shaded,
   Oklahoma and Kansas lit and named. */
S.tornado = (() => { const s = scene("tornado", "#adb5bd", "#e9ecef"), st = xWhole(s);
  s.cuM = xCU(st, "momo", "#6c757d", "#adb5bd", d => { const g = el("g", {transform: "translate(1250 140) scale(.62)"}, d); s.spM = g19Spout(g, 520); tf(g19Base(g, 900, "#495057", 18), "translate(0 0)"); el("rect", {x: -450, y: 520, width: 900, height: 80, fill: "#457b9d"}, g);
    xT(d, 1500, 420, "?", 200, "#ffd60a"); });
  s.A = el("g", {}, st); s.plA = g19Plains(s.A); s.bA = g19Base(s.A, 1500, "#495057", 52); tf(s.bA, "translate(1120 380)"); s.toA = g19Tornado(s.A, 260); tf(s.toA, "translate(1160 380)");
  s.rA = xRows(s.A, "tornado", "over land", INK, "#9c6644", 52, 42); s.far = g19Label(s.A, "far away, over an empty field", INK, 36);
  s.B = el("g", {}, st); xBg(s.B, "#e9ecef"); const L = xClip(s.B, ["rect", {x: -700, y: -900, width: 1510, height: 3000}]), R = xClip(s.B, ["rect", {x: 810, y: -900, width: 2000, height: 3000}]);
  s.wL = pSpoutWide(L, {x: 330}); s.plR = g19Plains(R); s.bR = g19Base(R, 1100, "#495057", 53); tf(s.bR, "translate(1170 300)"); s.toR = g19Tornado(R, 340); tf(s.toR, "translate(1170 300)");
  el("path", {d: "M810 -900 V2000", stroke: INK, "stroke-width": 10}, s.B); s.rL = xRows(s.B, "waterspout", "over water", INK, "#1d6fa3", 50, 42); s.rR = xRows(s.B, "tornado", "over land", INK, "#9c6644", 50, 42);
  s.C = el("g", {}, st); s.mapC = el("g", {}, s.C); g19Map(s.mapC, GEO19.US, {main: "usa", lines: "states", sea: "#90e0ef", land: "#e9edc9", mainCol: "#b7e4c7"});
  s.icC = []; seed = 70; for (let i = 0; i < 26; i++) { const g = el("g", {}, s.C); emo(g, 0, 0, 74, "🌪️"); s.icC.push({e: g, x: 520 + rnd() * 760, y: 320 + rnd() * 380, p: rnd()}); }
  s.cC = chip(s.C, "🌪️ about 1,200 tornadoes a year", "#6a040f", {fs: SHORT ? 56 : 46});
  s.D = el("g", {}, st); s.mapD = el("g", {}, s.D); g19Map(s.mapD, GEO19.US, {main: "usa", lines: "states", sea: "#90e0ef", land: "#e9edc9", mainCol: "#b7e4c7"});
  s.plD = el("path", {d: GEO19.US.plains, fill: "#e9c46a", opacity: .55, stroke: "#9c6644", "stroke-width": 4, "stroke-dasharray": "14 10"}, s.mapD);
  s.okD = el("path", {d: GEO19.US.ok, fill: "#f4a261", stroke: INK, "stroke-width": 4}, s.mapD); s.ksD = el("path", {d: GEO19.US.ks, fill: "#f4a261", stroke: INK, "stroke-width": 4}, s.mapD);
  s.lPl = g19Label(s.mapD, "Great Plains", "#9c6644", 40); s.lOk = g19Label(s.mapD, "Oklahoma", INK, 36); s.lKs = g19Label(s.mapD, "Kansas", INK, 36);
  s.run = t => { const a = (w, f) => xW("f5", w, f), t0 = SC.tornado.t0, tW = a("waterspout", .38) - .1, tU = a("usa", 1.5) - .1, tM = a("many", 1.6) - .1, sg = xSeg("f5");
    const cu = xCUrun(s.cuM, "momo3", t); if (s.spM) s.spM.set(t, 1, {spray: 1});
    xVis(s.A, t < tW); xVis(s.B, xIn(t, tW, tU)); xVis(s.C, xIn(t, tU, tM)); xVis(s.D, t >= tM);
    s.toA.run(t); popAt(s.rA, SHORT ? 900 : 470, SHORT ? 330 : 300, t, a("tornado", .1) + .1);   /* 12 Dec: in a Short, next to the funnel */ popAt(s.far, SHORT ? 760 : 470, SHORT ? 540 : 470, t, a("ground", .3) - .2);
    s.wL.sp.set(t, 1, {spray: 1, bend: 20}); s.toR.run(t); popAt(s.rL, SHORT ? 440 : 400, 840, t, SHORT ? tW + .4 : a("water", .5) - .1);   /* 12 Dec: in the Short the map comes in right after "water", so the label lands with its partner */ popAt(s.rR, 1170, 840, t, tW + .2);
    tf(s.mapC, "translate(810 480) scale(1) translate(-810 -480)"); const n = Math.round(26 * ramp(t, a("twelve", .67) - .3, a("year", .72) + .3)); s.icC.forEach((c, i) => tf(c.e, `translate(${c.x} ${c.y}) rotate(${6 * Math.sin(t * 2.2 + c.p * 6)}) scale(${i < n ? 1 + .06 * Math.sin(t * 6 + c.p * 9) : 0} ${i < n ? 1 : 0})`));   // 12 Dec: each tornado sways and spins
    popAt(s.cC, 810, 110, t, a("about", .64));
    const [ox, oy] = GEO19.US.okLab, [kx, ky] = GEO19.US.ksLab, [lx, ly] = GEO19.US.plainsLab; tf(s.mapD, `translate(810 480) scale(1.45) translate(${-(ox + kx) / 2} ${-(oy + ky) / 2})`);
    op(s.plD, .55 * ramp(t, a("great", .8) - .2, a("plains", .82))); op(s.okD, ramp(t, a("oklahoma", .9) - .2, a("oklahoma", .9))); op(s.ksD, ramp(t, a("kansas", .96) - .2, a("kansas", .96)));
    popAt(s.lPl, (ox + kx) / 2 - 40, ly + 170, t, a("plains", .82), .7); popAt(s.lOk, ox, oy, t, a("oklahoma", .9), .6); popAt(s.lKs, kx, ky, t, a("kansas", .96), .6); };
  return s; })();

/* ======================================================================================================================
   TORNADO SAFETY (f6): a phone: TORNADO WARNING (a plain alert, no logo) -> on "go" a house cut open: a family walks calmly down to the
   basement; the places (one row of labels) basement, safe room, inside room; the windows far from them. */
S.tornadoSafe = (() => { const s = scene("tornadoSafe", "#ffe8d6", "#ddbea9"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#adb5bd"], [1, "#e9ecef"]])); s.ph = g19Phone(s.A); tf(s.ph, "translate(810 500) scale(1.3)");
  el("rect", {x: -150, y: -260, width: 300, height: 520, fill: "#fff3b0"}, s.ph.scr); el("rect", {x: -150, y: -180, width: 300, height: 110, fill: "#e63946"}, s.ph.scr);
  xT(s.ph.scr, 0, -138, "⚠️ TORNADO", 34, "#fff"); xT(s.ph.scr, 0, -96, "WARNING", 34, "#fff"); xT(s.ph.scr, 0, 10, "Go inside now.", 28, INK, {class: ""}); xT(s.ph.scr, 0, 60, "Go to the lowest", 26, INK, {class: ""}); xT(s.ph.scr, 0, 96, "floor.", 26, INK, {class: ""});
  s.ring = [0, 1].map(() => el("circle", {fill: "none", stroke: "#e63946", "stroke-width": 8}, s.A));
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#adb5bd"], [1, "#dee2e6"]])); el("rect", {x: -700, y: 660, width: 3300, height: 1600, fill: "#9c6644"}, s.B); el("rect", {x: -700, y: 660, width: 3300, height: 26, fill: "#52b788"}, s.B);
  const h = el("g", {transform: "translate(810 660)"}, s.B);
  el("path", xA({d: "M-520 -440 L0 -700 L520 -440 Z", fill: "#bc4749"}), h); el("rect", xA({x: -480, y: -440, width: 960, height: 440, fill: "#fff1e6"}), h); el("path", {d: "M-480 -220 H480", stroke: INK, "stroke-width": 6}, h); el("path", {d: "M80 -440 V0 M-160 -220 V0", stroke: INK, "stroke-width": 6}, h);
  el("rect", xA({x: -480, y: 0, width: 960, height: 260, fill: "#e9d8a6"}), h); [[-430, -380], [370, -380], [-430, -160], [370, -160]].forEach(([x, y]) => el("rect", xA({x, y, width: 60, height: 90, fill: "#bde0fe", "stroke-width": 4}), h));
  el("path", xA({d: "M300 -10 L360 70 L420 150 L470 250", fill: "none", "stroke-width": 8}), h); for (let i = 0; i < 6; i++) el("path", {d: `M${300 + i * 34} ${-10 + i * 46} h40`, stroke: INK, "stroke-width": 6}, h);
  // 12 Dec: a safe room in the basement (thick walls, a strong door); the ground floor's middle room has no windows (the "inside room")
  el("rect", xA({x: -470, y: 14, width: 236, height: 238, fill: "#dee2e6", stroke: "#495057", "stroke-width": 14}), h); el("rect", xA({x: -300, y: 110, width: 50, height: 136, fill: "#adb5bd", "stroke-width": 5}), h);
  s.fam = [["#e76f51", 230, "#c68642"], ["#2a9d8f", 175, "#c68642"], ["#3a86ff", 140, "#c68642"]].map(([c, ht, sk]) => g19Person(h, {col: c, h: ht, skin: sk, auto: false}));
  // the way down: along the ground floor, down the stairs (front first), then left along the basement floor
  s.path = [[-440, 0], [300, 0], [470, 250], [-250, 250]]; s.pL = []; let L = 0; s.path.forEach((q, i) => { if (i) L += Math.hypot(q[0] - s.path[i - 1][0], q[1] - s.path[i - 1][1]); s.pL.push(L); });
  s.at = d => { d = clamp(d, 0, L); for (let i = 1; i < s.path.length; i++) if (d <= s.pL[i] || i === s.path.length - 1) { const k = (d - s.pL[i - 1]) / (s.pL[i] - s.pL[i - 1]), A = s.path[i - 1], B = s.path[i]; return [lerp(A[0], B[0], k), lerp(A[1], B[1], k), B[0] < A[0] ? -1 : 1]; } };
  s.lab = [g19Label(s.B, "basement", INK, 40), g19Label(s.B, "safe room", INK, 32), g19Label(s.B, "inside room", INK, 32)]; s.xw = g19Label(s.B, "away from windows", "#e63946", 36);
  s.run = t => { const a = (w, f) => xW("f6", w, f), tG = a("go", .38) - .1; xVis(s.A, t < tG); xVis(s.B, t >= tG);
    tf(s.ph, `translate(810 ${500 + 6 * Math.sin(t * 9) * (1 - ramp(t, a("warning", .25) + .6, a("warning", .25) + 1))}) scale(1.3)`);
    s.ring.forEach((r, i) => { const q = ((t - a("warning", .25)) * .7 + i * .5) % 1; set(r, "cx", 810); set(r, "cy", 300); set(r, "r", 40 + q * 300); op(r, t > a("warning", .25) ? (1 - q) * .6 : 0); });
    // 12 Dec: the family walks one behind the other (330 px apart along the way: no one is on the stairs above another, so they never merge), down the stairs, feet always on a floor or a tread (they sank through the floor)
    const kd = ease(ramp(t, tG + .1, a("windows", .5))), Lt   /* 12 Dec: a walk, not a dash (it took 2 s); they end at the safe room door */ = s.pL[s.pL.length - 1];
    s.fam.forEach((p, i) => { const d0 = 660 - i * 330, d = lerp(d0, Lt - i * 330, kd), [x, y, f] = s.at(d); xWalk(p, x, y, f, d - d0, Lt - 260); });
    popAt(s.lab[0], 1420, 790, t, a("basement", .45)); popAt(s.lab[1], 457, 722, t, a("safe", .58)); popAt(s.lab[2], 770, 470, t, a("inside", .74)); popAt(s.xw, 810, 120, t, a("windows", .94) - .3); };
  return s; })();

/* ======================================================================================================================
   TEXTBOOK LINKS (tb): the title and three book chips P4, P5, P6 -> on "In Primary Four" a bottle with a balloon in a bowl of hot water:
   the air gains heat and expands, the balloon fills -> on "matter" two rows: the things you were (sea water, water vapour, cloud
   droplet, ice, raindrop) / their states (liquid, gas, liquid, solid, liquid) -> on "In Primary Five" the water cycle you just made, a loop
   that lights evaporated, condensed, froze, melted on Heart's words -> on "In Primary Six" energy conversion -> on "Lightning" one row of
   energy: electrical energy -> light, heat, sound energy. */
S.recap = (() => { const s = scene("recap", "#caffbf", "#9bf6ff"), st = xWhole(s);
  const bk = (p, txt, col) => { const g = el("g", {}, p); el("rect", xA({x: -150, y: -110, width: 300, height: 220, rx: 18, fill: col, "stroke-width": 7}), g); el("rect", {x: -150, y: -110, width: 34, height: 220, fill: "#000", opacity: .2}, g); xT(g, 16, 22, txt, 64, "#fff"); return g; };
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#caffbf"], [1, "#9bf6ff"]])); s.tA = xT(s.A, 0, 0, "📚 Textbook links!", 96, "#3a0ca3", {class: ""}); s.bks = [["P4", "#f4a261"], ["P5", "#2a9d8f"], ["P6", "#7b2cbf"]].map(([x, c]) => bk(s.A, x, c));
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#a2d2ff"], [1, "#6fa8dc"]]));  /* mid blue: a clear change from the pale cards either side */ const bw = el("g", {transform: "translate(700 820)"}, s.B);
  el("path", xA({d: "M-320 -160 L-280 0 H280 L320 -160 Z", fill: "#bde0fe"}), bw); s.stm = el("g", {}, bw); for (let i = 0; i < 5; i++) el("path", {d: `M${-200 + i * 100} -190 q18 -28 0 -56 q-18 -28 0 -56`, fill: "none", stroke: "#e85d04", "stroke-width": 7, "stroke-linecap": "round"}, s.stm);
  el("path", xA({d: "M-70 -120 V-330 Q-70 -360 -40 -380 V-430 H40 V-380 Q70 -360 70 -330 V-120 Z", fill: "#e9f5ff", "fill-opacity": .7}), bw); s.bal = el("g", {transform: "translate(0 -430)"}, bw); s.balB = el("path", xA({d: "", fill: "#e63946"}), s.bal);
  s.rB = xRows(s.B, "air gains heat", "it expands", INK, "#9d0208", 52, 46); s.cB = chip(s.B, "PRIMARY 4", "#f4a261", {fs: 48});
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#e0fbfc"], [1, "#caf0f8"]])); const TH = [["sea water", "liquid"], ["water vapour", "gas"], ["cloud droplet", "liquid"], ["ice", "solid"], ["raindrop", "liquid"]];
  s.items = TH.map(([n, st2], i) => { const g = el("g", {}, s.C), x = 170 + i * 290; g.x = x; const ic = el("g", {transform: `translate(${x} 360)`}, g);
    if (i === 0) { el("rect", xA({x: -100, y: -60, width: 200, height: 120, rx: 20, fill: "#48cae4"}), ic); el("path", {d: "M-90 -20 q22 -14 44 0 t44 0 t44 0 t44 0", stroke: "#fff", "stroke-width": 6, fill: "none"}, ic); }
    if (i === 1) { el("circle", {r: 80, fill: "none", stroke: "#3a86ff", "stroke-width": 10, "stroke-dasharray": "4 22", "stroke-linecap": "round"}, ic); }
    if (i === 2) tf(wDrop(ic, 50), "translate(0 10)"); if (i === 3) g19Crystal(ic, 80); if (i === 4) tf(wRain(ic, 44), "translate(0 30)");
    g.n = xT(g, x, 520, n, 40, INK); g.s = xT(g, x, 680, st2, 56, {liquid: "#0077b6", gas: "#495057", solid: "#7b2cbf"}[st2], {class: ""}); return g; });
  s.rowLab = [xT(s.C, 0, 0, "You were...", 64, "#3a0ca3", {class: ""}), el("path", {d: "M-20 600 H1360", stroke: "#adb5bd", "stroke-width": 4, "stroke-dasharray": "14 10"}, s.C)];
  s.all3 = chip(s.C, "a solid, a liquid and a gas!", "#7b2cbf", {fs: 46});
  s.D = el("g", {}, st); xBg(s.D, xGrad([[0, "#d8f3dc"], [1, "#b7e4c7"]])); s.cD = chip(s.D, "PRIMARY 5: the water cycle", "#2a9d8f", {fs: 46});
  const ST = [[400, 780, "sea"], [400, 330, "vapour"], [1220, 330, "cloud"], [1220, 780, "rain"]];
  s.st = ST.map(([x, y, k]) => { const g = el("g", {transform: `translate(${x} ${y})`}, s.D); el("circle", xA({r: 110, fill: "#fff"}), g);
    if (k === "sea") { el("rect", {x: -80, y: -20, width: 160, height: 70, rx: 12, fill: "#48cae4"}, g); } if (k === "vapour") el("circle", {r: 70, fill: "none", stroke: "#3a86ff", "stroke-width": 9, "stroke-dasharray": "4 20", "stroke-linecap": "round"}, g);
    if (k === "cloud") { tf(g19Puff(g, 200, 4), "translate(0 50)"); } if (k === "rain") { tf(g19Crystal(g, 40), "translate(-40 -10)"); tf(wRain(g, 30), "translate(45 20)"); } return g; });
  const AR = [[400, 650, 400, 485], [540, 330, 1055, 330], [1220, 460, 1220, 625], [1080, 780, 565, 780]];   /* 12 Dec: ends shortened so the arrowheads (kit_fixes) stop at the circles */
  s.ar = AR.map(([x1, y1, x2, y2]) => el("path", {d: `M${x1} ${y1} L${x2} ${y2}`, stroke: "#2d6a4f", "stroke-width": 14, "stroke-linecap": "round", "marker-end": "", "stroke-dasharray": "2 26"}, s.D));
  s.wd = [["evaporated", 200, 555], ["condensed", 810, 270], ["froze", 1400, 520], ["melted", 1450, 790]].map(([w, x, y]) => { const g = g19Label(s.D, w, "#2d6a4f", 46); g.xy = [x, y]; return g; });
  s.E = el("g", {}, st); xBg(s.E, xGrad([[0, "#3c096c"], [1, "#7b2cbf"]])); s.cE = chip(s.E, "PRIMARY 6: energy conversion", "#7b2cbf", {fs: 50}); s.boltE = g19Bolt(s.E, 60, 560, 7, 1.4); tf(s.boltE, "translate(780 200)");
  s.F = el("g", {}, st); xBg(s.F, xGrad([[0, "#f3d5f7"], [1, "#e0aaff"]])); s.srcF = g19Label(s.F, "electrical energy ⚡", "#7b2cbf", 52);
  s.out = [["light energy", "💡"], ["heat energy", "🔥"], ["sound energy", "🔊"]].map(([l, e], i) => { const g = el("g", {}, s.F); el("circle", xA({r: 120, fill: "#fff"}), g); emo(g, 0, 0, 120, e); xT(g, 0, 190, l, 46, INK); return g; });
  s.arF = [0, 1, 2].map(i => g19Head(el("path", {d: "", stroke: "#3c096c", "stroke-width": 12, "stroke-linecap": "round", fill: "none"}, s.F)));   /* 12 Dec: arrowheads */
  s.run = t => { const a = (w, f) => xW("tb", w, f), t0 = SC.recap.t0, T1 = a("in", .08) - .1, TM = a("matter", .23) - .1, T2 = a("in#2", .45) - .1, T3 = a("in#3", .7) - .1, TL = a("lightning", .82) - .1;
    xVis(s.A, t < T1); xVis(s.B, xIn(t, T1, TM)); xVis(s.C, xIn(t, TM, T2)); xVis(s.D, xIn(t, T2, T3)); xVis(s.E, xIn(t, T3, TL)); xVis(s.F, t >= TL);
    popAt(s.tA, 810, 200, t, t0 - .1); s.bks.forEach((b, i) => popAt(b, 400 + i * 410, 600, t, t0 + .3 + i * .25));
    popAt(s.cB, 810, 80, t, T1 + .1); const kb = ramp(t, a("expands", .17) - .4, a("heat", .2) + .6), r = lerp(30, 120, kb);
    set(s.balB, "d", `M-30 0 C-30 -${r * .3} -${r} -${r * .6} -${r} -${r * 1.15} A${r} ${r} 0 1 1 ${r} -${r * 1.15} C${r} -${r * .6} 30 -${r * .3} 30 0 Z`); s.stm.querySelectorAll("path").forEach((e, i) => op(e, .4 + .6 * Math.max(0, Math.sin(t * 3 + i))));
    popAt(s.rB, 1180, 380, t, a("expands", .17));
    const SW = ["liquid", "gas", "liquid", "solid", "liquid"]; s.items.forEach((g, i) => { const k = Math.max(0, pop(t, TM + .2 + i * .22)); tf(g, `translate(${g.x} 400) scale(${k}) translate(${-g.x} -400)`); op(g.s, ramp(t, a(SW[i], .3 + i * .02) - .1, a(SW[i], .3 + i * .02) + .2)); }); popAt(s.rowLab[0], 810, 140, t, TM + .1); popAt(s.all3, 810, 870, t, a("three", .36));
    popAt(s.cD, 810, 90, t, T2 + .1); const W = ["evaporated", "condensed", "froze", "melted"]; s.wd.forEach((g, i) => { const tw = a(W[i], .52 + i * .03); popAt(g, g.xy[0], g.xy[1], t, tw - .1); op(s.ar[i], ramp(t, tw - .3, tw)); set(s.ar[i], "stroke-dashoffset", -t * 50); });
    s.st.forEach((g, i) => op(g, ramp(t, T2 + .1 + i * .15, T2 + .3 + i * .15)));
    popAt(s.cE, 810, 860, t, T3 + .1); s.boltE.show(.8 + .2 * Math.sin(t * 2));
    popAt(s.srcF, 810, 160, t, TL + .1); const W2 = ["light", "heat#2", "sound"]; s.out.forEach((g, i) => { const tw = a(W2[i], .9 + i * .03); popAt(g, 380 + i * 430, 620, t, tw - .1);
      set(s.arF[i], "d", `M810 210 L${380 + i * 430} 462`); op(s.arF[i], ramp(t, tw - .3, tw)); }); };
  return s; })();

/* ======================================================================================================================
   TRY THIS (try): night, a storm far away over the sea, the flash first, the "?" -> on "Light" a race from the far bolt to the pupil: the light
   arrives at once, the sound rings creep after it (rows light / very fast, sound / slower) -> on "Try" the pupil indoors by a window, rain
   outside -> on "Count" a flash in the window, the seconds counted 1 ... 15, then divide by 3 -> on "That's" 15 seconds ÷ 3 = about 5 km
   -> on "In the USA" ÷ 5 = about 3 miles. */
S.try = (() => { const s = scene("try", "#1b263b", "#415a77"), st = xWhole(s);
  const night = p => { xBg(p, xGrad([[0, "#0d1b2a"], [1, "#415a77"]])); el("rect", {x: -700, y: 700, width: 3300, height: 1600, fill: "#1b263b"}, p); };
  s.A = el("g", {}, st); night(s.A); s.bA = g19Base(s.A, 1100, "#2b2d42", 61); tf(s.bA, "translate(1250 260)"); s.boltA = g19Bolt(s.A, 30, 430, 4, .8); tf(s.boltA, "translate(1240 270)");
  s.kA = xKidN(s.A); s.qA = xT(s.A, 480, 300, "?", 200, "#ffd60a"); s.lA1 = g19Label(s.A, "⚡ flash first", INK, 40); s.lA2 = g19Label(s.A, "🔊 boom later", INK, 40);
  s.B = el("g", {}, st); night(s.B); s.bB = g19Base(s.B, 900, "#2b2d42", 62); tf(s.bB, "translate(1400 260)"); s.boltB = g19Bolt(s.B, 30, 430, 4, .8); tf(s.boltB, "translate(1390 270)"); s.kB = xKidN(s.B);
  s.beam = el("path", {d: "", stroke: "#ffd60a", "stroke-width": 16, "stroke-linecap": "round"}, s.B); s.snd = [0, 1, 2].map(() => el("circle", {fill: "none", stroke: "#90e0ef", "stroke-width": 10, "stroke-dasharray": "20 14"}, s.B));
  s.rB1 = xRows(s.B, "light", "very, very fast", "#e85d04", INK, 50, 40); s.rB2 = xRows(s.B, "sound", "much slower", "#0077b6", INK, 50, 40);
  const room = p => { xBg(p, xGrad([[0, "#ffe8d6"], [1, "#ddbea9"]])); el("rect", {x: -700, y: 820, width: 3300, height: 1500, fill: "#b08968"}, p);
    const w = el("g", {transform: "translate(1060 420) scale(.9)"}, p);   /* 12 Dec: clear of the KEY WORDS shelf */ el("rect", xA({x: -330, y: -260, width: 660, height: 520, fill: "#22223b", "stroke-width": 10}), w); const c = xClip(w, ["rect", {x: -320, y: -250, width: 640, height: 500}]);
    xBg(c, xGrad([[0, "#0d1b2a"], [1, "#415a77"]])); el("rect", {x: -320, y: 160, width: 640, height: 100, fill: "#1b263b"}, c); seed = 71; w.rd = []; for (let i = 0; i < 22; i++) w.rd.push({e: el("path", {d: "M0 0 l-8 40", stroke: "#90e0ef", "stroke-width": 4, opacity: .7}, c), x: -300 + rnd() * 640, p: rnd()});
    w.run = t => w.rd.forEach(r => { const q = (t * 1.5 + r.p) % 1; tf(r.e, `translate(${r.x - 90 * q} ${-290 + q * 540})`); });   // 12 Dec: the rain falls
    w.bolt = g19Bolt(c, 20, 330, 6, .5); tf(w.bolt, "translate(120 -170)"); el("path", {d: "M0 -260 V260 M-330 0 H330", stroke: "#f8f9fa", "stroke-width": 12}, w); return w; };
  s.C = el("g", {}, st); s.wC = room(s.C); s.kC = xKidN(s.C); s.cC = chip(st, "🔍 TRY THIS AT HOME", "#e63946", {fs: 44}); s.inC = g19Label(s.C, "stay indoors", "#2d6a4f", 42);
  s.D = el("g", {}, st); s.wD = room(s.D); s.kD = xKidN(s.D); s.cnt = xT(s.D, 520, 360, "", 200, "#3a0ca3"); s.cntL = xT(s.D, 520, 480, "seconds", 56, "#3a0ca3"); s.dv = g19Label(s.D, "÷ 3", "#e63946", 90);
  s.E = el("g", {}, st); xBg(s.E, xGrad([[0, "#caffbf"], [1, "#9bf6ff"]])); s.eqE = xT(s.E, 0, 0, "15 seconds ÷ 3 = 5", 110, INK, {class: ""}); s.kmE = g19Label(s.E, "about 5 kilometres away", "#2d6a4f", 60);
  s.F = el("g", {}, st); xBg(s.F, xGrad([[0, "#ffe5ec"], [1, "#ffc2d1"]])); s.mF = el("g", {}, s.F); g19Map(el("g", {transform: "translate(700 360) scale(.42) translate(-810 -480)"}, xClip(s.mF, ["rect", {x: 250, y: 140, width: 900, height: 470, rx: 30}])), GEO19.US, {main: "usa", sea: "#ffe5ec", land: "#ffe5ec", mainCol: "#b7e4c7"});
  s.eqF = xT(s.F, 0, 0, "15 seconds ÷ 5 = 3", 100, INK, {class: ""}); s.miF = g19Label(s.F, "about 3 miles away", "#c9184a", 56);
  s.run = t => { const a = (w, f) => xW("try", w, f), t0 = SC.try.t0, tL = a("light", .1) - .1, tT = a("try#1", .32) - .1, tC = a("count", .53) - .1, tS = a("that's", .74) - .1, tU = a("in#2", .88) - .1;
    xVis(s.A, t < tL); xVis(s.B, xIn(t, tL, tT)); xVis(s.C, xIn(t, tT, tC)); xVis(s.D, xIn(t, tC, tS)); xVis(s.E, xIn(t, tS, tU)); xVis(s.F, t >= tU);
    const fA = a("flash", .03); s.boltA.show(Math.max(0, 1 - Math.abs(t - fA - .1) / .5) * .9 + .1 * (t > fA ? 1 : 0)); tf(s.kA, "translate(300 1000) scale(.85)"); xBodyLife(s.kA, t);
    tf(s.qA, `translate(480 300) scale(${Math.max(0, pop(t, a("first", .05)))}) translate(-480 -300)`); popAt(s.lA1, 860, 150, t, fA + .1); popAt(s.lA2, 860, 240, t, a("first", .05) + .3);
    tf(s.kB, "translate(220 1000) scale(.85)"); xBodyLife(s.kB, t); const kl = ramp(t, tL + .1, tL + .35), ks = ramp(t, tL + .1, tT); set(s.beam, "d", `M1390 600 L${lerp(1390, 330, kl)} ${lerp(600, 640, kl)}`); s.boltB.show(.9);
    s.snd.forEach((c, i) => { set(c, "cx", 1390); set(c, "cy", 620); set(c, "r", Math.max(1, 1060 * ks - i * 120)); op(c, ks > 0 ? .8 : 0); }); popAt(s.rB1, 760, 230, t, a("light", .1) + .3); popAt(s.rB2, 760, 780, t, a("sound", .17));
    tf(s.kC, "translate(560 1000) scale(.9)"); xBodyLife(s.kC, t); popAt(s.cC, 810, 70, t, tT + .1); op(s.cC, on(t, tT + .1, tC + .3, .2)); popAt(s.inC, 560, 380, t, a("indoors", .41)); s.wC.bolt.show(0); s.wC.run(t); s.wD.run(t);
    tf(s.kD, "translate(820 1000) scale(.9)"); xBodyLife(s.kD, t); const fD = a("flash#3", .58); s.wD.bolt.show(Math.max(0, 1 - Math.abs(t - fD) / .45));
    const n = Math.min(15, Math.floor(clamp((t - fD) / Math.max(.5, a("thunder", .62) + .3 - fD)) * 15)); s.cnt.textContent = t > fD ? String(Math.max(1, n)) : ""; op(s.cntL, t > fD ? 1 : 0);
    popAt(s.dv, 520, 640, t, a("three", .7) - .1);
    tf(s.eqE, `translate(810 380) scale(${Math.max(0, pop(t, tS + .1)) * (1 + .03 * Math.sin((t - tS) * 3))})`); op(s.eqE, ramp(t, tS + .05, tS + .2));   /* 12 Dec: a gentle pulse */ popAt(s.kmE, 810, 620, t, a("kilometres", .8));
    popAt(s.eqF, 700, 740, t, a("five", .95) - .2); popAt(s.miF, 700, 880, t, a("miles", .99) - .1); popAt(s.mF, 0, 0, t, tU + .05); };
  return s; })();

/* ======================================================================================================================
   THINK ABOUT IT: a storm cloud over Singapore (HDB blocks), a thermometer at its top below 0 °C -> on "So" a snowflake over Singapore with
   "?", rain below -> "Answer next time!". */
S.think = (() => { const s = scene("think", "#3a0ca3", "#7209b7"), st = xWhole(s);
  const city = p => { const g = el("g", {}, p); [[0, 300], [140, 380], [280, 260], [440, 420], [600, 330], [760, 390], [920, 280], [1080, 360], [1240, 300], [1400, 400], [1560, 280]].forEach(([x, h], i) => {
      el("rect", xA({x: x - 150, y: 960 - h, width: 120, height: h, fill: ["#f8edeb", "#e9edc9", "#dee2ff", "#ffe5d9"][i % 4], "stroke-width": 4}), g); for (let r = 1; r < h / 40; r++) el("path", {d: `M${x - 140} ${960 - r * 40} H${x - 40}`, stroke: "#adb5bd", "stroke-width": 4}, g); }); return g; };
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#3a0ca3"], [1, "#7209b7"]])); s.twA = g19Tower(s.A, {sd: 23, k: 1, dark: "#6c757d"}); tf(s.twA, "translate(700 700) scale(.6)"); city(s.A);
  s.thA = g19Thermo(s.A, 300); s.thL = g19Label(s.A, "below 0 °C", "#4361ee", 44); s.title = xT(st, 0, 0, "🤔 Think about it!", 80, "#ffe14d");
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#f72585"], [1, "#7209b7"]])); city(s.B); s.snow = g19Flake(s.B, 170); s.q = xT(s.B, 1250, 500, "?", 300, "#ffd60a");
  s.rain = []; seed = 81; for (let i = 0; i < 26; i++) s.rain.push({e: el("path", {d: "M0 0 l-8 46", stroke: "#e0fbfc", "stroke-width": 5, "stroke-linecap": "round"}, s.B), x: -100 + rnd() * 1800, p: rnd()});
  s.c = chip(st, "Why don't we get snow in Singapore?", "#e63946", {fs: 42}); s.ans = chip(st, "Answer next time!", "#f72585", {fs: 46});
  s.run = t => { const a = (w, f) => xW("think", w, f), t0 = SC.think.t0, tSo = a("so", .55) - .1;
    xVis(s.A, t < tSo); xVis(s.B, t >= tSo);
    tf(s.thA, "translate(1300 420)"); s.thA.at(lerp(10, -30, ramp(t, a("below", .4) - .5, a("zero", .45) + .3))); popAt(s.thL, 1300, 540, t, a("zero", .45)); popAt(s.title, 810, 110, t, t0 - .2); op(s.title, t < tSo ? 1 : 0);
    tf(s.snow, `translate(620 ${420 + 10 * Math.sin(t * 1.5)}) rotate(${t * 12})`); tf(s.q, `translate(1250 500) scale(${Math.max(0, pop(t, tSo + .2)) * (1 + .06 * Math.sin(t * 5))}) translate(-1250 -500)`);
    s.rain.forEach(r => { const q = (t * 1.1 + r.p) % 1; tf(r.e, `translate(${r.x} ${-60 + q * 1000})`); op(r.e, .7); });
    popAt(s.c, 810, 120, t, tSo + .3); popAt(s.ans, 810, 860, t, a("next", .9) - .1); };
  return s; })();

/* ======================================================================================================================
   CLOSE: "So remember." East Coast Park in the morning -> on "Warm" row 1: warm, wet air rising from the sea builds the thunderstorm cloud
   (it grows) -> on "And" one card, one row of things the cloud makes, each popping on Heart's word: lightning, thunder, hail, a waterspout
   -> on "Next" back at East Coast Park, a calm sunny morning, the tease. */
S.close = (() => { const s = scene("close", "#8ecae6", "#fefae0"), st = xWhole(s), CL = CFG.close || {rows: []};
  s.A = el("g", {}, st); s.pA = g19Park(s.A); s.puA = g19Puff(s.pA.cloud, 260, 7); s.rem = chip(s.A, "🧠 So remember!", "#3a0ca3", {fs: 70});
  s.B = el("g", {}, st); s.pB = g19Park(s.B, {sky: [[0, "#5c677d"], [.6, "#adb5bd"], [1, "#e9ecef"]]}); s.twB = g19Tower(s.pB.cloud, {sd: 23, dark: "#5c677d"}); s.vB = []; seed = 91;
  for (let i = 0; i < 10; i++) s.vB.push({e: el("path", {d: "M0 0 q16 -30 0 -60 q-16 -30 0 -60", fill: "none", stroke: "#ff9f1c", "stroke-width": 8, "stroke-linecap": "round"}, s.B), x: 720 + rnd() * 520, p: rnd()});   /* 12 Dec: under the moved cloud */
  s.cB = chip(s.B, (CL.rows[0] || ["☁️", "Warm, wet air builds a storm cloud"])[0] + "  " + (CL.rows[0] || [0, "Warm, wet air builds a storm cloud"])[1], "#3a86ff", {fs: 44});
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#3a0ca3"], [1, "#7209b7"]])); el("rect", xA({x: -50, y: 220, width: 1350, height: 600, rx: 50, fill: "#fffaf0", "stroke-width": 9}), s.C);   /* 12 Dec: the card ends left of the KEY WORDS shelf */
  s.it = ["lightning", "thunder", "hail", "waterspout"].map((w, i) => { const g = el("g", {}, s.C); g.w = w; const x = 110 + i * 335; g.x = x;   // 12 Dec: the row moved left, clear of the KEY WORDS shelf
    if (i === 0) { const b = g19Bolt(g, 30, 300, 3, .6); tf(b, `translate(${x - 10} 300)`); b.show(1); }
    if (i === 1) { const w2 = xWord(g, "BOOM!", "#ffd60a", 96); tf(w2, `translate(${x} 450) rotate(-8)`); }
    if (i === 2) { [[0, 0, 44], [70, 30, 30], [-60, 50, 34], [20, 90, 26]].forEach(([dx, dy, r]) => tf(g19BigHail(g, r), `translate(${x + dx} ${400 + dy})`)); }
    if (i === 3) { const sp = g19Spout(g, 300); tf(sp, `translate(${x} 280) scale(.8)`); g.sp = sp; tf(g19Base(g, 300, "#6c757d", 92), `translate(${x} 280)`); }
    xT(g, x, 740, w, 52, INK); return g; });
  s.cC = chip(s.C, "☁️ ONE CLOUD CAN MAKE...", "#7b2cbf", {fs: 46});
  s.D = el("g", {}, st); s.pD = g19Park(s.D); s.puD = g19Puff(s.pD.cloud, 240, 12);
  s.tease = chip(st, CL.tease || "🌏 Next time: more science from your world!", "#3a0ca3", {fs: 42});
  s.run = t => { const a = (w, f) => xW("close", w, f), t0 = SC.close.t0, tW = a("warm", .1) - .1, tA = a("and", .48) - .1, tN = a("next", .86) - .1;
    xVis(s.A, t < tW); xVis(s.B, xIn(t, tW, tA)); xVis(s.C, xIn(t, tA, tN)); xVis(s.D, t >= tN);
    s.pA.run(t); popAt(s.rem, 810, 380, t, t0 + .1);
    s.pB.run(t); s.twB.grow(ease(ramp(t, tW + .2, a("cloud", .38) + .4))); tf(s.twB, "scale(.44)"); tf(s.pB.cloud, "translate(930 470)");   /* 12 Dec: the anvil clear of the KEY WORDS shelf */ s.vB.forEach(v => { const q = (t * .5 + v.p) % 1; tf(v.e, `translate(${v.x} ${700 - q * 260})`); op(v.e, Math.sin(q * Math.PI) * .9); });
    popAt(s.cB, 560, 150, t, tW + .1);
    popAt(s.cC, 700, 140, t, tA + .1); s.it.forEach((g, i) => { const k = Math.max(0, pop(t, i ? a(g.w, .55 + i * .05) - .1 : tA + .15));   /* 12 Dec: the first item lands with the card (no empty card) */ tf(g, `translate(${g.x} 480) scale(${k}) translate(${-g.x} -480)`); if (g.sp) g.sp.set(t, 1, {spray: 1}); });
    s.pD.run(t); popAt(s.tease, 810, 850, t, tN + .1); };
  return s; })();

/* Shorts: "Watch the full episode": the globe turning slowly over Singapore, India and the USA, the episode card */
S.watchS = (() => { const s = scene("watchS", "#03045e", "#3a0ca3"), st = xWhole(s);
  xBg(st, xGrad([[0, "#03045e"], [1, "#3a0ca3"]])); seed = 25; for (let i = 0; i < 70; i++) el("circle", {cx: -150 + rnd() * 1920, cy: -60 + rnd() * 1080, r: 1.5 + rnd() * 2.5, fill: "#fff", opacity: .3 + rnd() * .5}, st);
  s.gl = g19Globe(st, 380); tf(s.gl, "translate(810 430)"); s.pins = [[103.82, 1.35, "Singapore", {dx: 70, dy: 70}], [88.36, 22.57, "India"], [-81.4, 24.7, "USA"]].map(([lo, la, l, o]) => s.gl.pin(lo, la, "#e63946", l, o));   // 12 Dec: Singapore label below its pin (the bigger Short labels met India's)
  s.c = chip(st, "▶ TheOneApp, Explored · EP 19", "#f72585", {fs: 50});
  s.run = t => { const t0 = SC.watchS.t0, D = SC.watchS.t1 - t0, k = ease(clamp((t - t0) / (D + .6))); s.gl.view(g19Lon(70, -90, k, false), 18); s.gl.lit(1, 1);
    s.pins.forEach((p, i) => s.gl.pinRun(p, t, t0 + .1 + i * .1)); popAt(s.c, 810, 930, t, t0 + .2); };
  return s; })();

/* "NOW YOU KNOW!": Pip, Momo and Basil say it with Heart (their mouths move with her line), then cheer as the confetti flies. */
(function () { const N = S.nyk; if (!N) return; const g = el("g", {}, N.stage); N.buds = ["pip", "momo", "basil"].map(w => xBud(g, w));
  const R0 = N.run; N.run = t => { R0(t); const sg = xSeg("nyk"); if (!sg) return; const t1 = sg.t1 + .1;
    xTalk.all = true; const X = SHORT ? [250, 600, 950] : [140, 600, 1060], Y = SHORT ? 1150 : 1000, H = SHORT ? 330 : 300;
    N.buds.forEach((b, i) => { const k = Math.max(0, pop(t, sg.t0 - .5 + i * .06, .4)); xShow(b, X[i], Y + (t > t1 ? -30 * Math.abs(Math.sin((t - t1) * 6 + i)) : 0), H * k + .01, t <= t1 ? "sit" : "cheer", t, {}); });
    xTalk.all = false; }; })();

/* ======================================================================================================================
   LIKE AND SUBSCRIBE (the teacher, 5 Dec 2026: "for ALL videos, add in the 'click like and subscribe' word at the end of the video"):
   the Explained series' end beat (explained2/subscribe_end.js, SUBSCRIBE.md) drawn again in this engine, after "Now you know!" and the
   cheer, before the end card. Heart, to the grown-ups (the channel is Made for Kids). One staged wide, three beats, one per buddy:
   1 LIKE: a giant thumbs-up button bounces in above Pip; Pip hops and boops it (pointing): it squashes, turns blue LIKED!, a sparkle ring.
   2 THE BELL: a gold bell drops in above Momo; Momo hops and taps it: it swings and rings, music notes float up.
   3 SUBSCRIBE: a red button pops in above Basil; Basil hops and pushes it: it squashes and turns grey SUBSCRIBED ✓, confetti stars.
   Then the three cheer and wave. The icons sit above the heads (faces never covered); the burst behind turns, the buttons breathe. */
const xStar = (p, r, col) => el("path", {d: `M0 ${-r} Q${r * .16} ${-r * .16} ${r} 0 Q${r * .16} ${r * .16} 0 ${r} Q${-r * .16} ${r * .16} ${-r} 0 Q${-r * .16} ${-r * .16} 0 ${-r} Z`, fill: col, stroke: INK, "stroke-width": 3}, p);
S.subx = (() => { const s = scene("subx", "#0F6E8C", "#0F6E8C"), st = xWhole(s);
  xBg(st, "#0F6E8C"); s.rays = el("g", {opacity: .28}, st); for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7; el("path", {d: `M0 0 L${1900 * Math.cos(a)} ${1900 * Math.sin(a)} L${1900 * Math.cos(a + .14)} ${1900 * Math.sin(a + .14)} Z`, fill: "#ffd34d"}, s.rays); }
  const X = [330, 810, 1290], IY = 280, FY = 1000, BH = SHORT ? 440 : 360;
  const ring = (x, y, col) => { const g = el("g", {opacity: 0}, st); g.c = el("circle", {cx: x, cy: y, r: 90, fill: "none", stroke: col}, g); g.st = [];
    for (let i = 0; i < 10; i++) g.st.push(xStar(el("g", {}, g), 16, "#FFF6B0")); g.x = x; g.y = y; return g; };
  const ringRun = (g, t, a) => { const u = t - a; if (u < 0 || u > .6) { op(g, 0); return; } const e = 1 - Math.pow(1 - u / .6, 3); op(g, 1 - e);
    set(g.c, "r", 90 + 170 * e); set(g.c, "stroke-width", 14 * (1 - e) + .1); g.st.forEach((p, i) => { const an = i * Math.PI / 5 + .3, r = 110 + 160 * e; tf(p, `translate(${g.x + Math.cos(an) * r} ${g.y + Math.sin(an) * r}) scale(${1.3 - e}) rotate(${u * 300})`); }); };
  // the pop-in: a spring from a0, a squash when booped at b, then a slow breathing pulse
  const popK = (t, a0, b) => { if (t < a0 - .02) return [0, 0]; const k = Math.max(0, pop(t, a0, .45)) * (1 + .02 * Math.sin((t - a0) * 4.1)); let sx = k, sy = k;
    if (t >= b) { const u = t - b, w = Math.exp(-u * 7) * Math.cos(u * 26); sx *= 1 + .16 * w; sy *= 1 - .2 * w; } return [sx, sy]; };
  // 1 LIKE
  s.like = el("g", {}, st); s.likeC = el("circle", {r: 112, stroke: INK, "stroke-width": 10}, s.like); s.thumb = el("g", {}, s.like);
  el("path", {d: "M-46 -6 H-22 V58 H-46Z"}, s.thumb); el("path", {d: "M-14 -6 L10 -52 Q16 -64 28 -58 Q38 -52 34 -36 L26 -8 H56 Q72 -8 70 8 L60 48 Q56 60 42 60 H-14Z"}, s.thumb);
  s.likeL = el("g", {}, st); s.likeT = tx(s.likeL, {x: 0, y: 18, "text-anchor": "middle", "font-size": 58, "font-weight": 700, fill: "#fff", class: "out", "stroke-width": 12, "letter-spacing": 3}, "LIKE");
  s.ring1 = ring(X[0], IY, "#7FC4FF");
  // 2 THE BELL
  s.notes = [0, 1, 2, 3, 4].map(() => { const g = el("g", {}, st); el("ellipse", xA({cx: 0, cy: 22, rx: 17, ry: 12, fill: "#fff", "stroke-width": 5, transform: "rotate(-20 0 22)"}), g);
    el("path", {d: "M14 18 V-28 Q28 -20 34 -6", stroke: INK, "stroke-width": 7, fill: "none", "stroke-linecap": "round"}, g); return g; });
  s.bell = el("g", {}, st); s.bellIn = el("g", {}, s.bell);
  el("path", xA({d: "M0 -110 Q-14 -110 -14 -96 L-12 -88 Q-78 -70 -84 4 L-92 60 Q-112 72 -112 88 H112 Q112 72 92 60 L84 4 Q78 -70 12 -88 L14 -96 Q14 -110 0 -110Z", fill: "#FFC83A", "stroke-width": 9, "stroke-linejoin": "round"}), s.bellIn);
  el("path", {d: "M-56 -20 Q-50 -56 -18 -66", stroke: "#FFF1B8", "stroke-width": 12, fill: "none", "stroke-linecap": "round"}, s.bellIn); s.clap = el("circle", xA({cy: 104, r: 20, fill: "#E09A00", "stroke-width": 7}), s.bellIn);
  s.ring2 = ring(X[1], IY - 10, "#FFE27A");
  // 3 SUBSCRIBE
  const SW = 470; s.sub = el("g", {}, st); s.subR = el("rect", {x: -SW / 2, y: -60, width: SW, height: 120, rx: 60, stroke: "#fff", "stroke-width": 6}, s.sub);
  s.subOff = el("g", {}, s.sub); const bl = el("g", {transform: `translate(${-SW / 2 + 62} 0)`}, s.subOff); el("path", {d: "M-22 12 Q-22 -26 0 -28 Q22 -26 22 12 L28 20 H-28Z", fill: "#fff"}, bl); el("circle", {cy: 27, r: 7, fill: "#fff"}, bl);
  tx(s.subOff, {x: 36, y: 21, "text-anchor": "middle", "font-size": 58, "font-weight": 700, fill: "#fff", "letter-spacing": 3}, "SUBSCRIBE");
  s.subOn = tx(s.sub, {x: 0, y: 20, "text-anchor": "middle", "font-size": 52, "font-weight": 700, fill: "#fff", "letter-spacing": 2}, "SUBSCRIBED ✓");
  s.ring3 = ring(X[2], IY, "#FFB4AE"); seed = 404; s.conf = []; for (let i = 0; i < 26; i++) { const g = el("g", {}, st); xStar(g, 14, ["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]); s.conf.push({g, a: rnd() * Math.PI * 2, v: 380 + 520 * rnd()}); }
  s.buds = ["pip", "momo", "basil"].map(w => xBud(st, w));
  s.times = () => { const sg = xSeg("sub"), c = TL.cues.sub || {}; if (!sg) return {like: 1e9, bell: 1e9, sub: 1e9};
    const like = (c.like !== undefined ? c.like : sg.t0 + .4) - .55, sub = Math.max((c.subscribe !== undefined ? c.subscribe : sg.t1 - .3) - .55, like + 1.2); return {like, bell: (like + sub) / 2, sub}; };
  s.run = t => { const {like, bell, sub} = s.times(), B = .55; tf(s.rays, `translate(810 480) rotate(${t * 7})`);
    // LIKE
    let [sx, sy] = popK(t, like - .1, like + B); const lon = t >= like + B + .05; tf(s.like, `translate(${X[0]} ${IY}) scale(${sx} ${sy})`);
    set(s.likeC, "fill", lon ? "#2F7BF5" : "#fff"); set(s.likeC, "stroke", lon ? "#fff" : INK); s.thumb.querySelectorAll("path").forEach(p => set(p, "fill", lon ? "#fff" : INK));
    const kl = t >= like + .05 ? Math.min(1, Math.max(0, pop(t, like + .05, .4))) : 0; tf(s.likeL, `translate(${X[0]} ${IY + 175}) scale(${kl})`); s.likeT.textContent = lon ? "LIKED!" : "LIKE"; set(s.likeT, "fill", lon ? "#9FD3FF" : "#fff");
    ringRun(s.ring1, t, like + B + .05);
    // THE BELL
    const [bx] = popK(t, bell - .1, 1e9), u = t - bell - B, sw = u > 0 ? 24 * Math.exp(-u * 1.6) * Math.sin(u * 13) : 3 * Math.sin(t * 2.2), drop = t < bell + .3 ? -160 * (1 - ramp(t, bell - .1, bell + .3)) : 0;
    tf(s.bell, `translate(${X[1]} ${IY - 10 + drop}) scale(${bx})`); tf(s.bellIn, `rotate(${sw} 0 -100)`); set(s.clap, "cx", 8 * Math.sin(u > 0 ? u * 13 + 1 : 0)); ringRun(s.ring2, t, bell + B + .05);
    s.notes.forEach((g, i) => { const v = u - i * .28; if (v < 0 || v > 1.6) { op(g, 0); return; } op(g, 1 - ramp(v, 1.1, 1.6));
      tf(g, `translate(${X[1] + (i % 2 ? 1 : -1) * (130 + 40 * v) + 18 * Math.sin(v * 6)} ${IY - 50 - 170 * v}) rotate(${12 * Math.sin(v * 5)})`); });
    // SUBSCRIBE
    [sx, sy] = popK(t, sub - .1, sub + B); const son = t >= sub + B + .05; tf(s.sub, `translate(${X[2]} ${IY}) scale(${sx} ${sy})`);
    set(s.subR, "fill", son ? "#5E6B7A" : "#E1251B"); op(s.subOff, son ? 0 : 1); op(s.subOn, son ? 1 : 0); ringRun(s.ring3, t, sub + B + .05);
    const uc = t - sub - B - .05; s.conf.forEach((c, i) => { if (uc < 0 || uc > 1.6) { op(c.g, 0); return; } op(c.g, 1 - ramp(uc, 1.1, 1.6));
      tf(c.g, `translate(${X[2] + Math.cos(c.a) * c.v * uc} ${IY + Math.sin(c.a) * c.v * uc * .8 + 420 * uc * uc}) rotate(${uc * 360 + i * 25})`); });
    // the buddies: each hops and points as its beat lands, then all three cheer and wave (short bursts, never a held raised arm)
    const end = sub + B + .5;
    [like, bell, sub].forEach((tb, i) => { const b = s.buds[i], hop = 46 * Math.max(0, Math.sin(Math.PI * clamp((t - (tb + B - .25)) / .5))), ce = end + i * .2;
      const pose = t < tb + B - .3 ? "sit" : t < tb + B + .45 ? "pointing" : t < ce ? "sit" : t < ce + 1.4 ? "cheer" : t < ce + 1.9 ? "sit" : t < ce + 3.1 ? "waving" : "sit";
      const k = Math.max(0, pop(t, SC.subx.t0 - .35 + i * .08, .4)); xShow(b, X[i], FY - hop - (pose === "cheer" ? 24 * Math.abs(Math.sin((t - ce) * 6)) : 0), BH * k + .01, pose, t, {flip: i === 2}); }); };
  return s; })();
