/* ep25/kit25.js: EP25's own drawings ("Why does the Sun shine? Become an atom inside the Sun!"). Load after ep25/lib25.js.
   Rule 3: the Sun is warm and friendly: a soft golden disc with a grainy surface, NEVER flames, never a white flash; nobody is ever drawn
   looking at it. Rule 9: the cutaway keeps NASA's proportions (core about a fifth of the radius; the calm middle layer out to about 0.7;
   the bubbling layer above it); hydrogen is one red ball (a proton), helium two red and two blue (protons and neutrons), as EP24 draws
   atom centres; the helium pan of the balance sits only a hair higher (0.7 %). */

const SUN0 = "#fff3b0", SUN1 = "#ffd60a", SUN2 = "#ffb703", SUN3 = "#fb8500", PROT = "#e63946", NEUT = "#3a86ff", SPACE = "#0b0b2b";
const sG = (p, a) => el("g", a || {}, p);

/* a soft warm glow (radial gradient); set its opacity */
function sGlow(p, r = 400, col = SUN1, a = .85) { return el("circle", {r, fill: xGrad([[0, col, a], [.45, col, a * .4], [1, col, 0]], "radialGradient", {cx: .5, cy: .5, r: .5})}, p); }

/* the Sun as seen from far away, v2 (18 Dec 2026: "the Sun animates at all times"): a golden disc that is never still. Radius R, centre
   (0, 0). Layers, back to front: a soft outer glow that breathes; corona streamers that each sway and stretch on their own; the disc
   (brighter in the middle, darker at the edge, as the real Sun looks); granules that brighten and fade one by one (the bubbling
   surface); two or three sunspots carried round as the Sun turns; a soft flare that brightens and fades now and then; loops of glowing
   gas (prominences) that rise, arch over and sink back at the edge; a shimmering rim. No flames, no smoke: it glows, it does not burn.
   o.halo === false: no glow, no corona (a close-up of the surface). g.anim(t) runs by itself (KF) while its scene is shown. */
