/* ep26/mw26.js: TheOneApp, Explored EP27 "Dengue" v2 (18 Dec 2026): the Socratic layer on the BE THE MOSQUITO journey (ep26/pov.js).
   The three buddies ride along in their own water-blue bubbles in every journey shot (the one speaking swells and glows; they react), and
   the beats they work out for themselves: Pip's row of eggs just above the water, Heart's "?", Basil's idea (the eggs wait for water) and
   its tick, Momo's breathing tube, the calendar Pip reads, Basil's four stages, NEA's card (the male at the flower, the female's need),
   Momo's idea ticked on the carbon-dioxide trail and Pip's "more than 9 m", Momo's breath, smell, warmth. Load after ep26/pov.js.
   Small tools as ep25/mw25.js (copied in; nG is kit26.js's). Rule 3: no bite, no blood shown, the mosquito small and never landing. */

/* ---------- small tools (copied from ep25/mw25.js) ---------- */
const mwR = s => { let x = s % 2147483647 || 1; return () => (x = (x * 16807) % 2147483647) / 2147483647; };
const mwN = (t, s = 0) => .5 * Math.sin(t * 1.13 + s * 7.1) + .3 * Math.sin(t * 2.31 + s * 3.7) + .2 * Math.sin(t * 3.97 + s * 1.3);
const mT0 = id => { const s = xSeg(id); return s ? s.t0 : 1e9; };
const mT1 = id => { const s = xSeg(id); return s ? s.t1 : 1e9; };
const mA = (id, w, f = .5) => xW(id, w, f);
const f1 = v => (+v).toFixed(1);
/* a label that pops in, then keeps floating; and the same, gone at b */
function mwPop(e, x, y, t, a, s = 1) { const k = Math.max(0, pop(t, a)); tf(e, `translate(${f1(x + 4 * Math.sin(t * 1.1 + x))} ${f1(y + 7 * Math.sin(t * 1.6 + y))}) rotate(${(1.2 * Math.sin(t * .9 + x)).toFixed(2)}) scale(${(s * k).toFixed(3)})`); op(e, ramp(t, a - .05, a + .1)); }
function mwPopB(e, x, y, t, a, b, s = 1) { mwPop(e, x, y, t, a, s); if (t > b - .25) op(e, 1 - ramp(t, b - .25, b)); }
/* is this buddy speaking (0..1, eased in just before the line and out just after) */
function mwSpk(who, t) { let k = 0; for (const id in (window.MOUTH || {})) { if (MOUTH[id].who !== who) continue; const s = xSeg(id); if (!s) continue;
    k = Math.max(k, ramp(t, s.t0 - .4, s.t0 + .05) * (1 - ramp(t, s.t1 + .15, s.t1 + .7))); } return k; }
/* a 4-point glint that twinkles */
function mwGlint(p, r = 34) { const g = nG(p); el("path", {d: `M0 ${-r} Q${r * .12} ${-r * .12} ${r} 0 Q${r * .12} ${r * .12} 0 ${r} Q${-r * .12} ${r * .12} ${-r} 0 Q${-r * .12} ${-r * .12} 0 ${-r} Z`, fill: "#fff"}, g);
  el("circle", {r: r * .28, fill: "#fffbe6"}, g); return g; }
const mwGlintRun = (g, x, y, t, ph = 0, k = 1) => { const w = .5 + .5 * Math.sin(t * 2.3 + ph); tf(g, `translate(${f1(x)} ${f1(y)}) rotate(${f1(t * 25 + ph * 40)}) scale(${(k * (.35 + .75 * w * w)).toFixed(3)})`); op(g, k * (.5 + .5 * w)); };
/* a word of several lines (a line can be cut differently in a Short): the first of the ids that has the word; else a fraction of the first that exists */
const mAs = (ids, w, f = .5) => { for (const i of ids) { const c = TL.cues[i]; if (c && c[w] !== undefined) return c[w]; } for (const i of ids) { const s = xSeg(i); if (s) return s.t0 + (s.t1 - s.t0) * f; } return 1e9; };
const mJ = (a, b) => xSeg(a) ? a : b;                 // the episode's line id, or the Short's cut of it
const mHasW = (id, w) => !!(TL.cues[id] && TL.cues[id][w] !== undefined);
const mWrap = (v, m) => ((v % m) + m) % m;
const mOut = k => 1 - Math.pow(1 - clamp(k), 3);
let MWD = null;
function mwDefs() { if (MWD) return MWD; const R = {cx: .5, cy: .5, r: .5};
  MWD = {glass: xGrad([[0, "#ffffff", 0], [.62, "#e0f7ff", .04], [.86, "#a5e3ff", .3], [.96, "#ffffff", .62], [1, "#ffffff", .88]], "radialGradient", R),
    tint: xGrad([[0, "#bde0fe", .34], [1, "#4cc9f0", .5]], "radialGradient", R),
    halo: xGrad([[0, "#e0fbff", 0], [.55, "#bdf3ff", .45], [.78, "#7fd4ff", .2], [1, "#7fd4ff", 0]], "radialGradient", R),
    bok: xGrad([[0, "#ffffff", .5], [.55, "#e0fbff", .22], [1, "#e0fbff", 0]], "radialGradient", R)};
  return MWD; }

