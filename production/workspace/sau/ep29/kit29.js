/* ep29/kit29.js: EP29's own drawings ("Where do firework colours come from? And why is the bang late?"). Load after ep29/lib29.js.
   Rule 9 (true to the science and the world): a shell is a round paper ball with the STARS (small balls of chemicals) packed inside round a
   dark bursting charge, a slow fuse from the top to the centre, and a small lift charge in a cylinder just below; it is fired from a tube
   (a mortar) on a pontoon in the bay (URA: "curved pontoons in the bay"). Strontium red, barium green, copper blue, sodium yellow (USGS);
   gold sparks are glowing charcoal or iron (Conkling). The skyline is generic: no logos, no real building signs.
   Rule 3 (gentle; photosensitivity): fireworks are only ever far away, high over the water, launched with nobody near the tubes; no child or
   buddy is ever near a firework, a sparkler or a flame; every burst opens over about half a second in its own colour with a soft glow (never
   a white flash, never a full-screen brightness jump, never more than one burst opening in the same third of a second in one place); pets
   are shown resting indoors. Every frame depends only on t. */

// where each scene sits in a Short (1080 x 1920): the scene point (cx, cy) goes to the box centre at scale k
Object.assign(xFIT, {coldOpen: [810, 470, .78], povDive: [810, 470, .9], povShell: [810, 470, .9], povLaunch: [810, 470, .9], povBurst: [810, 470, .9],
  povGlow: [810, 470, .9], povAtom: [810, 470, .78], povWide: [810, 430, .72], povRace: [810, 470, .78], bayRace: [810, 470, .7], count: [810, 470, .78],
  watchS: [810, 480, .9], subx: [810, 330, .74]});

const NAVY = "#0b1036", PURP = "#2d1660", FW = {red: "#ff4d6d", green: "#5ee36a", blue: "#4ea8ff", yellow: "#ffd23f", gold: "#f6b73c", orange: "#ff9f1c", violet: "#b388ff"};
const fG = (p, a) => el("g", a || {}, p);
const fMix = (c, k) => mix(c, "#ffffff", k);

/* the night sky over the bay: a deep gradient (navy above, purple-rose near the horizon so camera moves still read), a few stars */
function fNight(p, sd = 3, o = {}) { const g = fG(p); xBg(g, xGrad([[0, o.top || "#0a0f33"], [.55, o.mid || "#2a1a6e"], [1, o.low || "#7b3f8c"]]));
  seed = sd; for (let i = 0; i < (o.n || 60); i++) el("circle", {cx: -150 + rnd() * 1920, cy: -60 + rnd() * 560, r: .8 + rnd() * 2.4, fill: "#fff", opacity: .25 + rnd() * .5}, g); return g; }

/* a generic city skyline across the bay (no logos, no real signs): towers with lit windows; base at y = 0, from x0 to x1 */
function fSkyline(p, x0 = -300, x1 = 1900, o = {}) { const g = fG(p); seed = o.sd || 11; let x = x0; const col = o.col || "#1d1747", lit = o.lit || "#ffd98a";
  while (x < x1) { const w = 60 + rnd() * 110, h = (o.h || 1) * (120 + rnd() * 300); el("rect", {x, y: -h, width: w, height: h, fill: mix(col, "#000000", rnd() * .3), stroke: "#0b0b20", "stroke-width": 3}, g);
    for (let yy = -h + 18; yy < -14; yy += 26) for (let xx = x + 10; xx < x + w - 14; xx += 20) if (rnd() < .55) el("rect", {x: xx, y: yy, width: 9, height: 12, fill: lit, opacity: .55 + rnd() * .4}, g);
    x += w + 6 + rnd() * 30; }
  return g; }

/* the bay's water from y = 0 down: dark blue, a band of reflected city lights, lapping lines (g.run(t) moves them gently) */
function fWater(p, o = {}) { const g = fG(p); el("rect", {x: -700, y: 0, width: 3300, height: 1400, fill: xGrad([[0, o.c1 || "#1b2a6b"], [1, o.c2 || "#070b24"]])}, g);
  g.refl = fG(g); seed = o.sd || 5; for (let i = 0; i < 46; i++) el("rect", {x: -150 + rnd() * 1920, y: 8 + rnd() * 140, width: 30 + rnd() * 60, height: 5, rx: 2.5, fill: o.lit || "#ffd98a", opacity: .18 + rnd() * .3}, g.refl);
  g.tint = el("rect", {x: -700, y: 0, width: 3300, height: 420, fill: "#ff4d6d", opacity: 0}, g);
  g.lines = []; for (let i = 0; i < 16; i++) g.lines.push({e: el("path", {d: "M-40 0 q20 -10 40 0 t40 0", fill: "none", stroke: "#8fb6ff", "stroke-width": 4, opacity: .35}, g), x: -150 + (i * 137) % 1920, y: 40 + (i * 53) % 300, p: i * .37});
  g.run = (t, tint = null, k = 0) => { tf(g.refl, `translate(${4 * Math.sin(t * 1.3)} 0) scale(1 ${1 + .06 * Math.sin(t * 2.1)})`); g.lines.forEach(L => tf(L.e, `translate(${L.x + 14 * Math.sin(t * .9 + L.p)} ${L.y})`));
    if (tint) set(g.tint, "fill", tint); op(g.tint, k * .35); };
  g.run(0); return g; }

