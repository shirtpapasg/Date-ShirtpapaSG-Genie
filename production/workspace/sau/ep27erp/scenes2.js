/* ep27erp/scenes2.js: TheOneApp, Explored EP27, the second half: around the world (India, the USA, Canada), the cousins (the MRT card, a
   pet's microchip), textbook links, try this, think about it, the close, the Shorts' "watch the full episode" card; the "Now you know!"
   buddies and the like-and-subscribe beat as EP24. Load after ep27erp/scenes.js (eCam, eBg, eTint, eQ, eQRun, eMark, eNote, eShape, eBeep).
   Rule 9: real maps (Natural Earth); toll plazas, gates and devices are generic drawings with no logo. Rule 3: the vet's scanner only reads
   the chip (no needle); children stay indoors for the game. House rule: every panel cuts or moves at least every 10 s (hold_check). */

const eHand = (p, s = 1) => { const g = nG(p, {transform: `scale(${s})`}); el("path", xA({d: "M-40 60 Q-50 0 -20 -30 L30 -40 Q60 -40 60 -10 L50 40 Q40 70 0 70 Z", fill: "#e0ac69", "stroke-width": 6}), g);
  el("rect", xA({x: -60, y: 60, width: 110, height: 140, rx: 20, fill: "#3a86ff", "stroke-width": 6}), g); return g; };
// a speech bubble with words, the tail pointing down-left (o.flip: down-right)
function eBubble(p, text, fs = 52, col = INK, flip) { const g = nG(p), w = text.length * fs * .56 + 70, h = fs * 1.8;
  el("path", xA({d: `M${-w / 2} ${-h / 2} H${w / 2} V${h / 2} H${flip ? w / 2 - 40 : -w / 2 + 90} L${flip ? w / 2 - 20 : -w / 2 + 30} ${h / 2 + 50} L${flip ? w / 2 - 90 : -w / 2 + 50} ${h / 2} H${-w / 2} Z`, fill: "#fff", "stroke-width": 6, filter: "url(#sh)"}), g);
  xT(g, 0, fs * .36, text, fs, col, {class: ""}); return g; }
// the account: a phone with a bank card and a tick (no amounts)
const eAcct = p => { const g = kAccount(p); return g; };

/* ======================================================================================================================
   AROUND THE WORLD: INDIA (in1). A: the real India map, India lit; 🚗 🚌 🚚 pop on "cars, buses and trucks" -> on "sticker" B: a windscreen
   close-up, the FASTag sticker (generic) -> on "At the toll plaza" C: a National Highway toll plaza (generic, no logo); a reader above the
   lane; the car rolls slowly through, the reader's arcs, the barrier lifts, the linked account ticks; card "BONUS WORD: RFID = radio
   frequency identification". */
