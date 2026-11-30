// ep9art.js: P4 EP9 Explained "Solid, Liquid or Gas?" (29 Nov 2026): the code art of the episode (no new paintings). Loaded after
// ep8art.js (it reuses CUP, cupGlass, cupE8, blockE8, glassE8, wavyH, rot8, polyD, clipAbove and the e8Wat / e8Wood gradients).
// Everything here is a plain object drawn in code (no faces, no voices; no particles: P4 does not show them):
//   syrE9      a plastic syringe lying on its side (NO NEEDLE; the tip capped), full of air (pale) or water (blue); o.push 0..1 slides the
//              plunger in (o.push for the air only: a capped syringe of water does not move); o.glow: the air glows (a picture of it)
//   handE9     a child's hand from the left, the palm on the plunger's thumb rest (pushing)
//   barrelE9   the inside of the air syringe for the ride (the glass walls, the floor the trio stand on, the capped tip at the right, the
//              plunger's rubber wall at the left at screen x o.wall; the air between, softly lit)
//   boxE9      an open cardboard box; clearBoxE9: a clear plastic box (the big box the air goes into); balloonE9 (a small balloon)
//   tallGlassE9 (a tall glass with a 200 ml line), bowlE9 (a wide glass bowl), pourE9 (the pour from the glass into the bowl), the level
//   helpers; wheelE9 (a bicycle wheel) and pumpE9 (a floor pump), syrCard9 (the three card pictures)
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + `<linearGradient id="e9Box" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9A86A"/><stop offset="1" stop-color="#B9834A"/></linearGradient>`
  + `<radialGradient id="e9Glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6B8" stop-opacity=".95"/><stop offset=".6" stop-color="#FFF1A0" stop-opacity=".55"/><stop offset="1" stop-color="#FFF1A0" stop-opacity="0"/></radialGradient>`
  + `<linearGradient id="e9Bal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF8A9A"/><stop offset="1" stop-color="#D93A55"/></linearGradient>`
  + `<linearGradient id="e9Rub" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2E323C"/><stop offset=".5" stop-color="#4A505C"/><stop offset="1" stop-color="#2E323C"/></linearGradient>`)(window.XDEFSE4C);
const clipBelow = (P, yc) => clipAbove(P.map(([x, y]) => [x, -y]), -yc).map(([x, y]) => [x, -y]);   // the part BELOW a horizontal line
const polyArea = (P) => { let a = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; a += p[0] * q[1] - q[0] * p[1]; } return Math.abs(a) / 2; };
// the level y at which the part of polygon P below it has area A (bisection)
function levelFor(P, A) { let lo = Math.min(...P.map((p) => p[1])), hi = Math.max(...P.map((p) => p[1])); if (A <= 0) return hi;
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (polyArea(clipBelow(P, m)) > A) lo = m; else hi = m; } return (lo + hi) / 2; }

