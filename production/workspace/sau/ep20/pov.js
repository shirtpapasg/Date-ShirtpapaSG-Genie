/* ep20/pov.js: TheOneApp, Explored EP20, the BE THE THING journey. You are ONE MADE-UP FACT: a tiny word inside the AI that makes
   Sure-O-Matic's videos. You fly through a dark library of sentences it has read (it never looks anything up), it guesses the next most
   likely word ("Twinkle, twinkle, little... star!"), the false sentence "Magnets stick to all metals!" is born from likely words, a computer
   voice and pictures are added in seconds, other channels copy it again and again, and you race down a cable into Pip's phone: DING!
   Natural sound only, no music. Load after ep20/lib20.js, ep20/kit20.js and ep20/scenes.js.
   Rule 9: what a language model does is said simply and truly (it guesses likely words from what it has read; it does not check);
   the flash cards are steel things (a fridge door, a paper clip, a nail). Every frame depends only on t. House rules: cut on Heart's
   words, no picture held over 10 s. */

const fTag = p => xYouTag(p, "You: one made-up fact 🤖");
const fTagRun = (g, t, a, b) => { popAt(g, 810, 70, t, a); op(g, on(t, a, b, .3)); };
const fBack = (p, c1 = "#10002b", c2 = "#3c096c") => xBg(p, xGrad([[0, c1], [1, c2]], "radialGradient", {cx: .5, cy: .45, r: .75}));
// a sentence strip (a glowing card with words on it) for the library of sentences
const LINES = ["Once upon a time...", "The Sun is a star.", "Cats like to nap.", "Water is wet.", "Twinkle, twinkle...", "It is raining.", "My dog can run.",
  "I like ice cream.", "The sky is blue.", "Let's go to school.", "Plants need light.", "Birds can fly.", "Fish live in water.", "Happy birthday!", "Good morning!", "Magnets stick to..."];
function fStrip(p, i, col) { const g = el("g", {}, p), s = LINES[i % LINES.length], w = s.length * 31 + 80;
  el("rect", {x: -w / 2, y: -50, width: w, height: 100, rx: 28, fill: col || ["#3c096c", "#240046", "#5a189a"][i % 3], stroke: "#c77dff", "stroke-width": 4}, g);
  tx(g, {x: 0, y: 18, "text-anchor": "middle", "font-size": 54, "font-weight": 600, fill: "#f3e8ff"}, s); return g; }

/* ======================================================================================================================
   1. povDive (j0, silent): Momo's phone, close; the camera dives at the robot's tick-shaped grin on the screen -> through it into a purple
   tunnel of sparkles. The tag "You: one made-up fact". */
S.povDive = (() => { const s = scene("povDive", "#10002b", "#3c096c"), st = xWhole(s);
  s.A = el("g", {}, st); s.cam = el("g", {}, s.A); e20Living(s.cam); s.glA = e20Glow(s.cam, 700, 520); tf(s.glA, "translate(810 470)"); op(s.glA, .9);
  s.app = e20App(s.cam, {tip: ["Magnets attract", "all metals!"], badge: "NEW VIDEO · just now"}); tf(s.app, "translate(810 470) scale(1.45)"); s.app.glowOn(1);
  s.B = el("g", {}, st); fBack(s.B); s.tun = tunnelG(s.B, 12, (e, i) => { el("circle", {r: 300, fill: "none", stroke: i % 2 ? "#c77dff" : "#7b2cbf", "stroke-width": 16, opacity: .8}, e);
    for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + i; tf(pStar(el("g", {}, e), 16, RAIN[(i + k) % 7]), `translate(${300 * Math.cos(a)} ${300 * Math.sin(a)})`); } });
  s.vig = vignette(s.B, "#ffd60a", .45); s.tag = fTag(st);
  s.run = t => { const t0 = SC.povDive.t0, D = SC.povDive.t1 - t0, u = (t - t0) / D; xVis(s.A, u < .55); xVis(s.B, u >= .55);
    const e = ease(clamp(u / .55)), z = Math.exp((SHORT ? 2.5 : 3.2) * e);   /* 12 Dec: a Short zooms less ("NEW VIDEO" was cut) */ tf(s.cam, `translate(810 480) scale(${z}) translate(${-lerp(810, SHORT ? 806 : 738, e)} ${-lerp(480, 352, e)})`); s.app.big.run(t); s.app.mini.run(t);
    runTunnel(s.tun, (t - t0) * .9, 420); fTagRun(s.tag, t, t0 + D * .55, SC.povDive.t1 + 3); };
  return s; })();