/* the promenade in front (railing, paving, a lamp post), its top edge at y = 0 */
function fPromenade(p, o = {}) { const g = fG(p); el("rect", {x: -700, y: 0, width: 3300, height: 900, fill: o.floor || "#4a4e69"}, g);
  for (let i = 0; i < 24; i++) el("path", {d: `M${-300 + i * 110} 0 L${-600 + i * 160} 600`, stroke: "#3c3f58", "stroke-width": 4}, g);
  g.rail = fG(g); el("rect", {x: -700, y: -150, width: 3300, height: 14, rx: 7, fill: "#adb5bd", stroke: INK, "stroke-width": 4}, g.rail);
  el("rect", {x: -700, y: -70, width: 3300, height: 10, rx: 5, fill: "#adb5bd", stroke: INK, "stroke-width": 3}, g.rail);
  for (let x = -640; x < 2000; x += 120) el("rect", {x: x - 7, y: -150, width: 14, height: 150, fill: "#8d99ae", stroke: INK, "stroke-width": 3}, g.rail);
  return g; }

/* a far crowd on the promenade: tiny heads and shoulders from x0 to x1 (base at y = 0); g.lit(col, k) lights the faces in a burst's colour */
function fCrowd(p, x0, x1, s = 1, sd = 7) { const g = fG(p); seed = sd; g.f = [];
  for (let x = x0; x < x1; x += 22 * s) { const h = (26 + rnd() * 14) * s, c = ["#3a0ca3", "#14213d", "#5f0f40", "#1d3557", "#283618"][Math.floor(rnd() * 5)];
    el("rect", {x: x - 9 * s, y: -h, width: 18 * s, height: h, rx: 7 * s, fill: c}, g);
    const sk = FSKIN[Math.floor(rnd() * FSKIN.length)], f = el("circle", {cx: x, cy: -h - 7 * s, r: 7 * s, fill: sk}, g); f.sk = sk; g.f.push(f); }
  g.lit = (col, k) => g.f.forEach(f => set(f, "fill", mix(f.sk, col, .15 * k))); return g; }   /* FIX (teacher): natural, varied skin tones; the firework only adds a slight rim of light (15 %) */
const FSKIN = ["#8d5524", "#c68642", "#e0ac69", "#f1c27d", "#ffdbac", "#a0662f", "#5c3a1e", "#d9a066"];

/* a firework BURST, far away (rule 3: it opens over about half a second, in its own colour; a soft glow; never white): radius R.
   g.run(t, x, y, ts, o): the trail rises for .6 s, it bursts at ts, opens (ease-out .5 s), drifts down and fades by ts + 2.4 */
function fBurst(p, col, R = 160, o = {}) { const g = fG(p, {opacity: 0}), n = o.n || 26; g.glow = el("circle", {r: R * 1.05, fill: col, opacity: .22, filter: "url(#blur)"}, g); g.in = fG(g);
  const tip = fMix(col, .45);
  for (let i = 0; i < n; i++) { const q = i * 2 * Math.PI / n + (i % 2) * .06, r1 = R * (i % 2 ? .92 : 1);
    el("path", {d: `M${Math.cos(q) * R * .22} ${Math.sin(q) * R * .22} Q${Math.cos(q + .05) * r1 * .6} ${Math.sin(q + .05) * r1 * .6 + 6} ${Math.cos(q) * r1 * .9} ${Math.sin(q) * r1 * .9 + 10}`, fill: "none", stroke: col, "stroke-width": Math.max(3, R * .035), "stroke-linecap": "round", opacity: .8}, g.in);
    el("circle", {cx: Math.cos(q) * r1, cy: Math.sin(q) * r1 + 12, r: Math.max(4, R * .045), fill: tip, stroke: col, "stroke-width": Math.max(2, R * .02)}, g.in); }
  g.trail = el("path", {stroke: o.trail || "#ffcf87", "stroke-width": 4, "stroke-linecap": "round", opacity: 0, fill: "none"}, p);
  g.run = (t, x, y, ts, q = {}) => { const r = (t - ts + .6) / .6, u = t - ts;
    if (r > 0 && r < 1 && !q.noTrail) { const yy = y + 320 * (1 - r); set(g.trail, "d", `M${x} ${yy + 70} L${x} ${yy}`); op(g.trail, .7); } else op(g.trail, 0);
    if (u < 0 || u > 2.4) { op(g, 0); return 0; } const k = 1 - Math.pow(1 - clamp(u / .5), 3), f = 1 - ramp(u, 1.1, 2.4);
    tf(g, `translate(${x} ${y + 30 * u * u * .5})`); tf(g.in, `scale(${.15 + .85 * k})`); op(g, (q.op === undefined ? 1 : q.op) * Math.min(1, u / .12) * f); op(g.glow, .22 * (1 - .5 * ramp(u, .4, 1.4))); return k * f; };
  return g; }
// a burst that blooms again every `every` seconds from ts (a gentle show far away); returns the bloom level for lighting faces
const fEvery = (t, ts, every) => t < ts - .7 ? ts : ts + Math.max(0, Math.floor((t - ts + .7) / every)) * every;

