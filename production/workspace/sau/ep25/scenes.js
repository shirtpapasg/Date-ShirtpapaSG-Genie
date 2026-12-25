/* ep25/scenes.js: TheOneApp, Explored EP25 "Why does the Sun shine? Become an atom inside the Sun!": the narrated scenes from the cold open
   to last time's answer, back at the playground (Basil's binoculars, Pip's rule, eye safety) and the turn; the world, the textbook, the try
   this, the think and the close are in ep25/scenes2.js, the BE THE THING journey in ep25/pov.js. Load after common.js, geo_map.js,
   ep25/geo25.js, ep25/kid25.js, ep25/spr25.js, ep25/mouth25.js, ep25/lib25.js and ep25/kit25.js. Built from ep25/SCRIPT.md (go: 11 Dec 2026).
   Rule 3: NOBODY is ever drawn looking at the Sun: the pupil looks at the ground, Basil's binoculars point down and he lowers them into his
   lap; the Sun is a soft golden disc, never flames, never a flash. House rules: cut on Heart's words (never inside a buddy's line);
   no still picture over 10 s. */

const xHas = (seg, w) => !!(TL.cues[seg] && TL.cues[seg][w] !== undefined);
const eBg = (p, c1, c2) => xBg(p, xGrad([[0, c1], [1, c2]]));
const eTint = (p, c1, c2) => { const r = el("rect", {x: -1300, y: -1000, width: 4400, height: 3000, opacity: 0, fill: xGrad([[0, c1], [1, c2]])}); p.insertBefore(r, p.childNodes[1] || null); return r; };
const eQ = (p, fs = 220, col = "#ffd60a") => xT(p, 0, fs * .36, "?", fs, col);
const eQRun = (g, x, y, t, a) => tf(g, `translate(${x} ${y}) scale(${Math.max(0, pop(t, a)) * (1 + .05 * Math.sin(t * 5))})`);
// a slow camera on a group: K = [[time, cx, cy, k], ...]; the scene point (cx, cy) goes to the middle of the screen at zoom k
function eCam(g, t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i], b = K[Math.min(i + 1, K.length - 1)];
  const u = b === a || t < a[0] ? 0 : ease(clamp((t - a[0]) / Math.max(.01, b[0] - a[0]))); const cx = lerp(a[1], b[1], u), cy = lerp(a[2], b[2], u), k = lerp(a[3], b[3], u);
  tf(g, `translate(810 480) scale(${k}) translate(${-cx} ${-cy})`); }
// a white card with a few centred lines (the first line bold in colour, the rest smaller and grey)
function eNote(p, L, col = INK, fs = 46) { const g = sG(p), w = Math.max(...L.map(s => s.length)) * fs * .55 + 90, h = fs * 1.05 + (L.length - 1) * fs * 1.05 + 70;
  el("rect", xA({x: -w / 2, y: -h / 2, width: w, height: h, rx: 28, fill: "#fff", "stroke-width": 7, filter: "url(#sh)"}), g);
  L.forEach((s, i) => xT(g, 0, -h / 2 + 35 + fs * .85 + i * fs * 1.05, s, i ? fs * .8 : fs, i ? "#495057" : col, {class: ""})); return g; }
// a text card with a red cross or a green tick in front: "✗ a giant fire" / "✓ atoms joining"
function eMark(p, text, good, fs = 62) { const g = sG(p), w = text.length * fs * .55 + 190; el("rect", xA({x: -w / 2, y: -fs, width: w, height: fs * 2, rx: 30, fill: "#fff", "stroke-width": 7}), g);
  const m = good ? xTick(g, fs * .55) : xCross(g, fs * .48); tf(m, `translate(${-w / 2 + 70} 0)`); xT(g, 40, fs * .35, text, fs, good ? "#2d6a4f" : "#d62828", {class: ""}); return g; }
// the pupil with a cap (the series pupil, xKid, from ep02): K.cap drops on with k (0..1)
function eKidCap(p) { const K = xKidN(p); K.cap = sCap(K.head, "#e63946"); return K; }

/* the shared set: an HDB void deck on the left (the shade) and the bright playground on the right, the floor line at y = 880.
   g.patch is the bright patch of sunshine on the ground; the drawn Sun sits high in the sky at the top right (nobody looks at it). */