/* ---------------------------------------------------------------- the syringe ---------------------------------------------------------------- */
// syringe units: the barrel's axis on y = 0, the barrel from x = -SY.L / 2 (the open end, the finger flange) to +SY.L / 2 (the tip end);
// the tip and its cap to the right; the plunger's rubber seal inside, its front face at x = sealX(push); the rod and thumb rest to the left
const SY = { L: 620, r: 70, seal: 44, travel: 300 };
const sealX = (push) => -SY.L / 2 + 16 + SY.seal + SY.travel * clamp(push);
const syrThumbX = (push) => sealX(push) - SY.seal - 330;            // the thumb rest's outer face (where the hand pushes)
function syrE9(t, o = {}) { const { L, r, seal } = SY, sx = sealX(o.push || 0), water = !!o.water, x0 = -L / 2, x1 = L / 2, thx = syrThumbX(o.push || 0);
  let s = `<ellipse cx="0" cy="${r + 26}" rx="${L * .55}" ry="14" fill="#2B2147" opacity=".09"/>`;
  // the rod (a cross-shaped plastic rod: seen side on as a bar with a centre rib) and the thumb rest
  s += `<rect x="${n2(thx)}" y="-30" width="${n2(sx - seal - thx)}" height="60" fill="#F4F7FA" stroke="${P.ink}" stroke-width="6"/><path d="M${n2(thx + 20)} 0 H${n2(sx - seal)}" stroke="#B9C4CE" stroke-width="10"/>`
    + `<rect x="${n2(thx - 22)}" y="-92" width="26" height="184" rx="10" fill="#E9EEF3" stroke="${P.ink}" stroke-width="6"/>`;
  // the barrel's contents: air (very pale) or water (blue), from the seal to the tip end
  const cx0 = sx, cx1 = x1 - 8;
  s += water ? `<rect x="${n2(cx0)}" y="${-r + 6}" width="${n2(cx1 - cx0)}" height="${2 * r - 12}" fill="url(#e8Wat)" opacity=".9"/>`
      + [0, 1, 2].map((i) => `<path d="M${n2(cx0 + 40 + i * (cx1 - cx0 - 80) / 3)} ${-r + 26 + 8 * Math.sin(t * 1.3 + i)} q30 -10 60 0" stroke="#fff" stroke-width="5" opacity=".35" fill="none" stroke-linecap="round"/>`).join("")
    : `<rect x="${n2(cx0)}" y="${-r + 6}" width="${n2(cx1 - cx0)}" height="${2 * r - 12}" fill="#F6FCFF" opacity=".75"/>`
      + (o.glow ? `<rect x="${n2(cx0)}" y="${-r + 6}" width="${n2(cx1 - cx0)}" height="${2 * r - 12}" fill="#FFF1A0" opacity="${n2(.55 * clamp(o.glow))}"/>` : "");
  // the rubber seal (dark grey, two ribs)
  s += `<rect x="${n2(sx - seal)}" y="${-r + 6}" width="${seal}" height="${2 * r - 12}" rx="8" fill="url(#e9Rub)"/><path d="M${n2(sx - seal + 12)} ${-r + 8} V${r - 8} M${n2(sx - 12)} ${-r + 8} V${r - 8}" stroke="#1C1F26" stroke-width="5"/>`;
  // the barrel glass, the scale marks (on the top), the flange, the tip and the cap
  s += `<rect x="${x0}" y="${-r}" width="${L}" height="${2 * r}" rx="10" fill="#DDF3FF" fill-opacity=".22" stroke="${GLASS.edge}" stroke-width="7"/>`
    + `<path d="M${x0 + 30} ${-r + 16} H${x1 - 30}" stroke="#fff" stroke-width="9" opacity=".7" stroke-linecap="round"/>`
    + [...Array(11)].map((_, i) => { const x = x1 - 40 - i * 50; return `<path d="M${x} ${-r + 4} v${i % 2 ? 18 : 32}" stroke="${P.ink}" stroke-width="4" opacity=".75"/>`; }).join("")
    + `<rect x="${x0 - 26}" y="${-r - 46}" width="30" height="${2 * r + 92}" rx="10" fill="#E9EEF3" stroke="${P.ink}" stroke-width="6"/>`
    + `<path d="M${x1} -34 L${x1 + 46} -14 V14 L${x1} 34Z" fill="#E9F6FF" stroke="${GLASS.edge}" stroke-width="6" stroke-linejoin="round"/>`
    + (water ? `<path d="M${x1 + 2} -24 L${x1 + 40} -10 V10 L${x1 + 2} 24Z" fill="${WAT.deep}" opacity=".8"/>` : "")
    + `<rect x="${x1 + 30}" y="-34" width="74" height="68" rx="18" fill="#FF6A3D" stroke="${P.ink}" stroke-width="6"/><path d="M${x1 + 46} -22 V22 M${x1 + 62} -22 V22 M${x1 + 78} -22 V22" stroke="#C4430F" stroke-width="4"/>`;
  if (o.sealTrace) s += redTrace(`M${n2(sx - seal - 8)} ${-r - 14} V${r + 14} M${n2(sx + 8)} ${-r - 14} V${r + 14}`, o.sealTrace, 10, o.k || 1);
  if (o.airTrace) s += redTrace(`M${n2(sx + 4)} ${-r + 2} H${x1 - 4} V${r - 2} H${n2(sx + 4)}Z`, o.airTrace, 10, o.k || 1);
  return s; }
