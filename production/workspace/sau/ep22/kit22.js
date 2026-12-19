/* ep22/kit22.js: EP22's own drawings ("Geminids! How does a speck of dust become a shooting star?"). Load after ep22/lib22.js.
   Rule 9 (drawn, but true): the streak is thin and YELLOW (NASA: Geminids "tend to be yellow"), crossing part of the sky, never a ball of
   fire, and it is SILENT from the ground; it brightens and fades over about a second or two (no flash, no strobe, never a white screen).
   Phaethon's path is drawn TO SCALE from JPL's orbit (a 1.271 AU, e 0.8898, i 22.3 deg, node 265.2 deg, perihelion argument 322.2 deg:
   closest 0.14 AU, farthest 2.4 AU), projected onto the plane of Earth's path, with the Sun at one focus; Earth's path is a circle of
   1 AU and Mercury's of 0.387 AU. The projected path crosses Earth's path near heliocentric longitude 82 deg, where Earth is in mid-December.
   Gemini is drawn from its real stars (right ascension and declination). Heights to scale: meteors 80 to 120 km up, a jet at 11 km.
   Every frame depends only on t. */

// where each scene sits in a Short (1080 x 1920): the scene point (cx, cy) goes to the box centre at scale k
Object.assign(xFIT, {povDive: [810, 470, .8], povTrail: [810, 470, .8], povApproach: [810, 470, .8], povEntry: [810, 460, .8], povStreak: [760, 500, .8],
  coldOpen: [760, 560, .78], worldSG: [810, 480, .72], worldUS: [810, 480, .72], watchS: [760, 560, .78], subx: [810, 330, .74]});

const YEL = "#ffd60a", NIGHT1 = "#050b22", NIGHT2 = "#13214d";
/* ---------- a soft 4-point sparkle (a star in the night sky; no outline) */
function k22Spark(p, r, col = "#fff8e1") { return el("path", {d: `M0 ${-r} Q${r * .14} ${-r * .14} ${r} 0 Q${r * .14} ${r * .14} 0 ${r} Q${-r * .14} ${r * .14} ${-r} 0 Q${-r * .14} ${-r * .14} 0 ${-r} Z`, fill: col}, p); }
// a field of still stars in the box (x0, y0, w, h); bigger ones are sparkles. Stars never twinkle (only the science moves).
function k22Stars(p, n, sd, x0 = -160, y0 = -80, w = 1940, h = 640, k = 1) { const g = el("g", {}, p); seed = sd;
  for (let i = 0; i < n; i++) { const x = x0 + rnd() * w, y = y0 + rnd() * h, r = (.9 + rnd() * 2.2) * k, b = rnd();
    if (b > .93) tf(k22Spark(g, r * 4.2), `translate(${x.toFixed(1)} ${y.toFixed(1)})`); else el("circle", {cx: x.toFixed(1), cy: y.toFixed(1), r: r.toFixed(2), fill: "#fff", opacity: (.45 + .55 * rnd()).toFixed(2)}, g); }
  return g; }

/* ---------- THE STREAK: a thin yellow streak, its head at (0, 0) in a group turned to its direction; the tail fades out behind.
   g.set(x, y, angle, length, width, opacity). k22StreakRun: the head slides from (x0, y0) to (x1, y1) in d seconds from a, the tail
   grows to Lmax, then the whole streak fades over `fade` seconds (no flash). */
function k22Streak(p) { const g = el("g", {opacity: 0}, p), id = "k22s" + (++xUid);
  const gr = el("linearGradient", {id, gradientUnits: "userSpaceOnUse", x1: -100, y1: 0, x2: 0, y2: 0}, xDefs());
  [[0, "#ffd60a", 0], [.55, "#ffd60a", .55], [.9, "#fff1a8", .95], [1, "#fffdf0", 1]].forEach(([o, c, a]) => el("stop", {offset: o, "stop-color": c, "stop-opacity": a}, gr));
  g.r = el("g", {}, g); g.glow = el("path", {fill: `url(#${id})`, opacity: .55, filter: "url(#blur)"}, g.r); g.b = el("path", {fill: `url(#${id})`}, g.r);
  g.hg = el("circle", {r: 1, fill: "#ffd60a", opacity: .6, filter: "url(#blur)"}, g.r); g.h = el("circle", {r: 1, fill: "#fffdf0"}, g.r);
  g.set = (x, y, ang, L, w, a) => { tf(g.r, `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(2)})`); set(gr, "x1", (-Math.max(1, L)).toFixed(1));
    set(g.b, "d", `M${(-L).toFixed(1)} 0 L0 ${(-w / 2).toFixed(2)} A${w / 2} ${w / 2} 0 0 1 0 ${(w / 2).toFixed(2)} Z`);
    set(g.glow, "d", `M${(-L * .9).toFixed(1)} 0 L0 ${(-w * 2.2).toFixed(2)} A${w * 2.2} ${w * 2.2} 0 0 1 0 ${(w * 2.2).toFixed(2)} Z`);
    set(g.h, "r", (w * .62).toFixed(2)); set(g.hg, "r", (w * 3).toFixed(2)); op(g, a); };
  return g; }
