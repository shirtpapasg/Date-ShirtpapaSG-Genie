/* ep23/thumbscene23.js: THUMBNAIL ONLY (loaded by ep23/thumb23.py into a clean page; never part of a video).
   Script section 5, option A: looking up from under the frozen lake: the ice lid glowing pale blue at the top, light rays, a big golden carp
   resting near the lake bed, Momo's wide-eyed face small at one side. Drawn over the underIce scene, so it shows whenever that scene does. */
(function () { const C = S.coldOpen; if (C) { const C0 = C.run; C.run = t => { C0(t); op(C.card, 0); }; }   // the Short 2 thumbnail: the glass alone
  const U = (typeof SC !== "undefined" && SC.mwUnder && S.mwUnder) ? S.mwUnder : S.underIce; if (!U) return; /* v2 (17 Dec): mwUnder in the episode */ const g = el("g", {}, U.stage), sh = SHORT;
  xBg(g, xGrad([[0, "#2a7fb8"], [.55, "#145a8a"], [1, "#0b3d63"]]));
  const top = sh ? -420 : -60, bed = sh ? 1240 : 930;
  const rays = el("g", {opacity: .22}, g); for (let i = 0; i < 9; i++) el("path", {d: `M${-100 + i * 230} ${top} L${-260 + i * 250} ${bed + 100} L${-150 + i * 250} ${bed + 100} L${-20 + i * 230} ${top} Z`, fill: "#e0fbfc"}, rays);
  el("rect", {x: -700, y: top + 120, width: 3300, height: 120, fill: "#caf0f8", opacity: .9, filter: "url(#blur)"}, g);   // the glow under the lid
  el("rect", {x: -700, y: top - 400, width: 3300, height: 590, fill: xGrad([[0, "#ffffff"], [.7, "#e3f6ff"], [1, "#a9def9"]]), stroke: INK, "stroke-width": 7}, g);
  seed = 7; for (let i = 0; i < 9; i++) { const x = -100 + i * 220 + rnd() * 60; el("path", {d: `M${x} ${top + 190} l${30 + rnd() * 30} -${40 + rnd() * 30} l${20 + rnd() * 20} ${18} l${30} -${30 + rnd() * 20}`, stroke: "#90cdf4", "stroke-width": 6, fill: "none", "stroke-linecap": "round"}, g); }
  el("path", xA({d: `M-700 ${bed} Q300 ${bed - 40} 810 ${bed - 10} T2600 ${bed} V${bed + 900} H-700 Z`, fill: "#8d6e4f", "stroke-width": 6}), g);
  for (let i = 0; i < 12; i++) el("path", {d: `M${-120 + i * 170} ${bed - 5} q-26 -70 0 -140 t0 -130`, stroke: "#2d6a4f", "stroke-width": 9, fill: "none", "stroke-linecap": "round", opacity: .8}, g);
  const small = kCarp(g, 1, {c1: "#b08f2a", c2: "#6e5716"}); tf(small, sh ? `translate(330 ${bed - 120}) scale(-.5 .5)` : "translate(300 820) scale(-.45 .45)"); op(small, .75);
  const big = kCarp(g, 1); tf(big, sh ? `translate(720 620) scale(1.5)` : "translate(1160 660) scale(2.0)"); big.swim(1.2, .5);
  for (let i = 0; i < 4; i++) el("circle", {cx: (sh ? 1100 : 1620) + (i % 2) * 18, cy: (sh ? 470 : 480) - i * 70, r: 10 + i * 4, fill: "#fff", opacity: .55, stroke: "#90e0ef", "stroke-width": 3}, g);
  const m = xBud(g, "momo"); const R0 = U.run;
  U.run = t => { R0(t); xShow(m, sh ? 330 : 175, sh ? bed + 60 : 1105, sh ? 560 : 400, "surprised", t, {shadow: 0}); };
})();
