/* ep16/scenes.js: TheOneApp, Explored EP16 "The Fruit Bat Mystery! How did a virus get from bats to people?" (the narrated scenes
   outside the journey; the BE THE THING journey is in ep16/pov.js). Load after common.js, geo_map.js (the shared Natural Earth region map),
   ep16/geo16.js (EP16's world map and peninsula places), ep16/kid16.js (the series pupil), ep16/spr16.js (buddy pictures),
   ep16/mouth16.js (lip-sync), ep16/lib16.js (EP09's mosquitoes, pots and HDB corridor). Built from ep16/SCRIPT.md after the go of 4 Dec 2026.
   Rule 9: drawn true to the world (the flying fox and the Lesser Dog-faced Fruit Bat, farm pigs, Aedes and Culex mosquitoes, the Nipah
   virus with no face); maps are Natural Earth with places at their real positions. Rule 10: one kind of label per row.
   Rule 3: gentle (no one shown ill, no animal drawn sick, never inside the pig). House rules: cut, don't pan (pictures change with clean
   cuts on Heart's words, never inside a buddy's line); no still picture over 10 s; buddies are the teacher's plain paintings; comic
   sound-words PLOP!, NOM!, THUD!, SNIFF SNIFF!, CHOMP!, BZZZ!, CLANK!, SCRUB!, SPLASH!, SNAP!, HOP!, POP! (thick dark outline). */

/* ---------- helpers (x = EP16, after EP15's) ---------- */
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
/* ---------- where each scene sits in a Short (1080 x 1920): the scene point (cx, cy) goes to the box centre at scale k ---------- */
const xFIT = {povShrink: [810, 520, .92], povTree: [810, 500, .9], povBat: [900, 470, .9], povFall: [810, 470, .9], povLook: [860, 470, .9],
  povPig: [810, 470, .9], povGrow: [810, 520, .8], caseFile: [810, 470, .74], newVirus: [810, 470, .62], caseClosed: [810, 470, .74]};
const xSmooth = P => { const n = P.length; return `M${(P[n - 1][0] + P[0][0]) / 2} ${(P[n - 1][1] + P[0][1]) / 2} ` + P.map((q, k) => { const m = P[(k + 1) % n]; return `Q${q[0]} ${q[1]} ${(q[0] + m[0]) / 2} ${(q[1] + m[1]) / 2}`; }).join(" ") + " Z"; };

/* ======================================================================================================================
   EP16 DRAWINGS. Rule 9: drawn, but true to the world. The flying fox (Pteropus): a large fruit bat with a fox-like face, big dark eyes,
   a reddish-brown neck (mantle), black leathery wings with long finger bones and a hooked thumb; friendly, never fangs or red eyes.
   The Lesser Dog-faced Fruit Bat (Cynopterus, Singapore's most commonly seen bat): small, brown, a short dog-like face, white-edged ears.
   Farm pigs: pink-grey, realistic; none drawn sick. The Nipah virus: a roundish, slightly irregular enveloped particle with a fine
   fringe of short surface spikes, NO face. People in the case file: plain silhouettes (no faces of patients). ---------- */
const NIGHT = [[0, "#08142c"], [.55, "#16305c"], [1, "#27457a"]];
function xNight(p, sd = 3, moon = [1390, 120]) { xBg(p, xGrad(NIGHT)); seed = sd;
  for (let i = 0; i < 70; i++) el("circle", {cx: -400 + rnd() * 2500, cy: -700 + rnd() * 1200, r: 1.5 + rnd() * 2.5, fill: "#fff", opacity: .3 + rnd() * .5}, p);
  if (moon) { const m = el("g", {transform: `translate(${moon[0]} ${moon[1]})`}, p); el("circle", {r: 170, fill: "#fff6d5", opacity: .07}, m); el("circle", {r: 110, fill: "#fff6d5", opacity: .12}, m);
    el("circle", {r: 64, fill: "#fff3c4", stroke: INK, "stroke-width": 5}, m); el("circle", {cx: -20, cy: -12, r: 12, fill: "#efe0a8"}, m); el("circle", {cx: 18, cy: 20, r: 8, fill: "#efe0a8"}, m); } }
// oil palms far off on the horizon (a Malaysian lowland look; no named place)
function xPalms(p, y, col = "#0c1f3b", sd = 5) { const g = el("g", {}, p); seed = sd; el("rect", {x: -700, y, width: 3300, height: 1800, fill: col}, g);
  for (let i = 0; i < 16; i++) { const x = -200 + i * 140 + rnd() * 60, h = 80 + rnd() * 70, tr = el("g", {transform: `translate(${x} ${y + 4})`}, g);
    el("path", {d: `M0 0 Q${-6 + rnd() * 12} ${-h / 2} 0 ${-h}`, stroke: col, "stroke-width": 9, fill: "none"}, tr);
    for (let k = 0; k < 8; k++) { const a = (-170 + k * 20 + rnd() * 8) * Math.PI / 180, L = 55 + rnd() * 25, ax = Math.cos(a) * L, ay = Math.sin(a) * L;
      el("path", {d: `M0 ${-h} Q${ax * .6} ${-h + ay - 16} ${ax} ${-h + ay + 26}`, stroke: col, "stroke-width": 7, fill: "none", "stroke-linecap": "round"}, tr); } }
  return g; }
// a mango leaf (long and pointed), base at (0, 0), pointing along +x
function xLeaf(p, L, col = "#2d6a4f", rib = "#1b4332") { const g = el("g", {}, p);
  el("path", {d: `M0 0 Q${L * .45} ${-L * .2} ${L} 0 Q${L * .45} ${L * .2} 0 0 Z`, fill: col, stroke: INK, "stroke-width": Math.max(2, L * .025)}, g);
  el("path", {d: `M${L * .05} 0 L${L * .92} 0`, stroke: rib, "stroke-width": Math.max(1.5, L * .016)}, g); return g; }
// a ripe mango hanging from its stalk (stalk end up), r = half its height; o.bite: the bat's neat bite on the upper right
function xMango(p, r, o = {}) { const g = el("g", {}, p);
  const d = `M0 ${-r} C${.78 * r} ${-1.02 * r} ${.98 * r} ${-.28 * r} ${.84 * r} ${.34 * r} C${.7 * r} ${.95 * r} ${.12 * r} ${1.12 * r} ${-.26 * r} ${.96 * r} C${-.72 * r} ${.76 * r} ${-.88 * r} ${.08 * r} ${-.72 * r} ${-.46 * r} C${-.58 * r} ${-.9 * r} ${-.3 * r} ${-1 * r} 0 ${-r} Z`;
  if (o.stalk !== false) g.stalk = el("path", {d: `M0 ${-r * .96} Q${.08 * r} ${-1.25 * r} ${-.04 * r} ${-1.55 * r}`, stroke: "#5b3a22", "stroke-width": Math.max(3, r * .08), fill: "none", "stroke-linecap": "round"}, g);
  el("path", {d, fill: xMango.g || (xMango.g = xGrad([[0, "#a7c957"], [.3, "#ffd23f"], [.72, "#ff8c42"], [1, "#e4572e"]], "linearGradient", {x1: .15, y1: 0, x2: .85, y2: 1})), stroke: INK, "stroke-width": Math.max(3, r * .05)}, g);
  el("ellipse", {cx: -.36 * r, cy: -.3 * r, rx: .16 * r, ry: .34 * r, fill: "#fff", opacity: .32, transform: `rotate(22 ${-.36 * r} ${-.3 * r})`}, g);
  seed = o.sd || 4; for (let i = 0; i < 16; i++) { const a = rnd() * 6.28, rr = rnd() * .7 * r; el("circle", {cx: Math.cos(a) * rr * .75, cy: Math.sin(a) * rr * .9 + .05 * r, r: Math.max(1, r * .017), fill: "#fff6c8", opacity: .7}, g); }
  g.bite = el("g", {opacity: o.bite ? 1 : 0}, g); const bx = .5 * r, by = -.42 * r, br = .3 * r;
  for (let i = 0; i < 8; i++) { const a = -2.3 + i * .55; el("circle", {cx: bx + Math.cos(a) * br, cy: by + Math.sin(a) * br, r: br * .24, fill: "#ffcf3f", stroke: "#d98e04", "stroke-width": Math.max(1.5, r * .02)}, g.bite); }
  el("circle", {cx: bx, cy: by, r: br, fill: "#ffcf3f", stroke: "#d98e04", "stroke-width": Math.max(2, r * .03)}, g.bite);
  el("ellipse", {cx: bx - .05 * r, cy: by + .02 * r, rx: br * .62, ry: br * .5, fill: "#ffe17a"}, g.bite);
  for (let i = 0; i < 5; i++) el("path", {d: `M${bx - br * .7 + i * br * .35} ${by - br * .55} q${br * .05} ${br * .5} 0 ${br * 1.1}`, stroke: "#f0b429", "stroke-width": Math.max(1, r * .012), fill: "none"}, g.bite);
  return g; }
// a mango tree (o.night: moonlit colours); trunk base at (0, 0), about 900 tall, 800 wide; g.fruit = its mangoes
function xMangoTree(p, o = {}) { const g = el("g", {}, p), n = o.night;
  const T = n ? "#3b2b22" : "#6b4a33", C1 = n ? "#113a32" : "#2d6a4f", C2 = n ? "#1b5044" : "#40916c";
  el("path", xA({d: "M-60 0 Q-28 -180 -44 -310 L44 -310 Q28 -180 60 0 Z", fill: T}), g);
  el("path", {d: "M-30 -300 Q-130 -390 -240 -430 M30 -300 Q140 -400 250 -440 M0 -300 V-500", stroke: T, "stroke-width": 28, fill: "none", "stroke-linecap": "round"}, g);
  seed = o.sd || 11; [[-280, -480, 180], [0, -590, 230], [280, -490, 180], [-160, -680, 170], [160, -690, 180], [0, -430, 170], [-360, -380, 120], [360, -390, 120]].forEach(([x, y, r], i) => el("circle", xA({cx: x, cy: y, r, fill: i % 2 ? C1 : C2}), g));
  for (let i = 0; i < 26; i++) { const a = rnd() * Math.PI * 2, rr = 330 + rnd() * 110; tf(xLeaf(g, 80, i % 2 ? C2 : C1), `translate(${Math.cos(a) * rr * 1.12} ${-540 + Math.sin(a) * rr * .72}) rotate(${a * 57.3 + 80 * (rnd() - .5)})`); }
  g.fruit = []; (o.fruit || [[-220, -330], [130, -350], [290, -390], [-70, -390], [-330, -300]]).forEach(([x, y], i) => { const m = xMango(g, 30, {sd: i + 2}); tf(m, `translate(${x} ${y})`); g.fruit.push(m); });
  return g; }
/* the fruit bat, front view, upright frame: feet at (0, 0), head up at about (0, -330). Hanging upside down = rotate(180) (feet up).
   o.kind "fox" (a flying fox, Pteropus) or "dog" (the Lesser Dog-faced Fruit Bat). g.head (nod / chew), g.jaw. */
function xBat(p, o = {}) { const g = el("g", {}, p), dog = o.kind === "dog";
  const FUR = dog ? "#7a5236" : "#2f231f", MAN = dog ? "#a7774e" : "#c0692c", WING = dog ? "#4a3b33" : "#211816", BONE = dog ? "#cdb59b" : "#6e5a50";
  g.wings = el("g", {}, g);
  el("path", xA({d: "M-74 -252 Q-158 -200 -126 -60 Q-96 -10 -30 -4 L30 -4 Q96 -10 126 -60 Q158 -200 74 -252 Z", fill: WING}), g.wings);
  [-1, 1].forEach(s => { el("path", {d: `M${s * 66} -242 Q${s * 128} -160 ${s * 104} -40`, stroke: BONE, "stroke-width": 6, fill: "none", "stroke-linecap": "round"}, g.wings);
    el("path", {d: `M${s * 44} -232 Q${s * 76} -150 ${s * 54} -22`, stroke: BONE, "stroke-width": 5, fill: "none", "stroke-linecap": "round", opacity: .8}, g.wings);
    el("path", xA({d: `M${s * 76} -252 q${s * 24} -14 ${s * 14} -38`, fill: "none", "stroke-width": 7}), g.wings); });
  [-1, 1].forEach(s => el("path", xA({d: `M${s * 16} -8 L${s * 20} 10 M${s * 12} 4 q${-s * 6} 10 ${-s * 2} 18 M${s * 22} 4 q${s * 6} 10 ${s * 2} 18`, fill: "none", "stroke-width": 6}), g));
  el("path", xA({d: "M-84 -248 Q-64 -306 0 -310 Q64 -306 84 -248 Q42 -222 0 -226 Q-42 -222 -84 -248 Z", fill: MAN}), g);
  g.head = el("g", {transform: "translate(0 -332)"}, g); const H = g.head;
  [-1, 1].forEach(s => { el("path", xA({d: `M${s * 28} -50 L${s * 56} -114 L${s * 68} -40 Z`, fill: FUR}), H); if (dog) el("path", {d: `M${s * 36} -54 L${s * 55} -98 L${s * 61} -50 Z`, fill: "#b08463"}, H); });
  el("path", xA({d: dog ? "M-62 -30 Q-66 -80 0 -82 Q66 -80 62 -30 Q56 18 26 40 Q0 52 -26 40 Q-56 18 -62 -30 Z" : "M-58 -36 Q-62 -86 0 -88 Q62 -86 58 -36 Q50 10 24 56 Q0 74 -24 56 Q-50 10 -58 -36 Z", fill: FUR}), H);
  if (!dog) el("path", {d: "M-30 -8 Q0 6 30 -8 L18 44 Q0 58 -18 44 Z", fill: "#4a352c", opacity: .8}, H);      // the long fox-like muzzle
  [-1, 1].forEach(s => { el("ellipse", {cx: s * 27, cy: -30, rx: 17, ry: 19, fill: "#07070e", stroke: INK, "stroke-width": 3}, H); el("circle", {cx: s * 27 + 6, cy: -37, r: 6, fill: "#fff"}, H); el("circle", {cx: s * 27 - 5, cy: -24, r: 2.6, fill: "#fff", opacity: .7}, H); });
  const ny = dog ? 30 : 50; el("ellipse", {cx: 0, cy: ny, rx: 14, ry: 9, fill: "#141414"}, H); [-1, 1].forEach(s => el("circle", {cx: s * 5, cy: ny, r: 3, fill: "#5a5a5a"}, H));
  g.jaw = el("path", {d: `M-12 ${ny + 12} Q0 ${ny + 18} 12 ${ny + 12}`, fill: "none", stroke: "#07070e", "stroke-width": 4, "stroke-linecap": "round"}, H);
  g.chew = k => set(g.jaw, "d", `M-12 ${ny + 12} Q0 ${ny + 18 + 6 * k} 12 ${ny + 12}`);
  return g; }
// the flying fox in flight, seen from the front (swooping at us): wings spread, span about 1100; g.flap(k), k -1 (down) .. 1 (up)
function xBatFly(p, o = {}) { const g = el("g", {}, p), dog = o.kind === "dog";
  const FUR = dog ? "#7a5236" : "#2f231f", MAN = dog ? "#a7774e" : "#c0692c", MEM = dog ? "#4f3f35" : "#2a1f1c", BONE = dog ? "#cdb59b" : "#7a665c";
  g.w = [-1, 1].map(s => { const w = el("g", {}, g);
    el("path", xA({d: `M${s * 40} -40 L${s * 270} -150 L${s * 540} -40 Q${s * 450} 0 ${s * 480} 80 Q${s * 390} 90 ${s * 340} 150 Q${s * 210} 120 ${s * 60} 90 Z`, fill: MEM}), w);
    el("path", {d: `M${s * 40} -40 L${s * 270} -150 M${s * 270} -150 L${s * 540} -40 M${s * 270} -150 L${s * 480} 80 M${s * 270} -150 L${s * 340} 150`, stroke: BONE, "stroke-width": 7, "stroke-linecap": "round", fill: "none"}, w);
    el("path", xA({d: `M${s * 270} -150 q${s * 10} -30 ${s * -6} -44`, fill: "none", "stroke-width": 7}), w); return w; });
  el("ellipse", xA({cx: 0, cy: 30, rx: 62, ry: 104, fill: FUR}), g); el("path", xA({d: "M-66 -40 Q0 -86 66 -40 Q40 -6 0 -10 Q-40 -6 -66 -40 Z", fill: MAN}), g);
  const H = el("g", {transform: "translate(0 -92) scale(.78)"}, g);
  [-1, 1].forEach(s => el("path", xA({d: `M${s * 28} -50 L${s * 56} -114 L${s * 68} -40 Z`, fill: FUR}), H));
  el("path", xA({d: "M-58 -36 Q-62 -86 0 -88 Q62 -86 58 -36 Q50 10 24 56 Q0 74 -24 56 Q-50 10 -58 -36 Z", fill: FUR}), H);
  [-1, 1].forEach(s => { el("ellipse", {cx: s * 27, cy: -30, rx: 17, ry: 19, fill: "#07070e", stroke: INK, "stroke-width": 3}, H); el("circle", {cx: s * 27 + 6, cy: -37, r: 6, fill: "#fff"}, H); });
  el("ellipse", {cx: 0, cy: 50, rx: 14, ry: 9, fill: "#141414"}, H);
  [-1, 1].forEach(s => el("path", xA({d: `M${s * 26} 130 l${s * 10} 34`, fill: "none", "stroke-width": 7}), g));
  g.flap = k => g.w.forEach((w, i) => { const s = i ? 1 : -1; tf(w, `translate(${s * 40} -40) rotate(${s * -22 * k}) scale(1 ${1 - .35 * Math.abs(k)}) translate(${-s * 40} 40)`); });
  g.flap(0); return g; }
