/* ep22/pov.js: TheOneApp, Explored EP22, the BE THE THING journey. You are ONE GRAIN OF SPACE DUST: you broke off the asteroid
   Phaethon long ago, you drift round the Sun along Phaethon's path (drawn TO SCALE from JPL's numbers), Earth ploughs into the trail in
   December, you hit the top of our air at 35 km a second (right across Singapore in 1.4 s), the air in front of you is squashed and rubs
   past you, squashed air heats up and glows, you melt and turn into hot gas, and the streak (mostly glowing air, much bigger than you) is
   about 100 km up, far above a jet at 11 km. Then the Sparkle Warp brings us back to East Coast Park.
   Natural sound only, no music. No white flash, no strobe (the glow ramps up and fades). Load after ep22/kit22.js and ep22/scenes.js.
   Every frame depends only on t. House rule: cut or move on Heart's words, no picture held over 10 s. */

const p22Tag = p => xYouTag(p, "You: one grain of space dust ✨");
const p22Card = (p, text) => chip(p, text, "#1b1b3a", {fs: SHORT ? 58 : 46});
// the soft yellow "this is you" edge, drawn in scene units so it frames the whole screen in the episode and in a Short alike
function p22Vig(p, col, a = .5) { const id = "p22v" + (++xUid), k = SHORT ? [1.08, 1.92] : [1.41, .81];
  const g = el("radialGradient", {id, gradientUnits: "userSpaceOnUse", cx: 810, cy: 470, r: 1000, gradientTransform: `translate(810 470) scale(${k[0]} ${k[1]}) translate(-810 -470)`}, xDefs());
  el("stop", {offset: .5, "stop-color": col, "stop-opacity": 0}, g); el("stop", {offset: 1, "stop-color": col, "stop-opacity": a}, g);
  return el("rect", {x: -700, y: -900, width: 3300, height: 3000, fill: `url(#${id})`}, p); }
const p22TagRun = (g, t, a, b) => { popAt(g, 810, SHORT ? 40 : 60, t, a); op(g, on(t, a, b, .3)); };
const p22Space = (p, c1 = "#0b0630", c2 = "#24124f") => xBg(p, xGrad([[0, c2], [1, c1]], "radialGradient", {cx: .5, cy: .45, r: .75}));
// a field of drifting grains (first person): near ones big and fast, far ones small and slow
function p22Grains(p, n, sd) { return field(p, n, sd, (e, i) => { const r = 26 + (i % 4) * 8; if (i % 5 === 0) k22Sand(e, r); else k22Grain(e, r, i + 3); }, .22); }
// an arrow (things in a row: a -> b)
function p22Arrow(p, col = "#ffd60a") { const g = el("g", {}, p); el("path", xA({d: "M-44 -16 H8 V-38 L46 0 L8 38 V16 H-44 Z", fill: col, "stroke-width": 5}), g); return g; }

/* ======================================================================================================================
   1. povDive (j0, silent): OUTSIDE: deep space, the Sun, Phaethon far out on its long oval path (to scale) with a faint dusty ribbon along
   it; the camera dives into the ribbon -> first person among the grains. The tag "You: one grain of space dust ✨". */
S.povDive = (() => { const s = scene("povDive", "#0b0630", "#24124f"), st = xWhole(s);
  s.A = el("g", {}, st); p22Space(s.A); k22Stars(s.A, 200, 41, -700, -900, 3300, 3000); s.cam = el("g", {}, s.A); s.orb = k22Orbits(s.cam, 380, 470, 480, {n: 700, spread: 30});
  op(s.orb.merc, 0); op(s.orb.earthPath, 0); op(s.orb.earth, 0); const q = s.orb.P(150); tf(s.orb.ph, `translate(${q[0]} ${q[1]}) scale(1.6)`);
  op(s.orb.sun, 0); s.sunK = el("g", {transform: "translate(470 480)"}, s.cam); g19Sun(s.sunK, 30, {spots: 0, prom: 0});   /* 17 Dec v2: the kit Sun (alive), not a flat disc */
  s.B = el("g", {}, st); p22Space(s.B, "#1b0b4a", "#3c1a78"); k22Stars(s.B, 160, 42, -700, -900, 3300, 3000); s.gr = p22Grains(s.B, 26, 5);
  s.vig = p22Vig(s.B, xYou, .5); s.tag = p22Tag(st);
  s.run = t => { const t0 = SC.povDive.t0, D = SC.povDive.t1 - t0, u = (t - t0) / D; xVis(s.A, u < .55); xVis(s.B, u >= .55);
    const T = s.orb.P(-35), e = ease(clamp(u / .55)), z = Math.exp(2.3 * e); tf(s.cam, `translate(810 480) scale(${z}) translate(${-lerp(810, T[0], e)} ${-lerp(480, T[1], e)})`);
    flyField(s.gr, .25 + (t - t0) * .12, 900); p22TagRun(s.tag, t, t0 + D * .6, SC.povDive.t1 + 3); };
  return s; })();

