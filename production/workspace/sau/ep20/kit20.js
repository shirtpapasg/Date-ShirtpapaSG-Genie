/* ep20/kit20.js: EP20's own drawings ("True or fake?! Can you trust an AI science channel?"). Load after ep20/lib20.js.
   The made-up channel "Sure-O-Matic Science": a shiny purple-and-silver robot head with a tick-shaped grin and one light-bulb antenna,
   the tagline "100% SURE!", a "NEW VIDEO · 2 min ago" badge. Purple and silver only: no red play button, no real platform's logo,
   layout or icons (a plain phone video app of our own). Rule 9: the fair-test props are true to life (a sardine can and a paper clip are
   steel, a drink can is aluminium, the wire is copper); the Empire State Building is drawn to scale (381 m to the roof, 443 m to the tip
   of the mast). Rule 3: gentle; nothing a child could copy that is unsafe. Every frame depends only on t. */

const PUR = "#7b2cbf", PUR2 = "#5a189a", PUR3 = "#9d4edd", LIL = "#e0aaff", SIL = "#dee2e6", SIL2 = "#adb5bd";
// where each scene sits in a Short (1080 x 1920): the scene point (cx, cy) goes to the box centre at scale k
Object.assign(xFIT, {povDive: [810, 480, .95], povInside: [810, 480, .95], povGuess: [810, 470, .95], povPost: [810, 470, .9], magnetTest: [810, 470, .95],
  picnic: [810, 520, .9], iceTest: [810, 470, .98], iceWhy: [810, 470, .95], watchS: [810, 480, .9], subx: [810, 330, .74]});

/* ---------- the robot logo: head about 320 wide, centred at (0, 0); g.run(t, a): the antenna bulb blinks; g.grin can be swapped */
function e20Robot(p, o = {}) { const g = el("g", {}, p);
  g.ant = el("g", {}, g); el("path", {d: "M0 -150 V-212", stroke: INK, "stroke-width": 18, "stroke-linecap": "round"}, g.ant); el("path", {d: "M0 -150 V-212", stroke: SIL, "stroke-width": 8, "stroke-linecap": "round"}, g.ant);
  g.glow = el("circle", {cx: 0, cy: -248, r: 62, fill: "#ffe066", filter: "url(#blur)", opacity: 0}, g.ant);
  el("rect", xA({x: -17, y: -228, width: 34, height: 22, rx: 5, fill: SIL2, "stroke-width": 5}), g.ant);
  g.bulb = el("path", xA({d: "M-26 -240 A30 30 0 1 1 26 -240 Q20 -228 17 -226 H-17 Q-20 -228 -26 -240 Z", fill: "#fff3b0", "stroke-width": 5}), g.ant);
  el("path", {d: "M-10 -252 q10 -12 20 0", stroke: "#f4a261", "stroke-width": 4, fill: "none"}, g.ant);
  [-1, 1].forEach(sx => { el("rect", xA({x: sx * 168 - 24, y: -58, width: 48, height: 116, rx: 20, fill: SIL, "stroke-width": 7}), g); el("circle", {cx: sx * 168, cy: 0, r: 10, fill: PUR}, g); });
  el("rect", xA({x: -160, y: -152, width: 320, height: 286, rx: 76, fill: xGrad([[0, "#b15cf0"], [.55, PUR], [1, PUR2]]), "stroke-width": 9}), g);
  el("path", {d: "M-118 -118 Q-60 -142 18 -132", stroke: "#fff", "stroke-width": 13, opacity: .55, fill: "none", "stroke-linecap": "round"}, g);
  el("rect", xA({x: -122, y: -96, width: 244, height: 196, rx: 56, fill: xGrad([[0, "#ffffff"], [1, "#ced4da"]]), "stroke-width": 7}), g);
  g.eyes = el("g", {}, g); [-56, 56].forEach(x => { el("circle", xA({cx: x, cy: -30, r: 31, fill: "#fff", "stroke-width": 6}), g.eyes); el("circle", {cx: x + 4, cy: -26, r: 16, fill: INK}, g.eyes); el("circle", {cx: x + 10, cy: -33, r: 5.5, fill: "#fff"}, g.eyes); });
  g.grin = el("g", {}, g); const d = "M-64 28 L-18 68 L72 6";
  el("path", {d, fill: "none", stroke: INK, "stroke-width": 26, "stroke-linecap": "round", "stroke-linejoin": "round"}, g.grin); el("path", {d, fill: "none", stroke: PUR3, "stroke-width": 11, "stroke-linecap": "round", "stroke-linejoin": "round"}, g.grin);
  [-1, 1].forEach(sx => el("ellipse", {cx: sx * 90, cy: 30, rx: 18, ry: 10, fill: "#ff8fab", opacity: .6}, g));
  g.run = (t, ph = 0) => { const on1 = ((t + ph) % 1.6) < .8; op(g.glow, on1 ? .85 : .15); set(g.bulb, "fill", on1 ? "#ffe066" : "#fff3b0"); };
  g.run(0); return g; }