function ePlaySet(p, o = {}) { const g = sG(p);
  xBg(g, xGrad([[0, "#48b5e8"], [1, "#bde0fe"]])); g.sun = sSkySun(g, 70); tf(g.sun, "translate(1560 20)");
  const blk = sHDB(g, 560, 700, {col: "#f1faee"}); tf(blk, "translate(1500 640) scale(.75)");
  el("rect", {x: -700, y: 640, width: 3300, height: 260, fill: "#95d5b2"}, g);
  g.play = sPlay(g); tf(g.play, "translate(820 880) scale(.9)");
  el("rect", {x: -700, y: 880, width: 3300, height: 4000, fill: "#f4a261"}, g); g.patch = el("ellipse", {cx: 1150, cy: 950, rx: 620, ry: 70, fill: "#ffe066", opacity: .55}, g);
  // the void deck: the block's underside above, two pillars, the shady floor
  // (18 Dec 2026: the ground runs on below the frame, so a tall Short never shows sky under it; o.noDeck leaves the void deck out,
  // for a Short's tall frame, where its corner read as a stray block above the playground)
  if (o.noDeck) return g;
  el("path", xA({d: "M-700 -900 H520 V250 H-700 Z", fill: "#e9e4d4"}), g); el("rect", {x: -700, y: 220, width: 1220, height: 30, fill: "#cdb4db"}, g);
  [-60, 380].forEach(x => el("rect", xA({x, y: 250, width: 120, height: 630, fill: "#f1e9d2"}), g));
  el("rect", {x: -700, y: 250, width: 1220, height: 4630, fill: "#1d3557", opacity: .22}, g);
  return g; }

/* ======================================================================================================================
   COLD OPEN (c0 silent, the hook, Basil). An HDB void deck at noon: the pupil walks out of the shade onto the bright playground, looks
   down at the bright ground and pulls on a cap -> on "warm" the camera moves in, warm air rises off the ground -> on "light" the light and
   heat come down from the Sun in the sky to the pupil -> on "So" the Sun alone: "?" -> on "how" a small Earth and a dotted path: "?" ->
   Basil's close-up: "The Sun's a giant fire, like a barbecue pit!": his guess "a giant fire?" (no flames are drawn on the Sun; v2: the
   buddies test the guess themselves in lastQ). */
