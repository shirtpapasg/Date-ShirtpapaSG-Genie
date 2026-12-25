// ep4art.js: P4 EP4 Explained "Why Do Plant Parts Look So Different?" (29 Nov 2026): the code art of the episode (no new paintings; the
// cactus is a plain plant: no face, no voice). Loaded after ep3art.js (it uses INK3, tapeX, hibLeaf, canV3, streamV3, glitchV3).
//   cactusE4: the round, ribbed cactus in its pot (the Help Desk's cactus), spine clusters on the ribs, optional taped plastic leaves
//   cactusCol: a different, tall cactus (for the cut-away) and cactusSlice: its cut face (green skin, pale juicy flesh)
//   calendarE4, goatE4, the garden (rainTrunk, mintPot, peaPole, sweetPotatoBox, sweetPotatoRoot, carrotE4), the ride sets
const INK4 = "#2B2147";
window.XDEFSE4C = () => `<radialGradient id="cxBody" cx=".38" cy=".34" r=".75"><stop offset="0" stop-color="#7FCB5A"/><stop offset=".55" stop-color="#4FA23A"/><stop offset="1" stop-color="#2D6E27"/></radialGradient>`
  + `<radialGradient id="cxGlow" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#C9FF8A" stop-opacity=".9"/><stop offset="1" stop-color="#7BE04A" stop-opacity="0"/></radialGradient>`
  + `<linearGradient id="cxPot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C8603A"/><stop offset=".45" stop-color="#E5835A"/><stop offset="1" stop-color="#B4532F"/></linearGradient>`
  + `<radialGradient id="cxFlesh" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#F6FBE2"/><stop offset=".7" stop-color="#E3F2BE"/><stop offset="1" stop-color="#CFE8A0"/></radialGradient>`
  + `<linearGradient id="barkG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5E3A20"/><stop offset=".35" stop-color="#8A5A34"/><stop offset=".7" stop-color="#7A4C2A"/><stop offset="1" stop-color="#4E301A"/></linearGradient>`
  + `<linearGradient id="soilG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A5132"/><stop offset="1" stop-color="#4E321F"/></linearGradient>`
  + `<linearGradient id="spG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B0466A"/><stop offset="1" stop-color="#7E2A4C"/></linearGradient>`
  + `<linearGradient id="crG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F08A2C"/><stop offset=".5" stop-color="#FFA544"/><stop offset="1" stop-color="#D8701E"/></linearGradient>`
  + `<filter id="b14" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter>`;

/* ---------------------------------------------------------------- the cactus ---------------------------------------------------------------- */
// geometry (local units; origin = the pot's base centre): the body an ellipse centred (0, CY) with radii RX, RY; 8 ribs (meridians)
const CXG = { CY: -330, RX: 178, RY: 188, potTop: -150 };
const ribX = (f, y) => { const v = (y - CXG.CY) / CXG.RY; return f * CXG.RX * Math.sqrt(Math.max(0, 1 - v * v)); };
const RIBS = [-.9, -.64, -.36, -.1, .16, .42, .68, .9];
const ribPath = (f) => { let d = ""; for (let i = 0; i <= 24; i++) { const y = CXG.CY - CXG.RY * .97 + i * (CXG.RY * 1.85 / 24); d += (i ? " L" : "M") + n2(ribX(f, y)) + " " + n2(y); } return d; };
// the cactus body's outline (for the red trace of the GREEN STEM): the visible ellipse down to the pot rim
const CX_OUTLINE = (() => { const y0 = CXG.potTop - 6, a0 = Math.asin((y0 - CXG.CY) / CXG.RY), tStart = Math.PI - a0, tEnd = 2 * Math.PI + a0, n = 72; let d = "";
  for (let i = 0; i <= n; i++) { const th = tStart + (tEnd - tStart) * i / n; d += (i ? " L" : "M") + n2(CXG.RX * Math.cos(th)) + " " + n2(CXG.CY + CXG.RY * Math.sin(th)); } return d; })();
// the spine clusters (areoles) on the ribs: [x, y, angle out]
const AREOLES = (() => { const A = []; RIBS.forEach((f, i) => { for (let j = 0; j < 5; j++) { const y = CXG.CY - CXG.RY * .8 + j * CXG.RY * .36 + (i % 2) * CXG.RY * .18; if (y > CXG.potTop - 18) continue;
  const x = ribX(f, y); A.push([x, y, Math.atan2(y - CXG.CY, x / CXG.RX * CXG.RY) * 180 / Math.PI]); } }); return A; })();
