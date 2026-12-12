/* ep17/scenes.js: TheOneApp, Explored EP17 "Water Bears! Could this tiny animal survive on Mars?" (the narrated scenes outside the
   journey; the BE THE THING journey is in ep17/pov.js). Load after common.js, geo_map.js, ep17/geo17.js (the real map of North America
   and Europe), ep17/kid17.js (the series pupil), ep17/spr17.js (buddy pictures), ep17/mouth17.js (lip-sync), ep17/lib17.js (EP09's Aedes
   mosquito and HDB block). Built from ep17/SCRIPT.md after the go of 4 Dec 2026 ("Then EP 17 11/12, Saturday 8am").
   Rule 9: drawn true to the world. The water bear (tardigrade): plump, a head and four body segments, FOUR PAIRS of stubby legs, each
   ending in claws (the last pair at the back end), a small round mouth at the front, tiny eyespots; no smile, no cartoon face. The tun:
   the same animal dried into a wrinkled barrel, legs pulled in. Moss: small pointed leaves round thin stems. Mars: its real colours and
   white polar cap. The dengue virus: a small smooth round particle, no face. Every place on the map at its real longitude and latitude.
   Rule 10: one kind of label per row. Rule 3: gentle (tuns that do not wake stay plain grey tuns; "or die" is a plain icon).
   House rules: cut, don't pan (pictures change with clean cuts on Heart's words, never inside a buddy's line); no still picture over 10 s;
   buddies are the teacher's paintings; comic sound-words DRIP!, SPLASH!, PLINK!, POP!, PLOP! (thick dark outline). */

/* ---------- helpers (x = the series' scene helpers, as in EP16) ---------- */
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
const xFIT = {povShrink: [810, 520, .9], povMoss: [810, 470, .9], povDry: [810, 470, .9], povTun: [810, 470, .78], povRain: [810, 480, .9],
  povWake: [810, 470, .78], lab: [790, 520, .8], results: [810, 470, .8], thousand: [810, 470, .72], sgMoss: [810, 470, .7], subx: [810, 330, .74]};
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
function xRows(p, a, b, ca = INK, cb = "#6d597a", fa = 54, fb = 44) { const g = el("g", {}, p); const w = Math.max(a.length * fa * .56, b.length * fb * .56) + 80;
  el("rect", {x: -w / 2, y: -86, width: w, height: 172, rx: 26, fill: "#fff", stroke: INK, "stroke-width": 6, filter: "url(#sh)"}, g);
  tx(g, {x: 0, y: -16, "text-anchor": "middle", "font-size": fa, "font-weight": 700, fill: ca}, a); el("path", {d: `M${-w / 2 + 30} 8 H${w / 2 - 30}`, stroke: "#dee2e6", "stroke-width": 4}, g);
  tx(g, {x: 0, y: 60, "text-anchor": "middle", "font-size": fb, "font-weight": 700, fill: cb}, b); g.w = w; return g; }