function sSun(p, R = 300, o = {}) { const g = sG(p), D = Math.PI / 180; let sd = o.sd || 25; const rn = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const halo = o.halo !== false, big = R > 500;
  if (halo) { g.halo = el("circle", {r: R * 2.3, fill: xGrad([[0, "#fff3b0", .0], [.42, "#fff3b0", .55], [.55, "#ffd166", .32], [.78, "#ff9f1c", .1], [1, "#ff9f1c", 0]], "radialGradient", {cx: .5, cy: .5, r: .5})}, g);
    g.cor = sG(g); g.st = []; const n = 18; for (let i = 0; i < n; i++) { const a = i * 360 / n + rn() * 12, L = R * (1.32 + rn() * .5), w = R * (.17 + rn() * .13), e = sG(g.cor);
      el("path", {d: `M${-w} 0 Q${-w * .5} ${-L * .55} 0 ${-L} Q${w * .5} ${-L * .55} ${w} 0 Z`, fill: xGrad([[0, "#fff8d6", 0], [.35, "#fff1b8", .0], [.62, "#ffe9a0", .34], [1, "#ffe9a0", .55]]), opacity: .55 + rn() * .35}, e);
      g.st.push({e, a, w: .5 + rn() * .9, ph: rn() * 6, s: .1 + rn() * .12}); } }
  const id = "s25c" + (++xUid), cp = el("clipPath", {id}, xDefs()); el("circle", {r: R}, cp);
  g.prom = []; const np = o.prom === undefined ? (R >= 80 ? (big ? 2 : 3) : 0) : o.prom;      // loops of glowing gas at the edge (behind the disc's rim)
  for (let i = 0; i < np; i++) { const a = (o.promA ? o.promA[i] : 20 + i * 127 + rn() * 40), q = {a, w: (big ? 2.2 : 7) + rn() * (big ? 1.5 : 4), ph: rn() * 6, per: 7 + rn() * 4};
    q.g1 = el("path", {fill: "none", stroke: "#ff6b1a", "stroke-width": Math.max(5, R * (big ? .012 : .05)), "stroke-linecap": "round", opacity: .5}, g);
    q.g2 = el("path", {fill: "none", stroke: "#ffb347", "stroke-width": Math.max(3, R * (big ? .006 : .026)), "stroke-linecap": "round", opacity: .95}, g);
    q.dots = [0, 1, 2, 3].map(() => el("circle", {r: Math.max(3, R * (big ? .005 : .02)), fill: "#fff3b0"}, g)); g.prom.push(q); }
  el("circle", {r: R, fill: xGrad([[0, "#fffbe0"], [.45, "#ffe46b"], [.8, "#ffbe2e"], [.94, "#fb9a1f"], [1, "#f3722c"]], "radialGradient", {cx: .5, cy: .5, r: .5})}, g);
  const C = el("g", {"clip-path": `url(#${id})`}, g); g.turn = sG(C); g.gr = [];
  const n = R < 30 ? 0 : Math.round(clamp(R * R / 520, 36, big ? 300 : 230)), gB = xGrad([[0, "#fffbe6", .95], [.6, "#fff3b0", .5], [1, "#fff3b0", 0]], "radialGradient", {cx: .5, cy: .5, r: .5}), gD = xGrad([[0, "#d9691a", .75], [.6, "#e07b16", .4], [1, "#e07b16", 0]], "radialGradient", {cx: .5, cy: .5, r: .5});
  for (let i = 0; i < n; i++) { const a = i * 2.39996 + rn() * .5, d = Math.sqrt((i + .5) / n) * R * .99, r = R * 1.05 / Math.sqrt(n) * (.75 + rn() * .6), bright = rn() < .6;
    const e = el("circle", {cx: (Math.cos(a) * d).toFixed(1), cy: (Math.sin(a) * d).toFixed(1), r: r.toFixed(1), fill: bright ? gB : gD}, g.turn); g.gr.push({e, w: .9 + rn() * 2.2, ph: rn() * 6.28, b: bright ? .75 : .6}); }
  g.spots = []; const ns = o.spots === undefined ? (R >= 100 ? 3 : 0) : o.spots;
  for (let i = 0; i < ns; i++) { const q = sG(C); el("ellipse", {rx: R * .06, ry: R * .048, fill: "#b5541b", opacity: .7}, q); el("ellipse", {rx: R * .03, ry: R * .024, fill: "#5a2410", opacity: .9}, q); g.spots.push({e: q, lo: -60 + i * 55 + rn() * 20, la: (rn() - .5) * 46}); }
  g.fl = [0, 1].map(i => ({e: el("circle", {r: R * .16, fill: xGrad([[0, "#ffffff", .95], [.4, "#fffbe0", .55], [1, "#fffbe0", 0]], "radialGradient", {cx: .5, cy: .5, r: .5}), opacity: 0}, C), per: 5.3 + i * 2.6, sd: 11 + i * 7}));
  el("circle", {r: R, fill: xGrad([[0, "#ff8c1a", 0], [.72, "#ff8c1a", 0], [.93, "#e85d04", .3], [1, "#c2410c", .5]], "radialGradient", {cx: .5, cy: .5, r: .5})}, C);
  g.rim = el("circle", {r: R, fill: "none", stroke: "#e36414", "stroke-width": Math.max(3, R * .02), opacity: .9}, g);
  g.rim2 = el("circle", {r: R * 1.012, fill: "none", stroke: "#fff3b0", "stroke-width": Math.max(2, R * .012), "stroke-dasharray": `${(R * .09).toFixed(1)} ${(R * .07).toFixed(1)}`, opacity: .55}, g);
  const P = (an, r) => `${(Math.cos(an) * r).toFixed(1)} ${(Math.sin(an) * r).toFixed(1)}`, hsh = (k, s) => { const x = Math.sin(k * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  g.anim = t => {
    if (halo) { tf(g.halo, `scale(${(1 + .045 * Math.sin(t * 1.9) + .02 * Math.sin(t * 3.3)).toFixed(4)})`);
      g.st.forEach(q => tf(q.e, `rotate(${(q.a + t * 1.6 + 5 * Math.sin(t * q.w + q.ph)).toFixed(2)}) scale(${(1 + .06 * Math.sin(t * q.w * 1.3 + q.ph)).toFixed(3)} ${(1 + q.s * Math.sin(t * q.w * .8 + q.ph * 2)).toFixed(3)})`)); }
    tf(g.turn, `rotate(${((t * (big ? .5 : 1.6)) % 360).toFixed(2)})`);
    for (let i = 0; i < g.gr.length; i++) { const c = g.gr[i]; c.e.setAttribute("opacity", (c.b * (.5 + .5 * Math.sin(t * c.w + c.ph))).toFixed(2)); }
    g.spots.forEach(s => { const lo = (s.lo + t * 1.4) * D, la = s.la * D, x = R * Math.cos(la) * Math.sin(lo), y = -R * Math.sin(la) * .9, c = Math.cos(lo) * Math.cos(la);
      if (c <= .05) { op(s.e, 0); return; } op(s.e, ramp(c, .05, .3)); tf(s.e, `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(Math.atan2(y, x) / D).toFixed(1)}) scale(${c.toFixed(3)} 1)`); });
    g.fl.forEach(f => { const k = Math.floor(t / f.per), u = (t / f.per - k) * f.per, a = hsh(k, f.sd) * 6.28, d = Math.sqrt(hsh(k, f.sd + 1)) * R * .75;
      tf(f.e, `translate(${(Math.cos(a) * d).toFixed(1)} ${(Math.sin(a) * d).toFixed(1)}) scale(${(.6 + .7 * ramp(u, 0, 1.6)).toFixed(3)})`); op(f.e, .75 * ramp(u, 0, .5) * (1 - ramp(u, .9, 2.4))); });
    g.prom.forEach(q => { const u = ((t + q.ph * 3) % q.per) / q.per, life = Math.sin(Math.PI * u) ** .7, h = R * (big ? .035 : .2) * (.25 + .75 * life) * (1 + .12 * Math.sin(t * 1.7 + q.ph));
      const a0 = (q.a - q.w) * D, a1 = (q.a + q.w) * D, d = `M${P(a0, R * .985)} C${P(a0 - .02, R + h * 1.45)} ${P(a1 + .02, R + h * 1.45)} ${P(a1, R * .985)}`;
      set(q.g1, "d", d); set(q.g2, "d", d); op(q.g1, .5 * life); op(q.g2, .95 * life);
      q.dots.forEach((e, i) => { const v = (t * .22 + i / 4 + q.ph) % 1, w = 1 - v, x0 = Math.cos(a0) * R * .985, y0 = Math.sin(a0) * R * .985, x1 = Math.cos(a0 - .02) * (R + h * 1.45), y1 = Math.sin(a0 - .02) * (R + h * 1.45), x2 = Math.cos(a1 + .02) * (R + h * 1.45), y2 = Math.sin(a1 + .02) * (R + h * 1.45), x3 = Math.cos(a1) * R * .985, y3 = Math.sin(a1) * R * .985;
        const x = w * w * w * x0 + 3 * w * w * v * x1 + 3 * w * v * v * x2 + v * v * v * x3, y = w * w * w * y0 + 3 * w * w * v * y1 + 3 * w * v * v * y2 + v * v * v * y3;
        tf(e, `translate(${x.toFixed(1)} ${y.toFixed(1)})`); op(e, life * Math.sin(Math.PI * v)); }); });
    op(g.rim, .75 + .2 * Math.sin(t * 2.2)); set(g.rim2, "stroke-dashoffset", (t * R * .05).toFixed(1)); op(g.rim2, .35 + .25 * Math.sin(t * 3.1)); };
  g.gran = g.turn; g.anim(0); if (typeof KF !== "undefined") KF.add(g, g.anim); return g; }

/* the Sun cut open (a wedge from the middle towards the upper right), radius R: the bubbling layer (0.7R..R: rising and sinking bubbles),
   the calm middle layer (0.2R..0.7R), the white-gold core (0..0.2R). g.lab(k) shows the four labels; g.cells for the bubbles. */
function sSunCut(p, R = 420, o = {}) { const g = sG(p); g.sun = sSun(g, R, {sd: 31, halo: o.halo});
  const a0 = -100 * Math.PI / 180, a1 = 10 * Math.PI / 180, P = (r, a) => `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
  const id = "s25w" + (++xUid), cp = el("clipPath", {id}, xDefs()); el("path", {d: `M0 0 L${P(R + 2, a0)} A${R + 2} ${R + 2} 0 0 1 ${P(R + 2, a1)} Z`}, cp);
  const W = el("g", {"clip-path": `url(#${id})`}, g); g.W = W;
  el("circle", {r: R, fill: xGrad([[0, "#ffb703"], [1, "#f48c06"]], "radialGradient", {cx: .5, cy: .5, r: .5})}, W);                // bubbling layer
  g.cells = sG(W); seed = 9; g.cl = [];
  for (let k = 0; k < 26; k++) { const a = a0 + (a1 - a0) * (k + .5) / 26, rr = R * (.78 + .14 * (k % 2)), e = el("circle", {r: R * .07, fill: k % 2 ? "#ffd166" : "#f77f00", stroke: "#e85d04", "stroke-width": 2, opacity: .75}, g.cells);
    g.cl.push({e, a, rr, ph: rnd() * 6}); }
  el("circle", {r: R * .7, fill: xGrad([[0, "#ffe066"], [1, "#ffc300"]], "radialGradient", {cx: .5, cy: .5, r: .5}), stroke: "#e85d04", "stroke-width": 4}, W);   // calm middle layer
  el("circle", {r: R * .2, fill: xGrad([[0, "#ffffff"], [.5, "#fff3b0"], [1, "#ffe066"]], "radialGradient", {cx: .5, cy: .5, r: .5}), stroke: "#e85d04", "stroke-width": 4}, W);   // the core
  el("path", {d: `M${P(R, a0)} L0 0 L${P(R, a1)}`, fill: "none", stroke: INK, "stroke-width": 6, "stroke-linejoin": "round"}, g);
  g.labs = [["the core", .1, "#e85d04"], ["calm middle layer", .45, "#bc6c25"], ["bubbling layer", .85, "#d00000"]].map(([n, f, c]) => { const q = g19Label(g, n, c, Math.max(24, R * .075)); q.f = f; return q; });
  g.run = (t, k = 1) => { g.cl.forEach(c => { const u = Math.sin(t * 1.3 + c.ph); tf(c.e, `translate(${(c.rr + R * .05 * u) * Math.cos(c.a)} ${(c.rr + R * .05 * u) * Math.sin(c.a)})`); });
    g.labs.forEach((q, i) => { const a = -45 * Math.PI / 180, r = R * q.f; tf(q, `translate(${r * Math.cos(a) + R * (.55 - q.f * .2) + 40} ${r * Math.sin(a) - 20 + i * 20})`); op(q, clamp(k * 3 - i)); }); };
  return g; }

/* atom centres. Hydrogen: one red ball (a proton); o.you: the yellow "you" ring. A pair: one red and one blue (a step on the way). Helium: two red, two blue. */
function sBall(p, r, col) { const g = sG(p); el("circle", {r, fill: col, stroke: INK, "stroke-width": Math.max(3, r * .12)}, g); el("circle", {cx: -r * .32, cy: -r * .36, r: r * .3, fill: "#fff", opacity: .6}, g); return g; }
function sH(p, r = 40, o = {}) { const g = sG(p); if (o.you) g.you = el("circle", {r: r * 1.32, fill: "none", stroke: xYou, "stroke-width": r * .22}, g); sBall(g, r, PROT); return g; }
function sPair(p, r = 40) { const g = sG(p); tf(sBall(g, r, NEUT), `translate(${r * .62} ${r * .1})`); tf(sBall(g, r, PROT), `translate(${-r * .62} ${-r * .1})`); return g; }
function sHe(p, r = 40) { const g = sG(p); [[NEUT, .6, .55], [PROT, -.6, .5], [NEUT, -.55, -.55], [PROT, .58, -.6]].forEach(([c, x, y]) => tf(sBall(g, r, c), `translate(${x * r} ${y * r})`)); return g; }

/* a two-pan balance: "4 hydrogen" (left) and "1 helium" (right); g.tilt(deg): + lifts the right pan */
function sBalance(p, s = 1) { const g = sG(p, {transform: `scale(${s})`}), o = sG(p); o.appendChild(g);
  el("path", xA({d: "M-120 420 H120 L70 380 H-70 Z", fill: "#bc6c25"}), g); el("rect", xA({x: -16, y: 0, width: 32, height: 390, fill: "#dda15e"}), g);
  g.beam = sG(g); el("rect", xA({x: -360, y: -14, width: 720, height: 28, rx: 14, fill: "#8d99ae"}), g.beam); el("circle", xA({r: 26, fill: "#ffd60a"}), g);
  const pan = (x, lab, draw) => { const q = sG(g); el("path", {d: `M${x - 120} 230 L${x} 0 L${x + 120} 230`, fill: "none", stroke: INK, "stroke-width": 5}, q);
    el("path", xA({d: `M${x - 160} 230 Q${x} 300 ${x + 160} 230 Z`, fill: "#e9ecef"}), q); const d = sG(q, {transform: `translate(${x} 200)`}); draw(d); xT(q, x, 360, lab, 50, INK, {class: ""}); return q; };
  g.L = pan(-360, "4 hydrogen", d => [-75, -25, 25, 75].forEach(x => tf(sH(d, 24), `translate(${x} 0)`)));
  g.R = pan(360, "1 helium", d => tf(sHe(d, 26), "translate(0 -6)"));
  o.tilt = a => { tf(g.beam, `rotate(${-a})`); const r = a * Math.PI / 180; tf(g.L, `translate(${-360 * (Math.cos(r) - 1)} ${360 * Math.sin(r)})`); tf(g.R, `translate(${360 * (1 - Math.cos(r))} ${-360 * Math.sin(r)})`); };
  o.inner = g; return o; }

/* a bit of light energy: a small glowing golden star with a soft glow; o.you adds the yellow ring */
function sLight(p, r = 40, o = {}) { const g = sG(p); g.glow = sGlow(g, r * 3.2, "#ffe066", .9);
  el("path", {d: `M0 ${-r * 1.3} Q${r * .25} ${-r * .25} ${r * 1.3} 0 Q${r * .25} ${r * .25} 0 ${r * 1.3} Q${-r * .25} ${r * .25} ${-r * 1.3} 0 Q${-r * .25} ${-r * .25} 0 ${-r * 1.3} Z`, fill: "#fffbe0", stroke: "#f4a300", "stroke-width": Math.max(3, r * .1)}, g);
  if (o.you) g.you = el("circle", {r: r * 1.75, fill: "none", stroke: xYou, "stroke-width": r * .18, "stroke-dasharray": `${r * .5} ${r * .3}`}, g); return g; }

/* stars in black space (fixed, seeded) */
function sStars(p, n = 90, sd = 7) { const g = sG(p); seed = sd; for (let i = 0; i < n; i++) el("circle", {cx: -400 + rnd() * 2600, cy: -300 + rnd() * 1600, r: 1.5 + rnd() * 3.5, fill: "#fff", opacity: .4 + .5 * rnd()}, g); return g; }

/* a sky disc for the Singapore sky (small, high, soft): the Sun drawn as a friendly golden disc; nobody ever looks at it */
function sSkySun(p, r = 90) { const g = sG(p); const gl = el("circle", {r: r * 2.4, fill: xGrad([[0, "#fff3b0", .9], [.5, "#ffe066", .35], [1, "#ffe066", 0]], "radialGradient", {cx: .5, cy: .5, r: .5})}, g);
  const ry = sG(g); for (let i = 0; i < 12; i++) el("path", {d: `M${-r * .13} ${-r * 1.18} L0 ${-r * (1.5 + .22 * (i % 2))} L${r * .13} ${-r * 1.18} Z`, fill: "#fff3b0", opacity: .7, transform: `rotate(${i * 30})`}, ry);
  const d = el("circle", {r, fill: xGrad([[0, "#fffbe0"], [1, "#ffd60a"]], "radialGradient", {cx: .5, cy: .5, r: .5}), stroke: "#f4a300", "stroke-width": 5}, g);
  const sh = el("circle", {r: r * .55, cx: -r * .2, cy: -r * .2, fill: "#fff", opacity: .25}, g);
  g.anim = t => { tf(gl, `scale(${(1 + .08 * Math.sin(t * 1.9) + .03 * Math.sin(t * 3.7)).toFixed(4)})`); tf(ry, `rotate(${((t * 9) % 360).toFixed(2)}) scale(${(1 + .07 * Math.sin(t * 2.6)).toFixed(4)})`); op(sh, .18 + .14 * Math.sin(t * 2.3)); };   // 18 Dec: the Sun is never still
  g.anim(0); if (typeof KF !== "undefined") KF.add(g, g.anim); return g; }

/* an HDB slab block (front view), w wide, h tall, its base at (0, 0): corridors, windows, a void deck (pillars) at the bottom; g.win for lights */
function sHDB(p, w = 520, h = 760, o = {}) { const g = sG(p); g.win = [];
  el("rect", xA({x: -w / 2, y: -h, width: w, height: h, fill: o.col || "#fefae0", "stroke-width": 6}), g);
  el("rect", {x: -w / 2 + 3, y: -h + 3, width: w - 6, height: 26, fill: o.roof || "#e76f51"}, g);
  const fl = Math.floor((h - 160) / 58);
  for (let r = 0; r < fl; r++) { const y = -h + 50 + r * 58; el("rect", {x: -w / 2 + 10, y: y + 34, width: w - 20, height: 8, fill: "#ccd5ae"}, g);
    for (let c = 0; c < Math.floor((w - 30) / 62); c++) { const q = el("rect", {x: -w / 2 + 22 + c * 62, y, width: 40, height: 28, rx: 4, fill: "#a8dadc", stroke: INK, "stroke-width": 2}, g); g.win.push(q); } }
  el("rect", {x: -w / 2 + 3, y: -110, width: w - 6, height: 107, fill: "#e9e4d4"}, g);
  for (let x = -w / 2 + 20; x < w / 2 - 20; x += 110) el("rect", xA({x, y: -110, width: 34, height: 110, fill: "#f1e9d2", "stroke-width": 4}), g);
  g.lit = k => g.win.forEach((q, i) => set(q, "fill", ((i * 37) % 100) / 100 < k ? "#ffe066" : "#a8dadc")); return g; }

/* a rooftop solar panel (tilted, seen from the side and above), w wide; g.shine(k) */
function sPanel(p, w = 300) { const g = sG(p), h = w * .55; el("path", xA({d: `M${-w / 2} 0 L${-w / 2 + w * .12} ${-h} L${w / 2 + w * .12} ${-h} L${w / 2} 0 Z`, fill: "#1d3557", "stroke-width": 6}), g);
  for (let i = 1; i < 4; i++) el("path", {d: `M${-w / 2 + w * i / 4} 0 L${-w / 2 + w * i / 4 + w * .12} ${-h}`, stroke: "#8ecae6", "stroke-width": 3}, g);
  for (let j = 1; j < 3; j++) el("path", {d: `M${-w / 2 + w * .12 * j / 3} ${-h * j / 3} H${w / 2 + w * .12 * j / 3}`, stroke: "#8ecae6", "stroke-width": 3}, g);
  g.sh = el("path", {d: `M${-w / 2 + 10} -10 L${-w / 2 + 40} ${-h + 10} L${-w / 2 + 90} ${-h + 10} L${-w / 2 + 60} -10 Z`, fill: "#fff", opacity: 0}, g);
  el("path", xA({d: `M${-w * .3} 0 V${h * .4} M${w * .3} 0 V${h * .4}`, "stroke-width": 8}), g); g.shine = k => { op(g.sh, .6 * k); tf(g.sh, `translate(${w * .7 * k} 0)`); }; return g; }

/* a floating solar panel island seen from above: rows of dark-blue panels on white floats, w x h */
function sFloat(p, w = 260, h = 160) { const g = sG(p); el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: 12, fill: "#f1faee", "stroke-width": 4}), g);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) el("rect", {x: -w / 2 + 10 + c * (w - 20) / 6, y: -h / 2 + 10 + r * (h - 20) / 4, width: (w - 20) / 6 - 6, height: (h - 20) / 4 - 8, rx: 3, fill: "#1d3557"}, g);
  return g; }

