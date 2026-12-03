// p5e10art.js: P5 EP10 Explained "Condensation: Water Vapour, Cooler Surface | Where Do the Drops on a Cold Can Come From? | P5 EP10"
// (3 Dec 2026): the code art of the episode (no new paintings). Loaded after p5e09art.js; it reuses P4 EP19's wiggly heat lines
// (heatLine19 / heatIn19), P4 EP20's ice cube (iceCube20), P4 EP22's cold-water gradient (e22Cold), the canteen's ceiling fan (ceilingFan)
// and EP9's tripod-free bench pieces. Every prop and place is code art; the buddies are the teacher's plain paintings (noitems.js). Every
// name ends in 510 (EP5's lesson: a new name can clash with an older art file).
//   kopiWorld510      a kopitiam (world = screen units at zoom 1): cream upper wall, green-and-white tiles, two ceiling fans turning, a drinks
//                     stall (awning, DRINKS board: KOPI · TEH · ICE WATER, no brand), round marble tables and stools behind, a wall clock
//   kopiBG510         the kopitiam through a camera (world point wp at screen point sp, zoom z, blur)
//   marble510         the marble table top seen from a little above, filling the frame from y ty down (the buddies stand on it)
//   napkin510         a paper napkin lying flat (origin its middle; 260 wide)
//   bottle510         a steel water bottle (origin its foot's middle; 120 wide, 380 tall); o.drops 0..1 droplets beading on it (colourless),
//                     o.tag the FROM THE FRIDGE tag, o.frost a cold sheen, o.q a "?" on it
//   can510            a sealed cold drink can, no brand (origin its foot's middle; 120 wide, 220 tall); o.drops 0..1; o.ring the sealed
//                     ring-pull lit
//   drop510           one colourless water droplet (a clear bead with a white highlight)
//   coverBeaker510    AB 2.3: a beaker of ice cubes and BLUE coloured water with a glass cover on top (origin its foot's middle; 300 wide,
//                     340 tall); o.d 0..1: colourless droplets form on the OUTER wall (24) and under the cover's rim (14); none come through
//   magnifier510      a magnifying glass (an object; nobody holds it): lens radius r, its view drawn by the shot inside lensClip510
//   vapourZone510     the soft dashed outline of the air that holds water vapour (no dots, no wisps: water vapour is never drawn)
//   canWall510        the ride: the huge cold can's side filling the right of the frame (frost, droplets appearing one by one)
//   carpet510         the ride: Momo's paper napkin as a flying carpet on the warm air (origin its top's middle)
//   lidBeaker510      side by side: a beaker of the same hot water with a lid (o.cold: a cold lid with ice on it); droplets under the lid
//   soupBowl510       a kopitiam bowl of hot soup (origin its foot's middle): the clear gap just above it, the white mist higher up
//   cardPic510        the three card pictures (1 ONLY ON THE COLD BOTTLE, 2 ON BOTH BOTTLES, 3 ONLY ON THE BOTTLE FROM THE TABLE) and 0
//                     the lock-in ring's picture (the two bottles, a "?" on each)
//   easelP510         Pip's MY NOTES easel, THREE statements (teacher, 1 Dec): 1 the mistake "The droplets on the cold beaker leaked out
//                     through the glass." (o.strike: red through "leaked out through the glass."; o.fix: the green rewrite "came from water
//                     vapour in the air."), 2 "Water vapour in the air cannot be seen." and 3 "Condensation is a change in state from gas
//                     to liquid." (correct); a doodle by each line (line 1's arrows cross-fade from OUT through the glass to IN from the air)
// THE SCIENCE IN THE PICTURES: water vapour is never drawn (a dashed outline of the air, labelled; a clear gap above the hot soup); the
// droplets are colourless even when the water inside is blue, on the OUTSIDE of the cold beaker and under its cover, none through the glass;
// wiggly heat arrows go from the water vapour INTO the cooler surface; droplets only on a surface cooler than the air (the cold bottle, the
// cold can; never the bottle at room temperature); a colder lid collects more droplets (about 8 vs about 30); the mist is tiny water droplets.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e510Steel", [[0, "#8E9AA8"], [.18, "#E9EEF3"], [.42, "#B9C3CD"], [.75, "#D9E0E7"], [1, "#7E8A98"]], 1, 0)
  + lg("e510Can", [[0, "#6E7FA0"], [.2, "#D5DEEC"], [.45, "#9AA9C4"], [.8, "#C9D3E4"], [1, "#5E6E8E"]], 1, 0)
  + lg("e510Wall", [[0, "#B9C6DA"], [.3, "#E6EEF8"], [.7, "#AFBCD2"], [1, "#8E9CB6"]], 1, 0)
  + lg("e510Blue", [[0, "#6FB8F2"], [1, "#2F76C8"]]) + lg("e510Soup", [[0, "#E9B86A"], [1, "#C98A3A"]])
  + lg("e510Hot", [[0, "#DDF0FB"], [1, "#A9D4F0"]]) + lg("e510Warm", [[0, "#FFE7CF"], [1, "#FFC69A"]]))(window.XDEFSE4C);
