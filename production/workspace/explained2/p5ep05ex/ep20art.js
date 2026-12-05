// ep20art.js: P4 EP20 Explained "Heat Flow: Does Cold Flow?" (30 Nov 2026): the code art of the episode (no new paintings). Loaded after
// ep19art.js (it reuses heatLine19 / heatOut19 / heatIn19, potE19, vessel19, thermoE18, redTrace, partTag, iceCube, sunE17, the palette).
// Everything is a plain object drawn in code (no faces, no voices). THE SCIENCE PICTURES (P4, the book's Ch 7 Effects of Heat): heat flows
// from an object with a higher temperature to an object with a lower temperature until both have the same temperature, then it stops; cold
// does not flow (NOTHING is ever drawn flowing out of the ice or out of the cold water: every heat line goes from the hotter thing into the
// colder one); the paw loses heat to the ice (so it feels cold) and the ice gains heat and starts to melt (drops); the data logger set-up
// is the book's: a metal cup of hot water standing in a clear plastic box of cold water, a temperature sensor in each, joined to a data
// logger; its line graph: the hot line falls from 60 °C, the cold line rises from 20 °C, they meet at 38 °C and stay level (no more heat
// flow); a source of heat is an object with a higher temperature than its surroundings (the flame, the hot tea, the Sun: heat lines out in
// all directions); no particles; every reading drawn is a reading said (60, 20, 25, 30, 50, 45, 38), never a flicker of made-up numbers.
//   iceCube20       a big ice cube (front, top and side faces, a shine; o.melt rounds its corners a little), origin its centre
//   heldIce20       the ice cube between Basil's paws, drawn INSIDE his painting's transform (lib.js buddy0 o.held: sprite pixels), drops
//                   falling from it; only on his sitting (talking) paintings, whose paws meet in front of his tummy
//   iceBowl20       a small white bowl piled with ice cubes (the Help Desk prop)
//   pawUp20         a paw seen from the side, palm up, the forearm coming in from the left (Basil's colours; the ZOOM IN! diagram)
//   cupBox20        the data logger set-up: the clear box of cold water, the metal cup of hot water in it, two sensors and their cables,
//                   the data logger (its screen draws the two lines; o.read [hot, cold] shows readings only when given)
//   logger20        the data logger alone (a small grey box, a screen with two lines, two channel readouts)
//   readout20       one big digital readout ("60 °C"): o.col the channel colour (HOT orange, COLD blue)
//   graph20         the data logger's line graph: TEMPERATURE (°C) 0-70 against TIME; HOT WATER from 60 °C, COLD WATER from 20 °C, both
//                   meeting at 38 °C and level after; o.u drawn so far, o.tr red-traced so far, o.flat the flat part traced, o.lab
//   burner20 / teaCup20  a gas ring's blue flame under a pot of water; a cup of hot tea on a saucer
//   easel20         Momo's MY NOTES easel (two lines, a small drawing each; o.lit, o.strike (red through "keeps flowing after"), o.fix
//                   (the green "stops flowing when" written under it))
//   cardPic20       the three card pictures (1 COLD: ICE TO PAW · 2 HEAT: ICE TO PAW · 3 HEAT: PAW TO ICE): an ice cube, a paw, one plain
//                   arrow (blue for cold, orange for heat) in the card's direction
let _e20 = 0; const e20id = (p) => p + (++_e20);
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + `<linearGradient id="e20Ice" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4FCFF"/><stop offset=".6" stop-color="#CFEFFF"/><stop offset="1" stop-color="#A8DDF7"/></linearGradient>`
  + `<linearGradient id="e20IceSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9FD6F2"/><stop offset="1" stop-color="#7CC0E6"/></linearGradient>`
  + `<linearGradient id="e20Steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7E8894"/><stop offset=".35" stop-color="#E9EEF3"/><stop offset=".7" stop-color="#B9C3CD"/><stop offset="1" stop-color="#6E7A86"/></linearGradient>`
  + `<linearGradient id="e20Hot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC08A"/><stop offset="1" stop-color="#F08A4B"/></linearGradient>`
  + `<linearGradient id="e20Cold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9E4FA"/><stop offset="1" stop-color="#6FB6EE"/></linearGradient>`
  + `<linearGradient id="e20Tea" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9A4A12"/><stop offset=".5" stop-color="#C8732A"/><stop offset="1" stop-color="#9A4A12"/></linearGradient>`
  + `<radialGradient id="e20Flame" cx=".5" cy=".75" r=".7"><stop offset="0" stop-color="#E6F4FF"/><stop offset=".45" stop-color="#5AA8FF"/><stop offset="1" stop-color="#1F5FD0"/></radialGradient>`)(window.XDEFSE4C);