// the channel's name plate: the robot in a purple disc, "SURE-O-MATIC SCIENCE", the tagline "100% SURE!"
function e20Logo(p, o = {}) { const g = el("g", {}, p);
  el("circle", xA({r: 250, fill: xGrad([[0, "#3c096c"], [1, "#240046"]], "radialGradient", {cx: .5, cy: .4, r: .7}), "stroke-width": 10}), g); el("circle", {r: 228, fill: "none", stroke: SIL, "stroke-width": 8}, g);
  g.r = e20Robot(g); tf(g.r, "translate(0 40) scale(.72)");
  g.name = el("g", {transform: "translate(0 330)"}, g); xT(g.name, 0, 0, "SURE-O-MATIC", 104, "#fff", {"letter-spacing": 4, "stroke-width": 18});
  xT(g.name, 0, 92, "SCIENCE", 70, LIL, {"letter-spacing": 18, "stroke-width": 14});
  g.tag = el("g", {transform: "translate(250 -200) rotate(12)"}, g); el("rect", xA({x: -150, y: -46, width: 300, height: 92, rx: 46, fill: "#ffd60a", "stroke-width": 7}), g.tag); xT(g.tag, 0, 20, "100% SURE!", 52, INK);
  return g; }

/* ---------- a phone (portrait, as g19Phone: screen 300 x 520 at the centre) showing the made-up app.
   g.setTip(lines, col): the tip's words; g.badge: the badge text node; g.v: the video area group; g.glowOn(k) */
function e20App(p, o = {}) { const g = el("g", {}, p);
  g.halo = el("rect", {x: -260, y: -400, width: 520, height: 800, rx: 120, fill: o.halo || "#c77dff", filter: "url(#blur)", opacity: 0}, g);
  const ph = g19Phone(g); g.ph = ph; const S = ph.scr;
  el("rect", {x: -150, y: -260, width: 300, height: 520, fill: "#faf5ff"}, S);
  el("rect", {x: -150, y: -260, width: 300, height: 70, fill: PUR2}, S);
  const mini = e20Robot(S); tf(mini, "translate(-112 -222) scale(.12)"); g.mini = mini;
  tx(S, {x: -86, y: -222, "font-size": 25, "font-weight": 700, fill: "#fff", "letter-spacing": 1}, "SURE-O-MATIC");
  tx(S, {x: -86, y: -199, "font-size": 15, "font-weight": 700, fill: LIL, "letter-spacing": 5}, "SCIENCE");
  g.v = el("g", {}, S); el("rect", {x: -150, y: -190, width: 300, height: 175, fill: xGrad([[0, "#9d4edd"], [1, "#3c096c"]])}, g.v);
  const big = e20Robot(g.v); tf(big, "translate(-50 -96) scale(.3)"); g.big = big;
  const st = el("g", {transform: "translate(70 -120) rotate(10)"}, g.v); el("rect", xA({x: -62, y: -20, width: 124, height: 40, rx: 20, fill: "#ffd60a", "stroke-width": 4}), st); xT(st, 0, 9, "100% SURE!", 21, INK);
  el("rect", {x: -150, y: -21, width: 300, height: 6, fill: "#3c096c"}, g.v); g.prog = el("rect", {x: -150, y: -21, width: 120, height: 6, fill: LIL}, g.v);
  g.bg = el("g", {transform: "translate(0 22)"}, S); el("rect", xA({x: -138, y: -20, width: 276, height: 40, rx: 20, fill: "#ffd60a", "stroke-width": 4}), g.bg);
  g.badge = tx(g.bg, {x: 0, y: 9, "text-anchor": "middle", "font-size": 21, "font-weight": 700, fill: INK}, o.badge || "NEW VIDEO · 2 min ago");
  g.tipG = el("g", {}, S); g.lines = [0, 1, 2, 3].map(i => tx(g.tipG, {x: 0, y: 84 + i * 40, "text-anchor": "middle", "font-size": 31, "font-weight": 700, fill: INK}, ""));
  g.mark = el("g", {}, S);
  g.setTip = (L, col = INK, fs = 31) => g.lines.forEach((e, i) => { e.textContent = L[i] || ""; set(e, "fill", col); set(e, "font-size", fs); set(e, "y", 84 + i * fs * 1.28 + (4 - L.length) * fs * .5); });
  g.glowOn = k => op(g.halo, .75 * k);
  if (o.tip) g.setTip(o.tip); return g; }
// a notification banner (drops in on a DING): the mini robot, the channel's name, a line of text
function e20Notif(p, text, w = 560) { const g = el("g", {}, p);
  el("rect", xA({x: -w / 2, y: -58, width: w, height: 116, rx: 28, fill: "#ffffff", "stroke-width": 6, filter: "url(#sh)"}), g);
  const r = e20Robot(g); tf(r, `translate(${-w / 2 + 62} 6) scale(.16)`); el("circle", {cx: -w / 2 + 62, cy: 2, r: 44, fill: "none", stroke: PUR, "stroke-width": 5}, g);
  tx(g, {x: -w / 2 + 122, y: -14, "font-size": 26, "font-weight": 700, fill: PUR2, "letter-spacing": 1}, "SURE-O-MATIC SCIENCE");
  g.t = tx(g, {x: -w / 2 + 122, y: 28, "font-size": 30, "font-weight": 700, fill: INK}, text); return g; }

