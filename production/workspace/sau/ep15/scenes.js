/* ep15/scenes.js: TheOneApp, Explored EP15 "Virus vs Bacteria! Why won't the doctor give antibiotics for a cold?" (the narrated scenes
   outside the journey; the BE THE THING journey is in ep15/pov.js). Load after common.js, ep15/kid15.js (the series pupil),
   ep15/spr15.js (buddy pictures), ep15/mouth15.js (lip-sync). Built from ep15/SCRIPT.md.
   Rule 9: the germs are true to shape and to scale against each other (TB rod 3 um long, measles virus 0.2 um across, white blood cell
   about 21 um), with NO faces. Rule 10: one kind of label per row. Rule 3: gentle (no patients' faces in pain, no needles close up).
   House rules: cut, don't pan (a scene changes its picture with clean cuts on Heart's words, never inside a buddy's line); no still picture
   over 10 s; buddies are the teacher's plain paintings; comic sound-words SPLIT!, SCRUB SCRUB!, BOING! (thick dark outline). */

/* ---------- helpers (x = EP15) ---------- */
const xA = (a, b) => Object.assign({stroke: INK, "stroke-width": 6, "stroke-linejoin": "round", "stroke-linecap": "round"}, a, b || {});
const xDefs = () => $("v").querySelector("defs"); let xUid = 0;
function xGrad(stops, kind = "linearGradient", attrs = {x1: 0, y1: 0, x2: 0, y2: 1}) { const id = "xg" + (++xUid), g = el(kind, Object.assign({id}, attrs), xDefs());
  stops.forEach(([o, c, a]) => el("stop", {offset: o, "stop-color": c, "stop-opacity": a === undefined ? 1 : a}, g)); return `url(#${id})`; }
const xT = (p, x, y, s, fs = 40, fill = "#fff", o = {}) => tx(p, Object.assign({x, y, "text-anchor": "middle", "font-size": fs, "font-weight": 700, fill, class: fill === INK ? "" : "out", "stroke-width": fs * .2}, o), s);
const xPop = (e, x, y, t, a, s = 1, r = 0) => { tf(e, `translate(${x} ${y}) rotate(${r}) scale(${s * Math.max(0, pop(t, a))})`); op(e, ramp(t, a - .05, a + .1)); };
function xClip(p, shape) { const id = "xc" + (++xUid), cp = el("clipPath", {id}, xDefs()); el(shape[0], shape[1], cp); return el("g", {"clip-path": `url(#${id})`}, p); }
const xHash = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
const xSeg = id => TL.segs.find(s => s.id === id);
// a cut: shot k of a scene is shown while t is in [a, b) (instant, no fade: the house rule "cut, don't pan")
const xIn = (t, a, b) => t >= a && t < b;
const xVis = (e, v) => set(e, "opacity", v ? 1 : 0);
// scenes draw on the whole screen (x -150..1770, y -60..1020, centre 810, 480). In a Short (1080 x 1920) the 1200 x 900 box shows
// x 0..1200 of a fitted view: each scene used in a Short says which point (cx, cy) goes to the box centre, at scale k.
const xFIT = {povShrink: [810, 470, 1], povRod: [810, 470, 1], povSplit: [810, 470, 1], povVirus: [810, 470, .86], povCopy: [720, 470, .9],
  povGrow: [810, 470, .92], clinic: [810, 470, .78], sgCanteen: [780, 470, .78]};
const xWhole = s => { const g = el("g", {}, s.stage), f = xFIT[s.name] || (SHORT ? [810, 470, .62] : null); if (SHORT && f) tf(g, `translate(600 450) scale(${f[2]}) translate(${-f[0]} ${-f[1]})`); return g; };
// a full-screen backdrop (big enough for the Shorts' taller view)
const xBg = (p, fill) => el("rect", {x: -700, y: -900, width: 3300, height: 3000, fill}, p);
// "this is you": a soft coloured edge round the first-person view
function xVig(p, col, a = .55) { const id = "xv" + (++xUid), g = el("radialGradient", {id, cx: .5, cy: .5, r: .5}, xDefs());
  el("stop", {offset: .6, "stop-color": col, "stop-opacity": 0}, g); el("stop", {offset: 1, "stop-color": col, "stop-opacity": a}, g);
  const w = SHORT ? 1500 : 2050, h = SHORT ? 2500 : 1200; return el("rect", {x: 810 - w / 2, y: 480 - h / 2, width: w, height: h, fill: `url(#${id})`}, p); }
const xYou = "#FFC83A";
function xYouTag(p, text) { const g = el("g", {}, p); const w = text.length * 21 + 80;
  el("rect", {x: -w / 2, y: -36, width: w, height: 72, rx: 36, fill: xYou, stroke: INK, "stroke-width": 6, filter: "url(#sh)"}, g);
  tx(g, {x: 0, y: 14, "text-anchor": "middle", "font-size": 40, "font-weight": 700, fill: INK}, text); return g; }
// a comic sound-word in the air (house rule: big, bold, thick dark outline, never on a face or a key word)
function xWord(p, text, col = "#ffd60a", fs = 120) { const g = el("g", {}, p); tx(g, {x: 0, y: fs * .36, "text-anchor": "middle", "font-size": fs, "font-weight": 700, fill: col, class: "out", "stroke-width": fs * .24, "letter-spacing": 4}, text); return g; }
const xWordRun = (g, x, y, t, a, d = 1.3, r = -6) => { const k = Math.max(0, pop(t, a, .3)); tf(g, `translate(${x} ${y}) rotate(${r}) scale(${k * (1 + .05 * Math.sin((t - a) * 18) * (1 - ramp(t, a, a + .6)))})`); op(g, on(t, a - .02, a + d, .15)); };
// a tick and a cross (a wrong idea is shown with a cross at the START, never a strike-out)
function xTick(p, r = 34, col = "#06d6a0") { const g = el("g", {}, p), d = `M${-r} ${r * .1} L${-r * .3} ${r * .8} L${r} ${-r * .8}`;
  el("path", {d, fill: "none", stroke: INK, "stroke-width": r * .55, "stroke-linecap": "round", "stroke-linejoin": "round"}, g); el("path", {d, fill: "none", stroke: col, "stroke-width": r * .32, "stroke-linecap": "round", "stroke-linejoin": "round"}, g); return g; }
function xCross(p, r = 30, col = "#e63946") { const g = el("g", {}, p), d = `M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}`;
  el("path", {d, fill: "none", stroke: INK, "stroke-width": r * .6, "stroke-linecap": "round"}, g); el("path", {d, fill: "none", stroke: col, "stroke-width": r * .36, "stroke-linecap": "round"}, g); return g; }

/* ---------- the germs, true to shape (no faces, no monster features) ---------- */
// TB bacterium (Mycobacterium tuberculosis, SEM look): a smooth, pale, slightly curved rod; len = its length on screen
function xRod(p, len, col = "#efe2c4") { const g = el("g", {}, p); const w = Math.max(6, len * .14);
  g.o = el("path", {fill: "none", stroke: INK, "stroke-width": w + Math.max(3, len * .02), "stroke-linecap": "round"}, g);
  g.f = el("path", {fill: "none", stroke: col, "stroke-width": w, "stroke-linecap": "round"}, g);
  g.h = el("path", {fill: "none", stroke: "#fff", "stroke-width": w * .22, "stroke-linecap": "round", opacity: .75}, g);
  g.set = (L, bend = .08) => { const d = `M${-L / 2} 0 Q0 ${-L * bend} ${L / 2} 0`; set(g.o, "d", d); set(g.f, "d", d);
    set(g.h, "d", `M${-L / 2 + w * .5} ${-w * .22} Q0 ${-L * bend - w * .22} ${L / 2 - w * .5} ${-w * .22}`); };
  g.col = c => set(g.f, "stroke", c); g.set(len); return g; }
// measles virus: a round (slightly uneven) enveloped ball with a fine fringe of short surface spikes; r = radius on screen
function xVirus(p, r, sd = 1) { const g = el("g", {}, p); seed = sd * 97 + 5;
  if (r >= 9) { const n = Math.round(Math.min(40, r * 1.2)); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + rnd() * .1, r0 = r * .96, r1 = r * 1.2;
    el("line", {x1: Math.cos(a) * r0, y1: Math.sin(a) * r0, x2: Math.cos(a) * r1, y2: Math.sin(a) * r1, stroke: "#6a2c91", "stroke-width": Math.max(1.4, r * .07), "stroke-linecap": "round"}, g); } }
  el("ellipse", {rx: r, ry: r * (.92 + .08 * rnd()), fill: "#cdb4f0", stroke: INK, "stroke-width": Math.max(1.5, r * .09)}, g);
  if (r >= 9) el("ellipse", {cx: -r * .3, cy: -r * .32, rx: r * .28, ry: r * .18, fill: "#fff", opacity: .55}, g);
  return g; }
// a white blood cell (a defender): a soft round cell with ruffled edges and a faint nucleus; no face (it is a cell)
function xWBC(p, r, sd = 3, badge = false) { const g = el("g", {}, p); seed = sd;
  const P = []; for (let k = 0; k < 28; k++) { const an = k / 28 * Math.PI * 2, rr = r * (.94 + .1 * rnd()); P.push([Math.cos(an) * rr, Math.sin(an) * rr]); }
  const d = `M${(P[27][0] + P[0][0]) / 2} ${(P[27][1] + P[0][1]) / 2} ` + P.map((q, k) => { const n = P[(k + 1) % 28]; return `Q${q[0]} ${q[1]} ${(q[0] + n[0]) / 2} ${(q[1] + n[1]) / 2}`; }).join(" ") + " Z";
  el("path", {d, fill: xWBC.g || (xWBC.g = xGrad([[0, "#ffffff"], [.7, "#f3effd"], [1, "#d9d0f5"]], "radialGradient", {cx: .42, cy: .38, r: .7})), stroke: INK, "stroke-width": Math.max(3, r * .035)}, g);
  el("path", {d: `M${-r * .32} ${-r * .05} q${r * .15} ${-r * .3} ${r * .34} ${-r * .12} q${r * .2} ${-r * .16} ${r * .28} ${r * .12} q${-r * .02} ${r * .3} ${-r * .3} ${r * .24} q${-r * .3} ${r * .06} ${-r * .32} ${-r * .24} Z`, fill: "#b8a6e6", opacity: .55}, g);
  for (let i = 0; i < 14; i++) { const a = rnd() * 6.28, rr = r * (.2 + .6 * rnd()); el("circle", {cx: Math.cos(a) * rr, cy: Math.sin(a) * rr, r: r * .03, fill: "#9d8bd6", opacity: .5}, g); }
  if (badge) { g.b = el("g", {}, g); el("rect", xA({x: -r * .55, y: -r * 1.38, width: r * 1.1, height: r * .5, rx: r * .12, fill: "#fffaf0", "stroke-width": 4}), g.b);
    tf(xRod(g.b, r * .34), `translate(${-r * .26} ${-r * 1.13})`); tf(xVirus(g.b, r * .07, 2), `translate(${r * .05} ${-r * 1.13})`);
    tf(xTick(g.b, r * .1), `translate(${r * .33} ${-r * 1.13})`); }
  return g; }
// a plain body cell (an air-sac lining cell): round, with its nucleus; labelled "body cell" where it is shown
function xCell(p, r, sd = 5) { const g = el("g", {}, p); g.wall = blob(g, r, "#ffd5c2", sd); set(g.wall, "stroke-width", Math.max(4, r * .02));
  el("circle", {cx: r * .1, cy: r * .05, r: r * .3, fill: "#e8a393", stroke: "#b5654f", "stroke-width": 4}, g); return g; }

/* ---------- people (simple, friendly; no patient shown sick or in pain) ---------- */
function xPerson(p, o = {}) { const g = el("g", {}, p), skin = o.skin || "#e0ac69";
  if (o.legs !== false) [-26, 26].forEach(x => { el("rect", xA({x: x - 19, y: -10, width: 38, height: 160, rx: 14, fill: o.trousers || "#34495e", "stroke-width": 5}), g);
    el("path", xA({d: `M${x - 22} 146 H${x + 22 + (x > 0 ? 16 : 0)} Q${x + 30 + (x > 0 ? 16 : 0)} 150 ${x + 28 + (x > 0 ? 16 : 0)} 168 H${x - 22 - (x < 0 ? 16 : 0)} Q${x - 30 - (x < 0 ? 16 : 0)} 150 ${x - 22} 146 Z`, fill: "#222", "stroke-width": 4}), g); });
  el("path", xA({d: "M-58 0 Q-62 -150 -40 -190 Q0 -210 40 -190 Q62 -150 58 0 Z", fill: o.shirt || "#4cc9f0", "stroke-width": 5}), g);
  if (o.coat) { el("path", xA({d: "M-60 0 Q-64 -150 -42 -192 L-10 -200 L-14 0 Z M60 0 Q64 -150 42 -192 L10 -200 L14 0 Z", fill: "#fff", "stroke-width": 5}), g); }
  el("rect", xA({x: -12, y: -222, width: 24, height: 26, fill: skin, "stroke-width": 4}), g);
  el("circle", xA({cx: 0, cy: -262, r: 50, fill: skin, "stroke-width": 5}), g);
  el("path", xA({d: o.long ? "M-52 -250 Q-60 -322 0 -318 Q60 -322 52 -250 Q58 -200 46 -190 Q40 -250 30 -282 Q0 -296 -30 -282 Q-40 -250 -46 -190 Q-58 -200 -52 -250 Z" : "M-50 -262 Q-56 -318 0 -316 Q56 -318 50 -262 Q36 -290 0 -292 Q-36 -290 -50 -262 Z", fill: o.hair || "#2b2118", "stroke-width": 4}), g);
  if (o.cap) el("path", xA({d: "M-40 -300 Q0 -330 40 -300 L36 -286 H-36 Z", fill: "#fff", "stroke-width": 4}), g);
  [-17, 17].forEach(x => el("circle", {cx: x, cy: -266, r: 5.5, fill: INK}, g));
  if (o.mask) el("path", xA({d: "M-34 -252 Q0 -262 34 -252 L30 -226 Q0 -214 -30 -226 Z", fill: "#a8dadc", "stroke-width": 3.5}), g);
  else el("path", {d: "M-14 -240 Q0 -230 14 -240", fill: "none", stroke: INK, "stroke-width": 4.5, "stroke-linecap": "round"}, g);
  g.armL = el("path", xA({d: "M-50 -170 Q-76 -110 -70 -60", fill: "none", stroke: INK, "stroke-width": 26}), g); el("path", {d: "M-50 -170 Q-76 -110 -70 -60", fill: "none", stroke: o.coat ? "#fff" : (o.shirt || "#4cc9f0"), "stroke-width": 17, "stroke-linecap": "round"}, g);
  return g; }