S.coldOpen = (() => { const s = scene("coldOpen", "#48b5e8", "#bde0fe"), st = xWhole(s);
  s.A = sG(st); s.camA = sG(s.A); s.set = ePlaySet(s.camA); s.kid = eKidCap(s.camA);
  s.heat = [0, 1, 2, 3, 4].map(i => el("path", {d: "M0 0 q-14 -30 0 -60 t0 -60 t0 -60", fill: "none", stroke: "#ff9f1c", "stroke-width": 7, "stroke-linecap": "round", opacity: 0}, s.camA));
  s.beam = el("path", {d: "M1530 60 L830 520", stroke: "#ffd60a", "stroke-width": 18, "stroke-dasharray": "34 22", "stroke-linecap": "round", opacity: 0}, s.camA);
  s.lL = g19Label(s.camA, "light", "#e85d04", 50); s.lH = g19Label(s.camA, "heat", "#d62828", 50);
  s.cardA = povCard17(st, "📍 A PLAYGROUND, SINGAPORE"); s.qA = eQ(s.camA, 150); s.momoP = sG(st);   // FIX 18 Dec 2026: Heart asks, Momo answers (her cameo); her rail (v2.js vRail) is made on first use, as v2.js loads after this file
  s.B = sG(st); s.camB = sG(s.B); eBg(s.camB, "#1d3557", "#3a0ca3"); sStars(s.camB, 70, 3); s.sunB = sSun(s.camB, 300); s.earthB = g19Globe(s.camB, 70);
  s.path = el("path", {d: "M680 480 H1370", stroke: "#ffe066", "stroke-width": 12, "stroke-dasharray": "24 20", "stroke-linecap": "round"}, s.camB);
  s.q1 = eQ(s.camB, 220); s.q2 = eQ(s.camB, 160, "#90e0ef"); s.c1 = chip(s.B, "Why does the Sun shine?", "#e85d04", {fs: 56}); s.c2 = chip(s.B, "How does its energy reach us?", "#0077b6", {fs: 52});
  s.cuB = xCU(st, "basil", "#2ec4b6", "#cbf3f0", d => { s.fire = eNote(d, ["a giant fire?"], "#e85d04", 62); tf(s.fire, "translate(1230 260)");   // v2: only Basil's guess here; the buddies test it in lastQ
    s.pit = sG(d, {transform: "translate(1230 560)"}); el("rect", xA({x: -150, y: -40, width: 300, height: 80, rx: 16, fill: "#495057"}), s.pit); el("path", xA({d: "M-120 40 L-150 200 M120 40 L150 200", "stroke-width": 10}), s.pit);
    for (let i = 0; i < 4; i++) el("rect", {x: -130 + i * 70, y: -60, width: 50, height: 22, rx: 10, fill: "#bc6c25", stroke: INK, "stroke-width": 3}, s.pit); xT(s.pit, 0, 280, "a barbecue pit", 48, INK, {class: ""}); });
  // FIX 18 Dec 2026 (checker): Heart asks ("What can you feel on your skin?"), Momo says it ("It's warm! ... light and heat!"), Heart asks the
  // two big questions (hookQ); the place card sits at the top (it covered the pupil), the sunbeam reaches the pupil (it stopped mid-air)
  s.run = t => { const a = (w, f) => xW("hookM", w, f), q = (w, f) => xW("hookQ", w, f), t0 = SC.coldOpen.t0, c0 = xSeg("c0"), tw = c0 ? c0.t0 : t0, tB = q("so", 0) - .1, tH = q("how", .62);
    const sgM = xSeg("hookM"); if (!s.momo) s.momo = vRail(s.momoP, {who: ["momo"]}); s.momo.run(t, sgM ? sgM.t0 : 1e9, sgM ? sgM.t1 + .3 : 1e9);
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    // A: out of the shade (x 200) into the sunshine (x 760); head down at the bright ground; the cap goes on (2.6 - 3.1 s)
    const kw = ease(ramp(t, tw + .2, tw + 2.1)), x = lerp(180, 760, kw), walk = kw > 0 && kw < 1 ? Math.sin((t - tw) * 9) : 0;
    tf(s.kid, `translate(${x} 880)`); xBodyLife(s.kid, t); tf(s.kid.legN, `translate(16 -120) rotate(${22 * walk})`); tf(s.kid.legF, `translate(-14 -120) rotate(${-22 * walk})`);
    const kc = ease(ramp(t, tw + 2.5, tw + 3.1)); tf(s.kid.cap, `translate(0 ${-140 * (1 - kc)})`); op(s.kid.cap, ramp(t, tw + 2.4, tw + 2.6));
    tf(s.kid.armN, `translate(10 -300) rotate(${-8 - 150 * Math.sin(Math.PI * ramp(t, tw + 2.3, tw + 3.3))})`);
    tf(s.kid.head, `rotate(${12 * ease(ramp(t, tw + 2.0, tw + 2.4))} 6 -330)`);
    pCard(s.cardA, t, t0 + .2, xW("hook", "feel", .7) - .2, 112);
    const tWm = a("warm", .15), tL = a("light", .55), tQ = xW("hook", "feel", .7); eQRun(s.qA, 930, 420, t, tQ); op(s.qA, 1 - ramp(t, tWm - .3, tWm));
    eCam(s.camA, t, [[t0, 810, 480, 1], [tWm - .2, 810, 480, 1], [tWm + .8, 780, 620, 1.35], [tL - .1, 780, 620, 1.35], [tL + .9, 980, 420, 1.02]]);
    s.heat.forEach((h, i) => { const u = ((t - tWm) * .6 + i * .2) % 1; tf(h, `translate(${560 + i * 110} ${900 - 40 * u})`); op(h, t > tWm - .1 ? .7 * Math.sin(Math.PI * u) * ramp(t, tWm - .1, tWm + .4) : 0); });
    set(s.beam, "stroke-dashoffset", -t * 90); op(s.beam, ramp(t, tL - .1, tL + .3)); popAt(s.lL, 1300, 150, t, tL); popAt(s.lH, 1050, 300, t, a("heat", .85));
    // B: the Sun alone, then the long way to a small Earth
    eCam(s.camB, t, [[tB, 560, 480, 1.25], [tH - .2, 560, 480, 1.25], [tH + .8, 810, 480, 1]]); tf(s.sunB, `translate(380 480) scale(${Math.max(0, pop(t, tB - .05))})`);
    tf(s.earthB, `translate(1450 480) scale(${Math.max(0, pop(t, tH))})`); op(s.path, ramp(t, tH + .2, tH + .5)); set(s.path, "stroke-dashoffset", -t * 70);
    eQRun(s.q1, 800, 270, t, q("why", .1)); eQRun(s.q2, 1450, 330, t, tH + .2); popAt(s.c1, 810, 740, t, q("shine", .4)); op(s.c1, 1 - ramp(t, tH - .1, tH + .1)); popAt(s.c2, 810, 740, t, tH + .1);
    if (xCUrun(s.cuB, "basil1", t)) { popAt(s.fire, 1230, 260, t, xW("basil1", "fire", .5)); popAt(s.pit, 1230, 560, t, xW("basil1", "barbecue", .75)); } };
  return s; })();