const FAM20 = "Atkinson Hyperlegible", HOTC = "#E8642A", COLDC = "#1F6FD0";

/* ---------------------------------------------------------------- the ice ---------------------------------------------------------------- */
// a big ice cube, origin its centre, s = its edge (front face s x s), a little top and right face (a cube seen slightly from above)
function iceCube20(t, s = 100, o = {}) { const h = s / 2, d = s * .26, r = s * (.1 + .08 * (o.melt || 0));
  return `<path d="M${-h} ${-h} L${-h + d} ${-h - d} H${h + d} L${h} ${-h}Z" fill="#EAF8FF" stroke="#4F93C0" stroke-width="${n2(s * .045)}" stroke-linejoin="round"/>`
    + `<path d="M${h} ${-h} L${h + d} ${-h - d} V${h - d} L${h} ${h}Z" fill="url(#e20IceSide)" stroke="#4F93C0" stroke-width="${n2(s * .045)}" stroke-linejoin="round"/>`
    + `<rect x="${-h}" y="${-h}" width="${s}" height="${s}" rx="${n2(r)}" fill="url(#e20Ice)" stroke="#4F93C0" stroke-width="${n2(s * .05)}"/>`
    + `<path d="M${n2(-h * .62)} ${n2(-h * .55)} L${n2(-h * .1)} ${n2(-h * .55)}" stroke="#fff" stroke-width="${n2(s * .09)}" stroke-linecap="round"/><path d="M${n2(-h * .62)} ${n2(-h * .2)} V${n2(h * .35)}" stroke="#fff" stroke-width="${n2(s * .06)}" stroke-linecap="round" opacity=".8"/>`
    + `<path d="M${n2(h * .1)} ${n2(h * .2)} l${n2(s * .18)} ${n2(-s * .1)} M${n2(h * .25)} ${n2(h * .55)} l${n2(s * .12)} ${n2(-s * .06)}" stroke="#8CC9EA" stroke-width="${n2(s * .03)}" stroke-linecap="round" opacity=".8"/>`; }
// a water drop (origin its tip... its centre), r its radius
const drop20 = (x, y, r, op = 1) => `<path d="M${n2(x)} ${n2(y - r * 1.8)} Q${n2(x + r * 1.05)} ${n2(y - r * .2)} ${n2(x)} ${n2(y + r)} Q${n2(x - r * 1.05)} ${n2(y - r * .2)} ${n2(x)} ${n2(y - r * 1.8)}Z" fill="#9FD6F2" stroke="#3E83B5" stroke-width="${n2(r * .3)}" opacity="${n2(op)}"/>`;
// drops falling from (x, y) every `per` s, falling L px (screen or sprite units) and fading
const drops20 = (t, x, y, L, r, per = 1.3, ph = 0) => { let s = ""; for (let i = 0; i < 2; i++) { const u = (((t + ph + i * per / 2) % per) + per) % per / per; s += drop20(x + (i ? 6 : -4) * r / 10, y + r + L * u * u, r * (u < .1 ? u / .1 : 1), 1 - ss(.75, 1, u)); } return s; };
// the cube between Basil's paws (his sitting paintings: the paws meet in front of his tummy at sprite pixel (484, 476)); drawn in his
// painting's own transform, so it moves with his breathing, his pose pops and his hops (lib.js buddy0 o.held). o.lines: heat lines from
// his paws into the cube (the payoff); o.drips: drops fall from it
const ICE_AT = [486, 452], ICE_S = 92;
function heldIce20(o = {}) { return (name, t) => { if (!/^basil_sit_/.test(name)) return ""; const [x, y] = ICE_AT;
  let s = (o.drips === false ? "" : drops20(t, x + 6, y + ICE_S * .5, 170, 11, 1.25, o.ph || 0));
  s += `<g transform="translate(${x} ${y}) rotate(-6)">${iceCube20(t, ICE_S, { melt: o.melt || 0 })}</g>`;
  if (o.lines) { const u = typeof o.lines === "function" ? o.lines(t) : o.lines;   // from each paw's fingers into the cube (the paw is warmer)
    s += heatLine19(t, 418, 520, x - 30, y + 12, { w: 9, amp: 6, wl: 26, u }) + heatLine19(t, 560, 512, x + 34, y + 14, { w: 9, amp: 6, wl: 26, u, ph: 1.5 });
    if (o.trace) { const [tu, k] = typeof o.trace === "function" ? o.trace(t) : o.trace; s += redTrace(`M418 520 L${x - 30} ${y + 12}`, tu, 7, k); } }   // the red trace along the left paw's line (k: the painting's scale on screen)
  return s; }; }