// the syringe's whole length on screen (from the thumb rest to the cap) at push 0: about -495 .. +414 units
// a child's hand from the left, the palm on the thumb rest (origin: the contact point), k: scale; o.press: the fingers bend a little
function handE9(k = 1, o = {}) { const sk = "#F2C39B", ln = "#9C6A4A";
  return TF(0, 0, k, `<path d="M-330 -62 H-150 V62 H-330Z" fill="#5AA0E8" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M-160 -60 Q-110 -84 -40 -80 Q-4 -76 0 -40 V40 Q-4 76 -40 80 Q-110 84 -160 60Z" fill="${sk}" stroke="${ln}" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M-120 -76 Q-96 -128 -60 -118 Q-36 -110 -56 -78" fill="${sk}" stroke="${ln}" stroke-width="7" stroke-linejoin="round"/>`
    + [-38, -12, 14, 40].map((y) => `<path d="M-46 ${y} q-26 ${n2(-4 - 3 * (o.press || 0))} -50 0" stroke="${ln}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("")); }
// a syringe with a hand on its plunger (screen units: x, y the barrel's centre; k the scale); push 0..1; o.water
const syrHand = (t, x, y, k, push, o = {}) => TF(x, y, k, syrE9(t, { ...o, push, k })) + TF(x + k * (syrThumbX(push) - 22), y, 1, handE9(k * .9, { press: push > 0 ? 1 : 0 }));

/* ---------------------------------------------------------------- the ride: inside the air syringe ---------------------------------------------------------------- */
// screen units (1920 x 1080): the barrel's top wall y 0..BR.top, its floor from BR.floor down; the tip end (narrowing to the cap) at the
// right from BR.tip; the plunger's rubber wall at the left: its face at x = o.wall; the air between it and the tip (o.lit: softly lit)
const BR = { top: 120, floor: 930, tip: 1700 };
function barrelE9(t, o = {}) { const w = o.wall === undefined ? 180 : o.wall, { top, floor, tip } = BR;
  let s = `<rect width="1920" height="1080" fill="#CFE6F2"/>`;
  // the air space (from the wall to the tip): pale, with a soft light (a picture of the air) and slow wisps
  const air = `M${n2(w)} ${top} H${tip} L1880 450 V600 L${tip} ${floor} H${n2(w)}Z`;
  s += `<path d="${air}" fill="#F3FAFF"/>`;
  if (o.lit) s += `<clipPath id="e9AirC"><path d="${air}"/></clipPath><g clip-path="url(#e9AirC)"><rect x="${n2(w)}" y="${top}" width="${n2(1920 - w)}" height="${floor - top}" fill="#FFF3B0" opacity="${n2(.42 * clamp(o.lit))}"/>`
    + [...Array(7)].map((_, i) => { const y = top + 90 + i * 105, ph = t * .6 + i * 1.3, x = w + ((i * 260 + t * 40) % Math.max(200, tip - w)); return `<path d="M${n2(x)} ${n2(y + 10 * Math.sin(ph))} q60 -24 120 0 t120 0" stroke="#FFFFFF" stroke-width="8" opacity="${n2(.5 * clamp(o.lit))}" fill="none" stroke-linecap="round"/>`; }).join("") + `</g>`;
  // the glass walls: the top (with the scale marks, seen from inside) and the floor (a curved glass floor with a shine)
  s += `<path d="M0 0 H1920 V${top} H0Z" fill="#BFDDEE"/><path d="M0 ${top} H${tip} L1880 450" stroke="${GLASS.edge}" stroke-width="10" fill="none"/>`
    + [...Array(16)].map((_, i) => { const x = 140 + i * 110; return x > tip - 20 ? "" : `<path d="M${x} ${top} v${i % 2 ? 30 : 56}" stroke="${P.ink}" stroke-width="7" opacity=".55"/>`; }).join("")
    + `<path d="M0 ${floor} H${tip} L1880 600 V1080 H0Z" fill="#C4E1F0"/><path d="M0 ${floor} H${tip} L1880 600" stroke="${GLASS.edge}" stroke-width="10" fill="none"/>`
    + `<path d="M60 ${floor + 50} H${tip - 120}" stroke="#fff" stroke-width="14" opacity=".55" stroke-linecap="round"/><path d="M120 ${floor + 92} H${tip - 300}" stroke="#fff" stroke-width="6" opacity=".4" stroke-linecap="round"/>`;
  // the tip end: the inside of the cap seen through the narrow nozzle
  s += `<path d="M1880 450 V600" stroke="${GLASS.edge}" stroke-width="10"/><rect x="1880" y="440" width="40" height="170" fill="#FF6A3D"/>`;
  // the plunger's rubber wall (its face at x = w; two ribs), the rod behind it
  s += `<rect x="${n2(w - 260)}" y="${top - 6}" width="260" height="${floor - top + 12}" fill="url(#e9Rub)"/><path d="M${n2(w - 70)} ${top} V${floor} M${n2(w - 190)} ${top} V${floor}" stroke="#1C1F26" stroke-width="14"/>`
    + `<path d="M${n2(w)} ${top} V${floor}" stroke="#16181E" stroke-width="12"/><path d="M${n2(w - 30)} ${top + 30} V${floor - 30}" stroke="#6A707C" stroke-width="6" opacity=".6"/>`;
  if (o.trace) s += redTrace(`M${n2(w + 14)} ${top + 10} V${floor - 10}`, o.trace, 12);
  return o.view ? `<g transform="translate(960 540) scale(${n2(o.view[0])}) translate(${n2(-o.view[1])} ${n2(-o.view[2])})">${s}</g>` : s; }

/* ---------------------------------------------------------------- the solid: a box ---------------------------------------------------------------- */
// an open cardboard box (origin: the bottom centre of its front), w x h, depth d (3/4 view); back(): the inside back, front(): the front
const boxBack9 = (w = 320, h = 150, d = 90) => `<path d="M${-w / 2} ${-h} L${-w / 2 + d} ${-h - d * .6} H${w / 2 + d} V${-d * .6} L${w / 2} 0 H${-w / 2}Z" fill="#9C6A36" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`
  + `<path d="M${-w / 2 + d} ${-h - d * .6} L${-w / 2 + d - 30} ${-h - d * .6 - 80} L${w / 2 + d - 30} ${-h - d * .6 - 80} L${w / 2 + d} ${-h - d * .6}Z" fill="#C99558" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`;
const boxFront9 = (w = 320, h = 150, d = 90) => `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="url(#e9Box)" stroke="${P.ink}" stroke-width="7"/>`
  + `<path d="M${w / 2} ${-h} L${w / 2 + d} ${-h - d * .6} V${-d * .6} L${w / 2} 0Z" fill="#A87440" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`
  + `<path d="M${-w / 2} ${-h} L${-w / 2 - 40} ${-h + 70} H${w / 2 - 40} L${w / 2} ${-h}" fill="#D7A465" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`
  + `<path d="M${-w / 2 + 30} ${-h * .45} H${-w / 2 + 120}" stroke="#7A5226" stroke-width="5" opacity=".6"/>`;
// the outline of a wooden block (blockE8's shape) for the red trace, block size s, offset x
const blockOutline = (s, dx = 0, dy = 0) => { const d = s * .32; return `M${n2(dx - s / 2)} ${n2(dy)} V${n2(dy - s)} L${n2(dx - s / 2 + d)} ${n2(dy - s - d)} H${n2(dx + s / 2 + d)} V${n2(dy - d)} L${n2(dx + s / 2)} ${n2(dy)}Z`; };

/* ---------------------------------------------------------------- the liquid: a tall glass and a wide bowl ---------------------------------------------------------------- */
// a tall glass (origin: the base centre): the inside x -TG.w .. TG.w, y -TG.h .. -TG.bt; the 200 ml line at y = TG.lvl
const TG = { w: 70, h: 420, bt: 18, lvl: -300 };
const tgInside = () => [[-TG.w, -TG.h], [TG.w, -TG.h], [TG.w, -TG.bt], [-TG.w, -TG.bt]];
const TG_A = 2 * TG.w * (-TG.bt - TG.lvl);                         // the water's area at the 200 ml line (the 2-D stand-in for its volume)
function tallGlassE9(t, o = {}) { const { w, h, bt } = TG; let s = "";
  const f = o.fill === undefined ? 1 : o.fill;                     // the share of the 200 ml still in the glass (upright)
  if (f > .005) { const y = -bt - (-bt - TG.lvl) * f; s += `<rect x="${-w}" y="${n2(y)}" width="${2 * w}" height="${n2(-bt - y)}" fill="url(#e8Wat)" opacity=".88"/><path d="${wavyH(-w + 4, w - 4, y, t, 2.5, .09)}" stroke="#fff" stroke-width="5" fill="none"/>`;
    if (o.trace) s += redTrace(`M${-w + 2} ${n2(y - 4)} H${w - 2} V${-bt + 2} H${-w + 2}Z`, o.trace, 10, o.k || 1); }
  s += `<rect x="${-w - 8}" y="${-h - 6}" width="${2 * w + 16}" height="${h + 6}" rx="10" fill="#DDF3FF" fill-opacity=".22" stroke="${GLASS.edge}" stroke-width="7"/>`
    + `<rect x="${-w - 6}" y="${-bt}" width="${2 * w + 12}" height="${bt}" fill="#CFE9F7" opacity=".9"/><path d="M${-w + 14} ${-h + 20} V${-bt - 24}" stroke="#fff" stroke-width="10" opacity=".7" stroke-linecap="round"/>`
    + `<ellipse cx="0" cy="${-h - 6}" rx="${w + 8}" ry="12" fill="none" stroke="${GLASS.edge}" stroke-width="6"/>`;
  if (o.mark !== false) s += `<path d="M${w - 6} ${TG.lvl} h-40" stroke="${P.ink}" stroke-width="5"/>`;
  return s; }
// a wide glass bowl (origin: the bottom centre): the inside a half ellipse, the rim at y = -BW.d, half-width BW.r
const BW = { r: 240, d: 150 };
const bwInside = () => { const P_ = []; for (let i = 0; i <= 24; i++) { const a = Math.PI * i / 24; P_.push([BW.r * Math.cos(a), -BW.d + BW.d * Math.sin(a)]); } return P_; };
const BW_LVL = levelFor(bwInside(), TG_A * 1.0);                    // the level the same water reaches in the bowl
function bowlE9(t, o = {}) { const { r, d } = BW, f = o.fill === undefined ? 1 : o.fill; let s = `<ellipse cx="0" cy="12" rx="${r * .5}" ry="10" fill="#2B2147" opacity=".16"/>`;
  if (f > .005) { const y = levelFor(bwInside(), TG_A * f), W_ = clipBelow(bwInside(), y);
    s += `<path d="${polyD(W_)}" fill="url(#e8Wat)" opacity=".88"/>`; const xr = Math.max(...W_.map((p) => p[0])) - 6; s += `<path d="${wavyH(-xr, xr, y, t, 2.5, .07)}" stroke="#fff" stroke-width="5" fill="none"/>`;
    if (o.trace) s += redTrace(polyD(W_.map(([x, yy]) => [x * 1.0, yy - (Math.abs(yy - y) < .5 ? 4 : 0)])), o.trace, 10, o.k || 1); }
  s += `<path d="M${-r - 10} ${-d} A${r + 10} ${d + 10} 0 0 0 ${r + 10} ${-d}" fill="#DDF3FF" fill-opacity=".22" stroke="${GLASS.edge}" stroke-width="7"/>`
    + `<ellipse cx="0" cy="${-d}" rx="${r + 10}" ry="22" fill="none" stroke="${GLASS.edge}" stroke-width="6"/><path d="M${-r + 30} ${-d + 40} Q${-r + 50} ${-d / 3} ${-r * .4} -6" stroke="#fff" stroke-width="9" opacity=".7" fill="none" stroke-linecap="round"/>`
    + `<path d="M-70 4 H70" stroke="${GLASS.edge}" stroke-width="10" stroke-linecap="round"/>`;
  return s; }
// THE POUR (screen units): the bowl at (bx, by) scale k, the glass starting upright at (gx, gy); u 0..1 over the shot: lift and tip the
// glass over the bowl (0 .. .3), pour (.3 .. .85: the water leaves the glass and fills the bowl), back upright and empty (.85 .. 1)
function pourE9(t, u, bx, by, gx, gy, k = 1) { const tip = eio(clamp(u / .3)), f = clamp((u - .3) / .55), pour = u > .3 && u < .87;   // the empty glass stays tipped over the bowl (set upright there it stood inside the bowl)
  const ang = -108 * tip, lip = [-TG.w - 8, -TG.h - 6];                // tips to the LEFT (the left lip over the bowl)
  const lipW = [lerp(gx + k * lip[0], bx + k * 60, eio(clamp(u / .3))), lerp(gy + k * lip[1], by - k * (BW.d + 70), eio(clamp(u / .3)))];
  // the glass's base in the world: lip + R(ang) * (0 - lip) * k
  const a = ang * Math.PI / 180, q = rot8([-lip[0] * k, -lip[1] * k], a), base = [lipW[0] + q[0], lipW[1] + q[1]];
  // the water still in the glass: its inside rotated into the world, clipped below the level that keeps its area
  const ins = tgInside().map((p) => { const r = rot8([(p[0] - lip[0]) * k, (p[1] - lip[1]) * k], a); return [lipW[0] + r[0], lipW[1] + r[1]]; });
  const left = TG_A * k * k * (1 - f), y = levelFor(ins, left), Wg = left > 1 ? clipBelow(ins, y) : [];
  let s = TF(bx, by, k, bowlE9(t, { fill: f }));
  if (pour) { const by0 = by + k * levelFor(bwInside(), TG_A * f), wob_ = 6 * Math.sin(t * 20);
    s += `<path d="M${n2(lipW[0] - 6)} ${n2(lipW[1] + 4)} Q${n2(lipW[0] + 10 + wob_)} ${n2((lipW[1] + by0) / 2)} ${n2(lipW[0] + 4)} ${n2(by0)}" stroke="${WAT.deep}" stroke-width="${n2(26 * k)}" fill="none" stroke-linecap="round" opacity=".85"/><path d="M${n2(lipW[0] - 2)} ${n2(lipW[1] + 10)} Q${n2(lipW[0] + 12 + wob_)} ${n2((lipW[1] + by0) / 2)} ${n2(lipW[0] + 6)} ${n2(by0 - 10)}" stroke="#BFE6FA" stroke-width="${n2(7 * k)}" fill="none" opacity=".7"/>`; }
  if (Wg.length > 2) s += `<path d="${polyD(Wg)}" fill="url(#e8Wat)" opacity=".88"/>`;
  s += `<g transform="translate(${n2(base[0])} ${n2(base[1])}) rotate(${n2(ang)}) scale(${n2(k)})">${tallGlassE9(t, { fill: 0 })}</g>`;
  return s; }

/* ---------------------------------------------------------------- the gas: a small balloon, a big clear box ---------------------------------------------------------------- */
// a clear plastic box with a lid (origin: the bottom centre of the front), w x h, depth d; the inside face rect for the glow
const CB = { w: 760, h: 440, d: 120 };
function clearBoxE9(t, o = {}) { const { w, h, d } = CB, dy = d * .55; let s = "";
  const inner = `M${-w / 2} ${-h} L${-w / 2 + d} ${-h - dy} H${w / 2 + d} V${-dy} L${w / 2} 0 H${-w / 2}Z`;
  s += `<path d="${inner}" fill="#EAF6FF" opacity=".55"/>`;
  if (o.glow) { const g = clamp(o.glow), R = o.R === undefined ? 2000 : o.R;
    s += `<clipPath id="e9BoxC"><path d="${inner}"/></clipPath><g clip-path="url(#e9BoxC)"><circle cx="${n2(o.gx === undefined ? -w / 2 : o.gx)}" cy="${n2(o.gy === undefined ? -h / 2 : o.gy)}" r="${n2(R)}" fill="url(#e9Glow)" opacity="${n2(g)}"/>`
      + (o.full ? `<path d="${inner}" fill="#FFF1A0" opacity="${n2(.42 * clamp(o.full))}"/>` : "")
      + [...Array(5)].map((_, i) => { const y = -h + 70 + i * 80, x = -w / 2 + 60 + ((i * 170 + t * 50) % (w - 100)); return `<path d="M${n2(x)} ${n2(y + 8 * Math.sin(t + i))} q50 -20 100 0 t100 0" stroke="#fff" stroke-width="7" opacity="${n2(.55 * g)}" fill="none" stroke-linecap="round"/>`; }).join("") + `</g>`; }
  s += `<path d="${inner}" fill="none" stroke="${GLASS.edge}" stroke-width="6" stroke-linejoin="round" opacity=".8"/>`
    + `<path d="M${-w / 2} ${-h} L${-w / 2 + d} ${-h - dy} H${w / 2 + d} L${w / 2} ${-h}Z" fill="#DDF3FF" fill-opacity=".35" stroke="${GLASS.edge}" stroke-width="7" stroke-linejoin="round"/>`
    + `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="#DDF3FF" fill-opacity=".18" stroke="${GLASS.edge}" stroke-width="8"/>`
    + `<path d="M${w / 2} ${-h} L${w / 2 + d} ${-h - dy} V${-dy} L${w / 2} 0Z" fill="#DDF3FF" fill-opacity=".25" stroke="${GLASS.edge}" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M${-w / 2 + 30} ${-h + 30} L${-w / 2 + 150} ${-h + 30}" stroke="#fff" stroke-width="10" opacity=".7" stroke-linecap="round"/>`
    // the short tube through the left wall (the balloon's neck goes over it)
    + `<rect x="${-w / 2 - 60}" y="${-h / 2 - 16}" width="90" height="32" rx="8" fill="#E9EEF3" stroke="${P.ink}" stroke-width="5"/>`;
  if (o.trace) s += redTrace(`M${-w / 2 + 6} ${-6} V${-h + 6} L${-w / 2 + d} ${-h - dy + 4} H${w / 2 + d - 6} V${-dy} L${w / 2} ${-6}Z`, o.trace, 10, o.k || 1);
  return s; }
// a small balloon tied over the box's tube (origin: the neck's mouth), size 0..1 (full .. let down), facing left (the knot towards the box)
function balloonE9(t, size = 1) { const z = lerp(.35, 1, size), rx = 120 * z, ry = 140 * z, cx = -40 - rx;
  return `<path d="M0 -14 Q-24 -10 -40 -16 L-40 16 Q-24 10 0 14Z" fill="#D93A55" stroke="${P.ink}" stroke-width="5"/>`
    + `<ellipse cx="${n2(cx)}" cy="0" rx="${n2(rx)}" ry="${n2(ry * (size < .5 ? .7 : 1))}" fill="url(#e9Bal)" stroke="${P.ink}" stroke-width="6"/>`
    + (size < .5 ? `<path d="M${n2(cx - rx * .5)} ${n2(-ry * .2)} q${n2(rx * .3)} ${n2(ry * .2)} ${n2(rx * .6)} 0 M${n2(cx - rx * .3)} ${n2(ry * .25)} q${n2(rx * .25)} ${n2(-ry * .12)} ${n2(rx * .5)} 0" stroke="#9E1F35" stroke-width="4" fill="none"/>` : "")
    + `<ellipse cx="${n2(cx - rx * .35)}" cy="${n2(-ry * .4)}" rx="${n2(rx * .18)}" ry="${n2(ry * .12)}" fill="#fff" opacity=".6"/>`; }

/* ---------------------------------------------------------------- the bicycle tyre and the pump ---------------------------------------------------------------- */
// a bicycle wheel (origin: the hub), R the tyre's outer radius; the valve at the bottom right
function wheelE9(t, R = 300, o = {}) { const tw_ = 48, rr = R - tw_ - 4, va = Math.PI * .7; let s = "";
  s += `<circle r="${R - tw_ / 2}" fill="none" stroke="#2A2A30" stroke-width="${tw_}"/><circle r="${R - 4}" fill="none" stroke="#45454E" stroke-width="6"/>`
    + [...Array(24)].map((_, i) => { const a = i / 24 * Math.PI * 2; return `<path d="M${n2((R - 8) * Math.cos(a))} ${n2((R - 8) * Math.sin(a))} L${n2((R - 22) * Math.cos(a + .05))} ${n2((R - 22) * Math.sin(a + .05))}" stroke="#55555F" stroke-width="5"/>`; }).join("")
    + `<circle r="${rr}" fill="none" stroke="#C9D1D9" stroke-width="16"/><circle r="${rr}" fill="none" stroke="${P.ink}" stroke-width="3" opacity=".5"/>`
    + [...Array(16)].map((_, i) => { const a = i / 16 * Math.PI * 2 + .1; return `<path d="M${n2(26 * Math.cos(a + .3))} ${n2(26 * Math.sin(a + .3))} L${n2(rr * Math.cos(a))} ${n2(rr * Math.sin(a))}" stroke="#9AA4AE" stroke-width="4"/>`; }).join("")
    + `<circle r="34" fill="#C9D1D9" stroke="${P.ink}" stroke-width="6"/><circle r="12" fill="#59616B"/>`;
  const vx = (rr + 4) * Math.cos(va), vy = (rr + 4) * Math.sin(va);
  s += `<g transform="translate(${n2(vx)} ${n2(vy)}) rotate(${n2(va * 180 / Math.PI - 90)})"><rect x="-9" y="-6" width="18" height="44" rx="4" fill="#B0B8C0" stroke="${P.ink}" stroke-width="4"/></g>`;
  if (o.trace) s += redTrace(`M${R + 8} 0 A${R + 8} ${R + 8} 0 1 1 ${-R - 8} 0 A${R + 8} ${R + 8} 0 1 1 ${R + 8} 0`, o.trace, 10, o.k || 1);
  window._E9V = [vx, vy];
  return s; }
// a floor pump (origin: the middle of its foot plate on the floor); stroke 0..1 (the handle down .. up)
function pumpE9(t, stroke = 0) { const hy = -470 - 150 * stroke;
  return `<rect x="-90" y="-16" width="180" height="22" rx="8" fill="#3A3F4A" stroke="${P.ink}" stroke-width="5"/>`
    + `<rect x="-14" y="${n2(hy)}" width="28" height="${n2(-60 - hy)}" fill="#C9D1D9" stroke="${P.ink}" stroke-width="5"/>`
    + `<rect x="-40" y="-430" width="80" height="420" rx="16" fill="#3AA65A" stroke="${P.ink}" stroke-width="6"/><rect x="-26" y="-410" width="12" height="380" fill="#fff" opacity=".25"/>`
    + `<rect x="-36" y="-180" width="72" height="56" rx="28" fill="#fff" stroke="${P.ink}" stroke-width="5"/><path d="M-14 -152 L10 -166" stroke="#E1251B" stroke-width="5"/>`
    + `<rect x="-120" y="${n2(hy - 30)}" width="240" height="38" rx="18" fill="#2A2A30" stroke="${P.ink}" stroke-width="5"/>`; }

/* ---------------------------------------------------------------- the card pictures (1 AIR, 2 WATER, 3 BOTH) ---------------------------------------------------------------- */
// centre (0, 0), about 400 x 300
function syrCard9(t, n) {
  if (n === 1) return TF(10, 0, .5, syrE9(t, { push: 0 }));
  if (n === 2) return TF(10, 0, .5, syrE9(t, { water: true }));
  return TF(10, -62, .42, syrE9(t, {})) + TF(10, 70, .42, syrE9(t, { water: true })); }