/* ---------- the buddies: the teacher's paintings as cut-out sprites (from EP13's kit) ---------- */
(function () { const files = [...new Set(Object.values(SPR15).map(o => o.file))]; let n = 0, r = false;
  files.forEach(f => { const im = new Image(); im.onload = im.onerror = () => { n++; }; im.src = f; });
  Object.defineProperty(window, "READY", {configurable: true, get() { return r && n >= files.length; }, set(v) { r = v; }}); })();
function xBud(p, who, shadow = true) { const g = el("g", {}, p); g.who = who; g.cur = "";
  g.sh = shadow ? el("ellipse", {rx: 1, ry: 1, fill: INK, opacity: .16}, g) : null; g.imgs = {};
  Object.keys(SPR15).filter(k => k.startsWith(who + "_")).forEach(k => { const S = SPR15[k]; g.imgs[k] = el("image", {href: S.file, width: S.w, height: S.h, opacity: 0}, g); });
  return g; }
function xTalk(who, t) { let m = -1; for (const id in (window.MOUTH || {})) { const M = MOUTH[id]; if (M.who !== who) continue; const sg = xSeg(id);
    if (!sg || t < sg.t0 - .05 || t > sg.t1 + .05) continue; m = M.m[clamp(Math.floor((t - sg.t0) * 30), 0, M.m.length - 1)] || 0; } return m; }
// xShow(g, x, y, h, pose, t): feet at (x, y), body height h; "sit" talks (lip-sync) and blinks by itself, else a painted pose
function xShow(g, x, y, h, pose, t, o = {}) { const w = g.who; let name;
  if (pose === "sit") { const m = Math.max(0, xTalk(w, t)), bl = ((t + {pip: 0, momo: 1.3, basil: 2.1}[w]) % 3.7) < .13;
    name = m === 0 ? (bl ? `${w}_sit_blink` : `${w}_sit_closed`) : `${w}_sit_${m === 1 ? "half" : "wide"}${bl ? "_blink" : ""}`; }
  else name = `${w}_${pose}`;
  if (!SPR15[name]) name = `${w}_sit_closed`;
  const S = SPR15[name];
  if (g.cur !== name) { if (g.cur) op(g.imgs[g.cur], 0); op(g.imgs[name], 1); g.cur = name; }
  const k = h * (w === "basil" ? .88 : 1) / S.bh * (o.k || 1);
  tf(g.imgs[name], `scale(${(o.flip ? -1 : 1) * k} ${k}) translate(${-S.ax} ${-S.ay})`);
  if (g.sh) { set(g.sh, "cx", 0); set(g.sh, "cy", -h * .01); set(g.sh, "rx", h * .4); set(g.sh, "ry", h * .06); op(g.sh, o.shadow === undefined ? .16 : o.shadow); }
  tf(g, `translate(${x} ${y + (o.bob ? Math.sin(t * 2.2 + x) * o.bob : 0)}) rotate(${o.rot || 0})`); op(g, o.op === undefined ? 1 : o.op); }
// a buddy close-up: the CUT to whoever speaks (house rule), drawn at close-up scale (whole head in frame), shown only during that line
// (drawn on the stage itself, not the fitted view: in a Short the buddy stands big at the bottom and the scene's decor sits above)
function xCU(st, who, bg1, bg2, decor) { const g = el("g", {opacity: 0}, st.parentNode || st); xBg(g, xGrad([[0, bg1], [1, bg2]]));
  g.dec = el("g", {}, el("g", {transform: SHORT ? "translate(600 170) scale(.8) translate(-1220 -400)" : ""}, g)); if (decor) decor(g.dec); g.b = xBud(g, who); g.who = who; return g; }
// a point given on the stage, in the decor's own units (the decor is shrunk and moved up in a Short)
const xCUpt = (x, y) => SHORT ? [(x - 600) / .8 + 1220, (y - 170) / .8 + 400] : [x, y];
function xCUrun(g, segId, t, o = {}) { const sg = xSeg(segId); const v = sg && xIn(t, sg.t0 - .3, sg.t1 + .3); xVis(g, v);
  if (v) xShow(g.b, SHORT ? 600 : (o.x || 560), SHORT ? 1060 : 1000, SHORT ? 560 : (o.h || 600), "sit", t, {flip: o.flip}); return v; }

function xKidN(p) { const K = xKid(p); tf(K.legN, "translate(16 -120)"); tf(K.legF, "translate(-14 -120)"); tf(K.armF, "translate(-6 -300) rotate(8)"); tf(K.armN, "translate(10 -300) rotate(-8)"); return K; }
// running: legs and arms swing (phase ph)
function xKidRun(K, ph, amp = 1) { const sw = 28 * amp * Math.sin(ph); tf(K.legN, `translate(16 -120) rotate(${sw})`); tf(K.legF, `translate(-14 -120) rotate(${-sw})`);
  tf(K.armF, `translate(-6 -300) rotate(${-sw * .9})`); tf(K.armN, `translate(10 -300) rotate(${sw * .9})`); }
/* ---------- the pupil's arm (close-up): short sleeve rolled up, the small round BCG mark on the left upper arm ---------- */
function xArm(p) { const g = el("g", {}, p), SK = "#e8b27e", D = "M-1100 -430 L300 130 Q430 190 500 340 L760 1000";
  el("path", {d: D, fill: "none", stroke: INK, "stroke-width": 330, "stroke-linejoin": "round", "stroke-linecap": "round"}, g);
  el("path", {d: D, fill: "none", stroke: SK, "stroke-width": 312, "stroke-linejoin": "round", "stroke-linecap": "round"}, g);
  el("path", {d: "M-1000 -470 L250 30", fill: "none", stroke: "#f6cf9f", "stroke-width": 50, "stroke-linecap": "round", opacity: .7}, g);
  el("path", {d: "M-900 -250 L180 200", fill: "none", stroke: "#c98a55", "stroke-width": 30, "stroke-linecap": "round", opacity: .35}, g);
  g.mark = el("g", {transform: "translate(-160 -80)"}, g); el("ellipse", {rx: 40, ry: 34, fill: "#f6d9b4", stroke: "#c78f5e", "stroke-width": 5}, g.mark); el("ellipse", {rx: 22, ry: 18, fill: "#efc79b", opacity: .9}, g.mark);
  g.sleeve = el("path", {fill: "#3a86ff", stroke: INK, "stroke-width": 9, "stroke-linejoin": "round"}, g); g.hem = el("path", {fill: "none", stroke: "#2f6fd6", "stroke-width": 44, "stroke-linecap": "round"}, g);
  g.hemO = el("path", {fill: "none", stroke: INK, "stroke-width": 6}, g);
  const ux = .928, uy = .371, nx = -.371, ny = .928, P = (s, w) => [-1100 + 1400 * s * ux + nx * w, -430 + 1400 * s * uy * 1.1 + ny * w];
  g.roll = k => { const sh = lerp(.88, .58, k), a = P(-.3, -230), b = P(sh, -215), c = P(sh, 215), d = P(-.3, 230);
    set(g.sleeve, "d", `M${a} L${b} Q${P(sh + .03, 0)} ${c} L${d} Z`); set(g.hem, "d", `M${P(sh - .02, -200)} Q${P(sh + .01, 0)} ${P(sh - .02, 200)}`); set(g.hemO, "d", `M${P(sh - .05, -210)} Q${P(sh - .02, 0)} ${P(sh - .05, 210)}`); };
  g.roll(1);
  g.sweat = [0, 1, 2].map(i => el("path", xA({d: "M0 -22 Q15 0 0 12 Q-15 0 0 -22 Z", fill: "#bde0fe", "stroke-width": 4}), g));
  return g; }
function xArmBg(p) { xBg(p, xGrad([[0, "#b7e4c7"], [1, "#74c69d"]])); seed = 12; for (let i = 0; i < 14; i++) el("circle", {cx: rnd() * 1920 - 150, cy: rnd() * 600 - 60, r: 40 + rnd() * 90, fill: "#fff", opacity: .18}, p); }
/* ======================================================================================================================
   0:00 THE SCHOOL FIELD after PE (silent cold open), then the HOOK. Cuts: wide field -> close-up of the arm (the sleeve rolls up: the
   BCG mark) -> on "vaccine" a clean syringe icon over a baby's arm (no needle close-up) -> on "bacterium" the two germs side by side at
   their TRUE relative size -> on "matter" back to the pupil, wondering -> Basil's line: a cut to Basil at the germ panel. */
function xField(p) { const g = el("g", {}, p);
  xBg(g, xGrad([[0, "#7cc6fe"], [.55, "#d6efff"], [1, "#e9f7ff"]]));
  const sch = el("g", {transform: "translate(-150 170)"}, g); el("rect", xA({x: 0, y: 0, width: 1920, height: 300, fill: "#f6ead2", "stroke-width": 5}), sch);
  el("rect", {x: 0, y: -26, width: 1920, height: 30, fill: "#e76f51", stroke: INK, "stroke-width": 5}, sch);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 16; c++) el("rect", {x: 30 + c * 120, y: 30 + r * 86, width: 74, height: 50, rx: 6, fill: (r + c) % 4 ? "#9ec9e2" : "#ffd6a5", stroke: "#8d99ae", "stroke-width": 3}, sch);
  [[-60, 470, 1.1], [180, 470, .9], [1420, 470, 1], [1650, 470, 1.2]].forEach(([x, y, k]) => { const tr = el("g", {transform: `translate(${x} ${y}) scale(${k})`}, g);
    el("rect", xA({x: -16, y: -120, width: 32, height: 120, fill: "#8d5a3b", "stroke-width": 4}), tr); el("circle", xA({cx: 0, cy: -170, r: 90, fill: "#52b788", "stroke-width": 5}), tr); el("circle", xA({cx: -55, cy: -130, r: 60, fill: "#40916c", "stroke-width": 5}), tr); });
  el("path", {d: "M-700 470 H2600 V2200 H-700 Z", fill: xGrad([[0, "#80b918"], [1, "#55a630"]])}, g);
  [0, 1, 2].forEach(i => el("path", {d: `M-700 ${560 + i * 70} Q810 ${520 + i * 60} 2600 ${560 + i * 70}`, fill: "none", stroke: "#fff", "stroke-width": 7, opacity: .75}, g));
  el("path", {d: "M-700 760 Q810 700 2600 760 V2200 H-700 Z", fill: "#c1440e", opacity: .9}, g);        // the running track
  [0, 1, 2, 3].forEach(i => el("path", {d: `M-700 ${800 + i * 60} Q810 ${740 + i * 60} 2600 ${800 + i * 60}`, fill: "none", stroke: "#fff", "stroke-width": 6, opacity: .8}, g));
  return g; }