/* a farm pig, side view facing right: feet on y = 0, about 600 long. o.lie: lying asleep in the straw (legs tucked, eyes shut).
   g.ear (twitch it), g.head. Pink-grey and realistic; never drawn sick. */
function xPig(p, o = {}) { const g = el("g", {}, p), SK = o.skin || "#eec0b6", SH = "#d79e95", lie = o.lie;
  const b = el("g", {transform: lie ? "translate(0 34)" : ""}, g);
  if (!lie) [[-170, 1], [-110, 0], [120, 1], [175, 0]].forEach(([x, far]) => { el("rect", xA({x: x - 22, y: -70, width: 44, height: 70, rx: 10, fill: far ? SH : SK, "stroke-width": 5}), b); el("rect", xA({x: x - 22, y: -20, width: 44, height: 20, rx: 5, fill: "#6d4c41", "stroke-width": 5}), b); });
  el("path", xA({d: "M-250 -170 C-258 -278 -110 -310 40 -304 C178 -300 248 -250 252 -168 C256 -86 206 -52 130 -50 L-160 -50 C-232 -52 -244 -100 -250 -170 Z", fill: SK}), b);
  el("path", {d: "M-230 -110 Q0 -70 230 -110 Q200 -56 130 -54 L-160 -54 Q-215 -58 -230 -110 Z", fill: SH, opacity: .7}, b);
  [[-150, -230], [-60, -250], [40, -240], [-100, -170], [100, -200]].forEach(([x, y]) => el("path", {d: `M${x} ${y} q8 -10 16 0`, stroke: "#c98f86", "stroke-width": 3, fill: "none"}, b));
  el("path", xA({d: "M-252 -190 q-30 -20 -24 -46 q8 -22 26 -8 q10 12 -6 22", fill: "none", stroke: SH, "stroke-width": 7}), b);      // the curly tail
  g.head = el("g", {transform: "translate(250 -180)"}, b); const H = g.head;
  el("path", xA({d: "M-40 -70 Q40 -96 86 -40 Q104 0 96 40 Q60 74 0 70 Q-50 60 -60 10 Z", fill: SK}), H);
  el("path", xA({d: "M80 -16 L128 -22 Q150 -20 150 12 Q150 44 128 44 L84 42 Z", fill: SK}), H);
  el("ellipse", xA({cx: 146, cy: 11, rx: 13, ry: 30, fill: "#e8968e", "stroke-width": 5}), H); [-10, 12].forEach(y => el("ellipse", {cx: 147, cy: 11 + y, rx: 4, ry: 7, fill: "#7a3e3a"}, H));
  if (lie || o.asleep) el("path", {d: "M38 -22 q14 9 28 0", stroke: INK, "stroke-width": 5, fill: "none", "stroke-linecap": "round"}, H);
  else { el("circle", {cx: 52, cy: -22, r: 9, fill: INK}, H); el("circle", {cx: 55, cy: -25, r: 3, fill: "#fff"}, H); }
  el("path", {d: "M98 52 Q118 58 136 50", stroke: INK, "stroke-width": 4, fill: "none", "stroke-linecap": "round"}, H);
  g.ear = el("g", {transform: "translate(10 -66)"}, H); el("path", xA({d: "M0 0 L76 -16 L58 46 Z", fill: SH, "stroke-width": 5}), g.ear); el("path", {d: "M10 4 L60 -6 L50 32 Z", fill: "#e9a59c"}, g.ear);
  return g; }
// a pig seen from above (asleep in a row in its pen): body along +x, about 170 long
function xPigTop(p, sd = 1) { const g = el("g", {}, p); seed = sd * 31;
  el("path", {d: "M-84 0 q-26 -10 -18 -26 q10 -10 14 4", fill: "none", stroke: "#c98f86", "stroke-width": 5, "stroke-linecap": "round"}, g);
  el("ellipse", xA({cx: 0, cy: 0, rx: 84, ry: 50, fill: "#eec0b6", "stroke-width": 4}), g); el("path", {d: "M-60 -14 Q0 -30 60 -14", stroke: "#d79e95", "stroke-width": 7, fill: "none", opacity: .8}, g);
  el("circle", xA({cx: 84, cy: 0, r: 38, fill: "#eec0b6", "stroke-width": 4}), g);
  [-1, 1].forEach(s => el("path", xA({d: `M78 ${s * 22} L104 ${s * 48} L112 ${s * 18} Z`, fill: "#d79e95", "stroke-width": 3}), g));
  el("ellipse", xA({cx: 122, cy: 0, rx: 12, ry: 17, fill: "#e8968e", "stroke-width": 3}), g); [-6, 6].forEach(y => el("ellipse", {cx: 123, cy: y, rx: 3, ry: 4, fill: "#7a3e3a"}, g));
  return g; }
// the pig's snout, seen from just above (first person: it comes down at us); g.nose = the disc (flare it)
function xSnout(p) { const g = el("g", {}, p), SK = "#eec0b6";
  el("path", xA({d: "M-760 -700 L760 -700 L640 80 Q420 300 0 320 Q-420 300 -640 80 Z", fill: SK, "stroke-width": 10}), g);
  [-1, 1].forEach(s => { el("path", xA({d: `M${s * 420} -620 L${s * 700} -520 L${s * 540} -300 Z`, fill: "#d79e95", "stroke-width": 8}), g);
    el("ellipse", {cx: s * 330, cy: -330, rx: 26, ry: 22, fill: INK}, g); el("circle", {cx: s * 330 + 8, cy: -337, r: 8, fill: "#fff"}, g); });
  seed = 44; for (let i = 0; i < 40; i++) { const x = -600 + rnd() * 1200, y = -650 + rnd() * 700; el("path", {d: `M${x} ${y} l${4 - rnd() * 8} -16`, stroke: "#c99088", "stroke-width": 3}, g); }
  g.nose = el("g", {transform: "translate(0 60)"}, g); el("ellipse", xA({rx: 330, ry: 230, fill: "#e8968e", "stroke-width": 10}), g.nose);
  el("ellipse", {cx: -40, cy: -70, rx: 200, ry: 90, fill: "#f3b3ab", opacity: .55}, g.nose);
  g.nl = [-1, 1].map(s => { const n = el("ellipse", {cx: s * 120, cy: 20, rx: 54, ry: 92, fill: "#6b2f2c", stroke: INK, "stroke-width": 6}, g.nose); return n; });
  return g; }
// pig pens from above at night (or dawn): open-sided, concrete floors, metal rails; rows of sleeping pigs. In an oblique view.
function xPens(p, o = {}) { const g = el("g", {}, p), dawn = o.dawn, cols = o.cols || 5, rows = o.rows || 3, PW = o.pw || 330, PH = o.ph || 230;
  const FLOOR = dawn ? "#c8c2b6" : "#5d6473", RAIL = dawn ? "#8d99ae" : "#8a95a8", GROUND = dawn ? "#9c8b6a" : "#243b2e";
  el("rect", {x: -1200, y: -1200, width: 2400, height: 2400, fill: GROUND}, g);
  g.pens = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = (c - (cols - 1) / 2) * (PW + 30), y = (r - (rows - 1) / 2) * (PH + 70), pg = el("g", {transform: `translate(${x} ${y})`}, g);
    el("rect", xA({x: -PW / 2, y: -PH / 2, width: PW, height: PH, fill: FLOOR, "stroke-width": 5}), pg);
    seed = r * 9 + c * 3 + 1; for (let i = 0; i < 14; i++) el("path", {d: `M${-PW / 2 + rnd() * PW} ${-PH / 2 + rnd() * PH} l${18 - rnd() * 36} ${6 - rnd() * 12}`, stroke: dawn ? "#e9c46a" : "#9c8a4e", "stroke-width": 4, "stroke-linecap": "round"}, pg);
    [0, 1, 2].forEach(k => { const pt = xPigTop(pg, r * 7 + c + k); tf(pt, `translate(${-PW / 2 + 64 + k * 100} ${-PH / 2 + 70 + (k % 2) * 86}) rotate(${(k % 2 ? 200 : 20) + (rnd() - .5) * 40}) scale(.66)`); });
    el("rect", {x: -PW / 2, y: -PH / 2, width: PW, height: PH, fill: "none", stroke: RAIL, "stroke-width": 9}, pg);
    el("rect", {x: -PW / 2, y: -PH / 2, width: PW, height: PH, fill: "none", stroke: "#e9ecef", "stroke-width": 3, opacity: .6}, pg);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => el("circle", {cx: a * PW / 2, cy: b * PH / 2, r: 9, fill: RAIL, stroke: INK, "stroke-width": 3}, pg));
    el("rect", {x: -PW / 2 - 8, y: -PH / 2 - 26, width: PW + 16, height: 22, fill: dawn ? "#adb5bd" : "#6c7a8f", stroke: INK, "stroke-width": 3}, pg);     // the zinc roof edge at the back
    pg.c = [x, y]; g.pens.push(pg); }
  return g; }
// the Nipah virus: roundish, slightly irregular (pleomorphic) enveloped particle, a fine fringe of short surface spikes, NO face
function xNipah(p, r, sd = 1) { const g = el("g", {}, p); seed = sd * 53 + 9; const R = [];
  for (let k = 0; k < 12; k++) R.push(r * (.86 + .26 * rnd()));
  const P = R.map((rr, k) => [Math.cos(k / 12 * Math.PI * 2) * rr, Math.sin(k / 12 * Math.PI * 2) * rr]);
  const rAt = a => { const f = ((a / (Math.PI * 2)) * 12 % 12 + 12) % 12, i = Math.floor(f), u = f - i; return lerp(R[i], R[(i + 1) % 12], u) * .93; };
  if (r >= 8) { const n = Math.round(Math.min(52, r * 1.15)); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, r0 = rAt(a);
    el("line", {x1: Math.cos(a) * r0, y1: Math.sin(a) * r0, x2: Math.cos(a) * (r0 + r * .2), y2: Math.sin(a) * (r0 + r * .2), stroke: "#2d6a4f", "stroke-width": Math.max(1.2, r * .065), "stroke-linecap": "round"}, g); } }
  el("path", {d: xSmooth(P), fill: "#bfe6d2", stroke: INK, "stroke-width": Math.max(1.5, r * .08)}, g);
  if (r >= 14) { el("path", {d: xSmooth(P.map(([x, y]) => [x * .62, y * .62])), fill: "none", stroke: "#74c69d", "stroke-width": r * .05, opacity: .7}, g); el("ellipse", {cx: -r * .3, cy: -r * .32, rx: r * .24, ry: r * .15, fill: "#fff", opacity: .55}, g); }
  return g; }
// a plain person silhouette (no face, never ill): feet at (0, 0), about 300 tall
function xSil(p, col = "#4361ee") { const g = el("g", {}, p); el("circle", xA({cy: -250, r: 52, fill: col, "stroke-width": 5}), g);
  el("path", xA({d: "M-72 0 Q-82 -150 -42 -186 Q0 -200 42 -186 Q82 -150 72 0 Z", fill: col, "stroke-width": 5}), g); return g; }
// a case-file folder; a white card with a coloured header; a rubber stamp
function xFolder(p, label, sub) { const g = el("g", {}, p);
  el("path", xA({d: "M-430 -270 H-170 L-130 -310 H60 L100 -270 H430 V300 H-430 Z", fill: "#d9a62e", "stroke-width": 8}), g);
  el("rect", xA({x: -430, y: -240, width: 860, height: 540, rx: 12, fill: "#f4d58d", "stroke-width": 8}), g);
  g.lab = xT(g, 0, -120, label, 64, INK, {class: ""}); if (sub) g.sub = xT(g, 0, -48, sub, 40, "#7f5539", {class: ""}); return g; }
function xCard(p, head, col, w = 960, h = 600) { const g = el("g", {}, p); el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: 34, fill: "#fffaf0", "stroke-width": 8, filter: "url(#sh)"}), g);
  el("rect", {x: -w / 2 + 4, y: -h / 2 + 4, width: w - 8, height: 96, rx: 30, fill: col}, g); el("rect", {x: -w / 2 + 4, y: -h / 2 + 64, width: w - 8, height: 36, fill: col}, g);
  xT(g, 0, -h / 2 + 68, head, 54, "#fff"); g.b = el("g", {}, g); return g; }
function xRubber(p, text, col = "#d62828", fs = 96) { const g = el("g", {}, p); const w = text.length * fs * .58 + 90;
  el("rect", {x: -w / 2, y: -fs * .85, width: w, height: fs * 1.7, rx: 24, fill: "#fff", "fill-opacity": .55, stroke: col, "stroke-width": 16}, g);
  el("rect", {x: -w / 2 + 18, y: -fs * .85 + 18, width: w - 36, height: fs * 1.7 - 36, rx: 14, fill: "none", stroke: col, "stroke-width": 5}, g);
  tx(g, {x: 0, y: fs * .34, "text-anchor": "middle", "font-size": fs, "font-weight": 700, fill: col, "letter-spacing": 5}, text); return g; }
const xStampRun = (g, x, y, t, a, r = -8) => { const k = ramp(t, a - .22, a); tf(g, `translate(${x} ${y}) rotate(${r}) scale(${lerp(2.4, 1, k)})`); op(g, t < a - .22 ? 0 : k); };
// a chain of named links (rule 10: thing names only, one per link). g.links[i]; g.cut(i, k): a red cut through link i, the chain parts
function xChain(p, names, col = "#adb5bd", w = 270) { const g = el("g", {}, p);
  g.links = names.map((n, i) => { const L = el("g", {}, g); L.x = i * (w - 40);
    el("rect", {x: -w / 2, y: -62, width: w, height: 124, rx: 62, fill: "#fffaf0", "fill-opacity": .9, stroke: INK, "stroke-width": 30}, L); el("rect", {x: -w / 2, y: -62, width: w, height: 124, rx: 62, fill: "none", stroke: col, "stroke-width": 16}, L);
    const fs = Math.min(36, (w - 110) / (n.length * .56)); xT(L, -10, fs * .36, n, fs, INK, {class: ""}); tf(L, `translate(${L.x} 0)`); return L; });
  g.slash = el("path", {d: "M-40 -110 L40 110", stroke: "#e63946", "stroke-width": 18, "stroke-linecap": "round", opacity: 0}, g);
  g.cut = (i, k) => { g.links.forEach((L, j) => tf(L, `translate(${L.x + (j > i ? 60 * k : 0)} 0)`)); const x = g.links[i].x + (w - 40) / 2 + 30 * k;
    tf(g.slash, `translate(${x} 0)`); op(g.slash, k > 0 ? 1 : 0); set(g.slash, "stroke-dasharray", "260"); set(g.slash, "stroke-dashoffset", 260 * (1 - clamp(k * 2))); };
  return g; }
// a small round fruit like a ciku (the cold open's fruit under the estate tree); o.bite: half eaten, the seed showing
function xCiku(p, r, o = {}) { const g = el("g", {}, p);
  el("ellipse", xA({rx: r, ry: r * .82, fill: "#9c6b45", "stroke-width": Math.max(3, r * .06)}), g); el("ellipse", {cx: -r * .3, cy: -r * .3, rx: r * .3, ry: r * .16, fill: "#fff", opacity: .25}, g);
  el("path", {d: `M${-r * .1} ${-r * .8} l${r * .05} ${-r * .2}`, stroke: "#5b3a22", "stroke-width": r * .08, "stroke-linecap": "round"}, g);
  if (o.bite) { el("path", xA({d: `M${r * .05} ${-r * .8} Q${r * .5} ${-r * .55} ${r * .35} ${-r * .1} Q${r * .7} ${r * .1} ${r * .55} ${r * .6} Q${r * .9} ${r * .3} ${r} 0 Q${r * .95} ${-r * .6} ${r * .05} ${-r * .8} Z`, fill: "#e9c08f", "stroke-width": Math.max(2, r * .04)}), g);
    el("ellipse", xA({cx: r * .55, cy: -r * .25, rx: r * .12, ry: r * .2, fill: "#1b1b1b", "stroke-width": 2, transform: `rotate(30 ${r * .55} ${-r * .25})`}), g); el("circle", {cx: r * .52, cy: -r * .32, r: r * .04, fill: "#fff", opacity: .8}, g); }
  return g; }
// a fruit tree in the estate garden (the cold open), base at (0, 0), its round brown fruits
function xEstTree(p) { const g = el("g", {}, p); el("path", xA({d: "M-30 0 Q-20 -150 -30 -260 L30 -260 Q20 -150 30 0 Z", fill: "#6b4a33"}), g);
  [[-150, -330, 130], [0, -420, 160], [150, -330, 130], [-70, -280, 110], [80, -270, 110]].forEach(([x, y, r], i) => el("circle", xA({cx: x, cy: y, r, fill: i % 2 ? "#2d6a4f" : "#40916c"}), g));
  [[-120, -250], [60, -240], [140, -300], [-40, -330], [-180, -310]].forEach(([x, y]) => tf(xCiku(g, 20), `translate(${x} ${y})`)); return g; }
// a seedling growing from a seed (k 0..1)
function xSeedling(p) { const g = el("g", {}, p); el("ellipse", xA({cx: 0, cy: 0, rx: 22, ry: 14, fill: "#3d2b1f", "stroke-width": 4}), g);
  g.st = el("path", {d: "M0 -6 Q-6 -60 4 -120", stroke: "#52b788", "stroke-width": 12, fill: "none", "stroke-linecap": "round"}, g);
  g.l1 = xLeaf(g, 70, "#74c69d", "#2d6a4f"); g.l2 = xLeaf(g, 70, "#74c69d", "#2d6a4f");
  g.grow = k => { set(g.st, "stroke-dasharray", "130"); set(g.st, "stroke-dashoffset", 130 * (1 - clamp(k * 1.6)));
    const lk = Math.max(0, pop(k, .55, .4)); tf(g.l1, `translate(4 -118) rotate(-150) scale(${lk})`); tf(g.l2, `translate(4 -118) rotate(-30) scale(${lk})`); }; g.grow(1); return g; }