/* Parker Solar Probe (drawn small, no logo): a flat round heat shield in front (edge-on, facing the Sun on its LEFT), the body and
   instruments behind it in its shadow, two small solar wings folded back */
function sProbe(p, s = 1) { const g = sG(p, {transform: `scale(${s})`}), o = sG(p); o.appendChild(g);
  o.shadow = el("path", {d: "M0 -150 L420 -110 L420 110 L0 150 Z", fill: "#000", opacity: .12}, g);
  el("rect", xA({x: 70, y: -55, width: 170, height: 110, rx: 10, fill: "#adb5bd"}), g); el("rect", xA({x: 240, y: -22, width: 70, height: 44, rx: 8, fill: "#6c757d", "stroke-width": 5}), g);
  el("path", xA({d: "M310 0 H380 M380 -24 V24", "stroke-width": 7}), g); el("circle", xA({cx: 150, cy: 0, r: 24, fill: "#ffd60a", "stroke-width": 5}), g);
  [-1, 1].forEach(d => el("path", xA({d: `M120 ${d * 55} L190 ${d * 120} L250 ${d * 112} L190 ${d * 55} Z`, fill: "#1d3557", "stroke-width": 5}), g));
  el("rect", xA({x: 0, y: -150, width: 44, height: 300, rx: 16, fill: "#f8f9fa", "stroke-width": 7}), g); el("rect", {x: 6, y: -140, width: 12, height: 280, rx: 6, fill: "#dee2e6"}, g);
  el("path", xA({d: "M44 -100 L80 -50 M44 100 L80 50", "stroke-width": 6}), g); return o; }