S.worldIN = (() => { const s = scene("worldIN", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO27.IN;
  s.A = nG(st); s.camA = nG(s.A); g19Map(s.camA, M, {main: "india", mainCol: "#ffd166"}); s.lIN = g19Label(s.camA, "INDIA", INK, 60);
  s.veh = ["🚗", "🚌", "🚚"].map(e => { const g = nG(s.camA); el("circle", xA({r: 64, fill: "#fff", "stroke-width": 6}), g); emo(g, 0, 0, 80, e); return g; }); s.same = chip(s.A, "🌏 The same trick!", "#f72585", {fs: 56});
  s.B = nG(st); s.camB = nG(s.B); eBg(s.camB, "#caf0f8", "#90e0ef"); s.carB = kCarFront(s.camB, "#f4a261", "sticker"); tf(s.carB, "translate(810 1050) scale(2.6)");
  s.stk = kSticker(s.B); s.lStk = g19Label(s.B, "FASTag sticker", "#2a9d8f", 52); s.lWin = g19Label(s.B, "on the windscreen", INK, 44);
  s.C = nG(st); s.camC = nG(s.C); eBg(s.camC, "#ffd6a5", "#fdffb6"); s.plz = kPlaza(s.camC); tf(s.plz, "translate(810 780) scale(.82)"); s.carC = kCarFront(s.camC, "#f4a261", "sticker");
  s.wvC = kWaves(s.camC, 4); s.acct = eAcct(s.C); s.rfid = eNote(s.C, ["BONUS WORD: RFID", "= radio frequency identification"], "#7209b7", 50); s.lRd = g19Label(s.camC, "reader", INK, 40);
  s.run = t => { const a = (w, f) => xW(pId("in1", "in1s"), w, f), t0 = SC.worldIN.t0, tB = a("sticker", .35) - .15, tC = a("at", .4) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    eCam(s.camA, t, [[t0, 810, 480, 1], [tB, 700, 470, 1.25]]); popAt(s.lIN, 700, 300, t, a("india", .15)); popAt(s.same, 810, 80, t, t0 + .1); op(s.same, xHas(pId("in1", "in1s"), "other") ? 1 : 0);
    s.veh.forEach((g, i) => popAt(g, 560 + i * 150, 560 + (i % 2) * 90, t, a(["cars", "buses", "trucks"][i], .4)));
    eCam(s.camB, t, [[tB, 810, 480, 1], [tC, 900, 420, 1.15]]); popAt(s.stk, 1180, 420, t, tB + .3, .8); popAt(s.lStk, 1180, 640, t, tB + .5); popAt(s.lWin, 560, 130, t, a("windscreen", .4));
    // C: the car rolls slowly towards us through the lane; the reader detects the sticker; the barrier lifts; the account ticks
    const td = a("detects", .3), k = clamp((t - tC) / Math.max(1, a("barely", .8) + .6 - tC)), sc = lerp(.42, 1.05, k), cx = 810 - 213 * .82, cy = lerp(800, 1080, k);
    tf(s.carC, `translate(${cx} ${cy}) scale(${sc})`); const R = [810 - 213 * .82, 780 - 340 * .82]; tf(s.wvC, `translate(${R[0]} ${R[1]})`); s.wvC.run(t, a("reader", .4), td + .6, {dir: 90, spr: 60, R: 260, gap: .35});
    s.plz.bar(ease(ramp(t, td + .3, td + .9))); popAt(s.lRd, R[0] + 210, R[1] + 40, t, a("reader", .4));
    popAt(s.acct, SHORT ? 1250 : 1640, SHORT ? 300 : 560, t, a("account", .4), .7); op(s.acct.tick, ramp(t, a("account", .6), a("account", .6) + .2));
    popAt(s.rfid, SHORT ? 810 : 1120, SHORT ? 1080 : 860, t, a("barely", .3)); eCam(s.camC, t, [[tC, 810, 520, 1], [a("barely", .3), 760, 560, 1.12]]); };
  return s; })();

/* ======================================================================================================================
   THE USA (us1, us2). A: the real US map, the USA lit, state lines -> on "transponder" B: a small transponder behind the mirror, close ->
   on "An antenna" C: a toll lane with an overhead antenna; the car rolls through; arcs; the account ticks; card "E-ZPass · 20 STATES · OVER
   64 MILLION DEVICES" -> us2 D: the map again, a pin on New York City -> on "Manhattan" E: Manhattan (real outline), the part at and
   below 60th Street shaded; card "SINCE JAN 2025 · MANHATTAN, AT AND BELOW 60TH STREET · MTA". */
S.worldUS = (() => { const s = scene("worldUS", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO27.US;
  s.A = nG(st); s.camA = nG(s.A); g19Map(s.camA, M, {main: "usa", mainCol: "#ffd166", lines: "states"}); s.lUS = g19Label(s.camA, "USA", INK, 64); s.ezA = eNote(s.A, ["E-ZPass · 20 STATES", "OVER 64 MILLION DEVICES"], "#1d3557", 50);
  s.pin = g19Pin(s.camA, "#e63946", 1.1); s.lNY = g19Label(s.camA, "New York City", INK, 44);
  s.B = nG(st); eBg(s.B, "#bde0fe", "#a2d2ff"); s.wsB = el("path", xA({d: "M-200 120 Q810 40 1820 120 L1900 1100 H-280 Z", fill: K27.glass, opacity: .55, "stroke-width": 8}), s.B);
  s.mir = nG(s.B); el("rect", {x: -14, y: -260, width: 28, height: 120, fill: "#495057"}, s.mir); el("rect", xA({x: -230, y: -150, width: 460, height: 130, rx: 40, fill: "#343a40", "stroke-width": 7}), s.mir); el("rect", {x: -210, y: -134, width: 420, height: 96, rx: 30, fill: "#8ecae6"}, s.mir);
  s.tr = kTransponder(s.B); s.lTr = g19Label(s.B, "E-ZPass transponder", "#1d3557", 50); s.lIn = g19Label(s.B, "inside the windshield", INK, 42);
  s.C = nG(st); s.camC = nG(s.C); eBg(s.camC, "#caf0f8", "#ade8f4"); s.fr = kTollFrame(s.camC, 900, 560, "TOLL"); tf(s.fr, "translate(810 760)"); s.carC = kCarFront(s.camC, "#2a9d8f", "transponder");
  s.wvC = kWaves(s.camC, 4); s.acct = eAcct(s.C); s.ez = eNote(s.C, ["E-ZPass · 20 STATES", "OVER 64 MILLION DEVICES"], "#1d3557", 50); s.lAnt = g19Label(s.camC, "antenna", INK, 40);
  s.E = nG(st); s.camE = nG(s.E); const N = GEO27.NY; g19Map(s.camE, N, {land: "#b7e4c7"}); s.man = el("path", {d: N.manhattan, fill: "#95d5b2", stroke: INK, "stroke-width": 4, "stroke-linejoin": "round"}, s.camE);
  { const [p0, p1] = N.st60, dx = p1[0] - p0[0], dy = p1[1] - p0[1], A = [p0[0] - 3 * dx, p0[1] - 3 * dy], B = [p1[0] + 3 * dx, p1[1] + 3 * dy];
    const cl = xClip(s.camE, ["path", {d: `M${A[0]} ${A[1]} L${B[0]} ${B[1]} L${B[0]} ${B[1] + 3000} L${A[0]} ${A[1] + 3000} Z`}]); s.zone = el("path", {d: N.manhattan, fill: "#ffd166", stroke: "none"}, cl);
    s.st60 = el("path", {d: `M${p0[0] - .25 * dx} ${p0[1] - .25 * dy} L${p1[0] + .25 * dx} ${p1[1] + .25 * dy}`, stroke: "#e63946", "stroke-width": 9, "stroke-linecap": "round", "stroke-dasharray": "22 12"}, s.camE);
    s.l60 = g19Label(s.camE, "60th Street", "#e63946", 38); s.l60.p = [p1[0] + .25 * dx + 100, p1[1] + .25 * dy]; el("path", {d: N.manhattan, fill: "none", stroke: INK, "stroke-width": 4}, s.camE); }
  s.lMan = g19Label(s.camE, "Manhattan", INK, 46); s.mta = eNote(s.E, ["SINCE JAN 2025 · MTA", "Manhattan, at and below 60th Street"], "#e85d04", 46);
  s.run = t => { const a = (w, f) => xW("us1", w, f), b = (w, f) => xW("us2", w, f), t0 = SC.worldUS.t0, tB = a("transponder", .3) - .15, tC = a("an#2", .4) - .1, tD = b("and", .02) - .3, tE = b("manhattan", .3) - .15;
    xVis(s.A, t < tB || xIn(t, tD, tE)); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.E, t >= tE);
    const [nx, ny] = M.nyc; eCam(s.camA, t, t < tD ? [[t0, 810, 480, 1], [tB, 760, 470, 1.12]] : [[tD, 810, 480, 1], [tD + 1.6, nx - 80, ny + 40, 2.2]]);
    popAt(s.lUS, 760, 460, t, a("usa", .2)); op(s.lUS, t < tD ? 1 : 0); popAt(s.ezA, 810, 820, t, a("millions", .3)); op(s.ezA, t < tD ? 1 : 0);
    g19PinRun(s.pin, nx, ny, t, b("new", .3), .9); op(s.pin, t > tD ? 1 : 0); popAt(s.lNY, nx - 40, ny - 110, t, b("york", .5), .6); op(s.lNY, t > tD ? 1 : 0);
    tf(s.mir, `translate(810 ${300})`); popAt(s.tr, 810, 470, t, tB + .2, 1.4); popAt(s.lTr, 810, 760, t, tB + .4); popAt(s.lIn, 810, 880, t, a("inside", .4));
    const tr = a("reads", .3), k = clamp((t - tC) / Math.max(1, a("twenty", .5) - tC)); tf(s.carC, `translate(810 ${lerp(820, 1100, k)}) scale(${lerp(.45, 1.05, k)})`);
    const AP = [810 + s.fr.antP[0], 760 + s.fr.antP[1]]; tf(s.wvC, `translate(${AP[0]} ${AP[1]})`); s.wvC.run(t, tr - .5, tr + .8, {dir: 90, spr: 60, R: 300, gap: .35}); popAt(s.lAnt, AP[0] - 210, AP[1] - 60, t, a("antenna", .4));
    set(s.carC.tag.lastChild, "fill", xIn(t, tr, tr + 1) && Math.floor(t * 6) % 2 ? "#5ef2c2" : "#38b000");
    popAt(s.acct, SHORT ? 1250 : 1300, SHORT ? 250 : 330, t, a("account", .4), .8);   /* FIX: clear of the KEY WORDS shelf */ op(s.acct.tick, ramp(t, a("account", .6), a("account", .6) + .2)); popAt(s.ez, 810, SHORT ? 120 : 300, t, a("twenty", .3));   /* FIX: under the TOLL sign, not on it */
    eCam(s.camC, t, [[tC, 810, 520, 1], [tD, 810, 500, 1.08]]);   /* FIX: the push-in keeps the TOLL sign inside the frame */
    // E: Manhattan and the zone at and below 60th Street
    eCam(s.camE, t, [[tE, 810, 480, .9], [tE + 3, 760, 540, 1.1]]); op(s.zone, .9 * ramp(t, tE + .4, tE + 1)); op(s.st60, ramp(t, tE + .3, tE + .6));
    tf(s.l60, `translate(${s.l60.p[0]} ${s.l60.p[1]})`); op(s.l60, ramp(t, tE + .6, tE + .9)); popAt(s.lMan, 560, 220, t, tE + .2); popAt(s.mta, 810, 900, t, b("busiest", .4)); };
  return s; })();

/* ======================================================================================================================
   CANADA (ca1). A: the US map moved north: Canada and Ontario lit, a pin on Toronto -> on "has no toll booths" B: southern Ontario and
   Lake Ontario's shore (real), pins "Burlington (QEW)" and "Brock Road", Toronto between; card "HIGHWAY 407 ETR · 108 km · NO TOLL BOOTHS"
   (the highway itself is not drawn: Natural Earth's roads do not give one clean line for it) -> on "Sensors" C: an overhead frame across the
   highway; a car's transponder blinks as the sensor's arcs reach it -> on "No transponder?" a car with none: a soft glow on its plate,
   CLICK; chip "✓ just like ERP's back-up". */
S.worldCA = (() => { const s = scene("worldCA", "#48cae4", "#90e0ef"), st = xWhole(s), M = GEO27.US, C = GEO27.CA;
  s.A = nG(st); s.camA = nG(s.A); g19Map(s.camA, M, {main: "canada", mainCol: "#ffd6d6", lines: "states"}); s.on = el("path", {d: M.ontario, fill: "#ffd166", stroke: INK, "stroke-width": 3}, s.camA);
  el("path", {d: M.lakes, fill: "#48cae4", stroke: INK, "stroke-width": 2}, s.camA); s.lCA = g19Label(s.A, "CANADA", INK, 60); s.pT = g19Pin(s.camA, "#e63946", 1); s.lT = g19Label(s.camA, "Toronto", INK, 44);
  s.B = nG(st); s.camB = nG(s.B); xBg(s.camB, "#b7e4c7"); el("path", {d: C.lakes, fill: "#48cae4", stroke: INK, "stroke-width": 4}, s.camB); el("path", {d: C.border, fill: "none", stroke: INK, "stroke-width": 3, "stroke-dasharray": "14 10", opacity: .5}, s.camB);
  s.pins = [[C.burl, "Burlington (QEW)", "#7209b7"], [C.brock, "Brock Road", "#7209b7"], [C.toronto, "Toronto", "#e63946"]].map(([p, n, c]) => { const g = nG(s.camB); g.p = g19Pin(g, c, 1); g.l = g19Label(g, n, INK, 40); tf(g.l, "translate(0 -110)"); g.xy = p; return g; });
  s.lOnt = g19Label(s.camB, "Lake Ontario", "#0077b6", 44, "#e0fbfc"); s.c407 = eNote(s.B, ["HIGHWAY 407 ETR · 108 km", "NO TOLL BOOTHS"], "#7209b7", 52);
  s.C = nG(st); s.camC = nG(s.C); eBg(s.camC, "#caf0f8", "#ade8f4"); s.fr = kTollFrame(s.camC, 1000, 560, "407 ETR"); tf(s.fr, "translate(810 760)");
  s.c1 = kCarFront(s.camC, "#e76f51", "transponder"); s.c2 = kCarFront(s.camC, "#577590", "none"); s.wvC = kWaves(s.camC, 4); s.glow = el("ellipse", {rx: 150, ry: 60, fill: "#ffd166", opacity: 0, filter: "url(#blur)"}, s.camC);
  s.click = xWord(s.C, "CLICK", "#fff3b0", 70); s.like = eMark(s.C, xSeg("ca1") ? "just like ERP's back-up" : "just like Singapore's ERP", true, 50); s.lSn = g19Label(s.camC, "sensor", INK, 40); s.noT = g19Label(s.C, "no transponder", "#577590", 46);
  s.run = t => { const a = (w, f) => xW(pId("ca1", "ca1s"), w, f), t0 = SC.worldCA.t0, tB = a("has", .4) - .1, tC = a("sensors", .4) - .1, tN = a("no#2", .45) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    const [tx_, ty] = M.toronto; eCam(s.camA, t, [[t0, 810, 380, 1], [tB, tx_, ty + 60, 1.7]]); popAt(s.lCA, 810, 150, t, a("canada", .3)); g19PinRun(s.pT, tx_, ty, t, a("toronto", .3), .8); popAt(s.lT, tx_ + 20, ty - 100, t, a("toronto", .5), .7);
    eCam(s.camB, t, [[tB, 810, 520, 1], [tC, 810, 500, 1.1]]); s.pins.forEach((g, i) => { g19PinRun(g.p, 0, 0, t, tB + .2 + i * .25, 1); tf(g, `translate(${g.xy[0]} ${g.xy[1]})`); op(g.l, ramp(t, tB + .4 + i * .25, tB + .6 + i * .25)); });
    popAt(s.lOnt, 1180, 700, t, tB + .5); popAt(s.c407, SHORT ? 810 : 560, SHORT ? 960 : 840, t, a("booths", .3));
    // C: a car with a transponder, then one with none
    const AP = [810 + s.fr.antP[0], 760 + s.fr.antP[1]], tr = a("read", .3), k1 = clamp((t - tC) / 3), k2 = clamp((t - tN) / 3.4);
    tf(s.c1, `translate(${810 - 230} ${lerp(820, 1120, k1)}) scale(${lerp(.45, 1.1, k1)})`); op(s.c1, t < tN ? 1 : 0);
    tf(s.c2, `translate(${810 - 230} ${lerp(820, 1100, k2)}) scale(${lerp(.45, 1.05, k2)})`); op(s.c2, t >= tN ? 1 : 0);
    tf(s.wvC, `translate(${AP[0]} ${AP[1]})`); s.wvC.run(t, tr - .5, tr + .7, {dir: 100, spr: 60, R: 330, gap: .35}); popAt(s.lSn, AP[0] - 210, AP[1] - 60, t, a("sensors", .4));
    set(s.c1.tag.lastChild, "fill", xIn(t, tr, tr + 1.2) && Math.floor(t * 6) % 2 ? "#5ef2c2" : "#38b000"); popAt(s.noT, SHORT ? 810 : 1380, SHORT ? 1060 : 470, t, tN + .1); op(s.noT, t < a("just", .3) ? 1 : 0);
    const tph = a("photograph", .5), sc2 = lerp(.45, 1.05, k2); tf(s.glow, `translate(${810 - 230} ${lerp(820, 1100, k2) - 80 * sc2}) scale(${sc2})`); op(s.glow, .8 * on(t, tph, tph + 1.3, .35)); xWordRun(s.click, 1000, 700, t, tph, 1.1);
    popAt(s.like, SHORT ? 810 : 1150, SHORT ? 560 : 330, t, a("just", .4));   /* FIX: in the Short the label sits under the gantry, clear of the car */ eCam(s.camC, t, [[tC, 810, 520, 1], [SC.worldCA.t1, 780, 600, 1.12]]); };
  return s; })();

/* ======================================================================================================================
   THE COUSINS (momo2, cous). Momo's close-up miming a tap at a gate -> A: an MRT fare gate (generic, no logo), a hand taps a card: the
   reader's light turns green, the paddles open -> on "a tiny chip" B: the card cut open: a tiny chip, a loop antenna round its edge; arcs to
   the reader -> on "And a pet's" C: a glass capsule the size of a grain of rice, beside a grain of rice; card "NO BATTERY" -> on "The vet's"
   D: a calm cat; a hand-held scanner passes over it; arcs; the scanner's screen shows "ID ●●●●●●"; card "NOT A GPS TRACKER". */
S.cousins = (() => { const s = scene("cousins", "#fdf0d5", "#f6d7a7"), st = xWhole(s);
  s.cuM = xCU(st, "momo", "#ffd6a5", "#fdffb6", d => { s.gM = kGate(d); tf(s.gM, "translate(1180 760) scale(.95)"); s.cdM = kSVCard(d); s.wM = kWaves(d, 3); tf(s.wM, "translate(1180 380)"); });
  s.A = nG(st); s.camA = nG(s.A); eBg(s.camA, "#e9ecef", "#ced4da"); el("rect", {x: -700, y: 900, width: 3300, height: 400, fill: "#adb5bd"}, s.camA); s.gate = kGate(s.camA); tf(s.gate, "translate(700 900) scale(1.3)");
  s.hand = nG(s.camA); s.cardA = kSVCard(s.hand); tf(s.cardA, "scale(.7)"); const h = eHand(s.hand, 1.1); tf(h, "translate(40 60) scale(1.1)"); s.wvA = kWaves(s.camA, 3);
  s.B = nG(st); eBg(s.B, "#e0fbfc", "#90e0ef"); s.cut = kCardCut(s.B); s.lChip = g19Label(s.B, "tiny chip", "#bc6c25", 48); s.lAnt = g19Label(s.B, "antenna", "#bc6c25", 48);
  s.rdB = nG(s.B); el("rect", xA({x: -110, y: -70, width: 220, height: 140, rx: 20, fill: "#ffd166", "stroke-width": 7}), s.rdB); el("circle", {r: 30, fill: "none", stroke: "#bc6c25", "stroke-width": 7}, s.rdB); xT(s.rdB, 0, 120, "reader", 40, INK, {class: ""});
  s.arcB = [kArc(s.B, "#ffd60a", 50), kArc(s.B, K27.ans, 50)];
  s.C = nG(st); eBg(s.C, "#f1faee", "#d8e2dc"); s.cap = kCapsule(s.C); s.rice = kRice(s.C); s.lCap = g19Label(s.C, "pet's microchip", INK, 44); s.lRice = g19Label(s.C, "a grain of rice", INK, 44);
  s.noB = eMark(s.C, "NO BATTERY", true, 64);
  s.D = nG(st); s.camD = nG(s.D); eBg(s.camD, "#fff1e6", "#fde2e4"); el("rect", xA({x: 300, y: 820, width: 1100, height: 60, rx: 14, fill: "#adb5bd", "stroke-width": 6}), s.camD);
  s.cat = kCat(s.camD); tf(s.cat, "translate(800 820) scale(1.1)"); s.scan = kScanner(s.camD); s.wvD = kWaves(s.camD, 4); s.ansD = kArc(s.camD, K27.ans, 40);
  s.gps = eMark(s.D, "NOT A GPS TRACKER", true, 50); s.lSc = g19Label(s.camD, "vet's scanner", INK, 42);
  s.run = t => { const a = (w, f) => xW("cous", w, f), t0 = SC.cousins.t0, sg = xSeg("cous"), tA = sg ? sg.t0 - .05 : t0, tB = a("a", .4) - .1, tC = a("and#3", .55) - .1, tD = a("the#2", .65) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    if (xCUrun(s.cuM, "momo2", t)) { const tp = xW("momo2", "tapping", .5), k = ease(ramp(t, tp - .6, tp)); tf(s.cdM, `translate(${lerp(1500, 1180, k)} ${lerp(500, 400, k)}) rotate(-10) scale(.7)`); s.wM.run(t, tp, tp + .6, {dir: -90, spr: 70, R: 140, gap: .3}); }
    // A: the tap at the gate (hand and card only; nobody on a road)
    const tp = tA + .9, kh = ease(ramp(t, tA, tp)); tf(s.hand, `translate(${lerp(1200, 720, kh)} ${lerp(300, 410, kh)}) rotate(-12)`); tf(s.wvA, "translate(700 380)"); s.wvA.run(t, tp, tp + .9, {dir: -90, spr: 80, R: 160, gap: .3});
    set(s.gate.light, "fill", t > tp + .3 ? "#38b000" : "#adb5bd"); tf(s.gate.pad, `translate(110 -240) scale(${1 - .85 * ease(ramp(t, tp + .4, tp + .9))} 1)`); eCam(s.camA, t, [[tA, 810, 560, 1], [tB, 760, 520, 1.15]]);
    // B: the card cut open; it talks to the reader by radio
    popAt(s.cut, 600, 480, t, tB + .1); const kc = on(t, a("chip", .3), a("chip", .3) + 1.4); set(s.cut.loop, "stroke", t > a("antenna", .3) ? "#ffd60a" : K27.copper); set(s.cut.loop, "stroke-width", t > a("antenna", .3) ? 16 : 10);
    tf(s.cut.chip, `translate(-120 -10) scale(${1 + .25 * kc})`); popAt(s.lChip, 480, 230, t, a("chip", .3)); popAt(s.lAnt, 760, 750, t, a("antenna", .3)); popAt(s.rdB, 1400, 480, t, a("reader", .3));
    const tr = a("radio", .3), A1 = [890, 480], B1 = [1290, 480]; s.arcB[0].at(B1, A1, clamp((t - tr) / .8)); op(s.arcB[0], xIn(t, tr, tr + .8) ? 1 : 0); s.arcB[1].at(A1, B1, clamp((t - tr - .9) / .8)); op(s.arcB[1], xIn(t, tr + .9, tr + 1.7) ? 1 : 0);
    // C: the capsule and a grain of rice; no battery
    popAt(s.cap, 520, 450, t, tC + .1, 1.4); popAt(s.rice, 1140, 450, t, a("microchip", .5), 1.3); popAt(s.lCap, 520, 640, t, tC + .3); popAt(s.lRice, 1140, 640, t, a("microchip", .5) + .2); popAt(s.noB, 810, 830, t, a("battery", .4));
    // D: the scanner reads the chip: it wakes and answers
    const ts = a("sends", .3), tw = a("wakes", .4), tn = a("number", .5), ksc = ease(ramp(t, tD, tD + 1.2)), sx = lerp(1500, 860, ksc), sy = 440;
    tf(s.scan, `translate(${sx} ${sy}) rotate(${lerp(20, 0, ksc)}) scale(.9)`); tf(s.wvD, `translate(${sx} ${sy + 10})`); s.wvD.run(t, ts, tw + .4, {dir: 100, spr: 70, R: 220, gap: .35});
    const CH = [800 - 60 * 1.1, 820 - 110 * 1.1]; s.ansD.at(CH, [sx, sy], clamp((t - tw - .2) / .7)); op(s.ansD, xIn(t, tw + .2, tw + .9) ? 1 : 0);
    s.scan.txt.textContent = t > tw + .9 ? ID : ""; popAt(s.lSc, sx, sy - 240, t, a("scanner", .4)); op(s.lSc, t < tw + .8 ? 1 : 0); popAt(s.gps, 810, 120, t, tn + .2);
    eCam(s.camD, t, [[tD, 810, 520, 1], [SC.cousins.t1, 830, 560, 1.12]]); };
  return s; })();

/* ======================================================================================================================
   TEXTBOOK LINKS (tb). A: "📚 Textbook links!" -> on "In Primary Five" B: chip PRIMARY 5; the loop: the car's battery -> wire -> the unit
   -> back to the battery, current dots going round, "CLOSED CIRCUIT ✓" -> on "In Primary Six" C: chip PRIMARY 6; a row of things (the car's
   battery · the unit's circuit · the beeper) and under it a row of energy forms (chemical potential energy · electrical energy · sound energy),
   each lit on Heart's word (rule 10: one kind of label per row). */
S.recap = (() => { const s = scene("recap", "#caffbf", "#9bf6ff"), st = xWhole(s);
  s.A = nG(st); eBg(s.A, "#caffbf", "#9bf6ff"); s.tA = xT(s.A, 0, 0, "📚 Textbook links!", 110, "#3a0ca3", {class: ""}); s.bk = nG(s.A); el("rect", xA({x: -150, y: -110, width: 300, height: 220, rx: 18, fill: "#f4a261", "stroke-width": 7}), s.bk); el("rect", {x: -150, y: -110, width: 34, height: 220, fill: "#000", opacity: .2}, s.bk); xT(s.bk, 16, 22, "P5 · P6", 60, "#fff");
  s.B = nG(st); s.camB = nG(s.B); eBg(s.camB, "#a2d2ff", "#6fa8dc"); s.cB = chip(s.B, "PRIMARY 5", "#3a86ff", {fs: 52});
  s.bat = kCarBattery(s.camB, 1.1); tf(s.bat, "translate(420 820)"); s.un = kUnitBig(s.camB); tf(s.un, "translate(1200 420) scale(.7)");
  /* FIX 12 Dec 2026 (teacher): the top wire stopped short of the unit (an open circuit under "CLOSED CIRCUIT"). Now: + terminal -> wire ->
     the unit's top; the unit's right side -> wire -> - terminal. The dots follow the wires (hidden inside the unit and the battery). */
  const loop = "M323 565 V260 H1100 V318 M1380 420 H1560 V700 H517 V565"; s.wire = el("path", {d: loop, fill: "none", stroke: INK, "stroke-width": 26, "stroke-linejoin": "round"}, s.camB); s.wire2 = el("path", {d: loop, fill: "none", stroke: K27.copper, "stroke-width": 14, "stroke-linejoin": "round"}, s.camB);
  s.cur = []; const P = [[323, 565, 1], [323, 260, 1], [1100, 260, 1], [1100, 318, 0], [1100, 420, 0], [1380, 420, 1], [1560, 420, 1], [1560, 700, 1], [517, 700, 1], [517, 565, 0], [517, 680, 0], [323, 680, 0], [323, 565, 0]];
  s.path = P; for (let i = 0; i < 14; i++) s.cur.push(el("circle", {r: 13, fill: "#ffd60a", stroke: INK, "stroke-width": 3}, s.camB));
  s.cc = eMark(s.B, "CLOSED CIRCUIT", true, 56); s.lW = g19Label(s.camB, "wire", INK, 40); s.lS = g19Label(s.camB, "energy source", "#e85d04", 40);
  s.C = nG(st); eBg(s.C, "#fffaf0", "#f1faee"); s.cC = chip(s.C, "PRIMARY 6", "#f4a261", {fs: 52}); const X = [290, 830, 1310], col = ["#e85d04", "#0077b6", "#7209b7"];
  s.th = X.map((x, i) => { const g = nG(s.C); if (i === 0) { const b = kCarBattery(g, .85); tf(b, "translate(0 100)"); } if (i === 1) { const b = kBoard(g, 380, 240); tf(b, "translate(0 0)"); } if (i === 2) { const u = kUnitBig(g); tf(u, "scale(.62)"); op(u.card, 0); g.bw = xWord(g, "BEEP!", "#ffd60a", 60); }
    g.lab = xT(g, 0, 175, ["the car's battery", "the unit's circuit", "the beeper"][i], 40, INK, {class: ""}); return g; });
  s.en = X.map((x, i) => chip(s.C, ["chemical potential energy", "electrical energy", "sound energy"][i], col[i], {fs: 34}));
  s.ar = [0, 1].map(i => { const q = arrowG(s.C, "#adb5bd"); return q; }); s.rowL = [xT(s.C, 0, 0, "THINGS", 34, "#6c757d", {class: "", "letter-spacing": 4}), xT(s.C, 0, 0, "ENERGY", 34, "#6c757d", {class: "", "letter-spacing": 4})];
  s.run = t => { const a = (w, f) => xW("tb", w, f), t0 = SC.recap.t0, T1 = a("in", .2) - .1, T2 = a("in#3", .5) - .1;
    xVis(s.A, t < T1); xVis(s.B, xIn(t, T1, T2)); xVis(s.C, t >= T2);
    popAt(s.tA, 810, 300, t, t0 - .65); popAt(s.bk, 810, 640, t, t0 - .35); tf(s.bk, s.bk.getAttribute("transform") + ` rotate(${3 * Math.sin(t * 2)})`);   /* FIX: on screen as the scene lands (no empty frame), the book rocks */
    popAt(s.cB, 810, 90, t, T1 + .1); const tf_ = a("flows", .3), tcl = a("closed", .4); eCam(s.camB, t, [[T1, 930, 500, 1], [a("battery", .5), 900, 520, 1.08], [T2, 760, 540, 1.12]]);
    // the current goes round the loop (dots along the wire), starting on "flows"
    const L = []; let tot = 0; for (let i = 0; i < s.path.length - 1; i++) { const p = s.path[i], q = s.path[i + 1]; const d = Math.hypot(q[0] - p[0], q[1] - p[1]); L.push(d); tot += d; }
    s.cur.forEach((c, j) => { let u = (((t - tf_) * 260 + j * tot / 14) % tot + tot) % tot, i = 0; while (i < L.length - 1 && u > L[i]) { u -= L[i]; i++; } const p = s.path[i], q = s.path[i + 1];
      tf(c, `translate(${lerp(p[0], q[0], u / L[i])} ${lerp(p[1], q[1], u / L[i])})`); op(c, p[2] ? ramp(t, tf_, tf_ + .3) : 0); });
    set(s.wire2, "stroke", t > tcl ? "#ffd166" : K27.copper); popAt(s.cc, 1150, 860, t, tcl + .3); popAt(s.lW, 640, 330, t, a("circuit", .4)); popAt(s.lS, 420, 960, t, a("source", .4));
    popAt(s.cC, 810, 90, t, T2 + .1);
    s.th.forEach((g, i) => popAt(g, X[i], 330, t, T2 + .3 + i * .2)); s.rowL.forEach((l, i) => popAt(l, 830, [175, 615][i], t, T2 + .5));
    const W = [a("chemical", .4), a("electrical", .4), a("sound", .4)]; s.en.forEach((c, i) => popAt(c, X[i], 700, t, W[i]));
    s.ar.forEach((q, i) => { tf(q, `translate(${[597, 1093][i] + 8 * Math.sin(t * 4 - i)} 700) scale(${.3 * (1 + .12 * Math.max(0, Math.sin(t * 4 - i)))})`); op(q, ramp(t, W[i + 1] - .2, W[i + 1])); });
    /* FIX: the row never stands still: after the last word the energy forms light up in turn (chemical -> electrical -> sound), the things bob */
    if (t > W[2] + .6) s.en.forEach((c, i) => { const ph = ((t - W[2] - .6) / .7) % 3, k = Math.max(0, 1 - Math.abs(ph - i)); tf(c, c.getAttribute("transform") + ` scale(${1 + .1 * k})`); });
    s.th.forEach((g, i) => { if (t > T2 + 1) tf(g, g.getAttribute("transform") + ` translate(0 ${-6 * Math.abs(Math.sin(t * 2.2 + i * 1.1))})`); });
    if (s.th[2].bw) xWordRun(s.th[2].bw, -40, -130, t, W[2], 1.4); };
  return s; })();

/* ======================================================================================================================
   TRY THIS (pip2, try). Pip's close-up: a green man at a pedestrian crossing · a closed gadget with "✗ never take apart" -> A: an HDB
   living room: the pupil stands as the "gantry" with a notebook; Momo, Basil and a grown-up walk past slowly holding number cards; card
   "INDOORS · WALK, DON'T RUN" -> on "As you walk past" B: closer: "Who's there?" / "4-2-7!"; the gantry writes the number down; a small
   capsule on "like a pet's microchip". */
S.try = (() => { const s = scene("try", "#fdf0d5", "#f6d7a7"), st = xWhole(s);
  s.cuP = xCU(st, "pip", "#a8dadc", "#e0fbfc", d => { s.gm = kGreenMan(d); s.lGm = g19Label(d, "cross only at crossings", "#2d6a4f", 38); s.gd = kGadget(d); s.lGd = g19Label(d, "never take apart", "#d62828", 38); });
  s.A = nG(st); s.camA = nG(s.A); eBg(s.camA, "#fdf0d5", "#f6d7a7"); el("rect", {x: -700, y: 860, width: 3300, height: 500, fill: "#ddb892"}, s.camA);
  const win = nG(s.camA, {transform: "translate(1300 330)"}); el("rect", xA({x: -220, y: -170, width: 440, height: 340, rx: 12, fill: "#bde0fe", "stroke-width": 8}), win); el("path", {d: "M0 -170 V170 M-220 0 H220", stroke: INK, "stroke-width": 7}, win);
  const sofa = nG(s.camA, {transform: "translate(240 860)"}); el("rect", xA({x: -260, y: -230, width: 520, height: 150, rx: 40, fill: "#e76f51", "stroke-width": 7}), sofa); el("rect", xA({x: -300, y: -110, width: 600, height: 110, rx: 30, fill: "#f4a261", "stroke-width": 7}), sofa);
  s.kid = xKidN(s.camA); s.note = nG(s.kid); el("rect", xA({x: -40, y: -50, width: 80, height: 100, rx: 8, fill: "#fff", "stroke-width": 5}), s.note); for (let i = 0; i < 4; i++) el("path", {d: `M-24 ${-26 + i * 20} H24`, stroke: "#adb5bd", "stroke-width": 4}, s.note);
  s.sign = g19Label(s.camA, "GANTRY", "#1d4e89", 40, "#fff3b0");
  s.walk = ["momo", "basil"].map(w => xBud(s.camA, w)); s.adult = g19Person(s.camA, {col: "#2a9d8f", h: 420}); s.nums = ["4-2-7", "1-5-8", "9-0-3"].map(n => g19Label(s.camA, n, "#7209b7", 38));
  s.cardA = povCard17(s.A, "INDOORS · WALK, DON'T RUN"); s.tryC = chip(s.A, "🔍 TRY THIS!", "#e63946", {fs: 58});
  s.B = nG(st); s.camB = nG(s.B); eBg(s.camB, "#fefae0", "#faedcd"); s.kB = xKidN(s.camB); s.noteB = nG(s.kB); el("rect", xA({x: -50, y: -60, width: 100, height: 120, rx: 8, fill: "#fff", "stroke-width": 5}), s.noteB); s.wr = xT(s.noteB, 0, 10, "427", 30, "#7209b7", {class: ""});
  s.bas = xBud(s.camB, "basil"); s.nB = g19Label(s.camB, "4-2-7", "#7209b7", 44); s.who = eBubble(s.camB, "Who's there?", 56); s.ans = eBubble(s.camB, "4-2-7!", 64, "#7209b7", true);
  s.capB = nG(s.B); el("circle", xA({r: 150, fill: "#fff", "stroke-width": 7}), s.capB); const cp = kCapsule(s.capB); tf(cp, "scale(.9)"); xT(s.capB, 0, 120, "only when asked", 30, INK, {class: ""});
  s.run = t => { const a = (w, f) => xW("try", w, f), t0 = SC.try.t0, tB = a("as", .5) - .1;
    if (xCUrun(s.cuP, "pip2", t)) { const p = (w, f) => xW("pip2", w, f); popAt(s.gm, 1080, 300, t, p("crossings", .35), .9); popAt(s.lGm, 1080, 560, t, p("crossings", .4));
      popAt(s.gd, 1420, 330, t, p("gadget", .78), .9); popAt(s.lGd, 1420, 640, t, p("gadget", .8));   /* FIX: stacked under the first label (they overlapped) */ }
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    eCam(s.camA, t, [[t0, 810, 520, 1], [a("everyone", .4) - .3, 810, 520, 1.02], [a("everyone", .4) + .7, 760, 600, 1.22], [tB, 800, 600, 1.25]]); tf(s.kid, "translate(1150 900) scale(.85)"); xBodyLife(s.kid, t); tf(s.kid.armN, "translate(10 -300) rotate(-70)"); tf(s.note, "translate(140 -330)");
    popAt(s.sign, 1150, 470, t, a("gantry", .5)); popAt(s.tryC, 810, 90, t, t0 - .1); pCard(s.cardA, t, a("indoors", .4), tB + .2, 830);
    const tw = a("everyone", .4); [s.walk[0], s.walk[1], s.adult].forEach((g, i) => { const x = lerp(-200 - i * 260, 760 - i * 260, ease(ramp(t, tw - .5, tB + .3))), y = 900 - 8 * Math.abs(Math.sin(t * 3 + i));
      if (i < 2) xShow(g, x, y, 300, "sit", t); else tf(g, `translate(${x} ${y + 10})`); popAt(s.nums[i], x + (i === 2 ? 70 : 0), y - (i === 2 ? 470 : 360), t, a("secret", .4) + i * .15); });
    // B: who's there? 4-2-7! written down
    eCam(s.camB, t, [[tB, 810, 520, 1], [SC.try.t1, 860, 540, 1.12]]); tf(s.kB, "translate(1150 940)"); xBodyLife(s.kB, t); tf(s.kB.armN, "translate(10 -300) rotate(-70)"); tf(s.noteB, "translate(150 -340)");
    const tq = a("who's", .3), tn = a("answer", .5); xShow(s.bas, lerp(200, 560, ease(ramp(t, tB, tq))), 940, 380, t > tn - .1 && t < tn + 1.4 ? "cheer" : "sit", t); popAt(s.nB, lerp(200, 560, ease(ramp(t, tB, tq))), 500, t, tB + .2);
    popAt(s.who, 1180, 300, t, tq - .1); popAt(s.ans, 520, 300, t, tn - .1); op(s.wr, ramp(t, tn + .6, tn + 1)); popAt(s.capB, 1520, 640, t, a("microchip", .4)); };
  return s; })();

/* ======================================================================================================================
   THINK ABOUT IT (think): split screen: a sunny Singapore street with a Christmas tree / a snowy New York street; a "?"; chip "Answer
   next time!". No answer is given (EP28). */
S.think = (() => { const s = scene("think", "#3a0ca3", "#7209b7"), st = xWhole(s);
  s.cam = nG(st); s.L = xClip(s.cam, ["rect", {x: -700, y: -900, width: 1510, height: 3000}]); s.R = xClip(s.cam, ["rect", {x: 810, y: -900, width: 1700, height: 3000}]);
  eBg(s.L, "#48cae4", "#caf0f8"); const sunL = g19Sun(s.L, 80, {spots: 0, prom: 0}); tf(sunL, "translate(200 150)");   /* the shared textured Sun */ kCity(s.L, 760, "#e9c46a"); el("rect", {x: -700, y: 760, width: 1600, height: 600, fill: "#adb5bd"}, s.L);
  const xt = kXTree(s.L, 380); tf(xt, "translate(560 820)"); const pm = kPalm(s.L, 440); tf(pm, "translate(120 840)"); s.hot = chip(s.L, "☀️ HOT · Singapore", "#e85d04", {fs: 46});
  eBg(s.R, "#6c757d", "#adb5bd"); kCity(s.R, 760, "#495057"); el("rect", {x: 800, y: 760, width: 1200, height: 600, fill: "#f8f9fa"}, s.R); el("path", {d: "M800 760 Q1300 720 1900 770 L1900 800 H800 Z", fill: "#fff"}, s.R);
  /* FIX (teacher): New York's tree is a snowy, decorated evergreen fir (it was a bare brown stick tree) */
  const bt = g19Fir(s.R, 400, {snow: true, deco: true, star: true, gifts: 2}); tf(bt, "translate(1300 840)");   /* FIX: the star stays clear of the KEY WORDS shelf */
  s.flakes = []; seed = 8; for (let i = 0; i < 40; i++) s.flakes.push({e: el("circle", {r: 5 + rnd() * 6, fill: "#fff"}, s.R), x: 820 + rnd() * 1000, v: 60 + rnd() * 80, p: rnd() * 1100});
  s.cold = chip(s.R, "❄️ COLD · New York", "#0077b6", {fs: 46}); s.mid = el("rect", {x: 800, y: -900, width: 20, height: 3000, fill: "#fff"}, s.cam);
  s.title = xT(st, 0, 0, "🤔 Think about it!", 96, "#ffe14d"); s.day = chip(st, "🎄 25 December", "#d62828", {fs: 50}); s.q = eQ(st, 260); s.ans = chip(st, "Answer next time!", "#f72585", {fs: 60});
  s.run = t => { const a = (w, f) => xW("think", w, f), t0 = SC.think.t0;
    eCam(s.cam, t, [[t0, 810, 480, 1], [a("how", .4) - .3, 810, 490, 1.05], [a("how", .4) + .6, 810, 520, 1.12], [SC.think.t1, 810, 530, 1.15]]);   /* FIX: zoom capped at 1.15 (1.34 cropped the chips) */ popAt(s.title, 810, 90, t, t0 - .2); popAt(s.day, 810, 210, t, a("christmas", .3));
    popAt(s.hot, 450, 380, t, a("hot", .3)); popAt(s.cold, 1010, 380, t, a("cold", .3));   /* FIX: the COLD chip stays clear of the KEY WORDS pills under the zoom */ op(s.L, 1); s.flakes.forEach(f => { const y = ((f.p + t * f.v) % 1100) - 60; tf(f.e, `translate(${f.x + 10 * Math.sin(t + f.p)} ${y})`); });
    eQRun(s.q, 810, 560, t, a("how", .4)); popAt(s.ans, 810, 800, t, a("answer", .7));   /* FIX: clear of the caption */ };
  return s; })();

/* ======================================================================================================================
   CLOSE: "So remember." Back to the opening: the family car glides under the gantry, BEEP!; the CFG.close rows pop on Heart's words on a
   card across the top. */
S.close = (() => { const s = scene("close", "#3a0ca3", "#7209b7"), st = xWhole(s), CL = CFG.close || {rows: []};
  s.all = nG(st); eBg(s.all, "#3a0ca3", "#7209b7");
  s.win = xClip(s.all, ["rect", {x: 1040, y: 150, width: 700, height: 640, rx: 40}]); s.inner = nG(s.win); s.ch = kChase(s.inner);
  el("rect", xA({x: 1040, y: 150, width: 700, height: 640, rx: 40, fill: "none", "stroke-width": 10}), s.all);
  s.full = nG(st); s.chF = kChase(s.full);
  s.card = nG(s.all); el("rect", xA({x: -40, y: 150, width: 1040, height: 640, rx: 40, fill: "#fffaf0", "stroke-width": 9}), s.card); s.rem = chip(s.all, "🧠 So remember!", "#f72585", {fs: 58});
  s.rows = CL.rows.map(r => { const g = nG(s.card); el("circle", xA({r: 56, fill: r[4]}), g); emo(g, 0, 0, 66, r[0]); xT(g, 80, 18, r[1], 47, r[4], {class: "", "text-anchor": "start"}); g.w = r[2]; return g; });
  s.run = t => { const a = (w, f) => xW("close", w, f), t0 = SC.close.t0, tb = a("paid", .5);
    const tF = a("and", .4) - .1, tE = a("india", .3) - .25; xVis(s.all, t < tF || t >= tE); xVis(s.full, xIn(t, tF, tE));
    s.ch.run(t, (t - t0) * .7, .1 + (tb - t) * .2, .1, tb); tf(s.inner, "translate(1390 470) scale(.6) translate(-810 -600)"); s.chF.run(t, (t - t0) * .7, .1 + (tb - t) * .2, .1, tb); eCam(s.full, t, [[tF, 810, 600, 1], [tE, 810, 620, 1.1]]);
    eCam(s.all, t, [[t0, 810, 480, 1], [tF, 840, 480, 1.06], [tE, 810, 480, 1.02], [SC.close.t1, 810, 470, 1.1]]); popAt(s.rem, 480, 150, t, t0 - .1);
    s.rows.forEach((g, i) => { const tr = i ? a(g.w, .3) - .15 : Math.min(a(g.w, .3) - .15, t0 - .3); tf(g, `translate(${50 - 40 * (1 - ease(ramp(t, tr, tr + .3)))} ${300 + i * 180})`); op(g, ramp(t, tr, tr + .25)); }); };   /* FIX: the first row lands with the card */
  return s; })();

/* Shorts: "Watch the full episode": soft rays, the gantry and a radio arc, the buddies, the episode card */
S.watchS = (() => { const s = scene("watchS", "#240046", "#7b2cbf"), st = xWhole(s);
  eBg(st, "#240046", "#7b2cbf"); s.rays = el("g", {opacity: .14}, st); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; el("path", {d: `M0 0 L${1900 * Math.cos(a)} ${1900 * Math.sin(a)} L${1900 * Math.cos(a + .14)} ${1900 * Math.sin(a + .14)} Z`, fill: "#fff"}, s.rays); }
  s.gan = kGantryF(st, 900, 300, 2); s.wv = kWaves(st, 4); s.bd = ["pip", "momo", "basil"].map(w => xBud(st, w)); s.c = chip(st, "▶ TheOneApp, Explored · EP 27", "#f72585", {fs: 52});
  s.run = t => { const t0 = SC.watchS.t0; tf(s.rays, `translate(810 330) rotate(${t * 8})`); tf(s.gan, `translate(810 560) scale(${.8 * Math.max(0, pop(t, t0 - .1))})`);
    tf(s.wv, "translate(696 380)"); s.wv.run(t, t0, t0 + 10, {dir: 90, spr: 70, R: 260, gap: .45});
    s.bd.forEach((b, i) => xShow(b, 470 + i * 340, 900, 330, ["thinking", "cheer", "surprised"][i], t, {flip: i === 2})); popAt(s.c, 810, 990, t, t0 + .2); };
  return s; })();

/* the END card shows this episode's Think-about-it (the Christmas question), in a size that fits */
(function () { const E = S.end; if (!E) return; const T = Array.from(E.stage.querySelectorAll("text")).filter(e => (CFG.next || []).includes(e.textContent));
  T.forEach((e, i) => { set(e, "y", 200 + i * 112); if (i) { set(e, "font-size", 66); set(e, "stroke-width", 9); } }); })();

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

/* FIX (teacher, 12 Dec 2026): every chip keeps 40 px or more from the frame edge. The engine parks the key-word shelf flush at x 1880 (the
   pill outline reaches 1882); this nudges every parked pill 12 px further in (right edge 1868, outline 1870: a 50 px margin). It runs
   just after the engine's own fonts-ready pass that measures the pills. */
document.fonts.ready.then(() => Promise.resolve().then(() => { if (typeof KW !== "undefined") KW.forEach(K => { K.sw += 24; }); }));