/* ---------- a buddy in their own water-blue bubble (local: centre 0,0, radius R). g.run(t, x, y, o): o.k, o.op, o.tilt, o.pose, o.flip ---------- */
function mzDrop(p, who, R = 80) { const g = nG(p), D = mwDefs(); g.who = who; g.R = R;
  g.gl = el("circle", {r: R * 1.5, fill: D.halo}, g);
  g.bub = nG(g); g.inner = xClip(g.bub, ["circle", {r: R - 2}]); el("circle", {r: R, fill: "#eefaff"}, g.inner); el("circle", {r: R, fill: D.tint}, g.inner);
  g.bud = xBud(g.inner, who, false);
  el("circle", {r: R, fill: D.glass}, g.bub);
  el("circle", {r: R, fill: "none", stroke: "#ffffff", "stroke-width": Math.max(3, R * .04), opacity: .9}, g.bub);
  el("circle", {r: R + 3, fill: "none", stroke: "#0077b6", "stroke-width": 3.5, opacity: .55}, g.bub);
  el("ellipse", {cx: -R * .4, cy: -R * .52, rx: R * .28, ry: R * .11, fill: "#fff", opacity: .85, transform: `rotate(-38 ${-R * .4} ${-R * .52})`}, g.bub);
  el("circle", {cx: R * .52, cy: R * .5, r: R * .055, fill: "#fff", opacity: .7}, g.bub);
  g.glint = mwGlint(g.bub, R * .26);
  g.run = (t, x, y, o = {}) => { const sp = mwSpk(who, t), k = (o.k || 1) * (1 + .14 * sp), ph = who.length * 1.7;
    tf(g, `translate(${f1(x + 4 * Math.sin(t * 1.7 + ph))} ${f1(y + 7 * Math.sin(t * 1.3 + ph * 2))}) rotate(${f1(o.tilt || 0)}) scale(${k.toFixed(4)})`); op(g, o.op === undefined ? 1 : o.op);
    const w = .025, sx = 1 + w * Math.sin(t * 4.6 + ph), sy = 1 - w * Math.sin(t * 4.6 + ph); tf(g.bub, `scale(${sx.toFixed(4)} ${sy.toFixed(4)})`);
    tf(g.gl, `scale(${(1 + .08 * Math.sin(t * 3.1 + ph) + .35 * sp).toFixed(3)})`);
    xShow(g.bud, 0, R * .74, R * 1.32, o.pose || "sit", t, o.flip === undefined ? {} : {flip: o.flip}); mwGlintRun(g.glint, -R * .42, -R * .55, t, ph, 1); };
  return g; }
