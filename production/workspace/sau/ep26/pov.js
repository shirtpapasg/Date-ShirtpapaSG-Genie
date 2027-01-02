/* ep26/pov.js: TheOneApp, Explored EP26, the BE THE THING journey. You are ONE AEDES MOSQUITO EGG, stuck to the wet wall of a flowerpot
   plate in an HDB corridor, just above the water (CDC). The pupil's watering raises the water and covers you: you hatch into a larva, a
   wriggler, hanging just under the surface; in about four days you become a pupa (comma-shaped, at the surface, it does not eat); two days
   later you climb out of the split case as an adult and fly (egg to adult in about a week, NEA). You are a female: males drink plant juices,
   you need blood to make your eggs (no blood is ever drawn). You follow the carbon dioxide someone breathes out, then smell skin and feel
   warmth: a warm arm on the railing. POP: back to normal size just before you land (rule 3: no bite).
   Natural sound only, no music. The adult is small and friendly (no fangs, no needle close-up). Every frame depends only on t. */

const pTag = (p, s = "You: one mosquito egg") => xYouTag(p, s);
const pId = (a, b) => xSeg(a) ? a : b;                      // a Short can use a cut line with its own id (j7 -> j7s)
const UW = (p, c1 = "#bdf3ff", c2 = "#1b8aa6") => xBg(p, xGrad([[0, c1], [1, c2]]));
/* the plate's wet wall, close up, from just in front of it: the wall fills the picture, the water's edge low down (g.wl = waterline y),
   a row of black eggs stuck just above it (g.eggs; g.you = yours, with a yellow ring). g.lev(y): the water's top at y. */
function pWall(p, o = {}) { const g = nG(p), WL = o.wl || 700;
  xBg(g, xGrad([[0, "#b5633b"], [.5, "#d98a5f"], [1, "#c9764a"]], "linearGradient", {x1: 0, y1: 0, x2: 1, y2: 1}));
  for (let i = 0; i < 9; i++) el("path", {d: `M${-200 + i * 260} -100 Q${-140 + i * 260} 300 ${-210 + i * 260} 700`, fill: "none", stroke: "#fff", "stroke-width": 10 + (i % 3) * 6, opacity: .1}, g);
  seed = 44; for (let i = 0; i < 26; i++) { const x = -150 + rnd() * 1900, y = -40 + rnd() * 560, r = 6 + rnd() * 14; el("ellipse", {cx: x, cy: y, rx: r, ry: r * 1.25, fill: "#fff", opacity: .28}, g); el("circle", {cx: x - r * .3, cy: y - r * .4, r: r * .3, fill: "#fff", opacity: .8}, g); }
  g.caus = nG(g, {opacity: .18}); for (let i = 0; i < 8; i++) el("path", {d: `M${-200 + i * 280} ${WL - 160} q60 -30 120 0 t120 0`, fill: "none", stroke: "#fff3c4", "stroke-width": 9}, g.caus);
  g.eggs = nG(g); seed = 7; for (let i = -6; i <= 6; i++) if (i) { const e = q9Egg(g.eggs, 4.2); tf(e, `translate(${810 + i * 175 + (rnd() - .5) * 30} ${WL - 70 + (rnd() - .5) * 26}) rotate(${(rnd() - .5) * 30})`); }
  g.you = nG(g); el("ellipse", {rx: 115, ry: 62, fill: "none", stroke: xYou, "stroke-width": 12}, g.you); q9Egg(g.you, 4.6); tf(g.you, `translate(810 ${WL - 70})`);
  g.wat = nG(g); g.wr = el("rect", {x: -700, y: WL, width: 3300, height: 2000, fill: WAT, opacity: .85}, g.wat); g.wline = el("path", {stroke: WAT2, "stroke-width": 10, fill: "none"}, g.wat);
  g.wsh = el("path", {stroke: "#fff", "stroke-width": 6, fill: "none", opacity: .8}, g.wat);
  g.lev = (y, t) => { set(g.wr, "y", y); let d = "", e = ""; for (let x = -700; x <= 2600; x += 60) { const yy = y + 8 * Math.sin(x / 70 + t * 3); d += (x === -700 ? "M" : "L") + x + " " + yy.toFixed(1); e += (x === -700 ? "M" : "L") + x + " " + (yy + 22).toFixed(1); } set(g.wline, "d", d); set(g.wsh, "d", e); };
  g.lev(WL, 0); return g; }
/* under water, looking up at the bright surface (y = SY): light rays, floating specks, a few other wrigglers far off */
function pUnder(p, SY = 200) { const g = nG(p); UW(g); el("rect", {x: -700, y: -900, width: 3300, height: 900 + SY, fill: "#fff8d6"}, g);
  g.surf = el("path", {fill: "none", stroke: "#fff", "stroke-width": 12, opacity: .9}, g); g.glow = el("rect", {x: -700, y: SY, width: 3300, height: 140, fill: "#fff", opacity: .35, filter: "url(#blur)"}, g);
  g.rays = nG(g, {opacity: .16}); for (let i = 0; i < 7; i++) el("path", {d: `M${-100 + i * 300} ${SY} L${-20 + i * 300} ${SY} L${120 + i * 300} 1100 L${-60 + i * 300} 1100 Z`, fill: "#fff"}, g.rays);
  g.sp = []; seed = 21; for (let i = 0; i < 30; i++) g.sp.push({e: el("circle", {r: 3 + rnd() * 5, fill: "#fff", opacity: .5}, g), x: -150 + rnd() * 1900, y: SY + 40 + rnd() * 800, v: 6 + rnd() * 14});
  g.far = [-80, 320, 1300, 1640].map((x, i) => { const L = q9Larva(g, .9); tf(L, `translate(${x} ${SY + 4})`); op(L, .45); L.ph = i; return L; });
  g.run = t => { let d = ""; for (let x = -700; x <= 2600; x += 50) d += (x === -700 ? "M" : "L") + x + " " + (SY + 6 * Math.sin(x / 60 + t * 2.4)).toFixed(1); set(g.surf, "d", d);
    g.sp.forEach(s => { set(s.e, "cx", s.x + 10 * Math.sin(t + s.v)); set(s.e, "cy", ((s.y - t * s.v - SY) % 820 + 820) % 820 + SY + 20); }); g.far.forEach(L => L.run(t * 4 + L.ph * 2)); tf(g.rays, `translate(${30 * Math.sin(t * .6)} 0)`); };
  return g; }

