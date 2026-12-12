// ep21art.js: P4 EP21 Explained "Conductors of Heat: Why a Plastic Handle?" (30 Nov 2026): the code art of the episode (no new
// paintings). Loaded after ep20art.js (it reuses heatLine19 / heatOut19, vessel19, burner20, pawUp20, redTrace, partTag, the palette).
// Everything is a plain object drawn in code (no faces, no voices). THE SCIENCE PICTURES (P4, the book's Ch 7 Effects of Heat, pp. 145-149):
// the wax-rod test: three rods of the SAME size (metal, plastic, wood) stand in the same hot water, a blob of wax on the top end of each;
// heat flows from the hot water into the bottom of each rod and up it, from the hotter part to the cooler part; the wax on the METAL rod
// melts first (most melted), PLASTIC some, WOOD least: metal is a good conductor of heat, plastic and wood are poor conductors of heat; a
// pot is metal so heat flows quickly to the food, its handle is plastic so heat flows through it slowly and it stays cool to hold; air is a
// poor conductor of heat: wool has lots of trapped air, which slows down the heat flowing out of the body (the sweater GIVES no heat: every
// heat line on a sweater points OUT of the body, fewer and shorter for wool); a polystyrene box has lots of trapped air. The kitchen is
// safe: the Milo was poured by an adult before the scene, no kettle, no stove, no flame near the buddies (the gas ring is only in the
// pot inserts, with nobody near it). No particles. No made-up readings (the only number drawn is the spoons' 30 °C, said as "same
// temperature").
//   kitchen21        a kitchen at home (world 1920 x 1080): a window, a tiled wall, cupboards, a clock (its second hand turns), a counter
//   tableTop21       the kitchen table top (the floor of every kitchen shot: the buddies are small pets ON the table)
//   miloMug21        a green mug of hot Milo ({ back, front }: vessel19)
//   spoon21          a spoon from (x0, y0) (the top of the handle) to (x1, y1) (the bowl): "metal" teaspoon, "plastic" spoon, "wood"
//   stir21           the stirring spoon: its handle in Pip's paw (a screen point), its bowl circling in the mug (CLINK-CLINK / STIR-STIR)
//   saucer21         a saucer with the metal teaspoon resting on it (the payoff)
//   rodsTank21       the wax-rod test: a glass trough of hot water, a rack, three rods of the same size (METAL, PLASTIC, WOOD), a wax
//                    blob on top of each (o.wax[i]: 0 solid .. 1 melted), heat lines up each rod (o.up[i]); { back, front } in one string
//   rod21 / wax21    one rod (kind, length, width) and one wax blob (melt 0..1, drips down the rod)
//   cardPic21        the three card pictures (1 METAL · 2 PLASTIC · 3 WOOD): one rod in a dish of hot water, its wax blob on top
//   potStove21       a metal pot of soup on a gas ring, a long PLASTIC handle; heat lines from the flame through the pot's base into the soup
//   woolFibres21     wool fibres close: crimped fibres with pockets of trapped air between them (o.trace: the air pockets red-traced)
//   sweater21        a woollen sweater (thick knit, lots of trapped air) or a cotton sweater (thin, smooth) with heat lines OUT of it
//   polyBox21        a white polystyrene box of fish on ice at a wet market stall
//   easel21          Basil's MY NOTES easel (two lines; o.lit, o.strike (red through "gives heat to my body"), o.fix (the green
//                    "slows down the heat flowing out of my body" written under it))
// HL21: heatLine19 that draws nothing for a line still shorter than 6 px (a growing line starts at zero length: no NaN)
const HL21 = (t, x0, y0, x1, y1, o = {}) => Math.hypot(x1 - x0, y1 - y0) < 6 ? "" : heatLine19(t, x0, y0, x1, y1, o);
let _e21 = 0; const e21id = (p) => p + (++_e21);
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + `<linearGradient id="e21Wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9A5F2C"/><stop offset=".45" stop-color="#D19A5E"/><stop offset="1" stop-color="#8A5224"/></linearGradient>`
  + `<linearGradient id="e21Plastic" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5B3FD6"/><stop offset=".4" stop-color="#9C86FF"/><stop offset="1" stop-color="#4A30C0"/></linearGradient>`
  + `<linearGradient id="e21Metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#77828E"/><stop offset=".38" stop-color="#F1F5F8"/><stop offset=".7" stop-color="#B9C3CD"/><stop offset="1" stop-color="#66727E"/></linearGradient>`
  + `<linearGradient id="e21Water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD2AE"/><stop offset="1" stop-color="#F39A62"/></linearGradient>`
  + `<linearGradient id="e21Mug" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1F7A4A"/><stop offset=".38" stop-color="#4FBF7E"/><stop offset="1" stop-color="#17663C"/></linearGradient>`
  + `<linearGradient id="e21Table" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E7C08E"/><stop offset="1" stop-color="#C9955C"/></linearGradient>`
  + `<linearGradient id="e21Soup" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7B04A"/><stop offset="1" stop-color="#D9822B"/></linearGradient>`)(window.XDEFSE4C);