S.schoolField = (() => { const s = scene("schoolField", "#7cc6fe", "#e9f7ff"), st = xWhole(s);
  s.A = el("g", {}, st); xField(s.A); s.kidA = el("g", {}, s.A); s.kid = xKidN(s.kidA);
  s.B = el("g", {}, st); xArmBg(s.B); s.arm = xArm(s.B); tf(s.arm, "translate(810 380)");
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#fff8e1"], [1, "#ffe8b0"]]));
  el("rect", xA({x: 380, y: 120, width: 860, height: 720, rx: 50, fill: "#fffaf0", "stroke-width": 8, filter: "url(#sh)"}), s.C);
  const baby = el("g", {transform: "translate(810 600)"}, s.C); el("path", xA({d: "M-300 -40 Q-40 -110 260 -60 Q330 -40 320 30 Q300 100 230 96 Q-40 80 -300 120 Z", fill: "#f4c79b", "stroke-width": 7}), baby);
  el("path", {d: "M150 -62 Q166 10 150 92", fill: "none", stroke: "#d9a273", "stroke-width": 6, opacity: .6}, baby);
  el("path", xA({d: "M300 -50 Q380 -70 400 -10 Q410 50 350 70 Q300 80 300 30 Z", fill: "#f4c79b", "stroke-width": 7}), baby); [[-30, 0], [0, 10], [30, 20]].forEach(([dx, dy]) => el("path", {d: `M${380 + dy} ${-40 + dx + 20} q20 4 22 18`, fill: "none", stroke: "#c98a55", "stroke-width": 5, "stroke-linecap": "round"}, baby));
  const syr = el("g", {transform: "translate(830 330) rotate(-30)"}, s.C);
  el("rect", xA({x: -130, y: -34, width: 220, height: 68, rx: 14, fill: "#e0fbfc", "stroke-width": 7}), syr); el("rect", {x: -60, y: -22, width: 140, height: 44, rx: 8, fill: "#90e0ef", opacity: .8}, syr);
  el("rect", xA({x: -200, y: -12, width: 80, height: 24, rx: 6, fill: "#adb5bd", "stroke-width": 6}), syr); el("rect", xA({x: -222, y: -42, width: 26, height: 84, rx: 8, fill: "#adb5bd", "stroke-width": 6}), syr);
  el("path", xA({d: "M90 0 H140", "stroke-width": 8}), syr);
  [-40, 0, 40].forEach(x => el("path", {d: `M${x} -34 V-14`, stroke: INK, "stroke-width": 4}, syr));
  s.cV = chip(s.C, "💉 vaccine", "#06a77d", {fs: 44});
  s.D = el("g", {}, st); xBg(s.D, xGrad([[0, "#3a0ca3"], [1, "#4361ee"]]));
  s.pL = el("g", {}, s.D); el("rect", xA({x: -420, y: -300, width: 760, height: 600, rx: 40, fill: "#fffaf0", "stroke-width": 8}), s.pL);
  s.rodD = xRod(s.pL, 330); xT(s.pL, -50, -200, "TB bacterium", 46, INK); xT(s.pL, -50, 230, "bacterium", 54, "#2a9d8f");
  s.pR = el("g", {}, s.D); el("rect", xA({x: -340, y: -300, width: 760, height: 600, rx: 40, fill: "#fffaf0", "stroke-width": 8}), s.pR);
  xVirus(s.pR, 11, 3); s.ring = el("circle", {r: 42, fill: "none", stroke: "#7209b7", "stroke-width": 6, "stroke-dasharray": "10 8"}, s.pR);
  xT(s.pR, 40, -200, "measles virus", 46, INK); xT(s.pR, 40, 230, "virus", 54, "#7209b7");
  s.q = xT(s.D, 0, 0, "?", 240, "#ffd60a");
  s.scale = xT(s.D, 810, 840, "drawn to the same scale", 38, "#fff");
  s.E = el("g", {}, st); xField(s.E); s.kidE = el("g", {}, s.E); s.kid2 = xKidN(s.kidE);
  s.th = el("g", {}, s.E); [[0, 0, 210, 130], [-150, 150, 40, 30], [-200, 210, 22, 16]].forEach(([x, y, rx, ry]) => el("ellipse", xA({cx: x, cy: y, rx, ry, fill: "#fff", "stroke-width": 6}), s.th));
  tf(xRod(s.th, 150), "translate(-70 -10) rotate(-12)"); tf(xVirus(s.th, 10, 4), "translate(70 -10)"); xT(s.th, 140, -40, "?", 100, "#e63946");
  s.card = chip(st, "📍 A SCHOOL FIELD, SINGAPORE", INK, {fs: 40});
  s.cu = xCU(st, "basil", "#3a0ca3", "#4361ee", d => { const pn = el("g", {transform: "translate(1180 420) scale(.9)"}, d); el("rect", xA({x: -380, y: -300, width: 760, height: 600, rx: 40, fill: "#fffaf0", "stroke-width": 8}), pn);
    tf(xRod(pn, 330), "translate(-140 0)"); tf(xVirus(pn, 11, 3), "translate(190 0)"); el("circle", {cx: 190, cy: 0, r: 42, fill: "none", stroke: "#7209b7", "stroke-width": 6, "stroke-dasharray": "10 8"}, pn);
    xT(pn, -140, -170, "bacterium", 48, "#2a9d8f"); xT(pn, 190, -170, "virus", 48, "#7209b7"); });
  s.run = t => { const a = (w, f) => cue("schoolField", w, f), t0 = SC.schoolField.t0, tV = a("vaccine", .18), tB = a("bacterium", .3), tM = a("measles", .45), tD = a("difference", .6), tX = a("matter", .75);
    const tMk = a("mark", .1), sA = t < tMk - .1, sB = xIn(t, tMk - .1, tV - .1), sC = xIn(t, tV - .1, tB - .1), sD = xIn(t, tB - .1, tX - .1), sE = t >= tX - .1; [s.A, s.B, s.C, s.D, s.E].forEach((g, i) => xVis(g, [sA, sB, sC, sD, sE][i]));
    // A: wide, the pupil after PE (facing left: we see the LEFT arm)
    const ru0 = clamp((t - .3) / 1.9), kx = lerp(1700, 900, 1 - (1 - ru0) ** 1.6), runK = 1 - ramp(t, 1.9, 2.3);
    tf(s.kidA, `translate(${kx} 900) scale(-1.05 1.05)`); xBodyLife(s.kid, t); xKidRun(s.kid, t * 11, runK); if (runK > 0) tf(s.kid.body, `translate(0 ${-10 * runK * Math.abs(Math.sin(t * 11))})`);
    // B: the sleeve rolls up and shows the mark
    s.arm.roll(ramp(t, tMk + .2, tMk + 1.3));
    s.arm.sweat.forEach((d, i) => { const ph = ((t * .45 + i * .33) % 1); tf(d, `translate(${-60 + i * 170} ${-70 + i * 70 + ph * 120})`); op(d, sB ? Math.sin(ph * Math.PI) : 0); });
    xPop(s.cV, 810, 150, t, tV + .2);
    // D: the two germs, same scale; the virus side lights up on "measles"; the "?" on "difference"
    tf(s.pL, `translate(${lerp(810, 390, ramp(t, tB - .1, tB + .5))} 470)`); tf(s.rodD, "translate(-50 10)"); tf(s.pR, "translate(1230 470)"); op(s.pR, ramp(t, tM - .2, tM + .2));
    tf(s.q, `translate(810 470) scale(${Math.max(0, pop(t, tD - .1)) * (1 + .05 * Math.sin(t * 6))})`); op(s.q, ramp(t, tD - .15, tD)); op(s.scale, ramp(t, tM, tM + .3));
    // E: back to the pupil, wondering
    tf(s.kidE, "translate(640 900) scale(-1 1)"); xBodyLife(s.kid2, t); tf(s.th, `translate(1040 300) scale(${Math.max(0, pop(t, tX + .1))})`);
    popAt(s.card, 810, 70, t, t0 + .2); op(s.card, on(t, t0 + .2, tV - .1, .2));
    xCUrun(s.cu, "basil1", t, {x: 430, h: 640}); };
  return s; })();
// the pupil keeps small life (breathing) while on screen
function xBodyLife(K, t) { tf(K.body, `translate(0 ${-3 * Math.max(0, Math.sin(t * 2.4))}) scale(1 ${1 + .008 * Math.sin(t * 2.4)})`);
  const bl = (t % 3.3) < .12; tf(K.eyes, `translate(0 ${bl ? -404 * .85 : 0}) scale(1 ${bl ? .15 : 1})`); }

/* ======================================================================================================================
   LAST TIME'S ANSWER (EP13's Try-this): the two cups on the HDB ledge, Day 1 -> Day 3; a cut to the sun cup: it gained more heat
   (arrows from the Sun), so more water evaporated (dotted, invisible-vapour lines); then the bridge: a magnifier on a fingertip -> germs. */
function xCup(p, sz = 1) { const g0 = el("g", {}, p), g = el("g", {transform: `scale(${sz})`}, g0); g0.inner = g;
  const cp = xClip(g, ["path", {d: "M-80 -260 L80 -260 L64 0 L-64 0 Z"}]); g.w = el("rect", {x: -90, y: -170, width: 180, height: 170, fill: "#4cc9f0", opacity: .8}, cp);
  el("path", {d: "M-80 -260 L80 -260 L64 0 L-64 0 Z", fill: "#e0fbfc", "fill-opacity": .25, stroke: INK, "stroke-width": 6, "stroke-linejoin": "round"}, g);
  el("path", {d: "M-90 -170 H90", stroke: "#e63946", "stroke-width": 6, "stroke-dasharray": "14 8"}, g); g0.w = g.w; return g0; }
function xSun(p, r = 60) { const g = el("g", {}, p); g.rays = el("g", {}, g);
  for (let i = 0; i < 12; i++) el("path", {d: `M0 ${-r - 14} V${-r - 40}`, stroke: "#ffbe0b", "stroke-width": 9, "stroke-linecap": "round", transform: `rotate(${i * 30})`}, g.rays);
  el("circle", xA({r, fill: "#ffd60a"}), g); return g; }
S.answer = (() => { const s = scene("answer", "#fff3c4", "#ffd166"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#9ad1ff"], [1, "#fffbe8"]]));
  for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) el("rect", {x: -120 + c * 190, y: 40 + r * 120, width: 120, height: 70, fill: (r + c) % 3 ? "#cfe0ec" : "#f4d6b0", opacity: .7}, s.A);
  el("rect", xA({x: -400, y: 600, width: 2600, height: 90, fill: "#e9dcc0", "stroke-width": 5}), s.A); el("rect", {x: -400, y: 690, width: 2600, height: 1500, fill: "#d8c7a3"}, s.A);
  el("rect", xA({x: 840, y: -60, width: 1000, height: 120, fill: "#b8aa8f", "stroke-width": 5}), s.A);
  s.sunA = xSun(s.A, 70); tf(s.sunA, "translate(140 150)"); s.c1 = xCup(s.A, 1.5); tf(s.c1, "translate(450 600)"); s.c2 = xCup(s.A, 1.5); tf(s.c2, "translate(1200 600)");
  el("path", {d: "M900 -60 H2600 V610 H1000 Z", fill: "#1b263b", opacity: .28}, s.A);
  xT(s.A, 450, 680, "in the sun", 48, INK); xT(s.A, 1200, 680, "in the shade", 48, INK);
  s.day = chip(s.A, "Day 1", INK, {fs: 42}); s.day3 = chip(s.A, "Day 3", "#e63946", {fs: 42});
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#ffb703"], [1, "#fb8500"]])); s.sunB = xSun(s.B, 90); tf(s.sunB, "translate(150 120)");
  el("rect", xA({x: -400, y: 820, width: 2600, height: 1400, fill: "#e9dcc0", "stroke-width": 5}), s.B);
  s.cB = xCup(s.B, 2.2); tf(s.cB, "translate(760 830)"); set(s.cB.w, "y", -112);
  s.heat = [0, 1, 2].map(i => { const g = el("g", {}, s.B); el("path", {d: "M0 -14 H120 V-34 L170 0 L120 34 V14 H0 Z", fill: "#ffd60a", stroke: INK, "stroke-width": 5, "stroke-linejoin": "round"}, g); return g; });
  s.vap = [0, 1, 2, 3].map(i => el("path", {d: `M${660 + i * 70} 520 q-30 -70 0 -140 q30 -70 0 -140`, fill: "none", stroke: "#fff", "stroke-width": 9, "stroke-dasharray": "3 20", "stroke-linecap": "round"}, s.B));
  s.r1 = chip(s.B, "sun cup: gained more heat", "#e63946", {fs: 44}); s.r2 = chip(s.B, "more water evaporated", "#3a86ff", {fs: 44});
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#06d6a0"], [1, "#118ab2"]]));
  const fin = el("g", {transform: "translate(700 980)"}, s.C); el("path", xA({d: "M-120 200 L-120 -300 Q-120 -420 0 -420 Q120 -420 120 -300 L120 200 Z", fill: "#e8b27e", "stroke-width": 8}), fin);
  el("path", xA({d: "M-70 -330 Q0 -380 70 -330 L60 -260 Q0 -240 -60 -260 Z", fill: "#f6d5c0", "stroke-width": 5}), fin);
  s.mag = el("g", {}, s.C); const lens = xClip(s.mag, ["circle", {r: 230}]); el("circle", {r: 240, fill: "#fdf0f3"}, lens);
  [[-90, -60, -20], [60, 40, 25], [-20, 120, 8]].forEach(([x, y, r]) => tf(xRod(lens, 130), `translate(${x} ${y}) rotate(${r})`));
  [[100, -90], [130, -60], [-130, 40], [10, -140], [150, 110], [60, 160], [-150, -100]].forEach(([x, y], i) => tf(xVirus(lens, 4.5, i + 2), `translate(${x} ${y})`));
  el("circle", {r: 230, fill: "none", stroke: INK, "stroke-width": 16}, s.mag); el("circle", {r: 230, fill: "none", stroke: "#adb5bd", "stroke-width": 8}, s.mag);
  el("path", {d: "M160 160 L300 300", stroke: INK, "stroke-width": 46, "stroke-linecap": "round"}, s.mag); el("path", {d: "M160 160 L300 300", stroke: "#8d5a3b", "stroke-width": 30, "stroke-linecap": "round"}, s.mag);
  s.germs = xWord(s.C, "GERMS!", "#ffd60a", 130); s.cap = xT(s.C, 1290, 610, "too small to see", 44, "#fff");
  s.last = chip(st, "✅ LAST TIME", "#06d6a0", {fs: 44, ink: INK});
  s.run = t => { const a = (w, f) => cue("answer", w, f), t0 = SC.answer.t0, tS = a("shade", .3), tC2 = a("cup#2", .4), tH = a("heat", .55), tE = a("evaporated", .7), tT = a("today", .8), tG = a("germs", .95);
    xVis(s.A, t < tC2 - .1); xVis(s.B, xIn(t, tC2 - .1, tT - .1)); xVis(s.C, t >= tT - .1);
    tf(s.sunA.rays, `rotate(${t * 12})`); const k = ramp(t, tS + .2, tS + 1.4); set(s.c1.w, "y", lerp(-170, -112, k)); set(s.c2.w, "y", lerp(-170, -152, k));
    popAt(s.day, 820, 200, t, t0 + .2); op(s.day, on(t, t0 + .2, tS + .3, .2)); popAt(s.day3, 820, 200, t, tS + .3);
    tf(s.sunB.rays, `rotate(${t * 12})`); s.heat.forEach((g, i) => { const ph = ((t * .8 + i / 3) % 1); tf(g, `translate(${240 + ph * 220} ${190 + i * 120 + ph * 150}) rotate(${30 - i * 8})`); op(g, ramp(t, tH - .3, tH + .1) * Math.sin(ph * Math.PI)); });
    s.vap.forEach(v => { set(v, "stroke-dashoffset", t * 50); op(v, ramp(t, tE - .3, tE + .3)); });
    popAt(s.r1, 1300, 420, t, tH - .1); popAt(s.r2, 1300, 540, t, tE);
    tf(s.mag, `translate(${lerp(1100, 760, ramp(t, tT - .1, tT + .9))} 380)`); xWordRun(s.germs, 1290, 330, t, tG - .1, 3); op(s.cap, ramp(t, a("small", .9), a("small", .9) + .3));
    popAt(s.last, 810, 70, t, t0 - .2); op(s.last, on(t, t0 - .2, tT - .1, .2)); };
  return s; })();