/* Aditya-L1 (drawn plain, no logo): a gold box-shaped spacecraft with one solar wing, its telescopes facing the Sun on its LEFT */
function sAditya(p, s = 1) { const g = sG(p, {transform: `scale(${s})`}), o = sG(p); o.appendChild(g);
  el("rect", xA({x: 160, y: -26, width: 320, height: 52, fill: "#1d3557"}), g); for (let i = 1; i < 5; i++) el("path", {d: `M${160 + i * 64} -26 V26`, stroke: "#8ecae6", "stroke-width": 3}, g);
  el("rect", xA({x: -90, y: -90, width: 220, height: 180, rx: 12, fill: "#e9c46a"}), g); el("path", {d: "M-90 -30 H130 M-90 30 H130", stroke: "#bc6c25", "stroke-width": 4}, g);
  el("rect", xA({x: -150, y: -60, width: 60, height: 50, rx: 8, fill: "#adb5bd", "stroke-width": 5}), g); el("rect", xA({x: -140, y: 14, width: 50, height: 40, rx: 8, fill: "#adb5bd", "stroke-width": 5}), g);
  el("path", xA({d: "M20 -90 V-140 M0 -140 H40", "stroke-width": 6}), g); return o; }

/* a satellite (plain): a box with two blue wings */
function sSat(p, s = 1) { const g = sG(p, {transform: `scale(${s})`}), o = sG(p); o.appendChild(g);
  [-1, 1].forEach(d => { el("rect", xA({x: d > 0 ? 50 : -170, y: -30, width: 120, height: 60, fill: "#1d3557", "stroke-width": 5}), g); el("path", {d: `M${d > 0 ? 90 : -130} -30 V30 M${d > 0 ? 130 : -90} -30 V30`, stroke: "#8ecae6", "stroke-width": 3}, g); });
  el("rect", xA({x: -50, y: -45, width: 100, height: 90, rx: 10, fill: "#dee2e6"}), g); el("path", xA({d: "M0 45 V75 M-20 80 Q0 60 20 80", fill: "none", "stroke-width": 5}), g); return o; }