/* ---- a place we fly through, in true perspective from the vanishing point: an HDB common corridor (copied from ep09/pov.js `hall`,
   kind "corridor" only; nothing in ep09/ is changed). The walls are at x = -760 and 760, the floor at y = 470, the ceiling at -470; the
   flats' doors and windows on the right, the parapet and the open air on the left. H.run(off) moves us forward by `off`. */
function pHall(p, sky) { const CX = VP[0], CY = VP[1], H = el("g", {}, p), W = 760, FL = 470, CE = -470, PT = 110, ZR = 16, Z0 = .2;
  const P = (x, y, z) => [+(CX + x / z).toFixed(1), +(CY + y / z).toFixed(1)], Q = pts => "M" + pts.map(q => q.join(" ")).join(" L") + " Z";
  const poly = (pts, fill, o = {}) => el("path", Object.assign({d: Q(pts), fill, stroke: INK, "stroke-width": 5, "stroke-linejoin": "round"}, o), H);
  fullRect(H, xGrad(sky));
  [[-170, 330, 260], [130, 250, 230], [400, 300, 200]].forEach(([x, y, w]) => { el("rect", {x, y, width: w, height: 800, fill: "#c9a5b4", opacity: .8}, H); for (let r = 0; r < 9; r++) el("rect", {x: x + 12, y: y + 20 + r * 44, width: w - 24, height: 12, fill: "#fff", opacity: .3}, H); });
  { const sn = el("g", {transform: "translate(330 420)"}, H), gl = el("circle", {r: 150, fill: "#fff3c4", filter: "url(#blur)", opacity: .9}, sn), ry = el("g", {opacity: .55}, sn);   // fix 12 Dec: the low Sun is never still
    for (let i = 0; i < 12; i++) el("path", {d: "M0 -66 V-92", stroke: "#fff6d6", "stroke-width": 8, "stroke-linecap": "round", transform: `rotate(${i * 30})`}, ry);
    el("circle", {r: 52, fill: "#fff6d6"}, sn); if (typeof KF !== "undefined") KF.add(sn, t => { tf(gl, `scale(${1 + .1 * Math.sin(t * 2.2)})`); tf(ry, `rotate(${(t * 12) % 360})`); }); }
  poly([P(-W, CE, Z0), P(W, CE, Z0), [CX, CY]], "#efe6cf"); poly([P(-W, FL, Z0), P(W, FL, Z0), [CX, CY]], "#c9c2b2");
  poly([P(W, CE, Z0), P(W, FL, Z0), [CX, CY]], "#f3ead2"); poly([P(-W, PT, Z0), P(-W, FL, Z0), [CX, CY]], "#fffaf0"); poly([P(-W, PT + 90, Z0), P(-W, PT + 170, Z0), [CX, CY]], "#f77f00", {stroke: "none"});
  const a0 = P(-W, CE, ZR), b0 = P(W, FL, ZR); el("rect", {x: a0[0], y: a0[1], width: b0[0] - a0[0], height: b0[1] - a0[1], fill: "#d8cdb2", stroke: INK, "stroke-width": 3}, H);
  H.dyn = el("g", {}, H); const D = H.items = [], add = (z0, len, make) => { const g = el("g", {}, H.dyn), it = {z0, len, g}; it.upd = make(g); D.push(it); };
  const DC = ["#2a9d8f", "#8d5b3a", "#3a86ff", "#c1121f"];
  for (let k = 0; k < ZR / 4; k++) { const b = k * 4;
    [0, 2].forEach(d => add(b + d, 0, g => { const l = el("line", {stroke: INK, "stroke-width": 3, opacity: .35}, g); return z => { const a = P(-W, FL, z), c = P(W, FL, z); set(l, "x1", a[0]); set(l, "y1", a[1]); set(l, "x2", c[0]); set(l, "y2", c[1]); }; }));
    add(b + 3.2, .3, g => { const e = el("path", {fill: "#e2d8bd", stroke: INK, "stroke-width": 4, "stroke-linejoin": "round"}, g); return (z, z2) => set(e, "d", Q([P(-W, CE, z), P(W, CE, z), P(W, CE, z2), P(-W, CE, z2)])); });
    add(b + .4, 1, g => { const e = el("path", {fill: DC[k % 4], stroke: INK, "stroke-width": 5, "stroke-linejoin": "round"}, g), gl = [.2, .4, .6, .8].map(() => el("line", {stroke: INK, "stroke-width": 3, opacity: .6}, g)), pl = el("path", {fill: "#fff", stroke: INK, "stroke-width": 3, "stroke-linejoin": "round"}, g);
      return (z, z2) => { set(e, "d", Q([P(W, -250, z), P(W, -250, z2), P(W, FL, z2), P(W, FL, z)])); gl.forEach((l, i) => { const zz = 1 / lerp(1 / z, 1 / z2, (i + 1) / 5), a = P(W, -250, zz), c = P(W, FL, zz); set(l, "x1", a[0]); set(l, "y1", a[1]); set(l, "x2", c[0]); set(l, "y2", c[1]); });
        const za = 1 / lerp(1 / z2, 1 / (z2 + .5), .15), zb = 1 / lerp(1 / z2, 1 / (z2 + .5), .85); set(pl, "d", Q([P(W, -230, za), P(W, -230, zb), P(W, -150, zb), P(W, -150, za)])); }; });
    add(b + 2.1, 1.2, g => { const e = el("path", {fill: "#9bd0e8", stroke: INK, "stroke-width": 5, "stroke-linejoin": "round"}, g), gl = [.25, .5, .75].map(() => el("line", {stroke: INK, "stroke-width": 3}, g));
      return (z, z2) => { set(e, "d", Q([P(W, -220, z), P(W, -220, z2), P(W, 70, z2), P(W, 70, z)])); gl.forEach((l, i) => { const y = lerp(-220, 70, (i + 1) / 4), a = P(W, y, z), c = P(W, y, z2); set(l, "x1", a[0]); set(l, "y1", a[1]); set(l, "x2", c[0]); set(l, "y2", c[1]); }); }; });
    add(b + 3.2, .3, g => { const f = el("path", {fill: "#fbf4e2", stroke: INK, "stroke-width": 5, "stroke-linejoin": "round"}, g), sd = el("path", {fill: "#e2d8bd", stroke: INK, "stroke-width": 5, "stroke-linejoin": "round"}, g);
      return (z, z2) => { set(sd, "d", Q([P(-W + 50, CE, z), P(-W + 50, CE, z2), P(-W + 50, FL, z2), P(-W + 50, FL, z)])); set(f, "d", Q([P(-W - 130, CE, z), P(-W + 50, CE, z), P(-W + 50, FL, z), P(-W - 130, FL, z)])); }; });
    add(b + 1.3, 0, g => { const s = el("g", {}, g); q9Pot(s); return z => { const a = P(-W + 190, FL - 30, z); tf(s, `translate(${a[0]} ${a[1]}) scale(${.62 / z})`); }; }); }
  H.P = P; H.run = off => { D.forEach(it => { const z = ((it.z0 - off + 2) % ZR + ZR) % ZR - 2, z2 = z + it.len; it.z = z; if (z2 < Z0 + .02) { op(it.g, 0); return; }
      op(it.g, clamp((ZR - 2 - z) / 3)); it.upd(Math.max(z, Z0), Math.max(z2, Z0 + .01)); });
    D.slice().sort((a, b) => b.z - a.z).forEach(it => H.dyn.appendChild(it.g)); };
  return H; }