/* ======================================================================================================================
   2. povTrail (j1, j2): j1 FIRST PERSON drifting among the grains -> on "Long ago" Phaethon's huge dark rock fills the right side, a crumb
   breaks away towards us; card "ASTEROID 3200 PHAETHON · more than 3 miles (5 km) wide" -> on "Scientists" a big "?" over the rock: still
   being worked out. j2 OUTSIDE: the orbits TO SCALE (JPL: Phaethon 0.14 AU to 2.4 AU from the Sun, Earth's path 1 AU, Mercury's 0.39 AU);
   one row of names: the Sun, Mercury's path, Earth's path, Phaethon's path; card "ONCE ROUND THE SUN: ABOUT 1½ YEARS"; on "spread" the
   crumbs fill in all along Phaethon's path -> on "crumbs" the camera moves in on the ribbon. */
S.povTrail = (() => { const s = scene("povTrail", "#0b0630", "#24124f"), st = xWhole(s);
  s.A = el("g", {}, st); p22Space(s.A);
  { const mw = el("g", {transform: "translate(810 480) rotate(-24)"}, s.A), G = xGrad([[0, "#e4dcf5", .35], [.55, "#c9bfe6", .14], [1, "#c9bfe6", 0]], "radialGradient", {cx: .5, cy: .5, r: .5}); seed = 58;   /* 17 Dec: the Milky Way behind the river */
    for (let i = 0; i < 7; i++) el("ellipse", {cx: (i - 3) * 420 + (rnd() - .5) * 160, cy: (rnd() - .5) * 120, rx: 380 + rnd() * 260, ry: 120 + rnd() * 90, fill: G, opacity: .7}, mw);
    for (let i = 0; i < 260; i++) el("circle", {cx: ((rnd() - .5) * 3200).toFixed(1), cy: ((rnd() + rnd() + rnd() - 1.5) * 150).toFixed(1), r: (.6 + rnd() * 1.3).toFixed(2), fill: "#fff", opacity: (.25 + .5 * rnd()).toFixed(2)}, mw); }
  k22Stars(s.A, 220, 51, -700, -900, 3300, 3000); s.gA = p22Grains(s.A, 60, 7); s.vA = p22Vig(s.A, xYou, .45);
  s.B = el("g", {}, st); p22Space(s.B, "#120a33", "#3a2a6e"); k22Stars(s.B, 160, 52, -700, -900, 3300, 3000);
  s.rock = el("g", {}, s.B); k22Rock(s.rock, 420, 9); s.chunk = el("g", {}, s.B); k22Grain(s.chunk, 46, 21); s.dustB = el("g", {}, s.B); seed = 33;
  for (let i = 0; i < 40; i++) { const e = el("circle", {r: 3 + rnd() * 6, fill: "#bdb7cf", opacity: .7}, s.dustB); e.a = rnd() * 6.28; e.v = .3 + rnd(); }
  s.card = chip(st, "ASTEROID 3200 PHAETHON · more than 5 km (3 miles) wide", "#1b1b3a", {fs: SHORT ? 50 : 42}); s.C = el("g", {}, st); xBg(s.C, xGrad([[0, "#5a189a"], [1, "#9d4edd"]])); k22Stars(s.C, 80, 54, -700, -900, 3300, 3000); s.rockC = el("g", {transform: "translate(470 500) scale(.62)"}, s.C); k22Rock(s.rockC, 420, 9);
  s.q = cQ(s.C, 420); s.qc = chip(s.C, "🔬 Scientists are still finding out", "#3c096c", {fs: 48});
  s.D = el("g", {}, st); p22Space(s.D, "#060a24", "#1b2a5c"); k22Stars(s.D, 160, 53, -700, -900, 3300, 3000); s.cam = el("g", {}, s.D); s.orb = k22Orbits(s.cam, 380, 470, 480, {n: 900, spread: 28});
  s.lab = [["the Sun", "#ffd166"], ["Mercury's path", "#ced4da"], ["Earth's path", "#4cc9f0"], ["Phaethon's path", "#ffd166"]].map(([n, c]) => g19Label(s.D, n, INK, 34, c));
  s.cardD = p22Card(st, "ONCE ROUND THE SUN: ABOUT 1½ YEARS"); s.scale = chip(s.D, "📏 DRAWN TO SCALE", "#2d6a4f", {fs: 34});
  s.run = t => { const a = (w, f) => xW("j1", w, f), b = (w, f) => xW("j2", w, f), s1 = xSeg("j1"), s2 = xSeg("j2");
    const tB = a("long", .3) - .1, tC = a("scientists", .75) - .1, tD = s2 ? s2.t0 - .1 : 1e9;
    xVis(s.A, t < tB); xVis(s.B, xIn(t, tB, tC)); xVis(s.C, xIn(t, tC, tD)); xVis(s.D, t >= tD);
    flyField(s.gA, .3 + t * .07, 900);
    // B: the rock, a chunk breaking off towards us; the camera drifts back slowly
    const kb = ramp(t, tB, tB + 6); tf(s.rock, `translate(${1250 - 120 * kb} ${470}) scale(${1.25 - .35 * kb}) rotate(${-8 * kb})`);
    const kc = ramp(t, tB + .4, tB + 4); tf(s.chunk, `translate(${lerp(900, 420, kc)} ${lerp(470, 640, kc)}) scale(${1 + 1.6 * kc})`);
    [...s.dustB.childNodes].forEach(e => { const r = 40 + 400 * ((kc * e.v + e.a / 6.28) % 1); tf(e, `translate(${900 - 80 * kc + Math.cos(e.a) * r} ${470 + Math.sin(e.a) * r * .7})`); });
    pCard(s.card, t, a("phaethon", .6), tC, 190); cQRun(s.q, 1150, 420, t, tC + .1); popAt(s.qc, 810, 880, t, a("working", .85)); tf(s.rockC, `translate(470 500) scale(.62) rotate(${4 * Math.sin(t * .8)})`);
    // D: the orbits to scale
    const kz = ease(ramp(t, b("crumbs", .9) - .2, b("crumbs", .9) + 1.2)), T = s.orb.P(-150);
    tf(s.cam, `translate(810 480) scale(${lerp(1, 2.6, kz)}) translate(${-lerp(810, T[0], kz)} ${-lerp(480, T[1], kz)})`);
    const kr = ramp(t, b("spread", .55) - .1, b("spread", .55) + 2.2); s.orb.crumbs.forEach(e => op(e, .3 + .7 * ramp(kr * 360 - 180, e.nu, e.nu + 30)));
    op(s.orb.rib, .25 + .75 * ramp(t, b("spread", .55) - .1, b("spread", .55) + .3));
    const nu = 100 + 40 * ramp(t, tD, tD + 9); const pq = s.orb.P(nu); tf(s.orb.ph, `translate(${pq[0]} ${pq[1]}) scale(1.4)`); tf(s.orb.earth, `translate(${s.orb.E(40)[0]} ${s.orb.E(40)[1]})`);
    const L = [[470, 418, "sun"], [470, 652, "mercury"], [470, 72, "earth's"], [1250, 290, "phaethon's"]], ko = 1 - kz;
    s.lab.forEach((g, i) => { popAt(g, L[i][0], L[i][1], t, tD + .4 + i * .35); op(g, ramp(t, tD + .35 + i * .35, tD + .5 + i * .35) * ko); });
    pCard(s.cardD, t, tD + 1.9, b("spread", .55), 900); popAt(s.scale, 1250, 210, t, tD + .6); op(s.scale, ko); };
  return s; })();