/* ======================================================================================================================
   THE NEWS: our own drawn source cards (rule 6: no logos, no stills from the film). Cuts: the documentary card -> on "doctors" a lab ->
   on "nurses" the hawker-centre screening (no place named) -> on "sleeping" sleeping bacteria and early medicine -> on the second
   "Communicable" the CDA source card and a falling line with no numbers (1985). */
S.news = (() => { const s = scene("news", "#14213d", "#3a0ca3"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#14213d"], [1, "#3a0ca3"]]));
  const tv = el("g", {transform: "translate(810 470)"}, s.A); el("rect", xA({x: -560, y: -330, width: 1120, height: 640, rx: 46, fill: "#2b2d42", "stroke-width": 10}), tv);
  el("rect", {x: -510, y: -285, width: 1020, height: 550, rx: 22, fill: xGrad([[0, "#0b132b"], [1, "#1c2541"]])}, tv);
  el("path", xA({d: "M-160 310 L-200 380 H200 L160 310", fill: "#2b2d42", "stroke-width": 8}), tv);
  xT(tv, 0, -90, "OUTBREAK", 130, "#ffd60a"); xT(tv, 0, 10, "a two-part documentary", 48, "#fff"); s.tvDate = xT(tv, 0, 110, "Singapore · December 2026", 50, "#90e0ef");
  s.tvA = el("g", {}, tv); el("rect", {x: -510, y: -285, width: 1020, height: 550, rx: 22, fill: xGrad([[0, "#e63946"], [1, "#9d0208"]])}, s.tvA);
  xT(s.tvA, 0, -20, "📺 THE NEWS", 120, "#fff"); xT(s.tvA, 0, 110, "science from your world", 48, "#ffe14d");
  s.bar = el("rect", {x: -480, y: 236, width: 0, height: 12, rx: 6, fill: "#ffd60a"}, tv);
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#e0fbfc"], [1, "#c2dfe3"]]));
  el("rect", xA({x: -400, y: 640, width: 2600, height: 70, fill: "#adb5bd", "stroke-width": 6}), s.B); el("rect", {x: -400, y: 710, width: 2600, height: 1400, fill: "#8d99ae"}, s.B);
  const sci = xPerson(s.B, {coat: true, hair: "#1b1b1b", skin: "#d9a066", legs: false}); tf(sci, "translate(560 640) scale(1.25)");
  const nur = xPerson(s.B, {coat: true, long: true, hair: "#3d2c1e", skin: "#f1c27d", shirt: "#90e0ef", legs: false}); tf(nur, "translate(1180 640) scale(1.25)");
  const mic = el("g", {transform: "translate(760 640)"}, s.B); el("rect", xA({x: -70, y: -20, width: 140, height: 20, fill: "#495057", "stroke-width": 5}), mic);
  el("path", xA({d: "M-10 -20 V-180 Q-10 -200 20 -200 L60 -230", fill: "none", stroke: INK, "stroke-width": 22}), mic); el("path", {d: "M-10 -20 V-180 Q-10 -200 20 -200 L60 -230", fill: "none", stroke: "#e9ecef", "stroke-width": 12, "stroke-linecap": "round"}, mic);
  el("rect", xA({x: 40, y: -260, width: 40, height: 70, rx: 8, fill: "#343a40", "stroke-width": 5, transform: "rotate(-35 60 -225)"}), mic);
  const rack = el("g", {transform: "translate(940 640)"}, s.B); el("rect", xA({x: -80, y: -40, width: 160, height: 40, fill: "#ffbe0b", "stroke-width": 5}), rack);
  ["#06d6a0", "#ef476f", "#4cc9f0"].forEach((c, i) => { el("rect", xA({x: -60 + i * 45, y: -130, width: 30, height: 110, rx: 15, fill: "#f8f9fa", "stroke-width": 4}), rack); el("rect", {x: -56 + i * 45, y: -70, width: 22, height: 48, rx: 10, fill: c}, rack); });
  s.cB = chip(s.B, "doctors and scientists 🔬", "#3a86ff", {fs: 46});
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#ffe8d6"], [1, "#f8c291"]]));
  el("rect", xA({x: -400, y: 60, width: 2600, height: 70, fill: "#e76f51", "stroke-width": 5}), s.C);
  [["Noodles", -40], ["Rice", 400], ["Drinks", 1200], ["Desserts", 1600]].forEach(([n, x]) => { const k = el("g", {transform: `translate(${x} 140)`}, s.C);
    el("rect", xA({x: -180, y: 0, width: 360, height: 300, fill: "#fefae0", "stroke-width": 5}), k); el("rect", xA({x: -180, y: 0, width: 360, height: 80, fill: "#2a9d8f", "stroke-width": 5}), k); xT(k, 0, 56, n, 44, "#fff"); });
  el("rect", {x: -400, y: 440, width: 2600, height: 1700, fill: "#d4a373"}, s.C);
  const booth = el("g", {transform: "translate(830 700)"}, s.C); el("rect", xA({x: -260, y: -560, width: 520, height: 100, rx: 20, fill: "#fff", "stroke-width": 6}), booth);
  xT(booth, 0, -495, "TB check · free ✓", 46, INK); el("path", {d: "M-200 -460 V-60 M200 -460 V-60", stroke: "#adb5bd", "stroke-width": 10}, booth);
  const nurse = xPerson(booth, {coat: true, cap: true, long: true, hair: "#2b2118", skin: "#e0ac69", shirt: "#fff", legs: false}); tf(nurse, "translate(-90 -10)");
  el("rect", xA({x: -260, y: -60, width: 520, height: 60, fill: "#fff", "stroke-width": 6}), booth); el("rect", xA({x: -240, y: 0, width: 30, height: 200, fill: "#adb5bd", "stroke-width": 5}), booth); el("rect", xA({x: 210, y: 0, width: 30, height: 200, fill: "#adb5bd", "stroke-width": 5}), booth);
  [["#ef476f", "#3d2c1e", 1210], ["#06d6a0", "#6c757d", 1430], ["#ffbe0b", "#1b1b1b", 1650]].forEach(([c, h, x]) => tf(xPerson(s.C, {shirt: c, hair: h, skin: "#d9a066"}), `translate(${x} 900) scale(1.1)`));
  s.cC = chip(s.C, "CDA nurses check for TB", "#e63946", {fs: 46});
  s.Q = el("g", {}, st); xBg(s.Q, xGrad([[0, "#fde4cf"], [1, "#f4a261"]])); el("rect", {x: -900, y: 560, width: 3600, height: 1600, fill: "#cb997e"}, s.Q);
  const sign = el("g", {transform: "translate(1120 200)"}, s.Q); el("rect", xA({x: -260, y: -60, width: 520, height: 120, rx: 20, fill: "#fff", "stroke-width": 6}), sign); xT(sign, 0, 18, "TB check · free ✓", 46, INK);
  const cols = ["#ef476f", "#06d6a0", "#ffbe0b", "#4cc9f0", "#9b5de5", "#f15bb5"]; seed = 8;
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const q = xPerson(s.Q, {shirt: cols[(i + r) % 6], hair: ["#1b1b1b", "#3d2c1e", "#6c757d"][(i + r) % 3], skin: ["#d9a066", "#f1c27d", "#c68642"][(i * 2 + r) % 3]});
    tf(q, `translate(${-60 + i * 150 + r * 60} ${640 + r * 120}) scale(${.55 + r * .12})`); }
  s.cQ = chip(s.Q, "hundreds of people checked", "#e63946", {fs: 42});
  s.C2 = el("g", {}, st); xBg(s.C2, xGrad([[0, "#1d3557"], [1, "#457b9d"]]));
  const lg = el("g", {transform: "translate(560 500)"}, s.C2); el("path", xA({d: "M-30 -300 V-150 M-30 -150 Q-200 -170 -250 0 Q-280 220 -110 250 Q-30 240 -30 -150 M30 -300 V-150 M30 -150 Q200 -170 250 0 Q280 220 110 250 Q30 240 30 -150", fill: "#ffb3c1", "stroke-width": 8}), lg);
  [[-150, 30, 20], [-120, 120, -30], [140, 60, 40]].forEach(([x, y, r]) => { const rr = xRod(lg, 80, "#b0b0b0"); tf(rr, `translate(${x} ${y}) rotate(${r})`); });
  xT(lg, 170, -120, "💤", 80, "#fff"); xT(lg, 0, 340, "sleeping TB bacteria", 44, "#fff");
  const med = el("g", {transform: "translate(1240 470)"}, s.C2); el("rect", xA({x: -200, y: -130, width: 400, height: 260, rx: 30, fill: "#fff", "stroke-width": 8}), med);
  for (let i = 0; i < 8; i++) el("ellipse", xA({cx: -135 + (i % 4) * 90, cy: -40 + Math.floor(i / 4) * 90, rx: 30, ry: 18, fill: "#ffd166", "stroke-width": 4}), med);
  xT(med, 0, 210, "medicine early ✓", 46, "#fff");
  s.D = el("g", {}, st); xBg(s.D, xGrad([[0, "#0b3d66"], [1, "#1d6fa5"]]));
  s.src = el("g", {}, s.D); el("rect", xA({x: -420, y: -120, width: 840, height: 240, rx: 30, fill: "#fffaf0", "stroke-width": 8}), s.src);
  el("rect", {x: -420, y: -120, width: 840, height: 80, rx: 30, fill: INK}, s.src); el("rect", {x: -420, y: -70, width: 840, height: 30, fill: INK}, s.src);
  xT(s.src, 0, -66, "🇸🇬 SOURCE", 40, "#ffe14d"); tx(s.src, {x: 0, y: 20, "text-anchor": "middle", "font-size": 40, "font-weight": 700, fill: INK}, "Communicable Diseases Agency");
  tx(s.src, {x: 0, y: 78, "text-anchor": "middle", "font-size": 36, "font-weight": 700, fill: "#6c757d"}, "(CDA), Singapore");
  s.D2 = el("g", {}, st); xBg(s.D2, xGrad([[0, "#fefae0"], [1, "#e9edc9"]])); s.src2 = el("g", {transform: "translate(810 140) scale(.7)"}, s.D2);
  el("rect", xA({x: -420, y: -80, width: 840, height: 160, rx: 30, fill: "#fff", "stroke-width": 8}), s.src2); xT(s.src2, 0, 14, "🇸🇬 CDA, Singapore", 54, INK, {class: ""});
  s.gr = el("g", {transform: "translate(810 560) scale(1.25)"}, s.D2); el("rect", xA({x: -560, y: -230, width: 1120, height: 380, rx: 30, fill: "#fffaf0", "stroke-width": 7}), s.gr);
  el("path", {d: "M-480 110 H480 M-480 110 V-190", stroke: INK, "stroke-width": 6, fill: "none"}, s.gr);
  xT(s.gr, -470, -200, "measles cases", 34, INK, {"text-anchor": "start"}); xT(s.gr, 460, 140, "years", 30, INK, {"text-anchor": "end"});
  s.line = el("path", {d: "M-460 -150 Q-330 -165 -220 -140 Q-120 -110 -60 30 Q40 80 460 90", fill: "none", stroke: "#e63946", "stroke-width": 12, "stroke-linecap": "round"}, s.gr);
  s.m85 = el("g", {transform: "translate(-200 0)"}, s.gr); el("path", {d: "M0 -170 V110", stroke: "#06a77d", "stroke-width": 6, "stroke-dasharray": "12 8"}, s.m85);
  xT(s.m85, 180, -100, "1985: measles vaccine", 30, "#06a77d", {"text-anchor": "start"}); xT(s.m85, 180, -60, "required for children", 30, "#06a77d", {"text-anchor": "start"});
  s.run = t => { const a = (w, f) => cue("news", w, f), t0 = SC.news.t0, tDo = a("doctors", .2), tN = a("nurses", .4), tSl = a("sleeping", .6), tC2 = a("communicable#2", .72), tDr = a("dropped", .82), t85 = a("nineteen", .92);
    const tOu = a("outbreak", .1); xVis(s.A, t < tDo - .1); xVis(s.tvA, t < tOu - .1); set(s.bar, "width", 960 * clamp((t - tOu) / (tDo - tOu))); xVis(s.B, xIn(t, tDo - .1, tN - .1)); const tHu = a("hundreds", .5); xVis(s.C, xIn(t, tN - .1, tHu - .1)); xVis(s.Q, xIn(t, tHu - .1, tSl - .1)); xVis(s.C2, xIn(t, tSl - .1, tC2 - .1)); xVis(s.D, xIn(t, tC2 - .1, tDr - .1)); xVis(s.D2, t >= tDr - .1);
    popAt(s.cQ, 520, 200, t, tHu + .2);
    popAt(s.cB, 810, 110, t, tDo + .1); popAt(s.cC, 1250, 470, t, tN + .3);
    tf(s.src, `translate(810 470) scale(${Math.max(0, pop(t, tC2 - .1))})`); set(s.line, "stroke-dasharray", "1400"); set(s.line, "stroke-dashoffset", 1400 * (1 - ramp(t, tDr, tDr + 2.2)));
    op(s.m85, ramp(t, t85 - .2, t85 + .3)); };
  return s; })();