// a small white bowl piled with ice cubes (origin the middle of its foot), about 300 wide
function iceBowl20(t) { const cubes = [[-80, -100, -10], [-10, -116, 8], [62, -102, 16], [-42, -146, 22], [30, -150, -14], [96, -130, 6], [-104, -132, -20]];
  return `<ellipse cx="0" cy="4" rx="150" ry="14" fill="${P.ink}" opacity=".18"/><ellipse cx="0" cy="-96" rx="150" ry="22" fill="#D9D3C6" stroke="${P.ink}" stroke-width="6"/>`
    + cubes.map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})">${iceCube20(t, 62)}</g>`).join("")
    + `<path d="M-150 -96 Q-140 -6 -60 0 H60 Q140 -6 150 -96 Q0 -70 -150 -96Z" fill="#F7F4EE" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M-120 -66 Q-106 -26 -70 -18" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-70 -44 H70" stroke="#3E83B5" stroke-width="7" stroke-linecap="round" opacity=".7"/>`; }

/* ---------------------------------------------------------------- the paw (the ZOOM IN! diagram) ---------------------------------------------------------------- */
// a paw seen from the side, palm up, the forearm coming in from the left (origin: the middle of the palm's top), about 620 long; Basil's
// colours (grey-teal scales, cream claws). The ice sits on the palm at (0, -o.s/2)
function pawUp20(o = {}) { const c = o.col || "#6E9C97", d = "#2F5853", ink = P.ink;
  const digit = (d0, w) => `<path d="${d0}" stroke="${ink}" stroke-width="${w + 14}" fill="none" stroke-linecap="round"/><path d="${d0}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const claw = (x, y, a) => `<path d="M${x - 10} ${y + 6} L${x} ${y - 22} L${x + 10} ${y + 6}Z" fill="#F4EFD8" stroke="${ink}" stroke-width="5" stroke-linejoin="round" transform="rotate(${a} ${x} ${y})"/>`;
  const arm = `<path d="M-1500 -52 L-820 -58 C-520 -64 -280 -70 -160 -44 Q-70 -12 40 -12 Q170 -14 200 34 Q216 86 150 108 Q60 132 -150 112 C-320 106 -560 100 -820 104 L-1500 108 Z" fill="${c}" stroke="${ink}" stroke-width="9" stroke-linejoin="round"/>`
    + [...Array(9)].map((_, i) => `<path d="M${-760 + i * 68} ${30 - i * 2} q14 -14 28 0 q14 -14 28 0" stroke="${d}" stroke-width="5" fill="none" opacity=".5"/>`).join("")
    + `<path d="M-780 74 C-560 70 -320 76 -170 84" stroke="#A9C9C3" stroke-width="12" stroke-linecap="round" fill="none" opacity=".5"/><path d="M-120 20 Q0 40 140 30" stroke="${d}" stroke-width="5" fill="none" opacity=".4"/>`;
  // the thumb (near side, at the left of the palm) and three fingers (far side, at the right), curled up round whatever sits on the palm
  const thumb = digit("M-126 -24 Q-168 -92 -118 -146", 40) + claw(-114, -150, 20);
  const fingers = digit("M150 10 Q214 -70 150 -150", 38) + claw(146, -156, -30) + digit("M176 26 Q252 -64 196 -170", 38) + claw(192, -176, -20) + digit("M196 50 Q270 -20 238 -132", 36) + claw(236, -138, -10);
  return o.front ? fingers : arm + thumb + fingers; }

/* ---------------------------------------------------------------- the data logger set-up ---------------------------------------------------------------- */
// one big digital readout (origin its centre), "60 °C" in a dark window, a channel tag above (HOT WATER / COLD WATER)
function readout20(val, o = {}) { const col = o.col || HOTC, k = o.k || 1, txt = val === null || val === undefined ? "-- °C" : `${val} °C`;
  return TF(0, 0, k, `<g filter="url(#dropS)"><rect x="-190" y="-80" width="380" height="160" rx="26" fill="#3E4450" stroke="${P.ink}" stroke-width="7"/></g><rect x="-160" y="-52" width="320" height="104" rx="14" fill="#10261C"/>`
    + `<text x="0" y="30" font-family="${FAM20}" font-weight="700" font-size="84" fill="#7CF7B0" text-anchor="middle">${esc(txt)}</text>`
    + (o.tag ? `<rect x="${n2(-tw(o.tag, 34, 700, FAM20) / 2 - 22)}" y="-138" width="${n2(tw(o.tag, 34, 700, FAM20) + 44)}" height="54" rx="27" fill="${col}" stroke="${P.ink}" stroke-width="5"/>` + T(0, -99, o.tag, 34, "#fff", { read: 1 }) : "")); }
// the data logger (origin its centre): a grey box with a screen that draws the two lines (to o.u of the time) and two small readouts
function logger20(t, o = {}) { const u = clamp(o.u === undefined ? 1 : o.u), W = 300, H = 150, X0 = -170, Y0 = -120;
  const yv = (T) => Y0 + H - T / 70 * H, Th = (s) => 38 + 22 * Math.exp(-s * 4.2), Tc = (s) => 38 - 18 * Math.exp(-s * 4.2), pl = (f) => { let d = ""; for (let i = 0; i <= 30; i++) { const s = u * i / 30; d += (i ? " L" : "M") + `${n2(X0 + 20 + s * (W - 40))} ${n2(yv(f(s)))}`; } return d; };
  let s = `<g filter="url(#drop)"><rect x="-210" y="-170" width="420" height="330" rx="30" fill="#59616B" stroke="${P.ink}" stroke-width="7"/></g><rect x="${X0}" y="${Y0 - 20}" width="${W + 40}" height="${H + 40}" rx="12" fill="#10261C" stroke="#2A3038" stroke-width="5"/>`
    + `<path d="M${X0 + 20} ${Y0} V${Y0 + H} H${X0 + W - 10}" stroke="#7CF7B0" stroke-width="3" fill="none" opacity=".6"/>`;
  if (u > .02) s += `<path d="${pl(Th)}" stroke="#FF8A4B" stroke-width="6" fill="none" stroke-linecap="round"/><path d="${pl(Tc)}" stroke="#6FC3FF" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  s += `<circle cx="-120" cy="110" r="16" fill="#FF8A4B" stroke="${P.ink}" stroke-width="4"/><circle cx="-70" cy="110" r="16" fill="#6FC3FF" stroke="${P.ink}" stroke-width="4"/><rect x="0" y="94" width="150" height="34" rx="10" fill="#3E4450"/>` + T(75, 120, "DATA LOGGER", 22, "#fff", { read: 1 });
  return s; }