/* ======================================================================================================================
   3. povOrbit (j3 silent, j4): OUTSIDE: closer in on the crossing; Earth moves along its path towards the ribbon (heliocentric longitude
   about 30 deg -> 82 deg, its place in mid-December); a calendar page flips NOVEMBER -> DECEMBER -> on "ploughs" Earth sweeps into the
   crumbs -> on "And right now" FIRST PERSON: the real Earth grows from a dot until it fills the screen. */
S.povOrbit = (() => { const s = scene("povOrbit", "#060a24", "#1b2a5c"), st = xWhole(s);
  s.A = el("g", {}, st); p22Space(s.A, "#060a24", "#1b2a5c"); k22Stars(s.A, 160, 61, -700, -900, 3300, 3000); s.cam = el("g", {}, s.A); s.orb = k22Orbits(s.cam, 380, 470, 480, {n: 900, spread: 28});
  s.cal = el("g", {}, s.A); el("rect", xA({x: -170, y: -90, width: 340, height: 180, rx: 20, fill: "#fffaf0", "stroke-width": 6}), s.cal); s.calH = el("rect", {x: -166, y: -86, width: 332, height: 70, rx: 16, fill: "#457b9d"}, s.cal);
  s.m1 = xT(s.cal, 0, -36, "NOVEMBER", 40, "#fff"); s.m2 = xT(s.cal, 0, -36, "DECEMBER", 40, "#fff"); s.dE = xT(s.cal, 0, 60, "🌍 → ✨", 56, INK, {class: ""});
  s.lbE = g19Label(s.cam, "Earth", INK, 30, "#4cc9f0");
  s.B = el("g", {}, st); p22Space(s.B, "#03071e", "#14213d"); k22Stars(s.B, 200, 62, -700, -900, 3300, 3000); s.earth = k22Earth(s.B, 380); s.vB = p22Vig(s.B, xYou, .45); s.tag = p22Tag(st);
  s.run = t => { const t0 = SC.povOrbit.t0, b = (w, f) => xW("j4", w, f), tB = b("and", .55) - .1;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    const lon = lerp(28, 82, ease(ramp(t, t0, b("ploughs", .35) + .8))), E = s.orb.E(lon); tf(s.orb.earth, `translate(${E[0]} ${E[1]}) scale(1.5)`); 
    const C = s.orb.E(82), kz = ease(ramp(t, t0, t0 + 2.2)) * .5 + .5 * ease(ramp(t, b("ploughs", .35), b("ploughs", .35) + 1.5));
    tf(s.cam, `translate(810 480) scale(${lerp(1, 3.2, kz)}) translate(${-lerp(810, C[0], kz)} ${-lerp(480, C[1], kz)})`);
    const zc = lerp(1, 3.2, kz); popAt(s.lbE, E[0] + 60 / zc, E[1] - 50 / zc, t, t0 + .3, .9 / zc);
    const tp = b("ploughs", .35); s.orb.crumbs.forEach(e => { if (e.f0 === undefined) { e.f0 = e.getAttribute("fill"); e.x = +e.getAttribute("cx"); e.y = +e.getAttribute("cy"); }
      const hit = t > tp && Math.hypot(e.x - E[0], e.y - E[1]) < 34; set(e, "fill", hit ? "#ff9f1c" : e.f0); set(e, "r", hit ? 4 : e.r0 || (e.r0 = e.getAttribute("r"))); });
    const fl = ramp(t, t0 + 1.2, t0 + 1.45); op(s.m1, 1 - fl); op(s.m2, fl); set(s.calH, "fill", fl > .5 ? "#e63946" : "#457b9d"); const kc = ease(ramp(t, t0 + 1.7, t0 + 2.4)); tf(s.cal, `translate(${lerp(810, 200, kc)} ${lerp(470, 150, kc)}) scale(${lerp(2.6, .9, kc) * Math.max(0, pop(t, t0 + .1))})`); op(s.cal, ramp(t, t0, t0 + .1));
    // B: the real Earth grows from a dot until it fills the screen
    const g = Math.exp(lerp(Math.log(.03), Math.log(2.6), ease(ramp(t, tB, (xSeg("j4") || {t1: tB + 4}).t1 + .3)))); tf(s.earth, `translate(810 480) scale(${g}) rotate(${6 * ramp(t, tB, tB + 6)})`);
    p22TagRun(s.tag, t, tB + .3, SC.povOrbit.t1 + 3); };
  return s; })();

