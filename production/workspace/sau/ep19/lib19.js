/* ep19/lib19.js: EP19's drawing kit. Part 1 is copied from ep17/scenes.js (the series' x helpers, the buddies as the teacher's
   paintings with lip-sync, the pupil helpers) and ep17/pov.js (stars, shock rings, cards), plus EP17's water bear, tun and moss (last
   time's answer). Part 2 is new for EP19 (wild weather): the East Coast Park beach, the storm cloud that grows into an anvil, the
   waterspout funnel, the lightning bolt, the hailstone, ice crystals and soft hail, a turning globe from Natural Earth, flat maps, pins.
   Load after common.js, geo_map.js, ep19/geo19.js, ep19/kid19.js, ep19/spr19.js, ep19/mouth19.js; before ep19/scenes.js and ep19/pov.js. */

/* ====== PART 1: copied (ep17/scenes.js lines 14-91) ====== */
const xA = (a, b) => Object.assign({stroke: INK, "stroke-width": 6, "stroke-linejoin": "round", "stroke-linecap": "round"}, a, b || {});
const xDefs = () => $("v").querySelector("defs"); let xUid = 0;
function xGrad(stops, kind = "linearGradient", attrs = {x1: 0, y1: 0, x2: 0, y2: 1}) { const id = "xg" + (++xUid), g = el(kind, Object.assign({id}, attrs), xDefs());
  stops.forEach(([o, c, a]) => el("stop", {offset: o, "stop-color": c, "stop-opacity": a === undefined ? 1 : a}, g)); return `url(#${id})`; }
const xT = (p, x, y, s, fs = 40, fill = "#fff", o = {}) => tx(p, Object.assign({x, y, "text-anchor": "middle", "font-size": fs, "font-weight": 700, fill, class: fill === INK ? "" : "out", "stroke-width": fs * .2}, o), s);
function xClip(p, shape) { const id = "xc" + (++xUid), cp = el("clipPath", {id}, xDefs()); el(shape[0], shape[1], cp); return el("g", {"clip-path": `url(#${id})`}, p); }
const xSeg = id => TL.segs.find(s => s.id === id);
const xIn = (t, a, b) => t >= a && t < b;
const xVis = (e, v) => set(e, "opacity", v ? 1 : 0);
/* where each scene sits in a Short (1080 x 1920): the scene point (cx, cy) goes to the box centre at scale k */
const xFIT = {};   // EP19: filled in by scenes.js / pov.js (where each scene sits in a Short)
const xWhole = s => { const g = el("g", {}, s.stage), f = xFIT[s.name] || (SHORT ? [810, 470, .62] : null); if (SHORT && f) tf(g, `translate(600 450) scale(${f[2]}) translate(${-f[0]} ${-f[1]})`); return g; };
const xBg = (p, fill) => el("rect", {x: -700, y: -900, width: 3300, height: 3000, fill}, p);
const xYou = "#FFC83A";
function xYouTag(p, text) { const g = el("g", {}, p); const w = text.length * 21 + 80;
  el("rect", {x: -w / 2, y: -36, width: w, height: 72, rx: 36, fill: xYou, stroke: INK, "stroke-width": 6, filter: "url(#sh)"}, g);
  tx(g, {x: 0, y: 14, "text-anchor": "middle", "font-size": 40, "font-weight": 700, fill: INK}, text); return g; }
function xWord(p, text, col = "#ffd60a", fs = 120) { const g = el("g", {}, p); tx(g, {x: 0, y: fs * .36, "text-anchor": "middle", "font-size": fs, "font-weight": 700, fill: col, class: "out", "stroke-width": fs * .24, "letter-spacing": 4}, text); return g; }
const xWordRun = (g, x, y, t, a, d = 1.3, r = -6) => { const k = Math.max(0, pop(t, a, .3)); tf(g, `translate(${x} ${y}) rotate(${r}) scale(${k * (1 + .05 * Math.sin((t - a) * 18) * (1 - ramp(t, a, a + .6)))})`); op(g, on(t, a - .02, a + d, .15)); };
function xTick(p, r = 34, col = "#06d6a0") { const g = el("g", {}, p), d = `M${-r} ${r * .1} L${-r * .3} ${r * .8} L${r} ${-r * .8}`;
  el("path", {d, fill: "none", stroke: INK, "stroke-width": r * .55, "stroke-linecap": "round", "stroke-linejoin": "round"}, g); el("path", {d, fill: "none", stroke: col, "stroke-width": r * .32, "stroke-linecap": "round", "stroke-linejoin": "round"}, g); return g; }
function xCross(p, r = 30, col = "#e63946") { const g = el("g", {}, p), d = `M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}`;
  el("path", {d, fill: "none", stroke: INK, "stroke-width": r * .6, "stroke-linecap": "round"}, g); el("path", {d, fill: "none", stroke: col, "stroke-width": r * .36, "stroke-linecap": "round"}, g); return g; }
function xRubber(p, text, col = "#d62828", fs = 96) { const g = el("g", {}, p); const w = text.length * fs * .58 + 90;
  el("rect", {x: -w / 2, y: -fs * .85, width: w, height: fs * 1.7, rx: 24, fill: "#fff", "fill-opacity": .6, stroke: col, "stroke-width": 16}, g);
  el("rect", {x: -w / 2 + 18, y: -fs * .85 + 18, width: w - 36, height: fs * 1.7 - 36, rx: 14, fill: "none", stroke: col, "stroke-width": 5}, g);
  tx(g, {x: 0, y: fs * .34, "text-anchor": "middle", "font-size": fs, "font-weight": 700, fill: col, "letter-spacing": 5}, text); return g; }
const xStampRun = (g, x, y, t, a, r = -8) => { const k = ramp(t, a - .22, a); tf(g, `translate(${x} ${y}) rotate(${r}) scale(${lerp(2.4, 1, k)})`); op(g, t < a - .22 ? 0 : k); };
function xCard(p, head, col, w = 960, h = 600) { const g = el("g", {}, p); el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: 34, fill: "#fffaf0", "stroke-width": 8, filter: "url(#sh)"}), g);
  el("rect", {x: -w / 2 + 4, y: -h / 2 + 4, width: w - 8, height: 96, rx: 30, fill: col}, g); el("rect", {x: -w / 2 + 4, y: -h / 2 + 64, width: w - 8, height: 36, fill: col}, g);
  xT(g, 0, -h / 2 + 68, head, 54, "#fff"); g.b = el("g", {}, g); return g; }
function xSil(p, col = "#4361ee") { const g = el("g", {}, p); el("circle", xA({cy: -250, r: 52, fill: col, "stroke-width": 5}), g);
  el("path", xA({d: "M-72 0 Q-82 -150 -42 -186 Q0 -200 42 -186 Q82 -150 72 0 Z", fill: col, "stroke-width": 5}), g); return g; }
// two-row label: the thing's name above, what kind of thing below (rule 10: one kind of label per row)
function xRows(p, a, b, ca = INK, cb = "#6d597a", fa = 54, fb = 44) { if (SHORT) { fa = Math.max(fa * 1.25, 58); fb = Math.max(fb * 1.25, 50); } const g = el("g", {}, p); const w = Math.max(a.length * fa * .56, b.length * fb * .56) + 80;
  el("rect", {x: -w / 2, y: -86, width: w, height: 172, rx: 26, fill: "#fff", stroke: INK, "stroke-width": 6, filter: "url(#sh)"}, g);
  tx(g, {x: 0, y: -16, "text-anchor": "middle", "font-size": fa, "font-weight": 700, fill: ca}, a); el("path", {d: `M${-w / 2 + 30} 8 H${w / 2 - 30}`, stroke: "#dee2e6", "stroke-width": 4}, g);
  tx(g, {x: 0, y: 60, "text-anchor": "middle", "font-size": fb, "font-weight": 700, fill: cb}, b); g.w = w; return g; }
// a plain label: a thin line from the thing to its words (no arrowheads)
function pLab(p, dx, dy, text, col = INK, fs = 40) { if (SHORT) fs = Math.max(fs * 1.3, 50); const g = el("g", {}, p); el("path", {d: `M0 0 L${dx} ${dy}`, stroke: "#fff", "stroke-width": 10, "stroke-linecap": "round"}, g);
  el("path", {d: `M0 0 L${dx} ${dy}`, stroke: INK, "stroke-width": 4.5, "stroke-linecap": "round"}, g);
  const w = text.length * fs * .56 + 36; el("rect", {x: dx - w / 2, y: dy - fs * 1.1, width: w, height: fs * 1.25, rx: 14, fill: "#fff", stroke: INK, "stroke-width": 4}, g);
  tx(g, {x: dx, y: dy - fs * .25, "text-anchor": "middle", "font-size": fs, "font-weight": 700, fill: col}, text); return g; }