const FAM21 = "Atkinson Hyperlegible", WAXC = "#FFF1B8", WAXD = "#C9A23F", PLAC = "#6A4FE0", WOODC = "#A8682F";
const ROD21 = { metal: { fill: "url(#e21Metal)", line: "#4E5965", name: "METAL" }, plastic: { fill: "url(#e21Plastic)", line: "#3B24A8", name: "PLASTIC" }, wood: { fill: "url(#e21Wood)", line: "#6E3E16", name: "WOOD" } };

/* ---------------------------------------------------------------- the kitchen ---------------------------------------------------------------- */
// the kitchen wall behind the table (world 1920 x 1080; the table top drawn separately at the shot's own height)
function kitchen21(t) { let s = `<rect width="1920" height="1080" fill="#DDF1E6"/><rect y="0" width="1920" height="40" fill="#CBE6D7"/>`;
  // the window (sky, a tree top), curtains
  s += `<rect x="150" y="110" width="520" height="360" rx="14" fill="#BFE6FF" stroke="#FFFFFF" stroke-width="20"/><circle cx="560" cy="230" r="70" fill="#7FC77A"/><circle cx="470" cy="260" r="56" fill="#69B565"/><rect x="505" y="300" width="22" height="170" fill="#8A5A36"/>`
    + `<path d="M410 110 V470 M150 290 H670" stroke="#FFFFFF" stroke-width="14"/><rect x="150" y="110" width="520" height="360" rx="14" fill="none" stroke="#8FA9A0" stroke-width="5"/>`
    + `<path d="M120 90 Q170 280 140 490 L100 490 L100 90Z" fill="#F7A6A6" stroke="#C26A6A" stroke-width="5"/><path d="M700 90 Q650 280 680 490 L720 490 L720 90Z" fill="#F7A6A6" stroke="#C26A6A" stroke-width="5"/><rect x="90" y="80" width="640" height="18" rx="9" fill="#B07A4A"/>`;
  // the tiled band
  let tl = ""; for (let x = 0; x < 1920; x += 80) for (let y = 520; y < 760; y += 80) tl += `<rect x="${x + 3}" y="${y + 3}" width="74" height="74" rx="6" fill="${(x / 80 + y / 80) % 2 ? "#FFFFFF" : "#EEF7F2"}"/>`;
  s += `<rect x="0" y="520" width="1920" height="240" fill="#C9DCD2"/>` + tl;
  // the cupboards (right), knobs
  s += [1120, 1380, 1640].map((x) => `<rect x="${x}" y="80" width="240" height="330" rx="16" fill="#F3D9B1" stroke="#B5895A" stroke-width="7"/><rect x="${x + 24}" y="104" width="192" height="282" rx="10" fill="none" stroke="#D9B98C" stroke-width="5"/><circle cx="${x + 200}" cy="250" r="12" fill="#8A5A36"/>`).join("");
  // the clock (its second hand turns: small life on a held kitchen shot)
  const a = (t * 6) % 360;
  s += `<circle cx="900" cy="220" r="92" fill="#FFFFFF" stroke="#2F6B5A" stroke-width="12"/>` + [...Array(12)].map((_, i) => `<path d="M${n2(900 + 70 * Math.sin(i * Math.PI / 6))} ${n2(220 - 70 * Math.cos(i * Math.PI / 6))} L${n2(900 + 80 * Math.sin(i * Math.PI / 6))} ${n2(220 - 80 * Math.cos(i * Math.PI / 6))}" stroke="${P.ink}" stroke-width="5"/>`).join("")
    + `<path d="M900 220 L900 168" stroke="${P.ink}" stroke-width="9" stroke-linecap="round"/><path d="M900 220 L944 236" stroke="${P.ink}" stroke-width="7" stroke-linecap="round"/><path d="M900 220 L${n2(900 + 66 * Math.sin(a * Math.PI / 180))} ${n2(220 - 66 * Math.cos(a * Math.PI / 180))}" stroke="#E1251B" stroke-width="3" stroke-linecap="round"/><circle cx="900" cy="220" r="8" fill="${P.ink}"/>`;
  // the counter at the back: a fruit bowl, a jar of wooden spoons, a plant
  s += `<rect x="0" y="740" width="1920" height="340" fill="#D7C3A3"/><rect x="0" y="730" width="1920" height="26" fill="#B99B70"/>`
    + `<g transform="translate(1180 735)"><ellipse cx="0" cy="-30" rx="110" ry="40" fill="#F0E6D2" stroke="${P.ink}" stroke-width="5"/><circle cx="-50" cy="-62" r="36" fill="#F4A12A" stroke="${P.ink}" stroke-width="4"/><circle cx="10" cy="-72" r="38" fill="#E8463A" stroke="${P.ink}" stroke-width="4"/><circle cx="62" cy="-58" r="32" fill="#9ACD4A" stroke="${P.ink}" stroke-width="4"/></g>`
    + `<g transform="translate(1560 735)"><path d="M-30 -180 L-60 -330 M0 -180 L0 -340 M30 -180 L62 -326" stroke="#A8682F" stroke-width="14" stroke-linecap="round"/><ellipse cx="-62" cy="-340" rx="20" ry="28" fill="#A8682F"/><ellipse cx="0" cy="-352" rx="20" ry="28" fill="#A8682F"/><ellipse cx="64" cy="-336" rx="20" ry="28" fill="#A8682F"/><rect x="-60" y="-190" width="120" height="190" rx="18" fill="#7FB6D9" stroke="${P.ink}" stroke-width="5"/></g>`
    + `<g transform="translate(260 735)"><rect x="-54" y="-110" width="108" height="110" rx="14" fill="#E07A4A" stroke="${P.ink}" stroke-width="5"/><path d="M0 -110 Q-70 -230 -30 -280 M0 -110 Q20 -240 60 -270 M0 -110 Q-10 -200 -90 -200" stroke="#3F9A4A" stroke-width="16" fill="none" stroke-linecap="round"/></g>`;
  return s; }