/* ======================================================================================================================
   4. povApproach (j5): FIRST PERSON: Earth's curved edge below, the thin blue band of air rising to meet us; card "35 km a second ·
   22 miles a second" -> on "That's right across Singapore" OUTSIDE: Singapore's real outline, a dash from Tuas to the east tip in 1.4 s
   of real time, a timer "1.4 s" and "about 49 km" (SingStat: the main island is about 49 km east to west; 49 / 35 = 1.4). */
S.povApproach = (() => { const s = scene("povApproach", "#03071e", "#14213d"), st = xWhole(s), M = GEO22.SG;
  s.A = el("g", {}, st); p22Space(s.A, "#03071e", "#14213d"); k22Stars(s.A, 200, 71, -700, -900, 3300, 3000); s.limb = el("g", {}, s.A);
  el("circle", {r: 3040, fill: "#8ecae6", opacity: .3, filter: "url(#blur)"}, s.limb); el("circle", {r: 3000, fill: xGrad([[0, "#4d7fb8"], [.035, "#1d3f73"], [.2, "#0a1a38"]], "radialGradient", {cx: .5, cy: 0, r: 1})}, s.limb);   /* 17 Dec: the NIGHT side (the Geminids hit the side away from the Sun) */
  seed = 72; for (let i = 0; i < 18; i++) { const a = -Math.PI / 2 + (rnd() - .5) * .9, r = 2860 - rnd() * 300; el("ellipse", {cx: Math.cos(a) * r, cy: Math.sin(a) * r, rx: 120 + rnd() * 200, ry: 26 + rnd() * 30, fill: "#c9d6ea", opacity: .2, transform: `rotate(${a * 180 / Math.PI + 90} ${Math.cos(a) * r} ${Math.sin(a) * r})`}, s.limb); }
  seed = 74; for (let i = 0; i < 26; i++) { const a0 = -Math.PI / 2 + (rnd() - .5) * .85, r0 = 2985 - rnd() * 280, n = 3 + Math.floor(rnd() * 6);   /* city lights, in clusters */
    for (let j = 0; j < n; j++) { const a = a0 + (rnd() - .5) * .012, r = r0 - rnd() * 22; el("circle", {cx: Math.cos(a) * r, cy: Math.sin(a) * r, r: 2 + rnd() * 3.5, fill: rnd() < .7 ? "#ffd166" : "#ffb703", opacity: .5 + rnd() * .45}, s.limb); } }
  s.air = el("circle", {r: 3060, fill: "none", stroke: "#a9def9", "stroke-width": 40, opacity: .55}, s.limb);
  s.lines = []; seed = 73; for (let i = 0; i < 24; i++) s.lines.push({e: el("path", {d: "M0 0 L0 -120", stroke: "#e0fbfc", "stroke-width": 4, opacity: .5, "stroke-linecap": "round"}, s.A), x: -100 + rnd() * 1820, p: rnd()});
  s.vA = p22Vig(s.A, xYou, .45); s.card = p22Card(st, "35 km a second · 22 miles a second"); s.lbA = g19Label(s.A, "the top of our air", INK, 36, "#a9def9");
  s.B = el("g", {}, st); xBg(s.B, "#48cae4"); s.Bm = el("g", {transform: SHORT ? "translate(810 470) scale(.8) translate(-777 -520)" : ""}, s.B); g19Map(s.Bm, M, {land: "#95d5b2", sea: "#48cae4"}); s.dash = el("path", {fill: "none", stroke: "#e85d04", "stroke-width": 16, "stroke-linecap": "round", "stroke-dasharray": "2 28"}, s.Bm);
  s.gB = el("g", {}, s.Bm); k22Grain(s.gB, 22, 4); el("circle", {r: 46, fill: "#ffd60a", opacity: .5, filter: "url(#blur)"}, s.gB);
  s.tm = el("g", {}, s.B); el("rect", xA({x: -150, y: -70, width: 300, height: 140, rx: 30, fill: "#fffaf0", "stroke-width": 7}), s.tm); s.tmT = xT(s.tm, 0, 26, "0.0 s", 76, "#e85d04", {class: ""});
  s.km = g19Label(s.Bm, "↔ about 49 km", INK, 60); s.lT = g19Label(s.Bm, "Tuas", INK, SHORT ? 64 : 34); s.lE = g19Label(s.Bm, "east tip", INK, SHORT ? 64 : 34);
  s.run = t => { const a = (w, f) => xW("j5", w, f), sg = xSeg("j5"), t0 = SC.povApproach.t0, tB = a("that's", .5) - .1;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    const k = ease(ramp(t, t0, tB)); tf(s.limb, `translate(810 ${lerp(3880, 3330, k)})`); set(s.air, "stroke-width", lerp(40, 120, k));
    s.lines.forEach(o => { const q = ((t * 1.6 + o.p) % 1); tf(o.e, `translate(${o.x} ${lerp(1100, -100, q)})`); op(o.e, .5 * Math.sin(q * Math.PI)); });
    pCard(s.card, t, a("thirty-five", .45), tB, 120); popAt(s.lbA, 810, 760 - 400 * k, t, a("air", .3)); op(s.lbA, ramp(t, a("air", .3), a("air", .3) + .2) * (1 - ramp(t, tB - .5, tB - .2)));
    // B: Tuas -> the east tip in 1.4 s of real time
    const T = M.tuas, E = M.east, ts = a("singapore", .7) - .1, u = clamp((t - ts) / 1.4), x = lerp(T[0], E[0], u), y = lerp(T[1], E[1], u);
    set(s.dash, "d", `M${T[0]} ${T[1]} L${x.toFixed(1)} ${y.toFixed(1)}`); tf(s.gB, `translate(${x} ${y})`); op(s.gB, t > ts ? 1 : 0);
    s.tmT.textContent = `${(1.4 * u).toFixed(1)} s`; popAt(s.tm, 810, 860, t, tB + .1); popAt(s.lT, T[0] + 20, T[1] + 70, t, tB + .2); popAt(s.lE, E[0] - 40, E[1] - 70, t, tB + .3);
    popAt(s.km, 780, 230, t, ts + 1.5); };
  return s; })();