function k22StreakRun(g, t, a, d, x0, y0, x1, y1, Lmax, w, fade = 1.0) {
  if (t < a) { op(g, 0); return; } const u = clamp((t - a) / d), x = lerp(x0, x1, u), y = lerp(y0, y1, u), D = Math.hypot(x1 - x0, y1 - y0);
  const ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI, L = Math.min(D * u, Lmax) * (t > a + d ? 1 - .5 * ramp(t, a + d, a + d + fade) : 1);
  g.set(x, y, ang, L, w * (1 - .4 * ramp(t, a + d * .7, a + d)), ramp(t, a, a + .12) * (1 - ramp(t, a + d, a + d + fade))); }

/* ---------- EAST COAST PARK AT NIGHT, looking out to sea (south-east): a deep blue sky with stars, an orange glow of city light along
   the horizon (Singapore is very bright at night), ships at anchor with their lights, the dark sea, the sand, a casuarina tree and the
   park shelter as dark shapes on the left, a picnic mat on the sand. The horizon is at y = 520, the water's edge at y = 770. */
function k22Beach(p, o = {}) { const g = el("g", {}, p);
  el("rect", {x: -900, y: -1700, width: 3600, height: 2240, fill: xGrad([[0, NIGHT1], [.62, "#0c1a44"], [.84, "#2b2a5e"], [.95, "#6d4a6b"], [1, "#c2735a"]])}, g);
  g.stars = k22Stars(g, o.n || 120, o.sd || 22, -900, -1600, 3500, 2000); k22Stars(g, 60, (o.sd || 22) + 1, -400, -60, 2600, 480);
  el("ellipse", {cx: 300, cy: 540, rx: 1500, ry: 130, fill: "#f4a261", opacity: .28, filter: "url(#blur)"}, g);     // city light on the horizon
  g.sea = el("g", {}, g); el("rect", {x: -900, y: 520, width: 3600, height: 300, fill: xGrad([[0, "#1d2f5a"], [.5, "#0f2246"], [1, "#0a1a38"]])}, g.sea);
  [[-60, 1.0], [520, .8], [1180, 1.1], [1560, .7], [1900, .9]].forEach(([x, k], i) => { const s = el("g", {transform: `translate(${x} 523) scale(${k})`}, g.sea);
    el("path", {d: "M-60 0 L-50 -14 H52 L60 0 Z", fill: "#232846"}, s); el("rect", {x: -30, y: -28, width: 22, height: 14, fill: "#232846"}, s);
    [[-44, -8], [-20, -26], [0, -10], [24, -10], [46, -8]].forEach(([lx, ly], j) => el("circle", {cx: lx, cy: ly, r: 2.6, fill: j === 1 ? "#ff6b6b" : "#ffe8a3"}, s));
    el("path", {d: `M-30 4 v26 M10 4 v20`, stroke: "#ffe8a3", "stroke-width": 3, opacity: .35}, s); });
  g.wave = el("path", {fill: "#c9d6f2", opacity: .35}, g.sea);
  g.sand = el("g", {}, g); el("path", {d: "M-900 770 Q300 745 900 762 T2700 760 V2400 H-900 Z", fill: xGrad([[0, "#5b5068"], [1, "#3e3650"]])}, g.sand);
  // the park on the left: a casuarina tree and the shelter, dark against the glow
  g.tree = el("g", {transform: "translate(-40 790)"}, g); el("path", {d: "M-14 0 L-8 -380 H8 L14 0 Z", fill: "#1a1a2e"}, g.tree);
  [[0, -420, 120], [-70, -330, 90], [70, -320, 95], [0, -250, 80]].forEach(([x, y, r]) => el("ellipse", {cx: x, cy: y, rx: r * .7, ry: r, fill: "#16213e"}, g.tree));
  g.shelter = el("g", {transform: "translate(190 800)"}, g); [-120, 120].forEach(x => el("rect", {x: x - 9, y: -230, width: 18, height: 230, fill: "#1a1a2e"}, g.shelter));
  el("path", {d: "M-190 -220 L0 -330 L190 -220 Z", fill: "#1f1d36"}, g.shelter); el("circle", {cx: 0, cy: -212, r: 10, fill: "#ffe8a3"}, g.shelter);
  el("ellipse", {cx: 0, cy: -180, rx: 120, ry: 70, fill: "#ffe8a3", opacity: .12, filter: "url(#blur)"}, g.shelter);
  // the picnic mat
  g.mat = el("g", {transform: `translate(${o.matX || 760} ${o.matY || 905})`}, g); const mw = o.matW || 1000;
  el("path", xA({d: `M${-mw / 2} 40 L${-mw / 2 + 80} -40 H${mw / 2 - 30} L${mw / 2 + 40} 40 Z`, fill: "#2a9d8f", "stroke-width": 5}), g.mat);
  for (let i = 1; i < 6; i++) { const x = -mw / 2 + i * mw / 6; el("path", {d: `M${x + 10} 40 L${x + 60} -40`, stroke: "#e9c46a", "stroke-width": 14, opacity: .75}, g.mat); }
  g.run = t => { const w = 5 * Math.sin(t * 1.2); set(g.wave, "d", `M-900 ${762 + w} Q0 ${752 + w} 600 ${760 + w} T1900 ${758 + w} T2700 ${762 + w} V${770 + w} Q1200 ${766 + w} -900 ${772 + w} Z`); };
  g.run(0); return g; }