// the table top: a warm wooden surface from y down to the bottom edge (the buddies stand on it); a soft line of light at its back edge
const tableTop21 = (y) => `<rect x="-40" y="${y - 30}" width="2000" height="${1110 - y + 30}" fill="url(#e21Table)"/><path d="M-40 ${y - 30} H1960" stroke="#A97A45" stroke-width="8"/>`
  + [0, 1, 2, 3].map((i) => `<path d="M-40 ${n2(y + 40 + i * (1080 - y) / 4)} H1960" stroke="#B98652" stroke-width="3" opacity=".5"/>`).join("");
// the mug of hot Milo (green, a white band), 300 wide, 280 tall; { back, front } (vessel19's)
const MUG21 = { w: 300, h: 280 };
const miloMug21 = (t) => vessel19(t, { ...MUG21, ph: .4, col0: "#1F7A4A", fill: "url(#e21Mug)", ry: 34, r: 40, handle: [70, 220, 90], deco: `<path d="M-150 -170 Q0 -146 150 -170" stroke="#FFFFFF" stroke-width="12" fill="none" opacity=".85"/>` });

/* ---------------------------------------------------------------- spoons ---------------------------------------------------------------- */
// a spoon from (x0, y0) (the top of the handle) to (x1, y1) (the middle of the bowl); w the handle's width; kind metal | plastic | wood
function spoon21(x0, y0, x1, y1, kind = "metal", w = 16) { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), a = Math.atan2(dy, dx) * 180 / Math.PI - 90, R = ROD21[kind];
  const bw = w * 1.9, bl = w * 3.0;   // the bowl: an oval at the end
  const body = `<path d="M${-w / 2} 0 Q0 ${-w * .7} ${w / 2} 0 L${w * .32} ${n2(L - bl * .9)} L${-w * .32} ${n2(L - bl * .9)}Z" fill="${R.fill}" stroke="${P.ink}" stroke-width="${n2(Math.max(3, w * .28))}" stroke-linejoin="round"/>`
    + `<ellipse cx="0" cy="${n2(L - bl * .35)}" rx="${n2(bw / 2)}" ry="${n2(bl / 2)}" fill="${R.fill}" stroke="${P.ink}" stroke-width="${n2(Math.max(3, w * .28))}"/>`
    + `<path d="M${n2(-w * .12)} ${n2(w * .4)} L${n2(-w * .08)} ${n2(L - bl * 1.0)}" stroke="#FFFFFF" stroke-width="${n2(w * .18)}" stroke-linecap="round" opacity=".55"/>`;
  return `<g transform="translate(${n2(x0)} ${n2(y0)}) rotate(${n2(a)})">${body}</g>`; }