/* the launch pontoon on the water (curved, generic), with a row of mortar tubes pointing up; nobody on it. Base at y = 0 */
function fPontoon(p, w = 700, o = {}) { const g = fG(p); el("path", xA({d: `M${-w / 2} 0 Q0 ${-40} ${w / 2} 0 L${w / 2 - 20} 40 Q0 ${10} ${-w / 2 + 20} 40 Z`, fill: "#495057", "stroke-width": 5}), g);
  el("path", {d: `M${-w / 2 + 30} 12 Q0 -22 ${w / 2 - 30} 12`, fill: "none", stroke: "#ffd60a", "stroke-width": 5, "stroke-dasharray": "18 14"}, g);
  g.tubes = []; const n = o.n || 7; for (let i = 0; i < n; i++) { const x = -w * .36 + i * w * .72 / (n - 1), y = -26 + 18 * Math.pow((x / (w / 2)), 2);
    const tg = fG(g, {transform: `translate(${x} ${y})`}); el("rect", xA({x: -16, y: -90, width: 32, height: 92, rx: 4, fill: "#6c757d", "stroke-width": 4}), tg); el("ellipse", {cx: 0, cy: -90, rx: 16, ry: 6, fill: "#212529", stroke: INK, "stroke-width": 3}, tg); g.tubes.push([x, y - 90]); }
  return g; }

/* one STAR: a small ball of chemicals (dull grey-brown before it burns); g.glow(col, k) makes it glow its colour; o.you adds the yellow edge */
function fStar(p, r = 60, o = {}) { const g = fG(p); g.halo = el("circle", {r: r * 1.9, fill: "#ff4d6d", opacity: 0, filter: "url(#blur)"}, g);
  if (o.you) g.you = el("circle", {r: r + Math.max(8, r * .14), fill: "none", stroke: xYou, "stroke-width": Math.max(6, r * .1)}, g);
  g.ball = el("circle", {r, fill: xGrad([[0, "#a39a8c"], [.6, "#7d7466"], [1, "#4f4a42"]], "radialGradient", {cx: .38, cy: .32, r: .75}), stroke: INK, "stroke-width": Math.max(3, r * .06)}, g);
  seed = o.sd || 3; for (let i = 0; i < 7; i++) el("circle", {cx: (rnd() - .5) * r * 1.1, cy: (rnd() - .5) * r * 1.1, r: r * (.06 + rnd() * .06), fill: "#5c554b", opacity: .7}, g);
  g.hot = el("circle", {r, fill: "#ff4d6d", opacity: 0}, g); g.shine = el("ellipse", {cx: -r * .35, cy: -r * .4, rx: r * .22, ry: r * .13, fill: "#fff", opacity: .5, transform: `rotate(-30 ${-r * .35} ${-r * .4})`}, g);
  g.glow = (col, k) => { set(g.halo, "fill", col); op(g.halo, .55 * k); set(g.hot, "fill", xGradCache(col)); op(g.hot, k); }; return g; }
const _gc = {}; function xGradCache(col) { return _gc[col] || (_gc[col] = xGrad([[0, fMix(col, .55)], [.55, col], [1, mix(col, "#000000", .25)]], "radialGradient", {cx: .4, cy: .35, r: .75})); }

/* a SHELL cut open (rule 9, DOE NNSA): the round paper shell, stars packed round the dark bursting charge, the slow fuse from the top to the
   centre, the lift charge in a small cylinder just below. r = the shell's radius. g.fuse(k) burns the fuse from the top (0) to the centre (1). */
function fShell(p, r = 300, o = {}) { const g = fG(p);
  g.lift = fG(g); el("rect", xA({x: -r * .42, y: r * .92, width: r * .84, height: r * .5, rx: 10, fill: "#c9a46b", "stroke-width": 6}), g.lift); el("rect", {x: -r * .36, y: r * .98, width: r * .72, height: r * .38, rx: 6, fill: "#3d3d3d"}, g.lift);
  el("circle", xA({r: r + 14, fill: "#d4a373", "stroke-width": 8}), g); el("circle", {r: r - 4, fill: "#e9d8b4"}, g); el("circle", {r: r * .99, fill: "none", stroke: "#bc8a4f", "stroke-width": 6, "stroke-dasharray": "22 16"}, g);
  g.stars = []; seed = o.sd || 21; const s = r * .13;
  for (let ring = 0; ring < 3; ring++) { const rr = r * (.86 - ring * .22), n = Math.floor(2 * Math.PI * rr / (s * 2.15));
    for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI + ring * .3; const st = fStar(g, s, {sd: i + ring * 40}); tf(st, `translate(${Math.cos(a) * rr} ${Math.sin(a) * rr})`); st.a = a; st.rr = rr; g.stars.push(st); } }
  g.charge = el("circle", xA({r: r * .2, fill: "#2b2b2b", "stroke-width": 6}), g); seed = 4; for (let i = 0; i < 14; i++) el("circle", {cx: (rnd() - .5) * r * .28, cy: (rnd() - .5) * r * .28, r: r * .018, fill: "#555"}, g);
  g.fuseL = el("path", {d: `M0 ${-r - 40} L0 ${-r * .2}`, stroke: "#6b4f2a", "stroke-width": 10, "stroke-linecap": "round"}, g);
  g.fuseB = el("path", {d: `M0 ${-r - 40} L0 ${-r - 40}`, stroke: "#3a2a17", "stroke-width": 12, "stroke-linecap": "round"}, g);
  g.spark = fG(g); el("circle", {r: 22, fill: "#ff9f1c", opacity: .5, filter: "url(#blur)"}, g.spark); el("circle", {r: 9, fill: "#ffd166", stroke: "#e85d04", "stroke-width": 3}, g.spark);
  g.fuse = k => { const y = lerp(-r - 40, -r * .2, k); set(g.fuseB, "d", `M0 ${-r - 40} L0 ${y}`); tf(g.spark, `translate(0 ${y})`); op(g.spark, k > 0 && k < 1.02 ? 1 : 0); };
  g.fuse(0); op(g.spark, 0); return g; }

