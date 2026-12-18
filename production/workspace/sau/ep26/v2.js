/* ep26/v2.js: TheOneApp, Explored EP27 "Dengue" v2 (18 Dec 2026): the Socratic rebuild of the full-size scenes (as ep25/v2.js).
   Heart only asks, points and names; Pip, Momo and Basil work it out (a wrong guess, a check against what they see or read, a better idea).
   New: the cold open's second half (3:30 pm, a mosquito past Basil's nose, the poster Pip reads), LAST TIME'S QUESTION (Basil's eyes idea,
   Pip's "in the dark?", Heart's clue, Momo's breath idea), the turn's egg question, NEA's box Pip reads, Basil's "none!" and Pip's three,
   the buddies' rail in every narrated scene (the one speaking moves and talks; never frozen). Load last (after ep26/mw26.js). */

const vT0 = id => { const s = xSeg(id); return s ? s.t0 : 1e9; };
const vT1 = id => { const s = xSeg(id); return s ? s.t1 : 1e9; };
const vC = (seg, w, d = 1e9) => TL.cues[seg] && TL.cues[seg][w] !== undefined ? TL.cues[seg][w] : d;
/* how each buddy reacts in the full-size scenes (a pose for a moment after a word; else "sit", which gestures with the words) */
let VPZ = null;
function vPose(who, t) { if (!VPZ) { VPZ = [];
    const add = (seg, w, bud, pose, d = 2) => { const a = w ? vC(seg, w, null) : (xSeg(seg) ? xSeg(seg).t0 : null); if (a !== null) VPZ.push([bud, a - .1, a + d, pose]); };
    add("heartC", "past", "basil", "surprised", 2); add("basilC", "mosquito", "basil", "surprised", 3); add("basilC", "mosquito", "momo", "surprised", 2.2); add("heartD", "poster", "pip", "pointing", 2);
    add("pipC", "daytime", "basil", "worried", 3); add("basilE", "", "basil", "worried", 3.5); add("basilE", "find", "momo", "thinking", 2.5);
    add("basilL", "", "basil", "pointing", 2.6); add("pipL", "dark", "pip", "thinking", 2.6); add("pipL", "else", "momo", "thinking", 3); add("heartL", "breathe", "momo", "thinking", 3);
    add("momoL", "maybe", "momo", "cheer", 2.6); add("momoL", "carbon", "pip", "surprised", 2);
    add("basilT", "", "basil", "cheer", 2.4); add("momo1", "stop", "momo", "cheer", 2.4); add("pipT", "coin", "basil", "surprised", 1.8);
    add("wK", "week", "momo", "cheer", 2); add("basil2", "", "basil", "worried", 3); add("sg3", "bite", "basil", "surprised", 2); add("momoW", "hatch", "momo", "surprised", 2);
    add("momoW", "fewer", "pip", "cheer", 2); add("basilW", "seventy", "basil", "cheer", 2.6); add("basilW", "seventy", "momo", "cheer", 2.6);
    add("in1", "cover", "pip", "pointing", 2); add("pipU", "too", "basil", "surprised", 2);
    add("tbB", "again", "basil", "cheer", 2); add("tbM", "smaller", "momo", "cheer", 2); add("tryB", "", "basil", "arms_crossed", 2.4); add("tryP", "fast", "basil", "oops", 3);
    add("tryP", "three", "pip", "pointing", 2.4); add("think", "paid", "basil", "thinking", 3); add("think", "paid", "momo", "thinking", 3); add("think", "paid", "pip", "thinking", 3);
    add("closeB", "", "basil", "pointing", 2); add("closeM", "warmth", "momo", "cheer", 1.6); }
  for (const q of VPZ) if (q[0] === who && t >= q[1] && t <= q[2]) return q[3]; return "sit"; }
/* the three buddies on a rail at the bottom right (a Short: below the scene, inside the safe area); hidden while a close-up of one shows */
function vRail(p, o = {}) { const g = nG(p, {opacity: 0}), who = o.who || ["basil", "momo", "pip"]; g.b = who.map(w => xBud(g, w));
  g.run = (t, a, b = 1e9, q = {}) => { let v = t > a - .35 && t < b + .3; if (v && o.skip && o.skip.some(id => { const s = xSeg(id); return s && t > s.t0 - .32 && t < s.t1 + .28; })) v = false;
    op(g, v ? 1 : 0); if (!v) return;
    const X = q.x || o.x || (SHORT ? [300, 600, 900] : [1350, 1505, 1655]), Y = q.y || o.y || (SHORT ? 925 : 905), H = q.h || o.h || (SHORT ? 230 : 205);   /* a Short: feet above the captions */
    g.b.forEach((bd, i) => { const k = Math.max(.001, pop(t, a - .3 + i * .07, .4)) * (1 - ramp(t, b + .02, b + .28));
      xShow(bd, X[i], Y, Math.max(.5, H * k), vPose(who[i], t), t, {flip: o.flip ? o.flip[i] : (SHORT ? i === g.b.length - 1 : true)}); }); };
  return g; }