// the set-up (origin: the middle of the box's base on the table); the box 760 wide, 330 tall; the metal cup 260 wide, 300 tall standing in
// it; the sensors' probes hang from cables into each water (hot: in the cup; cold: in the box beside the cup); the logger at the right
// (o.lx). Returns { back, front, pt: { hot: [x, y], cold: [x, y], cup: [x, y] } } in local units.
function cupBox20(t, o = {}) { const BW = 760, BH = 330, CW = 260, CH = 300, cx = o.cupX === undefined ? -70 : o.cupX, wl = -BH + 60, cl = -CH + 50, lx = o.lx === undefined ? 700 : o.lx, ly = -170;
  const wob = 2 * Math.sin(t * 2.2), hot = [cx + 40, cl + 120], cold = [cx + CW / 2 + 110, wl + 140];
  const cable = (x0, y0, x1, y1, col) => `<path d="M${x0} ${y0} C${x0} ${y0 - 220} ${x1 - 260} ${y1 - 60} ${x1} ${y1}" stroke="${P.ink}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M${x0} ${y0} C${x0} ${y0 - 220} ${x1 - 260} ${y1 - 60} ${x1} ${y1}" stroke="${col}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  const probe = (x, y, top) => `<rect x="${x - 11}" y="${top}" width="22" height="${y - top}" rx="11" fill="url(#e20Steel)" stroke="${P.ink}" stroke-width="5"/><rect x="${x - 17}" y="${top - 46}" width="34" height="56" rx="10" fill="#2A3038" stroke="${P.ink}" stroke-width="4"/>`;
  const back = `<ellipse cx="0" cy="8" rx="${BW / 2 + 30}" ry="20" fill="${P.ink}" opacity=".16"/>`
    + `<rect x="${-BW / 2}" y="${-BH}" width="${BW}" height="${BH}" rx="16" fill="#EAF6FD" opacity=".5"/>`
    + `<rect x="${-BW / 2 + 8}" y="${n2(wl + wob * .3)}" width="${BW - 16}" height="${n2(-wl - 8 - wob * .3)}" rx="10" fill="url(#e20Cold)" opacity=".9"/>`
    + `<path d="M${-BW / 2 + 8} ${n2(wl + wob * .3)} H${BW / 2 - 8}" stroke="#fff" stroke-width="5" opacity=".8"/>`;
  // the metal cup: steel walls, hot water inside (seen through a cut-away band at the top: the cup's rim is open)
  const cup = `<path d="M${cx - CW / 2} ${-CH} V-14 Q${cx - CW / 2} 0 ${cx - CW / 2 + 14} 0 H${cx + CW / 2 - 14} Q${cx + CW / 2} 0 ${cx + CW / 2} -14 V${-CH}Z" fill="url(#e20Steel)" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`
    + `<rect x="${cx - CW / 2 + 18}" y="${n2(cl + wob * .4)}" width="${CW - 36}" height="${n2(-cl - 30 - wob * .4)}" rx="10" fill="url(#e20Hot)" stroke="#9E5A2A" stroke-width="3"/>`
    + `<ellipse cx="${cx}" cy="${-CH}" rx="${CW / 2}" ry="20" fill="#C9D2DC" stroke="${P.ink}" stroke-width="6"/><ellipse cx="${cx}" cy="${-CH + 2}" rx="${CW / 2 - 14}" ry="12" fill="#F08A4B"/>`
    + `<path d="M${cx - CW / 2 + 30} ${-CH + 40} V-30" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".55"/>`
    + (o.tags ? `<g transform="translate(${cx - 30} ${cl + 200})"><rect x="-100" y="-26" width="200" height="52" rx="10" fill="#FFFDF4" stroke="${P.ink}" stroke-width="4"/>${T(0, 12, "HOT WATER", 32, HOTC, { read: 1 })}</g>` : "");
  const front = cup + probe(hot[0], hot[1], -CH - 120) + probe(cold[0], cold[1], -BH - 90)
    + `<rect x="${-BW / 2}" y="${-BH}" width="${BW}" height="${BH}" rx="16" fill="none" stroke="#5E95B8" stroke-width="8"/><path d="M${-BW / 2 + 26} ${-BH + 30} V-30" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7"/>`
    + (o.tags ? `<g transform="translate(${BW / 2 - 140} -50)"><rect x="-120" y="-26" width="240" height="52" rx="10" fill="#FFFDF4" stroke="${P.ink}" stroke-width="4"/>${T(0, 12, "COLD WATER", 32, COLDC, { read: 1 })}</g>` : "")
    + (o.logger === false ? "" : cable(hot[0], -CH - 166, lx - 180, ly - 40, "#FF8A4B") + cable(cold[0], -BH - 136, lx - 180, ly + 10, "#6FC3FF") + TF(lx, ly, 1, logger20(t, { u: o.lu })));
  return { back, front, pt: { hot, cold, cup: [cx, -CH] } }; }