const INK510 = "#2B2147", FAM510 = "Atkinson Hyperlegible";
const h510 = (i, s = 1) => hash(i, s);

/* ================================================================ the kopitiam ================================================================ */
function kopiWorld510(t) { let s = `<rect width="1920" height="1080" fill="#F4E7C9"/><rect width="1920" height="70" fill="#2E6B55"/>`;
  // green-and-white wall tiles (lower wall)
  s += `<rect y="560" width="1920" height="220" fill="#FFFFFF"/>`;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 40; c++) if ((r + c) % 2) s += `<rect x="${c * 50}" y="${560 + r * 55}" width="50" height="55" fill="#BFE3CB"/>`;
  s += `<rect y="552" width="1920" height="14" fill="#2E6B55"/><rect y="780" width="1920" height="300" fill="#CFC8BC"/>`
    + [...Array(30)].map((_, i) => `<circle cx="${n2(h510(i, 3) * 1920)}" cy="${n2(800 + h510(i, 4) * 270)}" r="${n2(3 + 4 * h510(i, 5))}" fill="${["#8E8678", "#E8E2D8", "#A89F90"][i % 3]}"/>`).join("");
  // the wall clock
  s += `<circle cx="300" cy="230" r="62" fill="#fff" stroke="${INK510}" stroke-width="8"/><path d="M300 230 V185 M300 230 L${n2(300 + 34 * Math.cos(t * .5))} ${n2(230 + 34 * Math.sin(t * .5))}" stroke="${INK510}" stroke-width="7" stroke-linecap="round"/>`;
  // the drinks stall at the right: awning, board, counter
  s += `<rect x="1080" y="300" width="760" height="260" fill="#E8DCC0"/>` + [...Array(10)].map((_, i) => `<path d="M${1060 + i * 80} 230 h80 v70 q-40 26 -80 0z" fill="${i % 2 ? "#FFFFFF" : "#2F7FD0"}" stroke="${INK510}" stroke-width="3"/>`).join("")
    + `<rect x="1060" y="216" width="800" height="20" fill="#1E5FA8"/><g filter="url(#dropS)"><rect x="1210" y="330" width="500" height="170" rx="14" fill="#2B3A33" stroke="#8A5A36" stroke-width="10"/></g>`
    + T(1460, 392, "DRINKS", 46, "#FFD34D", { ls: 6 }) + T(1460, 456, "KOPI · TEH · ICE WATER", 32, "#FFFFFF", { ls: 2 })
    + `<rect x="1080" y="560" width="760" height="230" fill="#C9D2DC" stroke="#7E8A98" stroke-width="6"/><rect x="1080" y="560" width="760" height="22" fill="#E9EEF3"/>`
    + [0, 1, 2, 3].map((i) => `<path d="M${1150 + i * 170} 560 l-10 -70 h56 l-10 70z" fill="${["#F4E7C9", "#C98A3A", "#FFFFFF", "#7A4A2B"][i]}" stroke="${INK510}" stroke-width="4"/>`).join("");
  // round marble tables and stools behind (left)
  [[260, 760], [720, 770]].forEach(([x, y]) => { s += `<path d="M${x - 12} ${y} V${y + 150}" stroke="#59616B" stroke-width="18"/><ellipse cx="${x}" cy="${y + 154}" rx="70" ry="12" fill="#59616B"/><ellipse cx="${x}" cy="${y}" rx="170" ry="34" fill="#F4F4F0" stroke="#8E9AA8" stroke-width="6"/><path d="M${x - 120} ${y - 4} q60 -14 110 6 t90 -6" stroke="#B9C3CD" stroke-width="4" fill="none"/>`
    + [-150, 150].map((d) => `<path d="M${x + d - 40} ${y + 90} h80 l-10 80 h-60z" fill="#E5484D" stroke="${INK510}" stroke-width="4"/>`).join(""); });
  // two ceiling fans turning
  if (typeof ceilingFan === "function") s += ceilingFan(560, 120, t * 240) + ceilingFan(1460, 120, t * 240 + 40);
  return s; }