/* a card that pops in at a, floats, and goes at b */
const vShow = (e, x, y, t, a, b, s = 1) => { if (t < a - .1 || t > b + .35) { op(e, 0); return; } mwPop(e, x, y, t, a, s); op(e, ramp(t, a - .05, a + .12) * (1 - ramp(t, b, b + .3))); };
const vNote = (p, L, col, fs) => mzNote(p, L, col, fs);
const vTickOn = (g, good = true, r = 36) => { const m = good ? xTick(g, r) : xCross(g, r); tf(m, `translate(${g.w / 2 - 10} ${-g.h / 2 + 6})`); return m; };

/* ======================================================================================================================
   coldOpen, the second half (heartC to basilE): it is 3:30 in the afternoon in the corridor; a mosquito flies past Basil's nose; Basil reads
   the clock (half past three) and spots the mosquito; Pip reads the poster on the wall (Aedes, dengue, mostly in the daytime: NEA, CDC);
   Basil worries: so how does it find me? (v1's "a mosquito nursery!" label and the breath panel are gone: the buddies find those out.) */
(function () { const s = S.coldOpen; if (!s || !xSeg("heartC")) return; const r0 = s.run; op(s.lB, 0); s.qB = s.B ? eQ(s.B, 130) : null; /* v2: no "a mosquito nursery!" name in the hook: a "?" asks "what is it?" */
  const D = nG(xWhole(s)); s.D = D; s.camD = nG(D); s.corD = cCorr(s.camD); op(s.corD.pot.water, .8);
  // sunlight through the open side of the corridor
  s.sun = nG(s.camD, {opacity: .22}); [0, 1, 2].forEach(i => el("path", {d: `M${-150 + i * 520} -60 L${80 + i * 520} -60 L${420 + i * 520} 1020 L${150 + i * 520} 1020 Z`, fill: "#fff8d6"}, s.sun));
  // the wall clock (3:30)
  s.clk = nG(s.camD, {transform: "translate(680 148)"}); s.clkG = el("circle", {r: 112, fill: "#ffd60a", opacity: 0, filter: "url(#blur)"}, s.clk);
  el("circle", xA({r: 84, fill: "#fff", "stroke-width": 9}), s.clk); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; el("line", {x1: 66 * Math.sin(a), y1: -66 * Math.cos(a), x2: 74 * Math.sin(a), y2: -74 * Math.cos(a), stroke: INK, "stroke-width": i % 3 ? 4 : 8, "stroke-linecap": "round"}, s.clk); }
  el("line", {x1: 0, y1: 0, x2: 0, y2: 58, stroke: INK, "stroke-width": 9, "stroke-linecap": "round"}, s.clk);   // minute hand on the 6
  el("line", {x1: 0, y1: 0, x2: 38 * Math.sin(105 * Math.PI / 180), y2: -38 * Math.cos(105 * Math.PI / 180), stroke: INK, "stroke-width": 12, "stroke-linecap": "round"}, s.clk);   // hour hand between 3 and 4
  s.sec = el("line", {x1: 0, y1: 10, x2: 0, y2: -64, stroke: "#e63946", "stroke-width": 4, "stroke-linecap": "round"}, s.clk); el("circle", {r: 9, fill: "#e63946"}, s.clk);
  s.clkL = chip(s.camD, "3:30 in the afternoon", "#e85d04", {fs: 34});
  // the poster (no agency's branding: what NEA and the US CDC say, with the sources on it)
  s.pos = nG(s.camD, {transform: "translate(1265 262) scale(.66)"});   /* 22 Dec: on the wall above the plant, clear of it */ el("rect", xA({x: -205, y: -250, width: 410, height: 520, rx: 18, fill: "#fffdf5", "stroke-width": 7}), s.pos);
  el("rect", {x: -198, y: -243, width: 396, height: 86, rx: 12, fill: "#e63946"}, s.pos); xT(s.pos, 0, -186, "AEDES MOSQUITO", 44, "#fff", {class: ""});
  s.pm = q9Moz(s.pos, {female: true}); tf(s.pm, "translate(0 -82) scale(.36)"); s.pm.fly(0);
  s.pl = [["can spread", 40, "#1b1b3a", 38], ["DENGUE", 46, "#e63946", 96], ["☀️ bites mostly", 40, "#1b1b3a", 162], ["in the DAYTIME", 46, "#e85d04", 214]].map(([w, f, c, y]) => { const g = nG(s.pos); g.hl = el("rect", {x: -190, y: y - f * .95, width: 380, height: f * 1.25, rx: 10, fill: "#ffe14d", opacity: 0}, g); xT(g, 0, y, w, f, c, {class: ""}); return g; });
  xT(s.pos, 0, 256, "Sources: NEA Singapore, US CDC", 22, "#495057", {class: ""});
  // the three, and the mosquito (faces the way it flies)
  s.bD = {basil: xBud(s.camD, "basil"), momo: xBud(s.camD, "momo"), pip: xBud(s.camD, "pip")}; s.mzD = cMoz(s.camD, {female: true});
  s.qD = eQ(D, 200);
  s.run = t => { r0(t); op(s.lB, 0);
    { /* 22 Dec: the adult comes out at the pupa, stands on the water on "look", and flies on "flew" */ const tl = vC("hookP", "look", vT0("hookP") + 2.9), tw = vC("hookP", "flew", tl + .7), u = ease(ramp(t, tw, tw + 1.5));
      cMozRun(s.mzB, lerp(505, 1100, u), lerp(752, 260, u), .38 + .07 * u, t, {still: t < tw}); op(s.mzB, ramp(t, tl - .1, tl + .2)); }
    if (s.qB) { const tq = vC("hook", "what's", vT0("hook") + 3.6) - .15; popAt(s.qB, 810, 70, t, tq, 1 + .06 * Math.sin(t * 5)); const tP = vT0("hookP"); op(s.qB, ramp(t, tq - .05, tq + .1) * (1 - ramp(t, tP + .2, tP + .5))); }   /* 22 Dec: the "?" goes once Pip answers */
    const a = vT0("heartC"), t1 = SC.coldOpen.t1; xVis(D, t > a - .25); if (t < a - .25) return; op(D, ramp(t, a - .25, a + .15));
    const tp = vC("heartD", "poster", vT0("heartD") + .8), tq = vT0("pipC"), te = vT0("basilE");
    eCam(s.camD, t, [[a, 810, 480, 1], [tp - .2, 810, 480, 1], [tp + .8, 1265, 282, 2], [te - .3, 1265, 282, 2], [te + .7, 700, 500, 1.15], [t1, 680, 500, 1.2]]);
    tf(s.sec, `rotate(${Math.floor(t) * 6})`); const th = vC("basilC", "half", a + 6); op(s.clkG, .55 * on(t, th - .2, th + 2.2, .3)); popAt(s.clkL, 680, 300, t, th + .4, .95); op(s.clkL, on(t, th + .4, tp - .2, .2));
    const W = [vC("pipC", "spread", tq + 1.2), vC("pipC", "dengue", tq + 2.4), vC("pipC", "bites", tq + 3.6), vC("pipC", "daytime", tq + 4.6)];
    s.pl.forEach((g, i) => op(g.hl, .85 * on(t, W[i] - .15, i === 3 ? t1 + 1 : W[i + 1] - .15, .15)));
    xShow(s.bD.basil, 420, 900, 400, vPose("basil", t), t, {flip: false}); xShow(s.bD.momo, 110, 900, 310, vPose("momo", t), t, {flip: false}); xShow(s.bD.pip, 1600, 900, 330, vPose("pip", t), t, {flip: true});
    // the mosquito: in from the right, past Basil's nose (heartC "past"), back again and hovering when Basil spots it, then away
    const tn = vC("heartC", "past", a + 2.6) - .9, tm = vC("basilC", "mosquito", th + 2), tz = vC("basilC", "daytime", tm + 1.2);
    let x, y, f, sc = .32, vis = 1;
    if (t < tn) vis = 0;
    else if (t < tn + 1.6) { const k = (t - tn) / 1.6; x = lerp(1500, -200, k); y = 420 + 140 * Math.sin(k * Math.PI) + 18 * Math.sin(t * 7); f = true; }
    else if (t < tm - 1.2) vis = 0;
    else if (t < tz + .4) { const k = clamp((t - (tm - 1.2)) / 1.2); x = lerp(-200, 560, ease(k)) + (k >= 1 ? 50 * Math.sin((t - tm) * 2.2) : 0); y = 520 + 40 * Math.sin(t * 3.1); f = k < 1 ? false : Math.cos((t - tm) * 2.2) < 0; }
    else { const k = clamp((t - tz - .4) / 1.6); x = lerp(560 + 50 * Math.sin((tz + .4 - tm) * 2.2), 2000, ease(k)); y = lerp(520, 150, k); f = false; vis = 1 - ramp(k, .9, 1); }
    if (vis > 0) cMozRun(s.mzD, x, y, sc, t, {flip: f}); op(s.mzD, vis);
    eQRun(s.qD, 470, 300, t, vC("basilE", "find", te + 1) - .3); op(s.qD, t > te ? 1 : 0); };
})();