/* ---------- an HDB living room at night: blue walls, a window onto the next HDB blocks with lit windows, a sofa, a floor fan.
   The buddies sit on the sofa (seat line y = 820). g.room: the room group; g.dark: a dark veil the phone glow cuts through. */
function e20Living(p, o = {}) { const g = el("g", {}, p);
  xBg(g, xGrad([[0, o.day ? "#f6e8c3" : "#2b3a67"], [1, o.day ? "#e8d5a8" : "#1c2541"]]));
  el("rect", {x: -700, y: 880, width: 3300, height: SHORT ? 1600 : 600, fill: o.day ? "#c99a6b" : "#4a3428"}, g);
  for (let i = 0; i < 14; i++) el("path", {d: `M${-200 + i * 150} 880 L${-420 + i * 190} 1100`, stroke: o.day ? "#b4855a" : "#3b281e", "stroke-width": 4}, g);
  // the window and the next blocks
  const w = el("g", {transform: "translate(1330 330)"}, g); el("rect", xA({x: -330, y: -260, width: 660, height: 470, rx: 10, fill: "#e9ecef", "stroke-width": 9}), w);
  const c = xClip(w, ["rect", {x: -312, y: -242, width: 624, height: 434}]); xBg(c, xGrad(o.day ? [[0, "#8ecae6"], [1, "#e0fbfc"]] : [[0, "#0b1340"], [1, "#2c3e78"]]));
  [[-250, -120, 170, 420, "#f1faee"], [-40, -40, 150, 380, "#e5e5e5"], [160, -160, 190, 460, "#ffe5d9"]].forEach(([x, y, bw, bh, col], i) => {
    el("rect", {x, y, width: bw, height: bh, fill: o.day ? col : "#1d2a5c"}, c); el("rect", {x, y: y - 14, width: bw, height: 14, fill: o.day ? ["#e76f51", "#2a9d8f", "#457b9d"][i] : "#16204a"}, c);
    for (let r = 0; r < 12; r++) for (let k = 0; k < 4; k++) { const lit = ((r * 7 + k * 3 + i * 5) % 5) < 2;
      el("rect", {x: x + 12 + k * bw / 4.3, y: y + 14 + r * 32, width: bw / 7, height: 16, fill: o.day ? "#a8dadc" : (lit ? "#ffd166" : "#2e3b70"), opacity: o.day ? .8 : 1}, c); } });
  el("path", {d: "M0 -242 V192 M-312 -30 H312", stroke: "#e9ecef", "stroke-width": 12}, w);
  g.curtL = el("path", xA({d: "M-350 -280 Q-300 -60 -340 230 H-250 Q-220 -60 -260 -280 Z", fill: "#e5989b", "stroke-width": 6}), w);
  g.curtR = el("path", xA({d: "M350 -280 Q300 -60 340 230 H250 Q220 -60 260 -280 Z", fill: "#e5989b", "stroke-width": 6}), w); g.win = w;
  // a framed picture and a clock on the wall
  el("rect", xA({x: 60, y: 140, width: 190, height: 140, rx: 8, fill: "#ffd6a5", "stroke-width": 7}), g); el("path", {d: "M80 260 L130 200 L170 240 L200 210 L235 260 Z", fill: "#52b788"}, g);
  // the sofa (front view), seat at y = 820
  const so = el("g", {transform: `translate(${o.sofaX || 620} 0)`}, g); g.sofa = so;
  el("rect", xA({x: -520, y: 540, width: 1040, height: 260, rx: 70, fill: o.sofa || "#3d5a80", "stroke-width": 9}), so);
  el("rect", xA({x: -560, y: 700, width: 1120, height: 200, rx: 50, fill: "#4f6d9a", "stroke-width": 9}), so);
  [-1, 1].forEach(sx => el("rect", xA({x: sx > 0 ? 450 : -610, y: 640, width: 160, height: 260, rx: 60, fill: "#34506f", "stroke-width": 9}), so));
  el("path", {d: "M-480 760 H480", stroke: "#34506f", "stroke-width": 8, opacity: .7}, so);
  g.dark = el("rect", {x: -700, y: -900, width: 3300, height: 3000, fill: "#0a0a2a", opacity: o.day ? 0 : .38}, g);
  return g; }
// a purple glow that a phone screen throws on faces (put it above the buddies; k 0..1)
function e20Glow(p, rx = 520, ry = 420, col = "#c77dff") { return el("ellipse", {rx, ry, fill: xGrad([[0, col, .55], [.55, col, .22], [1, col, 0]], "radialGradient", {cx: .5, cy: .5, r: .5}), opacity: 0}, p); }

