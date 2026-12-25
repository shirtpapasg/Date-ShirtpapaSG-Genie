// ep8art.js: P4 EP8 Explained "What Is Matter? Is Air Matter?" (29 Nov 2026): the code art of the episode (no new paintings).
// Loaded after ep7art.js. Everything here is a plain object drawn in code (no faces, no voices):
//   cupE8     a clear glass tumbler (upright, or upside down); o.tissue: a crumpled dry tissue stuck in its base
//   tankE8    a clear glass tank of water on a stand (front view); o.cup: the cup held upside down and pushed straight under by a hand,
//             the water stopping JUST INSIDE THE RIM (the real test: the air is squeezed a little), the AIR above it (o.airLit, o.airTrace),
//             the tissue dry at the top; o.ang tilts the cup: a bubble of air escapes under the raised rim and the water rises inside
//   airPocket the inside of the cup for the ride (the base and the tissue at the top, a tissue hammock the trio stand in, the glass walls,
//             the wobbly water floor far below; o.ang tilts it, o.rise lifts the water, o.wet soaks the tissue)
//   blockE8 (a wooden block), glassE8 (a glass of water), balanceE8 (a two-pan school balance), ballE8 (a ball: pumped or flat),
//   torchE8, bookE8, tissueCard8 (the three card pictures: wet, floating, dry)
const GLASS = { fill: "#DDF3FF", edge: "#5E95B8", hi: "#FFFFFF" }, WAT = { top: "#8FD3F5", deep: "#3C97D3", edge: "#2B6F9E" }, AIRC = "#F6FCFF";
const TIS = { dry: "#FFFFFF", dryLine: "#8E9BAA", wet: "#B4CEDD", wetLine: "#6D90A8" };
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + `<linearGradient id="e8Wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${WAT.top}"/><stop offset="1" stop-color="${WAT.deep}"/></linearGradient>`
  + `<linearGradient id="e8Wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E9B871"/><stop offset="1" stop-color="#C98B45"/></linearGradient>`
  + `<radialGradient id="e8Ball" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFB45E"/><stop offset=".65" stop-color="#F07A1E"/><stop offset="1" stop-color="#B9530C"/></radialGradient>`
  + `<radialGradient id="e8BallF" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#E9A45E"/><stop offset=".7" stop-color="#C8681F"/><stop offset="1" stop-color="#8E4A12"/></radialGradient>`
  + `<linearGradient id="e8Beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF6B0" stop-opacity=".85"/><stop offset="1" stop-color="#FFF6B0" stop-opacity=".12"/></linearGradient>`
  + `<radialGradient id="e8Air" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E4F5FF"/></radialGradient>`)(window.XDEFSE4C);

/* ---------------------------------------------------------------- small geometry ---------------------------------------------------------------- */
const rot8 = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; };
const polyD = (P) => P.map((p, i) => (i ? "L" : "M") + n2(p[0]) + " " + n2(p[1])).join(" ") + "Z";
// clip a polygon to the half-plane y <= yc (Sutherland-Hodgman, one edge): the part ABOVE a horizontal line
function clipAbove(P, yc) { const out = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], ia = a[1] <= yc, ib = b[1] <= yc;
  if (ia) out.push(a); if (ia !== ib) { const f = (yc - a[1]) / (b[1] - a[1]); out.push([a[0] + f * (b[0] - a[0]), yc]); } } return out; }
const wavyH = (x0, x1, y, t, amp = 5, k = .03, sp = 2.2) => { let d = ""; for (let x = x0; x <= x1 + .1; x += 12) d += (x === x0 ? "M" : "L") + n2(x) + " " + n2(y + amp * Math.sin(x * k + t * sp) + amp * .5 * Math.sin(x * k * 2.3 - t * sp * 1.4)); return d; };