/* ======================================================================================================================
   THE TEXTBOOK LINK (P3 Diversity of living things): the four groups (plants, animals, fungi, bacteria) -> on "Like" the bacteria box
   close (grow, reproduce) -> on "harmful" harmful / useful rows -> Basil's question (a cut to Basil with a measles ball) -> the virus sits
   OUTSIDE the four groups, with a check table (a cross at the START, never a strike-out). */
function xBact(p, k = 1) { const g = el("g", {transform: `scale(${k})`}, el("g", {}, p)); tf(xRod(g, 70), "translate(-60 -20) rotate(-20)");
  [[30, -40], [55, -40], [42, -18]].forEach(([x, y]) => el("circle", xA({cx: x, cy: y, r: 11, fill: "#efe2c4", "stroke-width": 4}), g));
  el("path", {d: "M-50 40 q12 -16 24 0 t24 0 t24 0 t24 0", fill: "none", stroke: INK, "stroke-width": 13, "stroke-linecap": "round"}, g);
  el("path", {d: "M-50 40 q12 -16 24 0 t24 0 t24 0 t24 0", fill: "none", stroke: "#efe2c4", "stroke-width": 7, "stroke-linecap": "round"}, g); return g; }
S.textbook = (() => { const s = scene("textbook", "#caffbf", "#9bf6ff"), st = xWhole(s);
  const four = p => { const g = el("g", {}, p); const B = [["plants", "🌿", "#52b788"], ["animals", "🐾", "#f4a261"], ["fungi", "🍄", "#bc6c25"], ["bacteria", "", "#2a9d8f"]];
    g.box = B.map(([n, e, c], i) => { const b = el("g", {transform: `translate(${-570 + i * 380} 0)`}, g); b.r = el("rect", xA({x: -165, y: -170, width: 330, height: 340, rx: 30, fill: "#fffaf0", "stroke-width": 7}), b);
      if (e) emo(b, 0, -20, 130, e); else xBact(b, 1.3); xT(b, 0, 125, n, 46, c); return b; }); return g; };
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#caffbf"], [1, "#9bf6ff"]])); s.fourA = four(s.A); tf(s.fourA, "translate(790 545)");
  s.hd = chip(s.A, "the four main groups of living things", INK, {fs: 40});
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#2a9d8f"], [1, "#264653"]])); el("rect", xA({x: 300, y: 120, width: 1020, height: 700, rx: 50, fill: "#fffaf0", "stroke-width": 9}), s.B);
  s.rA = xRod(s.B, 240); s.rB = xRod(s.B, 240); s.g1 = chip(s.B, "grow", "#06d6a0", {fs: 54, ink: INK}); s.g2 = chip(s.B, "reproduce", "#3a86ff", {fs: 54});
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#ffe5ec"], [1, "#ffc2d1"]]));
  const row = (y, l, r, col) => { const g = el("g", {transform: `translate(0 ${y})`}, s.C); el("rect", xA({x: 140, y: -110, width: 1230, height: 220, rx: 40, fill: "#fffaf0", "stroke-width": 7}), g);
    xT(g, 600, 18, l, 52, INK); const c = chip(g, r, col, {fs: 54}); tf(c, "translate(1160 0)"); op(c, 1); return g; };
  s.row1 = row(300, "TB bacterium", "harmful", "#e63946"); tf(xRod(s.row1, 150), "translate(260 0) rotate(-15)");
  s.row2 = row(620, "bacteria in your gut", "useful", "#06a77d"); const yo = el("g", {transform: "translate(250 40)"}, s.row2);
  el("path", xA({d: "M-60 -110 H60 L48 40 H-48 Z", fill: "#fff", "stroke-width": 6}), yo); el("rect", xA({x: -64, y: -126, width: 128, height: 26, rx: 8, fill: "#ff8fab", "stroke-width": 5}), yo); xT(yo, 0, -30, "yoghurt", 26, INK);
  s.cu = xCU(st, "basil", "#3a0ca3", "#7209b7", d => { const f = four(d); tf(f, "translate(1060 420) scale(.42)"); d.ball = el("g", {}, d); xVirus(d.ball, 26, 6); xT(d.ball, 0, -58, "measles virus", 30, "#fff"); });
  s.D = el("g", {}, st); xBg(s.D, xGrad([[0, "#caffbf"], [1, "#9bf6ff"]])); s.fourD = four(s.D); tf(s.fourD, "translate(560 320) scale(.62)");
  s.vb = el("g", {transform: "translate(1200 320)"}, s.D); el("rect", {x: -140, y: -150, width: 280, height: 300, rx: 30, fill: "#fff", stroke: "#7209b7", "stroke-width": 7, "stroke-dasharray": "18 12"}, s.vb);
  xVirus(s.vb, 30, 7); xT(s.vb, 0, 110, "virus", 44, "#7209b7");
  s.tab = el("g", {transform: "translate(810 700)"}, s.D); el("rect", xA({x: -640, y: -150, width: 1280, height: 330, rx: 30, fill: "#fffaf0", "stroke-width": 7}), s.tab);
  xT(s.tab, 120, -95, "bacterium", 40, "#2a9d8f"); xT(s.tab, 420, -95, "virus", 40, "#7209b7");
  s.tr = [["grows by itself?", -10], ["reproduces by itself?", 100]].map(([q, y], i) => { const g = el("g", {transform: `translate(0 ${y})`}, s.tab);
    xT(g, -260, 14, q, 42, INK); tf(xTick(g, 30), "translate(120 0)"); tf(xCross(g, 26), "translate(420 0)"); return g; });
  s.D2 = el("g", {}, st); xBg(s.D2, xGrad([[0, "#1d3557"], [1, "#264653"]])); el("rect", xA({x: -700, y: 780, width: 3300, height: 1500, fill: "#adb5bd", "stroke-width": 0}), s.D2);
  const scD = xPerson(s.D2, {coat: true, hair: "#1b1b1b", skin: "#c68642", legs: false}); tf(scD, "translate(560 800) scale(1.4)");
  const lens = el("g", {transform: "translate(860 430)"}, s.D2); el("circle", {r: 150, fill: "#e0fbfc", stroke: INK, "stroke-width": 14}, lens); tf(xVirus(lens, 40, 3), ""); el("path", {d: "M100 110 L210 220", stroke: INK, "stroke-width": 30, "stroke-linecap": "round"}, lens);
  s.d2c = chip(s.D2, "not a living thing in the same way", "#7209b7", {fs: 44});
  s.lvl = chip(st, "PRIMARY 3 · Diversity of living things", "#7209b7", {fs: 40});
  s.run = t => { const a = (w, f) => cue("textbook", w, f), t0 = SC.textbook.t0, tBa = a("bacteria", .25), tL = a("like", .35), tGr = a("grow", .4), tRe = a("reproduce", .45), tH = a("harmful", .55), tU = a("useful", .62),
      b3 = xSeg("basil3"), tN = a("not", .75), C2 = TL.cues.sci2 || {}, tGo = C2.grow || a("x", .85), tRp = C2.reproduce || a("x", .9);
    const endC = b3 ? b3.t0 - .3 : tN - .1;
    xVis(s.A, t < tL - .1); xVis(s.B, xIn(t, tL - .1, tH - .1)); xVis(s.C, xIn(t, tH - .1, endC)); const tSc = a("scientists", .85); xVis(s.D, t >= tN - .4 && t < tSc - .1 && !(b3 && t < b3.t1 + .3)); xVis(s.D2, t >= tSc - .1); popAt(s.d2c, 810, 150, t, tSc + .3);
    s.fourA.box.forEach((b, i) => { const lit = i === 3 && t > tBa - .1; set(b.r, "fill", lit ? "#d8f3dc" : "#fffaf0"); set(b.r, "stroke-width", lit ? 12 : 7); tf(b, `translate(${-570 + i * 380} 0) scale(${lit ? 1 + .06 * Math.max(0, Math.sin((t - tBa) * 4)) * (1 - ramp(t, tBa + 1, tBa + 1.5)) : 1})`); });
    popAt(s.hd, 810, 160, t, t0 + 1.2);
    const gk = ramp(t, tGr - .2, tGr + 1.4), sk = ramp(t, tRe - .1, tRe + .6);
    if (sk <= 0) { s.rA.set(lerp(240, 470, gk)); tf(s.rA, "translate(810 450)"); op(s.rB, 0); }
    else { s.rA.set(240); s.rB.set(240); tf(s.rA, `translate(${810 - 120 - 40 * sk} ${450 - 30 * sk}) rotate(${-6 * sk})`); tf(s.rB, `translate(${810 + 120 + 40 * sk} ${450 + 30 * sk}) rotate(${-6 * sk})`); op(s.rB, 1); }
    popAt(s.g1, 560, 700, t, tGr - .1); popAt(s.g2, 1060, 700, t, tRe - .1);
    xPop(s.row1, 0, 300, t, tH - .1); xPop(s.row2, 0, 620, t, tU - .2);
    if (xCUrun(s.cu, "basil3", t, {x: 480, h: 640})) { const [bx, by] = xCUpt(SHORT ? 930 : 820, SHORT ? 640 : 620); tf(s.cu.dec.ball, `translate(${bx} ${by + 8 * Math.sin(t * 3)})`); }
    tf(s.vb, `translate(1200 320) scale(${Math.max(0, pop(t, tN - .3))})`);
    xPop(s.tab, 810, 700, t, tGo - .4); s.tr.forEach((g, i) => op(g, ramp(t, [tGo, tRp][i] - .2, [tGo, tRp][i] + .1)));
    popAt(s.lvl, 810, 70, t, a("primary", .1)); op(s.lvl, on(t, a("primary", .1), b3 ? b3.t0 - .3 : 1e9, .2)); };
  return s; })();

/* ======================================================================================================================
   WHY IT MATTERS: Pip at home with a cold (blanket, tissues) asks for antibiotics -> Heart: the wrong idea with a cross at the START,
   antibiotic + bacterium works / + virus does not -> on "colds" the doctor gives rest, water and tissues -> TB: many months of medicine
   (a calendar, a pill pack) -> on "measles" resting at home, a grown-up brings water -> on "vaccine" the vaccine: the best protection. */
function xPill(p, k = 1) { const g0 = el("g", {}, p), g = el("g", {transform: `scale(${k})`}, g0); el("rect", xA({x: -60, y: -26, width: 120, height: 52, rx: 26, fill: "#fff", "stroke-width": 6}), g);
  el("path", xA({d: "M0 -26 H34 Q60 -26 60 0 Q60 26 34 26 H0 Z", fill: "#e63946", "stroke-width": 6}), g); return g0; }
function xCalendar(p, months = 6) { const g = el("g", {}, p); g.ticks = [];
  for (let m = 0; m < months; m++) { const c = el("g", {transform: `translate(${(m % 3) * 250 - 250} ${Math.floor(m / 3) * 260 - 130})`}, g);
    el("rect", xA({x: -110, y: -110, width: 220, height: 220, rx: 18, fill: "#fff", "stroke-width": 6}), c); el("rect", {x: -110, y: -110, width: 220, height: 46, rx: 18, fill: "#e63946"}, c);
    xT(c, 0, -76, ["month 1", "month 2", "month 3", "month 4", "month 5", "month 6"][m], 26, "#fff");
    for (let d = 0; d < 20; d++) { const tk = el("path", {d: "M-7 0 L-2 6 L8 -6", fill: "none", stroke: "#06a77d", "stroke-width": 5, "stroke-linecap": "round", transform: `translate(${-80 + (d % 5) * 40} ${-30 + Math.floor(d / 5) * 34})`}, c); g.ticks.push(tk); } }
  return g; }