/* ---------- fair-test props (one kind of label per row, rule 10) */
// an ice cube in three-quarter view, s = edge in px; g.melt(k): 0 a cube, 1 a puddle with a sliver
function e20Ice(p, s = 120) { const g = el("g", {}, p);
  g.pud = el("ellipse", {cx: 0, cy: 0, rx: s * .2, ry: s * .07, fill: "#90e0ef", stroke: "#48a9c5", "stroke-width": 4, opacity: .85}, g);
  g.cube = el("g", {}, g); const C = g.cube, d = s * .35;
  el("path", xA({d: `M${-s / 2} 0 V${-s} L${-s / 2 + d} ${-s - d * .6} H${s / 2 + d} V${-d * .6} L${s / 2} 0 Z`, fill: "#bde0fe", "stroke-width": 5}), C);
  el("path", {d: `M${-s / 2} ${-s} L${-s / 2 + d} ${-s - d * .6} H${s / 2 + d} L${s / 2} ${-s} Z`, fill: "#f1faff", stroke: INK, "stroke-width": 5, "stroke-linejoin": "round"}, C);
  el("path", {d: `M${s / 2} 0 V${-s} L${s / 2 + d} ${-s - d * .6} V${-d * .6} Z`, fill: "#a2d2ff", stroke: INK, "stroke-width": 5, "stroke-linejoin": "round"}, C);
  el("rect", {x: -s / 2, y: -s, width: s, height: s, fill: "#caf0f8", stroke: INK, "stroke-width": 5}, C);
  el("path", {d: `M${-s * .35} ${-s * .78} L${-s * .1} ${-s * .78} M${-s * .35} ${-s * .62} L${-s * .25} ${-s * .62}`, stroke: "#fff", "stroke-width": s * .06, "stroke-linecap": "round"}, C);
  g.melt = k => { const h = Math.max(.12, 1 - .88 * k); tf(g.cube, `translate(0 ${s * .02}) scale(${lerp(1, .55, k)} ${h})`); set(g.pud, "rx", s * (.2 + .75 * k)); set(g.pud, "ry", s * (.07 + .16 * k)); op(g.pud, k > .02 ? .9 : 0); };
  g.melt(0); return g; }
// a cloth wrapped round an ice cube: a soft bundle with a teal-and-white check and a knot on top (s as e20Ice)
function e20Cloth(p, s = 120) { const g = el("g", {}, p), id = "e20ck" + (++xUid), pat = el("pattern", {id, width: 28, height: 28, patternUnits: "userSpaceOnUse"}, xDefs());
  el("rect", {width: 28, height: 28, fill: "#e0f7f4"}, pat); el("rect", {width: 14, height: 28, fill: "#2ec4b6", opacity: .55}, pat); el("rect", {width: 28, height: 14, fill: "#2ec4b6", opacity: .55}, pat);
  const W = s * 1.05; g.body = el("path", xA({d: `M${-W} 0 Q${-W * 1.1} ${-s * .9} ${-W * .4} ${-s * 1.25} Q0 ${-s * 1.4} ${W * .4} ${-s * 1.25} Q${W * 1.1} ${-s * .9} ${W} 0 Z`, fill: `url(#${id})`, "stroke-width": 6}), g);
  el("path", xA({d: `M${-s * .12} ${-s * 1.32} Q${-s * .45} ${-s * 1.75} ${-s * .2} ${-s * 1.8} Q0 ${-s * 1.55} 0 ${-s * 1.36} Q0 ${-s * 1.55} ${s * .2} ${-s * 1.8} Q${s * .45} ${-s * 1.75} ${s * .12} ${-s * 1.32} Z`, fill: "#2ec4b6", "stroke-width": 5}), g);
  [[-.6, -.5], [.55, -.6], [0, -.3]].forEach(([u, v]) => el("path", {d: `M${u * s} ${v * s} q${s * .18} ${-s * .15} ${s * .3} 0`, stroke: "#1b7f78", "stroke-width": 4, fill: "none", opacity: .6}, g));
  return g; }
function e20Plate(p, w = 300) { const g = el("g", {}, p); el("ellipse", xA({rx: w / 2, ry: w * .16, fill: "#f8f9fa", "stroke-width": 6}), g); el("ellipse", {rx: w * .36, ry: w * .1, fill: "#e9ecef", stroke: SIL2, "stroke-width": 3}, g); return g; }
// a two-row label card (rule 10): the thing's name above, its kind below
const e20Rows = (p, a, b, ca, cb, fa = 46, fb = 38) => xRows(p, a, b, ca || INK, cb || "#6d597a", fa, fb);