/* binoculars (held, pointing DOWN at the ground: the lenses face down), about 200 wide */
function sBinoc(p, s = 1) { const g = sG(p, {transform: `scale(${s})`}), o = sG(p); o.appendChild(g);
  [-1, 1].forEach(d => { el("rect", xA({x: d * 52 - 40, y: -70, width: 80, height: 130, rx: 22, fill: "#2b2d42", "stroke-width": 6}), g); el("ellipse", xA({cx: d * 52, cy: 66, rx: 40, ry: 14, fill: "#8ecae6", "stroke-width": 5}), g); });
  el("rect", xA({x: -16, y: -40, width: 32, height: 50, rx: 8, fill: "#495057", "stroke-width": 5}), g); return o; }
/* 18 Dec 2026 (round 2): Basil's paws on a pair of binoculars made by sBinoc, so he holds them (they floated at his chest): on each barrel's
   outer side a palm in his skin colour, three fingers curled round its front. Drawn in the binoculars' scaled group, so they move with them. */
function sPaws(b, y = -15) { const g = b.firstChild; [-1, 1].forEach(d => { const q = sG(g, {transform: `translate(${d * 92} ${y})`});
  el("ellipse", xA({cx: d * 12, rx: 22, ry: 30, fill: "#86aaa6", "stroke-width": 5}), q);
  [-20, 0, 20].forEach(v => el("ellipse", xA({cx: -d * 18, cy: v, rx: 15, ry: 10, fill: "#86aaa6", "stroke-width": 4}), q)); }); return b; }