/* ======================================================================================================================
   lastQ (last, basilL, pipL, heartL, momoL): LAST TIME'S QUESTION. Night: a mosquito flies in through the window to a sleeping child.
   Basil: it sees me, big eyes! -> Pip: in the dark? (the room goes darker; the eyes idea crossed) it must sense something else -> Heart's clue:
   breathe out onto your hand -> Momo: warm and damp; carbon dioxide; maybe it follows our breath (Momo's idea, tested on the journey). */
S.lastQ = (() => { const s = scene("lastQ", "#0b1d3a", "#1d3557"), st = xWhole(s);
  // P1: the room at night
  s.P1 = nG(st); s.cam1 = nG(s.P1); xBg(s.cam1, xGrad([[0, "#14213d"], [1, "#0b132b"]]));
  el("rect", xA({x: 1080, y: 120, width: 460, height: 400, rx: 10, fill: "#1d3557", "stroke-width": 9}), s.cam1); s.moon = el("circle", {cx: 1380, cy: 250, r: 62, fill: "#fff3b0"}, s.cam1);
  el("circle", {cx: 1405, cy: 232, r: 54, fill: "#1d3557"}, s.cam1); seed = 31; for (let i = 0; i < 14; i++) el("circle", {cx: 1100 + rnd() * 420, cy: 140 + rnd() * 360, r: 2 + rnd() * 3, fill: "#fff", opacity: .7}, s.cam1);
  el("line", {x1: 1310, y1: 120, x2: 1310, y2: 520, stroke: INK, "stroke-width": 9}, s.cam1); el("line", {x1: 1080, y1: 320, x2: 1540, y2: 320, stroke: INK, "stroke-width": 9}, s.cam1);
  s.beam = el("path", {d: "M1080 520 L1540 520 L1200 1040 L420 1040 Z", fill: "#bde0fe", opacity: .08}, s.cam1);
  // the bed: headboard, a pillow, a sleeping child (only the head shows), the blanket over the rest
  el("rect", xA({x: 60, y: 520, width: 60, height: 400, rx: 14, fill: "#6d4c41", "stroke-width": 7}), s.cam1);
  el("rect", xA({x: 888, y: 760, width: 52, height: 160, rx: 12, fill: "#6d4c41", "stroke-width": 7}), s.cam1);   /* 22 Dec: the leg at the foot end */
  el("rect", xA({x: 60, y: 700, width: 900, height: 120, rx: 16, fill: "#8d6e63", "stroke-width": 7}), s.cam1);
  el("ellipse", xA({cx: 250, cy: 640, rx: 120, ry: 52, fill: "#e9ecef", "stroke-width": 6}), s.cam1);
  s.head = nG(s.cam1, {transform: "translate(270 610)"}); el("circle", xA({r: 58, fill: "#c68e5b", "stroke-width": 6}), s.head); el("path", xA({d: "M-58 -6 Q-50 -66 8 -62 Q52 -58 58 -14 Q30 -36 -10 -34 Q-40 -30 -58 -6 Z", fill: "#3d2c1e", "stroke-width": 5}), s.head);
  el("path", {d: "M12 8 q10 8 20 0", fill: "none", stroke: INK, "stroke-width": 4, "stroke-linecap": "round"}, s.head); el("path", {d: "M-8 8 q10 8 20 0", fill: "none", stroke: INK, "stroke-width": 4, "stroke-linecap": "round", transform: "translate(-30 0)"}, s.head);
  s.blk = el("path", xA({d: "M300 600 Q600 560 940 600 L960 740 Q600 770 300 740 Z", fill: "#457b9d", "stroke-width": 7}), s.cam1);
  s.mz1 = cMoz(s.cam1, {female: true}); s.dark = el("rect", {x: -700, y: -900, width: 3300, height: 3000, fill: "#000814", opacity: 0}, s.P1);
  s.q1 = chip(st, "❓ LAST TIME'S QUESTION", "#7209b7", {fs: 40}); s.qc = vNote(st, ["How does a mosquito", "find you?"], "#7209b7", 64);
  s.eye = vNote(st, ["💡 Basil's idea:", "it sees us with its big eyes?"], "#e85d04", 46); s.eyeX = vTickOn(s.eye, false); op(s.eyeX, 0);
  s.qm = eQ(st, 200);
  // P2: Heart's clue, a child breathing out onto their own hand (the arm raised in front, joined at the shoulder)
  s.P2 = nG(st); s.cam2 = nG(s.P2); xBg(s.cam2, xGrad([[0, "#ffe8c2"], [1, "#f3ead2"]])); s.kid = xKidN(s.cam2); tf(s.kid, "translate(430 1360) scale(2.2)");
  /* 22 Dec: the raised arm ends in a whole hand, held up in front of the mouth, palm to the face; the breath curls end on the palm */
  set(s.kid.armF.querySelector("rect"), "height", 110); s.hand = nG(s.kid.armF); const HS = {fill: "#dba968", stroke: INK, "stroke-width": 6, "stroke-linejoin": "round"};
  el("ellipse", Object.assign({cx: -18, cy: -16, rx: 9, ry: 17, transform: "rotate(-26 -18 -16)"}, HS), s.hand);
  el("path", Object.assign({d: "M-17 2 Q-21 -34 -15 -60 Q0 -74 15 -60 Q21 -34 17 2 Q0 13 -17 2 Z"}, HS), s.hand);
  el("path", {d: "M-5 -64 L-5 -48 M5 -64 L5 -48", fill: "none", stroke: INK, "stroke-width": 3.5, "stroke-linecap": "round"}, s.hand);
  s.sw = eSwirl(s.cam2, "#4cc9f0", 1.2); s.sw.c.forEach(c => set(c, "d", "M0 0 q11.5 -14 23 0 t23 0 t23 0 t23 0 t23 0 t23 0"));
  s.sw.run = (t, k) => s.sw.c.forEach((c, i) => { tf(c, `translate(0 ${-22 + i * 22})`); set(c, "stroke-dasharray", "28 16"); set(c, "stroke-dashoffset", f1(-t * 70 - i * 15)); op(c, .85 * k); });
  s.clue = chip(st, "💡 A CLUE", "#2a9d8f", {fs: 44});
  s.lw = g19Label(s.cam2, "🌡️ warm", "#e85d04", 50); s.ld = g19Label(s.cam2, "💧 damp", "#0077b6", 50); s.lc = g19Label(s.cam2, "carbon dioxide", "#0077b6", 54);
  s.idea = vNote(st, ["💡 Momo's idea:", "the mosquito follows our breath?"], "#2a9d8f", 48);   /* 18 Dec: a little smaller, at the right (clear of the boy's hair and the "warm" label) */
  s.rail = vRail(nG(s.stage));
  s.run = t => { const t0 = SC.lastQ.t0, t1 = SC.lastQ.t1, tL = vT0("heartL"), tl = vT0("basilL"), tp = vT0("pipL"); xVis(s.P1, t < tL); xVis(s.P2, t >= tL);
    // P1
    eCam(s.cam1, t, [[t0, 810, 480, 1], [tl - .4, 810, 480, 1], [tl + .6, 640, 560, 1.25], [tL, 600, 580, 1.3]]);
    const k = clamp((t - t0 - 1) / 6.5), mx = lerp(1300, 420, ease(k)) + 70 * Math.sin(t * 1.7) * (k >= 1 ? 1 : .4), my = lerp(330, 470, ease(k)) + 40 * Math.sin(t * 2.3);
    const mxN = (q => lerp(1300, 420, ease(clamp((q - t0 - 1) / 6.5))) + 70 * Math.sin(q * 1.7) * (q - t0 - 1 >= 6.5 ? 1 : .4))(t + .04); cMozRun(s.mz1, mx, my, lerp(.22, .38, k), t, {flip: mxN < mx}); op(s.mz1, ramp(t, t0 + .6, t0 + 1.2));
    tf(s.head, `translate(270 ${610 + 2 * Math.sin(t * 1.4)})`); tf(s.blk, `translate(0 ${3 * Math.sin(t * 1.4)})`);
    popAt(s.q1, 810, 70, t, t0 + .1); op(s.q1, ramp(t, t0, t0 + .2) * (1 - ramp(t, tL - .3, tL)));
    const th = vC("last", "how", t0 + 5) - .1; vShow(s.qc, 810, 250, t, th, tl - .1, 1);
    vShow(s.eye, 760, 250, t, vC("basilL", "sees", tl + .3) - .1, tL - .2); const tn = vC("pipL", "nobody", tp + 1.2); op(s.eyeX, ramp(t, tn - .1, tn + .1));
    op(s.dark, .55 * ramp(t, vC("pipL", "dark", tp + .5) - .2, vC("pipL", "dark", tp + .5) + .6)); op(s.beam, .08 * (1 - ramp(t, tp, tp + 1)));
    const te = vC("pipL", "else", tp + 4) - .2; if (t > te - .1 && t < tL) eQRun(s.qm, 1150, 470, t, te); else op(s.qm, 0);
    // P2
    tf(s.kid.armF, `translate(-6 -300) rotate(${f1(-100 + 3 * Math.sin(t * 2))})`); tf(s.hand, `translate(0 140) rotate(${f1(100 - 3 * Math.sin(t * 2))})`); xBodyLife(s.kid, t);
    const tb = vC("heartL", "breathe", tL + .9), kb = ramp(t, tb, tb + .5); s.sw.run(t, kb * (.7 + .3 * Math.sin(t * 2.6))); tf(s.sw, "translate(556 552) rotate(6)");
    eCam(s.cam2, t, [[tL, 810, 480, 1], [tL + 3, 790, 500, 1.04], [t1, 780, 500, 1.07]]); popAt(s.clue, 810, 70, t, tL + .1); op(s.clue, ramp(t, tL, tL + .2));
    const tm = vT0("momoL"); popAt(s.lw, 960, 390, t, vC("momoL", "warm", tm + .6) - .05); popAt(s.ld, 1040, 750, t, vC("momoL", "damp", tm + 1.2) - .05); popAt(s.lc, 1190, 560, t, vC("momoL", "carbon", tm + 2.5) - .05);
    vShow(s.idea, SHORT ? 760 : 1310, SHORT ? 250 : 210, t, vC("momoL", "maybe", tm + 4) - .1, t1 + .3); if (t > vC("momoL", "maybe", tm + 4) - .1) op(s.lc, 1 - ramp(t, vC("momoL", "maybe", tm + 4) - .2, vC("momoL", "maybe", tm + 4)));
    s.rail.run(t, tl - .3, t1); };
  return s; })();