// one spine cluster: a small woolly pad and 6 thin spines fanning out (the spine-like leaves); hi = a yellow glow (lit)
const spineCluster = (x, y, ang, k = 1, hi = 0) => { let s = hi > 0 ? `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(24 * k)}" fill="#FFE97A" opacity="${n2(.32 * hi)}"/>` : "";
  s += `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(ang)}) scale(${n2(k)})">`;
  for (const a of [-62, -36, -12, 12, 36, 62]) { const L = Math.abs(a) > 50 ? 26 : 34; s += `<path d="M0 0 L${n2(L * Math.cos(a * Math.PI / 180))} ${n2(L * Math.sin(a * Math.PI / 180))}" stroke="#4A3A18" stroke-width="5.5" stroke-linecap="round"/><path d="M0 0 L${n2(L * Math.cos(a * Math.PI / 180))} ${n2(L * Math.sin(a * Math.PI / 180))}" stroke="#FFF3CC" stroke-width="2.8" stroke-linecap="round"/>`; }
  return s + `<circle r="7.5" fill="#F4EBD6" stroke="#8C7A55" stroke-width="2"/></g>`; };
// a shiny plastic leaf (bright, glossy, a stiff fake stalk) with sticky tape across it; local origin = its base
const plasticLeaf = (col = "#5BEA5B") => `<path d="M0 0 Q30 -62 116 -30 Q70 22 0 0Z" fill="${col}" stroke="${INK4}" stroke-width="5" stroke-linejoin="round"/><path d="M4 -2 L110 -29" stroke="#2E9C3A" stroke-width="3"/>`
  + `<path d="M22 -26 Q56 -48 92 -36" stroke="#fff" stroke-width="7" fill="none" opacity=".75" stroke-linecap="round"/><path d="M0 0 L-22 8" stroke="#3AC24A" stroke-width="7" stroke-linecap="round"/>` + tapeX(10, -6, .55, 64);
const PLASTIC = [[-110, -420, -150, "#5BEA5B"], [122, -350, -20, "#7CF06A"], [-20, -520, -95, "#45D86A"]];   // x, y, rotation (on the body)
// the round cactus in its pot. o: leaves (true, or [peel0, peel1, peel2] 0..1 each), spineHi 0..1, stemHi 0..1, tapeNew (a new strip, 0..1)
function cactusE4(t, o = {}) { let s = `<ellipse cx="0" cy="6" rx="170" ry="20" fill="${INK4}" opacity=".18"/>`;
  s += `<path d="M-150 -150 L150 -150 L118 0 L-118 0Z" fill="url(#cxPot)" stroke="${INK4}" stroke-width="7" stroke-linejoin="round"/>`;
  if (o.soil) s += `<ellipse cx="0" cy="-168" rx="150" ry="20" fill="#6B4528" stroke="${INK4}" stroke-width="5"/>`;   // the soil at the rim (seen round the body)
  s += `<ellipse cx="0" cy="${CXG.CY}" rx="${CXG.RX}" ry="${CXG.RY}" fill="url(#cxBody)" stroke="${INK4}" stroke-width="7"/>`;
  s += RIBS.map((f) => `<path d="${ribPath(f)}" stroke="#2E6E26" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/><path d="${ribPath(f)}" transform="translate(-7 0)" stroke="#9BDB6E" stroke-width="3" fill="none" opacity=".45"/>`).join("");
  if (o.stemHi) s += `<ellipse cx="0" cy="${CXG.CY}" rx="${CXG.RX}" ry="${CXG.RY}" fill="url(#cxGlow)" opacity="${n2(o.stemHi)}"/>`;
  s += `<ellipse cx="0" cy="${CXG.CY - CXG.RY + 16}" rx="40" ry="14" fill="#E9E0C4" stroke="#9C8B62" stroke-width="3"/>`;   // the woolly crown on top
  s += AREOLES.map(([x, y, a]) => spineCluster(x, y, a, 1, o.spineHi || 0)).join("");
  s += `<rect x="-166" y="-172" width="332" height="34" rx="12" fill="#EE9268" stroke="${INK4}" stroke-width="7"/>`;   // the rim, over the body's base
  if (o.soil) s += [-1, 1].map((sg) => `<path d="M${sg * 100} -170 Q${sg * 128} -186 ${sg * 152} -170Z" fill="#6B4528" stroke="${INK4}" stroke-width="4"/>`).join("");   // soil showing between the body and the rim
  if (o.leaves) { const pe = Array.isArray(o.leaves) ? o.leaves : [0, 0, 0];
    PLASTIC.forEach(([x, y, r, c], i) => { const u = pe[i] || 0; if (u >= 1) return; const lift = eo(clamp(u / .35)), fall = clamp((u - .35) / .65), dx = (x < 0 ? -1 : 1) * (40 * lift + 180 * fall), dy = -30 * lift + 700 * fall * fall;
      s += OP(1 - fall * .4, `<g transform="translate(${n2(x + dx)} ${n2(y + dy)}) rotate(${n2(r + (x < 0 ? -1 : 1) * (25 * lift + 160 * fall))}) scale(1.15)">${plasticLeaf(c)}</g>`); }); }
  if (o.tapeNew) s += OP(clamp(o.tapeNew * 3), tapeX(122 + 30, -350 - 6, .8 * lerp(1.4, 1, eo(o.tapeNew)), 30));
  return s; }