const pLabRun2 = (g, x, y, t, a) => { tf(g, `translate(${x} ${y})`); op(g, ramp(t, a, a + .3)); };
// the time of a word in ONE segment (a Short that skips the segment: never, unless a fraction is wanted)
const xW = (seg, w, f = .5) => { const c = TL.cues[seg]; if (c && c[w] !== undefined) return c[w]; const sg = xSeg(seg); return sg ? sg.t0 + (sg.t1 - sg.t0) * f : 1e9; };

/* ---------- the buddies: the teacher's paintings as cut-out sprites (EP13's kit) ---------- */
(function () { const files = [...new Set(Object.values(SPR17).map(o => o.file))]; let n = 0, r = false;
  files.forEach(f => { const im = new Image(); im.onload = im.onerror = () => { n++; }; im.src = f; });
  Object.defineProperty(window, "READY", {configurable: true, get() { return r && n >= files.length; }, set(v) { r = v; }}); })();
function xBud(p, who, shadow = true) { const g = el("g", {}, p); g.who = who; g.cur = "";
  g.sh = shadow ? el("ellipse", {rx: 1, ry: 1, fill: INK, opacity: .16}, g) : null; g.imgs = {};
  Object.keys(SPR17).filter(k => k.startsWith(who + "_")).forEach(k => { const S = SPR17[k]; g.imgs[k] = el("image", {href: S.file, width: S.w, height: S.h, opacity: 0}, g); });
  return g; }
function xTalk(who, t) { let m = -1; for (const id in (window.MOUTH || {})) { const M = MOUTH[id]; if (M.who !== who && !(M.who === "all" && xTalk.all)) continue; const sg = xSeg(id);
    if (!sg || t < sg.t0 - .05 || t > sg.t1 + .05) continue; m = M.m[clamp(Math.floor((t - sg.t0) * 30), 0, M.m.length - 1)] || 0; } return m; }
function xShow(g, x, y, h, pose, t, o = {}) { const w = g.who; let name;
  if (pose === "sit") { const m = Math.max(0, xTalk(w, t)), bl = ((t + {pip: 0, momo: 1.3, basil: 2.1}[w]) % 3.7) < .13;
    name = m === 0 ? (bl ? `${w}_sit_blink` : `${w}_sit_closed`) : `${w}_sit_${m === 1 ? "half" : "wide"}${bl ? "_blink" : ""}`; }
  else name = `${w}_${pose}`;
  if (!SPR17[name]) name = `${w}_sit_closed`;
  const S = SPR17[name];
  if (g.cur !== name) { if (g.cur) op(g.imgs[g.cur], 0); op(g.imgs[name], 1); g.cur = name; }
  const k = h * (w === "basil" ? .88 : 1) / S.bh * (o.k || 1);
  tf(g.imgs[name], `scale(${(o.flip ? -1 : 1) * k} ${k}) translate(${-S.ax} ${-S.ay})`);
  if (g.sh) { set(g.sh, "cx", 0); set(g.sh, "cy", -h * .01); set(g.sh, "rx", h * .4); set(g.sh, "ry", h * .06); op(g.sh, o.shadow === undefined ? .16 : o.shadow); }
  tf(g, `translate(${x} ${y + (o.bob ? Math.sin(t * 2.2 + x) * o.bob : 0)}) rotate(${o.rot || 0})`); op(g, o.op === undefined ? 1 : o.op); }
// a buddy close-up: the CUT to whoever speaks, shown only during that line (in a Short the decor sits above the buddy)
function xCU(st, who, bg1, bg2, decor) { const g = el("g", {opacity: 0}, st.parentNode || st); xBg(g, xGrad([[0, bg1], [1, bg2]]));
  g.dec = el("g", {}, el("g", {transform: SHORT ? "translate(600 170) scale(.8) translate(-1220 -400)" : ""}, g)); if (decor) decor(g.dec); g.b = xBud(g, who); g.who = who; return g; }
function xCUrun(g, segId, t, o = {}) { const sg = xSeg(segId); const v = sg && xIn(t, sg.t0 - .3, sg.t1 + .3); xVis(g, v);
  if (v) xShow(g.b, SHORT ? 600 : (o.x || 560), SHORT ? 1060 : 1000, SHORT ? 560 : (o.h || 600), "sit", t, {flip: o.flip}); return v; }
function xKidN(p) { const K = xKid(p); tf(K.legN, "translate(16 -120)"); tf(K.legF, "translate(-14 -120)"); tf(K.armF, "translate(-6 -300) rotate(8)"); tf(K.armN, "translate(10 -300) rotate(-8)"); return K; }
function xBodyLife(K, t) { tf(K.body, `translate(0 ${-3 * Math.max(0, Math.sin(t * 2.4))}) scale(1 ${1 + .008 * Math.sin(t * 2.4)})`);
  const bl = (t % 3.3) < .12; tf(K.eyes, `translate(0 ${bl ? -404 * .85 : 0}) scale(1 ${bl ? .15 : 1})`); }


/* ep17/pov.js lines 10-16 */
const RAIN = ["#FFC83A", "#FF6F61", "#FF8FB1", "#9B6BFF", "#3A8DFF", "#2EC4B6", "#43BF6C"];
const pStar = (p, r, col) => el("path", {d: `M0 ${-r} Q${r * .16} ${-r * .16} ${r} 0 Q${r * .16} ${r * .16} 0 ${r} Q${-r * .16} ${r * .16} ${-r} 0 Q${-r * .16} ${-r * .16} 0 ${-r} Z`, fill: col, stroke: INK, "stroke-width": 3}, p);
function pShock(p) { const g = el("g", {}, p); g.c = [["#FFC83A", 0, 1], ["#FF8FB1", -.9, .75], ["#2EC4B6", -1.7, .55]].map(([c, dr, k]) => { const e = el("circle", {fill: "none", stroke: c}, g); e.dr = dr; e.k = k; return e; });
  g.at = (x, y, r, o, w = 26) => { op(g, o); g.c.forEach(e => { set(e, "cx", x); set(e, "cy", y); set(e, "r", Math.max(1, r + e.dr * w)); set(e, "stroke-width", w * e.k); }); }; return g; }
const pLabRun = (g, x, y, t, a) => { tf(g, `translate(${x} ${y})`); op(g, ramp(t, a - .1, a + .25)); };
const povCard17 = (p, text) => chip(p, text, "#1b1b3a", {fs: SHORT ? 48 : 36});   // 12 Dec: 36 px+ in a Short
const pCard = (c, t, a, b, y = 820) => { tf(c, `translate(810 ${y}) scale(${Math.max(0, pop(t, a))})`); op(c, on(t, a, b, .3)); };