const kopiBG510 = (wp, z, blur = 0, sp = [960, 540], t = window._T || 0) => `<g${blur ? ` filter="url(#stB${blur})"` : ""}><g transform="translate(${n2(sp[0] - wp[0] * z)} ${n2(sp[1] - wp[1] * z)}) scale(${n2(z)})">${kopiWorld510(t)}</g></g>`;
// the marble table top (seen from a little above) from y ty down to the frame's foot: white-grey marble with grey veins, a dark wood edge
function marble510(ty) { let s = `<path d="M-20 ${ty} H1940 V1100 H-20Z" fill="#F2F1EC"/>`;
  for (let i = 0; i < 9; i++) { const x = -100 + i * 260 + 80 * h510(i, 11), y = ty + 30 + 160 * h510(i, 12);
    s += `<path d="M${n2(x)} ${n2(y)} q${n2(80 + 60 * h510(i, 13))} ${n2(30 - 60 * h510(i, 14))} ${n2(170 + 50 * h510(i, 15))} ${n2(10 + 30 * h510(i, 16))} t${n2(160)} ${n2(-20 + 40 * h510(i, 17))}" stroke="#C3C6CC" stroke-width="${n2(3 + 3 * h510(i, 18))}" fill="none" stroke-linecap="round" opacity=".8"/>`; }
  return s + `<rect x="-20" y="${ty - 10}" width="1960" height="16" fill="#7A4A2B"/><path d="M-20 ${ty + 6} H1940" stroke="#FFFFFF" stroke-width="4" opacity=".7"/>`; }

/* ================================================================ props ================================================================ */
// a paper napkin lying flat on the table (origin its middle; 260 wide); o.wet a damp patch (drips landed on it)
const napkin510 = (o = {}) => `<path d="M-130 0 L-40 -40 L130 -36 L60 8Z" fill="#FFFFFF" stroke="#B9C3CD" stroke-width="4" stroke-linejoin="round"/><path d="M-90 -4 L-30 -30 M-20 -2 L44 -28" stroke="#E3E8EE" stroke-width="3"/><path d="M60 8 L130 -36 L112 -6Z" fill="#E9EEF3" stroke="#B9C3CD" stroke-width="3" stroke-linejoin="round"/>`
  + (o.wet ? `<ellipse cx="0" cy="-14" rx="${n2(40 * o.wet)}" ry="${n2(12 * o.wet)}" fill="#C9D6E2" opacity=".8"/>` : "");
// one colourless droplet (centre x, y; radius r): clear, a thin grey-blue rim, a white highlight; o.op
const drop510 = (x, y, r, op = 1) => op <= .02 ? "" : `<g opacity="${n2(op)}"><ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(r * .82)}" ry="${n2(r)}" fill="#CFE8F8" fill-opacity=".85" stroke="#5E8DB0" stroke-width="${n2(Math.max(1.5, r * .14))}"/><path d="M${n2(x - r * .55)} ${n2(y + r * .35)} Q${n2(x)} ${n2(y + r * .95)} ${n2(x + r * .55)} ${n2(y + r * .35)}" fill="none" stroke="#FFFFFF" stroke-width="${n2(Math.max(1, r * .12))}" stroke-linecap="round" opacity=".8"/><ellipse cx="${n2(x - r * .3)}" cy="${n2(y - r * .35)}" rx="${n2(r * .22)}" ry="${n2(r * .3)}" fill="#FFFFFF"/></g>`;
// n droplet spots spread over a w x h patch (x0, y0 its top-left), the i-th appearing at u = i / n (o.d 0..1); seed
const dropField510 = (x0, y0, w, h, n, d, seed = 1, r = 9) => { let s = ""; for (let i = 0; i < n; i++) { const a = clamp(d * n - i); if (a <= 0) continue;
  s += drop510(x0 + w * h510(i, seed), y0 + h * h510(i, seed + 1), r * (.75 + .5 * h510(i, seed + 2)) * (.6 + .4 * a), a); } return s; };