/* how each buddy reacts (a pose for a moment after a word; else "sit", which gestures with the words) */
let MZP = null;
function mzPose(who, t) { if (!MZP) { MZP = [];
    const add = (seg, w, bud, pose, d = 2) => { if (!xSeg(seg)) return; const c = TL.cues[seg], a = w ? (c && c[w] !== undefined ? c[w] : null) : xSeg(seg).t0; if (a !== null) MZP.push([bud, a - .1, a + d, pose]); };
    add("j1p", "more", "pip", "pointing", 2.2); add("j1q", "waiting", "momo", "thinking", 2.5); add("j1b", "maybe", "basil", "thinking", 2.4); add("j1b", "water", "pip", "thinking", 2);
    add("j2b", "hatch", "momo", "surprised", 1.8); add("j2b", "right", "basil", "cheer", 2.4); add("j3", "surface", "basil", "thinking", 2);
    add("j3m", "tail", "momo", "pointing", 2.2); add("j3m", "air", "pip", "surprised", 1.8); add("j4p", "four", "pip", "pointing", 1.6); add("j4p", "changed", "momo", "surprised", 1.8);
    add("j5", "eating", "basil", "thinking", 2); add("j7m", "standing", "momo", "pointing", 1.8); add("j7m", "flies", "basil", "cheer", 1.6); add("j7b", "four", "basil", "cheer", 2); add("j7p", "two", "pip", "pointing", 1.6);
    add("j8", "flower", "basil", "thinking", 1.6); add("j8a", "past", "momo", "surprised", 1.6); add("j8r", "need", "pip", "thinking", 1.6); add("j8s", "past", "basil", "surprised", 1.6); add("j8p", "female", "momo", "surprised", 1.8); add("j8p", "blood", "basil", "worried", 2.2); add("j8b", "me", "basil", "worried", 2);
    add("j10m", "right", "momo", "cheer", 2.4); add("j10m", "follow", "basil", "pointing", 1.8); add("j10ms", "follow", "momo", "pointing", 1.8); add("j10p", "nine", "basil", "surprised", 1.8);
    add("j12b", "smell", "momo", "surprised", 1.6); add("j12b", "warmth", "pip", "thinking", 1.6); add("j12m", "finds", "pip", "cheer", 2); add("j12m", "finds", "basil", "cheer", 2); add("j12ms", "warmth", "pip", "cheer", 1.8); }
  for (const q of MZP) if (q[0] === who && t >= q[1] && t <= q[2]) return q[3]; return "sit"; }
/* the three riding along; positions are in the stage's own units (a Short: below the scene, inside the safe area) */
function mzRow(p, R = 80) { const g = nG(p); g.B = {pip: mzDrop(g, "pip", R), momo: mzDrop(g, "momo", R), basil: mzDrop(g, "basil", R)};
  g.run = (t, o = {}) => { const X = o.x || (SHORT ? [255, 545, 835] : [160, 355, 550]), Y = o.y || (SHORT ? 840 : 820), V = o.v;
    ["pip", "momo", "basil"].forEach((w, i) => g.B[w].run(t, X[i] + 6 * Math.sin(t * .7 + i * 2), (V ? V[i] : Y) + 10 * Math.sin(t * 1.1 + i * 1.9), {tilt: 3 * Math.sin(t * .8 + i) + (o.jolt || 0) * 9 * Math.sin(t * 9 + i * 2), op: o.op, pose: mzPose(w, t)})); };
  return g; }
/* a floating two-line note (a white card) and a tick / cross (as ep25/mw25.js suNote, suMark) */
function mzNote(p, L, col = INK, fs = 44) { const g = nG(p), w = Math.max(...L.map((s, i) => s.length * (i ? fs * .8 : fs))) * .56 + 80, h = fs * 1.05 + (L.length - 1) * fs * .98 + 56;
  el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: 26, fill: "#fff", "stroke-width": 6, filter: "url(#sh)"}), g);
  L.forEach((s, i) => xT(g, 0, -h / 2 + 28 + fs * .85 + i * fs * .98, s, i ? fs * .8 : fs, i ? "#495057" : col, {class: ""})); g.w = w; g.h = h; return g; }
const mzMark = (p, good, r = 44) => good ? xTick(p, r) : xCross(p, r);
/* in a Short a journey scene is scaled into the middle band: put a card in the free band above it (stage units), else at (x, y) */
const mzXY = (x, y, sx = 540, sy = -210) => SHORT ? [sx, sy] : [x, y];
/* a word's time in one line, or never */
const mzC = (seg, w, d = 1e9) => TL.cues[seg] && TL.cues[seg][w] !== undefined ? TL.cues[seg][w] : d;
/* a card that pops in at a and floats; gone at b */
const mzShow = (e, x, y, t, a, b, s = 1) => { if (t < a - .1 || t > b + .35) { op(e, 0); return; } mwPop(e, x, y, t, a, s); op(e, ramp(t, a - .05, a + .12) * (1 - ramp(t, b, b + .3))); };