/* ---------------------------------------------------------------- the line graph ---------------------------------------------------------------- */
// origin: the top-left of the plot area, W x H; TEMPERATURE (°C) 0..70 up the side, TIME across; HOT WATER from 60, COLD WATER from 20, both
// meet at 38 at time MEET and stay level; o.u how much of the time is drawn, o.tr how much of each line is red-traced, o.flat (0..1) the
// level part traced, o.lab the line labels
const G20 = { Tm: 38, meet: .55 };
const gHot = (s) => s >= G20.meet ? G20.Tm : G20.Tm + 22 * (1 - eo(s / G20.meet)) , gCold = (s) => s >= G20.meet ? G20.Tm : G20.Tm - 18 * (1 - eo(s / G20.meet));
function graph20(t, o = {}) { const W = o.W || 900, H = o.H || 500, u = clamp(o.u === undefined ? 1 : o.u), tr = clamp(o.tr || 0), Y = (T) => H - T / 70 * H;
  let s = `<rect x="-150" y="-80" width="${W + 230}" height="${H + 210}" rx="26" fill="#FFFDF6" stroke="${P.ink}" stroke-width="6"/>`;
  for (let q = 0; q <= 70; q += 10) s += `<path d="M0 ${n2(Y(q))} H${W}" stroke="#E2D8C2" stroke-width="2"/>` + `<text x="-18" y="${n2(Y(q) + 11)}" font-family="${FAM20}" font-weight="700" font-size="32" fill="${P.ink}" text-anchor="end">${q}</text>`;
  s += `<path d="M0 -24 V${H} H${W + 20}" fill="none" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`
    + `<text x="${W / 2}" y="${H + 76}" font-family="${FAM20}" font-weight="700" font-size="36" fill="${P.ink}" text-anchor="middle">TIME</text>`
    + `<text transform="translate(-100 ${H / 2}) rotate(-90)" font-family="${FAM20}" font-weight="700" font-size="34" fill="${P.ink}" text-anchor="middle">TEMPERATURE (°C)</text>`;
  const pts = (f, a, b) => { let d = ""; const N = 60; for (let i = 0; i <= N; i++) { const q = lerp(a, b, i / N); d += (i ? " L" : "M") + `${n2(q * W)} ${n2(Y(f(q)))}`; } return d; };
  if (u > .01) { s += `<path d="${pts(gHot, 0, u)}" stroke="${HOTC}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pts(gCold, 0, u)}" stroke="${COLDC}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<circle cx="${n2(u * W)}" cy="${n2(Y(gHot(u)))}" r="13" fill="${HOTC}" stroke="${P.ink}" stroke-width="4"/><circle cx="${n2(u * W)}" cy="${n2(Y(gCold(u)))}" r="13" fill="${COLDC}" stroke="${P.ink}" stroke-width="4"/>`; }
  if (tr > .01) s += redTrace(pts(gHot, 0, Math.min(tr, G20.meet)), 1, 7) + redTrace(pts(gCold, 0, Math.min(tr, G20.meet)), 1, 7);
  if (o.flat > .01) s += redTrace(`M${n2(G20.meet * W)} ${n2(Y(G20.Tm))} H${n2(lerp(G20.meet, 1, clamp(o.flat)) * W)}`, 1, 10);
  if (o.lab) s += `<text x="24" y="${n2(Y(60) - 18)}" font-family="${FAM20}" font-weight="700" font-size="34" fill="${HOTC}">HOT WATER 60 °C</text>`
    + `<text x="24" y="${n2(Y(20) + 50)}" font-family="${FAM20}" font-weight="700" font-size="34" fill="${COLDC}">COLD WATER 20 °C</text>`;
  if (o.meet) s += `<circle cx="${n2(G20.meet * W)}" cy="${n2(Y(G20.Tm))}" r="20" fill="none" stroke="${P.ink}" stroke-width="6"/><text x="${n2(G20.meet * W + 30)}" y="${n2(Y(G20.Tm) - 26)}" font-family="${FAM20}" font-weight="700" font-size="34" fill="${P.ink}">38 °C</text>`;
  return s; }