// a steel water bottle (origin its foot's middle; 120 wide, 380 tall)
function bottle510(t, o = {}) { const d = clamp(o.drops || 0);
  let s = `<ellipse cx="0" cy="2" rx="70" ry="12" fill="${INK510}" opacity=".18"/><path d="M-60 -300 Q-60 -330 -40 -336 H40 Q60 -330 60 -300 V-12 Q60 0 48 0 H-48 Q-60 0 -60 -12Z" fill="url(#e510Steel)" stroke="${INK510}" stroke-width="6"/>`
    + `<rect x="-46" y="-392" width="92" height="64" rx="16" fill="#3E4450" stroke="${INK510}" stroke-width="6"/><rect x="-30" y="-410" width="60" height="22" rx="8" fill="#59616B" stroke="${INK510}" stroke-width="5"/><path d="M-38 -296 V-40" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity=".55"/>`;
  if (o.frost) s += `<path d="M-60 -300 Q-60 -330 -40 -336 H40 Q60 -330 60 -300 V-12 Q60 0 48 0 H-48 Q-60 0 -60 -12Z" fill="#DDF0FF" opacity="${n2(.35 * o.frost)}"/>`;
  if (d > 0) s += dropField510(-50, -320, 100, 300, 22, d, 21, 8);
  if (o.tag) s += `<path d="M30 -380 Q80 -360 92 -300" stroke="${INK510}" stroke-width="3" fill="none"/>` + TF(110, -250, 1, `<g transform="rotate(${n2(6 + 3 * Math.sin(t * 1.6))})"><g filter="url(#dropS)"><rect x="-70" y="-50" width="150" height="100" rx="14" fill="#FFF6C8" stroke="${INK510}" stroke-width="5"/></g><path d="M-48 -18 l20 20 M-28 -18 l-20 20 M-38 -24 v28" stroke="#2F7FD0" stroke-width="5" stroke-linecap="round"/>`
    + T(18, -12, "FROM", 22, INK510) + T(18, 14, "THE", 22, INK510) + T(5, 40, "FRIDGE", 24, "#2F7FD0") + `</g>`);
  if (o.q) s += TF(0, -470, 1, `<g filter="url(#dropS)"><circle r="46" fill="#FFD34D" stroke="${INK510}" stroke-width="6"/></g>` + T(0, 24, "?", 70, INK510));
  return s; }
// a sealed cold drink can, no brand (origin its foot's middle; 120 wide, 220 tall)
function can510(t, o = {}) { const d = clamp(o.drops || 0);
  let s = `<ellipse cx="0" cy="2" rx="70" ry="12" fill="${INK510}" opacity=".18"/><path d="M-60 -196 Q-60 -210 -50 -214 H50 Q60 -210 60 -196 V-14 Q60 0 46 0 H-46 Q-60 0 -60 -14Z" fill="url(#e510Can)" stroke="${INK510}" stroke-width="6"/>`
    + `<path d="M-60 -120 Q-10 -86 60 -112 V-82 Q-10 -56 -60 -90Z" fill="#1FA2B4"/><path d="M-60 -100 Q-10 -70 60 -96" stroke="#FFFFFF" stroke-width="5" fill="none"/>`
    + `<ellipse cx="0" cy="-214" rx="50" ry="10" fill="#C9D2DC" stroke="${INK510}" stroke-width="5"/><path d="M-12 -218 h26 a8 6 0 0 1 0 12 h-26z" fill="#E9EEF3" stroke="${INK510}" stroke-width="3"/><path d="M-40 -190 V-30" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity=".55"/>`;
  if (o.ring) s += `<ellipse cx="0" cy="-214" rx="62" ry="22" fill="none" stroke="${TRACE_RED}" stroke-width="7" opacity="${n2(o.ring)}"/>`;
  if (d > 0) s += dropField510(-52, -196, 104, 186, 20, d, 31, 8);
  return s; }