// the stirring spoon: its handle top at the paw (px, py), its bowl circling in the mug whose opening centre is (mx, my) (rx, ry: the
// opening); drawn between the mug's back and front, so the mug's near rim hides the bowl in the drink. stir: 0 still .. 1 stirring
function stir21(t, px, py, mx, my, rx, kind, w, stir = 1) { const ph = t * 6.3, bx = mx + rx * .32 * Math.cos(ph) * stir, by = my + rx * .06 + rx * .05 * Math.sin(ph) * stir;
  const k = 1.18, ex = px + (bx - px) * k, ey = py + (by - py) * k;   // the bowl a little below the surface
  return spoon21(px + (px - bx) * .18, py + (py - by) * .18, ex, ey, kind, w); }
// a saucer with a spoon resting on it (origin the middle of the saucer's foot), about 300 wide
const saucer21 = (kind = "metal") => `<ellipse cx="0" cy="-8" rx="150" ry="26" fill="#F7F4EE" stroke="${P.ink}" stroke-width="6"/><ellipse cx="0" cy="-14" rx="92" ry="14" fill="#E6E0D4"/>` + spoon21(-120, -40, 96, -8, kind, 15);

/* ---------------------------------------------------------------- the rods ---------------------------------------------------------------- */
// one rod (origin: its bottom end's middle), length L, width w, kind; standing straight up
function rod21(kind, L = 760, w = 46) { const R = ROD21[kind]; let s = `<rect x="${-w / 2}" y="${-L}" width="${w}" height="${L}" rx="${n2(w * .22)}" fill="${R.fill}" stroke="${P.ink}" stroke-width="6"/>`;
  if (kind === "wood") for (let i = 0; i < 6; i++) s += `<path d="M${n2(-w * .2 + (i % 3) * w * .18)} ${n2(-L + 40 + i * L / 6)} q${n2(w * .1)} ${n2(L / 14)} 0 ${n2(L / 8)}" stroke="#7A4519" stroke-width="3" fill="none" opacity=".55"/>`;
  else s += `<path d="M${n2(-w * .18)} ${-L + 16} V-14" stroke="#FFFFFF" stroke-width="${n2(w * .16)}" stroke-linecap="round" opacity=".45"/>`;
  return s; }
// a wax blob on a rod's top end (origin: the rod's top end's middle), w the rod's width; m 0 solid (a cream dome) .. 1 melted (a thin
// cap, the rest run down the rod in drips, a drop falling); t for the falling drop
function wax21(t, w, m = 0, o = {}) { const k = 1 - .62 * m, r = w * .95 * k, h = w * .9 * k + 4; let s = "";
  if (m > .05) { // runs down the rod's sides, longer as it melts
    const L1 = w * 2.6 * m, L2 = w * 1.7 * m; s += `<path d="M${n2(-w / 2 - 2)} -2 V${n2(L1)} a${n2(w * .2)} ${n2(w * .2)} 0 0 0 ${n2(w * .4)} 0 V-2Z" fill="${WAXC}" stroke="${WAXD}" stroke-width="3"/><path d="M${n2(w / 2 - w * .4 + 2)} -2 V${n2(L2)} a${n2(w * .2)} ${n2(w * .2)} 0 0 0 ${n2(w * .4)} 0 V-2Z" fill="${WAXC}" stroke="${WAXD}" stroke-width="3"/>`;
    if (m > .5 && !o.nodrop) { const per = 1.4, u = (((t + (o.ph || 0)) % per) + per) % per / per; s += `<ellipse cx="${n2(-w / 2 + w * .2)}" cy="${n2(L1 + w * .3 + 160 * u * u)}" rx="${n2(w * .16)}" ry="${n2(w * .22)}" fill="${WAXC}" stroke="${WAXD}" stroke-width="3" opacity="${n2(1 - ss(.7, 1, u))}"/>`; } }
  s += `<path d="M${n2(-r)} 2 Q${n2(-r)} ${n2(-h)} 0 ${n2(-h)} Q${n2(r)} ${n2(-h)} ${n2(r)} 2Z" fill="${WAXC}" stroke="${WAXD}" stroke-width="4" stroke-linejoin="round"/><path d="M${n2(-r * .45)} ${n2(-h * .55)} Q${n2(-r * .2)} ${n2(-h * .85)} ${n2(r * .1)} ${n2(-h * .82)}" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>`;
  return s; }