/* ======================================================================================================================
   LAST TIME'S ANSWER (EP24's think question: what happens to the atoms inside the Sun?). "Not quite, Basil!": the card "✗ a giant fire" is
   struck through beside the calm golden Sun; "The Sun isn't burning" -> on "Last time" the LAST TIME card and the question -> on "They join"
   two hydrogen atoms glide together and join with a soft glow; "✓ atoms joining" -> "NUCLEAR FUSION" -> on "In last time's power station"
   two panels, one kind of label per row (rule 10): places "nuclear power station" · "the Sun"; what atoms do "atoms split" · "atoms join". */
S.answer = (() => { const s = scene("answer", "#ffe8a3", "#ffd6a5"), st = xWhole(s);
  s.A = sG(st); s.camA = sG(s.A); eBg(s.camA, "#ffe8a3", "#ffd6a5"); s.sunA = sSun(s.camA, 280); s.fire = eMark(s.camA, "a giant fire", false);
  s.notA = chip(s.camA, "The Sun isn't burning like a fire", "#e85d04", {fs: 50});
  s.B = sG(st); eBg(s.B, "#3a0ca3", "#7209b7"); s.qB = xCard(s.B, "LAST TIME", "#06d6a0", 1400, 380); xT(s.qB, 0, 40, "What happens to the atoms inside the Sun?", 58, INK, {class: ""}); s.sunQ = sSun(s.B, 90, {halo: false});
  s.C = sG(st); s.camC = sG(s.C); eBg(s.camC, "#ffb703", "#fb8500"); s.glC = sGlow(s.camC, 420, "#fff3b0", .9); s.hC = [0, 1].map(() => sH(s.camC, 90)); s.pC = sPair(s.camC, 90);
  s.ok = eMark(s.C, "atoms joining", true); s.fus = xWord(s.C, "NUCLEAR FUSION", "#fff3b0", 130);
  s.D = sG(st); s.camD = sG(s.D); eBg(s.camD, "#e0fbfc", "#ffe8a3"); el("rect", {x: 805, y: -200, width: 10, height: 1400, fill: INK, opacity: .25}, s.camD);
  s.stn = sStation(s.camD); s.sunD = sSun(s.camD, 190); s.nuc = sG(s.camD); s.big = sNucleus(s.nuc, 70, 5, 40); s.f1 = sNucleus(s.nuc, 50, 6, 20); s.f2 = sNucleus(s.nuc, 44, 7, 16);
  s.jn = sG(s.camD); s.j1 = sH(s.jn, 34); s.j2 = sH(s.jn, 34); s.jg = sGlow(s.jn, 120, "#fff3b0", .9); s.jn.insertBefore(s.jg, s.jn.firstChild);
  s.r1 = ["nuclear power station", "the Sun"].map(n => g19Label(s.camD, n, INK, 46)); s.r2 = [["atoms split", "#3a0ca3"], ["atoms join", "#e85d04"]].map(([n, c]) => chip(s.camD, n, c, {fs: 50}));
  s.run = t => { const a = (w, f) => xW("answer", w, f), t0 = SC.answer.t0, tB = a("last", .2) - .15, tC = a("they", .42) - .1, tD = a("in", .72) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    eCam(s.camA, t, [[t0, 810, 480, 1], [tB, 860, 470, 1.12]]); tf(s.sunA, "translate(1250 520)"); popAt(s.fire, 560, 330, t, t0 - .2, 1.2);
    popAt(s.notA, 560, 640, t, a("isn't", .2));
    popAt(s.qB, 810, 500, t, tB - .3, .95); tf(s.sunQ, `translate(810 ${240 + 6 * Math.sin(t * 2)}) scale(${Math.max(0, pop(t, tB - .1))})`);
    const tj = a("join", .5), kj = ease(ramp(t, tC + .2, tj + .2)); eCam(s.camC, t, [[tC, 810, 480, 1], [tj + .3, 810, 480, 1.15], [tD, 810, 470, 1.25]]);
    s.hC.forEach((h, i) => { tf(h, `translate(${810 + (i ? 1 : -1) * lerp(420, 60, kj)} 480)`); op(h, t < tj + .2 ? 1 : 0); }); tf(s.pC, "translate(810 480)"); op(s.pC, t >= tj + .2 ? 1 : 0);
    op(s.glC, .2 + .6 * Math.max(0, Math.sin(Math.PI * ramp(t, tj, tj + 1.2)))); tf(s.glC, `translate(810 480) scale(${.6 + .6 * ramp(t, tj, tj + 1.2)})`);
    popAt(s.ok, 810, 150, t, tj + .1); popAt(s.fus, 810, 830, t, a("fusion", .6) - .05);
    // D: split | join
    tf(s.stn, "translate(410 630) scale(.62)"); tf(s.sunD, "translate(1210 380)"); s.r1.forEach((g, i) => popAt(g, [410, 1210][i], 680, t, tD + .2 + i * .15));
    const ks = ease(ramp(t, a("split", .78), a("split", .78) + .6)); tf(s.nuc, "translate(410 190)"); tf(s.big, `scale(${1 - ks})`); op(s.big, ks < 1 ? 1 : 0);
    tf(s.f1, `translate(${-90 * ks} ${-20 * ks}) scale(${ks})`); tf(s.f2, `translate(${90 * ks} ${25 * ks}) scale(${ks})`);
    const kk = ease(ramp(t, a("join#2", .95) - .5, a("join#2", .95) + .2)); tf(s.jn, "translate(1210 380)"); tf(s.j1, `translate(${-110 * (1 - kk) - 22} 0)`); tf(s.j2, `translate(${110 * (1 - kk) + 22} 0)`); op(s.jg, .8 * kk);
    popAt(s.r2[0], 410, 755, t, a("split", .78)); popAt(s.r2[1], 1210, 755, t, a("join#2", .95) - .3); };
  return s; })();