// a lorry carrying pigs, side view facing right: wheels on y = 0, about 900 long; g.wheels (spin them)
function xLorry(p) { const g = el("g", {}, p);
  el("rect", xA({x: -440, y: -250, width: 600, height: 170, rx: 10, fill: "#8d99ae", "stroke-width": 7}), g);
  [-380, -260, -140, -20, 100].forEach(x => el("rect", {x, y: -250, width: 14, height: 170, fill: "#5c677d"}, g));
  [[-370, -245], [-280, -250], [-190, -246], [-100, -252], [-10, -246], [80, -250]].forEach(([x, y]) => { el("ellipse", xA({cx: x + 30, cy: y + 18, rx: 44, ry: 30, fill: "#eec0b6", "stroke-width": 4}), g); el("path", xA({d: `M${x + 52} ${y} l14 -16 l4 22 Z`, fill: "#d79e95", "stroke-width": 3}), g); });
  [-235, -195, -155].forEach(y => el("path", {d: `M-440 ${y} H160`, stroke: "#5c677d", "stroke-width": 8}, g));
  el("path", xA({d: "M170 -80 V-300 H330 Q400 -300 420 -220 L440 -150 V-80 Z", fill: "#3a86ff", "stroke-width": 7}), g);
  el("path", xA({d: "M200 -280 H320 Q370 -280 386 -220 L394 -190 H200 Z", fill: "#bde0fe", "stroke-width": 5}), g);
  el("rect", xA({x: -460, y: -90, width: 920, height: 34, rx: 6, fill: "#495057", "stroke-width": 6}), g);
  g.wheels = [-330, -200, 330].map(x => { const w = el("g", {transform: `translate(${x} -30)`}, g); el("circle", xA({r: 58, fill: "#212529", "stroke-width": 6}), w);
    el("circle", {r: 26, fill: "#adb5bd", stroke: INK, "stroke-width": 4}, w); w.sp = el("path", {d: "M-24 0 H24 M0 -24 V24", stroke: INK, "stroke-width": 5}, w); return w; });
  return g; }
// a red-and-white barrier pole (the border crossing)
function xBarrier(p) { const g = el("g", {}, p); el("rect", xA({x: -20, y: -120, width: 40, height: 120, fill: "#adb5bd"}), g);
  g.pole = el("g", {transform: "translate(0 -100)"}, g); el("rect", xA({x: 0, y: -14, width: 360, height: 28, rx: 12, fill: "#fff", "stroke-width": 5}), g.pole);
  [40, 120, 200, 280].forEach(x => el("rect", {x, y: -11, width: 40, height: 22, fill: "#e63946"}, g.pole)); return g; }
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
(function () { const files = [...new Set(Object.values(SPR16).map(o => o.file))]; let n = 0, r = false;
  files.forEach(f => { const im = new Image(); im.onload = im.onerror = () => { n++; }; im.src = f; });
  Object.defineProperty(window, "READY", {configurable: true, get() { return r && n >= files.length; }, set(v) { r = v; }}); })();
function xBud(p, who, shadow = true) { const g = el("g", {}, p); g.who = who; g.cur = "";
  g.sh = shadow ? el("ellipse", {rx: 1, ry: 1, fill: INK, opacity: .16}, g) : null; g.imgs = {};
  Object.keys(SPR16).filter(k => k.startsWith(who + "_")).forEach(k => { const S = SPR16[k]; g.imgs[k] = el("image", {href: S.file, width: S.w, height: S.h, opacity: 0}, g); });
  return g; }
function xTalk(who, t) { let m = -1; for (const id in (window.MOUTH || {})) { const M = MOUTH[id]; if (M.who !== who) continue; const sg = xSeg(id);
    if (!sg || t < sg.t0 - .05 || t > sg.t1 + .05) continue; m = M.m[clamp(Math.floor((t - sg.t0) * 30), 0, M.m.length - 1)] || 0; } return m; }
// xShow(g, x, y, h, pose, t): feet at (x, y), body height h; "sit" talks (lip-sync) and blinks by itself, else a painted pose
function xShow(g, x, y, h, pose, t, o = {}) { const w = g.who; let name;
  if (pose === "sit") { const m = Math.max(0, xTalk(w, t)), bl = ((t + {pip: 0, momo: 1.3, basil: 2.1}[w]) % 3.7) < .13;
    name = m === 0 ? (bl ? `${w}_sit_blink` : `${w}_sit_closed`) : `${w}_sit_${m === 1 ? "half" : "wide"}${bl ? "_blink" : ""}`; }
  else name = `${w}_${pose}`;
  if (!SPR16[name]) name = `${w}_sit_closed`;
  const S = SPR16[name];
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
function xBodyLife(K, t) { tf(K.body, `translate(0 ${-3 * Math.max(0, Math.sin(t * 2.4))}) scale(1 ${1 + .008 * Math.sin(t * 2.4)})`);
  const bl = (t % 3.3) < .12; tf(K.eyes, `translate(0 ${bl ? -404 * .85 : 0}) scale(1 ${bl ? .15 : 1})`); }

function xPill(p, k = 1) { const g0 = el("g", {}, p), g = el("g", {transform: `scale(${k})`}, g0); el("rect", xA({x: -60, y: -26, width: 120, height: 52, rx: 26, fill: "#fff", "stroke-width": 6}), g);
  el("path", xA({d: "M0 -26 H34 Q60 -26 60 0 Q60 26 34 26 H0 Z", fill: "#e63946", "stroke-width": 6}), g); return g0; }
function xCalendar(p, months = 6) { const g = el("g", {}, p); g.ticks = [];
  for (let m = 0; m < months; m++) { const c = el("g", {transform: `translate(${(m % 3) * 250 - 250} ${Math.floor(m / 3) * 260 - 130})`}, g);
    el("rect", xA({x: -110, y: -110, width: 220, height: 220, rx: 18, fill: "#fff", "stroke-width": 6}), c); el("rect", {x: -110, y: -110, width: 220, height: 46, rx: 18, fill: "#e63946"}, c);
    xT(c, 0, -76, ["month 1", "month 2", "month 3", "month 4", "month 5", "month 6"][m], 26, "#fff");
    for (let d = 0; d < 20; d++) { const tk = el("path", {d: "M-7 0 L-2 6 L8 -6", fill: "none", stroke: "#06a77d", "stroke-width": 5, "stroke-linecap": "round", transform: `translate(${-80 + (d % 5) * 40} ${-30 + Math.floor(d / 5) * 34})`}, c); g.ticks.push(tk); } }
  return g; }
function xStamp(p, text, col = "#06a77d") { const g = el("g", {}, p); el("rect", {x: -text.length * 15 - 30, y: -42, width: text.length * 30 + 60, height: 84, rx: 16, fill: "#fff", stroke: col, "stroke-width": 8}, g);
  xT(g, 0, 16, text, 46, col, {class: ""}); return g; }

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

// a plain label: a thin line from the thing to its words (rule: no arrowheads)
function pLab(p, dx, dy, text, col = INK, fs = 40) { const g = el("g", {}, p); el("path", {d: `M0 0 L${dx} ${dy}`, stroke: "#fff", "stroke-width": 10, "stroke-linecap": "round"}, g);
  el("path", {d: `M0 0 L${dx} ${dy}`, stroke: INK, "stroke-width": 4.5, "stroke-linecap": "round"}, g);
  const w = text.length * fs * .56 + 36; el("rect", {x: dx - w / 2, y: dy - fs * 1.1, width: w, height: fs * 1.25, rx: 14, fill: "#fff", stroke: INK, "stroke-width": 4}, g);
  tx(g, {x: dx, y: dy - fs * .25, "text-anchor": "middle", "font-size": fs, "font-weight": 700, fill: col}, text); return g; }
/* ---------- EP16 timing helper: the time of a word in ONE segment (the Shorts skip some segments: then never) ---------- */
const xW = (seg, w, f = .5) => { const c = TL.cues[seg]; if (c && c[w] !== undefined) return c[w]; const sg = xSeg(seg); return sg ? sg.t0 + (sg.t1 - sg.t0) * f : 1e9; };
// the HDB estate at dusk (the cold open's place): pink-gold sky, the block, the garden path (ground y = 800, path 870..940)
function xDusk(p, o = {}) { const g = el("g", {}, p); xBg(g, xGrad([[0, "#3d3b7a"], [.45, "#c76b8f"], [.75, "#f6b17a"], [1, "#ffd8a1"]]));
  const E = q9Estate(g, {dawn: true, trees: o.trees || [[-60, 1.1]], x: o.bx === undefined ? 620 : o.bx, k: .78, sd: 23, num: "416"});
  el("rect", {x: -700, y: 1030, width: 3300, height: 1400, fill: "#7cb36a"}, g); el("rect", {x: -700, y: 940, width: 3300, height: 90, fill: "#8fce7e"}, g);
  if (o.tree !== false) { g.tree = xEstTree(g); tf(g.tree, `translate(${o.tx || 1330} 820) scale(${o.tk || 1.25})`); }
  return g; }
// a soft pink lung air sac (for last time's answer), with faint bigger sacs behind
function xSacBg(p) { xBg(p, xGrad([[0, "#fff0f3"], [.6, "#ffc2d1"], [1, "#e5899f"]], "radialGradient", {cx: .5, cy: .45, r: .7})); seed = 41;
  for (let i = 0; i < 9; i++) { const x = -150 + rnd() * 1920, y = -60 + rnd() * 1080, r = 200 + rnd() * 300; el("circle", {cx: x, cy: y, r, fill: "#fff", opacity: .14}, p); el("circle", {cx: x, cy: y, r, fill: "none", stroke: "#d9607f", "stroke-width": 10, opacity: .3}, p); } }
// a pill pack (blister): n pills, the first `taken` already pressed out
function xPack(p, taken = 0) { const g = el("g", {}, p); el("rect", xA({x: -140, y: -190, width: 280, height: 380, rx: 26, fill: "#dee2e6", "stroke-width": 7}), g);
  g.p = []; for (let i = 0; i < 10; i++) { const x = -60 + (i % 2) * 120, y = -140 + Math.floor(i / 2) * 70; el("ellipse", xA({cx: x, cy: y, rx: 40, ry: 24, fill: "#f8f9fa", "stroke-width": 4}), g); g.p.push(tf(xPill(g, .5), `translate(${x} ${y})`) || g.lastChild); }
  return g; }
// a page of the textbook (drawn, our own words): a coloured band with the topic, lines of text
function xPage(p, band, col, lines, w = 1100, h = 640) { const g = el("g", {}, p); el("rect", xA({x: -w / 2 + 16, y: -h / 2 + 16, width: w, height: h, rx: 24, fill: "#e9e2d0", "stroke-width": 0}), g);
  el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: 24, fill: "#fffdf6", "stroke-width": 8}), g); el("rect", {x: -w / 2 + 4, y: -h / 2 + 4, width: w - 8, height: 100, rx: 20, fill: col}, g);
  el("rect", {x: -w / 2 + 4, y: -h / 2 + 60, width: w - 8, height: 44, fill: col}, g); xT(g, 0, -h / 2 + 72, band, 50, "#fff");
  g.l = lines.map((s, i) => tx(g, {x: -w / 2 + 70, y: -h / 2 + 200 + i * 78, "font-size": 50, "font-weight": 700, fill: INK}, s)); return g; }
// a rabbit (a pet), sitting, side view facing right: feet at (0, 0), about 300 tall
function xRabbit(p) { const g = el("g", {}, p), F = "#f1ede4";
  el("ellipse", xA({cx: -20, cy: -100, rx: 120, ry: 100, fill: F}), g); el("circle", xA({cx: -140, cy: -120, r: 30, fill: "#fff"}), g);
  g.ears = el("g", {transform: "translate(70 -250)"}, g); [[-20, -10], [10, 6]].forEach(([dx, r]) => { el("ellipse", xA({cx: dx, cy: -80, rx: 26, ry: 86, fill: F, transform: `rotate(${r - 12} ${dx} 0)`}), g.ears); el("ellipse", {cx: dx, cy: -80, rx: 12, ry: 62, fill: "#ffc8dd", transform: `rotate(${r - 12} ${dx} 0)`}, g.ears); });
  el("ellipse", xA({cx: 80, cy: -200, rx: 82, ry: 70, fill: F}), g); el("circle", {cx: 108, cy: -214, r: 11, fill: INK}, g); el("circle", {cx: 111, cy: -218, r: 3.5, fill: "#fff"}, g);
  el("ellipse", {cx: 160, cy: -190, rx: 10, ry: 8, fill: "#ff8fab"}, g); el("ellipse", xA({cx: 40, cy: -6, rx: 60, ry: 18, fill: F, "stroke-width": 5}), g); return g; }
// hands under a tap (front view), lathering: g.rub(ph)
function xHands(p) { const g = el("g", {}, p), SK = "#e0ac69";
  g.L = el("g", {}, g); g.R = el("g", {}, g);
  [[g.L, -1], [g.R, 1]].forEach(([h, s]) => { el("path", xA({d: `M${s * 400} 400 L${s * 120} 60`, stroke: INK, "stroke-width": 120, fill: "none"}), h); el("path", {d: `M${s * 400} 400 L${s * 120} 60`, stroke: "#3a86ff", "stroke-width": 104, fill: "none", "stroke-linecap": "round"}, h);
    el("path", xA({d: `M${s * 160} 110 Q${s * 40} 40 ${s * 20} -80 Q${s * 10} -150 ${s * 60} -150 Q${s * 120} -150 ${s * 140} -60 L${s * 200} 60 Z`, fill: SK, "stroke-width": 7}), h); });
  g.foam = el("g", {}, g); seed = 61; for (let i = 0; i < 16; i++) el("circle", xA({cx: (rnd() - .5) * 260, cy: -40 + (rnd() - .5) * 170, r: 16 + rnd() * 26, fill: "#fff", "stroke-width": 4, opacity: .95}), g.foam);
  g.rub = ph => { tf(g.L, `translate(${-8 + 14 * Math.sin(ph)} ${10 * Math.cos(ph)})`); tf(g.R, `translate(${8 - 14 * Math.sin(ph)} ${-10 * Math.cos(ph)})`); }; return g; }
function xSink(p) { const g = el("g", {}, p); xBg(g, xGrad([[0, "#e0fbfc"], [1, "#a8dadc"]]));
  for (let i = 0; i < 12; i++) for (let j = 0; j < 5; j++) el("rect", {x: -150 + i * 170, y: -60 + j * 130, width: 166, height: 126, fill: "#fff", stroke: "#cde8ea", "stroke-width": 3}, g);
  el("path", xA({d: "M-700 700 H2600 V2400 H-700 Z", fill: "#dfe7ea"}), g); el("path", xA({d: "M380 700 Q380 900 810 900 Q1240 900 1240 700 Z", fill: "#fff", "stroke-width": 8}), g);
  el("path", xA({d: "M800 690 V420 Q800 360 860 360 H990 V420", fill: "none", stroke: INK, "stroke-width": 44}), g); el("path", {d: "M800 690 V420 Q800 360 860 360 H990 V420", fill: "none", stroke: "#adb5bd", "stroke-width": 30}, g);
  g.water = el("path", {d: "M975 430 V700", stroke: "#90e0ef", "stroke-width": 24, "stroke-linecap": "round", opacity: .9}, g);
  const soap = el("g", {transform: "translate(1380 690)"}, g); el("rect", xA({x: -70, y: -150, width: 140, height: 150, rx: 26, fill: "#ffafcc", "stroke-width": 6}), soap); el("rect", xA({x: -16, y: -210, width: 32, height: 64, fill: "#fff", "stroke-width": 5}), soap); el("path", xA({d: "M16 -200 H70", fill: "none", "stroke-width": 10}), soap);
  xT(soap, 0, -60, "SOAP", 34, "#fff"); return g; }
// three rings that slide together (forest / farm / town); g.k(k): 0 apart, 1 overlapping
function xRings(p) { const g = el("g", {}, p), R = 300;
  const mk = (col, lab, fill) => { const r = el("g", {}, g); el("circle", {r: R, fill, "fill-opacity": .35, stroke: col, "stroke-width": 14}, r); el("circle", {r: R, fill: "none", stroke: INK, "stroke-width": 5}, r);
    xT(r, 0, -R - 30, lab, 50, col, {class: "out"}); r.in = el("g", {}, r); return r; };
  g.r = [mk("#2d6a4f", "forest", "#95d5b2"), mk("#c9184a", "farm", "#ffccd5"), mk("#3a86ff", "town", "#bde0fe")];
  tf(xBat(g.r[0].in, {kind: "fox"}), "translate(0 -90) rotate(180) scale(.42)");
  tf(xPig(g.r[1].in), "translate(10 110) scale(.42)"); tf(xSil(g.r[2].in, "#4361ee"), "translate(-60 120) scale(.75)"); tf(xSil(g.r[2].in, "#f72585"), "translate(70 120) scale(.66)");
  g.path = el("path", {fill: "none", stroke: "#ffd60a", "stroke-width": 16, "stroke-dasharray": "4 30", "stroke-linecap": "round"}, g);
  g.k = (k, j) => { const A = [lerp(-520, -260, k), 40], B = [0, lerp(-120, -60, k)], C = [lerp(520, 260, k), 40]; [A, B, C].forEach((q, i) => tf(g.r[i], `translate(${q[0]} ${q[1]})`));
    const d = `M${A[0]} ${A[1] + 60} Q${(A[0] + B[0]) / 2} ${B[1] - 220} ${B[0]} ${B[1] + 80} Q${(B[0] + C[0]) / 2} ${B[1] - 160} ${C[0]} ${C[1] + 60}`; set(g.path, "d", d);
    set(g.path, "stroke-dashoffset", -60 * j); op(g.path, j > 0 ? 1 : 0); };
  return g; }