// a horseshoe magnet, open end down (red with silver poles), about 200 tall
function e20Magnet(p, s = 1) { const g = el("g", {transform: `scale(${s})`}, el("g", {}, p)), o = g.parentNode;
  el("path", xA({d: "M-80 60 V-20 A80 80 0 0 1 80 -20 V60 H38 V-20 A38 38 0 0 0 -38 -20 V60 Z", fill: "#e63946", "stroke-width": 8}), g);
  el("rect", xA({x: -80, y: 52, width: 42, height: 46, fill: "#dee2e6", "stroke-width": 7}), g); el("rect", xA({x: 38, y: 52, width: 42, height: 46, fill: "#dee2e6", "stroke-width": 7}), g);
  el("path", {d: "M-60 -40 A60 60 0 0 1 -20 -88", stroke: "#fff", "stroke-width": 9, opacity: .5, fill: "none", "stroke-linecap": "round"}, g); o.tip = 98; return o; }
// a fridge magnet (Try this): a flat orange circle with a smile, about 110 across
function e20FridgeMag(p) { const g = el("g", {}, p); el("circle", xA({r: 55, fill: "#ff9f1c", "stroke-width": 7}), g); el("circle", {cx: -18, cy: -10, r: 7, fill: INK}, g); el("circle", {cx: 18, cy: -10, r: 7, fill: INK}, g);
  el("path", {d: "M-20 14 Q0 32 20 14", stroke: INK, "stroke-width": 6, fill: "none", "stroke-linecap": "round"}, g); return g; }
// the four test objects (about 140 wide each, standing on y = 0)
function e20Clip(p) { const g = el("g", {}, p); const d = "M-50 -30 H40 A18 18 0 0 0 40 -66 H-58 A26 26 0 0 0 -58 -14 H46";
  el("path", {d, fill: "none", stroke: INK, "stroke-width": 14, "stroke-linecap": "round", "stroke-linejoin": "round"}, g); el("path", {d, fill: "none", stroke: "#ced4da", "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round"}, g); return g; }
function e20Sardine(p) { const g = el("g", {}, p);
  el("rect", xA({x: -95, y: -70, width: 190, height: 70, rx: 34, fill: "#adb5bd", "stroke-width": 6}), g); el("rect", xA({x: -88, y: -82, width: 176, height: 24, rx: 12, fill: "#dee2e6", "stroke-width": 5}), g);
  el("rect", {x: -70, y: -54, width: 140, height: 44, rx: 10, fill: "#e63946"}, g); el("path", {d: "M-42 -32 q30 -18 60 0 q-30 18 -60 0 Z M-42 -32 l-16 -10 v20 Z", fill: "#fff"}, g); el("circle", {cx: 8, cy: -34, r: 3, fill: INK}, g); return g; }
function e20DrinkCan(p) { const g = el("g", {}, p);
  el("path", xA({d: "M-46 -6 V-150 Q-46 -164 -34 -168 H34 Q46 -164 46 -150 V-6 Q46 4 34 4 H-34 Q-46 4 -46 -6 Z", fill: "#ffbe0b", "stroke-width": 6}), g);
  el("path", {d: "M-46 -110 Q0 -90 46 -120 V-70 Q0 -50 -46 -78 Z", fill: "#06d6a0"}, g); el("path", {d: "M-46 -6 V-150 Q-46 -164 -34 -168 H34 Q46 -164 46 -150 V-6 Q46 4 34 4 H-34 Q-46 4 -46 -6 Z", fill: "none", stroke: INK, "stroke-width": 6}, g);
  el("ellipse", xA({cx: 0, cy: -168, rx: 34, ry: 8, fill: "#dee2e6", "stroke-width": 4}), g); el("rect", {x: -30, y: -150, width: 10, height: 130, rx: 5, fill: "#fff", opacity: .45}, g); return g; }
function e20Wire(p) { const g = el("g", {}, p); let d = "M-80 -10"; for (let i = 0; i < 6; i++) d += ` C${-70 + i * 26} -90 ${-46 + i * 26} -90 ${-44 + i * 26} -40 S${-30 + i * 26} 0 ${-20 + i * 26} -12`;
  el("path", {d, fill: "none", stroke: INK, "stroke-width": 15, "stroke-linecap": "round"}, g); el("path", {d, fill: "none", stroke: "#e07a2f", "stroke-width": 8, "stroke-linecap": "round"}, g); return g; }
function e20Foil(p) { const g = el("g", {}, p); el("path", xA({d: "M-80 -10 L-66 -70 L-20 -86 L30 -64 L76 -80 L86 -20 L50 6 L-30 0 Z", fill: "#e9ecef", "stroke-width": 6}), g);
  el("path", {d: "M-60 -60 L-10 -40 L40 -56 M-20 -40 L-30 -6 M20 -46 L60 -10", stroke: SIL2, "stroke-width": 4, fill: "none"}, g); return g; }
function e20Pencil(p) { const g = el("g", {transform: "rotate(-8)"}, p); el("path", xA({d: "M-110 -14 H70 L110 0 L70 14 H-110 Z", fill: "#ffd60a", "stroke-width": 6}), g);
  el("path", {d: "M70 -14 L110 0 L70 14 Z", fill: "#f1c27d", stroke: INK, "stroke-width": 5, "stroke-linejoin": "round"}, g); el("path", {d: "M98 -4 L110 0 L98 4 Z", fill: INK}, g); el("path", {d: "M-110 0 H70", stroke: "#e9b500", "stroke-width": 4}, g); return g; }

