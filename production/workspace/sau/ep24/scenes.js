/* ep24/scenes.js: TheOneApp, Explored EP24 "Nuclear waste still has most of its energy?! Can we use it again?" (the narrated scenes from
   the cold open to last time's answer, and back at the battery bin; the world, the problems and the close are in ep24/scenes2.js, the BE THE
   THING journey in ep24/pov.js). Load after common.js, geo_map.js, ep24/geo24.js, ep24/kid24.js, ep24/spr24.js, ep24/mouth24.js,
   ep24/lib24.js (the series helpers) and ep24/kit24.js (EP24's own drawings). Built from ep24/SCRIPT.md after the go of 11 Dec 2026.
   Rule 3: Basil's "glowing green goo" is answered in words with a cross card: no goo is ever drawn. Rule 9: used fuel is the same solid
   metal rods. House rules: cut on Heart's words (never inside a buddy's line); no still picture over 10 s. */

const xHas = (seg, w) => !!(TL.cues[seg] && TL.cues[seg][w] !== undefined);
const eBg = (p, c1, c2) => xBg(p, xGrad([[0, c1], [1, c2]]));
/* eTint: a second background laid just above a group's first background, faded in at a story beat: a new "set" for the same shot, so a
   long panel never holds one picture over 10 s (an eased colour change, never a flash) */
const eTint = (p, c1, c2) => { const r = el("rect", {x: -1300, y: -1000, width: 4400, height: 3000, opacity: 0, fill: xGrad([[0, c1], [1, c2]])}); p.insertBefore(r, p.childNodes[1] || null); return r; };
const eQ = (p, fs = 220, col = "#ffd60a") => xT(p, 0, fs * .36, "?", fs, col);
const eQRun = (g, x, y, t, a) => tf(g, `translate(${x} ${y}) scale(${Math.max(0, pop(t, a)) * (1 + .05 * Math.sin(t * 5))})`);
function eMag(p, s = 1) { const g = el("g", {transform: `scale(${s})`}, el("g", {}, p)), o = g.parentNode;
  el("path", {d: "M70 70 L190 190", stroke: INK, "stroke-width": 56, "stroke-linecap": "round"}, g); el("path", {d: "M70 70 L190 190", stroke: "#7f5539", "stroke-width": 34, "stroke-linecap": "round"}, g);
  el("circle", xA({r: 110, fill: "#e0fbfc", "fill-opacity": .45, "stroke-width": 22}), g); el("circle", {r: 110, fill: "none", stroke: "#adb5bd", "stroke-width": 10}, g);
  el("path", {d: "M-60 -40 A72 72 0 0 1 -20 -76", stroke: "#fff", "stroke-width": 12, fill: "none", "stroke-linecap": "round"}, g); return o; }
// a text card with a red cross or a green tick in front: "✗ green goo" / "✓ solid metal rods"
function eMark(p, text, good) { const g = nG(p), w = text.length * 34 + 190; el("rect", xA({x: -w / 2, y: -62, width: w, height: 124, rx: 30, fill: "#fff", "stroke-width": 7}), g);
  const m = good ? xTick(g, 34) : xCross(g, 30); tf(m, `translate(${-w / 2 + 70} 0)`); xT(g, 40, 22, text, 62, good ? "#2d6a4f" : "#d62828", {class: ""}); return g; }

/* ======================================================================================================================
   COLD OPEN (c0 silent, the hook, Basil). A neighbourhood supermarket entrance in Singapore: a parked trolley; the
   series pupil walks to the battery-and-bulb bin and drops a used AA battery in: CLUNK! -> on "recycle" what a battery is made of goes to be
   used again -> on "But used fuel" a single fuel rod appears beside the battery; "nuclear waste" in quotes -> on "most of its energy" an
   energy bar beside it, almost full -> on "So" a big "?" -> Basil's close-up: "Nuclear waste? That's glowing green goo!": the card
   "✗ green goo" (no goo is drawn). */