// the wax-rod test (origin: the middle of the trough's base on the table): a glass trough 760 wide, 300 tall, hot water inside; a grey rack
// across its rim; three rods of the SAME size (length RL21, width RW21) at x RX21, their bottom ends in the hot water; a wax blob on each top end.
// o.wax [m, p, w] melt 0..1; o.up [m, p, w] heat lines up each rod 0..1 (how far they have climbed); o.tags: the rod names under the rack
// o.into: heat lines from the water into each rod's bottom end (0..1)
const RX0 = [-230, 0, 230], RX21 = RX0, RL21 = 720, RW21 = 50, KINDS21 = ["metal", "plastic", "wood"];
function rodsTank21(t, o = {}) { const sp = o.sp || 1, RX21 = RX0.map((x) => x * sp), BW = 760 * (o.sp ? (1 + (sp - 1) * .9) : 1), BH = 300, wl = -BH + 50, wob = 2 * Math.sin(t * 2.2), wax = o.wax || [0, 0, 0], up = o.up || [0, 0, 0];
  let s = `<ellipse cx="0" cy="8" rx="${BW / 2 + 30}" ry="20" fill="${P.ink}" opacity=".16"/><rect x="${-BW / 2}" y="${-BH}" width="${BW}" height="${BH}" rx="18" fill="#EAF6FD" opacity=".55"/>`
    + `<rect x="${-BW / 2 + 8}" y="${n2(wl + wob * .3)}" width="${BW - 16}" height="${n2(-wl - 8 - wob * .3)}" rx="12" fill="url(#e21Water)" opacity=".92"/><path d="M${-BW / 2 + 8} ${n2(wl + wob * .3)} H${BW / 2 - 8}" stroke="#FFFFFF" stroke-width="5" opacity=".8"/>`;
  // the rods (bottom ends 30 above the trough's floor, in the water), the heat lines
  KINDS21.forEach((k, i) => { const x = RX21[i], yb = -30; s += TF(x, yb, 1, rod21(k, RL21, RW21));
    if (o.into) s += HL21(t, x - 70, -110, x - 8, yb - 30, { w: 10, amp: 8, wl: 26, ph: i, u: o.into }) + HL21(t, x + 70, -110, x + 8, yb - 30, { w: 10, amp: 8, wl: 26, ph: i + 1.5, u: o.into });
    if (up[i] > .02) s += HL21(t, x, yb - 40, x, yb - 40 - (RL21 - 110) * clamp(up[i]), { w: 13, amp: 9, wl: 40, ph: i * 1.3 });
    s += TF(x, yb - RL21, 1, wax21(t, RW21, wax[i], { ph: i * .4 })); });
  // the glass front, the rack across the rim (three holes, the rods through them)
  s += `<rect x="${-BW / 2}" y="${-BH}" width="${BW}" height="${BH}" rx="18" fill="none" stroke="#5E95B8" stroke-width="8"/><path d="M${-BW / 2 + 28} ${-BH + 34} V-34" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity=".7"/>`
    + `<rect x="${-BW / 2 - 30}" y="${-BH - 26}" width="${BW + 60}" height="34" rx="12" fill="#8E9AA8" stroke="${P.ink}" stroke-width="6"/>` + RX21.map((x) => `<rect x="${x - RW21 / 2 - 6}" y="${-BH - 26}" width="${RW21 + 12}" height="34" fill="#59616B"/>` + `<rect x="${x - RW21 / 2}" y="${-BH - 30}" width="${RW21}" height="42" fill="${ROD21[KINDS21[RX21.indexOf(x)]].fill}" stroke="${P.ink}" stroke-width="5"/>`).join("");
  if (o.tags) s += KINDS21.map((k, i) => `<g transform="translate(${RX21[i]} -150)"><rect x="-86" y="-27" width="172" height="54" rx="12" fill="#FFFDF4" stroke="${P.ink}" stroke-width="4"/>${T(0, 12, ROD21[k].name, 34, ROD21[k].line, { read: 1 })}</g>`).join("");
  if (o.water) s += `<g transform="translate(${BW / 2 - 130} -40)"><rect x="-110" y="-24" width="220" height="48" rx="10" fill="#FFFDF4" stroke="${P.ink}" stroke-width="4"/>${T(0, 11, "HOT WATER", 30, "#C2410C", { read: 1 })}</g>`;
  return s; }
// the top of the trough's rods in screen terms: the wax blob of rod i, in the trough's local units
const waxAt21 = (i, sp = 1) => [RX0[i] * sp, -30 - RL21];