/* EP17 drawings for last time's answer (the water bear, its tun, moss) */
function wBear(p, o = {}) { const g = el("g", {}, p), C1 = o.c1 || "#f0c995", C2 = o.c2 || "#cf9a5e";
  const legs = [[175, 1], [62, 1], [-58, 1], [-205, 1], [190, 0], [77, 0], [-43, 0], [-190, 0]];      // [hip x, near (1) or far (0)]
  g.far = el("g", {}, g); g.legs = [];
  const mkLeg = (par, x, near, i) => { const L = el("g", {}, par), back = i % 4 === 3; L.x = x; L.near = near; L.back = back; L.i = i % 4;
    const inner = el("g", {}, L); L.inner = inner;
    el("path", xA({d: "M-26 0 Q-30 52 -20 66 Q0 78 20 66 Q30 52 26 0 Z", fill: near ? C2 : "#b98352", "stroke-width": 5}), inner);
    el("path", {d: "M-10 10 Q-12 40 -6 56", stroke: "#fff", "stroke-width": 5, opacity: .35, fill: "none", "stroke-linecap": "round"}, inner);
    // the claws: two double claws at the tip of every leg
    [-12, 10].forEach((cx, k) => { el("path", {d: `M${cx} 66 q${k ? 10 : -10} 10 ${k ? 20 : -20} 6`, stroke: "#4a2f17", "stroke-width": 4.5, fill: "none", "stroke-linecap": "round"}, inner);
      el("path", {d: `M${cx + (k ? 4 : -4)} 68 q${k ? 6 : -6} 12 ${k ? 12 : -12} 14`, stroke: "#4a2f17", "stroke-width": 4, fill: "none", "stroke-linecap": "round"}, inner); });
    g.legs.push(L); return L; };
  legs.filter(l => !l[1]).forEach(([x], i) => mkLeg(g.far, x, 0, i));
  g.body = el("g", {}, g); const B = g.body;
  el("path", xA({d: "M-255 -112 C-266 -200 -175 -236 -62 -234 C60 -242 205 -226 254 -170 C292 -140 304 -100 288 -80 C262 -52 200 -54 150 -56 L-175 -56 C-238 -58 -250 -84 -255 -112 Z", fill: xGrad([[0, "#fff1dc"], [.45, C1], [1, C2]]), "stroke-width": 6}), B);
  el("ellipse", {cx: -10, cy: -196, rx: 170, ry: 18, fill: "#fff", opacity: .4}, B);
  // gut: green bits of moss it has eaten, seen through the clear body
  seed = o.sd || 5; for (let i = 0; i < 13; i++) el("ellipse", {cx: -170 + rnd() * 340, cy: -150 + rnd() * 60, rx: 10 + rnd() * 14, ry: 7 + rnd() * 8, fill: i % 3 ? "#7fae55" : "#a7c957", opacity: .75}, B);
  // the segment folds (a head and four body segments)
  [-152, -42, 70, 182].forEach(x => el("path", {d: `M${x} -228 Q${x + 16} -142 ${x} -60`, stroke: "#a8743f", "stroke-width": 5, fill: "none", opacity: .7, "stroke-linecap": "round"}, B));
  el("ellipse", xA({cx: 292, cy: -100, rx: 15, ry: 19, fill: C2, "stroke-width": 5}), B); el("circle", {cx: 300, cy: -100, r: 5.5, fill: "#4a2f17"}, B);   // the round mouth
  el("circle", {cx: 238, cy: -166, r: 8, fill: "#22140a"}, B);                                                                         // an eyespot
  g.wr = el("g", {opacity: 0}, B); [-200, -120, -40, 40, 120, 200].forEach(x => el("path", {d: `M${x} -226 Q${x - 18} -140 ${x} -62`, stroke: "#7a5230", "stroke-width": 7, fill: "none", "stroke-linecap": "round"}, g.wr));
  g.near = el("g", {}, g); legs.filter(l => l[1]).forEach(([x], i) => mkLeg(g.near, x, 1, i));
  // the tun this bear becomes (drawn over the shrunken body)
  g.tun = wTun(g, {sd: o.sd}); op(g.tun, 0);
  g.walk = (ph, amp = 1) => g.legs.forEach(L => { const a = (L.back ? 10 : 16) * amp * Math.sin(ph + L.i * 1.7 + (L.near ? 0 : Math.PI));
    tf(L, `translate(${L.x} ${-66 + 8 * amp * Math.max(0, -Math.cos(ph + L.i * 1.7 + (L.near ? 0 : Math.PI)))}) rotate(${(L.back ? 52 : 0) + a})`); });
  g.tuck = k => { const e = ease(k); tf(g.body, `translate(${20 * e} ${-30 * e}) translate(15 -140) scale(${lerp(1, .5, e)} ${lerp(1, .72, e)}) translate(-15 140)`);
    op(g.wr, ramp(k, .3, .8)); op(g.body, 1 - ramp(k, .72, .95)); op(g.tun, ramp(k, .7, .95));
    g.legs.forEach(L => { tf(L.inner, `translate(${-L.x * .35 * e} ${-30 * e}) scale(${1 - .3 * e} ${1 - .95 * e})`); op(L.inner, 1 - ramp(k, .55, .8)); }); };
  g.walk(0, 0); g.tuck(0); return g; }
function wTun(p, o = {}) { const g = el("g", {}, p), inner = el("g", {transform: o.alone ? "" : "translate(35 -150)"}, g), col = o.grey ? "#b7b2a8" : "#c08a52", dk = o.grey ? "#8d877b" : "#8a5a2b";
  el("path", xA({d: "M-150 -10 C-152 -78 -96 -100 0 -98 C96 -100 152 -78 150 -10 C150 60 96 90 0 88 C-96 90 -150 60 -150 -10 Z", fill: col}), inner);
  [-104, -62, -20, 22, 64, 106].forEach((x, i) => el("path", {d: `M${x} -92 Q${x + (i % 2 ? 14 : -12)} -6 ${x} 84`, stroke: dk, "stroke-width": 6, fill: "none", "stroke-linecap": "round"}, inner));
  [[-60, -50], [30, -60], [80, 30], [-90, 40], [0, 20]].forEach(([x, y]) => el("path", {d: `M${x} ${y} q10 -8 20 0`, stroke: dk, "stroke-width": 4, fill: "none", "stroke-linecap": "round", opacity: .8}, inner));
  el("ellipse", {cx: -50, cy: -62, rx: 60, ry: 14, fill: "#fff", opacity: .3, transform: "rotate(-8 -50 -62)"}, inner);
  el("ellipse", xA({cx: 146, cy: -8, rx: 12, ry: 16, fill: dk, "stroke-width": 4}), inner); return g; }
function wMoss(p, h, o = {}) { const g = el("g", {}, p), n = o.n || Math.max(6, Math.round(h / 34)), L = o.leaf || h * .16, bend = o.bend || 0;
  const C = o.col || "#4caf50", D = "#9a9150"; g.lv = [];
  const pt = k => [bend * h * k * k, -h * k];
  el("path", {d: `M0 0 Q${bend * h * .3} ${-h * .5} ${pt(1)[0]} ${-h}`, stroke: "#5b7f2f", "stroke-width": Math.max(2, h * .018), fill: "none", "stroke-linecap": "round"}, g);
  for (let i = 0; i < n; i++) { const k = .08 + .92 * i / n, [x, y] = pt(k), side = i % 2 ? 1 : -1, s = 1 - .45 * k;
    const lf = el("g", {transform: `translate(${x} ${y})`}, g), inner = el("g", {}, lf);
    const e = el("path", {d: `M0 0 Q${L * .16} ${-L * .45} 0 ${-L} Q${-L * .16} ${-L * .45} 0 0 Z`, fill: C, stroke: "#1e4d1a", "stroke-width": Math.max(1.5, L * .05)}, inner);
    el("path", {d: `M0 ${-L * .08} L0 ${-L * .8}`, stroke: "#2d6a1f", "stroke-width": Math.max(1, L * .025), opacity: .7}, inner);
    g.lv.push({e, inner, side, s, a: side * (48 + 18 * ((i * 37) % 5) / 5)}); }
  g.dry = k => { const c = mix(C, D, k); g.lv.forEach(l => { tf(l.inner, `rotate(${l.a * (1 - .78 * k)}) scale(${l.s * (1 - .12 * k)} ${l.s})`); set(l.e, "fill", c); }); };
  g.dry(o.dry || 0); return g; }
function wCushion(p, w, h, o = {}) { const g = el("g", {}, p); seed = o.sd || 3; g.sh = [];
  el("ellipse", {cx: 0, cy: -h * .28, rx: w * .52, ry: h * .42, fill: o.dark || "#2f6b2a", stroke: INK, "stroke-width": Math.max(3, h * .04)}, g);
  for (let i = 0; i < (o.n || 34); i++) { const x = (rnd() - .5) * w * .95, hh = h * (.5 + .55 * rnd()) * (1 - .5 * Math.abs(x) / (w * .5)), m = wMoss(g, hh, {leaf: hh * .3, n: 6, bend: (rnd() - .5) * .3, col: rnd() < .5 ? "#5cb85c" : "#43a047"});
    tf(m, `translate(${x} ${-h * .05}) rotate(${x / w * 40})`); g.sh.push(m); }
  g.dry = k => g.sh.forEach(m => m.dry(k)); return g; }
function wDrop(p, r, o = {}) { const g = el("g", {}, p);
  el("circle", {r, fill: xGrad([[0, "#e9fbff", .55], [.7, "#9fdcf2", .55], [1, "#5fb7d9", .75]], "radialGradient", {cx: .4, cy: .35, r: .7}), stroke: "#2b7fa8", "stroke-width": Math.max(2, r * .04)}, g);
  if (o.light === true) { el("rect", {x: -r * .42, y: r * .18, width: r * .84, height: r * .26, rx: r * .05, fill: "#6c757d", opacity: .45}, g); el("rect", {x: -r * .3, y: r * .22, width: r * .6, height: r * .06, rx: r * .03, fill: "#fff", opacity: .8}, g); }
  el("ellipse", {cx: -r * .38, cy: -r * .42, rx: r * .2, ry: r * .12, fill: "#fff", opacity: .85, transform: `rotate(-35 ${-r * .38} ${-r * .42})`}, g);
  el("path", {d: `M${r * .5} ${r * .35} Q${r * .62} ${r * .1} ${r * .58} ${-r * .15}`, stroke: "#fff", "stroke-width": r * .05, fill: "none", opacity: .6, "stroke-linecap": "round"}, g); return g; }