// a small spine cluster close-up (the pick card 1): a green patch of stem with three clusters
const spinePatch = () => `<rect x="-150" y="-110" width="300" height="220" rx="30" fill="#4FA23A" stroke="${INK4}" stroke-width="6"/><path d="M-60 -110 Q-70 0 -60 110 M60 -110 Q70 0 60 110" stroke="#2E6E26" stroke-width="8" fill="none"/>`
  + [[-60, -50], [60, 0], [-60, 55]].map(([x, y]) => spineCluster(x, y, x < 0 ? 200 : -20, 2.1)).join("");
// roots under the soil (the pick card 3)
const rootsPic = () => `<rect x="-160" y="-120" width="320" height="240" fill="#F3E6D0"/><rect x="-160" y="-40" width="320" height="160" fill="url(#soilG)"/><path d="M-160 -40 H160" stroke="${INK4}" stroke-width="5"/>`
  + `<path d="M0 -40 Q-6 20 -4 100 M-2 0 Q-50 30 -90 90 M-3 20 Q40 50 80 110 M-30 40 Q-60 60 -120 70 M30 60 Q70 70 110 60 M-4 60 Q-20 90 -30 118" stroke="#F1DDB0" stroke-width="9" fill="none" stroke-linecap="round"/>`
  + `<path d="M0 -40 Q-6 20 -4 100 M-2 0 Q-50 30 -90 90 M-3 20 Q40 50 80 110" stroke="#C9A46A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-24 -40 Q-26 -80 0 -110 Q26 -80 24 -40Z" fill="#4FA23A" stroke="${INK4}" stroke-width="5"/>`;

// a different cactus: a tall column with ribs and spines (local origin = its foot); and its cut face (a slice: green skin, pale juicy flesh)
function cactusCol(o = {}) { const H = 560, W = 120; let s = `<ellipse cx="0" cy="6" rx="140" ry="18" fill="${INK4}" opacity=".18"/><path d="M-120 -120 L120 -120 L96 0 L-96 0Z" fill="#7A9BB8" stroke="${INK4}" stroke-width="7"/><rect x="-132" y="-140" width="264" height="30" rx="10" fill="#9BB7CF" stroke="${INK4}" stroke-width="7"/>`;
  const top = o.cut ? -140 - H * .62 : -140 - H;
  s += `<path d="M${-W} -130 L${-W} ${top + (o.cut ? 0 : W)} ${o.cut ? `L${W} ${top}` : `A${W} ${W} 0 0 1 ${W} ${top + W}`} L${W} -130Z" fill="url(#cxBody)" stroke="${INK4}" stroke-width="7"/>`;
  for (const f of [-.66, -.22, .22, .66]) s += `<path d="M${n2(f * W)} -132 L${n2(f * W)} ${top + (o.cut ? 6 : W * (1 - Math.sqrt(1 - f * f)) + 4)}" stroke="#2E6E26" stroke-width="7" opacity=".8"/>`;
  for (const f of [-.66, -.22, .22, .66]) for (let y = -190; y > top + 40; y -= 80) s += spineCluster(f * W, y + (f > 0 ? 30 : 0), f < 0 ? 180 : 0, .9);
  if (o.cut) s += `<ellipse cx="0" cy="${top}" rx="${W}" ry="30" fill="url(#cxFlesh)" stroke="${INK4}" stroke-width="6"/><ellipse cx="0" cy="${top}" rx="${W - 12}" ry="22" fill="none" stroke="#3E8A2E" stroke-width="6"/>`;
  return s + `<rect x="-132" y="-140" width="264" height="30" rx="10" fill="#9BB7CF" stroke="${INK4}" stroke-width="7"/>`; }
// the cut face, big (local: centre 0,0, radius R): a scalloped green skin (the ribs), pale juicy flesh with watery sheen, a lighter core
const SLICE_R = 300;
const sliceOutline = (R = SLICE_R, k = 1) => { let d = ""; const n = 96; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, r = R * k * (1 - .055 * Math.pow(Math.abs(Math.cos(a * 4)), 3)); d += (i ? " L" : "M") + n2(r * Math.cos(a)) + " " + n2(r * Math.sin(a)); } return d + "Z"; };
function cactusSlice(t, o = {}) { let s = `<path d="${sliceOutline()}" fill="#3E8A2E" stroke="${INK4}" stroke-width="8"/>`;
  s += `<path d="${sliceOutline(SLICE_R, .86)}" fill="url(#cxFlesh)"/>`;
  for (let i = 0; i < 34; i++) { const a = hash(i, 2) * Math.PI * 2, r = Math.sqrt(hash(i, 5)) * SLICE_R * .72, x = r * Math.cos(a), y = r * Math.sin(a);
    s += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(18 + 14 * hash(i, 8))}" ry="${n2(14 + 10 * hash(i, 9))}" fill="#FFFFFF" opacity="${n2(.35 + .2 * Math.sin(t * 2 + i))}"/>`; }
  s += `<circle r="${SLICE_R * .2}" fill="#EAF5CC" stroke="#C7DC98" stroke-width="4"/>`;
  for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * Math.PI * 2; s += spineCluster(SLICE_R * .99 * Math.cos(a), SLICE_R * .99 * Math.sin(a), a * 180 / Math.PI, 1.5); }
  return s; }