/* ======================================================================================================================
   corridor (turnQ, basilT): "what did every egg need, before it could hatch?" -> Basil: water! (a drop falls on the eggs; they hatch) */
(function () { const s = S.corridor; if (!s || !xSeg("turnQ")) return; const r0 = s.run, ov = nG(xWhole(s));
  s.qn = nG(ov); el("rect", xA({x: -330, y: -150, width: 660, height: 300, rx: 34, fill: "#fff", "stroke-width": 7, filter: "url(#sh)"}), s.qn);
  // a flowerpot plate seen from the side; four eggs are stuck to its dry walls (22 Dec: not lying on its floor)
  const D = "M-282 -14 L-234 120 L234 120 L282 -14 Z", cp = el("clipPath", {id: "c26dish"}, s.qn); el("path", {d: D}, cp);
  const inn = nG(s.qn, {"clip-path": "url(#c26dish)"}); el("path", {d: D, fill: "#fbeee0"}, inn);
  s.wat = el("rect", {x: -300, y: 120, width: 600, height: 0, fill: WAT, opacity: .78}, inn);
  s.surf = el("path", {d: "", fill: "none", stroke: "#e8fbff", "stroke-width": 5, "stroke-linecap": "round"}, inn);
  s.rips = [0, 1, 2, 3, 4].map(() => el("ellipse", {rx: 10, ry: 4, fill: "none", stroke: "#fff", "stroke-width": 4, opacity: 0}, inn));
  s.eg = [[-247.5, 30, 72], [-233, 74, 72], [243.5, 44, -72], [229, 86, -72]].map(([x, y, r], i) => { const g = nG(inn); g.x = x; g.y = y; g.r = r; g.e = q9Egg(nG(g), 1.35); g.l = q9Larva(g, .5); op(g.l, 0); g.i = i; return g; });
  el("path", {d: "M-302 -20 L-282 -20 L-234 125 L234 125 L282 -20 L302 -20", fill: "none", stroke: "#b5532a", "stroke-width": 16, "stroke-linejoin": "round", "stroke-linecap": "round"}, s.qn);
  s.drops = [-40, 40, -95, 90, 0].map(x => { const d = el("path", xA({d: "M0 -26 Q17 -3 17 8 A17 17 0 0 1 -17 8 Q-17 -3 0 -26 Z", fill: WAT, "stroke-width": 4}), s.qn); d.x = x; return d; });
  s.qq = eQ(s.qn, 110); s.ok = xTick(s.qn, 46); tf(s.ok, "translate(300 -130)"); op(s.ok, 0);
  s.run = t => { r0(t); const a = vT0("turnQ"), tw = vC("basilT", "water", vT0("basilT") + .3), t1 = SC.corridor.t1; vShow(s.qn, 810, 194, t, vC("turnQ", "egg", a + 1.2) - .2, t1 + .3, .85);   /* 22 Dec: clear of the boy's head */
    tf(s.qq, `translate(0 -70) scale(${(1 - ramp(t, tw - .3, tw)) * (1 + .06 * Math.sin(t * 5))})`);
    const kw = ease(ramp(t, tw + .05, tw + .7)), wy = 120 - 116 * kw; set(s.wat, "y", f1(wy)); set(s.wat, "height", f1(130 - wy));
    let d = `M-300 ${f1(wy)}`; for (let x = -280; x <= 300; x += 20) d += ` L${x} ${f1(wy + 3 * Math.sin(x / 26 + t * 5))}`; set(s.surf, "d", d); op(s.surf, kw > .03 ? 1 : 0);
    s.drops.forEach((e, i) => { const t0 = tw - .4 + i * .1, u = t - t0, y = -118 + 900 * u * u, yl = 120 - 116 * ease(ramp(t0 + .5, tw + .05, tw + .7)); /* falls with gravity: y = y0 + g t^2 / 2 */
      tf(e, `translate(${e.x} ${f1(y)})`); op(e, u >= 0 && y < yl - 14 ? 1 : 0);
      const tl = t0 + Math.sqrt(Math.max(0, yl + 118) / 900), k = ramp(t, tl, tl + .55), r = s.rips[i]; set(r, "cx", e.x); set(r, "cy", f1(yl)); set(r, "rx", f1(10 + 80 * k)); set(r, "ry", f1(4 + 12 * k)); op(r, t > tl ? .9 * (1 - k) : 0); });
    s.eg.forEach(g => { const th = tw + .62 + (92 - g.y) * .004 + g.i * .03, w = t > th - .45 && t < th ? 8 * Math.sin(t * 28 + g.i) : 0, R = g.x > 0;   /* the lower eggs are covered, and hatch, first */
      tf(g.e, `translate(${g.x} ${g.y}) rotate(${f1(g.r + w)}) scale(${f1(1 + .25 * ramp(t, th - .1, th + .2))})`); op(g.e, 1 - ramp(t, th, th + .2));
      const k = ease(ramp(t, th + .05, th + .7)), xl = g.x + (R ? -1 : 1) * (6 + 24 * k), yl = lerp(g.y, wy, k);   /* up from its egg to the surface; hangs head down, away from the wall */
      tf(g.l, `translate(${f1(xl)} ${f1(yl)})${R ? " scale(-1 1)" : ""}`); op(g.l, ramp(t, th, th + .2)); g.l.run(t * 6 + g.i * 1.3); });
    op(s.ok, ramp(t, tw + 1.35, tw + 1.55)); };
})();