/* ================================================================ AB 2.3: a cold, covered beaker ================================================================ */
const CB510 = { w: 300, h: 340, wl: -250, cov: 190 };   // the cover overhangs the rim (190 = half its width)
function coverBeaker510(t, o = {}) { const w = CB510.w / 2, H = CB510.h, d = clamp(o.d || 0), id = e18id("cb510"), wob = 2 * Math.sin(t * 2.2);
  const glass = `M${-w} ${-H} V-18 Q${-w} 0 ${-w + 18} 0 H${w - 18} Q${w} 0 ${w} -18 V${-H}`;
  let s = `<ellipse cx="0" cy="4" rx="${w + 40}" ry="14" fill="${INK510}" opacity=".18"/><path d="${glass}Z" fill="#EAF6FD" opacity=".5"/>`
    + `<clipPath id="${id}"><path d="${glass}Z"/></clipPath><g clip-path="url(#${id})"><rect x="${-w - 10}" y="${n2(CB510.wl + wob)}" width="${CB510.w + 20}" height="${-CB510.wl + 10}" fill="url(#e510Blue)" opacity=".85"/>`
    + `<path d="M${-w - 10} ${n2(CB510.wl + wob)} Q0 ${n2(CB510.wl + wob + 8)} ${w + 10} ${n2(CB510.wl + wob)}" stroke="#DDF0FF" stroke-width="5" fill="none"/>`
    + [[-80, 8, 70], [-6, -10, 64], [66, 12, 58]].map(([x, r, z], i) => `<g transform="translate(${x} ${n2(CB510.wl + 4 + 3 * Math.sin(t * 1.5 + i))}) rotate(${r})">${iceCube20(t, z, {})}</g>`).join("") + `</g>`
    + `<path d="${glass}" fill="none" stroke="#5E95B8" stroke-width="8" stroke-linejoin="round"/><path d="M${-w + 22} ${-H + 40} V-40" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity=".55"/>`
    + `<path d="M${-w + 30} -60 h30 M${-w + 30} -120 h20 M${-w + 30} -180 h30" stroke="#5E95B8" stroke-width="4"/>`;
  // the glass cover on top (wider than the rim)
  s += `<rect x="${-CB510.cov}" y="${-H - 16}" width="${CB510.cov * 2}" height="16" rx="6" fill="#D6ECF8" fill-opacity=".8" stroke="#5E95B8" stroke-width="5"/>`;
  // the droplets: 24 on the outer wall (left and right halves of the face), 14 under the cover's overhang; none inside the water
  if (d > 0) s += dropField510(-w + 6, -H + 30, w * 2 - 12, H - 60, 24, d, 41, 10)
    + [...Array(14)].map((_, i) => { const a = clamp(d * 14 - i); const side = i % 2 ? 1 : -1, x = side * (w + 10 + (CB510.cov - w - 22) * h510(i, 47)); return drop510(x, -H + 4 + 4 * h510(i, 48), 8 * (.6 + .4 * a), a); }).join("");
  return s; }
// a magnifying glass (an object; nobody holds it): lens centre (0, 0), radius r; the lens view is drawn by the shot (lensClip510)
const magnifier510 = (r = 120) => `<path d="M${n2(r * .68)} ${n2(r * .68)} L${n2(r * 1.7)} ${n2(r * 1.7)}" stroke="#5A3A1E" stroke-width="${n2(r * .26)}" stroke-linecap="round"/><path d="M${n2(r * .68)} ${n2(r * .68)} L${n2(r * .9)} ${n2(r * .9)}" stroke="#59616B" stroke-width="${n2(r * .3)}" stroke-linecap="round"/>`
  + `<circle r="${r}" fill="none" stroke="${INK510}" stroke-width="${n2(r * .16)}"/><circle r="${r}" fill="none" stroke="#C9D2DC" stroke-width="${n2(r * .09)}"/><path d="M${n2(-r * .55)} ${n2(-r * .35)} A${n2(r * .7)} ${n2(r * .7)} 0 0 1 ${n2(-r * .2)} ${n2(-r * .62)}" stroke="#FFFFFF" stroke-width="${n2(r * .07)}" fill="none" stroke-linecap="round" opacity=".8"/>`;
const lensClip510 = (cx, cy, r, inner) => { const id = e18id("ln510"); return `<clipPath id="${id}"><circle cx="${n2(cx)}" cy="${n2(cy)}" r="${n2(r)}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`; };
// the air that holds water vapour: a soft DASHED outline only (water vapour is never drawn: no dots, no wisps); d a path, u how much is drawn
const vapourZone510 = (t, d, o = {}) => { const u = clamp(o.u === undefined ? 1 : o.u); if (u <= .02) return "";
  return `<path d="${d}" fill="${o.fill || "#FFFFFF"}" fill-opacity="${n2((o.fo === undefined ? .1 : o.fo) * u)}" stroke="${o.col || "#FFFFFF"}" stroke-width="${o.w || 8}" stroke-dasharray="26 18" stroke-dashoffset="${n2(-t * 18)}" stroke-linecap="round" opacity="${n2(u * (o.op || .9))}"/>`; };