const SKYC = [[0, "#ffcf8a"], [.6, "#ffe8c2"]];

/* ======================================================================================================================
   1. povDive (j0, silent): OUTSIDE: the corridor, the plant on its plate; the camera shrinks and dives at the plate's inner wall, just
   above the water -> the wall close up: a row of eggs stuck above the waterline; one is you: "You: one mosquito egg". */
S.povDive = (() => { const s = scene("povDive", "#f3ead2", "#e2d8bd"), st = xWhole(s);
  s.A = nG(st); s.camA = nG(s.A); s.cor = cCorr(s.camA); s.kid = cKidCan(s.camA);
  s.B = nG(st); s.camB = nG(s.B); s.wall = pWall(s.camB); s.tag = pTag(st);
  s.run = t => { const t0 = SC.povDive.t0, d = SC.povDive.t1 - t0, k = clamp((t - t0) / d); xVis(s.A, k < .5); xVis(s.B, k >= .5);
    cKidCanRun(s.kid, 760, 800, .95, -8, 50); xBodyLife(s.kid, t); op(s.cor.pot.water, 1);
    const ka = ease(k / .5); tf(s.camA, `translate(810 480) scale(${1 + 8 * ka * ka}) translate(${-lerp(810, 975, ka)} ${-lerp(480, 790, ka)})`);
    const kb = ease((k - .5) / .5); tf(s.camB, `translate(810 480) scale(${lerp(3.2, 1, kb)}) translate(-810 ${-lerp(630, 480, kb)})`); s.wall.lev(700, t);
    popAt(s.tag, 810, 70, t, t0 + d * .7); };
  return s; })();

/* ======================================================================================================================
   2. povEgg (j1): FIRST PERSON on the wall: the glistening plate wall towering up, the line of small black eggs beside you, the water's
   edge just below with light rippling on it; the camera slides slowly along the row -> on "flowerpot" an inset: where you are (the plate
   under the potted plant, a yellow dot on its inner wall). */
S.povEgg = (() => { const s = scene("povEgg", "#c9764a", "#d98a5f"), st = xWhole(s);
  s.cam = nG(st); s.wall = pWall(s.cam); s.yl = g19Label(s.cam, "you", "#e85d04", 50); s.wl = g19Label(s.cam, "the water", "#0077b6", 42);
  s.ins = nG(st); el("circle", xA({r: 210, fill: "#fffaf0", "stroke-width": 8}), s.ins); s.ip = q9Pot(s.ins); tf(s.ip, "translate(0 80) scale(.55)"); s.dot = el("circle", {cx: -66, cy: 74, r: 14, fill: xYou, stroke: INK, "stroke-width": 4}, s.ins);
  xT(s.ins, 0, 154, "a flowerpot plate", 30, INK, {class: ""}); s.tag = pTag(st);   /* 18 Dec: no "About 100 eggs" card (never said, not in the sources) */
  s.run = t => { const a = (w, f) => xW("j1", w, f), t0 = SC.povEgg.t0, t1 = SC.povEgg.t1; s.wall.lev(700, t); tf(s.wall.caus, `translate(${40 * Math.sin(t * 1.3)} ${8 * Math.sin(t * 2)})`);
    eCam(s.cam, t, [[t0, 810, 560, 1.35], [t1, 1010, 520, 1.05]]); popAt(s.yl, 810, 520, t, t0 + .4); popAt(s.wl, 1380, 800, t, a("water", .8));
    popAt(s.ins, 1420, 300, t, a("flowerpot", .6), .85); op(s.ins, on(t, a("flowerpot", .6), t1 + .3, .2)); op(s.dot, .5 + .5 * Math.sin(t * 6));
    popAt(s.tag, 810, 70, t, t0 - .2); };
  return s; })();

/* ======================================================================================================================
   3. povSplash (j2, silent): SPLASH: the watering-can stream pours in from far above; the water rises up the wall and covers you; bubbles. */
S.povSplash = (() => { const s = scene("povSplash", "#c9764a", "#7fd4ff"), st = xWhole(s);
  s.cam = nG(st); s.wall = pWall(s.cam); s.col = nG(s.cam); el("path", {d: "M1220 -200 Q1260 300 1240 760 H1420 Q1400 300 1460 -200 Z", fill: WAT, stroke: WAT2, "stroke-width": 8, opacity: .9}, s.col);
  for (let i = 0; i < 5; i++) el("path", {d: `M${1260 + i * 35} -200 Q${1280 + i * 35} 300 ${1270 + i * 35} 760`, fill: "none", stroke: "#fff", "stroke-width": 6, "stroke-dasharray": "40 30", opacity: .7}, s.col);
  s.bub = []; seed = 77; for (let i = 0; i < 28; i++) s.bub.push({e: el("circle", {r: 8 + rnd() * 18, fill: "none", stroke: "#fff", "stroke-width": 4}, s.cam), x: 900 + rnd() * 800, p: rnd()}); s.tag = pTag(st);
  s.run = t => { const t0 = SC.povSplash.t0, d = SC.povSplash.t1 - t0, k = clamp((t - t0) / d); const ky = ease(ramp(k, .15, .85)), lv = lerp(700, -150, ky); s.wall.lev(lv, t);
    op(s.col, ramp(k, 0, .1) * (1 - ramp(k, .75, .95))); s.col.childNodes.forEach((c, i) => { if (i) set(c, "stroke-dashoffset", -t * 900); });
    s.bub.forEach(b => { const u = ((k * 2 + b.p) % 1); set(b.e, "cx", b.x + 30 * Math.sin(u * 9)); set(b.e, "cy", lerp(1050, lv + 30, u)); op(b.e, k > .15 ? .8 : 0); });
    eCam(s.cam, t, [[t0, 1010, 520, 1.05], [t0 + d, 810, 560, 1.4]]); popAt(s.tag, 810, 70, t, t0 - .2); op(s.tag, 1 - ramp(k, .8, 1)); };
  return s; })();