/* the rails: the buddies in every narrated scene that has none of its own (close: only while the "So remember!" card shows;
   its second half has the three big, so the small three leave first) */
(function () { const R = {lastQ: 0, turn: {}, wipeout: {}, wolbachia: {skip: ["basil2"]}, worldIN: {}, worldUS: {}, recap: {}, try: {}, think: {y: 975},   /* 22 Dec: think: on the pavement */
    close: {end: () => xW("close", "from", .75) - .15 - .32}};
  for (const n in R) { const s = S[n]; if (!s || !R[n]) continue; const r0 = s.run, rail = vRail(nG(s.stage), R[n]); s.rail = rail;
    s.run = t => { r0(t); rail.run(t, SC[n].t0 + .2, R[n].end ? Math.min(SC[n].t1, R[n].end()) : SC[n].t1); }; }
})();

/* 18 Dec (the episode's contact sheet): a key word pops where it covers no face and no card. On the journey LARVA and PUPA pop at the
   right (the buddies' bubbles sit at the bottom left, the larva or pupa in the middle); POPULATION pops at the left, clear of the
   number card. Same hold, flight and shelf as drawKW; this runs after it, each frame. */
(function () { if (SHORT) return; const X0 = {LARVA: 1500, PUPA: 1500, POPULATION: 600};
  KF.add({isConnected: true, kfScene: {getAttribute: () => null}}, t => KW.forEach(K => { const x0 = X0[K.k.label]; if (!x0 || t < K.k.t - .05) return;
    const tf0 = K.k.t + 1.9, fly = ramp(t, tf0, tf0 + .6), sx = 1880 - K.sw / 2, sy = 124 + K.i * 56;
    tf(K.g, `translate(${f1(lerp(x0, sx, fly))} ${f1(lerp(880, sy, fly) - Math.sin(fly * Math.PI) * 120)})`); }));
})();