/* ======================================================================================================================
   2. povInside (j1): FIRST PERSON through the AI's dark library: shelf frames rush past, glowing sentences fly at us (near ones big and
   fast); a soft yellow edge says "this is you" -> on "It has read" OUTSIDE, pulled far back: a wall of millions of glowing sentences
   ("MILLIONS OF SENTENCES") -> on "But" a magnifying glass with a red cross: it does not look anything up. */
S.povInside = (() => { const s = scene("povInside", "#10002b", "#3c096c"), st = xWhole(s);
  s.A = el("g", {}, st); fBack(s.A, "#0b0020", "#3c096c");
  s.sh = tunnelG(s.A, 9, (e, i) => { el("rect", {x: -420, y: -260, width: 840, height: 520, rx: 10, fill: "none", stroke: "#5a189a", "stroke-width": 18}, e);
    for (let k = 0; k < 14; k++) { el("rect", {x: -414 + k * 2, y: -250 + k * 36, width: 22, height: 30, fill: RAIN[(k + i) % 7], opacity: .5}, e); el("rect", {x: 392 - k * 2, y: -250 + k * 36, width: 22, height: 30, fill: RAIN[(k + i + 3) % 7], opacity: .5}, e); } });
  s.fl = field(s.A, 30, 7, (e, i) => fStrip(e, i), .35); s.vig = vignette(s.A, "#ffd60a", .5);
  s.me = el("g", {}, s.A); el("rect", {x: -150, y: -60, width: 300, height: 120, rx: 36, fill: "#ffd60a", filter: "url(#blur)", opacity: .7}, s.me);
  el("rect", xA({x: -130, y: -52, width: 260, height: 104, rx: 30, fill: xYou, "stroke-width": 8}), s.me); xT(s.me, 0, 22, "you", 64, INK);
  s.B = el("g", {}, st); fBack(s.B, "#240046", "#5a189a"); s.wall = el("g", {}, s.B);
  for (let r = 0; r < 26; r++) for (let c = 0; c < 9; c++) { const x = -260 + c * 260 + (r % 2) * 120, y = -100 + r * 46; const w = 200 + ((r * 7 + c * 13) % 5) * 12;
    el("rect", {x: x - w / 2, y: y - 14, width: w, height: 28, rx: 10, fill: ["#7b2cbf", "#9d4edd", "#5a189a", "#c77dff"][(r + c) % 4], opacity: .75}, s.wall); }
  s.cB = chip(s.B, "📚 MILLIONS OF SENTENCES", "#3c096c", {fs: 60});
  s.C = el("g", {}, st); fBack(s.C, "#1b1b3a", "#3c096c"); s.mag = el("g", {}, s.C); el("circle", xA({cx: -40, cy: -40, r: 150, fill: "#e0fbfc", "fill-opacity": .35, "stroke-width": 26}), s.mag);
  el("circle", {cx: -40, cy: -40, r: 150, fill: "none", stroke: "#adb5bd", "stroke-width": 12}, s.mag); el("path", {d: "M70 70 L220 220", stroke: INK, "stroke-width": 64, "stroke-linecap": "round"}, s.mag); el("path", {d: "M70 70 L220 220", stroke: "#7f5539", "stroke-width": 40, "stroke-linecap": "round"}, s.mag);
  s.x = xCross(s.C, 150); s.cC = chip(s.C, "It never looks anything up", "#e63946", {fs: 52});
  s.tag = fTag(st);
  s.run = t => { const a = (w, f) => xW("j1", w, f), t0 = SC.povInside.t0, tB = a("it", .55) - .1, tC = a("but", .82) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    runTunnel(s.sh, (t - t0) * .32, 560); flyField(s.fl, (t - t0) * .16, 1000); tf(s.me, `translate(810 ${780 + 6 * Math.sin(t * 2)})`);
    const kb = ease(ramp(t, tB, tC + .5)); tf(s.wall, `translate(810 480) scale(${lerp(1.25, .95, kb)}) translate(-810 -480)`); popAt(s.cB, 810, 480, t, a("millions", .6));
    tf(s.mag, `translate(760 470) scale(${Math.max(0, pop(t, tC + .05))})`); tf(s.x, `translate(720 430) scale(${Math.max(0, pop(t, a("look", .9)))})`); popAt(s.cC, 810, 780, t, a("anything", .92) - .2);
    fTagRun(s.tag, t, t0 - .5, tB); };
  return s; })();