S.coldOpen = (() => { const s = scene("coldOpen", "#f8f9fa", "#e9ecef"), st = xWhole(s);
  s.A = nG(st); nShop(s.A); s.tro = nTrolley(s.A); s.bin = nBin(s.A); s.kid = xKidN(s.A);
  /* 18 Dec 2026 (checker, round 2): the battery goes into the bin's slot, not through its sign: it is tossed up over the lid, turns
     upright above the slot and drops in; inside the bin (the slot's column below the slot, x 1110-1250, y > 404) it is hidden */
  s.batW = xClip(s.A, ["path", {d: "M-3000 -3000 H1110 V4000 H-3000 Z M1250 -3000 H5000 V4000 H1250 Z M1110 -3000 H1250 V404 H1110 Z"}]); s.bat = nBattery(s.batW, .45);
  s.cardA = povCard17(st, "📍 A SUPERMARKET, SINGAPORE");
  s.B = nG(st); eBg(s.B, "#d8f3dc", "#95d5b2"); s.bigBat = nBattery(s.B, 1.6); s.mats = [["metals", "#adb5bd"], ["zinc", "#ced4da"], ["plastic", "#ffd6a5"]].map(([n, c]) => { const g = nG(s.B); el("circle", xA({r: 84, fill: c, "stroke-width": 7}), g); xT(g, 0, 14, n, 40, INK, {class: ""}); return g; });
  s.recL = chip(s.B, "♻️ USED AGAIN", "#2d6a4f", {fs: 54});
  s.C = nG(st); eBg(s.C, "#e0fbfc", "#bde0fe"); s.batC = nBattery(s.C, 1.1); s.rodC = nRod(s.C, 700, 90); s.vs = xT(s.C, 0, 0, "vs", 70, "#6c757d", {class: ""});
  s.lBat = g19Label(s.C, "a used battery", INK, 44); s.lRod = g19Label(s.C, "used nuclear fuel", INK, 44); s.waste = xT(s.C, 0, 0, "“nuclear waste”", 80, "#7b2cbf");
  s.bar = nBar(s.C, 520, 110); s.qC = eQ(s.C, 260); s.tintC = eTint(s.C, "#9ec5ef", "#7aa6d9");
  s.cuB = xCU(st, "basil", "#2ec4b6", "#cbf3f0", d => { s.goo = eMark(d, "green goo", false); tf(s.goo, "translate(1230 260)"); });
  s.bM = xBud(s.B, "momo");
  // v3: Heart asks (hook); Momo says what happens to a used battery (hookM: panel B); Heart asks about used fuel (hook2: panel C)
  s.run = t => { const a = (w, f) => xW("hook2", w, f), m = (w, f) => xW("hookM", w, f), t0 = SC.coldOpen.t0, c0 = xSeg("c0"), tB = m("made", .3) - .1, tC = a("used", .35) - .15;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    // A: the pupil walks in from the left, reaches the bin, drops the battery: CLUNK at 2.75 s
    const tw = c0 ? c0.t0 : t0, kw = ease(ramp(t, tw, tw + 1.6)), x = lerp(420, 860, kw), walk = kw < 1 ? Math.sin((t - tw) * 9) : 0;
    tf(s.tro, "translate(60 880)"); /* 18 Dec: parked (no hand pushes it now) */ tf(s.bin, "translate(1180 880)"); tf(s.kid, `translate(${x} 880)`); xBodyLife(s.kid, t);
    tf(s.kid.legN, `translate(16 -120) rotate(${22 * walk})`); tf(s.kid.legF, `translate(-14 -120) rotate(${-22 * walk})`);
    const reach = ease(ramp(t, tw + 1.8, tw + 2.3)); tf(s.kid.armN, `translate(10 -300) rotate(${-8 - 92 * reach})`);
    const hx = x + 10 + 150 * Math.sin((8 + 92 * reach) * Math.PI / 180) * .8, hy = 880 - 300 * .8 + 150 * Math.cos((8 + 92 * reach) * Math.PI / 180) * .8, fall = ramp(t, tw + 2.4, tw + 2.75);
    { const fl = ramp(t, tw + 2.3, tw + 2.75), e = ease(Math.min(1, fl / .78)), v = ramp(fl, .78, 1), bx = (1 - e) * (1 - e) * hx + 2 * e * (1 - e) * 1000 + e * e * 1180, by = (1 - e) * (1 - e) * hy + 2 * e * (1 - e) * 150 + e * e * 350 + 130 * v * v;
      tf(s.bat, `translate(${f1(bx)} ${f1(by)}) rotate(${f1(90 * e)})`); op(s.bat, t < tw + 2.8 ? 1 : 0); }
    pCard(s.cardA, t, t0 + .2, tB, 740);
    // B: what a battery is made of is used again
    tf(s.bigBat, `translate(720 ${330}) scale(${Math.max(0, pop(t, tB - .3))})`); s.mats.forEach((g, i) => popAt(g, 400 + i * 320, 640, t, tB + .1 + i * .2)); popAt(s.recL, 720, 840, t, m("recycled", .4));
    xShow(s.bM, 1400, 935, 330 * Math.max(0, pop(t, tB - .2)) + .01, xPz("hookM", t, "sit", "pointing"), t, {flip: true});
    // C: the battery beside a fuel rod; "nuclear waste"; most of its energy still inside; "?"
    tf(s.batC, `translate(260 470) rotate(-90) scale(${Math.max(0, pop(t, tC - .3))})`); tf(s.rodC, `translate(760 ${430}) scale(${Math.max(0, pop(t, a("fuel", .4)))})`); popAt(s.vs, 490, 470, t, a("fuel", .4) + .2);
    popAt(s.lBat, 260, 740, t, tC + .1); popAt(s.lRod, 760, 740, t, a("fuel", .4) + .2); popAt(s.waste, 1020, 170, t, a("waste", .55));
    tf(s.bar, `translate(1250 ${820}) scale(${Math.max(0, pop(t, a("energy", .7) - .2))})`); s.bar.k(.95 * ease(ramp(t, a("energy", .7), a("energy", .7) + 1.2)));
    eQRun(s.qC, 1560, 420, t, a("again", .95) - .1); const tw2 = a("waste", .55); eCam(s.C, t, [[tw2, 810, 480, 1], [tw2 + .9, 900, 520, 1.14]]); op(s.tintC, .85 * ease(ramp(t, tw2 - .2, tw2 + .6)));
    if (xCUrun(s.cuB, "basil1", t)) { const sg = xSeg("basil1"); popAt(s.goo, 1230, 260, t, xW("basil1", "goo", .5)); } };
  return s; })();