/* ---------------------------------------------------------------- sources of heat ---------------------------------------------------------------- */
// a gas ring's flame (origin: the middle of the ring), blue flames flickering, a dark grey hob grate
function burner20(t, k = 1) { let fl = ""; for (let i = 0; i < 7; i++) { const x = -150 + i * 50, h = 70 + 14 * Math.sin(t * 13 + i * 1.7) + 8 * Math.sin(t * 21 + i), w = 30;
    fl += `<path d="M${x - w / 2} 0 Q${x - w / 2} ${n2(-h * .5)} ${n2(x + 3 * Math.sin(t * 9 + i))} ${n2(-h)} Q${x + w / 2} ${n2(-h * .5)} ${x + w / 2} 0Z" fill="url(#e20Flame)" stroke="#1F4FA8" stroke-width="3" opacity=".95"/>`
      + `<path d="M${x - 8} 0 Q${x - 6} ${n2(-h * .35)} ${x} ${n2(-h * .5)} Q${x + 6} ${n2(-h * .35)} ${x + 8} 0Z" fill="#E6F4FF" opacity=".9"/>`; }
  return TF(0, 0, k, `<rect x="-260" y="0" width="520" height="40" rx="10" fill="#3E4450" stroke="${P.ink}" stroke-width="6"/><ellipse cx="0" cy="0" rx="190" ry="16" fill="#59616B" stroke="${P.ink}" stroke-width="5"/>` + fl); }