/* a mortar TUBE seen from inside, looking up: rings of the wall rushing past (k = how far we have moved) */
function fTubeIn(p) { const g = fG(p); g.R = []; for (let i = 0; i < 10; i++) g.R.push(el("ellipse", {cx: 810, cy: 480, fill: "none", stroke: "#6c757d"}, g));
  g.run = k => g.R.forEach((e, i) => { const z = (((i / 10 + k) % 1) + 1) % 1, s = Math.pow(z, 2.2); set(e, "rx", 60 + 1300 * s); set(e, "ry", 60 + 1300 * s); set(e, "stroke-width", 6 + 90 * s); op(e, .25 + .6 * z); }); return g; }

/* a heat arrow (a wiggly line with an arrowhead pointing IN to (0, 0)) and a light ray (a straight line pointing OUT), at angle a */
function fWiggle(p, a, L = 220, col = "#ff9f1c") { const g = fG(p, {transform: `rotate(${a})`}); let d = `M${L + 60} 0`;
  for (let x = L + 60; x > 70; x -= 20) d += ` Q${x - 10} ${((x / 20) % 2 ? -1 : 1) * 16} ${x - 20} 0`;
  el("path", {d, fill: "none", stroke: INK, "stroke-width": 13, "stroke-linecap": "round"}, g); el("path", {d, fill: "none", stroke: col, "stroke-width": 7, "stroke-linecap": "round"}, g);
  el("path", xA({d: "M50 0 L84 -18 L84 18 Z", fill: col, "stroke-width": 4}), g); return g; }
function fRay(p, a, L = 260, col = "#ff4d6d") { const g = fG(p, {transform: `rotate(${a})`});
  el("path", {d: `M90 0 L${L + 50} 0`, stroke: INK, "stroke-width": 15, "stroke-linecap": "round"}, g); el("path", {d: `M90 0 L${L + 50} 0`, stroke: col, "stroke-width": 9, "stroke-linecap": "round"}, g);
  el("path", xA({d: `M${L + 90} 0 L${L + 50} -22 L${L + 50} 22 Z`, fill: col, "stroke-width": 4}), g); return g; }

/* a tiny particle (an EXTRA idea): a shaded ball; o.lab under it */
function fParticle(p, r = 120, col = "#ff8fa3") { const g = fG(p); g.glow = el("circle", {r: r * 1.7, fill: col, opacity: 0, filter: "url(#blur)"}, g);
  el("circle", xA({r, fill: xGrad([[0, fMix(col, .6)], [.6, col], [1, mix(col, "#000000", .3)]], "radialGradient", {cx: .38, cy: .32, r: .75}), "stroke-width": Math.max(4, r * .06)}), g);
  el("ellipse", {cx: -r * .35, cy: -r * .4, rx: r * .22, ry: r * .12, fill: "#fff", opacity: .7, transform: `rotate(-30 ${-r * .35} ${-r * .4})`}, g); return g; }

/* a glass display lamp (a calm coloured light behind glass, as a scientist's demonstration would be: no open flame near anyone): w wide */
function fLamp(p, col, w = 200) { const g = fG(p); el("rect", xA({x: -w / 2, y: -w * 1.2, width: w, height: w * 1.2, rx: 22, fill: "#e9f2ff", "fill-opacity": .25, "stroke-width": 6}), g);
  g.glow = el("ellipse", {cx: 0, cy: -w * .5, rx: w * .55, ry: w * .65, fill: col, opacity: 0, filter: "url(#blur)"}, g);
  g.flame = el("path", xA({d: `M0 ${-w * 1.02} Q${w * .26} ${-w * .62} ${w * .18} ${-w * .36} Q${w * .1} ${-w * .2} 0 ${-w * .2} Q${-w * .1} ${-w * .2} ${-w * .18} ${-w * .36} Q${-w * .26} ${-w * .62} 0 ${-w * 1.02} Z`, fill: col, "stroke-width": 4, opacity: 0}), g);
  g.core = el("path", {d: `M0 ${-w * .72} Q${w * .1} ${-w * .48} 0 ${-w * .3} Q${-w * .1} ${-w * .48} 0 ${-w * .72} Z`, fill: fMix(col, .6), opacity: 0}, g);
  el("rect", xA({x: -w * .5 - 10, y: -8, width: w + 20, height: 36, rx: 10, fill: "#6c757d", "stroke-width": 5}), g);
  el("path", {d: `M${-w * .36} ${-w * 1.1} L${-w * .2} ${-w * .3}`, stroke: "#fff", "stroke-width": 7, opacity: .45, "stroke-linecap": "round"}, g);
  g.on = (k, t) => { const f = 1 + .04 * Math.sin(t * 9 + w); op(g.glow, .5 * k); op(g.flame, k); op(g.core, k); tf(g.flame, `translate(0 ${-w * .2}) scale(${f} ${f}) translate(0 ${w * .2})`); }; return g; }