/* the welcome board: a cut to a closer framing on "ride" and back to the wide one on "and (test)" (no picture over 10 s). FIX 18 Dec
   2026 (as ep28xmas): the board's first row lands with the board (no empty "TODAY YOU'LL LEARN" card) and bumps on "core"; the close
   framing sits lower (its top clear of the series chip). */
(function () { const W0 = S.welcome.run; S.welcome.run = t => { W0(t);
  { const tb = cue("welcome", "today", .25) - .35, r = S.welcome.rows[0]; if (r) { const k = Math.max(0, pop(t, tb + .2)), tw = cue("welcome", r.cw, .5) - .1, bm = .06 * on(t, tw, tw + .5, .15); tf(r.g, `translate(${-60 * (1 - Math.min(1, k))} 0) translate(-450 -120) scale(${1 + bm}) translate(450 120)`); op(r.g, clamp(k)); } }
  const c2 = cue("welcome", "ride", .5) - .1, c3 = cue("welcome", "and", .5) - .1;
  if (xIn(t, c2, c3)) { const b = S.welcome.board; tf(b, b.getAttribute("transform") + " translate(0 40) scale(1.18)"); } }; })();

/* ======================================================================================================================
   BACK AT THE PLAYGROUND (basil2, pip1). Basil's close-up in the shade, a pair of binoculars held at his tummy, the lenses pointing DOWN at
   the ground -> Pip's line: the two of them in the void deck's shade; Pip points and Basil lowers them into his lap (18 Dec 2026);
   "NEVER look straight at the Sun!". Nobody is drawn looking up, with or without the binoculars (rule 3). */