// a cup of hot tea on a saucer (origin: the middle of the saucer's base); a china cup (white with a blue band), the tea amber
function teaCup20(t) { const v = vessel19(t, { w: 220, h: 150, ry: 26, r: 60, hs: 1, col0: "#F7F4EE", fill: "#F7F4EE", handle: [40, 118, 60], deco: `<path d="M-108 -120 Q0 -102 108 -120" stroke="#3A8DFF" stroke-width="8" fill="none"/>` });
  const tea = v.back.replace(/url\(#e19CocoaTop\)/g, "url(#e20Tea)").replace("#C08A57", "#E9A060"), front = v.front.replace(/url\(#e19CocoaTop\)/g, "url(#e20Tea)");
  return `<ellipse cx="0" cy="-6" rx="190" ry="26" fill="#F7F4EE" stroke="${P.ink}" stroke-width="6"/><ellipse cx="0" cy="-12" rx="120" ry="14" fill="#E6E0D4"/>` + TF(0, -10, 1, tea + front); }

/* ---------------------------------------------------------------- Momo's notes ---------------------------------------------------------------- */
// EP19's easel (origin = the middle of its feet; the cream sheet x -760..760, y -930..-190), Momo's two lines with a small drawing each:
// 1 "Heat flows from a hotter object / to a colder object." (a hot cup and a cold cup, a wiggly heat line between) · 2 "The heat keeps
// flowing after both / reach the same temperature." (a line graph, two lines meeting). o.strike: red through "keeps flowing after" · o.fix:
// the green "stops flowing when" written under it (wipes in from the left)
const NTS20 = 46, NX20 = -650;
function easel20(t, o = {}) { const lit = o.lit || [0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = P.ink, z = NTS20) => `<text x="${n2(x)}" y="${y}" font-family="${FAM20}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`, sp = tw(" ", NTS20, 700, FAM20);
  if (lit[0] > .02) s += `<rect x="-728" y="-800" width="1160" height="150" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[0])}"/>`;
  s += `<circle cx="-694" cy="-762" r="28" fill="#4FA23A"/>` + T(-694, -749, "1", 38, "#fff") + row(NX20, -748, "Heat flows from a hotter object") + row(NX20, -680, "to a colder object.") + `<path d="M-720 -644 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  if (lit[1] > .02) s += `<rect x="-728" y="-628" width="1160" height="150" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[1])}"/>`;
  const a = "The heat", b = "keeps flowing after", c = "both", wa = tw(a, NTS20, 700, FAM20), wb = tw(b, NTS20, 700, FAM20), xb = NX20 + wa + sp;
  s += `<circle cx="-694" cy="-590" r="28" fill="#4FA23A"/>` + T(-694, -577, "2", 38, "#fff") + row(NX20, -576, a) + row(xb, -576, b, st > .5 ? "#8E86A8" : P.ink) + row(xb + wb + sp, -576, c) + row(NX20, -508, "reach the same temperature.");
  if (st > .02) s += `<path d="M${n2(xb - 6)} -592 H${n2(xb - 6 + (wb + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const fw = "stops flowing when", wf = tw(fw, NTS20 + 4, 700, FAM20), cid = e20id("nfx");
    s += `<clipPath id="${cid}"><rect x="${n2(xb - 30)}" y="-478" width="${n2(fx * (wf + 60))}" height="84"/></clipPath><g clip-path="url(#${cid})"><text x="${n2(xb)}" y="-420" font-family="${FAM20}" font-weight="700" font-size="${NTS20 + 4}" fill="#1F8A4C">${fw}</text><path d="M${n2(xb - 22)} -468 l14 -16 l14 16" stroke="#1F8A4C" stroke-width="6" fill="none" stroke-linecap="round"/></g>`; }
  s += `<path d="M-720 -380 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  // the drawings: line 1 a hot cup and a cold cup with a wiggly heat line from the hot one into the cold one; line 2 a tiny line graph
  s += `<g transform="translate(560 -760)"><rect x="-80" y="-20" width="60" height="60" rx="8" fill="#FFB58A" stroke="${P.ink}" stroke-width="4"/><rect x="40" y="-20" width="60" height="60" rx="8" fill="#9FD6F2" stroke="${P.ink}" stroke-width="4"/></g>`
    + heatLine19(t, 552, -748, 596, -748, { w: 6, amp: 4, wl: 16 });
  s += `<g transform="translate(470 -580)"><path d="M0 -50 V60 H200" stroke="${P.ink}" stroke-width="5" fill="none"/><path d="M8 -36 Q50 0 100 8 H190" stroke="${HOTC}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M8 50 Q50 16 100 8" stroke="${COLDC}" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${P.ink}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="740" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="100" rx="18" fill="#FFE1D6"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -858, "MY NOTES", 58, "#C2410C", { a: "start", ls: 5 }) + s; }

/* ---------------------------------------------------------------- the card pictures ---------------------------------------------------------------- */
// picture box x -220..220, y -180..140: the ice cube at the left, the paw (palm up) at the right, one plain arrow between them
function cardPic20(t, n) { let s = `<rect x="-230" y="-200" width="460" height="360" fill="#E4F1FA"/>`;
  const dirR = n === 3 ? -1 : 1;   // 1, 2: ice -> paw (to the right); 3: paw -> ice (to the left)
  s += TF(-120, -10, .95, iceCube20(t, 110)) + TF(110, 60, .5, `<g transform="scale(-1 1)">${pawUp20()}</g>`);
  const col = n === 1 ? "#2F7FD0" : "#E8642A", x0 = dirR > 0 ? -30 : 80, x1 = dirR > 0 ? 80 : -30, y = -120;
  s += `<path d="M${x0} ${y} H${x1}" stroke="${P.ink}" stroke-width="22" stroke-linecap="round"/><path d="M${x1 - dirR * 30} ${y - 30} L${x1 + dirR * 8} ${y} L${x1 - dirR * 30} ${y + 30}" stroke="${P.ink}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="M${x0} ${y} H${x1}" stroke="${col}" stroke-width="12" stroke-linecap="round"/><path d="M${x1 - dirR * 30} ${y - 30} L${x1 + dirR * 8} ${y} L${x1 - dirR * 30} ${y + 30}" stroke="${col}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  return s; }