/* ======================================================================================================================
   3. povGuess (j2, j3, j4): FIRST PERSON on a path of word stones into the dark. It guesses the next word: a blank stone "?" and three
   guess bars -> on "Like" side-on: TWINKLE, TWINKLE, LITTLE, then the blank with the bars star / car / bat; on "star" the tallest bar
   wins and STAR lights (sparkle) -> j3 (silent): a new sentence lights stone by stone, each with its tall guess bar: MAGNETS STICK TO ALL
   METALS -> j4: the sentence shines, sure of itself -> on "lots" flash cards of steel things that do stick (fridge door, paper clip,
   nail: the thing's name above, "steel" below) -> on "But" the big empty box: CHECKED BY A SCIENTIST? */
S.povGuess = (() => { const s = scene("povGuess", "#10002b", "#3c096c"), st = xWhole(s);
  s.A = el("g", {}, st); fBack(s.A, "#0b0020", "#3c096c"); s.road = el("g", {}, s.A);
  s.stA = [e20Stone(s.road, "?", "#5a189a")]; s.lA = g19Label(s.A, "🎲 which word comes next?", PUR, 50);
  s.barA = e20Bars(s.A, [["?", .9, "#c77dff"], ["?", .55, "#9d4edd"], ["?", .3, "#7b2cbf"]], 220);
  s.B = el("g", {}, st); fBack(s.B, "#240046", "#5a189a"); s.stB = ["TWINKLE,", "TWINKLE,", "LITTLE", "?"].map((w, i) => e20Stone(s.B, w, i === 3 ? "#ffd60a" : "#5a189a"));
  s.barB = e20Bars(s.B, [["star", .95, "#ffd60a"], ["car", .22, "#9d4edd"], ["bat", .14, "#7b2cbf"]], 300); s.starW = xWord(s.B, "STAR!", "#ffd60a", 110); s.spB = []; for (let i = 0; i < 10; i++) s.spB.push(pStar(el("g", {}, s.B), 22, RAIN[i % 7]));
  s.C = el("g", {}, st); fBack(s.C, "#03045e", "#3a0ca3"); s.stC = ["MAGNETS", "STICK", "TO", "ALL", "METALS"].map(w => e20Stone(s.C, w, "#3a0ca3"));
  s.barC = s.stC.map((g, i) => { const b = el("rect", xA({x: -24, y: 0, width: 48, height: 0, rx: 10, fill: "#ffd60a", "stroke-width": 5}), s.C); b.v = [.85, .8, .95, .7, .9][i]; return b; });
  s.D = el("g", {}, st); fBack(s.D, "#3c096c", "#7b2cbf"); s.rays = el("g", {}, s.D); for (let i = 0; i < 16; i++) el("path", {d: `M0 0 L${Math.cos(i * Math.PI / 8 - .1) * 1300} ${Math.sin(i * Math.PI / 8 - .1) * 1300} L${Math.cos(i * Math.PI / 8 + .1) * 1300} ${Math.sin(i * Math.PI / 8 + .1) * 1300} Z`, fill: "#fff", opacity: .08}, s.rays);
  s.head = el("g", {}, s.D); xT(s.head, 0, -40, "MAGNETS STICK TO", 104, "#fff"); xT(s.head, 0, 100, "ALL METALS!", 140, "#ffd60a");
  s.sure = el("g", {}, s.D); el("rect", xA({x: -170, y: -50, width: 340, height: 100, rx: 50, fill: "#ffd60a", "stroke-width": 7}), s.sure); xT(s.sure, 0, 20, "SOUNDS RIGHT!", 50, INK);
  s.E = el("g", {}, st); xBg(s.E, xGrad([[0, "#fff3c4"], [1, "#ffd166"]]));
  s.cards = [["fridge door", 0], ["paper clip", 1], ["nail", 2]].map(([n, k], i) => { const g = el("g", {}, s.E); el("rect", xA({x: -220, y: -260, width: 440, height: 520, rx: 30, fill: "#fff", "stroke-width": 8, filter: "url(#sh)"}), g);
    const pic = el("g", {transform: "translate(0 -60)"}, g);
    if (k === 0) { el("rect", xA({x: -110, y: -150, width: 220, height: 290, rx: 18, fill: "#e9ecef", "stroke-width": 6}), pic); el("rect", xA({x: 70, y: -60, width: 16, height: 90, rx: 8, fill: SIL2, "stroke-width": 4}), pic); tf(e20FridgeMag(pic), "translate(-30 -40) scale(.7)"); }
    if (k === 1) { tf(e20Clip(pic), "translate(0 30) scale(1.6)"); const m = e20Magnet(pic, .7); tf(m, "translate(10 -90)"); }
    if (k === 2) { el("path", xA({d: "M-120 20 H90 L120 30 L90 40 H-120 Z", fill: "#ced4da", "stroke-width": 6}), pic); el("rect", xA({x: -140, y: 0, width: 26, height: 60, rx: 6, fill: "#adb5bd", "stroke-width": 6}), pic); const m = e20Magnet(pic, .7); tf(m, "translate(-20 -110)"); }
    const r = e20Rows(g, n, "steel", INK, "#457b9d", SHORT ? 56 : 48, SHORT ? 52 : 44);   /* 12 Dec: 36 px+ in a Short */ tf(r, "translate(0 160) scale(.95)"); return g; });
  s.F = el("g", {}, st); fBack(s.F, "#1b1b3a", "#3c096c"); s.box = e20CheckBox(s.F); s.box.w2 = ("CHECKED BY A SCIENTIST?".length * 34 + 220) / 2 - 100; s.qF = xT(s.F, 0, 0, "?", 200, "#ffd60a");
  s.tag = fTag(st);
  s.run = t => { const a = (w, f) => xW("j2", w, f), b = (w, f) => xW("j4", w, f), t0 = SC.povGuess.t0, tB = a("like", .5) - .1, s3 = xSeg("j3"), tC = s3 ? s3.t0 - .3 : 1e9, tD = b("magnets", .02) - .3, tE = b("lots", .45) - .1, tF = b("but", .85) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, xIn(t, tD, tE)); xVis(s.E, xIn(t, tE, tF)); xVis(s.F, t >= tF);
    // A: first person along the path (we glide forward a little); the blank's guess bars wiggle as it guesses
    tf(s.stA[0], `translate(810 700) scale(${1.3 * Math.max(0, pop(t, t0 + .1))})`); op(s.stA[0].gl, .5 + .4 * Math.sin(t * 4)); popAt(s.lA, 810, 160, t, a("word", .3));
    s.barA.b.forEach((b, i) => { b.v = [.9, .55, .3][(i + Math.floor((t - t0) * 1.6)) % 3]; }); tf(s.barA, "translate(810 560) scale(1.1)"); s.barA.k(ramp(t, t0 + .2, t0 + .6));
    // B: side-on: the words land on Heart's words; on "star" the tallest bar wins
    const W = ["twinkle", "twinkle#2", "little"]; s.stB.forEach((g, i) => { const tw = i < 3 ? a(W[i], .6 + i * .08) : a("little", .8) + .4; const x = SHORT ? 384 + i * 262 : 330 + i * 297; tf(g, `translate(${x} 700) scale(${(SHORT ? .6 : .68) * Math.max(0, pop(t, tw - .1))})`); });
    const tS = a("star", .95); s.stB[3].t.textContent = t > tS ? "STAR" : "?"; op(s.stB[3].gl, t > tS ? .9 : 0);
    tf(s.barB, SHORT ? "translate(1170 540) scale(.9)" : "translate(1221 560) scale(.72)");   /* 12 Dec: the row fits a Short (TWINKLE was cut off) */ s.barB.k(ramp(t, a("little", .8), tS)); op(s.barB, 1 - ramp(t, tS + .8, tS + 1.1));
    xWordRun(s.starW, 810, 250, t, tS, 9, -6); s.spB.forEach((e, i) => { const q = clamp((t - tS) / 1.2), an = i / 10 * Math.PI * 2; tf(e, `translate(${(SHORT ? 1170 : 1221) + Math.cos(an) * 260 * q} ${700 + Math.sin(an) * 200 * q}) scale(${1 - q})`); op(e, t > tS && q < 1 ? 1 : 0); });
    // C: the made-up sentence lights stone by stone (silent), each with its tall guess bar
    const c0 = s3 ? s3.t0 : 1e9, cSc = SHORT ? .6 : .65, cW = s.stC.map(g => g.w * cSc), cT = cW.reduce((u, v) => u + v, 0) + 15 * (cW.length - 1);   /* 12 Dec: in a Short the row is packed by width so MAGNETS and METALS stay inside the frame */
    s.stC.forEach((g, i) => { const ti = c0 + .1 + i * .4, x = SHORT ? 810 - cT / 2 + cW.slice(0, i).reduce((u, v) => u + v + 15, 0) + cW[i] / 2 : 320 + i * 245, y = 680 - i * 40; tf(g, `translate(${x} ${y}) scale(${cSc * Math.max(0, pop(t, ti))})`); op(g.gl, t > ti ? .8 : 0);
      const h = 220 * s.barC[i].v * ease(ramp(t, ti, ti + .35)); set(s.barC[i], "x", x - 24); set(s.barC[i], "y", y - 46 - h); set(s.barC[i], "height", Math.max(.1, h)); });
    // D: the sentence, sure of itself
    tf(s.rays, `translate(810 480) rotate(${t * 12})`); tf(s.head, `translate(810 ${400}) scale(${Math.max(0, pop(t, tD + .25, .5))})`); popAt(s.sure, 810, 760, t, b("right", .3));
    // E: flash cards of steel things
    s.cards.forEach((g, i) => popAt(g, 430 + i * 380, 470, t, tE + .05 + i * .3, .88));
    // F: nobody checked
    popAt(s.box, 810, 470, t, tF + .1); tf(s.qF, `translate(${810 + s.box.w2} ${470}) scale(${.55 * Math.max(0, pop(t, b("checked", .95))) * (1 + .05 * Math.sin(t * 5))})`);
    fTagRun(s.tag, t, t0 - .3, tD); };
  return s; })();