/* ======================================================================================================================
   The buddies' bubbles in each journey shot, and the new beats */
(function () {
  const ROW = {povEgg: {}, povSplash: {jolt: 1}, povHatch: {}, povPupa: {}, povEmerge: {x: [120, 120, 120], v: [400, 585, 770]}, povNeed: {}, povHunt: {}, povClose: {}};
  for (const n in ROW) { const s = S[n]; if (!s) continue; const r0 = s.run, row = mzRow(nG(s.stage), SHORT ? 92 : 80), o = SHORT ? {jolt: ROW[n].jolt} : ROW[n]; s.mzRow = row;   /* kept on the scene: thumb_hide26.js hides it */
    s.run = t => { r0(t); row.run(t, o); }; }
})();

/* povEgg (j1 to j1b): Pip spots the row of eggs; Heart's "?" (why aren't they hatching?); Basil's idea: they wait for the water */
(function () { const s = S.povEgg; if (!s || !xSeg("j1p")) return; const r0 = s.run, ov = nG(s.stage);
  s.ants = el("rect", {x: -330, y: 555, width: 2290, height: 150, rx: 75, fill: "none", stroke: "#fff", "stroke-width": 9, "stroke-dasharray": "30 20", opacity: 0}, s.cam);
  s.q = nG(ov); eQ(s.q, 200); s.idea = mzNote(ov, ["💡 Basil's idea:", "the eggs wait for the water?"], "#e85d04", 50);
  s.run = t => { r0(t); const tr = mzC("j1p", "row"), t1 = SC.povEgg.t1; op(s.ants, .85 * ramp(t, tr - .1, tr + .3) * (1 - ramp(t, mT0("j1q") + .4, mT0("j1q") + .9))); set(s.ants, "stroke-dashoffset", f1(-t * 60));
    const tq = mzC("j1q", "waiting", mT0("j1q") + .6); if (t > tq - .2 && t < mT0("j1b") + .6) { eQRun(s.q, 1180, 330, t, tq); op(s.q, 1 - ramp(t, mT0("j1b"), mT0("j1b") + .5)); } else op(s.q, 0);
    mzShow(s.idea, 700, 250, t, mzC("j1b", "maybe", mT0("j1b") + .5) - .1, t1 + .5); };
})();