/* ---------------------------------------------------------------- the cup and the tissue ---------------------------------------------------------------- */
// cup units: the rim (the open end) half-width R, the base half-width B, height H; the base glass bt thick
const CUP = { R: 100, B: 80, H: 250, bt: 20, w: 7 };
// the inside of the cup as a polygon, in cup units with the RIM at y = 0: upright: the inside goes up (y < 0) to the base at -H... the
// glass is drawn the same way either way: inv = true puts the base at the TOP (y = -H) and the open rim at the bottom (y = 0)
const cupInside = (inv) => { const { R, B, H, bt, w } = CUP; return inv ? [[-R + w, 0], [R - w, 0], [B - w, -H + bt], [-B + w, -H + bt]] : [[-R + w, -H], [R - w, -H], [B - w, -bt], [-B + w, -bt]]; };
// a crumpled tissue (a soft white wad with creases), centre (0, 0), width w; o.wet 0..1 (greyer, sagging, drips)
function tissueWad(w = 140, o = {}) { const wet = clamp(o.wet || 0), h = w * .46 * (1 - .25 * wet), col = wet > .5 ? TIS.wet : TIS.dry, ln = wet > .5 ? TIS.wetLine : TIS.dryLine;
  const pts = []; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, r = 1 + .1 * Math.sin(i * 2.7) + .06 * Math.cos(i * 5.1); pts.push([Math.cos(a) * w * .5 * r, Math.sin(a) * h * .5 * r]); }
  let s = `<path d="${polyD(pts)}" fill="${col}" stroke="${ln}" stroke-width="${n2(w * .028)}" stroke-linejoin="round"/>`;
  if (wet > 0 && wet <= .5) s += OP(wet * 2, `<path d="${polyD(pts)}" fill="${TIS.wet}"/>`);
  s += [[-.28, -.1, .22], [.05, .08, .26], [.25, -.12, .18], [-.05, -.2, .14]].map(([x, y, l]) => `<path d="M${n2(w * (x - l / 2))} ${n2(h * y)} q${n2(w * l / 2)} ${n2(-h * .18)} ${n2(w * l)} ${n2(h * .05)}" stroke="${ln}" stroke-width="${n2(w * .02)}" fill="none" stroke-linecap="round"/>`).join("");
  if (wet > .6) s += [-.2, .15].map((x, i) => `<path d="M${n2(w * x)} ${n2(h * .45)} q${n2(w * .03)} ${n2(h * .3)} 0 ${n2(h * .38)} q${n2(-w * .03)} ${n2(-h * .08)} 0 ${n2(-h * .38)}" fill="${WAT.top}" stroke="${WAT.edge}" stroke-width="2" opacity="${n2((wet - .6) * 2.5)}"/>`).join("");
  return s; }
// the glass of the cup (cup units, the rim at y = 0): a pale clear body, a darker edge line, two white highlights, the thick base
function cupGlass(inv, o = {}) { const { R, B, H, bt } = CUP, sg = inv ? 1 : -1, yb = inv ? -H : -H;
  // outline: the rim at y = 0 (inv: the open end at the bottom), the base at y = -H
  const out = inv ? [[-R, 0], [-B, -H], [B, -H], [R, 0]] : [[-B, 0], [-R, -H], [R, -H], [B, 0]];
  const body = `<path d="M${out.map((p) => n2(p[0]) + " " + n2(p[1])).join(" L")}" fill="${GLASS.fill}" fill-opacity="${o.op === undefined ? .28 : o.op}" stroke="${GLASS.edge}" stroke-width="7" stroke-linejoin="round"/>`;
  const base = inv ? `<path d="M${-B} ${-H} H${B} L${B - 2} ${-H + bt} H${-B + 2}Z" fill="#CFE9F7" stroke="${GLASS.edge}" stroke-width="5" opacity=".9"/>` : `<path d="M${-B} 0 H${B} L${B + 2} ${-bt} H${-B - 2}Z" fill="#CFE9F7" stroke="${GLASS.edge}" stroke-width="5" opacity=".9"/>`;
  const hiL = inv ? `<path d="M${-R + 22} -16 L${-B + 18} ${-H + 30}" stroke="#fff" stroke-width="10" opacity=".75" stroke-linecap="round"/><path d="M${-R + 44} -30 L${-B + 36} ${-H + 80}" stroke="#fff" stroke-width="4" opacity=".55" stroke-linecap="round"/>`
    : `<path d="M${-B + 18} -30 L${-R + 22} ${-H + 16}" stroke="#fff" stroke-width="10" opacity=".75" stroke-linecap="round"/><path d="M${-B + 36} -80 L${-R + 44} ${-H + 30}" stroke="#fff" stroke-width="4" opacity=".55" stroke-linecap="round"/>`;
  const rim = inv ? `<path d="M${-R} 0 H${R}" stroke="${GLASS.edge}" stroke-width="9" stroke-linecap="round"/>` : `<ellipse cx="0" cy="${-H}" rx="${R}" ry="14" fill="none" stroke="${GLASS.edge}" stroke-width="6"/>`;
  return body + base + hiL + rim; }
// an upright cup on a table (origin: the base centre on the table), o.tissue (a dry tissue at the bottom), o.glow (a scan glow)
function cupE8(t, o = {}) { const { B, bt } = CUP;
  return `<ellipse cx="0" cy="4" rx="${B + 30}" ry="12" fill="#2B2147" opacity=".18"/>` + (o.tissue ? TF(0, -bt - 30, 1, tissueWad(130, {})) : "") + cupGlass(false, o)
    + (o.glow ? `<path d="M${-CUP.B} 0 L${-CUP.R} ${-CUP.H} H${CUP.R} L${CUP.B} 0Z" fill="#7CFFC4" opacity="${n2(.25 * o.glow)}"/>` : ""); }