/* gold sparks: little glowing bits of charcoal or iron flying out in arcs and fading (deterministic in t) */
function fSparks(p, n = 40, col = FW.gold) { const g = fG(p); seed = 99; g.S = []; for (let i = 0; i < n; i++) g.S.push({e: el("path", {stroke: col, "stroke-width": 10, "stroke-linecap": "round", fill: "none"}, g), a: -Math.PI * (.15 + .7 * rnd()), v: 260 + 320 * rnd(), p: rnd()});
  g.run = (t, k = 1) => g.S.forEach(s => { const u = ((t * .7 + s.p) % 1), x = Math.cos(s.a) * s.v * u, y = Math.sin(s.a) * s.v * u + 380 * u * u, dx = Math.cos(s.a) * 40, dy = Math.sin(s.a) * 40 + 40 * u;
    set(s.e, "d", `M${x - dx} ${y - dy} L${x} ${y}`); op(s.e, k * (1 - u)); }); return g; }

/* a sound ring (soft grey, spreading) and a light beam (a bright line in the burst's colour) */
function fRing(p, col = "#ced4da") { const g = fG(p); g.c = [0, 1, 2].map(i => el("ellipse", {fill: "none", stroke: col, "stroke-width": 14 - i * 4, opacity: .8 - i * .2}, g)); g.at = (x, y, r, k = 1, sq = .3) => g.c.forEach((e, i) => { set(e, "cx", x); set(e, "cy", y); set(e, "rx", Math.max(1, r - i * 26)); set(e, "ry", Math.max(1, (r - i * 26) * sq)); op(e, k * (.8 - i * .22)); }); return g; }

/* a big counter badge "1", "2", "3" (real seconds) */
function fCount(p, n, col = "#ffd60a") { const g = fG(p); el("circle", xA({r: 74, fill: col, "stroke-width": 8}), g); xT(g, 0, 32, String(n), 96, INK, {class: ""}); return g; }

/* a grown-up (plain figure, side view facing right) with a hand reaching forward (to rest on a child's shoulder) */
function fAdult(p, o = {}) { const g = g19Person(p, {col: o.col || "#2a9d8f", h: o.h || 440, skin: o.skin || "#c68642", legs: "#343a40", hairCol: "#2b2118"}); tf(g.arm, "translate(0 -210) rotate(-48)"); g.walk = () => {}; return g; }

/* a diya (a small clay oil lamp) with a calm little flame (on a balcony far from anyone's hands) */
function fDiya(p, s = 1) { const g = fG(p, {transform: `scale(${s})`}); g.gl = el("circle", {cy: -46, r: 40, fill: "#ffb703", opacity: .35, filter: "url(#blur)"}, g);
  el("path", xA({d: "M-46 -10 Q0 34 46 -10 Q20 -2 0 -2 Q-20 -2 -46 -10 Z", fill: "#bc6c25", "stroke-width": 4}), g); el("path", xA({d: "M-46 -10 Q0 -22 46 -10", fill: "none", "stroke-width": 4}), g);
  g.f = el("path", xA({d: "M0 -54 Q12 -30 0 -16 Q-12 -30 0 -54 Z", fill: "#ffd166", "stroke-width": 3}), g); return g; }

/* a cracker box with a plain green leaf mark (no real logo) */
function fBox(p) { const g = fG(p); el("rect", xA({x: -160, y: -110, width: 320, height: 220, rx: 18, fill: "#ffe8d6", "stroke-width": 7}), g);
  el("path", xA({d: "M-110 -110 L-70 -160 H190 L160 -110 Z", fill: "#fcd5ce", "stroke-width": 6}), g); el("path", xA({d: "M160 -110 L190 -160 V50 L160 110 Z", fill: "#f8c8b8", "stroke-width": 6}), g);
  const lf = fG(g, {transform: "translate(-60 0)"}); el("circle", xA({r: 62, fill: "#d8f3dc", "stroke-width": 5}), lf);
  el("path", xA({d: "M-30 30 Q-36 -30 30 -36 Q36 30 -30 30 Z", fill: "#2d6a4f", "stroke-width": 4}), lf); el("path", {d: "M-26 26 L20 -26", stroke: "#b7e4c7", "stroke-width": 5, "stroke-linecap": "round"}, lf);
  xT(g, 70, -14, "GREEN", 40, "#2d6a4f", {class: ""}); xT(g, 70, 30, "crackers", 34, INK, {class: ""}); return g; }

/* a sound meter: a dial from quiet to loud with a red LIMIT line; g.at(v) moves the needle (0..1) */
function fMeter(p) { const g = fG(p); el("rect", xA({x: -230, y: -200, width: 460, height: 330, rx: 30, fill: "#f8f9fa", "stroke-width": 8}), g);
  el("path", {d: "M-170 60 A170 170 0 0 1 170 60", fill: "none", stroke: "#dee2e6", "stroke-width": 36}, g);
  el("path", {d: "M-170 60 A170 170 0 0 1 80 -90", fill: "none", stroke: "#95d5b2", "stroke-width": 36}, g);
  const la = -180 + 140; el("path", {d: `M${Math.cos(la * Math.PI / 180) * 120} ${60 + Math.sin(la * Math.PI / 180) * 120} L${Math.cos(la * Math.PI / 180) * 215} ${60 + Math.sin(la * Math.PI / 180) * 215}`, stroke: "#e63946", "stroke-width": 10, "stroke-linecap": "round"}, g);
  g.lim = xT(g, 110, -150, "LIMIT", 40, "#e63946", {class: ""}); emo(g, -190, 100, 44, "🔈"); emo(g, 190, 100, 44, "🔊");
  g.nd = fG(g, {transform: "translate(0 60)"}); el("path", {d: "M0 0 L150 0", stroke: INK, "stroke-width": 10, "stroke-linecap": "round"}, g.nd); el("circle", xA({r: 20, fill: "#495057", "stroke-width": 5}), g);
  g.at = v => tf(g.nd, `translate(0 60) rotate(${-180 + 180 * v})`); g.at(.2); return g; }