/* ---------- a standing fan, about 420 tall; g.spin(a) turns the blades (the fan really is running: Basil's three fans) */
function e20Fan(p, col = "#90e0ef") { const g = el("g", {}, p);
  el("ellipse", xA({cy: 0, rx: 90, ry: 22, fill: SIL2, "stroke-width": 6}), g); el("rect", xA({x: -10, y: -250, width: 20, height: 250, fill: SIL, "stroke-width": 5}), g);
  const h = el("g", {transform: "translate(0 -330)"}, g); el("circle", xA({r: 110, fill: "#f8f9fa", "fill-opacity": .5, "stroke-width": 6}), h);
  g.bl = el("g", {}, h); [0, 120, 240].forEach(a => el("path", xA({d: "M0 0 Q30 -40 10 -96 Q-30 -60 0 0 Z", fill: col, "stroke-width": 5, transform: `rotate(${a})`}), g.bl));
  el("circle", xA({r: 18, fill: SIL2, "stroke-width": 5}), h); for (let i = 0; i < 8; i++) el("path", {d: `M0 0 L${110 * Math.cos(i * Math.PI / 4)} ${110 * Math.sin(i * Math.PI / 4)}`, stroke: SIL2, "stroke-width": 3}, h);
  g.spin = a => tf(g.bl, `rotate(${a})`); return g; }

/* ---------- an HDB void deck: the ceiling, square pillars, the letterboxes, a stone bench, the blue recycling bin; between the pillars
   the grass and the next block. The floor line is y = 860. */
function e20VoidDeck(p, o = {}) { const g = el("g", {}, p);
  xBg(g, xGrad([[0, "#a8dadc"], [1, "#e9f5db"]])); el("rect", {x: -700, y: 520, width: 3300, height: SHORT ? 1600 : 400, fill: "#95d5b2"}, g);
  [[-90, 420], [1240, 380]].forEach(([x, h]) => { el("rect", xA({x, y: 520 - h, width: 380, height: h, fill: "#fefae0", "stroke-width": 6}), g);
    for (let r = 0; r < 7; r++) el("rect", {x: x + 20, y: 520 - h + 30 + r * 54, width: 340, height: 22, fill: "#ccd5ae"}, g); });
  [[280, 470], [700, 450], [1050, 480]].forEach(([x, y]) => { el("rect", {x: x - 8, y: y, width: 16, height: 60, fill: "#7f5539"}, g); el("circle", xA({cx: x, cy: y - 20, r: 60, fill: "#52b788", "stroke-width": 5}), g); });
  el("rect", {x: -700, y: -900, width: 3300, height: 980, fill: "#e9e4d4"}, g); el("rect", {x: -700, y: 60, width: 3300, height: 26, fill: "#cdb4db"}, g);
  [-140, 560, 1260].forEach(x => { el("rect", xA({x, y: 60, width: 150, height: 820, fill: "#f1e9d2", "stroke-width": 7}), g); el("rect", {x: x + 3, y: 620, width: 144, height: 26, fill: "#3a86ff", opacity: .7}, g); });
  // letterboxes on the left pillar's wall
  const lb = el("g", {transform: "translate(30 200)"}, g); el("rect", xA({x: 0, y: 0, width: 420, height: 300, rx: 8, fill: "#ced4da", "stroke-width": 6}), lb);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) { el("rect", {x: 12 + c * 68, y: 12 + r * 56, width: 60, height: 48, rx: 4, fill: "#e9ecef", stroke: SIL2, "stroke-width": 3}, lb); el("rect", {x: 22 + c * 68, y: 22 + r * 56, width: 40, height: 6, fill: INK, opacity: .5}, lb); }
  el("rect", {x: -700, y: 860, width: 3300, height: 300, fill: "#c9c3b5"}, g); for (let i = 0; i < 18; i++) el("path", {d: `M${-300 + i * 140} 860 L${-500 + i * 170} 1100`, stroke: "#b5ad9c", "stroke-width": 4}, g);
  // the blue recycling bin (a plain blue bin with the recycling arrows, no logo)
  const bin = el("g", {transform: "translate(1500 870)"}, g); g.bin = bin; el("path", xA({d: "M-110 0 L-125 -300 H125 L110 0 Z", fill: "#1d4ed8", "stroke-width": 8}), bin); el("rect", xA({x: -140, y: -340, width: 280, height: 50, rx: 14, fill: "#2563eb", "stroke-width": 8}), bin);
  emo(bin, 0, -170, 110, "♻️");
  // the stone bench
  g.bench = el("g", {transform: "translate(760 870)"}, g); el("rect", xA({x: -200, y: -110, width: 400, height: 40, rx: 14, fill: "#adb5bd", "stroke-width": 7}), g.bench); [-150, 150].forEach(x => el("rect", xA({x: x - 25, y: -74, width: 50, height: 74, fill: "#8d99ae", "stroke-width": 6}), g.bench));
  g.shade = el("rect", {x: -700, y: -900, width: 3300, height: 3000, fill: "#ff7b00", opacity: 0}, g);   // late-afternoon light (3 hours later)
  return g; }