/* ---------------------------------------------------------------- the tank with the cup pushed under ---------------------------------------------------------------- */
// tank units: origin at the bottom centre of the tank; inner width 2 * TK.W, the water surface at y = -TK.S, the glass top at -TK.H
const TK = { W: 400, H: 560, S: 470 };
// the hand that holds the cup down (a child's hand from above: the forearm, the palm on the cup's base, four fingers over its edge)
function handE8(k = 1) { const sk = "#F2C39B", ln = "#9C6A4A";
  return TF(0, 0, k, `<path d="M-46 -260 L-52 -60 Q-60 -8 -20 0 H40 Q70 -6 62 -54 L52 -260Z" fill="${sk}" stroke="${ln}" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M-50 -268 H54 L58 -300 H-54Z" fill="#5AA0E8" stroke="${P.ink}" stroke-width="6"/>`
    + [-34, -11, 12, 35].map((x) => `<path d="M${x} -40 q-3 34 4 52" stroke="${ln}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("")); }
// the tank. o: cup (draw the cup upside down, pushed under), cx/ry (the cup's rim centre, tank units), ang (deg, the cup tilts; + = the
// right side of the rim rises), air (the inner water surface above the rim: how far, units; default 22 = just inside the rim),
// airLit 0..1 (the air glows), airTrace 0..1 (a red trace round the air), lvlTrace 0..1 (a red trace along the inner water surface),
// wet 0..1 (the tissue), bub (0..1: a bubble of air leaving under the raised rim), hand (default true), stand (default true)
function tankE8(t, o = {}) { const { W, H, S } = TK, cx = o.cx || 0, ry = o.ry === undefined ? -175 : o.ry, a = (o.ang || 0) * Math.PI / 180;
  let s = "";
  if (o.stand !== false) s += `<rect x="${-W - 40}" y="0" width="${2 * W + 80}" height="34" rx="8" fill="#8C96A2" stroke="${P.ink}" stroke-width="6"/>`;
  // the tank's back glass, the water
  s += `<rect x="${-W}" y="${-H}" width="${2 * W}" height="${H}" fill="${GLASS.fill}" opacity=".35"/>`;
  s += `<path d="${wavyH(-W, W, -S, t, 5)} L${W} 0 L${-W} 0Z" fill="url(#e8Wat)" opacity=".82"/>`;
  s += [...Array(6)].map((_, i) => { const x = -W + 60 + i * 130 + 20 * Math.sin(t * .7 + i), y = -60 - 60 * hash(i, 4); return `<path d="M${n2(x)} ${n2(y)} q30 -14 60 0" stroke="#fff" stroke-width="5" opacity=".25" fill="none" stroke-linecap="round"/>`; }).join("");
  if (o.cup) {
    const pt = (p) => { const q = rot8(p, a); return [cx + q[0], ry + q[1]]; };
    const inside = cupInside(true).map(pt), rimL = pt([-CUP.R, 0]), rimR = pt([CUP.R, 0]), hi = Math.min(rimL[1], rimR[1]);
    const lvl = (o.lvl !== undefined ? o.lvl : hi - (o.air === undefined ? 22 : o.air));                 // the inner water surface (tank units)
    const air = clipAbove(inside, lvl);
    // the air in the cup (no water above the inner surface)
    if (air.length > 2) s += `<path d="${polyD(air)}" fill="url(#e8Air)"/>` + (o.airLit ? `<path d="${polyD(air)}" fill="#FFF3A0" opacity="${n2(.55 * o.airLit)}"/>` : "");
    // the inner water surface (it ripples a little)
    if (air.length > 2) { const xs = air.filter((p) => Math.abs(p[1] - lvl) < .5).map((p) => p[0]); if (xs.length >= 2) s += `<path d="${wavyH(Math.min(...xs), Math.max(...xs), lvl, t, 2.2, .06)}" stroke="${WAT.edge}" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
    // the tissue stuck in the base
    { const b = pt([0, -CUP.H + CUP.bt + 34]); s += `<g transform="translate(${n2(b[0])} ${n2(b[1])}) rotate(${n2(o.ang || 0)}) scale(1 -1)">${tissueWad(130, { wet: o.wet || 0 })}</g>`; }
    // the glass
    s += `<g transform="translate(${n2(cx)} ${n2(ry)}) rotate(${n2(o.ang || 0)})">${cupGlass(true, { op: .18 })}</g>`;
    // the escaping bubble (under the raised rim, then up to the surface)
    if (o.bub > 0) { const side = rimL[1] < rimR[1] ? rimL : rimR, sd = side === rimL ? -1 : 1, u = clamp(o.bub), bx = side[0] + sd * (14 + 30 * u), by = lerp(side[1] + 6, -S + 10, ei(u)), r = 26 + 12 * Math.sin(u * Math.PI);
      s += `<ellipse cx="${n2(bx)}" cy="${n2(by)}" rx="${n2(r * 1.1)}" ry="${n2(r)}" fill="#F4FBFF" stroke="${WAT.edge}" stroke-width="4"/><ellipse cx="${n2(bx - r * .35)}" cy="${n2(by - r * .35)}" rx="${n2(r * .25)}" ry="${n2(r * .16)}" fill="#fff"/>`;
      for (let k = 0; k < 3; k++) { const v = clamp(u * 1.4 - k * .25); if (v > 0 && v < 1) s += `<circle cx="${n2(side[0] + sd * (40 + 16 * k))}" cy="${n2(lerp(side[1], -S + 8, v))}" r="${8 - k * 2}" fill="#F4FBFF" stroke="${WAT.edge}" stroke-width="3"/>`; } }
    if (o.airTrace) s += redTrace(polyD(air), o.airTrace, 10, o.k || 1);
    if (o.lvlTrace) { const xs = air.filter((p) => Math.abs(p[1] - lvl) < .5).map((p) => p[0]); if (xs.length >= 2) s += redTrace(`M${n2(Math.min(...xs) + 4)} ${n2(lvl)} H${n2(Math.max(...xs) - 4)}`, o.lvlTrace, 10, o.k || 1); }
    if (o.rod) { const b = pt([0, -CUP.H]); s += `<rect x="${-W - 30}" y="${-H - 26}" width="${2 * W + 60}" height="26" rx="8" fill="#C9A36B" stroke="${P.ink}" stroke-width="6"/><rect x="${n2(b[0] - 12)}" y="${-H}" width="24" height="${n2(b[1] + H - 14)}" fill="#A9B3BD" stroke="${P.ink}" stroke-width="5"/><rect x="${n2(b[0] - 40)}" y="${n2(b[1] - 18)}" width="80" height="18" rx="6" fill="#59616B"/>`; }
    else if (o.hand !== false) { const b = pt([0, -CUP.H]); s += `<g transform="translate(${n2(b[0])} ${n2(b[1])}) rotate(${n2(o.ang || 0)})">${handE8(1)}</g>`; }
    window._E8 = { lvl, air, rimL, rimR };
  }
  // the front glass: edges, a highlight, the top rim
  s += `<rect x="${-W}" y="${-H}" width="${2 * W}" height="${H}" fill="none" stroke="${GLASS.edge}" stroke-width="10" stroke-linejoin="round"/>`
    + `<path d="M${-W + 30} ${-H + 40} V-40" stroke="#fff" stroke-width="12" opacity=".5" stroke-linecap="round"/><path d="M${W - 34} ${-H + 60} V-120" stroke="#fff" stroke-width="6" opacity=".4" stroke-linecap="round"/>`
    + `<path d="${wavyH(-W, W, -S, t, 5)}" stroke="#fff" stroke-width="5" opacity=".7" fill="none"/>`;
  return s; }

/* ---------------------------------------------------------------- the ride: inside the air in the cup ---------------------------------------------------------------- */
// screen units (1920 x 1080), the camera inside the cup looking across: the cup's base and the tissue at the top, the glass walls left and
// right (narrower at the top: the cup is upside down), a tissue HAMMOCK (a loose fold of the tissue hanging down) the trio stand in, the air
// all round them, the water surface far below like a wobbly floor (it ripples). o: ang (deg: the whole cup tilts about the frame centre;
// the water stays level), rise 0..1 (the water rushes up into the cup), wet 0..1, lit 0..1 (the air glows), hamY (the hammock's lowest y)
const HAM = { x0: 470, x1: 1450, y: 730 };
const hamTop = (x) => HAM.y - (HAM.y - 70) * ((x - 960) / 490) ** 2;
function airPocket(t, o = {}) { const ang = o.ang || 0, rise = clamp(o.rise || 0), wet = clamp(o.wet || 0), wy = lerp(o.floor || 960, o.top || 330, eio(rise));
  let inner = "";                        // the water outside the glass (seen through it)
  // the inside of the cup: the air (a soft glow), the glass walls (tapered), the base at the top
  const yb = o.rimY || 1240, IN = [[260 - 140 * (yb - 1240) / 1280, yb], [1660 + 140 * (yb - 1240) / 1280, yb], [1520, -40], [400, -40]];   // the inside of the cup (down to the rim, if it shows)
  inner += `<path d="${polyD(IN)}" fill="#DDF0FB"/>` + (o.lit ? `<path d="${polyD(IN)}" fill="#FFF3A0" opacity="${n2(.55 * o.lit)}"/>` : "")
    + [...Array(9)].map((_, i) => { const x = 520 + (i % 3) * 340 + 40 * Math.sin(t * .6 + i), y = 260 + Math.floor(i / 3) * 300 + 20 * Math.sin(t * .8 + i * 2); return `<path d="M${n2(x)} ${n2(y)} q40 -18 80 0 t80 0" stroke="#fff" stroke-width="7" fill="none" opacity=".55" stroke-linecap="round"/>`; }).join("");
  inner += `<path d="M260 1240 L400 -40" stroke="${GLASS.edge}" stroke-width="22"/><path d="M1660 1240 L1520 -40" stroke="${GLASS.edge}" stroke-width="22"/><path d="M300 1180 L428 20" stroke="#fff" stroke-width="10" opacity=".6"/><path d="M1620 1180 L1494 20" stroke="#fff" stroke-width="6" opacity=".5"/>`;
  inner += `<rect x="380" y="-140" width="1160" height="120" fill="#CFE9F7" stroke="${GLASS.edge}" stroke-width="10"/>`;
  // the tissue wad pressed into the base, and the hammock fold hanging from it (a thin fold: its top edge hamTop(x), the trio stand on it)
  const wc = wet > .5 ? TIS.wet : TIS.dry, wl = wet > .5 ? TIS.wetLine : TIS.dryLine, sag = 40 * wet;
  inner += `<path d="M420 -20 Q520 120 640 60 Q760 150 900 70 Q1040 160 1180 70 Q1320 140 1500 -20Z" fill="${wc}" stroke="${wl}" stroke-width="8" stroke-linejoin="round"/>`;
  { const top = [], bot = []; for (let x = HAM.x0; x <= HAM.x1 + .1; x += 20) { const y = hamTop(x) + sag * Math.sin(Math.PI * (x - HAM.x0) / (HAM.x1 - HAM.x0)); top.push([x, y]); bot.unshift([x, y + 46 + 30 * Math.sin(Math.PI * (x - HAM.x0) / (HAM.x1 - HAM.x0))]); }
    const d = polyD([...top, ...bot]); inner += `<path d="${d}" fill="#9FB4C4" opacity=".35" transform="translate(0 18)"/><path d="${d}" fill="${wc}" stroke="${wl}" stroke-width="10" stroke-linejoin="round"/>` + (wet > 0 && wet <= .5 ? OP(wet * 1.6, `<path d="${d}" fill="${TIS.wet}" opacity=".7"/>`) : "")
      + [[560, 40], [700, 60], [1220, 60], [1360, 40], [960, 70]].map(([x, dy]) => `<path d="M${x - 40} ${n2(hamTop(x) + dy + sag)} q40 -16 80 4" stroke="${wl}" stroke-width="6" fill="none" stroke-linecap="round"/>`).join("")
      + `<path d="M${HAM.x0} 70 Q${HAM.x0 - 20} 30 ${HAM.x0 + 40} 40 M${HAM.x1} 70 Q${HAM.x1 + 20} 30 ${HAM.x1 - 40} 40" stroke="${wl}" stroke-width="8" fill="none"/>`; }
  if (o.rimY) { const ry = o.rimY; inner += `<path d="M${n2(IN[0][0] - 90)} ${ry} H${n2(IN[0][0] + 40)} M${n2(IN[1][0] - 40)} ${ry} H${n2(IN[1][0] + 90)}" stroke="${GLASS.edge}" stroke-width="26" stroke-linecap="round"/>`; }
  let bubS = "";
  if (o.bub > 0 && o.rimY) { const u = clamp(o.bub), a8 = ang * Math.PI / 180, q = rot8([300 - 960, o.rimY - 540], a8), rx0 = 960 + q[0], ry0 = 540 + q[1], bx = rx0 - 30 - 230 * eo(clamp(u * 1.6)), by = ry0 + 30 - 520 * ei(clamp(u * 1.4 - .35)), r = 95 + 35 * Math.sin(Math.PI * clamp(u * 1.2));
    bubS += `<ellipse cx="${n2(bx)}" cy="${n2(by)}" rx="${n2(r * 1.25)}" ry="${n2(r)}" fill="#F4FBFF" stroke="${WAT.edge}" stroke-width="7"/><ellipse cx="${n2(bx - r * .4)}" cy="${n2(by - r * .35)}" rx="${n2(r * .3)}" ry="${n2(r * .18)}" fill="#fff"/>`; }
  // outside the glass: the cup is under the water, so it is all water there (a deeper blue, soft light rays)
  let s = `<rect x="-1200" y="-1200" width="4320" height="3480" fill="#7FC2E8"/>` + [...Array(5)].map((_, i) => `<path d="M${-300 + i * 520} -1200 l300 0 l-500 3400 l-300 0Z" fill="#fff" opacity=".07"/>`).join("") + `<g transform="rotate(${n2(ang)} 960 540)">${inner}</g>`;
  const a8i = ang * Math.PI / 180, INr = IN.map((p) => { const q = rot8([p[0] - 960, p[1] - 540], a8i); return [960 + q[0], 540 + q[1]]; }), cid = "apIn" + Math.round(Math.abs(ang) * 100) + "_" + Math.round(wy);
  // the water (level, whatever the cup does), seen from inside: a bright surface line, the deep blue below
  s += `<clipPath id="${cid}"><path d="${polyD(INr)}"/></clipPath><g clip-path="url(#${cid})"><path d="${wavyH(-1200, 3120, wy, t, 9, .012, 1.8)} L3120 2600 L-1200 2600Z" fill="url(#e8Wat)" opacity=".95"/>` + `<path d="${wavyH(-1200, 3120, wy, t, 9, .012, 1.8)}" stroke="#fff" stroke-width="8" fill="none" opacity=".75"/>`
    + [...Array(7)].map((_, i) => `<path d="${wavyH(120 + i * 250, 260 + i * 250, wy + 50 + 30 * (i % 3), t + i, 4, .05, 2.5)}" stroke="#fff" stroke-width="4" fill="none" opacity=".3"/>`).join("") + `</g>`;
  s += `<g transform="rotate(${n2(ang)} 960 540)"><path d="M${n2(IN[0][0])} ${n2(IN[0][1])} L400 -40 M${n2(IN[1][0])} ${n2(IN[1][1])} L1520 -40" stroke="${GLASS.edge}" stroke-width="22"/></g>`;
  s += bubS + (o.extra || "");
  return o.view ? `<g transform="translate(960 540) scale(${n2(o.view[0])}) translate(${n2(-o.view[1])} ${n2(-o.view[2])})">${s}</g>` : s; }
// a set point -> the screen through a view [z, cx, cy]
const apPt = (p, v) => v ? [960 + v[0] * (p[0] - v[1]), 540 + v[0] * (p[1] - v[2])] : p;
// the trio standing in the hammock (screen units): their feet on the fold; o.poses, o.h, o.cast
const hamFeet = (x, wet = 0) => hamTop(x) + 10 + 40 * wet * Math.sin(Math.PI * clamp((x - HAM.x0) / (HAM.x1 - HAM.x0)));

/* ---------------------------------------------------------------- the ZOOM IN! objects ---------------------------------------------------------------- */
// a wooden block (a cube in a 3/4 view; origin: the bottom centre), size s
function blockE8(s = 200, o = {}) { const d = s * .32, col = o.col || "url(#e8Wood)";
  return `<path d="M${-s / 2} 0 V${-s} L${-s / 2 + d} ${-s - d} H${s / 2 + d} V${-d} L${s / 2} 0Z" fill="#B97A3A" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`
    + `<rect x="${-s / 2}" y="${-s}" width="${s}" height="${s}" fill="${col}" stroke="${P.ink}" stroke-width="7"/>`
    + `<path d="M${-s / 2} ${-s} L${-s / 2 + d} ${-s - d} H${s / 2 + d} L${s / 2} ${-s}Z" fill="#F3CB8C" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`
    + [.25, .5, .72].map((f) => `<path d="M${-s / 2 + 10} ${-s * f} q${s * .3} ${-s * .06} ${s * .5} 0 t${s * .45} ${s * .04}" stroke="#A8692F" stroke-width="4" fill="none" opacity=".7"/>`).join(""); }
// a glass of water on the table (origin: the base centre)
function glassE8(t, k = 1) { const { B, R, H } = CUP, wl = -H * .78;
  return TF(0, 0, k, `<ellipse cx="0" cy="4" rx="${B + 30}" ry="12" fill="#2B2147" opacity=".18"/><path d="M${-B + 4} -6 L${-R + 10 + (R - B) * .22} ${wl} H${R - 10 - (R - B) * .22} L${B - 4} -6Z" fill="url(#e8Wat)" opacity=".85"/>`
    + `<path d="${wavyH(-R + 12 + (R - B) * .22, R - 12 - (R - B) * .22, wl, t, 2.5, .08)}" stroke="#fff" stroke-width="5" fill="none"/>` + cupGlass(false, { op: .15 })); }
// a two-pan school balance (origin: the base centre on the table). tilt (deg, + = the RIGHT pan goes down); L, R: svg on each pan
// (drawn with the pan's top centre at 0, 0); o.trace 0..1: a red trace along the beam; o.k (the scale it is drawn at, for the trace)
const BAL = { post: 430, arm: 330, hang: 210, pan: 130 };
function balanceE8(t, tilt, L = "", R = "", o = {}) { const { post, arm, hang, pan } = BAL, a = tilt * Math.PI / 180, py = -post;
  const ends = [-1, 1].map((sd) => [sd * arm * Math.cos(a), py + sd * arm * Math.sin(a)]);
  let s = `<path d="M-150 0 Q-150 -40 -60 -48 H60 Q150 -40 150 0Z" fill="#7E8B96" stroke="${P.ink}" stroke-width="7"/><rect x="-16" y="${py}" width="32" height="${post - 44}" fill="#A9B3BD" stroke="${P.ink}" stroke-width="6"/>`;
  // the scale and the pointer (straight down when level)
  s += `<path d="M-60 ${py + 150} A110 110 0 0 0 60 ${py + 150}" stroke="${P.ink}" stroke-width="5" fill="none"/><path d="M0 ${py + 150} v14" stroke="${P.ink}" stroke-width="6"/>`
    + `<path d="M0 ${py} L${n2(-130 * Math.sin(a))} ${n2(py + 130 * Math.cos(a))}" stroke="#E1251B" stroke-width="7" stroke-linecap="round"/>`;
  for (const [i, [ex, ey]] of ends.entries()) { const pyb = ey + hang;
    s += `<path d="M${n2(ex)} ${n2(ey)} L${n2(ex - pan)} ${n2(pyb)} M${n2(ex)} ${n2(ey)} L${n2(ex + pan)} ${n2(pyb)} M${n2(ex)} ${n2(ey)} V${n2(pyb)}" stroke="#59616B" stroke-width="4" opacity=".8"/>`
      + `<path d="M${n2(ex - pan - 10)} ${n2(pyb)} Q${n2(ex)} ${n2(pyb + 60)} ${n2(ex + pan + 10)} ${n2(pyb)}Z" fill="#D6DCE2" stroke="${P.ink}" stroke-width="6"/>`
      + `<g transform="translate(${n2(ex)} ${n2(pyb)})">${i === 0 ? L : R}</g>`; }
  const beam = `M${n2(ends[0][0])} ${n2(ends[0][1])} L${n2(ends[1][0])} ${n2(ends[1][1])}`;
  s += `<path d="${beam}" stroke="${P.ink}" stroke-width="26" stroke-linecap="round"/><path d="${beam}" stroke="#C9D1D9" stroke-width="14" stroke-linecap="round"/><circle cx="0" cy="${py}" r="20" fill="#FFC83A" stroke="${P.ink}" stroke-width="6"/>`;
  if (o.trace) s += redTrace(beam, o.trace, 10, o.k || 1);
  window._BAL = { ends, py, hang };
  return s; }
// a rubber ball: pumped (round, shiny, firm) or flat (the same ball with the air let out: squashed, creased, a dent), sitting on y = 0
function ballE8(t, flat = false, r = 80) {
  if (!flat) return `<circle cx="0" cy="${-r}" r="${r}" fill="url(#e8Ball)" stroke="${P.ink}" stroke-width="7"/><path d="M${-r} ${-r} Q0 ${-r * .7} ${r} ${-r}" stroke="${P.ink}" stroke-width="5" fill="none"/><path d="M0 ${-2 * r} Q${-r * .35} ${-r} 0 0" stroke="${P.ink}" stroke-width="5" fill="none"/><path d="M0 ${-2 * r} Q${r * .35} ${-r} 0 0" stroke="${P.ink}" stroke-width="5" fill="none"/><ellipse cx="${-r * .4}" cy="${-r * 1.45}" rx="${r * .22}" ry="${r * .13}" fill="#fff" opacity=".7"/>`;
  return `<path d="M${-r * 1.2} 0 C${-r * 1.25} ${-r * .7} ${-r * .75} ${-r * 1.0} ${-r * .35} ${-r * .95} Q0 ${-r * .7} ${r * .35} ${-r * .95} C${r * .75} ${-r * 1.0} ${r * 1.25} ${-r * .7} ${r * 1.2} 0Z" fill="url(#e8BallF)" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M${-r * 1.05} ${-r * .45} Q0 ${-r * .3} ${r * 1.05} ${-r * .45}" stroke="${P.ink}" stroke-width="5" fill="none"/><path d="M${-r * .35} ${-r * .93} Q${-r * .55} ${-r * .45} ${-r * .25} 0 M${r * .35} ${-r * .93} Q${r * .55} ${-r * .45} ${r * .25} 0" stroke="${P.ink}" stroke-width="5" fill="none"/>`
    + `<path d="M${-r * .2} ${-r * .78} q${r * .2} ${r * .12} ${r * .4} 0 M${-r * .8} ${-r * .2} q${r * .15} ${-r * .12} ${r * .3} ${-r * .05} M${r * .55} ${-r * .2} q${r * .15} ${-r * .1} ${r * .3} ${r * .02}" stroke="${P.ink}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>`; }
// a torch (FACES: right: the lit end at +x), origin at its back end; o.on: the beam (a soft cone towards +x, length L, spread)
function torchE8(t, o = {}) { const L = o.L || 900, sp = o.sp || 260;
  return (o.on ? `<path d="M150 -34 L${150 + L} ${-sp} L${150 + L} ${sp} L150 34Z" fill="url(#e8Beam)" opacity="${n2(.85 + .1 * Math.sin(t * 6))}"/>` : "")
    + `<rect x="0" y="-30" width="120" height="60" rx="14" fill="#3A6FD8" stroke="${P.ink}" stroke-width="6"/><path d="M110 -40 L150 -50 V50 L110 40Z" fill="#9FB7C8" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`
    + `<rect x="34" y="-42" width="30" height="14" rx="5" fill="#FFC83A" stroke="${P.ink}" stroke-width="4"/><path d="M150 -46 V46" stroke="#FFF6B0" stroke-width="8"/>`; }
// a book standing upright (origin: the bottom centre), w x h; o.col
function bookE8(w = 150, h = 210, o = {}) { const col = o.col || "#E1453A";
  return `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="8" fill="${col}" stroke="${P.ink}" stroke-width="7"/><rect x="${-w / 2 + 14}" y="${-h + 4}" width="12" height="${h - 8}" fill="#fff" opacity=".35"/>`
    + `<rect x="${-w / 2 + 40}" y="${-h + 40}" width="${w - 64}" height="44" rx="6" fill="#FFF8EA" stroke="${P.ink}" stroke-width="4"/>` + T(12, -h + 72, "SCIENCE", 22, P.ink); }

/* ---------------------------------------------------------------- the card pictures and the hook ---------------------------------------------------------------- */
// the card pictures (centre 0, 0; about 400 x 300): 1 a soaked tissue dripping; 2 a tissue floating on water; 3 a dry, fluffy tissue
function tissueCard8(t, n) {
  if (n === 1) return `<rect x="-220" y="60" width="440" height="100" fill="url(#e8Wat)" opacity=".5"/>` + TF(0, -20, 2.4, tissueWad(120, { wet: 1 }))
    + [-70, 0, 70].map((x, i) => { const v = ((t * .8 + i * .33) % 1); return `<path d="M${x} ${n2(40 + 80 * v)} q10 18 0 26 q-10 -8 0 -26" fill="${WAT.top}" stroke="${WAT.edge}" stroke-width="3" opacity="${n2(1 - v)}"/>`; }).join("");
  if (n === 2) return `<path d="${wavyH(-230, 230, 40, t, 5)} L230 170 L-230 170Z" fill="url(#e8Wat)" opacity=".85"/>` + TF(0, 22 + 4 * Math.sin(t * 2), 2.2, tissueWad(120, { wet: .4 }), 3 * Math.sin(t * 1.5))
    + `<path d="${wavyH(-230, 230, 40, t, 5)}" stroke="#fff" stroke-width="5" fill="none"/>`;
  return TF(0, 0, 2.6, tissueWad(120, {})) + [[-140, -70], [130, -60], [150, 60], [-120, 70]].map(([x, y], i) => { const k = .6 + .4 * Math.sin(t * 3 + i * 1.7); return `<path d="M${x} ${y - 18 * k} L${x + 5 * k} ${y - 5 * k} L${x + 18 * k} ${y} L${x + 5 * k} ${y + 5 * k} L${x} ${y + 18 * k} L${x - 5 * k} ${y + 5 * k} L${x - 18 * k} ${y} L${x - 5 * k} ${y - 5 * k}Z" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>`; }).join(""); }