/* ================================================================ the ride: the huge cold can ================================================================ */
// the can's side filling the frame right of x xw (screen units): steel blue, frost streaks; o.drops [[x, y, r, tAppear], ...]; o.top (the rim
// at the frame's top) ; the wall's face is a gentle curve
function canWall510(t, xw, o = {}) { let s = `<path d="M${xw} -20 Q${xw - 50} 540 ${xw} 1100 H1960 V-20Z" fill="url(#e510Wall)" stroke="${INK510}" stroke-width="8"/>`
    + `<path d="M${xw + 70} 0 Q${xw + 30} 540 ${xw + 70} 1080" stroke="#FFFFFF" stroke-width="22" fill="none" opacity=".45"/>`
    + [...Array(7)].map((_, i) => `<path d="M${n2(xw + 120 + 70 * h510(i, 51))} ${n2(80 + i * 140)} l${n2(30 + 40 * h510(i, 52))} ${n2(-14)}" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity=".7"/>`).join("");
  if (o.band) s += `<path d="M${xw - 20} ${o.band} Q${xw + 300} ${o.band + 60} 1960 ${o.band + 20} V${o.band + 170} Q${xw + 300} ${o.band + 210} ${xw - 20} ${o.band + 150}Z" fill="#1FA2B4" opacity=".85"/>`;
  (o.drops || []).forEach(([x, y, r, ta]) => { if (t < ta) return; const a = eo(clamp((t - ta) / .25)); s += drop510(x, y, r * (.4 + .6 * a), a); });
  return s; }
// Momo's paper napkin as a flying carpet (origin its top's middle; 760 wide at k 1): a white sheet with soft flapping edges and a folded corner
function carpet510(t, k = 1) { const f = (i) => 10 * Math.sin(t * 3.2 + i), W = 380;
  return TF(0, 0, k, `<ellipse cx="0" cy="70" rx="${W * .9}" ry="20" fill="#FFFFFF" opacity=".25"/><path d="M${-W} ${n2(f(0))} Q${-W / 2} ${n2(-14 + f(1))} 0 ${n2(f(2))} Q${W / 2} ${n2(14 + f(3))} ${W} ${n2(f(4))} L${W - 30} ${n2(40 + f(4))} Q0 ${n2(52 + f(2))} ${-W + 30} ${n2(40 + f(0))}Z" fill="#FFFFFF" stroke="#9AA6B4" stroke-width="6" stroke-linejoin="round"/>`
    + `<path d="M${-W + 60} ${n2(18 + f(0) * .6)} Q0 ${n2(30 + f(2) * .5)} ${W - 60} ${n2(18 + f(4) * .6)}" stroke="#E3E8EE" stroke-width="5" fill="none"/>`); }

/* ================================================================ side by side ================================================================ */
// a beaker of the same hot water with a lid (origin its foot's middle; 260 wide, 300 tall); o.cold: a cold metal lid with ice cubes on it (a
// frosty blue), else a warm lid; o.n droplets hanging under the lid (o.d 0..1 how many have formed); the water vapour above the water is never
// drawn
function lidBeaker510(t, o = {}) { const w = 130, H = 300, id = e18id("lb510"), n = o.n || 0, d = clamp(o.d === undefined ? 1 : o.d), wob = 2 * Math.sin(t * 2.6 + (o.cold ? 1 : 0));
  const glass = `M${-w} ${-H} V-16 Q${-w} 0 ${-w + 16} 0 H${w - 16} Q${w} 0 ${w} -16 V${-H}`;
  let s = `<ellipse cx="0" cy="4" rx="${w + 40}" ry="12" fill="${INK510}" opacity=".18"/><path d="${glass}Z" fill="#EAF6FD" opacity=".5"/><clipPath id="${id}"><path d="${glass}Z"/></clipPath>`
    + `<g clip-path="url(#${id})"><rect x="${-w - 10}" y="${n2(-170 + wob)}" width="${2 * w + 20}" height="190" fill="url(#e510Hot)" opacity=".9"/><path d="M${-w - 10} ${n2(-170 + wob)} Q0 ${n2(-162 + wob)} ${w + 10} ${n2(-170 + wob)}" stroke="#FFFFFF" stroke-width="5" fill="none"/></g>`
    + `<path d="${glass}" fill="none" stroke="#5E95B8" stroke-width="7" stroke-linejoin="round"/><path d="M${-w + 18} ${-H + 30} V-30" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" opacity=".5"/>`;
  // the lid
  s += o.cold ? `<rect x="${-w - 24}" y="${-H - 18}" width="${2 * w + 48}" height="20" rx="8" fill="#BFE0F6" stroke="#2F6FA8" stroke-width="6"/>` + [[-60, 5, 52], [0, -6, 58], [62, 8, 48]].map(([x, r, z]) => `<g transform="translate(${x} ${-H - 18 - z * .45}) rotate(${r})">${iceCube20(t, z, {})}</g>`).join("")
    + [-90, 90].map((x) => `<path d="M${x - 10} ${-H - 34} l10 -14 l10 14" stroke="#FFFFFF" stroke-width="4" fill="none"/>`).join("")
    : `<rect x="${-w - 24}" y="${-H - 18}" width="${2 * w + 48}" height="20" rx="8" fill="#F2C9A0" stroke="#B0561E" stroke-width="6"/><path d="M-16 ${-H - 18} v-20 h32 v20" fill="#D9925A" stroke="#B0561E" stroke-width="5"/>`;
  // the droplets under the lid (inside the beaker, on the lid's underside), colourless
  for (let i = 0; i < n; i++) { const a = clamp(d * n - i); if (a <= 0) continue; const x = -w + 14 + (2 * w - 28) * ((i + .5) / n) + 4 * (h510(i, 61) - .5), r = 9 + 3 * h510(i, 62);
    s += drop510(x, -H + 2 + r * .9 + (n > 12 ? (i % 2) * 14 : 0), r * (.6 + .4 * a), a); }
  return s; }