/* ======================================================================================================================
   5. povEntry (j6 silent, j7): FIRST PERSON (just behind the grain): the air rushes past; a faint glow starts in front -> j7 on "squashed"
   the camera moves in: a cap of squashed air builds in front of the grain, orange then yellow; air rubs past the sides; one row of things:
   squashed air -> hot air -> glowing air (on "squashed", "heats", "glows"); on "glows" the whole glow swells (a slow ramp, no flash). */
S.povEntry = (() => { const s = scene("povEntry", "#0d1b4a", "#1d3e7a"), st = xWhole(s);
  s.A = el("g", {}, st); s.bg = xBg(s.A, xGrad([[0, "#0a1236"], [1, "#25509a"]])); s.warm = xBg(s.A, xGrad([[0, "#3d0e0e"], [.6, "#c44512"], [1, "#ffb703"]], "radialGradient", {cx: .45, cy: .6, r: .8}));
  s.cam = el("g", {}, s.A); s.rig = el("g", {transform: "rotate(145)"}, s.cam); s.flow = []; seed = 81;
  for (let i = 0; i < 46; i++) s.flow.push({e: el("path", {d: "M0 0 H-300", stroke: i % 3 ? "#bde0fe" : "#ffe8a3", "stroke-width": 4 + rnd() * 5, opacity: .6, "stroke-linecap": "round"}, s.rig), y: (rnd() - .5) * 1900, p: rnd()});
  s.trail = el("ellipse", {cx: -330, cy: 0, rx: 360, ry: 100, fill: "#ffb703", opacity: 0, filter: "url(#blur)"}, s.rig);
  s.glow = el("ellipse", {cx: 120, cy: 0, rx: 190, ry: 230, fill: "#ff9f1c", opacity: .5, filter: "url(#blur)"}, s.rig);
  s.cap = el("path", {d: "M30 -130 Q215 0 30 130 Q118 0 30 -130 Z", fill: "#ff7b00", stroke: "#ffd60a", "stroke-width": 6}, s.rig);
  s.grain = el("g", {}, s.rig); k22Grain(s.grain, 60, 3);
  s.rubs = [-1, 1].map(k => el("path", {d: `M70 ${k * 95} Q-40 ${k * 150} -380 ${k * 150}`, stroke: "#ffd166", "stroke-width": 12, fill: "none", opacity: 0, "stroke-linecap": "round", "stroke-dasharray": "44 30"}, s.rig));
  s.vA = p22Vig(s.A, xYou, .4); s.tag = p22Tag(st);
  s.row = el("g", {}, st); s.items = [["squashed air", "#3a86ff", "squashed"], ["hot air", "#e85d04", "heats"], ["glowing air", "#f4a261", "glows"]].map(([n, c, w]) => { const g = chip(s.row, n, c, {fs: SHORT ? 56 : 40}); g.w = w; return g; });
  s.arr = [0, 1].map(() => { const o = el("g", {}, s.row); const ar = p22Arrow(o); if (SHORT) tf(ar, "rotate(90)"); return o; });
  s.run = t => { const t0 = SC.povEntry.t0, b = (w, f) => xW("j7", w, f), tq = b("squashed", .45) - .1, tg = b("glows", .9);
    const kz = ease(ramp(t, tq, tq + 1.4)), ro = 6 * ease(ramp(t, b("rubs", .5), b("rubs", .5) + 1.5)); tf(s.cam, `translate(810 470) rotate(${-ro}) scale(${lerp(.8, 1.45, kz)})`);
    s.flow.forEach(o => { const q = (t * 1.8 + o.p) % 1; tf(o.e, `translate(${1300 - 2600 * q} ${o.y})`); op(o.e, .7 * Math.sin(q * Math.PI)); });
    const hot = ramp(t, t0 + .8, tq + 1.2) * .55 + .45 * ramp(t, tg - .3, tg + 1.6); op(s.warm, hot * .95); op(s.glow, .25 + .6 * hot); tf(s.glow, `scale(${.8 + 1.2 * hot})`); op(s.trail, .7 * hot);
    set(s.cap, "fill", mix("#ff7b00", "#ffd60a", ramp(t, b("heats", .65), tg + .6))); tf(s.cap, `scale(${.5 + .7 * ramp(t, t0 + .6, tq + 1)})`); op(s.cap, ramp(t, t0 + .5, t0 + 1.5));
    s.rubs.forEach((e, i) => { op(e, .8 * ramp(t, b("rubs", .5) - .1, b("rubs", .5) + .3)); set(e, "stroke-dashoffset", t * 260); });
    tf(s.grain, `translate(${2 * Math.sin(t * 40)} ${2 * Math.cos(t * 37)})`); op(s.vA, 1 - .6 * hot);
    p22TagRun(s.tag, t, t0 + .2, tq);
    const X = SHORT ? [0, 0, 0] : [-430, 0, 430], Y = SHORT ? [-170, 0, 170] : [0, 0, 0]; tf(s.row, `translate(810 ${SHORT ? 980 : 80}) scale(${SHORT ? 1.2 : 1})`);   /* 12 Dec: a Short stacks the row (portrait) */
    s.items.forEach((g, i) => popAt(g, X[i], Y[i], t, b(g.w, .45 + .2 * i) - .05)); s.arr.forEach((g, i) => popAt(g, (X[i] + X[i + 1]) / 2, (Y[i] + Y[i + 1]) / 2, t, b(s.items[i + 1].w, .5) - .2, .8)); if (window.THUMB) op(s.row, 0); };
  return s; })();