/* ---------------------------------------------------------------- the card pictures ---------------------------------------------------------------- */
// picture box x -220..220, y -180..140: one rod in a small dish of hot water, its wax blob on top; the rod's name is the card's label
function cardPic21(t, n) { const k = KINDS21[n - 1]; let s = `<rect x="-230" y="-200" width="460" height="360" fill="#FFF3E2"/>`;
  s += `<rect x="-130" y="70" width="260" height="80" rx="16" fill="url(#e21Water)" stroke="#5E95B8" stroke-width="6"/>` + TF(0, 120, 1, rod21(k, 230, 52)) + TF(0, 120 - 230, 1, wax21(t, 52, 0)) + `<path d="M-130 82 H130" stroke="#FFFFFF" stroke-width="5" opacity=".7"/>`;
  return s; }

/* ---------------------------------------------------------------- the pot ---------------------------------------------------------------- */
// a metal pot of soup on a gas ring (origin: the middle of the ring), the long PLASTIC handle to the right (violet); heat lines from the
// flame up through the pot's base INTO the soup (o.u); o.flame false: the pot on its own (the handle close-up)
function potStove21(t, o = {}) { const u = o.u === undefined ? 1 : o.u; let s = "";
  if (o.flame !== false) s += burner20(t, 1.0);
  s += `<path d="M-230 -40 V-300 H230 V-40 Q230 -16 206 -16 H-206 Q-230 -16 -230 -40Z" fill="url(#e21Metal)" stroke="${P.ink}" stroke-width="8" stroke-linejoin="round"/>`
    + `<ellipse cx="0" cy="-300" rx="230" ry="34" fill="#C9D2DC" stroke="${P.ink}" stroke-width="7"/><ellipse cx="0" cy="-296" rx="212" ry="24" fill="url(#e21Soup)"/>`
    + `<path d="M-190 -270 V-60" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" opacity=".5"/>`
    // the handle: a metal bracket riveted to the pot, then the long violet plastic grip
    + `<path d="M226 -250 H300" stroke="${P.ink}" stroke-width="30" stroke-linecap="round"/><path d="M226 -250 H300" stroke="#B9C3CD" stroke-width="18" stroke-linecap="round"/>`
    + `<rect x="290" y="-274" width="380" height="48" rx="24" fill="url(#e21Plastic)" stroke="${P.ink}" stroke-width="7"/><circle cx="636" cy="-250" r="11" fill="#2A1A78"/><path d="M310 -264 H640" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity=".45"/>`;
  if (u > .02 && o.flame !== false) s += [-120, 0, 120].map((x, i) => HL21(t, x, -60, x + 10, -260, { w: 13, amp: 9, wl: 36, ph: i * 1.4, u: clamp(u * 1.3 - i * .1) })).join("");
  return s; }

/* ---------------------------------------------------------------- trapped air ---------------------------------------------------------------- */
// wool fibres close (origin: the middle, about 1400 x 700): crimped fibres crossing, with pockets of air between them (pale blue, "air");
// o.trace 0..1: the air pockets red-traced one after another
const AIRP21 = [[-420, -120, 120, 70], [-120, 60, 140, 80], [180, -160, 120, 66], [430, 80, 130, 74], [-470, 200, 110, 62], [80, 250, 120, 64], [360, -330, 100, 56], [-260, -300, 104, 58]];
function woolFibres21(t, o = {}) { let s = `<rect x="-720" y="-400" width="1440" height="800" rx="40" fill="#FFF7EA"/>`;
  s += AIRP21.map(([x, y, rx, ry], i) => `<ellipse cx="${x}" cy="${n2(y + 4 * Math.sin(t * 1.3 + i))}" rx="${rx}" ry="${ry}" fill="#CDEBFF" stroke="#7FB8E0" stroke-width="4" stroke-dasharray="10 8"/>` + T(x, n2(y + 12 + 4 * Math.sin(t * 1.3 + i)), "air", 34, "#2F6FA8", { read: 1 })).join("");
  for (let f = 0; f < 9; f++) { const y0 = -340 + f * 85, ph = f * 1.7; let d = ""; for (let x = -700; x <= 700; x += 20) d += (x === -700 ? "M" : " L") + `${x} ${n2(y0 + 46 * Math.sin(x / 70 + ph) + 30 * Math.sin(x / 230 + f))}`;
    s += `<path d="${d}" stroke="#B9A07A" stroke-width="30" fill="none" stroke-linecap="round" opacity=".95"/><path d="${d}" stroke="#F4E6CC" stroke-width="18" fill="none" stroke-linecap="round"/>`; }
  // the air pockets in front of the fibres they sit between (redrawn faint so they read), and the red traces
  s += AIRP21.map(([x, y, rx, ry], i) => `<ellipse cx="${x}" cy="${n2(y + 4 * Math.sin(t * 1.3 + i))}" rx="${rx * .8}" ry="${ry * .7}" fill="#CDEBFF" opacity=".9"/>` + T(x, n2(y + 12 + 4 * Math.sin(t * 1.3 + i)), "air", 34, "#2F6FA8", { read: 1 })).join("");
  if (o.trace) s += AIRP21.map(([x, y, rx, ry], i) => { const u = clamp(o.trace * AIRP21.length - i); return u > 0 ? redTrace(`M${x + rx * .9} ${y} A${rx * .9} ${ry * .85} 0 1 1 ${x - rx * .9} ${y} A${rx * .9} ${ry * .85} 0 1 1 ${x + rx * .9} ${y}`, u, 8) : ""; }).join("");
  return `<g>${s}</g>`; }
