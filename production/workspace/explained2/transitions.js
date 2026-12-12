// transitions.js: THE SHRINK / POP! TRANSITION KIT for TheOneApp, Explained (30 Nov 2026; the teacher, looking at P4 EP13's plain cut
// back from the firefly: "I need a transition that is way more amazing and impressive"). Shared by every episode: load it in page.html
// AFTER lib.js / ../kit/stage.js (it wraps buddy()) and BEFORE the scene files. How an episode uses it: ../TRANSITIONS.md.
//
// Two moments, three styles each (bright, fast, about 1.5-1.7 s, with a matched synthesized sound in ../transitions_sfx.js):
//   SHRINK IN  TRX.shrinkIn(style, t, t0, { src, dst, at })   the buddies shrink and dive into the thing they will ride (o.at, a screen point
//              of src). It IS the episode's camera move 2 (the dive into o.at): give its shot kind "MOVE".
//   POP! BACK  TRX.popBack(style, t, t0, { src, dst, from })   the riders burst back out at full size in the big world. NOT a camera move:
//              both pictures stay still framings (an iris / burst reveals dst; only the riders, the rings and the confetti move; style C's
//              camera kick is a 0.35 s shake, which camera_motion_check does not count).
//   style: "warp" (A, Sparkle Warp), "ray" (B, Shrink Ray), "bubble" (C, Bubble Pop).
//   src(t), dst(t): the two shots' pictures WITHOUT the HUD and without speech bubbles (e.g. hedgeSrc, shotOnFF); the buddies in them must be
//   drawn in screen coordinates (stageCast at the shot's own size, as every staged shot does): the kit takes them out of the picture
//   (captures each buddy's painted sprite group) and flies / squashes / stretches those same painted sprites. Nothing is redrawn in code.
//   Before t0 the call draws src, from t0 + TRX.dur() on it draws dst, so the shot can simply run on.
// TRX.shot(kind, style, t0, o): a ready staged shot { t0, kind, away: 1, render } for stageShots (the shelf slides aside, as in the ride).
// TRX.cue(kind, style, t0): the sound event { t, k } for sound_cues.js (E(c.t, c.k)); song.js plays it with ../transitions_sfx.js.
// The house rules kept: the buddies are only their painted sprites (Pip's goggles ride inside his sprite group, so they stay whole);
// SHRINK! / POP! sit where no face is (TRX picks the clearest spot); faces are crossed only by small, fast confetti and thin rings; one soft
// flash per transition at most (no strobe, never red); everything moves (nothing frozen).
(function () {
  const TRX = window.TRX = {};
  const STY = { a: "warp", A: "warp", warp: "warp", b: "ray", B: "ray", ray: "ray", c: "bubble", C: "bubble", bubble: "bubble", heat: "heat", zap: "zap", flow: "flow" };
  const DUR = { warp: { shrink: 1.6, pop: 1.5 }, ray: { shrink: 1.7, pop: 1.6 }, bubble: { shrink: 1.7, pop: 1.6 }, heat: { shrink: 1.6, pop: 1.5 }, zap: { shrink: 1.6, pop: 1.5 }, flow: { shrink: 1.7, pop: 1.6 } };
  const NAME = { warp: "Sparkle Warp", ray: "Shrink Ray", bubble: "Bubble Pop", heat: "Heat Wave", zap: "Spark Zap", flow: "Flow Rush" };
  const sty = (s) => { const k = STY[s]; if (!k) throw new Error("TRX: unknown style " + s); return k; };
  TRX.styles = ["warp", "ray", "bubble"]; TRX.themeStyles = ["heat", "zap", "flow"]; TRX.name = (s) => NAME[sty(s)];
  TRX.dur = (s, kind) => DUR[sty(s)][kind === "pop" ? "pop" : "shrink"];
  const RAIN = ["#FFC83A", "#FF6F61", "#FF8FB1", "#9B6BFF", "#3A8DFF", "#2EC4B6", "#43BF6C"];
  const INK = P.ink, TAU = Math.PI * 2, frac = (x) => x - Math.floor(x);

  /* ---------------- the buddies, taken out of a picture ---------------- */
  let CAP = null; const _buddy = buddy;
  buddy = function (who, x, y, h, t, o) { const s = _buddy(who, x, y, h, t, o); if (CAP && s) { CAP.push({ who, x, y, h: h * ((typeof SIZE_K !== "undefined" && SIZE_K[who]) || 1), svg: s }); return ""; } return s; };
  // fn(t) -> { bg: the picture without its buddies, buds: [{ who, x, y (the feet), h (body height), svg }] }
  function split(fn, t) { const prev = CAP; CAP = []; let bg = "", buds; try { bg = fn(t) || ""; } finally { buds = CAP; CAP = prev; } return { bg, buds }; }
  TRX.split = split;
  // a captured buddy drawn with its feet at (fx, fy), scaled sx, sy about the feet, tilted rot degrees
  const budTF = (b, fx, fy, sx, sy, rot = 0) => (sx < .004 || sy < .004) ? "" : `<g transform="translate(${n2(fx)} ${n2(fy)})${rot ? ` rotate(${n2(rot)})` : ""} scale(${n2(sx)} ${n2(sy)}) translate(${n2(-b.x)} ${n2(-b.y)})">${b.svg}</g>`;
  const mid = (b) => [b.x, b.y - .5 * b.h];
  const centroid = (B) => B.length ? [B.reduce((a, b) => a + b.x, 0) / B.length, B.reduce((a, b) => a + b.y - .5 * b.h, 0) / B.length] : [960, 540];
  const qb = (a, c, b, u) => [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]];
  const ctrl = (a, b, lift = 260) => [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - lift];

  /* ---------------- the little drawings ---------------- */
  const star4 = (x, y, r, col, rot = 0, o = 1) => r < .6 || o < .02 ? "" : `<path transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(rot)})" d="M0 ${n2(-r)} Q${n2(r * .16)} ${n2(-r * .16)} ${n2(r)} 0 Q${n2(r * .16)} ${n2(r * .16)} 0 ${n2(r)} Q${n2(-r * .16)} ${n2(r * .16)} ${n2(-r)} 0 Q${n2(-r * .16)} ${n2(-r * .16)} 0 ${n2(-r)}Z" fill="${col}" opacity="${n2(o)}"/>`;
  const STAR5 = (() => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? .45 : 1; d += `${i ? "L" : "M"}${(Math.cos(a) * r).toFixed(3)} ${(Math.sin(a) * r).toFixed(3)}`; } return d + "Z"; })();
  const star5 = (x, y, r, col, rot = 0, o = 1) => r < 1 || o < .02 ? "" : `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(rot)}) scale(${n2(r)})" opacity="${n2(o)}"><path d="${STAR5}" fill="${col}" stroke="${INK}" stroke-width="${n2(3.5 / r)}" stroke-linejoin="round"/></g>`;
  // a sparkle trail behind a flier: path(u) -> [x, y]; u the flier's progress
  const trail = (path, u, seed, r0 = 20, n = 7) => { let s = ""; for (let j = 1; j <= n; j++) { const v = u - j * .055; if (v <= 0) break; const [x, y] = path(v); s += star4(x, y, r0 * (1 - j / (n + 1)), RAIN[(seed * 2 + j) % 7], seed * 40 + j * 35, .95 * (1 - j / (n + 1))); } return s; };
  // a colour shockwave: three rainbow rings at radius r
  const shock = (x, y, r, w, o) => o < .02 || r < 1 ? "" : `<g opacity="${n2(o)}" fill="none">${[["#FFC83A", 0, 1], ["#FF8FB1", -w * .9, .75], ["#2EC4B6", -w * 1.7, .55]].map(([c, dr, k]) => r + dr > 2 ? `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r + dr)}" stroke="${c}" stroke-width="${n2(w * k)}"/>` : "").join("")}<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r + w * .55)}" stroke="#fff" stroke-width="${n2(Math.max(2, w * .18))}"/></g>`;
  // a soft glow (one flash at most per transition: white to sun-yellow, never red)
  const glow = (x, y, r, o) => o < .02 || r < 1 ? "" : `<defs><radialGradient id="trxGl"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".45" stop-color="#FFF4C2" stop-opacity=".75"/><stop offset="1" stop-color="#FFC83A" stop-opacity="0"/></radialGradient></defs><circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="url(#trxGl)" opacity="${n2(o)}"/>`;
  // speed lines radiating from (x, y): from radius r0 to r1 (they stream outward with time u); sw = swirl
  const speedLines = (x, y, u, o, n = 30, r0 = 140, r1 = 1500, sw = 0, col = "#fff") => { if (o < .02) return ""; let s = ""; for (let i = 0; i < n; i++) { const a = hash(i, 3) * TAU + sw, f = frac(u * 2.2 + hash(i, 5)), ra = r0 + (r1 - r0) * f * f, rb = ra + 90 + 260 * f;
      s += `<path d="M${n2(x + Math.cos(a) * ra)} ${n2(y + Math.sin(a) * ra)} L${n2(x + Math.cos(a + .02) * rb)} ${n2(y + Math.sin(a + .02) * rb)}" stroke="${col}" stroke-width="${n2(3 + 9 * f)}" stroke-linecap="round" opacity="${n2(o * Math.sin(Math.PI * f))}"/>`; } return s; };
  // confetti stars: a burst from (x, y) at time 0; dt = seconds since; behind the riders (drawn first)
  const confetti = (x, y, dt, n = 26, seed = 1, v0 = 700, o = 1) => { if (dt < 0 || o < .02) return ""; let s = ""; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (hash(i, seed) - .5) * Math.PI * 1.9, v = v0 * (.45 + .75 * hash(i, seed + 1)), px = x + Math.cos(a) * v * dt, py = y + Math.sin(a) * v * dt + 820 * dt * dt;
      if (py > 1120 || px < -60 || px > 1980) continue; s += star5(px, py, 13 + 13 * hash(i, seed + 2), RAIN[i % 7], dt * (260 + 300 * hash(i, seed + 3)) * (i % 2 ? 1 : -1), o * (1 - ss(.75, 1.15, dt))); } return s; };
  // a soap bubble: iridescent film, rim and two highlights; w = wobble (rx/ry)
  const BUBDEFS = `<defs><radialGradient id="trxFilm" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".72" stop-color="#BFE6FF" stop-opacity=".07"/><stop offset=".9" stop-color="#FF8FB1" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity=".55"/></radialGradient>`
    + `<radialGradient id="trxSheen" cx=".5" cy=".5" r=".72"><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#BFE6FF" stop-opacity=".3"/><stop offset=".9" stop-color="#FF8FB1" stop-opacity=".42"/><stop offset="1" stop-color="#FFE27A" stop-opacity=".5"/></radialGradient><linearGradient id="trxIri" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF8FB1"/><stop offset=".3" stop-color="#FFE27A"/><stop offset=".55" stop-color="#7FE3C4"/><stop offset=".8" stop-color="#9B6BFF"/><stop offset="1" stop-color="#3A8DFF"/></linearGradient></defs>`;
  const bubbleG = (x, y, r, w = 0, o = 1) => r < 2 || o < .02 ? "" : `<g opacity="${n2(o)}"><ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(r * (1 + w))}" ry="${n2(r * (1 - w))}" fill="url(#trxFilm)" stroke="url(#trxIri)" stroke-width="${n2(Math.max(2.5, r * .045))}"/>`
    + `<ellipse cx="${n2(x - r * .42)}" cy="${n2(y - r * .5)}" rx="${n2(r * .22)}" ry="${n2(r * .09)}" transform="rotate(-38 ${n2(x - r * .42)} ${n2(y - r * .5)})" fill="#fff" opacity=".8"/><circle cx="${n2(x - r * .12)}" cy="${n2(y - r * .74)}" r="${n2(r * .045)}" fill="#fff" opacity=".85"/>`
    + `<path d="M${n2(x + r * .55)} ${n2(y + r * .45)} A${n2(r * .72)} ${n2(r * .72)} 0 0 1 ${n2(x + r * .1)} ${n2(y + r * .7)}" stroke="#fff" stroke-width="${n2(Math.max(1.5, r * .03))}" fill="none" opacity=".45"/></g>`;
  // droplets flying out from a burst ring (centre x, y, radius r), dt seconds since the pop
  const droplets = (x, y, r, dt, n = 48, seed = 7, v0 = 900) => { if (dt < 0 || dt > .8) return ""; let s = ""; for (let i = 0; i < n; i++) { const a = i / n * TAU + hash(i, seed) * .2, v = v0 * (.5 + .7 * hash(i, seed + 1)), d = r + v * dt, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d + 700 * dt * dt, rr = (5 + 9 * hash(i, seed + 2)) * (1 - dt);
      s += `<circle cx="${n2(px)}" cy="${n2(py)}" r="${n2(rr)}" fill="#fff" fill-opacity=".85" stroke="${RAIN[(i + 4) % 7]}" stroke-width="2.5" opacity="${n2(1 - ss(.35, .8, dt))}"/>`; } return s; };
  // the lens of the shrink ray: a gold rim with an ink outline, a glassy inside, a highlight
  const lensG = (x, y, r, o = 1, inner = true) => r < 2 || o < .02 ? "" : `<g opacity="${n2(o)}">${inner ? `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="#BFF4FF" fill-opacity=".16"/>` : ""}`
    + `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="none" stroke="${INK}" stroke-width="${n2(Math.max(6, r * .2))}"/><circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="none" stroke="url(#gSun)" stroke-width="${n2(Math.max(4, r * .13))}"/>`
    + `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r * .955)}" fill="none" stroke="#fff" stroke-width="${n2(Math.max(1.5, r * .02))}" opacity=".8"/>`
    + `<path d="M${n2(x - r * .62)} ${n2(y - r * .38)} A${n2(r * .72)} ${n2(r * .72)} 0 0 1 ${n2(x - r * .2)} ${n2(y - r * .7)}" stroke="#fff" stroke-width="${n2(Math.max(2, r * .07))}" stroke-linecap="round" fill="none" opacity=".85"/></g>`;

  /* ---------------- where SHRINK! / POP! go: the spot furthest from every face ---------------- */
  const SPOTS = [[330, 300], [960, 200], [330, 830], [1560, 830], [960, 920], [600, 520], [1330, 520]];   // never the logo, the score pill or the shelf corner
  const faceBox = (b) => ({ l: b.x - .36 * b.h, r: b.x + .36 * b.h, t: b.y - 1.08 * b.h, b: b.y - .45 * b.h });
  function wordSpot(buds, avoid = []) { const F = buds.filter((b) => b.h > 60).map(faceBox); let best = SPOTS[0], bs = -1e9;
    for (const [x, y] of SPOTS) { let d = 1e9; for (const f of F) { const dx = Math.max(f.l - (x + 230), (x - 230) - f.r, 0), dy = Math.max(f.t - (y + 120), (y - 120) - f.b, 0); d = Math.min(d, Math.hypot(dx, dy)); }
      for (const [ax, ay] of avoid) d = Math.min(d, Math.hypot(ax - x, ay - y) - 260); if (d > bs) { bs = d; best = [x, y]; } } return best; }
  TRX.wordSpot = wordSpot;
  // keep the whole burst inside the frame even at its 1.8x slam-in and 1.18x first-frame stretch (burst half-width ~ text*.6+60; height ~ .55 of it), with a 24 px margin
  const word = (t, t0, at, txt, rot = -8) => { const tw0 = 104 * .62 * String(txt).length + 8, hw = 1.8 * 1.18 * (tw0 * .6 + 60) + 24, hh = Math.min(1.8 * .55 * (tw0 * .6 + 60) + 24, 520),
    x = Math.min(1920 - hw, Math.max(hw, at[0])), y = Math.min(1080 - hh, Math.max(hh, at[1]));
    return sfxWord(t, t0, x, y, txt, { size: 104, d: .9, rot }); };

  /* ---------------- the camera dive (camera move 2): the picture rushes into point T while T drifts to the middle ---------------- */
  const diveTF = (T, dv, zmax) => { const e = dv * dv * (3 - 2 * dv), s = 1 + (zmax - 1) * Math.pow(dv, 2.2), cx = lerp(T[0], 960, e), cy = lerp(T[1], 540, e); return { s, c: [cx, cy], tf: `translate(${n2(cx)} ${n2(cy)}) scale(${n2(s)}) translate(${n2(-T[0])} ${n2(-T[1])})` }; };
  const clipC = (id, x, y, r, inner) => `<clipPath id="${id}"><circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(Math.max(.1, r))}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  // the riders landing in dst after a SHRINK: each pops in where dst draws it (a spring about the feet) with a ring of twinkles
  const arrive = (t, t0, buds, a0, gap = .07) => buds.map((b, i) => { const ta = t0 + a0 + i * gap; if (t < ta) return ""; const k = spring(t, ta, .42), w = wob(t, ta + .12, .35);
    let s = ""; const dt = t - ta; if (dt < .45) for (let j = 0; j < 8; j++) { const a = j / 8 * TAU + i, r = .35 * b.h + 260 * dt; s += star4(b.x + Math.cos(a) * r, b.y - .5 * b.h + Math.sin(a) * r * .8, 16 * (1 - dt / .45), RAIN[(j + i) % 7], dt * 300, 1 - dt / .45); }
    return s + budTF(b, b.x, b.y, k * (1 - .12 * w), k * (1 + .12 * w)); }).join("");
  // the riders bursting out of point F to where dst draws them: tiny -> big, stretched along the flight, a squash and wobble on landing
  const burstOut = (t, t0, buds, F, a0, gap = .07, fly = .42, lift = 240) => buds.map((b, i) => { const ts = t0 + a0 + i * gap; if (t < ts) return ""; const u = clamp((t - ts) / fly), e = eo(u), c = ctrl(F, [b.x, b.y - .3 * b.h], lift);
    const path = (v) => qb([F[0], F[1] + 20], c, [b.x, b.y], eo(v)), [px, py] = path(u);
    if (u < 1) { const k = lerp(.07, 1.1, e), st = Math.sin(Math.PI * u); return trail((v) => { const [x, y] = path(v); return [x, y - .45 * b.h * lerp(.07, 1.1, eo(v))]; }, u, i + 1, 24) + budTF(b, px, py, k * (1 - .16 * st), k * (1 + .3 * st), 14 * st * Math.sign(b.x - F[0])); }
    const l = t - ts - fly, q = Math.exp(-l * 6.5) * Math.cos(l * 19), k = 1 + .1 * Math.exp(-l * 9);
    return budTF(b, b.x, b.y, k * (1 + .2 * q), k * (1 - .2 * q)); }).join("");

  /* =============================================== SHRINK IN =============================================== */
  // A, SPARKLE WARP: a squash to get ready; each buddy zips into the target on a rainbow sparkle trail, shrinking to a speck; the camera
  // dives in through a swirling colour tunnel with speed lines; a colour shockwave opens on the ride; the riders twinkle in.
  function shrinkWarp(t, t0, o) { const u = t - t0, S = split(o.src, t), D = split(o.dst, t), T = o.at, dv = clamp((u - .5) / .62), dz = diveTF(T, dv, 10), C = dz.c;
    let s = `<g transform="${dz.tf}">${S.bg}</g>`;
    // the tunnel over the diving picture
    const A = ss(.42, .7, u) * (1 - ss(1.12, 1.4, u));
    if (A > .01) { let r = ""; const ph = u * 3, f = frac(ph), fl = Math.floor(ph); for (let k = 0; k < 10; k++) { const rr = 22 * Math.pow(1.62, k + f); if (rr > 2300) break; r += `<circle cx="${n2(C[0])}" cy="${n2(C[1])}" r="${n2(rr)}" fill="none" stroke="${RAIN[((k - fl) % 7 + 7) % 7]}" stroke-width="${n2(rr * .085)}" opacity="${n2(.62 * Math.min(1, rr / 120))}"/>`; }
      s += `<g opacity="${n2(A)}">${r}</g>` + speedLines(C[0], C[1], u, A * .9, 34, 120, 1400, u * 1.6);
      for (let i = 0; i < 22; i++) { const g = frac(u * 1.3 + hash(i, 9)), a = hash(i, 8) * TAU + u * 4.5, rr = 60 + 1500 * g * g; s += star4(C[0] + Math.cos(a) * rr, C[1] + Math.sin(a) * rr, 10 + 34 * g, RAIN[i % 7], u * 400 + i * 20, A * Math.sin(Math.PI * g)); } }
    // the reveal: dst inside a growing circle edged by the shockwave
    const rv = clamp((u - 1.0) / .38), R = 2300 * Math.pow(eo(rv), 1.3);
    if (rv > 0) s += clipC("trxRv", C[0], C[1], R, D.bg) + shock(C[0], C[1], R, 46 * (1 - .5 * rv), 1 - ss(1.3, 1.55, u)) + glow(C[0], C[1], 420, .55 * Math.sin(Math.PI * clamp((u - .98) / .3)));
    // the buddies: ready (squash), zip into the target (shrinking, stretched, a sparkle trail), gone into it
    S.buds.forEach((b, i) => { const a = .12 + .07 * i, fly = .46, v = clamp((u - a) / fly), F0 = [b.x, b.y];
      if (u < a) { const q = Math.sin(Math.PI * clamp((u - a + .16) / .16)); s += budTF(b, b.x, b.y, 1 + .12 * q, 1 - .14 * q); return; }
      if (v >= 1) return; const c = ctrl(F0, C, 300), path = (w) => qb(F0, c, [C[0], C[1] + 10], Math.pow(w, 1.5)), [px, py] = path(v), k = lerp(1, .05, ss(0, .75, v)), st = Math.sin(Math.PI * v);
      s += trail((w) => { const [x, y] = path(w); return [x, y - .45 * b.h * lerp(1, .05, ss(0, .75, w))]; }, v, i, 26) + budTF(b, px, py, k * (1 - .2 * st), k * (1 + .35 * st), 22 * st * Math.sign(C[0] - b.x)); });
    if (u > .45 && u < 1.0) s += star4(C[0], C[1], 30 + 16 * Math.sin(u * 30), "#fff", u * 500, .9);
    s += arrive(t, t0, D.buds, 1.12);
    return s + word(t, t0 + .05, wordSpot(S.buds, [T]), o.word || "SHRINK!"); }

  // B, SHRINK RAY: a lens pops up on the target and fires a glowing beam at the buddies; they shrink with a wobble (boing, boing) and are
  // pulled down the beam into the lens; the camera pushes through the lens into the ride; the riders twinkle in.
  function shrinkRay(t, t0, o) { const u = t - t0, S = split(o.src, t), D = split(o.dst, t), T = o.at, r0 = 125 * spring(t, t0, .38), dv = clamp((u - .86) / .56), dz = diveTF(T, dv, 11), C = dz.c, rs = r0 * dz.s;
    let s = `<g transform="${dz.tf}">${S.bg}</g>`;
    // the beam from the lens to each buddy (a glowing cone, ripples running down it to the lens)
    const bo = ss(.16, .3, u) * (1 - ss(.82, .95, u));
    if (bo > .01) S.buds.forEach((b, i) => { const B = mid(b), dx = B[0] - T[0], dy = B[1] - T[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, wa = r0 * .45, wb = .52 * b.h, pu = .82 + .18 * Math.sin(u * 40 + i), T0 = [T[0] + dx / L * r0 * .9, T[1] + dy / L * r0 * .9];   // the beam leaves the lens at its rim, and runs BEHIND the buddies (drawn first): no face is covered
      s += `<defs><linearGradient id="trxBm${i}" gradientUnits="userSpaceOnUse" x1="${n2(T0[0])}" y1="${n2(T0[1])}" x2="${n2(B[0])}" y2="${n2(B[1])}"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="#7FF0FF" stop-opacity=".6"/><stop offset="1" stop-color="#9B6BFF" stop-opacity=".25"/></linearGradient></defs>`
        + `<path d="M${n2(T0[0] + nx * wa)} ${n2(T0[1] + ny * wa)} L${n2(B[0] + nx * wb)} ${n2(B[1] + ny * wb)} L${n2(B[0] - nx * wb)} ${n2(B[1] - ny * wb)} L${n2(T0[0] - nx * wa)} ${n2(T0[1] - ny * wa)}Z" fill="url(#trxBm${i})" opacity="${n2(bo * pu * .8)}"/>`
        + `<path d="M${n2(T0[0])} ${n2(T0[1])} L${n2(B[0])} ${n2(B[1])}" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="${n2(bo * .9)}"/>`;
      for (let j = 0; j < 4; j++) { const f = frac(u * 2.6 + j / 4), x = lerp(B[0], T0[0], f), y = lerp(B[1], T0[1], f), w = lerp(wb, wa, f); s += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(w * .28)}" ry="${n2(w)}" transform="rotate(${n2(Math.atan2(dy, dx) * 180 / Math.PI)} ${n2(x)} ${n2(y)})" fill="none" stroke="#fff" stroke-width="5" opacity="${n2(bo * .8 * Math.sin(Math.PI * f))}"/>`; } });
    // the buddies: shrink with a squash-and-stretch wobble, sucked along the beam into the lens
    S.buds.forEach((b, i) => { const a = .3 + .07 * i, v = clamp((u - a) / .55), F0 = [b.x, b.y];
      if (u < a) { const q = bo * .06 * Math.sin(u * 46 + i); s += budTF(b, b.x, b.y, 1 + q, 1 - q); return; }
      if (v >= 1) return; const sh = (1 - .95 * ss(0, 1, v)) * (1 + .13 * Math.sin(v * 30) * (1 - v)), q = .12 * Math.sin(v * 26), e = v * v, [px, py] = [lerp(F0[0], C[0], e), lerp(F0[1], C[1] + 10, e)];
      s += budTF(b, px, py, sh * (1 + q), sh * (1 - q)) + star4(px + .3 * b.h * sh, py - .9 * b.h * sh, 18 * (1 - v), "#fff", u * 600, .9); });
    // the lens: inside it, once the push begins, the ride (dst) itself
    if (dv > 0) s += clipC("trxLn", C[0], C[1], rs * .95, D.bg);
    if (rs < 1500) s += lensG(C[0], C[1], rs, 1, dv <= 0);
    if (dv > .7) s += glow(960, 540, 520, .45 * Math.sin(Math.PI * clamp((dv - .7) / .3)));
    if (u > 1.38) { const dt = u - 1.38; for (let j = 0; j < 16; j++) { const a = j / 16 * TAU, r = 700 + 900 * dt; s += star4(960 + Math.cos(a) * r, 540 + Math.sin(a) * r * .7, 26 * (1 - dt / .32), RAIN[j % 7], dt * 400, 1 - ss(0, .32, dt)); } }
    s += arrive(t, t0, D.buds, 1.4);
    return s + word(t, t0 + .06, wordSpot(S.buds, [T]), o.word || "SHRINK!"); }

  // C, BUBBLE POP: soap bubbles blow up round the buddies; the bubbles shrink and float, wobbling, into the target; the camera dives into
  // a big bubble there, which pops into the ride (droplets fly); each rider lands in a little bubble that pops.
  function shrinkBubble(t, t0, o) { const u = t - t0, S = split(o.src, t), D = split(o.dst, t), T = o.at, dv = clamp((u - .82) / .46), dz = diveTF(T, dv, 9), C = dz.c, pp = 1.3;
    let s = BUBDEFS + (u < pp ? `<g transform="${dz.tf}">${S.bg}</g>` : D.bg);
    // the buddies in their bubbles
    S.buds.forEach((b, i) => { const a = .3 + .08 * i, v = clamp((u - a) / .58), B = mid(b), rb = .66 * b.h * eo(clamp(u / .3)), wb = .05 * Math.sin(u * 13 + i * 2);
      if (v >= 1) return; const k = 1 - .93 * ss(0, .7, v), e = eio(v), c = ctrl(B, C, 220), [qx, qy] = qb(B, c, C, e), off = 70 * Math.sin(v * Math.PI * 3) * (1 - v), px = qx + off, py = qy;
      for (let j = 1; j <= 4 && v > 0; j++) { const w = clamp(v - j * .07), [jx, jy] = qb(B, c, C, eio(w)); s += bubbleG(jx + 70 * Math.sin(w * Math.PI * 3) * (1 - w), jy, (10 + 8 * hash(j, i)) * (1 - w * .6), 0, .8); }
      s += budTF(b, px, py + .5 * b.h * k, k, k) + bubbleG(px, py, rb * k, wb); });
    // the big bubble at the target, filling the screen as the camera dives into it, then the pop
    if (u < pp) { const rB = (60 + 20 * ss(.3, .8, u)) * Math.pow(dz.s, 1.25); s += bubbleG(C[0], C[1], rB, .03 * Math.sin(u * 17), ss(.25, .5, u)) + OP(ss(650, 1250, rB), `<rect width="1920" height="1080" fill="url(#trxSheen)"/>`); }   // inside the bubble: its film all round the screen
    else { const dt = u - pp; s += droplets(960, 540, 820, dt, 60, 7, 1100) + `<circle cx="960" cy="540" r="${n2(820 + 1200 * eo(dt / .4))}" fill="none" stroke="#fff" stroke-width="${n2(14 * (1 - clamp(dt / .4)))}" opacity="${n2(1 - clamp(dt / .4))}"/>` + glow(960, 540, 700, .4 * (1 - clamp(dt / .2))); }
    // the riders arrive, each in a small bubble that pops
    D.buds.forEach((b, i) => { const ta = t0 + pp + .05 + .08 * i; if (t < ta) return; const dt = t - ta, k = spring(t, ta, .4), B = mid(b);
      s += budTF(b, b.x, b.y, k, k); if (dt < .26) s += bubbleG(B[0], B[1], .7 * b.h * k, .06 * Math.sin(dt * 40)); else s += droplets(B[0], B[1], .7 * b.h, dt - .26, 16, 11 + i, 500); });
    return s + word(t, t0 + .06, wordSpot(S.buds, [T]), o.word || "SHRINK!"); }

  /* =============================================== POP! BACK =============================================== */
  // A, SPARKLE WARP: sparkles swirl into the riders and they glow; BURST: a colour shockwave rushes out from them and the big world is
  // inside it; the riders shoot out along rainbow trails, tiny to full size, and land with a squash; confetti stars rain.
  function popWarp(t, t0, o) { const u = t - t0, S = split(o.src, t), D = split(o.dst, t), F = o.from || centroid(S.buds), tb = .32;
    let s = S.bg;
    if (u < tb) S.buds.forEach((b, i) => { const g = ss(.1, tb, u), q = .05 * Math.sin(u * 55 + i) * ss(0, .15, u), k = 1 - .55 * g; s += budTF(b, lerp(b.x, F[0], g * .6), lerp(b.y, F[1] + .5 * b.h * k, g * .6), k * (1 + q), k * (1 - q)); });
    if (u < tb + .05) for (let i = 0; i < 22; i++) { const g = 1 - frac(u * 2.4 + hash(i, 4)), a = hash(i, 6) * TAU - u * 6, rr = 40 + 620 * g; s += star4(F[0] + Math.cos(a) * rr, F[1] + Math.sin(a) * rr * .8, 12 + 22 * g, RAIN[i % 7], u * 300, ss(0, .1, u) * (1 - ss(tb - .04, tb + .05, u)) * Math.sin(Math.PI * Math.min(1, g * 1.2))); }
    const R = 2500 * Math.pow(eo(clamp((u - tb) / .62)), 1.2);
    if (u >= tb) s += clipC("trxPw", F[0], F[1], R, D.bg) + speedLines(F[0], F[1], u, 1 - ss(tb + .25, tb + .6, u), 32, 90, 1300) + shock(F[0], F[1], R, 50, 1 - ss(.8, 1.2, u));
    s += glow(F[0], F[1], 60 + 240 * ss(0, tb, u), (u < tb ? .6 * ss(.1, tb, u) : .6 * (1 - ss(tb, tb + .2, u))));
    s += confetti(F[0], F[1], u - tb, 28, 3, 900) + burstOut(t, t0, D.buds, F, tb + .04);
    return s + word(t, t0 + tb, wordSpot(D.buds, [F]), o.word || "POP!", -6); }

  // B, SHRINK RAY in reverse: the lens pops up round the riders, its light spins; the lens opens like an iris onto the big world; each
  // rider boings out of it to full size with a big squash-and-stretch bounce; confetti stars burst.
  function popRay(t, t0, o) { const u = t - t0, S = split(o.src, t), D = split(o.dst, t), F = o.from || centroid(S.buds), r0 = 175 * spring(t, t0, .38), io = clamp((u - .3) / .55), R = lerp(r0, 2500, Math.pow(io, 1.8));
    let s = S.bg;
    // the lens's light: rays spinning out from it
    const ro = ss(.05, .2, u) * (1 - ss(.4, .7, u)); if (ro > .01) { let r = ""; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + u * 2.4, w = .1; r += `<path d="M${n2(F[0] + Math.cos(a - w) * R)} ${n2(F[1] + Math.sin(a - w) * R)} L${n2(F[0] + Math.cos(a) * (R + 900))} ${n2(F[1] + Math.sin(a) * (R + 900))} L${n2(F[0] + Math.cos(a + w) * R)} ${n2(F[1] + Math.sin(a + w) * R)}Z" fill="${i % 2 ? "#FFF4C2" : "#BFF4FF"}"/>`; } s += `<g opacity="${n2(ro * .55)}">${r}</g>`; }
    if (io > 0) s += clipC("trxPr", F[0], F[1], R * .96, D.bg);
    if (u < .34) S.buds.forEach((b, i) => { const g = ss(.08, .34, u), k = 1 - .9 * g, q = .08 * Math.sin(u * 50 + i); s += budTF(b, lerp(b.x, F[0], g * .8), lerp(b.y, F[1] + .5 * b.h * k, g * .8), k * (1 + q), k * (1 - q)); });   // into the lens (over the opening iris)
    if (R < 1500) s += lensG(F[0], F[1], R, 1, io <= 0); else if (R < 2400) s += lensG(F[0], F[1], R, 1 - ss(1500, 2400, R), false);
    s += confetti(F[0], F[1], u - .34, 26, 5, 950);
    // the riders: out of the lens, a big squash-and-stretch bounce to full size
    s += D.buds.map((b, i) => { const ts = .34 + .085 * i; if (u < ts) return ""; const l = u - ts, g = eo(l / .26), path = clamp(l / .3), px = lerp(F[0], b.x, eo(path)), py = lerp(F[1] + 40, b.y, eo(path)), sq = .3 * Math.exp(-5 * l) * Math.sin(17 * l), k = lerp(.06, 1, g);
      return (l > .28 ? confetti(b.x, b.y - .9 * b.h, l - .28, 9, 20 + i, 520) : "") + budTF(b, px, py, k * (1 - .6 * sq), k * (1 + sq)); }).join("");
    return s + word(t, t0 + .32, wordSpot(D.buds, [F]), o.word || "POP!", -6); }

  // C, BUBBLE POP: the little world shrinks into a wobbling soap bubble floating in the big world; it stretches, then POP! (droplets
  // fly, a camera kick); the riders shoot out of it to full size and land with a squash.
  function popBubble(t, t0, o) { const u = t - t0, S = split(o.src, t), D = split(o.dst, t), F = o.from || centroid(S.buds), tp = .62;
    const g = eio(clamp(u / .45)), Cb = [lerp(960, F[0], g), lerp(540, F[1], g)], Rb = lerp(1180, 500, g), ww = .03 + .05 * ss(.4, .6, u), st = .07 * ss(.42, .6, u) * Math.sin((u - .42) * 30);
    const wpath = () => { let d = ""; for (let i = 0; i <= 48; i++) { const a = i / 48 * TAU, r = Rb * (1 + ww * (Math.sin(3 * a + u * 9) * .6 + Math.sin(5 * a - u * 7) * .4)); d += `${i ? "L" : "M"}${n2(Cb[0] + Math.cos(a) * r * (1 + st))} ${n2(Cb[1] + Math.sin(a) * r * (1 - st))}`; } return d + "Z"; };
    const dt = u - tp, kick = dt > 0 && dt < .35 ? [18 * Math.exp(-dt * 10) * Math.sin(dt * 62), 12 * Math.exp(-dt * 10) * Math.cos(dt * 51)] : [0, 0];
    let s = BUBDEFS + `<g transform="translate(${n2(kick[0])} ${n2(kick[1])})">${D.bg}`;
    if (u < tp) { const W = wpath(); s += `<clipPath id="trxPb"><path d="${W}"/></clipPath><g clip-path="url(#trxPb)">${S.bg}${S.buds.map((b) => b.svg).join("")}</g>`
      + `<path d="${W}" fill="url(#trxFilm)" stroke="url(#trxIri)" stroke-width="20" opacity=".95"/><path d="${W}" fill="none" stroke="#fff" stroke-width="5" opacity=".55"/>`
      + `<ellipse cx="${n2(Cb[0] - Rb * .45)}" cy="${n2(Cb[1] - Rb * .55)}" rx="${n2(Rb * .2)}" ry="${n2(Rb * .07)}" transform="rotate(-38 ${n2(Cb[0] - Rb * .45)} ${n2(Cb[1] - Rb * .55)})" fill="#fff" opacity=".75"/>`; }
    else s += droplets(Cb[0], Cb[1], Rb, dt, 64, 9, 1000) + `<circle cx="${n2(Cb[0])}" cy="${n2(Cb[1])}" r="${n2(Rb + 900 * eo(dt / .45))}" fill="none" stroke="#fff" stroke-width="${n2(16 * (1 - clamp(dt / .45)))}" opacity="${n2(1 - clamp(dt / .45))}"/>`
      + glow(Cb[0], Cb[1], Rb * 1.1, .5 * (1 - clamp(dt / .18))) + confetti(Cb[0], Cb[1], dt, 22, 13, 850);
    s += burstOut(t, t0, D.buds, Cb, tp + .03, .065) + "</g>";
    return s + word(t, t0 + tp, wordSpot(D.buds, [Cb]), o.word || "POP!", -6); }


  /* =============================================== THEME STYLES (30 Nov 2026, the teacher: "Mix and match depending on the theme ...
     If there's more depending on the theme, do it!") =============================================== */
  const hexMix = (a, b, u) => { const pa = [1, 3, 5].map((i) => parseInt(a.substr(i, 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.substr(i, 2), 16)); return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * clamp(u)).toString(16).padStart(2, "0")).join(""); };
  const HEATC = ["#FF5A36", "#FF9838", "#FFC83A", "#7FE3C4", "#3A8DFF"];   // hot -> cool (an orange-red at the hot end, never a full-screen red)
  const heatCol = (u) => { const x = clamp(u) * 4, i = Math.min(3, Math.floor(x)); return hexMix(HEATC[i], HEATC[i + 1], x - i); };
  // the screen side (x) furthest from every face, for a gauge standing at the edge
  const sideX = (buds) => { const F = buds.filter((b) => b.h > 60).map(faceBox); const dl = Math.min(1e9, ...F.map((f) => Math.max(0, f.l - 180))), dr = Math.min(1e9, ...F.map((f) => Math.max(0, 1740 - f.r))); return dl >= dr ? 110 : 1810; };
  const sortBy = (buds, P0) => buds.map((b, i) => ({ b, i, d: Math.hypot(b.x - P0[0], b.y - .5 * b.h - P0[1]) })).sort((a, c) => a.d - c.d);

  /* ---------- HEAT: a heat shimmer, a thermometer rising, warm-to-cool colour waves ---------- */
  // the picture shimmers like air over a hot road: a rising turbulence displaces it by sc px (the buddies are never displaced: drawn after)
  const shimmer = (id, u, sc, inner) => sc < .5 ? "" : `<filter id="${id}" filterUnits="userSpaceOnUse" x="-100" y="-760" width="2120" height="2600"><feTurbulence type="turbulence" baseFrequency="0.003 0.011" numOctaves="2" seed="5" result="n"/><feOffset in="n" dy="${n2(-u * 400)}" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="${n2(sc)}" xChannelSelector="R" yChannelSelector="G"/></filter><g filter="url(#${id})">${inner}</g>`;
  // a thermometer at the screen edge: lvl 0..1 the red column, k the pop-in scale, o opacity
  const thermo = (x, lvl, k = 1, o = 1) => { if (o < .02 || k < .02) return ""; const y0 = 300, y1 = 800, top = y1 - (y1 - y0 - 30) * clamp(lvl); let tk = ""; for (let i = 0; i < 9; i++) { const y = y1 - 30 - i * 55; tk += `<path d="M${x + 30} ${y} H${x + (i % 2 ? 44 : 54)}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`; }
    return `<g opacity="${n2(o)}" transform="translate(${x} 560) scale(${n2(k)}) translate(${-x} -560)"><g filter="url(#dropS)"><rect x="${x - 30}" y="${y0 - 30}" width="60" height="${y1 - y0 + 60}" rx="30" fill="#fff" stroke="${INK}" stroke-width="8"/><circle cx="${x}" cy="${y1 + 44}" r="52" fill="#FF5A36" stroke="${INK}" stroke-width="8"/></g>`
      + `<rect x="${x - 14}" y="${n2(top)}" width="28" height="${n2(y1 + 20 - top)}" rx="14" fill="#FF5A36"/><circle cx="${x}" cy="${y1 + 44}" r="40" fill="#FF5A36"/><circle cx="${x - 14}" cy="${y1 + 30}" r="11" fill="#fff" opacity=".7"/><path d="M${x - 15} ${y0} V${y1 - 40}" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>${tk}</g>`; };
  // colour waves: rings travelling out (dir 1) or in (dir -1) from (x, y), each coloured by its radius (hot in the middle, cool outside)
  const heatWaves = (x, y, u, o, dir = 1) => { if (o < .02) return ""; let r = ""; for (let k = 0; k < 6; k++) { const f = dir > 0 ? frac(u * 1.1 + k / 6) : 1 - frac(u * 1.4 + k / 6), rr = 40 + 1500 * f;
      r += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(rr)}" fill="none" stroke="${heatCol(f)}" stroke-width="${n2(24 + 70 * f)}" opacity="${n2(.6 * Math.sin(Math.PI * f))}"/>`; } return `<g opacity="${n2(o)}" style="mix-blend-mode:screen">${r}</g>`; };
  const heatRing = (x, y, r, o, cool) => o < .02 || r < 2 ? "" : `<g fill="none" opacity="${n2(o)}">${(cool ? ["#FFC83A", "#7FE3C4", "#3A8DFF"] : ["#3A8DFF", "#FFC83A", "#FF5A36"]).map((c, i) => r - i * 30 > 2 ? `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r - i * 30)}" stroke="${c}" stroke-width="30"/>` : "").join("")}<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r + 16)}" stroke="#fff" stroke-width="7"/></g>`;
  const steam = (x, y, dt, n = 7, seed = 1, sp = 1) => { if (dt < 0 || dt > .9) return ""; let s = ""; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (hash(i, seed) - .5) * 2.2, d = (40 + 160 * hash(i, seed + 1)) * eo(dt / .9) * sp, r = (14 + 22 * hash(i, seed + 2)) * (.5 + dt);
      s += `<circle cx="${n2(x + Math.cos(a) * d)}" cy="${n2(y + Math.sin(a) * d - 60 * dt)}" r="${n2(r)}" fill="#fff" opacity="${n2(.5 * (1 - dt / .9))}"/>`; } return s; };
  // the heat lines rising round a buddy (wavy strokes, behind it)
  const heatLines = (b, u, o) => { if (o < .02) return ""; let s = ""; for (let j = 0; j < 3; j++) { const x = b.x + (j - 1) * .36 * b.h, y0 = b.y - .15 * b.h - frac(u * 1.5 + j / 3) * .8 * b.h, w = .07 * b.h;
      s += `<path d="M${n2(x)} ${n2(y0)} q${n2(w)} ${n2(-1.4 * w)} 0 ${n2(-2.8 * w)} q${n2(-w)} ${n2(-1.4 * w)} 0 ${n2(-2.8 * w)}" stroke="${heatCol(.05 + .12 * j)}" stroke-width="${n2(Math.max(4, .022 * b.h))}" fill="none" stroke-linecap="round" opacity="${n2(o * .85)}"/>`; } return s; };

  // HEAT, SHRINK IN (1.6 s): the air shimmers and the thermometer at the side shoots up; warm-to-cool colour waves roll out of the target;
  // the buddies wobble in the heat and float up on wavy paths, shrinking, into it; the camera dives in through the shimmer; a hot-to-cool
  // colour ring opens on the ride; the riders arrive with a puff of steam.
  function shrinkHeat(t, t0, o) { const u = t - t0, S = split(o.src, t), D = split(o.dst, t), T = o.at, dv = clamp((u - .56) / .6), dz = diveTF(T, dv, 10), C = dz.c;
    const L = `<g transform="${dz.tf}">${S.bg}</g>`, sc = 20 * ss(0, .3, u) + 14 * ss(.5, 1.0, u) * (1 - ss(1.05, 1.25, u));
    let s = L + shimmer("trxSh", u, sc, L) + heatWaves(C[0], C[1], u, ss(.05, .3, u) * (1 - ss(1.05, 1.35, u)), 1);
    const rv = clamp((u - 1.02) / .38), R = 2300 * Math.pow(eo(rv), 1.3);
    if (rv > 0) s += clipC("trxHr", C[0], C[1], R, D.bg) + heatRing(C[0], C[1], R, 1 - ss(1.3, 1.55, u), true) + glow(C[0], C[1], 400, .5 * Math.sin(Math.PI * clamp((u - 1.0) / .3)));
    s += thermo(sideX(S.buds), .12 + .88 * eo(clamp((u - .05) / .6)) + .04 * Math.sin(u * 20) * ss(.4, .7, u), spring(t, t0, .4), 1 - ss(.95, 1.15, u));   // behind the buddies
    S.buds.forEach((b, i) => { const a = .16 + .08 * i, v = clamp((u - a) / .5); s += heatLines(b, u, ss(0, .12, u) * (1 - ss(a, a + .15, u)));
      if (u < a) { const q = .045 * Math.sin(u * 28 + i * 2); s += budTF(b, b.x, b.y, 1 + q, 1 - q, 2.5 * Math.sin(u * 17 + i)); return; }
      if (v >= 1) return; const c = ctrl([b.x, b.y], C, 360), path = (w) => { const [x, y] = qb([b.x, b.y], c, [C[0], C[1] + 10], Math.pow(w, 1.4)); return [x + 46 * Math.sin(w * 15) * (1 - w), y]; }, [px, py] = path(v), k = lerp(1, .05, ss(0, .75, v));
      for (let j = 1; j <= 5; j++) { const w = v - j * .06; if (w <= 0) break; const [x, y] = path(w); s += `<circle cx="${n2(x)}" cy="${n2(y - .45 * b.h * lerp(1, .05, ss(0, .75, w)))}" r="${n2(16 * (1 - j / 6))}" fill="${heatCol(j / 6)}" opacity="${n2(.85 * (1 - j / 6))}"/>`; }
      s += budTF(b, px, py, k * (1 + .07 * Math.sin(v * 30)), k * (1 - .07 * Math.sin(v * 30)), 10 * Math.sin(v * 15)); });
    s += arrive(t, t0, D.buds, 1.15) + D.buds.map((b, i) => steam(b.x, b.y - 1.2 * b.h, u - 1.15 - .07 * i, 6, 40 + i, b.h / 400)).join("");
    return s + word(t, t0 + .05, wordSpot(S.buds, [T]), o.word || "SHRINK!"); }
  // HEAT, POP! BACK (1.5 s): the little world shimmers and the thermometer climbs while the colour waves close in on the riders; BURST:
  // a hot-to-cool ring rushes out with the big world inside it, the thermometer cools back down, the riders shoot out in puffs of steam.
  function popHeat(t, t0, o) { const u = t - t0, S = split(o.src, t), D = split(o.dst, t), F = o.from || centroid(S.buds), tb = .4;
    const sc = 26 * ss(0, tb, u) * (1 - ss(tb, tb + .3, u)); let s = S.bg + shimmer("trxSp", u, sc, S.bg) + heatWaves(F[0], F[1], u, ss(0, .12, u) * (1 - ss(tb - .06, tb + .04, u)), -1);
    if (u < tb) S.buds.forEach((b, i) => { const g = ss(.14, tb, u), k = 1 - .6 * g, q = .05 * Math.sin(u * 40 + i); s += heatLines(b, u, ss(0, .1, u) * (1 - g)) + budTF(b, lerp(b.x, F[0], g * .6), lerp(b.y, F[1] + .5 * b.h * k, g * .6), k * (1 + q), k * (1 - q)); });
    const R = 2500 * Math.pow(eo(clamp((u - tb) / .62)), 1.2);
    if (u >= tb) s += clipC("trxPh", F[0], F[1], R, D.bg) + heatRing(F[0], F[1], R, 1 - ss(.8, 1.2, u), true) + steam(F[0], F[1], u - tb, 14, 7, 2.4);
    s += glow(F[0], F[1], 60 + 220 * ss(0, tb, u), u < tb ? .55 * ss(.1, tb, u) : .55 * (1 - ss(tb, tb + .2, u)));
    const lvl = u < tb ? .55 + .45 * ss(0, tb, u) : lerp(1, .4, eo((u - tb) / .55));
    s += thermo(sideX([...S.buds, ...D.buds]), lvl, spring(t, t0, .4), 1 - ss(1.0, 1.3, u));   // behind the riders
    s += confetti(F[0], F[1], u - tb, 18, 23, 850) + burstOut(t, t0, D.buds, F, tb + .04) + D.buds.map((b, i) => steam(b.x, b.y - 1.15 * b.h, u - tb - .5 - .07 * i, 5, 50 + i, b.h / 400)).join("");
    return s + word(t, t0 + tb, wordSpot(D.buds, [F]), o.word || "POP!", -6); }

  /* ---------- ZAP: an electric spark along a glowing wire ---------- */
  const fr15 = (t) => Math.floor(t * 15);   // the crackles re-shape 15 times a second; their brightness stays steady (no flashing)
  const jag = (x0, y0, x1, y1, n, amp, seed) => { const L = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / L, ny = (x1 - x0) / L; let d = `M${n2(x0)} ${n2(y0)}`;
    for (let i = 1; i < n; i++) { const f = i / n, off = (hash(i, seed) - .5) * 2 * amp * Math.sin(Math.PI * f); d += ` L${n2(x0 + (x1 - x0) * f + nx * off)} ${n2(y0 + (y1 - y0) * f + ny * off)}`; } return d + ` L${n2(x1)} ${n2(y1)}`; };
  const bolt = (d, w, o) => o < .02 ? "" : `<path d="${d}" stroke="#7FF0FF" stroke-width="${n2(w * 2.6)}" fill="none" stroke-linejoin="round" stroke-linecap="round" opacity="${n2(o * .42)}"/><path d="${d}" stroke="#FFF7B0" stroke-width="${n2(w)}" fill="none" stroke-linejoin="round" stroke-linecap="round" opacity="${n2(o)}"/>`;
  const sparkBall = (x, y, r, t, seed = 1) => { let s = `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r * 1.9)}" fill="#7FF0FF" opacity=".35"/><circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="#FFF7B0" stroke="#fff" stroke-width="3"/>`;
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + hash(fr15(t), seed + i) * .8; s += bolt(jag(x, y, x + Math.cos(a) * r * 3.2, y + Math.sin(a) * r * 3.2, 4, r * .6, fr15(t) * 7 + i + seed), Math.max(2, r * .16), .9); } return s; };
  const wireOf = (buds, T) => { const xs = buds.map((b) => b.x - .5 * b.h), ys = buds.map((b) => b.y); const A = [Math.max(70, Math.min(...xs, T[0] - 400)), Math.min(1045, Math.max(...ys, 700) - 30)], c = [lerp(A[0], T[0], .55), Math.max(A[1], T[1]) + 40];
    return { A, c, at: (v) => qb(A, c, T, v), d: `M${n2(A[0])} ${n2(A[1])} Q${n2(c[0])} ${n2(c[1])} ${n2(T[0])} ${n2(T[1])}` }; };
  const wireG = (W, grow, live) => { const da = grow >= 1 ? "" : ` pathLength="1" stroke-dasharray="${n2(grow)} 2" stroke-dashoffset="${n2(grow - 1)}"`;   // it grows from the target end
    return grow <= 0 ? "" : `<path d="${W.d}"${da} stroke="#7FF0FF" stroke-width="46" fill="none" stroke-linecap="round" opacity="${n2(.4 * live)}"/><path d="${W.d}"${da} stroke="${INK}" stroke-width="26" fill="none" stroke-linecap="round"/><path d="${W.d}"${da} stroke="#E3893B" stroke-width="15" fill="none" stroke-linecap="round"/><path d="${W.d}"${da} transform="translate(-2 -3)" stroke="#FFE0B0" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>`; };
  const nearestV = (W, p) => { let bv = 0, bd = 1e9; for (let i = 0; i <= 40; i++) { const q = W.at(i / 40), d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d < bd) { bd = d; bv = i / 40; } } return bv; };
  const jagRing = (x, y, R, seed) => { let d = ""; for (let i = 0; i <= 64; i++) { const a = i / 64 * TAU, r = R * (1 + (i % 64 ? (hash(i, seed) - .5) * .09 : 0)); d += `${i ? "L" : "M"}${n2(x + Math.cos(a) * r)} ${n2(y + Math.sin(a) * r)}`; } return d + "Z"; };
  // ZAP, SHRINK IN (1.6 s): a copper wire runs from the buddies to the target and a spark races down it; ZAP! each buddy crackles,
  // shrinks to a spark and zig-zags along the glowing wire into the target; the camera dives along the wire through crackling bolts; a
  // jagged electric ring opens on the ride; the riders land with tiny crackles.
  function shrinkZap(t, t0, o) { const u = t - t0, S = split(o.src, t), D = split(o.dst, t), T = o.at, W = wireOf(S.buds, T), dv = clamp((u - .82) / .5), dz = diveTF(T, dv, 10), C = dz.c;
    const scr = (p) => [C[0] + dz.s * (p[0] - T[0]), C[1] + dz.s * (p[1] - T[1])], live = ss(.08, .3, u);
    let s = `<g transform="${dz.tf}">${S.bg}${wireG(W, eo(clamp(u / .18)), live)}</g>`;
    if (u > .08 && u < .34) { const [x, y] = scr(W.at(1 - eio(clamp((u - .08) / .24)))); s += sparkBall(x, y, 18, t, 3); }
    // the dive: bolts and speed lines streaming out of the target
    const A = ss(.8, .95, u) * (1 - ss(1.2, 1.45, u)); if (A > .01) { for (let k = 0; k < 10; k++) { const a = k / 10 * TAU + hash(k, 2), r0 = 90 + 120 * hash(fr15(t), k), r1 = r0 + 500 + 500 * hash(k, fr15(t) + 3); s += bolt(jag(C[0] + Math.cos(a) * r0, C[1] + Math.sin(a) * r0, C[0] + Math.cos(a) * r1, C[1] + Math.sin(a) * r1, 7, 40, fr15(t) * 11 + k), 6, A); }
      s += speedLines(C[0], C[1], u, A * .8, 28, 120, 1400, 0, "#BFF8FF"); }
    const rv = clamp((u - 1.12) / .36), R = 2300 * Math.pow(eo(rv), 1.3), sd = fr15(t);
    if (rv > 0) { const J = jagRing(C[0], C[1], R, sd); s += `<clipPath id="trxZr"><path d="${J}"/></clipPath><g clip-path="url(#trxZr)">${D.bg}</g>` + OP(1 - ss(1.35, 1.58, u), `<path d="${J}" fill="none" stroke="#7FF0FF" stroke-width="34" opacity=".45"/><path d="${J}" fill="none" stroke="#FFF7B0" stroke-width="10"/>`) + glow(C[0], C[1], 420, .45 * Math.sin(Math.PI * clamp((u - 1.1) / .3))); }
    // the buddies: a crackle, then a spark zig-zagging along the wire
    sortBy(S.buds, W.A).forEach(({ b, i }, r) => { const a = .32 + .09 * r, v = clamp((u - a) / .44), v0 = nearestV(W, [b.x, b.y - .2 * b.h]);
      if (u < a) { const cr = ss(a - .16, a, u); if (cr > .01) { const B = mid(b); for (let j = 0; j < 3; j++) { const a1 = hash(j, sd + i) * TAU, a2 = a1 + 1.2; s += bolt(jag(B[0] + Math.cos(a1) * .55 * b.h, B[1] + Math.sin(a1) * .6 * b.h, B[0] + Math.cos(a2) * .55 * b.h, B[1] + Math.sin(a2) * .6 * b.h, 5, 18, sd * 5 + j + i), 4, cr); } }
        const q = .05 * cr * Math.sin(u * 60 + i); s += budTF(b, b.x, b.y, 1 + q, 1 - q); return; }
      if (v >= 1) return; const k = lerp(1, .05, ss(0, .4, v)), w = lerp(v0, 1, Math.pow(ss(0, 1, v), 1.3)), base = v < .25 ? [lerp(b.x, W.at(v0)[0], v / .25), lerp(b.y - .5 * b.h * k, W.at(v0)[1], v / .25)] : W.at(w), [sx, sy] = scr(base), zz = (Math.floor(v * 16) % 2 ? 1 : -1) * 22 * (1 - v);
      s += budTF(b, sx + zz * .5, sy + zz + .5 * b.h * k * (v < .25 ? 1 : 0), k, k);
      if (v > .2) s += sparkBall(sx + zz * .5, sy + zz, 14 * (1 - .4 * v), t, 9 + i); });
    s += arrive(t, t0, D.buds, 1.22) + D.buds.map((b, i) => { const dt = u - 1.22 - .07 * i; if (dt < 0 || dt > .35) return ""; const B = mid(b); let z = ""; for (let j = 0; j < 4; j++) { const a = j / 4 * TAU + i; z += bolt(jag(B[0] + Math.cos(a) * .6 * b.h, B[1] + Math.sin(a) * .65 * b.h, B[0] + Math.cos(a) * .95 * b.h, B[1] + Math.sin(a) * 1.0 * b.h, 4, 10, sd + j), 3, 1 - dt / .35); } return z; }).join("");
    return s + word(t, t0 + .3, wordSpot(S.buds, [T]), o.word || "ZAP!"); }
  // ZAP, POP! BACK (1.5 s): electricity crackles round the riders and they buzz together; ZAP: a jagged electric ring bursts out with the
  // big world inside it, bolts fly out, the riders zip out to full size and land with a crackle.
  function popZap(t, t0, o) { const u = t - t0, S = split(o.src, t), D = split(o.dst, t), F = o.from || centroid(S.buds), tb = .38, sd = fr15(t);
    let s = S.bg;
    if (u < tb) S.buds.forEach((b, i) => { const g = ss(.12, tb, u), k = 1 - .6 * g, cr = ss(0, .12, u), B = mid(b);
      for (let j = 0; j < 3; j++) { const a1 = hash(j, sd + i) * TAU, a2 = a1 + 1.3; s += bolt(jag(B[0] + Math.cos(a1) * .55 * b.h, B[1] + Math.sin(a1) * .6 * b.h, B[0] + Math.cos(a2) * .55 * b.h, B[1] + Math.sin(a2) * .6 * b.h, 5, 16, sd * 5 + j + i), 4, cr * (1 - g)); }
      const q = .06 * Math.sin(u * 60 + i); s += budTF(b, lerp(b.x, F[0], g * .6), lerp(b.y, F[1] + .5 * b.h * k, g * .6), k * (1 + q), k * (1 - q)); });
    if (u < tb + .04) s += sparkBall(F[0], F[1], 10 + 30 * ss(.1, tb, u), t, 5);
    const R = 2500 * Math.pow(eo(clamp((u - tb) / .62)), 1.2);
    if (u >= tb) { const J = jagRing(F[0], F[1], R, sd), dt = u - tb; s += `<clipPath id="trxZp"><path d="${J}"/></clipPath><g clip-path="url(#trxZp)">${D.bg}</g>` + OP(1 - ss(.8, 1.15, u), `<path d="${J}" fill="none" stroke="#7FF0FF" stroke-width="36" opacity=".45"/><path d="${J}" fill="none" stroke="#FFF7B0" stroke-width="11"/>`);
      if (dt < .35) for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + .3, r0 = 60 + R * .2, r1 = r0 + 300 + 600 * dt; s += bolt(jag(F[0] + Math.cos(a) * r0, F[1] + Math.sin(a) * r0, F[0] + Math.cos(a) * r1, F[1] + Math.sin(a) * r1, 6, 34, sd * 3 + k), 6, 1 - dt / .35); } }
    s += glow(F[0], F[1], 60 + 200 * ss(0, tb, u), u < tb ? .5 * ss(.1, tb, u) : .5 * (1 - ss(tb, tb + .2, u)));
    s += burstOut(t, t0, D.buds, F, tb + .04) + D.buds.map((b, i) => { const dt = u - tb - .04 - .07 * i - .42; if (dt < 0 || dt > .3) return ""; let z = ""; for (let j = 0; j < 4; j++) { const a = -Math.PI / 2 + (j - 1.5) * .7; z += bolt(jag(b.x + Math.cos(a) * .45 * b.h, b.y - .5 * b.h + Math.sin(a) * .55 * b.h, b.x + Math.cos(a) * .8 * b.h, b.y - .5 * b.h + Math.sin(a) * .9 * b.h, 4, 10, sd + j + i), 3, 1 - dt / .3); } return z; }).join("");
    return s + word(t, t0 + tb, wordSpot(D.buds, [F]), o.word || "POP!", -6); }

  /* ---------- FLOW: a whoosh down a flowing tube; a gush and a splash back ---------- */
  const FLOWC = { water: { fl: "#5BB8FF", dk: "#1F5FD0", lt: "#DDF4FF" }, blood: { fl: "#E8636B", dk: "#9E1328", lt: "#FFE0E2" }, sap: { fl: "#7FD67A", dk: "#2E8A3A", lt: "#E6FADF" },
    /* fix pass 12 Dec (P6 EP2): "sun", a ride on sunshine (the energy from the Sun), not a blue water slide; added only, the others unchanged */ sun: { fl: "#FFD34D", dk: "#E08A00", lt: "#FFF6C8" } };
  const tubeOf = (buds, T) => { const xs = buds.map((b) => b.x + .55 * b.h), ys = buds.map((b) => b.y); const A = [Math.min(1840, Math.max(...xs)), Math.min(1035, Math.max(...ys, 700) - 45)], c = [Math.min(1880, Math.max(A[0], T[0]) + 220), lerp(A[1], T[1], .45) + 80];
    return { A, c, at: (v) => qb(A, c, T, v), d: `M${n2(A[0])} ${n2(A[1])} Q${n2(c[0])} ${n2(c[1])} ${n2(T[0])} ${n2(T[1])}` }; };
  const tubeG = (W, u, grow, K) => { if (grow <= 0) return ""; const da = grow >= 1 ? "" : ` pathLength="1" stroke-dasharray="${n2(grow)} 2"`; let s = `<path d="${W.d}"${da} stroke="${K.dk}" stroke-width="100" fill="none" stroke-linecap="round" opacity=".5"/><path d="${W.d}"${da} stroke="${K.fl}" stroke-width="76" fill="none" stroke-linecap="round" opacity=".62"/>`;
    if (grow >= 1) { s += `<path d="${W.d}" stroke="${K.lt}" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="36 70" stroke-dashoffset="${n2(-u * 760)}" opacity=".75"/>`; for (let k = 0; k < 8; k++) { const [x, y] = W.at(frac(u * 1.3 + k / 8)); s += `<circle cx="${n2(x + 14 * Math.sin(k * 2))}" cy="${n2(y)}" r="${n2(7 + 6 * hash(k, 4))}" fill="${K.lt}" opacity=".85"/>`; } }
    return s + `<path d="${W.d}"${da} transform="translate(-8 -22)" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".45"/><ellipse cx="${n2(W.A[0])}" cy="${n2(W.A[1])}" rx="${n2(58 * clamp(grow * 4))}" ry="${n2(22 * clamp(grow * 4))}" fill="${K.fl}" stroke="${K.dk}" stroke-width="8"/>`; };
  const wavyC = (x, y, R, u, amp = .045) => { let d = ""; for (let i = 0; i <= 72; i++) { const a = i / 72 * TAU, r = R * (1 + amp * Math.sin(8 * a + u * 12) + amp * .5 * Math.sin(13 * a - u * 9)); d += `${i ? "L" : "M"}${n2(x + Math.cos(a) * r)} ${n2(y + Math.sin(a) * r)}`; } return d + "Z"; };
  const splashDrops = (x, y, dt, K, n = 14, seed = 3, v0 = 700) => { if (dt < 0 || dt > .8) return ""; let s = ""; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (hash(i, seed) - .5) * 2.6, v = v0 * (.4 + .6 * hash(i, seed + 1)), px = x + Math.cos(a) * v * dt, py = y + Math.sin(a) * v * dt + 1400 * dt * dt, r = (7 + 9 * hash(i, seed + 2)) * (1 - dt * .6);
      if (py > 1100) continue; s += `<ellipse cx="${n2(px)}" cy="${n2(py)}" rx="${n2(r * .8)}" ry="${n2(r)}" fill="${K.fl}" stroke="#fff" stroke-width="3" opacity="${n2(1 - ss(.45, .8, dt))}"/>`; } return s; };
  // FLOW, SHRINK IN (1.7 s): a see-through tube grows from beside the buddies to the target, its stream rushing (dashes, bubbles); each
  // buddy hops into the mouth with a splash, shrinks and is whooshed along the stream into the target; the camera dives down the tube
  // (its wall rings and streaks rush past); a wavy splash front opens on the ride. o.tint: "water" (default), "blood", "sap".
  function shrinkFlow(t, t0, o) { const u = t - t0, K = FLOWC[o.tint] || FLOWC.water, S = split(o.src, t), D = split(o.dst, t), T = o.at, W = tubeOf(S.buds, T), dv = clamp((u - .9) / .5), dz = diveTF(T, dv, 10), C = dz.c;
    const scr = (p) => [C[0] + dz.s * (p[0] - T[0]), C[1] + dz.s * (p[1] - T[1])];
    let s = `<g transform="${dz.tf}">${S.bg}${tubeG(W, u, eo(clamp(u / .2)), K)}</g>`;
    const A = ss(.88, 1.02, u) * (1 - ss(1.3, 1.5, u));
    if (A > .01) { let r = ""; const ph = u * 3.4, f = frac(ph); for (let k = 0; k < 10; k++) { const rr = 24 * Math.pow(1.6, k + f); if (rr > 2300) break; r += `<ellipse cx="${n2(C[0])}" cy="${n2(C[1])}" rx="${n2(rr)}" ry="${n2(rr * .86)}" fill="none" stroke="${(k - Math.floor(ph)) % 2 ? K.dk : K.fl}" stroke-width="${n2(rr * .09)}" opacity="${n2(.6 * Math.min(1, rr / 120))}"/>`; }
      s += `<rect width="1920" height="1080" fill="${K.fl}" opacity="${n2(.25 * A)}"/><g opacity="${n2(A)}">${r}</g>` + speedLines(C[0], C[1], u, A * .9, 30, 120, 1400, u * 2.2, K.lt);
      for (let i = 0; i < 16; i++) { const g = frac(u * 1.4 + hash(i, 6)), a = hash(i, 7) * TAU + u * 3, rr = 60 + 1400 * g * g; s += `<circle cx="${n2(C[0] + Math.cos(a) * rr)}" cy="${n2(C[1] + Math.sin(a) * rr)}" r="${n2(6 + 30 * g)}" fill="${K.lt}" stroke="#fff" stroke-width="3" opacity="${n2(A * .8 * Math.sin(Math.PI * g))}"/>`; } }
    const rv = clamp((u - 1.24) / .38), R = 2300 * Math.pow(eo(rv), 1.3);
    if (rv > 0) { const P = wavyC(C[0], C[1], R, u); s += `<clipPath id="trxFr"><path d="${P}"/></clipPath><g clip-path="url(#trxFr)">${D.bg}</g>` + OP(1 - ss(1.45, 1.68, u), `<path d="${P}" fill="none" stroke="${K.fl}" stroke-width="40" opacity=".7"/><path d="${P}" fill="none" stroke="#fff" stroke-width="13"/>`) + glow(C[0], C[1], 380, .4 * Math.sin(Math.PI * clamp((u - 1.22) / .3))); }
    sortBy(S.buds, W.A).forEach(({ b, i }, r) => { const a = .2 + .1 * r, v = clamp((u - a) / .66), hop = .3;
      if (u < a) { const q = Math.sin(Math.PI * clamp((u - a + .14) / .14)); s += budTF(b, b.x, b.y, 1 + .1 * q, 1 - .12 * q); return; }
      if (v >= 1) return; let px, py, k;
      if (v < hop) { const w = v / hop, M = scr(W.A); [px, py] = qb([b.x, b.y], ctrl([b.x, b.y], M, 180), [M[0], M[1] + 10], w); k = lerp(1, .32, ss(0, 1, w)); }
      else { const w = (v - hop) / (1 - hop); [px, py] = scr(W.at(Math.pow(w, 1.6))); py += 10; k = lerp(.32, .05, w); }
      s += budTF(b, px, py, k * (1 - .12 * Math.sin(v * 25)), k * (1 + .12 * Math.sin(v * 25)), v < hop ? 18 * Math.sin(Math.PI * v / hop) : 0);
      const M = scr(W.A); s += splashDrops(M[0], M[1], u - a - hop * .66, K, 8, 30 + i, 520); });
    s += arrive(t, t0, D.buds, 1.32) + D.buds.map((b, i) => splashDrops(b.x, b.y - .05 * b.h, u - 1.32 - .07 * i, K, 9, 60 + i, 480 * b.h / 300)).join("");
    return s + word(t, t0 + .1, wordSpot(S.buds, [T]), o.word || "WHOOSH!"); }
  // FLOW, POP! BACK (1.6 s): a gush of water surges up under the riders and lifts them; SPLASH: a crown of drops flies, a wavy splash
  // front rushes out with the big world inside it, and the riders ride out on the splash to full size; drops rain down.
  function popFlow(t, t0, o) { const u = t - t0, K = FLOWC[o.tint] || FLOWC.water, S = split(o.src, t), D = split(o.dst, t), F = o.from || centroid(S.buds), tb = .5;
    const hb = S.buds.length ? Math.max(...S.buds.map((b) => b.h)) : 150, lift = 110 * ss(.22, tb, u), Hy = lerp(1130, F[1] + .55 * hb - lift, eo(clamp(u / .42)));
    let s = S.bg;
    if (u < tb + .1) { const co = 1 - ss(tb, tb + .1, u); let L = "", Rr = ""; for (let i = 0; i <= 20; i++) { const y = lerp(1130, Hy, i / 20), w = 120 + 60 * (1 - i / 20) + 18 * Math.sin(y * .03 + u * 20); L += `${i ? "L" : "M"}${n2(F[0] - w)} ${n2(y)}`; Rr = `L${n2(F[0] + w)} ${n2(y)}` + Rr; }
      const P = `${L} Q${n2(F[0])} ${n2(Hy - 110)} ${n2(F[0] + 120)} ${n2(Hy)} ${Rr}Z`.replace(/Z$/, "Z");
      s += OP(co, `<path d="${P}" fill="${K.fl}" stroke="${K.dk}" stroke-width="7" opacity=".85"/><path d="M${n2(F[0] - 30)} 1100 Q${n2(F[0] - 50)} ${n2((Hy + 1100) / 2)} ${n2(F[0] - 20)} ${n2(Hy + 10)}" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".55"/>`
        + [0, 1, 2, 3, 4, 5, 6].map((k) => `<circle cx="${n2(F[0] - 105 + 35 * k)}" cy="${n2(Hy - 8 + 8 * Math.sin(u * 25 + k))}" r="${n2(20 + 6 * Math.sin(u * 18 + k * 2))}" fill="#fff" opacity=".9"/>`).join("")); }
    if (u < tb) S.buds.forEach((b, i) => { const g = ss(.25, tb, u), k = 1 - .45 * g, q = .06 * Math.sin(u * 30 + i); s += budTF(b, lerp(b.x, F[0], g * .5), lerp(b.y - lift, F[1] + .5 * b.h * k - lift, g * .5), k * (1 + q), k * (1 - q)); });
    const R = 2500 * Math.pow(eo(clamp((u - tb) / .64)), 1.2), C = [F[0], F[1] - lift];
    if (u >= tb) { const P = wavyC(C[0], C[1], R, u, .05); s += `<clipPath id="trxFp"><path d="${P}"/></clipPath><g clip-path="url(#trxFp)">${D.bg}</g>` + OP(1 - ss(.9, 1.25, u), `<path d="${P}" fill="none" stroke="${K.fl}" stroke-width="44" opacity=".7"/><path d="${P}" fill="none" stroke="#fff" stroke-width="14"/>`)
      + splashDrops(C[0], C[1], u - tb, K, 30, 11, 1250) + splashDrops(C[0], C[1] + 60, u - tb - .05, K, 16, 17, 800); }
    s += glow(C[0], C[1], 260, u < tb ? .35 * ss(.3, tb, u) : .4 * (1 - ss(tb, tb + .2, u)));
    s += burstOut(t, t0, D.buds, C, tb + .04) + D.buds.map((b, i) => splashDrops(b.x, b.y - .05 * b.h, u - tb - .5 - .07 * i, K, 8, 70 + i, 420 * b.h / 300)).join("");
    return s + word(t, t0 + tb, wordSpot(D.buds, [C]), o.word || "POP!", -6); }

  /* =============================================== the calls =============================================== */
  const SHR = { warp: shrinkWarp, ray: shrinkRay, bubble: shrinkBubble, heat: shrinkHeat, zap: shrinkZap, flow: shrinkFlow }, POPF = { warp: popWarp, ray: popRay, bubble: popBubble, heat: popHeat, zap: popZap, flow: popFlow };
  TRX.shrinkIn = (style, t, t0, o) => { const k = sty(style); if (t < t0) return o.src(t); if (t >= t0 + DUR[k].shrink) return o.dst(t); return SHR[k](t, t0, o); };
  TRX.popBack = (style, t, t0, o) => { const k = sty(style); if (t < t0) return o.src(t); if (t >= t0 + DUR[k].pop) return o.dst(t); return POPF[k](t, t0, o); };
  // a staged shot for stageShots: the transition itself (HUD on top; the shelf slides aside: away). Follow it with the dst shot at
  // t0 + TRX.dur(style, kind), e.g. { t0: MK("shrinkmove") + TRX.dur("warp", "shrink"), kind: "MED", ... render: (t) => shotOnFF(t) + ... }.
  TRX.shot = (kind, style, t0, o) => ({ t0, kind: kind === "pop" ? "INS" : "MOVE", away: 1, subj: o.subj || [kind === "pop" ? "pop-back" : "shrink-in"], scene: o.scene,
    label: o.label || (kind === "pop" ? `POP! back (${TRX.name(style)}): still framings, the riders burst out` : `MOVE: SHRINK! in (${TRX.name(style)})`),
    render: (t) => (kind === "pop" ? TRX.popBack : TRX.shrinkIn)(style, t, t0, o) + (o.hud === false ? "" : HUD(t)) });
  // THE THEME MAP (teacher, 30 Nov 2026: "I love all three transitions. Mix and match depending on the theme. For light, I will choose shrink ray.
  // For water cycle, I will choose bubble pop. For life cycles, I will choose Sparkle warp. If there's more depending on the theme, do it!")
  TRX.THEMES = { light: "ray", shadows: "ray", water: "bubble", watercycle: "bubble", life: "warp", lifecycles: "warp", reproduction: "warp", plants: "warp", matter: "bubble",
    heat: "heat", electric: "zap", electricity: "zap", systems: "flow", transport: "flow", respiratory: "flow", circulatory: "flow" };
  TRX.forTheme = (theme) => TRX.THEMES[String(theme).toLowerCase().replace(/[^a-z]/g, "")] || "warp";
  TRX.cue = (kind, style, t0) => ({ t: t0, k: `trx_${sty(style)}_${kind === "pop" ? "pop" : "shrink"}` });
})();