/* ======================================================================================================================
   6. povBurn (j8, j9 silent): FIRST PERSON: you heat up too: the grain glows red, then orange; its edges melt and stream away behind as
   glowing gas, bit by bit, as it shrinks -> j9 the grain is gone; only the glowing trail fades over 2 s (no flash, no white screen). */
S.povBurn = (() => { const s = scene("povBurn", "#3d0e0e", "#c44512"), st = xWhole(s);
  s.A = el("g", {}, st); s.bg = xBg(s.A, xGrad([[0, "#3d0e0e"], [.6, "#c44512"], [1, "#ffb703"]], "radialGradient", {cx: .45, cy: .6, r: .8})); s.dark = xBg(s.A, xGrad([[0, "#03071e"], [1, "#1b1b3a"]]));
  s.cam = el("g", {}, s.A); s.gas = []; seed = 91;
  for (let i = 0; i < 60; i++) s.gas.push({e: el("circle", {r: 10 + rnd() * 26, fill: ["#ffd60a", "#ff9f1c", "#ff6d00"][i % 3], opacity: .7, filter: "url(#blur)"}, s.cam), a: (rnd() - .5) * 1.2, p: rnd(), v: .6 + rnd() * .6});
  s.glow = el("ellipse", {cx: -20, cy: 60, rx: 300, ry: 280, fill: "#ffb703", opacity: .55, filter: "url(#blur)"}, s.cam);
  s.grain = el("g", {}, s.cam); s.gb = el("g", {}, s.grain); k22Grain(s.gb, 70, 3); s.hotC = el("circle", {r: 74, fill: "#ff6d00", opacity: 0}, s.grain);
  s.drips = [0, 1, 2, 3].map(i => el("path", {d: "M0 0 q8 26 0 46 q-8 -20 0 -46 Z", fill: "#ffd60a", stroke: "#ff6d00", "stroke-width": 3}, s.grain));
  s.ch = chip(st, "🔥 HOTTER AND HOTTER", "#e85d04", {fs: 44}); s.c2 = chip(st, "💨 melting into hot gas", "#9d0208", {fs: 44});
  s.run = t => { const t0 = SC.povBurn.t0, a = (w, f) => xW("j8", w, f), s9 = xSeg("j9"), tg = s9 ? s9.t0 - .2 : SC.povBurn.t1 - 2;
    const k = ramp(t, t0, a("gas", .8) + .5), gone = ramp(t, tg - .4, tg + .2), fade = ramp(t, tg, tg + 2.0);
    tf(s.cam, `translate(810 ${470}) scale(${1.3 - .35 * ramp(t, t0, tg + 2)}) rotate(${-4 + 8 * ramp(t, t0, tg + 2)})`);
    op(s.hotC, .65 * ramp(t, a("hotter", .4), a("hotter#2", .6) + .4)); set(s.hotC, "fill", mix("#9d0208", "#ffb703", ramp(t, a("hotter", .4), a("melt", .5))));
    tf(s.grain, `scale(${Math.max(0, 1 - .9 * ramp(t, a("melt", .45), tg))})`); op(s.grain, 1 - gone);
    s.drips.forEach((e, i) => { const q = (t * 1.2 + i * .25) % 1, an = -50 + i * 30; tf(e, `rotate(${an}) translate(0 ${-70 - 30 * q}) scale(${ramp(t, a("melt", .45), a("melt", .45) + .4)})`); op(e, 1 - q); });
    const gs = ramp(t, a("melt", .5), a("gas", .8)); s.gas.forEach(o => { const q = (t * o.v * .7 + o.p) % 1, d = 60 + q * 900;
      tf(o.e, `translate(${Math.cos(-.65 + o.a * .6) * d} ${-Math.sin(.65 + o.a * .6) * d * .9})`); op(o.e, gs * (1 - q) * (1 - fade) * .9); });
    op(s.glow, (.4 + .4 * k) * (1 - fade)); op(s.bg, 1 - fade * .85); op(s.dark, fade * .85);
    popAt(s.ch, 810, 120, t, a("hotter", .4)); op(s.ch, ramp(t, a("hotter", .4), a("hotter", .4) + .2) * (1 - ramp(t, a("melt", .45) - .2, a("melt", .45)))); popAt(s.c2, 810, 120, t, a("melt", .45)); op(s.c2, ramp(t, a("melt", .45), a("melt", .45) + .2) * (1 - ramp(t, tg, tg + .5))); };
  return s; })();