/* ======================================================================================================================
   4. povHatch (j3): UNDER WATER, looking up at the bright surface: your egg cracks open and you wriggle out -> on "larva" you hang just
   under the surface by your breathing tube, other wrigglers far off; "You: a larva (a wriggler)" -> on "wriggle" you wriggle down and
   back up -> on "grow" you grow bigger. */
S.povHatch = (() => { const s = scene("povHatch", "#bdf3ff", "#1b8aa6"), st = xWhole(s);
  s.cam = nG(st); s.u = pUnder(s.cam); s.egg = nG(s.cam); s.e1 = q9Egg(s.egg, 9); s.crk = el("path", {d: "M-60 -10 L-30 6 L-10 -8 L14 8 L40 -6 L70 4", fill: "none", stroke: "#fff", "stroke-width": 6, opacity: 0}, s.egg);
  s.halo = el("circle", {r: 170, fill: xYou, opacity: 0, filter: "url(#blur)"}, s.cam); s.L = q9Larva(s.cam, 3); s.lw = g19Label(s.cam, "a wriggler", "#b5651d", 48);
  s.tag = pTag(st, "You: a larva"); s.tag0 = pTag(st, "You: one mosquito egg");
  s.run = t => { const a = (w, f) => xW("j3", w, f), t0 = SC.povHatch.t0, t1 = SC.povHatch.t1, th = a("hatch", .3), tl = a("larva", .5), tw = a("wriggle", .65), tg = a("grow", .9);
    s.u.run(t); eCam(s.cam, t, [[t0, 810, 520, 1.15], [tl, 810, 480, 1], [tw + 1.5, 850, 460, 1.1], [t1, 830, 480, 1]]);
    tf(s.egg, `translate(810 ${560 + 6 * Math.sin(t * 2)}) rotate(${-10 + 6 * Math.sin(t * 7) * on(t, th - .6, th, .1)})`); op(s.crk, ramp(t, th - .4, th)); op(s.egg, 1 - ramp(t, th + .2, th + .8));
    const ke = ease(ramp(t, th, tl)), dv = 160 * Math.sin(Math.PI * clamp((t - tw) / 1.6)) * (t > tw ? 1 : 0), sc = lerp(3, 3.7, ease(ramp(t, tg - .2, tg + 1)));
    tf(s.L, `translate(${lerp(810, 760, ke)} ${lerp(560, 200, ke) + dv}) scale(${ke * sc / 3})`); op(s.L, ramp(t, th, th + .2)); s.L.run(t * 6);
    set(s.halo, "cx", lerp(810, 820, ke)); set(s.halo, "cy", lerp(560, 300, ke) + dv); op(s.halo, .35 * ramp(t, th, th + .4));
    popAt(s.lw, 1220, 640, t, a("wriggler", .55)); op(s.lw, ramp(t, a("wriggler", .55) - .05, a("wriggler", .55) + .1) * (1 - ramp(t, tg - .3, tg)));
    const tN = xSeg("j2b") ? a("larva", .5) : th - .1;   // EP27 v2: the tag names it when Heart does
    popAt(s.tag0, 810, 70, t, t0 - .2); op(s.tag0, t < th - .1 ? 1 : 0); popAt(s.tag, 810, 70, t, tN); op(s.tag, t >= tN - .05 ? 1 : 0); };
  return s; })();

/* ======================================================================================================================
   5. povPupa (j5): still under water. On "about four days" four small day-dots fill one by one (no stage numbers) -> on "pupa" you curl
   into a comma shape resting at the surface: "You: a pupa" -> "You don't eat": you just float -> on "change" the light above brightens. */
S.povPupa = (() => { const s = scene("povPupa", "#bdf3ff", "#1b8aa6"), st = xWhole(s);
  s.cam = nG(st); s.u = pUnder(s.cam); s.halo = el("circle", {r: 190, fill: xYou, opacity: .3, filter: "url(#blur)"}, s.cam); s.L = q9Larva(s.cam, 3.7); s.P = q9Pupa(s.cam, 2.6);
  s.days = nG(st); el("rect", xA({x: -405, y: -70, width: 695, height: 140, rx: 40, fill: "#fff", "stroke-width": 7}), s.days); s.dd = [0, 1, 2, 3].map(i => el("circle", {cx: -210 + i * 75, cy: -8, r: 26, fill: "#fff", stroke: INK, "stroke-width": 5}, s.days)); xT(s.days, 170, 6, "days", 46, INK, {class: ""});
  s.noeat = povCard(st, "A pupa doesn't eat"); s.bright = el("rect", {x: -700, y: -900, width: 3300, height: 1300, fill: "#fff", opacity: 0, filter: "url(#blur)"}, s.cam);
  s.tag = pTag(st, "You: a larva"); s.tag2 = pTag(st, "You: a pupa");
  s.run = t => { const a = (w, f) => xW("j5", w, f), t0 = SC.povPupa.t0, t1 = SC.povPupa.t1, tp = (xHas("j4p", "changed") ? xW("j4p", "changed") : a("pupa", .4)) - .3, tN = xSeg("j4p") ? a("pupa", .4) - .1 : tp; s.u.run(t);
    eCam(s.cam, t, [[t0, 810, 480, 1], [tp, 810, 400, 1.15], [t1, 800, 380, 1.28]]);
    popAt(s.days, 1460, 520, t, t0 + .1, .9); const td = a("about", .1); s.dd.forEach((c, i) => set(c, "fill", t > td + i * .35 ? "#ffd60a" : "#fff")); op(s.days, 1 - ramp(t, tp + 1, tp + 1.4));
    const km = ease(ramp(t, tp, tp + .9)); tf(s.L, `translate(760 200) scale(${1 - km})`); s.L.run(t * 6); op(s.L, 1 - km);
    tf(s.P, `translate(810 ${200 + 6 * Math.sin(t * 1.6)}) scale(${2.6 * km}) rotate(${4 * Math.sin(t * 1.1)})`); set(s.halo, "cx", 830); set(s.halo, "cy", 320);
    { const ta = a("eat", .5) - .1; if (SHORT) showCard(s.noeat, t, ta, a("float", .65) + .8, 765); else { tf(s.noeat, `translate(1340 600) scale(${1.25 * Math.max(0, pop(t, ta))})`); op(s.noeat, on(t, ta, a("float", .65) + .8, .3)); } } op(s.bright, .4 * ramp(t, a("change", .9) - .2, a("change", .9) + .8));
    popAt(s.tag, 810, 70, t, t0 - .2); op(s.tag, t < tp ? 1 : 0); popAt(s.tag2, 810, 70, t, tN); op(s.tag2, t >= tN - .05 ? 1 : 0); };
  return s; })();