function wRain(p, r, col = "#90e0ef") { const g = el("g", {}, p); el("path", {d: `M0 ${-r * 2.2} Q${r * .9} ${-r * .6} ${r} ${r * .1} A${r} ${r} 0 0 1 ${-r} ${r * .1} Q${-r * .9} ${-r * .6} 0 ${-r * 2.2} Z`, fill: col, stroke: "#2b7fa8", "stroke-width": Math.max(2, r * .07)}, g);
  el("ellipse", {cx: -r * .35, cy: -r * .2, rx: r * .16, ry: r * .32, fill: "#fff", opacity: .7}, g); return g; }

/* ====== PART 2: EP19 drawings (rule 9: drawn, but true to the weather and the places) ====== */
// where each scene sits in a Short (1080 x 1920): the scene point (cx, cy) goes to the box centre at scale k
Object.assign(xFIT, {povHail: [810, 470, .85], povFall: [810, 470, .85], povSpin: [810, 480, .95], povSpout: [810, 480, .95], spoutCut: [810, 480, .95],
  hailWorld: [810, 480, .85], inKolkata: [810, 470, .66], tornado: [810, 480, .85], spoutWorld: [810, 480, .85], watchS: [810, 470, .8], subx: [810, 330, .74]});
const SKY = [[0, "#5fa8d3"], [.55, "#bde0fe"], [1, "#fefae0"]];
// a soft glow (blurred circle) that never strobes: the caller sets its opacity
function g19Glow(p, r, col = "#fff3b0") { return el("circle", {r, fill: col, filter: "url(#blur)", opacity: 0}, p); }
// a white flash over the frame kept gentle: at most .45 opacity (never a full white screen), one flash a second at most
const g19Flash = (t, a, d = .5, mx = .42) => (t < a || t > a + d) ? 0 : mx * Math.pow(1 - (t - a) / d, 2);

/* ---------- the East Coast Park beach, looking out to sea (south-east): sky, the morning Sun low over the sea, far ships at anchor,
   the sea with sparkles, the sand, a casuarina tree and the park shelter on the left. g.sky (the sky group), g.sea, g.sand.
   The horizon is at y = 520, the water's edge at y = 760. g.cloud (empty group above the sea, for the storm cloud) at (1160, 330). */