/* ======================================================================================================================
   LAST TIME'S ANSWER (EP23's think question: why do we call used fuel "waste"?). "Not really, Basil!": the card "✗ green goo" is crossed
   off and replaced by "✓ solid metal rods", three plain metal rods -> on "question" the LAST TIME card and the question -> on "Leftover"
   a rod cut open: small grey leftover bits build up between the pellets; "the reactor can't use it well" -> on "radiation" what keeps people
   safe: deep water, steel, concrete; "stored very carefully". */
S.answer = (() => { const s = scene("answer", "#e9ecef", "#ced4da"), st = xWhole(s);
  s.A = nG(st); eBg(s.A, "#f8f9fa", "#dee2e6"); s.goo = eMark(s.A, "green goo", false); s.rods = [0, 1, 2].map(() => nRod(s.A, 600, 90)); s.solid = eMark(s.A, "solid metal rods", true);
  s.B = nG(st); eBg(s.B, "#3a0ca3", "#7209b7"); s.qB = xCard(s.B, "LAST TIME", "#06d6a0", 1300, 360); xT(s.qB, 0, 40, "Why do we call used fuel “waste”?", 62, INK, {class: ""});
  s.C = nG(st); eBg(s.C, "#fff3c4", "#ffe8a3"); s.cut = nG(s.C); el("rect", xA({x: -720, y: -110, width: 1440, height: 220, rx: 110, fill: "#ced4da", "stroke-width": 9}), s.cut);
  el("rect", {x: -680, y: -80, width: 1360, height: 160, rx: 20, fill: "#343a40"}, s.cut); s.pels = []; for (let i = 0; i < 9; i++) { const q = nPellet(s.cut, 120); tf(q, `translate(${-600 + i * 150} 6) rotate(90) scale(1 .9)`); s.pels.push(q); }
  s.bits = []; seed = 61; for (let i = 0; i < 46; i++) s.bits.push({e: el("circle", {r: 7 + rnd() * 6, fill: "#adb5bd", stroke: INK, "stroke-width": 3}, s.cut), x: -660 + rnd() * 1320, y: -60 + rnd() * 120, p: rnd()});
  s.lBits = g19Label(s.C, "leftover bits build up", "#495057", 50); s.lUse = g19Label(s.C, "the reactor can't use it well any more", "#e85d04", 46);
  s.D = nG(st); eBg(s.D, "#e0fbfc", "#90e0ef"); s.safe = [["💧", "deep water"], ["🔩", "steel"], ["🧱", "concrete"]].map(([e, n]) => { const g = nG(s.D); el("circle", xA({r: 120, fill: "#fff", "stroke-width": 7}), g); emo(g, 0, -10, 120, e); xT(g, 0, 190, n, 50, INK, {class: ""}); return g; });
  s.stored = chip(s.D, "STORED VERY CAREFULLY", "#0077b6", {fs: 52});
  s.run = t => { const a = (w, f) => xW("answer", w, f), t0 = SC.answer.t0, tB = a("question", .25) - .3, tC = a("leftover", .45) - .15, tD = a("gives", .82) - .15;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    const ts = a("solid", .22); tf(s.goo, `translate(810 ${lerp(420, 150, ease(ramp(t, ts - .3, ts + .3)))}) scale(${lerp(1.5, .75, ease(ramp(t, ts - .3, ts + .3)))})`); op(s.goo, 1 - .5 * ramp(t, ts, ts + .4));
    s.rods.forEach((r, i) => tf(r, `translate(${560 + i * 250} ${560}) scale(${Math.max(0, pop(t, ts + .1 + i * .15)) * .85})`)); popAt(s.solid, 810, 290, t, ts);
    popAt(s.qB, 810, 470, t, tB + .1, .95);
    tf(s.cut, `translate(810 450) scale(${Math.max(0, pop(t, tC))})`); const kb = ramp(t, a("build", .5) - .3, a("build", .5) + 1.6);
    s.bits.forEach(b => { tf(b.e, `translate(${b.x} ${b.y}) scale(${clamp((kb - b.p * .7) / .3)})`); });
    popAt(s.lBits, 810, 230, t, a("build", .5)); popAt(s.lUse, 810, 700, t, a("can't", .6));
    s.safe.forEach((g, i) => popAt(g, 400 + i * 410, 420, t, tD - .3 + i * .3)); popAt(s.stored, 810, 740, t, a("stored", .9) - .1); };
  return s; })();