S.playground = (() => { const s = scene("playground", "#48b5e8", "#bde0fe"), st = xWhole(s);
  s.A = sG(st); s.camA = sG(s.A); s.set = ePlaySet(s.camA); s.kid = eKidCap(s.camA); s.bud = ["pip", "momo", "basil"].map(w => xBud(s.camA, w));
  s.bot = sBottle(s.camA, .8);
  s.cuB = xCU(st, "basil", "#2ec4b6", "#cbf3f0", d => { s.bq = sG(d, {transform: "translate(1230 420)"}); s.binB = sBinoc(s.bq, 1.5); s.lblB = g19Label(s.bq, "binoculars", INK, 50); tf(s.lblB, "translate(0 210)"); });
  s.binocB = sPaws(sBinoc(s.cuB, 1.25));   /* 18 Dec 2026 (round 2): held in his paws, low enough to cover the paws of the drawing */
  // FIX 18 Dec 2026 (checker): no loose grey paw on the binoculars (Pip points; Basil lowers them into his lap), and in the Short the
  // shade's wall, floor and tint run past every edge of the frame (no stray blocks of the playground above or below)
  s.P = sG(st); el("rect", {x: -4000, y: -4000, width: 10000, height: 10000, fill: "#cfe1b9"}, s.P); s.camP = sG(s.P); eBg(s.camP, "#cfe1b9", "#e9f5db");
  el("rect", {x: -4000, y: 880, width: 10000, height: 4000, fill: "#c9c3b5"}, s.camP);
  el("rect", {x: -4000, y: -4000, width: 10000, height: 10000, fill: "#1d3557", opacity: .12}, s.camP);
  s.bB = xBud(s.camP, "basil"); s.bP = xBud(s.camP, "pip"); s.binP = sPaws(sBinoc(s.camP, 1.15));
  s.never = chip(s.P, "NEVER look straight at the Sun!", "#d62828", {fs: 58});
  s.run = t => { const t0 = SC.playground.t0; tf(s.kid, "translate(330 880) scale(.85)"); xBodyLife(s.kid, t); tf(s.kid.head, "rotate(10 6 -330)"); tf(s.bot, "translate(420 880)");
    s.bud.forEach((b, i) => xShow(b, [-20, 150, 560][i] + 40, 900, 300, "sit", t));
    eCam(s.camA, t, [[t0 - 1, 600, 560, 1.3], [t0 + 3, 560, 600, 1.42]]);
    const idB = xSeg("basil2") ? "basil2" : "b2s";   // v2: Short 2 has its own cut of Basil's line
    if (xCUrun(s.cuB, idB, t, {calm: true})) { const tb = xW(idB, "binoculars", .8); xHeld(s.cuB.b, s.binocB, SHORT ? 600 : 560, SHORT ? 1060 : 1000, 600, lerp(SHORT ? 900 : 820, SHORT ? 860 : 760, ramp(t, xSeg(idB).t0, tb))); op(s.lblB, ramp(t, tb, tb + .2)); tf(s.bq, `translate(1230 ${f1(420 + 8 * Math.sin(t * 2))}) scale(${Math.max(0, pop(t, tb - .35)).toFixed(3)})`); }
    const sg = xSeg("pip1"), vP = sg && xIn(t, sg.t0 - .3, sg.t1 + .3); xVis(s.P, vP); xVis(s.A, !vP);
    if (vP) { const tp = sg.t0 + .15, kp = ease(ramp(t, tp, tp + .35)), kl = ease(ramp(t, tp + .6, tp + 1.2));
      eCam(s.camP, t, [[sg.t0 - .3, 810, 520, 1], [sg.t1, 830, 540, 1.12]]);
      xShow(s.bB, 470, 960, 600, "sit", t, {calm: true}); xShow(s.bP, 1180, 960, 560, "sit", t, {flip: true});
      xHeld(s.bB, s.binP, 470, 960, lerp(560, 540, kl), lerp(780, 850, kl), `rotate(${-6 * kp + 4 * kl})`);   /* 18 Dec 2026 (round 2): in his paws (not at his chest), then down into his lap; he keeps them in his paws (calm: no pointing) */
      popAt(s.never, 810, 110, t, xW("pip1", "never", .2)); } };
  return s; })();