/* wolbachia (sgQ, sg3): the box says who is inside; Pip reads it */
(function () { const s = S.wolbachia; if (!s || !s.box) return; const r0 = s.run;
  s.mh = el("rect", {x: -100, y: -170, width: 200, height: 80, rx: 12, fill: "#ffe14d", opacity: 0}, s.box); tx(s.box, {x: 0, y: -146, "text-anchor": "middle", "font-size": 26, "font-weight": 700, fill: INK}, "♂ MALES");
  tx(s.box, {x: 0, y: -108, "text-anchor": "middle", "font-size": 22, "font-weight": 700, fill: "#495057"}, "(they don't bite)");
  s.run = t => { r0(t); const tm = vC("sg3", "males", vT0("sg3") + .3); op(s.mh, .9 * on(t, tm - .15, vT1("sg3"), .15)); };
})();

/* try (tryB, tryP): Basil: none, our home is dry! (crossed) -> Pip: three, flowerpot plates, pails and vases (each ticked as he finds it) */
/* close (close, closeB, closeM): while Heart asks, the card holds a "?"; the rows then come in on Basil's and Momo's answers */
(function () { const s = S.close; if (!s || !s.camA || !xSeg("closeB")) return; const r0 = s.run; s.q = eQ(s.camA, 170);
  s.run = t => { r0(t); const t0 = SC.close.t0, ta = vC("closeB", "carbon", vT0("closeB") + .6) - .1, k = Math.max(0, pop(t, t0 + .2)) * (1 - ramp(t, ta - .3, ta));
    tf(s.q, `translate(640 ${f1(540 + 10 * Math.sin(t * 2.4))}) scale(${(k * (1 + .05 * Math.sin(t * 5))).toFixed(3)})`); op(s.q, k > 0 ? 1 : 0); };
})();