/* ======================================================================================================================
   4. povPost (j5 silent, j6): ZIP! the sentence snaps into a video: a computer voice wave and a picture; stamp "POSTED! 0:07"
   -> on "In seconds" the video on the made-up app (the badge "NEW VIDEO · just now") -> on "Other" copies multiply like tiles, view
   counters spinning up -> on "Off" one tile rushes at us. */
S.povPost = (() => { const s = scene("povPost", "#240046", "#5a189a"), st = xWhole(s);
  s.A = el("g", {}, st); fBack(s.A, "#240046", "#7b2cbf"); s.vid = el("g", {}, s.A); el("rect", xA({x: -520, y: -300, width: 1040, height: 600, rx: 40, fill: "#10002b", "stroke-width": 10}), s.vid);
  el("rect", {x: -500, y: -280, width: 1000, height: 560, rx: 28, fill: xGrad([[0, "#9d4edd"], [1, "#3c096c"]])}, s.vid); s.sent = xT(s.vid, -20, -150, "Magnets stick to all metals!", 56, "#fff");
  s.wave = el("path", {d: "", fill: "none", stroke: "#ffd60a", "stroke-width": 10, "stroke-linecap": "round", "stroke-linejoin": "round"}, s.vid);
  s.pic = el("g", {}, s.vid); const m = e20Magnet(s.pic, 1.1); tf(m, "translate(-260 60)"); [[-60, 120], [60, 100], [180, 130]].forEach(([x, y], i) => { const c = [e20Clip, e20DrinkCan, e20Sardine][i](el("g", {}, s.pic)); tf(c, `translate(${x + 80} ${y + 40}) scale(.75)`); });
  s.robo = e20Robot(s.vid); tf(s.robo, "translate(440 -220) scale(.2)");
  s.watch = el("g", {}, s.A); el("circle", xA({r: 110, fill: "#fff", "stroke-width": 9}), s.watch); el("rect", xA({x: -26, y: -150, width: 52, height: 40, rx: 8, fill: SIL2, "stroke-width": 6}), s.watch); s.hand = el("path", {d: "M0 0 V-80", stroke: "#e63946", "stroke-width": 12, "stroke-linecap": "round"}, s.watch); xT(s.watch, 0, 70, "0:07", SHORT ? 58 : 46, INK);
  s.stamp = e20Stamp(s.A, "POSTED!", "#7b2cbf");
  s.B = el("g", {}, st); e20Living(s.B, {day: true}); s.appB = e20App(s.B, {tip: ["Magnets stick", "to all metals!"], badge: "NEW VIDEO · just now"}); s.waveB = el("path", {d: "", fill: "none", stroke: PUR, "stroke-width": 12, "stroke-linecap": "round"}, s.B);
  s.lbB = [g19Label(s.B, "🔊 a computer voice", PUR2, 46), g19Label(s.B, "🖼️ pictures", PUR2, 46)];
  s.C = el("g", {}, st); fBack(s.C, "#10002b", "#3c096c"); s.grid = el("g", {}, s.C); s.tiles = [];
  for (let r = 0; r < 7; r++) for (let c = 0; c < 9; c++) { const g = el("g", {}, s.grid), i = r * 9 + c; el("rect", xA({x: -110, y: -80, width: 220, height: 160, rx: 18, fill: "#faf5ff", "stroke-width": 5}), g);
    el("rect", {x: -100, y: -70, width: 200, height: 92, rx: 10, fill: ["#7b2cbf", "#9d4edd", "#5a189a", "#c77dff"][i % 4]}, g); xT(g, 0, -34, "MAGNETS STICK", 22, "#fff", {"stroke-width": 4}); xT(g, 0, -6, "TO ALL METALS!", 22, "#ffd60a", {"stroke-width": 4});
    el("circle", {cx: -80, cy: 50, r: 16, fill: RAIN[(i * 3) % 7], stroke: INK, "stroke-width": 3}, g); g.n = tx(g, {x: -54, y: 60, "font-size": 26, "font-weight": 700, fill: INK}, ""); g.r = r; g.c = c; g.i = i; s.tiles.push(g); }
  s.cC = chip(s.C, "📋 COPIED AGAIN AND AGAIN", "#e63946", {fs: 50});
  s.tag = fTag(st);
  s.run = t => { const a = (w, f) => xW("j6", w, f), s5 = xSeg("j5"), t5 = s5 ? s5.t0 : SC.povPost.t0, tB = a("in", .02) - .2, tC = a("other", .5) - .1, tO = a("off", .9) - .1;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, t >= tC);
    // A: ZIP! (silent)
    tf(s.vid, `translate(${lerp(-900, 810, ease(ramp(t, t5, t5 + .3)))} 440) scale(.95)`); op(s.sent, 1);
    let d = ""; for (let i = 0; i <= 50; i++) { const x = -420 + i * 840 / 50, amp = 40 * ramp(t, t5 + .5, t5 + .8) * Math.sin(i * .9 + t * 18) * Math.sin(i / 50 * Math.PI); d += (i ? "L" : "M") + x.toFixed(0) + " " + (-60 + amp).toFixed(1); } set(s.wave, "d", d);
    tf(s.pic, `translate(0 ${80 * (1 - ease(ramp(t, t5 + .6, t5 + .9)))}) scale(${ease(ramp(t, t5 + .6, t5 + .9))})`); s.robo.run(t);
    tf(s.watch, `translate(1250 190) scale(${Math.max(0, pop(t, t5 + .2)) * .8})`); tf(s.hand, `rotate(${clamp((t - t5) / 1.2) * 360 * 1.2})`); xStampRun(s.stamp, 1040, 700, t, t5 + 1.2, -8);
    // B: the made-up app: the voice and the pictures are added
    tf(s.appB, "translate(810 470) scale(1.08)"); s.appB.glowOn(.8); s.appB.big.run(t); s.appB.mini.run(t);
    let d2 = ""; for (let i = 0; i <= 40; i++) { const x = 1100 + i * 9, amp = 50 * ramp(t, a("voice", .3), a("voice", .3) + .3) * Math.sin(i * .8 + t * 16) * Math.sin(i / 40 * Math.PI); d2 += (i ? "L" : "M") + x.toFixed(0) + " " + (300 + amp).toFixed(1); } set(s.waveB, "d", d2);
    popAt(s.lbB[0], 1280, 200, t, a("voice", .3)); popAt(s.lbB[1], 340, 640, t, a("pictures", .4));
    // C: the copies multiply (the grid opens out from one tile), the view counters spin up; on "Off" one tile rushes at us
    const kk = ease(ramp(t, tC, a("again#2", .8) + .2)), zo = t > tO ? Math.exp(3 * ease(ramp(t, tO, tO + .8))) : 1;
    tf(s.grid, `translate(810 470) scale(${lerp(2.4, .78, kk) * zo}) translate(${-(4 * 250 - 1000)} ${-(3 * 190 - 570)})`);
    s.tiles.forEach(g => { const dd = Math.hypot(g.c - 4, g.r - 3), ta = tC + dd * .32 * (1 - .4 * kk); tf(g, `translate(${g.c * 250 - 1000} ${g.r * 190 - 570}) scale(${Math.max(0, pop(t, ta, .35))})`);
      g.n.textContent = "👁 " + Math.floor(Math.max(0, t - ta) * (900 + g.i * 37)).toLocaleString("en-US"); });
    popAt(s.cC, 810, 470, t, a("again", .7)); op(s.cC, t < tO ? 1 : 0);
    fTagRun(s.tag, t, t5 - .3, SC.povPost.t1 + 1); };
  return s; })();