/* ---------------------------------------------------------------- hook props ---------------------------------------------------------------- */
// a wall calendar, a blue drop drawn on EVERY day (somebody waters it every day); origin = its centre
function calendarE4(o = {}) { const W = 360, H = 400; let s = `<g filter="url(#dropS)"><rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" rx="16" fill="#FFFDF6" stroke="${INK4}" stroke-width="6"/></g>`
    + `<rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="78" rx="16" fill="#E5484D"/><rect x="${-W / 2}" y="${-H / 2 + 50}" width="${W}" height="28" fill="#E5484D"/>` + T(0, -H / 2 + 54, o.title || "NOVEMBER", 40, "#fff", { ls: 3 })
    + [-110, 110].map((x) => `<rect x="${x - 8}" y="${-H / 2 - 18}" width="16" height="36" rx="6" fill="#8C96A2" stroke="${INK4}" stroke-width="4"/>`).join("");
  const n = o.days || 28; for (let i = 0; i < n; i++) { const cx = -W / 2 + 32 + (i % 7) * 49, cy = -H / 2 + 112 + Math.floor(i / 7) * 70;
    s += `<rect x="${cx - 22}" y="${cy - 24}" width="44" height="58" rx="6" fill="#F2F5FA" stroke="#C9D3E0" stroke-width="2"/>`;
    if (!o.only || o.only.includes(i)) s += `<path d="M${cx} ${cy - 14} Q${cx + 13} ${cy + 3} ${cx + 13} ${cy + 10} A13 13 0 0 1 ${cx - 13} ${cy + 10} Q${cx - 13} ${cy + 3} ${cx} ${cy - 14}Z" fill="#3AA6E8" stroke="#1D5F8E" stroke-width="2.5"/>`; }
  return s; }
// the water splashing off the cactus where the can's stream lands (drops flying out)
const splashE4 = (t, x, y, k = 1) => { let s = ""; for (let i = 0; i < 9; i++) { const ph = (t * 1.8 + hash(i, 4)) % 1, a = -Math.PI / 2 + (hash(i, 6) - .5) * 2.4, v = 160 * k;
  s += `<circle cx="${n2(x + Math.cos(a) * v * ph)}" cy="${n2(y + Math.sin(a) * v * ph + 220 * k * ph * ph)}" r="${n2(9 * k * (1 - ph * .5))}" fill="#7CC8F2" stroke="#2F7FB8" stroke-width="2" opacity="${n2(1 - ph)}"/>`; } return s; };

/* ---------------------------------------------------------------- the goat ---------------------------------------------------------------- */
// a small white goat, side view, FACING RIGHT (its nose leads); origin = between its hooves on the ground; o.step 0..1 the leg swing,
// o.sniff 0..1 (the head down and forward), o.startle 0..1 (ears up, eyes wide)
function goatE4(t, o = {}) { const sw = Math.sin((o.step || 0) * Math.PI * 2) * 14, sn = o.sniff || 0, st = o.startle || 0, ink = INK4;
  const leg = (x, a) => `<path d="M${x} -110 L${x + a} -10" stroke="${ink}" stroke-width="22" stroke-linecap="round"/><path d="M${x} -110 L${x + a} -10" stroke="#F4F1EA" stroke-width="13" stroke-linecap="round"/><rect x="${x + a - 10}" y="-14" width="20" height="14" rx="4" fill="#5A4A3A"/>`;
  let s = `<ellipse cx="0" cy="4" rx="150" ry="16" fill="${ink}" opacity=".18"/>` + leg(-80, -sw) + leg(60, sw);
  s += `<path d="M-120 -120 Q-130 -190 -40 -200 L70 -196 Q130 -190 128 -130 Q120 -96 60 -96 L-70 -96 Q-118 -96 -120 -120Z" fill="#F7F4EE" stroke="${ink}" stroke-width="7"/>`;
  s += `<path d="M-124 -176 Q-160 -196 -150 -150" stroke="${ink}" stroke-width="7" fill="#F7F4EE" stroke-linecap="round"/>` + leg(-60, sw * .8) + leg(80, -sw * .8);
  const hr = -20 + 34 * sn - 10 * st, hx = 120 + 30 * sn, hy = -200 + 40 * sn;
  s += `<g transform="translate(${n2(hx)} ${n2(hy)}) rotate(${n2(hr)})"><path d="M-10 0 Q-4 -40 30 -40 Q70 -38 92 -8 Q104 14 86 24 Q60 34 30 28 Q-6 22 -10 0Z" fill="#F7F4EE" stroke="${ink}" stroke-width="7"/>`
    + `<path d="M14 -34 Q0 -74 -30 -86" stroke="#B89A6A" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M14 -34 Q0 -74 -30 -86" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/>`
    + `<path d="M4 -18 Q-34 ${n2(-10 - 26 * st)} -46 ${n2(10 - 30 * st)} Q-20 8 4 -2Z" fill="#EDE6DA" stroke="${ink}" stroke-width="5"/>`
    + `<circle cx="44" cy="-16" r="${n2(7 + 4 * st)}" fill="${ink}"/><circle cx="46" cy="-18" r="2.5" fill="#fff"/><ellipse cx="88" cy="6" rx="6" ry="4" fill="${ink}"/>`
    + `<path d="M56 26 Q60 54 50 70 Q40 52 42 28" fill="#E6DFD2" stroke="${ink}" stroke-width="4"/></g>`;
  return s; }