/* the welcome board: a cut to a closer framing on "what's still inside" and back to the wide one on "Singapore" (no picture over 10 s) */
(function () { const W0 = S.welcome.run; S.welcome.run = t => { W0(t); const c2 = cue("welcome", "inside", .55) - .1, c3 = cue("welcome", "singapore", .75) - .1;
  if (xIn(t, c2, c3)) { const b = S.welcome.board; tf(b, b.getAttribute("transform") + " translate(0 12) scale(1.18)"); } }; })();

/* ======================================================================================================================
   BACK AT THE BIN (pip1, momo1): Pip's close-up: water, steel and concrete, and a trained worker with a meter -> Momo's close-up, the
   battery bin beside her: "Then why don't we always do that?" */
S.bin = (() => { const s = scene("bin", "#f8f9fa", "#e9ecef"), st = xWhole(s);
  s.A = nG(st); nShop(s.A); s.binA = nBin(s.A); s.kid = xKidN(s.A); s.bud = ["pip", "momo", "basil"].map(w => xBud(s.A, w));
  s.cuP = xCU(st, "pip", "#a8dadc", "#e0fbfc", d => { const g = nG(d, {transform: "translate(1150 470)"});
    s.icP = [["💧", -180, -40], ["🔩", 0, -40], ["🧱", 180, -40]].map(([e, x, y]) => { const q = nG(g); el("circle", xA({r: 70, fill: "#fff", "stroke-width": 6}), q); emo(q, 0, -4, 74, e); q.x = x; q.y = y; return q; });
    s.wkP = nWorker(g, 240); tf(s.wkP, "translate(0 390)"); s.onlyP = g19Label(g, "only trained workers", "#2d6a4f", 44); tf(s.onlyP, "translate(0 90)"); });
  s.cuM = xCU(st, "momo", "#ffd6a5", "#fdffb6", d => { const g = nG(d, {transform: "translate(1240 420)"}); s.binM = nBin(g); tf(s.binM, "translate(-120 380) scale(.8)"); s.rodM = nRod(g, 440, 60); tf(s.rodM, "translate(150 160)");
    s.qM = eQ(g, 200); tf(s.qM, "translate(30 -230)"); });
  s.run = t => { const t0 = SC.bin.t0; tf(s.binA, "translate(1180 880) scale(.95)"); tf(s.kid, "translate(880 880) scale(.8)"); xBodyLife(s.kid, t);
    s.bud.forEach((b, i) => xShow(b, [200, 420, 640][i], 900, 330, "sit", t));
    if (xCUrun(s.cuP, "pip1", t)) { const a = (w, f) => xW("pip1", w, f); s.icP.forEach((q, i) => popAt(q, q.x, q.y, t, a(["water", "steel", "concrete"][i], .2 + i * .15))); op(s.wkP, ramp(t, a("trained", .7) - .1, a("trained", .7) + .2)); op(s.onlyP, ramp(t, a("only", .65), a("only", .65) + .3)); }
    if (xCUrun(s.cuM, "momo1", t)) { eQRun(s.qM, 30, -230, t, xW("momo1", "why", .5)); } };
  return s; })();