/* ======================================================================================================================
   7. povStreak (j10): OUTSIDE, CLOSE: the long bright streak across a dark sky; a magnifying circle at its head shows the tiny grain inside
   a much bigger glow; one label row: "the streak" / "glowing hot air" -> on "About a hundred kilometres up" a SIDE VIEW TO SCALE (6.5 px a
   km): the ground at y 900, the meteor band 80-120 km, the streak at about 100 km, a jet at 11 km far below; card "80-120 km up · 50-75
   miles"; on "completely" the streak fades away. */
S.povStreak = (() => { const s = scene("povStreak", "#03071e", "#1b263b"), st = xWhole(s), PX = 6.5, GY = 900;
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#020414"], [.7, "#0d1b3d"], [1, "#2b2a5e"]])); k22Stars(s.A, 260, 101, -700, -900, 3300, 3000); s.camA = el("g", {}, s.A);
  s.sk = k22Streak(s.camA); s.mag = el("g", {}, s.camA); el("circle", xA({r: 190, fill: "#0d1b3d", "stroke-width": 10, stroke: "#fff"}), s.mag);
  const mc = xClip(s.mag, ["circle", {r: 185}]); el("ellipse", {cx: 70, cy: -30, rx: 260, ry: 110, fill: "#ff9f1c", opacity: .8, filter: "url(#blur)", transform: "rotate(-24)"}, mc);
  el("ellipse", {cx: 40, cy: -14, rx: 200, ry: 70, fill: "#ffd60a", opacity: .85, transform: "rotate(-24)"}, mc); s.mg = el("g", {transform: "translate(-80 30)"}, mc); k22Grain(s.mg, 16, 3);
  el("path", xA({d: "M134 134 L250 250", "stroke-width": 26, stroke: "#fff"}), s.mag); s.mgL = g19Label(s.mag, "you", INK, SHORT ? 46 : 30, xYou);
  s.rowA = xRows(s.A, "the streak", "glowing hot air", INK, "#e85d04", 56, 46); s.big = chip(s.A, "🔍 MUCH BIGGER THAN YOU", "#7b2cbf", {fs: SHORT ? 56 : 42});
  s.B = el("g", {}, st); xBg(s.B, xGrad([[0, "#0d1b3d"], [.5, "#2a4d8f"], [.85, "#5fa8d3"], [1, "#bde0fe"]])); k22Stars(s.B, 90, 102, -700, -900, 3300, 900);
  s.band = el("rect", {x: -700, y: GY - 120 * PX, width: 3300, height: 40 * PX, fill: "#ffd166", opacity: .14}, s.B);
  [0, 20, 40, 60, 80, 100, 120].forEach(h => { el("path", {d: `M-120 ${GY - h * PX} H-60`, stroke: "#e0fbfc", "stroke-width": 4}, s.B); xT(s.B, -20, GY - h * PX + (h ? 12 : -12), `${h} km`, 32, "#fff", {"text-anchor": "start"}); });   /* 12 Dec: "0 km" above the ground */
  el("rect", {x: -700, y: GY, width: 3300, height: 1200, fill: "#2d6a4f"}, s.B); el("path", {d: `M-700 ${GY} H2600`, stroke: INK, "stroke-width": 6}, s.B);
  dBlocks(s.B, GY, {list: [[700, 30, 3], [740, 24, 4], [770, 30, 3], [810, 26, 4]]});   /* 12 Dec: the city to scale: a thin strip (tall buildings are well under 1 km) */
  s.skB = k22Streak(s.B); s.jet = el("g", {}, s.B); k22Jet(s.jet); s.jetL = g19Label(s.B, "a jet: about 11 km up", INK, 34, "#e0fbfc"); s.skL = g19Label(s.B, "the streak: about 100 km up", INK, 36, "#ffd166");
  s.card = p22Card(st, "80-120 km up · 50-75 miles"); s.sc = chip(s.B, "📏 HEIGHTS DRAWN TO SCALE", "#2d6a4f", {fs: 34});
  s.run = t => { const t0 = SC.povStreak.t0, a = (w, f) => xW("j10", w, f), tB = a("about", .62) - .1;
    xVis(s.A, t < tB); xVis(s.B, t >= tB);
    const kA = ease(ramp(t, t0, tB)); tf(s.camA, `translate(${810 + 60 * kA} ${480 - 30 * kA}) scale(${1.25 - .3 * kA}) translate(-810 -480)`);
    s.sk.set(860, 430, 154, 1500, 40, 1); tf(s.mag, `translate(860 430) scale(${(SHORT ? 1.25 : 1) * Math.max(0, pop(t, a("isn't", .2) - .1))})`); tf(s.mgL, "translate(-80 -60)");
    popAt(s.rowA, 400, 760, t, a("air", .55)); popAt(s.big, SHORT ? 810 : 1000, SHORT ? 880 : 760, t, a("bigger", .8));
    // B: to scale
    const yS = GY - 100 * PX, fe = SC.povStreak.t1; k22StreakRun(s.skB, t, tB + .1, 4.5, 1500, yS - 40, 600, yS + 25, 600, 14, 1.2);
    if (t > a("completely", .8) - .3) { op(s.skB, 1 - ramp(t, a("completely", .8) - .3, a("completely", .8) + .9)); }
    const jx = 300 + 90 * (t - tB); tf(s.jet, `translate(${jx} ${GY - 11 * PX}) scale(.5)`); popAt(s.jetL, jx + 20, GY - 11 * PX - 60, t, a("plane", .7) - .1);
    popAt(s.skL, 1050, yS - 90, t, a("hundred", .7)); pCard(s.card, t, a("kilometres", .7), fe + 1, 520); popAt(s.sc, 1420, 960, t, tB + .5); };
  return s; })();