/* a police cap (a plain peaked cap, no real badge) */
function fCap(p) { const g = fG(p); el("path", xA({d: "M-100 0 Q-110 -80 0 -92 Q110 -80 100 0 Z", fill: "#1d3557", "stroke-width": 7}), g);
  el("path", xA({d: "M-108 0 H108 Q78 42 -10 38 Q-86 34 -108 0 Z", fill: "#14213d", "stroke-width": 7}), g); el("rect", {x: -100, y: -20, width: 200, height: 14, fill: "#adb5bd"}, g);
  el("circle", xA({cx: 0, cy: -50, r: 20, fill: "#ffd60a", "stroke-width": 4}), g); return g; }

/* a family on a picnic blanket seen from behind (plain figures), far from a show over a river */
function fPicnic(p) { const g = fG(p); el("path", xA({d: "M-260 0 L-200 -60 H220 L280 0 Z", fill: "#e63946", "stroke-width": 6}), g);
  for (let i = 0; i < 5; i++) el("path", {d: `M${-230 + i * 100} 0 L${-180 + i * 85} -60`, stroke: "#fff", "stroke-width": 8, opacity: .7}, g);
  [[-130, 150, "#4361ee"], [-20, 110, "#f4a261"], [80, 160, "#2a9d8f"], [170, 100, "#ffd166"]].forEach(([x, h, c]) => { const q = fG(g, {transform: `translate(${x} -30)`});
    el("rect", xA({x: -h * .22, y: -h * .8, width: h * .44, height: h * .8, rx: h * .18, fill: c, "stroke-width": 5}), q); el("circle", xA({cy: -h * .95, r: h * .2, fill: "#2b2118", "stroke-width": 5}), q); });
  return g; }

/* an eye (side view looking left) and an ear */
function fEye(p) { const g = fG(p); el("path", xA({d: "M-130 0 Q0 -110 130 0 Q0 110 -130 0 Z", fill: "#fff", "stroke-width": 8}), g); el("circle", xA({cx: -30, r: 52, fill: "#3a86ff", "stroke-width": 6}), g);
  el("circle", {cx: -30, r: 24, fill: INK}, g); el("circle", {cx: -44, cy: -14, r: 9, fill: "#fff"}, g); return g; }
function fEar(p) { const g = fG(p); el("path", xA({d: "M0 -110 Q90 -110 90 -20 Q90 40 40 60 Q20 70 20 100 Q20 130 -10 130 Q-40 130 -40 100 Q-60 -110 0 -110 Z", fill: "#f1c27d", "stroke-width": 7}), g);
  el("path", {d: "M10 -60 Q50 -60 50 -10 Q50 20 20 30", fill: "none", stroke: "#c68642", "stroke-width": 9, "stroke-linecap": "round"}, g); return g; }

/* an HDB block (generic): w wide, h tall, base at (0, 0), windows; o.night lights them */
function fHDB(p, w = 420, h = 620, o = {}) { const g = fG(p); el("rect", xA({x: -w / 2, y: -h, width: w, height: h, fill: o.col || "#f1faee", "stroke-width": 6}), g);
  el("rect", {x: -w / 2, y: -h, width: w, height: 30, fill: o.trim || "#e76f51"}, g);
  for (let yy = -h + 60; yy < -110; yy += 62) for (let xx = -w / 2 + 26; xx < w / 2 - 50; xx += 70) el("rect", {x: xx, y: yy, width: 44, height: 34, rx: 4, fill: o.night ? (((xx + yy) / 10) % 3 ? "#ffd98a" : "#3d405b") : "#a8dadc", stroke: INK, "stroke-width": 2}, g);
  for (let i = 0; i < 5; i++) el("rect", {x: -w / 2 + 20 + i * (w - 40) / 4 - 9, y: -100, width: 18, height: 100, fill: "#adb5bd", stroke: INK, "stroke-width": 3}, g);   // the void deck's pillars
  return g; }