// a plain label: a thin line from the thing to its words (no arrowheads)
function pLab(p, dx, dy, text, col = INK, fs = 40) { const g = el("g", {}, p); el("path", {d: `M0 0 L${dx} ${dy}`, stroke: "#fff", "stroke-width": 10, "stroke-linecap": "round"}, g);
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

/* ======================================================================================================================
   EP17 DRAWINGS (rule 9: drawn, but true to the animal and the place) */
// a hand lens: a round glass in a dark rim with a handle; r = glass radius; the handle points down-right
function wLens(p, r = 90, glass = "#caf0f8") { const g = el("g", {}, p);
  el("path", {d: `M${r * .7} ${r * .7} L${r * 1.9} ${r * 1.9}`, stroke: INK, "stroke-width": r * .42, "stroke-linecap": "round"}, g);
  el("path", {d: `M${r * .7} ${r * .7} L${r * 1.9} ${r * 1.9}`, stroke: "#8d5a3b", "stroke-width": r * .28, "stroke-linecap": "round"}, g);
  g.glass = el("circle", {r, fill: glass, "fill-opacity": .35}, g); el("circle", {r, fill: "none", stroke: INK, "stroke-width": r * .2}, g); el("circle", {r, fill: "none", stroke: "#adb5bd", "stroke-width": r * .1}, g);
  el("path", {d: `M${-r * .55} ${-r * .3} Q${-r * .45} ${-r * .6} ${-r * .15} ${-r * .62}`, stroke: "#fff", "stroke-width": r * .1, fill: "none", "stroke-linecap": "round", opacity: .8}, g); return g; }
/* THE WATER BEAR, side view facing right: feet on y = 0, about 560 long (x -260..300), back at about y = -235.
   A head and four body segments, four pairs of stubby legs with claws (pairs 1-3 under the body, pair 4 at the back end, pointing back),
   a small round mouth at the front, a tiny dark eyespot. g.walk(ph, amp) steps the legs; g.tuck(k) 0..1: legs pull in, the body shrinks
   and wrinkles into the tun (k = 1 is the tun); g.col(k) dulls the colour as it dries. */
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
/* the tun: the water bear dried out, legs pulled in: a wrinkled, barrel-shaped ball, about 300 wide, centred at (35, -160) inside wBear,
   or at (0, 0) alone (o.alone). Plain brown when dry; o.grey for a tun that did not wake in the test (rule 3: nothing sad drawn). */
function wTun(p, o = {}) { const g = el("g", {}, p), inner = el("g", {transform: o.alone ? "" : "translate(35 -150)"}, g), col = o.grey ? "#b7b2a8" : "#c08a52", dk = o.grey ? "#8d877b" : "#8a5a2b";
  el("path", xA({d: "M-150 -10 C-152 -78 -96 -100 0 -98 C96 -100 152 -78 150 -10 C150 60 96 90 0 88 C-96 90 -150 60 -150 -10 Z", fill: col}), inner);
  [-104, -62, -20, 22, 64, 106].forEach((x, i) => el("path", {d: `M${x} -92 Q${x + (i % 2 ? 14 : -12)} -6 ${x} 84`, stroke: dk, "stroke-width": 6, fill: "none", "stroke-linecap": "round"}, inner));
  [[-60, -50], [30, -60], [80, 30], [-90, 40], [0, 20]].forEach(([x, y]) => el("path", {d: `M${x} ${y} q10 -8 20 0`, stroke: dk, "stroke-width": 4, fill: "none", "stroke-linecap": "round", opacity: .8}, inner));
  el("ellipse", {cx: -50, cy: -62, rx: 60, ry: 14, fill: "#fff", opacity: .3, transform: "rotate(-8 -50 -62)"}, inner);
  el("ellipse", xA({cx: 146, cy: -8, rx: 12, ry: 16, fill: dk, "stroke-width": 4}), inner); return g; }
/* a moss shoot: a thin stem with small pointed leaves all the way up (Singapore's wall mosses look like this under a hand lens).
   h = height (base at 0, 0, growing up); g.dry(k) 0..1: the leaves fold in against the stem and fade from green to dull olive. */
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
// a cushion of moss on a wall: many short shoots side by side; w wide, base on y = 0; g.dry(k)
function wCushion(p, w, h, o = {}) { const g = el("g", {}, p); seed = o.sd || 3; g.sh = [];
  el("ellipse", {cx: 0, cy: -h * .28, rx: w * .52, ry: h * .42, fill: o.dark || "#2f6b2a", stroke: INK, "stroke-width": Math.max(3, h * .04)}, g);
  for (let i = 0; i < (o.n || 34); i++) { const x = (rnd() - .5) * w * .95, hh = h * (.5 + .55 * rnd()) * (1 - .5 * Math.abs(x) / (w * .5)), m = wMoss(g, hh, {leaf: hh * .3, n: 6, bend: (rnd() - .5) * .3, col: rnd() < .5 ? "#5cb85c" : "#43a047"});
    tf(m, `translate(${x} ${-h * .05}) rotate(${x / w * 40})`); g.sh.push(m); }
  g.dry = k => g.sh.forEach(m => m.dry(k)); return g; }
// a water drop as a clear glass ball, (o.light: the void deck's ceiling light reflected inside) (r = radius)
function wDrop(p, r, o = {}) { const g = el("g", {}, p);
  el("circle", {r, fill: xGrad([[0, "#e9fbff", .55], [.7, "#9fdcf2", .55], [1, "#5fb7d9", .75]], "radialGradient", {cx: .4, cy: .35, r: .7}), stroke: "#2b7fa8", "stroke-width": Math.max(2, r * .04)}, g);
  if (o.light === true) { el("rect", {x: -r * .42, y: r * .18, width: r * .84, height: r * .26, rx: r * .05, fill: "#6c757d", opacity: .45}, g); el("rect", {x: -r * .3, y: r * .22, width: r * .6, height: r * .06, rx: r * .03, fill: "#fff", opacity: .8}, g); }
  el("ellipse", {cx: -r * .38, cy: -r * .42, rx: r * .2, ry: r * .12, fill: "#fff", opacity: .85, transform: `rotate(-35 ${-r * .38} ${-r * .42})`}, g);
  el("path", {d: `M${r * .5} ${r * .35} Q${r * .62} ${r * .1} ${r * .58} ${-r * .15}`, stroke: "#fff", "stroke-width": r * .05, fill: "none", opacity: .6, "stroke-linecap": "round"}, g); return g; }
// a falling raindrop (teardrop), point up; r = its round part
function wRain(p, r, col = "#90e0ef") { const g = el("g", {}, p); el("path", {d: `M0 ${-r * 2.2} Q${r * .9} ${-r * .6} ${r} ${r * .1} A${r} ${r} 0 0 1 ${-r} ${r * .1} Q${-r * .9} ${-r * .6} 0 ${-r * 2.2} Z`, fill: col, stroke: "#2b7fa8", "stroke-width": Math.max(2, r * .07)}, g);
  el("ellipse", {cx: -r * .35, cy: -r * .2, rx: r * .16, ry: r * .32, fill: "#fff", opacity: .7}, g); return g; }
/* a void deck after the rain (the ground floor under an HDB block): the slab above with its long lights, square pillars, wet floor tiles
   that shine, the estate outside (grass, a far block, a clearing sky). The moss cushion grows at the foot of the near pillar (g.moss, at
   o.mx). Ground (floor front edge) y = 980; the floor meets the far side at y = 640. */
function wVoidDeck(p, o = {}) { const g = el("g", {}, p);
  xBg(g, xGrad(o.dusk ? [[0, "#3d3b7a"], [.5, "#c76b8f"], [1, "#f6b17a"]] : [[0, "#9fb4c7"], [.6, "#d7e3ea"], [1, "#eef3f5"]]));
  if (o.far !== false) { const fb = el("g", {transform: "translate(1180 560) scale(.42)"}, g); q9Block(fb, {fl: 9, un: 7, col: "#2a9d8f", num: "207", sd: 5}); }
  el("rect", {x: -700, y: 520, width: 3300, height: 140, fill: "#8fce7e"}, g); el("path", {d: "M-700 600 H2600", stroke: "#7cb36a", "stroke-width": 10}, g);
  seed = 9; for (let i = 0; i < 4; i++) { const tr = el("g", {transform: `translate(${-60 + i * 520 + rnd() * 80} 560) scale(.8)`}, g); el("rect", xA({x: -12, y: -150, width: 24, height: 150, fill: "#8a6548", "stroke-width": 4}), tr);
    [[0, -220, 90], [-60, -170, 60], [60, -175, 64]].forEach(([cx, cy, r]) => el("circle", xA({cx, cy, r, fill: "#3f9a5f", "stroke-width": 4}), tr)); }
  // the floor: wet tiles shining (reflections of the pillars and lights)
  el("path", {d: "M-700 640 H2600 V2400 H-700 Z", fill: "#cdc6b6"}, g);
  for (let i = 0; i < 9; i++) el("path", {d: `M${-700 + i * 420} 2400 L${310 + i * 135} 640`, stroke: "#b5ad9b", "stroke-width": 4}, g);
  [700, 760, 840, 940, 1060].forEach(y => el("path", {d: `M-700 ${y} H2600`, stroke: "#b5ad9b", "stroke-width": 4}, g));
  el("path", {d: "M-700 640 H2600", stroke: INK, "stroke-width": 5}, g);
  [[160, 300], [1460, 240]].forEach(([x, w]) => el("rect", {x: x - w * .3, y: 650, width: w * .6, height: 330, fill: "#fff", opacity: .22}, g));
  [380, 820, 1260].forEach(x => el("ellipse", {cx: x, cy: 720, rx: 90, ry: 10, fill: "#fff", opacity: .45}, g));
  seed = 4; for (let i = 0; i < 6; i++) el("ellipse", {cx: rnd() * 1700, cy: 700 + rnd() * 260, rx: 80 + rnd() * 120, ry: 10 + rnd() * 8, fill: "#a9cbe0", opacity: .45}, g);
  // the slab above, its edge (drips fall from here) and long ceiling lights
  el("rect", xA({x: -700, y: -900, width: 3300, height: 1040, fill: "#ece6d7", "stroke-width": 0}), g);
  el("rect", xA({x: -700, y: 110, width: 3300, height: 44, fill: "#d9cfb6", "stroke-width": 5}), g);
  [[200, 40], [820, 40], [1440, 40]].forEach(([x, y]) => { el("rect", xA({x: x - 130, y, width: 260, height: 22, rx: 8, fill: "#fff", "stroke-width": 4}), g); el("rect", {x: x - 160, y: y + 20, width: 320, height: 60, fill: "#fffbe6", opacity: .35}, g); });
  // pillars: square, painted, tiled at the foot
  g.pil = (o.pillars || [[40, 220], [1300, 220]]).map(([x, w]) => { const P = el("g", {}, g);
    el("rect", xA({x, y: 140, width: w, height: 850, fill: "#f4efe2", "stroke-width": 6}), P); el("rect", {x: x + w - 46, y: 146, width: 40, height: 838, fill: "#ddd5c2"}, P);
    el("rect", xA({x, y: 840, width: w, height: 150, fill: "#b9c7d6", "stroke-width": 5}), P); for (let k = 1; k < 4; k++) el("path", {d: `M${x + k * w / 4} 842 V988`, stroke: "#8fa3b8", "stroke-width": 3}, P);
    el("path", {d: `M${x} 915 H${x + w}`, stroke: "#8fa3b8", "stroke-width": 3}, P); return P; });
  g.moss = wCushion(g, o.mw || 170, o.mh || 90, {sd: 11}); tf(g.moss, `translate(${o.mx === undefined ? 1395 : o.mx} ${o.my || 842})`);
  g.drips = [0, 1, 2, 3].map(i => wRain(g, 9)); g.dripX = [330, 760, 1180, 1660];
  g.runDrips = t => g.drips.forEach((d, i) => { const q = ((t * .55 + i * .27) % 1); tf(d, `translate(${g.dripX[i]} ${156 + q * q * 480})`); op(d, q < .92 ? .9 : 0); });
  return g; }
// Mars, drawn in its real colours: butterscotch and rust, darker regions, the white north polar cap; r = radius
function wMars(p, r) { const g = el("g", {}, p), id = "xm" + (++xUid), cp = el("clipPath", {id}, xDefs()); el("circle", {r}, cp);
  el("circle", {r: r * 1.12, fill: "#ff9b6a", opacity: .18}, g);
  el("circle", {r, fill: xGrad([[0, "#f4a868"], [.6, "#d2693c"], [1, "#8c3b22"]], "radialGradient", {cx: .38, cy: .35, r: .75})}, g);
  const m = el("g", {"clip-path": `url(#${id})`}, g);
  [[-.3, .05, .38, .14, -12], [.25, .2, .3, .1, 18], [.05, -.25, .26, .09, -5], [-.1, .45, .4, .08, 4]].forEach(([x, y, a, b, rr]) => el("ellipse", {cx: x * r, cy: y * r, rx: a * r, ry: b * r, fill: "#8f4a2c", opacity: .55, transform: `rotate(${rr} ${x * r} ${y * r})`}, m));
  el("ellipse", {cx: -.05 * r, cy: -.9 * r, rx: .42 * r, ry: .16 * r, fill: "#fbf7f0"}, m);
  el("circle", {r, fill: "none", stroke: INK, "stroke-width": Math.max(3, r * .035)}, g); return g; }
// Earth, small: blue with green land and white cloud swirls (only as a "this is on Earth" sign)
function wEarth(p, r) { const g = el("g", {}, p), id = "xe" + (++xUid), cp = el("clipPath", {id}, xDefs()); el("circle", {r}, cp);
  el("circle", {r, fill: "#3a86ff"}, g); const m = el("g", {"clip-path": `url(#${id})`}, g);
  el("path", {d: `M${-r * .6} ${-r * .5} Q${-r * .1} ${-r * .8} ${r * .1} ${-r * .3} Q${-r * .1} ${r * .1} ${-r * .5} ${r * .2} Z M${r * .2} ${r * .1} Q${r * .7} ${0} ${r * .6} ${r * .6} Q${r * .2} ${r * .8} ${r * .2} ${r * .1} Z`, fill: "#52b788"}, m);
  el("path", {d: `M${-r} ${r * .05} Q0 ${-r * .15} ${r} ${r * .05}`, stroke: "#fff", "stroke-width": r * .08, fill: "none", opacity: .7}, m);
  el("circle", {r, fill: "none", stroke: INK, "stroke-width": Math.max(3, r * .05)}, g); return g; }
// the dengue virus: a small, smooth, round particle with a tiled surface (true shape, about 50 nm), NO face
function wDengue(p, r) { const g = el("g", {}, p); el("circle", {r, fill: "#ffb3c1", stroke: INK, "stroke-width": Math.max(1.5, r * .1)}, g);
  if (r >= 10) { [0, 60, 120].forEach(a => el("path", {d: `M${-r * .7} 0 L${-r * .2} ${-r * .3} L${r * .2} 0 L${r * .7} ${-r * .3}`, stroke: "#e5738a", "stroke-width": r * .09, fill: "none", transform: `rotate(${a})`}, g));
    el("ellipse", {cx: -r * .32, cy: -r * .38, rx: r * .24, ry: r * .15, fill: "#fff", opacity: .55}, g); }
  return g; }
// a raisin (wrinkly, dark) that can plump up into a round, smooth one: g.plump(k) 0..1; r = size
function wRaisin(p, r, sd = 1) { const g = el("g", {}, p); seed = sd * 13 + 2; const R = []; for (let k = 0; k < 14; k++) R.push(.78 + .3 * rnd());
  g.body = el("path", {fill: "#5a2a3a", stroke: INK, "stroke-width": Math.max(2, r * .06)}, g); g.wr = el("path", {stroke: "#3a1424", "stroke-width": Math.max(1.5, r * .05), fill: "none", "stroke-linecap": "round"}, g);
  g.hi = el("ellipse", {cx: -r * .3, cy: -r * .3, rx: r * .22, ry: r * .12, fill: "#fff", opacity: .35}, g);
  g.plump = k => { const P = R.map((q, i) => { const a = i / 14 * Math.PI * 2, rr = r * lerp(q * .72, 1, k); return [Math.cos(a) * rr * 1.12, Math.sin(a) * rr * .9]; });
    set(g.body, "d", `M${(P[13][0] + P[0][0]) / 2} ${(P[13][1] + P[0][1]) / 2} ` + P.map((q, i) => { const n = P[(i + 1) % 14]; return `Q${q[0]} ${q[1]} ${(q[0] + n[0]) / 2} ${(q[1] + n[1]) / 2}`; }).join(" ") + " Z");
    set(g.body, "fill", mix("#5a2a3a", "#8e3b5e", k)); op(g.wr, 1 - k); op(g.hi, .25 + .4 * k);
    set(g.wr, "d", `M${-r * .5} ${-r * .2} q${r * .3} ${r * .2} ${r * .6} 0 M${-r * .2} ${r * .3} q${r * .3} ${-r * .2} ${r * .6} 0 M${-r * .1} ${-r * .5} q${r * .1} ${r * .2} ${r * .3} ${r * .1}`); };
  g.plump(0); return g; }
// a grape (a raisin is a dried grape)
function wGrape(p, r) { const g = el("g", {}, p); el("ellipse", {rx: r * 1.08, ry: r, fill: "#8e3b9e", stroke: INK, "stroke-width": Math.max(2, r * .06)}, g); el("ellipse", {cx: -r * .35, cy: -r * .35, rx: r * .25, ry: r * .14, fill: "#fff", opacity: .45}, g); return g; }
// a cup of water seen from the side (glass), the water's top at y = -40; g.in holds things in the water
function wCup(p) { const g = el("g", {}, p); el("path", xA({d: "M-150 -260 L-120 60 Q-118 80 -98 80 H98 Q118 80 120 60 L150 -260", fill: "#e9f7fb", "fill-opacity": .6, "stroke-width": 7}), g);
  el("path", {d: "M-140 -150 L-118 56 Q-116 72 -98 72 H98 Q116 72 118 56 L140 -150 Z", fill: "#8fd3f0", opacity: .75}, g); el("path", {d: "M-140 -150 H140", stroke: "#3a86ff", "stroke-width": 6}, g);
  g.in = el("g", {}, g); el("path", {d: "M-120 -220 L-100 40", stroke: "#fff", "stroke-width": 10, opacity: .5, "stroke-linecap": "round"}, g); return g; }
// the school science room's microscope (side view): base at (0, 0), about 520 tall
function wScope(p) { const g = el("g", {}, p);
  el("path", xA({d: "M-160 0 L-140 -60 H140 L160 0 Z", fill: "#3a3a52"}), g); el("path", xA({d: "M40 -60 Q120 -200 60 -380 L20 -380 Q70 -200 0 -60 Z", fill: "#e9ecef"}), g);
  el("rect", xA({x: -150, y: -210, width: 240, height: 26, rx: 6, fill: "#3a3a52"}), g); el("rect", xA({x: -100, y: -224, width: 130, height: 12, fill: "#caf0f8"}), g);
  g.tube = el("g", {transform: "translate(-30 -330) rotate(-12)"}, g); el("rect", xA({x: -34, y: -150, width: 68, height: 220, rx: 10, fill: "#f8f9fa"}), g.tube);
  el("rect", xA({x: -42, y: -186, width: 84, height: 44, rx: 10, fill: "#3a3a52"}), g.tube); el("rect", xA({x: -24, y: 66, width: 48, height: 50, rx: 6, fill: "#adb5bd"}), g.tube);
  el("circle", xA({cx: 60, cy: -260, r: 30, fill: "#adb5bd"}), g); el("circle", xA({cx: 60, cy: -170, r: 16, fill: "#adb5bd"}), g); return g; }
// a calendar page: a red top band and a big number / word
function wCal(p, top, big, w = 220) { const g = el("g", {}, p); el("rect", xA({x: -w / 2, y: -w / 2, width: w, height: w, rx: 20, fill: "#fff", "stroke-width": 6}), g);
  el("rect", {x: -w / 2 + 3, y: -w / 2 + 3, width: w - 6, height: w * .26, rx: 18, fill: "#e63946"}, g); xT(g, 0, -w / 2 + w * .2, top, w * .13, "#fff");
  g.big = xT(g, 0, w * .26, big, w * .3, INK, {class: ""}); return g; }
// a clock face with a hand that turns (g.at(k), one turn per k = 1)
function wClock(p, r = 90) { const g = el("g", {}, p); el("circle", xA({r, fill: "#fff"}), g); for (let i = 0; i < 12; i++) el("path", {d: `M0 ${-r * .82} V${-r * .68}`, stroke: INK, "stroke-width": 5, transform: `rotate(${i * 30})`}, g);
  g.h = el("path", {d: `M0 0 V${-r * .5}`, stroke: INK, "stroke-width": 9, "stroke-linecap": "round"}, g); g.m = el("path", {d: `M0 0 V${-r * .74}`, stroke: "#e63946", "stroke-width": 6, "stroke-linecap": "round"}, g);
  el("circle", {r: 8, fill: INK}, g); g.at = k => { tf(g.m, `rotate(${k * 360 * 6})`); tf(g.h, `rotate(${k * 360 / 2})`); }; return g; }

/* ======================================================================================================================
   0:00 A VOID DECK AFTER THE RAIN (silent cold open), the HOOK, Pip and Basil. Cuts on Heart's words: wide (drips from the slab, the pupil
   crouches by the moss at the foot of a pillar and lifts a hand lens) -> on "moss" close on the moss cushion on the wall, the lens hovering
   (it looks empty) -> on "tiny" inside the lens: moss leaves and a water bear walking among them -> on "called" the water bear big with the
   label rows "water bear" / "tardigrade" -> on "Mars" a small red Mars and "?" top right -> Pip (cut) -> Basil (cut). */
S.voidDeck = (() => { const s = scene("voidDeck", "#9fb4c7", "#eef3f5"), st = xWhole(s);
  s.A = el("g", {}, st); s.vd = wVoidDeck(s.A, {mx: 1395}); s.kidA = el("g", {}, s.A); s.kid = xKidN(s.kidA);
  s.lensK = wLens(s.kid.armN, 30); tf(s.lensK, "translate(0 178) rotate(-90)");
  s.card = chip(st, "📍 A VOID DECK, SINGAPORE", INK, {fs: 40}); s.drip = xWord(s.A, "DRIP!", "#90e0ef", 90);
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#f4efe2"], [1, "#e4dccb"]])); el("rect", {x: -700, y: 760, width: 3300, height: 1600, fill: "#b9c7d6"}, s.B); el("path", {d: "M-700 760 H2600", stroke: INK, "stroke-width": 6}, s.B);
  for (let k = 0; k < 8; k++) el("path", {d: `M${-150 + k * 260} 760 V1100`, stroke: "#8fa3b8", "stroke-width": 5}, s.B);
  s.cushB = wCushion(s.B, 980, 420, {sd: 7, n: 60}); tf(s.cushB, "translate(800 790)"); s.lensB = wLens(s.B, 150);
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#1b4332"], [1, "#081c15"]])); const lc = el("g", {transform: "translate(800 470)"}, s.C);
  el("circle", {r: 420, fill: "#081c15"}, lc); const cc = xClip(lc, ["circle", {r: 400}]); xBg(cc, xGrad([[0, "#d8f3dc"], [1, "#95d5b2"]]));
  seed = 21; s.mC = []; for (let i = 0; i < 9; i++) { const m = wMoss(cc, 420 + rnd() * 260, {leaf: 70, n: 9, bend: (rnd() - .5) * .4, col: i % 2 ? "#52b788" : "#40916c"}); tf(m, `translate(${-420 + i * 105} 430)`); s.mC.push(m); }
  s.wbC = wBear(cc, {sd: 3}); s.dropC = wDrop(cc, 60);
  el("circle", {r: 400, fill: "none", stroke: INK, "stroke-width": 40}, lc); el("circle", {r: 400, fill: "none", stroke: "#adb5bd", "stroke-width": 20}, lc);
  el("path", {d: "M290 290 L520 520", stroke: INK, "stroke-width": 90, "stroke-linecap": "round"}, lc); el("path", {d: "M290 290 L520 520", stroke: "#8d5a3b", "stroke-width": 64, "stroke-linecap": "round"}, lc);
  s.D = el("g", {}, st); xBg(s.D, xGrad([[0, "#b7e4c7"], [1, "#52b788"]])); seed = 8; for (let i = 0; i < 7; i++) { const m = wMoss(s.D, 700 + rnd() * 300, {leaf: 110, n: 9, col: "#40916c", bend: (rnd() - .5) * .3}); tf(m, `translate(${-200 + i * 330} 1100)`); op(m, .55); }
  s.wbD = wBear(s.D, {sd: 9}); s.rowsD = xRows(s.D, "water bear", "tardigrade", INK, "#6d597a", 60, 48);
  s.marsD = el("g", {}, s.D); tf(wMars(s.marsD, 110), "translate(0 0)"); s.qD = xT(s.marsD, 150, 60, "?", 160, "#ffd60a");
  s.cuP = xCU(st, "pip", "#9fb4c7", "#eef3f5", d => { const g = el("g", {transform: "translate(1250 300)"}, d); el("rect", xA({x: -150, y: -400, width: 300, height: 900, fill: "#f4efe2"}), g);
    el("rect", xA({x: -150, y: 340, width: 300, height: 160, fill: "#b9c7d6"}), g); tf(wCushion(g, 260, 140, {sd: 4}), "translate(0 342)"); });
  s.cuB = xCU(st, "basil", "#b7e4c7", "#52b788", d => { const g = el("g", {transform: "translate(1250 430)"}, d); tf(wLens(g, 170), "rotate(-20)"); tf(wBear(g, {sd: 9}), "translate(0 60) scale(.36)"); });
  s.run = t => { const h = (w, f) => xW("hook", w, f), t0 = SC.voidDeck.t0, tM = h("moss", .12) - .1, tT = h("tiny", .3) - .1, tC = h("called", .55) - .1;
    const p1 = xSeg("pip1"), tP = p1 ? p1.t0 - .3 : 1e9;
    xVis(s.A, t < tM); xVis(s.B, xIn(t, tM, tT)); xVis(s.C, xIn(t, tT, tC)); xVis(s.D, xIn(t, tC, tP));
    // A: the pupil walks in, crouches by the pillar and lifts the hand lens to the moss
    s.vd.runDrips(t); const wk = ease(clamp((t - t0 - .2) / 1.6)); tf(s.kidA, `translate(${lerp(700, 1120, wk)} ${980}) scale(.78)`); xBodyLife(s.kid, t);
    const cr = ease(ramp(t, t0 + 1.8, t0 + 2.6)); tf(s.kid.body, `translate(0 ${60 * cr}) rotate(${14 * cr} 0 -120)`); tf(s.kid.armN, `translate(10 -300) rotate(${lerp(-8, -58, cr)})`);
    tf(s.kid.head, `rotate(${10 * cr} 0 -330)`); op(s.lensK, ramp(t, t0 + 1.6, t0 + 1.9));
    popAt(s.card, 640, 230, t, t0 + .5); op(s.card, on(t, t0 + .5, tM, .2)); xWordRun(s.drip, 760, 470, t, t0 + 1.2, 1.2, -8);
    // B: the moss close: the lens drifts over it (nothing to see yet)
    tf(s.lensB, `translate(${780 + 220 * Math.sin((t - tM) * .9)} ${560 + 40 * Math.sin((t - tM) * 1.4)})`); s.cushB.dry(0);
    // C: inside the lens: a water bear walking among the moss leaves; a water drop hangs
    tf(s.wbC, `translate(${lerp(-300, 60, clamp((t - tT) / 4))} 250) scale(.62)`); s.wbC.walk(t * 6, 1); tf(s.dropC, `translate(240 ${-120 + 6 * Math.sin(t * 2)})`);
    s.mC.forEach((m, i) => tf(m, `translate(${-420 + i * 105} 430) rotate(${1.5 * Math.sin(t * .8 + i)})`));
    // D: the water bear, big, and its names; on "Mars" a small red Mars with "?"
    tf(s.wbD, `translate(${700 + 40 * Math.sin((t - tC) * .7)} 700) scale(1.15)`); s.wbD.walk(t * 4, .8); popAt(s.rowsD, 760, 160, t, tC + .2);
    tf(s.marsD, `translate(1360 ${300 + 6 * Math.sin(t * 1.5)}) scale(${Math.max(0, pop(t, h("mars", .9) - .05))})`);
    xCUrun(s.cuP, "pip1", t, {x: 520, h: 640}); xCUrun(s.cuB, "basil1", t, {x: 520, h: 640}); };
  return s; })();

/* ======================================================================================================================
   LAST TIME'S ANSWER (EP16's think question: why can't a mosquito pass on dengue straight away?). The Aedes mosquito with "?" and the
   card LAST TIME -> on "first" (the virus first ...) a cut-out view inside the mosquito: copies of the virus made in the cells of its gut
   (true shape, no faces), then on "travel" a dotted path to the glands that make its spit (label "spit") -> on "That" a calendar, day 1 to
   day 7, with the label rows "Day 1" / "picks up the virus" and "about Day 7" / "can pass it on" -> on "Only" the mosquito and a person
   (a plain silhouette), a dotted arrow -> on "Today" the dry moss, a "?" (the bridge to today). */
S.answer = (() => { const s = scene("answer", "#fff3c4", "#ffd166"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#3a0ca3"], [1, "#7209b7"]])); s.mzA = q9Moz(s.A, {female: true}); s.qA = xT(s.A, 1240, 470, "?", 260, "#ffd60a");
  s.cqA = chip(s.A, "Why can't it pass on dengue straight away?", "#e63946", {fs: 42});
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#fff0f3"], [1, "#ffc2d1"]])); s.mzB = q9Moz(s.B, {female: true}); tf(s.mzB, "translate(760 520) scale(2.2)");
  s.gut = el("g", {}, s.B); el("circle", {r: 210, fill: "#fff", stroke: INK, "stroke-width": 9}, s.gut); const gc = xClip(s.gut, ["circle", {r: 202}]);
  xBg(gc, "#ffe5ec"); seed = 6; s.cells = []; for (let i = 0; i < 7; i++) { const x = -200 + (i % 4) * 130 + (Math.floor(i / 4) ? 65 : 0), y = -90 + Math.floor(i / 4) * 150;
    el("path", xA({d: `M${x - 70} ${y - 60} H${x + 60} Q${x + 72} ${y - 60} ${x + 72} ${y - 48} V${y + 60} H${x - 70} Z`, fill: "#ffccd5", "stroke-width": 4}), gc); el("circle", {cx: x - 4, cy: y, r: 18, fill: "#d77a8f", opacity: .8}, gc); s.cells.push([x, y]); }
  s.vir = []; for (let i = 0; i < 26; i++) { const c = s.cells[i % 7], v = wDengue(gc, 11); s.vir.push({e: v, x: c[0] + (rnd() - .5) * 100, y: c[1] + (rnd() - .5) * 90, d: rnd()}); }
  s.labG = pLab(s.B, -120, -250, "inside its gut", "#9d0208", 38);
  s.path = el("path", {d: "M610 650 Q760 360 1000 470", fill: "none", stroke: "#e63946", "stroke-width": 12, "stroke-dasharray": "4 24", "stroke-linecap": "round"}, s.B);
  s.gland = el("circle", {cx: 1000, cy: 470, r: 34, fill: "#ffd60a", stroke: INK, "stroke-width": 5}, s.B); s.labS = pLab(s.B, 120, -170, "spit", "#9d0208", 44);
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#caffbf"], [1, "#9bf6ff"]])); s.days = [];
  for (let d = 0; d < 7; d++) { const c = wCal(s.C, "DAY", String(d + 1), 170); tf(c, `translate(${300 + d * 200} 340)`); s.days.push(c); }
  s.r1 = xRows(s.C, "Day 1", "picks up the virus", INK, "#e63946", 50, 40); s.r2 = xRows(s.C, "about Day 7", "can pass it on", INK, "#e63946", 50, 40);
  s.D = el("g", {}, st); xBg(s.D, xGrad([[0, "#ffe5d9"], [1, "#ffcad4"]])); el("rect", {x: -900, y: 800, width: 3600, height: 1600, fill: "#d8b4a0"}, s.D);
  tf(xSil(s.D, "#4361ee"), "translate(1260 800) scale(1.6)"); s.mzD = q9Moz(s.D, {female: true});
  s.arD = el("path", {d: "M560 360 Q900 180 1150 360", fill: "none", stroke: "#e63946", "stroke-width": 14, "stroke-dasharray": "4 26", "stroke-linecap": "round"}, s.D);
  s.E = el("g", {}, st); xBg(s.E, xGrad([[0, "#ffd166"], [1, "#f4a259"]])); s.sunE = el("g", {}, s.E); el("circle", {r: 120, fill: "#ffe14d", stroke: INK, "stroke-width": 7}, s.sunE);
  for (let i = 0; i < 12; i++) el("path", {d: "M0 -150 V-200", stroke: "#ffbe0b", "stroke-width": 14, "stroke-linecap": "round", transform: `rotate(${i * 30})`}, s.sunE);
  el("rect", {x: -700, y: 700, width: 3300, height: 1700, fill: "#b9c7d6"}, s.E); s.cuE = wCushion(s.E, 900, 380, {sd: 12, n: 50}); tf(s.cuE, "translate(810 760)"); s.qE = xT(s.E, 1350, 470, "?", 220, "#fff");
  s.last = chip(st, "✅ LAST TIME", "#06d6a0", {fs: 44, ink: INK});
  s.run = t => { const a = (w, f) => xW("answer", w, f), t0 = SC.answer.t0, tF = a("first#2", .3) - .1, tTh = a("that", .6) - .1, tO = a("only", .76) - .1, tTo = a("today", .86) - .1;
    xVis(s.A, t < tF); xVis(s.B, xIn(t, tF, tTh)); xVis(s.C, xIn(t, tTh, tO)); xVis(s.D, xIn(t, tO, tTo)); xVis(s.E, t >= tTo);
    tf(s.mzA, `translate(${640 + 30 * Math.sin(t)} ${470 + 14 * Math.sin(t * 3)}) scale(1.5)`); s.mzA.fly(1); tf(s.qA, `translate(1240 470) scale(${Math.max(0, pop(t, a("why", .1))) * (1 + .05 * Math.sin(t * 5))}) translate(-1240 -470)`);
    popAt(s.cqA, 810, 830, t, a("why", .1) + .2);
    s.mzB.fly(0); const km = clamp((t - tF - .4) / 3); tf(s.gut, `translate(560 660) scale(${Math.max(0, pop(t, tF + .1))})`);
    s.vir.forEach((v, i) => { const on1 = i / s.vir.length < .25 + .75 * km; tf(v.e, `translate(${v.x + 6 * Math.sin(t * 2 + i)} ${v.y + 6 * Math.cos(t * 1.7 + i)})`); op(v.e, on1 ? 1 : 0); });
    pLabRun2(s.labG, 560, 660, t, a("copies", .4)); const tv = a("travel", .5); set(s.path, "stroke-dashoffset", -t * 40); op(s.path, ramp(t, tv - .1, tv + .3)); op(s.gland, ramp(t, tv, tv + .3)); pLabRun2(s.labS, 1000, 470, t, a("spit", .55));
    const tw = a("week", .68); s.days.forEach((c, i) => { const k = t > tTh + .2 + i * .14; op(c, k ? 1 : .25); tf(c, `translate(${300 + i * 200} 340) scale(${k ? 1 : .9})`); });
    popAt(s.r1, 420, 650, t, tTh + .3); popAt(s.r2, 1180, 650, t, tw);
    tf(s.mzD, `translate(${520 + 20 * Math.sin(t)} ${380 + 12 * Math.sin(t * 3)}) scale(1.1)`); s.mzD.fly(1); set(s.arD, "stroke-dashoffset", -t * 40); op(s.arD, ramp(t, a("pass#2", .8), a("pass#2", .8) + .3));
    tf(s.sunE, `translate(1300 160) rotate(${t * 10})`); s.cuE.dry(ramp(t, tTo, tTo + 2)); tf(s.qE, `translate(1350 470) scale(${Math.max(0, pop(t, a("dries", .95)))}) translate(-1350 -470)`);
    popAt(s.last, 810, 70, t, t0 - .2); op(s.last, on(t, t0 - .2, tF, .2)); };
  return s; })();

/* ======================================================================================================================
   THE NEWS (Penn State, 2 Dec 2026): our own drawn source card (rule 6: no logos) -> on "December" the card: Penn State University, USA,
   with scientists in Germany, Italy and the UK, December 2026 -> on "Penn" the real map: a pin at Penn State Altoona, then on "Europe"
   pins at Cologne (German Aerospace Center), Parma (University of Parma) and Birmingham (Aston University) -> on "Could" a tun in a small
   test box beside a drawn Mars, "?" (no water bear is drawn ON Mars: none has been there). */
S.news = (() => { const s = scene("news", "#14213d", "#3a0ca3"), st = xWhole(s), M = GEO17.NA_EU;
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#14213d"], [1, "#3a0ca3"]]));
  const tv = el("g", {transform: "translate(780 440)"}, s.A); el("rect", xA({x: -580, y: -340, width: 1160, height: 660, rx: 46, fill: "#2b2d42", "stroke-width": 10}), tv);
  el("rect", {x: -530, y: -295, width: 1060, height: 570, rx: 22, fill: xGrad([[0, "#0b132b"], [1, "#1c2541"]])}, tv); el("path", xA({d: "M-160 320 L-200 390 H200 L160 320", fill: "#2b2d42", "stroke-width": 8}), tv);
  xT(tv, 0, -150, "Penn State University, USA", 66, "#ffd60a"); xT(tv, 0, -50, "with scientists in", 46, "#fff"); xT(tv, 0, 20, "Germany, Italy and the UK", 54, "#fff"); xT(tv, 0, 140, "December 2026", 60, "#90e0ef");
  s.tvA = el("g", {}, tv); el("rect", {x: -530, y: -295, width: 1060, height: 570, rx: 22, fill: xGrad([[0, "#e63946"], [1, "#9d0208"]])}, s.tvA);
  xT(s.tvA, 0, -20, "📺 THE NEWS", 120, "#fff"); xT(s.tvA, 0, 110, "science from your world", 48, "#ffe14d");
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#48cae4"], [1, "#0096c7"]])); el("path", {d: M.land, fill: "#95d5b2", stroke: INK, "stroke-width": 2.5, "stroke-linejoin": "round"}, s.B);
  xT(s.B, 120, 760, "ATLANTIC OCEAN", 34, "#caf0f8", {class: "", opacity: .9, transform: "translate(560 0)"});
  const pin = (q, name, dx, dy, anchor = "middle") => { const g = el("g", {transform: `translate(${q[0]} ${q[1]})`}, s.B); g.p = el("g", {}, g);
    el("path", xA({d: "M0 0 C-8 -16 -26 -30 -26 -50 A26 26 0 0 1 26 -50 C26 -30 8 -16 0 0 Z", fill: "#e63946", "stroke-width": 4}), g.p); el("circle", {cx: 0, cy: -50, r: 9, fill: "#fff"}, g.p);
    g.l = xT(g, dx, dy, name, 34, "#fff", {"text-anchor": anchor}); return g; };
  s.pins = [pin(M.psu, "Penn State, USA", 0, 50), pin(M.aston, "Birmingham, UK", -40, -80, "end"), pin(M.dlr, "Cologne, Germany", 20, -80, "start"), pin(M.parma, "Parma, Italy", 30, 50, "start")];
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#0b132b"], [1, "#3a0ca3"]])); seed = 3; for (let i = 0; i < 60; i++) el("circle", {cx: -150 + rnd() * 1920, cy: -60 + rnd() * 1080, r: 1.5 + rnd() * 2.5, fill: "#fff", opacity: .3 + rnd() * .5}, s.C);
  s.marsC = wMars(s.C, 260); s.box = el("g", {}, s.C); el("rect", xA({x: -150, y: -120, width: 300, height: 240, rx: 20, fill: "#e9f5ff", "fill-opacity": .9, "stroke-width": 7}), s.box);
  tf(wTun(s.box, {alone: true}), "scale(.6)"); xT(s.box, 0, 175, "a tun", 44, "#fff"); s.qC = xT(s.C, 810, 360, "?", 240, "#ffd60a");
  s.run = t => { const a = (w, f) => xW("news1", w, f), t0 = SC.news.t0, tD = a("december", .15) - .1, tP = a("penn", .4) - .1, tC = a("could", .72) - .1;
    xVis(s.A, t < tP); xVis(s.tvA, t < tD); xVis(s.B, xIn(t, tP, tC)); xVis(s.C, t >= tC);
    const te = a("europe", .6); s.pins.forEach((g, i) => { const k = Math.max(0, pop(t, i ? te + (i - 1) * .25 : tP + .3)); tf(g.p, `scale(${k})`); op(g.l, ramp(t, (i ? te + (i - 1) * .25 : tP + .3) + .1, (i ? te + (i - 1) * .25 : tP + .3) + .4)); });
    tf(s.marsC, `translate(1250 ${470 + 5 * Math.sin(t * 1.2)}) rotate(${t * 3})`); tf(s.box, `translate(380 ${470 + 6 * Math.sin(t * 1.5)})`);
    tf(s.qC, `translate(810 360) scale(${Math.max(0, pop(t, a("mars", .95) - .1)) * (1 + .05 * Math.sin(t * 5))}) translate(-810 -360)`); };
  return s; })();

/* ======================================================================================================================
   MARS: one row of condition chips (rule 10: conditions only) along the top, lit as they are said: "cold", "dry", "thin air (mostly carbon
   dioxide)", "strong UV light". Three pictures: Mars from space with frost on the polar cap ("cold", "dry") -> on "Its" the ground of Mars,
   red dust, a pale thin sky, carbon dioxide written as CO2 molecules drifting far apart -> on "And" the Sun's ultraviolet rays (violet)
   reaching the bare ground. */
S.mars = (() => { const s = scene("mars", "#2b2d42", "#14213d"), st = xWhole(s);
  const stars = p => { seed = 17; for (let i = 0; i < 70; i++) el("circle", {cx: -150 + rnd() * 1920, cy: -60 + rnd() * 1080, r: 1.5 + rnd() * 2.5, fill: "#fff", opacity: .3 + rnd() * .5}, p); };
  const ground = (p, sky) => { xBg(p, xGrad(sky)); el("path", {d: "M-700 640 Q200 600 700 660 Q1200 700 2600 630 V2400 H-700 Z", fill: "#c1693c", stroke: INK, "stroke-width": 6}, p);
    el("path", {d: "M-700 600 Q100 520 400 600 L-700 640 Z M1100 650 Q1500 560 2600 600 V640 Z", fill: "#a0522d", opacity: .8}, p);
    seed = 5; for (let i = 0; i < 26; i++) el("ellipse", xA({cx: -150 + rnd() * 1920, cy: 700 + rnd() * 300, rx: 14 + rnd() * 40, ry: 8 + rnd() * 18, fill: "#8c4a2c", "stroke-width": 3}), p); };
  s.A = el("g", {}, st); xBg(s.A, "#0b0c1e"); stars(s.A); s.marsA = wMars(s.A, 330);
  s.frost = el("g", {}, s.A); for (let i = 0; i < 6; i++) el("path", {d: "M0 -26 V26 M-22 -13 L22 13 M-22 13 L22 -13", stroke: "#caf0f8", "stroke-width": 6, "stroke-linecap": "round", transform: `translate(${-220 + i * 90} ${-300 + (i % 2) * 30})`}, s.frost);
  s.B = el("g", {}, st); ground(s.B, [[0, "#e8c9a8"], [1, "#f3dcc2"]]); s.co2 = [];
  seed = 31; for (let i = 0; i < 7; i++) { const g = el("g", {}, s.B); el("path", {d: "M-56 0 H56", stroke: INK, "stroke-width": 7}, g); [-56, 56].forEach(x => el("circle", xA({cx: x, cy: 0, r: 20, fill: "#e63946", "stroke-width": 4}), g));
    el("circle", xA({r: 26, fill: "#495057", "stroke-width": 4}), g); s.co2.push({e: g, x: -50 + rnd() * 1650, y: 40 + rnd() * 460, p: rnd()}); }
  s.labB = pLab(s.B, 0, -110, "carbon dioxide", "#495057", 40);
  s.C = el("g", {}, st); ground(s.C, [[0, "#3c2a5a"], [1, "#e8c9a8"]]); s.sunC = el("g", {}, s.C); el("circle", {r: 120, fill: "#fff3b0", stroke: INK, "stroke-width": 6}, s.sunC);
  s.uv = [0, 1, 2, 3, 4].map(i => el("path", {d: `M${190 + i * 40} ${120 + i * 10} L${520 + i * 260} 700`, stroke: "#9d4edd", "stroke-width": 16, "stroke-dasharray": "50 30", "stroke-linecap": "round"}, s.C));
  s.labC = pLab(s.C, 0, -120, "ultraviolet light", "#7b2cbf", 40);
  const CH = [["🥶 cold", "#3a86ff"], ["🏜️ dry", "#bc6c25"], ["💨 thin air (mostly carbon dioxide)", "#495057"], ["☀️ strong UV light", "#7b2cbf"]];
  s.row = el("g", {}, st); let x = 330; s.chips = CH.map(([l, c]) => { const w = l.length * 30 * .56 + 44, g = chip(s.row, l, c, {fs: 30}); g.x = x + w / 2; g.y = 120; x += w + 14; return g; });
  s.chips[3].x = 330 + (s.chips[3].x - s.chips[3].x) + (CH[3][0].length * 30 * .56 + 44) / 2; s.chips[3].y = 205;   // the fourth chip on a second row (clear of the key-word shelf)
  s.run = t => { const a = (w, f) => xW("news2", w, f), t0 = SC.mars.t0, tI = a("its", .3) - .1, tAn = a("and#2", .68) - .1;
    xVis(s.A, t < tI); xVis(s.B, xIn(t, tI, tAn)); xVis(s.C, t >= tAn);
    tf(s.marsA, `translate(810 ${520 + 5 * Math.sin(t)}) rotate(${(t - t0) * 2})`); tf(s.frost, "translate(810 520)"); op(s.frost, ramp(t, a("cold", .1), a("cold", .1) + .4) * (.6 + .4 * Math.sin(t * 3)));
    s.co2.forEach((c, i) => tf(c.e, `translate(${c.x + 40 * Math.sin(t * .4 + i)} ${c.y + 20 * Math.cos(t * .5 + i)}) rotate(${t * 20 + i * 40}) scale(.8)`)); pLabRun2(s.labB, s.co2[2].x + 40 * Math.sin(t * .4 + 2), s.co2[2].y + 20 * Math.cos(t * .5 + 2) - 30, t, a("carbon", .55));
    tf(s.sunC, `translate(160 120) rotate(${t * 8})`); s.uv.forEach((e, i) => set(e, "stroke-dashoffset", -t * 160 - i * 20)); pLabRun2(s.labC, 1180, 560, t, a("ultraviolet", .8));
    const W = [a("cold", .1), a("dry", .2), a("thin", .4), a("strong", .75)]; s.chips.forEach((g, i) => { const k = Math.max(0, pop(t, W[i] - .05)); tf(g, `translate(${g.x} ${g.y}) scale(${k})`); op(g, k > 0 ? 1 : 0); }); };
  return s; })();

/* ======================================================================================================================
   THE TEST, IN A LAB ON EARTH: the lab bench with the tag "EARTH 🌍" and the counter "nearly 6,000 tuns" -> on "For" three small boxes,
   one label kind (what each box got): "MARS-LIKE AIR", "UV LIGHT", "BOTH", lit on each word; a calendar "28 days" -> on "They" (also tested
   radiation) a box under a radiation lamp with a dose dial -> on "Then" a dropper adds water to a dish of tuns; a clock runs one day; some
   tuns uncurl and walk. */
S.lab = (() => { const s = scene("lab", "#e0fbfc", "#bde0fe"), st = xWhole(s);
  const LAB = p => { xBg(p, xGrad([[0, "#e0fbfc"], [1, "#bde0fe"]])); for (let i = 0; i < 9; i++) el("rect", {x: -150 + i * 220, y: -60, width: 214, height: 560, fill: "#fff", opacity: .35}, p);
    el("rect", xA({x: -700, y: 640, width: 3300, height: 60, fill: "#adb5bd"}), p); el("rect", {x: -700, y: 700, width: 3300, height: 1700, fill: "#6c757d"}, p); };
  const boxG = (p, lab, col) => { const g = el("g", {}, p); el("rect", xA({x: -150, y: -110, width: 300, height: 220, rx: 18, fill: "#f8f9fa", "fill-opacity": .9, "stroke-width": 7}), g);
    seed = lab.length; for (let i = 0; i < 9; i++) tf(wTun(g, {alone: true}), `translate(${-95 + (i % 3) * 95} ${-50 + Math.floor(i / 3) * 50}) scale(.2)`);
    g.lab = el("g", {}, g); el("rect", xA({x: -170, y: 130, width: 340, height: 64, rx: 32, fill: col, "stroke-width": 5}), g.lab); xT(g.lab, 0, 174, lab, 32, "#fff"); return g; };
  s.A = el("g", {}, st); LAB(s.A); s.boxesA = [0, 1, 2, 3, 4].map(i => { const b = boxG(s.A, "tuns", "#8d99ae"); op(b.lab, 0); return b; });
  s.earth = el("g", {}, s.A); tf(wEarth(s.earth, 46), "translate(-150 0)"); xT(s.earth, 40, 18, "EARTH", 52, "#fff", {"text-anchor": "start"});
  s.cnt = el("g", {}, s.A); el("rect", xA({x: -330, y: -70, width: 660, height: 140, rx: 30, fill: "#1b1b3a", "stroke-width": 6}), s.cnt); s.cntT = xT(s.cnt, 0, 22, "nearly 6,000 tuns", 60, "#ffe14d");
  s.B = el("g", {}, st); LAB(s.B); s.cuBg = el("rect", {x: -900, y: -1000, width: 3600, height: 3200, opacity: 0}, s.B); s.bx = [["MARS-LIKE AIR", "#e76f51"], ["UV LIGHT", "#7b2cbf"], ["BOTH", "#264653"]].map(([l, c]) => boxG(s.B, l, c));
  s.air = el("g", {}, s.B); for (let i = 0; i < 6; i++) el("circle", {cx: (i % 3) * 40 - 40, cy: Math.floor(i / 3) * 40, r: 12, fill: "#e76f51", opacity: .8}, s.air);
  s.uvB = el("g", {}, s.B); [0, 1, 2].forEach(i => el("path", {d: `M${-60 + i * 60} -120 L${-40 + i * 50} -20`, stroke: "#9d4edd", "stroke-width": 12, "stroke-dasharray": "24 14", "stroke-linecap": "round"}, s.uvB));
  s.calB = wCal(s.B, "DAYS", "28", 230);
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#495057"], [1, "#212529"]])); el("rect", {x: -700, y: 700, width: 3300, height: 1700, fill: "#343a40"}, s.C);
  s.lamp = el("g", {transform: "translate(700 120)"}, s.C); el("path", xA({d: "M-220 0 H220 L160 120 H-160 Z", fill: "#ffd60a", "stroke-width": 7}), s.lamp); xT(s.lamp, 0, 80, "RADIATION", 44, INK, {class: ""});
  s.glow = el("path", {d: "M-160 120 L-330 560 H330 L160 120 Z", fill: "#ffd60a", opacity: .18, transform: "translate(700 120)"}, s.C); s.boxC = boxG(s.C, "test box", "#495057"); tf(s.boxC, "translate(700 660)");
  s.dial = el("g", {transform: "translate(1360 470)"}, s.C); el("circle", xA({r: 150, fill: "#fff", "stroke-width": 8}), s.dial); el("path", {d: "M-110 0 A110 110 0 0 1 110 0", stroke: "#ffd60a", "stroke-width": 26, fill: "none"}, s.dial);
  el("path", {d: "M40 -102 A110 110 0 0 1 110 0", stroke: "#e63946", "stroke-width": 26, fill: "none"}, s.dial); s.needle = el("path", {d: "M0 0 L0 -120", stroke: INK, "stroke-width": 10, "stroke-linecap": "round"}, s.dial);
  xT(s.dial, 0, 70, "dose", 40, INK, {class: ""});
  s.D = el("g", {}, st); LAB(s.D); s.dish = el("g", {transform: "translate(700 620)"}, s.D); el("ellipse", xA({rx: 470, ry: 110, fill: "#dff6ff", "stroke-width": 8}), s.dish);
  s.wat = el("ellipse", {rx: 430, ry: 88, fill: "#90e0ef", opacity: 0}, s.dish); s.dt = []; for (let i = 0; i < 5; i++) { const b = wBear(s.dish, {sd: i + 2}); s.dt.push(b); }
  s.drop = el("g", {}, s.D); el("rect", xA({x: -30, y: -300, width: 60, height: 220, rx: 14, fill: "#e9ecef"}), s.drop); el("rect", xA({x: -44, y: -380, width: 88, height: 90, rx: 30, fill: "#e63946"}), s.drop);
  el("path", xA({d: "M-14 -80 L0 -20 L14 -80 Z", fill: "#e9ecef", "stroke-width": 5}), s.drop); s.dd = wRain(s.D, 18);
  s.clk = wClock(s.D, 100); s.day = chip(s.D, "1 day", "#3a0ca3", {fs: 44}); s.plink = xWord(s.D, "PLINK!", "#90e0ef", 90);
  s.run = t => { const a = (w, f) => xW("news3", w, f), t0 = SC.lab.t0, tFo = a("for", .28) - .1, tTh = ((TL.cues.news3 || {}).scientists !== undefined ? a("they") : a("they#2", .7)) - .1, tTn = a("then", .82) - .1;
    xVis(s.A, t < tFo); xVis(s.B, xIn(t, tFo, tTh)); xVis(s.C, xIn(t, tTh, tTn)); xVis(s.D, t >= tTn);
    // a cut to a closer framing of the three boxes on "some" (the first one): the bench shots alone held 11.5 s (built 5 Dec)
    const ZB = 1.28; tf(s.B, t >= a("some", .4) - .1 ? `translate(810 560) scale(${ZB}) translate(-810 -560)` : "");
    // in a Short: a close-up of each box in turn, cut on "some" / "some" / "some" (the bench shots held 12 s there)
    if (SHORT && t >= a("some", .4) - .1) { const fx = t < a("some#2", .5) - .1 ? 450 : t < a("some#3", .6) - .1 ? 810 : 1170; tf(s.B, `translate(810 560) scale(1.6) translate(${-fx + 20} -560)`); }
    if (SHORT) { const cu = t >= a("some", .4) - .1 && t < tTh, f = t < a("some#2", .5) - .1 ? 0 : t < a("some#3", .6) - .1 ? 1 : 2;
      [...s.bx, s.air, s.uvB].forEach((b, i) => set(b, "visibility", cu && (i < 3 ? i : i - 3) !== f ? "hidden" : "visible"));  op(s.cuBg, cu ? 1 : 0); set(s.cuBg, "fill", ["#ffd8cc", "#e4d4ff", "#cfe3e0"][f]); }   // a close-up backdrop in the box's colour
    // A: tuns packed into boxes on the bench, the count
    const tp = a("packed", .1); s.boxesA.forEach((b, i) => { const k = Math.max(0, pop(t, tp + i * .18)); tf(b, `translate(${190 + i * 310} ${520}) scale(${.85 * k})`); });
    popAt(s.earth, 300, 120, t, t0 + .2); popAt(s.cnt, 1060, 140, t, a("nearly", .2) - .1);
    // B: what each box got
    const W = [a("mars-like", .45), a("ultraviolet", .55), a("both", .62)]; s.bx.forEach((b, i) => { const lit = t >= W[i] - .1; tf(b, `translate(${330 + i * 430} 470) scale(${lit ? 1.05 : .95})`); op(b, lit ? 1 : .45); });
    tf(s.air, `translate(${330 + 10 * Math.sin(t * 2)} ${300 + 10 * Math.cos(t * 2)})`); op(s.air, ramp(t, W[0], W[0] + .3)); tf(s.uvB, "translate(760 300)"); set(s.uvB.firstChild, "stroke-dashoffset", -t * 80);
    [...s.uvB.children].forEach(e => set(e, "stroke-dashoffset", -t * 80)); op(s.uvB, ramp(t, W[1], W[1] + .3));
    const zB = t >= a("some", .4) - .1;   // inside the closer framing the calendar keeps its place and size on screen
    const CX = SHORT ? 810 : zB ? 40 : 130, CY = SHORT ? 150 : zB ? 830 : 230, ZC = zB ? ZB : 1, KC = zB && !SHORT ? .78 : 1;
    popAt(s.calB, 810 + (CX - 810) / ZC, 560 + (CY - 560) / ZC, t, a("twenty-eight", .35) - .1, KC / ZC); if (SHORT && zB) op(s.calB, 0);
    // C: radiation: the dose climbs
    const kd = ramp(t, tTh + .3, tTh + 2); tf(s.needle, `rotate(${lerp(-80, 70, kd)})`); op(s.glow, .14 + .08 * Math.sin(t * 6));
    // D: water added; one day later some tuns uncurl and walk
    const tw = a("water", .86), kw = ramp(t, tw, tw + .6); op(s.wat, .7 * kw); tf(s.drop, `translate(560 ${330 + 20 * Math.sin(t * 2)})`); const q = clamp((t - tw + .3) / .5); tf(s.dd, `translate(560 ${330 + q * 260})`); op(s.dd, q > 0 && q < 1 ? 1 : 0);
    xWordRun(s.plink, 300, 300, t, tw + .2, 1.1); const tday = a("day", .9); tf(s.clk, "translate(1350 260)"); s.clk.at(ramp(t, tday - .2, tday + 1.6)); popAt(s.day, 1350, 420, t, tday);
    const tw2 = a("woke", .97); s.dt.forEach((b, i) => { const wake = i % 2 === 0 ? ramp(t, tw2 - .6 + i * .1, tw2 + .3 + i * .1) : 0; b.tuck(1 - wake); b.walk(t * 6, wake);
      tf(b, `translate(${-330 + i * 165 + 30 * wake * Math.sin(t)} ${40 - (i % 2) * 30}) scale(.36)`); }); };
  return s; })();

/* ======================================================================================================================
   THE RESULTS: card 1 "Mars-like air: no harm ✓" (water bears awake and walking after the Mars-like air) -> on "Strong" card 2: a bar
   chart, the radiation dose going up and the share that woke up going down; the tuns that did not wake stay plain grey tuns (gentle) ->
   Momo (cut). */
S.results = (() => { const s = scene("results", "#caffbf", "#9bf6ff"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#caffbf"], [1, "#9bf6ff"]])); s.cA = xCard(s.A, "MARS-LIKE AIR", "#e76f51", 1180, 680); tf(s.cA, "translate(780 450)");
  s.bA = [0, 1, 2].map(i => { const b = wBear(s.cA.b, {sd: i + 4}); return b; }); s.ok = el("g", {}, s.cA.b); el("rect", xA({x: -300, y: -60, width: 600, height: 120, rx: 30, fill: "#fff", "stroke-width": 7}), s.ok);
  tf(xTick(s.ok, 34), "translate(-220 0)"); xT(s.ok, 40, 20, "no harm", 60, "#06a77d", {class: ""});
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#fff3c4"], [1, "#ffd166"]])); s.cB = xCard(s.B, "MORE RADIATION, FEWER WOKE UP", "#264653", 1300, 720); tf(s.cB, "translate(780 460)");
  const ch = el("g", {transform: "translate(-470 250)"}, s.cB.b); el("path", {d: "M0 0 H900 M0 0 V-420", stroke: INK, "stroke-width": 8, "stroke-linecap": "round"}, ch);
  xT(ch, 450, 70, "radiation dose  →", 40, INK, {class: ""}); xT(ch, -40, -200, "woke up", 40, INK, {class: "", transform: "rotate(-90 -40 -200)"});
  s.bars = [.92, .78, .55, .3, .08].map((v, i) => { const r = el("rect", xA({x: 60 + i * 170, y: 0, width: 120, height: 0, rx: 8, fill: "#06d6a0", "stroke-width": 5}), ch); r.v = v; r.x0 = 60 + i * 170; return r; });
  s.grey = [0, 1, 2, 3].map(i => { const g = wTun(ch, {alone: true, grey: true}); return g; }); s.pop = xWord(s.B, "POP!", "#ffd60a", 90);
  s.cu = xCU(st, "momo", "#ffadad", "#ffd6a5", d => { const g = el("g", {transform: "translate(1250 400)"}, d); tf(wMars(g, 220), "translate(0 0)"); tf(wTun(g, {alone: true}), "translate(-230 230) scale(.5)"); xT(g, 0, 20, "?", 200, "#fff"); });
  s.run = t => { const a = (w, f) => xW("news4", w, f), t0 = SC.results.t0, tS = a("strong", .4) - .1; const m3 = xSeg("momo3"); xVis(s.A, t < tS); xVis(s.B, t >= tS);
    s.bA.forEach((b, i) => { tf(b, `translate(${-330 + i * 330 + 20 * Math.sin(t + i)} 120) scale(.42)`); b.walk(t * 5 + i, 1); }); tf(s.ok, `translate(0 -150) scale(${Math.max(0, pop(t, a("harm", .3)))})`);
    s.bars.forEach((r, i) => { const k = ease(ramp(t, tS + .4 + i * .2, tS + .9 + i * .2)), h = 380 * r.v * k; set(r, "y", -h); set(r, "height", h); });
    s.grey.forEach((g, i) => { const k = ramp(t, a("fewer", .85) + i * .12, a("fewer", .85) + .3 + i * .12); tf(g, `translate(${560 + i * 70 + (i % 2) * 20} ${-60 - (i > 1 ? 50 : 0)}) scale(.16)`); op(g, k); });
    xWordRun(s.pop, 1300, 160, t, a("harm", .3) + .15, 1.1); xCUrun(s.cu, "momo3", t, {x: 520, h: 640}); };
  return s; })();

/* ======================================================================================================================
   MORE THAN A THOUSAND YEARS? "Not quite": the scientists' model: their results as dots on a graph and a smooth line (a statistical
   model) -> on "kept" a dotted THOUGHT BUBBLE (a model, not a photo): a tun under a cover that blocks the violet UV rays, on the ground of
   Mars; "1,000+ years?" on "thousand" -> on "But" the stamp ESTIMATE (a model) over a test box on Earth -> on "No" the card "No water bear
   has been to Mars", Earth and Mars far apart -> on "And" a tun and a drop of water: it needs water to wake up. */
S.thousand = (() => { const s = scene("thousand", "#3a0ca3", "#7209b7"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#fefae0"], [1, "#e9edc9"]])); const gr = el("g", {transform: "translate(380 760)"}, s.A);
  el("rect", xA({x: -120, y: -640, width: 1120, height: 720, rx: 24, fill: "#fff", "stroke-width": 7}), gr); for (let i = 1; i < 6; i++) el("path", {d: `M-60 ${-i * 110} H960`, stroke: "#dee2e6", "stroke-width": 3}, gr);
  el("path", {d: "M-60 0 H960 M-60 0 V-600", stroke: INK, "stroke-width": 7, "stroke-linecap": "round"}, gr);
  s.dots = [[40, -520], [160, -470], [300, -400], [430, -350], [560, -250], [700, -200], [830, -120]].map(([x, y]) => el("circle", xA({cx: x, cy: y, r: 16, fill: "#3a86ff", "stroke-width": 4}), gr));
  s.fit = el("path", {d: "M-20 -545 Q350 -410 920 -80", fill: "none", stroke: "#e63946", "stroke-width": 10, "stroke-linecap": "round"}, gr); s.mod = chip(s.A, "the scientists' model", "#e63946", {fs: 40});
  s.nq = xT(s.A, 1060, 330, "Not quite!", 80, "#ffd60a");
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#3a0ca3"], [1, "#7209b7"]])); s.bub = el("g", {transform: "translate(810 470)"}, s.B);
  el("ellipse", {rx: 640, ry: 400, fill: "#fff", "fill-opacity": .14, stroke: "#fff", "stroke-width": 10, "stroke-dasharray": "30 22"}, s.bub);
  const bc = xClip(s.bub, ["ellipse", {rx: 630, ry: 390}]); xBg(bc, xGrad([[0, "#e8c9a8"], [1, "#f3dcc2"]], "linearGradient", {x1: 0, y1: 0, x2: 0, y2: 1})); el("rect", {x: -700, y: 100, width: 1400, height: 400, fill: "#c1693c"}, bc);
  el("path", {d: "M-700 100 H700", stroke: INK, "stroke-width": 6}, bc); s.uvs = [0, 1, 2, 3].map(i => el("path", {d: `M${-420 + i * 120} -400 L${-120 + i * 70} -40`, stroke: "#9d4edd", "stroke-width": 14, "stroke-dasharray": "40 24", "stroke-linecap": "round"}, bc));
  s.cover = el("g", {transform: "translate(80 40)"}, bc); el("path", xA({d: "M-200 60 Q-200 -110 0 -120 Q200 -110 200 60 Z", fill: "#8d6e63", "stroke-width": 8}), s.cover);
  tf(wTun(s.cover, {alone: true}), "translate(0 40) scale(.45)"); s.labCov = pLab(bc, 0, 0, "kept out of UV light", "#7b2cbf", 36);
  [[-90, 450], [-170, 520]].forEach(([x, y], i) => el("circle", {cx: x, cy: y, r: 30 - i * 10, fill: "#fff", "fill-opacity": .14, stroke: "#fff", "stroke-width": 6, "stroke-dasharray": "10 8"}, s.B));
  s.yrs = chip(s.B, "1,000+ years?", "#f72585", {fs: 60}); s.cB = chip(s.B, "on Mars", "#c1693c", {fs: 40});
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#e0fbfc"], [1, "#bde0fe"]])); el("rect", xA({x: -700, y: 700, width: 3300, height: 60, fill: "#adb5bd"}), s.C); el("rect", {x: -700, y: 760, width: 3300, height: 1600, fill: "#6c757d"}, s.C);
  s.boxC = el("g", {transform: "translate(560 560)"}, s.C); el("rect", xA({x: -170, y: -130, width: 340, height: 260, rx: 20, fill: "#f8f9fa", "fill-opacity": .9, "stroke-width": 7}), s.boxC);
  for (let i = 0; i < 6; i++) tf(wTun(s.boxC, {alone: true}), `translate(${-90 + (i % 3) * 90} ${-40 + Math.floor(i / 3) * 70}) scale(.22)`);
  s.earthC = el("g", {}, s.C); tf(wEarth(s.earthC, 60), "translate(0 0)"); xT(s.earthC, 0, 120, "a test on Earth", 44, INK, {class: ""}); s.est = xRubber(s.C, "ESTIMATE (a model)", "#d62828", 80);
  s.D = el("g", {}, st); xBg(s.D, "#0b0c1e"); seed = 9; for (let i = 0; i < 60; i++) el("circle", {cx: -150 + rnd() * 1920, cy: -60 + rnd() * 1080, r: 1.5 + rnd() * 2.5, fill: "#fff", opacity: .3 + rnd() * .5}, s.D);
  s.eD = wEarth(s.D, 150); s.mD = wMars(s.D, 110); el("path", {d: "M420 470 Q810 330 1220 470", fill: "none", stroke: "#adb5bd", "stroke-width": 8, "stroke-dasharray": "6 26", "stroke-linecap": "round"}, s.D);
  s.nb = el("g", {}, s.D); el("rect", xA({x: -480, y: -70, width: 960, height: 140, rx: 36, fill: "#fff", "stroke-width": 7}), s.nb); xT(s.nb, 0, 22, "No water bear has been to Mars", 52, INK, {class: ""});
  s.E = el("g", {}, st); xBg(s.E, xGrad([[0, "#caf0f8"], [1, "#48cae4"]])); s.tunE = wTun(s.E, {alone: true}); s.dE = wRain(s.E, 60); s.needs = chip(s.E, "to wake up: water 💧", "#3a86ff", {fs: 50});
  s.run = t => { const a = (w, f) => xW("news5", w, f), t0 = SC.thousand.t0, tK = a("kept", .2) - .1, tB = a("but", .48) - .1, tN = a("no", .63) - .1, tAn = a("and#2", .8) - .1;
    xVis(s.A, t < tK); xVis(s.B, xIn(t, tK, tB)); xVis(s.C, xIn(t, tB, tN)); xVis(s.D, xIn(t, tN, tAn)); xVis(s.E, t >= tAn);
    s.dots.forEach((d, i) => op(d, ramp(t, t0 + .6 + i * .12, t0 + .8 + i * .12))); const kf = ramp(t, a("worked", .12), a("worked", .12) + .9); set(s.fit, "stroke-dasharray", "1400"); set(s.fit, "stroke-dashoffset", 1400 * (1 - kf));
    popAt(s.mod, 900, 830, t, a("worked", .12)); tf(s.nq, `translate(1060 310) scale(${Math.max(0, pop(t, t0 - .1)) * (1 + .04 * Math.sin(t * 5))}) translate(-1060 -310)`); op(s.nq, t < a("from", .05) + .9 ? 1 : 0);
    s.uvs.forEach((e, i) => set(e, "stroke-dashoffset", -t * 120 - i * 10)); tf(s.cover, `translate(80 ${40 + 3 * Math.sin(t * 1.4)})`); pLabRun2(s.labCov, 240, -80, t, a("ultraviolet", .3));
    popAt(s.yrs, 810, 160, t, a("thousand", .38)); popAt(s.cB, 1250, 800, t, a("mars", .44));
    tf(s.earthC, "translate(1250 380)"); xStampRun(s.est, 810, 600, t, a("estimate", .52), -8);
    tf(s.eD, `translate(380 ${520 + 4 * Math.sin(t)}) rotate(${t * 4})`); tf(s.mD, `translate(1260 ${500 + 4 * Math.sin(t * 1.2)})`); popAt(s.nb, 810, 800, t, tN + .15);
    tf(s.tunE, `translate(620 ${560 + 6 * Math.sin(t * 1.5)}) scale(1.2)`); const qd = ramp(t, tAn + .6, tAn + 1.6); tf(s.dE, `translate(1080 ${lerp(200, 430, qd)})`); popAt(s.needs, 810, 840, t, a("water#2", .96) - .2); };
  return s; })();

/* ======================================================================================================================
   THE TEXTBOOK LINK, PRIMARY 3 (Diversity of living things): the P3 chip; three needs lit on their words, one kind of label (needs):
   water, food, air -> on "Living" (the second time) change and response: rain stops and the Sun dries the moss (the change); the key word
   RESPOND TO CHANGES -> on "When" the moss dries out and the water bear curls into a tun (its response). */
S.textbook = (() => { const s = scene("textbook", "#caffbf", "#9bf6ff"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#caffbf"], [1, "#9bf6ff"]])); el("rect", xA({x: 160, y: 230, width: 1300, height: 560, rx: 46, fill: "#fffaf0", "stroke-width": 8}), s.A);
  xT(s.A, 810, 330, "Living things need:", 60, INK, {class: ""}); s.need = [["💧", "water", 400], ["🍃", "food", 810], ["💨", "air", 1220]].map(([e, n, x]) => { const g = el("g", {}, s.A); emo(g, 0, 0, 150, e); xT(g, 0, 150, n, 56, "#2a9d8f", {class: ""}); g.x = x; return g; });
  s.p3 = chip(st, "📗 PRIMARY 3 · Diversity of living things", "#2a9d8f", {fs: 44});
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#fff3b0"], [1, "#ffd166"]])); s.chg = el("g", {transform: "translate(450 470)"}, s.B);
  el("rect", xA({x: -300, y: -300, width: 600, height: 600, rx: 40, fill: "#fff", "stroke-width": 8}), s.chg); xT(s.chg, 0, -220, "a change", 56, "#e76f51", {class: ""});
  s.sunB = el("g", {}, s.chg); el("circle", {r: 90, fill: "#ffe14d", stroke: INK, "stroke-width": 6}, s.sunB); for (let i = 0; i < 10; i++) el("path", {d: "M0 -110 V-150", stroke: "#ffbe0b", "stroke-width": 12, "stroke-linecap": "round", transform: `rotate(${i * 36})`}, s.sunB);
  xT(s.chg, 0, 240, "no rain, hot Sun", 44, INK, {class: ""});
  s.res = el("g", {transform: "translate(1170 470)"}, s.B); el("rect", xA({x: -300, y: -300, width: 600, height: 600, rx: 40, fill: "#fff", "stroke-width": 8}), s.res); xT(s.res, 0, -220, "a response", 56, "#3a86ff", {class: ""});
  s.wbB = wBear(s.res, {sd: 6}); xT(s.res, 0, 240, "curls up", 44, INK, {class: ""});
  s.arB = el("g", {transform: "translate(810 470)"}, s.B); el("path", {d: "M-60 0 H40", stroke: INK, "stroke-width": 30, "stroke-linecap": "round"}, s.arB); el("path", {d: "M-60 0 H40", stroke: "#ffd60a", "stroke-width": 16, "stroke-linecap": "round"}, s.arB); el("path", xA({d: "M30 -36 L76 0 L30 36 Z", fill: "#ffd60a", "stroke-width": 5}), s.arB);
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#d8f3dc"], [1, "#95d5b2"]])); seed = 14; s.mossC = []; for (let i = 0; i < 8; i++) { const m = wMoss(s.C, 560 + rnd() * 260, {leaf: 90, n: 9, bend: (rnd() - .5) * .3}); tf(m, `translate(${-100 + i * 250} 980)`); s.mossC.push(m); }
  s.sunC = el("g", {}, s.C); el("circle", {r: 110, fill: "#ffe14d", stroke: INK, "stroke-width": 6}, s.sunC); s.wbC = wBear(s.C, {sd: 2});
  s.run = t => { const a = (w, f) => xW("sci1", w, f), t0 = SC.textbook.t0, tL = a("living#2", .45) - .1, tW = a("when", .7) - .1;
    xVis(s.A, t < tL); xVis(s.B, xIn(t, tL, tW)); xVis(s.C, t >= tW);
    // a cut to a closer framing of the three needs on "need" (the card and the change/response cards together held 11 s; built 5 Dec)
    tf(s.A, t >= a("need", .4) - .1 ? "translate(810 560) scale(1.22) translate(-810 -560)" : "");
    popAt(s.p3, 810, 110, t, a("primary", .12)); op(s.p3, on(t, a("primary", .12), tL, .2));
    s.need.forEach((g, i) => { const tt = a(["water", "food", "air"][i], .3 + i * .03); tf(g, `translate(${g.x} 520) scale(${Math.max(0, pop(t, tt - .1))})`); });
    tf(s.sunB, `translate(0 -20) rotate(${t * 12})`); const kc = ramp(t, a("respond", .55), a("respond", .55) + 1.2); s.wbB.tuck(kc * .55); s.wbB.walk(t * 4, 1 - kc); tf(s.wbB, "translate(0 120) scale(.62)");
    op(s.arB, ramp(t, a("respond", .55) - .2, a("respond", .55)));
    const kd = ramp(t, tW + .3, a("curls", .9)); s.mossC.forEach(m => m.dry(kd)); tf(s.sunC, `translate(1350 ${150 - 30 * kd})`);
    const kt = ramp(t, a("curls", .9) - .2, a("tun", .98) + .4); tf(s.wbC, `translate(760 ${780}) scale(.95)`); s.wbC.tuck(kt); s.wbC.walk(t * 4, (1 - kt) * (1 - kd) * .8); };
  return s; })();

/* ======================================================================================================================
   PRIMARY 6, ADAPTATIONS: the P6 chip; the water bear and its tun as label rows ("water bear" / "active", "tun" / "dried out") -> on
   "When" the three-way sign from the syllabus (one kind of label: what living things may do): "adapt and survive", "move to other places",
   "or die" (a plain grey dot, nothing sad drawn), lit as said -> on "A" (water bear can't go far) a tiny water bear and a far-off drop
   of water across a long dry gap; it curls into a tun ("adapt and survive" lights) -> Basil (cut: shade at noon) -> Heart's reply: one
   row of things ("Basil", "water bear"), one row of what each does ("moves into the shade", "dries into a tun"). */
S.adapt = (() => { const s = scene("adapt", "#d8f3dc", "#95d5b2"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#fde4cf"], [1, "#ffcfd2"]])); s.wbA = wBear(s.A, {sd: 4}); s.tunA = wTun(s.A, {alone: true});
  s.rA1 = xRows(s.A, "water bear", "active", INK, "#06a77d"); s.rA2 = xRows(s.A, "tun", "dried out", INK, "#bc6c25");
  s.p6 = chip(st, "📘 PRIMARY 6 · Adaptations", "#06a77d", {fs: 46});
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#a9def9"], [1, "#e4f9f5"]])); el("rect", {x: -700, y: 820, width: 3300, height: 1600, fill: "#80b918"}, s.B);
  el("rect", xA({x: 780, y: 220, width: 50, height: 620, fill: "#8a6548"}), s.B);
  s.arms = [["adapt and survive", "#06a77d", -1, 300], ["move to other places", "#3a86ff", 1, 470], ["or die", "#6c757d", -1, 640]].map(([l, c, d, y]) => { const g = el("g", {}, s.B), w = l.length * 26 + 120;
    el("path", xA({d: d < 0 ? `M0 -50 H${-w + 50} L${-w} 0 L${-w + 50} 50 H0 Z` : `M0 -50 H${w - 50} L${w} 0 L${w - 50} 50 H0 Z`, fill: c, "stroke-width": 7}), g);
    xT(g, d * (w / 2 + 10), 16, l, 46, "#fff"); tf(g, `translate(${805 + d * 30} ${y})`); g.y = y; g.d = d; return g; });
  s.dotB = el("circle", xA({cx: 380, cy: 640, r: 22, fill: "#adb5bd", "stroke-width": 4}), s.B); op(s.dotB, 0);
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#ffe8a3"], [1, "#f4a259"]])); el("rect", {x: -700, y: 700, width: 3300, height: 1700, fill: "#d4a373"}, s.C);
  seed = 4; for (let i = 0; i < 30; i++) el("path", {d: `M${-150 + rnd() * 1920} ${720 + rnd() * 280} l${30 - rnd() * 60} ${6 - rnd() * 12}`, stroke: "#a98467", "stroke-width": 6, "stroke-linecap": "round"}, s.C);
  s.wbC = wBear(s.C, {sd: 5}); s.dropC = wDrop(s.C, 80, {light: false}); s.gap = el("path", {d: "M380 760 H1300", stroke: INK, "stroke-width": 8, "stroke-dasharray": "6 26", "stroke-linecap": "round"}, s.C);
  s.far = chip(s.C, "too far to walk", "#e76f51", {fs: 44}); s.ok = chip(s.C, "✓ adapt and survive: a tun", "#06a77d", {fs: 46});
  s.D = el("g", {}, st); xBg(s.D, xGrad([[0, "#e0fbfc"], [1, "#bde0fe"]])); el("rect", xA({x: 230, y: 180, width: 1160, height: 640, rx: 40, fill: "#fffaf0", "stroke-width": 8}), s.D);
  el("path", {d: "M810 220 V780 M270 500 H1350", stroke: "#dee2e6", "stroke-width": 6}, s.D);
  s.bD = xBud(s.D, "basil", false); s.wbD = wBear(s.D, {sd: 7}); s.tunD = wTun(s.D, {alone: true});
  s.n1 = xT(s.D, 520, 470, "Basil", 50, INK, {class: ""}); s.n2 = xT(s.D, 1100, 470, "water bear", 50, INK, {class: ""});
  s.d1 = xT(s.D, 520, 740, "moves into the shade", 44, "#3a86ff", {class: ""}); s.d2 = xT(s.D, 1100, 740, "dries into a tun", 44, "#bc6c25", {class: ""});
  s.cu = xCU(st, "basil", "#ffe8a3", "#f4a259", d => { const g = el("g", {transform: "translate(1250 420)"}, d); el("rect", {x: -420, y: -460, width: 840, height: 260, fill: "#d9cfb6", stroke: INK, "stroke-width": 6}, g);
    el("rect", {x: -420, y: -200, width: 840, height: 560, fill: "#000", opacity: .18}, g); el("rect", xA({x: 300, y: -200, width: 90, height: 560, fill: "#f4efe2"}), g);
    el("circle", {cx: -300, cy: -330, r: 70, fill: "#ffe14d", stroke: INK, "stroke-width": 5}, g); xT(g, -80, -300, "noon", 54, INK, {class: "", "text-anchor": "start"}); });
  s.run = t => { const a = (w, f) => xW("sci2", w, f), a3 = (w, f) => xW("sci3", w, f), t0 = SC.adapt.t0, tWh = a("when", .3) - .1, tA = a("a", .8) - .1;   // "A water bear can't go far" (built 5 Dec: was "a#2", a hold of 11 s)
    const b3 = xSeg("basil3"), s3 = xSeg("sci3"), tD = s3 ? s3.t0 - .3 : 1e9;
    xVis(s.A, t < tWh); xVis(s.B, xIn(t, tWh, tA)); xVis(s.C, xIn(t, tA, tD)); xVis(s.D, t >= tD);
    popAt(s.p6, 810, 110, t, t0 + .2); op(s.p6, on(t, t0 + .2, tWh, .2));
    tf(s.wbA, `translate(520 620) scale(.7)`); s.wbA.walk(t * 4, 1); tf(s.tunA, `translate(1150 ${540 + 4 * Math.sin(t * 1.5)}) scale(.9)`); popAt(s.rA1, 500, 800, t, a("adaptations", .12)); popAt(s.rA2, 1150, 800, t, a("survive", .25));
    const W = [a("adapt", .6), a("move", .66), a("die", .72)]; s.arms.forEach((g, i) => { const k = Math.max(0, pop(t, W[i] - .1)); tf(g, `translate(${805 + g.d * 30} ${g.y}) scale(${k})`); });
    tf(s.dotB, `translate(${0} 0)`); op(s.dotB, 0);
    tf(s.wbC, `translate(420 ${700}) scale(.42)`); const kt = ramp(t, a("survives", .95) - .3, a("tun", .99) + .3); s.wbC.tuck(kt); s.wbC.walk(t * 6, (1 - kt) * .9);
    tf(s.dropC, `translate(1360 ${640 + 4 * Math.sin(t * 2)})`); set(s.gap, "stroke-dashoffset", -t * 20); popAt(s.far, 860, 600, t, a("far", .86)); op(s.far, t < a("survives", .95) - .2 ? 1 : 0); popAt(s.ok, 810, 160, t, a("survives", .95));
    xShow(s.bD, 520, 420, 200, "waving", t); tf(s.wbD, `translate(1020 400) scale(.3)`); s.wbD.walk(t * 4, .6); tf(s.tunD, `translate(1100 630) scale(.32)`);
    op(s.n1, ramp(t, a3("basil", .1), a3("basil", .1) + .3)); op(s.d1, ramp(t, a3("shade", .25), a3("shade", .25) + .3)); op(s.n2, ramp(t, a3("bear", .8), a3("bear", .8) + .3)); op(s.d2, ramp(t, a3("tun", .6), a3("tun", .6) + .3));
    op(s.tunD, ramp(t, a3("tun", .6), a3("tun", .6) + .3)); xCUrun(s.cu, "basil3", t, {x: 520, h: 640}); };
  return s; })();

/* ======================================================================================================================
   REAL LIFE IN SINGAPORE: a park after rain, moss on a rock and a tree root ("parks and gardens") -> on "So" the void-deck pillar's moss
   with the hand lens -> on "raintree" a raintree trunk with moss and small ferns -> on "A hand lens" inside the lens: a tiny green
   forest -> on "To" the school microscope and the slide's view: a water bear among moss leaves; the chip "Just look 👀 Leave the moss
   where it grows". In a Short (the "watch" line) the void-deck pillar's moss alone. */
S.sgMoss = (() => { const s = scene("sgMoss", "#a9def9", "#e4f9f5"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#b8d8e8"], [1, "#e4f9f5"]])); el("rect", {x: -700, y: 640, width: 3300, height: 1700, fill: "#80b918"}, s.A);
  seed = 22; for (let i = 0; i < 5; i++) { const tr = el("g", {transform: `translate(${-100 + i * 420} 650) scale(1.2)`}, s.A); el("rect", xA({x: -16, y: -260, width: 32, height: 260, fill: "#8a6548", "stroke-width": 4}), tr);
    [[0, -330, 120], [-80, -260, 80], [80, -265, 84]].forEach(([cx, cy, r]) => el("circle", xA({cx, cy, r, fill: i % 2 ? "#2d6a4f" : "#40916c", "stroke-width": 4}), tr)); }
  const rock = el("g", {transform: "translate(760 860)"}, s.A); el("path", xA({d: "M-420 40 Q-440 -200 -150 -240 Q150 -270 380 -150 Q470 -60 430 40 Z", fill: "#9c9c9c", "stroke-width": 8}), rock);
  tf(wCushion(rock, 600, 160, {sd: 3, n: 40}), "translate(0 -200)"); s.park = chip(s.A, "🌳 moss in parks and gardens", "#2a9d8f", {fs: 46});
  s.B = el("g", {}, st); s.vdB = wVoidDeck(s.B, {mx: 1395}); s.lensB = wLens(s.B, 110);
  s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#d8f3dc"], [1, "#95d5b2"]])); el("path", xA({d: "M380 -200 Q330 400 260 1200 H1360 Q1290 400 1240 -200 Z", fill: "#7f5f45", "stroke-width": 9}), s.C);
  for (let i = 0; i < 9; i++) el("path", {d: `M${420 + i * 95} -200 Q${400 + i * 95} 500 ${330 + i * 110} 1200`, stroke: "#5e4532", "stroke-width": 7, fill: "none"}, s.C);
  [[650, 300, 400], [980, 560, 360], [600, 820, 420]].forEach(([x, y, w], i) => tf(wCushion(s.C, w, 150, {sd: i + 5, n: 34}), `translate(${x} ${y})`));
  const fern = (x, y, r) => { const f = el("g", {transform: `translate(${x} ${y}) rotate(${r})`}, s.C); el("path", {d: "M0 0 Q-20 -120 30 -240", stroke: "#2d6a4f", "stroke-width": 8, fill: "none"}, f);
    for (let k = 1; k < 9; k++) [-1, 1].forEach(sd => el("ellipse", {cx: sd * 26 + k * 3, cy: -k * 27, rx: 28, ry: 10, fill: "#52b788", stroke: INK, "stroke-width": 3, transform: `rotate(${sd * 25} ${sd * 26} ${-k * 27})`}, f)); };
  fern(1180, 420, 20); fern(470, 640, -25); s.rt = chip(s.C, "🌳 a raintree trunk", "#7f5539", {fs: 46});
  s.D = el("g", {}, st); xBg(s.D, "#1b2a1f"); const ld = el("g", {transform: "translate(810 470)"}, s.D); const dc = xClip(ld, ["circle", {r: 400}]); xBg(dc, xGrad([[0, "#d8f3dc"], [1, "#74c69d"]]));
  seed = 33; s.mD = []; for (let i = 0; i < 10; i++) { const m = wMoss(dc, 380 + rnd() * 300, {leaf: 64, n: 9, bend: (rnd() - .5) * .4, col: i % 2 ? "#52b788" : "#40916c"}); tf(m, `translate(${-450 + i * 100} 430)`); s.mD.push(m); }
  tf(wDrop(dc, 50), "translate(140 -150)"); el("circle", {r: 400, fill: "none", stroke: INK, "stroke-width": 40}, ld); el("circle", {r: 400, fill: "none", stroke: "#adb5bd", "stroke-width": 20}, ld);
  s.forest = chip(s.D, "a tiny green forest", "#2d6a4f", {fs: 46});
  s.E = el("g", {}, st); xBg(s.E, xGrad([[0, "#e0fbfc"], [1, "#a8dadc"]])); el("rect", {x: -700, y: 760, width: 3300, height: 1600, fill: "#b08968"}, s.E);
  s.scope = wScope(s.E); const vw = el("g", {transform: "translate(1180 420)"}, s.E); el("circle", {r: 300, fill: "#111"}, vw); const vc = xClip(vw, ["circle", {r: 280}]);
  xBg(vc, "#f1f7e8"); seed = 44; for (let i = 0; i < 5; i++) tf(wMoss(vc, 300, {leaf: 80, n: 6, col: "#95d5b2"}), `translate(${-300 + i * 150} 300) rotate(${(rnd() - .5) * 40})`);
  s.wbE = wBear(vc, {sd: 8}); el("circle", {r: 286, fill: "none", stroke: INK, "stroke-width": 14}, vw); s.lk = chip(s.E, "Just look 👀  Leave the moss where it grows", "#3a0ca3", {fs: 42});
  s.run = t => { const a = (w, f) => xW("sg", w, f), has = !!xSeg("sg"), t0 = SC.sgMoss.t0, tSo = a("so", .25) - .1, tR = a("raintree", .55) - .1, tH = a("hand", .66) - .1, tTo = a("to#2", .82) - .1;
    if (!has) { xVis(s.A, 0); xVis(s.B, 1); xVis(s.C, 0); xVis(s.D, 0); xVis(s.E, 0); }
    else { xVis(s.A, t < tSo); xVis(s.B, xIn(t, tSo, tR)); xVis(s.C, xIn(t, tR, tH)); xVis(s.D, xIn(t, tH, tTo)); xVis(s.E, t >= tTo); }
    popAt(s.park, 810, 150, t, a("parks", .2)); s.vdB.runDrips(t); tf(s.lensB, `translate(${1460 + 60 * Math.sin(t * .9)} ${760 + 30 * Math.sin(t * 1.3)})`);
    popAt(s.rt, 810, 120, t, tR + .2); s.mD.forEach((m, i) => tf(m, `translate(${-450 + i * 100} 430) rotate(${1.5 * Math.sin(t * .8 + i)})`)); popAt(s.forest, 810, 860, t, a("forest", .7));
    tf(s.scope, "translate(470 760) scale(1.2)"); tf(s.wbE, `translate(${-80 + 40 * Math.sin(t * .6)} 120) scale(.55)`); s.wbE.walk(t * 5, 1); popAt(s.lk, 810, 850, t, a("microscope", .95) - .3); };
  return s; })();

/* ======================================================================================================================
   TRY THIS: the card BEFORE: draw a few wrinkly raisins (pencil) -> on "Put" a cup of water, the raisins drop in (PLOP!), night falls ->
   on "then" the card AFTER (next morning): plump raisins -> on "A" (a raisin is a dried grape) a grape, then a raisin, then a plump raisin
   -> on "But" two label rows: "raisin" / "not alive" and "water bear" / "alive" (one kind of label per row). */
S.try = (() => { const s = scene("try", "#ffe5d9", "#ffcad4"), st = xWhole(s);
  const kitchen = p => { xBg(p, xGrad([[0, "#fff1e6"], [1, "#fde2e4"]])); for (let i = 0; i < 10; i++) for (let j = 0; j < 4; j++) el("rect", {x: -150 + i * 200, y: -260 + j * 130, width: 196, height: 126, fill: "#fff", stroke: "#e9d8d0", "stroke-width": 3}, p);
    el("rect", {x: -700, y: 260, width: 3300, height: 2200, fill: "#d4a373"}, p); };
  const card = (p, head, col) => { const g = el("g", {}, p); el("rect", xA({x: -520, y: -330, width: 1040, height: 660, rx: 16, fill: "#fffdf6", "stroke-width": 8, transform: "rotate(-1.5)"}), g);
    xT(g, 0, -240, head, 60, col, {class: ""}); return g; };
  s.A = el("g", {}, st); kitchen(s.A); s.cardA = card(s.A, "BEFORE", "#e63946"); tf(s.cardA, "translate(780 480)"); s.rA = [0, 1, 2, 3].map(i => wRaisin(s.cardA, 70, i + 1));
  s.pen = el("g", {}, s.A); el("rect", xA({x: -24, y: -330, width: 48, height: 280, fill: "#ffd60a", "stroke-width": 5}), s.pen); el("path", xA({d: "M-24 -50 L0 0 L24 -50 Z", fill: "#f4d58d", "stroke-width": 5}), s.pen);
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#1b263b"], [1, "#415a77"]])); el("rect", {x: -700, y: 700, width: 3300, height: 1700, fill: "#8d6b4f"}, s.B);
  s.cup = wCup(s.B); s.rB = [0, 1, 2].map(i => wRaisin(s.cup.in, 34, i + 5)); s.moon = el("g", {}, s.B); el("circle", {r: 70, fill: "#fff3c4", stroke: INK, "stroke-width": 5}, s.moon); s.plop = xWord(s.B, "PLOP!", "#ffd60a", 100);
  s.night = chip(s.B, "🌙 overnight", "#3a0ca3", {fs: 46});
  s.C = el("g", {}, st); kitchen(s.C); s.cardC = card(s.C, "AFTER (next morning)", "#06a77d"); tf(s.cardC, "translate(780 480) rotate(1)"); s.rC = [0, 1, 2, 3].map(i => wRaisin(s.cardC, 70, i + 1));
  s.D = el("g", {}, st); xBg(s.D, xGrad([[0, "#f3d5f7"], [1, "#e0aaff"]])); s.grD = wGrape(s.D, 120); s.raD = wRaisin(s.D, 110, 9); s.raD2 = wRaisin(s.D, 110, 9);
  s.arD = [0, 1].map(() => { const g = el("g", {}, s.D); el("path", {d: "M-50 0 H30", stroke: INK, "stroke-width": 26, "stroke-linecap": "round"}, g); el("path", {d: "M-50 0 H30", stroke: "#ffd60a", "stroke-width": 14, "stroke-linecap": "round"}, g); el("path", xA({d: "M24 -30 L60 0 L24 30 Z", fill: "#ffd60a", "stroke-width": 5}), g); return g; });
  s.lD = [["grape", 350], ["raisin", 810], ["+ water", 1270]].map(([l, x]) => xT(s.D, x, 720, l, 54, "#3c096c", {class: ""}));
  s.E = el("g", {}, st); xBg(s.E, xGrad([[0, "#caffbf"], [1, "#9bf6ff"]])); s.raE = wRaisin(s.E, 110, 9); s.raE.plump(1); s.wbE = wBear(s.E, {sd: 3});
  s.r1 = xRows(s.E, "raisin", "not alive", INK, "#6c757d"); s.r2 = xRows(s.E, "water bear", "alive", INK, "#06a77d");
  s.head = chip(st, "🔍 TRY THIS AT HOME", "#e63946", {fs: 44});
  s.run = t => { const a = (w, f) => xW("try", w, f), t0 = SC.try.t0, tP = a("put", .25) - .1, tTh = a("then", .4) - .1, tA = a("a#3", .58) - .1, tB = a("but", .8) - .1;
    xVis(s.A, t < tP); xVis(s.B, xIn(t, tP, tTh)); xVis(s.C, xIn(t, tTh, tA)); xVis(s.D, xIn(t, tA, tB)); xVis(s.E, t >= tB);
    const td = a("draw", .12); s.rA.forEach((r, i) => { const k = Math.max(0, pop(t, td + .2 + i * .25)); tf(r, `translate(${-300 + i * 200} ${40 + (i % 2) * 40}) rotate(${i * 30}) scale(${k})`); r.plump(0); });
    const pi = Math.min(3, Math.floor(clamp((t - td) / 1.2) * 4)); tf(s.pen, `translate(${780 - 300 + pi * 200 + 30 * Math.sin(t * 9)} ${470 + 20 * Math.cos(t * 9)}) rotate(25)`);
    tf(s.cup, "translate(810 640) scale(1.3)"); s.rB.forEach((r, i) => { const q = clamp((t - tP - .3 - i * .2) / .5); tf(r, `translate(${-60 + i * 60} ${lerp(-420, -10 - (i % 2) * 20, q * q)})`); r.plump(ramp(t, a("overnight", .33), tTh)); op(r, q > 0 ? 1 : 0); });
    xWordRun(s.plop, 1200, 420, t, tP + .8, 1.1); const kn = ramp(t, a("overnight", .33) - .3, a("overnight", .33) + .6); tf(s.moon, `translate(${lerp(1500, 1250, kn)} ${lerp(320, 160, kn)})`); popAt(s.night, 810, 120, t, a("overnight", .33));
    s.rC.forEach((r, i) => { tf(r, `translate(${-300 + i * 200} ${40 + (i % 2) * 40}) rotate(${i * 30})`); r.plump(1); });
    const tg = a("grape", .64), tw = a("water#2", .74); tf(s.grD, "translate(350 470)"); tf(s.raD, "translate(810 470)"); tf(s.raD2, "translate(1270 470)"); s.raD.plump(0); s.raD2.plump(ramp(t, tw, tw + .8));
    op(s.grD, ramp(t, tg - .2, tg)); op(s.raD, ramp(t, a("raisin", .6) - .2, a("raisin", .6))); op(s.raD2, ramp(t, tw - .3, tw)); s.arD.forEach((g, i) => { tf(g, `translate(${580 + i * 460} 470)`); op(g, ramp(t, [tg, tw][i], [tg, tw][i] + .3)); });
    s.lD.forEach((l, i) => op(l, ramp(t, [tg, a("raisin", .6), tw][i], [tg, a("raisin", .6), tw][i] + .3)));
    tf(s.raE, "translate(500 420)"); tf(s.wbE, "translate(1120 520) scale(.62)"); s.wbE.walk(t * 4, .8); popAt(s.r1, 500, 760, t, a("raisin#4", .85)); popAt(s.r2, 1120, 760, t, a("water#3", .97) - .2);
    popAt(s.head, 810, 70, t, t0 - .2); op(s.head, on(t, t0 - .2, tP, .2)); };
  return s; })();

/* ======================================================================================================================
   THINK ABOUT IT: a tun on dry moss, a calendar of years flipping -> on "Why" the question and a big "?" -> "Answer next time!". */
S.think = (() => { const s = scene("think", "#3a0ca3", "#7209b7"), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#3a0ca3"], [1, "#7209b7"]])); s.cuA = wCushion(s.A, 900, 300, {sd: 17, n: 46}); tf(s.cuA, "translate(600 900)"); s.cuA.dry(.9);
  s.tunA = wTun(s.A, {alone: true}); s.yrs = [0, 1, 2, 3].map(i => wCal(s.A, "YEAR", String(i + 1), 200));
  s.title = xT(st, 810, 110, "🤔 Think about it!", 80, "#ffe14d");
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#f72585"], [1, "#7209b7"]])); s.tunB = wTun(s.B, {alone: true}); s.q = xT(s.B, 1250, 560, "?", 320, "#ffd60a"); s.inf = el("g", {}, s.B); xT(s.inf, 0, 0, "forever?", 90, "#fff");
  s.c = chip(st, "Why can't a water bear stay a tun forever?", "#e63946", {fs: 40}); s.ans = chip(st, "Answer next time!", "#f72585", {fs: 46});
  s.run = t => { const a = (w, f) => xW("think", w, f), t0 = SC.think.t0, tWy = a("why", .45) - .1;
    xVis(s.A, t < tWy); xVis(s.B, t >= tWy);
    tf(s.tunA, `translate(600 ${640 + 4 * Math.sin(t * 1.4)}) scale(1.1)`); s.yrs.forEach((c, i) => { const k = t > a("years", .3) - .3 + i * .35; tf(c, `translate(${980 + (i % 2) * 230} ${300 + Math.floor(i / 2) * 230}) scale(${k ? 1 : 0})`); });
    tf(s.title, `translate(810 110) scale(${Math.max(0, pop(t, t0 - .2))}) translate(-810 -110)`); op(s.title, t < tWy ? 1 : 0);
    tf(s.tunB, `translate(620 ${560 + 6 * Math.sin(t * 1.4)}) scale(1.4)`); tf(s.q, `translate(1250 560) scale(${Math.max(0, pop(t, tWy + .2)) * (1 + .06 * Math.sin(t * 5))}) translate(-1250 -560)`); popAt(s.inf, 620, 300, t, a("forever", .7));
    popAt(s.c, 810, 130, t, tWy + .3); popAt(s.ans, 810, 840, t, a("next", .9) - .1); };
  return s; })();

/* ======================================================================================================================
   CLOSE: "So remember!" at the void deck's moss -> on "When" row 1 (a water bear dries into a tun) -> on "waits" row 2 (rain wakes it up)
   -> on "And" row 3 (a tun under a UV cover, Mars: 1,000+ years?) -> on "From" back at the void deck, the camera rises from the moss up
   past the HDB block to a small red Mars in the evening sky -> on "Next" the tease. */
S.close = (() => { const s = scene("close", "#9fb4c7", "#eef3f5"), st = xWhole(s), CL = CFG.close || {rows: []};
  s.A = el("g", {}, st); s.vdA = wVoidDeck(s.A, {mx: 1395}); s.rem = chip(s.A, "🧠 So remember!", "#3a0ca3", {fs: 70});
  const BG = [["#2d6a4f", "#1b4332"], ["#3a86ff", "#1d3557"], ["#e63946", "#6a040f"]];
  s.sh = CL.rows.map(([e, lab, w, f, col], i) => { const g = el("g", {}, st); xBg(g, xGrad([[0, BG[i][0]], [1, BG[i][1]]]));
    el("rect", xA({x: 230, y: 250, width: 1160, height: 580, rx: 50, fill: "#fffaf0", "stroke-width": 9}), g); g.c = chip(g, e + "  " + lab, col, {fs: 46}); return g; });
  if (s.sh[0]) { s.w0 = wBear(s.sh[0], {sd: 2}); s.t0g = wTun(s.sh[0], {alone: true}); }
  if (s.sh[1]) { s.t1g = wBear(s.sh[1], {sd: 3}); s.drops = [0, 1, 2, 3, 4].map(() => wRain(s.sh[1], 22)); }
  if (s.sh[2]) { s.m2 = wMars(s.sh[2], 150); s.cov = el("g", {}, s.sh[2]); el("path", xA({d: "M-200 60 Q-200 -110 0 -120 Q200 -110 200 60 Z", fill: "#8d6e63", "stroke-width": 8}), s.cov); tf(wTun(s.cov, {alone: true}), "translate(0 40) scale(.45)");
    s.y2 = chip(s.sh[2], "1,000+ years?", "#f72585", {fs: 50}); }
  s.G = el("g", {}, st); s.cam = el("g", {}, s.G); xBg(s.cam, xGrad([[0, "#1d1b4f"], [.35, "#5a3e8a"], [.6, "#c76b8f"], [1, "#f6b17a"]]));
  seed = 6; for (let i = 0; i < 50; i++) el("circle", {cx: -150 + rnd() * 1920, cy: -1500 + rnd() * 900, r: 1.5 + rnd() * 2.5, fill: "#fff", opacity: .3 + rnd() * .5}, s.cam);
  s.marsG = wMars(s.cam, 44); tf(s.marsG, "translate(1180 -1180)"); s.lbM = xT(s.cam, 1180, -1080, "Mars", 40, "#fff");
  const bl = el("g", {transform: "translate(810 840) scale(1.05)"}, s.cam); q9Block(bl, {fl: 12, un: 9, col: "#2a9d8f", num: "207"});
  el("rect", {x: -700, y: 840, width: 3300, height: 1600, fill: "#cdc6b6"}, s.cam); s.cushG = wCushion(s.cam, 260, 110, {sd: 11}); tf(s.cushG, "translate(810 840)");
  s.wow = xT(s.G, 810, 820, "From your void deck wall, all the way to Mars!", 52, "#fff");
  s.tease = chip(st, CL.tease || "🌏 Next time: more science from your world!", "#3a0ca3", {fs: 42});
  s.run = t => { const a = (w, f) => xW("close", w, f), t0 = SC.close.t0, T = [a("when", .05), a("waits", .27), a("and#2", .36)].map(x => x - .1), tFr = a("from", .7) - .1, tN = a("next", .87) - .1;
    xVis(s.A, t < T[0] || t >= tN); s.sh.forEach((g, i) => { xVis(g, xIn(t, T[i], i < 2 ? T[i + 1] : tFr)); popAt(g.c, 810, 160, t, T[i] + .1); }); xVis(s.G, xIn(t, tFr, tN));
    s.vdA.runDrips(t); popAt(s.rem, 810, 420, t, t0 + .1); op(s.rem, t < T[0] ? 1 : 0);
    if (s.w0) { const k = ramp(t, a("curls", .15), a("tun", .2) + .3); tf(s.w0, "translate(810 700) scale(.8)"); s.w0.tuck(k); s.w0.walk(t * 4, 1 - k); op(s.t0g, 0); }
    if (s.t1g) { const k = ramp(t, a("rain", .3), a("rain", .3) + 1.2); tf(s.t1g, "translate(810 700) scale(.8)"); s.t1g.tuck(1 - k); s.t1g.walk(t * 5, k);
      s.drops.forEach((d, i) => { const q = ((t * .9 + i * .21) % 1); tf(d, `translate(${420 + i * 190} ${300 + q * 420})`); op(d, q < .9 ? 1 : 0); }); }
    if (s.m2) { tf(s.m2, "translate(1110 520)"); tf(s.cov, `translate(520 ${700})`); popAt(s.y2, 810, 790, t, a("thousand", .5)); }
    const u = ease(ramp(t, tFr + .2, tFr + 3.2)); tf(s.cam, `translate(0 ${u * 1550})`); tf(s.marsG, `translate(1180 -1180) scale(${1 + .3 * u})`); popAt(s.wow, 810, 820, t, a("mars#2", .82) - .3);
    popAt(s.tease, 810, 850, t, tN + .1); };
  return s; })();

/* the welcome board: a cut to a closer framing on "Second" and back to the wide one on "third" (house rule: no picture holds over 10 s) */
(function () { const W0 = S.welcome.run; S.welcome.run = t => { W0(t); const c2 = cue("welcome", "second", .55) - .1, c3 = cue("welcome", "third", .8) - .1;
  if (xIn(t, c2, c3)) { const b = S.welcome.board; tf(b, b.getAttribute("transform") + " translate(0 12) scale(1.18)"); } }; })();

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