function g19Park(p, o = {}) { const g = el("g", {}, p);
  g.sky = el("g", {}, g); xBg(g.sky, xGrad(o.sky || SKY));
  g.sun = el("g", {transform: "translate(260 300)"}, g); g19Sun(g.sun, 70);   /* 12 Dec: the kit Sun (texture, limb, glow) */
  g.cloud = el("g", {transform: "translate(1160 330)"}, g);
  g.sea = el("g", {}, g); el("rect", {x: -700, y: 520, width: 3300, height: 300, fill: xGrad([[0, "#1d6fa3"], [.6, "#2a9dc4"], [1, "#7fd1e6"]])}, g.sea);
  // ships at anchor far out (Singapore's anchorage off East Coast): small, on the horizon
  [[-60, 1.0], [520, .8], [1500, 1.1], [1720, .7]].forEach(([x, k]) => { const s = el("g", {transform: `translate(${x} 522) scale(${k})`}, g.sea);
    el("path", {d: "M-60 0 L-50 -14 H52 L60 0 Z", fill: "#3d405b"}, s); el("rect", {x: -30, y: -28, width: 22, height: 14, fill: "#e07a5f"}, s); el("rect", {x: 8, y: -24, width: 30, height: 10, fill: "#f2f2f2"}, s); });
  g.spark = []; seed = 41; for (let i = 0; i < 26; i++) g.spark.push({e: el("path", {d: "M-14 0 H14", stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round"}, g.sea), x: -150 + rnd() * 1920, y: 540 + rnd() * 210, p: rnd()});
  g.wave = el("path", {fill: "#fff", opacity: .8}, g.sea);
  g.sand = el("g", {}, g); el("path", {d: "M-700 770 Q300 745 900 762 T2600 760 V2100 H-700 Z", fill: xGrad([[0, "#e9c98f"], [1, "#d9b27a"]])}, g.sand);
  el("path", {d: "M-700 770 Q300 745 900 762 T2600 760", fill: "none", stroke: "#c49a5e", "stroke-width": 10, opacity: .6}, g.sand);
  // the park on the left: a casuarina tree and the park shelter (a hip roof on four posts)
  g.tree = el("g", {transform: "translate(-40 790)"}, g); el("path", xA({d: "M-14 0 L-8 -380 H8 L14 0 Z", fill: "#7f5539", "stroke-width": 5}), g.tree);
  [[0, -420, 120], [-70, -330, 90], [70, -320, 95], [0, -250, 80]].forEach(([x, y, r]) => el("ellipse", xA({cx: x, cy: y, rx: r * .7, ry: r, fill: "#52796f", "stroke-width": 5}), g.tree));
  g.shelter = el("g", {transform: "translate(190 800)"}, g); [-120, 120].forEach(x => el("rect", xA({x: x - 9, y: -230, width: 18, height: 230, fill: "#8d6e63", "stroke-width": 5}), g.shelter));
  el("path", xA({d: "M-190 -220 L0 -330 L190 -220 Z", fill: "#bc4749", "stroke-width": 6}), g.shelter); el("rect", xA({x: -110, y: -70, width: 220, height: 18, rx: 6, fill: "#a1887f", "stroke-width": 4}), g.shelter);
  g.run = t => { g.spark.forEach(s => { const q = (t * .5 + s.p) % 1; tf(s.e, `translate(${s.x} ${s.y}) scale(${Math.sin(q * Math.PI)} 1)`); op(s.e, Math.sin(q * Math.PI) * .8); });
    const w = 6 * Math.sin(t * 1.3); set(g.wave, "d", `M-700 ${760 + w} Q0 ${748 + w} 600 ${758 + w} T1900 ${756 + w} T2600 ${760 + w} V${772 + w} Q1200 ${766 + w} -700 ${774 + w} Z`); };
  g.run(0); return g; }

/* ---------- a cumulus cloud that grows into a cumulonimbus (a thunderstorm cloud) with a flat anvil top. Base flat at y = 0, centred on
   x = 0. g.grow(k): k 0 = a small puffy cloud (about 340 wide, 170 tall), .55 = a tall tower, 1 = the tower (about 900 tall in the
   drawing's own units) with the anvil spreading flat at the top. The base turns grey as it grows. g.glow: a soft light inside (lightning
   in the cloud, set by the caller, never strobing). Drawn as puffs: an ink outline pass under a white pass, so only the outer edge is inked. */
function g19Tower(p, o = {}) { const g = el("g", {}, p), id = "g19t" + (++xUid), cp = el("clipPath", {id}, xDefs()); el("rect", {x: -3000, y: -3000, width: 6000, height: 3000}, cp);
  const C = el("g", {"clip-path": `url(#${id})`}, g), AO = el("path", {fill: INK, stroke: INK, "stroke-width": 14, "stroke-linejoin": "round"}, C), O = el("g", {}, C),
    AF = el("path", {fill: "#eef1f6"}, C), F = el("g", {}, C), TX = el("g", {}, C), S = el("g", {}, C);
  seed = o.sd || 17; const P = [];
  for (let i = 0; i < 46; i++) { const edge = i % 3 !== 2, sg = i % 2 ? 1 : -1; P.push({u: edge ? sg * (.72 + .28 * rnd()) : (rnd() - .5) * 1.1, v: rnd(), r: .17 + .1 * rnd()}); }
  P.push({u: 0, v: 1, r: .26, top: 1}); P.sort((a, b) => a.v - b.v);
  P.forEach(q => { q.o = el("circle", {fill: INK}, O); q.f = el("circle", {}, F); q.a = el("path", {fill: "none", stroke: "#c9d2e0", "stroke-width": 5, "stroke-linecap": "round"}, TX); });
  g.base = el("path", {stroke: INK, "stroke-width": 7, "stroke-linecap": "round"}, g);
  g.glow = g19Glow(S, 220); g.h = 170; g.w = 340; g.aw = 340;
  g.grow = k => { const w = lerp(340, 640, ease(clamp(k / .6))), h = lerp(170, 900, ease(clamp(k / .8))), an = ramp(k, .62, 1), Hc = h * (1 - .1 * an);
    P.forEach(q => { const y = q.top ? -Hc * (1 + .02 * an) : -(.1 + .9 * q.v) * Hc, hw = w * .42 * (1 - .22 * q.v), x = q.u * hw, r = Math.max(.1, q.r * w * (1 - .25 * q.v * an) * (q.top ? lerp(1, .6, an) : 1));
      set(q.o, "cx", x); set(q.o, "cy", y); set(q.o, "r", r + 7); set(q.f, "cx", x); set(q.f, "cy", y); set(q.f, "r", r);
      set(q.f, "fill", mix("#ffffff", o.dark || "#7d8597", clamp((.42 - q.v) * 2.4) * lerp(.3, 1, ease(k))));
      set(q.a, "d", q.v > .25 && Math.abs(q.u) < .9 ? `M${x - r * .75} ${y - r * .25} A${r} ${r} 0 0 1 ${x + r * .75} ${y - r * .25}` : ""); });
    // the anvil: a flat top spreading wide (more to the right, downwind), its underside curving down into the column
    const yT = -h, th = h * .11, xl = -w * .3 - w * .7 * an, xr = w * .3 + w * 1.5 * an;
    const d = `M${xl} ${yT + th * .5} Q${xl} ${yT} ${xl + th * .7} ${yT} L${xr - th * .5} ${yT} Q${xr + th * .4} ${yT + th * .3} ${xr - th * .3} ${yT + th * .85}`
      + ` Q${xr * .5} ${yT + th * 1.2} ${w * .28} ${yT + th * 2.4} L${-w * .28} ${yT + th * 2.4} Q${xl * .5} ${yT + th * 1.2} ${xl} ${yT + th * .5} Z`;
    set(AO, "d", d); set(AF, "d", d); op(AO, ramp(an, 0, .2)); op(AF, ramp(an, 0, .2));
    set(g.base, "d", `M${-w * .42} 0 H${w * .42}`);
    tf(g.glow, `translate(0 ${-h * .55})`); g.h = h; g.w = w; g.aw = xr - xl; };
  g.grow(o.k || 0); return g; }

/* ---------- the waterspout: a grey funnel from the cloud base (y = 0) down to the sea (y = H), wide at the top, narrow below, slightly
   bent; spinning streaks run round it (the air turning). g.set(t, k, o): k 0..1 how far it has come down; o.thin 0..1 thins it (decay);
   o.spray 0..1 the spray ring at its foot (sea water thrown up by the wind); o.spot 0..1 the dark spot and spiral on the water. */
function g19Spout(p, H = 520, o = {}) { const g = el("g", {}, p);
  g.spot = el("g", {transform: `translate(0 ${H})`}, g); el("ellipse", {rx: 90, ry: 16, fill: "#1d3557", opacity: .45}, g.spot);
  g.spiral = el("path", {d: "M0 0 m-70 0 a70 70 0 1 1 140 0 a55 55 0 1 1 -110 0 a40 40 0 1 1 80 0", fill: "none", stroke: "#e0fbfc", "stroke-width": 4, "vector-effect": "non-scaling-stroke", opacity: .8}, el("g", {transform: "scale(1 .19)"}, g.spot));
  g.body = el("path", {fill: xGrad([[0, "#8d99ae"], [.5, "#adb5bd"], [1, "#6c757d"]], "linearGradient", {x1: 0, y1: 0, x2: 1, y2: 0}), stroke: INK, "stroke-width": 5, "stroke-linejoin": "round"}, g);
  g.str = [0, 1, 2, 3, 4].map(() => el("path", {fill: "none", stroke: "#e9ecef", "stroke-width": 4, "stroke-linecap": "round", opacity: .7}, g));
  g.spray = el("g", {transform: `translate(0 ${H})`}, g); seed = 9; g.dots = [];
  for (let i = 0; i < 40; i++) g.dots.push({e: el("circle", {r: 4 + rnd() * 6, fill: "#fff", stroke: "#90e0ef", "stroke-width": 2}, g.spray), a: rnd() * Math.PI * 2, p: rnd(), h: .4 + rnd() * .6});
  g.H = H;
  g.set = (t, k, q = {}) => { const th = q.thin || 0, L = H * clamp(k), top = 66 * (1 - .5 * th), bot = 14 * (1 - .6 * th), bend = (q.bend === undefined ? 26 : q.bend);
    const x = v => bend * Math.sin(v * Math.PI * .9), wv = v => lerp(top, bot, Math.pow(v, .55));
    if (L < 4) { set(g.body, "d", ""); } else {
      const n = 16, Lp = [], Rp = []; for (let i = 0; i <= n; i++) { const v = i / n, y = v * L, vv = y / H; Lp.push(`${(x(vv) - wv(vv)).toFixed(1)} ${y.toFixed(1)}`); Rp.push(`${(x(vv) + wv(vv)).toFixed(1)} ${y.toFixed(1)}`); }
      set(g.body, "d", "M" + Lp.join(" L") + " Q" + `${x(L / H).toFixed(1)} ${(L + bot * 1.2).toFixed(1)} ` + Rp[n] + " L" + Rp.reverse().join(" L") + " Z"); }
    g.str.forEach((e, i) => { const d = []; for (let j = 0; j < 8; j++) { const v = (j / 8 + (t * 1.4 + i / 5)) % 1, y = v * L; if (y > L - 4) break; const vv = y / H, ww = wv(vv); d.push(`${(x(vv) - ww * .85).toFixed(1)} ${(y - 8).toFixed(1)} Q${x(vv).toFixed(1)} ${(y + 10).toFixed(1)} ${(x(vv) + ww * .85).toFixed(1)} ${(y - 8).toFixed(1)}`); }
      set(e, "d", d.length ? "M" + d.join(" M") : ""); op(e, .65 * (1 - th)); });
    const sp = q.spray || 0; tf(g.spray, `translate(${x(1)} ${H})`); g.dots.forEach(d => { const u = (t * .9 + d.p) % 1, r = 30 + 110 * u; tf(d.e, `translate(${Math.cos(d.a + t * 2) * r} ${-Math.sin(Math.PI * u) * 90 * d.h - 6 + Math.sin(d.a + t * 2) * r * .18})`); op(d.e, sp * (1 - u)); });
    op(g.spot, q.spot || 0); tf(g.spiral, `rotate(${-t * 90} 0 0) scale(1 1)`); };
  g.set(0, 0); return g; }

/* ---------- a lightning bolt: a jagged channel from (0,0) down to (dx, dy) with two side branches; a soft lilac glow, a white-yellow core.
   g.show(v) 0..1 (the glow and core fade together; never a hard strobe). */
function g19Bolt(p, dx, dy, sd = 3, w = 1) { const g = el("g", {}, p); seed = sd; const pts = [[0, 0]], n = 9;
  for (let i = 1; i < n; i++) pts.push([dx * i / n + (rnd() - .5) * 120 * w, dy * i / n + (rnd() - .5) * 30]); pts.push([dx, dy]);
  const d = "M" + pts.map(q => q.map(v => v.toFixed(0)).join(" ")).join(" L"); let br = "";
  [3, 6].forEach(i => { const [x, y] = pts[i]; br += ` M${x} ${y} L${x + 70 * (i % 2 ? 1 : -1)} ${y + 60} L${x + 50 * (i % 2 ? 1 : -1)} ${y + 120} L${x + 120 * (i % 2 ? 1 : -1)} ${y + 190}`; });
  g.glow = el("path", {d: d + br, fill: "none", stroke: "#c77dff", "stroke-width": 46 * w, "stroke-linejoin": "round", "stroke-linecap": "round", filter: "url(#blur)", opacity: .9}, g);
  el("path", {d: d + br, fill: "none", stroke: INK, "stroke-width": 20 * w, "stroke-linejoin": "round", "stroke-linecap": "round"}, g);
  el("path", {d: d + br, fill: "none", stroke: "#fff3b0", "stroke-width": 12 * w, "stroke-linejoin": "round", "stroke-linecap": "round"}, g);
  el("path", {d, fill: "none", stroke: "#fff", "stroke-width": 5 * w, "stroke-linejoin": "round", "stroke-linecap": "round"}, g);
  g.pts = pts; g.show = v => op(g, v); g.show(0); return g; }

/* ---------- ice: a six-sided ice crystal (a flat plate) and a soft hail pellet (graupel: a white, lumpy, frosty ball). r = size. */
function g19Crystal(p, r, col = "#e0fbfc") { const g = el("g", {}, p); const P = [0, 1, 2, 3, 4, 5].map(i => [r * Math.cos(i * Math.PI / 3), r * Math.sin(i * Math.PI / 3)]);
  el("path", {d: "M" + P.map(q => q.join(" ")).join(" L") + " Z", fill: col, stroke: "#5390d9", "stroke-width": Math.max(2, r * .1), "stroke-linejoin": "round"}, g);
  el("path", {d: P.map(q => `M0 0 L${q[0] * .7} ${q[1] * .7}`).join(" "), stroke: "#fff", "stroke-width": Math.max(1.5, r * .08), opacity: .9}, g); return g; }
function g19Graupel(p, r, sd = 1) { const g = el("g", {}, p); seed = sd * 7 + 3; const n = 11, P = [];
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, rr = r * (.86 + .22 * rnd()); P.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
  let d = `M${((P[0][0] + P[n - 1][0]) / 2).toFixed(1)} ${((P[0][1] + P[n - 1][1]) / 2).toFixed(1)}`; P.forEach((q, i) => { const nx = P[(i + 1) % n]; d += ` Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${((q[0] + nx[0]) / 2).toFixed(1)} ${((q[1] + nx[1]) / 2).toFixed(1)}`; });
  el("path", {d: d + "Z", fill: xGrad([[0, "#ffffff"], [1, "#d7e3fc"]], "radialGradient", {cx: .35, cy: .3, r: .8}), stroke: "#7b8cde", "stroke-width": Math.max(2, r * .08)}, g);
  for (let i = 0; i < 6; i++) el("circle", {cx: (rnd() - .5) * r, cy: (rnd() - .5) * r, r: r * .1, fill: "#fff", stroke: "#b8c0ff", "stroke-width": 1.5}, g); return g; }
// a hailstone cut in half: clear and cloudy ice in layers like an onion around a small centre; n layers (g.layers(k): how many show, 0..1)
function g19HailCut(p, r, n = 5) { const g = el("g", {}, p); g.L = [];
  for (let i = n; i >= 1; i--) { const rr = r * (.25 + .75 * i / n); g.L.push(el("circle", {r: rr, fill: i % 2 ? "#f8f9fa" : "#caf0f8", stroke: i % 2 ? "#adb5bd" : "#90e0ef", "stroke-width": Math.max(2, r * .025)}, g)); }
  g.L.reverse(); el("circle", {r: r * .16, fill: "#fff", stroke: "#adb5bd", "stroke-width": 3}, g);
  el("circle", {r, fill: "none", stroke: INK, "stroke-width": Math.max(3, r * .04)}, g); el("ellipse", {cx: -r * .45, cy: -r * .5, rx: r * .18, ry: r * .1, fill: "#fff", opacity: .9, transform: `rotate(-35 ${-r * .45} ${-r * .5})`}, g);
  g.layers = k => g.L.forEach((e, i) => op(e, k * n >= i + .2 ? 1 : 0)); g.layers(1); return g; }

/* ---------- YOU: the tiny bit of water, seen from just above and behind (as EP17's water-bear back): a dome along the bottom of the
   frame that shows what state you are in: "vapour" (only a dotted outline: water vapour cannot be seen), "drop" (clear water, a glint),
   "ice" (pale blue, frosty, six-sided facets), "hail" (white, a cloudy layer), "rain" (clear water again). The buddies ride on it (back view). */
function g19You(p) { const g = el("g", {}, p), RX = 600, RY = 340; g.RX = RX; g.RY = RY;
  g.ring = el("ellipse", {rx: RX + 26, ry: RY + 26, fill: "none", stroke: xYou, "stroke-width": 26, opacity: .55}, g);
  g.vap = el("ellipse", {rx: RX, ry: RY, fill: "#ffffff", "fill-opacity": .06, stroke: "#ffffff", "stroke-width": 12, "stroke-dasharray": "4 30", "stroke-linecap": "round"}, g);
  g.drop = el("g", {}, g); el("ellipse", {rx: RX, ry: RY, fill: xGrad([[0, "#e9fbff", .65], [.7, "#90e0ef", .7], [1, "#48cae4", .85]], "radialGradient", {cx: .45, cy: .2, r: .8}), stroke: "#1d6fa3", "stroke-width": 10}, g.drop);
  el("ellipse", {cx: -190, cy: -230, rx: 150, ry: 34, fill: "#fff", opacity: .7, transform: "rotate(-8 -190 -230)"}, g.drop);
  g.ice = el("g", {}, g); el("ellipse", {rx: RX, ry: RY, fill: xGrad([[0, "#ffffff"], [.6, "#d7f3ff"], [1, "#9ad1f0"]], "radialGradient", {cx: .45, cy: .2, r: .8}), stroke: "#3a6ea5", "stroke-width": 10}, g.ice);
  [[-300, -150], [-60, -260], [200, -200], [380, -80], [-420, -40], [60, -120]].forEach(([x, y], i) => el("path", {d: `M${x} ${y} l40 -24 l40 24 l0 46 l-40 24 l-40 -24 Z`, fill: "none", stroke: "#fff", "stroke-width": 6, opacity: .9}, g.ice));
  g.hail = el("g", {}, g); el("ellipse", {rx: RX, ry: RY, fill: xGrad([[0, "#ffffff"], [1, "#dfe7fd"]], "radialGradient", {cx: .45, cy: .2, r: .8}), stroke: "#7b8cde", "stroke-width": 10}, g.hail);
  [.8, .6].forEach(f => el("ellipse", {cy: RY * (1 - f) * .9, rx: RX * f, ry: RY * f, fill: "none", stroke: "#a0c4ff", "stroke-width": 8, opacity: .7}, g.hail));
  g.buds = ["basil", "pip", "momo"].map(w => xBud(g, w, false)); return g; }
// state: "vapour" | "drop" | "ice" | "hail" | "rain" (or a mix [a, b, k]); o.y, o.k, o.op, o.rot
function g19YouRun(g, t, state, o = {}) { const k = o.k || 1, x = o.x === undefined ? 810 : o.x, y = (o.y === undefined ? 1060 + g.RY * k * .42 : o.y) + (SHORT ? (o.sy === undefined ? 260 : o.sy) : 0) + 4 * Math.sin(t * 1.4);   /* o.sy: a Short's own drop (12 Dec) */
  tf(g, `translate(${x} ${y}) rotate(${o.rot || 0}) scale(${k})`); op(g, o.op === undefined ? 1 : o.op);
  const lv = {vapour: 0, drop: 0, ice: 0, hail: 0}; if (Array.isArray(state)) { lv[state[0] === "rain" ? "drop" : state[0]] += 1 - state[2]; lv[state[1] === "rain" ? "drop" : state[1]] += state[2]; } else lv[state === "rain" ? "drop" : state] = 1;
  op(g.vap, lv.vapour); op(g.drop, lv.drop); op(g.ice, lv.ice); op(g.hail, lv.hail); set(g.vap, "stroke-dashoffset", -t * 20);
  // 12 Dec (teacher: the buddies never change pose on the ride): they lean against the dome's tilt and sway, and on the journey's big moments
  // (window.YOU_REACT, set in pov.js: [segment, word or seconds, length, pose]) they turn round to react (surprised / cheer), one after another
  const R = g19YouReact(t);
  [-.5, -.18, .14].forEach((f, i) => { const bx = f * g.RX, by = -g.RY * Math.sqrt(1 - f * f), P = R && t >= R[0] + i * .14 && t < R[1] + i * .1 ? R[2] : "back";
    xShow(g.buds[i], bx, by + 12, (o.h || 190), P, t, {bob: 2.5, op: o.budOp === undefined ? 1 : o.budOp, rot: -(o.rot || 0) * .8 + 2.5 * Math.sin(t * .9 + i * 1.9)}); }); }
function g19YouReact(t) { for (const [id, at, d, pose] of (window.YOU_REACT || [])) { const sg = xSeg(id); if (!sg) continue;
    const a = typeof at === "string" ? (TL.cues[id] && TL.cues[id][at] !== undefined ? TL.cues[id][at] : null) : sg.t0 + at; if (a === null) continue;
    if (t >= a - .05 && t < a + d + .4) return [a, a + d, pose]; } return null; }

/* ---------- a thermometer (a red line in a tube; g.at(v) with v in degrees C from -40 to +40); label beside it */
function g19Thermo(p, h = 360) { const g = el("g", {}, p);
  el("rect", xA({x: -26, y: -h, width: 52, height: h, rx: 26, fill: "#fff"}), g); el("circle", xA({cy: 18, r: 44, fill: "#e63946"}), g);
  g.col = el("rect", {x: -12, y: -h * .5, width: 24, height: h * .5 + 10, rx: 12, fill: "#e63946"}, g);
  const zy = -h * .5; el("path", {d: `M26 ${zy} H62`, stroke: INK, "stroke-width": 6}, g); xT(g, 120, zy + 14, "0 °C", 40, INK);
  for (let i = 1; i < 8; i++) el("path", {d: `M10 ${-h * i / 8} H26`, stroke: INK, "stroke-width": 3}, g);
  g.at = v => { const top = zy - (v / 40) * (h * .45); set(g.col, "y", top); set(g.col, "height", 10 - top); set(g.col, "fill", v < 0 ? "#4361ee" : "#e63946"); }; g.at(20); return g; }

/* ---------- a map pin (red teardrop with a white dot), its point at (0, 0); and a label chip */
function g19Pin(p, col = "#e63946", s = 1) { const g = el("g", {}, p), i = el("g", {transform: `scale(${s})`}, g);
  el("path", {d: "M0 0 C-14 -26 -30 -40 -30 -62 A30 30 0 1 1 30 -62 C30 -40 14 -26 0 0 Z", fill: col, stroke: "#fff", "stroke-width": 6}, i);
  el("path", {d: "M0 0 C-14 -26 -30 -40 -30 -62 A30 30 0 1 1 30 -62 C30 -40 14 -26 0 0 Z", fill: "none", stroke: INK, "stroke-width": 2.5}, i); el("circle", {cy: -62, r: 11, fill: "#fff"}, i); return g; }
const g19PinRun = (g, x, y, t, a, s = 1) => { const k = Math.max(0, pop(t, a, .4)); tf(g, `translate(${x} ${y - 50 * (1 - ramp(t, a, a + .3))}) scale(${s * k})`); op(g, ramp(t, a - .05, a + .1)); };
function g19Label(p, text, col = INK, fs = 40, bg = "#fff") { if (SHORT) fs = Math.max(fs * 1.3, 50);   // 12 Dec: Shorts text at least 36 px after the scene is scaled down
  const g = el("g", {}, p), w = text.length * fs * .56 + 40;
  el("rect", {x: -w / 2, y: -fs * .95, width: w, height: fs * 1.35, rx: fs * .4, fill: bg, stroke: INK, "stroke-width": 4, filter: "url(#sh)"}, g);
  tx(g, {x: 0, y: fs * .02, "text-anchor": "middle", "font-size": fs, "font-weight": 700, fill: col}, text); return g; }

/* ---------- the GLOBE: a real orthographic globe from Natural Earth (GEO19.GLOBE, lon/lat rings), radius R, centred at (0, 0).
   g.view(lon0, lat0) turns it so (lon0, lat0) faces us; points behind it are pulled to the rim. Land green, India and the USA can be
   lit (g.lit(inK, usK)). g.P(lon, lat) -> [x, y, front?] for pins. Graticule every 15 degrees. */
function g19Globe(p, R = 380) { const g = el("g", {}, p), id = "g19g" + (++xUid), cp = el("clipPath", {id}, xDefs()); el("circle", {r: R}, cp);
  el("circle", {r: R + 30, fill: "#4cc9f0", opacity: .35, filter: "url(#blur)"}, g);
  const C = el("g", {"clip-path": `url(#${id})`}, g); el("circle", {r: R, fill: xGrad([[0, "#4fb3e8"], [1, "#0b4f8a"]], "radialGradient", {cx: .4, cy: .35, r: .75})}, C);
  g.grat = el("path", {fill: "none", stroke: "#fff", "stroke-width": 1.5, opacity: .22}, C);
  g.w = el("path", {fill: "#8fd18f", stroke: "#2d5a3d", "stroke-width": 1.6, "stroke-linejoin": "round"}, C);
  g.in = el("path", {fill: "#8fd18f", stroke: "#2d5a3d", "stroke-width": 1.6, "stroke-linejoin": "round"}, C);
  g.us = el("path", {fill: "#8fd18f", stroke: "#2d5a3d", "stroke-width": 1.6, "stroke-linejoin": "round"}, C);
  el("circle", {r: R, fill: xGrad([[.55, "#000", 0], [1, "#000", .5]], "radialGradient", {cx: .4, cy: .35, r: .75})}, C);
  el("circle", {r: R, fill: "none", stroke: INK, "stroke-width": 6}, g); g.top = el("g", {}, g); g.R = R;
  const rad = Math.PI / 180; let L0 = 0, P0 = 0, sP0 = 0, cP0 = 1;
  g.P = (lon, lat) => { const l = (lon - L0) * rad, ph = lat * rad, cc = sP0 * Math.sin(ph) + cP0 * Math.cos(ph) * Math.cos(l);
    let x = R * Math.cos(ph) * Math.sin(l), y = -R * (cP0 * Math.sin(ph) - sP0 * Math.cos(ph) * Math.cos(l));
    if (cc < 0) { const m = Math.hypot(x, y) || 1; x = x / m * R; y = y / m * R; } return [x, y, cc >= 0, cc]; };
  const ring = r => { let s = "", vis = 0; for (let i = 0; i < r.length; i += 2) { const q = g.P(r[i], r[i + 1]); if (q[2]) vis++; s += (i ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); } return vis ? s + "Z" : ""; };
  g.view = (lon0, lat0) => { L0 = lon0; P0 = lat0; sP0 = Math.sin(P0 * rad); cP0 = Math.cos(P0 * rad);
    ["w", "in", "us"].forEach(k => set(g[k], "d", GEO19.GLOBE[k].map(ring).join("")));
    let d = ""; for (let la = -75; la <= 75; la += 15) { let s = "", pen = 0; for (let lo = -180; lo <= 180; lo += 5) { const q = g.P(lo, la); if (q[2]) { s += (pen ? "L" : "M") + q[0].toFixed(0) + " " + q[1].toFixed(0); pen = 1; } else pen = 0; } d += s; }
    for (let lo = -180; lo < 180; lo += 15) { let s = "", pen = 0; for (let la = -85; la <= 85; la += 5) { const q = g.P(lo, la); if (q[2]) { s += (pen ? "L" : "M") + q[0].toFixed(0) + " " + q[1].toFixed(0); pen = 1; } else pen = 0; } d += s; }
    set(g.grat, "d", d); };
  g.lit = (a, b) => { set(g.in, "fill", mix("#8fd18f", "#ffd166", a)); set(g.us, "fill", mix("#8fd18f", "#ffd166", b)); };
  // a pin on the globe: shown only on the front face
  g.pin = (lon, lat, col, label, o = {}) => { const q = el("g", {}, g.top); q.p = g19Pin(q, col, o.s || .9); q.l = label ? g19Label(q, label, INK, o.fs || 34) : null; q.ll = [lon, lat]; q.dx = o.dx || 0; q.dy = o.dy || -110; if (q.l) tf(q.l, `translate(${q.dx} ${q.dy})`); return q; };
  g.pinRun = (q, t, a, o = {}) => { const [x, y, f, cc] = g.P(q.ll[0], q.ll[1]), k = Math.max(0, pop(t, a, .4)) * ramp(cc, .05, .25); tf(q, `translate(${x} ${y})`); tf(q.p, `scale(${k})`); op(q, f && t > a - .05 ? 1 : 0); if (q.l) op(q.l, ramp(t, a + .15, a + .4) * ramp(cc, .1, .3) * (o.lab === undefined ? 1 : o.lab)); };
  g.view(103.8, 1.35); g.lit(0, 0); return g; }
// the shortest way round between two longitudes, or the long way east when asked (Singapore -> USA across the Pacific)
const g19Lon = (a, b, k, east) => { let d = b - a; if (east) { while (d < 0) d += 360; } else { while (d > 180) d -= 360; while (d < -180) d += 360; } return a + d * k; };

/* ---------- a flat map from geo19 (SG / IN / US): sea, all land, the country lit, extra shapes; drawn across the whole screen */
function g19Map(p, M, o = {}) { const g = el("g", {}, p);
  el("rect", {x: -700, y: -900, width: 3300, height: 3000, fill: o.sea || "#48cae4"}, g);
  for (let i = 0; i < 9; i++) el("path", {d: `M${-100 + i * 230} ${80 + (i % 3) * 330} q20 -12 40 0 t40 0`, fill: "none", stroke: "#fff", "stroke-width": 4, opacity: .3}, g);
  g.land = el("path", {d: M.land, fill: o.land || "#b7e4c7", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round"}, g);
  if (o.main) g.main = el("path", {d: M[o.main], fill: o.mainCol || "#95d5b2", stroke: INK, "stroke-width": 3.5, "stroke-linejoin": "round"}, g);
  if (o.lines) g.lines = el("path", {d: M[o.lines], fill: "none", stroke: INK, "stroke-width": 1.6, opacity: .45}, g);
  return g; }

/* ---------- people and things for the safety scenes (plain, kind drawings; no real person, no logo) */
// a person in side or front view (a plain figure): o.col shirt, o.skin, o.h height; o.kid smaller; facing right
function g19Person(p, o = {}) { const g = el("g", {}, p), s = (o.h || 300) / 300, SK = o.skin || "#e0ac69", C = o.col || "#4361ee", L = o.legs || "#1d3557";
  const i = el("g", {transform: `scale(${s})`}, g); g.i = i;
  g.legB = el("g", {}, i); el("rect", xA({x: -16, y: -110, width: 30, height: 110, rx: 14, fill: L, "stroke-width": 5}), g.legB);
  g.legF = el("g", {}, i); el("rect", xA({x: -14, y: -110, width: 30, height: 110, rx: 14, fill: L, "stroke-width": 5}), g.legF);
  el("rect", xA({x: -40, y: -230, width: 80, height: 130, rx: 30, fill: C, "stroke-width": 5}), i);
  g.arm = el("g", {transform: "translate(0 -210)"}, i); el("rect", xA({x: -12, y: 0, width: 24, height: 96, rx: 12, fill: SK, "stroke-width": 5}), g.arm); el("rect", xA({x: -15, y: -6, width: 30, height: 46, rx: 14, fill: C, "stroke-width": 5}), g.arm);
  el("circle", xA({cy: -280, r: 48, fill: SK, "stroke-width": 5}), i); if (o.hair !== false) el("path", xA({d: "M-48 -284 Q-50 -340 0 -332 Q50 -340 48 -290 Q30 -312 0 -310 Q-30 -312 -48 -284 Z", fill: o.hairCol || "#2b2118", "stroke-width": 5}), i);
  el("circle", {cx: 20, cy: -284, r: 6, fill: INK}, i); el("path", {d: "M14 -258 Q24 -250 34 -258", stroke: INK, "stroke-width": 4, fill: "none", "stroke-linecap": "round"}, i);
  g.walk = ph => { tf(g.legF, `rotate(${18 * Math.sin(ph)} 0 -110)`); tf(g.legB, `rotate(${-18 * Math.sin(ph)} 0 -110)`); tf(g.arm, `translate(0 -210) rotate(${-14 * Math.sin(ph)})`); }; g.walk(0); return g; }
// a phone (portrait), screen 300 x 520 at (0, 0) centre; g.scr is the screen group (clipped)
function g19Phone(p) { const g = el("g", {}, p); el("rect", xA({x: -175, y: -320, width: 350, height: 640, rx: 46, fill: "#22223b", "stroke-width": 8}), g);
  const id = "g19ph" + (++xUid), cp = el("clipPath", {id}, xDefs()); el("rect", {x: -150, y: -260, width: 300, height: 520, rx: 16}, cp);
  g.scr = el("g", {"clip-path": `url(#${id})`}, g); el("rect", {x: -150, y: -260, width: 300, height: 520, fill: "#f8f9fa"}, g.scr);
  el("rect", {x: -40, y: -300, width: 80, height: 14, rx: 7, fill: "#4a4e69"}, g); return g; }
// a small boat (a fishing boat with a cabin), facing right; g.wake for the white wake behind
function g19Boat(p) { const g = el("g", {}, p); g.wake = el("path", {d: "M-80 6 Q-200 0 -320 20 Q-200 14 -80 18 Z", fill: "#fff", opacity: .85}, g);
  el("path", xA({d: "M-90 -20 H110 L80 20 H-80 Z", fill: "#e9c46a", "stroke-width": 5}), g); el("rect", xA({x: -40, y: -64, width: 70, height: 44, rx: 6, fill: "#f8f9fa", "stroke-width": 5}), g);
  el("rect", {x: -28, y: -54, width: 20, height: 16, fill: "#90e0ef"}, g); el("rect", {x: 0, y: -54, width: 20, height: 16, fill: "#90e0ef"}, g); el("path", {d: "M-80 4 H100", stroke: "#e76f51", "stroke-width": 7}, g); return g; }
// a volleyball (about 21 cm across) and a hailstone at the same scale: k = px per cm
function g19Volleyball(p, r) { const g = el("g", {}, p); el("circle", xA({r, fill: "#fffcf2", "stroke-width": Math.max(3, r * .04)}), g);
  [[0, "#ffd60a"], [120, "#4361ee"], [240, "#fffcf2"]].forEach(([a, c]) => el("path", {d: `M0 0 Q${r * .55} ${-r * .25} ${r * .45} ${-r * .9} A${r} ${r} 0 0 1 ${r * .98} ${r * .2} Q${r * .5} ${r * .05} 0 0 Z`, fill: c, stroke: INK, "stroke-width": Math.max(2, r * .025), transform: `rotate(${a})`}, g));
  el("circle", {r, fill: "none", stroke: INK, "stroke-width": Math.max(3, r * .04)}, g); return g; }
function g19BigHail(p, r) { const g = el("g", {}, p); seed = 88; const n = 14, P = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, rr = r * (.9 + .16 * rnd()); P.push([Math.cos(a) * rr, Math.sin(a) * rr * .96]); }
  let d = `M${((P[0][0] + P[n - 1][0]) / 2).toFixed(1)} ${((P[0][1] + P[n - 1][1]) / 2).toFixed(1)}`; P.forEach((q, i) => { const nx = P[(i + 1) % n]; d += ` Q${q[0].toFixed(1)} ${q[1].toFixed(1)} ${((q[0] + nx[0]) / 2).toFixed(1)} ${((q[1] + nx[1]) / 2).toFixed(1)}`; });
  el("path", {d: d + "Z", fill: xGrad([[0, "#ffffff"], [.6, "#e3f2fd"], [1, "#b3d7f2"]], "radialGradient", {cx: .35, cy: .3, r: .85}), stroke: INK, "stroke-width": Math.max(3, r * .035)}, g);
  [.72, .48].forEach(f => el("circle", {r: r * f, fill: "none", stroke: "#a0c4ff", "stroke-width": Math.max(2, r * .03), opacity: .55}, g));
  el("ellipse", {cx: -r * .4, cy: -r * .45, rx: r * .2, ry: r * .1, fill: "#fff", opacity: .9, transform: `rotate(-35 ${-r * .4} ${-r * .45})`}, g); return g; }
// a ruler in inches (top) and centimetres (bottom), L inches long, k px per cm
function g19Ruler(p, inches, k) { const g = el("g", {}, p), W = inches * 2.54 * k;
  el("rect", xA({x: -20, y: -70, width: W + 40, height: 140, rx: 10, fill: "#ffe8a3", "stroke-width": 5}), g);
  for (let i = 0; i <= inches; i++) { const x = i * 2.54 * k; el("path", {d: `M${x} -70 V${i % 4 === 0 ? -22 : -40}`, stroke: INK, "stroke-width": 4}, g); if (i % 2 === 0) xT(g, x, -2, String(i), SHORT ? 40 : 24, INK); }
  for (let c = 0; c <= Math.floor(inches * 2.54); c++) { const x = c * k; el("path", {d: `M${x} 70 V${c % 5 === 0 ? 30 : 50}`, stroke: INK, "stroke-width": c % 5 === 0 ? 4 : 2.5}, g); if (c % 5 === 0) xT(g, x, SHORT ? 34 : 26, String(c), SHORT ? 40 : 22, INK); }
  xT(g, W + 70, -28, "in", SHORT ? 50 : 30, INK); xT(g, W + 70, 50, "cm", SHORT ? 50 : 30, INK); return g; }
// a grey cloud base (flat bottom, lumpy top), w wide, its base at y = 0
function g19Base(p, w, col = "#6c757d", sd = 5) { const g = el("g", {}, p); seed = sd; const id = "g19b" + (++xUid), cp = el("clipPath", {id}, xDefs()); el("rect", {x: -w, y: -2000, width: 2 * w, height: 2000}, cp);
  const c = el("g", {"clip-path": `url(#${id})`}, g), O = el("g", {}, c), F = el("g", {}, c);
  for (let i = 0; i < 14; i++) { const x = -w / 2 + i * w / 13, r = w * (.07 + .04 * rnd()); el("circle", {cx: x, cy: -r * .5, r: r + 6, fill: INK}, O); el("circle", {cx: x, cy: -r * .5, r, fill: col}, F); }
  el("rect", {x: -w / 2, y: -w * .05, width: w, height: w * .05 + 2, fill: col}, F); el("path", {d: `M${-w / 2} 0 H${w / 2}`, stroke: INK, "stroke-width": 6}, g); return g; }
// a puffy white cloud, w wide, base at y = 0
function g19Puff(p, w, sd = 3, col = "#fff") { const g = el("g", {}, p); seed = sd; const id = "g19p" + (++xUid), cp = el("clipPath", {id}, xDefs()); el("rect", {x: -w, y: -2000, width: 2 * w, height: 2000 + 4}, cp);
  const c = el("g", {"clip-path": `url(#${id})`}, g), O = el("g", {}, c), F = el("g", {}, c);
  const P = [[-.36, .18, .2], [-.14, .34, .27], [.12, .3, .25], [.34, .16, .19], [0, .14, .3]]; P.forEach(([u, v, r]) => { const R = r * w * (.9 + .2 * rnd()); el("circle", {cx: u * w, cy: -v * w, r: R + 6, fill: INK}, O); el("circle", {cx: u * w, cy: -v * w, r: R, fill: col}, F); });
  el("rect", {x: -w * .46, y: -w * .12, width: w * .92, height: w * .12 + 2, fill: col}, F); el("path", {d: `M${-w * .46} 0 H${w * .46}`, stroke: INK, "stroke-width": 6}, g); return g; }