/* a friendly cartoon mosquito (small, no bite: a round body, big eyes, thin legs, soft wings), facing left */
function sMosq(p, s = 1) { const g = sG(p, {transform: `scale(${s})`}), o = sG(p); o.appendChild(g);
  o.wings = [-1, 1].map(d => el("ellipse", {cx: 10, cy: -40, rx: 34, ry: 16, fill: "#e0fbfc", stroke: INK, "stroke-width": 3, opacity: .85, transform: `rotate(${d * 25 - 60} 10 -20)`}, g));
  for (let i = 0; i < 3; i++) el("path", {d: `M${-10 + i * 18} 6 Q${-24 + i * 24} 40 ${-34 + i * 30} 60`, fill: "none", stroke: INK, "stroke-width": 3}, g);
  el("ellipse", xA({cx: 40, cy: 0, rx: 46, ry: 18, fill: "#6c757d", "stroke-width": 4}), g); el("circle", xA({cx: -16, cy: -4, r: 22, fill: "#8d99ae", "stroke-width": 4}), g);
  el("circle", {cx: -24, cy: -10, r: 8, fill: "#fff", stroke: INK, "stroke-width": 2}, g); el("circle", {cx: -26, cy: -10, r: 4, fill: INK}, g); return o; }

/* a plastic cup of water, wrapped in a cloth of colour col (or no cloth); its base at (0, 0) */
function sCup(p, col, s = 1) { const g = sG(p, {transform: `scale(${s})`}), o = sG(p); o.appendChild(g);
  el("path", xA({d: "M-70 -200 L-56 0 H56 L70 -200 Z", fill: "#e0fbfc", "stroke-width": 6}), g); el("path", {d: "M-66 -150 L-57 -8 H57 L66 -150 Z", fill: "#8ecae6", opacity: .8}, g);
  if (col) el("path", xA({d: "M-74 -140 L-62 -30 Q0 -14 62 -30 L74 -140 Q0 -120 -74 -140 Z", fill: col, "stroke-width": 5}), g);
  el("ellipse", xA({cx: 0, cy: -200, rx: 70, ry: 12, fill: "#bde0fe", "stroke-width": 5}), g); return o; }