/* ---------------------------------------------------------------- the garden (side by side) ---------------------------------------------------------------- */
// the rain tree's trunk: wide, brown, with bark (local origin = the trunk's foot centre, it rises to y = -H); its outline for the red trace
const TRUNK_W = 150, TRUNK_H = 900;
const trunkLeftEdge = `M${-TRUNK_W * .62} 0 C${-TRUNK_W * .5} -200 ${-TRUNK_W * .48} -500 ${-TRUNK_W * .46} ${-TRUNK_H}`;
function rainTrunk(o = {}) { const w = TRUNK_W, H = TRUNK_H;
  let s = `<path d="M${-w * .62} 0 C${-w * .5} -200 ${-w * .48} -500 ${-w * .46} ${-H} L${w * .46} ${-H} C${w * .48} -500 ${w * .5} -200 ${w * .62} 0 Q0 26 ${-w * .62} 0Z" fill="url(#barkG)" stroke="${INK4}" stroke-width="8"/>`;
  for (let i = 0; i < 34; i++) { const x = (hash(i, 3) - .5) * w * .8, y0 = -40 - hash(i, 5) * (H - 120), L = 50 + 110 * hash(i, 7); s += `<path d="M${n2(x)} ${n2(y0)} q${n2(10 * (hash(i, 9) - .5))} ${n2(-L / 2)} 0 ${n2(-L)}" stroke="#3A2010" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/><path d="M${n2(x + 6)} ${n2(y0 - 6)} l0 ${n2(-L * .6)}" stroke="#A8784A" stroke-width="3" opacity=".7"/>`; }
  for (let i = 0; i < 4; i++) { const y = -150 - i * 190; s += `<path d="M${n2(-w * .5)} ${y} q${n2(w * .5)} 14 ${n2(w)} 0" stroke="#3A2010" stroke-width="4" fill="none" opacity=".5"/>`; }
  s += `<path d="M${-w * .62} 0 Q${-w} 10 ${-w * 1.1} 30 M${w * .62} 0 Q${w} 10 ${w * 1.15} 26" stroke="#6E4628" stroke-width="22" fill="none" stroke-linecap="round"/>`;
  return s; }