// a kopitiam bowl of hot soup (origin its foot's middle; 440 wide): the soup surface at y -150; o.mist 0..1 the white mist (tiny water
// droplets) drawn from 240 px above the soup and higher; just above the soup a clear gap (the water vapour cannot be seen: nothing drawn)
function soupBowl510(t, o = {}) { const mist = clamp(o.mist === undefined ? 1 : o.mist); let s = "";
  if (mist > .02) for (let i = 0; i < 10; i++) { const p = (t * .16 + h510(i, 71)) % 1, x = (h510(i, 72) - .5) * 360 + 50 * Math.sin(t * .7 + i), y = -400 - p * 300, r = 60 + 50 * p;
    s += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(r * 1.4)}" ry="${n2(r)}" fill="#FFFFFF" opacity="${n2(mist * .78 * Math.sin(p * Math.PI))}"/>`; }
  return s + `<ellipse cx="0" cy="4" rx="200" ry="16" fill="${INK510}" opacity=".18"/><path d="M-220 -150 Q-210 -10 -90 -4 H90 Q210 -10 220 -150Z" fill="#FFFFFF" stroke="${INK510}" stroke-width="7"/>`
    + `<path d="M-212 -118 Q0 -96 212 -118" stroke="#2F7FD0" stroke-width="8" fill="none"/>` + [-150, -50, 50, 150].map((x) => `<circle cx="${x}" cy="-70" r="12" fill="none" stroke="#2F7FD0" stroke-width="5"/>`).join("")
    + `<rect x="-60" y="-6" width="120" height="14" rx="6" fill="#E9EEF3" stroke="${INK510}" stroke-width="4"/>`
    + `<ellipse cx="0" cy="-150" rx="220" ry="34" fill="url(#e510Soup)" stroke="${INK510}" stroke-width="7"/><ellipse cx="-80" cy="-154" rx="30" ry="9" fill="#5FA83A"/><ellipse cx="60" cy="-146" rx="26" ry="8" fill="#FFFFFF" opacity=".85"/><ellipse cx="120" cy="-158" rx="20" ry="7" fill="#E07A3A"/>`; }

/* ================================================================ the cards ================================================================ */
// the three card pictures (inside the card's 440 x 320 window, origin its middle): the two bottles, the fridge one (tag) at the left;
// droplets: 1 on the cold bottle only, 2 on both, 3 on the bottle from the table only; 0: a "?" on each (the lock-in ring)
function cardPic510(t, n) { const bgc = ["#E6F1FB", "#DDEFFF", "#FFE8D2", "#E2F5E6"][n], dl = [0, 1, 1, 0][n], dr = [0, 0, 1, 1][n];
  let s = `<rect x="-230" y="-230" width="460" height="460" fill="${bgc}"/><rect x="-230" y="120" width="460" height="110" fill="#E9E4DA"/>`
    + TF(-90, 150, .62, bottle510(t, { drops: dl, frost: 1, tag: 1 })) + TF(100, 150, .62, bottle510(t, { drops: dr }));
  if (n === 0) s += TF(-90, -40, .7, `<circle r="40" fill="#FFD34D" stroke="${INK510}" stroke-width="6"/>` + T(0, 22, "?", 60, INK510)) + TF(100, -40, .7, `<circle r="40" fill="#FFD34D" stroke="${INK510}" stroke-width="6"/>` + T(0, 22, "?", 60, INK510));
  return s; }