// a sweater (origin: the middle of the chest), about 560 wide; kind "wool" (a thick cable knit, a puffy outline, little air dots) or
// "cotton" (thin and smooth); heat lines OUT of it: o.u; wool: two short, slow lines; cotton: five longer lines
function sweater21(t, kind, o = {}) { const wool = kind === "wool", col = wool ? "#D9485F" : "#7FB6D9", dk = wool ? "#9E2B3E" : "#4C86AD", u = o.u === undefined ? 1 : o.u;
  const body = `M-170 -200 Q-90 -240 0 -210 Q90 -240 170 -200 L300 -120 L360 120 L270 150 L220 0 L220 230 Q0 260 -220 230 L-220 0 L-270 150 L-360 120 L-300 -120Z`;
  let s = `<path d="${body}" fill="${col}" stroke="${P.ink}" stroke-width="${wool ? 14 : 8}" stroke-linejoin="round"/>`;
  if (wool) { s += [-120, 0, 120].map((x) => [...Array(7)].map((_, j) => `<path d="M${x - 26} ${-170 + j * 56} q26 28 52 0" stroke="${dk}" stroke-width="10" fill="none" stroke-linecap="round"/>`).join("")).join("")
      + [[-60, -60], [60, 40], [-160, 120], [160, -100], [-40, 170], [170, 150], [-180, -40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="#CDEBFF" stroke="#2F6FA8" stroke-width="3"/>`).join("")
      + `<path d="M-220 210 Q0 240 220 210" stroke="${dk}" stroke-width="22" fill="none"/><path d="M-90 -222 Q0 -196 90 -222" stroke="${dk}" stroke-width="22" fill="none"/>`; }
  else s += `<path d="M-60 -222 Q0 -196 60 -222" stroke="${dk}" stroke-width="10" fill="none"/><path d="M-200 220 Q0 246 200 220" stroke="${dk}" stroke-width="8" fill="none"/>`;
  const L = wool ? [[-140, -120, 170], [150, 60, 170]] : [[-130, -150, 260], [130, -150, 260], [-200, 40, 260], [200, 40, 260], [0, 180, 200]];
  s += L.map(([x, y, len], i) => { const a = Math.atan2(y + 20, x) || -1.57, ax = Math.cos(a), ay = Math.sin(a); return HL21(t, x, y, x + ax * len, y + ay * len, { w: wool ? 10 : 12, amp: 8, wl: 34, ph: i, u: clamp(u * 1.3 - i * .08) }); }).join("");
  return s; }
// a polystyrene box of fish on ice at a wet market stall (origin: the middle of the box's base), the box 620 wide
function polyBox21(t) { let s = `<ellipse cx="0" cy="8" rx="340" ry="20" fill="${P.ink}" opacity=".18"/>`;
  s += `<path d="M-310 -260 L310 -260 L290 0 L-290 0Z" fill="#FBFBF6" stroke="${P.ink}" stroke-width="8" stroke-linejoin="round"/>` + [...Array(40)].map((_, i) => `<circle cx="${n2(-280 + hash(i, 3) * 560)}" cy="${n2(-240 + hash(i, 7) * 220)}" r="${n2(4 + hash(i, 9) * 5)}" fill="#E4E4DA"/>`).join("")
    + `<path d="M-330 -290 L330 -290 L310 -250 L-310 -250Z" fill="#FFFFFF" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`;
  // the ice (cubes) and three fish lying on it, heads to the left
  s += [...Array(9)].map((_, i) => `<g transform="translate(${-260 + i * 64} ${-292 - (i % 2) * 14}) rotate(${(i % 3 - 1) * 12})">${iceCube20(t, 54)}</g>`).join("");
  s += [[-150, -330, -4], [40, -342, 6], [200, -326, -8]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-120 0 Q-60 -48 40 -30 Q90 -20 110 0 Q90 20 40 30 Q-60 48 -120 0Z" fill="#AFC3CF" stroke="${P.ink}" stroke-width="6"/><path d="M100 0 L160 -36 L150 0 L160 36Z" fill="#8FA7B6" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/><circle cx="-80" cy="-8" r="9" fill="${P.ink}"/><path d="M-40 -24 Q-30 0 -40 24" stroke="${P.ink}" stroke-width="4" fill="none"/><path d="M-20 -10 H60" stroke="#FFFFFF" stroke-width="6" opacity=".6"/></g>`).join("");
  return s; }

/* ---------------------------------------------------------------- Basil's notes ---------------------------------------------------------------- */
// EP19's easel (origin = the middle of its feet; the cream sheet x -760..760, y -930..-190), Basil's two lines with a small drawing each:
// 1 "Metal is a good conductor / of heat." (a metal pot with heat lines) · 2 "My woollen sweater / gives heat to my body." (a sweater
// doodle with heat lines drawn going INTO it: his mistake). o.strike: red through "gives heat to my body" · o.fix: the green "slows down
// the heat flowing out of my body" written under it (wipes in from the left)
const NTS21 = 46, NX21 = -650;
function easel21(t, o = {}) { const lit = o.lit || [0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = P.ink, z = NTS21) => `<text x="${n2(x)}" y="${y}" font-family="${FAM21}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  if (lit[0] > .02) s += `<rect x="-728" y="-800" width="1160" height="150" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[0])}"/>`;
  s += `<circle cx="-694" cy="-762" r="28" fill="#4FA23A"/>` + T(-694, -749, "1", 38, "#fff") + row(NX21, -748, "Metal is a good conductor") + row(NX21, -680, "of heat.") + `<path d="M-720 -644 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  if (lit[1] > .02) s += `<rect x="-728" y="-628" width="1160" height="150" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[1])}"/>`;
  const b = "gives heat to my body", wb = tw(b, NTS21, 700, FAM21);
  s += `<circle cx="-694" cy="-590" r="28" fill="#4FA23A"/>` + T(-694, -577, "2", 38, "#fff") + row(NX21, -576, "My woollen sweater") + row(NX21, -508, b, st > .5 ? "#8E86A8" : P.ink) + row(NX21 + wb, -508, ".");
  if (st > .02) s += `<path d="M${n2(NX21 - 6)} -524 H${n2(NX21 - 6 + (wb + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const fw = "slows down the heat flowing out of my body", z = NTS21 - 2, wf = tw(fw, z, 700, FAM21), cid = e21id("nfx");
    s += `<clipPath id="${cid}"><rect x="${n2(NX21 - 30)}" y="-478" width="${n2(fx * (wf + 60))}" height="84"/></clipPath><g clip-path="url(#${cid})"><text x="${n2(NX21)}" y="-424" font-family="${FAM21}" font-weight="700" font-size="${z}" fill="#1F8A4C">${fw}</text><path d="M${n2(NX21 - 22)} -468 l14 -16 l14 16" stroke="#1F8A4C" stroke-width="6" fill="none" stroke-linecap="round"/></g>`; }
  s += `<path d="M-720 -380 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  // the drawings: line 1 a small metal pot with heat lines up into it; line 2 a sweater doodle with two heat lines drawn going INTO it
  s += `<g transform="translate(560 -700) scale(.24)">${potStove21(t, { flame: false })}</g>` + HL21(t, 530, -690, 530, -740, { w: 6, amp: 4, wl: 14 }) + HL21(t, 580, -690, 580, -740, { w: 6, amp: 4, wl: 14, ph: 1 });
  // the sweater doodle: before the fix two heat lines drawn going INTO it (Basil's mistake); once the green rewrite is written they point OUT
  s += `<g transform="translate(560 -560) scale(.2)">${sweater21(t, "wool", { u: 0 })}</g>` + (fx > .5 ? HL21(t, 506, -585, 440, -620, { w: 6, amp: 4, wl: 14 }) + HL21(t, 614, -585, 680, -620, { w: 6, amp: 4, wl: 14, ph: 1 })
    : HL21(t, 440, -620, 506, -585, { w: 6, amp: 4, wl: 14 }) + HL21(t, 680, -620, 614, -585, { w: 6, amp: 4, wl: 14, ph: 1 }));
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${P.ink}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="740" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="100" rx="18" fill="#D6F0E9"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -858, "MY NOTES", 58, "#1F6E5A", { a: "start", ls: 5 }) + s; }