S.clinic = (() => { const s = scene("clinic", "#e0fbfc", "#bde0fe"), st = xWhole(s);
  s.P = el("g", {}, st); xBg(s.P, xGrad([[0, "#ffe5d9"], [1, "#fcd5ce"]])); el("rect", {x: -700, y: 760, width: 3300, height: 1500, fill: "#d8a48f"}, s.P);
  el("rect", xA({x: -60, y: 100, width: 420, height: 320, rx: 20, fill: "#bde0fe", "stroke-width": 8}), s.P); el("path", {d: "M150 100 V420 M-60 260 H360", stroke: INK, "stroke-width": 8}, s.P);
  s.pip = xBud(s.P, "pip"); s.blank = el("path", xA({d: "M520 1000 Q500 700 640 640 Q760 600 900 650 Q1010 720 980 1000 Z", fill: "#a2d2ff", "stroke-width": 7}), s.P);
  el("path", {d: "M560 760 Q760 720 960 780 M540 880 Q760 840 975 900", fill: "none", stroke: "#fff", "stroke-width": 8, opacity: .6}, s.P);
  const tb = el("g", {transform: "translate(1180 860)"}, s.P); el("rect", xA({x: -110, y: -80, width: 220, height: 110, rx: 12, fill: "#ffafcc", "stroke-width": 6}), tb); el("path", xA({d: "M-30 -80 Q0 -150 30 -80", fill: "#fff", "stroke-width": 5}), tb); xT(tb, 0, 0, "tissues", 30, INK);
  const mb = el("g", {transform: "translate(1440 820)"}, s.P); el("rect", xA({x: -120, y: -130, width: 240, height: 160, rx: 14, fill: "#fff", "stroke-width": 6}), mb); el("rect", {x: -120, y: -80, width: 240, height: 50, fill: "#e63946"}, mb); xT(mb, 0, -42, "medicine", 32, "#fff");
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#e0fbfc"], [1, "#bde0fe"]]));
  s.note = el("g", {transform: "translate(810 190)"}, s.A); el("rect", xA({x: -470, y: -80, width: 940, height: 160, rx: 26, fill: "#fff9c4", "stroke-width": 7}), s.note);
  tf(xCross(s.note, 30), "translate(-380 0)"); xT(s.note, 40, 18, "A cold needs antibiotics", 54, INK);
  const prow = (y, germ, res, good) => { const g = el("g", {transform: `translate(0 ${y})`}, s.A); el("rect", xA({x: 180, y: -100, width: 1260, height: 200, rx: 36, fill: "#fffaf0", "stroke-width": 7}), g);
    tf(xPill(g, 1), "translate(330 0)"); xT(g, 470, 20, "+", 70, INK); germ(g);
    const c = chip(g, res, good ? "#06a77d" : "#6c757d", {fs: 50}); tf(c, "translate(1170 0)"); op(c, 1); return g; };
  s.w1 = prow(480, g => tf(xRod(g, 170), "translate(640 0) rotate(-10)"), "works ✓", true);
  s.w2 = prow(740, g => { tf(xVirus(g, 12, 5), "translate(640 0)"); el("circle", {cx: 640, cy: 0, r: 40, fill: "none", stroke: "#7209b7", "stroke-width": 5, "stroke-dasharray": "9 7"}, g); }, "does not work", false);
  xT(s.w1, 640, 82, "bacterium", 30, "#2a9d8f"); xT(s.w2, 640, 82, "virus", 30, "#7209b7");
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#f1faee"], [1, "#a8dadc"]])); el("rect", {x: -700, y: 700, width: 3300, height: 1500, fill: "#cdb4db"}, s.B);
  const doc = xPerson(s.B, {coat: true, hair: "#1b1b1b", skin: "#c68642", legs: false}); tf(doc, "translate(520 720) scale(1.35)");
  el("rect", xA({x: 300, y: 700, width: 1100, height: 60, fill: "#fff", "stroke-width": 6}), s.B);
  const gl = el("g", {transform: "translate(860 690)"}, s.B); el("path", xA({d: "M-40 -130 H40 L32 0 H-32 Z", fill: "#caf0f8", "stroke-width": 6}), gl); el("rect", {x: -34, y: -90, width: 68, height: 86, fill: "#48cae4", opacity: .7}, gl);
  const ts = el("g", {transform: "translate(1080 690)"}, s.B); el("rect", xA({x: -90, y: -90, width: 180, height: 90, rx: 10, fill: "#ffafcc", "stroke-width": 6}), ts); el("path", xA({d: "M-26 -90 Q0 -150 26 -90", fill: "#fff", "stroke-width": 5}), ts);
  emo(s.B, 1300, 610, 110, "🛏️");
  s.rw = [["rest", 1300, "#3a86ff"], ["water", 860, "#06a77d"], ["tissues", 1080, "#ef476f"]].map(([n, x, c]) => { const ch = chip(s.B, n, c, {fs: 44}); ch.x = x; return ch; });
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#fefae0"], [1, "#faedcd"]])); s.cal = xCalendar(s.C); tf(s.cal, "translate(700 520)");
  const pk = el("g", {transform: "translate(1420 520)"}, s.C); el("rect", xA({x: -150, y: -200, width: 300, height: 400, rx: 26, fill: "#dee2e6", "stroke-width": 7}), pk);
  for (let i = 0; i < 10; i++) { const x = -70 + (i % 2) * 140, y = -150 + Math.floor(i / 2) * 76; el("circle", xA({cx: x, cy: y, r: 26, fill: "#fff", "stroke-width": 4}), pk); }
  s.cTB = chip(s.C, "TB: antibiotics for many months", "#2a9d8f", {fs: 44});
  s.D = el("g", {}, st); xBg(s.D, xGrad([[0, "#ffd6a5"], [1, "#ffadad"]])); el("rect", {x: -700, y: 760, width: 3300, height: 1500, fill: "#cb997e"}, s.D);
  el("rect", xA({x: 200, y: 560, width: 760, height: 220, rx: 30, fill: "#fff", "stroke-width": 7}), s.D); el("rect", xA({x: 200, y: 520, width: 150, height: 120, rx: 30, fill: "#fff", "stroke-width": 6}), s.D);
  const kid = el("g", {transform: "translate(330 560)"}, s.D); el("circle", xA({r: 56, fill: "#f1c27d"}), kid); el("path", xA({d: "M-54 -10 Q-60 -70 0 -66 Q60 -70 54 -10 Q30 -40 0 -42 Q-30 -40 -54 -10 Z", fill: "#3d2c1e", "stroke-width": 4}), kid);
  el("path", {d: "M-26 6 q8 -6 16 0 M10 6 q8 -6 16 0", fill: "none", stroke: INK, "stroke-width": 5, "stroke-linecap": "round"}, kid);
  el("path", xA({d: "M300 600 Q600 520 940 590 V700 Q600 700 300 700 Z", fill: "#a2d2ff", "stroke-width": 7}), s.D);
  const mum = xPerson(s.D, {shirt: "#e76f51", long: true, hair: "#1b1b1b", skin: "#e0ac69"}); tf(mum, "translate(1250 900) scale(1.35)");
  const gl2 = el("g", {transform: "translate(1110 640)"}, s.D); el("path", xA({d: "M-34 -110 H34 L28 0 H-28 Z", fill: "#caf0f8", "stroke-width": 6}), gl2); el("rect", {x: -28, y: -76, width: 56, height: 72, fill: "#48cae4", opacity: .7}, gl2);
  s.cD = chip(s.D, "measles: rest and care at home", "#7209b7", {fs: 44});
  s.E = el("g", {}, st); xBg(s.E, xGrad([[0, "#06a77d"], [1, "#2a9d8f"]]));
  const sh = el("g", {transform: "translate(810 450)"}, s.E); el("path", xA({d: "M0 -300 L240 -210 Q250 120 0 300 Q-250 120 -240 -210 Z", fill: "#fffaf0", "stroke-width": 10}), sh);
  tf(xTick(sh, 110), "translate(0 -20)"); s.cE = chip(s.E, "💉 the vaccine: the best protection", "#ffd166", {fs: 48, ink: INK});
  s.cu = xCU(st, "pip", "#ffe5d9", "#fcd5ce", d => { el("rect", {x: -700, y: 760, width: 3300, height: 1500, fill: "#d8a48f"}, d); });
  s.run = t => { const a = (w, f) => cue("clinic", w, f), t0 = SC.clinic.t0, p2 = xSeg("pip2"), tNq = a("quite", .2), tBa = a("bacteria", .25), tCo = a("colds", .32), tTB = a("t#1", .55), tMe = a("measles", .7), tVa = a("vaccine", .85);
    const pS = p2 ? p2.t1 + .3 : t0, sP = t < pS;
    xVis(s.P, sP); xVis(s.A, xIn(t, pS, tCo - .1)); xVis(s.B, xIn(t, tCo - .1, tTB - .2)); xVis(s.C, xIn(t, tTB - .2, tMe - .1)); xVis(s.D, xIn(t, tMe - .1, tVa - .1)); xVis(s.E, t >= tVa - .1);
    if (sP) xShow(s.pip, SHORT ? 810 : 740, 980, 560, "sit", t);
    xPop(s.note, 810, 190, t, pS + .05); xPop(s.w1, 0, 480, t, tBa - .2); xPop(s.w2, 0, 740, t, a("viruses", .3) - .1);
    s.rw.forEach((c, i) => popAt(c, c.x, 380, t, tCo + .5 + i * .5));
    s.cal.ticks.forEach((k, i) => op(k, t > tTB + .3 + i * .03 ? 1 : 0)); popAt(s.cTB, 810, 150, t, tTB + .2);
    popAt(s.cD, 810, 150, t, tMe + .3); popAt(s.cE, 810, 840, t, tVa + .2); };
  return s; })();

/* ======================================================================================================================
   REAL LIFE IN SINGAPORE: the arm mark again ("BCG") -> a newborn asleep in a hospital cot, "BCG ✓ birth" -> a first-birthday cake,
   "MMR ✓ 12 months", "MMR ✓ 15 months" -> the Child Health Booklet, open at its (generic, drawn) vaccination page. */
function xStamp(p, text, col = "#06a77d") { const g = el("g", {}, p); el("rect", {x: -text.length * 15 - 30, y: -42, width: text.length * 30 + 60, height: 84, rx: 16, fill: "#fff", stroke: col, "stroke-width": 8}, g);
  xT(g, 0, 16, text, 46, col, {class: ""}); return g; }
S.sgVaccine = (() => { const s = scene("sgVaccine", "#fff3c4", "#ffd166"), st = xWhole(s);
  s.A = el("g", {}, st); xArmBg(s.A); s.arm = xArm(s.A); tf(s.arm, "translate(810 380)"); s.arm.sweat.forEach(d => op(d, 0));
  s.lab = el("g", {}, s.arm); el("path", {d: "M-160 -80 L60 -330", stroke: INK, "stroke-width": 6}, s.lab); s.labC = chip(s.lab, "BCG mark", "#06a77d", {fs: 46}); tf(s.labC, "translate(150 -360)"); op(s.labC, 1);
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#e7ecef"], [1, "#cfe1f2"]])); el("rect", {x: -700, y: 780, width: 3300, height: 1500, fill: "#b8c0ff"}, s.B);
  const cot = el("g", {transform: "translate(810 640)"}, s.B); el("rect", xA({x: -380, y: -40, width: 760, height: 220, rx: 30, fill: "#e0fbfc", "stroke-width": 8}), cot);
  for (let i = 0; i < 9; i++) el("path", {d: `M${-340 + i * 85} -40 V180`, stroke: "#90e0ef", "stroke-width": 8}, cot);
  el("rect", xA({x: -330, y: -110, width: 660, height: 90, rx: 40, fill: "#ffd6e0", "stroke-width": 6}), cot);
  const bb = el("g", {transform: "translate(-140 -110)"}, cot); el("circle", xA({r: 70, fill: "#f4c79b"}), bb); el("path", {d: "M-30 0 q10 -8 20 0 M14 0 q10 -8 20 0", fill: "none", stroke: INK, "stroke-width": 5, "stroke-linecap": "round"}, bb); el("path", {d: "M-6 26 q6 5 12 0", fill: "none", stroke: INK, "stroke-width": 4}, bb);
  el("path", xA({d: "M-70 -10 Q-70 -80 0 -80 Q70 -80 70 -10 Q40 -56 0 -56 Q-40 -56 -70 -10 Z", fill: "#bde0fe", "stroke-width": 5}), bb);
  xT(cot, 160, -160, "z z z", 46, "#7b2cbf"); s.stB = xStamp(s.B, "BCG ✓ birth");
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#ffc8dd"], [1, "#ffafcc"]])); el("rect", {x: -700, y: 720, width: 3300, height: 1500, fill: "#e9c46a"}, s.C);
  const cake = el("g", {transform: "translate(620 720)"}, s.C); el("rect", xA({x: -260, y: -220, width: 520, height: 220, rx: 30, fill: "#fff1e6", "stroke-width": 8}), cake);
  el("path", xA({d: "M-260 -170 Q-200 -120 -140 -170 Q-80 -120 -20 -170 Q40 -120 100 -170 Q160 -120 220 -170 Q250 -150 260 -170 V-220 H-260 Z", fill: "#ff8fab", "stroke-width": 6}), cake);
  el("rect", xA({x: -16, y: -330, width: 32, height: 110, rx: 10, fill: "#4cc9f0", "stroke-width": 5}), cake); s.flame = el("path", xA({d: "M0 -380 Q24 -350 0 -330 Q-24 -350 0 -380 Z", fill: "#ffbe0b", "stroke-width": 4}), cake);
  xT(cake, 0, -80, "1", 110, "#ef476f");
  s.st1 = xStamp(s.C, "MMR ✓ 12 months", "#7209b7"); s.st2 = xStamp(s.C, "MMR ✓ 15 months", "#7209b7");
  s.D = el("g", {}, st); xBg(s.D, xGrad([[0, "#fefae0"], [1, "#e9edc9"]]));
  const bk = el("g", {transform: "translate(810 500)"}, s.D); el("path", xA({d: "M-620 -340 Q-300 -380 0 -330 Q300 -380 620 -340 V360 Q300 320 0 370 Q-300 320 -620 360 Z", fill: "#fffaf0", "stroke-width": 9}), bk);
  el("path", {d: "M0 -330 V370", stroke: INK, "stroke-width": 6}, bk); xT(bk, -310, -250, "Child Health Booklet", 46, "#2a9d8f"); xT(bk, 310, -250, "Immunisation", 46, "#2a9d8f");
  for (let r = 0; r < 5; r++) { el("path", {d: `M60 ${-170 + r * 100} H560`, stroke: "#adb5bd", "stroke-width": 4}, bk); el("rect", {x: 80, y: -150 + r * 100, width: 220, height: 30, rx: 8, fill: "#dee2e6"}, bk);
    tf(xTick(bk, 22), `translate(470 ${-132 + r * 100})`); }
  emo(bk, -310, 40, 220, "👶");
  s.cD = chip(s.D, "Ask a grown-up to show you!", "#e63946", {fs: 46});
  s.run = t => { const a = (w, f) => cue("sgVaccine", w, f), t0 = SC.sgVaccine.t0, tS = a("singapore", .2), tM = a("measles", .5), tF = a("few", .62), tAsk = a("ask", .8);
    xVis(s.A, t < tS - .1); xVis(s.B, xIn(t, tS - .1, tM - .1)); xVis(s.C, xIn(t, tM - .1, tAsk - .1)); xVis(s.D, t >= tAsk - .1);
    op(s.lab, ramp(t, a("little", .05), a("little", .05) + .3));
    popAt(s.stB, 1080, 260, t, a("birth", .35) - .1); tf(s.flame, `scale(${1 + .06 * Math.sin(t * 13)} 1)`);
    popAt(s.st1, 1120, 460, t, a("year", .55) - .1); popAt(s.st2, 1120, 600, t, tF + .2);
    popAt(s.cD, 810, 100, t, tAsk + .3); };
  return s; })();