/* a cap for the pupil (drawn over xKid's head; side view facing right) */
function sCap(p, col = "#e63946") { const g = sG(p); el("path", xA({d: "M-74 -432 Q-70 -500 6 -502 Q80 -500 86 -432 Z", fill: col}), g); el("path", xA({d: "M70 -440 Q130 -440 150 -424 Q120 -414 70 -418 Z", fill: col}), g); return g; }

/* a water bottle (held or standing), its base at (0, 0) */
function sBottle(p, s = 1) { const g = sG(p, {transform: `scale(${s})`}), o = sG(p); o.appendChild(g); el("rect", xA({x: -30, y: -150, width: 60, height: 150, rx: 16, fill: "#90e0ef", "stroke-width": 5}), g); el("rect", xA({x: -18, y: -180, width: 36, height: 34, rx: 8, fill: "#3a86ff", "stroke-width": 5}), g); return o; }

/* a playground: a slide and swings on a soft rubber floor (generic), its floor line y = 0 */
function sPlay(p) { const g = sG(p);
  el("path", xA({d: "M0 0 V-300 H80 V0 M0 -200 H80 M0 -100 H80", fill: "none", "stroke-width": 10, stroke: "#e63946"}), g);
  el("path", xA({d: "M80 -300 Q260 -240 360 0 L320 0 Q230 -220 80 -260 Z", fill: "#ffd166"}), g);
  el("rect", xA({x: -40, y: -320, width: 160, height: 30, rx: 10, fill: "#3a86ff"}), g);
  el("path", xA({d: "M480 0 L560 -330 L640 0 M800 0 L720 -330 L640 0 M540 -330 H760", fill: "none", "stroke-width": 10, stroke: "#2a9d8f"}), g);
  g.sw = [600, 690].map(x => { const q = sG(g, {transform: `translate(${x} -330)`}); el("path", {d: "M-20 0 V210 M20 0 V210", stroke: INK, "stroke-width": 4}, q); el("rect", xA({x: -32, y: 206, width: 64, height: 16, rx: 6, fill: "#e76f51", "stroke-width": 4}), q); return q; });
  return g; }

/* an HDB corridor ledge in the morning (the Try this set): the parapet wall top at y = 640, the corridor floor y = 900 */
function sCorridor(p) { const g = sG(p); xBg(g, xGrad([[0, "#bde0fe"], [1, "#fefae0"]]));
  [[-200, 300, 520], [1340, 420, 600]].forEach(([x, w, h]) => { const b = sHDB(g, w, h, {col: "#f1faee"}); tf(b, `translate(${x + w / 2} 640) scale(.9)`); });
  el("rect", {x: -700, y: -900, width: 3300, height: 120, fill: "#e9e4d4"}, g); el("rect", xA({x: -700, y: 640, width: 3300, height: 50, fill: "#f1e9d2"}), g);
  el("rect", {x: -700, y: 690, width: 3300, height: 210, fill: "#e9e4d4"}, g); el("rect", {x: -700, y: 900, width: 3300, height: 300, fill: "#c9c3b5"}, g);
  g.shade = el("rect", {x: -700, y: 640, width: 1100, height: 600, fill: "#1d3557", opacity: .18}, g);   // the shady end of the corridor (left)
  return g; }

/* ---- copied from ep24/kit24.js under EP25 names (nStation, nNucleus, nNeutron, nCalendar): the generic power station for last time's contrast,
   an atom centre that splits, a free neutron, a wall calendar page ---- */