/* a radio with soft music notes (g.run(t)) */
function fRadio(p) { const g = fG(p); el("rect", xA({x: -110, y: -70, width: 220, height: 130, rx: 24, fill: "#e9c46a", "stroke-width": 6}), g); el("circle", xA({cx: -45, cy: -4, r: 40, fill: "#6c757d", "stroke-width": 5}), g);
  el("rect", xA({x: 20, y: -36, width: 66, height: 22, rx: 6, fill: "#fefae0", "stroke-width": 4}), g); el("path", {d: "M-60 -70 L-90 -130", stroke: INK, "stroke-width": 6}, g);
  g.notes = [0, 1, 2].map(() => { const q = fG(g); el("ellipse", xA({cx: 0, cy: 16, rx: 13, ry: 9, fill: "#7b2cbf", "stroke-width": 4, transform: "rotate(-20 0 16)"}), q); el("path", {d: "M10 12 V-24 Q22 -18 26 -6", stroke: INK, "stroke-width": 5, fill: "none"}, q); return q; });
  g.run = t => g.notes.forEach((q, i) => { const u = ((t * .45 + i / 3) % 1); tf(q, `translate(${60 + 50 * u + 14 * Math.sin(u * 7)} ${-90 - 150 * u})`); op(q, Math.sin(u * Math.PI)); }); return g; }

/* a cat curled up asleep on a cushion */
function fCat(p) { const g = fG(p); el("ellipse", xA({cy: 20, rx: 190, ry: 46, fill: "#cdb4db", "stroke-width": 6}), g);
  g.body = fG(g); el("ellipse", xA({cx: 0, cy: -30, rx: 150, ry: 78, fill: "#f4a261", "stroke-width": 6}), g.body);
  el("path", xA({d: "M-140 -30 Q-170 30 -60 34 Q30 40 80 10", fill: "none", stroke: INK, "stroke-width": 30}), g.body); el("path", {d: "M-140 -30 Q-170 30 -60 34 Q30 40 80 10", fill: "none", stroke: "#e76f51", "stroke-width": 18, "stroke-linecap": "round"}, g.body);
  el("circle", xA({cx: 100, cy: -40, r: 56, fill: "#f4a261", "stroke-width": 6}), g.body); el("path", xA({d: "M66 -80 L72 -122 L100 -92 Z M120 -92 L144 -118 L146 -74 Z", fill: "#f4a261", "stroke-width": 5}), g.body);
  el("path", {d: "M84 -40 Q94 -32 104 -40 M118 -40 Q128 -32 138 -40", fill: "none", stroke: INK, "stroke-width": 5, "stroke-linecap": "round"}, g.body);
  g.z = xT(g, 200, -130, "z z", 50, "#7b2cbf", {class: ""}); g.run = t => { tf(g.body, `translate(0 ${-3 * Math.sin(t * 1.8)}) scale(1 ${1 + .02 * Math.sin(t * 1.8)})`); op(g.z, .5 + .5 * Math.sin(t * 1.8)); }; return g; }

/* two pot lids (kitchen pot lids, held by their knobs): g.k(v) brings them together (0 apart, 1 touching) */
function fLids(p, s = 1) { const g = fG(p, {transform: `scale(${s})`}); g.L = [-1, 1].map(d => { const q = fG(g); el("ellipse", xA({rx: 22, ry: 80, fill: "#ced4da", "stroke-width": 6}), q);
    el("rect", xA({x: d * 22 - (d < 0 ? 26 : 0), y: -14, width: 26, height: 28, rx: 8, fill: "#343a40", "stroke-width": 4}), q); return q; });
  g.k = v => { tf(g.L[0], `translate(${-140 * (1 - v) - 22} 0)`); tf(g.L[1], `translate(${140 * (1 - v) + 22} 0)`); }; g.k(0); return g; }

/* FIX 12 Dec 2026 (teacher): the grown-up HOLDS the two pot lids, one in each hand (knob in the fist), and claps them together.
   h = fHeldLids(adult); h.set(A, k, fl): both arms at angle A (degrees, as tf(g.arm, rotate(A))), k = 0 apart .. 1 the lids meet, fl = flash 0..1 */
/* FIX (teacher, 12 Dec 2026): the grown-up holds a pot lid in each hand on JOINTED arms: each arm is an upper arm (sleeve) from the shoulder
   to the elbow and a forearm from the elbow to a fist that grips the lid's knob (two-bone reach, elbows bend down). The near hand holds the
   top lid (face down), the far hand the bottom lid (face up); on h.set(_, k) they come together (k = 1: the lids touch) with a flash.
   The kit's one-piece arms are hidden. Side view, facing +x (the person's own flip turns it). */