// a pie chart (one share lit): share 0..1
function xPie(p, r, share, col) { const g = el("g", {}, p); el("circle", xA({r, fill: "#e9ecef", "stroke-width": 8}), g); g.s = el("path", {fill: col, stroke: INK, "stroke-width": 6, "stroke-linejoin": "round"}, g);
  g.set = k => { const a = -Math.PI / 2 + Math.PI * 2 * share * k, big = share * k > .5 ? 1 : 0; set(g.s, "d", k <= 0 ? "" : `M0 0 L0 ${-r} A${r} ${r} 0 ${big} 1 ${Math.cos(a) * r} ${Math.sin(a) * r} Z`); }; g.set(1); return g; }

/* ======================================================================================================================
   0:00 DUSK AT AN HDB ESTATE (silent cold open), the HOOK, Basil's worry and Heart's calm answer. Cuts on Heart's words:
   wide (the pupil walks home; a small fruit bat flits into the garden tree; PLOP! a bitten fruit lands by the shoe) -> on "A fruit bat"
   the bitten fruit close -> on "seeds" a seedling on the forest floor -> on "nineteen" the 1999 case file: fruit bat, pig, person ->
   on "How" back to the pupil with the fruit, "?" -> Basil (cut) -> the small bat munching calmly, "Singapore checks its bats". */
S.dusk = (() => { const s = scene("dusk", "#3d3b7a", "#ffd8a1"), st = xWhole(s);
  s.A = el("g", {}, st); xDusk(s.A); s.kidA = el("g", {}, s.A); s.kid = xKidN(s.kidA);
  s.batA = el("g", {}, s.A); s.batF = xBatFly(s.batA, {kind: "dog"}); s.batH = xBat(s.A, {kind: "dog"});
  s.fallF = xCiku(s.A, 22, {bite: true}); s.plop = xWord(s.A, "PLOP!", "#ffd60a", 110);
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#c9b79c"], [1, "#a68a64"]])); seed = 7; for (let i = 0; i < 40; i++) el("ellipse", {cx: -150 + rnd() * 1920, cy: -60 + rnd() * 1080, rx: 6 + rnd() * 14, ry: 4 + rnd() * 8, fill: "#8b7355", opacity: .5}, s.B);
  for (let i = 0; i < 30; i++) el("path", {d: `M${-150 + rnd() * 1920} ${700 + rnd() * 400} l${-10 + rnd() * 20} -50`, stroke: "#6a994e", "stroke-width": 10, "stroke-linecap": "round"}, s.B);
  s.fruitB = xCiku(s.B, 270, {bite: true}); tf(s.fruitB, "translate(860 520) rotate(-12)");
  s.labB = el("g", {}, s.B); el("path", {d: "M0 0 L120 -150", stroke: INK, "stroke-width": 5}, s.labB); xT(s.labB, 150, -180, "a seed", 50, "#fff");
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#1b4332"], [1, "#2d6a4f"]])); seed = 3; for (let i = 0; i < 9; i++) { const x = -100 + i * 230; el("rect", {x, y: -100, width: 50 + rnd() * 30, height: 900, fill: "#0b2b20", opacity: .7}, s.C); }
  el("path", {d: "M-700 720 Q810 650 2600 730 V2400 H-700 Z", fill: "#6b4f36"}, s.C); for (let i = 0; i < 26; i++) tf(xLeaf(s.C, 60 + rnd() * 40, "#9c6644", "#7f5539"), `translate(${-150 + rnd() * 1900} ${740 + rnd() * 260}) rotate(${rnd() * 360})`);
  s.seedl = xSeedling(s.C); s.sun = [0, 1, 2].map(i => el("path", {d: `M${300 + i * 260} -80 L${520 + i * 300} 720`, stroke: "#ffe8a3", "stroke-width": 90, opacity: .12}, s.C));
  s.D = el("g", {}, st); xBg(s.D, xGrad([[0, "#2b2d42"], [1, "#3d405b"]])); s.fold = xFolder(s.D, "CASE FILE", "1999"); tf(s.fold, "translate(810 520) scale(1.3)");
  s.icons = [0, 1, 2].map(i => el("g", {}, s.D)); tf(xBat(s.icons[0], {kind: "fox"}), "translate(0 -10) rotate(180) scale(.5)"); tf(xPig(s.icons[1]), "translate(-20 80) scale(.4)"); tf(xSil(s.icons[2], "#4361ee"), "translate(0 130) scale(.8)");
  s.arr = [0, 1].map(() => { const a = el("g", {}, s.D); el("path", {d: "M-50 0 H40", stroke: INK, "stroke-width": 26, "stroke-linecap": "round"}, a); el("path", {d: "M-50 0 H40", stroke: "#ffd60a", "stroke-width": 14, "stroke-linecap": "round"}, a); el("path", xA({d: "M30 -30 L66 0 L30 30 Z", fill: "#ffd60a", "stroke-width": 5}), a); return a; });
  s.E = el("g", {}, st); xDusk(s.E, {bx: 520, tx: 1500}); s.kidE = el("g", {}, s.E); s.kid2 = xKidN(s.kidE); s.qE = xT(s.E, 1180, 330, "?", 260, "#ffd60a");
  s.handF = xCiku(s.E, 30, {bite: true});
  s.F = el("g", {}, st); xBg(s.F, xGrad([[0, "#2b2d6e"], [.6, "#b5648a"], [1, "#f6b17a"]])); const crown = el("g", {transform: "translate(900 -60)"}, s.F);
  [[-500, 120, 260], [-150, 40, 300], [250, 90, 280], [600, 150, 240], [-300, 330, 220], [380, 360, 220]].forEach(([x, y, r], i) => el("circle", xA({cx: x, cy: y, r, fill: i % 2 ? "#2d6a4f" : "#40916c"}), crown));
  el("path", {d: "M-200 380 Q200 300 700 360", stroke: "#6b4a33", "stroke-width": 34, fill: "none", "stroke-linecap": "round"}, crown);
  s.batBig = xBat(s.F, {kind: "dog"}); s.batFruit = xCiku(s.F, 46, {bite: true});
  [[1300, 640], [1450, 560]].forEach(([x, y]) => tf(xCiku(s.F, 40), `translate(${x} ${y})`));
  s.chk = chip(s.F, "✓ Singapore checks its bats", "#06a77d", {fs: 46});
  s.card = chip(st, "📍 AN HDB ESTATE, SINGAPORE", INK, {fs: 40});
  s.cu = xCU(st, "basil", "#3d3b7a", "#c76b8f", d => { const tr = el("g", {transform: "translate(1240 560) scale(.75)"}, d); tf(xEstTree(tr), "translate(0 300) scale(1.4)"); const b = xBat(tr, {kind: "dog"}); tf(b, "translate(60 -210) rotate(180) scale(.45)"); });
  s.run = t => { const h = (w, f) => xW("hook", w, f), h2 = (w, f) => xW("hook2", w, f), tA = h("a", .07) - .1, tS = h("seeds", .25) - .1, tN = h("nineteen", .38) - .1, tH = h("how", .75) - .1;
    const b1 = xSeg("basil1"), tF = b1 ? b1.t0 - .3 : 1e9;
    xVis(s.A, t < tA); xVis(s.B, xIn(t, tA, tS)); xVis(s.C, xIn(t, tS, tN)); xVis(s.D, xIn(t, tN, tH)); xVis(s.E, xIn(t, tH, tF)); xVis(s.F, t >= tF);
    // A: the pupil walks home along the path and stops by the tree; the bat flits into the tree; the fruit drops by the shoe
    const wk = ease(clamp((t - .3) / 2.6)), kx = lerp(80, 1060, wk), walking = t < 2.9; tf(s.kidA, `translate(${kx} 930) scale(.82)`); xKidRun(s.kid, t * 7, walking ? .55 : 0); xBodyLife(s.kid, t);
    if (walking) tf(s.kid.body, `translate(0 ${-6 * Math.abs(Math.sin(t * 7))})`);
    const fu = clamp((t - .9) / 1.1); tf(s.batA, `translate(${lerp(1900, 1360, ease(fu))} ${lerp(-60, 330, ease(fu)) - 80 * Math.sin(fu * Math.PI)}) scale(${lerp(.08, .16, fu)})`); s.batF.flap(Math.sin(t * 22)); op(s.batA, fu > 0 && fu < 1 ? 1 : 0);
    tf(s.batH, `translate(1400 ${390 + 3 * Math.sin(t * 2)}) rotate(${180 + 4 * Math.sin(t * 1.3)}) scale(.17)`); op(s.batH, fu >= 1 ? 1 : 0);
    const dr = clamp((t - 2.45) / .45); tf(s.fallF, `translate(${lerp(1360, 1190, dr)} ${lerp(520, 922, dr * dr)}) rotate(${dr * 200})`); op(s.fallF, t > 2.4 ? 1 : 0);
    xWordRun(s.plop, 1330, 650, t, 2.9, 1.6, -8);
    popAt(s.card, 810, 70, t, .8); op(s.card, on(t, .8, tA, .2));
    // B: the bitten fruit, close
    tf(s.fruitB, `translate(860 ${520 + 6 * Math.sin(t * 1.5)}) rotate(-12)`); pLabRun2(s.labB, 1010, 380, t, h("dropped", .1));
    // C: a seed sprouts on the forest floor
    s.seedl.grow(ramp(t, tS + .3, tS + 2.2)); tf(s.seedl, "translate(810 790) scale(3)"); s.sun.forEach((e, i) => op(e, .1 + .05 * Math.sin(t * .9 + i)));
    // D: the 1999 file: fruit bat, (pig), person, the pig slides in last on "pigs"
    const tB = h("fruit#3", .55), tP = h("people", .6), tPi = h("pigs", .7);
    tf(s.fold, `translate(810 ${560 + 4 * Math.sin(t * 1.2)}) scale(1.3)`);
    const X = [460, 810, 1160], ok = [tB, tPi, tP]; s.icons.forEach((g, i) => { const k = Math.max(0, pop(t, ok[i])); tf(g, `translate(${i === 2 && t < tPi ? 810 : X[i]} 660) scale(${k})`); });
    s.arr.forEach((a, i) => { const k = ramp(t, tPi + .2, tPi + .5); tf(a, `translate(${635 + i * 350} 640) scale(${k})`); op(a, k > 0 ? 1 : 0); });
    // E: the pupil holds the fruit and wonders; "?" on "stop it"
    tf(s.kidE, "translate(760 930) scale(.92)"); xBodyLife(s.kid2, t); tf(s.kid2.armN, "translate(10 -300) rotate(-70)"); tf(s.kid2.head, `rotate(${8 + 3 * Math.sin(t * 1.4)} 0 -330)`);
    tf(s.handF, `translate(${760 + 141 * .92} ${930 - 252 * .92})`);
    const tQ = h("stop", .95); tf(s.qE, `translate(1180 330) scale(${Math.max(0, pop(t, tQ)) * (1 + .05 * Math.sin(t * 5))}) translate(-1180 -330)`); op(s.qE, t >= tQ - .05 ? 1 : 0);
    // F: the small bat munching calmly in the tree
    tf(s.batBig, `translate(860 ${330 + 4 * Math.sin(t * 1.6)}) rotate(180) scale(.95)`); s.batBig.chew(.5 + .5 * Math.sin(t * 9)); tf(s.batBig.head, `translate(0 -332) rotate(${4 * Math.sin(t * 9)})`);
    tf(s.batFruit, `translate(940 ${590 + 4 * Math.sin(t * 1.6)})`);
    popAt(s.chk, 810, 880, t, h2("checks", .4));
    xCUrun(s.cu, "basil1", t, {x: 520, h: 640}); };
  return s; })();
// a plain label line (no arrowhead) that fades in on its word
function pLabRun2(g, x, y, t, a) { tf(g, `translate(${x} ${y})`); op(g, ramp(t, a, a + .3)); }

/* ======================================================================================================================
   LAST TIME'S ANSWER (EP15's think question: why keep taking TB medicine for months, even after you feel better?): the calendar fills
   with ticks beside the pill pack ("feel better" chip) -> on "Some" inside a lung air sac: a few pale TB rods still alive (true shape, no
   faces); on "grow back" one splits in two -> on "So" the whole course finished: the last box gets its big tick. */