/* ======================================================================================================================
   6. povEmerge (j6 silent, j7, j7m): AT THE SURFACE, seen from the side. 18 Dec (the checker, the biology): the water fills everything
   below the surface line; the pupa HANGS just under it, its two breathing trumpets touching the surface, its comma-shaped body curled
   down in the water. Its case splits along the back, at the surface; you climb out head first and STAND ON THE WATER (little dimples
   under your feet: Momo's "It's standing on the water!"); your wings stay folded until Momo's "flies": the wings buzz and you lift off ->
   looking down as you rise: the plate drops away below, the corridor huge around it; card "EGG TO ADULT: ABOUT A WEEK" and the
   life-cycle loop (no numbers) lit on Basil's four stages. */
S.povEmerge = (() => { const s = scene("povEmerge", "#ffe8c2", "#7fd4ff"), st = xWhole(s), SY = 580;
  s.A = nG(st); s.camA = nG(s.A); xBg(s.camA, xGrad([[0, "#ffe8c2"], [1, "#fff3df"]]));
  el("path", xA({d: "M1168 1300 L1330 -400 H2700 V1300 Z", fill: "#d2693c"}), s.camA); el("path", {d: "M1330 -300 L1270 520", stroke: "#fff", "stroke-width": 18, opacity: .2, "stroke-linecap": "round"}, s.camA);
  s.wat = el("path", {fill: xGrad([[0, "#a8e6ff"], [1, "#1b8aa6"]]), opacity: .92}, s.camA);
  s.rays = nG(s.camA, {opacity: .13}); for (let i = 0; i < 6; i++) el("path", {d: `M${-60 + i * 300} ${SY} L${30 + i * 300} ${SY} L${150 + i * 300} 1300 L${-40 + i * 300} 1300 Z`, fill: "#fff"}, s.rays);
  s.glow = el("rect", {x: -700, y: SY, width: 3300, height: 90, fill: "#fff", opacity: .3, filter: "url(#blur)"}, s.camA);
  s.sl = el("path", {stroke: WAT2, "stroke-width": 10, fill: "none"}, s.camA);
  s.case = nG(s.camA); s.pu = q9Pupa(s.case, 2.4); s.split = el("path", {d: "M-50 52 Q0 22 50 52", fill: "none", stroke: "#fff3c4", "stroke-width": 9, "stroke-linecap": "round", opacity: 0}, s.case);
  s.bub = [0, 1, 2, 3, 4].map(i => el("circle", {r: 7 + (i % 3) * 4, fill: "none", stroke: "#fff", "stroke-width": 4, opacity: 0}, s.camA));
  s.dim = [-130, -8, 112].map(() => { const g = nG(s.camA); el("path", {d: "M-22 -1 Q0 12 22 -1", fill: "none", stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round"}, g); el("path", {d: "M-30 3 Q0 18 30 3", fill: "none", stroke: WAT2, "stroke-width": 3, "stroke-linecap": "round", opacity: .6}, g); return g; });
  s.halo = el("circle", {r: 230, fill: xYou, opacity: 0, filter: "url(#blur)"}, s.camA); s.ad = q9Moz(s.camA, {female: true});
  s.B = nG(st); s.camB = nG(s.B); s.cor = cCorr(s.camB, {pk: .8}); s.you = cYouBack(s.B);
  s.wk = eNote(s.B, ["EGG TO ADULT: ABOUT A WEEK", "NEA"], "#e85d04", 64); s.loop = cLoop(s.B, 230, {k: .5}); s.ch = chip(s.B, "2 days later", "#7a5a3c", {fs: 50});
  s.tag = pTag(st, "You: a pupa"); s.tag2 = pTag(st, "You: an adult mosquito"); s.tag3 = pTag(st, "You: a female mosquito");
  s.run = t => { const j = pId("j7", "j7s"), a = (w, f) => xW(j, w, f), t0 = SC.povEmerge.t0, t1 = SC.povEmerge.t1, tf0 = a("fly", .45) - .2;
    xVis(s.A, t < tf0); xVis(s.B, t >= tf0); const u = (t - t0) * (xSeg("j7") ? 1 : 1.3);
    let d = ""; for (let x = -700; x <= 2600; x += 50) d += (x === -700 ? "M" : "L") + x + " " + (SY + 5 * Math.sin(x / 60 + t * 2.4)).toFixed(1); set(s.sl, "d", d); set(s.wat, "d", d + " L2600 1300 L-700 1300 Z");
    tf(s.rays, `translate(${25 * Math.sin(t * .6)} 0)`);
    // the pupa hangs from the surface by its trumpets (y = SY), its body curled down in the water; the case splits along its back
    tf(s.case, `translate(780 ${SY + 2 * Math.sin(t * 1.6)}) rotate(${2.5 * Math.sin(t)})`); op(s.split, ramp(u, .1, .4)); op(s.pu, 1 - .45 * ramp(u, 1.1, 2));
    s.bub.forEach((e, i) => { const k = clamp((u - .15 - i * .18) / .7); set(e, "cx", 760 + i * 12 + 10 * Math.sin(k * 7 + i)); set(e, "cy", lerp(SY + 60, SY + 6, k)); op(e, k > 0 && k < 1 ? .85 : 0); });
    // you climb out head first, up out of the split, and stand on the water: your six feet on the surface film (y = SY)
    const kc = ease(ramp(u, .3, 1.5)), kl = ease(ramp(t, tf0 - .7, tf0)), sc = lerp(.42, .95, kc), ax = lerp(792, 860, kc), ay = lerp(SY + 42, SY - 120 * .95, kc) - 280 * kl, ar = lerp(-62, 0, kc) - 10 * kl;
    tf(s.ad, `translate(${ax} ${ay}) rotate(${ar}) scale(${sc})`); op(s.ad, ramp(u, .3, .45)); s.ad.fly(ramp(t, tf0 - .9, tf0 - .7) * (.6 + .4 * Math.sin(t * 50)));
    s.dim.forEach((g, i) => { tf(g, `translate(${ax + [-130, -8, 112][i] * sc} ${SY + 2})`); op(g, ramp(kc, .9, 1) * (1 - ramp(kl, 0, .15))); });
    set(s.halo, "cx", ax); set(s.halo, "cy", ay); op(s.halo, .3 * ramp(u, .4, .8));
    eCam(s.camA, t, [[t0, 800, 640, 1.2], [t0 + 1.6 / (xSeg("j7") ? 1 : 1.3), 830, 520, 1.05], [tf0, 840, 470, 1.05]]);
    op(s.ch, 0);   // EP27 v2: mw26.js's calendar card says it
    // B: rising out of the plate into the corridor
    const kr = ease(ramp(t, tf0, tf0 + 2.5)), zB = SHORT ? 1.15 * Math.pow(2.6 / 1.15, 1 - kr) : lerp(6, 1.4, kr); tf(s.camB, `translate(810 480) scale(${zB}) translate(${-lerp(1040, 1000, kr)} ${-lerp(SHORT ? 720 : 790, SHORT ? 660 : 620, kr)})`); op(s.cor.pot.water, 1);
    cYouBackRun(s.you, 810, lerp(700, 560, kr), .9, t);
    const tw = xHas(j, "week") ? a("two", .3) : 1e9; popAt(s.wk, 520, 205, t, tw - .1, .75);   /* 18 Dec: up as Pip starts "Two more days: about a week!" (on "week" it showed for 0.9 s), and 25 higher, clear of the top bubble */
    if (xHas("j7b", "egg")) { const W4 = ["egg", "larva", "pupa", "adult"].map(w => xW("j7b", w) - .15); popAt(s.loop, 1400, 560, t, W4[0] - .1, .9);
      s.loop.st.forEach((g, i) => op(g, ramp(t, W4[i], W4[i] + .25))); s.loop.ar.forEach((g, i) => op(g, ramp(t, W4[Math.min(3, i + 1)] - .1 + (i === 3 ? .5 : 0), W4[Math.min(3, i + 1)] + .2 + (i === 3 ? .5 : 0)))); }
    else popAt(s.loop, 1400, 560, t, tw + .3, .9);
    popAt(s.tag, 810, 70, t, t0 - .2); op(s.tag, u < 1.2 ? 1 : 0); const tA = xHas("j7b", "adult") ? xW("j7b", "adult") - .1 : t0 + 1; popAt(s.tag2, 810, 70, t, tA); op(s.tag2, t > tA - .05 ? 1 : 0); op(s.tag3, 0); };
  return s; })();

/* ======================================================================================================================
   7. povNeed (j8): flying along the HDB corridor at mosquito size (you, seen from behind, a yellow glow) -> on "Males" an inset: a male (bushy
   antennae) at a flower in the corridor planter: "male: plant juices" -> on "blood" the inset: your eggs, "to make her eggs" (no blood is
   drawn) -> on "looking" you turn towards the row of flat doors. */
S.povNeed = (() => { const s = scene("povNeed", "#ffcf8a", "#ffe8c2"), st = xWhole(s);
  s.H = pHall(st, SKYC); s.vg = vignette(st, xYou, .4); s.you = cYouBack(st);
  s.ins = nG(st); el("circle", xA({r: 250, fill: "#fffaf0", "stroke-width": 9}), s.ins); s.fl = nG(s.ins); el("path", {d: "M0 240 Q-10 120 30 40", fill: "none", stroke: "#2d6a4f", "stroke-width": 12}, s.fl);
  for (let i = 0; i < 6; i++) el("ellipse", xA({cx: 30 + 46 * Math.cos(i * 1.047), cy: 20 + 46 * Math.sin(i * 1.047), rx: 34, ry: 24, fill: "#ff7aa8", "stroke-width": 4, transform: `rotate(${i * 60} ${30 + 46 * Math.cos(i * 1.047)} ${20 + 46 * Math.sin(i * 1.047)})`}), s.fl);
  el("circle", xA({cx: 30, cy: 20, r: 26, fill: "#ffe14d", "stroke-width": 4}), s.fl); s.male = q9Moz(s.ins, {}); tf(s.male, "translate(-110 -70) scale(.5)");
  s.lm = g19Label(s.ins, "males: plant juices", "#2d6a4f", 44); tf(s.lm, "translate(0 300)");
  s.ins2 = nG(st); el("circle", xA({r: 250, fill: "#fffaf0", "stroke-width": 9}), s.ins2); s.fem = q9Moz(s.ins2, {female: true}); tf(s.fem, "translate(-40 -80) scale(.55)");
  s.eg = nG(s.ins2); for (let i = 0; i < 6; i++) { const e = q9Egg(s.eg, 2.2); tf(e, `translate(${(i - 2.5) * 60} 0) rotate(${i % 2 ? 10 : -10})`); } tf(s.eg, "translate(0 130)"); s.lf = g19Label(s.ins2, "to make her eggs", "#e85d04", 44); tf(s.lf, "translate(0 300)");
  s.tag = pTag(st, "You: a female mosquito"); s.tagM = pTag(st, "You: a mosquito");
  s.run = t => { const a = (w, f) => xW("j8", w, f), t0 = SC.povNeed.t0, t1 = SC.povNeed.t1, tb = a("blood", .5) - .3, tl = xHas("j8", "looking") ? a("looking", .8) - .2 : t1 + .5,
      tF = xHas("j8", "flower") ? a("flower") - .3 : a("males", .1) - .1, tFe = xHas("j8", "female") ? a("female") - .1 : t0 - .2;
    s.H.run((t - t0) * .9 + 2 * ease(ramp(t, tl, t1))); tf(s.H, `translate(810 480) rotate(${-4 * ease(ramp(t, tl, tl + 1))}) translate(-810 -480)`);
    cYouBackRun(s.you, 810, 700, 1, t); s.male.fly(0);
    popAt(s.ins, SHORT ? 1015 : 1300, SHORT ? 330 : 420, t, tF, SHORT ? 1.02 : .9); op(s.ins, on(t, tF, tb, .2)); op(s.lm, ramp(t, a("males", .1) - .1, a("males", .1) + .2)); popAt(s.ins2, SHORT ? 1015 : 1300, SHORT ? 330 : 420, t, tb, SHORT ? 1.02 : .9); op(s.ins2, on(t, tb, tl, .2)); s.fem.fly(0);
    popAt(s.tagM, SHORT ? 560 : 810, 70, t, t0 - .2); op(s.tagM, t < tFe ? 1 : 0); popAt(s.tag, SHORT ? 560 : 810, 70, t, tFe);   /* a Short: the tag steps left of NEA's card */ op(s.tag, t >= tFe - .05 ? 1 : 0); };
  return s; })();

/* ======================================================================================================================
   8. povHunt (j9 silent, j10): drifting along the corridor: railings like tree trunks, faint blue curls drifting from an open door -> on
   "carbon dioxide" the curls thicken into a trail, labelled once "carbon dioxide (breathed out)" -> on "Follow it!" you zigzag up it. */
S.povHunt = (() => { const s = scene("povHunt", "#ffcf8a", "#ffe8c2"), st = xWhole(s);
  s.cam = nG(st); s.H = pHall(s.cam, SKYC); s.man = g19Person(s.cam, {col: "#2a9d8f", h: 300, skin: SKN2, legs: "#264653", face: -1}); s.trail = nG(s.cam); s.tp = el("path", {d: "M1900 300 C1500 330 1300 600 1050 520 S 860 470 810 480", fill: "none", stroke: "#4cc9f0", "stroke-width": 90, "stroke-linecap": "round", opacity: .25, filter: "url(#blur)"}, s.trail);
  s.cur = [0, 1, 2, 3, 4, 5].map(i => { const w = eSwirl(s.cam, "#4cc9f0", 1.1); w.i = i; return w; });
  s.vg = vignette(st, xYou, .4); s.you = cYouBack(st); s.lab = g19Label(st, "carbon dioxide (breathed out)", "#0077b6", 48); s.tag = pTag(st, "You: a female mosquito");
  s.run = t => { const j = "j10", a = (w, f) => xW(j, w, f), t0 = SC.povHunt.t0, t1 = SC.povHunt.t1, tc = xHas(j, "carbon") ? a("carbon", .3) : t0 + 2.5, tf0 = xHas(j, "follow") ? a("follow", .85) - .1 : t1 - 1.5;
    const sp = (t - t0) * .7 + 3 * ease(ramp(t, tf0, t1)); s.H.run(sp); const zz = on(t, tf0, 1e9, .3) * Math.sin((t - tf0) * 5);
    tf(s.cam, `translate(810 480) rotate(${zz * 3}) translate(${-810 + zz * 60} -480)`);
    const zp = lerp(4.2, 2.5, ease(ramp(t, t0, t1))), fp = s.H.P(540, 470, zp), kp = 2.05 / zp, br = .5 + .5 * Math.sin(t * 2.2); s.man.go(fp[0], fp[1], {dir: -1, walk: false, s: kp});
    tf(s.man.arm, `translate(0 -210) rotate(${-8 + 4 * br})`); const mx = fp[0] - 26 * kp, my = fp[1] - 258 * kp;
    set(s.tp, "d", `M1900 300 C1500 330 1300 600 ${lerp(1050, mx, .3)} ${lerp(520, my, .3)} S ${mx + 60} ${my + 6} ${mx} ${my}`);
    const kt = ramp(t, tc - .2, tc + 1); op(s.trail, .35 + .65 * kt); s.cur.forEach(w => { const u = w.i / 5; tf(w, `translate(${lerp(1500, mx + 50, u) - 120 * kt * (w.i % 2) * (1 - u)} ${lerp(330, my, u) + 24 * Math.sin(t + w.i)}) scale(${(1 + kt) * lerp(1, .45, u)}) rotate(${170 + w.i * 4})`); w.run(t + w.i * .4, .35 + .65 * kt); });
    cYouBackRun(s.you, 810 + zz * 40, 700 - 60 * ramp(t, tf0, t1), 1, t); popAt(s.lab, 700, 230, t, tc + .2); op(s.lab, on(t, tc + .2, tf0 + .2, .2));
    popAt(s.tag, 810, 70, t, t0 - .2); op(s.tag, t < tc ? 1 : 0); };
  return s; })();

/* ======================================================================================================================
   9. povClose (j11 silent, j12): a huge shape looms: the pupil's arm resting on the corridor railing -> on "smell" faint green wisps near the
   skin -> on "warmth" a soft orange glow over the arm; one row of two labels: smell · warmth -> "There! A warm arm!": the arm grows huge.
   You never land. */
S.povClose = (() => { const s = scene("povClose", "#ffe8c2", "#f3ead2"), st = xWhole(s);
  s.cam = nG(st); xBg(s.cam, xGrad([[0, "#ffd9a0"], [1, "#f3ead2"]])); el("rect", {x: -700, y: -900, width: 3300, height: 1300, fill: "#bde0fe", opacity: .5}, s.cam);
  s.rail = nG(s.cam); for (let i = 0; i < 9; i++) el("rect", xA({x: -260 + i * 260, y: 520, width: 60, height: 900, fill: "#adb5bd", "stroke-width": 6}), s.rail); el("rect", xA({x: -700, y: 470, width: 3300, height: 70, rx: 20, fill: "#ced4da", "stroke-width": 7}), s.rail);
  s.arm = nG(s.cam); el("path", xA({d: "M-200 340 Q500 318 1080 352 L1080 492 Q500 512 -200 500 Z", fill: SKN, "stroke-width": 9}), s.arm);
  el("path", {d: "M100 382 Q500 368 950 388", fill: "none", stroke: "#fff", "stroke-width": 14, opacity: .3, "stroke-linecap": "round"}, s.arm);
  [0, 1, 2, 3].forEach(i => el("rect", xA({x: 1150 + i * 62, y: 440, width: 56, height: 150 - Math.abs(i - 1.5) * 22, rx: 28, fill: SKN, "stroke-width": 7}), s.arm));
  el("path", xA({d: "M1050 350 Q1200 320 1360 360 Q1420 420 1380 480 Q1250 520 1050 492 Z", fill: SKN, "stroke-width": 9}), s.arm);
  el("path", xA({d: "M1120 360 Q1180 290 1270 300 Q1300 320 1260 345 Q1200 352 1160 380 Z", fill: SKN, "stroke-width": 7}), s.arm);
  el("path", xA({d: "M-900 280 Q-500 270 -100 300 L-60 540 Q-500 560 -900 560 Z", fill: "#3a86ff", "stroke-width": 9}), s.arm); el("path", {d: "M-120 310 L-80 530", stroke: "#2667cc", "stroke-width": 12}, s.arm);
  s.warm = el("ellipse", {cx: 400, cy: 420, rx: 1000, ry: 200, fill: "#ff9f1c", opacity: 0, filter: "url(#blur)"}, s.cam); s.cam.insertBefore(s.warm, s.arm);
  s.wisp = nG(s.cam); for (let i = 0; i < 7; i++) el("path", {d: `M${-200 + i * 200} 300 q30 -40 0 -80 t0 -80`, fill: "none", stroke: "#80ed99", "stroke-width": 14, "stroke-linecap": "round", opacity: .8}, s.wisp);
  s.co2 = [[300, 760, 1.6, -20], [700, 640, 1.4, -14], [1050, 560, 1.2, -8]].map(([x, y, k, r]) => { const w = eSwirl(s.cam, "#4cc9f0", 1.2); w.p = [x, y, k, r]; return w; });
  s.vg = vignette(st, xYou, .4); s.you = cYouBack(st);
  s.row = nG(st); el("rect", xA({x: -420, y: -70, width: 840, height: 140, rx: 40, fill: "#fff", "stroke-width": 7}), s.row);
  s.rs = [["👃", "smell", "#2d6a4f"], ["🌡️", "warmth", "#e85d04"]].map(([e, n, c], i) => { const g = nG(s.row, {transform: `translate(${-200 + i * 400} 0)`}); emo(g, -90, 0, 70, e); xT(g, 40, 18, n, 54, c, {class: ""}); return g; });
  s.tag = pTag(st, "You: a female mosquito");
  s.run = t => { const a = (w, f) => xW("j12", w, f), t0 = SC.povClose.t0, t1 = SC.povClose.t1, ts = a("smell", .3), tw = a("warmth", .6);
    const k = ease(ramp(t, t0, t1 + .2)); eCam(s.cam, t, [[t0, 810, 380, .55], [ts, 760, 400, .85], [t1, 860, 430, 1.35]]);
    s.wisp.childNodes.forEach((w, i) => tf(w, `translate(0 ${-((t * 40 + i * 37) % 80)})`)); op(s.wisp, ramp(t, ts - .2, ts + .6) * .9); op(s.warm, .55 * ramp(t, tw - .3, tw + .6) * (.85 + .15 * Math.sin(t * 3)));
    s.co2.forEach(w => { tf(w, `translate(${w.p[0]} ${w.p[1]}) rotate(${w.p[3]}) scale(${w.p[2]})`); w.run(t, .75 * (1 - .5 * ramp(t, tw, t1))); });
    cYouBackRun(s.you, 810, lerp(760, 640, k), lerp(.9, 1.1, k), t);
    popAt(s.row, 810, 200, t, ts, .95); s.rs.forEach((g, i) => op(g, ramp(t, [ts, tw][i] - .1, [ts, tw][i] + .2))); popAt(s.tag, 810, 70, t, t0 - .2); };
  return s; })();

/* ======================================================================================================================
   10. povPop (j13, silent): POP! Rings rush out; back to normal size at the corridor, just before landing: the mosquito drifts away
   (no bite); the pupil and the three buddies. The journey ends. */
S.povPop = (() => { const s = scene("povPop", "#ffd60a", "#ffbe0b"), st = xWhole(s);
  s.A = nG(st); xBg(s.A, xGrad([[0, "#ffe14d"], [1, "#ff9f1c"]], "radialGradient", {cx: .5, cy: .5, r: .7})); s.rings = [0, 1, 2, 3].map(i => el("circle", {cx: 810, cy: 480, r: 10, fill: "none", stroke: ["#fff", "#ff6f61", "#3a86ff", "#06d6a0"][i], "stroke-width": 30}, s.A));
  s.B = nG(st); s.cor = cCorr(s.B); s.kid = cKidCan(s.B); s.mz = cMoz(s.B, {female: true}); s.bud = ["pip", "momo", "basil"].map(w => xBud(s.B, w));
  s.card = povCard(st, "POP! Back to normal size!");
  s.run = t => { const t0 = SC.povPop.t0, tB = t0 + .6; xVis(s.A, t < tB); xVis(s.B, t >= tB);
    s.rings.forEach((r, i) => { const u = (t - t0 + .3 - i * .1) / .7; set(r, "r", 20 + 1200 * clamp(u) ** 1.4); op(r, u > 0 && u < 1 ? 1 : 0); });
    cKidCanRun(s.kid, 760, 800, .95, -8, 50); xBodyLife(s.kid, t); op(s.cor.pot.water, 1); const u = t - tB;
    cMozRun(s.mz, 900 + 420 * ramp(u, 0, 3), 520 - 260 * ramp(u, 0, 3) + 20 * Math.sin(u * 5), .1, t);
    ["pip", "momo", "basil"].forEach((w, i) => { const k = Math.max(0, pop(t, tB + i * .12)); xShow(s.bud[i], (SHORT ? [250, 460, 1250] : [180, 400, 1500])[i], 820, 300 * k + .01, i === 1 ? "surprised" : "sit", t, {flip: i === 2}); });
    showCard(s.card, t, tB, SC.povPop.t1 + .5, 140); };
  return s; })();
