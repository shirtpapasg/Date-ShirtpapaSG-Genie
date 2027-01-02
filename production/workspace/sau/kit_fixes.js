/* sau/kit_fixes.js: the shared kit fixes for every "TheOneApp, Explored" episode (EP19-EP29 and their Shorts), 12 Dec 2026.
   The episodes' kits (lib2N.js / kit2N.js / draw28.js) are copies of EP19's lib19.js; this ONE module repairs their shared faults once
   (teacher's audit: lilac faces, missing legs, strip arms, moonwalkers, the 4 °C thermometer, US maps without the Great Lakes, plain
   Earth / Sun discs, frozen Christmas decorations, arrows without heads).

   Load it in each <ep>/build.sh LIBS after lib*.js, buddy_motion.js, kit*.js (and draw28.js), BEFORE scenes.js. Everything is a pure
   function of t (any frame, any order), uses its own random numbers (the episodes' global `seed` / rnd() sequence is left exactly as it
   was), and keeps the old call signatures: a caller that passes no new option gets the old picture, repaired.

   OVERRIDES (same names, same calls)
     g19Person(p, o)   hands (mitten in the skin tone) on both arms, a back arm, two jointed legs with shoes (apart when standing),
                       knee bend and a planted foot when walking. NEW: o.vx / o.face (+1 right, -1 left), o.scarf (a headscarf that
                       frames the face), g.face(dir), g.go(x, y, {vx, dir, s, walk}) (position + facing + phase = distance / stride),
                       g.stride. g.walk(ph) as before, but when the caller moves the figure (its own translate x changes and ph
                       changes) the step comes from the distance walked (feet do not slide) and the figure turns to face its way.
     g19Thermo(p, h, o) the same tube; ticks now sit on real values (every o.step, default 10 °C). NEW: o.min / o.max (default -40 / 40,
                       as before: zoom in, e.g. {min: -10, max: 20}, to make 4 °C stand clearly above 0 °C), o.zero: false (no "0 °C"
                       label), o.marks: [4, [0, "0 °C"]] labelled ticks on the left, o.readout: true (a value badge that follows the
                       column), g.mark(v, text) (a pointer badge at any value; g.mark(null) hides it), g.Y(v).
     g19Map(p, M, o)   every US map (M with states/usa and the standard projections k 38 or k 24) gets the Great Lakes as water
                       (Natural Earth 1:10m lakes, from ep27erp/geo27erp.js). o.lakes: false turns them off, o.lakeCol sets the colour.
     g19Globe(p, R, o)  plus a polar ice layer (Arctic sea ice, Greenland, Antarctica), drifting cloud bands, the Great Lakes (R >= 150),
                       an atmosphere rim. NEW: o.sun: [lon, lat] (the sub-solar point: a day/night terminator fixed to the Earth's
                       geography) or o.sunAng: deg (+ o.sunZ) (a terminator fixed on screen: 0 = Sun to the right, 180 = to the left),
                       g.sun(...) / g.sunAt(ang, z) to change it, o.spin: deg/s with o.lon0 / o.lat0 (slow spin, do not also call
                       g.view each frame), o.clouds: false, o.ice: false.
     guarded episode fixes (applied only while the episode's code is still the old version):
       oScarf (EP28)   the scarf no longer covers the face (it was the lilac / purple faces): g19Person with o.scarf.
       dBaubles (EP28) the baubles swing on their hooks and glint after their pop (same g.pop).
       dFir (EP28)     NEW o.star, o.deco, o.gifts; with o.snow the snow sparkles.
       kXTree (EP27)   chasing lights, swinging baubles, a pulsing star (same shape, same baubles, same rnd() use).
     any path with marker-end="" (or pointing at a marker that does not exist) gets an arrowhead in its own colour.

   NEW HELPERS
     g19Lanes(people, {y0, gap})   own depth lane per walker (q.laneY), drawn back to front: walkers never pass through each other.
     g19ArrowHead(col, size) -> "url(#..)"; g19Head(path, {col, size}); g19Arrow(p, x1, y1, x2, y2, {col, w, dash, bend}) (g.set(...)).
     g19Sun(p, R, o)    textured Sun: corona streamers, glow, limb darkening, shimmering granulation, sunspots (o.spots), prominences
                        (o.prom), o.ink outline. Animates by itself; g.run(t) too.
     g19Moon(p, R, o)   cratered Moon with maria and Tycho's rays; o.phase 0 new .. 1 full, o.lit = screen angle of the lit side
                        (0 right, 90 down: Singapore's "boat" crescent), earthshine on the dark side; g.set(phase, lit).
     g19Bauble(p, r, col), g19Baubles(p, pts, o) (g.pop(t, a, gap)), g19Lights(p, pts, n, o) (chasing: glow = .5 + .5 sin(4t - .8i);
     g.glow(k)), g19XStar(p, r, col) (pulse 1 + .06 sin 3t, halo), g19Tinsel(p, pts, o), g19Gift(p, w, h, col, o),
     g19Fir(p, h, o)    a snowy decorated evergreen fir (o.snow, o.deco, o.star, o.gifts, o.lights, o.baubles); g.top, g.star.
   Every animated helper registers with KF (the frame hook wraps window.render) and moves on its own while its scene is shown. */

const KF = {t: 0, items: [], heads: {}};
(function () { let R; const wrap = f => function (t) { KF.t = t; const r = f.apply(this, arguments); KF.tick(t); return r; };
  try { Object.defineProperty(window, "render", {configurable: true, enumerable: true, get() { return R; }, set(f) { R = typeof f === "function" ? wrap(f) : f; }}); } catch (e) { } })();
KF.add = (g, fn) => { g.kfRun = fn; KF.items.push(g); return g; };
KF.shown = g => { if (!g.isConnected) return false; if (!g.kfScene) { let e = g; while (e.parentNode && e.parentNode.id !== "scenes" && e.parentNode.nodeType === 1) e = e.parentNode; g.kfScene = e; }
  const o = g.kfScene.getAttribute && g.kfScene.getAttribute("opacity"); return o === null || o === undefined || +o > 0; };
KF.tick = t => { if (!KF.fixed) { KF.fixed = 1; KF.fixArrows(); }
  for (const g of KF.items) { if (!KF.shown(g)) continue; try { g.kfRun(t); } catch (e) { if (!KF.err) { KF.err = 1; console.error("kit_fixes", e); } } } };
// own random numbers (never the episodes' seed / rnd)
KF.rng = s => { let v = (s * 16807 + 11) % 2147483647 || 1; return () => (v = (v * 16807) % 2147483647) / 2147483647; };
KF.hex6 = c => typeof c === "string" && /^#[0-9a-f]{6}$/i.test(c);
KF.shade = (c, to, k) => KF.hex6(c) ? mix(c, to, k) : c;
KF.D = Math.PI / 180;

/* ====================================================================================================== arrowheads */
function g19ArrowHead(col = INK, size = 36) { const key = col + "|" + Math.round(size); if (KF.heads[key]) return KF.heads[key];
  const id = "kfah" + (++xUid), m = el("marker", {id, viewBox: "0 0 10 10", refX: 4, refY: 5, markerWidth: size, markerHeight: size, markerUnits: "userSpaceOnUse", orient: "auto-start-reverse"}, xDefs());
  el("path", {d: "M0 0.6 L10 5 L0 9.4 L2.6 5 Z", fill: col, stroke: INK, "stroke-width": .7, "stroke-linejoin": "round"}, m); return (KF.heads[key] = `url(#${id})`); }
function g19Head(path, o = {}) { const col = o.col || path.getAttribute("stroke") || INK, w = +(path.getAttribute("stroke-width") || 6);
  set(path, "marker-end", g19ArrowHead(col === "none" ? INK : col, o.size || Math.max(26, w * 3.2))); return path; }
function g19Arrow(p, x1, y1, x2, y2, o = {}) { const g = el("path", {fill: "none", stroke: o.col || INK, "stroke-width": o.w || 10, "stroke-linecap": "round"}, p);
  if (o.dash) set(g, "stroke-dasharray", o.dash); g19Head(g, {col: o.col || INK, size: o.size});
  g.set = (a, b, c, d) => { const mx = (a + c) / 2 - (d - b) * (o.bend || 0), my = (b + d) / 2 + (c - a) * (o.bend || 0); set(g, "d", o.bend ? `M${a} ${b} Q${mx} ${my} ${c} ${d}` : `M${a} ${b} L${c} ${d}`); };
  g.set(x1, y1, x2, y2); return g; }