/* ---------- a kitchen in an HDB flat in the day: tiles, a window with the next block, the counter (top at y = 700) */
function e20Kitchen(p) { const g = el("g", {}, p); xBg(g, xGrad([[0, "#fdf0d5"], [1, "#f6d7a7"]]));
  for (let r = 0; r < 6; r++) for (let c = 0; c < 22; c++) el("rect", {x: -150 + c * 90, y: 420 + r * 50, width: 86, height: 46, fill: "#fff", opacity: .55}, g);
  const w = el("g", {transform: "translate(1260 220)"}, g); el("rect", xA({x: -260, y: -180, width: 520, height: 330, rx: 8, fill: "#fff", "stroke-width": 8}), w);
  const c = xClip(w, ["rect", {x: -246, y: -166, width: 492, height: 302}]); xBg(c, xGrad([[0, "#8ecae6"], [1, "#e0fbfc"]]));
  [[-200, -60, 160, 320], [10, -120, 180, 380]].forEach(([x, y, bw, bh]) => { el("rect", {x, y, width: bw, height: bh, fill: "#f1faee", stroke: "#adb5bd", "stroke-width": 3}, c); for (let r = 0; r < 8; r++) el("rect", {x: x + 10, y: y + 14 + r * 34, width: bw - 20, height: 14, fill: "#a8dadc"}, c); });
  el("path", {d: "M0 -166 V136", stroke: "#fff", "stroke-width": 10}, w);
  el("rect", xA({x: -700, y: 700, width: 3300, height: 50, fill: "#f8f9fa", "stroke-width": 7}), g); el("rect", {x: -700, y: 750, width: 3300, height: SHORT ? 1600 : 400, fill: "#bc6c25"}, g);
  for (let i = 0; i < 8; i++) { el("rect", {x: -150 + i * 260, y: 780, width: 240, height: 260, rx: 10, fill: "#dda15e", stroke: "#99582a", "stroke-width": 4}, g); el("rect", {x: -40 + i * 260, y: 820, width: 40, height: 10, rx: 5, fill: "#6c584c"}, g); }
  return g; }
// a cool box (a blue picnic cooler) about 360 wide, standing on y = 0; g.lid
function e20Cooler(p, o = {}) { const g = el("g", {}, p);
  el("rect", xA({x: -180, y: -200, width: 360, height: 200, rx: 26, fill: o.col || "#3a86ff", "stroke-width": 8}), g); el("rect", {x: -150, y: -150, width: 300, height: 26, rx: 12, fill: "#fff", opacity: .35}, g);
  g.lid = el("rect", xA({x: -196, y: -244, width: 392, height: 56, rx: 22, fill: "#f8f9fa", "stroke-width": 8}), g); el("path", xA({d: "M-70 -244 Q0 -310 70 -244", fill: "none", "stroke-width": 12}), g);
  if (o.towel) { el("path", xA({d: "M-200 -150 Q0 -120 200 -150 V-40 Q0 -10 -200 -40 Z", fill: "#ff8fab", "stroke-width": 6}), g); for (let i = 0; i < 6; i++) el("path", {d: `M${-170 + i * 65} -140 v100`, stroke: "#fff", "stroke-width": 8, opacity: .6}, g); }
  return g; }

/* ---------- maps and world things */
// a plain forecast chart (no numbers: rule 3, no case counts): time along the bottom, two lines; g.k(k) draws them in; xs: 0..1
function e20Chart(p, w = 900, h = 440, o = {}) { const g = el("g", {}, p);
  el("rect", xA({x: -50, y: -h - 60, width: w + 100, height: h + 140, rx: 26, fill: "#fff", "stroke-width": 7}), g);
  el("path", {d: `M0 0 H${w} M0 0 V${-h}`, stroke: INK, "stroke-width": 6, "stroke-linecap": "round"}, g);
  xT(g, w / 2, 56, o.x || "weeks →", 34, INK); xT(g, -10, -h - 18, o.y || "dengue cases", 30, INK, {"text-anchor": "start"});
  const curve = sh => { let d = ""; for (let i = 0; i <= 60; i++) { const u = i / 60, x = u * w, y = -h * .08 - h * .78 * Math.exp(-Math.pow((u - .62 + sh) / .16, 2)); d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1); } return d; };
  g.real = el("path", {d: curve(0), fill: "none", stroke: "#e85d04", "stroke-width": 12, "stroke-linecap": "round", "stroke-linejoin": "round"}, g);
  g.fc = el("path", {d: curve(0), fill: "none", stroke: PUR, "stroke-width": 10, "stroke-dasharray": "22 14", "stroke-linecap": "round"}, g);
  g.k = (kReal, kFc) => { const L = 2 * w; set(g.real, "stroke-dasharray", `${L * kReal} ${L}`); op(g.fc, kFc > 0 ? 1 : 0); set(g.fc, "stroke-dasharray", "22 14"); tf(g.fc, `translate(${-w * .2 * 0} 0)`); };
  g.fcPath = sh => set(g.fc, "d", curve(sh)); return g; }
