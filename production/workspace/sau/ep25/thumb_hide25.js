// ep25/thumb_hide25.js: for the thumbnails only (ep25/thumb25.py adds it to the clean page): hides the small labels (step chips, "You" tag,
// "hydrogen ×4", the extra-idea chip, the FUSION! word) so the four hydrogen balls and the glow carry the picture and the title has room.
if (S.povFuse) { const F = S.povFuse; [F.tag, F.lH, F.lHe, F.ex, F.fz, F.youRing].concat(F.steps).forEach(e => e && e.setAttribute("display", "none")); }
if (S.povCore) [S.povCore.tag, S.povCore.hot, S.povCore.sq].forEach(e => e && e.setAttribute("display", "none"));
if (S.povSpace) [S.povSpace.tag, S.povSpace.dist].forEach(e => e && e.setAttribute("display", "none"));
if (S.worldUS) [S.worldUS.card, S.worldUS.c29, S.worldUS.lSh, S.worldUS.lD, S.worldUS.nts, S.worldUS.fast].forEach(e => e && e.setAttribute("display", "none"));
// the episode and Short 1 thumbnails (script section 5, option A): over the povFuse frame, four bright hydrogen balls rushing together into
// the white-gold core with the warm bloom starting (a still picture: soft golden glow, never a flash). Drawn only on this thumbnail page.
if (S.povFuse) { const F = S.povFuse; F.cam.setAttribute("display", "none"); const W = window.innerWidth > window.innerHeight, C = W ? [560, 560] : [810, 470];
  const g = el("g", {}, F.stage.firstChild || F.stage);
  el("rect", {x: -2000, y: -2000, width: 6000, height: 6000, fill: xGrad([[0, "#fffbe6"], [.22, "#ffe066"], [.5, "#f8961e"], [.8, "#d00000"], [1, "#6a040f"]], "radialGradient", {cx: C[0], cy: C[1], r: 1300, gradientUnits: "userSpaceOnUse"})}, g);
  seed = 5; for (let i = 0; i < 40; i++) { const a = rnd() * Math.PI * 2, r = 380 + rnd() * 700, b = sBall(g, 14 + rnd() * 26, rnd() < .5 ? "#f4a261" : "#e9c46a"); tf(b, `translate(${C[0] + r * Math.cos(a)} ${C[1] + r * Math.sin(a)})`); op(b, .55); }
  const gl = sGlow(g, 560, "#fff3b0", 1); tf(gl, `translate(${C[0]} ${C[1]})`); const gl2 = sGlow(g, 250, "#fffdf0", 1); tf(gl2, `translate(${C[0]} ${C[1]})`);
  seed = 9; for (let i = 0; i < 14; i++) { const a = rnd() * Math.PI * 2, r = 60 + rnd() * 120; el("path", {d: "M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7 Z", fill: "#fff", transform: `translate(${C[0] + r * Math.cos(a)} ${C[1] + r * Math.sin(a)}) scale(${.6 + rnd()})`}, g); }
  [45, 135, 225, 315].forEach((d, i) => { const a = d * Math.PI / 180, r = 205, x = C[0] + r * Math.cos(a), y = C[1] + r * Math.sin(a);
    [-34, 0, 34].forEach(o => { const px = -Math.sin(a) * o, py = Math.cos(a) * o; el("path", {d: `M${x + Math.cos(a) * 150 + px} ${y + Math.sin(a) * 150 + py} L${x + Math.cos(a) * (330 - Math.abs(o) * 2) + px} ${y + Math.sin(a) * (330 - Math.abs(o) * 2) + py}`, stroke: "#fff", "stroke-width": 16, "stroke-linecap": "round", opacity: .75}, g); });
    const h = sH(g, 108); tf(h, `translate(${x} ${y})`); });
}