/* ---------- the series pupil, sitting on the mat or standing; pointing up at the sky (looking up) or rubbing hands */
function k22Kid(p) { const W = el("g", {}, p); W.K = xKidN(W); return W; }
function k22KidPose(W, pose, t, o = {}) { const K = W.K, sit = pose.startsWith("sit"), pt = pose.endsWith("Point");
  tf(K, sit ? "translate(0 104)" : ""); op(K.sh, sit ? 0 : .22);
  tf(K.legN, sit ? "translate(16 -120) rotate(-84)" : "translate(16 -120)"); tf(K.legF, sit ? "translate(-14 -120) rotate(-78)" : "translate(-14 -120)");
  tf(K.armN, pt ? `translate(10 -300) rotate(${-150 + 4 * Math.sin(t * 2)})` : "translate(10 -300) rotate(-8)");
  tf(K.armF, pt ? "translate(-6 -300) rotate(-20)" : "translate(-6 -300) rotate(8)");
  tf(K.head, (o.look || pt) ? "rotate(-13 4 -330)" : ""); op(K.m1, o.gasp ? 1 : 0); op(K.m0, o.gasp ? 0 : 1);
  const bl = (t % 3.3) < .12; tf(K.eyes, `translate(0 ${bl ? -404 * .85 : 0}) scale(1 ${bl ? .15 : 1})`); }