// the Empire State Building to scale: k px per metre; 381 m to the roof, 443 m to the tip of the mast. Feet at (0, 0).
function e20Empire(p, k = 1) { const g = el("g", {}, p), m = v => -v * k;
  const shape = [[-28, 0], [-28, 22], [-22, 22], [-22, 80], [-17, 80], [-17, 320], [-12, 320], [-12, 340], [-8, 340], [-8, 365], [-5, 365], [-5, 381], [-2, 381], [-2, 443], [2, 443], [2, 381], [5, 381], [5, 365], [8, 365], [8, 340], [12, 340], [12, 320], [17, 320], [17, 80], [22, 80], [22, 22], [28, 22], [28, 0]];
  const W = 2.6; el("path", {d: "M" + shape.map(([x, y]) => `${(x * W * k).toFixed(1)} ${m(y).toFixed(1)}`).join(" L") + " Z", fill: "#cbc0d3", stroke: INK, "stroke-width": Math.max(3, 4 * k), "stroke-linejoin": "round"}, g);
  for (let y = 30; y < 315; y += 14) el("path", {d: `M${-15 * W * k} ${m(y)} H${15 * W * k}`, stroke: "#9a8c98", "stroke-width": Math.max(1, 1.6 * k), "stroke-dasharray": `${3 * k} ${3 * k}`}, g);
  for (let x = -12; x <= 12; x += 6) el("path", {d: `M${x * W * k} ${m(85)} V${m(315)}`, stroke: "#a99db5", "stroke-width": Math.max(1, 2 * k)}, g);
  g.tip = [0, m(443)]; g.roof = m(381); return g; }
// a city block skyline to scale (k px per metre): heights in metres
function e20Skyline(p, k, list, col = "#6d6875") { const g = el("g", {}, p); list.forEach(([x, w, h]) => { el("rect", {x, y: -h * k, width: w, height: h * k, fill: col, stroke: INK, "stroke-width": 3}, g);
  for (let yy = 12; yy < h * k - 8; yy += 22) el("path", {d: `M${x + 6} ${-yy} H${x + w - 6}`, stroke: "#ffd166", "stroke-width": 3, "stroke-dasharray": "5 7", opacity: .6}, g); }); return g; }
// a big stamp word (TRUE in green, FALSE / FAKE in red): xRubber in the series' style
const e20Stamp = (p, text, col) => xRubber(p, text, col, 92);
// a "checked?" box with an empty square
function e20CheckBox(p, text = "CHECKED BY A SCIENTIST?") { const g = el("g", {}, p), w = text.length * 34 + 220;
  el("rect", xA({x: -w / 2, y: -90, width: w, height: 180, rx: 30, fill: "#fff", "stroke-width": 9, filter: "url(#sh)"}), g); xT(g, -70, 22, text, 60, INK);
  g.box = el("rect", xA({x: w / 2 - 150, y: -50, width: 100, height: 100, rx: 14, fill: "#fff", "stroke-width": 9}), g); return g; }
// guess bars: one bar per candidate word, the winner tallest; g.k(k) grows them
function e20Bars(p, items, H = 260) { const g = el("g", {}, p); g.b = items.map(([word, v, col], i) => { const b = el("g", {transform: `translate(${(i - (items.length - 1) / 2) * 190} 0)`}, g);
    b.bar = el("rect", xA({x: -55, y: 0, width: 110, height: 0, rx: 14, fill: col || "#c77dff", "stroke-width": 6}), b); b.v = v; b.H = H;
    b.lab = xT(b, 0, 60, word, SHORT ? 50 : 44, "#fff"); return b; });
  g.k = k => g.b.forEach(b => { const h = b.H * b.v * ease(k); set(b.bar, "y", -h); set(b.bar, "height", Math.max(.1, h)); }); g.k(0); return g; }
// a word stone (a glowing tile with a word on it), for the first-person path of words
function e20Stone(p, word, col = "#3c096c") { const g = el("g", {}, p), w = Math.max(220, word.length * 42 + 80);
  g.gl = el("rect", {x: -w / 2 - 20, y: -70, width: w + 40, height: 140, rx: 40, fill: "#c77dff", filter: "url(#blur)", opacity: 0}, g);
  g.r = el("rect", xA({x: -w / 2, y: -55, width: w, height: 110, rx: 30, fill: col, "stroke-width": 8}), g); g.t = xT(g, 0, 22, word, SHORT ? 72 : 64, "#fff");   /* 12 Dec: 36 px+ in a Short */ g.w = w; return g; }