/* ======================================================================================================================
   WHAT YOU CAN DO (three quick cuts, one per sentence): cough into a tissue in class, then the bin -> soap at the school canteen sink
   (SCRUB SCRUB!) -> a mask on the MRT, and the polyclinic queue-number screen -> Momo at the sink, scrubbing her paws. */
S.sgCanteen = (() => { const s = scene("sgCanteen", "#e0fbfc", "#bde0fe"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#fefae0"], [1, "#f1e3c6"]])); el("rect", xA({x: 180, y: 60, width: 900, height: 360, rx: 10, fill: "#2d6a4f", "stroke-width": 10}), s.A);
  xT(s.A, 630, 250, "Science", 70, "#fff"); el("rect", {x: -700, y: 760, width: 3300, height: 1500, fill: "#ddb892"}, s.A);
  el("rect", xA({x: 300, y: 700, width: 700, height: 50, fill: "#b08968", "stroke-width": 6}), s.A);
  s.kidA = el("g", {}, s.A); s.kid = xKidN(s.kidA); s.tis = el("g", {}, s.A); el("path", xA({d: "M-40 -40 Q0 -60 40 -40 L50 30 Q0 50 -50 30 Z", fill: "#fff", "stroke-width": 5}), s.tis);
  const bin = el("g", {transform: "translate(1380 900)"}, s.A); el("path", xA({d: "M-90 -220 H90 L70 0 H-70 Z", fill: "#6c757d", "stroke-width": 7}), bin); el("rect", xA({x: -100, y: -240, width: 200, height: 30, rx: 10, fill: "#495057", "stroke-width": 6}), bin);
  s.cA = chip(s.A, "🤧 cover your cough with a tissue", "#3a86ff", {fs: 42});
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#caf0f8"], [1, "#90e0ef"]])); for (let i = 0; i < 12; i++) el("rect", {x: -150 + i * 170, y: -60, width: 168, height: 600, fill: i % 2 ? "#e0fbfc" : "#caf0f8"}, s.B);
  el("rect", xA({x: -400, y: 560, width: 2600, height: 120, fill: "#adb5bd", "stroke-width": 7}), s.B); el("ellipse", xA({cx: 810, cy: 600, rx: 300, ry: 50, fill: "#6c757d", "stroke-width": 6}), s.B);
  el("path", xA({d: "M810 300 V200 H960 V250", fill: "none", stroke: INK, "stroke-width": 30}), s.B); el("path", {d: "M810 300 V200 H960 V250", fill: "none", stroke: "#ced4da", "stroke-width": 18, "stroke-linecap": "round"}, s.B);
  s.water = el("path", {d: "M960 260 V560", stroke: "#4cc9f0", "stroke-width": 16, "stroke-linecap": "round", opacity: .8}, s.B);
  s.hands = el("g", {}, s.B); [-1, 1].forEach(sd => { const h = el("g", {transform: `translate(${sd * 70} 0) scale(${sd} 1)`}, s.hands);
    el("path", xA({d: "M-380 460 L-120 140", fill: "none", stroke: INK, "stroke-width": 110}), h); el("path", {d: "M-380 460 L-120 140", fill: "none", stroke: "#e8b27e", "stroke-width": 96, "stroke-linecap": "round"}, h);
    el("path", xA({d: "M-190 60 Q-120 0 -30 -10 Q40 -14 50 30 Q56 70 10 90 Q-60 120 -150 160 Q-210 140 -190 60 Z", fill: "#e8b27e", "stroke-width": 7}), h);
    el("path", xA({d: "M-120 20 Q-110 -50 -60 -60 Q-30 -60 -40 -30 Q-60 0 -80 30", fill: "#e8b27e", "stroke-width": 6}), h); });
  s.foam = []; seed = 15; for (let i = 0; i < 16; i++) s.foam.push({e: el("circle", {r: 14 + rnd() * 22, fill: "#fff", stroke: "#90e0ef", "stroke-width": 4}, s.B), x: -170 + rnd() * 340, y: -10 + rnd() * 120, p: rnd() * 6});
  s.scrub = xWord(s.B, "SCRUB SCRUB!", "#ffd60a", 110); s.cB = chip(s.B, "🧼 soap before you eat", "#06a77d", {fs: 44});
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#e9ecef"], [1, "#ced4da"]]));
  el("rect", xA({x: -150, y: 80, width: 1000, height: 360, rx: 40, fill: "#adb5bd", "stroke-width": 8}), s.C); el("rect", {x: -100, y: 130, width: 900, height: 230, rx: 30, fill: "#90e0ef"}, s.C);
  el("rect", {x: -150, y: 440, width: 1000, height: 600, fill: "#dee2e6"}, s.C); el("rect", xA({x: -150, y: 640, width: 1000, height: 70, fill: "#2a9d8f", "stroke-width": 6}), s.C);
  for (let i = 0; i < 4; i++) el("path", {d: `M${-60 + i * 260} 80 V20`, stroke: INK, "stroke-width": 8}, s.C);
  const mk = xPerson(s.C, {shirt: "#3a86ff", mask: true, hair: "#3d2c1e", skin: "#f1c27d"}); tf(mk, "translate(350 600) scale(1.25)"); const mrt = chip(s.C, "MRT", "#e63946", {fs: 40}); tf(mrt, "translate(700 40)"); op(mrt, 1);
  const scr = el("g", {transform: "translate(1300 420)"}, s.C); el("rect", xA({x: -330, y: -260, width: 660, height: 440, rx: 30, fill: "#1b1b3a", "stroke-width": 10}), scr);
  xT(scr, 0, -170, "POLYCLINIC", 46, "#90e0ef"); xT(scr, 0, -90, "Now serving", 40, "#fff"); s.qn = xT(scr, 0, 60, "1024", 150, "#ffd60a"); xT(scr, 0, 150, "Counter 3", 40, "#fff");
  s.cC = chip(s.C, "😷 feel unwell? wear a mask, see a doctor", "#7209b7", {fs: 40});
  s.cu = xCU(st, "momo", "#caf0f8", "#90e0ef", d => { el("rect", xA({x: -400, y: 820, width: 2600, height: 1400, fill: "#adb5bd", "stroke-width": 7}), d);
    d.foam = []; seed = 21; for (let i = 0; i < 10; i++) d.foam.push({e: el("circle", {r: 16 + rnd() * 22, fill: "#fff", stroke: "#90e0ef", "stroke-width": 4}, d), x: rnd(), y: rnd(), p: rnd() * 6}); });
  s.run = t => { const a = (w, f) => cue("sgCanteen", w, f), t0 = SC.sgCanteen.t0, tCo = a("cough", .2), tW = a("wash", .45), tI = a("if", .7), m2 = xSeg("momo2");
    const endC = m2 ? m2.t0 - .3 : 1e9; xVis(s.A, t < tW - .1); xVis(s.B, xIn(t, tW - .1, tI - .1)); xVis(s.C, xIn(t, tI - .1, endC));
    // A: the cough into the tissue, then the tissue goes in the bin
    const kb = ramp(t, tCo + 1.4, tCo + 2.4); tf(s.kidA, `translate(${lerp(620, 1080, kb)} 900) scale(1)`); xBodyLife(s.kid, t);
    const tk = ramp(t, tCo + 1.9, tCo + 2.5); tf(s.tis, `translate(${lerp(lerp(700, 1160, kb), 1380, tk)} ${lerp(500, 690, tk)}) scale(${1 - .5 * tk})`); op(s.tis, 1 - ramp(t, tCo + 2.4, tCo + 2.6));
    popAt(s.cA, 810, 850, t, tCo - .3);
    // B: lather and scrub
    tf(s.hands, `translate(${810 + 30 * Math.sin(t * 14)} 440)`); s.foam.forEach(f => { tf(f.e, `translate(${810 + f.x + 20 * Math.sin(t * 9 + f.p)} ${430 + f.y + 10 * Math.cos(t * 8 + f.p)})`); op(f.e, ramp(t, tW + .3 + f.p * .1, tW + .6 + f.p * .1)); });
    set(s.water, "stroke-dashoffset", t * 300); set(s.water, "stroke-dasharray", "40 20");
    xWordRun(s.scrub, SHORT ? 1100 : 1350, 200, t, a("soap", .55) - .05, 1.8, -8); popAt(s.cB, 810, 850, t, tW + .2);
    s.qn.textContent = t > tI + 1.6 ? "1025" : "1024"; popAt(s.cC, 810, 850, t, tI + .1);
    if (xCUrun(s.cu, "momo2", t, {x: 520, h: 600})) s.cu.dec.foam.forEach(f => { const [fx, fy] = xCUpt((SHORT ? 600 : 520) - 160 + f.x * 320 + 18 * Math.sin(t * 9 + f.p), (SHORT ? 1000 : 940) - f.y * 160 + 10 * Math.cos(t * 7 + f.p)); tf(f.e, `translate(${fx} ${fy})`); }); };
  return s; })();

/* ======================================================================================================================
   TRY THIS: the germ size model on the kitchen table, everything 20,000 times bigger: a peppercorn (measles virus, about 4 to 5 mm),
   a stick of chalk (TB bacterium, about 8 cm), a beach ball (white blood cell, about 42 cm; BOING! as it lands). Drawn to ONE scale
   (1 px = 0.7 mm), labels as rows: the thing above, what it stands for below (rule 10). */
S.try = (() => { const s = scene("try", "#ffe5d9", "#ffcad4"), st = xWhole(s), K = 600 / 420;      // px per mm: the 42 cm ball is 600 px
  const kitchen = p => { xBg(p, xGrad([[0, "#fff1e6"], [1, "#fde2e4"]])); for (let i = 0; i < 10; i++) for (let j = 0; j < 4; j++) el("rect", {x: -150 + i * 200, y: -60 + j * 130, width: 196, height: 126, fill: "#fff", stroke: "#e9d8d0", "stroke-width": 3}, p);
    el("rect", xA({x: -700, y: 660, width: 3300, height: 60, fill: "#bc8a5f", "stroke-width": 6}), p); el("rect", {x: -700, y: 720, width: 3300, height: 1500, fill: "#d4a373"}, p); };
  const pep = p => { const g = el("g", {}, p); el("circle", {r: 4.5 * K / 2 + 1, fill: "#3d2c1e", stroke: INK, "stroke-width": 1.5}, g); return g; };
  const chalk = p => { const g = el("g", {}, p); el("rect", xA({x: -80 * K / 2, y: -5 * K, width: 80 * K, height: 10 * K, rx: 5 * K, fill: "#fdfcdc", "stroke-width": 4}), g); return g; };
  const ball = p => { const g = el("g", {}, p), r = 300; const cp = xClip(g, ["circle", {r}]); el("circle", {r, fill: "#fff"}, cp);
    ["#e63946", "#ffbe0b", "#3a86ff"].forEach((c, i) => el("path", {d: `M0 0 L${Math.cos(i * 2.09) * 400} ${Math.sin(i * 2.09) * 400} L${Math.cos(i * 2.09 + 1.05) * 400} ${Math.sin(i * 2.09 + 1.05) * 400} Z`, fill: c}, cp));
    el("circle", {r, fill: "none", stroke: INK, "stroke-width": 8}, g); el("circle", {r: 40, fill: "#fff", stroke: INK, "stroke-width": 5}, g); el("ellipse", {cx: -110, cy: -140, rx: 60, ry: 30, fill: "#fff", opacity: .45, transform: "rotate(-35 -110 -140)"}, g); return g; };
  s.A0 = el("g", {}, st); xBg(s.A0, xGrad([[0, "#ffd6e0"], [1, "#ffadc6"]])); el("rect", xA({x: 260, y: 220, width: 1100, height: 600, rx: 50, fill: "#fffaf0", "stroke-width": 9}), s.A0);
  xT(s.A0, 810, 320, "You need:", 60, INK, {class: ""}); [["🧂", "a peppercorn", 480], ["🖍️", "a stick of chalk", 810], ["🏐", "a beach ball", 1140]].forEach(([e, n, x]) => { emo(s.A0, x, 520, 150, e); xT(s.A0, x, 700, n, 42, "#7209b7", {class: ""}); });
  s.A = el("g", {}, st); kitchen(s.A); s.pA = el("g", {}, s.A); tf(pep(s.pA), "scale(4)"); s.cA = el("g", {}, s.A); tf(chalk(s.cA), "scale(4)");
  const cl4 = chip(s.A, "4 times closer", "#1b1b3a", {fs: 36}); tf(cl4, "translate(200 780)"); op(cl4, 1);
  s.l1 = el("g", {}, s.A); el("path", {d: "M0 -14 V-90", stroke: INK, "stroke-width": 4}, s.l1); xT(s.l1, 0, -150, "peppercorn", 44, INK); xT(s.l1, 0, -100, "measles virus", 36, "#7209b7");
  s.l2 = el("g", {}, s.A); el("path", {d: "M0 -14 V-90", stroke: INK, "stroke-width": 4}, s.l2); xT(s.l2, 0, -150, "stick of chalk", 44, INK); xT(s.l2, 0, -100, "TB bacterium", 36, "#2a9d8f");
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#22223b"], [1, "#4a4e69"]])); el("rect", {x: -700, y: 720, width: 3300, height: 1500, fill: "#6f4518"}, s.B);
  for (let i = 0; i < 9; i++) el("path", {d: `M${-150 + i * 240} 720 L${-400 + i * 300} 1100`, stroke: "#5a3714", "stroke-width": 8}, s.B); s.bB = ball(s.B); s.boing = xWord(s.B, "BOING!", "#ffd60a", 140);
  s.C = el("g", {}, st); kitchen(s.C); s.bC = ball(s.C); s.pC = pep(s.C); s.cC = chalk(s.C);
  const lab = (x, y, a, b, c) => { const g = el("g", {transform: `translate(${x} ${y})`}, s.C); el("path", {d: "M0 0 V-120", stroke: INK, "stroke-width": 4}, g); xT(g, 0, -190, a, 40, INK); xT(g, 0, -140, b, 34, c); return g; };
  lab(160, 640, "peppercorn", "measles virus", "#7209b7"); lab(450, 630, "chalk", "TB bacterium", "#2a9d8f"); const lb = el("g", {transform: "translate(620 160)"}, s.C); el("path", {d: "M0 0 L150 90", stroke: INK, "stroke-width": 4}, lb); xT(lb, -40, -50, "beach ball", 40, INK); xT(lb, -40, 0, "white blood cell", 34, "#3a0ca3");
  s.chip = chip(s.C, "Everything 20,000 times bigger", "#7209b7", {fs: 44});
  s.head = chip(st, "🔍 TRY THIS AT HOME", "#e63946", {fs: 44});
  s.run = t => { const a = (w, f) => cue("try", w, f), t0 = SC.try.t0, tP = a("peppercorn", .2), tCh = a("chalk", .45), tWh = a("white", .55), tBe = a("beach", .65), tLi = a("line", .8);
    xVis(s.A0, t < tP - .4); xVis(s.A, xIn(t, tP - .4, tWh - .1)); xVis(s.B, xIn(t, tWh - .1, tLi - .1)); xVis(s.C, t >= tLi - .1);
    tf(s.pA, `translate(420 640) scale(${Math.max(0, pop(t, tP))})`); op(s.l1, ramp(t, tP, tP + .3)); tf(s.l1, "translate(420 610)");
    tf(s.cA, `translate(1000 625) scale(${Math.max(0, pop(t, tCh))})`); op(s.l2, ramp(t, tCh, tCh + .3)); tf(s.l2, "translate(1000 590)");
    // the ball drops onto the table and bounces once (BOING!)
    const u = t - (tBe - .25), y = u < 0 ? -500 : u < .45 ? lerp(-500, 420, (u / .45) ** 2) : 420 - 160 * Math.sin(Math.min(1, (u - .45) / .7) * Math.PI) * Math.exp(-(u - .45) * 1.5);
    tf(s.bB, `translate(810 ${y}) scale(${u > .4 && u < .55 ? 1.08 : 1} ${u > .4 && u < .55 ? .9 : 1})`); xWordRun(s.boing, 1300, 620, t, tBe + .2, 1.6, 8);
    tf(s.bC, "translate(1040 360)"); tf(s.pC, "translate(160 655)"); tf(s.cC, "translate(450 650)"); popAt(s.chip, 810, 840, t, tLi + .3);
    popAt(s.head, 810, 70, t, t0 - .2); op(s.head, on(t, t0 - .2, tLi - .1, .2)); };
  return s; })();

/* ======================================================================================================================
   THINK ABOUT IT: TB medicine for many months (a calendar fills with ticks) -> on "why" a person who feels better (no longer resting),
   the medicine and a big "?" -> "Answer next time!". */
S.think = (() => { const s = scene("think", "#3a0ca3", "#7209b7"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#3a0ca3"], [1, "#7209b7"]])); s.cal = xCalendar(s.A); tf(s.cal, "translate(810 560) scale(.95)");
  s.title = xT(st, 810, 110, "🤔 Think about it!", 80, "#ffe14d");
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#f72585"], [1, "#7209b7"]]));
  const pr = xPerson(s.B, {shirt: "#06d6a0", hair: "#1b1b1b", skin: "#c68642"}); tf(pr, "translate(520 700) scale(1.3)"); emo(s.B, 690, 330, 90, "😊");
  const pk = el("g", {transform: "translate(1000 640)"}, s.B); el("rect", xA({x: -110, y: -150, width: 220, height: 300, rx: 22, fill: "#dee2e6", "stroke-width": 7}), pk);
  for (let i = 0; i < 8; i++) el("circle", xA({cx: -50 + (i % 2) * 100, cy: -100 + Math.floor(i / 2) * 66, r: 22, fill: i < 3 ? "#ced4da" : "#fff", "stroke-width": 4}), pk);
  s.q = xT(s.B, 1340, 520, "?", 300, "#ffd60a");
  s.c = chip(st, "Why keep taking TB medicine, even after you feel better?", "#e63946", {fs: 36}); s.ans = chip(st, "Answer next time!", "#f72585", {fs: 46});
  s.run = t => { const a = (w, f) => cue("think", w, f), t0 = SC.think.t0, tW = a("why", .35), tN = a("next", .9);
    xVis(s.A, t < tW - .1); xVis(s.B, t >= tW - .1);
    s.cal.ticks.forEach((k, i) => op(k, t > t0 + .3 + i * .025 ? 1 : 0));
    tf(s.title, `translate(810 110) scale(${Math.max(0, pop(t, t0 - .2))}) translate(-810 -110)`);
    tf(s.q, `translate(1340 520) scale(${Math.max(0, pop(t, tW + .2)) * (1 + .06 * Math.sin(t * 5))}) translate(-1340 -520)`);
    popAt(s.c, 810, 230, t, tW + .3); popAt(s.ans, 810, 850, t, tN - .1); };
  return s; })();

/* ======================================================================================================================
   CLOSE: CFG.close's rows over the school field, each with its own picture (a rod splitting; a body cell with new viruses; a pill with a
   tick for the rod and none for the virus) -> on "little" a cut to the arm mark -> on "tiniest" the rod and the balls at true scale -> tease. */
S.close = (() => { const s = scene("close", "#7cc6fe", "#e9f7ff"), st = xWhole(s), CL = CFG.close || {rows: []};
  s.A = el("g", {}, st); xField(s.A); s.rem = chip(s.A, "🧠 So remember!", "#3a0ca3", {fs: 70});
  const BG = [["#2a9d8f", "#264653"], ["#7209b7", "#3c096c"], ["#e63946", "#9d0208"]];
  s.sh = CL.rows.map(([e, lab, w, f, col], i) => { const g = el("g", {}, st); xBg(g, xGrad([[0, BG[i][0]], [1, BG[i][1]]]));
    el("rect", xA({x: 330, y: 250, width: 960, height: 560, rx: 50, fill: "#fffaf0", "stroke-width": 9}), g); g.c = chip(g, e + "  " + lab, col, {fs: 46}); g.w = w; g.f = f; return g; });
  s.ra = xRod(s.sh[0], 300); s.rb = xRod(s.sh[0], 300); s.sp = xWord(s.sh[0], "SPLIT!", "#ffd60a", 110);
  const cc = el("g", {transform: "translate(810 530)"}, s.sh[1]); xCell(cc, 220, 8); s.nv = [];
  for (let i = 0; i < 12; i++) { const v = xVirus(cc, 9, i); s.nv.push({v, a: i / 12 * Math.PI * 2, r: i % 2 ? 250 : 160}); }
  const p3 = el("g", {transform: "translate(810 530)"}, s.sh[2]); tf(xPill(p3, 1.6), "translate(0 -170)");
  tf(xRod(p3, 220), "translate(-220 30)"); tf(xTick(p3, 46), "translate(-220 160)"); tf(xVirus(p3, 15, 4), "translate(220 30)");
  el("circle", {cx: 220, cy: 30, r: 46, fill: "none", stroke: "#7209b7", "stroke-width": 5, "stroke-dasharray": "9 7"}, p3); tf(xCross(p3, 36), "translate(220 160)");
  xT(p3, -220, -40, "bacterium", 40, "#2a9d8f"); xT(p3, 220, -40, "virus", 40, "#7209b7");
  s.B = el("g", {}, st); xArmBg(s.B); s.arm = xArm(s.B); tf(s.arm, "translate(810 380)"); s.arm.sweat.forEach(d => op(d, 0));
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#ffe3ea"], [1, "#f7a8bd"]])); const tr = el("g", {transform: "translate(810 470)"}, s.C);
  tf(xRod(tr, 930), "translate(0 -60)"); for (let i = 0; i < 15; i++) tf(xVirus(tr, 31, i + 1), `translate(${-434 + i * 62} 70)`);
  xT(tr, 0, -170, "TB bacterium", 48, INK); xT(tr, 0, 170, "15 measles viruses", 48, "#7209b7");
  s.tease = chip(st, CL.tease || "🌏 Next time: more science from your world!", "#3a0ca3", {fs: 42});
  s.run = t => { const a = (w, f) => cue("close", w, f), t0 = SC.close.t0, tL = a("little", .62), tTi = a("tiniest", .72), tN = a(CL.teaseWord || "next", .85);
    const T = s.sh.map(g => cue("close", g.w, g.f)); xVis(s.A, t < T[0] - .1);
    s.sh.forEach((g, i) => { const v = xIn(t, T[i] - .1, i < 2 ? T[i + 1] - .1 : tL - .1); xVis(g, v); popAt(g.c, 810, 160, t, T[i]); });
    xVis(s.B, xIn(t, tL - .1, tTi - .1)); xVis(s.C, t >= tTi - .1); popAt(s.rem, 810, 420, t, t0 + .1);
    const tS = a("splits", .2), sk = ramp(t, tS - .2, tS + .5); s.ra.set(lerp(300, 420, ramp(t, T[0], tS - .3)) * (sk > 0 ? 300 / 420 : 1)); s.rb.set(300);
    if (sk <= 0) { tf(s.ra, "translate(810 530)"); op(s.rb, 0); } else { tf(s.ra, `translate(${810 - 160 * ease(sk)} ${530 - 60 * ease(sk)})`); tf(s.rb, `translate(${810 + 160 * ease(sk)} ${530 + 60 * ease(sk)})`); op(s.rb, 1); }
    xWordRun(s.sp, 1120, 340, t, tS, 1.4, -6);
    s.nv.forEach((o, i) => { const k = ease(ramp(t, T[1] + .5 + i * .12, T[1] + 1.2 + i * .12)); tf(o.v, `translate(${Math.cos(o.a) * o.r * (.3 + .7 * k)} ${Math.sin(o.a) * o.r * (.3 + .7 * k)})`); op(o.v, k > 0 ? 1 : 0); });
    popAt(s.tease, 810, 850, t, tN); };
  return s; })();

/* the welcome board: a cut to a closer framing on "Second" and back to the wide one on "third" (house rule: no picture holds over 10 s) */
(function () { const W0 = S.welcome.run; S.welcome.run = t => { W0(t); const c2 = cue("welcome", "second", .55) - .1, c3 = cue("welcome", "third", .8) - .1;
  if (xIn(t, c2, c3)) { const b = S.welcome.board; tf(b, b.getAttribute("transform") + " translate(0 12) scale(1.18)"); } }; })();