// a grown-up (plain figure), sitting on the mat or standing, optionally pointing up
function k22Adult(p, o = {}) { const W = el("g", {}, p); W.P = g19Person(W, Object.assign({col: "#6d597a", h: 420, skin: "#e0ac69", hairCol: "#2b2118"}, o)); return W; }
function k22AdultPose(W, sit, point, t) { const P = W.P, s = (P.i.getAttribute("transform").match(/scale\(([\d.]+)/) || [0, 1])[1];
  tf(P, sit ? `translate(0 ${104 * s})` : ""); tf(P.legF, sit ? "rotate(-86 0 -110)" : ""); tf(P.legB, sit ? "rotate(-80 0 -110)" : "");
  tf(P.arm, point ? `translate(0 -210) rotate(${-128 + 3 * Math.sin(t * 2 + 1)})` : sit ? "translate(0 -210) rotate(-66)" : "translate(0 -210)"); }   /* 12 Dec: the hand rests out on the knee (at -38 the arm hid inside the body) */

/* ---------- a speck of space dust (a grey rock blob with a few pits), about r across */
function k22Grain(p, r, sd = 3, col = "#8d8d99") { const g = el("g", {}, p); const b = blob(g, r, col, sd); set(b, "stroke-width", Math.max(3, r * .09));
  seed = sd * 13 + 5; for (let i = 0; i < 3; i++) el("circle", {cx: (rnd() - .5) * r * .9, cy: (rnd() - .5) * r * .9, r: r * (.1 + .08 * rnd()), fill: "#6b6b78", opacity: .8}, g);
  el("ellipse", {cx: -r * .3, cy: -r * .35, rx: r * .22, ry: r * .12, fill: "#fff", opacity: .35, transform: `rotate(-30 ${-r * .3} ${-r * .35})`}, g); return g; }
// a grain of sand (a pale, rounded quartz grain) for size
function k22Sand(p, r) { const g = el("g", {}, p); const b = blob(g, r, "#f2d49b", 17); set(b, "stroke-width", Math.max(3, r * .09));
  el("ellipse", {cx: -r * .25, cy: -r * .3, rx: r * .28, ry: r * .14, fill: "#fff", opacity: .55}, g); return g; }
// the asteroid Phaethon: a big dark rock (lumpy, with craters)
function k22Rock(p, r, sd = 9) { const g = el("g", {}, p); blob(g, r, "#3d3a4b", sd); seed = sd + 4;
  for (let i = 0; i < 9; i++) { const a = rnd() * 6.28, d = rnd() * r * .62, cr = r * (.06 + .1 * rnd()); el("circle", {cx: Math.cos(a) * d, cy: Math.sin(a) * d, r: cr, fill: "#2b2838", stroke: "#57536a", "stroke-width": Math.max(2, r * .015)}, g); }
  el("path", {d: `M${-r * .7} ${-r * .2} Q${-r * .4} ${-r * .75} ${r * .2} ${-r * .72}`, stroke: "#6c6880", "stroke-width": r * .05, fill: "none", "stroke-linecap": "round", opacity: .7}, g); return g; }

/* ---------- THE ORBITS, TO SCALE (JPL 3200 Phaethon; Earth's path 1 AU; Mercury's 0.387 AU), seen from above the plane of Earth's path.
   k px per AU, the Sun at (cx, cy); the picture is turned so Phaethon's farthest point is to the right (a choice of view only).
   g.P(nu) -> [x, y] of Phaethon's path at true anomaly nu (deg); g.E(lon) -> [x, y] of Earth at heliocentric longitude lon (deg). */
const PH = {a: 1.271, e: .8898, i: 22.3, node: 265.2, w: 322.2};
function k22OrbitXY(nu) { const r = PH.a * (1 - PH.e * PH.e) / (1 + PH.e * Math.cos(nu * Math.PI / 180)), u = (PH.w + nu) * Math.PI / 180, O = PH.node * Math.PI / 180, I = PH.i * Math.PI / 180;
  return [r * (Math.cos(O) * Math.cos(u) - Math.sin(O) * Math.sin(u) * Math.cos(I)), r * (Math.sin(O) * Math.cos(u) + Math.cos(O) * Math.sin(u) * Math.cos(I))]; }
const PH_ROT = (() => { const q = k22OrbitXY(180); return -Math.atan2(q[1], q[0]); })();      // turn the farthest point to the right
function k22Orbits(p, k = 380, cx = 470, cy = 480, o = {}) { const g = el("g", {}, p); g.k = k; g.cx = cx; g.cy = cy;
  const rot = ([x, y]) => [cx + k * (x * Math.cos(PH_ROT) - y * Math.sin(PH_ROT)), cy - k * (x * Math.sin(PH_ROT) + y * Math.cos(PH_ROT))];
  g.P = nu => rot(k22OrbitXY(nu)); g.E = lon => rot([Math.cos(lon * Math.PI / 180), Math.sin(lon * Math.PI / 180)]);
  let d = ""; for (let nu = -180; nu <= 180; nu += 1) { const q = g.P(nu); d += (nu === -180 ? "M" : "L") + q[0].toFixed(1) + " " + q[1].toFixed(1); }
  const circ = (R, col, w, da) => el("circle", {cx, cy, r: R * k, fill: "none", stroke: col, "stroke-width": w, "stroke-dasharray": da || "none"}, g);
  g.merc = circ(.387, "#adb5bd", 3, "10 10"); g.earthPath = circ(1, "#4cc9f0", 5, "18 12");
  // the dust ribbon: crumbs spread all along Phaethon's path (a little scatter either side)
  g.rib = el("g", {}, g); seed = 61; g.crumbs = [];
  for (let i = 0; i < (o.n || 420); i++) { const nu = -180 + rnd() * 360, q = g.P(nu), q2 = g.P(nu + .5), nx = -(q2[1] - q[1]), ny = q2[0] - q[0], nl = Math.hypot(nx, ny) || 1, off = (rnd() - .5) * (o.spread || 26);
    const e = el("circle", {cx: (q[0] + nx / nl * off).toFixed(1), cy: (q[1] + ny / nl * off).toFixed(1), r: (1.2 + rnd() * 2.4).toFixed(1), fill: ["#ffe8a3", "#e9c46a", "#cdb4db"][i % 3], opacity: (.5 + .5 * rnd()).toFixed(2)}, g.rib); e.nu = nu; g.crumbs.push(e); }
  g.path = el("path", {d, fill: "none", stroke: "#ffd166", "stroke-width": 3, opacity: .5}, g);
  g.sun = el("g", {transform: `translate(${cx} ${cy})`}, g); el("circle", {r: 70, fill: "#ffd166", opacity: .5, filter: "url(#blur)"}, g.sun);
  el("circle", {r: 30, fill: "#ffd60a", stroke: "#f77f00", "stroke-width": 5}, g.sun);
  g.earth = el("g", {}, g); el("circle", {r: 30, fill: "#4cc9f0", opacity: .35, filter: "url(#blur)"}, g.earth); el("circle", xA({r: 17, fill: "#4361ee", "stroke-width": 4}), g.earth);
  el("path", {d: "M-9 -8 q6 -6 12 -2 q-2 8 -8 9 Z M3 4 q6 -2 8 4 q-6 4 -10 0 Z", fill: "#80b918"}, g.earth);
  g.ph = el("g", {}, g); k22Rock(g.ph, 15, 9);
  return g; }

/* ---------- the real Earth (Natural Earth, GEO22.GLOBE) as seen from space, Asia facing us; lit from the Sun on the left */
function k22Earth(p, R = 380) { const G = g19Globe(p, R); G.view(105, 5); G.lit(0, 0); return G; }

/* ---------- a calendar page (month, year) with day cells; g.ring(day) returns a circle for that day; g.cell(day) its centre.
   December 2026 starts on a Tuesday (13 December 2026 is a Sunday: NASA "Sunday"). */
function k22Cal(p, month = "DECEMBER", year = "2026", first = 2, days = 31, col = "#e63946") { const g = el("g", {}, p), W = 700, Hh = 600;
  el("rect", xA({x: -W / 2, y: -Hh / 2, width: W, height: Hh, rx: 28, fill: "#fffaf0", "stroke-width": 8, filter: "url(#sh)"}), g);
  el("rect", {x: -W / 2 + 4, y: -Hh / 2 + 4, width: W - 8, height: 110, rx: 24, fill: col}, g); el("rect", {x: -W / 2 + 4, y: -Hh / 2 + 70, width: W - 8, height: 44, fill: col}, g);
  xT(g, 0, -Hh / 2 + 78, `${month} ${year}`, 60, "#fff"); g.cells = {};
  ["S", "M", "T", "W", "T", "F", "S"].forEach((d, i) => xT(g, -W / 2 + 60 + i * 96.7, -Hh / 2 + 160, d, SHORT ? 40 : 30, "#6d597a", {class: ""}));
  for (let d = 1; d <= days; d++) { const k = d - 1 + first, c = k % 7, r = Math.floor(k / 7), x = -W / 2 + 60 + c * 96.7, y = -Hh / 2 + 220 + r * 72;
    g.cells[d] = [x, y - 12]; xT(g, x, y, String(d), 38, INK, {class: ""}); }
  g.ring = (d, c = "#e63946") => { const [x, y] = g.cells[d]; const e = el("circle", {cx: x, cy: y, r: 36, fill: "none", stroke: c, "stroke-width": 8, "stroke-dasharray": "230 230", "stroke-dashoffset": 230}, g); return e; };
  g.ringRun = (e, t, a) => set(e, "stroke-dashoffset", 230 * (1 - ease(ramp(t, a, a + .45))));
  return g; }

/* ---------- a thin crescent Moon (waxing, about 15% lit), its lit edge towards the Sun (set below the horizon): from Singapore, near
   the equator, a young evening crescent lies like a smile with its lit edge at the bottom. r = the Moon's radius. */
function k22Crescent(p, r = 60) { const g = el("g", {}, p); el("circle", {r: r * 1.8, fill: "#fff3c4", opacity: .25, filter: "url(#blur)"}, g);
  el("circle", {r, fill: "#2b2d42", opacity: .55}, g);
  el("path", {d: `M${-r} 0 A${r} ${r} 0 0 0 ${r} 0 A${r} ${r * .55} 0 0 1 ${-r} 0 Z`, fill: "#fff3c4", stroke: "#f6bd60", "stroke-width": 2.5}, g); return g; }

/* ---------- a winter backyard far from town (the USA): frosty grass, bare trees, a family in coats under blankets on deck chairs */
function k22Frost(p) { const g = el("g", {}, p);
  el("rect", {x: -900, y: -1700, width: 3600, height: 2260, fill: xGrad([[0, "#03071e"], [.7, "#0b1d3a"], [1, "#25385e"]])}, g); k22Stars(g, 220, 77, -900, -1600, 3500, 2150);
  el("path", {d: "M-900 640 Q200 600 900 630 T2700 620 V2400 H-900 Z", fill: xGrad([[0, "#3b4a63"], [1, "#2a3449"]])}, g);
  seed = 5; for (let i = 0; i < 70; i++) el("circle", {cx: -150 + rnd() * 1950, cy: 660 + rnd() * 380, r: 2 + rnd() * 2, fill: "#e0fbfc", opacity: .55}, g);   // frost
  [[-40, 1], [1560, .8]].forEach(([x, k]) => { const tr = el("g", {transform: `translate(${x} 640) scale(${k})`}, g); el("path", {d: "M-10 0 L-6 -330 H6 L10 0 Z M0 -200 L-90 -300 M0 -250 L80 -340 M0 -150 L70 -220", stroke: "#1a1a2e", "stroke-width": 12, fill: "#1a1a2e"}, tr); });
  // the house far behind with its lights OFF (no glare): a dark shape
  el("path", {d: "M1180 640 V520 L1280 450 L1380 520 V640 Z", fill: "#14182b"}, g); return g; }

/* ---------- a mountain night at Hanle, Ladakh (4,500 m up): a sky full of stars, bare dark mountains, the observatory's white dome
   on its hill, a family wrapped up warm; lights kept low (a small shielded lamp pointing down) */
function k22Hanle(p) { const g = el("g", {}, p);
  el("rect", {x: -900, y: -1700, width: 3600, height: 2300, fill: xGrad([[0, "#02010f"], [.75, "#0d1b3d"], [1, "#2d3a64"]])}, g);
  k22Stars(g, 420, 123, -900, -1600, 3500, 2160, 1.05); el("path", {d: "M-200 520 Q300 100 900 440 T1900 300", stroke: "#cdb4db", "stroke-width": 120, fill: "none", opacity: .1, filter: "url(#blur)"}, g);   // the Milky Way, faint
  el("path", {d: "M-900 640 L-300 360 L60 520 L420 300 L760 560 L1100 380 L1500 540 L1900 400 L2700 640 V2400 H-900 Z", fill: "#1c2333"}, g);
  el("path", {d: "M-300 360 L-230 400 L-180 380 M420 300 L470 340 L520 330 M1100 380 L1150 410", stroke: "#e9ecef", "stroke-width": 10, fill: "none", opacity: .6}, g);   // snow on the tops
  const d = el("g", {transform: "translate(1240 560)"}, g); el("rect", xA({x: -90, y: -40, width: 180, height: 60, fill: "#dee2e6", "stroke-width": 5}), d);
  el("path", xA({d: "M-100 -40 A100 100 0 0 1 100 -40 Z", fill: "#f8f9fa", "stroke-width": 5}), d); el("rect", {x: -14, y: -136, width: 28, height: 96, fill: "#343a40"}, d);
  el("path", {d: "M-900 760 Q300 720 900 740 T2700 760 V2400 H-900 Z", fill: "#2b2f3a"}, g);
  return g; }

/* ---------- a frozen lake from the side: snowy banks, a layer of ice on top, water below, a fish swimming */
function k22Lake(p) { const g = el("g", {}, p);
  el("rect", {x: -900, y: -1700, width: 3600, height: 2300, fill: xGrad([[0, "#a9d6e5"], [1, "#e0fbfc"]])}, g);
  [[-150, 1], [1400, .75]].forEach(([x, k]) => { const tr = el("g", {transform: `translate(${x} 400) scale(${k})`}, g);   /* 12 Dec: the right tree clear of the shelf */
    el("rect", {x: -12, y: -40, width: 24, height: 60, fill: "#6f4e37"}, tr); [0, 1, 2].forEach(i => el("path", xA({d: `M${-110 + i * 20} ${-30 - i * 90} L0 ${-160 - i * 90} L${110 - i * 20} ${-30 - i * 90} Z`, fill: "#2d6a4f", "stroke-width": 5}), tr)); });
  el("path", xA({d: "M-900 400 H180 Q230 400 260 440 L330 900 H1290 L1360 440 Q1390 400 1440 400 H2700 V2400 H-900 Z", fill: "#f8f9fa", "stroke-width": 7}), g);   // the snowy banks and the lake bed shape
  g.water = el("path", {d: "M262 470 H1358 L1290 900 H330 Z", fill: xGrad([[0, "#48cae4"], [1, "#023e8a"]])}, g);
  g.ice = el("path", xA({d: "M250 440 H1370 L1362 500 H258 Z", fill: "#e0fbfc", "stroke-width": 6}), g);
  el("path", {d: "M320 470 l40 -14 M700 480 l60 -20 M1100 470 l30 -16", stroke: "#90e0ef", "stroke-width": 5}, g);
  g.fish = el("g", {}, g); el("path", xA({d: "M-70 0 Q-20 -46 50 0 Q-20 46 -70 0 Z", fill: "#f4a261", "stroke-width": 5}), g.fish);
  el("path", xA({d: "M50 0 L96 -30 L90 0 L96 30 Z", fill: "#e76f51", "stroke-width": 5}), g.fish); el("circle", {cx: -40, cy: -8, r: 7, fill: INK}, g.fish);
  return g; }

/* ---------- a kitchen (the pupil's flat), copied from ep20/kit20.js e20Kitchen (EP20's own drawing, unchanged) */
function k22Kitchen(p) { const g = el("g", {}, p); xBg(g, xGrad([[0, "#fdf0d5"], [1, "#f6d7a7"]]));
  for (let r = 0; r < 6; r++) for (let c = 0; c < 22; c++) el("rect", {x: -150 + c * 90, y: 420 + r * 50, width: 86, height: 46, fill: "#fff", opacity: .55}, g);
  const w = el("g", {transform: "translate(1080 230)"}, g);   /* 12 Dec: left of the KEY WORDS shelf */ el("rect", xA({x: -260, y: -180, width: 520, height: 330, rx: 8, fill: "#fff", "stroke-width": 8}), w);
  const c = xClip(w, ["rect", {x: -246, y: -166, width: 492, height: 302}]); xBg(c, xGrad([[0, "#8ecae6"], [1, "#e0fbfc"]]));
  [[-200, -60, 160, 320], [10, -120, 180, 380]].forEach(([x, y, bw, bh]) => { el("rect", {x, y, width: bw, height: bh, fill: "#f1faee", stroke: "#adb5bd", "stroke-width": 3}, c); for (let r = 0; r < 8; r++) el("rect", {x: x + 10, y: y + 14 + r * 34, width: bw - 20, height: 14, fill: "#a8dadc"}, c); });
  el("path", {d: "M0 -166 V136", stroke: "#fff", "stroke-width": 10}, w);
  el("rect", xA({x: -700, y: 700, width: 3300, height: 50, fill: "#f8f9fa", "stroke-width": 7}), g); el("rect", {x: -700, y: 750, width: 3300, height: 400, fill: "#bc6c25"}, g);
  for (let i = 0; i < 8; i++) { el("rect", {x: -150 + i * 260, y: 780, width: 240, height: 260, rx: 10, fill: "#dda15e", stroke: "#99582a", "stroke-width": 4}, g); el("rect", {x: -40 + i * 260, y: 820, width: 40, height: 10, rx: 5, fill: "#6c584c"}, g); }
  return g; }

/* ---------- red wiggly heat lines with arrowheads pointing OUTWARD (house rule), radiating from (0, 0) */
function k22Heat(p, n = 6, r0 = 90, r1 = 170) { const g = el("g", {}, p); g.L = [];
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i - (n - 1) / 2) * .42, l = el("g", {transform: `rotate(${a * 180 / Math.PI})`}, g);
    let d = `M${r0} 0`; for (let k = 1; k <= 4; k++) d += ` Q${r0 + (k - .5) * (r1 - r0) / 4} ${k % 2 ? 12 : -12} ${r0 + k * (r1 - r0) / 4} 0`;
    el("path", {d, stroke: "#e63946", "stroke-width": 8, fill: "none", "stroke-linecap": "round"}, l);
    el("path", {d: `M${r1 - 4} -14 L${r1 + 18} 0 L${r1 - 4} 14`, stroke: "#e63946", "stroke-width": 8, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round"}, l); g.L.push(l); }
  return g; }

/* ---------- a jet (side view, facing right), about 200 long */
function k22Jet(p) { const g = el("g", {}, p); el("path", xA({d: "M-100 0 Q-90 -14 -60 -14 H70 Q100 -14 106 0 Q100 10 70 10 H-80 Q-100 10 -100 0 Z", fill: "#f8f9fa", "stroke-width": 4}), g);
  el("path", xA({d: "M-10 0 L-50 40 H-30 L30 4 Z", fill: "#adb5bd", "stroke-width": 4}), g); el("path", xA({d: "M-80 -12 L-100 -46 H-84 L-56 -12 Z", fill: "#4361ee", "stroke-width": 4}), g); return g; }

/* ---------- GEMINI as seen in the sky: its real bright stars (right ascension h, declination deg), with the stick figure of the twins;
   (x, y) = a flat view around RA 7h, Dec +24 deg, k px per degree (RA grows to the LEFT, as in the sky). The radiant of the Geminids:
   RA 7h 28m, Dec +32.5 deg, near Castor (NASA; IMO). */
const GEM = {castor: [7.577, 31.89], pollux: [7.755, 28.03], alhena: [6.629, 16.40], mebsuta: [6.732, 25.13], tejat: [6.383, 22.51], propus: [6.248, 22.51],
  wasat: [7.335, 21.98], mekbuda: [7.068, 20.57], alzirr: [6.755, 12.90], tau: [7.186, 30.25], iota: [7.429, 27.80], kappa: [7.741, 24.40], upsilon: [7.599, 26.90],
  theta: [6.880, 33.96], lambda: [7.301, 16.54], nu: [6.483, 20.21], radiant: [7.467, 32.5]};
const GEM_LINES = [["castor", "tau"], ["tau", "mebsuta"], ["mebsuta", "tejat"], ["tejat", "propus"], ["tau", "theta"], ["mebsuta", "nu"], ["tau", "iota"], ["iota", "upsilon"],
  ["upsilon", "pollux"], ["pollux", "kappa"], ["upsilon", "wasat"], ["wasat", "mekbuda"], ["mekbuda", "alhena"], ["wasat", "lambda"], ["mebsuta", "alzirr"]];
function k22GemXY(name, k = 34, cx = 810, cy = 470) { const [ra, de] = GEM[name], c = Math.cos(24 * Math.PI / 180); return [cx - (ra - 7.0) * 15 * c * k, cy - (de - 24) * k]; }
function k22Gemini(p, k = 34, cx = 810, cy = 470) { const g = el("g", {}, p); g.P = n => k22GemXY(n, k, cx, cy);
  g.lines = el("path", {d: GEM_LINES.map(([a, b]) => { const A = g.P(a), B = g.P(b); return `M${A[0].toFixed(1)} ${A[1].toFixed(1)} L${B[0].toFixed(1)} ${B[1].toFixed(1)}`; }).join(" "), stroke: "#90e0ef", "stroke-width": 4, opacity: .7, fill: "none"}, g);
  g.st = {}; Object.keys(GEM).filter(n => n !== "radiant").forEach(n => { const [x, y] = g.P(n), big = n === "castor" || n === "pollux" || n === "alhena";
    const s = el("g", {transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})`}, g); el("circle", {r: big ? 22 : 12, fill: "#fff", opacity: .3, filter: "url(#blur)"}, s);
    if (big) k22Spark(s, 26); el("circle", {r: big ? 9 : 6, fill: "#fff"}, s); g.st[n] = s; });
  return g; }
/* 17 Dec 2026: the KEY WORDS header read doubled on light backgrounds (its thick dark outline). In the episode it has no outline now and sits on
   a crisp dark pill: both go in a group that takes over the id, so the engine's fade-in (opacity on #shelfHead) moves them together. */
(function () { if (SHORT) return; const h = document.getElementById("shelfHead"); if (!h) return;
  const NS = "http://www.w3.org/2000/svg", g = document.createElementNS(NS, "g"), r = document.createElementNS(NS, "rect");
  h.parentNode.insertBefore(g, h); g.appendChild(r); g.appendChild(h);
  [["x", 1502], ["y", 51], ["width", 212], ["height", 38], ["rx", 19], ["fill", "#1b1b3a"], ["opacity", ".8"], ["stroke", "#fff"], ["stroke-opacity", ".35"], ["stroke-width", 2]].forEach(([k, v]) => r.setAttribute(k, v));
  h.removeAttribute("id"); g.setAttribute("id", "shelfHead"); g.setAttribute("opacity", "0");
  h.classList.remove("out"); h.setAttribute("stroke-width", "0"); h.setAttribute("opacity", "1"); h.setAttribute("x", "1515"); h.setAttribute("y", "78"); })();