/* ======================================================================================================================
   EYE SAFETY (safe; momo1). Heart: "Pip's right!": in the shade the buddies look at the bright patch of sunshine on the GROUND, not the sky;
   "Looking at the Sun can hurt your eyes" -> on "Sunglasses" a card, one kind of label (things): "✗ sunglasses" · "✗ binoculars" ·
   "✓ special solar filters (for scientists)" -> Momo's close-up: "So how do scientists study the Sun?" with a "?" and a spacecraft. */
S.eyes = (() => { const s = scene("eyes", "#cfe1b9", "#e9f5db"), st = xWhole(s);
  s.A = sG(st); s.camA = sG(s.A); s.set = ePlaySet(s.camA, {noDeck: SHORT}); s.bud = ["pip", "momo", "basil"].map(w => xBud(s.camA, w)); s.down = g19Label(s.A, "enjoy the sunshine without looking at the Sun", "#2d6a4f", 44); s.nvS = chip(s.A, "🚫 Never look straight at the Sun!", "#d62828", {fs: 54});
  s.eyeC = chip(s.A, "👀 Looking at the Sun can hurt your eyes", "#d62828", {fs: 50});
  s.B = sG(st); s.camB = sG(s.B); eBg(s.camB, "#fff3c4", "#ffe8a3"); s.card = xCard(s.camB, "LOOKING AT THE SUN?", "#d62828", 1300, 600);
  s.rows = [["sunglasses", false], ["binoculars", false], ["special solar filters (for scientists)", true]].map(([n, ok], i) => { const g = sG(s.card); const m = ok ? xTick(g, 36) : xCross(g, 32); tf(m, "translate(-520 0)");
      const ic = sG(g, {transform: "translate(-400 0)"}); if (i === 0) emo(ic, 0, 0, 90, "🕶️"); if (i === 1) tf(sBinoc(ic, .55), "translate(0 -10)"); if (i === 2) { el("circle", xA({r: 46, fill: "#212529"}), ic); el("circle", {r: 30, fill: "#ffb703", opacity: .5}, ic); }
      xT(g, -320, 20, n, 54, ok ? "#2d6a4f" : "#d62828", {class: "", "text-anchor": "start"}); tf(g, `translate(0 ${-130 + i * 150})`); return g; });
  s.cuM = xCU(st, "momo", "#ffd6a5", "#fdffb6", d => { s.qM = eQ(d, 200); tf(s.qM, "translate(1230 200)"); s.prM = sProbe(d, .7); tf(s.prM, "translate(1130 560)"); s.sunM = g19Sun(d, 90); tf(s.sunM, "translate(960 560)"); });
  s.run = t => { const id = xSeg("safe") ? "safe" : null, a = (w, f) => xW("safe", w, f), t0 = SC.eyes.t0, tB = id ? a("sunglasses", .3) - .15 : 1e9;
    const sgP = xSeg("pip1s");   // Short 2: Pip's cut line plays here, as his close-up
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    eCam(s.camA, t, [[t0 - .5, 1000, 640, 1.25], [tB, 900, 600, 1.1]]);
    s.bud.forEach((b, i) => xShow(b, [700, 900, 1100][i], 900, 300, i === 1 ? "thinking" : "sit", t, {flip: i === 2}));
    op(s.set.patch, .55 + .25 * Math.sin(t * 2)); popAt(s.down, 810, 230, t, sgP ? 1e9 : t0 + .4); popAt(s.eyeC, 810, 110, t, id ? a("looking", .25) : 1e9);
    eCam(s.camB, t, [[tB, 810, 480, 1.08], [tB + 8, 810, 500, 1]]); popAt(s.card, 810, 480, t, tB + .05, .95);
    s.rows.forEach((g, i) => { const x = id ? a(["sunglasses", "binoculars", "scientists"][i], .35 + i * .25) : 1e9; op(g, ramp(t, x - .1, x + .1)); tf(g, `translate(${-40 * (1 - ramp(t, x - .1, x + .2))} ${-130 + i * 150})`); });
    if (xCUrun(s.cuM, "momo1", t)) eQRun(s.qM, 1230, 200, t, xW("momo1", "how", .3));
    if (sgP) { const v = xIn(t, sgP.t0 - .3, sgP.t1 + .3); if (v) { xVis(s.A, true); xVis(s.B, false); } popAt(s.nvS, 810, 110, t, sgP.t0 + .3); op(s.nvS, on(t, sgP.t0 + .3, sgP.t1 + .3)); } else op(s.nvS, 0); };
  return s; })();