(function () { const s = S.try; if (!s || !xSeg("tryP")) return; const r0 = s.run, ov = nG(xWhole(s));
  s.nb = vNote(ov, ["Basil: none!", "\"our home is dry\""], "#e85d04", 50); s.nbX = vTickOn(s.nb, false); op(s.nbX, 0);
  // a wide, short strip, so it sits above the pupil's and the grown-up's heads
  s.p3 = nG(ov); el("rect", xA({x: -560, y: -95, width: 1120, height: 190, rx: 34, fill: "#fff", "stroke-width": 7, filter: "url(#sh)"}), s.p3); xT(s.p3, -420, -6, "Pip found", 44, "#0077b6", {class: ""}); xT(s.p3, -420, 46, "three:", 44, "#0077b6", {class: ""});
  s.it = [["flowerpot plates", "flowerpot"], ["pails", "pails"], ["vases", "vases"]].map(([n, w], i) => { const g0 = nG(s.p3, {transform: `translate(${-120 + i * 280} 0)`}), g = nG(g0, {transform: "translate(0 -14) scale(.8)"}); g0.w = w; g0.ic = g;
    if (i === 0) { el("ellipse", xA({cx: 0, cy: 0, rx: 80, ry: 22, fill: "#d2693c", "stroke-width": 5}), g); el("ellipse", {cx: 0, cy: -4, rx: 62, ry: 12, fill: WAT}, g); }
    if (i === 1) { el("path", xA({d: "M-46 -50 L46 -50 L36 30 L-36 30 Z", fill: "#3a86ff", "stroke-width": 5}), g); el("path", {d: "M-44 -50 Q0 -110 44 -50", fill: "none", stroke: INK, "stroke-width": 5}, g); el("ellipse", {cx: 0, cy: -50, rx: 46, ry: 9, fill: WAT, stroke: INK, "stroke-width": 4}, g); }
    if (i === 2) { el("path", xA({d: "M-20 -70 L20 -70 L16 -50 Q44 -20 30 20 Q0 40 -30 20 Q-44 -20 -16 -50 Z", fill: "#9d4edd", "stroke-width": 5}), g); el("ellipse", {cx: 0, cy: -70, rx: 20, ry: 6, fill: WAT, stroke: INK, "stroke-width": 3}, g); }
    xT(g0, 0, 72, n, 32, INK, {class: ""}); g0.okG = nG(g0, {transform: "translate(72 -50)"}); g0.ok = xTick(g0.okG, 28); return g0; });
  s.run = t => { r0(t); const b0 = vT0("tryB"), p0 = vT0("tryP"), tm = vT0("tryM"); if (s.cA && t > b0 - .3) op(s.cA, 1 - ramp(t, b0 - .3, b0)); /* the banner gives its place to the buddies' cards */ vShow(s.nb, 810, 150, t, b0 + .1, Math.min(p0 + 1.4, vC("tryP", "three", p0 + 1.6) - .25), .95); op(s.nbX, ramp(t, vC("tryP", "fast", p0 + .4) - .1, vC("tryP", "fast", p0 + .4) + .1));
    vShow(s.p3, 810, 138, t, vC("tryP", "three", p0 + 1.4) - .2, Math.min(tm + .2, xW("try", "tip", .3) - .6), .95);   /* gone before the WATER HUNT list comes in */ s.it.forEach((g, i) => { const tw = vC("tryP", g.w, p0 + 2 + i * .8) - .1; op(g, .3 + .7 * ramp(t, tw, tw + .2)); op(g.ok, ramp(t, tw + .1, tw + .3)); }); };
})();