/* povHatch (j2b to j3m): Basil's idea ticked; Momo's close-up of the breathing tube at the surface */
(function () { const s = S.povHatch; if (!s || !xSeg("j2b")) return; const r0 = s.run, ov = nG(s.stage);
  s.ok = mzNote(ov, ["💡 Basil's idea ✓", "the water made them hatch!"], "#2a9d8f", 50); s.okT = xTick(s.ok, 38); tf(s.okT, `translate(${s.ok.w / 2 - 10} ${-s.ok.h / 2 + 6})`);
  // the close-up: a larva hanging just under the surface, its tail tube through the surface film, little rings where it breaks through
  const I = nG(ov); s.tube = I; const c = xClip(I, ["circle", {r: 230}]);
  el("rect", {x: -260, y: -260, width: 520, height: 140, fill: "#e9f9ff"}, c); el("rect", {x: -260, y: -120, width: 520, height: 400, fill: "#5fb8d6"}, c);
  el("rect", {x: -260, y: -120, width: 520, height: 70, fill: "#ffffff", opacity: .25}, c);
  s.tsurf = el("path", {fill: "none", stroke: "#fff", "stroke-width": 9}, c); s.rings = [0, 1, 2].map(i => el("ellipse", {cx: 80, cy: -120, rx: 10, ry: 4, fill: "none", stroke: "#fff", "stroke-width": 4}, c));
  s.lv = nG(c); s.seg = []; for (let i = 0; i < 9; i++) s.seg.push(el("ellipse", {rx: i === 0 ? 30 : 23 - i * .8, ry: i === 0 ? 26 : 19 - i * .7, fill: i === 0 ? "#6b4a2e" : "#b89068", stroke: INK, "stroke-width": 5}, s.lv));
  s.sip = el("path", {fill: "none", stroke: INK, "stroke-width": 16, "stroke-linecap": "round"}, s.lv); s.sip2 = el("path", {fill: "none", stroke: "#8a6a4a", "stroke-width": 8, "stroke-linecap": "round"}, s.lv);
  s.lv.appendChild(s.seg[8]); s.air = nG(c); [0, 1, 2].forEach(i => el("path", {d: "M0 -14 L0 14 M-9 4 L0 14 L9 4", fill: "none", stroke: "#0077b6", "stroke-width": 5, "stroke-linecap": "round"}, nG(s.air)));
  el("circle", xA({r: 230, fill: "none", "stroke-width": 9}), I); s.tl = g19Label(I, "breathing tube", "#0077b6", 40); tf(s.tl, "translate(0 290)");
  s.run = t => { r0(t); const t1 = SC.povHatch.t1, tr = mzC("j2b", "right", mT0("j2b") + 1.5); mzShow(s.ok, 1240, 250, t, tr - .1, mT0("j3") + 1.2);
    const ta = mzC("j3m", "tail", mT0("j3m") + .3) - .3; if (t < ta - .2) { op(I, 0); return; } popAt(I, 1330, 455, t, ta, .95);
    let d = ""; for (let x = -260; x <= 260; x += 20) d += (x === -260 ? "M" : "L") + x + " " + f1(-120 + 4 * Math.sin(x / 30 + t * 3)); set(s.tsurf, "d", d);
    // body: head at the lower left, the tail up near the surface; it sways
    const P = []; for (let i = 0; i < 9; i++) { const u = i / 8, w = 10 * Math.sin(t * 5 - u * 4) * (1 - u); P.push([-120 + 190 * u + w, 150 - 230 * u + w * .3]); }
    s.seg.forEach((e, i) => { set(e, "cx", f1(P[i][0])); set(e, "cy", f1(P[i][1])); });
    const T = P[8], sp = `M${f1(T[0])} ${f1(T[1])} Q${f1(T[0] + 30)} ${f1(T[1] - 40)} 80 -112`; set(s.sip, "d", sp); set(s.sip2, "d", sp);
    s.rings.forEach((e, i) => { const k = ((t * .8 + i / 3) % 1); set(e, "rx", f1(12 + 70 * k)); set(e, "ry", f1(4 + 16 * k)); op(e, .9 * (1 - k)); });
    const tA = mzC("j3m", "air", mT0("j3m") + 2.5) - .3; [...s.air.childNodes].forEach((e, i) => { const k = ((t * .9 + i / 3) % 1); tf(e, `translate(${f1(80 - 6 * k)} ${f1(-180 + 70 * k)})`); op(e, ramp(t, tA, tA + .3) * Math.sin(Math.PI * k)); });
    op(s.tl, ramp(t, mzC("j3m", "tube", ta + 1) - .1, mzC("j3m", "tube", ta + 1) + .2)); if (t > t1) op(I, 1 - ramp(t, t1, t1 + .3)); };
})();

/* povPupa (j4, j4p): the calendar Pip reads */
(function () { const s = S.povPupa; if (!s || !s.days) return; const e = emo(s.days, -360, -6, 74, "📅"); })();

/* povEmerge (j7b, j7p): Pip's calendar: four days a larva, then two more; egg to adult in about a week (NEA) */
(function () { const s = S.povEmerge; if (!s || !xSeg("j7p")) return; const r0 = s.run, ov = nG(s.stage);
  s.cal = nG(ov); el("rect", xA({x: -330, y: -70, width: 660, height: 140, rx: 40, fill: "#fff", "stroke-width": 7}), s.cal); emo(s.cal, -270, -6, 70, "📅");
  s.cd = [0, 1, 2, 3, 4, 5].map(i => el("circle", {cx: -175 + i * 66, cy: -8, r: 24, fill: "#fff", stroke: INK, "stroke-width": 5}, s.cal)); xT(s.cal, 255, 6, "days", 44, INK, {class: ""});
  s.run = t => { r0(t); const a = mT0("j7p"), tt = mzC("j7p", "two", a + .5), td = mzC("j7p", "days", tt + .5); mzShow(s.cal, 560, SHORT ? 875 : 832, t, a - .1, SC.povEmerge.t1 + .3, .95);
    s.cd.forEach((c, i) => set(c, "fill", i < 4 ? (t > a + i * .12 ? "#ffd60a" : "#fff") : t > (i === 4 ? tt : td) ? "#f77f00" : "#fff")); };
})();