/* ======================================================================================================================
   5. povCable (j7, silent): FIRST PERSON racing down a glowing cable (rings and light streaks rush past) -> out of Pip's phone: DING!
   Pip's face, surprised, lit by the screen; the buddies are back to normal size. */
S.povCable = (() => { const s = scene("povCable", "#03045e", "#3a0ca3"), st = xWhole(s);
  s.A = el("g", {}, st); fBack(s.A, "#03045e", "#240046"); s.tun = tunnelG(s.A, 14, (e, i) => { el("circle", {r: 300, fill: "none", stroke: i % 3 ? "#4cc9f0" : "#c77dff", "stroke-width": 22, opacity: .85}, e);
    for (let k = 0; k < 4; k++) { const a = k / 4 * Math.PI * 2 + i * .7; el("path", {d: `M${260 * Math.cos(a)} ${260 * Math.sin(a)} L${300 * Math.cos(a)} ${300 * Math.sin(a)}`, stroke: "#fff", "stroke-width": 10, "stroke-linecap": "round"}, e); } });
  s.streak = field(s.A, 24, 19, (e, i) => el("path", {d: "M0 -60 V60", stroke: i % 2 ? "#4cc9f0" : "#e0aaff", "stroke-width": 10, "stroke-linecap": "round"}, e), .3);
  s.me = el("g", {}, s.A); el("rect", {x: -150, y: -60, width: 300, height: 120, rx: 36, fill: "#ffd60a", filter: "url(#blur)", opacity: .7}, s.me); el("rect", xA({x: -130, y: -52, width: 260, height: 104, rx: 30, fill: xYou, "stroke-width": 8}), s.me); xT(s.me, 0, 22, "you", 64, INK);
  s.B = el("g", {}, st); e20Living(s.B, {sofa: "#6d597a"}); s.glB = e20Glow(s.B, 640, 480); s.pip = xBud(s.B, "pip"); s.app = e20App(s.B, {tip: ["Wrap your ice", "in a cloth!"], badge: "NEW VIDEO · just now"});
  s.ding = xWord(s.B, "DING!", "#ffd60a", 130); s.sh = pShock(s.B);
  s.run = t => { const t0 = SC.povCable.t0, D = SC.povCable.t1 - t0, u = (t - t0) / D; xVis(s.A, u < .62); xVis(s.B, u >= .62);
    runTunnel(s.tun, (t - t0) * 1.6, 460); flyField(s.streak, (t - t0) * 1.2, 1100); tf(s.me, `translate(810 ${900 + 5 * Math.sin(t * 9)}) scale(${1 - .4 * ramp(u, .4, .62)})`);
    const tb = t0 + D * .62; xShow(s.pip, 620, 1000, 620, "surprised", t); tf(s.glB, "translate(700 560)"); op(s.glB, .9); tf(s.app, `translate(1250 560) scale(${1.05 * Math.max(0, pop(t, tb - .05, .35))}) rotate(-6)`); s.app.glowOn(1); s.app.big.run(t); s.app.mini.run(t);
    xWordRun(s.ding, 1250, 120, t, tb + .05, 5, -6); s.sh.at(1250, 560, ramp(t, tb, tb + .6) * 700, t > tb ? 1 - ramp(t, tb, tb + .6) : 0, 30); };
  return s; })();