// mint in a pot: soft green square stems that bend, pairs of toothed leaves (local origin = the pot's base); sway = the stems bending
function mintPot(t, o = {}) { const sw = o.sway === undefined ? 1 : o.sway; let s = `<ellipse cx="0" cy="6" rx="130" ry="16" fill="${INK4}" opacity=".18"/><path d="M-110 -150 L110 -150 L88 0 L-88 0Z" fill="#3AA6E8" stroke="${INK4}" stroke-width="7"/><rect x="-122" y="-170" width="244" height="30" rx="10" fill="#6CC4F2" stroke="${INK4}" stroke-width="7"/>`;
  for (const [x0, h, b] of [[-50, 300, -60], [0, 360, 40], [50, 290, 90]]) { const bend = b + 26 * sw * Math.sin(t * 1.6 + x0); const d = mintStem(x0, h, bend);
    s += `<path d="${d}" stroke="#2F7A2A" stroke-width="13" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#6CC04A" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    for (let j = 1; j <= 4; j++) { const u = j / 4.3, [px, py] = mintPt(x0, h, bend, u), sz = 1.15 - .15 * j;
      for (const sg of [-1, 1]) s += `<g transform="translate(${n2(px)} ${n2(py)}) rotate(${n2(sg * 70 - 90 + bend * .3 * u)}) scale(${n2(sz)})"><path d="M0 0 Q20 -26 62 -8 Q26 22 0 0Z" fill="#4FBF4A" stroke="${INK4}" stroke-width="4"/><path d="M4 -1 L58 -8" stroke="#2F8A2E" stroke-width="2.5"/></g>`; } }
  return s; }
const mintPt = (x0, h, b, u) => [x0 + b * u * u, -160 - h * u];
const mintStem = (x0, h, b) => { let d = ""; for (let i = 0; i <= 12; i++) { const [x, y] = mintPt(x0, h, b, i / 12); d += (i ? " L" : "M") + n2(x) + " " + n2(y); } return d; };
// the butterfly pea twining up a bamboo pole: its STEM coils around the pole (no tendrils); blue flowers; local origin = the pole's foot
const POLE_H = 760;
const coilPt = (u, k = 1) => [44 * Math.sin(u * Math.PI * 2 * 4.2), -30 - u * (POLE_H - 90)];
const coilD = (u1 = 1) => { let d = ""; const n = Math.max(2, Math.round(160 * u1)); for (let i = 0; i <= n; i++) { const [x, y] = coilPt(i / 160); d += (i ? " L" : "M") + n2(x) + " " + n2(y); } return d; };
function peaPole(t, o = {}) { let s = `<ellipse cx="0" cy="6" rx="110" ry="14" fill="${INK4}" opacity=".18"/><rect x="-16" y="${-POLE_H}" width="32" height="${POLE_H}" rx="8" fill="#D9B66A" stroke="${INK4}" stroke-width="6"/>`;
  for (let y = -80; y > -POLE_H; y -= 130) s += `<path d="M-16 ${y} H16" stroke="#9C7A36" stroke-width="6"/>`;
  // the coil: the back half (behind the pole) darker, then the front half
  let back = "", front = ""; for (let i = 0; i < 160; i++) { const [x0, y0] = coilPt(i / 160), [x1, y1] = coilPt((i + 1) / 160), behind = Math.cos((i + .5) / 160 * Math.PI * 2 * 4.2) < 0;
    const seg = `M${n2(x0)} ${n2(y0)} L${n2(x1)} ${n2(y1)}`; if (behind) back += seg; else front += seg; }
  s = s.replace(`<rect x="-16"`, `<path d="${back}" stroke="#1F5A1E" stroke-width="12" fill="none" stroke-linecap="round"/><rect x="-16"`);
  s += `<path d="${front}" stroke="#2F7A2A" stroke-width="12" fill="none" stroke-linecap="round"/><path d="${front}" stroke="#6CC04A" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  const sun = o.sun || 0;
  for (let i = 0; i < 9; i++) { const u = .12 + i * .1, [x, y] = coilPt(u), sg = i % 2 ? 1 : -1, big = u > .6 ? 1.25 : 1;
    s += `<g transform="translate(${n2(x + sg * 20)} ${n2(y)}) rotate(${sg > 0 ? -20 : 200}) scale(${big})">` + [0, 1, 2].map((j) => `<g transform="translate(${30 + j * 22} ${j === 1 ? -14 : 8}) rotate(${j === 1 ? -20 : 20})"><path d="M0 0 Q22 -18 50 0 Q22 18 0 0Z" fill="${sun && u > .6 ? "#7EDB52" : "#4FBF4A"}" stroke="${INK4}" stroke-width="4"/></g>`).join("") + `<path d="M0 0 H70" stroke="#2F7A2A" stroke-width="4"/></g>`;
    if (i % 3 === 1) s += `<g transform="translate(${n2(x - sg * 30)} ${n2(y - 20)})"><path d="M0 0 Q-22 -26 0 -40 Q22 -26 0 0Z" fill="#2F4FD8" stroke="${INK4}" stroke-width="4"/><circle cy="-16" r="6" fill="#FFF3A0"/></g>`; }
  return s; }
// the sweet potato plant creeping along the ground: a trailing stem with heart-shaped leaves (local origin = the plant's base at the left)
const CREEP_L = 900;
const creepPt = (u) => [u * CREEP_L, -14 * Math.sin(u * Math.PI * 3) - 6];
const creepD = (u1 = 1) => { let d = ""; const n = Math.max(2, Math.round(80 * u1)); for (let i = 0; i <= n; i++) { const [x, y] = creepPt(i / 80); d += (i ? " L" : "M") + n2(x) + " " + n2(y); } return d; };
const heartLeaf = (col = "#4FBF4A") => `<path d="M0 0 C-30 -20 -52 -64 -24 -84 C-10 -94 0 -84 0 -74 C0 -84 10 -94 24 -84 C52 -64 30 -20 0 0Z" fill="${col}" stroke="${INK4}" stroke-width="4"/><path d="M0 -4 L0 -70" stroke="#2F8A2E" stroke-width="3"/>`;
function creeperPlant(t, o = {}) { let s = `<path d="${creepD()}" stroke="#7A2E4A" stroke-width="12" fill="none" stroke-linecap="round"/><path d="${creepD()}" stroke="#B0466A" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  for (let i = 0; i < 10; i++) { const u = .06 + i * .095, [x, y] = creepPt(u); s += `<path d="M${n2(x)} ${n2(y)} q${i % 2 ? 10 : -10} -30 ${i % 2 ? 16 : -6} -60" stroke="#2F7A2A" stroke-width="5" fill="none"/>` + TF(x + (i % 2 ? 16 : -6), y - 58, .9 + .1 * Math.sin(t * 1.4 + i), heartLeaf(), (i % 2 ? 14 : -16)); }
  return s; }
// the sweet potato root (a storage root: long and plump, red-purple skin, thin roots growing out of it); local: from (0,0) to (L,0)
const SPOT_L = 300;
const spotOutline = () => `M0 -8 C40 -70 200 -86 270 -40 Q312 -6 270 30 C200 80 40 66 0 8Z`;
function sweetPotato(o = {}) { let s = `<path d="M-60 -2 L0 0" stroke="#C9A46A" stroke-width="10" stroke-linecap="round"/>`;
  for (const [x, a, L] of [[60, 70, 70], [140, 110, 80], [210, 80, 60], [290, 10, 70], [110, -100, 50], [230, -80, 46]]) s += `<path d="M${x} 0 q${n2(Math.cos(a * Math.PI / 180) * L * .5)} ${n2(Math.sin(a * Math.PI / 180) * L * .6)} ${n2(Math.cos(a * Math.PI / 180) * L)} ${n2(Math.sin(a * Math.PI / 180) * L)}" stroke="#D8B58A" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  s += `<path d="${spotOutline()}" fill="url(#spG)" stroke="${INK4}" stroke-width="6"/><path d="M40 -30 Q140 -60 230 -40" stroke="#E07A9A" stroke-width="7" fill="none" opacity=".6" stroke-linecap="round"/>`
    + [[90, 10], [170, -20], [220, 20]].map(([x, y]) => `<path d="M${x} ${y} q8 4 14 0" stroke="#5E1E38" stroke-width="3" fill="none"/>`).join("");
  return s; }
// a carrot with its leafy top on (local: the root's shoulder at (0,0), the root points down)
function carrotE4(o = {}) { let s = [[-30, -120, -18], [0, -150, 0], [30, -126, 16], [-14, -100, -8], [16, -104, 8]].map(([x, y, r]) => `<g transform="rotate(${r})"><path d="M0 0 Q${x * .3} ${y * .5} ${x} ${y}" stroke="#3E8A2E" stroke-width="6" fill="none"/>${[.4, .65, .9].map((u) => `<ellipse cx="${n2(x * u)}" cy="${n2(y * u)}" rx="16" ry="9" fill="#5FBF4A" stroke="${INK4}" stroke-width="3" transform="rotate(${n2(-60 + r)} ${n2(x * u)} ${n2(y * u)})"/>`).join("")}</g>`).join("");
  s += `<path d="M-42 0 Q-46 120 -6 300 Q0 316 6 300 Q46 120 42 0 Q0 -16 -42 0Z" fill="url(#crG)" stroke="${INK4}" stroke-width="6"/>` + [[60, -1], [110, 1], [170, -1], [220, 1]].map(([y, sg]) => `<path d="M${sg * 20} ${y} q${-sg * 14} 4 ${-sg * 26} 2" stroke="#A9520E" stroke-width="4" fill="none"/>`).join("")
    + `<path d="M0 300 L2 336" stroke="#D8B58A" stroke-width="3"/>`;
  return s; }
// the planter box (front view) with the sweet potato plant creeping over the edge; o.open 0..1: the front panel slides away (a window)
function planterBox(t, o = {}) { const W = 900, H = 260, op = clamp(o.open || 0); let s = `<ellipse cx="${W / 2}" cy="8" rx="${W * .55}" ry="22" fill="${INK4}" opacity=".18"/>`;
  s += `<rect x="0" y="${-H}" width="${W}" height="${H}" fill="url(#soilG)" stroke="${INK4}" stroke-width="7"/>`;   // the soil, seen through the window when it opens
  s += `<g transform="translate(220 ${-H + 120})">${sweetPotato()}</g><g transform="translate(560 ${-H + 150}) scale(.85)">${sweetPotato()}</g>`;
  s += `<path d="M220 ${-H + 8} Q200 ${-H + 60} 180 ${-H + 118} M560 ${-H + 8} Q540 ${-H + 80} 510 ${-H + 148}" stroke="#7A2E4A" stroke-width="8" fill="none"/>`;
  if (op < 1) s += `<g transform="translate(${n2(-W * 1.05 * eio(op))} 0)"><rect x="0" y="${-H}" width="${W}" height="${H}" fill="#B98A55" stroke="${INK4}" stroke-width="7"/>` + [1, 2, 3].map((i) => `<path d="M0 ${-H + i * H / 4} H${W}" stroke="#8E6234" stroke-width="5"/>`).join("") + `</g>`;
  s += `<rect x="-14" y="${-H - 26}" width="${W + 28}" height="30" rx="8" fill="#9C6B3A" stroke="${INK4}" stroke-width="7"/>`;
  s += TF(40, -H - 20, 1, creeperPlant(t));
  return s; }

/* ---------------------------------------------------------------- the ride sets ---------------------------------------------------------------- */
// under the soil: brown soil with grains, a pale root rising through it (seen from the side); u = how far up the view has come
function rootTunnel(t) { let s = `<rect width="1920" height="1080" fill="url(#soilG)"/>`;
  for (let i = 0; i < 70; i++) s += `<circle cx="${n2(hash(i, 3) * 1920)}" cy="${n2(hash(i, 7) * 1080)}" r="${n2(6 + 16 * hash(i, 9))}" fill="${i % 3 ? "#5E3E26" : "#8A6040"}" opacity=".7"/>`;
  const d = "M-100 1180 C400 900 700 760 960 560 C1200 380 1500 180 1700 -120";
  s += `<path d="${d}" stroke="#E8CFA0" stroke-width="330" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#F6E6C4" stroke-width="210" fill="none"/>`;
  for (const [x, y, a] of [[420, 900, 140], [760, 700, -40], [1120, 450, 150], [1420, 260, -30]]) s += `<path d="M${x} ${y} q${n2(Math.cos(a * Math.PI / 180) * 120)} ${n2(Math.sin(a * Math.PI / 180) * 60)} ${n2(Math.cos(a * Math.PI / 180) * 240)} ${n2(Math.sin(a * Math.PI / 180) * 160)}" stroke="#E8CFA0" stroke-width="44" fill="none" stroke-linecap="round"/>`;
  for (let i = 0; i < 6; i++) { const ph = ((t * .35 + i / 6) % 1); s += `<circle cx="${n2(lerp(150, 1650, ph))}" cy="${n2(lerp(1000, 0, ph) + 30 * Math.sin(i))}" r="14" fill="#7CC8F2" opacity=".75"/>`; }
  return s; }
// inside the thick green stem: big pale, juicy cells; o.drops = how full they are (0..1), o.glow
function stemCells(t, o = {}) { let s = `<rect width="1920" height="1080" fill="${o.bgc || "#BFE39A"}"/>`; const full = o.drops === undefined ? .3 : o.drops;
  const C = []; for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) C.push([c * 240 + (r % 2) * 120 - 60, r * 210 - 40]);
  C.forEach(([x, y], i) => { const rx = 128, ry = 112; s += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${o.cell || "#EAF7CF"}" stroke="${o.wall || "#7DB24E"}" stroke-width="10"/>`;
    if (hash(i, 4) < full) s += `<circle cx="${n2(x + 30 * (hash(i, 6) - .5))}" cy="${n2(y + 24 + 4 * Math.sin(t * 2 + i))}" r="${n2(34 + 14 * hash(i, 8))}" fill="#8ED0F5" stroke="#3C8FCB" stroke-width="4" opacity=".85"/><ellipse cx="${n2(x - 8)}" cy="${n2(y + 10)}" rx="8" ry="12" fill="#fff" opacity=".8"/>`; });
  if (o.glow) s += `<rect width="1920" height="1080" fill="#9FE0FF" opacity="${n2(.18 * o.glow)}"/>`;
  return o.k ? `<g transform="translate(960 540) scale(${o.k}) translate(-960 -540)">${s}</g>` : s; }