/* ======================================================================================================================
   18 Dec (the Shorts' contact sheets): everything stays out of YouTube's buttons (top 220, bottom 420, right 160 px).
   The captions sit above the bottom 420 px (a wide one steps left, and shrinks if it must, to stay out of the right 160 px);
   the key word pops in the free band under the question, never over a buddy's face; and a scene drawn in its own scaled group
   (xWhole) gets its sky and vignette stretched over the whole Short frame (they stopped short of the right edge and the bottom). */
(function () { if (!SHORT) return;
  for (const n in S) { const s = S[n]; if (!s || !s.stage) continue; const f = xFIT[n] || [810, 470, .62], k = f[2], key = `translate(600 450) scale(${k}) translate(${-f[0]} ${-f[1]})`;
    s.stage.querySelectorAll(`rect[x="${FULL.x}"][y="${FULL.y}"][width="${FULL.w}"][height="${FULL.h}"]`).forEach(r => { let e = r.parentNode, fit = false;
      while (e && e !== s.stage) { if (e.getAttribute && e.getAttribute("transform") === key) { fit = true; break; } e = e.parentNode; }
      if (fit) { set(r, "x", f1(f[0] - 760 / k)); set(r, "y", f1(f[1] - 1210 / k)); set(r, "width", f1(1520 / k)); set(r, "height", f1(2420 / k)); } }); }
  // povClose's sky and its blue tint begin at y -900: zoomed out in a Short they stopped below the question; reach higher
  if (S.povClose && S.povClose.cam) S.povClose.cam.querySelectorAll(":scope > rect").forEach(r => { if (r.getAttribute("y") === "-900") { set(r, "y", -2700); set(r, "height", +r.getAttribute("height") + 1800); } });
  let capFit = 0;
  KF.add({isConnected: true, kfScene: {getAttribute: () => null}}, t => { tf($("caps"), "translate(0 -150)");
    if (!capFit) { capFit = 1; CAPS.forEach(({g}) => { const r = g.querySelector("rect"), w = +r.getAttribute("width"), k = Math.min(1, 860 / w), cx = Math.min(W / 2, 900 - k * w / 2), cy = +r.getAttribute("y") + +r.getAttribute("height") / 2;
      if (k < 1 || cx < W / 2) tf(g, `translate(${f1(cx)} ${f1(cy)}) scale(${k.toFixed(3)}) translate(${-W / 2} ${f1(-cy)})`); }); }
    KW.forEach(K => tf(K.g, `translate(${W / 2} 468)`)); });
})();

/* 22 Dec: the countdown's "Are you ready?" is up as soon as its rays are (the rays showed alone for about half a second) */
(function () { const s = S.countdown; if (!s || !s.q || !SC.countdown) return; const r0 = s.run;
  s.run = t => { r0(t); const t0 = SC.countdown.t0; tf(s.q, `translate(810 ${f1(lerp(470, 300, ramp(t, t0, t0 + .4)))}) scale(${Math.max(0, pop(t, t0 - .62, .5)).toFixed(3)})`); };
})();

/* 22 Dec (the Shorts): the question sits clear of YouTube's search and menu buttons: left-aligned at x 60, its first line starts
   below y 220, and every line ends left of x 860 (the engine centred it at y 205, from x 100 to 980) */
(function () { if (!SHORT) return; const L = (CFG.headLines || [CFG.title]).slice(), h = $("head"); CFG.headLines = [];
  L.forEach((ln, i) => tx(h, {x: 60, y: 282 + i * 66, "text-anchor": "start", "font-size": 62, "font-weight": 700, fill: "#fff", class: "out", "stroke-width": 12}, ln));   /* the type's box from y 222 to 365: the scenes' top cards start at 372 */
})();

/* 22 Dec: the Wolbachia estate's ground ran out at x 1790; zoomed in on the release box (1.4 at x 1150) the frame shows to x 1836,
   so the grass, the path and the kerb line carry on to the right (nothing else of the estate is drawn there) */
(function () { const s = S.wolbachia; if (!s || !s.est) return;
  el("rect", {x: 1780, y: 800, width: 900, height: 240, fill: "#8fce7e"}, s.est); el("path", {d: "M1780 870 H2680 V940 H1780 Z", fill: "#e8dcc4"}, s.est);
  el("line", {x1: 1780, y1: 800, x2: 2680, y2: 800, stroke: INK, "stroke-width": 5}, s.est);
})();