/* ======================================================================================================================
   THE TURN (momo2, turn). Momo's close-up in warm sunshine, eyes on us and smiling (never looking up): "So the sunshine on my face right
   now: how old is it?" -> Heart: a line from Momo's cheek back across space to the Sun's surface, "about 8 minutes" -> on "But" on down
   through the cut-open Sun into the core, "many thousands of years"; on "joining" the core's join glows once (soft, never a flash). */
S.turn = (() => { const s = scene("turn", "#ffd6a5", "#fdffb6"), st = xWhole(s);
  s.cuM = xCU(st, "momo", "#ffd166", "#fff3c4", d => { s.rayM = el("path", {d: "M-300 -400 L700 -400 L1300 1100 L200 1100 Z", fill: "#fffbe0", opacity: .45}, d); s.clk = emo(d, 1230, 330, 200, "⏳"); s.qM = eQ(d, 170, "#e85d04"); tf(s.qM, "translate(1380 200)"); });
  s.A = sG(st); s.cam = sG(s.A); eBg(s.cam, "#10002b", "#240046"); sStars(s.cam, 80, 11); s.cut = sSunCut(s.cam, 380, {halo: true}); tf(s.cut, "translate(120 480)");
  s.earth = g19Globe(s.cam, 90); s.mo = xBud(s.cam, "momo"); s.l1 = el("path", {d: "M1440 470 L500 470", fill: "none", stroke: "#ffe066", "stroke-width": 12, "stroke-linecap": "round", "stroke-dasharray": "940", "stroke-dashoffset": 940}, s.cam);
  s.l2 = el("path", {d: "M500 470 L440 430 L390 500 L330 420 L280 500 L230 440 L180 490 L120 480", fill: "none", stroke: "#fff", "stroke-width": 9, "stroke-linejoin": "round", "stroke-dasharray": "700", "stroke-dashoffset": 700}, s.cam);
  s.t8 = chip(st, "about 8 minutes", "#0077b6", {fs: 50}); s.tK = chip(s.cam, "many thousands of years", "#d00000", {fs: 50}); s.core = sGlow(s.cam, 160, "#fff3b0", 1);
  s.he = sHe(s.cam, 18); s.nts = povCard17(s.A, "not to scale");
  s.run = t => { const t0 = SC.turn.t0, sg = xSeg("turn"), a = (w, f) => xW("turn", w, f), tA = sg ? sg.t0 - .3 : 1e9, tb = a("but", .4), tj = a("joining", .7);
    if (xCUrun(s.cuM, "momo2", t)) { eQRun(s.qM, 1380, 200, t, xW("momo2", "how", .7)); tf(s.clk, `translate(1230 330) rotate(${Math.sin(t * 3) * 8})`); }
    xVis(s.A, t >= tA); s.cut.run(t, 0);
    eCam(s.cam, t, [[tA, 1350, 480, 1.5], [a("left", .1), 1350, 480, 1.5], [a("eight", .5), 900, 480, 1], [tb, 900, 480, 1], [tb + 1.2, 380, 480, 1.55]]);
    tf(s.earth, "translate(1480 500)"); xShow(s.mo, 1450, 470, 180, "sit", t); set(s.l1, "stroke-dashoffset", 940 * (1 - ease(ramp(t, a("left", .1), a("minutes", .4)))));
    set(s.l2, "stroke-dashoffset", 700 * (1 - ease(ramp(t, tb + .3, a("core", .55) + .3)))); popAt(s.t8, 1180, 300, t, a("eight", .45)); popAt(s.tK, 330, 680, t, a("thousands", .85));
    tf(s.core, "translate(120 480)"); op(s.core, .9 * Math.max(0, Math.sin(Math.PI * ramp(t, tj - .2, tj + 1.4)))); tf(s.he, `translate(120 480) scale(${Math.max(0, pop(t, tj))})`);
    showCard(s.nts, t, tA + .5, 1e9, 130); };
  return s; })();