// the stem's skin from inside, at the top of the frame, with a spine (a spine-like leaf) standing out of it: the drop meets it
function spineBase(t) { let s = stemCells(t, { drops: .55 });
  s += `<path d="M0 0 H1920 V250 Q1440 300 960 280 Q480 300 0 250Z" fill="#2E7A2A" stroke="${INK4}" stroke-width="8"/><path d="M0 250 Q480 300 960 280 Q1440 300 1920 250" stroke="#6CC04A" stroke-width="10" fill="none"/>`;
  s += `<g transform="translate(1180 282)"><ellipse rx="90" ry="34" fill="#F4EBD6" stroke="#8C7A55" stroke-width="5"/>` + [-58, -30, 0, 30, 58].map((a) => `<path d="M0 0 L${n2(260 * Math.sin(a * Math.PI / 180))} ${n2(-300 * Math.cos(a * Math.PI / 180))}" stroke="#4A3A18" stroke-width="16" stroke-linecap="round"/><path d="M0 0 L${n2(260 * Math.sin(a * Math.PI / 180))} ${n2(-300 * Math.cos(a * Math.PI / 180))}" stroke="#FFF3CC" stroke-width="8" stroke-linecap="round"/>`).join("") + `</g>`;
  return s; }

/* ---------------------------------------------------------------- the water-loss chip (spine vs flat leaf) ---------------------------------------------------------------- */
// small blue drops drifting away from a surface (water lost to the air): n drops along a segment, rising and fading
const waterLoss = (t, x0, y0, x1, y1, n, k = 1) => { let s = ""; for (let i = 0; i < n; i++) { const u = (i + .5) / n, ph = (t * .7 + hash(i, 3)) % 1, x = lerp(x0, x1, u) + 20 * Math.sin(ph * 6 + i), y = lerp(y0, y1, u) - 160 * ph * k;
  s += `<path d="M${n2(x)} ${n2(y - 14 * k)} Q${n2(x + 10 * k)} ${n2(y)} ${n2(x + 10 * k)} ${n2(y + 5 * k)} A${n2(10 * k)} ${n2(10 * k)} 0 0 1 ${n2(x - 10 * k)} ${n2(y + 5 * k)} Q${n2(x - 10 * k)} ${n2(y)} ${n2(x)} ${n2(y - 14 * k)}Z" fill="#5CB8F0" stroke="#1D5F8E" stroke-width="2" opacity="${n2(1 - ph)}"/>`; } return s; };