S.answer = (() => { const s = scene("answer", "#fff3c4", "#ffd166"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#3a0ca3"], [1, "#7209b7"]])); s.cal = xCalendar(s.A); tf(s.cal, "translate(640 540) scale(.9)");
  s.pack = xPack(s.A); tf(s.pack, "translate(1420 540) scale(1.1)"); s.fb = chip(s.A, "😊 feel better", "#06a77d", {fs: 44});
  s.B = el("g", {}, st); xSacBg(s.B); s.rods = [[560, 380, -20], [1060, 300, 25], [820, 640, 5]].map(([x, y, r]) => { const g = el("g", {transform: `translate(${x} ${y}) rotate(${r})`}, s.B); g.a = xRod(g, 330); g.b = xRod(g, 330); return g; });
  s.al = chip(s.B, "some bacteria still alive", "#e63946", {fs: 44}); s.gb = xWord(s.B, "SPLIT!", "#ffd60a", 100);
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#06d6a0"], [1, "#118ab2"]])); s.cal2 = xCalendar(s.C); tf(s.cal2, "translate(810 520) scale(.95)"); s.cal2.ticks.forEach(k => op(k, 1));
  s.big = xTick(s.C, 110); s.fin = chip(s.C, "finish the course ✓", "#3a0ca3", {fs: 46});
  s.last = chip(st, "✅ LAST TIME", "#06d6a0", {fs: 44, ink: INK});
  s.run = t => { const a = (w, f) => xW("answer", w, f), t0 = SC.answer.t0, tSo = a("some", .45) - .1, tG = a("grow", .7), tF = a("so", .9) - .1;
    xVis(s.A, t < tSo); xVis(s.B, xIn(t, tSo, tF)); xVis(s.C, t >= tF);
    s.cal.ticks.forEach((k, i) => op(k, t > t0 + 1 + i * .045 ? 1 : 0)); tf(s.pack, `translate(1420 ${540 + 5 * Math.sin(t * 1.3)}) scale(1.1)`); popAt(s.fb, 1420, 210, t, a("feel", .4));
    s.rods.forEach((g, i) => { const sp = i === 1 ? ramp(t, tG, tG + .7) : 0; tf(g.a, `translate(${-120 * ease(sp)} ${-20 * ease(sp)}) rotate(${3 * Math.sin(t * 1.4 + i)})`);
      tf(g.b, `translate(${120 * ease(sp)} ${20 * ease(sp)})`); op(g.b, sp > 0 ? 1 : 0); g.a.set(sp > 0 ? 300 : lerp(300, 380, ramp(t, tG - .8, tG))); g.b.set(300); });
    popAt(s.al, 810, 860, t, a("alive", .55)); xWordRun(s.gb, 1300, 160, t, tG + .2, 1.4);
    tf(s.big, `translate(1300 ${720}) scale(${Math.max(0, pop(t, a("course", .97) - .1))})`); popAt(s.fin, 810, 110, t, a("finish", .93));
    popAt(s.last, 810, 70, t, t0 - .2); op(s.last, on(t, t0 - .2, tSo, .2)); };
  return s; })();

/* ======================================================================================================================
   THE NEWS: our own drawn source card (rule 6: no logos, no stills from the film): the news card -> on "December" a TV with only the
   words OUTBREAK, a two-part documentary, Singapore, December 2026 -> on "mystery" the case-file folder, stamped. */
S.news = (() => { const s = scene("news", "#14213d", "#3a0ca3"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#14213d"], [1, "#3a0ca3"]]));
  const tv = el("g", {transform: "translate(810 470)"}, s.A); el("rect", xA({x: -560, y: -330, width: 1120, height: 640, rx: 46, fill: "#2b2d42", "stroke-width": 10}), tv);
  el("rect", {x: -510, y: -285, width: 1020, height: 550, rx: 22, fill: xGrad([[0, "#0b132b"], [1, "#1c2541"]])}, tv);
  el("path", xA({d: "M-160 310 L-200 380 H200 L160 310", fill: "#2b2d42", "stroke-width": 8}), tv);
  xT(tv, 0, -90, "OUTBREAK", 130, "#ffd60a"); xT(tv, 0, 10, "a two-part documentary", 48, "#fff"); xT(tv, 0, 110, "Singapore · December 2026", 50, "#90e0ef");
  s.tvA = el("g", {}, tv); el("rect", {x: -510, y: -285, width: 1020, height: 550, rx: 22, fill: xGrad([[0, "#e63946"], [1, "#9d0208"]])}, s.tvA);
  xT(s.tvA, 0, -20, "📺 THE NEWS", 120, "#fff"); xT(s.tvA, 0, 110, "science from your world", 48, "#ffe14d");
  s.bar = el("rect", {x: -480, y: 236, width: 0, height: 12, rx: 6, fill: "#ffd60a"}, tv);
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#2b2d42"], [1, "#3d405b"]])); s.fold = xFolder(s.B, "CASE FILE", "Singapore"); tf(s.fold, "translate(810 500) scale(1.2)");
  s.st = xRubber(s.B, "MARCH 1999", "#d62828", 80); s.mag = el("g", {}, s.B); el("circle", {r: 120, fill: "#caf0f8", "fill-opacity": .35, stroke: INK, "stroke-width": 16}, s.mag); el("circle", {r: 120, fill: "none", stroke: "#adb5bd", "stroke-width": 8}, s.mag);
  el("path", {d: "M85 85 L200 200", stroke: INK, "stroke-width": 40, "stroke-linecap": "round"}, s.mag); el("path", {d: "M85 85 L200 200", stroke: "#8d5a3b", "stroke-width": 26, "stroke-linecap": "round"}, s.mag);
  s.run = t => { const a = (w, f) => xW("news1", w, f), tD = a("december", .15) - .1, tO = a("outbreak", .5), tM = a("mystery", .78) - .1;
    xVis(s.A, t < tM); xVis(s.tvA, t < tD); set(s.bar, "width", 960 * clamp((t - tD) / (tM - tD))); xVis(s.B, t >= tM);
    tf(s.fold, `translate(810 ${500 + 4 * Math.sin(t * 1.3)}) scale(1.2)`); xStampRun(s.st, 1080, 760, t, tM + .5, -10);
    tf(s.mag, `translate(${470 + 50 * Math.sin(t * 1.1)} ${700 + 30 * Math.cos(t * 1.3)})`); };
  return s; })();

/* ======================================================================================================================
   THE CASE FILE (March 1999), one card per sentence, cut on Heart's words: CLUE 1 (workers who handled pigs: gloves and a pig crate, no
   patients' faces) -> on "doctors'" SUSPECT 1: a mosquito virus (Japanese encephalitis): a plain brown Culex mosquito and a pig ->
   on "But" the test tube and the card "✗ Not this virus" (the cross at the start) -> on "something" SOMETHING NEW? -> Pip (cut). */
function xGloves(p) { const g = el("g", {}, p); [-1, 1].forEach(s => { const h = el("g", {transform: `translate(${s * 90} 0) scale(${s} 1)`}, g);
  el("path", xA({d: "M-50 120 L-60 -20 Q-70 -60 -50 -70 Q-30 -72 -28 -40 L-26 -110 Q-24 -140 -2 -140 Q18 -140 18 -110 L20 -120 Q22 -150 44 -148 Q64 -144 62 -112 L60 -40 Q80 -70 98 -54 Q112 -40 90 0 L60 120 Z", fill: "#ffd166", "stroke-width": 7}), h); el("rect", xA({x: -58, y: 110, width: 126, height: 50, rx: 10, fill: "#fca311", "stroke-width": 7}), h); }); return g; }
function xCrate(p) { const g = el("g", {}, p); el("rect", xA({x: -220, y: -160, width: 440, height: 220, rx: 10, fill: "#cdb4db", "stroke-width": 7}), g);
  for (let i = 1; i < 6; i++) el("path", {d: `M${-220 + i * 73} -160 V60`, stroke: INK, "stroke-width": 6}, g); tf(xPig(g), "translate(-10 40) scale(.5)");
  for (let i = 1; i < 6; i++) el("path", {d: `M${-220 + i * 73} -160 V60`, stroke: "#7b6a8f", "stroke-width": 10}, g); el("rect", xA({x: -220, y: -160, width: 440, height: 220, rx: 10, fill: "none", "stroke-width": 7}), g); return g; }
function xTube(p) { const g = el("g", {}, p); el("path", xA({d: "M-36 -220 V160 Q-36 210 0 210 Q36 210 36 160 V-220", fill: "#e0fbfc", "fill-opacity": .6, "stroke-width": 8}), g);
  el("path", {d: "M-30 40 V160 Q-30 202 0 202 Q30 202 30 160 V40 Z", fill: "#90e0ef"}, g); el("rect", xA({x: -50, y: -240, width: 100, height: 30, rx: 8, fill: "#adb5bd", "stroke-width": 6}), g); return g; }
S.caseFile = (() => { const s = scene("caseFile", "#2b2d42", "#3d405b"), st = xWhole(s), DESK = (p, w1 = "#2b2d42", w2 = "#3d405b", dk = "#7f5539") => { xBg(p, xGrad([[0, w1], [1, w2]])); el("rect", {x: -900, y: 840, width: 3600, height: 1600, fill: dk}, p); };
  // one look per card (the 10-second rule): the clue on the dark desk, the suspect close on a warm wall, the test in a pale lab
  s.A = el("g", {}, st); DESK(s.A); s.cA = xCard(s.A, "CLUE 1", "#3a86ff", 1100, 700); tf(s.cA, "translate(810 470)"); xT(s.cA.b, 0, -110, "workers who handled pigs", 58, INK, {class: ""});
  tf(xGloves(s.cA.b), "translate(-280 140) scale(.9)"); tf(xCrate(s.cA.b), "translate(230 180) scale(.8)"); s.stA = xWord(s.A, "THUNK!", "#ffd60a", 96);
  s.B = el("g", {}, st); DESK(s.B, "#ffcdb2", "#e5989b", "#9d6b53"); s.cB = xCard(s.B, "SUSPECT 1", "#e63946", 1100, 700); tf(s.cB, "translate(810 470)"); xT(s.cB.b, 0, -120, "a mosquito virus", 60, INK, {class: ""}); xT(s.cB.b, 0, -56, "(Japanese encephalitis)", 44, "#6c757d", {class: ""});
  s.mz = q9Moz(s.cB.b, {plain: true}); s.pigB = el("g", {}, s.cB.b); tf(xPig(s.pigB), "scale(.5)"); s.bz = xWord(s.B, "BZZZ!", "#ffd60a", 96);
  s.C = el("g", {}, st); DESK(s.C, "#e0fbfc", "#a8dadc", "#dee2e6"); s.cC = xCard(s.C, "THE TEST", "#6c757d", 1100, 700); tf(s.cC, "translate(810 470)"); s.tube = xTube(s.cC.b); tf(s.tube, "translate(-300 70) scale(.95)");
  s.res = el("g", {}, s.cC.b); el("rect", xA({x: -300, y: -70, width: 600, height: 140, rx: 30, fill: "#fff", "stroke-width": 7}), s.res); tf(xCross(s.res, 30), "translate(-220 0)"); xT(s.res, 40, 18, "Not this virus", 52, "#d62828", {class: ""});
  s.D = el("g", {}, st); DESK(s.D); s.fD = xFolder(s.D, "SOMETHING NEW?", null); tf(s.fD, "translate(810 480) scale(1.15)"); s.qD = xT(s.D, 810, 640, "?", 200, "#e63946");
  s.cu = xCU(st, "pip", "#2b2d42", "#3d405b", d => { const f = xFolder(d, "CASE FILE", "1999"); tf(f, "translate(1250 460) scale(.8)"); });
  s.run = t => { const a = (w, f) => xW("news2", w, f), t0 = SC.caseFile.t0, tD = a("doctors'", .35) - .1, tB = a("but", .8) - .1, tS = a("something", .94) - .1;
    xVis(s.A, t < tD); xVis(s.B, xIn(t, tD, tB)); xVis(s.C, xIn(t, tB, tS)); xVis(s.D, t >= tS);
    tf(s.cA, `translate(810 ${470 + 4 * Math.sin(t * 1.2)}) rotate(${lerp(-6, 0, ease(ramp(t, t0, t0 + .5)))}) scale(${Math.max(0, pop(t, t0 - .1))})`); xWordRun(s.stA, 1420, 120, t, t0 + .6, 1.2, 8);
    tf(s.cB, `translate(810 ${500 + 4 * Math.sin(t * 1.2)}) scale(1.15)`); const fy = Math.sin(t * 3) * 12;
    tf(s.mz, `translate(${-230 + 30 * Math.sin(t * .9)} ${60 + fy}) scale(.85)`); if (s.mz.fly) s.mz.fly(1); tf(s.pigB, `translate(250 ${240}) `); xWordRun(s.bz, 1500, 470, t, a("japanese", .48), 1.3, -6);
    tf(s.cC, `translate(810 ${470 + 4 * Math.sin(t * 1.2)})`); tf(s.tube, `translate(-300 70) rotate(${6 * Math.sin(t * 2)}) scale(.95)`); tf(s.res, `translate(150 60) scale(${Math.max(0, pop(t, a("no", .86)))})`);
    tf(s.fD, `translate(810 ${480 + 4 * Math.sin(t * 1.2)}) scale(1.15)`); tf(s.qD, `translate(810 640) scale(${Math.max(0, pop(t, tS + .2)) * (1 + .05 * Math.sin(t * 5))}) translate(-810 -640)`);
    xCUrun(s.cu, "pip2", t, {x: 520, h: 640}); };
  return s; })();

/* ======================================================================================================================
   A NEW VIRUS: on a real world map (rule 9, Natural Earth, plain longitude/latitude), a sample box flies on a dotted line from Singapore
   across the Pacific to "CDC, Atlanta, USA" (both named, rule 10) -> on "named" the card NEW VIRUS: NIPAH (true shape, no face) ->
   on "Scientists" a healthy flying fox hanging in a tree: "✓ the bats stay healthy". */
S.newVirus = (() => { const s = scene("newVirus", "#48cae4", "#90e0ef"), st = xWhole(s), WD = GEO16.WORLD;
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#48cae4"], [1, "#0096c7"]])); el("path", {d: WD.land, fill: "#95d5b2", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round"}, s.A);
  el("path", {d: `M-150 ${WD.yc} H1770`, stroke: "#fff", "stroke-width": 3, "stroke-dasharray": "14 10", opacity: .6}, s.A); xT(s.A, 1650, WD.yc - 14, "equator", 26, "#fff", {"text-anchor": "end"});
  const [sx, sy] = WD.sg, [ax, ay] = WD.atl, cx = (sx + ax) / 2, cy = Math.min(sy, ay) - 260; s.P = q => [lerp(lerp(sx, cx, q), lerp(cx, ax, q), q), lerp(lerp(sy, cy, q), lerp(cy, ay, q), q)];
  s.path = el("path", {d: `M${sx} ${sy} Q${cx} ${cy} ${ax} ${ay}`, fill: "none", stroke: "#e63946", "stroke-width": 10, "stroke-dasharray": "4 22", "stroke-linecap": "round"}, s.A);
  [[WD.sg, "Singapore", 30, 70], [WD.atl, "CDC, Atlanta, USA", -70, 72]].forEach(([[x, y], n, dx, dy]) => { el("circle", {cx: x, cy: y, r: 16, fill: "#e63946", stroke: "#fff", "stroke-width": 5}, s.A); xT(s.A, x + dx, y + dy, n, 44, "#fff"); });
  s.box = el("g", {}, s.A); el("rect", xA({x: -60, y: -46, width: 120, height: 92, rx: 12, fill: "#fff", "stroke-width": 6}), s.box); el("rect", {x: -56, y: -12, width: 112, height: 22, fill: "#e63946"}, s.box); xT(s.box, 0, 34, "samples", 22, INK, {class: ""});
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#1b1b3a"], [1, "#3a0ca3"]], "radialGradient", {cx: .5, cy: .5, r: .7})); s.nip = xNipah(s.B, 220, 5); s.cN = chip(s.B, "NEW VIRUS: NIPAH", "#6d597a", {fs: 60});
  s.C = el("g", {}, st); xNight(s.C, 8, [1350, 160]); s.treeC = xMangoTree(s.C, {night: true, fruit: [[-260, -330], [320, -380]]}); tf(s.treeC, "translate(820 1240) scale(1.5)");
  s.batC = xBat(s.C, {kind: "fox"}); s.ok = chip(s.C, "✓ the bats stay healthy", "#06a77d", {fs: 48}); s.cB = chip(s.C, "🦇 fruit bats", "#6d597a", {fs: 44});
  s.run = t => { const a = (w, f) => xW("news3", w, f), t0 = SC.newVirus.t0, tN = a("named", .5) - .1, tS = a("scientists", .63) - .1;
    xVis(s.A, t < tN); xVis(s.B, xIn(t, tN, tS)); xVis(s.C, t >= tS);
    const k = ease(ramp(t, t0 + .5, a("usa", .15) + 1.4)); set(s.path, "stroke-dashoffset", -t * 30);
    const q = s.P(k); tf(s.box, `translate(${q[0]} ${q[1] - 50}) rotate(${-8 + 16 * k}) scale(${1 + .3 * Math.sin(k * Math.PI)})`); op(s.path, ramp(t, t0, t0 + .3));
    tf(s.nip, `translate(810 ${500 + 8 * Math.sin(t * 1.4)}) rotate(${t * 6})`); popAt(s.cN, 810, 870, t, a("nipah", .55));
    tf(s.batC, `translate(860 ${330 + 4 * Math.sin(t * 1.5)}) rotate(${180 + 3 * Math.sin(t * 1.1)}) scale(.95)`); s.batC.chew(.5 + .5 * Math.sin(t * 2.5));
    popAt(s.cB, 860, 120, t, tS + .2); popAt(s.ok, 860, 880, t, a("without", .9)); };
  return s; })();

/* ======================================================================================================================
   CASE CLOSED: one action card per sentence: on the real peninsula map, the barrier comes down at the Causeway, "STOP: live pig imports"
   (CLANK!) -> on "closed" the building cleaned: mop, bucket, spray, "CLOSED FOR CLEANING" -> on "After" a calendar: after 19 March 1999,
   no new cases ✓ -> on "And" two people (plain silhouettes) with "✗ person to person" -> on "Case" the big stamp CASE CLOSED! */
function xPen(p, k = 3.6, c) { const g = el("g", {}, p), P = GEO16.PEN; c = c || [(P.farm[0] + P.sg[0]) / 2, (P.farm[1] + P.sg[1]) / 2];
  const M = el("g", {transform: `translate(810 470) scale(${k}) translate(${-c[0]} ${-c[1]})`}, g); g.M = M; g.map = regionMap(M); tf(g.map.sg, `translate(${GEO.sg[0]} ${GEO.sg[1]}) scale(${1.4 / k})`);
  // the shared map draws its lines for a 1200 x 900 box: thin them so they read the same when zoomed in
  g.map.querySelectorAll("path, rect").forEach(e => { const w = parseFloat(e.getAttribute("stroke-width")); if (w && !g.map.sg.contains(e)) set(e, "stroke-width", w * 1.6 / k); });
  g.map.querySelectorAll("text").forEach(e => { if (!g.map.sg.contains(e)) op(e, 0); });
  g.lab = (x, y, s, dx, dy, col = "#fff") => { const l = el("g", {transform: `translate(${x} ${y}) scale(${1 / k})`}, M); xT(l, dx, dy, s, 46, col); return l; };
  g.k = k; return g; }
S.caseClosed = (() => { const s = scene("caseClosed", "#2b2d42", "#3d405b"), st = xWhole(s), P = GEO16.PEN;
  s.A = el("g", {}, st); xBg(s.A, "#48cae4"); s.mapA = xPen(s.A, 9, [600, 405]); const M = s.mapA.M, KA = 9;
  s.bar = xBarrier(M); tf(s.bar, `translate(${P.causeway[0] - 1} ${P.causeway[1] - 1}) scale(${.8 / KA})`); s.mapA.lab(P.causeway[0], P.causeway[1], "the Causeway", -230, 95);
  s.lorry = el("g", {}, M); tf(xLorry(s.lorry), `scale(${.35 / KA})`); s.cl = xWord(s.A, "CLANK!", "#ffd60a", 100); s.cA = chip(s.A, "🛑 STOP: live pig imports", "#d62828", {fs: 48});
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#caf0f8"], [1, "#90e0ef"]])); el("rect", {x: -900, y: 800, width: 3600, height: 1600, fill: "#adb5bd"}, s.B);
  const bl = el("g", {transform: "translate(810 800)"}, s.B); el("rect", xA({x: -520, y: -560, width: 1040, height: 560, fill: "#e9ecef", "stroke-width": 8}), bl); el("path", xA({d: "M-560 -560 L0 -740 L560 -560 Z", fill: "#6c757d", "stroke-width": 8}), bl);
  el("rect", xA({x: -150, y: -330, width: 300, height: 330, fill: "#8d99ae", "stroke-width": 7}), bl); el("rect", xA({x: -420, y: -400, width: 200, height: 150, fill: "#bde0fe"}), bl); el("rect", xA({x: 220, y: -400, width: 200, height: 150, fill: "#bde0fe"}), bl);
  const sg = el("g", {transform: "translate(0 -480)"}, bl); el("rect", xA({x: -330, y: -50, width: 660, height: 100, rx: 18, fill: "#ffd60a", "stroke-width": 7}), sg); xT(sg, 0, 18, "CLOSED FOR CLEANING", 46, INK, {class: ""});
  s.mop = el("g", {}, s.B); el("path", xA({d: "M0 -420 V0", stroke: "#8d5a3b", "stroke-width": 22}), s.mop); el("path", xA({d: "M-70 0 Q0 -30 70 0 L80 40 H-80 Z", fill: "#f1faee", "stroke-width": 6}), s.mop);
  const bk = el("g", {transform: "translate(380 840)"}, s.B); el("path", xA({d: "M-90 -150 H90 L70 0 H-70 Z", fill: "#3a86ff", "stroke-width": 7}), bk); el("ellipse", {cx: 0, cy: -150, rx: 90, ry: 20, fill: "#90e0ef", stroke: INK, "stroke-width": 6}, bk);
  s.bub = [0, 1, 2, 3, 4, 5].map(i => el("circle", xA({r: 16 + (i % 3) * 8, fill: "#fff", "stroke-width": 4, opacity: .9}), s.B)); s.scrub = xWord(s.B, "SCRUB!", "#ffd60a", 100);
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#06d6a0"], [1, "#118ab2"]])); s.calC = el("g", {transform: "translate(810 500)"}, s.C);
  el("rect", xA({x: -420, y: -300, width: 840, height: 560, rx: 30, fill: "#fff", "stroke-width": 8}), s.calC); el("rect", {x: -416, y: -296, width: 832, height: 110, rx: 26, fill: "#e63946"}, s.calC);
  el("rect", {x: -416, y: -230, width: 832, height: 44, fill: "#e63946"}, s.calC); xT(s.calC, 0, -220, "after 19 March 1999", 52, "#fff");
  s.calT = []; for (let i = 0; i < 18; i++) { const x = -330 + (i % 6) * 132, y = -110 + Math.floor(i / 6) * 120; el("rect", {x: x - 50, y: y - 46, width: 100, height: 92, rx: 12, fill: "#f1faee", stroke: "#ced4da", "stroke-width": 3}, s.calC); s.calT.push(tf(xTick(s.calC, 26), `translate(${x} ${y})`) || s.calC.lastChild); }
  s.nc = chip(s.C, "no new cases ✓", "#3a0ca3", {fs: 54});
  s.D = el("g", {}, st); xBg(s.D, xGrad([[0, "#ffe5d9"], [1, "#ffcad4"]])); el("rect", {x: -900, y: 760, width: 3600, height: 1600, fill: "#d8b4a0"}, s.D);
  tf(xSil(s.D, "#4361ee"), "translate(420 760) scale(1.5)"); tf(xSil(s.D, "#f72585"), "translate(1200 760) scale(1.5)");
  el("path", {d: "M560 420 Q810 300 1060 420", fill: "none", stroke: "#adb5bd", "stroke-width": 14, "stroke-dasharray": "4 26", "stroke-linecap": "round"}, s.D);
  s.pp = el("g", {}, s.D); el("rect", xA({x: -330, y: -60, width: 660, height: 120, rx: 30, fill: "#fff", "stroke-width": 7}), s.pp); tf(xCross(s.pp, 30), "translate(-250 0)"); xT(s.pp, 40, 18, "person to person", 52, INK, {class: ""});
  s.E = el("g", {}, st); xBg(s.E, xGrad([[0, "#2b2d42"], [1, "#3d405b"]])); el("rect", {x: -900, y: 840, width: 3600, height: 1600, fill: "#7f5539"}, s.E);
  s.fE = xFolder(s.E, "CASE FILE", "Nipah · 1999"); tf(s.fE, "translate(810 470) scale(1.2)"); s.stE = xRubber(s.E, "CASE CLOSED!", "#d62828", 110);
  s.run = t => { const a = (w, f) => xW("news4", w, f), t0 = SC.caseClosed.t0, tC = a("closed", .23) - .1, tAf = a("after", .51) - .1, tAn = a("and#3", .69) - .1, tCa = a("case", .94) - .1;
    xVis(s.A, t < tC); xVis(s.B, xIn(t, tC, tAf)); xVis(s.C, xIn(t, tAf, tAn)); xVis(s.D, xIn(t, tAn, tCa)); xVis(s.E, t >= tCa);
    const tK = t0 + 1.0, dn = ease(ramp(t, tK - .5, tK)); tf(s.bar.pole, `translate(0 -100) rotate(${lerp(-80, 0, dn)})`);
    const lu = clamp((t - t0) / 1.2); const rd = P.road, q = rd[1], q2 = rd[2]; tf(s.lorry, `translate(${lerp(q[0], P.causeway[0] - 4, lu)} ${lerp(q[1], P.causeway[1] - 5, lu) - 1})`);
    xWordRun(s.cl, 1180, 230, t, tK, 1.3, 8); popAt(s.cA, 810, 860, t, tK + .3);
    const ph = t * 5; tf(s.mop, `translate(${980 + 140 * Math.sin(ph * .5)} 960) rotate(${12 * Math.sin(ph * .5)})`); s.bub.forEach((b, i) => { const u = ((t * .6 + i / 6) % 1); tf(b, `translate(${930 + i * 40 + 30 * Math.sin(u * 6 + i)} ${930 - u * 380})`); op(b, Math.sin(u * Math.PI)); });
    xWordRun(s.scrub, 1380, 300, t, a("cleaned", .3) + .1, 1.4, -6);
    s.calT.forEach((k, i) => op(k, t > tAf + .3 + i * .06 ? 1 : 0)); popAt(s.nc, 810, 880, t, a("cases", .6));
    tf(s.pp, `translate(810 ${200}) scale(${Math.max(0, pop(t, a("person", .82)))})`);
    tf(s.fE, `translate(810 ${470 + 4 * Math.sin(t * 1.2)}) scale(1.2)`); xStampRun(s.stE, 810, 520, t, tCa + .25, -10); };
  return s; })();

/* ======================================================================================================================
   THE TEXTBOOK LINK (P3 Life cycles of animals): a two-row card: Nipah came FROM an animal (fruit bat); dengue is CARRIED BY an animal
   (mosquito) -> on "Aedes" a true-to-life Aedes aegypti (white markings, the lyre on its back) -> on "Primary" the P3 book page. */
S.dengue = (() => { const s = scene("dengue", "#caffbf", "#9bf6ff"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#caffbf"], [1, "#9bf6ff"]])); el("rect", xA({x: 160, y: 200, width: 1300, height: 640, rx: 46, fill: "#fffaf0", "stroke-width": 8}), s.A);
  s.r1 = el("g", {transform: "translate(0 360)"}, s.A); s.r2 = el("g", {transform: "translate(0 650)"}, s.A);
  tf(xNipah(s.r1, 60, 2), "translate(330 0)"); xT(s.r1, 470, -18, "Nipah virus", 54, "#6d597a", {class: "", "text-anchor": "start"}); xT(s.r1, 470, 50, "came FROM an animal", 46, INK, {class: "", "text-anchor": "start"});
  tf(xBat(s.r1, {kind: "fox"}), "translate(1300 -150) rotate(180) scale(.42)");
  el("path", {d: "M200 -150 H1420", stroke: "#dee2e6", "stroke-width": 4}, s.r2);
  s.dv = el("g", {transform: "translate(330 0)"}, s.r2); el("circle", {r: 54, fill: "#ffccd5", stroke: INK, "stroke-width": 5}, s.dv); for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; el("circle", {cx: Math.cos(a) * 40, cy: Math.sin(a) * 40, r: 9, fill: "#e63946", opacity: .8}, s.dv); }
  xT(s.r2, 470, -18, "dengue virus", 54, "#e63946", {class: "", "text-anchor": "start"}); xT(s.r2, 470, 50, "CARRIED BY an animal", 46, INK, {class: "", "text-anchor": "start"});
  s.mzA = q9Moz(s.r2); tf(s.mzA, "translate(1270 -40) scale(.42)");
  s.p3 = chip(st, "📗 PRIMARY 3 · Life cycles of animals", "#2a9d8f", {fs: 44});
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#dff4ff"], [1, "#a9def9"]])); s.mzB = q9Moz(s.B); s.bz = xWord(s.B, "BZZZ!", "#ffd60a", 110);
  s.labB = el("g", {}, s.B); xT(s.labB, 0, 0, "Aedes aegypti", 60, INK, {class: ""}); xT(s.labB, 0, 56, "white markings · the lyre on its back", 38, "#6c757d", {class: ""});
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#caffbf"], [1, "#9bf6ff"]])); s.pg = xPage(s.C, "P3 · Life cycles of animals", "#2a9d8f", ["Dengue fever is spread by", "infected mosquitoes, such as", "Aedes aegypti."]); tf(s.pg, "translate(760 500)");
  s.mzC = q9Moz(s.C); s.hl = el("rect", {x: 0, y: 0, width: 0, height: 60, fill: "#ffd60a", opacity: .45}, s.pg);
  s.run = t => { const a = (w, f) => xW("sci1", w, f), t0 = SC.dengue.t0, tAe = a("aedes", .45) - .1, tP = a("primary", .56) - .1;
    xVis(s.A, t < tAe); xVis(s.B, xIn(t, tAe, tP)); xVis(s.C, t >= tP);
    popAt(s.p3, 810, 110, t, t0 + .3); op(s.p3, on(t, t0 + .3, tAe, .2));
    op(s.r1, ramp(t, a("nipah", .12) - .1, a("nipah", .12) + .2)); op(s.r2, ramp(t, a("dengue", .25) - .1, a("dengue", .25) + .2));
    tf(s.mzA, `translate(1270 ${-40 + 8 * Math.sin(t * 3)}) scale(.42)`); if (s.mzA.fly) s.mzA.fly(1);
    tf(s.mzB, `translate(${700 + 20 * Math.sin(t * 1.3)} ${420 + 14 * Math.sin(t * 2.6)}) scale(1.9)`); if (s.mzB.fly) s.mzB.fly(1); xWordRun(s.bz, 1300, 650, t, tAe + .2, 1.2);
    tf(s.labB, "translate(810 790)"); op(s.labB, ramp(t, tAe + .3, tAe + .6));
    tf(s.mzC, `translate(${1500 + 10 * Math.sin(t * 1.7)} ${560 + 10 * Math.sin(t * 3)}) scale(.55)`); if (s.mzC.fly) s.mzC.fly(1);
    const kh = ramp(t, a("dengue#2", .68) - .1, a("aegypti", .96)); set(s.hl, "x", -490); set(s.hl, "y", -168); set(s.hl, "width", 960 * kh); set(s.hl, "height", 230); };
  return s; })();

/* ======================================================================================================================
   THE LIFE CYCLE (P3 5.16: a loop with arrows, no stage numbers), each stage lit as it is named -> on "Its" the plate of a flowerpot at an
   HDB corridor, cut open: eggs at the waterline, larvae and pupae in the stagnant water -> on "female" a female Aedes standing on an arm
   (no blood drawn) -> on "picks" the path: a person, the mosquito, "another person" (plain silhouettes, no one shown ill). */
S.lifeCycle = (() => { const s = scene("lifeCycle", "#e0fbfc", "#bde0fe"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#e0fbfc"], [1, "#bde0fe"]])); const R = 250, C = [810, 440];
  el("circle", {cx: C[0], cy: C[1], r: R, fill: "none", stroke: "#4361ee", "stroke-width": 14, "stroke-dasharray": "2 26", "stroke-linecap": "round"}, s.A);
  const K = [["eggs", "egg"], ["larva", "larva"], ["pupa", "pupa"], ["adultF", "adult"]], ANG = [-90, 0, 90, 180];
  s.arr = ANG.map(an => { const g = el("g", {}, s.A), m = (an + 45) * Math.PI / 180; tf(g, `translate(${C[0] + Math.cos(m) * R} ${C[1] + Math.sin(m) * R}) rotate(${an + 45 + 90})`); el("path", xA({d: "M-26 -26 L18 0 L-26 26", fill: "none", stroke: "#4361ee", "stroke-width": 16}), g); return g; });
  s.st = K.map(([k, lab], i) => { const g = el("g", {}, s.A), m = ANG[i] * Math.PI / 180; tf(g, `translate(${C[0] + Math.cos(m) * R} ${C[1] + Math.sin(m) * R})`); g.d = q9Disc(g, k); xT(g, 0, 168, lab, 50, INK, {class: ""}); return g; });
  s.lt = chip(s.A, "🦟 a mosquito's life cycle", "#3a86ff", {fs: 44});
  s.B = el("g", {}, st); s.cor = q9Corridor(s.B); op(s.cor.front, 0); s.potB = q9Pot(s.cor.mid); tf(s.potB, "translate(1180 930) scale(1.1)");
  s.cut = el("g", {}, s.B); el("circle", {r: 300, fill: "#fff", stroke: INK, "stroke-width": 10}, s.cut); const cc = xClip(s.cut, ["circle", {r: 292}]); s.pc = q9PlateCut(cc); tf(s.pc, "translate(0 200) scale(.85)");
  seed = 5; for (let i = 0; i < 7; i++) tf(q9Egg(s.pc.wat, 1.2), `translate(${-200 + i * 30 + rnd() * 10} ${-110 + rnd() * 6}) rotate(${rnd() * 40 - 20})`);
  s.lv = [[-120, 0], [60, 0], [170, 0]].map(([x], i) => { const L = q9Larva(s.pc.wat, .9); tf(L, `translate(${x} -105)`); return L; }); tf(q9Pupa(s.pc.wat, .9), "translate(-30 -100)");
  s.sw = chip(s.B, "stagnant water", "#118ab2", {fs: 48});
  s.C = el("g", {}, st); xArmBg(s.C); s.arm = xArm(s.C); tf(s.arm, "translate(810 380)"); s.arm.sweat.forEach(d => op(d, 0)); op(s.arm.mark, 0);
  s.mzC = q9Moz(s.C, {female: true}); s.fem = chip(s.C, "a female Aedes", "#e63946", {fs: 48});
  s.D = el("g", {}, st); xBg(s.D, xGrad([[0, "#ffe5d9"], [1, "#ffcad4"]])); el("rect", {x: -900, y: 780, width: 3600, height: 1600, fill: "#d8b4a0"}, s.D);
  tf(xSil(s.D, "#4361ee"), "translate(260 780) scale(1.5)"); tf(xSil(s.D, "#f72585"), "translate(1360 780) scale(1.5)"); xT(s.D, 1360, 860, "another person", 50, INK, {class: ""}); xT(s.D, 260, 860, "a person with dengue", 46, INK, {class: ""});
  s.pD = el("path", {d: "M380 300 Q600 60 810 220 Q1020 60 1240 300", fill: "none", stroke: "#e63946", "stroke-width": 14, "stroke-dasharray": "4 26", "stroke-linecap": "round"}, s.D);
  s.mzD = q9Moz(s.D, {female: true});
  s.run = t => { const a = (w, f) => xW("sci2", w, f), t0 = SC.lifeCycle.t0, tI = a("its", .4) - .1, tFe = a("female", .58) - .1, tPi = a("picks", .8) - .1;
    xVis(s.A, t < tI); xVis(s.B, xIn(t, tI, tFe)); xVis(s.C, xIn(t, tFe, tPi)); xVis(s.D, t >= tPi);
    const W = ["egg", "larva", "pupa", "adult"].map((w, i) => a(w, .2 + i * .04)); s.st.forEach((g, i) => { const on1 = t >= W[i] - .05, k = Math.max(0, pop(t, W[i] - .05)); const m = ANG[i] * Math.PI / 180;
      tf(g, `translate(${C[0] + Math.cos(m) * R} ${C[1] + Math.sin(m) * R}) scale(${on1 ? lerp(.8, 1.05, Math.min(1, k)) : .8})`); op(g, on1 ? 1 : .35); if (g.d.larva) g.d.larva.run(t * 4); });
    s.arr.forEach((g, i) => op(g, t >= W[i] + .2 ? 1 : .25)); popAt(s.lt, 810, 80, t, t0 + .3);
    s.lv.forEach((L, i) => L.run(t * 4 + i)); tf(s.cut, `translate(560 ${430}) scale(${Math.max(0, pop(t, tI + .2))})`); popAt(s.sw, 560, 820, t, a("stagnant", .47));
    tf(s.mzC, `translate(${880} ${230 + 3 * Math.sin(t * 3)}) rotate(28) scale(1.1)`); popAt(s.fem, 470, 120, t, tFe + .3);
    const k = ramp(t, tPi + .2, a("later", .94) + .5), Pp = s.pD.getTotalLength ? s.pD : null; if (Pp) { if (!s.L) s.L = Pp.getTotalLength(); const q = Pp.getPointAtLength(s.L * k); tf(s.mzD, `translate(${q.x - 80} ${q.y - 60}) scale(.6)`); }
    set(s.pD, "stroke-dashoffset", -t * 30); };
  return s; })();

/* ======================================================================================================================
   WOLBACHIA (as in Explored EP09): the release box on an HDB corridor wall opens and male mosquitoes fly out -> on "as" the EP09 card
   and a row of mosquitoes: on "cut" most of them fade -> on "By" the share of homes covered: 53% (Oct 2026). */
S.wolbachia = (() => { const s = scene("wolbachia", "#e0fbfc", "#bde0fe"), st = xWhole(s);
  s.A = el("g", {}, st); s.cor = q9Corridor(s.A); s.dev = q9Device(s.cor.mid); tf(s.dev, "translate(560 420) scale(1.3)"); seed = 9;
  s.out = []; for (let i = 0; i < 12; i++) s.out.push({e: q9Back(s.A), a: rnd() * 1.2 - .9, v: 260 + rnd() * 240, d: rnd() * 1.5});
  s.cA = chip(s.A, "male Wolbachia mosquitoes", "#2a9d8f", {fs: 46});
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#caffbf"], [1, "#9bf6ff"]])); s.ep9 = el("g", {transform: "translate(810 250)"}, s.B);
  el("rect", xA({x: -420, y: -110, width: 840, height: 220, rx: 30, fill: "#fff", "stroke-width": 8}), s.ep9); xT(s.ep9, 0, -20, "Explored EP09 ▶", 64, "#2a9d8f", {class: ""}); xT(s.ep9, 0, 50, "Mosquitoes vs mosquitoes!", 40, "#6c757d", {class: ""});
  s.row = []; for (let i = 0; i < 10; i++) { const m = q9Moz(s.B); s.row.push(m); }
  s.cut = chip(s.B, "fewer mosquitoes", "#e63946", {fs: 48});
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#fff3c4"], [1, "#ffd166"]])); s.pie = xPie(s.C, 280, .53, "#2a9d8f"); tf(s.pie, "translate(560 520)");
  s.pc = xT(s.C, 560, 545, "53%", 110, "#fff"); s.blk = el("g", {transform: "translate(1250 840) scale(.42)"}, s.C); q9Block(s.blk, {fl: 12, un: 6, col: "#2a9d8f"});
  s.cC = chip(s.C, "of all homes (Oct 2026)", "#3a0ca3", {fs: 48}); s.src = xT(s.C, 1250, 160, "source: NEA", 36, INK, {class: ""});
  s.run = t => { const a = (w, f) => xW("sci3", w, f), t0 = SC.wolbachia.t0, tAs = a("as", .3) - .1, tBy = a("by", .6) - .1;
    xVis(s.A, t < tAs); xVis(s.B, xIn(t, tAs, tBy)); xVis(s.C, t >= tBy);
    s.dev.open(ease(ramp(t, t0 + .3, t0 + .9))); const t1 = t0 + .6;
    s.out.forEach((o, i) => { const u = t - t1 - o.d * .4; if (u < 0) { op(o.e, 0); return; } const x = 560 + Math.cos(o.a) * o.v * u * 1.5, y = 400 + Math.sin(o.a) * o.v * u + 20 * Math.sin(u * 9 + i);
      tf(o.e, `translate(${x} ${y}) scale(${.5 + .3 * Math.min(1, u)})`); op(o.e, u < 3 ? 1 : 0); });
    popAt(s.cA, 810, 110, t, a("male", .2));
    const tc = a("cut", .48); s.row.forEach((m, i) => { const keep = i % 3 === 0; tf(m, `translate(${-20 + i * 180} ${600 + 14 * Math.sin(t * 3 + i)}) scale(.36)`); if (m.fly) m.fly(1); op(m, keep ? 1 : 1 - ramp(t, tc + i * .05, tc + .4 + i * .05)); });
    popAt(s.cut, 810, 870, t, tc + .2);
    s.pie.set(ease(ramp(t, tBy + .3, tBy + 1.8))); op(s.pc, ramp(t, tBy + 1.6, tBy + 1.9)); popAt(s.cC, 810, 880, t, a("half", .9)); };
  return s; })();

/* ======================================================================================================================
   PEOPLE AND HABITATS (P6 Man's impact on the environment): a rainforest with fruit bats (the P6 chip) -> on "One" deforestation: stumps
   and a cleared field -> the doctor's words on a drawn quote card (sci5; no stills, no face of the real doctor) -> forest with bats, the
   farm spreading close -> on "Bats" three rings (forest, farm, town) slide together; the dotted path jumps across on "jump" -> Basil (cut). */
function xForest(p, sd = 13, k = 1) { const g = el("g", {}, p); seed = sd; for (let i = 0; i < 12; i++) { const x = -200 + i * 180 * k + rnd() * 60, h = 360 + rnd() * 240, r = 140 + rnd() * 70;
  el("rect", xA({x: x - 18, y: 820 - h, width: 36, height: h, fill: "#5e4b3c", "stroke-width": 4}), g); el("circle", xA({cx: x, cy: 820 - h, r, fill: i % 2 ? "#2d6a4f" : "#40916c", "stroke-width": 5}), g);
  el("circle", xA({cx: x - r * .6, cy: 820 - h + r * .4, r: r * .62, fill: i % 2 ? "#40916c" : "#2d6a4f", "stroke-width": 5}), g); } return g; }
S.habitat = (() => { const s = scene("habitat", "#d8f3dc", "#95d5b2"), st = xWhole(s), SKY = p => xBg(p, xGrad([[0, "#a9def9"], [1, "#e4f9f5"]]));
  s.A = el("g", {}, st); SKY(s.A); xForest(s.A); el("rect", {x: -900, y: 800, width: 3600, height: 1600, fill: "#52796f"}, s.A);
  s.batsA = [[420, 330], [1180, 290], [860, 410]].map(([x, y]) => { const b = xBat(s.A, {kind: "fox"}); b.x = x; b.y = y; return b; });
  s.p6 = chip(st, "📘 PRIMARY 6 · Man's impact on the environment", "#bc6c25", {fs: 42});
  s.B = el("g", {}, st); SKY(s.B); const fB = el("g", {}, s.B); xForest(fB, 13, .45); el("rect", {x: -900, y: 800, width: 3600, height: 1600, fill: "#9c6644"}, s.B);
  seed = 21; for (let i = 0; i < 9; i++) { const x = 700 + i * 120 + rnd() * 40; const sp = el("g", {transform: `translate(${x} ${840 + rnd() * 120})`}, s.B); el("path", xA({d: "M-30 0 L-26 -60 H26 L30 0 Z", fill: "#7f5539", "stroke-width": 5}), sp); el("ellipse", xA({cx: 0, cy: -60, rx: 26, ry: 9, fill: "#ddb892", "stroke-width": 4}), sp); }
  s.log = el("g", {}, s.B); el("rect", xA({x: -260, y: -36, width: 520, height: 72, rx: 36, fill: "#7f5539", "stroke-width": 6}), s.log); el("ellipse", xA({cx: 260, cy: 0, rx: 22, ry: 36, fill: "#ddb892", "stroke-width": 5}), s.log);
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#fefae0"], [1, "#e9edc9"]])); s.qc = el("g", {transform: "translate(810 470)"}, s.C);
  el("rect", xA({x: -600, y: -300, width: 1200, height: 600, rx: 40, fill: "#fff", "stroke-width": 9}), s.qc); xT(s.qc, -540, -120, "“", 220, "#bc6c25", {class: "", "text-anchor": "start"});
  s.ql = ["Most new diseases come", "from animals … because we", "destroy their habitats."].map((l, i) => tx(s.qc, {x: -420, y: -120 + i * 90, "font-size": 62, "font-weight": 700, fill: INK}, l));
  xT(s.qc, 540, 230, "— a doctor in Outbreak, Part 1", 40, "#6c757d", {class: "", "text-anchor": "end"});
  s.D = el("g", {}, st); SKY(s.D); const fD = el("g", {transform: "translate(-500 0)"}, s.D); xForest(fD, 9, .6); el("rect", {x: -900, y: 800, width: 3600, height: 1600, fill: "#a7c957"}, s.D);
  s.farm = el("g", {}, s.D); for (let i = 0; i < 4; i++) { const sh = el("g", {transform: `translate(${700 + i * 260} 800)`}, s.farm); el("rect", xA({x: -110, y: -150, width: 220, height: 150, fill: "#e9ecef", "stroke-width": 6}), sh); el("path", xA({d: "M-130 -150 L0 -220 L130 -150 Z", fill: "#adb5bd", "stroke-width": 6}), sh); tf(xPig(sh), "translate(0 0) scale(.22)"); }
  s.batsD = [[300, 300], [520, 350]].map(([x, y]) => { const b = xBat(s.D, {kind: "fox"}); b.x = x; b.y = y; return b; }); s.cD = chip(s.D, "pig farms spread close to the bats", "#c9184a", {fs: 44});
  s.E = el("g", {}, st); xBg(s.E, xGrad([[0, "#fdfcdc"], [1, "#fed9b7"]])); s.rg = xRings(s.E); s.hop = xWord(s.E, "HOP!", "#ffd60a", 110);
  s.cu = xCU(st, "basil", "#2d6a4f", "#95d5b2", d => { const tr = el("g", {transform: "translate(1150 560)"}, d); el("path", {d: "M-300 -330 Q0 -380 300 -320", stroke: "#6b4a33", "stroke-width": 30, fill: "none", "stroke-linecap": "round"}, tr);
    const b = xBat(tr, {kind: "fox"}); tf(b, "translate(0 -340) rotate(180) scale(.85)"); tf(xMango(tr, 60, {bite: true}), "translate(30 120)"); });
  s.run = t => { const a4 = (w, f) => xW("sci4", w, f), a5 = (w, f) => xW("sci5", w, f), a6 = (w, f) => xW("sci6", w, f), t0 = SC.habitat.t0;
    const tO = a4("one", .5) - .1, s5 = xSeg("sci5"), s6 = xSeg("sci6"), tQ = s5 ? s5.t0 - .3 : 1e9, tD = s6 ? s6.t0 - .3 : 1e9, tB2 = a6("bats#2", .5) - .1;
    xVis(s.A, t < tO); xVis(s.B, xIn(t, tO, tQ)); xVis(s.C, xIn(t, tQ, tD)); xVis(s.D, xIn(t, tD, tB2)); xVis(s.E, t >= tB2);
    s.batsA.forEach((b, i) => tf(b, `translate(${b.x} ${b.y + 4 * Math.sin(t * 1.4 + i)}) rotate(${180 + 4 * Math.sin(t + i)}) scale(.3)`)); popAt(s.p6, 810, 90, t, t0 + .2); op(s.p6, on(t, t0 + .2, tO, .2));
    const fk = ease(ramp(t, a4("forests", .8), a4("forests", .8) + 1)); tf(s.log, `translate(${1080 + 60 * fk} ${780 + 40 * fk}) rotate(${lerp(-70, 0, fk)})`);
    s.ql.forEach((l, i) => op(l, ramp(t, [a5("most", .3), a5("animals", .55), a5("because", .7)][i] - .1, [a5("most", .3), a5("animals", .55), a5("because", .7)][i] + .3)));
    tf(s.qc, `translate(780 ${490 + 4 * Math.sin(t * 1.1)})`);
    s.batsD.forEach((b, i) => tf(b, `translate(${b.x} ${b.y + 4 * Math.sin(t * 1.4 + i)}) rotate(${180 + 4 * Math.sin(t + i)}) scale(.26)`)); tf(s.farm, `translate(${-260 * ease(ramp(t, tD + .4, a6("lived", .4)))} 0)`); popAt(s.cD, 810, 120, t, a6("close", .3));
    const kk = ease(ramp(t, tB2 + .2, a6("together", .75))), tj = a6("jump", .96); s.rg.k(kk, t >= tj - .3 ? t - tj : 0); tf(s.rg, "translate(740 560)"); xWordRun(s.hop, 1380, 180, t, tj, 1.3);
    xCUrun(s.cu, "basil3", t, {x: 520, h: 640}); };
  return s; })();

/* ======================================================================================================================
   REAL LIFE IN SINGAPORE: the Lesser Dog-faced Fruit Bat (the most commonly seen bat here) under a palm leaf in a park -> on "even" under
   the eaves of an HDB block -> on "They" at a flower, pollen on its face, seeds dropping -> on "Enjoy" the pupil watching from the path,
   "Just watch, never touch a wild bat". */
S.sgBats = (() => { const s = scene("sgBats", "#a9def9", "#e4f9f5"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#a9def9"], [1, "#e4f9f5"]])); xForest(s.A, 31); el("rect", {x: -900, y: 800, width: 3600, height: 1600, fill: "#80b918"}, s.A);
  const palm = el("g", {transform: "translate(860 -120)"}, s.A); el("path", xA({d: "M-30 2000 Q-10 400 0 0 L30 0 Q20 400 30 2000 Z", fill: "#8a6548"}), palm);
  for (let i = 0; i < 9; i++) tf(xLeaf(palm, 640, i % 2 ? "#2d6a4f" : "#40916c", "#1b4332"), `rotate(${10 + i * 20}) scale(1 .55)`);
  s.bA = xBat(s.A, {kind: "dog"}); s.lA = pLab(s.A, -380, 70, "Lesser Dog-faced Fruit Bat", "#7f5539", 40);
  s.park = chip(s.A, "🌳 in parks", "#2a9d8f", {fs: 46});
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#a9def9"], [1, "#e4f9f5"]])); const bk = el("g", {transform: "translate(1100 1500) scale(1.6)"}, s.B); q9Block(bk, {fl: 8, un: 6, col: "#e76f51", num: "88"});
  s.bB = xBat(s.B, {kind: "dog"}); s.hdb = chip(s.B, "🏢 even near HDB blocks", "#e76f51", {fs: 46});
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#ffe5ec"], [1, "#ffc2d1"]])); const fl = el("g", {transform: "translate(1060 600)"}, s.C);
  for (let i = 0; i < 8; i++) el("ellipse", xA({cx: 0, cy: -110, rx: 46, ry: 110, fill: "#fff0f3", transform: `rotate(${i * 45})`}), fl); el("circle", xA({r: 54, fill: "#ffd60a"}), fl);
  for (let i = 0; i < 14; i++) { const an = i / 14 * Math.PI * 2; el("path", {d: `M0 0 L${Math.cos(an) * 130} ${Math.sin(an) * 130}`, stroke: "#ffbe0b", "stroke-width": 5}, fl); el("circle", {cx: Math.cos(an) * 130, cy: Math.sin(an) * 130, r: 9, fill: "#ffd60a", stroke: INK, "stroke-width": 2}, fl); }
  s.bC = xBat(s.C, {kind: "dog"}); s.pol = el("g", {}, s.C); for (let i = 0; i < 12; i++) el("circle", {cx: (i % 4) * 16 - 24, cy: Math.floor(i / 4) * 12, r: 6, fill: "#ffd60a", stroke: INK, "stroke-width": 1.5}, s.pol);
  s.seeds = [0, 1, 2].map(i => el("ellipse", xA({rx: 14, ry: 9, fill: "#3d2b1f", "stroke-width": 3}), s.C)); s.sdl = xSeedling(s.C);
  el("rect", {x: -900, y: 900, width: 3600, height: 1600, fill: "#6b4f36"}, s.C); s.cC1 = chip(s.C, "🌸 pollinate flowers", "#f72585", {fs: 44}); s.cC2 = chip(s.C, "🌱 spread seeds", "#2a9d8f", {fs: 44});
  s.D = el("g", {}, st); xDusk(s.D, {bx: 300, tx: 1400, tk: 1.3}); s.kidD = el("g", {}, s.D); s.kid = xKidN(s.kidD); s.bD = xBat(s.D, {kind: "dog"});
  s.cD = chip(s.D, "Just watch 👀  Never touch a wild bat", "#3a0ca3", {fs: 46});
  s.run = t => { const a = (w, f) => xW("sg1", w, f), t0 = SC.sgBats.t0, tE = a("even", .4) - .1, tT = a("they", .58) - .1, tJ = a("enjoy", .8) - .1;
    xVis(s.A, t < tE); xVis(s.B, xIn(t, tE, tT)); xVis(s.C, xIn(t, tT, tJ)); xVis(s.D, t >= tJ);
    tf(s.bA, `translate(1230 ${250 + 4 * Math.sin(t * 1.5)}) rotate(${180 + 3 * Math.sin(t * 1.2)}) scale(.95)`); tf(s.lA, "translate(1170 610)"); op(s.lA, ramp(t, a("fruit", .14), a("fruit", .14) + .3)); popAt(s.park, 1250, 860, t, a("parks", .33));
    tf(s.bB, `translate(900 ${238 + 2 * Math.sin(t * 1.5)}) rotate(${180 + 3 * Math.sin(t * 1.2)}) scale(.55)`); popAt(s.hdb, 700, 120, t, a("blocks", .5));
    tf(s.bC, `translate(780 ${200 + 6 * Math.sin(t * 2)}) rotate(${150 + 4 * Math.sin(t * 1.3)}) scale(.6)`); tf(s.pol, "translate(872 350) scale(.7)"); op(s.pol, ramp(t, a("pollinate", .6), a("pollinate", .6) + .4));
    const tsd = a("seeds", .72); s.seeds.forEach((e, i) => { const u = clamp((t - tsd - i * .2) / .9); tf(e, `translate(${640 + i * 60} ${lerp(420, 900, u * u)})`); op(e, u > 0 && u < 1 ? 1 : 0); });
    s.sdl.grow(ramp(t, tsd + .8, tsd + 1.8)); tf(s.sdl, "translate(700 900) scale(1.3)"); popAt(s.cC1, 560, 110, t, a("pollinate", .6)); popAt(s.cC2, 560, 210, t, tsd);
    tf(s.kidD, "translate(420 930) scale(.85)"); xBodyLife(s.kid, t); tf(s.kid.head, `rotate(${-12 + 2 * Math.sin(t)} 0 -330)`);
    tf(s.bD, `translate(1460 ${340 + 4 * Math.sin(t * 1.5)}) rotate(${180 + 3 * Math.sin(t * 1.2)}) scale(.22)`); popAt(s.cD, 810, 110, t, a("never", .93)); };
  return s; })();

/* ======================================================================================================================
   BREAK THE CHAIN at home: a chain of three links (animal, hands, you) snaps in the middle on "break" -> on "Wash" hands lathering at a
   sink after patting a pet rabbit (SCRUB SCRUB!) -> on "And every week" the HDB corridor: the flowerpot plate tipped out, the pail turned
   over (SPLASH!), "Mozzie Wipeout: every week" -> on "so" the dry plate: nowhere for eggs, a tick. */
S.sgHabits = (() => { const s = scene("sgHabits", "#e0fbfc", "#bde0fe"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#ffd6e0"], [1, "#ffadc6"]])); s.ch = xChain(s.A, ["animal", "hands", "mouth"], "#2a9d8f"); s.snap = xWord(s.A, "SNAP!", "#ffd60a", 110);
  s.B = el("g", {}, st); s.sink = xSink(s.B); s.hands = xHands(s.B); s.rab = xRabbit(s.B); s.scrub = xWord(s.B, "SCRUB SCRUB!", "#ffd60a", 96); s.soapC = chip(s.B, "🧼 wash with soap", "#3a86ff", {fs: 46});
  s.C = el("g", {}, st); s.cor = q9Corridor(s.C); op(s.cor.front, 0); el("rect", {x: -900, y: 1040, width: 3600, height: 1500, fill: "#d9cfb6"}, s.C); s.pot = q9Pot(s.cor.mid); s.pail = el("g", {}, s.cor.mid);
  el("path", xA({d: "M-90 -170 H90 L70 0 H-70 Z", fill: "#ef476f", "stroke-width": 7}), s.pail); el("path", xA({d: "M-80 -170 Q0 -260 80 -170", fill: "none", "stroke-width": 6}), s.pail);
  s.spl = [0, 1, 2, 3, 4, 5, 6].map(() => el("path", xA({d: "M0 -16 Q12 0 0 10 Q-12 0 0 -16 Z", fill: "#90e0ef", "stroke-width": 3}), s.C)); s.splash = xWord(s.C, "SPLASH!", "#ffd60a", 110);
  s.mw = chip(s.C, "🦟 Mozzie Wipeout: every week", "#e63946", {fs: 46});
  s.D = el("g", {}, st); xBg(s.D, xGrad([[0, "#caffbf"], [1, "#9bf6ff"]])); s.potD = q9Pot(s.D); op(s.potD.water, 0); s.tk = xTick(s.D, 90); s.dry = chip(s.D, "a dry plate: nowhere to breed", "#06a77d", {fs: 46});
  s.run = t => { const a = (w, f) => xW("sg2", w, f), t0 = SC.sgHabits.t0, tW = a("wash", .2) - .1, tE = a("and#2", .52) - .1, tS = a("so", .88) - .1;
    xVis(s.A, t < tW); xVis(s.B, xIn(t, tW, tE)); xVis(s.C, xIn(t, tE, tS)); xVis(s.D, t >= tS);
    const tb = a("break", .1); s.ch.cut(1, ramp(t, tb, tb + .5)); tf(s.ch, `translate(${810 - 230} ${500 + 4 * Math.sin(t * 2)})`); xWordRun(s.snap, 1150, 260, t, tb + .2, 1.2);
    s.hands.rub(t * 9); tf(s.hands, "translate(980 650)"); set(s.sink.water, "opacity", .9); tf(s.rab, `translate(150 ${700 + 3 * Math.sin(t * 2)}) scale(1.1)`); tf(s.rab.ears, `translate(70 -250) rotate(${4 * Math.sin(t * 3)})`);
    xWordRun(s.scrub, 620, 220, t, a("soap", .25) + .2, 1.6); popAt(s.soapC, 1290, 830, t, a("soap", .25));
    const tt = a("tip", .6), kt = ease(ramp(t, tt - .3, tt + .4)); tf(s.pot, `translate(560 940) rotate(${-30 * kt}) scale(1.1)`); op(s.pot.water, 1 - kt);
    const kp = ease(ramp(t, a("pails", .82) - .2, a("pails", .82) + .4)); tf(s.pail, `translate(1060 ${940 - 40 * Math.sin(kp * Math.PI)}) rotate(${180 * kp}) translate(0 ${kp > .5 ? 170 : 0})`);
    s.spl.forEach((d, i) => { const u = clamp((t - tt - .1) / .8), an = -2.6 + i * .35; tf(d, `translate(${420 + Math.cos(an) * 260 * u} ${940 + Math.sin(an) * 200 * u + 300 * u * u})`); op(d, u > 0 && u < 1 ? 1 : 0); });
    xWordRun(s.splash, 760, 380, t, tt + .2, 1.3); popAt(s.mw, 810, 110, t, a("every", .54));
    tf(s.potD, "translate(700 760) scale(1.5)"); tf(s.tk, `translate(1200 520) scale(${Math.max(0, pop(t, tS + .3))})`); popAt(s.dry, 810, 110, t, tS + .2); };
  return s; })();

/* ======================================================================================================================
   TRY THIS: "You need" (paper, a pencil, a red pencil) -> on "Chain" the paper on the kitchen table: chain one (fruit bat, fruit, pig,
   person), then chain two (stagnant water, mosquito, person), links appearing as they are named (one kind of label in a row, rule 10) ->
   on "Now" the red pencil hovers from link to link, a "?" (the cut is left for the viewer; the close shows Singapore's answer). */
S.try = (() => { const s = scene("try", "#ffe5d9", "#ffcad4"), st = xWhole(s);
  const kitchen = p => { xBg(p, xGrad([[0, "#fff1e6"], [1, "#fde2e4"]])); for (let i = 0; i < 10; i++) for (let j = 0; j < 4; j++) el("rect", {x: -150 + i * 200, y: -260 + j * 130, width: 196, height: 126, fill: "#fff", stroke: "#e9d8d0", "stroke-width": 3}, p);
    el("rect", {x: -700, y: 120, width: 3300, height: 2200, fill: "#d4a373"}, p); };
  const pencil = (p, col) => { const g = el("g", {}, p); el("rect", xA({x: -30, y: -420, width: 60, height: 360, fill: col, "stroke-width": 6}), g); el("path", xA({d: "M-30 -60 L0 0 L30 -60 Z", fill: "#f4d58d", "stroke-width": 6}), g);
    el("path", {d: "M-9 -18 L0 0 L9 -18 Z", fill: col === "#e63946" ? "#e63946" : INK}, g); el("rect", xA({x: -30, y: -460, width: 60, height: 44, rx: 8, fill: "#ffafcc", "stroke-width": 6}), g); return g; };
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#ffd6e0"], [1, "#ffadc6"]])); el("rect", xA({x: 260, y: 220, width: 1100, height: 600, rx: 50, fill: "#fffaf0", "stroke-width": 9}), s.A);
  xT(s.A, 810, 320, "You need:", 60, INK, {class: ""}); [["📄", "paper", 480], ["✏️", "a pencil", 810], ["🖍️", "a red pencil", 1140]].forEach(([e, n, x]) => { emo(s.A, x, 520, 150, e); xT(s.A, x, 700, n, 46, "#7209b7", {class: ""}); });
  s.B = el("g", {}, st); s.Bz = el("g", {}, s.B); kitchen(s.Bz); el("rect", xA({x: 90, y: 60, width: 1440, height: 860, rx: 10, fill: "#fffdf6", "stroke-width": 7, transform: "rotate(-1.5 810 490)"}), s.Bz);
  xT(s.Bz, 140, 170, "Chain 1", 50, "#6d597a", {class: "", "text-anchor": "start"}); xT(s.Bz, 140, 560, "Chain 2", 50, "#e63946", {class: "", "text-anchor": "start"});
  s.c1 = xChain(s.Bz, ["fruit bat", "fruit", "pig", "person"], "#6d597a", 300); s.c2 = xChain(s.Bz, ["stagnant water", "mosquito", "person"], "#e63946", 340);
  s.pen = pencil(s.Bz, "#e63946"); s.q = xT(s.Bz, 0, 0, "?", 140, "#e63946");
  s.head = chip(st, "🔍 TRY THIS AT HOME", "#e63946", {fs: 44});
  s.run = t => { const a = (w, f) => xW("try", w, f), t0 = SC.try.t0, tC = a("chain", .25) - .1, tNow = a("now", .73) - .1;
    xVis(s.A, t < tC); xVis(s.B, t >= tC); const tCut = a("cut", .85) - .1, zm = xIn(t, tNow, tCut); tf(s.Bz, zm ? "translate(810 490) scale(1.7) translate(-560 -280)" : "");
    const w1 = [a("bat", .32), a("fruit#2", .35), a("pig", .38), a("person", .4)], w2 = [a("stagnant", .55), a("mosquito", .6), a("person#2", .64)];
    tf(s.c1, "translate(310 300)"); tf(s.c2, "translate(330 690)"); s.c1.cut(0, 0); s.c2.cut(0, 0);
    s.c1.links.forEach((L, i) => { const k = Math.max(0, pop(t, w1[i] - .1)); tf(L, `translate(${L.x} 0) scale(${k})`); });
    s.c2.links.forEach((L, i) => { const k = Math.max(0, pop(t, w2[i] - .1)); tf(L, `translate(${L.x} 0) scale(${k})`); });
    const u = t - tNow, hx = zm ? 570 + 190 * Math.sin(u * 1.3) : 760 + 400 * Math.sin(u * 1.3), hy = (zm || Math.sin(u * .9) > 0 ? 300 : 690) - 40 + 20 * Math.sin(u * 4);
    // from "Now" to "cut" a closer shot of chain one with the red pencil over it (a cut, the 10-second rule), then the whole paper again
    tf(s.pen, `translate(${hx} ${hy}) rotate(${20 + 6 * Math.sin(u * 3)})`); op(s.pen, t >= tNow ? 1 : 0);
    tf(s.q, `translate(${hx + 150} ${hy + 60}) scale(${Math.max(0, pop(t, a("cut", .85))) * (1 + .06 * Math.sin(t * 5))})`); op(s.q, t >= a("cut", .85) ? 1 : 0);
    popAt(s.head, 810, 70, t, t0 - .2); op(s.head, on(t, t0 - .2, tC, .2)); };
  return s; })();

/* ======================================================================================================================
   THINK ABOUT IT: a mosquito with a calendar, "7 days?" -> on "Why" the question and a big "?" -> "Answer next time!". */
S.think = (() => { const s = scene("think", "#3a0ca3", "#7209b7"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#3a0ca3"], [1, "#7209b7"]])); s.mz = q9Moz(s.A, {female: true}); s.cal = el("g", {}, s.A);
  for (let d = 0; d < 7; d++) { const c = el("g", {transform: `translate(${(d % 4) * 170} ${Math.floor(d / 4) * 170})`}, s.cal); el("rect", xA({x: -70, y: -70, width: 140, height: 140, rx: 16, fill: "#fff", "stroke-width": 6}), c);
    el("rect", {x: -70, y: -70, width: 140, height: 36, rx: 16, fill: "#e63946"}, c); xT(c, 0, 40, String(d + 1), 56, INK, {class: ""}); }
  s.d7 = chip(s.A, "about 7 days?", "#f72585", {fs: 50}); s.vir = el("g", {}, s.A); for (let i = 0; i < 5; i++) el("circle", {cx: i * 24 - 48, cy: (i % 2) * 18, r: 10, fill: "#ffccd5", stroke: "#e63946", "stroke-width": 4}, s.vir);
  s.title = xT(st, 810, 110, "🤔 Think about it!", 80, "#ffe14d");
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#f72585"], [1, "#7209b7"]])); s.mzB = q9Moz(s.B, {female: true}); s.q = xT(s.B, 1340, 520, "?", 300, "#ffd60a");
  s.c = chip(st, "Why can't it pass dengue on for about a week?", "#e63946", {fs: 40}); s.ans = chip(st, "Answer next time!", "#f72585", {fs: 46});
  s.run = t => { const a = (w, f) => xW("think", w, f), t0 = SC.think.t0, tWy = a("why", .65) - .1;
    xVis(s.A, t < tWy); xVis(s.B, t >= tWy);
    tf(s.mz, `translate(${400 + 20 * Math.sin(t)} ${520 + 14 * Math.sin(t * 3)}) scale(1.2)`); if (s.mz.fly) s.mz.fly(1); tf(s.vir, `translate(${520} ${520})`); op(s.vir, ramp(t, a("dengue", .3), a("dengue", .3) + .3));
    tf(s.cal, "translate(860 400)"); [...s.cal.children].forEach((c, i) => op(c, t > a("week", .55) - .6 + i * .1 ? 1 : .25)); popAt(s.d7, 1180, 820, t, a("week", .55));
    tf(s.title, `translate(810 110) scale(${Math.max(0, pop(t, t0 - .2))}) translate(-810 -110)`); op(s.title, t < tWy ? 1 : 0);
    tf(s.mzB, `translate(${620 + 20 * Math.sin(t)} ${520 + 14 * Math.sin(t * 3)}) scale(1.4)`); if (s.mzB.fly) s.mzB.fly(1);
    tf(s.q, `translate(1340 520) scale(${Math.max(0, pop(t, tWy + .2)) * (1 + .06 * Math.sin(t * 5))}) translate(-1340 -520)`);
    popAt(s.c, 810, 150, t, tWy + .3); popAt(s.ans, 810, 870, t, a("next", .9) - .1); };
  return s; })();

/* ======================================================================================================================
   CLOSE: "So remember!" at the estate at dusk -> on "Nipah" row 1 (fruit bat -> pig) -> on "Dengue" row 2 (the Aedes mosquito) -> on
   "And" row 3: both chains, and on "chain" each gets its red cut (chain 1 at the pig, chain 2 at the water) -> on "From" the dropped,
   bitten fruit -> on "mystery" CASE CLOSED -> on "Next" the tease over the estate at dusk. */
S.close = (() => { const s = scene("close", "#3d3b7a", "#ffd8a1"), st = xWhole(s), CL = CFG.close || {rows: []};
  s.A = el("g", {}, st); xDusk(s.A); s.rem = chip(s.A, "🧠 So remember!", "#3a0ca3", {fs: 70}); s.batA = xBat(s.A, {kind: "dog"});
  const BG = [["#6d597a", "#355070"], ["#e63946", "#9d0208"], ["#2a9d8f", "#264653"]];
  s.sh = CL.rows.map(([e, lab, w, f, col], i) => { const g = el("g", {}, st); xBg(g, xGrad([[0, BG[i][0]], [1, BG[i][1]]]));
    el("rect", xA({x: 230, y: 250, width: 1160, height: 580, rx: 50, fill: "#fffaf0", "stroke-width": 9}), g); g.c = chip(g, e + "  " + lab, col, {fs: 46}); return g; });
  if (s.sh[0]) { const r = s.sh[0]; tf(xBat(r, {kind: "fox"}), "translate(500 330) rotate(180) scale(.62)"); tf(xPig(r), "translate(1050 700) scale(.62)"); r.ar = el("g", {}, r); el("path", {d: "M680 520 H820", stroke: INK, "stroke-width": 28, "stroke-linecap": "round"}, r.ar); el("path", {d: "M680 520 H820", stroke: "#ffd60a", "stroke-width": 16, "stroke-linecap": "round"}, r.ar); el("path", xA({d: "M810 486 L856 520 L810 554 Z", fill: "#ffd60a", "stroke-width": 5}), r.ar); }
  if (s.sh[1]) { s.mz = q9Moz(s.sh[1]); }
  if (s.sh[2]) { s.k1 = xChain(s.sh[2], ["fruit bat", "fruit", "pig", "person"], "#6d597a", 250); s.k2 = xChain(s.sh[2], ["stagnant water", "mosquito", "person"], "#e63946", 300); }
  s.E = el("g", {}, st); xBg(s.E, xGrad([[0, "#c9b79c"], [1, "#a68a64"]])); s.fr = xCiku(s.E, 260, {bite: true});
  s.F = el("g", {}, st); xBg(s.F, xGrad([[0, "#2b2d42"], [1, "#3d405b"]])); s.fF = xFolder(s.F, "CASE FILE", "Nipah · 1999"); tf(s.fF, "translate(810 470) scale(1.2)"); s.stF = xRubber(s.F, "CASE CLOSED!", "#d62828", 110); xStampRun(s.stF, 810, 520, 99, 0, -10);
  s.G = el("g", {}, st); xDusk(s.G, {bx: 900, tx: 300}); s.batG = xBatFly(s.G, {kind: "fox"});
  s.tease = chip(st, CL.tease || "🌏 Next time: more science from your world!", "#3a0ca3", {fs: 42});
  s.run = t => { const a = (w, f) => xW("close", w, f), t0 = SC.close.t0, T = [a("nipah", .09), a("dengue", .28), a("and", .46)].map(x => x - .1), tFr = a("from#2", .66) - .1, tM = a("mystery", .76) - .1, tN = a("next", .86) - .1;
    xVis(s.A, t < T[0]); s.sh.forEach((g, i) => { xVis(g, xIn(t, T[i], i < 2 ? T[i + 1] : tFr)); popAt(g.c, 810, 160, t, T[i] + .1); });
    xVis(s.E, xIn(t, tFr, tM)); xVis(s.F, xIn(t, tM, tN)); xVis(s.G, t >= tN);
    popAt(s.rem, 810, 420, t, t0 + .1); tf(s.batA, `translate(1530 ${400 + 3 * Math.sin(t * 2)}) rotate(180) scale(.2)`);
    if (s.sh[0]) op(s.sh[0].ar, ramp(t, a("pigs", .2), a("pigs", .2) + .3));
    if (s.mz) { tf(s.mz, `translate(${760 + 30 * Math.sin(t)} ${520 + 12 * Math.sin(t * 3)}) scale(1.2)`); if (s.mz.fly) s.mz.fly(1); }
    if (s.k1) { const kc = ramp(t, a("chain", .6), a("chain", .6) + .6); tf(s.k1, "translate(420 450) scale(.95)"); tf(s.k2, "translate(440 680) scale(.95)"); s.k1.cut(2, kc); s.k2.cut(0, kc); }
    tf(s.fr, `translate(810 ${500 + 5 * Math.sin(t * 1.5)}) rotate(-12)`); tf(s.fF, `translate(810 ${470 + 4 * Math.sin(t * 1.2)}) scale(1.2)`);
    const u = clamp((t - tN) / 2.6); tf(s.batG, `translate(${lerp(-200, 1900, u)} ${300 - 120 * Math.sin(u * Math.PI)}) scale(.16)`); s.batG.flap(Math.sin(t * 14));
    popAt(s.tease, 810, 850, t, tN + .1); };
  return s; })();

/* the welcome board: a cut to a closer framing on "Second" and back to the wide one on "third" (house rule: no picture holds over 10 s) */
(function () { const W0 = S.welcome.run; S.welcome.run = t => { W0(t); const c2 = cue("welcome", "second", .55) - .1, c3 = cue("welcome", "third", .8) - .1;
  if (xIn(t, c2, c3)) { const b = S.welcome.board; tf(b, b.getAttribute("transform") + " translate(0 12) scale(1.18)"); } }; })();