// FIX 18 Dec 2026 (checker): a cooling tower (white water vapour, made by v2.js vStn), not a smoking chimney
/* 18 Dec 2026 (round 2): the cooling tower stands on the ground left of the turbine hall (it rose from behind the hall, so it looked as if
   it stood on the hall's roof); the hall is narrower, so the station is only 100 wider on the left. v2.js vStn puffs from the new top. */
function sStation(p) { const g = sG(p);
  el("path", xA({d: "M-620 0 Q-525 -290 -575 -500 H-385 Q-435 -290 -340 0 Z", fill: "#dee2e6", "stroke-width": 7}), g);
  el("ellipse", xA({cx: -480, cy: -500, rx: 95, ry: 16, fill: "#adb5bd", "stroke-width": 6}), g);
  el("path", {d: "M-588 -160 Q-552 -320 -562 -462 M-372 -160 Q-408 -320 -398 -462", fill: "none", stroke: "#fff", "stroke-width": 10, opacity: .6}, g);
  el("rect", xA({x: -320, y: -250, width: 220, height: 250, fill: "#e9ecef", "stroke-width": 7}), g); for (let i = 0; i < 3; i++) el("rect", {x: -298 + i * 64, y: -200, width: 48, height: 70, rx: 6, fill: "#a8dadc"}, g);
  xT(g, -210, -60, "turbine hall", 30, "#6c757d", {class: ""});
  el("path", xA({d: "M60 0 V-330 A200 200 0 0 1 460 -330 V0 Z", fill: "#f1faee", "stroke-width": 8}), g); el("path", {d: "M60 -330 A200 200 0 0 1 460 -330", fill: "none", stroke: "#ced4da", "stroke-width": 22}, g);
  el("path", {d: "M100 -330 V-20 M420 -330 V-20", stroke: "#dee2e6", "stroke-width": 8}, g); xT(g, 260, -60, "reactor", 30, "#6c757d", {class: ""});
  el("path", xA({d: "M-100 -110 H60", fill: "none", stroke: "#adb5bd", "stroke-width": 26}), g);
  return g; }
function sNucleus(p, r = 80, sd = 3, n) { const g = sG(p); seed = sd; n = n || Math.max(7, Math.round(r * r / 220)); const b = r / Math.sqrt(n) * .95;
  const P = []; for (let i = 0; i < n; i++) { const a = i * 2.39996, rr = (r - b) * Math.sqrt((i + .5) / n); P.push([Math.cos(a) * rr, Math.sin(a) * rr, rnd()]); }
  P.sort((a, b2) => a[1] - b2[1]).forEach(([x, y, q], i) => { el("circle", {cx: x, cy: y, r: b * 1.12, fill: q < .5 ? "#e63946" : "#3a86ff", stroke: INK, "stroke-width": Math.max(2, b * .14)}, g);
    el("circle", {cx: x - b * .35, cy: y - b * .38, r: b * .3, fill: "#fff", opacity: .45}, g); });
  return g; }
function sNeutron(p, r = 18) { const g = sG(p); el("circle", {r, fill: "#adb5bd", stroke: INK, "stroke-width": Math.max(3, r * .2)}, g); el("circle", {cx: -r * .35, cy: -r * .38, r: r * .32, fill: "#fff", opacity: .7}, g); return g; }
function sCalendar(p) { const g = sG(p); el("rect", xA({x: -170, y: -200, width: 340, height: 400, rx: 20, fill: "#fff", "stroke-width": 8}), g);
  el("rect", xA({x: -170, y: -200, width: 340, height: 110, rx: 20, fill: "#e63946", "stroke-width": 8}), g); [-90, 90].forEach(x => el("rect", xA({x: x - 10, y: -226, width: 20, height: 56, rx: 10, fill: "#adb5bd", "stroke-width": 4}), g));
  g.t = xT(g, 0, -125, "YEAR 1", 62, "#fff"); for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) el("rect", {x: -140 + c * 48, y: -60 + r * 62, width: 36, height: 40, rx: 6, fill: "#e9ecef"}, g);
  g.set = s => { g.t.textContent = s; }; return g; }


// where each scene sits in a Short (1080 x 1920): the scene point (cx, cy) goes to the box centre at scale k (as EP24's kit24.js)
Object.assign(xFIT, {povDive: [810, 470, .95], povCore: [810, 470, .95], povFuse: [810, 480, .95], povSpace: [810, 470, .8], eyes: [810, 560, .85],
  worldUS: [600, 480, .88], watchS: [810, 560, .9], subx: [810, 330, .74], mwFuse: [810, 440, .85], mwMass: [810, 440, .85]});

/* the Aedes mosquito drawn as in EP26 (ep26/kit26.js q9Moz, copied: the episodes are built separately). sMosq keeps its old call
   (p, s) and its .wings (here the flight blur), so the think scene shows the same black-and-white striped Aedes as the next episode. */
const q9A = (a, b) => Object.assign({stroke: INK, "stroke-width": 6, "stroke-linejoin": "round", "stroke-linecap": "round"}, a, b || {});
const Q9K = "#17171f";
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
function sMosq(p, s = 1) { const o = sG(p), M = q9Moz(sG(o, {transform: `scale(${-.42 * s} ${.42 * s})`}), {female: true}); M.fly(1); o.wings = [M.wf]; return o; }