/* ================================================================ Pip's MY NOTES easel ================================================================ */
// THREE statements (teacher, 1 Dec), the wrong one on LINE 1 this time: 1 "The droplets on the cold beaker leaked out through the glass."
// (o.strike: red through "leaked out through the glass."; o.fix: the green "came from water vapour in the air." written under it), 2 "Water
// vapour in the air cannot be seen." (correct), 3 "Condensation is a change in state from gas to liquid." (correct); o.lit = [l1, l2, l3];
// a doodle by each line: 1 a small beaker of blue water with clear drops on it, its little arrows cross-fading from OUT through the glass
// (the wrong idea) to IN from a dashed outline of the air (after the fix); 2 a dashed outline with a "?"; 3 a droplet with GAS -> LIQUID
const NTS510 = 44, NX510 = -650;
function easelP510(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK510, z = NTS510) => `<text x="${n2(x)}" y="${y}" font-family="${FAM510}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#4FA23A"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  const g = fx > .02 ? 66 : 0;   // the green rewrite's extra row
  // line 1 (the mistake), two rows
  const a1 = "The droplets on the cold beaker", b1 = "leaked out through the glass.";
  s += band(0, -826, 150 + g) + num(1, -776) + row(NX510, -760, a1) + row(NX510, -702, b1, st > .5 ? "#8E86A8" : INK510);
  if (st > .02) s += `<path d="M${NX510 - 6} -717 H${n2(NX510 - 6 + (tw(b1, NTS510, 700, FAM510) + 12) * st)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`;
  if (fx > .02) { const f1 = "came from water vapour in the air.", w1 = tw(f1, 42, 700, FAM510), cid = e18id("pfx510");
    s += `<clipPath id="${cid}"><rect x="${NX510 - 40}" y="-684" width="${n2(clamp(fx * 1.2) * (w1 + 80))}" height="66"/></clipPath>`
      + `<g clip-path="url(#${cid})"><path d="M${NX510 + 4} -668 l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX510 + 40}" y="-636" font-family="${FAM510}" font-weight="700" font-size="42" fill="#1F8A4C">${esc(f1)}</text></g>`; }
  const y2 = -654 + g;
  s += `<path d="M-720 ${y2 - 16} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 6, 96) + num(2, y2 + 42) + row(NX510, y2 + 58, "Water vapour in the air cannot be seen.");
  const y3 = y2 + 106;
  s += `<path d="M-720 ${y3 - 16} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 6, 150) + num(3, y3 + 42) + row(NX510, y3 + 58, "Condensation is a change in state") + row(NX510, y3 + 116, "from gas to liquid.");
  // the doodles (right column)
  const sw = clamp((fx - .3) / .5), bx = 590, by = -700;
  s += `<rect x="${bx - 46}" y="${by - 40}" width="92" height="110" rx="10" fill="#EAF6FD" stroke="#5E95B8" stroke-width="5"/><rect x="${bx - 41}" y="${by + 2}" width="82" height="64" rx="6" fill="url(#e510Blue)"/>`
    + [[-56, -10], [52, 6], [-54, 34], [54, 40]].map(([x, y]) => drop510(bx + x, by + y, 9)).join("")
    + OP(1 - sw, [[-1, -10], [1, 22]].map(([sx, y]) => heatLine19(t, bx + sx * 30, by + y, bx + sx * 104, by + y, { w: 5, amp: 4, wl: 18, col: "#2F7FD0" })).join(""))
    + OP(sw, vapourZone510(t, `M${bx - 150} ${by - 70} H${bx + 150} V${by + 100} H${bx - 150}Z`, { col: "#5E95B8", w: 4, fo: 0 }) + [[-1, -10], [1, 22]].map(([sx, y]) => heatLine19(t, bx + sx * 140, by + y, bx + sx * 62, by + y, { w: 5, amp: 4, wl: 18, col: "#2F7FD0" })).join(""));
  s += vapourZone510(t, `M${bx - 90} ${y2 + 10} Q${bx} ${y2 - 20} ${bx + 90} ${y2 + 10} Q${bx + 110} ${y2 + 60} ${bx + 60} ${y2 + 84} Q${bx} ${y2 + 100} ${bx - 70} ${y2 + 80} Q${bx - 110} ${y2 + 50} ${bx - 90} ${y2 + 10}Z`, { col: "#5E95B8", w: 4, fo: 0 }) + T(bx, y2 + 66, "?", 56, "#5E95B8");
  s += drop510(bx - 50, y3 + 50, 22) + T(bx + 40, y3 + 40, "GAS", 24, "#5E95B8") + `<path d="M${bx + 20} ${y3 + 52} v26 m-8 -10 l8 10 l8 -10" stroke="${INK510}" stroke-width="4" fill="none"/>` + T(bx + 40, y3 + 110, "LIQUID", 24, "#1F7A3A");
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK510}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${560 + g}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#FFE9C2"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#B0561E", { a: "start", ls: 5 }) + s; }