function fHeldLids(ad) { const C = "#e76f51", SK = "#c68642", L1 = 62, L2 = 70, S = [4, -206], cx = 108, cy = -206;
  op(ad.arm, 0); op(ad.armB, 0);
  const mkArm = (before, back) => { const g = el("g", {}, ad.i); ad.i.insertBefore(g, before); const sl = back ? KF.shade(C, "#000000", .18) : C, sk = back ? KF.shade(SK, "#000000", .12) : SK;
    const lid = el("g", {}, g); el("ellipse", xA({rx: 50, ry: 12, fill: "#9aa5b1", "stroke-width": 4.5}), lid); el("ellipse", {cy: back ? 3 : -3, rx: 38, ry: 7, fill: "#dee2e6", stroke: "#6c757d", "stroke-width": 2.5}, lid);
    el("ellipse", {cx: -18, cy: back ? 4 : -4, rx: 12, ry: 2.5, fill: "#fff", opacity: .8}, lid); const kn = el("rect", xA({x: -19, y: back ? 10 : -22, width: 14, height: 12, rx: 4, fill: "#343a40", "stroke-width": 3}), lid);
    const fo = el("path", {fill: "none", stroke: INK, "stroke-width": 32, "stroke-linecap": "round"}, g), fi = el("path", {fill: "none", stroke: sk, "stroke-width": 22, "stroke-linecap": "round"}, g);
    const uo = el("path", {fill: "none", stroke: INK, "stroke-width": 40, "stroke-linecap": "round"}, g), ui = el("path", {fill: "none", stroke: sl, "stroke-width": 30, "stroke-linecap": "round"}, g);
    const fist = el("g", {}, g); el("ellipse", xA({rx: 15, ry: 14, fill: sk, "stroke-width": 4.5}), fist); el("path", {d: "M-6 -8 Q2 -4 -6 2 M2 -10 Q10 -5 2 1", stroke: INK, "stroke-width": 2.5, fill: "none"}, fist);
    return {g, lid, fo, fi, uo, ui, fist, back}; };
  const h = {F: mkArm(null, false), B: mkArm(ad.legB, true)};   /* the far arm behind the body and legs, the near arm in front */
  h.fl = el("g", {opacity: 0}, ad.i); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; el("path", {d: `M${cx + Math.cos(a) * 26} ${cy + Math.sin(a) * 26} L${cx + Math.cos(a) * 62} ${cy + Math.sin(a) * 62}`, stroke: "#ffd60a", "stroke-width": 7, "stroke-linecap": "round"}, h.fl); }
  const pose = (A, T) => { let dx = T[0] - S[0], dy = T[1] - S[1], d = Math.hypot(dx, dy); const dm = Math.min(d, L1 + L2 - 1), ux = dx / d, uy = dy / d, H = [S[0] + ux * dm, S[1] + uy * dm];
    const ca = clamp((L1 * L1 + dm * dm - L2 * L2) / (2 * L1 * dm), -1, 1), sa = Math.sqrt(1 - ca * ca); let E = [S[0] + L1 * (ux * ca - uy * sa), S[1] + L1 * (uy * ca + ux * sa)];
    const E2 = [S[0] + L1 * (ux * ca + uy * sa), S[1] + L1 * (uy * ca - ux * sa)]; if (E2[1] > E[1]) E = E2;   /* the elbows bend down; the hands are held well out in front, so each forearm reaches the knob without crossing its lid */
    const P = q => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
    [A.uo, A.ui].forEach(e => set(e, "d", `M${P(S)} L${P(E)}`)); [A.fo, A.fi].forEach(e => set(e, "d", `M${P(E)} L${P(H)}`)); tf(A.fist, `translate(${P(H)})`);
    tf(A.lid, `translate(${(H[0] + 12).toFixed(1)} ${(H[1] + (A.back ? -26 : 26)).toFixed(1)})`); };
  h.set = (_, k, fl = 0) => { const gap = 24 + 50 * (1 - k); pose(h.F, [cx, cy - gap / 2 - 26]); pose(h.B, [cx, cy + gap / 2 + 26]); op(h.fl, fl); };
  h.set(0, 0); return h; }

/* a rainbow arc (red outside, violet inside), radius R; g.show(k) grows it band by band (n bands shown) */
function fRainbow(p, R = 700) { const g = fG(p), C = ["#e63946", "#f77f00", "#fcbf49", "#43aa8b", "#3a86ff", "#3d348b", "#7b2cbf"]; g.b = C.map((c, i) => el("path", {d: `M${-(R - i * 30)} 0 A${R - i * 30} ${R - i * 30} 0 0 1 ${R - i * 30} 0`, fill: "none", stroke: c, "stroke-width": 30, opacity: .85}, g));   /* FIX: seven bands (indigo added) */
  g.show = n => g.b.forEach((e, i) => op(e, clamp(n - i) * .85)); g.show(0); return g; }

/* a storm window (EP19, the wild weather episode): a window frame, a storm cloud and a soft lightning bolt far away (never a strobe) */
function fStormWin(p) { const g = fG(p); const c = xClip(g, ["rect", {x: -300, y: -230, width: 600, height: 460, rx: 18}]); xBg(c, xGrad([[0, "#3d405b"], [1, "#6d6875"]]));
  const cl = g19Base(c, 700, "#5c677d", 12); tf(cl, "translate(0 -60)"); g.bolt = g19Bolt(c, 40, 260, 7, .45); tf(g.bolt, "translate(-60 -60)");
  el("rect", {x: -300, y: 150, width: 600, height: 80, fill: "#2b2d42"}, c);
  el("rect", xA({x: -300, y: -230, width: 600, height: 460, rx: 18, fill: "none", "stroke-width": 16}), g); el("path", {d: "M0 -230 V230 M-300 0 H300", stroke: INK, "stroke-width": 12}, g);
  return g; }

/* a plain thermometer (no numbers): g.k(v) fills it from 0 to 1 */
function fThermo(p, h = 380) { const g = fG(p); el("rect", xA({x: -28, y: -h, width: 56, height: h, rx: 28, fill: "#fff"}), g); el("circle", xA({cy: 18, r: 46, fill: "#e63946"}), g);
  g.col = el("rect", {x: -13, y: -h * .3, width: 26, height: h * .3 + 10, rx: 13, fill: "#e63946"}, g); for (let i = 1; i < 8; i++) el("path", {d: `M10 ${-h * i / 8} H28`, stroke: INK, "stroke-width": 3}, g);
  g.k = v => { const top = -h * (.08 + .84 * v); set(g.col, "y", top); set(g.col, "height", 10 - top); }; g.k(.3); return g; }