/* ======================================================================================================================
   8. povGrow (j11, silent): the Sparkle Warp the other way -> East Coast Park at night: the same silent yellow streak; the pupil points;
   the buddies pop back to normal size on the mat. Card "BACK TO NORMAL SIZE! ✨". */
S.povGrow = (() => { const s = scene("povGrow", NIGHT1, NIGHT2), st = xWhole(s);
  s.A = el("g", {}, st); xBg(s.A, xGrad([[0, "#ffd166"], [.35, "#7b2cbf"], [1, "#10002b"]], "radialGradient", {cx: .5, cy: .5, r: .7}));
  seed = 36; s.stars = []; for (let i = 0; i < 40; i++) { const e = el("g", {}, s.A); pStar(e, 10 + rnd() * 16, RAIN[i % 7]); s.stars.push({e, a: rnd() * Math.PI * 2, p: rnd()}); }
  s.B = el("g", {}, st); s.beach = k22Beach(s.B); s.sk = k22Streak(s.B); s.fam = cFamily(s.B); s.card = p22Card(st, "BACK TO NORMAL SIZE! ✨");
  s.run = t => { const t0 = SC.povGrow.t0, D = SC.povGrow.t1 - t0, u = (t - t0) / D; xVis(s.A, u < .4); xVis(s.B, u >= .4);
    const w = 1 - u / .4; s.stars.forEach(o => { const q = ((w * 1.4 + o.p) % 1 + 1) % 1, r = 60 + q * q * 1300; tf(o.e, `translate(${810 + Math.cos(o.a + w) * r} ${480 + Math.sin(o.a + w) * r}) rotate(${q * 360}) scale(${.4 + q * 1.8})`); op(o.e, Math.sin(q * Math.PI)); });
    s.beach.run(t); k22StreakRun(s.sk, t, t0 + D * .45, 1.0, 1450, 60, 850, 300, 420, 8, 1.0);
    cFamilyRun(s.fam, t, {point: t0 + D * .5, look: true, H: 210 * Math.max(.02, ease(ramp(u, .42, .75)))}); pCard(s.card, t, t0 + D * .5, SC.povGrow.t1 + .6, 150); };
  return s; })();

/* 12 Dec: a Short whose question wraps to three lines: the "TheOneApp, Explored" pill moves up so it no longer sits on the heading */
if (SHORT && document.getElementById("tag")) KF.add(document.getElementById("tag"), () => { if (CFG.headLines && CFG.headLines.length > 2) document.getElementById("tag").setAttribute("transform", `translate(${W / 2 - 250} -18)`); });