KF.fixArrows = () => document.querySelectorAll("[marker-end]").forEach(e => { const v = e.getAttribute("marker-end"), m = /url\(#([^)]+)\)/.exec(v || "");
  if (!v || (m && !document.getElementById(m[1]))) g19Head(e); });

/* ====================================================================================================== people */
KF.g19Person0 = g19Person;
g19Person = function (p, o = {}) {
  const g = el("g", {}, p), s = (o.h || 300) / 300, SK = o.skin || "#e0ac69", C = o.col || "#4361ee", L = o.legs || "#1d3557", SH = o.shoe || "#3d2b1f";
  g.fl = el("g", {}, g); const i = el("g", {transform: `scale(${s})`}, g.fl); g.i = i; g.s = s; g.stride = 136 * s;
  const arm = (back) => { const a = el("g", {transform: "translate(0 -210)"}, i), sl = back ? KF.shade(C, "#000000", .18) : C;
    el("rect", xA({x: -11, y: 28, width: 22, height: 64, rx: 11, fill: SK, "stroke-width": 5}), a);
    el("ellipse", xA({cx: 1, cy: 100, rx: 14, ry: 16, fill: SK, "stroke-width": 4.5}), a); el("ellipse", xA({cx: 12, cy: 93, rx: 6, ry: 8, fill: SK, "stroke-width": 3.5}), a);
    el("rect", xA({x: -15, y: -6, width: 30, height: 46, rx: 14, fill: sl, "stroke-width": 5}), a); return a; };
  const leg = (x, col) => { const lg = el("g", {}, i), off = el("g", {transform: `translate(${x} 0)`}, lg);
    el("rect", xA({x: -15, y: -112, width: 30, height: 64, rx: 14, fill: col, "stroke-width": 5}), off);
    lg.knee = el("g", {transform: "translate(0 -56)"}, off);
    el("rect", xA({x: -13, y: -6, width: 26, height: 50, rx: 12, fill: col, "stroke-width": 5}), lg.knee);
    lg.foot = el("g", {transform: "translate(0 44)"}, lg.knee);   // the ankle: the shoe stays flat on the ground
    el("path", xA({d: "M-15 -8 Q-18 12 -6 12 H30 Q42 12 37 1 Q31 -8 12 -10 Z", fill: SH, "stroke-width": 4.5}), lg.foot); return lg; };
  g.armB = arm(true); g.legB = leg(-8, KF.shade(L, "#000000", .2)); g.legF = leg(8, L);
  el("rect", xA({x: -40, y: -230, width: 80, height: 130, rx: 30, fill: C, "stroke-width": 5}), i);
  g.arm = arm(false);
  const sc = o.scarf; if (sc) el("path", xA({d: "M-58 -284 Q-62 -348 4 -344 Q58 -344 62 -300 Q64 -262 50 -238 Q34 -206 -10 -204 Q-50 -206 -60 -236 Q-66 -258 -58 -284 Z", fill: sc, "stroke-width": 5}), i);
  el("circle", xA({cy: -280, r: 48, fill: SK, "stroke-width": 5}), i);
  if (sc) { el("path", xA({d: "M34 -330 Q-6 -350 -46 -312 Q-60 -280 -52 -246 Q-40 -214 0 -212 L40 -214 Q56 -220 58 -236 Q30 -236 12 -248 Q2 -266 4 -290 Q8 -318 34 -330 Z", fill: sc, "stroke-width": 5}), i);
    el("path", {d: "M-30 -318 Q-44 -280 -34 -240", stroke: KF.shade(sc, "#000000", .25), "stroke-width": 4, fill: "none", "stroke-linecap": "round"}, i); }
  else { if (o.hair !== false) el("path", xA({d: "M-48 -284 Q-50 -340 0 -332 Q50 -340 48 -290 Q30 -312 0 -310 Q-30 -312 -48 -284 Z", fill: o.hairCol || "#2b2118", "stroke-width": 5}), i); }
  el("circle", {cx: 20, cy: -284, r: 6, fill: INK}, i); el("path", {d: "M14 -258 Q24 -250 34 -258", stroke: INK, "stroke-width": 4, fill: "none", "stroke-linecap": "round"}, i);
  g.kfIn = 1; g.kfFace = o.face || (o.vx ? Math.sign(o.vx) : 0);
  // the pose: phase ph (radians), inner flip; stance foot kept on the ground
  g.kfPose = (ph, inner) => { const sn = Math.sin(ph), cs = Math.cos(ph), A = 18 * sn;
    tf(g.legF, `rotate(${A} 0 -110)`); tf(g.legB, `rotate(${-A} 0 -110)`);
    const kF = 30 * Math.max(0, -cs) * Math.abs(sn) ** .5, kB = 30 * Math.max(0, cs) * Math.abs(sn) ** .5;
    tf(g.legF.knee, `translate(0 -56) rotate(${kF})`); tf(g.legB.knee, `translate(0 -56) rotate(${kB})`);
    tf(g.legF.foot, `translate(0 44) rotate(${-(A + kF) * .85})`); tf(g.legB.foot, `translate(0 44) rotate(${-(-A + kB) * .85})`);
    tf(g.arm, `translate(0 -210) rotate(${-14 * sn})`); tf(g.armB, `translate(0 -210) rotate(${14 * sn})`);
    const drop = 110 * (1 - Math.cos(A * KF.D)) * s; tf(g.fl, `translate(0 ${drop.toFixed(2)}) scale(${inner} 1)`); };
  const parse = () => { const tr = g.getAttribute("transform") || "", m = /translate\(\s*(-?[\d.e+-]+)(?:[\s,]+(-?[\d.e+-]+))?/.exec(tr), k = /scale\(\s*(-?[\d.e+-]+)/.exec(tr);
    return m ? [+m[1], k ? +k[1] : 1] : null; };
  g.face = dir => { g.kfFace = Math.sign(dir) || 1; const q = parse(), sx = q && q[1] < 0 ? -1 : 1; g.kfIn = g.kfFace * sx; g.kfPose(g.kfPh || 0, g.kfIn); return g; };
  g.walk = ph => { const q = parse(); let inner = g.kfIn;
    if (q && o.auto !== false) { const [x, k] = q, sx = k < 0 ? -1 : 1;
      if (g.kfX0 === undefined) { g.kfX0 = x; g.kfXp = x; g.kfPp = ph; }
      const dx = x - g.kfXp, dph = ph !== g.kfPp; g.kfXp = x; g.kfPp = ph;
      if (dph && Math.abs(x - g.kfX0) > .5) { if (Math.abs(dx) > .05 && Math.abs(dx) < 200) g.kfDir = Math.sign(dx);
        const dir = g.kfFace || g.kfDir || sx; inner = dir * sx; ph = 2 * Math.PI * x * dir / (g.stride * Math.abs(k || 1)); }
      else if (g.kfFace) inner = g.kfFace * sx; }
    g.kfIn = inner; g.kfPh = ph; g.kfPose(ph, inner); };
  g.go = (x, y, q = {}) => { const k = q.s || 1, dir = q.dir || (q.vx ? Math.sign(q.vx) : 0) || g.kfFace || 1; g.kfFace = dir;
    tf(g, `translate(${x} ${y})` + (k !== 1 ? ` scale(${k})` : "")); g.kfIn = dir; g.kfPh = q.walk === false ? 0 : 2 * Math.PI * x * dir / (g.stride * k) + (q.ph || 0);
    g.kfPose(g.kfPh, dir); return g; };
  g.kfPose(0, 1); if (g.kfFace) { g.kfIn = g.kfFace; g.kfPose(0, g.kfIn); } return g; };
// walkers on their own depth lanes (y0, y0 + gap, ...), drawn back to front in their place among the scene's other drawings
function g19Lanes(people, o = {}) { const y0 = o.y0 === undefined ? 870 : o.y0, gap = o.gap === undefined ? 22 : o.gap;
  people.forEach((q, i) => { q.laneY = y0 + (o.order ? o.order[i] : i) * gap; q.laneS = 1 + (q.laneY - y0) * (o.depth || 0); });
  const par = people[0] && people[0].parentNode; if (!par) return people; const kids = [...par.childNodes], mine = people.filter(q => q.parentNode === par);
  const ref = kids[Math.max(...mine.map(q => kids.indexOf(q))) + 1] || null;
  mine.slice().sort((a, b) => a.laneY - b.laneY).forEach(q => par.insertBefore(q, ref)); return people; }
// EP28: the scarf was drawn over the whole face (lilac / purple faces); now a headscarf framing the face (guarded: old code only)
if (typeof oScarf === "function" && /M-54 -270 Q-58 -340/.test(String(oScarf))) oScarf = function (p, o = {}) { return g19Person(p, Object.assign({hair: false}, o, {scarf: o.scarf || "#8e7dbe"})); };

/* ====================================================================================================== thermometer */
KF.g19Thermo0 = g19Thermo;
g19Thermo = function (p, h = 360, o = {}) { const g = el("g", {}, p), mn = o.min === undefined ? -40 : o.min, mx = o.max === undefined ? 40 : o.max;
  const yb = -h * .05, yt = -h * .95; g.Y = v => yb + (v - mn) / (mx - mn) * (yt - yb);
  el("rect", xA({x: -26, y: -h, width: 52, height: h, rx: 26, fill: "#fff"}), g); el("circle", xA({cy: 18, r: 44, fill: "#e63946"}), g);
  g.col = el("rect", {x: -12, y: -h * .5, width: 24, height: h * .5 + 10, rx: 12, fill: "#e63946"}, g);
  const st = o.step || 10; for (let v = Math.ceil(mn / st) * st; v <= mx + 1e-9; v += st) { const y = g.Y(v); if (y < -h + 10 || y > -8) continue;
    if (v === 0 && mn < 0) { el("path", {d: `M26 ${y} H62`, stroke: INK, "stroke-width": 6}, g); if (o.zero !== false) xT(g, 120, y + 14, "0 °C", o.fs || 40, INK); }
    else el("path", {d: `M10 ${y} H26`, stroke: INK, "stroke-width": 3}, g); }
  (o.marks || []).forEach(m => { const [v, text] = Array.isArray(m) ? m : [m, m + " °C"], y = g.Y(v); el("path", {d: `M-26 ${y} H-58`, stroke: INK, "stroke-width": 5}, g);
    xT(g, -66, y + 13, text, o.fs || 38, INK, {"text-anchor": "end", class: ""}); });
  g.mk = el("g", {opacity: 0}, g); el("path", xA({d: "M-30 0 L-52 -16 L-52 16 Z", fill: o.markCol || "#ffd166", "stroke-width": 4}), g.mk);
  g.mkR = el("rect", xA({x: -200, y: -30, width: 150, height: 60, rx: 30, fill: o.markCol || "#ffd166", "stroke-width": 4}), g.mk);
  g.mkT = tx(g.mk, {x: -125, y: 13, "text-anchor": "middle", "font-size": 36, "font-weight": 700, fill: INK}, "");
  g.mark = (v, text) => { if (v === null || v === undefined) { op(g.mk, 0); return; } const s2 = text === undefined ? `${Math.round(v * 10) / 10} °C` : text, w = s2.length * 21 + 40;
    g.mkT.textContent = s2; set(g.mkR, "x", -52 - w); set(g.mkR, "width", w); set(g.mkT, "x", -52 - w / 2); tf(g.mk, `translate(0 ${clamp(g.Y(v), -h + 14, -6)})`); op(g.mk, 1); };
  g.at = v => { const top = clamp(g.Y(v), -h + 12, 6); set(g.col, "y", top); set(g.col, "height", 10 - top); set(g.col, "fill", v < 0 ? "#4361ee" : "#e63946"); g.v = v; if (o.readout) g.mark(v); };
  g.at(20); return g; };

/* ====================================================================================================== maps: the Great Lakes */
// Natural Earth 1:10m lakes (Superior, Michigan, Huron + Georgian Bay, Erie, Ontario; islands as holes), lon/lat, read back from
// ep27erp/geo27erp.js (US.lakes) and simplified to 0.03 degrees
KF.LAKES = [[-83.08,42.31,-83.12,42.09,-82.92,41.99,-82.62,42.04,-82.51,41.91,-82.49,42.03,-82.39,42.13,-82.06,42.26,-81.92,42.26,-81.85,42.33,-81.87,42.29,-81.81,42.38,-81.36,42.65,-80.93,42.67,-80.51,42.57,-80.09,42.55,-80.44,42.6,-80.23,42.78,-79.74,42.86,-79.11,42.85,-78.96,42.89,-78.91,42.93,-79.02,42.99,-79.05,43.07,-78.91,43.08,-78.89,43.03,-78.94,42.98,-78.88,42.87,-78.88,42.78,-79.23,42.56,-79.75,42.27,-80.37,42.02,-81.35,41.73,-81.67,41.52,-82,41.51,-82.5,41.39,-82.66,41.48,-82.63,41.44,-82.79,41.48,-82.93,41.43,-83.06,41.46,-82.7,41.52,-82.82,41.57,-82.97,41.54,-83.29,41.7,-83.46,41.72,-83.37,41.88,-83.2,42.04,-83.08,42.31],[-76.09,43.97,-76.21,43.87,-76.28,43.88,-76.22,43.75,-76.25,43.54,-76.4,43.54,-76.71,43.34,-76.93,43.3,-76.94,43.26,-77.37,43.3,-77.54,43.26,-77.75,43.34,-78.38,43.4,-79.35,43.19,-79.69,43.24,-79.77,43.33,-79.57,43.58,-79.12,43.81,-77.69,44.04,-77.58,44.01,-77.49,43.95,-77.21,43.94,-77.24,43.88,-77.12,43.87,-76.87,43.94,-77.03,43.94,-76.85,44.11,-77.12,44.04,-77.07,44.18,-77.55,44.09,-77.51,44.13,-77.04,44.22,-77.04,44.17,-76.92,44.2,-77.07,44.09,-76.97,44.08,-76.74,44.2,-76.01,44.37,-75.79,44.5,-75.77,44.45,-76.36,44.13,-76.31,44.06,-76.16,44.08,-76.14,44.03,-76.2,44,-76.1,44.01],[-84.49,46.47,-84.53,46.43,-84.69,46.49,-84.82,46.46,-85.04,46.51,-84.98,46.76,-85.12,46.78,-85.48,46.69,-86.14,46.69,-86.66,46.44,-86.74,46.49,-86.86,46.46,-86.99,46.55,-87.35,46.52,-87.61,46.81,-87.8,46.9,-88.12,46.93,-88.3,46.83,-88.14,46.97,-88.39,46.87,-88.49,46.78,-88.44,46.98,-88.54,47.13,-88.64,47.15,-88.63,47.21,-88.68,47.23,-88.95,47.03,-89.11,47.01,-89.31,46.89,-89.8,46.83,-90.02,46.7,-90.43,46.58,-90.74,46.69,-90.75,46.65,-90.96,46.61,-90.76,46.9,-90.88,46.97,-91.4,46.79,-91.79,46.71,-92.03,46.71,-92.12,46.77,-92.05,46.83,-91.51,47.12,-91.01,47.49,-90.53,47.71,-90.09,47.81,-89.59,47.99,-89.33,48.12,-89.22,48.33,-89.19,48.47,-88.76,48.58,-88.93,48.34,-88.75,48.37,-88.63,48.61,-88.54,48.66,-88.49,48.84,-88.37,48.84,-88.32,48.77,-88.54,48.56,-88.57,48.46,-88.52,48.44,-88.34,48.64,-88.2,48.61,-88.12,48.69,-88.11,48.79,-88.26,48.89,-88.27,48.99,-88.05,49.03,-87.92,48.95,-87.24,48.77,-86.99,48.81,-86.87,48.76,-86.72,48.82,-86.64,48.79,-86.63,48.75,-86.46,48.77,-86.31,48.66,-86.08,48.16,-85.87,47.99,-85.53,47.93,-84.93,47.97,-84.84,47.93,-84.93,47.86,-85.02,47.61,-84.73,47.44,-84.6,47.32,-84.59,47.28,-84.79,47.01,-84.61,46.91,-84.57,46.95,-84.44,46.94,-84.36,46.88,-84.54,46.83,-84.55,46.7,-84.46,46.75,-84.42,46.71,-84.59,46.56,-84.51,46.48],[-85.61,47.74,-85.69,47.8,-85.86,47.8,-85.94,47.73,-85.66,47.74],[-87.72,47.42,-87.8,47.48,-88.05,47.48,-88.4,47.39,-88.62,47.2,-88.62,47.15,-88.44,47.12,-88.41,47.19,-88.43,47.1,-88.48,47.08,-88.42,46.99,-88.2,47.22,-87.95,47.36,-88,47.38,-87.74,47.42],[-88.64,48.03,-88.46,48.17,-88.98,48.02,-89.22,47.92,-89.15,47.92,-89.2,47.89,-89.18,47.84,-88.92,47.9,-89,47.9,-88.95,47.93,-88.64,48.03],[-88.09,48.83,-88.07,48.71,-87.82,48.76,-87.77,48.84,-87.97,48.87,-88.09,48.83],[-84.77,45.8,-84.95,45.77,-84.94,45.73,-85.1,45.6,-85.07,45.47,-84.93,45.43,-85.39,45.27,-85.39,45.01,-85.53,44.77,-85.49,44.99,-85.61,44.79,-85.65,44.83,-85.6,45.12,-85.54,45.2,-85.6,45.19,-85.82,44.97,-85.95,44.98,-85.99,44.92,-86.06,44.92,-86.11,44.74,-86.27,44.69,-86.23,44.58,-86.27,44.37,-86.52,44.04,-86.45,43.96,-86.44,43.82,-86.54,43.63,-86.36,43.26,-86.26,43.27,-86.3,43.23,-86.22,42.96,-86.22,42.71,-86.3,42.4,-86.66,41.88,-87.2,41.63,-87.39,41.64,-87.49,41.7,-87.82,42.28,-87.77,42.77,-87.89,43.04,-87.88,43.18,-87.91,43.27,-87.7,43.71,-87.72,43.93,-87.64,44.1,-87.5,44.22,-87.55,44.32,-87.47,44.57,-87.33,44.78,-87.42,44.87,-87.62,44.84,-87.75,44.68,-87.94,44.54,-88.04,44.58,-87.85,44.92,-87.64,45.01,-87.61,45.15,-87.11,45.69,-87,45.91,-86.99,45.72,-86.86,45.73,-86.78,45.87,-86.54,45.87,-86.71,45.68,-86.64,45.62,-86.51,45.76,-86.38,45.81,-86.25,45.96,-86.08,45.97,-85.92,45.93,-85.9,45.98,-85.66,45.98,-85.54,46.1,-85.34,46.11,-85.02,46.03,-84.77,45.8],[-86.99,45.22,-86.99,45.27,-87.05,45.29,-87.22,45.17,-87.41,44.92,-87.37,44.84,-87.3,44.82,-87.07,45.11,-87.04,45.22],[-85.49,45.63,-85.49,45.77,-85.56,45.74,-85.6,45.6,-85.49,45.63],[-79.67,44.77,-79.87,44.77,-79.94,44.82,-79.92,44.85,-79.99,44.87,-80.09,44.83,-80.11,44.77,-80.01,44.71,-80.01,44.55,-80.11,44.48,-80.56,44.61,-80.64,44.72,-80.76,44.72,-80.94,44.59,-80.9,44.79,-80.98,44.82,-81.12,44.76,-80.96,44.96,-81.15,44.92,-81.11,44.95,-81.26,45,-81.33,45.17,-81.29,45.22,-81.7,45.26,-81.72,45.22,-81.61,45.19,-81.43,44.99,-81.38,45.01,-81.36,44.89,-81.29,44.82,-81.28,44.61,-81.4,44.46,-81.59,44.34,-81.62,44.22,-81.72,44.12,-81.7,43.52,-81.73,43.38,-82.09,43.12,-82.38,43.02,-82.46,43.08,-82.53,43.28,-82.64,43.81,-82.69,43.92,-82.81,44.03,-83.02,44.06,-83.41,43.92,-83.35,43.91,-83.48,43.72,-83.52,43.73,-83.68,43.61,-83.93,43.7,-83.95,43.76,-83.89,43.96,-83.61,44.06,-83.55,44.23,-83.33,44.37,-83.3,44.81,-83.45,45.02,-83.38,45.08,-83.27,45.04,-83.41,45.24,-83.38,45.28,-83.94,45.5,-84.09,45.51,-84.22,45.64,-84.46,45.67,-84.75,45.81,-84.78,45.86,-84.71,45.87,-84.73,45.97,-84.68,46.04,-84.58,46.05,-84.47,45.98,-83.92,45.98,-83.89,46.01,-84,46.05,-84.08,46.16,-84.26,46.21,-84.2,46.25,-84.22,46.36,-82.98,46.18,-82.63,46.22,-82.67,46.19,-82.34,46.19,-82.32,46.16,-82.15,46.13,-81.72,46.11,-81.78,46.03,-81.65,46.12,-81.54,46.1,-81.67,46.03,-81.5,46.05,-81.61,46.03,-81.57,46.01,-81.68,45.95,-81.49,46.02,-81.26,45.97,-81.18,46.02,-81.16,45.94,-80.81,45.96,-80.74,45.92,-80.57,45.65,-80.4,45.59,-80.35,45.39,-80.34,45.44,-80.29,45.36,-80.17,45.34,-80.19,45.38,-80.08,45.41,-80.03,45.33,-80.12,45.25,-80.11,45.2,-80.06,45.22,-80,45.14,-80.07,45.13,-80.06,45.08,-79.93,45.02,-79.93,44.96,-79.83,44.94,-79.78,44.82,-79.69,44.89,-79.73,44.8,-79.67,44.77],[-81.59,45.79,-81.71,45.8,-81.66,45.89,-81.75,45.85,-81.79,45.74,-81.83,45.77,-81.82,45.86,-81.95,45.99,-82.09,45.94,-82.14,45.86,-82.3,45.97,-82.51,45.95,-82.59,45.9,-82.51,45.85,-82.52,45.81,-82.67,45.87,-82.74,45.84,-82.84,45.92,-82.82,45.97,-83.1,45.93,-83.19,45.97,-83.22,45.89,-82.67,45.79,-82.03,45.57,-81.8,45.7,-81.81,45.64,-81.99,45.56,-81.89,45.53,-81.84,45.53,-81.59,45.79],[-84.37,45.77,-84.4,45.81,-84.58,45.81,-84.47,45.74,-84.37,45.77],[-83.27,45.94,-83.35,46,-83.49,45.91,-83.34,45.87,-83.28,45.91],[-83.89,46.11,-83.78,46.22,-84.03,46.29,-84.08,46.31,-84.08,46.22,-83.95,46.09,-83.9,46.09],[-83.52,45.94,-83.48,45.99,-83.62,46.11,-83.69,46.11,-83.68,46.06,-83.79,46,-83.89,45.99,-83.8,45.94,-83.56,45.93]];
KF.flat = (lon0, lat0, K, kx, X0 = 810, Y0 = 480) => (lon, lat) => [X0 + (lon - lon0) * K * kx, Y0 - (lat - lat0) * K];
KF.usProj = M => { if (!M || typeof M !== "object" || !(M.states || M.usa)) return null;
  if (M.k === 38) return KF.flat(-96.0, 37.6, 38, Math.cos(37 * KF.D)); if (M.k === 24) return KF.flat(-133.0, 32.0, 24, Math.cos(32 * KF.D)); return null; };
KF.lakesD = P => KF.LAKES.map(r => { let d = ""; for (let j = 0; j < r.length; j += 2) { const q = P(r[j], r[j + 1]); d += (j ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); } return d + "Z"; }).join("");
KF.water = sea => { if (KF.hex6(sea)) { const [r, , b] = hex(sea); if (b > r + 30) return sea; } return "#48cae4"; };
KF.g19Map0 = g19Map;
g19Map = function (p, M, o = {}) { const g = KF.g19Map0(p, M, o), P = KF.usProj(M);
  if (P && o.lakes !== false) g.lakes = el("path", {d: KF.lakesD(P), fill: o.lakeCol || KF.water(o.sea), stroke: INK, "stroke-width": o.lakeW || 2.5, "stroke-linejoin": "round", "fill-rule": "evenodd"}, g);
  return g; };

/* ====================================================================================================== the globe */
KF.GLOBE = () => { for (const G of [typeof GEO28 !== "undefined" && GEO28, typeof GEO19 !== "undefined" && GEO19, typeof GEO20 !== "undefined" && GEO20, typeof GEO21 !== "undefined" && GEO21,
  typeof GEO22 !== "undefined" && GEO22, typeof GEO23 !== "undefined" && GEO23, typeof GEO24 !== "undefined" && GEO24, typeof GEO25 !== "undefined" && GEO25,
  typeof GEO26 !== "undefined" && GEO26, typeof GEO27 !== "undefined" && GEO27, typeof GEO29 !== "undefined" && GEO29]) if (G && G.GLOBE) return G.GLOBE; return null; };
KF.iceRings = () => { if (KF._ice) return KF._ice; const G = KF.GLOBE(), out = [];
  if (G) G.w.forEach(r => { let lo = 0, la = 0, mx = -99; const n = r.length / 2; for (let j = 0; j < r.length; j += 2) { lo += r[j]; la += r[j + 1]; mx = Math.max(mx, r[j + 1]); } lo /= n; la /= n;
    if (mx < -60 || (mx > 80 && la > 60 && lo > -75 && lo < -10)) out.push(r); });
  const cap = (lat0, amp, f) => { const r = []; for (let lo = -180; lo <= 180; lo += 6) r.push(lo, lat0 + amp * Math.sin(f * lo * KF.D + 1) + amp * .5 * Math.sin(5 * lo * KF.D)); return r; };
  out.push(cap(79, 2.2, 3), cap(-71, 1.6, 4)); return (KF._ice = out); };
// the dark side of a disc of radius R, lit from screen direction (ux, uy) with the light's z (toward us) = sz
KF.nightD = (R, ux, uy, sz, n = 36) => { const e1x = -uy, e1y = ux; let d = "";
  for (let i = 0; i <= n; i++) { const a = Math.PI / 2 + Math.PI * i / n, c = Math.cos(a), s = Math.sin(a); d += (i ? "L" : "M") + (R * (c * ux + s * e1x)).toFixed(1) + " " + (R * (c * uy + s * e1y)).toFixed(1); }
  for (let i = 0; i <= n; i++) { const a = Math.PI * (1 - i / n), c = Math.cos(a), s = Math.sin(a); d += "L" + (R * (c * e1x - s * sz * ux)).toFixed(1) + " " + (R * (c * e1y - s * sz * uy)).toFixed(1); }
  return d + "Z"; };
KF.g19Globe0 = g19Globe;
g19Globe = function (p, R = 380, o = {}) { const g = KF.g19Globe0(p, R), C = g.w.parentNode, shade = g.us.nextSibling, ring = r => { let s = "", vis = 0;
    for (let j = 0; j < r.length; j += 2) { const q = g.P(r[j], r[j + 1]); if (q[2]) vis++; s += (j ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); } return vis ? s + "Z" : ""; };
  const before = e => { C.insertBefore(e, shade); return e; };
  if (o.ice !== false) g.ice = before(el("path", {fill: "#f4f9fc", stroke: "#a9c6d8", "stroke-width": Math.max(.8, R / 260), "stroke-linejoin": "round"}));
  if (R >= 150) g.lakes = before(el("path", {fill: "#3d8fd1", stroke: "#2d5a3d", "stroke-width": 1, "fill-rule": "evenodd"}));
  // clouds: bands near the equator and the mid-latitude storm tracks, drifting east
  g.cl = []; if (o.clouds !== false) { const cg = before(el("g", {opacity: .62})), rn = KF.rng(7 + Math.round(R)), N = R < 100 ? 22 : 40;
    for (let c = 0; c < N; c++) { const band = rn(), la = band < .3 ? 6 + (rn() - .5) * 16 : (rn() < .5 ? -1 : 1) * (36 + rn() * 26), lo = rn() * 360 - 180, sz = 1.6 + rn() * 2.8, puffs = 3 + Math.floor(rn() * 4);
      for (let k = 0; k < puffs; k++) g.cl.push({lo: lo + (k - puffs / 2) * sz * 1.25, la: la + (rn() - .5) * sz * .8 + k * sz * .15, r: sz * (.6 + rn() * .6), e: el("ellipse", {fill: "#fff"}, cg)}); } }
  g.rim = before(el("circle", {r: R, fill: xGrad([[.8, "#bde0fe", 0], [.97, "#caf0f8", .55], [1, "#ffffff", .8]], "radialGradient", {cx: .5, cy: .5, r: .5})}));
  g.night = el("g", {}, C); g.nt1 = el("path", {fill: "#081c45", opacity: .18}, g.night); g.nt2 = el("path", {fill: "#081c45", opacity: .42}, g.night);
  g.sunLL = o.sun || null; g.sunScr = o.sunAng === undefined ? null : [o.sunAng, o.sunZ === undefined ? 0 : o.sunZ];
  g.layers = (cloudsOnly) => { const D = KF.D;
    if (g.ice && !cloudsOnly) set(g.ice, "d", KF.iceRings().map(ring).join(""));
    if (g.lakes && !cloudsOnly) set(g.lakes, "d", KF.LAKES.map(ring).join(""));
    const drift = KF.t * .8; g.cl.forEach(c => { const q = g.P(c.lo + drift, c.la); if (!q[2] || q[3] < .02) { op(c.e, 0); return; }
      const rr = R * Math.sin(c.r * D), an = Math.atan2(q[1], q[0]) / D; set(c.e, "rx", rr.toFixed(1)); set(c.e, "ry", (rr * .8).toFixed(1));
      tf(c.e, `translate(${q[0].toFixed(1)} ${q[1].toFixed(1)}) rotate(${an.toFixed(1)}) scale(${Math.max(.08, q[3]).toFixed(3)} 1)`); op(c.e, ramp(q[3], .02, .25)); });
    let S = null; if (g.sunLL) { const l = (g.sunLL[0] - g.L0) * D, ph = g.sunLL[1] * D, sP = Math.sin(g.P0 * D), cP = Math.cos(g.P0 * D);
      S = [Math.cos(ph) * Math.sin(l), -(cP * Math.sin(ph) - sP * Math.cos(ph) * Math.cos(l)), sP * Math.sin(ph) + cP * Math.cos(ph) * Math.cos(l)]; }
    else if (g.sunScr) { const z = clamp(g.sunScr[1], -1, 1), a = Math.sqrt(1 - z * z); S = [a * Math.cos(g.sunScr[0] * D), a * Math.sin(g.sunScr[0] * D), z]; }
    if (cloudsOnly) return;
    if (S) { const a = Math.hypot(S[0], S[1]) || 1e-6, ux = a > 1e-5 ? S[0] / a : 1, uy = a > 1e-5 ? S[1] / a : 0, z2 = clamp(S[2] + .1, -1, 1);
      set(g.nt2, "d", KF.nightD(R, ux, uy, S[2])); set(g.nt1, "d", KF.nightD(R, ux, uy, z2)); op(g.night, 1); } else op(g.night, 0); };
  const v0 = g.view; g.view = (lon0, lat0) => { v0(lon0, lat0); g.L0 = lon0; g.P0 = lat0; g.layers(); };
  g.sun = (lon, lat) => { g.sunLL = lon === null ? null : [lon, lat]; g.sunScr = null; g.layers(); return g; };
  g.sunAt = (ang, z = 0) => { g.sunScr = ang === null ? null : [ang, z]; g.sunLL = null; g.layers(); return g; };
  g.spin = (t, rate = 6, lon0 = 103.8, lat0 = 10) => g.view(lon0 + rate * t, lat0);
  g.L0 = 103.8; g.P0 = 1.35; g.layers();
  KF.add(g, t => { if (o.spin) g.view((o.lon0 === undefined ? 103.8 : o.lon0) + o.spin * t, o.lat0 === undefined ? 10 : o.lat0); else if (g.cl.length) g.layers(true); });
  return g; };

/* ====================================================================================================== the Sun and the Moon */
function g19Sun(p, R = 200, o = {}) { const g = el("g", {}, p), rn = KF.rng(o.sd || 41), D = KF.D;
  g.cor = el("g", {opacity: .5}, g); for (let i = 0; i < 18; i++) { const a = i * 20 + rn() * 14, L = R * (1.22 + rn() * .38), w = R * (.3 + rn() * .2);
    el("path", {d: `M${-w} 0 Q${-w * .55} ${-L * .6} 0 ${-L} Q${w * .55} ${-L * .6} ${w} 0 Z`, fill: "#fff1b8", opacity: .18 + rn() * .2, transform: `rotate(${a.toFixed(1)})`}, g.cor); }
  g.glow = el("circle", {r: R * 1.75, fill: xGrad([[0, "#fff3b0", .95], [.45, "#ffd166", .5], [.75, "#ff9f1c", .15], [1, "#ff9f1c", 0]], "radialGradient", {cx: .5, cy: .5, r: .5})}, g);
  const id = "kfs" + (++xUid), cp = el("clipPath", {id}, xDefs()); el("circle", {r: R}, cp);
  el("circle", {r: R, fill: xGrad([[0, "#fffbe0"], [.5, "#ffe066"], [.82, "#ffb52e"], [1, "#f3722c"]], "radialGradient", {cx: .5, cy: .5, r: .5})}, g);
  const D2 = el("g", {"clip-path": `url(#${id})`}, g); g.gran = el("g", {}, D2); g.gr = [];
  const n = R < 40 ? 0 : Math.round(clamp(R * 1.4, 50, 420)); for (let i = 0; i < n; i++) { const a = rn() * Math.PI * 2, d = Math.sqrt(rn()) * R * 1.02, r = R * (.018 + rn() * .028);
    g.gr.push({e: el("circle", {cx: (Math.cos(a) * d).toFixed(1), cy: (Math.sin(a) * d).toFixed(1), r: r.toFixed(1), fill: rn() < .55 ? "#fff6cc" : "#e07b16"}, g.gran), w: 1.5 + rn() * 2.5, ph: rn() * 6, b: .12 + rn() * .2}); }
  g.spots = []; const ns = o.spots === undefined ? (R >= 110 ? 3 : 0) : o.spots;
  for (let i = 0; i < ns; i++) { const q = el("g", {}, D2); el("ellipse", {rx: R * .07, ry: R * .055, fill: "#b5541b", opacity: .75}, q); el("ellipse", {rx: R * .035, ry: R * .028, fill: "#5a2410"}, q);
    g.spots.push({e: q, lo: -50 + i * 47 + rn() * 20, la: (rn() - .5) * 50}); }
  el("circle", {r: R, fill: xGrad([[0, "#ff8c1a", 0], [.7, "#ff8c1a", 0], [.93, "#e85d04", .35], [1, "#c2410c", .6]], "radialGradient", {cx: .5, cy: .5, r: .5})}, D2);
  g.prom = []; const np = o.prom === undefined ? (R >= 110 ? 3 : 0) : o.prom;
  for (let i = 0; i < np; i++) { const a = 35 + i * 118 + rn() * 30, e = el("path", {fill: "none", stroke: "#ff7b3a", "stroke-width": R * .035, "stroke-linecap": "round", opacity: .85}, g); g.prom.push({e, a, w: .06 + rn() * .04, ph: rn() * 6}); }
  if (o.ink !== false) el("circle", {r: R, fill: "none", stroke: INK, "stroke-width": Math.max(3, R * .022)}, g);
  g.run = t => { tf(g.cor, `rotate(${(t * 2.5) % 360}) scale(${1 + .03 * Math.sin(t * 1.3)})`); tf(g.glow, `scale(${1 + .035 * Math.sin(t * 2.1)})`);
    g.gr.forEach(c => op(c.e, c.b * (.55 + .45 * Math.sin(t * c.w + c.ph))));
    g.spots.forEach(s => { const lo = (s.lo + t * 1.2) * D, la = s.la * D, x = R * Math.cos(la) * Math.sin(lo), y = -R * Math.sin(la) * .9, c = Math.cos(lo) * Math.cos(la);
      if (c <= .05) { op(s.e, 0); return; } op(s.e, ramp(c, .05, .3)); tf(s.e, `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(Math.atan2(y, x) / D).toFixed(1)}) scale(${c.toFixed(3)} 1)`); });
    g.prom.forEach(q => { const h = R * (.14 + .05 * Math.sin(t * 1.1 + q.ph)), a0 = (q.a - q.w * 57) * D, a1 = (q.a + q.w * 57) * D, am = q.a * D;
      const P = (an, r) => `${(Math.cos(an) * r).toFixed(1)} ${(Math.sin(an) * r).toFixed(1)}`;
      set(q.e, "d", `M${P(a0, R * .99)} C${P(a0 - .03, R + h * 1.5)} ${P(a1 + .03, R + h * 1.5)} ${P(a1, R * .99)}`); }); };
  g.run(0); return KF.add(g, g.run); }
function g19Moon(p, R = 120, o = {}) { const g = el("g", {}, p), rn = KF.rng(o.sd || 17);
  g.glow = el("circle", {r: R * 1.45, fill: xGrad([[0, "#fdfcdc", .5], [.7, "#fdfcdc", .12], [1, "#fdfcdc", 0]], "radialGradient", {cx: .5, cy: .5, r: .5})}, g);
  const id = "kfm" + (++xUid), cp = el("clipPath", {id}, xDefs()); el("circle", {r: R}, cp); const M = el("g", {"clip-path": `url(#${id})`}, g);
  el("circle", {r: R, fill: xGrad([[0, "#f4f3ea"], [.75, "#d9d7cc"], [1, "#b9b7ab"]], "radialGradient", {cx: .45, cy: .4, r: .6})}, M);
  // the near side's maria (Imbrium, Serenitatis, Tranquillitatis, Crisium, Fecunditatis, Nubium, Procellarum), in units of R
  [[-.3, -.42, .3, .24, -20], [.08, -.3, .17, .15, 0], [.2, -.05, .22, .16, 15], [.62, -.18, .13, .11, 0], [.45, .22, .13, .17, 10], [-.15, .35, .2, .14, 0], [-.55, -.05, .25, .42, 10]]
    .forEach(([x, y, a, b, r]) => el("ellipse", {cx: x * R, cy: y * R, rx: a * R, ry: b * R, fill: "#9d9b91", opacity: .55, transform: `rotate(${r} ${x * R} ${y * R})`}, M));
  for (let i = 0; i < 16; i++) { const a = rn() * Math.PI * 2, d = Math.sqrt(rn()) * R * .9, r = R * (.025 + rn() * .05), x = Math.cos(a) * d, y = Math.sin(a) * d;
    el("circle", {cx: x, cy: y, r, fill: "#c9c7bb", stroke: "#8f8d83", "stroke-width": Math.max(1, R * .012)}, M); el("circle", {cx: x - r * .25, cy: y - r * .25, r: r * .55, fill: "#e6e4da"}, M); }
  const ty = [-.05 * R, .62 * R]; for (let i = 0; i < 10; i++) { const a = i * 36 + rn() * 14; el("path", {d: `M${ty[0]} ${ty[1]} l${(Math.cos(a * KF.D) * R * .6).toFixed(1)} ${(Math.sin(a * KF.D) * R * .6).toFixed(1)}`, stroke: "#fbfaf2", "stroke-width": Math.max(1, R * .018), opacity: .45}, M); }
  el("circle", {cx: ty[0], cy: ty[1], r: R * .045, fill: "#fbfaf2", stroke: "#8f8d83", "stroke-width": 1}, M);
  g.dark = el("path", {fill: "#141b33", opacity: o.earthshine === false ? .96 : .8}, M);
  el("circle", {r: R, fill: "none", stroke: o.ink === false ? "none" : INK, "stroke-width": Math.max(2, R * .03)}, g);
  g.set = (k = 1, lit = 0) => { const sz = clamp(2 * k - 1, -1, 1); if (sz > .999) { set(g.dark, "d", ""); return; } set(g.dark, "d", KF.nightD(R, Math.cos(lit * KF.D), Math.sin(lit * KF.D), sz)); };
  g.set(o.phase === undefined ? 1 : o.phase, o.lit || 0);
  g.run = t => tf(g.glow, `scale(${1 + .03 * Math.sin(t * 1.4)})`); g.run(0); return KF.add(g, g.run); }

/* ====================================================================================================== Christmas decorations */
function g19Bauble(p, r = 22, col = "#e63946", o = {}) { const g = el("g", {}, p); g.sw = el("g", {}, g); const hk = -r - 16;
  el("path", {d: `M0 ${hk} V${-r - 4}`, stroke: "#adb5bd", "stroke-width": Math.max(1.5, r * .09)}, g.sw);
  el("circle", xA({r, fill: KF.hex6(col) ? xGrad([[0, mix(col, "#ffffff", .45)], [.6, col], [1, mix(col, "#000000", .3)]], "radialGradient", {cx: .38, cy: .35, r: .7}) : col, "stroke-width": Math.max(2.5, r * .17)}), g.sw);
  if (o.stripe !== false && r >= 14) el("path", {d: `M${-r * .95} ${r * .15} Q0 ${r * .45} ${r * .95} ${r * .15}`, stroke: "#fff", "stroke-width": r * .14, fill: "none", opacity: .6}, g.sw);
  el("rect", {x: -r * .32, y: -r - 6, width: r * .64, height: 9, rx: 2, fill: "#ced4da", stroke: INK, "stroke-width": 2}, g.sw);
  g.gl = el("ellipse", {cx: -r * .35, cy: -r * .35, rx: r * .28, ry: r * .18, fill: "#fff", transform: `rotate(-35 ${-r * .35} ${-r * .35})`}, g.sw);
  const ph = o.ph === undefined ? (p.childNodes.length * 1.37) % 6.28 : o.ph, hy = hk;
  g.run = t => { tf(g.sw, `rotate(${(4 * Math.sin(t * 2.1 + ph)).toFixed(2)} 0 ${hy})`); const u = ((t + ph) / 2) % 1;
    op(g.gl, .55 + .45 * Math.max(0, Math.sin(u * Math.PI * 4)) * (u < .25 ? 1 : 0)); };
  g.run(0); return KF.add(g, g.run); }
function g19Baubles(p, pts, o = {}) { const g = el("g", {}, p), C = o.cols || ["#e63946", "#ffd166", "#4361ee", "#f72585", "#ffffff"];
  g.b = pts.map(([x, y], i) => { const b = el("g", {transform: `translate(${x} ${y})`}, g); b.x = x; b.y = y; b.bb = g19Bauble(b, o.r || 22, C[i % C.length], {ph: i * 1.3}); return b; });
  g.pop = (t, a, gap = .08) => g.b.forEach((b, i) => tf(b, `translate(${b.x} ${b.y}) scale(${Math.max(0, pop(t, a + i * gap))})`)); return g; }
function g19Lights(p, pts, n, o = {}) { const g = el("g", {}, p), C = o.cols || ["#ff595e", "#ffca3a", "#8ac926", "#1982c4", "#ff8fab", "#ffffff"];
  el("path", {d: "M" + pts.map(q => q.join(" ")).join(" L"), stroke: INK, "stroke-width": o.wire || 4, fill: "none", "stroke-linejoin": "round"}, g);
  const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const L = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(L); tot += L; }
  const at = u => { let s = u * tot; for (let i = 0; i < seg.length; i++) { if (s <= seg[i] || i === seg.length - 1) { const k = seg[i] ? s / seg[i] : 0; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; } s -= seg[i]; } return pts[0]; };
  const r = o.r || 10; g.k = 1; g.b = []; for (let i = 0; i < n; i++) { const [x, y] = at((i + .5) / n), c = C[i % C.length], b = el("g", {transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})`}, g);
    const h = el("circle", {r: r * 2.2, fill: c, filter: "url(#blur)", opacity: 0}, b); el("rect", {x: -r * .45, y: -r * 1.1, width: r * .9, height: r * .7, fill: "#495057"}, b);
    const bulb = el("ellipse", {cy: r * .5, rx: r * .75, ry: r, fill: c, stroke: INK, "stroke-width": 2.5}, b); g.b.push({h, bulb, c, i}); }
  g.glow = k => { g.k = k; };
  g.run = (t, k) => { if (k !== undefined) g.k = k; g.b.forEach(q => { const v = g.k * (.5 + .5 * Math.sin(4 * t - .8 * q.i)); op(q.h, .85 * v); set(q.bulb, "fill", mix("#6c757d", q.c, .35 + .65 * v)); }); };
  g.run(0); return KF.add(g, t => g.run(t)); }
function g19XStar(p, r = 40, col = "#ffd60a", o = {}) { const g = el("g", {}, p);
  g.halo = el("circle", {r: r * 1.9, fill: "#fff3b0", filter: "url(#blur)", opacity: .6}, g); g.s = el("g", {}, g);
  const P = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; P.push(`${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`); }
  el("path", xA({d: "M" + P.join(" L") + " Z", fill: col, "stroke-width": Math.max(3, r * .12)}), g.s); el("path", {d: "M" + P.map(s => s.split(" ").map(v => (+v * .5).toFixed(1)).join(" ")).join(" L") + " Z", fill: "#fff8d6", opacity: .8}, g.s);
  g.run = t => { tf(g.s, `scale(${(1 + .06 * Math.sin(3 * t)).toFixed(4)})`); op(g.halo, .45 + .3 * Math.sin(3 * t)); tf(g.halo, `scale(${1 + .1 * Math.sin(3 * t)})`); };
  g.run(0); return KF.add(g, g.run); }
function g19Tinsel(p, pts, o = {}) { const g = el("g", {}, p), col = o.col || "#ffd166", w = o.w || 12; let d = "";
  for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c, e] = pts[i], n = Math.max(2, Math.round(Math.hypot(c - a, e - b) / 14));
    for (let k = (i === 1 ? 0 : 1); k <= n; k++) { const u = k / n, x = lerp(a, c, u), y = lerp(b, e, u) + Math.sin(u * Math.PI) * (o.sag || 18) + Math.sin(k * 2.1) * 3; d += (d ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1); } }
  el("path", {d, stroke: mix(KF.hex6(col) ? col : "#ffd166", "#000000", .3), "stroke-width": w + 4, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round"}, g);
  el("path", {d, stroke: col, "stroke-width": w, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round"}, g);
  g.sh = el("path", {d, stroke: "#fffbe6", "stroke-width": w * .55, fill: "none", "stroke-dasharray": `${w * .5} ${w * 1.6}`, "stroke-linecap": "round"}, g);
  g.run = t => set(g.sh, "stroke-dashoffset", (-t * 40).toFixed(1)); g.run(0); return KF.add(g, g.run); }
function g19Gift(p, w = 120, h = 90, col = "#e63946", o = {}) { const g = el("g", {}, p), rb = o.ribbon || "#ffd166";
  el("rect", xA({x: -w / 2, y: -h, width: w, height: h, rx: 6, fill: col, "stroke-width": 5}), g); el("rect", xA({x: -w / 2 - 8, y: -h - 22, width: w + 16, height: 26, rx: 6, fill: KF.shade(col, "#ffffff", .12), "stroke-width": 5}), g);
  el("rect", {x: -w * .07, y: -h - 22, width: w * .14, height: h + 22, fill: rb, stroke: INK, "stroke-width": 3}, g);
  [-1, 1].forEach(s => el("path", xA({d: `M0 ${-h - 22} Q${s * w * .35} ${-h - 70} ${s * w * .3} ${-h - 30} Q${s * w * .15} ${-h - 24} 0 ${-h - 22} Z`, fill: rb, "stroke-width": 4}), g));
  el("circle", xA({cy: -h - 24, r: 9, fill: rb, "stroke-width": 3.5}), g); return g; }
// decorations for a 5-tier fir (dFir's shape: tier i base y0 = -h*.1 - i*h*.17, half width w*(1 - i*.18)); o.tinsel / o.lights / o.baubles / o.star / o.gifts
KF.decoFir = (g, h, w, o) => { const tier = i => [-h * .1 - i * h * .17, w * (1 - i * .18)];
  if (o.tinsel !== false) g.tin = [0, 1, 2, 3].map(i => { const [y0, hw] = tier(i), s = i % 2 ? -1 : 1; return g19Tinsel(g, [[-hw * .78 * s, y0 - h * .035], [hw * .5 * s, y0 - h * .12]], {w: h * .015, sag: h * .028, col: o.tinselCol || "#ffd166"}); });
  if (o.lights !== false) g.L = [0, 1, 2, 3].map(i => { const [y0, hw] = tier(i + .5), s = i % 2 ? 1 : -1, P = []; for (let k = 0; k <= 8; k++) { const u = k / 8; P.push([(-hw * .8 + 1.6 * hw * .8 * u) * s, y0 - h * .02 + Math.sin(u * Math.PI) * h * .03 - u * h * .07]); }
    return g19Lights(g, P, 8 - i, {r: Math.max(5, h * .012), wire: Math.max(2, h * .004)}); });
  if (o.baubles !== false) { const C = ["#e63946", "#ffd60a", "#4361ee", "#f72585", "#ffffff", "#9b5de5"], pts = [];
    for (let i = 0; i < 5; i++) { const [y0, hw] = tier(i); pts.push([-hw * .78, y0 + 4], [hw * .78, y0 + 4]); if (i < 4) pts.push([hw * .12 * (i % 2 ? 1 : -1), y0 - h * .085]); }
    g.bb = pts.map((q, j) => { const b = g19Bauble(g, Math.max(8, h * .028), C[j % C.length], {ph: j * 1.7}); tf(b, `translate(${q[0].toFixed(1)} ${(q[1] + h * .045).toFixed(1)})`); return b; }); }
  if (o.star !== false) { g.star = g19XStar(g, h * .065, o.starCol || "#ffd60a"); tf(g.star, `translate(0 ${g.top})`); }
  if (o.gifts) { const n = o.gifts === true ? 3 : o.gifts, C = [["#e63946", "#ffd166"], ["#4361ee", "#ffffff"], ["#06d6a0", "#f72585"], ["#9b5de5", "#ffd166"]];
    for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * w * .6, b = g19Gift(g, h * (.14 + (i % 2) * .04), h * (.1 + (i % 3) * .025), C[i % 4][0], {ribbon: C[i % 4][1]}); tf(b, `translate(${x.toFixed(1)} ${h * .02})`); } } };
KF.sparkle = (g, h, w, n, sd) => { const rn = KF.rng(sd); g.spark = []; for (let i = 0; i < n; i++) { const lv = Math.floor(rn() * 5), y0 = -h * .1 - lv * h * .17, hw = w * (1 - lv * .18);
    const e = el("path", {d: "M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z", fill: "#fff", opacity: 0, transform: `translate(${((rn() - .5) * hw * 1.5).toFixed(1)} ${(y0 - h * .035).toFixed(1)}) scale(${(h / 500).toFixed(3)})`}, g); g.spark.push({e, ph: rn() * 6, w: 1.5 + rn()}); }
  return t => g.spark.forEach(s => op(s.e, Math.max(0, Math.sin(t * s.w + s.ph)) ** 3)); };
// a snowy, decorated evergreen fir, h tall, base at y = 0 (dFir's layered shape)
function g19Fir(p, h = 600, o = {}) { const g = el("g", {}, p), w = h * .52, snow = o.snow !== false;
  if (snow && o.ground !== false) el("ellipse", xA({rx: w * 1.1, ry: h * .04, fill: "#f8f9fa", "stroke-width": 4}), g);
  el("rect", xA({x: -h * .045, y: -h * .12, width: h * .09, height: h * .12, fill: "#7f5539", "stroke-width": 5}), g);
  for (let i = 0; i < 5; i++) { const y0 = -h * .1 - i * h * .17, hw = w * (1 - i * .18), top = y0 - h * .3;
    el("path", xA({d: `M${-hw} ${y0} Q${-hw * .5} ${y0 - 22} 0 ${top} Q${hw * .5} ${y0 - 22} ${hw} ${y0} Q${hw * .5} ${y0 + 18} 0 ${y0 + 6} Q${-hw * .5} ${y0 + 18} ${-hw} ${y0} Z`, fill: i % 2 ? "#2d6a4f" : "#1b4332", "stroke-width": 6}), g);
    if (snow) el("path", {d: `M${-hw * .9} ${y0 - 6} Q${-hw * .45} ${y0 - 34} ${-hw * .2} ${y0 - 22} Q0 ${y0 - 40} ${hw * .3} ${y0 - 24} Q${hw * .55} ${y0 - 36} ${hw * .9} ${y0 - 6}`, stroke: "#fff", "stroke-width": Math.max(6, h * .022), fill: "none", "stroke-linecap": "round"}, g); }
  g.top = -h * .1 - 4 * h * .17 - h * .3;
  const sp = snow ? KF.sparkle(g, h, w, 10, o.sd || 23) : null; if (o.deco !== false) KF.decoFir(g, h, w, o); else if (o.star) KF.decoFir(g, h, w, {tinsel: false, lights: false, baubles: false});
  g.run = t => { if (sp) sp(t); }; g.run(0); return KF.add(g, g.run); }
// EP28 dBaubles: same pop, now swinging and glinting (guarded: old code only)
if (typeof dBaubles === "function" && /g\.pop = \(t, a, gap = \.08\)/.test(String(dBaubles)) && !/swing|g19Bauble/.test(String(dBaubles)))
  dBaubles = function (p, pts) { const g = el("g", {}, p), C = ["#e63946", "#ffd166", "#4361ee", "#f72585", "#ffffff"];
    g.b = pts.map(([x, y], i) => { const b = el("g", {}, g); b.x = x; b.y = y; const bb = g19Bauble(b, 22, C[i % C.length], {ph: i * 1.3}); tf(bb, "translate(0 0)"); return b; });
    g.pop = (t, a, gap = .08) => g.b.forEach((b, i) => tf(b, `translate(${b.x} ${b.y}) scale(${Math.max(0, pop(t, a + i * gap))})`)); return g; };
// EP28 dFir: o.star / o.deco / o.gifts; snow sparkles (guarded)
if (typeof dFir === "function" && /g\.top = -h \* \.1 - 4 \* h \* \.17 - h \* \.3/.test(String(dFir))) { KF.dFir0 = dFir;
  dFir = function (p, h = 600, o = {}) { const g = KF.dFir0(p, h, o), w = h * .52;
    if (o.deco) KF.decoFir(g, h, w, o); else if (o.star || o.gifts) KF.decoFir(g, h, w, {tinsel: false, lights: false, baubles: false, star: o.star ? undefined : false, gifts: o.gifts});
    if (o.snow) KF.add(g, KF.sparkle(g, h, w, 8, 31)); return g; }; }
// EP27 kXTree: same tree and the same 9 baubles (same rnd() use), now with chasing lights, swinging baubles and a pulsing star (guarded)
if (typeof kXTree === "function" && /seed = 5; for \(let i = 0; i < 9; i\+\+\)/.test(String(kXTree)))
  kXTree = function (p, h = 360) { const g = el("g", {}, p); el("rect", xA({x: -20, y: -60, width: 40, height: 60, fill: "#7f5539", "stroke-width": 5}), g);
    [[0, h * .42, .5], [1, h * .3, .75], [2, h * .2, 1]].forEach(([i, w]) => el("path", xA({d: `M0 ${-h + i * h * .22} L${w} ${-h * .3 + i * h * .12} H${-w} Z`, fill: "#2d6a4f", "stroke-width": 6}), g));
    g.L = [.42, .62, .8].map((a, j) => { const hw = h * (.1 + a * .3), y = -h + a * h * .78; return g19Lights(g, [[-hw, y - h * .05], [0, y + h * .02], [hw, y - h * .07]], 5 + j, {r: 7, wire: 3}); });
    seed = 5; g.bb = []; for (let i = 0; i < 9; i++) { const x = (rnd() - .5) * h * .5, y = -h * .3 - rnd() * h * .55, b = g19Bauble(g, 10, ["#e63946", "#ffd60a", "#4cc9f0"][i % 3], {ph: i * 1.4, stripe: false}); tf(b, `translate(${x.toFixed(1)} ${y.toFixed(1)})`); g.bb.push(b); }
    g.star = g19XStar(g, 30, "#ffd60a"); tf(g.star, `translate(0 ${-h})`); return g; };