/* povNeed (j8 to j8b): NEA's card on the two insets, while Pip reads it */
(function () { const s = S.povNeed; if (!s || !s.ins) return; const r0 = s.run;
  const c1 = chip(s.ins, "NEA's card", "#0077b6", {fs: 34}), c2 = chip(s.ins2, "NEA's card", "#0077b6", {fs: 34}); tf(c1, "translate(0 -262)"); tf(c2, "translate(0 -262)");
  s.run = t => { r0(t); const a = xSeg("j8p") ? mT0("j8p") : 1e9; op(c1, ramp(t, a - .1, a + .2)); op(c2, ramp(t, a - .1, a + .2)); };
})();

/* povHunt (j10m, j10p): Momo's idea ticked; Pip reads "more than 9 metres" */
(function () { const s = S.povHunt; if (!s) return; const r0 = s.run, ov = nG(s.stage);
  s.ok = mzNote(ov, ["💡 Momo's idea", "she follows the breath we breathe out"], "#2a9d8f", 48); s.okG = nG(s.ok, {transform: `translate(${s.ok.w / 2 - 10} ${-s.ok.h / 2 + 6})`}); s.okT = xTick(s.okG, 36);
  s.far = mzNote(ov, ["She can sense it from", "more than 9 metres away · NIH"], "#0077b6", 48);
  // a Short has Momo's own line (j10ms): her card follows "She's going to follow it!"; both cards sit under the question
  s.run = t => { r0(t); const ms = SHORT && xSeg("j10ms"), tr = ms ? mzC("j10ms", "follow") + .1 : mzC("j10m", "right"), tf0 = ms ? mzC("j10ms", "she's", tr - .7) - .25 : mzC("j10m", "follow", tr - 1.5) + .35,
      ts = mzC("j10p", "says", mT0("j10p") + .4);
    const [x1, y1] = mzXY(760, 250, 540, -128);   /* 18 Dec, a Short: 30 lower, clear of the question's second line */ mzShow(s.ok, x1, y1, t, Math.min(tf0, tr - .1), ts - .15, SHORT ? .86 : 1); popAt(s.okT, 0, 0, t, tr - .05, 1.2);
    const [x2, y2] = mzXY(810, 250, 540, -128); mzShow(s.far, x2, y2, t, ts, SC.povHunt.t1 + .3, SHORT ? .86 : 1); };
})();

/* povClose (j12m / j12ms): Momo puts it in order: breath, then smell, then warmth */
(function () { const s = S.povClose; if (!s || !s.row) return; const r0 = s.run, id = xSeg("j12m") ? "j12m" : xSeg("j12ms") ? "j12ms" : null; if (!id) return;
  s.ch = nG(nG(s.stage)); el("rect", xA({x: -430, y: -80, width: 860, height: 160, rx: 44, fill: "#fff", "stroke-width": 7}), s.ch);
  s.cs = [["💨", "breath", "#0077b6"], ["👃", "smell", "#2d6a4f"], ["🌡️", "warmth", "#e85d04"]].map(([e, n, c], i) => { const g = nG(s.ch, {transform: `translate(${-285 + i * 285} 0)`}); emo(g, -62, -2, 62, e); xT(g, 38, 16, n, 44, c, {class: ""}); g.n = n; return g; });
  s.ca = [0, 1].map(i => { const a = el("path", {d: "M-14 -14 L6 0 L-14 14", fill: "none", stroke: INK, "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round", transform: `translate(${-142 + i * 285} 0)`}, s.ch); return a; });
  s.run = t => { r0(t); const a = mT0(id), W = s.cs.map((g, i) => mzC(id, g.n, a + .6 + i * .9) - .1); op(s.row, 1 - ramp(t, a - .2, a + .1));
    const [x, y] = SHORT ? [590, -140] : [810, 200]; mzShow(s.ch, x, y, t, a - .1, SC.povClose.t1 + .3, 1);   /* a Short: under the question, out of the right 160 px */
    s.cs.forEach((g, i) => op(g, .25 + .75 * ramp(t, W[i], W[i] + .25))); s.ca.forEach((e, i) => op(e, ramp(t, W[i + 1] - .3, W[i + 1]))); };
})();
